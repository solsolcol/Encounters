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
       THIS FILE SO FAR (the tracker's M6b): the rail from the stair's foot down the long stretch to lamp B (the road
       grown, 14 Dec 2026: 126 m of it; the tree's own stretch comes with M6b.4), the hold, the breath, the rings, the scare,
       and THE FOUR KINDS: the pocong (it hops, leans back, throws itself); the headless soldiers (a file of three
       marching up the footway, each breaking ranks in turn to run at him and seize him); the pontianak (she hangs high
       ahead, then dives at his face: one breath turns her back, a second, or one as she strikes, breaks her up); the
       lady in red (she stands on the path and is only ever nearer when his eyes come back up: three breaths). The
       stretches as the plan's 9.3.3 writes them, the nine's nerve, CHANT ALOUD, the ranks, the tree, the voices and
       every sound are built on it next. THE OLD GAME (c_play.js "PLAY 3") stays dormant behind
       RAILS54 until this one plays through, and is then taken out whole.
       Every state here is a function of the mode's own clock (kit.rails' t), so its slow motion slows all of it and a
       menu, a window or a hidden tab stands all of it still. */
    const RAILS54 = !!(ctx.kit && ctx.kit.rails);
    const RW = { pace: 0.92, from: RS.stair - 5, to: RS.tree + 7, eye: EYE - 0.03, downPitch: -0.95, upPitch: -0.03, downSecs: 0.15, upSecs: 0.2,
                 breath: 5, refill: 0.3, reach: 18, grace: 0.22, lookMax: 0.62, lookRate: 1.5,
                 hopUp: 0.55, hopDown: 0.38, hopLen: 1.15, hopY: 0.34, tellAt: 2.5, tell: 0.85, tellFast: 0.42, strike: 0.2, back: 0.65,
                 hitSanity: -7, throughNerve: 0.12,
                 /* the soldiers: a file's march, the run, where he seizes; the pontianak's dive; the lady's steps */
                 march: 1.05, run: 4.2, chargeAt: 9.5, grabAt: 2.0, grab: 0.36, fall: 1.0,
                 /* WHERE A STRIKE ENDS, by measure (tools/probes/e5c4takeread.mjs: each take's head, hips and hands in
                    the body's own frame): the HEAD brought [metres ahead of the lens, metres under his eye line]. The
                    pocong's face stands 1.54 up its bundle and 0.11 ahead of its middle; the soldier's Grab is laid from
                    0.9 to 1.35 s of the take (his hands rise and close: both end 1.21 m ahead of his own spot, 42 degrees
                    to his left: he is turned by that, so they close on the lens) */
                 face: { pocong: [0.42, 0.04], soldier: [0.9, 0.05], pontianak: [0.5, 0.13], redlady: [0.5, 0.03] },
                 pocFace: [1.54, 0.11], pocLean: 0.32, grabT: [0.9, 1.35], ladyTell: 0.9, ladyTellT: [0.2, 1.05], ladyStrikeT: [1.05, 1.4], ladyStrike: 0.25,
                 hang: [15, 3.4, 3.1], dive: 1.3, diveTell: 0.8, diveFast: 0.75, diveTellFast: 0.42, reel: 0.9, passes: 3,
                 ladyAt: 13, ladyStep: 5.5, ladyNear: 1.8, ladyPush: 4.2, ladyHp: 3 };
    /* THE GAME'S SECOND SET OF NUMBERS (the plan's 9.3.1, 9.3.3, 9.3.5): the nine's nerve (what runs it down and what
       gives it back; when it is empty one of them stops, and at four the stretch is lost); the tree's look (how long its
       ring gives, how long his eyes must stay down after it, what being seen costs); CHANT ALOUD (how many clean clears
       fill it); the look back over his shoulder; and WHERE EACH STRETCH BEGINS on the grown road (s falls as he walks:
       the stair's foot, the bend, the lamp that dies, the banana clumps under the dead lamp, under the limb; the last
       number is the rail's end, seven metres short of the tree) */
    const RN = { drain: 0.016, through: 0.14, clear: 0.035, perfect: 0.07, hit: 0.06, stretch: 0.25, breakTo: 0.5, maxBroken: 4, faintAt: 4,
                 lookWarn: 1.25, lookWarnFast: 0.62, lookHold: 0.7, lookSanity: -12, lookNerve: 0.2,
                 chantPer: 0.07, chantPerfect: 0.14, glance: 1.5, glanceYaw: 2.5, hurry: 1.65 };
    const RST = [RS.stair - 5, RS.lampLast + 5.5, 236.5, 212, 178, RS.tree + 7];
    const NINE54 = ['Mei Ling', 'Uncle Benny', 'Auntie Rose', 'Jason'];        // who stops, in this order, by the names the player was told
    const RG = { on: false, run: 0, t: 0, s: 0, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: 5, refT: 0, kick: 0, kickT: -9, yawOff: 0, pitchAim: 0,
                 clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, said: 0, wave: 0, q: 977, ghosts: [], fx: [], marks: [], frozen: false, only: null,
                 redT: -9, redK: 0, coldT: -9, coldK: 0,
                 stg: 0, stDone: false, called: false, nerve: 1, broken: 0, chant: 0, chantShown: false, streak: 0, perfects: 0, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                 failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0, ranks: [] };
    const rgRnd = () => ((RG.q = (RG.q * 9301 + 49297) % 233280) / 233280);
    const rgEase = (u) => u * u * (3 - 2 * u), rg01 = (v) => Math.max(0, Math.min(1, v));

    /* ---------------------------------------------------------------- the ghosts' bodies, made once under the curtain (the
       pocong is a thing: a bound column moved whole; nothing of it is rigged: masters/v32.0/people/RECORD.md section 7) */
    const POCONGS = [];
    for (let i = 0; i < 4; i++) {
      const g = stand('w54pocong', 0, -40, 0, 0, { done(m) { m.traverse(q => { if (q.isMesh) { q.frustumCulled = false; for (const mm of [].concat(q.material)) { mm.transparent = true; mm.depthWrite = true; } } }); } });
      g.visible = false; POCONGS.push({ kind: 'pocong', id: 'p' + i, g, on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, fast: false, from: [0, 0, 0], to: [0, 0, 0], hop: 0 });
    }
    /* THE THREE THAT ARE PEOPLE of the chapter's own machinery (c_cast.js mkPerson; their files: masters/v32.0/people/
       ghosts.sh): each ONE BODY a copy, its take laid at an exact moment by pose() from the game's own clock (P.rate 0: the
       machinery's own step never runs it on), so slow motion slows it and a frame is one picture. No hand of any is bent
       by code (P.ht null). The soldier's far body is his 12,000 file, drawn by the machinery past its own distance */
    function ghostPerson(key, take, skins) {
      const P = mkPerson(key, 0, 0, 0, { y: 0, take, skins: skins || false, noBlob: true, pace: true });
      P.ht = null; P.rate = 0; P.stillTalk = true; P.hidden = true; P.group.visible = false;
      return P;
    }
    const SOLDIERS = []; for (let i = 0; i < 3; i++) SOLDIERS.push({ kind: 'soldier', id: 's' + i, P: ghostPerson('p54gsoldier', 'Walking', { 2: 'p54gsoldierfar' }), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, rank: i, g0: 0, from: [0, 0, 0], to: [0, 0, 0], walked: 0 });
    const PONTI = { kind: 'pontianak', id: 'pt', P: ghostPerson('p54gpontianak', 'Float'), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, pass: 0, hp: 2, side: 1, from: [0, 0, 0], to: [0, 0, 0] };
    const LADY = { kind: 'redlady', id: 'ld', P: ghostPerson('p54gredlady', 'Walking'), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, hp: 3, gap: 0, from: [0, 0, 0], to: [0, 0, 0] };
    const _zgA = new THREE.Vector3(), _zgB = new THREE.Vector3();
    /* a copy's own paint, made its own the first time it is faded (a clone shares its materials: v9.1) */
    function ghostPaint(G) { const out = []; G.P.group.traverse(q => { if (!q.isMesh) return;
      if (!q.userData.own54) { q.material = Array.isArray(q.material) ? q.material.map(m => m.clone()) : q.material.clone(); q.userData.own54 = 1; for (const m of [].concat(q.material)) { m.transparent = true; mats.push(m); } }
      for (const m of [].concat(q.material)) out.push(m); }); return out; }
    /* (its paint made its own as the body lands, under the curtain: never at its first fade, in play) */
    for (const G of SOLDIERS.concat([PONTI, LADY])) whenReady(G.P, () => { ghostPaint(G); });
    function ghostFade(G, k) { G.fade = k;
      if (G.P) { if (G.P.ready) for (const m of ghostPaint(G)) m.opacity = k; return; }
      const m = G.g.userData.model; if (!m) return; m.traverse(q => { if (q.isMesh) for (const mm of [].concat(q.material)) mm.opacity = k; }); }
    /* A BODY'S HEAD READ IN THE BODY'S OWN FRAME, as its take has it at this moment (after pose()): how far it leads the
       body's own spot (`lead`), which way that lead points from the body's front (`hdir`, to its left), how high it rides
       (`hy`). A strike is composed on these (headTo, below), so a take that crouches, leans or turns as it lunges still
       brings its face to his */
    function ghMeasure(G) { const P = G.P; if (!P || !P.ready || !P.head) return;
      P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_zgA); P.group.worldToLocal(_zgA);
      G.lead = Math.hypot(_zgA.x, _zgA.z); G.hdir = Math.atan2(_zgA.x, _zgA.z); G.hy = _zgA.y;
      if (P.hips) { P.hips.getWorldPosition(_zgB); P.group.worldToLocal(_zgB); G.hipz = _zgB.z; } }
    /* THE HEAD BROUGHT TO HIS FACE: where a body's spot must stand, at the share `e` of its strike, for its head to end
       `hd` metres ahead of the lens and `drop` under his eye line (it rises off the ground for it where its take is low:
       a ghost comes UP at a face) */
    function headTo(G, e, hd, drop) { const lead = G.lead != null ? G.lead : 0.4, hy = G.hy != null ? G.hy : 1.3;
      G.s = G.from[0] + (RG.s - hd - lead - G.from[0]) * e; G.d = G.from[1] + (RG.d - G.from[1]) * e; G.y = G.from[2] + ((RW.eye - drop - hy) - G.from[2]) * e; }
    /* where a ghost is drawn; the line of its body a breath can land on (c0 to c1); where its ring stands (at); and its
       FACE (what the lens turns to as it strikes): for a body, read from its own head and hips where it is drawn */
    const GH_AT = { soldier: [-0.24, -0.08], pontianak: [-0.1, 0.09], redlady: [-0.2, -0.05] };      // [the ring, the face] from the head joint, metres up
    function ghostPlace(G) {
      const [x, z] = roadPos(G.s, G.d), ex = yaw.position.x, ez = yaw.position.z, ry = Math.atan2(ex - x, ez - z);
      if (!G.c0) { G.c0 = [0, 0, 0]; G.c1 = [0, 0, 0]; G.at = [0, 0, 0]; G.face = [0, 0, 0]; }
      if (G.P) {
        put(G.P, x, z, ry + (G.turn || 0), G.y);
        if (G.P.ready && G.P.head && G.P.hips) { G.P.group.updateWorldMatrix(true, true); G.P.head.getWorldPosition(_zgA); G.P.hips.getWorldPosition(_zgB);
          const A = GH_AT[G.kind];
          G.c1[0] = _zgA.x; G.c1[1] = _zgA.y; G.c1[2] = _zgA.z;
          G.c0[0] = _zgB.x + (_zgB.x - _zgA.x) * 0.9; G.c0[1] = _zgB.y + (_zgB.y - _zgA.y) * 0.9; G.c0[2] = _zgB.z + (_zgB.z - _zgA.z) * 0.9;
          G.at[0] = _zgA.x; G.at[1] = _zgA.y + A[0]; G.at[2] = _zgA.z; G.face[0] = _zgA.x; G.face[1] = _zgA.y + A[1]; G.face[2] = _zgA.z; return; }
        G.c0[0] = x; G.c0[1] = G.y + 0.2; G.c0[2] = z; G.c1[0] = x; G.c1[1] = G.y + 1.45; G.c1[2] = z; G.at[0] = x; G.at[1] = G.y + 1.1; G.at[2] = z; G.face[0] = x; G.face[1] = G.y + 1.4; G.face[2] = z; return;
      }
      G.g.position.set(x, G.y, z); G.g.rotation.set(G.lean, ry, 0, 'YXZ');
      /* (the bundle leans about its foot: its face and its middle go with the lean) */
      const fy = RW.pocFace[0], fz = RW.pocFace[1], sl = Math.sin(G.lean), cl = Math.cos(G.lean), sy = Math.sin(ry), cy = Math.cos(ry);
      const ff = fy * sl + fz * cl, fu = fy * cl - fz * sl, mf = 1.15 * sl, mu = 1.15 * cl;
      G.c0[0] = x; G.c0[1] = G.y + 0.2; G.c0[2] = z; G.c1[0] = x + sy * 1.72 * sl; G.c1[1] = G.y + 1.72 * cl; G.c1[2] = z + cy * 1.72 * sl;
      G.at[0] = x + sy * mf; G.at[1] = G.y + mu; G.at[2] = z + cy * mf; G.face[0] = x + sy * ff; G.face[1] = G.y + fu; G.face[2] = z + cy * ff;
    }
    function ghostShow(G, on) { if (G.P) { G.P.hidden = !on; G.P.group.visible = on && G.P.ready; } else { G.g.visible = on; if (!on) G.g.position.y = -40; } }
    function ghostStart(G, o) { Object.assign(G, { on: true, t: 0, y: 0, lean: 0, turn: 0 }, o); ghostFade(G, 1); ghostShow(G, true); ghostPlace(G); if (!RG.ghosts.includes(G)) RG.ghosts.push(G); return G; }
    /* (a pocong's entrances, the plan's 9.3.2: hopping in down the path; in from the side, `dTo` the line it comes onto;
       up out of the drain or down from the tree's limb, `y0` where it starts and `drop` its lowering; `lying`, a bundle
       in the road that sits up as he reaches it: the first fast one) */
    function ghostSpawn(s, d, fast, o = {}) {
      const G = POCONGS.find(p => !p.on); if (!G) return null;
      const st = o.lying ? 'lie' : o.drop ? 'lower' : o.y0 < 0 ? 'rise' : 'come';
      return ghostStart(G, Object.assign({ st, s, d, fast: !!fast, hop: 0, dTo: null, y0: 0 }, o, o.lying ? { lean: 1.42, y: 0.16 } : o.y0 ? { y: o.y0 } : null));
    }
    /* a file of three soldiers standing in the footway ahead, one behind another; the pontianak hung high to one side;
       the lady in red standing on the path */
    /* (`side` 1: the file comes onto the path from the road's side; the pontianak's `over`: straight down from overhead,
       at her fast pace from the first; the lady may be stood at a place of the road's own: under lamp B) */
    function soldiersSpawn(s, side = 0) { SOLDIERS.forEach((G, i) => { if (!G.on) { const dT = (i % 2 ? 0.22 : -0.22); ghostStart(G, { st: 'rank', s: s - i * 1.25, d: side ? side * (3.4 + i * 0.5) : dT, dTo: dT, rank: i, walked: 0 }); } }); }
    function pontiSpawn(side, over) { if (!PONTI.on) ghostStart(PONTI, { st: 'hang', s: RG.s - (over ? 8 : RW.hang[0]), d: side * RW.hang[1], y: over ? 5.4 : RW.hang[2], pass: over ? 1 : 0, hp: 2, side: side || 1, over: !!over }); }
    function ladySpawn(sAt) { if (!LADY.on) ghostStart(LADY, { st: 'stand', s: sAt != null ? sAt : RG.s - RW.ladyAt, d: 0.25, hp: RW.ladyHp, walked: 0 }); }
    function ghostGone(G) { G.on = false; G.st = 'off'; ghostShow(G, false); const i = RG.ghosts.indexOf(G); if (i >= 0) RG.ghosts.splice(i, 1); }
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
    function burstTick(dt) {
      for (const B of BURSTS) { if (!B.sp.visible) continue; const u = (RG.t - B.t0) / B.life;
        if (u >= 1 || u < 0) { B.sp.visible = false; B.sp.material.opacity = 0; continue; }
        const k = 0.35 + 0.65 * rgEase(Math.min(1, u * 1.6)); B.sp.scale.setScalar(B.size * k); B.sp.material.opacity = (1 - u) * (1 - u);
        B.sp.position.x += B.drift[0] * dt; B.sp.position.y += B.drift[1] * dt; B.sp.position.z += B.drift[2] * dt; }
    }

    /* ---------------------------------------------------------------- a tap: his breath goes where it was pointed. The
       nearest ghost whose body the ray passes (a hand-span's grace round it) is thrown back; a miss still spends the mark */
    function rayToGhost(r, G) {
      const o = r.origin, d = r.dir, a = G.c0, b = G.c1;
      /* the closest approach of the ray to the body's own line (its feet to its head; the flying one's hips to her head),
         taken at a few places along it (a short line: enough) */
      let best = 1e9, at = 0;
      if (a) for (let i = 0; i <= 6; i++) { const k = i / 6, vx = a[0] + (b[0] - a[0]) * k - o[0], vy = a[1] + (b[1] - a[1]) * k - o[1], vz = a[2] + (b[2] - a[2]) * k - o[2], t = vx * d[0] + vy * d[1] + vz * d[2];
        if (t < 0.4 || t > RW.reach) continue; const dx = vx - d[0] * t, dy = vy - d[1] * t, dz = vz - d[2] * t, dd = Math.hypot(dx, dy, dz); if (dd < best) { best = dd; at = t; } }
      return { miss: best, at };
    }
    /* which states of a ghost a breath can land on, and whether it is striking (a breath then is a PERFECT) */
    const GH_OPEN = { pocong: ['come', 'tell', 'strike', 'lie', 'situp', 'rise', 'lower'], soldier: ['rank', 'march', 'halt', 'charge', 'grab'], pontianak: ['hang', 'dive'], redlady: ['stand', 'tell', 'strike'] };
    const ghStriking = (G) => G.st === 'tell' || G.st === 'strike' || G.st === 'grab' || (G.st === 'charge') || (G.st === 'dive' && ghRing(G) > 0);
    function breathAt(r) {
      if (!RG.on || RG.ended) return;
      RG.taps++;
      if (RG.downK > 0.5) { rgSay(W.rgLift, 'lift54'); return; }
      if (RG.breath <= 0) { rgSay(W.rgNoBreath, 'nobr54'); if (kit && kit.buzz) kit.buzz([30]); return; }
      RG.breath--; RG.refT = 0;
      let hit = null, hb = null;
      for (const G of RG.ghosts) { if (!GH_OPEN[G.kind].includes(G.st)) continue; const q = rayToGhost(r, G); if (q.miss < 0.42 + RW.grace && (!hb || q.at < hb.at)) { hit = G; hb = q; } }
      const o = r.origin, d = r.dir, far = hit ? hb.at : 9, p = [o[0] + d[0] * far, o[1] + d[1] * far, o[2] + d[2] * far];
      burstAt([o[0] + d[0] * 1.1, o[1] - 0.16 + d[1] * 1.1, o[2] + d[2] * 1.1], 0.5, 0.22, [d[0] * 6, d[1] * 6, d[2] * 6]);
      burstAt(p, hit ? 2.3 : 1.1, hit ? 0.5 : 0.3, [0, 0.4, 0]);
      sfx54('u54breath', 0.9, 0); RG.tapT = RG.t;
      if (!hit) { RG.misses++; RG.streak = 0; return; }
      const perfect = ghStriking(hit);
      /* what a breath does to each: the pocong and a soldier go at once; the pontianak is turned back by the first and
         broken by the second (or by one as she strikes); the lady in red is pushed back, and broken by her third */
      let gone = true;
      if (hit.kind === 'pontianak' && !perfect && hit.hp > 1) { hit.hp--; gone = false; hit.st = 'reel'; hit.t = 0; hit.from = [hit.s, hit.d, hit.y]; hit.to = [RG.s - RW.hang[0] - 2, -hit.side * RW.hang[1], RW.hang[2] + 0.4]; hit.side = -hit.side; }
      else if (hit.kind === 'redlady' && hit.hp > 1) { hit.hp--; gone = false; hit.st = 'pushed'; hit.t = 0; hit.from = [hit.s, hit.d, 0]; hit.to = [hit.s - RW.ladyPush, hit.d, 0]; }
      else { hit.st = 'back'; hit.t = 0; hit.from = [hit.s, hit.d, hit.y]; hit.to = [hit.s - (3.2 + rgRnd()), hit.d + (rgRnd() - 0.5) * 1.6, 0.5]; }
      if (gone) { RG.clears++; RG.stClears++; RG.streak++; rgNerve(perfect ? RN.perfect : RN.clear); RG.chant = Math.min(1, RG.chant + (perfect ? RN.chantPerfect : RN.chantPer)); }
      /* (a PERFECT is a held instant: the game's clock at a third for a breath: R33) */
      if (perfect) { RG.perfects++; if (kit && kit.railsSlow) { kit.railsSlow(0.3, { secs: 0.05 }); RG.slowT = RG.t + 0.14; } }
      if (kit && kit.buzz) kit.buzz(perfect ? [20, 30, 60] : [25]);
      sfx54(gone ? 'u54pocback' : 'u54reel', 0.85, 0);
      if (perfect && kit && kit.pop) kit.pop(W.rgPerfect, { at: [p[0], p[1] + 0.5, p[2]], tone: 'gold', secs: 0.9, key: 'perf54' });
    }
    let rgSaidAt = -9;
    function rgSay(text, key) { if (kit && kit.pop && RG.t - rgSaidAt > 1.6) { rgSaidAt = RG.t; kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.5, key }); } }

    /* ---------------------------------------------------------------- a pocong's whole life, on the game's clock */
    function pocongTick(G, dt) {
      G.t += dt;
      if (G.st === 'lie') {
        /* a bundle lying across the path, still; it sits up as he reaches it, and it is a fast one */
        G.lean = 1.42; G.y = 0.16; if (ghostGap(G) < 5.4) { G.st = 'situp'; G.t = 0; sfx54('u54poctell', 0.9, 0); }
      } else if (G.st === 'situp') {
        const u = rg01(G.t / 0.42); G.lean = 1.42 * (1 - rgEase(u)); G.y = 0.16 * (1 - u);
        if (u >= 1) { G.st = 'tell'; G.t = 0; G.y = 0; G.fast = true; }
      } else if (G.st === 'rise') {
        /* up out of the drain: straight up from under the coping, then onto the path */
        const u = rg01(G.t / 1.25); G.y = G.y0 * (1 - rgEase(u)); G.lean = 0.1 * Math.sin(G.t * 5) * (1 - u);
        if (u >= 1) { G.st = 'come'; G.t = 0; G.y = 0; }
      } else if (G.st === 'lower') {
        /* lowered from the tree's limb on its own ties, turning a little as it comes */
        const u = rg01(G.t / 2.3); G.y = G.y0 * (1 - rgEase(u)); G.lean = 0.07 * Math.sin(G.t * 2.2);
        if (u >= 1) { G.st = 'come'; G.t = 0; G.y = 0; sfx54('u54pochop', 0.7, 0); }
      } else if (G.st === 'come') {
        /* (one that came in from the side crosses onto the path as it hops) */
        if (G.dTo != null) G.d += Math.max(-1.3 * dt, Math.min(1.3 * dt, G.dTo - G.d));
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
        /* (its FACE ends in front of his: the bundle leans in about its foot and rises a hand, so the face, 1.54 up it,
           stands 0.42 m before the lens just under his eye line: read at 0.96 of the strike, tools/probes/e5c4ghosts.mjs) */
        const u = rg01(G.t / RW.strike), e = u * u, L = -0.3 + (RW.pocLean + 0.3) * e, fy = RW.pocFace[0], fz = RW.pocFace[1];
        const ff = fy * Math.sin(L) + fz * Math.cos(L), fu = fy * Math.cos(L) - fz * Math.sin(L);
        G.s = G.from[0] + (RG.s - RW.face.pocong[0] - ff - G.from[0]) * e; G.d = G.from[1] + (RG.d - G.from[1]) * e;
        G.y = (RW.eye - RW.face.pocong[1] - fu) * e + 0.18 * Math.sin(Math.PI * u); G.lean = L;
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
    /* how far a ghost's red ring has closed, 0 to 1 (0: not red yet) */
    function ghRing(G) {
      if (G.st === 'tell') return rg01(G.t / (G.kind === 'redlady' ? RW.ladyTell : G.fast ? RW.tellFast : RW.tell));
      if (G.st === 'strike' || G.st === 'grab') return 1;
      if (G.st === 'charge') return rg01(1 - (ghostGap(G) - RW.grabAt) / Math.max(0.5, G.g0 - RW.grabAt));
      if (G.st === 'dive') { const T = G.pass ? RW.diveFast : RW.dive, tell = G.pass ? RW.diveTellFast : RW.diveTell; return rg01((G.t - (T - tell)) / tell); }
      return 0;
    }
    /* thrown back by the breath and breaking up in gold: every kind's end (its own take over it where it has one) */
    function ghostBack(G, dt, take, t0, t1) {
      const u = rg01(G.t / (G.kind === 'soldier' ? RW.fall : RW.back)), e = 1 - (1 - u) * (1 - u);
      G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e;
      if (G.kind === 'pontianak') G.y = G.from[2] + 1.2 * e; else if (G.kind !== 'soldier' && G.kind !== 'redlady') G.y = G.from[2] + 1.1 * Math.sin(Math.PI * Math.min(1, u * 1.1)) * (1 - 0.4 * u);
      if (take) pose(G.P, take, t0 + (t1 - t0) * u); else G.lean = -1.5 * e;
      ghostFade(G, 1 - rgEase(rg01((u - 0.4) / 0.6)));
      if (u > 0.4 && !G.popped) { G.popped = true; burstAt([G.at[0], G.at[1], G.at[2]], 2.6, 0.6, [0, 0.9, 0]); }
      if (u >= 1) { G.popped = false; ghostGone(G); return true; }
      return false;
    }
    /* a strike that has landed: on him (his eyes up) or through him (down) */
    function ghostLands(G) { if (RG.downK > 0.6) passThrough(G); else scare(G); }
    /* THE HEADLESS SOLDIERS: a file standing in the footway; it marches on him in step; each in turn breaks ranks, runs
       and seizes with both hands. (Walking and Running are the rig's own; Grab a written take; thrown back, he stands
       to attention, his arms fly wide and he falls flat: Shot_and_Fall_Backward) */
    /* (the file's own order: the one at its head is the lowest rank still standing in it; while one of it is running at
       him or has hold of him the rest stand to attention where they are, and the next goes a beat after that one is
       settled, each a little faster than the one before: the third's ring closes in about a second) */
    function soldierLead() { let L = null; for (const G of SOLDIERS) if (G.on && (G.st === 'rank' || G.st === 'march' || G.st === 'halt') && (!L || G.rank < L.rank)) L = G; return L; }
    const soldierBusy = () => SOLDIERS.some(G => G.on && (G.st === 'charge' || G.st === 'grab'));
    function soldierGo(G) { G.st = 'charge'; G.t = 0; G.g0 = ghostGap(G); G.walked = 0; G.runK = 1 + 0.22 * SOLDIERS.filter(o => !o.on || o.st === 'back' || o.st === 'through').length; sfx54('u54whistle', 0.9, 0); }
    function soldierTick(G, dt) {
      G.t += dt; const P = G.P, gap = ghostGap(G);
      if (G.dTo != null && (G.st === 'march' || G.st === 'charge')) G.d += Math.max(-1.5 * dt, Math.min(1.5 * dt, G.dTo - G.d));
      if (G.st === 'rank') { pose(P, 'Shot_and_Fall_Backward', 0.12); if (G.t > 1.2 + G.rank * 0.15) { G.st = 'march'; G.t = 0; } }
      else if (G.st === 'march') {
        const pc = (P.pace && P.pace.Walking) || RW.march; G.s += RW.march * dt; G.walked += RW.march * dt; pose(P, 'Walking', G.walked / pc, true);
        if (soldierBusy()) { G.st = 'halt'; G.t = 0; }
        else if (G === soldierLead() && gap < RW.chargeAt) soldierGo(G);
      } else if (G.st === 'halt') {
        pose(P, 'Shot_and_Fall_Backward', 0.12);
        if (!soldierBusy() && G === soldierLead() && G.t > 0.4) soldierGo(G);
      } else if (G.st === 'charge') {
        const pc = (P.pace && P.pace.Running) || RW.run, v = RW.run * (G.runK || 1); G.s += v * dt; G.walked += v * dt; pose(P, 'Running', G.walked / pc, true);
        if (gap < RW.grabAt) { G.st = 'grab'; G.t = 0;
          /* (the take has already stepped in by its 0.9 s: his own spot goes back by that step, so the body does not jump) */
          pose(P, 'Grab', RW.grabT[0]); ghMeasure(G); G.s -= (G.hipz || 0); G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'grab') {
        /* his hands rise and close on the lens, the empty collar behind them: turned by the take's own swing to his
           left, and lifted so the collar ends at his eye line with a hand either side under it */
        const u = rg01(G.t / RW.grab), e = u * u * (3 - 2 * u); pose(P, 'Grab', RW.grabT[0] + (RW.grabT[1] - RW.grabT[0]) * u); ghMeasure(G);
        G.turn = -(G.hdir || 0); headTo(G, e, RW.face.soldier[0], RW.face.soldier[1]);
        if (u >= 1) { ghostLands(G); }
      } else if (G.st === 'back') { if (ghostBack(G, dt, 'Shot_and_Fall_Backward', 0.75, 2.75)) return; }
      else if (G.st === 'through') { const u = rg01(G.t / 0.5); G.s += 6 * dt; ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; } }
      ghostPlace(G);
    }
    /* THE PONTIANAK: she hangs high ahead to one side, drifting; then she dives at his face. One breath turns her back
       up into the dark to come again from the other side, faster; a second, or one as she strikes, breaks her up. Three
       passes and she is gone. (Float, a written take, is her flight; BeHit_FlyUp her being turned back) */
    function pontiTick(G, dt) {
      G.t += dt; const P = G.P;
      if (G.st === 'hang') {
        if (G.over) { G.s = RG.s - 8; G.d = Math.sin(RG.t * 0.9) * 0.3; G.y = 5.4 + Math.sin(RG.t * 1.3) * 0.2; }
        else { G.s = RG.s - RW.hang[0]; G.d = G.side * RW.hang[1] + Math.sin(RG.t * 0.9) * 0.4; G.y = RW.hang[2] + Math.sin(RG.t * 1.3) * 0.25; }
        pose(P, 'Float', RG.t, true);
        if (G.t > (G.pass ? 1.4 : 2.4)) { G.st = 'dive'; G.t = 0; G.from = [G.s, G.d, G.y]; sfx54('u54pcry', 1, 0); }
      } else if (G.st === 'dive') {
        const T = G.pass ? RW.diveFast : RW.dive, u = rg01(G.t / T), e = u * u * (0.6 + 0.4 * u);
        /* (her HEAD comes to his face: how far it leads her own spot and how high it rides are read from her take) */
        pose(P, 'Float', RG.t, true); ghMeasure(G); headTo(G, e, RW.face.pontianak[0], RW.face.pontianak[1]);
        if (u >= 1) { const down = RG.downK > 0.6; ghostLands(G); G.st = 'round'; G.t = 0; G.from = [G.s, G.d, G.y]; if (down) ghostFade(G, 1); }
      } else if (G.st === 'reel') {
        const u = rg01(G.t / RW.reel), e = rgEase(u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e; G.y = G.from[2] + (G.to[2] - G.from[2]) * e; pose(P, 'BeHit_FlyUp', 0.2 + 0.9 * u);
        if (u >= 1) { G.pass++; G.st = 'hang'; G.t = 0; }
      } else if (G.st === 'round') {
        /* past him: up and behind, out of sight; she comes again from the other side, or she is gone after her third pass */
        const u = rg01(G.t / 0.6); G.s += 7 * dt; G.y += 3 * dt; ghostFade(G, 1 - u); pose(P, 'Float', RG.t, true);
        if (u >= 1) { G.pass++; if (G.pass >= RW.passes) { ghostGone(G); return; } G.side = -G.side; G.over = false; G.st = 'hang'; G.t = 0; ghostFade(G, 1); G.s = RG.s - RW.hang[0]; G.d = G.side * RW.hang[1]; G.y = RW.hang[2]; }
      } else if (G.st === 'back') { if (ghostBack(G, dt, 'Hit_Reaction', 0.1, 1.4)) return; }
      ghostPlace(G);
    }
    /* THE LADY IN RED: she stands on the path. She never moves while he looks: every moment his eyes are down she is
       nearer, and when they come up she is standing still again. Near enough, she opens her arms and comes. A breath
       pushes her back down the path; the third breaks her up. (Her stand is her Walking take's upright passing frame;
       her coming is Zombie_Scream) */
    function ladyTick(G, dt) {
      G.t += dt; const P = G.P, gap = ghostGap(G);
      if (G.st === 'stand') {
        /* (she walks only while his eyes are down, her own walk driven by the ground she covers; when they come up she is
           standing exactly as that step left her, a foot off the ground: never the same picture twice) */
        if (RG.downK > 0.5 && gap > RW.ladyNear) { const st = Math.min(RW.ladyStep * dt, gap - RW.ladyNear); G.s += st; G.walked = (G.walked || 0) + st; }
        pose(P, 'Walking', 0.03 + (G.walked || 0) / ((P.pace && P.pace.Walking) || 1.17), true);
        if (ghostGap(G) <= RW.ladyNear + 0.05 && RG.downK < 0.3) { G.st = 'tell'; G.t = 0; sfx54('u54lady', 1, 0); }
      } else if (G.st === 'tell') {
        /* her arms open and she sinks: the red ring closes over exactly this */
        const u = rg01(G.t / RW.ladyTell); pose(P, 'Zombie_Scream', RW.ladyTellT[0] + (RW.ladyTellT[1] - RW.ladyTellT[0]) * u);
        if (u >= 1) { G.st = 'strike'; G.t = 0; G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'strike') {
        /* out of that crouch she comes UP at his face, her arms wide under it */
        const u = rg01(G.t / RW.ladyStrike); pose(P, 'Zombie_Scream', RW.ladyStrikeT[0] + (RW.ladyStrikeT[1] - RW.ladyStrikeT[0]) * u); ghMeasure(G);
        headTo(G, u * u, RW.face.redlady[0], RW.face.redlady[1]);
        if (u >= 1) { ghostLands(G); }
      } else if (G.st === 'pushed') {
        const u = rg01(G.t / 0.55), e = 1 - (1 - u) * (1 - u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; pose(P, 'Hit_Reaction', 0.1 + 1.2 * u);
        if (u >= 1) { G.st = 'stand'; G.t = 0; }
      } else if (G.st === 'back') { if (ghostBack(G, dt, 'BeHit_FlyUp', 0.1, 1.3)) return; }
      else if (G.st === 'through') { const u = rg01(G.t / 0.5); G.s += 6 * dt; ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; } }
      ghostPlace(G);
    }
    const GH_TICK = { pocong: (G, dt) => pocongTick(G, dt), soldier: soldierTick, pontianak: pontiTick, redlady: ladyTick };
    function passThrough(G) {
      RG.through++; RG.stThrough++; G.st = 'through'; G.t = 0; RG.coldT = RG.t;
      sfx54('u54cold', 0.8, 0);
      if (RG.stg > 0) rgNerve(-RN.through);                     // (what he lets past goes for the nine behind him)
    }
    /* WHAT A HIT AND A PASS DO TO HIS SIGHT, on the game's own clock like everything else (so slow motion slows them, a
       pause holds them, and a probe that holds the clock can photograph them): the red at the edges of his sight from
       the instant he is hit, gone in seven tenths of a second; the cold as one goes through him, gone in a second and
       a fifth. Each is asked of the engine only when its share has changed */
    function rgFx() {
      const ur = (RG.t - RG.redT) / 0.7, kr = ur >= 0 && ur < 1 ? +(0.85 * (1 - ur) * (1 - 0.5 * ur)).toFixed(3) : 0;
      if (kit && kit.edge && kr !== RG.redK) { RG.redK = kr; kit.edge(kr > 0.004 ? { color: [190, 24, 24], k: kr, secs: 0.01 } : null); }
      const uc = (RG.t - RG.coldT) / 1.2, kc = uc >= 0 && uc < 1 ? +(0.55 * (1 - uc)).toFixed(3) : 0;
      if (kit && kit.chill && kc !== RG.coldK) { RG.coldK = kc; kit.chill(kc, { secs: 0.01 }); }
    }
    function scare(G) {
      RG.hits++; RG.stHits++; RG.streak = 0; RG.kick = 1; RG.kickT = RG.t; RG.redT = RG.t; G.st = 'through'; G.t = 0;
      if (kit && kit.buzz) kit.buzz([90, 40, 180]);
      sfx54('u54scare', 1, 0);
      if (RG.stg === 0) return;                                  // (the stair's foot cannot be failed: its scare costs nothing)
      rgNerve(-RN.hit); RG.chant *= 0.5;                      // (a scare takes half of what the chant had gathered)
      rgCost(RW.hitSanity);
    }
    /* what a hit takes from his Sanity (the minigame's price, v9.3); one that would take the last of it is the loss: he
       begins the stretch again as it stood, never the chapter (the plan's 9.3.1) */
    function rgCost(d) { const san = kit && kit.stat ? kit.stat('sanity') : 100;
      if (Number.isFinite(san) && san + d <= RN.faintAt) { rgFail('faint'); return; }
      if (kit && kit.award) kit.award('sanity', d, { minigame: true }); }
    /* THE NINE'S NERVE: a bar. It runs down while anything is coming and at every one that goes through him; a clear
       gives a little back. Empty, one of the nine stops (said by name, a mark goes dark, the bar half refills); at the
       fourth, they cannot go on */
    function rgNerve(d) { if (RG.failed || RG.ended) return; RG.nerve = Math.max(0, Math.min(1, RG.nerve + d));
      if (RG.nerve > 0 || RG.stg === 0) return;
      RG.broken++; RG.stBroken++; RG.nerve = RN.breakTo;
      if (kit && kit.pop) kit.pop(W.rgBroke.replace('{who}', NINE54[Math.min(NINE54.length - 1, RG.broken - 1)]), { screen: { sx: 0.5, sy: 0.36 }, tone: 'white', big: true, secs: 1.9, key: 'nine54' });
      sfx54('u54broke', 1, 0); if (kit && kit.buzz) kit.buzz([60, 60, 60]);
      if (RG.broken >= RN.maxBroken) rgFail('nine'); }
    const rgLoss = () => ({ say: RG.failWhy === 'nine' ? W.rgLostNine : W.rgLostFaint, teaching: W.rgLostTeach, resume: true });
    function rgFail(why) { if (RG.failed) return; RG.failed = true; RG.failWhy = why; RG.held = false; RG.look = null;
      rgSightBack(); chantBtn();
      if (kit) { kit.railsMarks(null); kit.objective(null); if (kit.railsSlow) kit.railsSlow(null, { secs: 0 }); }
      RG.loseWait = !(kit && kit.lose && kit.lose(rgLoss())); }
    function rgCall(text) { if (kit && kit.pop) kit.pop(text, { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 1.25, key: 'call54' }); }
    /* THE TREE LOOKS (the plan's 9.3.3, stretch 4): a white ring opens from the top of his sight; when it has opened, his
       eyes must be down, and stay down until it has looked away. Seen: Sanity, hard, and the nine's nerve */
    function treeLook(fast) { RG.look = { t0: RG.t, warn: fast ? RN.lookWarnFast : RN.lookWarn, st: 'warn', t1: 0 }; sfx54('u54look', 1, 0); rgCall(W.rgLookCall); }
    function lookLands() { const K = RG.look; K.st = 'seen'; K.t1 = RG.t; RG.hits++; RG.stHits++; RG.streak = 0; RG.kick = 1; RG.kickT = RG.t; RG.redT = RG.t;
      if (kit && kit.buzz) kit.buzz([200, 60, 200]); sfx54('u54seen', 1, 0);
      if (kit && kit.pop) kit.pop(W.rgSeen, { screen: { sx: 0.5, sy: 0.36 }, tone: 'white', big: true, secs: 1.6, key: 'nine54' });
      rgNerve(-RN.lookNerve); rgCost(RN.lookSanity); }
    function lookTick() { const K = RG.look; if (!K) return;
      if (K.st === 'warn') { if (RG.t - K.t0 >= K.warn) { if (RG.downK > 0.6) { K.st = 'held'; K.t1 = RG.t; } else lookLands(); } }
      else if (K.st === 'held') { if (RG.downK < 0.4) lookLands(); else if (RG.t - K.t1 >= RN.lookHold) { RG.look = null; rgNerve(0.05); sfx54('u54lookoff', 0.8, 0); rgSay(W.rgLookOff, 'lookoff54'); } }
      else if (RG.t - K.t1 > 0.9) RG.look = null; }
    /* CHANT ALOUD (the plan's 9.3.1: the genre's smart bomb): clean clears fill it; full, a gold button stands in the
       middle; pressed, he chants out loud and the nine take it up: gold rolls down the road, everything on it is
       thrown back, the nine's nerve lifts, and one who had stopped walks again. The game's clock slows for it */
    function chantBtn() { if (!kit || !kit.button) return; const full = RG.on && !RG.ended && !RG.failed && RG.chant >= 1;
      if (full === RG.chantShown) return; RG.chantShown = full;
      if (full) kit.button('chant54', { label: W.rgChantBtn, key: 'KeyC', mid: true, down: true, pulse: true, onPress: () => chantAloud() }); else kit.button('chant54', null); }
    function chantAloud() { if (!RG.on || RG.ended || RG.failed || RG.chant < 1) return;
      RG.chant = 0; chantBtn();
      for (const G of RG.ghosts.slice()) { if (!GH_OPEN[G.kind].includes(G.st) && G.st !== 'reel' && G.st !== 'pushed' && G.st !== 'round') continue;
        G.st = 'back'; G.t = -0.1 * Math.min(6, Math.max(0, ghostGap(G)) / 2.5); G.from = [G.s, G.d, G.y]; G.to = [G.s - (3.4 + rgRnd()), G.d + (rgRnd() - 0.5) * 1.6, 0.5]; RG.clears++; RG.stClears++; }
      rgNerve(0.2);
      if (RG.broken > 0) { RG.broken--; if (kit && kit.pop) kit.pop(W.rgBack.replace('{who}', NINE54[Math.min(NINE54.length - 1, RG.broken)]), { screen: { sx: 0.5, sy: 0.42 }, tone: 'white', secs: 1.8, key: 'nine54' }); }
      if (kit && kit.railsSlow) { kit.railsSlow(0.35, { secs: 0.1 }); RG.slowT = RG.t + 0.42; }
      rgCall(W.rgChantCall); sfx54('u54chantall', 1, 0); if (kit && kit.buzz) kit.buzz([40, 30, 40, 30, 120]);
      for (let i = 1; i <= 8; i++) { const [x, z] = roadPos(RG.s - i * 2.4, RG.d + (i % 2 ? 0.55 : -0.55)); RG.fx.push({ at: RG.t + i * 0.06, p: [x, 0.85, z] }); } }
    /* A STRETCH BEGUN, AND A STRETCH CLEARED: its rank from what it cost (S, A, B or C), the nerve lifted, the look back
       over his shoulder at the nine, and THE GAME'S PLACE KEPT: the mark says which stretch is next and how many of the
       nine have stopped, and the run is held as it stands (kit.losePoint), so a loss begins that stretch again */
    function stretchBegin(k) { RG.stg = k; RG.stDone = false; RG.called = false; RG.stClears = 0; RG.stHits = 0; RG.stThrough = 0; RG.stBroken = 0; }
    function rgCheckpoint(k) { play.found = new Set((k > 0 ? ['st' + k] : []).concat(RG.broken > 0 ? ['bk' + Math.min(3, RG.broken)] : [])); saveMark(); if (kit && kit.losePoint) kit.losePoint(); }
    function stretchDone() { RG.stDone = true;
      const cost = RG.stHits + RG.stBroken + (RG.stThrough >= 2 ? 1 : 0), r = ['S', 'A', 'B', 'C'][Math.min(3, cost)]; RG.ranks.push(r);
      rgNerve(RN.stretch); RG.glanceT = RG.t + 0.5;
      if (kit && kit.pop) kit.pop(W.rgRank.replace('{r}', r), { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 1.6, key: 'call54' });
      sfx54('u54cleared', 1, 0);
      if (RG.stg + 1 < RST.length - 1) rgCheckpoint(RG.stg + 1); }

    /* ---------------------------------------------------------------- what the engine asks every frame: where his eyes
       are and how they look. He walks the footway toward the village; the lens turns a little toward what is coming for him
       (it guides: R32), and falls to the road at his feet while EYES DOWN is held */
    function rgFocus() { let best = null, bs = -1e9;
      for (const G of RG.ghosts) { if (!G.at || !GH_OPEN[G.kind].includes(G.st)) continue; const gp = ghostGap(G); if (gp < 0.3 || gp > 19) continue;
        const sc = ghRing(G) * 100 - gp; if (sc > bs) { bs = sc; best = G; } }
      return best; }
    function rgPose(t, dt) {
      /* (faceOut turns a BODY, which faces +z, toward the village; the lens looks down -z, so its turn is that and a half turn: v5.0) */
      const [x, z] = roadPos(RG.s, RG.d), face = faceOut(RG.s) + Math.PI, F = rgFocus();
      let wantYaw = 0, wantPitch = RW.upPitch;
      let quick = 1;
      if (F) { const hot = ghRing(F) >= 1, p = hot && F.face ? F.face : F.at, bearing = Math.atan2(-(p[0] - x), -(p[2] - z)); let off = bearing - face; while (off > Math.PI) off -= 2 * Math.PI; while (off < -Math.PI) off += 2 * Math.PI;
        wantYaw = Math.max(-RW.lookMax, Math.min(RW.lookMax, off)) * (hot ? 1 : 0.8);
        const dist = Math.hypot(p[0] - x, p[2] - z); wantPitch = Math.max(-0.5, Math.min(0.34, Math.atan2((p[1] + (hot ? 0 : 0.1)) - RW.eye, Math.max(0.35, dist))));
        if (hot) quick = 4; }                                  // (as it strikes, his eyes go to it at once: a fifth of a second is all there is)
      const st = RW.lookRate * quick * dt; RG.yawOff += Math.max(-st, Math.min(st, wantYaw - RG.yawOff)); RG.pitchAim += Math.max(-st, Math.min(st, wantPitch - RG.pitchAim));
      const dk = rgEase(RG.downK), bob = Math.sin(RG.dist * (2 * Math.PI / 0.74)) * 0.022 * Math.min(1, RG.v / 0.6), sway = Math.sin(RG.dist * (Math.PI / 0.74)) * 0.012;
      const ku = (RG.t - RG.kickT) / 0.5, kick = ku >= 0 && ku < 1 ? (1 - ku) * (1 - ku) : 0;
      const portrait = innerHeight > innerWidth;
      /* (the film's means, R33, each a function of the game's clock: THE LOOK BACK over his shoulder once a stretch is
         cleared, the nine behind him, a second and a half; THE DIP as a lamp dies, his torch going to his feet and coming
         back up the road; A SLOW CREEP IN of the lens while a ring is red; a hair's kick for each breath) */
      const gu = (RG.t - RG.glanceT) / RN.glance, gl = gu >= 0 && gu < 1 ? Math.pow(Math.sin(Math.PI * gu), 0.7) : 0;
      const du = (RG.t - RG.dipT) / 1.3, dip = du >= 0 && du < 1 ? Math.sin(Math.PI * du) : 0;
      const tu = (RG.t - RG.tapT) / 0.12, tk = tu >= 0 && tu < 1 ? 1 - tu : 0;
      return { x: x + sway * Math.cos(face), y: RW.eye + bob, z: z - sway * Math.sin(face), yaw: face + RG.yawOff * (1 - dk) * (1 - gl) + RN.glanceYaw * gl,
               pitch: (RG.pitchAim * (1 - dk) + RW.downPitch * dk) * (1 - gl) - 0.06 * gl - 0.45 * dip * (1 - dk) + kick * 0.22 + tk * 0.012,
               roll: kick * 0.09 * Math.sin(ku * 26), fov: (portrait ? 70 : 60) - 6 * RG.zoomK + 4 * gl };
    }
    /* the rings over what is coming, and his breath's five marks round the hold (the seam's canvas) */
    function rgMarks() {
      const L = RG.marks; L.length = 0;
      const ex = yaw.position.x, ez = yaw.position.z;
      for (const G of RG.ghosts) { if (!G.at || !GH_OPEN[G.kind].includes(G.st)) continue; const gp = ghostGap(G), u = ghRing(G), at = u >= 1 && G.face ? G.face : G.at;
        /* (sized by the ANGLE each takes of his sight, so a ring is the same ring at ten metres and at arm's length: the
           closing one from 0.2 of a radian to 0.045, its dot 0.03; the one that is only there no wider than 0.16) */
        const dist = Math.max(0.3, Math.hypot(at[0] - ex, at[1] - RW.eye, at[2] - ez));
        if (u > 0) { L.push({ at, rm: dist * (0.2 - 0.155 * u), color: '#ff3a2c', w: 4, a: 0.95 }); if (u < 1) L.push({ at, rm: dist * 0.03, color: '#ff3a2c', w: 2, a: 0.9, fill: 0.5 }); }
        else { const near = gp < 7 || G.st === 'dive'; L.push({ at, rm: Math.min(0.55, dist * 0.16), color: near ? '#ffb347' : '#ffffff', w: near ? 3 : 2, a: near ? 0.9 : 0.55 }); } }
      /* THE NINE AND THEIR NERVE, under the objective: a bar (red when it is nearly gone) and nine marks, one dark for each
         who has stopped; THE CHANT'S METER, a ring filling at the foot of the screen until the button stands in the
         middle; THE TREE'S LOOK: a white ring opening down from the top of his sight to the thin ring where it lands */
      { const Ww = innerWidth, Hh = innerHeight, py = Hh > Ww ? 0.205 : 0.27, bw = Math.min(190, Ww * 0.46);
        L.push({ sx: 0.5, sy: py, bar: [bw, 8], k: RG.nerve, color: RG.nerve < 0.3 ? '#ff5a3c' : '#ffe08a', a: 0.95 });
        for (let i = 0; i < 9; i++) { const on = i < 9 - RG.broken; L.push({ sx: 0.5 + (i - 4) * 15 / Ww, sy: py + 16 / Hh, r: 4, color: on ? '#ffe9b0' : '#8a2a1e', w: 1.5, a: on ? 0.95 : 0.85, fill: on ? 0.9 : 0.12 }); }
        if (RG.chant > 0.01 && RG.chant < 1) { L.push({ sx: 0.5, sy: 0.925, r: 15, color: '#3a3320', w: 4, a: 0.7 }); L.push({ sx: 0.5, sy: 0.925, r: 15, k: RG.chant, color: '#ffd76a', w: 4, a: 0.95 }); }
        if (RG.look) { const K = RG.look, u = rg01((RG.t - K.t0) / K.warn), R1 = Hh * 0.6;
          if (K.st === 'warn') { L.push({ sx: 0.5, sy: -0.08, r: R1, color: '#ffffff', w: 1.5, a: 0.4 }); L.push({ sx: 0.5, sy: -0.08, r: Hh * 0.1 + (R1 - Hh * 0.1) * u, color: '#ffffff', w: 5 + 3 * u, a: 0.55 + 0.4 * u }); }
          else if (K.st === 'held') L.push({ sx: 0.5, sy: -0.08, r: R1, color: '#ffffff', w: 7, a: 0.9 * (1 - rg01((RG.t - K.t1) / RN.lookHold)) });
          else L.push({ sx: 0.5, sy: -0.08, r: R1, color: '#ff3a2c', w: 9, a: 0.9 * (1 - rg01((RG.t - K.t1) / 0.9)) }); } }
      const S = kit.railsState(), H = S && S.holdAt;
      if (H) for (let i = 0; i < RW.breath; i++) { const a = (-150 + 30 * i) * Math.PI / 180, R = H[2] + 20, on = i < RG.breath;
        L.push({ sx: (H[0] + R * Math.cos(a)) / innerWidth, sy: (H[1] + R * Math.sin(a)) / innerHeight, r: 7, color: '#ffe08a', w: 2, a: on ? 1 : 0.35, fill: on ? 1 : 0 }); }
      kit.railsMarks(L);
    }
    /* THE WAVES OF THE WAY BACK, in the road's own metres (the plan's 9.3.3, laid again on the grown road; s falls as he
       walks). Each begins as he reaches its `s` with nothing of the wave before it left standing (the walk slows for a
       wave still to be cleared, and never stops: R34). `st` is its stretch:
         0 · THE STAIR'S FOOT (285 to 268): the lamp ahead stutters; one pocong, then a second. It cannot be failed.
         1 · THE BEND (268 to 237): one from behind a trunk, one up out of the drain with one off the road, THE BUNDLE
             lying across the path that sits up as he reaches it (the first fast one), then two together.
         2 · THE LAMP THAT DIES (237 to 212): the lamp at 226 goes out as he comes to it, his torch drops and comes back up
             the road, and three men stand in it: the soldiers' file; a pocong through the middle; a second file in from
             the road's side.
         3 · THE BANANA CLUMPS (212 to 178, the dead lamp's dark): the pontianak from the bank; a pocong on the path keeps
             him honest; she comes again from the other side with a fast pocong; then straight down from overhead.
         4 · UNDER THE LIMB (178 to 143): a woman in red under lamp B, her back to him, who is only ever nearer when his
             eyes come back up; a file in from the road; THE TREE LOOKS; pocongs lowered from the tree's limb; it looks
             again, fast.
       The tree itself, and Ryan under it, are the game's last part (the plan's 9.3.4): built on this next */
    const RG_WAVES = [
      { st: 0, s: 284.3, kind: 'pocong', go() { lampSet(lampAt(RS.lampLast), 'flick'); ghostSpawn(RG.s - 15, 0.2, false); } },
      { st: 0, s: 276.5, kind: 'pocong', go() { ghostSpawn(RG.s - 12.5, -0.4, false); } },
      { st: 1, s: 267.5, kind: 'pocong', go() { lampSet(lampAt(RS.lampLast), 'on'); ghostSpawn(RG.s - 12, -2.7, false, { dTo: -0.3 }); } },
      { st: 1, s: 261.5, kind: 'pocong', go() { ghostSpawn(RG.s - 11, -5.55, false, { dTo: 0.1, y0: -1.0 }); ghostSpawn(RG.s - 15.5, 2.3, false, { dTo: 0.45 }); } },
      { st: 1, s: 252, kind: 'pocong', go() { ghostSpawn(RG.s - 8, 0.05, true, { lying: true }); } },
      { st: 1, s: 245, kind: 'pocong', go() { ghostSpawn(RG.s - 12, -0.6, false); ghostSpawn(RG.s - 15, 0.6, true); } },
      { st: 2, s: 235.5, kind: 'soldier', go() { lampSet(lampAt(RS.lampFlick), 'dead'); sfx54('u54lampdie', 0.9, 0); RG.dipT = RG.t; soldiersSpawn(RG.s - 16.5, 0); } },
      { st: 2, s: 226.5, kind: 'pocong', go() { ghostSpawn(RG.s - 13, 0.1, false); } },
      { st: 2, s: 221, kind: 'soldier', go() { soldiersSpawn(RG.s - 15, 1); } },
      { st: 3, s: 210.5, kind: 'pontianak', go() { pontiSpawn(-1); } },
      { st: 3, s: 203, kind: 'pocong', go() { ghostSpawn(RG.s - 13, 0.4, false); } },
      { st: 3, s: 196, kind: 'pontianak', go() { pontiSpawn(1); ghostSpawn(RG.s - 14.5, -0.5, true); } },
      { st: 3, s: 186, kind: 'pontianak', go() { pontiSpawn(0, true); } },
      { st: 4, s: 176.5, kind: 'redlady', go() { ladySpawn(RS.lampB + 1.5); } },
      /* (`over`: these come as he reaches them WHETHER OR NOT she still stands in the path: she is the stretch's standing
         danger, the one that wants his eyes up while the tree wants them down) */
      { st: 4, s: 168, kind: 'soldier', over: true, go() { soldiersSpawn(RG.s - 14.5, 1); } },
      { st: 4, s: 160, kind: 'look', over: true, go() { treeLook(false); } },
      { st: 4, s: 154.5, kind: 'pocong', over: true, go() { ghostSpawn(RS.tree + 1.4, 0.35, false, { y0: 6.1, drop: true }); ghostSpawn(RS.tree + 0.4, -0.8, false, { y0: 6.1, drop: true }); } },
      { st: 4, s: 148.5, kind: 'look', over: true, go() { treeLook(true); } },
    ];
    const rgWaves = () => (RG.only ? RG_WAVES.filter(q => q.kind === RG.only) : RG_WAVES);
    const rgAlive = () => !!RG.look || RG.ghosts.some(G => GH_OPEN[G.kind].includes(G.st) || G.st === 'reel' || G.st === 'round' || G.st === 'pushed');
    function rgFrame(t, dt) {
      if (!RG.on || RG.ended) return;
      /* (a probe's hold: the clock stands, every ghost laid where its state has it, so a moment a fifth of a second
         long can be photographed: the chapter's dbg.rails) */
      if (RG.frozen) { for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, 0); burstTick(0); rgFx(); rgMarks(); return; }
      /* (the loss: asked of the engine until it takes it: a window was up) */
      if (RG.failed) { if (RG.loseWait && kit && kit.lose && kit.lose(rgLoss())) RG.loseWait = false; return; }
      RG.t = t;
      if (RG.slowT > 0 && RG.t >= RG.slowT) { RG.slowT = -9; if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0.25 }); }
      /* the walk: always forward (R32, R34). A walker's pace through what is coming, slower while a ring is red; a
         hurried one between waves with the road clear; a crawl where a wave is still standing as he comes to the next,
         and where the rail is running out: never a stop */
      const Wv = rgWaves(), nxt = Wv[RG.wave], alive = rgAlive(), glancing = RG.t >= RG.glanceT && RG.t - RG.glanceT < RN.glance;
      const tense = !!RG.look || RG.ghosts.some(G => ghRing(G) > 0), left = !!nxt || alive;
      let want = tense ? RW.pace * 0.45 : alive ? RW.pace : (nxt && RG.s - nxt.s > 4) || !nxt ? RN.hurry : RW.pace;
      if (alive && nxt && !nxt.over) want *= Math.max(0.18, Math.min(1, (RG.s - nxt.s + 1.5) / 5));
      if (left) want *= Math.max(0.16, Math.min(1, (RG.s - RW.to) / 6));
      RG.v += Math.max(-1.6 * dt, Math.min(1.2 * dt, want - RG.v)); RG.s -= RG.v * dt; RG.dist += RG.v * dt;
      RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs));
      RG.zoomK += Math.max(-2 * dt, Math.min(1.4 * dt, (tense ? 1 : 0) - RG.zoomK));
      if (RG.held && RG.breath < RW.breath) { RG.refT += dt; if (RG.refT >= RW.refill) { RG.refT -= RW.refill; RG.breath++; sfx54('u54refill', 0.5, 0); } }
      /* the next wave, as he reaches it with the road clear */
      if (nxt && RG.s <= nxt.s && (!alive || (nxt.over && !RG.look)) && !glancing) { RG.wave++; if (nxt.st !== RG.stg || RG.stDone) stretchBegin(nxt.st); nxt.go(); if (!RG.called) { RG.called = true; rgCall(W.rgBlowCall); } }
      /* the nine's nerve runs down while anything is coming for him */
      if (RG.stg > 0) { let n = 0; for (const G of RG.ghosts) if (GH_OPEN[G.kind].includes(G.st) && (ghRing(G) > 0 || ghostGap(G) < 7)) n++; if (n) rgNerve(-RN.drain * n * dt); }
      for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt);
      lookTick();
      for (const f of RG.fx.slice()) if (RG.t >= f.at) { burstAt(f.p, 3.3, 0.75, [0, 0.7, 0]); RG.fx.splice(RG.fx.indexOf(f), 1); }
      if (RG.failed) return;
      burstTick(dt); rgFx(); rgMarks(); chantBtn();
      /* a stretch is cleared when its last wave has come and nothing of it stands */
      if (!RG.stDone && RG.wave > 0 && !rgAlive() && !Wv.slice(RG.wave).some(w => w.st === RG.stg)) { stretchDone(); rgCall(W.rgKeepCall); }
      const act = rgAlive();
      if (kit) kit.objective(RG.downK > 0.5 ? W.rgChant : act ? W.rgBlow : W.rgJobs[Math.min(W.rgJobs.length - 1, RG.stDone ? RG.stg + 1 : RG.stg)], { complete: false });
      if (RG.s <= RW.to && !left && !glancing) rgEnd();
    }
    /* A PROBE'S HANDLE (the chapter's dbg.rails): hold the game's clock; stand one kind alone; lay a ghost of a kind in a
       state at a share `u` of that state's length, `gap` metres ahead, so its tell, its strike's last frame and its
       being thrown back can each be photographed full size (the tracker's M6b.2). Nothing in play calls it */
    const RG_LEN = { pocong: { come: 1, tell: RW.tell, strike: RW.strike, back: RW.back, lie: 1, situp: 0.42, rise: 1.25, lower: 2.3 }, soldier: { rank: 1, march: 1, halt: 1, charge: 1, grab: RW.grab, back: RW.fall },
                     pontianak: { hang: 1, dive: RW.dive, reel: RW.reel, back: RW.back }, redlady: { stand: 1, tell: RW.ladyTell, strike: RW.ladyStrike, pushed: 0.55, back: RW.back } };
    function rgLay(kind, st, u, o = {}) {
      const gap = o.gap != null ? o.gap : 3, d = o.d || 0;
      let G = null;
      if (kind === 'pocong') G = ghostSpawn(RG.s - gap, d, !!o.fast, st === 'lie' || st === 'situp' ? { lying: true } : st === 'rise' ? { y0: -1.0 } : st === 'lower' ? { y0: 6.1, drop: true } : {});
      else if (kind === 'soldier') { G = SOLDIERS.find(q => !q.on); if (G) ghostStart(G, { st: 'rank', s: RG.s - gap, d, rank: 0, walked: 0 }); }
      else if (kind === 'pontianak') { pontiSpawn(o.side || 1); G = PONTI; G.s = RG.s - gap; G.d = d; G.y = o.y != null ? o.y : RW.hang[2]; }
      else if (kind === 'redlady') { ladySpawn(); G = LADY; G.s = RG.s - gap; G.d = d; }
      if (!G) return null;
      G.st = st; G.t = (RG_LEN[kind][st] || 1) * (u || 0); G.g0 = o.g0 || gap + 3; G.walked = o.walked || 0;
      G.from = [G.s, G.d, G.y]; G.to = [G.s - 3.6, G.d + 0.5, 0.5];
      if (st === 'strike' || st === 'dive') G.from = [RG.s - (o.from != null ? o.from : gap), d, G.y];
      if (kind === 'soldier' && st === 'grab') { pose(G.P, 'Grab', RW.grabT[0]); ghMeasure(G); G.s -= (G.hipz || 0); G.from = [G.s, G.d, 0]; }
      GH_TICK[kind](G, 0);
      return { kind, st: G.st, gap: +ghostGap(G).toFixed(2), at: G.at && G.at.map(v => +v.toFixed(2)) };
    }
    const rgDbg = { freeze(on = true) { RG.frozen = !!on; return RG.frozen; }, only(kind) { RG.only = kind || null; return RG.only; }, lay: rgLay,
                    /* (a probe begins the game with no instructions window; sets a stretch to begin at; fills the chant's meter) */
                    brief(on) { RG.noBrief = !on; return !RG.noBrief; }, at(k, b = 0) { RG.atOnce = [k, b]; return RG.atOnce; }, fill() { RG.chant = 1; return true; }, treeLook(fast) { treeLook(!!fast); return true; }, RN, RST,
                    /* (the held game stepped on by exactly `dt`: a strike a fifth of a second long, a twentieth at a time) */
                    step(dt) { RG.t += dt; RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs)); for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt); burstTick(dt); rgFx(); rgMarks(); return railsSnap(); },
                    clear() { for (const G of RG.ghosts.slice()) ghostGone(G); for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; B.t0 = -9; } return true; }, look(yawOff, pitch) { RG.yawOff = yawOff || 0; RG.pitchAim = pitch != null ? pitch : RW.upPitch; return true; },
                    eyes(down) { RG.held = !!down; RG.downK = down ? 1 : 0; return RG.downK; }, people: () => ({ SOLDIERS, PONTI, LADY, POCONGS }), RW, RG };
    /* THE GAME BEGUN: at the stretch the mark names (a Continue, a Retry: `st2,bk1` is the third stretch with one of the
       nine stopped; none: the stair's foot), the lamps as that stretch finds them, the nine behind him. Before the
       first stretch its instructions, with START (every minigame gives its instructions first: v8.7); the rails open
       as that window closes */
    function railsBegin(place = true) {
      phase = 'back'; play.busy = true; lookAt0('ROAD'); warm('back');
      let k0 = 0, b0 = 0; for (const c of play.found) { if (/^st\d$/.test(c)) k0 = Math.max(k0, +c[2]); else if (/^bk\d$/.test(c)) b0 = Math.max(b0, +c[2]); }
      if (RG.atOnce) { k0 = RG.atOnce[0]; b0 = RG.atOnce[1]; RG.atOnce = null; }             // (a probe's own start)
      const s0 = RST[Math.min(RST.length - 2, k0)];
      worldPhase('back'); folSet(LINE.back, s0 + 2.4, 1); leadSet(s0, -1);
      for (const G of RG.ghosts.slice()) ghostGone(G);
      RG.fx.length = 0; RG.ranks.length = 0;
      Object.assign(RG, { on: true, run: play.run, t: 0, s: s0, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: RW.breath, refT: 0, kick: 0, kickT: -9, yawOff: 0, pitchAim: RW.upPitch,
                          clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, wave: Math.max(0, rgWaves().findIndex(w => w.st >= k0)), q: 977, frozen: false, redT: -9, redK: 0, coldT: -9, coldK: 0,
                          stg: k0, stDone: false, called: false, nerve: 1, broken: b0, chant: 0, chantShown: false, streak: 0, perfects: 0, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                          failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0 });
      rgSaidAt = -9;
      lampSet(lampAt(RS.lampLast), 'on'); lampSet(lampAt(RS.lampFlick), k0 >= 3 ? 'dead' : 'flick');
      if (visOpen() && kit && kit.vision) kit.vision(false);
      const run = play.run;
      const open = () => { if (!live(run) || !RG.on) return;
        if (kit && kit.losePoint) kit.losePoint();
        const ok = kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt, hold: { label: W.rgHold, key: 'Space', onChange(down) { RG.held = down; sfx54(down ? 'u54eyesdn' : 'u54eyesup', 0.6, 0); } } });
        if (!ok) { console.warn('e5c4: the rails would not open (state ' + getState() + ')'); RG.on = false; }
        play.busy = false; };
      const finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      if (k0 === 0 && !RG.only && kit && kit.event && !RG.noBrief) kit.event({ kind: 'guard', label: W.rgTitle, demo: 'spot', brief: W.rgBrief + '\n' + (finger ? W.rgTouch : W.rgKey) }).then(open, open);
      else open();
    }
    function rgSightBack() { if (kit && kit.edge) kit.edge(null); if (kit && kit.chill) kit.chill(0, { secs: 0.2 }); RG.redK = 0; RG.coldK = 0; RG.redT = -9; RG.coldT = -9; }
    function rgEnd() {
      RG.ended = true; rgSightBack();
      if (kit) { kit.railsMarks(null); kit.rails(null); kit.objective(null); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; }
      chantBtn(); if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0 });
      /* the way back's own rank: its stretches' ranks, the worst counted twice (one bad stretch is not hidden by four good) */
      { const v = { S: 0, A: 1, B: 2, C: 3 }, a = RG.ranks.map(r => v[r]), all = a.length ? Math.round((a.reduce((x, y) => x + y, 0) + Math.max(...a)) / (a.length + 1)) : 0;
        if (kit && kit.conduct) kit.conduct(W.rgLine.replace('{n}', String(RG.clears)).replace('{h}', String(RG.hits)).replace('{w}', String(9 - RG.broken)).replace('{r}', ['S', 'A', 'B', 'C'][all])); }
      RG.on = false;
      gameEnd();
    }
    function railsStop() {
      if (kit && kit.railsState && kit.railsState().on) { kit.railsMarks(null); kit.rails(null, { back: true }); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      if (RG.redK || RG.coldK) rgSightBack();
      RG.on = false; RG.ended = false; RG.held = false; RG.downK = 0; RG.failed = false; RG.loseWait = false; RG.look = null; RG.fx.length = 0;
      chantBtn();
      /* (the lamps the game put out or set stuttering are as the road has them again: a replay never rebuilds) */
      lampSet(lampAt(RS.lampLast), 'on'); lampSet(lampAt(RS.lampFlick), 'flick');
    }
    const railsSnap = () => ({ on: RG.on, t: +RG.t.toFixed(2), s: +RG.s.toFixed(2), v: +RG.v.toFixed(2), held: RG.held, down: +RG.downK.toFixed(2), breath: RG.breath, clears: RG.clears, hits: RG.hits,
                               stg: RG.stg, nerve: +RG.nerve.toFixed(3), broken: RG.broken, chant: +RG.chant.toFixed(2), look: RG.look ? RG.look.st : null, failed: RG.failed ? RG.failWhy : '', ranks: RG.ranks.join(''), perfects: RG.perfects,
                               through: RG.through, taps: RG.taps, misses: RG.misses, wave: RG.wave, ended: RG.ended,
                               ghosts: RG.ghosts.map(G => [G.kind, G.st, +ghostGap(G).toFixed(2), +G.d.toFixed(2), +G.y.toFixed(2), +G.fade.toFixed(2), G.at ? G.at.map(v => +v.toFixed(2)) : null, +ghRing(G).toFixed(2), G.P ? !!G.P.ready : true, G.id]) });
