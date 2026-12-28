    /* ------------------------------------------------- THE CONFUSION
       Chad's beat. The flare goes up for the last serial, the mover starts
       across — and there is a second shape crossing that is not on any rail,
       giving off its own light, a hand-span off the ground. The line shouts.
       The radio says the target area is empty. (v14.3: lane five no longer
       fires a scripted round here, and the tower's challenge went with it
       to `onFiredAtIt`, where the man who fired is the player.) */
    function beginConfuse(resumed) {
      setPhase('confuse');
      /* the presence is NOT raised here — see the sighting below (item 20) */
      if (kit) kit.objective(DATA.words.objConfuse);
      flareUp(30);
      MOVER.on = true; MOVER.t = 0; MOVER.dir = 1; mover.set(false);
      tower('t4ready');
      /* THE HAND-OVER IS DERIVED FROM THE SPEED, not typed in. The arc is
         52 m wide and `cycFrame` calls `onCrossed()` — which rings the bell
         and opens the decision — the instant the thing reaches the far side.
         At v12.1's 1.35 m/s that took 38.5 s, comfortably past the hard-coded
         24.0 s hand-over; at v12.2's 3.6 m/s it takes 14.4 s, so the crossing
         finished at 17.6 s and rang the bell while the chapter was still in
         `confuse` — skipping the played MOMENT entirely, which is the
         chapter's signature beat and the only place the radio, the tracking
         drill, "It is in the target area. Decide." and n4dawn's setup live.
         Three quarters of the way across is the hand-over now, so the beat
         survives whatever the speed becomes. */
      const CROSS_M = 52, crossSecs = CROSS_M / Math.max(0.1, PASS_SPD[0]);
      const handOver = 3.2 + crossSecs * 0.72;                                   // 13.6 s at 3.6 m/s
      /* THE SIGHTING. Everything that says "there is something out there"
         happens on this frame and not before it (item 20): he fades up on the
         arc, the sting lands, the phone buzzes, and only THEN does the red
         banner come on. And EVERYONE SHOUTS (item 22, Chad's own three
         lines, in three different voices) — his own "That's not a target."
         first, because he is the one looking down the lane, then the buddy,
         the man at the far end and the bunkmate.

         It is ONE QUEUE, so every gap is the takes' own measured length and a
         re-generated take cannot make two voices talk over each other (the
         v9.5 count-off's law). `b4there` is dropped from this beat: it said
         "Sergeant! Got someone in the target area!" and `r4cyc` says the same
         thing in Chad's words, so keeping both would be the same man shouting
         it twice. The take stays in the pack. */
      const sighting = () => {
        /* v14.4: ONCE, AND NEVER AFTER THE MOMENT HAS BEGUN. This beat is
           scheduled as a plain `after(3.2, ...)`, and v14.3 added a path
           that leaves the confusion before that: a round fired in the first
           3.2 s runs `beginMoment()` from `onShot`. Nothing cancelled the
           reveal, and when it fired late it ran unconditionally —
           `cycStart(0, true)` snapping the thing from pass 1 back to pass 0
           (further out, alpha 0.02), `kit.presence(0.3)` LOWERING the drain
           the moment had just raised to 0.70, and `lineQ.length = 0`
           emptying a queue that by then held `b4float`, `n4back` and the
           whole `tower('t4who')` block. Both of those are queued exactly
           once per run — `b4float` under `if (!resumed)` in a function that
           runs once, `t4who` under `if (shots <= 1)` with `shots` already 1
           — so the wipe deleted the v14.3 lane-six challenge PERMANENTLY,
           in the one beat the release exists to deliver, on the path a
           player trained by two serials is most likely to take.
           `beginMoment` runs it first instead (below), so the reveal always
           happens and always happens BEFORE anything is queued behind it. */
        if (sightDone) return;
        sightDone = true;
        cycStart(0, true);
        if (worldSfx) worldSfx('stingcyc', 0.95);
        if (kit) { kit.presence(0.3); kit.haptic([40, 70, 40]); }
        lineQ.length = 0;
        queueLine('n4notarget');                                                // 1.80 s
        queueLine('b4cyc');                                                     // 2.12 s — the buddy
        queueLine('r4cyc');                                                     // 2.35 s — the far end
        queueLine('k4cyc');                                                     // 3.42 s — "DON'T SHOOT"
        /* v14.3: AND LANE FIVE NO LONGER FIRES. Chad: "the voicelines keep
           referring to lane 5, when it should say lane 6 at the player
           instead." He is describing `t4who`, which sat here and said
           "Who fired? Lane five." — and it was internally true, because a
           scripted round went downrange one line above it. From the
           player's seat it is not: he hears a rifle, and then the range
           officer challenging a lane he is not standing on, which reads as
           the game addressing the wrong man.
           The challenge is the PLAYER's now (see `onFiredAtIt`), so it
           names his lane and is true when it is said. The scripted shot
           goes with it: a round nobody can be held to answer for is a
           loose end, and `k4cyc`'s "DON'T SHOOT! DON'T SHOOT!" is a better
           line said TO the only man on the range who can. What is left
           here is the three shouts and the tower's negative — the gap the
           whole chapter is built on, untouched. */
        queueGap(0.5);
        tower('t4neg');
      };
      pendSight = sighting;                    // v14.4: beginMoment may owe it
      /* v14.3: A CONTINUE IN THE CONFUSION REPLAYS THE SIGHTING RATHER THAN
         DISCARDING IT. The resumed branch used to be
         `dropTodo(); cycStart(...); after(1.5, beginMoment)` — and
         `dropTodo()` empties the schedule, which is where the entire reveal
         lives: the sting, the buzz, the presence, his own "That's not a
         target.", the three shouts, and the tower's "Negative. Nobody in the
         target area. Range party confirms." `t4neg`'s own registry row says
         it plainly — "The chapter's whole gap is in this line" — and the
         four options are written to answer exactly that. The confusion runs
         13.6 s against an eight-second autosave, so a save inside it is
         close to certain, and a player who took one arrived at the decision
         having never been told the range party says there is nobody there.
         The whole beat is one named function now, run on both paths. */
      if (resumed) {
        dropTodo();
        after(0.6, sighting);
        after(0.6 + (handOver - 3.2), () => { if (phase === 'confuse') beginMoment(); });
        return;
      }
      after(3.2, sighting);
      after(handOver, () => { if (phase === 'confuse') beginMoment(); });
    }

    /* ------------------------------------------------- THE PLAYED MOMENT
       Two things he can do with a loaded rifle and the game measures both.
       FIRE: it is gone on the flash and back on the next flare, nearer, and
       after the third it is at the foot of the berm with the bell.
       HOLD: it crosses the whole arc at walking pace and the bell rings as
       it passes his lane. Either way the decision opens on a clock. */
    function beginMoment(resumed, byShot) {
      /* v14.4: THE REVEAL IS OWED BEFORE ANYTHING IS QUEUED BEHIND IT. A
         round inside the confusion's first 3.2 s arrives here with the
         sighting still pending, and the sighting's own first act is
         `lineQ.length = 0` — so running it late destroyed whatever this
         function and `onFiredAtIt` had queued in between. Run it FIRST and
         the wipe lands on an empty queue, which is what it was written for;
         `sightDone` then makes the scheduled call a no-op. The order is
         also right dramatically: the range says there is nothing there, and
         then it answers the round the player has just sent. */
      if (byShot && !sightDone && typeof pendSight === 'function') pendSight();
      setPhase('moment');
      momentT = 0;
      if (kit) {
        /* v14.4: AND NO JADE BANNER FOR DOING THE FORBIDDEN THING. The
           COMPLETE beat reports the objective being REPLACED, and on this
           path that is `objConfuse` — "Hold it in your sight. Do not fire."
           So firing played OBJECTIVE COMPLETE, in jade, with `hudok` and a
           two-tap buzz, in the same second as the red wash and the -5. That
           is the v8.7 lie exactly: a HUD that congratulates a player for a
           beat he did not do is worse than no banner. */
        kit.objective(DATA.words.objMoment, byShot ? { complete: false } : undefined);
        kit.presence(0.55);
      }
      if (!cycOn) cycStart(resumed ? pass : 0, true);
      /* v14.3: AND A RESUME LIGHTS THE RANGE. Every other phase that puts
         something in the target area calls `flareUp` — `beginSerial` does,
         `beginConfuse` does, and each escalation step does inside
         `onFiredAtIt`. `beginMoment` never did, because live it is only ever
         entered under the confusion's own 30 s flare. On a Continue there is
         no flare burning and none was fired, so the chapter's climax ran on
         a black range: the declared daylight here is hemi 0.30 / key 0.06 /
         fill 0.05, and `cycGlow` is a 14 m light at the thing's own feet, so
         at PASS_Z -46..-22 it lights nothing between it and the line. */
      if (resumed && !flareOn) flareUp(16);
      /* v13.0: QUEUED, not said. The sighting's three shouts and the tower's
         two radio lines are still running when the moment opens, and
         `sayLine` refuses a line while another speaks — so a `sayLine` here
         was a line DROPPED exactly when the beat was busiest (the v8.0 law:
         hold a line, never eat it). */
      if (!resumed) { queueGap(0.4); queueLine('b4float'); }
      /* the clock: it does not wait for ever. Fourteen seconds without a
         shot IS the hold branch, and the bell rings on its own. */
      after(15.0, () => { if (phase === 'moment' && shots === 0) onCrossed(); });
      /* v14.3: AND THE RESUMED LAST PASS, or the chapter cannot be finished.
         There are exactly two live ways to ring the bell in the moment.
         `cycFrame`'s far-edge test is one, and it is unreachable for the
         last pass — `cycStart` sets `cycStopped = PASS_SPD[pass] === 0` and
         PASS_SPD[3] is 0, and `cycFrame` returns on `cycStopped`. The
         backstop above is the other, and it is gated on `shots === 0`. In a
         LIVE run the third round's bell comes from a THIRD place,
         `onFiredAtIt`'s own `after(3.5, ...)`, and that timer lives in
         `todo`, which no save carries. So a Continue taken in the ~5 s
         between the third round and the bell restored `shots = 3`, computed
         `pass = 3`, and handed `beginMoment(true)` a stopped cyclist with
         every bell path dead: no decision, no prompt (`pointerHitsPile`
         answers only in 'decide'), and `kit.presence(0.55)` draining until
         he faints — at which point `lose()` rewrites the save to the START
         of the chapter and the whole range is lost. This is the live path's
         own timer, armed on the resumed path only. */
      if (resumed && shots >= PASS_Z.length - 1) after(3.5, () => { if (phase === 'moment' && !bellDone) onBell(); });
    }
    function onFiredAtIt() {
      /* a round into the target area at a thing the tower says is not there */
      if (kit) { kit.conduct({ s: -5, note: DATA.words.noteFiredAt }); kit.flash({ color: '#ff3a1c', secs: 0.3 }); }
      /* v13.2, Chad: "When player shoots the cyclist, there should be the
         eerie laughing sound and the ghost cyclist fades away instead of
         disappearing immediately." Both halves are here: the laugh on the
         frame the round lands, and `cycEnd(true)` — the FADE — where v12.3
         called `cycEnd()` and took him off the range between two frames.
         A thing that vanishes is a sprite being switched off; a thing that
         fades is the chapter. */
      if (worldSfx) worldSfx('ghostlaugh', 0.9);
      /* v12.3: RE-STAMP THE RECEIPT. `moment:r14m1s2` is written by
         setPhase, and beginMoment was its only caller — so the phase string
         was stamped once, at entry, with shots 0 and a full magazine. A
         Continue taken after two rounds therefore restored the FIRST pass
         with the rounds back, and the escalation the chapter is built on ran
         again from the start. setPhase is idempotent but for the string, so
         calling it here is the whole fix (v7.3's law: a resume lands where
         the player actually was). */
      setPhase('moment');
      cycEnd(true);
      /* v14.3: QUEUED, not said. `sayLine` refuses while another voice is
         live and hands back false, and this fires in the busiest window the
         chapter has: traced in chapter-clock seconds, the confusion's queue
         runs `t4ready` 0.48-3.32, the four shouts 3.32-13.62, and `t4neg`
         to 21.28 — while the hand-over into the moment is at 13.6. So for
         the whole first eleven seconds of the played moment, and past every
         round a normal player fires, "It's coming back" could not possibly
         start. Every other call site in this chapter was converted for
         exactly this reason (`b4float`, `e4wait`) and this one was missed. */
      queueLine('n4back');
      /* v14.3: AND THE TOWER CHALLENGES HIM. A live round into a target
         area the range party has just called empty is the one thing a
         range officer cannot let pass, and until now nobody said a word
         about it — the challenge was spent on a scripted shot from lane
         five in the confusion above. It is his round, so it is his lane,
         which is what makes "Lane six" true rather than merely what Chad
         asked for. Once only: three challenges for three rounds would be
         a machine, not a man. QUEUED, so it lands after his own "It's
         coming back" and after whatever radio traffic is still running,
         and `openDecision` drops it if the bell comes first (v12.3). */
      if (shots <= 1) { queueGap(0.6); tower('t4who'); }
      /* 1.5 s, Chad's number: "the ghost cyclist fades away, then return 1.5
         second later, nearer to the player this time, but going in the
         opposite direction." The pass index IS both of those — PASS_Z brings
         him in and `passDir` turns him round. */
      after(1.5, () => {
        /* v12.3: and 'confuse' too. The confusion is the first pass and the
           player CAN put a round into it there — onShot accepts the hit and
           spends a life for it — but the re-show was gated on 'moment'
           alone, so the one thing the chapter is about vanished for the rest
           of the beat and the hand-over arrived at an empty range. */
        if (phase !== 'moment' && phase !== 'confuse') return;
        flareUp(16);
        const p2 = Math.min(PASS_Z.length - 1, shots);
        cycStart(p2, true);
        if (kit) kit.presence(0.55 + 0.15 * shots);
        /* "Then, finally, the cyclist reappears close to the player's view
           this time, looking directly at the player." That is the stopped
           pass, and it has to be SHOWN before the bell: v12.3 rang the bell
           on the third shot instead, so the one appearance the escalation
           was building to never happened. He stands there for three and a
           half seconds — long enough to be looked at — and then it ends. */
        if (p2 >= PASS_Z.length - 1) after(3.5, () => { if (phase === 'moment') onBell(); });
      });
    }
    function onHitCyclist() { shots++; onFiredAtIt(); }
    /* it finished its crossing without being fired at — the hold branch */
    function onCrossed() {
      if (phase !== 'moment' && phase !== 'confuse') return;
      /* v13.2: he FADES IN there rather than appearing there — "every
         appearance and exit of the cyclist should always be in a fading
         manner to be more eerie" */
      cycStart(PASS_Z.length - 1, true);    // stopped, at the foot of the berm, facing the line
      onBell();
    }
    function onBell() {
      if (bellDone) return;
      bellDone = true;
      /* and he is not re-placed if he is ALREADY standing there — restarting
         the pass would snap him to full alpha and undo the fade that just
         brought him in */
      if (!cycOn || pass !== PASS_Z.length - 1) cycStart(PASS_Z.length - 1, true);
      if (worldSfx) worldSfx('bikebell', 1);
      if (kit) { kit.presence(0.85); kit.haptic([40, 60, 40]); }
      after(1.6, () => openDecision());
    }
    function openDecision() {
      if (phase === 'decide') return;
      setPhase('decide');
      /* v12.3: the range's own voices stop at the decision. A queued tower
         line still working through `t4who` (5.25 s) or `t4neg` (6.43 s) when
         the bell came early — three rounds into the thing rings it around
         t 11-13, and the queue is laid out for t 12 — ran on under the four
         options and into the cutscene's first line, which is the overlap
         v5.30 spent a release removing everywhere else. Dropping the queue
         and the window is the chapter's half; `playCineFn` already stops
         play-time narration when a scene begins (v4.91). */
      dropTodo(); lineQ.length = 0; speakReset();
      /* v13.2, Chad: "when the options menu appear, why is there a timer in
         it? there is no need for a timer." The clock was the plan's §4.7 —
         the bar as the thing's approach — and it cost 8 sanity on a timeout.
         Gone: a countdown on a menu the player is reading is pressure on the
         reading, not on the decision. */
      if (kit) kit.objective(null);
      after(0.4, () => { if (getState() === 'play') startDecision(); });
    }

    /* --------------------------------------------------------- the phases */
    /* the walk to lane six, and that is the whole of it. v12.1 opened on
       empty hands and made him fetch his kit from the ammo point first;
       Chad's call at v12.2 is that the rifle is already in his hands when
       play begins, so the fetch is gone and the first order is the one that
       matters. */
    function beginLine(resumed) {
      setPhase('line');
      /* v13.0 (item 17): nothing stands in the target area until a wave says
         so — including on a resume, which never plays the film */
      for (const t of statics) { t.hit = false; t.set(true); }
      for (const t of popups)  { t.hit = false; t.set(true); }
      mover.hit = false; MOVER.on = false; mover.set(true);
      if (!kit) return;
      if (kit.ammo) kit.ammo(DATA.weapon.rounds, DATA.weapon.mags);
      kit.objective(DATA.words.objLine);
      kit.waypoint({ x: HIS.x, y: 1.0, z: 0.35 });
    }
    function reachedLine() {
      if (phase !== 'line') return;
      if (kit) { kit.waypoint(null); kit.haptic(60); }
      if (worldSfx) worldSfx('hudlock', 0.8);
      beginLoad();
    }
    function beginLoad(resumed) {
      setPhase('load');
      if (!kit) return;
      kit.objective(DATA.words.objLoad);
      kit.waypoint(null);
      tower('t4load');
      after(resumed ? 0.5 : 5.4, () => {
        if (phase !== 'load' || !kit || !kit.event) { beginSerial(1); return; }
        /* v12.3, Chad: "The minigame seems broken and im not sure what its
           supposed to do." Two causes, and the second is v9.7's bug met in a
           second kind. THE WORDS said what a soldier does and never what a
           PLAYER does, and nothing on the track marked the moment to press —
           `loadBody` names the action now and the band is drawn (shell.html).
           THE WINDOWS sat inside a touchscreen's own latency: a press grades
           on |slotT - mid| / (span / 2), and at each 1.6 / lead 0.4 the
           half-span is 0.60 s, so with zone 1 PERFECT was 18 ms, GOOD 72 ms
           and anything past 204 ms BROKEN at -4 awareness — against a phone's
           own 50-100 ms tap latency. A player with flawless timing was
           charged for all three items.
           zone 2.5 puts the ladder where v9.7 put the heartbeat's: PERFECT
           45 ms, GREAT 105, GOOD 180, SLIGHT 300, BROKEN only past 510 ms.
           `each` 2.0 gives the first item a 1.6 s span to read, and the
           default accel 0.86 still tightens the two after it. Print the
           milliseconds whenever these move — that is the v9.7 rule. */
        kit.event({ kind: 'sequence', label: DATA.words.loadBrief,
                    items: [{ label: DATA.words.itemMag }, { label: DATA.words.itemCock }, { label: DATA.words.itemSafety }],
                    brief: DATA.words.loadBody,
                    demo: 'bar',        // v13.0: the briefing SHOWS the timing before it asks for it
                    each: 2.0, lead: 0.4, zone: 2.5,
                    penalty: { stat: 'awareness', per: 1 },
                    award: { stat: 'awareness', per: 1, lo: -6, hi: 9 } })
          .then(r => {
            if (!alive) return;
            /* v12.3: kitReset resolves an open event as ABORTED, and the
               .then is a microtask — so it lands after restart() has already
               rebuilt the run, and the old drill scheduled the new run's
               first serial 1.4 s in, on top of whatever phase the replay was
               actually in. A replay taken at the drill got two serial ones. */
            if (!r || r.aborted) return;
            if (worldSfx) worldSfx('riflecock', 0.8);
            if (r && r.ok) bank({ a: 3, note: DATA.words.noteLoad });
            /* v14.4: STAMPED THE MOMENT IT IS SETTLED, not 1.4 s later when
               `beginSerial` gets round to it — the gap was a resume target
               that re-ran a drill the engine had already paid for. */
            setPhase('loaded');
            after(1.4, () => beginSerial(1));
          });
      });
    }

    /* a resume lands in the right part of the night (v7.3's law) */
    function applyPhase(p) {
      const s = String(p || '');
      if (s.startsWith('moment')) {
        const m = /r(\d+)m(\d+)s(\d+)/.exec(s);
        if (m && kit && kit.ammo) kit.ammo(+m[1], +m[2]);
        if (m) shots = +m[3];
        pass = Math.min(PASS_Z.length - 1, shots);
        beginMoment(true);
        return;
      }
      /* v12.3: DO NOT pre-set the phase. `openDecision` opens with
         `if (phase === 'decide') return;`, so stamping it first made the
         resume a no-op: the autosave runs while the state is still 'play'
         for the 0.4 s between `setPhase('decide')` and `startDecision()`, and
         a Continue taken in that window came back to the range with no card,
         no clock, no objective and nothing to do. `bellDone` so the bell is
         not rung a second time. */
      /* v14.4: AND IT LIGHTS THE RANGE, the sibling of the line v14.3 added
         to `beginMoment`. Every phase that puts something in the target area
         calls `flareUp`; `decide` was the one live resume target left
         without it, so a Continue taken in the 0.4 s window above opened the
         chapter's climax — four options over a thing standing at the berm —
         on a black range (night is hemi 0.30 / key 0.06, and `cycGlow` is a
         14 m light at the thing's own feet). */
      if (s === 'decide') {
        bellDone = true; cycStart(PASS_Z.length - 1);
        if (!flareOn) flareUp(16);
        openDecision(); return;
      }
      if (s === 'confuse') { beginConfuse(true); return; }
      if (s === 'stag') { beginStag(true); return; }
      if (s.startsWith('cease')) {          // v14.3: the serial is DONE and paid for — go on to the next beat
        const n = Math.max(1, Math.min(SER_TARGETS.length, +s.slice(5) || 1));
        /* v14.4: AND THE STAG STARTS FRESH. `beginStag(resumed)` reads
           `resumed` as "he was already in the stag and may have heard the
           line", and skips `b4stag` — the buddy's ONLY line in the chapter —
           outright. But `cease` is stamped by `endSerial` BEFORE the stag
           exists, so a save there is a player who has not entered it at all.
           v14.3's own note two branches up measures the exposure: six
           seconds against an eight-second autosave means most runs have a
           save in that window. */
        if (n < SER_TARGETS.length) beginSerial(n + 1); else beginStag();
        return;
      }
      if (s.startsWith('serial')) { beginSerial(Math.max(1, Math.min(SER_TARGETS.length, +s.slice(6) || 1))); return; }
      /* v14.4: `loaded` is the drill's RECEIPT. The drill's real payout is
         the engine's, declared on the event itself and settled by
         `evResolve` through a direct write to `stats` — no conduct note, so
         the chapter's own receipt discipline (which dedupes by note) cannot
         see it. The phase string stayed 'load' for the 1.4 s after the
         drill resolved, which is inside an autosave window, so a Continue
         there re-opened the whole drill and paid its awareness a second
         time. A resume DURING the drill still replays it, which is right:
         nothing has been paid yet. */
      if (s === 'loaded') { after(0.2, () => beginSerial(1)); return; }
      if (s === 'load') { beginLoad(true); return; }
      filmKit.visible = false;
      beginLine(true);
    }

    /* --------------------------------------------------------- the pile
       This chapter's "pile" is THE TARGET AREA straight out of his lane: the
       engine's own decision object, opened by `openDecision()` rather than
       by a walk-up, because a player who could walk to it would be forward
       of the line. `pointerHitsPile` answers only in `decide`, so nothing
       before the bell can trip it. */
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileRing = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.70, 24),
      new THREE.MeshBasicMaterial({ color: 0xff4a2a, transparent: true, opacity: 0,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    /* v14.3: THE RING GOES WHERE THE THING IS. Its own description says it
       is "the one thing on the screen that says where it is standing", and
       it sat at PILE_POS — 6.65 m short of `PASS_Z[3]`, the foot of the
       berm where the cyclist actually stops — with 38 % of its annulus
       inside the berm's own solid box (z -3.2..-1.6, y 0..0.9) and occluded
       by it. `PILE_POS` itself does not move: it is the decision object's
       anchor and `pointerHitsPile`, `pileScreen` and `pileInView` all read
       it. Only the marker moves, as a local offset onto the spot
       `cycStart(3)` parks him at. */
    pileRing.rotation.x = -Math.PI / 2;
    pileRing.position.set(-1.2, -0.98, -6.65);
    pileRing.visible = false;
    pile.add(pileRing);
    const _ndc = new THREE.Vector3();
    const syncCamera = () => { camera.updateWorldMatrix(true, false); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); };
    /* v12.2: the approach prompt is the DECISION's or it is nothing.
       Photographed on a 390 px phone during serial one: "the target area"
       sat across the weapon HUD row, over the FIRE button, all the way
       through the shooting — because the engine offers the approach word on
       DISTANCE alone and the pile stands 1.7 m in front of the firing point.
       `pileInView` and `pointerHitsPile` were already decide-only; the
       distance was not. */
    function pileDist() {
      if (phase !== 'decide') return 999;
      return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z);
    }
    function pileScreen() { syncCamera(); return _ndc.set(PILE_POS.x, PILE_POS.y, PILE_POS.z).project(camera); }
    function pileInView() { return phase === 'decide'; }
    function pointerHitsPile() { return phase === 'decide'; }
    function interactPile() {
      if (getState() !== 'play' || phase !== 'decide') return false;
      startDecision();
      return true;
    }

    /* --------------------------------------------------------- THE LANE ZONE
       v12.2. The walk to lane six used to be a waypoint diamond and a
       1.3 m radius that existed only in `updateDay` — nothing on the ground
       said where the firing point was, and nothing said you had arrived. It
       is v8.7's bed zone here: `ZONE_R` is BOTH the radius the rim is drawn
       at and the radius tested, so what is shown and what fires cannot drift
       apart, and the wave phase comes off WALL time so it sweeps at the same
       speed however slow the frame rate is.

       Sodium, not e2c1's red: the objective HUD says the next order in
       sodium and a completion in jade, and on a live range a red circle on
       the ground means something else entirely. Two blends for the v8.8
       reason — a NORMAL-blended tint carries the hue on any ground, an
       ADDITIVE layer on top carries the light. */
    const ZONE_R = 1.35, GLOW_R = 2.1, RIM = ZONE_R / GLOW_R;
    const LINE_ZONE = { x: HIS.x, z: 0.35 };
    /* v14.3: AND THE RADIUS A ROUND MAY BE FIRED FROM. Chad: "disable
       shooting until the player actually reaches lane 6 ... if player tries
       to shoot anywhere else." 3.0 m is deliberately wider than the 1.35 m
       arrival circle and than the 2.1 m glow drawn round it: arriving is a
       moment and has to be precise, but standing on your lane is a state
       the player holds for the whole of five serials, and a rule that
       punishes a shuffle is a rule that reads as a bug. It is still well
       inside the 2.6 m lane pitch, so a man who has wandered onto his
       neighbour's lane is refused - which is the range's own rule and the
       one the chapter's whole drill is about.
       v14.4: AND 3.0 WAS NOT INSIDE 2.6. The sentence above is arithmetic
       and it is wrong: `LANE(n) = (n - 4.5) * 2.6`, so lane five's and lane
       seven's centre lines are exactly 2.6 m from `LINE_ZONE` — inside a
       3.0 m circle — and the firers' blockers are only 0.45 m half-boxes,
       so the ground at LANE(5) is walkable and measures 2.68 m. The circle
       also reached 3.35 m back down the range. The rule the chapter is
       about is the one it was failing to enforce. 1.25 is half the pitch,
       which is the geometry the range actually uses, and it is still
       comfortably outside the 1.35 m arrival circle's CENTRE — a man who
       has stopped anywhere inside the glow can fire. */
    const FIRE_R = 1.25;
    const SOD_DEEP = 0xb06000, SOD_HOT = 0xffab3a;
    function glowTex(stops) {
      const sz = 512, [c, g2] = cnv(sz);
      g2.clearRect(0, 0, sz, sz);
      const g = g2.createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2);
      for (const [r, a] of stops) g.addColorStop(Math.max(0, Math.min(1, r)), `rgba(255,255,255,${a})`);
      g2.fillStyle = g; g2.fillRect(0, 0, sz, sz);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      madeTex.push(t); return t;
    }
    const zone = new THREE.Group();
    /* v14.3: y 0.02 -> 0.05. LINE_ZONE is lane six's firing mat centre, and
       the mat is a 1.9 x 1.6 opaque box whose TOP is y 0.04 — so the zone's
       planes sat 2 cm UNDER it, and every pixel inside that rectangle was
       depth-rejected (the planes are `depthWrite: false` but they still
       depth-TEST). The mat's half-diagonal is 1.24 m, inside the fill's
       1.35 m radius, so 53 % of the disc and a notch at each of the four
       corners of the bright rim were simply not drawn: the first thing the
       chapter asks the player to walk into read as a ring with a black
       rectangle in it. 0.05 clears the mat and stays under the 0.12
       sandbag rest. */
    zone.position.set(LINE_ZONE.x, 0.05, LINE_ZONE.z); zone.visible = false; world.add(zone);
    const zonePlane = (tex, r, op, col, add) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2),
        new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, opacity: op,
          side: THREE.DoubleSide, depthWrite: false, fog: false,
          blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
      m.rotation.x = -Math.PI / 2; m.renderOrder = add ? 4 : 3;
      m.userData.moves = true;        // v8.8: anything that animates its own transform is never frozen
      zone.add(m); return m;
    };
    const zoneFill = zonePlane(glowTex([[0, 0.26], [0.55, 0.36], [0.88, 0.72], [0.975, 0.95], [1, 0]]),
                               ZONE_R, 0.72, SOD_DEEP, false);
    const zoneRim = zonePlane(glowTex([[0, 0], [RIM * 0.93, 0], [RIM * 0.975, 0.75], [RIM, 1],
                                       [RIM * 1.03, 0.62], [RIM * 1.10, 0.22], [RIM * 1.26, 0.07], [1, 0]]),
                              GLOW_R, 0.95, SOD_HOT, true);
    const WAVES = 3, WAVE_SECS = 2.1, zoneWaves = [];
    const waveTex = glowTex([[0, 0], [0.80, 0], [0.905, 0.30], [0.965, 1], [0.99, 0.45], [1, 0]]);
    for (let i = 0; i < WAVES; i++) zoneWaves.push(zonePlane(waveTex, GLOW_R, 0.7, SOD_HOT, true));
    function drawZone() {
      const on = phase === 'line';
      if (zone.visible !== on) zone.visible = on;
      if (!on) return;
      const now = performance.now() / 1000;
      const br = 0.5 + 0.5 * Math.sin(now * 2.0);
      zoneFill.material.opacity = 0.50 + 0.16 * br;
      zoneRim.material.opacity = 0.70 + 0.28 * br;
      for (let i = 0; i < WAVES; i++) {
        const k = (((now / WAVE_SECS) + i / WAVES) % 1), e = k * (2 - k);
        zoneWaves[i].scale.setScalar(Math.max(0.001, 0.06 + 0.94 * e));
        zoneWaves[i].material.opacity = 0.75 * Math.min(1, k * 6) * (1 - k) * (1 - k);
      }
    }

