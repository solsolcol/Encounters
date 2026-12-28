import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    import os
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; assert s.count(a)==n,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('ok',f)
ed('src/people/himself.mjs',[
 ("const WALK = { Walk_Even: [4.21053, 1.306], Walk_Hurry: [3.80952, 1.501] }, SIT",
  "/* (28 Dec 2026, a judge who did not know, of the picture in which he comes in at 304: \"his arms are held out from his sides with stiff, open hands\"; five to ten centimetres of daylight between hand and trousers, seen from in front) `ARMS`: his walks as these older films have them, the upper arms let in to his sides by so many degrees, as his stand's are (Rest_In): the hands three to four centimetres nearer, at their nearest a centimetre off the cloth all through the four strides (armgap.mjs); the swing, the elbows and the hands' own turn as he was recorded. More, and the cuff is in the cardigan. The finale's own film of him has his walks as they are */\nconst ARMS = 4, NEARER = { Walk_Even: 'Walk_In', Walk_Hurry: 'Hurry_In' };\nconst WALK = { Walk_Even: [4.21053, 1.306], Walk_Hurry: [3.80952, 1.501] }, SIT"),
 ("  const adds = (name, clip) => {",
  "  function walks() { P.letIn = true; if (!P.acts.Rest) return; const f = new THREE.Vector3(), q = new THREE.Quaternion(), t = new THREE.Quaternion(), T = {}; K.pose(P, 'Rest', 1, true, null, 0, 0); P.group.updateWorldMatrix(true, true); for (const s of ['Left', 'Right']) { const k = Object.keys(P.bone).find(n => new RegExp(s + 'Shoulder$').test(n)); if (!k) return; f.set(Math.sin(P.group.rotation.y), 0, Math.cos(P.group.rotation.y)).applyQuaternion(P.bone[k].getWorldQuaternion(q).invert()).normalize(); T[s] = new THREE.Quaternion().setFromAxisAngle(f, (s === 'Left' ? -1 : 1) * ARMS * Math.PI / 180); }\n    for (const from in NEARER) if (P.acts[from]) { const c = P.acts[from].getClip().clone(); c.name = NEARER[from]; for (const r of c.tracks) { const m = /(Left|Right)Arm\\.quaternion$/.exec(r.name); if (!m) continue; const v = Float32Array.from(r.values); for (let i = 0; i < v.length; i += 4) t.fromArray(v, i).premultiply(T[m[1]]).toArray(v, i); r.values = v; } adds(c.name, c); } }\n  const adds = (name, clip) => {"),
 ("    const F = cast(); if (F && P.trunk) F.bodyBack(P);", "    if (!P.letIn) walks();\n    const F = cast(); if (F && P.trunk) F.bodyBack(P);"),
 ("bk ? 'Bent' : go ? walk : M.pour", "bk ? 'Bent' : go ? (P.acts[NEARER[walk]] ? NEARER[walk] : walk) : M.pour"),
 ("  P.ht = null; P.stillTalk = true;\n", "  P.ht = null; P.stillTalk = true; P.toesUp = true;      // (`toesUp`: the shade under a shoe goes by how high its toe is held: src/light/index.mjs)\n"),
])
s=open(R+'src/light/index.mjs',encoding='utf-8').read(); print('plFloor calls', s.count('L.plFloor('))
