"""edit39.py: a held phone, its light and its beam belong to whoever holds it (a picture that leaves somebody out leaves them out whole); the light a point, not a ball; down in the near pictures; Mei Ling's light on the board; Jason back at "Jason!" """
import re
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
H=E('c_yphone.js'); s=H.s
i=s.index("      const mb = new THREE.MeshBasicMaterial({ color: 0x0c0e12 })"); j=s.index("      /* (what it lies on made brighter")
s=s[:i]+"""      const mb = new THREE.MeshBasicMaterial({ color: 0x0c0e12 }), ms = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), color: 0xb9c4d6 }); mats.push(mb, ms); owned.push(b, cam, f);
      /* (each phone, its small hard light, its beam and its lens hang on whoever holds it, in the world's own measure: a picture that leaves somebody out of it leaves out what they hold) */
      const one = (nm) => { const g = new THREE.Group(); for (const [q, m] of [[b, mb], [cam, mb], [f, ms]]) { const o = new THREE.Mesh(q, m); o.frustumCulled = false; g.add(o); } g.matrixAutoUpdate = false; g.visible = false; g.name = nm; return g; };
      HOLD54().forEach((n, i) => { const G = new THREE.Group(); G.matrixAutoUpdate = false; G.name = 'what ' + n + ' holds up'; if (cast[n] && cast[n].group) cast[n].group.add(G); else world.add(G); const ph = one('a phone held up'); G.add(ph);
        const m = new THREE.SpriteMaterial({ map: glowTex, color: 0xf6f8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); m.toneMapped = false; mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 7; sp.name = "a held phone's light, seen from before"; G.add(sp);
        /* (a torch is a small hard light to whoever it is turned toward, and nothing from behind: asked of the lens that takes this picture, as it takes it) */
        const F = { on: 0, z: new THREE.Vector3(0, 0, 1) }; sp.onBeforeRender = (r, sc, cam2) => { _pB.setFromMatrixPosition(cam2.matrixWorld).sub(sp.position); const d = _pB.length(), f2 = _pB.multiplyScalar(1 / Math.max(0.01, d)).dot(F.z), q = smo(c01((f2 - 0.10) / 0.75)) * F.on; sp.scale.setScalar(0.001 + q * (0.045 + 0.0125 * d)); m.opacity = Math.min(1, 1.15 * q); sp.updateMatrixWorld(true); };
        PH54.of[n] = { i, G, ph, sp, F }; }); { const g = one('a phone that fell'); world.add(g); PH54.fell = g; }
"""+s[j:]
s=s.replace("const PH54 = { made: false, n: 0, body: null, face: null, flare: [], lit: [], who: {} }","const PH54 = { made: false, of: {}, fell: null, lit: [], who: {} }, HOLD54 = () => LINE.back.filter(n => n !== 'ryan')")
i=s.index("    /* laid, once everybody holds what they hold; `off` when a film ends */"); j=s.index("    function phonesUpClear()")
s=s[:i]+"""    /* laid, once everybody holds what they hold; `off` when a film ends */
    function phonesUpLay() {
      if (!PH54.made) return; let m = 0; const up = new THREE.Vector3(0, 1, 0);
      for (const n in PH54.of) { const O = PH54.of[n], w = PH54.who[n], P = cast[n]; O.ph.visible = !!(w && w.seen > 0.01); O.sp.visible = !!(w && w.on > 0.01); if (!w || !P) continue; O.G.matrix.copy(P.group.matrixWorld).invert(); O.G.matrixWorldNeedsUpdate = true; O.ph.matrix.copy(w.M); O.ph.matrixWorldNeedsUpdate = true;
        if (w.on > 0.01) { O.sp.position.copy(w.led).addScaledVector(w.z, 0.012); O.F.on = w.on; O.F.z.copy(w.z); }
        if (w.ground && w.on > 0.02) { const g = w.ground, near = Math.hypot(g[0] - w.led.x, g[1] - w.led.y, g[2] - w.led.z), wide = g[4] || 0.55 + 0.30 * near, e = w.on * (g[5] != null ? g[5] : Math.min(1, 7 / (1.5 + near))); _pQ.setFromUnitVectors(up, _pB.set(...g[3]).normalize()); _pM.compose(_pC.set(g[0], g[1], g[2]).addScaledVector(_pB, 0.10 + 0.004 * m), _pQ, _pS.set(wide, 1, wide * (g[4] ? 1 : 1.35))); for (const q of PH54.lit) q.setMatrixAt(m, _pM); for (const q of PH54.lit.slice(0, 2)) q.setColorAt(m, _pCol.setRGB(0.62 * e, 0.66 * e, 0.74 * e)); PH54.lit[2].setColorAt(m, _pCol.setRGB(0.020 * e, 0.023 * e, 0.029 * e)); m++; } }
      { const w = PH54.who.fallen; PH54.fell.visible = !!w; if (w) { PH54.fell.matrix.copy(w.M); PH54.fell.matrixWorldNeedsUpdate = true; } }
      for (const q of PH54.lit) { q.count = m; q.visible = m > 0; if (m) { q.instanceMatrix.needsUpdate = true; q.instanceColor.needsUpdate = true; } }
    }
    /* somebody's beam (c_yfilm.js DBM: made for ending D) and the lens it comes out of, hung on them with the phone; `to` null: none */
    function phoneBeam(n, to, op, lens) { const O = PH54.of[n], M = O && DBM.list[O.i], L = O && DBM.lens[O.i], w = PH54.who[n]; if (!M) return; if (M.parent !== O.G) O.G.add(M); if (L && L.parent !== O.G) O.G.add(L); if (!w || !to) { M.visible = false; lensAt(O.i, [0, -9, 0], 0); return; } const p = [w.led.x, w.led.y, w.led.z]; beamAt(M, p, to, op * w.on); lensAt(O.i, p, lens * w.on); L.scale.setScalar(0.055); }
"""+s[j:]
s=s.replace("if (PH54.made) { for (const q of [...PH54.body, PH54.face, ...PH54.lit]) { q.count = 0; q.visible = false; } for (const s of PH54.flare) s.visible = false; } }","if (PH54.made) { for (const q of PH54.lit) { q.count = 0; q.visible = false; } for (const n in PH54.of) { const O = PH54.of[n]; O.ph.visible = O.sp.visible = false; } PH54.fell.visible = false; } }")
H.s=s; H.done()
Y=E('c_yfilm.js')
Y.rep("    function fencePhones(t) { const W = fenceWays(FN54); phonesUpClear(); ['desmond', 'jason', 'meiling'].forEach((n, i) => { const M = DBM.list[i], t0 = FN54.zv54f4 + FPDOWN[n], k = t < W.cut ? 1 - smo(c01((t - t0) / 0.8)) : 0; if (!(k > 0.002)) { if (M) M.visible = false; lensAt(i, [0, -9, 0], 0); return; }",
      "    /* (while the picture is on Master Zavier's face they let them sink: the two friends and Desmond are seen near after it, from the chest up, and no hand; the two lift theirs again behind Desmond's picture) */\n    const FPSINK = { jason: (T) => [T.js54f3 - 1.6, T.ds54f1 + 0.9], meiling: (T) => [T.js54f3 - 2.3, T.ds54f1 + 1.5], desmond: (T) => [T.js54f3 - 3.0, 1e9] };\n    function fencePhones(t) { const T = FN54, W = fenceWays(T); phonesUpClear(); ['desmond', 'jason', 'meiling'].forEach((n, i) => { const [s0, s1] = FPSINK[n](T), k = t < W.cut ? (1 - smo(c01((t - T.zv54f4 - FPDOWN[n]) / 0.8))) * (1 - smo(c01((t - s0) / 0.9)) * (1 - smo(c01((t - s1) / 0.9)))) : 0; if (!(k > 0.002)) { phoneBeam(n, null); return; }",'sink')
i=Y.s.index("        const F = FPHONE[n](t, FN54), G = slopePt(...F.g), to ="); j=Y.s.index("}); phonesUpLay(); }",i)
Y.s=Y.s[:i]+"""        const F = FPHONE[n](t, T), G = slopePt(...F.g), to = F.up > 0.001 ? [0, 1, 2].map(q => lp(G[q], F.sky[q], F.up)) : G, w = phoneHeld(n, k, t + i * 1.7, to, 1, F.lie ? F.lie : F.up < 0.12 ? G : null); phoneBeam(n, w ? to : null, 0.021, 0.085); """+Y.s[j:]
# Mei Ling's light on the board: comes in from the left, finds the words, trembles there
Y.rep("return { g: [s, d], up: k, sky: (() => {","const a = c01((t - T.ml54f1 + 0.35) / 1.15), bs = lp(-1.6, 2.15, rtEase(a)) + 0.10 * Math.sin(t * 2.1) + 0.07 * Math.sin(t * 5.3), bh = lp(11.1, 11.95, rtEase(a)) + 0.07 * Math.sin(t * 2.9), bp = P3(RS.stair + bs, -25.6, bh), on = smo(c01((t - T.ml54f1 + 0.45) / 0.35)) * (1 - smo(c01((t - T.zv54f1 - 0.2) / 0.5))); return { g: [s, d], up: k, lie: on > 0.01 ? [bp[0], bp[1], bp[2], BOARDN(), 1.75, 0.95 * on] : null, sky: (() => {",'board')
Y.rep("    const FPDOWN = {","    const BOARDN = () => { const a = P3(RS.stair + 2, -26, 0), b = P3(RS.stair + 2, -20, 0), d = Math.hypot(b[0] - a[0], b[2] - a[2]); return [(b[0] - a[0]) / d, 0, (b[2] - a[2]) / d]; };      // (it looks at the road)\n    const FPDOWN = {",'boardn')
Y.rep("{ t: T.zv54f2 + 1.4, step:","{ t: T.ly54f1 - 0.2, step:",'back'); Y.rep("return [q.x - a[0], q.z - a[1]]; })(), secs: 2.4 }];","return [q.x - a[0], q.z - a[1]]; })(), secs: 1.7 }];",'back2')
Y.rep("up = smo(c01(u / 0.9)) * (1 - smo(c01((u - 2.3) / 1.3)));","up = smo(c01(u / 0.75)) * (1 - smo(c01((u - 1.85) / 0.8)));",'sky')
Y.rep("-22.9 + 3.4 * (u - 1.35), 13.9 + 0.9 * (u - 1.35), -157.7 + 2.2 * (u - 1.35)","-22.9 + 5.2 * (u - 1.25), 13.75 + 1.4 * (u - 1.25), -157.7 + 3.4 * (u - 1.25)",'sweep')
# ending D: the same beams, by who holds them
i=Y.s.index("          others.forEach((n, i) => { const M = DBM.list[i], P = cast[n], w = PH54.who[n], to = aimD(i, t)"); j=Y.s.index("          /* (his own, the tenth, from under the lens) */",i)
Y.s=Y.s[:i]+"""          others.forEach((n, i) => { const P = cast[n], w = PH54.who[n], to = aimD(i, t); if (w) phoneBeam(n, to, 0.09, 0.09); else if (P && P.ready && !(P.acts && P.acts.Arm_Phone) && DBM.list[i]) { const op = 0.09 * heldD(n, t); beamAt(DBM.list[i], handROf(P, spot(n)), to, op); }      // (a body whose raised arm has not come with its file: at the hand that hangs)
            else phoneBeam(n, null); poolAt(i, to, 0.09 * (w ? w.on : 0) * k); });
"""+Y.s[j:]
Y.rep("ravi: T.js54o1 != null ? [[T.js54o1 + 1.5, 'Stand_and_Chat', 1.45, 2.9]] : [] });","ravi: T.js54o1 != null ? [[T.bn54o1 + 1.9, 'Stand_and_Chat', 1.45, 2.9], [T.js54o1 + 1.5, 'Stand_and_Chat', 1.45, 2.9]] : [] });",'ravi')
Y.done()
