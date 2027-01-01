// Darmon service worker: ilova qobig'ini oflayn saqlaydi, tahlil so'rovlarini hech qachon keshlamaydi
const C='darmon-v6';
const SHELL=['/','/app.js','/manifest.webmanifest','/icons/logo.svg','/icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('/'):undefined))));
});

/* eslatma: server faqat soatni yuboradi, dori nomi shu qurilmaning xotirasidan olinadi */
const snap=()=>new Promise(r=>{const q=indexedDB.open('darmon',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onerror=()=>r(null);
  q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('sched');g.onsuccess=()=>r(g.result||null);g.onerror=()=>r(null)}});
self.addEventListener('push',e=>{e.waitUntil((async()=>{
  let m={};try{m=e.data.json()}catch(x){}
  const s=await snap(),T=s?.T||{time:'Dori vaqti',again:'Dori hali belgilanmagan',open:"Ro'yxatni ochish uchun bosing",test:'Eslatma ishlayapti',done:'Bu vaqtdagi dorilar belgilangan'};
  const o={icon:'/icons/icon-192.png',badge:'/icons/icon-192.png',data:{url:'/#jadval'}};
  if(m.test)return self.registration.showNotification('Darmon',{...o,body:T.test,tag:'test'});
  const all=(s?.rows||[]).filter(x=>x.t===m.t&&x.s<=m.d&&(!x.e||m.d<=x.e)),left=all.filter(x=>!(s.done?.[m.d]||[]).includes(x.k));
  const body=left.length?left.map(x=>x.x).join('\n'):all.length?T.done:T.open;
  await self.registration.showNotification((m.again?T.again:T.time)+': '+m.t,{...o,body,tag:'dori-'+m.d+'-'+m.t,renotify:true,requireInteraction:true});
})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async w=>{
  for(const c of w)if('focus' in c){await c.focus();c.postMessage('jadval');return}
  return clients.openWindow('/#jadval')}))});
