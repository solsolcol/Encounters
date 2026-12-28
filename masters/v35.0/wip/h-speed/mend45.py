# mend45.py <folder>/ : hsprof.mjs turns a switch on and off within one run (FLIP=), so that a machine's mood weighs on both alike
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/gpu/hsprof.mjs',[
("   A film that is not the opening plays in the opening's place","""   FLIP=<a switch of the engine's, OPT in main.js>: ONE RUN, THE SWITCH ON AND OFF BY TURNS (25 Dec 2026: two builds run one after the other on GitHub's machines gave the same change as -5 % in one film and +10 % in the next). On, off, off, on, fifteen frames each, the first two of each let be; every stretch is held against its
   neighbour, so whatever else the machine is doing weighs on both alike. It says the milliseconds spared a frame and how sure that is (twice the standard error). The switch must act on the frame it is turned.
   A film that is not the opening plays in the opening's place"""),
("window.__look(i / o.fps); const a = now0(); window.__run(t);","window.__look(i / o.fps); if (o.flip) E.opt[o.flip] = [true, false, false, true][Math.floor(i / 15) & 3]; const a = now0(); window.__run(t);"),
("{ n: pieces[i], fps: FPS, draw: DRAW, look: k === 'play' }); own.push(...last.own); }","{ n: pieces[i], fps: FPS, draw: DRAW, look: k === 'play', flip: process.env.FLIP }); own.push(...last.own); if (process.env.FLIP) flips.push(last.own); }"),
("    const own = []; if (PROF)","    const own = [], flips = []; if (PROF)"),
("last.state, last.t); out.runs.push(run);","""last.state, last.t); out.runs.push(run);
    if (process.env.FLIP) { const D = [], on = [], off = []; for (const L of flips) { const B = []; for (let i = 0; i + 15 <= L.length; i += 15) B.push(L.slice(i + 2, i + 15).reduce((a, b) => a + b, 0) / 13); for (let b = 0; b + 1 < B.length; b += 2) { const [x, y] = (b & 2) ? [B[b + 1], B[b]] : [B[b], B[b + 1]]; on.push(x); off.push(y); D.push(y - x); } }
      const m = (v) => v.reduce((a, b) => a + b, 0) / v.length, d = m(D), se = Math.sqrt(D.reduce((a, b) => a + (b - d) ** 2, 0) / (D.length - 1) / D.length); run.flip = { of: process.env.FLIP, on: +m(on).toFixed(3), off: +m(off).toFixed(3), spared: +d.toFixed(3), sure: +(2 * se).toFixed(3), pairs: D.length };
      log(`FLIP ${process.env.FLIP} ${k} ${A}-${B}, speed ${SLOW}: off ${run.flip.off.toFixed(2)} ms a frame, on ${run.flip.on.toFixed(2)}: ${d.toFixed(2)} ms spared, give or take ${(2 * se).toFixed(2)} (${(100 * d / m(off)).toFixed(1)} %), ${D.length} pairs`); }"""),
])
