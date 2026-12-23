"""Check every city file in data/cities/, then write the pages in cities/.

Run: python3 scripts/build_cities.py            build everything
     python3 scripts/build_cities.py --check houston     check one city and write only its page

data/cities/<slug>.json    one city: spending tree, revenue, notes and sources (format: scripts/cities/README.md)
data/census_cities.json    comparable Census figures, used to compare cities and as a stand-in for a missing city file
"""
import html, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CENSUS = json.loads((ROOT / "data" / "census_cities.json").read_text())
COSTS = json.loads(re.search(r"^const COSTS = (.*);$", (ROOT / "tree.js").read_text(), re.M)[1])
COSTS.update(cap=["Building and equipment", "Construction, land, vehicles and other long-lasting purchases."], run=["Running it", "Day-to-day costs: staff, supplies, contracts and benefits."],
             int=["Interest", "Interest on money borrowed for this service."], pen=["Pensions", "Payments into retirement funds for city workers."])
CATS = {"safety": "Public safety", "human": "Health and human services", "edu": "Schools and libraries", "ops": "Streets, transit and airports", "util": "Water, power and trash",
        "parks": "Parks and culture", "econ": "Housing and development", "gov": "Running the government", "debt": "Debt payments", "transfer": "Everything else"}
FN = {"62": ("safety", "Police"), "24": ("safety", "Fire"), "04": ("safety", "Jails"), "05": ("safety", "Probation and other corrections"), "25": ("safety", "Courts and legal"), "66": ("safety", "Inspections and permits"),
      "79": ("human", "Social services"), "77": ("human", "Public care homes"), "32": ("human", "Public health"), "36": ("human", "Public hospitals"),
      "12": ("edu", "Public schools"), "16": ("edu", "College dorms, dining and stores"), "18": ("edu", "City college"), "19": ("edu", "Scholarships"), "52": ("edu", "Libraries"),
      "44": ("ops", "Streets"), "45": ("ops", "Toll roads and bridges"), "94": ("ops", "Public transit"), "01": ("ops", "Airports"), "60": ("ops", "Parking"), "87": ("ops", "Port"),
      "91": ("util", "Water"), "80": ("util", "Sewers"), "81": ("util", "Trash and recycling"), "92": ("util", "Electricity"), "93": ("util", "Natural gas"),
      "61": ("parks", "Parks and recreation"), "59": ("parks", "Natural resources"), "50": ("econ", "Housing and community development"), "03": ("econ", "City-run markets and venues"),
      "23": ("gov", "Finance and taxes"), "29": ("gov", "Mayor, council and central staff"), "31": ("gov", "Public buildings"), "89": ("transfer", "Not sorted by the Census Bureau")}
KIND = {"E": "run", "F": "cap", "I": "int", "J": "sub", "L": "trn", "M": "trn"}
PALETTE = {"safety": "#00a888", "human": "#338ced", "edu": "#e76624", "ops": "#0aac23", "util": "#1aa7b8", "parks": "#7ea82a", "econ": "#9887ef", "gov": "#d28e05", "debt": "#e24d8b", "transfer": "#b98a78"}
BASIS = {"adopted": ("budgets", "the budget"), "actual": ("spent", "the city spent")}
problems = {}


def census_functions(c):
    """{service: thousands} from the Census lines, interest on general debt kept apart"""
    out = {}
    for k, (v, flag) in c["spend"].items():
        fn = "debt" if k == "I89" else k[1:]
        d = out.setdefault(fn, {"v": 0, "est": 0, "c": {}})
        d["v"] += v; d["est"] += v if flag == "I" else 0
        d["c"][KIND[k[0]]] = d["c"].get(KIND[k[0]], 0) + v
    return out


def from_census(slug, c):
    cats = {}
    for fn, d in census_functions(c).items():
        cat, name = ("debt", "Interest on city debt") if fn == "debt" else FN[fn]
        n = {"i": "f" + fn, "n": name, "v": d["v"]}
        if len(d["c"]) > 1: n["c"] = [[k, v] for k, v in d["c"].items()]
        if d["est"] > d["v"] / 2: n["w"] = "The Census Bureau estimated this figure because the city’s own wasn’t available."
        cats.setdefault(cat, []).append(n)
    y = c["year"]
    return {"slug": slug, "fiscal_year": y, "basis": "actual", "total": c["total"], "headline": f"{c['name']} spent {money(c['total'])} in {y}. Break it open and see where it went.",
            "source_line": f"Source: U.S. Census Bureau, {y} Annual Survey of State and Local Government Finances. Pension benefits paid to retirees are not included.",
            "notes": ["These figures come from the Census Bureau, not the city’s own budget, so they are sorted by service and not by department."],
            "tree": [{"i": k, "k": v} for k, v in cats.items()], "sources": [["Census Bureau city finance files", "https://www.census.gov/programs-surveys/gov-finances.html"]]}


def money(v):
    a = abs(v); s = "−" if v < 0 else ""
    return s + (f"${a/1e6:.{1 if a >= 1e7 else 2}f} billion" if a >= 999950 else f"${a/1e3:.0f} million" if a >= 1e4 else f"${a/1e3:.1f} million" if a >= 1e3 else f"${a*1e3:,.0f}")


def check(slug, d):
    bad, ids, count = [], set(), [0]
    want = {"slug", "fiscal_year", "basis", "total", "headline", "source_line", "tree", "sources"}
    if want - set(d): return [f"missing {sorted(want - set(d))}"], 0
    if d["slug"] != slug: bad.append("slug does not match the file name")
    if d["basis"] not in BASIS: bad.append(f"basis must be one of {list(BASIS)}")
    if not isinstance(d["total"], int): bad.append("total must be a whole number of thousands")
    for t in ("headline", "intro", "source_line"):
        if "—" in d.get(t, ""): bad.append(f"{t} has an em dash")
    if len(d["headline"]) > 95: bad.append("headline is over 95 characters")
    def walk(n, where, depth):
        count[0] += 1
        here = f"{where} > {n.get('n', n.get('i'))}"
        if not n.get("i") or not re.fullmatch(r"[a-z0-9][a-z0-9-]*", n["i"]): bad.append(f"{here}: id must be lowercase letters, digits and hyphens")
        if n.get("i") in ids: bad.append(f"{here}: id {n['i']} is used twice")
        ids.add(n.get("i"))
        if not n.get("n"): bad.append(f"{here}: no name")
        if not isinstance(n.get("v"), int): bad.append(f"{here}: v must be a whole number of thousands"); return
        if re.search(r"[A-Z]{4,} [A-Z]{4,}", n.get("n", "")): bad.append(f"{here}: name is in capitals")
        kids = n.get("k", [])
        if n.get("k") is not None and len(kids) < (1 if depth == 0 else 2): bad.append(f"{here}: has {len(kids)} child; fold it into its parent")
        if kids and abs(sum(k.get("v", 0) for k in kids) - n["v"]) > max(3, .7 * len(kids)): bad.append(f"{here}: children add to {sum(k.get('v', 0) for k in kids):,}, not {n['v']:,}")
        if n.get("c"):
            if any(k not in COSTS for k, _ in n["c"]): bad.append(f"{here}: unknown cost type in {[k for k, _ in n['c']]}")
            elif abs(sum(v for _, v in n["c"]) - n["v"]) > max(3, .7 * len(n["c"])): bad.append(f"{here}: cost types add to {sum(v for _, v in n['c']):,}, not {n['v']:,}")
        if n.get("y") and len(n["y"]) != len(d.get("years", [])): bad.append(f"{here}: y needs one number per entry in years")
        if n.get("y") and d.get("fiscal_year") in d.get("years", []) and abs(n["y"][d["years"].index(d["fiscal_year"])] - n["v"]) > 3: bad.append(f"{here}: y for {d['fiscal_year']} does not equal v")
        for k in kids: walk(k, here, depth + 1)
    for c in d["tree"]:
        if c.get("i") not in CATS: bad.append(f"top level id {c.get('i')} must be one of {list(CATS)}"); continue
        c.setdefault("n", CATS[c["i"]]); c.setdefault("v", sum(k.get("v", 0) for k in c.get("k", [])))
        walk(c, slug, 0)
    if not bad and abs(sum(c["v"] for c in d["tree"]) - d["total"]) > max(3, len(d["tree"])): bad.append(f"categories add to {sum(c['v'] for c in d['tree']):,}, not the total {d['total']:,}")
    for i, t in d.get("facts", []):
        if i not in ids: bad.append(f"fact points at {i}, which is not in the tree")
    if d.get("revenue") and abs(sum(v for _, v in d["revenue"]) - d.get("revenue_total", 0)) > max(3, len(d["revenue"])): bad.append("revenue lines do not add to revenue_total")
    if any(not u.startswith("https://") and not u.startswith("http://") for _, u in d["sources"]): bad.append("every source needs a link")
    return bad, count[0]


def sort_tree(ns, year, top=False):
    for n in ns:
        if n.get("c"): n["c"] = sorted(([k, 0, v] for k, v in n["c"] if v), key=lambda c: -c[2])
        if len(n.get("c", [])) < 2: n.pop("c", None)
        if top:
            for k in n.get("k", []): k["o"] = k.pop("o", k["n"])
        sort_tree(n.get("k", []), year)
    ns.sort(key=lambda n: -n["v"])


def page(slug, c, d, stand_in):
    pop = c["pop"]
    root = {"i": "everything", "n": "Everything", "d": d.get("root_desc") or f"Everything in {c['name']}’s {'adopted budget' if d['basis'] == 'adopted' else 'spending'} for fiscal year {d['fiscal_year']}.", "v": d["total"], "k": d["tree"], "link": "Where this number comes from",
            "years": d.get("years", []), "plan": d.get("plan", []), "yearnote": d.get("year_note", "Outlined bars are budgets, not actual spending." if d.get("plan") else "Amounts are not adjusted for inflation.")}
    if d["basis"] == "adopted": root.update(what="the whole budget", per="in the budget")
    if d.get("facts"): root["h"] = d["facts"]
    sort_tree(root["k"], None, True)
    e = lambda t: html.escape(str(t), quote=False)
    meta = {"name": c["name"], "slug": slug, "pop": pop, "revenue": d.get("revenue", [])}
    para = lambda xs: "".join(f"<p>{e(x)}</p>" for x in xs)
    notes = d.get("notes", [])
    body = (ROOT / "scripts" / "city_page.html").read_text()
    for k, v in {"NAME": e(c["name"]), "STATE": c["state"], "HEADLINE": e(d["headline"]), "INTRO": e(d.get("intro") or "Every piece of this chocolate bar is something the city pays for, and bigger pieces cost more. Click one to break it open and keep going."),
                 "SOURCE": e(d["source_line"]), "YEAR": e(d["fiscal_year"]),
                 "RUNS": f"<h2>{e(d['runs_title'])}</h2>" + para(d["runs"]) if d.get("runs") else "",
                 "QUESTIONS": "<h2>Questions worth asking</h2><ol>" + "".join(f"<li>{e(q)}</li>" for q in d["questions"]) + "</ol>" if d.get("questions") else "",
                 "NOTES": "".join(f"<li>{e(n)}</li>" for n in notes), "SOURCES": "".join(f'<li><a href="{html.escape(u)}">{e(t)}</a></li>' for t, u in d["sources"]),
                 "REVENUE": f"<h2>{e(d.get('revenue_title') or 'Where the money comes from')}</h2><ul class=\"cmp\" id=\"rev\"></ul>" + (f"<p class=\"small soft\" style=\"margin-top:14px\">{e(d['revenue_note'])}</p>" if d.get("revenue_note") else "") if d.get("revenue") else ""}.items():
        body = body.replace("{{" + k + "}}", v)
    out = ROOT / "cities" / slug
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(body)
    js = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":"))
    (out / "tree.js").write_text(f"// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.\nconst COSTS = {js({k: v[:2] for k, v in COSTS.items()})};\nconst CITY = {js(meta)};\nconst TREE = " + js(root).replace('{"i":', '\n{"i":') + ";\n")
    return [[t["i"], t["v"]] for t in root["k"] if t["v"] > 0]


def main():
    only = sys.argv[sys.argv.index("--check") + 1] if "--check" in sys.argv else None
    cards = []
    for slug, c in CENSUS.items():
        if slug == "washington" or (only and slug != only): continue
        f = ROOT / "data" / "cities" / f"{slug}.json"
        d = json.loads(f.read_text()) if f.exists() else from_census(slug, c)
        bad, n = check(slug, d)
        if bad:
            problems[slug] = bad
            print(f"{slug}: {len(bad)} problems"); [print("  -", b) for b in bad[:25]]
            continue
        cats = page(slug, c, d, not f.exists())
        census = c["total"]
        print(f"{slug}: ok, {n:,} pieces, {money(d['total'])} ({d['basis']} {d['fiscal_year']}); Census {c['year']} total is {money(census)}{'' if f.exists() else '; Census stand-in'}")
        cards.append(dict(s=slug, n=c["name"], st=c["state"], v=d["total"], y=str(d["fiscal_year"]), b=d["basis"], p=c["pop"], k=cats))
    if not only and not problems:
        cmp = {}
        for slug, c in CENSUS.items():
            fn = census_functions(c)
            cmp[slug] = dict(n=c["name"], y=c["year"], t=round(c["total"] * 1e3 / c["pop_survey"]), f={k: [round(v["v"] * 1e3 / c["pop_survey"]), int(v["est"] > v["v"] / 2)] for k, v in fn.items() if v["v"] * 1e3 / c["pop_survey"] >= 1})
        names = {k: v[1] for k, v in FN.items()}; names["debt"] = "Interest on debt"
        (ROOT / "cities" / "compare.js").write_text("// Made by scripts/build_cities.py. Do not edit. Census figures, dollars per resident.\nconst CMP = " + json.dumps(cmp, separators=(",", ":")) + ";\nconst FNS = " + json.dumps(names, separators=(",", ":")) + ";\n")
        (ROOT / "cities" / "hub.js").write_text("// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.\nconst HUB = " + json.dumps(cards, ensure_ascii=False, separators=(",", ":")).replace('{"s"', '\n{"s"') + ";\nconst PAL = " + json.dumps(PALETTE) + ";\n")
        print("Wrote cities/")
    if problems: raise SystemExit(1)


main()
