# edit3.py : after edit1: nothing of the stage goes on under the curtain, so a film begins from one state however long the curtain hung (another file to load, a shorter wait, never moves a pacing man)
import sys
F=sys.argv[1]
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:140]); s=s.replace(a,b)
rep("C = { on: true, vt: 6e5, base: 1798156800000 - 6e5 };","C = { on: true, vt: 6e5, base: 1798156800000 - 6e5, still: false };")
rep("P.now = () => (C.on ? C.vt : now0());","P.now = () => (C.still ? 6e5 : C.on ? C.vt : now0());")
rep("e = { fn, a, due: P.now() + w,","e = { fn, a, due: (C.on ? C.vt : now0()) + w,")
rep("if (e.every) { e.due = P.now() + e.every; arm(id, e); }","if (e.every) { e.due = (C.on ? C.vt : now0()) + e.every; arm(id, e); }")
rep("  let chance = 7; Math.random = () => { chance = chance + 0x6D2B79F5 | 0; let t = Math.imul(chance ^ chance >>> 15, 1 | chance); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };",
"""  /* chances: one row of them for what happens in a picture, one for what is set down as a file lands, begun again for each file by its name: a file more, or a picture more under the curtain, gives nobody another walk */
  let chance = 7, dealt = 7, turning = false; const deal = (n) => { const c = turning ? (chance = n) : (dealt = n); let t = Math.imul(c ^ c >>> 15, 1 | c); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, named_ = new Map(), dealFor = (k) => { const n = (named_.get(k) || 0) + 1; named_.set(k, n); let h = 2166136261; for (const c of k + ' ' + n) h = Math.imul(h ^ c.charCodeAt(0), 16777619); dealt = h | 0; }; Math.random = () => deal((turning ? chance : dealt) + 0x6D2B79F5 | 0);""")
rep("try { ok(g); } finally { end(); } }","dealFor(String(k || b.byteLength)); try { ok(g); } finally { end(); } }")
rep("  const go = (ms) => { const to = C.vt + ms; for (","  const go = (ms) => { turning = true; try { turn(ms); } finally { turning = false; } }, turn = (ms) => { const to = C.vt + ms; for (")
rep("  let K = null, L = null, READ = null, BAD = null; const HOME = new Map();","""  let K = null, L = null, READ = null, BAD = null; const HOME = new Map();
  /* UNDER THE CURTAIN THE STAGE STANDS STILL (25 Dec 2026: how far a corporal pacing in chapter 5 of episode 2 had come by a film's first picture hung on how long the page had played before it). The engine's own waiting goes by the clock as ever; what it hands the stage, picture by picture, is no time at all, and what the stage reads off the clock by itself stands
     still too, until the opening's first picture: from there everybody goes on from the one place, in every run and in every file of the chapter */
  let hold = true, t1 = null; const held_ = (S) => { for (const [k, i] of [['updateNotes', 1], ['updatePile', 0], ['updateFire', 0], ['updateSlow', 1]]) { const u = S && S[k]; if (typeof u !== 'function') continue; S[k] = function (...a) { if (hold) { if (i) a[0] = 1e-6; a[i] = 3600; } else { if (t1 === null) t1 = a[i]; a[i] = 3600 + a[i] - t1; } const w = C.still; C.still = hold; try { return u.apply(this, a); } finally { C.still = w; } }; } };""")
rep("async open() { if (E().setMuted) E().setMuted(true); await landed();","async open() { if (E().setMuted) E().setMuted(true); held_(E().stage); await landed();")
rep("await landed(); chance = 7; for (const m of MIX.values()) m.setTime(0); homes();","await landed(); { const d = 36e5 - C.vt; C.vt += d; for (const e of T.values()) e.due += d; } hold = false; chance = 7; for (const m of MIX.values()) m.setTime(0); homes();")
open(F,'w',encoding='utf-8').write(s); print('play.js: the stage stands still under the curtain')
