"""Check every year against the total printed in the city's report, then write data.js.

Run: python3 scripts/build.py   (amounts are in thousands of dollars, as printed)
"""
import csv, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent


def read(name):
    with open(ROOT / "data" / f"{name}.csv") as f:
        rows = list(csv.DictReader(f))
    key = next(iter(rows[0]))
    return {int(r[key]): {k: float(v) for k, v in r.items() if k not in (key, "source")} for r in rows}


def check(year, what, parts, printed, slack=2):
    got = sum(parts)
    if abs(got - printed) > slack:
        raise SystemExit(f"{year} {what}: parts add to {got:,.0f}, report prints {printed:,.0f}")


spend, revenue = {}, {}

for y, r in read("spending_1995_2001").items():
    check(y, "spending", [v for k, v in r.items() if k != "printed_total"], r["printed_total"])
    # Left out: accrued future benefits (a non-cash entry, sometimes negative) and net financing uses.
    # Receiverships were court-run agencies, nearly all human services. Joint venture subsidy is transit.
    spend[y] = {
        "human": r["human_services"] + r["receiverships"], "schools": r["public_education"],
        "safety": r["public_safety"], "admin": r["governmental_direction"], "debt": r["debt_service"],
        "works": r["public_works"] + r["joint_venture_subsidy"], "econ": r["economic_development"]}

for y, r in read("spending_2002_2025").items():
    parts = {
        "human": r["human_services"], "schools": r["public_education"], "safety": r["public_safety"],
        "admin": r["governmental_direction"], "debt": r["debt_service"],
        "works": r["public_works"] + r["public_transportation"], "econ": r["economic_development"]}
    check(y, "operating spending", parts.values(), r["printed_subtotal"])
    check(y, "total spending", [r["printed_subtotal"], r["capital_outlay"]], r["printed_total"])
    spend[y] = parts

taxes = read("taxes")
for y, r in taxes.items():
    check(y, "taxes", [v for k, v in r.items() if k != "printed_total"], r["printed_total"])

raw = {**read("revenue_1995_2001"), **read("revenue_2002_2025")}
FEDERAL = {"federal_payments", "federal_grants", "federal_contributions", "operating_grants"}
for y, r in raw.items():
    check(y, "revenue", [v for k, v in r.items() if k != "printed_revenue"], r["printed_revenue"])
    check(y, "taxes vs revenue table", [taxes[y]["printed_total"]], r["taxes"])
    t = taxes[y]
    revenue[y] = {
        "income": t["income"], "property": t["property"], "sales": t["sales"],
        "othertax": t["gross_receipts"] + t["other"],
        "federal": sum(v for k, v in r.items() if k in FEDERAL),
        "fees": sum(v for k, v in r.items() if k not in FEDERAL | {"taxes", "printed_revenue"})}

pop = read("population_cpi")
years = list(range(1995, 2026))
for name, d in (("spending", spend), ("revenue", revenue), ("taxes", taxes), ("population", pop)):
    assert sorted(d) == years, f"{name} is missing years"

def by_year(d):
    keys = next(iter(d.values()))
    return {k: [round(d[y][k]) for y in years] for k in keys}

def series(name):
    d = read(name)
    return {"years": sorted(d), **{k: [d[y][k] for y in sorted(d)] for k in next(iter(d.values()))}}

out = {
    "years": years, "spend": by_year(spend), "revenue": by_year(revenue),
    "pop": [int(pop[y]["population"]) for y in years], "cpi": [pop[y]["cpi_fiscal_year_avg"] for y in years],
    "outputs": series("outputs"), "debt": series("debt"), "pupil": series("per_pupil")}
(ROOT / "data.js").write_text("// Made by scripts/build.py from data/*.csv. Do not edit. Dollar amounts in thousands.\nconst DATA = " + json.dumps(out, indent=0).replace("\n", "") + ";\n")
print(f"All {len(years)} years match the printed totals. Wrote data.js.")
