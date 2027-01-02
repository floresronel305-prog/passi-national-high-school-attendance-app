(()=>{
let pick=null;
const student=[['jhs','Junior High School','Grade 7–10','#1d4ed8'],['ste','STE','Science, Technology and Engineering','#0f766e'],['shs','Senior High School','Grade 11–12','#c81e1e'],['annex','Annex','Annex campus','#6d28d9'],['night','Night Class','Evening classes','#111827']];
const first=[['admin','Teacher','Teacher or admin account','#0369a1'],['student','Student','Choose your level next','#1e2f80']];
function gate(){
 const c=document.querySelector('.authwrap .authcard');
 if(!c||c.dataset.lv||!c.querySelector('#forgot,[data-role=admin]'))return;
 c.dataset.lv=1;
 const g=document.createElement('div');g.className='lv';c.prepend(g);
 const show=(title,list,back)=>{c.classList.add('picking');
  g.innerHTML=`<h2>${title}</h2>`+list.map(([k,n,s,col],i)=>`<button type="button" data-k="${k}" style="--c:${col};--i:${i}"><b>${n}</b><small>${s}</small></button>`).join('')+(back?'<button type="button" class="back" data-k="back">Back</button>':'')};
 const choose=x=>{pick=x;document.documentElement.dataset.role=x[0];
  const demo=c.querySelector(`[data-role="${x[0]}"]`);if(demo)return demo.click();
  c.classList.remove('picking');c.classList.toggle('isteacher',x[0]==='admin');
  g.innerHTML=`<button type="button" class="chip" data-k="back" style="--c:${x[3]}">${x[1]} · Change</button>`};
 g.onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;
  if(k==='back'){pick=null;show('Who are you?',first)}
  else if(k==='student')show('Choose your level',student,true);
  else choose([first[0],...student].find(x=>x[0]===k))};
 pick?choose(pick):show('Who are you?',first);
}
new MutationObserver(gate).observe(document.body,{childList:true,subtree:true});gate();
document.addEventListener('click',e=>{if(e.target.closest('nav button,nav a,aside button,aside a')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
 document.querySelector('main')?.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})});
})();
