"""edit14.py: DIR's last word on the supper's places (PLACES-OPENING.md, 11:15): the table near the rest, he stands at it, is called, comes behind the boy, and goes through them"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("rose: [0.88, -1.36, 142],","rose: [-0.06, -1.24, 146],",'rose mark')
Y.rep("the old couple stand a little off, under the awning's edge; and he is one of them, by the kerb, behind the\n       boy.","the old couple stand a little off, under the awning's edge; and he is one of them, on his feet at the table's end, until Auntie Lily calls him and he comes round behind the boy's\n       shoulder.",'words')
Y.rep("const RINGFIRST = { benny: { x: -1.94, z: 97.3, ry: 0, sit: true }, rose: { x: -1.94, z: 98.7, ry: 180, sit: true },","const RINGFIRST = { benny: { x: -1.24, z: 97.5, ry: 0, sit: true }, rose: { x: -1.24, z: 98.9, ry: 180, sit: true },",'first')
Y.cut("    /* where HE is at the film's moment: by the kerb;","    let himAt54 = null;","""    /* where HE is at the film's moment: at the table's far end; called, round behind Auntie Rose to the boy's shoulder; then through them and out to the path's first light, where the film's own eye always stood. (c_zzahim.js may say it of his body as it stands: `himAt54`; these are the numbers it goes by: [seconds after "Brother, this one my nephew" begins, x, z], and after his own thought) */
    const HECOMES = [[0.09, -2.4, 98.2], [1.14, -2.2, 99.6], [2.54, -0.3, 99.5], [3.74, 0.65, 98.25], [4.64, 1.72, 97.55]], HEGOES = [[1.48, 1.72, 97.55], [2.43, 0.6, 96.95], [3.48, 0.35, 95.55], [4.53, 0.2, 94.1]];
""",'heway')
Y.cut("    function heAt(t, T) {","    const WHO_KEY = {","""    const heOn = (L, u) => { if (u <= L[0][0]) return [L[0][1], L[0][2]]; let i = 0; while (i < L.length - 2 && u > L[i + 1][0]) i++; const a = L[i], b = L[i + 1], k = c01((u - a[0]) / (b[0] - a[0])); return [lp(a[1], b[1], k), lp(a[2], b[2], k)]; };
    function heAt(t, T) { const H = himAt54 && himAt54(t, T); if (H) return H; if (!T || T.zv54o3 == null || T.ly54o2 == null) return RING.me; return t < T.zv54o3 + HEGOES[0][0] ? heOn(HECOMES, t - T.ly54o2) : heOn(HEGOES, t - T.zv54o3); }
""",'heAt')
Y.rep("const RINGGIVE = { lily: [0.72, 0.8, 0.17, -0.13], desmond: [0.95, 0.85, 0.12, 0.24] };","const RINGGIVE = { lily: [1.15, 0.85, 0.17, -0.13], desmond: [1.45, 0.9, 0.1, 0.24] };",'give')
Y.rep("      if (T.ly54o3 != null) I.ryan.push(","""      /* (he stands at their table: the joke is told to him as well, and she has counted for him to hear; and they see him go when he is called) */
      if (T.bn54o1 != null && T.rs54o1 != null) { I.benny.push({ a: T.bn54o1 + 1.8, b: T.bn54o1 + 3.4, to: 'me' }, { a: T.ly54o2 + 0.6, b: T.ly54o2 + 3.4, to: 'me' }); I.rose.push({ a: T.rs54o1 + 2.2, b: T.rs54o1 + 4.0, to: 'me' }, { a: T.ly54o2 + 0.35, b: T.ly54o2 + 3.0, to: 'me' }); }
      I.lily.push({ a: T.ly54o2 + 3.2, b: T.zv54o2 + 1.6, to: 'me' });
      if (T.ly54o3 != null) I.ryan.push(""",'table looks')
Y.rep("ravi: { s: benAt.s - 0.75, d: benAt.d - 1.2, w: 0.85 }, desmond: { s: benAt.s + 0.5, d: benAt.d - 1.65, w: 0.35 }, mala: { s: benAt.s - 1.65, d: benAt.d - 0.85, w: 0.5 }","ravi: { s: benAt.s - 0.75, d: benAt.d - 1.2, w: 0.85 }, desmond: { s: benAt.s - 2.6, d: benAt.d - 1.5, w: 0.6 }, mala: { s: benAt.s - 1.65, d: benAt.d - 0.85, w: 0.5 }",'around')
Y.done()
H=E('c_yhome.js')
H.rep("[T.ry54o1 + 0.35, 2.0, 218], [T.js54o2 + 3.1, 1.9, 268],","[T.ry54o1 + 0.35, 2.0, 232], [T.ly54o2 - 0.35, 1.7, 300], [T.ly54o2 + 2.1, 2.4, 20], [T.js54o1 - 0.1, 2.2, 318], [T.js54o2 + 0.35, 1.9, 232], [T.js54o2 + 3.3, 1.9, 290],",'lily turns')
H.rep("[T.zv54o3 + 1.15, 1.9, 250],","[T.zv54o3 + 1.6, 1.9, 250],",'lily after him')
H.done(); print('ok')
