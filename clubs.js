(()=>{
const NAMES=['DLC','Boy Scouts','Girl Scouts','Music Ambassadors','Ang Busilak'];
let data={};try{data=JSON.parse(localStorage.getItem('clubs'))||{}}catch(e){}
let cur=null;
const pull=window.syncData;window.syncData=()=>{try{data=JSON.parse(localStorage.getItem('clubs'))||{}}catch(e){}pull()};
const get=n=>data[n]||(data[n]={logo:'',m:[]});
const keep=()=>{try{localStorage.setItem('clubs',JSON.stringify(data));window.onSave?.('clubs');return true}catch(e){toast('Storage is full');return false}};
const badge=n=>get(n).logo.startsWith('data:image/')?`<img class="clogo" src="${esc(get(n).logo)}" alt="">`:`<span class="clogo">${esc(n.split(' ').map(w=>w[0]).join(''))}</span>`;
V.grp=['Clubs','users'];
screens.grp=()=>{if(!cur)return `<div class="clubs">${NAMES.map((n,i)=>`<button class="card club" style="--i:${i}" data-act="copen" data-id="${i}">${badge(n)}<b>${n}</b><small>${get(n).m.length} members</small></button>`).join('')}</div>`;
 const c=get(cur),list=c.m.map((x,i)=>({x,i})).sort((a,b)=>b.x.a-a.x.a||a.x.n.localeCompare(b.x.n));
 return `<div class="card" style="text-align:center"><button class="btn" data-act="cback">Back to clubs</button><div>${badge(cur)}</div><h2>${cur}</h2><label class="btn">Upload logo<input id="clg" type="file" accept="image/*" hidden></label></div>
 <div class="card"><h2>Meeting and announcement</h2><input id="cmt" placeholder="Meeting day, time and place" aria-label="Meeting" value="${esc(c.meet||'')}"><input id="cps" placeholder="Announcement" aria-label="Announcement" value="${esc(c.post||'')}"><div class="tools"><button class="btn primary" data-act="cinfo">Save</button></div></div>
 <div class="card"><h2>Add member</h2><select id="cmem" aria-label="Student"><option value="">Pick a student</option>${S.filter(s=>!c.m.some(x=>x.id===s.id)).map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('')}</select><div class="tools"><button class="btn primary" data-act="cadd">Add</button></div></div>
 <div class="card"><h2>Members</h2>${list.map(({x,i})=>`<div class="row"><div style="flex:1"><b>${esc(x.n)}</b>${x.a?' <span class="tag Present">Student admin</span>':''}</div><button class="btn" data-act="cadm" data-id="${i}">${x.a?'Remove admin':'Make admin'}</button><button class="btn" data-act="cdel" data-id="${i}">Remove</button></div>`).join('')||'<p>No members yet.</p>'}</div>`};
act.copen=d=>{cur=NAMES[+d.id]};act.cback=()=>{cur=null};
act.cinfo=()=>{const c=get(cur);c.meet=document.getElementById('cmt').value.trim();c.post=document.getElementById('cps').value.trim();if(keep())toast('Saved')};
act.cadd=()=>{const s=S.find(x=>x.id==document.getElementById('cmem').value);if(!s){toast('Pick a student');return false}get(cur).m.push({id:s.id,n:s.n,a:0});keep()};
act.cadm=d=>{const x=get(cur).m[+d.id];x.a=x.a?0:1;keep()};
act.cdel=d=>{if(!confirm('Remove this member?'))return false;get(cur).m.splice(+d.id,1);keep()};
document.addEventListener('change',e=>{if(e.target.id!=='clg'||!e.target.files[0])return;const name=cur,img=new Image(),u=URL.createObjectURL(e.target.files[0]);
 img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=220;const k=Math.min(220/img.width,220/img.height),w=img.width*k,h=img.height*k;c.getContext('2d').drawImage(img,(220-w)/2,(220-h)/2,w,h);URL.revokeObjectURL(u);get(name).logo=c.toDataURL('image/png');keep();draw()};
 img.onerror=()=>toast('That file is not a picture');img.src=u});
const link=()=>{for(const box of [document.querySelector('#side'),document.querySelector('#sheet .more')]){if(!box||window.ME)continue;const g=box.querySelector('[data-v=grp]'),rf=box.querySelector('[data-v=rep]');if(g){if(rf&&rf.nextElementSibling!==g)rf.after(g);continue}const ref=box.querySelector('[data-v=rep]');if(ref)ref.insertAdjacentHTML('afterend',nav('grp'))}};
new MutationObserver(link).observe(document.getElementById('shell'),{childList:true,subtree:true});
/* ripple on press */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.nav,.club');if(!b||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px`;document.body.append(s);s.onanimationend=()=>s.remove()});
draw();link();
})();
