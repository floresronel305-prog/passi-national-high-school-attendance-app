setInterval(()=>{
 const hero=[...document.querySelectorAll('.hero')].find(e=>e.offsetParent);if(!hero)return;
 const me=window.ME?S[0]:null,names=['Present','Late','Absent','Excused'],col=['#10b981','#f59e0b','#ef4444','#8b5cf6'];
 const of=d=>(me?[me]:S).map(x=>stat(d,x));
 const got=me?Object.keys(R).map(d=>stat(d,me)):of(day());
 const v=names.map(n=>got.filter(x=>x===n).length);
 if(!me){names.push('Not marked');col.push('#cbd5e1');v.push(got.filter(x=>!x).length)}
 const week=[],t=new Date;
 while(week.length<7){if(t.getDay()%6){const s=of(day(t)),m=s.filter(Boolean).length;
  week.unshift({l:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][t.getDay()],p:m?Math.round(s.filter(x=>x==='Present'||x==='Late').length/m*100):null})}t.setDate(t.getDate()-1)}
 const key=JSON.stringify([v,week,!!me]);let el=hero.parentNode.querySelector(':scope>.pie');
 if(el?.dataset.k===key)return;
 if(!el){el=document.createElement('div');el.className='card pie';hero.after(el)}
 const total=v.reduce((a,b)=>a+b,0),marked=total-(me?0:v[4]),rate=marked?Math.round((v[0]+v[1])/marked*100):null;
 const pct=n=>total?n/total*100:0,many=v.filter(Boolean).length>1;let at=0;
 const arcs=v.map((n,i)=>{const p=pct(n),from=at;at+=p;return p?`<circle cx="60" cy="60" r="48" pathLength="100" stroke="${col[i]}" stroke-dasharray="${many?Math.max(p-1,.5):p} 100" stroke-dashoffset="${-from}"/>`:''}).join('');
 el.dataset.k=key;
 el.innerHTML=`<h2>${me?'My attendance':"Today's attendance"}</h2><div class="g">
 <svg viewBox="0 0 120 120" role="img" aria-label="Attendance rate ${rate===null?'not available':rate+' percent'}"><g transform="rotate(-90 60 60)" fill="none" stroke-width="14"><circle cx="60" cy="60" r="48" stroke="#94a3b833"/>${arcs}</g>
 <text x="60" y="62">${rate===null?'–':rate+'%'}</text><text x="60" y="78" class="s">${rate===null?'No record yet':'attended'}</text></svg>
 <ul>${names.map((n,i)=>`<li><span>${n}</span><b>${v[i]}</b><em><i style="width:${pct(v[i])}%;background:${col[i]}"></i></em></li>`).join('')}</ul></div>
 <h3>Last 7 school days</h3><div class="wk">${week.map(w=>`<div><small>${w.p===null?'–':w.p+'%'}</small><em><i style="height:${w.p||0}%"></i></em><small>${w.l}</small></div>`).join('')}</div>`;
},800);
