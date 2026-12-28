"""edit13.py: after the first motion check on everybody's pieces"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("const g = out[o.n] ? journeyAt(out[o.n], t) : o.A; worst","const g = journeyAt(out[o.n] || o, t); worst",'waysApart others')
Y.rep("}   // (who has not gone yet stands where their way begins)","}   // (who has not been placed yet goes as they would by themselves)",'words')
# looks mixed
Y.rep("    /* a look over a shoulder on the way home:","""    /* SEVERAL THINGS LOOKED AT, ONE GIVING WAY TO ANOTHER: `L`, [a point, how much] each; the face goes by the direction between them, never from one to the other in a picture */
    const _lmA = new THREE.Vector3();
    function lookMix(P, L, reach) {
      if (!P || !P.ready || !P.head) return; let s = 0, x = 0, y = 0, z = 0; P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_lmA); for (const [p, k] of L) { if (!(k > 0.002) || !p) continue; const dx = p[0] - _lmA.x, dy = p[1] - _lmA.y, dz = p[2] - _lmA.z, d = Math.hypot(dx, dy, dz) || 1; s += k; x += dx / d * k; y += dy / d * k; z += dz / d * k; }
      const d = Math.hypot(x, y, z); if (!(s > 0.002) || d < 1e-4) return; lookNow(P, [_lmA.x + x / d * 4, _lmA.y + y / d * 4, _lmA.z + z / d * 4], Math.min(1, s), reach, 0);
    }
    /* a look over a shoulder on the way home:""",'lookMix')
Y.rep("if (!P1 || !P1.ready) return; if (up > 0.002) lookNow(P1, crownPt(), up, 0.9, 0); else if (at > 0.002) lookNow(P1, ryanFace(), at, 0.6, 0); else if (him > 0.002) lookNow(P1, [stand[0], 1.6, stand[2]], him, 0.6, 0); });","lookMix(P1, [[crownPt(), up], [ryanFace(), at], [[stand[0], 1.6, stand[2]], him]], 0.85); });",'B looks')
Y.rep("up = smo(c01((t - w.tip) / 0.8)) * (1 - smo(c01((t - td) / 0.7))), at = smo(c01((t - w.stands + 0.3) / 0.8)) * (1 - smo(c01((t - w.tip) / 0.5))),","up = smo(c01((t - w.tip) / 1.1)) * (1 - smo(c01((t - td) / 0.95))), at = smo(c01((t - w.stands + 0.3) / 1.0)) * (1 - smo(c01((t - w.tip) / 1.0))),",'B looks slower')
Y.rep("him = smo(c01((t - td - 0.35) / 0.6)) * (1 - smo(c01((t - T.zv54B4 - 2.6 - 0.17 * k) / 0.6)));","him = smo(c01((t - td - 0.1) / 0.95)) * (1 - smo(c01((t - T.zv54B4 - 2.5 - 0.17 * k) / 0.8)));",'B him')
Y.rep("if (!P1 || !P1.ready) return; const td = T.zv54C3 + 0.7 + 0.32 * ((i * 3) % 8) + (n === 'jason' ? 0.5 : 0), up = smo(c01((t - tipAt[n]) / 0.9)) * (1 - smo(c01((t - td) / 0.7))), him = smo(c01((t - td - 0.3) / 0.6)) * (1 - smo(c01((t - T.zv54C3 - 4.3 - 0.1 * i) / 0.6)));","const td = T.zv54C3 + 0.6 + 0.3 * ((i * 3) % 8) + (n === 'jason' ? 0.4 : 0), up = smo(c01((t - tipAt[n]) / 1.1)) * (1 - smo(c01((t - td) / 0.95))), him = smo(c01((t - td - 0.05) / 0.95)) * (1 - smo(c01((t - T.zv54C3 - 4.2 - 0.1 * i) / 0.8)));",'C looks')
Y.rep("        if (up > 0.002) lookNow(P1, crownPt(), up, 0.95, 0); else if (him > 0.002) lookNow(P1, [side[0], 1.55, side[2]], him, 0.6, 0); });","        lookMix(P1, [[crownPt(), up], [[side[0], 1.55, side[2]], him]], 0.9); });",'C mix')
# small steps smaller
Y.rep("step: back(0.55), secs: 0.9 }); s0 = STATION.turn.line.s + 3.2 - 0.55;","step: back(0.34), secs: 1.05 }); s0 = STATION.turn.line.s + 3.2 - 0.34;",'jason C back')
Y.rep("acts.push({ t: T.ry54C2 + 0.95, step: back(0.36), secs: 0.85 }); if (n === 'rose') acts.push({ t: T.ry54C2 + 2.0, step: back(0.34), secs: 0.95 });","acts.push({ t: T.ry54C2 + 0.95, step: back(0.3), secs: 1.05 }); if (n === 'rose') acts.push({ t: T.ry54C2 + 2.0, step: back(0.3), secs: 1.05 });",'C backs')
Y.rep("jason: [{ t: T.beams + 1.05, step: back54(-0.42, 0.1), secs: 1.0 }], meiling: [{ t: T.bn54D1 + 0.2, step: back54(-0.05, -0.34), secs: 0.95 }]","jason: [{ t: T.beams + 1.05, step: back54(-0.31, 0.08), secs: 1.1 }], meiling: [{ t: T.bn54D1 + 0.2, step: back54(-0.05, -0.29), secs: 1.05 }]",'D steps')
# paces
Y.rep("rose: { go: 0.0, v: 1.37, to: [[3, -0.5]] }, lily: { go: 0.25, v: 1.345,","rose: { go: 0.0, v: 1.30, to: [[3, -0.5]] }, lily: { go: 0.25, v: 1.30,",'rose A')
Y.rep("mala: { go: 0.35, v: 1.385,","mala: { go: 0.35, v: 1.35,",'mala A'); Y.rep("meiling: { go: 0.5, v: 1.375,","meiling: { go: 0.5, v: 1.36,",'ml A')
Y.rep("desmond: { go: 0.5, v: 1.62,","desmond: { go: 0.5, v: 1.56,",'desmond A')
Y.rep("}[n]) || MORNAT","}[n]) || MORNAT",'none') if False else None
# the road home: walking already as the picture finds them, and still as it leaves them
Y.rep("const wo = roadWalk(s0, s1, 0.1, 0.1, T.walk, T.village - 0.01), woAt","const wo = roadWalk(s0, s1, 0.1, 0.1, T.walk, T.village - 0.01, HOMEEVEN), woAt",'wo')
# D: they have gone home by the evening
Y.done()
H=E('c_yhome.js')
H.rep("    function homeGone(k, T, t) { const s0 = RS.lampA - (k === 'A' ? 0.9 : 2), s1 = Math.max(RS.spawn + 10, s0 - 1.4 * (T.village - T.walk)), W = walkProf(t, T.walk, T.village - 0.01);","    /* (28 Dec 2026: he and the boy set off as the picture cut to them and had stopped by its end, a start and a stop nobody has a reason for: they are on their way, before it and after) */\n    const HOMEEVEN = { ta: 0.02, td: 0.02 };\n    function homeGone(k, T, t) { const s0 = RS.lampA - (k === 'A' ? 0.9 : 2), s1 = Math.max(RS.spawn + 10, s0 - 1.4 * (T.village - T.walk)), W = walkProf(t, T.walk, T.village - 0.01, HOMEEVEN.ta, HOMEEVEN.td);",'homeGone')
H.done()
M=E('c_ymorning.js')
M.rep("      for (const n of NINE) if (!atDoor.includes(n)) hideF(cast[n]);","      for (const n of NINE) if (!atDoor.includes(n) || (k === 'D' && t >= later)) hideF(cast[n]);      // (D's evening: they have all been seen to and gone home, one behind another they had stood in the dark room, Uncle Benny in the shut door)",'D evening')
M.rep("      atDoor.forEach((n, i) => { const P = cast[n]; if (!P) return;","      atDoor.forEach((n, i) => { const P = cast[n]; if (!P || (k === 'D' && t >= later)) return;",'D evening 2')
M.done()
G=E('c_ygait.js')
G.done(); print('ok')
