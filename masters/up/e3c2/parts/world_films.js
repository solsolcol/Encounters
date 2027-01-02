    /* ============================================================ THE FILM SETS
       Five pockets far outside the hall (the far plane is 160 m: distance
       does the hiding, v8.9). Fog-free, painted light (the v4.9 recipe). */
    const film = buildFilm(ctx, world, { tex, parseOnce, thai, box, cyl, alive: () => alive, owned, mkSitter, whiteOf, matFloor, matMat, matCream, matFlame, matGold, matDark, matWood, makeSignTex, KIND, HALL, kit, scene });
    /* v18.4: the film's clock is the INTRO's (scene B is 44.7 s long: a
       film-clock prop must not wake under an ending). v19.5: what it runs is
       the flat's two lights — on only while the film plays, dark otherwise
       (darkLights drops them 20 frames later; the curtain warmed them as one
       group) */
    function filmTick(t) {
      if (getState() === 'cine' && !booted) film.tick(t);
      else film.lightsOff();
      /* v19.5: Chad's two nagas on the flight (238k triangles) are drawn on a
         phone only where the lens is outside — the film and ending B; from the
         nave in play they are a sliver through the door */
      const ext = !LOW || getState() === 'cine';
      for (const n of nagas) if (n.visible !== ext) n.visible = ext;
    }
    /* v19.5: the hall EMPTIED for the film's fourth shot — him alone on his
       mat (Chad: "no need to place other people in that scene") */
    function solo(on) { for (const r of crowd) r.group.visible = !on; for (const r of monks) r.group.visible = !on; }

    const readyAt = performance.now();
    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => (crowd.every(r => r.ready) && monks.every(r => r.ready)) || performance.now() - readyAt > 15000,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      stepSound: () => (inHall(yaw.position.x, yaw.position.z) ? 'barestep' : null),
      // the chapter's own, for the film and the scenes
      HALL, DOOR, PLACE, NEIGH, YAI, KID, FRONT, PED, ALT, MONKS, SHELF, LEAF, CANDLES, ROWZ, ROWX,
      neighbour: () => neighbour, yai: () => yai, kid: () => kid, frontMan: () => frontMan, crowd, monks,
      /* v19.2: a scene's shadow — `t` is the scene's clock, carried on from
         play's (figT0) so the arms do not jump at the handover; `op` its
         opacity; redrawn only when the level moves or, with arms up, every
         0.07 s as play does (C and D re-uploaded it every frame to their end) */
      shadow, glimpse, drawShadow: (k, t, op) => {
        if (op != null) shadow.material.opacity = op;
        if (Math.abs(k - shAt.k) < 0.01 && (k < 0.02 || Math.abs(t - shAt.t) < 0.07)) return;
        shAt.k = k; shAt.t = t;
        drawFigure(shadowCv.getContext('2d'), k, figT0 + t, false); shadowTex.needsUpdate = true;
      },
      lookAll: (k) => { for (const r of crowd) r.lookTo = k; for (const r of monks) r.lookTo = k; },
      seatStats,   // v19.7: how well the solved seating keeps doubles apart (the v5.29 shape)
      palms: () => [...palmCache].map(([k, v]) => ({ k, verts: v ? v.n : 0, curlAgrees: v ? v.curlAgrees : null })),   // v20.0: each praying rig's measured palm
      leaves, film, solo, myBook, myStand,
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine,
      info: () => ({ phase, seated, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard],
                     until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null,
                     fight: fight ? { k: +(fight.k || 0).toFixed(2), slips: fight.slips } : null, held: heldWas,
                     crowd: crowd.length, crowdReady: crowd.filter(r => r.ready).length, monks: monks.length,
                     beds: DATA.ambience.beds.map(b => [b[0], +b[1].toFixed(3)]) }),
      hotspots,
      updateNotes: (dt, t) => { updateNotes(dt, t); filmTick(t); },
      updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

  /* ============================================================ THE FILM SETS
     Four pockets 300 m out (the far plane is 160 m: none sees another or the
     hall, v8.9), every material unlit and fog-free (the v4.9 recipe — a
     memory has its own light painted in), and the hall's own front for the
     last shot. Nothing here casts a shadow. */
  function buildFilm(ctx, world, h) {
    const { THREE, cnv, LOW } = ctx;
    const root = new THREE.Group(); world.add(root);
    const basic = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o });
    const fbox = (w, hh, d, x, y, z, m, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), m); b.position.set(x, y, z); p.add(b); return b; };
    const P = { yant: { x: 300, z: 0 }, biz: { x: 0, z: 300 }, flat: { x: -300, z: 0 } };
    const pock = (o) => { const g = new THREE.Group(); g.position.set(o.x, 0, o.z); root.add(g); return g; };

    /* 1 · THE SECOND YANT, AT MACRO (v19.5 — Chad: "a super close-up
       zoomed-in scene where the skin just covers the entire screen ... the
       focus of the entire shot is on the needle, on to the yant character by
       character. Everytime the needle hits the skin, the character completes
       more and more, instead of having so many dots"). No body at all: 0.6 m
       of skin at a macro lens (16° → 13.5° at 0.16 m, a 45 → 34 mm frame), so
       no aspect ever reaches an edge; the finished columns of Hah Taew to the
       left; and the live column being written — three letters, six pokes
       each on YANT_TAPS, every poke drawing the next piece of the stroke INTO
       its letter's canvas, the needle's point riding the end of the ink. All
       of it a pure function of the film clock (yantAt), so a seek, a skip and
       a replay draw the same frame. Unlit paint, like every pocket. */
    const Y = pock(P.yant);
    const M = MACRO;
    const skinT = h.tex(makeMacroSkin(THREE, cnv)); skinT.repeat.set(15, 15);
    const skin = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), basic({ map: skinT }));
    skin.position.set(0, M.y, 0); Y.add(skin);
    // the dark round the lit patch, and the lamp's warmth upper-left
    { const vg = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), basic({ map: h.tex(makeMacroVignette(THREE, cnv)), transparent: true, depthWrite: false }));
      vg.position.set(0, M.y - M.step, 0.0009); vg.renderOrder = 4; Y.add(vg);
      const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.12), basic({ map: h.tex(makeGlow(THREE, cnv, '255,190,110')), transparent: true, opacity: 0.30, depthWrite: false, blending: THREE.AdditiveBlending }));
      lw.position.set(-0.03, M.y + 0.025, 0.001); lw.renderOrder = 4; Y.add(lw); }
    /* the finished letters: one atlas of six complete glyphs in the same ink,
       laid as quads in ONE mesh — the four columns done to the left, and the
       live column's own rows above the letter going in now (below it, bare
       skin: the work is in progress) */
    const AC = LOW ? 384 : 512;
    const [ac, ax] = cnv(AC * 3); ac.height = AC * 2;
    YANT_DONE.forEach((g, i) => {
      ax.setTransform(AC / 12, 0, 0, AC / 12, (i % 3) * AC + AC / 12, Math.floor(i / 3) * AC + AC / 12);
      inkLetter(ax, khomStrokes(g), Infinity, false);
    });
    const atlas = h.tex(done(THREE, ac, false));
    { const pos = [], uv = [], idx = [], s2 = 0.6 * M.size;
      const addQ = (cx, cy, rot, cell) => {
        const c = Math.cos(rot), sn = Math.sin(rot), u0 = (cell % 3) / 3, v1 = 1 - Math.floor(cell / 3) / 2, b = pos.length / 3;
        for (const [qx, qy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const lx = qx * s2, ly = qy * s2;
          pos.push(cx + lx * c - ly * sn, cy + lx * sn + ly * c, 0.0003);
          uv.push(u0 + (qx + 1) / 6, v1 - 0.5 + (qy + 1) / 4);
        }
        idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
      };
      let n = 0;
      for (let r = 1; r <= 3; r++) addQ(0, M.y + r * M.step, -0.07 * wob(n), (n++) % 6);
      for (let col = 1; col <= 4; col++) for (let r = 3; r >= -4; r--) addQ(-col * M.gap, M.y + r * M.step, -0.07 * wob(n), (n++ * 5 + col) % 6);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      const doneM = new THREE.Mesh(g, basic({ map: atlas, transparent: true, depthWrite: false }));
      doneM.renderOrder = 1; Y.add(doneM); }
    /* the live letters: a canvas each, redrawn only when the ink's length
       changes (a quarter-poke at a time — ten uploads a second at most, one
       letter's 512² with no mipmaps) */
    const LS = LOW ? 384 : 512, pcs = [], live = [];
    M.glyphs.forEach((g, i) => {
      const [c, x] = cnv(LS);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; h.tex(t);
      const strokes = khomStrokes(g), total = strokes.reduce((a, s) => a + s.len, 0);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(1.2 * M.size, 1.2 * M.size), basic({ map: t, transparent: true, depthWrite: false }));
      const rot = -0.07 * wob(100 + i);
      q.position.set(0, M.y - i * M.step, 0.0004); q.rotation.z = rot; q.renderOrder = 2; Y.add(q);
      const Lt = { c, x, t, strokes, total, rot, cx: 0, cy: M.y - i * M.step, drawn: -1, pieces: [] };
      // six pokes, shared across the strokes by length; a piece never crosses a pen-up
      const raw = strokes.map(s => M.per * s.len / total), cnt = raw.map(r => Math.max(1, Math.floor(r)));
      while (cnt.reduce((a, b) => a + b, 0) < M.per) { let k = 0; raw.forEach((r, j) => { if (r - cnt[j] > raw[k] - cnt[k]) k = j; }); cnt[k]++; }
      while (cnt.reduce((a, b) => a + b, 0) > M.per) { let k = -1; cnt.forEach((cc, j) => { if (cc > 1 && (k < 0 || raw[j] - cc < raw[k] - cnt[k])) k = j; }); cnt[k]--; }
      let off = 0;
      strokes.forEach((s, j) => { for (let p = 0; p < cnt[j]; p++) Lt.pieces.push({ Lt, a: off + s.len * p / cnt[j], b: off + s.len * (p + 1) / cnt[j] }); off += s.len; });
      Lt.pieces.forEach((pc, p) => { pc.tp = YANT_TAPS[i * M.per + p]; pcs.push(pc); });
      live.push(Lt);
    });
    const drawLive = (Lt, want) => {
      const x = Lt.x;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, LS, LS);
      x.setTransform(LS / 12, 0, 0, LS / 12, LS / 12, LS / 12);
      if (want > 0) inkLetter(x, Lt.strokes, want, true);
      Lt.drawn = want; Lt.t.needsUpdate = true;
    };
    // a length along the letter → a point on the skin, in the pocket's frame
    const _pa = new THREE.Vector3(), _pb = new THREE.Vector3(), _pp = new THREE.Vector3();
    const worldAt = (Lt, L, out) => {
      const [u, v] = khomPointAt(Lt.strokes, L), k = M.size / 10, lx = (u - 5) * k, ly = -(v - 5) * k;
      const c = Math.cos(Lt.rot), sn = Math.sin(Lt.rot);
      return out.set(Lt.cx + lx * c - ly * sn, Lt.cy + lx * sn + ly * c, 0.0004);
    };
    /* the rod (khem sak): a thin steel needle, its origin AT THE POINT and the
       shaft running back from it, up and to the right toward the lens (the
       near plane is 8 cm: at this tilt the shaft leaves the frame first) */
    const steel = new THREE.MeshStandardMaterial({ color: 0xc9ccd1, metalness: 0.9, roughness: 0.28, fog: false,
                                                   envMap: (h.scene && h.scene.environment) || null, envMapIntensity: 1.1, emissive: 0x2a2622, emissiveIntensity: 0.6 });
    const rod = new THREE.Group(); Y.add(rod);
    { const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.002, 0.6, 16), steel);
      shaft.rotation.x = Math.PI / 2; shaft.position.z = -0.035 - 0.3; rod.add(shaft);
      const needle = new THREE.Mesh(new THREE.ConeGeometry(0.0018, 0.035, 16), steel);
      needle.rotation.x = Math.PI / 2; needle.position.z = -0.0175; rod.add(needle); }        // apex on +z: the point is at the origin
    const away = new THREE.Vector3(0.30, 0.62, 0.72).normalize();
    rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), away.clone().negate());       // its +z (the point) INTO the skin
    // where the point presses: a small dimple, and the shaft's shadow on the skin meeting the tip at contact
    const dimple = new THREE.Mesh(new THREE.PlaneGeometry(0.0028, 0.0028), basic({ map: h.tex(makeMacroDot(THREE, cnv)), transparent: true, opacity: 0, depthWrite: false }));
    dimple.renderOrder = 3; Y.add(dimple);
    const shTex = h.tex(makeRodShadow(THREE, cnv));
    const rodSh = new THREE.Mesh(new THREE.PlaneGeometry(0.0026, 0.07), basic({ map: shTex, transparent: true, opacity: 0.38, depthWrite: false }));
    rodSh.geometry.translate(0, 0.035, 0);         // its near end at the origin
    // (the lamp is up and to the left: the shadow falls off to the right of the shaft, not under it)
    rodSh.rotation.z = Math.atan2(-away.x, away.y) - 0.95; rodSh.renderOrder = 3; Y.add(rodSh);
    const sm01 = (k) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); };
    function yantAt(ct) {
      for (const Lt of live) {
        let want = 0;
        for (const pc of Lt.pieces) { const e = Math.min(1, Math.max(0, (ct - pc.tp) / M.drag)); want += (pc.b - pc.a) * Math.floor(e * 4) / 4; }
        want = Math.round(want * 1e4) / 1e4;
        if (want !== Lt.drawn) drawLive(Lt, want);
      }
      // the point: ON the stroke while it drags; lifted and travelling to the next piece's start between pokes
      let j = -1;
      for (let i = 0; i < pcs.length; i++) if (ct < pcs[i].tp + M.drag) { j = i; break; }
      const cur = j < 0 ? null : pcs[j], prev = j < 0 ? pcs[pcs.length - 1] : j > 0 ? pcs[j - 1] : null;
      let lift;
      if (cur && ct >= cur.tp) { worldAt(cur.Lt, cur.a + (cur.b - cur.a) * sm01((ct - cur.tp) / M.drag), _pp); lift = 0; }
      else {
        const t0 = prev ? prev.tp + M.drag : 0;
        if (prev) worldAt(prev.Lt, prev.b, _pa);
        if (cur) worldAt(cur.Lt, cur.a, _pb);
        if (prev && cur) _pp.copy(_pa).lerp(_pb, sm01((ct - t0) / Math.max(1e-3, cur.tp - M.inT - t0)));
        else _pp.copy(cur ? _pb : _pa);
        lift = M.lift * Math.min(1, prev ? (ct - t0) / M.outT : 1, cur ? Math.max(0, (cur.tp - ct) / M.inT) : 1);
      }
      rod.position.copy(_pp).addScaledVector(away, 0.0003 + lift);
      const touch = 1 - lift / M.lift;
      dimple.position.set(_pp.x, _pp.y, 0.0005); dimple.material.opacity = 0.32 * touch;
      rodSh.position.set(_pp.x + lift * 0.8, _pp.y - lift * 0.35, 0.0005);
    }
    yantAt(0);

    /* 2 · HIS BUSINESS, BIGGER (v19.5 — Chad: "The car camera business has
       always been a solo business, there are no other employees. You can
       reuse the car camera scene from ep 3, chp 1, where there are alot of
       car cameras on the table, and show on the laptop that sales are
       increasing"). Chapter 1's set, by its own recipe and numbers: a light-
       oak table against a dark warm backdrop, a lamp's pool on it, his laptop
       with the orders climbing on its screen, and the cameras he sells set
       out in rows — more of them now, the business bigger. Lit (black plastic
       and a glass lens are nothing but their shading). The office, its two
       people and the van are gone. */
    const O = pock(P.biz);
    const BIZ = { top: 0.775 };
    const lit = (o) => new THREE.MeshStandardMaterial({ fog: false, roughness: 0.75, ...o });
    { const back = new THREE.Mesh(new THREE.SphereGeometry(7, 32, 16),
        basic({ map: h.tex(makeBackGrad(THREE, cnv, ['#0b0907', '#2a1d14', '#120d0a'])), side: THREE.BackSide, depthWrite: false }));
      back.position.y = 0.8; O.add(back); }
    fbox(1.7, 0.05, 0.86, 0, BIZ.top - 0.025, 0, lit({ map: h.tex(makeOak(THREE, cnv)), roughness: 0.5 }), O);
    { const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.8), basic({ map: h.tex(makePool(THREE, cnv)), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
      pool.rotation.x = -Math.PI / 2; pool.position.set(-0.18, BIZ.top + 0.002, 0.05); O.add(pool); }
    for (const sx of [-0.78, 0.78]) for (const sz of [-0.36, 0.36]) fbox(0.06, BIZ.top - 0.05, 0.06, sx, (BIZ.top - 0.05) / 2, sz, lit({ color: 0x24201c, roughness: 0.6 }), O);
    // the orders chart, drawn on the film's own clock (chartAt), on the laptop's screen
    const [chCv, chX] = cnv(256), chartTex = new THREE.CanvasTexture(chCv); chartTex.colorSpace = THREE.SRGBColorSpace; h.tex(chartTex);
    let chartK = -1, page9 = null;
    const chartAt = (k) => {
      if (page9 && ctx.props.screens.orders(page9.c, k, { more: true })) page9.t.needsUpdate = true;
      k = Math.round(Math.min(1, Math.max(0, k)) * 96) / 96; if (k === chartK) return; chartK = k;
      const x = chX;
      x.fillStyle = '#f5f7fa'; x.fillRect(0, 0, 256, 256);
      x.fillStyle = '#1f2a3a'; x.font = 'bold 20px sans-serif'; x.fillText('DRIVORA · ORDERS', 14, 30);
      x.strokeStyle = '#d0d6de'; x.lineWidth = 1;
      for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(14, 60 + i * 40); x.lineTo(244, 60 + i * 40); x.stroke(); }
      x.strokeStyle = '#1d9a5a'; x.lineWidth = 5; x.beginPath();
      const N = 12, end = N * k;
      for (let i = 0; i <= Math.floor(end); i++) {
        const px = 14 + i * (230 / N), v = Math.pow(i / N, 1.7) * 0.85 + hash(i, 9) * 0.08;
        i ? x.lineTo(px, 220 - v * 170) : x.moveTo(px, 220 - v * 170);
      }
      x.stroke();
      // the newest order's count, climbing with the line
      x.fillStyle = '#1d9a5a'; x.font = 'bold 18px sans-serif'; x.fillText('+' + Math.round(40 + 1160 * Math.pow(k, 1.7)) + ' this week', 120, 52);
      chartTex.needsUpdate = true;
    };
    chartAt(0.15);
    /* THE LAPTOP at the back of the table, its screen the chart (the model's
       screen faces its own −x: a quarter turn faces it at the pan). The drawn
       one stands in until the file lands. */
    const lapAt = { x: 0.32, z: -0.14, ry: Math.PI / 2 - 0.42 };
    const lapOld = new THREE.Group(); lapOld.position.set(lapAt.x, BIZ.top + 0.008, lapAt.z); lapOld.rotation.y = -0.42; O.add(lapOld);
    fbox(0.36, 0.015, 0.25, 0, 0, 0, basic({ color: 0x9a9ea4 }), lapOld);
    { const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), basic({ map: chartTex })); sc.position.set(0, 0.12, -0.12); sc.rotation.x = -0.25; lapOld.add(sc); }
    h.parseOnce('filmlaptop').then(gltf => {
      if (!h.alive()) return;
      const g = gltf.scene.clone(true);
      g.position.set(lapAt.x, BIZ.top, lapAt.z); g.rotation.y = lapAt.ry;
      g.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = o.receiveShadow = false;
        const m = o.material;
        o.material = (m && m.name === 'screen') ? basic({ map: chartTex }) : m.clone();
        if (o.material.isMeshStandardMaterial) o.material.fog = false;
      });
      O.add(g); lapOld.visible = false; if (O.userData.again) g.traverse(q => { if (q.isMesh) ctx.props.aside([q]); });      /* (the new one landed first) */
    }).catch(err => { console.warn('filmlaptop failed to load', err); ctx.loadFail && ctx.loadFail('filmlaptop', err); });
    /* THE CAMERAS: chapter 1's two rows along the front, and a third and a
       fourth further back and to the left of the laptop — set out as a seller
       sets them out, every lens toward the light (scattered at random they
       read as dice — chapter 1's photograph) */
    const CAMS = [[-0.62, 0.22, 0.30], [-0.47, 0.25, 0.12], [-0.32, 0.23, -0.06], [-0.17, 0.26, 0.10], [-0.02, 0.24, -0.12],
                  [-0.55, 0.06, 0.45], [-0.38, 0.08, 0.20], [-0.21, 0.07, -0.20], [-0.06, 0.09, 0.28],
                  [-0.66, -0.10, 0.36], [-0.50, -0.09, 0.05], [-0.34, -0.11, 0.22], [-0.18, -0.09, -0.10], [0.02, -0.08, 0.18],
                  [-0.58, -0.25, 0.10], [-0.42, -0.24, 0.32], [-0.26, -0.26, -0.04], [-0.10, -0.25, 0.20], [0.10, 0.12, -0.25], [0.12, 0.28, 0.05]];
    const camOld = new THREE.Group(); O.add(camOld);
    for (const [x, z, ry] of CAMS) {
      const cg = new THREE.Group(); cg.position.set(x, BIZ.top + 0.022, z); cg.rotation.y = ry; camOld.add(cg);
      fbox(0.066, 0.043, 0.03, 0, 0, 0, basic({ color: 0x151517 }), cg);
      const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 16), basic({ color: 0x2a3444 }));
      ln.rotation.x = Math.PI / 2; ln.position.set(0.015, 0, 0.02); cg.add(ln);
    }
    // a few of their boxes, stacked at the table's far left: stock going out
    { const bt = h.tex(makeCamBox(THREE, cnv)), bm = lit({ map: bt, roughness: 0.8 });
      for (const [bx, by, bz, br] of [[-0.70, 0, -0.30, 0.10], [-0.70, 1, -0.30, -0.05], [-0.56, 0, -0.33, -0.12], [-0.70, 2, -0.29, 0.18]])
        fbox(0.12, 0.075, 0.09, bx, BIZ.top + 0.0375 + by * 0.075, bz, bm, O).rotation.y = br; }
    h.parseOnce('actioncam').then(gltf => {
      if (!h.alive()) return;
      /* satin black plastic that takes the room's environment (the file's
         metalness with nothing to reflect rendered bronze, chapter 1) */
      const camMats = new Map();
      for (const [x, z, ry] of CAMS) {
        const g = gltf.scene.clone(true);
        g.position.set(x, BIZ.top, z); g.rotation.y = ry;
        g.traverse(o => {
          if (!o.isMesh) return;
          o.castShadow = o.receiveShadow = false;
          if (!camMats.has(o.material)) {
            const m = o.material.clone(); m.fog = false; m.metalness = 0.1; m.roughness = 0.45;
            m.envMap = (h.scene && h.scene.environment) || null; m.envMapIntensity = 0.22;
            camMats.set(o.material, m);
          }
          o.material = camMats.get(o.material);
        });
        O.add(g); if (O.userData.again) g.traverse(q => { if (q.isMesh) ctx.props.aside([q]); });
      }
      camOld.visible = false;
    }).catch(err => { console.warn('actioncam failed to load', err); ctx.loadFail && ctx.loadFail('actioncam', err); });
    /* HIS BUSINESS MADE AGAIN, A REAL PLACE, AND GROWN (1 Jan 2027, Chad's R392: "Many chapters still look bad, like the part about the car amera business"): masters/up/e3c1/biz/biz.py with BIG=1: chapter 1's own place, the twenty cameras where they stand here (Chad's model, its light worked out point by point), more of the stock and more parcels waiting. What was here stays behind it, drawn
       only if this one never lands. The laptop shows his shop's own page (src/props/screens.mjs) */
    if (ctx.props && ctx.props.place) {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; h.tex(t);
      const G9 = {"at": [0.36296, 0.9027, -0.2361], "n": [-0.40833, -1e-05, 0.91283], "w": 0.34414, "h": 0.21808}, pg = new THREE.Mesh(new THREE.PlaneGeometry(0.311, 0.1944), basic({ map: t, color: 0xa2a2a2 })); pg.position.set(G9.at[0] + G9.n[0] * 0.0009, G9.at[1] + 0.003, G9.at[2] + G9.n[2] * 0.0009); pg.rotation.y = Math.atan2(G9.n[0], G9.n[2]); pg.visible = false; pg.userData.stay = 1; O.add(pg);
      ctx.props.place(O, 'ph_bizb', { light: ['ph_bizba', 'ph_bizbb'], paints: { oak: [1.12, 0.86, 0.55] }      /* (his table is orange oak, as in chapter 1: R360) */, shade: 'ph_bizbs', env: 'ph_bizbenv', film: 1.25, shine: 4, sun: [0, 1, 0], gain: 1.12, power: 0.0001, top: 2.4, lamp: 1, fog: false, with: () => O.children.filter(o => !o.userData.stay && !/^place:/.test(o.name)), then: () => { O.userData.again = 1; pg.visible = true; page9 = { c, t }; ctx.props.screens.orders(c, Math.max(0, chartK), { more: true }); t.needsUpdate = true; } });
    }

    /* 3 · MA'S FLAT, AT NIGHT (v19.5 — Chad: "put the player back in the
       mother's house from back in episode 1, it needs to look exactly the same
       as how it looked back in episode 1. Camera is facing the living room
       altar, chanting music playing, and his hands are moving gracefully").
       Episode 1 chapter 4's living room, built by ITS code and numbers
       (src/chapters/ch4.js: the shell R, the window WIN, the kitchen doorway
       KDOOR and its dark stub, the skirting, the window's frame and grille,
       the block opposite and the grass under it, and the home altar — Chad's
       Vietnamese altar, its lamp and its oranges re-seated on the cabinet by
       measurement), with ITS lights: the warm ceiling light and the altar's
       red bulb, inside the pocket and on only while the film runs, and the
       evening's sky and fill from ch4's own daylight for the length of the
       shot (the intro swaps it in and back). He sits on the floor before the
       altar, on chapter 5's altar axis; only what the lens can see is built
       (the dining set, the sofa, the TV and the corridor are behind him). */
    const F = pock(P.flat);
    const FR = { x: 3.2, z: 2.6, zNear: 2.8, h: 2.6, wall: 0.12 };
    const cTex = ctx.makeConcrete(); h.tex(cTex.map); if (cTex.rough) h.tex(cTex.rough);
    const fWallMap = h.tex(cTex.map.clone()); fWallMap.needsUpdate = true; fWallMap.repeat.set(3.0, 1.6);
    const fmWall = new THREE.MeshStandardMaterial({ map: fWallMap, color: 0xb0a693, roughness: 0.96, metalness: 0 });
    const fmCeil = new THREE.MeshStandardMaterial({ color: 0xcac4b6, roughness: 0.99 });
    const fmFloor = new THREE.MeshStandardMaterial({ map: h.tex(makeTerrazzo4(THREE, cnv)), roughness: 0.6, metalness: 0.02 });
    /* (v35.0) ITS CHIPS ARE THE SIZE OF CHIPS. One picture of the stone was stretched over each whole floor, so in here a chip was as wide as a plate, and another size again in
       every other room. Every floor of it is laid at one scale now, 1.6 m to the picture: chips of 1 to 3 cm. The colours and the draw are as they were. */
    const laid = (w, d) => { const g = new THREE.PlaneGeometry(w, d), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 1.6, uv.getY(i) * d / 1.6); return g; };
    const fmMetal = new THREE.MeshStandardMaterial({ color: 0x4a4f57, roughness: 0.5, metalness: 0.8 });
    const fmCream = new THREE.MeshStandardMaterial({ color: 0xe4ddcb, roughness: 0.65 });
    const fmLacquer = new THREE.MeshStandardMaterial({ map: h.tex(ctx.makeLacquer()), roughness: 0.42, metalness: 0.18 });
    const fmGlass = new THREE.MeshStandardMaterial({ color: 0x2a3040, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.30 });
    { const fl = new THREE.Mesh(laid(FR.x * 2, FR.z + FR.zNear), fmFloor);
      fl.rotation.x = -Math.PI / 2; fl.position.z = (FR.zNear - FR.z) / 2; F.add(fl);
      const ce = new THREE.Mesh(new THREE.PlaneGeometry(FR.x * 2, FR.z + FR.zNear), fmCeil);
      ce.rotation.x = Math.PI / 2; ce.position.set(0, FR.h, (FR.zNear - FR.z) / 2); F.add(ce); }
    const fwall = (w, hh, d, x, y, z, m = fmWall) => fbox(w, hh, d, x, y, z, m, F);
    // the window wall (−z): a wide living-room window over a low sill
    const WIN = { x: -0.4, w: 3.6, sill: 0.90, top: 2.20 };
    { const zFar = -FR.z - FR.wall / 2;
      fwall(FR.x * 2, WIN.sill, FR.wall, 0, WIN.sill / 2, zFar);
      fwall(FR.x * 2, FR.h - WIN.top, FR.wall, 0, (FR.h + WIN.top) / 2, zFar);
      const winL = WIN.x - WIN.w / 2, winR = WIN.x + WIN.w / 2, lwRun = winL + FR.x, rwRun = FR.x - winR;
      fwall(lwRun, WIN.top - WIN.sill, FR.wall, -FR.x + lwRun / 2, (WIN.sill + WIN.top) / 2, zFar);
      fwall(rwRun, WIN.top - WIN.sill, FR.wall, FR.x - rwRun / 2, (WIN.sill + WIN.top) / 2, zFar); }
    // the kitchen wall (−x), the dark doorway by the window corner, and the stub behind it
    const KDOOR = { z: -1.4, w: 1.0, h: 2.05 };
    { const xKit = -FR.x - FR.wall / 2;
      fwall(FR.wall, FR.h, (KDOOR.z - KDOOR.w / 2) + FR.z, xKit, FR.h / 2, ((KDOOR.z - KDOOR.w / 2) - FR.z) / 2);
      fwall(FR.wall, FR.h, FR.zNear - (KDOOR.z + KDOOR.w / 2), xKit, FR.h / 2, (FR.zNear + KDOOR.z + KDOOR.w / 2) / 2);
      fwall(FR.wall, FR.h - KDOOR.h, KDOOR.w, xKit, (FR.h + KDOOR.h) / 2, KDOOR.z);
      const kit = new THREE.Group(); kit.position.set(-FR.x - 1.0, 0, KDOOR.z); F.add(kit);
      const kf = new THREE.Mesh(laid(2.0, 2.2), fmFloor); kf.rotation.x = -Math.PI / 2; kit.add(kf);
      const kb = new THREE.Mesh(new THREE.PlaneGeometry(2.2, FR.h), fmWall); kb.rotation.y = Math.PI / 2; kb.position.set(-1.0, FR.h / 2, 0); kit.add(kb);
      fbox(0.6, 1.5, 0.55, -0.6, 0.75, 0.6, fmCream, kit);                                     // the fridge you can barely make out
      for (const kz of [-1.1, 1.1]) fbox(2.0, FR.h, 0.1, 0, FR.h / 2, kz, fmWall, kit);
      const kc = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.3), fmCeil); kc.rotation.x = Math.PI / 2; kc.position.set(0, FR.h - 0.02, 0); kit.add(kc); }
    // the right wall and the corridor wall (behind him: solid, to close the room)
    fwall(FR.wall, FR.h, FR.z + FR.zNear, FR.x + FR.wall / 2, FR.h / 2, (FR.zNear - FR.z) / 2);
    fwall(FR.x * 2, FR.h, FR.wall, 0, FR.h / 2, FR.zNear + FR.wall / 2);
    { const skirt = new THREE.MeshStandardMaterial({ color: 0x7d7466, roughness: 0.85 });
      for (const [w, d, x, z] of [[FR.x * 2, 0.03, 0, -FR.z + 0.015], [FR.x * 2, 0.03, 0, FR.zNear - 0.015],
                                  [0.03, FR.z + FR.zNear, -FR.x + 0.015, (FR.zNear - FR.z) / 2], [0.03, FR.z + FR.zNear, FR.x - 0.015, (FR.zNear - FR.z) / 2]])
        fbox(w, 0.09, d, x, 0.045, z, skirt, F); }
    // the window: glass, its frame, the grille — no curtains (v5.24)
    { const wg = new THREE.Group(); wg.position.set(WIN.x, 0, -FR.z - 0.02); F.add(wg);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(WIN.w, WIN.top - WIN.sill), fmGlass); gl.position.set(0, (WIN.sill + WIN.top) / 2, 0); wg.add(gl);
      const frm = new THREE.MeshStandardMaterial({ color: 0x8a8578, roughness: 0.6, metalness: 0.4 });
      for (const fx of [-WIN.w / 2, -WIN.w / 6, WIN.w / 6, WIN.w / 2]) fbox(0.035, WIN.top - WIN.sill, 0.04, fx, (WIN.sill + WIN.top) / 2, 0.01, frm, wg);
      for (let i = 0; i < 9; i++) fbox(0.02, WIN.top - WIN.sill, 0.02, -WIN.w / 2 + 0.2 + i * ((WIN.w - 0.4) / 8), (WIN.sill + WIN.top) / 2, 0.05, fmMetal, wg); }
    // the block opposite, and the grass under it (ch4's numbers)
    h.parseOnce('hdb').then(gltf => {
      if (!h.alive()) return;
      const blk = gltf.scene.clone(true);
      blk.scale.setScalar(0.001); blk.position.set(-3.5, -4.0, -21.0); blk.rotation.y = -0.14;
      blk.traverse(o => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = false;
        o.material = Array.isArray(o.material) ? o.material.map(m => { const c = m.clone(); c.roughness = 0.95; c.metalness = 0; return c; }) : Object.assign(o.material.clone(), { roughness: 0.95, metalness: 0 }); });
      F.add(blk);
      if (ctx.props && ctx.props.block) ctx.props.block(F, { at: [-3.5, -4.0, -21.0], turn: -0.14, hour: 'dusk', old: () => [blk] });      // (Chad's R363: the block as a real one, in its place)
    }).catch(err => { console.warn('hdb failed to load', err); ctx.loadFail && ctx.loadFail('hdb', err); });
    { const gt = h.tex(makeFlatGrass(THREE, cnv)); gt.repeat.set(34, 30);
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(140, 120), new THREE.MeshStandardMaterial({ map: gt, roughness: 1, metalness: 0 }));
      gr.rotation.x = -Math.PI / 2; gr.position.set(-3.5, -4.125, -66); F.add(gr); }
    // the window's evening, behind the block (the world's sky dome ends 150 m from the origin; this pocket is 300 m out)
    { const sk = new THREE.Mesh(new THREE.SphereGeometry(110, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2 + 0.25), basic({ map: h.tex(makeEveSky(THREE, cnv)), side: THREE.BackSide, depthWrite: false }));
      sk.position.set(-3.5, -6, -20); sk.renderOrder = -1; F.add(sk); }
    /* THE HOME ALTAR: the group on the kitchen-corner wall, the shelf, lamp
       and oranges as fallbacks, Chad's altar over them — measured in the
       group's own frame before it is parented (ch4's world-minus-group
       arithmetic assumes a group at the origin; this one is 300 m out) */
    const homeAltar = new THREE.Group(); homeAltar.position.set(-2.98, 0, -2.15); F.add(homeAltar);
    const altShelf = fbox(0.26, 0.035, 0.4, 0, 1.7, 0, fmLacquer, homeAltar);
    const altBody = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0x8c1f18, roughness: 0.6 }));
    altBody.position.set(0, 1.78, 0.05); homeAltar.add(altBody);
    const altTip = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff6a2a, fog: false }));
    altTip.position.set(0, 1.855, 0.05); homeAltar.add(altTip);
    const fruitM = new THREE.MeshStandardMaterial({ color: 0xd8791c, roughness: 0.72 }), altFruit = [];
    for (const fz of [-0.1, -0.02]) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 10), fruitM); f.position.set(0.02, 1.755, fz); f.scale.y = 0.88; homeAltar.add(f); altFruit.push(f); }
    h.parseOnce('altar').then(gltf => {
      if (!h.alive()) return;
      const g = gltf.scene.clone(true), meshes = [];
      g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = false; meshes.push(o); } });
      g.rotation.y = Math.PI / 2;                    // the file's +z front turned to +x, into the room
      g.updateMatrixWorld(true);
      const size = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3());
      if (!(size.y > 0)) return;
      g.scale.setScalar(2.15 / size.y); g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);           // unparented: the group's own frame
      const wallX = -FR.x + FR.wall * 0.5 - homeAltar.position.x;
      g.position.set(wallX - b2.min.x, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      g.updateMatrixWorld(true);
      const tiers = meshes.map(m => ({ m, box: new THREE.Box3().setFromObject(m) })).sort((a, b) => (a.box.min.y + a.box.max.y) - (b.box.min.y + b.box.max.y));
      const lower = tiers[0].box, topY = lower.max.y, fx = lower.max.x - 0.14, fz = (lower.min.z + lower.max.z) / 2;
      homeAltar.add(g);
      altShelf.visible = false;
      altBody.position.set(fx, topY + 0.06, fz + 0.06);
      altTip.position.set(fx, topY + 0.135, fz + 0.06);
      altFruit[0].position.set(fx + 0.02, topY + 0.03, fz - 0.10);
      altFruit[1].position.set(fx + 0.02, topY + 0.03, fz - 0.02);
      fAltLight.position.set(homeAltar.position.x + fx, topY + 0.30, homeAltar.position.z + fz + 0.06);
    }).catch(err => { console.warn('altar failed to load', err); ctx.loadFail && ctx.loadFail('altar', err); });
    // ITS lights: the warm ceiling light and the altar's red bulb, on only while the film runs (filmTick)
    const fCeilLight = new THREE.PointLight(0xffe2b8, 0, 9.5, 1.35); fCeilLight.position.set(0.5, FR.h - 0.28, 0.2); F.add(fCeilLight);
    const fAltLight = new THREE.PointLight(0xff5a30, 0, 3.4, 1.7); fAltLight.position.set(-2.85, 1.85, -2.15); F.add(fAltLight);
    { const fix = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 0.09, 16), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.6 })); fix.position.set(0.5, FR.h - 0.06, 0.2); F.add(fix);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.185, 0.03, 16), basic({ color: 0xfff2d8 })); tube.position.set(0.5, FR.h - 0.105, 0.2); F.add(tube); }
    /* HIM, on the floor before it: his legs crossed under the lens (v19.2's,
       laid out for a camera at the lap's origin facing −z, turned onto the
       altar), and his phone on the floor in front of them playing the chant */
    const FLATCAM = { x: -1.55, z: -0.65, y: 0.96 };
    const flatYaw = Math.atan2(-((-2.85) - FLATCAM.x), -((-2.15) - FLATCAM.z));
    /* (a little ahead of the eye — a seated man leans in — so a phone's narrow frame has his shins and the phone at its foot) */
    const lap = new THREE.Group(); lap.position.set(FLATCAM.x - Math.sin(flatYaw) * 0.12, 0, FLATCAM.z - Math.cos(flatYaw) * 0.12); lap.rotation.y = flatYaw + 0.0922; F.add(lap);   // (v19.2's legs were laid out for a lens at yaw −0.0922)
    /* v21.16 · HIS LEGS ARE A REAL MAN'S (Chad: "You should never ever use those generated fake block figures in any
       part of the game ... All your generated block figures must all be replaced by real 3d model characters"). They
       were six capsules. They are Chad's congregation man now (cg_man2hd — in white, and barefoot, as a man is in a
       Singapore flat) sitting on the monk's own Sit_Cross_Legged_on_Floor take, retargeted onto his rig
       (masters/v21.16/make.sh): sized as the hall's congregation is, posed once, the skin BAKED to plain geometry, and
       only the LEGS and the SEAT kept — every vertex SKINNED to the hips and the legs, none to the arms, the head or
       the spine — because the arms and hands at rest are the engine's own, and his chest and head would stand where
       the lens is. (A cut by HEIGHT ran through his knees, which a cross-legged man holds higher than his waist, and
       showed the hollow inside of his trousers as torn paper; a cut by bone follows the body, and where it parts —
       the waist, the shoulders — is out of every frame.) Turned to face the altar with the lens, his seat on the
       floor, his hips 0.28 m ahead of the eye: under this lens a real man's knees fall below the letterbox, so his
       legs sit as far out as the frame needs, and no further — measured through the film's own lens on a phone and
       a desktop, at both ends of the shot's push-in and both of its pitches (tools/probes/legscore.mjs), not one pixel of
       an inside face is seen from here until 0.06 m further out. Until both files land the floor is bare — never a
       block in his place. */
    Promise.all([h.parseOnce('cg_man2hd'), h.parseOnce('cg_man2cross')]).then(([man, take]) => {
      if (!h.alive()) return;
      const clip = (take.animations || []).find(c => c.name === 'cross');
      if (!clip) throw new Error('cg_man2cross has no cross take');
      const g = ctx.cloneSkinned(man.scene), holder = new THREE.Group(); holder.add(g);
      const bones = []; g.traverse(o => { if (o.isBone) bones.push(o); });
      const v = new THREE.Vector3(), w = new THREE.Vector3(), nm = new THREE.Matrix3();
      holder.updateMatrixWorld(true);
      let lo = Infinity, hi = -Infinity;
      for (const b of bones) { b.getWorldPosition(v); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); }
      const crown = bones.some(b => /HeadTop_End|head_end/.test(b.name));
      if (isFinite(lo) && hi > lo) g.scale.multiplyScalar(h.KIND.cg_man2hd.h / ((hi - lo) / (crown ? 1 : 0.935)));
      const mixer = new THREE.AnimationMixer(g), act = mixer.clipAction(clip);
      act.play(); act.time = clip.duration * 0.3; act.paused = true; mixer.update(0);
      holder.updateMatrixWorld(true);
      const hipsB = bones.find(b => /^Hips(_\d+)?$/.test(b.name));
      const hp = hipsB ? hipsB.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3();
      /* (each bone sorted once: the arms, the head and neck, and what is kept — the hips and the legs) */
      const ARM = /(Shoulder|Arm|Hand)/i, HEAD = /(Neck|Head)/i, LEGS = /(^Hips(_\d+)?$|UpLeg|Leg|Foot|Toe)/i;
      const out = new THREE.Group(); let minY = Infinity;
      g.traverse(o => {
        if (!o.isSkinnedMesh) return;
        const src = o.geometry, pos = src.attributes.position, nrm = src.attributes.normal, sI = src.attributes.skinIndex, sW = src.attributes.skinWeight, n = pos.count;
        const P = new Float32Array(n * 3), N = new Float32Array(n * 3), keep = new Uint8Array(n);
        const part = o.skeleton.bones.map(b => ARM.test(b.name) ? 1 : HEAD.test(b.name) ? 2 : LEGS.test(b.name) ? 3 : 0);
        nm.getNormalMatrix(o.matrixWorld);
        for (let i = 0; i < n; i++) {
          v.fromBufferAttribute(pos, i);
          if (nrm) w.fromBufferAttribute(nrm, i).add(v);               // (a skin is affine: T(p + n) − T(p) carries the normal)
          o.applyBoneTransform(i, v); if (nrm) { o.applyBoneTransform(i, w); w.sub(v).applyMatrix3(nm).normalize(); }
          v.applyMatrix4(o.matrixWorld);
          const wt = [0, 0, 0, 0]; for (let k = 0; k < 4; k++) wt[part[sI.getComponent(i, k)]] += sW.getComponent(i, k);
          keep[i] = wt[3] >= 0.6 && wt[1] < 0.3 && wt[2] < 0.3 ? 1 : 0;
          /* into his own frame: the hips at the origin, turned a half turn so he faces the lap's −z */
          P[i * 3] = -(v.x - hp.x); P[i * 3 + 1] = v.y - hp.y; P[i * 3 + 2] = -(v.z - hp.z);
          if (nrm) { N[i * 3] = -w.x; N[i * 3 + 1] = w.y; N[i * 3 + 2] = -w.z; }
        }
        const idx = src.index ? src.index.array : Array.from({ length: n }, (_, i) => i), tri = [];
        const groups = src.groups.length ? src.groups : [{ start: 0, count: idx.length, materialIndex: 0 }], ng = [];
        for (const gr of groups) {
          const start = tri.length;
          for (let t = gr.start; t < gr.start + gr.count; t += 3) {
            const a = idx[t], b = idx[t + 1], c = idx[t + 2];
            if (keep[a] && keep[b] && keep[c]) { tri.push(a, b, c); minY = Math.min(minY, P[a * 3 + 1], P[b * 3 + 1], P[c * 3 + 1]); }
          }
          ng.push({ start, count: tri.length - start, materialIndex: gr.materialIndex || 0 });
        }
        if (!tri.length) return;
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
        if (nrm) geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
        const uv = src.attributes.uv;
        if (uv) { const U = new Float32Array(n * 2); for (let i = 0; i < n; i++) { U[i * 2] = uv.getX(i); U[i * 2 + 1] = uv.getY(i); } geo.setAttribute('uv', new THREE.BufferAttribute(U, 2)); }
        geo.setIndex(tri);
        if (src.groups.length) for (const gr of ng) geo.addGroup(gr.start, gr.count, gr.materialIndex);
        if (!nrm) geo.computeVertexNormals();
        geo.computeBoundingSphere();
        const mats = [].concat(o.material).map(m => m.clone());
        const m = new THREE.Mesh(geo, Array.isArray(o.material) ? mats : mats[0]); m.castShadow = m.receiveShadow = false;
        out.add(m);
      });
      mixer.stopAllAction(); mixer.uncacheRoot(g);
      if (!out.children.length || !isFinite(minY)) return;
      out.position.set(0, 0.004 - minY, -0.16);                         // his seat on the floor, his hips 0.28 m ahead of the eye
      lap.add(out);
    }).catch(err => { console.warn('the film\'s legs failed to load', err); ctx.loadFail && ctx.loadFail('cg_man2cross', err); });
    { const ph = fbox(0.08, 0.01, 0.16, -0.10, 0.005, -0.95, basic({ color: 0x111111 }), lap); ph.rotation.y = 0.25;   // (v21.16: beyond his real knees, which hid it where it lay — seen over them now)
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.145), basic({ map: h.tex(makePhoneChant(THREE, cnv)) }));
      scr.rotation.set(-Math.PI / 2, 0, 0.25); scr.position.set(-0.10, 0.0112, -0.95); lap.add(scr);
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), basic({ map: h.tex(makeGlow(THREE, cnv, '170,200,255')), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
      pg.rotation.x = -Math.PI / 2; pg.position.set(-0.10, 0.013, -0.95); lap.add(pg); }

    /* 4 · THE TEMPLE FLOOR is the hall itself now (v19.5 — Chad: "there is no
       need to place other people in that scene. Just have him solo ... why
       not make it look like the actual temple interior of that chapter
       itself"): the intro kneels the lens on his own mat in the real hall and
       empties it (stage.solo). 5 · the doors are the hall's own front, with
       nobody walking in ahead of him. */

    // on the film's clock: the flat's lights (on only while the film runs — filmTick)
    function tick(t) {
      const ct = (window.__enc && window.__enc.cine && window.__enc.cine.t) ? window.__enc.cine.t() : t;
      // the ceiling light steady, the altar's bulb flickering as chapter 4's does (ch4 updateFire)
      const fl = 0.88 + Math.sin(ct * 2.3) * 0.07 + Math.sin(ct * 7.1) * 0.03;
      fCeilLight.intensity = LOW ? 2.4 : 3.2;
      fAltLight.intensity = 2.2 * fl;
      altTip.material.color.setHSL(0.045, 1, 0.42 + fl * 0.1);
    }
    const lightsOff = () => { if (fCeilLight.intensity) fCeilLight.intensity = 0; if (fAltLight.intensity) fAltLight.intensity = 0; };
    return { root, P, tick, rod, yantAt, chartAt, lightsOff, FLATCAM, flatYaw };
  }
  /* the film's own paint */
  /* v19.2: the film's temple-floor clasp, at play's own height less a touch so
     the joined fingers read over the bottom bar (an opening film runs before
     the chapter's first kit.pray: it was chapter 1's −0.235, thumbs showing) */
  const FLOOR_Y = -0.31;
  /* v19.2: the needle's strikes and their sound from ONE table — the strikes
     ran on their own shortening period and met the taps by chance (up to
     175 ms apart, and four silent strikes at the end) */
  const YANT_TAPS = [0.9, 1.4, 1.9, 2.4, 2.85, 3.3, 3.75, 4.2, 4.6, 5.0, 5.4, 5.8, 6.2, 6.6, 7.0, 7.4, 7.8, 8.2];
  /* v19.5 · THE NEEDLE'S SHOT, AT MACRO: one Hah Taew column — 13.6 mm
     pitch, 11.7 mm letters, 15 mm between columns — three live letters of
     six pokes each (18 = YANT_TAPS), the poke's drag along its stroke, the
     needle's descent and lift, its hover; the lens 0.16 → 0.145 m off the
     skin at 16° → 13.5° (never glyph 7: two circles, i.e. dots) */
  const MACRO = { y: 1.20, step: 0.0136, size: 0.0117, gap: 0.015, glyphs: [0, 12, 2], per: 6,
                  drag: 0.10, inT: 0.08, outT: 0.30, lift: 0.0045, d0: 0.160, d1: 0.145, tilt: 0.12, fov0: 16, fov1: 13.5 };
  const YANT_DONE = [1, 3, 4, 6, 10, 13];        // the finished letters' six glyphs
  const wob = (n) => { const m = Math.abs(Math.round(n)); return ((m * 37) % 11 - 5) / 5; };
  /* A Khom letter as STROKES, in the order a pen writes them (the loop head
     first): each path in KHOM_INK flattened to polylines with their running
     length, so a letter can be drawn to any length and the pen's point found
     there. The strings use exactly M m L l V H Q a, and every arc is a half
     circle (two make the loop head). */
  const KHOM_FLAT = [];
  function khomStrokes(g) { return KHOM_FLAT[g] || (KHOM_FLAT[g] = flattenKhom(KHOM_INK[g])); }
  function flattenKhom(d) {
    const tk = d.match(/[a-zA-Z]|-?(?:\d+\.\d*|\.\d+|\d+)/g), out = [];
    let cur = null, x = 0, y = 0, i = 0, cmd = '';
    const n = () => +tk[i++], to = (px, py) => { cur.push([px, py]); x = px; y = py; };
    while (i < tk.length) {
      if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
      if (cmd === 'M' || cmd === 'm') {
        const px = n(), py = n();
        if (cmd === 'm') { x += px; y += py; } else { x = px; y = py; }
        cur = [[x, y]]; out.push(cur); cmd = cmd === 'm' ? 'l' : 'L';
      } else if (cmd === 'L') to(n(), n());
      else if (cmd === 'l') { const dx = n(), dy = n(); to(x + dx, y + dy); }
      else if (cmd === 'V') to(x, n());
      else if (cmd === 'H') to(n(), y);
      else if (cmd === 'Q') {
        const qx = n(), qy = n(), ex = n(), ey = n(), x0 = x, y0 = y;
        for (let s = 1; s <= 14; s++) { const u = s / 14, v = 1 - u; to(v * v * x0 + 2 * v * u * qx + u * u * ex, v * v * y0 + 2 * v * u * qy + u * u * ey); }
      } else if (cmd === 'a') {
        n(); n(); n(); n(); const sw = n(), dx = n(), dy = n();
        const cx = x + dx / 2, cy = y + dy / 2, r = Math.hypot(dx, dy) / 2, a0 = Math.atan2(y - cy, x - cx);
        for (let s = 1; s <= 16; s++) { const a = a0 + (sw ? 1 : -1) * Math.PI * s / 16; to(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
      } else throw new Error('flattenKhom: ' + cmd);
    }
    return out.filter(p => p.length > 1).map(pts => {
      const cum = [0];
      for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      return { pts, cum, len: cum[cum.length - 1] };
    });
  }
  // the first L units of a letter's strokes, in order (each its own subpath: a pen-up between them)
  function strokeTo(x, strokes, L) {
    let left = L;
    for (const s of strokes) {
      if (left <= 0) break;
      x.beginPath(); x.moveTo(s.pts[0][0], s.pts[0][1]);
      for (let k = 1; k < s.pts.length; k++) {
        if (s.cum[k] <= left) { x.lineTo(s.pts[k][0], s.pts[k][1]); continue; }
        const f = (left - s.cum[k - 1]) / (s.cum[k] - s.cum[k - 1]);
        x.lineTo(s.pts[k - 1][0] + (s.pts[k][0] - s.pts[k - 1][0]) * f, s.pts[k - 1][1] + (s.pts[k][1] - s.pts[k - 1][1]) * f);
        break;
      }
      x.stroke(); left -= s.len;
    }
  }
  // where the pen is after L units
  function khomPointAt(strokes, L) {
    let left = Math.max(0, L);
    for (const s of strokes) {
      if (left <= s.len) {
        for (let k = 1; k < s.pts.length; k++) if (s.cum[k] >= left) {
          const f = (left - s.cum[k - 1]) / Math.max(1e-9, s.cum[k] - s.cum[k - 1]);
          return [s.pts[k - 1][0] + (s.pts[k][0] - s.pts[k - 1][0]) * f, s.pts[k - 1][1] + (s.pts[k][1] - s.pts[k - 1][1]) * f];
        }
        return s.pts[0];
      }
      left -= s.len;
    }
    const e = strokes[strokes.length - 1];
    return e.pts[e.pts.length - 1];
  }
  /* fresh ink, in the canvas's glyph units (10 units = one letter): the skin
     raised red round the line, the line itself black and fine, and on the
     letter going in now a wet glint along it */
  function inkLetter(x, strokes, L, wet) {
    const u = 10 / (MACRO.size * 1000);          // glyph units per millimetre
    x.lineCap = 'round'; x.lineJoin = 'round';
    const pass = (style, mm) => { x.strokeStyle = style; x.lineWidth = mm * u; strokeTo(x, strokes, L); };
    pass('rgba(170,48,36,0.09)', 1.7);
    pass('rgba(160,42,32,0.16)', 0.95);
    pass('rgba(12,12,20,0.94)', 0.5);
    pass('rgba(30,30,44,0.5)', 0.62);
    if (wet) { x.save(); x.translate(-0.04, -0.04); pass('rgba(255,240,230,0.09)', 0.1); x.restore(); }
  }
  /* skin at macro: a 40 mm tile (25 texels a millimetre) that wraps on every
     edge — a warm base, soft mottling, the fine crossing furrows of the
     skin's surface, pores as soft hollows (never crisp specks: specks were
     the "dots"), and a few fine hairs */
  function makeMacroSkin(THREE, cnv) {
    const S = 1024, [c, x] = cnv(S), r = rng(83);
    x.fillStyle = '#a97353'; x.fillRect(0, 0, S, S);
    const wrap = (px, py, rad, fn) => {
      for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
        if (px + ox + rad < 0 || px + ox - rad > S || py + oy + rad < 0 || py + oy - rad > S) continue;
        x.save(); x.translate(px + ox, py + oy); fn(); x.restore();
      }
    };
    for (let i = 0; i < 70; i++) {                              // mottling
      const rad = 40 + r() * 150, dk = r() < 0.55;
      const col = dk ? `${150 + r() * 20 | 0},${90 + r() * 15 | 0},${66 + r() * 12 | 0}` : `${215 + r() * 20 | 0},${160 + r() * 20 | 0},${128 + r() * 16 | 0}`;
      const a = 0.05 + r() * 0.07;
      wrap(r() * S, r() * S, rad, () => {
        const g = x.createRadialGradient(0, 0, 0, 0, 0, rad);
        g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
        x.fillStyle = g; x.fillRect(-rad, -rad, rad * 2, rad * 2);
      });
    }
    x.lineCap = 'round';
    for (const ang of [0.52, -0.58, 1.45]) {                     // the furrows: two crossing families and a faint third
      const n = ang === 1.45 ? 260 : 900;
      for (let i = 0; i < n; i++) {
        const len = 18 + r() * 46, a = ang + (r() - 0.5) * 0.22, px = r() * S, py = r() * S;
        const dx = Math.cos(a) * len / 2, dy = Math.sin(a) * len / 2, bend = (r() - 0.5) * 6;
        wrap(px, py, len, () => {
          x.strokeStyle = 'rgba(86,44,28,0.13)'; x.lineWidth = 1.7;
          x.beginPath(); x.moveTo(-dx, -dy); x.quadraticCurveTo(bend, -bend, dx, dy); x.stroke();
          x.strokeStyle = 'rgba(236,190,158,0.09)'; x.lineWidth = 1.1;
          x.beginPath(); x.moveTo(-dx + 1.2, -dy + 1.2); x.quadraticCurveTo(bend + 1.2, -bend + 1.2, dx + 1.2, dy + 1.2); x.stroke();
        });
      }
    }
    for (let i = 0; i < 2600; i++) {                             // pores: soft hollows
      const rad = 1.8 + r() * 2.6, px = r() * S, py = r() * S, a = 0.06 + r() * 0.05;
      wrap(px, py, rad, () => {
        const g = x.createRadialGradient(0, 0, 0, 0, 0, rad);
        g.addColorStop(0, `rgba(88,44,28,${a})`); g.addColorStop(1, 'rgba(88,44,28,0)');
        x.fillStyle = g; x.fillRect(-rad, -rad, rad * 2, rad * 2);
      });
    }
    for (let i = 0; i < 46; i++) {                               // fine hairs
      const len = 22 + r() * 40, a = -1.1 + (r() - 0.5) * 0.7, px = r() * S, py = r() * S;
      const dx = Math.cos(a) * len, dy = Math.sin(a) * len;
      wrap(px, py, len, () => {
        x.strokeStyle = 'rgba(70,40,26,0.12)'; x.lineWidth = 0.9;
        x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(dx * 0.5 + 3, dy * 0.5, dx, dy); x.stroke();
      });
    }
    return done(THREE, c, true);
  }
  // the dark beyond the lamp's patch: clear in the middle, deepening out to the plane's edge
  function makeMacroVignette(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), k = S / 600;     // 600 mm across
    const g = x.createRadialGradient(S / 2, S / 2, 25 * k, S / 2, S / 2, 260 * k);
    g.addColorStop(0, 'rgba(22,10,6,0)'); g.addColorStop(0.27, 'rgba(22,10,6,0.55)'); g.addColorStop(1, 'rgba(22,10,6,0.82)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeMacroDot(THREE, cnv) {
    const S = 64, [c, x] = cnv(S);
    const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(70,28,18,0.9)'); g.addColorStop(0.5, 'rgba(70,28,18,0.35)'); g.addColorStop(1, 'rgba(70,28,18,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  // the shaft's shadow: dark at its near end (the canvas's bottom), soft across, gone at the far end
  function makeRodShadow(THREE, cnv) {
    const W = 32, H = 256, [c, x] = cnv(W); c.height = H;
    const img = x.createImageData(W, H);
    for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
      const along = yy / (H - 1), across = (xx - (W - 1) / 2) / (W / 2), i = (yy * W + xx) * 4;
      img.data[i] = 40; img.data[i + 1] = 18; img.data[i + 2] = 10;
      img.data[i + 3] = 255 * 0.6 * Math.pow(along, 1.4) * Math.exp(-across * across * 3.2);
    }
    x.putImageData(img, 0, 0);
    return done(THREE, c, false);
  }
  /* e3c1's v19.1 Khom letters (drawn strokes in a 10 x 10 box), for the
     film's close-up */
  const KHOM_INK = [
    'M2.3 7.6m-0.9 0a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0-1.8 0M3.2 7.6V3.6Q3.2 2.2 4.6 2.2Q6 2.2 6 3.6V8.4M6 3.6Q6 2.2 7.3 2.2Q8.6 2.2 8.6 3.6V8.2Q8.6 9.2 9.4 8.8',
    'M3 3.3m-0.9 0a0.9 0.9 0 1 1 1.8 0a0.9 0.9 0 1 1-1.8 0M2.1 3.6Q2.4 8.4 5.2 8.4Q8 8.4 8 5.2V2.4Q8 1.4 9 1.8',
    'M2.6 7.4m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.4V2.6M3.4 7.6Q5 9.2 6.6 7.4Q7.8 6 7.8 2.6V8.6',
    'M3.4 4.4m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M2.6 4.6Q2.6 8.4 5.4 8.4Q8.2 8.4 8.2 5.4Q8.2 2 5.4 2Q3.6 2 3.4 3.6',
    'M2.8 3.2m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M3.6 3.4Q3.4 5.2 2.6 5.6Q2.2 8.4 5.2 8.4Q8 8.4 8 5.4V2.2',
    'M2.4 2.6Q5 1.4 7.6 2.6Q4.6 3.6 4.4 5.4Q4.4 6.6 6 6.6Q7.4 6.8 6.6 8.6Q6 9.4 4.6 9',
    'M2.6 7.4m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.4V3.8Q3.4 2.2 5 2.2Q6.6 2.2 6.6 3.8V7.6Q6.6 8.6 7.6 8.4Q8.6 8.2 8.4 6.8Q8.2 6 7.6 6.4',
    'M5 3.6m-1 0a1 1 0 1 1 2 0a1 1 0 1 1-2 0M5 7.2m-1 0a1 1 0 1 1 2 0a1 1 0 1 1-2 0',
    'M2.2 6.2Q3.4 2.8 5.2 4.8Q6.4 6.4 7.4 3.6Q7.8 2.4 8.8 2.8',
    'M2.6 7.4m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.4V2.6M3.4 7.6Q5 9.2 6.6 7.4V2.4Q6.6 1.6 7.6 1.8L8.8 1.2',
    'M2.6 3.4m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M3.4 3.4V7.4Q3.4 8.4 4.6 8Q6 7.4 6 5.6V7.6Q6 8.6 7.4 8.4Q8.4 8 8.4 2.4',
    'M2.4 2.4V7.2Q2.4 8.4 3.6 8L5 5.4L6.4 8Q7.6 8.4 7.6 7.2V2.4M7.6 2.4m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0',
    'M2.6 3m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M3.4 3.2Q3.6 5 2.8 5.4Q2.4 8.4 4.2 8.4Q5.6 8.4 5.6 6.4V3.4Q5.6 2.2 7 2.2Q8.4 2.2 8.4 3.6V8.6',
    'M2.6 7.2m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.2V3.8Q3.4 2.2 5.4 2.2Q7.6 2.2 7.6 4.4V8.4Q7.6 9.6 6.4 9.8',
    'M3 4Q3 2 5 2Q7.6 2 7.6 4.8Q7.6 8.4 5 8.4Q3 8.4 3 6.6Q3 5.6 4.2 5.6Q5.2 5.8 5 6.8',
    'M3.2 4.6m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M4 4.6Q5.6 5 6.4 4Q7.8 2.4 7 1.8M6.4 4Q7.4 6.6 6.4 8.4Q5.6 9.2 4.4 8.6'
  ];
  function makeGlow(THREE, cnv, rgb) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
    g.addColorStop(0, `rgba(${rgb},0.9)`); g.addColorStop(0.35, `rgba(${rgb},0.25)`); g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  /* v19.5: the camera business's table, by chapter 1's recipe (e3c1
     makeOak / makePool), its dark warm backdrop, and the cameras' boxes */
  function makeBackGrad(THREE, cnv, cols) {
    const S = 256, [c, x] = cnv(S);
    const g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, cols[0]); g.addColorStop(0.45, cols[1]); g.addColorStop(0.55, cols[2]); g.addColorStop(1, cols[2]);
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeOak(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(44);
    x.fillStyle = '#b98d5e'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 160; i++) {
      x.strokeStyle = `rgba(${90 + r() * 30},${60 + r() * 20},${34 + r() * 14},${0.12 + r() * 0.2})`; x.lineWidth = 0.8 + r() * 2.2;
      const y = r() * S; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(S / 3, y + r() * 16 - 8, 2 * S / 3, y + r() * 16 - 8, S, y + r() * 8 - 4); x.stroke();
    }
    for (let k = 0; k < 5; k++) { const y = r() * S; x.fillStyle = 'rgba(70,46,26,0.25)'; x.fillRect(0, y, S, 1); }
    return done(THREE, c, false);
  }
  function makePool(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    const g = x.createRadialGradient(S * 0.5, S * 0.5, 4, S * 0.5, S * 0.5, S * 0.5);
    g.addColorStop(0, 'rgba(255,196,128,0.7)'); g.addColorStop(0.5, 'rgba(255,170,100,0.28)'); g.addColorStop(1, 'rgba(255,150,80,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeCamBox(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#e9e6e0'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#0c1a33'; x.fillRect(0, 0, S, 30);
    x.fillStyle = '#ffd25a'; x.font = 'bold 18px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DRIVORA', S / 2, 15);
    x.fillStyle = '#1a1a1c'; x.fillRect(38, 48, 52, 36); x.fillStyle = '#34405a'; x.beginPath(); x.arc(76, 66, 11, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#4a5260'; x.font = '11px sans-serif'; x.fillText('4K DASHCAM', S / 2, 104);
    return done(THREE, c, false);
  }
  /* v19.5: Ma's flat — chapter 4's terrazzo and its grass under the block
     (ch4 makeTerrazzo4 and its v5.30 field, seeded here), and its dusk over
     the block for the window, ch4's daylight stops painted on a dome */
  function makeTerrazzo4(THREE, cnv) {
    const s = 512, [c, x] = cnv(s), r = rng(64);
    x.fillStyle = '#7d766b'; x.fillRect(0, 0, s, s);
    const chips = ['#a49c8e', '#cdc5b4', '#57524a', '#b8a890', '#8d9188'];
    for (let i = 0; i < 3600; i++) {
      x.fillStyle = chips[(r() * chips.length) | 0];
      x.globalAlpha = 0.5 + r() * 0.5;
      const rr = 1 + r() * 3.4;
      x.beginPath(); x.ellipse(r() * s, r() * s, rr, rr * (0.5 + r()), r() * Math.PI, 0, Math.PI * 2); x.fill();
    }
    x.globalAlpha = 1;
    return done(THREE, c, true);
  }
  function makeFlatGrass(THREE, cnv) {
    const [c, x] = cnv(256);
    x.fillStyle = '#3d6a2c'; x.fillRect(0, 0, 256, 256);
    let gs = 0x7F4A7C15 >>> 0;
    const gr = () => { gs = (Math.imul(gs, 1664525) + 1013904223) >>> 0; return gs / 4294967296; };
    const greens = ['#527d33', '#2e5122', '#6a8e3a', '#446d2a'];
    for (let i = 0; i < 4200; i++) {
      const px = gr() * 256, py = gr() * 256, a = (gr() - 0.5) * 1.2, len = 2 + gr() * 5;
      x.strokeStyle = greens[(gr() * greens.length) | 0]; x.lineWidth = 0.6 + gr() * 0.9;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.sin(a) * len, py - Math.cos(a) * len); x.stroke();
    }
    return done(THREE, c, true);
  }
  function makeEveSky(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    // the dome's v runs from the zenith (top) to 0.25 rad under the horizon (bottom); the horizon is 86 % down
    const g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0.00, '#191c33'); g.addColorStop(0.17, '#2a2547'); g.addColorStop(0.36, '#453360');
    g.addColorStop(0.57, '#7e4a5e'); g.addColorStop(0.72, '#b45f4c'); g.addColorStop(0.86, '#e08a4e'); g.addColorStop(1.00, '#c9784a');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makePhoneChant(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#16121c'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#d9a64a'; x.beginPath(); x.arc(S / 2, S * 0.35, 18, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#efe6d2'; for (let i = 0; i < 9; i++) x.fillRect(16, S * 0.6 + i * 3, 96 - (i % 3) * 18, 1.4);
    x.fillStyle = '#d9a64a'; x.fillRect(16, S * 0.9, 96, 3);
    return done(THREE, c, false);
  }

