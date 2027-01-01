/* Listen: "My list", the surahs a reader likes to hear every day, in their own order, played one after another (Nafeezie, 1 Jan 2027: her bedtime list).
   st.pl={l:[surah numbers, the same one may come twice],again:0|1} is saved with everything else. The playing itself is in mushaf.js (plOn, plI, plNext).
   A list does not move the reading place: "Continue reading" stays where the reader left it. */
const plL=()=>{if(!st.pl||!Array.isArray(st.pl.l))st.pl={l:[],again:0};return st.pl.l};
let plEdit=false,plSig='';
const plUniq=()=>[...new Set(plL())],plLeft=()=>plUniq().filter(n=>!auSaved(tkey(n)));
function plSave(){const U=plUniq(),L=plLeft();if(!window.caches||!U.length)return'';
  if(!L.length)return'<p class="hint">✓ All saved. Your list plays without internet.</p>';
  const busy=auNow.k&&U.includes(+auNow.k.split(':')[1])&&auNow.k.split(':')[0]===recKey();
  return busy?`<p class="hint">Saving ${esc(M(+auNow.k.split(':')[1])[1])}… ${auPct(auNow.k)}%, ${U.length-L.length} of ${U.length} saved</p>`
    :`<button class="ghost" data-plsave style="width:100%">⬇ Save the list to listen without internet</button><p class="hint" id="plz">${U.length-L.length?`${U.length-L.length} of ${U.length} saved`:''}</p>`}
function plHtml(){const l=plL(),now=plOn&&(qPlaying||keep);
  return`<div class="plh"><h3>Listen</h3><button class="go" data-ok>Done</button></div>
   <button class="tcard plc" data-plcont><span><b>Play from ${esc(M(surahOn(page))[1])}</b><small>Where you stopped reading, page ${page}</small></span><em aria-hidden="true">▶</em></button>
   <div class="plh2"><h4>My list</h4>${l.length?`<button class="quiet" data-pledit>${plEdit?'Finish':'Edit'}</button>`:''}</div>
   ${l.length?`${plEdit?'':`<button class="go" data-plgo style="width:100%">${now?(qPlaying?'⏸ Pause':'▶ Go on'):'▶ Play my list'}</button>`}
   <ul class="list pll">${l.map((n,i)=>`<li class="s${now&&i===plI?' now':''}">${plEdit?`<span class="nm">${esc(M(n)[1])}</span><button class="mini-b" data-plup="${i}" aria-label="Move ${esc(M(n)[1])} up"${i?'':' disabled'}>↑</button><button class="mini-b" data-pldn="${i}" aria-label="Move ${esc(M(n)[1])} down"${i<l.length-1?'':' disabled'}>↓</button><button class="mini-b" data-plx="${i}" aria-label="Remove ${esc(M(n)[1])}">✕</button>`
      :`<button class="plr" data-pli="${i}" aria-label="Play ${esc(M(n)[1])} and go on from there"><span class="n">${now&&i===plI?'♪':i+1}</span><span class="nm">${esc(M(n)[1])}<small>${M(n)[4]} ayat${auSaved(tkey(n))?' · <b class="sv">saved</b>':''}</small></span><span class="qr" lang="ar">${esc(M(n)[3])}</span></button>`}</li>`).join('')}</ul>`
    :'<p class="hint" style="font-size:16px">Add the surahs you like to hear every day, in your own order. They play one after another, at bedtime for example.</p>'}
   <button class="${l.length?'ghost':'go'}" data-pladd style="width:100%">＋ Add a surah</button>
   ${l.length&&!plEdit?`<div class="ple"><span>When it ends</span><div class="seg"><button data-plend="0" aria-pressed="${!st.pl.again}">Stop</button><button data-plend="1" aria-pressed="${!!st.pl.again}">Start again</button></div></div><div id="pls">${plSave()}</div>`:''}`}
function plSize(){const z=$('#plz'),L=plLeft();if(!z||!navigator.onLine)return;const r=recKey(),had=z.textContent;
  Promise.all(L.map(n=>netAudio(r,n).then(d=>sizeOf(d.url)))).then(S=>{const y=$('#plz');if(y&&r===recKey()&&S.every(Boolean))y.textContent=(had?had+'. ':'')+`About ${auMB(S.reduce((a,b)=>a+b,0))} with ${reciter().name}. Use Wi-Fi if you can.`}).catch(()=>{})}
/* called on every ayah and every saved piece: the page is redrawn only when something on it has changed */
window.plDraw=f=>{const b=$('#plb');if(!b||b.dataset.pick)return;const g=[plOn,plI,qPlaying,keep].join();if(f||g!==plSig){plSig=g;b.innerHTML=plHtml();plSize();return}};
window.plAu=()=>{const s=$('#pls');if(s&&auNow.k)s.innerHTML=plSave();else if(s)plDraw(true)};
/* names that begin with what was typed come first: nas gives An-Naas before Yunus (Jonas) */
const first=(x,w)=>plain(x[1].replace(/^[A-Z][a-z]{1,2}-(?=.{3})/,'')).startsWith(w)||plain(x[1]).startsWith(w)?1:0;
function plPick(b){b.dataset.pick=1;b.style.minHeight='82vh';const R=q=>{const w=plain(q),n=/^\d+$/.test(w)?+w:0;return META.filter(x=>!w||x[0]===n||(!n&&[1,2,3].some(i=>plain(x[i]).includes(w)))).sort((x,y)=>w&&!n?first(y,w)-first(x,w):0).map(x=>{const c=plL().filter(n=>n===x[0]).length;return`<li class="s"><button class="plr" data-pla="${x[0]}"><span class="n">${x[0]}</span><span class="nm">${esc(x[1])}<small>${esc(x[2])}</small></span><span class="pla">${c?'✓'+(c>1?' '+c:''):'＋'}</span></button></li>`}).join('')||'<li class="hint">Nothing by that name.</li>'};
  b.innerHTML=`<div class="plh"><h3>Add to my list</h3><button class="go" data-plback>Finish</button></div><input class="find" type="search" placeholder="Find a surah" aria-label="Find a surah"><ul class="list pll">${R('')}</ul>`;
  const i=b.querySelector('.find');i.oninput=()=>{b.querySelector('ul').innerHTML=R(i.value)}}
window.listenSheet=()=>{plEdit=false;const sh=document.createElement('div');sh.className='sheet';sh.innerHTML='<div id="plb" role="dialog" aria-label="Listen"></div>';document.body.append(sh);const b=sh.firstChild;plDraw(true);
  const end=()=>{sh.remove();mini()};
  sh.onclick=e=>{const g=s=>e.target.closest(s),l=plL();if(e.target===sh||g('[data-ok]')){end();return}
    if(g('[data-plcont]')){end();openAt(page);if(qPlaying)hush();$('#qPlay').click();return}
    if(g('[data-pladd]')){plPick(b);b.scrollTop=0;return}
    if(g('[data-plback]')){delete b.dataset.pick;b.style.minHeight='';plDraw(true);b.scrollTop=0;return}
    let t=g('[data-pla]');if(t){const n=+t.dataset.pla;l.push(n);save();const c=l.filter(x=>x===n).length;t.querySelector('.pla').textContent='✓'+(c>1?' '+c:'');toast(`${M(n)[1]} is in your list.`);return}
    if(g('[data-pledit]')){plEdit=!plEdit;plDraw(true);return}
    if(g('[data-plgo]')){if(plOn&&qPlaying)hush(true);else if(plOn&&keep)quranResume();else plPlay(0);plDraw(true);return}
    t=g('[data-pli]');if(t){plPlay(+t.dataset.pli);plDraw(true);return}
    const swap=(i,j)=>{[l[i],l[j]]=[l[j],l[i]];if(plI===i)plI=j;else if(plI===j)plI=i;save();plDraw(true)};
    t=g('[data-plup]');if(t){const i=+t.dataset.plup;swap(i,i-1);return}
    t=g('[data-pldn]');if(t){const i=+t.dataset.pldn;swap(i,i+1);return}
    t=g('[data-plx]');if(t){const i=+t.dataset.plx;l.splice(i,1);if(i<=plI)plI--;if(!l.length)plEdit=false;save();plDraw(true);return}
    t=g('[data-plend]');if(t){st.pl.again=+t.dataset.plend;save();plDraw(true);return}
    if(g('[data-plsave]')){plLeft().forEach(n=>saveSurah(tkey(n)));$('#pls').innerHTML=plSave()}}};
