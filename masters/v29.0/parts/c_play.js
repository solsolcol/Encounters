    /* ================================================================ THE PLAY (masters/v29.0/parts/c_play.js: PLAY's, M6;
       the plan's 8, its 9.6 and 9.10, its 12 and 13; masters/v29.0/PLAY.md writes out every number the films read)
       THE PHASES (the plan's 8: "each a save"): room -> breaking -> night -> ask.
         room      her front room, the evening: kneeling at his place by her windows (he does not walk, as at chapter 5's
                   table); the four orders one at a time; the four things to look at, each a press on the thing itself
                   (the aim dot on a desktop), each answered; Spirit Vision on Grace, the red line under her door; her two
                   stand-ups on the phase's clock (40 s and 110 s) (8.1)
         breaking  KEEP THE WATER STILL: the steady kind with its own picture (`bowl`), briefed with START; three surges of
                   8, 10 and 12 s, a surge taken once more at most, never failed; Spirit Vision held open (8.2)
         night     three o'clock: in bed, up by a press, then the PRESSURE walk to his phone: in waves, harder as he moves
                   or looks, easing as he stands; the tip told once; the knee at full pressure; Spirit Vision forced open
                   for four seconds at the bedroom door, his own footsteps red and the threads; the trembling things; the
                   phone picked up by a press (8.3)
         ask       his phone in his hand at 3:03: the decision (9.6), opened again at the table after a step back
       A Continue lands at the START of its phase, and what was found rides the phase string ('room:w,l,p': the water poured,
       the candle lit, her phone looked at). The phase string is the save's only receipt (v7.3).
       BETWEEN THE PHASES, the films (z_tail.js, FILMS-1): the opening before `room`; `keepsake` into the breaking; `cord`
       and then `home` into the night. The next phase is BOOKED before its film begins (a film from play saves first:
       v21.1), so a game closed in the middle of a film comes back at the start of the phase the film hands to. */
    const W = DATA.words;
    const PHASES = ['room', 'breaking', 'night', 'ask'];
    /* THE RECEIPTS a phase can carry on the phase string:
         room      w the water poured, l the candle lit, p her phone, g her reflection, h her hands, k the packet (and asked
                   where it is from), v Spirit Vision on Grace (the red line seen)
         breaking  (none: the event is one beat, and a Continue opens its brief again)
         night     u up out of bed, f his footsteps seen at the bedroom door */
    const RECEIPTS = { room: ['w', 'l', 'p', 'g', 'h', 'k', 'v'], breaking: [], night: ['u', 'f'], ask: [] };
    const LOOKS = ['p', 'g', 'h', 'k'];
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'LAMP';
    const live = (run) => alive && run === play.run;
    const looksFound = () => LOOKS.filter(c => play.found.has(c)).length;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'room', f = new Set(tag.split(',').filter(Boolean));
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    /* something found in this phase: its receipt and the save */
    function got(c) { play.found.add(c); saveMark(); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing found in it yet; the order that was up is done, and
       the new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      phase = p; play.found = new Set();
      if (kit) { kit.setPhase(p + ':'); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    const LOOK_OF = { room: 'LAMP', breaking: 'LAMP', night: 'NIGHT', ask: 'NIGHT' };
    function lookAt0(name, secs = 0) { lookName = name; if (kit && kit.daylight) kit.daylight(PRESETS[name] || LAMP, secs); }

    /* ---------------------------------------------------------------- the chapter's clock and its one voice at a time
       (chapter 3's queue, as episode 4 copies it). The clock runs in play only, on wall time, so a panel stands it still
       while a voice plays on (v21.21); the line queue and every timer of the play run on it. */
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0 };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; }
    const lineBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0;
    /* A LINE WHOSE TAKE HAS NOT LANDED IS SHOWN: its words at the foot of the screen for its length, under who says them.
       It shows ONLY when the line's bytes never came (the give-up below) */
    function showLine(name) {
      const L = LINES[name];
      if (!L || !kit || !kit.captions) return;
      kit.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.4, text: L[2], sub: WHO[L[0]] || '' }]);
    }
    /* WHO SAYS IT TALKS FROM THE LINE'S OWN START and rests after (v11.4), and looks at whom he says it to */
    const SPEAKER = { ph: () => cast.pho, gr: () => cast.grace, mk: () => cast.marcus };
    function speakerStarts(name) {
      if (FACES51) FACES51.say(name); const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      if (P.talkTake && !(P === cast.grace && grace5.up)) talk(P, SECS[name] || 2.5);
      /* (R86: Grace's look while she speaks is a point moved about the lens as she talks, made every frame: talkTick5) */
      if (P === cast.grace) { P.talk5 = { t0: wallNow(), secs: SECS[name] || 2.5 }; P.talkTg5 = P.talkTg5 || [0, 0, 0]; talkTick5(); gaze(P, P.talkTg5, { secs: 0.7, reach: 0.7 }); }
      else gaze(P, 'lens', { secs: 0.7, reach: 0.7 });
      after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && (P.gaze.target === 'lens' || P.gaze.target === P.talkTg5)) gazeRest(P); });
    }
    /* R86: the point Grace looks at while she speaks in play, the lens moved by talkNod5 (c_yfilm.js) on the wall's clock, made
       every frame before the people's looks are laid (worldFrame) */
    const _tk5 = new THREE.Vector3();
    function talkTick5() {
      const P = cast.grace; if (!P || !P.talk5 || !P.talkTg5) return;
      camera.getWorldPosition(_tk5);
      const g = talkNod5(P, wallNow() - P.talk5.t0, P.talk5.secs, [_tk5.x, _tk5.y, _tk5.z]);
      P.talkTg5[0] = g[0]; P.talkTg5[1] = g[1]; P.talkTg5[2] = g[2];
    }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length, a line whose bytes
       have not landed is held a moment (v8.0) and then spoken silently, so a beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = (silent) => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); speakerStarts(name); if (silent) showLine(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if ((soundOff && soundOff()) || !worldSfx) { start(false); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(false); return true; }
      /* (R79/R81: held up to 6 s, not 1.6, for its take to come: a line whose sample was still decoding behind the room's music on
         a phone, or whose pack was still arriving after a Continue, or said while the audio was waking from the background,
         gave up at 1.6 s and was shown, not heard. Six seconds of the story waiting is better than a line never heard) */
      speak.pending = { name, vol, start, pan, give: dayClock.t + 6.0 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (soundOff && soundOff()) { speak.pending = null; q.start(false); return; }
      if (dayClock.t > q.give) { speak.pending = null; q.start(true); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(false); }
      else speak.until = dayClock.t + 0.2;
    }
    const lineQ = [];
    function queueLine(name, onStart, vol = 1, pan = 0) { lineQ.push({ name, onStart, vol, pan }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(gap) { lineQ.push({ gap }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.fn) { q.fn(); return; }
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }
    /* a line of the script, by its key */
    function say(name) { if (!LINES[name]) console.warn('e5c1: no line ' + name + ' in the script'); queueLine(name); }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ================================================================ THE CHANT ACROSS THREE PIECES (the Ratana, ph51ratana:
       44.36 s, take c; its six verses on its breaths, lines.json `times`). It begins in the film of the keepsake at 32.0
       (FILMS-1 calls `stage.chant.begin()` in a step there), runs on under KEEP THE WATER STILL, and its last verse is
       under the first 8 s of the cord: ONE chant, never restarted, never a seam.
       HOW, AND WHY SO: the engine plays a sample only from its start (snd) and cuts a film's cues as the film ends
       (stopCineVoices), so the chant is the PLAY's, a world sound (worldSfx: on the effects path, never a voice bus; it
       outlives a film's end and is taken down at the title by stopWorldSfx). The take holds six verses, 34 s of which are
       left when the keepsake's film hands over; the event and its pauses are longer and the brief waits on the player. So
       Grandmaster Pho DRAWS BREATH AND WAITS at a breath between verses: the take's own playhead is held still exactly in
       the silence between two verses (the source's playback rate set to 0 on the audio clock, at the breath's middle, and
       to 1 again when the next verse may begin). Nothing is cut and nothing is played twice: it sounds like one man
       chanting, verse by verse, at the pace of the work. A verse is let go ("released") by the play:
         v1 (0.06 - 9.58)   at begin
         v2 .. v5           one at each surge's start (and the next too, while that surge has 4 s left and more verses are
                            left than surges); a surge taken once more takes one
         v6 (38.92 - 44.24) the last: 2.7 s after the event ends (so its last word lands at 8.0 s of the cord: the plan's 9.3)
       Each verse's caption (CHANTS.ph51ratana, the Pali over its meaning) is laid as its verse begins, on wall time, so it
       works muted (v21.31). Its level swells with each surge (its own gain, never over 1: v23.1). A probe reads it:
       `stage.chant.state()` */
    /* (R66, 1 Dec 2026: "Why during the minigame, pho's chanting suddenly disappears even though the captions keep going, and
       it comes back even after pho says it is done? It is overriding pho's voice." THE CAUSE: a verse let go while the take
       was held set its playback rate back to 1 at the audio clock's present moment, and the very next step, laying the next
       hold, cleared every change from that same moment on, its own restart among them: the take sat silent at its breath
       while the captions, read from the wall clock, ran on; the last verse let go (no hold after it) restarted it, and every
       held verse then played out over his words in the cord. NOW the whole schedule is laid again in one place from the
       moment of any change (relay: running from here, held at the next breath), and the playhead is READ FROM THE AUDIO
       CLOCK (where the take is, never where the wall clock guesses it is), so a caption is laid as its verse is heard; the
       cord stops whatever is left before his first word (stop, its 0.4 s fade)) */
    const RATANA = (() => {
      const KEY = 'ph51ratana', VERSES = [[0.06, 9.58], [10.0, 15.34], [15.74, 24.02], [24.46, 29.8], [30.18, 38.52], [38.92, 44.24]];
      const VOL = { base: 0.62, swell: 0.95 };
      const R = { on: false, src: null, pos: 0, run: 1, released: 0, verse: -1, holdAt: null, vol: VOL.base, aT: 0, aPos: 0, done: false, finishAt: null };
      const capOf = (i) => { const c = CHANTS[KEY] && CHANTS[KEY][i]; return c ? [{ at: 0, end: VERSES[i][1] - VERSES[i][0] + 0.3, text: c[0], sub: c[1] }] : null; };
      const actxOf = () => (R.src && R.src.context) || null;
      /* the clock the take's playhead is read on: the audio's while it sounds, the wall's when it is muted (no source) */
      const clock = () => { const A = actxOf(); return A ? A.currentTime : wallNow(); };
      const gapMid = (i) => (VERSES[i][1] + VERSES[i + 1][0]) / 2;      // the breath after verse i
      /* where the take is at clock time t: running from aPos at aT, stopped at its hold */
      const posAt = (t) => { let p = R.aPos + Math.max(0, t - R.aT) * R.run; if (R.holdAt != null && p > R.holdAt) p = R.holdAt; return p; };
      /* THE ONE PLACE THE RATE IS SCHEDULED: from now, at R.run, held (rate 0) on reaching R.holdAt */
      function relay() {
        const t = clock(); R.aPos = posAt(t); R.aT = t;
        const A = actxOf(); if (!A || !R.src || !R.src.playbackRate) return;
        try { const pr = R.src.playbackRate, now = A.currentTime;
          pr.cancelScheduledValues(now); pr.setValueAtTime(R.aPos >= (R.holdAt ?? Infinity) ? 0 : R.run, now);
          if (R.holdAt != null && R.run > 0 && R.aPos < R.holdAt) pr.setValueAtTime(0, now + (R.holdAt - R.aPos) / R.run); } catch {}
      }
      const holdAfter = () => { const i = R.released - 1; return (i < 0 || i >= VERSES.length - 1) ? null : gapMid(i); };
      return {
        /* (the film of the keepsake; and the breaking itself on a Continue: it never begins twice) */
        begin() {
          if (R.on || R.done) return false;
          Object.assign(R, { on: true, pos: 0, run: 1, released: 1, verse: -1, vol: VOL.base, finishAt: null, aPos: 0 });
          R.src = (worldSfx && !(soundOff && soundOff())) ? worldSfx(KEY, VOL.base, 1, 0) : null;
          R.aT = clock(); R.holdAt = holdAfter(); relay();
          return true;
        },
        /* a verse more may begin (the play: each surge) */
        release(n = 1) {
          if (!R.on) return;
          const was = R.released; R.released = Math.min(VERSES.length, R.released + n);
          if (R.released === was) return;
          const t = clock(); R.aPos = posAt(t); R.aT = t;                 // (where it stands, under the old hold, before the new one)
          R.run = 1; R.holdAt = holdAfter(); relay();
        },
        /* the last verse, `at` seconds from now (wall time) */
        finish(at = 0) { if (R.on) R.finishAt = wallNow() + Math.max(0, at); },
        swell(on, secs = 1.2) {
          if (!R.on) return; R.vol = on ? VOL.swell : VOL.base;
          const A = actxOf(); if (!A || !R.src || !R.src.__g) return;
          try { const g = R.src.__g.gain, t = A.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(R.vol, t + secs); } catch {}
        },
        left() { return R.on ? VERSES.length - R.released : 0; },
        stop(fade = 0.4) {
          if (R.src) { const A = actxOf(); try { if (A && R.src.__g) { const g = R.src.__g.gain, t = A.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + fade); } R.src.stop(A ? A.currentTime + fade + 0.02 : 0); } catch {} }
          R.src = null; R.on = false; R.finishAt = null; R.cold = false;
        },
        /* R77 (1 Dec 2026: "Pho's chanting should only start when the mini game starts, and ends when the mini game ends? Right?"):
           THE CHANT IS THE SEESAW'S. Each surge is one stanza, a verse and its refrain (surge 0: verses 1 and 2; 1: 3 and 4; 2: 5
           and 6), the surges' lengths made to the stanzas' (SURGE); between two surges he draws breath at the stanza's end and
           waits (the hold), and goes on as the next surge begins; a spill stops him (he speaks), and the surge taken again is
           his stanza begun again from its start (the take begun partway: worldSfx's offset); the breaking's end takes him down
           (stop). R79: a take that has not decoded when he begins (a Continue straight into the breaking, a slow phone) is no
           longer a silent chant for good: tick starts it the moment its sample is ready, at the place it has got to, so the
           captions and the take stay together */
        stanza(i) {
          const first = 2 * i;
          if (first >= VERSES.length) return;
          if (R.on && (R.src || R.cold) && R.released === first) { this.release(2); return; }   // (held at the breath before it: on)
          this.stop(0.25);
          const off = Math.max(0, VERSES[first][0] - 0.05), mute = !!(soundOff && soundOff());
          Object.assign(R, { on: true, done: false, run: 1, released: Math.min(VERSES.length, first + 2), verse: -1, vol: VOL.base, finishAt: null, aPos: off });
          R.src = (worldSfx && !mute) ? worldSfx(KEY, VOL.base, 1, 0, off) : null;
          R.cold = !R.src && !mute && !!worldSfx;
          R.aT = clock(); R.holdAt = holdAfter(); relay();
        },
        reset() { this.stop(); R.done = false; R.released = 0; R.verse = -1; R.pos = 0; R.aPos = 0; R.holdAt = null; R.cold = false; },
        /* every frame: the playhead as the audio has it, each verse's caption laid as its verse is heard, the take's end */
        tick() {
          if (!R.on) return;
          if (R.finishAt != null && wallNow() >= R.finishAt) { R.finishAt = null; this.release(VERSES.length); }
          if (R.cold && !R.src && !(soundOff && soundOff())) {                     // (R79: its sample has come: start it where it has got to)
            const p = posAt(clock()), s = worldSfx(KEY, R.vol, 1, 0, p);
            if (s) { R.src = s; R.cold = false; R.aPos = p; R.aT = clock(); relay(); }
          }
          R.pos = posAt(clock());
          let v = -1; for (let i = 0; i < VERSES.length; i++) if (R.pos >= VERSES[i][0] - 0.02 && R.pos < VERSES[i][1]) v = i;
          if (v >= 0 && v !== R.verse) { R.verse = v; const cp = capOf(v); if (cp && kit && kit.captions) kit.captions(cp); }
          if (R.pos >= VERSES[VERSES.length - 1][1] + 0.15) { R.on = false; R.done = true; R.src = null; }
        },
        state() { return { on: R.on, done: R.done, cold: !!R.cold, pos: +R.pos.toFixed(2), rate: R.holdAt != null && R.pos >= R.holdAt - 1e-3 ? 0 : R.run, released: R.released, verse: R.verse, holdAt: R.holdAt, sounding: !!R.src,
          audioRate: R.src && R.src.playbackRate ? +R.src.playbackRate.value.toFixed(3) : null }; }
      };
    })();

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    /* (R75, 1 Dec 2026: "I thought i said to make the objective marker for the window part easier to find? There are still no
       cues for that?" While the order was to watch her, no marker stood anywhere: each look's own mark is drawn only once the
       sight is on it, and the window's is behind him. Now the marker the other orders have (v14.8: the next place is always
       marked) stands on the next look not yet found, the window's reflection first, at the screen's edge while it is behind
       him; R63's turn of his eyes to the glass stays) */
    const LOOK_ORDER = ['g', 'p', 'h', 'k'];
    function nextLook() { for (const c of LOOK_ORDER) if (!play.found.has(c) && lookLive(c)()) return lookAt5(c); return null; }
    function lookAt5(c) { const a = c === 'p' ? SPOT.herPhone : c === 'g' ? SPOT.glass : c === 'h' ? graceHands : SPOT.packet; return { x: a.x, y: a.y, z: a.z }; }
    function objectiveFor(opts) {
      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it
      let o = null, wp = null, urge = false;
      if (phase === 'room') {
        if (!play.found.has('w')) { o = W.objPour; wp = SPOT.jug; }
        else if (!play.found.has('l')) { o = W.objLight; wp = SPOT.lighter; }
        /* (R87, 2 Dec 2026: "If the only objective left is the window reflection objective, make the objective label update and
           change to 'Look at the window reflection'") */
        else if (looksFound() < 4) { o = looksFound() === 3 && !play.found.has('g') ? W.objGlass : W.objWatch; wp = nextLook(); }
        else if (!play.found.has('v')) { o = W.objVision; urge = true; }
      }
      else if (phase === 'night') {
        if (!play.found.has('u')) o = W.objGetUp;
        else { o = W.objPhone; wp = SPOT.phone; }
      }
      kit.objective(o, opts);
      kit.waypoint(wp);
      if (kit.visionUrge) kit.visionUrge(urge ? 'open' : false);
    }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next) {
      const run = play.run, go = () => { if (live(run)) next(); };
      unseat();
      if (!kit || !kit.film || !kit.film(key, { onDone: go, layFirst: true })) go();
    }

    /* ================================================================ WHERE HE IS AND WHAT HE PRESSES (each mark at the
       height it is read at: v7.5; each a press on the thing itself: v14.7, the aim dot on a desktop: the eightieth seam) */
    const SPOT = {
      jug:     { x: ON_CLOTH.jug.x, y: 0.42, z: ON_CLOTH.jug.z },
      lighter: { x: ON_CLOTH.lighter.x, y: CLOTH_Y + 0.12, z: ON_CLOTH.lighter.z },
      phone:   { x: DATA.shrine.x, y: 0.85, z: DATA.shrine.z },
      grace:   { x: HER.grace.x, y: 1.0, z: HER.grace.z },
      herPhone: { x: HER.grace.x - 0.39, y: HER.sofa.seat + 0.02, z: HER.grace.z + 0.1 },   // (27 Nov: x from -0.33, its end under her left hand, clipscan)
      glass:   { x: MIRROR_X - 0.03, y: 1.12, z: 1.08 },            // her reflection on window B, as seen from his place (WORLD.md 1)
      packet:  { x: HER.bag.x + 0.02, y: HER.bag.y + 0.1, z: HER.bag.z },
      bowl:    { x: ON_CLOTH.bowl.x, y: CLOTH_Y + 0.1, z: ON_CLOTH.bowl.z },
      bed:     { x: HIS.getUp.x, y: 0.95, z: HIS.getUp.z },          // (where he will stand: the walk test reaches it)
      bedDoor: { x: HIS.bedDoor.x, z: HIS.bedDoor.z }
    };
    /* KNEELING AT HIS PLACE (the plan's 8.1, as chapter 5 seats him at its table: kit.pose 'lying' is the engine's way to hold
       the eye low, kit.root keeps him there). The look is free about the room from Grace on his right across the table to
       the glass on his left (82 degrees apart, WORLD.md 1), and down to the jug at his knee. Play begins looking at the cloth
       and Grace (what the play needs first in his line of sight, v12.3): the films that hand to the room end on this look */
    const KNEEL = { y: KNEEL_EYE, yaw: -0.15, span: 1.2, lo: -1.05, hi: 0.55, startYaw: 0.55, get pitch() { return isNarrow() ? -0.5 : -0.44; } };
    const LIE = { y: STATION.night.bed.y, yaw: 1.15, span: 1.3, lo: -0.35, hi: 1.3, startYaw: STATION.night.bed.ry, pitch: STATION.night.bed.pitch };
    let seated = null;
    function seatHim(at, P) {
      if (!kit) return;
      yaw.position.set(at.x, P.y, at.z);
      yaw.rotation.y = P.startYaw != null ? P.startYaw : P.yaw; pitch.rotation.x = P.pitch;
      if (kit.pose) kit.pose('lying', { y: P.y, yaw: P.yaw, span: P.span, pitchLo: P.lo, pitchHi: P.hi, secs: 0.05 });
      if (kit.root) kit.root(true);
      seated = P;
    }
    function unseat() { if (seated && kit) { if (kit.root) kit.root(false); } seated = null; }

    /* ================================================================ WHAT THE PLAY DRAWS (light without a lamp added: v9.4)
       THE WATER in the brass bowl (poured by the first order); HER PHONE on the sofa beside her, its screen lighting every
       20 s; and in SPIRIT VISION only (ctx.spirit: drawn in the vision's own layer, nowhere else) the spell's thin RED line
       from her chest along the floor and out under her door, a slow pulse travelling along it toward the door, taut when she
       stands and fraying with each flick of the fan; the packet's knot a dull red glow; at three o'clock his own footsteps
       and the threads. Red is the spell's alone (the plan's 4.5) */
    const RED = 0xff2233;
    const fx = { line: [], lineMats: [], knot: null, foot: [], threads: [], fray: 0, taut: 0, phoneLit: 0, sheen: null, waterK: 0 };
    /* THE BOWL'S BRASS AND ITS WATER (27 Nov: the bowl on the cloth showed a flat tan-brown fill with petals in it before the
       first order, "Pour water into the bowl."). Grandmaster Pho's bowl (`w4bigbowl`, props/RECORD.md) is ONE mesh with its
       water and its petals in it, and the world's warm tint (the plan's brass) turned the water tan. So the bowl's paint is
       laid by where each point of it is (`bowlLook`, its file untouched: v12.4): the metal brass, as the world tinted it; the
       water and the petals floating on it (every point inside the water's ring at or above its level, MEASURED off the
       model's own points as it lands) in their own colours once the water is poured, and before it the bowl's dark brass
       inside (`uEmpty`, eased 1 to 0 by the pour: the water rises over the petals laid in it). The held copy in the breaking
       wears the same, poured. Light on the water: the candle's glint (an additive disc on the water, no lamp: v9.4) */
    /* a soft round glint (a radial fall-off drawn once: a hard-edged disc read as a ring on the water, 27 Nov) */
    let softDotTex = null;
    function softDot() {
      if (softDotTex) return softDotTex;
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 64, 64); softDotTex = new THREE.CanvasTexture(cv); madeTex.push(softDotTex); return softDotTex;
    }
    const BOWLLOOK = { empty: { value: 1 }, tint: new THREE.Color(0xffd9a0) };
    function bowlMeasure(q) {
      const g = q.geometry, P = g.attributes.position; if (!P) return null;
      g.computeBoundingBox(); const bb = g.boundingBox, cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
      const R = Math.min(bb.max.x - bb.min.x, bb.max.z - bb.min.z) / 2, H = bb.max.y - bb.min.y, y0 = bb.min.y;
      /* the water's level: the height most of the points near the middle (inside half the radius, in the top two thirds)
         stand at; its ring: how far out the points at that level go */
      const N = 80, hist = new Float32Array(N), v = new THREE.Vector3();
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const r = Math.hypot(v.x - cx, v.z - cz) / R, u = (v.y - y0) / H;
        if (r < 0.5 && u > 0.33) hist[Math.min(N - 1, Math.floor(u * N))]++; }
      let bi = 0; for (let i = 1; i < N; i++) if (hist[i] > hist[bi]) bi = i;
      /* (the ring: the points at that level that FACE UP, the water's own face and its petals' tops: the bowl's outer wall
         passes the same height facing out, and measured with it the ring was the bowl's whole width, 27 Nov) */
      const yW = y0 + (bi + 0.5) / N * H, band = 1.5 * H / N, rs = [], Nm = g.attributes.normal, nv = new THREE.Vector3();
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (Math.abs(v.y - yW) >= band) continue;
        if (Nm) { nv.fromBufferAttribute(Nm, i); if (nv.y < 0.8 * nv.length()) continue; }
        rs.push(Math.hypot(v.x - cx, v.z - cz)); }
      rs.sort((a, b) => a - b);
      /* (and of those, the disc from the middle out to its first gap: the bowl's ledges and its lip face up at that height too,
         farther out, and taken with the water they made the ring the bowl's whole width and the lip was not drawn, 27 Nov) */
      let rW = 0.8 * R;
      if (rs.length) { rW = rs[rs.length - 1]; for (let i = 1; i < rs.length; i++) if (rs[i] > 0.3 * R && rs[i] - rs[i - 1] > 0.025 * R) { rW = rs[i - 1]; break; } }
      return { cx, cz, yW, rW, R, H, y0, eps: 1.2 * band, n: P.count };
    }
    function bowlLook(m, o = {}) {
      let fit = null;
      m.updateWorldMatrix(true, true);
      m.traverse(q => {
        if (!q.isMesh) return;
        const F = bowlMeasure(q); if (!F) return; if (!fit) fit = Object.assign({ mesh: q }, F);
        for (const mt of [].concat(q.material)) {
          if (!mt) continue;
          if (mt.color) mt.color.setRGB(1, 1, 1);                // (the world's flat tint taken back: the shader lays it on the metal only)
          const uC = { value: new THREE.Vector4(F.cx, F.yW - F.eps, F.cz, F.rW) }, uEmpty = o.empty || BOWLLOOK.empty;
          mt.onBeforeCompile = (sh) => {
            sh.uniforms.uBowlC = uC; sh.uniforms.uBowlEmpty = uEmpty;
            sh.uniforms.uBowlTint = { value: BOWLLOOK.tint };
            sh.vertexShader = 'varying vec3 vBowlP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vBowlP = vec3(position);');
            sh.fragmentShader = 'varying vec3 vBowlP;\nuniform vec4 uBowlC;\nuniform float uBowlEmpty;\nuniform vec3 uBowlTint;\n' +
              sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { float br = length(vBowlP.xz - uBowlC.xz);
    float inW = (1.0 - smoothstep(uBowlC.w * 0.97, uBowlC.w * 1.03, br)) * step(uBowlC.y, vBowlP.y);
    if (uBowlEmpty > 0.5 && inW > 0.5) discard;
    diffuseColor.rgb = mix(diffuseColor.rgb * uBowlTint, diffuseColor.rgb, inW); }`);
          };
          mt.customProgramCacheKey = () => 'e5c1bowl';
          mt.needsUpdate = true;
        }
      });
      if (!fit) return null;
      /* THE BOWL EMPTY (o.dish): the model's water and petals are not drawn while `empty` stands (discarded, above), and the
         bowl's inside below them is made here, in the mesh's own units: a dish from the water's ring down to a third of the
         bowl's height, brass, and the poured water a disc rising in it (`bowlPour`) to the model's own water, which is drawn
         again the moment it is reached (its petals floating on it) */
      if (o.dish) {
        const q = fit.mesh, yB = fit.y0 + 0.34 * fit.H, pts = [];
        for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(0.001, fit.rW * 1.01 * Math.cos(a)), fit.yW - fit.eps * 0.5 - (fit.yW - yB) * Math.sin(a))); }
        pts.reverse();
        const dm = new THREE.MeshStandardMaterial({ color: 0x9a7440, metalness: 0.25, roughness: 0.55, side: THREE.DoubleSide }); mats.push(dm);
        const dish = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), dm); dish.position.set(fit.cx, 0, fit.cz); q.add(dish);
        const wm = new THREE.MeshBasicMaterial({ color: 0x8fa3ac, transparent: true, opacity: 0.6, depthWrite: false }); mats.push(wm);
        const wg = new THREE.CircleGeometry(1, 40); wg.rotateX(-Math.PI / 2);
        const disc = new THREE.Mesh(wg, wm); disc.visible = false; disc.renderOrder = 2; q.add(disc);
        fit.dish = { dish, disc, yB, pts };
      }
      /* the water's middle in m's parent's frame (for the candle's glint) */
      const c = new THREE.Vector3(fit.cx, fit.yW, fit.cz).applyMatrix4(fit.mesh.matrixWorld), e = new THREE.Vector3(fit.cx + fit.rW, fit.yW, fit.cz).applyMatrix4(fit.mesh.matrixWorld);
      fit.world = { c, r: c.distanceTo(e) };
      return fit;
    }
    /* the candle's glint on the water: a warm additive disc lying on it (the bowl's own measure, read as it lands) */
    {
      const sheen = new THREE.MeshBasicMaterial({ color: 0xffd49a, map: softDot(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(sheen);
      const sg = new THREE.PlaneGeometry(2, 2); sg.rotateX(-Math.PI / 2);
      const sh = new THREE.Mesh(sg, sheen); sh.visible = false; sh.renderOrder = 3; world.add(sh); fx.sheen = sh;
    }
    const BOWLFIT = { r: 0.12, y: CLOTH_Y + 0.07, x: 0, z: 0, got: false, look: null };
    function bowlFit() {
      const b = things.holyBowl; if (!b || BOWLFIT.got || !b.userData.model) return;
      const F = bowlLook(b.userData.model, { dish: true }); BOWLFIT.got = true; BOWLFIT.look = F;
      if (F) { BOWLFIT.y = F.world.c.y; BOWLFIT.r = F.world.r; BOWLFIT.x = F.world.c.x; BOWLFIT.z = F.world.c.z; }
    }
    function waterTick(wdt) {
      bowlFit();
      const want = play.found.has('w') || fx.pourT > 0 || phase !== 'room' ? 1 : 0;
      fx.waterK += (want * (fx.pourT > 0 ? Math.min(1, 1 - fx.pourT / 2.0) : 1) - fx.waterK) * Math.min(1, wdt * 3);
      if (fx.pourT > 0) fx.pourT = Math.max(0, fx.pourT - wdt);
      /* the pour: the water rising in the dish from its floor to the model's own water, which takes over when it is reached */
      const D = BOWLFIT.look && BOWLFIT.look.dish, full = fx.waterK > 0.985;
      BOWLLOOK.empty.value = full ? 0 : 1;
      if (D) { D.dish.visible = !full; D.disc.visible = !full && fx.waterK > 0.02;
        if (D.disc.visible) { const F = BOWLFIT.look, u = smo(c01(fx.waterK)), y = D.yB + (F.yW - F.eps * 0.5 - D.yB) * u;
          let r = F.rW; for (let i = 1; i < D.pts.length; i++) { const a = D.pts[i - 1], b = D.pts[i]; if (y >= a.y && y <= b.y) { r = a.x + (b.x - a.x) * (y - a.y) / Math.max(1e-6, b.y - a.y); break; } }
          D.disc.position.set(F.cx, y, F.cz); D.disc.scale.setScalar(Math.max(0.001, r * 0.995)); } }
      const b = things.holyBowl, onCloth = b && b.visible && b.parent && BOWLFIT.look, sh = fx.sheen;
      sh.visible = !!onCloth && fx.waterK > 0.01;
      if (!sh.visible) return;
      const lit = phase === 'room' && !play.found.has('l') ? 0.3 : 1;
      sh.position.set(BOWLFIT.x - 0.25 * BOWLFIT.r, BOWLFIT.y + 0.002, BOWLFIT.z + 0.2 * BOWLFIT.r); sh.scale.setScalar(0.28 * BOWLFIT.r);
      sh.material.opacity = 0.2 * fx.waterK * lit;
    }
    /* THE WATER IN THE JUG (27 Nov, PLAY): the jug at his knee is one clear shell with nothing in it (props/RECORD.md: "one
       shell, so no water inside"), and an empty jug is not one to pour from. So the play draws the water in it: a body of
       water the jug's own shape, read off its points as it lands (each band of its height, the median distance of its points
       from the axis of its foot, a little inside: the handle is a few points in a band and does not move a median), filled
       to 0.7 of its height and lowered by the pour to 0.3 (built again as the level moves: a few hundred points). Unlit, a
       pale clear blue under the glass (no lamp: v9.4) */
    const JUG = { got: false, prof: null, mesh: null, k: 0.7, built: -1, mat: null };
    { const jm = new THREE.MeshBasicMaterial({ color: 0x5c7c90, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide }); mats.push(jm); JUG.mat = jm; }
    function jugFit() {
      const j = things.jug; if (!j || JUG.got || !j.userData.model) return;
      JUG.got = true; j.updateWorldMatrix(true, true);
      const inv = new THREE.Matrix4().copy(j.matrixWorld).invert(), v = new THREE.Vector3(), P = [];
      j.userData.model.traverse(q => { if (!q.isMesh || !q.geometry.attributes.position) return; const A = q.geometry.attributes.position;
        for (let i = 0; i < A.count; i++) { v.fromBufferAttribute(A, i).applyMatrix4(q.matrixWorld).applyMatrix4(inv); P.push([v.x, v.y, v.z]); } });
      if (P.length < 50) return;
      let y0 = Infinity, y1 = -Infinity; for (const p of P) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      const H = y1 - y0; if (!(H > 0.02)) return;
      let cx = 0, cz = 0, n = 0; for (const p of P) if (p[1] < y0 + 0.15 * H) { cx += p[0]; cz += p[2]; n++; } if (!n) return; cx /= n; cz /= n;
      const NB = 20, bands = Array.from({ length: NB }, () => []);
      for (const p of P) bands[Math.min(NB - 1, Math.floor((p[1] - y0) / H * NB))].push(Math.hypot(p[0] - cx, p[2] - cz));
      const prof = bands.map((b, i) => { b.sort((a, c) => a - c); return { y: y0 + (i + 0.5) / NB * H, r: b.length ? 0.88 * b[Math.floor(b.length / 2)] : 0 }; });
      JUG.prof = { prof, y0, H, cx, cz, wall: 0.004 };
      const mesh = new THREE.Mesh(new THREE.BufferGeometry(), JUG.mat); mesh.renderOrder = 1; mesh.frustumCulled = false; j.add(mesh); JUG.mesh = mesh;
    }
    function jugBuild(k) {
      const J = JUG.prof; if (!J || !JUG.mesh) return;
      const top = J.y0 + k * J.H, pts = [new THREE.Vector2(0, J.y0 + J.wall)];
      let rTop = 0;
      for (const b of J.prof) { if (b.y >= top) break; const r = Math.max(0, b.r - J.wall); pts.push(new THREE.Vector2(r, Math.max(b.y, J.y0 + J.wall))); rTop = r; }
      const lo = J.prof.filter(b => b.y < top).pop(), hi = J.prof.find(b => b.y >= top);
      if (lo && hi) rTop = Math.max(0, lo.r + (hi.r - lo.r) * (top - lo.y) / (hi.y - lo.y) - J.wall);
      pts.push(new THREE.Vector2(rTop, top), new THREE.Vector2(0, top));
      const g = new THREE.LatheGeometry(pts, 28); g.translate(J.cx, 0, J.cz);
      JUG.mesh.geometry.dispose(); JUG.mesh.geometry = g; JUG.built = k;
    }
    function jugTick() {
      jugFit(); if (!JUG.mesh) return;
      const poured = play.found.has('w') || fx.pourT > 0 || phase !== 'room';
      /* (R60, 1 Dec 2026: "after pouring the water, shouldnt the water jar be empty?" It is: all of it goes into the bowl as
         it is poured, and the jug stands empty from then on, in every phase after and on every Continue) */
      const want = poured ? (fx.pourT > 0 ? 0.7 * (fx.pourT / 2.0) : 0) : 0.7;
      if (want > 0.01 && Math.abs(want - JUG.built) > 0.015) jugBuild(want);
      JUG.mesh.visible = !!(things.jug && things.jug.visible) && want > 0.01;
    }
    /* her phone, on the sofa's cushion beside her (her hands are in her lap) */
    const herPhone = place('herPhone', 'w51phone', SPOT.herPhone.x, HER.sofa.seat - 0.005, SPOT.herPhone.z, 2.6);
    /* ITS SCREEN LIGHTING UP (R59, 1 Dec 2026: "the phone is too big on the sofa, and also when it buzzes and lights up, it
       does not align with the phone model properly"). The model was twice a phone (its long side, on x, 0.30 m: the props
       table sized its width on z to 0.15): now 0.150 x 0.075 x 0.013 (assets/w51phone.glb's root scale halved), and its
       light is ITS SCREEN: a rounded rectangle 0.136 x 0.064 lying on the glass, its long side along the phone's (the old
       plane lay across it, 2 cm over it), turned with it, and a faint spill of the same light on the cushion round it */
    const PHONESCREEN = { l: 0.136, w: 0.064, top: 0.0127 + 0.0015 };
    { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const x = cv.getContext('2d');
      const rr = (x0, y0, w, h, r) => { x.beginPath(); x.moveTo(x0 + r, y0); x.arcTo(x0 + w, y0, x0 + w, y0 + h, r); x.arcTo(x0 + w, y0 + h, x0, y0 + h, r); x.arcTo(x0, y0 + h, x0, y0, r); x.arcTo(x0, y0, x0 + w, y0, r); x.closePath(); };
      const gr = x.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, '#9fc7ff'); gr.addColorStop(0.5, '#e8f2ff'); gr.addColorStop(1, '#a9cfff');
      x.fillStyle = gr; rr(2, 2, 252, 124, 18); x.fill();
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(tx);
      const gm = new THREE.MeshBasicMaterial({ map: tx, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(gm);
      const gg = new THREE.PlaneGeometry(PHONESCREEN.l, PHONESCREEN.w); gg.rotateX(-Math.PI / 2);       // (its long side on x, as the phone's)
      const g = new THREE.Mesh(gg, gm); g.position.set(SPOT.herPhone.x, HER.sofa.seat - 0.005 + PHONESCREEN.top, SPOT.herPhone.z); g.rotation.y = 2.6; g.renderOrder = 3; world.add(g); fx.phoneGlow = g;
      /* (the spill: the same light, soft, on the cushion about it) */
      const sm = new THREE.MeshBasicMaterial({ map: softDot(), color: 0x9cc4ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(sm);
      const sg = new THREE.PlaneGeometry(0.34, 0.22); sg.rotateX(-Math.PI / 2);
      const sp = new THREE.Mesh(sg, sm); sp.position.set(0, -PHONESCREEN.top + 0.004, 0); sp.renderOrder = 2; g.add(sp); fx.phoneSpill = sp; }
    /* WHAT RESTS ON HER SOFA, SET ON ITS CUSHION (27 Nov: clipscan of the cord, FILMS-1's, found her bag through the sofa,
       about 950 crossings, and her phone sunk into the cushion, 71 to 452: both stood at a height written by hand, 0.50 and
       0.505, under the cushion's real top). Once the sofa and the thing have landed, the cushion is read under the thing's
       own footprint (rays straight down onto the sofa's mesh at its corners and middle), and the thing stood on the highest
       of them, a few millimetres up */
    const SOFAREST = { done: new Set() };
    /* WHAT STANDS ON HIS ALTAR, SET ON ITS TOP (R15, 30 Nov: FILMS-1's clipscan of home found the cabinet through the Buddha
       image, 894 crossings, and through the framed photograph, 307: each stood at the top written by hand, 1.0 m). Once the
       cabinet and a thing have landed, the cabinet's own mesh is read under the thing's footprint (a ray down at its middle and
       four corners; the highest hit) and the thing is set on it, 3 mm over. Read again whenever the cabinet's model is another
       (a new cabinet under the key: THINGS-3's, R13) */
    const ALTARREST = { model: null, done: new Set(), rep: {} };
    function altarRest() {
      const cab = things.altarcab, m = cab && cab.userData.model; if (!m) return;
      if (ALTARREST.model !== m) { ALTARREST.model = m; ALTARREST.done.clear(); }
      const names = ['buddha', 'photo', 'altarCandle', 'jasmine', 'bottle']; if (ALTARREST.done.size >= names.length) return;
      for (const name of names) {
        const g = things[name]; if (ALTARREST.done.has(name) || !g || !g.userData.model) continue;
        ALTARREST.done.add(name);
        g.updateWorldMatrix(true, true); cab.updateWorldMatrix(true, true);
        const wasVis = g.visible; g.visible = true; _srB.setFromObject(g.userData.model); g.visible = wasVis; if (_srB.isEmpty()) continue;
        const foot = _srB.min.y; let top = -Infinity;
        for (const [u, v] of [[0.5, 0.5], [0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]) {
          _srO.set(_srB.min.x + u * (_srB.max.x - _srB.min.x), 2.2, _srB.min.z + v * (_srB.max.z - _srB.min.z));
          _srR.set(_srO, _srD); _srR.far = 2.0;
          const hit = _srR.intersectObject(m, true)[0]; if (hit && hit.point.y > top) top = hit.point.y; }
        if (!(top > 0.3)) continue;
        const dy = top + 0.003 - foot; g.position.y += dy; g.updateMatrixWorld(true);
        ALTARREST.rep[name] = { foot: +foot.toFixed(3), top: +top.toFixed(3), moved: +dy.toFixed(3) };
      }
    }
    const _srR = new THREE.Raycaster(), _srO = new THREE.Vector3(), _srD = new THREE.Vector3(0, -1, 0), _srB = new THREE.Box3();
    function sofaRest() {
      const sofa = things.gsofa; if (!sofa || !sofa.userData.model || SOFAREST.done.size >= 2) return;
      for (const name of ['herPhone', 'bag']) {
        const g = things[name]; if (SOFAREST.done.has(name) || !g || !g.userData.model) continue;
        SOFAREST.done.add(name);
        g.updateWorldMatrix(true, true); sofa.updateWorldMatrix(true, true);
        _srB.setFromObject(g.userData.model); if (_srB.isEmpty()) continue;
        const foot = _srB.min.y; let top = -Infinity;
        for (const [u, v] of [[0.5, 0.5], [0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]]) {
          _srO.set(_srB.min.x + u * (_srB.max.x - _srB.min.x), 1.5, _srB.min.z + v * (_srB.max.z - _srB.min.z));
          _srR.set(_srO, _srD); _srR.far = 1.4;
          /* (the seat's cushions only: a corner over the back cushions, 0.75 m up, is not where it rests) */
          for (const hit of _srR.intersectObject(sofa.userData.model, true)) if (hit.point.y < HER.sofa.seat + 0.06) { if (hit.point.y > top) top = hit.point.y; break; } }
        if (!(top > 0.2)) continue;
        const dy = top + 0.004 - foot; g.position.y += dy;
        if (name === 'herPhone' && fx.phoneGlow) fx.phoneGlow.position.y += dy;
        (SOFAREST.rep = SOFAREST.rep || {})[name] = { foot: +foot.toFixed(3), top: +top.toFixed(3), moved: +dy.toFixed(3) };
      }
    }
    /* LEGS AGAINST WHAT THEY SIT ON, MEASURED (Chad's R16, 27 Nov: "Look at how the female legs in sinking into the sofa").
       Every point of a seated body's skin carried mostly by a thigh or a shin (UpLeg, Leg) is held against the top of the seat
       under it, read by a ray straight down onto the seat's own mesh (cached on a 1 cm grid): how far under that top it lies.
       A probe reads it (stage.dbg.legScan('grace', 'gsofa')): per leg, the deepest, where, and how many points are deeper than
       1 cm, at the front roll (the last 8 cm of the seat before its front face) and over the rest */
    function legScan(who, thing) {
      const P = cast[who], T = things[thing]; if (!P || !P.ready || !T || !T.userData.model) return null;
      P.group.updateWorldMatrix(true, true); T.updateWorldMatrix(true, true);
      const rc = new THREE.Raycaster(), o = new THREE.Vector3(), dn = new THREE.Vector3(0, -1, 0), v = new THREE.Vector3(), memo = new Map();
      const top = (x, z) => { const k = Math.round(x * 100) + ',' + Math.round(z * 100); if (memo.has(k)) return memo.get(k);
        o.set(Math.round(x * 100) / 100, 2.5, Math.round(z * 100) / 100); rc.set(o, dn); const h = rc.intersectObject(T.userData.model, true)[0];
        const y = h ? h.point.y : null; memo.set(k, y); return y; };
      let front = -Infinity; { const bb = new THREE.Box3().setFromObject(T.userData.model); front = bb.max.z; }
      const out = { front: +front.toFixed(3) };
      for (const lv of P.lv) { if (!lv) continue;
        for (const q of [].concat(lv)) { if (!q || !q.isSkinnedMesh || !q.visible) continue;
          const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw) continue;
          const role = q.skeleton.bones.map(b => { const m = /(Left|Right)(UpLeg|Leg)$/.exec(b.name); return m ? m[1] : ''; });
          for (let i = 0; i < pos.count; i++) {
            let side = '', w = 0; for (let c = 0; c < 4; c++) { const r = role[si.getComponent(i, c)]; if (r && sw.getComponent(i, c) > w) { w = sw.getComponent(i, c); side = r; } }
            if (!side || w < 0.5) continue;
            q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld);
            const y0 = top(v.x, v.z); if (y0 == null || y0 < 0.3) continue;
            const d = y0 - v.y; if (d <= 0) continue;
            const K = (out[side] = out[side] || { n: 0, deep: 0, at: null, over1: 0, roll1: 0, rollDeep: 0 }); K.n++;
            if (d > K.deep) { K.deep = +d.toFixed(3); K.at = [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)]; }
            if (d > 0.01) { K.over1++; if (v.z > front - 0.08) { K.roll1++; K.rollDeep = Math.max(K.rollDeep, +d.toFixed(3)); } } } } }
      return out;
    }
    /* (R16's second round, 30 Nov: HOW SHE SITS, MEASURED. Each leg's hip joint, knee, ankle and toe; the thigh's slope (up
       toward the knee +) and the shin's lean (ankle ahead of the knee +), in degrees; how far apart her knees and ankles are;
       her trunk's lean (forward +); her hands; and her seat against the cushion both ways: `sink` the deepest of her hips' and
       thighs' skin under its top (a clip past 1 cm), `gap` the nearest of it over the top under each hip joint (a float past
       1 cm), each read by a ray down onto the sofa's own mesh) */
    function seatScan(who, thing) {
      const P = cast[who], T = things[thing]; if (!P || !P.ready || !T || !T.userData.model) return null;
      P.group.updateWorldMatrix(true, true); T.updateWorldMatrix(true, true);
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$', 'i'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const W = (b) => b ? b.getWorldPosition(new THREE.Vector3()) : null, r3 = (v) => v ? [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)] : null, dg = (a) => +(a * 180 / Math.PI).toFixed(1);
      const rc = new THREE.Raycaster(), o = new THREE.Vector3(), dn = new THREE.Vector3(0, -1, 0), v = new THREE.Vector3(), memo = new Map();
      const top = (x, z) => { const k = Math.round(x * 100) + ',' + Math.round(z * 100); if (memo.has(k)) return memo.get(k);
        o.set(Math.round(x * 100) / 100, 2.5, Math.round(z * 100) / 100); rc.set(o, dn); const h = rc.intersectObject(T.userData.model, true)[0];
        const y = h ? h.point.y : null; memo.set(k, y); return y; };
      const f = new THREE.Vector3(0, 0, 1).applyQuaternion(P.group.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize();
      const fwd = (a, b) => (b.x - a.x) * f.x + (b.z - a.z) * f.z;
      const bb = new THREE.Box3().setFromObject(T.userData.model), out = { front: +bb.max.z.toFixed(3), legs: {}, hands: {} };
      const J = {};
      for (const S0 of ['Left', 'Right']) { const hp = W(bone(S0 + 'UpLeg')), kn = W(bone(S0 + 'Leg')), an = W(bone(S0 + 'Foot')), to = W(bone(S0 + 'ToeBase'));
        if (!hp || !kn || !an) continue; J[S0] = { hp, kn, an };
        out.legs[S0] = { hip: r3(hp), knee: r3(kn), ankle: r3(an), toe: r3(to), thigh: dg(Math.atan2(kn.y - hp.y, Math.max(1e-6, fwd(hp, kn)))), shin: dg(Math.atan2(fwd(kn, an), kn.y - an.y)),
          kneeAheadOfFront: +(kn.z - bb.max.z).toFixed(3), seatTop: top(hp.x, hp.z), thighLen: +hp.distanceTo(kn).toFixed(3), shinLen: +kn.distanceTo(an).toFixed(3) };
        const hd = W(bone(S0 + 'Hand')); if (hd) out.hands[S0] = { wrist: r3(hd), thigh: null }; }
      if (J.Left && J.Right) { out.kneeGap = +J.Left.kn.distanceTo(J.Right.kn).toFixed(3); out.ankleGap = +J.Left.an.distanceTo(J.Right.an).toFixed(3); out.hipGap = +J.Left.hp.distanceTo(J.Right.hp).toFixed(3); }
      { const h = W(bone('Hips')), n = W(bone('Neck')); if (h && n) out.trunk = dg(Math.atan2(fwd(h, n), n.y - h.y)); }
      /* the seat both ways: every point of her hips and thighs over the sofa's top */
      const gap = {}; let sink = 0, near = Infinity;
      for (const lv of P.lv) { if (!lv) continue;
        for (const q of [].concat(lv)) { if (!q || !q.isSkinnedMesh || !q.visible) continue;
          const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw) continue;
          const role = q.skeleton.bones.map(b => /(^|:)Hips$/i.test(b.name) ? 'H' : (/(Left|Right)UpLeg$/.exec(b.name) || [])[1] || '');
          for (let i = 0; i < pos.count; i++) { let w = 0, side = ''; for (let c = 0; c < 4; c++) { const r = role[si.getComponent(i, c)]; if (r) { w += sw.getComponent(i, c); if (r !== 'H') side = r; } }
            if (w < 0.5) continue; q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld);
            const y0 = top(v.x, v.z); if (y0 == null || y0 < 0.25) continue;
            const d = v.y - y0; if (-d > sink) sink = -d; if (d < near) near = d;
            for (const S0 in J) { const hp = J[S0].hp; if (Math.hypot(v.x - hp.x, v.z - hp.z) < 0.07) gap[S0] = Math.min(gap[S0] != null ? gap[S0] : Infinity, d); }
            for (const S0 in out.hands) { const w = out.hands[S0].wrist, e = Math.hypot(v.x - w[0], v.y - w[1], v.z - w[2]); if (out.hands[S0].thigh == null || e < out.hands[S0].thigh) out.hands[S0].thigh = +e.toFixed(3); } } } }
      out.sink = +sink.toFixed(3); out.nearest = isFinite(near) ? +near.toFixed(3) : null;
      out.gapUnderHip = {}; for (const S0 in gap) out.gapUnderHip[S0] = +gap[S0].toFixed(3);
      return out;
    }
    /* (the height of a seated body's lap under a point of its own frame: every point of its skin not on an arm, laid as it sits
       (its upright turn, its legs), the highest in each 1.2 cm cell and its neighbours: what crossHands lays a palm on) */
    /* (R20, 30 Nov: `o.legs`, the lap a FLAT hand lies on is the THIGHS: only the points the thigh and shin bones carry, half
       or more, with no height cap. The cap below cut the top off Marcus's thighs: his knees stand 4 cm over his hips, his
       thigh's top 13.7 cm over his hip joints, and at the moment his hands were laid (the take's window's first moment) the
       top under his left palm read 0.385 m where the thigh stood at 0.537: his left hand was sent 15 cm into his leg, its
       wrist bent 41 degrees (the lab, hands12 and hands13, the state logged at the lay)) */
    function lapTop(P, o = {}) {
      armsBack(P); P.group.updateWorldMatrix(true, true);
      if (P.upr) { uprightLay(P); P.group.updateMatrixWorld(true); }
      if (P.restLegs) { seatLegsLay(P); P.group.updateMatrixWorld(true); }
      const C = 0.012, M = new Map(), v = new THREE.Vector3(), key = (x, z) => Math.round(x / C) * 4096 + Math.round(z / C);
      /* (the LAP's heights only: nothing more than 13 cm over the hip joints, or a column over the thighs read her chest, and
         Marcus's shirt over his belt read as his lap: photographed 30 Nov, his clasped hands stood before his belly) */
      const hb = P.bone.Hips || P.bone['mixamorig:Hips'], capY = o.legs ? Infinity : hb ? P.group.worldToLocal(hb.getWorldPosition(new THREE.Vector3())).y + 0.13 : Infinity;
      for (const q of P.lv[1] || []) { if (!q || !q.isSkinnedMesh) continue; const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw) continue;
        const arm = q.skeleton.bones.map(b => /(Shoulder|Arm|Hand)/.test(b.name)), leg = o.legs ? q.skeleton.bones.map(b => /(UpLeg|Leg)$/.test(b.name)) : null;
        const ok = leg ? new Uint8Array(pos.count) : null, W = leg ? new Float32Array(pos.count * 3) : null;
        for (let i = 0; i < pos.count; i++) { let a = 0, l = 0; for (let c = 0; c < 4; c++) { const j = si.getComponent(i, c); if (arm[j]) a += sw.getComponent(i, c); if (leg && leg[j]) l += sw.getComponent(i, c); } if (a > 0.3 || (leg && l < 0.5)) continue;
          q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v); if (v.y > capY) continue;
          if (ok) { ok[i] = 1; W[3 * i] = v.x; W[3 * i + 1] = v.y; W[3 * i + 2] = v.z; }
          const k = key(v.x, v.z); if (!(M.get(k) >= v.y)) M.set(k, v.y); }
        /* (R20, 30 Nov: the thighs' lap is read off their SURFACE, every triangle laid into the cells it covers, not off their
           points alone: Marcus's trousers are coarse, and in the first half of his rest's window the cell under his left palm
           and all eight round it held no point of his thigh's top, so the lap read 0.385 m there where the thigh stood at
           0.537, and his hand was sent into it (the lab, hands14: laid at the take's moments 0.05 and 0.25 it sank 8 cm, from
           0.5 on it lay on it)) */
        const ix = q.geometry.index; if (ok && ix) { const t = ix.array;
          for (let j = 0; j < t.length; j += 3) { const a = t[j], b = t[j + 1], c = t[j + 2]; if (!ok[a] || !ok[b] || !ok[c]) continue;
            const ax = W[3 * a], az = W[3 * a + 2], bx = W[3 * b], bz = W[3 * b + 2], cx = W[3 * c], cz = W[3 * c + 2];
            const den = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(den) < 1e-12) continue;
            const i0 = Math.round(Math.min(ax, bx, cx) / C), i1 = Math.round(Math.max(ax, bx, cx) / C), k0 = Math.round(Math.min(az, bz, cz) / C), k1 = Math.round(Math.max(az, bz, cz) / C);
            for (let ii = i0; ii <= i1; ii++) for (let kk = k0; kk <= k1; kk++) { const px = ii * C, pz = kk * C;
              const l0 = ((bz - cz) * (px - cx) + (cx - bx) * (pz - cz)) / den, l1 = ((cz - az) * (px - cx) + (ax - cx) * (pz - cz)) / den, l2 = 1 - l0 - l1;
              if (l0 < -0.01 || l1 < -0.01 || l2 < -0.01) continue;
              const y = l0 * W[3 * a + 1] + l1 * W[3 * b + 1] + l2 * W[3 * c + 1], k = ii * 4096 + kk; if (!(M.get(k) >= y)) M.set(k, y); } } } }
      return (x, z) => { let m = -Infinity; const cx = Math.round(x / C), cz = Math.round(z / C);
        for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const y = M.get((cx + dx) * 4096 + cz + dz); if (y > m) m = y; } return m; };
    }
    /* (each arm as jointscan reads it (tools/probes/jointscan.mjs: the same measures), for the lab to try a hand's lay against:
       the forearm's roll against the upper arm and the hand's against the forearm, each its turn about its own line now
       against at bind (a rig with no twist bones carries the whole of a forearm's turn at one of them: over 70 at the elbow
       or 50 at the wrist is skin wrung); the way the palm faces (up +) and the wrist's bend and sideways bend) */
    function armRead(who) {
      const P = cast[who]; if (!P || !P.ready) return null;
      const sk = (P.lv[1] || []).find(q => q && q.skeleton) ? (P.lv[1] || []).find(q => q && q.skeleton).skeleton : null; if (!sk) return null;
      const D = 180 / Math.PI, bone = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null, W = (b) => b.getWorldPosition(new THREE.Vector3());
      const bindQ = (b) => { const i = sk.bones.indexOf(b); if (i < 0) return null; const q = new THREE.Quaternion(); new THREE.Matrix4().copy(sk.boneInverses[i]).invert().decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; };
      const worldQ = (b) => { const q = new THREE.Quaternion(); b.matrixWorld.decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; };
      const rollOf = (pa, ch, axis) => { const pb = bindQ(pa), cb = bindQ(ch); if (!pb || !cb) return null; const qb = pb.clone().invert().multiply(cb), qn = worldQ(pa).invert().multiply(worldQ(ch)), d = qb.clone().invert().multiply(qn), a = axis.clone().normalize();
        let t = 2 * Math.atan2(d.x * a.x + d.y * a.y + d.z * a.z, d.w) * D; if (t > 180) t -= 360; if (t < -180) t += 360; return +t.toFixed(1); };
      P.group.updateWorldMatrix(true, true); const out = {};
      for (const [S0, side] of [['Left', 1], ['Right', -1]]) { const ar = bone(S0 + 'Arm'), fa = bone(S0 + 'ForeArm'), hd = bone(S0 + 'Hand'), m1 = bone(S0 + 'HandMiddle1'), i1 = bone(S0 + 'HandIndex1'), k1 = bone(S0 + 'HandPinky1'); if (!ar || !fa || !hd || !m1) continue;
        const wr = W(hd), el = W(fa), e = wr.clone().sub(el).normalize(), f = W(m1).sub(wr).normalize(), ac = W(i1).sub(W(k1)); ac.addScaledVector(f, -ac.dot(f)).normalize();
        const n = new THREE.Vector3().crossVectors(f, ac).multiplyScalar(side).normalize(), ne = n.clone().addScaledVector(e, -n.dot(e)).normalize(), re = ac.clone().addScaledVector(e, -ac.dot(e)).normalize();
        const sh = W(ar), u = el.clone().sub(sh).normalize(), phi = Math.acos(Math.max(-1, Math.min(1, u.dot(e)))) * D;
        let turn = null; if (phi > 25) { const h = new THREE.Vector3().crossVectors(u, e).normalize(), med = h.clone().multiplyScalar(side), dn = u.clone().addScaledVector(e, -u.dot(e)).normalize();
          turn = +(Math.atan2(ne.dot(dn), ne.dot(med)) * D).toFixed(1); }
        /* (R20, the coordinator, 30 Nov: with the forearm's twist bones (twistSplit) the hand is read against the LAST of them,
           and each piece of the forearm against the one before: read against the forearm bone, the hand carried six sevenths
           of the turn the twist spreads) */
        const TW = P.twist && P.twist[S0] && sk.bones.indexOf(P.twist[S0].bones[0]) >= 0 ? P.twist[S0].bones : null;
        const pieces = TW ? [fa].concat(TW).slice(1).map((b, k) => rollOf(k ? TW[k - 1] : fa, b, hd.position.clone())) : null;
        out[S0[0]] = { forearmTurn: turn, elbowRoll: rollOf(ar, fa, hd.position.clone()), wristRoll: rollOf(TW ? TW[TW.length - 1] : fa, hd, m1.position.clone()), pieces, palmUp: +n.y.toFixed(2),
          wristFlex: +(Math.atan2(f.dot(ne), f.dot(e)) * D).toFixed(1), wristDev: +(Math.atan2(f.dot(re), f.dot(e)) * D).toFixed(1) }; }
      return out;
    }
    /* (R20's pass, by numbers: each hand's fingers' joints (the angle each bone turns from the one before it, the knuckle
       from the wrist-to-knuckle line), the angle between neighbouring fingers' first bones in the palm's plane, the thumb's
       tip over or under the palm's plane (+ toward what the palm lies on: tucked), the palm's facing from straight down, and
       armRead's and handSink's measures) */
    function handRead(who) {
      const P = cast[who]; if (!P || !P.ready) return null;
      P.group.updateWorldMatrix(true, true);
      const D = 180 / Math.PI, bone = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null, W = (b) => b.getWorldPosition(new THREE.Vector3());
      const ang = (a, b) => +(Math.acos(Math.max(-1, Math.min(1, a.dot(b)))) * D).toFixed(1);
      /* (R20, the coordinator, 30 Nov: handSink lays the body without its arms and puts the take's fingers back, so it runs
         FIRST, the hands are laid again (thumbTick), and only then are the arms and the fingers read) */
      const sink = handSink(who); thumbTick(); P.group.updateWorldMatrix(true, true); const arm = armRead(who), out = {};
      for (const sd of ['Left', 'Right']) { const hd = bone(sd + 'Hand'), n = palmOf(P, sd); if (!hd || !n) continue;
        const wr = W(hd), R = { fingers: {}, gaps: [], palmFromDown: ang(n, new THREE.Vector3(0, -1, 0)) }, first = {};
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) { const ch = []; for (let k = 1; k <= 4; k++) { const b = bone(sd + 'Hand' + f + k); if (b) ch.push(b); } if (!ch.length) continue;
          const pts = [wr].concat(ch.map(W)); const last = ch[ch.length - 1].children.find(q => q.isBone); if (last && ch.length < 4) pts.push(W(last));
          const seg = []; for (let i = 1; i < pts.length; i++) seg.push(pts[i].clone().sub(pts[i - 1]).normalize());
          const bends = []; for (let i = 1; i < seg.length; i++) bends.push(ang(seg[i - 1], seg[i]));
          R.fingers[f] = bends; if (seg[1]) first[f] = seg[1].clone().addScaledVector(n, -seg[1].dot(n)).normalize(); }
        const fo = ['Index', 'Middle', 'Ring', 'Pinky'].filter(f => first[f]); for (let i = 1; i < fo.length; i++) R.gaps.push(ang(first[fo[i - 1]], first[fo[i]]));
        const t3 = bone(sd + 'HandThumb3'), tt = t3 ? (t3.children.find(q => q.isBone) || t3) : null;
        if (tt) { const v = W(tt).sub(wr); R.thumbUnderPalm = +(v.dot(n) * 100).toFixed(1); }
        /* (R20, 30 Nov: and how far the thumb stands out from the index finger in the palm's plane, its first bone's line against
           the index finger's first bone's: the bind's spread laid flat pointed it across at the other hand, 60 to 90 degrees) */
        const t1 = bone(sd + 'HandThumb1'), t2 = bone(sd + 'HandThumb2');
        if (t1 && t2 && first.Index) { const tv = W(t2).sub(W(t1)); tv.addScaledVector(n, -tv.dot(n)); if (tv.lengthSq() > 1e-10) R.thumbOut = ang(tv.normalize(), first.Index); }
        out[sd[0]] = R; }
      return { hands: out, arm, sink };
    }
    /* (each hand's fingers against the body under them: every point of the finger skin (weighted to a finger bone) set
       against the lap's height under it (lapTop: the body without its arms); `sink` the deepest under that surface, `n` how
       many points more than 3 mm under it: a fingertip sunk into a thigh) */
    function handSink(who) {
      const P = cast[who]; if (!P || !P.ready) return null;
      const top = lapTop(P, { legs: !!P.handsFlat }), v = new THREE.Vector3(), out = {};      // (R20: the lap a flat hand was laid on)
      if (P.restHands) restHandsLay(P);
      if (P.lift5) { liftLay5(P); P.group.updateMatrixWorld(true); }                          // (R104: her hands as her elbows lift them; lapTop took the layers off)
      P.group.updateMatrixWorld(true);
      for (const q of P.lv[1] || []) { if (!q || !q.isSkinnedMesh) continue; const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw) continue;
        const fb = q.skeleton.bones.map(b => (/(Left|Right)Hand((Index|Middle|Ring|Pinky|Thumb)\d)?$/.exec(b.name) || [])[1] || '');
        for (let i = 0; i < pos.count; i++) { let w = 0, sd = ''; for (let c = 0; c < 4; c++) { const r = fb[si.getComponent(i, c)]; if (r) { w += sw.getComponent(i, c); sd = r; } } if (w < 0.5) continue;
          q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          const t = top(v.x, v.z); if (!(t > -1)) continue; const d = t - v.y; const K = (out[sd] = out[sd] || { pts: 0, n: 0, sink: 0, clear: Infinity }); K.pts++;
          if (d > 0.003) K.n++; if (d > K.sink && d < 0.08) K.sink = +d.toFixed(3); if (-d < K.clear && d < 0.08) K.clear = +(-d).toFixed(3); } }
      return out;
    }
    /* R106 (Chad, 2 Dec 2026: "Cant you see the hands clipping into each other? One hand should be above the other"): where
       her two hands cross in her lap, the LOWER hand's top (the highest of its skin in each 1.2 cm cell, every triangle laid
       into the cells it covers, as lapTop reads a lap) against every point of the UPPER hand over it: `deep` the most a point
       of the upper hand stands under the lower's top (a clip), `n` how many more than 3 mm under, `over` how many of its
       points lie over the lower hand at all, `gap` the least clearance there (under 0: a clip). handSink measures each hand
       against her thighs and never saw this (build 24) */
    function handOver(who, up = 'Right') {
      const P = cast[who]; if (!P || !P.ready) return null;
      const lo = up === 'Right' ? 'Left' : 'Right', C = 0.012, M = new Map(), v = new THREE.Vector3();
      if (P.lift5) { armsBack(P); P.group.updateWorldMatrix(true, true); if (P.upr) uprightLay(P); if (P.restLegs) seatLegsLay(P); liftLay5(P); }   // (as play lays her)
      P.group.updateMatrixWorld(true);
      const key = (i, k) => i * 4096 + k, out = { up, n: 0, over: 0, deep: 0, gap: null, pts: 0 };
      for (const q of P.lv[1] || []) { if (!q || !q.isSkinnedMesh) continue; const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight, ix = q.geometry.index; if (!pos || !si || !sw) continue;
        const side = q.skeleton.bones.map(b => (/(Left|Right)Hand/.exec(b.name) || [])[1] || '');
        const W = new Float32Array(pos.count * 3), S = new Uint8Array(pos.count);
        for (let i = 0; i < pos.count; i++) { let wl = 0, wu = 0; for (let c = 0; c < 4; c++) { const sd = side[si.getComponent(i, c)]; if (sd === lo) wl += sw.getComponent(i, c); else if (sd === up) wu += sw.getComponent(i, c); }
          if (wl < 0.5 && wu < 0.5) continue; q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          W[3 * i] = v.x; W[3 * i + 1] = v.y; W[3 * i + 2] = v.z; S[i] = wl >= 0.5 ? 1 : 2;
          if (S[i] === 1) { const k = key(Math.round(v.x / C), Math.round(v.z / C)); if (!(M.get(k) >= v.y)) M.set(k, v.y); } }
        if (ix) { const t = ix.array;
          for (let j = 0; j < t.length; j += 3) { const a = t[j], b = t[j + 1], c = t[j + 2]; if (S[a] !== 1 || S[b] !== 1 || S[c] !== 1) continue;
            const ax = W[3 * a], az = W[3 * a + 2], bx = W[3 * b], bz = W[3 * b + 2], cx = W[3 * c], cz = W[3 * c + 2];
            const den = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(den) < 1e-12) continue;
            const i0 = Math.round(Math.min(ax, bx, cx) / C), i1 = Math.round(Math.max(ax, bx, cx) / C), k0 = Math.round(Math.min(az, bz, cz) / C), k1 = Math.round(Math.max(az, bz, cz) / C);
            for (let ii = i0; ii <= i1; ii++) for (let kk = k0; kk <= k1; kk++) { const px = ii * C, pz = kk * C;
              const l0 = ((bz - cz) * (px - cx) + (cx - bx) * (pz - cz)) / den, l1 = ((cz - az) * (px - cx) + (ax - cx) * (pz - cz)) / den, l2 = 1 - l0 - l1;
              if (l0 < -0.01 || l1 < -0.01 || l2 < -0.01) continue;
              const y = l0 * W[3 * a + 1] + l1 * W[3 * b + 1] + l2 * W[3 * c + 1], kq = key(ii, kk); if (!(M.get(kq) >= y)) M.set(kq, y); } } }
        for (let i = 0; i < pos.count; i++) { if (S[i] !== 2) continue; out.pts++;
          const top = M.get(key(Math.round(W[3 * i] / C), Math.round(W[3 * i + 2] / C))); if (top === undefined) continue; out.over++;
          const d = top - W[3 * i + 1]; if (d > out.deep) out.deep = d; if (out.gap === null || -d < out.gap) out.gap = -d; if (d > 0.003) out.n++; } }
      out.deep = +out.deep.toFixed(3); if (out.gap !== null) out.gap = +out.gap.toFixed(3);
      return out;
    }
    /* (and the knobs of her seat, turned live for the lab: `dy` her height (+ lower), each ankle's place in her own frame
       (`ankZ` ahead of her place, `ankX` aside), each knee's pole, her trunk (`upright`, uprightLay's own terms) and her
       hands (`hands`, restHands' own terms, or false) */
    function graceTune(o = {}) {
      const P = cast.grace; if (!P || !P.ready) return null;
      const tk = o.take || 'gsofa';
      if (o.noStand) room5.ups = UPS.length;                     // (the lab's pictures: no stand-up while they are taken)
      if (o.dy) P.offY[tk] = (P.offY[tk] || 0) + o.dy;
      const LG = P.restLegs; if (LG) for (const S0 in LG.R) { const r = LG.R[S0], sg = S0 === 'Left' ? 1 : -1;
        if (o.ankZ != null) { const d = o.ankZ - r.ank.z; r.ank.z += d; r.pole.z += d; }
        if (o.ankX != null) r.ank.x = typeof o.ankX === 'object' ? o.ankX[S0] : sg * o.ankX;
        if (o.poleX != null) r.pole.x = typeof o.poleX === 'object' ? o.poleX[S0] : sg * o.poleX;
        if (o.poleY != null) r.pole.y = o.poleY;
        if (o.poleZ != null) r.pole.z = r.ank.z + o.poleZ; }
      if (o.upright && P.upr) P.upr.take[tk] = Object.assign({}, o.upright);
      if (o.hands === false) { P.restHands = null; armsBack(P); }
      else if (o.hands) restHands(P, o.hands);
      if (o.cross) { const top = lapTop(P); const r = crossHands(P, o.cross, top); if (P.restHands) P.restHands.only = /^gsofa$/;
        if (o.tilt && P.restHands) for (const sd in o.tilt) { const R = P.restHands.R[sd]; if (!R) continue; const n0 = R.n.clone(); R.n.applyAxisAngle(R.f, o.tilt[sd]).normalize(); R.W.addScaledVector(n0, 0.02).addScaledVector(R.n, -0.02); }
        personSettle(P); return { cross: r }; }
      personSettle(P);
      return { offY: P.offY[tk], legs: LG ? Object.fromEntries(Object.entries(LG.R).map(([k, r]) => [k, { ank: r.ank.toArray().map(x => +x.toFixed(3)), pole: r.pole.toArray().map(x => +x.toFixed(3)) }])) : null };
    }
    /* the red line (and the knot) in Spirit Vision: sixteen short lengths of one curve, each its own glow, so a pulse can run
       along it toward the door */
    const LINE_N = 16;
    /* (R62, 1 Dec 2026: "In spirit vision, why is there a red cord going from grace to marcus". It ran from her chest to her
       front door, the way the spell pulls her; but from where he kneels (1.45, 1.9) Marcus's chair stands 2 degrees off the
       door's middle, and the line crossed the floor 1 m behind his chair into it: it read as tied to him. MEASURED from his
       eye: his chair covers 219 to 228 degrees of the view, the door 222 to 229. So the line now keeps to the far side of
       the room: down behind the sofa, across to the back wall and along its foot, 1.8 m behind Marcus, and out under the
       door at its hinge side, the corner farthest from him) */
    const lineCurve = (chest, k) => new THREE.CatmullRomCurve3([
      chest, new THREE.Vector3(chest.x - 0.05, 0.42 + 0.06 * k, chest.z - 0.5), new THREE.Vector3(0.2, 0.03, -1.35),
      new THREE.Vector3(-0.6, 0.02 + 0.04 * k, -2.45), new THREE.Vector3(-1.9, 0.02, -2.76), new THREE.Vector3(FRONT.x0 + 0.06, 0.015, -2.74),
      new THREE.Vector3(FRONT.x0 - 0.3, 0.015, -2.72)]);
    const lineChest = new THREE.Vector3(HER.grace.x, 0.9, HER.grace.z + 0.1), _lc = new THREE.Vector3();
    let lineBuilt = null;
    function lineBuild(force) {
      const key = lineChest.x.toFixed(2) + lineChest.y.toFixed(2) + lineChest.z.toFixed(2) + (fx.taut > 0.5 ? 't' : '');
      if (!force && key === lineBuilt) return; lineBuilt = key;
      const C = lineCurve(lineChest.clone(), fx.taut);
      for (let i = 0; i < LINE_N; i++) {
        const pts = []; for (let j = 0; j <= 4; j++) pts.push(C.getPoint((i + j / 4) / LINE_N));
        const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 4, 0.0065, 6, false);
        let m = fx.line[i];
        if (!m) { m = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); m.frustumCulled = false; world.add(m); fx.line[i] = m;
          const sp = ctx.spirit ? ctx.spirit(m, { color: RED, fill: 0.55, rim: 1.2, flicker: 0.15, xray: 0.55 }) : null; fx.lineMats[i] = sp; }
        else { m.geometry.dispose(); m.geometry = g; }
      }
    }
    { const kg = new THREE.SphereGeometry(0.03, 12, 10), km = new THREE.Mesh(kg, new THREE.MeshBasicMaterial());
      km.position.set(SPOT.packet.x, SPOT.packet.y - 0.03, SPOT.packet.z); km.frustumCulled = false; world.add(km);
      fx.knot = ctx.spirit ? ctx.spirit(km, { color: RED, fill: 0.5, rim: 1.4, flicker: 0.3 }) : null; fx.knotMesh = km; }
    function graceChest(out) {
      const P = cast.grace, b = P && P.ready && (P.bone.Spine2 || P.bone['mixamorig:Spine2'] || P.bone.Spine1 || P.bone.Neck);
      if (b) { b.getWorldPosition(out); out.y -= 0.06; return out; }
      return out.set(HER.grace.x, 0.9, HER.grace.z + 0.1);
    }
    function lineTick(t) {
      const inRoom = phase === 'room' || phase === 'breaking';
      for (const m of fx.line) if (m) m.visible = inRoom;
      if (fx.knotMesh) fx.knotMesh.visible = inRoom;
      if (!inRoom) return;
      graceChest(_lc); if (_lc.distanceTo(lineChest) > 0.03) lineChest.copy(_lc);
      lineBuild(false);
      for (let i = 0; i < LINE_N; i++) { const sp = fx.lineMats[i]; if (!sp) continue;
        /* the pulse: a brighter swell running from her chest to the door every 1.15 s (52 a minute: M3's pulse) */
        const u = i / LINE_N, ph = ((t * 0.87 - u) % 1 + 1) % 1, pul = Math.exp(-Math.pow((ph - 0.5) / 0.12, 2));
        const fr = fx.fray > 0 ? (0.55 + 0.45 * Math.sin(t * 13 + i * 2.7)) : 1;
        sp.set('uAlpha', (0.55 + 0.45 * pul + 0.35 * fx.taut) * (1 - 0.6 * fx.fray * (1 - fr)) * (1 - 0.35 * fx.fray));
        sp.set('uFlick', 0.15 + 0.6 * fx.fray); }
      if (fx.knot) fx.knot.set('uAlpha', (0.55 + 0.25 * Math.sin(t * 2.2)) * (1 - 0.5 * fx.fray));
    }

    /* ================================================================ PLAY I · THE ROOM (the plan's 8.1)
       Kneeling; the jug poured into the brass bowl; the lighter; the four things to look at, each a press on the thing (the
       aim dot on a desktop), each answered; the packet's question to Grace and her answer; Spirit Vision on Grace, the red
       line under the door; her two stand-ups on the phase's clock (40 s and 110 s). All found: the film of the keepsake */
    const room5 = { t0: 0, ups: 0, phoneAt: 0 };
    const grace5 = { up: false, reflK: 0, reflWant: 0 };
    function roomBegin(found) {
      play.found = new Set(found); play.glassSaid = false; lookAt0(LOOK_OF.room); seatHim(STATION.room.at, KNEEL);
      fx.waterK = play.found.has('w') ? 1 : 0; fx.pourT = 0;      // (a Continue lands with the water where it was, never rising)
      if (kit && kit.vision) { kit.vision(null); kit.vision(false); }
      warm('room');
      letGoBefore('room', cuesIn(intro));                       // (R81: the opening's own: M1, the street, the stair)
      room5.t0 = dayClock.t; room5.ups = 0; room5.phoneAt = dayClock.t + 6; Object.assign(glass5, { t: 0, wait: 0, from: null, idle: 0, lastLooks: -1 });
      things.holyBowl && (things.holyBowl.visible = true);
      if (WORLD.candleLit) WORLD.candleLit('candle2', play.found.has('l'));
      peopleRest('room', 0);
      objectiveFor({ complete: false });
      if (roomDone()) roomEnd();
    }
    const roomDone = () => ['w', 'l', 'v'].every(c => play.found.has(c)) && looksFound() === 4;
    /* a look answered: his thought and his teacher's word (or the packet's question), then the next order */
    function roomDo(c, lines, before) {
      if (phase !== 'room' || play.busy || play.found.has(c)) return false;
      play.busy = true; if (kit) kit.waypoint(null);
      if (before) before();
      for (const n of lines) { if (n === '|') queueGap(1.4); else say(n); }
      andThen(() => { play.busy = false; got(c); if (roomDone()) roomEnd(); else if (glassLast()) glassCall(); else objectiveFor({ complete: false }); });
      return true;
    }
    /* (R87, 2 Dec 2026: "If the only objective left is the window reflection objective, make the objective label update and
       change to 'Look at the window reflection'. Also have pho say something to look at the window."; his line picked at
       Chad's word, R100: "Look at the window. The glass shows what the eye passes over.") Once a sitting, as the window's
       reflection becomes the one look left: his teacher turns his eyes to the glass and says it, and the order (its own
       words, objGlass) comes after his words (v21.21) */
    const glassLast = () => phase === 'room' && looksFound() === 3 && !play.found.has('g') && !play.glassSaid;
    function glassCall() {
      play.glassSaid = true; play.busy = true;
      if (cast.pho) gaze(cast.pho, [SPOT.glass.x, SPOT.glass.y, SPOT.glass.z], { secs: 0.8, reach: 0.7 });
      say('ph51r6');
      andThen(() => { play.busy = false; if (cast.pho) gazeRest(cast.pho); objectiveFor({ complete: false }); });
    }
    /* THE FIRST TWO ORDERS: his hands at the jug and at the lighter (a reach of the hands' library), the water rising in the
       bowl, the candle catching (WORLD.candleLit) */
    function pour() {
      return roomDo('w', [], () => {
        /* (R17: no hand drawn: the jug rises from the floor by itself, tips over the bowl, pours and goes back: flFly) */
        flFly('jug');
        after(JUGFLY.tip, () => { if (phase !== 'room') return; fx.pourT = 2.0; sfx5('u51pour', 0.7); });
        after(JUGFLY.tip + 2.3, () => sfx5('u51brass', 0.4));
        queueGap(JUGFLY.home + 0.3);
      });
    }
    function lightCandle() {
      return roomDo('l', [], () => {
        /* (R17: the lighter goes to the candle by itself, its flame catches the wick, and it goes back to the cloth) */
        flFly('lighter');
        after(LITFLY.at - 0.15, () => sfx5('u51lighter', 0.7));
        after(LITFLY.wick, () => { if (phase !== 'room') return; sfx5('u51wick', 0.6); if (WORLD.candleLit) WORLD.candleLit('candle2', true); });
        queueGap(LITFLY.home + 0.2);
      });
    }
    /* HER PHONE lights up every 20 s (the plan's 8.1), buzzing; she looks down at it (R101; the lab's dbg.lookPhone is this) */
    const lookPhone5 = () => gaze(cast.grace, [SPOT.herPhone.x, SPOT.herPhone.y, SPOT.herPhone.z], { secs: 0.6, reach: 0.85 });
    function phoneTick(wdt) {
      fx.phoneLit = Math.max(0, fx.phoneLit - wdt / 2.6);
      if (fx.phoneGlow) { const k = smo(c01(fx.phoneLit * 1.6)); fx.phoneGlow.material.opacity = 0.85 * k; if (fx.phoneSpill) fx.phoneSpill.material.opacity = 0.35 * k; }
      if (phase !== 'room' || dayClock.t < room5.phoneAt) return;
      room5.phoneAt = dayClock.t + 20;
      fx.phoneLit = 1; sfx5('u51buzz', 0.45, panTo(SPOT.herPhone.x, SPOT.herPhone.z));
      /* (R101, 2 Dec 2026: "Whenever the phone vibrates, grace look like shes looking up at the ceiling, why dont u make her look
         down at her phone instead.": her eyes went to the door behind her shoulder at a metre up, and her neck's reach turned
         that into a look over her shoulder and up. Now she looks down at the phone on the seat beside her as it buzzes) */
      if (cast.grace && !grace5.up) { lookPhone5(); const run = play.run; after(3.2, () => { if (live(run) && !grace5.up) gazeRest(cast.grace); }); }
      pullFor(3);
    }
    /* M3, the pull: heard wherever the pull is shown (her phone, her standing, the red line), a few seconds at a time */
    let pullTill = 0;
    function pullFor(secs) { pullTill = Math.max(pullTill, dayClock.t + secs); }
    /* HER TWO STAND-UPS (the plan's 8.1, on the phase's clock: 40 s and 110 s). Each time her reflection turns to the stairs
       first, then she stands (rise), "I should go."; Marcus "Grace, please."; Grandmaster Pho "Sit. A little longer."; she
       sits again (rise played back). The red line pulls taut while she is up. A stand-up waits for a line in progress */
    const UPS = [40, 110];
    function standTick() {
      if (phase !== 'room' || room5.ups >= UPS.length || grace5.up || play.busy || lineBusy() || roomDone()) return;
      if (dayClock.t - room5.t0 < UPS[room5.ups]) return;
      const n = room5.ups++, run = play.run, G = cast.grace;
      if (!G || !G.ready) return;
      grace5.up = true; grace5.reflWant = 1;                     // her reflection turns first
      play.busy = true; if (kit) kit.waypoint(null);
      /* (R61, 1 Dec 2026: the rise at its own pace from her seated moment to her standing one, 2.3 s, her feet kept; it was the
         whole take in 2.0 s, its slump at the start and its step at the end with it) */
      after(0.9, () => { if (!live(run)) return; sfx5('u51stand', 0.55, panTo(HER.grace.x, HER.grace.z)); pullFor(9);
        gaze(G, [HER.door.x, 1.2, HER.door.z], { secs: 1.0, reach: 0.85 });
        span(G, 'rise', GRUP5.from, GRUP5.up, GRUP5.secs, { hold: 0, fade: 0.35 }); });
      after(2.6, () => { if (!live(run)) return;
        say(n ? 'gr51r3' : 'gr51r2'); say('mk51r2'); say('ph51r5');
        andThen(() => { grace5.reflWant = 0; gaze(G, null, { secs: 1.0 });
          sfx5('u51sofa', 0.4, panTo(HER.grace.x, HER.grace.z));
          /* (she is back on her seat when the take says so: the span runs on the wall clock, the chapter's clock is another,
             and on a slow phone the two part: the room is given back by the take's own end) */
          span(G, 'rise', GRUP5.up, GRUP5.from, GRUP5.secs, { fade: 0.3, then: (P) => { if (P !== cast.grace) return; rest(P, 0.5);
            if (!live(run)) return; grace5.up = false; play.busy = false; objectiveFor({ complete: false }); } }); }); });
    }
    /* her reflection, a beat ahead of her: the hook WORLD gives (WORLD.reflect.set 'grace' { face }: the turn her mirrored
       body faces in the room), eased on the wall clock */
    function graceReflTick(wdt) {
      grace5.reflK += (grace5.reflWant - grace5.reflK) * Math.min(1, wdt * 2.2);
      fx.taut += ((grace5.up ? 1 : 0) - fx.taut) * Math.min(1, wdt * 2.5);
      if (!WORLD.reflect || !WORLD.reflect.set) return;
      const G = cast.grace; if (!G) return;
      const g = G.group.position, door = Math.atan2(HER.door.x - g.x, HER.door.z - g.z), k = smo(c01(grace5.reflK));
      /* (at rest her reflection is turned toward the stairs already, the plan's 9.1: "it faces the stairs"; on her stand-up it
         turns the rest of the way) */
      const rest0 = STATION.room.grace.ry, half = rest0 + angTo(rest0, door) * GRUP5.turn;
      const inRoom = phase === 'room' || phase === 'breaking';
      /* (R64: STANDING, her body's own copy, on her feet before the sofa; her own seated copy put out of the glass while it
         stands. Where her feet are is read once from her, seated) */
      if (inRoom && !grace5.feetAt && !grace5.up) { const L = G.bone.LeftFoot, R = G.bone.RightFoot;
        if (L && R) { G.group.updateMatrixWorld(true); L.getWorldPosition(_gf); const ax = _gf.x, az = _gf.z; R.getWorldPosition(_gf);
          const f = STATION.room.grace.ry; grace5.feetAt = [(ax + _gf.x) / 2 + Math.sin(f) * GRUP5.ahead, (az + _gf.z) / 2 + Math.cos(f) * GRUP5.ahead]; } }
      const D = inRoom && grace5.feetAt ? graceDoubleTick(wdt, grace5.feetAt[0], grace5.feetAt[1], half + angTo(half, door) * k) : null;
      if (D && !D.R) { D.R = WORLD.reflect.add('graceUp', { group: D.root, model: D.m, lv: [null, null, null, D.skins] }, { face: null, k: 0 }); }
      const up = !!(D && D.R);
      WORLD.reflect.set('graceUp', { k: up ? 1 : 0 });
      WORLD.reflect.set('grace', up ? { k: 0, face: null } : (inRoom ? { k: 1, face: half + angTo(half, door) * k } : { k: 1 }));
      /* (R61: while her rise is on, her body carried forward over her planted feet, by the take's own time) */
      /* (R85, 2 Dec 2026: "Grace still clips into the sofa before trying to sit down". This is the PLAY's stand-ups' carry, and
         it ran under the films too (this tick runs every frame): the opening's sit and the keepsake's stand put her by the
         film's own clock, then this put her on her seat by the take's weight, drawn so. MEASURED as the opening plays
         (tools/probes/bodyin.mjs LIVE): at the sit's first frames her standing body stood 0.44 m back inside the sofa, both legs
         through it, and came forward over 0.3 s. A film owns her place: F1.film, set by each film's begin and cleared by
         its end) */
      if (G.acts.rise && !F1.film) { const w = G.acts.rise.getEffectiveWeight(), st = STATION.room.grace;
        if (w > 0.001 || grace5.fwd) { const f = riseFwd(G.acts.rise.time) * Math.min(1, w); grace5.fwd = w > 0.001;
          G.group.position.x = st.x + Math.sin(st.ry) * f; G.group.position.z = st.z + Math.cos(st.ry) * f; } }
    }
    const _gf = new THREE.Vector3();
    /* her two stand-ups at the rise's own pace, from its seated moment to its standing one (the opening's T.sitTo, T.sitFrom),
       and back; her reflection turned GRUP5.turn of the way to the stairs at rest; it stands GRUP5.ahead before her feet */
    const GRUP5 = { from: 1.15, up: 3.45, secs: 2.3, turn: 0.75, ahead: 0.06 };
    /* THE LOOKS: her phone, her reflection, her hands, the packet (any order, once the candle is lit) */
    const _hv = new THREE.Vector3();
    const markHit = (posF, frac = 0.09) => function (x, y) {
      const p = posF(), r = Math.min(innerWidth, innerHeight) * frac;
      camera.updateMatrixWorld();
      const pts = [[p.x, p.y, p.z]];
      if (this && this.pos) pts.push([this.pos.x, (this.pos.y ?? 1.0) + (this.markY ?? 0.55), this.pos.z]);
      return pts.some(([px, py, pz]) => { _hv.set(px, py, pz).project(camera);
        return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < r; });
    };
    const graceHands = { x: HER.grace.x + 0.15, y: 0.68, z: HER.grace.z + 0.12 };
    function handsTick() {
      const G = cast.grace; if (!G || !G.ready) return;
      const L = G.bone.LeftHand || G.bone['mixamorig:LeftHand'], R = G.bone.RightHand || G.bone['mixamorig:RightHand'];
      if (!L || !R) return; L.getWorldPosition(_hv); const ax = _hv.x, ay = _hv.y, az = _hv.z; R.getWorldPosition(_hv);
      graceHands.x = (ax + _hv.x) / 2; graceHands.y = (ay + _hv.y) / 2; graceHands.z = (az + _hv.z) / 2;
    }
    const lookLive = (c) => () => phase === 'room' && !play.busy && play.found.has('l') && !play.found.has(c) && !grace5.up;
    const lookSpot = (id, c, posF, lines, prompt) => ({ id, pos: posF(), radius: 3.2, aim: 0.2, pressAim: true, aimDot: true, markFar: 3.4, markY: 0,
      prompt, hits: markHit(posF, 0.075), enabled: lookLive(c), onInteract() { return roomDo(c, lines, () => { pullFor(4); lookFace(c); lookSting(c); }); } });
    /* (R68: a sting as a look lands where it is meant to chill: her reflection turned to the stairs, the packet on her plate) */
    function lookSting(c) { if (c === 'g') sfx5('u51swell', 0.5, panTo(SPOT.glass.x, SPOT.glass.z)); else if (c === 'k') sfx5('u51swell', 0.38, panTo(SPOT.packet.x, SPOT.packet.z)); }
    /* (while a look is answered, Grandmaster Pho turns his eyes to what was looked at, then to him for his word) */
    function lookFace(c) {
      const at = c === 'p' ? SPOT.herPhone : c === 'g' ? SPOT.glass : c === 'h' ? graceHands : SPOT.packet;
      gaze(cast.pho, [at.x, at.y, at.z], { secs: 0.8, reach: 0.7 });
      if (c === 'k') { const run = play.run; after(SECS.zv51r4 + SECS.ph51r4 + 0.6, () => { if (live(run)) gaze(cast.grace, 'lens', { secs: 0.8 }); }); }
    }
    /* SPIRIT VISION ON GRACE (the fourth order): the eye opened (a press), and the red line seen from her chest to the door */
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && v.on && !(v.held && v.held.lock)); };
    function visionTick() {
      if (phase !== 'room' || play.busy || play.found.has('v') || looksFound() < 4) return;
      const v = kit && kit.vision ? kit.vision() : null; if (!v || !v.on || !(v.k > 0.85)) return;
      graceChest(_hv); _hv.project(camera); if (!(_hv.z < 1 && Math.abs(_hv.x) < 0.9 && Math.abs(_hv.y) < 0.9)) return;
      pullFor(6); sfx5('u51whoosh', 0.42); roomDo('v', ['zv51r6']);   // (R68: the red line seen, a whoosh toward the door)
    }
    function roomEnd() {
      play.busy = true; if (kit) { kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      andThen(() => { play.busy = false; if (kit && kit.vision) kit.vision(false); book('breaking');
        film('keepsake', () => breakingBegin()); });
    }

    /* ================================================================ PLAY II · THE BREAKING · KEEP THE WATER STILL (8.2)
       The hold-it-steady kind (episode 3 chapter 4's Yin locket, declared) with its own picture, `bowl`; briefed first with
       START (v8.7), nothing timed before it. The bowl in his hands (the hands' library's own `bowl`: the left palm under
       it, the right's fingertips over the water; a copy of Grandmaster Pho's own bowl, the water in it), the lens looking
       down into it (phone 50 / desk 44 degrees); the candle's light on the water is the mark. THREE SURGES of 8, 10 and 12
       s, each with the chant swelling; between them Grandmaster Pho dips his fan and flicks the water over Grace and the
       packet (the scene's part: nothing to press), and the red line frays. Out of the ring too long (the kind's own slip,
       1.6 s together): a little water spills, his teacher's hand comes under the bowl, "Slowly. Again.", and that surge is
       taken once more, ONCE in the whole breaking: from then on nothing slips, so it can never hold him (v7.4). Graded on
       the share of the time the light stayed in: it moves Sanity and Awareness only (v7.0). Spirit Vision held open */
    /* (the event's picture and the hands' pose are both named "bowl" in DOUBLE quotes: the same word in single quotes is
       another chapter's sound, and build.py reads a single-quoted name as this chapter asking for it) */
    /* (R67, 1 Dec 2026: "the mini game is too easy, can you change the minigame instead to something like a seesaw ... The
       player has to tap rapidly on the other side of the seesaw to get it to balance back to neutral, and the seesaw may
       suddenly flip instantly etc." KEEP THE WATER LEVEL is the engine's SEESAW (the eighty-second seam): the spell tips the
       water one way, harder as each surge runs and harder each surge; he taps the HIGH side to bring it level; it flips
       without warning, sooner each surge. Three surges of 10, 12 and 14 s (they were 8, 10 and 12 of the steady kind). The
       bowl he holds tips with it, and the hands shake as it nears the ground) */
    /* (R77: each surge as long as its stanza of the chant, 15.3, 14.1 and 14.1 s: the seesaw and the chant end together) */
    const SURGE = [15, 14, 14];
    /* (R78: the seesaw's new feel: `push` how fast the low end sinks, a full tilt's share a second; `tap` one tap's step back to
       level (seven take it from a full flip); `flip` how long it must be held level before it flips; `to` how far a flip
       throws it. Each surge sinks faster, holds level for less and throws further) */
    const BRK = { band: 0.22, push0: [0.10, 0.14, 0.18], push1: [0.20, 0.26, 0.32], tap: 0.13, wrong: 0.06,
                  flip0: [1.4, 1.2, 1.0], flip1: [1.0, 0.8, 0.6], to0: [0.55, 0.6, 0.65], to1: [0.72, 0.78, 0.85], grace: 1.4, gap: 4.2, roll: 0.3, slide: 0.05 };   // (roll: the bowl's tip at a full tilt, rad; slide: how far it slides toward the low side, m in the lens's frame)
    const brk = { i: 0, retook: false, shares: [], spills: 0, on: false, held: null };
    function holdBowl(on) {
      if (!kit) return;
      if (!on) { if (brk.held) { const g = brk.held; brk.held = null; flPutAway(g); }
        if (things.holyBowl) things.holyBowl.visible = true; return; }
      if (brk.held || !have('w4bigbowl')) return;
      parseOnce('w4bigbowl').then(({ scene: src }) => {
        if (!alive || phase !== 'breaking' || brk.held) return;
        const g = new THREE.Group(), m = src.clone(true); m.traverse(q => { if (q.isMesh) { q.material = q.material.clone(); mats.push(q.material); q.frustumCulled = false; } });
        m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
        m.position.set(-cx, -bb.min.y, -cz); g.add(m); g.updateWorldMatrix(true, true);
        /* (the same brass and the water poured, as on the cloth: bowlLook, never empty) */
        const F = bowlLook(m, { empty: { value: 0 } });
        const r = F ? g.worldToLocal(F.world.c.clone().setX(F.world.c.x + F.world.r)).distanceTo(g.worldToLocal(F.world.c.clone())) : 0.42 * Math.min(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
        const wy = F ? g.worldToLocal(F.world.c.clone()).y : 0.72 * (bb.max.y - bb.min.y);
        const s2 = new THREE.MeshBasicMaterial({ color: 0xffd49a, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(s2);
        s2.map = softDot(); const sg = new THREE.PlaneGeometry(r * 0.56, r * 0.56); sg.rotateX(-Math.PI / 2); const sh = new THREE.Mesh(sg, s2); sh.position.set(-r * 0.25, wy + 0.002, r * 0.2); sh.renderOrder = 3; g.add(sh);
        g.userData.sheen = sh;
        g.scale.setScalar(BOWLHELD.s);
        brk.held = g; flTick(0, getState());
        if (things.holyBowl) things.holyBowl.visible = false;
      }).catch(() => {});
    }
    /* the bowl's one size wherever he carries it (b_world.js BOWL_S) */
    const BOWLHELD = { s: BOWL_S };

    /* ================================================================ R17 (Chad, 30 Nov 2026: "you dont always have to show the
       first person hands grabbing something, and can just show the object floating as being picked up"; CLAUDE.md, "A HAND IS
       SHOWN ONLY WHERE IT CAN BE SHOWN RIGHT"). NO HAND OF HIS IS DRAWN IN THE PLAY. What he handles moves by itself:
       THE JUG rises from the floor at his knee, comes over the bowl, tips and pours, and goes back down (JUGFLY);
       THE LIGHTER rises off the cloth to the small candle, its flame catches the wick, and it is set back (LITFLY);
       THE BOWL he carries through the breaking floats at the foot of the picture, its water seen from above, where the
       keepsake film leaves it (FILMSAPI.helpers.float and floatAt.bowl, lowered 0.24 m: FILMS-1's numbers, one bowl in one
       place across the cut), at the bowl's one size; HIS PHONE at three o'clock floats before him, its screen to him
       (floatAt.handPhone). The two carried things live in the hands' own scene (the lens's frame, found once through the
       engine's right arm), never under a film: a film's frames hide them (flTick runs every frame, the film's too) */
    const FL = { root: null, fly: null, flame: null, stream: null, bowlK: 0, phoneK: 0, hid: new Set(), rootVis: null };
    const JUGFLY = { rise: 0.8, tip: 1.25, hold: 3.15, untip: 3.6, home: 4.4, angle: 1.15, spout: 0 };
    const LITFLY = { at: 0.8, wick: 1.15, off: 1.5, home: 2.25 };
    const fapi = () => { try { return FILMSAPI && FILMSAPI.helpers; } catch (e) { return null; } };
    /* (THE HANDS' ROOT, the engine's, one step under the hands' scene: found once through the right arm. 30 Nov, the
       coordinator and FILMS-1: hung on the scene itself, the two things were never drawn, the engine draws the hands' pass
       only while its root holds a visible mesh) */
    function flRoot() {
      if (FL.root) return FL.root;
      if (!kit || !kit.hold) return null;
      const a = new THREE.Group(); kit.hold(a, { hand: 'right', bare: true });
      let q = a; while (q.parent && !q.parent.isScene) q = q.parent;
      kit.hold(null, { hand: 'right' });
      if (q !== a && q.parent && q.parent.isScene && q.parent !== scene) FL.root = q;
      return FL.root;
    }
    /* (a carried thing floated in the root at the films' own place (floatAt, FILMS-1's numbers: one place for a thing across a
       cut), the root's other children, his arms, hidden while it floats; no light is ever hidden or added, so the light
       count never changes on screen: v15.1) */
    const hasLight = (c) => { let y = false; c.traverse(q => { if (q.isLight) y = true; }); return y; };
    function flShow(g, A, k, drop, sc) {
      const root = flRoot(); if (!root || !g || !A) return;
      if (g.parent !== root) root.add(g);
      if (FL.rootVis == null) FL.rootVis = root.visible;
      root.visible = true; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0);
      for (const c of root.children) if (c !== brk.held && c !== phone5.g && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
      g.visible = k > 0.001;
      g.position.set(A.at[0], A.at[1] - drop - 0.35 * (1 - smo(c01(k))), A.at[2]);
      g.rotation.set(A.tilt, 0, 0); if (sc) g.scale.setScalar(sc);
    }
    /* (leaving the chapter: both things out of the hands' root and his arms given back) */
    function flRestore() { const b = brk.held, ph = phone5.g; brk.held = null; phone5.g = null; flPutAway(b); flPutAway(ph); }
    /* (a carried thing put away: out of the root, and once nothing floats his arms and the root's own state given back) */
    function flPutAway(g) {
      if (g && g.parent) g.parent.remove(g);
      if (brk.held || phone5.g) return;
      for (const c of FL.hid) c.visible = true; FL.hid.clear();
      if (FL.root && FL.rootVis != null) FL.root.visible = FL.rootVis; FL.rootVis = null;
    }
    /* (a thing on the table lifted, carried and set back by itself, in the world: its own place kept to come back to) */
    function flFly(name) {
      const g = things[name]; if (!g || !g.userData.model) return;
      if (FL.fly) flLand();
      g.updateWorldMatrix(true, true);
      const bb = new THREE.Box3().setFromObject(g.userData.model);
      FL.fly = { name, g, t: 0, p0: g.position.clone(), q0: g.quaternion.clone(), h: bb.max.y - bb.min.y, base: bb.min.y - g.position.y };
    }
    function flLand() { const F = FL.fly; if (!F) return; F.g.position.copy(F.p0); F.g.quaternion.copy(F.q0); F.g.updateMatrixWorld(true); FL.fly = null;
      if (FL.flame) FL.flame.visible = false; if (FL.stream) FL.stream.visible = false; }
    function flReset() { flLand(); FL.bowlK = 0; FL.phoneK = 0; FL.freeze = false; }
    /* (R16's second round laid her right hand on the back of her left, its thumb swung across it, and Marcus's hands clasped;
       R20, 30 Nov, took both away: the hands lie flat on the thighs, still (handsFlat, below). THUMB, CURL and curlHands are
       kept: Marcus's hands when he stands are curled a little by curlHands, CURL_STAND) */
    const THUMB = { amp: 0.2, hz: 0.45, ph: 0 }, CURL = [0.3, 0.5, 0.25];
    const OVER = new Map(), _thQ = new THREE.Quaternion(), _thP = new THREE.Quaternion(), _thN = new THREE.Vector3(), _thD = new THREE.Vector3(), _thA = new THREE.Vector3(), _thB = new THREE.Vector3();
    function overBase(b) { let o = OVER.get(b); if (!o) OVER.set(b, o = { base: new THREE.Quaternion(), wrote: new THREE.Quaternion(), on: false });
      if (o.on && b.quaternion.equals(o.wrote)) b.quaternion.copy(o.base); else o.base.copy(b.quaternion); o.on = false; return o; }
    function turnWorld(b, axis, ang) { b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_thP);
      _thQ.setFromAxisAngle(axis, ang); const wq = _thP.clone().multiply(b.quaternion); wq.premultiply(_thQ);
      b.quaternion.copy(_thP.invert().multiply(wq)); b.updateWorldMatrix(false, true); }
    /* (the fingers of one body curled by `curl` toward each palm, the palm's facing from `nOf(side)` (world), weight w) */
    function curlHands(P, w, curl, nOf, gather = 0) {
      const bone = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null;
      const list = P.curlList || (P.curlList = (() => { const L = []; for (const sd of ['Left', 'Right']) for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let k = 1; k <= 3; k++) { const b = bone(sd + 'Hand' + f + k); if (b) L.push([b, sd, k]); } return L; })());
      for (const [b] of list) overBase(b);
      if (!(w > 0.01)) return;
      P.group.updateWorldMatrix(true, true); const NS = { Left: nOf('Left'), Right: nOf('Right') };
      /* (`gather`: each finger's knuckle turned that share of the way toward the middle finger's line across the palm, the
         fingers' spread closed: jointscan, 30 Nov, read Marcus's clasped fingers 14 to 18 degrees apart) */
      if (gather > 0) for (const sd of ['Left', 'Right']) { const n = NS[sd]; if (!n) continue;
        const mid = P.bone[sd + 'HandMiddle1'] || P.bone['mixamorig:' + sd + 'HandMiddle1'], mc = mid && mid.children.find(c => c.isBone); if (!mc) continue;
        const dm = mc.getWorldPosition(new THREE.Vector3()).sub(mid.getWorldPosition(new THREE.Vector3())); dm.addScaledVector(n, -dm.dot(n)).normalize();
        for (const [b, s2, k] of list) { if (s2 !== sd || k !== 1 || b === mid) continue; const ch = b.children.find(c => c.isBone); if (!ch) continue;
          const d = ch.getWorldPosition(new THREE.Vector3()).sub(b.getWorldPosition(new THREE.Vector3())); d.addScaledVector(n, -d.dot(n)).normalize();
          const ang = Math.atan2(new THREE.Vector3().crossVectors(d, dm).dot(n), d.dot(dm)); if (Math.abs(ang) < 1e-3) continue;
          turnWorld(b, n, ang * gather * w); const o = OVER.get(b); o.wrote.copy(b.quaternion); o.on = true; } }
      for (const [b, sd, k] of list) { const n = NS[sd]; if (!n) continue;
        const ch = b.children.find(c => c.isBone); if (!ch) continue;
        b.getWorldPosition(_thA); ch.getWorldPosition(_thB); _thD.subVectors(_thB, _thA).normalize();
        const ax = new THREE.Vector3().crossVectors(_thD, n); if (ax.lengthSq() < 1e-6) continue; ax.normalize();
        turnWorld(b, ax, curl[k - 1] * w); const o = OVER.get(b); o.wrote.copy(b.quaternion); o.on = true; }
    }
    /* (A FOREARM'S TURN SHARED between its two ends: these rigs have no twist bone, so a hand laid palm down or on its side
       carries the forearm's whole turn at the elbow or at the wrist, and that one joint's skin is wrung (jointscan: over 70 at
       the elbow, 50 at the wrist). The forearm is turned about its own line by half the difference and the hand turned back by
       the same about that line, so the hand stays exactly where and how it was laid and each end carries half: a real
       forearm turns along its whole length. Each bone laid after the mixer and its turn kept apart, OVER) */
    const _rsQ = new THREE.Quaternion();
    function rollSplit(P, w) {
      const sk = P.rollSk || (P.rollSk = ((P.lv[1] || []).find(q => q && q.skeleton) || {}).skeleton); if (!sk) return;
      const bone = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null;
      const bindQ = (b) => { const i = sk.bones.indexOf(b); if (i < 0) return null; const q = new THREE.Quaternion(); new THREE.Matrix4().copy(sk.boneInverses[i]).invert().decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; };
      const roll = (pa, ch, axis) => { const qb = bindQ(pa).invert().multiply(bindQ(ch)), qn = pa.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(ch.getWorldQuaternion(new THREE.Quaternion())), d = qb.invert().multiply(qn), a = axis.clone().normalize();
        let t = 2 * Math.atan2(d.x * a.x + d.y * a.y + d.z * a.z, d.w); if (t > Math.PI) t -= 2 * Math.PI; if (t < -Math.PI) t += 2 * Math.PI; return t; };
      for (const S0 of ['Left', 'Right']) { const ar = bone(S0 + 'Arm'), fa = bone(S0 + 'ForeArm'), hd = bone(S0 + 'Hand'), m1 = bone(S0 + 'HandMiddle1'); if (!ar || !fa || !hd || !m1) continue;
        const of = overBase(fa), oh = overBase(hd); if (!(w > 0.01)) continue;
        fa.updateWorldMatrix(true, true);
        const ax = hd.position.clone().normalize(), e = roll(ar, fa, hd.position), wr = roll(fa, hd, m1.position), d = (wr - e) / 2 * w;
        _rsQ.setFromAxisAngle(ax, d); fa.quaternion.multiply(_rsQ);
        _rsQ.setFromAxisAngle(ax, -d); hd.quaternion.premultiply(_rsQ);
        fa.updateWorldMatrix(false, true);
        of.wrote.copy(fa.quaternion); of.on = true; oh.wrote.copy(hd.quaternion); oh.on = true; }
    }
    /* R20: A FOREARM THAT TURNS ALONG ITS LENGTH (the coordinator's approval, 30 Nov: "the forearm's skin weighted along its
       length, so the turn spreads like a real forearm's; in memory only, for these two bodies only; no file changed"). A hand
       laid palm down on these rigs (their bind holds the palms FORWARD) needs its forearm turned 160 to 200 degrees
       (measured: armRead, 30 Nov), and a rig with no twist bone carries that at the elbow and the wrist alone, where
       jointscan allows 70 and 50: the skin wrung. So each forearm is given TWIST_K bones of its own, children of the forearm
       at its elbow end, in memory: every point of the forearm's skin weighted to the forearm is shared between the two of
       them nearest its place along the forearm (0 at the elbow, 1 at the wrist, read in the bind pose), so a turn laid on
       them a share each spreads along the forearm as a real one does. Each body's skins get their own copy of the two weight
       lists (the rest of the shape is shared, and the parsed file's own is never touched), and their own copy of the
       skeleton's lists. With the twist bones at rest they stand exactly on the forearm (their matrices are the forearm's,
       bit for bit: stage.dbg.twistProof), so a frame with no turn on them draws the old rig */
    const TWIST_K = 5, TWISTED = new WeakSet(), _twV = new THREE.Vector3(), _twE = new THREE.Vector3(), _twW = new THREE.Vector3(), _twM = new THREE.Matrix4();
    function twistEnsure(P) {
      if (!P || !P.ready || !P.twistOn) return;
      for (const L of P.lv) if (L) for (const q of L) if (q && q.isSkinnedMesh && q.skeleton && !TWISTED.has(q)) twistMesh(P, q);
    }
    function twistBones(P, fa, S0) {
      const T = P.twist || (P.twist = {}); if (T[S0]) return T[S0];
      const hd = fa.children.find(c => c.isBone && /Hand$/.test(c.name)); if (!hd) return null;
      const bones = []; for (let k = 1; k <= TWIST_K; k++) { const b = new THREE.Bone(); b.name = S0 + 'ForeArmRoll' + k; fa.add(b); bones.push(b); }
      fa.updateWorldMatrix(false, true);
      return (T[S0] = { fa, hd, bones, ax: hd.position.clone().normalize() });
    }
    function twistMesh(P, q) {
      TWISTED.add(q);
      const sk = q.skeleton, gi = q.geometry, si = gi.attributes.skinIndex, sw = gi.attributes.skinWeight, pos = gi.attributes.position; if (!si || !sw || !pos) return;
      const sides = [];
      for (const S0 of ['Left', 'Right']) { const fa = sk.bones.find(b => b.name.replace(/^mixamorig:?/, '') === S0 + 'ForeArm'); if (!fa) continue;
        const T = twistBones(P, fa, S0); if (!T) continue;
        const faI = sk.bones.indexOf(fa), hdI = sk.bones.indexOf(T.hd); if (hdI < 0) continue;
        if (sk.bones.indexOf(T.bones[0]) < 0) { sk.bones = sk.bones.slice(); sk.boneInverses = sk.boneInverses.slice();
          for (const b of T.bones) { sk.bones.push(b); sk.boneInverses.push(sk.boneInverses[faI].clone()); } }
        _twE.setFromMatrixPosition(_twM.copy(sk.boneInverses[faI]).invert()); _twW.setFromMatrixPosition(_twM.copy(sk.boneInverses[hdI]).invert());
        sides.push({ faI, pieces: [faI].concat(T.bones.map(b => sk.bones.indexOf(b))), E: _twE.clone(), L: _twW.clone().sub(_twE) }); }
      if (!sides.length) return;
      /* (the skeleton's own lists, the size its bones now are) */
      sk.boneMatrices = new Float32Array(sk.bones.length * 16);
      if (sk.boneTexture) { sk.boneTexture.dispose(); sk.boneTexture = null; sk.computeBoneTexture(); }
      sk.update();
      const si2 = si.clone(), sw2 = sw.clone(), n = pos.count;
      for (let i = 0; i < n; i++) for (const S of sides) {
        let c = -1; for (let j = 0; j < 4; j++) if (si2.getComponent(i, j) === S.faI && sw2.getComponent(i, j) > 0) { c = j; break; } if (c < 0) continue;
        const w = sw2.getComponent(i, c);
        _twV.fromBufferAttribute(pos, i).applyMatrix4(q.bindMatrix).sub(S.E);
        const t = Math.max(0, Math.min(1, _twV.dot(S.L) / S.L.lengthSq())), u = t * TWIST_K, k0 = Math.min(TWIST_K - 1, Math.floor(u)), f = u - k0;
        let c2 = -1; for (let j = 0; j < 4; j++) if (j !== c && !(sw2.getComponent(i, j) > 0)) { c2 = j; break; }
        if (c2 < 0) { si2.setComponent(i, c, S.pieces[f < 0.5 ? k0 : k0 + 1]); continue; }
        si2.setComponent(i, c, S.pieces[k0]); sw2.setComponent(i, c, w * (1 - f));
        si2.setComponent(i, c2, S.pieces[k0 + 1]); sw2.setComponent(i, c2, w * f); }
      const g2 = new THREE.BufferGeometry();
      for (const nm in gi.attributes) g2.setAttribute(nm, nm === 'skinIndex' ? si2 : nm === 'skinWeight' ? sw2 : gi.attributes[nm]);
      g2.setIndex(gi.index); for (const gr of gi.groups) g2.addGroup(gr.start, gr.count, gr.materialIndex); g2.drawRange = Object.assign({}, gi.drawRange);
      g2.morphAttributes = gi.morphAttributes; g2.morphTargetsRelative = gi.morphTargetsRelative; g2.name = gi.name;
      if (gi.boundingBox) g2.boundingBox = gi.boundingBox.clone(); if (gi.boundingSphere) g2.boundingSphere = gi.boundingSphere.clone();
      q.userData.twistFrom = gi; q.geometry = g2;
      /* (a copy already made of this skin on the same skeleton (her reflection in the glass) wears the new weights too) */
      scene.traverse(o => { if (o !== q && o.isSkinnedMesh && o.geometry === gi && o.skeleton === sk) o.geometry = g2; });
    }
    /* (the forearm's turn shared: the elbow, each twist bone and the wrist a (K+2)th each; with no twist bones, rollSplit) */
    const _twQ = new THREE.Quaternion();
    function twistSplit(P, w) {
      if (!P.twist) { rollSplit(P, w); return; }
      const sk = P.rollSk || (P.rollSk = ((P.lv[1] || []).find(q => q && q.skeleton) || {}).skeleton); if (!sk) return;
      const bone = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null;
      const bindQ = (b) => { const i = sk.bones.indexOf(b); if (i < 0) return null; const q = new THREE.Quaternion(); new THREE.Matrix4().copy(sk.boneInverses[i]).invert().decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; };
      const roll = (pa, ch, axis) => { const qb = bindQ(pa).invert().multiply(bindQ(ch)), qn = pa.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(ch.getWorldQuaternion(new THREE.Quaternion())), d = qb.invert().multiply(qn), a = axis.clone().normalize();
        let t = 2 * Math.atan2(d.x * a.x + d.y * a.y + d.z * a.z, d.w); if (t > Math.PI) t -= 2 * Math.PI; if (t < -Math.PI) t += 2 * Math.PI; return t; };
      for (const S0 of ['Left', 'Right']) { const T = P.twist[S0], ar = bone(S0 + 'Arm'), m1 = bone(S0 + 'HandMiddle1'); if (!T || !ar || !m1) continue;
        const fa = T.fa, hd = T.hd, of = overBase(fa), oh = overBase(hd);
        for (const b of T.bones) b.quaternion.identity();
        if (!(w > 0.01)) { fa.updateWorldMatrix(false, true); continue; }
        fa.updateWorldMatrix(true, true);
        const e = roll(ar, fa, hd.position), wr = roll(fa, hd, m1.position), piece = (e + wr) / (TWIST_K + 2), d = (piece - e) * w;
        _twQ.setFromAxisAngle(T.ax, d); fa.quaternion.multiply(_twQ);
        _twQ.setFromAxisAngle(T.ax, -d); hd.quaternion.premultiply(_twQ);
        T.bones.forEach((b, k) => b.quaternion.setFromAxisAngle(T.ax, piece * (k + 1) * w));
        fa.updateWorldMatrix(false, true);
        of.wrote.copy(fa.quaternion); of.on = true; oh.wrote.copy(hd.quaternion); oh.on = true; }
    }
    /* (the proof, for the lab: with no turn on them the twist bones' matrices are the forearm's bit for bit; and each of a
       body's skins drawn with its new weights against its old, every point, the most apart in metres) */
    function twistProof(who) {
      const P = cast[who]; if (!P || !P.twist) return null; const out = { bones: {}, skins: [] };
      for (const S0 in P.twist) { const T = P.twist[S0]; for (const b of T.bones) b.quaternion.identity(); T.fa.updateWorldMatrix(true, true);
        out.bones[S0] = T.bones.every(b => b.matrixWorld.elements.every((x, i) => Object.is(x, T.fa.matrixWorld.elements[i]))); }
      const a = new THREE.Vector3(), b = new THREE.Vector3();
      for (const L of P.lv) if (L) for (const q of L) { const g0 = q.userData.twistFrom; if (!g0) continue; q.skeleton.update(); const g1 = q.geometry; let worst = 0;
        for (let i = 0; i < g1.attributes.position.count; i += 7) { q.geometry = g0; q.getVertexPosition(i, a); q.geometry = g1; q.getVertexPosition(i, b); worst = Math.max(worst, a.distanceTo(b)); }
        out.skins.push({ name: q.name, pts: Math.ceil(g1.attributes.position.count / 7), worst }); }
      return out;
    }
    /* (a hand's palm facing read from its own bones, as jointscan reads it: the fingers' line crossed with the knuckles') */
    function palmOf(P, sd) { const bone = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null, hd = bone(sd + 'Hand'), m1 = bone(sd + 'HandMiddle1'), i1 = bone(sd + 'HandIndex1'), k1 = bone(sd + 'HandPinky1');
      if (!hd || !m1 || !i1 || !k1) return null; const wr = hd.getWorldPosition(new THREE.Vector3()), f = m1.getWorldPosition(new THREE.Vector3()).sub(wr).normalize();
      const ac = i1.getWorldPosition(new THREE.Vector3()).sub(k1.getWorldPosition(new THREE.Vector3())); ac.addScaledVector(f, -ac.dot(f)).normalize();
      return new THREE.Vector3().crossVectors(f, ac).multiplyScalar(sd === 'Left' ? 1 : -1).normalize(); }
    /* (Marcus standing behind her sofa in the breaking: the library's standing take holds his fingers straight and spread, a
       rake (jointscan, 30 Nov: 11 to 20 degrees between fingers, curl 15 to 20); a hand hanging at rest is curled a little) */
    const CURL_STAND = [0.25, 0.45, 0.2];
    /* (Marcus's clasped hands curled further than hers, his fingers folded round the other hand rather than laid across it:
       the coordinator's read, 30 Nov, of his first clasp: "the fingers cross in an X rather than interlacing") */
    const CURL_M = [0.55, 0.85, 0.45];
    /* R20 (Chad, 30 Nov: "Why dont the hands just sit flat on the thighs"): THE HANDS FLAT. Every bone of every finger turned
       to run along the middle finger's own line from the wrist, laid into the palm's plane (palmOf): the fingers straight
       (each joint unbent onto the bone before it), together (parallel, so no gap opens between them) and flat on what the
       palm lies on; the thumb at the body's own bind (the A pose it was made in: alongside the hand, open, never under it).
       By w, after the mixer, each bone's take kept apart (OVER); w 0 only takes the last frame's turns back */
    const _hfA = new THREE.Vector3(), _hfB = new THREE.Vector3(), _hfT = new THREE.Vector3(), _hfX = new THREE.Vector3(), _hfY = new THREE.Vector3(), _hfF = new THREE.Vector3();
    function handsFlat(P, w) {
      const bone = (n) => P.bone[n] || P.bone['mixamorig:' + n] || null;
      const L = P.flatList || (P.flatList = ['Left', 'Right'].map(sd => {
        const fs = []; for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) { const ch = []; for (let k = 1; k <= 4; k++) { const b = bone(sd + 'Hand' + f + k); if (b) ch.push(b); } if (ch.length) fs.push({ f, ch }); }
        const th = []; for (let k = 1; k <= 3; k++) { const b = bone(sd + 'HandThumb' + k); if (b) th.push(b); }
        return { sd, hand: bone(sd + 'Hand'), m1: bone(sd + 'HandMiddle1'), fs, th }; }));
      for (const H of L) { for (const F of H.fs) for (const b of F.ch) overBase(b); for (const b of H.th) overBase(b); }
      if (!(w > 0.01)) return;
      for (const H of L) { if (!H.hand || !H.m1) continue;
        for (const b of H.th) { const qb = bindLocal(P, b); if (qb) b.quaternion.slerp(qb, w); }
        H.hand.updateWorldMatrix(true, true);
        const n = palmOf(P, H.sd); if (!n) continue;
        /* (the line the fingers run along: the wrist to the middle finger's knuckle, in the palm's plane) */
        H.hand.getWorldPosition(_hfA); H.m1.getWorldPosition(_hfT).sub(_hfA); _hfT.addScaledVector(n, -_hfT.dot(n)).normalize();
        /* (R20, the coordinator, 30 Nov, from the lab's numbers. Laid all parallel to the middle finger's line, the little finger
           stood 23 to 27 degrees across from its own knuckle's line (squeezed in); at the rig's bind the fingers fanned 13 to 30
           degrees apart and their end joints bent 13 to 19. So each finger runs straight along the line HALF way between its own
           knuckle's line from the wrist and the middle finger's, in the palm's plane: the hand's natural fan halved, every joint
           of a finger straight, the knuckles and the gaps between fingers each about half the knuckles' own fan) */
        for (const F of H.fs) {
          H.hand.getWorldPosition(_hfA); F.ch[0].getWorldPosition(_hfF).sub(_hfA); _hfF.addScaledVector(n, -_hfF.dot(n));
          /* (30 Nov, photographed full size: at half way the fingers stood apart like a spread hand from the front; two thirds of the
             way to the middle finger's line they lie closer, a relaxed hand's) */
          if (_hfF.lengthSq() < 1e-10) _hfF.copy(_hfT); _hfF.normalize().addScaledVector(_hfT, 2).normalize();
          for (let k = 0; k < F.ch.length; k++) { const b = F.ch[k], c = F.ch[k + 1] || b.children.find(q => q.isBone); if (!c) continue;
            b.getWorldPosition(_hfA); c.getWorldPosition(_hfB); _hfB.sub(_hfA).normalize();
            _hfX.crossVectors(_hfB, _hfF); const sn = _hfX.length(); if (sn < 1e-5) continue; _hfX.divideScalar(sn);
            turnWorld(b, _hfX, Math.atan2(sn, _hfB.dot(_hfF)) * w); } }
        const I = H.fs.find(F => F.f === 'Index'); thumbLay(H.th, I ? I.ch : null, n, w);
        for (const F of H.fs) for (const b of F.ch) { const o = OVER.get(b); o.wrote.copy(b.quaternion); o.on = true; }
        for (const b of H.th) { const o = OVER.get(b); o.wrote.copy(b.quaternion); o.on = true; } }
    }
    const THUMB_OUT = 0.35;                                       // (20 degrees: a relaxed flat hand's thumb beside its index finger)
    /* THE THUMB ALONGSIDE (R20), for play's flat hands (handsFlat) and the films' (c_yfilm.js f1Flat): `th` the thumb's bones from
       its root, `ix` the index finger's, `n` the palm's facing (world), `w` how much.
       1. (the lab's numbers: at the rig's bind the thumb's tip stood 3 to 5 cm under the palm's plane, into the thigh) each
          thumb bone is turned into the palm's plane, its direction in that plane kept;
       2. (30 Nov, photographed full size: laid so the thumb kept the bind's spread, 60 to 90 degrees out from the index
          finger, pointing across at the other hand, Marcus's two thumbs at each other like claws) its first bone is turned in
          the palm's plane, about the palm's facing, to stand THUMB_OUT from the index finger's line on its own side;
       3. the bones after it run straight on from it */
    function thumbLay(th, ix, n, w) {
      if (!th || !th.length || !n) return;
      for (let k = 0; k < th.length; k++) { const b = th[k], c = th[k + 1] || b.children.find(q => q.isBone); if (!c) continue;
        b.updateWorldMatrix(true, true); b.getWorldPosition(_hfA); c.getWorldPosition(_hfB); _hfB.sub(_hfA).normalize();
        _hfY.copy(_hfB).addScaledVector(n, -_hfB.dot(n)); if (_hfY.lengthSq() < 1e-8) continue; _hfY.normalize();
        _hfX.crossVectors(_hfB, _hfY); const sn = _hfX.length(); if (sn < 1e-5) continue; _hfX.divideScalar(sn);
        turnWorld(b, _hfX, Math.atan2(sn, _hfB.dot(_hfY)) * w); }
      const t1 = th[0], t2 = th[1] || t1.children.find(q => q.isBone);
      if (!ix || !ix.length || !t2) return;
      ix[0].updateWorldMatrix(true, true); ix[0].getWorldPosition(_hfA); (ix[1] || ix[0].children.find(q => q.isBone) || ix[0]).getWorldPosition(_hfB);
      _hfF.copy(_hfB).sub(_hfA); _hfF.addScaledVector(n, -_hfF.dot(n));
      t1.updateWorldMatrix(true, true); t1.getWorldPosition(_hfA); t2.getWorldPosition(_hfB); _hfY.copy(_hfB).sub(_hfA); _hfY.addScaledVector(n, -_hfY.dot(n));
      if (_hfF.lengthSq() > 1e-10 && _hfY.lengthSq() > 1e-10) { _hfF.normalize(); _hfY.normalize();
        const a0 = Math.atan2(_hfX.crossVectors(_hfF, _hfY).dot(n), _hfF.dot(_hfY));
        if (Math.abs(a0) > THUMB_OUT) turnWorld(t1, n, (Math.sign(a0) * THUMB_OUT - a0) * w); }
      for (let k = 1; k < th.length; k++) { const b = th[k], c = th[k + 1] || b.children.find(q => q.isBone); if (!c) continue;
        th[k - 1].updateWorldMatrix(true, true); th[k - 1].getWorldPosition(_hfA); b.getWorldPosition(_hfT); _hfT.sub(_hfA).normalize();
        b.getWorldPosition(_hfA); c.getWorldPosition(_hfB); _hfB.sub(_hfA).normalize();
        _hfX.crossVectors(_hfB, _hfT); const sn = _hfX.length(); if (sn < 1e-5) continue; _hfX.divideScalar(sn);
        turnWorld(b, _hfX, Math.atan2(sn, _hfB.dot(_hfT)) * w); }
    }
    /* (how much of a body's flat hands is drawn: the share of the takes its hands are laid in, less its rise) */
    function flatW(P) { const re = P.handsOnly, RH = P.restHands && P.restHands.R; if (!P.handsFlat || !re || !RH || !RH.L || !RH.R) return 0;
      let s = 0; for (const k in P.w) if (re.test(k)) s += P.w[k]; return Math.min(1, s) * (1 - (P.riseK || 0)); }
    /* (R20, the coordinator, 30 Nov: standing, Marcus's fingers are the take's own, no curl; and under a film nothing is laid:
       the films own their poses. A frame under a film only takes back what this laid itself (OVER: a bone a film or the
       mixer has turned since is left as it is)) */
    function thumbTick(st) {
      const cine = st === 'cine';
      for (const P of [cast.marcus, cast.grace]) { if (!P || !P.ready) continue;
        twistEnsure(P);
        /* (R20, the coordinator, 30 Nov: under a film the film's own pose is kept, but the forearm's turn it leaves is spread
           along the forearm's twist bones as in play (twistSplit moves no hand: the forearm turns about its own line and the
           hand is turned back by as much); the fingers are the films' own to lay, flat: c_yfilm.js f1FlatAll) */
        if (cine) { if (P.twist) twistSplit(P, 1); continue; }
        const w = flatW(P); twistSplit(P, w); handsFlat(P, w); }
    }
    /* (the lab's: a flight stopped at its moment t, to be photographed; null lets it go) */
    function flAt(name, t) { if (name == null) { FL.freeze = false; flLand(); return null; }
      if (!FL.fly || FL.fly.name !== name) flFly(name); if (!FL.fly) return null; FL.fly.t = t; FL.freeze = true; flFlyTick(0);
      const g = FL.fly && FL.fly.g; return g ? { p: g.position.toArray().map(x => +x.toFixed(3)), stream: !!(FL.stream && FL.stream.visible), flame: !!(FL.flame && FL.flame.visible) } : 'landed'; }
    const _flA = new THREE.Vector3(), _flB = new THREE.Vector3(), _flQ = new THREE.Quaternion(), _flY = new THREE.Vector3(0, 1, 0), _flX = new THREE.Vector3();
    function flFlyTick(wdt) {
      const F = FL.fly; if (!F) return;
      if (!FL.freeze) F.t += wdt; const t = F.t, g = F.g;
      /* (an arc between two places: up and over, eased) */
      const arc = (A, B, u, hop) => { const k = smo(c01(u)); _flA.lerpVectors(A, B, k); _flA.y += hop * Math.sin(Math.PI * k); return _flA; };
      if (F.name === 'jug') {
        /* (it stands beside the bowl on its own side, a hand's width over the rim, and tips toward the bowl about the line
           across: its lip then over the water, which rises from the tip on: waterTick, fx.pourT) */
        const c = new THREE.Vector3(BOWLFIT.x || ON_CLOTH.bowl.x, BOWLFIT.y, BOWLFIT.z || ON_CLOTH.bowl.z);
        const dir = new THREE.Vector3(F.p0.x - c.x, 0, F.p0.z - c.z).normalize();
        const stand = c.clone().addScaledVector(dir, BOWLFIT.r + 0.07); stand.y = BOWLFIT.y + 0.05 - F.base;
        const yawTo = Math.atan2(-dir.x, -dir.z) + JUGFLY.spout;           // (its spout toward the bowl)
        let pos, tip = 0, yk = 0;
        if (t < JUGFLY.rise) { pos = arc(F.p0, stand, t / JUGFLY.rise, 0.12); yk = smo(c01(t / JUGFLY.rise)); }
        else if (t < JUGFLY.untip) { pos = stand; yk = 1; tip = t < JUGFLY.tip ? smo(c01((t - JUGFLY.rise) / (JUGFLY.tip - JUGFLY.rise))) : t < JUGFLY.hold ? 1 : 1 - smo(c01((t - JUGFLY.hold) / (JUGFLY.untip - JUGFLY.hold))); }
        else if (t < JUGFLY.home) { pos = arc(stand, F.p0, (t - JUGFLY.untip) / (JUGFLY.home - JUGFLY.untip), 0.08); yk = 1 - smo(c01((t - JUGFLY.untip) / (JUGFLY.home - JUGFLY.untip))); }
        else { flLand(); return; }
        g.position.copy(pos);
        _flX.set(dir.z, 0, -dir.x);                                         // (across: a turn about it by - tips the top toward the bowl)
        _flQ.setFromAxisAngle(_flX, -JUGFLY.angle * tip);
        const qy = new THREE.Quaternion().setFromAxisAngle(_flY, yawTo), q0y = F.q0.clone();
        g.quaternion.copy(q0y.slerp(qy, yk)).premultiply(_flQ);
        g.updateMatrixWorld(true);
        /* (the water in it is not drawn once it tips: a lathe's level would tip with the glass; and while it pours, a thin
           fall of water from its lip down to the bowl's water) */
        if (JUG.mesh && tip > 0.3) JUG.mesh.visible = false;
        if (!FL.stream) { const m = new THREE.MeshBasicMaterial({ color: 0xdde9f2, transparent: true, opacity: 0.5, depthWrite: false }); mats.push(m);
          const sg = new THREE.CylinderGeometry(0.0035, 0.0055, 1, 10, 1, true); sg.translate(0, -0.5, 0);
          FL.stream = new THREE.Mesh(sg, m); FL.stream.renderOrder = 2; world.add(FL.stream); }
        const pouring = t > JUGFLY.tip - 0.05 && t < JUGFLY.hold + 0.1;
        FL.stream.visible = pouring;
        if (pouring) { _flB.set(0, F.base + F.h, 0).applyQuaternion(g.quaternion).add(g.position).addScaledVector(dir, -0.03);
          const len = Math.max(0.01, _flB.y - BOWLFIT.y); FL.stream.position.copy(_flB); FL.stream.scale.set(1, len, 1); }
        return;
      }
      if (F.name === 'lighter') {
        const cd = things.candle2; let wick = new THREE.Vector3(ON_CLOTH.candle2.x, CLOTH_Y + 0.08, ON_CLOTH.candle2.z);
        if (cd && cd.userData.model) { cd.updateWorldMatrix(true, true); const b2 = new THREE.Box3().setFromObject(cd.userData.model); wick.set((b2.min.x + b2.max.x) / 2, b2.max.y, (b2.min.z + b2.max.z) / 2); }
        /* (it stands BESIDE the candle as he sees it, on the side it comes from, not between him and the candle: photographed
           30 Nov from his place, held toward him it hid the candle's top) */
        const toMe = new THREE.Vector3(STATION.room.at.x - wick.x, 0, STATION.room.at.z - wick.z).normalize(), dir = new THREE.Vector3(toMe.z, 0, -toMe.x);
        if (dir.dot(new THREE.Vector3(F.p0.x - wick.x, 0, F.p0.z - wick.z)) < 0) dir.negate();
        /* (stood just aside of the wick on its own side, its top a little under the wick and leaning in, so its flame is at the
           wick: photographed 30 Nov, its top set over the wick stood it like a cap on the candle) */
        /* (5.5 cm out, clear of the candle's 3 cm radius: photographed against its side at 3) */
        const stand = wick.clone().addScaledVector(dir, 0.055); stand.y = wick.y - 0.02 - F.h - F.base;
        let pos, lean = 0;
        if (t < LITFLY.at) { pos = arc(F.p0, stand, t / LITFLY.at, 0.1); lean = smo(c01(t / LITFLY.at)); }
        else if (t < LITFLY.off) { pos = stand; lean = 1; }
        else if (t < LITFLY.home) { pos = arc(stand, F.p0, (t - LITFLY.off) / (LITFLY.home - LITFLY.off), 0.08); lean = 1 - smo(c01((t - LITFLY.off) / (LITFLY.home - LITFLY.off))); }
        else { flLand(); return; }
        g.position.copy(pos);
        _flX.set(dir.z, 0, -dir.x); _flQ.setFromAxisAngle(_flX, -0.5 * lean);
        g.quaternion.copy(F.q0).premultiply(_flQ); g.updateMatrixWorld(true);
        /* (its flame: a small light at its top from the click until it goes back) */
        /* (a small bright core in a warm glow, as the candles' own flames: photographed 30 Nov, one faint glow read as nothing) */
        if (!FL.flame) { const mk = (c, o) => { const m = new THREE.SpriteMaterial({ map: softDot(), color: c, opacity: o, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m); return new THREE.Sprite(m); };
          FL.flame = new THREE.Group(); const core = mk(0xfff0c0, 1), glow = mk(0xff9a40, 0.7); core.scale.set(0.012, 0.026, 1); glow.scale.set(0.05, 0.07, 1);
          core.renderOrder = 5; glow.renderOrder = 4; FL.flame.add(glow, core); world.add(FL.flame); }
        const on = t > LITFLY.at - 0.15 && t < LITFLY.off;
        FL.flame.visible = on;
        /* (its flame leans out from its top to the wick while it is held there: a lighter's flame is lit beside the wick and
           tipped to it) */
        if (on) { _flB.set(0, F.base + F.h + 0.012, 0).applyQuaternion(g.quaternion).add(g.position);
          _flA.copy(wick); _flA.y += 0.008; FL.flame.position.lerpVectors(_flB, _flA, 0.65 * lean); }
      }
    }
    /* every frame, the films' too: the flights, and the two carried things (never drawn under a film) */
    function flTick(wdt, st) {
      flFlyTick(wdt);
      const H = fapi(), cine = st === 'cine', at = H && H.floatAt;
      /* (under a film, nothing is floated: the two things are hidden and the film draws its own) */
      if (brk.held) { FL.bowlK = 1; if (cine) brk.held.visible = false; else if (at && at.bowl) { flShow(brk.held, at.bowl, FL.bowlK, 0.24, BOWL_S);
        /* (R67: the bowl tips as the seesaw tips, the right side down for its right side down; level again when no event is on) */
        const want = brk.on && kit && kit.eventActive && kit.eventActive() ? (brk.tilt || 0) : 0;
        brk.roll = (brk.roll || 0) + (want - (brk.roll || 0)) * Math.min(1, (wdt || 0) * 12);
        brk.held.rotation.z = -BRK.roll * brk.roll; brk.held.position.x += BRK.slide * brk.roll; } }
      if (phone5.g) { FL.phoneK = Math.min(1, FL.phoneK + wdt / 0.5); if (cine) phone5.g.visible = false; else if (at && at.handPhone) flShow(phone5.g, at.handPhone, FL.phoneK, 0, 0); }
    }
    function breakingBegin() {
      lookAt0(LOOK_OF.breaking); seatHim(STATION.room.at, Object.assign({}, KNEEL, { startYaw: STATION.room.at.ry, get pitch() { return -0.95; } }));
      warm('breaking');
      if (things.holyBowl) things.holyBowl.visible = true;
      if (WORLD.candleLit) WORLD.candleLit('candle2', true);
      Object.assign(brk, { i: 0, retook: false, shares: [], spills: 0, on: true, tense: new Set(), shk: { t: -1, dy: 0, dx: 0 } });
      holdBowl(true);
      if (kit.lens) kit.lens(isNarrow() ? 50 : 44, { secs: 0.6 });
      if (kit.vision) { kit.vision(true); kit.vision({ lock: true, why: W.visionHeld }); }
      /* (R77: the chant begins with the seesaw, surge 0's own start: surge(), onBegin) */
      peopleRest('breaking', 0.4);
      gaze(cast.grace, null, { secs: 0.6 }); gaze(cast.marcus, [HER.grace.x, 1.0, HER.grace.z], { secs: 0.8 });
      objectiveFor({ complete: false });
      const run = play.run; after(0.4, () => { if (live(run)) surge(0, false); });
    }
    /* R95 (2 Dec 2026, Chad: "during the mini game, have some player voicelines to add tension to the game. Like 'the holy water
       bowl, it's shaking.. ' , 'why is it so hard to balance it' etc"): his four lines over the seesaw, each once a run, his
       thoughts while the chant goes on (the line queue waits for any live voice: v5.30): the first surge's first tip toward
       the edge, the second surge's first flip, the third surge's start, and its first tip toward the edge */
    const TENSE5 = { tip: 0.6 };
    function tense(key) { if (!brk.tense || brk.tense.has(key)) return; brk.tense.add(key); say(key); }
    /* R96 (2 Dec 2026, Chad: "Whenever the seesaw changes direction, add a screen shake effect and add small damage to
       awareness"): each flip shakes the picture for a third of a second (the look, laid on as deltas and taken off again
       every frame: v11.1, so his own look stays his) and costs 1 Awareness (a minigame's price, paid on the spot through
       evCut: v9.3) */
    const SHAKE5 = { amp: 0.016, decay: 0.09, secs: 0.34 };
    function flipShake5(stop) {
      const S0 = brk.shk; if (!S0) return;
      yaw.rotation.y -= S0.dy; pitch.rotation.x -= S0.dx; S0.dy = 0; S0.dx = 0;
      if (stop) { S0.t = -1; return; }
      const e = wallNow() - S0.t; if (!(S0.t >= 0 && e >= 0 && e < SHAKE5.secs)) return;
      const a = SHAKE5.amp * Math.exp(-e / SHAKE5.decay);
      S0.dy = a * Math.sin(e * 90); S0.dx = 0.7 * a * Math.sin(e * 67 + 1.3);
      yaw.rotation.y += S0.dy; pitch.rotation.x += S0.dx;
    }
    function surge(i, again) {
      if (phase !== 'breaking' || !kit || !kit.event) return;
      brk.i = i; const run = play.run, first = i === 0 && !again;
      kit.event({ kind: 'seesaw', label: W.evStillTitle, brief: first ? (TOUCHY ? W.evStillTouch : W.evStillKey) : undefined,
        prompt: W.evStillTitle,
        secs: SURGE[i], band: BRK.band, push0: BRK.push0[i], push1: BRK.push1[i], tap: BRK.tap, wrong: BRK.wrong,
        flipGap0: BRK.flip0[i], flipGap1: BRK.flip1[i], flipTo0: BRK.to0[i], flipTo1: BRK.to1[i], grace: brk.retook ? Infinity : BRK.grace, pass: 0.5, seed: 31 + i * 7 + (again ? 3 : 0), lead: 0.8,
        /* (R110, his idea 6: each good tap answered by the brass bowl's own soft ring, a little higher as it comes level, and a
           burst of gold light at the tapped end: the engine's seesaw `good`) */
        good: { sound: 'u51brass', vol: 0.22 },
        onBegin: () => { if (!live(run)) return; RATANA.stanza(i); RATANA.swell(true); sfx5('u51tremor', 0.45); if (kit.tremble) kit.tremble(0.35, { secs: 0.5 });
          if (i === 2) after(1.6, () => { if (live(run)) tense('zv51s3'); }); },   // (R95) "It's pushing back against me."
        onTilt: (a) => { brk.tilt = a; if (kit.tremble) kit.tremble(0.15 + 0.55 * Math.min(1, Math.abs(a)), { secs: 0.15 }); brk.drift = Math.abs(a);
          flipShake5(false);                                                                      // (R96: the flip's shake, frame by frame)
          if (Math.abs(a) > TENSE5.tip) { if (i === 0) tense('zv51s1'); else if (i === 2) tense('zv51s4'); } },   // (R95) the bowl shaking; "Steady. Keep it still."
        onFlip: () => { sfx5('u51tremor', 0.4 + 0.08 * i); sfx5('u51whoosh', 0.3);
          if (brk.shk) brk.shk.t = wallNow(); kit.award('awareness', -1, { minigame: true });   // (R96) the shake, and a little Awareness
          if (i === 1) tense('zv51s2'); }                                                        // (R95) "Why is it so hard to balance it?"
      }).then(r => {
        flipShake5(true);                                                                         // (R96: no shake left laid on the look)
        if (!live(run) || !r || r.aborted) return;
        RATANA.swell(false); if (kit.tremble) kit.tremble(0, { secs: 0.6 });
        if (!r.ok && r.score === 0 && !brk.retook && !r.skipped && r.t < SURGE[i] - 0.05) { spill(i); return; }
        brk.shares.push(r.score);
        kit.award('awareness', Math.round(1 + 2 * r.score), { minigame: true });
        if (i < SURGE.length - 1) flick(i, () => surge(i + 1, false));
        else breakingDone();
      });
    }
    /* out of the ring too long: the spill, his teacher's hand, "Slowly. Again.", the surge once more */
    function spill(i) {
      const run = play.run; brk.retook = true; brk.spills++;
      RATANA.stop(0.5);                                         // (R77: he stops his chant to speak; the surge again is his stanza again)
      sfx5('u51spill', 0.6); kit.award('sanity', -4, { minigame: true });
      if (kit.flash) kit.flash({ color: 'rgba(170,190,210,0.18)', secs: 0.4 });
      gaze(cast.pho, 'lens', { secs: 0.5 }); say('ph51s1');
      andThen(() => { if (live(run)) after(0.6, () => { if (live(run)) surge(i, true); }); });
    }
    /* BETWEEN THE SURGES: the fan dipped and flicked over Grace and the packet (heard, and his eyes on her; since R82 no arm
       of his drawn doing it), and the red line frays */
    function flick(i, next) {
      const run = play.run, P = cast.pho;
      sfx5('u51dip', 0.55, panTo(HER.pho.x, HER.pho.z));
      /* (R82, 1 Dec 2026: "there is a part where grandmaster pho is doing things with his arms and hands and it is all mangled
         up": the flick was his seated cheer (Sit_Cheer_with_Left_Hand), a take made for another gesture, its arm and hand
         thrown up and twisted. No take of his flicks a fan, and R17 rules it: a hand that cannot be shown right is not shown.
         He stays at rest, his eyes on her; the dip, the flick and the red line fraying carry it) */
      gaze(P, [HER.grace.x, 0.9, HER.grace.z], { secs: 0.5 });
      after(1.2, () => { if (!live(run)) return; sfx5('u51flick', 0.6, panTo(HER.grace.x, HER.grace.z)); sfx5('u51fray', 0.45, panTo(HER.grace.x, HER.grace.z));
        fx.fray = Math.min(1, fx.fray + 0.34); });
      after(BRK.gap, () => { if (live(run)) { gazeRest(P); next(); } });
    }
    function breakingDone() {
      const run = play.run; brk.on = false;
      const share = brk.shares.length ? brk.shares.reduce((a, b) => a + b, 0) / brk.shares.length : 0;
      if (brk.spills === 0) kit.award('sanity', 3, { minigame: true });
      brk.share = +share.toFixed(3);
      RATANA.stop(1.2);                                        // (R77: the chant ends as the seesaw does: its last refrain is the last surge's)
      book('night');
      after(0.3, () => { if (!live(run)) return; holdBowl(false); if (kit.lens) kit.lens(null, { secs: 0.3 }); if (kit.vision) { kit.vision(null); kit.vision(false); }
        film('cord', () => film('home', () => { worldPhase('night'); nightBegin([]); })); });
    }

    /* ================================================================ PLAY III · THREE O'CLOCK · THE PRESSURE WALK (8.3)
       He wakes in bed (the film of home leaves him lying there: STATION.night.bed). "Something is pressing on your head. Get
       up." (a press). "Get to your phone." (marked from the moment it is the goal). THE PRESSURE, 0 to 1, comes in WAVES, one
       every 7 to 9 s (up by 0.15 over 1.5 s, then back a little); it presses harder while he moves and while Spirit Vision is
       open, and eases slowly while he stands still. SEEN (kit.press: the picture pressed in from every edge, the colour
       draining there), FELT (kit.pulse: the heart on the HUD and the phone's buzz, 70 to 140 a minute) and HEARD (kit.hush:
       the world's sound closing down to his blood and his breath; M6's three layers entering at 0.2, 0.5 and 0.8; the
       tinnitus over 0.6). His steps slow as it rises. TOLD ONCE, plainly (a caption, no timer). NEVER A FAIL: at full
       pressure he sinks to one knee for two seconds and it falls back to 0.7. At the bedroom door the strongest wave forces
       Spirit Vision open for four seconds: his own footsteps red from the front door to his bed, thin red threads coming in
       under the front door and through the glass and following them. What he meets, each with its reason: the glass of
       water on his bedside trembling with each wave; the pictures in the passage tapping the wall; the glass doors ticking
       as if pressed from outside; the bottle of holy water on his altar trembling. At the table he picks up his phone: 3:03,
       his teacher's name. The decision */
    const PR = { up: 0.018, look: 0.03, ease: 0.035, floor: 0.12, waveUp: 0.15, waveRise: 1.5, waveKeep: 0.33, gap: [7, 9], knee: 2.0, after: 0.7, slow: 0.6 };
    /* R105 (Chad, 2 Dec 2026: "During the playable scene where objective says something is pressing on the head, make that
       vignette effect red, and pulsing more strongly while sanity is slowly dropping"): the pressure's closing edge RED
       (kit.press `tint`, a deep blood red, the band inside it reddened), every heartbeat pressing it in harder (`beat`, the
       share of the pressure a beat adds) and flaring it brighter (`flare`), both growing with the share of his sanity the
       night has taken (`full` points: all of it); and the night TAKING it, slowly: the engine's own bleed (kit.hurt, its red
       frame left off: the edge is the red), PRESSAN.base + PRESSAN.k x the pressure a second (a little less while he is
       still in bed), never under PRESSAN.floor (never a fail: v7.4), never under the decision (v11.4) */
    const PRESSRED = { tint: [0.55, 0.035, 0.03], beat0: 0.3, beatK: 0.5, flare0: 0.6, flareK: 1.0, full: 18 };
    const PRESSAN = { base: 0.12, k: 0.3, bed: 0.6, floor: 25 };
    const night5 = { p: 0, waves: [], nextWave: 0, kneeT: 0, tipSaid: false, forced: 0, said: new Set(), last: null, getUpT: 0, from: null, moving: 0, seed: 0x5101, waveN: 0, ask: false, san0: null, rate: 0 };
    function nRand() { night5.seed = (night5.seed + 0x6D2B79F5) | 0; let t = night5.seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    function nightBegin(found) {
      play.found = new Set(found); lookAt0(LOOK_OF.night); warm('night');
      /* (R81: the room's, the breaking's and their three films' let go: M2, M3, M4's loop and end, M5, the chant, the lines) */
      letGoBefore('night', [filmKeepsake, filmCord, filmHome].flatMap(cuesIn).concat(WARM.room, WARM.breaking, linesOf('room'), linesOf('breaking'),
        AMB5.room.list.map(x => x[0]), AMB5.breaking.list.map(x => x[0]), ['u51bflat', 'u51m2room', 'u51m3pull', 'u51m4loop', 'u51lap']));
      if (night5.rate && kit && kit.hurt) kit.hurt(null);
      Object.assign(night5, { p: found.includes('u') ? 0.3 : 0.18, waves: [], nextWave: dayClock.t + 2.5, kneeT: 0, tipSaid: found.includes('u'), forced: 0, said: new Set(), last: null, getUpT: 0, from: null, moving: 0, seed: 0x5101, waveN: 0, ask: false, san0: null, rate: 0 });
      if (WORLD.bedDoor) WORLD.bedDoor(1);
      /* (his oven's clock at three in the morning: it read the evening's 11:52 all night, FILMS-2's finding, 30 Nov; the
         decision's 3:03 is his phone's, a minute or two on from here) */
      if (WORLD.ovenClock) WORLD.ovenClock('3:01');
      if (WORLD.bedClock) WORLD.bedClock('3:00');   // (R99: his bedside clock reads three on a Continue too)
      if (kit && kit.vision) { kit.vision(null); kit.vision(false); }
      footSet(found.includes('f') ? 1 : 0);
      if (found.includes('u')) { unseat(); if (kit.pose) kit.pose('standing', { secs: 0.05 }); const a = STATION.night.at; yaw.position.set(a.x, yaw.position.y, a.z); yaw.rotation.y = a.ry; pitch.rotation.x = -0.05; }
      else seatHim(STATION.night.bed, LIE);
      if (kit.pulse) kit.pulse({ bpm: 82, secs: 2, sound: 'u51heart', vol: 0.5 });
      /* R103 (Chad, 2 Dec 2026: "at the end of the cutscene, shouldnt there be some groaning sound from the player or
         something to show that hes having a headache? Or play that at the start of the playable scene after that cutscene
         ends. You decide which is better"): HERE, as play begins, where the pressure is first SEEN (its red edge closing in,
         his heart on the monitor), so the groan lands on its cause (v13.0); the film's last seconds keep their silence and
         the clock. Each time the night begins with him in bed (a Continue too); the order to get up after it (v21.21) */
      if (!found.includes('u')) { play.busy = true; if (kit.objective) kit.objective(null); if (kit.waypoint) kit.waypoint(null);   // (no order on screen while he groans: v21.21)
        say('zv51n0'); andThen(() => { play.busy = false; objectiveFor({ complete: false }); }); }
      else objectiveFor({ complete: false });
    }
    function getUp() {
      if (phase !== 'night' || play.busy || play.found.has('u')) return false;
      play.busy = true; const run = play.run, a = STATION.night.at;
      night5.getUpT = 1.4; night5.from = { x: myX(), z: myZ(), ry: yaw.rotation.y, pitch: pitch.rotation.x };
      unseat(); if (kit.pose) kit.pose('standing', { secs: 1.4 }); if (kit.root) kit.root(true);
      sfx5('u51floor', 0.5);
      after(1.5, () => { if (!live(run)) return; if (kit.root) kit.root(false); play.busy = false; got('u'); objectiveFor({ complete: false });
        night5.nextWave = Math.min(night5.nextWave, dayClock.t + 1.5); });
      return true;
    }
    /* the rise from the bed to where he stands (eased on the wall clock), the look turned to the bedroom door */
    function getUpTick(wdt) {
      if (!(night5.getUpT > 0) || !night5.from) return;
      night5.getUpT = Math.max(0, night5.getUpT - wdt); const k = smo(1 - night5.getUpT / 1.4), F = night5.from, a = STATION.night.at;
      yaw.position.x = lp(F.x, a.x, k); yaw.position.z = lp(F.z, a.z, k);
      yaw.rotation.y = F.ry + angTo(F.ry, a.ry) * k; pitch.rotation.x = lp(F.pitch, -0.05, k);
      if (night5.getUpT === 0) night5.from = null;
    }
    /* THE GLASS SHOWN TO HIM (R63, 1 Dec 2026: "it is too hard to find the objective that is in the window reflection, maybe
       auto turn the camera there? Whats the best way"). Her reflection is in the window at his right, 80 degrees round from
       where he looks at her: the one look of the four that is not on a person. So the first time the looks are live his view
       is turned to it FOR him (1.4 s, eased on the wall clock, as getting up turns it to the bedroom door), the mark under his
       aim; and once more if it is the last look left and 15 s go by without it. The press is still his (v21.9); a finger on
       the screen while it turns takes the view back at once */
    const GLASSTURN = { secs: 1.4, wait: 0.9, again: 15 };
    const glass5 = { n: 0, t: 0, wait: 0, from: null, idle: 0, lastLooks: -1 };
    function glassTurnTick(wdt) {
      if (phase !== 'room' || play.found.has('g')) { glass5.t = 0; glass5.from = null; glass5.wait = 0; return; }
      const live = lookLive('g')();
      if (glass5.t > 0 && glass5.from) {
        const F = glass5.from;
        /* (a look of his own since the last frame, by a finger or the mouse, takes the view back: what stands is not what
           was written) */
        const moved = F.setRy != null && (Math.abs(angTo(F.setRy, yaw.rotation.y)) > 0.003 || Math.abs(F.setPitch - pitch.rotation.x) > 0.003);
        if (!live || moved) { glass5.t = 0; glass5.from = null; return; }
        glass5.t = Math.max(0, glass5.t - wdt); const k = smo(1 - glass5.t / GLASSTURN.secs);
        yaw.rotation.y = F.ry + angTo(F.ry, F.toRy) * k; pitch.rotation.x = lp(F.pitch, F.toPitch, k);
        F.setRy = yaw.rotation.y; F.setPitch = pitch.rotation.x;
        if (glass5.t === 0) glass5.from = null;
        return;
      }
      if (!live) { glass5.wait = 0; return; }
      const n = looksFound(); if (n !== glass5.lastLooks) { glass5.lastLooks = n; glass5.idle = 0; } else glass5.idle += wdt;
      const want = glass5.n === 0 || (glass5.n === 1 && n === LOOKS.length - 1 && glass5.idle > GLASSTURN.again);
      if (!want) return;
      glass5.wait += wdt; if (glass5.wait < GLASSTURN.wait) return;
      glass5.wait = 0; glass5.n++;
      camera.getWorldPosition(_hv); const g = SPOT.glass, dx = g.x - _hv.x, dz = g.z - _hv.z, dy = g.y - _hv.y;
      glass5.from = { ry: yaw.rotation.y, pitch: pitch.rotation.x, toRy: Math.atan2(-dx, -dz), toPitch: Math.max(-0.5, Math.min(0.4, Math.atan2(dy, Math.hypot(dx, dz)))), setRy: null, setPitch: 0 };
      glass5.t = GLASSTURN.secs;
    }
    /* a wave: up by 0.15 over 1.5 s, then back a third of it (a stronger one at the bedroom door) */
    function waveAt(k) { night5.waves.push({ t: 0, k }); night5.waveN++; waveMeets(); }
    function waveVal(w) { const r = PR.waveRise; return w.t < r ? smo(w.t / r) : PR.waveKeep + (1 - PR.waveKeep) * Math.exp(-(w.t - r) / 1.2); }
    let lastPos = null;
    function pressureTick(wdt) {
      if (phase !== 'night' && phase !== 'ask') { lastPos = null; if (night5.rate) { night5.rate = 0; if (kit && kit.hurt) kit.hurt(null); } return; }
      const asking = phase === 'ask';
      /* how much he moved this frame (and his steps slowed by the pressure: the walk is the engine's, so the step is taken
         back by the share the pressure asks, along the line he just walked, which he has already been through) */
      const x = myX(), z = myZ();
      if (lastPos && phase === 'night' && !(night5.getUpT > 0) && !seated) {
        const dx = x - lastPos.x, dz = z - lastPos.z, d = Math.hypot(dx, dz);
        const f = 1 - PR.slow * night5.p;
        if (d > 1e-5 && d < 0.6 && f < 1) { yaw.position.x = lastPos.x + dx * f; yaw.position.z = lastPos.z + dz * f; }
        night5.moving = d / Math.max(1e-3, wdt);
      } else night5.moving = 0;
      lastPos = { x: yaw.position.x, z: yaw.position.z };
      const up = play.found.has('u');
      if (!asking) {
        /* the waves, on the chapter's clock */
        if (dayClock.t >= night5.nextWave) { night5.nextWave = dayClock.t + PR.gap[0] + (PR.gap[1] - PR.gap[0]) * nRand(); waveAt(PR.waveUp); }
        const moving = night5.moving > 0.25, look = visOpen();
        let base = night5.p - night5.waves.reduce((s, w) => s + w.k * waveVal(w), 0);
        if (night5.kneeT > 0) { night5.kneeT = Math.max(0, night5.kneeT - wdt); if (night5.kneeT === 0) kneeUp(); }
        else base += ((moving ? PR.up : 0) + (look ? PR.look : 0) - (!moving && !look ? PR.ease : 0)) * wdt * (up ? 1 : 0.4);
        base = Math.max(PR.floor, Math.min(1.2, base));
        for (const w of night5.waves) w.t += wdt;
        /* a wave's rise spent, what it keeps goes into the base */
        night5.waves = night5.waves.filter(w => { if (w.t > PR.waveRise + 5) { base += w.k * PR.waveKeep; return false; } return true; });
        night5.p = Math.min(1, base + night5.waves.reduce((s, w) => s + w.k * waveVal(w), 0));
        if (night5.p >= 0.999 && !(night5.kneeT > 0) && up && !(night5.getUpT > 0)) kneeDown();
        if (up && !night5.tipSaid && night5.waveN >= 1 && !lineBusy()) { night5.tipSaid = true; if (kit.captions) kit.captions([{ at: 0, end: 7, text: W.tipPress, sub: '' }]); }
      }
      /* SEEN, FELT, HEARD (nothing presses under a panel: v11.4 — at the decision it stands where it was, no waves) */
      const p = night5.p;
      /* (R105: how much of his sanity the night has taken since it began, 0 to 1 over PRESSRED.full points) */
      const san = kit.stat ? kit.stat('sanity') : null;
      if (night5.san0 == null && san != null) night5.san0 = san;
      const drop = san != null && night5.san0 != null ? Math.max(0, Math.min(1, (night5.san0 - san) / PRESSRED.full)) : 0;
      if (kit.press) kit.press(p, { secs: 0.12, tint: PRESSRED.tint, beat: PRESSRED.beat0 + PRESSRED.beatK * drop, flare: PRESSRED.flare0 + PRESSRED.flareK * drop });
      /* (the bleed set only when its rate changes by a twentieth: each call starts the engine's bleed clock again) */
      if (kit.hurt) { const r = !asking && san != null && san > PRESSAN.floor ? (PRESSAN.base + PRESSAN.k * p) * (up ? 1 : PRESSAN.bed) : 0, rq = Math.round(r * 20) / 20;
        if (rq !== night5.rate) { night5.rate = rq; kit.hurt(rq > 0 ? { perSec: rq, frame: false } : null); } }
      if (kit.pulse) kit.pulse({ bpm: 70 + 70 * p, secs: 1.5, erratic: p > 0.8 ? 0.25 : 0, sound: 'u51heart', vol: 0.35 + 0.3 * p });
      if (kit.hush) kit.hush(Math.min(0.85, p * 0.95), { secs: 0.25, floor: 1 - 0.45 * p });
      if (kit.lens) kit.lens(72 - 10 * p, { secs: 0.3 });
    }
    /* full pressure: down on one knee for two seconds, and it falls back to 0.7 (never a fail: v7.4) */
    function kneeDown() {
      night5.kneeT = PR.knee; sfx5('u51knee', 0.7);
      if (kit.pose) kit.pose('lying', { y: 0.95, yaw: yaw.rotation.y, span: 3.2, pitchLo: -0.9, pitchHi: 0.6, secs: 0.5 });
      if (kit.root) kit.root(true);
      if (kit.buzz) kit.buzz([40, 60, 40]);
    }
    function kneeUp() {
      night5.p = PR.after; night5.waves = [];
      if (kit.pose) kit.pose('standing', { secs: 0.9 });
      if (kit.root && !seated) kit.root(false);
    }
    /* WHAT HE MEETS, with each wave (and once each, his thought: "Like my head was in a vice." after he is up; "Not a
       headache..." in the passage; "The water I brought home was shaking." where the bottle is) */
    const shake = new Map();
    function shakeThing(o, k, secs = 1.6) { if (!o) return; const s = shake.get(o) || { t: 0, k: 0, base: o.position.clone(), rot: o.rotation.clone() }; s.t = secs; s.k = Math.max(s.k, k); shake.set(o, s); }
    function shakeTick(wdt, t) {
      for (const [o, s] of shake) { s.t = Math.max(0, s.t - wdt);
        const a = s.k * (s.t / 1.6);
        o.position.set(s.base.x + Math.sin(t * 61) * 0.0025 * a, s.base.y + Math.abs(Math.sin(t * 47)) * 0.0015 * a, s.base.z + Math.cos(t * 53) * 0.0025 * a);
        o.rotation.set(s.rot.x + Math.sin(t * 37) * 0.02 * a, s.rot.y, s.rot.z + Math.cos(t * 41) * 0.02 * a);
        if (s.t === 0) { o.position.copy(s.base); o.rotation.copy(s.rot); shake.delete(o); } }
    }
    function waveMeets() {
      if (phase !== 'night') return;
      sfx5('u51wave', 0.55);
      const x = myX(), z = myZ(), up = play.found.has('u');
      if (x > BED.x0 - 0.3) { shakeThing(things.bedGlass, 1); sfx5('u51glass', 0.5, panTo(things.bedGlass ? things.bedGlass.position.x : x, things.bedGlass ? things.bedGlass.position.z : z)); }
      if (Math.abs(x - (PASS.x0 + PASS.x1) / 2) < 3.2) { shakeThing(things.frame0, 1.4); shakeThing(things.frame1, 1.4); sfx5('u51frames', 0.5, panTo((PASS.x0 + PASS.x1) / 2, PASS.z1)); }
      if (x < LIV.x1 + 1.5) { sfx5(night5.waveN % 2 ? 'u51gtick1' : 'u51gtick2', 0.55, panTo(x + (nRand() - 0.5) * 3, LIV.z1)); }
      if (distTo(HIS.altar.x, HIS.altar.z) < 5.2 && things.bottle && things.bottle.visible) { shakeThing(things.bottle, 1.6, 2.2); sfx5('u51bottle', 0.6, panTo(HIS.altar.x, HIS.altar.z)); }
      if (!up || lineBusy()) return;
      if (!night5.said.has('n1')) { night5.said.add('n1'); say('zv51n1'); }
      else if (!night5.said.has('n2') && x > PASS.x0 - 0.8 && x < PASS.x1 + 0.3) { night5.said.add('n2'); say('zv51n2'); }
      else if (!night5.said.has('n3') && distTo(HIS.altar.x, HIS.altar.z) < 5.2 && things.bottle && things.bottle.visible) { night5.said.add('n3'); say('zv51n3'); }
    }
    /* THE BEAT NEVER LEFT TO CHANCE (v21.17): at the bedroom door, the strongest wave, and Spirit Vision forced open for four
       seconds: his footsteps lit red from the front door in, a few at a time, and the threads coming in after them */
    function doorTick(wdt) {
      if (phase !== 'night' || !play.found.has('u')) return;
      if (night5.forced > 0) {
        night5.forced = Math.max(0, night5.forced - wdt);
        if (night5.forced === 0) { if (kit.vision) { kit.vision(null); kit.vision(false); } }
        return;
      }
      if (play.found.has('f') || night5.kneeT > 0) return;
      if (Math.hypot(myX() - SPOT.bedDoor.x, myZ() - SPOT.bedDoor.z) > 1.05) return;
      night5.forced = 4.0; got('f');
      waveAt(0.26);
      if (kit.vision) { kit.vision(true); kit.vision({ lock: true, why: W.visionHeld }); }
      sfx5('u51vison', 1.0); footSet(0); fx.footRun = 0;
      lineQ.length = 0; say('zv51n4');
    }
    /* the footsteps (FILMPLACE.steps, the film of home's own walk) and the threads, in Spirit Vision only */
    const FOOT = FILMPLACE.steps;
    { const fg = new THREE.CircleGeometry(1, 16); fg.rotateX(-Math.PI / 2);
      for (let i = 0; i < FOOT.length; i++) {
        const [x, z] = FOOT[i], [x2, z2] = FOOT[Math.min(FOOT.length - 1, i + 1)], [x0, z0] = FOOT[Math.max(0, i - 1)];
        const ang = Math.atan2(x2 - x0, z2 - z0), side = (i % 2 ? 1 : -1) * 0.1;
        const m = new THREE.Mesh(fg, new THREE.MeshBasicMaterial()); m.scale.set(0.05, 1, 0.12);
        m.position.set(x + Math.cos(ang) * side, 0.012, z - Math.sin(ang) * side); m.rotation.y = ang; m.frustumCulled = false; world.add(m);
        fx.foot.push({ m, sp: ctx.spirit ? ctx.spirit(m, { color: RED, fill: 1.1, rim: 0.4, flicker: 0.2, xray: 0.8 }) : null, k: 0 }); }
      const TH = [[[HIS.door.x, -2.45], [HX - 3.4, -1.6], [HX - 3.2, -0.6]], [[HIS.door.x + 0.3, -2.45], [HX - 2.6, -1.2], [HX - 2.0, -0.1]],
                  [[HX - 1.4, LIV.z1 - 0.05], [HX - 0.9, 1.1], [HX - 0.8, 0.2]], [[HX + 1.0, LIV.z1 - 0.05], [HX + 1.3, 1.6], [HX + 1.4, 0.8]],
                  [[HX + 5.6, BED.z1 - 0.05], [HX + 5.4, 1.6], [HX + 5.6, 0.7]], [[HX + 2.0, LIV.z1 - 0.05], [HX + 2.5, 1.5], [HX + 2.6, 0.95]]];
      for (const T of TH) { const c = new THREE.CatmullRomCurve3(T.map(([x, z]) => new THREE.Vector3(x, 0.02, z)));
        const g = new THREE.TubeGeometry(c, 24, 0.0045, 5, false), m = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); m.frustumCulled = false; world.add(m);
        g.setDrawRange(0, 0); fx.threads.push({ m, g, n: g.index ? g.index.count : g.attributes.position.count, k: 0, sp: ctx.spirit ? ctx.spirit(m, { color: RED, fill: 0.6, rim: 1.2, flicker: 0.35, xray: 0.6 }) : null }); } }
    function footSet(k) { for (const f of fx.foot) f.k = k; for (const t of fx.threads) t.k = k; }
    function footTick(wdt, t) {
      const show = phase === 'night' || phase === 'ask';
      for (const f of fx.foot) f.m.visible = show;
      for (const th of fx.threads) th.m.visible = show;
      if (!show) return;
      if (night5.forced > 0 || play.found.has('f')) fx.footRun = (fx.footRun || 0) + wdt;
      const run = fx.footRun || 0;
      fx.foot.forEach((f, i) => { const want = run > 0 ? c01((run - i * 0.22) / 0.35) : f.k; f.k = Math.max(f.k, want);
        if (f.sp) f.sp.set('uAlpha', f.k * (0.75 + 0.25 * Math.sin(t * 2.0 + i))); });
      for (const th of fx.threads) { const want = run > 0 ? c01((run - 0.8) / 3.0) : th.k; th.k = Math.max(th.k, want);
        th.g.setDrawRange(0, Math.floor(th.n * th.k / 6) * 6); if (th.sp) th.sp.set('uAlpha', 0.8 * th.k); }
    }
    /* the phone picked up (a press), its screen in his hand: 3:03, his teacher's name; the decision */
    function atPhone() {
      if (phase !== 'night' || play.busy || !play.found.has('u') || night5.kneeT > 0) return false;
      sfx5('u51phoneup', 0.6);
      if (things.hisPhone) things.hisPhone.visible = false;
      holdPhone(true);
      book('ask'); askBegin();
      return true;
    }
    const phone5 = { g: null };
    /* (the lab's: the decision held back, so the phone's 2.2 s before it can be photographed on a slow machine) */
    const LAB = { noDecide: false };
    function holdPhone(on) {
      if (!kit || !kit.hold) return;
      if (!on) { if (phone5.g) { const g = phone5.g; phone5.g = null; flPutAway(g); } if (things.hisPhone) things.hisPhone.visible = true; return; }
      if (phone5.g) return;
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#070b12'; x.fillRect(0, 0, 256, 512);
      x.fillStyle = '#dfe8f4'; x.textAlign = 'center'; x.font = '300 74px sans-serif'; x.fillText('3:03', 128, 150);
      x.font = '22px sans-serif'; x.fillStyle = '#9fb0c6'; x.fillText('Grandmaster Pho', 128, 300);
      x.fillStyle = '#2f9e5a'; x.beginPath(); x.arc(128, 420, 34, 0, Math.PI * 2); x.fill();
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(tx);
      const sm = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }); mats.push(sm);
      const g = new THREE.Group(), body = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.136), sm); g.add(body);
      /* (R110, Chad's idea 1, "his phone's light on him at 3 AM": the screen's cold light blooming round it in the dark as he
         holds it, drawn first and behind it so the screen itself stays sharp) */
      { const gm = new THREE.SpriteMaterial({ map: glowTex, color: 0x9cc4ff, transparent: true, opacity: 0.38, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false });
        mats.push(gm); const gs = new THREE.Sprite(gm); gs.name = "his phone's light (R110)"; gs.scale.set(0.34, 0.42, 1); gs.position.set(0, 0, -0.004); gs.renderOrder = -1; gs.frustumCulled = false; g.add(gs); }
      if (things.hisPhone && things.hisPhone.userData.model) { const m = things.hisPhone.userData.model.clone(true); m.traverse(q => { if (q.isMesh) q.frustumCulled = false; });
        /* (its screen toward him and its top up, and the lit screen laid just in front of the model's own glass, sized to it:
           photographed 30 Nov, the model's glass stood in front of the lit screen and it read as the phone's black back,
           upside down) */
        m.rotation.set(Math.PI / 2, Math.PI, 0); g.add(m); m.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(m); m.position.z -= bb.max.z; body.position.z = 0.0015;
        const bw = bb.max.x - bb.min.x, bh = bb.max.y - bb.min.y; if (bw > 0.02 && bh > 0.04) { body.scale.set(bw * 0.9 / 0.068, bh * 0.92 / 0.136, 1); body.position.y = (bb.max.y + bb.min.y) / 2; body.position.x = (bb.max.x + bb.min.x) / 2; } }
      phone5.g = g; flTick(0, getState());
    }

    /* ================================================================ THE DECISION (the plan's 9.6): 3:03, his teacher's
       name on his phone's screen. Not timed; the world is held while the panel is open (v11.4). It opens here, and again
       at the table after a step back (d_play.js: the pile is live only while the question stands) */
    function openDecision() {
      decOpen = true;
      if (getState() === 'play') startDecision();
    }
    function askBegin() {
      lookAt0(LOOK_OF.ask); warm('ask');
      if (WORLD.ovenClock) WORLD.ovenClock('3:03');
      if (kit && kit.vision) { kit.vision(null); kit.vision(false); }
      if (!phone5.g) holdPhone(true);
      night5.p = Math.max(0.35, Math.min(0.75, night5.p || 0.5)); night5.waves = [];
      footSet(1);
      night5.handed = false;
      /* (his phone's screen is seen in his hand, 3:03 and his teacher's name, before the question covers the lower half of
         the screen: the plan's 8.3, "its screen in his hand") */
      const run = play.run; after(2.2, () => { if (live(run) && !LAB.noDecide) openDecision(); });
    }

    /* ================================================================ THE PLAY'S SOUND (the plan's 11; every sound in main.js's
       STING_SAMPLE, made by SOUND: masters/v29.0/sound/picks.json): the beds of each place eased by place and beat (the
       engine ducks every bed under a voice), M2 under the room and M3 laid over it wherever the pull is shown, the water's
       lap under the event, and at three o'clock the night thinned to almost nothing as the pressure rises, M6's three
       layers entering at 0.2, 0.5 and 0.8, the tinnitus over 0.6, his breath faster with it, the threads' dry rustle while
       his sight is open on them. In a film every one is the film's (`stage.beds.film`, when a film writes it), else 0 */
    const BED_NAMES = ['flat', 'night', 'three', 'm2', 'm3', 'm6a', 'm6b', 'm6c', 'lap', 'tin', 'brth', 'threads', 'm4'];
    const BED_SND = { flat: 'u51bflat', night: 'u51bnight', three: 'u51bthree', m2: 'u51m2room', m3: 'u51m3pull', m6a: 'u51m6a', m6b: 'u51m6b', m6c: 'u51m6c',
                      lap: 'u51lap', tin: 'u51tinnitus', brth: 'u51breath', threads: 'u51threads', m4: 'u51m4loop' };
    /* (R68, 1 Dec 2026: the room's music was 0.3 and 0.26 on files at -22 and -29 dBFS, about -33 and -41 in the mix, 17 to 25 dB
       under his voices and under every other piece of the chapter's music (M6's layers about -27): the room sounded empty.
       Now M2 about -27 and M3, laid over it, about -32; M4's surges (its loop, u51m4loop, -20.7 dBFS) about -27.6 under the
       breaking, which had none. Every bed is still ducked under a voice by the engine) */
    const BED_VOL = { flat: 0.55, night: 0.5, three: 0.55, m2: 0.55, m3: 0.7, m6a: 0.32, m6b: 0.3, m6c: 0.3, lap: 0.32, tin: 0.16, brth: 0.32, threads: 0.3, m4: 0.45 };
    const BED_EASE = { flat: 1.2, night: 1.2, three: 1.0, m2: 2.0, m3: 0.8, m6a: 1.2, m6b: 1.2, m6c: 1.2, lap: 0.5, tin: 0.8, brth: 0.6, threads: 0.4, m4: 1.5 };
    const BEDS = { mix: {}, film: null }, BED_AT = {};
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BED_AT[k] = i; });
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      if (st === 'cine') { if (BEDS.film) for (const k in BEDS.film) if (k in want) want[k] = BEDS.film[k]; }
      /* (R107, 2 Dec 2026: "Why at the results and outcome part, the player's panting voice can still be heard at that part?":
         after an ending's film the phase is still the question's, so the outcome card and the rank card were mixed as the
         night (his breath, the three o'clock bed, M6, the tinnitus), faded back in under the card's own music. The cards
         after an ending carry none of the night) */
      else if (st === 'result' || st === 'complete') { /* every bed eases to nothing */ }
      else if (st !== 'title' && st !== 'chapter' && phase) {
        if (phase === 'room') { want.flat = BED_VOL.flat; want.m2 = BED_VOL.m2; if (dayClock.t < pullTill || visOpen()) want.m3 = BED_VOL.m3; }
        else if (phase === 'breaking') { want.flat = BED_VOL.flat * 0.6; want.lap = ev5() ? BED_VOL.lap * (0.6 + 0.4 * Math.min(1, brk.drift || 0)) : 0; want.m4 = BED_VOL.m4; }
        else {
          const p = night5.p || 0;
          want.night = BED_VOL.night * Math.max(0, 1 - p * 1.4); want.three = BED_VOL.three * Math.min(1, p * 1.6);
          want.m6a = p >= 0.2 ? BED_VOL.m6a : 0; want.m6b = p >= 0.5 ? BED_VOL.m6b : 0; want.m6c = p >= 0.8 ? BED_VOL.m6c : 0;
          want.tin = p > 0.6 ? BED_VOL.tin * (p - 0.6) / 0.4 : 0; want.brth = play.found.has('u') || phase === 'ask' ? BED_VOL.brth * (0.4 + 0.6 * p) : 0;
          want.threads = visOpen() || night5.forced > 0 ? BED_VOL.threads : 0;
          if (phase === 'ask') { for (const k of ['m6b', 'm6c', 'tin']) want[k] *= 0.5; }
        }
      }
      const B = DATA.ambience.beds;
      for (const n of BED_NAMES) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / BED_EASE[n])); if (B[BED_AT[n]]) B[BED_AT[n]][1] = BEDS.mix[n]; }
    }
    const ev5 = () => !!(kit && kit.eventActive && kit.eventActive());
    /* THE PLACE'S OWN SMALL SOUNDS (R68, 1 Dec 2026: "This chapter is extremely lacking in background creepy music, ambient
       sounds, sound effects, stings, etc. it just sounds super empty"): one at a time from a seeded stream on the phase's
       clock (v21.13), each panned to where it comes from, held back while a voice speaks, only in the phases it fits,
       rewound by reset(). The chapter's own sounds (masters/v29.0/sound), most made for its films and heard in play for the
       first time: the gecko at her windows, a motorbike and a bus in the street below, the fan's tick, a lift far off down the
       corridor, her bag's strap in her restless hands (the plan's 8.1); at three o'clock, his flat's night outside */
    /* (where each comes from: atWin her windows, atRoad the street below them, atFan her ceiling fan, atDoor her front door,
       atHer Grace; a number is a pan of its own. Never a bare word that is a sound's name: the assembler reads quoted names) */
    const AMB_AT = { atWin: () => [FRONT.x1, 1.0], atRoad: () => [FRONT.x1 + 5, -0.5], atFan: () => [HER.fan.x, HER.fan.z], atDoor: () => [HER.door.x, HER.door.z],
                     atHer: () => [HER.grace.x, HER.grace.z] };
    const AMB5 = {
      room:     { gap: [3.5, 7.0], list: [['u51gecko', 0.32, 'atWin'], ['u51moto', 0.22, 'atRoad'], ['u51busaway', 0.15, 'atRoad'], ['u51fantick', 0.22, 'atFan'],
                                          ['u51liftfar', 0.18, 'atDoor'], ['u51strap', 0.3, 'atHer'], ['u51strap', 0.28, 'atHer']] },
      breaking: { gap: [6.0, 11.0], list: [['u51gecko', 0.24, 'atWin'], ['u51fantick', 0.2, 'atFan'], ['u51moto', 0.13, 'atRoad']] },
      night:    { gap: [5.5, 10.0], list: [['u51liftfar', 0.15, -0.5], ['u51moto', 0.11, 0.6], ['u51busaway', 0.09, 0.4]] }
    };
    const amb5 = { next: -1, q: 1, phase: '' };
    const ambRnd = () => ((amb5.q = (amb5.q * 9301 + 49297) % 233280) / 233280);
    function ambTick() {
      const A = AMB5[phase]; if (!A) return;
      if (amb5.phase !== phase) { amb5.phase = phase; amb5.q = 1 + phase.length * 17; amb5.next = dayClock.t + 2 + ambRnd() * 3; }
      if (dayClock.t < amb5.next) return;
      if (lineBusy()) { amb5.next = dayClock.t + 1.5; return; }
      const it = A.list[Math.floor(ambRnd() * A.list.length) % A.list.length], at = typeof it[2] === 'string' ? AMB_AT[it[2]]() : null;
      sfx5(it[0], it[1], at ? panTo(at[0], at[1]) : (it[2] || 0));
      amb5.next = dayClock.t + A.gap[0] + ambRnd() * (A.gap[1] - A.gap[0]);
    }
    /* a one-shot of the play (a literal name, warmed with its phase: v10.2), panned to where it comes from */
    function sfx5(name, vol, pan = 0) { if (worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, 1, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    const WARM = {
      room: ['u51bflat', 'u51m2room', 'u51m3pull', 'u51pour', 'u51brass', 'u51lighter', 'u51wick', 'u51buzz', 'u51stand', 'u51sofa', 'u51vison', 'u51visoff', 'ph51ratana',
             'u51gecko', 'u51moto', 'u51busaway', 'u51fantick', 'u51liftfar', 'u51strap', 'u51swell', 'u51whoosh'],
      breaking: ['u51bflat', 'u51m4loop', 'u51lap', 'u51tremor', 'u51spill', 'u51dip', 'u51flick', 'u51fray', 'ph51ratana', 'ph51s1', 'u51gecko', 'u51fantick', 'u51moto', 'u51whoosh',
                 'u51brass',                                                 // (R110: the seesaw's good taps)
                 'u51wave'],                                                 // (the night's first wave, asked for in the frame that phase begins: made ready in this one)
      night: ['u51bnight', 'u51bthree', 'u51m6a', 'u51m6b', 'u51m6c', 'u51tinnitus', 'u51breath', 'u51threads', 'u51heart', 'u51wave', 'u51glass', 'u51frames', 'u51liftfar', 'u51moto', 'u51busaway',
              'u51gtick1', 'u51gtick2', 'u51bottle', 'u51floor', 'u51knee', 'u51vison', 'u51visoff', 'u51phoneup'],
      ask: ['u51bthree', 'u51m6a', 'u51heart', 'u51brass']             // (R110: the circle's soft ring at each eighth, in every ending)
    };
    /* (R79/R81: WHAT A PHASE WILL NEED, DECODED AT ITS START, its lines first. A film from play warms its own cues only as it
       begins (kit.film), and a cue sounds only from a decoded sample, so a film's first seconds (the keepsake's question at
       0.8 s, the cord's music from 0, home's from 0.5) were silent on a phone whose one decoder was still busy; and a line
       said early in a phase waited on its decode behind the phase's music. Now each phase decodes, at its start, the lines it
       can say and every cue of the films it leads into, read from the films themselves: the room the keepsake's, the breaking
       the cord's and home's. The endings are the decision's, warmed by the engine with the decision) */
    const LINE_WARM = { room: /^(zv|ph|gr|mk)51r/, breaking: /^(ph51s|zv51s)/, night: /^(zv51n|zv51x|ph51x)/ };   // (R95: his seesaw lines with the breaking's)
    /* (R81: AND WHAT IS DONE WITH IS LET GO. Every decoded sample stayed decoded to the chapter's end: about 480 MB by the
       endings, on a phone the page the browser throws away in the background. At each hand-off what nothing later can ask for
       is let go (the engine's releaseSounds: its bytes stay in the pack, so a replay decodes it again): the opening's own as
       the room begins; the room's, the breaking's and their three films' as three o'clock begins. An ending lets the other
       three endings' dawn music go as its own begins: y_endings.js) */
    const soundsLetGo = (names) => { const f = ctx && ctx.releaseSounds; if (f && names && names.length) f(names); };
    function laterSounds(from) {
      const out = new Set(), add = (a) => { for (const n of a || []) out.add(n); };
      const order = ['room', 'breaking', 'night', 'ask'], i = order.indexOf(from);
      for (const p of order.slice(i)) { add(WARM[p]); if (AMB5[p]) add(AMB5[p].list.map(x => x[0])); if (LINE_WARM[p]) add(Object.keys(LINES).filter(k => LINE_WARM[p].test(k))); if (WARM_FILMS[p]) add(WARM_FILMS[p]().flatMap(cuesIn)); }
      for (const sc of SCENES5) add(cuesIn(sc));
      for (const b of DATA.ambience.beds) if (from === 'room' || !/^u51(bflat|m2room|m3pull|m4loop|lap)$/.test(b[0])) out.add(b[0]);
      return out;
    }
    function letGoBefore(phaseName, names) {
      const later = laterSounds(phaseName);
      soundsLetGo([...new Set(names)].filter(n => n && !later.has(n)));
    }
    const linesOf = (p) => (LINE_WARM[p] ? Object.keys(LINES).filter(k => LINE_WARM[p].test(k)) : []);
    const WARM_FILMS = { room: () => [filmKeepsake], breaking: () => [filmCord, filmHome] };
    const SCENES5 = [scCall, scWait, scPill, scSeek];
    const cuesIn = (fn) => (typeof fn === 'function' ? [...String(fn).matchAll(/sfx\([^']*?'([A-Za-z0-9_]+)'/g)].map(m => m[1]) : []);
    function warm(p) {
      if (warmSounds && LINE_WARM[p]) warmSounds(Object.keys(LINES).filter(k => LINE_WARM[p].test(k)));
      if (warmSounds && WARM[p]) warmSounds(WARM[p]);
      if (warmSounds && WARM_FILMS[p]) warmSounds([...new Set(WARM_FILMS[p]().flatMap(cuesIn))]);
      // the barrier's hiss as each thread meets the gold is fired from y_endings.js's shared barrier, not from a scene's
      // own source, so the decision's warm scan cannot see it: warmed here, literally, with the decision (chaptertest)
      if (p === 'ask' && warmSounds) warmSounds(['u51burn']);
    }
    function soundReset() { for (const k of BED_NAMES) BEDS.mix[k] = 0; BEDS.film = null; pullTill = 0; for (const b of DATA.ambience.beds) b[1] = 0; amb5.next = -1; amb5.q = 1; amb5.phase = ''; }

    /* ---------------------------------------------------------------- the people at rest in the room: Grandmaster Pho's eyes
       on Grace, Grace's on her own lap and the door, Marcus's on Grace */
    function gazeRest(P) {
      if (!P) return;
      if (P === cast.pho) gaze(P, [HER.grace.x, 0.95, HER.grace.z], { secs: 1.0, reach: 0.6 });
      else if (P === cast.marcus) gaze(P, [HER.grace.x, 0.95, HER.grace.z], { secs: 1.0, reach: 0.6 });
      else gaze(P, null, { secs: 1.0 });
    }
    /* EACH PHASE BEGINS WITH ITS PEOPLE IN THE PLAY'S OWN REST, whatever a film left them in (a film skipped mid-way leaves
       a body in whatever take it had reached: the opening skipped before Grace sits left her standing in front of the sofa
       in its Idle_3, 27 Nov). The room: the three seated at rest. The breaking: Grandmaster Pho and Grace seated, Marcus
       STANDING behind the sofa at her right shoulder (STATION.breaking.marcus), where the keepsake's film leaves him and the
       cord's begins, so a Continue into the breaking lands as play does. `fade` 0 is a cut (under the opening's black);
       the keepsake hands to the event in one picture, so its rests are eased */
    function peopleRest(p, fade) {
      if (cast.pho) rest(cast.pho, fade);
      if (cast.grace) { grace5.up = false; rest(cast.grace, fade); }
      if (cast.marcus) {
        const M = STATION[p] && STATION[p].marcus;
        if (M && M.stand) hold(cast.marcus, 'Idle', null, null, fade); else rest(cast.marcus, fade); }   // (build 9: Meshy's plain Idle)
      gazeRest(cast.pho); gazeRest(cast.marcus); gazeRest(cast.grace);
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const roomLive = () => phase === 'room' && !play.busy && !grace5.up;
    const hotspots = [
      { id: 'jug', pos: SPOT.jug, radius: 1.6, prompt: W.hotJug, markY: 0, hits: markHit(() => ({ x: ON_CLOTH.jug.x, y: 0.12, z: ON_CLOTH.jug.z }), 0.1),
        enabled: () => roomLive() && !play.found.has('w'), onInteract() { return pour(); } },
      { id: 'lighter', pos: SPOT.lighter, radius: 1.6, prompt: W.hotLighter, markY: 0, hits: markHit(() => ON_CLOTH.lighter, 0.09),
        enabled: () => roomLive() && play.found.has('w') && !play.found.has('l'), onInteract() { return lightCandle(); } },
      lookSpot('phoneher', 'p', () => SPOT.herPhone, ['zv51r1', 'ph51r1'], W.hotPhone),
      lookSpot('glass', 'g', () => SPOT.glass, ['zv51r2', 'ph51r2'], W.hotGlass),
      lookSpot('hands', 'h', () => graceHands, ['zv51r3', 'ph51r3'], W.hotHands),
      lookSpot('packet', 'k', () => SPOT.packet, ['zv51r4', 'ph51r4', 'zv51r5', '|', 'gr51r1', 'mk51r1'], W.hotPacket),
      /* (its mark is pressed as the thing itself, as every other here: the probe's tap on the mark did nothing, 27 Nov) */
      { id: 'getup', pos: SPOT.bed, radius: 2.4, prompt: W.hotGetUp, markY: 0, hits: markHit(() => SPOT.bed, 0.1),
        enabled: () => phase === 'night' && !play.busy && !play.found.has('u'), onInteract() { return getUp(); } },
      { id: 'phone', pos: SPOT.phone, radius: 1.7, prompt: W.hotPhoneHis, markY: 0, hits: markHit(() => FILMPLACE.phoneAt, 0.09),
        enabled: () => phase === 'night' && !play.busy && play.found.has('u') && !(night5.kneeT > 0), onInteract() { return atPhone(); } }
    ];
    /* (a look-spot's mark follows what it marks: her hands move with her take) */
    function spotsTick() { const h = hotspots.find(q => q.id === 'hands'); if (h) { h.pos = { x: graceHands.x, y: graceHands.y, z: graceHands.z }; } }

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the chant's and the effects' every frame whatever the state) */
    function storyTick(wdt) {
      if (phase === 'room') { handsTick(); spotsTick(); phoneTick(wdt); standTick(); visionTick(); glassTurnTick(wdt); }
      else if (phase === 'night') { getUpTick(wdt); doorTick(wdt); }
      ambTick();
      pressureTick(wdt);
    }
    function fxTick(wdt, st) {
      const t = wallClock.t;
      waterTick(wdt); jugTick(); flTick(wdt, st); thumbTick(st); sofaRest(); altarRest(); lineTick(t); graceReflTick(wdt); footTick(wdt, t); shakeTick(wdt, t); RATANA.tick(); bedsTick(wdt, st);
      /* (an ending begins from the decision: once, on its first frame, the play's hold on the sound, the heart and the lens is
         given back, so an ending's film starts clean and lays its own pressure: PLAY.md 2. Never again after, so a film's
         own settings are never overwritten) */
      if (st === 'cine' && phase === 'ask' && !night5.handed && kit) { night5.handed = true;
        if (kit.hush) kit.hush(0, { secs: 0.4 }); if (kit.pulse) kit.pulse(null); if (kit.lens) kit.lens(null, { secs: 0 });
        /* (R105's red is the play's: an ending's film lays its own pressure as it always did, black; and no bleed) */
        if (kit.press && kit.pressState) kit.press(kit.pressState().to, { tint: null, beat: 0.15, flare: 0 });
        if (kit.hurt && night5.rate) { night5.rate = 0; kit.hurt(null); } }
    }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk
       test's later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is
       covered, and anything else is the room) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'room'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.press) kit.press(0, { secs: 0, tint: null, beat: 0.15, flare: 0 }); if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.hurt && night5.rate) { night5.rate = 0; kit.hurt(null); }   // (R105: the night's slow bleed)
      if (kit.tremble) kit.tremble(0, { secs: 0 }); if (kit.visionUrge) kit.visionUrge(false);
      holdBowl(false); holdPhone(false); flReset(); unseat();
      /* (the world's evening time until three o'clock sets its own) */
      if (WORLD.ovenClock) WORLD.ovenClock('11:52');
      /* (2 Dec 2026: this stand was swallowed into the comment above it by 21285dc's edit, the v19.5 trap; found while reading
         for R109, put back as its own line) */
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
      grace5.up = false; grace5.reflWant = 0; fx.fray = 0; fx.taut = 0;
      for (const [o, s] of shake) { o.position.copy(s.base); o.rotation.copy(s.rot); } shake.clear();
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      /* (a jump from one phase to another drops what the last one had queued: its lines, its timers, its busy hand-off:
         the v21.25 law, a phase jump leaves the line queue full) */
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      if (R.p !== 'breaking') RATANA.stop();
      playClear();
      if (things.hisPhone) things.hisPhone.visible = true;
      /* (the bottle of holy water stands on his altar from the film of home on: a Continue into the night, which plays no
         film, found the altar without it, and "The water I brought home was shaking." said over nothing, 27 Nov) */
      if (things.bottle) things.bottle.visible = R.p === 'night' || R.p === 'ask';
      worldPhase(R.p);
      if (R.p === 'room') roomBegin(R.found);
      else if (R.p === 'breaking') breakingBegin();
      else if (R.p === 'night') nightBegin(R.found);
      else { nightBegin(['u', 'f']); phase = 'ask'; if (kit) { kit.objective(null, { complete: false }); kit.waypoint(null); } const a = STATION.ask.at; yaw.position.set(a.x, yaw.position.y, a.z); yaw.rotation.y = a.ry; askBegin(); }
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      if (kit && kit.captions) kit.captions(null);
      RATANA.reset(); playClear(); soundReset();
      Object.assign(room5, { t0: 0, ups: 0, phoneAt: 0 }); Object.assign(grace5, { up: false, reflK: 0, reflWant: 0, feetAt: null, fwd: false }); if (WORLD.reflect) { WORLD.reflect.set('graceUp', { k: 0 }); WORLD.reflect.set('grace', { k: 1, face: null }); } Object.assign(glass5, { n: 0, t: 0, wait: 0, from: null, idle: 0, lastLooks: -1 });
      flipShake5(true);
      Object.assign(brk, { i: 0, retook: false, shares: [], spills: 0, on: false, drift: 0, share: undefined, tense: new Set(), shk: { t: -1, dy: 0, dx: 0 } });
      Object.assign(night5, { p: 0, waves: [], nextWave: 0, kneeT: 0, tipSaid: false, forced: 0, said: new Set(), getUpT: 0, from: null, moving: 0, seed: 0x5101, waveN: 0, handed: false });
      fx.waterK = 0; fx.pourT = 0; fx.phoneLit = 0; fx.footRun = 0; footSet(0); lastPos = null;
      if (things.holyBowl) things.holyBowl.visible = true; if (things.hisPhone) things.hisPhone.visible = true; if (things.bottle) things.bottle.visible = false;
      if (WORLD.candleLit) WORLD.candleLit('candle2', null);
      lookAt0('LAMP');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, pressure: +(night5.p || 0).toFixed(3),
      chant: RATANA.state(), brk: { i: brk.i, retook: brk.retook, shares: brk.shares.slice(), spills: brk.spills, share: brk.share },
      grace: { up: grace5.up, ups: room5.ups }, night: { waves: night5.waveN, knee: night5.kneeT > 0, forced: +night5.forced.toFixed(2), tip: night5.tipSaid, said: [...night5.said] } }; }
