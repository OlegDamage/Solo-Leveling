const C='sys-v4',F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='sys-cfg').map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.url.includes('cfg-data'))return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
self.addEventListener('periodicsync',e=>{if(e.tag==='remind')e.waitUntil(remind())});
async function remind(){
 const c=await caches.open('sys-cfg'),req=new Request(new URL('cfg-data',self.registration.scope)),r=await c.match(req);if(!r)return;
 const cfg=await r.json(),n=new Date(),t=iso(n);if(!cfg.on||cfg.last===t||cfg.sent===t)return;
 const p=cfg.t.split(':');if(n.getHours()*60+n.getMinutes()<+p[0]*60+ +p[1])return;
 cfg.sent=t;await c.put(req,new Response(JSON.stringify(cfg)));
 await self.registration.showNotification('[SYSTEM]',{body:'Игрок, ежедневный квест не выполнен! / Player, daily quest is incomplete!',icon:'icon-192.png',tag:'quest'})}
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
