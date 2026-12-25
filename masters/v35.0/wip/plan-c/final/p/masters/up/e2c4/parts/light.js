  const FLARE = {
    stops: [[0.00, '#2a3242'], [0.35, '#3a4152'], [1.00, '#10141c']],
    bg: 0x2a3242,
    /* v12.3: the flare lights the range and must NEVER thicken it. This
       declared 0.016 against the night's 0.012, so `applyDaylight` tweened
       the fog UP for exactly the seconds the boards are meant to be visible:
       at the pop-up bank the FogExp2 fraction went 74.9 % to 91.4 %, and at
       the far bank 91.9 % to 98.8 %. The light arrived and the air closed
       with it. At 0.009 the flare thins the air, which is what a flare
       looks like. */
    fog: [0x2a3038, 0.009],
    hemi: [0xbfd0e8, 0x2a3040, 1.15],
    /* v14.4: 24/-36 IS THE SAME DIRECTION AND INSIDE THE SHADOW CAMERA.
       `applyDaylight` writes this straight onto the moon light, whose target
       is the origin — so at (0, 40, -60) it stood 72.1 m out, past its own
       `shadow.camera.far` of 60, and three.js treats everything outside a
       shadow map as UNSHADOWED. Nothing on the lit range cast a shadow at
       all, and the flare PointLight never sets `castShadow` either: the
       chapter had shadows exactly while its key was 0.06 and meaningless,
       and lost them the moment the range lit up. (0, 24, -36) is the same
       unit vector — so the light angle and the sun halo are unchanged to
       the pixel — at 43.3 m, inside far 60. Fixed chapter-side on purpose:
       raising the engine's far plane would change every episode-1 shadow
       for one episode-2 declaration. */
    key: [0xfff0d8, 0.85, 0, 24, -36],
    fill: [0x8a9ac0, 0.35],
    stars: 0.12, moon: 0,
    sun: 0, clouds: 0,
    vmHemi: [0xbfd0e8, 0x2a3040, 0.95],
    vmKey: [0xfff0d8, 0.75]
  };
  /* v13.2, Chad: "... shooting into the sky, LIGHTING UP the sky." The sky
     used to do nothing at all until the burst, so the climb was a spark
     against unchanged black. This is the same shape as FLARE at about a
     third of its strength and pushed red, tweened in over the climb and
     handed straight on to FLARE at the pop — so the sky reddens under the
     rocket and then opens white when it bursts. Its fog is the night's
     0.012 exactly: a flare must NEVER thicken the air (the v12.3 finding),
     and a climb that is not yet lighting the range must not thin it either. */
  const FLARE_CLIMB = {
    stops: [[0.00, '#3a2028'], [0.35, '#40222a'], [1.00, '#150d12']],
    bg: 0x3a2028,
    fog: [0x2e1a1e, 0.012],
    hemi: [0xd08a78, 0x2a1418, 0.55],
    key: [0xff9a70, 0.30, 0, 40, -60],
    fill: [0x9a5a58, 0.18],
    stars: 0.35, moon: 0,
    sun: 0, clouds: 0,
    vmHemi: [0xd08a78, 0x2a1418, 0.45],
    vmKey: [0xff9a70, 0.28]
  };

  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const LANE = (n) => (n - 4.5) * 2.6;          // lane 1 .. 8, left to right

