'use strict';
/* Student panel. Shows one student's own data only; it never writes to the teacher records. */
(()=>{
const TRACKS={jhs:{label:'Junior High School',p:'#1d4ed8',a:'#38bdf8'},shs:{label:'Senior High School',p:'#b91c1c',a:'#fb7185'},ste:{label:'Science, Technology and Engineering (STE)',p:'#1e3a8a',a:'#facc15'}};
window.TRACKS=TRACKS;
window.trackOf=c=>/\bSTE\b/i.test(c||'')?'ste':/\b(1[12])\b|\bSHS\b|senior/i.test(c||'')?'shs':'jhs';
const TABS=[['home','Home','home'],['att','Attendance','check'],['grd','Grades','chart'],['sch','Schedule','calendar'],['ann','Announcements','bell']];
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
  home:()=>`<div class="hero"><div><p>${esc(t.label)}</p><h2>${greet()}, ${esc(me.n.split(' ')[0])}!</h2><p>${esc(cname(me))} · Today: ${esc(stat(day(),me)||'not yet marked')}</p><p style="margin-top:12px"><button class="btn" data-p="ai">${ic('spark')}Ask AI</button></p></div><div class="ringbox"><div class="ring" style="--v:${pct??0}"><b>${pct==null?'–':pct+'%'}</b></div><small>Attendance rate</small></div></div>
   <div class="stats">${ST.map(([k,i],n)=>tile(i,['var(--ok)','var(--late)','var(--bad)','var(--exc)'][n],k,y[n])).join('')}</div>
   <div class="card"><h2>Latest announcements</h2>${list(N.slice(0,3).map(news),'bell','No announcements yet.')}</div>`,
  att:()=>{const [yy,m]=month.split('-').map(Number),first=new Date(yy,m-1,1).getDay(),n=new Date(yy,m,0).getDate();
   let cal=['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span class="h">${d}</span>`).join('')+'<span class="x"></span>'.repeat(first);
   for(let d=1;d<=n;d++){const v=stat(month+'-'+String(d).padStart(2,'0'),me);cal+=`<span class="${ST.some(s=>s[0]==v)?v:''}" title="${esc(v||'')}">${d}</span>`}
   return `<div class="card"><div class="head"><h2>Attendance calendar</h2><input type="month" id="pm" value="${month}" style="width:auto" aria-label="Month"></div><div class="cal">${cal}</div><div class="tools" style="margin-top:12px">${ST.map(([k],i)=>`<span class="tag ${k}">${k}: ${y[i]}</span>`).join('')}</div></div>`},
  grd:()=>`<div class="card scroll"><h2>My grades</h2><table><tr><th>Subject</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr>${SUB.map(s=>`<tr><td>${s}</td>${[1,2,3,4].map(q=>`<td>${esc((G[1][q]||{})[s]??'–')}</td>`).join('')}</tr>`).join('')}</table></div>`,
  sch:()=>`<div class="card"><h2>Class schedule</h2>${list(C.map(r=>`<div class="row"><span class="chip">${ic('calendar')}</span><div style="flex:1"><b>${esc(r[2])}</b><br><small>${esc([r[0],r[1],r[3]].filter(Boolean).join(' · '))}</small></div></div>`),'calendar','No schedule yet.')}</div>`,
  ann:()=>`<div class="card"><h2>Announcements</h2>${list(N.map(news),'bell','No announcements yet.')}</div>`};
 el.innerHTML=`<header class="phead">${logo('sm')}<div class="t"><b>Passi National High School</b><small>${esc(t.label)}</small></div>
  ${installed()?'':`<button class="btn" data-p="install">${ic('down')}<span>Install app</span></button>`}
  <button class="btn icon" data-p="sound" aria-label="Notification sound">${ic(Sound.muted?'mute':'bell')}</button><button class="btn icon" data-p="out" aria-label="Log out">${ic('out')}</button></header>
  <nav class="pnav">${TABS.map(([k,l,i])=>`<button class="${tab==k?'on':''}" data-p="tab" data-k="${k}">${ic(i)}<span>${l}</span></button>`).join('')}</nav>
  <div class="pbody"><div class="stack">${views[tab]()}</div></div>`;
}
function click(e){const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;
 if(k=='tab'){tab=b.dataset.k;render()}
 else if(k=='ai')openAI();
 else if(k=='sound'){Sound.toggle();render()}
 else if(k=='install')install();
 else if(k=='out')out();
}
window.renderStudent=render;

/* Demo data, used only before Firebase is set up */
window.demoStudent=track=>{
 const c={jhs:'Grade 8 - Rizal',shs:'Grade 12 - STEM',ste:'Grade 10 - STE'}[track],records={},d=new Date;
 for(let i=0;i<14;i++){d.setDate(d.getDate()-1);if(d.getDay()%6)records[day(d)]=i==3?'Late':i==8?'Absent':'Present'}
 showStudent({name:'Sample Student',class:c,records,grades:{1:Object.fromEntries(SUB.map((s,i)=>[s,85+i%5*2]))},schedule:[['Monday','07:30','Mathematics','Room 12'],['Monday','09:00','Science','Lab 1']],news:['Welcome to the Passi National High School app.']},
  ()=>{sessionStorage.removeItem('demo');location.reload()});
};
})();
