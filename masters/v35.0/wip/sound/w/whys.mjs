import { pathToFileURL } from 'node:url'; const T = process.argv[2], names = process.argv.slice(3);
const { chapterOf } = await import(pathToFileURL(T + '/tools/films/heard.mjs').href); const ch = chapterOf('e5c4');
for (const n of names) { console.log('== ' + n); for (const q of ch.filmLife[n].shots) console.log(String((+q.t).toFixed(1)).padStart(6), (q.only || 'both').padEnd(7), q.eyes ? 'eyes' : q.wide ? 'wide' : q.face ? 'face ' + q.face : q.over ? 'over ' + q.over + '>' + q.on : q.two ? 'two ' + q.two : q.with ? 'with ' + q.with : '?', '|', (q.why || '').slice(0, 170)); }
