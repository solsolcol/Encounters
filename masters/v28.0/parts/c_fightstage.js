
    /* ================================================================ THE CLEANSING IN THE CHAPTER (masters/v28.0/parts/c_fightstage.js)
       The tracker's M8: the tag-team fight of docs/V28.0-FIGHT.md played in third person on the engine's tag mode (seams 60
       to 65, docs/V28.0-SEAMS.md). THE RULES ARE NOT HERE: every rule is FIGHT's (c_fightrules.js, the one table and the
       one step that tools/probes/fightsim.mjs plays ten thousand times), and this part only DRIVES them and DRAWS and SOUNDS
       what they answer (v8.7: what is played and what is tested are one function). Per frame of the mode:
         1. what the engine moved (the played one, by the stick, on the court's blockers) is handed to the rules as a walk
            from where the rules last had him, so the rules' own walk (their court, and his teacher kept out of his cage)
            is the one that holds; where the rules stop a step, the body is set back to where they stopped it;
         2. the one press the engine told this frame (`onAct`), a pick, and the engine's own sanity after its guards;
         3. FIGHT.step on the mode's own clock (wall time while the mode is live, a tenth at most a frame: the engine's);
         4. its events drawn and sounded (the manifest's map, masters/v28.0/sound/manifest.json), its lines said and
            captioned, its costs paid through kit.award as a minigame's (a worn piece guards here too, v14.13);
         5. the screen from FIGHT.hud (each act's face, ring, ask and lock) and FIGHT.need (the pulse, the marks).
       The one not played is moved by the rules (his teacher's own walk back beside him), through kit.tagPlace.
       COLOURS (the plan's 11): gold is Grandmaster Pho's alone (his shoulders, the golden shockwave); ruby the Naga stick's
       fire; violet the student's cage, his bubbles and his lend; the nine black with a pale edge. Nothing here adds a light
       (v9.4, v15.1): every glow is painted (additive cards and discs). THE SOUNDS are worldSfx one-shots and loops the part
       holds itself, every name a literal (build.py gives a sound to this chapter's pack only by its quoted name); a loop
       is held by a gain this frame renews: when the frame stops (a menu, the loss card, a film, a hidden tab) each loop
       goes quiet by itself within half a second, and comes back with the frame (the plan's 6.1: "every sound of the fight
       stops and starts with it"). M7 is five stems of one loop started in ONE instant (all five or none), so they stay in
       step for as long as the fight lasts; each brought up or down over 0.4 s (the manifest's rule). */
    const FN5 = (typeof FIGHT !== 'undefined' && FIGHT && FIGHT.NUM) || {};
    /* the court's frame (c_cast.js COURT5: local x across, z down the court; the house's face at local z -3.0) */
    const fsW = (lx, lz) => courtWorld(lx, lz);
    /* (R43: the things on the court as the fight is made, in its frame, for the Prai to go round: the bag and the reel where
       the rite sets them down (RITE), the slippers where they stand; each with its disc. c_fightrules.js NUM.props has the
       same numbers for the simulation) */
    function fsProps() {
      const lc = (x, z) => [COURT5.x - x, COURT5.z - z], out = [];
      out.push(lc(RITE.bag.x, RITE.bag.z).concat(0.22), lc(RITE.reel.x, RITE.reel.z).concat(0.12));
      const sl = things.slippers; if (sl) out.push(lc(sl.position.x, sl.position.z).concat(0.18));
      return out.map(a => a.map(v => +v.toFixed(3)));
    }
    const fsL = (wx, wz) => ({ x: COURT5.x - wx, z: COURT5.z - wz });
    /* which of the rules' acts each body's buttons carry (FIGHT.SLOT), and the engine's id for each */
    /* (R62, 23 Nov 2026: Master Zavier's SMELL is no longer a button: it goes out by itself, FIGHT's smellTick) */
    const FS_ACT = { flame: 'FIRE', shock: 'SHOCKWAVE', bag: 'BAG', bind: 'BIND', lend: 'LEND' };
    const FS_ID = { pho: { main: 'flame', second: 'shock', third: 'bag' }, zavier: { main: 'bind', third: 'lend' } };
    /* (R110, 24 Nov 2026: Chad, "improve how the icons of the ability buttons look like. They look way too basic. Maybe
       generate the icons so they look like diablo style ability icons": each act's button filled with its own painted icon
       (masters/v28.0/keys.py, the fight's ability icons), its word laid low over it, as TOGETHER's painting is (the
       seventy-fourth seam), each key declared in the chapter's assets as TOGETHER's is. R116/R117 (the same evening: "They
       look like ai slop icons and not true diablo style icons", then "Actually diablo isnt a good example, world of warcraft
       icons are better"): painted again in that manner, a small painting filling the whole tile in its spell's colour) */
    const FS_ART = { flame: 'p5icofire', shock: 'p5icoshock', bag: 'p5icobag', bind: 'p5icobind', lend: 'p5icoshield' };
    const FS_SLOT = { flame: 'main', shock: 'second', bag: 'third', bind: 'main', lend: 'third' };
    /* the controller: one per fight (fightBegin makes it; fightReset puts it all back) */
    const FS5 = { on: false, st: null, mode: false, brief: false, live: false, lastT: 0, q: null, pick: null, run: 0, wall: 0, hitQ: [],
                  last: { pho: null, zav: null }, faceTo: { pho: null, zavier: null }, faceT: { pho: 0, zavier: 0 }, wonAt: -1, done: false,
                  hudSig: '', obj: null, objKey: '', objStep: 0, objTxt: null, objAt: 0, film: false, losses: 0, rand: null, fallback: false, lit: 0, flare: 0, drainSnd: 0,
                  reached: 0, chillK: -1, swNeed: false, stemsOn: false, lastLine: '', heard: [], log: [], act: null, actN: 0, waits: {},
                  pulled: false };   // (R46: the end's lens pulled back, c_cast.js PULL5, as last asked of the engine)

    /* ---------------------------------------------------------------- THE PICTURES THE FIGHT PAINTS (all painted light) */
    const fsCanvas = (n) => { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d')]; };
    /* a soft round light, white at its heart */
    const fsDot = (() => { const [c, x] = fsCanvas(128); const g = x.createRadialGradient(64, 64, 0, 64, 64, 63);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,0.85)'); g.addColorStop(0.5, 'rgba(255,255,255,0.28)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    /* a thin ring of light (the tired one's closing ring, the smell's ripple) */
    const fsRingTex = (() => { const [c, x] = fsCanvas(256); const g = x.createRadialGradient(128, 128, 104, 128, 128, 127);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.45, 'rgba(255,255,255,1)'); g.addColorStop(0.62, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 256); return tex(done(THREE, c, false)); })();
    /* the golden shockwave: one ring like a wheel with its spokes (the plan's 11) */
    const fsWheelTex = (() => { const [c, x] = fsCanvas(512); x.translate(256, 256);
      const g = x.createRadialGradient(0, 0, 200, 0, 0, 255); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,1)'); g.addColorStop(0.75, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, 255, 0, Math.PI * 2); x.fill();
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, sg = x.createLinearGradient(0, 0, Math.cos(a) * 240, Math.sin(a) * 240);
        sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.55, 'rgba(255,255,255,0.05)'); sg.addColorStop(1, 'rgba(255,255,255,0.6)');
        x.strokeStyle = sg; x.lineWidth = 7; x.beginPath(); x.moveTo(Math.cos(a) * 60, Math.sin(a) * 60); x.lineTo(Math.cos(a) * 238, Math.sin(a) * 238); x.stroke(); }
      return tex(done(THREE, c, false)); })();
    /* a dark cloud of smell (the shown one rising out of it, a stale one left where it was), its edge a sour green */
    const fsSmokeTex = (() => { const [c, x] = fsCanvas(128), r = rng(28581);
      for (let i = 0; i < 26; i++) { const px = 64 + (r() - 0.5) * 50, py = 64 + (r() - 0.5) * 50, q = 14 + r() * 26, g = x.createRadialGradient(px, py, 0, px, py, q);
        g.addColorStop(0, 'rgba(255,255,255,0.32)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(px - q, py - q, q * 2, q * 2); }
      return tex(done(THREE, c, false)); })();
    const FS_COL = { ruby: 0xff2a4a, rubyCore: 0xffe2d6, gold: 0xffc860, violet: 0x9b6bff, sour: 0x8fa070, dark: 0x0b0d10, pale: 0xdfe4f0 };
    const fsSpriteMat = (col, add = true) => { const m = new THREE.SpriteMaterial({ map: fsDot, color: col, transparent: true, opacity: 0, depthWrite: false,
      blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false, toneMapped: false }); mats.push(m); return m; };
    const fsGroundMat = (map, col, add = true) => { const m = new THREE.MeshBasicMaterial({ map, color: col, transparent: true, opacity: 0, depthWrite: false,
      blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); mats.push(m); return m; };
    const fsQuad = (() => { const q = new THREE.PlaneGeometry(1, 1); q.rotateX(-Math.PI / 2); owned.push(q); return q; })();
    const FSG = new THREE.Group(); FSG.name = 'the cleansing'; FSG.visible = false; world.add(FSG);
    const fsSprite = (col, add, ro = 5) => { const s = new THREE.Sprite(fsSpriteMat(col, add)); s.visible = false; s.renderOrder = ro; FSG.add(s); return s; };
    const fsGround = (map, col, add, y = 0.014) => { const m = new THREE.Mesh(fsQuad, fsGroundMat(map, col, add)); m.visible = false; m.position.y = y; m.renderOrder = 2; FSG.add(m); return m; };

    /* THE FIREBALLS (R25, Chad: "make the fireball look more like a real orange flaming fireball, think diablo style"): a
       FLAME, not a light. A white-gold heart in a body of orange fire whose edge licks and tears in a moving noise, its
       tongues streaming back along the flight into a tail of fire: one card facing the lens, drawn by its own shader and
       laid along the flight AS THE LENS SEES IT (fsFlameLay: a ball coming at the lens is round, one going across shows
       its whole tail). Round it a soft orange halo, and an orange glow on the paving under it; behind it a short trail of
       fire, embers shed (most rising, as hot things rise; the brightest falling) and a thin smoke left in the air; a flare
       and a spit of sparks at the Naga's mouth as it is let go; and where it lands a BURST: a white flash, a roiling ball of
       fire swelling and thinning (the same shader, round), embers and smoke, a ring of light along the paving and a scorch
       that fades. Orange, the Naga stick's ruby only at the fire's outer tips and in a few embers (the plan's 11: the
       stick's fire; gold stays his alone). It still rises over whoever stands between (never across a person), lower than
       before: a fireball's flight, not a lob. Four in the air at most (his own, and his teacher's when he is not played) */
    const FS_FIRE = { core: 0xfff3cf, yel: 0xffc23a, orange: 0xff7417, deep: 0xff4a0e, ember: 0xffa640, smoke: 0x2e2119, scorch: 0x050302 };
    /* (R94: the simulated smoke's colour where it is fully lit, drawn as this hex (no colour conversion: the flipbook's shader
       writes its colour as it stands), shaded down to 0.28 of it in its own shadow: a warm smoke-grey that reads against the
       yard's night wall both lighter and darker, where the first build's near-black smoke was lost on it) */
    const FX_SMOKE_HEX = 0x5a4d43;
    const FS_FLAME_FS = [
      'varying vec2 vUv; uniform float uT, uA, uW, uL, uSeed, uRound, uFlow;',
      'float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
      'float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
      '  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y); }',
      'float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }',
      'void main(){',
      /* (in the head's radii from the head's centre, +y the way it flies; the tail's length behind it) */
      '  float r = 0.5 * uW, tl = max(0.0, uL - uW) / max(r, 1e-4);',
      '  vec2 q = ((vUv - 0.5) * vec2(uW, uL) - vec2(0.0, 0.5 * uL - r)) / max(r, 1e-4);',
      '  float al = clamp(-q.y / max(tl, 1e-3), 0.0, 1.0);',
      '  float w = 0.62 * pow(1.0 - al, 0.85) + 0.02;',
      '  float d = q.y >= 0.0 || uRound > 0.5 ? length(q) / 0.62 : (q.y < -tl ? 9.0 : abs(q.x) / w + 0.3 * al);',
      /* (the flames flow back along the flight: the noise drawn along it on the clock; a finer one flickers the heat) */
      '  float n = fbm(vec2(q.x * 1.7 + uSeed, q.y * 1.15 + uT * uFlow)), n2 = fbm(vec2(q.x * 3.6 - uT * 1.1, q.y * 2.6 + uT * uFlow * 1.7) + uSeed * 1.9);',
      /* (tongues: a finer noise across the flame, drawn back along it, tearing its edge the more the further back) */
      '  float n3 = vn(vec2(q.x * 6.0 + uSeed * 3.1, q.y * 2.0 + uT * uFlow * 2.3));',
      '  float shape = 1.0 - smoothstep(0.45, 1.1, d + (n - 0.5) * 1.45 + (n3 - 0.5) * (0.25 + 0.6 * al));',
      '  float heat = shape * (1.0 - 0.6 * al) * (0.55 + 0.9 * n2);',
      '  float core = uRound > 0.5 ? 0.0 : exp(-dot(q, q) * 11.0);',
      '  vec3 c = mix(vec3(0.62, 0.05, 0.03), vec3(1.0, 0.30, 0.04), smoothstep(0.08, 0.42, heat));',
      '  c = mix(c, vec3(1.0, 0.62, 0.10), smoothstep(0.42, 0.72, heat));',
      '  c = mix(c, vec3(1.0, 0.94, 0.74), clamp(smoothstep(0.72, 1.0, heat) + core * 0.85, 0.0, 1.0));',
      '  float a = clamp(shape * (0.28 + 0.95 * heat) + core * 0.9, 0.0, 1.0) * uA;',
      '  if (a < 0.003) discard;',
      '  gl_FragColor = vec4(c, a); }'].join('\n');
    const fsFlameGeo = (() => { const g = new THREE.PlaneGeometry(1, 1); owned.push(g); return g; })();
    function fsFlame(round = false, ro = 6) {
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
        uniforms: { uT: { value: 0 }, uA: { value: 0 }, uW: { value: 0.5 }, uL: { value: 0.5 }, uSeed: { value: 0 }, uRound: { value: round ? 1 : 0 }, uFlow: { value: round ? -3.5 : 6.5 } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: FS_FLAME_FS });
      mats.push(m); const me = new THREE.Mesh(fsFlameGeo, m); me.visible = false; me.renderOrder = ro; me.frustumCulled = false; FSG.add(me); return me;
    }
    /* a flame card at x, facing the lens, its head there and its tail streaming back against `dir` as the lens sees it
       (`dir` a unit; a flight straight at the lens leaves it round); W its head's width, `tail` the most its tail runs */
    const _fbF = new THREE.Vector3(), _fbX = new THREE.Vector3(), _fbY = new THREE.Vector3(), _fbZ = new THREE.Vector3(), _fbC = new THREE.Vector3(), _fbM = new THREE.Matrix4();
    function fsFlameLay(me, x, dir, W, tail) {
      camera.getWorldPosition(_fbC); _fbF.subVectors(x, _fbC); const fl = _fbF.length(); if (fl < 1e-4) return; _fbF.multiplyScalar(1 / fl);
      _fbY.copy(dir).addScaledVector(_fbF, -dir.dot(_fbF)); const vp = _fbY.length();
      if (vp < 1e-3) { _fbY.set(0, 1, 0).addScaledVector(_fbF, -_fbF.y); if (_fbY.lengthSq() < 1e-8) _fbY.set(0, 0, 1); _fbY.normalize(); } else _fbY.multiplyScalar(1 / vp);
      _fbZ.copy(_fbF).negate(); _fbX.crossVectors(_fbY, _fbZ).normalize(); _fbY.crossVectors(_fbZ, _fbX);
      const L = W + tail * Math.min(1, vp);
      _fbM.makeBasis(_fbX, _fbY, _fbZ); me.quaternion.setFromRotationMatrix(_fbM);
      /* (R94: a card may be wider than its head, `uS` head radii either side, and reach `uFr` radii ahead of it: the
         simulated head's card, so its flames and glow thin away inside the card and are never cut by the card's sides; a
         card without them is laid exactly as before) */
      const U = me.material.uniforms, sd = U.uS ? U.uS.value : 1, fr = U.uFr ? U.uFr.value : 1;
      if (sd === 1 && fr === 1) { me.position.copy(x).addScaledVector(_fbY, -(L - W) / 2); me.scale.set(W, L, 1); }
      else { const r = W / 2; me.position.copy(x).addScaledVector(_fbY, 0.5 * (fr * r - L + r)); me.scale.set(2 * sd * r, fr * r + L - r, 1); }
      U.uW.value = W; U.uL.value = L;
    }
    const FS_TRAIL = 6;
    const fsBalls = [0, 1, 2, 3].map((i) => ({ on: false, flame: fsFlame(false, 6), core: fsSprite(FS_FIRE.core, true, 7), glow: fsSprite(FS_FIRE.orange, true, 6), halo: fsSprite(FS_FIRE.deep, true, 5),
      trail: Array.from({ length: FS_TRAIL }, () => fsSprite(FS_FIRE.orange, true, 5)), pool: fsGround(fsDot, FS_FIRE.orange, true, 0.016),
      a: new THREE.Vector3(), b: new THREE.Vector3(), d: new THREE.Vector3(), t: 0, T: 0.7, ai: false, id: 0, hist: [], smokeT: 0, seed: 3.1 * i + 0.7 }));
    /* where it lands: the white flash and the roiling ball of fire (fire's), the light along the paving, and the scorch
       left under it (painted dark, fading over 2.4 s) */
    const fsBlooms = [0, 1, 2, 3].map(() => ({ on: false, s: fsSprite(FS_FIRE.orange, true, 6), g: fsGround(fsDot, FS_FIRE.orange, true, 0.017), t: 0, col: FS_FIRE.orange, k: 1,
      fire: false, y: 1.3, ball: fsFlame(true, 7), flash: fsSprite(FS_FIRE.core, true, 8) }));
    const fsScorches = [0, 1, 2, 3].map(() => { const m = fsGround(fsDot, FS_FIRE.scorch, false, 0.0155); return { m, t: -1, k: 1 }; });
    /* THE FIRE'S SMOKE: soft dark puffs left in the air behind a ball and rising from where it lands (dealt from twenty-
       four; the oldest goes) */
    const fsSmokes = Array.from({ length: 24 }, () => { const m = new THREE.SpriteMaterial({ map: fsSmokeTex, color: FS_FIRE.smoke, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false }); mats.push(m);
      const s = new THREE.Sprite(m); s.visible = false; s.renderOrder = 4; FSG.add(s); return { s, t: -1, T: 1, s0: 0.1, s1: 0.5, a: 0.3, vy: 0.2, rot: 0 }; });
    let fsSmokeI = 0;
    function fsSmoke(x, y, z, o = {}) { const P = fsSmokes[fsSmokeI++ % fsSmokes.length], r = FS5.srand || Math.random;
      P.t = 0; P.T = o.life || 0.9; P.s0 = o.s0 || 0.12; P.s1 = o.s1 || 0.5; P.a = o.a != null ? o.a : 0.3; P.vy = o.vy != null ? o.vy : 0.25; P.rot = (r() - 0.5) * 1.2;
      P.s.material.color.setHex(o.col != null ? o.col : FS_FIRE.smoke);
      if (P.fx) P.fx.material.uniforms.uSm.value.setHex(o.col != null ? o.col : FX_SMOKE_HEX, THREE.LinearSRGBColorSpace);
      P.s.position.set(x, y, z); P.s.material.rotation = r() * Math.PI * 2; P.s.visible = true; }
    /* the flare at the Naga's mouth as a ball is let go */
    const fsFlares = [0, 1].map(() => ({ s: fsSprite(FS_FIRE.yel, true, 8), t: -1 }));
    function fsFlare(p, k = 1) { const F = fsFlares.find(f => f.t < 0) || fsFlares[0]; F.t = 0; F.k = k; F.s.position.copy(p); }
    /* R94 (Chad, 24 Nov 2026, his pick "Full upgrade": real fire, smoke and energy made in Blender as moving pictures, with
       glow, heat shimmer, sparks, light on the ground and trails; a hit given a split-second freeze, a shake, a flash, the
       phone's buzz and the Prai recoiling, in layered sounds; Grandmaster Pho's fire first). THE FIRE'S PICTURES: three
       flipbooks SIMULATED (Mantaflow) and rendered (Cycles) in Blender on the rented GPU box (tools/fx/flipsim.py and
       flippack.py; masters/v28.0/fx/make.sh every number): the fireball's head (a seamless loop of 64 frames), the burst
       where it lands (64 frames, once) and a puff of smoke (64 frames, once). Each a picture of 8 x 8 frames whose four
       channels are DATA, never a colour: R the fire's heat, G the smoke's sunlit shade, B the fire's glow (its heat blurred
       wide), A the smoke's cover. Drawn premultiplied (the smoke darkens what is behind it, the fire adds its light through
       a ramp of the chapter's colours: Pho's orange here), two frames blended so it never steps. A picture is read raw
       (premultiplyAlpha none: a browser's premultiplying would wipe the heat wherever the smoke is thin). Until they land
       the drawn fire stands (FS_FLAME_FS, the sprites' smoke), so a failed download costs the upgrade, never the fire; the
       curtain waits for them (parsePend), and each rides its materials as `fxAtlas` so the engine's warm (warmWorld, which
       uploads every texture a material holds) has it on the chip before the black lifts. */
    /* (the head's key is `head`, never the quoted word for fire: that is chapter 1's sound's name, and a chapter that names
       another's sound in quotes makes it everyone's download: the assembler refuses it) */
    const FX_KEYS = { head: 'fx5fire', burst: 'fx5burst', smoke: 'fx5smoke' };
    /* (each picture's own frame: where its emitter stands in it and its radius, as flipsim.py's camera has it: the fire's
       ortho 1.30 m about z 0.28 (its ball of 0.20 m at 0.285 up), the burst's 2.60 m about z 0.45 (its emitter at 0.327 up,
       swelling from 0.14 m), the smoke's 1.60 m about z 0.30 (0.3125 up, from 0.10 m); `m` the picture's side in metres) */
    const FX_FRAME = { head: { ox: 0.5, oy: 0.2846, r: 0.1538, m: 1.30 }, burst: { ox: 0.5, oy: 0.3269, r: 0.0538, m: 2.60 }, smoke: { ox: 0.5, oy: 0.3125, r: 0.0625, m: 1.60 } };
    const FX5 = { head: null, burst: null, smoke: null, mats: { head: [], burst: [], smoke: [] }, grab: true, grabErr: 0 };
    const FX_DUMMY = tex(new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1)); FX_DUMMY.needsUpdate = true;
    for (const k of Object.keys(FX_KEYS)) {
      const key = FX_KEYS[k]; if (!have(key)) continue; parsePend++;
      assetBytes(key, true).then(b => createImageBitmap(new Blob([b], { type: 'image/png' }), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }))
        .then(bmp => { if (!alive) { try { bmp.close(); } catch (e) { /* gone */ } return; }
          const t = tex(new THREE.Texture(bmp)); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.premultiplyAlpha = false;
          t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
          t.needsUpdate = true; FX5[k] = t; for (const m of FX5.mats[k]) { m.uniforms.uMap.value = t; m.fxAtlas = t; } })
        .catch(err => console.warn('R94: the fire\'s picture ' + key + ' did not arrive (the drawn fire stands)', err))
        .finally(() => { setTimeout(() => { parsePend--; }, 0); });
    }
    /* (a ramp of five colours over the heat: 0, a quarter, a half, three quarters, 1) */
    const FX_RAMP = {
      orange: [0x000000, 0x8a1006, 0xff5a0c, 0xffa52a, 0xfff2cf].map(h => new THREE.Color(h)),
      gold: [0x000000, 0x7a4a08, 0xffb43a, 0xffdc82, 0xfffaeb].map(h => new THREE.Color(h)),
      violet: [0x000000, 0x3a1a8a, 0x8a5cff, 0xc4a8ff, 0xf6f0ff].map(h => new THREE.Color(h)),
      pale: [0x000000, 0x24304a, 0x7fa0d8, 0xc8daf6, 0xf6fbff].map(h => new THREE.Color(h))
    };
    const FX_FS = [
      'varying vec2 vUv; varying float vD; uniform sampler2D uMap; uniform float uF, uN, uC, uLoop, uA, uHeat, uSmoke, uGlow, uMode, uW, uL, uRot, uTail, uR, uS, uFr;',
      'uniform vec2 uO; uniform vec3 uK0, uK1, uK2, uK3, uK4, uSm;',
      'vec4 cell(float f, vec2 p){ float cx = mod(f, uC), cy = floor(f / uC + 1e-3); return texture2D(uMap, (vec2(cx, cy) + vec2(p.x, 1.0 - p.y)) / uC); }',
      'vec3 ramp(float t){ return t < 0.25 ? mix(uK0, uK1, t * 4.0) : t < 0.5 ? mix(uK1, uK2, t * 4.0 - 1.0) : t < 0.75 ? mix(uK2, uK3, t * 4.0 - 2.0) : mix(uK3, uK4, clamp(t * 4.0 - 3.0, 0.0, 1.0)); }',
      'void main(){',
      '  vec2 p;',
      /* (the fireball's head: fsFlameLay's card in the head's radii from its centre, +y the way it flies; in the picture the
         fire rises from its emitter (uO, uR a head's radius): ahead of the head at one scale, behind it the plume pressed or
         stretched to end where the card's tail ends) */
      '  if (uMode > 0.5) {',
      '    float r = 0.5 * uW, tl = max(0.0, uL - uW) / max(r, 1e-4), cl = uFr * r + uL - r, off = 0.5 * (uFr * r - uL + r);',
      '    vec2 q = ((vUv - 0.5) * vec2(2.0 * uS * r, cl) + vec2(0.0, off)) / max(r, 1e-4);',
      '    float g = q.y < 0.0 ? uTail / (1.0 + tl) : 1.0;',
      '    p = vec2(uO.x + q.x * uR, uO.y - q.y * uR * g);',
      '  } else {',
      '    vec2 d = vUv - 0.5; float c = cos(uRot), s = sin(uRot); p = vec2(c * d.x - s * d.y, s * d.x + c * d.y) + 0.5;',
      '  }',
      '  if (p.x < 0.004 || p.x > 0.996 || p.y < 0.004 || p.y > 0.996) discard;',
      '  float f0 = floor(uF), k = uF - f0, f1 = f0 + 1.0;',
      '  if (uLoop > 0.5) { f0 = mod(f0, uN); f1 = mod(f1, uN); } else { f0 = clamp(f0, 0.0, uN - 1.0); f1 = clamp(f1, 0.0, uN - 1.0); }',
      '  vec4 a = mix(cell(f0, p), cell(f1, p), k);',
      '  float h = a.r, cov = clamp(a.a * uSmoke, 0.0, 1.0);',
      /* (a frame's edges thinned away, so nothing of a neighbour's frame and no cut where the simulation left the picture
         shows; the head's plume thinned over the last sixth of its way, where it rose out of the picture) */
      '  float e = smoothstep(0.0, 0.035, min(min(p.x, 1.0 - p.x), min(p.y, 1.0 - p.y))) * (uMode > 0.5 ? smoothstep(0.995, 0.8, p.y) : 1.0);',
      '  cov *= e;',
      '  vec3 fire = (ramp(h) * pow(h, 1.25) * uHeat + ramp(0.55) * (a.b * a.b) * uGlow) * e;',
      '  vec3 col = uSm * (0.28 + 0.72 * a.g * a.g) * cov + fire;',
      '  if (col.r + col.g + col.b + cov < 0.003) discard;',
      '  float nf = uA * smoothstep(0.6, 2.2, vD);',
      '  gl_FragColor = vec4(col * nf, cov * nf); }'].join('\n');
    /* (vD the depth from the lens: build 73's photographs had a puff of the wheel's dust a metre from the lens drawn as a grey
       smear over a sixth of the screen; a card thins away inside 2.2 m of it) */
    const FX_VS = 'varying vec2 vUv; varying float vD; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }';
    const fxGeo = (() => { const g = new THREE.PlaneGeometry(1, 1); owned.push(g); return g; })();
    function fxMat(kind, o = {}) {
      const R = FX_RAMP[o.ramp || 'orange'], F = FX_FRAME[kind];
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false,
        blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
        blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
        uniforms: { uMap: { value: FX5[kind] || FX_DUMMY }, uF: { value: 0 }, uN: { value: 64 }, uC: { value: 8 }, uLoop: { value: kind === 'head' ? 1 : 0 },
          uA: { value: 0 }, uHeat: { value: o.heat != null ? o.heat : 1.5 }, uSmoke: { value: o.smoke != null ? o.smoke : 1 }, uGlow: { value: o.glow != null ? o.glow : 0.5 },
          uMode: { value: o.head ? 1 : 0 }, uW: { value: 0.5 }, uL: { value: 0.5 }, uRot: { value: 0 }, uTail: { value: o.tail != null ? o.tail : 3.4 }, uR: { value: o.r != null ? o.r : F.r * 1.3 },
          uS: { value: o.side || 1 }, uFr: { value: o.front || 1 },
          uO: { value: new THREE.Vector2(F.ox, F.oy) }, uK0: { value: R[0] }, uK1: { value: R[1] }, uK2: { value: R[2] }, uK3: { value: R[3] }, uK4: { value: R[4] },
          uSm: { value: new THREE.Color().setHex(o.sm != null ? o.sm : FX_SMOKE_HEX, THREE.LinearSRGBColorSpace) } },
        vertexShader: FX_VS, fragmentShader: FX_FS });
      if (FX5[kind]) m.fxAtlas = FX5[kind];
      mats.push(m); FX5.mats[kind].push(m); return m;
    }
    /* (R94 E3: a flipbook's ramp changed at run time: one burst card is a fire's or an energy's) */
    function fxRampSet(m, name) { const R = FX_RAMP[name] || FX_RAMP.orange, U = m.uniforms; U.uK0.value = R[0]; U.uK1.value = R[1]; U.uK2.value = R[2]; U.uK3.value = R[3]; U.uK4.value = R[4]; }
    function fxCard(kind, o = {}, ro = 6) { const me = new THREE.Mesh(fxGeo, fxMat(kind, o)); me.visible = false; me.renderOrder = ro; me.frustumCulled = false; FSG.add(me); return me; }
    const fxOn = (kind) => !!FX5[kind];
    /* (a card facing the lens whole: the burst's and the smoke's) */
    const _fxQ = new THREE.Quaternion();
    function fxFace(me) { camera.getWorldQuaternion(_fxQ); me.quaternion.copy(_fxQ); }
    /* R94 E3: A RING OF FLAME. The head's simulated flames stood side by side round an open cylinder: two rows of them half a
       flame apart, each flame at its own place in the loop (so the ring shows no seam and no flame twice), the fire's light
       only (no smoke: light added), coloured through the ramp it is given. The golden shockwave's rim going out, the gold
       gathering round Grandmaster Pho, LEND's violet rising round him, and TOGETHER's gold and violet round the two of them.
       Its picture is the fireball's head (FX5.head), so it waits for the same file and costs no other */
    const FX_RING_FS = [
      'varying vec2 vUv; varying float vD, vF; uniform sampler2D uMap; uniform float uF, uN, uC, uA, uHeat, uGlow, uTiles, uY0, uY1, uFres;',
      'uniform vec2 uNear; uniform vec3 uK0, uK1, uK2, uK3, uK4;',
      'vec4 cell(float f, vec2 p){ float cx = mod(f, uC), cy = floor(f / uC + 1e-3); return texture2D(uMap, (vec2(cx, cy) + vec2(p.x, 1.0 - p.y)) / uC); }',
      'vec3 ramp(float t){ return t < 0.25 ? mix(uK0, uK1, t * 4.0) : t < 0.5 ? mix(uK1, uK2, t * 4.0 - 1.0) : t < 0.75 ? mix(uK2, uK3, t * 4.0 - 2.0) : mix(uK3, uK4, clamp(t * 4.0 - 3.0, 0.0, 1.0)); }',
      'vec3 flame(float sh){ float xi = vUv.x * uTiles + sh, ti = floor(xi), fx = fract(xi);',
      '  float f = uF + ti * 9.0 + sh * 26.0, f0 = mod(floor(f), uN), f1 = mod(f0 + 1.0, uN), k = fract(f);',
      '  vec2 p = vec2(0.3 + 0.4 * fx, mix(uY0, uY1, vUv.y));',
      '  vec4 a = mix(cell(f0, p), cell(f1, p), k);',
      '  return (ramp(a.r) * pow(a.r, 1.25) * uHeat + ramp(0.55) * (a.b * a.b) * uGlow) * sin(3.14159 * fx) * smoothstep(0.995, 0.8, p.y); }',
      'void main(){ vec3 c = (flame(0.0) + flame(0.5)) * smoothstep(0.0, 0.2, vUv.y) * mix(1.0, 0.1 + 0.9 * vF * vF, uFres) * smoothstep(uNear.x, uNear.y, vD);',
      '  if (c.r + c.g + c.b < 0.003) discard;',
      '  gl_FragColor = vec4(c * uA, 0.0); }'].join('\n');
    const FX_RING_VS = 'varying vec2 vUv; varying float vD, vF; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; vec3 n = normalize(normalMatrix * normal); vF = 1.0 - abs(dot(n, normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }';
    const fxRingGeo = (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 64, 1, true); g.translate(0, 0.5, 0); owned.push(g); return g; })();
    function fxRing(ramp, o = {}) {
      const R = FX_RAMP[ramp];
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide,
        blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
        blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
        uniforms: { uMap: { value: FX5.head || FX_DUMMY }, uF: { value: 0 }, uN: { value: 64 }, uC: { value: 8 }, uA: { value: 0 },
          uHeat: { value: o.heat || 1.2 }, uGlow: { value: o.glow != null ? o.glow : 0.5 }, uTiles: { value: o.tiles || 24 },
          uY0: { value: o.y0 != null ? o.y0 : 0.2 }, uY1: { value: o.y1 || 0.98 }, uFres: { value: o.fres || 0 }, uNear: { value: new THREE.Vector2(o.near ? o.near[0] : 0.6, o.near ? o.near[1] : 2.2) },
          uK0: { value: R[0] }, uK1: { value: R[1] }, uK2: { value: R[2] }, uK3: { value: R[3] }, uK4: { value: R[4] } },
        vertexShader: FX_RING_VS, fragmentShader: FX_RING_FS });
      if (FX5.head) m.fxAtlas = FX5.head;
      mats.push(m); FX5.mats.head.push(m);
      const me = new THREE.Mesh(fxRingGeo, m); me.visible = false; me.renderOrder = o.ro || 5; me.frustumCulled = false; FSG.add(me); return me;
    }
    /* (the five: the wheel's rim (thirty flames round it, so they widen as it goes out), the gathering (fourteen, closing in
       on him), LEND's and TOGETHER's columns (ten each), with the clocks of the last three) */
    /* (build 73's photographs: LEND's and TOGETHER's columns drawn whole were tubes of white that hid the two of them, so a
       column flames at its edges and thins on the face it turns to the eye (uFres), and burns lower; the wheel, which passes
       under the lens, thins within 4 m of it) */
    const FXR = { wheel: fxRing('gold', { tiles: 30, heat: 1.2, glow: 0.5, ro: 3, near: [1.5, 4.0] }), gather: fxRing('gold', { tiles: 14, heat: 1.1, glow: 0.5 }),
      lend: fxRing('violet', { tiles: 10, heat: 1.0, glow: 0.4, fres: 1 }), togP: fxRing('gold', { tiles: 10, heat: 1.0, glow: 0.45, fres: 1 }),
      togZ: fxRing('violet', { tiles: 10, heat: 1.0, glow: 0.45, fres: 1 }), lendT: -1, togT: -1 };
    /* THE HEAT SHIMMER: the picture behind a fireball, copied as it stands at the card's turn in the draw (before the fire
       and its smoke are drawn over it) and drawn back a few pixels astray in a rising, wavering pattern, strongest at the
       head and gone at the card's edge. The copy is the drawn bytes (tone-mapped, in the screen's colour space) and goes back
       as it came (no colour chunks in its shader), so where nothing wavers the picture is the same picture (main.js's smear
       does the same; its first copy checked with getError, and a browser that cannot copy this drawing buffer loses the
       shimmer for the session, never the fire). One region of 512 device pixels a ball, copied only while it flies. */
    const FX_GRAB = 512;
    const FX_SHIM_FS = [
      'uniform sampler2D uGrab; uniform vec2 uOrg; uniform float uRes, uT, uK, uA; varying vec2 vUv;',
      'void main(){ vec2 d = vUv - 0.5; float m = smoothstep(0.5, 0.12, length(d * vec2(1.0, 0.85)));',
      '  float w1 = sin(vUv.y * 23.0 - uT * 11.0 + sin(vUv.x * 9.0 + uT * 2.3) * 1.6), w2 = sin(vUv.x * 17.0 + uT * 8.0 + vUv.y * 11.0);',
      '  vec2 g = (gl_FragCoord.xy - uOrg + vec2(w1, w2) * uK * m) / uRes;',
      '  if (m < 0.01 || g.x < 0.0 || g.y < 0.0 || g.x > 1.0 || g.y > 1.0) discard;',
      '  gl_FragColor = vec4(texture2D(uGrab, g).rgb, m * uA); }'].join('\n');
    const _fxV = new THREE.Vector3(), _fxS = new THREE.Vector2();
    function fxShimmer() {
      const grab = new THREE.FramebufferTexture(FX_GRAB, FX_GRAB); madeTex.push(grab);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false,
        uniforms: { uGrab: { value: grab }, uOrg: { value: new THREE.Vector2() }, uRes: { value: FX_GRAB }, uT: { value: 0 }, uK: { value: 0 }, uA: { value: 0 } },
        vertexShader: FX_VS, fragmentShader: FX_SHIM_FS });
      mats.push(m);
      const me = new THREE.Mesh(fxGeo, m); me.visible = false; me.renderOrder = 3; me.frustumCulled = false; FSG.add(me);
      /* (the copy, made as the draw reaches this card: where the card's middle falls on the drawing buffer, a square of
         FX_GRAB round it, kept on the buffer) */
      me.onBeforeRender = (r) => {
        if (!FX5.grab) { m.uniforms.uA.value = 0; return; }
        const rt = r.getRenderTarget(); if (rt) _fxS.set(rt.width, rt.height); else r.getDrawingBufferSize(_fxS);
        if (_fxS.x < FX_GRAB || _fxS.y < FX_GRAB) { m.uniforms.uA.value = 0; return; }
        _fxV.setFromMatrixPosition(me.matrixWorld).project(camera);
        const ox = Math.round(Math.max(0, Math.min(_fxS.x - FX_GRAB, (_fxV.x * 0.5 + 0.5) * _fxS.x - FX_GRAB / 2)));
        const oy = Math.round(Math.max(0, Math.min(_fxS.y - FX_GRAB, (_fxV.y * 0.5 + 0.5) * _fxS.y - FX_GRAB / 2)));
        m.uniforms.uOrg.value.set(ox, oy);
        try { const gl = r.getContext(); const first = !FX5.grabErr; if (first) gl.getError();
          r.copyFramebufferToTexture(grab, _fxS.set(ox, oy));
          if (first) { FX5.grabErr = 1; const e = gl.getError(); if (e !== gl.NO_ERROR) { FX5.grab = false; m.uniforms.uA.value = 0; console.warn('R94: the shimmer cannot copy this drawing buffer (' + e + '); off for the session'); } } }
        catch (err) { FX5.grab = false; m.uniforms.uA.value = 0; console.warn('R94: the shimmer is off for the session', err); }
      };
      return me;
    }
    /* THE SPARKS' STREAKS: the fastest sparks of a burst drawn as short lines of light along their way (a quad each, laid
       across the line of sight; the dots of fsPts stay the embers) */
    const FX_SK = 96;
    const fxSk = (() => {
      const g = new THREE.BufferGeometry(), pos = new Float32Array(FX_SK * 4 * 3), col = new Float32Array(FX_SK * 4 * 4), idx = [];
      for (let i = 0; i < FX_SK; i++) { const b = i * 4; idx.push(b, b + 1, b + 2, b, b + 2, b + 3); }
      g.setIndex(idx); const at = (a, n) => { const q = new THREE.BufferAttribute(a, n); q.setUsage(THREE.DynamicDrawUsage); return q; };
      g.setAttribute('position', at(pos, 3)); g.setAttribute('aC', at(col, 4)); g.setDrawRange(0, 0); owned.push(g);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
        vertexShader: 'attribute vec4 aC; varying vec4 vC; void main(){ vC = aC; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'varying vec4 vC; void main(){ gl_FragColor = vec4(vC.rgb * vC.a, vC.a); }' });
      mats.push(m); const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 8; FSG.add(me);
      const P = Array.from({ length: FX_SK }, () => ({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 0.4, w: 0.02, len: 0.06, c: new THREE.Color(), grav: -6, drag: 1.2 }));
      return { g, m, me, pos, col, P, cur: 0 };
    })();
    function fxStreak(x, y, z, o) {
      const S = fxSk, p = S.P[S.cur]; S.cur = (S.cur + 1) % FX_SK;
      p.on = true; p.x = x; p.y = y; p.z = z; p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0; p.age = 0; p.life = o.life || 0.4;
      p.w = o.w || 0.018; p.len = o.len || 0.05; p.c.setHex(o.col || FS_FIRE.yel); p.grav = o.grav != null ? o.grav : -6; p.drag = o.drag != null ? o.drag : 1.2;
    }
    function fxStreaks(x, y, z, n, o) {
      const r = FS5.srand || Math.random;
      for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, ph = Math.asin(Math.min(1, (o.up != null ? o.up : 0.1) + r() * (1 - (o.up != null ? o.up : 0.1)))), sp = (o.sp || 5) * (0.5 + 0.5 * r());
        fxStreak(x, y, z, { vx: Math.cos(th) * Math.cos(ph) * sp, vy: Math.sin(ph) * sp, vz: Math.sin(th) * Math.cos(ph) * sp, life: (o.life || 0.4) * (0.6 + 0.5 * r()),
          w: (o.w || 0.018) * (0.7 + 0.6 * r()), len: o.len || 0.05, col: r() < (o.mix || 0.35) ? (o.col2 || FS_FIRE.core) : (o.col || FS_FIRE.yel), grav: o.grav, drag: o.drag }); }
    }
    const _skC = new THREE.Vector3(), _skD = new THREE.Vector3(), _skX = new THREE.Vector3(), _skE = new THREE.Vector3();
    function fxStreakFrame(wdt) {
      const S = fxSk; camera.getWorldPosition(_skC); let n = 0;
      for (const p of S.P) {
        if (p.on && wdt > 0) { p.age += wdt; if (p.age >= p.life) p.on = false; }
        if (!p.on) continue;
        if (wdt > 0) { const dk = Math.exp(-p.drag * wdt); p.vx *= dk; p.vz *= dk; p.vy = p.vy * dk + p.grav * wdt; p.x += p.vx * wdt; p.y += p.vy * wdt; p.z += p.vz * wdt;
          if (p.y < 0.02) { p.y = 0.02; p.vy = Math.abs(p.vy) * 0.3; p.vx *= 0.6; p.vz *= 0.6; } }
        const sp = Math.hypot(p.vx, p.vy, p.vz); if (sp < 1e-3) continue;
        /* (its line: from where it is back along its way by its speed times `len`, as a quad laid across the line of sight) */
        _skD.set(p.vx, p.vy, p.vz).multiplyScalar(1 / sp); const L = Math.min(0.5, sp * p.len);
        _skE.set(p.x, p.y, p.z).sub(_skC); _skX.crossVectors(_skD, _skE).normalize().multiplyScalar(p.w * (1 - p.age / p.life * 0.5));
        const b = n * 12, a = Math.pow(1 - p.age / p.life, 1.3);
        const tx = p.x - _skD.x * L, ty = p.y - _skD.y * L, tz = p.z - _skD.z * L;
        S.pos[b] = p.x + _skX.x; S.pos[b + 1] = p.y + _skX.y; S.pos[b + 2] = p.z + _skX.z;
        S.pos[b + 3] = p.x - _skX.x; S.pos[b + 4] = p.y - _skX.y; S.pos[b + 5] = p.z - _skX.z;
        S.pos[b + 6] = tx - _skX.x * 0.3; S.pos[b + 7] = ty - _skX.y * 0.3; S.pos[b + 8] = tz - _skX.z * 0.3;
        S.pos[b + 9] = tx + _skX.x * 0.3; S.pos[b + 10] = ty + _skX.y * 0.3; S.pos[b + 11] = tz + _skX.z * 0.3;
        const c = n * 16, cr = Math.min(1, p.c.r * 1.2), cg = Math.min(1, p.c.g * 1.2), cb = Math.min(1, p.c.b * 1.2);
        for (let j = 0; j < 4; j++) { S.col[c + j * 4] = cr; S.col[c + j * 4 + 1] = cg; S.col[c + j * 4 + 2] = cb; S.col[c + j * 4 + 3] = j < 2 ? a : 0; }
        n++;
      }
      S.g.setDrawRange(0, n * 6); S.me.visible = n > 0;
      if (n) { S.g.attributes.position.needsUpdate = true; S.g.attributes.aC.needsUpdate = true; }
    }
    /* (each ball its head of real fire and its shimmer; each landing its burst; each puff of smoke its own) */
    for (const B of fsBalls) { B.fx = fxCard('head', { head: true, heat: 1.15, glow: 0.6, smoke: 0.55, side: 2.5, front: 1.45, tail: 3.6 }, 6); B.sh = fxShimmer(); }
    for (const L of fsBlooms) L.fxb = fxCard('burst', { heat: 1.1, glow: 0.6, smoke: 0.95 }, 7);
    for (const P of fsSmokes) P.fx = fxCard('smoke', { heat: 0, glow: 0, smoke: 1 }, 4);
    /* (the burst's frames are played over this long: its first 52 of 64 (past them its smoke has gone), simulated at 24 a
       second, about 1.7 times as fast: the ball of fire swells for a third of a second and rolls up into dark smoke) */
    const FX_BURST_SECS = 1.3, FX_BURST_N = 52;
    /* (an energy's burst: the swelling ball of the same picture, its frames 0 to 30, over 0.8 s, thinned over its second half) */
    const FX_BURST_E = 0.8;
    /* (the smoke's card against the drawn puff's size, and its strength against the drawn puff's: the simulated puff swells
       from a fifth of its picture to the whole of it over its frames 3 to 30, the ones the puff plays (past them it spreads
       out of its picture), and is denser than the drawn one's soft blobs; the burst's card against its picture's metres) */
    const FX_SMOKE_K = 1.7, FX_SMOKE_A = 1.6, FX_BURST_K = 0.95;
    /* R94: A HIT FELT. The frame it lands, the effects hold still for a split second (FS5.stopUntil: fsFxFrame's clock and
       the struck one's recoil wait), the picture jolts, the screen's edge flashes warm, the phone buzzes, the struck Prai is
       thrown back along the fire's way and comes back, and the hit is heard in layers over the landing it always had (a
       burst of fire, the blow itself, the cinders settling) */
    const FX_SND = { boom: ['u5boom1', 'u5boom2'], n: 0 };
    /* (R94 E3: `o` an energy's hit: its flash's colour (none: no flash), its own sounds and its sparks' colours; the fire's hit
       without it, exactly as before) */
    /* R122 (25 Nov 2026, Chad: "Do idea 1, 2, 4, 6", his pick of R121's nine; idea 2: "each Prai caught feels big: half a
       second of slow motion, camera push-in, flame turns to white light"): A CATCH FELT. As one is caught (by the bag or the
       shockwave) the court goes to three tenths of its speed for half a second of the wall's (the last of the nine, nine
       tenths), the lens pushes in a little through it (its angle 0.86 of the boom's, a tenth nearer), and the caught one's
       fire turns to white light flowing into the bag; all of it eases back after. The mode's clock is the engine's
       (kit.tagSlow, the seventy-sixth seam): the rules step on it, so the court itself slows; the bodies' takes, the nine and
       the effects are drawn at its rate here (fightTick), and the sound, the screen and the lens's own ease at the wall's.
       Idea 4: short words over each Prai as it is bound and caught, and the count of the nine in gold (kit.pop, the
       seventy-seventh) */
    const FS_CATCH = { k: 0.3, hold: 0.5, last: 0.9, fov: 0.86, back: 0.9 };
    function fsBoomBase() { const d = DATA.tag || {}, b = FS5.pulled ? Object.assign({}, d.boom || {}, PULL5) : (d.boom || {});
      return { back: +b.back || 4, up: +b.up || 4, pitch: +b.pitch || 35, fov: +b.fov || +d.fov || 72 }; }
    function fsCatchSlow(last) {
      if (!kit || !kit.tagSlow || !kit.tagState || !kit.tagState().on) return;
      if (!(FS5.slowEnd > FS5.wall)) { if (kit.tagSlow(FS_CATCH.k, { secs: 0.08 })) fsFx('u5slowin', 0.8, null); }
      FS5.slowEnd = Math.max(FS5.slowEnd || 0, FS5.wall + (last ? FS_CATCH.last : FS_CATCH.hold));
      if (!FS5.pushed && kit.tagBoom) { const b = fsBoomBase();
        if (kit.tagBoom({ back: b.back * FS_CATCH.back, up: b.up, pitch: b.pitch, fov: b.fov * FS_CATCH.fov }, { secs: 0.12 })) FS5.pushed = true; }
    }
    /* (and let go at once: the fight begun again, left or set out afresh) */
    function fsCatchEnd() {
      FS5.slowEnd = null; FS5.countN = 0;
      if (kit && kit.tagSlow) kit.tagSlow(null, { secs: 0 });
      if (FS5.pushed) { FS5.pushed = false; if (kit && kit.tagBoom) kit.tagBoom(FS5.pulled ? PULL5 : null, { secs: 0 }); }
      fsSlowRates(1);
    }
    function fsCatchTick() {
      if (FS5.slowEnd == null || FS5.wall < FS5.slowEnd) return;
      FS5.slowEnd = null;
      if (kit && kit.tagSlow) kit.tagSlow(null, { secs: 0.3 });
      if (FS5.pushed) { FS5.pushed = false; if (kit && kit.tagBoom) kit.tagBoom(FS5.pulled ? PULL5 : null, { secs: 0.35 }); }
    }
    /* (the bodies' takes and the nine at the court's rate: every take of each runs on its P.rate, which the walk's own rates
       set to 1 each frame before this; 1 again the moment the slow is over) */
    function fsSlowRates(sk) {
      for (const P of [cast.pho, cast.zav]) if (P && P.ready) P.rate = sk;
      for (const P of PRAI5.list) if (P && P.ready) P.rate = sk;
    }
    /* (a word over a Prai where its body stands, just over its head; the count once a frame, whatever number of them one press
       of the bag took, each count taking the place of the one before it (build 93: 9 OF 9 was drawn on 8 OF 9), the words
       over the Prai making way for it (the engine's)) */
    function fsPop(word, p, tone) {
      if (!kit || !kit.pop || !p || !word) return;
      const w = fsW(p.x, p.z), V = fsVis[p.id - 1], sc = V ? V.s : 1;
      kit.pop(word, { at: { x: w.x, y: 1.95 * sc, z: w.z }, tone, secs: 1.15, rise: 36 });
    }
    function fsPopCount(n) {
      const W5 = fsWords(); if (!kit || !kit.pop || !W5.popCount) return;
      /* (R127, Chad: "the x of 9 is too big, reduce the size please": the plain word's size, BOUND's, not the big one) */
      kit.pop(W5.popCount.replace('{n}', String(n)), { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', secs: 1.5, rise: 22, key: 'count' });
    }
    function fxHit(w, p, k, y0, o = null) {
      FS5.stopUntil = FS5.wall + 0.07 * Math.min(1, k);
      fsShake(0.045 * k, 0.32, 0.016 * k);
      if (kit && kit.flash && (!o || o.flash)) kit.flash({ color: o ? o.flash : '#FF9440', secs: 0.22 });
      if (kit && kit.buzz) kit.buzz(k >= 1 ? [34] : [22]);
      if (o) { for (const n of o.snd) fsFx(n, 0.85, w.x, w.z); }
      else { fsFx(FX_SND.boom[FX_SND.n++ % 2], 0.75 * Math.min(1, k), w.x, w.z);
        fsFx('u5punch', 0.85 * Math.min(1, k), w.x, w.z);
        fsFx('u5cinders', 0.5, w.x, w.z); }
      fxStreaks(w.x, y0, w.z, Math.round(22 * k), { sp: 6.5, up: 0.05, life: 0.4, w: 0.02, len: 0.045, col: o ? o.col : FS_FIRE.yel, col2: o ? o.col2 : FS_FIRE.core, mix: 0.4, grav: -7, drag: 1.4 });
      /* (R100: the hit on the picture, a radial blur toward it with its colours split) */
      fxbImpact(w.x, y0, w.z, 0.32 * Math.min(1, k));
      if (p) { const V = fsVis[p.id - 1], pw = cast.pho ? cast.pho.group.position : null;
        if (V && pw) { const dx = w.x - pw.x, dz = w.z - pw.z, d = Math.hypot(dx, dz) || 1; V.kx = dx / d; V.kz = dz / d; V.kA = 0.3 * Math.min(1.2, k); V.kt = 0; } }
    }
    /* THE BUBBLES (BIND): violet light round the Prai, brighter at its edge (a fresnel), thinning as its time runs; three */
    const fsBubbleMat = () => {
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
        uniforms: { uCol: { value: new THREE.Color(FS_COL.violet) }, uA: { value: 0 }, uT: { value: 0 }, uFl: { value: 0 }, uSnap: { value: 0 } },
        vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
        /* (R34: his cage's own bars stand on it, turning slowly, so the bubble reads as his cage closed round the Prai: twelve
           bars from its round (its own frame), brighter at its edge; uSnap the white of its closing) */
        fragmentShader: 'uniform vec3 uCol; uniform float uA, uT, uFl, uSnap; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.4); float w = 0.86 + 0.14 * sin(uT * 2.6 + vN.y * 4.0); float ang = atan(vP.z, vP.x) + uT * 0.35; float bars = pow(abs(cos(ang * 6.0)), 26.0) * (1.0 - smoothstep(0.82, 0.98, abs(vP.y))); vec3 c = mix(uCol, vec3(1.0, 0.35, 0.45), uFl); c += vec3(0.85, 0.78, 1.0) * bars * 0.9 + vec3(1.0) * uSnap * 0.8; gl_FragColor = vec4(c * (0.10 + 1.25 * f) * w, clamp(uA * (0.10 + 0.9 * f + 0.55 * bars) + uSnap * 0.5, 0.0, 1.0)); }' });
      mats.push(m); return m; };
    const fsBubbleGeo = (() => { const g = new THREE.SphereGeometry(1, 28, 18); owned.push(g); return g; })();
    const fsBubbles = [0, 1, 2].map(() => { const me = new THREE.Mesh(fsBubbleGeo, fsBubbleMat()); me.visible = false; me.renderOrder = 4; FSG.add(me); return { me, id: 0, fl: 0 }; });
    /* R74 (23 Nov 2026, Chad: "When the bind ends on the prai, i want a visual effect to show the binding cage break like glass
       and shatters into pieces, with sound effects too"): THE BUBBLE SHATTERS. Where a bind RUNS OUT (never where the gold or
       the bag takes the one inside), a crack of white-violet light, then its glass bursts outward in shards: thin glass
       triangles from all over its skin, spinning, thrown out and up, falling to the paving, skidding and glinting out in about
       a second and a half; its own shatter sound from where it stood. One instanced mesh drawn adding light (the bubble's own
       pale violet), so a shard's fading is its colour going down to black; each glints as it turns */
    const FS_SHARDN = 96;
    const fsShards = (() => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.32, 0, 0.55, -0.22, 0, 0.04, 0.62, 0], 3)); owned.push(g);
      const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
                                              depthWrite: false, fog: false, toneMapped: false }); owned.push(m);
      const M = new THREE.InstancedMesh(g, m, FS_SHARDN); M.frustumCulled = false; M.renderOrder = 5; M.visible = false;
      M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      const k0 = new THREE.Color(0, 0, 0); for (let i = 0; i < FS_SHARDN; i++) M.setColorAt(i, k0);
      FSG.add(M);
      return { M, next: 0, O: new THREE.Object3D(), C: new THREE.Color(),
               P: Array.from({ length: FS_SHARDN }, () => ({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, wx: 0, wy: 0, wz: 0, s: 0.08, t: 0, T: 1.3 })) };
    })();
    function fsShatter(x, y, z, sc) {
      const R = FS5.srand || Math.random, S = fsShards, rx = 0.62 * sc, ry = 1.0 * sc;
      for (let i = 0; i < 34; i++) {
        const k = S.P[S.next]; S.next = (S.next + 1) % FS_SHARDN;
        const u = R() * 2 - 1, th = R() * Math.PI * 2, q = Math.sqrt(1 - u * u), nx = q * Math.cos(th), ny = u, nz = q * Math.sin(th), sp = 1.5 + 2.4 * R();
        k.on = true; k.t = 0; k.T = 1.1 + 0.6 * R();
        k.x = x + nx * rx; k.y = y + ny * ry; k.z = z + nz * rx;
        k.vx = nx * sp; k.vy = ny * sp * 0.8 + 1.3 + 0.9 * R(); k.vz = nz * sp;
        k.rx = R() * 6.28; k.ry = R() * 6.28; k.rz = R() * 6.28; k.wx = (R() - 0.5) * 20; k.wy = (R() - 0.5) * 20; k.wz = (R() - 0.5) * 20;
        k.s = (0.05 + 0.1 * R()) * Math.max(0.7, sc);
      }
      fsBloom(x, z, 0xe6dcff, 1.25);
      fsBurst(x, y, z, 22, { sp: 2.8, up: 0.25, life: 0.5, s0: 0.06, col: 0xffffff, col2: 0xd8c8ff, mix: 0.55, grav: -3, drag: 2.2 });
      fsFx('u5bindshatter', 0.95, x, z);
    }
    function fsShardFrame(wdt) {
      const S = fsShards, M = S.M, O = S.O, C = S.C; let any = false;
      for (let i = 0; i < FS_SHARDN; i++) {
        const k = S.P[i];
        if (k.on && wdt > 0) {
          k.t += wdt;
          if (k.t >= k.T) k.on = false;
          else {
            k.vy -= 9.0 * wdt; const dr = Math.exp(-1.1 * wdt); k.vx *= dr; k.vz *= dr;
            k.x += k.vx * wdt; k.y += k.vy * wdt; k.z += k.vz * wdt;
            if (k.y < 0.015) { k.y = 0.015; if (k.vy < 0) { k.vy = -k.vy * 0.25; k.vx *= 0.45; k.vz *= 0.45; k.wx *= 0.35; k.wy *= 0.35; k.wz *= 0.35; } }
            k.rx += k.wx * wdt; k.ry += k.wy * wdt; k.rz += k.wz * wdt;
          }
        }
        if (!k.on) { O.position.set(0, -50, 0); O.scale.setScalar(1e-4); O.updateMatrix(); M.setMatrixAt(i, O.matrix); C.setRGB(0, 0, 0); M.setColorAt(i, C); continue; }
        any = true;
        O.position.set(k.x, k.y, k.z); O.rotation.set(k.rx, k.ry, k.rz); O.scale.setScalar(k.s); O.updateMatrix(); M.setMatrixAt(i, O.matrix);
        const u = k.t / k.T, glint = 0.5 + 0.5 * Math.abs(Math.sin(k.rx * 1.7 + k.ry * 0.9)), f = (1 - u * u) * (0.55 + 0.45 * glint) * (k.t < 0.08 ? 1.4 : 1);
        C.setRGB(0.84 * f, 0.78 * f, 1.0 * f); M.setColorAt(i, C);
      }
      M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true;
      M.visible = any;
    }
    function fsShardsClear() { for (const k of fsShards.P) k.on = false; fsShards.M.visible = false; }
    /* THE TIRED ONES' RINGS, closing on the paving over the rules' ring time (the clock of its rising is on the screen) */
    const fsRings = Array.from({ length: 6 }, () => fsGround(fsRingTex, FS_COL.pale, true, 0.015));
    /* THE SMELL: its ripple out from him along the paving; a dark cloud where each hidden one is shown (rising into
       sight out of it); and a stale cloud where a smell was, thinning */
    const fsRipple = { m: fsGround(fsRingTex, FS_COL.sour, true, 0.018), t: -1, x: 0, z: 0 };
    const fsSmokeMat = () => { const m = new THREE.SpriteMaterial({ map: fsSmokeTex, color: 0x14170f, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false }); mats.push(m); return m; };
    const fsClouds = Array.from({ length: 6 }, () => { const s = new THREE.Sprite(fsSmokeMat()); s.visible = false; s.renderOrder = 4; FSG.add(s);
      const e = fsSprite(FS_COL.sour, true, 4); return { s, e, id: '', t: 0 }; });
    const fsPuffs = Array.from({ length: 4 }, () => { const s = new THREE.Sprite(fsSmokeMat()); s.visible = false; s.renderOrder = 4; FSG.add(s); return { s, t: -1, x: 0, z: 0 }; });
    /* THE GOLDEN SHOCKWAVE: the gold gathering at his shoulders and a ring of gold drawn in round him (its 1.5 s), then the
       wheel going out over the paving; the lamps flaring as it passes them; the screen warmed a fifth of a second */
    const fsWheel = fsGround(fsWheelTex, FS_COL.gold, true, 0.02), fsWheel2 = fsGround(fsWheelTex, FS_COL.gold, true, 0.019);
    /* (and its rim a low wall of gold light standing up off the paving as it goes out: the wheel read from behind and
       above, where a ring lying flat on the paving is a thin line) */
    const fsWallTex = (() => { const [c, x] = fsCanvas(64); const g = x.createLinearGradient(0, 64, 0, 0); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    const fsWall = (() => { const geo = new THREE.CylinderGeometry(1, 1, 0.75, 72, 1, true); geo.translate(0, 0.375, 0); owned.push(geo);
      const m = new THREE.MeshBasicMaterial({ map: fsWallTex, color: FS_COL.gold, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: false }); mats.push(m);
      const me = new THREE.Mesh(geo, m); me.visible = false; me.renderOrder = 3; FSG.add(me); return me; })();
    const fsGatherRing = fsGround(fsRingTex, FS_COL.gold, true, 0.021);
    const fsGoldHalo = fsSprite(FS_COL.gold, true, 6);
    /* ---------------------------------------------------------------- R34 (Chad, 23 Nov: "Pho's shockwave ability 's visuals
       and impact need to be improved much more. It is too simple now. Add a screen shake effect to the shockwave"; "The bind
       visuals also is too simple, need to be improved and with more visual impact and feedback"; his acts shown). All painted
       light, as everything here (no light added: v9.4): */
    /* a streak of light along the paving, bright at its root and gone at its tip (the gold's rays) */
    const fsStreakTex = (() => { const [c, x] = fsCanvas(64); const g = x.createLinearGradient(0, 64, 0, 0); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); const h = x.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(0.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)');
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = h; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    /* his lock's seal on the paving under a bubble: two fine rings, twelve ticks between them and four small diamonds (a dial
       of his own, no sacred sign: v17.6), turning */
    const fsSealTex = (() => { const [c, x] = fsCanvas(256); x.translate(128, 128); x.strokeStyle = 'rgba(255,255,255,0.95)'; x.fillStyle = 'rgba(255,255,255,0.95)';
      x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 118, 0, Math.PI * 2); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 92, 0, Math.PI * 2); x.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.lineWidth = i % 3 === 0 ? 6 : 3; x.beginPath(); x.moveTo(Math.cos(a) * 94, Math.sin(a) * 94); x.lineTo(Math.cos(a) * 116, Math.sin(a) * 116); x.stroke(); }
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; x.save(); x.rotate(a); x.translate(0, -70); x.beginPath(); x.moveTo(0, -9); x.lineTo(6, 0); x.lineTo(0, 9); x.lineTo(-6, 0); x.closePath(); x.fill(); x.restore(); }
      const g = x.createRadialGradient(0, 0, 0, 0, 0, 90); g.addColorStop(0, 'rgba(255,255,255,0.22)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 90, 0, Math.PI * 2); x.fill();
      return tex(done(THREE, c, false)); })();
    /* THE GOLD LOOSED: a column of gold standing up out of him (0.7 s), a flash of gold over the paving round him going out
       (0.4 s), twelve rays of light shot out along the paving (0.5 s); and a smaller column where it takes a Prai */
    const fsColGeo = (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 32, 1, true); g.translate(0, 0.5, 0); owned.push(g); return g; })();
    const fsColMat = (col) => { const m = new THREE.MeshBasicMaterial({ map: fsWallTex, color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: false }); mats.push(m); return m; };
    const fsPillars = Array.from({ length: 5 }, () => { const me = new THREE.Mesh(fsColGeo, fsColMat(FS_COL.gold)); me.visible = false; me.renderOrder = 6; FSG.add(me); return { me, t: -1, T: 0.7, r0: 0.4, r1: 1.2, h: 4.5, k: 1 }; });
    const fsWaveFlash = { m: fsGround(fsDot, FS_COL.gold, true, 0.022), t: -1, x: 0, z: 0 };
    const fsRays = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(fsQuad, fsGroundMat(fsStreakTex, FS_COL.gold, true)); m.visible = false; m.position.y = 0.023; m.renderOrder = 3; FSG.add(m); return { m, a: 0, L: 5 }; });
    const fsRayState = { t: -1, x: 0, z: 0 };
    /* the wheel's second wall, thin and white-hot, just ahead of the gold one */
    const fsWallHot = (() => { const m = new THREE.MeshBasicMaterial({ map: fsWallTex, color: 0xfff0c8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: false }); mats.push(m);
      const me = new THREE.Mesh(fsWall.geometry, m); me.visible = false; me.renderOrder = 3; FSG.add(me); return me; })();
    /* THE BIND: a bolt of his violet from his hands to it (0.12 s out, then fading), its bubble snapping shut onto it from
       twice its size with a white closing, a ring going out on the paving where it closes, two rings of light turning round
       the bubble like a lock's (a gyroscope's), and his seal turning on the paving under it while it holds */
    const fsBeamMat = () => { const m = new THREE.MeshBasicMaterial({ color: 0xeadcff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); mats.push(m); return m; };
    const fsBeams = [0, 1, 2].map(() => { const core = new THREE.Mesh(fsColGeo, fsBeamMat()); core.visible = false; core.renderOrder = 6; FSG.add(core);
      return { core, glows: Array.from({ length: 7 }, () => fsSprite(FS_COL.violet, true, 6)), t: -1, a: new THREE.Vector3(), b: new THREE.Vector3(), col: FS_COL.violet }; });
    const fsLockRings = [0, 1, 2].map(() => ({ m: fsGround(fsRingTex, FS_COL.violet, true, 0.024), t: -1, x: 0, z: 0 }));
    const fsTorusGeo = (() => { const g = new THREE.TorusGeometry(1, 0.03, 6, 56); owned.push(g); return g; })();
    const fsOrbits = [0, 1, 2].map(() => [0, 1].map(() => { const m = new THREE.MeshBasicMaterial({ color: 0xc9b0ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); mats.push(m);
      const me = new THREE.Mesh(fsTorusGeo, m); me.visible = false; me.renderOrder = 5; FSG.add(me); return me; }));
    const fsSeals = [0, 1, 2].map(() => fsGround(fsSealTex, FS_COL.violet, true, 0.025));
    const fsBindAt = {};                                                    // (each Prai's bind, the wall time it closed: the snap)
    /* SMELL: his breath drawn in, a sour light at his face going in to him (the ripple goes out over the paving as before) */
    const fsBreath = { s: fsSprite(FS_COL.sour, true, 6), t: -1 };
    /* a bolt from a to b in this colour */
    function fsBeam(a, b, col) { const B = fsBeams.find(q => q.t < 0) || fsBeams[0]; B.t = 0; B.a.copy(a); B.b.copy(b); B.col = col;
      B.core.material.color.setHex(col === FS_COL.violet ? 0xeadcff : col); for (const g of B.glows) g.material.color.setHex(col); }
    /* the place of his hands as he casts (between his two hands; his chest if they are not to be had) */
    const _fsH1 = new THREE.Vector3(), _fsH2 = new THREE.Vector3();
    function fsHands(P, out) { const As = P && P.ready ? armsOf(P) : null;
      if (As && As.L && As.R && As.L.hand && As.R.hand) { As.L.hand.getWorldPosition(_fsH1); As.R.hand.getWorldPosition(_fsH2); return out.addVectors(_fsH1, _fsH2).multiplyScalar(0.5); }
      return fsHead(P, out, 1.3).setY(1.2); }
    function fsBindCast(p, w) {
      const zv = cast.zav; fsHands(zv, _fsA); _fsB.set(w.x, 1.0 * (fsVis[p.id - 1] ? fsVis[p.id - 1].s : 1), w.z);
      fsBeam(_fsA, _fsB, FS_COL.violet); fsBindAt[p.id] = FS5.wall;
      const L = fsLockRings.find(q => q.t < 0) || fsLockRings[0]; L.t = 0; L.x = w.x; L.z = w.z;
      fsBurst(w.x, 1.0, w.z, 26, { sp: 2.6, up: 0.0, life: 0.55, s0: 0.1, col: 0xeadcff, col2: FS_COL.violet, mix: 0.55, grav: 0, drag: 2.2 });
      fsShake(0.035, 0.28, 0.008);
    }
    function fsSmellCast() { const zv = cast.zav; if (!zv) return; fsHead(zv, fsBreath.s.position, 1.55); fsBreath.t = 0;
      const r = FS5.srand || Math.random; for (let i = 0; i < 5; i++) { const a = r() * Math.PI * 2, R = 0.5 + r() * 0.4;
        fsSmoke(fsBreath.s.position.x + Math.cos(a) * R, fsBreath.s.position.y - 0.2 + r() * 0.3, fsBreath.s.position.z + Math.sin(a) * R, { s0: 0.18, s1: 0.05, life: 0.7, a: 0.22, vy: 0.05, col: FS_COL.sour }); } }
    function fsLendCast(pw) { const zv = cast.zav; fsHands(zv, _fsA); _fsB.set(pw.x, 1.25, pw.z); fsBeam(_fsA, _fsB, FS_COL.violet);
      FXR.lendT = 0; fsFx('u5auraup', 0.8, pw.x, pw.z); if (kit && kit.buzz) kit.buzz([18]);   // (R94 E3: the violet rising round him)
      const L = fsLockRings.find(q => q.t < 0) || fsLockRings[0]; L.t = 0; L.x = pw.x; L.z = pw.z; fsShake(0.02, 0.2, 0); }
    function fsPillar(x, z, o) { const C = fsPillars.find(q => q.t < 0) || fsPillars[0]; C.t = 0; C.T = o.T; C.r0 = o.r0; C.r1 = o.r1; C.h = o.h; C.k = o.k; C.me.position.set(x, 0, z); C.me.material.color.setHex(o.col || FS_COL.gold); }
    function fsHitPillar(x, z) { fsPillar(x, z, { T: 0.55, r0: 0.25, r1: 0.6, h: 3.0, k: 0.8 }); }
    function fsWaveCast(pw) {
      fsPillar(pw.x, pw.z, { T: 0.75, r0: 0.35, r1: 1.4, h: 5.0, k: 0.55 });
      fsWaveFlash.t = 0; fsWaveFlash.x = pw.x; fsWaveFlash.z = pw.z;
      fsRayState.t = 0; fsRayState.x = pw.x; fsRayState.z = pw.z; const r = FS5.srand || Math.random;
      fsRays.forEach((R, i) => { R.a = (i + 0.35 * (r() - 0.5)) / fsRays.length * Math.PI * 2; R.L = 4.5 + 2.5 * r(); });
      fsBurst(pw.x, 0.15, pw.z, 60, { sp: 6.5, up: 0.0, life: 0.6, s0: 0.12, col: FS_COL.gold, col2: 0xfff0c8, mix: 0.4, grav: -2, drag: 2.0 });
      fsBurst(pw.x, 0.6, pw.z, 30, { sp: 3.2, up: 0.75, life: 1.0, s0: 0.1, col: 0xfff0c8, col2: FS_COL.gold, mix: 0.5, grav: -1.2, drag: 1.2 });
      fsShake(0.13, 0.75, 0.045);
      /* (R100: the gold loosed knocks the picture) */
      fxbImpact(pw.x, 1.0, pw.z, 0.5);
    }
    /* THE SCREEN SHAKEN (R34), by the shockwave (and a small knock for the bind and the lend): the lens knocked off its line
       and back, fast and dying away; a low rumble growing under it while the gold gathers. Laid on AFTER the engine has set
       the lens on its boom this frame (the mode derives the lens every frame from the bodies and reads nothing back: a
       knock written here is gone the next frame), and only while the mode is live: under a menu the lens is not written
       by the mode, so nothing is laid on it */
    FS5.shake = null;
    function fsShake(amp, secs, roll = 0) { const S = FS5.shake, now = FS5.wall;
      const left = S ? Math.max(0, 1 - (now - S.t0) / S.secs) : 0, cur = S ? S.amp * left * left : 0;
      if (amp >= cur) FS5.shake = { t0: now, secs, amp, roll: Math.max(roll, S ? S.roll * left * left : 0) }; }
    function fsShakeFrame(ts) {
      let amp = 0, roll = 0; const S = FS5.shake;
      if (S) { const u = (FS5.wall - S.t0) / S.secs; if (u >= 1) FS5.shake = null; else { const k = (1 - u) * (1 - u); amp = S.amp * k; roll = S.roll * k; } }
      const st = FS5.st; if (st && st.pho && st.pho.wind > 0) { const w = 1 - st.pho.wind / (FN5.windSecs || 1.5); amp = Math.max(amp, 0.004 + 0.024 * w * w); }
      if (!(amp > 1e-4) || !ts || !ts.on || !ts.live) return;
      const t = FS5.wall;
      camera.position.x += amp * (0.6 * Math.sin(t * 61.3) + 0.4 * Math.sin(t * 97.1 + 2.1));
      camera.position.y += amp * (0.6 * Math.sin(t * 73.7 + 1.3) + 0.4 * Math.sin(t * 41.9));
      if (roll) camera.rotation.z += roll * Math.sin(t * 53.1 + 0.7);
    }
    /* THE BAG: what is drawn streams to his mouth and down into the open bag at the doorway; a thin line on the paving joins
       him to the one the button will take while it shows */
    const FS_STREAK = 14;
    const fsStreaks = [0, 1, 2].map(() => ({ on: false, id: 0, t: 0, T: 1, gold: false, a: new THREE.Vector3(), m: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(),
      dots: Array.from({ length: FS_STREAK }, () => fsSprite(0x2a2f38, false, 5)), glints: Array.from({ length: 9 }, () => fsSprite(FS_COL.pale, true, 6)) }));
    for (const S of fsStreaks) S.fx = fxCard('head', { head: true, heat: 1.05, glow: 0.55, smoke: 0, side: 2.5, front: 1.45, tail: 3.6, ramp: 'pale' }, 6);   // (R94 E3: its comet's head)
    const fsReach = (() => { const m = new THREE.Mesh(fsQuad, fsGroundMat(null, FS_COL.pale, true)); m.visible = false; m.position.y = 0.019; m.renderOrder = 2; FSG.add(m); return m; })();
    /* (R71: the bag takes every one at once, so a line to each it will take: three more like the first, sharing its paint) */
    const fsReachAll = [fsReach].concat([0, 1, 2].map(() => { const m = new THREE.Mesh(fsQuad, fsReach.material); m.visible = false; m.position.y = 0.019; m.renderOrder = 2; FSG.add(m); return m; }));
    /* where a Prai presses his cage's bars: a violet flare on the bars, flickering */
    const fsPress = [0, 1, 2].map(() => fsSprite(FS_COL.violet, true, 5));
    /* THE SPARKS AND MOTES: one cloud of points for every glint the fight throws (the fire's sparks and its burst where it
       lands, the gold's motes gathering into his shoulders and riding the wheel, its burst as it goes out, the bubbles'
       violet motes and the bind's burst, the bars' flicker where a Prai presses), ONE draw: each point a soft round light,
       hot at its heart, additive, sized in metres on the screen's own scale (chapter 1's points, e4c1's pxScale). Dealt
       from a ring of 360; the oldest goes when it is full; a spark that falls to the paving skips and dies there */
    const FS_PN = 360;
    const fsPts = (() => {
      const g = new THREE.BufferGeometry(), pos = new Float32Array(FS_PN * 3), col = new Float32Array(FS_PN * 3), siz = new Float32Array(FS_PN), alp = new Float32Array(FS_PN);
      const at = (a, n) => { const b = new THREE.BufferAttribute(a, n); b.setUsage(THREE.DynamicDrawUsage); return b; };
      g.setAttribute('position', at(pos, 3)); g.setAttribute('aC', at(col, 3)); g.setAttribute('aS', at(siz, 1)); g.setAttribute('aA', at(alp, 1));
      g.setDrawRange(0, 0); owned.push(g);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uScale: { value: 500 } },
        vertexShader: 'attribute vec3 aC; attribute float aS; attribute float aA; varying vec3 vC; varying float vA; uniform float uScale; void main(){ vC = aC; vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aS * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; float f = pow(1.0 - d, 1.7); gl_FragColor = vec4(vC + vec3(pow(1.0 - d, 6.0) * 0.75), vA * f); }' });
      mats.push(m);
      const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 7; FSG.add(pts);
      const P = Array.from({ length: FS_PN }, () => ({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 1, s0: 0.05, s1: 0.02, c: new THREE.Color(), a0: 1, drag: 0, grav: 0, to: null }));
      return { g, m, pts, pos, col, siz, alp, P, cur: 0 };
    })();
    const _fsCol = {}; const fsC = (hex) => _fsCol[hex] || (_fsCol[hex] = new THREE.Color(hex));
    function fsSpark(x, y, z, o) {
      const S = fsPts; let p = null;
      for (let i = 0; i < FS_PN; i++) { const q = S.P[(S.cur + i) % FS_PN]; if (!q.on) { p = q; S.cur = (S.cur + i + 1) % FS_PN; break; } }
      if (!p) { p = S.P[S.cur]; S.cur = (S.cur + 1) % FS_PN; }
      p.on = true; p.x = x; p.y = y; p.z = z; p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0; p.age = 0; p.life = Math.max(0.05, o.life || 0.5);
      p.s0 = o.s0 || 0.06; p.s1 = o.s1 != null ? o.s1 : p.s0 * 0.35; p.c.copy(fsC(o.col || FS_COL.pale)); p.a0 = o.a != null ? o.a : 1;
      p.drag = o.drag != null ? o.drag : 1.5; p.grav = o.grav != null ? o.grav : -3; p.to = o.to || null;
    }
    /* a burst out from a point: `up` the least rise (0 flat, 1 straight up), `sp` its speed, `mix` the share in the second colour */
    function fsBurst(x, y, z, n, o) {
      const r = FS5.srand || Math.random;
      for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, ph = Math.asin(Math.min(1, (o.up != null ? o.up : 0.25) + r() * (1 - (o.up != null ? o.up : 0.25)))), sp = (o.sp || 2) * (0.45 + 0.55 * r());
        /* (R61: `dir`, a way the burst is thrown along (the gold's own way out from him), `spread` the share of its speed that
           stays its own; absent, as every burst before it) */
        const dk = o.dir ? 1 - (o.spread != null ? o.spread : 0.5) : 0, dvx = o.dir ? o.dir[0] * sp * 1.6 * dk : 0, dvz = o.dir ? o.dir[2] * sp * 1.6 * dk : 0;
        fsSpark(x, y, z, { vx: Math.cos(th) * Math.cos(ph) * sp + dvx, vy: Math.sin(ph) * sp, vz: Math.sin(th) * Math.cos(ph) * sp + dvz, life: (o.life || 0.6) * (0.6 + 0.4 * r()),
          s0: (o.s0 || 0.07) * (0.7 + 0.6 * r()), col: o.col2 != null && r() < (o.mix || 0) ? o.col2 : o.col, grav: o.grav, drag: o.drag, a: o.a }); }
    }
    function fsPtsFrame(wdt) {
      const S = fsPts; let hi = 0;
      S.m.uniforms.uScale.value = Math.min(devicePixelRatio || 1, LOW ? 1.6 : 2) * innerHeight / (2 * Math.tan(camera.fov * Math.PI / 360));
      for (let i = 0; i < FS_PN; i++) {
        const p = S.P[i];
        if (p.on && wdt > 0) { p.age += wdt; if (p.age >= p.life) p.on = false; }
        if (!p.on) { S.siz[i] = 0; S.alp[i] = 0; continue; }
        if (wdt > 0) { const dk = Math.exp(-p.drag * wdt); p.vx *= dk; p.vz *= dk; p.vy = p.vy * dk + p.grav * wdt;
          if (p.to) { const k = 1 - Math.exp(-p.to.k * wdt); p.x += (p.to.x - p.x) * k; p.y += (p.to.y - p.y) * k; p.z += (p.to.z - p.z) * k; }
          p.x += p.vx * wdt; p.y += p.vy * wdt; p.z += p.vz * wdt;
          if (p.y < 0.02) { p.y = 0.02; p.vy *= -0.25; p.vx *= 0.5; p.vz *= 0.5; p.life = Math.min(p.life, p.age + 0.12); } }
        const u = p.age / p.life, a = p.a0 * Math.min(1, u / 0.12) * Math.pow(1 - u, 1.3);
        S.pos[i * 3] = p.x; S.pos[i * 3 + 1] = p.y; S.pos[i * 3 + 2] = p.z; S.col[i * 3] = p.c.r; S.col[i * 3 + 1] = p.c.g; S.col[i * 3 + 2] = p.c.b;
        S.siz[i] = p.s0 + (p.s1 - p.s0) * u; S.alp[i] = a; hi = i + 1;
      }
      S.g.setDrawRange(0, hi); S.pts.visible = hi > 0;
      if (hi > 0) for (const k of ['position', 'aC', 'aS', 'aA']) S.g.attributes[k].needsUpdate = true;
    }
    function fsPtsClear() { for (const p of fsPts.P) p.on = false; fsPts.g.setDrawRange(0, 0); }

    /* ---------------------------------------------------------------- R100 (24 Nov 2026, Chad, of build 74: "it still
       looks simplistic to me, not quite AAA game quality"). THE PICTURE'S OWN LIGHT, four things the first upgrade (R94)
       did not have:
         1. THE EFFECTS' LIGHT on the court, the two of them and the nine: four lights of the fight's own (c_cast.js FXL5),
            read by a few lines of each lit surface, never three's lights (no light is added: the count that builds
            shaders never changes, v9.4, v15.1). fxlFrame picks the four brightest each frame; fxlHook puts them in the
            lens's frame as the picture is drawn; outside the fight there are none and the picture is the one it was.
         2. A BLOOM: what burns brightest spills its light into the air round it, as a lens sees fire. The frame as drawn
            is copied once (the shimmer's and main.js smear's way), its brightest SATURATED colours kept (the threshold
            stands higher the greyer a colour is: Grandmaster Pho's white robe and a face are not fire, measured on build
            74's pictures), blurred wide at a quarter of the screen, an eighth and a sixteenth, and laid back over the
            frame as light (a screen blend); the fight only (it lives on FSG, drawn last).
         3. A HIT ON THE PICTURE: a radial blur toward where it struck with its colours split, a quarter of a second
            (fxbImpact); and THE GOLD'S RIPPLE, the picture bent along the wheel's rim as it goes out over the paving.
         4. RIBBONS: each fireball's trail a ribbon of flame along the way it flew (its own parabola, so a slow phone draws
            the same ribbon), flames running back along it; the bag's streaks theirs, pale (gold when the gold takes it).
       Each pass draws only while the fight does; a browser that cannot copy its drawing buffer loses the bloom and the
       hit's blur for the session (a warning), never the fight. */
    const FX_PERM = new Set();                                              // (R100's own: never "an effect left on")
    const FXB = { ok: true, err: 0, w: 0, h: 0, frame: null, rt: [], k: 1.0, impT: -1, impK: 0, imp: 0, impP: new THREE.Vector3(), ring: null, ringO: { x: 0, z: 0, r: 0, k: 0 } };
    const FXB_TH = { neutral: 0.93, sat: 0.80, knee: 0.06 };                // (the threshold: a grey's, a pure colour's, and its softness)
    const FXB_VS = 'precision highp float;\nattribute vec3 position;\nvarying vec2 vUv;\nvoid main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
    const fxbTri = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); owned.push(g); return g; })();
    /* (raw shaders: a raw shader's program is the same drawn into a target or onto the screen, so the curtain's compile of
       the chapter makes every one of them; each pass's own mesh is never drawn, only compiled: below) */
    function fxbMat(fs, uniforms, o = {}) {
      const m = new THREE.RawShaderMaterial(Object.assign({ vertexShader: FXB_VS, fragmentShader: 'precision highp float;\nvarying vec2 vUv;\n' + fs, uniforms,
        depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.NoBlending }, o));
      mats.push(m); return m;
    }
    const fxbBright = fxbMat([
      'uniform sampler2D uSrc; uniform vec2 uTx; uniform vec3 uTh;',
      'vec3 bp(vec3 c){ float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), s = (mx - mn) / max(mx, 1e-3), T = mix(uTh.x, uTh.y, s);',
      '  return c * smoothstep(T - uTh.z, T + uTh.z, mx); }',
      /* (four bilinear taps cover the sixteen pixels a quarter's pixel stands for; each weighed down by its own brightness,
         so one hot pixel never flickers the glow) */
      'void main(){ vec3 a = bp(texture2D(uSrc, vUv + uTx * vec2(-1.0, -1.0)).rgb), b = bp(texture2D(uSrc, vUv + uTx * vec2(1.0, -1.0)).rgb);',
      '  vec3 c = bp(texture2D(uSrc, vUv + uTx * vec2(-1.0, 1.0)).rgb), d = bp(texture2D(uSrc, vUv + uTx * vec2(1.0, 1.0)).rgb);',
      '  float wa = 1.0 / (1.0 + max(a.r, max(a.g, a.b))), wb = 1.0 / (1.0 + max(b.r, max(b.g, b.b))), wc = 1.0 / (1.0 + max(c.r, max(c.g, c.b))), wd = 1.0 / (1.0 + max(d.r, max(d.g, d.b)));',
      '  gl_FragColor = vec4((a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd), 1.0); }'].join('\n'),
      { uSrc: { value: null }, uTx: { value: new THREE.Vector2() }, uTh: { value: new THREE.Vector3(FXB_TH.neutral, FXB_TH.sat, FXB_TH.knee) } });
    const fxbDown = fxbMat([
      'uniform sampler2D uSrc; uniform vec2 uTx;',
      'void main(){ vec3 s = texture2D(uSrc, vUv).rgb * 4.0 + texture2D(uSrc, vUv + uTx * vec2(-1.0, -1.0)).rgb + texture2D(uSrc, vUv + uTx * vec2(1.0, -1.0)).rgb',
      '    + texture2D(uSrc, vUv + uTx * vec2(-1.0, 1.0)).rgb + texture2D(uSrc, vUv + uTx * vec2(1.0, 1.0)).rgb;',
      '  gl_FragColor = vec4(s / 8.0, 1.0); }'].join('\n'),
      { uSrc: { value: null }, uTx: { value: new THREE.Vector2() } });
    /* (up: the coarser level spread by a tent of nine and mixed half and half with the finer one it lands on) */
    const fxbUp = fxbMat([
      'uniform sampler2D uSrc, uFine; uniform vec2 uTx; uniform float uMix;',
      'void main(){ vec3 s = texture2D(uSrc, vUv).rgb * 4.0;',
      '  s += (texture2D(uSrc, vUv + vec2(uTx.x, 0.0)).rgb + texture2D(uSrc, vUv - vec2(uTx.x, 0.0)).rgb + texture2D(uSrc, vUv + vec2(0.0, uTx.y)).rgb + texture2D(uSrc, vUv - vec2(0.0, uTx.y)).rgb) * 2.0;',
      '  s += texture2D(uSrc, vUv + uTx).rgb + texture2D(uSrc, vUv - uTx).rgb + texture2D(uSrc, vUv + vec2(uTx.x, -uTx.y)).rgb + texture2D(uSrc, vUv + vec2(-uTx.x, uTx.y)).rgb;',
      '  gl_FragColor = vec4(mix(texture2D(uFine, vUv).rgb, s / 16.0, uMix), 1.0); }'].join('\n'),
      { uSrc: { value: null }, uFine: { value: null }, uTx: { value: new THREE.Vector2() }, uMix: { value: 0.5 } });
    /* the frame's own light laid over it: a screen blend (the glow never clips a pixel to white by itself) */
    const fxbAdd = fxbMat('uniform sampler2D uBloom; uniform float uK;\nvoid main(){ gl_FragColor = vec4(texture2D(uBloom, vUv).rgb * uK, 1.0); }',
      { uBloom: { value: null }, uK: { value: 0 } },
      { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneMinusDstColorFactor, blendDst: THREE.OneFactor,
        blendEquationAlpha: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
    /* (while a hit or the gold's ripple bends it: the frame drawn again from its copy, bent, blurred toward the hit with its
       colours split, and the glow over it the same screen blend) */
    const fxbFull = fxbMat([
      'uniform sampler2D uBloom, uFrame; uniform float uK, uImp; uniform vec2 uImpC; uniform vec4 uRing; uniform vec2 uRingKW;',
      'void main(){ vec2 uv = vUv;',
      '  if (uRingKW.x > 0.001) { vec2 q = (uv - uRing.xy) / max(uRing.zw, vec2(1e-3)); float e = length(q), x = (e - 1.0) / uRingKW.y;',
      '    uv += (q / max(e, 1e-3)) * uRing.zw * (-2.0 * x * exp(-x * x)) * 0.05 * uRingKW.x; }',
      '  vec3 col;',
      '  if (uImp > 0.001) { vec2 d = uv - uImpC; vec3 acc = vec3(0.0); float ws = 0.0;',
      '    for (int i = 0; i < 6; i++) { float f = float(i) / 5.0, w = 1.0 - 0.7 * f; vec2 o = d * f * 0.09 * uImp, ch = d * 0.016 * uImp;',
      '      acc += vec3(texture2D(uFrame, uv - o + ch).r, texture2D(uFrame, uv - o).g, texture2D(uFrame, uv - o - ch).b) * w; ws += w; }',
      '    col = acc / ws; }',
      '  else col = texture2D(uFrame, uv).rgb;',
      '  vec3 b = texture2D(uBloom, vUv).rgb * uK;',
      '  gl_FragColor = vec4(col + b * (1.0 - col), 1.0); }'].join('\n'),
      { uBloom: { value: null }, uFrame: { value: null }, uK: { value: 0 }, uImp: { value: 0 }, uImpC: { value: new THREE.Vector2(0.5, 0.5) },
        uRing: { value: new THREE.Vector4(0.5, 0.5, 0.2, 0.1) }, uRingKW: { value: new THREE.Vector2(0, 0.14) } });
    const fxbScene = new THREE.Scene(), fxbCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fxbQuad = new THREE.Mesh(fxbTri, fxbBright);
    fxbQuad.frustumCulled = false; fxbScene.add(fxbQuad);
    for (const m of [fxbBright, fxbDown, fxbUp, fxbFull]) { const me = new THREE.Mesh(fxbTri, m); me.visible = false; me.frustumCulled = false; FSG.add(me); FX_PERM.add(me); }
    const fxbMesh = new THREE.Mesh(fxbTri, fxbAdd); fxbMesh.frustumCulled = false; fxbMesh.renderOrder = 1e9; FSG.add(fxbMesh); FX_PERM.add(fxbMesh);
    function fxbTarget(i, w, h) {
      let t = FXB.rt[i];
      if (!t) { t = FXB.rt[i] = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, stencilBuffer: false, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, type: THREE.UnsignedByteType });
        t.texture.colorSpace = THREE.NoColorSpace; madeTex.push(t); }
      else if (t.width !== w || t.height !== h) t.setSize(w, h);
      return t;
    }
    function fxbPass(r, m, tgt) { fxbQuad.material = m; r.setRenderTarget(tgt); r.render(fxbScene, fxbCam); }
    const _fxbS = new THREE.Vector2(), _fxbP = new THREE.Vector3();
    /* (a point of the world on the screen, 0..1 each way, or null behind the lens) */
    function fxbScreen(cam, x, y, z, out) { _fxbP.set(x, y, z).applyMatrix4(cam.matrixWorldInverse); if (_fxbP.z > -0.2) return null;
      _fxbP.applyMatrix4(cam.projectionMatrix); return out.set(_fxbP.x * 0.5 + 0.5, _fxbP.y * 0.5 + 0.5); }
    const _fxbI = new THREE.Vector2(), _fxbR = new THREE.Vector2();
    fxbMesh.onBeforeRender = (r, sc, cam) => {
      const UA = fxbAdd.uniforms, UF = fxbFull.uniforms;
      if (!FXB.ok) { UA.uK.value = 0; UF.uK.value = 0; return; }
      const rt0 = r.getRenderTarget(); if (rt0) _fxbS.set(rt0.width, rt0.height); else r.getDrawingBufferSize(_fxbS);
      const W = Math.floor(_fxbS.x), H = Math.floor(_fxbS.y); if (W < 16 || H < 16) { UA.uK.value = 0; return; }
      if (!FXB.frame || FXB.w !== W || FXB.h !== H) {
        if (FXB.frame) { FXB.frame.dispose(); const j = madeTex.indexOf(FXB.frame); if (j >= 0) madeTex.splice(j, 1); }
        FXB.frame = new THREE.FramebufferTexture(W, H); FXB.frame.minFilter = FXB.frame.magFilter = THREE.LinearFilter; madeTex.push(FXB.frame); FXB.w = W; FXB.h = H; }
      try { const gl = r.getContext(), first = !FXB.err; if (first) gl.getError();
        r.copyFramebufferToTexture(FXB.frame);
        if (first) { FXB.err = 1; const e = gl.getError(); if (e !== gl.NO_ERROR) { FXB.ok = false; UA.uK.value = 0; UF.uK.value = 0; console.warn('R100: the bloom cannot copy this drawing buffer (' + e + '); off for the session'); return; } } }
      catch (err) { FXB.ok = false; UA.uK.value = 0; UF.uK.value = 0; console.warn('R100: the bloom is off for the session', err); return; }
      const w4 = Math.max(2, Math.round(W / 4)), h4 = Math.max(2, Math.round(H / 4)), w8 = Math.max(2, Math.round(w4 / 2)), h8 = Math.max(2, Math.round(h4 / 2)), w16 = Math.max(2, Math.round(w8 / 2)), h16 = Math.max(2, Math.round(h8 / 2));
      const A = fxbTarget(0, w4, h4), B = fxbTarget(1, w8, h8), C = fxbTarget(2, w16, h16), D = fxbTarget(3, w8, h8), E = fxbTarget(4, w4, h4);
      const ar = r.info.autoReset, su = r.shadowMap.autoUpdate; r.info.autoReset = false; r.shadowMap.autoUpdate = false;
      try {
        let U = fxbBright.uniforms; U.uSrc.value = FXB.frame; U.uTx.value.set(1 / W, 1 / H); fxbPass(r, fxbBright, A);
        U = fxbDown.uniforms; U.uSrc.value = A.texture; U.uTx.value.set(1 / w4, 1 / h4); fxbPass(r, fxbDown, B);
        U.uSrc.value = B.texture; U.uTx.value.set(1 / w8, 1 / h8); fxbPass(r, fxbDown, C);
        U = fxbUp.uniforms; U.uMix.value = 0.4; U.uSrc.value = C.texture; U.uFine.value = B.texture; U.uTx.value.set(1.4 / w16, 1.4 / h16); fxbPass(r, fxbUp, D);
        U.uMix.value = 0.45; U.uSrc.value = D.texture; U.uFine.value = A.texture; U.uTx.value.set(1.4 / w8, 1.4 / h8); fxbPass(r, fxbUp, E);
      } finally { r.setRenderTarget(rt0); r.info.autoReset = ar; r.shadowMap.autoUpdate = su; }
      UA.uBloom.value = UF.uBloom.value = E.texture; UA.uK.value = UF.uK.value = FXB.k; UF.uFrame.value = FXB.frame;
      /* (the hit's centre and the wheel's rim, where this lens sees them: the rim's eight points' box as its ellipse) */
      UF.uImp.value = FXB.imp; if (FXB.imp > 0.002) { if (fxbScreen(cam, FXB.impP.x, FXB.impP.y, FXB.impP.z, _fxbI)) UF.uImpC.value.copy(_fxbI); else UF.uImpC.value.set(0.5, 0.5); }
      UF.uRingKW.value.x = 0;
      const R = FXB.ring;
      if (R && R.k > 0.01) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, ok = true;
        for (let i = 0; i < 8 && ok; i++) { const a = i / 8 * Math.PI * 2; if (!fxbScreen(cam, R.x + Math.cos(a) * R.r, 0.05, R.z + Math.sin(a) * R.r, _fxbR)) { ok = false; break; }
          x0 = Math.min(x0, _fxbR.x); x1 = Math.max(x1, _fxbR.x); y0 = Math.min(y0, _fxbR.y); y1 = Math.max(y1, _fxbR.y); }
        if (ok) { UF.uRing.value.set((x0 + x1) / 2, (y0 + y1) / 2, Math.max(1e-3, (x1 - x0) / 2), Math.max(1e-3, (y1 - y0) / 2)); UF.uRingKW.value.x = R.k; } }
    };
    /* a hit on the picture (strength k, 0..1) where it struck; the stronger of two standing hits stands */
    function fxbImpact(x, y, z, k) { const ft = FS5.fxT || 0, left = FXB.impT >= 0 ? Math.max(0, 1 - (ft - FXB.impT) / 0.26) : 0;
      if (k >= FXB.impK * left * left) { FXB.impT = ft; FXB.impK = Math.min(1, k); FXB.impP.set(x, y, z); } }
    /* (each frame of the fight: the hit's strength now on the effects' own clock (a freeze holds it), and the frame drawn
       again only while something bends it) */
    function fxbFrame() { const ft = FS5.fxT || 0, u = FXB.impT >= 0 ? (ft - FXB.impT) / 0.26 : 1;
      FXB.imp = u < 1 ? FXB.impK * (1 - u) * (1 - u) : 0;
      fxbMesh.material = FXB.ok && (FXB.imp > 0.002 || (FXB.ring && FXB.ring.k > 0.01)) ? fxbFull : fxbAdd; }
    function fxbClear() { FXB.impT = -1; FXB.impK = 0; FXB.imp = 0; FXB.ring = null; fxbMesh.material = fxbAdd; }

    /* THE EFFECTS' LIGHT (1): the four brightest of the fight's lights this frame (a light: its place, colour, strength and
       reach in metres), and the hook that puts them in the lens's frame as the picture is drawn (the first thing drawn:
       the lens is where the engine has finally put it, the boom and the shake laid on) */
    const _fxlCol = new THREE.Color(), fxlCand = [];
    function fxlAdd(x, y, z, hex, I, r) { if (I > 0.02) fxlCand.push({ x, y, z, hex, I, r }); }
    const fxlHook = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); g.setDrawRange(0, 0); owned.push(g);
      const m = new THREE.RawShaderMaterial({ vertexShader: 'attribute vec3 position;\nvoid main(){ gl_Position = vec4(position, 1.0); }', fragmentShader: 'precision mediump float;\nvoid main(){ gl_FragColor = vec4(0.0); }' }); mats.push(m);
      const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.renderOrder = -1e9; FSG.add(me); FX_PERM.add(me); return me; })();
    fxlHook.onBeforeRender = (r, sc, cam) => { const n = FXL5.U.uFxlN.value;
      for (let i = 0; i < n; i++) { const Wv = FXL5.W[i]; _fxbP.set(Wv.x, Wv.y, Wv.z).applyMatrix4(cam.matrixWorldInverse); FXL5.V[i].set(_fxbP.x, _fxbP.y, _fxbP.z, Wv.w); } };
    function fxlFrame() {
      fxlCand.length = 0;
      for (const B of fsBalls) if (B.on && B.core.visible) fxlAdd(B.core.position.x, B.core.position.y, B.core.position.z, 0xff8a2a, 2.8 * (B.ai ? 0.75 : 1), 4.5);
      for (const L of fsBlooms) if (L.on) { const u = c01(L.t / (L.fire ? 0.9 : 0.6)); fxlAdd(L.s.position.x, L.s.position.y, L.s.position.z, L.fire ? 0xff9a3a : L.col, (L.fire ? 5.5 : 3.5) * Math.min(1.3, L.k) * (1 - u) * (1 - u), L.fire ? 5.5 : 4.5); }
      for (const F of fsFlares) if (F.t >= 0) fxlAdd(F.s.position.x, F.s.position.y, F.s.position.z, 0xffc860, 3.0 * (1 - F.t / 0.22) * (F.k || 1), 3.5);
      if (fsWaveFlash.t >= 0) { const u = c01(fsWaveFlash.t / 0.45); fxlAdd(fsWaveFlash.x, 0.7, fsWaveFlash.z, FS_COL.gold, 3.0 * Math.pow(1 - u, 1.4), 7); }
      for (const C of fsPillars) if (C.t >= 0) { const u = c01(C.t / C.T); fxlAdd(C.me.position.x, 1.3, C.me.position.z, C.me.material.color.getHex(), 3.5 * C.k * Math.pow(1 - u, 1.5), 5); }
      if (fsGoldHalo.visible) fxlAdd(fsGoldHalo.position.x, fsGoldHalo.position.y, fsGoldHalo.position.z, FS_COL.gold, 2.4 * fsGoldHalo.material.opacity, 4);
      for (const B of fsBeams) if (B.t >= 0 && B.core.visible) fxlAdd((B.a.x + B.b.x) / 2, (B.a.y + B.b.y) / 2, (B.a.z + B.b.z) / 2, FS_COL.violet, 2.6 * B.core.material.opacity, 3.5);
      for (const [F, hex] of [[FXR.lend, FS_COL.violet], [FXR.togP, FS_COL.gold], [FXR.togZ, FS_COL.violet]]) if (F.visible) fxlAdd(F.position.x, 1.1, F.position.z, hex, 3.0 * F.material.uniforms.uA.value, 3.5);
      for (const S of fsStreaks) if (S.on && S.fx.visible) fxlAdd(S.dots[0].position.x, S.dots[0].position.y, S.dots[0].position.z, fsPale(S) ? FS_COL.pale : FS_COL.gold, 1.2, 3);
      if (CAGE5.group.visible) { const g = CAGE5.group.position; fxlAdd(g.x, 1.0, g.z, FS_COL.violet, 0.9, 2.8); }
      fxlCand.sort((a, b) => b.I - a.I);
      const n = Math.min(4, fxlCand.length);
      for (let i = 0; i < n; i++) { const c = fxlCand[i]; FXL5.W[i].set(c.x, c.y, c.z, c.r); _fxlCol.setHex(c.hex); FXL5.C[i].set(_fxlCol.r * c.I, _fxlCol.g * c.I, _fxlCol.b * c.I, 0); }
      FXL5.U.uFxlN.value = n;
    }
    /* (2): the lit surfaces given them: the court's own (every lit surface the chapter has made by now: its walls, its paving,
       its house), Grandmaster Pho's (after his look D: his skin, drawn unlit, carries them too), his student's at both his
       levels; the nine's own look reads them in c_cast.js */
    { let nW = 0; for (const m of mats.slice()) if (!m.transparent && fxlPatch(m)) nW++;
      FXL5.counts = { world: nW, pho: 0, zav: 0 };
      const person = (P, k) => { if (!P || !P.model) return; P.model.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) if (fxlPatch(m)) FXL5.counts[k]++; }); };
      whenReady(cast.pho, P => person(P, 'pho')); whenReady(cast.zav, P => person(P, 'zav'));
      if (have('p5zavierh')) parseOnce('p5zavierh').then(({ scene }) => { scene.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) if (fxlPatch(m)) FXL5.counts.zav++; }); }).catch(() => {}); }

    /* RIBBONS (4): a strip of up to FXRB_N points laid across the line of sight, its half-width from `w0` at the head to
       `w1` at the tail; flame running back along it through the ramp it is given (added light, no smoke) */
    const FXRB_N = 22;
    const FXRB_FS = [
      'varying vec2 vUv; uniform float uT, uA, uHeat, uSeed; uniform vec3 uK0, uK1, uK2, uK3, uK4;',
      'float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
      'float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
      '  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y); }',
      'vec3 ramp(float t){ return t < 0.25 ? mix(uK0, uK1, t * 4.0) : t < 0.5 ? mix(uK1, uK2, t * 4.0 - 1.0) : t < 0.75 ? mix(uK2, uK3, t * 4.0 - 2.0) : mix(uK3, uK4, clamp(t * 4.0 - 3.0, 0.0, 1.0)); }',
      'void main(){ float u = vUv.x, v = abs(vUv.y * 2.0 - 1.0);',
      '  float n = vn(vec2(u * 9.0 - uT * 11.0 + uSeed, vUv.y * 2.2 + uT * 0.8)) * 0.6 + vn(vec2(u * 21.0 - uT * 17.0, vUv.y * 4.4 - uSeed)) * 0.4;',
      '  float body = 1.0 - smoothstep(0.15, 1.0, v + (n - 0.5) * 0.9 * (0.3 + u));',
      '  float heat = body * pow(1.0 - u, 1.5) * (0.45 + 0.85 * n) * smoothstep(0.0, 0.08, u);',
      '  vec3 c = ramp(clamp(heat * 1.25, 0.0, 1.0)) * heat * uHeat;',
      '  if (c.r + c.g + c.b < 0.003) discard;',
      '  gl_FragColor = vec4(c * uA, 0.0); }'].join('\n');
    function fxRibbon(ramp, o = {}) {
      const g = new THREE.BufferGeometry(), pos = new Float32Array(FXRB_N * 2 * 3), uv = new Float32Array(FXRB_N * 2 * 2), idx = [];
      for (let i = 0; i < FXRB_N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      for (let i = 0; i < FXRB_N; i++) { uv[i * 4 + 1] = 0; uv[i * 4 + 3] = 1; }
      g.setIndex(idx); const pa = new THREE.BufferAttribute(pos, 3), ua = new THREE.BufferAttribute(uv, 2); pa.setUsage(THREE.DynamicDrawUsage); ua.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('position', pa); g.setAttribute('uv', ua); g.setDrawRange(0, 0); owned.push(g);
      const R = FX_RAMP[ramp];
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide, forceSinglePass: true,
        blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
        blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
        uniforms: { uT: { value: 0 }, uA: { value: 0 }, uHeat: { value: o.heat || 1.3 }, uSeed: { value: o.seed || 0 },
          uK0: { value: R[0] }, uK1: { value: R[1] }, uK2: { value: R[2] }, uK3: { value: R[3] }, uK4: { value: R[4] } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: FXRB_FS });
      mats.push(m);
      const me = new THREE.Mesh(g, m); me.visible = false; me.frustumCulled = false; me.renderOrder = o.ro || 5; FSG.add(me);
      return { me, g, pos, uv, w0: o.w0 || 0.2, w1: o.w1 || 0.03, pts: Array.from({ length: FXRB_N }, () => new THREE.Vector3()) };
    }
    const _rbC = new THREE.Vector3(), _rbT = new THREE.Vector3(), _rbV = new THREE.Vector3(), _rbS = new THREE.Vector3();
    /* (the strip through Rb.pts[0..n), the head first) */
    function fxRibbonLay(Rb, n) {
      if (n < 2) { Rb.me.visible = false; return; }
      camera.getWorldPosition(_rbC); const P = Rb.pts;
      for (let i = 0; i < n; i++) {
        const p = P[i], a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
        _rbT.subVectors(a, b); _rbV.subVectors(_rbC, p); _rbS.crossVectors(_rbT, _rbV); let l = _rbS.length(); if (l < 1e-7) { _rbS.set(0, 1, 0); l = 1; }
        const u = i / (n - 1), w = (Rb.w0 + (Rb.w1 - Rb.w0) * u) / l, o = i * 6;
        Rb.pos[o] = p.x + _rbS.x * w; Rb.pos[o + 1] = p.y + _rbS.y * w; Rb.pos[o + 2] = p.z + _rbS.z * w;
        Rb.pos[o + 3] = p.x - _rbS.x * w; Rb.pos[o + 4] = p.y - _rbS.y * w; Rb.pos[o + 5] = p.z - _rbS.z * w;
        Rb.uv[i * 4] = Rb.uv[i * 4 + 2] = u; }
      Rb.g.setDrawRange(0, (n - 1) * 6); Rb.g.attributes.position.needsUpdate = true; Rb.g.attributes.uv.needsUpdate = true; Rb.me.visible = true;
    }
    /* (a fireball's place on its own flight at its time tb: the same parabola the flight draws) */
    function fsBallAt(B, tb, out) { const u = c01(tb / B.T), H = B.H || (B.ai ? 0.6 : 0.8); out.lerpVectors(B.a, B.b, u); out.y += H * 4 * u * (1 - u); return out; }
    const FXRB_SECS = 0.32;
    for (const B of fsBalls) { B.rb = fxRibbon('orange', { w0: 0.17, w1: 0.025, heat: 1.35, seed: B.seed, ro: 5 }); B.rbEnd = -1; }
    for (const S of fsStreaks) S.rb = fxRibbon('pale', { w0: 0.075, w1: 0.012, heat: 1.25, ro: 5 });
    /* (a ball's ribbon: from its head back FXRB_SECS of its flight; once it has landed, its tail runs on into where it
       landed over a sixth of a second, thinning) */
    function fsBallRibbon(B, fxt, sz) {
      const Rb = B.rb; if (!fxOn('head')) { Rb.me.visible = false; return; }
      let tHead = B.t, tTail = B.t - FXRB_SECS, a = 1;
      if (!B.on) { if (B.rbEnd < 0) { Rb.me.visible = false; return; } tHead = B.T; tTail = B.T - FXRB_SECS + B.rbEnd * (FXRB_SECS / 0.16); a = 1 - c01(B.rbEnd / 0.16);
        if (tTail >= tHead - 1e-3 || a <= 0) { Rb.me.visible = false; B.rbEnd = -1; return; } }
      tTail = Math.max(0, tTail); const span = tHead - tTail; if (span < 0.02) { Rb.me.visible = false; return; }
      const n = Math.max(2, Math.min(FXRB_N, 2 + Math.floor(span / FXRB_SECS * (FXRB_N - 2))));
      for (let i = 0; i < n; i++) fsBallAt(B, tHead - span * i / (n - 1), Rb.pts[i]);
      Rb.w0 = 0.17 * sz; Rb.w1 = 0.025 * sz; fxRibbonLay(Rb, n);
      const U = Rb.me.material.uniforms; U.uT.value = fxt + B.seed; U.uA.value = a * (B.ai ? 0.8 : 1);
    }
    /* SWIRLS (R100, build 77): strands of energy spiralling up round a body as its power gathers or is given: three ribbons
       each, a third of a turn apart, their bright heads climbing from the feet to over the shoulders, their tails wound down
       behind them. Grandmaster Pho's in gold (the gathering, TOGETHER) or in his student's violet (LEND); his student's own
       in violet (TOGETHER). The strongest asked for each body this frame is the one drawn (fxSwirlAsk, then fxSwirlFrame
       at the frame's end); a gathering's strands rise again and again (`cycle`), a gift's once (`rise`) */
    const FXS = { P: [0, 1, 2].map(i => fxRibbon('gold', { w0: 0.08, w1: 0.025, heat: 1.5, seed: 1.7 * i + 0.3, ro: 6 })),
                  Z: [0, 1, 2].map(i => fxRibbon('violet', { w0: 0.08, w1: 0.025, heat: 1.5, seed: 2.3 * i + 1.1, ro: 6 })),
                  /* (R157: the wind drawn in round the stick before the Naga, in the pale ramp: c_yfilm.js asks it) */
                  W: [0, 1, 2].map(i => fxRibbon('pale', { w0: 0.06, w1: 0.018, heat: 1.2, seed: 3.1 * i + 0.7, ro: 6 })),
                  /* (R158: the Naga film's own gold and violet, made as P and Z are, for the two powers rising round Grandmaster Pho and
                     his student at its opening; the film asked P and Z, which hang from the fight's group and never drew in it) */
                  FP: [0, 1, 2].map(i => fxRibbon('gold', { w0: 0.08, w1: 0.025, heat: 1.5, seed: 1.7 * i + 0.3, ro: 6 })),
                  FZ: [0, 1, 2].map(i => fxRibbon('violet', { w0: 0.08, w1: 0.025, heat: 1.5, seed: 2.3 * i + 1.1, ro: 6 })),
                  req: { P: null, Z: null, W: null, FP: null, FZ: null } };
    /* (the wind's ribbons and the film's gold and violet are the Naga film's alone, and the fight's group is hidden while a film
       plays (c_fightstage.js: FSG), so they hang from the world; hidden by fxSwirlFrame whenever no frame asks for them, and by
       fsFxClear) */
    const FXS_FILM = FXS.W.concat(FXS.FP, FXS.FZ);
    for (const Rb of FXS_FILM) world.add(Rb.me);
    function fxSwirlAsk(w, g, ramp, k, o) { const q = FXS.req[w]; if (!g || !(k > 0.01) || (q && q.k >= k)) return; FXS.req[w] = { g, ramp, k: Math.min(1, k), o }; }
    function fxSwirlFrame(fxt) {
      for (const w of ['P', 'Z', 'W', 'FP', 'FZ']) {
        const q = FXS.req[w], S3 = FXS[w]; FXS.req[w] = null;
        if (!q || !fxOn('head')) { for (const Rb of S3) if (Rb.me.visible) Rb.me.visible = false; continue; }
        const o = q.o;
        for (let j = 0; j < 3; j++) {
          const Rb = S3[j], rise = o.cycle ? (((fxt * o.cycle + j / 3) % 1) + 1) % 1 : c01(o.rise - j * 0.08);
          const a0 = fxt * o.spin + j * 2.0944, yH = o.h0 + (o.h1 - o.h0) * rise, n = FXRB_N;
          for (let i = 0; i < n; i++) { const u = i / (n - 1), y = Math.max(o.h0, yH - u * o.len), a = a0 - u * o.turns * 6.2832, r = o.r * (1 + 0.3 * u);
            Rb.pts[i].set(q.g.x + Math.cos(a) * r, y, q.g.z + Math.sin(a) * r); }
          fxRibbonLay(Rb, n); fxRampSet(Rb.me.material, q.ramp);
          const U = Rb.me.material.uniforms; U.uT.value = fxt * 1.4 + j * 1.7; U.uA.value = q.k * (o.cycle ? Math.sin(Math.PI * rise) : 1);
        }
      }
    }

    /* ---------------------------------------------------------------- THE BUTTONS' PICTURES (drawn things, each in its
       act's own colour so a phone reads the act at a glance; no person is drawn: v21.16) */
    function fsIcon(draw) { const [c, x] = fsCanvas(96); x.lineCap = 'round'; x.lineJoin = 'round'; draw(x); return c; }
    const FS_ICON = {
      /* (bold enough to read in a button's 42 %: each fills most of its square; v26.0's phone at 360 points as the floor) */
      flame: fsIcon((x) => { const g = x.createLinearGradient(48, 92, 48, 6); g.addColorStop(0, '#ff2a4a'); g.addColorStop(0.55, '#ff6a7c'); g.addColorStop(1, '#fff1e8');
        x.fillStyle = g; x.beginPath(); x.moveTo(48, 4); x.bezierCurveTo(70, 30, 86, 46, 84, 64); x.bezierCurveTo(82, 84, 66, 93, 48, 93); x.bezierCurveTo(30, 93, 14, 84, 12, 64);
        x.bezierCurveTo(10, 46, 26, 30, 48, 4); x.closePath(); x.fill();
        x.fillStyle = '#fff6ee'; x.beginPath(); x.ellipse(48, 68, 13, 18, 0, 0, Math.PI * 2); x.fill(); }),
      shock: fsIcon((x) => { x.strokeStyle = '#ffcf6a'; x.lineWidth = 10; x.beginPath(); x.arc(48, 48, 37, 0, Math.PI * 2); x.stroke();
        x.lineWidth = 6; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; x.beginPath(); x.moveTo(48 + Math.cos(a) * 13, 48 + Math.sin(a) * 13); x.lineTo(48 + Math.cos(a) * 31, 48 + Math.sin(a) * 31); x.stroke(); }
        x.fillStyle = '#fff0c8'; x.beginPath(); x.arc(48, 48, 10, 0, Math.PI * 2); x.fill(); }),
      bag: fsIcon((x) => { x.fillStyle = '#2a2f3a'; x.strokeStyle = '#e8ecf4'; x.lineWidth = 6;
        x.beginPath(); x.moveTo(32, 26); x.bezierCurveTo(6, 44, 8, 92, 48, 92); x.bezierCurveTo(88, 92, 90, 44, 64, 26); x.closePath(); x.fill(); x.stroke();
        x.beginPath(); x.moveTo(26, 24); x.quadraticCurveTo(48, 38, 70, 24); x.stroke(); x.beginPath(); x.moveTo(40, 8); x.lineTo(38, 26); x.moveTo(56, 8); x.lineTo(58, 26); x.stroke(); }),
      bind: fsIcon((x) => { const g = x.createRadialGradient(40, 38, 6, 48, 48, 44); g.addColorStop(0, 'rgba(230,220,255,0.95)'); g.addColorStop(0.45, 'rgba(155,107,255,0.55)'); g.addColorStop(1, 'rgba(201,176,255,1)');
        x.fillStyle = g; x.beginPath(); x.arc(48, 48, 42, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#e6dcff'; x.lineWidth = 7; x.stroke(); }),
      lend: fsIcon((x) => { x.strokeStyle = '#c9b0ff'; x.lineWidth = 8; for (let i = 0; i < 5; i++) { const px = 14 + i * 17; x.beginPath(); x.moveTo(px, 8); x.lineTo(px, 78); x.stroke(); }
        x.lineWidth = 6; x.beginPath(); x.ellipse(48, 82, 40, 9, 0, 0, Math.PI * 2); x.stroke(); }),
      together: fsIcon((x) => { x.lineWidth = 9; x.strokeStyle = '#ffcf6a'; x.beginPath(); x.arc(34, 48, 26, 0, Math.PI * 2); x.stroke();
        x.strokeStyle = '#c9b0ff'; x.beginPath(); x.arc(62, 48, 26, 0, Math.PI * 2); x.stroke(); x.strokeStyle = '#ff4a62'; x.lineWidth = 7; x.beginPath(); x.moveTo(48, 6); x.quadraticCurveTo(80, 48, 48, 90); x.stroke(); })
    };

    /* ---------------------------------------------------------------- THE FIGHT'S SOUNDS (the manifest's map; each a
       literal name). One-shots from where they happen (panned by where it is on the screen), dealt in turn from a list;
       the cue volume is the manifest's */
    const FS_DEAL = { swing: ['u5swing1', 'u5swing2'], ball: ['u5fire1', 'u5fire2', 'u5fire3'], land: ['u5land1', 'u5land2'], tired: ['u5tired1', 'u5tired2'],
                      bind: ['u5bind1', 'u5bind2'], sniff: ['u5sniff1', 'u5sniff2', 'u5sniff3'], drawn: ['u5drawn1', 'u5drawn2'], rise: ['u5rise1', 'u5rise2'],
                      strain: ['u5strain1', 'u5strain2', 'u5strain3'], bars: ['u5barring1', 'u5barring2'], gather: ['u5gather1', 'u5gather2'],
                      note: ['u5note1', 'u5note2', 'u5note3', 'u5note4', 'u5note5', 'u5note6', 'u5note7', 'u5note8', 'u5note9'],
                      pvhit: ['u5pvhit1', 'u5pvhit2'], pvbind: ['u5pvbind1', 'u5pvbind2'], pvstrug: ['u5pvstrug1', 'u5pvstrug2'] };   // (R43: the nine's own cries)
    const FS_HIT = { come: 'u5hitc', slip: 'u5hits', hide: 'u5hith' };
    const FS_VOICE = { come: 'u5ncome', slip: 'u5nslip', hide: 'u5nhide' };
    const fsDealN = {};
    const fsDeal = (k) => { const L = FS_DEAL[k], i = (fsDealN[k] = (fsDealN[k] || 0) + 1); return L[(i - 1) % L.length]; };
    /* every sound the fight can ask for, warmed as its brief opens (v10.2) */
    const FS_WARM = ['u5goldboom', 'u5goldhit', 'u5bindsnap', 'u5auraup', 'u5bagrush', 'u5togboom', 'u5boom1', 'u5boom2', 'u5punch', 'u5cinders', 'u5roar', 'u5swing1', 'u5swing2', 'u5fire1', 'u5fire2', 'u5fire3', 'u5flight', 'u5land1', 'u5land2', 'u5hitc', 'u5hits', 'u5hith', 'u5ruby', 'u5tired1', 'u5tired2',
      'u5slipthru', 'u5stale', 'u5bind1', 'u5bind2', 'u5bindhold', 'u5bindstale', 'u5bindpop', 'u5sniff1', 'u5sniff2', 'u5sniff3', 'u5sournote', 'u5ripple', 'u5shown',
      'u5strain1', 'u5strain2', 'u5strain3', 'u5lend', 'u5lendback', 'u5cagehum', 'u5cagethin', 'u5waveready', 'u5windup', 'u5robe', 'u5wave', 'u5lampflare', 'u5wavebreak',
      'u5drawn1', 'u5drawn2', 'u5baginhale', 'u5bagsnap', 'u5rise1', 'u5rise2', 'u5ncome', 'u5nslip', 'u5nhide', 'u5barring1', 'u5barring2', 'u5sink', 'u5gather1',
      'u5gather2', 'u5zbreath', 'u5unrise', 'u5cagecrack', 'u5stagger', 'u5cagewhole', 'u5murmur3', 'u5swpho', 'u5swzav', 'u5tagsweep', 'u5plant', 'u5shape', 'u5shapeloop',
      'u5togfill', 'u5done', 'u5broken', 'u5start', 'u5ready', 'u5note1', 'u5note2', 'u5note3', 'u5note4', 'u5note5', 'u5note6', 'u5note7', 'u5note8', 'u5note9',
      'u5m7low', 'u5m7drum', 'u5m7line', 'u5m7flute', 'u5m7voice', 'u5m8surge', 'u5m10last',
      'u5pvhit1', 'u5pvhit2', 'u5pvbind1', 'u5pvbind2', 'u5pvstrug1', 'u5pvstrug2',
      'u5shockhit', 'u5bindshatter', 'u5togrise', 'u5togloop', 'u5togpress'];   // (R61, R74, R68)
    const _fsP = new THREE.Vector3();
    function fsPan(x, z, y = 1.0) { _fsP.set(x, y, z).project(camera); return Math.max(-0.8, Math.min(0.8, (_fsP.z > 1 ? -_fsP.x : _fsP.x) * 0.8)); }
    function fsFx(name, vol, x, z) {
      if (!worldSfx || (soundOff && soundOff())) return null;
      return worldSfx(name, vol, 0.97 + 0.06 * (FS5.srand ? FS5.srand() : 0.5), x == null ? 0 : fsPan(x, z));   // (a stream of its own: the rules' is theirs)
    }
    /* THE LOOPS the fight holds (the cage's hum and its thinning, his murmur, each Prai's voice, each bubble's held note, the
       tall shape, M7's five stems, M10): each a source the part keeps, its gain aimed each frame (eased over `tau`) and, a
       moment later, at nothing: so a loop the frame stops renewing goes quiet by itself (the plan's 6.1). A Prai's voice
       is panned as it moves (a panner put between the source and its gain) */
    const fsLoops = new Map();
    function fsLoopStart(L) {
      if (!worldSfx || (soundOff && soundOff())) return false;
      const s = worldSfx(L.name, 0.0001, 1, 0); if (!s || !s.buffer || !s.__g) { if (s) try { s.stop(); } catch (e) { } return false; }
      s.loop = true; s.loopStart = 0.06; s.loopEnd = Math.max(0.2, s.buffer.duration - 0.06);
      if (L.pan && s.context && s.context.createStereoPanner) { try { const pn = s.context.createStereoPanner(); s.disconnect(); s.connect(pn); pn.connect(s.__g); L.pn = pn; } catch (e) { L.pn = null; } }
      L.s = s; L.g = s.__g; L.set = -1; return true;
    }
    function fsLoop(key, name, want, o = {}) {
      let L = fsLoops.get(key);
      if (!L) { L = { key, name, s: null, g: null, pn: null, want: 0, set: -1, pan: !!o.pan, tau: o.tau || 0.13, panTo: 0, seen: true }; fsLoops.set(key, L); }
      L.want = Math.max(0, want); L.seen = true; if (o.tau) L.tau = o.tau; if (o.x != null) L.panTo = fsPan(o.x, o.z);
      return L;
    }
    /* the five stems, started in one instant or not at all (any not yet decoded: none starts, and it is tried again) */
    const FS_STEMS = ['u5m7low', 'u5m7drum', 'u5m7line', 'u5m7flute', 'u5m7voice'];
    function fsStemsStart() {
      if (FS5.stemsOn || !worldSfx || (soundOff && soundOff())) return;
      const got = [];
      for (const n of FS_STEMS) { const s = worldSfx(n, 0.0001, 1, 0); if (!s || !s.buffer || !s.__g) { if (s) try { s.stop(); } catch (e) { } for (const q of got) try { q.stop(); } catch (e) { } return; } got.push(s); }
      got.forEach((s, i) => { s.loop = true; s.loopStart = 0.06; s.loopEnd = Math.max(0.2, s.buffer.duration - 0.06);
        const L = fsLoop('stem' + i, FS_STEMS[i], 0, { tau: 0.133 }); L.s = s; L.g = s.__g; L.set = -1; L.stem = true; });
      FS5.stemsOn = true;
    }
    function fsLoopsTick() {
      const ac = (() => { for (const L of fsLoops.values()) if (L.s && L.s.context) return L.s.context; return null; })();
      const now = ac ? ac.currentTime : 0;
      for (const L of fsLoops.values()) {
        if (!L.seen) L.want = 0;
        L.seen = false;
        if (!L.s) { if (L.want > 0.002 && !L.stem && !fsLoopStart(L)) continue; if (!L.s) continue; }
        const g = L.g.gain;
        try {
          if (g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(now); else { g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); }
          g.setTargetAtTime(L.want, now, L.tau);
          g.setTargetAtTime(0, now + 0.35, 0.12);                 // (renewed every frame: if the frame stops, it goes quiet)
          if (L.pn) L.pn.pan.setTargetAtTime(L.panTo, now, 0.12);
        } catch (e) { }
      }
    }
    /* a one-shot the part holds (M8 under the surge) brought down and stopped */
    function fsFade(s, secs) { if (!s || !s.__g || !s.context) return; try { const t = s.context.currentTime, g = s.__g.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + secs); s.stop(t + secs + 0.05); } catch (e) { } }
    function fsLoopsStop() {
      for (const L of fsLoops.values()) if (L.s) { try { const t = L.s.context.currentTime; L.g.gain.cancelScheduledValues(t); L.g.gain.setValueAtTime(L.g.gain.value, t); L.g.gain.linearRampToValueAtTime(0.0001, t + 0.25); L.s.stop(t + 0.3); } catch (e) { } }
      fsLoops.clear(); FS5.stemsOn = false;
    }

    /* ---------------------------------------------------------------- THE WORDS (DATA.words: the sheet's) */
    const fsWords = () => DATA.words;
    /* (any why the rules answer is said by its own word on the sheet, `why` and its name: whyNone, whyGold, whyLendFirst,
       whyBindFirst, and whatever the rules come to answer; one with no word is not blocked here, so its press reaches
       the rules, which refuse it themselves) */
    function fsWhy(why) { const w = fsWords(); if (!why) return null; const k = 'why' + why[0].toUpperCase() + why.slice(1); return w[k] || null; }
    /* a line of the rules: said (its take), and captioned above the thumbs whether or not the sound is (the plan's 7.1) */
    function fsSay(key) {
      const L = LINES[key]; if (!L) return;
      FS5.lastLine = key; FS5.heard.push(key); if (FS5.heard.length > 120) FS5.heard.shift();
      if (kit && kit.captions) kit.captions([{ at: 0, end: (SECS[key] || 2.5) + 0.4, text: L[2], sub: WHO[L[0]] || '' }]);
      if (worldSfx && !(soundOff && soundOff())) worldSfx(key, 1, 1, 0);
      FS5.lineEnd = FS5.wall + (SECS[key] || 2.5);                       // (when this line is done: the Naga's film waits for it)
    }

    /* ---------------------------------------------------------------- THE NINE ON THE COURT, as the rules have them */
    const fsPraiP = (id) => PRAI5.list[id - 1] || null;
    /* each one's look, eased toward its state (how far into the paving, how strong, how tall, its lean) */
    const fsVis = Array.from({ length: 9 }, () => ({ y: -1.9, a: 0, s: 1, lean: 0, sh: 0, was: '', vt: 0, voice: null,
                                                    lx: null, lz: 0, spd: 0, hd: 0, ry: null, hit: '', hitT: 0, strugT: 1.5 }));   // (R43: its walk, its turn, a hit's take)
    const FS_SUNK = -1.9;
    function fsPraiReset(stand) {
      PRAI5.list.forEach((P, i) => { const V = fsVis[i]; V.was = ''; V.kt = -1; V.vt = 0; V.sh = 0; V.lx = null; V.spd = 0; V.ry = null; V.hit = ''; V.hitT = 0; V.strugT = 1.5 + 0.4 * i;
        PRAI5.burn(P, 1); PRAI5.cool(P, 0);                    // (R47: on fire again, as it rose)
        if (stand) { V.y = 0; V.a = 1; V.s = 1; V.lean = 0; } else { V.y = FS_SUNK; V.a = 0; V.s = 1; V.lean = 0; } });
    }
    /* where the nine stand while the brief is read: as the preparation's turn leaves them (the lesson's in the middle, the
       others where each will enter from), facing him */
    function fsNineStand() {
      const F = fightStart();
      PRAI5.list.forEach((P, i) => { const at = i === 0 ? F.lesson : (F.entry[(i - 1) % Math.max(1, F.entry.length)] || F.lesson);
        P.hidden = false; P.group.rotation.order = 'YXZ'; P.group.rotation.x = 0; P.group.scale.setScalar(1);
        put(P, at.x, at.z, faceTo(at.x, at.z, F.zav.x, F.zav.z)); if (P.ready) P.group.visible = true; PRAI5.alpha(P, 1); });
      PRAI5.look('trance');
    }
    function fsPraiFrame(wdt) {
      const st = FS5.st, zw = cast.zav ? cast.zav.group.position : { x: 0, z: 0 }, pw = cast.pho ? cast.pho.group.position : { x: 0, z: 0 };
      const k = (secs) => 1 - Math.exp(-wdt / Math.max(0.01, secs));
      st.prai.forEach((p, i) => {
        const P = PRAI5.list[i], V = fsVis[i]; if (!P) return;
        const w = fsW(p.x, p.z); let tY = 0, tA = 1, tS = 1, tL = 0, ry = faceTo(w.x, w.z, zw.x, zw.z), shake = 0, ease = 0.35;
        switch (p.st) {
          case 'waiting': case 'gathered': tY = FS_SUNK; tA = 0; ease = 0.4; break;
          case 'entering': { if (V.a > 0.9 && V.y > -0.1) break;                 // (already standing there: the lesson's, from the brief)
            const u = smo(c01(p.t / Math.max(0.05, FN5.enterSecs || 1))); V.y = FS_SUNK * (1 - u); V.a = u; tY = V.y; tA = V.a; ease = 0; break; }
          case 'coming': tL = 0.14; if (p.kind === 'slip') tL = 0.2; break;
          case 'pressing': tL = 0.24; shake = 0.035; break;
          case 'through': tL = 0.3; shake = 0.05; tA = 1; break;
          case 'fleeing': tL = -0.1; ry = faceTo(w.x, w.z, fsW(p.fx, p.fz).x, fsW(p.fx, p.fz).z); if (p.t > (FN5.fleeSecs || 1) * 0.55) { tY = FS_SUNK; tA = 0; ease = 0.3; } break;
          case 'hidden': case 'beneath': tY = FS_SUNK; tA = 0; ease = 0.35; break;
          case 'shown': ease = 0.4; break;
          case 'bound': tL = 0.05; break;
          case 'held': tS = 0.58; tA = 0.62; break;
          case 'tired': tS = 0.55; tA = 0.6; tL = 0.25; break;
          case 'rushing': tL = 0.3; ry = faceTo(w.x, w.z, pw.x, pw.z); ease = 0.15; break;
          case 'drawn': { const u = c01(p.t / Math.max(0.05, FN5.bagSecs || 1)); tS = 0.55 * (1 - 0.8 * u); tA = 0.6 * (1 - u); ease = 0; V.s = tS; V.a = tA; break; }
          case 'shape': break;                                         // (the surge's own: fsSurgeFrame)
          case 'laid': tS = 0.55; tA = 0.65; tL = 0.55; break;   // (R47: and cool, its fire out: below)
        }
        if (p.st === 'shape') return;
        if (ease > 0) { const q = k(ease); V.y += (tY - V.y) * q; V.a += (tA - V.a) * q; V.s += (tS - V.s) * k(0.3); V.lean += (tL - V.lean) * k(0.25); }
        else { V.lean += (tL - V.lean) * k(0.25); }
        const vis = V.a > 0.02 && V.y > FS_SUNK + 0.05;
        P.hidden = !vis; if (P.ready) P.group.visible = vis;
        if (!vis) { V.was = p.st; V.lx = null; V.ry = null; return; }
        V.sh += wdt;
        const jx = shake ? Math.sin(V.sh * 31 + i) * shake : 0, jz = shake ? Math.cos(V.sh * 27 + i * 2) * shake : 0;
        /* (one waiting its turn, or gathered, has no place in the rules: it sinks where it stood) */
        if (p.st === 'waiting' || p.st === 'gathered') put(P, P.group.position.x, P.group.position.z, P.group.rotation.y, V.y);
        else { let kx = 0, kz = 0;
          /* (R94: thrown back by a hit and coming back: out in 70 ms, home over about half a second; still while the hit holds) */
          if (V.kt != null && V.kt >= 0) { if (FS5.wall >= (FS5.stopUntil || 0)) V.kt += wdt;
            const t = V.kt, o = t < 0.07 ? t / 0.07 : Math.exp(-(t - 0.07) / 0.16); kx = V.kx * V.kA * o; kz = V.kz * V.kA * o; if (t > 1) V.kt = -1; }
          put(P, w.x + jx + kx, w.z + jz + kz, ry, V.y); }
        P.group.rotation.order = 'YXZ'; P.group.rotation.x = V.lean; P.group.scale.setScalar(V.s);
        /* (R47: one the Naga laid is cool, its fire out; every other burns) */
        { const laid = p.st === 'laid'; PRAI5.burn(P, laid ? 0 : 1); PRAI5.cool(P, laid ? 1 : 0); }
        PRAI5.alpha(P, V.a);
        fsPraiTake(P, V, p, wdt, w, zw);
        V.was = p.st;
      });
    }
    /* R43 (23 Nov 2026, Chad: "add animations to the prais, walking animations, passive idle animations and animations when
       getting hit or binded, with sound effects and voices"): WHAT EACH ONE'S BODY DOES, from what the rules have it do.
       Its speed over the paving read from where it is drawn, frame to frame (eased): moving on its own way (coming,
       through, shown, rushing, and the prowl round him while it waits its turn) it WALKS, the slow unsteady walk, and the
       library's walk once it goes faster than a metre a second, each at the rate the ground it covers asks (its own pace,
       read from the planted foot: c_cast.js PRAI5.takes), turned along its way; still, it stands in its rest, turned to
       him. In a bubble (bound, held) and drawn to the bag it STRUGGLES (the loop of its thrashing), and is heard now and
       then (u5pvstrug, one at a time, never over a line). Struck (fsPraiHit: the land event) it FLINCHES where it stands,
       or, chased away, STAGGERS back (its take's travel pinned: the rules carry it) turned to the fire; the rise and the
       sinking keep their rest. A take is a pose of the cast's own clock (peopleTick), so a hidden tab and a slow phone
       change nothing of the rules */
    const FS_WALK = { slow: 'Unsteady_Walk', fast: 'Walking', fastAt: 1.05, minSpd: 0.12 };
    function fsPraiTake(P, V, p, wdt, w, zw) {
      if (!P.ready || !P.acts) return;
      const k = (secs) => 1 - Math.exp(-wdt / Math.max(0.01, secs));
      /* (its speed and its way over the ground, from where the rules have it: the shake at his bars is no walk) */
      const gx = w.x, gz = w.z;
      if (V.lx == null || wdt <= 0) { V.lx = gx; V.lz = gz; }
      else { const dx = gx - V.lx, dz = gz - V.lz, d = Math.hypot(dx, dz), inst = d / wdt;
        V.spd += (Math.min(4, inst) - V.spd) * k(0.18); if (d > 1e-4 && inst > 0.05) V.hd = Math.atan2(dx, dz);
        V.lx = gx; V.lz = gz; }
      const own = (p.st === 'coming' && !(p.stop > 0) && !(p.sv > 0)) || p.st === 'through' || (p.st === 'shown' && p.at !== 2 && !(p.sv > 0)) || p.st === 'rushing';
      let name = 'Idle_3', rate = 1, ry = faceTo(w.x, w.z, zw.x, zw.z);
      if (p.st === 'rushing') { const pw = cast.pho ? cast.pho.group.position : zw; ry = faceTo(w.x, w.z, pw.x, pw.z); }
      if (p.st === 'bound' || p.st === 'held') { name = 'Electrocution_Reaction'; rate = p.st === 'held' ? 0.7 : 1; }
      else if (p.st === 'drawn') { name = 'Electrocution_Reaction'; rate = 1.4; }
      else if (p.st === 'fleeing') { name = 'Hit_Reaction'; ry = faceTo(w.x, w.z, fsW(p.fx, p.fz).x, fsW(p.fx, p.fz).z) + Math.PI; }
      else if (own && V.spd > FS_WALK.minSpd) {
        name = V.spd > FS_WALK.fastAt ? FS_WALK.fast : FS_WALK.slow;
        const pace = (P.praiPace && P.praiPace[name]) || (name === 'Walking' ? 1.1 : 0.45);
        /* (R75's debug, B9: a Prai rushing him comes on at 2.2 m a second on a walk whose pace is 1.1: held to 1.7 times, its
           feet slid back a fifth of its speed; rushing, up to 2.1 times, its steps go with the ground, a frantic scuttle) */
        rate = Math.max(0.5, Math.min(p.st === 'rushing' ? 2.1 : 1.7, V.spd / Math.max(0.05, pace * (V.s || 1))));
        ry = V.hd;
      }
      /* (carried back by a setback or thrown by the gold: turned against the push; thrown, it staggers) */
      if (p.sv > 0) { ry = V.hd + Math.PI;
        if (p.sv >= 5 && !(V.hitT > 0) && P.acts.Hit_Reaction) { V.hit = 'Hit_Reaction'; V.hitT = 1.3; take(P, 'Hit_Reaction', 0.08, true); } }
      if (V.hitT > 0) { V.hitT -= wdt; if (p.st !== 'fleeing' && p.st !== 'drawn' && p.st !== 'gathered') { name = V.hit; rate = 1; } }
      if (!P.acts[name]) name = 'Idle_3';
      if (P.cur !== name) take(P, name, name === V.hit && V.hitT > 0 ? 0.08 : 0.3, name === V.hit && V.hitT > 0);
      if (p.st === 'fleeing' && V.was !== 'fleeing' && P.acts.Hit_Reaction) { take(P, 'Hit_Reaction', 0.08, true); }
      if (P.acts[name]) P.acts[name].timeScale = rate;
      /* (its turn eased, never snapped: a walk turns along its way, a struck one to the fire) */
      if (V.ry == null) V.ry = ry; else V.ry += angTo(V.ry, ry) * k(p.st === 'fleeing' ? 0.06 : 0.2);
      P.group.rotation.y = V.ry;
      /* (heard in its bubble now and then: one at a time, never over a line) */
      if (p.st === 'bound' || p.st === 'held') { V.strugT -= wdt;
        if (V.strugT <= 0) { const quiet = FS5.wall < (FS5.lineEnd || 0) || FS5.wall - (FS5.strugAt || -9) < 1.6;
          if (!quiet) { fsFx(fsDeal('pvstrug'), 0.42, w.x, w.z); FS5.strugAt = FS5.wall; }
          V.strugT = quiet ? 0.6 : 2.6 + 1.8 * (FS5.srand ? FS5.srand() : 0.5); } }
      else V.strugT = Math.max(V.strugT, 0.9);
    }
    /* (struck: a flinch where it stands, its cry; chased away, the stagger is its fleeing's own) */
    function fsPraiHit(p, result, w) {
      if (!p) return; const V = fsVis[p.id - 1], P = fsPraiP(p.id); if (!V) return;
      if (result === 'setback' || result === 'tired') { V.hit = 'Hit_Reaction_1'; V.hitT = 1.05; if (P && P.ready && P.acts && P.acts.Hit_Reaction_1) take(P, 'Hit_Reaction_1', 0.08, true); }
      if (result === 'setback' || result === 'tired' || result === 'chased') fsFx(fsDeal('pvhit'), result === 'setback' ? 0.5 : 0.75, w.x, w.z);
    }
    /* THE SURGE (stage 4): the last three drawn together into one tall shape over him, leaning in: by its end exactly where
       the Naga's film begins them (c_yfilm.js FILMS5.together: his place, those three offsets, 1.55 times their height, a
       lean of -0.35), so the film opens on the picture the fight left */
    const FS_SHAPE = { ox: [-0.18, 0.2, 0.0], oz: [0.25, 0.22, 0.45] };
    function fsSurgeFrame(wdt) {
      const st = FS5.st, zw = cast.zav ? cast.zav.group.position : { x: 0, z: 0 };
      const u = smo(c01((st.stageT || 0) / 2.2));
      let j = 0;
      st.prai.forEach((p, i) => { if (p.st !== 'shape') return; const P = PRAI5.list[i], V = fsVis[i]; if (!P) return;
        if (V.from == null) V.from = { x: P.group.position.x, z: P.group.position.z, s: V.s, lean: V.lean, a: V.a };
        const x = lp(V.from.x, zw.x + FS_SHAPE.ox[j], u), z = lp(V.from.z, zw.z + FS_SHAPE.oz[j], u);
        V.y = 0; V.a = lp(V.from.a, 1, u); V.s = lp(V.from.s, 1.55, u); V.lean = lp(V.from.lean, -0.35, u);
        P.hidden = false; if (P.ready) P.group.visible = true;
        put(P, x, z, faceTo(x, z, zw.x, zw.z), 0); P.group.rotation.order = 'YXZ'; P.group.rotation.x = V.lean; P.group.scale.setScalar(V.s); PRAI5.alpha(P, V.a);
        j++; });
    }

    /* ---------------------------------------------------------------- THE EFFECTS' FRAME */
    const _fsA = new THREE.Vector3(), _fsB = new THREE.Vector3(), _fsC = new THREE.Vector3();
    /* the Naga's mouth: the stick's head in his hand (w5nagastaff: 1.40 m, its head at the top) */
    function fsMouth(out) { const g = things.nagaStaff; if (g && g.visible) { g.updateWorldMatrix(true, false); return out.set(0, 1.34, 0).applyMatrix4(g.matrixWorld); }
      const p = cast.pho ? cast.pho.group.position : { x: 0, z: 0 }; return out.set(p.x, 1.8, p.z); }
    function fsHead(P, out, y = 1.62) { if (P && P.ready && P.head) { P.head.getWorldPosition(out); return out; } const g = P ? P.group.position : { x: 0, z: 0 }; return out.set(g.x, y, g.z); }
    /* (let go `wait` seconds after the press: at the top of his swing, from where the stick's head is then; it lands when
       the rules land it, the flight the shorter by the wait) */
    function fsBallStart(f, wait = 0) {
      const B = fsBalls.find(b => !b.on) || fsBalls[0];
      B.on = true; B.t = 0; B.wait = Math.max(0, wait); B.T = Math.max(0.25, (FN5.flight || 0.7) - B.wait); B.ai = !!f.ai; B.id = f.id || 0; B.hist.length = 0;
      B.rbEnd = -1;
      fsMouth(B.a); const w = fsW(f.x, f.z); B.b.set(w.x, 1.3, w.z);
      if (!f.id && !f.cloud) B.b.y = 0.05;
      if (!B.wait) fsBallGo(B);
    }
    /* let go: its sound, a flare at the Naga's mouth and a spit of sparks off it */
    /* (R33, lens 3's L3-09: its arc was a fixed 0.8 m, so a ball thrown past his student at his head's height went through
       it. Its rise is now made enough to carry it 0.45 m over the head of whichever of the two stands within 0.6 m of its line,
       up to 2 m; otherwise as it was) */
    const _fbHd = new THREE.Vector3();
    function fsBallArc(B) {
      let H = B.ai ? 0.6 : 0.8; const ax = B.a.x, az = B.a.z, dx = B.b.x - ax, dz = B.b.z - az, L2 = dx * dx + dz * dz; if (L2 < 1e-6) return H;
      for (const P of [cast.zav, cast.pho]) { if (!P || !P.ready || !P.group.visible) continue;
        fsHead(P, _fbHd, 1.62); const u = ((_fbHd.x - ax) * dx + (_fbHd.z - az) * dz) / L2; if (u <= 0.05 || u >= 0.95) continue;
        const ox = ax + dx * u - _fbHd.x, oz = az + dz * u - _fbHd.z; if (ox * ox + oz * oz > 0.36) continue;
        const need = (_fbHd.y + 0.45 - (B.a.y + (B.b.y - B.a.y) * u)) / (4 * u * (1 - u)); if (need > H) H = Math.min(2.0, need); }
      return H;
    }
    function fsBallGo(B) { B.H = fsBallArc(B); fsBallSound(B); fsFlare(B.a, B.ai ? 0.7 : 1);
      fsBurst(B.a.x, B.a.y, B.a.z, B.ai ? 8 : 16, { sp: 2.2, up: 0.1, life: 0.4, s0: 0.09, col: FS_FIRE.orange, col2: FS_FIRE.yel, mix: 0.5, grav: -1.5, drag: 3 });
      fxStreaks(B.a.x, B.a.y, B.a.z, B.ai ? 5 : 10, { sp: 4.5, up: 0.15, life: 0.3, w: 0.014, len: 0.04, grav: -4, drag: 2.5 }); }
    function fsBallSound(B) { const m = B.a; fsFx(fsDeal('ball'), B.ai ? 0.45 : 0.8, m.x, m.z); fsFx('u5flight', B.ai ? 0.32 : 0.6, m.x, m.z); fsFx('u5roar', B.ai ? 0.4 : 0.7, m.x, m.z); }
    /* (a bloom of light where something lands: of fire (`fire`), with its flash, its roiling ball, its smoke and its scorch) */
    function fsBloom(x, z, col, k = 1, fire = false, y = 1.3, fx = null) { const L = fsBlooms.find(b => !b.on) || fsBlooms[0]; L.on = true; L.t = 0; L.col = col; L.k = k; L.fire = fire; L.y = y;
      L.s.material.color.setHex(col); L.g.material.color.setHex(col); L.s.position.set(x, y, z); L.g.position.set(x, 0.017, z);
      /* (R94 E3: a bloom of ENERGY (gold, violet, pale: `fx` its ramp, its card's size against the fire's, its heat) is the
         simulated burst too, its first thirty frames, in its own colour and without its smoke) */
      L.fx = fire ? null : fx; fxRampSet(L.fxb.material, fire || !fx ? 'orange' : fx.ramp);
      { const U = L.fxb.material.uniforms; U.uSmoke.value = fire || !fx ? 0.95 : (fx.smoke || 0); U.uHeat.value = fire || !fx ? 1.1 : (fx.heat || 1.4); }
      if (!fire) return;
      L.ball.position.set(x, y, z); L.flash.position.set(x, y, z); L.ball.material.uniforms.uSeed.value = Math.abs(x * 7.3 + z * 3.1) % 10;
      const S = fsScorches.find(q => q.t < 0) || fsScorches[0]; S.t = 0; S.k = Math.min(1.2, k); S.m.position.set(x, 0.0155, z); S.m.scale.set(1.1 * k, 1, 1.1 * k);
      const r = FS5.srand || Math.random;
      for (let i = 0; i < 4; i++) fsSmoke(x + (r() - 0.5) * 0.3 * k, y + (r() - 0.3) * 0.3, z + (r() - 0.5) * 0.3 * k, { s0: 0.25 * k, s1: 0.9 * k, life: 1.2 + 0.4 * r(), a: 0.34, vy: 0.45 }); }
    const _fsUp = new THREE.Vector3(0, 1, 0);
    function fsFxFrame(wdt0, ft) {
      /* (R94: a hit's freeze holds every effect still; the effects' own clock, fxt, the flipbooks' and the shimmer's) */
      const st = FS5.st, wdt = FS5.labHold || FS5.wall < (FS5.stopUntil || 0) ? 0 : wdt0;
      FS5.fxT = (FS5.fxT || 0) + wdt; const fxt = FS5.fxT;
      /* the fireballs: out of the mouth, over, and down (a parabola above the line between them: it rises 0.8 m, his
         teacher's when he is not played 0.6 m: over whoever stands between, and a fireball's flight, not a lob) */
      for (const B of fsBalls) {
        /* (R100: a landed ball's ribbon runs on into where it landed; a ball out of the air draws none) */
        if (!B.on) { if (B.rbEnd >= 0) { B.rbEnd += wdt; fsBallRibbon(B, fxt, B.ai ? 0.72 : 1); } else if (B.rb.me.visible) B.rb.me.visible = false; }
        if (!B.on) { if (B.flame.visible || B.core.visible || B.fx.visible || B.sh.visible) { B.flame.visible = B.core.visible = B.glow.visible = B.halo.visible = B.pool.visible = false; B.fx.visible = B.sh.visible = false; for (const s of B.trail) s.visible = false; } continue; }
        if (B.wait > 0) { B.wait -= wdt; if (B.wait > 0) continue; fsMouth(B.a); fsBallGo(B); }   // (let go now, from the stick's head)
        B.t += wdt; const u = c01(B.t / B.T), H = B.H || (B.ai ? 0.6 : 0.8), h = H * 4 * u * (1 - u);
        _fsA.lerpVectors(B.a, B.b, u); _fsA.y += h;
        B.d.subVectors(B.b, B.a); B.d.y += H * 4 * (1 - 2 * u); if (B.d.lengthSq() > 1e-8) B.d.normalize(); else B.d.set(0, 0, 1);   // (its way now: the path's own)
        const sz = B.ai ? 0.72 : 1, fl = 0.9 + 0.07 * Math.sin(ft * 41 + B.id) + 0.05 * Math.sin(ft * 67 + B.seed);
        fsFlameLay(B.flame, _fsA, B.d, 0.5 * sz * fl, Math.min(1.25 * sz, 1.1 * _fsA.distanceTo(B.a)));   // (its tail never longer than the way it has come)
        const U = B.flame.material.uniforms; U.uT.value = ft; U.uA.value = 1; U.uSeed.value = B.seed;
        B.flame.visible = B.core.visible = B.glow.visible = B.halo.visible = true;
        /* (R94: the head of real fire in the drawn one's place once its picture is in, laid the same way along the flight,
           and the air shimmering round it and behind it) */
        if (fxOn('head')) {
          fsFlameLay(B.fx, _fsA, B.d, 0.62 * sz * fl, Math.min(1.45 * sz, 1.25 * _fsA.distanceTo(B.a)));
          const UF = B.fx.material.uniforms; UF.uF.value = fxt * 32 + B.seed * 11; UF.uA.value = 1; B.fx.visible = true; B.flame.visible = false;
          if (FX5.grab) { fxFace(B.sh); B.sh.position.copy(_fsA).addScaledVector(B.d, -0.3 * sz); B.sh.scale.setScalar(1.5 * sz);
            const US = B.sh.material.uniforms; US.uT.value = fxt; US.uK.value = 6; US.uA.value = 1; B.sh.visible = true; } else B.sh.visible = false;
        } else { B.fx.visible = false; B.sh.visible = false; }
        B.core.position.copy(_fsA); B.glow.position.copy(_fsA); B.halo.position.copy(_fsA);
        B.core.scale.setScalar(0.15 * sz * fl); B.glow.scale.setScalar(0.6 * sz * fl); B.halo.scale.setScalar(1.6 * sz * (0.92 + 0.08 * fl));
        B.core.material.opacity = 0.95; B.glow.material.opacity = 0.5; B.halo.material.opacity = 0.26;
        /* (its embers: shed behind it, most rising as hot things rise, the brightest falling, a few of the stick's ruby;
           and a puff of thin smoke left in the air every 45 ms) */
        if (wdt > 0) { const r = FS5.srand || Math.random, n = B.ai ? 2 : 4;
          for (let k = 0; k < n; k++) { const hot = r() < 0.28, red = !hot && r() < 0.18;
            fsSpark(_fsA.x - B.d.x * 0.12 + (r() - 0.5) * 0.14, _fsA.y - B.d.y * 0.12 + (r() - 0.5) * 0.14, _fsA.z - B.d.z * 0.12 + (r() - 0.5) * 0.14,
              { vx: -B.d.x * 0.6 + (r() - 0.5) * 0.9, vy: hot ? (r() - 0.6) * 0.8 : 0.3 + r() * 0.7, vz: -B.d.z * 0.6 + (r() - 0.5) * 0.9,
                life: 0.4 + 0.5 * r(), s0: (hot ? 0.07 : 0.09) * (B.ai ? 0.8 : 1) * (0.7 + 0.6 * r()), col: hot ? FS_FIRE.core : (red ? FS_COL.ruby : FS_FIRE.ember),
                grav: hot ? -3 : 0.7, drag: 1.4 }); }
          B.smokeT -= wdt; if (B.smokeT <= 0) { B.smokeT = B.ai ? 0.07 : 0.045; fsSmoke(_fsA.x - B.d.x * 0.25, _fsA.y - B.d.y * 0.25, _fsA.z - B.d.z * 0.25, { s0: 0.12 * sz, s1: 0.5 * sz, life: 0.75, a: 0.3, vy: 0.3 }); } }
        if (wdt > 0) { B.hist.unshift(_fsA.clone()); if (B.hist.length > FS_TRAIL * 2) B.hist.length = FS_TRAIL * 2; }
        /* (the trail of fire behind: orange, deepening, the stick's ruby at its end) */
        B.trail.forEach((s, j) => { const q = B.hist[j * 2 + 1]; s.visible = !!q && !fxOn('head'); if (!s.visible) return; const v = 1 - j / FS_TRAIL;
          s.position.copy(q); s.scale.setScalar(0.42 * sz * v); s.material.opacity = (fxOn('head') ? 0.2 : 0.5) * v * v; s.material.color.setHex(j < 2 ? FS_FIRE.orange : (j < 4 ? FS_FIRE.deep : FS_COL.ruby)); });
        /* (R100: its ribbon of flame, back along its own flight) */
        fsBallRibbon(B, fxt, sz);
        B.pool.visible = true; B.pool.position.set(_fsA.x, 0.016, _fsA.z); B.pool.scale.set(1.3 * sz, 1, 1.3 * sz); B.pool.material.opacity = (fxOn('head') ? 0.5 * (0.86 + 0.14 * Math.sin(fxt * 41 + B.seed)) : 0.38) * (0.35 + 0.65 * (1 - Math.min(1, Math.max(0, _fsA.y - 0.3) / 2.2)));
        if (u >= 1) { B.on = false; B.rbEnd = 0; }
      }
      /* the fire's smoke, its flares at the Naga's mouth, and the scorches fading off the paving */
      for (const P of fsSmokes) { if (P.t < 0) { if (P.fx.visible) P.fx.visible = false; continue; } P.t += wdt; const u = P.t / P.T; if (u >= 1) { P.t = -1; P.s.visible = false; P.fx.visible = false; continue; }
        P.s.position.y += P.vy * wdt; P.s.material.rotation += P.rot * wdt; P.s.scale.setScalar(P.s0 + (P.s1 - P.s0) * Math.sqrt(u)); P.s.material.opacity = P.a * Math.min(1, u / 0.15) * (1 - u);
        /* (R94: the simulated puff in the drawn one's place once its picture is in: the same place, rise, turn and fading,
           its frames running through its own billowing; the card the larger, as the puff fills part of its picture) */
        if (fxOn('smoke')) { P.s.visible = false; P.fx.visible = true; fxFace(P.fx); P.fx.position.copy(P.s.position); P.fx.scale.setScalar(P.s.scale.x * FX_SMOKE_K);
          const US = P.fx.material.uniforms; US.uF.value = 3 + u * 27; US.uRot.value = P.s.material.rotation; US.uA.value = Math.min(1, P.a * FX_SMOKE_A) * Math.min(1, u / 0.12) * (1 - u); } }
      for (const F of fsFlares) { if (F.t < 0) continue; F.t += wdt; const u = F.t / 0.22; if (u >= 1) { F.t = -1; F.s.visible = false; continue; }
        F.s.visible = true; F.s.scale.setScalar((0.35 + 0.7 * u) * F.k); F.s.material.opacity = 0.95 * (1 - u); }
      for (const S of fsScorches) { if (S.t < 0) continue; S.t += wdt; const u = S.t / 2.4; if (u >= 1) { S.t = -1; S.m.visible = false; continue; }
        S.m.visible = true; S.m.material.opacity = 0.55 * S.k * (1 - u) * Math.min(1, S.t / 0.1); }
      for (const L of fsBlooms) {
        if (!L.on) { if (L.s.visible || L.ball.visible || L.flash.visible || L.fxb.visible) L.s.visible = L.g.visible = L.ball.visible = L.flash.visible = L.fxb.visible = false; continue; }
        L.t += wdt; const u = c01(L.t / 0.6), fb = (L.fire || L.fx) && fxOn('burst'), ue = c01(L.t / (fb ? (L.fx ? FX_BURST_E : FX_BURST_SECS) : 0.6)); L.s.visible = L.g.visible = u < 1;
        L.s.scale.setScalar((0.5 + 1.3 * u) * L.k); L.s.material.opacity = (L.fire ? 0.6 : 0.95) * (1 - u);
        L.g.scale.set((0.8 + 1.8 * u) * L.k, 1, (0.8 + 1.8 * u) * L.k); L.g.material.opacity = 0.55 * (1 - u);
        /* (fire's: the white flash, 0.16 s, and the ball of fire swelling and thinning as it rises, 0.5 s; R94: once its
           picture is in, the simulated burst in the drawn ball's place, its emitter on the point struck, its frames over
           FX_BURST_SECS, thinned away only at its very end) */
        if (L.fire) { const ub = c01(L.t / 0.5), uf = c01(L.t / 0.16);
          L.flash.visible = uf < 1; L.flash.scale.setScalar((0.7 + 1.5 * uf) * L.k); L.flash.material.opacity = 0.75 * (1 - uf);
          if (fb) { L.ball.visible = false; L.fxb.visible = ue < 1; fxFace(L.fxb); const W = FX_FRAME.burst.m * FX_BURST_K * L.k;
            camera.getWorldQuaternion(_fxQ); _fbY.set(0, 1, 0).applyQuaternion(_fxQ);
            L.fxb.position.copy(L.s.position).addScaledVector(_fbY, (0.5 - FX_FRAME.burst.oy) * W); L.fxb.scale.set(W, W, 1);
            const UB = L.fxb.material.uniforms; UB.uF.value = ue * FX_BURST_N; UB.uA.value = 1 - smo(c01((ue - 0.82) / 0.18)); }
          else { L.fxb.visible = false; L.ball.visible = ub < 1;
            L.ball.position.y = L.y + 0.3 * ub * L.k; fsFlameLay(L.ball, L.ball.position, _fsUp, (0.5 + 1.7 * Math.sqrt(ub)) * L.k, 0);
            const U = L.ball.material.uniforms; U.uT.value = ft; U.uA.value = Math.pow(1 - ub, 1.2); } }
        else if (fb) { L.ball.visible = L.flash.visible = false; L.fxb.visible = ue < 1; fxFace(L.fxb); const W = FX_FRAME.burst.m * FX_BURST_K * (L.fx.k || L.k);
          camera.getWorldQuaternion(_fxQ); _fbY.set(0, 1, 0).applyQuaternion(_fxQ);
          L.fxb.position.copy(L.s.position).addScaledVector(_fbY, (0.5 - FX_FRAME.burst.oy) * W); L.fxb.scale.set(W, W, 1);
          const UB = L.fxb.material.uniforms; UB.uF.value = ue * 30; UB.uA.value = 1 - smo(c01((ue - 0.55) / 0.45)); }
        else { L.ball.visible = L.flash.visible = L.fxb.visible = false; }
        if (ue >= 1 && u >= 1) L.on = false;
      }
      /* the bubbles: one on each bound (and bound and tired) Prai, thinning as its time runs; ruby for a moment when the
         fire tires the one in it */
      const bound = st.prai.filter(p => p.st === 'bound' || p.st === 'held');
      fsBubbles.forEach((Bb, j) => {
        const p = bound[j]; if (!p) { Bb.me.visible = false; Bb.id = 0; for (const me of fsOrbits[j]) me.visible = false; fsSeals[j].visible = false; return; }
        const P = fsPraiP(p.id), V = fsVis[p.id - 1], w = fsW(p.x, p.z);
        if (Bb.id !== p.id) { Bb.id = p.id; Bb.fl = 0; }
        Bb.fl = Math.max(0, Bb.fl - wdt * 1.8);
        const left = c01((p.bub || 0) / Math.max(0.1, FN5.bubbleSecs || 10)), sc = V ? V.s : 1;
        /* (R34: it snaps shut onto it from nearly twice its size in 0.28 s, white as it closes) */
        const sn = fsBindAt[p.id] != null ? c01((FS5.wall - fsBindAt[p.id]) / 0.28) : 1, grow = 1 + 0.9 * (1 - sn) * (1 - sn);
        Bb.me.visible = true; Bb.me.position.set(w.x, 0.92 * sc, w.z); Bb.me.scale.set(0.62 * sc * grow, 1.0 * sc * grow, 0.62 * sc * grow);
        const U = Bb.me.material.uniforms; U.uA.value = 0.35 + 0.65 * left; U.uT.value = ft; U.uFl.value = Bb.fl; U.uSnap.value = 1 - sn;
        fsOrbits[j].forEach((me, k) => { me.visible = true; me.position.set(w.x, 0.92 * sc, w.z); const R = (0.74 + 0.1 * k) * sc * grow; me.scale.set(R, R * (k ? 1.25 : 1.15), R);
          me.rotation.set(ft * (k ? -1.1 : 0.9) + k * 1.2, ft * (k ? 0.7 : 1.3), k ? 0.9 : 0.4); me.material.opacity = (0.3 + 0.5 * left) * (k ? 0.7 : 1); });
        { const Sg = fsSeals[j], sr = 0.85 * sc * (1 + 0.6 * (1 - sn)); Sg.visible = true; Sg.position.set(w.x, 0.025, w.z); Sg.scale.set(sr * 2, 1, sr * 2); Sg.rotation.y = ft * 0.6; Sg.material.opacity = 0.5 + 0.35 * left; }
        /* (violet motes rising off its skin, the fewer the thinner it has worn) */
        if (wdt > 0) { const rr = FS5.srand || Math.random; if (rr() < wdt * (6 + 10 * left)) { const a = rr() * Math.PI * 2, yy = rr() * 2 - 1, q = Math.sqrt(1 - yy * yy);
          fsSpark(w.x + Math.cos(a) * q * 0.6 * sc, 0.92 * sc + yy * 0.95 * sc, w.z + Math.sin(a) * q * 0.6 * sc, { vx: 0, vy: 0.22 + 0.2 * rr(), vz: 0, life: 0.8 + 0.4 * rr(), s0: 0.075, s1: 0.03, col: 0xc9b0ff, grav: 0.05, drag: 0.4, a: 0.85 }); } }
        void P;
      });
      fsShardFrame(wdt);                                                  // (R74: the shattered bubbles' glass)
      /* the tired ones' rings, closing */
      const tired = st.prai.filter(p => p.st === 'tired');
      fsRings.forEach((m, j) => { const p = tired[j]; if (!p) { m.visible = false; return; }
        const w = fsW(p.x, p.z), left = c01((p.ring || 0) / Math.max(0.1, FN5.ringSecs || 6)), r = 0.3 + 0.95 * left;
        m.visible = true; m.position.set(w.x, 0.015, w.z); m.scale.set(r * 2, 1, r * 2); m.material.opacity = 0.75; });
      /* the smell's ripple out from him */
      if (fsRipple.t >= 0) { fsRipple.t += wdt; const u = c01(fsRipple.t / 1.1);
        fsRipple.m.visible = true; fsRipple.m.position.set(fsRipple.x, 0.018, fsRipple.z); const r = 0.6 + 5.4 * u; fsRipple.m.scale.set(r * 2, 1, r * 2);
        fsRipple.m.material.opacity = 0.6 * (1 - u); if (u >= 1) { fsRipple.t = -1; fsRipple.m.visible = false; } }
      /* the stale clouds, thinning where the smell was */
      fsClouds.forEach((C, j) => { const c = st.clouds[j];
        if (!c) { C.s.visible = C.e.visible = false; C.id = ''; return; }
        const w = fsW(c.x, c.z), k = c01(c.t / Math.max(0.1, FN5.staleSecs || 3));
        C.id = 'c' + c.id; C.s.visible = C.e.visible = true;
        C.s.position.set(w.x, 0.55, w.z); C.s.scale.setScalar(1.15 + 0.25 * Math.sin(ft * 0.9 + j)); C.s.material.opacity = 0.75 * k;
        C.e.position.set(w.x, 0.5, w.z); C.e.scale.setScalar(1.5); C.e.material.opacity = 0.22 * k; });
      for (const Pf of fsPuffs) { if (Pf.t < 0) { Pf.s.visible = false; continue; }
        Pf.t += wdt; const u = c01(Pf.t / 1.2); Pf.s.visible = true; Pf.s.position.set(Pf.x, 0.3 + 1.0 * u, Pf.z); Pf.s.scale.setScalar(0.8 + 1.0 * u); Pf.s.material.opacity = 0.85 * (1 - u);
        if (u >= 1) Pf.t = -1; }
      /* THE GOLD: gathering at his shoulders (a ring of gold drawn in round him), then the wheel out over the paving */
      const ph = st.pho, pw = cast.pho ? cast.pho.group.position : null, wind = ph.wind > 0 ? 1 - ph.wind / Math.max(0.1, FN5.windSecs || 1.5) : 0;
      if (wind > 0 && pw) { fsGatherRing.visible = true; fsGatherRing.position.set(pw.x, 0.021, pw.z); const r = 2.6 - 1.9 * wind; fsGatherRing.scale.set(r * 2, 1, r * 2); fsGatherRing.material.opacity = 0.35 + 0.5 * wind;
        fsGoldHalo.visible = true; fsHead(cast.pho, fsGoldHalo.position, 1.5); fsGoldHalo.position.y -= 0.15; fsGoldHalo.scale.setScalar(0.9 + 1.6 * wind); fsGoldHalo.material.opacity = 0.22 + 0.38 * wind;
        /* (R94 E3: and a ring of golden flame round him, closing in with the ring and rising as the gold gathers) */
        /* (R100, build 77: and gold strands spiralling up round him, tighter as it gathers) */
        fxSwirlAsk('P', pw, 'gold', 0.5 + 0.5 * wind, { r: 0.85 - 0.3 * wind, h0: 0.05, h1: 2.1, len: 1.5, turns: 0.9, spin: 3.2, cycle: 0.9 });
        { const F = FXR.gather; F.visible = fxOn('head'); if (F.visible) { const U = F.material.uniforms; F.position.set(pw.x, 0, pw.z); F.scale.set(r, 0.35 + 1.25 * wind * wind, r);
          U.uF.value = fxt * 34; U.uA.value = 0.2 + 0.7 * wind; } }
        if (wdt > 0) { const rr = FS5.srand || Math.random, to = { x: fsGoldHalo.position.x, y: fsGoldHalo.position.y, z: fsGoldHalo.position.z, k: 3.2 };
          for (let k = 0; k < 4; k++) { const a = rr() * Math.PI * 2, R = r + 0.2 + rr() * 0.6;
            fsSpark(pw.x + Math.cos(a) * R, 0.15 + rr() * 1.7, pw.z + Math.sin(a) * R, { vx: -Math.sin(a) * 0.9, vy: 0, vz: Math.cos(a) * 0.9, life: 0.5 + 0.2 * rr(), s0: 0.1 * (0.7 + 0.6 * rr()), s1: 0.04, col: rr() < 0.25 ? 0xfff0c8 : FS_COL.gold, grav: 0, drag: 0.5, to }); } } }
      else { fsGatherRing.visible = false; fsGoldHalo.visible = false; FXR.gather.visible = false; }
      if (ph.ring) { const w = fsW(ph.ring.x, ph.ring.z), r = Math.max(0.2, ph.ring.r), out = c01(r / Math.max(0.1, FN5.ringMax || 7));
        /* (R100, build 75's pictures: with the bloom, the rim passing under the lens whitened the foot of the screen; its walls
           and its rings thin away within 2.6 m of passing under it) */
        camera.getWorldPosition(_rbC); const nearK = smo(c01((Math.abs(Math.hypot(_rbC.x - w.x, _rbC.z - w.z) - r) - 0.6) / 2.0));
        /* (R100: the picture bent along its rim) */
        FXB.ring = FXB.ringO; FXB.ringO.x = w.x; FXB.ringO.z = w.z; FXB.ringO.r = r; FXB.ringO.k = (1 - out) * Math.min(1, r / 0.8);
        fsWheel.visible = true; fsWheel.position.set(w.x, 0.02, w.z); fsWheel.scale.set(r * 2, 1, r * 2); fsWheel.rotation.y = -r * 0.25; fsWheel.material.opacity = 0.95 * (1 - out * out) * nearK;
        /* (a second wheel just behind it, turning the other way; gold motes lifting off its rim as it goes) */
        fsWall.visible = true; fsWall.position.set(w.x, 0, w.z); fsWall.scale.set(r, 2.0 * (1 - 0.6 * out), r); fsWall.material.opacity = 0.75 * (1 - out * out) * nearK;
        fsWallHot.visible = true; fsWallHot.position.set(w.x, 0, w.z); fsWallHot.scale.set(r + 0.12, 1.15 * (1 - 0.5 * out), r + 0.12); fsWallHot.material.opacity = 0.5 * (1 - out) * nearK;
        /* (R94 E3: its rim a ring of golden FLAME, the fire's own simulated flames in gold standing round it as it goes out; the
           smooth wall of gold kept under it, fainter) */
        { const F = FXR.wheel; F.visible = fxOn('head'); if (F.visible) { const U = F.material.uniforms; F.position.set(w.x, 0, w.z); F.scale.set(r + 0.06, 1.8 * (1 - 0.5 * out), r + 0.06);
          U.uF.value = fxt * 30; U.uA.value = 0.95 * (1 - out * out) * Math.min(1, r / 0.8); fsWall.material.opacity *= 0.55; } }
        if (wdt > 0) { const rr = FS5.srand || Math.random; if (rr() < wdt * 30) { const a = rr() * Math.PI * 2;
          fsSmoke(w.x + Math.cos(a) * r, 0.12, w.z + Math.sin(a) * r, { s0: 0.25, s1: 0.8, life: 0.7, a: 0.18 * (1 - out), vy: 0.35, col: 0x8a7a5a }); } }
        const r2 = Math.max(0.15, r - 0.55); fsWheel2.visible = true; fsWheel2.position.set(w.x, 0.019, w.z); fsWheel2.scale.set(r2 * 2, 1, r2 * 2); fsWheel2.rotation.y = r * 0.4; fsWheel2.material.opacity = 0.5 * (1 - out) * nearK;
        if (wdt > 0) { const rr = FS5.srand || Math.random; for (let k = 0; k < 7; k++) { const a = rr() * Math.PI * 2;
          fsSpark(w.x + Math.cos(a) * r, 0.06, w.z + Math.sin(a) * r, { vx: Math.cos(a) * 0.5, vy: 0.7 + 0.8 * rr(), vz: Math.sin(a) * 0.5, life: 0.55 + 0.35 * rr(), s0: 0.11 * (0.7 + 0.6 * rr()), col: rr() < 0.3 ? 0xfff0c8 : FS_COL.gold, grav: 0.25, drag: 1.2, a: 0.9 * (1 - out) }); } }
        /* the lamps at the house flare as it passes them */
        const dl = Math.abs((COURT5.z - (HOUSE.face - 0.3)) - ph.ring.z) - r;
        if (dl < 0.2 && !FS5.flared) { FS5.flared = true; FS5.flare = 1; fsFx('u5lampflare', 0.4, DOOR_FRONT.x0 - 0.38, HOUSE.face - 0.3); fsFx('u5lampflare', 0.34, DOOR_FRONT.x1 + 0.38, HOUSE.face - 0.3); } }
      else { fsWheel.visible = fsWheel2.visible = fsWall.visible = fsWallHot.visible = false; FXR.wheel.visible = false; FS5.flared = false; }
      if (!ph.ring) FXB.ring = null;
      /* R34: the gold loosed (its column, its flash over the paving, its rays), the bolts, the lock's rings, his breath */
      for (const C of fsPillars) { if (C.t < 0) continue; C.t += wdt; const u = c01(C.t / C.T); if (u >= 1) { C.t = -1; C.me.visible = false; continue; }
        const r = C.r0 + (C.r1 - C.r0) * Math.sqrt(u); C.me.visible = true; C.me.scale.set(r, C.h * (0.35 + 0.65 * Math.sqrt(u)), r); C.me.material.opacity = C.k * Math.min(1, u / 0.08) * Math.pow(1 - u, 1.5); }
      if (fsWaveFlash.t >= 0) { fsWaveFlash.t += wdt; const u = c01(fsWaveFlash.t / 0.45), m = fsWaveFlash.m;
        if (u >= 1) { fsWaveFlash.t = -1; m.visible = false; } else { const r = 0.8 + 7.5 * Math.sqrt(u); m.visible = true; m.position.set(fsWaveFlash.x, 0.022, fsWaveFlash.z); m.scale.set(r * 2, 1, r * 2); m.material.opacity = 0.6 * Math.pow(1 - u, 1.6); } }
      if (fsRayState.t >= 0) { fsRayState.t += wdt; const u = c01(fsRayState.t / 0.55);
        fsRays.forEach((R) => { if (u >= 1) { R.m.visible = false; return; } const L = R.L * Math.sqrt(u), cx = Math.sin(R.a), cz = Math.cos(R.a);
          R.m.visible = true; R.m.position.set(fsRayState.x + cx * L * 0.5, 0.023, fsRayState.z + cz * L * 0.5); R.m.rotation.y = R.a + Math.PI; R.m.scale.set(0.32 * (1 - 0.5 * u), 1, Math.max(0.05, L)); R.m.material.opacity = 0.9 * (1 - u); });
        if (u >= 1) fsRayState.t = -1; }
      for (const B of fsBeams) { if (B.t < 0) continue; B.t += wdt; const T = 0.45, u = c01(B.t / T);
        if (u >= 1) { B.t = -1; B.core.visible = false; for (const g of B.glows) g.visible = false; continue; }
        const grow = c01(B.t / 0.12), fade = B.t < 0.12 ? 1 : Math.pow(1 - (B.t - 0.12) / (T - 0.12), 1.4);
        _fsC.subVectors(B.b, B.a); const len = _fsC.length(); if (len < 1e-3) continue; _fsC.multiplyScalar(1 / len);
        B.core.visible = true; B.core.position.copy(B.a); B.core.quaternion.setFromUnitVectors(_fsUp, _fsC); B.core.scale.set(0.03 * fade + 0.008, len * grow, 0.03 * fade + 0.008); B.core.material.opacity = 0.95 * fade;
        B.glows.forEach((g, i) => { const q = (i + 0.5) / B.glows.length; if (q > grow) { g.visible = false; return; } g.visible = true; g.position.copy(B.a).addScaledVector(_fsC, len * q); g.scale.setScalar(0.38 + 0.1 * Math.sin(ft * 40 + i)); g.material.opacity = 0.6 * fade; }); }
      for (const L of fsLockRings) { if (L.t < 0) continue; L.t += wdt; const u = c01(L.t / 0.5); if (u >= 1) { L.t = -1; L.m.visible = false; continue; }
        const r = 0.3 + 1.9 * Math.sqrt(u); L.m.visible = true; L.m.position.set(L.x, 0.024, L.z); L.m.scale.set(r * 2, 1, r * 2); L.m.material.opacity = 0.9 * (1 - u); }
      if (fsBreath.t >= 0) { fsBreath.t += wdt; const u = c01(fsBreath.t / 0.7);
        if (u >= 1) { fsBreath.t = -1; fsBreath.s.visible = false; } else { if (cast.zav) fsHead(cast.zav, fsBreath.s.position, 1.55); fsBreath.s.visible = true; fsBreath.s.scale.setScalar(1.2 * (1 - u) + 0.2); fsBreath.s.material.opacity = 0.5 * Math.sin(u * Math.PI); } }
      /* (R94 E3: LEND's violet rising round Grandmaster Pho for 1.4 s, his student's power poured into him as flame; TOGETHER's
         gold round him and violet round his student for 1.3 s; each column on its body as it moves) */
      if (FXR.lendT >= 0) { FXR.lendT += wdt; const u = FXR.lendT / 1.4, F = FXR.lend, P = cast.pho;
        F.visible = u < 1 && !!P && fxOn('head'); if (u >= 1) FXR.lendT = -1;
        if (F.visible) { const g = P.group.position, U = F.material.uniforms, rr = 0.55 + 0.1 * u; F.position.set(g.x, 0, g.z); F.scale.set(rr, 2.2 * (0.55 + 0.45 * Math.min(1, u / 0.25)), rr);
          U.uF.value = fxt * 36; U.uA.value = 0.75 * Math.min(1, u / 0.12) * (1 - smo(c01((u - 0.55) / 0.45)));
          /* (R100, build 77: his student's violet climbing round him in strands) */
          fxSwirlAsk('P', g, 'violet', 1.25 * U.uA.value, { r: 0.6, h0: 0.05, h1: 2.4, len: 1.8, turns: 1.0, spin: 4.0, rise: Math.min(1, u * 1.6) }); } }
      if (FXR.togT >= 0) { FXR.togT += wdt; const u = FXR.togT / 1.3, on = u < 1 && fxOn('head'); if (u >= 1) FXR.togT = -1;
        for (const [F, P] of [[FXR.togP, cast.pho], [FXR.togZ, cast.zav]]) { F.visible = on && !!P; if (!F.visible) continue;
          const g = P.group.position, U = F.material.uniforms, rr = 0.6 + 0.5 * u; F.position.set(g.x, 0, g.z); F.scale.set(rr, 2.6 * (0.5 + 0.5 * Math.min(1, u / 0.2)), rr);
          U.uF.value = fxt * 38; U.uA.value = 0.8 * Math.min(1, u / 0.1) * (1 - smo(c01((u - 0.5) / 0.5)));
          /* (R100, build 77: strands climbing round each, gold round him, violet round his student) */
          fxSwirlAsk(F === FXR.togP ? 'P' : 'Z', g, F === FXR.togP ? 'gold' : 'violet', 1.2 * U.uA.value, { r: 0.7, h0: 0.05, h1: 2.6, len: 1.4, turns: 1.4, spin: 4.5, rise: Math.min(1, u * 1.8) }); } }
      FS5.flare = Math.max(0, FS5.flare - wdt * 2.2);
      /* the streaks: drawn to his mouth, and down into the bag (gold when the gold gathers it) */
      for (const S of fsStreaks) {
        if (!S.on && S.rb.me.visible) S.rb.me.visible = false;
        if (!S.on) { if (S.dots[0].visible) { for (const d of S.dots) d.visible = false; for (const d of S.glints) d.visible = false; } if (S.fx.visible) S.fx.visible = false; continue; }
        S.t += wdt; const u = c01(S.t / S.T);
        if (!S.gold) fsHead(cast.pho, S.m, 1.55); else { S.m.set(S.a.x * 0.5 + S.c.x * 0.5, 2.6, S.a.z * 0.5 + S.c.z * 0.5); }
        const at = (q, out) => { if (q < 0.6) { const v = q / 0.6; return out.lerpVectors(S.a, S.m, v).setY(lp(S.a.y, S.m.y, v) + 0.35 * Math.sin(v * Math.PI)); }
          const v = (q - 0.6) / 0.4; return out.lerpVectors(S.m, S.c, v).setY(lp(S.m.y, S.c.y, v) + 0.25 * Math.sin(v * Math.PI)); };
        S.dots.forEach((d, j) => { const q = u * 1.25 - j * 0.03; d.visible = q > 0 && q < 1; if (!d.visible) return; at(q, d.position);
          d.scale.setScalar(0.26 * (1 - 0.6 * q) + 0.05); d.material.opacity = 0.85 * (1 - q * 0.5); d.material.color.setHex(fsPale(S) ? 0x232830 : 0x7a5a18); });
        S.glints.forEach((d, j) => { const q = u * 1.25 - j * 0.04 - 0.02; d.visible = q > 0 && q < 1; if (!d.visible) return; at(q, d.position);
          d.scale.setScalar(0.3 * (1 - 0.4 * q)); d.material.opacity = 0.85; d.material.color.setHex(fsPale(S) ? FS_COL.pale : FS_COL.gold); });
        /* (R94 E3: its head a small comet of the fire's own flames, pale (gold when the gold takes it), led along its way; where
           it goes into the bag, a pale burst and the bag's rush) */
        { const q = u * 1.25; S.fx.visible = fxOn('head') && q < 1;
          if (S.fx.visible) { at(q, _fsA); at(Math.max(0, q - 0.04), _fsB); _fsC.subVectors(_fsA, _fsB); const dl = _fsC.length(); if (dl > 1e-5) _fsC.multiplyScalar(1 / dl); else _fsC.set(0, 1, 0);
            fsFlameLay(S.fx, _fsA, _fsC, 0.26, 0.6); const U = S.fx.material.uniforms; U.uF.value = fxt * 34 + S.id * 7; U.uA.value = 0.95 * (1 - 0.3 * q); }
          if (fsPale(S) && !S.hit && q >= 1) { S.hit = true; fsBloom(S.c.x, S.c.z, FS_COL.pale, 0.5, false, S.c.y + 0.1, { ramp: 'pale', k: 0.32, heat: 1.6 }); } }
        /* (R100: its ribbon behind the head, back along its own way) */
        { const q = Math.min(1, u * 1.25), Rb = S.rb; let n = 0;
          if (fxOn('head') && u * 1.25 < 1.15) for (let i = 0; i < FXRB_N; i++) { const qi = q - i * 0.014; if (qi < 0) break; at(qi, Rb.pts[i]); n++; }
          fxRibbonLay(Rb, n);
          if (n > 1) { fxRampSet(Rb.me.material, fsPale(S) ? 'pale' : 'gold'); const U = Rb.me.material.uniforms; U.uT.value = fxt + S.id; U.uA.value = 0.9 * (1 - c01((u * 1.25 - 1) / 0.15)); } }
        if (u >= 1) S.on = false;
      }
      /* the bubbles of light where a Prai presses the bars, flickering */
      const zz = FS5.st.cage.lent > 0 ? (cast.pho ? cast.pho.group.position : null) : (cast.zav ? cast.zav.group.position : null);
      const press = st.prai.filter(p => p.st === 'pressing');
      fsPress.forEach((s, j) => { const p = press[j]; if (!p || !zz) { s.visible = false; return; }
        const w = fsW(p.x, p.z), dx = w.x - zz.x, dz = w.z - zz.z, d = Math.hypot(dx, dz) || 1, R = (FN5.cageR || 1);
        s.visible = true; s.position.set(zz.x + dx / d * R, 1.0, zz.z + dz / d * R); s.scale.setScalar(0.5 + 0.18 * Math.sin(ft * 23 + j * 2));
        s.material.opacity = 0.55 + 0.35 * Math.sin(ft * 17 + j);
        if (wdt > 0) { const rr = FS5.srand || Math.random; if (rr() < wdt * 24) fsSpark(s.position.x, 0.5 + rr() * 1.1, s.position.z, { vx: dx / d * (0.4 + rr() * 0.6), vy: (rr() - 0.4) * 1.2, vz: dz / d * (0.4 + rr() * 0.6), life: 0.22 + 0.15 * rr(), s0: 0.05, col: rr() < 0.3 ? 0xffffff : FS_COL.violet, grav: -1, drag: 3 }); } });
      fsPtsFrame(wdt);
      fxStreakFrame(wdt);
      fxSwirlFrame(fxt); fxlFrame(); fxbFrame();
    }

    /* ---------------------------------------------------------------- THE TWO OF THEM: their takes, their faces */
    const fsTake = { pho: { walking: false, t: 0, pace: 0, gait: 'Walking' }, zav: { walking: false, t: 0, pace: 0, gait: 'Walking' } };
    /* THEIR WALK AND HIS RUN, by the ground each covers (R25: "the characters walking speed feels sluggish, make it faster
       and more responsive"; "Fireball, shockwave, walking and bagging can all be different animations"): Grandmaster Pho
       WALKS (his file's Walking, 1.42 m a second of its own) below 1.7 m a second and RUNS (his file's Running, 2.31 of
       its own) above 1.9, keeping the one he has between; each played at the rate the ground asks of it (its own pace,
       read from his file the way c_cast.js `pace` reads it: the planted foot's way back), so a planted foot stays planted
       at every pace. A change between the two is a crossfade of a fifth of a second IN STEP: the new take begins where
       the old one's feet are, the run's phase the walk's less a tenth (each foot's stance in his run, 0.88 to 0.05 and
       0.35 to 0.52 of it, lies inside its stance in his walk, 0.90 to 0.25 and 0.43 to 0.65, shifted so: read from his
       file at a hundredth of each take). His student has only his Walking (1.23 of its own). The rates are held between
       0.35 and 1.5 of a take's own (a slower walk is a stroll, never a frozen leg) */
    const FS_RUN = { on: 1.9, off: 1.7, shift: -0.10, fade: 0.2 };
    /* HIS STUDENT RUNS (Chad's R34, 23 Nov: "master zavier walking speed can be made faster. Also make him use a running
       animation instead of a walking animation"): his rig's own run (Meshy's, laid on his rig with his walk: masters/v28.0/
       make.sh §9), played above a stroll's pace at the rate the ground asks of it, so at the rules' 2.6 m a second he runs;
       his walk is kept only for the slowest steps (the stick barely pushed), where a run at a third of its rate would be a
       jog on the spot. In step as his teacher's: his run's strikes (0.17 and 0.75 of its 0.63 s) lie 0.11 before his walk's
       (0.28 and 0.78 of its 1.03 s) */
    const FS_ZRUN = { on: 1.0, off: 0.8, shift: -0.11 };
    function fsGait(P, who, pace) {
      if (!P.acts.Running) return 'Walking';
      const R = who === 'pho' ? FS_RUN : FS_ZRUN;
      return fsTake[who].gait === 'Running' && fsTake[who].walking ? (pace < R.off ? 'Walking' : 'Running') : (pace > R.on ? 'Running' : 'Walking');
    }
    const fsGaitRate = (P, name, pace) => Math.max(0.35, Math.min(1.5, pace / ((P.pace && P.pace[name]) || (name === 'Running' ? 2.31 : 1.29))));
    /* into the walk or the run this pace asks for: from his rest (eased in over 0.15 s), or from the other one, in step */
    function fsGaitTo(P, who, g, fade) {
      const T = fsTake[who], from = T.walking && T.gait !== g ? T.gait : null;
      T.walking = true; T.t = 0; T.gait = g;
      if (P.win) delete P.win[g];
      take(P, g, from ? FS_RUN.fade : fade);
      if (from && P.acts[from] && P.acts[g]) {
        const A0 = P.acts[from], A1 = P.acts[g], d0 = A0.getClip().duration || 1, d1 = A1.getClip().duration || 1;
        const sh = who === 'pho' ? FS_RUN.shift : FS_ZRUN.shift, u0 = (((A0.time % d0) + d0) % d0) / d0, u1 = (((u0 + (g === 'Running' ? sh : -sh)) % 1) + 1) % 1;
        A1.time = u1 * d1; }
    }
    /* HIS ACTS IN HIS OWN BODY: three of Grandmaster Pho's own file's takes (none was made for the fight), each played
       between two of its own moments (span) on the frame the rules begin the act, with every posture law of his as it
       stands (none is keyed to these three, so each plays as his file has it). Read from his file through its bones
       (hands, head, hips and feet at thirty moments of each: M8's takeread), then photographed in the game:
       FIRE, mage_soell_cast_7 (R25: "Fireball, shockwave, walking and bagging can all be different animations"; his file's
         nineteen takes measured as motions, M8's takemotion: of the six that cast, this one is the THROW: a step in with
         his right foot, 0.7 m, its toe 4 cm off the paving, and his right hand driven out to arm's length at his
         shoulder's height, 1.14 m before him, fastest at 0.78 of it; mage_soell_cast, the first pass's, lifts the stick
         straight over his head and throws nothing): from his wind (0.45) to the hand out (0.95) in 0.28 s, the fireball let
         go there, then the hand back and the foot stepped home (2.2) in 0.55 s; he plants for it (0.83 s of the fire's
         1.1 s wait)
       SHOCKWAVE, Charged_Spell_Cast: the gather low (0.50 to 1.50 of it) and both hands up (2.0) over the gold's 1.5 s,
         held up until the wheel goes out, then down (2.6) in 0.6 s; broken, he lets it go at once
       BAG, mage_soell_cast_8: both hands drawn in to his mouth (0 to 0.40 of it) over 0.6 s of the bag's draw, held
         until it is in the bag, then let down
       FS_ACTS off: he fires from his walk and his rest, as the first pass had him */
    const FS_ACTS = true;
    /* (the fire's coming down ends at 0.90 of his take and hands him back from there. SHOCKWAVE and BAG play his own takes
       too (the lead's word, R23), each SET DOWN BY HIS OWN FEET over the moments played: fsGroundActs, below) */
    const FS_PHO_TAKE = { phoFire: { take: 'mage_soell_cast_7', a: 0.45, top: 0.95, b: 2.20, up: 0.28, down: 0.55, hold: false },
                          wave: { take: 'Charged_Spell_Cast', a: 0.50, top: 2.00, b: 2.60, up: 1.5, down: 0.60, hold: true },
                          bag:  { take: 'mage_soell_cast_8', a: 0.00, top: 0.40, b: 0.40, up: 0.6, down: 0.35, hold: true } };
    /* HIS ACTS SET DOWN BY HIS OWN FEET, at run time (his file untouched: his rule). Each of his takes is set down once at
       build over its whole length (groundTakes: by its lowest moment), so a take whose feet rise in its middle floats there
       (his charged cast's crouch: both feet 6 cm up, measured) and one whose foot dips between the moments read sinks
       (cast_8: his left foot 2 cm under). Here each act's played window gets a curve instead, as a rise from a seat has one
       (riseCurve, read by personSettle at the take's own moment): the lowest of his soles at 25 moments of the window,
       each set GROUND_SOLE over the paving, read on his own skin through groundTakes' own points. Once, when his body has
       landed (behind the loading curtain) */
    function fsGroundActs(P) {
      if (!P || !P.ready || !P.lv || !P.lv[1] || !P.lv[1][0] || !P.lv[1][0].skeleton || !P.hips) return;
      const skins = P.lv[1], PTS = groundPoints(P, skins), keep = {};
      for (const k in P.acts) keep[k] = [P.acts[k].time, P.w[k] || 0, P.acts[k].timeScale];
      for (const kind in FS_PHO_TAKE) {
        const R0 = FS_PHO_TAKE[kind], name = R0.take, A = P.acts[name]; if (!A || (P.rise && P.rise[name])) continue;
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        P.model.position.set(0, 0, 0);
        const t0 = Math.min(R0.a, R0.top, R0.b), t1 = Math.max(R0.a, R0.top, R0.b), N = 25, ts = [], off = [], ks = [];
        const sms = FASTSKIN ? new Map() : null;
        for (let i = 0; i < N; i++) { const t = t0 + (t1 - t0) * i / (N - 1); A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
          _grI.copy(P.group.matrixWorld).invert(); let m = Infinity; if (sms) sms.clear();
          for (const [k, j] of PTS.foot) { const q = skins[k]; if (!q) continue; _grM.multiplyMatrices(_grI, q.matrixWorld);
            if (sms) { let SM = sms.get(q); if (!SM) { SM = skinMats(q).map(x => x.clone()); sms.set(q, SM); } skinVertex(q, j, _grV, SM); } else q.getVertexPosition(j, _grV);
            _grV.applyMatrix4(_grM); if (_grV.y < m) m = _grV.y; }
          if (!(m < 1)) { m = P.offY[name] || 0; }
          ts.push(t); off.push(m - GROUND_SOLE); ks.push(0); }
        (P.rise = P.rise || {})[name] = { ts, off, k: ks };
        (P.groundRep = P.groundRep || {})[name + ' (the fight)'] = { from: +t0.toFixed(2), to: +t1.toFixed(2), lo: +Math.min(...off).toFixed(4), hi: +Math.max(...off).toFixed(4), whole: P.offY[name] };
      }
      for (const k in P.acts) { P.acts[k].time = keep[k][0]; P.acts[k].setEffectiveWeight(keep[k][1]); P.acts[k].timeScale = keep[k][2]; }
      P.mixer.update(0); personSettle(P);
    }
    /* (on only once proved: until tools/probes/e4c5ground.mjs has measured his feet over each window and photographed him,
       the gold and the bag stand as before and the fire keeps its build-time grounding; a probe turns it on: lab.groundOn) */
    /* (PROVED, 21 Nov, tools/probes/e4c5ground.mjs over each act's window at 13 moments, his own skin: the planted soles
       0.15 to 0.47 cm into the paving (GROUND_SOLE's 0.3), a lifted foot up to 5.6 cm in the throw's step and 5.2 in the
       bag's; the gold's crouch lays his robe's hem on the paving (its lowest 6 cm into it, read in the pictures as cloth
       pooled on the floor); his front and side photographed at the gold's crouch and top, the bag's draw, the throw and its
       held hand) */
    const FS_GROUND_ON = true;
    if (FS_GROUND_ON) whenReady(cast.pho, fsGroundActs);
    const fsActOn = (kind) => kind === 'phoFire' || FS_GROUND_ON || FS5.groundOn;
    function fsPhoAct(kind, up) {
      const P = cast.pho, A = FS_PHO_TAKE[kind];
      if (!FS_ACTS || !P || !P.ready || !A || !P.acts[A.take] || !fsActOn(kind)) return 0;
      const run = FS5.run, n = ++FS5.actN, u = up != null ? up : A.up;
      FS5.act = { kind, n, top: false, down: false, at: FS5.wall, until: FS5.wall + u + (A.hold ? 9 : A.down) };
      span(P, A.take, A.a, A.top, u, { fade: Math.min(0.2, u), then: () => { if (run !== FS5.run || !FS5.act || FS5.act.n !== n) return;
        FS5.act.top = true; if (!A.hold) fsPhoDown(); } });
      return u;
    }
    /* from the act's top back down, then his walk or his rest */
    function fsPhoDown() {
      const P = cast.pho, Ac = FS5.act; if (!P || !Ac || Ac.down) return;
      const A = FS_PHO_TAKE[Ac.kind], run = FS5.run, n = Ac.n;
      Ac.down = true; Ac.until = FS5.wall + A.down;
      span(P, A.take, A.top, A.b, A.down, { fade: 0, then: () => { if (run !== FS5.run || !FS5.act || FS5.act.n !== n) return; fsPhoBack(); } });
    }
    function fsPhoBack(fade = 0.3) {
      const P = cast.pho; FS5.act = null; if (!P) return;
      const T = fsTake.pho;
      if (T.pace > 0.08) { T.walking = false; fsGaitTo(P, 'pho', fsGait(P, 'pho', T.pace), fade); fsGaitRates(P, T.pace); }
      else { T.walking = false; T.t = 0; rest(P, fade); }
    }
    /* the act's held top let go (the wave gone out, the Prai in the bag), or the act broken off (the gold broken) */
    function fsPhoRelease(kind) { const Ac = FS5.act; if (!Ac || Ac.kind !== kind || Ac.down) return; if (Ac.top) fsPhoDown(); else { const P = cast.pho, A = FS_PHO_TAKE[kind];
      if (P && A) { const n = Ac.n, run = FS5.run; Ac.down = true; Ac.until = FS5.wall + A.down; span(P, A.take, P.acts[A.take] ? P.acts[A.take].time : A.top, A.b, A.down, { fade: 0, then: () => { if (run === FS5.run && FS5.act && FS5.act.n === n) fsPhoBack(); } }); } } }
    function fsPhoCut(kind) { const Ac = FS5.act; if (!Ac || (kind && Ac.kind !== kind)) return; fsPhoBack(0.25); }
    const fsActing = () => !!(FS5.act && FS5.wall < FS5.act.until);
    /* HIS STUDENT'S ACTS IN HIS OWN BODY (Chad's R34: "When master zavier uses any of his ability, you need to add
       animations to show him casting or using his ability, for visual feedback, such as the lending, the smell, and the
       bind"): three library takes laid on his own rig (masters/v28.0/people.sh, make.sh §9), each measured as a motion before
       it was cast (tools/probes/takefk.mjs), played between two of its own moments as his teacher's are, on the frame the
       rules spend the act; he stands for it (rooted: the engine moves him not, so the rules see no walk), then his run or his
       rest takes him back:
       BIND, mage_soell_cast_3: from his ready stance both palms driven out at arm's length with a lean (0.45 to 1.05 of it),
         held a moment, then back (2.7 to 3.3): its push goes 55 degrees to his left of his front (both hands at 0.7 m left,
         0.5 m before him: measured), so he is turned that much the other way while it plays and the push lands ON the Prai
       SMELL, Alert: the crouch and the look round (1.9 to 3.35 of it), quickened to 0.75 s
       LEND, mage_soell_cast_6: the dip and the rising sweep of his right hand (0.3 to 1.15), held, then down (1.15 to 2.3),
         turned to his teacher as the bind is to its Prai */
    const FS_ZAV_TAKE = { bind:  { take: 'mage_soell_cast_3', a: 0.45, top: 1.05, b: 3.30, up: 0.22, hold: 0.18, down: 0.38, turn: -0.96 },
                          smell: { take: 'Alert', a: 1.90, top: 2.70, b: 3.35, up: 0.40, hold: 0.10, down: 0.30, turn: 0 },
                          lend:  { take: 'mage_soell_cast_6', a: 0.30, top: 1.15, b: 2.30, up: 0.36, hold: 0.20, down: 0.40, turn: -0.96 } };
    function fsZavAct(kind, at) {
      const P = cast.zav, A = FS_ZAV_TAKE[kind];
      if (!P || !P.ready || !A || !P.acts[A.take]) return 0;
      const n = ++FS5.actN, all = A.up + A.hold + A.down;
      FS5.zact = { kind, n, at: FS5.wall, until: FS5.wall + all, face: at || null, turn: A.turn, down: false };
      fsTake.zav.walking = false;
      span(P, A.take, A.a, A.top, A.up, { fade: 0.12 });
      return all;
    }
    /* (each frame, on the fight's own clock: from the top, after its hold, back down; and handed back once it is done, so
       nothing on another clock can leave him in it) */
    function fsZavActTick() {
      const Z = FS5.zact, P = cast.zav; if (!Z || FS5.labZPose) return;
      const A = FS_ZAV_TAKE[Z.kind]; if (!P || !A) { FS5.zact = null; return; }
      if (!Z.down && FS5.wall >= Z.at + A.up + A.hold) { Z.down = true; span(P, A.take, A.top, A.b, A.down, { fade: 0 }); }
      if (FS5.wall >= Z.until + 0.02) fsZavBack();
    }
    function fsZavBack(fade = 0.25) {
      const P = cast.zav; FS5.zact = null; if (!P) return;
      const T = fsTake.zav;
      if (T.pace > 0.08) { T.walking = false; fsGaitTo(P, 'zav', fsGait(P, 'zav', T.pace), fade); fsGaitRates(P, T.pace); }
      else { T.walking = false; T.t = 0; const rt = zavRest(); if (rt) rest(P, fade); else hold(P, 'Walking', ZAV_STAND5, 0.001, fade); }
    }
    const fsZavActing = () => !!(FS5.zact && FS5.wall < FS5.zact.until);
    function fsBodyTake(P, who, pace, wdt) {
      if (!P || !P.ready) return;
      const T = fsTake[who]; T.pace = pace;
      if (who === 'pho' && (fsActing() || FS5.labPose)) return;       // (an act's take holds him: it hands him back itself)
      if (who === 'zav' && pace > 0.08 && FS5.zact && FS5.zact.kind === 'smell' && fsZavActing()) fsZavBack(0.15);   // (a walk ends the smell's crouch: GH)
      if (who === 'zav' && (fsZavActing() || FS5.labZPose)) return;     // (his student's act holds him the same way: R34)
      const moving = pace > 0.08;
      if (moving) { T.t = 0; const g = fsGait(P, who, pace); if (!T.walking || g !== T.gait) fsGaitTo(P, who, g, 0.15); }
      else if (T.walking) { T.t += wdt; if (T.t > 0.12) { T.walking = false;           // (stopped: his rest within 0.12 s, eased 0.25)
        if (who === 'zav') { const rt = zavRest(); if (rt) rest(P, 0.25); else hold(P, 'Walking', ZAV_STAND5, 0.001, 0.25); } else rest(P, 0.25); } }
      fsGaitRates(P, moving ? pace : 0);
    }
    /* each walking take at the rate its own pace asks (the one fading out too, so its feet keep step as it goes); his
       whole body at its own rate (P.rate, which his rest and every other take of his run on) */
    function fsGaitRates(P, pace) {
      P.rate = 1;
      for (const nm of ['Walking', 'Running']) { const A = P.acts[nm];
        if (!A || (P.span && P.span.name === nm) || (P.win && P.win[nm])) continue;
        A.timeScale = pace > 0.08 ? fsGaitRate(P, nm, pace) : 1; }
    }
    /* THEIR FOOTFALLS on the paving (the engine's steps are the first person's, and he does not walk in the mode): each
       body's walk struck where its own take sets a foot down, read from each file through its bones (M8's takeread: his
       teacher's Walking at 0.37 and 0.85 of its 1.03 s, his own at 0.28 and 0.78), at the manifest's gain */
    const FS_STEP = { pho: { name: 'u5phostep', at: [0.37, 0.85], run: [0.30, 0.86] }, zav: { name: 'u5zstep', at: [0.28, 0.78], run: [0.17, 0.75] } };
    /* (his run's own strikes, the same way: each foot within 3.5 cm of its lowest, at 0.30 and 0.86 of its 0.63 s) */
    function fsSteps() {
      for (const who of ['pho', 'zav']) {
        const P = who === 'pho' ? cast.pho : cast.zav, S = FS_STEP[who], T = fsTake[who];
        const g = T.gait === 'Running' && S.run && P && P.acts && P.acts.Running ? 'Running' : 'Walking';
        if (!P || !P.ready || !P.acts[g] || !P.group.visible) continue;
        const A = P.acts[g], d = A.getClip().duration || 1, u = ((A.time % d) + d) % d / d, last = T.stepG === g ? T.stepU : null;
        T.stepU = u; T.stepG = g;
        if (last == null || !T.walking || (P.w[g] || 0) < 0.5) continue;
        for (const a of (g === 'Running' ? S.run : S.at)) if (last <= u ? (last < a && u >= a) : (last < a || u >= a)) {
          const k = Math.min(1, (T.pace || 0) / (who === 'pho' ? (FN5.phoWalk || 1.2) : (FN5.zavWalk || 0.6)));
          fsFx(S.name, 0.4 * (0.75 + 0.25 * k), P.group.position.x, P.group.position.z); }
      }
    }
    function fsStand(P, who) {
      if (!P) return; fsTake[who].walking = false; fsTake[who].t = 0; fsTake[who].gait = 'Walking';
      whenReady(P, (Q) => { Q.rate = 1; if (who === 'zav') { const rt = zavRest(); if (rt) rest(Q, 0); else hold(Q, 'Walking', ZAV_STAND5, 0.001, 0); } else rest(Q, 0); });
    }

    /* ---------------------------------------------------------------- THE SCREEN: each act from FIGHT.hud, the switch, the
       objective, the count, the marks over the Prai, the other one's share */
    function fsActState(b) {
      const st = FS5.st, n = FN5, ph = st.pho;
      const o = { hidden: !b.shown, blocked: null, wait: 0, pulse: !!b.pulse, on: false };
      if (!b.shown) return o;
      const w = b.why;
      if (w === 'wait') o.wait = Math.max(0.002, b.wait);
      else if (w === 'lock') o.wait = Math.max(0.002, (st.lock || 0) / Math.max(0.1, n.switchLock || 0.8));
      else if (w === 'busy') {
        const share = Math.max(ph.wind > 0 ? ph.wind / (n.windSecs || 1.5) : 0, ph.draw > 0 ? ph.draw / (n.bagSecs || 1) : 0,
                               ph.ring ? 1 - c01(ph.ring.r / (n.ringMax || 7)) : 0, st.cage.lent > 0 ? st.cage.lent / (n.lendSecs || 6) : 0);
        o.wait = Math.max(0.002, Math.min(1, share));
        if (b.act === 'LEND' && st.cage.lent > 0) o.on = true;
      }
      else if (w === 'full') o.label = fsWords().whyFull;                  // (said on its face; the press goes to the rules, which refuse it and say why once)
      else if (w && w !== 'stage' && w !== 'notYours') o.blocked = fsWhy(w) || null;
      if (o.pulse && o.blocked) o.pulse = false;
      return o;
    }
    function fsHud() {
      const st = FS5.st, H = FIGHT.hud(st), W5 = fsWords(), played = H.who === 'pho' ? 'pho' : 'zavier';
      const surge = st.stage === 'surge';
      if (!surge) FS5.callAt = 0;                                       // (R68: the call's rise is heard once each surge)
      for (const who of ['pho', 'zavier']) for (const slot of ['main', 'second', 'third']) {
        const id = FS_ID[who][slot];
        if (who !== played || !id) continue;                              // (only the one played has buttons on the screen; R62: his second slot is empty)
        if (surge) {
          /* (R68: TOGETHER is THE CALL, in the middle of the screen a little below its centre (the engine's seventieth seam),
             there from the moment it can be pressed, with its rising sound; held, it glows while its fill runs) */
          if (slot === 'main') {
            const callOn = H.together.live || H.together.fill > 0;
            kit.tagAct(id, { hidden: !callOn, blocked: null, wait: 0, fill: H.together.fill, pulse: H.together.live && !(H.together.fill > 0), on: H.together.fill > 0,
                             call: callOn, wide: true, label: W5.btnTogether, icon: FS_ICON.together, art: 'p5togwide' });
            /* (R107: the two of them painted, inside it. R118, 24 Nov 2026: "The together button, can you make it more
               rectangular instead with the skewed angle edges?": the call drawn wide with its two ends slanted (the
               seventy-fifth seam, `wide`), its picture painted again wide for it) */
            if (callOn && !FS5.callAt) { FS5.callAt = FS5.wall; fsFx('u5togrise', 0.9, null); }
          } else kit.tagAct(id, { hidden: true, pulse: false, call: false, art: null });
          continue;
        }
        const o = fsActState(H[slot]);
        /* (a button come ready after a wait of its own of 2.4 s or more: the manifest's u5ready; the gold has its own) */
        const Wt = FS5.waits[id] || (FS5.waits[id] = { on: false, at: 0 });
        if (o.wait > 0 && H[slot].why === 'wait') { if (!Wt.on) { Wt.on = true; Wt.at = FS5.wall; } }
        else if (Wt.on) { Wt.on = false; if (!o.hidden && !o.blocked && FS5.wall - Wt.at >= 2.4 && id !== 'shock') fsFx('u5ready', 0.5, null); }
        const base = { flame: W5.btnFire, shock: W5.btnShockwave, bag: W5.btnBag, bind: W5.btnBind, lend: W5.btnLend }[id];
        kit.tagAct(id, { hidden: o.hidden, blocked: o.blocked, wait: o.wait, fill: 0, pulse: o.pulse, on: o.on, call: false, label: o.label || base, icon: FS_ICON[id], art: FS_ART[id] || null });
      }
      /* (R75's debug, GD: the other one's tile shows his main act's readiness as it is now: only the played one's acts were
         told, so his gauge stood where it was left when he was last played, and showed BIND ready before he had any) */
      if (!surge) { const other = played === 'pho' ? 'zavier' : 'pho', oid = FS_ID[other] && FS_ID[other].main;
        if (oid) { const w = other === 'zavier' ? st.zav.bindWait / Math.max(0.1, FN5.bindWait || 1) : st.pho.fireWait / Math.max(0.1, FN5.fireWait || 1);
          kit.tagAct(oid, { hidden: other === 'zavier' && !st.seen.bind, wait: w > 0.0005 ? Math.max(0.002, Math.min(1, w)) : 0, pulse: false }); } }
      /* the switch: free once taught; said, never pressed, otherwise (the engine shows it whenever there are two) */
      const sw = H.swap, swWhy = FIGHT.why(st, 'SWITCH');
      let swBlock = null;
      /* (R75's debug, GP: after the win, after a loss and while the Naga is called, a tap on the other one's tile said "Fire
         first", which was not why) */
      if (st.stage === 'won' || st.stage === 'lost' || st.stage === 'naga' || st.stage === 'brief') swBlock = W5.whySwitchNow || W5.objFight4;
      else if (st.stage === 'surge') swBlock = W5.objFight4;
      else if (st.stage === 'last') swBlock = W5.objFight6;
      else if (!sw.shown || (swWhy && swWhy !== 'lock')) swBlock = W5.whySwitchFirst || W5.objFight1;
      kit.tagAct('switch', { blocked: swBlock, pulse: !!sw.pulse && !swBlock });
      /* the objective (true whoever is played), the count, his cage's strength on his mark */
      const ob = H.objective, txt0 = ob ? String(W5[ob.key] || '').replace('{n}', String(ob.n != null ? ob.n : st.left)) : null;
      /* R33 F8 (23 Nov, build 36's pictures on a phone): the objective's box stands right over the far end of the court, where
         the nine come from, so through the whole of the fight the ones walking in were hidden behind "Bag the Prai: 8 left".
         That line only counts, and the count is on the screen anyway (the dots, kit.tagCount): it is shown for four seconds
         whenever its words change (the fight's first, every bag) and then folds away, the dots holding the count. Every
         line that tells him what to do (the lessons, the surge, the last three) stays up as it was */
      if (txt0 !== FS5.objTxt) { FS5.objTxt = txt0; FS5.objAt = FS5.wall; }
      const txt = ob && ob.key === 'objFight3' && FS5.wall - (FS5.objAt || 0) > 4.0 ? null : txt0;
      if (txt !== FS5.obj) {
        const lessonStep = FS5.objStep > 0 && FS5.objStep < 5 && !!ob && (ob.step || 0) > FS5.objStep;
        kit.objective(txt, { complete: lessonStep });
        FS5.obj = txt; FS5.objKey = ob ? ob.key : ''; FS5.objStep = ob && ob.step ? ob.step : 0;
      }
      kit.tagCount(st.left, 9);
      kit.tagBody('zavier', { share: played === 'pho' ? H.cage.str : null });
      kit.tagBody('pho', { share: null });
    }
    /* THE MARKS: a ring over each Prai the one he plays can act on, in that act's colour (ruby: the fire tires it; violet:
       bind it; pale and dashed: tired, for the bag), the one the moment asks for picked; and a stale cloud, dim */
    function fsMarks() {
      const st = FS5.st; if (!st || !FS5.live) return [];
      const P = st.who === 'pho', nd = st.cur, out = [];
      const pick = FS5.pick;
      for (const p of st.prai) {
        const s = p.st, w = fsW(p.x, p.z), V = fsVis[p.id - 1], y = 1.95 * (V ? V.s : 1);   // (over its head, never on one in front of it)
        let col = null, dim = false;
        if (P) {
          if (s === 'bound') col = '#ff4a62';
          else if (s === 'held' || s === 'tired' || s === 'laid') { col = '#e8ecf4'; dim = !(nd && nd.act === 'BAG'); }   // (R71: the bag takes them all)
          else if ((s === 'coming' || s === 'pressing' || s === 'through' || s === 'shown') && p.kind !== 'slip') { col = '#ff8a96'; dim = true; }
        } else if (s === 'coming' || s === 'pressing' || s === 'through' || s === 'shown' || s === 'rushing') col = '#b896ff';
        else if (s === 'tired') { col = '#b896ff'; dim = true; }
        if (!col || !(V && V.a > 0.5)) continue;
        const id = 'p' + p.id, asked = nd && nd.target === p.id;
        out.push({ id, at: [w.x, y, w.z], r: 30, color: col, dim: dim && !asked, picked: pick ? pick === id : asked });
      }
      for (const c of st.clouds) { const w = fsW(c.x, c.z); out.push({ id: 'c' + c.id, at: [w.x, 0.6, w.z], r: 26, color: '#a8b890', dim: true, picked: FS5.pick === 'c' + c.id }); }
      return out;
    }

    /* ---------------------------------------------------------------- WHAT THE RULES ANSWERED, drawn and sounded */
    function fsEvents(ev) {
      const st = FS5.st;
      for (const e of ev) {
        switch (e.e) {
          case 'say': fsSay(e.key); break;
          case 'drain': if (kit && kit.award) kit.award('sanity', -e.amt, { minigame: true });
            if (FS5.wall - FS5.drainSnd > 2.2) { FS5.drainSnd = FS5.wall; const zw = cast.zav ? cast.zav.group.position : null; fsFx('u5zbreath', 0.8, zw ? zw.x : null, zw ? zw.z : null); }
            break;
          case 'sanity': { const now = kit && kit.stat ? kit.stat('sanity') : null; if (now != null && e.to > now + 0.01 && kit.award) kit.award('sanity', e.to - now); break; }
          case 'fireball': { const m = fsMouth(_fsA);
            /* (his swing: always when played, he plants for it; unplayed, only standing, for the rules walk him) */
            const up = !e.ai || (FS5.aiPace.pho || 0) < 0.08 ? fsPhoAct('phoFire') : 0;
            if (!e.ai) fsFx(fsDeal('swing'), 0.8, m.x, m.z);
            fsBallStart(e, up); FS5.faceTo.pho = e; FS5.faceT.pho = 0.7;
            break; }
          case 'land': { const w = fsW(e.x, e.z), p = e.id ? st.prai[e.id - 1] : null;
            const y0 = 1.3 * (p && fsVis[p.id - 1] ? fsVis[p.id - 1].s : 1);
            if (p && (e.result === 'setback' || e.result === 'tired' || e.result === 'chased')) fsPraiHit(p, e.result, w);   // (R43: its body and its cry)
            if (e.result === 'tired') { fsBloom(w.x, w.z, FS_FIRE.orange, 1.2, true, y0); fsFx('u5ruby', 0.8, w.x, w.z); fsFx(fsDeal('tired'), 0.8, w.x, w.z); const Bb = fsBubbles.find(b => b.id === e.id); if (Bb) Bb.fl = 1;
              fxHit(w, p, 1.1, y0);
              fsBurst(w.x, y0, w.z, 30, { sp: 3.2, up: 0.15, life: 0.8, s0: 0.14, col: FS_FIRE.orange, col2: FS_FIRE.yel, mix: 0.4, grav: -4 });
              fsBurst(w.x, y0, w.z, 8, { sp: 2.4, up: 0.3, life: 0.7, s0: 0.1, col: FS_COL.ruby, grav: -3 }); }
            else if (e.result === 'chased' || e.result === 'setback') { fsBloom(w.x, w.z, FS_FIRE.orange, e.result === 'setback' ? 0.7 : 1, true, y0); fsFx(fsDeal('land'), e.result === 'setback' ? 0.5 : 0.8, w.x, w.z); if (p) fsFx(FS_HIT[p.kind] || 'u5hitc', e.result === 'setback' ? 0.5 : 0.8, w.x, w.z);
              fxHit(w, p, e.result === 'setback' ? 0.6 : 1, y0);
              fsBurst(w.x, y0, w.z, e.result === 'setback' ? 16 : 34, { sp: 3.0, up: 0.2, life: 0.7, s0: 0.12, col: FS_FIRE.orange, col2: FS_FIRE.yel, mix: 0.4, grav: -4 });
              fsBurst(w.x, y0, w.z, e.result === 'setback' ? 4 : 7, { sp: 2, up: 0.3, life: 0.6, s0: 0.09, col: FS_COL.ruby, grav: -3 }); }
            else if (e.result === 'slipped') { fsBloom(w.x, w.z, FS_FIRE.orange, 0.5, true, 0.6); fsFx('u5slipthru', 0.8, w.x, w.z); fsBurst(w.x, 0.3, w.z, 8, { sp: 1.6, up: 0.4, life: 0.5, s0: 0.06, col: FS_FIRE.orange, col2: FS_FIRE.yel, mix: 0.3, grav: -4 }); }
            else if (e.result === 'stale') { fsBloom(w.x, w.z, FS_COL.sour, 0.7); fsFx('u5stale', 0.8, w.x, w.z); fsBurst(w.x, 0.5, w.z, 8, { sp: 0.9, up: 0.5, life: 0.7, s0: 0.06, col: FS_COL.sour, grav: 0.3, a: 0.5 }); }
            else { fsBloom(w.x, w.z, FS_FIRE.orange, 0.6, true, 0.35); fsFx(fsDeal('land'), 0.6, w.x, w.z); fsBurst(w.x, 0.1, w.z, 10, { sp: 2, up: 0.45, life: 0.5, s0: 0.065, col: FS_FIRE.orange, col2: FS_FIRE.yel, mix: 0.3, grav: -5 });
              fsFx(FX_SND.boom[FX_SND.n++ % 2], 0.45, w.x, w.z); fsShake(0.018, 0.2, 0.006);
              fxStreaks(w.x, 0.12, w.z, 10, { sp: 4.5, up: 0.3, life: 0.35, w: 0.016, len: 0.04, grav: -7, drag: 1.6 }); }
            break; }
          case 'bind': { const zw = cast.zav ? cast.zav.group.position : null;
            const secs = fsZavAct('bind');                                              // (R34: the push on his own body)
            if (e.stale) fsFx('u5bindstale', 0.8, zw ? zw.x : null, zw ? zw.z : null);
            else { const p = st.prai[e.id - 1], w = p ? fsW(p.x, p.z) : null; fsFx(fsDeal('bind'), 0.8, w ? w.x : null, w ? w.z : null);
              if (w) fsFx(fsDeal('pvbind'), 0.75, w.x, w.z);                          // (R43: its own cry as the bubble closes on it)
              if (w) { FS5.faceTo.zavier = { x: p.x, z: p.z }; FS5.faceT.zavier = Math.max(0.7, secs); const sc = fsVis[p.id - 1] ? fsVis[p.id - 1].s : 1;
                fsBloom(w.x, w.z, FS_COL.violet, 0.9, false, 0.95 * sc, { ramp: 'violet', k: 0.55, heat: 1.5 });   // (R94 E3: the violet's own burst as it closes)
                fsFx('u5bindsnap', 0.85, w.x, w.z); fxHit(w, null, 0.5, 0.95 * sc, { flash: '#B89AFF', snd: [], col: FS_COL.violet, col2: 0xeadcff });
                fsBurst(w.x, 1.2, w.z, 20, { sp: 1.8, up: 0, life: 0.6, s0: 0.11, col: FS_COL.violet, col2: 0xe6dcff, mix: 0.3, grav: 0, drag: 3.5 });
                fsBindCast(p, w);
                fsPop(fsWords().popBound, p, 'violet'); } }                      // (R122 idea 4: BOUND over it)
            break; }
          case 'unbind': { const p = st.prai[e.id - 1], w = p ? fsW(p.x, p.z) : null, V = p ? fsVis[p.id - 1] : null, sc = V ? V.s : 1;
            if (w) fsShatter(w.x, 0.92 * sc, w.z, sc);                                 // (R74: its bubble breaks like glass, with its own sound)
            else fsFx('u5bindpop', 0.8, null); break; }
          /* (R82: a Prai that breaks out of the bind costs him: he staggers, the picture jolts and the phone buzzes once, as the
             glass of its bubble flies; the cost itself is the rules' drain, on his bar) */
          case 'breakHit': { const zw = cast.zav ? cast.zav.group.position : null;
            fsFx('u5stagger', 0.7, zw ? zw.x : null, zw ? zw.z : null); fsShake(0.028, 0.3, 0.01);
            if (kit && kit.buzz) kit.buzz([30, 40, 30]); break; }
          case 'smell': { const zw = cast.zav ? cast.zav.group.position : { x: 0, z: 0 }; fsRipple.t = 0; fsRipple.x = zw.x; fsRipple.z = zw.z;
            /* (R62: it goes out by itself now, whoever is played and while he walks: his crouch and look round only while he
               stands, so a walking body never slides through a crouch; the breath, the ripple and the sounds always) */
            /* (R75's debug, GH: and never over an act of his in hand (a BIND's push, a LEND), which it cut) */
            if (!(fsTake.zav && fsTake.zav.pace > 0.08) && !fsZavActing()) fsZavAct('smell');
            fsSmellCast();                                                              // (R34: the breath drawn in)
            fsFx(fsDeal('sniff'), 0.8, null); fsFx('u5sournote', 0.8, null); fsFx('u5ripple', 0.8, null);
            if (kit && kit.chill) { kit.chill(0.22, { secs: 0.5, tint: 'sour' }); FS5.chillK = -1; FS5.chillHold = 0.8; }
            break; }
          case 'drawn': for (const p of st.prai) if (p.st === 'coming' || p.st === 'pressing') { const w = fsW(p.x, p.z); fsFx(fsDeal('strain'), 0.55, w.x, w.z); break; } break;
          case 'lend': { const pw = cast.pho ? cast.pho.group.position : null; fsFx('u5lend', 0.8, pw ? pw.x : null, pw ? pw.z : null);
            const secs = fsZavAct('lend', pw);                                          // (R34: the rising sweep sends it)
            FS5.faceTo.zavier = { x: st.pho.x, z: st.pho.z }; FS5.faceT.zavier = Math.max(0.9, secs);   // (he turns to the one he lends it to)
            if (pw) fsLendCast(pw); break; }
          case 'lendEnd': { const zw = cast.zav ? cast.zav.group.position : null; fsFx('u5lendback', 0.8, zw ? zw.x : null, zw ? zw.z : null); break; }
          case 'waveReady': fsFx('u5waveready', 0.8, null); break;
          case 'windup': { const pw = cast.pho ? cast.pho.group.position : null; fsFx('u5windup', 0.8, pw ? pw.x : null, pw ? pw.z : null); fsFx('u5robe', 0.8, pw ? pw.x : null, pw ? pw.z : null);
            fsPhoAct('wave', FN5.windSecs || 1.5); FS5.windT = FS5.wall; break; }
          case 'wave': fsFx('u5wave', 1.0, null); fsFx('u5goldboom', 0.9, null); if (kit && kit.flash) kit.flash({ color: '#FFD27A', secs: 0.3 }); FS5.flared = false; fsPhoRelease('wave');
            if (kit && kit.buzz) kit.buzz([45]);                                       // (R94 E3: its boom under it, the phone's buzz; no burst on him: build 73's hid him in white)
            { const pw = cast.pho ? cast.pho.group.position : null; if (pw) fsBurst(pw.x, 1.45, pw.z, 40, { sp: 4, up: 0, life: 0.85, s0: 0.13, col: FS_COL.gold, col2: 0xfff0c8, mix: 0.35, grav: -0.6, drag: 1.6 });
              if (pw) fsWaveCast(pw); }
            break;
          case 'broken': { const pw = cast.pho ? cast.pho.group.position : null; fsFx('u5wavebreak', 0.8, pw ? pw.x : null, pw ? pw.z : null); fsPhoCut('wave'); break; }
          /* R61 (23 Nov 2026, Chad: "the shockwave does not have much visual impact when hitting the prais, make it more
             impactful, with sound effects as it hits each prai. With screen shake every time it hits one prai"): WHERE THE
             GOLD STRIKES EACH ONE, on the frame it reaches it: a blast of gold on its body (a flash, a ring along the paving, a
             spray of sparks thrown away from him), its own hit sound from where it stands, its body knocked (its hit take and
             its cry, unless the gold takes it: the 'gathered' strike follows), and the screen knocked, once each */
          case 'waveHit': { if (e.after > 0) { FS5.hitQ.push({ at: FS5.wall + e.after, e }); break; }   // (a crowd's hits, a moment apart: fightTick)
            const p = st.prai[e.id - 1]; if (!p) break; const w = fsW(p.x, p.z), V = fsVis[p.id - 1], y0 = 1.15 * (V ? V.s : 1);
            const pw = cast.pho ? cast.pho.group.position : null, ax = pw ? w.x - pw.x : 0, az = pw ? w.z - pw.z : 1, aL = Math.hypot(ax, az) || 1;
            fsFx('u5shockhit', 0.95, w.x, w.z);
            fsBloom(w.x, w.z, FS_COL.gold, 1.5, false, y0, { ramp: 'gold', k: 0.7, heat: 1.6 });   // (R94 E3: the gold's own burst on it)
            fxHit(w, e.gathers ? null : p, 0.6, y0, { flash: null, snd: ['u5goldhit'], col: FS_COL.gold, col2: 0xfff3cc });
            fsBurst(w.x, y0, w.z, 26, { sp: 4.2, up: 0.15, life: 0.55, s0: 0.13, col: 0xfff3cc, col2: FS_COL.gold, mix: 0.5, grav: -1.5, drag: 2.2, dir: [ax / aL, 0, az / aL], spread: 0.45 });
            fsBurst(w.x, 0.12, w.z, 18, { sp: 3.0, up: 0.0, life: 0.45, s0: 0.1, col: FS_COL.gold, col2: 0xfff0c8, mix: 0.4, grav: 0, drag: 3.0 });
            if (!e.gathers) fsPraiHit(p, 'setback', w);
            { const B = PRAI5.list[p.id - 1]; if (!e.gathers && B && B.group && kit && kit.streak) kit.streak({ on: B.group, k: 1.4, secs: 0.8 }); }      // (Chad's R299: thrown back by the gold, it streaks along its way)
            fsShake(0.085, 0.34, 0.022);
            break; }
          case 'gathered': { const p = st.prai[e.id - 1]; fsStreak(p, e.by === 'wave', true);
            /* (R122 idea 2: its fire turned to white light flowing into the bag, the court slowed and the lens pushed in a
               little; idea 4: the count in gold once this frame's catches are told. R127, Chad: "There is no need to have the
               word caught": no word over the caught one) */
            if (p) { const w = fsW(p.x, p.z), V = fsVis[p.id - 1], sc = V ? V.s : 1, bx = RITE.bag.x - w.x, bz = RITE.bag.z - w.z, bL = Math.hypot(bx, bz) || 1;
              fsBloom(w.x, w.z, 0xf6fbff, 1.15, false, 1.0 * sc, { ramp: 'pale', k: 0.75, heat: 1.5 });
              fsBurst(w.x, 1.0 * sc, w.z, 22, { sp: 2.6, up: 0.1, life: 0.75, s0: 0.09, col: 0xffffff, col2: 0xdfe8ff, mix: 0.45, grav: 0, drag: 1.1, dir: [bx / bL, 0, bz / bL], spread: 0.35 });
              fsFx('u5release', 0.85, w.x, w.z); }
            FS5.countN = Math.max(FS5.countN || 0, Math.max(1, Math.min(9, 9 - e.left)));
            fsCatchSlow(e.left === 0);
            /* (the manifest's: gathered by the gold, drawn and its note; by the bag, the bag's snap and its note: the bag's
               drawing was heard at its press) */
            if (e.by === 'bag') { if (FS5.snapAt !== FS5.wall) { FS5.snapAt = FS5.wall; fsFx('u5bagsnap', 0.8, RITE.bag.x, RITE.bag.z); fsPhoRelease('bag'); }   // (R71: once a press)
              fsBurst(RITE.bag.x, 0.4, RITE.bag.z, 14, { sp: 1.2, up: 0.5, life: 0.55, s0: 0.05, col: FS_COL.pale, grav: -1 }); }
            else { fsFx(fsDeal('drawn'), 0.8, null); if (p) { const w = fsW(p.x, p.z); fsBurst(w.x, 0.9, w.z, 16, { sp: 1.6, up: 0.3, life: 0.6, s0: 0.11, col: FS_COL.gold, col2: 0xfff0c8, mix: 0.3, grav: 0.4 });
              /* (R34: the gold STRIKES each one it takes: a flash and a column of gold where it stood, a wider burst) */
              fsBloom(w.x, w.z, FS_COL.gold, 1.3, false, 1.0, { ramp: 'gold', k: 0.8, heat: 1.7 }); fsBurst(w.x, 1.0, w.z, 22, { sp: 3.0, up: 0.05, life: 0.7, s0: 0.12, col: 0xfff0c8, col2: FS_COL.gold, mix: 0.5, grav: -1, drag: 1.8 }); fsHitPillar(w.x, w.z); } }
            const n = Math.max(1, Math.min(9, 9 - e.left)); fsFx(FS_DEAL.note[n - 1], 0.7, null);
            if (FS5.pick === 'p' + e.id) FS5.pick = null;
            break; }
          case 'bag': { const p = st.prai[e.id - 1]; fsStreak(p, false); const pw = cast.pho ? cast.pho.group.position : null;
            /* (R71: one press takes every one at once: its great breath and his act once a press, each one its own streak, and
               its draw heard from where it stands, the nearest first) */
            const first = !(FS5.bagRun > 0); FS5.bagRun = first ? (e.n || 1) - 1 : FS5.bagRun - 1;
            if (first) { fsFx('u5baginhale', 0.8, pw ? pw.x : null, pw ? pw.z : null); fsFx('u5bagrush', 0.7, RITE.bag.x, RITE.bag.z); fsPhoAct('bag'); }
            { const w = p ? fsW(p.x, p.z) : null; if (first || !w) fsFx(fsDeal('drawn'), 0.8, w ? w.x : null, w ? w.z : null); else fsFx(fsDeal('drawn'), 0.5, w.x, w.z); }
            break; }
          case 'enter': { const p = st.prai[e.id - 1], w = p ? fsW(p.x, p.z) : null; if (w) fsFx(fsDeal('rise'), 0.8, w.x, w.z); break; }
          case 'state': fsState(e); break;
          case 'reach': { const p = st.prai[e.id - 1], w = p ? fsW(p.x, p.z) : null; fsFx(fsDeal('gather'), 0.8, w ? w.x : null, w ? w.z : null); break; }
          case 'rise': { const p = st.prai[e.id - 1], w = p ? fsW(p.x, p.z) : null; fsFx('u5unrise', 0.8, w ? w.x : null, w ? w.z : null); break; }
          case 'cageBreak': { const zw = cast.zav ? cast.zav.group.position : null; fsFx('u5cagecrack', 0.8, zw ? zw.x : null, zw ? zw.z : null); fsFx('u5stagger', 0.8, zw ? zw.x : null, zw ? zw.z : null);
            if (zw) fsBurst(zw.x, 1.1, zw.z, 26, { sp: 2.4, up: 0, life: 0.7, s0: 0.11, col: FS_COL.violet, col2: 0xffffff, mix: 0.2, grav: -3, drag: 1.5 }); break; }
          case 'cageWhole': fsFx('u5cagewhole', 0.8, null); break;
          case 'switch': fsFx(e.to === 'pho' ? 'u5swpho' : 'u5swzav', 0.8, null); fsFx('u5tagsweep', 0.8, null); break;   // (R50: the party list's sweep of light under his own tone)
          case 'hold': fsFx('u5plant', 0.8, null); break;
          case 'stage': fsStage(e.to); break;
          case 'surge': fsFx('u5shape', 0.8, null); { const zw = cast.zav ? cast.zav.group.position : null; fsFx('u5cagecrack', 0.8, zw ? zw.x : null, zw ? zw.z : null); }
            FS5.m8 = fsFx('u5m8surge', 0.7, null); for (const V of fsVis) V.from = null; break;
          case 'together': fsFx('u5togfill', 0.8, null);
            /* (R122 idea 1, a full special attack: both faces slash across the screen with the word between them, a white slash
               and a flash, before the Naga's film shows the attack itself (kit.cutIn, the seventy-eighth seam; the act's 1.5 s
               holds the film back until it has played)) */
            /* (R128, Chad: "that part can stay on the screen for a slightly longer duration, as on a slow phone with low frame
               rate, one can barely see it before it disappear": 2.0 s, was 1.4, on the cut-in's own clock, a tenth of a second
               a drawn frame at most (main.js cutInStep); the Naga's film waits for it to end: FS5.cutLive, fsNaga) */
            if (kit && kit.cutIn && kit.cutIn({ a: 'p5cutpho', b: 'p5cutzav', word: fsWords().cutTogether, secs: 2.0, onDone: () => { FS5.cutLive = false; } })) { FS5.cutLive = true; fsFx('u5cutin', 0.9, null); }
            /* (R68: pressed, the call BURSTS: its own sound, a flash of gold over the whole screen, the screen knocked) */
            fsFx('u5togpress', 1.0, null); if (kit && kit.flash) kit.flash({ color: '#FFE6A8', secs: 0.28 }); fsShake(0.07, 0.45, 0.025);
            /* (R94 E3: gold flame round him and violet round his student, a burst of each, one great boom, the phone's buzz) */
            FXR.togT = 0; fsFx('u5togboom', 0.95, null); if (kit && kit.buzz) kit.buzz([40, 30, 70]);
            /* (R100: the picture knocked between the two of them) */
            { const pw = cast.pho ? cast.pho.group.position : null, zw = cast.zav ? cast.zav.group.position : null;
              if (pw && zw) fxbImpact((pw.x + zw.x) / 2, 1.1, (pw.z + zw.z) / 2, 0.85); else if (pw) fxbImpact(pw.x, 1.1, pw.z, 0.85); }
            { const pw = cast.pho ? cast.pho.group.position : null, zw = cast.zav ? cast.zav.group.position : null;
              if (pw) fsBloom(pw.x, pw.z, FS_COL.gold, 1.0, false, 0.15, { ramp: 'gold', k: 0.5, heat: 1.2 });       // (at their feet: never over them)
              if (zw) fsBloom(zw.x, zw.z, FS_COL.violet, 1.0, false, 0.15, { ramp: 'violet', k: 0.5, heat: 1.2 }); }
            break;
          case 'won': fsFx('u5done', 0.8, null); FS5.wonAt = FS5.wall; break;
          case 'lost': fsFx('u5broken', 0.8, null); FS5.lostAt = FS5.wall; break;
        }
      }
      if (FS5.countN) { fsPopCount(FS5.countN); FS5.countN = 0; }              // (R122 idea 4: "4 of 9" in gold, once a frame)
    }
    function fsState(e) {
      const st = FS5.st, p = st.prai[e.id - 1]; if (!p) return;
      const w = fsW(p.x, p.z);
      if (e.to === 'pressing') { fsFx(fsDeal('strain'), 0.8, w.x, w.z); fsFx(fsDeal('bars'), 0.8, w.x, w.z); }
      else if (e.to === 'hidden' && e.from !== 'waiting') fsFx('u5sink', 0.8, w.x, w.z);
      else if (e.to === 'shown') { fsFx('u5shown', 0.8, w.x, w.z); const Pf = fsPuffs.find(q => q.t < 0) || fsPuffs[0]; Pf.t = 0; Pf.x = w.x; Pf.z = w.z;
        const V = fsVis[e.id - 1]; if (V && V.y < -1) V.y = -1.0; }
      if (e.to === 'fleeing' || e.to === 'gathered' || e.to === 'drawn') { if (FS5.pick === 'p' + e.id) FS5.pick = null; }
      /* (R74: a tired one's bubble running out shatters too: held to tired, 'the bubble ends') */
      if (e.from === 'held' && e.to === 'tired' && e.why === 'the bubble ends') { const V = fsVis[e.id - 1], sc = V ? V.s : 1; fsShatter(w.x, 0.92 * sc, w.z, sc); }
    }
    /* (R122 idea 2: a Prai caught by the shockwave goes into the bag as white light too, along the gold's own path: `white`) */
    function fsPale(S) { return !S.gold || !!S.white; }
    function fsStreak(p, gold, white) {
      if (!p) return;
      const S = fsStreaks.find(q => q.on && q.id === p.id) || fsStreaks.find(q => !q.on) || fsStreaks[0];
      if (S.on && S.id === p.id && S.gold === gold) return;
      const w = fsW(p.x, p.z), V = fsVis[p.id - 1];
      S.on = true; S.id = p.id; S.t = 0; S.T = gold ? 0.9 : Math.max(0.6, FN5.bagSecs || 1); S.gold = gold; S.white = !!white; S.hit = false; fxRampSet(S.fx.material, fsPale(S) ? 'pale' : 'gold');
      S.a.set(w.x, 0.9 * (V ? V.s : 1), w.z); fsHead(cast.pho, S.m, 1.55); S.c.set(RITE.bag.x, 0.35, RITE.bag.z);
    }
    function fsStage(to) {
      const st = FS5.st;
      if (to === 'surge') { if (kit && kit.tagSwitch && st.who !== 'pho') kit.tagSwitch('pho', { force: true });
        else if (kit && kit.tagState && kit.tagState().played !== 'pho') kit.tagSwitch('pho', { force: true });
        /* (R153: the surge reached is the fight's one bookmark: a Continue from here on lands at the TOGETHER button) */
        if (typeof fightMark5 === 'function') fightMark5('tg'); }
      if (to === 'naga') fsNaga();
      if (to === 'lost') fsLost();
      if (to === 'fight' && FS5.retrying) { FS5.retrying = false; fsRestart(); }
    }

    /* ---------------------------------------------------------------- THE STAGES THE PART ITSELF CARRIES OUT */
    /* stage 5: the Naga's film, the one film inside the fight (it cannot be skipped until the chapter has been sealed once:
       the forty-first seam); the three it lays down are the three the surge drew together */
    /* (R33, lens 2's L2-04: a line of the fight still being said as the rules turn to the Naga ran on over the film's first
       seconds, its caption standing over the film (a line of the fight plays through worldSfx, which a film's start does not
       stop). The film now waits for the line to finish its sentence (at most its own length: a second or so), the court
       held as it is) */
    function fsNaga() {
      const wait = Math.max(0, (FS5.lineEnd || 0) - FS5.wall);
      /* (R128: and for the TOGETHER cut-in to finish on its own clock, which a slow phone plays slower: the film's first frame
         would take it away) */
      if (wait > 0.05 || FS5.cutLive) { FS5.nagaAt = FS5.wall + (wait > 0.05 ? wait + 0.15 : 0); return; }
      fsNagaGo();
    }
    function fsNagaGo() {
      FS5.nagaAt = null; if (kit && kit.captions) kit.captions(null);
      const st = FS5.st, three = []; st.prai.forEach((p, i) => { if (p.st === 'shape') three.push(i); });
      if (typeof FILMS5 === 'object' && FILMS5.together) { FILMS5.together.three = three.length === 3 ? three : null; FILMS5.together.spots = st.three || null; }   // (R47: and where the rules lay them)
      /* (R64: THE STAGING FIXED. The rules have put the two of them at the fight's first marks as the Naga is called; the mode's
         bodies are set there too, under the film's opening white, so the film and the last stage after it begin from the same
         places whatever the play was; the mode's lens is the film's until it ends) */
      { const F0 = fightStart(); kit.tagPlace('pho', F0.pho.x, F0.pho.z, { ry: COURT5.heading + Math.PI }); kit.tagPlace('zavier', F0.zav.x, F0.zav.z, { ry: COURT5.heading + Math.PI });
        FS5.last.pho = null; FS5.last.zav = null; }
      FS5.film = true;
      /* M8 under the surge goes down as the film comes in (the film plays M9 over everything; the fight's loops go quiet by
         themselves under it, their frame stopped) */
      fsFade(FS5.m8, 0.4); FS5.m8 = null;
      const run = FS5.run, back = () => { if (run !== FS5.run || !FS5.st) return; FS5.film = false; fsStep({ act: 'FILMDONE' }, 0);
        /* the two stand where the film left them (where they stood when it began), whatever the rules reset them to; the
           three lie low and dim as its last picture laid them */
        const st2 = FS5.st, ts = kit.tagState();
        for (const b of ts.bodies) { const R2 = b.id === 'pho' ? st2.pho : st2.zav, l = fsL(b.x, b.z); R2.x = l.x; R2.z = l.z; FS5.last[b.id === 'pho' ? 'pho' : 'zav'] = l; }
        /* (R75's debug, B5: and turned as the film left them, so the last stage eases each toward him from there: its heading
           was the one it had before the surge, and each snapped round on play's first frame) */
        st2.prai.forEach((p, i) => { if (p.st === 'laid') { const V = fsVis[i], B = PRAI5.list[i]; V.y = 0; V.s = 0.55; V.lean = 0.55; V.a = 0.65; V.from = null; V.ry = B ? B.group.rotation.y : null; } });
        FS5.nagaDim = true; };
      const sealed = !!(ctx.sealedBefore && ctx.sealedBefore('e4c5'));
      if (!kit || !kit.film || !kit.film('together', { noSkip: !sealed, onDone: back, layFirst: true })) back();
    }
    /* lost: his teacher's line (the rules said it), the card; BEGIN AGAIN begins the FIGHT again (Chad's R14), at stage 3 */
    function fsLost() {
      const st = FS5.st, W5 = fsWords(), run = FS5.run;
      FS5.losses = st.losses;
      if (kit && kit.chill) { kit.chill(0.55, { secs: 0.6, tint: 'sour' }); FS5.chillK = -1; }
      const card = () => {
        if (run !== FS5.run || !FS5.st || FS5.st.stage !== 'lost') return;
        const ok = kit && kit.retry && kit.retry({ title: W5.lostSay, line: '', button: W5.lostAgain, more: st.losses >= 3 ? W5.lostLead : null,
          onPress: (r) => { if (run !== FS5.run || !FS5.st) return; FS5.retrying = true; fsRewind(); fsStep({ act: r && r.button === 'more' ? 'LEAD' : 'RETRY' }, 0); } });
        if (!ok) { FS5.retrying = true; fsRewind(); fsStep({ act: 'RETRY' }, 0); }
      };
      FS5.cardAt = FS5.wall + 1.1; FS5.card = card;           // (a moment of the court going dark before the card)
    }
    /* (R75's debug, the saves lens: BEGIN AGAIN drew on from where the lost try's streams stood, so every try's entries and
       sparks fell differently; v6.15's law is a stream rewound by a reset. Rewound at the press, before the rules take it) */
    function fsRewind() { FS5.rand = rng(0x2858); FS5.srand = rng(0x2859); }
    /* begun again: the bodies at their places, the eight new, every effect and loop put back as the fight begins */
    /* (R75's debug: and the cage is set where it stands now, never eased across the court from the lost try's place) */
    function fsRestart() {
      const F = fightStart();
      if (kit && kit.tagState && kit.tagState().played !== 'pho') kit.tagSwitch('pho', { force: true });
      kit.tagPlace('pho', F.pho.x, F.pho.z, { ry: COURT5.heading + Math.PI }); kit.tagPlace('zavier', F.zav.x, F.zav.z, { ry: COURT5.heading + Math.PI });
      FS5.last.pho = null; FS5.last.zav = null; FS5.pick = null; FS5.act = null; FS5.zact = null; FS5.shake = null; FS5.nagaAt = null; FS5.cutLive = false; FS5.lineEnd = 0;
      FS5.cageAt = null; FS5.hitQ = [];
      fsCatchEnd();
      fsFxClear(); for (let i = 1; i < 9; i++) { const V = fsVis[i]; V.y = FS_SUNK; V.a = 0; V.s = 1; V.lean = 0; V.from = null; }
      PRAI5.list.forEach(P => { PRAI5.burn(P, 1); PRAI5.cool(P, 0); });   // (R47: the fire back on the nine, and the Naga of the last try gone)
      NAGA5.hide(); if (typeof SPLASH5 === 'object') SPLASH5.off(); if (typeof STRIKEFX5 === 'object') STRIKEFX5.off();
      if (kit && kit.chill) { kit.chill(0, { secs: 0.8 }); FS5.chillK = -1; }
      kit.tagBody('pho', { face: null, root: false }); kit.tagBody('zavier', { face: null, root: false });
      fsStand(cast.pho, 'pho'); fsStand(cast.zav, 'zav');
    }
    function fsFxClear() {
      for (const B of fsBalls) B.on = false; for (const L of fsBlooms) L.on = false; for (const S of fsStreaks) S.on = false;
      for (const q of fxSk.P) q.on = false; fxSk.g.setDrawRange(0, 0); FS5.stopUntil = 0;
      fsRipple.t = -1; for (const Pf of fsPuffs) Pf.t = -1; FS5.flare = 0; FS5.flared = false; fsPtsClear();
      for (const P of fsSmokes) P.t = -1; for (const F of fsFlares) F.t = -1; for (const S of fsScorches) S.t = -1;
      for (const C of fsPillars) C.t = -1; fsWaveFlash.t = -1; fsRayState.t = -1; for (const B of fsBeams) B.t = -1; for (const L of fsLockRings) L.t = -1; fsBreath.t = -1;
      for (const k in fsBindAt) delete fsBindAt[k]; FS5.shake = null; fsShardsClear(); FXR.lendT = FXR.togT = -1;
      for (const o of FSG.children) o.visible = false;
      for (const Rb of FXS_FILM) Rb.me.visible = false;
      fxbMesh.visible = fxlHook.visible = true; fxbClear(); FXL5.U.uFxlN.value = 0; for (const B of fsBalls) B.rbEnd = -1; FXS.req.P = FXS.req.Z = null;
    }

    /* ---------------------------------------------------------------- ONE STEP OF THE FIGHT, from the part */
    function fsStep(input, dt) {
      const st = FS5.st; if (!st) return [];
      const inp = Object.assign({}, input || {});
      if (kit && kit.stat) { const s = kit.stat('sanity'); if (s != null) inp.sanity = s; }
      const ev = FIGHT.step(st, inp, dt, { rand: FS5.rand, secs: (k) => SECS[k] }).slice();
      fsEvents(ev);
      /* the surge's own press of his sanity toward its floor (the rules move theirs without an event): paid as the fight's */
      if (st.stage === 'surge' && kit && kit.stat && kit.award) { const s = kit.stat('sanity'); if (st.sanity < s - 0.01) kit.award('sanity', st.sanity - s, { minigame: true }); }
      return ev;
    }

    /* ---------------------------------------------------------------- THE FIGHT'S FRAME (c_story.js storyTick, in play) */
    const _fsFoot = new THREE.Vector3();
    function fightTick(wdt) {
      if (!FS5.on || !FS5.st || !kit || !kit.tagState) return;
      FS5.wall += wdt;
      const st = FS5.st, ts = kit.tagState();
      if (FS5.labPose && cast.pho && cast.pho.ready) pose(cast.pho, FS5.labPose.name, FS5.labPose.t);   // (a probe's: lab.pose)
      if (FS5.labZPose && cast.zav && cast.zav.ready) pose(cast.zav, FS5.labZPose.name, FS5.labZPose.t);   // (a probe's: lab.zpose)
      if (!ts.on) return;
      fsCatchTick();                                                          // (R122: a catch's slow and push let go on time)
      /* the card after a loss waits a moment of the court going dark */
      /* (R75's debug, GJ: and for the loss's own line, "Enough. Breathe. We begin again." (3.9 s): a BEGIN AGAIN pressed under
         it began the fight over it, and a new prompt took its caption) */
      if (FS5.card && FS5.wall >= Math.max(FS5.cardAt, (FS5.lineEnd || 0) + 0.25)) { const c = FS5.card; FS5.card = null; c(); }
      if (FS5.nagaAt != null && FS5.wall >= FS5.nagaAt && !FS5.cutLive && FS5.st && FS5.st.stage === 'naga') fsNagaGo();
      /* (the gold's hits on a crowd, each told a moment after the last: R75's GB) */
      if (FS5.hitQ.length) { const due = FS5.hitQ.filter(h => FS5.wall >= h.at); if (due.length) { FS5.hitQ = FS5.hitQ.filter(h => FS5.wall < h.at); fsEvents(due.map(h => Object.assign({}, h.e, { after: 0 }))); } }
      /* (R123, 25 Nov 2026: the win's tick ends the fight in the middle of this frame (cleanse, fightLeave: the effects
         hidden, the mode left); the rest of the frame then ran on and showed the effects again (FSG.visible below), so the
         bloom (R100) went on drawing for the rest of the chapter: a glow over Grandmaster Pho at the table, and in Spirit
         Vision, whose world pass is multisampled and cannot be copied, its last copy laid on every frame, fixed on the
         screen. Once the fight is left, this frame stops here) */
      if (FS5.wonAt >= 0) { fsWonTick(); if (!FS5.on) return; }
      FS5.live = ts.live;
      const dt = Math.max(0, Math.min(0.1, ts.t - FS5.lastT)); FS5.lastT = ts.t;
      const phoB = ts.bodies.find(b => b.id === 'pho'), zavB = ts.bodies.find(b => b.id === 'zavier');
      const played = ts.played === 'zavier' ? 'zavier' : 'pho';
      /* 1. the walk the engine made, handed to the rules from where they last had him */
      let mx = 0, mz = 0;
      const P = played === 'pho' ? phoB : zavB, key = played === 'pho' ? 'pho' : 'zav', R = played === 'pho' ? st.pho : st.zav;
      const nagaHeld = st.stage === 'naga' && !FS5.film;          // (the Naga called, its film not yet begun: the court held as it stands)
      if (P && st.stage !== 'brief' && st.stage !== 'lost' && st.stage !== 'won' && !nagaHeld) {
        const now = fsL(P.x, P.z), was = FS5.last[key] || now, sp = played === 'pho' ? (FN5.phoWalk || 1.2) : (FN5.zavWalk || 0.6);
        const dx = now.x - was.x, dz = now.z - was.z, m = dt > 0 ? Math.hypot(dx, dz) / (sp * dt) : 0;
        R.x = was.x; R.z = was.z;
        if (dt > 0 && m > 0.06) { mx = dx / (sp * dt); mz = dz / (sp * dt); const mm = Math.hypot(mx, mz); if (mm > 1) { mx /= mm; mz /= mm; } }
        else { R.x = now.x; R.z = now.z; }
      }
      /* 2. this frame's one press */
      const q = FS5.q; FS5.q = null;
      const input = { mx, mz };
      if (q) {
        if (q.act) input.act = q.act; if (q.slot) input.slot = q.slot; if (q.to) input.to = q.to;
        const pk = FS5.pick;
        if (pk && q.slot && q.slot !== 'swap' && q.slot !== 'together') { if (pk[0] === 'p') input.pick = +pk.slice(1); else input.pickCloud = +pk.slice(1); FS5.pick = null; }
      } else if (FS5.swNeed) { input.act = 'SWITCH'; input.to = played; FS5.swNeed = false; }
      /* (where the stick's foot stands while his hand holds it: the gold's wheel goes out from the point it strikes) */
      { const f = typeof PHOGRIP5 === 'object' && PHOGRIP5.footAt ? PHOGRIP5.footAt(_fsFoot) : null; st.pho.strike = f ? fsL(f.x, f.z) : null; }
      /* 3. the step */
      if (st.stage !== 'brief' && st.stage !== 'lost' && st.stage !== 'won' && st.stage !== 'naga') { fsStep(input, dt);
        /* (A PROBE'S SPEED, inert unless a probe sets it (lab.speed): on a box that draws a frame in seconds the rules are
           stepped k times a frame, each step the mode's own, the press only in the first; real play never sets it) */
        for (let i = 1; i < (FS5.probeK || 1) && FS5.st === st && (st.stage === 'learn' || st.stage === 'fight' || st.stage === 'surge' || st.stage === 'last'); i++) fsStep({ mx, mz }, dt); }
      /* (the rules and the engine must agree on who is played: a switch the engine made inside the rules' last instant of
         lock is told to the rules again on the next frame) */
      if (st.stage === 'learn' || st.stage === 'fight') { const rw = st.who === 'pho' ? 'pho' : 'zavier'; if (rw !== played && !FS5.swNeed) FS5.swNeed = true; }
      /* 3b. THE ONE NOT PLAYED KEEPS OUT OF THE LENS'S LINE (the lead's word on R25, measured on the after-pictures: with
         Master Zavier played, Grandmaster Pho stood between the lens and him and filled a third of a phone's screen; never
         a fade, which reads as R25's "disappearing and reappearing characters"). The lens stands 4.0 m behind the played one
         down the court (the boom; the court's frame, the lens's box at most 5.2) and 3.5 m up (R102): whoever stands in that strip
         (his disc and the played one's half against the line, 0.3 m to spare) steps aside to the nearer side at his walk,
         inside the court and never inside the other's cage ring, and holds his place there; nothing while he gathers the
         gold or draws the bag, nor under the brief, a loss or the win */
      fsLensClear(dt);
      /* 3c. THE END'S LENS PULLED BACK (R46, his pick: "Bigger yard + roomy end ... the camera pulled back"): from the surge on
         the boom stands further back and higher (c_cast.js PULL5), eased in over 1.4 s, which the together act's 1.5 s before
         it is live (FIGHT.NUM togetherAfter) always lets finish before its film begins on it, and held through the win, whose
         film (bagtied) begins on it too; eased back over 0.8 s if the fight begins again. Asked only when it changes; the
         engine lets go of it as the mode is left */
      /* (R75's debug, GA: and through the Naga's film, which ends on the pulled boom: left out, the boom eased in under the
         film and play's first frame after it jumped in and slid out again) */
      { const want = st.stage === 'surge' || st.stage === 'naga' || st.stage === 'last' || st.stage === 'won';
        if (want !== FS5.pulled && kit && kit.tagBoom && kit.tagBoom(want ? PULL5 : null, { secs: want ? 1.4 : 0.8 })) FS5.pulled = want; }
      /* 4. where the rules stopped him, he stops: the played one set back to the rules' place; the other moved by the rules */
      const playedNow = kit.tagState().played === 'zavier' ? 'zavier' : 'pho';
      for (const who of ['pho', 'zavier']) {
        const B = who === 'pho' ? phoB : zavB, R2 = who === 'pho' ? st.pho : st.zav, k2 = who === 'pho' ? 'pho' : 'zav'; if (!B || nagaHeld) continue;
        const w = fsW(R2.x, R2.z), off = Math.hypot(w.x - B.x, w.z - B.z);
        /* (the played one kept in by the rules keeps walking along what kept him (R25): only the push into it is lost) */
        if (who === playedNow) { if (off > 0.012 && st.stage !== 'brief') kit.tagPlace(who, w.x, w.z, { keep: true }); }
        else { if (off > 0.004) kit.tagPlace(who, w.x, w.z); if (who === 'pho') FS5.aiPace.pho = dt > 0 ? off / dt : 0; }
        /* (the ground each really covered this frame, where the rules have him: what his walk's rate follows. The engine's
           own reading counts a push the rules then took back, and his legs walked on the spot against the court's edge) */
        const L0 = FS5.last[k2]; FS5.cov[k2] = L0 && dt > 0 ? Math.hypot(R2.x - L0.x, R2.z - L0.z) / dt : 0;
        FS5.last[k2] = { x: R2.x, z: R2.z };
      }
      /* (a held act let go when the rules let it go, whatever ended it: the gold out or broken, the bag's draw done or
         stopped; it never holds him past its rules) */
      if (FS5.act && !FS5.act.down && FS5.wall - FS5.act.at > 0.3) {
        if (FS5.act.kind === 'wave' && !(st.pho.wind > 0)) fsPhoRelease('wave');
        else if (FS5.act.kind === 'bag' && !(st.pho.draw > 0)) fsPhoRelease('bag'); }
      /* (his teacher stands still while the gold gathers and while the bag draws: the rules' own; and for his swing) */
      const still = !(st.stage === 'learn' || st.stage === 'fight' || st.stage === 'last');
      kit.tagBody('pho', { root: still || st.pho.wind > 0 || st.pho.draw > 0 || (!!FS5.act && FS5.act.kind === 'phoFire' && fsActing()) });
      /* (R75's debug, GH: the smell's crouch, which comes by itself, roots no one: a walk begun under it ends it) */
      kit.tagBody('zavier', { root: still || (fsZavActing() && FS5.zact.kind !== 'smell') });
      fsZavActTick();
      /* (R122: the court drawn at the mode's rate, a catch's slow motion: the turns, the takes, the nine and the effects; the
         screen, the sound and the shake at the wall's. Never slowed, sk is 1 and every value is what it always was) */
      const sk = ts.slow > 0 && ts.slow < 1 ? ts.slow : 1;
      fsFaces(wdt * sk, playedNow);
      /* 5. the screen and the court */
      fsHud();
      fsLookFrame(wdt * sk, playedNow, phoB, zavB);
      fsSlowRates(sk);
      fsSoundFrame(wdt, playedNow);
      fsShakeFrame(ts);
    }
    function fsLensClear(dt) {
      const st = FS5.st; if (!st || !(dt > 0) || !(st.stage === 'learn' || st.stage === 'fight' || st.stage === 'last')) return;
      const n = st.n || FN5, played = st.who === 'pho' ? st.pho : st.zav, other = st.who === 'pho' ? st.zav : st.pho, otherIsPho = st.who !== 'pho';
      if (otherIsPho && (st.pho.wind > 0 || st.pho.draw > 0)) return;
      /* (R41: the lens is held at the gate by the mode's box again, its z line -13.9, court z 5.2: R37's stop, which drew it in
         to court z 4.96, is retired. R46: the boom's own length (pulled back at the end: PULL5) and the box's z line read from
         the declaration, court z 7.8 in the bigger yard: were 4.0 and 5.2 written here) */
      const tg = DATA.tag || {}, back = FS5.pulled ? PULL5.back : ((tg.boom && tg.boom.back) || 4.0);
      const boxZ = tg.camBox && Number.isFinite(tg.camBox.minZ) ? COURT5.z - tg.camBox.minZ : 5.2;
      const lensZ = Math.min(played.z + back, boxZ), half = 0.45 + 0.25 + 0.3;
      if (!(other.z > played.z - 0.2 && other.z < lensZ)) return;                    // (not between the lens and him)
      const dx = other.x - played.x; if (Math.abs(dx) >= half) return;
      const bx = n.bodyX || 1.6, room = (sg) => sg > 0 ? bx - (played.x + half) : (played.x - half) + bx;
      let sg = dx !== 0 ? Math.sign(dx) : (played.x <= 0 ? 1 : -1);
      if (room(sg) < 0.05 && room(-sg) > room(sg)) sg = -sg;                        // (the near side is the court's wall: the other)
      const want = played.x + sg * (half + 0.05), sp = otherIsPho ? (n.phoWalk || 1.2) : (n.zavWalk || 0.6);
      const nx = other.x + Math.sign(want - other.x) * Math.min(Math.abs(want - other.x), sp * dt), cx = Math.max(-bx, Math.min(bx, nx));
      if (Math.hypot(cx - played.x, other.z - played.z) < (n.apart || 1.45) - 1e-6) return;   // (never into the cage's ring)
      other.x = cx;
    }
    /* who faces where: the one played turns to his walk (the engine), and to what he acts on for a moment; the one not
       played faces what comes for his student (his teacher), or what has hidden from him (his head) */
    function fsFaces(wdt, played) {
      const st = FS5.st;
      for (const who of ['pho', 'zavier']) {
        const R = who === 'pho' ? st.pho : st.zav, B = who === 'pho' ? cast.pho : cast.zav; if (!B) continue;
        FS5.faceT[who] = Math.max(0, FS5.faceT[who] - wdt);
        let tgt = FS5.faceT[who] > 0 ? FS5.faceTo[who] : null;
        if (!tgt && who !== played) {
          if (who === 'pho') { let best = null, bd = 1e9; for (const p of st.prai) if (p.st === 'coming' || p.st === 'pressing' || p.st === 'through' || p.st === 'shown') { const d = Math.hypot(p.x - st.zav.x, p.z - st.zav.z); if (d < bd) { bd = d; best = p; } }
            tgt = best || { x: st.zav.x, z: st.zav.z - 2 }; }
          else { let best = null, bd = 1e9; for (const p of st.prai) if (p.st === 'pressing' || p.st === 'through' || p.st === 'coming') { const d = Math.hypot(p.x - st.zav.x, p.z - st.zav.z); if (d < bd) { bd = d; best = p; } }
            tgt = best || { x: st.zav.x, z: st.zav.z - 3 }; }
        }
        /* (his act's take pushes off his front: turned so its push lands on what he acts on, R34) */
        const tw = who === 'zavier' && FS5.zact && fsZavActing() && FS5.faceT.zavier > 0 ? FS5.zact.turn || 0 : 0;
        if (tgt) { const a = fsW(R.x, R.z), b = fsW(tgt.x, tgt.z); kit.tagBody(who, { face: faceTo(a.x, a.z, b.x, b.z) + tw }); }
        else kit.tagBody(who, { face: null });
      }
      /* his head toward a Prai that has hidden (the rules' own look, z.look) */
      const zv = cast.zav; if (zv && zv.ready) { const p = st.zav.look ? st.prai[st.zav.look - 1] : null;
        if (p) { const w = fsW(p.x, p.z); gaze(zv, [w.x, 0.3, w.z], { secs: 0.6, reach: 0.6, down: 0 }); } else if (zv.gaze) gaze(zv, null, { secs: 0.6 }); }
    }
    /* THE COURT'S PICTURE: the two of them (their takes by the ground each covers), the cage where it stands, the trance's
       pools and the gold at his shoulders, the nine, the effects, the souring of the picture when he is reached */
    function fsLookFrame(wdt, played, phoB, zavB) {
      const st = FS5.st, ft = st.t;
      fsBodyTake(cast.pho, 'pho', FS5.cov.pho || 0, wdt);
      fsBodyTake(cast.zav, 'zav', FS5.cov.zav || 0, wdt);                       // (unplayed too: he walks when he steps out of the lens's line)
      fsSteps();
      const zw = cast.zav ? cast.zav.group.position : null, pw = cast.pho ? cast.pho.group.position : null;
      /* the cage: round him, or round his teacher while it is lent; its strength its brightness; cracked when broken or in the surge */
      const c = st.cage, at = c.lent > 0 ? pw : zw;
      /* (lent, it lifts off him and closes round his teacher: it travels there, 0.4 s, and back) */
      if (at) { const C0 = FS5.cageAt || (FS5.cageAt = { x: at.x, z: at.z }), q = 1 - Math.exp(-wdt / 0.12);
        C0.x += (at.x - C0.x) * q; C0.z += (at.z - C0.z) * q;
        /* (R25: its bars TURN ROUND HIM, a turn in 2.2 s, each with its wake: "to make it look more defensive"; broken, they
           drag round at a fifth of that) */
        CAGE5.set({ k: c.broken ? 0.12 : Math.max(0.12, c.str / (FN5.cageMax || 100)), x: C0.x, z: C0.z, t: FS5.wall, crack: c.broken || st.stage === 'surge', spin: c.broken ? 0.55 : 2.85 }); }
      TRANCE5.set(1, FS5.wall); TRANCE5.pools(c.lent > 0 ? null : zw, pw, 1, 1);
      const wind = st.pho.wind > 0 ? 1 - st.pho.wind / (FN5.windSecs || 1.5) : 0;
      TRANCE5.gold(0.35 + 0.65 * wind);                   // (the fight's lens is behind him: the card lies over his back, so a glow, full only as the gold gathers)
      if (FS5.flare > 0) courtLamps(0.15 + 0.85 * FS5.flare);
      /* (R63: the Naga's film ends with it gone home into the stick, so the last stage draws none of it: through R47 it lay
         round the court here, dimmed, "lingering in an awkward position") */
      PRAI5.tick(wdt);
      if (st.stage === 'surge') fsSurgeFrame(wdt); else if (st.stage !== 'brief') fsPraiFrame(wdt);   // (under the brief the nine stand as the film left them)
      fsFxFrame(wdt, ft);
      FSG.visible = true;
      /* the reach lines: him to every one the bag will take (R71: all of them, wherever they stand), while its button shows */
      const H3 = st.who === 'pho' && (st.stage === 'fight' || st.stage === 'last' || st.stage === 'learn') ? FIGHT.hud(st).third : null;
      const nd = st.cur;
      let ri = 0;
      if (H3 && H3.shown && pw) for (const p of st.prai) {
        if (ri >= fsReachAll.length) break;
        if (p.st !== 'tired' && p.st !== 'held' && p.st !== 'laid') continue;
        const R = fsReachAll[ri++], w = fsW(p.x, p.z), dx = w.x - pw.x, dz = w.z - pw.z, L = Math.hypot(dx, dz);
        R.visible = L > 0.3; R.position.set((w.x + pw.x) / 2, 0.019, (w.z + pw.z) / 2); R.rotation.y = Math.atan2(dx, dz); R.scale.set(0.04, 1, L);
      }
      fsReach.material.opacity = 0.5;
      for (; ri < fsReachAll.length; ri++) fsReachAll[ri].visible = false;
      /* reached: the picture's edges sour (the engine's red edge is held off in the mode) */
      let n = 0; for (const p of st.prai) if (p.st === 'through' || p.st === 'beneath' || (p.st === 'shown' && p.at === 2)) n++;
      FS5.reached = n;
      FS5.chillHold = Math.max(0, (FS5.chillHold || 0) - wdt);
      const ck = st.stage === 'lost' ? 0.55 : st.stage === 'surge' ? 0.5 : c.lent > 0 ? 0.32 : Math.min(0.5, n * 0.2);
      const cq = Math.round(ck * 20) / 20;
      if (cq !== FS5.chillK && !(FS5.chillHold > 0)) { FS5.chillK = cq; if (kit && kit.chill) kit.chill(cq, { secs: 0.5, tint: c.lent > 0 && !n ? 'grey' : 'sour' }); }
    }
    /* THE FIGHT'S LOOPS, aimed each frame: the cage, the murmur, each Prai's voice where it is, each bubble's note, the
       shape, M7's stems (the one played leads: the manifest's levels), M10 for the last three */
    const FS_M7 = 1;                                                        // (M7 at the manifest's own gains, each stem's note: the sound helper's measured mix)
    FS5.aiPace = { pho: 0 }; FS5.cov = { pho: 0, zav: 0 };
    function fsSoundFrame(wdt, played) {
      /* (under the brief the mode is not live, but the court is his: the cage's hum and his murmur go on from the film's) */
      const st = FS5.st, c = st.cage, str = c.broken ? 0 : c.str / (FN5.cageMax || 100), live = (FS5.live || FS5.brief) && st.stage !== 'lost';
      const fighting = st.stage === 'learn' || st.stage === 'fight', zw = cast.zav ? cast.zav.group.position : null;
      /* (R75's debug, V4: the cage's hum and his murmur go on through the win to the bag-tied film, which takes them over
         (its murmur "stops in the middle of a breath"): cut at the win, they were silent 2.8 to 6 s, then begun again) */
      fsLoop('cagehum', 'u5cagehum', live ? 0.4 * str : 0, { tau: 0.2 });
      fsLoop('cagethin', 'u5cagethin', live && fighting ? (1 - str) * 0.45 : 0, { tau: 0.2 });
      fsLoop('murmur', 'u5murmur3', live ? (c.lent > 0 ? 0.15 : 0.45) : 0, { tau: 0.3 });
      st.prai.forEach((p, i) => { const s = p.st, V = fsVis[i], w = fsW(p.x, p.z);
        const on = live && (s === 'entering' || s === 'coming' || s === 'pressing' || s === 'through' || s === 'shown' || s === 'rushing' || s === 'bound' || s === 'held');
        fsLoop('n' + p.id, FS_VOICE[p.kind] || 'u5ncome', on ? 0.4 * Math.min(1, (V ? V.a : 1) + 0.2) : 0, { pan: true, x: w.x, z: w.z, tau: 0.2 }); });
      const bound = st.prai.filter(p => p.st === 'bound' || p.st === 'held');
      for (let j = 0; j < 3; j++) { const p = bound[j], w = p ? fsW(p.x, p.z) : null; fsLoop('bub' + j, 'u5bindhold', live && p ? 0.35 : 0, { pan: true, x: w ? w.x : 0, z: w ? w.z : 0, tau: 0.15 }); }
      fsLoop('shape', 'u5shapeloop', live && st.stage === 'surge' ? 0.5 : 0, { tau: 0.3 });
      fsLoop('togcall', 'u5togloop', live && st.stage === 'surge' && FS5.callAt && !(st.together > 0) ? 0.35 : 0, { tau: 0.25 });   // (R68: the call's hum while it waits)
      /* M7: the floor always; the teacher's two up while he is played, the student's while he is; a hold a step down */
      if (fighting && live) fsStemsStart();
      const P = played === 'pho', hold = st.stage === 'fight' && st.hold > 0, m = fighting && live ? FS_M7 : 0;
      const lv = [0.85, hold ? 0.5 : (P ? 1.0 : 0.3), hold ? 0.5 : (P ? 1.0 : 0.3), P ? 0.3 : 1.0, hold ? 0.8 : (P ? 0.2 : 0.8)];
      for (let i = 0; i < 5; i++) { const L = fsLoops.get('stem' + i); if (L) { L.want = m * lv[i]; L.seen = true; } }
      fsLoop('m10', 'u5m10last', live && st.stage === 'last' ? 0.55 : (st.stage === 'won' && FS5.wall - FS5.wonAt < 1.0 ? 0.55 * (1 - (FS5.wall - FS5.wonAt)) : 0), { tau: 0.4 });
      fsLoopsTick();
    }

    /* ---------------------------------------------------------------- WON: the court a moment, then the bag tied */
    function fsWonTick() {
      if (FS5.done) return;
      const busy = FS5.lastLine && FS5.wall - FS5.wonAt < (SECS[FS5.lastLine] || 2.5) + 0.5;
      if (FS5.wall - FS5.wonAt < 2.8 || (busy && FS5.wall - FS5.wonAt < 6)) return;
      FS5.done = true;
      cleanse();                                                // (c_story.js: the mode left, the bag tied, the next afternoon)
    }
    /* the mode left for good, the court as the bag tied film finds it */
    function fightLeave() {
      fsCatchEnd();                                                           // (R122: no slow, no push, every rate 1)
      fsLoopsStop(); fsFxClear(); FSG.visible = false;
      if (kit && kit.tag && kit.tag().on) kit.tag(null, 'restore');
      if (kit && kit.chill) kit.chill(0, { secs: 0.4 });
      if (kit && kit.objective) kit.objective(null, { complete: false });
      if (cast.zav) cast.zav.force = null;
      if (kit && kit.captions) kit.captions(null);
      NAGA5.set(0, 0, 0, 0, 0);
      for (const P of PRAI5.list) { P.group.rotation.x = 0; P.group.rotation.order = 'XYZ'; P.group.scale.setScalar(1); }
      FS5.live = false; FS5.mode = false; FS5.on = false;
    }
    /* A PROBE'S LAB (tools/probes/e4c5look.mjs): one of the fight's moments set out by the fight's own effects and HELD, so
       each is photographed full size from the fight's camera on a phone (the play-through photographs them as they come).
       The brief is taken down and not put back (the rules stand at their brief: nothing steps); each moment is begun as
       its event begins it, run on its own frame in thirtieths of a second to the moment asked for, then held (labHold:
       the effects' clock stands). Only a probe calls it, through stage.snap().story.fight.lab */
    const FS_LAB = {
      open() { if (!FS5.st) return false; FS5.lab = true; if (FS5.brief && kit && kit.abortEvent) kit.abortEvent(); return true; },
      speed(k) { FS5.probeK = Math.max(1, Math.min(20, Math.round(+k || 1))); return FS5.probeK; },
      /* his body held in one of his takes at one moment (the chapter's own pose: every law of his, his feet's curve), laid
         on every frame until it is let go (null), so a probe photographs and measures it whatever else runs */
      pose(name, t) { FS5.labPose = name && cast.pho && cast.pho.acts[name] ? { name, t: +t || 0 } : null; return !!FS5.labPose || !name; },
      /* (his student held the same way, in one of his takes at one moment, his own act let go: R34's casts photographed at
         their tops; null lets him go) */
      zpose(name, t, keep) { if (keep && name && FS5.zact) FS5.zact.until = Infinity; else FS5.zact = null;   // (keep: an act begun stays turned as it plays)
        FS5.labZPose = name && cast.zav && cast.zav.acts[name] ? { name, t: +t || 0 } : null; return !!FS5.labZPose || !name; },
      ground() { const P = cast.pho; return P && P.groundRep ? JSON.parse(JSON.stringify(P.groundRep)) : null; },
      groundOn() { FS5.groundOn = true; fsGroundActs(cast.pho); return this.ground(); },
      /* (a probe's walk measured from a clear start: one of the two set down at a place of the court in the rules' own frame,
         the rules and the engine both, standing still; and the switch shown, as the lesson shows it once it needs it) */
      place(who, x, z) { const st = FS5.st; if (!st) return false; const R = who === 'pho' ? st.pho : st.zav, k = who === 'pho' ? 'pho' : 'zav';
        R.x = +x; R.z = +z; FS5.last[k] = { x: R.x, z: R.z }; const w = fsW(R.x, R.z); return kit.tagPlace(who === 'pho' ? 'pho' : 'zavier', w.x, w.z); },
      swapOn() { const st = FS5.st; if (!st) return false; st.seen.swap = true; return true; },
      /* (a probe's: the brief's START as its own button gives it, the lesson begun: the rules then step, and the nine are drawn) */
      start() { const st = FS5.st; if (!st) return null; if (st.stage === 'brief') fightStart5(); return FS5.st ? FS5.st.stage : null; },
      /* (R43, a probe's: a Prai set in a state at a place of the court, the rules then driving it (coming: it walks to him;
         bound: it struggles in its bubble; fleeing: it staggers back to the house); and a fire's landing on one drawn and
         sounded as the game does it, its flinch and its cry) */
      prai(id, stt, x, z) { const st = FS5.st, p = st && st.prai[id - 1]; if (!p) return false;
        p.labWas = p.labWas || p.st; p.st = stt; p.t = 0; p.hold = ''; p.stop = 0; p.sv = 0; p.at = 0; if (x != null) { p.x = +x; p.z = +z; }
        if (stt === 'bound' || stt === 'held') { p.bub = FN5.bubbleSecs || 10; p.bt = 0; }
        if (stt === 'fleeing') { p.fx = p.x; p.fz = st.n.throwZ; }
        return true; },
      hit(id, result) { const st = FS5.st, p = st && st.prai[id - 1]; if (!p) return false;
        fsEvents([result === 'bind' ? { e: 'bind', id } : { e: 'land', result, id, x: p.x, z: p.z }]); return true; },
      praiRead() { const st = FS5.st; if (!st) return null; return st.prai.map((p, i) => { const P = PRAI5.list[i], V = fsVis[i];
        return { id: p.id, st: p.st, x: +p.x.toFixed(2), z: +p.z.toFixed(2), cur: P ? P.cur : null, ts: P && P.acts && P.acts[P.cur] ? +P.acts[P.cur].timeScale.toFixed(2) : null,
                 spd: V ? +V.spd.toFixed(2) : null, vis: P ? P.group.visible : false, pace: P && P.praiPace ? P.praiPace : null, flame: !!(P && P.tr && P.tr.flames && P.tr.flames.length && P.tr.flames[0].visible) }; }); },
      /* (a probe's: the rules set in the fight's last stage as the Naga's film leaves them: five gathered, three laid where the
         Naga lays them; the two where they stand) */
      /* (a probe's: the rules as the Naga's film finds them after a real fight, five gathered and the last three drawn into
         the tall shape over his student as the rules' surge leaves them, the film told which three as the stage tells it;
         the films probe's SURGE=1 sets it before the film, which a bookmark of the fight's start does not: R75's debug) */
      toSurge() { const st = FS5.st; if (!st) return false; let i = 0; const three = [];
        for (const p of st.prai) { if (p.id === 1 || i++ < 5) { p.st = 'gathered'; const B = PRAI5.list[st.prai.indexOf(p)]; if (B && B.group) B.group.visible = false; continue; }
          p.st = 'shape'; p.hold = ''; p.bub = 0; p.show = 0; p.stop = 0; p.at = 0; p.gath = 0; p.x = st.zav.x; p.z = st.zav.z - 0.2; three.push(st.prai.indexOf(p)); }
        st.left = 3; st.stage = 'surge'; st.stageT = 0;
        if (typeof FILMS5 === 'object' && FILMS5.together) { FILMS5.together.three = three; FILMS5.together.spots = st.three || null; }
        return three; },
      toLast() { const st = FS5.st; if (!st) return false; const n = st.n; let i = 0;
        for (const p of st.prai) { if (p.id === 1) continue; if (i < 5) p.st = 'gathered'; else { const at = n.laidAt[i - 5]; p.x = at[0]; p.z = at[1]; p.st = 'laid'; } i++; }
        st.left = 3; st.stage = 'last'; st.stageT = 0; return true; },
      /* (R153, a probe's: the fight brought to the edge of its surge the rules' own way: in the fight stage with six in the bag
         and three left, so the next step draws the last three together (the rules' surge) and the chapter takes its bookmark
         there (fsStage, fightMark5), as a fight played to that point does) */
      toEdge() { const st = FS5.st; if (!st) return false; if (st.stage === 'brief') fightStart5(); if (st.stage !== 'learn' && st.stage !== 'fight') return false;
        st.stage = 'fight'; st.stageT = 0; st.prai.forEach((p, i) => { if (i < 6) { p.st = 'gathered'; const B = PRAI5.list[i]; if (B && B.group) B.group.visible = false; } });
        st.left = 3; return true; },
      /* (his closed hand on the stick: the grip's solve, each joint's turn in degrees, and how far it is closed) */
      grip() { return typeof PHOGRIP5 === 'object' ? { report: PHOGRIP5.report(), k: PHOGRIP5.k() } : null; },
      gripOn() { return typeof PHOGRIP5 === 'object' ? PHOGRIP5.on() : false; },
      gripTune(o) { return typeof PHOGRIP5 === 'object' ? PHOGRIP5.tune(o) : null; },
      gripMove() { return typeof PHOGRIP5 === 'object' ? PHOGRIP5.move() : null; },
      gripDiag() { return typeof PHOGRIP5 === 'object' && PHOGRIP5.diag ? PHOGRIP5.diag() : null; },
      gripSwing(on) { return typeof PHOGRIP5 === 'object' && PHOGRIP5.swing ? PHOGRIP5.swing(on) : null; },
      gait() { const out = {}; for (const [who, P] of [['pho', cast.pho], ['zav', cast.zav]]) { if (!P || !P.ready) continue; const T = fsTake[who];
        out[who] = { gait: T.gait, walking: T.walking, pace: +(T.pace || 0).toFixed(3), cur: P.cur, own: P.pace ? Object.fromEntries(Object.entries(P.pace).map(([k, v]) => [k, +v.toFixed(3)])) : null,
          w: Object.fromEntries(Object.keys(P.acts).filter(k => (P.w[k] || 0) > 0.005).map(k => [k, +P.w[k].toFixed(2)])),
          ts: Object.fromEntries(['Walking', 'Running'].filter(k => P.acts[k]).map(k => [k, +P.acts[k].timeScale.toFixed(3)])) }; }
        return out; },
      clear() { const st = FS5.st; FS5.labHold = false; fsFxClear(); if (!st) return;
        st.pho.wind = 0; st.pho.ring = null; for (const p of st.prai) if (p.labWas) { p.st = p.labWas; p.labWas = null; } },
      moment(name, secs = 0.3) {
        const st = FS5.st; if (!st) return false; this.clear();
        const L = st.prai[0];
        /* (a Prai still waiting has no place on the court yet (its rules stand it at the court's middle, where Master Zavier
           is): the lab's own is set two metres before him, toward the doorway, and shown coming, so what is drawn on it is
           drawn where it stands: e4c5bindat.mjs found the bind's bubble on his own body) */
        if (L.st === 'waiting') { L.x = Math.max(-2.2, Math.min(2.2, st.zav.x + 0.5)); L.z = Math.max(-2.5, st.zav.z - 2.0); L.st = 'coming'; L.labWas = 'waiting'; }
        const w = fsW(L.x, L.z);
        if (name === 'labBall') fsBallStart({ x: L.x, z: L.z, id: L.id }, 0);
        else if (name === 'labLand') fsEvents([{ e: 'land', result: 'chased', id: L.id, x: L.x, z: L.z }]);
        else if (name === 'labTired') { L.labWas = L.labWas || L.st; L.st = 'bound'; L.bub = FN5.bubbleSecs || 10; fsFxFrame(1 / 30, st.t || 0);   // (its bubble first, then the fire on it)
          fsEvents([{ e: 'land', result: 'tired', id: L.id, x: L.x, z: L.z }]); }
        else if (name === 'labBind') { L.labWas = L.labWas || L.st; L.st = 'bound'; L.bub = FN5.bubbleSecs || 10; fsEvents([{ e: 'bind', id: L.id }]); }
        else if (name === 'labGather') st.pho.wind = (FN5.windSecs || 1.5) * 0.35;
        else if (name === 'labWheel') { st.pho.ring = { x: st.pho.x, z: st.pho.z, r: 2.4 }; fsEvents([{ e: 'wave' }]); }
        else if (name === 'labStreak') fsStreak(L, false);
        else if (name === 'labSmell') fsEvents([{ e: 'smell' }]);                      // (R34: his SMELL as the game plays it: his act, the breath)
        else if (name === 'labLend') fsEvents([{ e: 'lend' }]);                        // (R34: his LEND as the game plays it: his act, the beam)
        else if (name === 'labTogether') fsEvents([{ e: 'together' }]);                // (R94 E3: TOGETHER's burst as the game plays it)
        else return false;
        void w;
        /* (R94: a lab moment shows the effect `secs` into it: a hit's freeze is play's feel, and the lab's own loop never moves
           the fight's wall clock, so it would hold the moment at its first frame) */
        FS5.stopUntil = 0;
        for (let t = 0; t < secs; t += 1 / 30) fsFxFrame(1 / 30, (st.t || 0) + t);
        FS5.labHold = true; return true;
      }
    };
    /* what a probe and the walk test read (stage.snap().story.fight) */
    function fightSnap() {
      const st = FS5.st, left = { fxOn: FSG.visible, fx: FSG.children.reduce((n, o) => n + (o.visible && !FX_PERM.has(o) ? 1 : 0), 0), loops: fsLoops.size, stems: FS5.stemsOn,
                                  praiShown: PRAI5.list.reduce((n, P) => n + (P.group.visible ? 1 : 0), 0) };
      if (!st) return Object.assign({ on: FS5.on, lab: FS_LAB }, left);
      const H = FIGHT.hud(st);
      return { on: FS5.on, mode: FS5.mode, brief: FS5.brief, stage: st.stage, who: st.who, left: st.left, losses: st.losses, sanity: +st.sanity.toFixed(2),
               t: +st.t.toFixed(2), need: st.cur ? { id: st.cur.id, act: st.cur.act, target: st.cur.target, ready: st.cur.ready, move: st.cur.move } : null,
               hud: { main: H.main, second: H.second, third: H.third, swap: H.swap, together: H.together, objective: H.objective, cage: H.cage },
               pho: { x: +st.pho.x.toFixed(3), z: +st.pho.z.toFixed(3) }, zav: { x: +st.zav.x.toFixed(3), z: +st.zav.z.toFixed(3) },
               prai: st.prai.map(p => ({ id: p.id, kind: p.kind, st: p.st, x: +p.x.toFixed(2), z: +p.z.toFixed(2) })), pick: FS5.pick,
               stats: Object.assign({}, st.stats), lines: FS5.heard.slice(-12), act: FS5.act ? FS5.act.kind : null, phoTake: cast.pho ? cast.pho.cur : null, lab: FS_LAB, ...left };
    }
    function fightReset() {
      FS5.run++;
      if (FS5.brief && kit && kit.abortEvent) kit.abortEvent();           // (the brief's own answer then finds a new run, and does nothing)
      if (FS5.on) fightLeave();
      fsLoopsStop(); fsFxClear(); FSG.visible = false;
      Object.assign(FS5, { on: false, st: null, mode: false, brief: false, live: false, lastT: 0, q: null, pick: null, wall: 0, wonAt: -1, done: false,
        hudSig: '', obj: null, objKey: '', objStep: 0, objTxt: null, objAt: 0, film: false, losses: 0, rand: null, flare: 0, flared: false, drainSnd: 0, reached: 0, chillK: -1, chillHold: 0,
        swNeed: false, stemsOn: false, lastLine: '', card: null, cardAt: 0, lostAt: 0, retrying: false, cageAt: null, m8: null, act: null, actN: 0, waits: {}, lab: false, labHold: false, labPose: null, labZPose: null, probeK: FS5.probeK || 1, groundOn: !!FS5.groundOn,
        pulled: false });
      FS5.heard.length = 0; FS5.last.pho = null; FS5.last.zav = null; FS5.faceT.pho = FS5.faceT.zavier = 0; FS5.aiPace.pho = 0; FS5.cov.pho = FS5.cov.zav = 0;
      /* (R75's debug, the saves lens: the reset put the fight's clock back to nought but kept stamps read against it: the last
         struggle cry's (every bound one's cry silent until the new clock passed the old fight's last), the end of the last
         line (the Naga's film waiting for it, minutes after a replay), his act's span (rooted until it passed), the shake,
         the Naga's wait, the bag's run, the call's rise, the bag's snap. Each back to what a fresh build has) */
      FS5.strugAt = -9; FS5.lineEnd = 0; FS5.zact = null; FS5.shake = null; FS5.nagaAt = null; FS5.cutLive = false; FS5.bagRun = 0; FS5.callAt = 0; FS5.snapAt = null;
      FS5.nagaDim = false; FS5.windT = 0; FS5.hitQ = [];
      FS5.slowEnd = null; FS5.pushed = false; FS5.countN = 0;                  // (R122: a catch's slow, push and count)
      fsTake.pho.stepU = fsTake.zav.stepU = null;
      for (const k in fsDealN) delete fsDealN[k];
      fsPraiReset(false);
    }
    /* the engine tells the part each press (one a frame): queued for the frame's step */
    function fsOnAct(r) {
      if (!FS5.st || !r) return;
      if (r.act === 'target') { FS5.pick = r.id; return; }
      if (r.act === 'switch') { FS5.q = { act: 'SWITCH', to: r.to }; return; }
      if (r.phase !== 'down') return;
      FS5.q = { slot: FS5.st.stage === 'surge' ? 'together' : FS_SLOT[r.act] };
    }
    /* THE FIGHT SET OUT, and the mode opened behind the brief: the court as the preparation's turn leaves it (the two of
       them at the fight's places, his cage, the trance, the nine at the far end facing him, the household behind the thread),
       whichever way he came (the film, or a Continue landing at the brief) */
    /* (R75's debug, B1: Master Zavier's run was played at his teacher's pace, 2.31 m a second (the fight's constant for a
       body whose file is not read for it), where his own take covers 4.19: played for 2.6 m a second, his legs went at
       4.7 and his planted feet slid back two metres a second in every fight. His run is read from his own file, once, as
       the chapter's people's walks are read (the planted foot's way back over thirty-two moments of the take) */
    const _fsRunV = new THREE.Vector3();
    function fsRunPace(P) {
      if (!P || !P.ready || !P.acts || !P.acts.Running || (P.pace && P.pace.Running)) return;
      const LF = boneOf(P, 'LeftFoot'), RF = boneOf(P, 'RightFoot'); if (!LF || !RF) return;
      const A = P.acts.Running, d = A.getClip().duration, N = 32, F = [[], []], keep = {};
      for (const k in P.acts) keep[k] = [P.acts[k].time, P.acts[k].getEffectiveWeight()];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === 'Running' ? 1 : 0);
      for (let i = 0; i <= N; i++) { A.time = Math.min(d - 1e-4, d * i / N); P.mixer.update(0); P.group.updateWorldMatrix(true, true);
        [LF, RF].forEach((b, j) => { b.getWorldPosition(_fsRunV); P.group.worldToLocal(_fsRunV); F[j].push([_fsRunV.y, _fsRunV.z]); }); }
      let lo = Infinity; for (const f of F) for (const q of f) lo = Math.min(lo, q[0]);
      let back = 0, n = 0; for (const f of F) for (let i = 0; i < N; i++) if (f[i][0] < lo + 0.035 && f[i + 1][0] < lo + 0.035) { back += f[i][1] - f[i + 1][1]; n++; }
      for (const k in P.acts) { P.acts[k].time = keep[k][0]; P.acts[k].setEffectiveWeight(keep[k][1]); }
      P.mixer.update(0);
      if (n > 2 && back > 0) (P.pace = P.pace || {}).Running = back / (n * d / N);
    }
    function fightOpen() {
      const F = fightStart(), W5 = fsWords();
      whenReady(cast.zav, fsRunPace);
      fightReset(); FS5.on = true; FS5.st = FIGHT.create({ sanity: kit && kit.stat ? kit.stat('sanity') : 100, num: { props: fsProps() } }); FS5.rand = rng(0x2858); FS5.srand = rng(0x2859);
      if (warmSounds) warmSounds(FS_WARM.concat(FIGHT.LINES));
      /* the court */
      if (kit && kit.daylight && PRESETS.TRANCE) kit.daylight(PRESETS.TRANCE, 0);
      THREAD5.set(true, [DOOR_FRONT.x0 + 0.05, 0.52, HOUSE.face - 0.12], [STATION.fight.jun.x - 0.18, 0.86, STATION.fight.jun.z - 0.25]);
      setDown('bagOpen', RITE.bag, 0.3); setDown('threadReel', RITE.reel);
      if (things.staffCloth && typeof PR5AT !== 'undefined') { things.staffCloth.visible = true; things.staffCloth.position.set(PR5AT.tonU[0] + 0.32, 0.01, PR5AT.tonU[1] + 0.18); things.staffCloth.rotation.set(0, 0.6, 0); }
      for (const n of ['ton', 'jun', 'koh']) { const P = cast[n], s0 = STATION.fight[n]; if (!P || !s0) continue; P.hidden = false; put(P, s0.x, s0.z, s0.ry); if (P.ready) P.group.visible = true; rest(P, 0); }
      /* the two of them */
      const pho = cast.pho, zav = cast.zav;
      if (pho) { pho.hidden = false; put(pho, F.pho.x, F.pho.z, COURT5.heading + Math.PI); if (pho.ready) pho.group.visible = true; }
      if (zav) { zav.hidden = false; put(zav, F.zav.x, F.zav.z, COURT5.heading + Math.PI); if (zav.ready) zav.group.visible = true; zav.force = 1; }
      fsStand(pho, 'pho'); fsStand(zav, 'zav');
      if (typeof STICK5 === 'object') STICK5.to('pho');
      CAGE5.set({ k: 1, x: F.zav.x, z: F.zav.z, t: 0 }); TRANCE5.set(1, 0); TRANCE5.pools(F.zav, F.pho, 1, 1); TRANCE5.gold(1);
      fsNineStand(); fsPraiReset(true);
      /* the mode, behind and above Grandmaster Pho; the first person put where a Continue lands (the held save's place) */
      yaw.position.set(STATION.fight.at.x, EYE, STATION.fight.at.z); yaw.rotation.y = STATION.fight.at.ry; pitch.rotation.x = -0.04;
      FS5.pulled = false;   // (R46: the mode opens on the declaration's boom: the end's pull is asked again from the surge)
      const ok = !!(kit && kit.tag && pho && zav && kit.tag({
        bodies: [
          /* (R49: each a tile of the party list: its portrait (the game's own render of him, masters/v28.0/props/portraits.py),
             the small line over its name, and its colour: his gold, his student's violet, the cage's own) */
          { id: 'pho', obj: pho.group, name: W5.btnPho, title: W5.btnPhoTitle, color: '#FFC860', pic: have('p5portpho') ? 'p5portpho' : null,
            speed: FN5.phoWalk || 1.2, radius: 0.45, wall: footOf(pho).a - NAV5.grow, acts: [
            { id: 'flame', slot: 'main', label: W5.btnFire, icon: FS_ICON.flame, key: 'Space' },
            { id: 'shock', slot: 'second', label: W5.btnShockwave, icon: FS_ICON.shock, key: 'KeyQ' },
            { id: 'bag', slot: 'third', label: W5.btnBag, icon: FS_ICON.bag, key: 'KeyE' }] },
          { id: 'zavier', obj: zav.group, name: W5.btnZavier, title: W5.btnZavierTitle, color: '#9B6BFF', pic: have('p5portzav') ? 'p5portzav' : null,
            speed: FN5.zavWalk || 0.6, radius: (FN5.apart || 1.45) - 0.45, wall: footOf(zav).a - NAV5.grow, acts: [
            { id: 'bind', slot: 'main', label: W5.btnBind, icon: FS_ICON.bind, key: 'Space' },
            { id: 'lend', slot: 'third', label: W5.btnLend, icon: FS_ICON.lend, key: 'KeyE' }] }
        ],
        played: 'pho', targets: fsMarks, onAct: fsOnAct }));
      FS5.mode = ok; FS5.fallback = !ok;
      /* (the run is held with him in first person, where a Continue lands; the mode's opening puts the lens on the boom
         behind his teacher at once (tagOpen's own rig), so the brief stands over the picture START keeps. A second boom
         laid on here doubled it: the lens 3 m behind the court's gate, measured, and taken back out) */
      if (ok) { FS5.lastT = kit.tagState().t; fsHud(); kit.tagCount(9, 9); }
      return ok;
    }
    /* THE BRIEF (v8.7, v18.2: instructions first, the mode's own picture under its title, START): nothing moves until START */
    function fightBrief() {
      const W5 = fsWords(), run = FS5.run;
      FS5.brief = true;
      if (kit && kit.objective) kit.objective(null, { complete: false });
      /* (R66/R67: his two sentences, then a blank line and the controls of this device, one to a line: the brief keeps its
         line breaks, shell.html's #event.brief #evPrompt) */
      const brief = [[W5.fightBrief1, W5.fightBrief2].filter(Boolean).join(' '), TOUCHY ? W5.fightInTouch : W5.fightInKey].filter(Boolean).join('\n\n');
      kit.event({ kind: 'guard', label: W5.fightTitle, demo: 'tag', brief }).then((r) => {
        if (run !== FS5.run || !FS5.st) return;
        FS5.brief = false;
        if (!r || r.aborted) { if (FS5.lab) return; if (FS5.st.stage === 'brief' && getState() === 'play') fightBrief(); return; }
        fightStart5();
      });
    }
    /* R153 (25 Nov 2026, Chad: "If i refresh the browser right after the naga cutscene has completed and proceeded to the bag
       the remaining prais, and i press 'continue' game from the title screen, i want it to continue from the part where the
       'together' button shows up on the screen."): A CONTINUE AT THE SURGE. The save says the surge was reached ('fight:tg',
       c_story.js fightMark5); the court is set out as for the brief (fightOpen), and the fight is taken up there with no brief
       (he read it, and fought the fight, before he ever reached this): the rules at the surge (c_fightrules.js resume), the
       six in the bag gone from the court at once (sunk, unseen, as a catch leaves them), the surge's own sound, music and lines,
       and the TOGETHER button as it showed. Answers whether it was taken up (the brief is offered if not) */
    function fightResume5() {
      const st = FS5.st; if (!st || st.stage !== 'brief') return false;
      FS5.brief = false;
      fsStep({ act: 'RESUME' }, 0);
      if (st.stage !== 'surge') return false;
      st.prai.forEach((p, i) => { if (p.st !== 'gathered') return; const V = fsVis[i], P = PRAI5.list[i];
        if (V) { V.y = FS_SUNK; V.a = 0; } if (P) { PRAI5.alpha(P, 0); if (P.group) P.group.visible = false; } });
      fsHud();
      return true;
    }
    /* START: the lesson's Prai rises in the middle of the court; the other eight sink back into the paving to wait their turn */
    function fightStart5() {
      const st = FS5.st; if (!st || st.stage !== 'brief') return;
      fsFx('u5start', 0.8, null);
      fsStep({ act: 'START' }, 0);
      for (let i = 1; i < 9; i++) { const V = fsVis[i]; V.y = 0; V.a = 1; }        // (they sink from where they stood)
      if (kit && kit.tagHold) kit.tagHold();                                     // (a loss begins again from here: his sanity as he opened the fight)
      fsHud();
    }

    /* ---------------------------------------------------------------- THE NAGA STICK IN HIS CLOSED HAND (R25, Chad: "the way
       the naga stick is attached to pho is very unnatural and wrongly attached, improve it so it looks like he is actually
       holding it"; R26, his pick: "Finger bones (Recommended)"). His file has no finger bones; this chapter's copy of it
       (p5pho, tools/fingergraft.mjs: fifteen of the library's, and their ends, grafted onto his right hand from its own
       geometry, masters/v28.0/pho5) has, and at rest draws exactly as his. Here his hand is CLOSED ROUND THE SHAFT:
       THE SHAFT, from the stick's file (w5nagastaff, read across its length, every 4 cm): 1.40 m; from 0.96 to 1.12 m up
         its middle stands 8.2 cm along its own x and its radius is 3.2 to 3.9 cm (3.6 taken; below 0.92 the Naga's coils
         are 5 to 8 cm, above 1.12 its head flares): his hand closes round the middle of that straight neck, as a staff is
         held, his little finger at its foot and his first finger under the head;
       ACROSS HIS PALM, in his hand's own frame (armsOf: the fingers' line, the palm's facing; across toward his thumb): its
         middle 2.5 cm short of his middle finger's knuckle along his hand, so the fingers close round its far side from
         the knuckles (the shaft deeper in the palm: 1.8 cm left the fingers hooked on its near side, drawn down the shaft
         with no browser by tools/probes/gripsolve.mjs and gripdraw.py), pressed into his palm 1.6 cm off the bone's line
         (his palm's skin there 1.1 to 1.7 cm: the thick pads at its heel no more than a grip's press into the shaft),
         straight across it (sloped toward the fingers, as a power grip's oblique line, it turned his wrist toward his
         thumb by as much again: 18 degrees took it past a real wrist's 25), the Naga's head up past his thumb;
       EACH FINGER CLOSED ROUND IT, solved from its own three bones' lengths in its own plane (MCP, PIP and DIP turning
         about the axis square to the finger and to the palm's facing): its first bone turned until its middle joint meets a
         circle round the shaft's line at the shaft's radius and the finger's (0.8 cm, pressed), then the middle and end
         bones laid as chords round that circle (a hand of his size closes about a third of the way round a shaft this
         thick: the fingertips on its far side, not under it); THE THUMB the other way round it, from the heel of the hand,
         its metacarpal turned at its base until its knuckle meets the thumb's circle (its radius 1.2 cm, a thumb's) above
         the shaft on his wrist's side, the root its metacarpal turns least to reach (its other, beneath, swung the thumb
         round under the shaft), its two bones as chords round it toward the fingertips; each joint held inside a hand's
         own range (MCP 90, PIP 110, DIP 85 degrees; the thumb's 60, 60, 80), measured after (tools/probes/jointscan.mjs);
       LAID at the very start of each drawing of the world, after every take, film and lay of his (a first child of the
         world whose matrix update runs before his: his bones' matrices are made from it), and taken off before his mixer
         runs again (armsBack, as every laid pose: v11.5); eased over 0.3 s as the stick comes into his hand or leaves it.
       The stick is laid in this hand at that place (STICK5.inHand asks PHOGRIP5 for it), and goes where the hand goes */
    const PHOGRIP5 = (() => {
      const STAFF_ON = true;
      /* (held OFF until photographed and measured: the stick stands as it did, and his hand is his file's; a probe turns it
         on through the fight's lab, gripOn) */
      let GRIP_ON = true;
      const STICK_C = [0.082, -0.003];
      /* (R33, 23 Nov: the fingers' own radius 5 mm and no gap, the thumb's 2.2 cm, the palm 3 cm off his hand's line: e4c5grip
         measured his skin against the shaft at rest, none of it inside (the palm was 1.2 cm in it, the thumb 1.0), the palm
         0.1 cm clear and every finger's nearest point within 3 mm of the wood; the shaft through his wrist (R28) gone) */
      let STICK_R = 0.036, FING_R = 0.005, GAP = 0;
      /* (the shaft is carved, not turned: round its middle line its ridges stand 3.7 to 4.0 cm out and its grooves 3.2 to 3.6,
         read from its file every centimetre (masters/v28.0/m8 shaftr), the ninetieth of each centimetre's points here, from 0.96
         to 1.13 m up it. BYH: each finger closed round the ridges where it crosses, its own radius, not one for all; FGAP: a
         gap of each finger's own, metres, where its skin is thicker or thinner than FING_R) */
      const SHAFT_P90 = [3.96, 3.91, 3.78, 3.77, 3.77, 3.72, 3.73, 3.65, 3.71, 3.73, 3.80, 3.84, 3.88, 3.95, 3.95, 3.87, 3.95, 3.76];
      let BYH = false, FGAP = {};
      const shaftR = (y) => { const f = Math.max(0, Math.min(SHAFT_P90.length - 1, (y - 0.96) * 100)), i = Math.min(SHAFT_P90.length - 2, Math.floor(f));
        return (SHAFT_P90[i] + (SHAFT_P90[i + 1] - SHAFT_P90[i]) * (f - i)) / 100; };
      /* (R35, 23 Nov, measured by e4c5gripfit with the solve's own joints beside the drawn (lab.gripDiag): with the shaft 2.5 cm
         back from his knuckles and 3 cm under his hand's line, his knuckles stood 2.4 to 3.0 cm off the wood and a finger
         bent as a hand bends could touch it only with its tip, the rest of it curled in the air 1.5 to 2 cm off (the pictures'
         floating fist); under his knuckles (BACK 0) and 1.8 cm under his hand's line his fingers lie on it (their skin 0.1 to
         0.2 cm in its carving) and his palm meets it. And the shaft runs ACROSS his palm on the slant a staff takes in a
         closed hand, from the heel of his hand under his little finger up between his thumb and his first finger (TILT -22:
         his fingers' line 22 degrees down from square to it), so his forearm, which comes down to his fist, meets a straight
         wrist: square to it, his wrist stood 20 to 27 degrees toward his thumb at rest and 25 to 35 as he talked (a real
         wrist's range 25), on the slant 0 to 2; his thumb's skin 2.1 to 2.3 cm inside the shaft square to it, 0.3 on it) */
      let TILT = -22 * Math.PI / 180, STICK_Y = 1.07, THUMB_R = 0.022, BACK = 0, PALM = 0.018;     // (a probe may try others: tune)
      const LIM = { f: [90, 110, 85], t: [60, 60, 80] }, D2R = Math.PI / 180;
      const NAMES = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];
      let G = null, failed = false, k = 0, lastNow = 0, wroteQ = null;
      const V = () => new THREE.Vector3();
      /* the solve, once, from his rest: everything in his right hand's own frame (its bone's local space; `s` metres a unit) */
      function solve(P) {
        if (G || failed) return G;
        const As = armsOf(P), a = As && As.R; if (!a || !a.fingers) { failed = true; return null; }
        const hand = a.hand, chains = {};
        for (const nm of NAMES) { const L = [1, 2, 3, 4].map(i => boneOf(P, 'RightHand' + nm + i)); if (L.some(b => !b)) { failed = true; console.warn('PHOGRIP5: no ' + nm + ' bones on ' + P.key); return null; } chains[nm] = L; }
        hand.updateWorldMatrix(true, true);
        const s = new THREE.Vector3().setFromMatrixColumn(hand.matrixWorld, 0).length() / Math.max(1e-9, new THREE.Vector3().setFromMatrixColumn(P.group.matrixWorld, 0).length());
        const M = (m) => m / s;                                                        // (metres to the hand's units)
        const fL = a.fL.clone(), nL = a.nL.clone();                                    // (the fingers' line; the palm's facing)
        const J = {}; for (const nm of NAMES) { const L = chains[nm], p = [V()]; for (let i = 0; i < 4; i++) p.push(p[i].clone().add(L[i].position)); p.shift(); J[nm] = p; }   // (each joint's place in the hand's frame)
        const acL = J.Index[0].clone().sub(J.Pinky[0]); acL.addScaledVector(fL, -acL.dot(fL)).normalize();   // (across, toward the thumb)
        const up = nL.clone().negate();                                                // (the back of his hand)
        const A = acL.clone().multiplyScalar(Math.cos(TILT)).addScaledVector(fL, Math.sin(TILT)).normalize();   // (the shaft's line, its upper end toward his thumb)
        const C = fL.clone().multiplyScalar(J.Middle[0].dot(fL) - M(BACK)).addScaledVector(nL, M(PALM + STICK_R));   // (the shaft's middle under his palm)
        const out = { s, chains, q: {}, report: {} };
        const arc = (l, r) => 2 * Math.asin(Math.min(1, l / (2 * r)));
        /* one finger: its plane, the shaft's circle in it, its joints as chords round it */
        const finger = (nm) => {
          const P0 = J[nm][0], seg = [0, 1, 2].map(i => J[nm][i + 1].clone().sub(J[nm][i])), l = seg.map(v => v.length());
          const d = seg[0].clone().normalize(), w = d.clone().cross(nL).normalize();     // (square to the finger and to the palm's facing)
          const cs = C.clone().addScaledVector(A, P0.clone().sub(C).dot(w) / A.dot(w)); // (the shaft's line where it crosses this finger's plane)
          const x3 = d.clone().addScaledVector(w, -d.dot(w)).normalize(), y3 = w.clone().cross(x3).normalize();
          if (y3.dot(up) < 0) y3.negate();                                             // (y the back of the hand, -y the palm)
          const yAt = STICK_Y + cs.clone().sub(C).dot(A) * s;                         // (how far up the stick this finger crosses it)
          const to2 = (p) => [p.clone().sub(P0).dot(x3), p.clone().sub(P0).dot(y3)], c = to2(cs), rho = M((BYH ? shaftR(yAt) : STICK_R) + FING_R + (FGAP[nm] != null ? FGAP[nm] : GAP));
          out.report['y' + nm] = +yAt.toFixed(3);
          /* the first bone: turned toward the palm until its far joint meets the circle (the first meeting) */
          let phi = 0; const hit = (ph) => Math.hypot(l[0] * Math.cos(ph) - c[0], -l[0] * Math.sin(ph) - c[1]) - rho;
          for (let t = 0; t <= 100; t++) { const ph = t * D2R; if (hit(ph) <= 0) { phi = ph; break; } phi = ph; }
          for (let it = 0; it < 30; it++) { const a0 = phi - D2R, a1 = phi; const m2 = (a0 + a1) / 2; if (hit(m2) <= 0) phi = m2; else break; }
          const p1 = [l[0] * Math.cos(phi), -l[0] * Math.sin(phi)];
          let al = Math.atan2(p1[1] - c[1], p1[0] - c[0]);                           // (round the shaft from there, the way the fingers close)
          const pts = [[0, 0], p1];
          for (const li of [l[1], l[2]]) { al -= arc(li, rho); pts.push([c[0] + rho * Math.cos(al), c[1] + rho * Math.sin(al)]); }
          return { P0, x3, y3, w, l, pts, c, rho, rest: seg.map(v => v.clone().normalize()), lim: LIM.f };
        };
        /* the thumb: the other way round the shaft, in the plane square to it through his thumb's knuckle */
        const thumb = () => {
          const P0 = J.Thumb[0], seg = [0, 1, 2].map(i => J.Thumb[i + 1].clone().sub(J.Thumb[i])), l = seg.map(v => v.length());
          const st = J.Thumb[1].clone().sub(C).dot(A), cs = C.clone().addScaledVector(A, st);
          const x3 = fL.clone().addScaledVector(A, -fL.dot(A)).normalize(), y3 = A.clone().cross(x3).normalize(); if (y3.dot(up) < 0) y3.negate();
          const yT = STICK_Y + st * s; out.report.yThumb = +yT.toFixed(3);
          const rho = M((BYH ? shaftR(yT) : STICK_R) + THUMB_R + (FGAP.Thumb != null ? FGAP.Thumb : GAP)), Q = (b) => cs.clone().addScaledVector(x3, rho * Math.cos(b)).addScaledVector(y3, rho * Math.sin(b));
          /* its knuckle on the circle above the shaft, nearer the wrist, the metacarpal's own length from its base */
          let best = null; const es = []; for (let t = 60; t <= 200; t += 0.5) { const b = t * D2R, e = Math.abs(Q(b).distanceTo(P0) - l[0]); es.push([t, e]); if (!best || e < best.e) best = { b, e }; }
          /* (where the circle meets the metacarpal's reach: each place it comes nearest, said in the report, the one taken first) */
          const roots = es.filter((q, i) => i > 0 && i < es.length - 1 && q[1] <= es[i - 1][1] && q[1] <= es[i + 1][1]).map(q => [q[0], +(q[1] * s * 100).toFixed(2)]);
          /* (the circle meets that reach twice, above the shaft toward his wrist and under it: the one his metacarpal turns
             least to reach is taken (his thumb at rest lies along it nearly; under it the thumb swung round beneath the
             shaft, its first joint at 56 degrees, its skin 2.4 cm into the shaft), the nearer to exact where it is alone) */
          const rest0 = seg[0].clone().normalize(); let pick = best.b, least = Infinity;
          for (const [t, e] of roots) if (e < 0.4) { const d = Q(t * D2R).sub(P0).normalize(), turn = Math.acos(Math.max(-1, Math.min(1, d.dot(rest0)))); if (turn < least) { least = turn; pick = t * D2R; } }
          best.b = pick; best.e = Math.abs(Q(pick).distanceTo(P0) - l[0]);
          let be = best.b; const tg = [P0.clone(), Q(be)];
          for (const li of [l[1], l[2]]) { be += arc(li, rho); tg.push(Q(be)); }       // (round the shaft's near side and under it)
          return { thumb: true, P0, l, tg, rest: seg.map(v => v.clone().normalize()), lim: LIM.t, miss: best.e, at: +(best.b / D2R).toFixed(1), roots, rho, cs };
        };
        /* each chain's turns: each bone's rest line turned onto its target line, down the chain (each in its parent's frame) */
        const chainQ = (nm, tgDirs, lim) => {
          const L = chains[nm], qs = [], acc = new THREE.Quaternion(), rep = [];
          for (let i = 0; i < 3; i++) {
            const restW = L[i + 1].position.clone().normalize().applyQuaternion(acc);   // (its rest line as the bones above it now stand)
            let qw = new THREE.Quaternion().setFromUnitVectors(restW, tgDirs[i]);
            let ang = 2 * Math.acos(Math.min(1, Math.abs(qw.w)));
            if (ang > lim[i] * D2R) { qw = new THREE.Quaternion().slerp(qw, lim[i] * D2R / ang); ang = lim[i] * D2R; }
            const ql = acc.clone().invert().multiply(qw).multiply(acc);                  // (into this bone's parent's frame)
            qs.push(ql); acc.premultiply(qw); rep.push(+(ang / D2R).toFixed(1));
          }
          out.q[nm] = qs; out.report[nm] = rep;
        };
        /* (R35 and R36, 23 Nov: Chad, "Do you see one finger going the other way on pho's hands?": the joint check read his
           little finger bent BACKWARD 15.4 degrees at every moment of every act, because chainQ turned each bone onto its target
           by the SHORTEST ARC, whatever its direction, and held only the size of the turn. A finger's three joints are HINGES:
           each turns only about the axis square to the finger and to the palm's facing (w), only toward the palm, and only as
           far as a hand's own range (MCP 90, PIP 110, DIP 85). So each finger is solved in its own plane as a hinged chain
           WRAPPED ROUND the shaft: its three bends searched (a 3 degree grid, then half a degree round the best) for the chain
           whose every bone stays outside the shaft's circle (the finger's own thickness on it) while its knuckles and tip lie on
           that circle, its end joint bending with its middle one as a real finger's does (about two thirds of it: one tendon
           works both), and no more bend than that needs; then each bone turned about its own hinge by its bend) */
        const wrapFinger = (F) => {
          /* (R35, the first pass's lesson, 23 Nov: searched over all three bends freely, the finger met the wood with 65 to 70
             degrees at its knuckle and its middle joint all but straight (6 to 24): a hook of straight sticks, touching the
             shaft with its tip, the claw the pictures showed. A hand closing round a bar bends its three joints together, the
             middle joint as much as the knuckle and the end joint about half of it (one tendon works the two last; the
             knuckle is driven with them): so the finger's whole bend T is shared out so, 0.40, 0.40 and 0.20, each joint held
             in its range, and T is searched, every hundredth of a radian to 2.8 (with the knuckle's share, below): the T whose
             chain lies nearest the circle at its joints and tip and enters it nowhere) */
          const th0 = F.rest.map(r => Math.atan2(r.dot(F.y3), r.dot(F.x3))), hi = F.lim.map(x => x * D2R), c = F.c, rho = F.rho, l = F.l;
          const segD = (ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy; let t = L2 > 0 ? ((c[0] - ax) * dx + (c[1] - ay) * dy) / L2 : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(ax + dx * t - c[0], ay + dy * t - c[1]); };
          /* (the knuckle's share r searched too, within a hand's own: 0.30 to 0.48 of the whole bend, the rest shared two to one
             between the middle and the end joint (one tendon works both), a little cost for leaving 0.40, so a finger whose
             knuckle stands off the wood can lie on it as a hand would, and one that can already does as before) */
          const bendsOf = (T, r = 0.40) => [r, (1 - r) * 2 / 3, (1 - r) / 3].map((k, i) => Math.min(hi[i], k * T));
          const lay = (fs) => { let x = 0, y = 0, cum = 0, J = 0, clear = Infinity; for (let i = 0; i < 3; i++) { cum += fs[i]; const th = th0[i] - cum, nx = x + l[i] * Math.cos(th), ny = y + l[i] * Math.sin(th);
              clear = Math.min(clear, segD(x, y, nx, ny) - rho); const e = Math.hypot(nx - c[0], ny - c[1]) - rho; J += e * e * (i === 0 ? 0.35 : 1); x = nx; y = ny; }
            return { J, clear, tip: Math.hypot(x - c[0], y - c[1]) - rho }; };
          let best = null;
          for (let rr = 0.30; rr <= 0.48 + 1e-9; rr += 0.02) for (let T = 0; T <= 2.8 + 1e-9; T += 0.01) { const fs = bendsOf(T, rr), r = lay(fs); if (r.clear < -0.01 * rho) continue;
            const J = r.J + 0.5 * rho * rho * (rr - 0.40) * (rr - 0.40); if (!best || J < best.J) best = { f: fs, J, clear: r.clear, tip: r.tip, T, r: rr }; }
          if (!best) { const fs = bendsOf(0), r = lay(fs); best = { f: fs, J: r.J, clear: r.clear, tip: r.tip, T: 0 }; }
          return best;
        };
        /* each bone turned about its own hinge by its bend: the hinge (w, in the hand's frame) carried into the bone's parent's
           rest frame, the turn laid onto the bone's own rest turn; which way about w closes the finger is read from the plane
           (toward -y3, the palm) */
        const hingeQ = (nm, ax3, bends, rep) => {
          const L = chains[nm], qs = [], acc = new THREE.Quaternion();
          for (let i = 0; i < 3; i++) {
            const Li = bindLocal(P, L[i]) || L[i].quaternion.clone();
            const ax = ax3[i].clone().applyQuaternion(acc.clone().invert()).normalize();
            qs.push(new THREE.Quaternion().setFromAxisAngle(ax, bends[i]).multiply(Li)); acc.multiply(Li);
          }
          out.q[nm] = qs; out.report[nm] = rep;
        };
        for (const nm of ['Index', 'Middle', 'Ring', 'Pinky']) { const F = finger(nm), W = wrapFinger(F);
          const sg = Math.sign(F.y3.dot(new THREE.Vector3().crossVectors(F.w, F.x3))) || -1;   // (+ about w lifts toward +y3: closing is the other way)
          hingeQ(nm, [F.w, F.w, F.w], W.f.map(f => -sg * f), W.f.map(f => +(f / D2R).toFixed(1)));
          out.report['clear' + nm] = +(W.clear * s * 100).toFixed(2); out.report['tip' + nm] = +(W.tip * s * 100).toFixed(2);
          /* (a probe's: the finger's plane and the joints the solve meant, so diag() can set them beside the joints drawn) */
          { const th0 = F.rest.map(r => Math.atan2(r.dot(F.y3), r.dot(F.x3))), pred = [[0, 0]]; let x = 0, y = 0, cum = 0;
            for (let i = 0; i < 3; i++) { cum += W.f[i]; const th = th0[i] - cum; x += F.l[i] * Math.cos(th); y += F.l[i] * Math.sin(th); pred.push([x, y]); }
            (out.plane = out.plane || {})[nm] = { P0: F.P0.clone(), x3: F.x3.clone(), y3: F.y3.clone(), w: F.w.clone(), c: F.c.slice(), rho: F.rho, pred, l: F.l.slice(), th0 }; } }
        /* THE THUMB: its root (the metacarpal, a saddle) onto its line by the shortest turn within its range, as before; its
           two hinges (MCP and IP) only about the shaft's line, only toward the palm, within their range */
        { const T = thumb(); chainQ('Thumb', [0, 1, 2].map(i => T.tg[i + 1].clone().sub(T.tg[i]).normalize()), T.lim);
          const L = chains.Thumb, q0 = out.q.Thumb[0], acc = new THREE.Quaternion().copy(q0), rep = [out.report.Thumb[0]];
          for (let i = 1; i < 3; i++) {
            const Li = bindLocal(P, L[i]) || L[i].quaternion.clone();
            const restDir = L[i + 1].position.clone().normalize().applyQuaternion(Li).applyQuaternion(acc);   // (its line as the bones above it stand, in the hand's frame)
            const want = T.tg[i + 1].clone().sub(T.tg[i]).normalize(), Ax = A.clone();
            const p1 = restDir.clone().addScaledVector(Ax, -restDir.dot(Ax)).normalize(), p2 = want.clone().addScaledVector(Ax, -want.dot(Ax)).normalize();
            const ang = Math.atan2(new THREE.Vector3().crossVectors(p1, p2).dot(Ax), p1.dot(p2));
            const close = Math.sign(new THREE.Vector3().crossVectors(Ax, restDir).dot(nL)) || 1;   // (+ about the shaft carries it toward the palm when this is +)
            const bend = Math.max(0, Math.min(T.lim[i] * D2R, ang * close));
            const ax = Ax.applyQuaternion(acc.clone().invert()).normalize();
            const q = new THREE.Quaternion().setFromAxisAngle(ax, close * bend).multiply(Li);
            out.q.Thumb[i] = q; acc.multiply(q); rep.push(+(bend / D2R).toFixed(1));
          }
          out.report.Thumb = rep; out.report.thumbMiss = +(T.miss * s * 100).toFixed(2); out.report.thumbAt = T.at; out.report.thumbRoots = T.roots;
          out.thumbAt = { tg: T.tg.map(v => v.clone()), rho: T.rho, cs: T.cs.clone() }; }
        /* the stick in this hand: its shaft's middle at 1.00 m up it on C, its length along A, the Naga's head facing as his knuckles do */
        const yA = A.clone(), xA = fL.clone().addScaledVector(A, -fL.dot(A)).normalize().negate(), zA = xA.clone().cross(yA).normalize();
        const R = new THREE.Matrix4().makeBasis(xA, yA, zA), sc = 1 / s;
        const off = new THREE.Matrix4().compose(V(), new THREE.Quaternion().setFromRotationMatrix(R), new THREE.Vector3(sc, sc, sc));
        const at = new THREE.Vector3(STICK_C[0], STICK_Y, STICK_C[1]).applyMatrix4(off);
        off.setPosition(C.clone().sub(at));
        out.off = off; out.C = C; out.A = A; out.F = xA.clone().negate();
        out.foreAxis = a.hand.position.clone().normalize();                         // (the forearm's own line, in its frame)
        G = out; console.log('PHOGRIP5: his grip solved: ' + JSON.stringify(out.report)); return G;
      }
      /* the closed hand laid on, by k (0 his file's hand .. 1 closed), from wherever the take left the fingers (they have none
         of their own tracks: at rest they stand as grafted) */
      const _q = new THREE.Quaternion();
      function lay(P, kk) {
        const As = armsOf(P), a = As && As.R; if (!a || !G) return;
        if (!a.fing || !a.fingAll) { a.fing = []; for (const nm of NAMES) G.chains[nm].slice(0, 3).forEach((b, i) => a.fing.push({ b, q: new THREE.Quaternion(), i: i + 1, nm, j: i })); a.fingAll = true; }
        /* (already laid in this frame by an earlier drawing: the same turns again, nothing saved twice) */
        const fresh = !a.curled || !wroteQ || a.fing.some((F, n) => !F.b.quaternion.equals(wroteQ[n]));
        if (fresh && !a.curled) { for (const F of a.fing) F.q.copy(F.b.quaternion); a.curled = true; }
        a.fing.forEach((F) => { _q.copy(G.q[F.nm][F.j]); F.b.quaternion.copy(F.q).slerp(_q, kk); });
        wroteQ = a.fing.map(F => F.b.quaternion.clone());
        for (const nm of NAMES) G.chains[nm][0].updateMatrixWorld(true);
      }
      /* HIS ARM HOLDING IT UPRIGHT while he rests, walks, runs and talks (his takes' arms hang and swing: a stick through a hanging
         fist would lie across his path). His right arm solved as an arm (armHinge: the elbow on its pole's side, its hinge
         the one ALL his takes bend about, (0.805, 0, 0.593) in his upper arm's frame, read from ten of them), the fist where
         a man stands holding a staff (in his own frame 0.30 m out to his right and 0.32 m before him, as high as the stick
         standing on the paving puts his hand: STICK_Y up it), turned thumb-up so the stick stands upright with its Naga's
         head toward where he faces, turned 15 degrees out; his elbow on the side that hangs it lowest, under his shoulder
         (to his left and down of the line from his shoulder to his wrist, a little back: his upper arm is 0.233 m, so with his hand
         at the stick's neck his forearm comes 21 degrees down to it and his wrist turns as much toward his thumb, a real
         wrist's range 25; elbows put out and back, as first, held it 40 and more: tools/probes/e4c5gripfit.mjs, two rounds
         in the game, every number jointscan's own); the hand's turn along the forearm carried by the forearm (thumb-up is a
         forearm's middle); a step nearer him (0.22 m) the stick's line crossed his robe; leaned, its top forward, it met
         his shins; lifted 6 cm as he walks or runs (his body dips 4 cm a step: the stick's foot kept off the paving). In
         every take, his casts too (the lead's Go of 21 Nov, R25: "in the three acts the right arm keeps the staff and the
         stick makes its own move ... His take plays on the rest of him": a cast's own arm carried the stick across his face
         in the throw, upside down over his head in the gold, and through him in the planting) */
      /* (21 Nov, the acts' passes: 4 cm further before him and his elbow's side more down than back, so his elbow hangs no
         further behind his shoulder than a real arm holding a staff before it: jointscan's line is 2.5 cm, it was 5.6; now
         1.6, the wrist 20 degrees toward the thumb, the elbow 75) */
      const STAFF = { fist: [-0.30, 1.10, 0.32], lift: 0.06, out: 15 * D2R, pole: [0.30, -0.90, -0.30], hm: [0.805, 0, 0.593], lean: 0 };
      /* THE STICK'S OWN MOVES IN HIS ACTS, on his take's own clock (a pure function of the take's moment, so a probe's pose and
         a slow phone land on the same picture), each the fist's way from where it stands at rest, in his own frame (out:
         to his left +, up, on: before him +, metres) and the stick's turn (tip: its head forward +, lean: its head out to his
         right +, degrees). LEARNED first from real photographs (masters/v28.0/m8 ref notes; none kept in the repository):
           a man pointing a long stick one-handed at what he means, its top toward it and his hand below its middle: the
             upper arm raised forward and out about 45 degrees, the elbow open about 130, the wrist bent back about 15,
             the stick 16 degrees from upright, the other hand down at his side;
           a man standing with a tall staff planted beside his right foot: his hand at two thirds of his height, his upper
             arm hanging, his forearm level and forward, his wrist straight, the staff upright, its foot a hand outside his
             foot; a man setting a stick down ahead of his front foot: its foot struck ahead, his wrist straight.
         FIRE (mage_soell_cast_7): lifted and held off his face as he winds, then THRUST as his step carries him in (the
           travel of his right shoulder added: follow), his fist out and up, the stick tipped forward so the Naga's head goes toward
           what he fires at and the ball leaves its mouth at the top; held as the ball goes, then home with his step, its
           foot set down on the paving.
         THE GOLD (Charged_Spell_Cast): lifted off the paving as he sinks into his gather and held out before him and to his
           right, clear of his bowed trunk and face (planted, his trunk came over it: the first pass), lifted higher as he
           rises, its head leaned out away from his face, and STRUCK down onto the paving at the top, where the wheel goes
           out from (the strike: driven into the ground, never eased onto it); planted while the wheel goes out, then set
           back where it stood.
         THE PLANTING (the Naga's film, Charged_Spell_Cast_1): lifted, carried over the place the film stands it (PLANT_AT)
           and struck down there at 1.7 s, where the film lets it stand.
         THE BAG (mage_soell_cast_8): planted; his other hand draws.
         Each key [moment, out, up, on, tip, lean, shape]: 'strike' a fall into the paving under a take his act plays eased
         (the span slows to its top: the rest of the fall is sped to meet it), 'drive' a fall on a film's even clock */
      const MOVES = {
        mage_soell_cast_7: { follow: [1, 1, 1], keys: [[0.45, -0.10, 0.03, 0, 0, 5], [0.66, -0.12, 0.06, 0.02, 0, 6], [0.95, -0.04, 0.15, 0.16, 20, 0], [1.30, -0.04, 0.14, 0.14, 18, 0], [2.00, -0.08, 0.04, 0.02, 0, 4], [2.20, -0.08, 0.04, 0, 0, 4]] },
        Charged_Spell_Cast: { follow: null, keys: [[0.50, -0.20, 0.04, 0.10, 0, 6], [0.80, -0.28, 0, 0.14, 0, 4], [1.55, -0.28, 0, 0.14, 0, 4], [1.88, -0.20, 0.24, 0.14, 0, 6],
                                                [2.00, -0.16, -0.004, 0.14, 5, 0, 'strike'], [2.20, -0.16, -0.004, 0.14, 5, 0], [2.42, -0.15, 0.03, 0.13, 3, 2], [2.60, -0.14, 0.04, 0.12, 2, 2]] },
        Charged_Spell_Cast_1: { follow: null, plant: true, keys: null },
        mage_soell_cast_8: { follow: null, keys: [[0, 0, 0, 0, 0, 0]] },
        /* (his walk and run: his fist carried where his shoulder goes from where it stands at his rest, along the paving, so
           his arm holds the stick as at rest through every step; nothing else of the acts: his collarbone his take's, and no
           guard) */
        Walking: { follow: [1, 0, 1], from: 'rest', clav: false, clear: 0, keys: [[0, 0, 0, 0, 0, 0]] },
        Running: { follow: [1, 0, 1], from: 'rest', clav: false, clear: 0, keys: [[0, 0, 0, 0, 0, 0]] },
        /* (R35, 23 Nov: his talk too: its body sways and turns while his fist stood where his rest put it, so his wrist was
           turned 27 to 35 degrees toward his thumb as he spoke (the joint check; a real wrist's range is 25): his fist carried
           where his shoulder goes, as in his walk) */
        Talk_with_Hands_Open: { follow: [1, 0, 1], from: 'rest', clav: false, clear: 0, keys: [[0, 0, 0, 0, 0, 0]] }
      };
      /* where the Naga's film stands the stick: 0.38 m before him and 0.40 to his right (c_yfilm.js TOGETHER's own two numbers,
         sent to FILMS-2 on 21 Nov: its old place, 0.42 and 0.18, was inside his waist at the strike), the stick's own origin
         there; his fist brings its shaft down onto that place, the stick turned as his hand holds it (plantYaw) */
      const PLANT_AT = [-0.40, 0.38];
      /* R129 (25 Nov 2026): THE NAGA'S FILM LIFTS AND STRIKES THE STICK ITSELF, the two of them holding it (c_yfilm.js
         TOGETHER): his fist taken from where it stands at his rest by `to` of the way to the place it plants it (PLANT_D,
         the planting cast's own last key) and lifted `y`; `hold` keeps his hand on it planted; `k` his grip's share, the
         film's (a pure function of its clock, where his own eases on the wall). Off (FLIFT.on false) every number is as it
         was: the fist's offsets add nought */
      const PLANT_D = [0, 0], FLIFT = { on: false, y: 0, to: 0, hold: false, k: null, dx: 0, pole: null, noSwing: false };
      function plantKeys() {
        const ph = Math.PI / 2 - STAFF.out, cx = STICK_C[0] * Math.cos(ph) + STICK_C[1] * Math.sin(ph), cz = -STICK_C[0] * Math.sin(ph) + STICK_C[1] * Math.cos(ph);
        const dx = PLANT_AT[0] + cx - STAFF.fist[0], dz = PLANT_AT[1] + cz - STAFF.fist[2]; PLANT_D[0] = dx; PLANT_D[1] = dz;
        MOVES.Charged_Spell_Cast_1.keys = [[0, 0, 0, 0, 0, 0], [0.55, 0, 0, 0, 0, 0], [1.25, dx * 0.6 - 0.04, 0.20, dz * 0.6, 0, 6], [1.50, dx - 0.02, 0.22, dz, 0, 3], [1.70, dx, 0, dz, 0, 0, 'drive']];
      }
      plantKeys();
      /* his right shoulder's place across a take that carries him (the throw's step takes it on and over to his right),
         read from his file once his body has landed (behind the loading curtain), so the stick goes where his arm hangs from */
      const HIPS = {};
      whenReady(cast.pho, (P) => {
        const hb = boneOf(P, 'RightArm'); if (!hb || !P.mixer) return;
        const keep = {}; for (const k in P.acts) keep[k] = [P.acts[k].time, P.w[k] || 0, P.acts[k].timeScale];
        const v = new THREE.Vector3();
        for (const name in MOVES) { const A = P.acts[name]; if (!MOVES[name].follow || !A) continue;
          const d = A.getClip().duration, N = 48, xs = [], ys = [], zs = [];
          for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
          for (let i = 0; i <= N; i++) { A.time = Math.min(d - 1e-3, d * i / N); P.mixer.update(0); P.group.updateMatrixWorld(true);
            hb.getWorldPosition(v); P.group.worldToLocal(v); xs.push(v.x); ys.push(v.y); zs.push(v.z); }
          HIPS[name] = { d, N, xs, ys, zs }; }
        /* (and where it stands at his standing rest, the place every act's follow is measured from) */
        const R0 = P.acts.Sit_to_Stand_Transition_M; if (R0) { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === 'Sit_to_Stand_Transition_M' ? 1 : 0);
          R0.time = Math.min(R0.getClip().duration - 1e-3, 5.85); P.mixer.update(0); P.group.updateMatrixWorld(true); hb.getWorldPosition(v); P.group.worldToLocal(v); HIPS.rest = [v.x, v.y, v.z];
          const cb = boneOf(P, 'RightShoulder'); if (cb) HIPS.restClav = cb.quaternion.clone();
          const cbL = boneOf(P, 'LeftShoulder'); if (cbL) HIPS.restClavL = cbL.quaternion.clone(); }
        for (const k in P.acts) { P.acts[k].time = keep[k][0]; P.acts[k].setEffectiveWeight(keep[k][1]); P.acts[k].timeScale = keep[k][2]; }
        P.mixer.update(0); personSettle(P);
      });
      const hipsAt = (name, u, o) => { const H = HIPS[name]; if (!H) { o[0] = 0; o[1] = 0; o[2] = 0; return o; }
        const f = Math.max(0, Math.min(H.N, u / H.d * H.N)), i = Math.min(H.N - 1, Math.floor(f)), s = f - i;
        o[0] = H.xs[i] + (H.xs[i + 1] - H.xs[i]) * s; o[1] = H.ys[i] + (H.ys[i + 1] - H.ys[i]) * s; o[2] = H.zs[i] + (H.zs[i + 1] - H.zs[i]) * s; return o; };
      const MV = { x: 0, y: 0, z: 0, tip: 0, lean: 0, take: null, u: 0, w: 0, clear: 0, clav: 0 }, _h0 = [0, 0, 0], _h1 = [0, 0, 0];
      /* (every take of his that has a weight gives its move by that weight, so one handing over to another never jumps: his
         walk into an act, an act back to his walk; the heaviest names the moment. clear and clav: how much of the guard and
         of his collarbone's lay the moment asks) */
      function moveOf(P) {
        MV.x = MV.y = MV.z = MV.tip = MV.lean = 0; MV.take = null; MV.w = 0; MV.u = 0; MV.clear = 0; MV.clav = 0;
        const w = P.w || {};
        for (const nm in MOVES) { const bw = w[nm] || 0, M = MOVES[nm]; if (!(bw > 0.001) || !P.acts[nm] || !M.keys) continue;
          const K = M.keys, u = P.acts[nm].time;
          let i = 0; while (i < K.length - 1 && u >= K[i + 1][0]) i++;
          const a = K[i], b = K[Math.min(K.length - 1, i + 1)];
          const s = b[0] > a[0] ? Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0]))) : 0;
          const f = b[6] === 'strike' ? 1 - Math.sqrt(1 - s) : b[6] === 'drive' ? s * s : s * s * (3 - 2 * s);
          const at = (j) => (a[j] + (b[j] - a[j]) * f) * bw;
          MV.x += at(1); MV.y += at(2); MV.z += at(3); MV.tip += at(4) * D2R; MV.lean += at(5) * D2R;
          if (M.follow && HIPS[nm]) { hipsAt(nm, u, _h1); const h0 = M.from === 'rest' && HIPS.rest ? HIPS.rest : hipsAt(nm, K[0][0], _h0), F = M.follow;
            MV.x += (_h1[0] - h0[0]) * F[0] * bw; MV.y += (_h1[1] - h0[1]) * F[1] * bw; MV.z += (_h1[2] - h0[2]) * F[2] * bw; }
          MV.clear += bw * (M.clear == null ? 1 : M.clear) * (M.plant ? 1 - Math.max(0, Math.min(1, (u - 1.5) / 0.2)) : 1);
          MV.clav += bw * (M.clav === false ? 0 : 1);
          if (bw > MV.w) { MV.take = nm; MV.u = u; MV.w = bw; } }
        return MV;
      }
      const _sa = V(), _sb = V(), _sc = V(), _sd = V(), _se = V(), _sf = V(), _sq = new THREE.Quaternion(), _sq2 = new THREE.Quaternion(), _sq3 = new THREE.Quaternion(),
            _sm = new THREE.Matrix4(), _sm2 = new THREE.Matrix4(), _keep = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
      let wroteArm = null;
      /* (the turn, about the stick, from the line his shoulder makes to his fist at his rest to the line his knuckles make
         there: his rest's own, so a planted hold reads as his standing one) */
      const _pv = V(), _pq = new THREE.Quaternion();
      const plantTurn = () => { const sx = HIPS.rest ? HIPS.rest[0] : -0.17, sz = HIPS.rest ? HIPS.rest[2] : 0;
        return Math.atan2(-Math.sin(STAFF.out), Math.cos(STAFF.out)) - Math.atan2(STAFF.fist[0] - sx, STAFF.fist[2] - sz); };
      /* THE STICK KEPT CLEAR OF HIM IN HIS ACTS, whatever his take does (the first pass measured it: the gold's gather bent
         his trunk over the place the stick stood, his face 2 cm from it; the throw's step brought his right leg and its robe
         across its foot): its line held off the line of his trunk, of his head, of his right thigh and shin in their robe
         (CLEAR, metres between the lines), and its upper third no nearer his face than CLEAR.face; where any comes nearer,
         the fist is moved out along the paving, straight away from it, by what is missing (three passes: one way out of one
         can lead into another), by the act's own weight (his rest, walk and run were clear without it and stay as they were) */
      const CLEAR = { trunk: 0.25, head: 0.20, thigh: 0.25, shin: 0.22, face: 0.45, reach: 0.56 };   // (face: his rest's 0.42, and 3 cm; reach: his elbow still bent 45 degrees)
      const _ka = V(), _kb = V(), _kc = V(), _kd = V(), _kn = V(), _kp = V(), _kq = V(), _k0 = V(), _kw = [V(), V(), V(), V(), V(), V(), V()];
      let kBones = null;
      function segClosest(a0, a1, b0, b1, p, q) {
        const d1 = _kc.subVectors(a1, a0), d2 = _kd.subVectors(b1, b0), r = _kn.subVectors(a0, b0);
        const a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r); let s = 0, t = 0;
        if (a <= 1e-9 && e <= 1e-9) { s = 0; t = 0; }
        else if (a <= 1e-9) { t = Math.max(0, Math.min(1, f / e)); }
        else { const c = d1.dot(r); if (e <= 1e-9) { s = Math.max(0, Math.min(1, -c / a)); }
          else { const b = d1.dot(d2), den = a * e - b * b; s = den > 1e-12 ? Math.max(0, Math.min(1, (b * f - c * e) / den)) : 0; t = (b * s + f) / e;
            if (t < 0) { t = 0; s = Math.max(0, Math.min(1, -c / a)); } else if (t > 1) { t = 1; s = Math.max(0, Math.min(1, (b - c) / a)); } } }
        p.copy(a0).addScaledVector(d1, s); q.copy(b0).addScaledVector(d2, t); return p.distanceTo(q);
      }
      function keepClear(P, Ct, up, w, lifted) {
        if (!(w > 0.001)) return;
        if (!kBones) { kBones = {}; for (const nm of ['Hips', 'Neck', 'Head', 'RightUpLeg', 'RightLeg', 'RightFoot']) kBones[nm] = boneOf(P, nm); }
        const B = kBones; if (!B.Hips || !B.Neck || !B.Head || !B.RightUpLeg || !B.RightLeg || !B.RightFoot) return;
        B.Head.updateWorldMatrix(true, false); B.RightFoot.updateWorldMatrix(true, false);
        const hp = B.Hips.getWorldPosition(_kw[0]), nk = B.Neck.getWorldPosition(_kw[1]), hd = B.Head.getWorldPosition(_kw[2]),
              th = B.RightUpLeg.getWorldPosition(_kw[3]), kn = B.RightLeg.getWorldPosition(_kw[4]), ft = B.RightFoot.getWorldPosition(_kw[5]);
        const face = _kw[6].setFromMatrixColumn(B.Head.matrixWorld, 2).normalize().multiplyScalar(0.09).add(hd);
        const caps = [[hp, nk, CLEAR.trunk], [nk, hd, CLEAR.head], [th, kn, CLEAR.thigh], [kn, ft, CLEAR.shin], [face, face, CLEAR.face, true]];
        _k0.copy(Ct);
        for (let it = 0; it < 3; it++) {
          for (const [a0, a1, r, upper] of caps) {
            _ka.copy(Ct).addScaledVector(up, upper ? 0 : -STICK_Y); _kb.copy(Ct).addScaledVector(up, 1.40 - STICK_Y);
            const d = segClosest(_ka, _kb, a0, a1, _kp, _kq); if (d >= r) continue;
            const dx = _kp.x - _kq.x, dz = _kp.z - _kq.z, h = Math.hypot(dx, dz); if (h < 1e-6) continue;
            Ct.x += dx / h * (r - d); Ct.z += dz / h * (r - d); } }
        /* (never past his reach: his fist kept within CLEAR.reach of his shoulder, along the paving, so his elbow never locks) */
        { const a = armsOf(P) && armsOf(P).R;
          if (a) { a.up.updateWorldMatrix(true, false); a.up.getWorldPosition(_kq); const dx = Ct.x - _kq.x, dy = Ct.y - _kq.y, dz = Ct.z - _kq.z;
            if (Math.hypot(dx, dy, dz) > CLEAR.reach) { const hz = Math.hypot(dx, dz), need = Math.sqrt(Math.max(0, CLEAR.reach * CLEAR.reach - dy * dy));
              if (hz > need && hz > 1e-6) { Ct.x = _kq.x + dx / hz * need; Ct.z = _kq.z + dz / hz * need; } } } }
        /* (moved while it is off the paving, it is carried: lifted a third more of the way it goes; one the act strikes or sets
           on the paving lands where it is moved to, its foot on the paving) */
        if (lifted) Ct.y += 0.33 * Math.hypot(Ct.x - _k0.x, Ct.z - _k0.z);
        if (w < 0.999) Ct.lerpVectors(_k0, Ct, w);
      }
      /* HIS RIGHT SHOULDER LEFT DOWN IN HIS ACTS (the gold's take shrugs it near 80 degrees as both hands go up, the throw's 30:
         with his right arm on the staff that shoulder was hauled up over a fist at his hip, and at the gold's top his fist
         could not reach down to strike: the third pass): his collarbone eased to where his standing rest holds it, by the act's
         weight. The take's own turn of it is kept as the mixer last wrote it (a bone the mixer finds unchanged is not written
         again: v11.5), so nothing stacks; it is given back when the act is done */
      let clB = null, clWrote = null; const clTake = new THREE.Quaternion();
      /* (R75's debug, B8: the arms' range check, LIM5, writes the collarbone after this, from what this laid; what it wrote
         is this one's own work too, so the take is kept: read as a new take, the act's weight was laid on again over its own
         trim each frame the take held still, a held act halving the shrug twice) */
      const clavOurs = (P, b, wrote) => { const S = P.limState && P.limState.get(b);
        return !!wrote && (b.quaternion.equals(wrote) || !!(S && S.wrote && b.quaternion.equals(S.wrote))); };
      function clavLay(P, w) {
        if (!clB) clB = boneOf(P, 'RightShoulder'); if (!clB || !HIPS.restClav) return;
        if (!clavOurs(P, clB, clWrote)) clTake.copy(clB.quaternion);
        if (w > 0.001) { clB.quaternion.copy(clTake).slerp(HIPS.restClav, w); clWrote = clB.quaternion.clone(); clB.updateWorldMatrix(false, true); }
        else if (clWrote) { clB.quaternion.copy(clTake); clWrote = null; clB.updateWorldMatrix(false, true); }
      }
      /* (R35, 23 Nov: HIS FREE SHOULDER LET HALF DOWN IN HIS ACTS. The joint check read his left collarbone raised 44 to 56
         degrees over his rest at the gold's top and 22 to 30 through the throw: his shoulder at his ear. A raised arm lifts
         its collarbone a quarter of its own rise, about 35 degrees overhead; his takes shrug it near twice that. Half the
         take's turn of it is kept, eased toward his standing rest by the act's weight, as the right one is: clavLay) */
      const CLAV_L = 0.5;
      let clL = null, clLWrote = null; const clLTake = new THREE.Quaternion();
      function clavLayL(P, w) {
        if (!clL) clL = boneOf(P, 'LeftShoulder'); if (!clL || !HIPS.restClavL) return;
        if (!clavOurs(P, clL, clLWrote)) clLTake.copy(clL.quaternion);
        if (w > 0.001) { clL.quaternion.copy(clLTake).slerp(HIPS.restClavL, w); clLWrote = clL.quaternion.clone(); clL.updateWorldMatrix(false, true); }
        else if (clLWrote) { clL.quaternion.copy(clLTake); clLWrote = null; clL.updateWorldMatrix(false, true); }
      }
      /* (R41, 23 Nov: HIS ELBOW GOES WHERE HIS WRIST CAN HOLD THE STICK. With the stick in a thumb-up fist his hand's turn is
         the stick's, so his wrist's bend is set by where his forearm comes from, and his forearm by where his elbow hangs: the
         live check of build 30 read his wrist 41 to 65 degrees toward his little finger in the gold, the fire and the bag
         (jointscan's line is 40, a real wrist's range about 30 to 40), his fist lifted out to his right with his elbow hung
         low under it. A man lifting a staff lifts his elbow with it. So his elbow is swung about the line from his shoulder to
         his wrist (one way at a time, every 3 degrees to 50, then by half degrees; and as a MOVE, swing5) to the least swing that holds jointscan's own
         measures inside a margin of its lines: his wrist toward his thumb 22 (its line 25), toward his little finger 32 (40),
         bent 60 toward his palm (70) and 50 back (60); his forearm turned 90 (100); his elbow no more than 1.5 cm behind his
         shoulder while his hand is before it (2.5), 3 cm in toward his middle or 5 cm over his shoulder; each degree or
         centimetre past its margin costing its square, a swing 0.012 of its degrees squared. Where his elbow's own
         place already holds all of them it is not moved at all (his rest, his walk, his run and his talk stand as they were) */
      const _w5 = { S: V(), T: V(), P0: V(), B: V(), Pp: V(), U: V(), Vf: V(), E: V(), f: V(), ac: V(), n: V(), re: V(), ne: V(), h: V(), dn: V(),
                    Ut: V(), Lf: V(), F: V(), a1: V(), a2: V(), h1: V(), h2: V(), W0: V(), E0: V() };
      let SWING_ON = true, swingLast = null, swingPrev = null, swingT = 0;
      function swingCost(w, th, la, lb, d, ca, sa, side) {
        const c = Math.cos(th), s = Math.sin(th);
        w.Pp.copy(w.P0).multiplyScalar(c).addScaledVector(w.B, s);
        w.U.copy(w.T).multiplyScalar(ca).addScaledVector(w.Pp, sa);
        w.E.copy(w.U).multiplyScalar(la);                                    // (the elbow, from his shoulder)
        w.Vf.copy(w.T).multiplyScalar(d).addScaledVector(w.U, -la).normalize();
        w.re.copy(w.ac).addScaledVector(w.Vf, -w.ac.dot(w.Vf)).normalize(); w.ne.copy(w.n).addScaledVector(w.Vf, -w.n.dot(w.Vf)).normalize();
        const fe = w.f.dot(w.Vf), wd = Math.atan2(w.f.dot(w.re), fe) / D2R, wf = Math.atan2(w.f.dot(w.ne), fe) / D2R;
        const q = (x) => (x > 0 ? x * x : 0);
        let cost = q(wd - 22) + q(-wd - 32) + q(wf - 60) + q(-wf - 50), tw = 0;
        const phi = Math.acos(Math.max(-1, Math.min(1, w.U.dot(w.Vf)))) / D2R;
        if (phi > 25) { w.h.crossVectors(w.U, w.Vf).normalize().multiplyScalar(side); w.dn.copy(w.U).addScaledVector(w.Vf, -w.U.dot(w.Vf)).normalize();
          tw = Math.atan2(w.ne.dot(w.dn), w.ne.dot(w.h)) / D2R; cost += q(Math.abs(tw) - 90); }
        const eb = w.E.dot(w.F), hf = w.W0.dot(w.F), ey = w.E.dot(w.Ut), lat = -w.E.dot(w.Lf);
        if (hf > 0.1) cost += q((-eb - 0.015) * 100);
        cost += q((ey - 0.05) * 100) + q((-lat - 0.03) * 100);
        return { cost: cost + 0.012 * (th / D2R) * (th / D2R), wd, wf, tw, eb, ey, lat };
      }
      function swing5(P, a, Wr, pole, Qh) {
        swingLast = null; if (!SWING_ON) return;
        const w = _w5;
        if (!a.f5) {                                                         // (the hand's own lines, from his rig: they never change)
          const m1 = boneOf(P, 'RightHandMiddle1'), i1 = boneOf(P, 'RightHandIndex1'), k1 = boneOf(P, 'RightHandPinky1') || boneOf(P, 'RightHandRing1');
          if (!m1 || !i1 || !k1) a.f5 = { none: true };
          else { const f = m1.position.clone().normalize(), ac = i1.position.clone().sub(k1.position); ac.addScaledVector(f, -ac.dot(f)).normalize();
            a.f5 = { f, ac, n: new THREE.Vector3().crossVectors(f, ac).multiplyScalar(-1).normalize() }; } }
        const legL = boneOf(P, 'LeftUpLeg'), legR = boneOf(P, 'RightUpLeg'), armL = boneOf(P, 'LeftArm');
        if (a.f5.none || !legL || !legR || !armL) return;
        a.up.updateWorldMatrix(true, false); a.up.getWorldPosition(w.S);
        a.fore.updateWorldMatrix(true, false); a.fore.getWorldPosition(w.E0); a.hand.updateWorldMatrix(true, false); a.hand.getWorldPosition(w.h1);
        if (!a.l5) a.l5 = [w.S.distanceTo(w.E0), w.E0.distanceTo(w.h1)];
        const la = a.l5[0], lb = a.l5[1];
        /* (his torso's own frame, as jointscan reads it: up from his hips' middle to his shoulders', across from his right
           shoulder to his left, forward square to both) */
        legL.updateWorldMatrix(true, false); legR.updateWorldMatrix(true, false); armL.updateWorldMatrix(true, false);
        legL.getWorldPosition(w.a1); legR.getWorldPosition(w.a2); armL.getWorldPosition(w.h2);
        w.Ut.copy(w.h2).add(w.S).multiplyScalar(0.5).sub(w.a1.add(w.a2).multiplyScalar(0.5)).normalize();
        w.Lf.copy(w.h2).sub(w.S); w.Lf.addScaledVector(w.Ut, -w.Lf.dot(w.Ut)).normalize(); w.F.crossVectors(w.Lf, w.Ut).normalize();
        w.T.copy(Wr).sub(w.S); const d0 = w.T.length(); if (!(d0 > 1e-5)) return; w.T.divideScalar(d0); w.W0.copy(Wr).sub(w.S);
        const d = Math.max(Math.abs(la - lb) + 1e-3, Math.min(la + lb - 1e-3, d0));
        w.P0.copy(pole).addScaledVector(w.T, -pole.dot(w.T)); if (w.P0.lengthSq() < 1e-10) return; w.P0.normalize(); w.B.crossVectors(w.T, w.P0);
        const ca = Math.max(-1, Math.min(1, (la * la + d * d - lb * lb) / (2 * la * d))), sa = Math.sqrt(1 - ca * ca);
        w.f.copy(a.f5.f).applyQuaternion(Qh); w.ac.copy(a.f5.ac).applyQuaternion(Qh); w.n.copy(a.f5.n).applyQuaternion(Qh);
        const r0 = swingCost(w, 0, la, lb, d, ca, sa, -1);
        /* (R43's check of R41's swing, measured every 0.05 s of his casts on the live rules: one way only still turned over
           in a step where the wrist was not straight, the elbow thrown from -50 to +50 degrees between two moments of the
           gold and of cast 7. So the swing is a MOVE, not a pick: it goes on from where it stood a moment ago (within a
           quarter second), at most 150 degrees a second, and turns to the other side only once it is back near nought; where
           nothing needs a swing it eases back to nought, never snaps) */
        const now = performance.now(), fresh = swingPrev != null && now - swingT < 250, dtS = fresh ? Math.min(0.1, (now - swingT) / 1000) : 0;
        const ease = (to) => { if (!fresh) return to; const mx = 150 * dtS + 0.25; return Math.max(swingPrev - mx, Math.min(swingPrev + mx, to)); };
        if (!(r0.cost > 0) && !(fresh && Math.abs(swingPrev) > 0.25)) { swingPrev = 0; swingT = now; swingLast = { th: 0, ...r0, at0: r0 }; return; }
        /* (R41, its live check: searched both ways, the gold's best swing was 55 to 68 degrees one way while he lifted and -58
           the other at the strike, the elbow thrown across in 0.3 s. So ONE WAY ONLY, the way the wrist needs and no other:
           a wrist bent toward the little finger is the forearm coming up to the fist from too low, cured by the elbow RISING;
           one bent toward the thumb by it falling. Which way rises is read here (the elbow's height a little either way), and
           the side turns over only where the wrist is straight, where no swing is wanted: the swing goes through nought and
           never jumps. At most 50 degrees) */
        const up = swingCost(w, 0.26, la, lb, d, ca, sa, -1).ey - swingCost(w, -0.26, la, lb, d, ca, sa, -1).ey;
        let sg = (r0.wd < 0 ? 1 : -1) * (up >= 0 ? 1 : -1);
        if (fresh && Math.abs(swingPrev) > 4 && Math.sign(swingPrev) !== sg) sg = Math.sign(swingPrev);   // (its side kept until it is back near nought)
        let best = 0, bc = r0.cost;
        if (r0.cost > 0) {
          for (let dg = 3; dg <= 50; dg += 3) { const r = swingCost(w, sg * dg * D2R, la, lb, d, ca, sa, -1); if (r.cost < bc) { bc = r.cost; best = sg * dg; } }
          const lo = Math.max(-50, best - 3), hi = Math.min(50, best + 3);
          for (let dg = lo; dg <= hi + 1e-9; dg += 0.5) { if (dg * sg < 0) continue; const r = swingCost(w, dg * D2R, la, lb, d, ca, sa, -1); if (r.cost < bc) { bc = r.cost; best = dg; } } }
        best = ease(best); swingPrev = best; swingT = now;
        const rb = swingCost(w, best * D2R, la, lb, d, ca, sa, -1);
        swingLast = { th: best, ...rb, at0: r0 };
        if (best) pole.copy(w.Pp);                                           // (armHinge takes the pole's square part to the reach: this)
      }
      /* his wrist held inside the swing's own margins (swingCost's: toward his thumb 22, toward his little finger 32, bent
         60 toward his palm and 50 back), the hand turned the least way back to them (the shortest turn of his fist's middle
         line onto the nearest direction inside them: his knuckles keep their roll); `Q` his hand's turn in the world,
         changed in place. Answers whether it held him */
      const WRIST5 = { toThumb: 22, toLittle: 32, flex: 60, back: 50 };
      const _wc = { V: V(), f: V(), ac: V(), n: V(), re: V(), ne: V(), t: V(), h: V(), e: V(), q: new THREE.Quaternion() };
      let wristHeld = 0;
      function wristClamp(a, Q) {
        if (!a.f5 || a.f5.none) return false;
        const w = _wc; a.fore.getWorldPosition(w.e); a.hand.getWorldPosition(w.h); w.V.subVectors(w.h, w.e); const L = w.V.length(); if (!(L > 1e-5)) return false; w.V.divideScalar(L);
        w.f.copy(a.f5.f).applyQuaternion(Q); w.ac.copy(a.f5.ac).applyQuaternion(Q); w.n.copy(a.f5.n).applyQuaternion(Q);
        w.re.copy(w.ac).addScaledVector(w.V, -w.ac.dot(w.V)); w.ne.copy(w.n).addScaledVector(w.V, -w.n.dot(w.V));
        if (w.re.lengthSq() < 1e-10 || w.ne.lengthSq() < 1e-10) return false; w.re.normalize(); w.ne.normalize();
        const fe = w.f.dot(w.V), wd = Math.atan2(w.f.dot(w.re), fe) / D2R, wf = Math.atan2(w.f.dot(w.ne), fe) / D2R;
        const cd = Math.max(-WRIST5.toLittle, Math.min(WRIST5.toThumb, wd)), cf = Math.max(-WRIST5.back, Math.min(WRIST5.flex, wf));
        if (cd === wd && cf === wf) { wristHeld = 0; return false; }
        w.t.copy(w.V).addScaledVector(w.re, Math.tan(cd * D2R)).addScaledVector(w.ne, Math.tan(cf * D2R)).normalize();
        w.q.setFromUnitVectors(w.f, w.t); Q.premultiply(w.q); wristHeld = Math.max(Math.abs(wd - cd), Math.abs(wf - cf)); return true;
      }
      function staffLay(P, kk) {
        const As = armsOf(P), a = As && As.R; if (!a || !G || !G.F) return;
        /* (every take of his holds it so: his rest, walk and run, his talk in the films, the free hand talking (with the
           talk's arm the stick swung through his robe: FILMS' clipscan of the preparation at 27 s, 144 crossings at 1.1 m),
           and his casts, where the stick makes its own move: MOVES) */
        const w = P.w || {};
        const share = kk; if (!(share > 0.001)) return;
        if (a.wrote && wroteArm && a.up.quaternion.equals(wroteArm[0]) && a.fore.quaternion.equals(wroteArm[1]) && a.hand.quaternion.equals(wroteArm[2])) return;   // (laid already in this frame)
        if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
        _keep[0].copy(a.up.quaternion); _keep[1].copy(a.fore.quaternion); _keep[2].copy(a.hand.quaternion);
        hingeOf(a, -1, STAFF.hm);
        P.group.updateWorldMatrix(true, false); P.group.getWorldQuaternion(_sq);
        const walk = Math.min(1, (w.Walking || 0) + (w.Running || 0));
        /* (the fist's height is where the stick's foot stands on the paving: the hand STICK_Y up it, leaned or not, 4 mm clear;
           in an act, its move from there) */
        const m = moveOf(P), planted = typeof STICK5 === 'object' && STICK5.who === 'planted';
        clavLay(P, Math.min(1, m.clav) * share); clavLayL(P, CLAV_L * Math.min(1, m.clav) * share);
        const Ct = _sa.set(STAFF.fist[0] + m.x + (FLIFT.on ? FLIFT.to * PLANT_D[0] + (FLIFT.dx || 0) * (1 - FLIFT.to) : 0), STICK_Y * Math.cos(STAFF.lean || 0) + 0.004 + STAFF.lift * walk + m.y + (FLIFT.on ? FLIFT.y : 0),
                           STAFF.fist[2] + m.z + (FLIFT.on ? FLIFT.to * PLANT_D[1] : 0)); P.group.localToWorld(Ct);
        const up = _sb.set(0, 1, 0), front = _sc.set(-Math.sin(STAFF.out), 0, Math.cos(STAFF.out));
        /* (PLANTED: his hand stays on it where it stands, his fist round its neck as it held it, while his cast plays on: the Naga
           rises from its head under his hand) */
        if (planted) { const g = things.nagaStaff; g.updateWorldMatrix(true, false);
          Ct.set(STICK_C[0], STICK_Y + 0.004, STICK_C[1]).applyMatrix4(g.matrixWorld);
          up.setFromMatrixColumn(g.matrixWorld, 1).normalize(); front.setFromMatrixColumn(g.matrixWorld, 0).normalize().negate();
          /* (R35, 23 Nov: his hand turns about the planted shaft as his cast turns him, its knuckles' line led by the line from
             his shoulder to the stick as at his rest (PLANT_TURN), so his wrist stays in its range: the joint check read it
             bent 176 degrees and turned 171 toward his thumb at 2.2 s of the planting cast, his hand left facing the way the
             stick was planted while his body turned from it. A hand on an upright pole holds it from any side) */
          a.up.updateWorldMatrix(true, false); a.up.getWorldPosition(_pv); _pv.subVectors(Ct, _pv); _pv.addScaledVector(up, -_pv.dot(up));
          if (_pv.lengthSq() > 1e-6) { _pv.normalize(); front.copy(_pv).applyQuaternion(_pq.setFromAxisAngle(up, plantTurn())); } }
        else {
        /* (its top leaned back toward him by STAFF.lean, its foot ahead: the hand turned with it; in his own frame) */
        if (STAFF.lean) { const cl = Math.cos(STAFF.lean), sl = Math.sin(STAFF.lean), fx = front.x, fz = front.z;
          front.set(fx * cl, sl, fz * cl).normalize(); up.set(-fx * sl, cl, -fz * sl).normalize(); }
        /* (an act's turn of the stick: its head out to his right (about his forward line), then forward (about his side's line)) */
        if (m.lean) { const c = Math.cos(m.lean), s = Math.sin(m.lean);
          for (const v of [up, front]) v.set(v.x * c - v.y * s, v.x * s + v.y * c, v.z); }
        if (m.tip) { const c = Math.cos(m.tip), s = Math.sin(m.tip);
          for (const v of [up, front]) v.set(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
        up.applyQuaternion(_sq).normalize(); front.applyQuaternion(_sq).normalize();
        keepClear(P, Ct, up, Math.min(1, m.clear), m.y > 0.01); }
        /* the hand's turn in the world: the shaft's line (in the hand's frame) up, the knuckles' line front */
        _sd.crossVectors(G.F, G.A).normalize(); _se.crossVectors(front, up).normalize();
        _sm.makeBasis(front, up, _se); _sm2.makeBasis(G.F, G.A, _sd).transpose(); _sm.multiply(_sm2); _sq2.setFromRotationMatrix(_sm);
        /* the wrist, where the fist's middle comes onto its place */
        const Wr = _sf.copy(G.C).multiplyScalar(G.s).applyQuaternion(_sq2).negate().add(Ct);
        /* (R139, Chad: "Make pho arm straighter": in the Naga's film his elbow hangs under his shoulder, by the film's own pole
           and without the swing that keeps the fight's wrist in range; FLIFT.dx his fist that much in toward him, the lift
           carrying it back out to where the stick is planted) */
        const PL = FLIFT.on && FLIFT.pole ? FLIFT.pole : STAFF.pole;
        const pole = _sd.set(PL[0], PL[1], PL[2]).normalize().applyQuaternion(_sq);
        if (!(FLIFT.on && FLIFT.noSwing)) swing5(P, a, Wr, pole, _sq2);                                        // (R41: the elbow where his wrist can hold it)
        armHinge(a, Wr, pole);
        /* the forearm turned along its own line by the hand's turn about it (swing and twist: the twist to the forearm) */
        a.fore.updateWorldMatrix(true, false); a.fore.getWorldQuaternion(_sq3);
        const rel = _sq3.clone().invert().multiply(_sq2), ax = G.foreAxis, dd = rel.x * ax.x + rel.y * ax.y + rel.z * ax.z;
        const tw = new THREE.Quaternion(ax.x * dd, ax.y * dd, ax.z * dd, rel.w); if (tw.lengthSq() > 1e-12) { tw.normalize(); a.fore.quaternion.multiply(tw); a.fore.updateWorldMatrix(false, true); }
        /* R33 and R35 (23 Nov: the swing measured as a move on a phone's clock, tools/probes/e4c5swinglive.mjs): with the stick
           held where its move puts it, his wrist was still bent toward his little finger 51 to 62 degrees through the gold
           and cast 7 and 43 through the bag (a real wrist's range is about 30 to 40), and bent back 138 degrees as he lifts
           it to plant it. A man's hand on a staff leads the staff: where his hand would have to bend past its range it
           stops at the range's edge, and the stick, carried in his fist by his hand bone (STICK5.inHand), leans with it */
        if (!planted) wristClamp(a, _sq2);
        a.fore.getWorldQuaternion(_sq3); a.hand.quaternion.copy(_sq3.invert().multiply(_sq2)); a.hand.updateWorldMatrix(false, true);
        if (share < 0.999) { _sq.copy(a.up.quaternion); a.up.quaternion.copy(_keep[0]).slerp(_sq, share);
          _sq.copy(a.fore.quaternion); a.fore.quaternion.copy(_keep[1]).slerp(_sq, share);
          _sq.copy(a.hand.quaternion); a.hand.quaternion.copy(_keep[2]).slerp(_sq, share); a.up.updateWorldMatrix(false, true); }
        wroteArm = [a.up.quaternion.clone(), a.fore.quaternion.clone(), a.hand.quaternion.clone()];
      }
      /* (the planted stick is still under his hand while his planting cast plays and it stands within his reach: the Naga's film
         hands him back to his rest from 3.9 s of it, and his hand comes off it as it does) */
      const _hp = V();
      function heldPlanted(P) { const A = P.acts && P.acts.Charged_Spell_Cast_1; if (!A || !((P.w || {}).Charged_Spell_Cast_1 > 0.5)) return false;
        const a = armsOf(P) && armsOf(P).R; if (!a) return false; a.up.getWorldPosition(_hp); const g = things.nagaStaff; g.updateWorldMatrix(true, false);
        _sf.set(STICK_C[0], STICK_Y, STICK_C[1]).applyMatrix4(g.matrixWorld); return _sf.distanceTo(_hp) < 0.62; }
      const hook = new THREE.Object3D(); hook.name = 'his grip on the Naga stick';
      hook.updateMatrixWorld = function (force) {
        const P = cast.pho;
        try {
          const now = performance.now(), dt = lastNow ? Math.min(0.1, (now - lastNow) / 1000) : 0;
          if (now - lastNow > 1) { lastNow = now;
            const holding = !!(P && P.ready && typeof STICK5 === 'object' && things.nagaStaff && things.nagaStaff.visible && P.group.visible &&
                                 (STICK5.who === 'pho' || (STICK5.who === 'planted' && ((FLIFT.on && FLIFT.hold) || heldPlanted(P)))));
            k = holding ? Math.min(1, k + dt / 0.3) : Math.max(0, k - dt / 0.3);
            if (FLIFT.on && FLIFT.k != null) k = Math.max(0, Math.min(1, FLIFT.k)); }
          if (GRIP_ON && P && P.ready && k > 0 && solve(P)) { if (STAFF_ON) staffLay(P, k); lay(P, k); }
          else if ((clWrote || clLWrote) && P && P.ready) { clavLay(P, 0); clavLayL(P, 0); }
        } catch (e) { if (!failed) { failed = true; console.warn('PHOGRIP5 threw: ' + (e && e.message)); } }
        THREE.Object3D.prototype.updateMatrixWorld.call(this, force);
      };
      world.children.unshift(hook); hook.parent = world;
      return {
        /* the stick's place in his right hand, in that hand's frame (null: his hand has no fingers, and the stick stands as before) */
        offset(P) { if (!GRIP_ON) return null; const g = solve(P); return g ? g.off : null; },
        /* (build 101) where his fist holds the shaft, in the world: the shaft's line `y` up it from its foot (STICK_Y up it is
           the middle of his fist), from his rest place and the film's lift (FLIFT), as this grip will stand it this frame. A film
           reads it for its lens and its looks: the stick's own matrix, read in a film's frame, still stood where his hand's take
           had it before this grip was laid, about 30 cm low (build 100: the braid's shots aimed at his student's fist, not at the
           carved head). Null where he is not ready */
        fistAt(y) { const P = cast.pho; if (!P || !P.ready) return null; const to = FLIFT.on ? FLIFT.to : 0;
          const v = new THREE.Vector3(STAFF.fist[0] + (FLIFT.on ? to * PLANT_D[0] + (FLIFT.dx || 0) * (1 - to) : 0),
                                      (y - STICK_Y) + STICK_Y * Math.cos(STAFF.lean || 0) + 0.004 + (FLIFT.on ? FLIFT.y : 0),
                                      STAFF.fist[2] + (FLIFT.on ? to * PLANT_D[1] : 0));
          P.group.updateWorldMatrix(true, false); P.group.localToWorld(v); return [v.x, v.y, v.z]; },
        on() { GRIP_ON = true; if (typeof STICK5 === 'object') { STICK5.off = null; if (STICK5.who === 'pho' && cast.pho && cast.pho.ready) STICK5.inHand(cast.pho); } return true; },
        report() { return G ? JSON.parse(JSON.stringify(G.report)) : (failed ? 'failed' : null); },
        k() { return k; },
        /* (R41, a probe's: the elbow's swing this frame (degrees), the wrist's measures it left and those at no swing; and the
           swing switched off and on, so the same frame can be read both ways) */
        swing(on) { if (on != null) SWING_ON = !!on; return { on: SWING_ON, last: swingLast ? JSON.parse(JSON.stringify(swingLast)) : null, held: wristHeld }; },
        /* (a probe's: each finger's joints as DRAWN, in the plane the solve worked in (cm: along the finger's rest line, toward
           the back of his hand, and out of the plane), beside the joints it meant, and each one's distance from the shaft's
           circle there (the finger's own thickness on the wood): a solve that is laid as it was meant reads the same twice) */
        diag() { const P = cast.pho; if (!G || !G.plane || !P || !P.ready) return null; const As = armsOf(P), a = As && As.R; if (!a) return null;
          a.hand.updateWorldMatrix(true, true); const inv = new THREE.Matrix4().copy(a.hand.matrixWorld).invert(), cm = (v) => +(v * G.s * 100).toFixed(2), out = { s: G.s };
          for (const nm in G.plane) { const D = G.plane[nm], drawn = G.chains[nm].map(b => b.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv));
            out[nm] = { rho: cm(D.rho), c: D.c.map(cm), l: D.l.map(cm), th0: D.th0.map(t => +(t / D2R).toFixed(1)),
              j: drawn.map((q, i) => { const r = q.clone().sub(D.P0), x = r.dot(D.x3), y = r.dot(D.y3), z = r.dot(D.w), p = D.pred[i];
                return { at: [cm(x), cm(y), cm(z)], want: [cm(p[0]), cm(p[1])], off: cm(Math.hypot(x - D.c[0], y - D.c[1]) - D.rho), wantOff: cm(Math.hypot(p[0] - D.c[0], p[1] - D.c[1]) - D.rho) }; }) }; }
          /* (the thumb: each joint drawn against its target, both as far from the shaft's line as they stand, less its circle) */
          if (G.thumbAt) { const T = G.thumbAt, ofl = (q) => { const r = q.clone().sub(T.cs); r.addScaledVector(G.A, -r.dot(G.A)); return cm(r.length() - T.rho); };
            const drawn = G.chains.Thumb.map(b => b.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv));
            out.Thumb = { rho: cm(T.rho), j: drawn.map((q, i) => ({ miss: cm(q.distanceTo(T.tg[i])), off: ofl(q), wantOff: ofl(T.tg[i]) })) }; }
          /* (R39: the old end site that carries his middle fingertip, against that finger's end: as near closed as open) */
          { const e = boneOf(P, 'RightHandEnd'), m4 = boneOf(P, 'RightHandMiddle4');
            if (e && m4) { out.endGap = +(e.getWorldPosition(new THREE.Vector3()).distanceTo(m4.getWorldPosition(new THREE.Vector3())) * 100).toFixed(2); out.endParent = e.parent && e.parent.name; } }
          return out; },
        /* the turn the stick stands at when the Naga's film plants it: as his hand held it (the Naga's head where his knuckles
           face, STAFF.out from his front), so nothing turns as it leaves his hand; his heading as before with the grip off */
        plantYaw(ry) { return GRIP_ON ? ry + Math.PI / 2 - STAFF.out : ry; },
        /* (R129: the Naga's film's own lift, strike and hold of the stick in his hand (FLIFT); null gives it back) */
        film(o) { if (!o) { FLIFT.on = false; FLIFT.y = 0; FLIFT.to = 0; FLIFT.hold = false; FLIFT.k = null; FLIFT.dx = 0; FLIFT.pole = null; FLIFT.noSwing = false; return null; }
          Object.assign(FLIFT, o); FLIFT.on = true; return FLIFT; },
        plantD() { return PLANT_D.slice(); },
        /* where the stick's foot stands, in the world, while his hand holds it (the gold's wheel goes out from it: the rules'
           ph.strike); null with the grip off or the stick not in his hand */
        footAt(out) { const g = things.nagaStaff, P = cast.pho;
          if (!GRIP_ON || !(k > 0.5) || !g || !P || typeof STICK5 !== 'object' || STICK5.who !== 'pho') return null;
          g.updateWorldMatrix(true, false); return out.set(STICK_C[0], 0, STICK_C[1]).applyMatrix4(g.matrixWorld); },
        /* (a probe's: the act's move at this moment, as staffLay reads it) */
        move() { const P = cast.pho; if (!P || !P.ready) return null; const m = moveOf(P);
          return { take: m.take, u: +m.u.toFixed(3), w: +m.w.toFixed(3), x: +m.x.toFixed(3), y: +m.y.toFixed(3), z: +m.z.toFixed(3), tip: +(m.tip / D2R).toFixed(1), lean: +(m.lean / D2R).toFixed(1) }; },
        /* (a probe's: another slope across his palm, place of his fist, side of his elbow or lean of the stick tried, the
           solve made again and the stick laid again; nothing calls it in play) */
        tune(o = {}) { if (o.tilt != null) TILT = o.tilt * D2R; if (o.fist) STAFF.fist = o.fist.slice(); if (o.pole) STAFF.pole = o.pole.slice(); if (o.lean != null) STAFF.lean = o.lean * D2R;
          if (o.stickY != null) STICK_Y = +o.stickY; if (o.thumbR != null) THUMB_R = +o.thumbR; if (o.back != null) BACK = +o.back; if (o.palm != null) PALM = +o.palm;
          if (o.out != null) STAFF.out = o.out * D2R;
          if (o.stickR != null) STICK_R = +o.stickR; if (o.fingR != null) FING_R = +o.fingR; if (o.gap != null) GAP = +o.gap;
          if (o.byH != null) BYH = !!o.byH; if (o.fgap) FGAP = Object.assign({}, o.fgap); if (o.clear) Object.assign(CLEAR, o.clear);
          /* (an act's keys tried: { take: [[moment, out, up, on, tip, lean, shape], ...] }) */
          if (o.moves) for (const nm in o.moves) if (MOVES[nm]) MOVES[nm].keys = o.moves[nm];
          if (o.plantAt) PLANT_AT.splice(0, 2, +o.plantAt[0], +o.plantAt[1]);
          if (o.fist || o.out != null || o.plantAt) plantKeys();
          G = null; failed = false; wroteQ = null; wroteArm = null;
          if (typeof STICK5 === 'object') { STICK5.off = null; if (STICK5.who === 'pho' && cast.pho && cast.pho.ready) STICK5.inHand(cast.pho); }
          return { tilt: +(TILT / D2R).toFixed(1), fist: STAFF.fist, pole: STAFF.pole, lean: +((STAFF.lean || 0) / D2R).toFixed(1), stickY: STICK_Y, thumbR: THUMB_R, back: BACK, palm: PALM, out: +(STAFF.out / D2R).toFixed(1),
                   stickR: STICK_R, fingR: FING_R, gap: GAP, byH: BYH, fgap: FGAP }; }
      };
    })();
    if (typeof STICK5 === 'object') { STICK5.grip = PHOGRIP5;
      /* (planted where his strike brought it down, at the turn his hand held it: the film's place, the grip's turn) */
      const plant0 = STICK5.plant; STICK5.plant = function (x, z, ry = 0) { return plant0.call(this, x, z, PHOGRIP5.plantYaw(ry)); }; }
