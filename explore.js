/* The zoomable chocolate bar: click a piece to break it open. Data: tree.js (TREE). Layout: d3-hierarchy's treemap. */
function explorer({pop, onmove}){
  const $=i=>document.getElementById(i),box=$('map'),TOTAL=TREE.v,YR=TREE.years||[2024,2025,2026,2027],PLAN=TREE.plan||[2026,2027],still=matchMedia('(prefers-reduced-motion: reduce)');
  const all=new Map(),usd=v=>(v<0?'−$':'$')+Math.abs(Math.round(v)).toLocaleString('en-US');
  const money=v=>{const a=Math.abs(v),s=v<0?'−':'';return s+(a>=999950?'$'+(a/1e6).toFixed(a>=1e7?1:2)+' billion':a>=1e4?'$'+Math.round(a/1e3)+' million':a>=1e3?'$'+(a/1e3).toFixed(1)+' million':usd(a*1e3))};
  const share=(v,t)=>{const p=100*v/t;return p>=99.95?'100%':p>=10?p.toFixed(0)+'%':p>=.1?p.toFixed(1)+'%':'under 0.1%'};
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const NOUN=['kinds of spending','agencies','programs','activities'];
  /* index every piece; fold pieces under 1% of their parent into one that can itself be opened */
  const costs=n=>n.c.map(([k,...y])=>({i:n.i+'~'+k,n:COSTS[k][0],d:COSTS[k][1],v:y[1],cost:true}));
  /* the same money can be split by program (does), team (who) or type of cost (buy). A piece without programs opens into the next best split. */
  function index(n,up,cat,depth,kind){n.up=up;n.cat=cat;n.depth=depth;n.kind=kind;all.set(n.i.toLowerCase(),n);if(!n.z&&kind==='who'&&up)n.z=up.z;
    if(n.o||n.c){const alt=(tag,kind,k,z)=>{if(!n.k){n.k=k;n.kind=kind;n.z=z;return n}const a={i:n.i+tag,n:n.n,v:n.v,k,z,base:n};index(a,up,cat,depth,kind);return a};
      if(n.o)n.kind=n.i==='GA0'?'buy':'does';n.cut={};if(n.k)n.cut[n.kind]=n;
      if(n.t)n.cut.who=alt('~t','who',n.t,n.i==='GC0'?'schools':'teams');if(n.c)n.cut.buy=alt('~c','buy',costs(n),'types of cost')}
    if(!n.k)return;n.k.forEach(k=>index(k,n,cat||k.i,depth+1,n.kind));
    fold(n)}
  index(TREE,null,'',0);
  function fold(n){const pos=n.k.filter(k=>k.v>0),sum=pos.reduce((s,k)=>s+k.v,0),small=pos.filter(k=>k.v<sum*.01);
    n.show=pos.length?pos:undefined;if(small.length<3||small.length===pos.length)return;
    const v=small.reduce((s,k)=>s+k.v,0),m={i:n.i+'-more',n:small.length+' smaller '+(n.z||NOUN[n.depth]||'items'),d:`Each one is under 1% of “${n.n}”. They are grouped here so you can open them.`,v,k:small,up:n,cat:n.cat||'',depth:n.depth,kind:n.kind,z:n.z,more:true};
    all.set(m.i.toLowerCase(),m);n.show=pos.filter(k=>!small.includes(k)).concat(m);small.forEach(k=>k.via=m);fold(m)}
  const parent=n=>n.via||(n.base||n).via||n.up,path=n=>{const p=[];for(;n;n=parent(n))p.unshift(n);return p};
  const color=n=>n.cat?`var(--${n.cat})`:'var(--works)';
  let at=TREE,pick=null,layer=null;

  function layout(n){const w=box.clientWidth,h=box.clientHeight;
    const r=d3.hierarchy({x:n,k:n.show.map(x=>({x,k:(x.show||[]).map(y=>({x:y}))}))},d=>d.k).sum(d=>d.k&&d.k.length?0:Math.max(d.x.v,0));
    /* parents with children that do not add up exactly still get their own printed size */
    r.children.forEach(c=>{const s=c.value;c.value=c.data.x.v;(c.children||[]).forEach(g=>g.value*=c.value/(s||1))});r.value=r.children.reduce((s,c)=>s+c.value,0);r.sort((a,b)=>(!!a.data.x.more-!!b.data.x.more)||b.value-a.value);
    return d3.treemap().paddingTop(d=>d.depth===1&&d.children?label(d.data.x,d.x1-d.x0,d.y1-d.y0).room:0).paddingRight(d=>d.depth===1?3:0).paddingBottom(d=>d.depth===1?3:0).size([w,h]).tile(d3.treemapSquarify.ratio(1.25)).round(true)(r).children}
  /* biggest type that fits the piece without breaking a word; no label if even 13px will not fit */
  const pen=document.createElement('canvas').getContext('2d'),wide=(t,f)=>{pen.font=`700 ${f}px Figtree,system-ui,sans-serif`;return pen.measureText(t).width+1};
  const brief=v=>money(v).replace(' billion','B').replace(' million','M');
  function label(x,w,h){let l=fit(x.n,x,w,h);if(!l.f&&x.a)l=fit(x.a,x,w,h);
    if(!l.f&&h>100&&w>=28&&wide(x.n,13)<h-24)l={f:13,lines:1,side:true,name:x.n,room:0};return l}
  function fit(name,x,w,h){const room=w-25;let f=Math.max(13,Math.min(26,Math.sqrt(Math.max(0,w*h))/11));const words=name.split(' ');
    while(f>13&&words.some(t=>wide(t,f)>room))f=Math.max(13,f-1);
    if(h<36||words.some(t=>wide(t,f)>room))return{room:0};
    let lines=1,line='';for(const t of words){const j=line?line+' '+t:t;if(line&&wide(j,f)>room){lines++;line=t}else line=j}
    const amt=Math.max(13,f*.78),lh=f*1.14,max=Math.max(1,Math.floor((h-20)/lh));if(lines>max)return{f,name,lines:max,room:0};
    const text=[money(x.v),brief(x.v)].find(t=>wide(t,amt)<=room),has=text&&lines*lh+amt*1.3+18<=h,used=lines*lh+(has?amt*1.3:0)+20;
    return{f,name,lines,text:has?text:'',room:h-used>24?used:0}}
  const put=(e,x,y,w,h)=>Object.assign(e.style,{left:x+'px',top:y+'px',width:Math.max(0,w)+'px',height:Math.max(0,h)+'px'});
  function tiles(n){const L=el('div','layer');
    for(const c of layout(n)){const x=c.data.x,w=c.x1-c.x0,h=c.y1-c.y0,b=el('button','piece'+(x.show?' opens':''));b.type='button';b.c=c;b.n=x;b.style.setProperty('--c',color(x));put(b,c.x0+1.5,c.y0+1.5,w-3,h-3);
      b.setAttribute('aria-label',`${x.n}, ${money(x.v)}, ${share(x.v,n.v)} of ${n.n}${x.show?'. Open':''}`);
      if(c.children&&label(x,w,h).room)for(const g of c.children){const s=el('i');s.n=g.data.x;put(s,g.x0-c.x0,g.y0-c.y0,g.x1-g.x0,g.y1-g.y0);b.append(s)}
      const t=label(x,w,h);if(t.f){const s=el('span'),name=el('b','',t.name);if(t.side)s.className='side';s.style.fontSize=t.f+'px';name.style.webkitLineClamp=t.lines;s.append(name);if(t.text)s.append(el('small','',t.text));b.append(s)}
      if(x===pick)b.classList.add('on');L.append(b)}
    return L}

  function go(n,anim=true){
    if(!n)return;let leaf=null;if(!n.show){leaf=n;while(!n.show)n=parent(n)}
    const from=at,old=layer;at=n;pick=leaf;
    if(window.d3&&box.clientWidth){const fresh=tiles(n);box.append(fresh);layer=fresh;
      if(old&&anim&&from!==n&&!still.matches&&fresh.animate){zoom(old,fresh,from,n)}else old&&old.remove()}
    crumbs();cuts();panel(leaf||n);onmove&&onmove((leaf||n).i)}
  /* going in: the clicked piece grows to fill the bar. Coming out: the bar shrinks back into its piece. */
  function zoom(old,fresh,from,n){const W=box.clientWidth,H=box.clientHeight,opt={duration:520,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'};
    const step=(a,b)=>{const p=path(b);const i=p.indexOf(a);return i>=0?p[i+1]:null};
    const inn=step(from,n),out=step(n,from),L=inn?old:fresh,hit=inn||out,t=hit&&[...L.children].find(b=>b.n===(hit.base||hit));
    box.classList.add('moving');const done=()=>{old.remove();if(layer===fresh)box.classList.remove('moving')};
    if(!t){fresh.animate([{opacity:0},{opacity:1}],{duration:220});old.remove();box.classList.remove('moving');return}
    const {x0,y0,x1,y1}=t.c,sx=W/(x1-x0),sy=H/(y1-y0);
    const small=`translate(${x0}px,${y0}px) scale(${1/sx},${1/sy})`,big=`scale(${sx},${sy}) translate(${-x0}px,${-y0}px)`,id='none';
    if(inn){old.animate([{transform:id,opacity:1},{transform:big,opacity:0}],opt);fresh.animate([{transform:small,opacity:0},{opacity:1,offset:.6},{transform:id,opacity:1}],opt).onfinish=done}
    else{fresh.animate([{transform:big,opacity:0},{transform:id,opacity:1}],opt);old.style.zIndex=1;old.animate([{transform:id,opacity:1},{opacity:1,offset:.4},{transform:small,opacity:0}],opt).onfinish=done}}

  function crumbs(){const c=$('crumbs');c.textContent='';const p=path(pick||at);
    p.forEach((n,i)=>{const li=el('li');if(i===p.length-1){const s=el('span','',n.n);s.setAttribute('aria-current','page');li.append(s)}else{const b=el('button','',n.n);b.type='button';b.onclick=()=>go(n);li.append(b)}c.append(li)});
    $('back').disabled=p.length<2;c.scrollLeft=c.scrollWidth}
  function cuts(){const C=$('cuts');C.textContent='';let n=at;while(n.more)n=n.up;const here=n.base||n;let A=here;while(A&&!A.o)A=A.base||A.up;
    const has=A&&A.cut?{...A.cut}:{};if(here.cut&&here!==A)for(const k of ['does','buy'])if(here.cut[k])has[k]=here.cut[k];
    if(n.kind==='does'&&here!==A)has.does=n;const ks=['does','who','buy'].filter(k=>has[k]);
    if(ks.length<2)return C.append(el('span','soft',at.up?'Click a piece to go deeper.':'Click a piece to break it open.'));
    C.append(el('span','','Split it by'));const sc={GA0:'School',GC0:'School'}[A.i];
    ks.forEach(k=>{const b=el('button','',{does:'What it does',who:sc||'Team',buy:'What it bought'}[k]);b.type='button';b.setAttribute('aria-pressed',k===n.kind);b.onclick=()=>{go(has[k]);[...C.querySelectorAll('button')].find(x=>x.getAttribute('aria-pressed')==='true')?.focus({preventScroll:true})};C.append(b)})}
  /* 100 squares of chocolate: how much of the bigger piece this is */
  function squares(n,up){const p=100*n.v/up.v,d=el('div','squares');d.setAttribute('role','img');d.setAttribute('aria-label',`${share(n.v,up.v)} of ${up.n}`);
    for(let i=0;i<100;i++){const s=el('i'),f=Math.min(1,p-i);if(f>=.995)s.className='full';else if(f>0){s.className='part';s.style.setProperty('--f',Math.max(12,f*100)+'%')}d.append(s)}return d}
  function strip(title,parts,sum){if(parts.length>5){const rest=parts.slice(4);parts=parts.slice(0,4).concat([['Everything else',rest.reduce((s,x)=>s+x[1],0)]])}const d=el('div','strip');d.append(el('h4','',title));
    const bar=el('div','stack');parts.forEach(([,v],i)=>{const s=el('i');s.style.width=100*v/sum+'%';s.style.opacity=[1,.62,.36,.2,.12][i];bar.append(s)});d.append(bar);
    const ul=el('ul');parts.forEach(([n,v],i)=>{const li=el('li');const k=el('i');k.style.opacity=[1,.62,.36,.2,.12][i];li.append(k,`${n} ${share(v,sum)}`);ul.append(li)});d.append(ul);return d}
  function panel(x){const P=$('about'),n=x.base||x;P.textContent='';P.style.setProperty('--c',color(n));const up=parent(n);
    P.append(el('h3','',n.n));if(n.d)P.append(el('p','',n.d));
    P.append(el('p','big',money(n.v)));
    if(up&&n.v>0){P.append(squares(n,up.base||up));const c=el('p','small cap');c.append(el('b','',share(n.v,up.v)),` of ${up===TREE?(TREE.what||'everything the city spent'):up.n}`);P.append(c)}
    const per=100*n.v/TOTAL,T=el('dl','tiles'),tile=(v,t)=>{const d=el('div');d.append(el('dt','',t),el('dd','',v));T.append(d)};
    if(n.v>0){tile(n.v*1e3/pop>=1?usd(n.v*1e3/pop):'under $1','per resident');
      if(up)tile(per>=1?'$'+per.toFixed(per>=10?0:2):per>=.01?Math.round(per*100)+'¢':'under 1¢','of every $100 '+(TREE.per||'the city spent'))}
    if(n.e)tile(n.e.toLocaleString('en-US'),'full-time jobs');if(T.children.length)P.append(T);
    if(n.y){const d=el('div','strip');d.append(el('h4','','Year by year'));const m=Math.max(...n.y,1),t=el('div','years');t.style.gridTemplateColumns=`repeat(${n.y.length},1fr)`;
      n.y.forEach((v,i)=>{const c=el('div'),b=el('i');b.style.height=Math.max(2,64*v/m)+'px';if(PLAN.includes(YR[i]))b.className='plan';c.append(el('span','',v>=1e6?(v/1e6).toFixed(2)+'B':v>=1e4?Math.round(v/1e3)+'M':v>=100?(v/1e3).toFixed(1)+'M':v+'K'),b,el('small','',YR[i]));t.append(c)});
      d.append(t,el('p','soft small',(TREE.yearnote||'2026 and 2027 are approved budgets, not actual spending.')+(n.o?'':' The city sometimes moves costs between lines, so a jump can be bookkeeping.')));P.append(d)}
    const F=(names,v)=>names.map((x,i)=>[x,v[i]]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
    if(n.f){const p=F(['City taxes and fees','Federal money','Private grants'],n.f);if(p.length)P.append(strip('Who paid',p,p.reduce((s,x)=>s+x[1],0)))}
    if(n.c){const p=n.c.filter(c=>c[2]>0).map(c=>[COSTS[c[0]][0],c[2]]);if(p.length>1&&x.kind!=='buy')P.append(strip('What it bought',p,p.reduce((s,x)=>s+x[1],0)))}
    else if(n.s){const p=F(['Pay and benefits','Goods, rent and contracts','Grants, benefits and provider payments','Debt','Other'],n.s);if(p.length>1)P.append(strip('What it was spent on',p,p.reduce((s,x)=>s+x[1],0)))}
    if(n.q){const q=el('p','ask');q.append(el('b','','Worth asking: '),n.q);P.append(q)}
    if(n.w)P.append(el('p','soft small',n.w));
    let A=n;while(A&&!A.o)A=A.base||A.up;const tips=n.h||(A&&A.h);if(tips){P.append(el('h4','',up?'Worth a look':'Good places to start'));const u=el('ul','facts');tips.forEach(([id,t])=>{const li=el('li'),b=el('button','',t),k=all.get(id.toLowerCase());b.type='button';b.style.setProperty('--c',color(k));b.onclick=()=>go(k);li.append(b);u.append(li)});P.append(u)}
    if(n.g)P.append(el('p','soft small',`The budget chapter lists ${money(n.g)} for this agency, slightly more than the audited total. The pieces inside use the chapter’s figures.`));
    let a=n;while(a&&!a.u)a=a.base||a.up;if(a){const p=el('p','small'),l=el('a','',TREE.link||(a===n?'Read the city’s budget chapter (PDF)':`Read the budget chapter for ${a.n} (PDF)`));l.href=a.u;p.append(l);P.append(p)}
    /* ranked list: the same pieces, readable without the chart */
    const O=$('inside');O.textContent='';const src=x.show?x:at,k=src.more?src.k:(src.k||[]);$('insideh').textContent=src===TREE?'Every kind of spending':`Everything in “${src.n}”`;
    const mx=Math.max(...k.map(x=>x.v),1);[...k].sort((a,b)=>b.v-a.v).forEach(x=>{const li=el('li'),b=el('button');b.type='button';b.style.setProperty('--c',color(x));if(x===pick)b.setAttribute('aria-current','true');
      const bar=el('i');bar.style.width=Math.max(0,100*x.v/mx)+'%';b.append(el('span','',x.n),el('b','',money(x.v)),bar);b.onclick=()=>{go(x);if(box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start',behavior:still.matches?'auto':'smooth'})};li.append(b);O.append(li)});
    if(k.some(x=>x.v<0))O.append(el('li','soft small note','Negative amounts are corrections or refunds. They can’t be drawn as pieces.'))}

  box.addEventListener('click',e=>{const b=e.target.closest('.piece');if(!b||box.classList.contains('moving'))return;const f=b.matches(':focus-visible');go(b.n);if(f)(layer.querySelector('.on')||layer.firstChild)?.focus()});
  box.addEventListener('pointermove',e=>{const b=e.target.closest('.piece');const n=e.target.n||b?.n;if(b&&e.pointerType==='mouse')tip(`${n.n}\n${money(n.v)}, ${share(n.v,n===b.n?at.v:b.n.v)} of ${n===b.n?at.n:b.n.n}`+(b.n.show?`\nClick to open ${n===b.n?'it':b.n.n}`:''),e);else $('tip').style.opacity=0});
  box.addEventListener('pointerleave',()=>$('tip').style.opacity=0);box.addEventListener('click',()=>$('tip').style.opacity=0);
  $('back').onclick=()=>go(parent(pick||at));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&(pick||at!==TREE)&&$('explore').contains(document.activeElement)&&document.activeElement!==$('find'))go(parent(pick||at))});

  /* search across every level */
  const pool=[...all.values()].filter(n=>n!==TREE&&!n.more&&!n.base&&!n.cost&&n.v>0),hits=$('hits'),find=$('find');
  find.oninput=()=>{const q=find.value.trim().toLowerCase().split(/\s+/).filter(Boolean);hits.textContent='';if(!q.length||q.join('').length<2)return hits.hidden=true;
    const r=pool.map(n=>{const s=(n.n+' '+(n.o||'')).toLowerCase(),d=(n.d||'').toLowerCase();return q.every(w=>s.includes(w))?[2,n]:q.every(w=>s.includes(w)||d.includes(w))?[1,n]:null}).filter(Boolean).sort((a,b)=>b[0]-a[0]||b[1].v-a[1].v).slice(0,8);
    r.forEach(([,n])=>{const li=el('li'),b=el('button');b.type='button';b.append(el('span','',n.n),el('small','',path(n).slice(1,-1).filter(x=>!x.more).map(x=>x.n).join(' › ')||'Kind of spending'),el('b','',money(n.v)));b.onclick=()=>{hits.hidden=true;find.value='';go(n)};li.append(b);hits.append(li)});
    if(!r.length)hits.append(el('li','none','Nothing by that name. Try “police”, “parks” or “trash”.'));hits.hidden=false};
  find.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();hits.querySelector('button')?.click()}if(e.key==='Escape')hits.hidden=true;if(e.key==='ArrowDown'){e.preventDefault();hits.querySelector('button')?.focus()}};
  hits.onkeydown=e=>{const b=[...hits.querySelectorAll('button')],i=b.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();b[i+1]?.focus()}if(e.key==='ArrowUp'){e.preventDefault();(b[i-1]||find).focus()}if(e.key==='Escape'){hits.hidden=true;find.focus()}};
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.search'))hits.hidden=true});

  const size=new ResizeObserver(()=>{if(box.clientWidth!==size.w||box.clientHeight!==size.h){size.w=box.clientWidth;size.h=box.clientHeight;go(pick||at,false)}});
  const open=id=>all.get(String(id||'').toLowerCase());
  addEventListener('hashchange',()=>{const n=open(location.hash.slice(1))||(location.hash.length<2?TREE:null);if(n&&n!==(pick||at))go(n)});
  go(open(location.hash.slice(1))||TREE,false);size.observe(box);
  return id=>{const n=open(id);if(n)go(n,false)}}
