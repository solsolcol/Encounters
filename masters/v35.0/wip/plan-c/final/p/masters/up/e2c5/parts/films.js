  /* ------------------------------------------------------------- the film
     35 s, one set, no pocket. It ends ON THE RECOGNITION, so play opens with
     the encik already standing there and the player deciding when to walk
     over — Chad's "I took the chance to speak to him" is the player's to
     take. */
  function intro(c, s, api) {
    const { step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, armR, kit } = api;
    const E = stage.ENC;

    /* v14.5: A was (-11.5, -1.2) — inside the first Kamaz, which is 7 m
       long where the box it replaced was 4.4. It stands in front of the
       noses now, looking down the apron past them — 3.8 m off them, because
       photographed from 2.2 m the first cab filled a quarter of the frame. */
    const A = { x: -11.5, y: 1.80, z: 3.0 };           // the apron, wide
    /* v14.1: B was (-8.0, -3.6), which is INSIDE the third parked truck's
       footprint (x -8.3..-6.1, z -7.7..-3.1) — the shot skimmed 33 cm over
       a cargo deck and looked into a cab two metres away.
       v14.2: AND MOVING IT OUT IN Z ALONE WAS NOT ENOUGH. Photographed at
       t=9 from (-8.2, -1.9), the camera was clear of the footprint and the
       centre ray missed both the cargo roof and the cab — every number said
       it was fixed — and the frame still had the truck's flank filling its
       whole left half at 1.3 m, because x -8.2 sits INSIDE the truck's own
       x-slab, so the thing was beside the lens rather than in front of it.
       On a phone, which crops to the centre third, that is worse, not
       better: ~70 % of the frame width. The lens is clear of the row in X
       as well now, and the pan runs AWAY from it onto the two men, so the
       trucks are the receding row on the left they were dressed to be.
       A centre-ray miss is not a clear frame — photograph it (v6.17). */
    const B = { x: -6.4,  y: 1.70, z: -0.2 };          // clear of the parked row, looking down the line
    const C = { x: -2.0,  y: 1.45, z: 1.4 };           // the form, then the tilt to the stores
    const D = { x:  1.0,  y: 1.66, z: 0.6 };           // across the apron
    const D2 = { x: 3.6,  y: 1.66, z: 1.8 };           // the push-in

    step(0, () => {
      armR.visible = false;
      stage.putEncik();
      stage.encik.group.visible = true;
    });
    fade(0.0, 0.0, 1, 1);
    fade(0.55, 2.40, 1, 0);

    // 1 · the apron in the afternoon, a slow drift
    camTo(0.0, 8.6, A, { x: -9.4, y: 1.74, z: 3.2 }, rawK);
    yawTo(0.0, 8.6, faceFrom(A.x, A.z, 6.0, -1.0), faceFrom(-9.4, 3.2, 8.0, -0.6), rawK);
    pitchTo(0.0, 2.0, 0.10, 0.0, smoothK);
    sfx(0.85, 'n5pro1');                               // 3.08 s → 3.93

    // 2 · the company line, and two men out on the apron
    step(8.6, () => {});
    /* v14.1: and it PANS ALONG the line rather than into it. Photographed at
       t=9, the old start aimed 6 m dead into the block's face and filled the
       frame with balcony rail; it opens looking DOWN the company line with
       the parked row at the left edge, and sweeps 14 degrees onto the two
       men — away from the trucks, so they leave frame as the pan lands. */
    camTo(8.6, 13.0, B, { x: -3.8, y: 1.70, z: -0.5 }, rawK);
    yawTo(8.6, 13.0, faceFrom(B.x, B.z, -2.6, -6.2), faceFrom(-3.8, -0.5, 1.2, -5.2), rawK);
    sfx(4.60, 'n5pro2');                               // 7.55 s → 12.15

    // 3 · the clearance form in his hands, and the tilt up to the stores
    camTo(13.0, 19.4, C, { x: -0.6, y: 1.60, z: 2.2 }, smoothK);
    yawTo(13.0, 19.4, faceFrom(C.x, C.z, -1.4, 5.4), faceFrom(-0.6, 2.2, 0.6, 6.6), smoothK);
    /* v14.1: THE SIGN WAS INVERTED. `pitch.rotation.x` positive is looking
       UP (e2c3's torch-down beat is -0.80), so +0.55 opened this shot on
       31.5 degrees of empty sky and then tilted DOWN, the opposite of what
       its own comments said. It starts on the tarmac ahead of his boots —
       there is no form prop, because the film hides the hands at step 0 —
       and lifts to the block. */
    pitchTo(13.0, 15.4, -0.40, -0.36, smoothK);        // down, at the ground ahead
    pitchTo(15.6, 19.4, -0.36, 0.02, smoothK);         // and up to the block
    sfx(13.30, 'n5pro3');                              // 4.44 s → 17.74

    // 4 · across the apron: a figure by the stores block, and the push-in
    step(19.4, () => {});
    camTo(19.4, 28.6, D, D2, smoothK);
    yawTo(19.4, 28.6, faceFrom(D.x, D.z, E.x, E.z), faceFrom(D2.x, D2.z, E.x, E.z), smoothK);
    pitchTo(19.4, 22.0, 0.02, -0.02, smoothK);
    sfx(20.60, 'n5pro4');                              // 1.96 s → 22.56
    /* v14.1: and the camp carries on somewhere else while he looks at him.
       The last eleven seconds of this film were the room tone and nothing
       else, under a slow push-in; a platoon going past at the far end is the
       one sound this camp makes on its own, it is already in the chapter's
       pack and already warmed, and it costs nothing. */
    sfx(23.50, 'platoonmarch', 0.22);

    fade(29.4, 32.4, 0, 1);
    step(33.2, () => { armR.visible = true; });
    c.endFade = 1;
    /* v14.1: and THE BLACK STAYS. Every other intro in the game sets this
       and this one did not, so `cineEnd`'s `clearCineFade()` dissolved the
       film's own black and showed the apron for a beat under the chapter
       card. `playChapterCard`'s cover() clears the overlay once the card is
       opaque. */
    c.keepFade = true;
  }

