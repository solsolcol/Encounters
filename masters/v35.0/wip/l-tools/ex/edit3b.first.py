# edit3b.py : after edit3: one count of pictures as well as one second (a phone draws half a crowd at every other picture: which half is it by the count), and the start pressed at one second in every run
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:120]); s=s.replace(a,b)
rep("for (let i = 0; i < 12 + (window.__EARLY || 0); i++) { go(1000 / 30); await tick(); if (pending()) await landed(); } document.getElementById('startBtn').click();","for (let i = 0; i < 12 + (window.__EARLY || 0) || i % 60; i++) { go(1000 / 30); await tick(); if (pending()) await landed(); } second(12e5); document.getElementById('startBtn').click();")
rep("if (typeof u !== 'function') continue; S[k] = function (...a) { if (hold) {","if (typeof u !== 'function') continue; const n = { k, i, u, s: S, c: 0 }; HELD.push(n); S[k] = function (...a) { n.c++; if (hold) {")
rep("  let hold = true, t1 = null;","  let hold = true, t1 = null; const HELD = [];\n  /* what goes by a count of pictures (half a crowd drawn at every other one, on a phone) begins a film at the same count: the still pictures of the curtain are made up to a whole sixty, the moment as still as they were */\n  const whole = () => { for (let more = true; more;) { more = false; for (const n of HELD) if (n.c % 60) { more = true; n.s[n.k](...(n.i ? [1e-6, 3600] : [3600])); } } };\n ")
rep("{ const d = 36e5 - C.vt; C.vt += d; for (const e of T.values()) e.due += d; } hold = false;","whole(); second(36e5); hold = false;")
rep("  const fast = async (secs, until,","  /* the clock stands at one second in every run: every timer still waiting is as far off as it was */\n  const second = (v) => { const d = v - C.vt; C.vt = v; for (const e of T.values()) e.due += d; chance = 7; };\n  const fast = async (secs, until,")
open(p,'w',encoding='utf-8').write(s); print('play.js: one second, one count of pictures')
