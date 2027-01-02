(()=>{
const h=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=(p,s)=>p+'-'+[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7).toString(36).toUpperCase();
const root=document.documentElement,who=()=>window.ME?S[0]:null;
const lib=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.append(s)});
const d=document.createElement('dialog');d.id='v2';
const b=document.createElement('button');b.id='v2b';b.textContent='My ID';b.hidden=true;
document.body.append(b,d);
let cam;d.onclose=()=>{cam?.getTracks().forEach(t=>t.stop());cam=null};
const teacher=()=>I._teacher||{name:'Teacher',link:'',on:false};
async function share(){const x={title:'PNHS School App',url:location.origin+location.pathname};
 try{if(navigator.share)await navigator.share(x);else{await navigator.clipboard.writeText(x.url);toast('Link copied')}}catch(e){}}
async function open(){
 const s=who(),t=teacher(),link=/^https:\/\//i.test(t.link)?t.link:'';
 d.innerHTML=(s?`<h2>${h(s.n)}</h2><p>${h(s.c)}<br><b>${uid('S',s.n+'|'+s.c)}</b></p><div id="qr"></div><p>Show this QR to your teacher.</p>`
 :`<h2>${h(t.name)}${t.on?' (on teaching)':''}</h2><p><b>${uid('T',t.name)}</b></p>
 <input id="tn" value="${h(t.name)}" aria-label="Teacher name"><input id="tl" type="url" value="${h(t.link)}" placeholder="https:// group chat link" aria-label="Group chat link">
 <button class="btn" id="save">Save profile</button><button class="btn primary" id="on">${t.on?'Stop teaching':'Start teaching'}</button>
 <button class="btn primary" id="scan">Scan attendance QR</button><video playsinline muted hidden></video>
 ${link?`<a class="btn" href="${h(link)}" target="_blank" rel="noopener">Open group chat</a>`:''}`)
 +'<button class="btn" id="sh">Share app</button><button class="btn" id="x">Close</button>';
 if(!d.open)d.showModal();
 const q=i=>d.querySelector('#'+i);q('sh').onclick=share;if(!s&&window.enrollApi)pending();q('x').onclick=()=>d.close();
 if(s){try{if(!window.QRCode)await lib('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js');
  new QRCode(q('qr'),{text:'PNHS|'+uid('S',s.n+'|'+s.c),width:180,height:180})}catch(e){q('qr').textContent='QR needs internet the first time.'}return}
 const put=on=>{I._teacher={name:q('tn').value.trim()||'Teacher',link:q('tl').value.trim(),on};save('info',I);open()};
 q('save').onclick=()=>put(t.on);q('on').onclick=()=>put(!t.on);q('scan').onclick=scan;
}
async function pending(){
 const box=document.createElement('div');d.prepend(box);
 try{const list=await enrollApi.list();box.innerHTML='<h3>Enrollment requests ('+list.length+')</h3>';
  list.forEach(r=>{const row=document.createElement('p');row.innerHTML=`<b>${h(r.name)}</b><br>${h(r.cls)}<br><small>${h(r.email)}</small><button class="btn primary">Enroll</button><button class="btn">Remove</button>`;
   const [yes,no]=row.querySelectorAll('button');
   yes.onclick=async()=>{try{await enrollApi.approve(r.uid);let x=S.find(y=>(I[y.id]||{}).login_email===r.email);
     if(!x){x={id:Date.now(),n:r.name,c:r.cls};S.push(x);I[x.id]={login_email:r.email};save('students',S);save('info',I)}row.remove();draw();toast(r.name+' enrolled')}catch(e){toast('Could not enroll. Check your internet.')}};
   no.onclick=()=>enrollApi.reject(r.uid).then(()=>row.remove());box.append(row)});
 }catch(e){box.textContent='Enrollment list not available. Publish the new firestore.rules.'}
}
async function scan(){
 const v=d.querySelector('video');
 try{if(!window.jsQR)await lib('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js');
  cam=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})}catch(e){return toast('Camera not available. Allow camera access, then try again.')}
 v.hidden=false;v.srcObject=cam;await v.play();
 const c=document.createElement('canvas'),g=c.getContext('2d');let last='';
 (function tick(){if(!cam)return;
  if(v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight;g.drawImage(v,0,0);
   const r=jsQR(g.getImageData(0,0,c.width,c.height).data,c.width,c.height);
   if(r&&r.data!==last){last=r.data;const s=S.find(x=>'PNHS|'+uid('S',x.n+'|'+x.c)===r.data);
    if(s){(R[day()]=R[day()]||{})[s.id]='Present';save('records',R);draw();toast(s.n+' marked present')}else toast('Student not found')}}
  requestAnimationFrame(tick)})();
}
b.onclick=open;
/* login role colors + button visibility */
const pick=[['admin','Teacher','#0284c7'],['jhs','JHS and STE','#1d4ed8'],['shs','SHS','#c81e1e']];
setInterval(()=>{
 const f=document.querySelector('.authwrap form');
 if(f&&!document.querySelector('.v2r')){const r=document.createElement('div');r.className='v2r';
  r.innerHTML=pick.map(p=>`<button type="button" data-r="${p[0]}" style="background:${p[2]}">${p[1]}</button>`).join('');
  r.onclick=e=>{const k=e.target.dataset.r;if(k)root.dataset.role=k};f.before(r)}
 const auth=document.querySelector('.authwrap'),inside=auth&&auth.offsetParent;
 b.hidden=!!inside;
 if(!inside){const s=who();root.dataset.role=s?trackOf(s.c):'admin';b.textContent=s?'My ID':'Teacher tools';b.setAttribute('aria-label',b.textContent)}
},700);
})();
/* Annex and Night class panels, plus background */
(()=>{
TRACKS.annex={label:'Annex Passi National High School',p:'#6d28d9',a:'#a78bfa'};
TRACKS.night={label:'Night Class',p:'#111111',a:'#6b7280'};
const base=trackOf;window.trackOf=c=>/night/i.test(c||'')?'night':/annex/i.test(c||'')?'annex':base(c);
const demo=demoStudent;window.demoStudent=k=>{const cls={annex:'Grade 8 - Annex',night:'Grade 11 - Night Class'}[k];
 if(!cls)return demo(k);const show=showStudent;window.showStudent=(d,o)=>show({...d,class:cls},o);demo('jhs');window.showStudent=show};
const more=[['annex','Annex','#6d28d9'],['night','Night Class','#111']];
new MutationObserver(()=>{
 const r=document.querySelector('.v2r');
 if(r&&!r.querySelector('[data-r=annex]'))more.forEach(([k,l,c])=>r.insertAdjacentHTML('beforeend',`<button type="button" data-r="${k}" style="background:${c}">${l}</button>`));
 const last=document.querySelector('button[data-role=shs]');
 if(last&&!last.parentNode.querySelector('[data-role=annex]'))more.forEach(([k,l,c])=>{const n=last.cloneNode();n.dataset.role=k;n.className='btn wide role';n.textContent=l;n.style.cssText=`background:${c};color:#fff`;n.onclick=()=>{sessionStorage.setItem('demo',k);location.reload()};last.parentNode.append(n)});
}).observe(document.body,{childList:true,subtree:true});
/* a saved annex/night preview may have rendered before this file loaded */
const saved=sessionStorage.getItem('demo');if(saved==='annex'||saved==='night')demoStudent(saved);
})();
