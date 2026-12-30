import config from './firebase-config.js';
const KEYS=['students','records','info','grades','sched','news'];
const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:20px;background:var(--bg)';
document.body.append(box);
box.className='authbg';
box.addEventListener('click',e=>{if(e.target.closest('#inst')){install().then(()=>{const g=document.getElementById('sheet');if(!g.hidden){g.style.zIndex=130;document.body.append(g);g.onclick=ev=>{if(ev.target===g||ev.target.closest('[data-act=close]'))g.hidden=true}}});}});
const card=h=>box.innerHTML='<div class="card authcard"><span class="logo lg" aria-hidden="true"><img src="logo-gear.png" alt=""><img src="logo-core.png" alt=""><i class="halo"></i><i class="orbit"></i><i class="flame"></i></span><small>Passi National High School</small>'+h+(matchMedia('(display-mode: standalone)').matches?'':'<button class="btn" id="inst">Install app</button>')+'</div>';
async function start(){
  if(['PALITAN','REPLACE_ME'].includes(config.apiKey)){card('<h2>Firebase is not set up yet</h2><p>Add your config to firebase-config.js. See SETUP.txt.</p><button class="btn primary" id="demo">Try the demo (this device only)</button>');
    box.querySelector('#demo').onclick=()=>{sessionStorage.setItem('demo','1');box.remove()};
    if(sessionStorage.getItem('demo'))box.remove();return}
  card('<p>Connecting…</p>');
  const v='https://www.gstatic.com/firebasejs/10.12.0/';
  const [{initializeApp},A,D]=await Promise.all(['app','auth','firestore'].map(n=>import(v+'firebase-'+n+'.js')));
  const app=initializeApp(config),auth=A.getAuth(app),db=D.getFirestore(app);
  const set=localStorage.setItem.bind(localStorage);
  let ready=false,stop;
  const push=(k,val)=>D.setDoc(D.doc(db,'app',k),{v:val}).catch(()=>toast('Not saved to the server. Check your internet and access.'));
  localStorage.setItem=(k,val)=>{set(k,val);if(ready&&KEYS.includes(k))push(k,val)};
  const wipe=()=>KEYS.forEach(k=>localStorage.removeItem(k));
  const login=msg=>{card('<h2>Admin login</h2><input id="em" type="email" placeholder="Email" aria-label="Email"><input id="pw" type="password" placeholder="Password" aria-label="Password"><button class="btn primary" id="in">Log in</button><p role="alert">'+(msg||'')+'</p>');
    box.querySelector('#pw').onkeydown=e=>{if(e.key==='Enter')box.querySelector('#in').click()};
    box.querySelector('#in').onclick=()=>A.signInWithEmailAndPassword(auth,box.querySelector('#em').value,box.querySelector('#pw').value).catch(()=>login('Wrong email or password, or no internet connection.'))};
  window.cloudToken=()=>auth.currentUser?auth.currentUser.getIdToken():null;
  window.cloudLogout=async()=>{ready=false;stop&&stop();wipe();await A.signOut(auth);location.reload()};
  A.onAuthStateChanged(auth,async user=>{
    if(!user){wipe();return login()}
    try{
      const snap=await D.getDocs(D.collection(db,'app'));
      let changed=false;
      snap.forEach(d=>{if(KEYS.includes(d.id)&&localStorage.getItem(d.id)!==d.data().v){set(d.id,d.data().v);changed=true}});
      if(changed)return location.reload();
      ready=true;box.hidden=true;box.style.display='none';window.dispatchEvent(new Event('cloud-ready'));
      stop=D.onSnapshot(D.collection(db,'app'),s=>{
        if(s.docChanges().some(c=>!c.doc.metadata.hasPendingWrites&&KEYS.includes(c.doc.id)&&localStorage.getItem(c.doc.id)!==c.doc.data().v)){
          s.forEach(d=>{if(KEYS.includes(d.id)&&!d.metadata.hasPendingWrites)set(d.id,d.data().v)});window.syncData();toast('Updated from another device')}});
    }catch(e){wipe();await A.signOut(auth);login('This account has no access, or the server has a problem.')}
  });
}
start().catch(()=>card('<p>Cannot connect to Firebase. Check your internet, then refresh.</p>'));
