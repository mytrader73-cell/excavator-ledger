// 인터넷이 되면 새 화면을, 안 되면 저장해 둔 화면을 보여줌. 장부 기록은 여기서 다루지 않음
const C='excavator-2',F=['./','manifest.webmanifest','icon-192.png','icon-180.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('excavator-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const put=r=>{if(r.ok||r.type==='opaque'){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,x)))}return r};
  if(u.hostname==='fonts.gstatic.com'||u.hostname==='fonts.googleapis.com')return e.respondWith(caches.match(q).then(h=>h||fetch(q).then(put)));
  if(u.origin!==location.origin)return;
  const net=fetch(q).then(put),slow=new Promise((_,n)=>setTimeout(()=>n(new Error('slow')),3000));
  e.respondWith(Promise.race([net,slow]).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||(q.mode==='navigate'?caches.match('./'):null)||net)))});
