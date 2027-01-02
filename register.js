(()=>{
const main=document.getElementById('main');
const FIELDS=[['email','Gmail (required)','email'],['lrn','LRN','text'],['bday','Birthday','date'],['sex','Sex','text'],['addr','Address','text'],['guard','Parent / Guardian','text'],['phone','Contact number','tel']];
const build=()=>{const nm=main.querySelector('#nm');if(!nm||main.querySelector('#reg'))return;
 const box=document.createElement('div');box.id='reg';box.className='form';
 box.innerHTML=FIELDS.map(([k,l,t])=>`<label>${l}<input id="r_${k}" type="${t}"></label>`).join('');
 const btn=main.querySelector('[data-act=add]');(btn.parentElement).after(box)};
new MutationObserver(build).observe(main,{childList:true,subtree:true});
const add=act.add;
act.add=d=>{const v=k=>document.getElementById('r_'+k)?.value.trim()||'';
 if(!document.getElementById('reg'))return add(d);
 const mail=v('email').toLowerCase();
 if(!/^[a-z0-9._+-]+@gmail\.com$/.test(mail)){toast('Enter a valid Gmail address');return false}
 if(Object.values(I).some(i=>i&&String(i.login_email||'').toLowerCase()===mail)){toast('That Gmail is already used');return false}
 const info=Object.fromEntries(FIELDS.map(f=>[f[0],v(f[0])])),n=S.length,r=add(d);
 if(S.length>n){I[S[S.length-1].id]={...info,email:mail,login_email:mail};save('info',I)}
 return r};
const pro=screens.pro;
screens.pro=()=>{const h=pro();return S.some(s=>s.id==sel)?h+`<div class="card noprint"><h2>Student ID card</h2><div class="tools"><button class="btn primary" data-act="idcard">Print ID card / PDF</button></div></div>`:h};
act.idcard=()=>{const x=S.find(s=>s.id==sel),i=I[x.id]||{};document.getElementById('pcard')?.remove();
 const d=document.createElement('div');d.id='pcard';
 d.innerHTML=`<div class="idc"><header><img src="logo-core.png" alt=""><b>Passi National High School</b></header><div class="photo">Photo</div><h2>${esc(x.n)}</h2><p>${esc(cname(x))}</p><p>LRN: ${esc(i.lrn||'')}</p><p>Birthday: ${esc(i.bday||'')}</p><p>Guardian: ${esc(i.guard||'')}</p><p>Contact: ${esc(i.phone||'')}</p><p class="line">Signature</p></div>`;
 document.body.append(d);document.body.classList.add('pc');
 addEventListener('afterprint',()=>{document.body.classList.remove('pc');d.remove()},{once:true});setTimeout(()=>print(),300);return false};
draw();build();
})();
