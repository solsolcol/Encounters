  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH1.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. THE PROLOGUE IS HIS ("the 4th scene is perfect now"; "why is the camera shaking at the palm shot"): not one frame of it. The endings a little of a frightened boy's hand, the run the most. */
  const LIFE = {
    intro: 0,
    endA: { hand: 0.3, breath: 0.5, soft: [[1.2, 99]] },
    endB: { hand: 0.5, breath: 0.5, soft: [[1.3, 99]], at: [[3.5, { hand: 1.7 }]] },
    endC: { hand: 0.3, breath: 0.5, soft: [[1.2, 99]] },
    endD: { hand: 0.25, breath: 0.5, soft: [[1.2, 99]] }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch1 = Object.assign(DATA, {
    build,
    filmLife: LIFE,
    scenes: [scPickUp, scKick, scLeave, scChant],
    intro                          // v6.4: the prologue, before the chapter card
  });
})();
