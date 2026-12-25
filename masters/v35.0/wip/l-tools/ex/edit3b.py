# edit3b.py : after edit3: ONE COUNT OF PICTURES as well as one second. A phone draws half a crowd at every other picture and the slow things at every other one: which half, and which picture, is by the count; and what drifts a step a picture (sparks) has come as far as it was called.
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:120]); s=s.replace(a,b)
rep("  const go = (ms) => { turning = true;","""  /* a row of chances of its own for every picture from the first one after the curtain: what drew one more of them a picture ago (a cry, a spark) moves nobody in this one */
  let pics = 0, since = 0; const go = (ms) => { pics++; if (!hold) chance = Math.imul(++since, 0x9E3779B1) ^ 7; turning = true;""")
rep("document.getElementById('startBtn').click();","second(12e5); document.getElementById('startBtn').click();")
rep("{ const d = 36e5 - C.vt; C.vt += d; for (const e of T.values()) e.due += d; } hold = false; chance = 7;","while (pics % 60) { go(1e-6); await tick(); } whole(); second(36e5); hold = false;")
rep("  const fast = async (secs, until,","  /* the clock stands at one second in every run: every timer still waiting is as far off as it was */\n  const second = (v) => { const d = v - C.vt; C.vt = v; for (const e of T.values()) e.due += d; chance = 7; };\n  const fast = async (secs, until,")
rep("if (typeof u !== 'function') continue; S[k] = function (...a) { if (hold) {","if (typeof u !== 'function') continue; const n = { k, i, s: S, c: 0 }; HELD.push(n); S[k] = function (...a) { if (hold) { if (n.c >= 12 && !filling) return; n.c++;")
rep("  let hold = true, t1 = null;","""  let hold = true, t1 = null, filling = false; const HELD = [];
  /* and it is asked ONE NUMBER OF TIMES: twelve pictures under the title, and the rest of sixty when all has landed and the film stands ready (what drifts a step a picture, what is drawn at every other one, begins from the same step in every run); the pictures themselves are made up to a whole sixty for what the engine does at every other one, each a millionth of
     a millisecond long */
  const whole = () => { chance = 7; filling = true; for (let more = true; more;) { more = false; for (const n of HELD) if (n.c < 60) { more = true; n.s[n.k](...(n.i ? [1e-6, 3600] : [3600])); } } filling = false; };
 """)
open(p,'w',encoding='utf-8').write(s); print('play.js: one second, one count of pictures')
