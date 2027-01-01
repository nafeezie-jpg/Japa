/* Recitations saved on the phone, one surah and one reciter at a time, only when the reader asks (31 Dec 2026).
   Quran Foundation's terms allow this: the reader starts it, the files stay in the app's private storage, the reciter and Quran Foundation are credited
   (the sheet and Settings, About), and they are deleted when the reader removes them. If Quran Foundation ever asks, or the API account closes, delete
   the 'quran-audio' cache for everyone from here. The ayah timings are ordinary API content: kept 7 days at most, renewed whenever there is a connection.
   Without fresh timings a saved surah still plays from beginning to end, only without following the ayat.
   A recording is fetched in 1 MB pieces, so a dropped connection goes on from the last piece, and is played as one file from the phone. */
const AC='quran-audio',PIECE=1048576,WEEK=6048e5,auBlobs=[],auSize={};
let AU={};try{AU=JSON.parse(localStorage.getItem('quran.audio'))||{}}catch(e){}
const auKeep=()=>{try{localStorage.setItem('quran.audio',JSON.stringify(AU))}catch(e){}};
const auPiece=(k,i)=>`/quran/saved/${k.replace(':','/')}/${i}`,auMB=b=>b?`${Math.max(.1,b/PIECE)<10?(Math.max(.1,b/PIECE)).toFixed(1).replace('.0',''):Math.round(b/PIECE)} MB`:'';
const auNow={k:null,stop:false,queue:[]};
const auSaved=k=>!!(AU[k]&&AU[k].done),auPct=k=>{const m=AU[k];return m&&m.size?Math.min(99,Math.floor((m.got||0)*PIECE/m.size*100)):0};
window.auHere=n=>auSaved(tkey(n));
async function sizeOf(url){if(auSize[url])return auSize[url];let n=0;
  try{const r=await fetch(url,{method:'HEAD'});if(r.ok)n=+r.headers.get('content-length')||0}catch(e){}
  if(!n){const c=new AbortController();try{const r=await fetch(url,{signal:c.signal});if(r.ok)n=+r.headers.get('content-length')||0}catch(e){}c.abort()}
  if(n)auSize[url]=n;return n}
const wait=ms=>new Promise(z=>setTimeout(z,ms));
async function wipe(k){const c=await caches.open(AC),b=`/quran/saved/${k.replace(':','/')}/`;await Promise.all((await c.keys()).filter(r=>new URL(r.url).pathname.startsWith(b)).map(r=>c.delete(r)))}
function forget(k){delete tdata[k];delete tfetch[k]}
/* the pieces, in order; the whole file at once if the phone or the server will not give pieces */
async function pull(k,m){const c=await caches.open(AC),N=Math.ceil(m.size/PIECE);let i=0,bad=false;m.got=0;
  for(let j=0;j<N;j++)if(await c.match(auPiece(k,j)))m.got++;auDraw();
  const one=async()=>{while(i<N&&!bad&&!auNow.stop){const j=i++;if(await c.match(auPiece(k,j)))continue;let ok=false;
    for(let t=0;t<4&&!ok&&!auNow.stop;t++){try{const a=j*PIECE,z=Math.min(m.size,a+PIECE)-1,r=await fetch(m.url,{headers:{Range:`bytes=${a}-${z}`}});if(r.status!==206)throw r.ok?'whole':0;
        const b=await r.blob();if(b.size!==z-a+1)throw 0;await c.put(auPiece(k,j),new Response(b));ok=true}catch(e){if(e==='whole'){bad='whole';return}await wait(700*(t+1))}}
    if(auNow.stop)return;if(!ok){bad=true;return}m.got++;auKeep();auDraw()}};
  await Promise.all([one(),one(),one()]);if(auNow.stop)return false;
  if(bad&&(bad==='whole'||!m.got)&&navigator.onLine){const r=await fetch(m.url);if(!r.ok)return false;await wipe(k);await c.put(auPiece(k,0),r);const b=await(await c.match(auPiece(k,0))).blob();if(b.size!==m.size)return false;m.parts=1;return true}
  if(bad)return false;m.parts=N;return true}
async function saveSurah(k){if(auNow.k){if(auNow.k!==k&&!auNow.queue.includes(k)){auNow.queue.push(k);auDraw()}return}
  const[rec,n]=k.split(':'),nm=M(+n)[1];auNow.k=k;auNow.stop=false;auNow.err='';auDraw();let good=false,why='';
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
    const d=await netAudio(rec,+n),size=await sizeOf(d.url);if(!size)throw 0;
    if(AU[k]&&(AU[k].url!==d.url||AU[k].size!==size))await wipe(k);
    const m=AU[k]={url:d.url,size,t:d.t,tAt:Date.now(),done:0};auKeep();
    if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();if(e.quota&&e.quota-e.usage<size*1.1){why='There is not enough space on this phone.';throw 0}}
    /* the Bismillah that comes before a surah is a small file of its own */
    const bk=rec+':b',c=await caches.open(AC);if(!await c.match(auPiece(bk,0)))for(const u of RECITERS[rec].src('001001')){try{const r=await fetch(u);if(r.ok){await c.put(auPiece(bk,0),r);await bismOf(rec);break}}catch(e){}}
    good=!auNow.stop&&await pull(k,m);if(good){m.done=1;forget(k)}auKeep()}catch(e){}
  const stopped=auNow.stop;auNow.k=null;
  if(good){const b=$('#auS');if(!b||tkey(+b.dataset.n)!==k)toast(`${nm} is saved. You can listen without internet.`);if(window.auRows)auRows()}else if(!stopped){auNow.queue=[];toast(why||`${nm} is not saved yet. You can go on from there when the connection is better.`)}
  auDraw();const q=auNow.queue.shift();if(q)saveSurah(q)}
async function dropSurah(k){if(auNow.k===k)auNow.stop=true;auNow.queue=auNow.queue.filter(x=>x!==k);delete AU[k];auKeep();
  const i=auBlobs.findIndex(b=>b.k===k);if(i>=0&&!P.some(x=>x.src===auBlobs[i].url))URL.revokeObjectURL(auBlobs.splice(i,1)[0].url);
  forget(k);await wipe(k).catch(()=>{});if(window.auRows)auRows();auDraw()}
/* the reciter's own Bismillah from the phone */
const auBism={};
async function bismOf(rec){try{const r=await(await caches.open(AC)).match(auPiece(rec+':b',0));if(r)auBism[rec]=URL.createObjectURL(new Blob([await r.blob()],{type:'audio/mpeg'}))}catch(e){}}
/* what the player asks for: the saved recording if there is one, otherwise null */
window.savedAudio=(k,n)=>{const m=AU[k];if(!m||!m.done)return null;if(tfetch[k])return tfetch[k];const rec=k.split(':')[0];
  return tfetch[k]=(async()=>{const c=await caches.open(AC),L=[];for(let i=0;i<m.parts;i++){const r=await c.match(auPiece(k,i));if(!r){m.done=0;auKeep();return netAudio(rec,n)}L.push(await r.blob())}
    if(!m.t||Date.now()-m.tAt>WEEK){m.t=null;try{const d=await Promise.race([netAudio(rec,n),wait(4000).then(()=>{throw 0})]);if(d.url!==m.url)return d;m.t=d.t;m.tAt=Date.now()}catch(e){}auKeep()}
    const url=URL.createObjectURL(new Blob(L,{type:'audio/mpeg'}));auBlobs.push({k,url});
    while(auBlobs.length>4){const i=auBlobs.findIndex(b=>!P.some(x=>x.src===b.url));if(i<0)break;const b=auBlobs.splice(i,1)[0];URL.revokeObjectURL(b.url);if(tdata[b.k]&&tdata[b.k].url===b.url)forget(b.k)}
    return m.t?{url,t:m.t}:{url,t:{},whole:true}})().then(d=>{audioWhy='';return tdata[k]=d}).catch(e=>{delete tfetch[k];throw e})};
/* renew the timings before they are a week old */
async function auRenew(){if(!navigator.onLine)return;for(const k in AU){const m=AU[k];if(!m.done||m.t&&Date.now()-m.tAt<WEEK/2)continue;const[r,n]=k.split(':');try{const d=await netAudio(r,+n);if(d.url===m.url&&AU[k]){m.t=d.t;m.tAt=Date.now();auKeep()}}catch(e){return}}}

/* ---------- what the reader sees ---------- */
const auLine=k=>{const[r,n]=k.split(':');return`${esc(M(+n)[1])}<small>${esc(RECITERS[r].name)}${AU[k]&&AU[k].size?' · '+auMB(AU[k].size):''}</small>`};
/* in the Recitation sheet: this surah, with the chosen reciter */
function auBox(n){const k=tkey(n),nm=esc(M(n)[1]),m=AU[k];
  if(auSaved(k))return`<div class="aub"><span>✓ ${nm} is saved<small>Listen without internet · ${auMB(m.size)}</small></span><button class="mini-b" data-aud="${k}">Remove</button></div>`;
  if(auNow.k===k)return`<div class="aub"><span>Saving ${nm}… ${auPct(k)}%<small>You can close this and keep reading</small></span><button class="mini-b" data-aux>Stop</button></div>`;
  if(auNow.queue.includes(k))return`<div class="aub"><span>${nm} is next<small>It will be saved after ${esc(M(+auNow.k.split(':')[1])[1])}</small></span></div>`;
  return`<button class="ghost" data-aus="${k}" style="width:100%">⬇ ${m&&m.got?`Go on saving ${nm} (${auPct(k)}%)`:`Save ${nm} to listen without internet`}</button><p class="hint" data-auz style="margin-top:8px">${m&&m.size?auMB(m.size):''}</p>`}
function auList(){const K=Object.keys(AU).filter(k=>AU[k].done||AU[k].got||auNow.k===k).sort((a,b)=>a.split(':')[1]-b.split(':')[1]);
  return K.length?`<ul class="list">${K.map(k=>`<li class="s"><span class="nm">${auLine(k)}</span>${auSaved(k)?'':auNow.k===k?`<small>${auPct(k)}%</small>`:`<button class="mini-b" data-aus="${k}">Go on</button>`}<button class="mini-b" data-aud="${k}">Remove</button></li>`).join('')}</ul>`:''}
function auDraw(){const b=$('#auS');if(b){const n=+b.dataset.n,k=tkey(n);b.innerHTML=auBox(n);const z=b.querySelector('[data-auz]');
    if(z&&!z.textContent)netAudio(recKey(),n).then(d=>sizeOf(d.url)).then(s=>{const y=$('#auS [data-auz]');if(y&&tkey(n)===k&&s)y.textContent=`${auMB(s)}, recited by ${reciter().name}${s>3e7?'. Use Wi-Fi if you can.':''}`}).catch(()=>{const y=$('#auS [data-auz]');if(y)y.textContent='You need internet to save it.'})}
  const l=$('#auL');if(l)l.innerHTML=auList();if(window.plAu)plAu()}
document.addEventListener('click',e=>{const t=e.target,s=t.closest('[data-aus]'),d=t.closest('[data-aud]');
  if(s)saveSurah(s.dataset.aus);else if(d)dropSurah(d.dataset.aud);else if(t.closest('[data-aux]')){auNow.stop=true;t.disabled=true}else if(t.closest('[data-rec]'))setTimeout(auDraw,0)});
[...new Set(Object.keys(AU).map(k=>k.split(':')[0]))].forEach(r=>{if(RECITERS[r])bismOf(r)});setTimeout(auRenew,8000);
