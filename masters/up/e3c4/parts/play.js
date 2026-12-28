    /* ------------------------------------------------------ the chapter clock */
    const PHASES = ['yin', 'yinKeeper', 'yinHold', 'yinDone', 'han', 'hanHold', 'tray', 'trayHold', 'decide'];
    let phase = 'yin';
    let booted = false, preplaced = '';       // preplaced: the world a Continue was put in under the chapter card (CP11)
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();

    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it
       silently on its own length, and a line whose bytes have not landed is
       held a moment (v8.0) and then spoken silently, so a beat chained on a
       line's start never stops the chapter */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25; heard.add(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if ((soundOff && soundOff()) || !worldSfx) { start(); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(); return true; }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 1.6 };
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
    /* one voice at a time, in order, never dropped (the v9.5 queue) */
    const lineQ = [];
    function queueLine(name, onStart, vol = 1, pan = 0) { lineQ.push({ name, onStart, vol, pan }); }
    function queueGap(secs) { lineQ.push({ gap: secs }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.fn) { q.fn(); return; }
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }
    function panAt(x, z) {
      const dx = x - yaw.position.x, dz = z - yaw.position.z;
      const a = Math.atan2(dx, -dz) + yaw.rotation.y;
      return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75);
    }
    const quiet = () => !lineQ.length && !speak.pending && dayClock.t >= speak.until;
    /* v22.3: a one-shot let go of — ramped out over `secs` and stopped (an attempt's pull that outlived it, L3-1; her
       weeping when she goes, L7-6). snd() hands the source back with its gain on `__g` for exactly this. */
    function srcFade(s, secs = 0.25) {
      if (!s || !s.__g) return;
      try {
        const g = s.__g.gain, t = s.context.currentTime;
        g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + secs);
        s.stop(t + secs + 0.05);
      } catch (e) { /* already stopped */ }
    }

    /* only the lines said IN PLAY are warmed here (each decoded buffer is ~1 MB a five seconds on a phone): the films
       warm their own cues (kit.film), the endings and the cards are warmed by startDecision */
    const PLAY_LINES = ['z4look1', 'z4look2', 'z4look3', 'yk4hello', 'yk4show', 'z4ask', 'yk4gentle', 'z4numb', 'z4cold',
      'z4beside', 'z4yin', 'yk4heard', 'yk4merit', 'ow4hello', 'z4fine', 'ow4new', 'z4roar', 'z4urge', 'ow4ok', 'z4go',
      'to4hello', 'to4notice', 'z4sense', 'to4tray', 'z4lersi', 'to4lersi', 'z4wess', 'to4wess', 'z4naga', 'to4naga',
      'to4unknown', 'to4clock', 'z4feel', 'z4han0', 'z4tray0'];   // the last two under the kit's black between worlds
    if (warmSounds) warmSounds(PLAY_LINES);
    // CP7 · the Hanuman shop's sounds in play: the piece set down, the experience, the mall's small noises
    if (warmSounds) warmSounds(['y4setdown', 'h4rumble', 'h4surge', 'h4rattle', 'h4embers', 'h4roarin', 'h4ring', 'h4pull', 'h4clatter', 'h4burst',
                                'h4shutter', 'h4trolley', 'h4phone', 'h4cash', 'h4bag', 'h4child', 'h4slippers']);
    // CP8 · the tray shop's: the clock, the tea, the pieces picked up and set down, each answer's sounds, the fourth piece,
    // the clock stopping, the street's small noises
    if (warmSounds) warmSounds(['x4tick', 'x4tea', 'x4cup', 'x4pick', 'x4set', 'x4om', 'x4leaves', 'x4rattle', 'x4dust', 'x4clockstop',
                                'x4scooter', 'x4bicycle', 'x4passers', 'x4shimmer', 'x4unwrap', 'x4step', 'x4giant', 'x4hiss', 'x4turn', 'x4pressure']);

    /* ------------------------------------------------------------ the phases */
    const W = DATA.words;
    const worldOf = (x) => x > 100 ? 'H' : x < -100 ? 'T' : 'Y';
    const looked = new Set();                  // the Yin shop's three looks
    const held = new Set();                    // the tray's three pieces
    const LOOK_N = 3, PIECE_N = 3;
    let worldRun = 0;                          // a world change's run token (a reset or a second change cancels the first)
    /* v22.3 (L7-3/L6-1/L4-4): a world arrived in held under its black — the order, its chime and every hotspot's "!" wait
       for the picture (they came up on the black during the warm, seconds before it lifted: e3c3's ST-4/VP-6 shape) */
    let wDark = false;
    let decOpen = false;   // (v22.3, L4-7: the decision has opened by itself once — until then the pile is not pressable)
    function setPhase(p, tag) {
      phase = p;
      if (kit) kit.setPhase(tag ? p + ':' + tag : p);
      objectiveFor(p, tag);
    }
    function objectiveFor(p, tag) {
      if (!kit) return;
      if (wDark) { kit.objective(null, { complete: false }); return; }
      // the Hanuman in his hand, or let go and lying on the glass: no order to pick it up (a Continue into either
      // restored "Pick up the Hanuman" over a piece already let go)
      // (and the Yin: her in his hand, or set down — CP11: the pickup played COMPLETE, a blank order, COMPLETE)
      if ((p === 'hanHold' || p === 'yinHold') && (tag === 'held' || tag === 'done' || tag === 'down')) { kit.objective(null); return; }
      const o = {
        yin: W.objLook.replace('{n}', looked.size), yinKeeper: W.objKeeper, yinHold: W.objPick, yinDone: W.objLeave,
        han: W.objOwner, hanHold: W.objHanuman, tray: W.objSit, trayHold: W.objPieces.replace('{n}', held.size), decide: null
      }[p];
      kit.objective(o || null);
    }

    /* ------------------------------------------------------- the Yin shop */
    function lookAt(k) {
      if (phase !== 'yin' || looked.has(k)) return false;
      looked.add(k);
      setPhase('yin', [...looked].join(','));
      /* each look is answered by the shop (the plan's §4.1): the bottles by the tube stuttering over them, the
         photographs by the door's bell ringing once with nobody there, the altar by the back room's curtain */
      queueLine({ bottles: 'z4look1', photos: 'z4look2', altar: 'z4look3' }[k], () => after(1.6, () => lookAnswer(k)));
      if (looked.size >= LOOK_N) queueFn(() => keeperSpeaks());
      return true;
    }
    function lookAnswer(k) {
      if (!worldSfx || worldOf(yaw.position.x) !== 'Y') return;
      if (k === 'bottles') { tubeStut = 0.9; worldSfx('y4tube', 0.5, 1, panAt(0, -4.0)); }
      else if (k === 'photos') { yin.bellSwing = 1; worldSfx('y4bell', 0.42, 1, panAt(DOORBELL.x, DOORBELL.z)); }
      else if (k === 'altar') { if (yLive.curtain) yLive.curtain.gust = 1.4; worldSfx('y4curtain', 0.55, 1, panAt(BACKROOM.x, BACKROOM.z)); }
    }
    function keeperSpeaks() {
      if (phase !== 'yin') return;
      queueGap(0.6);
      queueLine('yk4hello', () => setPhase('yinKeeper'));
    }
    function keeperShows() {
      if (phase !== 'yinKeeper' || yin.showing) return false;
      yin.showing = true;                                        // once: a double tap inside one frame queued her show twice (CP11)
      // she opens the velvet box as she begins (the lid eases up in yinTick) and talks through her two lines
      queueLine('yk4show', () => {
        personTalk(yLive.keeper, SECS.yk4show);
        after(0.5, () => { if (yLive.box) yLive.box.open = 1; if (worldSfx) worldSfx('y4box', 0.55, 1, panAt(YBOX.x, YBOX.z)); });
      });
      queueLine('z4ask');
      queueLine('yk4gentle', () => { personTalk(yLive.keeper, SECS.yk4gentle); setPhase('yinHold'); });
      return true;
    }
    function pickLocket() {
      if (phase !== 'yinHold' || yin.on || yin.setDown) return false;      // (v22.3: set down already — a resume says her answer)
      yinStart();
      return true;
    }
    /* a conduct note banked once: if the card already carries it, nothing is paid again (v7.3's receipt) — the merit
       film and the third piece can both be reached again by a Continue (CP11: both notes were written at CP1 and
       never banked, so "What you did" never showed the chapter's central good act) */
    function bankOnce(d) {
      if (!kit || !kit.conduct) return;
      const had = kit.getConduct ? kit.getConduct().notes : [];
      if (d.note && had.includes(String(d.note))) return;
      kit.conduct(d);
    }
    function leaveYin() {
      if (phase !== 'yinDone' || !kit) return;
      setPhase('yinDone');
      if (kit.waypoint) kit.waypoint(null);
      /* the merit film (CP6): its end hands its black to World H. A skip lands on its last frame, so its world is put
         away here either way (meritEnd: the pocket hidden, the lens's width back, the envelope out of his hand, the
         captions cleared — captions run on wall time and outlive a skipped film) */
      const done = () => { meritEnd(); bankOnce({ s: 3, note: W.noteMerit }); toWorld('H', false); };
      // (v22.3: the door's order goes quietly — the film shows him leave, and its COMPLETE was painted on the black after it)
      kit.objective(null, { complete: false });
      if (!kit.film || !kit.film('merit', { onDone: done })) done();
    }

