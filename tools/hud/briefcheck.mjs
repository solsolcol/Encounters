/* briefcheck — EVERY MINIGAME'S INSTRUCTIONS, WITH ITS REAL WORDS, IN ITS WINDOW ON EVERY PAGE SIZE: does the window fit
   the page, is START whole and on the page, is anything of it cut (docs/HUD-LAYOUT-PLAN.md; v30.0, 8 Dec 2026, Chad's
   R93: "Are the mini instructions window and its animations broken? Check thoroughly").

     ENC_DIST=<build> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [SIZES=384x650,...] [SHOTS=1|all] [ONLY=e4c4:guardBrief,...] [DPR=2]
       sh tools/bslot.sh node tools/hud/briefcheck.mjs
     (SHOTS=1: a picture of every window that does not fit; SHOTS=all: of every window; ONLY: these chapters' keys alone;
      DPR: the pictures drawn at that many device pixels a point, for an eye)

   THE WORDS ARE TAKEN FROM THE SOURCE, never written here: every string a chapter holds under a key that says it is a
   briefing (`...brief...`, any case), read out of the chapter files themselves. Each is opened in a real briefing
   through the engine's own verb, on each page size, and measured: the window's box against the page, START's box
   against the window and the page, whether the window has more inside than it shows. One line a case, written as it
   comes; a run stopped goes on from the next case; a case has a hard limit. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { LAUNCH, DIR } from '../../testlib.mjs';
import { openPlay, steady, HOME } from './states.mjs';
import { nightMap } from './nightmap.mjs';
const OUT = process.env.OUT || '/tmp/briefcheck'; fs.mkdirSync(OUT, { recursive: true });
const touch = (process.env.CTX || 'phone') !== 'desk';
const SIZES = (process.env.SIZES || (touch ? '384x650,384x704,375x553,320x568,360x640,390x844,740x340' : '1280x720,800x600')).split(',').map(s => s.split('x').map(Number));
const SHOTS = process.env.SHOTS === '1' || process.env.SHOTS === 'all', SHOTS_ALL = process.env.SHOTS === 'all', CASE_MS = +(process.env.CASE_MS || 45000);
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
/* every briefing a chapter holds: `<something>brief<something>: '<words>'` in the chapter files */
const chapDir = path.join(DIR, 'src', 'chapters');
const files = fs.readdirSync(chapDir, { recursive: true }).map(String).filter(f => f.endsWith('.js')).sort();
const TEXTS = [];
for (const f of files) {
  const src = fs.readFileSync(path.join(chapDir, f), 'utf8'), ch = path.basename(f, '.js');
  const re = /([A-Za-z0-9_$]*[Bb]rief[A-Za-z0-9_$]*)\s*:\s*('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)/g;
  for (let m; (m = re.exec(src));) {
    let s; try { s = (new Function('return ' + m[2]))(); } catch (e) { continue; }
    if (typeof s !== 'string' || s.length < 20) continue;
    /* (the chapter card's own description is `brief` at the chapter's top level: a card, not a minigame's window. It is
       read all the same: the longest words are the hardest case for the window, whoever's they are) */
    TEXTS.push({ ch, key: m[1], text: s });
  }
}
/* (v33.0, build 131: the night's map, the engine's ninety-ninth seam: a briefing that is a road of rows (main.js evMapLay),
   episode 5 chapter 5's card at the night's end, its rows at their longest, its words from the chapter file as every
   briefing's are: tools/hud/nightmap.mjs, which STOPS where a word is not found. Until 24 Dec 2026 the reader was here, named
   two of the chapter's keys as they had been, printed one line when they were gone and went on without the map) */
{ const q = nightMap(chapDir); TEXTS.push({ ch: 'e5c5', key: 'nightMap', text: q.text, map: q.map, go: q.go, label: q.label }); }
const file = path.join(OUT, (touch ? 'phone' : 'desk') + '.jsonl');
const done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { if (!l.trim()) continue; try { const r = JSON.parse(l); done.add(r.ch + '|' + r.key + '|' + r.n); } catch { } }
const seen = new Map(); for (const t of TEXTS) { const k = t.ch + '|' + t.key; t.n = (seen.get(k) || 0); seen.set(k, t.n + 1); }
const todo = TEXTS.filter(t => !done.has(t.ch + '|' + t.key + '|' + t.n) && (!ONLY || ONLY.has(t.ch + ':' + t.key)));
console.log(`${TEXTS.length} briefing texts in ${new Set(TEXTS.map(t => t.ch)).size} chapters; ${todo.length} to run, ${done.size} on disk; ${SIZES.length} page sizes each`);
if (!todo.length) process.exit(0);
const b = await chromium.launch(LAUNCH), errs = [];
const p = await openPlay(b, touch, errs, +(process.env.DPR || 1));   // (BARS=<px>: the page a browser with bars leaves, tools/hud/pagebars.mjs)
await steady(p);
const run = (js, arg) => p.evaluate(([js, arg]) => { const E = window.__enc, K = E.kit; return (new Function('E', 'K', 'arg', js))(E, K, arg); }, [js, arg]);
const [w0, h0] = touch ? HOME.phone : HOME.desk;
let n = 0;
for (const t of todo) {
  const one = (async () => {
    await run(`K.abortEvent();`);
    await p.waitForFunction(() => !window.__enc.kit.eventActive(), null, { timeout: 15000, polling: 100 }).catch(() => { });
    if (t.map) await run(`window.__briefEv = K.event({ kind: 'guard', label: arg.label, demo: 'night', brief: arg.text, briefButton: arg.go, map: arg.map });`, t);
    else await run(`window.__briefEv = K.event({ kind: 'timed', open: 600, close: 900, label: 'HOW IT IS PLAYED', brief: arg });`, t.text);
    await p.waitForFunction(() => { const e = window.__enc.kitDebug().event || {}; return e.started && e.briefing; }, null, { timeout: 20000, polling: 100 });
    const rec = { ch: t.ch, key: t.key, n: t.n, len: t.text.length, lines: t.text.split('\n').length, sizes: [] };
    for (const [w, h] of SIZES) {
      await p.setViewportSize({ width: w, height: h });
      await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      const m = await p.evaluate(() => {
        const panel = document.querySelector('#event .evpanel'), btn = document.getElementById('evBtn'), pr = document.getElementById('evPrompt');
        const keep = panel.style.animation; panel.style.animation = 'none';
        const P = panel.getBoundingClientRect(), B = btn.getBoundingClientRect(), T = pr.getBoundingClientRect(), W = innerWidth, H = innerHeight, r1 = (v) => Math.round(v * 10) / 10;
        const cs = getComputedStyle(panel);
        /* (does a window that holds more than it shows SAY SO: the game's own mark, over this window's foot) */
        const cue = [...document.querySelectorAll('.winCue.on')].map(c => c.getBoundingClientRect()).some(c => Math.abs(c.bottom - Math.min(P.bottom, H)) < 6 && c.left < P.right - 4 && c.right > P.left + 4);
        const out = { cue, k: window.__enc.hudScale ? window.__enc.hudScale().k : 1, page: [W, H], panel: [r1(P.left), r1(P.top), r1(P.width), r1(P.height)], start: [r1(B.left), r1(B.top), r1(B.width), r1(B.height)],
          words: [r1(T.left), r1(T.top), r1(T.width), r1(T.height)], fs: parseFloat(getComputedStyle(pr).fontSize),
          offTop: r1(Math.max(0, -P.top)), offFoot: r1(Math.max(0, P.bottom - H)), offSide: r1(Math.max(0, -P.left, P.right - W)),
          startOff: r1(Math.max(0, B.bottom - H, -B.top)), startOut: r1(Math.max(0, B.bottom - P.bottom, P.top - B.top)),
          scrolls: panel.scrollHeight > panel.clientHeight + 1 || panel.scrollWidth > panel.clientWidth + 1, overflow: cs.overflowY,
          wordsOut: r1(Math.max(0, T.bottom - P.bottom, P.top - T.top, T.right - P.right, P.left - T.left)), wordsOverStart: r1(Math.max(0, T.bottom - B.top)) };
        panel.style.animation = keep; return out;
      });
      m.bad = m.offTop > 0.5 || m.offFoot > 0.5 || m.offSide > 0.5 || m.wordsOverStart > 0.5 || (m.scrolls ? !m.cue : m.startOff > 0.5 || m.startOut > 0.5 || m.wordsOut > 0.5);
      /* (a window that scrolls and says so is not a fault: START is then reached by scrolling, as in every window (main.js evWinFit);
         it is counted and listed apart, so a window that begins to scroll is seen the day it does) */
      if (SHOTS && (m.bad || SHOTS_ALL)) { m.shot = `${touch ? 'p' : 'd'}_${t.ch}_${t.key}_${t.n}_${w}x${h}.png`; await p.waitForTimeout(450); await p.screenshot({ path: path.join(OUT, m.shot) }); }
      rec.sizes.push(m);
    }
    return rec;
  })();
  let rec;
  try { rec = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('dnf')), CASE_MS))]); }
  catch (e) {
    if (!b.isConnected()) { console.log('the browser is gone after ' + n + ' case(s): stopped. Start it again to go on from here.'); process.exit(3); }
    rec = { ch: t.ch, key: t.key, n: t.n, len: t.text.length, dnf: String(e.message).slice(0, 120), sizes: [] };
  }
  fs.appendFileSync(file, JSON.stringify(rec) + '\n'); n++;
  if (n % 10 === 0) console.log(`${n}/${todo.length} texts`);
}
await run(`K.abortEvent();`).catch(() => { });
await p.setViewportSize({ width: w0, height: h0 });
/* the verdict, read back from what is on disk */
const rows = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
let bad = 0, scrolled = 0;
for (const r of rows) {
  for (const m of r.sizes) if (!m.bad && m.scrolls) { scrolled++; console.log(`  scrolls, and says so: ${r.ch} ${r.key} on ${m.page[0]}x${m.page[1]}`); }
  if (r.dnf) { console.log(`${r.ch} ${r.key}: did not finish (${r.dnf})`); bad++; continue; }
  for (const m of r.sizes) if (m.bad) { bad++;
    console.log(`${r.ch} ${r.key} (${r.len} letters) on ${m.page[0]}x${m.page[1]}: window ${m.panel[2]}x${m.panel[3]} at y ${m.panel[1]}` + (m.offTop ? `, ${m.offTop}px above the page` : '') + (m.offFoot ? `, ${m.offFoot}px below the page` : '')
      + (m.offSide ? `, ${m.offSide}px past a side` : '') + (m.startOff ? `, START ${m.startOff}px off the page` : '') + (m.startOut ? `, START ${m.startOut}px out of its window` : '') + (m.scrolls ? ', the window holds more than it shows' : '')
      + (m.wordsOut ? `, the words ${m.wordsOut}px out of the window` : '') + (m.wordsOverStart ? `, the words ${m.wordsOverStart}px over START` : '')); }
}
console.log(`${rows.length} texts x ${SIZES.length} page sizes read; cases where the window does not fit: ${bad}; that scroll and say so: ${scrolled}; page errors: ${errs.length ? errs.join(' | ') : 'none'}`);
await b.close(); process.exit(bad || errs.length ? 1 : 0);     // (24 Dec 2026: it had always said 0, whatever it found)
