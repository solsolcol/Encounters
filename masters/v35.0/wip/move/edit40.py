"""edit40.py: the fence by DIR's list of 13:33: where each light goes is his (points and seconds), the arms, the phones, the beams and what they lie on are mine; Jason one step and back; Desmond turns to him; at the end two look round to him as he comes past"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
i=Y.s.index("    /* (JASON WOULD GO UP: two steps toward the stair"); j=Y.s.index("    function fenceWays(T)")
Y.s=Y.s[:i]+"""    /* (JASON WOULD GO UP: he sets one foot for the stair, and "We stop here. Nobody goes up."; he calls from there, and at his name comes back to her. DESMOND turns to him as he shouts, his light on his back) */
    const FACTS = { jason: (T, q) => [{ t: T.zv54f1 - 0.6, step: [-0.44, 0.10], secs: 0.75 }, { t: T.ly54f1 + 0.45, step: [0.44, -0.10], secs: 0.9 }], desmond: (T, q) => [{ t: T.js54f2 + 0.4, face: q.ry - 1.05 }, { t: T.zv54f2 + 1.3, face: q.ry }] };
"""+Y.s[j:]
Y.rep("acts: (n === 'jason' ? FSTEP(T, q) : []).concat([","acts: (FACTS[n] && T.zv54f1 != null ? FACTS[n](T, q) : []).concat([",'acts')
i=Y.s.index("    /* THREE OF THEM HOLD A PHONE UP (c_yphone.js), from the first picture until they turn for home"); j=Y.s.index("    const BOARDN = () =>")
Y.s=Y.s[:i]+"""    /* THEIR TELEPHONES ARE LIT (28 Dec 2026, MAIN's decision after two strangers read the storyboard: "whose torch? Nobody carries one", "nobody points, huddles or lifts a phone", "80 to 90 % black"): Jason's, Mei Ling's and Desmond's, from the first picture on, held up (c_yphone.js). What each lights says who they are (DIR's): JASON's goes all over the house, up past whoever looks down from it at "Hello? Anybody home?" (the picture from
       above: it passes over the lens), drops at his name, and is up there again with "Nothing happen leh"; MEI LING's goes up the stair a step at a time and finds the board's words; DESMOND's never leaves the ground at his own feet, but for once Jason's back, and is on the road home before anybody has said so. Going home each lights the path before their own feet, and while they wait for him. Made of points and seconds: [second,
       point], each gone over to in the time before it; 'go': three metres before their feet */
    const FPHONE = ['jason', 'meiling', 'desmond'], FPT = new WeakMap();
    function fencePts(T) { const S = RS.stair, L = XS.left, foot = P3(S, L - 0.6, 0.3), low = P3(S, L - 5.5, slopeAt(L - 5.5)), top = P3(S, L - 0.4 - HILLTOP.run + 0.6, HILLTOP.rise), wall = P3(S - HILLTOP.blk, L - 0.4 - HILLTOP.run - 7, HILLTOP.rise + 5.2), win = P3(S - HILLTOP.blk - 5, L - 0.4 - HILLTOP.run - 7, HILLTOP.rise + 2.2), up = [-22.9, 13.75, -157.7], bd = HILL54.at ? [HILL54.at.x, HILL54.at.y, HILL54.at.z] : top, js = FENCE.at.jason, ds = FENCE.at.desmond, own = (q, k) => [q.x + Math.sin(q.ry) * k, 0.03, q.z + Math.cos(q.ry) * k], home = P3(S - 13, -0.4, 0.03), G = 'go';
      return { jason: [[0, low], [1.9, low], [3.4, top], [5.2, wall], [T.js54f1 + 1.6, win], [T.bn54f1 + 2, wall], [T.js54f2 + 0.35, wall], [T.js54f2 + 1.05, up], [T.js54f2 + 1.35, up], [T.ly54f1 + 0.1, wall], [T.ly54f1 + 0.75, own(js, 1.3)], [T.js54f3 - 0.35, own(js, 1.3)], [T.js54f3 + 0.45, win], [T.zv54f4 + 0.6, wall], [T.zv54f4 + 5.6, G]],
        meiling: [[0, foot], [2.4, foot], [5.0, low], [T.rs54f1, low], [T.bn54f1 + 1.5, top], [T.ml54f1 - 0.35, top], [T.ml54f1 + 0.5, bd], [T.zv54f1 + 0.9, bd], [T.zv54f1 + 2.0, foot], [T.zv54f4 + 1.2, foot], [T.zv54f4 + 3.6, G]],
        desmond: [[0, own(ds, 1.0)], [T.js54f2 + 0.2, own(ds, 1.0)], [T.js54f2 + 0.95, [js.x - 0.4, 1.35, js.z + 0.1]], [T.ly54f1 + 1.2, [js.x, 1.2, js.z]], [T.zv54f2 + 1.6, own(ds, 1.1)], [T.ds54f1 + 0.6, own(ds, 1.1)], [T.ds54f1 + 1.7, home], [T.zv54f4 + 0.4, home], [T.zv54f4 + 1.4, G]] }; }
    /* how far each arm is up: Jason's high and careless, Mei Ling's at her chest, Desmond's low and close to him; let sink while the picture is on Master Zavier's face (the two friends and Desmond are seen near after it, from the chest up, lit from under by what they hold, and no hand), the two up again behind Desmond's picture, and down for the way home, each a little lifted still, to see by */
    const FPUP = { jason: [1, (T) => [T.js54f3 - 1.6, T.ds54f1 + 0.9, T.zv54f4 + 5.0]], meiling: [0.88, (T) => [T.js54f3 - 2.3, T.ds54f1 + 1.5, T.zv54f4 + 3.0]], desmond: [0.62, (T) => [T.js54f3 - 3.0, 1e9, 1e9]] }, FPLOW = 0.26;
"""+Y.s[j:]
i=Y.s.index("    const FPDOWN = { jason: 5.2"); j=Y.s.index("    const slopePt = (s, d) =>"); Y.s=Y.s[:i]+Y.s[j:]
i=Y.s.index("    /* (while the picture is on Master Zavier's face they let them sink"); j=Y.s.index("    function fenceF(t) {")
Y.s=Y.s[:i]+"""    function fencePhones(t) { const T = FN54; if (!FPT.has(T)) FPT.set(T, fencePts(T)); const L = FPT.get(T); phonesUpClear(); HILL54.lit = 0; const all = 1 - smo(c01((t - (T.past != null ? T.past : T.end - 0.4)) / 0.3));
      ['desmond', 'jason', 'meiling'].forEach((n, i) => { const P = cast[n], K = L[n]; if (!P || !P.group || !(all > 0.01)) { phoneBeam(n, null); return; } const g = P.group.position, ry = P.group.rotation.y, pt = (p) => (p === 'go' ? [g.x + Math.sin(ry) * 3.0, 0.03, g.z + Math.cos(ry) * 3.0] : p), [hi, F] = FPUP[n], [s0, s1, s2] = F(T);
        const up = (1 - smo(c01((t - s0) / 0.9)) * (1 - smo(c01((t - s1) / 0.9)))) * (1 - smo(c01((t - s2) / 0.9))), k = lp(FPLOW, hi, up);
        let q = 0; while (q < K.length - 1 && t >= K[q + 1][0]) q++; const a = pt(K[q][1]), b = K[q + 1], u = b ? rtEase(c01((t - K[q][0]) / Math.max(0.05, b[0] - K[q][0]))) : 0, e = b ? pt(b[1]) : a, sway = n === 'desmond' ? 0.05 : 0.16, w = Math.hypot(a[0] - g.x, a[2] - g.z) > 8 ? 2.2 : 1;
        let to = [lp(a[0], e[0], u) + sway * w * Math.sin(t * 1.1 + i * 2.1), lp(a[1], e[1], u) + (a[1] < 0.2 && e[1] < 0.2 ? 0 : sway * w * 0.7 * Math.sin(t * 0.8 + i)), lp(a[2], e[2], u) + sway * w * Math.sin(t * 0.9 + i * 1.3)];
        /* (no further round than an arm and a wrist go: his own body is not lit through) */
        { const dx = to[0] - g.x, dz = to[2] - g.z, r = Math.hypot(dx, dz), a0 = Math.atan2(dx, dz) - ry, da = Math.atan2(Math.sin(a0), Math.cos(a0)), m = Math.max(-1.0, Math.min(1.0, da)); if (m !== da) { const rr = Math.min(r, 3.6); to = [g.x + Math.sin(ry + m) * rr, to[1] < 1 ? to[1] : 1.2, g.z + Math.cos(ry + m) * rr]; } }
        /* what it lies on: the hill or the path, as far as the light is near it; the board */
        const [s, d] = roadOf(to[0], to[2]), off = Math.abs(to[1] - slopeAt(d)), on = d > XS.left - 0.4 - HILLTOP.run - 0.5 ? 1 - smo(c01((off - 0.5) / 1.4)) : 0, G = on > 0.02 ? slopePt(s - RS.stair, d) : null, bd = n === 'meiling' && HILL54.at ? smo(c01(1 - Math.hypot(to[0] - HILL54.at.x, to[1] - HILL54.at.y, to[2] - HILL54.at.z) / 3.2)) : 0;
        if (bd > 0) HILL54.lit = 0.42 * bd;      // (the board answers whoever's light is on it: b_yhill.js hillTick)
        const N = bd > 0.02 ? BOARDN() : null, w0 = phoneHeld(n, k, t + i * 1.7, to, all, N ? [to[0] + N[0] * 0.12, to[1], to[2] + N[2] * 0.12, N, 1.7, 0.8 * bd] : G ? [G[0], G[1], G[2], G[3], 0, on] : null); phoneBeam(n, w0 ? to : null, n === 'desmond' ? 0.028 : 0.034, 0.085); }); phonesUpLay(); }
"""+Y.s[j:]
Y.rep("['desmond', S9('js54o1', 0.5), S9('js54o1', 3.2), 'jason'] ])","['desmond', S9('js54o1', 0.5), S9('js54o1', 3.2), 'jason'], ['jason', S9('ly54o3', 0.35), S9('ly54o3', 7.2), 'lily'] ])",'jason lily')
Y.rep("() => { premOff(); beamsOff(); phonesUpOff(); });","() => { premOff(); beamsOff(); phonesUpOff(); HILL54.lit = 0; });",'off')
Y.done()
H=E('c_yphone.js')
# strength: what lies near is e; a patch's own measure where it is given
H.rep("wide = g[4] || 0.55 + 0.30 * near, e = w.on * (g[5] != null ? g[5] : Math.min(1, 7 / (1.5 + near)));","wide = g[4] || 0.55 + 0.30 * near, e = w.on * (g[5] != null ? g[5] : 1) * (g[4] ? 1 : Math.min(1, 7 / (1.5 + near)));",'patch')
# it opens to a glare as it comes round to whoever looks at it
H.rep("const F = { on: 0, z: new THREE.Vector3(0, 0, 1) };","const F = { on: 0, z: new THREE.Vector3(0, 0, 1), a: new THREE.Vector3(0, 0, 1) };",'F')
H.rep("const d = _pB.length(), f2 = _pB.multiplyScalar(1 / Math.max(0.01, d)).dot(F.z), q = smo(c01((f2 - 0.10) / 0.75)) * F.on; sp.scale.setScalar(0.001 + q * (0.045 + 0.0125 * d)); m.opacity = Math.min(1, 1.15 * q);","const d = _pB.length(), f2 = _pB.multiplyScalar(1 / Math.max(0.01, d)).dot(F.z), q = smo(c01((f2 - 0.10) / 0.75)) * F.on, h = Math.pow(Math.max(0, _pB.dot(F.a)), 90) * F.on; sp.scale.setScalar(0.001 + q * (0.045 + 0.0125 * d) + 0.10 * d * h); m.opacity = Math.min(1, 1.15 * Math.max(q, h));",'glare')
H.rep("const p = [w.led.x, w.led.y, w.led.z]; beamAt(M, p, to, op * w.on);","const p = [w.led.x, w.led.y, w.led.z]; O.F.a.set(to[0] - p[0], to[1] - p[1], to[2] - p[2]).normalize(); beamAt(M, p, to, op * w.on);",'aim')
H.done()
W=E('c_yhome.js')
i=W.s.index("    /* (while they wait for him: over a shoulder at him"); j=W.s.index("\n",W.s.index("    function fenceWaits(t, T)"))+1
W.s=W.s[:i]+"""    /* (while they wait for him, two by two: Desmond and Jason, in front, look round for him, and after him as he comes past them on the grass; Auntie Lily for her boy, behind her; the others to the one beside them, or down the road. `FPAST`: where he goes past them: c_zzahim.js) */
    const FPAST = (t, T) => { const L = [[-0.1, -4.35, -174.2], [0.9, -3.4, -172.85], [2.2, -1.75, -171.95], [2.9, -0.76, -171.7]], u = t - T.home; let i = 0; while (i < L.length - 2 && u > L[i + 1][0]) i++; const a = L[i], b = L[i + 1], k = c01((u - a[0]) / (b[0] - a[0])); return [lp(a[1], b[1], k), 1.6, lp(a[2], b[2], k)]; };
    function fenceWaits(t, T) { const h = T.home != null ? T.home : T.end - 3.7; const see = (n, pt, k = 1) => { const P = cast[n]; if (P && P.ready) lookNow(P, pt, k, 0.95, 0); }; see('desmond', FPAST(t, { home: h })); see('jason', FPAST(t - 0.25, { home: h })); overShoulder(cast.lily, t, T.vision - 1, h + 1.0 - T.vision, -1, 1.45, 0.45, 1.1);
      lookIn('benny', 'ravi', t, h - 2, h + 1.1, 0.75); lookIn('meiling', 'mala', t, h - 2, h + 0.5, 0.7); lookIn('mala', 'meiling', t, h + 0.1, h + 3, 0.7); lookIn('rose', 'lily', t, h - 2, h + 0.8, 0.7); }
"""+W.s[j:]
W.done()
