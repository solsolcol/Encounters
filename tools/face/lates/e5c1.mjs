/* what lates.mjs has to be told of episode 5 chapter 1: where its moving heads, its lines and its own words about their faces are (fromfolk.mjs reads those out of the chapter). Its films' times are e5c1.json (lates/times.mjs) */
import fs from 'node:fs'; import { fromFolk } from './fromfolk.mjs';
export const source = 'src/chapters/e5/e5c1.js', lines = 'assets/faces-e5c1.json', heads = Object.fromEntries(Object.entries({ pho: 'phohf.glb', grace: 'p51gracehf.glb', marcus: 'p51marcushf.glb' }).filter(([, f]) => fs.existsSync(new URL('../../../assets/' + f, import.meta.url)))), key = (w) => heads[w].slice(0, -4);
export const timed = ['open', 'keepsake', 'cord', 'home', 'endA', 'endB', 'endC', 'endD'], film = (id) => /^end/.test(id) ? id[3] : id;
export const playLines = (src, w) => { const c = { pho: 'ph', grace: 'gr', marcus: 'mk' }[w]; return [...new Set([...src.matchAll(new RegExp("(?:say\\w*|queueLine)\\('(" + c + "51\\w+)'", 'g'))].map(m => m[1]))]; };
export const asks = (R) => fromFolk({ what: 'e5c1', from: 'const FACED51 = [', to: '/* (by this name the standing motion check reads every face of a chapter', play: { pho: 1 },
  give: { have: (k) => k === 'p51faces' || Object.values(heads).some(f => f === k + '.glb'), phoStand: null, phoLook: {}, FILMS1: {}, END2: { frame() {} }, F2: {}, EN2: {}, OP51: {}, KS51: {}, CD51: {}, HM51: {} } }, R);
