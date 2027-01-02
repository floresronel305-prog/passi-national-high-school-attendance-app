(()=>{
let stop=null,rows=[],seen=null;
const b=document.createElement('button');b.id='en8';b.className='btn primary';b.hidden=true;
b.style.cssText='position:fixed;right:12px;top:calc(72px + env(safe-area-inset-top,0px));z-index:50';
const d=document.createElement('dialog');d.style.cssText='width:min(92vw,420px);border-radius:16px';document.body.append(b,d);
const show=()=>{d.innerHTML=`<h2>Enrollment requests</h2>${rows.map(r=>`<p><b>${esc(r.name)}</b><br>${esc(r.cls)}<br><small>${esc(r.email)}</small><br><button class="btn primary" data-y="${esc(r.uid)}">Enroll</button> <button class="btn" data-n="${esc(r.uid)}">Remove</button></p>`).join('')||'<p>No pending requests.</p>'}${window.Notification&&Notification.permission==='default'?'<button class="btn" data-p>Turn on phone notifications</button> ':''}<button class="btn" data-x>Close</button>`};
d.onclick=async e=>{const t=e.target;try{
 if(t.dataset.x!==undefined)d.close();
 else if(t.dataset.p!==undefined){await Notification.requestPermission();show()}
 else if(t.dataset.y){const r=rows.find(x=>x.uid===t.dataset.y);t.disabled=true;await enrollApi.approve(r.uid);
  if(!S.some(y=>(I[y.id]||{}).login_email===r.email)){const x={id:Date.now(),n:r.name,c:r.cls};S.push(x);I[x.id]={login_email:r.email};save('students',S);save('info',I)}toast(r.name+' enrolled');draw()}
 else if(t.dataset.n&&confirm('Remove this request?'))await enrollApi.reject(t.dataset.n)
}catch(err){t.disabled=false;toast('Could not save. Check your internet.')}};
b.onclick=()=>{show();d.showModal()};
const alertNew=async r=>{toast('New enrollment request: '+r.name);if(window.Notification?.permission!=='granted')return;
 const o={body:r.name+' · '+r.cls,icon:'icon-192.png',tag:r.uid};try{(await navigator.serviceWorker.ready).showNotification('New enrollment request',o)}catch(e){}};
const got=list=>{rows=list;if(seen)list.filter(r=>!seen.has(r.uid)).forEach(alertNew);else if(list.length)toast(list.length+' enrollment request(s) waiting');
 seen=new Set(list.map(r=>r.uid));b.textContent='Enroll requests: '+list.length;b.hidden=!list.length;if(d.open)show()};
const reset=()=>{stop?.();stop=null;seen=null;b.hidden=true;if(d.open)d.close()};
setInterval(()=>{const on=window.enrollApi?.watch&&window.cloudToken?.()&&!window.ME;if(!on){if(stop)reset()}else if(!stop)stop=enrollApi.watch(got,()=>{stop=null})},3000);
})();
