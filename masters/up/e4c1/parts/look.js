  /* ---------------------------------------------------- the light presets (§10.2)
     Light is presets and painted glows — never a new light on screen (v15.1). Five stops each, so the sky tweens
     between any two. Tuned by photograph at CP4–CP6. The yard's sky is the generated storm dome (e4sky); the stops
     only matter where the dome is not drawn. */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  const YARD0 = sky({                 // the yard, arriving: warm gold under the storm deck, long shadows
    stops: [[0.00, '#e8b888'], [0.12, '#c8a48c'], [0.35, '#8a86a0'], [0.65, '#5a5a7c'], [1.00, '#3a3a58']],
    bg: 0x5a5a72, fog: [0x9a8a7a, 0.0065],
    hemi: [0xffe2bc, 0x5a4a30, 0.95], key: [0xffc27a, 1.25, -30, 9, 14], fill: [0x8a84b4, 0.30],
    vmHemi: [0xffe2bc, 0x5a4a30, 0.95], vmKey: [0xffc884, 1.0] });
  const YARD1 = sky({                 // the yard, waiting: the gold going grey
    stops: [[0.00, '#c8a890'], [0.12, '#a8988e'], [0.35, '#787890'], [0.65, '#505070'], [1.00, '#343452']],
    bg: 0x50506a, fog: [0x86807e, 0.0075],
    hemi: [0xe8d8c4, 0x4a4234, 0.82], key: [0xffcc90, 0.85, -30, 9, 14], fill: [0x8282aa, 0.30],
    vmHemi: [0xe8d8c4, 0x4a4234, 0.85], vmKey: [0xffd0a0, 0.8] });
  const YARD2 = sky({                 // the yard, his number called: the storm deck over the sun
    stops: [[0.00, '#8a8890'], [0.12, '#76768a'], [0.35, '#5c5c7a'], [0.65, '#40405e'], [1.00, '#2a2a44']],
    bg: 0x3c3c56, fog: [0x6a6a7a, 0.0095],
    hemi: [0xb4bacc, 0x34322c, 0.58], key: [0xc0c4dc, 0.32, -20, 14, 10], fill: [0x7078a0, 0.30],
    vmHemi: [0xc0c6d4, 0x34322c, 0.66], vmKey: [0xd0d0e4, 0.48] });
  const ROOM = sky({                  // the receiving room: the tube's green-white, the louvres' blue, candle amber
    stops: [[0.00, '#5a6070'], [0.12, '#4c5266'], [0.35, '#3c4258'], [0.65, '#2c3046'], [1.00, '#1c2034']],
    bg: 0x2a3040, fog: [0x2a3040, 0.0004],
    hemi: [0xd8f0e4, 0x3a3428, 0.78], key: [0xe8fff4, 0.55, 0, 6, 1], fill: [0x8aa0c8, 0.26],
    vmHemi: [0xd8f0e4, 0x3a3428, 0.82], vmKey: [0xe8fff4, 0.6] });
  const DARK = sky({                  // the power cut: two candles and the black between lightning
    stops: [[0.00, '#141826'], [0.12, '#10131e'], [0.35, '#0c0e18'], [0.65, '#080a12'], [1.00, '#04050a']],
    bg: 0x05060c, fog: [0x05060c, 0.0004],
    hemi: [0xffb878, 0x0c0806, 0.26], key: [0xffa860, 0.42, -1, 1.2, -1], fill: [0x4a5a8a, 0.08],
    vmHemi: [0xffc488, 0x0c0806, 0.34], vmKey: [0xffb070, 0.42] });
  const FLASH = sky({                 // the storm's lightning held long enough to see the room by (WHAT CHANGED?'s lit beat)
    stops: [[0.00, '#3a4660'], [0.12, '#2e3a52'], [0.35, '#222c44'], [0.65, '#161e32'], [1.00, '#0c1222']],
    bg: 0x141c2c, fog: [0x141c2c, 0.0004],
    hemi: [0xd8e4ff, 0x23262e, 1.0], key: [0xe2ecff, 1.05, 1.6, 3, 2.2], fill: [0x8aa0d8, 0.42],
    vmHemi: [0xd8e4ff, 0x23262e, 0.95], vmKey: [0xe2ecff, 0.85] });
  const HUSH = sky({                  // the room after the storm: the candles, and the washed grey-blue through the louvres
    stops: [[0.00, '#56606e'], [0.12, '#48525e'], [0.35, '#3a424e'], [0.65, '#2c323c'], [1.00, '#1e222a']],
    bg: 0x262c36, fog: [0x262c36, 0.0004],
    hemi: [0xc0cede, 0x2a2622, 0.52], key: [0xffb070, 0.44, -1, 1.2, -1], fill: [0x8aa0c8, 0.24],
    vmHemi: [0xc8d4e4, 0x2a2622, 0.58], vmKey: [0xffb878, 0.44] });
  const AFTER = sky({                 // the hush: washed silver-blue, dripping eaves
    stops: [[0.00, '#c8d0dc'], [0.12, '#b0bccc'], [0.35, '#8c9cb4'], [0.65, '#6a7c98'], [1.00, '#4c5c7a']],
    bg: 0x7a8aa4, fog: [0xa8b4c4, 0.006],
    hemi: [0xdce6f0, 0x4a4c48, 0.86], key: [0xe8eef8, 0.50, -20, 12, 8], fill: [0xa8b8d4, 0.32],
    vmHemi: [0xdce6f0, 0x4a4c48, 0.86], vmKey: [0xe8eef8, 0.55] });
  const ROAD = sky({                  // the film's road: low gold sun under the violet storm wall
    stops: [[0.00, '#f0b878'], [0.12, '#d49a80'], [0.35, '#8a7a9c'], [0.65, '#55507a'], [1.00, '#363256']],
    bg: 0x56506e, fog: [0xa89070, 0.0045],
    hemi: [0xffe4c0, 0x4a5a30, 1.0], key: [0xffb868, 1.45, -40, 6, 4], fill: [0x8a80b8, 0.32],
    vmHemi: [0xffe4c0, 0x4a5a30, 1.0], vmKey: [0xffc078, 1.1] });
  const SHOP = sky({                  // his own shop at dawn: clean white, pale timber, soft daylight
    stops: [[0.00, '#e8ecf0'], [0.12, '#dfe4ea'], [0.35, '#cfd6e0'], [0.65, '#bcc6d4'], [1.00, '#a8b4c6']],
    bg: 0xc8d0da, fog: [0xd8dee6, 0.004],
    hemi: [0xf4f6f8, 0x8a8478, 1.10], key: [0xfff4e4, 0.70, 0, 6, 6], fill: [0xd0dcec, 0.36],
    vmHemi: [0xf4f6f8, 0x8a8478, 1.05], vmKey: [0xfff4e4, 0.75] });
  /* (v24.23) TAXI's light lifted — the hemisphere's ground from black to the city's glow coming up through the windows,
     the key and the fill about doubled — so the seats, the roof and the doors read in the dark (Chad, 31 Oct: "do as
     you suggested"; photographed, two thirds of a phone's frame had been black). The sky behind the city's strips is
     the strip's own now, so `bg` stands */
  const TAXI = sky({                  // Singapore at night in the rain: sodium and LED on wet glass
    stops: [[0.00, '#2a2030'], [0.12, '#201a2a'], [0.35, '#161424'], [0.65, '#0e0e1a'], [1.00, '#06060e']],
    bg: 0x08080e, fog: [0x1a1620, 0.02],
    hemi: [0xffb070, 0x2c2632, 0.42], key: [0xffc080, 0.3, 0, 4, 2], fill: [0x6a80c0, 0.16],
    vmHemi: [0xffb878, 0x0a0a10, 0.3], vmKey: [0xffc888, 0.28] });
  const GREY = sky({                  // the coda's dawn in the shop, drained a third toward grey (the fog begins)
    stops: [[0.00, '#c4c6c8'], [0.12, '#babcbe'], [0.35, '#aaacb0'], [0.65, '#989a9e'], [1.00, '#86888c']],
    bg: 0xa8aaae, fog: [0xb4b6ba, 0.008],
    hemi: [0xdcdcdc, 0x6a6a6a, 0.92], key: [0xe4e4e4, 0.45, 0, 6, 6], fill: [0xc0c4c8, 0.30],
    vmHemi: [0xdcdcdc, 0x6a6a6a, 0.92], vmKey: [0xe4e4e4, 0.5] });
  const SHOPDARK = sky({              // his shop before the shutter is up: the morning only under its edge (the opening's first seconds)
    stops: [[0.00, '#3a3e46'], [0.12, '#33363e'], [0.35, '#2a2d34'], [0.65, '#22242a'], [1.00, '#1a1b20']],
    bg: 0x1c1e24, fog: [0x2a2c32, 0.004],
    hemi: [0xc8ccd4, 0x2a2622, 0.22], key: [0xfff0dc, 0.2, 0, 1.2, 6], fill: [0x8a94a8, 0.08],
    vmHemi: [0xc8ccd4, 0x2a2622, 0.3], vmKey: [0xfff0dc, 0.2] });
  const PRESETS = { YARD0, YARD1, YARD2, ROOM, DARK, FLASH, HUSH, AFTER, ROAD, SHOP, SHOPDARK, TAXI, GREY };
