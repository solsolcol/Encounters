// voices.mjs: who speaks, in which chapters, how many lines and seconds (from src/voicelines.js itself)
import fs from 'fs'; import vm from 'vm';
const R='/home/user/Encounters/'; const w={}; const ctx={window:w}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(R+'src/voicelines.js','utf8'),ctx);
const {SPEAKERS,LINES,CHAPTERS}=w.__VOICE__;
console.log('row keys', Object.keys(LINES[0]||{}), 'lines', LINES.length||Object.keys(LINES).length);
const arr=Array.isArray(LINES)?LINES:Object.entries(LINES).map(([id,v])=>({id,...v}));
const T={}; for(const l of arr){ const who=l.who||l.by||l.speaker; const ch=l.ch||l.chapter||l.in; T[who]=T[who]||{lines:0,secs:0,ch:{}}; T[who].lines++; T[who].secs+=+(l.secs||0); const c=String(ch); T[who].ch[c]=T[who].ch[c]||[0,0]; T[who].ch[c][0]++; T[who].ch[c][1]+=+(l.secs||0); }
const rows=Object.entries(T).sort((a,b)=>b[1].secs-a[1].secs);
for(const [k,v] of rows) console.log(k.padEnd(14), String(v.lines).padStart(4), v.secs.toFixed(0).padStart(6)+'s', (SPEAKERS[k]?SPEAKERS[k].name:'?').slice(0,70), '|', Object.entries(v.ch).map(([c,x])=>c+':'+x[0]+'/'+x[1].toFixed(0)+'s').join(' '));
fs.writeFileSync('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/voices.json', JSON.stringify({SPEAKERS,rows:arr,CHAPTERS,T},null,1));
const un=Object.keys(SPEAKERS).filter(k=>!T[k]); console.log('speakers with no line:', un.join(' '));
