# ending A's walk, second cut: Desmond comes round first and herds them; he and the boy set off from where they stand, on their own feet; the boy's head begins to go back
import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('y_endings.js',[("T.sets = T.ds54A1 + 0.5; T.walk = T.ds54A1 + 2.47;","T.sets = T.ds54A1 + 0.15; T.walk = T.ds54A1 + 2.3;")])
edit('c_yfilm.js',[
 ("      rose: { go: 0.0, v: 1.30, to: [[3, -0.5]] }, lily: { go: 0.25, v: 1.30, to: [[3, 0.38]] }, mala: { go: 0.35, v: 1.35, to: [[4, -0.36]] }, meiling: { go: 0.5, v: 1.36, to: [[4, 0.52]] },\n      ravi: { go: 0.62, v: 1.43, to: [[4, -0.3]] }, benny: { go: 0.8, v: 1.395, to: [[4, 0.6]] }, desmond: { go: 0.5, v: 1.56, to: [[1.6, -1.27]] }, jason: { go: 1.0, v: 1.455, to: [[5, 0.05]] } };",
  "      /* (28 Dec 2026, MAIN: \"Desmond herds them along it\": he is the first to turn his back on it, and comes at them; the nearest to him goes first, and so on to the two aunties; Jason waits for the two who come last) */\n      rose: { go: 0.9, v: 1.30, to: [[3, -0.5]] }, lily: { go: 1.15, v: 1.30, to: [[3, 0.38]] }, mala: { go: 0.6, v: 1.35, to: [[4, -0.36]] }, meiling: { go: 0.95, v: 1.36, to: [[4, 0.52]] },\n      ravi: { go: 0.45, v: 1.43, to: [[4, -0.3]] }, benny: { go: 0.7, v: 1.395, to: [[4, 0.6]] }, desmond: { go: 0.0, v: 1.5, to: [[1.6, -1.2]] }, jason: { go: 1.6, v: 1.44, to: [[5, 0.05]] } };"),
 ("        const wo = roadWalk(s0 + v * HOMEOUT, s0 - v * (T.village - T.walk + HOMEOUT), 0.1, 0.1, T.walk - HOMEOUT, T.village + HOMEOUT, HOMEEVEN), woAt",
  "        /* (28 Dec 2026: in ending A no cut hides where the walk begins: he sets off from where the hold left him, and gathers his pace over nine tenths of a second) */\n        const wo = k === 'A' ? roadWalk(WLKP.s1, WLKP.s1 - v * (T.village - T.walk + HOMEOUT - 0.46), WLKP.d1, 0.1, T.walk, T.village + HOMEOUT, { ta: 0.9, td: 0.02 }) : roadWalk(s0 + v * HOMEOUT, s0 - v * (T.village - T.walk + HOMEOUT), 0.1, 0.1, T.walk - HOMEOUT, T.village + HOMEOUT, HOMEEVEN), woAt"),
 ("const tGo = T.sets != null ? T.sets : T.zv54A3 + 0.35, TL = STATION.turn.line, LW = lineWays(others, TL.s, TL.dir, T, tGo);",
  "const tGo = T.sets != null ? T.sets : T.zv54A3 + 0.35, TL = STATION.turn.line, LW = lineWays(others, TL.s, TL.dir, T, tGo);\n      /* (the boy at his side, a step ahead of him, as the hold left the two: he is walked, and gathers his pace as he does) */\n      const bs = WLKP.s1 + 0.3, bat = roadPos(bs, -0.95), BOYW = journey('ryan', { at: bat, ry: faceOut(bs), from: T.walk - 0.1, to: T.village + 0.1, off: 0, beat: 0, side: 1, stood: true, acts: [{ t: T.walk + 0.1, go: roadWay(bs, bs - 1.4 * (T.village - T.walk) - 1.5, -0.95, -0.74, 4), v: 1.4, up: 0.9 }] });"),
 ("homeLooks(t, tGo, T); homeBoy('A', T, t); morningOff(); }","journeyF(cast.ryan, BOYW, t); homeLooks(t, tGo, T); morningOff(); }"),
 ("function overShoulder(P, t, t0, secs, sg, up = 1.5) { const k = smo(c01((t - t0) / 0.45)) * (1 - smo(c01((t - t0 - secs) / 0.6)));","function overShoulder(P, t, t0, secs, sg, up = 1.5, most = 1) { const k = most * smo(c01((t - t0) / 0.45)) * (1 - smo(c01((t - t0 - secs) / 0.6)));"),
 ("overShoulder(cast.jason, t, T.zv54A4 + 3.2, 1.1, 1, 3.4); } else","overShoulder(cast.jason, t, T.zv54A4 + 2.4, 0.9, 1, 3.4); overShoulder(cast.ryan, t, T.zv54A4 + 4.3, 0.55, 1, 2.2, 0.62); } else"),
])
edit('c_zzahim.js',[("          A: (T) => [...himAltar54(T),","          A: (T) => [[T.zv54A3 - 0.35, T.zv54A3 + 1.5, 'jason'], [T.zv54A4 + 4.75, T.zv54A4 + 6.2, 'ryan'], ...himAltar54(T),")])
