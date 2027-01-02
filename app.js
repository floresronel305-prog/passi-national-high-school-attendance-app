'use strict';
/* ---------- icons (24x24 stroke) ---------- */
const IC={mute:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4M3 3l18 18"/>',spark:'<path d="M12 3l1.9 5.6L19.500 10.500l-5.600 1.900L12 18l-1.900-5.600L4.500 10.500l5.600-1.900zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
check:'<rect x="4" y="4" width="16" height="17" rx="3"/><path d="M9 2.5h6V6H9zM8.5 13.5l2.5 2.5 4.5-5"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-5.5 6.500-5.5s6.500 1.9 6.500 5.500M16 4.700a3.500 3.500 0 0 1 0 6.600M17.500 14.800c2.400.6 4 2.400 4 5.200"/>',
id:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2.2"/><path d="M5.8 16.500c.5-2 1.700-3 3.200-3s2.700 1 3.200 3M14.500 9.500h3.500M14.500 13.500h3.500"/>',
chart:'<path d="M4 4v16h16M8.500 16v-5M13 16V7M17.500 16v-8"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
file:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
grid:'<rect x="4" y="4" width="6" height="6" rx="1.500"/><rect x="14" y="4" width="6" height="6" rx="1.500"/><rect x="4" y="14" width="6" height="6" rx="1.500"/><rect x="14" y="14" width="6" height="6" rx="1.500"/>',
ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
shield:'<path d="M12 3 4.500 6v6c0 4.500 3.200 7.500 7.500 9 4.300-1.500 7.500-4.500 7.500-9V6z"/><path d="m9 12 2 2 4-4"/>',
search:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6.500 7l1 14h9l1-14M10 11v6M14 11v6"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"/>',
down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',up:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
print:'<path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z"/>',
msg:'<path d="M4 5h16v12H10l-5 4v-4H4z"/>',
moon:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200 19 19M19 5l-1.800 1.800M6.800 17.200 5 19"/>',
monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M9 21h6M12 17v4"/>',
phone:'<rect x="6.500" y="2.500" width="11" height="19" rx="3"/><path d="M11 18.500h2"/>',
auto:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',
out:'<path d="M10 4H4v16h6M15 8l4 4-4 4M19 12H9"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- data ---------- */
const P=[['PNHS','#1c2f80','#f2b705','#f4f6fb'],['Sky Blue','#0284c7','#06b6d4','#f3f8fc'],['Ocean','#1d4ed8','#0891b2','#eef5ff'],['Purple','#7c3aed','#a855f7','#f8f6ff'],['Emerald','#047857','#10b981','#f2faf7'],['Rose','#be185d','#f472b6','#fff5f9'],['Sunset','#c2410c','#f59e0b','#fff8f2'],['Navy','#1e3a8a','#3b82f6','#f4f6fc'],['Slate','#475569','#94a3b8','#f6f7f9'],['Mint','#0f766e','#2dd4bf','#f2fbf9'],['Indigo','#4338ca','#8b5cf6','#f6f5ff'],['Cherry','#b91c1c','#e11d48','#fff5f5'],['Gold','#92700c','#d4a72c','#fdfaf0']];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));window.onSave?.(k)}catch(e){toast('Storage is full. Changes were not saved.')}};
let S=load('students',['A','B','C','D','E'].map((n,i)=>({id:i+1,n:'Sample Student '+n,c:['Grade 7 - Rizal','Grade 10 - STE','Grade 11 - STEM','Grade 12 - HUMSS','Grade 9 - Mabini'][i]}))),
R=load('records',{}),I=load('info',{}),G=load('grades',{}),C=load('sched',[]),N=load('news',[]);
const old=load('theme2',null);
if(old&&old.n>=0)old.n++; // preset list gained one entry at the top
let T=Object.assign({n:0,p:P[0][1],a:P[0][2],bg:P[0][3],dark:false,r:20},load('theme3',null)||(old&&(old.n!=1||old.dark)?old:{}));
let pref=load('layout','auto');

const day=(d=new Date)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ST=[['Present','ok'],['Late','clock'],['Absent','x'],['Excused','shield']];
const SUB=['English','Filipino','Mathematics','Science','Araling Panlipunan','MAPEH','TLE','ESP'];
const F=[['lrn','LRN'],['bday','Birthday','date'],['sex','Sex'],['addr','Address'],['guard','Parent / Guardian'],['phone','Contact number','tel'],['email','Email','email'],['adv','Adviser'],['login_email','Student sign-in email','email'],['login_phone','Student sign-in phone','tel']];
const V={dash:['Dashboard','home'],att:['Attendance','check'],stu:['Students','users'],pro:['Profile','id'],grd:['Grades','chart'],sch:['Schedule','calendar'],rep:['Reports','file'],ann:['Announcements','bell'],thm:['Themes','sliders'],abt:['About','info']};
let view=new URLSearchParams(location.search).get('v')||sessionStorage.getItem('view'),date=day(),q=1,sel,find='',cls='',month=day().slice(0,7),from='',to='';
window.wanted=view;if(!V[view])view='dash';

const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let tm;function toast(m){window.Sound?.play(/not|invalid|enter|no |full|more than|must|empty|first|same/i.test(m)?'error':'notify');$('toast').textContent=m;$('toast').className='show';clearTimeout(tm);tm=setTimeout(()=>$('toast').className='',2600)}
const cname=x=>x.c||'No class';
const classes=()=>[...new Set(S.map(cname))].sort();
const stat=(d,x)=>(R[d]||{})[x.id];
const count=(d,k)=>S.filter(x=>stat(d,x)==k).length;
const rate=(d,list=S)=>{const e=list.filter(x=>stat(d,x)!='Excused');return e.length?Math.round(e.filter(x=>['Present','Late'].includes(stat(d,x))).length/e.length*100):0};
const tally=(x,a='',b='')=>ST.map(([k])=>Object.entries(R).filter(([d,r])=>(!a||d>=a)&&(!b||d<=b)&&r[x.id]==k).length);
const atRisk=()=>S.map(x=>[x,tally(x)[2]]).filter(v=>v[1]>=3).sort((a,b)=>b[1]-a[1]);
const shown=()=>S.filter(x=>(!cls||cname(x)==cls)&&(x.n+' '+cname(x)+' '+((I[x.id]||{}).lrn||'')).toLowerCase().includes(find.toLowerCase())).sort((a,b)=>a.n.localeCompare(b.n));

/* ---------- pieces ---------- */
const FX='<i class="halo"></i><i class="orbit"></i><i class="flame"></i><i class="sparks"><b></b><b></b><b></b><b></b><b></b><b></b></i>';
const logo=(c='')=>`<span class="logo ${c}" role="img" aria-label="PNHS logo"><img src="logo-gear.png" alt=""><img src="logo-core.png" alt="">${FX}</span>`;
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const btn=(act,icon,label,cl='',extra='')=>`<button class="btn ${cl}" data-act="${act}" ${extra}>${ic(icon)}${label}</button>`;
const ib=(act,icon,title,id,cl='')=>`<button class="btn icon ${cl}" data-act="${act}" data-id="${id}" title="${title}" aria-label="${title}">${ic(icon)}</button>`;
const empty=(icon,t)=>`<div class="empty">${ic(icon)}<p>${t}</p></div>`;
const person=(x,sub,act='open')=>`<button class="who" data-act="${act}" data-id="${x.id}"><span class="av">${esc(x.n.split(/\s+/).filter(Boolean).map(w=>w[0]).slice(-2).join('').toUpperCase())}</span><span><b>${esc(x.n)}</b><small>${esc(sub??cname(x))}</small></span></button>`;
const tile=(icon,c,l,n)=>`<div class="card stat" style="--c:${c}"><span class="chip">${ic(icon)}</span><div><b>${n}</b><small>${l}</small></div></div>`;
const searchBar=()=>`<input class="grow" id="find" type="search" placeholder="Search name, class or LRN" aria-label="Search" value="${esc(find)}"><select id="cls" class="grow" aria-label="Class"><option value="">All classes</option>${classes().map(c=>`<option ${c==cls?'selected':''}>${esc(c)}</option>`).join('')}</select>`;
const field=(id,l,v,t='text')=>`<label>${l}<input id="${id}" type="${t}" value="${esc(v)}"></label>`;
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<18?'Good afternoon':'Good evening'};
function week(){let h='';for(let i=6;i>=0;i--){const d=new Date;d.setDate(d.getDate()-i);const p=rate(day(d));h+=`<div><span>${p}%</span><i style="height:${p*.7}%"></i>${d.toLocaleDateString('en',{weekday:'short'})}</div>`}return `<div class="bars">${h}</div>`}

/* ---------- screens ---------- */
const insight=()=>{const t=day(),left=S.filter(x=>!stat(t,x)).length,r=atRisk();
 if(!S.length)return 'Add your students to get started.';
 if(left)return `${left} student${left>1?'s are':' is'} still unmarked today. Tap for a summary.`;
 return r.length?`All marked. ${r.length} need${r.length>1?'':'s'} follow-up for repeated absences.`:`All marked. Attendance today is ${rate(t)}%.`};
const screens={
dash(){const t=day(),marked=S.filter(x=>stat(t,x)),risk=atRisk();
return `<div class="hero"><span class="stars" aria-hidden="true"></span><div><p>${new Date().toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric'})}</p><h2>${greet()}, Admin!</h2><p>${marked.length} of ${S.length} students marked today.</p><p style="margin-top:12px">${btn('go','check','Take attendance','',"data-v=att")} <button class="btn ghost" data-act="ai">${ic('spark')}Ask AI</button></p></div><div class="ringbox"><div class="ring" style="--v:${rate(t)}"><b>${rate(t)}%</b></div><small>Present today</small></div></div>
<button class="card insight" data-act="ai" data-id="summary"><span class="chip">${ic('spark')}</span><span><b>AI insight</b><small>${insight()}</small></span></button>
<div class="stats">${tile('users','#2563eb','Total students',S.length)}${ST.map(([k,i],n)=>tile(i,['var(--ok)','var(--late)','var(--bad)','var(--exc)'][n],k+' today',count(t,k))).join('')}${tile('grid','#0891b2','Classes',classes().length)}</div>
<div class="quick">${[['stu','plus','Add student'],['rep','file','Reports'],['sch','calendar','Schedule'],['ann','bell','Announce']].map(([v,i,l])=>`<button class="card" data-act="go" data-v="${v}"><span class="chip">${ic(i)}</span>${l}</button>`).join('')}</div>
<div class="two"><div class="card"><div class="head"><h2>Last 7 days</h2><small>attendance rate</small></div>${week()}</div>
<div class="card"><h2>Classes today</h2>${classes().map(c=>{const p=rate(t,S.filter(x=>cname(x)==c));return `<div class="row"><span style="flex:1;min-width:120px">${esc(c)}</span><span class="meter"><i style="width:${p}%"></i></span><b>${p}%</b></div>`}).join('')||empty('grid','No classes yet.')}</div>
<div class="card"><h2>Needs follow-up</h2><small>3 or more absences</small>${risk.slice(0,6).map(([x,n])=>`<div class="row">${person(x)}<span class="tag Absent">${n} absent</span></div>`).join('')||empty('shield','No students with 3 or more absences.')}</div>
<div class="card"><h2>Latest announcements</h2>${N.slice(0,3).map(n=>`<div class="row">${esc(n)}</div>`).join('')||empty('bell','No announcements yet.')}</div></div>`},

att(){const list=shown();
return `<div class="card"><div class="head"><h2>Quick check-in</h2><small>Type or scan an LRN, then press Enter</small></div><div class="tools"><input class="grow" id="scan" placeholder="LRN or full name" aria-label="LRN or name" autocomplete="off">${btn('scan','ok','Present','primary')}</div></div>
<div class="card"><div class="tools"><input type="date" id="d" value="${date}" class="grow" aria-label="Date">${searchBar()}</div>
<div class="tools" style="margin-top:10px">${btn('all','ok','Mark all present','primary')}${btn('clear','x','Clear')}<span class="mut">${list.filter(x=>stat(date,x)).length}/${list.length} marked</span></div></div>
<div class="card">${list.map(x=>{const s=stat(date,x),ph=(I[x.id]||{}).phone;return `<div class="row">${person(x)}${(s=='Absent'||s=='Late')&&ph?`<a class="btn" href="sms:${esc(String(ph).replace(/[^\d+]/g,''))}?body=${encodeURIComponent(`Good day. ${x.n} was marked ${s} on ${date}. - Passi National High School`)}">${ic('msg')}Text guardian</a>`:''}<div class="marks">${ST.map(([k,i])=>`<button class="mark ${k} ${s==k?'on':''}" data-act="mark" data-id="${x.id}" data-k="${k}" aria-pressed="${s==k}">${ic(i)}${k}</button>`).join('')}</div></div>`}).join('')||empty('search','No results found.')}</div>`},

stu(){const list=shown();
return `<div class="card"><h2 style="margin-bottom:10px">Add a student</h2><div class="tools"><input class="grow" id="nm" placeholder="Full name" aria-label="Student name"><input class="grow" id="cl" placeholder="Grade and section" aria-label="Grade and section">${btn('add','plus','Add','primary')}</div>
<details style="margin-top:12px"><summary>Add many at once</summary><textarea id="bulk" placeholder="One student per line:&#10;Juan Dela Cruz, Grade 11 - STEM" style="margin:8px 0" aria-label="Bulk list"></textarea>${btn('bulk','up','Import list')}</details>
<div class="tools" style="margin-top:12px"><label class="btn">${ic('up')}Import from Excel<input type="file" id="xlsx" accept=".xlsx,.csv" hidden></label>${btn('template','down','Excel template')}</div></div>
<div class="card"><div class="tools">${searchBar()}</div>${list.map(x=>`<div class="row">${person(x)}${ib('open','id','Profile',x.id)}${ib('edit','edit','Edit',x.id)}${ib('del','trash','Delete',x.id,'danger')}</div>`).join('')||empty('users','No students found.')}</div>`},

pro(){const x=S.find(s=>s.id==sel);if(!x)return `<div class="card">${empty('users','Add a student first.')}</div>`;
const [y,m]=month.split('-').map(Number),first=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate(),t=tally(x);
let cal=['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span class="h">${d}</span>`).join('')+'<span class="x"></span>'.repeat(first);
for(let d=1;d<=n;d++){const s=stat(month+'-'+String(d).padStart(2,'0'),x);cal+=`<span class="${ST.some(v=>v[0]==s)?s:''}" title="${esc(s||'')}">${d}</span>`}
return `${picker()}<div class="card"><div class="head">${person(x)}${btn('go','chart','Grades','',"data-v=grd")}</div><div class="tools">${ST.map(([k],i)=>`<span class="tag ${k}">${k}: ${t[i]}</span>`).join('')}</div></div>
<div class="two"><div class="card"><div class="head"><h2>Attendance calendar</h2><input type="month" id="month" value="${month}" style="width:auto" aria-label="Month"></div><div class="cal">${cal}</div></div>
<div class="card"><h2 style="margin-bottom:10px">Information</h2><div class="form">${F.map(f=>field('i_'+f[0],f[1],(I[x.id]||{})[f[0]],f[2])).join('')}</div>${btn('info','ok','Save profile','primary')}</div></div>`},

grd(){const x=S.find(s=>s.id==sel);if(!x)return `<div class="card">${empty('users','Add a student first.')}</div>`;
const g=(G[x.id]||{})[q]||{},v=SUB.map(s=>g[s]).filter(n=>n!=null),avg=v.length?v.reduce((a,b)=>a+b,0)/v.length:null;
return `${picker()}<div class="card"><div class="head"><div><h2>${esc(x.n)}, Quarter ${q}</h2><small>${esc(cname(x))}</small></div><div>${avg==null?'<small>No grades yet</small>':`<b style="font-size:1.6rem">${avg.toFixed(2)}</b> <span class="tag ${avg>=75?'Present':'Absent'}">${avg>=75?'Passed':'Below 75'}</span>`}</div></div>
<div class="seg noprint" style="margin-bottom:14px">${[1,2,3,4].map(n=>`<button class="${q==n?'on':''}" data-act="q" data-id="${n}">Q${n}</button>`).join('')}</div>
<div class="form">${SUB.map((s,i)=>field('g'+i,s,g[s],'number')).join('')}</div><div class="tools noprint">${btn('grades','ok','Save grades','primary')}${btn('print','print','Print')}</div></div>`},

sch(){return `<div class="card noprint"><div class="form">${field('c_d','Day','')}${field('c_t','Time','','time')}${field('c_s','Subject','')}${field('c_c','Class and room','')}</div>${btn('addc','plus','Add schedule','primary')}</div>
<div class="card">${C.map((r,i)=>`<div class="row"><span class="chip">${ic('calendar')}</span><div style="flex:1"><b>${esc(r[2])}</b><br><small>${esc([r[0],r[1],r[3]].filter(Boolean).join(' · '))}</small></div>${ib('delc','trash','Delete',i,'danger noprint')}</div>`).join('')||empty('calendar','No schedule yet.')}</div>`},

rep(){return `<div class="card noprint"><div class="form"><label>From<input type="date" id="from" value="${from}"></label><label>To<input type="date" id="to" value="${to}"></label></div><div class="tools">${searchBar()}</div><div class="tools" style="margin-top:10px">${btn('xlsx','down','Download Excel','primary')}${btn('csv','down','Download CSV')}${btn('print','print','Print / PDF')}</div></div>
<div class="card scroll"><h2>Attendance report</h2><small>${from||'Start'} to ${to||'today'}</small><table><tr><th>Name</th><th>Class</th>${ST.map(s=>`<th>${s[0]}</th>`).join('')}</tr>${shown().map(x=>`<tr><td>${esc(x.n)}</td><td>${esc(cname(x))}</td>${tally(x,from,to).map(n=>`<td>${n}</td>`).join('')}</tr>`).join('')}</table></div>
<div class="card noprint"><h2>Backup</h2><p class="mut" style="margin:4px 0 10px">Save a copy of all your data, or restore it from a backup file.</p><div class="tools">${btn('backup','down','Download backup')}<label class="btn">${ic('up')}Restore<input type="file" id="restore" accept=".json" hidden></label></div></div>`},

ann(){return `<div class="card"><textarea id="msg" placeholder="Write an announcement" aria-label="Announcement"></textarea><div style="margin-top:10px">${btn('post','bell','Post','primary')}</div></div>
<div class="card">${N.map((n,i)=>`<div class="row"><span class="chip">${ic('bell')}</span><span style="flex:1;min-width:150px;white-space:pre-wrap">${esc(n)}</span>${ib('share','msg','Share',i)}${ib('deln','trash','Delete',i,'danger')}</div>`).join('')||empty('bell','No announcements yet.')}</div>`},

thm(){const col=(k,l)=>`<label>${l}<input type="color" data-t="${k}" value="${esc(T[k])}"></label>`;
return `<div class="card"><h2 style="margin-bottom:10px">View</h2>${viewSwitch()}</div>
<div class="card"><h2 style="margin-bottom:10px">Color themes</h2><div class="swatches">${P.map((p,i)=>`<button class="btn ${T.n==i?'on':''}" data-act="pre" data-id="${i}"><i style="background:linear-gradient(135deg,${p[1]},${p[2]})"></i>${p[0]}</button>`).join('')}</div></div>
<div class="card"><div class="form">${col('p','Primary')}${col('a','Accent')}${col('bg','Background')}<label>Corner radius<input type="range" data-t="r" min="4" max="30" value="${+T.r}"></label></div>${btn('dark',T.dark?'sun':'moon',T.dark?'Light mode':'Dark mode')}</div>`},

abt(){return `<div class="card" style="text-align:center">${logo('xl')}<h2>Passi National High School App</h2><p>Developed by Ronel Sigaya Flores, BSIT Student, PHINMA UI.</p><p class="mut">© 2027 Passi National High School</p></div>`}
};
const picker=()=>`<select id="pick" class="noprint" aria-label="Student">${S.map(x=>`<option value="${x.id}" ${x.id==sel?'selected':''}>${esc(x.n)}</option>`).join('')}</select>`;
const viewSwitch=()=>`<div class="seg">${[['auto','auto','Auto'],['web','monitor','Web'],['phone','phone','Phone']].map(([k,i,l])=>`<button class="${pref==k?'on':''}" data-act="layout" data-id="${k}">${ic(i)}${l}</button>`).join('')}</div>`;

/* ---------- frame ---------- */
const nav=(k)=>`<button class="nav ${view==k?'on':''}" data-act="go" data-v="${k}">${ic(V[k][1])}<span>${V[k][0]}</span>${k=='ann'&&N.length?`<span class="badge">${N.length}</span>`:''}</button>`;
const aiNav=()=>`<button class="nav ai-nav" data-act="ai">${ic('spark')}<span>AI Assistant</span></button>`;
const logout=()=>window.cloudLogout?`<button class="nav" data-act="logout">${ic('out')}<span>Log out</span></button>`:'';
let last;
function draw(){
 if(window.ME)return renderStudent();
 if(!S.some(x=>x.id==sel))sel=S[0]?.id;
 sessionStorage.setItem('view',view);
 $('side').innerHTML=`<div class="brand">${logo()}<div><b>Passi National High School</b><small>School App</small></div></div>${Object.keys(V).map(nav).join('')}${aiNav()}${logout()}`;
 document.documentElement.style.setProperty('--t',-performance.now()/1000+'s');
 $('top').innerHTML=`${logo('sm')}<div class="t"><h1>${V[view][0]}</h1><small>Passi National High School · <span id="net">${window.syncLabel||(navigator.onLine?'Online':'Offline · saved on this device')}</span></small></div>${viewSwitch()}<button class="btn icon" data-act="sound" aria-label="Notification sound" title="Notification sound">${ic(window.Sound?.muted?'mute':'bell')}</button><button class="btn icon" data-act="dark" aria-label="Dark mode">${ic(T.dark?'sun':'moon')}</button>${installed()?'':`<button class="btn primary install ${ask?'ready':''}" data-act="install">${ic('down')}<span>Install app</span></button>`}`;
 const tabs=['dash','att','stu'];
 const tb=tabs.map(k=>`<button class="${view==k?'on':''}" data-act="go" data-v="${k}">${ic(V[k][1])}${k=='dash'?'Home':V[k][0]}</button>`);
 tb.splice(2,0,`<button class="aitab" data-act="ai" aria-label="AI Assistant"><span>${ic('spark')}</span>AI</button>`);
 $('tabs').innerHTML=tb.join('')+`<button class="${tabs.includes(view)?'':'on'}" data-act="more">${ic('grid')}More</button>`;
 const m=$('main'),fresh=view!==last;last=view;const top=fresh?0:m.scrollTop;
 m.classList.toggle('enter',fresh);m.innerHTML=`<div class="stack">${screens[view]()}</div>`;m.scrollTop=top;
 if(fresh&&!calm())countUp(m);
}
function countUp(root){root.querySelectorAll('.stat b,.ring b').forEach(el=>{const end=parseInt(el.textContent),suffix=el.textContent.replace(/\d+/,'');if(!end)return;const t0=performance.now();
 (function step(t){const k=Math.min(1,Math.max(0,(t-t0)/900));el.textContent=Math.round(end*(1-(1-k)**3))+suffix;if(k<1&&el.isConnected)requestAnimationFrame(step)})(t0)})}
function confetti(){if(calm())return;const box=document.createElement('div');box.className='confetti';box.innerHTML=Array.from({length:70},(_,i)=>`<i style="left:${Math.random()*100}%;background:${['#f2b705','#1c2f80','#10b981','#f43f5e','#38bdf8'][i%5]};animation-delay:${Math.random()*.5}s;--x:${Math.random()*160-80}px"></i>`).join('');document.body.append(box);setTimeout(()=>box.remove(),2600)}
/* ---------- install ---------- */
function installHelp(){
 const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/mac/i.test(ua)&&navigator.maxTouchPoints>1);
 const steps=!isSecureContext?['Installing only works on a secure <b>https://</b> address','Upload all files to Firebase Hosting, Netlify or GitHub Pages','Open that link, then tap <b>Install app</b> again']
 :/FBAN|FBAV|Messenger|Instagram/i.test(ua)?['This in-app browser cannot install apps','Open the menu and choose <b>Open in browser</b>','Then tap <b>Install app</b> again']
 :ios?['Tap the <b>Share</b> button in your browser','Scroll down and choose <b>Add to Home Screen</b>','Tap <b>Add</b>']
 :/android/i.test(ua)?['Open the browser menu <b>&#8942;</b>','Choose <b>Install app</b> or <b>Add to Home screen</b>','Confirm with <b>Install</b>']
 :['In Chrome or Edge, click the <b>install icon</b> at the right of the address bar','Or open the menu and look for <b>Install this app</b>','Already installed? Open it from your apps list'];
 $('sheet').innerHTML=`<div class="guide">${logo('lg')}<h2>Install the Passi National High School App</h2><ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol><button class="btn primary" data-act="close">Got it</button></div>`;$('sheet').hidden=false}
async function install(){
 if(!ask)return installHelp();
 const p=ask;ask=window.__bip=null;try{await p.prompt();await p.userChoice}catch(e){installHelp()}draw()}
addEventListener('appinstalled',()=>{ask=window.__bip=null;toast('App installed! Open it from your home screen.');draw()});
function layout(){
 $('vp').content=pref=='web'&&screen.width<820?'width=1100':'width=device-width,initial-scale=1,viewport-fit=cover';
 const phone=pref=='phone'||pref=='auto'&&innerWidth<820,h=document.documentElement;
 h.classList.toggle('phone',phone);h.classList.toggle('framed',pref=='phone'&&innerWidth>600);
}
function theme(){
 const s=document.documentElement.style,h=T.p.slice(1),l=[0,2,4].reduce((a,i,n)=>a+parseInt(h.slice(i,i+2),16)*[.299,.587,.114][n],0);
 const v={'--p':T.p,'--a':T.a,'--bg':T.dark?'#0a1120':T.bg,'--card':T.dark?'#121c31':'#fff','--ink':T.dark?'#eaf1ff':'#0b2545','--mut':T.dark?'#94a6c4':'#5b6b82','--line':T.dark?'#22304c':'#e2eaf3','--on':l>160?'#000':'#fff','--r':+T.r+'px'};
 Object.entries(v).forEach(e=>s.setProperty(...e));s.colorScheme=T.dark?'dark':'light';document.documentElement.classList.toggle('dark',!!T.dark);save('theme3',T);
}

/* ---------- actions ---------- */
function setMark(id,k){(R[date]=R[date]||{})[id]=k;save('records',R)}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const cell=v=>'"'+String(v).replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';
let ask=window.__bip||null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;draw()});
const act={
 ai:d=>{window.openAI&&openAI(d.id);return false},
 go:d=>{view=d.v;find='';cls=''},
 more:()=>{$('sheet').innerHTML=`<div><div class="center">${viewSwitch()}</div><div class="more">${['pro','grd','sch','rep','ann','evt','qr','map','thm','abt'].map(nav).join('')}${installed()?'':`<button class="nav" data-act="install">${ic('down')}<span>Install app</span></button>`}${logout()}</div></div>`;$('sheet').hidden=false;return false},
 logout:()=>{window.cloudLogout();return false},
 layout:d=>{pref=d.id;save('layout',pref);layout()},
 sound:()=>{Sound.toggle()},
 dark:()=>{T.dark=!T.dark;theme()},
 pre:d=>{const p=P[d.id];Object.assign(T,{n:+d.id,p:p[1],a:p[2],bg:p[3]});theme()},
 install:()=>{install();return false},
 close:()=>false,
 open:d=>{sel=+d.id;view='pro'},
 q:d=>{q=+d.id},
 mark:d=>setMark(d.id,d.k),
 all:()=>{shown().forEach(x=>{if(!stat(date,x))setMark(x.id,'Present')});toast('All unmarked students are now Present');confetti()},
 clear:()=>{if(!confirm('Clear attendance for the listed students on '+date+'?'))return false;shown().forEach(x=>{if(R[date])delete R[date][x.id]});save('records',R)},
 scan:()=>{const v=$('scan').value.trim().toLowerCase();if(!v)return false;const hit=S.filter(x=>String((I[x.id]||{}).lrn||'').toLowerCase()==v||x.n.toLowerCase()==v);if(hit.length!=1){toast(hit.length?'More than one match. Please use the LRN.':'No match found');return false}setMark(hit[0].id,'Present');draw();toast(hit[0].n+': Present');$('scan').focus();return false},
 add:()=>{const n=$('nm').value.trim();if(!n){toast('Enter a name');return false}S.push({id:Date.now(),n,c:$('cl').value.trim()});save('students',S);toast(n+' added')},
 bulk:()=>{const rows=$('bulk').value.split('\n').map(l=>l.split(',')).filter(r=>r[0].trim());if(!rows.length){toast('The list is empty');return false}const t=Date.now();rows.forEach((r,i)=>S.push({id:t+i,n:r[0].trim(),c:r.slice(1).join(',').trim()}));save('students',S);toast(rows.length+' students imported')},
 edit:d=>{const x=S.find(s=>s.id==d.id),n=prompt('Full name',x.n);if(!n?.trim())return false;const c=prompt('Grade and section',x.c||'');x.n=n.trim();if(c!==null)x.c=c.trim();save('students',S)},
 del:d=>{const x=S.find(s=>s.id==d.id);if(!confirm('Delete '+x.n+'?'))return false;S=S.filter(s=>s!==x);save('students',S)},
 info:()=>{I[sel]=Object.fromEntries(F.map(f=>[f[0],$('i_'+f[0]).value]));save('info',I);toast('Profile saved')},
 grades:()=>{const el=SUB.map((s,i)=>$('g'+i));if(el.some(e=>e.validity.badInput||e.value!==''&&!(e.value>=0&&e.value<=100))){toast('Grades must be from 0 to 100');return false}(G[sel]=G[sel]||{})[q]=Object.fromEntries(SUB.map((s,i)=>[s,el[i].value===''?null:+el[i].value]));save('grades',G);toast('Grades saved')},
 addc:()=>{const r=['d','t','s','c'].map(k=>$('c_'+k).value.trim());if(!r[0]||!r[2]){toast('Enter a day and subject');return false}C.push(r);save('sched',C)},
 delc:d=>{if(!confirm('Delete this schedule?'))return false;C.splice(+d.id,1);save('sched',C)},
 post:()=>{const m=$('msg').value.trim();if(!m){toast('Write something first');return false}N.unshift(m);save('news',N);toast('Posted')},
 deln:d=>{if(!confirm('Delete this announcement?'))return false;N.splice(+d.id,1);save('news',N)},
 share:d=>{const text=N[d.id];if(navigator.share)navigator.share({text}).catch(()=>{});else navigator.clipboard?.writeText(text).then(()=>toast('Copied'));return false},
 print:()=>{print();return false},
 xlsx:()=>{exportExcel();return false},
 template:()=>{excelTemplate();return false},
 csv:()=>{download('attendance-'+day()+'.csv','\ufeff'+[['Name','Class',...ST.map(s=>s[0])],...shown().map(x=>[x.n,cname(x),...tally(x,from,to)])].map(r=>r.map(cell).join(',')).join('\n'),'text/csv');return false},
 backup:()=>{download('pnhs-backup-'+day()+'.json',JSON.stringify({students:S,records:R,info:I,grades:G,sched:C,news:N}),'application/json');return false}
};
$('shell').addEventListener('click',e=>{
 if(e.target.id=='sheet'){$('sheet').hidden=true;return}
 const b=e.target.closest('[data-act]');if(!b)return;
 $('sheet').hidden=true;
 if(act[b.dataset.act](b.dataset)!==false)draw();
});
$('main').addEventListener('change',e=>{const t=e.target;
 if(t.id=='d')date=t.value||day();
 else if(t.id=='cls')cls=t.value;
 else if(t.id=='pick')sel=+t.value;
 else if(t.id=='month')month=t.value||day().slice(0,7);
 else if(t.id=='from')from=t.value;
 else if(t.id=='to')to=t.value;
 else if(t.id=='restore')return restore(t.files[0]);
 else if(t.id=='xlsx'){const f=t.files[0];t.value='';return importExcel(f)}
 else return;
 draw()});
$('main').addEventListener('input',e=>{const t=e.target;
 if(t.id=='find'){find=t.value;const p=t.selectionStart;draw();const n=$('find');n.focus();try{n.setSelectionRange(p,p)}catch(x){}}
 else if(t.dataset.t){T[t.dataset.t]=t.type=='range'?+t.value:t.value;T.n=-1;theme()}});
$('main').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='scan')act.scan()});
async function restore(file){
 if(!file)return;
 try{const b=JSON.parse(await file.text());
  const obj=o=>o&&typeof o=='object'&&!Array.isArray(o);
  if(!Array.isArray(b.students)||!b.students.every(x=>x&&Number.isFinite(x.id)&&typeof x.n=='string')||![b.records,b.info,b.grades].every(obj)||!Array.isArray(b.sched)||!b.sched.every(Array.isArray)||!Array.isArray(b.news))throw 0;
  if(!confirm('This will replace ALL current data. Continue?'))return;
  S=b.students;R=b.records;I=b.info;G=b.grades;C=b.sched;N=b.news;
  Object.entries({students:S,records:R,info:I,grades:G,sched:C,news:N}).forEach(e=>save(...e));draw();toast('Backup restored');
 }catch(e){toast('Invalid backup file')}
}
let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!=wide){wide=innerWidth;layout()}});
addEventListener('online',draw);addEventListener('offline',draw);addEventListener('cloud-ready',draw);
theme();layout();draw();
document.body.insertAdjacentHTML('beforeend','<button class="btn exit">Back to web view</button>');
document.querySelector('.exit').onclick=()=>{act.layout({id:'web'});draw()};

let today=day(),pending=false;
const busy=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)&&$('main').contains(document.activeElement);
window.syncData=()=>{if(window.ME)return;const had=N;S=load('students',S);R=load('records',{});I=load('info',{});G=load('grades',{});C=load('sched',[]);N=load('news',[]);if(N.some(n=>!had.includes(n)))toast('New announcement');if(busy())pending=true;else draw()};
$('main').addEventListener('focusout',()=>setTimeout(()=>{if(pending&&!busy()){pending=false;draw()}},200));
const rollover=()=>{const t=day();if(t==today)return;if(date==today)date=t;if(month==today.slice(0,7))month=t.slice(0,7);today=t;draw()};
addEventListener('visibilitychange',()=>{if(!document.hidden)rollover()});setInterval(rollover,30000);
/* splash: once per session, tap to skip */
(()=>{const s=$('splash');if(!s)return;if(sessionStorage.getItem('splash'))return s.remove();
 const go=()=>{sessionStorage.setItem('splash','1');s.classList.add('out');setTimeout(()=>s.remove(),600)};s.onclick=go;setTimeout(go,calm()?300:2600)})();
addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.nav,.mark,.quick button');if(!b||calm())return;const r=b.getBoundingClientRect(),d=document.createElement('span');d.className='ripple';
 d.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;b.append(d);setTimeout(()=>d.remove(),600)});
