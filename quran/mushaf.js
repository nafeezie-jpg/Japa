/* The Quran tab: the 604 pages of the Madinah mushaf, line for line as printed.
   data/mushaf/pages.json: per page, its lines. A number above 0 is a surah heading, 0 is the basmala, and a list is a line of [surah, ayah, "word|word"].
   Every word is one glyph group in that page's own font. Two editions, each with its own page and line breaks:
   - tajweed (default): pages-tajweed.json with the QCF V4 colour fonts, loaded from Quran Foundation's documented address. Allowed with an active Developer Console
     account and a credit in the app; the files may not be offered separately, so they are not kept in this repository.
   - plain: pages.json with the King Fahd Complex QCF V1 fonts in data/mushaf/pN.woff2 (free to use and share, never to be changed or sold). Used when tajweed is off,
     or when the colour fonts cannot be reached. */
const JUZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
/* where each quarter of a hizb begins: 8 to a juz, 240 in all (quran-meta, checked against the ۞ marks in our own text; 15:49 follows the text) */
const QTR='1:1 2:26 2:44 2:60 2:75 2:92 2:106 2:124 2:142 2:158 2:177 2:189 2:203 2:219 2:233 2:243 2:253 2:263 2:272 2:283 3:15 3:33 3:52 3:75 3:93 3:113 3:133 3:153 3:171 3:186 4:1 4:12 4:24 4:36 4:58 4:74 4:88 4:100 4:114 4:135 4:148 4:163 5:1 5:12 5:27 5:41 5:51 5:67 5:82 5:97 5:109 6:13 6:36 6:59 6:74 6:95 6:111 6:127 6:141 6:151 7:1 7:31 7:47 7:65 7:88 7:117 7:142 7:156 7:171 7:189 8:1 8:22 8:41 8:61 9:1 9:19 9:34 9:46 9:60 9:75 9:93 9:111 9:122 10:11 10:26 10:53 10:71 10:90 11:6 11:24 11:41 11:61 11:84 11:108 12:7 12:30 12:53 12:77 12:101 13:5 13:19 13:35 14:10 14:28 15:1 15:49 16:1 16:30 16:51 16:75 16:90 16:111 17:1 17:23 17:50 17:70 17:99 18:17 18:32 18:51 18:75 18:99 19:22 19:59 20:1 20:55 20:83 20:111 21:1 21:29 21:51 21:83 22:1 22:19 22:38 22:60 23:1 23:36 23:75 24:1 24:21 24:35 24:53 25:1 25:21 25:53 26:1 26:52 26:111 26:181 27:1 27:27 27:56 27:82 28:12 28:29 28:51 28:76 29:1 29:26 29:46 30:1 30:31 30:54 31:22 32:11 33:1 33:18 33:31 33:51 33:60 34:10 34:24 34:46 35:15 35:41 36:28 36:60 37:22 37:83 37:145 38:21 38:52 39:8 39:32 39:53 40:1 40:21 40:41 40:66 41:9 41:25 41:47 42:13 42:27 42:51 43:24 43:57 44:17 45:12 46:1 46:21 47:10 47:33 48:18 49:1 49:14 50:27 51:31 52:24 53:26 54:9 55:1 56:1 56:75 57:16 58:1 58:14 59:11 60:7 62:1 63:4 65:1 66:1 67:1 68:1 69:1 70:19 72:1 73:20 75:1 76:19 78:1 80:1 82:1 84:1 87:1 90:1 94:1 100:9'.split(' ');
const juzOf=p=>JUZ.filter(x=>x<=p).length;
const OFTEN=[[67,1,'Al-Mulk'],[36,1,'Ya-Sin'],[18,1,'Al-Kahf'],[2,255,'Ayat al-Kursi'],[55,1,'Ar-Rahman'],[56,1,"Al-Waqi'ah"],[32,1,'As-Sajdah']];
let PAGES=null,PG={},page=Math.min(604,Math.max(1,st.page||1)),sel=null,qPlaying=false;
const qp=$('#qpages');
let colour=tjOn();const ED={};
const edition=c=>ED[c]=ED[c]||fetch('/quran/data/mushaf/pages'+(c?'-tajweed':'')+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const g={};j.forEach((L,i)=>L.forEach(l=>Array.isArray(l)&&l.forEach(([s,a])=>{g[s+':'+a]=g[s+':'+a]||i+1})));return{j,g}}).catch(e=>{delete ED[c];throw e});
const pagesP=edition(colour).catch(()=>{colour=!colour;return edition(colour)}).then(e=>{PAGES=e.j;PG=e.g});
/* change edition and stay on the same ayah */
async function setColour(c){if(c===colour||!PAGES)return;let e;try{e=await edition(c)}catch(x){return}const at=sel||ayatOn(page)[0].join(':');colour=c;PAGES=e.j;PG=e.g;page=PG[at];st.page=page;save();if(reading)place();redrawPages(true)}
window.tajweedChanged=()=>setColour(tjOn());
let toldOff=false;function noColour(){if(!toldOff){toldOff=true;toast('Tajweed colours need a good connection. Showing the plain mushaf.')}return setColour(false)}
addEventListener('online',()=>{if(tjOn()&&!colour&&!L)setColour(true)});
const ayatOn=p=>{const o=[],k=new Set();PAGES[p-1].forEach(l=>Array.isArray(l)&&l.forEach(([s,a])=>{if(!k.has(s+':'+a)){k.add(s+':'+a);o.push([s,a])}}));return o};
/* the surah named at the top of a page: the one its first ayah belongs to */
const surahOn=p=>ayatOn(p)[0][0];

/* ---------- page fonts, loaded as pages come near ---------- */
const FF={};
const FOX=/Firefox/.test(navigator.userAgent);/* Firefox reads the colours from a different font format */
const fam=p=>(colour?'mt':'mu')+p;
function font(p){const k=fam(p);if(!FF[k]){const f=new FontFace(k,`url(${colour?'https://verses.quran.foundation/fonts/quran/hafs/v4/'+(FOX?'ot-svg/light':'colrv1')+'/woff2':'/quran/data/mushaf'}/p${p}.woff2)`);FF[k]={f,p:f.load().then(()=>{document.fonts.add(f)}).catch(e=>{delete FF[k];throw e})}}return FF[k].p}
/* with the plain mushaf saved on the phone, a coloured page gets six seconds to arrive, then the saved one is shown */
const soon=x=>colour&&isKept()?Promise.race([x,new Promise((_,no)=>setTimeout(()=>no(0),6000))]):x;
function dropFonts(){if(L)return;/* a lesson may be using its own pages */for(const k in FF){const n=+k.slice(2);if(n!==1&&Math.abs(n-page)>6){try{document.fonts.delete(FF[k].f)}catch(e){}delete FF[k]}}}

/* ---------- drawing ---------- */
const themeAt=(s,a)=>themesOf(s).find(g=>a>=g[0]&&a<=g[1]);
const hasRefl=(s,g)=>(st.reflections||[]).some(r=>r.s===s&&(r.b||r.a)>=g[0]&&r.a<=g[1]);
function lineHtml(l,p){
  if(l===0)return`<div class="ml mb" style="font-family:${fam(1)}">${PAGES[0].flat().find(x=>x[0]===1&&x[1]===1)[2].split('|').map(w=>`<i>${w.split(' ')[0]}</i>`).join('')}</div>`;
  if(!Array.isArray(l))return`<div class="ms"><span class="qr">سُورَةُ ${esc(M(l)[3])}</span></div>`;
  let hearts='';
  const w=l.map(([s,a,t])=>{const g=themeAt(s,a);if(g&&g[1]===a&&lastLine(p,s,a)===l)hearts=`<button class="mh" data-heart="${s}:${a}" aria-label="Reflect on ${esc(M(s)[1])} ${g[0]} to ${g[1]}">${hasRefl(s,g)?'♥':'♡'}</button>`;return t.split('|').map(x=>`<i data-k="${s}:${a}">${x}</i>`).join('')}).join('');
  return`<div class="ml">${w}${hearts}</div>`}
const lastLine=(p,s,a)=>PAGES[p-1].filter(l=>Array.isArray(l)&&l.some(x=>x[0]===s&&x[1]===a)).pop();
async function fill(p){const el=qp.children[p-1],v=`${!!st.tr} ${colour}`;if(!el||el.dataset.v===v)return;const c=colour;el.dataset.v=v;
  const top=`<div class="mt"><span class="qr">${esc(M(surahOn(p))[3])}</span><span class="qr">الجزء ${arNum(juzOf(p))}</span></div>`,num=`<div class="mn">${arNum(p)}</div>`;
  try{
    if(st.tr){const A=ayatOn(p),D={};for(const[s]of A)if(!D[s]){D[s]=await surah(s);await tjWait(s)}if(el.dataset.v!==v)return;
      el.innerHTML=top+A.map(([s,a])=>`${a===1?`<div class="ms"><span class="qr">سُورَةُ ${esc(M(s)[3])}</span></div>`:''}<div class="mv" data-k="${s}:${a}"><div class="ayah qr">${arOf(s,a,D[s][a-1][0])} <span class="an">﴿${arNum(a)}﴾</span></div><p>${esc(D[s][a-1][1])}</p></div>`).join('')+num}
    else{await Promise.all([soon(font(p)),soon(font(1)),themesP]);if(el.dataset.v!==v)return;
      /* the glyph codes mean nothing in any other font, so a page is never drawn without its own */
      if(![...document.fonts].some(f=>f.family.replace(/"/g,'')===fam(p)&&f.status==='loaded'))throw 0;
      el.innerHTML=top+`<div class="mls${PAGES[p-1].length<15?' few':''}" style="font-family:${fam(p)}">${PAGES[p-1].map(l=>lineHtml(l,p)).join('')}</div>`+num;fit(el)}
    paint()
  }catch(e){if(c&&!st.tr){if(colour)noColour();return}delete el.dataset.v;el.innerHTML='<div class="mw">This page needs the internet the first time.<br>Settings can save the whole Quran on your phone.<br><button class="ghost" data-again>Try again</button></div>'}}
/* one letter size for the whole page, so the longest line fills the width. Every line runs edge to edge, as in print:
   measured on all 604 pages of the plain edition, only a few closing lines on pages 602 to 604 are short there, and those sit in the middle */
function fit(el){const box=el.querySelector('.mls');if(!box)return;const W=box.clientWidth,L=[...box.querySelectorAll('.ml')];if(!W||!L.length)return;
  box.style.fontSize='20px';const need=L.map(l=>[...l.querySelectorAll('i')].reduce((t,i)=>t+i.getBoundingClientRect().width,0)+(l.querySelectorAll('i').length-1)*2),mx=Math.max(...need);
  const few=box.classList.contains('few'),fs=Math.min(20*W/mx*(few?.8:1),box.clientHeight/(few?8:15)/1.6>21?box.clientHeight/(few?8:15)/1.6:99,40);
  box.style.fontSize=fs+'px';const pn=+box.style.fontFamily.replace(/\D/g,''),short=pn>601?.75:.5;L.forEach((l,i)=>l.classList.toggle('mid',few||l.classList.contains('mb')||need[i]<mx*short))}
function paint(){$$('#qpages .on').forEach(x=>x.classList.remove('on'));if(sel)$$(`#qpages [data-k="${sel}"]`).forEach(x=>x.classList.add('on'))}
function near(){for(let i=page-1;i<=page+1;i++)if(i>0&&i<605)fill(i);
  [...qp.children].forEach((c,i)=>{if(c.dataset.v&&Math.abs(i+1-page)>3){c.innerHTML='';delete c.dataset.v}});dropFonts();if(page<603&&!st.tr)font(page+2).catch(()=>{});
  $('#qName').textContent=M(surahOn(page))[1];$('#qPg').textContent=`Page ${page} · Juz ${juzOf(page)}`}
function place(smooth){qp.scrollTo({left:-(page-1)*qp.clientWidth,behavior:smooth?'smooth':'instant'})}
function goPage(p,k){page=Math.min(604,Math.max(1,p));st.page=page;save();sel=k||null;ayahBar();place();near();paint()}
function redrawPages(all){[...qp.children].forEach(c=>{delete c.dataset.v;if(all)c.innerHTML=''});if(reading)near()}

/* ---------- one ayah: its meaning, listening, reflecting ---------- */
let quiet=false;/* light the ayah without its card, which would cover the foot of the page */
async function ayahBar(){const b=$('#qbar');if(!sel||qPlaying||quiet){b.hidden=true;return}const k=sel,[s,a]=k.split(':').map(Number),d=await surah(s).catch(()=>null);if(sel!==k||qPlaying)return;
  b.innerHTML=`<div class="qbh"><b>${esc(M(s)[1])} ${a}</b><button data-x aria-label="Close">✕</button></div><p>${d?esc(d[a-1][1]):''}</p><div class="qbb"><button class="ghost" data-lis><i>▶</i>Listen</button><button class="ghost" data-loop><i>🔁</i>Repeat</button><button class="ghost" data-refl><i>♡</i>Reflect</button><button class="ghost" data-mem><i>🤍</i>Memorize</button></div>`;b.hidden=false;clearOf(b)}
/* the card moves to the top when it would cover the ayah it is about */
function clearOf(b){b.classList.remove('up');const w=$$(`#qpages [data-k="${sel}"]`),r=b.getBoundingClientRect();if(!w.length)return;const y1=w[w.length-1].getBoundingClientRect().bottom,y0=w[0].getBoundingClientRect().top,top=qp.getBoundingClientRect().top;if(y1>r.top&&y0-top>r.height+14){b.classList.add('up');b.style.setProperty('--qtop',qp.offsetTop+8+'px')}}
$('#qbar').onclick=e=>{const[s,a]=(sel||'1:1').split(':').map(Number);
  if(e.target.closest('[data-x]')){sel=null;ayahBar();paint()}
  if(e.target.closest('[data-stop]')){hush();ayahBar();return}
  if(e.target.closest('[data-loop]')){loopAyah(s,a);return}
  if(e.target.closest('[data-one]')){sel=null;ayahBar();paint();oneLesson(s,a).catch(()=>toast('Could not load the lesson. Check your connection.'));return}
  if(e.target.closest('[data-lis]')){goOn=true;listen(s,a)}
  if(e.target.closest('[data-refl]'))reflectOn(s,a);
  if(e.target.closest('[data-mem]')){$('#qbar .qbb').innerHTML=`<button class="ghost" data-one>Just this ayah</button>${full(s)?'':`<button class="ghost" data-sur>${esc(M(s)[1])} from ayah ${known(s)+1}</button>`}`;return}
  if(e.target.closest('[data-sur]')){st.cur=s;save();drawHome();goTab('mem');toast(`${M(s)[1]} is your next portion.`)}};
async function reflectOn(s,a){await themesP;await tjWait(s);const d=await surah(s).catch(()=>null);const g=themeAt(s,a),sh=document.createElement('div');sh.className='sheet';
  const draw=()=>{const R=(st.reflections||[]).filter(r=>r.s===s&&(r.b||r.a)>=g[0]&&r.a<=g[1]);
    sh.innerHTML=`<div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="ref" style="margin:0">${esc(M(s)[1])} · ${g[1]>g[0]?`ayat ${g[0]} to ${g[1]}`:`ayah ${g[0]}`}</div><button class="go" data-ok style="padding:8px 16px;min-height:0">Done</button></div>
      ${d?`<div style="margin-top:8px">${d.slice(g[0]-1,g[1]).map((r,i)=>bothHtml(s,g[0]+i,r[0],r[1])).join('')}</div>`:''}<div class="pq" style="margin:14px 0">${esc(g[2])}</div>${R.map(r=>`<div class="mgr">${r.q!==g[2]?`<div class="rq">${esc(r.q)}</div>`:''}${wordsHtml(r)}<div class="ref" style="margin:0">${esc(r.d)}</div></div>`).join('')}
      <textarea class="rxx" placeholder="Write your reflection or your prayer, if you like."></textarea><button class="go green" data-save style="width:100%;margin-top:10px">Save reflection</button></div>`};/* the ayat and their meaning first, the question after them (Nafeezie, 31 Dec 2026) */
  draw();document.body.append(sh);
  sh.onclick=e=>{if(e.target===sh||e.target.closest('[data-ok]')){sh.remove();return}
    if(e.target.closest('[data-save]')){const x=sh.querySelector('.rxx').value.trim();if(!x){toast('Write a few words first.');return}st.reflections.push({s,a:g[0],b:g[1],q:g[2],x,d:today()});save();draw();toast(['Saved',showedUp(1)].filter(Boolean).join('. '));redrawPages()}}}

/* ---------- listening: from an ayah onward, turning the pages along, until paused ---------- */
/* It goes on when the reader leaves the page: other tabs, the surah list, another app, a locked screen. np is what is being recited, follow says whether
   the open page turns along with it (not when the reader has opened another place meanwhile), and the small bar over the tabs controls it from everywhere else. */
let np=null,follow=true,keep=false,rep=false;
/* the reader's own list (playlist.js): plOn while it is what plays, plI the place in it. nextOf: what comes after surah s, 0 for the end. */
let plOn=false,plI=-1,plBad=0;
const plSt=()=>st.pl&&st.pl.l||[];
const plNext=()=>plI+1<plSt().length?plI+1:st.pl&&st.pl.again&&plSt().length?0:-1;
const nextOf=s=>plOn?(plNext()<0?0:plSt()[plNext()]):s<114?s+1:0;
window.plPlay=i=>{const n=plSt()[i];if(!n)return;follow=false;plOn=true;plI=i;listen(n,1,true)};
const goNext=s=>{if(plOn){const i=plNext();if(i<0)return false;plPlay(i);return true}if(s>113)return false;listen(s+1,1,true);return true};
const onMushaf=()=>!$('#qpane').hidden&&reading;
window.quranPlaying=()=>qPlaying;
window.quranResume=()=>{goOn=true;if(np)rep?loopAyah(np.s,np.a):listen(np.s,np.a,plOn)};
window.mini=()=>{if(window.plDraw)plDraw();const b=$('#np'),on=!!np&&(qPlaying||keep)&&!onMushaf()&&$('#jpane').hidden;b.hidden=!on;document.body.classList.toggle('npon',on);if(!on)return;
  b.querySelector('b').textContent=M(np.s)[1];b.querySelector('small').textContent=`${rep?'Repeating ayah':'Ayah'} ${np.a} · ${reciter().name}${plOn?` · ${plI+1} of ${plSt().length}`:''}`;const g=b.querySelector('[data-np=go]');g.textContent=qPlaying?'⏸':'▶';g.setAttribute('aria-label',qPlaying?'Pause':'Play')};
$('#np').onclick=e=>{const b=e.target.closest('[data-np]');if(!b||!np)return;const w=b.dataset.np;
  if(w==='open')openAt(PG[np.s+':'+np.a],np.s+':'+np.a);else if(w==='go'){if(qPlaying)hush(true);else quranResume()}else{hush();np=null;keep=plOn=false;media();mini()}};
/* the lock screen and headphones */
function media(){const m=navigator.mediaSession;if(!m)return;const set=(k,f)=>{try{m.setActionHandler(k,f)}catch(e){}};
  if(!np){['play','pause','stop','nexttrack','previoustrack'].forEach(k=>set(k,null));m.metadata=null;m.playbackState='none';return}
  const t=`${M(np.s)[1]} · ${rep?'ayah '+np.a:M(np.s)[3]}`;if(!m.metadata||m.metadata.title!==t||m.metadata.artist!==reciter().full)m.metadata=new MediaMetadata({title:t,artist:reciter().full,album:'My Quran',artwork:[{src:'/quran/icons/icon-512.png',sizes:'512x512',type:'image/png'}]});
  m.playbackState=qPlaying?'playing':'paused';const off=()=>{hush(true);if(onMushaf())ayahBar()};
  set('play',()=>{if(!qPlaying)quranResume()});set('pause',off);set('stop',off);set('nexttrack',()=>{goNext(np.s)});set('previoustrack',()=>plOn?plPlay(np.a>1||!plI?Math.max(0,plI):plI-1):listen(np.a>1||np.s===1?np.s:np.s-1,1))}
/* a call, or another app's sound, pauses the audio from outside: show it as paused, so it does not start again by itself */
P.forEach(x=>x.addEventListener('pause',()=>{const t=listToken;if(qPlaying)setTimeout(()=>{if(qPlaying&&t===listToken&&waiting!==t&&P.every(y=>y.paused)){hush(true);if(onMushaf())ayahBar()}},500)}));
function listen(s,a,on){if(!on){follow=true;plOn=false}keep=rep=false;looping=0;np={s,a};qPlaying=true;sel=s+':'+a;media();mini();$('#qPlay').textContent='⏸';$('#qPlay').setAttribute('aria-label','Pause');$('#qbar').hidden=true;
  const it=[];for(let i=a;i<=M(s)[4];i++)it.push({s,a:i});surahAudio(s).catch(()=>{});
  let at=0;playList(it,i=>{if(!qPlaying)return;at=it[i].a;np={s,a:at};sel=s+':'+at;mini();if(i>=it.length-2){const n=nextOf(s);if(n)surahAudio(n).catch(()=>{})}/* the next one ready in time, also behind a locked screen */
      if(plOn){plBad=0;if(!onMushaf()){paint();return}}const p=PG[sel];if(p===page)follow=true;if(!follow){paint();return}if(p!==page){if(p===page+1&&i)showedUp();page=p;st.page=p;save();if(onMushaf()){place(true);near()}}paint();if(st.tr&&onMushaf()){const e=$(`#qpages [data-k="${sel}"]`);if(e)e.scrollIntoView({block:'center',behavior:'smooth'})}},
    ok=>{if(!qPlaying)return;if(plOn){if(ok)showedUp();else plBad++;if((ok||plBad<2)&&goNext(s))return;hush();plOn=false;mini();if(ok)return}
      else if(ok&&at>=M(s)[4]-1&&goNext(s))return;hush();if(!ok)toast('The recitation could not play. Check your connection.')})}
/* one ayah, again and again, until the reader touches the page or presses Stop. The Bismillah is read only before the first round. */
let looping=0;
function loopAyah(s,a){hush();plOn=false;qPlaying=true;looping=1;sel=s+':'+a;np={s,a};rep=follow=true;keep=false;media();mini();paint();$('#qPlay').textContent='⏸';$('#qPlay').setAttribute('aria-label','Pause');surahAudio(s).catch(()=>{});
  const me=np,on=()=>qPlaying&&looping&&np===me;loopBar();
  const go=n=>{looping=n;const c=$('#qln');if(c)c.textContent=n>1?`${n} times`:'';playList([{s,a}],()=>{},ok=>{if(!on())return;if(ok)return go(n+1);hush();ayahBar();toast('The recitation could not play. Check your connection.')},false,n>1)};go(1)}
function loopBar(){const b=$('#qbar');b.innerHTML=`<div class="qlo"><span>🔁 <b>${esc(M(np.s)[1])} ${np.a}</b> <small id="qln">${looping>1?looping+' times':''}</small></span><button class="go" data-stop>Stop</button></div>`;b.hidden=false;clearOf(b)}
/* something else is about to speak (a lesson, a sample, Jamila): pause, and leave the lock screen to it */
window.hushNow=()=>{const n=np;if(qPlaying){hush(true);if(onMushaf())ayahBar()}np=null;media();np=n};
function hush(k){if(!qPlaying)return;qPlaying=false;keep=!!k;setTimeout(()=>{if(np&&!qPlaying&&!L&&navigator.mediaSession&&navigator.mediaSession.metadata)media()},0);mini();if(looping){looping=0;$('#qbar').hidden=true}stopList();$('#qPlay').textContent='▶';$('#qPlay').setAttribute('aria-label','Play from here')}
$('#qPlay').onclick=()=>{if(qPlaying){hush();ayahBar();return}$('#qbar').hidden=true;const A=ayatOn(page),c=sel&&PG[sel]===page?sel.split(':').map(Number):A[0];goOn=true;listen(c[0],c[1],plOn&&c[0]===plSt()[plI])};

/* ---------- finding a place ---------- */
const plain=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9:\u0621-\u064a]/g,'').replace(/aa/g,'a').replace(/ee/g,'i').replace(/oo/g,'u').replace(/q/g,'k').replace(/h$/,'');/* mulq and mulk, waaqiah and waqia */
/* the tab opens on the list of surahs; choosing one opens the mushaf there. The phone's back button returns to the list. */
window.reading=false;
function qView(pg){reading=pg;$('#qlist').hidden=pg;if(pg){place();redrawPages();if(np&&qPlaying&&PG[np.s+':'+np.a]===page)sel=np.s+':'+np.a;paint();if(looping&&qPlaying)loopBar()}else{if(!qPlaying)sel=null;ayahBar();drawCont();if(by==='juz')browse('juz')}mini()}
function openAt(p,k){const h=history.state;if(!(h&&h.pg))history.pushState({tab:'quran',pg:1,d:(h&&h.d||0)+1},'');page=p;reading=true;if(qPlaying&&np)follow=PG[np.s+':'+np.a]===p;if($('#qpane').hidden)showTab('quran');$('#qlist').hidden=true;goPage(p,k);if(looping&&qPlaying&&follow)loopBar();mini()}
function drawCont(){const b=$('#qcont');if(!b||!PAGES)return;b.hidden=!st.page;if(st.page)b.innerHTML=`<small>Continue</small><b>${esc(M(surahOn(page))[1])}</b><span>Page ${page}</span>`}
const row=(go,n,a,b,c,play)=>`<li class="qr1"><button class="go1" data-go="${go}"><span class="n">${n}</span><span class="nm">${a}<small>${b}</small></span><span class="qr">${c}</span></button>${play?`<button class="pl" data-play="${play}" aria-label="Listen to ${a}">▶</button>`:''}</li>`;
function rows(q){const w=plain(q),m=/^(\d+):(\d+)$/.exec(w),n=/^\d+$/.test(w)?+w:0;let h='';
  if(m&&+m[1]<115&&+m[1]&&+m[2]&&+m[2]<=M(+m[1])[4]){const k=+m[1]+':'+ +m[2];return row(k,+m[1],`${esc(M(+m[1])[1])} ${+m[2]}`,`Page ${PG[k]}`,esc(M(+m[1])[3]),k)}
  if(n&&n<605)h+=row('p'+n,'',`Page ${n}`,esc(M(surahOn(n))[1]),'');if(n&&n<31)h+=row('p'+JUZ[n-1],'',`Juz ${n}`,`Page ${JUZ[n-1]}`,'');
  return h+META.filter(x=>!w||x[0]===n||(!n&&(plain(x[1]).includes(w)||plain(x[2]).includes(w)||plain(x[3]).includes(w)||OFTEN.some(o=>o[0]===x[0]&&plain(o[2]).includes(w))))).map(x=>row(x[0]+':1',x[0],esc(x[1]),`${esc(x[2])} · ${x[4]} ayat${auSaved(tkey(x[0]))?' · <b class="sv">saved</b>':''}`,esc(x[3]),x[0]+':1')).join('')||'<li class="hint">Nothing by that name.</li>'}
$('#qlist').innerHTML=`<div class="qlh"><b>My Quran</b><button id="qSet" aria-label="Settings">⚙︎</button></div><button class="qcont" id="qcont" hidden></button><div class="qsw" role="group" aria-label="Browse by"><button data-by="surah" aria-pressed="true">Surahs</button><button data-by="juz" aria-pressed="false">Juz</button></div><input class="find" type="search" placeholder="Surah, page, or 2:255" aria-label="Find a surah, page or ayah"><div class="chips">${OFTEN.map(o=>`<button data-go="${o[0]}:${o[1]}">${o[2]}</button>`).join('')}</div><ul class="list">${rows('')}</ul>`;
/* browse by surah, or by juz with its two hizbs and their quarters */
let by='surah';
const juzRows=()=>JUZ.map((p,i)=>{const n=i+1,q=QTR.slice(i*8,i*8+8),[s,a]=q[0].split(':').map(Number),me=st.page&&juzOf(page)===n,kn=pctOf(...juzKnown(n));
  return`<li class="jr${me?' me open':''}"><div class="jh"><button class="go1" data-go="p${p}"><span class="n">${n}</span><span class="nm">Juz ${n}${kn?`<i class="jk" aria-label="${kn}% memorized">${kn}%</i>`:''}<small>${esc(M(s)[1])}${a>1?' '+a:''}</small></span><span class="qr" lang="ar">${esc(M(s)[3])}${a>1?' '+arNum(a):''}</span></button><button class="jx" aria-expanded="${!!me}" aria-label="Hizbs of juz ${n}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="hz">${q.map((k,j)=>{const h=i*2+1+(j>3),f=['','¼','½','¾'][j%4];return`<button data-go="${k}" data-q aria-label="Hizb ${h}${f&&' '+f}, page ${PG[k]}">${f||`<span class="qr" lang="ar">الحزب ${arNum(h)}</span><small>Hizb ${h}</small>`}</button>`}).join('')}</div></li>`}).join('');
function browse(b){by=b;const j=b==='juz'&&!!PAGES;$$('.qsw button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.by===b));$('#qlist .find').hidden=$('#qlist .chips').hidden=j;$('#qlist .list').innerHTML=j?juzRows():rows($('#qlist .find').value)}
$('#qlist').oninput=e=>{if(PAGES)$('#qlist .list').innerHTML=rows(e.target.value)};
$('#qlist').onclick=e=>{if(e.target.closest('#qSet')){settingsSheet();return}if(!PAGES){toast('One moment, the Quran is loading.');return}
  if(e.target.closest('#qcont')){openAt(page);return}
  const w=e.target.closest('[data-by]');if(w){browse(w.dataset.by);return}
  const x=e.target.closest('.jx');if(x){const li=x.closest('.jr'),o=!li.classList.contains('open');$$('.jr.open').forEach(y=>{y.classList.remove('open');y.querySelector('.jx').setAttribute('aria-expanded',false)});li.classList.toggle('open',o);x.setAttribute('aria-expanded',o);return}
  const l=e.target.closest('[data-play]');if(l){const[s,a]=l.dataset.play.split(':').map(Number);openAt(PG[s+':'+a]);listen(s,a);return}
  const b=e.target.closest('[data-go]');if(b){const g=b.dataset.go;quiet='q' in b.dataset;g[0]==='p'?openAt(+g.slice(1)):openAt(PG[g],/:1$/.test(g)&&!quiet?null:g);quiet=false}};
$('#qIdx').onclick=qBack;
/* reflect from the top of the page: the passage of the ayah chosen or being recited, otherwise the first one on the page */
$('#qRef').onclick=()=>{if(!PAGES){toast('One moment, the Quran is loading.');return}const[s,a]=sel&&PG[sel]===page?sel.split(':').map(Number):ayatOn(page)[0];reflectOn(s,a)};
$('#qTr').onclick=()=>{st.tr=!st.tr;save();$('#qTr').setAttribute('aria-pressed',!!st.tr);redrawPages()};
$('#qAud').onclick=()=>audioSheet(qPlaying&&np?np.s:sel?+sel.split(':')[0]:surahOn(page));
window.auRows=()=>{if(by==='surah'&&PAGES)$('#qlist .list').innerHTML=rows($('#qlist .find').value)};

/* ---------- Home: the landing page ---------- */
window.drawHub=()=>{if($('#hpane').hidden)return;const ro=remOn();$('#hBell').classList.toggle('on',ro);$('#hRem').hidden=ro||!!rem().hide;
  $('#hcK').textContent=st.page?'Continue reading':'Start reading';if(PAGES){$('#hcN').textContent=M(surahOn(page))[1];$('#hcP').textContent=`Page ${page} · Juz ${juzOf(page)}`}
  const s=liveStreak(),c=curMem(),k=c?known(c):0;$('#hStr').classList.toggle('on',!!st.days[today()]);$('#hStr').innerHTML='<i>🔥</i>'+(s?' '+s:'');$('#hStr').setAttribute('aria-label',s?s+' day streak'+(st.days[today()]?'':', not yet today'):'Start your streak');
  $('#hmN').textContent=c?M(c)[1]+(k?`, from ayah ${k+1}`:''):'';$('#hmB').textContent=k?'Continue':'Begin';$('[data-h=begin]').disabled=!c;
  const j=!!jamKey(),jb=$('[data-h=jamila]');jb.hidden=!j&&!palmLit();$('#hjN').textContent=j?'Jamila':'My palm'};
$('#hpane').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const h=b.dataset.h;if(h==='rem'){remindSheet();return}if(h==='remx'){setRem({...rem(),hide:1});drawHub();toast('You can set it any time with the bell.');return}if(window.track)track('home-'+h);
  if(/cont|listen|plist/.test(h)&&!PAGES){toast('One moment, the Quran is loading.');return}
  ({cont:()=>openAt(page),tajweed:tajweedSheet,topics:()=>topicsSheet(),surahs:()=>{browse('surah');goTab('quran');$('#qlist').scrollTop=0},listen:()=>{openAt(page);if(qPlaying)hush();$('#qPlay').click()},plist:()=>listenSheet(),
    mem:()=>goTab('mem'),begin:()=>$('#mGo').click(),review:()=>{memOpen=true;drawHome();goTab('mem');$('#tMem').scrollIntoView({block:'start'})},mine:surahSheet,
    refl:()=>$('#myRef').click(),jamila:()=>goTab('jamila'),set:settingsSheet})[h]()};
drawHub();

/* ---------- turning pages ---------- */
qp.onclick=e=>{if(e.target.closest('[data-again]')){redrawPages();return}
  const h=e.target.closest('[data-heart]');if(h){const[s,a]=h.dataset.heart.split(':').map(Number);reflectOn(s,a);return}
  const w=e.target.closest('[data-k]');if(qPlaying){hush();ayahBar();return}/* a touch pauses; ▶ goes on from the same ayah */
  sel=w&&w.dataset.k!==sel?w.dataset.k:null;paint();ayahBar()};
let qt;qp.onscroll=()=>{clearTimeout(qt);qt=setTimeout(()=>{if($('#qpane').hidden||!reading||!qp.clientWidth)return;const p=Math.min(604,Math.max(1,Math.round(-qp.scrollLeft/qp.clientWidth)+1));if(p!==page){page=p;st.page=p;save();if(!qPlaying){sel=null;ayahBar()}near()}},110)};
addEventListener('keydown',e=>{if($('#qpane').hidden||!reading||$('.sheet')||!$('#lesson').hidden||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowLeft'&&page<604){page++;place(true)}else if(e.key==='ArrowRight'&&page>1){page--;place(true)}else return;st.page=page;save();near()});
let rw=0;addEventListener('resize',()=>{if(qp.clientWidth&&qp.clientWidth!==rw){rw=qp.clientWidth;if(!reading)return;place();$$('#qpages .mpg').forEach(fit)}});
$('#qTr').setAttribute('aria-pressed',!!st.tr);
pagesP.then(()=>{qp.innerHTML='<div class="mpg"></div>'.repeat(604);rw=qp.clientWidth;font(1).catch(()=>{});font(page).catch(()=>{});drawCont();drawHub()}).catch(()=>{$('#qlist .list').innerHTML='<li class="hint">The Quran could not load. Check your connection and open the app again.</li>';qp.innerHTML='<div class="mpg"><div class="mw">The Quran could not load. Check your connection and open the app again.</div></div>'});

/* ---------- a lesson on the mushaf page ----------
   Nothing is chosen for the reader: the whole page stays lit, the recitation starts from their place and runs on (to the end of the surah if they let it),
   the ayat they have recited are softly tinted, and the portion is whatever they reached when they press "Stop at ayah N" (s.open until then).
   With more than one round set, the rounds after that repeat the portion they made. Nothing scrolls down: pages are fitted, load a few at a time and turn by themselves.
   A tap while the reciter is reading pauses, and Continue picks up from the same ayah. When it is quiet, tapping an ayah offers to stop there. */
const endPage=(s,a)=>a<M(s)[4]?(PAGES[PG[s+':'+(a+1)]-1].flat().some(x=>x&&x[0]===s&&x[1]===a)?PG[s+':'+(a+1)]:PG[s+':'+(a+1)]-1):PAGES.findIndex((L,i)=>i>=PG[s+':'+a]-1&&!(PAGES[i+1]||[]).flat().some(x=>x&&x[0]===s&&x[1]===a))+1;
function fitWhole(el){const b=el.querySelector('.mls');if(!b)return;b.style.maxWidth='';fit(el);const W=b.clientWidth,f0=parseFloat(b.style.fontSize);let f=f0;
  while(el.scrollHeight>el.clientHeight+1&&f>11){f*=.97;b.style.fontSize=f+'px';b.style.maxWidth=W*f/f0+'px'}}
async function lessonPage(s){
  const lb=$('#lb'),me=L,at=L.i,test=s.type==='reciteAll',n=s.s,first=s.ayat[0].a,here=()=>L===me&&L.i===at&&box.isConnected;
  const end=()=>s.ayat[s.ayat.length-1].a,all=()=>[...(s.join?[{...s.join,j:1}]:[]),...s.ayat];
  const p0=PG[n+':'+(s.join?s.join.a:first)],p1=endPage(n,s.stopAt?M(n)[4]:end());
  const R=test||s.review?1:(s.rounds||reps());let round=s.round||0,playing=false;portionPlaying=false;let hide=test||!!s.review;
  lb.classList.add('pg');
  lb.innerHTML=`<div class="lph"><div><span class="nm"><b id="lpt"></b><small id="lps"></small></span><span class="reps" id="rounds">${test||R<2?'':[...Array(R).keys()].map(()=>'<i></i>').join('')}</span>${test?'':s.review?'<button id="lpe" aria-label="Show or hide the text">👁</button>':'<button id="lpe" aria-label="Show the meaning">EN</button>'}</div></div><div class="qpages" id="lpp">${Array(p1-p0+1).fill('<div class="mpg"></div>').join('')}</div>`;
  const box=$('#lpp'),turn=(p,smooth)=>{s.pg=p;box.scrollTo({left:-(p-p0)*box.clientWidth,behavior:smooth?'smooth':'instant'});around(p)};
  const say=t=>{const x=$('#lps');if(x)x.textContent=t};
  const rest=()=>say(test?'Recite it from memory':s.review?'Recite along from memory':s.open?(st.tapped?'':'Stop wherever you like'):'');
  const paintL=()=>{$('#lpt').textContent=s.open?M(n)[1]+(first>1?` from ${first}`:''):`${M(n)[1]} ${first}${end()>first?' to '+end():''}`;box.classList.toggle('blur',hide);box.classList.toggle('solo',!!s.solo);
    const to=s.open?(s.reach||0):end();
    box.querySelectorAll('i[data-k]').forEach(i=>{const[a,b]=i.dataset.k.split(':').map(Number);i.classList.toggle('td',a===n&&b>=first&&b<=end());i.classList.toggle('rec',!test&&!s.review&&a===n&&b>=first&&b<=to)})};
  const mark=a=>{box.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));s.lit=a||0;if(a)box.querySelectorAll(`[data-k="${n}:${a}"]`).forEach(x=>x.classList.add('on'))};
  /* pages are drawn a few at a time, always with their own font */
  const draw=async p=>{const el=box.children[p-p0];if(!el||el.dataset.ok)return;el.dataset.ok=1;
    try{await Promise.race([Promise.all([font(1),font(p)]),new Promise((_,x)=>setTimeout(()=>x(1),9000))]);if(!here())return;
      if(![...document.fonts].some(f=>f.family.replace(/"/g,'')===fam(p)&&f.status==='loaded'))throw 0;const P=PAGES[p-1];
      el.innerHTML=`<div class="mls${P.length<15?' few':''}" style="font-family:${fam(p)}">${P.map(l=>lineHtml(l,p)).join('')}</div>`;fitWhole(el);paintL();if(s.lit)mark(s.lit)}
    catch(e){delete el.dataset.ok;throw e}};
  const around=p=>{[p,p+1,p+2,p-1].forEach(x=>draw(x).catch(()=>{const el=box.children[x-p0];if(el&&here()&&!el.firstChild)el.innerHTML='<p class="mwait">This page could not load. <button class="link" data-again>Try again</button></p>'}))};
  let pk=0;/* the ayah the reader tapped */
  const halt=()=>{if(playing&&s.cur)s.res=s.cur;stopList();playing=false;portionPlaying=false;mark()};
  const hold=()=>{halt();pk=0;idle();mark(s.res);say(`Paused at ayah ${s.res}`)};
  /* the reader stops: this makes the portion */
  const stop=x=>{halt();s.stopAt(x);s.open=false;s.res=0;s.reach=x;round++;s.round=round;if(round<R){sfx.right();s.pg=PG[n+':'+first];render()}else nextStep()};
  /* repeat the tapped ayah until stopped; it does not count as a round and the reader's place is kept */
  let loop=0,kept=0;const RP=()=>`<button class="ghost rp" id="rp" aria-label="Repeat ayah ${pk}">🔁 ${pk}</button>`;
  const unloop=()=>{if(!loop)return;pk=loop;loop=0;stopList();playing=false;portionPlaying=false;s.res=kept;mark(s.res||0);idle()};
  const loopL=()=>{const x=pk;kept=s.res||0;loop=x;playing=true;portionPlaying=true;mark(x);foot('<button class="go" id="pz">⏹ Stop repeating</button>');$('#pz').onclick=unloop;
    const go1=k=>{say(`Repeating ayah ${x}${k>1?` · ${k} times`:''}`);playList([{s:n,a:x}],()=>{},ok=>{if(!here()||loop!==x)return;if(ok)return go1(k+1);unloop();say('The recitation could not play. Check your connection.')},false,k>1)};go1(1)};
  const dots=()=>$$('#rounds i').forEach((x,i)=>x.classList.toggle('on',i<round));
  const idle=()=>{dots();rest();
    if(test){foot(hide?'<button class="go" id="c">Reveal and check</button>':'<div class="lrow"><button class="go red" id="no">Still shaky</button><button class="go green" id="yes">I got it</button></div>');
      if(hide)$('#c').onclick=()=>{hide=false;paintL();idle();say('How did it go?')};
      else{$('#yes').onclick=()=>{sfx.right();nextStep()};$('#no').onclick=()=>{L.mistakes++;toast('No problem. Tomorrow starts with it again.');L.shaky=1;nextStep()}}return}
    if(s.open){const x=pk||((s.reach||0)>=first?s.reach:0);if(pk)mark(pk);
      foot(`<div class="lrow"><button class="go" id="pr">▶ ${s.res?'Continue':pk?'Play':'Play and recite along'}</button>${pk?RP():''}${x?`<button class="go green" id="stp">Stop at ayah ${x}</button>`:''}</div>`);
      $('#pr').onclick=go;if(pk)$('#rp').onclick=loopL;if(x)$('#stp').onclick=()=>stop(x);return}
    if(pk&&pk!==end()){mark(pk);const longer=pk>end();
      foot(`<div class="lrow"><button class="go" id="pr">▶ ${s.res?'Continue':round>=R?'Again':`Round ${round+1} of ${R}`}</button>${RP()}<button class="go green" id="set">${longer?'Go on to':'Stop at'} ayah ${pk}</button></div>`);
      $('#pr').onclick=go;$('#rp').onclick=loopL;$('#set').onclick=()=>{const was=end(),x=pk;halt();pk=0;s.stopAt(x);if(s.res>x)s.res=0;
        if(longer){if(round>=R){s.round=R-1;s.res=was+1}s.pg=PG[n+':'+x];render()}else nextStep()};return}
    if(round>=R){say('Mashallah!');foot(s.review?'<button class="go green" id="fin">Finish</button>':'<div class="lrow"><button class="ghost" id="pr">▶ Again</button><button class="ghost" id="tst">Test me</button><button class="go green" id="fin">Finish</button></div>','ok');
      if($('#tst'))$('#tst').onclick=()=>{halt();L.steps.splice(L.i+1,0,{type:'reciteAll',s:n,ayat:s.ayat});L.total++;nextStep()}}
    else foot(`<div class="lrow"><button class="go" id="pr">▶ ${s.res?'Continue':R>1?`Round ${round+1} of ${R}`:'Play and recite along'}</button>${s.review?'':'<button class="go green" id="fin">Finish</button>'}</div>`);
    if($('#fin'))$('#fin').onclick=()=>{halt();nextStep()};if($('#pr'))$('#pr').onclick=go};
  const count=()=>{halt();s.res=0;pk=0;s.open=false;round++;s.round=round;if(round>=R)sfx.right();paintL();idle()};
  const go=()=>{if(playing)return;playing=true;portionPlaying=true;pk=0;const L0=all(),A=L0.slice(Math.max(0,L0.findIndex(x=>x.a===s.res)));s.cur=A[0].a;mark();if(needsBism([{s:n,a:s.cur}]))say('Bismillah');else say(`Ayah ${s.cur}`);
    foot(`<div class="lrow"><button class="ghost" id="pz">⏸ Pause</button>${s.open?'<button class="go green" id="stp" hidden></button>':`<button class="ghost" id="cnt">${R>1?'I finished this round':'I recited it all'}</button>`}</div>`);
    $('#pz').onclick=hold;if(s.open)$('#stp').onclick=()=>stop(s.cur);else $('#cnt').onclick=count;
    playList(A.map(x=>({s:n,a:x.a})),i=>{const x=A[i];if(!x||!here())return;s.cur=x.a;if(!x.j)s.reach=Math.max(s.reach||0,x.a);if(s.open)paintL();mark(x.a);say(`Ayah ${x.a}`);const p=PG[n+':'+x.a];if(p!==s.pg)turn(p,true);
        const b=$('#stp');if(b&&!x.j){b.hidden=false;b.textContent=`Stop at ayah ${x.a}`}},ok=>{if(!here())return;
      if(ok){count();return}halt();idle();
      if(s.open)say('The recitation could not play. Recite, then tap the ayah you reached.');
      else{say('The recitation could not play. Recite it yourself.');foot('<button class="go" id="pr">I recited it</button>');$('#pr').onclick=count}})};
  if($('#lpe'))$('#lpe').onclick=()=>{if(s.review){hide=!hide;paintL();return}halt();st.memList=true;save();render()};
  box.onclick=e=>{if(e.target.closest('[data-again]')){[...box.children].forEach(c=>{if(!c.dataset.ok)c.innerHTML=''});around(s.pg);return}
    if(loop){unloop();return}if(playing){hold();return}const i=e.target.closest('i[data-k]');if(!i||!s.stopAt)return;const[a,b]=i.dataset.k.split(':').map(Number);if(a!==n||b<first)return;
    st.tapped=1;save();pk=pk===b?0:b;mark(s.res||0);idle()};
  let sc;box.onscroll=()=>{clearTimeout(sc);sc=setTimeout(()=>{if(here()&&box.clientWidth){s.pg=p0+Math.round(-box.scrollLeft/box.clientWidth);around(s.pg)}},120)};
  surahAudio(n).catch(()=>{});paintL();idle();const start=s.pg||PG[n+':'+first];
  try{await draw(start);if(!here())return;turn(start);
    let h=box.clientHeight,w=box.clientWidth;new ResizeObserver((_,o)=>{if(!here()){o.disconnect();return}if(box.clientHeight===h&&box.clientWidth===w)return;h=box.clientHeight;w=box.clientWidth;[...box.children].forEach(fitWhole);turn(s.pg)}).observe(box)
  }catch(e){if(!here())return;halt();s.pg=0;if(colour){await noColour();if(!here())return;if(colour)me.list=1}else me.list=1;render()}}
