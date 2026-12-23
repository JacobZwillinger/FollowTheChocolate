"""Rebuild data/agencies_2025.csv and data/activities.csv from the city's PDFs. Needs curl and pdftotext.

Run: python3 scripts/extract_chapters.py [work folder]

1. Downloads the FY 2027 budget chapters (they carry 2025 actuals) and the 2025 audited report.
2. Reads Table 2 (who paid), Table 3 (type of cost) and Table 4 (programs and activities) from each chapter.
3. Reads Exhibit D-1 of the audited report and matches each line to a chapter.
It prints anything that does not reconcile. build_tree.py then checks the CSV files again.
"""
import collections, csv, html, json, os, pathlib, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor as T

DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
os.makedirs(sys.argv[1] if len(sys.argv) > 1 else "work", exist_ok=True)
os.chdir(sys.argv[1] if len(sys.argv) > 1 else "work")
for d in ("ch", "a25"):
    os.makedirs(d, exist_ok=True)

# 1. download
def get(u,o=None):
    r=subprocess.run(['curl','-sfL','-m','120','--retry','3',u]+(['-o',o] if o else []),capture_output=True); return r.stdout.decode(errors='ignore') if not o else r.returncode
F={1822606:'gov',1822611:'econ',1822616:'safety',1822621:'edu',1822626:'human',1822631:'ops',1822636:'fin',1822641:'ent'}
jobs=[]
for n,f in F.items():
    for h,t in re.findall(r'<a[^>]*href="/node/(18\d+)"[^>]*title="(20\d\d [^"]*)"',get(f'https://cfo.dc.gov/node/{n}')):
        jobs.append((f,h,html.unescape(t)))
def do(j):
    f,h,t=j; p=get(f'https://cfo.dc.gov/node/{h}')
    m=re.findall(r'href="([^"]*\.pdf[^"]*)"',p)
    if not m: return (*j,None)
    u=html.unescape(m[0]); u='https://cfo.dc.gov'+u if u[0]=='/' else u
    rc=get(u,f'ch/{h}.pdf'); subprocess.run(['pdftotext','-layout',f'ch/{h}.pdf',f'ch/{h}.txt'])
    return (*j,u if rc==0 else None)
with T(8) as p: r=list(p.map(do,jobs))
json.dump([dict(func=a,node=b,title=c,url=d) for a,b,c,d in r],open('index.json','w'),indent=1)
print(len(r)); print([x for x in r if not x[3]])
ACFR = "https://cfo.dc.gov/sites/default/files/dc/sites/ocfo/page_content/attachments/FY%202025%20ACFR%20021826_ADA%20Compliant.pdf"
get(ACFR, "a25/full.pdf"); subprocess.run(["pdftotext", "-layout", "a25/full.pdf", "a25/full.txt"])

# 2. chapter tables
NUM=re.compile(r'(?<!\S)(-?\$?[\d,]*\d(?:\.\d*)?|N/A)(?!\S)')
def n(x): return None if x=='N/A' else float(x.replace(',','').replace('$',''))
CODE=re.compile(r'\s*((?=[A-Z0-9]*\d)[A-Z0-9]{5,6})\s?-(?=\s|[A-Z]|$|\S)')
def tail(l): 
    """numeric columns at the right end of a line"""
    m=list(NUM.finditer(l)); 
    while m and l[m[-1].end():].strip(): return []
    k=len(m)-1
    while k>0 and l[m[k-1].end():m[k].start()].strip()=='' : k-=1
    return m[k:]
def rows_activity(txt):
    recs=[];on=False;rec=None
    for l in txt.split('\n'):
        if re.search(r'Table \w{3}-4A?\s*$',l) or re.match(r'\s*Table \w{3}-4A?\s*$',l): on='h';continue
        if not on: continue
        if re.match(r'\s*Table \w{3}-5',l) or re.match(r'\s*(Program|Division|Division/Office) Description',l) or 'Note: For more detailed' in l: on=False;continue
        if on=='h':
            if re.match(r'\s*(Division/Program and Activity|Division/Office|Program and Activity)',l): on=True
            continue
        if 'Approved Budget and Financial' in l or re.match(r'\s*([A-H]-\d+)\s*$',l) or 'Change is calculated' in l or 'add up due' in l or not l.strip(): continue
        if re.match(r'\s*TOTAL\b.*(OPERATING|BUDGET)',l) or re.match(r'\s*TOTAL APPROVED',l): rec=dict(code='TOTAL',lab=[],nums=[]);recs.append(rec)
        elif CODE.match(l): m=CODE.match(l); rec=dict(code=m.group(1),lab=[],nums=[]);recs.append(rec); l=' '*m.end()+l[m.end():]
        if rec is None: continue
        t=tail(l)
        if len(t)>=9: rec['lab'].append(l[:t[0].start()].strip()); rec['nums'].append([x.group() for x in t])
        elif t and len(t)<=4 and all(re.fullmatch(r'-?[\d,]+\.?\d*',x.group()) for x in t) and t[0].start()>30:
            rec['lab'].append(l[:t[0].start()].strip()); rec['nums'].append([x.group() for x in t])
        else: rec['lab'].append(l.strip())
    out=[]
    for r in recs:
        if not r['nums']: r['v']=None; out.append(r); continue
        full=max(r['nums'],key=len)[:]; short=[x for x in r['nums'] if len(x)!=len(full)]
        w=len(full)
        # wrapped digits: "1,029,00" above, "8 942,033 ..." beside
        if short and re.search(r',\d{1,2}$|,$',short[0][0]):
            for i,x in enumerate(short[0]): full[i]=x+full[i]
        r['v']=[n(x) or 0 for x in full[:4]]; f=full[6:] if w==12 else full[5:]
        r['fte']=[n(x) for x in f[:4]]
        name=re.sub(r'\s+',' ',' '.join(x for x in r['lab'] if x)).strip(' -'); r['name']=re.sub(r'(\s*-)?\s*(\w{2}0)?\s*\(\w{2}0\)$','',name)
        out.append(r)
    return out
def near(a,b,k): return all(abs(x-y)<=max(3,k*.7) for x,y in zip(a,b))
def build(rs):
    tots=[r['v'] for r in rs if r['code']=='TOTAL']; tot=[sum(c) for c in zip(*tots)] if tots else None
    rs=[r for r in rs if r['code']!='TOTAL']; err=[r['code'] for r in rs if r['v'] is None]; rs=[r for r in rs if r['v']]
    node=lambda r:dict(code=r['code'],name=r.get('name',''),v=r['v'],fte=r['fte'])
    progs=[]
    if rs and any(re.fullmatch(r'\d{5}',r['code']) for r in rs):       # cost centres: parent first
        for r in rs:
            if re.fullmatch(r'\d{5}',r['code']): progs[-1]['kids'].append(node(r))
            else: progs.append({**node(r),'kids':[]})
        for p in progs:
            if not near([sum(k['v'][i] for k in p['kids']) for i in range(4)],p['v'],len(p['kids'])): err.append('kids!='+p['code'])
    else:
        pend=[]
        for r in rs:
            if pend and near([sum(k['v'][i] for k in pend) for i in range(4)],r['v'],len(pend)): progs.append({**node(r),'kids':pend}); pend=[]
            else: pend.append(node(r))
        if pend: err.append('orphans '+str([p['code'] for p in pend]))
    return progs,tot,err
def grab(txt,k):
    """lines of tables X-k"""
    on=False
    for l in txt.split('\n'):
        if re.search(r'^\s*Table \w{3}-%d\s*$'%k,l): on=True;continue
        if re.search(r'^\s*Table \w{3}-\d',l) or 'Percent change is based' in l: on=False
        if on: yield l
def objects(txt):
    o={}
    for l in grab(txt,3):
        m=re.match(r'\s*(7\d{5}C)-(.*?)\s{2,}(.*)',l)
        if m:
            v=[n(x) for x in NUM.findall(m.group(3))][:4]; a=o.setdefault(m.group(1),[m.group(2).strip(),[0]*4]); a[1]=[x+(y or 0) for x,y in zip(a[1],v)]
    return o
def funds(txt):
    f={};pre='';cur=None
    for l in grab(txt,2):
        s=l.strip()
        if not s: continue
        t=tail(l); lab=(l[:t[0].start()] if t else l).strip(); 
        if len(t)>=9 or (t and len(t)>=9):
            full=(pre+' '+lab).strip(); 
            m=re.search(r'(TOTAL FOR.*|GROSS FUNDS|LOCAL FUND.*|DEDICATED.*)$',full)
            f[(m.group(1) if m else full)]=[n(x.group()) or 0 for x in t[:4]]; pre=''
        else: pre=(pre+' '+lab).strip()
    return f
if True:
    out={};bad=[]
    for e in json.load(open('index.json')):
        t=open(f"ch/{e['node']}.txt",errors='ignore').read()
        ops=re.search(r'OPERATING BUDGET\s+(.*)',t); ops=[(n(x) or 0) for x in NUM.findall(ops.group(1))][:4] if ops else None
        p,tot,err=build(rows_activity(t)); s=[sum(x['v'][i] for x in p) for i in range(4)]
        if not tot or not near(s,tot,len(p)): err.append(f'sum {s} tot {tot}')
        if tot and ops and any(abs(a/1000-b)>3 for a,b in zip(ops,tot)): err.append(f'ops {ops} tot {tot}')
        o=objects(t); os_=[sum(x[1][i] for x in o.values()) for i in range(4)]
        if ops and abs(os_[1]-ops[1]/1000)>10: err.append(f'objects {os_[1]} vs {ops[1]/1000}')
        f=funds(t)
        gf=f.get('GROSS FUNDS'); parts=sum(v[1] for k,v in f.items() if k.startswith('TOTAL FOR'))
        if ops and gf and abs(parts-ops[1]/1000)>6: err.append(f'funds {parts} vs {ops[1]/1000}')
        out[e['node']]=dict(**e,summary=ops,progs=p,total=tot,objects=o,funds=f,err=err)
        if err: bad.append((e['func'],e['node'],e['title'][:45],err))
    json.dump(out,open('parsed.json','w'),indent=1)
    print(len(out)-len(bad),'ok of',len(out)); [print(b) for b in bad]

# 3. audited exhibit
P=json.load(open('parsed.json')); s=open('a25/full.txt',errors='ignore').read().split('\f')
FUN={'Governmental direction and support':'gov','Economic development and regulation':'econ','Public safety and justice':'safety','Public education system':'edu','Human support services':'human','Operations and infrastructure':'ops','Debt service - issuance costs':'debt','Transfer out':'transfer'}
rows=[];cur=None;pre='';tot={};first=True
for p in s[200:204]:
    for l in p.split('\n'):
        t=l.strip()
        if t in FUN and not (t.startswith('Debt') and cur=='debt'): cur=FUN[t];pre='';continue
        m=re.match(r'(.*?)\s{2,}\$?\s*([\d,]+|-)\s+\$?\s*([\d,]+|-)\s+\$?\s*([\d,]+|-)\s+\$?\s*([\d,]+|-)$',t)
        if m and cur:
            v=[0 if x=='-' else int(x.replace(',','')) for x in m.groups()[1:]]; nm=(pre+' '+m.group(1)).strip();pre=''
            if nm.startswith('Total'): tot[nm]=v
            else: rows.append((cur,nm,v))
        elif cur and l.startswith((' '*2,)) and not re.search(r'DISTRICT|SCHEDULE|For the Year|\$000|Budget|Original|Exhibit|notes to',t) and t: pre=t
for f in FUN.values(): 
    print(f,sum(r[2][2] for r in rows if r[0]==f),len([1 for r in rows if r[0]==f]))
print(tot); print('grand',sum(r[2][2] for r in rows))
norm=lambda x:set(re.sub(r'[^a-z ]','',x.lower().replace('’','').replace("'",'').replace('-',' ')).split())-{'of','the','and','for','on','district','columbia','dc','office','department','subsidy','account','agency','washington','metropolitan','metro'}
used={};MAN={'Office of LGBTQ Affairs':'1822741','AY26 public charter school advance appropriations':'1823031','AY26 public school advance appropriations':'1823041','Housing production trust fund':'1823331','Housing authority subsidy':'1822851','Housing production trust fund subsidy':'1822856'}
out=[]
for f,nm,v in rows:
    b=None
    if f!='debt':
        b=MAN.get(nm)
        if not b:
            c=sorted(((abs((e['summary'] or [0]*4)[1]/1000-v[2]),-len(norm(nm)&norm(e['title'][9:])),k) for k,e in P.items() if len(norm(nm)&norm(e['title'][9:]))>=min(1,len(norm(nm)))),key=lambda x:(x[0]>2,x[1] if x[0]>2 else 0,x[0]))
            b=c[0][2] if c else None
    e=P.get(b); d=(e['summary'] or [0]*4)[1]/1000-v[2] if e else None
    out.append(dict(func=f,name=nm,budget=v[1],original=v[0],actual=v[2],node=b,diff=d))
    if d is None or abs(d)>2: print('CHECK',f,nm,v[2],b,e and e['title'],d)
json.dump(out,open('d1.json','w'),indent=1)
seen={}
for o in out: seen.setdefault(o['node'],[]).append(o['name'])
print({k:v for k,v in seen.items() if len(v)>1})
print('unused',[(e['func'],e['title'],(e['summary'] or [0,0])[1]) for k,e in P.items() if k not in seen and e['func']!='ent'])

# 4. one record per agency
P=json.load(open('parsed.json'));D=json.load(open('d1.json'))
ag={}
for o in D:
    k=o['node']
    if o['name']=='District of Columbia public schools': k='1823041'
    if o['func']=='debt': k='debt-'+str(len([1 for a in ag.values() if a['func']=='debt'])+1)
    a=ag.setdefault(k,dict(func=o['func'],report_name=o['name'],audited=0,budget=0,original=0,parts=[]))
    a['audited']+=o['actual'];a['budget']+=o['budget'];a['original']+=o['original'];a['parts'].append([o['name'],o['actual']])
codes={'debt-1':'DS0','debt-2':'DT0','debt-3':'ZB0','debt-4':'ZC0'}
dv={'DS0':[1029396,1063262,1323335,1300382],'DT0':[2253,2247,2260,2260],'ZB0':[4114,10244,11000,13000],'ZC0':[4008,14411,17675,17675]}
out=[]
for k,a in ag.items():
    if k in codes: out.append(dict(a,id=codes[k],title=a['report_name'],years=dv[codes[k]],programs=[],objects={},funds={},url=P['1823281']['url'],chapter='1823281'));continue
    e=P[k]; code=e['title'].split()[1]
    f=e['funds'];g=lambda s:next((v[1] for n,v in f.items() if n.startswith(s)),0)
    fund={'city':g('TOTAL FOR GENERAL'),'federal':g('TOTAL FOR FEDERAL'),'private':g('TOTAL FOR PRIVATE')}
    o={n:v for n,v in e['objects'].items()}
    out.append(dict(a,id=code,title=e['title'][9:],years=[x/1000 for x in e['summary']],programs=e['progs'],objects=o,funds=fund,fund_total=(f.get('GROSS FUNDS') or [0,0])[1],url=e['url'],chapter=k))
json.dump(out,open('base.json','w'),indent=1)

# 5. write the CSV files
S='';R=str(DATA)+'/'
B=json.load(open(S+'base.json'))
CL=lambda c:'pay' if c.startswith('701') else 'debt' if c.startswith('718') else 'grants' if c.startswith('714') else 'goods' if c[:3] in('711','712','713','717') else 'other'
i=lambda x:int(round(x or 0))
with open(R+'agencies_2025.csv','w',newline='') as f:
    w=csv.writer(f);w.writerow('category,agency,report_name,audited_2025,actual_2024,actual_2025,approved_2026,approved_2027,city_funds_2025,federal_funds_2025,private_funds_2025,pay_2025,goods_2025,grants_2025,debt_2025,other_2025,chapter_url'.split(','))
    for a in B:
        o=dict.fromkeys(['pay','goods','grants','debt','other'],0)
        for c,(n,v) in a['objects'].items(): o[CL(c)]+=v[1]
        fu=a['funds'] or dict(city=0,federal=0,private=0)
        w.writerow([a['func'],a['id'],a['report_name'],a['audited'],*[i(x) for x in a['years']],*[i(fu[k]) for k in('city','federal','private')],*[i(v) for v in o.values()],a['url']])
with open(R+'activities.csv','w',newline='') as f:
    w=csv.writer(f);w.writerow('agency,program,activity,report_name,actual_2024,actual_2025,approved_2026,approved_2027'.split(','))
    for a in B:
        for p in a['programs']:
            w.writerow([a['id'],p['code'],'',p['name'],*map(i,p['v'])])
            for q in p['kids']: w.writerow([a['id'],p['code'],q['code'],q['name'],*map(i,q['v'])])
        if a['id']=='GA0':
            for cl,nm in(('PAY','PAY AND BENEFITS'),('BUY','EVERYTHING ELSE')):
                it={c:x for c,x in a['objects'].items() if (CL(c)=='pay')==(cl=='PAY')}
                w.writerow(['GA0',cl,'',nm,*[i(sum(x[1][j] for x in it.values())) for j in range(4)]])
                for c,(n,v) in it.items(): w.writerow(['GA0',cl,c,n,*map(i,v)])
