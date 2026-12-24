/* hudmotion — DOES ANYTHING THE PLACING LOGIC PUT SOMEWHERE MOVE AGAIN AFTER IT IS FIRST DRAWN? (docs/HUD-LAYOUT-PLAN.md
   §8b and §9; v30.0, 8 Dec 2026.) The sweep (hudsweep) reads every state once it has SETTLED, with every moving part
   held: it sees where things end up, never how they got there. Two faults lived in that blind spot:
     - a thing drawn where the stylesheet rests it for a frame or a second and THEN stepped aside (the objective, for
       the second its flash ran, on every page wide enough to stand it beside the stats: in the game since build 28);
     - words that step about while a minigame's dial moves (a first cut of the minigames' group, never shipped).
   This enters every state of the sweep on a page ALREADY the size it is read at (as a player has it), and reads every
   thing of the registry's `fit` list on EVERY DRAWN FRAME from before the state is set: its give (--fitDy, --fitL,
   --fitR, --fitTx), its words, whether it is shown. Then the minigames with their dials MOVING (the drift on, the hint
   circling, a hold pressed and let go).

     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [CTX=phone|desk] [ONLY=obj,ev:steady] [SIZES=390x844,...] [SECS=4]
       sh tools/bslot.sh node tools/hud/hudmotion.mjs

   A MOVE: a thing whose give differs between two frames it was SURELY drawn in (see THE READER) AND whose laid-out box
   is drawn more than a pixel and a half from where it was, the page the same size (a give that changes under a thing that
   stays put is the logic holding it there, and a thing carried by its own animation has no change of give). Every move is written down with what else changed on that frame (the thing's own words, any
   other thing coming or going). A move as the thing's OWN WORDS change is the thing laid again and is not a fault; a
   move on the frame another thing appears (+), goes (-) or changes its own words or size (~) is that thing's doing and
   is listed as `for` it (it is a fault only if both were set by the same act: read the list). Anything else is a HOP, and the run fails on it.
   One line a case, written as it comes; a case already written is not run again; every case has a hard limit. One that
   ran out of time is looked at once more at the run's end, with three times the time (as hudsweep.mjs does, and why). */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH } from '../../testlib.mjs';
import { openPlay, run as runIn, until as untilIn, steady as steadyIn, enter, leave, STATES, LAYOUT, HOME } from './states.mjs';

const OUT = process.env.OUT || '/tmp/hudmotion'; fs.mkdirSync(OUT, { recursive: true });
const CTX = process.env.CTX || 'phone', touch = CTX !== 'desk';
const SECS = +(process.env.SECS || 4), STILL_MS = 1500, CASE_MS = 90000;
const sizes = (process.env.SIZES ? process.env.SIZES.split(',').map(s => s.split('x').map(Number)) : (touch ? [[390, 844], [384, 650], [740, 340]] : [[1280, 720], [800, 600]]));
/* the minigames as play has them: the dial MOVING. `hold`: the engine's own press held and let go in turns while read */
const MOVING = {
  steady: { o: `{ kind: 'steady', secs: 900, amp0: 0.5, amp1: 0.9, tug0: 0.4, tug1: 0.8, grace: 900, lead: 0.2 }` },
  locket: { o: `{ kind: 'steady', secs: 900, ring: 0.16, amp0: 0.5, amp1: 0.9, tug0: 0.4, tug1: 0.8, grace: 900, lead: 0.2 }` },
  twist: { o: `{ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, steps: [{ g: 'twist', turns: 40 }] }` },
  circle: { o: `{ kind: 'craft', at: { sx: 0.5, sy: 0.56 }, steps: [{ g: 'twist', turns: 40, fast: 1e9 }] }` },
  slide: { o: `{ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, steps: [{ g: 'slide', dir: 'down', len: 0.2 }] }` },
  hold: { o: `{ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, steps: [{ g: 'hold', secs: 600 }] }`, hold: true },
  yield: { o: `{ kind: 'yield', fill: 9000, back: 0.45, at: { sx: 0.5, sy: 0.5 } }`, hold: true },
  breath: { o: `{ kind: 'breath', breaths: [{ enough: 600, edge: 900, told: true }] }`, hold: true },
  lotus: { o: `{ kind: 'breath', look: 'lotus', low: true, at: { sx: 0.5, sy: 0.7 }, whereWord: 'Hold anywhere', openWord: 'OPEN', closeWord: 'CLOSE', restWord: '', breaths: [{ enough: 600, edge: 900, told: true }] }`, hold: true },
  gate: { o: `{ kind: 'gate', breaths: [{ enough: 600, edge: 900, told: true }] }`, hold: true },
  surface: { o: `{ kind: 'surface', secs: 900, start: 0.3, sink: 0.25, pull: 1, goal: 0.99, hold: 600, lead: 0.2 }`, hold: true },
  resist: { o: `{ kind: 'resist', secs: 900, rate0: 0.2, rate1: 0.2, window: 1, grace: 900, lead: 0.2, empty: 9000 }`, hold: true },
  focus: { o: `{ kind: 'focus', targets: [{ sx: 0.5, sy: 0.5 }, { sx: 0.3, sy: 0.4 }, { sx: 0.7, sy: 0.6 }], secs: 900 }` },
};
/* (a move that is meant, with its reason; anything not here fails the run) */
const ALLOW = [];
const names = [...Object.keys(STATES), ...Object.keys(MOVING).map(k => 'ev:' + k)];
const only = process.env.ONLY ? process.env.ONLY.split(',').flatMap(k => (k === 'ev' ? names.filter(n => n.startsWith('ev:')) : k === 'st' ? names.filter(n => !n.startsWith('ev:')) : [k])) : names;
const file = `${OUT}/${CTX}.jsonl`, done = new Set();
if (fs.existsSync(file)) for (const l of fs.readFileSync(file, 'utf8').split('\n')) { try { const r = JSON.parse(l); done.add(r.name + '|' + r.w + 'x' + r.h); } catch (e) { /* (a line cut short by a stopped run) */ } }
const todo = [];
for (const [w, h] of sizes) for (const k of only) if (names.includes(k) && !done.has(k + '|' + w + 'x' + h)) todo.push([k, w, h]);
if (!todo.length) { console.log('nothing to run'); process.exit(0); }

const b = await chromium.launch(LAUNCH);
const errs = [], [w0, h0] = touch ? HOME.phone : HOME.desk;
const p = await openPlay(b, touch, errs);
await steadyIn(p);
const run = (js) => runIn(p, js), until = (js) => untilIn(p, js);
const EVD = `(E.kitDebug().event || {})`;
/* THE READER. What is DRAWN in a frame is what stands when the frame's own callbacks have run and it is painted. Read
   in a task after the paint alone, a reading can hold what a later task has just changed and no frame has yet drawn
   (the press that begins a run, sent between two frames: its words changed, its place not yet worked out): a first cut
   read so, and reported such moments as one-frame hops. So every frame is read TWICE: in the frame's own callback,
   after the game's (registered after it, so run after it), and again in a task after the paint. Where the two agree
   for a thing, that is what the frame drew of it. Where they differ, something changed in between (the watcher of the
   objective's height, inside the frame; or a task, after it) and the reading is left out for that thing. A move is
   found between two readings that are both sure */
const watch = () => p.evaluate((rows) => {
  const M = window.__hudMo = { rows: [], on: true };
  const shown = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false;
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; }
    return true;
  };
  const read = () => {
    const out = { t: Math.round(performance.now()), page: innerWidth + 'x' + innerHeight, u: {} };
    /* (a flow row, the round buttons, is read thing by thing: each of its items is a placed thing of its own) */
    const list = [];
    for (const row of rows) {
      if (row.items) document.querySelectorAll(row.items).forEach((el, i) => list.push([row.id + ':' + (el.id || el.className.split(' ').slice(0, 3).join('.') + i), el, el]));
      else { const h = document.querySelector(row.host); list.push([row.id, h, h && document.querySelector(row.box)]); }
    }
    for (const [id, host, box] of list) {
      if (!host || !shown(box)) continue;
      /* (its box as it is LAID OUT, about where it is drawn: a flash that draws it a few hundredths larger is not a move) */
      const st = host.style, r = box.getBoundingClientRect(), ow = box.offsetWidth || r.width, oh = box.offsetHeight || r.height, pulse = Math.abs(r.width / ow - 1) < 0.1 && Math.abs(r.height / oh - 1) < 0.1;
      const bw = pulse ? ow : r.width, bh = pulse ? oh : r.height, cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
      out.u[id] = { g: ['--fitDy', '--fitL', '--fitR', '--fitTx', '--fitDx'].map(k => st.getPropertyValue(k) || '').join('|'), w: (box.textContent || '').replace(/\s+/g, ' ').trim(), c: box.className, b: [cx - bw / 2, cy - bh / 2, bw, bh].map(v => Math.round(v * 10) / 10) };
    }
    return out;
  };
  const ch = new MessageChannel();
  let pre = null;
  ch.port1.onmessage = () => { if (M.on && pre) { M.rows.push({ pre, post: read() }); pre = null; } };
  const tick = () => { if (!M.on) return; pre = read(); ch.port2.postMessage(0); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}, LAYOUT.fit.filter(r => r.band !== 'own'));
const stop = () => p.evaluate(() => { window.__hudMo.on = false; return window.__hudMo.rows; });
const num = (g) => g.split('|').map(v => parseFloat(v) || 0);
const same = (x, y) => x.g === y.g && x.w === y.w && !x.b.some((v, j) => Math.abs(v - y.b[j]) > 0.5);
const judge = (rows) => {
  const moves = [], ids = new Set();
  for (const r of rows) for (const k of Object.keys(r.post.u)) ids.add(k);
  for (const k of ids) {
    let a = null, ai = -1;      // the last reading in which this thing is SURE
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i], x = r.pre.u[k], y = r.post.u[k];
      if (!x || !y) { if (!x && !y) { a = null; ai = -1; } continue; }     // (gone in both: its next coming is a new thing)
      if (!same(x, y)) continue;                                           // (not sure of this frame)
      if (a && rows[ai].post.page === r.post.page) {
        const gx = num(a.g), gy = num(y.g);
        if (gx.some((v, j) => Math.abs(v - gy[j]) > 0.25)) {
          /* (a give that changes while the thing stays where it is drawn is the logic keeping it there as its rest
             shifts under it: nothing moved) */
          const by = Math.max(Math.abs(a.b[0] - y.b[0]), Math.abs(a.b[1] - y.b[1]), Math.abs(a.b[0] + a.b[2] - y.b[0] - y.b[2]), Math.abs(a.b[1] + a.b[3] - y.b[1] - y.b[3]));
          if (by > 1.5) {
            const ua = rows[ai].post.u, uc = r.post.u;
            const came = Object.keys(uc).filter(n => !ua[n]), went = Object.keys(ua).filter(n => !uc[n]);
            /* (and a thing whose own words or size changed between the two: what stands after it makes way for what it has become) */
            const grew = Object.keys(uc).filter(n => n !== k && ua[n] && (ua[n].w !== uc[n].w || Math.abs(ua[n].b[2] - uc[n].b[2]) > 1.5 || Math.abs(ua[n].b[3] - uc[n].b[3]) > 1.5));
            const m = { id: k, at: r.post.t - rows[0].post.t, by: Math.round(by), from: a.g, to: y.g, words: a.w !== y.w, cls: a.c !== y.c ? a.c + ' -> ' + y.c : '', for: [...came.map(n => '+' + n), ...went.map(n => '-' + n), ...grew.map(n => '~' + n)].join(' ') };
            m.kind = m.words ? 'laid again' : m.for ? 'for another' : 'HOP';
            moves.push(m);
          }
        }
      }
      a = y; ai = i;
    }
  }
  return moves.sort((x, y) => x.at - y.at);
};
let bad = 0, n = 0;
for (const [name, w, h, again] of todo) {         // (a case out of time is put at the end of this very list, once)
  const t1 = Date.now();
  const one = (async () => {
    let rows;
    if (name.startsWith('ev:')) {
      const c = MOVING[name.slice(3)];
      await p.setViewportSize({ width: w0, height: h0 });
      const o = c.o.replace(/^\{/, `{ label: 'KEEP THE WATER STILL', brief: 'Keep the light inside the ring.',`);
      await run(`K.objective('FIRE at the Prai with Grandmaster Pho.', { complete: false });`);
      await p.waitForTimeout(1300);
      await run(`window.__hudEv = K.event(${o});`);
      await until(`${EVD}.started && ${EVD}.briefing`);
      await p.setViewportSize({ width: w, height: h });
      await p.waitForTimeout(500);
      await watch();
      await run(`E.evPress(); E.evRelease();`);
      await until(`${EVD}.started && !${EVD}.briefing`);
      const end = Date.now() + SECS * 1000;
      let down = false;
      while (Date.now() < end) {
        if (c.hold) { down = !down; await run(down ? `E.evPress();` : `E.evRelease();`); }
        await p.waitForTimeout(c.hold ? 450 : 300);
      }
      if (down) await run(`E.evRelease();`);
      rows = await stop();
      await run(`K.abortEvent(); K.objective(null, { complete: false });`);
      await until(`!window.__enc.kit.eventActive()`);
    } else {
      await p.setViewportSize({ width: w, height: h });
      await steadyIn(p);
      await p.waitForTimeout(400);
      await watch();
      await enter(p, name);
      await p.waitForTimeout(STILL_MS);
      rows = await stop();
      await leave(p, name);
    }
    const moves = judge(rows), hops = moves.filter(m => m.kind === 'HOP' && !ALLOW.some(a => a.id === m.id && a.name === name));
    return { name, w, h, frames: rows.length, moves: moves.length, hops: hops.length, list: moves.slice(0, 8) };
  })();
  let row;
  try { row = await Promise.race([one, new Promise((_, rej) => setTimeout(() => rej(new Error('limit')), (again ? 3 : 1) * CASE_MS))]); }
  catch (e) {
    row = { name, w, h, dnf: String(e && e.message || e) };
    try { await p.evaluate(() => { if (window.__hudMo) window.__hudMo.on = false; }); if (name.startsWith('ev:')) await run(`K.abortEvent(); K.objective(null, { complete: false });`); else await leave(p, name); } catch (e2) { /* (the page is gone: the next case says so) */ }
  }
  if (row.dnf && !again) { todo.push([name, w, h, true]); console.log(`${name} ${w}x${h}: out of time (${row.dnf}): looked at again at the end`); continue; }
  row.ms = Date.now() - t1;
  fs.appendFileSync(file, JSON.stringify(row) + '\n');
  n++;
  if (row.dnf || row.hops) bad++;
  console.log(`${name} ${w}x${h}: ${row.dnf ? 'DID NOT FINISH (' + row.dnf + ')' : `${row.frames} frames, moves ${row.moves}, HOPS ${row.hops}` + (row.moves ? ' ' + row.list.map(m => `[${m.kind}: ${m.id} ${m.by} px at ${m.at} ms ${m.from} -> ${m.to}${m.for ? ' (' + m.for + ')' : ''}]`).join(' ') : '')}`);
}
await b.close();
console.log(`${CTX}: ${n} case(s), ${bad} with a hop or that did not finish; page errors: ${errs.length ? errs.join(' | ') : 'none'}`);
process.exit(bad || errs.length ? 1 : 0);
