/* what lates.mjs has to be told of episode 5 chapter 3: where its three people's heads, its lines and its own words about their faces are (fromfolk.mjs reads those out of the chapter). Its films' times are e5c3.json (lates/times.mjs) */
import fs from 'node:fs'; import { fromFolk } from './fromfolk.mjs';
export const source = 'src/chapters/e5/e5c3.js', lines = 'assets/faces-e5c3.json', heads = Object.fromEntries(Object.entries({ desmond: 'p53desmondhf.glb', lily: 'p53lilyhf.glb', pim: 'p53pimhf.glb' }).filter(([, f]) => fs.existsSync(new URL('../../../assets/' + f, import.meta.url)))), key = (w) => heads[w].slice(0, -4);
export const timed = ['open', 'door', 'lift', 'endA', 'endB', 'endC', 'endD'], film = (id) => /^end/.test(id) ? id[3] : id;
/* what Desmond says in play, in the order it is heard */
const SAID = /^(ds53(k1|u1|u2|f1|b1|b2|b3|b4))$/; export const playLines = (src, w) => (w === 'desmond' ? [...new Set([...src.matchAll(/(?:say|sayFrom|backSay|queueLine)\((?:P, )?'(ds53\w+)'/g)].map(m => m[1]))].filter(k => SAID.test(k)) : []);
export const asks = (R) => fromFolk({ what: 'e5c3', from: 'const FACED53 = [', to: '/* (by this name the standing motion check reads every face of a chapter', play: heads.desmond ? { desmond: 1 } : {},
  give: { FULL53: (n) => (heads[n] || n + '.none').slice(0, -4), DATA: { assets: ['p53faces'] }, LIFE53: {}, noseDark() {}, PITS53: {}, foldLit() {}, phase: 'knock' } }, R);
