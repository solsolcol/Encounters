    /* ------------------------------------------------------------- the day
       Everything below this line runs on the CHAPTER's own clock, which is
       wall time, not the clamped frame delta (v7.1's law). */
    const dayClock = { t: 0 };
    let lastWall = 0, booted = false;
    let phase = 'line';
    let blockNow = null;                 // v14.3: the fire rule the engine was last told, so the verb is called only on a change
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    function sayLine(name, vol = 1, onStart) {
      if (!worldSfx) return false;
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25; if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (worldSfx(name, vol)) { start(); return true; }
      if (soundOff && soundOff()) { start(); return true; }          // (v35.0: a line is a beat, heard or not, as in every chapter since episode 3's third: muted, it was waited for three seconds and dropped)
      speak.pending = { name, vol, start, give: dayClock.t + 3 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    const lineQ = [];
    function queueLine(name, vol, onStart) { lineQ.push({ name, vol, onStart }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(secs) { lineQ.push({ gap: secs }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const it = lineQ[0];
      if (it.fn) { lineQ.shift(); it.fn(); return; }
      if (it.gap !== undefined) { lineQ.shift(); speak.until = dayClock.t + it.gap; return; }
      if (sayLine(it.name, it.vol ?? 1, it.onStart)) lineQ.shift();
    }
    /* the PA under every tower line: the key-up, then the voice a beat later */
    function tower(name, vol = 1) {
      queueFn(() => { if (worldSfx) worldSfx('rangepa', 0.5); });
      queueGap(0.45);
      queueLine(name, vol);
    }

    /* awards carry their own RECEIPT (v7.3): bank() pays only what is not
       already on the card, so a Continue through a serial cannot pay twice */
    function bank(o) {
      if (!kit || !kit.conduct) return;
      const had = kit.getConduct ? (kit.getConduct().notes || []) : [];
      if (o.note && had.includes(o.note)) return;
      kit.conduct(o);
    }

    function setPhase(p) {
      phase = p;
      if (!kit) return;
      /* the rounds and the magazines ride the phase string, so a Continue in
         the played moment lands with the same magazine (the plan's §13) */
      if (p === 'moment') {
        const am = kit.ammo ? kit.ammo() : { rounds: 0, mags: 0 };
        kit.setPhase('moment:r' + am.rounds + 'm' + am.mags + 's' + shots);
      } else kit.setPhase(p);
    }

    /* ------------------------------------------------------------ the flare
       One launch, one burn, one death. The sky is the kit's daylight tween;
       the hot spot over the arc and the burning hiss are the chapter's. */
    /* v13.0 (Chad: "when the scene lights up, please show the flare going up,
       with sound effects") — the flare USED to appear at 46 m already
       burning, so the light arrived with nothing on screen to explain it.
       It is fired now: a spark leaves the ground short of the berm and
       CLIMBS for RISE seconds on `flarelaunch`, decelerating the way a
       rocket does, and only at the apex does `flarepop` fire and the sky
       open. The launch is off to his right and downrange, which is where a
       man at the firing point is already looking — a launch behind him
       would be a sound with no picture, which is the bug being fixed.
       `flarePlace(k)` is the ONE copy of that arc, so the film (whose
       `flareFrame` never runs — updateNotes returns early under a cutscene)
       draws exactly the climb play draws. */
    const FLARE_RISE = 1.55;
    /* THE BALL IS SIZED BY DISTANCE, and that is measured rather than chosen.
       At the tube it is ten metres away and at the apex eighty-eight, so a
       fixed world size is either a lantern in his face or (measured on the
       shipped build, radius 0.5 m) SEVEN PIXELS on a 390 px phone — which is
       why the first pass of the climb was invisible in the photograph even
       though every number said the flare was in frame. Scaling with distance
       holds it at roughly 38–50 px the whole way up: a bright spark you can
       watch climb, which is what item 11 asked for. */
    const _fv = new THREE.Vector3();
    let flareHeadK = 1;
    function flareBallSize() {
      const d = flare.position.distanceTo(camera.getWorldPosition(_fv));
      flareBall.scale.setScalar(Math.max(0.6, Math.min(4.2, d * 0.045)) * flareHeadK);
    }
    /* WHERE it is fired from is a framing number, not a taste: from the
       firing point the launch has to be inside a PORTRAIT PHONE's horizontal
       half-view, which the 72-degree VERTICAL lens makes about 21 degrees
       (AUDIT Part One). At (HIS.x + 5.2, -4.2) it sat 36.6 degrees off the
       lane and a phone player would have heard a launch he could not see —
       the bug being fixed, in a different form. 2.2 m right and 6 m out is
       17.2 degrees: in frame on a phone, still clearly off his own lane. */
    const FLARE_FROM = { x: HIS.x + 2.2, y: 1.1, z: -6.0 };
    let flareApexX = HIS.x;
    /* THE ARC IS A FUNCTION, not a side effect on `flare.position`. The smoke
       has to be laid down at the k each puff belongs to, and `flarePlace` has
       already moved the head to the CURRENT k by the time the catch-up loop
       runs — so asking the light where it is answers the wrong question for
       every puff but the last. Photographed at one frame a second (which is
       what a hot phone is, and the only device Chad plays on): the whole
       column landed in ONE place at the head, the v13.0 "fixed world size"
       failure in its position form. Every number said there were 23 puffs. */
    const _fa = new THREE.Vector3();
    function flarePointAt(k, out) {
      const e = 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 2);
      return (out || _fa).set(FLARE_FROM.x + (flareApexX - FLARE_FROM.x) * e,
                              FLARE_FROM.y + (46 - FLARE_FROM.y) * e,
                              FLARE_FROM.z + (-72 - FLARE_FROM.z) * e);
    }
    function flarePlace(k) {
      flare.position.copy(flarePointAt(k));
      flareBall.position.copy(flare.position);
      flareBallSize();
    }
    /* the launch's whole LOOK, one copy — the film borrows it exactly as it
       borrows the arc, because `flareFrame` never runs under a cutscene */
    function flareClimb(k) {
      const kk = Math.max(0, Math.min(1, k));
      flarePlace(kk);
      /* v13.2: the climbing motor is RED and the burst is white — the light
         is tinted here rather than at the burst, because `flare` is one
         PointLight the burn reuses and `flareFrame` puts it back to
         `FLARE_WHITE` on the frame it pops. */
      flare.color.copy(FLARE_RED);
      flare.intensity = 40 + 120 * kk;
      /* the BALL is deliberately left white-hot. Driving its emissive red as
         well was tried and photographed, and it rendered as a DARK DISC at
         the head of the trail — the plume is what carries the colour, and a
         motor's core is white anyway. The light and the smoke are red; the
         spark is not. */
      /* v13.2: HALF AGAIN as big while it climbs. Photographed against the
         new smoke column the spark read as a lozenge rather than a head,
         because the puffs nearest it are lit and larger than it is; the
         motor has to be the brightest thing in the picture. */
      flareHeadK = 1.6;
      flareBall.material.opacity = 0.92;
      /* the smoke, laid down along the arc rather than attached to it: a
         puff every ~4 % of the climb, which at RISE 1.55 s is one every
         60-odd milliseconds and reads as a continuous column. `trailDrop`
         is the last k a puff was left at, so a SEEK (the film's track is
         re-applied every frame from t0 — v5.30's law) refills the column
         instead of leaving gaps. */
      if (kk < trailDrop) trailDrop = 0;                   // the arc restarted
      while (kk - trailDrop >= 0.028 || (trailDrop === 0 && kk > 0)) {
        trailDrop = Math.min(kk, trailDrop + 0.028);
        const q = flarePointAt(trailDrop);                 // where the rocket WAS at that k
        trailDropAt(q.x, q.y, q.z, trailDrop);
        if (trailDrop >= kk) break;
      }
      trailTick();
    }
    const FLARE_RED = new THREE.Color(0xff3714), FLARE_WHITE = new THREE.Color(0xfff0d0);
    let flareT = 0, flareLife = 0, flareOn = false, flareBurst = false;
    function flareUp(secs) {
      flareOn = true; flareT = 0; flareLife = secs; flareBurst = false;
      flareApexX = HIS.x + (Math.random() - 0.5) * 8;
      trailClear();
      flarePlace(0);
      /* the sky comes up RED under the climb and is handed to FLARE at the
         pop; the tween is the climb's own length, so it arrives exactly as
         the rocket does */
      if (kit) kit.daylight(FLARE_CLIMB, FLARE_RISE);
      if (worldSfx) worldSfx('flarelaunch', 0.85);
      // the pop and the sky wait for the apex — see flareFrame
    }
    function flareDown() {
      if (!flareOn) return;
      flareOn = false; flareBurst = false;
      if (kit) kit.daylight(null, 2.2);
    }
    function flareFrame(dt) {
      if (flareOn) {
        flareT += dt;
        if (flareT < FLARE_RISE) {                            // THE CLIMB
          flareClimb(flareT / FLARE_RISE);
          mixBeds();
          return;
        }
        if (!flareBurst) {                                    // THE BURST
          flareBurst = true;
          flareHeadK = 1;
          flare.color.copy(FLARE_WHITE);
          flareBall.material.emissive.set(0xfff0c0);
          flareBall.material.color.set(0xfff6e0);
          if (worldSfx) worldSfx('flarepop', 0.9);
          if (kit) kit.daylight(FLARE, 1.2);
        }
        const b = flareT - FLARE_RISE;                        // the burn's own clock
        const k = Math.min(1, b / Math.max(0.01, flareLife));
        /* v13.0: a flare BURSTS. The old ramp took 1.1 s to reach full from
           ZERO, which after the climb meant the spark went dark for a frame
           and then faded up — measured on the shipped build, opacity 0 at the
           burst frame. Half its light on the frame it lights, full a quarter
           of a second later. */
        const up = Math.min(1, 0.5 + b / 0.25);
        const die = k > 0.82 ? 1 - (k - 0.82) / 0.18 : 1;      // and the fall
        const amp = up * die;
        flare.intensity = 260 * amp;
        flare.position.x += Math.sin(b * 0.7) * dt * 1.4;      // the drift under the parachute
        flare.position.y = 46 - b * 0.9;
        flareBall.position.copy(flare.position);
        flareBall.material.opacity = amp;
        flareBallSize();
        if (b >= flareLife) { flareDown(); }
      } else {
        flare.intensity *= Math.max(0, 1 - dt * 2.2);
        flareBall.material.opacity *= Math.max(0, 1 - dt * 2.2);
      }
      trailTick();
      mixBeds();
    }

    /* ------------------------------------------------------------ the mover */
    function moverFrame(dt) {
      if (!MOVER.on) return;
      MOVER.t += dt * 0.085 * MOVER.dir;
      if (MOVER.t >= 1) { MOVER.t = 1; MOVER.dir = -1; }
      if (MOVER.t <= 0) { MOVER.t = 0; MOVER.dir = 1; }
      mover.group.position.x = MOVER.x0 + (MOVER.x1 - MOVER.x0) * MOVER.t;
    }

    /* ------------------------------------------------------- THE CYCLIST
       Its whole behaviour is one number: `pass`. 0 is the confusion's first
       crossing, far out; each shot brings it in. It crosses left to right —
       the direction the range has spent an hour teaching him to answer. */
    const PASS_Z = [-46, -33, -22, -8];        // far, nearer, nearer, the foot of the berm
    /* v12.2, Chad: "The ghost cyclist should also move faster." He was right
       and the numbers say why: 1.35 m/s is a slow WALK, and the model is a
       man on a bicycle, so it read as a statue being dragged sideways — 52 m
       at that speed is thirty-eight seconds of one pass. A bicycle is 4 to
       6 m/s; these are 3.6 to 4.8, which puts a pass at eleven to fourteen
       seconds and still leaves the last one standing still, which is the
       beat. */
    const PASS_SPD = [3.6, 4.2, 4.8, 0];       // m/s; the last one has stopped
    /* v12.3: the tracking cone OPENS as the thing speeds up. The dwell is
       1.2 s and the cone is a half-angle about the lens, so the time a pass
       spends inside a fixed cone falls with its speed: at PASS_Z -22 and
       4.8 m/s, 0.10 rad is 0.93 s of cone — under the dwell, so a player
       holding the sight perfectly still could not finish the drill on the
       third pass. These are the angles that keep every pass answerable. */
    const PASS_AIM = [0.10, 0.12, 0.15, 0.18];
    /* v13.0, Chad: "make it bigger when it passes by from left to right,
       since the player may be aiming in and may not see it at all." A man on
       a bicycle 46 m out is about 1.8 m of a frame 67 m tall at that
       distance — 1.2 % of the screen, ten pixels on an 844-tall phone, and
       less than half that through the 30-degree aim. Each pass is scaled by
       how FAR OUT it is, so the far one reads and the one stopped at the foot
       of the berm is left at its own size — which is also the size the four
       scenes were framed against, so they are untouched by construction. */
    const PASS_SCALE = [1.85, 1.55, 1.25, 1.00];
    /* AND HE FADES. He used to snap to full alpha and snap to nothing, so a
       player looking the other way saw an object that had simply always been
       there. `cycWant` is the target and the frame walks `cyc.a` to it; a
       SCENE still sets the alpha outright through `cycAlpha`, because
       `cycFrame` does not run under a cutscene and a ramp there would never
       advance. */
    const CYC_FADE = 1.1;                      // alpha per second
    let cycWant = 0;
    let pass = 0, cycT = 0, cycOn = false, cycStopped = false, shots = 0, tracked = 0;
    let momentT = 0, bellDone = false;
    /* v14.4: the confusion's reveal is a once-per-run beat, and which of the
       two paths runs it depends on the player (see `sighting`). `pendSight`
       is the handle `beginMoment` needs, because the beat is a closure
       inside `beginConfuse` and a round can leave the confusion before the
       schedule reaches it. */
    let sightDone = false, pendSight = null;
    /* v13.2, Chad: "at first, it goes left to right, player shoots one time,
       cyclist appears again but this time right to left, and nearer to the
       player. Keep shooting, and it keeps coming nearer and changing
       direction again." The direction is the PASS's parity, not a stored
       flag, so it cannot drift out of step with the distance: pass 0 and 2
       cross to +x, pass 1 crosses to −x, and pass 3 has stopped. That also
       means a resume, which restores `pass` and nothing else, restores the
       direction with it (the v7.3 law). */
    const passDir = (p) => (p % 2 ? -1 : 1);
    function cycStart(p, fadeIn) {
      pass = Math.max(0, Math.min(PASS_Z.length - 1, p));
      cycT = 0; cycOn = true; cycStopped = PASS_SPD[pass] === 0;
      const d = passDir(pass);
      cyc.group.position.set(HIS.x - 26 * d, 0, PASS_Z[pass]);
      /* prepped facing −z, so a quarter turn puts him crossing to +x and the
         other quarter turn puts him crossing to −x */
      cyc.group.rotation.y = -Math.PI / 2 * d;
      cyc.group.scale.setScalar(PASS_SCALE[pass] || 1);
      if (cycStopped) {
        cyc.group.position.set(HIS.x - 1.2, 0, PASS_Z[pass]);
        cyc.group.rotation.y = Math.PI;          // stopped, facing the line
      }
      cycWant = 1;
      cycAlpha(fadeIn ? 0.02 : 1);               // a scene gets him whole on its first frame
      /* (v21.16: the two rings and the column are never drawn — they were a block figure of a rider, and Chad's rule is
         none anywhere; they stay only as what a round can hit, so a missing file costs the rider, never the beat's logic) */
      if (cyc.fbMat) cyc.fbMat.opacity = 0;
    }
    function cycEnd(fadeOut) { cycOn = false; cycWant = 0; if (!fadeOut) cycAlpha(0); }
    function cycFrame(dt) {
      /* the fade runs whether or not he is crossing — it is what takes him
         off the range at the end of a pass */
      if (cyc.a !== cycWant) {
        const step = CYC_FADE * dt, d = cycWant - cyc.a;
        cycAlpha(Math.abs(d) <= step ? cycWant : cyc.a + Math.sign(d) * step);
      }
      if (!cycOn || cycStopped) return;
      cycT += dt;
      cyc.group.position.x += PASS_SPD[pass] * dt * passDir(pass);
      /* OFF THE FAR EDGE. v13.0: on the HOLD branch it used to ring the bell
         the instant the first crossing finished — 14.4 s after the sighting —
         which gave the whole confusion (his line, the three shouts, lane
         five's shot and the tower) fourteen seconds to happen in and cut
         whatever was still speaking. And it meant a player who held his
         sight, which is the correct answer, saw the thing exactly ONCE,
         which is the other half of Chad's "may not see it at all".
         So a crossing that finishes with no round fired now takes it into the
         trees and BRINGS IT BACK NEARER a moment later, and the bell is the
         moment's own fifteen-second clock. The last pass is the stopped one
         and still ends the beat. */
      const d = passDir(pass);
      if (d > 0 ? cyc.group.position.x > HIS.x + 26 : cyc.group.position.x < HIS.x - 26) {
        cycEnd(true);
        if (phase === 'moment' && shots === 0 && pass < PASS_Z.length - 2) {
          const p2 = pass + 1;
          after(1.5, () => { if (phase === 'moment' && shots === 0 && !bellDone) cycStart(p2, true); });
        } else onCrossed();
      }
    }

    /* the beds: the range's night tone always, the flare's hiss while one
       burns, the rail while the mover runs, and the chain keyed to how near
       the cyclist is — the quiet sound that says it is there (the ambient
       frame re-asserts every declared volume every frame, so this is where
       a chapter's mix lives) */
    /* v12.3: AND THEY GO QUIET WHEN PLAY DOES. `mixBeds` was only ever
       reached from `flareFrame`, which sits under updateNotes's
       `getState() !== 'play'` guard — while the ENGINE's ambient frame
       re-asserts every declared volume in every state that is in the world.
       So the last values written in play were held through the cutscene,
       the outcome card and the sealed card: a trolley rail grinding under
       the teaching, a flare hissing over the rank. These three are pure
       play mechanics and none of them exists once the options are up; the
       range's own night tone and the dread are the chapter's and stay. */
    function mixBeds() {
      const playing = getState() === 'play';
      const nearK = (playing && cycOn) ? Math.max(0, 1 - Math.hypot(cyc.group.position.x - HIS.x, cyc.group.position.z - HIS.z) / 50) : 0;
      for (const b of DATA.ambience.beds) {
        /* v14.3: KEYED TO THE LIGHT, not to the state. A film and a scene
           drive the flare through `stage.setFlare` and never set `flareOn`,
           and `mixBeds` runs with `playing` false under a cutscene — so the
           flare the opening film FIRES ON SCREEN, and the dying flare that
           is the only light in all four endings, burned in total silence,
           while the identical flare in play hisses. The cards stay quiet
           because every scene tweens the intensity to zero before it ends. */
        /* v14.4: AND THE ELSE ARM NEEDED THE GUARD THE BELL WAS GIVEN.
           The sentence above — "the cards stay quiet because every scene
           tweens the intensity to zero before it ends" — is true of the
           scene and false of what follows it: `restore()` puts
           `flare.intensity` back to the snapshot's ~260, and `flareFrame`
           sits below `updateNotes`'s play guard so nothing lowers it again.
           `mixBeds` is above that guard and `updateAudioFrame` re-asserts
           every bed while the state is not title/chapter, so the hiss ran
           at a flat 0.5 under the outcome card, the teaching AND the rank
           screen — the v12.3 regression ("a flare hissing over the rank")
           re-introduced by v14.3's own else arm. It starts earlier than the
           cards, too: at the DECISION, where `playing` goes false and the
           burn clock freezes. `decide` is glass over the world with the
           flare visibly overhead, so it belongs in the set; `result` and
           `complete` do not. */
        const lit = playing || getState() === 'cine' || getState() === 'decide';
        if (b[0] === 'flarehiss') b[1] = (playing && flareOn) ? 0.5 * Math.min(1, flareT / 0.8)
                                       : (lit && flare.intensity > 4 ? 0.5 : 0);
        if (b[0] === 'moverrail') b[1] = (playing && MOVER.on) ? 0.34 : 0;
        if (b[0] === 'chain') b[1] = 0.55 * nearK * cyc.a;
        /* not gated on `playing`: a scene puts him up through `cycAlpha` and
           the ding has to go with him. `cyc.a` is 0 everywhere else, so
           nothing else can hear it. */
        /* v14.3: AND ONLY WHILE THERE IS A WORLD. The invariant above —
           "`cyc.a` is 0 everywhere else" — is broken by `restore()`, which
           puts the alpha back to the snapshot taken AT THE DECISION, where
           `onBell` had already faded him up to 1. So every ending came back
           from its scene with `cyc.a` at 1 and the bell dinging behind the
           outcome card, the teaching and the rank screen — including scene
           A, whose whole point is that the thing goes away. `flarehiss`,
           `moverrail` and `chain` are gated for this reason; this one was
           not, on the strength of an invariant that does not hold. */
        if (b[0] === 'bikebell') b[1] = (playing || getState() === 'cine') ? 0.62 * cyc.a : 0;
      }
    }

    /* ------------------------------------------------------ the serials
       The range is played with the RIFLE, not with a panel: the tower gives
       the order, the targets are `shootables()`, and `onShot` scores. That
       is the whole point of the chapter — the drill it teaches is the one
       the ghost exploits, so it has to be the same verb. */
    let hot = false, serial = 0, hits = 0, early = 0;
    /* v13.0, Chad: "the first wave of targets can be static, then straight to
       the moving targets after. Remove the 2nd wave of static targets, to
       quicken the chapter." So TWO serials, not three: the statics, then the
       mover. The pop-up bank is still built — it is scenery at 98 m and the
       film lowers it with everything else — but no serial runs on it, and
       `popSeq` went with the serial it existed for. Everything the serials do
       is table-driven now, so the number of them is one array length rather
       than a run of `if (n === 2)` branches. */
    const moverBank = [mover];
    const SER_TARGETS = [statics, moverBank];
    const SER_NEED    = [3, 2];
    const SER_KIND    = ['static', 'moving'];
    const SER_ORDER   = ['t4fire1', 't4fire3'];   // the mover keeps its own order
    const SER_LEAD    = [4.2, 4.4];               // how long the order takes
    const SER_SECS    = [28, 34];
    const SER_FLARE   = [20, 26];
    function objSerial() {
      if (!kit) return;
      const w = [DATA.words.objS1, DATA.words.objS3][serial - 1] || '';
      /* `complete: false` — the count is a REFRESH, not a completion. Without
         it every scoring hit changed the objective text and so fired the
         v8.7 OBJECTIVE COMPLETE banner, which covers the running count for
         1.35 s and congratulates the player for a serial he is in the middle
         of. The same lie in the same direction as the one v8.7 named. */
      /* v12.3: clamped, because serial two can bank a fourth hit inside the
         ~0.5 s the next board is up before endSerial's 1.4 s lands, and
         "4/3" is a HUD telling a lie about its own rule. */
      kit.objective(w.replace('{n}', String(Math.min(hits, SER_NEED[serial - 1] || hits))), { complete: false });
    }
    function beginSerial(n) {
      serial = n; hits = 0; hot = false; ending = false;
      setPhase('serial' + n);
      /* WAIT FOR THE ORDER is its own objective, not a silence. The tower
         takes four seconds to give it and every round fired inside those
         four seconds costs six sanity, so the screen has to say so — and it
         says it WITHOUT a completion banner (`complete: false`), because a
         HUD that congratulates you for a beat you have not done yet is the
         v8.7 lie in its other direction. It is also the drill the whole
         chapter turns on: the thing the ghost exploits at the end is that
         you were taught to wait to be told. */
      if (kit) kit.objective(DATA.words.objHold, { complete: false });
      /* v12.3, Chad: "the first round of targets come back up after they are
         all shot down, this made it hard to shoot the targets of subsequent
         rounds." He is right and it is one word. This loop raised EVERY
         static at the start of EVERY serial, so the three boards at 62 m
         stood back up for serials two and three — the biggest, nearest thing
         on the range, standing in front of the bank that is actually live and
         not shootable, because `shootables()` is scoped to the serial's own
         bank. It also contradicted `endSerial`, which had just lowered them
         on purpose at the cease-fire.
         A range runs ONE bank at a time: each serial raises its own and
         leaves the others flat. */
      /* v13.0, Chad: "the targets are already standing before the shooting
         starts. All targets should be down, until the wave starts, and then
         they go down again when the wave ends, and only the next wave's
         targets flip up." Every bank goes DOWN here and the serial's own
         comes up on the frame the order lands — which is also what a range
         does, and it makes the flare's light arrive on an empty arc and the
         boards flip up under it. (v12.3's finding stands underneath: a range
         runs ONE bank at a time, because `shootables()` is scoped to the live
         bank and a board standing in front of it steals the rounds.) */
      for (const t of statics) { t.hit = false; t.set(true); }
      for (const t of popups)  { t.hit = false; t.set(true); }
      mover.hit = false; MOVER.on = false; mover.set(true);
      flareUp(SER_FLARE[n - 1] || 20);
      tower(SER_ORDER[n - 1]);
      after(SER_LEAD[n - 1] || 4.2, () => {
        if (phase !== 'serial' + n) return;
        hot = true; objSerial();
        for (const t of (SER_TARGETS[n - 1] || [])) { t.hit = false; t.set(false); }   // THE WAVE FLIPS UP
        if (SER_TARGETS[n - 1] === moverBank) { MOVER.on = true; MOVER.t = 0; MOVER.dir = 1; }
      });
      /* v12.3: the clock that ENDS the serial is the clock on screen. It ran
         privately for 28 or 34 seconds with nothing in the HUD, so a player
         who missed had no way to know the beat was running out — the same
         thing v8.1 fixed for the bunk's evening. `kit.timer` paints M:SS
         beside the objective and reddens under ten. */
      if (kit) kit.timer(SER_SECS[n - 1] || 28);
      after(SER_SECS[n - 1] || 28, () => { if (phase === 'serial' + n) endSerial(); });
    }
    /* v13.0: `popSeq` is GONE with the pop-up serial it existed for (item 19).
       What it knew — that a board raised once and never again makes a count
       unreachable, so the sequence has to loop — is written into v12.3's
       record and into the mover's own come-back-up below, which is the same
       law in the one serial that still needs it. */
    /* ONCE. `endSerial` does not change `phase`, so the hit-count path and
       the serial's own timeout both saw `phase === 'serial' + n` and both
       fired: the cease-fire was called twice, the award banked twice and the
       next serial begun twice. `ending` is the guard and it is cleared by
       whatever starts the next serial. */
    let ending = false;
    function endSerial() {
      if (ending) return;
      ending = true;
      hot = false; MOVER.on = false;
      const n = serial;
      /* and the note is the truth: a serial that timed out with no hits at
         all used to bank "You shot the ... serial clean." onto the card */
      if (hits > 0) {
        bank({ a: Math.min(6, hits * 2),
               /* v13.2: SHORT. These are list items now, not clauses in a
                  run-on sentence, so they read as what they are. */
               note: hits >= SER_NEED[n - 1]
                 ? DATA.words.noteSerialClean + SER_KIND[n - 1] + ' serial clean.'
                 : DATA.words.noteSerialSome + SER_KIND[n - 1] + ' serial.' });
      }
      tower('t4cease');
      if (kit) { kit.timer(null); kit.objective(DATA.words.objCease, { complete: false }); }
      flareDown();
      /* the bank comes DOWN at the cease-fire. Otherwise the serial just shot
         leaves its un-hit boards standing in the target area while the next
         serial's scoping makes them unshootable — the biggest, nearest thing
         on the range, and rounds at it do nothing. */
      /* v13.0: EVERY bank, not just this serial's — "they go down again when
         the wave ends" (item 17). The others are already flat, so this only
         costs the loop, and it means one place says what the range looks like
         between waves. */
      for (const t of statics) t.set(true);
      for (const t of popups) t.set(true);
      mover.set(true);
      /* v14.3: AND THE CEASE-FIRE IS ITS OWN BOOKMARK. `endSerial`
         deliberately does not call `setPhase` (the note above says why), so
         from the cease-fire to the next beat the save still read
         `serial1`/`serial2` — a serial the player had already finished and
         already been paid for — and `applyPhase` restarted it from the
         tower's order. The receipt cannot stop the second payment, because
         ONE serial has TWO possible notes: a replay that scores differently
         banks the OTHER note and is paid in full on top. Six seconds against
         an eight-second autosave means most runs have a save in that window.
         `beginSerial` and `beginStag` both stamp their own phase, so this
         only has to hold the gap. */
      setPhase('cease' + n);
      after(6.0, () => {
        if (n < SER_TARGETS.length) beginSerial(n + 1);
        else beginStag();
      });
    }

    /* the shot the chapter scores. The engine raycasts and hands the hit
       over; nothing here knows how a rifle works. */
    /* WHAT IS SHOOTABLE IS THE SERIAL'S OWN BANK, and that is a fix rather
       than a flourish. Measured on the shipped build: a shot aimed at the
       far bank (132 m) and a shot aimed at the pop-ups (98 m) both reported
       a hit at 62 m — the 1.7-degree assist cone at sixty metres is 1.85 m
       across, and a static board standing straight down the lane sits well
       inside it. So a player doing serial two correctly would have had his
       rounds silently stolen by serial one's boards, which are still up
       because he never shot them.
       A range runs one bank at a time and says so over the PA, so the
       shootable set is that bank and nothing else; outside a serial only the
       thing in the target area answers. The far pair are scenery and were
       never in SER_TARGETS at all. */
    function shootables() {
      const out = [];
      const bank = SER_TARGETS[serial - 1];
      if (hot && bank) for (const t of bank) { if (!t.down) out.push(t.board); }
      if (cycOn && cyc.a > 0.2) {
        if (cyc.meshes.length) for (const m of cyc.meshes) out.push(m);
        else if (cyc.model) out.push(cyc.model);
        /* v12.3: the fallback's MESHES, for the same reason as the model's.
           `weaponAssistHit` measures a bounding sphere and skips anything
           without geometry of its own, so a Group got the plain ray and no
           assist — and the fallback is what stands here when the download
           fails, i.e. exactly when the player needs the help most. */
        for (const m of (cyc.fbMeshes || [])) out.push(m);
      }
      return out;
    }
    function targetOf(obj) {
      for (const t of statics.concat(popups, far, [mover])) {
        let p = obj; while (p) { if (p === t.board) return t; p = p.parent; }
      }
      return null;
    }
    function isCyclist(obj) { let p = obj; while (p) { if (p === cyc.group) return true; p = p.parent; } return false; }
    function onShot(r) {
      if (!r) return;
      /* the played moment: a round into the thing in the target area. It is
         gone on the flash and back on the next flare, NEARER. */
      if (phase === 'moment' || phase === 'confuse') {
        /* v12.3: once the bell has gone the beat is OVER — the thing is
           stood at the foot of the berm and the decision is 1.6 s away.
           A round fired into that gap used to spend a life on the
           escalation ladder and take the cyclist off the range with
           `cycEnd()`, so the four options opened on empty tarmac with the
           presence banner still saying it was out there. */
        if (bellDone) return;
        /* v14.3: AND THE ROUND ENTERS THE MOMENT. `onFiredAtIt` calls
           `setPhase('moment')` only to re-stamp the ammo receipt (v12.3),
           and `setPhase` also assigns `phase` — so a round put into the
           thing during the CONFUSION took the chapter to 'moment' behind
           the hand-over's back, and `after(handOver, () => { if (phase ===
           'confuse') beginMoment(); })` then did nothing. Everything
           `beginMoment` does was skipped for the rest of the chapter: the
           objective stayed on "Hold it in your sight. Do not fire." while
           the player kept firing and the thing kept coming nearer, the
           presence never rose to 0.55, and `b4float` — the only line in the
           beat that says somebody ELSE sees it — was never heard. The
           intended path was the one path most players will not take.
           It also closes the arm below: a MISS during the confusion matched
           neither branch and returned, so the identical trigger pull was
           scored as if it had never happened — no penalty, no escalation,
           no receipt. With the phase already moved it is a full shot. */
        if (phase === 'confuse') beginMoment(false, true);
        if (r.hit && isCyclist(r.object)) onHitCyclist();
        else if (phase === 'moment') { shots++; onFiredAtIt(); }
        return;
      }
      if (!hot) {
        /* v14.4: BUT NOT AFTER THE CEASE-FIRE. This arm is the EARLY-fire
           reprimand — -6 sanity, the card note 'Fired before the order.',
           and `e4wait` shouting "WAIT for the order! Nobody fires until the
           tower says fire!" — and everything past the bell fell into it,
           because the cyclist branch above is gated on 'moment'/'confuse'
           and `openDecision` sets the phase to 'decide'. By then the tower
           has said "CEASE FIRE. Cease fire. Unload. Clear weapons." twice
           and there is no further order coming, so the game was punishing
           the player for not waiting for a thing that has already happened.
           The window is not small either: Step back on the decision returns
           to play with the phase still 'decide', for as long as he likes.
           A round sent after the range has ceased fire is its own thing and
           is charged as one, in the words the range would actually use. */
        if (phase === 'decide' || bellDone) {
          if (kit) { kit.conduct({ s: -4, note: DATA.words.noteAfterCease }); kit.flash({ color: '#ff3a1c', secs: 0.3 }); }
          return;
        }
        /* firing without the order is the one thing the range cannot have */
        early++;
        /* v12.3: QUEUED, not dropped. The one moment a player fires early is
           while the tower is still giving the order — and `sayLine` refuses a
           line while another speaks, so the reprimand that explains the six
           sanity he just lost was silent exactly when it was earned. */
        /* v14.3: IN FRONT OF the queue, not INSTEAD OF it. `lineQ.length = 0`
           discarded whatever was pending — and the comment above names the
           trigger window as "while the tower is still giving the order",
           which is exactly when the order is sitting in the queue unspoken.
           `tower()` pushes three items and `runQueue` consumes one a frame,
           so a round in that half-second deleted "At the one hundred metre
           target. FIRE." — the drill the whole chapter turns on — in the
           serial the player was being punished in. Same hole at the
           cease-fire. An unshift reprimands first and keeps the order. */
        if (early === 1) lineQ.unshift({ name: 'e4wait', vol: 1 });
        if (kit) { kit.conduct({ s: -6, note: DATA.words.noteEarly }); kit.flash({ color: '#ff3a1c', secs: 0.35 }); }
        return;
      }
      if (!r.hit) return;
      const t = targetOf(r.object);
      if (!t || t.down || t.hit) return;
      t.hit = true;
      if (worldSfx) worldSfx('targethit', 0.8);
      after(0.25, () => { t.set(true); if (worldSfx) worldSfx('targetfall', 0.6); });
      if (SER_TARGETS[serial - 1] && SER_TARGETS[serial - 1].indexOf(t) >= 0) {
        hits++; objSerial();
        if (kit && kit.haptic) kit.haptic([15, 30, 15]);
        if (hits === SER_NEED[serial - 1]) after(1.4, () => { if (phase === 'serial' + serial) endSerial(); });
        /* THE MOVER COMES BACK UP. Serial three asks for two hits and there
           is exactly ONE moving target, and `t.hit` latches — so the second
           hit was unreachable and the serial could only ever end on its own
           clock. A real moving-target serial sends the trolley back across;
           so does this one. */
        else if (t === mover && phase === 'serial' + serial) {
          const sn = serial;
          after(2.4, () => {
            /* `ending` too, not just the phase: the cease-fire keeps the
               phase at the serial for six seconds, and without this the
               trolley (and its rail loop) started up again under the tower's
               cease-fire and ran on into the stag. */
            if (phase !== 'serial' + sn || ending) return;
            mover.hit = false; mover.set(false);
            MOVER.on = true;
          });
        }
      }
    }

    /* ------------------------------------------------------------ the stag
       The serials are done and the line stands loaded for the last one. The
       wait in the dark is where the buddy says the thing neither of them has
       said since last night, and where the presence starts. */
    function beginStag(resumed) {
      setPhase('stag');
      hot = false; ending = false; MOVER.on = false;
      if (kit) { kit.objective(DATA.words.objStag); kit.waypoint(null); kit.timer(null); }
      if (!resumed) {
        after(3.0, () => sayLine('b4stag'));
        /* v13.0, Chad: "the hud label 'something is out there' comes out even
           before the ghost cyclist appears." It did: the presence — and with
           it the red banner — was raised here, eight seconds before the
           thing was on the range, so the HUD announced a presence the player
           could not find. It is raised on the FRAME he is first seen now
           (beginConfuse), with its own sting. */
        /* v13.2, Chad: "after the 'last night you never say anything after'
           voiceline, the delay before the next action is too long." It was
           9.9 s of nothing: the line runs 3.0 to 6.13 (its own measured
           3.13 s) and the flare went up at 16.0. 8.0 leaves a beat under two
           seconds after he stops talking, which is the pause the line wants
           and not a wait. */
        after(8.0, () => beginConfuse());
      } else after(2.0, () => beginConfuse());
    }

