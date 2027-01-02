'use strict';
/* Student panel. Shows one student's own data only; it never writes to the teacher records. */
(()=>{
const TRACKS={jhs:{label:'Junior High School',p:'#1d4ed8',a:'#38bdf8'},shs:{label:'Senior High School',p:'#b91c1c',a:'#fb7185'},ste:{label:'Science, Technology and Engineering (STE)',p:'#1e3a8a',a:'#facc15'}};
window.TRACKS=TRACKS;
window.trackOf=c=>/\bSTE\b/i.test(c||'')?'ste':/\b(1[12])\b|\bSHS\b|senior/i.test(c||'')?'shs':'jhs';
const TABS=[['home','Home','home'],['att','Attendance','check'],['grd','Grades','chart'],['clb','Clubs','flag'],['qr','My QR','qr'],['sch','Schedule','calendar'],['ann','News','bell'],['me','Profile','info'],['evt','Events','star'],['todo','To-do','todo'],['rep','Reports','file'],['set','Settings','sliders'],['abt','About','info']];
const pref=(()=>{try{return JSON.parse(localStorage.getItem('stuSet'))||{}}catch(e){return{}}})();
const savePref=()=>localStorage.setItem('stuSet',JSON.stringify(pref));
const todos=()=>(pref.todo||={})[window.ME.name]||=[];
function look(t){const h=document.documentElement,s=h.style,d=!!pref.dark;h.classList.toggle('dark',d);s.colorScheme=d?'dark':'light';
 Object.entries({'--p':pref.color||t.p,'--a':pref.color||t.a,'--bg':d?'#0a1120':'#f5f7fb','--card':d?'#121c31':'#fff','--ink':d?'#eaf1ff':'#0f1e3d','--mut':d?'#94a6c4':'#5b6b82','--line':d?'#22304c':'#e2e8f2'}).forEach(e=>s.setProperty(...e));s.zoom='';h.style.fontSize=pref.big?'18px':''}
let tab='home',month=day().slice(0,7),out=null;

/* data = {name,class,records:{date:status},grades:{q:{subject:n}},schedule:[[day,time,subject,room]],news:[]} */
window.showStudent=(data,logout)=>{
 const fresh=window.ME&&(data.news||[]).some(n=>!(window.ME.news||[]).includes(n));
 window.ME=data;out=logout;
 const me={id:1,n:data.name,c:data.class};
 S=[me];R=Object.fromEntries(Object.entries(data.records||{}).map(([d,s])=>[d,{1:s}]));
 G={1:data.grades||{}};C=data.schedule||[];N=data.news||[];I={};
 const t=TRACKS[trackOf(data.class)],h=document.documentElement,s=h.style;
 h.classList.remove('dark');h.classList.add('student');h.dataset.track=trackOf(data.class);
 Object.entries({'--p':t.p,'--a':t.a,'--bg':'#f5f7fb','--card':'#fff','--ink':'#0f1e3d','--mut':'#5b6b82','--line':'#e2e8f2','--on':'#fff'}).forEach(e=>s.setProperty(...e));
 render();
 if(fresh)toast('New announcement'); /* toast plays the chime */
};

function render(){
 let el=$('portal');if(!el){el=document.createElement('div');el.id='portal';$('shell').prepend(el);el.addEventListener('click',click);el.addEventListener('change',e=>{if(e.target.id=='pm'){month=e.target.value||day().slice(0,7);render()}})}
 const me=S[0],t=TRACKS[trackOf(me.c)],y=tally(me),total=y[0]+y[1]+y[2],pct=total?Math.round((y[0]+y[1])/total*100):null;
 const list=(items,icon,none)=>items.length?items.join(''):empty(icon,none);
 const news=n=>`<div class="row"><span class="chip">${ic('bell')}</span><span style="flex:1;white-space:pre-wrap">${esc(n)}</span></div>`;
 const views={
  evt:()=>`<div class="card"><h2>My event attendance</h2>${list((window.ME.events||[]).map(e=>`<div class="row"><div style="flex:1"><b>${esc(e.name)}</b><br><small>${esc(e.date)}</small></div><span class="tag ${e.status=='Present'?'Present':''}">${esc(e.status)}</span></div>`),'calendar','No events yet.')}</div>`,
  todo:()=>`<div class="card"><h2>My to-do list</h2><input id="td" placeholder="Example: Science project on Friday" aria-label="New task"><div class="tools"><button class="btn primary" data-p="tadd">Add task</button></div>${list(todos().map((x,i)=>`<div class="row"><button class="btn" data-p="tdone" data-i="${i}" aria-label="Mark done">${x[1]?'✓':'○'}</button><span style="flex:1;${x[1]?'text-decoration:line-through':''}">${esc(x[0])}</span><button class="btn" data-p="tdel" data-i="${i}">Delete</button></div>`),'check','No tasks yet.')}</div>`,
  rep:()=>`<div class="card"><h2>My attendance report</h2><p>Present ${y[0]}, late ${y[1]}, absent ${y[2]}, excused ${y[3]}</p><p>Attendance rate: ${pct==null?'no record yet':pct+'%'}</p><div class="tools"><button class="btn primary" data-p="print">Print attendance / PDF</button><button class="btn" data-p="printg">Print grades / PDF</button></div></div>`,
  set:()=>`<div class="card"><h2>Appearance</h2><p>Theme color</p><div class="tools">${[['','School'],['#0f766e','Teal'],['#7c3aed','Purple'],['#be123c','Red'],['#15803d','Green']].map(([c,n])=>`<button class="btn ${(pref.color||'')==c?'primary':''}" data-p="color" data-c="${c}">${n}</button>`).join('')}</div><div class="tools"><button class="btn" data-p="dark">Dark mode: ${pref.dark?'on':'off'}</button><button class="btn" data-p="big">Large text: ${pref.big?'on':'off'}</button></div></div>
   <div class="card"><h2>View</h2><div class="tools">${[['auto','Auto'],['web','Web view'],['phone','Phone view']].map(([k,n])=>`<button class="btn ${(pref.view||'auto')==k?'primary':''}" data-p="view" data-c="${k}">${n}</button>`).join('')}</div></div>
   <div class="card"><h2>App</h2><div class="tools"><button class="btn" data-p="sound">Sound: ${Sound.muted?'off':'on'}</button><button class="btn" data-p="install">Install app</button><button class="btn" data-p="out">Log out</button></div></div>`,
  abt:()=>screens.abt(),
  home:()=>`${window.shortcuts?shortcuts(TABS.slice(1),'data-p="tab" data-k'):''}${window.streak?streak(me):''}<div class="hero"><div><p>${esc(t.label)}</p><h2>${greet()}, ${esc(me.n.split(' ')[0])}!</h2><p>${esc(cname(me))} · Today: ${esc(stat(day(),me)||'not yet marked')}</p><p style="margin-top:12px"><button class="btn" data-p="ai">${ic('spark')}Ask AI</button></p></div><div class="ringbox"><div class="ring" style="--v:${pct??0}"><b>${pct==null?'–':pct+'%'}</b></div><small>Attendance rate</small></div></div>
   <div class="stats">${ST.map(([k,i],n)=>tile(i,['var(--ok)','var(--late)','var(--bad)','var(--exc)'][n],k,y[n])).join('')}</div>
   <div class="card"><h2>Classes today</h2>${list(C.filter(r=>{const n=new Date();return r[0]===day()||String(r[0]).toLowerCase()===n.toLocaleDateString('en',{weekday:'long'}).toLowerCase()}).sort((a,b)=>String(a[1]).localeCompare(b[1])).map(r=>`<div class="row"><div><b>${esc(r[2])}</b><br><small>${esc([r[1],r[3]].filter(Boolean).join(', '))}</small></div></div>`),'calendar','No classes listed today.')}</div>
   ${(()=>{const h=Object.entries(window.HOL||{}).map(([d,v])=>['2027-'+d,v[0]]).find(v=>v[0]>=day());if(!h)return'';const n=Math.round((new Date(h[0]+'T00:00')-new Date(day()+'T00:00'))/864e5);return `<div class="card"><h2>Next holiday</h2><p>${h[1]}, ${n?'in '+n+' day'+(n>1?'s':''):'today'}</p></div>`})()}
   <div class="card"><h2>Latest announcements</h2>${list(N.slice(0,3).map(news),'bell','No announcements yet.')}</div>`,
  att:()=>{const [yy,m]=month.split('-').map(Number),first=new Date(yy,m-1,1).getDay(),n=new Date(yy,m,0).getDate();
   let cal=['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span class="h">${d}</span>`).join('')+'<span class="x"></span>'.repeat(first);
   for(let d=1;d<=n;d++){const v=stat(month+'-'+String(d).padStart(2,'0'),me);cal+=`<span class="${ST.some(s=>s[0]==v)?v:''}" title="${esc(v||'')}">${d}</span>`}
   return `<div class="card"><div class="head"><h2>Attendance calendar</h2><input type="month" id="pm" value="${month}" style="width:auto" aria-label="Month"></div><div class="cal">${cal}</div><div class="tools" style="margin-top:12px">${ST.map(([k],i)=>`<span class="tag ${k}">${k}: ${y[i]}</span>`).join('')}</div></div>`},
  grd:()=>{const g=G[1]||{},fin=SUB.map(s=>{const v=[1,2,3].map(q=>g[q]?.[s]);return v.every(n=>n!=null)?Math.round((v[0]+v[1]+v[2])/3):null}),ga=fin.every(n=>n!=null)?Math.round(fin.reduce((a,b)=>a+b,0)/fin.length):null;
   return `<div class="card scroll"><h2>My grades</h2><table><tr><th>Subject</th><th>Term 1</th><th>Term 2</th><th>Term 3</th><th>Final</th></tr>${SUB.map((s,i)=>`<tr><td>${s}</td>${[1,2,3].map(q=>`<td>${esc(g[q]?.[s]??'–')}</td>`).join('')}<td><b>${fin[i]??'–'}</b></td></tr>`).join('')}</table></div><div class="card"><h2>General average: ${ga??'not complete yet'}</h2>${ga==null?'<p>It appears when all three terms have grades.</p>':`<p>${fin.some(n=>n<75)?'Has a failing subject':'Passed'}</p>`}</div>`},
  clb:()=>list((window.ME.clubs||[]).map(c=>`<div class="card"><h2>${esc(c.name)}</h2><p>${c.admin?'You are a student admin':'Member'} · ${+c.count} members</p><p><small>Student admins: ${esc((c.officers||[]).join(', ')||'none yet')}</small></p></div>`),'users','You are not in a club yet. Ask your adviser to add you.'),
  qr:()=>`<div class="card" style="text-align:center"><h2>My attendance QR</h2><p>${esc(me.n)}<br>${esc(cname(me))}</p><div id="myqr"></div><p>Show this to your teacher to scan.</p></div>`,
  me:()=>`<div class="card"><h2>${esc(me.n)}</h2><p>${esc(cname(me))}<br>${esc(t.label)}</p><p>Present ${y[0]}, late ${y[1]}, absent ${y[2]}, excused ${y[3]}</p><p>Clubs: ${esc((window.ME.clubs||[]).map(c=>c.name).join(', ')||'none yet')}</p></div>`,
  sch:()=>`<div class="card"><h2>Class schedule</h2>${list(C.map(r=>`<div class="row"><span class="chip">${ic('calendar')}</span><div style="flex:1"><b>${esc(r[2])}</b><br><small>${esc([r[0],r[1],r[3]].filter(Boolean).join(' · '))}</small></div></div>`),'calendar','No schedule yet.')}</div><div class="card"><h2>Upcoming holidays</h2>${list(Object.entries(window.HOL||{}).map(([d,h])=>['2027-'+d,h[0]]).filter(h=>h[0]>=day()).slice(0,5).map(([d,n])=>`<div class="row"><div><b>${n}</b><br><small>${new Date(d+'T00:00').toLocaleDateString('en-PH',{dateStyle:'long'})}</small></div></div>`),'calendar','No more listed holidays.')}</div>`,
  ann:()=>`<div class="card"><h2>Announcements</h2>${list(N.map(news),'bell','No announcements yet.')}</div>`};
 look(t);
 el.innerHTML=`<header class="phead">${logo('sm')}<div class="t"><b>Passi National High School</b><small>${esc(t.label)}</small></div>
  ${installed()?'':`<button class="btn" data-p="install">${ic('down')}<span>Install app</span></button>`}
  <button class="btn icon" data-p="tab" data-k="set" aria-label="Settings">${ic('sliders')}</button><button class="btn icon" data-p="sound" aria-label="Notification sound">${ic(Sound.muted?'mute':'bell')}</button><button class="btn icon" data-p="out" aria-label="Log out">${ic('out')}</button></header>
  <nav class="pnav">${TABS.map(([k,l,i])=>`<button class="${tab==k?'on':''}" data-p="tab" data-k="${k}">${ic(i)}<span>${l}</span></button>`).join('')}</nav>
  <div class="pbody"><div class="stack">${views[tab]()}</div></div>`;
 if(tab=='qr')drawQR(me);
 if(tab=='ann')window.readApi?.mark?.(N.slice(0,30).map(window.newsId));
}
async function drawQR(me){const box=$('myqr');const code='PNHS|S-'+[...(me.n+'|'+me.c)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7).toString(36).toUpperCase();
 try{if(!window.QRCode)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
  if(box.isConnected&&!box.firstChild)new QRCode(box,{text:code,width:220,height:220})}catch(e){box.textContent='The QR needs internet the first time.'}}
function click(e){const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;
 if(k=='tab'){tab=b.dataset.k;render()}
 else if(k=='ai')openAI();
 else if(k=='view'){pref.view=b.dataset.c;savePref();act.layout({id:pref.view});render()}
 else if(k=='tadd'){const v=$('td').value.trim();if(v){todos().push([v,0]);savePref();render()}}
 else if(k=='tdone'){const x=todos()[b.dataset.i];x[1]=x[1]?0:1;savePref();render()}
 else if(k=='tdel'){todos().splice(b.dataset.i,1);savePref();render()}
 else if(k=='color'){pref.color=b.dataset.c;savePref();render()}
 else if(k=='dark'||k=='big'){pref[k]=!pref[k];savePref();render()}
 else if(k=='printg'){const g=G[1]||{},me=S[0];$('pcard')?.remove();const d=document.createElement('div');d.id='pcard';
  d.innerHTML=`<img src="logo-core.png" alt=""><h2>Passi National High School</h2><h3>${esc(me.n)}</h3><p>${esc(cname(me))}</p><table style="margin:auto"><tr><th>Subject</th><th>Term 1</th><th>Term 2</th><th>Term 3</th></tr>${SUB.map(s=>`<tr><td>${s}</td>${[1,2,3].map(q=>`<td>${esc(g[q]?.[s]??'-')}</td>`).join('')}</tr>`).join('')}</table><p>Student copy, not an official report card.</p>`;
  document.body.append(d);document.body.classList.add('pc');addEventListener('afterprint',()=>{document.body.classList.remove('pc');d.remove()},{once:true});setTimeout(()=>print(),300)}
 else if(k=='print'){const me=S[0];$('pcard')?.remove();const d=document.createElement('div');d.id='pcard';
  d.innerHTML=`<img src="logo-core.png" alt=""><h2>Passi National High School</h2><h3>${esc(me.n)}</h3><p>${esc(cname(me))}</p><p>Attendance report</p>${Object.keys(R).sort().map(x=>`<p>${x}: ${esc(R[x][1])}</p>`).join('')||'<p>No records yet.</p>'}`;
  document.body.append(d);document.body.classList.add('pc');addEventListener('afterprint',()=>{document.body.classList.remove('pc');d.remove()},{once:true});setTimeout(()=>print(),300)}
 else if(k=='sound'){Sound.toggle();render()}
 else if(k=='install')install();
 else if(k=='out')out();
}
window.renderStudent=render;

/* Demo data, used only before Firebase is set up */
window.demoStudent=track=>{
 const c={jhs:'Grade 8 - Rizal',shs:'Grade 12 - STEM',ste:'Grade 10 - STE'}[track],records={},d=new Date;
 for(let i=0;i<14;i++){d.setDate(d.getDate()-1);if(d.getDay()%6)records[day(d)]=i==3?'Late':i==8?'Absent':'Present'}
 showStudent({name:'Sample Student',class:c,records,grades:Object.fromEntries([1,2,3].map(q=>[q,Object.fromEntries(SUB.map((s,i)=>[s,84+q+i%5*2]))])),clubs:[{name:'DLC',admin:false,count:12,officers:['Sample Officer']}],schedule:[['Monday','07:30','Mathematics','Room 12'],['Monday','09:00','Science','Lab 1']],news:['Welcome to the Passi National High School app.']},
  ()=>{sessionStorage.removeItem('demo');location.reload()});
};
})();
