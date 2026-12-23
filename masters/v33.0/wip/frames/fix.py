# fix.py <parts folder>: the FRAMES fork's changes, each by one unique string (it stops if a string is not there exactly once). MEASURED in the lab (who the lens holds), NOT PHOTOGRAPHED: look at each before it is built on.
import sys
P=sys.argv[1].rstrip('/')+'/'; T={}
def rep(f,a,b,what):
    s=T.get(f) or open(P+f,encoding='utf-8').read(); assert s.count(a)==1,(f,what,s.count(a)); T[f]=s.replace(a,b); print('ok',f,what)
W,Y,C='b_world.js','c_yfilm.js','c_cast.js'
# 1. the lobby's painting stood on its head: a picture loaded as an ImageBitmap keeps its top at v 0 (the note over quadPart)
rep(W,"quadUV(mPaint, [fx - 0.05, cy - ph / 2, cz - pw / 2], [fx - 0.05, cy - ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz - pw / 2]);",
      "quadPart(mPaint, [fx - 0.05, cy - ph / 2, cz - pw / 2], [fx - 0.05, cy - ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz - pw / 2], [0, 0, 1, 1]);",'1 the painting the right way up')
# 2. the taxi's back plate: the right way up, over the whole of the model's own (read off the picture: 8 cm higher, 39 cm wide)
rep(W,"{ const g = new THREE.PlaneGeometry(0.345, 0.152); owned.push(g);","{ const g = new THREE.PlaneGeometry(0.40, 0.176); { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); } owned.push(g);",'2 the plate the right way up')
rep(W,"q.position.set(-2.279, 0.80, 0); q.rotation.y = -Math.PI / 2;","q.position.set(-2.279, 0.88, 0); q.rotation.y = -Math.PI / 2;",'2 the plate where the model has its own')
# 3. the faces' light aimed by whoever the picture is of: by her wherever she is in it, by him where she is out of it and he is in it; and a side view in the exchange takes less of it
rep(C,"    function filmLightAim(cam, k = 1) {","""    const _flM = new THREE.Matrix4();
    /* how far a person's head is in this lens's picture: 1 in it, 0 a third of a half-width past its edge (cam's own matrices are fresh: filmLightAim has just read its place) */
    function flInPic(cam, P) {
      if (!P || !P.ready || !P.group.visible) return 0; if (P.head) { P.head.updateWorldMatrix(true, false); P.head.getWorldPosition(_flO); } else { P.group.getWorldPosition(_flO); _flO.y += 1.5; }
      _flO.applyMatrix4(_flM.copy(cam.matrixWorld).invert()); const z = -_flO.z; if (z < 0.1) return 0; _flO.applyMatrix4(cam.projectionMatrix);
      return (1 - smo(c01((Math.abs(_flO.x) - 1) / 0.3))) * (1 - smo(c01((Math.abs(_flO.y) - 1) / 0.3))) * smo(c01((z - 0.1) / 0.3));
    }
    function filmLightAim(cam, k = 1) {""",'3 who is in the picture')
rep(C,"      if (P) { P.group.getWorldPosition(_flP); _flP.y += 1.5; } else {","""      if (P) { P.group.getWorldPosition(_flP); _flP.y += 1.5; const Z = cast.zavier;
        if (P === C && Z) { const w = flInPic(cam, Z) * (1 - flInPic(cam, C)); if (w > 0) { Z.group.getWorldPosition(_flH); _flH.y += 1.5; _flP.lerp(_flH, w); } } } else {""",'3 the light aimed by him where she is out of the picture')
rep(C,"let vx = U.p.value.x - _flC.x, vz = U.p.value.z - _flC.z; const vl = Math.hypot(vx, vz); if (vl < 0.05) continue; vx /= vl; vz /= vl;","let vx = U.p.value.x - _flC.x, vz = U.p.value.z - _flC.z; const vl = Math.hypot(vx, vz); if (vl < 0.05) continue; vx /= vl; vz /= vl;\n        if (flShot && flShot.prof) U.c.value.multiplyScalar(flShot.prof + (1 - flShot.prof) * smo(c01(-(fx * vx + fz * vz) / 0.6)));      // (seen from the side, the cheek stands square to this light and burns out: 214 to 220 of 255)",'3 less of it on a side view')
rep(Y,"const EXFL55 = { rim: [0.34, 0.44, 0.68], key: [0.14, 0.13, 0.14], face: [0.58, 0.52, 0.50], side: 1 };","const EXFL55 = { rim: [0.34, 0.44, 0.68], key: [0.14, 0.13, 0.14], face: [0.58, 0.52, 0.50], side: 1, prof: 0.4 };",'3 the exchange')
# 4. A, the corridor's two-shot on a phone (both were out of it)
rep(Y,"[FL9.x - 0.08, 1.40, dz6], [50, 37.5], { focus: false });\n      const cFar","[FL9.x - 0.08, 1.40, dz6], [50, 37.5], { focus: false, p: [[FL9.x - 0.08, 1.42, dz6 + Math.max(d, 3.7)], null, [FL9.x - 0.08, 1.42, dz6 + Math.max(d, 3.7) - 0.15], null] });\n      const cFar",'4 cTwo on a phone')
# 5. A, the lobby's lift: a phone goes with her
rep(Y,"mid(1.32), [46, 35], { focus: false });","mid(1.32), [46, 35], { focus: false, p: [null, HERL, null, HERL] });",'5 the lift on a phone')
rep(Y,"const mid = (h) => () => { const a = cast.cheryl.group.position, b = cast.zavier.group.position;","const HERL = () => { const g = cast.cheryl.group.position; return [g.x, 1.28, g.z]; };\n        const mid = (h) => () => { const a = cast.cheryl.group.position, b = cast.zavier.group.position;",'5 her place')
# 6, 7. the mirror's film on a phone: his line with him in it; the first look with a gap between them
rep(Y,"E6(5.62, 1.52, 0.10), E6(5.36, 1.44, 1.5), [76, 56], E6(5.52, 1.50, 0.34), E6(5.37, 1.45, 1.5), [70, 46], { focus: false }","E6(5.62, 1.52, 0.10), E6(5.36, 1.44, 1.5), [56, 56], E6(5.52, 1.50, 0.34), E6(5.37, 1.45, 1.5), [53, 46], { focus: false, p: [E6(5.50, 1.52, 0.10), E6(4.80, 1.50, 1.5), E6(5.44, 1.51, 0.18), E6(4.80, 1.50, 1.5)] }",'6 the glass on a phone')
rep(Y,"E6(2.45, 1.10, 3.35), E6(5.45, 1.18, 0.95), [58, 46], E6(2.75, 1.12, 3.20), E6(5.45, 1.20, 0.95), [55, 43], { focus: false, p: [null, E6(5.42, 1.12, 1.2)] }","E6(2.45, 1.10, 3.35), E6(5.45, 1.18, 0.95), [64, 46], E6(2.75, 1.12, 3.20), E6(5.45, 1.20, 0.95), [61, 43], { focus: false, p: [E6(3.74, 1.14, 3.52), E6(5.11, 1.12, 1.43), E6(3.86, 1.15, 3.40), E6(5.11, 1.13, 1.43)] }",'7 the room on a phone')
# 8. the knock's two-shot on a phone
rep(Y,"[FL9.x + 0.40, 1.30, dz], [50, 42], [FL9.x - 0.42, 1.36, dz - 2.45], [FL9.x + 0.40, 1.31, dz], [48, 40], { p: [null, [FL9.x + 0.30, 1.32, dz]] })","[FL9.x + 0.40, 1.30, dz], [54, 42], [FL9.x - 0.42, 1.36, dz - 2.45], [FL9.x + 0.40, 1.31, dz], [52, 40], { p: [[FL9.x - 0.42, 1.36, dz - 3.9], [FL9.x + 0.38, 1.30, dz], [FL9.x - 0.42, 1.36, dz - 3.7], [FL9.x + 0.38, 1.31, dz]] })",'8 the knock on a phone')
# 9. ending B, both screens: neither of them hidden by the other, a wardrobe or her hair
rep(Y,"leaves(T.ch55b1 + 1.75, T.ch55b2 - 0.35);","shot(T.ch55b1 + 1.75, T.ch55b2 - 0.35, 'goes', E6(6.42, 1.42, 1.25), E6(3.0, 1.12, 2.5), [58, 43], E6(6.34, 1.42, 1.28), E6(3.0, 1.12, 2.5), [57, 42], { focus: false });",'9 B, they leave')
rep(Y,"'own', E6(3.7, 1.42, 3.72), E6(1.25, 1.36, 3.16), [40, 30], E6(3.5, 1.42, 3.66), E6(1.25, 1.37, 3.16), [38, 28.5], { focus: false })","'own', E6(2.62, 1.30, 1.80), E6(1.05, 1.35, 3.12), [56, 40], E6(2.56, 1.30, 1.84), E6(1.05, 1.36, 3.12), [55, 39], { focus: false })",'9 B, the two at the door')
rep(Y,"'toHim', Z(0.70, 1.55, 2.74), hisF, [42, 32], Z(0.80, 1.55, 2.76), hisF, [37, 28], {});","'toHim', Z(0.62, 1.55, 2.42), hisF, [42, 32], Z(0.70, 1.55, 2.46), hisF, [37, 28], {});",'9 B, his face clear of her hair')
rep(Y,"'twoB', Z(4.55, 1.30, 3.52), Z(1.34, 1.22, 2.96), [38, 28.5], Z(4.78, 1.30, 3.52), Z(1.34, 1.22, 2.96), [38, 28.5], { focus: false });","'twoB', Z(4.2, 1.42, 1.9), Z(1.86, 1.30, 3.03), [52, 36], Z(4.34, 1.42, 1.84), Z(1.86, 1.30, 3.03), [52, 36], { focus: false });",'9 B, the last of the room')
rep(Y,"shot(t0, t1, 'glass' + n, glassE(n), hisF, G[n], glassE(n), hisC, [G[n][0] * 0.88, G[n][1] * 0.88], {});","isB && n < 3 ? shot(t0, t1, 'glass' + n, glassE(n), hisF, [n ? 22 : 24, G[n][1]], glassE(n), hisC, [n ? 21.5 : 23, G[n][1] * 0.88], { p: [null, E6(1.02, 1.49, 3.12), null, E6(1.02, 1.49, 3.12)] })\n        : shot(t0, t1, 'glass' + n, glassE(n), hisF, G[n], glassE(n), hisC, [G[n][0] * 0.88, G[n][1] * 0.88], {});",'9 B, from the glass on a phone')
# 13. A, her close shot on a phone: her whole head
rep(Y,"'h', [FL9.x + 0.34, 1.50, dz6 + 0.66], [38, 29], [35, 26.5]);","'h', [FL9.x + 0.34, 1.50, dz6 + 0.66], [46, 29], [43, 26.5]);",'13 A, her close shot on a phone')
for f,s in T.items(): open(P+f,'w',encoding='utf-8').write(s)
print('written',len(T),'files in',P)
