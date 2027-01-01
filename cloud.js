import config from './firebase-config.js';
import {merge,same} from './sync.js';
const KEYS=['students','records','info','grades','sched','news'];
const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:20px;background:var(--bg)';
document.body.append(box);
box.className='authbg';
box.addEventListener('click',e=>{if(e.target.closest('#inst')){install().then(()=>{const g=document.getElementById('sheet');if(!g.hidden){g.style.zIndex=130;document.body.append(g);g.onclick=ev=>{if(ev.target===g||ev.target.closest('[data-act=close]'))g.hidden=true}}});}});
const card=h=>box.innerHTML='<div class="card authcard"><span class="logo lg" aria-hidden="true"><img src="logo-gear.png" alt=""><img src="logo-core.png" alt=""><i class="halo"></i><i class="orbit"></i><i class="flame"></i></span><small>Passi National High School</small>'+h+(matchMedia('(display-mode: standalone)').matches?'':'<button class="btn" id="inst">Install app</button>')+'</div>';
async function start(){
  if(['PALITAN','REPLACE_ME'].includes(config.apiKey)){card('<h2>Firebase is not set up yet</h2><p>Add your config to firebase-config.js. See SETUP.txt.</p><button class="btn primary" id="demo">Try the demo (this device only)</button>');
    box.querySelector('#demo').onclick=()=>{localStorage.setItem('demoData','1');sessionStorage.setItem('demo','1');box.remove()};
    if(sessionStorage.getItem('demo'))box.remove();return}
  card('<p>Connecting…</p>');
  const v='https://www.gstatic.com/firebasejs/10.12.0/';
  const [{initializeApp},A,D]=await Promise.all(['app','auth','firestore'].map(n=>import(v+'firebase-'+n+'.js')));
  const app=initializeApp(config),auth=A.getAuth(app),db=D.getFirestore(app);
  /* data typed in demo mode must never reach the real database */
  if(localStorage.getItem('demoData')){KEYS.forEach(k=>localStorage.removeItem(k));localStorage.removeItem('demoData')}
  const get=k=>localStorage.getItem(k),put=(k,v)=>localStorage.setItem(k,v),parse=v=>v==null?undefined:JSON.parse(v);
  let ready=false,stop,timer,running=null,again=false;
  /* "base_" is the last value known to be on the server, so unsent changes survive closing the app */
  const pending=()=>get('cloudUid')?KEYS.filter(k=>get(k)!==null&&(get('base_'+k)===null||!same(parse(get(k)),parse(get('base_'+k))))):[];
  const status=()=>{window.syncLabel=!navigator.onLine?(pending().length?'Offline · naka-save sa device':'Offline'):(pending().length?'Online · hindi pa na-sync':'Online · naka-sync');const n=document.getElementById('net');if(n)n.textContent=window.syncLabel};
  const wipe=()=>{KEYS.forEach(k=>{localStorage.removeItem(k);localStorage.removeItem('base_'+k)});localStorage.removeItem('cloudUid')};

  async function syncKey(k){
    const ref=D.doc(db,'app',k),local=get(k),base=get('base_'+k);
    const result=await D.runTransaction(db,async tx=>{
      const snap=await tx.get(ref),server=snap.exists()?parse(snap.data().v):undefined;
      const next=merge(parse(base),parse(local),server);
      if(next!==undefined&&!same(next,server))tx.set(ref,{v:JSON.stringify(next)});
      return next;
    });
    if(result===undefined)return false;
    const now=get(k);
    /* keep anything typed while the request was in flight */
    const value=now===local?result:merge(parse(local),parse(now),result);
    put('base_'+k,JSON.stringify(result));
    if(now!==null&&same(parse(now),value))return false;
    put(k,JSON.stringify(value));return true;
  }
  function sync(){
    if(running){again=true;return running}
    running=(async()=>{
      let changed=false;
      try{do{again=false;for(const k of KEYS)if(await syncKey(k))changed=true}while(again)}
      finally{running=null;if(changed)window.syncData();status()}
    })();
    return running;
  }
  const denied=e=>e&&e.code==='permission-denied';
  const later=()=>{if(!ready||!navigator.onLine)return status();sync().catch(e=>{if(denied(e))toast('Walang access ang account na ito sa server.');status()})};
  window.onSave=k=>{if(!KEYS.includes(k))return;status();clearTimeout(timer);timer=setTimeout(later,600)};
  addEventListener('online',later);addEventListener('offline',status);
  addEventListener('visibilitychange',()=>{if(!document.hidden)later()});
  setInterval(()=>{if(pending().length)later()},30000);

  const login=msg=>{box.hidden=false;box.style.display='grid';card('<h2>Admin login</h2><input id="em" type="email" placeholder="Email" aria-label="Email"><input id="pw" type="password" placeholder="Password" aria-label="Password"><button class="btn primary" id="in">Log in</button><p role="alert">'+(msg||(navigator.onLine?'':'Kailangan ng internet sa unang pag-log in.'))+'</p>');
    box.querySelector('#pw').onkeydown=e=>{if(e.key==='Enter')box.querySelector('#in').click()};
    box.querySelector('#in').onclick=()=>A.signInWithEmailAndPassword(auth,box.querySelector('#em').value,box.querySelector('#pw').value).catch(()=>login('Wrong email or password, or no internet connection.'))};
  const enter=()=>{ready=true;box.hidden=true;box.style.display='none';status();window.dispatchEvent(new Event('cloud-ready'));
    stop=D.onSnapshot(D.collection(db,'app'),s=>{
      if(s.docChanges().some(c=>!c.doc.metadata.hasPendingWrites&&KEYS.includes(c.doc.id)&&(get('base_'+c.doc.id)===null||!same(parse(get('base_'+c.doc.id)),parse(c.doc.data().v)))))later()},()=>status())};
  window.cloudToken=()=>auth.currentUser?auth.currentUser.getIdToken():null;
  window.cloudLogout=async()=>{
    if(navigator.onLine)await Promise.race([sync().catch(()=>{}),new Promise(r=>setTimeout(r,5000))]);
    const left=pending().length;
    if(left&&!confirm('May mga hindi pa na-sync. Mananatili ang mga ito sa device hanggang mag-log in ka ulit. Mag-log out?'))return;
    ready=false;stop&&stop();if(!left)wipe();await A.signOut(auth);location.reload()};
  A.onAuthStateChanged(auth,async user=>{
    if(ready)return;
    if(!user){if(!pending().length)wipe();return login()}
    /* this account was already verified on this device: open right away, even with no internet */
    if(get('cloudUid')===user.uid){enter();return later()}
    try{
      await sync();put('cloudUid',user.uid);
      KEYS.forEach(k=>{if(get(k)!==null&&get('base_'+k)===null)put('base_'+k,get(k))});
      enter();later();
    }catch(e){await A.signOut(auth);login(denied(e)?'This account has no access.':'Hindi maka-connect sa server. Subukan ulit kapag may internet.')}
  });
}
start().catch(()=>card('<p>Cannot connect to Firebase. Check your internet, then refresh.</p>'));
