  /* ------------------------------------------------------------ THE FILM
     Narration and storytelling first (Chad): the tonner at last light, the
     drop-off and the brief, the walk in as the light goes, and the harbour
     at night from above coming down into his scrape, where play begins. */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, duck, stage, armR, kit } = api;
    const PK = stage.PK, D = stage.DROP;
    const P = (x, y, z) => ({ x: PK.x + x, y, z: PK.z + z });
    const HIS = stage.HIS;
    step(0, () => {
      armR.visible = false;
      stage.pocket.visible = true; stage.setRoad(1); stage.setSky(1); stage.driveTo(0);
      /* the file and the kneeling commander stand on the road behind the
         truck's STOP, which is straight out of the back of a truck that is
         still driving (found by render at v11.0: five men on the road behind
         a moving tonner). They are hidden until it has stopped. */
      for (const r of stage.file) r.group.visible = false;
      stage.cmdFilm.group.visible = false;
      stage.tailPivot.rotation.x = 0;
      if (kit) { kit.daylight(DUSK, 0); if (kit.torchOn) kit.torchOn(false); }
      stage.runner.group.visible = false;
    });
    fade(0.0, 0.3, 1, 1);
    /* the beds: the jungle held down under the truck, the dread at a third */
    tr(0, 0.1, () => { duck('junglenight', 0.15); duck('e2dread', 0.35); }, rawK);
    /* 0.8 ON THE TONNER (0.8–17): seated on the front of the left bench
       looking out of the open back, the section dozing either side, the
       forest road unrolling behind as Chad's Kamaz drives it (v11.2). The
       camera rides the truck — computed from its matrix every frame — and
       the drive eases out to the stop. */
    sfx(0.2, 'tonner', 0.85);
    sfx(13.6, 'tonner', 0.85);
    tr(0.3, 17.0, (k, t) => { stage.driveTo(1 - (1 - k) * (1 - k)); stage.rideCam(t); }, rawK);
    fade(0.8, 3.0, 1, 0);
    sfx(1.6, 'n3pro1');                          // "I thought the shower incident was going to be the only strange encounter in my army life. It wasn't."
    sfx(9.6, 'n3pro2');                         // "Months later, I was posted to Infantry... and here we are, on the first night of our outfield exercise..."
    fade(16.2, 17.0, 0, 1);
    /* 17 THE DROP-OFF (17.2–26): the brakes, the tail-gate dropping, the
       file forming at the track's mouth, the commander kneeling with his
       hand up, the last light through the leaves */
    step(17.0, () => { stage.setRoad(0); stage.driveTo(1); stage.fileHome(); for (const r of stage.file) r.group.visible = true; stage.cmdFilm.group.visible = true; });
    sfx(17.1, 'tailgate', 0.9);
    step(17.2, () => { for (const r of stage.file) if (r.acts) r.play('Idle_3', 1, 0); });
    camTo(17.4, 26.0, P(D.cam0.x, D.cam0.y + 1.55, D.cam0.z), P(D.cam1.x, D.cam1.y + 1.5, D.cam1.z), smoothK);
    yawTo(17.4, 26.0, faceFrom(PK.x + D.cam0.x, PK.z + D.cam0.z, PK.x + D.look.x, PK.z + D.look.z), faceFrom(PK.x + D.cam1.x, PK.z + D.cam1.z, PK.x + D.look.x, PK.z + D.look.z), smoothK);
    pitchTo(17.4, 26.0, -0.04, -0.02, smoothK);
    fade(17.4, 18.6, 1, 0);
    sfx(19.0, 's3brief');                        // "Single file. Five metres. Nobody talks. We harbour before dark."
    fade(25.2, 26.0, 0, 1);
    /* 26 THE WALK IN (26–34.5): first person at the file's tail, the backs
       ahead going grey, the light draining to night */
    step(26.0, () => {
      if (kit) kit.daylight(NIGHT_TWEEN, 8.0);
      for (const r of stage.file) if (r.acts) r.play('Walking', 1.2, 0.2);
    });
    tr(26.0, 34.5, k => { stage.setSky(1 - 0.92 * k); }, smoothK);
    sfx(26.2, 'bootsleaf', 0.75);
    sfx(27.0, 'n3pro3');                         // "We walked in as the light went. Dug our scrapes. Then there was nothing to do but wait for morning."
    tr(26.0, 34.5, (k, t) => stage.walkIn(k, t), rawK);   // the men and the camera up the road ahead of the truck, on the terrain
    pitchTo(26.0, 34.5, -0.03, -0.06, smoothK);
    fade(26.0, 27.2, 1, 0);
    fade(33.6, 34.5, 0, 1);
    /* 34.5 THE HARBOUR (34.5–46.5): the real world at night, from above the
       ring, coming down into his scrape and turning out to the trees */
    step(34.5, () => {
      stage.pocket.visible = false; stage.setRoad(0); stage.fileHome();
      for (const r of stage.file) if (r.acts) r.play('Idle_3', 1, 0);
      if (kit) kit.daylight(null, 0);
    });
    tr(34.5, 36.5, k => { duck('junglenight', 0.15 + 0.85 * k); duck('e2dread', 0.35 + 0.65 * k); }, rawK);
    camTo(34.5, 44.2, { x: 0.4, y: 3.6, z: 13.5 }, { x: HIS.x, y: 1.62, z: HIS.z }, smoothK);
    yawTo(34.5, 44.2, 0.08, 0.0, smoothK);
    pitchTo(34.5, 44.2, -0.34, -0.02, smoothK);
    fade(34.5, 36.4, 1, 0);
    sfx(36.0, 'n3pro4');                         // "I was at the very rear of my section. Facing away from the others. Looking out into the dark."
    /* v11.6: the torch clicks on ON THE GROUND beside the scrape, not in his
       hand — he has none yet — and the lens drops onto it, the beam out
       across the litter, which is the first thing play will ask him to
       pick up */
    step(44.2, () => { stage.gtorchShow(true); stage.gtorchSet(true); });
    sfx(44.2, 'torchclick', 0.7);
    yawTo(44.4, 46.4, 0.0, -0.36, smoothK);
    pitchTo(44.4, 46.4, -0.02, -0.80, smoothK);
    fade(47.6, 48.6, 0, 1);
    step(48.8, () => { armR.visible = true; });
    c.endFade = 1;
    c.keepFade = true;
  }
  /* the walk-in's target: the chapter's own night (the declaration) */
  const NIGHT_TWEEN = null;

