  /* ====================================================== THE FILMS' TIMES (CP9) — shared by the films' cues (below the
     build) and their pictures (films, inside it): seconds on each film's own clock. The lines' lengths are estimates until
     CP11 records them; CP12 re-times by the takes. */
  const OPEN = { o2: 9.6, o2b: 14.8, o3: 19.4, o3b: 24.8, o4: 27.6, buzz: 30.0, o4b: 31.4, o5: 37.0, o5b: 43.8, o6: 50.6,
                 o7: 61.4, stop: 68.4, black: 70.9, end: 72.2 };
  /* (CP13: the last chord is 8 s and swells to its peak 5 s in; the black at 20.6 and the end at 21.8 cut it at its loudest —
     the last image holds through the swell now, and the black comes down on its fade) */
  const CODA = { k2: 10.6, k3: 16.6, black: 22.6, end: 24.2 };          // from the coda's own start (END[k].coda)
  const END = {
    A: { pao: 6.5, bless: 13.5, look: 27.5, book: 34.0, out: 40.0, walk: 51.0, cab: 57.0, wide: 62.6, coda: 70.0 },
    B: { ask: 4.9, look: 14.4, pong: 25.6, who: 34.4, come: 42.0, door: 56.0, cab: 64.5, wide: 75.5, coda: 83.9 },   // (v24.32: no card — her goodbye and the walk to the pickup, 1.5 s longer)
    C: { said: 7.4, up: 9.4, calm: 12.4, pong: 19.4, out: 24.0, car: 33.2, road: 39.2, coda: 51.6 },
    D: { ask: 7.0, nod: 19.0, out: 24.0, shelter: 36.0, dusk: 52.0, coda: 60.4 }
  };
  /* THE STORM, WATCHED (v24.12, Chad: the lightning game was "way too hard" — of three replacements he picked "No game, just
     watch"): five flashes, each cut to what changed in the dark before it, as WHAT CHANGED? changed it — the cup along the
     table (f2); the cloth over the bowl, then the clock stopped (f3, lit longer for both); her a step closer at the edge of
     his sight (f4); nothing, the loudest (f5) — and back to his eyes on the master for the hush. `mv` is when each change
     is made, always in a shot that cannot see it; `s` when each shot cuts in */
  /* (the cup and the cloth change ON the cut to their own close shot — the room's wide had the cup in it, the cup's close
     shot the bowl at its edge; she steps in the clock shot, 52° off her — each by measuring what the shot before sees) */
  const STORM = { f1: 0.9, s2: 3.3, cupMv: 3.3, f2: 4.2, s3: 6.3, clothMv: 6.3, f3: 7.2, s3b: 7.95, herMv: 9.3, s4: 9.7,
                  f4: 11.3, s5: 13.7, f5: 14.4, back: 16.3, end: 17.4, lit: 1.3, lit3: 1.75 };


