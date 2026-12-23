/* Per-resident spending by service across cities. Data: compare.js (CMP, FNS). */
function compareView(me,base){
  const $=i=>document.getElementById(i),sel=$('fn'),el=(t,x)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;return e};
  const usd=v=>'$'+v.toLocaleString('en-US'),count=k=>Object.values(CMP).filter(c=>c.f[k]).length;
  const ks=Object.keys(FNS).filter(k=>k!=='89'&&count(k)>=5&&(!me||CMP[me].f[k])).sort((a,b)=>FNS[a].localeCompare(FNS[b]));
  sel.append(new Option('Total spending','t'));ks.forEach(k=>sel.append(new Option(FNS[k],k)));sel.value=ks.includes('62')?'62':'t';
  const draw=()=>{const k=sel.value,L=$('cmp');L.textContent='';const v=c=>k==='t'?[c.t,0]:c.f[k];
    const has=Object.entries(CMP).filter(([,c])=>v(c)).sort((a,b)=>v(b[1])[0]-v(a[1])[0]),no=Object.entries(CMP).filter(([,c])=>!v(c)),m=v(has[0][1])[0];
    has.forEach(([s,c])=>{const li=el('li'),a=el('a'),b=el('i');if(s===me)li.className='me';a.href=s==='washington'?base+'../':base+s+'/';b.style.width=100*v(c)[0]/m+'%';a.append(el('span',c.n+(v(c)[1]?' (est.)':'')),b,el('b',usd(v(c)[0])));li.append(a);L.append(li)});
    $('cmpn').textContent=(no.length?'Nothing listed for '+no.map(x=>x[1].n).join(', ')+'. ':'')+(k==='t'?'Totals mostly show how many jobs a city government does. New York, for example, runs its schools and subways, while many cities do neither. ':'')+'Survey year 2024, except Austin, which is 2023. “Est.” means the Census Bureau estimated the figure. The bureau does not review single-city figures one by one, so treat small gaps as noise.'};
  sel.onchange=draw;draw()}
