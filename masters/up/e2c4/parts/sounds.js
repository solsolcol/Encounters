  const SECS = {
    t4load: 5.80, t4ready: 2.59, t4fire1: 2.77, t4fire2: 4.60, t4fire3: 4.44,
    t4cease: 5.33, t4who: 4.72, t4neg: 6.43, t4roger: 4.05, t4endex: 5.33,
    t4man: 5.88, e4wait: 5.88, e4down: 3.79, e4line: 3.08, b4stag: 3.13,
    b4there: 2.35, b4float: 2.85, k4shout: 4.02, r4run: 3.47, n4pro1: 5.72,
    /* v14.3: THE THREE SIGHTING SHOUTS. Added at v13.0 and queued ever
       since, never entered here — so `sayLine` booked the 2.5 s fallback
       for all three, and `k4cyc` (3.42 s, "DON'T SHOOT!") released the
       queue 0.67 s before it finished, putting the PA key-up over its
       last word. The numbers are the registry's, and they were already
       written in the comments beside the queue calls. */
    b4cyc: 2.12, r4cyc: 2.35, k4cyc: 3.42,
    n4pro2: 6.53, n4report: 6.03, n4notarget: 1.80, n4back: 1.96, n4dawn: 9.48
  };

  /* the flare's light, as a daylight tween: the arc goes white and the sky
     with it, and it falls back over its own burn */
