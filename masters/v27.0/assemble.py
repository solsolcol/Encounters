#!/usr/bin/env python3
"""Episode 4 chapter 4 (e4c4.js), assembled: masters/v27.0/assemble.py (from masters/v26.0/assemble.py)

The chapter is written as parts (masters/v27.0/parts/*.js, joined in name order). Chapters are COPIED, not bundled
(v6.11), so where this chapter wants a helper exactly as chapter 3 has it (the build's head, one parse per asset, the
batched surfaces, the people's whole machinery), a part carries a marker

    //@@COPY a-b :: <how line a begins>

and the marker is replaced by lines a..b (1-based, inclusive) of src/chapters/e4/e4c3.js as it stands in the version
pinned below. Then a short list of EDITS, each an exact string that must occur exactly once in the assembled text (the
v14.1 rule for targeted edits: unique strings, never line ranges). The output is src/chapters/e4/e4c4.js, which is
never edited by hand. Run it from the repo root:

    python3 -I masters/v27.0/assemble.py            (add --check to assemble without writing)

It refuses to write if chapter 3 has changed under the pinned line numbers (its sha1), if a marker's range is bad or
its first line does not begin as the marker says, or if any edit does not match exactly once.
"""
import hashlib, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
# (v30.0, 7 Dec 2026, R91) copied from a FROZEN copy (pinned/), its bytes exactly the chapter's at the sha1 below, as v29.1
# did for chapters 1 and 2: the chapter before may change (its lesson card did) without moving a copied line under this one
SRC2 = os.path.join(ROOT, 'masters/v27.0/pinned/e4c3.js')
OUT = os.path.join(ROOT, 'src/chapters/e4/e4c4.js')
PARTS_DIR = os.path.join(os.path.dirname(__file__), 'parts')
E4C3_SHA1 = 'b1aa3e99feaa40bb4e3f77b30a2828373c589d90'      # chapter 3 as of v26.18 build 22 (live, deploy 6afc5a02afd87bfe8bd9386b)

# (old, new): each `old` must occur exactly once in the assembled text
EDITS = [
    # (28 Dec 2026, R291) a full body with a face that moves keeps its movements' names and what its file says of them, as in chapter 5
    ("const mesh = new THREE.SkinnedMesh(sm.geometry, mat);",
     "const mesh = P.o.twin && i === 0 ? ctx.faces.twin(THREE, sm, mat, (g, m) => { owned.push(g); mats.push(m); }) : new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }"
     # a face whose file keeps its list ready made (tools/face/listpack.mjs) (everybody's here, Master Zavier's p55zavn too) has no movements of its own to bring: their names and the list are laid on it as it lands
     "\n          else if (kept && mat.name === 'face') { mesh.morphTargetDictionary = Object.fromEntries(kept.names.map((k, j) => [k, j])); mesh.morphTargetInfluences = kept.names.map(() => 0); Object.assign(mesh.userData, sm.userData); mesh.userData.fxL = kept.L; }"),
    # a full body with a face that moves is opened in its turn, not all at once (src/faces/folk.mjs `turn`)
    ("      parseOnce(key).then(({ scene: src }) => {\n        if (!alive || !P.model) return;\n        const made = [];", "      (i === 0 && FACES44 && /hf$/.test(key) ? FACES44.turn(P, () => parseOnce(key)) : parseOnce(key)).then((r) => (i === 0 && ctx.faces && ctx.faces.opened ? ctx.faces.opened(r, (d) => { parsePend += d; }) : r)).then(({ scene: src, kept = null }) => {\n        if (!alive || !P.model) return;\n        const made = [];"),
    # (25 Dec 2026, the older chapters' wait) A BODY'S OWN PLACE TURNED ROUND ONCE, NOT ONCE A POINT, where a person's skin is read to seat him and to lay his hands: the very same matrix, so the very same numbers
    (r"""          const ys = [], feet = [];
          for (const q of skins) {""", r"""          const ys = [], feet = []; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();      // (25 Dec 2026: his own place turned round once, not once a point: the same each time)
          for (const q of skins) {"""),
    (r"""else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld); P.group.worldToLocal(_pv); ys.push(_pv.y);""", r"""else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);"""),
    (r"""      const under = [], feet = { Left: [], Right: [] };
""", r"""      const under = [], feet = { Left: [], Right: [] }; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
"""),
    (r"""< 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          if (w.U >= 0.5)""", r"""< 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
          if (w.U >= 0.5)"""),
    (r"""LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity;
""", r"""LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
"""),
    (r"""          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          { const k = vk(""", r"""          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
          { const k = vk("""),
    # (25 Dec 2026, the finale's own four edits) THE SEAMS' TWINS FOUND ONCE, WHEN A FILE IS MADE, NOT AT EVERY LOADING: a_twins.js says what and why
    ("""    const twinMends = {};
    function mendTwins(key, root) {
      let n = 0;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return;
        const g = m.geometry, pa""",
     """    const twinMends = {}, twinFound = {}; let twinLog = null;      // (twinFound: what the search had to find in this session, for tools/twins.mjs: nothing, while the table holds every file)
    const twinPrint = (m, ...L) => { let h = 2166136261; const on = (x) => { h = Math.imul(h ^ x, 16777619); }; for (const a of L) { const A = a.array, b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), N = b.length & ~3; if (A.byteOffset & 3) for (let i = 0; i < N; i += 4) on(b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24); else { const w = new Uint32Array(A.buffer, A.byteOffset, N >> 2); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w[i], 16777619); } for (let i = N; i < b.length; i++) on(b[i]); on(a.count); } const B = m.skeleton ? m.skeleton.bones : []; for (const o of B) on(B.indexOf(o && o.parent)); return h >>> 0; };
    function mendTwins(key, root) {
      let n = 0, mk = -1;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return; mk++;
        const g = m.geometry, pa"""),
    ("""        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3""",
     """        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS44[key] && TWINS44[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3"""),
    ("""        const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1;""",
     """        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;"""),
    ("""sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        mine++;""", """sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;"""),
    # the bodies this chapter made are keyed p4 (chapter 3's were e4): its sheets' rules are theirs
    ("const NOMIP = /^e4/;", "const NOMIP = /^p4/;"),
    # a person is set down on the flat's floor (chapter 3's on its hall's)
    ("function put(P, x, z, ry, y = hallGround(x, z))", "function put(P, x, z, ry, y = flatGround(x, z))"),
    # this chapter's painted surfaces from a picture are keyed w4t_ (none yet)
    ("const key = 'w3t_' + name;", "const key = 'w4t_' + name;"),
    # R77 (19 Nov, build 28): standing, his left arm and its drape let hang 7 degrees out (c_scast.js armOutInit/armOutLay):
    # made with the body, laid after the knees and before the shoulders in both a film's pose and play's frame, and taken
    # off after the shoulders' and before the arm's hold (the reverse of their laying: both turn the arm and the drape)
    # R42 (18 Nov): a body sat or stood up straight (o.upright, c_scast.js uprightInit/uprightLay): made with the body,
    # laid after the head's damping and before the shoulders in both a film's pose and play's frame, taken off last, and
    # laid for restHands' own measure of the arms
    # R77 (18 Nov): a shoulder let down (shouldersLay) holds the upper arm where the take put it, and the drape that hangs
    # over Grandmaster Pho's left arm from the same collar bone (DrapeArm, DrapeHang) was carried down off the arm with the
    # collar bone (his standing talk: skin through the white at his left side, from 21r's R64). It is held as the arm is
    ("if (qb) S.push({ cl, up, qb, scl: new THREE.Quaternion(), sup: new THREE.Quaternion(), M: {} }); }",
     "if (qb) S.push({ cl, up, qb, scl: new THREE.Quaternion(), sup: new THREE.Quaternion(), M: {}, fol: cl.children.filter(c => c.isBone && c !== up && /^Drape/.test(c.name)).map(b => ({ b, sv: new THREE.Quaternion() })) }); }"),
    ("        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);\n",
     "        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);\n        for (const F of R.fol || []) { F.sv.copy(F.b.quaternion); F.b.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(F.sv); }\n"),
    # v35.0: while two takes are worn at once (one gone into the other), the middle the shoulders and the head are held to is both takes', each by its share: it was the greater one's alone, so in the picture in which the one passed the other an arm and its hand jumped (5 to 19 cm, every blend of every person who has it)
    ("if (w > 0 && H.S[0].M[n]) { k += w * H.take[n]; if (w > bw) { bw = w; best = n; } } }",
     "if (w > 0 && H.S[0].M[n]) { k += w * H.take[n]; many++; if (w > bw) { bw = w; best = n; } } }"),
    ("      let best = null, bw = 0, k = 0;\n      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0 && H.S[0].M[n])", "      let best = null, bw = 0, k = 0, many = 0;\n      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0 && H.S[0].M[n])"),
    ("        _sdq.copy(R.M[best]).invert().premultiply(R.cl.quaternion);", "        _sdq.copy(many > 1 ? midShare(P, H.take, (n) => R.M[n], R.M[best]) : R.M[best]).invert().premultiply(R.cl.quaternion);"),
    ("    function shouldersLay(P) {\n", "    const _mdq = new THREE.Quaternion();\n    /* the middle of the takes worn now, each by its share (v35.0) */\n    function midShare(P, T, of, B) { let x = 0, y = 0, z = 0, w = 0; for (const n in T) { const s = P.w[n] || 0, M = s > 0 ? of(n) : null; if (!M) continue; const g = M.x * B.x + M.y * B.y + M.z * B.z + M.w * B.w < 0 ? -s : s; x += M.x * g; y += M.y * g; z += M.z * g; w += M.w * g; } return _mdq.set(x, y, z, w).normalize(); }\n    function shouldersLay(P) {\n"),
    ("for (const n in H.take) { const w = P.w[n] || 0; if (w > 0) { cut += w * (1 - H.take[n].k); if (w > bw) { bw = w; best = n; } } }", "let many = 0; for (const n in H.take) { const w = P.w[n] || 0; if (w > 0) { cut += w * (1 - H.take[n].k); many++; if (w > bw) { bw = w; best = n; } } }"),
    ("      const M = H.take[best].M, kk = 1 - Math.min(1, cut);", "      const M = many > 1 ? H.bones.map((b, j) => midShare(P, H.take, (n) => H.take[n].M[j], H.take[best].M[j]).clone()) : H.take[best].M, kk = 1 - Math.min(1, cut);"),
    ("if (o.shoulders !== null) shouldersInit(P);", "if (o.shoulders !== null) shouldersInit(P);\n        if (o.upright) uprightInit(P);\n        if (o.armRest) armRestInit(P);\n        if (o.knees) kneesInit(P);\n        if (o.armOut) armOutInit(P);"),
    # R88 (19 Nov): the arms left hanging where the take hung them while the back is straightened (c_scast.js
    # uprightArmsLay): laid after the arm's hold and before the knees, and taken off after the knees and before the
    # arm's hold, the upright lay itself taken off last (the exact reverse of their laying)
    ("if (P.hd) headDampLay(P);\n      if (P.shd) shouldersLay(P);", "if (P.hd) headDampLay(P);\n      if (P.upr) uprightLay(P);\n      if (P.arst) armRestLay(P);\n      if (P.upr) uprightArmsLay(P);\n      if (P.knees) kneesLay(P);\n      if (P.aout) armOutLay(P);\n      if (P.shd) shouldersLay(P);"),
    ("if (P.hd) headDampLay(P);\n        if (P.shd) shouldersLay(P);", "if (P.hd) headDampLay(P);\n        if (P.upr) uprightLay(P);\n        if (P.arst) armRestLay(P);\n        if (P.upr) uprightArmsLay(P);\n        if (P.knees) kneesLay(P);\n        if (P.aout) armOutLay(P);\n        if (P.shd) shouldersLay(P);"),
    ("R.up.quaternion.copy(R.sup); } SH.on = false; } }", "R.up.quaternion.copy(R.sup); if (R.fol) for (const F of R.fol) F.b.quaternion.copy(F.sv); } SH.on = false; }\n      const AO = P.aout; if (AO && AO.on) { for (const R of AO.B) R.b.quaternion.copy(R.sv); AO.on = false; }\n      const KN = P.knees; if (KN && KN.on) { KN.hips.position.copy(KN.hp); for (const R of KN.B) R.b.quaternion.copy(R.sv); KN.on = false; }\n      const UP = P.upr; if (UP && UP.armsOn) { for (const A of UP.arms) A.b.quaternion.copy(A.sv); UP.armsOn = false; }\n      const AR = P.arst; if (AR && AR.on) { for (const R of AR.B) R.b.quaternion.copy(R.sv); AR.on = false; }\n      if (UP && UP.on) { for (const R of UP.B) R.b.quaternion.copy(R.sv); UP.on = false; } }"),
    # R51 (18 Nov): every model being unpacked is counted, from the call until its caller's own setup has run (the
    # count falls a task after the parse resolves, after the caller's then), so the stage can hold the curtain for it
    ("      return parsedGlb.get(key);\n", "      const pr = parsedGlb.get(key); parsePend++;\n      pr.then(() => setTimeout(() => { parsePend--; }, 0), () => { parsePend--; });\n      return pr;\n"),
    ("    const parsedGlb = new Map();\n", "    const parsedGlb = new Map();\n    let parsePend = 0;                                   // (R51: models being unpacked now: stage.ready waits for none)\n"),
    # R64 (18 Nov): a body may name the window its shoulders are measured over for a take it plays only part of
    # (o.shWin: { take: [from, length] }), without making that a window the take is played inside (o.win)
    ("W = P.win && P.win[name], N = 24, acc = S.map(", "W = (P.o.shWin && P.o.shWin[name]) || (P.win && P.win[name]), N = 24, acc = S.map("),
    ("      armsBack(P); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);", "      armsBack(P); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);\n      if (P.upr) { uprightLay(P); P.group.updateMatrixWorld(true); }"),
    # R77 (18 Nov, traced on build 24): a hand laid on the lap ('lap') moved Grandmaster Pho's left arm on his stool and
    # left the drape that hangs over that arm where the take had it, so his elbow showed through the white low at his
    # left side (the texels of the speck read back from the picture are his forearm's, tools/probes/texwhere.mjs). A lap
    # rest may now name, per side, the cloth bones that are its upper arm's brothers (K.follow: { L: [...] }), given the
    # turn the laying gave the upper arm, as chapter 3's crossed hands (crossHands, spec.follow) already give them
    ("        R[sd] = { W: best.W, pdir, f: best.f, n: best.n, fing, fingerQs };\n",
     "        R[sd] = { W: best.W, pdir, f: best.f, n: best.n, fing, fingerQs };\n        if (K.follow && K.follow[sd]) { const fl = K.follow[sd].map(nm => P.bone[nm]).filter(b => b && b.parent === a.up.parent).map(b => ({ b, q: new THREE.Quaternion(), on: false })); if (fl.length) R[sd].fol = fl; else console.warn(P.key + ': K.follow names no brother of his ' + sd + ' upper arm'); }\n"),
    # R77 (18 Nov, photographed on build 25): with the drape now going with the arm, the arm's own cloth is no longer a
    # thing the arm must clear. The lap's measure read the drape's hanging bone (DrapeHang: its name holds no "Arm") as
    # his body, and turned his left elbow out until the arm cleared it: 89 degrees, 0.169 m from his side (his right,
    # with no drape: 35 degrees, 0.018 m; the rest's report), a wing of white standing out at his left. A bone named
    # Drape is the arm's
    ("        const arm = q.skeleton.bones.map(b => /(Shoulder|Arm|Hand)/.test(b.name));",
     "        const arm = q.skeleton.bones.map(b => /(Shoulder|Arm|Hand)|^Drape/.test(b.name));"),
    # R86, R87 (19 Nov, build 33): a look is kept with what it turned and taken off before the next pose (lookSave, lookBack:
    # on a held take the mixer does not write the head again, and looks were laid on looks until the head was on its mark),
    # and laid as a neck makes it (natLook, c_people.js): a turn about the chest's up and a nod, never a tip, within a real
    # neck's range, two fifths of it in the neck
    ("    function armsBack(P) { const HT0 = P.ht;", "    function armsBack(P) { lookBack(P); const HT0 = P.ht;"),
    ("      if (!P || !P.ready || !P.head || !P.headRest || !(k > 0)) return;\n      const tg = target === 'lens'",
     "      if (!P || !P.ready || !P.head || !P.headRest || !(k > 0)) return;\n      lookSave(P);\n      const tg = target === 'lens'"),
    ("      _lkq3.setFromUnitVectors(_lkz, tg); _lkq2.identity().slerp(_lkq3, smo(c01(k)) * Math.min(1, reach / ang));\n      P.head.parent.getWorldQuaternion(_lkq3);\n      P.head.quaternion.copy(_lkq3.invert().multiply(_lkq2).multiply(_lkq));\n",
     "      natLook(P, _lkz, tg, smo(c01(k)), reach, _lkq);\n"),
    ("      if (!L || !(P.gazeK > 0) || !P.head || !P.headRest) return;\n",
     "      if (!L || !(P.gazeK > 0) || !P.head || !P.headRest) return;\n      lookSave(P);\n"),
    ("      const k = smo(P.gazeK) * Math.min(1, L.reach / ang);\n      _lkq3.setFromUnitVectors(_lkz, _lkv2); _lkq2.identity().slerp(_lkq3, k);        // the turn, in the world\n      /* onto the head bone: world' = turn * world, so local' = parentWorld^-1 * turn * world */\n      const par = P.head.parent; par.getWorldQuaternion(_lkq3);\n      P.head.quaternion.copy(_lkq3.invert().multiply(_lkq2).multiply(_lkq));\n",
     "      natLook(P, _lkz, _lkv2, smo(P.gazeK), L.reach, _lkq);\n"),
    # (25 Dec 2026, the older chapters' wait) A PERSON'S LANDING, THE SAME NUMBERS IN A THIRD OF THE TIME: his skin read where its numbers lie, for his ground, his seat and his hands' rest
    (r"""    const _svI = new THREE.Vector4(), _svW = new THREE.Vector4(), _svB = new THREE.Vector4(), _sv4 = new THREE.Vector4(), _svMats = new WeakMap();
    function skinMats(q) {
      const S = q.skeleton,""", r"""    const _svI = new THREE.Vector4(), _svW = new THREE.Vector4(), _svB = new THREE.Vector4(), _sv4 = new THREE.Vector4(), _svMats = new WeakMap();
    /* (25 Dec 2026, the older chapters' wait: THE POINT'S NUMBERS READ WHERE THEY LIE. Each of a point's eleven was fetched through three calls and written into a vector to be read out of it again: most of what a landing cost. They are read from the file's own lists now, by the library's own rule for each kind of
       number (skP a point's place, skI its bones, skW their weights), and every sum is the same sum in the same order: the same to the last bit (stage.skinProof; tools/probes/posesame.mjs). A body whose lists are of another kind is asked for as before) */
    const _svK = new WeakMap(); let _svQ = null, _svR = null;
    const skRow = (a, n) => { const D = a && a.isInterleavedBufferAttribute ? a.data : null, A = D ? D.array : a && a.array; if (!A || a.itemSize < n || a.isFloat16BufferAttribute) return null; const m = !a.normalized || A instanceof Float32Array ? 0 : A instanceof Uint8Array ? 255 : A instanceof Uint16Array ? 65535 : A instanceof Int16Array ? 32767 : A instanceof Int8Array ? 127 : -1; return m < 0 ? null : { A, st: D ? D.stride : a.itemSize, at: D ? a.offset : 0, m }; };
    function skRows(q) { const g = q.geometry, t = g.attributes, K = _svK.get(q); if (K && K.p === t.position && K.i === t.skinIndex && K.w === t.skinWeight) return K;
      const P = skRow(t.position, 3), I = skRow(t.skinIndex, 4), W = skRow(t.skinWeight, 4), N = { p: t.position, i: t.skinIndex, w: t.skinWeight, P, I, W, ok: !!(P && I && W && !I.m && W.m !== 32767 && W.m !== 127 && !(g.morphAttributes.position && q.morphTargetInfluences)) }; _svK.set(q, N); return N; }
    const skP = (K, i, c) => { if (!K.ok) return K.p.getComponent(i, c); const P = K.P, v = P.A[P.at + i * P.st + c]; return P.m ? Math.max(v / P.m, -1) : v; }, skI = (K, i, c) => K.ok ? K.I.A[K.I.at + i * K.I.st + c] : K.i.getComponent(i, c), skW = (K, i, c) => { if (!K.ok) return K.w.getComponent(i, c); const W = K.W, v = W.A[W.at + i * W.st + c]; return W.m ? v / W.m : v; };
    function skinMats(q) { _svQ = null;
      const S = q.skeleton,"""),
    (r"""    function skinVertex(q, i, target, L) {
""", r"""    function skinVertex(q, i, target, L) {
      if (_svQ !== q) { _svR = skRows(q); _svQ = q; } if (!_svR.ok) return skinAsked(q, i, target, L);
      const K = _svR, P = K.P, W = K.W, PA = P.A, WA = W.A, IA = K.I.A, p = P.at + i * P.st, a = W.at + i * W.st, b = K.I.at + i * K.I.st, B = q.bindMatrix.elements, V = q.bindMatrixInverse.elements; let x = PA[p], y = PA[p + 1], z = PA[p + 2]; if (P.m) { x = Math.max(x / P.m, -1); y = Math.max(y / P.m, -1); z = Math.max(z / P.m, -1); }
      const bx = B[0] * x + B[4] * y + B[8] * z + B[12], by = B[1] * x + B[5] * y + B[9] * z + B[13], bz = B[2] * x + B[6] * y + B[10] * z + B[14], bw = B[3] * x + B[7] * y + B[11] * z + B[15]; let tx = 0, ty = 0, tz = 0;
      for (let k = 0; k < 4; k++) { let w = WA[a + k]; if (w === 0) continue; if (W.m) w /= W.m; const M = L[IA[b + k]].elements; tx += (M[0] * bx + M[4] * by + M[8] * bz + M[12] * bw) * w; ty += (M[1] * bx + M[5] * by + M[9] * bz + M[13] * bw) * w; tz += (M[2] * bx + M[6] * by + M[10] * bz + M[14] * bw) * w; }
      const d = 1 / (V[3] * tx + V[7] * ty + V[11] * tz + V[15]); target.x = (V[0] * tx + V[4] * ty + V[8] * tz + V[12]) * d; target.y = (V[1] * tx + V[5] * ty + V[9] * tz + V[13]) * d; target.z = (V[2] * tx + V[6] * ty + V[10] * tz + V[14]) * d; return target;
    }
    function skinAsked(q, i, target, L) {
"""),
    (r"""DIRS_BODY = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat([-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x / Math.sqrt(3), y / Math.sqrt(3), z / Math.sqrt(3)]))));
""", r"""DIRS_BODY = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat([-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x / Math.sqrt(3), y / Math.sqrt(3), z / Math.sqrt(3)])))), DIRS_F = Float64Array.from(DIRS_FOOT.flat()), DIRS_B = Float64Array.from(DIRS_BODY.flat());      // (the same ways, one number after another)
"""),
    (r"""(Left|Right)(Foot|Toe\w*)$/.test(b.name)), best = new Map();
        for (let i = 0; i < pos.count; i++) { let bj = -1, bw = -1, fw = 0;
          for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c), j = si.getComponent(i, c); if (w > bw) { bw = w; bj = j; } if (foot[j]) fw += w; }
          const isF = fw >= 0.5, key2 = bj * 2 + (isF ? 1 : 0), D = isF ? DIRS_FOOT : DIRS_BODY;
          let B = best.get(key2); if (!B) best.set(key2, B = { f: isF, v: new Float64Array(D.length).fill(-Infinity), i: new Int32Array(D.length).fill(-1) });
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          for (let d = 0; d < D.length; d++) { const u = x * D[d][0] + y * D[d][1] + z * D[d][2]; if (u > B.v[d]) { B.v[d] = u; B.i[d] = i; } } }
""", r"""(Left|Right)(Foot|Toe\w*)$/.test(b.name)), best = new Map(), K = skRows(q); let lk = -9, B = null;
        for (let i = 0; i < pos.count; i++) { let bj = -1, bw = -1, fw = 0;
          for (let c = 0; c < 4; c++) { const w = skW(K, i, c), j = skI(K, i, c); if (w > bw) { bw = w; bj = j; } if (foot[j]) fw += w; }
          const isF = fw >= 0.5, key2 = bj * 2 + (isF ? 1 : 0), D = isF ? DIRS_F : DIRS_B;
          if (key2 !== lk) { lk = key2; B = best.get(key2); if (!B) best.set(key2, B = { f: isF, v: new Float64Array(D.length / 3).fill(-Infinity), i: new Int32Array(D.length / 3).fill(-1) }); }
          const x = skP(K, i, 0), y = skP(K, i, 1), z = skP(K, i, 2), Bv = B.v, Bi = B.i;
          for (let d = 0, e = 0; d < Bv.length; d++, e += 3) { const u = x * D[e] + y * D[e + 1] + z * D[e + 2]; if (u > Bv[d]) { Bv[d] = u; Bi[d] = i; } } }
"""),
    (r"""      const VC = 0.03, vox = new Map(), vk = (x, y, z) => ((Math.floor(x / VC) + 512) * 1024 + (Math.floor(y / VC) + 512)) * 1024 + (Math.floor(z / VC) + 512);
""", r"""      const VC = 0.03, near = [];
"""),
    (r"""          { const k = vk(v.x, v.y, v.z); let L = vox.get(k); if (!L) vox.set(k, L = []); L.push(v.x, v.y, v.z); }
""", r"""          near.push(v.x, v.y, v.z);
"""),
    (r"""        for (let i = 0; i < pos.count; i++) { let a = 0; for (let c = 0; c < 4; c++) if (arm[si.getComponent(i, c)]) a += sw.getComponent(i, c); if (a > 0.3) continue;""", r"""        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let a = 0; for (let c = 0; c < 4; c++) if (arm[skI(K9, i, c)]) a += skW(K9, i, c); if (a > 0.3) continue;"""),
    (r"""      const nearBody = (p, r) => { const n = Math.ceil(r / VC), cx = Math.floor(p.x / VC), cy = Math.floor(p.y / VC), cz = Math.floor(p.z / VC), r2 = r * r;
        for (let dx = -n; dx <= n; dx++) for (let dy = -n; dy <= n; dy++) for (let dz = -n; dz <= n; dz++) {
          const L = vox.get(((cx + dx + 512) * 1024 + (cy + dy + 512)) * 1024 + (cz + dz + 512)); if (!L) continue;
          for (let i = 0; i < L.length; i += 3) { const x = L[i] - p.x, y = L[i + 1] - p.y, z = L[i + 2] - p.z; if (x * x + y * y + z * z < r2) return true; } }
        return false; };
""", r"""      /* (25 Dec 2026: the cells laid out as one block and their points one cell after another, where each cell had been looked up by its number among thousands, at each of a hundred and twenty-five round every place tried; a cell no part of which is within r is not opened. The answer is the same: whether any point is nearer than r) */
      let GR = null; const cells = () => { const n = near.length / 3, C = new Int32Array(near.length), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; for (let i = 0; i < near.length; i++) { const c = C[i] = Math.floor(near[i] / VC), a = i % 3; if (c < lo[a]) lo[a] = c; if (c > hi[a]) hi[a] = c; }
        if (!n) return { n: 0 }; const ny = hi[1] - lo[1] + 1, nz = hi[2] - lo[2] + 1, at = new Int32Array((hi[0] - lo[0] + 1) * ny * nz + 1), k = new Int32Array(n), P = new Float64Array(near.length);
        for (let i = 0; i < n; i++) { k[i] = ((C[i * 3] - lo[0]) * ny + C[i * 3 + 1] - lo[1]) * nz + C[i * 3 + 2] - lo[2]; at[k[i] + 1]++; } for (let i = 1; i < at.length; i++) at[i] += at[i - 1]; const to = at.slice(); for (let i = 0; i < n; i++) { const j = to[k[i]]++ * 3; P[j] = near[i * 3]; P[j + 1] = near[i * 3 + 1]; P[j + 2] = near[i * 3 + 2]; }
        return { n, lo, hi, ny, nz, at, P }; };
      const nearBody = (p, r) => { if (!GR) GR = cells(); if (!GR.n) return false; const { lo, hi, ny, nz, at, P } = GR, n = Math.ceil(r / VC), px = p.x, py = p.y, pz = p.z, cx = Math.floor(px / VC), cy = Math.floor(py / VC), cz = Math.floor(pz / VC), r2 = r * r, far = r2 + 1e-9, x1 = Math.min(hi[0], cx + n), y1 = Math.min(hi[1], cy + n), z1 = Math.min(hi[2], cz + n);
        for (let ix = Math.max(lo[0], cx - n); ix <= x1; ix++) { const gx = ix < cx ? px - (ix + 1) * VC : ix > cx ? ix * VC - px : 0, hx = gx * gx; if (hx > far) continue;
          for (let iy = Math.max(lo[1], cy - n); iy <= y1; iy++) { const gy = iy < cy ? py - (iy + 1) * VC : iy > cy ? iy * VC - py : 0, hy = hx + gy * gy; if (hy > far) continue;
            for (let iz = Math.max(lo[2], cz - n); iz <= z1; iz++) { const gz = iz < cz ? pz - (iz + 1) * VC : iz > cz ? iz * VC - pz : 0; if (hy + gz * gz > far) continue; const k = ((ix - lo[0]) * ny + iy - lo[1]) * nz + iz - lo[2];
              for (let i = at[k] * 3, e = at[k + 1] * 3; i < e; i += 3) { const x = P[i] - px, y = P[i + 1] - py, z = P[i + 2] - pz; if (x * x + y * y + z * z < r2) return true; } } } }
        return false; };
"""),
    (r"""            for (let i = 0; i < pos.count; i++) { if (SM) skinVertex(q, i, _pv, SM); else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);
""", r"""            if (o.seat.down && !o.seat.floor) { ys.length += pos.count; continue; } const K9 = skRows(q);      // (set down on his seat by seatDown, who reads him himself: here only how many points he has is asked)
            for (let i = 0; i < pos.count; i++) { if (SM) skinVertex(q, i, _pv, SM); else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);
"""),
    (r"""              let fw = 0; for (let c = 0; c < 4; c++) if (foot[si.getComponent(i, c)]) fw += sw.getComponent(i, c); if (fw >= 0.5) feet.push(_pv.y); } }
""", r"""              let fw = 0; for (let c = 0; c < 4; c++) if (foot[skI(K9, i, c)]) fw += skW(K9, i, c); if (fw >= 0.5) feet.push(_pv.y); } }
"""),
    (r"""        for (let i = 0; i < pos.count; i++) { const w = { U: 0, Left: 0, Right: 0 }; for (let c = 0; c < 4; c++) { const r = role[si.getComponent(i, c)]; if (r) w[r] += sw.getComponent(i, c); }
""", r"""        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let wU = 0, wL = 0, wR = 0; for (let c = 0; c < 4; c++) { const r = role[skI(K9, i, c)]; if (r) { const w = skW(K9, i, c); if (r === 'U') wU += w; else if (r === 'Left') wL += w; else wR += w; } }
"""),
    (r"""          if (w.U < 0.5 && w.Left < 0.5 && w.Right < 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
""", r"""          if (wU >= 0.5 || wL < 0.5 && wR < 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);      // (his feet alone are asked for below; what hangs under his hips was read and used by nobody)
"""),
    (r"""          if (w.U >= 0.5) under.push([v.y, v.z, v.x]); else feet[w.Left >= 0.5 ? 'Left' : 'Right'].push([v.x, v.y, v.z]); } }
""", r"""          feet[wL >= 0.5 ? 'Left' : 'Right'].push([v.x, v.y, v.z]); } }
"""),
    (r"""      const under = [], feet = { Left: [], Right: [] };""", r"""      const feet = { Left: [], Right: [] };"""),
]


def main():
    src = open(SRC2, encoding='utf-8').read()
    got = hashlib.sha1(src.encode('utf-8')).hexdigest()
    if got != E4C3_SHA1:
        sys.exit('e4c3.js has changed (sha1 %s, pinned %s): check every //@@COPY range against it, then re-pin' % (got, E4C3_SHA1))
    lines = src.split('\n')
    parts = sorted(f for f in os.listdir(PARTS_DIR) if f.endswith('.js'))
    out = []
    for name in parts:
        for ln in open(os.path.join(PARTS_DIR, name), encoding='utf-8').read().split('\n'):
            m = re.match(r'^//@@COPY (\d+)-(\d+) :: (.+)$', ln)
            if not m:
                if ln.startswith('//@@'): sys.exit('%s: a marker that is not understood: %s' % (name, ln))
                out.append(ln); continue
            a, b, head = int(m.group(1)), int(m.group(2)), m.group(3)
            if not (1 <= a <= b <= len(lines)): sys.exit('%s: bad range %d-%d' % (name, a, b))
            if not lines[a - 1].lstrip().startswith(head):
                sys.exit('%s: line %d of e4c3.js begins %r, not %r' % (name, a, lines[a - 1].lstrip()[:60], head))
            out.extend(lines[a - 1:b])
        if out and out[-1] == '': out.pop()            # a part's own last newline
    text = '\n'.join(out) + '\n'
    for old, new in EDITS:
        n = text.count(old)
        if n != 1: sys.exit('an edit matches %d times, not once: %r' % (n, old[:80]))
        text = text.replace(old, new)
    if '--check' in sys.argv:
        print('ok: %d parts, %d lines (not written)' % (len(parts), text.count('\n'))); return
    open(OUT, 'w', encoding='utf-8').write(text)
    print('wrote %s: %d parts, %d lines, sha1 %s' % (os.path.relpath(OUT, ROOT), len(parts), text.count('\n'), hashlib.sha1(text.encode('utf-8')).hexdigest()[:12]))


if __name__ == '__main__':
    main()
