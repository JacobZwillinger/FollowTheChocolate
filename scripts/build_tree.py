"""Check the 2025 agency, program and activity figures against each other, then write tree.js.

Run: python3 scripts/build_tree.py   (amounts are in thousands of dollars, as printed)

data/agencies_2025.csv   one row per agency: audited total (ACFR Exhibit D-1) and budget chapter figures
data/activities.csv      one row per program (blank activity) and per activity, from each chapter's Table 4
data/teams.csv           one row per division (blank team) and per team, with staff, from Schedule 30-CC
data/costs.csv           one row per program and type of cost, from Schedule 40-PBB
data/words.json          plain-English names, descriptions and questions
data/notes.json          facts shown beside the chart, and cautions about agencies that were recoded
"""
import csv, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
PRINTED = {"gov": 1541650, "econ": 723786, "safety": 1807266, "edu": 4102641, "human": 6590354,
           "ops": 1515366, "debt": 1090165, "transfer": 280975}   # Exhibit D-1 subtotals
PRINTED_TOTAL = 17652203
KNOWN_GAPS = {"DB0"}   # chapter and audited report disagree; the page says so
CATS = {
    "human": ("Human services", "Medicaid, homelessness, child welfare, mental health and public health."),
    "edu": ("Schools", "Public and charter schools, child care, the city university, libraries, recreation and job training."),
    "safety": ("Public safety", "Police, fire, ambulances, the jail, 911 and help for crime victims."),
    "gov": ("Running the government", "City buildings, technology, lawyers, finance staff, the mayor and the Council. The city calls this “governmental direction and support”."),
    "ops": ("Roads, trash and transit", "Metro, trash pickup, streets, the DMV, energy programs and business regulators."),
    "debt": ("Debt payments", "Principal and interest on money the city borrowed, mostly for construction."),
    "econ": ("Economic development", "Housing, planning, arts and small business programs."),
    "transfer": ("Set aside for construction", "Cash moved from the yearly budget into roads and building projects.")}
SMALL = {"of", "and", "the", "for", "to", "in", "on", "at", "or", "with", "by"}
KEEP = {"Medicaid", "Medicare", "Metro", "DC", "HIV", "IT", "STEM", "TANF", "SNAP", "WIC", "EMS", "GIS", "ADA", "HR", "II", "III", "IV"}


YEARS = ("actual_2024", "actual_2025", "approved_2026", "approved_2027")
RECODED = {"KA0", "KG0", "GD0", "GC0"}   # program names changed, so year-by-year bars inside them would mislead
COST = {"pay": ("Salaries", "Regular pay for city employees.", "701100C 701200C"),
        "ot": ("Overtime", "Extra hours worked beyond a normal schedule.", "701500C"),
        "ben": ("Benefits", "Health insurance, retirement, payroll taxes and other benefits.", "701400C"),
        "add": ("Extra pay", "Holiday, night, weekend and other added pay.", "701300C 701499C"),
        "con": ("Contracts", "Work the city hires outside companies and groups to do.", "713200C"),
        "svc": ("Other services and fees", "Day-to-day services and charges, such as repairs, software, training and travel.", "713100C"),
        "gua": ("Security guards", "Security services for city buildings.", "713101C"),
        "sub": ("Grants and payments", "Money paid out to people, health providers, schools, nonprofits and other groups.", "714100C 714110C 714199C"),
        "trn": ("Transfers", "Money moved to another city fund.", "714120C 719300C"),
        "sup": ("Supplies", "Things that get used up, such as fuel, uniforms, food and medical supplies.", "711100C"),
        "uti": ("Energy, phones and rent", "Utility bills, phone service and rented buildings.", "712100C"),
        "equ": ("Buying equipment", "Vehicles, computers, furniture and machinery paid for from the yearly budget.", "717100C"),
        "ren": ("Renting equipment", "Leased vehicles, copiers and other machinery.", "717200C"),
        "dbt": ("Debt", "Payments on borrowed money.", "718100C 719100C"),
        "oth": ("Other", "Small adjustments and costs that do not fit elsewhere.", "715100C 715200C 716100C 716200C")}
ACCOUNT = {a: k for k, v in COST.items() for a in v[2].split()}


def rows(name):
    with open(ROOT / "data" / name) as f:
        return [{k: int(v) if re.fullmatch(r"-?\d+", v) and k[-4:].isdigit() and k != "staff_2025" else v for k, v in r.items()} for r in csv.DictReader(f)]


def tidy(s):
    if s in notes["plain_names"]:
        return notes["plain_names"][s]
    out = []
    for i, w in enumerate(s.split()):
        bare = w.strip("(),.&-")
        out.append(w if bare in KEEP else w.lower() if i and bare.lower() in SMALL else w.lower() if i else w.capitalize())
    return " ".join(out)


SPELL = [("DIVISON", "DIVISION"), ("ADMINSTRATION", "ADMINISTRATION"), ("ADMINISTATION", "ADMINISTRATION"), ("ADMINSTRATIVE", "ADMINISTRATIVE"), ("ADMINISTRAIVE", "ADMINISTRATIVE"),
         ("COMMUITY", "COMMUNITY"), ("TRASITIONAL", "TRANSITIONAL"), ("FAMILES", "FAMILIES"), ("MANAGENT", "MANAGEMENT"), ("TECNHNOLOGY", "TECHNOLOGY"), ("RETIRMENT", "RETIREMENT"),
         ("MGMT|MGT", "MANAGEMENT"), ("ADMIN\\.", "ADMINISTRATIVE"), ("ACFO", "FINANCE STAFF"), ("DCAS", "DC ACCESS SYSTEM"), ("FACIL\\.", "FACILITY"), ("LEADERSHIP ACADEMY- FQ", "LEADERSHIP ACADEMY")]


def team_name(s):
    """Readable names for divisions and offices: drop the office words, spell out school types."""
    if s in notes["team_names"]:
        return notes["team_names"][s]
    s = re.sub(r"\s+", " ", s.replace("#", " ").replace("&", " AND ")).strip(" -")
    for a, b in SPELL:
        s = re.sub(rf"(?<![A-Z]){a}(?![A-Z])", b, s)
    s = re.sub(r"\s*(- (HSSC|HAHSTA|HEPRA|CHA|DFS|GOC|PSJC)|\((DPO|DCWET|DICM|DARE|DARA|FSA|DEL|TAL|PCE|SEH|BPC|SOC|PREA|YSC|MCO|FSQ)\))", "", s)
    school = re.search(r" (ES|MS|HS|EC|ELC|PCS|STAY)$", s)
    if school or s in notes["schools"]:
        s = re.sub(r"^([A-Z]+), ([A-Z.]+)( \w+)$", r"\2 \1\3", s)
        s = re.sub(r" (ES|MS|HS|EC|ELC|PCS)$", lambda m: {"ES": " Elementary", "MS": " Middle School", "HS": " High School", "EC": " Education Campus", "ELC": " Early Learning Center", "PCS": ""}[m[1]], s)
        keep = {"DC", "KIPP", "BASIS", "SEED", "YU", "LAYC", "IDEA", "STAY", "X"} - {"YU"}
        return " ".join(w if w in keep or re.fullmatch(r"([A-Z]\.)+", w) else w.lower() if w in ("OF", "AND", "FOR", "WITHOUT") else "-".join("Mc" + x[2:].capitalize() if x.startswith("MCK") else x.capitalize() for x in w.split("-")) if w == w.upper() else w for w in s.split())
    s = re.sub(r"^OFFICE OF (THE )?(DIRECTOR|CHAIRMAN|COMMISSIONER|GENERAL COUNSEL|DEPUTY MAYOR|CHIEF [A-Z ]+)$", r"\2'S OFFICE", s)
    s = re.sub(r"^(THE )?(OFFICE|DIVISION|BUREAU|DEPARTMENT) OF (THE )?", "", s)
    bare = re.sub(r" (DIVISION|OFFICE|UNIT|BRANCH|DEPARTMENT|BUREAU|SECTION|TEAM)$", "", s)
    if bare.split()[-1] not in ("ADMINISTRATIVE", "EXECUTIVE", "LEGAL", "JUVENILE", "CRIMINAL", "COMMERCIAL") and not bare.endswith("'S"):
        s = bare
    keep = {"DC", "HIV", "HIV/AIDS", "IT", "EMS", "MLK", "STD/TB", "CHIP", "TANF", "SNAP", "GIS", "ADA", "HR", "II", "III", "IV", "SEH", "DHS", "TB", "STD", "GED", "MCO", "I", "B", "C", "D", "A"}
    proper = {"MAYOR'S", "MEDICAID", "MEDICARE", "WILSON", "SMARTRIP", "METRO", "ANACOSTIA", "BENNING", "CONGRESS", "WARD"}
    out = [w if w.strip("(),") in keep else w.capitalize() if not i or w.strip("(),") in proper else w.lower() for i, w in enumerate(s.split())]
    return " ".join(out)


def fail(msg):
    raise SystemExit(msg)


words = json.loads((ROOT / "data" / "words.json").read_text().replace("'", "’"))
notes = json.loads((ROOT / "data" / "notes.json").read_text())   # hand-checked facts and cautions
agencies, acts = rows("agencies_2025.csv"), rows("activities.csv")
by_agency = {}
for r in acts:
    a = by_agency.setdefault(r["agency"], {})
    if r["activity"]:
        a[r["program"]]["kids"].append(r)
    else:
        a[r["program"]] = {"row": r, "kids": []}


def node(aid, code, row, kids=()):
    name, desc = words.get(aid, {}).get("items", {}).get(code, ["", ""])
    if code in ("PRG000", "PRG001", "C0100", "00000"):
        name, desc = "Accounting adjustments", "Corrections and refunds the city did not assign to any program."
    n = {"i": f"{aid}-{code}", "n": name or tidy(row["report_name"]), "v": row["actual_2025"]}
    if desc:
        n["d"] = desc
    if aid not in RECODED and all(row[y] > 0 for y in YEARS):
        n["y"] = [row[y] for y in YEARS]
    if kids:
        n["k"] = sorted(kids, key=lambda k: -k["v"])
    return n


def near(parts, whole, what):
    if parts and abs(sum(parts) - whole) > max(3, .7 * len(parts)):
        fail(f"{what}: parts add to {sum(parts):,}, not {whole:,}")


# the same money cut two more ways: by team, and by what it bought
team_rows, cost_rows = {}, {}
for r in rows("teams.csv"):
    a = team_rows.setdefault(r["agency"], {})
    if r["team"]:
        a[r["division"]]["kids"].append(r)
    else:
        a[r["division"]] = {"row": r, "kids": []}
for r in rows("costs.csv"):
    cost_rows.setdefault(r["agency"], {}).setdefault(r["program"], []).append(r)


def costs(lists):
    """[type of cost, 2024, 2025, 2026, 2027] for one or more programs"""
    got = {}
    for r in lists:
        c = got.setdefault(ACCOUNT[r["account"]], [0] * 4)
        for i, y in enumerate(YEARS):
            c[i] += r[y]
    return sorted(([k, *v] for k, v in got.items() if v[1]), key=lambda c: -c[2])


def team(aid, code, r, kids=()):
    name = team_name(r["report_name"])
    if code in ("C0100", "00000"):
        name = "Not assigned to a team"
    n = {"i": f"{aid}-{code}", "n": name, "v": r["actual_2025"]}
    if float(r["staff_2025"]) >= 1:
        n["e"] = round(float(r["staff_2025"]))
    if min(r[y] for y in YEARS) > 0:
        n["y"] = [r[y] for y in YEARS]
    if kids:
        n["k"] = sorted(kids, key=lambda k: -k["v"])
    return n


SCHOOLS = (("ES", "Elementary schools"), ("MS", "Middle schools"), ("HS", "High schools"), ("STAY", "High schools"), ("EC", "Education campuses"), ("ELC", "Elementary schools"))
def teams(aid, a):
    divs = team_rows.get(aid, {})
    for code, d in divs.items():
        near([k["actual_2025"] for k in d["kids"]], d["row"]["actual_2025"], f"{aid} {code} teams")
    near([d["row"]["actual_2025"] for d in divs.values()], a["actual_2025"], f"{aid} teams")
    out = []
    for code, d in divs.items():
        kids = [k for k in d["kids"] if k["actual_2025"]]
        if d["row"]["actual_2025"] or kids:
            out.append(team(aid, code, d["row"], [team(aid, k["team"], k) for k in kids] if len(kids) > 1 else ()))
    if aid == "GA0":
        groups = {}
        for n, r in ((n, divs[n["i"][4:]]["row"]["report_name"]) for n in out):
            end = r.split()[-1]
            g = "Other schools" if r in notes["schools"] else dict(SCHOOLS).get(end, "Central offices")
            groups.setdefault(g, []).append(n)
        out = [{"i": "GA0-" + g.lower().replace(" ", "-"), "n": g, "v": sum(k["v"] for k in ks), "e": sum(k.get("e", 0) for k in ks), "z": "offices" if g[0] == "C" else "schools",
                "d": notes["school_groups"][g], "k": sorted(ks, key=lambda k: -k["v"])} for g, ks in groups.items()]
    if len(out) == 1:
        out = out[0].get("k", [])
    return sorted(out, key=lambda k: -k["v"]) if sum(k["v"] > 0 for k in out) > 1 else []


tree = []
for cat, (name, desc) in CATS.items():
    group = [a for a in agencies if a["category"] == cat]
    got = sum(a["audited_2025"] for a in group)
    if got != PRINTED[cat]:
        fail(f"{cat}: agencies add to {got:,}, report prints {PRINTED[cat]:,}")
    kids = []
    for a in group:
        aid, w = a["agency"], words.get(a["agency"], {})
        if not a["audited_2025"]:
            continue
        progs = by_agency.get(aid, {})
        for code, p in progs.items():
            for y in ("actual_2024", "actual_2025", "approved_2026", "approved_2027"):
                gap = sum(k[y] for k in p["kids"]) - p["row"][y]
                if p["kids"] and abs(gap) > max(3, .7 * len(p["kids"])):
                    fail(f"{aid} {code} {y}: activities are off by {gap}")
        total = sum(p["row"]["actual_2025"] for p in progs.values())
        if progs and aid not in KNOWN_GAPS and abs(total - a["audited_2025"]) > 5:
            fail(f"{aid}: programs add to {total:,}, audited {a['audited_2025']:,}")
        cr, pk = cost_rows.get(aid, {}), []
        for code, p in progs.items():
            if code in cr:
                near([r["actual_2025"] for r in cr[code]], p["row"]["actual_2025"], f"{aid} {code} costs")
            acts_ = [node(aid, f"{k['activity']}", k) for k in p["kids"] if k["actual_2025"]]
            if p["row"]["actual_2025"] or any(abs(k["v"]) > 5 for k in acts_):
                pk.append(node(aid, code, p["row"], acts_ if len(acts_) > 1 else ()))
                c = costs(cr.get(code, []))
                if len(c) > 1: pk[-1]["c"] = c
        if len(pk) == 1:
            pk = pk[0].get("k", [])
        n = {"i": aid, "n": w.get("short") or tidy(a["report_name"]), "v": a["audited_2025"], "o": a["report_name"],
             "y": [a["actual_2024"], a["actual_2025"], a["approved_2026"], a["approved_2027"]], "u": a["chapter_url"]}
        f = [a["city_funds_2025"], a["federal_funds_2025"], a["private_funds_2025"]]
        s = [a[c + "_2025"] for c in ("pay", "goods", "grants", "debt", "other")]
        if abs(sum(f) - total) <= 6 and progs: n["f"] = f
        if abs(sum(s) - total) <= 12 and progs: n["s"] = s
        for src, dst in (("desc", "d"), ("ask", "q")):
            if w.get(src): n[dst] = w[src]
        if aid in KNOWN_GAPS: n["g"] = total
        if aid in notes["cautions"]: n["w"] = notes["cautions"][aid]
        c, t = costs([r for p in cr.values() for r in p]), teams(aid, a)
        if len(c) > 1: n["c"] = c
        if t and sorted(k["v"] for k in t) != sorted(k["v"] for k in pk): n["t"] = t
        if aid in notes["facts"]: n["h"] = notes["facts"][aid]
        if pk: n["k"] = sorted(pk, key=lambda k: -k["v"])
        kids.append(n)
    tree.append({"i": cat, "n": name, "d": desc, "v": got, **({"h": notes["facts"][cat]} if cat in notes["facts"] else {}), "k": sorted(kids, key=lambda k: -k["v"])})

if sum(PRINTED.values()) != PRINTED_TOTAL:
    fail("category subtotals do not add to the printed total")
root = {"i": "everything", "n": "Everything", "d": "Everything the city spent through its yearly budget in fiscal year 2025.",
        "v": PRINTED_TOTAL, "h": notes["facts"]["everything"], "k": sorted(tree, key=lambda k: -k["v"])}

SHORT = {"econ": "Economy", "debt": "Debt", "transfer": "Set aside"}   # labels for narrow pieces
for t in tree:
    if t["i"] in SHORT:
        t["a"] = SHORT[t["i"]]
ids = []
targets = [f[0] for fs in notes["facts"].values() for f in fs]
def walk(n, depth=0):
    ids.append(n["i"])
    return 1 + sum(walk(k, depth + 1) for k in n.get("k", []) + n.get("t", []))
count = walk(root)
if len(ids) != len(set(ids)):
    fail(f"repeated ids: {sorted({i for i in ids if ids.count(i) > 1})[:5]}")
for t in targets:
    if t.split("~")[0] not in ids:
        fail(f"a fact in notes.json points at {t}, which is not in the tree")
(ROOT / "tree.js").write_text("// Made by scripts/build_tree.py. Do not edit. Fiscal year 2025, dollar amounts in thousands.\nconst COSTS = "
                              + json.dumps({k: v[:2] for k, v in COST.items()}, separators=(",", ":")) + ";\nconst TREE = "
                              + json.dumps(root, ensure_ascii=False, separators=(",", ":")).replace('{"i":', '\n{"i":') + ";\n")
print(f"{count:,} pieces add up to the audited ${PRINTED_TOTAL:,} thousand. Wrote tree.js.")
