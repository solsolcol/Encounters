# s8 (25 Dec 2026, MAIN's word on cut 7: "What is over 50 ms after a press goes under the curtain or into the black before the film's first picture"): the endings' ways, Uncle Benny laid down and his shade are worked out under the curtain and kept
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move')
from lib import rep
F='c_yfilm.js'
rep(F, "    function journey(n, o) {\n      const G = GAIT54[n], N = ", """    /* (a way asked for again in the very same words is the one worked out before: filmsKept, below, asks for every ending's under the curtain) */
    const WAYS54 = new Map();
    function journey(n, o) { const key = n + JSON.stringify(o); let J = WAYS54.get(key); if (!J) WAYS54.set(key, J = walkedOut(n, o)); return Object.assign({}, J); }
    function walkedOut(n, o) {
      const G = GAIT54[n], N = """)
rep(F, "      const R = 0.3, cell = M / W, k = Math.ceil(R / cell), f = (s) => 0.92 * Math.exp(-s / 0.06) + 0.3 * Math.exp(-s / 0.22);\n", "      const cell = M / W, k = Math.ceil(0.3 / cell), TAB = Float32Array.from({ length: 311 }, (_, i) => 0.92 * Math.exp(-i / 30) + 0.3 * Math.exp(-i / 110)), OX = [], OY = [], OD = [];      // (its darkness by the way off, every 2 mm; the cells within 30 cm of a point and how far each is, in the same 2 mm)\n      for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) { const e = Math.hypot(i, j) * cell; if (e < 0.3) { OX.push(i); OY.push(j); OD.push(e * 500); } }\n")
s_old="""      for (const [x, y, z] of L) { const h = y - low; if (h > 0.4) continue; const u = (0.5 + (x - cx) / M) * W - 0.5, w = (0.5 - (z - cz) / M) * W - 0.5, i0 = Math.round(u), j0 = Math.round(w);
        for (let j = Math.max(0, j0 - k); j <= Math.min(W - 1, j0 + k); j++) for (let i = Math.max(0, i0 - k); i <= Math.min(W - 1, i0 + k); i++) { const e = h + Math.hypot(i - u, j - w) * cell; if (e < R + h && e < 0.62) { const a = f(e); if (a > D[j * W + i]) D[j * W + i] = a; } } }
"""
rep(F, s_old, """      for (const [x, y, z] of L) { const h = (y - low) * 500; if (h > 200) continue; const i0 = Math.round((0.5 + (x - cx) / M) * W - 0.5), j0 = Math.round((0.5 - (z - cz) / M) * W - 0.5);
        for (let q = 0; q < OX.length; q++) { const e = h + OD[q], i = i0 + OX[q], j = j0 + OY[q]; if (e < 310 && i >= 0 && j >= 0 && i < W && j < W) { const a = TAB[e | 0], c = j * W + i; if (a > D[c]) D[c] = a; } } }
""")
rep(F, "    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */\n", """    /* THE ENDINGS' WORK DONE UNDER THE CURTAIN (v35.0; R157 of episode 5 chapter 5, Chad, 23 Dec 2026: "make sure these additional props and objects are preloaded and do not cause sudden stutter, pauses or
       performance drops"). An ending's film is made at the press on its answer, before its black is on the screen: the ways of nine people, Uncle Benny's fall laid on the ground and his shade were 0.4 s of
       it here, a second and a half on a phone, with the question standing still on the page. They are asked for once as the chapter's curtain is about to lift; the press finds them kept */
    let kept54 = false;
    function filmsKept() { if (!kept54) { kept54 = true; for (const k of ['A', 'B', 'C', 'D']) try { picEnd(k, END54[k]); } catch (err) { console.warn('e5c4: ending ' + k + ' is made at its press', err); } wkReset(); } return true; }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
""")
rep('d_play.js', "      ready: () => worldReady(),\n", "      ready: () => worldReady() && filmsKept(),       // (v35.0: and the endings' ways worked out: c_yfilm.js filmsKept)\n")
# (the net's word on it: at the opening's first picture he stood three centimetres low: measuring a fall leaves the model on the group's own floor until the next frame settles it, and there is a picture between)
rep(F, "|| P.laid54) return; P.laid54 = name;\n", "|| P.laid54) return; P.laid54 = name; const stood = P.model.position.clone();\n")
rep(F, "for (const [n, w, t] of was) { P.acts[n].setEffectiveWeight(w); P.acts[n].time = t; } P.mixer.update(0);\n    }\n", "for (const [n, w, t] of was) { P.acts[n].setEffectiveWeight(w); P.acts[n].time = t; } P.mixer.update(0); P.model.position.copy(stood);\n    }\n")
