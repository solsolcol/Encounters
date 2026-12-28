import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("const [ox, oz] = away(ux, uz); aside(ox, oz, k >= 1 ? 0 : dt);","""/* (standing, the room about him is looked over five times a second, or when his spot has moved a hand's breadth: a man at a table among three people took a millisecond of every picture for it) */
    const W = S.aw, slow = k < 1 && W && !(S.v > 0.35 && S.w > 0) && W.m === m && Math.floor(S.t * 5) === W.q && Math.hypot(ux - W.x, uz - W.z) < 0.08; const [ox, oz] = slow ? W.o : away(ux, uz); if (!slow) S.aw = { m, q: Math.floor(S.t * 5), x: ux, z: uz, o: [ox, oz] }; aside(ox, oz, k >= 1 ? 0 : dt);"""),
])
ed('src/people/himself.mjs',[
 ("if (F) { P.faceClose = true; P.force = 0; F.film('zavier', film.T, film.t, film.name); P.group.updateMatrixWorld(true); } drawn(); }","if (F && faced()) { P.faceClose = true; P.force = 0; F.film('zavier', film.T, film.t, film.name); P.group.updateMatrixWorld(true); } drawn(); }"),
 ("  /* A PICTURE THAT IS NOT HIS EYES (src/films/over.mjs","""  /* (is his face in this picture at all? Seen from well behind, or from so far that his lighter body is drawn alone, nothing of it is worked out: a third of what he takes of a picture) */
  const _f = new THREE.Vector3(), _fq = new THREE.Quaternion(); function faced() { if (!P.head || !P.headRest) return true; const E = K.camera.matrixWorld.elements; P.head.getWorldPosition(_v); _f.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(P.head.getWorldQuaternion(_fq)); const x = E[12] - _v.x, y = E[13] - _v.y, z = E[14] - _v.z, d = Math.hypot(x, y, z) || 1, k = Math.tan((K.camera.fov || 72) * Math.PI / 360) / Math.tan(36 * Math.PI / 180); return k * d < 7.4 && (_f.x * x + _f.y * y + _f.z * z) / d > -0.42; }
  /* A PICTURE THAT IS NOT HIS EYES (src/films/over.mjs"""),
])
