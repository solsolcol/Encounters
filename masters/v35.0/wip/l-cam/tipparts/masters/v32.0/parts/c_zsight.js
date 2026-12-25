    /* ================================================================ HIS SIGHT HERE (R79, 16 Dec 2026, Chad: "Why does spirit
       vision seem broken in this chapter? Its sound effects is missing, what other effects is missing from spirit vision in
       this chapter? Does it affect all the previous chapters? Check through thoroughly"; R80: "Make sure spirit vision in all
       of the older chapters is not broken or touched in any way"). What the build never laid, read against the code and the
       plan:
       1. ITS SOUNDS: the declaration named u54vison and u54visoff from the first build and neither was ever made (no file, no
          row in the engine's table), so the eye opened and shut in silence. Now the chapter's own copies of episode 4
          chapter 4's, as the last three chapters have theirs, and with them what Spirit Vision had where it began (his
          words of 17 Nov: "its own sounds, ambience and music, the heart rate and its beat rising"): its bed, its music and
          its heart (a_head.js `vision`; the files are episode 4's bytes under this chapter's names, so no other chapter's
          pack or sound changes).
       2. THE STRAIN RING (the plan's 15: "Spirit Vision and its strain ring"; the engine's fifty-ninth seam, as episode 4
          chapter 4 drives it): open, the ring on the eye fills; shut, it empties; red from 0.85, his heart climbing a step
          at a time with it and the picture lagging at the top; full, his sight shuts by itself and is held shut a moment.
       3. THE PATCH (the plan's 9.1 and law 1: "If he opens Spirit Vision there, the eye shows a patch it cannot make clear,
          its ring fills three times as fast, and it shuts by itself with his thought: 'No. Not this one.'"; its 8: "what
          Spirit Vision cannot make out: a patch of the picture that will not come clear"): in the crown, 9 m up, a knot of
          black and dark-red smoke drawn only through his sight, churning, never a figure; the tree's own colours (c_zgame.js
          RBS, its smoke's pictures). Under the tree on the walk in the ring fills three times as fast, and the first time it
          is full his own thought says why.
       Nothing of any other chapter is touched (R80): this part is this chapter's alone, and the engine is not changed */
    const SV54 = { heat: 0, step: 0, hold: 0, said: false, ring: false, t: 0, g: null, blobs: [], puffs: [], c: [0, 0, 0] };
    const SVN = { fill: 18, tree: 3, down: 1 / 2.8, warn: 0.85, holdSecs: 2.5, near: 48 };
    const svRingOn = () => phase === 'amulet' || phase === 'in' || phase === 'fence';
    const _svEye = new THREE.Vector3();
    function svMake54() {
      if (SV54.g || !ctx.spirit || ctx.visionLayer == null) return;
      const C = CROWN[0];
      SV54.c = [C.x, 9.2, C.z];
      let s = 5479; const q = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      SV54.g = new THREE.Group(); SV54.g.name = 'the patch his sight cannot make out (R79)'; SV54.g.visible = false; world.add(SV54.g);
      /* (the vision draws its spirits' picture only while a spirit is registered: the last chapter's R14. The patch's glow is
         one: five soft knots of the tree's dark red inside its smoke, low at the edge, flickering, never a shape) */
      const geo = new THREE.IcosahedronGeometry(1, 2); owned.push(geo);
      for (let i = 0; i < 5; i++) {
        const m = new THREE.Mesh(geo); m.frustumCulled = false; SV54.g.add(m);
        const fx = ctx.spirit(m, { color: RBS.halo, fill: 0.2, rim: 0.45, power: 1.4, flicker: 0.7, xray: 0.5 });
        SV54.blobs.push({ m, fx, ox: (q() - 0.5) * 2.2, oy: (q() - 0.5) * 1.4, oz: (q() - 0.5) * 2.2, r: 0.5 + q() * 0.55, ph: q() * 6.28, f: 0.35 + q() * 0.5 });
      }
      /* its smoke: sprites on the vision's own layer, each LAID ON by its own strength (black lays black on the vision's
         near-white negative), as the last chapter's force was laid (its R24) */
      const sprite = (i, color) => { const m = new THREE.SpriteMaterial({ map: rbWisps[i % 3], color, transparent: true, depthTest: false, depthWrite: false, fog: false });
        m.toneMapped = false; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneFactor; m.blendEquation = THREE.AddEquation;
        m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', '#include <fog_fragment>\n\tgl_FragColor.rgb *= gl_FragColor.a;'); };
        m.customProgramCacheKey = () => 'e5c4 sprite laid by its strength';
        m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneFactor; m.blendEquationAlpha = THREE.AddEquation; m.rotation = q() * Math.PI * 2;
        const sp = new THREE.Sprite(m); sp.layers.set(ctx.visionLayer); sp.frustumCulled = false; sp.visible = false; SV54.g.add(sp); return sp; };
      for (let i = 0; i < 18; i++) SV54.puffs.push({ sp: sprite(i, i % 6 === 5 ? RBS.red : RBS.black), red: i % 6 === 5, u: q() - 0.5, v: q() - 0.5, w: q() - 0.5,
        ph: q() * 6.28, turn: (q() - 0.5) * 1.4, sz: 1.3 + q() * 1.7 });
    }
    svMake54();
    /* (R101, 16 Dec 2026) THE BUILDINGS IN HIS SIGHT: red smoke along the whole outline of the hospital's blocks (HILL54.sil, the
       main block's eaves, sides, ridge and corners, the wing's parapet, the slab's roof and corners), rising off every edge and
       thinning as it climbs, mostly the tree's red with black through it. Laid on the vision's own layer by its own strength,
       as the patch's smoke is (the same program, made here at the build so nothing is compiled on screen), and seen only while
       the fence film holds his sight open on the buildings (c_yfilm.js premF): every puff a pure function of the film's clock,
       so a seek, a skip and a slow phone land on the same picture */
    const PREM = { g: null, puffs: [], auras: [] };
    function premMake54() {
      if (PREM.g || ctx.visionLayer == null || !HILL54.sil || !HILL54.sil.length) return;
      let s = 1015401; const q = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      PREM.g = new THREE.Group(); PREM.g.name = 'the red smoke round the buildings in his sight (R101)'; PREM.g.visible = false; world.add(PREM.g);
      /* (drawn with no depth, as the patch's: the vision's spirit pass keeps none (vision.js: its target has no depth buffer), so
         a wisp is hidden by nothing; the outline therefore holds only points he can see from the stair's foot, b_yhill.js) */
      const sprite = (i, color) => { const m = new THREE.SpriteMaterial({ map: rbWisps[i % 3], color, transparent: true, depthTest: false, depthWrite: false, fog: false });
        m.toneMapped = false; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneFactor; m.blendEquation = THREE.AddEquation;
        m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', '#include <fog_fragment>\n\tgl_FragColor.rgb *= gl_FragColor.a;'); };
        m.customProgramCacheKey = () => 'e5c4 sprite laid by its strength';
        m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneFactor; m.blendEquationAlpha = THREE.AddEquation;
        const sp = new THREE.Sprite(m); sp.layers.set(ctx.visionLayer); sp.frustumCulled = false; sp.visible = false; PREM.g.add(sp); return sp; };
      /* two wisps at each point of the outline, standing ON it and rising off it (taller than wide, turned only a little, so they
         read as smoke going up and never as round blots: the first pictures of build 110 showed red blots scattered over the
         walls and the ground) */
      HILL54.sil.forEach((p, i) => {
        for (let j = 0; j < 2; j++) {
          const red = (i * 2 + j) % 4 !== 3;
          PREM.puffs.push({ sp: sprite(i * 2 + j, red ? RBS.red : RBS.black), red, x: p[0] + (q() - 0.5) * 1.0, y: p[1] + (q() - 0.5) * 0.5, z: p[2] + (q() - 0.5) * 1.0,
            ph: q(), cyc: 2.8 + q() * 2.2, rise: 2.0 + q() * 2.6, w: 1.3 + q() * 1.0, h: 2.8 + q() * 2.0, rot0: (q() - 0.5) * 0.4, turn: 0.06 + q() * 0.1, fl: q() * 6.2832 });
        }
      });
      /* THE GLOW ON THE WALLS THEMSELVES: the hospital's own meshes (b_yhill.js HILL54.blocks) given the vision's glowing
         silhouette in the tree's red, made here at the build and unseen (alpha 0) until his sight reaches them, so the red
         stands along every edge the eye can see of them, the walls' faces dim under it */
      if (ctx.spiritAura && HILL54.blocks) for (const m of HILL54.blocks) {
        const A = ctx.spiritAura(m, { color: RBS.red, fill: 0.0, rim: 1.4, flicker: 0.18, power: 1.7, xray: 0 });
        if (A) { A.set('uAlpha', 0); PREM.auras.push(A); }
      }
    }
    premMake54();
    /* one frame of it: `t` the film's clock, `vr` the vision's radius the film holds (a wisp shows once the wave has passed it,
       as every spirit does, and goes as the wave comes back), `k` its own strength; each wisp born on its edge, rising,
       stretching and thinning, gone at the top of its own cycle; the walls' glow coming up as the wave reaches them and
       breathing a little while it holds */
    function premFrame54(t, vr, k) {
      const g = PREM.g; if (!g) return;
      const on = k > 0.001 && vr > 0.05;
      camera.getWorldPosition(_svEye);
      const near = (() => { let dn = Infinity; for (const p of HILL54.sil) dn = Math.min(dn, Math.hypot(p[0] - _svEye.x, p[1] - _svEye.y, p[2] - _svEye.z)); return dn; })();
      const ga = on ? k * Math.min(1, Math.max(0, (vr - near) / 14)) : 0;
      for (const A of PREM.auras) { A.set('uAlpha', ga > 0.001 ? 1 : 0); A.set('uFill', 0.05 * ga * (0.8 + 0.2 * Math.sin(t * 2.1))); A.set('uRim', (1.0 + 0.5 * Math.sin(t * 1.3)) * ga); }
      g.visible = on;
      if (!on) return;
      for (const P of PREM.puffs) {
        const c = (t / P.cyc + P.ph) % 1, life = Math.sin(Math.PI * Math.min(1, c * 1.25));
        const x = P.x + Math.sin(t * 0.9 + P.ph * 6.2832) * 0.35, y = P.y + c * P.rise, z = P.z + Math.cos(t * 0.8 + P.ph * 6.2832) * 0.35;
        const d = Math.hypot(x - _svEye.x, y - _svEye.y, z - _svEye.z);
        const rev = 1 - Math.min(1, Math.max(0, (d - (vr - 1.5)) / 3.0));
        const a = (P.red ? 0.62 : 0.45) * life * rev * k * (0.85 + 0.15 * Math.sin(t * 2.3 + P.fl));
        const sw = P.w * (0.8 + 0.5 * c), sh = P.h * (0.6 + 0.8 * c);
        /* (a sway about its own lean, never a spin: a turn growing with the film's clock laid them flat like leaves) */
        P.sp.position.set(x, y + sh * 0.4, z); P.sp.scale.set(sw, sh, 1); P.sp.material.rotation = P.rot0 + P.turn * Math.sin(t * 0.7 + P.fl);
        P.sp.material.opacity = Math.max(0, Math.min(1, a)); P.sp.visible = P.sp.material.opacity > 0.004;
      }
    }
    /* one frame of the patch: its knots and its smoke boiling where they are, each revealed by the wave as every spirit is,
       never in the lens */
    function svPatch54(v, wdt) {
      const g = SV54.g; if (!g) return;
      const near = Math.abs(lead.s - RS.tree) < SVN.near && (phase === 'in' || phase === 'fence');
      g.visible = !!(v && v.r > 0.05 && near);
      if (!g.visible) return;
      SV54.t += wdt; const t = SV54.t, [cx, cy, cz] = SV54.c;
      camera.getWorldPosition(_svEye);
      for (const B of SV54.blobs) {
        const w = t * B.f + B.ph;
        B.m.position.set(cx + B.ox + Math.sin(w * 1.3) * 0.45, cy + B.oy + Math.sin(w * 0.9 + 1.7) * 0.35, cz + B.oz + Math.cos(w * 1.1) * 0.45);
        B.m.scale.setScalar(B.r * (0.8 + 0.3 * Math.sin(w * 1.7 + B.ph)));
      }
      for (const P of SV54.puffs) {
        const w = t * 0.5 + P.ph;
        const x = cx + P.u * 3.0 + Math.sin(w * 1.1) * 0.6, y = cy + P.v * 2.0 + Math.sin(w * 0.8 + 2.1) * 0.5, z = cz + P.w * 3.0 + Math.cos(w * 0.9) * 0.6;
        const d = Math.hypot(x - _svEye.x, y - _svEye.y, z - _svEye.z);
        const rev = 1 - Math.min(1, Math.max(0, (d - (v.r - 0.35)) / 0.7)), lens = Math.min(1, Math.max(0, (d - 0.5) / 1.2));
        const a = (P.red ? 0.55 : 0.8) * (0.7 + 0.3 * Math.sin(w * 2.3)) * rev * lens;
        P.sp.position.set(x, y, z); P.sp.scale.setScalar(P.sz * (0.85 + 0.25 * Math.sin(w * 1.4))); P.sp.material.rotation += P.turn * wdt;
        P.sp.material.opacity = Math.max(0, Math.min(1, a)); P.sp.visible = P.sp.material.opacity > 0.004;
      }
    }
    /* every frame of play (storyTick): the strain, the heart, the shut, the ring, the patch */
    function svTick54(wdt) {
      if (!kit || !kit.vision) return;
      const v = kit.vision(); if (!v) return;
      const live = getState() === 'play' && svRingOn();
      const open = !!v.on && !v.held;
      const tree = phase === 'in' && underTree(lead.s);
      if (live) SV54.heat = Math.max(0, Math.min(1, SV54.heat + (open ? (tree ? SVN.tree : 1) / SVN.fill : -SVN.down) * wdt));
      const step = SV54.heat >= 1 ? 3 : SV54.heat >= 0.75 ? 2 : SV54.heat >= 0.45 ? 1 : 0;
      if (open && live && step !== SV54.step) {
        SV54.step = step;
        if (kit.pulse) kit.pulse(step === 3 ? { bpm: 168, secs: 1.2, erratic: 0.5 } : step === 2 ? { bpm: 148, secs: 2 } : step === 1 ? { bpm: 132, secs: 2.5 } : { bpm: 118, secs: 2.4 });
        if (kit.smear) kit.smear(step === 3 ? 0.45 : 0, { secs: 0.6 });
      } else if (!open && SV54.step) { SV54.step = 0; if (kit.smear) kit.smear(0, { secs: 0.8 }); }
      /* full: his sight shuts by itself and is held shut a moment (a press of the eye meanwhile says why: the sheet's
         hud.visionHeld); under the tree, the first time, his own thought says it */
      if (open && live && SV54.heat >= 1) {
        kit.vision(false); kit.vision({ lock: true }); SV54.hold = SVN.holdSecs;
        if (tree && !SV54.said) { SV54.said = true; say('zv54i10'); }
      }
      if (SV54.hold > 0 && (SV54.hold -= wdt) <= 0) { SV54.hold = 0; if (kit.vision().held) kit.vision(null); }
      if (kit.visionStrain) {
        if (live) { kit.visionStrain(SV54.heat, { warn: SVN.warn }); SV54.ring = true; }
        else if (SV54.ring) { kit.visionStrain(null); SV54.ring = false; }
      }
      svPatch54(v, wdt);
    }
    function svReset54() {
      SV54.heat = 0; SV54.step = 0; SV54.hold = 0; SV54.said = false; SV54.t = 0;
      if (kit && kit.visionStrain && SV54.ring) kit.visionStrain(null);
      SV54.ring = false;
      if (SV54.g) { SV54.g.visible = false; for (const P of SV54.puffs) { P.sp.visible = false; P.sp.material.opacity = 0; } }
      /* (R101's smoke and glow) */
      if (PREM.g) { PREM.g.visible = false; for (const P of PREM.puffs) { P.sp.visible = false; P.sp.material.opacity = 0; } }
      for (const A of PREM.auras) A.set('uAlpha', 0);
      PRM.held = false;
    }
