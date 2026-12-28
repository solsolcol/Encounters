    /* ------------------------------------------------------------- the frame */
    let castLast = 0;
    function updateNotes(dt, t) {
      const now = wallNow();
      /* (v24.5, L1-7: the cast's walks and turns and his own auto-turns on the chapter clock's cap, half a second a frame —
         clamped to a tenth, below ten frames a second everyone walked and turned slow, and a hot phone's storm waited on a
         turn three times its length; every ease here is stable at any step) */
      const raw = castLast ? Math.max(0, now - castLast) : 0, wdt = Math.min(0.5, raw); castLast = now;
      domeFrame(now);
      glowFrame(now);                                     // (v24.27) the palm fronds' own glow, held to the light
      roomFrame(now);
      peopleTick(now, wdt);                               // the cast's clocks run in films too (v5.19): only their looks wait for play
      dogTick(now, wdt);                                  // (v24.13) the dog's, likewise
      herFrame(now, wdt);
      shadowFrame(now);
      yardFrame(now);
      shopFrame(now);
      taxiFrame(now);
      cabFrame(now);
      const st = getState();
      mixBeds(Math.min(1, raw), st);                   // the beds' ease on the unclamped wall step (CP13: at 2 fps "all at once" took 5 s)
      const live = st === 'play' || st === 'unlock' || st === 'choose';
      if (!booted && !preplaced && kit) {
        const w0 = preStage(kit.getPhase());
        if (w0) preplaced = w0;
      }
      /* the chant goes on, murmured, under the signs and the storm — and under the stock book and the pause menu, which
         stop the chapter's clock and not its sounds (v24.5, L3-5: re-cued in play only, a take that ended under a ledger
         page left the room without its chant until the book closed) */
      if (booted && (phase === 'work' || phase === 'storm') && worldOf(yaw.position.x) === 'R' && play.chantNext && now >= play.chantNext
          && (live || st === 'ledger' || st === 'menu' || st === 'inventory' || (st === 'cine' && FL.key === 'storm'))) {   // (v24.24, L2-3: and under the storm film — he chants in its close shot)
        sfxReady('fm1chant2', 0.5, d => play.chants.push(d)); play.chantNext = now + (SECS.fm1chant2 || 40);
      }
      if (!live) { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
      /* (v24.5, L3-4: a voice plays on under a panel — the book, the menu, the bag — while the chapter's clock stands still,
         so a line booked as the panel opened was "still being said" for its whole length after it closed: a dead gap before
         the next beat. Its booking comes forward by the time the panel was up, as far as the voice's own end and never a
         gap's — e3c3's v21.21 law) */
      if (pausedAt) {
        const away = Math.max(0, now - pausedAt); pausedAt = 0;
        if (speak.voiceTo > dayClock.t) { const cut = Math.min(away, speak.voiceTo - dayClock.t); speak.until -= cut; speak.voiceTo -= cut; }
      }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) {
        booted = true;
        applyPhase(kit ? kit.getPhase() : null);
      }
      runTodo(); runSpeak(); runQueue();
      playTick(now, wdt);
    }
