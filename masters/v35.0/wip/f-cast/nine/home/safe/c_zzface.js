    /* ================================================================ THE NINE'S FACES (masters/v32.0/parts/c_zzface.js; v35.0, 24 Dec 2026, R238: the older chapters to the finale's level, "facial animations,
       expressions, lip sync"). Each of the nine has the finale's head of 73 movements, real teeth and a tongue, and at rest is exactly the person who was here before (R200: not a point of anybody's paint changed; the
       heads: masters/v32.0/people/heads.sh). What is said here is only the chapter's own: who is who, whom each one's eyes go to, and WHOSE FACE MOVES AT THIS MOMENT: at most four, the one who speaks and the
       nearest in the picture, each within 7 m through the lens; everyone else is drawn by the body they had. All the rest is the engine's (src/faces/cast.mjs): blinks, lids, eyes that go to a thing and hold it, lips.
       THEIR LINES' OWN FILE (assets/faces-e5c4.json, key `p54faces`, made by `sh masters/v34.0/faces/chapter.sh e5c4`) is asked for once it stands in the head's list: until then they blink and look and
       their lips rest, as today */
    const FACE54 = ctx.faces && ctx.faces.cast ? ctx.faces : null;
    let FB54 = FACE54 ? FACE54.book({}) : null;
    if (FACE54 && DATA.assets.includes('p54faces')) FACE54.load('p54faces').then(b => { FB54 = b; }, () => {});
    /* THE QUIET FACE (R184 to R187): eyes open, what comes is small, comes slowly and stays; each one a pace of their own, so no two blink together. Whose model smiles at rest (Jason, Benny, Rose, Mei Ling) goes on
       smiling: it is theirs. `frown`: how much of a turned-down mouth is theirs to show; where the corners stand low at rest already, about half (Desk A, episode 5 chapter 5) */
    const quiet54 = (seed, lead, o) => FACE54.person({ seed, lead, uneven: 0.05, shows: 0.55, hold: 0.35, blood: 0.6, smile: 0.6, frown: 1, ease: 0.42, lids: 0.08, bed: 0.25, blink: 4.6, apart: 1.9, twice: 0, head: 0.5, alive: 0, ...o });
    const SELF54 = FACE54 ? { ryan: quiet54(21, 'left', { shows: 0.6, blink: 4.2 }), lily: quiet54(22, 'right', { frown: 0.6, blink: 5.2 }), rose: quiet54(23, 'right', { blink: 5.0 }), benny: quiet54(24, 'left', { blink: 5.4 }), jason: quiet54(25, 'right', { shows: 0.7, blink: 4.0 }),
      meiling: quiet54(26, 'left', { blink: 4.4 }), desmond: quiet54(27, 'left', { frown: 0.6, blink: 4.8 }), mala: quiet54(28, 'right', { blink: 4.7 }), ravi: quiet54(29, 'left', { shows: 0.4, blink: 5.3 }) } : null;
    /* what a scene is to them between the lines (names of the lines' own file; nothing of it before that file is here) */
    const MOOD54 = (() => { const all = (m, o = {}) => Object.assign(Object.fromEntries(NINE.map(n => [n, m])), o);
      return { open: all(['calm', 0.4], { ryan: ['uneasy', 0.4] }), fence: all(['uneasy', 0.4], { jason: ['calm', 0.4] }), turn: all(['uneasy', 0.6], { ryan: ['pensive', 1] }), A: all(['concerned', 0.5]), B: all(['concerned', 0.5]), C: all(['concerned', 0.5]), D: all(['concerned', 0.5]), play: all(['uneasy', 0.4]) }; })();
    const CODE54 = { ryan: 'ry', jason: 'js', lily: 'ly', desmond: 'ds', benny: 'bn', rose: 'rs', meiling: 'ml' }, NAME54 = Object.fromEntries(Object.entries(CODE54).map(([n, c]) => [c, n]));
    let film54 = null, said54 = null, face54T = 0, four54 = [];             // the film's moment now ({ name, T, t, n }); the last line said in play; play's clock for the faces; whose faces move
    const _f54 = new THREE.Vector3(), lens54 = () => { const E = camera.matrixWorld.elements; return [E[12], E[13], E[14]]; };
    const headPt54 = (P) => { if (!P || !P.ready || P.hidden || !P.head) return null; P.head.getWorldPosition(_f54); return [_f54.x, _f54.y + 0.06, _f54.z]; };
    /* the line being said at this moment, in a film by its clock and in play by the faces' */
    function saying54() {
      if (F1.film && film54) { let b = null; const T = film54.T, t = film54.t; for (const k in T) { const L = LINES[k]; if (!L || !Number.isFinite(T[k]) || t < T[k] - 0.1 || t > T[k] + (SECS[k] || 2.5) + 0.5) continue; if (!b || T[k] > T[b]) b = k; } return b; }
      return said54 && face54T < said54.t + (SECS[said54.key] || 2.5) + 0.6 ? said54.key : null; }
    /* WHOM THEIR EYES GO TO: whoever is speaking (a line of the Brother's: his eyes, the lens); the one who speaks looks at whom the line is said to, where the ring has it written (RING_TO), else at him. When
       nobody speaks the eyes rest where the head looks */
    function eyes54(n) { const k = saying54(); if (!k || !LINES[k]) return null; const w = NAME54[LINES[k][0]] || null;
      if (w === n) { const to = F1.film === 'open' ? RING_TO[k] : null; return (to && to !== 'me' && headPt54(cast[to])) || lens54(); }
      return (w && headPt54(cast[w])) || lens54(); }
    const ahead54 = (P) => { const g = P.group.position, a = P.group.rotation.y; return [g.x + Math.sin(a) * 7, 1.4, g.z + Math.cos(a) * 7]; };
    const FACES54 = Object.fromEntries(NINE.map(n => [n, { P: () => cast[n], self: SELF54 && SELF54[n], re: CODE54[n] ? new RegExp('^' + CODE54[n] + '54') : /^$/, mute: null, play: false }]));
    /* (the light in a mouth comes in at the lips: under the hawker centre's tubes an open one showed its back teeth and its cheeks as grey curtains. How many millimetres one unit of a head's file is: read off the body as it stands) */
    const _m54 = new THREE.Matrix4(), mouthMm54 = (P, o) => { const S = o.skeleton, i = S ? S.bones.findIndex(b => b === P.head || b.name === 'Head') : -1; if (i < 0) throw new Error('e5c4: a mouth without its head bone'); S.bones[i].updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixScale(_m54.multiplyMatrices(S.bones[i].matrixWorld, S.boneInverses[i])).x * 1000; };
    /* (what falls on a face here: the engine's moon and its fill, and the sky's own light from everywhere, as the shader names them; four thirds of each, or an open mouth under the hawker centre's tubes is a black hole beside a bright face) */
    const LAMPS54M = [['(vec4(directionalLights[0].direction, 0.0) * viewMatrix).xyz', 'directionalLights[0].color * 1.3'], ['(vec4(directionalLights[1].direction, 0.0) * viewMatrix).xyz', 'directionalLights[1].color * 1.3'], ['normalize(vMoF)', 'hemisphereLights[0].skyColor * 1.3']];
    const FC54 = FACE54 && FACE54.cast(THREE, { camera, lookSave: (P) => lookSave(P), book: () => FB54, clock: () => face54T, moods: MOOD54, who: FACES54, gaze: () => 0.85, mouth: { mm: mouthMm54, lights: LAMPS54M, matte: true },
      film: () => ({ on: !!F1.film, seg: F1.shot, looks: null, starts: [], eyesOn: Object.fromEntries(NINE.map(n => [n, () => eyes54(n) || ahead54(cast[n])])) }) });
    /* a landed head's materials take the lids', the lashes' and the mouth's laws once, over the night's own light (nightOwn clones a material: always first) */
    function faceLand(P) { if (!FC54 || !P || !P.ready || !P.lv || !P.lv[0] || P.lv[0].joined) return; nightOwn(P);
      /* (the skin's inside is dark: at the corners of a wide mouth one looks past the walls behind the lips at the inner side of a cheek, and it was lit like the outside, a pale chip in the dark) */
      for (const o of P.lv[0]) for (const m of [].concat(o.material)) if (m && m.name === 'face' && !m.userData.in54) { m.userData.in54 = true; const prev = m.onBeforeCompile, pk = m.customProgramCacheKey; m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); const at = '#include <opaque_fragment>'; if (sh.fragmentShader.includes(at)) sh.fragmentShader = sh.fragmentShader.replace(at, 'if (!gl_FrontFacing) outgoingLight = vec3(0.022, 0.006, 0.005);\n' + at); }; m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':in54'; }; m.needsUpdate = true; }
      FC54.join(P, (t) => madeTex.push(t)); }
    /* WHOSE FACE MOVES NOW: of those in the picture and within 7 m through the lens (6.5 to come in, so nobody flickers at the edge), the speaker first and then the nearest, four at the most: what a phone draws of a
       moving face is a body of 300,000 triangles. Of the rest, one within the old 2.2 m is drawn by the near body, and everybody else exactly as before */
    const FOUR54 = 4, FAR54 = 7;
    function faceFour() {
      if (!FC54) return; camera.updateMatrixWorld(true); const E = camera.matrixWorld.elements, h = Math.tan((camera.fov || 72) * Math.PI / 360), lk = h / LENS0, k = saying54(), sp = k && LINES[k] ? NAME54[LINES[k][0]] : null, L = [];
      for (const n of NINE) { const P = cast[n]; if (!P || !P.ready || P.hidden || !P.group.visible || !P.lv[0]) continue; const g = P.group.position, x = g.x - E[12], y = g.y + 1.5 - E[13], z = g.z - E[14], z1 = -(x * E[8] + y * E[9] + z * E[10]), x1 = Math.abs(x * E[0] + y * E[1] + z * E[2]), d = lk * Math.hypot(x, y, z), was = four54.includes(n);
        if (d > FAR54 * (was ? 1 : 0.93) || z1 < -0.3 || x1 > z1 * h * (camera.aspect || 1) * 1.25 + 0.7) continue; L.push([(n === sp ? 0.2 : 1) * (was ? 0.85 : 1) * d, n]); }
      L.sort((a, b) => a[0] - b[0]); four54 = L.slice(0, FOUR54).map(q => q[1]);
      for (const n of NINE) { const P = cast[n]; if (!P || !P.ready) continue; const on = four54.includes(n), g = P.group.position; P.force = on ? 0 : P.lv[0] && lk * Math.hypot(g.x - E[12], g.y + 1.0 - E[13], g.z - E[14]) < 2.4 ? 1 : null; P.faceNear = on; const d = lk * Math.hypot(g.x - E[12], g.y + 1.5 - E[13], g.z - E[14]); mid54[n] = on && d > (mid54[n] ? 2.3 : 2.5); }
    }
    /* PAST ARM'S LENGTH ONLY THE FACE IS THE HEAVY ONE. Two thirds of a moving head's file is the full body's clothes, 254,000 triangles of them, and four of those at once were four times what the opening draws today, on faces a hundred pixels high. So from 2.5 m on (2.3 going back) the moving face, its mouth and its
       lashes stand on the lighter body, which has a hole where the face is (which of its triangles: `under`, worked out once and carried in the head's own file by tools/face/under.mjs); nearer, all of it is the full body, as before */
    const mid54 = {};
    function holeLand(P) {
      if (P.hole54 || !P.lv[0] || !P.lv[1] || !P.lv[0].joined) return; const b = P.lv[1][0], f = P.lv[0].find(o => o.userData && o.userData.under), U = f && f.userData.under, G = b && b.geometry; P.hole54 = { m: null }; if (!U || P.lv[1].length !== 1 || !G.index || G.index.count !== U[0] * 3) return;
      const a = G.index.array, keep = new a.constructor(a.length); let t = 0, n = 0; for (let i = 1; i < U.length; i++) { if (i & 1) { keep.set(a.subarray(t * 3, (t + U[i]) * 3), n); n += U[i] * 3; } t += U[i]; }
      const g = new THREE.BufferGeometry(); for (const k in G.attributes) g.setAttribute(k, G.attributes[k]); g.setIndex(new THREE.BufferAttribute(keep.slice(0, n), 1)); g.boundingBox = G.boundingBox; g.boundingSphere = G.boundingSphere;
      const m = new THREE.SkinnedMesh(g, b.material); m.name = 'hole'; m.userData.nt54 = 1; m.bind(b.skeleton, b.bindMatrix); m.matrixAutoUpdate = b.matrixAutoUpdate; m.position.copy(b.position); m.quaternion.copy(b.quaternion); m.scale.copy(b.scale); m.matrix.copy(b.matrix); m.boundingSphere = b.boundingSphere; m.frustumCulled = b.frustumCulled; m.castShadow = b.castShadow; m.receiveShadow = b.receiveShadow; m.visible = false; b.parent.add(m);
      const own = (o) => /^(face|mouth|lid)$/.test(([].concat(o.material)[0] || {}).name || ''); P.hole54 = { m, body: P.lv[0].filter(o => !own(o)), face: P.lv[0].filter(own).map(o => o.material) }; }
    function faceMid() { if (FC54) for (const n of NINE) { const P = cast[n]; if (!P || !P.ready) continue; holeLand(P); const H = P.hole54; if (!H || !H.m) continue; const top = P.lvShown === 0, far = top && !!mid54[n]; H.m.visible = far; for (const o of H.body) o.visible = top && !far; for (const q of H.face) { q.polygonOffset = far; q.polygonOffsetFactor = far ? -1 : 0; q.polygonOffsetUnits = far ? -250 : 0; } } }      // (the lighter skin goes on a little way under the face's rim: the face lies before it there)
    /* (worldFrame, c_cast.js: `faceBefore` ahead of anything that poses a body, `facePlay54` once they are posed) */
    function faceBefore() { if (FC54) for (const n of NINE) if (cast[n] && cast[n].trunk) FC54.bodyBack(cast[n]); }
    function facePlay54(wdt, st) {
      if (!FC54) return; FC54.clock(wdt);
      if (st === 'cine') { if (!film54 || film54.n++ > 3) for (const n of NINE) if (cast[n]) cast[n].force = null; return; }      // (a film of the fight's, which nobody's lines are in: everybody as before)
      film54 = null; face54T += Math.max(0, Math.min(0.5, wdt || 0));
      for (const n of NINE) { const P = cast[n]; FACES54[n].play = four54.includes(n); if (!P || !P.ready) continue; P.gz54 = P.gaze; if (!P.gaze) P.gaze = { target: (four54.includes(n) && eyes54(n)) || ahead54(P) }; }
      FC54.play(wdt); for (const n of NINE) if (cast[n] && cast[n].ready) cast[n].gaze = cast[n].gz54; }
    function faceSay54(name) { if (!FC54) return; said54 = { key: name, t: face54T }; FC54.say(name); }
    /* every film of the chapter: what the last picture's line laid on a body off again, the film's own frame, whose faces move, and their faces last of all */
    if (FC54) { const put = (X, name, T) => { if (!X || !X.frame) return X; const f0 = X.frame; X.frame = function (t) { faceBefore(); film54 = { name, T, t, n: 0 }; const r = f0.call(this, t); faceFour(); for (const n of NINE) faceLand(cast[n]); peopleLevels(); faceMid(); return r; }; return X; };
      const lay = (fn, nm) => (...a) => put(fn(...a), nm === 'end' ? a[0] : nm, a.find(q => q && typeof q === 'object' && !Array.isArray(q) && !(q instanceof Set)) || {});
      for (const n of ['open', 'fence', 'turn']) FILMSAPI.films[n] = lay(FILMSAPI.films[n], n);
      FILMSAPI.end = lay(FILMSAPI.end, 'end'); FC54.wrap(FILMSAPI.films, ['open', 'fence', 'turn'], FILMSAPI); }
