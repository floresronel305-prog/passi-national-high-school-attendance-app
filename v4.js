(()=>{
/* Holidays: Proclamation No. 1427 s. 2026. Add the Eid dates here once proclaimed. */
const R_='Regular holiday',N_='Special non-working day';
const HOL={'01-01':['New Year’s Day',R_],'02-06':['Chinese New Year',N_],'02-25':['EDSA People Power Anniversary','Special working day'],'03-25':['Maundy Thursday',R_],'03-26':['Good Friday',R_],'03-27':['Black Saturday',N_],'04-09':['Araw ng Kagitingan',R_],'05-01':['Labor Day',R_],'06-12':['Independence Day',R_],'08-21':['Ninoy Aquino Day',N_],'08-30':['National Heroes Day',R_],'11-01':['All Saints’ Day',N_],'11-02':['All Souls’ Day',N_],'11-30':['Bonifacio Day',R_],'12-08':['Immaculate Conception',N_],'12-24':['Christmas Eve',N_],'12-25':['Christmas Day',R_],'12-30':['Rizal Day',R_],'12-31':['Last Day of the Year',N_]};
window.HOL=HOL;
const hol=k=>k.startsWith('2027-')?HOL[k.slice(5)]:null;
const sch=screens.sch;
screens.sch=()=>{let month='',sel='';const html=sch().replace(/class="([^"]*)" data-act="cday" data-id="(\d{4}-\d\d-\d\d)"/g,(all,c,k)=>{month=k.slice(0,7);if(/\bon\b/.test(c))sel=k;const h=hol(k);return h?`class="${c} hol" title="${h[0]}" data-act="cday" data-id="${k}"`:all});
 const list=Object.entries(HOL).filter(([d])=>month==='2027-'+d.slice(0,2));
 const s=hol(sel);
 return (s?`<div class="card holnow"><h2>${s[0]}</h2><p>${s[1]}</p></div>`:'')+html+`<div class="card"><h2>Holidays this month</h2>${month.startsWith('2027')?list.map(([d,[n,t]])=>`<div class="row"><b class="hd4">${+d.slice(3)}</b><div><b>${n}</b><br><small>${t}</small></div></div>`).join('')||'<p>No holidays this month.</p>':'<p>Only the 2027 holiday list is included.</p>'}<small>Eid’l Fitr and Eid’l Adha dates are not yet included.</small></div>`};

/* QR attendance */
const $=i=>document.getElementById(i);
const code=x=>'PNHS|S-'+[...(x.n+'|'+x.c)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7).toString(36).toUpperCase();
const lib=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
const video=Object.assign(document.createElement('video'),{muted:true,playsInline:true});
let stream=null,late=localStorage.getItem('lateAt')||'07:30',log=[],last='',lastAt=0,starting=false;
const stop=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null};
const reader=async()=>{if(window.jsQR)return;try{await lib('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js')}catch(e){await lib('https://unpkg.com/jsqr@1.4.0/dist/jsQR.js')}};
const logs=()=>log.map(l=>`<div class="row"><b style="flex:1">${esc(l[0])}</b><span class="tag ${l[1]}">${l[1]}</span><small>${l[2]}</small></div>`).join('')||'<p>No scans yet.</p>';
const say=m=>{const e=$('qrmsg');if(e)e.textContent=m};
function mark(text){const x=S.find(s=>code(s)===text.trim());if(!x){say('This QR is not in your student list.');return}
 if(window.eventMark?.(x,say)){window.Sound?.play('notify');navigator.vibrate?.(120);return}
 const d=day(),had=(R[d]||{})[x.id];if(had==='Present'||had==='Late'){say(x.n+' is already marked '+had+'.');return}
 const now=new Date(),hm=now.toTimeString().slice(0,5),k=hm>late?'Late':'Present';
 (R[d]=R[d]||{})[x.id]=k;save('records',R);log.unshift([x.n,k,hm]);$('qrlog').innerHTML=logs();say(x.n+' marked '+k+'.');window.Sound?.play('notify');navigator.vibrate?.(120)}
async function start(){if(stream||starting)return;starting=true;
 say('Opening the scanner…');let det=null;try{if('BarcodeDetector' in window&&(await BarcodeDetector.getSupportedFormats()).includes('qr_code'))det=new BarcodeDetector({formats:['qr_code']})}catch(e){}
 if(!det){try{await reader()}catch(e){starting=false;return say('The QR reader could not load. Check your internet, then try again.')}}
 try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})}catch(e){starting=false;return say('Camera problem ('+(e.name||'no camera')+'). Allow the camera in your browser settings.')}
 starting=false;video.srcObject=stream;await video.play();say('Point the camera at a student QR.');
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
 (async function tick(){if(!stream)return;const box=$('qrbox');if(!box||document.hidden){stop();return}
  if(video.parentNode!==box)box.append(video);
  if(video.videoWidth){let data='';if(det){try{data=(await det.detect(video))[0]?.rawValue||''}catch(e){det=null;reader().catch(()=>say('The QR reader could not load.'))}}else if(window.jsQR){c.width=video.videoWidth;c.height=video.videoHeight;g.drawImage(video,0,0);data=jsQR(g.getImageData(0,0,c.width,c.height).data,c.width,c.height)?.data||''}
   if(data&&stream&&(data!==last||Date.now()-lastAt>4000)){last=data;lastAt=Date.now();mark(data)}}
  setTimeout(tick,150)})()}
V.qr=['QR attendance','check'];
screens.qr=()=>`<div class="card"><h2>Scan student QR</h2><div id="qrbox"></div><p id="qrmsg" role="status">Tap Scan QR code to begin.</p><div class="tools"><button class="btn primary" data-act="qron">Scan QR code</button><button class="btn" data-act="qroff">Stop</button></div>
<label>Late after<input type="time" id="lateAt" value="${late}"></label></div><div class="card"><h2>Scanned now</h2><div id="qrlog">${logs()}</div></div>
<div class="card"><h2>Print student QR cards</h2><select id="qrcls" aria-label="Class"><option value="">All classes</option>${classes().map(c=>`<option>${esc(c)}</option>`).join('')}</select><div class="tools"><button class="btn primary" data-act="qrprint">Print QR cards</button></div></div>`;
act.qron=()=>{start();return false};act.qroff=()=>{stop();video.remove();say('Camera stopped.');return false};
act.qrprint=()=>{const c=$('qrcls').value,list=S.filter(x=>!c||cname(x)===c);if(!list.length){toast('No students to print');return false}
 (async()=>{try{if(!window.QRCode)await lib('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js')}catch(e){return toast('QR cards need internet the first time')}
  $('pcard')?.remove();const p=document.createElement('div');p.id='pcard';p.className='qrsheet';
  list.forEach(x=>{const d=document.createElement('div');d.innerHTML=`<i></i><b>${esc(x.n)}</b><small>${esc(cname(x))}</small>`;new QRCode(d.firstChild,{text:code(x),width:180,height:180});p.append(d)});
  document.body.append(p);document.body.classList.add('pc');addEventListener('afterprint',()=>{document.body.classList.remove('pc');p.remove()},{once:true});setTimeout(()=>print(),500)})();return false};
document.addEventListener('change',e=>{if(e.target.id==='lateAt'&&e.target.value){late=e.target.value;localStorage.setItem('lateAt',late)}});
if(V[window.wanted])view=window.wanted;draw();
})();
