/* My Quran offline support: the page and the Quran text are kept on the phone, so lessons open without a connection.
   Recitation audio still streams. Bump VERSION when the page changes in a way that must reach phones at once. */
const VERSION='myquran-v1';
const CORE=['/quran/','/quran/index.html','/quran/manifest.json','/quran/themes.json','/quran/mushaf.js','/quran/data/mushaf/pages.json','/quran/data/mushaf/pages-tajweed.json','/quran/data/mushaf/p1.woff2','/quran/privacy/','/quran/icons/icon-192.png','/lantern/jamila-192.png','/quran/data/ends.json','/quran/data/halves.json','/quran/data/lessons.json','/install.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('myquran-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='GET'&&u.origin==='https://verses.quran.foundation'&&u.pathname.startsWith('/fonts/')){/* tajweed page fonts: kept on the phone once read, as Quran Foundation's terms allow */
    e.respondWith(caches.open('quran-fonts').then(c=>c.match(e.request.url).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&n.type==='cors')c.put(e.request.url,n.clone());return n}))));return}
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.startsWith('/quran/data/')){/* the Quran text never changes: cache first */
    e.respondWith(caches.open(VERSION).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));return}
  if(e.request.mode==='navigate'||u.pathname.startsWith('/quran/')||u.pathname==='/lantern/jamila-192.png'){/* the page: fresh when online, saved copy when offline */
    e.respondWith(fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return n}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('/quran/'):Response.error()))))}
});
