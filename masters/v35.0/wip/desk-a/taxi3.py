# taxi3.py <folder that holds parts/> : THE TAXI, THIRD FORM (DESK A, 25 Dec 2026): over the second: his window from further forward, the empty seat between them seen; half the lamps on the wet glass: his window with the car's own door, a glance at the station; "Thank you." on his face and "Have a good night." on the man it is said to, who nods
import sys
P = sys.argv[1] + '/parts/'
def ed(f, pairs):
    s = open(P + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:100]); s = s.replace(a, b)
    open(P + f, 'w', encoding='utf-8').write(s)
ed('b_world.js', [
 ("const CAB = { z: ST.road[0] + 2.3,", "const CAB = { bead: { value: 1 }, z: ST.road[0] + 2.3,"),
 ("uniforms: { uWet: { value: wetT }, uCabInv: CAB.inv,", "uniforms: { uWet: { value: wetT }, uBead: CAB.bead, uCabInv: CAB.inv,"),
 ("fragmentShader: '#include <common>\\nuniform sampler2D uWet;\\nuniform vec3 uW[5];", "fragmentShader: '#include <common>\\nuniform sampler2D uWet;\\nuniform float uBead;\\nuniform vec3 uW[5];"),
 ("k = max(a.b, b.b) * mix(0.16, 1.0, ff);", "k = max(a.b, b.b) * mix(0.16, 1.0, ff) * uBead;"),
 # the pink side, on whichever side the lens is out
 ("/* ITS PINK SIDE (a Bangkok taxi's paint), drawn only while the lens is out beside it, looking in at her window */\n    const mCabSkin = new THREE.ShaderMaterial({ uniforms: { uCabInv: CAB.inv, uW: CAB.W, uLP: CAB.LP, uLC: CAB.LC, uEye: CAB.eyeV },",
  "/* ITS PINK SIDE (a Bangkok taxi's paint), drawn only while the lens is out beside it, looking in at her window; and (25 Dec 2026) the same one turned over for his: from his side one looked straight through the car, two black lines across his jacket. One shader: the side's own light, and which way it faces */\n    const cabSkinM = (i, s) => new THREE.ShaderMaterial({ uniforms: { uCabInv: CAB.inv, uWS: { value: CAB.W.value[i] }, uS: { value: s }, uLP: CAB.LP, uLC: CAB.LC, uEye: CAB.eyeV },"),
 ("fragmentShader: '#include <common>\\nuniform vec3 uW[5];\\nuniform vec3 uLP[2];\\nuniform vec3 uLC[2];\\nuniform vec3 uEye;\\nvarying float vD;\\nvarying vec3 vP;\\nvarying vec3 vN;\\n'\n        + 'void main() { vec3 V = normalize(uEye - vP), N = normalize(vN); if (dot(N, V) < 0.0) N = -N; vec3 b = vD > 0.5",
  "fragmentShader: '#include <common>\\nuniform vec3 uWS;\\nuniform float uS;\\nuniform vec3 uLP[2];\\nuniform vec3 uLC[2];\\nuniform vec3 uEye;\\nvarying float vD;\\nvarying vec3 vP;\\nvarying vec3 vN;\\n'\n        + 'void main() { vec3 V = normalize(uEye - vP), N = normalize(vN); if (dot(N, V) < 0.0) N = -N; vec3 b = vD > 0.5"),
 ("vec3 E = uW[0] * (0.30 + 0.70 * max(-N.x, 0.0)) + vec3(0.012, 0.014, 0.022) * (0.5 + 0.5 * N.y); vec3 env = uW[0] * 1.5 * smoothstep(-0.25, 0.05, R.y)",
  "vec3 E = uWS * (0.30 + 0.70 * max(uS * N.x, 0.0)) + vec3(0.012, 0.014, 0.022) * (0.5 + 0.5 * N.y); vec3 env = uWS * 1.5 * smoothstep(-0.25, 0.05, R.y)"),
 ("  gl_FragColor = vec4(b * E + S, 1.0);\\n  #include <tonemapping_fragment>\\n  #include <colorspace_fragment>\\n}' });\n    /* (R76, 22 Dec 2026) his backpack",
  "  gl_FragColor = vec4(b * E + S, 1.0);\\n  #include <tonemapping_fragment>\\n  #include <colorspace_fragment>\\n}' }), mCabSkin = cabSkinM(0, -1), mCabSkinR = cabSkinM(1, 1);\n    /* (R76, 22 Dec 2026) his backpack"),
 ("if (d) { CAB.scale = d.scale; CAB.cube = d.cube;", "if (CAB.skin) { const o = CAB.skin, r = CAB.skinR = o.clone(); r.name = o.name + ' (his side)'; r.material = mCabSkinR; r.position.x = -o.position.x; r.scale.x = -o.scale.x; r.frustumCulled = false; r.visible = false; o.parent.add(r); }\n        if (d) { CAB.scale = d.scale; CAB.cube = d.cube;"),
 ("if (CAB.skin) CAB.skin.visible = Math.abs(e.x) > 0.84; }", "if (CAB.skin) CAB.skin.visible = e.x < -0.84; if (CAB.skinR) CAB.skinR.visible = e.x > 0.84; }"),
])
ed('c_yfilm.js', [
 ("drv: CW([0.3, 1.2, -0.5]) };", "drv: CW([0.3, 1.2, -0.5]), line: CW([2.4, 1.75, -5.3]) };"),
 ("[T.ch55o8 - 0.9, 'far'], [T.zv55o8 + 1.9, 'win'], [T.porch + 1.4, 'glass']];", "[T.ch55o8 - 0.9, 'far'], [T.zv55o8 + 1.9, 'win'], [T.zv55o8 + 4.0, 'line'], [T.porch + 1.4, 'glass']];      // (\"right next to it\": she looks out ahead for it)"),
 ("[T.zv55o8 - 0.3, 'up'], [T.porch + 0.4, 'road'],", "[T.zv55o8 - 0.3, 'up'], [T.zv55o8 + 2.0, 'road'], [T.zv55o8 + 3.5, 'up'], [T.porch + 0.4, 'road'],"),
 ("heldF(tr1, T.porch, 'his', CW([-0.17, 1.255, 0.285]), CWF('zavier', [0.453, 1.258, 0.767]), [64, 34]),",
  """/* (25 Dec 2026, the last look at the whole film: he had one same picture three times in the taxi) "The hotel is right next to it.": down from the train to the road beside the car, and through HIS wet window: he glances out at it, and she, at her own
           window beyond him, looks for it too (the opening's first look at her, from the other side of the car). A phone's narrow picture has him alone in his window */
        SH(tr1, T.porch, 'window', CW([1.62, 1.29, 0.155]), CW([0.02, 1.215, 1.02]), [46, 26.5], CW([1.50, 1.29, 0.235]), CW([0.04, 1.215, 1.04]), [45, 25.5], { eyes: ['zavier'], lift: 0.6, p: [CW([1.40, 1.25, -0.08]), CW([0.45, 1.235, 0.83]), CW([1.30, 1.25, -0.02]), CW([0.45, 1.235, 0.83])], focus: { blur: 3.0 }, rack: [[-9, CW([0.45, 1.255, 0.80])]] }),"""),
 ("SH(T.dr55o1 - 0.2, T.zv55o10 - 0.12, 'arrive',", "SH(T.dr55o1 - 0.2, T.dr55o1 + 1.22, 'arrive',"),
 ("heldF(T.zv55o10 - 0.12, T.out, 'thanks', CW([-0.20, 1.26, 0.20]), CWF('zavier', [0.44, 1.255, 0.78]), [64, 37]),",
  """/* (25 Dec 2026) THE DRIVER, from the back seat: his garland, the hotel's lights in the rain on the windscreen, "You have arrived" on his map: as he says "This is your hotel."; and again on "Have a good night.", said to him: he nods. Between the two, "Thank you." on the face that says it */
        drvF(T.dr55o1 + 1.22, T.zv55o10 - 0.12), heldF(T.zv55o10 - 0.12, T.zv55o10 + 0.86, 'thanks', CW([-0.20, 1.26, 0.20]), CWF('zavier', [0.44, 1.255, 0.78]), [64, 37]), drvF(T.zv55o10 + 0.86, T.out, true),"""),
 ("      const SH = shotF, dT = T.desk;", "      const SH = shotF, dT = T.desk;\n      /* (`near`: a phone's second picture of him, close, for the nod; its first is wide enough for his garland and \"You have arrived\") */\n      const drvF = (t0, t1, near) => SH(t0, t1, 'driver', CW([-0.32, 1.32, 0.34]), CW([0.36, 1.20, -0.49]), [near ? 60 : 79, 35.5], CW([-0.31, 1.32, 0.32]), CW([0.36, 1.20, -0.49]), [near ? 59 : 78, 35], { focus: false, p: near ? [CW([-0.30, 1.34, 0.54]), CW([0.40, 1.14, -0.185]), CW([-0.29, 1.34, 0.515]), CW([0.40, 1.14, -0.185])] : [CW([-0.33, 1.33, 0.64]), CW([0.133, 1.195, -0.131]), CW([-0.32, 1.33, 0.615]), CW([0.14, 1.195, -0.145])] });"),
 ("{ const ah = WORLD.cabWorld([CAB.drv[0], 1.2, -6.0]);", "/* (25 Dec 2026: he turns his head a little to the back seat as he says it, and nods to \"Have a good night.\": six degrees down and back) */\n          { const bk = smo(c01((t - T.dr55o1 - 0.55) / 0.7)) * (1 - smo(c01((t - T.dr55o1 - 2.1) / 0.8))), nu = c01((t - T.zv55o10 - 1.45) / 0.75), nd = Math.pow(Math.sin(Math.PI * nu), 2), ah = WORLD.cabWorld([CAB.drv[0] - 1.35 * bk, 1.2 - 0.85 * nd, -6.0]);"),
 ("filmLightSet(CABDARK); cabPeople({ cheryl: 'her', zavier: 'him', driver: 'drv' });", "filmLightSet(CABDARK); cabPeople({ cheryl: 'her', zavier: 'him', driver: 'drv' });\n          if (CAB.bead) CAB.bead.value = t >= tr1 && t < T.porch ? 0.55 : 1;      // (as many beads before his face as before hers)\n          if (CAB.bag) CAB.bag.visible = !(t >= tr1 && t < T.porch);      // (his bag on the seat between them: from outside his window its strap alone was seen, a black hoop before her arm)"),
 ("hideF(cast.driver); hideF(cast.clerk); });", "hideF(cast.driver); hideF(cast.clerk); if (CAB.bag) CAB.bag.visible = true; if (CAB.bead) CAB.bead.value = 1; });"),
 ("CAB.lampK = 1 - 0.72 * jamK(t);", "CAB.lampK = (1 - 0.72 * jamK(t)) * (t >= tr1 && t < T.porch ? 0.5 : 1);"),
 ("CAB.train = smo(c01((t - T.zv55o8 - 0.35) / 0.5)) * (1 - smo(c01((t - T.zv55o8 - 2.9) / 0.8)));", "CAB.train = smo(c01((t - T.zv55o8 - 0.35) / 0.5)) * (1 - smo(c01((t - T.zv55o8 - 2.9) / 0.8))) * (t >= tr1 ? 0.35 : 1);      // (from outside the wet glass every bead burnt white under them)"),
])
print('laid: the taxi, its third form')
