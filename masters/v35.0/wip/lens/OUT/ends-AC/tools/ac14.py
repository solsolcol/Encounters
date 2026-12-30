# ac14.py: what the boards a3 (A) and a4 (C) showed, mended
import os,shutil
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; S=A+'masters/v32.0/parts/'; W='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/w/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p[-22:],s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
Z=S+'z_shots_ac.js'; f=A+'assets/p54ryan.glb'; shutil.copyfile(W+'p54ryan-sofa.glb',f+'.n'); os.replace(f+'.n',f)
ed(Z,[
 # his door: from a hand further to the left and a little higher, so that her hair stands beside his face and not before it
 ("const CORRIDOR = [296.25, 1.5, -4.2],","const CORRIDOR = [296.32, 1.55, -4.2],"),
 # (A) the glance: on an upright page the man in front, who does not see it, near; behind him the boy
 ("{ t: T.glance + 0.1, wide: [[9.15, 1.44, 5.75], [9.10, 1.44, 5.90]], at: [[9.70, 1.46, 4.75], [9.56, 1.46, 4.75]], to: { eye: [[8.44, 1.44, 9.79], [8.39, 1.44, 9.94]], at: [[8.99, 1.46, 8.79], [8.85, 1.46, 8.79]] }, starts: 0, ends: 3.05, fov: [38, 26],",
  "{ t: T.glance + 0.1, wide: [[10.05, 1.50, 6.12], [9.10, 1.44, 5.90]], at: [[10.05, 1.46, 4.12], [9.56, 1.46, 4.75]], to: { eye: [[9.35, 1.50, 10.17], [8.39, 1.44, 9.94]], at: [[9.35, 1.46, 8.17], [8.85, 1.46, 8.79]] }, starts: 0, ends: 3.05, fov: [45, 26],"),
 # (A) the long lens: a metre and a half to its left, the post at the edge of the picture and before nobody
 ("wide: [[9.4, 1.25, 37], [9.4, 1.25, 37]], at: [[8.73, 2.6, 5], [8.34, 1.7, 5]], to: { at: [[7.61, 2.6, 5], [7.22, 1.7, 5]] }","wide: [[8.0, 1.25, 37], [8.0, 1.25, 37]], at: [[8.92, 2.6, 5], [8.53, 1.7, 5]], to: { at: [[8.12, 2.6, 5], [7.73, 1.7, 5]] }"),
 ("fov: [34, 23], focus: 'lily', out: ['desmond', 'jason'], push: 1.05,","fov: [34, 23], focus: 'lily', out: ['desmond', 'jason', 'zavier', 'rose'], push: 1.05,"),
 # (A) "Come in." is his; "Ryan, you seen a doctor?" is heard over the one it is asked of, coming in
 ("{ t: T.ry54A3 - 0.35, wide: [[297.28, 1.5, -0.62], [297.4, 1.5, -0.6]], at: [[296.36, 1.40, -2.5], [296.40, 1.38, -2.5]], to: { at: [[296.93, 1.44, -1.90], [296.80, 1.42, -1.90]] }, starts: 0.4, ends: 2.2, fov: [40, 27], focus: 'ryan', out: ['lily', 'zavier'],",
  "{ t: T.zv54A7 + 1.72, wide: [[297.28, 1.5, -0.62], [297.4, 1.5, -0.6]], at: [[296.44, 1.40, -3.0], [296.44, 1.38, -3.0]], to: { at: [[296.93, 1.44, -1.90], [296.80, 1.42, -1.90]] }, starts: 1.5, ends: 3.4, fov: [40, 27], focus: 'ryan', out: ['zavier'],"),
 ("why: 'he comes in, up to us, and lifts his face to be asked: \"Not yet.\"'","why: '\"...Ryan, you seen a doctor?\", heard over the one it is asked of: he comes in, up to us, and lifts his face: \"Not yet.\"'"),
 # (A) from outside the rail: low, so that the bar goes over the boy's hair and not across his eyes
 ("wide: [[302.0, 1.5, 6.3], [302.0, 1.5, 6.3]], at: [[300.406, 1.32, 3.76], [300.24, 1.30, 3.87]], fov: [42, 27], out: ['lily'], focus: 'zavier', soft: 0.7, push: 1.06, key: { side: -38, up: 30, color: DAY, k: 1.15 }","wide: [[302.0, 0.74, 6.3], [302.0, 0.74, 6.3]], at: [[300.406, 1.17, 3.76], [300.24, 1.13, 3.87]], fov: [42, 27], out: ['lily'], focus: 'zavier', soft: 0.7, push: 1.06, key: { side: -38, up: 30, color: DAY, k: 1.5 }"),
 # his face against the day: more light on it
 ("fov: [36, 25], focus: 'zavier', key: { side: 40, up: 28, color: DAY, k: 1.15 } }, PANE","fov: [36, 25], focus: 'zavier', key: { side: 40, up: 28, color: DAY, k: 1.6 } }, PANE"),
 ("fov: [31, 21], out: ['lily'], focus: 'zavier', push: 1.05, key: { side: -48, up: 26, color: DAY, k: 1.1 }","fov: [31, 21], out: ['lily'], focus: 'zavier', push: 1.05, key: { side: -48, up: 26, color: DAY, k: 1.5 }"),
 ("x: [-0.08, -0.2], out: ['lily'], push: 1.04, focus: 'zavier', key: { side: 40, up: 28, color: DAY, k: 1.15 }","x: [-0.08, -0.2], out: ['lily'], push: 1.04, focus: 'zavier', key: { side: 40, up: 28, color: DAY, k: 1.5 }"),
 # (C) seated: he has a seat of his own, a hand further off; the lens at the boy's own eyes
 ("SITFACE = { wide: [[299.42, 0.95, 2.93], [299.36, 0.95, 2.90]], at: [[300.52, 1.15, 3.62], [300.55, 1.14, 3.58]], fov: [34, 24], out: ['ryan', 'lily'], focus: 'zavier', key: { side: 40, up: 26, color: DAY, k: 1.15 } };","SITFACE = { wide: [[299.52, 1.14, 2.98], [299.46, 1.14, 2.95]], at: [[300.76, 1.16, 3.74], [300.80, 1.15, 3.68]], fov: [32, 23], out: ['ryan', 'lily'], focus: 'zavier', key: { side: 40, up: 26, color: DAY, k: 1.35 } };"),
 ("wide: [[300.14, 1.22, 1.22], [300.14, 1.22, 1.44]], at: [300.13, 1.28, 3.6], fov: [43, 27], out: ['lily'],","wide: [[299.88, 1.22, 1.06], [299.98, 1.22, 1.30]], at: [[300.30, 1.22, 3.6], [300.34, 1.24, 3.6]], fov: [48, 30], out: ['lily'],"),
 ("{ t: T.ry54C4 - 0.2, wide: PANE, at: [[300.0, 1.12, 3.0], [299.90, 1.12, 3.0]], fov: [50, 30],","{ t: T.ry54C4 - 0.2, wide: PANE, at: [[300.12, 1.08, 3.0], [299.94, 1.08, 3.0]], fov: [53, 31],"),
 ("and he looks at him' }, LISTEN),\n        Object.assign({ t: T.ry54C5 + 6.45,","and he looks at him' }, LISTEN, { eye: [[301.02, 0.93, 2.86], [301.14, 0.93, 2.84]] }),\n        Object.assign({ t: T.ry54C5 + 6.45,"),
 # (C) "I saw the hair.": her hair beside him, not before him
 ("wide: [[1.16, 1.5, 83.42], [1.3, 1.5, 83.6]], at: [[0.12, 1.52, 81.0], [0.16, 1.5, 81.0]], fov: [36, 24], focus: 'rose',","wide: [[0.62, 1.55, 83.55], [0.72, 1.55, 83.75]], at: [[0.30, 1.50, 81.0], [0.32, 1.5, 81.0]], fov: [37, 24], focus: 'rose',"),
 ("{ t: T.ml54C1 - 0.14, wide:","{ t: T.ml54C1 - 0.42, wide:"),("{ t: T.js54C3 - 0.16, wide:","{ t: T.js54C3 - 0.44, wide:"),
 # (C) "Bring him in." is his; "Doctor after this. Today." is heard over the one it is about
 ("        { t: T.ly54C3 - 0.15, wide: [[297.75, 2.32, -0.52]","        { t: T.zv54C6 + 1.72, wide: [[297.28, 1.5, -0.62], [297.4, 1.5, -0.6]], at: [[296.44, 1.46, -3.0], [296.44, 1.44, -3.0]], to: { at: [[296.52, 1.50, -2.35], [296.52, 1.48, -2.35]] }, starts: 0.4, ends: 2.2, fov: [40, 27], focus: 'ryan', out: ['zavier'], key: { side: -46, up: 26, color: DAY, k: 1.25 }, why: '\"Doctor after this. Today.\": over the one it is about: he is led in, and his face stays up' },\n        { t: T.ly54C3 - 0.15, wide: [[297.75, 2.32, -0.52]"),
])
ed(S+'c_yzac.js',[
 # (A) he tells her the lie to her face; and only then looks down
 ("lookIn('ryan', 'lily', t, T.ry54A2 - 0.55, T.ry54A2 + 0.75, 0.95, 0.5, 0.5); lookIn('ryan', by('ryan', 1.1, -0.7, 0.35), t, T.ry54A2 + 0.8,","lookIn('ryan', 'lily', t, T.ry54A2 - 0.55, T.ry54A2 + 2.5, 0.95, 0.5, 0.6); lookIn('ryan', by('ryan', 1.1, -0.7, 0.35), t, T.ry54A2 + 2.6,"),
 # what each body does, one hand for both endings
 ("    function playsA(T, t) {\n      MUD54.value = 1;\n      const W = playsOfA(T); for (const n in W) {","    /* C: he laughs, and argues, and nobody laughs with him; he is caught out, and listens */\n    const PLAYSC = new WeakMap(), playsOfC = (T) => { let W = PLAYSC.get(T); if (!W) PLAYSC.set(T, W = { jason: [[T.js54C2 - 0.5, T.js54C2 + 3.6, 'Tell_2', 0.1, 1], [T.js54C2 + 3.6, T.js54C3 - 0.5, 'Listen_1', 2.0, 0.9], [T.js54C3 - 0.5, T.js54C3 + 2.6, 'Away_1', 0.1, 1], [T.js54C3 + 2.6, T.morning - 0.1, 'Listen_1', 2.0, 0.5]] }); return W; };\n    function playsA(T, t) {\n      MUD54.value = 1; playsLay(playsOfA(T), t);\n      /* (she stands a fifth of a metre further off, and comes up two steps with the take, and stays there) */\n      const L = cast.lily; if (L && L.group && t > T.village && t < T.morning) { const a = L.group.rotation.y, gone = smo(c01((t - T.ly54A4 - 2.9) / 0.6)), d = -0.16 + 0.39 * gone; L.group.position.x += Math.sin(a) * d; L.group.position.z += Math.cos(a) * d; L.group.updateMatrixWorld(true); }\n    }\n    function playsLay(W, t) {\n      for (const n in W) {"),
 ("p ? p[1] * (1 - q[1]) : 0, p ? p[2] : 0); }\n      /* (she stands a fifth of a metre further off, and comes up two steps with the take, and stays there) */\n      const L = cast.lily; if (L && L.group && t > T.village && t < T.morning) { const a = L.group.rotation.y, gone = smo(c01((t - T.ly54A4 - 2.9) / 0.6)), d = -0.16 + 0.39 * gone; L.group.position.x += Math.sin(a) * d; L.group.position.z += Math.cos(a) * d; L.group.updateMatrixWorld(true); }\n    }","p ? p[1] * (1 - q[1]) : 0, p ? p[2] : 0); }\n    }"),
 # (C) the sofa: a straight-backed sit, his own; leaned a little; his face up at the ceiling over the lens
 ("P.group.rotation.x = on ? -0.24 : 0;","P.group.rotation.x = on ? -0.12 : 0;"),
 ("standF(P, HX - 2.25, -0.90, 0, t, (ROLES.ryan.use && ROLES.ryan.use.sit) || 'Chair_Sit_Idle_M'); P.group.rotation.x = -0.24;","standF(P, HX - 2.25, -0.80, 0, t * 0.6 + 3, P.acts.Sofa_W1 ? 'Sofa_W1' : (ROLES.ryan.use && ROLES.ryan.use.sit) || 'Chair_Sit_Idle_M'); P.group.rotation.x = -0.12;"),
 ("      else if (t >= T.morning && t < T.altar) lookIn('ryan', [HX - 3.0, 3.1, 0.6],","      else if (t >= T.ly54C3 - 0.15 && t < T.balcony) lookIn('ryan', [HX - 2.42, 3.1, -0.10], t, T.ly54C3 - 2, T.balcony + 1, 0.9, 0.1, 0.5);\n      else if (t >= T.morning && t < T.altar) lookIn('ryan', [HX - 3.0, 3.1, 0.6],"),
 ("const H = [HX + 0.52, 1.13, 3.62], low = [HX + 0.62, 0.05, 2.9];","const H = [HX + 0.72, 1.15, 3.78], low = [HX + 0.95, 0.56, 2.80];"),
 ("(t >= T.zv54C7 + 3.42 && t < T.later ? [HX + 0.52, 1.13, 3.62] : null)","(t >= T.zv54C7 + 3.42 && t < T.later ? [HX + 0.72, 1.15, 3.78] : null)"),
 ("[T.zv54C7 + 3.42, { x: HX + 0.52, z: 3.62, ry: -86 * DEG, sit: true, eye: 1.12, at: by }],","[T.zv54C7 + 3.42, { x: HX + 0.76, z: 3.78, ry: -104 * DEG, sit: MRN.SEAT, eye: 1.17, at: by }],"),
 ("[T.ry54C5 - 0.3, T.later, 'ryan'],","[T.ry54C5 - 0.3, T.ry54C5 + 7.1, 'ryan'], [T.ry54C5 + 7.1, T.zv54C11 - 0.4, [HX + 0.42, 0.62, 3.66]], [T.zv54C11 - 0.4, T.later, 'ryan'],"),
 ("v: { browInnerUp: 0.36, mouthPressLeft: 0.12, mouthPressRight: 0.12 } }","v: { browInnerUp: 0.34, mouthFrownLeft: 0.14, mouthFrownRight: 0.14 } }"),
 ("    /* ---- C: AT THE VILLAGE. Jason laughs,","    /* (a second stool of the same make for the man who sits down before him: he carried it out with the bowl) */\n    let STOOL2 = null; function stoolC(on) { if (!on) { if (STOOL2) STOOL2.visible = false; return; } if (!STOOL2) { STOOL2 = MRN.stool.clone(true); MRN.stool.parent.add(STOOL2); STOOL2.position.set(HX + 0.76, -0.05, 3.78); STOOL2.rotation.y = -0.4; } STOOL2.visible = true; }\n    /* ---- C: AT THE VILLAGE. Jason laughs,"),
])
ed(S+'c_yhome.js',[("if (k === 'A') playsA(T, t); waysLay('village', t, T, k);","if (k === 'A') playsA(T, t); if (k === 'C') playsLay(playsOfC(T), t); waysLay('village', t, T, k);"),
 ("if (k === 'C') { boyAC(T, t); sofaC(T, t); }","stoolC(k === 'C' && t >= T.zv54C7 + 3.42 && t < T.later); if (k === 'C') { boyAC(T, t); sofaC(T, t); }")])
ed(S+'c_ymorning.js',[("      MRN.stool.visible = false; MRN.dipper.visible = false;","      MRN.stool.visible = false; stoolC(false); MRN.dipper.visible = false;")])
# the ways of the arms at the village: no two who stand side by side the same, and none at the same moment
ed(S+'c_yways.js',[("if (k === 'A' && PLAYS_A.includes(n)) { W[n] = []; continue; }","if ((k === 'A' && PLAYS_A.includes(n)) || (k === 'C' && n === 'jason')) { W[n] = []; continue; }"),
 ("W[n] = [[Math.max(b, T.village - 0.4) + 0.5, 1e6, WAY54[n], 0]]; } return W; }","const o = isAC(k) ? { A: { meiling: ['Fold', 0.2], desmond: ['Front', 1.4], benny: ['Hip', 0.9], mala: ['Elbow', 0], ravi: ['Hip', 2.1] }, C: { meiling: ['Elbow', 0.3], desmond: ['Fold', 1.6], benny: ['Hip', 0.8], rose: ['Front', 0], mala: ['Front', 1.2], ravi: ['Hip', 2.3] } }[k][n] : null; W[n] = [[Math.max(b, T.village - 0.4) + 0.5 + (o ? o[1] : 0), 1e6, o ? o[0] : WAY54[n], 0]]; } return W; }")])
