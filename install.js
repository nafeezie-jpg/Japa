/* Save to phone: one helper for every page. window.showInstall() opens a sheet that does the job
   in one tap where the browser allows it (Android Chrome, Edge, Samsung), and otherwise shows
   picture steps made for the exact browser the person is using. */
(function(){
  let evt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); evt = e; document.dispatchEvent(new Event('install-ready')); });
  window.addEventListener('appinstalled', () => { evt = null; close(); track('installed'); });

  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);
  const inApp = /FBAN|FBAV|Instagram|Line\/|Snapchat|TikTok|musical_ly|Twitter|LinkedInApp|GSA\//.test(ua);
  const browser = isIOS ? (/CriOS/.test(ua) ? 'chrome' : /FxiOS/.test(ua) ? 'firefox' : /EdgiOS/.test(ua) ? 'edge' : 'safari')
                        : /SamsungBrowser/.test(ua) ? 'samsung' : /Firefox/.test(ua) ? 'firefox' : /OPR\//.test(ua) ? 'opera' : 'chrome';
  const standalone = () => { try{ return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }catch(e){ return false; } };
  function track(n){ try{ window.goatcounter && window.goatcounter.count && window.goatcounter.count({path:'install-'+n, title:n, event:true}); }catch(e){} }

  /* small pictures of the buttons people have to find */
  const I = {
    share: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-2"/><path d="M12 3v12M8 7l4-4 4 4"/></svg>',
    add: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
    more: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    kebab: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
    safari: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor"/></svg>'
  };
  const step = (icon, html) => `<li><span class="ii-ic">${icon}</span><span>${html}</span></li>`;
  const b = t => `<b>${t}</b>`;

  function steps(){
    if(isIOS && inApp) return { lead: 'This page is open inside another app, which cannot save it. Open it in Safari first. It takes a few seconds.',
      list: [ step(I.more, `Tap the ${b('•••')} or ${b('share')} button of this app.`), step(I.safari, `Choose ${b('Open in Safari')} (or Open in browser).`), step(I.add, `Then tap ${b('Save the games to my phone')} again.`) ], copy: true };
    if(isIOS && browser === 'safari') return { lead: 'Three taps and the games sit on your home screen like an app.',
      list: [ step(I.share, `Tap the ${b('Share')} button. It is at the bottom of the screen or beside the address bar. If you only see ${b('•••')}, tap that first, then ${b('Share')}.`),
              step(I.add, `Scroll down the list and tap ${b('Add to Home Screen')}.`),
              step(I.phone, `Tap ${b('Add')} at the top right. Done. Look for the Landed icon on your home screen.`) ] };
    if(isIOS) return { lead: 'Three taps and the games sit on your home screen like an app.',
      list: [ step(I.share, `Tap the ${b('Share')} button ${browser === 'chrome' ? 'in the address bar at the top' : 'in the menu'}.`),
              step(I.add, `Tap ${b('Add to Home Screen')}. If you do not see it, tap ${b('More')} or scroll.`),
              step(I.phone, `Tap ${b('Add')}. Done. Look for the Landed icon on your home screen.`) ],
      note: `If ${b('Add to Home Screen')} is missing, open this page in Safari and try again.`, copy: true };
    if(isAndroid && browser === 'samsung') return { lead: 'Three taps and the games sit on your home screen like an app.',
      list: [ step(I.menu, `Tap the ${b('menu')} button (three lines) at the bottom right.`), step(I.add, `Tap ${b('Add page to')}, then ${b('Home screen')}.`), step(I.phone, `Tap ${b('Add')}. Done.`) ] };
    if(isAndroid) return { lead: 'Three taps and the games sit on your home screen like an app.',
      list: [ step(I.kebab, `Tap the ${b('⋮')} menu at the top right of the browser.`), step(I.add, `Tap ${b('Add to Home screen')} or ${b('Install app')}.`), step(I.phone, `Tap ${b('Install')} or ${b('Add')}. Done. Look for the Landed icon.`) ],
      note: inApp ? `If you do not see the menu, open this page in Chrome first.` : '', copy: inApp };
    return { lead: 'Open nowyouhavelanded.com on your phone and tap Save to my phone there. On a computer, look for the install icon at the right of the address bar.', list: [], copy: true };
  }

  let sheet = null;
  function close(){ if(sheet){ sheet.classList.remove('on'); const s = sheet; setTimeout(() => s.remove(), 250); sheet = null; } }
  function css(){
    if(document.getElementById('ii-css')) return;
    const st = document.createElement('style'); st.id = 'ii-css';
    st.textContent = `.ii-bg{position:fixed;inset:0;z-index:99;background:#0008;display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}
.ii-bg.on{opacity:1}.ii{width:min(560px,100%);max-height:90vh;overflow:auto;background:#fffaf0;color:#1d2230;border-radius:24px 24px 0 0;padding:22px 20px calc(22px + env(safe-area-inset-bottom));transform:translateY(30px);transition:transform .25s;font:16px/1.5 Rubik,system-ui,sans-serif}
.ii-bg.on .ii{transform:none}.ii h3{margin:0 0 6px;font:800 22px/1.15 system-ui,sans-serif}.ii p{margin:0 0 14px;color:#4a5060}
.ii ol{list-style:none;margin:0 0 14px;padding:0;counter-reset:s}.ii li{display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:16px;background:#fff;border:1.5px solid #efe3c4;margin-bottom:8px;counter-increment:s}
.ii li::before{content:counter(s);flex:none;width:26px;height:26px;border-radius:50%;background:#1d2a5c;color:#ffcf3f;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:14px;margin-top:1px}
.ii-ic{flex:none;width:40px;height:40px;border-radius:12px;background:#eef1fb;color:#1a5bd6;display:flex;align-items:center;justify-content:center}
.ii-row{display:flex;gap:8px;flex-wrap:wrap}.ii button{min-height:48px;border-radius:14px;border:0;padding:0 18px;font:700 16px Rubik,system-ui,sans-serif;cursor:pointer}
.ii .ii-go{background:#ffcf3f;color:#1c1403;flex:1}.ii .ii-x{background:#eceae4;color:#1d2230}.ii .ii-note{font-size:14px;color:#6b6f7a;margin:-4px 0 14px}`;
    document.head.appendChild(st);
  }

  window.showInstall = async function(){
    track('open-' + (isIOS ? 'ios-' : isAndroid ? 'android-' : 'desktop-') + browser + (inApp ? '-inapp' : ''));
    if(standalone()){ return toastish('The games are already on your phone. You opened them from your home screen.'); }
    if(evt){ try{ evt.prompt(); const r = await evt.userChoice; track(r && r.outcome || 'prompt'); evt = null; return; }catch(e){} }
    css(); close();
    const s = steps();
    sheet = document.createElement('div'); sheet.className = 'ii-bg';
    sheet.innerHTML = `<div class="ii" role="dialog" aria-modal="true" aria-labelledby="ii-t"><h3 id="ii-t">Save the games to your phone</h3><p>${s.lead}</p>
      ${s.list.length ? `<ol>${s.list.join('')}</ol>` : ''}${s.note ? `<p class="ii-note">${s.note}</p>` : ''}
      <div class="ii-row">${s.copy ? '<button class="ii-go" data-copy>Copy the link</button>' : ''}<button class="${s.copy ? 'ii-x' : 'ii-go'}" data-close>${s.copy ? 'Close' : 'Got it'}</button></div></div>`;
    document.body.appendChild(sheet); requestAnimationFrame(() => sheet.classList.add('on'));
    sheet.addEventListener('click', e => { if(e.target === sheet || e.target.closest('[data-close]')) close(); });
    const cp = sheet.querySelector('[data-copy]');
    if(cp) cp.onclick = async () => { try{ await navigator.clipboard.writeText('https://nowyouhavelanded.com/'); cp.textContent = 'Copied ✓'; }catch(e){ cp.textContent = 'nowyouhavelanded.com'; } };
    sheet.querySelector('[data-close]').focus();
    document.addEventListener('keydown', function k(e){ if(e.key === 'Escape'){ close(); document.removeEventListener('keydown', k); } });
  };
  function toastish(t){ css(); close(); sheet = document.createElement('div'); sheet.className = 'ii-bg';
    sheet.innerHTML = `<div class="ii" role="dialog" aria-modal="true"><h3>All set</h3><p>${t}</p><div class="ii-row"><button class="ii-go" data-close>Great</button></div></div>`;
    document.body.appendChild(sheet); requestAnimationFrame(() => sheet.classList.add('on'));
    sheet.addEventListener('click', e => { if(e.target === sheet || e.target.closest('[data-close]')) close(); }); }
  /* opening any game clears the red number on the home-screen icon */
  async function clearBadge(){
    try{ if(navigator.clearAppBadge) await navigator.clearAppBadge(); }catch(e){}
    try{ const c = await caches.open('nyhl-prefs'); await c.put('/__badge', new Response('{"n":0}', {headers:{'Content-Type':'application/json'}})); }catch(e){}
  }
  clearBadge();
  document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible') clearBadge(); });
  window.installInfo = { isIOS, isAndroid, inApp, browser, standalone, ready: () => !!evt };
})();
