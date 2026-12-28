"""edit31.py: the fence with phones held up: Jason, Mei Ling, Desmond, from the first picture until they turn for home"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("    function fenceF(t) { const W = fenceWays(FN54), J = t < W.cut ? W.go : W.IN; for (const n of FENCE.order) journeyF(cast[n], J[n], t); }\n",
"""    /* THREE OF THEM HOLD A PHONE UP (c_yphone.js), from the first picture until they turn for home: Jason's light goes over the stair and up it, restless; Mei Ling's goes slowly along the grass to the fence, and to the board as she reads it; Desmond's is low, near his own feet more than not, and goes back down the road when he can. [road metres from the stair, metres across] of where each light lies, a function of the clock; a phone's light is
       gone in a dozen metres, so nobody's reaches the house */
    const FPHONE = { jason: (t) => [-0.35 + 1.5 * Math.sin(t * 0.61 + 0.4) + 0.5 * Math.sin(t * 1.7), -8.2 - 2.7 * Math.sin(t * 0.43 - 0.9) - 0.6 * Math.sin(t * 1.31)], meiling: (t) => { const k = smo(c01((t - 18.6) / 1.6)) * (1 - smo(c01((t - 24.5) / 2.2))); return [lp(-4.6 + 1.9 * Math.sin(t * 0.33 + 2.0), 1.4, k), lp(-9.0 - 1.6 * Math.sin(t * 0.27 + 0.5), -13.2, k)]; }, desmond: (t) => [-4.9 + 1.1 * Math.sin(t * 0.52 + 1.1) + 0.35 * Math.sin(t * 2.3), -5.1 - 1.0 * Math.sin(t * 0.37 + 2.4)] };
    const FPDOWN = { jason: 5.2, meiling: 3.4, desmond: 0.55 };      // (seconds after "We go back the same way" at which each lets it sink)
    const slopePt = (s, d) => { const at = (a, b) => P3(RS.stair + a, b, slopeAt(b)), p = at(s, d), a = at(s + 0.4, d), b = at(s - 0.4, d), c = at(s, d + 0.4), e = at(s, d - 0.4), x1 = a[0] - b[0], y1 = a[1] - b[1], z1 = a[2] - b[2], x2 = c[0] - e[0], y2 = c[1] - e[1], z2 = c[2] - e[2], n = [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2]; if (n[1] < 0) for (let i = 0; i < 3; i++) n[i] = -n[i]; return [p[0], p[1], p[2], n]; };
    function fencePhones(t) { const W = fenceWays(FN54); phonesUpClear(); ['desmond', 'jason', 'meiling'].forEach((n, i) => { const M = DBM.list[i], t0 = FN54.zv54f4 + FPDOWN[n], k = t < W.cut ? 1 - smo(c01((t - t0) / 0.8)) : 0; if (!(k > 0.002)) { if (M) M.visible = false; return; }
        const G = slopePt(...FPHONE[n](t)), w = phoneHeld(n, k, t + i * 1.7, G, 1, G); if (M) { if (w) beamAt(M, [w.led.x, w.led.y, w.led.z], G, 0.021 * w.on); else M.visible = false; } }); phonesUpLay(); }
    function fenceF(t) { armsGiven(); const W = fenceWays(FN54), J = t < W.cut ? W.go : W.IN; for (const n of FENCE.order) journeyF(cast[n], J[n], t); fencePhones(t); }
""",'fence')
Y.rep("    function picFence(T) {\n","    function picFence(T) {\n      beamsMake(); phonesUpMake();\n",'make')
Y.rep("return stubFilm('fence', keys, [[0, 'HILL']], (t) => { fenceF(t); fenceLooks(t, T); }, PA ? (t) => premF(t, T, PA.VR) : null, premOff);","return stubFilm('fence', keys, [[0, 'HILL']], (t) => { fenceF(t); fenceLooks(t, T); }, PA ? (t) => premF(t, T, PA.VR) : null, () => { premOff(); beamsOff(); phonesUpOff(); });",'end')
Y.done()
p='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2/masters/v32.0/parts/c_castlight.js'; s=open(p,encoding='utf-8').read()
a="      const H = PHN54.list[i]; if (!H) return; const b = P.bone;"
assert s.count(a)==1
s=s.replace(a,"      const H = PHN54.list[i]; if (!H) return; if (P.phoneUp54) { const U = P.phoneUp54, c = U.c; H.k = PHN54.on && !morning && P.group.visible ? 0.42 * v * H.br * U.on : 0; H.at[1] = -999; H.g[0] = c.x; H.g[1] = c.y; H.g[2] = c.z; H.on = 0; return; }      // (held up, c_yphone.js: its screen's light on the face of who holds it, none on the path)\n      const b = P.bone;")
open(p+'.new','w',encoding='utf-8').write(s); import os; os.replace(p+'.new',p); print('castlight laid')
