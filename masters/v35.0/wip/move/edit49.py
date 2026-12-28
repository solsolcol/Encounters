"""edit49.py: ENDING A IS A WALK: from the end of the player's hold nobody stands: Desmond herds them along, Jason asks going backwards, "Walk first." is said walking; he and the boy come behind. The beams of the flight thinner"""
import os
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
# a way that goes on faster
Y.rep("    function goneBy(tau, v, A, L, D = 0.8) {","    /* (and who goes on faster, from a second on, picking it up over `s` seconds: the ground that adds, metres for a metre a second more) */\n    const rampBy = (x, s) => { if (x <= 0) return 0; const k = x / s; return k < 1 ? s * (k * k * k - k * k * k * k / 2) : x - s / 2; };\n    function goneBy(tau, v, A, L, D = 0.8) {",'ramp')
Y.rep("way = { path, L: path.L[path.L.length - 1], v: a.v,","way = { path, L: path.L[path.L.length - 1], on: a.on, v: a.v,",'on')
Y.rep(": goneBy(t - way.t0, way.v, way.up, way.L, way.down);",": Math.min(way.L, goneBy(t - way.t0, way.v, way.up, way.L, way.down) + (way.on ? (way.on[1] - way.v) * rampBy(t - way.on[0], way.on[2]) : 0));",'more')
# the walk itself
Y.rep("    /* RYAN THROUGH THE ENDING'S FIRST SCENE:","""    /* ENDING A IS A WALK (28 Dec 2026, MAIN's decision after five strangers: "nine pictures of people standing": "it is a walk: Desmond herds them along it, Jason talks over his shoulder going backwards a step, 'Walk first.' is said walking"): from the end of the player's hold he and the boy go on, slowly, behind the others, and from "Walk first." at a pace of people going home.
       `aOut`: how many road metres he has gone since the hold; every body and his own eyes go by it */
    const AWK = { v: 0.86, on: 1.35, s: 1.2 };
    const aOut = (t, T) => { const u = Math.max(0, t - T.hold - 0.02); return AWK.v * u + 0.07 * (1 - Math.exp(-u / 0.5)) + (AWK.on - AWK.v) * rampBy(t - T.zv54A3 - 0.3, AWK.s); };
    function aWalkEye(T) { const s = () => WLKP.s1 - aOut(FT54, T), eye = () => { const [x, z] = roadPos(s(), lp(WLKP.d1, 0.1, smo(c01((FT54 - T.hold) / 4)))); return [x, EYE, z]; }, D = aOut(T.village + 0.3, T), a = roadPos(WLKP.s1, WLKP.d1), b = roadPos(WLKP.s1 - D, 0.1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      eye.s = s; eye.walk = { t0: T.hold, t1: T.village + 0.3, ta: 0.02, td: 0.02, dist: D, hx: (b[0] - a[0]) / l, hz: (b[1] - a[1]) / l }; return eye; }
    /* RYAN THROUGH THE ENDING'S FIRST SCENE:""",'aOut')
Y.rep("      const [s, d] = wkRyanAt(), [x, z] = roadPos(s, d);\n","""      if (t > T.hold + 0.01) {      // (and on, at his side: a little behind his shoulder at the hold's end, half a step before him from there on, where he can see him)
        const go = aOut(t, T), e = smo(c01((t - T.hold) / 3.5)), [s, d] = wkRyanAt(), [x, z, out] = roadSoft(s - 0.72 * e - go, lp(d, -0.74, e)), G = goesOf('ryan', P); P.hidden = false; put(P, x, z, out, 0); if (P.ready) P.group.visible = true;
        if (G) legsF(P, G, (WLK.rDist + go + 0.72 * e) / G.w.stride, 1, 0, restSec(P, t)); else standF(P, x, z, out, t); return; }
      const [s, d] = wkRyanAt(), [x, z] = roadPos(s, d);
""",'ryan')
# the others
i=Y.s.index("          /* (his aunt starts for him as Zavier goes, and stops: he is seeing to it) */"); j=Y.s.index("      LWAYS.set(T, J); return J;",i)
Y.s=Y.s[:i]+"""          /* (his aunt starts for him as Zavier goes, and stops: he is seeing to it) */
          const first = n === 'lily' ? [{ t: T.go + 0.55, go: [roadPos(q.s + 0.62, q.d - 0.08)], v: 1.0, up: 0.5, down: 0.6 }] : [], slow = AWK.v * H.v / 1.38, tq = T.zv54A3 + 0.35 + 0.35 * H.go, o = (acts) => ({ at: [x, z], ry: q.ry, from: n === 'lily' ? T.go : t0 - 0.05, to: T.village + 0.1, off: i * 0.37, beat: 0, side: { rose: -1, lily: 1, mala: -1, meiling: 1, ravi: -1, benny: 1, desmond: -1, jason: 1 }[n] || 1, acts });
          /* (Jason goes with them; before he asks he has stopped and come round to the two behind him; he asks it going backwards; and at "Walk first." he goes on) */
          if (n === 'jason' && T.js54A1 != null) { const tj = T.js54A1, [zx, zz] = roadPos(WLKP.s1 - aOut(tj + 1.2, T), 0.15), A0 = [{ t: t0 + 0.45, go: pts, v: slow, up: 0.8 }, { t: tj - 1.35, stop: 0.75 }, { t: tj - 0.75, face: [zx, zz] }], [px, pz] = journeyAt(walkedOut(n, o(A0)), tj + 0.1), [ps, pd] = roadOf(px, pz), b = roadPos(ps - 1.0, lp(pd, 0.3, 0.4)), P2 = []; for (let m = 1; m <= 60; m++) P2.push(roadPos(ps - 1.0 - m * 0.5, lp(lp(pd, 0.3, 0.4), 0.05, smo(c01(m * 0.5 / 4)))));
            return journey(n, o(A0.concat([{ t: tj + 0.1, step: [b[0] - px, b[1] - pz], secs: 2.5 }, { t: T.zv54A3 + 0.55, go: P2, v: H.v, up: 0.85 }]))); }
          return journey(n, o(first.concat([{ t: t0 + H.go, go: pts, v: slow, up: 0.85, on: [tq, H.v, 1.2] }]))); }), 0.7, T.village, 'ending A, going home');
"""+Y.s[j:]
i=Y.s.index("      const endEye = () => { const [x, z] = roadPos(WLKP.s1, WLKP.d1); return [x, EYE, z]; };"); j=Y.s.index("      const keys = [",i)
Y.s=Y.s[:i]+"""      const tGo = T.hold + 0.25, TL = STATION.turn.line, LW = lineWays(others, TL.s, TL.dir, T, tGo), endEye = aWalkEye(T), who = (n) => () => { const [x, z] = journeyAt(LW[n], FT54); return [x, 1.55, z]; };
      const ahead = () => P3(endEye.s() - 12, 0.2, 1.3);
"""+Y.s[j:]
Y.rep("        keyAt(T.ds54A1 + 0.75, 'desmond', endEye, spot(dI), { fp: 60, fd: 50, turn: true }),\n        keyAt(T.js54A1 + 0.3, 'jason', endEye, spot(jI), { fp: 58, fd: 48 }),","        keyAt(T.hold + 0.04, 'walk him out', endEye, wkAt, { fp: 60, fd: 50 }),\n        keyAt(T.ds54A1 + 0.75, 'desmond', endEye, who('desmond'), { fp: 60, fd: 50, turn: true }),\n        keyAt(T.js54A1 + 0.3, 'jason', endEye, who('jason'), { fp: 58, fd: 48 }),",'keys')
Y.rep("      const tGo = T.zv54A3 + 0.35, TL = STATION.turn.line, LW = lineWays(others, TL.s, TL.dir, T, tGo);\n      return stubFilm('endA'","      return stubFilm('endA'",'old tGo')
Y.rep("for (const n of others) journeyF(cast[n], LW[n], t); homeLooks(t, tGo); homeBoy('A', T, t); morningOff(); }","for (const n of others) journeyF(cast[n], LW[n], t); aLooks(t, T); wkRyan(t, T); morningOff(); }",'home')
Y.rep("if (t >= tGo) { for (const n of others) journeyF(cast[n], LW[n], t); } else {","if (t >= tGo) { for (const n of others) journeyF(cast[n], LW[n], t); aLooks(t, T); } else {",'looks')
Y.rep("        const wo = roadWalk(s0 + v * HOMEOUT,","        const wo = k === 'A' ? aWalkEye(T) : roadWalk(s0 + v * HOMEOUT,",'walk out')
if Y.s.count("dI = others.indexOf('desmond'), jI = others.indexOf('jason');\n      const spot = (i) => { const q = turnSpot(i), [x, z] = roadPos(q.s, q.d); return [x, 1.55, z]; };\n      const tGo = T.hold")==1:
    Y.rep(", dI = others.indexOf('desmond'), jI = others.indexOf('jason');\n      const spot = (i) => { const q = turnSpot(i), [x, z] = roadPos(q.s, q.d); return [x, 1.55, z]; };\n      const tGo = T.hold",";\n      const tGo = T.hold",'unused')
Y.rep("    function picEndA(T) {","""    /* THEIR EYES, GOING HOME (ending A): Desmond over his shoulder to the two behind him as he says "Come, come.", and then not again; Jason, come round, to him who will not answer; and everybody's on the ground before their own feet, one after another, from "Walk first." on, but for Auntie Lily once, for her boy */
    function aLooks(t, T) {
      const down = (n, a, k = 0.55) => { const P = cast[n], q = k * smo(c01((t - a) / 1.0)); if (!P || !P.group || !(q > 0.002)) return null; const p = P.group.position, ry = P.group.rotation.y; return [[p.x + Math.sin(ry) * 1.9, 0.05, p.z + Math.cos(ry) * 1.9], q]; };
      const him = (() => { const [x, z] = roadPos(WLKP.s1 - aOut(t, T), 0.15); return [x, 1.62, z]; })(), t1 = T.zv54A3 + 0.7;
      LINE.back.filter(n => n !== 'ryan').forEach((n, i) => { const P = cast[n]; if (!P || !P.ready) return; const L = []; let d = down(n, n === 'desmond' ? T.ds54A1 + 1.75 : t1 + 0.17 * i, n === 'desmond' ? 0.7 : 0.55);
        const back = n === 'desmond' ? smo(c01((t - T.ds54A1 + 0.15) / 0.5)) * (1 - smo(c01((t - T.ds54A1 - 1.35) / 0.6))) : n === 'jason' ? smo(c01((t - T.js54A1 + 0.9) / 0.6)) * (1 - smo(c01((t - T.zv54A3 - 0.75) / 0.6))) : 0; if (d) L.push([d[0], d[1] * (1 - back)]);
        if (back > 0.002) { const p = P.group.position, ry = P.group.rotation.y, a0 = Math.atan2(him[0] - p.x, him[2] - p.z) - ry, a = ry + Math.max(-1.7, Math.min(1.7, Math.atan2(Math.sin(a0), Math.cos(a0)))); L.push([[p.x + Math.sin(a) * 3, him[1], p.z + Math.cos(a) * 3], back]); }
        if (L.length) lookMix(P, L, 0.95); });
      const s = T.zv54A3 + 0.35; if (t > s + 4) homeLooks(t, s);
    }
    function picEndA(T) {""",'aLooks')
# the flight's shafts: seen, and no more
Y.done()
H=E('c_yphone.js')
H.rep("d = z.y < -0.03 ? (led.y - 0.02) / -z.y : 99, far = Math.min(d, 9);","d = z.y < -0.03 ? (led.y - 0.02) / -z.y : 99, far = 0.86 * Math.min(d, 9);",'far')
H.rep("led.z + z.z * far], op: 0.075 };","led.z + z.z * far], op: d < 4 ? 0.013 : 0.026 };",'op')
H.done()
W=E('c_yhome.js')
W.rep("function homeGone(k, T, t) { const s0 = RS.lampA - (k === 'A' ? 0.9 : 2), v = 1.4;","function homeGone(k, T, t) { const s0 = RS.lampA - 2, v = 1.4;",'homeGone')
W.done()
