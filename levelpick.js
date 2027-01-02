(()=>{
const P={'Junior High':[7,8,9,10],'STE':[7,8,9,10],'Annex':[7,8,9,10],'Senior High':[11,12],'Night Class':[10,11,12]};
const strands=['HUMSS','TVL','ABM','STEM'];
const main=document.getElementById('main');
const sel=(label,list)=>{const s=document.createElement('select');s.className='grow';s.setAttribute('aria-label',label);fill(s,label,list);return s};
const fill=(s,label,list)=>s.replaceChildren(new Option(label,''),...list.map(v=>new Option(v,v)));
const build=()=>{const cl=main.querySelector('#cl');if(!cl||cl.dataset.lp)return;cl.dataset.lp=1;cl.type='hidden';
 const p=sel('Program',Object.keys(P)),g=sel('Grade',[]),st=sel('Strand',strands),sec=document.createElement('input');
 sec.className='grow';sec.placeholder='Section (optional)';st.hidden=true;
 const set=()=>{const senior=+g.value>=11;st.hidden=!senior;
  const tag=senior?st.value+(p.value==='Night Class'?' (Night)':''):(p.value==='Night Class'?'Night':p.value);
  cl.value=p.value&&g.value&&(!senior||st.value)?`Grade ${g.value} - ${tag}${sec.value.trim()?' - '+sec.value.trim():''}`:''};
 p.onchange=()=>{fill(g,'Grade',P[p.value]||[]);set()};g.onchange=st.onchange=sec.oninput=set;
 cl.before(p,g,st,sec)};
new MutationObserver(build).observe(main,{childList:true,subtree:true});build();
const add=act.add;
act.add=d=>{if(main.querySelector('#cl[data-lp]')&&!main.querySelector('#cl').value){toast('Choose a program, grade and strand');return false}return add(d)};
})();
