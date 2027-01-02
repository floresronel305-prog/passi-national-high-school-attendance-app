(()=>{
const $=i=>document.getElementById(i),load_=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast('Storage is full');return false}};
const CLUBS=['DLC','Boy Scouts','Girl Scouts','Music Ambassadors','Ang Busilak'];
const dlg=document.createElement('dialog');dlg.id='d3';document.body.append(dlg);
dlg.onclick=e=>{if(e.target===dlg||e.target.closest('[data-x]'))dlg.close()};
const popup=h=>{dlg.innerHTML=h+'<button class="btn" data-x>Close</button>';dlg.showModal()};

/* ---------- certificates ---------- */
const DES=[['royal','Royal blue'],['gold','Golden laurel'],['modern','Modern band'],['filipino','Bandila'],['night','Midnight'],['leaf','Green leaf'],['maroon','Maroon classic'],['wave','Sky wave']];
const TYPES={'Recognition':'for outstanding performance','With Honors':'for excellent academic achievement','Perfect Attendance':'for being present and on time throughout the term','Participation':'for active participation in school activities','Leadership':'for exemplary leadership and service','Appreciation':'for generous support to our school','Completion':'for successfully completing the training'};
const f={n:'',t:'Recognition',m:TYPES.Recognition,d:day(),a:'',h:'',s:'royal',...load_('cert3',{})};
const cert=name=>{const date=f.d?new Date(f.d+'T00:00').toLocaleDateString('en-PH',{dateStyle:'long'}):'';
 return `<div class="c3 ${f.s}"><div class="in"><img src="logo-core.png" alt=""><p>Passi National High School</p><h1>Certificate</h1><h3>of ${esc(f.t)}</h3><p>is proudly presented to</p><h2>${esc(name||'Recipient name')}</h2><p class="why">${esc(f.m)}</p><p>${date?'Given on '+date:''}</p><div class="sg"><span><b>${esc(f.a)}&nbsp;</b>Class adviser</span><i></i><span><b>${esc(f.h)}&nbsp;</b>School head</span></div></div></div>`};
const maker=()=>`<div class="card noprint"><h2>Certificate studio</h2><div class="pv">${cert(f.n)}</div>
<div class="des">${DES.map(([k,l])=>`<button type="button" class="sw ${k} ${f.s==k?'on':''}" data-des="${k}" aria-pressed="${f.s==k}"><i></i>${l}</button>`).join('')}</div>
<div class="form"><label>Certificate of<select data-f="t">${Object.keys(TYPES).map(t=>`<option ${t==f.t?'selected':''}>${t}</option>`).join('')}</select></label>
<label>Pick a student<select data-f="pick"><option value="">Type a name instead</option>${S.map(x=>`<option>${esc(x.n)}</option>`).join('')}</select></label>
${[['n','Recipient name'],['m','Reason'],['d','Date given','date'],['a','Class adviser'],['h','School head']].map(([k,l,t])=>`<label>${l}<input data-f="${k}" type="${t||'text'}" value="${esc(f[k])}"></label>`).join('')}
<label>Print for a whole class<select data-f="batch"><option value="">One recipient only</option>${classes().map(c=>`<option>${esc(c)}</option>`).join('')}</select></label></div>
<div class="tools"><button class="btn primary" data-act="cert3">Print certificate / PDF</button></div></div>`;
const rep=screens.rep;
screens.rep=()=>rep().split('<div class="card noprint"><h2>Certificate maker')[0]+maker();
const edit=e=>{const k=e.target.dataset?.f;if(!k||k=='batch')return;const q=s=>document.querySelector(`[data-f=${s}]`);
 if(k=='pick'){f.n=e.target.value;q('n').value=f.n}else{f[k]=e.target.value;if(k=='t'){f.m=TYPES[f.t];q('m').value=f.m}}
 document.querySelector('.pv').innerHTML=cert(f.n);put('cert3',f)};
document.addEventListener('input',edit);document.addEventListener('change',edit);
act.cert3=()=>{const c=document.querySelector('[data-f=batch]').value,names=c?S.filter(x=>cname(x)==c).map(x=>x.n):[f.n.trim()];
 if(!names[0]){toast('Enter the recipient name');return false}
 $('pcard')?.remove();const p=document.createElement('div');p.id='pcard';p.className='p3';p.innerHTML=names.map(cert).join('');
 const st=document.createElement('style');st.textContent='@page{size:A4 landscape;margin:0}';document.head.append(st);document.body.append(p);document.body.classList.add('pc');
 addEventListener('afterprint',()=>{document.body.classList.remove('pc');p.remove();st.remove()},{once:true});setTimeout(()=>print(),500);return false};

/* ---------- flowcharts + school map ---------- */
let tab='club',find3='';
let places=load_('smap',null)||[['Entrance','Main gate','Enter to Learn arch'],['Administration','Principal’s office',''],['Administration','Registrar',''],['Academics','Junior High building','Grades 7 to 10'],['Academics','Senior High building','Grades 11 and 12'],['Academics','STE building',''],['Services','Library',''],['Services','Clinic',''],['Services','Canteen',''],['Activities','Gymnasium',''],['Activities','School grounds','']];
const node=(title,sub,attr='',cl='')=>`<button class="nd ${cl}" ${attr}><b>${esc(title)}</b>${sub?`<small>${esc(sub)}</small>`:''}</button>`;
const branch=(head,kids,open)=>`<li><details ${open?'open':''}><summary class="nd hd">${head}</summary><ul>${kids||'<li><span class="nd">Nothing here yet</span></li>'}</ul></details></li>`;
const hit=n=>n.toLowerCase().includes(find3.toLowerCase());
const chart=()=>{let h='';
 if(tab=='club'){const data=load_('clubs',{});h=CLUBS.map(c=>{const m=(data[c]?.m||[]).filter(x=>hit(x.n)),row=x=>`<li>${node(x.n,x.a?'Student admin':'Member',`data-stu="${x.id}"`,x.a?'adm':'')}</li>`,ad=m.filter(x=>x.a),rest=m.filter(x=>!x.a);
   return branch(`${c} (${m.length})`,ad.map(row).join('')+rest.map(row).join(''),!!find3&&m.length)}).join('')}
 else if(tab=='stu')h=classes().map(c=>{const l=S.filter(x=>cname(x)==c&&hit(x.n));return branch(`${esc(c)} (${l.length})`,l.map(x=>`<li>${node(x.n,rate_(x),`data-stu="${x.id}"`)}</li>`).join(''),!!find3&&l.length)}).join('');
 else h=[...new Set(places.map(p=>p[0]))].map(z=>branch(esc(z),places.map((p,i)=>p[0]==z&&hit(p[1])?`<li>${node(p[1],p[2],`data-pl="${i}"`)}</li>`:'').join(''),true)).join('');
 return `<div class="flow"><div class="nd root"><img src="logo-core.png" alt=""><b>Passi National High School</b></div><ul>${h}</ul></div>`};
const rate_=x=>{const t=tally(x);return t.some(Boolean)?`Present ${t[0]}, late ${t[1]}, absent ${t[2]}`:'No attendance yet'};
V.map=['School map','grid'];
screens.map=()=>`<div class="card"><div class="tabs3">${[['club','Club members'],['stu','Students'],['place','Campus map']].map(([k,l])=>`<button class="${tab==k?'on':''}" data-act="tab3" data-id="${k}">${l}</button>`).join('')}</div>
<input id="f3" type="search" placeholder="Search name or place" aria-label="Search" value="${esc(find3)}">${tab=='place'?'<div class="tools"><button class="btn" data-act="padd">Add place</button></div><small>Sample layout. Tap a place to correct it.</small>':''}</div><div class="card" id="chart3">${chart()}</div>`;
act.tab3=d=>{tab=d.id;find3=''};
const ask3=(p=['','',''])=>{const z=prompt('Area (example: Academics)',p[0]);if(!z?.trim())return;const n=prompt('Place name',p[1]);if(!n?.trim())return;return[z.trim(),n.trim(),(prompt('Details (room, floor, contact)',p[2])||'').trim()]};
act.padd=()=>{const p=ask3();if(!p)return false;places.push(p);put('smap',places)};
document.addEventListener('input',e=>{if(e.target.id!='f3')return;find3=e.target.value;$('chart3').innerHTML=chart()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-des],[data-stu],[data-pl]');if(!t)return;
 if(t.dataset.des){f.s=t.dataset.des;put('cert3',f);document.querySelectorAll('[data-des]').forEach(b=>{b.classList.toggle('on',b===t);b.setAttribute('aria-pressed',b===t)});document.querySelector('.pv').innerHTML=cert(f.n)}
 else if(t.dataset.stu){const x=S.find(s=>s.id==t.dataset.stu);if(!x)return toast('Student not found');const i=I[x.id]||{},c=load_('clubs',{});
  popup(`<h2>${esc(x.n)}</h2><p>${esc(cname(x))}</p><dl>${[['Clubs',CLUBS.filter(n=>c[n]?.m.some(m=>m.id==x.id)).join(', ')],['Attendance',rate_(x)],...F.slice(0,7).map(k=>[k[1],i[k[0]]]),['Adviser',i.adv]].map(([k,v])=>`<dt>${k}</dt><dd>${esc(v||'Not set')}</dd>`).join('')}</dl>`)}
 else{const i=+t.dataset.pl,p=places[i];popup(`<h2>${esc(p[1])}</h2><p>${esc(p[0])}</p><p>${esc(p[2]||'No details yet')}</p><button class="btn primary" id="pe">Edit</button><button class="btn" id="pd">Remove</button>`);
  $('pe').onclick=()=>{const n=ask3(p);if(n){places[i]=n;put('smap',places);dlg.close();draw()}};
  $('pd').onclick=()=>{if(confirm('Remove this place?')){places.splice(i,1);put('smap',places);dlg.close();draw()}}}});

/* ---------- about ---------- */
screens.abt=()=>`<div class="card hero3"><img src="logo-core.png" alt="PNHS logo"><h2>Passi National High School App</h2><p>Enter to learn. Serving Passi since 1945.</p></div>
<div class="grid3">${[['Attendance','Mark present, late, absent or excused, and scan a QR or LRN.'],['Students','Profiles with LRN, guardian, contact and class details.'],['Grades','Enter grades, see the final result and print report cards.'],['Certificates','Eight designs, seven award types and whole-class printing.'],['Clubs and charts','Members, student admins and tap-to-view flowcharts.'],['Campus map','An editable chart of offices, buildings and services.'],['Schedule and announcements','Keep classes and school news in one place.'],['Works offline','Install it on a phone or computer and keep working without signal.']].map(([a,b])=>`<div class="card"><h2>${a}</h2><p>${b}</p></div>`).join('')}</div>
<div class="card"><h2>Privacy</h2><p>The app holds student information. Share sign-in details only with authorized staff and log out on shared devices.</p></div>
<div class="card"><h2>Developer</h2><p>Developed by Ronel Sigaya Flores, BSIT Student, PHINMA UI.</p><p class="mut">Version 3, © 2027 Passi National High School</p></div>`;
draw();
})();
