(()=>{
const h=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const btn=document.createElement('button');btn.id='fb7';btn.textContent='Faculty';btn.setAttribute('aria-label','Faculty');btn.hidden=true;
const d=document.createElement('dialog');d.id='org';document.body.append(btn,d);
let list=[];
const put=async()=>{I._org=list;save('info',I);try{await window.orgApi?.put(list)}catch(e){toast('Saved here only. Publish the new firestore.rules.')}draw_()};
const photo=file=>new Promise(ok=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas'),m=Math.min(i.width,i.height);c.width=c.height=96;
 c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,96,96);URL.revokeObjectURL(i.src);ok(c.toDataURL('image/jpeg',.6))};i.onerror=()=>toast('That file is not a photo.');i.src=URL.createObjectURL(file)});
const person=(p,edit)=>`<div class="node" data-id="${p.id}">${/^data:image\/jpeg;base64,[\w+\/=]+$/.test(p.img)?`<img src="${p.img}" alt="">`:`<span>${h((p.n||'?')[0])}</span>`}<b>${h(p.n)}</b>${edit?'<div><label>Photo<input type="file" accept="image/*" hidden></label><button data-a="name">Edit</button><button data-a="del">Remove</button></div>':''}</div>`;
function draw_(){
 const edit=!window.ME,at=g=>list.filter(p=>p.g===g).map(p=>person(p,edit)).join('')||'<p class="none">No teacher yet</p>',add=g=>edit?`<button class="add" data-add="${g}">Add</button>`:'';
 const slots=g=>{const n=list.filter(p=>p.g===g).length;return at(g).replace(n?'':/.*/s,'')+(edit?Array.from({length:Math.max(0,30-n)},(_,i)=>`<div class="node"><label>Photo ${n+i+1}<input type="file" accept="image/*" data-slot="${g}" hidden></label></div>`).join(''):n?'':'<p class="none">No teacher yet</p>')};
 d.innerHTML=`<header><h2>Faculty</h2><button data-a="x">Close</button></header><section class="top"><h3>Principal</h3>${at(0)}${list.some(p=>p.g===0)?'':add(0)}</section>
 <div class="tree">${[7,8,9,10,11,12].map(g=>`<section><h3>Grade ${g} (${list.filter(p=>p.g===g).length}/30)</h3>${edit?`<label class="bulk">Upload many photos<input type="file" accept="image/*" multiple data-slot="${g}" hidden></label>`:''}<div class="grid">${slots(g)}</div></section>`).join('')}</div>`;
}
d.onclick=e=>{const t=e.target,id=+t.closest('.node')?.dataset.id,p=list.find(x=>x.id===id);
 if(t.dataset.a==='x')d.close();
 else if(t.dataset.add!==undefined){const n=prompt('Teacher name');if(n?.trim()){list.push({id:Date.now(),g:+t.dataset.add,n:n.trim().slice(0,60)});put()}}
 else if(t.dataset.a==='name'){const n=prompt('Edit name',p.n);if(n?.trim()){p.n=n.trim().slice(0,60);put()}}
 else if(t.dataset.a==='del'&&confirm('Remove '+p.n+'?')){list=list.filter(x=>x!==p);put()}};
d.onchange=async e=>{const g=+e.target.dataset.slot;if(g){let n=list.filter(p=>p.g===g).length;for(const f of [...e.target.files].slice(0,30-n)){n++;list.push({id:Date.now()+n,g,n:'Teacher '+n,img:await photo(f)})}return put()}
 const p=list.find(x=>x.id===+e.target.closest('.node').dataset.id),f=e.target.files[0];if(p&&f){p.img=await photo(f);put()}};
btn.onclick=async()=>{list=I._org||[];draw_();d.showModal();try{const r=await window.orgApi?.get();if(r){list=r;draw_()}}catch(e){}};
setInterval(()=>btn.hidden=document.getElementById('v2b').hidden,700);
})();
