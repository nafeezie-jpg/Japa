// Games by Nafeezie: receives the daily notification and opens the right page when it is tapped.
// One push arrives a day per device (Supabase daily-push). The Lantern page saves a note in Cache Storage;
// when it says lantern:true, this worker shows Jamila's line for today instead of (or beside) the Landing nudge.
try{ importScripts('/lantern/nudges.js'); }catch(e){}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

function hijri(d){
  try{
    const p = {};
    new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {day:'numeric', month:'numeric', year:'numeric'})
      .formatToParts(d).forEach(x => p[x.type] = x.value);
    return {d: parseInt(p.day), m: parseInt(p.month)};
  }catch(e){ return null; }
}
// Jamila's line for today: before Ramadan the lines run in order, so the last one lands on the night before Ramadan.
function lanternLine(){
  const N = self.LANTERN_NUDGES; if(!N) return null;
  const now = new Date(); now.setHours(12,0,0,0);
  const h = hijri(now); if(!h) return null;
  if(h.m === 9) return N.ramadan[Math.min(h.d,30)-1];
  if(h.m === 10 && h.d <= 3) return N.eid[h.d-1];
  if(h.m === 7 || h.m === 8){
    const d = new Date(now); let k = 0;
    while(k < 70){ d.setDate(d.getDate()+1); k++; const x = hijri(d); if(x && x.m === 9) break; }
    return N.before[Math.max(0, N.before.length - k)];
  }
  return null;   // the lantern rests
}
/* the red number on the home-screen icon: one more for each nudge not yet opened */
async function bumpBadge(){
  try{
    const c = await caches.open('nyhl-prefs'), r = await c.match('/__badge');
    const n = (r ? (await r.json()).n || 0 : 0) + 1;
    await c.put('/__badge', new Response(JSON.stringify({n}), {headers:{'Content-Type':'application/json'}}));
    if(self.navigator && self.navigator.setAppBadge) await self.navigator.setAppBadge(n);
  }catch(e){}
}
async function prefs(){
  try{ const r = await (await caches.open('nyhl-prefs')).match('/__prefs/lantern'); return r ? await r.json() : {}; }catch(e){ return {}; }
}

self.addEventListener('push', e => {
  let d = {};
  try{ d = e.data ? e.data.json() : {}; }catch(err){ d = {body: e.data && e.data.text()}; }
  const landing = () => self.registration.showNotification(d.title || "Today's Landing is ready ✈️", {
    body: d.body || 'A new country and new surprises are waiting.',
    icon: '/icon-192.png', badge: '/icon-192.png', tag: 'todays-landing', renotify: true,
    data: {url: d.url || '/?source=push'}
  });
  e.waitUntil((async () => {
    await bumpBadge();
    const p = await prefs();
    if(!p.lantern) return landing();
    const line = lanternLine();
    const shows = [];
    if(line){
      shows.push(self.registration.showNotification('Jamila 🏮', {
        body: line, icon: '/lantern/jamila-192.png', badge: '/lantern/jamila-192.png', tag: 'lantern', renotify: true,
        data: {url: '/lantern/?source=push'}
      }));
    }
    if(p.landed) shows.push(landing());
    if(!shows.length){
      // season over and this device only signed up for the Lantern: say goodbye once and stop the daily pushes
      shows.push(self.registration.showNotification('Jamila 🏮', {
        body: 'The lantern rests now. Thank you for coming back every day. See you next Rajab, insha\'Allah.',
        icon: '/lantern/jamila-192.png', tag: 'lantern', data: {url: '/lantern/'}
      }));
      shows.push(self.registration.pushManager.getSubscription().then(s => s && s.unsubscribe()).catch(()=>{}));
    }
    return Promise.all(shows);
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/landed/';
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    for(const c of list){ if('focus' in c){ c.navigate(url); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
