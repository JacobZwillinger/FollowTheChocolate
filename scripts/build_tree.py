"""Check the 2025 agency, program and activity figures against each other, then write tree.js.

Run: python3 scripts/build_tree.py   (amounts are in thousands of dollars, as printed)

data/agencies_2025.csv   one row per agency: audited total (ACFR Exhibit D-1) and budget chapter figures
data/activities.csv      one row per program (blank activity) and per activity, from each chapter's Table 4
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


def rows(name):
    with open(ROOT / "data" / name) as f:
        return [{k: int(v) if re.fullmatch(r"-?\d+", v) and k[-4:].isdigit() else v for k, v in r.items()} for r in csv.DictReader(f)]


def tidy(s):
    if s in notes["plain_names"]:
        return notes["plain_names"][s]
    out = []
    for i, w in enumerate(s.split()):
        bare = w.strip("(),.&-")
        out.append(w if bare in KEEP else w.lower() if i and bare.lower() in SMALL else w.lower() if i else w.capitalize())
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
    if kids:
        n["k"] = sorted(kids, key=lambda k: -k["v"])
    return n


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
        pk = []
        for code, p in progs.items():
            acts_ = [node(aid, f"{k['activity']}", k) for k in p["kids"] if k["actual_2025"]]
            if p["row"]["actual_2025"] or any(abs(k["v"]) > 5 for k in acts_):
                pk.append(node(aid, code, p["row"], acts_ if len(acts_) > 1 else ()))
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
    return 1 + sum(walk(k, depth + 1) for k in n.get("k", []))
count = walk(root)
if len(ids) != len(set(ids)):
    fail(f"repeated ids: {sorted({i for i in ids if ids.count(i) > 1})[:5]}")
for t in targets:
    if t not in ids:
        fail(f"a fact in notes.json points at {t}, which is not in the tree")
(ROOT / "tree.js").write_text("// Made by scripts/build_tree.py. Do not edit. Fiscal year 2025, dollar amounts in thousands.\nconst TREE = "
                              + json.dumps(root, ensure_ascii=False, separators=(",", ":")).replace('{"i":', '\n{"i":') + ";\n")
print(f"{count:,} pieces add up to the audited ${PRINTED_TOTAL:,} thousand. Wrote tree.js.")
