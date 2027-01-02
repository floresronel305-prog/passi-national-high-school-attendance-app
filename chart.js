setInterval(()=>{
 const hero=[...document.querySelectorAll('.hero')].find(e=>e.offsetParent);if(!hero)return;
 const me=window.ME?S[0]:null,names=['Present','Late','Absent','Excused'],col=['#10b981','#f59e0b','#ef4444','#8b5cf6'];
 const got=me?Object.keys(R).map(d=>stat(d,me)):S.map(x=>stat(day(),x));
 const v=names.map(n=>got.filter(x=>x===n).length);
 if(!me){names.push('Not marked');col.push('#cbd5e1');v.push(got.filter(x=>!x).length)}
 const key=v.join()+(me?1:0);let el=hero.parentNode.querySelector(':scope>.pie');
 if(el?.dataset.k===key)return;
 if(!el){el=document.createElement('div');el.className='card pie';hero.after(el)}
 const total=v.reduce((a,b)=>a+b,0);let at=0;
 const stops=v.map((n,i)=>{const from=at;at+=total?n/total*100:0;return `${col[i]} ${from}% ${at}%`}).join();
 el.dataset.k=key;
 el.innerHTML=`<h2>${me?'My attendance':"Today's attendance"}</h2><div><i role="img" aria-label="${names.map((n,i)=>n+' '+v[i]).join(', ')}" style="background:${total?`conic-gradient(${stops})`:'#cbd5e1'}"></i>
 <ul>${names.map((n,i)=>`<li><s style="background:${col[i]}"></s>${n}<b>${v[i]}${total?' ('+Math.round(v[i]/total*100)+'%)':''}</b></li>`).join('')}</ul></div>`;
},800);
