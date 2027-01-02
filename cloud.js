import config from './firebase-config.js';
import {merge,same,byMonth} from './sync.js';
const KEYS=['students','records','info','grades','sched','news','clubs','events'];
const box=document.createElement('div');
box.className='authbg';
document.body.append(box);
const show=()=>{box.hidden=false};
const hide=()=>{box.hidden=true};
box.addEventListener('click',e=>{if(e.target.closest('#inst'))installFromLogin()});
function installFromLogin(){
  install().then(()=>{const g=document.getElementById('sheet');if(!g.hidden){g.style.zIndex=130;document.body.append(g);g.onclick=ev=>{if(ev.target===g||ev.target.closest('[data-act=close]'))g.hidden=true}}});
}
const card=h=>{show();box.innerHTML=`<div class="authwrap"><div class="authside">${logo('lg')}<h1>Passi National High School App</h1><p>Attendance, grades, schedules and announcements in one app.</p><ul class="panels"><li style="--k:#fff">Teacher / Admin</li><li style="--k:#3b82f6">Junior High</li><li style="--k:#ef4444">Senior High</li><li class="ste">STE</li></ul></div><div class="authcard">${h}${installed()?'':'<button class="btn wide" id="inst">'+ic('down')+'Install app</button>'}</div></div>`};
const q=s=>box.querySelector(s);

function demo(){
  const run=role=>{sessionStorage.setItem('demo',role);hide();if(role==='admin')localStorage.setItem('demoData','1');else demoStudent(role)};
  const saved=sessionStorage.getItem('demo');
  if(saved){run(saved);window.cloudLogout=saved==='admin'?()=>{sessionStorage.removeItem('demo');location.reload()}:undefined;if(saved==='admin')draw();return}
  card('<h2>Preview mode</h2><p class="mut">Firebase is not set up yet, so sign-in is off. Choose a panel to preview (sample data, this device only).</p>'+
    [['admin','Teacher / Admin'],['jhs','Junior High (JHS)'],['ste','STE (Junior High)'],['shs','Senior High (SHS)']].map(([k,l])=>`<button class="btn wide role ${k}" data-role="${k}">${l}</button>`).join(''));
  box.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{run(b.dataset.role);if(b.dataset.role==='admin'){window.cloudLogout=()=>{sessionStorage.removeItem('demo');location.reload()};draw()}});
}

/* Says what really went wrong, so setup problems can be fixed instead of guessed. */
const why=e=>{const c=String((e&&e.code)||'').replace(/^(firestore|auth)\//,'');
  if(!navigator.onLine)return 'This device is offline. Connect to the internet, then try again.';
  if(c==='permission-denied')return 'The database refused access. In Firebase, open Firestore Database > Rules, paste firestore.rules and tap Publish. Teachers also need a document in "admins" named with their User UID.';
  if(c==='not-found')return 'The database was not found. In Firebase, open Build > Firestore Database and create it.';
  if(c==='unavailable'||/client is offline/i.test((e&&e.message)||''))return 'The database did not answer. Check that Firestore Database is created in Firebase. A weak signal, ad blocker or school Wi-Fi filter can also block it.';
  if(c==='resource-exhausted')return 'The Firebase usage limit was reached. Try again later or check your plan.';
  if(c==='invalid-argument')return 'The server rejected the data. One record may have grown past the 1 MB limit.';
  return 'Something went wrong while connecting.';};
const code=e=>String((e&&(e.code||e.message))||'unknown').slice(0,120);

/* 09xx xxx xxxx becomes +639xxxxxxxxx */
export const phoneKey=v=>{let s=String(v||'').replace(/[^\d+]/g,'');if(/^09\d{9}$/.test(s))s='+63'+s.slice(1);else if(/^639\d{9}$/.test(s))s='+'+s;return /^\+\d{10,15}$/.test(s)?s:''};

async function start(){
  if(['PALITAN','REPLACE_ME'].includes(config.apiKey))return demo();
  card('<p>Connecting…</p>');
  const v='https://www.gstatic.com/firebasejs/10.12.0/';
  const [{initializeApp},A,D]=await Promise.all(['app','auth','firestore'].map(n=>import(v+'firebase-'+n+'.js')));
  const app=initializeApp(config),auth=A.getAuth(app),db=D.getFirestore(app);
  auth.useDeviceLanguage();
  /* data typed in demo mode must never reach the real database */
  if(localStorage.getItem('demoData')){KEYS.forEach(k=>localStorage.removeItem(k));localStorage.removeItem('demoData')}
  const get=k=>localStorage.getItem(k),put=(k,v)=>localStorage.setItem(k,v),parse=v=>v==null?undefined:JSON.parse(v);
  let ready=false,stop,timer,running=null,again=false,published=null;
  /* "base_" is the last value known to be on the server, so unsent changes survive closing the app */
  const pending=()=>get('cloudUid')?KEYS.filter(k=>get(k)!==null&&(get('base_'+k)===null||!same(parse(get(k)),parse(get('base_'+k))))):[];
  const status=()=>{window.syncLabel=!navigator.onLine?(pending().length?'Offline · saved on this device':'Offline'):(pending().length?'Online · not yet synced':'Online · synced');const n=document.getElementById('net');if(n)n.textContent=window.syncLabel};
  const wipe=()=>{KEYS.forEach(k=>{localStorage.removeItem(k);localStorage.removeItem('base_'+k)});localStorage.removeItem('cloudUid')};

  async function syncKey(k){
    const ref=D.doc(db,'app',k),local=get(k),base=get('base_'+k);
    const result=await D.runTransaction(db,async tx=>{
      const snap=await tx.get(ref),server=snap.exists()?parse(snap.data().v):undefined;
      const next=merge(parse(base),parse(local),server);
      if(next!==undefined&&!same(next,server))tx.set(ref,{v:JSON.stringify(next)});
      return next;
    });
    return result===undefined?false:keep(k,local,result);
  }
  function keep(k,local,result){
    const now=get(k);
    /* keep anything typed while the request was in flight */
    const value=now===local?result:merge(parse(local),parse(now),result);
    put('base_'+k,JSON.stringify(result));
    if(now!==null&&same(parse(now),value))return false;
    put(k,JSON.stringify(value));return true;
  }

  /* Attendance is saved as app/records_YYYY-MM, because one document cannot exceed 1 MB. */
  const monthRef=m=>D.doc(db,'app','records_'+m);
  /* moves the old single document, also if an out-of-date device writes it again */
  async function moveOld(){
    const old=D.doc(db,'app','records');
    await D.runTransaction(db,async tx=>{
      const snap=await tx.get(old);if(!snap.exists())return;
      const months=Object.entries(byMonth(parse(snap.data().v)));
      const have=await Promise.all(months.map(([m])=>tx.get(monthRef(m))));
      months.forEach(([m,v],i)=>{const cur=have[i].exists()?parse(have[i].data().v):{};
        /* marks already in the monthly document win */
        for(const d in cur)v[d]={...v[d],...cur[d]};
        tx.set(monthRef(m),{v:JSON.stringify({...cur,...v})})});
      tx.delete(old);
    });
  }
  async function syncRecords(){
    const local=get('records'),mine=byMonth(parse(local)),base=byMonth(parse(get('base_records')));
    let docs=await D.getDocsFromServer(D.collection(db,'app'));
    if(docs.docs.some(d=>d.id==='records')){await moveOld();docs=await D.getDocsFromServer(D.collection(db,'app'))}
    const server={};docs.forEach(d=>{if(d.id.startsWith('records_'))server[d.id.slice(8)]=parse(d.data().v)});
    const result={};
    for(const m of new Set([...Object.keys(server),...Object.keys(mine),...Object.keys(base)])){
      const b=base[m]||{},l=mine[m]||{};
      let next=server[m];
      /* write only months this device changed, or that the server does not have */
      if(!next||!same(l,b))next=await D.runTransaction(db,async tx=>{
        const snap=await tx.get(monthRef(m)),cur=snap.exists()?parse(snap.data().v):undefined;
        const out=merge(b,l,cur||b);
        if(Object.keys(out).length&&!same(out,cur))tx.set(monthRef(m),{v:JSON.stringify(out)});
        return out;
      });
      Object.assign(result,next);
    }
    if(local===null&&!Object.keys(result).length)return false;
    return keep('records',local,result);
  }

  /* Give each student a private copy of only their own data, keyed by their sign-in email or phone. */
  async function publish(){
    const data=Object.fromEntries(KEYS.map(k=>[k,parse(get(k))]));
    const list=data.students||S,R=data.records||{},I=data.info||{},G=data.grades||{};
    const want=new Map(),taken=new Set();
    for(const x of list){
      const info=I[x.id]||{},c=(x.c||'').toLowerCase();
      const doc=JSON.stringify({name:x.n,class:x.c||'',
        records:Object.fromEntries(Object.entries(R).filter(([,r])=>r[x.id]).map(([d,r])=>[d,r[x.id]])),
        grades:G[x.id]||{},
        schedule:(data.sched||[]).filter(r=>!r[3]||(c&&r[3].toLowerCase().includes(c))),
        news:(data.news||[]).slice(0,30),
        photo:info.photo||'',teachers:(I._tch||[]).filter(t=>!t.cls||t.cls===x.c),
        events:(data.events||[]).map(e=>({name:e.name,date:e.date,status:e.marks?.[x.id]||'Not marked'})),
        clubs:Object.entries(JSON.parse(localStorage.getItem('clubs')||'{}')).flatMap(([name,c])=>{const m=(c.m||[]).find(m=>m.id===x.id);return m?[{name,meet:c.meet||"",post:c.post||"",admin:!!m.a,count:c.m.length,officers:c.m.filter(o=>o.a).map(o=>o.n)}]:[]})});
      for(const key of [String(info.login_email||'').trim().toLowerCase(),phoneKey(info.login_phone)]){
        if(!key||key.includes('/'))continue;
        if(want.has(key)){taken.add(key);continue}
        want.set(key,doc);
      }
    }
    /* a contact shared by two students is ambiguous, so nobody gets it */
    taken.forEach(k=>want.delete(k));
    if(!published){published=new Map();(await D.getDocs(D.collection(db,'portal'))).forEach(d=>published.set(d.id,d.data().v))}
    for(const [key,v] of want)if(published.get(key)!==v){await D.setDoc(D.doc(db,'portal',key),{v});published.set(key,v)}
    for(const key of [...published.keys()])if(!want.has(key)){await D.deleteDoc(D.doc(db,'portal',key));published.delete(key)}
    if(taken.size)toast('Same sign-in email or phone on two students: '+[...taken].join(', '));
  }

  function sync(){
    if(running){again=true;return running}
    running=(async()=>{
      let changed=false;
      try{
        do{again=false;for(const k of KEYS)if(await(k==='records'?syncRecords():syncKey(k)))changed=true}while(again);
        /* a failed student copy must not block the teacher from signing in */
        try{await publish()}catch(e){published=null;console.warn(e);toast('Student panels were not updated. '+why(e))}
      }finally{running=null;if(changed)window.syncData();status()}
    })();
    return running;
  }
  const later=()=>{if(!ready||!navigator.onLine)return status();sync().catch(e=>{console.warn(e);if(navigator.onLine)toast(why(e));status()})};

  /* ---------- sign-in screens ---------- */
  const MSG={'auth/invalid-credential':'Wrong email or password.','auth/invalid-email':'Enter a valid email address.','auth/email-already-in-use':'That email already has an account. Sign in instead.','auth/weak-password':'Password must be at least 6 characters.','auth/popup-closed-by-user':'Sign-in was cancelled.','auth/popup-blocked':'Your browser blocked the sign-in window. Allow pop-ups and try again.','auth/account-exists-with-different-credential':'This email already uses another sign-in method. Use that one.','auth/operation-not-allowed':'This sign-in method is not turned on yet in Firebase.','auth/invalid-phone-number':'Enter a valid mobile number, e.g. 0917 123 4567.','auth/invalid-verification-code':'Wrong code. Please try again.','auth/too-many-requests':'Too many attempts. Please wait and try again.','auth/network-request-failed':'No internet connection.',
    'auth/unauthorized-domain':'This website is not allowed yet. In Firebase, open Authentication > Settings > Authorized domains and add '+location.hostname+'.'};
  const say=(m,good)=>{const e=q('#msg');if(e){e.textContent=m;e.className=good?'good':'bad'}Sound.play(good?'ok':'error')};
  const fail=e=>say(MSG[e.code]||'Sign-in failed. Please try again. ('+code(e)+')');
  /* keeps the account signed in, so "Try again" works without typing the password */
  function problem(e){console.warn(e);
    card(`<h2>Cannot connect</h2><p class="mut">${esc(why(e))}</p><p class="mut"><small>Error: ${esc(code(e))}</small></p><button class="btn primary wide" id="retry">Try again</button><button class="link" id="back">Sign out</button>`);
    q('#retry').onclick=()=>location.reload();
    q('#back').onclick=async()=>{await A.signOut(auth);location.reload()};
  }
  const back='<button class="link" id="back">Back to sign in</button>';

  function login(msg){
    card(`<h2>Sign in</h2><p class="mut">For teachers, administrators and students</p>
     <form id="f"><label>Email<input id="em" type="email" placeholder="name@example.com" autocomplete="username" required></label><label>Password<span class="pwbox"><input id="pw" type="password" placeholder="Your password" autocomplete="current-password" required><button type="button" class="link" id="eye" aria-pressed="false">Show</button></span></label><button class="btn primary wide">Sign in</button></form>
     <div class="links"><button class="link" id="forgot">Forgot password?</button></div>
     <button class="btn wide" id="create">New student? Sign up</button>
     <div id="quick" class="quick-login"></div>
     <div class="or"><span>or continue with</span></div>
     <div class="social"><button class="btn" id="g">Continue with Google (Gmail)</button><button class="btn fb" id="fb">Continue with Facebook</button><button class="btn" id="ph">Continue with phone number</button></div>
     <p id="msg" role="alert" class="bad"></p>`);
    q('#msg').textContent=msg||(navigator.onLine?'':'You need internet the first time you sign in.');
    q('#eye').onclick=()=>{const p=q('#pw'),on=p.type==='password';p.type=on?'text':'password';q('#eye').textContent=on?'Hide':'Show';q('#eye').setAttribute('aria-pressed',on)};
    q('#f').onsubmit=e=>{e.preventDefault();A.signInWithEmailAndPassword(auth,q('#em').value,q('#pw').value).catch(fail)};
    q('#g').onclick=()=>A.signInWithPopup(auth,new A.GoogleAuthProvider).catch(fail);
    q('#fb').onclick=()=>{const p=new A.FacebookAuthProvider;p.addScope('email');A.signInWithPopup(auth,p).catch(fail)};
    let list=[];try{list=JSON.parse(localStorage.getItem('accounts'))||[]}catch(e){}
    for(const a of list){const b=document.createElement('button');b.type='button';b.className='btn wide';b.textContent='Continue as '+a.e;
      b.onclick=()=>{if(a.g){const p=new A.GoogleAuthProvider;p.setCustomParameters({login_hint:a.e});A.signInWithPopup(auth,p).catch(fail)}else{q('#em').value=a.e;q('#pw').focus()}};q('#quick').append(b)}
    if(list.length){const x=document.createElement('button');x.type='button';x.className='link';x.textContent='Forget saved accounts';x.onclick=()=>{localStorage.removeItem('accounts');q('#quick').textContent=''};q('#quick').append(x)}
    q('#forgot').onclick=forgot;q('#create').onclick=create;q('#ph').onclick=phone;
  }
  function forgot(){
    card(`<h2>Forgot password</h2><p class="mut">We will email you a link to set a new password.</p><form id="f"><input id="em" type="email" placeholder="Email" aria-label="Email" required><button class="btn primary wide">Send reset link</button></form>${back}<p id="msg" role="alert"></p>`);
    q('#back').onclick=()=>login();
    const done=()=>say('If that email has an account, a reset link is on its way. Check your spam folder too.',true);
    q('#f').onsubmit=e=>{e.preventDefault();A.sendPasswordResetEmail(auth,q('#em').value).then(done).catch(x=>x.code==='auth/user-not-found'?done():fail(x))};
  }
  function create(){
    card(`<h2>Sign up</h2><p class="mut">No email link needed. After this, you send an enrollment request.</p><form id="f"><input id="em" type="email" placeholder="Email" aria-label="Email" required><input id="pw" type="password" placeholder="Password (6 or more characters)" aria-label="Password" minlength="6" autocomplete="new-password" required><input id="pw2" type="password" placeholder="Confirm password" aria-label="Confirm password" autocomplete="new-password" required><button class="btn primary wide">Create account</button></form>${back}<p id="msg" role="alert"></p>`);
    q('#back').onclick=()=>login();
    q('#f').onsubmit=e=>{e.preventDefault();if(q('#pw').value!==q('#pw2').value)return say('Passwords do not match');A.createUserWithEmailAndPassword(auth,q('#em').value,q('#pw').value).catch(fail)};
  }
  let captcha;
  function phone(){
    card(`<h2>Sign in with phone</h2><p class="mut">We will text you a 6-digit code.</p><form id="f"><input id="num" type="tel" placeholder="0917 123 4567" aria-label="Mobile number" required><button class="btn primary wide">Send code</button></form><div id="cap"></div>${back}<p id="msg" role="alert"></p>`);
    if(captcha){try{captcha.clear()}catch(e){}}
    captcha=new A.RecaptchaVerifier(auth,'cap',{size:'invisible'});
    q('#back').onclick=()=>login();
    q('#f').onsubmit=async e=>{e.preventDefault();const n=phoneKey(q('#num').value);if(!n)return say(MSG['auth/invalid-phone-number']);
      try{const c=await A.signInWithPhoneNumber(auth,n,captcha);
        q('#f').innerHTML='<input id="code" inputmode="numeric" maxlength="6" placeholder="6-digit code" aria-label="Code" autocomplete="one-time-code" required><button class="btn primary wide">Verify</button>';
        say('Code sent to '+n,true);
        q('#f').onsubmit=ev=>{ev.preventDefault();c.confirm(q('#code').value).catch(fail)};
      }catch(x){fail(x)}};
  }
  function verify(user){
    card(`<h2>Verify your email</h2><p class="mut">Open the link we send to <b>${esc(user.email)}</b>, then tap Continue.</p><button class="btn primary wide" id="go">Continue</button><button class="btn wide" id="again">Send the link again</button><button class="link" id="back">Use another account</button><p id="msg" role="alert"></p>`);
    const send=()=>A.sendEmailVerification(user).then(()=>say('Verification email sent.',true)).catch(fail);
    q('#again').onclick=send;q('#back').onclick=()=>A.signOut(auth);
    q('#go').onclick=async()=>{await user.reload();if(!user.emailVerified)return say('Not verified yet. Check your inbox and spam folder.');await user.getIdToken(true);student(user)};
    send();
  }

  /* ---------- enrollment: teacher approves, unapproved requests expire in 3 days ---------- */
  const DAYS3=3*864e5,old=d=>d.at&&Date.now()-d.at.toMillis()>DAYS3;
  async function enroll(user){
    try{
      const ref=D.doc(db,'enroll',user.uid),s=await D.getDoc(ref),d=s.data();
      if(d&&d.approved){user.approved=true;return student(user)}
      if(d&&old(d)){await D.deleteDoc(ref);await user.delete();return login('Your request expired after 3 days, so the account was removed. Create it again.')}
      card(d?'<h2>Waiting for your teacher</h2><p class="mut">Your request is on the teacher list. It is removed if not approved within 3 days.</p><button class="btn primary wide" id="go">Check again</button><button class="btn wide" id="back">Sign out</button>'
       :'<h2>Enroll</h2><form id="f"><input id="nm" placeholder="Full name" maxlength="80" required><input id="cl" placeholder="Grade and section, e.g. Grade 8 - Rizal" maxlength="60" required><button class="btn primary wide">Send to teacher</button></form><button class="btn wide" id="back">Sign out</button><p id="msg" class="bad"></p>');
      q('#back').onclick=outStudent;
      if(d)q('#go').onclick=()=>enroll(user);
      else q('#f').onsubmit=e=>{e.preventDefault();D.setDoc(ref,{name:q('#nm').value.trim(),cls:q('#cl').value.trim(),email:user.email.toLowerCase(),approved:false,at:D.serverTimestamp()}).then(async()=>{try{const c=(await import('./firebase-config.js')).default;if(c.notifyUrl)fetch(c.notifyUrl,{method:'POST',mode:'no-cors',keepalive:true,body:await user.getIdToken()}).catch(()=>{})}catch(e){}enroll(user)}).catch(fail)};
    }catch(e){problem(e)}
  }

  /* ---------- after sign-in ---------- */
  const outStudent=async()=>{stop&&stop();await A.signOut(auth);location.reload()};
  function student(user){
    /* never show a student a device that still holds unsent teacher records */
    if(pending().length)return A.signOut(auth).then(()=>login('This device has unsynced teacher records. A teacher must sign in first.'));
    wipe();
    const key=user.phoneNumber||(user.email||'').toLowerCase();
    if(!user.phoneNumber&&!user.emailVerified){if(!user.email)return A.signOut(auth).then(()=>login('That account shared no email. Use Google, email or phone.'));if(!user.approved)return enroll(user)}
    stop&&stop();let shown=false;
    window.readApi={mark:ids=>{const v=ids.join(','),k='read_'+user.uid;if(!ids.length||!window.ME||localStorage.getItem(k)===v)return;
      D.setDoc(D.doc(db,'reads',user.uid),{who:key,name:String(window.ME.name),cls:String(window.ME.class||''),read:ids,at:D.serverTimestamp()}).then(()=>localStorage.setItem(k,v)).catch(e=>console.warn(e))}};
    stop=D.onSnapshot(D.doc(db,'portal',key),s=>{
      if(!s.exists()){if(!user.phoneNumber&&!user.approved){enroll(user);return}card(`<h2>Not enrolled yet</h2><p class="mut">Ask your teacher to add <b>${esc(key)}</b> to your student profile.</p><button class="btn wide" id="back">Sign out</button>`);q('#back').onclick=outStudent;return}
      const again=shown;shown=true;hide();showStudent(JSON.parse(s.data().v),outStudent);if(again)toast('Your school records were updated.');
    },e=>{if(!shown)problem(e)});
  }
  const enter=()=>{ready=true;hide();status();window.dispatchEvent(new Event('cloud-ready'));
    stop=D.onSnapshot(D.collection(db,'app'),s=>{
      if(s.docChanges().some(c=>!c.doc.metadata.hasPendingWrites&&isNew(c.doc)))later()},()=>status())};
  const isNew=d=>{
    if(d.id.startsWith('records_'))return !same(byMonth(parse(get('base_records')))[d.id.slice(8)]||{},parse(d.data().v));
    if(d.id==='records')return true;
    return KEYS.includes(d.id)&&(get('base_'+d.id)===null||!same(parse(get('base_'+d.id)),parse(d.data().v)));
  };
  window.orgApi={get:async()=>{const s=await D.getDoc(D.doc(db,'public','org'));return s.exists()?JSON.parse(s.data().v):null},
    put:l=>D.setDoc(D.doc(db,'public','org'),{v:JSON.stringify(l)})};
  window.readApi={list:async()=>(await D.getDocs(D.collection(db,'reads'))).docs.map(d=>d.data())};
  window.enrollApi={
    watch:(cb,err)=>D.onSnapshot(D.collection(db,'enroll'),s=>cb(s.docs.map(x=>({uid:x.id,...x.data()})).filter(d=>!d.approved&&!old(d))),err),
    async list(){const out=[];for(const x of (await D.getDocs(D.collection(db,'enroll'))).docs){const d=x.data();if(d.approved)continue;if(old(d))await D.deleteDoc(x.ref);else out.push({uid:x.id,...d})}return out},
    approve:uid=>D.updateDoc(D.doc(db,'enroll',uid),{approved:true}),
    reject:uid=>D.deleteDoc(D.doc(db,'enroll',uid))};
  window.cloudToken=()=>auth.currentUser?auth.currentUser.getIdToken():null;

  async function adminStart(user){
    window.onSave=k=>{if(!KEYS.includes(k))return;status();clearTimeout(timer);timer=setTimeout(later,600)};
    addEventListener('online',later);addEventListener('offline',status);
    addEventListener('visibilitychange',()=>{if(!document.hidden)later()});
    setInterval(()=>{if(pending().length)later()},30000);
    window.cloudLogout=async()=>{
      if(navigator.onLine)await Promise.race([sync().catch(()=>{}),new Promise(r=>setTimeout(r,5000))]);
      const left=pending().length;
      if(left&&!confirm('Some changes are not synced yet. They stay on this device until you sign in again. Log out?'))return;
      ready=false;stop&&stop();if(!left)wipe();await A.signOut(auth);location.reload()};
    /* this account was already verified on this device: open right away, even with no internet */
    if(get('cloudUid')===user.uid){enter();return later()}
    await sync();put('cloudUid',user.uid);
    KEYS.forEach(k=>{if(get(k)!==null&&get('base_'+k)===null)put('base_'+k,get(k))});
    enter();later();
  }

  A.setPersistence(auth,A.indexedDBLocalPersistence).catch(()=>A.setPersistence(auth,A.browserLocalPersistence)).catch(e=>console.warn(e));
  A.onAuthStateChanged(auth,async user=>{
    if(user&&user.email){let list=[];try{list=JSON.parse(localStorage.getItem('accounts'))||[]}catch(e){}
      const google=user.providerData.some(p=>p.providerId==='google.com');
      localStorage.setItem('accounts',JSON.stringify([{e:user.email,g:google},...list.filter(a=>a.e!==user.email)].slice(0,3)))}
    if(ready)return;
    if(!user){stop&&stop();if(!pending().length)wipe();return login()}
    try{
      if(get('cloudUid')===user.uid)return await adminStart(user);
      const admin=await D.getDoc(D.doc(db,'admins',user.uid));
      if(admin.exists())await adminStart(user);else student(user);
    }catch(e){problem(e)}
  });
}
start().catch(e=>{console.warn(e);card(`<h2>Cannot connect</h2><p class="mut">Firebase did not load. Check your internet, then try again.</p><p class="mut"><small>Error: ${esc(code(e))}</small></p><button class="btn primary wide" id="retry">Try again</button>`);q('#retry').onclick=()=>location.reload()});
