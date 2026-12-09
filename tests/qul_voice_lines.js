// Collect Jamila's new spoken lines (key lines first) and price them.
const fs=require('fs'),path=__dirname+'/../qul/';
const idx=JSON.parse(fs.readFileSync(path+'voice/index.json'));
const spokenOf=t=>{const keep=[];for(const x of String(t).split(/(?<=[.!?])\s+/)){if(/[؀-ۿ]/.test(x))break;keep.push(x)}
  return keep.join(' ').replace(/\(.*?\)/g,'').replace(/[\u{1F000}-\u{1FFFF}☀-➿️]/gu,'').trim()};
const days=[];global.QULDAY=(n,d)=>{d.n=n;days.push(d)};
for(let n=2;n<=30;n++)eval(fs.readFileSync(path+'days/d'+n+'.js','utf8'));
const html=fs.readFileSync(path+'index.html','utf8');
const a=html.indexOf('const J={'),b=html.indexOf('\n};',a)+3;
const J=eval('('+html.slice(a,b).replace(/^const J=/,'').replace(/;\s*$/,'')+')');
const rows=[],seen=new Set(Object.keys(idx));
const add=(t,cat,day)=>{const x=spokenOf(t);if(!x||seen.has(x))return;seen.add(x);rows.push({cat,day,text:x})};
for(const t of J.locked)add(t,'locked',0);
for(const d of days){
  for(const k in d.scenes){add(d.scenes[k].intro,'intro',d.n)}
  for(const k in d.scenes){add(d.scenes[k].done,'done',d.n)}
  add(d.finale,'finale',d.n);
  for(const k in d.roots)for(const q of Object.values(d.roots[k].quips||{}))add(q,'quip',d.n);
}
const key=rows.length;
for(const d of days)for(const k in d.scenes)for(const id in d.scenes[k].nodes)for(const o of d.scenes[k].nodes[id].opts)if(o.say)add(o.say,'say',d.n);
const say=rows.length-key;
for(const d of days)for(const k in d.scenes)for(const id in d.scenes[k].nodes){const sk=d.scenes[k].nodes[id].skip;if(sk)add('🤞 '+sk.t,'skip',d.n)}
const sum=f=>rows.filter(f).reduce((s,r)=>s+r.text.length,0);
console.log('key lines',key,'chars',sum(r=>['locked','intro','done','finale','quip'].includes(r.cat)));
console.log('say lines',say,'chars',sum(r=>r.cat==='say'));
console.log('skip lines',rows.length-key-say,'chars',sum(r=>r.cat==='skip'));
fs.writeFileSync('newlines.json',JSON.stringify(rows,null,1));
