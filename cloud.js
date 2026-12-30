import config from './firebase-config.js';
const KEYS=['students','records','info','grades','sched','news'];
const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:20px;background:var(--bg)';
document.body.append(box);
const card=h=>box.innerHTML='<div class="card authcard">'+h+'</div>';
async function start(){
  if(config.apiKey==='PALITAN'){card('<h2>Hindi pa naka-set up ang Firebase</h2><p>Ilagay ang config sa firebase-config.js. Tingnan ang SETUP.txt.</p><button class="btn primary" id="demo">Subukan muna (demo, sa device na ito lang)</button>');
    box.querySelector('#demo').onclick=()=>{sessionStorage.setItem('demo','1');box.remove()};
    if(sessionStorage.getItem('demo'))box.remove();return}
  card('<p>Kumokonekta…</p>');
  const v='https://www.gstatic.com/firebasejs/10.12.0/';
  const [{initializeApp},A,D]=await Promise.all(['app','auth','firestore'].map(n=>import(v+'firebase-'+n+'.js')));
  const app=initializeApp(config),auth=A.getAuth(app),db=D.getFirestore(app);
  const set=localStorage.setItem.bind(localStorage);
  let ready=false,stop;
  const push=(k,val)=>D.setDoc(D.doc(db,'app',k),{v:val}).catch(()=>toast('Hindi na-save sa server. Suriin ang internet at access.'));
  localStorage.setItem=(k,val)=>{set(k,val);if(ready&&KEYS.includes(k))push(k,val)};
  const wipe=()=>KEYS.forEach(k=>localStorage.removeItem(k));
  const login=msg=>{card('<h2>Admin login</h2><input id="em" type="email" placeholder="Email" aria-label="Email"><input id="pw" type="password" placeholder="Password" aria-label="Password"><button class="btn primary" id="in">Log in</button><p role="alert">'+(msg||'')+'</p>');
    box.querySelector('#in').onclick=()=>A.signInWithEmailAndPassword(auth,box.querySelector('#em').value,box.querySelector('#pw').value).catch(()=>login('Mali ang email o password, o walang internet.'))};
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
        if(s.docChanges().some(c=>!c.doc.metadata.hasPendingWrites&&KEYS.includes(c.doc.id)&&localStorage.getItem(c.doc.id)!==c.doc.data().v))location.reload()});
    }catch(e){wipe();await A.signOut(auth);login('Walang access ang account na ito, o may problema sa server.')}
  });
}
start().catch(()=>card('<p>Hindi makakonekta sa Firebase. Suriin ang internet, tapos i-refresh.</p>'));
