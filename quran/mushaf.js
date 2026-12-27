/* The Quran tab: the 604 pages of the Madinah mushaf, line for line as printed.
   data/mushaf/pages.json: per page, its lines. A number above 0 is a surah heading, 0 is the basmala, and a list is a line of [surah, ayah, "word|word"].
   Every word is one glyph group in that page's own font. Two editions, each with its own page and line breaks:
   - tajweed (default): pages-tajweed.json with the QCF V4 colour fonts, loaded from Quran Foundation's documented address. Allowed with an active Developer Console
     account and a credit in the app; the files may not be offered separately, so they are not kept in this repository.
   - plain: pages.json with the King Fahd Complex QCF V1 fonts in data/mushaf/pN.woff2 (free to use and share, never to be changed or sold). Used when tajweed is off,
     or when the colour fonts cannot be reached. */
const JUZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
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
let toldOff=false;function noColour(){setColour(false);if(!toldOff){toldOff=true;toast('Tajweed colours need the internet. Showing the plain mushaf.')}}
addEventListener('online',()=>{if(tjOn()&&!colour)setColour(true)});
const ayatOn=p=>{const o=[],k=new Set();PAGES[p-1].forEach(l=>Array.isArray(l)&&l.forEach(([s,a])=>{if(!k.has(s+':'+a)){k.add(s+':'+a);o.push([s,a])}}));return o};
/* the surah named at the top of a page: the one its first ayah belongs to */
const surahOn=p=>ayatOn(p)[0][0];

/* ---------- page fonts, loaded as pages come near ---------- */
const FF={};
const FOX=/Firefox/.test(navigator.userAgent);/* Firefox reads the colours from a different font format */
const fam=p=>(colour?'mt':'mu')+p;
function font(p){const k=fam(p);if(!FF[k]){const f=new FontFace(k,`url(${colour?'https://verses.quran.foundation/fonts/quran/hafs/v4/'+(FOX?'ot-svg/light':'colrv1')+'/woff2':'/quran/data/mushaf'}/p${p}.woff2)`);FF[k]={f,p:f.load().then(()=>{document.fonts.add(f)}).catch(e=>{delete FF[k];throw e})}}return FF[k].p}
function dropFonts(){for(const k in FF){const n=+k.slice(2);if(n!==1&&Math.abs(n-page)>6){try{document.fonts.delete(FF[k].f)}catch(e){}delete FF[k]}}}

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
    else{await Promise.all([font(p),font(1),themesP]);if(el.dataset.v!==v)return;
      /* the glyph codes mean nothing in any other font, so a page is never drawn without its own */
      if(![...document.fonts].some(f=>f.family.replace(/"/g,'')===fam(p)&&f.status==='loaded'))throw 0;
      el.innerHTML=top+`<div class="mls${PAGES[p-1].length<15?' few':''}" style="font-family:${fam(p)}">${PAGES[p-1].map(l=>lineHtml(l,p)).join('')}</div>`+num;fit(el)}
    paint()
  }catch(e){if(c&&!st.tr){if(colour)noColour();return}delete el.dataset.v;el.innerHTML='<div class="mw">This page needs the internet the first time.<br><button class="ghost" data-again>Try again</button></div>'}}
/* one letter size for the whole page, so the longest line fills the width; short closing lines sit in the middle, as in print */
function fit(el){const box=el.querySelector('.mls');if(!box)return;const W=box.clientWidth,L=[...box.querySelectorAll('.ml')];if(!W||!L.length)return;
  box.style.fontSize='20px';const need=L.map(l=>[...l.querySelectorAll('i')].reduce((t,i)=>t+i.getBoundingClientRect().width,0)+(l.querySelectorAll('i').length-1)*1.5),mx=Math.max(...need);
  const few=box.classList.contains('few'),fs=Math.min(20*W/mx*(few?.8:1),box.clientHeight/(few?8:15)/1.6>21?box.clientHeight/(few?8:15)/1.6:99,40);
  box.style.fontSize=fs+'px';L.forEach((l,i)=>l.classList.toggle('mid',few||l.classList.contains('mb')||need[i]<mx*.82))}
function paint(){$$('#qpages .on').forEach(x=>x.classList.remove('on'));if(sel)$$(`#qpages [data-k="${sel}"]`).forEach(x=>x.classList.add('on'))}
function near(){for(let i=page-1;i<=page+1;i++)if(i>0&&i<605)fill(i);
  [...qp.children].forEach((c,i)=>{if(c.dataset.v&&Math.abs(i+1-page)>3){c.innerHTML='';delete c.dataset.v}});dropFonts();if(page<603&&!st.tr)font(page+2).catch(()=>{});
  $('#qName').textContent=M(surahOn(page))[1];$('#qPg').textContent=`Page ${page} · Juz ${juzOf(page)}`}
function place(smooth){qp.scrollTo({left:-(page-1)*qp.clientWidth,behavior:smooth?'smooth':'instant'})}
function goPage(p,k){page=Math.min(604,Math.max(1,p));st.page=page;save();sel=k||null;ayahBar();place();near();paint()}
function redrawPages(all){[...qp.children].forEach(c=>{delete c.dataset.v;if(all)c.innerHTML=''});if(reading)near()}

/* ---------- one ayah: its meaning, listening, reflecting ---------- */
async function ayahBar(){const b=$('#qbar');if(!sel||qPlaying){b.hidden=true;return}const k=sel,[s,a]=k.split(':').map(Number),d=await surah(s).catch(()=>null);if(sel!==k||qPlaying)return;
  b.innerHTML=`<div class="qbh"><b>${esc(M(s)[1])} ${a}</b><button data-x aria-label="Close">✕</button></div><p>${d?esc(d[a-1][1]):''}</p><div class="qbb"><button class="ghost" data-lis>▶ Listen</button><button class="ghost" data-refl>♡ Reflect</button><button class="ghost" data-mem>Memorize</button></div>`;b.hidden=false}
$('#qbar').onclick=e=>{const[s,a]=(sel||'1:1').split(':').map(Number);
  if(e.target.closest('[data-x]')){sel=null;ayahBar();paint()}
  if(e.target.closest('[data-lis]'))listen(s,a);
  if(e.target.closest('[data-refl]'))reflectOn(s,a);
  if(e.target.closest('[data-mem]')){if(full(s)){toast(`You already carry ${M(s)[1]}.`);return}st.cur=s;save();drawHome();goTab('mem');toast(`${M(s)[1]} is your next portion.`)}};
async function reflectOn(s,a){await themesP;const g=themeAt(s,a),sh=document.createElement('div');sh.className='sheet';
  const draw=()=>{const R=(st.reflections||[]).filter(r=>r.s===s&&(r.b||r.a)>=g[0]&&r.a<=g[1]);
    sh.innerHTML=`<div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="ref" style="margin:0">${esc(M(s)[1])} · ${g[1]>g[0]?`ayat ${g[0]} to ${g[1]}`:`ayah ${g[0]}`}</div><button class="go" data-ok style="padding:8px 16px;min-height:0">Done</button></div>
      <div class="pq" style="margin:14px 0">${esc(g[2])}</div>${R.map(r=>`<div class="mgr">${r.q!==g[2]?`<div class="rq">${esc(r.q)}</div>`:''}<p>${esc(r.x)}</p><div class="ref" style="margin:0">${esc(r.d)}</div></div>`).join('')}
      <textarea class="rxx" placeholder="Write your reflection or your prayer, if you like."></textarea><button class="go green" data-save style="width:100%;margin-top:10px">Save reflection</button></div>`};
  draw();document.body.append(sh);
  sh.onclick=e=>{if(e.target===sh||e.target.closest('[data-ok]')){sh.remove();return}
    if(e.target.closest('[data-save]')){const x=sh.querySelector('textarea').value.trim();if(!x){toast('Write a few words first.');return}st.reflections.push({s,a:g[0],b:g[1],q:g[2],x,d:today()});save();draw();toast('Saved to your reflections.');redrawPages()}}}

/* ---------- listening: from an ayah onward, turning the pages along, until paused ---------- */
function listen(s,a){qPlaying=true;$('#qPlay').textContent='⏸';$('#qPlay').setAttribute('aria-label','Pause');$('#qbar').hidden=true;
  const it=[];for(let i=a;i<=M(s)[4];i++)it.push({s,a:i});surahAudio(s).catch(()=>{});
  playList(it,i=>{if(!qPlaying)return;sel=s+':'+it[i].a;const p=PG[sel];if(p!==page){page=p;st.page=p;save();place(true);near()}paint();if(st.tr){const e=$(`#qpages [data-k="${sel}"]`);if(e)e.scrollIntoView({block:'center',behavior:'smooth'})}},
    ok=>{if(!qPlaying)return;if(ok&&s<114)return listen(s+1,1);hush();if(!ok)toast('The recitation could not play. Check your connection.')})}
function hush(){if(!qPlaying)return;qPlaying=false;stopList();$('#qPlay').textContent='▶';$('#qPlay').setAttribute('aria-label','Play from here')}
$('#qPlay').onclick=()=>{if(qPlaying){hush();return}const A=ayatOn(page),c=sel&&PG[sel]===page?sel.split(':').map(Number):A[0];listen(c[0],c[1])};

/* ---------- finding a place ---------- */
const plain=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9:\u0621-\u064a]/g,'').replace(/aa/g,'a').replace(/ee/g,'i').replace(/oo/g,'u');
/* the tab opens on the list of surahs; choosing one opens the mushaf there. The phone's back button returns to the list. */
window.reading=false;
function qView(pg){reading=pg;$('#qlist').hidden=pg;if(pg){place();redrawPages()}else{hush();sel=null;ayahBar();drawCont()}}
function openAt(p,k){if(!(history.state&&history.state.pg))history.pushState({pg:1},'');page=p;reading=true;$('#qlist').hidden=true;goPage(p,k)}
function drawCont(){const b=$('#qcont');if(!b||!PAGES)return;b.hidden=!st.page;if(st.page)b.innerHTML=`<small>Continue</small><b>${esc(M(surahOn(page))[1])}</b><span>Page ${page}</span>`}
const row=(go,n,a,b,c,play)=>`<li class="qr1"><button class="go1" data-go="${go}"><span class="n">${n}</span><span class="nm">${a}<small>${b}</small></span><span class="qr">${c}</span></button>${play?`<button class="pl" data-play="${play}" aria-label="Listen to ${a}">▶</button>`:''}</li>`;
function rows(q){const w=plain(q),m=/^(\d+):(\d+)$/.exec(w),n=/^\d+$/.test(w)?+w:0;let h='';
  if(m&&+m[1]<115&&+m[1]&&+m[2]&&+m[2]<=M(+m[1])[4]){const k=+m[1]+':'+ +m[2];return row(k,+m[1],`${esc(M(+m[1])[1])} ${+m[2]}`,`Page ${PG[k]}`,esc(M(+m[1])[3]),k)}
  if(n&&n<605)h+=row('p'+n,'',`Page ${n}`,esc(M(surahOn(n))[1]),'');if(n&&n<31)h+=row('p'+JUZ[n-1],'',`Juz ${n}`,`Page ${JUZ[n-1]}`,'');
  return h+META.filter(x=>!w||x[0]===n||(!n&&(plain(x[1]).includes(w)||plain(x[2]).includes(w)||plain(x[3]).includes(w)||OFTEN.some(o=>o[0]===x[0]&&plain(o[2]).includes(w))))).map(x=>row(x[0]+':1',x[0],esc(x[1]),`${esc(x[2])} · ${x[4]} ayat`,esc(x[3]),x[0]+':1')).join('')||'<li class="hint">Nothing by that name.</li>'}
$('#qlist').innerHTML=`<div class="qlh"><b>My Quran</b><button id="qSet" aria-label="Settings">⚙︎</button></div><button class="qcont" id="qcont" hidden></button><input class="find" type="search" placeholder="Surah, page, or 2:255" aria-label="Find a surah, page or ayah"><div class="chips">${OFTEN.map(o=>`<button data-go="${o[0]}:${o[1]}">${o[2]}</button>`).join('')}</div><ul class="list">${rows('')}</ul>`;
$('#qlist').oninput=e=>{if(PAGES)$('#qlist .list').innerHTML=rows(e.target.value)};
$('#qlist').onclick=e=>{if(e.target.closest('#qSet')){settingsSheet();return}if(!PAGES){toast('One moment, the Quran is loading.');return}
  if(e.target.closest('#qcont')){openAt(page);return}
  const l=e.target.closest('[data-play]');if(l){const[s,a]=l.dataset.play.split(':').map(Number);openAt(PG[s+':'+a]);listen(s,a);return}
  const b=e.target.closest('[data-go]');if(b){const g=b.dataset.go;g[0]==='p'?openAt(+g.slice(1)):openAt(PG[g],/:1$/.test(g)?null:g)}};
$('#qIdx').onclick=()=>{if(history.state&&history.state.pg)history.back();else qView(false)};
$('#qTr').onclick=()=>{st.tr=!st.tr;save();$('#qTr').setAttribute('aria-pressed',!!st.tr);redrawPages()};
$('#qAud').onclick=()=>audioSheet();

/* ---------- turning pages ---------- */
qp.onclick=e=>{if(e.target.closest('[data-again]')){redrawPages();return}
  const h=e.target.closest('[data-heart]');if(h){const[s,a]=h.dataset.heart.split(':').map(Number);reflectOn(s,a);return}
  const w=e.target.closest('[data-k]');if(qPlaying){if(w){const[s,a]=w.dataset.k.split(':').map(Number);listen(s,a)}return}
  sel=w&&w.dataset.k!==sel?w.dataset.k:null;paint();ayahBar()};
let qt;qp.onscroll=()=>{clearTimeout(qt);qt=setTimeout(()=>{if($('#qpane').hidden||!reading||!qp.clientWidth)return;const p=Math.min(604,Math.max(1,Math.round(-qp.scrollLeft/qp.clientWidth)+1));if(p!==page){page=p;st.page=p;save();if(!qPlaying){sel=null;ayahBar()}near()}},110)};
addEventListener('keydown',e=>{if($('#qpane').hidden||!reading||$('.sheet')||!$('#lesson').hidden||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowLeft'&&page<604){page++;place(true)}else if(e.key==='ArrowRight'&&page>1){page--;place(true)}else return;st.page=page;save();near()});
let rw=0;addEventListener('resize',()=>{if(qp.clientWidth&&qp.clientWidth!==rw){rw=qp.clientWidth;if(!reading)return;place();$$('#qpages .mpg').forEach(fit)}});
$('#qTr').setAttribute('aria-pressed',!!st.tr);
pagesP.then(()=>{qp.innerHTML='<div class="mpg"></div>'.repeat(604);rw=qp.clientWidth;font(1).catch(()=>{});font(page).catch(()=>{});drawCont()}).catch(()=>{$('#qlist .list').innerHTML='<li class="hint">The Quran could not load. Check your connection and open the app again.</li>';qp.innerHTML='<div class="mpg"><div class="mw">The Quran could not load. Check your connection and open the app again.</div></div>'});
