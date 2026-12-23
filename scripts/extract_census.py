"""Rebuild data/census_cities.json: one comparable set of spending and revenue figures for the 20 largest cities and DC.

Run: python3 scripts/extract_census.py [work folder]
Source: Census Bureau, Annual Survey of State and Local Government Finances, individual unit files, and 2025 population estimates.
Amounts are in thousands. Flag I means the Census Bureau estimated the figure because the city's own was not available.
"""
import json, pathlib, subprocess, sys, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORK = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "work") / "census"
WORK.mkdir(parents=True, exist_ok=True)
URL = "https://www2.census.gov/programs-surveys/gov-finances/tables/{0}/{0}_Individual_Unit_Files.zip"
# slug, name, state, Census government id, July 2025 population, survey year
CITIES = [r.split("|") for r in """new-york|New York|NY|362061194805|8584629|2024
los-angeles|Los Angeles|CA|062037161174|3869089|2024
chicago|Chicago|IL|172031162236|2731585|2024
houston|Houston|TX|482201176169|2397315|2024
phoenix|Phoenix|AZ|042013207536|1665481|2024
philadelphia|Philadelphia|PA|422101133602|1574281|2024
san-antonio|San Antonio|TX|482029175988|1548422|2024
san-diego|San Diego|CA|062073207598|1406106|2024
dallas|Dallas|TX|482113187649|1329491|2024
fort-worth|Fort Worth|TX|482439176375|1028117|2024
jacksonville|Jacksonville|FL|122031101942|1017689|2024
austin|Austin|TX|482453176394|1002632|2023
san-jose|San Jose|CA|062085100745|989814|2024
charlotte|Charlotte|NC|372119194726|964784|2024
columbus|Columbus|OH|392049209050|938396|2024
indianapolis|Indianapolis|IN|182097207957|901116|2024
san-francisco|San Francisco|CA|062075161258|826079|2024
seattle|Seattle|WA|532033184255|784777|2024
denver|Denver|CO|082031194647|740613|2024
nashville|Nashville|TN|472037175728|721074|2024
washington|Washington|DC|112001124214|693645|2024""".split("\n")]
POP24 = dict(zip([c[0] for c in CITIES], [8596825, 3872710, 2726332, 2385800, 1662324, 1572735, 1534063, 1400232, 1331299, 1008605, 1009370, 990110, 987831, 944053, 930700, 899274, 820945, 773205, 741591, 711830, 691310]))   # estimate for the survey year
lines = {}
for y in ("2023", "2024"):
    z = WORK / f"{y}.zip"
    if not z.exists():
        subprocess.run(["curl", "-sfL", "-m", "120", "--retry", "3", "-o", str(z), URL.format(y)], check=True)
    with zipfile.ZipFile(z) as f:
        name = next(n for n in f.namelist() if "FinEstDAT" in n)
        lines[y] = f.read(name).decode(errors="ignore").split("\n")
out = {}
for slug, name, st, gid, pop, y in CITIES:
    got = {l[12:15]: [int(l[15:27]), l[31:33].strip()] for l in lines[y] if l.startswith(gid)}
    spend = {k: v for k, v in got.items() if k[0] in "EFIJLMS" and v[0]}
    total = sum(v[0] for v in spend.values())
    out[slug] = dict(name=name, state=st, pop=int(pop), pop_survey=POP24[slug], year=int(y), total=total, estimated=round(sum(v[0] for v in spend.values() if v[1] == "I") / total, 3),
                     spend=spend, revenue={k: v for k, v in got.items() if k[0] in "ABCDTU" and v[0]})
    print(slug, y, f"${total/1e6:.2f}B", f"${total*1e3/POP24[slug]:,.0f} per resident", f"{out[slug]['estimated']:.0%} estimated")
(ROOT / "data" / "census_cities.json").write_text(json.dumps(out, separators=(",", ":")).replace('"},"', '"},\n"').replace("}},\"", "}},\n\""))
