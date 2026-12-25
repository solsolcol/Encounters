  /* ---------------------------------------------------- the light presets
     The room's light is ALL presets and painted glows — never a new light
     (v15.1: a light count changed on screen builds shaders on screen). Five
     stops each, so the sky tweens between any two (chapter 4's shape). CP4
     and CP5 tune them by photograph; §10.2 lists the rest to come. */
  const SHOP_EVE = {                // WORLD S after hours: half the shop's tubes on, the corridor dimmer
    stops: [[0.00, '#3a3a3e'], [0.12, '#333338'], [0.35, '#2c2c31'], [0.65, '#25252a'], [1.00, '#1e1e22']],
    bg: 0x1e1e22, fog: [0x26262a, 0.006],
    hemi: [0xf4ecdc, 0x4a4036, 0.78], key: [0xfff0d8, 0.62, 2, 8, 4], fill: [0xc8d4f0, 0.24],
    stars: 0, moon: 0, sun: 0, clouds: 0,
    vmHemi: [0xf4ecdc, 0x4a4036, 0.85], vmKey: [0xfff0d8, 0.66]
  };
  const NIGHT = {                   // WORLD R at 22:50: the desk lamp on, the city through the window
    stops: [[0.00, '#141c30'], [0.12, '#10182a'], [0.35, '#0c1222'], [0.65, '#080c18'], [1.00, '#04060e']],
    bg: 0x060a14, fog: [0x060a14, 0.0004],
    hemi: [0xc8bcae, 0x1a1418, 0.55], key: [0xffc890, 0.55, -2, 3, -1], fill: [0x8a9ad0, 0.16],
    stars: 0, moon: 0, sun: 0, clouds: 0,
    vmHemi: [0xc8b8a0, 0x1a1418, 0.6], vmKey: [0xffc888, 0.55]
  };
  /* THE ROOM'S OTHER LIGHTS (§10.2). Each is the whole room's light at one moment; the frame's `look` (below, in
     build) pairs it with the window's state, the desk lamp and the screens, so the picture and its light change as one.
     DEEP is 02:47 (the lamp off, the city nearly dark); DUSK the home film's arrival; DAWN, MORNING and AFTERNOON the
     days of the endings and the home film's weeks; HARSH is C's 03:33 (every light in the room on, flat and white);
     RED, AMBER and BLUE are the three possessions, each child's own colour; SURFACE is COME BACK (dark water, the light
     above). */
  const room = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  const DEEP = room({
    stops: [[0.00, '#0a0e1a'], [0.12, '#080b16'], [0.35, '#060912'], [0.65, '#04060c'], [1.00, '#020308']],
    bg: 0x030409, fog: [0x030409, 0.0004],
    hemi: [0x6a78a8, 0x0c0a10, 0.30], key: [0x8a9ad8, 0.16, 6, 3, 1], fill: [0x4a5a8a, 0.10],
    vmHemi: [0x7a88b0, 0x0c0a10, 0.42], vmKey: [0x9aa8d8, 0.22] });
  const DUSK = room({
    stops: [[0.00, '#e8a070'], [0.12, '#c08070'], [0.35, '#6a6488'], [0.65, '#2e3a62'], [1.00, '#141c3a']],
    bg: 0x2a2a44, fog: [0x2a2a44, 0.0004],
    hemi: [0xc8b0a8, 0x2a1e1a, 0.62], key: [0xffa070, 0.62, 6, 2, 1], fill: [0x8a90c8, 0.20],
    vmHemi: [0xd0b8a8, 0x2a1e1a, 0.66], vmKey: [0xffa878, 0.56] });
  const DAWN = room({
    stops: [[0.00, '#dcb8a0'], [0.12, '#c8a49a'], [0.35, '#8a8aa0'], [0.65, '#4a5a7a'], [1.00, '#2a3450']],
    bg: 0x5a6078, fog: [0x5a6078, 0.0004],
    hemi: [0xc0c4d8, 0x2a2a30, 0.66], key: [0xffd0b0, 0.48, 6, 2, 1], fill: [0xa8b0d0, 0.22],
    vmHemi: [0xc8ccdc, 0x2a2a30, 0.72], vmKey: [0xffd8b8, 0.50] });
  const MORNING = room({
    stops: [[0.00, '#e8eef4'], [0.12, '#cfe0ee'], [0.35, '#a8c8e4'], [0.65, '#80aad8'], [1.00, '#5a8cc8']],
    bg: 0xa8c4e0, fog: [0xa8c4e0, 0.0004],
    hemi: [0xf4f2ec, 0x6a6458, 1.10], key: [0xfff4e0, 1.00, 6, 5, 2], fill: [0xc8d8f0, 0.36],
    vmHemi: [0xf4f2ec, 0x6a6458, 1.05], vmKey: [0xfff4e0, 0.85] });
  const AFTERNOON = room({
    stops: [[0.00, '#f4dcb0'], [0.12, '#e8d0a8'], [0.35, '#bcd0e0'], [0.65, '#8fb2d4'], [1.00, '#5f8cc0']],
    bg: 0xb8c4d0, fog: [0xb8c4d0, 0.0004],
    hemi: [0xf8ecd8, 0x6a5a48, 1.05], key: [0xffe0b0, 1.05, 6, 3, -2], fill: [0xc8d0e8, 0.32],
    vmHemi: [0xf8ecd8, 0x6a5a48, 1.0], vmKey: [0xffe4b8, 0.9] });
  const HARSH = room({
    stops: [[0.00, '#0a0e1a'], [0.12, '#080b16'], [0.35, '#060912'], [0.65, '#04060c'], [1.00, '#020308']],
    bg: 0x030409, fog: [0x030409, 0.0004],
    hemi: [0xf4f6f8, 0x8a8a8c, 1.35], key: [0xf8faff, 0.55, 0, 6, 0.5], fill: [0xe8eef8, 0.30],
    vmHemi: [0xf4f6f8, 0x8a8a8c, 1.2], vmKey: [0xf8faff, 0.7] });
  const RED = room({
    stops: [[0.00, '#5a1810'], [0.12, '#481208'], [0.35, '#320c06'], [0.65, '#200804'], [1.00, '#120402']],
    bg: 0x180604, fog: [0x2a0a06, 0.012],
    hemi: [0xff6a4a, 0x2a0604, 0.72], key: [0xff8a5a, 0.70, 6, 2, 1], fill: [0xc83a2a, 0.24],
    vmHemi: [0xff7a5a, 0x2a0604, 0.70], vmKey: [0xff9a6a, 0.6] });
  const AMBER = room({
    stops: [[0.00, '#6a4a18'], [0.12, '#5a3a12'], [0.35, '#42280c'], [0.65, '#2a1806'], [1.00, '#160c02']],
    bg: 0x1c1004, fog: [0x2a1a08, 0.010],
    hemi: [0xffc070, 0x2a1806, 0.70], key: [0xffd090, 0.62, 6, 2, 1], fill: [0xc8904a, 0.22],
    vmHemi: [0xffc880, 0x2a1806, 0.70], vmKey: [0xffd898, 0.58] });
  const BLUE = room({
    stops: [[0.00, '#1a2a4a'], [0.12, '#14223e'], [0.35, '#0e1830'], [0.65, '#080e20'], [1.00, '#040612']],
    bg: 0x060a16, fog: [0x0c1428, 0.010],
    hemi: [0x7aa0e0, 0x0a1020, 0.62], key: [0xa8c4ff, 0.42, 6, 3, 1], fill: [0x4a6ab8, 0.24],
    vmHemi: [0x8aaae0, 0x0a1020, 0.62], vmKey: [0xb0c8ff, 0.5] });
  const SURFACE = room({
    stops: [[0.00, '#0a2a3a'], [0.12, '#08222e'], [0.35, '#061a24'], [0.65, '#04121a'], [1.00, '#020a10']],
    bg: 0x020a10, fog: [0x04141e, 0.035],
    hemi: [0x5ab0c8, 0x020608, 0.48], key: [0x9adcf0, 0.40, 0, 8, 0], fill: [0x2a6a8a, 0.18],
    vmHemi: [0x6ab8d0, 0x020608, 0.55], vmKey: [0xa8e0f0, 0.45] });
  /* WORLD M's two (§4.1c, CP5): the hall by candlelight for the counter's film M — dark, warm, the light low from the
     candles on the table before the monk (+x of the three), their faces and his lit warm (CP13, by photograph: his face
     reads kind in it, never shadowed — he is where the compassion comes from); and first light
     for ending D (CP8 tunes it) — pale gold low in the east, the sky blue-grey to pink, the hall's lamps still lit */
  const TEMPLE_NIGHT = room({
    stops: [[0.00, '#0c0e18'], [0.12, '#0a0b14'], [0.35, '#080810'], [0.65, '#06060c'], [1.00, '#040408']],
    bg: 0x050508, fog: [0x0a0806, 0.035],
    hemi: [0xffb878, 0x140c08, 0.34], key: [0xffa860, 0.78, 4, 1.0, 0.6], fill: [0x5a4a80, 0.07],
    vmHemi: [0xffc890, 0x140c08, 0.4], vmKey: [0xffb070, 0.6]
  });
  const TEMPLE_DAWN = room({
    stops: [[0.00, '#f3c59a'], [0.12, '#e6b2a2'], [0.35, '#b8a6b8'], [0.65, '#8696b4'], [1.00, '#5a6a94']],
    bg: 0x8a96b0, fog: [0xc8b8b0, 0.006],
    hemi: [0xffe8d0, 0x4a4038, 0.85], key: [0xffd8a8, 0.9, 8, 3.0, 4], fill: [0xb8c8f0, 0.3],
    vmHemi: [0xffe8d0, 0x4a4038, 0.9], vmKey: [0xffd8a8, 0.85]
  });
  /* CP8: ending A's days — DRAINED, a grey afternoon with the colour gone out of it (his own balance worn down; never a
     cold coming for him, §2.4 3) — and ending D's years at the temple, first light in other seasons (the hot months'
     gold, the rains' grey) */
  const DRAINED = room({
    stops: [[0.00, '#b8bcc0'], [0.12, '#aeb2b6'], [0.35, '#9a9ea4'], [0.65, '#868a90'], [1.00, '#70747a']],
    bg: 0x9a9ea4, fog: [0x9a9ea4, 0.0004],
    hemi: [0xd8dadc, 0x4a4a4c, 0.80], key: [0xe0e0e0, 0.55, 6, 3, -2], fill: [0xb8bcc4, 0.26],
    vmHemi: [0xd8dadc, 0x4a4a4c, 0.82], vmKey: [0xe0e0e0, 0.6] });
  const TEMPLE_DAWN_HOT = room({
    stops: [[0.00, '#ffd08a'], [0.12, '#f4bc84'], [0.35, '#c8a8a0'], [0.65, '#9098b0'], [1.00, '#64709a']],
    bg: 0x9aa0b4, fog: [0xd8c0a0, 0.006],
    hemi: [0xfff0d0, 0x5a4a38, 0.95], key: [0xffd090, 1.05, 8, 3.0, 4], fill: [0xc0c8e8, 0.28],
    vmHemi: [0xfff0d0, 0x5a4a38, 0.95], vmKey: [0xffd090, 0.9] });
  const TEMPLE_DAWN_RAIN = room({
    stops: [[0.00, '#a8b0bc'], [0.12, '#9aa2ae'], [0.35, '#8890a0'], [0.65, '#727a8c'], [1.00, '#5a6276']],
    bg: 0x7a8292, fog: [0x8a929e, 0.014],
    hemi: [0xd0d8e4, 0x3a3e46, 0.78], key: [0xc8d0dc, 0.6, 8, 3.0, 4], fill: [0xa8b4c8, 0.32],
    vmHemi: [0xd0d8e4, 0x3a3e46, 0.8], vmKey: [0xc8d0dc, 0.6] });
  /* (v24.7) ending D's morning under the oak (its own place now, not chapter 4's hall): the sun up a little higher than the
     temple's first light and clear, the fog the mist's own pale grey and a shade thicker, so the grove behind the monk
     stands back in it (only colours and amounts — the light count the same, so no program is built on screen, v15.1) */
  const TEMPLE_MORN = room({
    stops: [[0.00, '#c8d4e0'], [0.12, '#b8c6d6'], [0.35, '#9cb0c8'], [0.65, '#7c92b0'], [1.00, '#5a7096']],
    bg: 0xb4bcc4, fog: [0xc6cac8, 0.011],
    hemi: [0xfff2e2, 0x56523e, 0.92], key: [0xffe4ba, 1.0, 8, 4.5, 3.6], fill: [0xc0d0ec, 0.30],
    vmHemi: [0xfff2e2, 0x56523e, 0.92], vmKey: [0xffe4ba, 0.9] });
  const PRESETS = { NIGHT, DEEP, DUSK, DAWN, MORNING, AFTERNOON, HARSH, RED, AMBER, BLUE, SURFACE, SHOP_EVE, TEMPLE_NIGHT, TEMPLE_DAWN, TEMPLE_MORN, DRAINED };

