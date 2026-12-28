/* what lates.mjs has to be told of episode 5 chapter 2: where its two moving heads, their lines and its own words about his face are (fromfolk.mjs reads those out of the chapter). Its films' times are e5c2.json (lates/times.mjs) */
import { fromFolk } from './fromfolk.mjs';
export const source = 'src/chapters/e5/e5c2.js', lines = 'assets/faces-e5c2.json', heads = { darren: 'p52darrenhf.glb', pho: 'phohf.glb' }, key = (w) => heads[w].slice(0, -4);
export const timed = ['open', 'turn', 'call', 'teach', 'endA', 'endB', 'endC', 'endD'], film = (id) => /^end/.test(id) ? id[3] : id;
/* what he says in play, in the order it is heard */
export const playLines = (src, w) => (w === 'darren' ? [...new Set([...src.matchAll(/(?:sayDarren|say|sayLine|queueLine)\('(dr52\w+)'/g)].map(m => m[1]))] : []);
export const asks = (R) => fromFolk({ what: 'e5c2', from: "const FACED52 = ", to: 'const faceOf = FACES52', play: { darren: 1 },
  give: { FULL52: 'p52darrenhf', LIFE52: {}, phoLook: {}, OP52: {}, TN52: {}, CL52: {}, TC52: {}, EYES: { want: false }, phase: 'close', things: {}, SPOT: { coffee: { x: 0.6, y: 1.0, z: 0.5 } }, TABLE: { x: 0.4, top: 0.75, z: 0.6 }, COUNTER: { top: 1.0 }, SHELF: { x: -1.2 }, LANE: { z1: 2.0 } } }, R);
