'use strict';
/* AI assistant. Online: Claude through your own server (AI_URL). Otherwise: a small built-in helper. */
(()=>{
const box=$('ai'),fab=$('fab');let chat=[],busyAI=false,pend={},seq=0,gen=0;
const CHIPS=['Attendance summary today','Who is absent today?','Who needs follow-up?','Draft an announcement','Attendance by class','Top students'];
const SCHIPS=['How is my attendance?','Show my grades','What is my schedule?','Any announcements?'];
const online=()=>!!(window.AI_URL&&window.cloudToken&&navigator.onLine);
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const names=a=>a.length?a.map(x=>'• '+x.n+' ('+cname(x)+')').join('\n'):'None.';
const by=k=>S.filter(x=>stat(day(),x)==k);

function open(id){
 box.hidden=false;fab.hidden=true;$('sheet').hidden=true;
 box.innerHTML=`<header><i class="ai-orb"></i><div><b>PNHS AI</b><small>${online()?'Powered by Claude':'Basic mode (Claude not connected)'}</small></div><button class="btn icon" data-ai="reset" title="New chat" aria-label="New chat">${ic('auto')}</button><button class="btn icon" data-ai="close" aria-label="Close">${ic('x')}</button></header>
 <div class="log" aria-live="polite"></div><div class="chips">${(window.ME?SCHIPS:CHIPS).map(c=>`<button data-ai="chip">${c}</button>`).join('')}</div>
 <form><textarea rows="1" placeholder="Ask anything..." aria-label="Message"></textarea>${window.SpeechRecognition||window.webkitSpeechRecognition?`<button type="button" class="btn icon" data-ai="mic" aria-label="Speak">${ic('mic')}</button>`:''}<button class="btn icon primary" aria-label="Send">${ic('up')}</button></form>`;
 paint();
 if(id=='summary')send(CHIPS[0]);else if(matchMedia('(pointer:fine)').matches)box.querySelector('textarea').focus();
}
function close(){box.hidden=true;fab.hidden=false}
window.openAI=open;
if(new URLSearchParams(location.search).get('ai'))open();

function paint(){
 const log=box.querySelector('.log');if(!log)return;
 log.innerHTML=`<div class="msg bot">Hello! I am PNHS AI. ${window.ME?'Ask me about your attendance, grades, schedule or announcements.':'Ask me about attendance, grades and schedules, or let me draft an announcement.'}</div>`+
 chat.map(m=>`<div class="msg ${m.role=='user'?'me':'bot'}">${fmt(m.content)}${(m.acts||[]).map(i=>{const a=pend[i];return `<div class="actcard"><span>${esc(a.label)}</span>${a.done?`<small>${a.done}</small>`:`<span><button class="btn primary" data-ai="yes" data-id="${i}">Confirm</button> <button class="btn" data-ai="no" data-id="${i}">Cancel</button></span>`}</div>`}).join('')}</div>`).join('')+
 (busyAI?'<div class="msg bot typing"><i></i><i></i><i></i></div>':'');
 log.scrollTop=log.scrollHeight;
}

/* ---- actions: nothing changes until the admin taps "Gawin" ---- */
function makeAction(name,a){
 let label,run;
 if(name=='mark_attendance'){
  const list=S.filter(x=>(a.student_ids||[]).map(Number).includes(x.id)),d=a.date||day(),k=a.status;
  if(!list.length||!ST.some(s=>s[0]==k)||!/^\d{4}-\d\d-\d\d$/.test(d)||d>day())return null;
  label=`Mark as ${k} (${d}): ${list.map(x=>x.n).join(', ')}`;
  run=()=>{list.forEach(x=>(R[d]=R[d]||{})[x.id]=k);save('records',R)};
 }else if(name=='post_announcement'){
  const t=String(a.text||'').trim();if(!t)return null;
  label='Post announcement: '+t;run=()=>{N.unshift(t);save('news',N)};
 }else if(name=='open_screen'){
  if(!Object.hasOwn(V,a.screen))return null;
  label='Open '+V[a.screen][0];run=()=>{view=a.screen;close()};
 }else return null;
 pend[++seq]={label,run};return seq;
}

/* ---- built-in helper (no internet or no server) ---- */
/* Tagalog words for the free basic AI */
const TL=[[/sino(ng)?/g,'who'],[/(wala|lumiban)/g,'absent'],[/(huli|nahuli)/g,'late'],[/(pumasok|andito|nandito)/g,'present'],[/(ngayon|ngayong araw)/g,'today'],
 [/(marka|grado)/g,'grades'],[/(iskedyul|oras ng klase)/g,'schedule'],[/(anunsyo|balita)/g,'announcements'],[/(buod|ilan)/g,'summary'],[/(bawat|kada) (klase|section|seksyon)/g,'by class'],[/(kumusta|musta|magandang \w+)/g,'hello'],[/tulong/g,'help']];
function local(q){window.localAI=local;
 const s=TL.reduce((v,[a,b])=>v.replace(new RegExp('\\b'+a.source+'\\b','g'),b),q.toLowerCase()),t=day();
 const avg=(x,n)=>{const v=Object.values((G[x.id]||{})[n]||{}).filter(g=>g!=null);return v.length?(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2):null};
 const grades=x=>[1,2,3,4].map(n=>avg(x,n)&&`Quarter ${n}: ${avg(x,n)}`).filter(Boolean).join('\n')||'No grades yet.';
 const sched=()=>C.length?C.map(r=>'• '+r.filter(Boolean).join(' · ')).join('\n'):'No schedule yet.';
 const news=()=>N.length?N.slice(0,3).map(n=>'• '+n).join('\n'):'No announcements yet.';
 if(window.ME){const x=S[0],y=tally(x);
  if(/grade|average/.test(s))return{text:'**Your averages**\n'+grades(x)};
  if(/schedule|class/.test(s))return{text:sched()};
  if(/announce|news/.test(s))return{text:news()};
  if(/attendance|absent|late|present/.test(s))return{text:`Present ${y[0]}, Late ${y[1]}, Absent ${y[2]}, Excused ${y[3]}\nToday: ${stat(t,x)||'not yet marked'}`};
  return{text:'In basic mode I can show your attendance, grades, schedule and announcements.'};
 }
 const found=S.filter(x=>s.includes(x.n.toLowerCase()));
 if(/^(hi|hello|hey|good (morning|afternoon|evening)|help)\b[\s!.?]*$/.test(s))return{text:'Hello! Try one of these:\n• Attendance summary today\n• Attendance by class\n• Top students\n• Perfect attendance\n• Who needs follow-up?'};
 if(/by class|per class|each class/.test(s))return{text:'**Present or late today**\n'+classes().map(c=>{const a=S.filter(x=>cname(x)==c);return`• ${c}: ${a.filter(x=>['Present','Late'].includes(stat(t,x))).length} of ${a.length}`}).join('\n')};
 if(/top|highest|best|honou?r/.test(s)){const r=S.map(x=>{const v=Object.values(G[x.id]||{}).flatMap(Object.values).filter(g=>g!=null);return[x,v.length?v.reduce((a,b)=>a+Number(b),0)/v.length:0]}).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]).slice(0,5);return{text:r.length?'**Top averages**\n'+r.map(([x,n],i)=>`${i+1}. ${x.n} (${cname(x)}): ${n.toFixed(2)}`).join('\n'):'No grades yet.'}}
 if(/perfect/.test(s)){const a=S.filter(x=>{const y=tally(x);return y[0]&&!y[1]&&!y[2]&&!y[3]});return{text:'**Perfect attendance**\n'+names(a)}}
 const status=[['Present',/present/],['Late',/late/],['Absent',/absent/],['Excused',/excuse/]].find(v=>v[1].test(s));
 if(/\bmark/.test(s)){
  if(!found.length||!status)return{text:'Write the full name and status, e.g. "Mark '+(S[0]?.n||'Juan Dela Cruz')+' late".'};
  return{text:'Please confirm:',calls:[['mark_attendance',{student_ids:found.map(x=>x.id),status:status[0]}]]};
 }
 if(/announce|reminder/.test(s)){
  const about=q.replace(/.*?(announcement|announce|reminder)\s*(about|that|for)?/i,'').trim();
  if(!about)return{text:'About what? e.g. "Draft an announcement about the PTA meeting on Friday".'};
  const d=`Reminder from Passi National High School: ${about}. Thank you.`;
  return{text:d,calls:[['post_announcement',{text:d}]]};
 }
 if(found.length){const x=found[0],y=tally(x);return{text:`**${x.n}** (${cname(x)})\nToday: ${stat(t,x)||'not yet marked'}\nPresent ${y[0]}, Late ${y[1]}, Absent ${y[2]}, Excused ${y[3]}\n${grades(x)}`}}
 if(/follow|at.?risk|often/.test(s)){const r=atRisk();return{text:r.length?'3 or more absences:\n'+r.map(([x,n])=>`• ${x.n}: ${n}`).join('\n'):'No students with 3 or more absences.'}}
 if(/summary|report/.test(s))return{text:`**Attendance today (${t})**\n`+ST.map(([k])=>`${k}: ${by(k).length}`).join('\n')+`\nNot yet marked: ${S.filter(x=>!stat(t,x)).length}\nRate: ${rate(t)}%`};
 if(/unmarked|not yet/.test(s))return{text:names(S.filter(x=>!stat(t,x)))};
 if(status)return{text:`**${status[0]} today:**\n`+names(by(status[0]))};
 if(/schedule/.test(s))return{text:sched()};
 if(/how many|students/.test(s))return{text:`${S.length} students in ${classes().length} classes.`};
 return{text:'Basic mode covers attendance, follow-ups, grades, schedule, marking and simple announcements. To answer any question, connect Claude (see SETUP-NEW.txt).'};
}

/* Only what the assistant needs. No LRN, address, phone, email, birthday or guardian. */
function context(){
 return{today:day(),statuses:ST.map(s=>s[0]),students:S.map(x=>{const y=tally(x),g={};
  Object.entries(G[x.id]||{}).forEach(([q,m])=>{const v=Object.values(m).filter(n=>n!=null);if(v.length)g['Q'+q]=+(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2)});
  return{id:x.id,name:x.n,class:cname(x),today:stat(day(),x)||null,present:y[0],late:y[1],absent:y[2],excused:y[3],averages:g}}),schedule:C,announcements:N.slice(0,10)};
}

async function send(text){
 text=text.trim();if(!text||busyAI)return;
 const g=gen;chat.push({role:'user',content:text});busyAI=true;paint();
 let out;
 try{
  if(online()){
   const res=await fetch(window.AI_URL,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+await window.cloudToken()},
    body:JSON.stringify({context:context(),messages:chat.slice(-12).map(m=>({role:m.role,content:m.content+(m.acts||[]).map(i=>`\n[Proposed: ${pend[i].label} | ${pend[i].done||'not yet confirmed'}]`).join('')}))})});
   const j=await res.json().catch(()=>({}));
   if(!res.ok)throw new Error(j.error||'Error '+res.status);
   out={text:j.text,calls:(j.calls||[]).map(c=>[c.name,c.input])};
  }else out=local(text);
 }catch(e){out={text:'Could not reach Claude ('+e.message+'). Here is a basic answer:\n\n'+local(text).text}}
 if(g!=gen)return;
 busyAI=false;
 const acts=(out.calls||[]).map(c=>makeAction(c[0],c[1]||{})).filter(Boolean);
 chat.push({role:'assistant',content:out.text||(acts.length?'Please confirm:':'I have no answer. Please ask again.'),acts});
 while(chat.length&&(chat.length>12||chat[0].role!='user'))chat.shift();
 paint();Sound.play('notify');
}
const reset=()=>{gen++;chat=[];pend={};busyAI=false};

fab.onclick=()=>open();
box.addEventListener('click',e=>{const b=e.target.closest('[data-ai]');if(!b)return;const k=b.dataset.ai,a=pend[b.dataset.id];
 if(k=='close')close();
 else if(k=='reset'){reset();paint()}
 else if(k=='chip'){const c=b.textContent;if(c==CHIPS[3]){const t=box.querySelector('textarea');t.value=c+' about ';t.focus()}else send(c)}
 else if(k=='yes'&&!a.done){a.done='Done ✓';a.run();draw();paint()}
 else if(k=='no'){a.done='Cancelled';paint()}
 else if(k=='mic'){const R2=window.SpeechRecognition||window.webkitSpeechRecognition,r=new R2;r.lang='en-PH';b.classList.add('primary');
  r.onresult=ev=>{box.querySelector('textarea').value=ev.results[0][0].transcript};r.onend=()=>b.classList.remove('primary');r.onerror=()=>toast('Could not hear you. Try again.');r.start()}
});
const submit=()=>{const t=box.querySelector('textarea');if(busyAI)return;const v=t.value;t.value='';send(v)};
box.addEventListener('submit',e=>{e.preventDefault();submit()});
box.addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.shiftKey&&e.target.tagName=='TEXTAREA'){e.preventDefault();submit()}});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!box.hidden)close()});

/* 3D tilt for mouse users */
if(matchMedia('(pointer:fine)').matches&&!calm()){
 let el;const flat=()=>{if(el){el.style.transform='';el=null}};
 $('main').addEventListener('pointermove',e=>{const c=e.target.closest('.stat,.hero,.insight');if(c!==el)flat();if(!c)return;el=c;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,m=c.classList.contains('stat')?9:2.5;
  c.style.transform=`perspective(800px) rotateX(${-y*m}deg) rotateY(${x*m}deg)`});
 $('main').addEventListener('pointerleave',flat);
}
})();
