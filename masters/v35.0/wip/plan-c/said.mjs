import fs from 'node:fs'; import vm from 'node:vm';
const c={window:{}}; vm.createContext(c); vm.runInContext(fs.readFileSync('src/voicelines.js','utf8'),c); const V=c.window.__VOICE__;
const K=['ch1','ch2','ch3','ch4','ch5','e2c1','e2c2','e2c3','e2c4','e2c5','e3c2']; console.log(Object.keys(V), 'fields', [...new Set(V.LINES.flatMap(r=>Object.keys(r)))].join(' '));
const strip=(t)=>t.replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').trim();
for(const k of [...new Set(V.LINES.map(r=>r.ch))]){ const R=V.LINES.filter(r=>r.ch===k), W=R.filter(r=>strip(r.text)); const L=W.map(r=>strip(r.text).length).sort((a,b)=>b-a); console.log(k, 'rows',R.length,'with words',W.length,'over 95 chars',L.filter(n=>n>95).length,'longest',L.slice(0,4).join(' '),'who',[...new Set(R.map(r=>r.who))].join(',')); }
console.log(Object.entries(V.SPEAKERS).map(([a,b])=>a+' = '+b.name).join('\n'));
