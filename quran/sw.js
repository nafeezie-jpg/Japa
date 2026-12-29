/* My Quran offline support: the page and the Quran text are kept on the phone, so lessons open without a connection.
   Recitation audio still streams. Bump VERSION when the page changes in a way that must reach phones at once. */
const VERSION='myquran-v1';
const CORE=['/quran/','/quran/index.html','/quran/manifest.json','/quran/themes.json','/quran/mushaf.js','/quran/tajweed.js','/quran/topics.js','/quran/data/mushaf/pages.json','/quran/data/mushaf/pages-tajweed.json','/quran/data/mushaf/p1.woff2','/quran/privacy/','/quran/icons/icon-192.png','/lantern/jamila-192.png','/quran/data/ends.json','/quran/data/lessons.json','/install.js'];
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

/* ---------- the daily reminder (only for readers who turned it on in the app) ----------
   The site's hourly sender (supabase daily-push) wakes this worker once a day; the words are chosen here.
   Rajab to 3 Shawwal: the Lantern's line, opening Jamila's tab. The rest of the year: a Quran line, opening Memorize. */
try{importScripts('/lantern/nudges.js','/quran/nudges.js')}catch(e){}
function hijri(d){const p={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d).forEach(x=>p[x.type]=parseInt(x.value));return{d:p.day,m:p.month}}
function lanternLine(now,h){const N=self.LANTERN_NUDGES;if(!N)return null;
  if(h.m===9)return N.ramadan[Math.min(h.d,30)-1];if(h.m===10&&h.d<=3)return N.eid[h.d-1];
  if(h.m===7||h.m===8){const d=new Date(now);let k=0;while(k<70){d.setDate(d.getDate()+1);k++;if(hijri(d).m===9)break}return N.before[Math.max(0,N.before.length-k)]}
  return null}
async function todaysNudge(){
  const now=new Date();now.setHours(12,0,0,0);const Q=self.QURAN_NUDGES||{lines:['Your next ayah is waiting.'],done:['You already read today. Well done.']};
  let h=null;try{h=hijri(now);const l=lanternLine(now,h);if(l)return{body:l,tab:'jamila'}}catch(e){}
  const day=Math.floor((now.getTime()-now.getTimezoneOffset()*6e4)/864e5),iso=new Date(now.getTime()-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  try{const r=await(await caches.open('quran-prefs')).match('/__quran/last');if(r&&(await r.text())===iso)return{body:Q.done[day%Q.done.length],tab:'quran'}}catch(e){}
  if(h&&h.m===10&&h.d===4&&Q.rest)return{body:Q.rest,tab:'quran'};
  return{body:Q.lines[day%Q.lines.length],tab:'quran'}}
self.addEventListener('push',e=>e.waitUntil(todaysNudge().catch(()=>({body:'Your next ayah is waiting.',tab:'quran'})).then(n=>
  self.registration.showNotification(n.tab==='jamila'?'Jamila 🏮':'Jamila',{body:n.body,icon:'/lantern/jamila-192.png',badge:'/quran/icons/badge-96.png',tag:'my-quran-daily',renotify:true,data:{tab:n.tab}}))));
self.addEventListener('notificationclick',e=>{e.notification.close();const tab=(e.notification.data||{}).tab||'quran';
  e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>{const c=l.find(x=>x.frameType==='top-level');if(c){c.postMessage({tab});return c.focus()}return self.clients.openWindow('/quran/?tab='+tab)}))});
