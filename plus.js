(()=>{
const shell=document.getElementById('shell'),main=document.getElementById('main'),side=document.getElementById('side');
const el=(t,p)=>Object.assign(document.createElement(t),p);
const go=k=>{const b=el('button',{hidden:true});b.dataset.act='go';b.dataset.v=k;shell.append(b);b.click();b.remove()};
/* panel transition: runs only when the page title changes */
let last='';
const enter=()=>{const t=document.querySelector('#top h1,#top h2,#top b')?.textContent||'';if(t===last)return;last=t;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 [...main.children].forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(16px) scale(.98)'},{opacity:1,transform:'none'}],{duration:380,delay:Math.min(i,6)*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))};
new MutationObserver(enter).observe(main,{childList:true});
/* grouped sidebar */
const group=()=>{if(side.querySelector('.grp'))return;
 for(const [k,n] of [['dash','Main'],['grd','Academics'],['rep','School'],['thm','Settings']]){side.querySelector(`.nav[data-v="${k}"]`)?.before(el('span',{className:'grp',textContent:n}))}};
new MutationObserver(group).observe(side,{childList:true,subtree:true});group();
/* quick search (admin only) */
const dlg=el('dialog',{id:'pdlg'}),q=el('input',{type:'search',placeholder:'Search students or pages'}),list=el('div');
dlg.append(q,list);document.body.append(dlg);
const row=(text,fn)=>list.append(el('button',{textContent:text,onclick:()=>{dlg.close();fn()}}));
const draw=()=>{const s=q.value.trim().toLowerCase();list.textContent='';
 Object.keys(V).filter(k=>V[k][0].toLowerCase().includes(s)).slice(0,s?5:12).forEach(k=>row(V[k][0],()=>go(k)));
 if(s)S.filter(x=>String(x.n).toLowerCase().includes(s)).slice(0,8).forEach(x=>row(`${x.n} (${x.c})`,()=>{go('stu');const i=main.querySelector('input[placeholder^="Search"]');if(i){i.value=x.n;i.dispatchEvent(new Event('input',{bubbles:true}))}}))};
const open=()=>{if(window.ME||dlg.open)return;q.value='';draw();dlg.showModal();q.focus()};
q.oninput=draw;dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
const find=el('button',{id:'pfind',className:'pbtn',textContent:'⌕',onclick:open,ariaLabel:'Search'});
const up=el('button',{id:'pup',className:'pbtn',textContent:'↑',hidden:true,ariaLabel:'Back to top',onclick:()=>{scrollTo({top:0,behavior:'smooth'});main.scrollTo({top:0,behavior:'smooth'})}});
document.body.append(find,up);
addEventListener('scroll',e=>{const y=e.target===document?scrollY:e.target===main||e.target.id==='col'?e.target.scrollTop:null;if(y!==null)up.hidden=y<300},true);
setInterval(()=>find.hidden=!!window.ME,1000);
addEventListener('offline',()=>window.toast?.('You are offline. Changes stay on this device.'));
addEventListener('online',()=>window.toast?.('Back online.'));
})();
