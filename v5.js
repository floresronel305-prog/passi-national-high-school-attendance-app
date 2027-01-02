(()=>{
const $=i=>document.getElementById(i);
window.newsId=t=>[...String(t)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7).toString(36);
const load_=()=>{try{return JSON.parse(localStorage.getItem('events'))||[]}catch(e){return[]}};
const keep=l=>{localStorage.setItem('events',JSON.stringify(l));window.onSave?.('events')};
let cur=null,scanFor='';
V.evt=['Events','calendar'];
const came=e=>S.filter(x=>e.marks[x.id]==='Present').length;
screens.evt=()=>{const l=load_(),e=l.find(x=>x.id===cur);
 return `<div class="card"><h2>${e?'Edit event':'New event'}</h2><div class="form"><label>Event name<input id="en" value="${esc(e?.name||'')}" placeholder="Example: Foundation Day"></label><label>Date<input id="ed" type="date" value="${e?.date||day()}"></label></div><div class="tools"><button class="btn primary" data-act="esave">Save event</button>${e?'<button class="btn" data-act="enew">New event</button><button class="btn" data-act="edel">Delete</button><button class="btn" data-act="ecsv">Download list</button>':''}</div></div>
 ${e?`<div class="card"><h2>Attendance: ${came(e)} of ${S.length} present</h2>${S.map(x=>`<div class="row"><div style="flex:1"><b>${esc(x.n)}</b><br><small>${esc(cname(x))}</small></div><button class="btn ${e.marks[x.id]==='Present'?'primary':''}" data-act="emark" data-id="${x.id}">${e.marks[x.id]==='Present'?'Present':'Mark present'}</button></div>`).join('')}</div>`:''}
 <div class="card"><h2>Saved events</h2>${l.map(x=>`<div class="row"><div style="flex:1"><b>${esc(x.name)}</b><br><small>${esc(x.date)} · ${came(x)} present</small></div><button class="btn" data-act="eopen" data-id="${x.id}">Open</button></div>`).join('')||'<p>No events yet.</p>'}</div>`};
act.esave=()=>{const name=$('en').value.trim();if(!name){toast('Enter the event name');return false}const l=load_();let e=l.find(x=>x.id===cur);
 if(!e){e={id:Date.now(),marks:{}};l.unshift(e);cur=e.id}e.name=name;e.date=$('ed').value;keep(l);toast('Event saved')};
act.enew=()=>{cur=null};act.eopen=d=>{cur=+d.id};
act.edel=()=>{if(!confirm('Delete this event and its attendance?'))return false;keep(load_().filter(x=>x.id!==cur));cur=null};
act.emark=d=>{const l=load_(),e=l.find(x=>x.id===cur);if(e.marks[d.id])delete e.marks[d.id];else e.marks[d.id]='Present';keep(l)};
act.ecsv=()=>{const e=load_().find(x=>x.id===cur),q=v=>'"'+String(v).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
 download(e.name+'.csv',['Name,Class,Status',...S.map(x=>[x.n,cname(x),e.marks[x.id]||'Not marked'].map(q).join(','))].join('\n'),'text/csv');return false};
/* QR scanner can record into an event */
const qr=screens.qr;
screens.qr=()=>`<div class="card"><label>Scan for<select id="sf"><option value="">Daily attendance</option>${load_().map(e=>`<option value="${e.id}" ${scanFor==e.id?'selected':''}>${esc(e.name)}</option>`).join('')}</select></label></div>`+qr();
document.addEventListener('change',e=>{if(e.target.id==='sf')scanFor=e.target.value});
window.eventMark=(x,say)=>{if(!scanFor)return false;const l=load_(),e=l.find(v=>v.id==scanFor);if(!e){scanFor='';return false}
 const had=e.marks[x.id];e.marks[x.id]='Present';if(!had)keep(l);say(x.n+(had?' is already recorded for ':' recorded for ')+e.name+'.');return true};
/* who read each announcement */
let reads=null,at=0;
const ann=screens.ann;
screens.ann=()=>{setTimeout(show,0);return ann()+`<div class="card noprint"><h2>Who has read</h2><div id="rd"><p>Loading…</p></div></div>`};
async function show(){const box=$('rd');if(!box)return;
 if(!window.readApi?.list){box.innerHTML='<p>Sign in as a teacher to see who has read.</p>';return}
 try{if(!reads||Date.now()-at>30000){reads=await readApi.list();at=Date.now()}}catch(e){box.innerHTML='<p>Could not load. Check your internet and publish the new firestore.rules.</p>';return}
 box.innerHTML=N.map(n=>{const id=newsId(n),got=new Set(reads.filter(r=>r.read.includes(id)).map(r=>r.name+'|'+r.cls)),yes=S.filter(x=>got.has(x.n+'|'+(x.c||''))),no=S.filter(x=>!yes.includes(x)),names=l=>l.map(x=>esc(x.n)).join(', ')||'none';
  return `<details class="rd"><summary><b>${esc(String(n).slice(0,60))}</b> (${yes.length} of ${S.length} read)</summary><p>Read: ${names(yes)}</p><p>Not yet: ${names(no)}</p></details>`}).join('')||'<p>No announcements yet.</p>'}
if(V[window.wanted])view=window.wanted;if(window.ME)renderStudent();else draw();
})();
