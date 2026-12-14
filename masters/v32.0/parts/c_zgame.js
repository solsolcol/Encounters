    /* ================================================================ THE WAY BACK: THE CHAPTER'S GAME (masters/v32.0/parts/
       c_zgame.js; the plan's 9.3; his R8 to R37 of docs/V32.0-E5C4-PLAN.md). AN ON-RAILS GAME THROUGH HIS OWN EYES, in the
       manner of the genre he picked (R13, R18), made this chapter's own (R23: no gun: THE GOLDEN BREATH):
         - THE WALK keeps moving forward on a rail (R32, R34): the engine's eighty-ninth seam carries his eyes down the
           footway at a walking pace with a walker's bob (R33); the nine follow him by themselves (c_play.js folTick);
         - HIS EYES are up by themselves. EYES DOWN (the seam's hold: a button under the left thumb, Space) drops them to
           the road: a ghost cannot touch him while they are down, and his chant gives his breath back;
         - A TAP where it should go (a click) sends THE GOLDEN BREATH there: five marks, one a tap;
         - WHAT COMES DOWN THE ROAD are the region's own ghosts (R24). Each wears a ring: white while it is only there,
           amber as it comes for him, RED and closing as it strikes. Clear it first, or drop his eyes at that instant.
       THIS FILE SO FAR IS THE GAME'S FIRST SLICE (the tracker's M6b): the rail from lamp B to lamp A, the hold, the breath,
       the rings, the pocong (it hops, leans back, throws itself; thrown back by the breath it breaks up in gold), the
       scare. The other kinds, the stretches as the plan's 9.3.3 writes them, the nine's nerve, CHANT ALOUD, the ranks, the
       tree, the voices and every sound are built on it next. THE OLD GAME (c_play.js "PLAY 3") stays dormant behind
       RAILS54 until this one plays through, and is then taken out whole.
       Every state here is a function of the mode's own clock (kit.rails' t), so its slow motion slows all of it and a
       menu, a window or a hidden tab stands all of it still. */
    const RAILS54 = !!(ctx.kit && ctx.kit.rails);
    const RW = { pace: 0.92, from: RS.lampB - 0.5, to: RS.lampA - 1.0, eye: EYE - 0.03, downPitch: -0.95, upPitch: -0.03, downSecs: 0.15, upSecs: 0.2,
                 breath: 5, refill: 0.3, reach: 18, grace: 0.22, lookMax: 0.62, lookRate: 1.5,
                 hopUp: 0.55, hopDown: 0.38, hopLen: 1.15, hopY: 0.34, tellAt: 2.5, tell: 0.85, tellFast: 0.42, strike: 0.2, back: 0.65,
                 hitSanity: -7, throughNerve: 0.12 };
    const RG = { on: false, run: 0, t: 0, s: 0, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: 5, refT: 0, kick: 0, kickT: -9, yawOff: 0, pitchAim: 0,
                 clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, said: 0, wave: 0, q: 977, ghosts: [], fx: [], marks: [] };
    const rgRnd = () => ((RG.q = (RG.q * 9301 + 49297) % 233280) / 233280);
    const rgEase = (u) => u * u * (3 - 2 * u), rg01 = (v) => Math.max(0, Math.min(1, v));

    /* ---------------------------------------------------------------- the ghosts' bodies, made once under the curtain (the
       pocong is a thing: a bound column moved whole; nothing of it is rigged: masters/v32.0/people/RECORD.md section 7) */
    const POCONGS = [];
    for (let i = 0; i < 4; i++) {
      const g = stand('w54pocong', 0, -40, 0, 0, { done(m) { m.traverse(q => { if (q.isMesh) { q.frustumCulled = false; for (const mm of [].concat(q.material)) { mm.transparent = true; mm.depthWrite = true; } } }); } });
      g.visible = false; POCONGS.push({ kind: 'pocong', g, on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, fast: false, from: [0, 0, 0], to: [0, 0, 0], hop: 0 });
    }
    function ghostFade(G, k) { G.fade = k; const m = G.g.userData.model; if (!m) return; m.traverse(q => { if (q.isMesh) for (const mm of [].concat(q.material)) mm.opacity = k; }); }
    function ghostPlace(G) {
      const [x, z] = roadPos(G.s, G.d), ex = yaw.position.x, ez = yaw.position.z;
      G.g.position.set(x, G.y, z); G.g.rotation.set(G.lean, Math.atan2(ex - x, ez - z), 0, 'YXZ');
    }
    function ghostSpawn(s, d, fast) {
      const G = POCONGS.find(p => !p.on); if (!G) return null;
      Object.assign(G, { on: true, st: 'come', t: 0, s, d, y: 0, lean: 0, fast: !!fast, hop: 0 });
      ghostFade(G, 1); G.g.visible = true; ghostPlace(G); RG.ghosts.push(G);
      return G;
    }
    function ghostGone(G) { G.on = false; G.st = 'off'; G.g.visible = false; G.g.position.y = -40; const i = RG.ghosts.indexOf(G); if (i >= 0) RG.ghosts.splice(i, 1); }
    /* how far ahead of him on the road a ghost stands (he walks toward the smaller s) */
    const ghostGap = (G) => RG.s - G.s;

    /* ---------------------------------------------------------------- the golden breath, seen: a burst where it lands and a
       quick streak up to it from under his eyes (no hand, no thing in a hand: R17, R23). Two small textures, drawn once */
    const rgTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
      g.addColorStop(0, 'rgba(255,246,214,1)'); g.addColorStop(0.25, 'rgba(255,214,120,0.85)'); g.addColorStop(0.6, 'rgba(232,160,48,0.3)'); g.addColorStop(1, 'rgba(200,120,20,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const BURSTS = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.SpriteMaterial({ map: rgTex, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, fog: false, opacity: 0 }); mats.push(m);
      const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 9; world.add(sp); BURSTS.push({ sp, t0: -9, size: 1, life: 0.4, drift: [0, 0, 0] });
    }
    function burstAt(p, size, life, drift) {
      const B = BURSTS.reduce((a, b) => (a.t0 <= b.t0 ? a : b));
      B.t0 = RG.t; B.size = size; B.life = life; B.drift = drift || [0, 0.25, 0]; B.sp.position.set(p[0], p[1], p[2]); B.sp.visible = true;
    }
    function burstTick() {
      for (const B of BURSTS) { if (!B.sp.visible) continue; const u = (RG.t - B.t0) / B.life;
        if (u >= 1 || u < 0) { B.sp.visible = false; B.sp.material.opacity = 0; continue; }
        const k = 0.35 + 0.65 * rgEase(Math.min(1, u * 1.6)); B.sp.scale.setScalar(B.size * k); B.sp.material.opacity = (1 - u) * (1 - u);
        B.sp.position.x += B.drift[0] * 0.016; B.sp.position.y += B.drift[1] * 0.016; B.sp.position.z += B.drift[2] * 0.016; }
    }

    /* ---------------------------------------------------------------- a tap: his breath goes where it was pointed. The
       nearest ghost whose body the ray passes (a hand-span's grace round it) is thrown back; a miss still spends the mark */
    function rayToGhost(r, G) {
      const [gx, gz] = [G.g.position.x, G.g.position.z], o = r.origin, d = r.dir, y0 = G.y + 0.2, y1 = G.y + 1.72;
      /* the closest approach of the ray to the body's standing line, taken at a few heights of it (a short line: enough) */
      let best = 1e9, at = 0;
      for (let i = 0; i <= 6; i++) { const py = y0 + (y1 - y0) * i / 6, vx = gx - o[0], vy = py - o[1], vz = gz - o[2], t = vx * d[0] + vy * d[1] + vz * d[2];
        if (t < 0.4 || t > RW.reach) continue; const dx = vx - d[0] * t, dy = vy - d[1] * t, dz = vz - d[2] * t, dd = Math.hypot(dx, dy, dz); if (dd < best) { best = dd; at = t; } }
      return { miss: best, at };
    }
    function breathAt(r) {
      if (!RG.on || RG.ended) return;
      RG.taps++;
      if (RG.downK > 0.5) { rgSay(W.rgLift, 'lift54'); return; }
      if (RG.breath <= 0) { rgSay(W.rgNoBreath, 'nobr54'); if (kit && kit.buzz) kit.buzz([30]); return; }
      RG.breath--; RG.refT = 0;
      let hit = null, hb = null;
      for (const G of RG.ghosts) { if (G.st !== 'come' && G.st !== 'tell' && G.st !== 'strike') continue; const q = rayToGhost(r, G); if (q.miss < 0.42 + RW.grace && (!hb || q.at < hb.at)) { hit = G; hb = q; } }
      const o = r.origin, d = r.dir, far = hit ? hb.at : 9, p = [o[0] + d[0] * far, o[1] + d[1] * far, o[2] + d[2] * far];
      burstAt([o[0] + d[0] * 1.1, o[1] - 0.16 + d[1] * 1.1, o[2] + d[2] * 1.1], 0.5, 0.22, [d[0] * 6, d[1] * 6, d[2] * 6]);
      burstAt(p, hit ? 2.3 : 1.1, hit ? 0.5 : 0.3, [0, 0.4, 0]);
      sfx54('u54breath', 0.9, 0);
      if (!hit) { RG.misses++; return; }
      const perfect = hit.st === 'tell' || hit.st === 'strike';
      hit.st = 'back'; hit.t = 0; hit.from = [hit.s, hit.d, hit.y]; hit.to = [hit.s - (3.2 + rgRnd()), hit.d + (rgRnd() - 0.5) * 1.6, 0.5];
      RG.clears++; if (kit && kit.buzz) kit.buzz(perfect ? [20, 30, 60] : [25]);
      sfx54('u54pocback', 0.85, 0);
      if (perfect && kit && kit.pop) kit.pop(W.rgPerfect, { at: [p[0], p[1] + 0.5, p[2]], tone: 'gold', secs: 0.9, key: 'perf54' });
    }
    let rgSaidAt = -9;
    function rgSay(text, key) { if (kit && kit.pop && RG.t - rgSaidAt > 1.6) { rgSaidAt = RG.t; kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.5, key }); } }

    /* ---------------------------------------------------------------- a pocong's whole life, on the game's clock */
    function pocongTick(G, dt) {
      G.t += dt;
      if (G.st === 'come') {
        /* hop, land, wait, hop: the bundle rises and comes down a stride nearer; it leans into each hop */
        const per = RW.hopUp + RW.hopDown, k = G.fast ? 1.5 : 1, u = (G.t * k) % per, air = u < RW.hopUp, a = air ? u / RW.hopUp : 0;
        if (air) { G.s += (RW.hopLen / RW.hopUp) * k * dt; G.y = RW.hopY * Math.sin(Math.PI * a); G.lean = 0.16 * Math.sin(Math.PI * a); }
        else { if (G.y > 0) sfx54('u54pochop', 0.7, 0); G.y = 0; G.lean = 0; }
        if (ghostGap(G) < RW.tellAt && !air) { G.st = 'tell'; G.t = 0; G.y = 0; sfx54('u54poctell', 0.9, 0); }
      } else if (G.st === 'tell') {
        /* it draws itself back before it throws itself: the red ring closes over exactly this long */
        const T = G.fast ? RW.tellFast : RW.tell, u = rg01(G.t / T); G.lean = -0.3 * rgEase(u); G.y = 0.02 * Math.sin(G.t * 40);
        if (u >= 1) { G.st = 'strike'; G.t = 0; G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'strike') {
        /* it throws itself at his face: over in a fifth of a second */
        const u = rg01(G.t / RW.strike), e = u * u; G.s = G.from[0] + (RG.s - 0.55 - G.from[0]) * e; G.d = G.from[1] + (RG.d - G.from[1]) * e; G.y = 0.28 * Math.sin(Math.PI * u) + 0.1 * e; G.lean = 0.5 * e;
        if (u >= 1) { if (RG.downK > 0.6) { passThrough(G); } else { scare(G); } }
      } else if (G.st === 'back') {
        /* thrown back by the breath: up and away from him, turning over, breaking up in gold */
        const u = rg01(G.t / RW.back), e = 1 - (1 - u) * (1 - u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e;
        G.y = G.from[2] + 1.1 * Math.sin(Math.PI * Math.min(1, u * 1.1)) * (1 - 0.4 * u); G.lean = -1.5 * e; ghostFade(G, 1 - rgEase(rg01((u - 0.35) / 0.65)));
        if (u > 0.35 && !G.popped) { G.popped = true; const p = G.g.position; burstAt([p.x, p.y + 0.9, p.z], 2.6, 0.6, [0, 0.9, 0]); }
        if (u >= 1) { G.popped = false; ghostGone(G); return; }
      } else if (G.st === 'through') {
        /* it went through him, cold: behind him now, fading; what was not cleared falls on the nine */
        const u = rg01(G.t / 0.5); G.s += 6 * dt; ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; }
      }
      ghostPlace(G);
    }
    function passThrough(G) {
      RG.through++; G.st = 'through'; G.t = 0;
      if (kit && kit.chill) kit.chill(0.55, { secs: 0.08 }); after(0.5, () => { if (kit && kit.chill) kit.chill(0, { secs: 0.7 }); });
      sfx54('u54cold', 0.8, 0);
    }
    function scare(G) {
      RG.hits++; RG.kick = 1; RG.kickT = RG.t; G.st = 'through'; G.t = 0;
      if (kit && kit.edge) { kit.edge({ color: [190, 24, 24], k: 0.85, secs: 0.04 }); after(0.35, () => { if (kit && kit.edge) kit.edge({ color: [190, 24, 24], k: 0, secs: 0.5 }); }); }
      if (kit && kit.buzz) kit.buzz([90, 40, 180]);
      if (kit && kit.award) kit.award('sanity', RW.hitSanity, { minigame: true });
      sfx54('u54scare', 1, 0);
    }

    /* ---------------------------------------------------------------- what the engine asks every frame: where his eyes
       are and how they look. He walks the footway toward the village; the lens turns a little toward what is coming for him
       (it guides: R32), and falls to the road at his feet while EYES DOWN is held */
    function rgFocus() { let best = null; for (const G of RG.ghosts) { if (G.st === 'back' || G.st === 'through') continue; const gp = ghostGap(G); if (gp > 0.3 && gp < 16 && (!best || gp < ghostGap(best))) best = G; } return best; }
    function rgPose(t, dt) {
      /* (faceOut turns a BODY, which faces +z, toward the village; the lens looks down -z, so its turn is that and a half turn: v5.0) */
      const [x, z] = roadPos(RG.s, RG.d), face = faceOut(RG.s) + Math.PI, F = rgFocus();
      let wantYaw = 0, wantPitch = RW.upPitch;
      if (F) { const p = F.g.position, bearing = Math.atan2(-(p.x - x), -(p.z - z)); let off = bearing - face; while (off > Math.PI) off -= 2 * Math.PI; while (off < -Math.PI) off += 2 * Math.PI;
        wantYaw = Math.max(-RW.lookMax, Math.min(RW.lookMax, off)) * 0.8;
        const dist = Math.hypot(p.x - x, p.z - z); wantPitch = Math.max(-0.3, Math.min(0.2, Math.atan2((p.y + 1.25) - RW.eye, Math.max(0.6, dist)))); }
      const st = RW.lookRate * dt; RG.yawOff += Math.max(-st, Math.min(st, wantYaw - RG.yawOff)); RG.pitchAim += Math.max(-st, Math.min(st, wantPitch - RG.pitchAim));
      const dk = rgEase(RG.downK), bob = Math.sin(RG.dist * (2 * Math.PI / 0.74)) * 0.022 * Math.min(1, RG.v / 0.6), sway = Math.sin(RG.dist * (Math.PI / 0.74)) * 0.012;
      const ku = (RG.t - RG.kickT) / 0.5, kick = ku >= 0 && ku < 1 ? (1 - ku) * (1 - ku) : 0;
      const portrait = innerHeight > innerWidth;
      return { x: x + sway * Math.cos(face), y: RW.eye + bob, z: z - sway * Math.sin(face), yaw: face + RG.yawOff * (1 - dk),
               pitch: RG.pitchAim * (1 - dk) + RW.downPitch * dk + kick * 0.22, roll: kick * 0.09 * Math.sin(ku * 26), fov: portrait ? 70 : 60 };
    }
    /* the rings over what is coming, and his breath's five marks round the hold (the seam's canvas) */
    function rgMarks() {
      const L = RG.marks; L.length = 0;
      for (const G of RG.ghosts) { if (G.st === 'back' || G.st === 'through') continue; const p = G.g.position, at = [p.x, p.y + 1.15, p.z], gp = ghostGap(G);
        if (G.st === 'tell' || G.st === 'strike') { const u = G.st === 'strike' ? 1 : rg01(G.t / (G.fast ? RW.tellFast : RW.tell));
          L.push({ at, rm: 0.95 - 0.8 * u, color: '#ff3a2c', w: 4, a: 0.95 }); L.push({ at, rm: 0.16, color: '#ff3a2c', w: 2, a: 0.9, fill: 0.5 }); }
        else L.push({ at, rm: 0.55, color: gp < 7 ? '#ffb347' : '#ffffff', w: gp < 7 ? 3 : 2, a: gp < 7 ? 0.9 : 0.55 }); }
      const S = kit.railsState(), H = S && S.holdAt;
      if (H) for (let i = 0; i < RW.breath; i++) { const a = (-150 + 30 * i) * Math.PI / 180, R = H[2] + 20, on = i < RG.breath;
        L.push({ sx: (H[0] + R * Math.cos(a)) / innerWidth, sy: (H[1] + R * Math.sin(a)) / innerHeight, r: 7, color: '#ffe08a', w: 2, a: on ? 1 : 0.35, fill: on ? 1 : 0 }); }
      kit.railsMarks(L);
    }
    /* the waves of this slice: pocongs down the footway ahead, one at first, then in twos; one fast */
    const RG_WAVES = [[1.2, 15, 0.2, false], [9, 14, -0.5, false], [12.5, 16, 0.6, false], [19, 13, 0.0, true], [24, 15, -0.6, false], [26.5, 17, 0.5, false]];
    function rgFrame(t, dt) {
      if (!RG.on || RG.ended) return;
      RG.t = t;
      /* the walk: always forward; it slows to a careful pace while something is drawing back to strike */
      const tense = RG.ghosts.some(G => G.st === 'tell' || G.st === 'strike'), want = tense ? RW.pace * 0.45 : RW.pace;
      RG.v += Math.max(-1.6 * dt, Math.min(1.2 * dt, want - RG.v)); RG.s -= RG.v * dt; RG.dist += RG.v * dt;
      RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs));
      if (RG.held && RG.breath < RW.breath) { RG.refT += dt; if (RG.refT >= RW.refill) { RG.refT -= RW.refill; RG.breath++; sfx54('u54refill', 0.5, 0); } }
      while (RG.wave < RG_WAVES.length && t >= RG_WAVES[RG.wave][0]) { const w = RG_WAVES[RG.wave++]; if (RG.s - w[1] > RW.to + 2) ghostSpawn(RG.s - w[1], w[2], w[3]); }
      for (const G of RG.ghosts.slice()) pocongTick(G, dt);
      burstTick(); rgMarks();
      const act = RG.ghosts.some(G => G.st === 'come' || G.st === 'tell' || G.st === 'strike');
      if (kit) kit.objective(RG.downK > 0.5 ? W.rgChant : act ? W.rgBlow : W.rgKeep, { complete: false });
      if (RG.s <= RW.to && !act) rgEnd();
    }
    function railsBegin(place = true) {
      phase = 'back'; play.busy = true; lookAt0('ROAD'); warm('back');
      worldPhase('back'); folSet(LINE.back, RW.from + 2.4, 1); leadSet(RW.from, -1);
      for (const G of RG.ghosts.slice()) ghostGone(G);
      Object.assign(RG, { on: true, run: play.run, t: 0, s: RW.from, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: RW.breath, refT: 0, kick: 0, kickT: -9, yawOff: 0, pitchAim: RW.upPitch,
                          clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, wave: 0, q: 977 });
      rgSaidAt = -9;
      if (visOpen() && kit && kit.vision) kit.vision(false);
      if (kit && kit.losePoint) kit.losePoint();
      const ok = kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt, hold: { label: W.rgHold, key: 'Space', onChange(down) { RG.held = down; sfx54(down ? 'u54eyesdn' : 'u54eyesup', 0.6, 0); } } });
      if (!ok) { console.warn('e5c4: the rails would not open (state ' + getState() + ')'); RG.on = false; }
      play.busy = false;
    }
    function rgEnd() {
      RG.ended = true;
      if (kit) { kit.railsMarks(null); kit.rails(null); kit.objective(null); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; }
      if (kit && kit.conduct) kit.conduct(W.rgLine.replace('{n}', String(RG.clears)).replace('{h}', String(RG.hits)));
      RG.on = false;
      gameEnd();
    }
    function railsStop() {
      if (kit && kit.railsState && kit.railsState().on) { kit.railsMarks(null); kit.rails(null, { back: true }); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      RG.on = false; RG.ended = false; RG.held = false; RG.downK = 0;
    }
    const railsSnap = () => ({ on: RG.on, t: +RG.t.toFixed(2), s: +RG.s.toFixed(2), v: +RG.v.toFixed(2), held: RG.held, down: +RG.downK.toFixed(2), breath: RG.breath, clears: RG.clears, hits: RG.hits,
                               through: RG.through, taps: RG.taps, misses: RG.misses, wave: RG.wave, ended: RG.ended,
                               ghosts: RG.ghosts.map(G => [G.st, +ghostGap(G).toFixed(2), +G.d.toFixed(2), +G.y.toFixed(2), +G.fade.toFixed(2), G.g.position.toArray().map(v => +v.toFixed(2))]) });
