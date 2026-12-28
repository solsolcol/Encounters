    /* ------------------------------------------------------------ the pile
       His bed is the thing the chapter turns on: by day it is where he lies
       down (the kit's pose); at three in the morning it is the decision.
       The engine reads exactly the fixture's shape. */
    const PILE_POS = new THREE.Vector3(HIS.x + 0.5, 0, HIS.z);
    const INTERACT_R = 2.2;
    const pile = new THREE.Group();
    pile.position.copy(PILE_POS);
    world.add(pile);
    const pileRing = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.70, 24),
      new THREE.MeshBasicMaterial({ color: 0x63d6c8, transparent: true, opacity: 0,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    pileRing.rotation.x = -Math.PI / 2;
    pileRing.position.y = BED.low + 0.022;      // v7.2: above the bedsheet, which sits 12 mm proud of the mattress
    pileRing.visible = false;
    pile.add(pileRing);

    /* ================================================== v8.7: THE BED ZONE
       Chad: "when the current objective is to go to your bed, i want an
       unmissable circular glowing effect indicating the area of effect that
       the player must get to" — and, on the first attempt: "make it red and
       glowing, do u fucking understand what is GLOWING? the travelling
       circle is so jerky, i want it smooth like a radar expanding outwards."

       GLOWING means a soft RADIAL FALLOFF, not a flat ring with its opacity
       turned up and down. Everything here is a canvas gradient — white with
       an alpha curve, tinted red by the material and ADDED to the floor — so
       the light bleeds out past its own edge the way light does. Three
       layers: a HALO that reaches 0.9 m beyond the circle and has no hard
       edge anywhere, a FILL that says which floor is the area, and the radar.

       THE RADAR is three bands at a third of a period apart, so one is always
       travelling: each grows from the centre to the halo's rim on a smooth
       curve and fades as it goes. Its phase comes off WALL TIME, not the
       frame count and not the world clock, so it sweeps at the same speed
       whatever the frame rate.

       The circle IS the trigger: `ZONE_R` is both the radius the rim sits at
       and the radius `updateDay` tests. */
    const ZONE_R = 1.8;                  // what the player must stand inside
    const GLOW_R = 2.7;                  // how far the light bleeds past it
    /* a radial alpha curve, painted once. `stops` are [radius 0-1, alpha]. */
    function glowTex(stops) {
      /* 512, not 256: the plane is 5.4 m across, so a 256 texture gives 47
         pixels a metre and a 20 cm rim lands on nine of them — a blur, not
         an edge. */
      const sz = 512, [c, g2] = cnv(sz);
      g2.clearRect(0, 0, sz, sz);
      const g = g2.createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2);
      for (const [r, a] of stops) g.addColorStop(Math.max(0, Math.min(1, r)), `rgba(255,255,255,${a})`);
      g2.fillStyle = g; g2.fillRect(0, 0, sz, sz);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }
    const RIM = ZONE_R / GLOW_R;         // where the circle's edge falls in the halo texture
    /* TWO BLENDS, and the reason is measured rather than chosen: the bunk
       floor is bright tile, and ADDING red light to something already at
       0.75 grey lands at (1.0, 0.9, 0.84) — white. The first pass did exactly
       that and read as a pale smear. So the colour is done by a NORMAL-blended
       red TINT, which is red on any floor however bright, and the glow is a
       separate ADDITIVE layer on top: a narrow hot crest at the rim and the
       radar bands. Tint carries the hue, additive carries the light. */
    // the ground inside: a steady wash that lifts toward the boundary
    const zoneFillTex = glowTex([[0, 0.26], [0.55, 0.36], [0.88, 0.72], [0.975, 0.95], [1, 0]]);
    /* the boundary: a THIN hot core with a long soft bleed outward, which is
       what makes it read as a light source rather than a painted line */
    const zoneRimTex  = glowTex([[0, 0], [RIM * 0.93, 0], [RIM * 0.975, 0.75], [RIM, 1],
                                 [RIM * 1.03, 0.62], [RIM * 1.10, 0.22],
                                 [RIM * 1.26, 0.07], [1, 0]]);
    // the radar band: narrow, with the leading edge harder than the trail
    const zoneWaveTex = glowTex([[0, 0], [0.80, 0], [0.905, 0.30], [0.965, 1],
                                 [0.99, 0.45], [1, 0]]);
    const RED_DEEP = 0xb3140b, RED_HOT = 0xff3a1c;

    const zone = new THREE.Group();
    zone.position.set(PILE_POS.x, 0.02, PILE_POS.z);
    zone.visible = false;
    world.add(zone);
    const zonePlane = (tex, r, op, col, add) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(r * 2, r * 2),
        new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, opacity: op,
          side: THREE.DoubleSide, depthWrite: false, fog: false,
          blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
      m.rotation.x = -Math.PI / 2;
      m.renderOrder = add ? 4 : 3;
      m.userData.moves = true;      // v8.7: never frozen — see freezeStatic
      zone.add(m);
      return m;
    };
    const zoneFill = zonePlane(zoneFillTex, ZONE_R, 0.72, RED_DEEP, false);   // the ground turns red
    const zoneRim  = zonePlane(zoneRimTex, GLOW_R, 0.95, RED_HOT, true);      // and the edge burns
    const WAVES = 3;
    const zoneWaves = [];
    for (let i = 0; i < WAVES; i++) zoneWaves.push(zonePlane(zoneWaveTex, GLOW_R, 0.7, RED_HOT, true));
    let zoneFlare = 0;          // the blow-out on entry, decayed by the frame

    const _ndc = new THREE.Vector3(), _ray = new THREE.Raycaster(), _ptr = new THREE.Vector2();
    const syncCamera = () => {
      camera.updateWorldMatrix(true, false);
      camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    };
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    /* v8.7: the point tested is a bunk's MIDDLE, not its mattress. A hotspot
       anchor has to sit near eye height or it is never offered (v7.5's law,
       which the bed itself was exempt from): standing in the circle beside
       his own bed, the mattress at 0.55 m is 60 degrees under the lens, so
       `inView()` said no and the badge for the standby bed never appeared. */
    function pileScreen() { syncCamera(); return _ndc.set(PILE_POS.x, BED.low + 0.45, PILE_POS.z).project(camera); }
    function pileInView() {
      /* v8.7: a bed with nothing to offer is not offered. The badge and the
         E key both come through here, so this is what keeps a press falling
         through to the hotspots rather than dying on the mattress. */
      if (bedWants() === BED_NOTHING) return false;
      /* Within arm's reach the bed IS what you are looking at, whichever way
         the head is turned — lying on it at three in the morning (where the
         mattress is under the lens and off screen entirely, which is how the
         decision became unreachable from the pillow) and standing in the
         circle beside it alike. */
      if (pileDist() < 1.3) return true;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (pileDist() > INTERACT_R || bedWants() === BED_NOTHING) return false;   // v8.7
      if ((abed() || lying()) && pileDist() < 1.3) return true;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      if (_ray.intersectObject(hisBed.low.mattress, false).length) return true;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.12;
    }

    /* ------------------------------------------------------------ the day
       The chapter's clock, phase by phase (docs/V7.1-E2C1-PLAN.md §8):
       arrive → fallin → standby → free → lightsout → night → the decision.
       `kit.setPhase` is the bookmark the save keeps; `applyPhase` re-derives
       the room from it on a resume. Everything timed runs on the chapter's
       own clock, which advances only in play, so a menu, a cutscene or a
       card never lets a step fire behind the player's back. */
    let phase = 'arrive';
    let arrivedAt = 0;                 // v7.2: the moment he reached the bed; the whistle waits on it
    let booted = false;
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    /* THE LINE THAT WOULD NOT PLAY (v8.0). Chad: "when talking to the soldiers
       or recruits, nothing happen, and i have to click many times to get their
       voicelines to play. And it is not always playing." Measured on the
       shipped v7.9 build, at the first frame of play: 46 samples decoded, and
       `b1day`, `k1board`, `k1three`, `n1shower` and `n1board` — every line a
       hotspot can ask for — decoded NONE of them. `snd()` returns null for a
       sample that has not decoded, so the FIRST press was silent by
       construction; and this function then booked `speak.until` for the whole
       length of the line it had not played, so every press for the next four
       seconds was refused as well. Press, silence; press, silence; press, and
       by then the bytes had landed. Exactly the report.

       Three changes, and the first one alone is the fix:
       - the window is booked only if the sound actually STARTED (worldSfx
         hands back the source, or null);
       - a cold press is HELD rather than dropped — the decode is already
         running, so the line fires the moment it lands (up to three seconds,
         after which the press is let go rather than arriving out of nowhere);
       - and what a line was going to make happen — a talk take, a follow-up —
         rides with it as `onStart`, so the animation and the voice cannot come
         apart when one of them waits.
       `kit.warmSounds` above makes the held path rare rather than routine. */
    /* and the decodes themselves, kicked the moment the chapter is built. The
       film's cues are warmed by the engine; the DAY's were not, which is what
       made the first press of E silent. Named rather than globbed, so a new
       line has to be added here on purpose — the same discipline as the cue
       table: a sound nobody warms is a press that waits. */
    const PLAY_LINES = ['b1day', 'b1sleep', 'e1backbunk', 'e1knock',   // v8.9: 'dooropen2' left with the door hotspot — it is scene A's cue now, and the film warms its own
      'k1board', 'k1three',
      'n1bedfail', 'n1bedok', 'n1board', 'n1fallin', 'n1hear', 'n1late',
      'n1lights', 'n1shower', 'n1wake', 'pushups', 's1again', 's1fallin',
      's1late', 's1lights', 's1standby', 'switchoff', 'whistle',
      'hudlock',                    // v8.8: the bed zone's own trigger
      'platoonmarch',               // v9.2: the camp's pass-by, fired from ambientTick
      'b1hurry', 'k1hurry',          // v9.3: the two who shout on the run back
      // v9.5: the headcount, the tenth voice, and the toggle rope
      'e1count', 'e1extra', 'e1rope', 'n1one', 'n1rope',
      'n1ghost',                     // v9.6: the man in the shower
      'c1two', 'c1three', 'c1four', 'c1five', 'c1six', 'c1seven', 'c1eight',
      'c1nine', 'c1ten'];
    if (warmSounds) warmSounds(PLAY_LINES);

    /* v8.1: and it is CLEARED by reset(), because it is stated in the
       chapter's own clock and that clock goes back to zero on a replay.
       Chad: "replaying the chapter disables the interactions with the
       bunkmates, and sergeants, why?" — measured on the shipped v8.0
       build, sayLine('b1day') returned true before a reset and false
       after it, because `until` still held a time from the run just
       finished and the new day had to catch up to it. A real playthrough
       banks a minute or two of day, so the whole replayed chapter was
       mute. `speakReset` is what reset() calls; nothing else may write
       these two from outside. */
    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    function sayLine(name, vol = 1, onStart) {
      if (!worldSfx) return false;
      if (dayClock.t < speak.until) return false;
      const start = () => {
        speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25;
        if (kit && kit.said) kit.said(name); if (onStart) onStart();
      };
      if (worldSfx(name, vol)) { start(); return true; }
      if (soundOff && soundOff()) { start(); return true; }          // (v35.0: a line is a beat, heard or not, as in every chapter since episode 3's third: muted, it was waited for three seconds and dropped)
      speak.pending = { name, vol, start, give: dayClock.t + 3 };
      speak.until = dayClock.t + 0.2;            // a breath, not the line's length
      return true;
    }
    /* the frame's half of the above: retry a held line until it lands */
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    /* ------------------------------------------------ THE COUNT-OFF (v9.5)

       Nine men number off and the answer comes back ten. A count-off is a
       CADENCE, so it cannot be laid out with `after()` at times typed in by
       hand: `sayLine` refuses a line while another is still speaking, and on
       a box drawing one frame a second several `after` slots flush in the
       same tick — the first would speak and the rest would be swallowed, and
       a silent count-off is the whole beat gone with no error.

       So the count runs off its own small queue, gated on the SAME clock the
       refusal is stated in. One item leaves when the last line's window has
       closed and this item's own gap has passed; a line whose bytes have not
       landed goes into `speak.pending`, which holds the queue rather than
       losing the number (the v8.0 law). A function in the queue runs under
       the same gate, which is how the encik's answer waits for the tenth
       voice to finish saying a number nobody called.

       GAP is 0.35 s on top of each take's own length, measured: the numbers
       are 0.47 to 0.99 s, so the onsets land 0.82 to 1.34 s apart — a
       shouted count-off, not a roll call. */
    const countQ = [];
    let countAt = 0;
    const COUNT_GAP = 0.35;
    function countReset() { countQ.length = 0; countAt = 0; }
    function runCount() {
      if (!countQ.length) return;
      /* the queue belongs to the punishment beat and to nothing else: if the
         phase has moved on (a resume, a reset, a menu into a new run), the
         numbers go with it rather than arriving in the middle of something */
      if (phase !== 'punish') { countReset(); return; }
      if (speak.pending) return;
      if (dayClock.t < countAt || dayClock.t < speak.until) return;
      const it = countQ.shift();
      if (typeof it === 'function') { it(); return; }
      countAt = dayClock.t + (SECS[it] || 1) + COUNT_GAP;
      sayLine(it);
    }

    /* the sergeant's lines ride his talk take; the buddy's and the
       bunkmate's ride theirs.
       v8.1: the bunkmate's take was `mixamo.com` and `assets/fbonosling.glb`
       HAS NO CLIP OF THAT NAME — it ships Running, Walking,
       Gesture_with_Hand_on_Gun, Gun_Hold_Left_Turn, Idle_6 and
       Rifle_Charge_inplace and nothing else. `mixamo.com` was the FOUR-
       animation admin tee's own FBX name, and it was left behind at v7.5
       when the bunkmate stopped being the admin tee and became the FBO
       without a rifle; `rig.play` of a take a rig does not have is a no-op
       by design, so from v7.5 to v8.0 he stood dead still through both of
       his lines. The FBO carries no talking take at all — its one gesture,
       `Gesture_with_Hand_on_Gun`, is a CROUCH (photographed) — so
       `Talk_with_Left_Hand_Raised` is retargeted onto him from `fbosling`,
       whose skeleton is the same 27 mixamorig bones but whose REST pose is
       up to 22 degrees away at the forearms and feet: measured, which is why
       this went through `tools/retarget.mjs` in world space and not
       `borrowclips`.
       v8.2: and the retarget was RETIRED — Chad's new FBO files carry
       `Talk_with_Left_Hand_Raised` as their OWN take, authored against their
       own rest pose, which beats any transplant (v5.20's law).
       v8.3: and the bunkmate left the FBO rig entirely, so his line rides the
       admin tee's own `Talk_with_Hands_Open`. Every take named here is now a
       take its own rig actually ships — which matters more than it reads,
       because a rig sent to a take it does not have is a silent no-op, and
       that is the bug this whole comment was written about. */
    function castSay(rig, name, take, idle) {
      return sayLine(name, 1, () => {
        rig.play(take, 1, 0.3);
        after((SECS[name] || 2.5) + 0.2, () => { if (rig.cur === take) rig.play(idle, 1, 0.4); });
      });
    }
    const TALK_NOSL = 'Talk_with_Hands_Open';         // v8.3: the admin tee's own talking take
    const TALK_SLING = 'Talk_with_Left_Hand_Raised';  // v8.2: the sling FBO's own take
    const sgtSay = (name) => castSay(sergeant, name, TALK_SLING, 'Idle_3');
    function setPhase(p) {
      phase = p;
      if (kit) kit.setPhase(p);
    }
    /* v7.3: THE DAY IS RESUMABLE, so every award it hands out must be
       idempotent. `kitConduct` dedupes the NOTES and never the numbers, so a
       Continue in the middle of the day banked the same +4 a second time.
       Each of the day's awards carries its own note, and the note is the
       receipt: if it is already on the card, the award has been paid. */
    function bankedHas(note) {
      if (!kit || !kit.getConduct || !note) return false;
      return kit.getConduct().notes.indexOf(String(note)) >= 0;
    }
    function bank(d) {
      if (!kit || !d) return;
      if (d.note && bankedHas(d.note)) return;
      kit.conduct(d);
    }
    /* lying in bed at three in the morning, before the decision and while it
       is open — the bed is the thing he acts on in both */
    const abed = () => phase === 'night' || phase === 'decide';
    /* v7.4: and LYING DOWN AT ALL, whichever phase. Getting up needs the bed
       to be the thing you act on, and the bed is what you are lying on — it
       is under the lens and off screen, so `inView()` said no and there was
       no way to stand up again. v7.1 special-cased three in the morning and
       never the daytime, which made the bed a TRAP by day. */
    const lying = () => !!(kit && kit.getPose && kit.getPose() === 'lying');

    /* THE BEDS are the chapter's, and the night changes them: the day's room
       tone crosses to the night's, the episode's bed comes in under it,
       and the shower is a loop the block turns on. `DATA.ambience.beds` is
       what the engine reads every frame, so the chapter writes the mix
       there — a loop at 0 is never even decoded. */
    /* v9.2, Chad: "Add more ambient music and sound effects throughout this
       entire ep2 chp1 chapter." Two of the three are BEDS and go here.

       `e2day` is the day's music, and it exists because `e2bed` is the
       NIGHT's: from the end of the film to lights out the chapter had no
       music at all, only room tone. It is the same shape as e2bed on the
       other side of `nightK`, so the two cross at lights out rather than one
       starting into silence — and it is pitched under e2bed (0.26 against
       0.30) because the day is the half of the chapter the boy narrates
       across, and a bed that has to be talked over is a bed that gets turned
       down. Its energy is below 120 Hz by measurement, which is the same
       masking reasoning as the v5.27 duck: out of the band his voice lives in.

       `campamb` is the camp OUTSIDE — wind across the tarmac, a treeline,
       a far building's hum. It is keyed to `outK` (below) rather than run
       flat, because the bunk is a room and the square is not: standing on
       the parade square with the same outdoor bed you had by your bed would
       say the two places sound alike, and the whole of the fall-in is the
       walk between them. It stays audible indoors (the bunk's windows are
       louvred and its balcony side is open) and thins at night.

       v9.7, Chad: "I also want the entire chapter to have an ominous,
       dark, unsettling ambient music constantly playing." `e2dread` is
       that, and it is the one bed here that is keyed to NOTHING — not
       nightK, not outK, not a phase — because "the entire chapter" is the
       ask and a dread that comes and goes is a dread the player learns to
       read. It runs under the film as well as under play.

       The level is 0.26, and it was priced rather than picked. Measured
       against `n1A1` in the band his voice lives in (120-500 Hz): the
       narration sits at -27.1 dBFS, and the bed at 0.26 lands at -43.9 —
       QUIETER there than either e2bed (-39.5) or e2day (-38.9), because
       80.7 % of this take's energy is under 120 Hz and only 13.8 % is in
       the speech band. That is why the other candidate was thrown out: it
       put 36.2 % of itself straight on top of him. Summed with e2day and
       campamb at their loudest, the day mix reaches -37.2 against his
       -27.1 — 9.9 dB of margin, and 17.9 once the v5.27 duck takes every
       non-voice source down 8 dB while anybody speaks. The bed costs
       1.1 dB of the margin the chapter already had. */
    let nightK = 0, showerVol = 0, outK = 0;
    function mixBeds() {
      DATA.ambience.beds = [
        ['bunkday', 0.24 * (1 - nightK)], ['bunknight', 0.22 * nightK],
        ['fanloop', 0.14 - 0.04 * nightK], ['clocktick', 0.06],
        ['e2bed', 0.30 * nightK], ['e2day', 0.26 * (1 - nightK)],
        ['campamb', (0.15 + 0.26 * outK) * (1 - 0.55 * nightK)],
        ['e2dread', 1.0],                     // v9.7: flat, the whole chapter. v10.4: a NEW bed (mid-range, the one a phone speaker can carry — masters/v10.4/make.sh) at 0.85: it is THE music now, Chad's third ask. v10.7: 1.0, and the file is levelled by RMS (bed C averaged 4 dB under the v10.4 pad when peak-matched — "buried under everything")
        ['showerrun', showerVol]];
    }
    mixBeds();
    const tweens = [];                       // { get, set, to, t, secs }
    function tween(get, set, to, secs) { tweens.push({ from: get(), to, t: 0, secs: Math.max(0.01, secs), set }); }
    function runTweens(dt) {
      for (let i = tweens.length - 1; i >= 0; i--) {
        const w = tweens[i]; w.t = Math.min(1, w.t + dt / w.secs);
        const k = w.t * w.t * (3 - 2 * w.t);
        w.set(w.from + (w.to - w.from) * k);
        if (w.t >= 1) tweens.splice(i, 1);
      }
    }

    const SGT_DOOR = { x: 1.3, z: -2.9, ry: -0.02 };           // by the entrance, square down the room (v7.9)
    /* v7.5: the fall-in is staged IN VIEW of the opening (z ±1.2), not
       behind the wall segment — that is why the sergeant "went missing" at
       the whistle. He stands at the parapet end facing the section; the
       recruits line up on the yellow line facing the square. */
    /* v9.2: THE INSPECTION. Chad: "The encik and sergeant walks further front,
       and faces the line of fall-in bunkmates, which means they are facing in
       the direction of the bunk entrance." So both stand PAST the rank and
       turn back down it — `ry` −π/2 is facing −x, which is the line, the
       balcony and the bunk door behind it, exactly as the recruits' +π/2 is
       facing the other block.
       They go round the rank's flank rather than through it. Their path out
       would otherwise cross x 14 between z ±1, which is where two recruits are
       already standing by the time the seniors step off (they are `last`), so
       each carries a `via` down the −z flank at a lane of his own — 1.0 m
       apart — and comes in along the front of the line. */
    const SGT_LINE = { x: SQ.sgt, z: 0.9, ry: -Math.PI / 2,
                       via: [{ x: 9.6, z: -5.4 }, { x: SQ.sgt, z: -5.4 }] };
    const LINE_X = SQ.line - 0.35;                             // past this, he is on the line
    const LIE_Y = BED.low + 0.14, LIE_YAW = -Math.PI / 2;      // his eye on the pillow, looking along the bed to the aisle
    /* v9.4: THE STANDBY BED IS A LAYOUT, NOT A ROLL CALL. Chad: "have the
       player drag item icons on the left to the right, it has to match the
       right icons ... Use the 4 attached images as the items to be dragged."
       Four items, not eight, because a drag needs a target big enough for a
       thumb and four rows is what fits a phone twice over.
       The icon is a FUNCTION: both columns draw every item, and one canvas
       cannot be in two places at once. */
    const ITEM_GLYPH = ['Towel', 'Boots', 'Field dressing', 'Cord'];   // which glyph, whatever the sheet calls it
    const BED_ITEMS = ITEM_GLYPH.map((g, i) => ({
      id: 'i' + (i + 1),
      label: DATA.words['item' + (i + 1)] || g,
      icon: () => itemIcon(cnv, g)
    }));

    /* v8.2: this SETS them — the reset, the resume, and the boot. Walking them
       is `fallOut`'s job, because the sergeant and the encik have to be in the
       same party as the recruits or they draw a lane somebody else is already
       standing in (measured: the encik and a recruit at 5.6, -0.84, 0.00 m
       apart). One sort, one lane deal, ten men. */
    function putSergeant(at, snap) {
      marchStop(sergeant);
      sergeant.group.position.set(at.x, 0, at.z);
      sergeant.group.rotation.y = at.ry;
      if (sergeant.play && sergeant.idle) sergeant.play(sergeant.idle, 1, 0);
      /* v8.2: the encik goes where the sergeant goes — to the parapet for the
         fall-in, back into the bunk after it. He is senior, so he stands
         BESIDE him rather than in the rank with the recruits, and he goes on
         his own two feet — `Walking`, at 1.35 m/s,
         down the same lane, because a man of his age and rank walks where a
         recruit runs. `snap` is the resume and the reset. */
      const e = (at === SGT_LINE) ? ENC_LINE : ENC_DOOR;
      marchTo(encik, e, 'Walking', WALK_SPD, true);
    }

    /* v9.5: and this WALKS them there, where `putSergeant` stands them there.
       Two different things, and the fall-in has needed both since v8.2 —
       lights out needs the walking one. Their two routes already separate
       themselves: SGT_LINE's `via` runs down the -z flank at z -5.4 and
       ENC_LINE's at -6.4, so the lanes only have to keep them apart inside
       the room, and 0.35 m either side of the gangway's centre does that
       inside its clear window (z +/-1.10). */
    function seniorsOut() {
      marchTo(sergeant, SGT_LINE, 'Walking', WALK_SPD, false, 0, 0.35);
      marchTo(encik, ENC_LINE, 'Walking', WALK_SPD, false, STAGGER, -0.35);
    }

    /* v8.7: REACHING THE BED IS A MOMENT. Chad: "have a nice trigger sound
       and flashing effect to show the player successfully entered the area
       and reached his bed. the camera view should then immediately lock
       towards facing the room and the fall in area, so the player knows
       whats going on next." Two sounds a frame apart (a confirm and a low
       thump under it), the kit's screen flash, the phone buzzing, and the
       circle blowing out — then the HUD's own two beats, which the engine
       plays for any objective that changes. */
    const camFace = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));
    function reachedBed(kind) {
      flareAt = performance.now() / 1000;
      /* v8.8: `hudlock` — a sub thump, a metal latch and a chord ringing out,
         written for this moment. The first pass borrowed the menu's confirm
         beep and it sounded like one. */
      if (worldSfx) worldSfx('hudlock', 0.95);
      if (kit) { kit.flash({ color: '#FF2A18', secs: 0.6 }); kit.haptic([30, 45, 90]); }
      if (!kit) return;
      lookToRoom();
      if (kind === 'arrive') { kit.objective(DATA.words.objStood); return; }
      /* v9.5, Chad: "When the player goes back into his bed area of effect, i
         want it to automatically steer the camera view back to face the bunk
         (just like the first time the aoe triggers) and automatically trigger
         the standby bed game menu, and remove the existing 'tap on bed'
         interaction as it is not needed."
         The lens turn takes 0.55 s, so the test stands itself up a beat after
         that rather than on the same frame: the player sees where he is
         before a panel arrives over it. The panel is the brief, which waits
         for START (v8.7), so nothing is timed until he presses it. */
      after(0.9, () => {
        if (phase !== 'standby') return;
        setPhase('standbybed');
        runStandbyBed();
      });
    }
    /* The lens goes to the room and the balcony — where the whistle is about
       to come from. Over half a second rather than on one frame: a snap at
       this speed reads as a bug, and the player keeps the mouse throughout
       (the tween writes an absolute angle, so letting go of it hands control
       straight back). */
    function lookToRoom() {
      const yFrom = yaw.rotation.y;
      const yTo = camFace(yaw.position.x, yaw.position.z, LINE_X, 0);
      const d = Math.atan2(Math.sin(yTo - yFrom), Math.cos(yTo - yFrom));   // the short way round
      tween(() => 0, k => { yaw.rotation.y = yFrom + d * k; }, 1, 0.55);
      const pFrom = pitch.rotation.x;
      if (Math.abs(pFrom) > 0.01) tween(() => 0, k => { pitch.rotation.x = pFrom * (1 - k); }, 1, 0.55);
    }

    /* ---- arrive: find bed one */
    function beginArrive() {
      setPhase('arrive');
      if (!kit) return;
      kit.objective(DATA.words.objArrive);
      kit.waypoint({ x: PILE_POS.x, y: 1.0, z: PILE_POS.z });
    }
    /* ---- fall in: the whistle, the line, the count */
    let fallTimer = null, fallLate = false;
    function beginFallIn(snap) {
      setPhase('fallin');
      /* v7.3: on a RESUME the lateness is read back off the card rather than
         reset — the penalty is already banked, so a second run of the
         fall-in must not hand him the on-time bonus on top of it. */
      fallLate = bankedHas(DATA.words.noteLate);
      if (worldSfx) worldSfx('whistle', 0.9);
      /* The sergeant is not marched: he is ALREADY outside when the whistle
         sounds — that is what the player hears, and he is never seen leaving
         the room. The encik walks out after the section; a sergeant-major
         does not run for his own whistle. */
      fallOut(true, snap);      // v8.2: and everyone else goes out on foot
      /* v9.5: and the tenth man arrives. He fades in over three and a half
         seconds WHILE the section is still running out — the furthest man is
         formed up inside six — so by the time anyone can see the line he is
         simply standing in it. A ghost who fades in under your eye is a
         special effect; one who is already there is the beat. */
      ghostLineShow(true, snap ? 0 : 3.5);
      after(1.2, () => sgtSay('s1fallin'));
      after(4.6, () => sayLine('n1fallin'));
      if (!kit) return;
      /* v8.7: `complete: false` — the whistle INTERRUPTS standing by, and
          being already late is not an order finished. The HUD must not
          congratulate a player for either. */
      kit.objective(fallLate ? DATA.words.objLate : DATA.words.objFallIn, { complete: false });
      kit.waypoint({ x: SQ.line, y: 1.0, z: 0 });
      if (fallLate) return;                       // the clock has already run out on him
      /* v9.2: 14 s became 17. Chad: "Since the player has to walk further
         distance to the parade square, add 3 more seconds to the timer." The
         line moved from x 7.25 to x 14 — about six metres further from the
         bed than the balcony's was. */
      fallTimer = kit.timer(17, () => {
        fallLate = true; fallTimer = null;
        sgtSay('s1late');
        after(3.6, () => sayLine('n1late'));
        bank({ s: -3, a: -2, note: DATA.words.noteLate });
        kit.objective(DATA.words.objLate, { complete: false });   // v8.7: the clock beat him
        /* v7.4: AND THE FALL-IN ENDS. Before this the timer paid out its
           penalty and then the chapter went on waiting for the line for
           ever — a player who was slow (or, before the gangway, any player
           at all) was stuck with nowhere the day could go. The sergeant has
           you now: the beat plays out and the day moves on.
           v8.3: the push-ups moved OUT of here and into `punishBeat`, which
           runs either way — the section is knocked down whether or not you
           made the line, so the penalty for being late is the sergeant's line
           and the numbers, not the exercise. */
        after(6.0, () => { if (phase === 'fallin') onTheLine(); });
      });
    }
    /* v7.4: the rest of the section falls in TOO. Chad, playing: "shouldnt
       you make all the bunkmates run outside to fall in too? why are they
       stuck in the bunk?" — they were, because the whistle only ever moved
       the sergeant. Neither rig carries a walk take (the file ships an idle
       and a talk and nothing else), so they are PLACED rather than walked:
       on the whistle the bunk empties behind you and the squad is already
       forming up, which is also the truth the chapter tells out loud when
       you are last. `BUNK_AT` remembers where each stood so they go back. */
    /* v8.0: AND SOMEBODY ACTUALLY DOES THEM. Chad, on v7.1: "suddenly it says
       you the last one with 20 push ups, and there is push up sounds, but im
       not actually doing anything on my screen." The sound had nothing to look
       at because no rig in the chapter carried the take; Chad's nine-animation
       admin tee does, as three of them — down, the reps, and back up. The buddy
       drops on the line beside you while the sergeant's line lands. Measured
       against the beat it has to fit inside: the take is 2.71 s down, 1.63 s a
       rep and 3.21 s up, so three reps is 10.8 s, and the fall-in ends 9.0 s
       after the penalty with the squad sent back 6.5 s after that — 15.5 s of
       room. `fallOut(false)` puts him back on his idle whatever happened, so a
       skipped phase can never leave a man face-down in the bunk. */
    /* v8.3: THE WHOLE SECTION DROPS, not just the buddy (Chad: "They should
       all be doing push ups"). Every man in the bunk is the admin tee now, and
       the tee carries the three takes as its own, so the same three beats
       drive the two named rigs AND the crowd through `crowdPlay`. The clip
       lengths are the file's, measured: 2.71 s down, 1.63 s a rep, 3.21 s up.
       Returns how long the whole thing takes, so the beat that follows can be
       scheduled off it rather than off a number copied by hand. */
    const PU = { DOWN: 2.71, REP: 1.63, UP: 3.21, N: 3 };
    const PU_SECS = PU.DOWN + PU.REP * PU.N + PU.UP;
    function sectionPushUps() {
      const rigs = [buddy, bunkmate].filter(r => r && r.group && r.group.visible);
      const drop = (take, fade, once) => {
        for (const r of rigs) r.play(take, 1, fade, once);
        for (const c of bunkCrowds) crowdPlay(c, take, fade);
      };
      drop('idle_to_push_up', 0.3, true);
      after(PU.DOWN, () => drop('push_up', 0.15));
      after(PU.DOWN + PU.REP * PU.N, () => drop('push_up_to_idle', 0.2, true));
      after(PU_SECS, () => { for (const r of rigs) r.play('Idle_9', 1, 0.3); for (const c of bunkCrowds) crowdPlay(c, null, 0.3); });
      if (worldSfx) worldSfx('pushups', 0.9);
      return PU_SECS;
    }
    /* ------------------------------------------------- THEY GO ON FOOT (v8.2)

       v7.4 PLACED the section on the line, and said why: "neither rig carries
       a walk take (the file ships an idle and a talk and nothing else)".
       Chad's three new models end that — every one of them carries `Walking`
       and `Running`, and both are measured IN PLACE (the hips travel 0.02 to
       0.04 m over the cycle), which is exactly the shape ch5's tang-ki has
       walked on since v5.07: play the take, glide the group.

       THE ROUTE IS THE ONE THE ROOM HAS. A cast path obeys no collision
       (v5.03), so it is routed by hand rather than trusted:

         out of the bed row to the GANGWAY LANE at z 0 — the lane v7.4 cut
         through the balcony-side row, which is clear of a bed or a locker
         for z +/-1.10;
         east through the balcony opening (z +/-1.2 in the +x wall);
         then across the open balcony to his place on the yellow line.

       Nobody crosses the long table (z 2.55, x +/-1.80) or a bed row
       (x +/-4.6), in either direction, because the lane is z 0 and the
       turn out of it happens at the man's own x.

       Speed is casting, not physics: a recruit hearing that whistle RUNS
       (2.6 m/s, `Running`), and the sergeant-major who called it WALKS
       (1.35 m/s, `Walking`). The furthest man covers about 15 m, so he is
       formed up inside 6 s of a 14 s fall-in. The sergeant himself is not
       marched: he is already outside when the whistle sounds, which is
       what the player hears.                                              */
    /* Each man gets his OWN lane z rather than all sharing z 0: measured with
       one shared lane, the two recruits at x 3.25 turned into it from opposite
       sides and stood in the same place, 0.00 m apart. The spread stays well
       inside the window that is actually clear — the gangway is free of a bed
       or a locker for z +/-1.10 and the balcony opening is z +/-1.2 — so a
       lane at +/-0.45 crosses nothing, and three lanes plus the stagger read
       as a loose file rather than a column of one. */
    const GATE_OUT = 6.6, GATE_IN = 5.6, WALL_X = 6.0;
    /* Cycling three lanes was not enough: the two recruits who share x -3.25
       drew the same lane and stood on the same turn point 0.08 s apart. Every
       man gets his OWN lane instead — nine of them, 0.21 m apart, spanning
       +/-0.84, which stays inside both the gangway's clear window (z +/-1.10)
       and the balcony opening (z +/-1.2). Two men may still CROSS at speed;
       none of them ever stands where another is standing. */
    /* LANES ARE DEALT IN ORDER OF WHERE HE STANDS, not in dispatch order. A
       man deeper in -z is given a deeper -z lane, so two paths can never
       cross: measured with lanes dealt by dispatch order, the two recruits
       who share x 3.25 ran at each other's lane from opposite sides and
       passed through the same point, 0.04 m apart. Eleven lanes across
       +/-0.98, inside both the gangway's clear window (z +/-1.10) and the
       balcony opening (z +/-1.2). */
    const laneOf = (n, of) => {
      const N = Math.max(1, (of || 11) - 1);
      return -0.98 + 1.96 * (Math.min(n, N) / N);
    };
    const marchers = [];
    function marchLegs(from, to, lane = 0) {
      const legs = [];
      if ((from.x < WALL_X) === (to.x < WALL_X)) { legs.push({ x: to.x, z: to.z }); return legs; }
      const LANE_Z = lane;
      /* He only turns into his lane at his own x when he is INSIDE, where
         there are beds either side of him. Coming off the balcony he heads
         straight for the door across open floor — measured, that first
         turn-in-place leg put a man on the yellow line exactly where the
         next man was still standing. */
      if (from.x < WALL_X && Math.abs(from.z - LANE_Z) > 0.05) legs.push({ x: from.x, z: LANE_Z });
      legs.push({ x: from.x < WALL_X ? GATE_OUT : GATE_IN, z: LANE_Z });
      /* v9.2: a destination may name the way it wants to be reached. The two
         seniors use it to walk round the rank's flank instead of through it. */
      if (to.via) for (const v of to.via) legs.push({ x: v.x, z: v.z });
      /* Once he is THROUGH the wall the balcony is open floor, so he cuts
         straight to his place on the line. Routing that leg through
         {to.x, LANE_Z} as well put all eight men on the same point before
         they fanned out — a pile-up, measured. Coming back IN he still turns
         at his own x, because inside there are beds either side of him. */
      if (to.x < WALL_X && Math.abs(to.z - LANE_Z) > 0.05) legs.push({ x: to.x, z: LANE_Z });
      legs.push({ x: to.x, z: to.z });
      return legs;
    }
    function marchStop(rig) {
      for (let i = marchers.length - 1; i >= 0; i--) if (marchers[i].rig === rig) marchers.splice(i, 1);
    }
    /* `snap` puts him at the destination at once — the resume path, and any
       reset, where a man must simply BE where the phase says he is. */
    function marchTo(rig, to, take, spd, snap, wait, lane) {
      if (!rig || !rig.group) return;
      marchStop(rig);
      if (snap) {
        rig.group.position.set(to.x, 0, to.z); rig.group.rotation.y = to.ry;
        if (rig.play && rig.idle) rig.play(rig.idle, 1, 0);
        return;
      }
      const legs = marchLegs(rig.group.position, to, lane || 0);
      if (rig.play && take) rig.play(take, 1, 0.25);
      marchers.push({ rig, legs, i: 0, to, spd, wait: wait || 0, take });
    }
    function marchTick(d) {
      for (let i = marchers.length - 1; i >= 0; i--) {
        const m = marchers[i];
        if (m.wait > 0) { m.wait -= d; continue; }      // he has not stepped off yet
        const g = m.rig.group, leg = m.legs[m.i];
        /* v9.3: his legs keep up with his body — see STRIDE.
           And the take is STARTED here, not merely rated: `marchTo` asks for
           it once, at step-off, and `rig.play` is a no-op on a rig whose
           model has not landed yet — the loader then puts him on his IDLE,
           so a man whose bytes arrive mid-march used to glide the entire way
           with no walk at all. Found by probe: strideRate was called ZERO
           times in a march the sergeant completed. `rig.play` returns early
           when he is already on the take, so this costs nothing per frame. */
        const wact = m.rig.acts && m.take && m.rig.acts[m.take];
        if (wact) {
          if (m.rig.cur !== m.take) m.rig.play(m.take, 1, 0.25);
          wact.setEffectiveTimeScale(strideRate(m.take, m.spd, d));
        }
        let dx = leg.x - g.position.x, dz = leg.z - g.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.02) g.rotation.y = mixAngle(g.rotation.y, Math.atan2(dx, dz), Math.min(1, d * 6));
        const step = m.spd * d;
        if (step >= dist) {
          g.position.set(leg.x, 0, leg.z);
          if (++m.i >= m.legs.length) {              // arrived: face the way the spot faces, stand
            g.rotation.y = m.to.ry;
            if (m.rig.play && m.rig.idle) m.rig.play(m.rig.idle, 1, 0.3);
            marchers.splice(i, 1);
          }
        } else {
          g.position.x += dx / dist * step;
          g.position.z += dz / dist * step;
        }
      }
    }
    // shortest-arc angle mix, so a man never turns the long way round
    function mixAngle(a, b, k) {
      let dd = (b - a) % (Math.PI * 2);
      if (dd > Math.PI) dd -= Math.PI * 2;
      if (dd < -Math.PI) dd += Math.PI * 2;
      return a + dd * k;
    }

    /* Speeds are casting, not physics: a recruit who hears that whistle RUNS,
       and the sergeant-major who blew it walks. STAGGER is what makes it read
       as eight men rather than one body — measured without it, all eight
       stepped off on the same frame and met at the same doorway. */
    const RUN_SPD = 2.6, WALK_SPD = 1.95, STAGGER = 0.22;

    /* ---- WHY A MARCHING MAN GLIDES, and the one number that fixes it (v9.3)

       Chad: "why does the sergeant float and glide to the parade square
       instead of walking? It already has walking animation." He does play it.
       The glide is a CLOCK MISMATCH, and it is invisible on a fast machine:

         marchTick(d)          runs on WALL time, capped at 0.5 s a frame
         r.mixer.update(dt)    runs on the ENGINE's dt, CLAMPED to 0.05 s
                               (src/main.js: Math.min(clock.getDelta(), 0.05))

       Above 20 fps the two agree and the legs keep up. Below it they diverge
       by exactly d/dt — 1.3x at 15 fps, 2x at 10, 4x at 5 — so the body
       outruns the stride by that factor and the man skates. It is worst
       precisely when the phone is hot, which is the only condition Chad
       plays in.

       So the take's rate is driven from the ground speed the body ACTUALLY
       covered this frame: the mixer advances the clip by dt * ts seconds,
       which carries natural * dt * ts metres of stride, and we want that to
       equal spd * d.

       STRIDE is measured, not guessed — each take isolated (every other
       action stopped: a clip blended under an idle reads HALF its stride)
       and stepped by action.time, 48 poses, one foot's travel in the
       GROUP's own frame, doubled for the two steps in a cycle:

         Walking  sergeant 1.437  encik 1.368  admintee 1.416  botak 1.333
         Running  sergeant 2.678  encik 2.547  admintee 2.606  botak 2.455

       One number per take: the 4 % spread between rigs is far under what an
       eye can see, where the mismatch it replaces reached 400 %. Note that
       RUN_SPD 2.6 already sat dead on the run take's own speed, which is why
       only the WALKERS were ever reported as gliding. */
    const STRIDE = { Walking: 1.39, Running: 2.57 };
    let frameDt = 1 / 60;
    const rateLog = [];          // what was actually WRITTEN, for stage.marchRate()
    function strideRate(take, spd, d) {
      const nat = STRIDE[take]; if (!nat) return 1;
      const ts = (spd * d) / (nat * Math.max(1e-4, frameDt));
      const out = Math.max(0.35, Math.min(4, ts));   // a stalled frame never blurs him
      rateLog.push({ take, spd, d: +d.toFixed(4), dt: +frameDt.toFixed(4), ts: +out.toFixed(3) });
      if (rateLog.length > 120) rateLog.shift();
      return out;
    }
    const BUNK_AT = new Map();
    /* THE ORDER IS NEAREST-FIRST, and that is not a nicety. Measured with the
       party dispatched in declaration order, the recruit at the BACK of a bed
       column ran clean through the one in front of him, who had not stepped
       off yet — 0.01 m apart. A section files out the way a real one does:
       the man closest to the door goes first and the man behind him follows
       into the space he has just left. Sorting by route length gives exactly
       that, in both directions, with no special case for either. */
    function fallOut(on, snap) {
      const party = [];
      /* The two seniors WALK where the recruits run, and they are the last out
         and the last back — a sergeant-major does not race his own section. */
      for (const [r, at] of [[sergeant, on ? SGT_LINE : SGT_DOOR],
                             [encik, on ? ENC_LINE : ENC_DOOR]]) {
        if (!r || !r.group) continue;
        if (snap) { marchTo(r, at, 'Walking', WALK_SPD, true); continue; }
        party.push({ rig: r, from: { x: r.group.position.x, z: r.group.position.z },
                     to: at, spd: WALK_SPD, take: 'Walking', last: true });
      }
      for (const [r, at] of [[buddy, { x: SQ.line, z: 1.8, ry: Math.PI / 2 }],
                             [bunkmate, { x: SQ.line, z: -4.2, ry: Math.PI / 2 }]]) {
        if (!r || !r.group) continue;
        if (on) {
          if (!BUNK_AT.has(r)) BUNK_AT.set(r, { x: r.group.position.x, z: r.group.position.z, ry: r.group.rotation.y });
          if (snap) { marchTo(r, at, 'Running', RUN_SPD, true); continue; }
          party.push({ rig: r, from: { x: r.group.position.x, z: r.group.position.z }, to: at, spd: RUN_SPD, take: 'Running' });
        } else {
          const b = BUNK_AT.get(r); if (!b) continue;
          if (snap) { marchTo(r, b, 'Running', RUN_SPD, true); continue; }
          party.push({ rig: r, from: { x: r.group.position.x, z: r.group.position.z }, to: b, spd: RUN_SPD, take: 'Running' });
        }
      }
      bunkCrowdPlace(on, snap, party);   // v8.1: and so does everyone else in the room
      // the lane: by where he stands, so no two paths cross
      const byZ = [...party].sort((a, z) => a.from.z - z.from.z);
      byZ.forEach((m, i) => { m.lane = laneOf(i, byZ.length); });
      // the order of stepping off: nearest the door first, rank last
      party.sort((a, z) => (a.last ? 1 : 0) - (z.last ? 1 : 0)
                         || Math.hypot(a.to.x - a.from.x, a.to.z - a.from.z)
                          - Math.hypot(z.to.x - z.from.x, z.to.z - z.from.z));
      party.forEach((m, n) => {
        if (m.rig) { marchTo(m.rig, m.to, m.take, m.spd, false, STAGGER * n, m.lane); return; }
        crowdMarchers.push({ r: m.r, c: m.c, legs: marchLegs(m.from, m.to, m.lane),
                             i: 0, to: m.to, spd: m.spd, wait: STAGGER * n });
      });
    }
    function onTheLine() {
      if (fallTimer) { fallTimer.stop(); fallTimer = null; }
      if (!fallLate) bank({ a: 4, note: DATA.words.noteOnTime });
      punishBeat();
    }
    /* ---- the punishment: twenty push-ups, whoever you are (v8.3)

       Chad: "The encik should shout angrily 'ah take your time somemore!
       whole lot knock it down 20 push ups, go!' Even if player manages to
       fall in on time, i still want this to happen, before everyone returns
       to the bunk. When returning to bunk, encik should shout 'Now go back to
       your bunk! I want standby bed now!'"

       So it is not a penalty — it is the morning. Being on time still pays
       (+4 Awareness, banked above); being late still costs. What the encik
       does to the section is the same either way, which is the joke and also
       the truth about the place.

       Its own PHASE, so a Continue lands back in it rather than restarting
       the fall-in — the day's other six phases have been resumable since
       v7.3 and this one is no different. */
    /* they drop on "GO!", which is the shout's last word: the take is 7.31 s
       and the word lands in its final beat, so the order is heard in full
       before a man moves. */
    const PUNISH_LEAD = 6.9;
    function punishBeat(snap) {
      setPhase('punish');
      if (kit) { kit.objective(DATA.words.objPunish); kit.waypoint(null); }
      if (snap) { beginStandby(true); return; }
      encSay('e1knock');
      after(PUNISH_LEAD, () => { if (phase === 'punish') sectionPushUps(); });
      after(PUNISH_LEAD + PU_SECS + 0.5, () => { if (phase === 'punish') headcount(); });
    }
    /* ---- the headcount: nine men, and the answer is ten (v9.5)

       Chad: "after doing pushups, Encik will shout and ask everyone to report
       strength (headcount). Everyone counts, one after another, but ends up
       with one additional headcount. Encik shout, why is there an extra
       headcount, we only have X recruits! Nevermind, i want standby bed,
       now!"

       X IS NINE, and it is nine because of who is actually in the room: six
       recruits at the six beds that are not his, the buddy, the bunkmate, and
       him. So the count runs one to nine with every number correct — there is
       no mistake to find in it — and then a tenth voice says a number after
       the section has run out.

       `e1extra` REPLACES `e1backbunk` as the order back to the bunk, which is
       what he asked for; the older take stays in the pack and in the registry
       because a RESUME into this phase has already spent the shout and goes
       straight to the bed (`punishBeat(true)`), and because nothing is gained
       by deleting a line that still records what the beat used to say. */
    const GHOST_BEAT = 0.9;          // the hang before the number nobody called
    function headcount() {
      if (kit) kit.objective(DATA.words.objCount);
      encSay('e1count');
      countReset();
      countAt = dayClock.t + (SECS.e1count || 5.25) + 0.6;
      countQ.push('n1one', 'c1two', 'c1three', 'c1four', 'c1five', 'c1six',
                  'c1seven', 'c1eight', 'c1nine');
      /* one beat too long, which is what makes it wrong: every other number
         lands about a second after the last, and this one waits */
      countQ.push(() => { countAt = dayClock.t + GHOST_BEAT; });
      countQ.push('c1ten');
      countQ.push(() => encSay('e1extra'));
      countQ.push(() => beginStandby());
    }
    /* ---- the standby bed: back to the bunk, then the sequence */
    let bedTries = 0, stoodBy = false;     // v8.7: has he reached the circle this time round
    function beginStandby(resumed) {
      setPhase('standby');
      stoodBy = false;
      after(0.6, () => fallOut(false));    // v8.3: the punishment beat has already played out
      /* v9.5, Chad: "then all the bunkmates run back as set previously, and
         the ghost fades away in its spot." He does not run home with them —
         he stays where he stood and stops being there, on the same frame the
         section steps off. On a resume he is simply gone. */
      if (resumed) ghostLineShow(false);
      else after(0.6, () => ghostLineShow(false, 2.6));
      /* v9.3, Chad: "When running back to the bunk, i want some bunkmates to
         shout 'eh hurry up la, later get pushups again'." Two voices, spaced
         so the second clears the first: `sayLine` refuses a line inside
         `speak.until`, which is the previous take's length plus a quarter
         second — b1hurry is 2.16 s, so 1.2 and 3.9 leave 0.54 s of air. Not
         on a RESUME: the run home has already happened for that player, and
         being chivvied to hurry while standing at your own bed is nonsense. */
      if (!resumed) {
        after(1.2, () => { if (phase === 'standby') sayLine('b1hurry', 0.95); });
        after(3.9, () => { if (phase === 'standby') sayLine('k1hurry', 0.95); });
      }
      if (!kit) return;
      kit.objective(DATA.words.objStandby);
      kit.waypoint({ x: PILE_POS.x, y: 1.0, z: PILE_POS.z });
    }
    function runStandbyBed() {
      if (!kit) { beginFree(); return; }
      /* v7.3: a resume lands back at the bed, and the sequence's award is the
         engine's, not a note — so the receipt is checked before it re-runs.
         Standing it up again after it was already passed would pay twice. */
      if (bankedHas(DATA.words.noteBedOk)) { beginFree(); return; }
      kit.waypoint(null);
      kit.objective(DATA.words.objBed);
      sgtSay('s1standby');
      after(3.4, () => {
        /* v8.7 (Chad): "The minigame must give instructions first, before
           starting." Nothing runs until START is pressed — the first item
           used to be named and gone inside 1.3 s, while the player was
           still reading the panel it had arrived in. */
        /* v9.3 (Chad): "the minigames have no stakes, no damage, no
           repercussions ... every mistimed tap or click should have
           penalties or damage." This one had none of either: `sequence`
           counted ANY tap as a hit, and `lo: 0` meant a total failure cost
           nothing. Now each item opens a WINDOW (`lead` in, the rest of the
           slot across) and the press is graded on the engine's ladder;
           a bad press takes sanity on the spot. `zone` is the difficulty —
           the trial's LEARNING tier is 0.82 and this is a recruit's first
           standby bed, so 0.70: tighter than the trial's easiest, nowhere
           near its hardest. */
        /* v9.4: and the test itself is a DRAG AND MATCH, scored on speed.
           Chad: "Score based on speed of completion. Award awareness based
           on speed. Matching wrong icons damages awareness."
           `fast` 11 s is full marks and `slow` 30 s is none — measured
           against four drags of about 1.2 s each plus the reading; `secs` 40
           is the clock, and running it out pays the award's floor. A wrong
           drop costs 4 awareness where it happens. */
        kit.event({ kind: 'match', label: DATA.words.evBed, pairs: BED_ITEMS,
                    brief: DATA.words.bedBrief, demo: 'drag',    // v10.3: the drag shown under the title while briefing
                    secs: 40, fast: 11, slow: 30, wrongCost: 4,
                    penalty: { stat: 'awareness' },
                    award: { stat: 'awareness', lo: -6, hi: 12 } })
          .then(r => {
            if (!alive) return;
            bedTries++;
            if (r && r.ok) {
              sayLine('n1bedok');
              bank({ a: 3, note: DATA.words.noteBedOk });
              ropeBeat();
            } else if (bedTries < 2 && !(r && (r.skipped || r.aborted))) {
              sgtSay('s1again');
              after(2.3, () => sayLine('n1bedfail'));
              bank({ s: -4, note: DATA.words.noteBedFail, minigame: true });   // v14.13: a failed minigame's price, so the LP Tim Khun Paen halves it
              after(2.3 + SECS.n1bedfail + 0.5, runStandbyBed);
            } else {
              after(0.5, beginFree);
            }
          });
      });
    }
    /* ---- the extra set of toggle rope (v9.5)

       Chad: "After completing the standby bed game, Encik will shout at the
       player, 'eh bed one recruit, why your standby bed got an extra set of
       toggle rope? You better return it to your buddy!' The player then plays
       an internal monologue voiceline, saying 'I didn't know where this
       toggle rope came from, I'm sure I only had one...nevermind...'"

       It is the headcount again, in an object: the section counted one man too
       many and his bed has laid out one item too many, and neither has an
       explanation. He says "never mind" both times, which is the chapter.

       The beats are stated in the LINES' own measured lengths rather than in
       numbers typed in, so a re-generated take cannot make two voices talk
       over each other — `sayLine` would simply refuse the second and the beat
       would go silent with no error (the v8.0 law). The objective goes back to
       standing by the bed, which is true: the test is passed and there is
       nothing to do but be shouted at. */
    /* v10.3, Chad: "when the encik say 'why you have extra toggle rope' ...
       His body and face should face the player directly." He is at the door
       mark, turned into the room at 0.16 rad; the player is at bed one, 6.8 m
       off to his right. The turn is the shortest arc onto the player's
       ACTUAL position (not the bed's — a player who wandered is still the one
       being shouted at), over 0.6 s, and it lands before the line starts. */
    function faceRigAt(rig, tx, tz, secs) {
      const g = rig.group;
      const ty = Math.atan2(tx - g.position.x, tz - g.position.z);
      let d = ty - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
      const y0 = g.rotation.y;
      if (!secs) { g.rotation.y = y0 + d; return; }
      tween(() => 0, v => { g.rotation.y = y0 + d * v; }, 1, secs);
    }
    function ropeBeat() {
      if (kit) kit.objective(DATA.words.objStood);
      let t = (SECS.n1bedok || 2.5) + 0.7;
      after(t - 0.7, () => { if (alive) faceRigAt(encik, yaw.position.x, yaw.position.z, 0.6); });
      after(t, () => { if (alive) encSay('e1rope'); });
      t += (SECS.e1rope || 6.5) + 0.7;
      after(t, () => { if (alive) sayLine('n1rope'); });
      t += (SECS.n1rope || 5.7) + 0.5;
      after(t, () => { if (alive) beginFree(); });
    }
    /* ---- free: the bunk before lights out ---------------------------------
       v8.1 (Chad): "there should be a clear timer HUD on screen to show how
       many more minutes or seconds till lights out, so player knows whats
       going on." The section always ran on a 70-second clock; it just ran it
       PRIVATELY, off `dayClock` with nothing on screen, so the lights went
       out with no warning anyone could read. It runs on `kit.timer` now —
       the same seam the fall-in has used since v7.1, which paints M:SS beside
       the objective and turns it red under ten seconds — and the timer is
       what ENDS the phase, so what the player reads is what the chapter
       obeys rather than a second clock beside it. The warning is the last
       25 seconds. Going to bed early still cuts it short (`beginLightsOut`
       clears it), and `applyPhase('free')` restarts it, so a Continue in the
       middle of the evening comes back with a countdown rather than none. */
    /* v9.5, Chad: "reduce the waiting length of the timer." 70 s to 45, with
       the warning at 18 rather than 25 — the evening now carries the toggle
       rope beat in front of it (about 15 s of it), so the free time that
       follows is shorter than the wall clock says it used to be either way.
       There are four things to look at in the bunk and none of them takes
       more than a few seconds, so 45 is still more than enough to see them
       all and get back to the bed. */
    const FREE_SECS = 40, FREE_WARN = 12;          // v10.4: +3 s at Chad's ask ("3 more seconds to explore the bunk"); v10.8: +7 more ("7 more seconds to explore the bunk")
    let freeWarned = false, freeTimer = null;
    function beginFree() {
      setPhase('free');
      freeWarned = false;
      if (!kit) return;
      kit.objective(DATA.words.objFree);
      /* v10.8 (Chad: "Make the toilet interaction more obvious to find, as i think
         players will miss checking that out"): the evening's waypoint diamond sits
         on the toilet block's doorway — the one place in the bunk the chapter's
         premise lives — and the shower hotspot's reach grew 1.8 → 2.6 m. */
      kit.waypoint({ x: DOOR_WC.x, y: 1.0, z: R.z - 0.25 });
      freeTimer = kit.timer(FREE_SECS, () => { freeTimer = null; beginLightsOut(); });
    }
    /* ---- lights out: the switch, the sky, the beds, and to bed */
    function beginLightsOut() {
      setPhase('lightsout');
      if (freeTimer) { freeTimer.stop(); freeTimer = null; }   // v8.1: to bed early stops the countdown
      dropTodo();
      if (kit) { kit.objective(DATA.words.objLights); kit.waypoint(null); }
      sgtSay('s1lights');
      /* v9.5, Chad: "When lights out happen, encik and sergeant immediately
         starts to walk out of the bunk to the parade square to call it a
         night." They go on their own feet down the route the fall-in already
         proved — out of the bed rows to the gangway, through the balcony
         opening, round the rank's flank to the square — which is about twenty
         metres at 1.95 m/s, so they are still crossing the balcony when the
         screen fades at 9.6 s. That is the shot: the lights go out behind two
         men walking away. `setNightRoom` hides them at 11.4 whether or not
         they have arrived, and `reset()` stands them back at the door. */
      after(0.4, seniorsOut);
      after(2.6, () => { if (worldSfx) worldSfx('switchoff', 0.9); });
      after(2.7, () => {
        tween(() => lightK, v => setLights(v), 0, 0.7);
        tween(() => nightK, v => { nightK = v; mixBeds(); }, 1, 3.0);   // v7.5: the glass is already night
        if (kit) kit.daylight(NIGHT, 3.0);
        clockGlow.intensity = CLOCK_GLOW; balcLight.intensity = 5;
      });
      after(3.8, () => sayLine('n1lights'));
      after(7.0, () => sayLine('b1sleep'));
      after(9.6, () => { if (kit) kit.fade(1, 1.6); });
      after(11.4, () => {
        // in the dark: to bed, the day cast gone, the sleepers in, three in the morning
        yaw.position.x = HIS.x + 0.35; yaw.position.z = HIS.z; yaw.rotation.y = LIE_YAW;
        if (kit) kit.pose('lying', { y: LIE_Y, yaw: LIE_YAW, span: 1.2, secs: 0.05 });
        setNightRoom(true);
        clock.set('03:00');
        setPhase('night');
      });
      after(14.6, () => beginNight());
    }
    /* ---- 03:00 */
    function beginNight() {
      setPhase('night');
      if (kit) { kit.fade(0, 2.2); kit.objective(null, { complete: false }); }   // v8.7: waking is not an order finished
      after(2.6, () => sayLine('n1wake'));
      after(6.6, () => {
        setShower(true);
        tween(() => showerVol, v => { showerVol = v; mixBeds(); }, 0.55, 1.6);
      });
      after(8.2, () => sayLine('n1hear'));
      after(8.2, () => { if (kit) kit.presence(0.35); });
      after(8.2 + SECS.n1hear + 0.6, runFear);
    }
    /* the fear itself, on its own so a RESUME at three in the morning can run
       it too. Before v7.3 a Continue into the night restored the room and
       nothing else: no objective, no challenge, and a player lying in the
       dark with no idea what the game wanted. `decide` is the bookmark for
       after it, so the heartbeat's sanity award can never be paid twice. */
    function runFear() {
      if (!kit) { startDecision(); return; }
      kit.objective(DATA.words.objFear);
      /* v9.3: graded, and tighter. `win` was 0.19 s either side of the beat
         at 72 bpm — a quarter of the whole period, which is not timing, it
         is a nudge. 0.13 with the ladder's zone at 0.62 means only a press
         within ~25 ms of the beat reads PERFECT, and a press 90 ms out
         costs sanity where it used to cost nothing. */
      /* v9.4: A MUSIC GAME. Chad: "Think music game type of feel. Score based
         on accuracy of beats, or missed/successful beat count. Missed beats
         will deal 5 sanity damage each. It should get faster and faster per
         beat."
         Eight beats from 68 bpm, each gap 0.90 of the last and floored at
         0.42 s — so the last beats land a little over twice as fast as the
         first, and a thumb can still reach them. `missCost` 5 is his number,
         flat, paid the instant a beat is missed or fumbled; the end pays only
         what the HITS earned, capped at 8, so failing can never hand sanity
         back. Worst case is -40, which is a faint, and that is the stake. */
      /* v9.7, Chad: "very hard to nail right, it still feels off even when my
         timing is good." It was not his timing. `win` and `zone` MULTIPLY
         inside `evGrade`, and 0.15 x 0.55 made PERFECT a 2.5 ms window and
         graded anything past 28 ms as BROKEN — under a touchscreen's own
         50-100 ms tap latency, so a flawless player was charged 5 sanity on
         essentially every beat. 0.26 / 5.8 is the engine default now and the
         chapter takes it: PERFECT within 45 ms, GREAT 106, GOOD 181, SLIGHT
         302, and only a beat missed by more than half a second is BROKEN. */
      kit.event({ kind: 'heartbeat', label: DATA.words.evFear, n: 8, bpm: 68,
                  win: 0.26, zone: 5.8, lead: 1.6, accel: 0.90, minPeriod: 0.42,
                  missCost: 5,
                  penalty: { stat: 'sanity' },
                  award: { stat: 'sanity', per: 1, lo: 0, hi: 8 } })
        .then(r => {
          if (!alive) return;
          kit.objective(null); setPhase('decide');
          after(0.4, () => { if (getState() === 'play') startDecision(); });
        });
    }
    /* ---- a resume lands in the right part of the day */
    function applyPhase(p) {
      /* v7.3: THE WHOLE DAY, not three of its phases. Everything that fell
         through to `beginArrive()` used to restart the morning — the walk to
         the bed, the whistle, the fall-in and the standby bed all over
         again, every award banked a second time. Each phase now resumes
         where it stood; the awards are idempotent above, so the parts that
         DO re-run (the fall-in call, an unfinished bed) cost nothing. */
      if (p === 'fallin') { beginFallIn(true); return; }
      if (p === 'punish') { punishBeat(true); return; }   // v8.3: the shout is spent; go on to the bed
      if (p === 'standby' || p === 'standbybed') { beginStandby(true); return; }
      if (p === 'free') { beginFree(); return; }
      if (p === 'lightsout' || p === 'night' || p === 'decide') {
        nightK = 1; showerVol = 0.55; mixBeds();
        setLights(0); setNightRoom(true); setShower(true); clock.set('03:00');
        clockGlow.intensity = CLOCK_GLOW;          // v10.4: the balcony lamp is setNightRoom's (3.5 at night) — a resume used to put it back to 5
        if (kit) {
          kit.daylight(NIGHT, 0);
          yaw.position.x = HIS.x + 0.35; yaw.position.z = HIS.z; yaw.rotation.y = LIE_YAW;
          kit.pose('lying', { y: LIE_Y, yaw: LIE_YAW, span: 1.2, secs: 0.05 });
          kit.presence(0.35); kit.objective(null); kit.waypoint(null);
        }
        setPhase('night');
        /* he wakes into the fear he went to sleep in — unless the decision
           was already open when the run was saved, in which case the bed is
           simply his to act on again */
        if (p === 'decide') setPhase('decide');
        else after(1.4, () => { if (phase === 'night') runFear(); });
        return;
      }
      beginArrive();
    }

    /* v8.7: WHAT THE BED IS FOR, and nothing else. Chad: "the tap bed
       function serves absolutely no purpose, and it may make the player
       stuck." Both halves were true. Tapping the bed by day toggled the
       LYING POSE — a thing the chapter never needs the player to do (lights
       out lies him down itself) — and getting back up required the bed to be
       on screen while the bed was the thing under the lens, which is the trap
       v7.4 papered over rather than removed. It is gone.
       What is left is only what the bed can actually DO at that moment, and
       `bedWants()` below says so in one place: open the decision at three in
       the morning, begin the standby bed when the section has been sent back
       to it, and turn in early once the evening has been looked at. When the
       answer is "nothing", the badge is never offered at all (see
       pileInView), so a press falls through to the hotspots instead of
       being swallowed by a bed with nothing to say. */
    /* v9.5: BED_STANDBY is gone. v8.7 made the player press the bed to begin
       the standby bed, because reaching the circle used to start a timed test
       while he was still walking; v8.7's own brief panel solved that problem
       properly (nothing is timed until START), so the press had become a
       thing to do for its own sake. Chad: "remove the existing 'tap on bed'
       interaction as it is not needed." Entering the circle turns the lens to
       the room and stands the test up itself — see `reachedBed`. */
    /* v10.3, Chad: "do not allow the player to immediately be able to tap E
       on bed, as that would cut away the shower scene ... once that is all
       complete, then the options menu pop up on its own. If the player
       closes the options menu, then they can tap E to open the menu again.
       The only purpose here of tap E, is only to allow user to recall the
       options menu." So the bed answers at three in the morning ONLY in
       `decide` — the phase the heartbeat's own completion sets, a beat before
       it opens the decision itself — and never in `night`, which is the
       waking, the water and the fear. A press before then is not offered. */
    const BED_NOTHING = 0, BED_DECIDE = 1, BED_TURNIN = 3;
    function bedWants() {
      if (phase === 'decide') return BED_DECIDE;
      if (phase === 'free' && seen.size >= 2) return BED_TURNIN;
      return BED_NOTHING;      // 'standby' and 'standbybed': the zone and the event own it
    }
    function interactPile() {
      if (getState() !== 'play' || pileDist() >= INTERACT_R) return false;
      switch (bedWants()) {
        case BED_DECIDE: startDecision(); return true;
        case BED_TURNIN: beginLightsOut(); return true;
        default: return false;
      }
    }
    if (kit) {
      kit.objective(DATA.words.objArrive);
      kit.waypoint({ x: PILE_POS.x, y: 1.0, z: PILE_POS.z });
      kit.setPhase('arrive');
    }

