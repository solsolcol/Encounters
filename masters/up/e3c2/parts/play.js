    /* ------------------------------------------------------ the chapter clock */
    const PHASES = ['book', 'leaf', 'place', 'chant', 'fight', 'peak', 'decide'];
    const pIdx = (p) => PHASES.indexOf(p);
    let phase = 'book';
    let booted = false;
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    let seated = null, turning = null, bowing = null, fight = null, peakT = 0;
    let heldWas = false;      // v18.4: how the fight went, so a resume at the peak restages THAT peak

    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    function sayLine(name, vol = 1, onStart, pan) {
      if (!worldSfx) return false;
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25; if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (worldSfx(name, vol, 1, pan)) { start(); return true; }
      if (soundOff && soundOff()) { start(); return true; }          // (v35.0: a line is a beat, heard or not, as in every chapter since episode 3's third: muted, it was waited for three seconds and dropped)
      speak.pending = { name, vol, start, pan, give: dayClock.t + 3 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    const lineQ = [];
    function queueLine(name, onStart, vol = 1) { lineQ.push({ name, onStart, vol }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      sayLine(q.name, q.vol, q.onStart, q.name.startsWith('lw2') ? panAt(NEIGH.x, NEIGH.z) : q.name.startsWith('yai2') ? panAt(YAI.x, YAI.z) : 0);
    }
    function panAt(x, z) {
      const dx = x - yaw.position.x, dz = z - yaw.position.z;
      const a = Math.atan2(dx, -dz) + yaw.rotation.y;
      return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75);
    }
    if (warmSounds) warmSounds(['z2join', 'lw2what', 'yai2dance', 'z2kneel', 'z2slip1', 'z2slip2', 'z2peak', 'lw2look', 'lw2pull',
                                'pageturn', 'matkneel', 'handsrise', 'handslip', 'whispers',
                                'chantswell', 'chantstop', 'templedoor', 'e3bell', 'e3gong', 'yantwarm', 'barestep',
                                /* fired from helpers the engine's source scan cannot read (v10.2) */
                                'z2close', 'z2next', 'e3close2', 'step']);

    /* ------------------------------------------------------------ the phases */
    function setPhase(p, opts) {
      phase = p;
      if (kit) kit.setPhase((p === 'peak' || p === 'decide') && heldWas ? p + ':held' : p);
      objectiveFor(p, opts);
      syncProps();
    }
    function objectiveFor(p, opts) {
      if (!kit) return;
      const W = DATA.words;
      // (v19.2: none in the fight — its panel says it, and three copies of one order took 41% of a phone)
      const obj = { book: W.objBook, place: W.objPlace, chant: W.objChant }[p];
      /* v18.4: `opts.complete === false` — the chant is not COMPLETED by
         the hands rising out of it, and a LOST fight is not one either (the
         v8.7 lie: OBJECTIVE COMPLETE, a chime and a buzz on the frame his
         hands were taken) */
      kit.objective(obj || null, opts);
      // (v19.2: on the hotspots' own anchors — two markers in two places for one thing)
      const wp = { book: { x: SHELF.x, y: 1.5, z: SHELF.z - 0.32 },
                   place: { x: PLACE.x, y: 0.9, z: PLACE.z } }[p];
      kit.waypoint(wp || null);
    }
    function syncProps() {
      const i = pIdx(phase);
      handBook.visible = false;   // v19.4 (Chad: "there is no need to have the chant book floating in his hand")
      myBook.visible = !!seated || i >= 3;
      zone.visible = phase === 'place' && !seated;
      for (const b of books) b.visible = i < 1;
      for (let k = 0; k < myLeaf.length; k++) myLeaf[k].visible = false;   // v19.4: no gold leaf beat
      bookZone.visible = phase === 'book';
    }

    /* 1 · THE BOOK */
    function takeBook() {
      if (phase !== 'book') return false;
      if (worldSfx) worldSfx('pageturn', 0.8);
      if (kit) kit.conduct({ note: DATA.words.noteBook, s: 0, a: 2 });
      /* v19.4 (Chad: "There is no need for the whole paste gold leaf on the
         buddha play sequence. After player takes the chanting book, just have
         the player join the chanting people at the front ... have a voiceline
         that says 'better quickly join the chanting now...at the front...'"):
         the book leads straight to the mat. The 'leaf' phase stays in PHASES
         only so an old save in it lands on the mat (applyPhase). */
      setPhase('place');
      after(0.6, () => queueLine('z2join'));
      return true;
    }
    /* 3 · THE MAT: step into the glow and he kneels, the book on his stand,
       hands together, facing the Buddha */
    const faceBuddha = () => Math.atan2(-(0 - PLACE.x), -(PED.z - PLACE.z));
    function kneel() {
      if (phase !== 'place' || seated) return;
      seated = 'mat';
      /* v19.2: he GLIDES onto the mat and his eyes come level as he turns —
         the position was set outright (a half-metre jump in one frame) and
         the pose's pitch range clamped a downward look up to −0.75 on the
         same frame */
      if (kit) kit.root(true);
      if (worldSfx) worldSfx('matkneel', 0.8);
      // (pitch 0: on a phone at −0.10 the great Buddha's face sat behind the objective box and the stat bars)
      turnTo(faceBuddha(), 1.0, { y: 0.98, span: 1.35, lo: -0.75, hi: 0.55, pos: PLACE, pitch: 0.0 }, () => {
        if (kit && kit.pray) kit.pray(true, { secs: 1.2, y: -0.33 });
      });
      syncProps();
      setPhase('chant');
      chantSeq();
    }
    function turnTo(to, secs, o, done) {
      turning = { t: 0, from: yaw.rotation.y, to, secs, y: o.y, span: o.span, lo: o.lo, hi: o.hi, done,
                  pos: o.pos || null, p0: { x: yaw.position.x, z: yaw.position.z }, pitch: o.pitch, pt0: pitch.rotation.x };
    }
    function turnTick(wdt) {
      if (!turning) return;
      const T2 = turning;
      T2.t += wdt / T2.secs;
      const k = smooth(Math.min(1, T2.t));
      let d = T2.to - T2.from; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      yaw.rotation.y = T2.from + d * k;
      if (T2.pos) { yaw.position.x = T2.p0.x + (T2.pos.x - T2.p0.x) * k; yaw.position.z = T2.p0.z + (T2.pos.z - T2.p0.z) * k; }
      if (T2.pitch != null) pitch.rotation.x = T2.pt0 + (T2.pitch - T2.pt0) * k;
      // (the range widened to wherever the eyes are while they come to it — no clamp snap)
      if (kit) kit.pose('lying', { y: T2.y, yaw: yaw.rotation.y, span: 0.02, pitchLo: Math.min(T2.lo, pitch.rotation.x - 0.01), pitchHi: Math.max(T2.hi, pitch.rotation.x + 0.01), secs: 0.9 });
      if (T2.t >= 1) {
        turning = null;
        if (kit) kit.pose('lying', { y: T2.y, yaw: T2.to, span: T2.span, pitchLo: T2.lo, pitchHi: T2.hi, secs: 0.05 });
        if (T2.done) T2.done();
      }
    }
    /* 4 · THE CHANT: the hall bows three times (the krap) and he bows with
       it; the bell; his line to himself; and then the swells */
    function chantSeq() {
      after(1.6, () => {
        if (worldSfx) worldSfx('e3bell', 0.5, 1, panAt(0, PED.z));
        bowing = { t0: dayClock.t, applied: 0 };
        // v19.2: the krap is made TO the Buddha — a player looking at the woman beside him bowed into her lap
        let dy = faceBuddha() - yaw.rotation.y; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
        if (Math.abs(dy) > 0.25 && !turning) turnTo(faceBuddha(), 0.8, { y: 0.98, span: 1.35, lo: -0.75, hi: 0.55 });
      });
      after(9.2, () => queueLine('z2kneel'));
      after(14.5, () => beginFight());
    }
    function bowTickAll() {
      const t = bowing ? dayClock.t - bowing.t0 : -1;
      for (const r of crowd) {
        let b = 0;
        if (t >= 0) {
          const off = hash(r.row || 0, (r.col || 0) + 3) * 0.35;
          for (const [a0, a1] of [[0.2, 2.2], [2.5, 4.5], [4.8, 6.8]]) {
            const u = (t - off - a0) / (a1 - a0);
            if (u > 0 && u < 1) b = Math.sin(u * Math.PI);
          }
        }
        r.bow = b;
      }
      // he bows too, with them (the lens goes down and comes back up)
      /* v19.2: the dip RIDES ON HIS OWN LOOK — an absolute pitch snapped the
         view level at the bell and ignored every up/down swipe for 7.3 s.
         `applied` is what the bow actually added (after the range), so his
         own look is pitch − applied whatever he does meanwhile. */
      if (t >= 0 && t < 7.3 && seated && !fight && bowing) {
        let dip = 0;
        for (const [a0, a1] of [[0.25, 2.25], [2.55, 4.55], [4.85, 6.85]]) { const u = (t - a0) / (a1 - a0); if (u > 0 && u < 1) dip = Math.sin(u * Math.PI); }
        const base = pitch.rotation.x - bowing.applied;
        const p2 = Math.max(-0.75, Math.min(0.55, base - dip * 0.62));
        pitch.rotation.x = p2; bowing.applied = p2 - base;
      }
      /* v18.5: the shadow maps are drawn on demand; while the hall bows the
         casters (the people nearest him, desktop only) move, so redraw them
         a few times a second rather than leave upright shadows under bowed
         backs */
      if (t >= 0 && !LOW && (!bowTickAll.at || t - bowTickAll.at > 0.2 || t < bowTickAll.at)) { bowTickAll.at = t; redoShadows(); }
      if (t > 7.6) { bowing = null; bowTickAll.at = 0; if (!LOW) redoShadows(); }
    }
    /* 5 · THE HANDS — the resist event, a rapid-tap fight (v18.1). The hands
       follow the event's danger (onRise); the first time they get away he
       says so; losing turns the faces and costs sanity. */
    function yantOn() { return kit && ['yantgaoyord', 'yanthahtaew', 'yantsroi'].some(id => kit.equipped(id)); }
    /* v19.4 (Chad: "When the hands are moving, there is no need to have other
       people turn their heads to look at you. Just keep them as they were. But
       have some voicelines from the crowd saying, 'what is he doing?' and 'is
       he dancing?'"): in PLAY nobody turns; the woman beside him and Yai in
       front whisper instead, each once a run, on the line queue */
    function crowdSays(name) { if (heard.has(name)) return; heard.add(name); queueLine(name, null, 0.9); }
    function beginFight() {
      if (phase !== 'chant' || fight) return;
      setPhase('fight', { complete: false });
      fight = { slips: 0, k: 0 };
      if (!kit) return;
      /* v19.4 (Chad, 16 Oct): a DRAINING BAR — full when it appears, empty in
         2.2 s untapped, every tap a small refill; tapping 6 a second holds it
         level at the start and 6.5 by the end of the twelve seconds of chant;
         empty, and the hands are gone (evFrame's resist) */
      kit.event({
        kind: 'resist', label: DATA.words.evHands, brief: DATA.words.evHandsBrief, demo: 'rapid',
        secs: 12, rate0: 6.0, rate1: 6.5, empty: 2.2, grace: 2.2, lead: 0.4,
        award: { stat: 'sanity', lo: -10, hi: 6 },
        onBegin: () => {
          /* v19.2: FRAMED — the overlay takes every touch for 12 s, so the
             fight played at whatever angle he had: looking up, the shadow and
             its growing crown sat behind his own hands */
          turnTo(faceBuddha(), 0.6, { y: 0.98, span: 1.35, lo: -0.75, hi: 0.55, pitch: -0.05 });
          if (!worldSfx) return;
          worldSfx('e3gong', 0.45, 1, panAt(MONKS[0].x, MONKS[0].z));
          // the chant swells under it three times as the rate climbs
          // (v18.5: 0.6 / 0.7 / 0.8 — at 0.9 the third swell grazed full scale over the beds)
          worldSfx('chantswell', 0.6, 1, 0);
          after(4.2, () => { if (fight && !fight.result && worldSfx) worldSfx('chantswell', 0.7, 1, 0); });
          after(8.4, () => { if (fight && !fight.result && worldSfx) { worldSfx('chantswell', 0.8, 1, 0); worldSfx('handsrise', 0.6, 1, 0); } });
          // the yant he chose in chapter 1 warms on his back
          if (yantOn()) { kit.flash({ color: 'rgba(255,196,96,0.22)', secs: 0.9 }); worldSfx('yantwarm', 0.55); }
        },
        onRise: (k, danger) => {
          // the hands rise exactly as close as the player is to losing them,
          // and a little tremble rides on them while he holds
          fight.k = k;
          if (kit.hands) kit.hands(Math.min(1, 0.06 + k * 0.85), { secs: 0.12 });
          if (k > 0.35 && !fight.warned) {
            fight.warned = true; if (worldSfx) worldSfx('handsrise', 0.6, 1, 0);
            /* v18.5: "No... not now." the first time they get away from him —
               since v18.1 the fight had no first slip, so this take was said on
               the LOSS and its partner, "Stop... stop.", was never heard */
            if (!fight.said) { fight.said = true; queueLine('z2slip1'); crowdSays('lw2what'); }
          }
          // (v18.5: once a fight — re-armed below 0.05 it restarted every second or two for a player wavering at the line)
          void danger;
        },
        onSlip: () => {
          // LOST: the hands are no longer his
          fight.slips++;
          // (v18.5: the swell is beginPeak's — two identical copies on one frame clipped at +5.5 dBFS)
          if (worldSfx) worldSfx('handslip', 1.0);
          if (kit.haptic) kit.haptic([60, 30, 90, 30, 120]);
          kit.flash({ color: 'rgba(255,120,80,0.28)', secs: 0.6 });
          queueLine('z2slip2');
          if (worldSfx) worldSfx('whispers', 0.5, 1, panAt(NEIGH.x, NEIGH.z));
        }
      }).then(r => {
        if (!fight) return;          // v18.4: a reset mid-fight aborts the event AND nulls `fight` first
        fight.result = r;
        if (getState() !== 'play') return;   // v18.5: the loss's −10 can faint him inside evResolve; no peak over the faint
        if (r && !r.aborted) {
          kit.conduct({ note: r.ok ? DATA.words.noteHeld : DATA.words.noteLost, s: 0, a: r.ok ? 4 : -2, minigame: !r.ok });
          beginPeak(!!r.ok);
        }
      });
    }
    /* 6 · THE PEAK: whatever the score, it takes them; the faces turn; his
       line; and the decision opens by itself */
    function beginPeak(held) {
      if (phase !== 'fight') return;
      heldWas = !!held;
      setPhase('peak', held ? undefined : { complete: false });
      peakT = dayClock.t;
      /* v19.2: the faces that turn are ON SCREEN — a phone's frame is 37°
         wide and every one of them sat outside it, so the payoff happened
         off-screen under a banner saying people were looking. His head turns
         to the woman beside him as she turns, and back toward the Buddha
         before the decision; the banner comes up when someone has looked. */
      const toNeigh = Math.atan2(-(NEIGH.x - PLACE.x), -((NEIGH.z - 0.2) - PLACE.z));
      const toYai = Math.atan2(-(YAI.x - PLACE.x), -(YAI.z - PLACE.z));
      const LOOK = { y: 0.98, span: 1.35, lo: -0.75, hi: 0.55 };
      if (held) {
        /* HELD: the chant ends and his hands are still his — pressed down,
           shaking in the clasp; one face has seen; it is not over (v19.2: at
           a tremble in the clasp, with no rising sting — 0.32 and the sting
           on the frame he WON read as having slipped) */
        if (kit) kit.hands(0.10, { secs: 0.6 });
        after(1.0, () => { if (kit) kit.presence(0.25); turnTo(toNeigh, 1.1, { ...LOOK, pitch: -0.12 }); crowdSays('lw2what'); });
        after(1.6, () => queueLine('z2peak'));
        after(3.3, () => { if (!turning) turnTo(faceBuddha(), 1.1, { ...LOOK, pitch: -0.10 }); });   // v19.2: −0.10 — the whole statue stands on a phone's decision panel (at 0 its lap went under it)
        after(4.6, () => { setPhase('decide'); if (getState() === 'play') startDecision(); });
        return;
      }
      /* LOST: it takes them all the way up; the faces turn */
      if (kit) kit.hands(1, { secs: 2.4 });
      if (worldSfx) { worldSfx('chantswell', 0.9, 0.96, 0); worldSfx('handsrise', 0.9, 0.85, 0); }
      if (yantOn() && kit) kit.flash({ color: 'rgba(255,196,96,0.28)', secs: 1.4 });
      after(0.8, () => { if (kit) kit.presence(0.55); turnTo(toNeigh, 1.1, { ...LOOK, pitch: -0.12 }); crowdSays('lw2what'); });
      after(1.4, () => { if (worldSfx) worldSfx('whispers', 0.6, 1, panAt(YAI.x, YAI.z)); crowdSays('yai2dance'); });
      after(2.0, () => queueLine('z2peak'));
      after(2.6, () => { if (!turning) turnTo(toYai, 1.0, { ...LOOK, pitch: -0.10 }); });
      after(4.0, () => { if (!turning) turnTo(faceBuddha(), 1.0, { ...LOOK, pitch: -0.10 }); });
      after(5.2, () => { setPhase('decide'); if (getState() === 'play') startDecision(); });
    }

    /* ------------------------------------------------------------- hotspots
       Anchors at EYE height (the v7.5 law), on the thing itself. */
    const hotspots = [
      /* v18.4: both anchors at 1.5 m on the HALL side of their own padded
         blockers — at 1.25 / 1.3 m, standing at the shelf or the table put
         them 45–70 degrees under a level gaze, out of the frame, so the
         phone's only press (the badge) went out at arm's length (v7.5) */
      { id: 'book', pos: { x: SHELF.x, y: 1.5, z: SHELF.z - 0.32 }, radius: 2.4, prompt: DATA.words.hotBook, markY: 0,   // (v19.2: the mark at the anchor — 0.55 over it climbed into the stat bars)
        enabled: () => phase === 'book', onInteract() { return takeBook(); } },
      /* v19.4 (Chad: "Make it more obvious where the player has to go to sit
         down ... Have an exclamation mark effect floating above the glowing
         circle zone"): the engine's own jade "!" over the mat, seen down the
         hall; the anchor is the mat itself at eye height, so the mark floats
         over its glow, and a press from the aisle beside it kneels him */
      { id: 'place', pos: { x: PLACE.x, y: 1.0, z: PLACE.z }, radius: 1.4, prompt: DATA.words.hotPlace, markY: 0.45,
        enabled: () => phase === 'place' && !seated, onInteract() { kneel(); return true; } }
    ];

    /* ------------------------------------------------------------- the pile
       HIS OWN PLACE IS THE PILE: at the peak the decision opens by itself; a
       player who closes it chooses again from where he kneels. */
    const PILE_POS = new THREE.Vector3(PLACE.x, 0, PLACE.z - 0.6);
    const INTERACT_R = 2.0;
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const syncCamera = () => { camera.updateWorldMatrix(true, false); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); };
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { syncCamera(); return _ndc.set(PILE_POS.x, 0.6, PILE_POS.z - 1.0).project(camera); }
    function pileLive() { return phase === 'decide'; }
    function pileInView() {
      if (!pileLive()) return false;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() {
      if (getState() !== 'play' || pileDist() >= INTERACT_R || phase !== 'decide') return false;
      startDecision(); return true;
    }

    /* ---------------------------------------------------------- per frame */
    function inHall(x, z) { return x > HALL.x0 && x < HALL.x1 && z > HALL.z0 && z < HALL.z1; }
    function watchTick() {
      const x = yaw.position.x, z = yaw.position.z;
      if (phase === 'place' && !seated && Math.hypot(x - PLACE.x, z - PLACE.z) < 0.55) kneel();
      if (phase === 'book' && Math.hypot(x - BOOKZ.x, z - BOOKZ.z) < 0.55) takeBook();   // v19.4
    }
    /* THE BEDS: the room tone always; the chant louder in the rows than by
       the door, and FULL through the fight and the peak; the dusk outside
       only near the doors; the tension bed only while the hands fight him */
    let lastMix = 0;
    const mixK = { chant: 0.3, pull: 0, dusk: 0.2 };
    function mixBeds(wdt) {
      const st0 = getState(), st = st0 === 'choose' || st0 === 'unlock' ? 'play' : st0;
      const z = yaw.position.z;
      const nearDoor = THREE.MathUtils.clamp((z + 3) / 5, 0, 1);
      let chant = 0.32 + 0.22 * (1 - nearDoor), pull = 0;
      if (st === 'play') {
        if (phase === 'chant') chant = 0.62;
        if (phase === 'fight') { chant = 0.68; pull = 0.30 + 0.35 * (fight ? fight.k : 0); }
        if (phase === 'peak' || phase === 'decide') { chant = 0.72; pull = 0.62; }
      } else if (st === 'decide') { chant = 0.6; pull = 0.5; }
      else if (st !== 'cine') { chant = 0.3; }
      /* v19.2: an ENDING keeps the decision's tension until its scene lets
         it go (duck 'e3pull'): it drained in the first three seconds of all
         four, so C — the worst, the escalation — ran flatter than the card */
      else if (booted && phase === 'decide') { pull = 0.5; }
      /* the opening film has its own sounds: the hall is not heard under the
         memories (play's first frame has not come yet — `booted` — so this is
         the film and never an ending) */
      const film = st === 'cine' && !booted;
      if (film) { chant = 0; pull = 0; }
      mixK.chant += (chant - mixK.chant) * (1 - Math.exp(-wdt / (film ? 0.2 : 1.0)));
      mixK.pull += (pull - mixK.pull) * (1 - Math.exp(-wdt / 1.4));
      mixK.dusk += ((film ? 0 : 0.08 + 0.32 * nearDoor) - mixK.dusk) * (1 - Math.exp(-wdt / (film ? 0.2 : 1.2)));
      DATA.ambience.beds[0][1] = film ? 0 : 0.40;
      DATA.ambience.beds[1][1] = mixK.chant;
      DATA.ambience.beds[2][1] = mixK.pull;
      DATA.ambience.beds[3][1] = mixK.dusk;
    }
    function lifeTick(t, wdt) {
      for (const f of fans) f.rotation.y += wdt * 2.4;
      for (let i = 0; i < candleFl.length; i++) candleFl[i].scale.y = 1 + Math.sin(t * 11 + i * 1.7) * 0.18 + Math.sin(t * 23 + i) * 0.08;
      rackFlicker(t);
      leafFl.scale.y = 1 + Math.sin(t * 12) * 0.2;
      for (let i = 0; i < chand.length; i++) chand[i].rotation.y = Math.sin(t * 0.2 + i) * 0.04;
      rowLight.intensity = 5.5 * (0.92 + 0.08 * Math.sin(t * 7.3) * Math.sin(t * 3.1));
      const a = smoke.geometry.attributes.position, seed = smoke.userData.seed, N = seed.length;
      for (let i = 0; i < N; i++) {
        const k = ((t * 0.11 + seed[i]) % 1);
        a.array[i * 3] = ALT.x + Math.sin(k * 9 + i) * 0.06 * (1 + k * 3);
        a.array[i * 3 + 1] = 1.26 + k * 1.7;
        a.array[i * 3 + 2] = ALT.z + 0.27 + Math.cos(k * 7 + i) * 0.05 * (1 + k * 2);
      }
      a.needsUpdate = true;
      zoneTick(zone, t); zoneTick(bookZone, t);
    }
    /* v19.2: A BREATH — every sitter's chest rises and settles a little, each
       on its own phase (the hall was thirty statues through half a minute of
       chant). On top of whatever the bow and the look wrote this frame: the
       full breath on a freshly written bone, else only its change since the
       last frame, so it never stacks. */
    let breathT = 0;
    function breathe(r, i) {
      const b = r.spine[1] || r.spine[0]; if (!b || !b.parent) return;
      const v = 0.014 * Math.sin(breathT * 1.5 + i * 2.39);
      const d = r.spineFresh ? v : v - (r.breathWas || 0);
      r.spineFresh = false; r.breathWas = v;
      if (Math.abs(d) < 1e-6) return;
      const side = _ax.set(Math.cos(r.ry), 0, -Math.sin(r.ry));
      const pq = b.parent.getWorldQuaternion(_q2);
      b.quaternion.premultiply(_q.setFromAxisAngle(side.applyQuaternion(pq.invert()), d));
    }
    /* v19.6: THE TAKE, under the look. Each frame: put back the take's pose
       on the bones a look or a bow wrote last frame (a mixer writes a bone only
       when its value changed — v11.5, or the look stacks), run the take (the
       KNEELING IDLE while a head is turned or turning back, the PRAYING take
       otherwise, crossfaded), and keep its new pose as the rest the look and
       the bow lay on. A phone runs the people it is not looking at every other
       frame (two dt's at once: the same pose, half the skinning). */
    let animFrame = 0;
    function animTick(r, wdt) {
      for (const [b, q] of r.clipPose) b.quaternion.copy(q);
      const want = r.lookTo > 0 || r.lookW > 0.25 ? 'kneel' : 'pray';
      if (want !== r.takeNow) {
        const a = r.acts[want], b = r.acts[r.takeNow];
        /* each back on its own phase (a.reset() puts a take at 0, so a row
           that looked round together would otherwise pray in step after) */
        if (a !== b) { a.reset(); a.play(); a.time = a.getClip().duration * hash(r.x + (want === 'kneel' ? 0.37 : 0), r.z); a.crossFadeFrom(b, 0.55, false); }
        r.takeNow = want;
      }
      r.acc = (r.acc || 0) + wdt * r.rate;
      if (LOW && ((animFrame + r.slot) & 1) && want === 'pray') return;
      r.mixer.update(r.acc); r.acc = 0;
      for (const [b, q] of r.clipPose) q.copy(b.quaternion);
      // v19.7: the knees stay where they are through the crossfade (mkSitter measured the two takes)
      if (r.kneelOff && r.root0) {
        const kn = r.acts.kneel, pr = r.acts.pray;
        const wk = kn.isRunning() ? kn.getEffectiveWeight() : 0, wp = pr.isRunning() ? pr.getEffectiveWeight() : 0;
        const k = wk + wp > 0 ? wk / (wk + wp) : (r.takeNow === 'kneel' ? 1 : 0);
        r.model.position.x = r.root0.x - k * r.kneelOff.x;
        r.model.position.z = r.root0.z - k * r.kneelOff.z;
      }
    }
    function peopleTick(wdt) {
      breathT += wdt; animFrame++;
      for (const r of crowd) if (r.ready && r.mixer && r.clipPose) animTick(r, wdt);
      for (const r of crowd) { if (!r.ready || !r.model) continue; bowTick(r); }
      for (const r of crowd) if (r.ready && (r.lookTo > 0 || r.lookW > 0.002)) headTick(r, wdt);
      for (const r of monks) if (r.ready && (r.lookTo > 0 || r.lookW > 0.002)) headTick(r, wdt);
      for (let i = 0; i < crowd.length; i++) if (crowd[i].ready && crowd[i].model && !crowd[i].mixer) breathe(crowd[i], i);   // (a playing take breathes on its own)
      for (let i = 0; i < monks.length; i++) if (monks[i].ready && monks[i].model) breathe(monks[i], i + 31);
    }
    function updateNotes(dt, t) {
      const nowW = performance.now() / 1000;
      const wdt = lastMix ? Math.min(0.5, nowW - lastMix) : 0;
      lastMix = nowW;
      lifeTick(t, wdt);
      mixBeds(wdt);
      peopleTick(wdt);
      figureTick(wdt, t);
      handBook.visible = false;   // v19.4: never carried (syncProps)
      /* v19.2: kept INSIDE a portrait phone's frame (e3c1's tray law, v16.x):
         at a fixed −0.16 the book sat 23° left of the lens, and a phone's
         half-width is 18.6°, so on the only device Chad plays on the book in
         his hand was never on screen (photographed: phone-run-A, 006–016) */
      if (handBook.visible) handBook.position.x = -Math.min(0.16, 0.38 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect * 0.55);
      if (getState() !== 'play') { lastWall = 0; return; }
      const now = performance.now() / 1000;
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) {
        booted = true;
        /* v18.5: the engine says this chapter's voiceLine ('z2arrive') about
           2 s into play, outside the chapter's own speech window — so a quick
           press of the gold leaf put "z2leaf" on top of it. Book the window. */
        const p0 = kit ? kit.getPhase() : null;
        /* and only a run that starts at the door hears it at all — the engine
           replays the voiceLine on every entry, so a resume on the mat or at
           the peak heard "The evening chant had already started." (the engine
           reads DATA.voiceLine when the line fires, ~2 s from now) */
        const fresh = !p0 || String(p0).split(':')[0] === 'book';
        DATA.voiceLine = fresh ? 'z2arrive' : null;
        if (fresh) speak.until = Math.max(speak.until, dayClock.t + 2.2 + (SECS.z2arrive || 2.7) + 0.3);
        applyPhase(p0);
      }
      runTodo(); runSpeak(); runQueue();
      watchTick(); turnTick(wdt); bowTickAll();
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* ------------------------------------------------------------ a resume
       Every phase is its own receipt. A resume inside the chant or the fight
       kneels him again and starts the chant over (the hands begin still); a
       resume at the decision kneels him at the peak, hands up, and asks. */
    function applyPhase(p) {
      const tag = String(p || '').split(':');
      p = tag[0]; heldWas = tag[1] === 'held';
      if (!PHASES.includes(p)) p = 'book';
      seated = null; turning = null; bowing = null; fight = null;
      if (p === 'leaf') p = 'place';   // v19.4: the gold-leaf beat is gone; a save in it goes on to the mat
      for (const r of [neighbour, yai, kid, frontMan]) if (r) { r.lookTo = 0; }
      if (kit) { kit.pose('standing', { secs: 0.05 }); kit.root(false); if (kit.pray) kit.pray(false, { secs: 0 }); if (kit.hands) kit.hands(0, { secs: 0 }); kit.presence(0); }
      if (p === 'chant' || p === 'fight') {
        /* v18.5: kneel him straight back down — via 'place' the mat's
           objective was set and then "completed" on the same frame by the
           kneel watchTick does, an OBJECTIVE COMPLETE for nothing he did */
        phase = 'place';
        kneel();
        return;
      }
      if (p === 'peak' || p === 'decide') {
        yaw.position.x = PLACE.x; yaw.position.z = PLACE.z; yaw.rotation.y = faceBuddha();
        seated = 'mat';
        if (kit) {
          kit.root(true);
          kit.pose('lying', { y: 0.98, yaw: faceBuddha(), span: 1.35, pitchLo: -0.75, pitchHi: 0.55, secs: 0.05 });
          pitch.rotation.x = -0.10;   // v19.2: the live peak's framing (the statue whole above a phone's decision panel)
          if (kit.pray) kit.pray(true, { secs: 0, y: -0.33 });
          /* v18.4: the peak he actually had — held: the hands pressed down
             and shaking, one face; lost: up, and the faces */
          if (kit.hands) kit.hands(heldWas ? 0.10 : 1, { secs: 0.6 });   // v19.2: as the live held peak (0.32 read as having slipped)
          kit.presence(heldWas ? 0.25 : 0.5);
        }
        setPhase('decide');
        /* v18.5: and ASK, as the comment above always said — a resume used
           to leave him rooted with his hands up, draining, and no card */
        after(1.0, () => { if (phase === 'decide' && getState() === 'play') startDecision(); });
        return;
      }
      setPhase(p);
    }

    /* ---------------------------------------------------------- lifecycle */
    function snap() { return { phase }; }
    function restore() {
      if (kit) kit.root(false);
      handBook.visible = false;
      for (const l of leaves) l.rotation.y = -Math.sign(l.position.x) * (Math.PI - 0.12);
    }
    function reset() {
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      booted = false; dayClock.t = 0; lastWall = 0;
      DATA.voiceLine = 'z2arrive';   // v18.5: the boot decides again whether it is said
      seated = null; turning = null; bowing = null; fight = null; peakT = 0; heldWas = false;
      figureTick.lastK = -1;
      if (kit && kit.daylight) kit.daylight(null, 0);   // v19.2: ending B brings the stars out; a replay starts on the chapter's own dusk
      solo(false);                                       // v19.5: the film's fourth shot empties the hall
      /* v18.4: and put every head and spine BACK — headTick only runs while
         a look is live, so zeroing the weights left whoever was looking when
         the last scene ended frozen half-turned through the replay; and the
         monks, whom scene C turns with lookAll, were never reset at all */
      for (const r of [...crowd, ...monks]) {
        r.bow = 0; r.bowWas = false; r.lookTo = 0; r.lookW = 0;
        if (r.head && r.headRest) r.head.quaternion.copy(r.headRest);
        if (r.neck && r.neckRest) r.neck.quaternion.copy(r.neckRest);
        if (r.bowRest) for (const q of r.bowRest) q.b.quaternion.copy(q.q);
        r.spineFresh = true; r.lookSide = 0;      // (v19.2: the breath starts over from rest)
      }
      for (const l of leaves) l.rotation.y = -Math.sign(l.position.x) * (Math.PI - 0.12);
      if (kit) {
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.pray) kit.pray(false, { secs: 0 });
        if (kit.hands) kit.hands(0, { secs: 0 });
        kit.presence(0);
        kit.setPhase('book');
      }
      phase = 'book';
      syncProps();
    }
    function blockers() {
      const out = [];
      const b = (o, pad = 0.20) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); out.push(bb); };
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const w of walls) b(w);
      for (const s of solids) solid(s);
      // the rows: the people are there, so the mats are not walked on — but
      // HIS mat is reached from the west aisle (the row's west end is open)
      for (const z of ROWZ) {
        out.push(new THREE.Box3(new THREE.Vector3(-2.45, 0, z - 0.42), new THREE.Vector3(-0.45, 1.4, z + 0.42)));
        out.push(new THREE.Box3(new THREE.Vector3(0.45, 0, z - 0.42), new THREE.Vector3(3.35, 1.4, z + 0.42)));
        if (z !== PLACE.z) out.push(new THREE.Box3(new THREE.Vector3(-3.35, 0, z - 0.42), new THREE.Vector3(-2.45, 1.4, z + 0.42)));
      }
      return out;
    }
    function dispose() {
      alive = false;
      DATA.voiceLine = 'z2arrive';   // v18.5: DATA outlives the build
      if (treeStand) treeStand.userData.disposeTrees?.();
      camera.remove(handBook);
      const geos = new Set(), mats = new Set();
      const sweep = (root) => root.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
      });
      sweep(world); sweep(handBook);
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

