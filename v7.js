(()=>{
const pic=(p,n)=>/^data:image\/jpeg;base64,[\w+\/=]+$/.test(p||'')?`<img class="av7" src="${p}" alt="">`:`<span class="av7">${esc((n||'?')[0])}</span>`;
const up=(id,l)=>`<label class="btn">${l}<input type="file" accept="image/*" data-ph="${id}" hidden></label>`;
const shrink=(f,ok)=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const c=document.createElement('canvas'),m=Math.min(i.width,i.height);c.width=c.height=128;c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,128,128);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.7))};i.onerror=()=>toast('That file is not a picture');i.src=u};
const val=id=>document.getElementById(id).value.trim();
const opts=a=>a.map(x=>`<option>${esc(x)}</option>`).join('');
const T7=()=>I._tch||[];
/* teachers and subjects */
V.tch=['Teachers','users'];
screens.tch=()=>`<div class="card"><h2>Add teacher</h2><input id="tn" placeholder="Teacher name" aria-label="Teacher name"><select id="ts" aria-label="Subject">${opts(SUB)}</select><select id="tc" aria-label="Class"><option value="">All classes</option>${opts(classes())}</select><div class="tools"><button class="btn primary" data-act="tadd">Add teacher</button></div></div>
${SUB.map(s=>{const l=T7().filter(t=>t.s===s);return l.length?`<div class="card"><h2>${s}</h2>${l.map(t=>`<div class="row">${pic(t.photo,t.n)}<div style="flex:1"><b>${esc(t.n)}</b><br><small>${esc(t.cls||'All classes')}</small></div>${up('t'+t.id,'Photo')}<button class="btn" data-act="tdel" data-id="${t.id}">Remove</button></div>`).join('')}</div>`:''}).join('')}`;
act.tadd=()=>{if(!val('tn')){toast('Enter a name');return false}I._tch=[...T7(),{id:Date.now(),n:val('tn'),s:val('ts'),cls:val('tc')}];save('info',I)};
act.tdel=d=>{if(!confirm('Remove this teacher?'))return false;I._tch=T7().filter(t=>t.id!=d.id);save('info',I)};
/* scores: quiz, summative, period exam */
const W={Quiz:25,Summative:35,'Period exam':40};
let sub=SUB[0];
const list=()=>(((I._sc||{})[sel]||{})[q]||{})[sub]||[];
const parts=()=>Object.keys(W).map(k=>{const r=list().filter(x=>x.k===k),t=r.reduce((a,x)=>a+x.t,0);return{k,r,p:t?r.reduce((a,x)=>a+x.s,0)/t*100:null}});
const final=()=>{const h=parts().filter(x=>x.p!=null),w=h.reduce((a,x)=>a+W[x.k],0);return w?Math.round(h.reduce((a,x)=>a+x.p*W[x.k],0)/w):null};
const put=l=>{const a=(I._sc||={});((a[sel]||={})[q]||={})[sub]=l;save('info',I);const g=((G[sel]||={})[q]||={}),f=final();f==null?delete g[sub]:g[sub]=f;save('grades',G)};
const old=screens.grd;
screens.grd=()=>{const h=old();if(!S.some(s=>s.id==sel))return h;const f=final(),full=parts().every(x=>x.p!=null);
return `<div class="card"><h2>Quizzes and exams</h2><select id="s7" aria-label="Subject">${SUB.map(s=>`<option ${s===sub?'selected':''}>${s}</option>`).join('')}</select><select id="k7" aria-label="Type">${opts(Object.keys(W))}</select><div class="tools"><input id="sc" type="number" min="0" placeholder="Score" aria-label="Score" style="width:7em"><input id="tt" type="number" min="1" placeholder="Total items" aria-label="Total items" style="width:8em"><button class="btn primary" data-act="sadd">Add score</button></div>
${parts().map(x=>`<h3>${x.k} (${W[x.k]}%): ${x.p==null?'no score yet':x.p.toFixed(1)+'%'}</h3>${x.r.map(r=>`<div class="row"><span style="flex:1">${r.s} / ${r.t}</span><button class="btn" data-act="sdel" data-id="${r.id}">Remove</button></div>`).join('')}`).join('')}
<p class="award">${sub}: ${f==null?'no grade yet':f+(full?'':' (partial)')}</p></div>`+h};
act.sadd=()=>{const s=+val('sc'),t=+val('tt');if(!val('sc')||!(t>0)||s<0||s>t){toast('Enter a valid score and total');return false}put([...list(),{id:Date.now(),k:val('k7'),s,t}])};
act.sdel=d=>put(list().filter(x=>x.id!=d.id));
/* photos */
document.addEventListener('change',e=>{const t=e.target;if(t.id==='s7'){sub=t.value;draw()}
const id=t.dataset?.ph;if(!id||!t.files[0])return;shrink(t.files[0],p=>{if(id==='me'){try{localStorage.setItem('myphoto:'+window.ME.name,p)}catch(e){return toast('Storage is full')}document.querySelector('#me7')?.remove();return mount()}
if(id[0]==='t')T7().find(x=>'t'+x.id===id).photo=p;else(I[id]||={}).photo=p;save('info',I);draw()})});
const pro=screens.pro;
if(pro)screens.pro=()=>{const x=S.find(s=>s.id==sel);return(x?`<div class="card row">${pic(I[x.id]?.photo,x.n)}<b style="flex:1">${esc(x.n)}</b>${up(x.id,'Change photo')}</div>`:'')+pro()};
/* student home */
function mount(){const me=window.ME,hero=document.querySelector('#portal .hero');if(!me||!hero||document.getElementById('me7'))return;
const p=localStorage.getItem('myphoto:'+me.name)||me.photo;
hero.insertAdjacentHTML('beforebegin',`<div id="me7"><div class="card id7">${pic(p,me.name)}<div><h2>${esc(me.name)}</h2><p>${esc(me.class||'')}</p>${up('me','Change photo')}</div></div>
${me.teachers?.length?`<div class="card"><h2>My subject teachers</h2><div class="strip7">${me.teachers.map(t=>`<div>${pic(t.photo,t.n)}<b>${esc(t.s)}</b><small>${esc(t.n)}</small></div>`).join('')}</div></div>`:''}
${(me.clubs||[]).filter(c=>c.meet||c.post).map(c=>`<div class="card"><h2>${esc(c.name)}</h2><p>${esc(c.meet||'')}</p><p>${esc(c.post||'')}</p></div>`).join('')}</div>`)}
/* nav and install */
const fab=document.createElement('button');fab.id='get7';fab.className='btn primary';fab.textContent='Install app';fab.onclick=()=>install();document.body.append(fab);
const tick=()=>{fab.hidden=installed()||!!document.querySelector('[data-act=install],[data-p=install]');mount();for(const b of document.querySelectorAll('#side,#sheet .more')){if(window.ME||b.querySelector('[data-v=tch]'))continue;b.querySelector('[data-v=rep]')?.insertAdjacentHTML('afterend',nav('tch'))}};
new MutationObserver(tick).observe(document.getElementById('shell'),{childList:true,subtree:true});
draw();tick();
})();
