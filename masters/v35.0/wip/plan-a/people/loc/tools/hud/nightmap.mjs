/* nightmap — THE NIGHT'S MAP AT ITS LONGEST, ITS WORDS READ FROM THE CHAPTER (the engine's ninety-ninth seam: a briefing that
   is a road of rows, main.js evMapLay; episode 5 chapter 5's card at the night's end). The hardest window the game's
   instructions have: seven rows, a road not taken under three of them. Used by tools/hud/briefcheck.mjs (every briefing in
   its window) and states.mjs (the sweep's `ev_nightMap_brief`).
   A WORD THAT IS NOT FOUND STOPS THE CHECK. Until 24 Dec 2026 the reader named the chapter's keys as they were on 20 Dec and,
   when two of them were renamed two days later, printed one line and went on without the map: every run since then said
   "all fit" and had never opened it (docs/HUD-CODEREVIEW.md section 3c, L27). */
import fs from 'node:fs';
import path from 'node:path';
export function nightMap(chapDir) {
  const src = fs.readFileSync(path.join(chapDir, 'e5', 'e5c5.js'), 'utf8');
  const w = (k) => { const m = new RegExp('\\b' + k + "\\s*:\\s*('(?:[^'\\\\\\n]|\\\\.)*')").exec(src); return m ? (new Function('return ' + m[1]))() : null; };
  const answers = [...src.matchAll(/\{ k: '([A-D])', text: ('(?:[^'\\\n]|\\.)*')/g)].map(m => (new Function('return ' + m[2]))());
  const need = ['mapRoom', 'mapDoor', 'mapFall', 'mapAnswer', 'mapHer', 'mapPlayed', 'mapBlack', 'mapScores', 'mapMoved', 'mapHelloNote', 'pickHello',
                'pickQuiet', 'pickTruth', 'pickPipes', 'mothPipes', 'mapFell', 'herCalm', 'herShaken', 'herAfraid', 'cardBlack', 'cardRankBest', 'cardGo'];
  const W = Object.fromEntries(need.map(k => [k, w(k)])), gone = need.filter(k => typeof W[k] !== 'string');
  if (gone.length || answers.length !== 4) throw new Error(`the night's map: ${gone.length ? 'no word in e5c5.js under ' + gone.join(', ') : answers.length + ' answers found in e5c5.js, not 4'}. Mend tools/hud/nightmap.mjs to the chapter's keys (its nightCard)`);
  const label = (/\bcardTitle:\s*'([^']*)',\s*cardGo/.exec(src) || [])[1] || 'THE NIGHT';   // (the chapter's own title is a `cardTitle` too: the card's stands beside its button's word)
  const long = (a) => a.reduce((x, y) => (y.length > x.length ? y : x)), answer = long(answers);
  /* (its rows as the chapter's nightCard lays them, each at its longest: his Hello and what it changed, the pipes and what they
     changed, the fall, the longest answer with the other three locked under it, Cheryl, how he played, the blackout) */
  const map = [
    { what: W.mapRoom, took: W.pickHello, not: W.pickQuiet, note: W.mapHelloNote, good: true },
    { what: W.mapDoor, took: W.pickPipes, not: W.pickTruth, note: W.mothPipes, good: true },
    { what: W.mapFall, took: W.mapFell, good: false },
    { what: W.mapAnswer, took: answer, not: answers.filter(x => x !== answer), good: true },
    { what: W.mapHer, took: long([W.herCalm, W.herShaken, W.herAfraid]) },
    { what: W.mapPlayed, took: W.mapScores.replace('{e}', '5').replace('{a}', '100').replace('{q}', '2').replace('{m}', '3').replace('{v}', '2') + ' ' + W.mapMoved.replace('{n}', '2'), good: false },
    { what: W.mapBlack, took: W.cardBlack, good: false }];
  return { label, text: W.cardRankBest.replace('{r}', 'B').replace('{b}', 'A'), go: W.cardGo, map };
}
