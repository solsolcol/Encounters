import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("blink: 4.6, apart: 1.9, twice: 0, head: 0.35, alive: 0, shut: 0 };","blink: 4.6, apart: 1.9, twice: 0, head: 0.35, alive: 0, shut: 0, low: 0.30 };"),
 # to somebody's eyes, never under them
 ("O.head.getWorldPosition(_v); return [_v.x, _v.y + 0.06, _v.z]; };",
  "const F = cast(), f = F && F.of ? F.of(O) : null; if (f && f.eye && f.hi >= 0 && f.q && f.q.skeleton) { O.head.updateWorldMatrix(true, false); _v.copy(f.eye).applyMatrix4(_mE.multiplyMatrices(O.head.matrixWorld, f.q.skeleton.boneInverses[f.hi]).multiply(f.q.bindMatrix)); } else { O.head.getWorldPosition(_v); _v.y += 0.10; } return [_v.x, _v.y, _v.z]; };      // (into their eyes, by their own head where it is a face that moves: never under them, or his lids come down)"),
 ("_v = new THREE.Vector3(), _q","_v = new THREE.Vector3(), _mE = new THREE.Matrix4(), _q"),
 ("  const seq = (name, T) =>","""  /* BEFORE HE SPEAKS HE TAKES A BREATH, and his brow comes down a little: somebody is at home (two readers of the storyboard, 28 Dec 2026: "a dead face everyone stares at"; and R184: calm). Before every line he says aloud; and whatever a chapter has him do on his own (`deeds`: { film: (T) => [{ t, to, a, b, v }, ...] }) */
  const keepsOf = (name, T) => { const L = []; for (const k in T) if (K.lines[k] && K.lines[k][0] === code && Number.isFinite(T[k]) && !(K.thinks && K.thinks.test(k))) { const t = T[k]; L.push({ t: t - 0.60, to: t - 0.12, a: 0.30, b: 0.42, v: { browDownLeft: 0.17, browDownRight: 0.17 } }, { t: t - 0.44, to: t - 0.12, a: 0.16, b: 0.14, v: { jawOpen: 0.055, mouthFunnel: 0.03 } }); } const own = K.deeds && K.deeds[name]; return own ? L.concat(own(T)) : L; };
  const seq = (name, T) =>"""),
 ("...(OWN.keeps ? { keeps: OWN.keeps } : {}),","keeps: (f, who, T) => keepsOf(f, T).concat(OWN.keeps ? OWN.keeps(f, who, T) : []),"),
 # seen from below
 ("  const LV = { hole: undefined,","""  /* A LENS LOWER THAN HIS EYES sees them half shut under the same lids (the same two readers: "eyes half shut", 61.8 and 66 s): the lids stand a little higher in such a picture, by how far below it is, and as they always stand from his own height up */
  const LOW = { k: 0, seg: null }; function raised(k) { const S = P.self; if (!S || !S.level) return false; if (Math.abs(k - LOW.k) < 0.004 && S.level.some(q => q[0] === 'eyeWideLeft')) return false; LOW.k = k; for (const n of ['eyeWideLeft', 'eyeWideRight']) { const q = S.level.find(a => a[0] === n); if (q) q[1] = k; else S.level.push([n, k]); } return true; }
  const LV = { hole: undefined,"""),
 ("LV.light = d > 7.1; LV.far = d > 2.5; }","LV.light = d > 7.1; LV.far = d > 2.5; }\n    { const el = Math.asin(Math.max(-1, Math.min(1, (_v.y + 0.1 - E[13]) / Math.max(0.2, Math.sqrt(d2))))), k = 0.05 + 0.13 * smo((el - 0.02) / 0.22); if (raised(k)) { const F = cast(); if (F && film) F.film('zavier', film.T, film.t, film.name); } }"),
 ("const dice = (a) =>","const smo = (x) => { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }, dice = (a) =>"),
 ("filmHim, drawn, put, wrap, plan, seq, on,","filmHim, drawn, put, wrap, plan, seq, keeps: keepsOf, at: (name, T, t) => { const M = K.marks && K.marks[name], m = M ? HIM.markIn(M(T), t) : null; return m && !m.out ? HIM.placeIn(m, t) : null; }, on,"),
 ("   lit(P)       the chapter's light laid on him","   deeds        { film: (T) => [{ t, to, a, b, v: { browDownLeft: 0.2, .. } }, ...] } what his face does on its own at a second (a breath and a lowered brow before each line he says are there already)\n   lit(P)       the chapter's light laid on him"),
])
ed('src/people/him.mjs',[
 ("  return { restAt,","  /* (for whoever stages the others: where a film's marks have him at a second, [x, z], with nobody's film running; null: where the lens is) */\n  const markIn = (L, t) => { let m = null; for (const q of L || []) { if (q[0] > t + 1e-6) break; m = q[1]; } return m; }, placeIn = (m, t) => m.go ? (m.go[0][1] == null ? null : softly(m.go, t)) : m.x != null ? [m.x, m.z] : null;\n  return { markIn, placeIn, restAt,"),
])
ed('masters/v32.0/parts/c_zzface.js',[("const FC54 = FACE54 && FACE54.cast(THREE, { still: 1e-4,","const FC54 = FACE54 && FACE54.cast(THREE, { keeps: (film, who, T) => (who === 'zavier' && HIM54 ? HIM54.keeps(film, T) : []), still: 1e-4,")])
ed('masters/v32.0/parts/c_zzahim.js',[
 ("      marks: { turn:","""      /* THE SUPPER: HE BEGINS AMONG THEM (28 Dec 2026: two readers of the storyboard who heard nothing took the man who stood before them all from the first second for a stranger, or a ghost): in the light, a step behind the boy's shoulder and beside his aunt, one of ten people. He looks at whoever speaks; at the boy; and once where the boy looks. When it has fallen to him he goes through them out onto the path, where the film's own eyes have stood all along, and turns round to them there */
      marks: { open: (T) => [[0, { x: 1.95, z: 97.55, ry: -1.75, at: [-0.5, 1.45, 98.2] }], [T.zv54o3 + 0.9, { cut: false, go: [[T.zv54o3 + 1.1, 1.95, 97.55], [T.zv54o3 + 2.1, 0.72, 97.15], [T.zv54o3 + 3.35, 0.30, 95.40], [T.zv54o4 + 0.2, 0.20, 94.0]] }], [T.zv54o4 + 0.55, null]], turn:"""),
 ("looks: { C:","looks: { open: (T) => [[T.ry54o1 + 1.7, T.ly54o2 + 0.3, [2.4, 1.35, 78]], [T.ly54o2 + 2.2, T.zv54o2 + 1.5, 'ryan'], [T.js54o2 + 1.6, T.js54o2 + 2.9, [0.4, 1.35, 78]], [T.js54o2 + 2.9, T.ds54o1 + 0.1, 'ryan'], [T.zv54o3 - 0.1, T.zv54o3 + 0.55, 'jason'], [T.zv54o3 + 0.55, T.zv54o3 + 1.35, 'ryan'], [T.zv54o3 + 1.35, T.zv54o4 + 0.5, 'lens']], C:"),
 ("ground: (x, z) => flatGround(x, z), solids: himSolids54,","deeds: { open: (T) => [{ t: T.zv54o3 - 0.3, to: T.zv54o3 + 1.3, a: 0.55, b: 0.7, v: { browDownLeft: 0.2, browDownRight: 0.2, browInnerUp: 0.08 } }, { t: T.zv54o3 + 0.35, to: T.zv54o3 + 1.15, a: 0.35, b: 0.4, v: { mouthPressLeft: 0.24, mouthPressRight: 0.24 } }, { t: T.zv54o3 + 1.3, to: T.zv54o3 + 1.75, a: 0.2, b: 0.4, v: { jawOpen: 0.07, mouthFunnel: 0.06 } }] },\n      ground: (x, z) => flatGround(x, z), solids: himSolids54,"),
])
