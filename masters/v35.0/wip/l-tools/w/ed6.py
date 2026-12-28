import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("if (GAME) await ctx.addInitScript(playFn()); if (BARE1) await p.addInitScript(\"",
  "if (GAME) await ctx.addInitScript(playFn()); if (BARE1 && PHONE) await p.addInitScript(HELD); if (BARE1) await p.addInitScript(\""),
 ("let BARE1 = null, NEXTB = 16;", "/* (the lean browser has one window, a desktop's: held upright it answers as the phone Chrome is told to be, 390 by 844 and a finger) */\nconst HELD = \"(() => { const as = (o, k, v) => Object.defineProperty(o, k, { configurable: true, get: () => v }); as(window, 'innerWidth', 390); as(window, 'innerHeight', 844); as(window, 'outerWidth', 390); as(window, 'outerHeight', 844); as(navigator, 'maxTouchPoints', 5); if (!('ontouchstart' in window)) window.ontouchstart = null; const m = window.matchMedia; window.matchMedia = (q) => { const r = m ? m.call(window, q) : null, s = String(q).replace(/\\\\s+/g, ''); if (!/pointer|hover|orientation/.test(s)) return r; const yes = s.split(',').some(p => !/pointer:fine|hover:hover|orientation:landscape/.test(p)); return { matches: yes, media: String(q), onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false }; }; })();\";\nlet BARE1 = null, NEXTB = 16;"),
])
edit('tools/filmcheck/page.js',[

 ("  if (C.crowd) for (let k = 0; k < R.length; k += 3) { const L = Object.entries(R[k].P);", "  if (C.crowd) for (let k = 0; k < R.length; k += 3) { const L = Object.entries(R[k].P).filter(q => !SPIRIT(q[0]));"),
 ("  for (const w of who) { for (let k = 1; k < R.length; k++) { const a = R[k - 1].P[w], b = R[k].P[w]; if (!a || !b || R[k].cut || R[k].cab) continue;", "  /* (`spirit`: who is no living body, by their names here: they come over the ground without a step, through a wall and through one another; how they jump, tremble and turn is read as anybody's) */\n  for (const w of who) { for (let k = 1; k < R.length; k++) { const a = R[k - 1].P[w], b = R[k].P[w]; if (!a || !b || R[k].cut || R[k].cab) continue;"),
 ("    for (let k = FPS; k < R.length; k += Math.round(FPS / 5)) { const a = R[k - FPS].P[w], c = R[k].P[w]; if (!a || !c || R[k].cab || R[k - FPS].cab) continue;", "    if (!SPIRIT(w)) for (let k = FPS; k < R.length; k += Math.round(FPS / 5)) { const a = R[k - FPS].P[w], c = R[k].P[w]; if (!a || !c || R[k].cab || R[k - FPS].cab) continue;"),
 ("    for (const w of who) { if (!PACE[w] && !PACE.all) continue;", "    for (const w of who) { if ((!PACE[w] && !PACE.all) || SPIRIT(w)) continue;"),
 ("&& nigh(P) && !SEATED.test(P.cur || '', P));", "&& nigh(P) && !SPIRIT(NAMED(P)) && !SEATED.test(P.cur || '', P));"),
 ("  function stoopAt(t, r, p) { for (const w in LEGS) { const o = r.P[w],", "  function stoopAt(t, r, p) { for (const w in LEGS) { if (SPIRIT(w)) continue; const o = r.P[w],"),
 ("  const PARTS = ['head',", "  const SPIRIT = C.spirit ? (w) => C.spirit.test(w) : () => false;\n  const PARTS = ['head',"),
])
edit('tools/filmcheck/play.js',[
 ("    table(Q) {", """    /* of a chapter's walls, those with something drawn in them: the others only keep the player out of a place (a kerb he may not step off, the edge of the ground), and nobody can be seen to stand in one */
    real(list) { const TH = K.THREE, own = new Set(list), M = [], bb = new TH.Box3(), t = new TH.Triangle(), a = new TH.Matrix4(); K.scene.updateMatrixWorld(true); K.scene.traverse(m => { if (!m.isMesh || m.isSkinnedMesh || own.has(m) || !m.geometry || !m.geometry.attributes.position) return; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const n = m.isInstancedMesh ? m.count : 1; for (let i = 0; i < n; i++) { if (m.isInstancedMesh) { m.getMatrixAt(i, a); a.premultiply(m.matrixWorld); } else a.copy(m.matrixWorld); M.push([m, a.clone(), g.boundingBox.clone().applyMatrix4(a)]); } });
      return list.filter(s => { bb.setFromObject(s); bb.expandByScalar(-0.02); if (bb.isEmpty()) bb.setFromObject(s); for (const [m, w, b] of M) { if (!b.intersectsBox(bb)) continue; const p = m.geometry.attributes.position, x = m.geometry.index, N = x ? x.count : p.count, st = 3 * Math.max(1, Math.floor(N / 3 / 40000)); for (let i = 0; i + 2 < N; i += st) { t.a.fromBufferAttribute(p, x ? x.getX(i) : i).applyMatrix4(w); t.b.fromBufferAttribute(p, x ? x.getX(i + 1) : i + 1).applyMatrix4(w); t.c.fromBufferAttribute(p, x ? x.getX(i + 2) : i + 2).applyMatrix4(w); if (bb.intersectsTriangle(t)) return true; } } return false; }); },
    table(Q) {"""),
])
edit('tools/filmcheck/films/e4c5.js',[
 ("    solids: () => solids,\n", "    solids: () => window.__play.real(solids),\n"),
 ("    pace: () => ({ all: 1.7 }),\n", "    spirit: /^p5prai/,      // (the nine)\n    pace: () => ({ all: 1.7 }),\n"),
])
