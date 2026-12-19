/* One way to share across every game: a picture card, sent through the phone's own share sheet
   (WhatsApp, Instagram, Messages, anything), with one short line and the game's link as the caption,
   so people who see it can tap straight into the game. If the phone cannot share files, the card downloads. */
(function(){
  const FONT = '"Big Shoulders Display", Impact, sans-serif';
  function ensureFont(){
    if(!document.getElementById('nyhl-share-font')){
      const st = document.createElement('style'); st.id = 'nyhl-share-font';
      st.textContent = '@font-face{font-family:"Big Shoulders Display";font-weight:900;font-display:swap;src:url(/fonts/big-shoulders-display-latin-900-normal.woff2) format("woff2")}';
      document.head.appendChild(st);
    }
    try{ return Promise.race([document.fonts.load('900 80px "Big Shoulders Display"'), new Promise(r => setTimeout(r, 1200))]); }catch(e){ return Promise.resolve(); }
  }
  function wrap(x, text, cx, y, maxW, lh, draw){
    const words = String(text).split(/\s+/); let line = '';
    for(const w of words){
      const t = line ? line + ' ' + w : w;
      if(x.measureText(t).width > maxW && line){ if(draw) x.fillText(line, cx, y); y += lh; line = w; } else line = t;
    }
    if(line){ if(draw) x.fillText(line, cx, y); y += lh; }
    return y;
  }
  /* o: {game, emoji, title, lines:[], url, bg, bg2, ink, dim, accent, file} */
  async function makeCard(o){
    await ensureFont();
    const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bg); g.addColorStop(1, o.bg2 || o.bg);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // faint ticket perforation near the bottom
    x.strokeStyle = 'rgba(255,255,255,.18)'; x.setLineDash([14, 12]); x.lineWidth = 3;
    x.beginPath(); x.moveTo(70, H - 230); x.lineTo(W - 70, H - 230); x.stroke(); x.setLineDash([]);
    x.fillStyle = o.bg2 || o.bg; [[0, H - 230], [W, H - 230]].forEach(([cx, cy]) => { x.beginPath(); x.arc(cx, cy, 34, 0, 7); x.fill(); });
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    // measure the body, then draw it centred in the space above the stub
    const body = draw => {
      let y = 0;
      if(o.emoji){ x.font = '150px system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif'; if(draw) x.fillText(o.emoji, W / 2, y + 150); y += 200; }
      x.fillStyle = o.accent; x.font = `900 46px ${FONT}`; if(draw) x.fillText(o.game, W / 2, y + 46); y += 90;
      const ts = o.title.length > 60 ? 64 : o.title.length > 30 ? 80 : 104;
      x.fillStyle = o.ink; x.font = `900 ${ts}px ${FONT}`; y = wrap(x, o.title, W / 2, y + ts * .92, W - 160, ts, draw) + 20;
      x.fillStyle = o.dim || o.ink; x.font = '500 40px system-ui, sans-serif';
      for(const l of (o.lines || []).filter(Boolean)) y = wrap(x, l, W / 2, y + 40, W - 200, 54, draw) + 6;
      return y;
    };
    const hgt = body(false), top = Math.max(80, (H - 230 - hgt) / 2);
    x.save(); x.translate(0, top); x.fillStyle = o.ink; body(true); x.restore();
    // stub: where to play
    x.fillStyle = o.dim || o.ink; x.font = '500 34px system-ui, sans-serif'; x.fillText('Play free at', W / 2, H - 150);
    x.fillStyle = o.accent; x.font = `900 64px ${FONT}`; x.fillText(o.url.replace(/^https?:\/\//, '').replace(/\/$/, ''), W / 2, H - 80);
    return await new Promise(r => cv.toBlob(b => r(b), 'image/png'));
  }
  /* shares the card; returns 'shared' | 'saved' | 'cancelled' | 'failed' */
  async function shareCard(o){
    try{
      const blob = await makeCard(o), name = (o.file || 'my-card') + '.png';
      const file = new File([blob], name, {type: 'image/png'});
      const caption = (o.caption ? o.caption + ' ' : '') + o.url;
      if(navigator.canShare && navigator.canShare({files: [file]})){
        try{ await navigator.share({files: [file], text: caption}); return 'shared'; }
        catch(e){ if(e && e.name === 'AbortError') return 'cancelled'; }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      return 'saved';
    }catch(e){ return 'failed'; }
  }
  window.NYHLShare = { makeCard, shareCard };
})();
