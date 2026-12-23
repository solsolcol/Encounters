import re
B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/speed/parts/'
def rep(f, pairs):
    p=B+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
# ---- the lighter levels
a="""      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }
"""
b=a+r"""    /* ================================================================ LIGHTER LEVELS OF WHAT IS FAR OFF (R157, 23 Dec 2026: "You also need to make sure these additional props and
       objects are preloaded and do not cause sudden stutter, pauses or performance drops"). Priced (tools/probes/e5c5price.mjs), the opening's first seven seconds were three million
       triangles a frame: every car of the jam 30,000 at any distance, every motorbike 19,500, a cart 40,000, a palm 49,000, and all of it drawn a second time for the soft focus's depth,
       with two whole bodies of 294,000. assets/w55cuts.glb (tools/cutlists.mjs) holds lighter levels of these very models as LISTS over their own vertices, each with how far it strays
       from the whole model. They are laid behind each model's own index once, under the curtain, and one draw range picks the lightest whose straying is under CUT55.px of a pixel from
       where the lens stands: no switch can be seen by its measure, nothing is uploaded or made on screen, and the full level is the shipped file's own. The people and the cabin have
       lists for the DEPTH alone (cutDepth, the engine's hundred-and-eighth seam): the picture itself always draws every triangle of them */
    const CUT55 = { key: 'w55cuts', px: 0.6, dpx: 0.8, list: [], by: null, laid: false, busy: false, v: new THREE.Vector3(), s: new THREE.Vector2(), H: 844 };
    if (have(CUT55.key)) parseOnce(CUT55.key).then(({ scene: sc }) => { const by = new Map();
      sc.traverse(o => { const u = o.userData; if (!o.isMesh || !u || !u.k || !o.geometry.index) return; const id = u.k + '|' + u.m; let r = by.get(id); if (!r) by.set(id, r = { k: u.k, v: u.v, c: u.c, s: u.s, w: u.w || 0, d: !!u.d, lv: [] }); r.lv.push({ e: u.e, ix: o.geometry.index.array }); });
      CUT55.by = [...by.values()]; }).catch(e => { console.warn('w55cuts failed to load', e); if (ctx.loadFail) ctx.loadFail(CUT55.key, e); CUT55.laid = true; });
    else { waiting.add(CUT55.key); CUT55.laid = true; }
    /* (asked by the stage's ready until it says yes, once everything has landed: a mesh whose geometry is the shipped file's own, checked by its vertices, its index and the index's sum,
       draws from a geometry of its own over the same vertices, its index the file's with the lists behind it) */
    function cutLay() { if (CUT55.laid) return true; if (!CUT55.by || CUT55.busy) return false; CUT55.busy = true; const geo = new Map();
      Promise.all([...new Set(CUT55.by.map(r => r.k))].filter(k => parsedGlb.has(k)).map(k => parseOnce(k).then(({ scene: sc }) => sc.traverse(o => { const g = o.geometry; if (!o.isMesh || !g || !g.index || geo.has(g)) return;
        const I = g.index.array, r = CUT55.by.find(q => q.k === k && q.c === I.length && q.v === g.attributes.position.count); if (!r) return; let s = 0; for (let i = 0; i < I.length; i += 3) s = (s + I[i] + I[i + 1] * 3 + I[i + 2] * 7) >>> 0; if (s !== r.s) return;
        let n = I.length; const at = [{ s: 0, n, e: 0 }]; for (const l of r.lv.slice().sort((x, y) => x.e - y.e)) { at.push({ s: n, n: l.ix.length, e: l.e }); n += l.ix.length; }
        const J = new I.constructor(n); J.set(I); for (let i = 1, j = 1; j < at.length; j++) { const l = r.lv.find(q => q.e === at[j].e && q.ix.length === at[j].n); J.set(l.ix, at[j].s); }
        geo.set(g, { ix: new THREE.BufferAttribute(J, 1), at, r }); })))).then(() => { if (!alive) return;
        world.traverse(m => { const G = m.isMesh && !m.isInstancedMesh && geo.get(m.geometry); if (!G) return; const s = m.geometry, g = new THREE.BufferGeometry(); g.name = s.name; for (const k in s.attributes) g.setAttribute(k, s.attributes[k]);
          g.setIndex(G.ix); g.morphAttributes = s.morphAttributes; g.morphTargetsRelative = s.morphTargetsRelative; if (!s.boundingSphere) s.computeBoundingSphere(); g.boundingSphere = s.boundingSphere; g.boundingBox = s.boundingBox; g.setDrawRange(0, G.at[0].n); owned.push(g); m.geometry = g;
          CUT55.list.push({ m, g, at: G.at, w: G.r.w, d: G.r.d, i: 0, was: 0, k: G.r.k }); });
        CUT55.laid = true; }).catch(e => { console.warn('w55cuts could not be laid', e); CUT55.laid = true; });
      return false; }
    const cutTo = (q, i) => { if (i === q.i) return; q.i = i; q.g.setDrawRange(q.at[i].s, q.at[i].n); };
    /* (the pixels a metre is drawn at a metre off, by this lens; a skinned body is measured from its own middle line, for its bones carry it off its geometry's place) */
    function cutPick(q, K, px, E) { const M = q.m.matrixWorld; let sc, d; if (q.m.isSkinnedMesh) { sc = q.w || 1; let P = q.p; if (P === undefined) q.p = P = people.find(o => o.model && (o.lv[0] || []).includes(q.m)) || null; const g = P ? P.group.position : CUT55.v.setFromMatrixPosition(M); d = Math.max(0.2, Math.hypot(g.x - E.x, g.z - E.z) - 0.45); }
      else { sc = M.getMaxScaleOnAxis(); d = Math.max(0.15, CUT55.v.copy(q.g.boundingSphere.center).applyMatrix4(M).distanceTo(E) - q.g.boundingSphere.radius * sc); }
      let i = 0; const u = sc * K / d; while (i + 1 < q.at.length && q.at[i + 1].e * u <= px) i++; return i; }
    /* each drawing of the world, by its own lens (worldTick); the lists for the depth alone are left out of it */
    function cutTick(r, cam, E) { if (!CUT55.list.length) return; if (r) CUT55.H = r.getDrawingBufferSize(CUT55.s).y; const K = CUT55.H / (2 * Math.tan((cam.fov || 72) * Math.PI / 360)); for (const q of CUT55.list) if (!q.d && q.m.visible) cutTo(q, cutPick(q, K, CUT55.px, E)); }
    /* the soft focus's second drawing, at half the size, for how far off each point is and nothing else */
    function cutDepth(on) { if (!CUT55.list.length) return; if (!on) { for (const q of CUT55.list) cutTo(q, q.was); return; } const E = camera.getWorldPosition(_camW), K = CUT55.H / (4 * Math.tan(camera.fov * Math.PI / 360)); for (const q of CUT55.list) { q.was = q.i; if (q.m.visible) cutTo(q, cutPick(q, K, CUT55.dpx, E)); } }
    /* (a probe's read: each piece, its level now and its triangles) */
    function cutRead() { return CUT55.list.map(q => [q.k, q.i, q.at[q.i].n / 3, q.at.map(a => a.n / 3)]); }
"""
s=open(B+'b_world.js',encoding='utf-8').read(); assert s.count(a)==1
rep('b_world.js',[(a,b),
# ---- traffic: a two-level file's level measured where it is NOW, not where it landed
("stand(R.key, 0, 0, 0, R.turn || 0, { parent: g, done:","stand(R.key, 0, 0, 0, R.turn || 0, { parent: g, moves: true, done:"),
# ---- the lobby's inside, a group of its own
("    const gLs = new THREE.Group(); gLs.name = 'the street itself (also drawn below the rooms)'; gL.add(gLs);\n",
"    const gLs = new THREE.Group(); gLs.name = 'the street itself (also drawn below the rooms)'; gL.add(gLs);\n"
"    /* (R157, 23 Dec 2026) THE LOBBY'S INSIDE in a group of its own: from out on the street, past the end of the hotel's neighbours, no line of sight reaches its glass (lobbySeen), yet its palms, sofas,\n"
"       desk, breakfast tables and lamps were drawn there, twice a frame, a hundred and forty metres off behind two rows of houses */\n"
"    const gLin = new THREE.Group(); gLin.name = \"the lobby's inside\"; gL.add(gLin);\n"
"    const lobbySeen = (p) => { const x = Math.abs(p.x - LOB.x); return x <= STX.hw || p.y > 10 || p.z + (ST.porch - p.z) * (x - STX.hw) / (x + 6.0) > SHOPH.near - 0.15; };\n"),
("      if (at === 'L') { if (!MIR.busy) wetTick(_camW); trafficFacing(_camW); }\n",
"      if (at === 'L') { const sn = lobbySeen(_camW); if (gLin.visible !== sn) gLin.visible = sn; if (!MIR.busy) wetTick(_camW); trafficFacing(_camW); }\n      cutTick(r, cam, _camW);                                              // (R157: each thing's level, for this drawing's own lens)\n"),
("    function worldTick(cam) {\n","    function worldTick(cam, r) {\n"),
("try { cityPx(r, rt); worldTick(cam); }","try { cityPx(r, rt); worldTick(cam, r); }")])
# gL -> gLin inside the lobby's own code
p=B+'b_world.js'; L=open(p,encoding='utf-8').read().split('\n')
i0=[i for i,l in enumerate(L) if 'THE LOBBY (its own pocket, LOB)' in l]; assert len(i0)==1; i0=i0[0]
i1=[i for i,l in enumerate(L) if "place('bkPhone', 'e4phone'" in l]; assert len(i1)==1; i1=i1[0]
n=0
for i in range(i0,i1+1):
    if 'FLOORS.L = {' in L[i]: continue
    l2=re.sub(r'\bgL\b','gLin',L[i]); n+= (l2!=L[i]); L[i]=l2
open(p,'w',encoding='utf-8').write('\n'.join(L)); print('lobby lines moved',n)
# ---- ready and the depth pass
rep('d_play.js',[("ready: () => { const r = worldReady(); if (r && FILMSAPI && FILMSAPI.lampWarm) FILMSAPI.lampWarm(); return r; },","ready: () => { const r = worldReady() && cutLay(); if (r && FILMSAPI && FILMSAPI.lampWarm) FILMSAPI.lampWarm(); return r; },   // (R157: and the lighter levels laid, before anything is warmed)")])
s=open(B+'d_play.js',encoding='utf-8').read(); i=s.index("      depthLod: DEPTHLOD55 && ((on) => {"); print(s[i-900:i+900])
