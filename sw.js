const C='pnhs50';
/* Firebase libraries are stored at install time so a logged-in admin can open the app with no internet */
const LIB=['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/10.12.0/firebase-'+n+'.js');
const F=['./','index.html','styles.css','ultra.css','app.js','sound.js','portal.js','pro.css','ai.js','excel.js','sync.js','manifest.json','cloud.js','firebase-config.js','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','logo-core.png','logo-gear.png','v2.js','faculty.js','chart.js','v2.css','gate.jpg','levels.js','levels.css','plus.js','plus.css','school.js','levelpick.js','lang.js','cert.js','clubs.js','register.js','v3.js','v3.css','v4.js','v4.css','v5.js','v6.js','v6.css','v7.js','v7.css','v8.js','v9.css'];
/* one missing file must not block installation */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled([...F,...LIB,'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js','https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'].map(f=>c.add(f)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 const lib=u.hostname==='cdn.jsdelivr.net'||u.hostname==='cdnjs.cloudflare.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'||(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'));
 if(u.origin!==location.origin&&!lib)return;
 const keep=x=>{if(x.ok||x.type==='opaque'){const copy=x.clone();caches.open(C).then(c=>c.put(r,copy))}return x};
 e.respondWith(lib?caches.match(r).then(m=>m||fetch(r).then(keep))
  :fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
