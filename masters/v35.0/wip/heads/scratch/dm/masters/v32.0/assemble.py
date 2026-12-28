#!/usr/bin/env python3
"""Episode 5 chapter 4 (e5c4.js), assembled: masters/v32.0/assemble.py (from masters/v31.0/assemble.py)

The chapter is written as parts (masters/v32.0/parts/*.js, joined in NAME ORDER) and its words as one script
(masters/v32.0/script/lines.json). The output is src/chapters/e5/e5c4.js, which is never edited by hand. Run it from
the repo root:

    python3 -I masters/v32.0/assemble.py              (add --check to assemble and test without writing)
    python3 -I masters/v32.0/assemble.py --out FILE   (write somewhere else: a scratch copy to try)

WHERE A PART LANDS (name order):
    a_head.js     the file's top: the looks, the lines' tables (the //@@LINES marker), tl(), the chapter's data
    a_sounds.js   the chapter's own sounds, named once
    b_world.js    opens build(ctx): the machinery copied from episode 5 chapter 1, then the road and its places
    c_cast.js     the people's machinery (copied), the ten of them, where each phase puts them
    c_play.js     the story's phases, its orders, the two games, the things he presses, the decision
    c_yfilm.js    the films' machinery (copied: holds, fits, tilts) and the films' pictures
    d_play.js     the frame, the stage handed to the engine; closes build()
    y_endings.js  the four endings' clocks and cues
    z_tail.js     the films' clocks and cues (the opening, the fence, the turn), the registration

TWO MARKERS, each a whole line of a part:

    //@@LINES
        replaced by the SECS, LINES, SAID, CHANTS (none in this chapter), VOICED and WHO tables, written from lines.json: every line's length (its
        MEASURED `secs` where the row carries one, else PROVISIONAL: its words / the file's pace, 2.3 a second), its
        speaker, its place and its words. The words have ONE copy, lines.json.
    //@@COPY a-b :: <how line a begins>
        replaced by lines a..b (1-based, inclusive) of episode 5 chapter 1's file as pinned below (chapters are COPIED,
        not bundled: v6.11), from this chapter's OWN frozen copy of it (masters/v32.0/pinned/e5c1.js: a frozen copy is
        never shared). It carries episode 4's people machinery as chapter 1 mended it, and chapter 1's films'
        machinery. A part copies only by this marker: never a function reached across files.

Then EDITS, each an exact string that must occur exactly once in the assembled text (v14.1: unique strings, never
line ranges).

IT REFUSES TO WRITE when: the copied chapter has changed under a pinned range (its sha1); a marker's range is bad or its
first line does not begin as the marker says; an edit does not match exactly once; the script is not sound (a key
twice or not of this chapter's shape, an unknown speaker or place, an empty line, an abbreviated title, a word only a
monk may say, a chant without its captions); a card line and its choice's `say` differ; the assembled file names, in
quotes, a sound that is not this chapter's (build.py would read that as the chapter asking for it, and the sound would
leave its own chapter's pack for the shared one: v27.0); or the assembled file fails `node --check` or any of the
build's static scans (tools/probes/usebefore.mjs, undefscan.mjs, dupfuncs.mjs): a chapter file in src/chapters is in
everyone's build the moment it exists.
"""
import hashlib, json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
KEY = 'e5c4'
OUT = os.path.join(ROOT, 'src/chapters/e5/e5c4.js')
PARTS_DIR = os.path.join(HERE, 'parts')
SCRIPT = os.path.join(HERE, 'script', 'lines.json')
AUDIO = os.path.join(ROOT, 'assets', 'audio')
OWN_FX = 'u54'                                       # this chapter's effects, beds and music are named u54... (the build tracker's 3)
NUM = '54'                                           # its voice lines: <speaker>54<id>
KEY_RE = re.compile(r'^(zv|ry|js|ly|ds|bn|rs|ml)54[A-Za-z0-9]+$')  # zv54 Master Zavier, ry54 Ryan, js54 Jason, ly54 Auntie Lily, ds54 Desmond, bn54 Uncle Benny, rs54 Auntie Rose, ml54 Mei Ling
# (a sound of another chapter this one cues on purpose, declared: none. A sound it needs from another chapter is COPIED under
#  this chapter's own name, so the other chapter's pack stays its own: v7.1)
REUSED_SOUNDS = set()   # (none: this chapter cues only its own)

# (v30.0, 7 Dec 2026, R91) copied from a FROZEN copy (pinned/), its bytes exactly the chapter's at the sha1 below, as v29.1
# did for chapters 1 and 2: the chapter before may change (its lesson card did) without moving a copied line under this one
# the chapter a //@@COPY marker copies from, pinned
COPY_FROM = {
    'COPY': ('masters/v32.0/pinned/e5c1.js', 'f4b285de092498dbfc2404dcdc905e5294918aa3'),   # episode 5 chapter 1 as at 6 Dec 2026, this chapter's own frozen copy (the bytes of masters/v31.0/pinned/e5c1.js)
}

# (old, new): each `old` must occur exactly once in the assembled text
EDITS = [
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
     """        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS54[key] && TWINS54[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3"""),
    ("""        const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1;""",
     """        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;"""),
    ("""sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        mine++;""", """sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;"""),
    # (v35.0, R238) a fuller body's pieces are bound afresh to the lighter one's bones: their movements keep their names, and what the file says of the head (its lips' measures, whether its teeth are real) goes with
    # them, as in the finale (masters/v33.0/assemble.py); a body with no movements of its own is bound exactly as before
    ("const mesh = new THREE.SkinnedMesh(sm.geometry, mat);",
     "const mesh = new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }"
     # (28 Dec 2026) a face whose file keeps its list ready made (tools/face/listpack.mjs) has no movements of its own to bring: their names and the list are laid on it as it lands
     "\n          else if (kept && mat.name === 'face') { mesh.morphTargetDictionary = Object.fromEntries(kept.names.map((k, j) => [k, j])); mesh.morphTargetInfluences = kept.names.map(() => 0); Object.assign(mesh.userData, sm.userData); mesh.userData.fxL = kept.L; }"),
    # (28 Dec 2026) a full body with a face that moves is opened in its turn, not all nine at once (c_zzface.js headTurn54)
    ("      parseOnce(key).then(({ scene: src }) => {\n        if (!alive || !P.model) return;\n        const made = [];", "      (i === 0 ? headTurn54(P, () => parseOnce(key)) : parseOnce(key)).then(({ scene: src }) => {\n        if (!alive || !P.model) return;\n        const made = [], kept = i === 0 && FACE54 && FACE54.kept ? FACE54.kept(src) : null;"),
    # which stretch between two cuts a film's lens is in, and since when (`F1.shot`): at a cut an eye may stand elsewhere at once, and nowhere else (c_zzface.js); the standing motion check reads it by this name
    ("let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;\n      const nar = isNarrow(), A = f1Shape(K[i], nar), B = f1Shape(K[i + 1], nar);\n      if (!B || B.cut) {",
     "let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;\n      F1.seg = 0; F1.shot = K[0].t; for (let j = 1; j <= i; j++) if (K[j].cut) { F1.seg++; F1.shot = K[j].t; }\n      const nar = isNarrow(), A = f1Shape(K[i], nar), B = f1Shape(K[i + 1], nar);\n      if (!B || B.cut) {"),
    # (the people machinery copied from chapter 1) a body drawn without mipmaps: this chapter's own (p54...), chapter 3's (p53: Desmond and Auntie Lily), chapter 1's,
    # and its stand-ins' as their own chapters drew them (p5 of episode 4 chapter 5, p4 of chapter 4)
    ("const NOMIP = /^p(51|5|4)/;", "const NOMIP = /^p(54|53|51|5|4)/;"),
    # (the films' machinery copied from chapter 1) its console's name, and this chapter's own looks (no Grandmaster Pho in
    # this chapter: his level table names its looks only so the copied code reads a number for each)
    ("console.warn('e5c1 film: the hold of shot", "console.warn('e5c4 film: the hold of shot"),
    ("console.error('e5c1: a film\\'s camera keys run backwards", "console.error('e5c4: a film\\'s camera keys run backwards"),
    ("const PHO_LEVEL1 = { BLUE: 0.8, LAMP: 0.7, HOME: 0.55, NIGHT: 0.55, DAWN: 1 };",
     "const PHO_LEVEL1 = { VILLAGE: 0.7, ROAD: 0.6, TREE: 0.55, HILL: 0.55, MORNING: 1 };"),
    ("kit.daylight(PRESETS[name] || LAMP, secs); } }", "kit.daylight(PRESETS[name] || ROAD, secs); } }"),
    # (chapter 2's build 5) the head damp's bones named by the person where its rig names them otherwise (a Meshy rig: Spine,
    # the one under its neck, then neck and Head; a Mixamo rig's Spine2, Neck, Head as before, unchanged for everyone else)
    ("for (const nm of ['Spine2', 'Neck', 'Head']) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');",
     "for (const nm of (P.o.hdBones || ['Spine2', 'Neck', 'Head'])) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');"),
    # (the game's ghosts, c_zgame.js) the rig's own Running is a take that travels too: walked on the spot, the group moved,
    # its pace read as a walk's is (the headless soldier's run at him). Nobody else in this chapter plays a take of that name
    ("const WALKS = /^(walkdance|Run_02|Run_03|Walking)$/;", "const WALKS = /^(walkdance|Run_02|Run_03|Walking|Running|Walk_Even|Walk_Hurry)$/;"),
    # (his flat the next morning, CP5.5: chapter 1's flat copied whole) chapter 1's glow takes (parent, look), this chapter's
    # (look, parent): its three glows in his flat turned round, or the bathroom's light would be asked to hold the sprite
    ("glow(HX + 5.4, 2.37, -1.8, 0.5, 0xfff1dc, 0.55, hisG, 'bath');", "glow(HX + 5.4, 2.37, -1.8, 0.5, 0xfff1dc, 0.55, 'bath', hisG);"),
    ("glow(HX - 3.32, 1.09, LIV.z0 - 0.176, 0.016, 0x40ff80, 0.75, hisG, 'corr'); }", "glow(HX - 3.32, 1.09, LIV.z0 - 0.176, 0.016, 0x40ff80, 0.75, 'corr', hisG); }"),
    ("glow(x, 2.33, Z - 0.12, 0.75, 0x33ff88, 0.28, hisG, 'corr');", "glow(x, 2.33, Z - 0.12, 0.75, 0x33ff88, 0.28, 'corr', hisG);"),
    # (the same flat) chapter 1's own paint and tiles, copied under names of their own (this chapter's take other inputs:
    # build 69 stopped at "base is not iterable"), and the flat's eight calls pointed at them
    ("    function wPaint(hex, seed, spots = 110, k = 0.01) {", "    function wPaint51(hex, seed, spots = 110, k = 0.01) {"),
    ("    function wTiles(W, n, base, grout, seed, vary = 0.08, speck = 0) {", "    function wTiles51(W, n, base, grout, seed, vary = 0.08, speck = 0) {"),
    ("wPaint('#ecebe6', 51021)", "wPaint51('#ecebe6', 51021)"),
    ("wPaint('#d8cdb8', 51023)", "wPaint51('#d8cdb8', 51023)"),
    ("wPaint('#efeee8', 51042, 60, 0.008)", "wPaint51('#efeee8', 51042, 60, 0.008)"),
    ("wPaint('#b4a894', 51041, 120, 0.014)", "wPaint51('#b4a894', 51041, 120, 0.014)"),
    ("wTiles(512, 2, [196, 190, 180]", "wTiles51(512, 2, [196, 190, 180]"),
    ("wTiles(512, 2, [178, 176, 168]", "wTiles51(512, 2, [178, 176, 168]"),
    ("wTiles(256, 4, [232, 232, 228]", "wTiles51(256, 4, [232, 232, 228]"),
    ("wTiles(256, 1, [72, 70, 66]", "wTiles51(256, 1, [72, 70, 66]"),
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

# (15 Dec 2026, CP5.5) A COPIED LINE CALLS A HELPER BY ITS NAME: where both chapters define that name with OTHER INPUTS, the
# copy calls this chapter's with chapter 1's arguments and nothing static can see it (build 69: his flat's tiles, "base is not
# iterable", and the chapter's world never built). Each such name stops the assembly, unless the copy's calls of it were
# turned round by EDITS (or copied under a name of their own) and it is named here with that reason
SIGNED = {
    'glow': "chapter 1's (parent, look) against this chapter's (look, parent): its three calls in his flat turned round by EDITS",
    'disc': "this chapter's second disc(W, fn) is a canvas helper of its own inside the hold's drawing, never what a copied line calls",
}

AT = ['open', 'in', 'fence', 'back', 'game', 'tree', 'turn', 'ask', 'lose', 'endA', 'endB', 'endC', 'endD', 'card']   # (the tracker's 3; `game` the way back's game and `tree` the fight under it: the plan's 9.3.8b)
POOL_RE = re.compile(r'^[A-Za-z][A-Za-z0-9_]*$')      # a game line's pool: the state of the game that draws it
ABBREV = re.compile(r'\bL\.?P\b\.?')                  # chaptertest's own test (v21.8): a title's letters
SCANS = ['tools/probes/usebefore.mjs', 'tools/probes/undefscan.mjs', 'tools/probes/dupfuncs.mjs']


def die(msg):
    sys.exit('assemble: ' + msg)


def words_of(text):
    return len(text.split())


def read_script():
    S = json.load(open(SCRIPT, encoding='utf-8'))
    pace, speakers, rows = float(S['pace']), S['speakers'], S['lines']
    seen = {}
    for r in rows:
        k = r.get('key', '')
        if not KEY_RE.match(k): die('lines.json: a key that is not this chapter\'s shape: %r' % k)
        if not k.startswith(r.get('who', '?') + NUM): die('lines.json: %s is not keyed by its speaker %r' % (k, r.get('who')))
        if k in seen: die('lines.json: the key %s is there twice' % k)
        seen[k] = r
        if r.get('who') not in speakers: die('lines.json: %s names an unknown speaker %r' % (k, r.get('who')))
        if r.get('at') not in AT: die('lines.json: %s is at %r, which is not a place of this chapter (%s)' % (k, r.get('at'), ', '.join(AT)))
        t = r.get('text', '')
        if not isinstance(t, str) or not t.strip() or '???' in t: die('lines.json: %s has no words' % k)
        if not str(r.get('where', '')).strip(): die('lines.json: %s does not say where it plays' % k)
        for said in (t, r.get('say', '')):
            if ABBREV.search(said): die('lines.json: %s abbreviates a title (%r): a voice says it in full (v21.8)' % (k, ABBREV.search(said).group(0)))
            if re.search(r'anumodan', said, re.I): die('lines.json: %s says anumodana: only a monk says it (v24.25)' % k)
        if re.search(r'\bPho\b', t) and 'Puu' not in r.get('say', ''):
            die('lines.json: %s says his name: give the voice "Puu" in `say` (it is written Pho and said Puu)' % k)
        if 'secs' in r and not (isinstance(r['secs'], (int, float)) and r['secs'] > 0): die('lines.json: %s has a length that is not one' % k)
        if 'pace' in r and not (isinstance(r['pace'], (int, float)) and r['pace'] > 0): die('lines.json: %s has a pace that is not one' % k)
        if 'draft' in r: die('lines.json: %s carries a draft mark: this chapter has none' % k)
        if r.get('at') in ('game', 'tree'):
            if not POOL_RE.match(str(r.get('pool', ''))): die('lines.json: %s is a line of the game with no pool (the state that draws it)' % k)
        elif 'pool' in r: die('lines.json: %s has a pool but is not a line of the game' % k)
        if r.get('chant'):
            C = r.get('captions')
            # (each [the Pali as chanted, its meaning], and a third value where voices/chantcaps.py has timed it on its breaths)
            if not (isinstance(C, list) and C and all(isinstance(c, list) and len(c) in (2, 3) and all(isinstance(x, str) and x.strip() for x in c[:2])
                                                       and (len(c) == 2 or isinstance(c[2], (int, float))) for c in C)):
                die('lines.json: the chant %s has no captions ([the Pali as chanted, its meaning], each a caption: v21.31)' % k)
            if not str(r.get('source', '')).strip(): die('lines.json: the chant %s does not say where its words are from' % k)
        elif 'captions' in r: die('lines.json: %s has captions but is not a chant' % k)
    for r in rows:
        s = r.get('same')
        if s and s not in seen: die('lines.json: %s is the same as %r, which is no line' % (r['key'], s))
    return pace, speakers, rows


def lines_block(pace, speakers, rows):
    """the SECS, LINES, SAID, CHANTS, VOICED and WHO tables, as the lines of the chapter file"""
    secs = lambda r: (round(float(r['secs']), 2) if 'secs' in r else round(words_of(r['text']) / float(r.get('pace', pace)), 2))
    measured = sum(1 for r in rows if 'secs' in r)
    q = lambda s: "'" + s + "'"
    out = []
    out.append('  /* LINES BEGIN: written by masters/v32.0/assemble.py from masters/v32.0/script/lines.json (edit that file and')
    out.append('     assemble again: never this block). EVERY LINE THE CHAPTER SPEAKS: its length, its speaker, its place, its words. */')
    out.append('  /* every line\'s length. PROVISIONAL unless its row in lines.json carries a measured `secs`: a provisional length is')
    out.append('     the line\'s words / %s a second (a chant\'s at its own pace), and is REPLACED by the take\'s measured length when the' % ('%g' % pace))
    out.append('     line is voiced (the queue books its window by it and every film\'s times are built from it, so a measured take moves')
    out.append('     what follows it: v5.15). The names are QUOTED on purpose: build.py gives a sound to a chapter\'s own pack only when the')
    out.append('     chapter names it in quotes (v21.1). */')
    out.append('  const SECS = {      // %d of %d MEASURED from their takes; the other %d PROVISIONAL (words / %s s)' % (measured, len(rows), len(rows) - measured, '%g' % pace))
    for who in speakers:
        mine = [r for r in rows if r['who'] == who]
        if not mine: continue
        out.append('    /* %s */' % speakers[who]['name'])
        line = '   '
        for r in mine:
            item = ' %s: %s,' % (q(r['key']), ('%.2f' % secs(r)).rstrip('0').rstrip('.'))
            if len(line) + len(item) > 116: out.append(line); line = '   '
            line += item
        out.append(line)
    out[-1] = out[-1].rstrip(',')
    out.append('  };')
    out.append('  /* every line\'s words: key: [who, where in the chapter, the words exactly as said] */')
    out.append('  const LINES = {')
    for i, r in enumerate(rows):
        tail = '' if i == len(rows) - 1 else ','
        out.append('    %s: [%s, %s, %s]%s' % (q(r['key']), q(r['who']), q(r['at']), json.dumps(r['text'], ensure_ascii=False), tail))
    out.append('  };')
    out.append('  /* which lines each place says, in the script\'s order (a film\'s builder reads its lines from here) */')
    out.append('  const SAID = {')
    used = [a for a in AT if any(r['at'] == a for r in rows)]
    for i, a in enumerate(used):
        keys = [q(r['key']) for r in rows if r['at'] == a]
        out.append('    %s: [%s]%s' % (a, ', '.join(keys), '' if i == len(used) - 1 else ','))
    out.append('  };')
    out.append('  /* THE GAME\'S POOLS (the plan\'s 9.3.8b; his R35): the lines each state of the way back and of the fight draws from, in')
    out.append('     the script\'s order (c_zvoice.js draws one, never the same twice inside its pool\'s length) */')
    out.append('  const POOLS = {')
    pools = []
    for r in rows:
        if 'pool' in r and r['pool'] not in pools: pools.append(r['pool'])
    for i, pl in enumerate(pools):
        keys = [q(r['key']) for r in rows if r.get('pool') == pl]
        out.append('    %s: [%s]%s' % (pl, ', '.join(keys), '' if i == len(pools) - 1 else ','))
    out.append('  };')
    out.append('  /* THE CHANTS\' CAPTIONS (the plan\'s 11.6; v21.31): each chant\'s lines as [the Pali as chanted, its meaning], in order.')
    out.append('     Timed on the take\'s breaths from the line\'s own start once it is voiced (kit.captions, the thirtieth seam) */')
    out.append('  const CHANTS = {')
    ch = [r for r in rows if r.get('chant')]
    for i, r in enumerate(ch):
        out.append('    %s: [' % q(r['key']))
        for j, c in enumerate(r['captions']):
            # (v31.0: a third value, where present, is the second in the take where that line of the chant begins, measured on its
            #  breaths by voices/chantcaps.py; without it the lines share the take by their length)
            out.append('      [%s, %s%s]%s' % (json.dumps(c[0], ensure_ascii=False), json.dumps(c[1], ensure_ascii=False), (', %g' % c[2]) if len(c) > 2 else '', '' if j == len(r['captions']) - 1 else ','))
        out.append('    ]%s' % ('' if i == len(ch) - 1 else ','))
    out.append('  };')
    out.append('  /* the lines whose takes have landed and been measured (their rows carry `secs`): a line not in it has no take yet,')
    out.append('     and the play shows its words at once rather than wait for a sound that will not come (c_play.js sayLine) */')
    vo = [q(r['key']) for r in rows if 'secs' in r]
    out.append('  const VOICED = new Set([%s]);' % ', '.join(vo))
    out.append('  /* who speaks, as a caption names them (a line whose take has not landed is shown, not lost) */')
    out.append('  const WHO = { %s };' % ', '.join('%s: %s' % (w, json.dumps(speakers[w]['name'].split(',')[0].split(' (')[0], ensure_ascii=False)) for w in speakers))
    out.append('  /* LINES END */')
    return out


def signatures(text, copied):
    """every helper a copied line calls (after EDITS) that the source it came from and the assembled chapter both define, with
    other inputs: SIGNED's reasons, or a stop"""
    def defs(t):
        D = {}
        for m in re.finditer(r'function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)', t): D.setdefault(m.group(1), set()).add(m.group(2).strip())
        for m in re.finditer(r'(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\(([^)]*)\)\s*=>', t): D.setdefault(m.group(1), set()).add(m.group(2).strip())
        return D
    mine = defs(text); bad = []
    for rel, lines, a, b in copied:
        seg = '\n'.join(lines[a - 1:b])
        for old, new in EDITS:
            if old in seg: seg = seg.replace(old, new)
        theirs = defs('\n'.join(lines))
        for n in sorted(set(m.group(1) for m in re.finditer(r'(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(', seg))):
            # (a name both define with NO list of inputs in common: a small local helper of either, `at` or `key` inside
            #  some function, shares one with the other's, and a one-letter name is never a chapter's own helper)
            if len(n) > 1 and n in theirs and n in mine and not (theirs[n] & mine[n]) and n not in SIGNED:
                bad.append('%s (lines %d-%d of %s): its %s, this chapter\'s %s' % (n, a, b, rel, sorted(theirs[n]), sorted(mine[n])))
    if bad: die('copied lines call a helper this chapter defines with other inputs (copy it under a name of its own and point the calls at it, or turn the calls round by EDITS and name it in SIGNED):\n  ' + '\n  '.join(sorted(set(bad))))


def assets_used(text):
    """(15 Dec 2026: the morning's view and the shelter's poster were added to build.py by hand between keys.py's markers, and
    the next `keys.py --write` wrote them away; the chapter only WAITS for a key the build lacks (have() is false, nothing is
    said), so two builds went without them and no check saw it.) Every key the chapter names in a call that loads a model or a
    picture must be a row of build.py's asset table: else a stop, naming them"""
    bp = open(os.path.join(ROOT, 'build.py'), encoding='utf-8').read()
    rows = set(re.findall(r"^\s{4}'([a-z0-9_]+)':\s*\('assets/", bp, re.M))
    used = set()
    for rx in (r"\bplace\('[^']*',\s*'([a-z][a-z0-9_]*)'", r"\bstand\('([a-z][a-z0-9_]*)'", r"\bloadImageTexture\('([a-z][a-z0-9_]*)'",
               r"\bvillagePic\('([a-z][a-z0-9_]*)'", r"\bhave\('([a-z][a-z0-9_]*)'\)"):
        used |= set(re.findall(rx, text))
    missing = sorted(k for k in used if k not in rows)
    if missing: die('the chapter loads keys build.py has no row for (put them in keys.py\'s table, people/keys.json or props/keys.json, and run keys.py --write): ' + ', '.join(missing))
    # (15 Dec 2026: the brass bowl of holy water on his altar, `w4bigbowl`, a row of build.py, was never DECLARED by the
    # chapter: have() asks the chapter's own list, so stand() only waited for it, and the morning's altar and its pour went
    # without their bowl from build 72 to 77 with no word. Every key loaded must also be in what the chapter declares: its
    # `assets` list, or the world's or the roles' reuse tables, which add theirs to it as the chapter is read)
    m = re.search(r"\n    assets: \[(.*?)\n    \],", text, re.S)
    declared = set(re.findall(r"'([a-z][a-z0-9_]*)'", m.group(1))) if m else set()
    for name in ('WORLD_REUSE', 'WORLD_STANDINS'):
        i = text.find('const %s = {' % name)
        if i < 0: continue
        j = text.find('\n  };', i)
        declared |= set(re.findall(r"^\s+([a-z][a-z0-9_]*):", text[i:j], re.M))
    undeclared = sorted(k for k in used if k not in declared)
    if undeclared: die('the chapter loads keys it never declares, so they are never drawn (add each to a_head.js\'s assets, or to WORLD_REUSE with its reason): ' + ', '.join(undeclared))


def assemble(skip):
    pace, speakers, rows = read_script()
    srcs = {}

    def source(kind):
        if kind not in srcs:
            rel, pin = COPY_FROM[kind]
            text = open(os.path.join(ROOT, rel), encoding='utf-8').read()
            got = hashlib.sha1(text.encode('utf-8')).hexdigest()
            if pin is None: die('//@@%s is used but %s is not pinned: pin its sha1 (%s) in COPY_FROM first' % (kind, rel, got))
            if got != pin: die('%s has changed (sha1 %s, pinned %s): check every //@@%s range against it, then re-pin' % (rel, got, pin, kind))
            srcs[kind] = (rel, text.split('\n'))
        return srcs[kind]

    parts = sorted(f for f in os.listdir(PARTS_DIR) if f.endswith('.js') and f not in skip)
    out, lined, copied = [], 0, []
    for name in parts:
        for ln in open(os.path.join(PARTS_DIR, name), encoding='utf-8').read().split('\n'):
            if ln == '//@@LINES':
                out.extend(lines_block(pace, speakers, rows)); lined += 1; continue
            mc = re.match(r'^//@@CUE (\w+)$', ln)
            if mc:
                # (15 Dec 2026: a film's voiced lines as LITERAL cues in the film's own source, at each line's own start: the engine
                #  warms what a film cues by reading the film's source, so a cue made in a helper stays silent; v10.2)
                at = mc.group(1)
                if at not in AT: die('%s: //@@CUE names no place: %s' % (name, at))
                for r in rows:
                    if r['at'] == at and 'secs' in r:
                        out.append("        if (T.%s != null) sfx(T.%s, '%s', 1);" % (r['key'], r['key'], r['key']))
                continue
            m = re.match(r'^//@@(COPY) (\d+)-(\d+) :: (.+)$', ln)
            if not m:
                if ln.startswith('//@@'): die('%s: a marker that is not understood: %s' % (name, ln))
                out.append(ln); continue
            kind, a, b, head = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4)
            rel, lines = source(kind)
            if not (1 <= a <= b <= len(lines)): die('%s: bad range %d-%d' % (name, a, b))
            if not lines[a - 1].lstrip().startswith(head):
                die('%s: line %d of %s begins %r, not %r' % (name, a, rel, lines[a - 1].lstrip()[:60], head))
            out.extend(lines[a - 1:b]); copied.append((rel, lines, a, b))
        if out and out[-1] == '': out.pop()            # a part's own last newline
    if lined != 1: die('the //@@LINES marker must stand exactly once in the parts (found %d)' % lined)
    text = '\n'.join(out) + '\n'
    for old, new in EDITS:
        n = text.count(old)
        if n != 1: die('an edit matches %d times, not once: %r' % (n, old[:80]))
        text = text.replace(old, new)
    signatures(text, copied)
    assets_used(text)

    # the card lines and the choices' own `say` are one sentence in two places (the sheet edits the chapter's; the voice
    # says the script's): held together here
    for r in rows:
        if r['at'] != 'card': continue
        want = "say: '%s'" % r['text'].replace("'", '’')
        if text.count(want) != 1: die('the card line %s and its choice\'s `say` differ: the chapter must carry %s' % (r['key'], want))

    # a quoted name that is some OTHER chapter's sound: build.py would count this chapter as asking for it (v27.0)
    # (27 Nov 2026: a line's phone copy, `phone` in the script, is the chapter's own sound too: Pho on the speaker)
    own = {r['key'] for r in rows} | {r['phone'] for r in rows if r.get('phone')} | REUSED_SOUNDS
    # (4 Dec 2026: a chapter's phone copies are listed in its voices/phone.json, each a line's key + 'tel',
    #  Pho, Darren and the maker heard through a phone's speaker: the chapter's own sounds as much as the lines themselves)
    PHONE = os.path.join(HERE, 'voices', 'phone.json')
    if os.path.isfile(PHONE): own |= {k + 'tel' for k in json.load(open(PHONE, encoding='utf-8'))}
    if os.path.isdir(AUDIO):
        theirs = sorted(s[:-4] for s in os.listdir(AUDIO) if s.endswith('.mp3') and s[:-4] not in own and not s.startswith(OWN_FX)
                        and ("'%s'" % s[:-4]) in text)
        if theirs: die('the chapter names, in quotes, sounds that are not its own (rename, or declare the reuse and take them off this list): ' + ', '.join(theirs))
    return text, parts, rows


def node_check(text):
    """node --check and the build's own static scans, on the assembled text, before it is written"""
    d = tempfile.mkdtemp(prefix=KEY + '-')
    tmp = os.path.join(d, KEY + '.js')
    try:
        open(tmp, 'w', encoding='utf-8').write(text)
        try: r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
        except FileNotFoundError: die('node is not on the path: the assembled file cannot be checked, so it is not written')
        if r.returncode != 0: die('the assembled file fails node --check, and is not written:\n' + (r.stderr or r.stdout).replace(tmp, KEY + '.js'))
        for scan in SCANS:
            r = subprocess.run(['node', os.path.join(ROOT, scan), tmp], capture_output=True, text=True, cwd=ROOT)
            if r.returncode != 0: die('the assembled file fails %s, and is not written:\n%s' % (scan, ((r.stdout or '') + (r.stderr or '')).replace(tmp, KEY + '.js')[-4000:]))
    finally:
        try: os.unlink(tmp)
        except OSError: pass
        os.rmdir(d)


def main():
    args = sys.argv[1:]
    skip = set()
    while '--without' in args:
        i = args.index('--without'); skip.add(args[i + 1]); del args[i:i + 2]
    out = OUT
    if '--out' in args:
        i = args.index('--out'); out = os.path.abspath(args[i + 1]); del args[i:i + 2]
    text, parts, rows = assemble(skip)
    node_check(text)
    by = {}
    for r in rows: by[r['who']] = by.get(r['who'], 0) + 1
    say = '%d parts, %d lines of code, %d spoken lines (%s; %d measured, %d chants), sha1 %s' % (
        len(parts), text.count('\n'), len(rows), ', '.join('%s %d' % kv for kv in by.items()),
        sum(1 for r in rows if 'secs' in r), sum(1 for r in rows if r.get('chant')), hashlib.sha1(text.encode('utf-8')).hexdigest()[:12])
    if '--check' in args:
        print('ok: ' + say + ' (not written)'); return
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(text)
    os.replace(tmp, out)
    print('wrote %s: %s' % (os.path.relpath(out, ROOT), say))


if __name__ == '__main__':
    main()
