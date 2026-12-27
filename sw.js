/* Selalu ambil versi terbaru; salinan dipakai hanya saat tanpa internet. */
const C='bosp-v3',F=['./','index.html','style.css','tema.css','xlsx.js','pdf.js','pdf.worker.js','exceljs.js','app.js','cerdas.js','honor.js','surat.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('admin.html'))return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const s=x.clone();caches.open(C).then(c=>c.put(r,s))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
