// Service worker de Bâtir ma sécurité financière : fonctionnement hors connexion
const V='mfp-v9';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./jeu.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.pathname.startsWith('/api/')||r.headers.has('range')||u.pathname.endsWith('.mp4'))return; // vidéos et assistant : toujours en ligne
  if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('.js')){
    // réseau d'abord (pour avoir les mises à jour), cache en secours
    e.respondWith(fetch(r).then(res=>{const c=res.clone();if(res.ok)caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  // images, polices : cache d'abord
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
