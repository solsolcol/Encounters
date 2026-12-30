# acjoin.py <tree> : endings A and C joined into the parts as DIR and HIM have them now (each anchor must be found exactly once; run again it changes nothing)
import sys, re
R = sys.argv[1].rstrip('/') + '/masters/v32.0/parts/'
F = open('/tmp/claude-0/s/917798009212/scratchpad/ag/lens/w/flatedit.py', encoding='utf-8').read(); ns = {}
i = F.index("edit('c_ymorning.js', ["); j = F.index('\n])', i); FL = []; exec('def edit(f, L): FL.extend(L)\n' + F[i:j + 3], {'FL': FL}); FL = [q for q in FL if 'CircleGeometry(0.62' in q[0] or 'const TO = 14' in q[0] or 'N0' in q[1]]
def edit(f, L):
    p = R + f; s = open(p, encoding='utf-8').read(); n = 0
    for a, b in L:
        if (b and b in s) or (not b and a not in s): continue
        assert s.count(a) == 1, (f, s.count(a), a[:140]); s = s.replace(a, b); n += 1
    open(p + '.new', 'w', encoding='utf-8').write(s); import os; os.replace(p + '.new', p); print(f, n, 'joins')
edit('a_head.js', [("  const PRESETS = { VILLAGE, ROAD, TREE, HILL, HILLFILM, MORNING };", """  /* (28 Dec 2026: the same morning in the room behind his front door, before anybody has drawn a curtain: the day stands at one end of it, and a candle burns) */
  const MORNIN = Object.assign({}, MORNING, { bg: 0xbccfdf, hemi: [0xe6edf6, 0x574c40, 0.40], key: [0xffdcae, 0.62, 0.5, 1.2, 3.0], fill: [0xa8bcd8, 0.13] });
  const PRESETS = { VILLAGE, ROAD, TREE, HILL, HILLFILM, MORNING, MORNIN };""")])
edit('b_world.js', [("      MORNING: { lamps: 0, tubes: 0 }\n", "      MORNING: { lamps: 0, tubes: 0 }, MORNIN: { lamps: 0, tubes: 0 }\n")])
edit('b_zzsky.js', [("HILL: 0.72, MORNING: 0 }", "HILL: 0.72, MORNING: 0, MORNIN: 0 }")])
edit('c_cast.js', [("morning = lookNameW === 'MORNING';", "morning = /^MORNI/.test(lookNameW);")])
edit('c_yfilm.js', [
 ("looks.push([T.morning, 'MORNING']);", "looks.push(...(isAC(k) ? looksAC(k, T) : [[T.morning, 'MORNING']]));"),
 ("hairFilm(t < T.walk, t < T.hold ? 0 : t > T.hold + 0.01 ? 1 : WLK.hairOff, t);", "hairFilm(t < T.walk || (t >= T.zv54A4 + 6.6 && t < T.village), t < T.hold ? 0 : t > T.hold + 0.01 ? 1 : WLK.hairOff, t);      // (and once more, nothing of it left on him, for the torch he let fall: it lies there still as they go)"),
 ("const tipAt = { jason: T.js54C1 - 0.2, meiling: T.ry54C2 + 0.4, rose: T.ry54C2 + 0.9, benny: T.ry54C2 + 1.4, desmond: T.up - 0.2, lily: T.up + 0.3, ravi: T.ry54C2 + 1.9, mala: T.up + 0.1 };", "const tipAt = tipAC(T), drawn = DRAWN(T);"),
 ("const CWAYS = (() => { const back = (m) => { const f = faceIn(STATION.turn.line.s); return [-Math.sin(f) * m, -Math.cos(f) * m]; }, go = T.zv54C3 + 4.35, GO = CGO,", "const CWAYS = (() => { const go = T.zv54C3 + 5.6, GO = CGO,"),
 ("if (n === 'jason') { acts.push({ t: T.js54C1 - 0.6, go: [jB], v: 1.2, up: 0.7, down: 0.8 }, { t: T.ry54C3 + 0.75, step: back(0.34), secs: 1.05 }); s0 = STATION.turn.line.s + 3.2 - 0.34; d0 = jA.d * 0.5; }", "if (n === 'jason') { acts.push({ t: T.js54C1 - 0.6, go: [jB], v: 1.2, up: 0.7, down: 0.8 }); s0 = STATION.turn.line.s + 3.2; d0 = jA.d * 0.5; }\n          /* (28 Dec 2026, c_yzac.js: they stood on one spot while he told them; \"with every word, all of them looked harder\": each comes nearer to it, slowly, on the word that has caught them) */\n          { const [t0, far] = drawn[n], pts = []; for (let m = 0.6; m < far - 0.2; m += 0.6) pts.push(roadPos(s0 + m, lp(d0, d0 * 0.76, m / far))); d0 *= 0.76; s0 += far; pts.push(roadPos(s0, d0)); acts.push({ t: t0, go: pts, v: 0.9, up: 1.0, down: 0.9 }); }"),
 ("          if (n === 'meiling') acts.push({ t: T.ry54C2 + 0.95, step: back(0.3), secs: 1.05 }); if (n === 'rose') acts.push({ t: T.ry54C2 + 2.0, step: back(0.3), secs: 1.05 });\n", ""),
 ("          if (n === 'lily') { acts.push({ t: T.ry54C3 + 0.55, go: [roadPos(q.s + 0.75, q.d)], v: 0.95, up: 0.5, down: 0.6 }); s0 += 0.75; }\n", ""),
 ("if (t >= T.walk) { rest.onFrame(t); if (T.village != null && t < T.village) cEight(t); return; }", "if (t >= T.walk) { rest.onFrame(t); if (T.village != null && t < T.village) { cEight(t); boyAC(T, t); } return; }"),
 ("pourAt: () => POUR.at", "pourAt: (k) => pourOf(k).at"),
])
edit('y_endings.js', [("api.stage.films.pourAt() - 0.05", "api.stage.films.pourAt(k) - 0.05")])
edit('c_yhome.js', [
 ("      if (k === 'D') { lookIn('ryan', P3(RS.spawn + 4, 0.1, 0.4), t, T.village - 1, T.morning + 1, 0.5);", "      if (k === 'C') boyAC(T, t);\n      if (k === 'D') { lookIn('ryan', P3(RS.spawn + 4, 0.1, 0.4), t, T.village - 1, T.morning + 1, 0.5);"),
 ("      const H = himHead();\n      if (k === 'A') {", "      const H = himHead(); if (k === 'C') boyAC(T, t);\n      if (k === 'A') {"),
])
s = open(R + 'c_ymorning.js', encoding='utf-8').read(); a = s.index('    function morningPour(k, T, t) {'); b = s.index('    function morningOff() {'); body = s[a:b]
if 'pourOf(k)' not in body:
    body = body.replace('POUR.', 'PR.').replace("    function morningPour(k, T, t) {\n", "    function morningPour(k, T, t) {\n      const PR = pourOf(k), seen = isAC(k);\n", 1)
    def one(x, y):
        global body; assert body.count(x) == 1, (body.count(x), x[:90]); body = body.replace(x, y)
    one("      M0.dipper.visible = false;\n", "      M0.dipper.visible = seen && pouring;      // (28 Dec 2026, A and C: seen past Master Zavier's shoulder, his back before his hands: the bowl's rim, and the water out of it)\n")
    one("const DIP = [head[0] + 0.16, head[1] + 0.27, head[2] - 0.08];", "const DIP = [head[0] + 0.16, head[1] + 0.27, head[2] - 0.08]; if (seen) { DIP[0] = head[0] + 0.17; DIP[1] = head[1] + 0.20; DIP[2] = head[2]; }")
    one("const top = 2.05,", "const top = seen ? DIP[1] - 0.035 : 2.05,")
    s = s[:a] + body + s[b:]; open(R + 'c_ymorning.js.new', 'w', encoding='utf-8').write(s); import os; os.replace(R + 'c_ymorning.js.new', R + 'c_ymorning.js'); print('c_ymorning.js: the pour')
edit('c_ymorning.js', FL + [
 ("const doorOpen = t < (k === 'D' ? later : later + 5.05) ? 1 : 0;", "const doorOpen = isAC(k) ? doorAC(k, T, t) : t < (k === 'D' ? later : later + 5.05) ? 1 : 0;"),
 ("go(n, j, MORNAT.leave[n], MORNAT.out0[n].concat([DOORIN], MORNAT.out1[n]), MORNAT.out[n], Math.PI / 2, later + 0.25 + 0.7 * j)", "go(n, j, PL('leave', n), PL('out0', n).concat([DOORIN], MORNAT.out1[n]), PL('out', n), Math.PI / 2, isAC(k) ? goAC(k, T) + 1.05 * firstOut(k, n) : later + 0.25 + 0.7 * j)"),
])
edit('c_zzahim.js', [
 ("A: himMorning54('A')", "A: (T) => himMarksAC('A', T)"), ("C: himMorning54('C')", "C: (T) => himMarksAC('C', T)"),
 ("deeds: { fence: himFeels54,", "deeds: { A: himDeedsAC.A, C: himDeedsAC.C, fence: himFeels54,"),
])
# his looks: A and C are mine whole
p = R + 'c_zzahim.js'; s = open(p, encoding='utf-8').read()
if "himLooksAC('A', T)" not in s:
    i = s.index("          A: (T) => [[T.zv54A3 - 0.35"); j = s.index('\n', i); s = s[:i] + "          A: (T) => himLooksAC('A', T)," + s[j:]
    i = s.index("C: (T) => [[T.later, T.later + 2.6"); j = s.index('...himAltar54(T)] }', i); s = s[:i] + "C: (T) => himLooksAC('C', T) }" + s[j + len('...himAltar54(T)] }'):]
    open(p + '.new', 'w', encoding='utf-8').write(s); import os; os.replace(p + '.new', p); print('c_zzahim.js: his looks')
edit('c_ymorning.js', [
 ("      morningTorch(true);\n","      if (!isAC(k)) morningTorch(true);      // (A and C, 28 Dec 2026: every morning picture of theirs is taken from outside his eyes, and the lamp he carries is what lights it: src/films/shots.mjs `key`)\n"),
 ("const go = (n, j, a, way, b, turn, t0)","const goers = isAC(k) ? names.slice().sort((p, q) => firstOut(k, p) - firstOut(k, q)) : names, go = (n, j, a, way, b, turn, t0)"),
 ("waysApart(names.map((n, j) => go(n, j, PL('leave', n)","waysApart(goers.map((n, j) => go(n, j, PL('leave', n)"),
 ("journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); });","journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); if (outAC(k, T, t)) hideF(P); });"),
])
