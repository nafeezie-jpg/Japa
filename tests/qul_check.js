// Checks Qul's day files: links between nodes, lesson steps, and a meaning for every word tile.
// Usage: node tests/qul_check.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'qul');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const grab = name => { const a = html.indexOf('const ' + name + '='); const b = html.indexOf('};', a); return html.slice(a, b + 2); };
const GLOSS = eval('(' + grab('GLOSS').replace(/^const GLOSS=/, '').replace(/;$/, '') + ')');
const days = [];
global.QULDAY = (n, d) => { d.n = n; days.push(d); };
for (let n = 2; n <= 30; n++) {
  const f = path.join(root, 'days', 'd' + n + '.js');
  if (!fs.existsSync(f)) { console.log('missing file d' + n + '.js'); continue; }
  try { eval(fs.readFileSync(f, 'utf8')); } catch (e) { console.log('d' + n + ' does not load:', e.message); }
}
for (const d of days) Object.assign(GLOSS, d.gloss || {});
let issues = 0;
const bad = (d, m) => { issues++; console.log('Day ' + d.n + ': ' + m); };
const words = s => s && typeof s === 'object' && !Array.isArray(s) ? [...words(s.m), ...words(s.f)] : Array.isArray(s) ? s.flatMap(words) : [s];
for (const d of days) {
  for (const L of d.lessons || []) for (const [t, k] of L.steps) {
    const map = { rush: d.roots, match: d.match, frames: d.frames, scene: d.scenes, forge: d.forge }[t];
    if (!map || !(k in map)) bad(d, 'lesson "' + L.name + '" step ' + t + ' ' + k + ' not found');
  }
  for (const k in d.roots || {}) { const r = d.roots[k]; if (r.tiles.filter(t => t.ok).length !== 3) bad(d, 'root ' + k + ' needs exactly 3 real words'); }
  for (const k in d.match || {}) if (d.match[k].length !== 5) bad(d, 'match ' + k + ' should have 5 pairs');
  for (const k in d.forge || {}) for (const [v] of d.forge[k].q) if (!d.forge[k].verbs[v]) bad(d, 'forge verb ' + v + ' missing');
  for (const k in d.scenes || {}) {
    const S = d.scenes[k];
    if (!S.intro || !S.done) bad(d, 'scene ' + k + ' needs intro and done lines');
    if (!S.nodes[S.start]) bad(d, 'scene ' + k + ' start ' + S.start + ' missing');
    for (const id in S.nodes) {
      const n = S.nodes[id];
      const targets = [];
      for (const o of n.opts) {
        targets.push(...[].concat(o.next));
        for (const w of words(o.w)) if (!GLOSS[w]) bad(d, 'scene ' + k + '/' + id + ' no meaning for ' + w);
        for (const [w, why] of o.x || []) { if (!GLOSS[w]) bad(d, 'scene ' + k + '/' + id + ' no meaning for wrong tile ' + w); if (!why) bad(d, 'scene ' + k + '/' + id + ' wrong tile without reason'); }
        if (!o.g || !o.ic) bad(d, 'scene ' + k + '/' + id + ' option needs g and ic');
      }
      if (n.skip && n.skip.next) targets.push(n.skip.next);
      if (!n.skip) bad(d, 'scene ' + k + '/' + id + ' has no skip');
      for (const t of targets) if (t !== 'end' && !S.nodes[t]) bad(d, 'scene ' + k + '/' + id + ' goes to missing node ' + t);
      if (n.npc && (!n.npc.ar || !n.npc.en)) bad(d, 'scene ' + k + '/' + id + ' npc line incomplete');
    }
  }
  if (!d.finale) bad(d, 'no finale line');
}
console.log(days.length + ' day files checked. ISSUES: ' + (issues ? issues : 'none'));
