    /* ================================================================ THE GAME'S SCORE (v32.0; the plan's 9.3.8 and 9.3.8c)
       Chad, 14 Dec 2026 (R29): "The music, voicelines, sound effects, climax music, etc all needs to be well thought
       through and done to an extremely high standard"; (R36): "never any silent moments in the game, there must aleays be
       intense music, climax moments". And the standing rule: there is always music, and it is heard.

       THE WAY BACK is ONE PIECE IN THREE LAYERS that the play brings in and out (masters/v32.0/sound/stems.py: cut from
       one take on one window, so they are one length, one tempo, one key, and stay in step for as long as he walks):
         the LOW and the heart   always
         the STRINGS             from his first clear; they fall back for a breath when something reaches him
         the DRUMS               while he is on a run of three clears, or three things are open at once, or two are
                                 landing (held six seconds, so a layer never flickers)
         the VOICES              on a run of eight, or from the fourth stretch with three open (a piece of its own with
                                 no beat, so it cannot fall out of a tempo it does not have)
       THE SCORE THINS, IT NEVER STOPS: as the tree looks at him, and for two seconds as a lamp dies before the soldiers
       come, everything but the low and the heart falls away and ONE HELD NOTE is pressed up; the strike lands on the
       score's return. EACH KIND HAS A FIGURE that sounds while one of it is on the road (wooden knocks and cloth; a field
       drum far off; one high bowed note bending; the old slow tune hummed), each in no time of its own.
       UNDER THE TREE the road's piece gives way to the tree's own: heavy and slow in the fight's first part, its full
       weight in the second; and at the question one held note over his heart.
       (A default, said in the tracker: the plan had the drums on a run of FIVE and the voices on TEN. With a careful
       player's run a five was reached twice in three minutes; R36 asks for intensity, so the drums also answer to what
       is on the road.)

       HOW IT PLAYS (chapter 5 of the last episode's way, e4c5.js fsLoops): each loop is a world sound the part keeps
       (worldSfx: the engine brings it down at the title and at a restart), made to loop over the engine's insets; the
       three layers are started IN ONE INSTANT OR NOT AT ALL (any not yet decoded: none starts, and it is tried again on
       the next frame); each loop's gain is aimed every frame and, a moment later, at nothing, so a frame that stops
       coming (a hidden tab) leaves no music running. Its wants are DERIVED on the frame from the game's own state:
       nothing is stored that a replay would have to put back. A sound not made yet plays nothing (SND54) */
    const SC_STEMS = ['u54mlow', 'u54mstr', 'u54mdrum'];
    const SC_TAU = { u54mlow: 0.35, u54mstr: 0.3, u54mdrum: 0.25, u54mchoir: 0.8, u54mheld: 0.25, u54mfpon: 0.6, u54mfpoc: 0.6, u54mfsol: 0.7, u54mflady: 0.5,
                     u54mtree1: 0.7, u54mtree2: 0.7, u54mchoice: 0.9 };
    const SC = { loops: new Map(), stemsOn: false, drumHold: -9, choirHold: -9, run: -1, last: null };
    function scLoop(name) { let L = SC.loops.get(name); if (!L) { L = { name, s: null, g: null, want: 0, tau: SC_TAU[name] || 0.5, stem: SC_STEMS.includes(name) }; SC.loops.set(name, L); } return L; }
    function scHeld(L, s) { s.loop = true; s.loopStart = 0.06; s.loopEnd = Math.max(0.2, s.buffer.duration - 0.06); L.s = s; L.g = s.__g;
      /* (the engine stops a world sound at the title and at a restart: the part forgets it then, and the layers start together again) */
      s.addEventListener('ended', () => { if (L.s === s) { L.s = null; L.g = null; if (L.stem) SC.stemsOn = false; } }); }
    function scStartOne(L) {
      if (!SND54.has(L.name) || !worldSfx || (soundOff && soundOff())) return false;
      const s = worldSfx(L.name, 0.0001, 1, 0); if (!s || !s.buffer || !s.__g) { if (s) try { s.stop(); } catch (e) { } return false; }
      scHeld(L, s); return true;
    }
    function scStemsStart() {
      if (SC.stemsOn || !worldSfx || (soundOff && soundOff()) || !SC_STEMS.every(n => SND54.has(n))) return;
      if (SC_STEMS.some(n => scLoop(n).s)) return;                      // (one of them still sounding out: wait for it to end)
      const got = [];
      for (const n of SC_STEMS) { const s = worldSfx(n, 0.0001, 1, 0); if (!s || !s.buffer || !s.__g) { if (s) try { s.stop(); } catch (e) { } for (const q of got) try { q.stop(); } catch (e) { } return; } got.push(s); }
      got.forEach((s, i) => scHeld(scLoop(SC_STEMS[i]), s)); SC.stemsOn = true;
    }
    /* what should sound now, each 0..1 (a cue's volume is never over 1: v23.1) */
    function scWants(st) {
      const w = { u54mlow: 0, u54mstr: 0, u54mdrum: 0, u54mchoir: 0, u54mheld: 0, u54mfpon: 0, u54mfpoc: 0, u54mfsol: 0, u54mflady: 0, u54mtree1: 0, u54mtree2: 0, u54mchoice: 0 };
      if (RG.on && !RG.ended && !RG.failed && st === 'play') {
        const T = RG.t; let nP = 0, nS = 0, pon = 0, lady = 0, open = 0, landing = 0;
        for (const G of RG.ghosts) { if (!G.on || G.idle) continue;
          if (G.kind === 'pocong') nP++; else if (G.kind === 'soldier') nS++; else if (G.kind === 'pontianak') pon = 1; else if (G.kind === 'redlady') lady = 1;
          if (GH_OPEN[G.kind].includes(G.st)) { open++; if (ghRing(G) > 0) landing++; } }
        const thin = !!RG.look || (T - RG.dipT >= 0 && T - RG.dipT < 2.2);
        w.u54mfpoc = nP ? 0.5 : 0; w.u54mfsol = nS ? 0.4 : 0; w.u54mfpon = pon ? 0.8 : 0; w.u54mflady = lady ? 0.6 : 0;
        w.u54mheld = thin ? 1 : 0;
        if (RG.boss) {
          const p2 = RB.ph === 2;
          w.u54mtree1 = p2 ? 0 : thin ? 0.4 : 1; w.u54mtree2 = p2 ? (thin ? 0.45 : 1) : 0;
        } else {
          if (SC.run !== RG.tries) { SC.run = RG.tries; SC.drumHold = -9; SC.choirHold = -9; }     // (a new attempt: no layer held over from the last)
          if (RG.streak >= 3 || open >= 3 || landing >= 2) SC.drumHold = T + 6;
          if (RG.streak >= 8 || (RG.stg >= 3 && open >= 3)) SC.choirHold = T + 8;
          const hit = T - RG.kickT >= 0 && T - RG.kickT < 1.4 && RG.kickA >= 1;
          w.u54mlow = 1;
          w.u54mstr = thin ? 0.12 : (RG.clears > 0 || RG.stg > 0) ? (hit ? 0.35 : 1) : 0;
          w.u54mdrum = thin ? 0 : T < SC.drumHold ? 1 : 0;
          w.u54mchoir = thin ? 0 : T < SC.choirHold ? 0.9 : 0;
        }
      } else if (phase === 'turn' && (st === 'play' || st === 'decide')) w.u54mchoice = 1;        // (the question at the tree, for as long as he takes)
      /* (ending A's walk out, PLAYED inside its film while the film's clock waits: the tree's one held note under it for as long
         as he takes, read from the walk's own frame (c_yfilm.js wkHold, every frame of it); the film's music goes on after) */
      if (WLK.wall && !WLK.done && performance.now() / 1000 - WLK.wall < 0.4) w.u54mheld = 1;
      return w;
    }
    function scTick(wdt, st) {
      const w = scWants(st); SC.last = w;
      if (w.u54mlow > 0.002 || w.u54mstr > 0.002 || w.u54mdrum > 0.002) scStemsStart();
      let ac = null;
      for (const n in w) { const L = scLoop(n); L.want = w[n];
        if (!L.s) { if (L.want > 0.002 && !L.stem) scStartOne(L); if (!L.s) continue; }
        ac = ac || L.s.context; const now = ac.currentTime, g = L.g.gain;
        try {
          if (g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(now); else { g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); }
          g.setTargetAtTime(Math.max(0.0001, L.want), now, L.tau);
          g.setTargetAtTime(0.0001, now + 0.45, 0.15);                 // (renewed every frame: if the frames stop, it goes quiet)
        } catch (e) { }
      }
    }
    /* put back whole (a restart, a Continue, another phase, the chapter left): nothing of the score left sounding */
    function scStop() {
      for (const L of SC.loops.values()) if (L.s) { const s = L.s; try { const t = s.context.currentTime; L.g.gain.cancelScheduledValues(t); L.g.gain.setValueAtTime(L.g.gain.value, t); L.g.gain.linearRampToValueAtTime(0.0001, t + 0.25); s.stop(t + 0.3); } catch (e) { } L.s = null; L.g = null; }
      SC.stemsOn = false; SC.drumHold = -9; SC.choirHold = -9; SC.run = -1;
    }
    /* (a probe's read: what the score wants now, and which loops are really sounding) */
    const scSnap = () => ({ want: SC.last, on: [...SC.loops.values()].filter(L => L.s).map(L => L.name), stems: SC.stemsOn });
