(()=>{
Object.assign(IC,{qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v.1M17 20h3v-3"/>',
 pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 star:'<path d="M12 3l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.800 6.600 19.700l1.100-6.100L3.200 9.400l6.100-.8z"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',todo:'<path d="M4 6l1.500 1.500L8 5M4 12l1.500 1.500L8 11M4 18l1.500 1.500L8 17M11 6h9M11 12h9M11 18h9"/>'});
V.qr[1]='qr';V.map[1]='pin';V.evt[1]='star';if(V.grp)V.grp[1]='flag';
window.shortcuts=(items,attr)=>`<nav class="sc" aria-label="Shortcuts">${items.map(([k,l,i])=>`<button ${attr}="${k}"><span>${ic(i)}</span>${l}</button>`).join('')}</nav>`;
/* school days attended in a row, counted from the latest record */
window.streak=me=>{let n=0;for(const d of Object.keys(R).sort().reverse()){const s=R[d][me.id];if(s==='Present'||s==='Late')n++;else if(s==='Absent')break}
 return `<div class="card streak"><span>${ic('star')}</span><div><h2>${n} day attendance streak</h2><p>${n?'Keep it going.':'Your next present day starts a new streak.'}</p></div></div>`};
const dash=screens.dash;
screens.dash=()=>{const top=S.map(x=>{const t=tally(x);return[x,t[0]+t[1]]}).filter(v=>v[1]).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return shortcuts(['att','qr','evt','grd','grp','map','rep','ann'].filter(k=>V[k]).map(k=>[k,V[k][0],V[k][1]]),'data-act="go" data-v')+dash()+`<div class="card"><h2>Top attendance</h2>${top.map(([x,n],i)=>`<div class="row"><b class="rank">${i+1}</b><div style="flex:1">${esc(x.n)}</div><small>${n} day${n>1?'s':''}</small></div>`).join('')||'<p>Take attendance to see the ranking.</p>'}</div>`};
if(window.ME)renderStudent();else draw();
})();
