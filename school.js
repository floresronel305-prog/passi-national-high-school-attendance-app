(()=>{
const T=(l,f)=>`<button class="btn ${f[2]||''}" data-act="${f[0]}" ${f[1]||''}>${l}</button>`;
const oldMode=()=>localStorage.getItem('gsys')==='old';
const terms=()=>oldMode()?[1,2,3,4]:[1,2,3];
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const result=id=>{const g=G[id]||{};
 const rows=SUB.map(s=>{const v=terms().map(t=>g[t]?.[s]??null);return{s,v,f:v.every(n=>n!=null)?Math.round(mean(v)):null}});
 if(rows.some(r=>r.f==null))return{rows,ga:null,award:'Incomplete grades'};
 const ga=Math.round(mean(rows.map(r=>r.f))),low=Math.min(...rows.map(r=>r.f));
 const failed=rows.some(r=>r.f<75);
 const award=failed?'Has failing subject':oldMode()?(ga>=98?'With Highest Honors':ga>=95?'With High Honors':ga>=90?'With Honors':ga>=75?'Passed':'Below 75')
  :(ga>=90&&low>=80?'Academic Excellence Award':ga>=75?'Passed':'Below 75');
 return{rows,ga,award}};
const table=r=>`<table class="rc"><tr><th>Subject</th>${terms().map(t=>`<th>${oldMode()?'Q':'T'}${t}</th>`).join('')}<th>Final</th><th>Remarks</th></tr>${r.rows.map(x=>`<tr><td>${x.s}</td>${x.v.map(n=>`<td>${n??''}</td>`).join('')}<td><b>${x.f??''}</b></td><td>${x.f==null?'Incomplete':x.f>=75?'Passed':'Failed'}</td></tr>`).join('')}</table>`;
const grd=screens.grd;
screens.grd=()=>{if(!oldMode()&&q>3)q=1;const h=grd(),x=S.find(s=>s.id==sel);if(!x)return h;const r=result(x.id);
 let out=h;if(!oldMode())out=out.replace(`Quarter ${q}`,`Term ${q}`).replace(/<button[^>]*data-id="4">Q4<\/button>/,'').replace(/>Q([123])</g,'>Term $1<');
 return out+`<div class="card"><h2>Final result</h2><p class="award">${r.award}${r.ga!=null?` · General average ${r.ga}`:''}</p><div class="scroll">${table(r)}</div>${r.ga==null?`<p>Missing grades: ${r.rows.filter(x=>x.f==null).map(x=>x.s).join(', ')}</p>`:''}
 ${!oldMode()&&r.award.startsWith('Academic')?'<small>Also requires no disciplinary record.</small>':''}
 <div class="tools noprint">${T('Print report card / PDF',['rcard','','primary'])}${T(oldMode()?'Using: old honors (4 quarters)':'Using: DO 015, s. 2026 (3 terms)',['gsys'])}</div></div>`};
act.gsys=()=>{localStorage.setItem('gsys',oldMode()?'new':'old')};
act.rcard=()=>{const x=S.find(s=>s.id==sel),r=result(x.id);document.getElementById('pcard')?.remove();
 const d=document.createElement('div');d.id='pcard';
 d.innerHTML=`<img src="logo-core.png" alt=""><h2>Passi National High School</h2><p>Report card</p><h3>${esc(x.n)}</h3><p>${esc(cname(x))}</p>${table(r)}<p class="award">${r.award}${r.ga!=null?`<br>General average: ${r.ga}`:''}</p><div class="sig"><span>Class adviser</span><span>School head</span></div>`;
 document.body.append(d);document.body.classList.add('pc');
 addEventListener('afterprint',()=>{document.body.classList.remove('pc');d.remove()},{once:true});setTimeout(()=>print(),300);return false};
/* calendar schedule */
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
let sd=iso(new Date()),ym=sd.slice(0,7);
const on=(r,k)=>{if(r[0]===k)return true;const w=DAYS[new Date(k+'T00:00').getDay()].toLowerCase(),s=String(r[0]).toLowerCase();return !/^\d{4}-/.test(s)&&(s.includes(w.slice(0,3))||s==='daily')};
screens.sch=()=>{const [y,m]=ym.split('-').map(Number),first=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate();
 let cells=DAYS.map(d=>`<small>${d.slice(0,3)}</small>`).join('')+'<i></i>'.repeat(first);
 for(let i=1;i<=n;i++){const k=`${ym}-${String(i).padStart(2,'0')}`;cells+=`<button class="${k===sd?'on':''} ${k===iso(new Date())?'now':''}" data-act="cday" data-id="${k}">${i}${C.some(r=>on(r,k))?'<b></b>':''}</button>`}
 const list=C.map((r,i)=>({r,i})).filter(o=>on(o.r,sd)).sort((a,b)=>String(a.r[1]).localeCompare(b.r[1]));
 return `<div class="card noprint"><div class="calh">${T('‹',['cmon','data-id="-1"'])}<h2>${new Date(y,m-1).toLocaleDateString('en-PH',{month:'long',year:'numeric'})}</h2>${T('›',['cmon','data-id="1"'])}</div><div class="cal">${cells}</div></div>
 <div class="card"><h2>${new Date(sd+'T00:00').toDateString()}</h2>${list.map(({r,i})=>`<div class="row"><div style="flex:1"><b>${esc(r[2])}</b><br><small>${esc([r[1],r[3],/^\d{4}-/.test(r[0])?'':'Weekly: '+r[0]].filter(Boolean).join(' · '))}</small></div>${T('Delete',['delc',`data-id="${i}"`,'noprint'])}</div>`).join('')||'<p>No schedule on this day.</p>'}</div>
 <div class="card noprint"><h2>Add schedule</h2><div class="form">${field('c_d','Date',sd,'date')}${field('c_t','Time','','time')}${field('c_s','Subject or event','')}${field('c_c','Class and room','')}</div><div class="tools">${T('This date only',['addc','','primary'])}${T('Every week',['addw'])}</div></div>`};
act.cday=d=>{sd=d.id};
act.cmon=d=>{const [y,m]=ym.split('-').map(Number);ym=iso(new Date(y,m-1+ +d.id,1)).slice(0,7)};
act.addw=()=>{const [d,t,s,c]=['d','t','s','c'].map(k=>document.getElementById('c_'+k).value.trim());if(!d||!s){toast('Enter a date and subject');return false}C.push([DAYS[new Date(d+'T00:00').getDay()],t,s,c]);save('sched',C)};
/* dashboard: today and next 7 days */
const dash=screens.dash;
screens.dash=()=>{const items=[];for(let i=0;i<8;i++){const d=new Date();d.setDate(d.getDate()+i);const k=iso(d);C.filter(r=>on(r,k)).sort((a,b)=>String(a[1]).localeCompare(b[1])).forEach(r=>items.push({i,d,r}))}
 return dash()+`<div class="card"><h2>Today and the next 7 days</h2>${items.slice(0,6).map(({i,d,r})=>`<div class="row"><div style="flex:1"><b>${esc(r[2])}</b><br><small>${i?d.toDateString():'Today'} ${esc([r[1],r[3]].filter(Boolean).join(', '))}</small></div></div>`).join('')||'<p>No schedule yet.</p>'}<div class="tools">${T('Open calendar',['go','data-v="sch"'])}</div></div>`};
/* awardees list, alphabetical */
const winners=()=>S.map(x=>({x,r:result(x.id)})).filter(o=>/Honors|Excellence/.test(o.r.award)).sort((a,b)=>a.x.n.localeCompare(b.x.n));
const wtable=w=>w.length?`<table class="rc"><tr><th>Name</th><th>Class</th><th>Average</th><th>Award</th></tr>${w.map(({x,r})=>`<tr><td>${esc(x.n)}</td><td>${esc(cname(x))}</td><td>${r.ga}</td><td>${r.award}</td></tr>`).join('')}</table>`:'<p>No one qualifies yet. Complete the grades first.</p>';
const rep=screens.rep;
screens.rep=()=>rep()+`<div class="card noprint"><h2>Awardees</h2><div class="scroll">${wtable(winners())}</div><div class="tools">${T('Print list / PDF',['alist','','primary'])}</div></div>`;
act.alist=()=>{sheet(`<img src="logo-core.png" alt=""><h2>Passi National High School</h2><p>List of awardees</p>${wtable(winners())}`);return false};
const sheet=html=>{document.getElementById('pcard')?.remove();const d=document.createElement('div');d.id='pcard';d.innerHTML=html;document.body.append(d);document.body.classList.add('pc');
 addEventListener('afterprint',()=>{document.body.classList.remove('pc');d.remove()},{once:true});setTimeout(()=>print(),300)};
draw();
})();
