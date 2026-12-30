#!/usr/bin/env python3
"""ways54.py <a copy's masters/v32.0/parts> : what people do with their arms (c_yways.js) asked for in the three places that need it. Each change on one place of the text; says what it did."""
import sys, os
D = sys.argv[1]; p = os.path.join(D, 'c_yfilm.js'); s = open(p).read(); done = []
def rep(a, b, w):
    global s
    if b in s: done.append(w + ': there'); return
    if s.count(a) != 1: raise SystemExit(f'{w}: found {s.count(a)} times')
    s = s.replace(a, b); done.append(w + ': laid')
rep("(t) => { ringF(t, T); stalls54v(t, T); }", "(t) => { armsGiven(); ringF(t, T); waysLay('open', t, T); stalls54v(t, T); }", 'the supper')
rep("() => { stalls54v(null); waistBack(); }", "() => { stalls54v(null); waistBack(); waysOff(); }", "the supper's end")
rep("for (const n of FENCE.order) journeyF(cast[n], J[n], t); fencePhones(t); }", "for (const n of FENCE.order) journeyF(cast[n], J[n], t); waysLay('fence', t, FN54); fencePhones(t); }", 'the fence')
rep("if (to === 'plate') return [-1.02, 0.79, 98.4];", "if (to === 'plate') return [-1.02, 0.79, 98.4]; if (to === 'phone') { const q = ringPlace('desmond', t, T), a = ringBase('desmond', t, T); return [q.x + Math.sin(a) * 0.42, 1.2, q.z + Math.cos(a) * 0.42]; }", "where a telephone is looked at")
rep("      /* (\"...I walk in the middle.\": the two he puts himself between look at who has come) */", "      /* (Desmond has his telephone out: his eyes go down to it whenever nobody has said anything) */\n      if (T.ds54o1 != null) I.desmond.push({ a: -2.9, b: T.ds54o1 - 1.7, to: 'phone', down: 1 });\n      /* (\"...I walk in the middle.\": the two he puts himself between look at who has come) */", 'Desmond reads')
rep("const TALKNOT = { ry54o2: 1, ds54o2: 1 };      // (", "const TALKNOT = { ry54o1: 1, ry54o2: 1, ds54o2: 1 };      // (\"Enough, Auntie. Very full.\": he says it with his hand at his elbow, as he has stood all evening: his talking take threw an open hand at her; ", 'the boy says it with his arms shut')
open(p + '.new', 'w').write(s); os.replace(p + '.new', p)
p = os.path.join(D, 'c_yhome.js'); s = open(p).read()
rep("NINE.forEach((n) => journeyF(cast[n], W[n], t));\n      if (k === 'A') { lookIn('lily', 'ryan'", "NINE.forEach((n) => journeyF(cast[n], W[n], t)); waysLay('village', t, T, k);\n      if (k === 'A') { lookIn('lily', 'ryan'", 'the village')
rep("up: 0.5, down: 0.8, then: ry }] }); });\n      VWAYS.set(T, W); return W; }", "up: 0.5, down: 0.8, then: ry }] }); W[n].stops54 = at + 0.35; });\n      VWAYS.set(T, W); return W; }", 'when each has come')
open(p + '.new', 'w').write(s); os.replace(p + '.new', p); print('; '.join(done))
