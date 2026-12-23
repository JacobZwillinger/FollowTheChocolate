"""Rebuild data/teams.csv and data/costs.csv from the city's budget table PDFs. Needs curl and pdftotext.

Run: python3 scripts/extract_tables.py [work folder]     (after extract_chapters.py)

Each agency page has a "Tables" PDF beside its chapter. This reads two tables from it:
  Schedule 30-CC   spending and staff by division and office  -> teams.csv
  Schedule 40-PBB  spending by program and type of cost       -> costs.csv
An agency is left out of a file, and printed, when its table does not add up to its chapter.
Amounts are in thousands of dollars, as printed.
"""
import csv, html, os, pathlib, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor as Pool

DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
WORK = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "work") / "tables"
WORK.mkdir(parents=True, exist_ok=True)
SITE = "https://cfo.dc.gov"
YEARS = ["actual_2024", "actual_2025", "approved_2026", "approved_2027"]


def get(url, out=None):
    r = subprocess.run(["curl", "-sfL", "-m", "120", "--retry", "3", url] + (["-o", str(out)] if out else []), capture_output=True)
    return r.returncode == 0 if out else r.stdout.decode(errors="ignore")


def listing(node):
    return re.findall(r'<a[^>]*href="/node/(18\d+)"[^>]*title="20\d\d (\w{2}0) ', get(f"{SITE}/node/{node}"))


def fetch(job):
    node, agency = job
    pdf, txt = WORK / f"{agency}.pdf", WORK / f"{agency}.txt"
    if not txt.exists():
        links = [html.unescape(x) for x in re.findall(r'href="([^"]*\.pdf[^"]*)"', get(f"{SITE}/node/{node}")) if "tables" in x.lower()]
        if not links or not get(links[0] if links[0].startswith("http") else SITE + links[0], pdf):
            return agency
        subprocess.run(["pdftotext", "-layout", str(pdf), str(txt)], stderr=subprocess.DEVNULL)


with Pool(8) as p:
    jobs = [j for js in p.map(listing, [1822606, 1822611, 1822616, 1822621, 1822626, 1822631, 1822636, 1822641]) for j in js]
with Pool(8) as p:
    print("no tables file:", [a for a in p.map(fetch, dict((a, (n, a)) for n, a in jobs).values()) if a])

NUM=re.compile(r'(?<!\S)(-?\$?[\d,]*\d(?:\.\d*)?|N/A)(?!\S)')
n=lambda x:0.0 if x=='N/A' else float(x.replace(',','').replace('$',''))
def tail(l):
    m=list(NUM.finditer(l))
    if not m or l[m[-1].end():].strip(): return []
    k=len(m)-1
    while k and not l[m[k-1].end():m[k].start()].strip(): k-=1
    return m[k:]
def near(a,b,k): return abs(a-b)<=max(3,.7*k)
def teams(t):
    out=[];rec=None;tot=None;on=False
    for l in t.split('\n'):
        if re.search(r'Schedule\s*$',l): on=None
        if re.search(r'30-CC\s*$',l): on=True;continue
        if re.search(r'(30-PBB|40-PBB|\b41|\b80)\s*$',l) and 'Schedule' not in l and len(l.strip())<140 and not tail(l)[1:]: on=False
        if on is not True: 
            if on is None and re.search(r'30-CC',l): on=True
            continue
        x=tail(l); s=l.strip()
        if s.startswith('Total:'):
            if len(x)>=9: tot=[n(a.group()) for a in x[:4]]
            continue
        m=re.match(r'\s*(SubTotal:\s*)?([A-Z]\d{4}|\d{5})\s?-\s*',l)
        if m: rec=dict(sub=bool(m.group(1)),code=m.group(2),lab='',v=None,fte=None);out.append(rec);l=' '*m.end()+l[m.end():]
        elif not s or 'Approved Budget' in s or 'Name' in s or 'FY 20' in s or 'District of Columbia Gov' in s or not rec: continue
        if len(x)>=9 and rec['v'] is None: rec['v']=[n(a.group()) for a in x[:4]];rec['fte']=[n(a.group()) for a in x[5:9]];rec['lab']+=' '+l[:x[0].start()].strip()
        elif not x and len(s)<80 and not s.startswith(('(FB','C-')) and (rec['v'] is None or re.search(r'\(\w{2}0\)$',s)) and not rec['lab'].strip().endswith('0)'): rec['lab']+=' '+s
    g=[];err=[]
    for r in out:
        if r['v'] is None: err.append('noval '+r['code']);continue
        r['name']=re.sub(r'\s+',' ',re.sub(r'(\s*-\s*\w{2}0)?\s*\(\w{2}0\)?.*$','',r['lab'])).strip(' -')
        q=dict(code=r['code'],name=r['name'],v=r['v'],fte=r['fte'])
        if r['sub']: g.append(dict(q,kids=[]))
        elif g: g[-1]['kids'].append(q)
    for p in g:
        for i in range(4):
            if not near(sum(k['v'][i] for k in p['kids']),p['v'][i],len(p['kids'])): err.append(f"{p['code']} y{i} {p['v'][i]} vs {sum(k['v'][i] for k in p['kids'])}")
    if tot and not near(sum(p['v'][1] for p in g),tot[1],len(g)): err.append(f"total {tot[1]} vs {sum(p['v'][1] for p in g)}")
    if not tot: err.append('no total')
    return g,tot,err
def costs(t):
    P={};cur=None;on=False;err=[];pre=None
    for l in t.split('\n'):
        if re.search(r'40-PBB\s*$',l): on=True;continue
        if re.search(r'Schedule\s*$',l): on=False;continue
        if not on: continue
        x=tail(l);s=l.strip()
        m=re.match(r'\s*([A-Z0-9]{5,6})-[A-Z]',l)
        if m and re.search(r'\d',m.group(1)) and len(x)<10: cur=m.group(1);P.setdefault(cur,dict(items={},total=None));continue
        m=re.match(r'\s*(7\d{5}[AC])-?\s*(.*)',l)
        if m:
            if len(x)>=20: 
                if cur and m.group(1)[-1]=='C': P[cur]['items'][m.group(1)]=[n(a.group()) for a in x[-5:-1]]
                pre=None
            else: pre=m.group(1)
            continue
        if pre and len(x)>=20:
            if cur and pre[-1]=='C': P[cur]['items'][pre]=[n(a.group()) for a in x[-5:-1]]
            pre=None;continue
        m=re.match(r'\s*Total ([A-Z0-9]{5,6})',l)
        if m and len(x)>=20 and m.group(1) in P: P[m.group(1)]['total']=[n(a.group()) for a in x[-5:-1]];cur=None
    for c,p in P.items():
        if not p['total']: err.append('no total '+c);continue
        s=sum(v[1] for v in p['items'].values())
        if not near(s,p['total'][1],len(p['items'])): err.append(f"{c} {p['total'][1]} vs {s}")
    return P,err

agencies = {r["agency"]: r for r in csv.DictReader(open(DATA / "agencies_2025.csv"))}
programs = {}
for r in csv.DictReader(open(DATA / "activities.csv")):
    if not r["activity"]:
        programs.setdefault(r["agency"], {})[r["program"]] = int(r["actual_2025"])
T, C = [], []
for agency, a in agencies.items():
    f = WORK / f"{agency}.txt"
    if not int(a["audited_2025"]) or not a["chapter_url"] or not f.exists():
        continue
    text = f.read_text(errors="ignore")
    groups, total, bad_t = teams(text)
    cost, bad_c = costs(text)
    if total and abs(total[1] - int(a["actual_2025"])) > 4:
        bad_t.append(f"adds to {total[1]:,.0f}, chapter says {a['actual_2025']}")
    for code, v in programs.get(agency, {}).items():
        if abs(v) > 5 and (code not in cost or not cost[code]["total"] or abs(cost[code]["total"][1] - v) > 5):
            bad_c.append(f"program {code} does not match")
    if bad_t: print(agency, "teams left out:", bad_t[:3])
    if bad_c: print(agency, "costs left out:", bad_c[:3])
    if not bad_t:
        for g in groups:
            for code, x in [("", g)] + [(k["code"], k) for k in g["kids"]]:
                T.append([agency, g["code"], code, x["name"], *map(round, x["v"]), x["fte"][1]])
    if not bad_c:
        C += [[agency, p, account, *map(round, v)] for p, x in cost.items() for account, v in x["items"].items() if any(v)]
for name, head, rows in (("teams.csv", ["agency", "division", "team", "report_name", *YEARS, "staff_2025"], T), ("costs.csv", ["agency", "program", "account", *YEARS], C)):
    with open(DATA / name, "w", newline="") as f:
        csv.writer(f, lineterminator="\n").writerows([head] + rows)
    print(name, len(rows), "rows")
