(()=>{
const v=id=>document.getElementById(id).value.trim();
const saved=()=>{try{return JSON.parse(localStorage.getItem('signers'))||{}}catch(e){return{}}};
const rep=screens.rep;
screens.rep=()=>{const g=saved();return rep()+`<div class="card noprint"><h2>Certificate maker</h2><div class="form">
${field('ct_n','Recipient name','')}${field('ct_t','Certificate of','Recognition')}${field('ct_m','Reason','for outstanding performance')}${field('ct_d','Date given',day(),'date')}
${field('ct_a','Class adviser',g.a||'')}${field('ct_h','School head',g.h||'')}</div>
<select id="ct_s" aria-label="Student"><option value="">Pick a student</option>${S.map(x=>`<option>${esc(x.n)}</option>`).join('')}</select>
<div class="tools"><button class="btn primary" data-act="cert">Print certificate / PDF</button></div></div>`};
document.addEventListener('change',e=>{if(e.target.id==='ct_s')document.getElementById('ct_n').value=e.target.value});
act.cert=()=>{if(!v('ct_n')){toast('Enter the recipient name');return false}
 localStorage.setItem('signers',JSON.stringify({a:v('ct_a'),h:v('ct_h')}));
 document.getElementById('pcard')?.remove();
 const d=document.createElement('div');d.id='pcard';d.className='certpage';
 const date=v('ct_d')?new Date(v('ct_d')+'T00:00').toLocaleDateString('en-PH',{dateStyle:'long'}):'';
 d.innerHTML=`<div class="cert"><img src="logo-core.png" alt=""><p>Passi National High School</p><h1>Certificate</h1><h3>of ${esc(v('ct_t'))}</h3><p>is presented to</p><h2>${esc(v('ct_n'))}</h2><p>${esc(v('ct_m'))}</p><p>${date?'Given on '+date:''}</p><div class="sig"><span><b>${esc(v('ct_a'))}</b><br>Class adviser</span><span><b>${esc(v('ct_h'))}</b><br>School head</span></div></div>`;
 const st=Object.assign(document.createElement('style'),{textContent:'@page{size:A4 landscape;margin:0}'});
 document.head.append(st);document.body.append(d);document.body.classList.add('pc');
 addEventListener('afterprint',()=>{document.body.classList.remove('pc');d.remove();st.remove()},{once:true});setTimeout(()=>print(),400);return false};
draw();
})();
