/* Episode 4 · Chapter 3 · "I Finally Found My Answers"
   ---------------------------------------------------------------------------
   THE THIRD CHAPTER OF CASE FILE 4, "The Teacher In White": S1·12. For years he has carried the same questions and
   nobody could answer them. He goes up to a Wai Kru in Udon Thani with the group from the forum. It is the loudest,
   brightest day he has seen: a dozen masters of every kind, a few hundred people in white, petals in everybody's
   hair. One man in white holds his eyes. The next morning he is brought to him, tells him everything, and is
   answered. What Grandmaster Pho teaches first is control: to open, and to close. Then he says where the road goes,
   and waits.

   THIS FILE IS GENERATED (masters/v26.0/assemble.py, from masters/v26.0/parts/*.js): edit the parts and assemble
   again, never this file. docs/V26.0-E4C3-PLAN.md is the design (§4 every beat and line); docs/V26.0-E4C3-BUILD.md is
   where the build stands; masters/v26.0/script/lines.py is every line it speaks.

   THE ONE IDEA (the plan's §3.7): the world is loud and he is shut; one man in white is quiet and open. Noise against
   stillness, colour against white, many against one; at the close the two meet, in a bai sri held between four hands.

   THE PLACE IS CHAD'S PHOTOGRAPHS (11 Nov 2026: "You have to build out this chapter environment exactly to how the
   photos look like"): Grandmaster Pho's own Wai Kru, outdoors on bright green turf before a wooden hall with a red
   tiled roof. The tracker's §10 is the ground measured out from the twelve photographs (x east, z south, the origin
   the middle of the turf), and every place below is that plan's. The photographs themselves are not in this
   repository (it is public) and nobody in them is copied.

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain). Every master here is sincere and
   kind; the trances are other people's devotion, in daylight, with their friends standing by, never played for a
   scare or a laugh; Grandmaster Pho is kind in all four endings, and what each costs comes from the player's own
   answer. Nothing of the trade, no prediction, no miracle, no word against another master. GOLD is his alone.

   HE IS NEVER SEEN: every shot of every film is his eyes. NO HAUNTING (`ghost: null`): the one moment of fear is his
   own hands beginning to move, and it is answered by a look. THE ENDING STAYS IN THE PRESENT ("Tomorrow we begin."):
   his cultivation is what the later chapters are for (the plan's §1.2). */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (the plan's §3.7: three movements, three looks)
     Light is presets and painted light, never a lamp added or removed on screen (v15.1). x is east and z south, so a
     key at (17, 20, 10) is the photographs' sun: east-south-east, about 45 degrees up (photograph 10's shadows). */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  const DAY1 = sky({                  // day one, late morning: hard sun, a deep clear blue, colour at full strength
    stops: [[0.00, '#cfe2f2'], [0.10, '#a6cbee'], [0.30, '#69a5e4'], [0.60, '#3f82d6'], [1.00, '#2b67c2']],
    bg: 0xbcd6ee, fog: [0xcfdfee, 0.0022],
    hemi: [0xe2eeff, 0x7a8452, 1.02], key: [0xfff3de, 2.05, 17, 20, 10], fill: [0xbcd4f0, 0.36],
    sun: 1, clouds: 0.22,
    vmHemi: [0xe8f0ff, 0x8a906c, 1.0], vmKey: [0xfff0d8, 0.95] });
  /* (the night's key is the candles' own light: warm, low, from before the tables, so what stands on them is lit on
     the faces he sees; the fog is thick and black, so the light dies a few metres behind them and the hall is dark) */
  const NIGHT = sky({                 // the night between: the offering tables by their own candles; black and gold
    stops: [[0.00, '#15121a'], [0.12, '#100f17'], [0.35, '#0b0b13'], [0.65, '#07080e'], [1.00, '#04050a']],
    bg: 0x06070b, fog: [0x08070a, 0.05],
    hemi: [0x343650, 0x1a120a, 0.13], key: [0xffa850, 0.62, 1.5, 1.7, 10], fill: [0x3c4468, 0.05],
    stars: 0.9, moon: 0.3,
    vmHemi: [0x3a3c58, 0x1a130c, 0.4], vmKey: [0xffb868, 0.4] });
  /* THE RENTED ROOM (the film between the days): the window from inside. The key comes in through it (from the north,
     low); the engine's fill stands south and above, which in that room is the lamp behind him */
  const ROOM0 = sky({                 // the last of the night: the window dark blue, stars
    stops: [[0.00, '#1c2233'], [0.10, '#181d2e'], [0.30, '#111627'], [0.60, '#0b0f1c'], [1.00, '#070a14']],
    bg: 0x0c0f1a, fog: [0x0c0f1a, 0.004],
    hemi: [0x4a4a66, 0x2a1c10, 0.42], key: [0x8aa2d4, 0.55, 0, 3.4, -10], fill: [0xffb878, 0.26],
    stars: 0.85, moon: 0,
    vmHemi: [0x3a3c58, 0x1a130c, 0.4], vmKey: [0xffb868, 0.4] });
  const ROOM1 = sky({                 // the same window at first light
    stops: [[0.00, '#f8c88e'], [0.16, '#f2ba8c'], [0.36, '#b8aebe'], [0.62, '#7088b4'], [1.00, '#405488']],
    bg: 0x9a94a0, fog: [0xa29a9c, 0.004],
    hemi: [0x9a98b0, 0x3a2a1c, 0.66], key: [0xffc68c, 1.2, 0, 2.2, -10], fill: [0xffc088, 0.2],
    stars: 0.06, moon: 0,
    vmHemi: [0x3a3c58, 0x1a130c, 0.4], vmKey: [0xffb868, 0.4] });
  /* (photographed beside day one, the first dawn was day one a little yellower: an even light and no mist to see. The
     sun is low in the east-south-east, BEHIND the bench as he walks up to it, so the morning is a backlight: the sky's
     own light is held down and cooled, the key is deeper gold, and the air is thick enough that the far side of the
     turf goes into it) */
  const DAWN = sky({                  // day two, early: a low gold sun, ground mist, long shadows across the turf
    stops: [[0.00, '#f8cf98'], [0.08, '#f4cba6'], [0.24, '#d6cfc6'], [0.55, '#9db9d6'], [1.00, '#6a94c4']],
    bg: 0xeccfa8, fog: [0xecd4b0, 0.016],
    hemi: [0xe4e2ec, 0x8a8058, 0.72], key: [0xffb866, 2.0, 22, 7.5, 9], fill: [0xa8bcdc, 0.2],
    sun: 1, clouds: 0.35,
    vmHemi: [0xffeeda, 0x8e866a, 0.92], vmKey: [0xffd8a4, 0.85] });
  const OPENED = sky({                // the same dawn with the door open: the light widened, warmer and higher (OPEN)
    stops: [[0.00, '#fff0cc'], [0.08, '#ffe9c4'], [0.24, '#f2e6d6'], [0.55, '#c2daf0'], [1.00, '#8fb8e4']],
    bg: 0xfff0d4, fog: [0xfff0d0, 0.0105],
    hemi: [0xfff2dc, 0x8a8658, 1.18], key: [0xffd696, 2.3, 22, 7.5, 9], fill: [0xd0def0, 0.44],
    sun: 1, clouds: 0.35,
    vmHemi: [0xfff6e6, 0xa29a78, 1.15], vmKey: [0xffe2b4, 1.05] });
  const SHUT = sky({                  // ending D: closed, and staying closed; the same morning gone plain and flat
    stops: [[0.00, '#dcdcd8'], [0.08, '#d6d8d8'], [0.24, '#c8ced4'], [0.55, '#aebccc'], [1.00, '#92a6be']],
    bg: 0xd4d6d4, fog: [0xd6d8d6, 0.007],
    hemi: [0xe6e8ea, 0x74746a, 0.9], key: [0xf2ece2, 1.0, 22, 9, 9], fill: [0xc4ccd6, 0.34],
    sun: 0.5, clouds: 0.5,
    vmHemi: [0xeceef0, 0x8a8a80, 0.9], vmKey: [0xf2ece2, 0.7] });
  const AFTERNOON = sky({             // day two, the afternoon (ending B's long sit): the sun gone west and yellow
    stops: [[0.00, '#f4e2b4'], [0.10, '#e6dab6'], [0.30, '#b6cadc'], [0.60, '#7ea8d6'], [1.00, '#5688c6']],
    bg: 0xe6dcba, fog: [0xe8dcb8, 0.004],
    hemi: [0xfff0d0, 0x74744a, 0.96], key: [0xffd88c, 1.75, -20, 9, 6], fill: [0xb8cce6, 0.32],
    sun: 1, clouds: 0.3,
    vmHemi: [0xfff2da, 0x8e8a66, 0.95], vmKey: [0xffe0a4, 0.9] });
  const DUSK = sky({                  // day two, dusk: the bulbs under the shed's roof come on (painted, never a lamp)
    stops: [[0.00, '#fb923a'], [0.16, '#f4743a'], [0.38, '#e25c3e'], [0.64, '#b84a4e'], [1.00, '#5e3660']],
    bg: 0xa06a66, fog: [0xa87068, 0.006],
    hemi: [0xd4a498, 0x3c3630, 0.5], key: [0xff8c4a, 0.9, -24, 4, 3], fill: [0x7078a8, 0.2],
    sun: 0.6, clouds: 0.4, stars: 0.15,
    vmHemi: [0xdcc0b0, 0x4a4640, 0.66], vmKey: [0xffa868, 0.55] });
  /* (the same dusk with the door open: ending B's close is at dusk, and OPEN there is that dusk widened and warmed) */
  const DUSKOPEN = Object.assign({}, DUSK, { bg: 0xb88470, fog: [0xc08a70, 0.0075], hemi: [0xf4ceb0, 0x4c4238, 0.9], key: [0xffb070, 1.35, -24, 4, 3], fill: [0x8c94c4, 0.32] });
  /* HIS COUNTER AT NIGHT (the opening film): the shop dark, one lamp over the glass. The key is that lamp: warm, from
     above and a little behind him; nothing else is lit */
  const COUNTER = sky({
    stops: [[0.00, '#0c0906'], [0.5, '#0a0806'], [1.00, '#070605']],
    bg: 0x0a0806, fog: [0x0a0806, 0.02],
    hemi: [0x5a4a3c, 0x1a120c, 0.34], key: [0xffd6a4, 1.9, -1.6, 8, -3.2], fill: [0x39425a, 0.1],
    vmHemi: [0x5a4a3c, 0x1a120c, 0.4], vmKey: [0xffd6a4, 0.6] });
  /* INSIDE THE HALL (v26.18: the morning's meeting moved inside it). The sky and the sun stay each hour's own, for what
     the doors show; the light on what stands in the room is the room's: its lamps are on (his photographs), so it is even,
     near white and from above, whatever the hour, and the hour is told by the glass (b_world1h.js hallGlass) and by how
     much of the day's colour comes in. The air inside is clear: the ground's mist would grey the far wall 17 m away */
  const HALLDAY = Object.assign({}, DAWN, { fog: [0xecd4b0, 0.0016], hemi: [0xf2f4fa, 0xa89e8c, 1.1], key: [0xfdf6ea, 0.85, -3, 12, 4], fill: [0xffe2c0, 0.22], vmHemi: [0xf4f4f8, 0x9a9488, 1.0], vmKey: [0xfff2e0, 0.7] });
  const HALLOPEN = Object.assign({}, OPENED, { fog: [0xfff0d0, 0.0014], hemi: [0xfff6e6, 0xb0a68c, 1.35], key: [0xfff0d0, 1.05, -3, 12, 4], fill: [0xffe8c8, 0.34] });
  const HALLSHUT = Object.assign({}, SHUT, { fog: [0xd6d8d6, 0.0014], hemi: [0xe4e6e8, 0x8a8a84, 0.92], key: [0xeef0f0, 0.7, -3, 12, 4], fill: [0xc4ccd6, 0.2] });
  const HALLNOON = Object.assign({}, AFTERNOON, { fog: [0xe8dcb8, 0.0014], hemi: [0xfff0d4, 0xa49a80, 1.05], key: [0xffe6b0, 0.85, -3, 12, 4], fill: [0xffdca0, 0.3] });
  const HALLDUSK = Object.assign({}, DUSK, { fog: [0x4a3a3a, 0.0014], hemi: [0xe8ecf6, 0x8a8478, 0.95], key: [0xf4f6ff, 0.75, -3, 12, 4], fill: [0xffd8a8, 0.2] });
  const HALLDUSKOPEN = Object.assign({}, DUSKOPEN, { fog: [0x6a4a3c, 0.0014], hemi: [0xfff0dc, 0xa0907a, 1.25], key: [0xffe8c8, 1.0, -3, 12, 4], fill: [0xffd8a0, 0.3] });
  const PRESETS = { DAY1, NIGHT, DAWN, OPENED, SHUT, AFTERNOON, DUSK, DUSKOPEN, ROOM0, ROOM1, COUNTER, HALLDAY, HALLOPEN, HALLSHUT, HALLNOON, HALLDUSK, HALLDUSKOPEN };

  /* every line's length: an ESTIMATE at the speaker's pace until its take is measured at M7 (the registry will carry
     the same numbers); the queue books its window by it and every film's times are built from it, so a re-said line
     moves what follows it. The names are QUOTED on purpose: build.py gives a sound to a chapter's own pack only when
     the chapter names it in quotes (v21.1). Written by masters/v26.0/script/secs.py from masters/v26.0/script/lines.py. */
  /* SECS BEGIN */
  const SECS = {      // 95 of 95 MEASURED from their takes; the rest estimated at the speaker's pace
    /* him */
    'q3o1': 4.01, 'q3o2': 1.69, 'q3o3': 2.89, 'q3o4': 5.37, 'q3o5': 11.85, 'q3o6': 6.17, 'q3v': 4.41, 'q3p1': 0.97,
    'q3m0': 5.69, 'q3m1': 5.93, 'q3w1': 2.33, 'q3w2': 4.25, 'q3w3': 6.81, 'q3u1': 1.93, 'q3u2': 3.13, 'q3u3': 6.49,
    'q3c1': 2.81, 'q3c2': 2.33, 'q3c3': 7.21, 'q3t1': 7.13, 'q3t2': 5.49, 'q3t3': 6.33, 'q3t4': 4.17, 'q3t8': 1.07,
    'q3a1': 7.61, 'q3A0': 2.33, 'q3A1': 7.61, 'q3A2': 6.01, 'q3A3': 6.09, 'q3B0': 5.69, 'q3B1': 15.05, 'q3B2': 2.89,
    'q3B3': 5.21, 'q3B4': 1.83, 'q3B5': 5.69, 'q3C0': 7.05, 'q3C1': 6.57, 'q3C2': 1.21, 'q3C3': 1.77, 'q3C4': 5.13,
    'q3D0': 5.93, 'q3D1': 2.97, 'q3D2': 7.85, 'q3D3': 10.21, 'q3D4': 4.33, 'q3D5': 5.85, 'q3z1': 7.61, 'q3K1': 8.01,
    'q3A': 3.45, 'q3B': 4.17, 'q3C': 4.09, 'q3D': 3.85,
    /* Ton */
    'tn3a1': 2.89, 'tn3a2': 6.33, 'tn3d1': 2.65, 'tn3m1': 1.45, 'tn3m2': 4.56, 'tn3c1': 5.61, 'tn3c2': 4.25,
    'tn3n1': 1.61, 'tn3h1': 4.33, 'tn3h2': 2.09, 'tn3A1': 2.09,
    /* the woman at his bench */
    'ds3c1': 7.37, 'ds3p1': 2.03,
    /* Grandmaster Pho */
    'ph3g1': 4.41, 'ph3n1': 8.73, 'ph3n2': 5.75, 'ph3n3': 11.37, 'ph3n4': 6.57, 'ph3b0': 1.87, 'ph3b1': 0.71,
    'ph3b2': 0.73, 'ph3b3': 3.04, 'ph3b4': 4.1, 'ph3bx': 0.77, 'ph3by': 3.29, 'ph3b5': 5.77, 'ph3p1': 6.09,
    'ph3A1': 3.13, 'ph3A2': 5.53, 'ph3B1': 1.38, 'ph3B2': 3.93, 'ph3B3': 1.53, 'ph3B4': 2.89, 'ph3C1': 6.09,
    'ph3C2': 2.33, 'ph3C3': 9.12, 'ph3D1': 3.04, 'ph3D2': 4.49, 'ph3D3': 2.95, 'ph3D4': 2.73, 'ph3z0': 6.14,
    'ph3z1': 6.25, 'ph3z2': 1.77
  };
  /* SECS END */

  /* A FILM'S TIMES are built from SECS: a list of ['line', gap] (the line starts where the last thing ended; `gap`
     seconds follow it), [secs] (a pause) and ['@mark'] (a named moment). The answer maps every line and mark to its
     start on the film's own clock, and `end` to where the list ends, so the cues (below the build) and the pictures
     (inside it) read the same numbers, and a re-measured take moves everything after it (v5.15). */
  function tl(start, list) {
    const T = {}; let t = start;
    for (const it of list) {
      if (typeof it[0] === 'number') { t += it[0]; continue; }
      if (it[0][0] === '@') { T[it[0].slice(1)] = t; continue; }
      T[it[0]] = t; t += (SECS[it[0]] || 2.5) + (it[1] || 0);
    }
    T.end = t;
    return T;
  }

  /* THE FILM OF THE FESTIVAL (§4.1 P3): the dance; the cut to the masters, and those who go up; the lens along the
     masters to the one in white */
  const FEST = tl(0, [['@dance'], [3.2], ['tn3d1', 1.07], ['q3m0', 1.4], ['@cut'], [1.2], ['@masters'], [1.8], ['q3m1', 3.4],
                      ['@sweep'], [4.2], ['q3w1', 0.64], ['q3w2', 0.6], ['q3w3', 0.3], ['@black'], [1.2]]);
  /* (the moments inside it that the pictures and the cues both read. The cut to the man whose arms rise lands on the
     second half of the line said over it, "and some of them went somewhere I could not follow": HALF is where that
     half begins, as a share of the take, re-measured from the take's own word timings when it is made) */
  { const T = FEST, HALF = 0.51;
    T.man = T.q3m1 + HALF * SECS['q3m1'];     // the cut to the man
    T.pet = T.masters + 3.0;                  // the hermit's hands leave her bai sri for a handful of petals
    T.throw = T.pet + 1.7;                    // and it is thrown
    T.low = T.man + 0.4;                      // she sets her bai sri down (behind the cut)
    T.pho = T.q3w2 - 0.12;                    // the cut in to the man in white
    T.cheer = T.q3w2 + 1.3;                   // his own handful, over those who kneel to him (photograph 1)
    T.throw2 = T.cheer + 1.3;
    /* (v26.12, Chad, 14 Nov 2026: "can you maybe add a voiceline to the guy as he trances?": he cries out in the pause
       after the line said over him, a gasp and then a long cry with no word in it. The pause is 3.4 s where it was 2.4,
       so the cry ends in his own shot and not over the cut to the masters) */
    T.cry = T.q3m1 + SECS['q3m1'] + 0.35; }

  /* THE NIGHT BETWEEN (§4.2): five pictures and no word until the last. The group's photograph in the afternoon, his
     bai sri still in his hands; the banners against a red evening; the offering tables by their own candles; his bai
     sri on the sill of a rented room as the window pales; first light on the turf, and Ton */
  const BETW = tl(0, [[0.6], ['@n1'], [0.8], ['ds3p1', 1.4], ['@n2'], [3.3], ['@n3'], [3.8], ['@n4'], [4.0], ['@n5'], [2.0], ['tn3n1', 0.9]]);

  /* THE TELLING (§4.3 P7; v26.8, Chad, 13 Nov 2026: "Just focus on his sensitivity, him unable to control his body
     movements when hearing chanting, him feeling the distinct energy of different amulets, and him opening up his body
     to kumanthongs before. Be direct and straightforward."): his four sentences, a breath between each; "He listened.";
     a short black */
  const TELL = tl(0, [[0.9], ['q3t1', 0.8], ['q3t2', 0.9], ['q3t3', 0.9], ['q3t4', 1.5], ['q3t8', 1.5], ['@black'], [0.6]]);
  /* THE ANSWERS (§4.3 P8; v26.8, Chad: "greatly shortened and more straight to the point. Start with talking about how
     different people bring different things and baramee from past lives to the present life, how the player is born with
     a gift and a mission, and how he should learn to control it by opening and closing at will"): out of that black; his
     line; Grandmaster Pho's three; his eyes close a moment (@blink); the first teaching in one line; it ends in the clear
     on play's own picture */
  const ANSW = tl(0, [[0.6], ['q3a1', 0.9], ['ph3n1', 1.1], ['ph3n2', 1.2], ['ph3n3', 1.0], ['@blink'], [0.7], ['ph3n4', 2.2]]);
  /* (where the words a look is cued on begin inside each take, in seconds from its start: the picked takes' own word
     timings (faster-whisper on this machine, v26.8). Re-measure them when a take changes: "Different" and "and
     different baramee" in ph3n1; "You were born" and "and with a mission" in ph3n2; "Without control" and "You opened"
     in ph3n3; "To open" in ph3n4) */
  const ANSW_WORDS = { n1diff: 5.00, n1and: 7.08, n2born: 2.56, n2and: 4.00, n3wo: 2.86, n3you: 7.14, n4to: 2.48 };

  /* THE FOUR ENDINGS (§4.5): each its own road to the same place; `close` is where the close all four share begins */
  const ENDT = {
    A: tl(0, [[0.9], ['q3A0', 0.5], ['@long'], [1.8], ['ph3A1', 0.7], ['q3A1', 0.8], ['ph3A2', 0.9], ['@bow'], [3.2], ['@ton'], [1.3], ['tn3A1', 0.7],
              ['@mats'], [1.6], ['q3A2', 1.0], ['q3A3', 1.4], ['@close']]),
    B: tl(0, [[0.9], ['q3B0', 0.9], ['ph3B1', 0.8], ['ph3B2', 1.0], ['q3B1', 0.9], ['ph3B3', 0.4], ['@silence'], [2.6], ['q3B2', 1.4],
              ['@edge'], [1.7], ['q3B3', 1.2], ['@dusk'], [3.6], ['@back'], [1.3], ['q3B4', 0.9], ['ph3B4', 1.1], ['q3B5', 1.3], ['@close']]),
    C: tl(0, [[0.9], ['q3C0', 0.9], ['ph3C1', 0.8], ['ph3C2', 0.5], ['@turn'], [3.2], ['q3C1', 1.1], ['@backto'], [1.5], ['ph3C3', 1.0],
              ['q3C2', 0.5], ['@bow'], [3.0], ['q3C3', 1.0], ['q3C4', 1.3], ['@close']]),
    D: tl(0, [[0.9], ['q3D0', 0.9], ['ph3D1', 0.8], ['ph3D2', 1.0], ['ph3D3', 0.5], ['@shut'], [7.5], ['q3D1', 1.5], ['@sit'], [3.4],
              ['@chant'], [3.4], ['q3D2', 1.2], ['q3D3', 1.2], ['@back'], [1.4], ['q3D4', 0.9], ['ph3D4', 1.1], ['q3D5', 1.3], ['@close']])
  };
  /* ENDING D'S CLOSING, SEEN (v26.12, Chad, 14 Nov 2026: "the closing sound effect of option D, when grandmaster pho closes
     the player's ability, that sound effect is very strange. Please generate a proper sound effect, and have a visual
     effect to go along with it, so the player know what happened"): in seconds from the ending's `shut`, his eyes close
     (eyes); in the dark, the lotus of his first teaching, open and lit (show); it folds shut (fold), and on the shut the
     world's sound closes and its look changes, under the dark; the last of its light goes out in a ring (ring, gone);
     his eyes open on the plain world (wake). The pause after "stay" is 4.4 s where it was 2.8 */
  /* (v26.18, Chad, 17 Nov 2026: "the option D ending cutscene, the lotus closing scene can be improved. It is a little
     abrupt and ends abruptly too". It was 2.35 s from its first light to its last: his eyes shut in 0.6 s, the lotus came
     up in 0.5 s and began to fold 0.1 s after it was whole, folded in 1.1 s, and its light went out in 0.6 s, the eyes
     opening 0.25 s later. Now his eyes close over a second; it comes up over a second and stands open, breathing, for
     a second more; it folds over 1.8 s, the last 0.7 s of it drawing to a bud (bud); the ring widens and slows over 1.2 s while
     the bud's light fades; his eyes open over 1.4 s as the last of it goes. The pause after "stay" is 7.5 s) */
  const SHUTV = { eyes: [0.2, 1.2], show: [0.8, 1.8], fold: [2.9, 4.7], bud: [4.0, 4.7], ring: [4.7, 5.9], gone: [4.8, 6.0], wake: [6.0, 7.4] };
  /* THE CLOSE (§4.6), on its own clock from each ending's `close`: he takes his bai sri up and raises it; his teacher's
     two lines; both the old man's hands laid on it; a handful of petals; HIS OWN LIGHT, his hands shaking and in hand
     (v26.8: the breath once played here is shown instead); his line; the bai sri taken from him and set on the table;
     "Tomorrow we begin."; the case file's last words */
  const CLOSE = tl(0, [[0.7], ['@take'], [3.5], ['ph3z0', 0.8], ['ph3z1', 0.9], ['@hands'], [3.0], ['@petals'], [3.8], ['@glow'], [4.8], ['q3z1', 1.0],
                       ['@give'], [4.6], ['ph3z2', 1.8], ['q3K1', 1.2], ['@black'], [1.8]]);
  /* (v26.12, "Petal on his hand": his open hand comes up as he says the teacher could guide him "to the real answers", and
     his eyes are on it for "and I will always be grateful for it"; inside the line, so nothing in the film moves) */
  CLOSE.palm = CLOSE.q3K1 + 3.6;

  /* THE OPENING FILM, THE QUESTIONS (§4.0): the forum's thread on his laptop, and his answer typed; his notebook, the
     three questions underlined as he asks them, and the page turned; what he takes, and it packed; then the turf */
  const OPENT = tl(0, [[1.0], ['@o1'], [1.3], ['q3o1', 2.6], ['@o2'], [1.7], ['q3o2', 0.8], ['q3o3', 0.8], ['q3o4', 1.0], ['q3o5', 0.9], ['@o3'], [5.2],
                       ['@o4'], [2.6], ['q3o6', 3.4], ['@black'], [1.4]]);

  const DATA = {
    id: 3,
    episode: 4,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'I Finally Found My Answers',
    cardLabel: 'Chapter 3',
    cardTitle: 'I Finally Found My Answers',
    brief: 'A Wai Kru in Udon Thani, with the group from the forum. A dozen masters in one place, and the questions you have carried for years.',
    /* the prompt is the shape of the one decision Chad wrote himself for a chapter like this (episode 2 chapter 5's
       "he is waiting for an answer") */
    prompt: 'He has shown you the first step and told you where the road goes. He is waiting for your answer.',
    /* THE DECISION (the plan's §4.4). The four options are CHAD'S, in his words and his order (11 Nov 2026): "1. Accept
       your path 2. Challenge the path 3. Ask why 4. Ask to make it stop ... regardless, all options still lead to him
       accepting his path and mission". The ranks are the tracker's default D1 (his to change: data only), after the
       verdicts he gave in episode 2 chapter 5. Each card's lesson is Master Z's own words first (S1·06, S1·06, S1·12,
       S2·03), then what you did. */
    choices: [
      { k: 'A', text: 'Accept your path',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'I said yes. He made me say what to.',
        teach: 'What matters is what you do once the path opens. It opened, and you said yes to all of it, in its order.' },
      { k: 'B', text: 'Challenge the path',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'I told him I never chose it. He asked who had carried me.',
        teach: 'Look back honestly at your own steps and you will usually find that none of them felt like a turning point at the time. You never chose the road, and you took every step of it yourself.' },
      { k: 'C', text: 'Ask why',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I asked why me. He showed me for whom.',
        teach: 'Today I can use these sensitivities to help others, which is the point of them. Not for myself. You asked why it was you, and were shown who it was for.' },
      { k: 'D', text: 'Ask to make it stop',
        d: { sanity: -3, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I asked him to take it away. He gave me the handle.',
        teach: 'Sensitivity is a gift, and without discipline it becomes a burden. You asked to be rid of it, and were handed the way to hold it.' }
    ],
    /* S1·12's own lesson, the case file's words exactly (no Pali term is added: v11.10) */
    /* (v30.0, R91: the Pali line under the card his pick; MN 107 read at its source, docs/V30.0-E5C2-PLAN.md §9.2) */
    core: 'If you are carrying a question nobody around you can answer, keep looking — carefully, and with everything I said about vetting a teacher still applying. And remember the order these things go in: sensitivity needs knowledge, knowledge needs discipline, and ability needs responsibility. Skip a step and it is not a gift any more.<br><i>Anupubbasikkhā — the gradual training: step by step, in its order (MN 107).</i>',

    /* units metres, y up; x east, z south; the origin the middle of the turf (the tracker's §10). Play begins at the
       turf's south edge, turned north to the offering tables: what a portrait phone must see first. */
    spawn:     { x: -4.55, y: 1.62, z: 11.2, rot: 0 },    // (Ton, 2.5 m ahead, stands inside a portrait phone's eighteen degrees: photographed)
    shrine:    { x: 6.33, z: 9.03 },          // the engine's anchor (ghost: null): where Grandmaster Pho sits, the chapter's pile (c_cast.js PHO_AT)
    ghostHome: { x: 6.33, z: 9.03 },
    /* the ground he is kept on: the turf, the gravel before the tables and the tents' fronts (stage.keepIn is the same box) */
    /* (v26.18: its north edge is the hall's north wall now. He is still kept on the turf until the morning's walk, by a gate
       across the lane's mouth and columns over everything between that is not the lane: b_world1h.js buildHallWay) */
    bounds:    { minX: -10.8, maxX: 10.8, minZ: -38.5, maxZ: 12.4 },

    ghost: null,
    fireLight: null,
    daylight: DAY1,
    /* (v26.11, the speed-ups' fourth: once a picture of a body or a thing is on the graphics chip, the page's own decoded
       copy is let go, 1,316 MB of them at play; Chad, 14 Nov 2026, "Yes, free the copies (Recommended)". The engine's PICS) */
    render: { freePictures: true },

    /* (the list is long and grows with the build: one line a kind) */
    assets: [
      /* the people, the things and the surfaces made for this chapter (masters/v26.0/make.sh) */
      /* >>> this chapter's own keys: written by masters/v26.0/keys.py (edit its table, not this list) >>> */
      'e4ton', 'e4tonm', 'e4tonf', 'e4tonh', 'e4bench', 'e4benchm', 'e4benchf', 'e4benchh', 'e4hermita',
      'e4hermitam', 'e4hermitaf', 'e4hermitah', 'e4hermitb', 'e4hermitbm', 'e4hermitbf', 'e4hermitbh', 'e4red',
      'e4redm', 'e4redf', 'e4redh', 'e4white', 'e4whitem', 'e4whitef', 'e4whiteh', 'e4dancera', 'e4danceram',
      'e4danceraf', 'e4dancerb', 'e4dancerbm', 'e4dancerbf', 'e4deva', 'e4devam', 'e4devaf', 'e4devah', 'e4devb',
      'e4devbm', 'e4devbf', 'e4devc', 'e4devcm', 'e4devcf', 'e4devch', 'e4devd', 'e4devdm', 'e4devdf', 'e4deve',
      'e4devem', 'e4devef', 'e4devf', 'e4devfm', 'e4devff', 'e4devfh', 'e4devg', 'e4devgm', 'e4devgf', 'e4devh',
      'e4devhm', 'e4devhf', 'e4girl', 'e4girlm', 'e4girlf', 'e4boy', 'e4boym', 'e4boyf', 'e4monkb', 'e4monkbm',
      'e4monkbf', 'e4monkc', 'e4monkcm', 'e4monkcf', 'pho', 'phohf', 'e4c3faces', 'phof', 'w3baisri', 'w3naga', 'w3wheel', 'w3parasol',
      'w3tower', 'w3candle', 'w3fan', 'w3nagastaff', 'w3pewter', 'w3purple', 'w3fruit', 'w3sweets', 'w3khantok',
      'w3puff', 'w3chair', 'w3lowtable', 'w3bench', 'w3sofa', 'w3petalsteel', 'w3smallbaisri', 'w3candlemid',
      'w3candlesmall', 'w3kratip', 'w3chicken', 'w3coconut', 'w3soda', 'w3water', 'w3matroll', 'w3shirt', 'w3chrys',
      'w3roses', 'w3claypot', 'w3pchair', 'w3horns', 'w3taper', 'w3glass', 'w3tissue', 'w3nagafount', 'w3nagagreen',
      'w3nagawhite', 'w3ganesha', 'w3croton', 'w3dracaena', 'w3waterjar', 'w3walllamp', 'w3t_turf', 'w3t_petalturf',
      'w3t_earth', 'w3t_gravel', 'w3t_redplank', 'w3t_tin', 'w3t_brick', 'w3t_skirt', 'w3t_satin', 'w3t_mat',
      'w3t_carpet', 'w3t_bluemat', 'w3t_swag', 'w3t_banner', 'w3t_treeline', 'w3t_redroof', 'w3t_hallbrick',
      'w3t_steptile', 'w3t_lawn', 'w3t_kalae', 'w3t_fretwork', 'w3t_sign', 'w3banana2', 'w3frangipani',
      'w3isanhouse', 'w3tank', 'w3aircon', 'w3scooter', 'w3t_render', 'w3t_cloudbank', 'w3t_cloudtall',
      'w3t_cloudflat', 'w3t_cloudthree', 'w3t_cirrus', 'w3pholap', 'w3hseat', 'w3hpillow', 'w3hframe', 'w3t_hpicpho',
      'w3t_hpicmonk', 'w3hdrums', 'w3hgoldbaisri', 'w3hpeacock', 'w3hmat', 'w3t_hmural', 'w3hgreencol', 'w3hwheel',
      'w3hbrownbaisri', 'w3hbooktable', 'w3hnagabronze', 'w3hlotusvase', 'w3hredtable', 'w3hnagagold',
      'w3hstripemat', 'w3hnagagroup', 'w3hpedfan', 'w3hsofa3', 'w3hgreymats', 'w3hmattresses', 'w3hwhitebuddha',
      'w3hlotus', 'w3t_hpleat', 'w3hemerald', 'w3hgoldbuddha', 'w3hsomdej', 'w3hwheel2', 'w3hfan', 'w3htabletstand',
      'w3hcanopy', 'w3hbroom', 'w3hclock', 'w3hclothsets', 'w3hexhaust', 'w3hhorn', 'w3hpabox', 'w3hpapercone',
      'w3hswan', 'w3hconetower', 'w3hcushions', 'w3hwallfan',
      /* <<< this chapter's own keys <<< */
      /* the trees of this episode's first chapter (reuseInEpisode) */
      'e4raintree', 'e4mango', 'e4raintreehd', 'e4mangohd',
      /* his palms and his banana, as chapter 1 has them (reuseInEpisode): the groves round the ground (v26.1) */
      'e4palm1', 'e4palm2', 'e4palm1far', 'e4palm2far', 'e4banana',
      /* his bag, as chapter 2 packed it, and his notebook (reuseInEpisode) */
      'e4bag', 'e4notebook',
      /* his laptop, and the sandals left at the turf's edge (reuse) */
      'filmlaptop', 'slipper',
      /* Chad's monk as episode 3 has him (reuse). (Grandmaster Pho, Chad's own model, cast here for the first time, is
         in the keys above.) */
      'monkshop', 'monkrow',
      /* Luang Pu Phiboon's photograph, in the frame hung high in the hall (reuse) */
      'mstr_lpphiboon'
    ],
    /* FRESH (chaptertest) asks a chapter of episode 4 to declare what it takes from episodes 1 to 3 (`reuse`), and what
       it shares with the chapters of its own episode (`reuseInEpisode`): Chad, v17.4, "any reuse is declared" */
    reuse: { filmlaptop: "his own laptop on his counter (episode 3 chapter 1's, as chapters 1 and 2 of this episode have it): its screen the forum's thread chapter 2 ended on, in the opening film",
             slipper: "Chad's sandals, for the rows of them left at the turf's edge as at any Thai ceremony ground (the opening film): the one sandal he has given, a colour a pair",
             monkshop: "Chad's monk, in the middle chair of the three monks who sit under the east tent as monks sit at a real Wai Kru (photograph 2): the one monk he has made, sitting on its chair with its feet down, its hands on its thighs; met before in episode 3 chapter 3's shop, sitting on the floor; the two either side of him are new (Chad, 12 Nov 2026: \"can we have different monks?\")",
             monkrow: "the same monk's light cut (episode 3 chapter 2's row), drawn for him when he is far across the turf",
             mstr_lpphiboon: "Luang Pu Phiboon's photograph (episode 3 chapter 3's gallery), in the gold frame hung high on the hall's north wall as the real hall has it (Chad, 16 Nov 2026: \"i believe one of the photo frames hung very high near the ceiling is the lp phiboon photo that you already have\"): its own bytes, whole and unretouched" },
    reuseInEpisode: { e4raintree: "the rain tree of chapter 1's countryside, standing round the ground: the same country's trees, and no tree is built in code (v24.20)",
                      e4mango: "the mango of chapter 1's countryside, likewise",
                      e4raintreehd: "the same rain tree at its fuller level, for the one that stands over the turf",
                      e4mangohd: "the same mango at its fuller level, for the one behind the chief canopy",
                      e4palm1far: "Chad's coconut palm (chapter 1's countryside), at its light level: groves of them stand round the ground 16 to 45 m out, where the bare earth ran to the painted ring of trees (Chad, 12 Nov 2026: \"Add more trees, fill out empty spaces\")",
                      e4palm2far: "Chad's second palm, likewise",
                      e4palm1: "Chad's coconut palm at its full level, for the groves within 32 m of the middle of the ground",
                      e4palm2: "Chad's second palm at its full level, likewise",
                      e4banana: "Chad's banana (chapter 1's clumps round the compound), in clumps round the ground's edges beside the chapter's own second banana",
                      e4bag: "his own bag, the one chapter 2 packed: on his counter in the opening film, and beside his bai sri on the sill of the rented room (the film between the days)",
                      e4notebook: "his own notebook, the one chapter 2's coda left open on his counter: the opening film reads its next page" },
    placeholders: {},
    items: [],

    musicVol: 0,
    /* the beds, every one at 0 here: mixBeds sets each by the day, the place he stands and the beat (M7) */
    /* THE BEDS, every one at 0 here: mixBeds (d_play.js) sets each by the day and the beat, and a film sets its own
       (filmBeds, y_stage.js). Loops, made at masters/v26.0/sound.sh: the festival's crowd, its music over the
       loudspeakers, the morning's birds, the world heard OPEN (the breath's own level), the night's crickets (the
       night between; ending B's dusk), the pull (a low drone that follows the pull's own number) and his shop at night
       (the opening film: its 45 s are longer than one pass of the take) */
    ambience: { beds: [['x3festbed', 0], ['x3festmus', 0], ['x3birds', 0], ['x3open', 0], ['x3crickets', 0], ['x3pull', 0], ['x3shophum', 0], ['x3hallbed', 0], ['x3hallmus', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer him',
      interactTouch: 'Tap to answer him',
      actLine: 'Press E to answer him',
      actLineTouch: 'Tap to answer him',
      // PLAY I · the Wai Kru (§4.1)
      objTon: 'Find Ton, who posted the thread',
      hotTon: 'Talk to Ton',
      objTables: 'Pay your respects at the offering tables',
      hotTables: 'Raise the bai sri and bow',
      objPlace: 'Find a place on the mats',
      hotPlace: 'Kneel',
      objHomage: 'Join the homage',
      hotHomage: 'Join the homage',
      objLine: 'Stand in the line',
      objLook: 'Look at him',
      hotLook: 'Look at him',
      objCheck: 'Ask the people who know him',
      hotAskTon: 'Ask Ton',
      hotAskAunt: 'Ask her',
      // PLAY II · the chance (§4.3)
      objHall: 'Follow Ton to the hall',
      objGo: 'Go to Grandmaster Pho',
      hotKneel: 'Kneel',
      objBow: 'Bow to your teacher',
      hotBow: 'Bow',
      objTell: 'Tell him everything',
      hotTell: 'Tell him everything',
      // the opening film: what he types under the forum's thread (the thread's own words are chapter 2's, shown again)
      forumReply: "I'll come. First time.",
      forumSent: 'Sent',
      // OPEN AND CLOSE (§4.3 P9): the event's own words
      breathTitle: 'OPEN AND CLOSE',
      breathBrief: 'Hold your finger anywhere on the screen: the lotus opens and its light climbs the ring. Let go when the light is in the gold mark. Three times.',
      breathBriefKey: 'Hold the mouse button, E or Space: the lotus opens and its light climbs the ring. Let go when the light is in the gold mark. Three times.',
      breathWhere: 'Hold to open. Let go in the gold.',
      breathWhereKey: 'Hold the mouse, E or Space to open. Let go in the gold.',
      breathOpen: 'HOLD',
      breathClose: 'LET GO',
      // the chant's captions (the three lines of homage that go with the three bows): the Pali as chanted over its
      // meaning (v21.31), from Thanissaro Bhikkhu's A Chanting Guide: its Morning Chanting, read on the book's own page on
      // 12 Nov 2026 and matched word for word, its ampersand and its Saṅgha included (docs/research/V26.0-WAIKRU-VERDICTS.md)
      cap1: 'Arahaṁ sammā-sambuddho bhagavā. Buddhaṁ bhagavantaṁ abhivādemi.',
      cap1Sub: 'The Blessed One is Worthy & Rightly Self-awakened. I bow down before the Awakened, Blessed One.',
      cap2: 'Svākkhāto bhagavatā dhammo. Dhammaṁ namassāmi.',
      cap2Sub: 'The Dhamma is well-expounded by the Blessed One. I pay homage to the Dhamma.',
      cap3: 'Supaṭipanno bhagavato sāvaka-saṅgho. Saṅghaṁ namāmi.',
      cap3Sub: 'The Saṅgha of the Blessed One’s disciples has practiced well. I pay respect to the Saṅgha.',
      // the card's What you did
      noteAsked: 'You asked the people who knew him before you went near him.',
      noteBreath3: 'You closed in time, three breaths of three.',
      noteBreath2: 'You closed in time twice. Once he had to close it for you.',
      noteBreath1: 'Twice he had to close it for you.',
      noteBreath0: 'Three times he had to close it for you.',
      // the belief, said as belief (the card's note for the homage and the line: §4.7)
      noteTrance: 'At a Wai Kru some people go into trance when a master blesses them: they tremble, or their arms rise, or they dance. Some believers say it comes to those whose faith is strong. Master Z’s own word on such states: “Do not imitate these states, do not provoke them, and do not chase them out of curiosity.”'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'q3'
  };

    /* ================================================================ THE SEAMS' TWINS, FOUND ONCE WHEN A BODY'S FILE IS MADE (25 Dec 2026, H-LOAD's measure of the wait before each chapter; the finale's own piece, masters/v33.0/parts/a_twins.js, which says it whole)
       mendTwins (a seam's copies of one point must move as one) searched every point of every body for its twins at every loading, on every phone. Here is what it found, written by tools/twins.mjs: for each body's file, for each of its skins in the file's own order, a print of the very numbers the search reads,
       the box round it, and after them the points it mended, two by two (this point takes that one's weights). mendTwins takes the print again and believes the row only where it is the same: a file made again without its row is searched as it always was, never wrong, only slower. MADE AGAIN BY THE ASSEMBLING ITSELF
       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1: e4bench a96126444363, e4benchf f99f7a3d354c, e4benchh deca7d104394, e4benchm 1b572cdb529e, e4boy 80c76f8d634e, e4boyf 4ac5e36b357f, e4boym 11955a1ba8b6, e4dancera ace6e64ff5ae, e4danceraf fc1c123ec664, e4danceram 86b75d23e6c7, e4dancerb 5aa24cd5f6da, e4dancerbf 0523a61253c3, e4dancerbm c3ac54d24308, e4deva ed9187d902ac, e4devaf 20f56cd156ac, e4devah da2c2dffaa87, e4devam 70a389489740, e4devb 87fc266a59a3, e4devbf 4a4a8a821364, e4devbm af831755058a, e4devc e042ece5322d, e4devcf 685a049d5878, e4devch 175715221114, e4devcm 486978c1a48b, e4devd 6e22a0e90a8e, e4devdf 60bbf17ec446, e4devdm 22208965902a, e4deve f4cce444ac9b, e4devef f2c951b29437, e4devem 53911484dc3b, e4devf b08f84e339c0, e4devff 128959b0087a, e4devfh cf8e0a3ccafd, e4devfm 495ccdf296aa, e4devg 2c6e217dd31e, e4devgf 1ff143663cd0, e4devgm 41f0bfb66e39, e4devh 266691dc6c9d, e4devhf bb856be12047, e4devhm 1429577ea2e8, e4girl 4e8948090253, e4girlf 2fab3c8d4c18, e4girlm 6265e21c6fea, e4hermita 43a3785c4f29, e4hermitaf e111daa5f270, e4hermitah 42872c5f57fb, e4hermitam 5ec589546f94, e4hermitb 515dd4b6d83c, e4hermitbf 81c5fe5415e2, e4hermitbh 0d6cbcad1630, e4hermitbm c41591857f00, e4monkb 9442fd6e440e, e4monkbf 447ac109829e, e4monkbm d831cb16fb14, e4monkc 1d29f7fb7a95, e4monkcf aca452c5e6ca, e4monkcm 4422e4351696, e4red b3eb52ae941e, e4redf 4c70e393dcb0, e4redh 2a5a7f8150de, e4redm 50a14f95493b, e4ton 54bcc1b68cc7, e4tonf b403fd16fbae, e4tonh 766c22ccc8c0, e4tonm 1eeeef344d98, e4white 2a27c0672e14, e4whitef 13e1d2adefb3, e4whiteh 6c34bdc1fd6d, e4whitem 6a16de45c894, monkrow 5902226e05ee, monkshop 3b09bef7de18, pho df95bef025b1, phof 2cf9f5a624fb, phohf d328ea71fc10, tonhf c6e9fd715291 */
    const TWINS43 = {
      e4bench: { 0: [2887969857, [-0.5083773308511612, -1, -0.20264290292062137, 0.5083773308511612, 1, 0.20264290292062137]] },
      e4benchf: { 0: [3689562139, [-0.5065462202826014, -1, -0.2021546067690054, 0.5065462202826014, 1, 0.2021546067690054]] },
      e4benchh: { 0: [1470458365, [-0.5088656270027772, -1, -0.20288705099642934, 0.5088656270027772, 1, 0.20288705099642934]] },
      e4benchm: { 0: [1388122917, [-0.5074007385479293, -1, -0.2021546067690054, 0.5074007385479293, 1, 0.2021546067690054]] },
      e4boy: { 0: [1097441165, [-0.5508590960417493, -1, -0.19824823755607776, 0.5508590960417493, 1, 0.19824823755607776]] },
      e4boyf: { 0: [2180459141, [-0.5507370220038453, -1, -0.1976378673665578, 0.5507370220038453, 1, 0.1976378673665578]] },
      e4boym: { 0: [1032402946, [-0.5497604297006135, -1, -0.19837031159398175, 0.5497604297006135, 1, 0.19837031159398175]] },
      e4dancera: { 0: [843336651, [-0.5054475539414655, -1, -0.1881160924100467, 0.5054475539414655, 1, 0.1881160924100467]] },
      e4danceraf: { 0: [3906085329, [-0.5039826654866176, -1, -0.18384350108340708, 0.5039826654866176, 1, 0.18384350108340708]] },
      e4danceram: { 0: [3391355999, [-0.5048371837519455, -1, -0.185064241462447, 0.5048371837519455, 1, 0.185064241462447]] },
      e4dancerb: { 0: [4028375839, [-0.4840540787987915, -1, -0.21729178746910002, 0.4840540787987915, 1, 0.21729178746910002]] },
      e4dancerbf: { 0: [4287738127, [-0.4817346720786157, -1, -0.21704763939329202, 0.4817346720786157, 1, 0.21704763939329202]] },
      e4dancerbm: { 0: [332249214, [-0.4840540787987915, -1, -0.21704763939329202, 0.4840540787987915, 1, 0.21704763939329202]] },
      e4deva: { 0: [2855623472, [-0.5126499221778008, -1, -0.19922482985930967, 0.5126499221778008, 1, 0.19922482985930967]] },
      e4devaf: { 0: [230894958, [-0.5126499221778008, -1, -0.19812616351817378, 0.5126499221778008, 1, 0.19812616351817378]] },
      e4devah: { 0: [2226125786, [-0.4827112643818476, -1, -0.19946897793511764, 0.46806237983336896, 0.6599932859279153, 0.19946897793511764]], 1: [1211907665, [-0.5126499221778008, -0.21692556535538804, -0.1770073549607837, 0.5126499221778008, 1, 0.17236854152043216]] },
      e4devam: { 0: [3419466860, [-0.5122837000640889, -1, -0.19885860774559772, 0.5122837000640889, 1, 0.19885860774559772]] },
      e4devb: { 0: [634532872, [-0.5684377574999238, -1, -0.19544053468428602, 0.5684377574999238, 1, 0.19544053468428602]] },
      e4devbf: { 0: [1721735501, [-0.5677053132724997, -1, -0.19507431257057406, 0.5677053132724997, 1, 0.19507431257057406]] },
      e4devbm: { 0: [737721658, [-0.5688039796136357, -1, -0.19519638660847805, 0.5688039796136357, 1, 0.19519638660847805]] },
      e4devc: { 0: [570457089, [-0.500442518387402, -1, -0.20203253273110142, 0.500442518387402, 1, 0.20203253273110142]] },
      e4devcf: { 0: [2985566776, [-0.5006866664632099, -1, -0.19971312601092564, 0.5006866664632099, 1, 0.19971312601092564]] },
      e4devch: { 0: [618958573, [-0.4651326029236732, -1, -0.20203253273110142, 0.4663533433027131, 0.7340922269356365, 0.20203253273110142]], 1: [984897036, [-0.500198370311594, -0.2434156315805536, -0.1835993530075991, 0.500198370311594, 1, 0.14087343974120303]] },
      e4devcm: { 0: [2815317417, [-0.500442518387402, -1, -0.20142216254158146, 0.500442518387402, 1, 0.20142216254158146]] },
      e4devd: { 0: [3595118138, [-0.5554979094821009, -1, -0.22193060090945158, 0.5554979094821009, 1, 0.22193060090945158]] },
      e4devdf: { 0: [959625307, [-0.554521317178869, -1, -0.2218085268715476, 0.554521317178869, 1, 0.2218085268715476]] },
      e4devdm: { 0: [1677283765, [-0.5557420575579088, -1, -0.2218085268715476, 0.5557420575579088, 1, 0.2218085268715476]] },
      e4deve: { 0: [1560026928, [-0.8339793084505752, -1, -0.23950926236762596, 0.8339793084505752, 1, 0.23950926236762596]] },
      e4devef: { 0: [3021568892, [-0.8334910122989593, -1, -0.23902096621601002, 0.8334910122989593, 1, 0.23902096621601002]] },
      e4devem: { 0: [3840831221, [-0.8344676046021913, -1, -0.239265114291818, 0.8344676046021913, 1, 0.239265114291818]] },
      e4devf: { 0: [2474222337, [-0.4904019287697989, -1, -0.23902096621601002, 0.4904019287697989, 1, 0.23902096621601002]] },
      e4devff: { 0: [2994559196, [-0.48771629993591115, -1, -0.23743400372325815, 0.48771629993591115, 1, 0.23743400372325815]] },
      e4devfh: { 0: [540501088, [-0.4407177953428755, -1, -0.23633533738212226, 0.4421826837977233, 0.8135929441206091, 0.23889889217810603]], 1: [3861665886, [-0.4901577806939909, -0.24280526139103367, -0.23889889217810603, 0.4901577806939909, 1, 0.1790826136051515]] },
      e4devfm: { 0: [3305269903, [-0.4882045960875271, -1, -0.23877681814020205, 0.4882045960875271, 1, 0.23877681814020205]] },
      e4devg: { 0: [3706366863, [-0.49052400280770286, -1, -0.17297891170995208, 0.49052400280770286, 1, 0.17297891170995208]] },
      e4devgf: { 0: [18908435, [-0.4902798547318949, -1, -0.17297891170995208, 0.4902798547318949, 1, 0.17297891170995208]] },
      e4devgm: { 0: [809788350, [-0.49052400280770286, -1, -0.1728568376720481, 0.49052400280770286, 1, 0.1728568376720481]] },
      e4devh: { 0: [1160346555, [-0.5517136143070772, -1, -0.22644734031189917, 0.5517136143070772, 1, 0.22644734031189917]] },
      e4devhf: { 0: [3533199119, [-0.5526902066103091, -1, -0.22449415570543535, 0.5526902066103091, 1, 0.22449415570543535]] },
      e4devhm: { 0: [2252943380, [-0.5518356883449812, -1, -0.22656941434980316, 0.5518356883449812, 1, 0.22656941434980316]] },
      e4girl: { 0: [3041401960, [-0.5688039796136357, -1, -0.17651905880916777, 0.5688039796136357, 1, 0.17651905880916777]] },
      e4girlf: { 0: [3287042208, [-0.5690481276894437, -1, -0.17651905880916777, 0.5690481276894437, 1, 0.17651905880916777]] },
      e4girlm: { 0: [820788981, [-0.5685598315378277, -1, -0.1762749107333598, 0.5685598315378277, 1, 0.1762749107333598]] },
      e4hermita: { 0: [285951056, [-0.489303262428663, -1, -0.2490310373241371, 0.489303262428663, 1, 0.2490310373241371]] },
      e4hermitaf: { 0: [204295291, [-0.489059114352855, -1, -0.23413800469985047, 0.489059114352855, 1, 0.23413800469985047]] },
      e4hermitah: { 0: [2113749839, [-0.4369335001678518, -1, -0.249885555589465, 0.4330271309549242, 0.6494949186681722, 0.249885555589465]], 1: [2065786235, [-0.4883266701254311, -0.2858058412427137, -0.20996734519486068, 0.4883266701254311, 1, 0.21973326822717978]] },
      e4hermitam: { 0: [1095719588, [-0.4902798547318949, -1, -0.2478102969450972, 0.4902798547318949, 1, 0.2478102969450972]] },
      e4hermitb: { 0: [2220480612, [-0.5269325846125675, -1, -0.23584704123050632, 0.5269325846125675, 1, 0.23584704123050632]] },
      e4hermitbf: { 0: [1994221830, [-0.5276650288399914, -1, -0.23621326334421827, 0.5276650288399914, 1, 0.23621326334421827]] },
      e4hermitbh: { 0: [3556188843, [-0.4414502395702994, -1, -0.2360911893063143, 0.4447462385937071, 0.6901455732902005, 0.2360911893063143]], 1: [2852139731, [-0.5270546586504715, -0.2357249671926023, -0.17566454054383984, 0.5270546586504715, 1, 0.14270455030976287]] },
      e4hermitbm: { 0: [3936676348, [-0.5264442884609516, -1, -0.2359691152684103, 0.5264442884609516, 1, 0.2359691152684103]] },
      e4monkb: { 0: [492292232, [-0.6461989196447645, -1, -0.2750633259071627, 0.6461989196447645, 1, 0.2750633259071627]] },
      e4monkbf: { 0: [2716283539, [-0.6446119571520127, -1, -0.2751853999450667, 0.6446119571520127, 1, 0.2751853999450667]] },
      e4monkbm: { 0: [272041176, [-0.6465651417584766, -1, -0.2750633259071627, 0.6465651417584766, 1, 0.2750633259071627]] },
      e4monkc: { 0: [3900543108, [-0.445722830896939, -1, -0.18335520493179114, 0.445722830896939, 1, 0.18335520493179114]] },
      e4monkcf: { 0: [3585617472, [-0.445356608783227, -1, -0.18091372417371135, 0.445356608783227, 1, 0.18091372417371135]] },
      e4monkcm: { 0: [3436298216, [-0.44584490493484297, -1, -0.18323313089388715, 0.44584490493484297, 1, 0.18323313089388715]] },
      e4red: { 0: [1254638507, [-0.598101748710593, -1, -0.2801904354991302, 0.598101748710593, 1, 0.2801904354991302]] },
      e4redf: { 0: [3259752017, [-0.5972472304452651, -1, -0.2783593249305704, 0.5972472304452651, 1, 0.2783593249305704]] },
      e4redh: { 0: [3378012385, [-0.5807672353282266, -1, -0.2801904354991302, 0.5791802728354747, 0.7367778557695243, 0.2801904354991302]], 1: [3648368157, [-0.598101748710593, -0.2661519211401715, -0.17041535691396834, 0.598101748710593, 1, 0.162968840601825]] },
      e4redm: { 0: [4061106197, [-0.597613452558977, -1, -0.2799462874233222, 0.597613452558977, 1, 0.2799462874233222]] },
      e4ton: { 0: [3819510698, [-0.489547410504471, -1, -0.1773735770744957, 0.489547410504471, 1, 0.1773735770744957]] },
      e4tonf: { 0: [3001501579, [-0.488814966277047, -1, -0.1762749107333598, 0.488814966277047, 1, 0.1762749107333598]] },
      e4tonh: { 0: [2433977943, [-0.489547410504471, -1, -0.1773735770744957, 0.489547410504471, 0.6974700155644399, 0.1773735770744957]], 1: [363225683, [-0.1478316599017304, 0.5929746391186255, -0.13769951475569933, 0.11792352061525316, 1, 0.1348918118839076]] },
      e4tonm: { 0: [3175439947, [-0.489547410504471, -1, -0.1770073549607837, 0.489547410504471, 1, 0.1770073549607837]] },
      e4white: { 0: [2746034241, [-0.5142368846705527, -1, -0.2527237769707327, 0.5142368846705527, 1, 0.2527237769707327]] },
      e4whitef: { 0: [4227610722, [-0.5135044404431287, -1, -0.2522354808191168, 0.5135044404431287, 1, 0.2522354808191168]] },
      e4whiteh: { 0: [1648813291, [-0.4980925931577502, -1, -0.2527237769707327, 0.49955748161259805, 0.71736808374279, 0.2527237769707327]], 1: [3150198306, [-0.5141148106326487, -0.2527237769707327, -0.15662099063081758, 0.5141148106326487, 1, 0.13623462630085148]] },
      e4whitem: { 0: [4075353453, [-0.5146031067842647, -1, -0.25235755485702077, 0.5146031067842647, 1, 0.25235755485702077]] },
      monkrow: { 0: [2290366499, [-0.48783837397381513, -1, -0.2401196325571459, 0.48783837397381513, 1, 0.2401196325571459]] },
      monkshop: { 0: [1523767200, [-0.4883266701254311, -1, -0.24097415082247384, 0.4883266701254311, 1, 0.24097415082247384]] },
      pho: { 0: [4219160735, [-0.6475417340617085, -1, -0.21045564134647665, 0.6352122562334056, 0.7400738547929319, 0.24756614886928924]], 1: [683452218, [-0.6472975859859005, -0.13293862727744377, -0.14941862239448225, 0.6475417340617085, 1, 0.2053285317545091]], 2: [4063413996, [-0.27762688070314645, -0.793084505752739, -0.2479323709830012, 0.36490981780449844, 0.19531846064638203, 0.2479323709830012]] },
      phof: { 0: [3677421166, [-0.6472975859859005, -1, -0.2108218634601886, 0.6349681081575976, 0.7405621509445479, 0.24597918637653737]], 1: [3381445505, [-0.6470534379100925, -0.13147373882259591, -0.15076143681142612, 0.6472975859859005, 1, 0.20398571733756524]], 2: [972335369, [-0.2782372508926664, -0.793084505752739, -0.24597918637653737, 0.3645435956907865, 0.195684682760094, 0.24512466811120945]] },
      phohf: { 0: [1774952062, [-0.1064485610522782, 0.6371654408398694, -0.029541917172765282, 0.09155552842799158, 0.9302957243568224, 0.15051728873561815]], 1: [4268499660, [-0.12649922177800832, 0.6584978789635917, -0.05587939085055086, 0.11331522568437756, 0.9860530411694692, 0.27155369731742296]], 2: [769569748, [-0.05859553819391461, 0.8494521927549059, 0.10025330362865079, 0.046449171422467725, 0.8774376659443953, 0.12491225928525651]] },
      tonhf: { 0: [463191435, [-0.09057893612475967, 0.6287423322244942, -0.024292733542893765, 0.08423108615375226, 0.9001434369945371, 0.1348918118839076]], 1: [4089231315, [-0.12652974028748437, 0.6283761101107826, -0.08102664265877255, 0.1205786309396649, 0.9652088991973631, 0.2673726615192115]], 2: [527516738, [-0.053743095187231055, 0.8302255317850277, 0.08981597338785974, 0.04815820795312357, 0.8511307107760857, 0.11279641102328562]] }
    };

  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,
            assetBytes, rescueTextures, getState, startDecision, worldSfx, warmSounds, soundOff, unifySkeletons,
            makeHellNote, HEAD_RE } = ctx;

    /* (the v21.1 TDZ law: everything a builder or a frame asks for is declared up here, before anything is built) */
    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    const madeTex = [];
    const tex = (t) => { madeTex.push(t); return t; };
    const noteTex = tex(makeHellNote());                  // the contract wants one (the engine's note prop reads it at boot)
    const mats = [];
    const M = (o) => { const m = new THREE.MeshStandardMaterial(o); mats.push(m); return m; };
    const B = (o) => { const m = new THREE.MeshBasicMaterial(o); mats.push(m); return m; };   // unlit: a glow, a painted layer
    /* ONE PASS FOR A FLAT CARD (v26.11, the speed-ups' first: no memory made and thrown away each frame). three draws a
       see-through two-sided material in two passes, its back faces and then its front faces, and looks its program up
       again before each (renderObject sets material.needsUpdate both times: two look-ups a card a frame, each a
       hundred-field object built and thrown away, and a draw that paints nothing). A card that is ONE FLAT FACE is wholly
       front or wholly back to any eye, so of the two passes one draws nothing and the other draws every triangle in the
       geometry's own order; one pass (forceSinglePass) draws the same triangles in the same order, and an unlit material
       that reads no normal (MeshBasicMaterial with no envMap) shades them the same. Only such cards are given it, where
       they are made (the sun's rays, the taper's flame, the place to kneel), and each is checked when the world is built
       (onePassCheck): a material given it whose every user is not one flat plain card is drawn as three draws it, and the
       console says so. `?opt=onePass:0` draws all of them as three does: the proof compares the two pixel for pixel. */
    const ONEPASS = !ctx.opt || ctx.opt('onePass');
    /* NO LIST MADE AND THROWN AWAY EACH FRAME (v26.11): where a frame made a new list or a new turn to hold numbers it had
       (a hand's resting finger turns, two lists joined to walk them), it keeps one and fills it again: the same numbers
       copied into it in the same order, so every turn laid after it is the same to the bit. `?opt=noGarbage:0` makes
       them anew as before (the proof compares every bone of every body, the two ways) */
    let NOGARB = !ctx.opt || ctx.opt('noGarbage');                   // (a probe turns it over in one page: stage.garb)
    /* A BONE'S ANGLES WORKED OUT WHEN THEY ARE READ (v26.11, the speed-ups' second: the bones' arithmetic without the
       machinery's overhead). three keeps every object's turn twice, as a quaternion and as three angles, and each time the
       quaternion changes it works the angles out again at once (Object3D's onQuaternionChange: a rotation matrix and an
       arcsine and two arctangents). A body's bones turn thousands of times a frame (every take writes each one, every pose
       laid after it turns it again) and nothing ever reads their angles: the matrices are made from the quaternion. So a
       bone's quaternion only marks its angles stale, and they are worked out, by three's own setFromQuaternion on the same
       quaternion, the moment anything reads or writes any of them: every read gives the very numbers the old way held, and
       a write to one angle finds the others as the old way had them. Proved by every angle read both ways after the same
       turns (stage.lazyProof) and every bone compared. `?opt=lazyRot:0` leaves three's way */
    const LAZYROT = !ctx.opt || ctx.opt('lazyRot');
    const FASTTWINS = !ctx.opt || ctx.opt('fastTwins');               // (the seams' twins found by whole-number cells: twinsFast)
    const FASTSKIN = !ctx.opt || ctx.opt('fastSkin');                 // (a posed vertex with each bone's matrix made once a pose: skinVertex)
    const SHEETONCE = !ctx.opt || ctx.opt('sheetOnce');               // (a body's sheet set up once, never uploaded again for nothing: c_cast.js sheetOf)
    const KEEPSHARED = !ctx.opt || ctx.opt('keepShared');             // (a film's full body gives back only what no other body draws: c_cast.js fullOff)
    function lazyRot(o) { if (LAZYROT) lazyInstall(o); }
    const LAZY = new WeakSet();
    function lazyInstall(o) {
      const q = o.quaternion, e = o.rotation;
      if (!q || !e || LAZY.has(e)) return;
      let dirty = false, x = e._x, y = e._y, z = e._z, order = e._order;
      const sync = () => { dirty = false; e.setFromQuaternion(q, undefined, false); };
      Object.defineProperty(e, '_x', { get() { if (dirty) sync(); return x; }, set(v) { if (dirty) sync(); x = v; }, configurable: true });
      Object.defineProperty(e, '_y', { get() { if (dirty) sync(); return y; }, set(v) { if (dirty) sync(); y = v; }, configurable: true });
      Object.defineProperty(e, '_z', { get() { if (dirty) sync(); return z; }, set(v) { if (dirty) sync(); z = v; }, configurable: true });
      Object.defineProperty(e, '_order', { get() { if (dirty) sync(); return order; }, set(v) { if (dirty) sync(); order = v; }, configurable: true });
      LAZY.add(e);
      q._onChange(() => { dirty = true; });
    }
    /* (a probe's: the angles back to three's own way on this object, the numbers as they stand) */
    function lazyUninstall(o) {
      const q = o.quaternion, e = o.rotation;
      if (!q || !e || !LAZY.has(e)) return;
      const x = e._x, y = e._y, z = e._z, order = e._order;
      delete e._x; delete e._y; delete e._z; delete e._order;
      e._x = x; e._y = y; e._z = z; e._order = order;
      LAZY.delete(e);
      q._onChange(() => { e.setFromQuaternion(q, undefined, false); });
    }
    /* (the proof, for a probe: pairs of objects, one turned the old way and one the new, put through the same long string
       of turns and reads, every read and every quaternion compared bit for bit; then every bone of every body read
       against its angles worked out afresh from its quaternion. Answers the count of numbers compared and of those
       that differed) */
    function lazyProof(seed = 1, steps = 4000) {
      let r = seed >>> 0; const rnd = () => ((r = (r * 1664525 + 1013904223) >>> 0) / 4294967296);
      const same = (a, b) => Object.is(a, b);
      let n = 0, bad = 0; const chk = (a, b) => { n++; if (!same(a, b)) bad++; };
      const A = [], Bq = [];
      for (let i = 0; i < 6; i++) { const a = new THREE.Object3D(), b = new THREE.Object3D(); lazyInstall(b); A.push(a); Bq.push(b); }
      const tq = new THREE.Quaternion(), te = new THREE.Euler(), ax = new THREE.Vector3(), arr = [0, 0, 0, 0], orders = ['XYZ', 'YXZ', 'ZXY', 'ZYX', 'YZX', 'XZY'];
      for (let k = 0; k < steps; k++) {
        const i = Math.floor(rnd() * A.length), a = A[i], b = Bq[i], op = Math.floor(rnd() * 12);
        const v = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1], ang = (rnd() * 2 - 1) * 3.2;
        tq.set(v[0], v[1], v[2], v[3]).normalize();
        for (const o of [a, b]) {
          if (op === 0) o.quaternion.copy(tq);
          else if (op === 1) o.quaternion.slerp(tq, 0.37);
          else if (op === 2) o.quaternion.premultiply(tq);
          else if (op === 3) { arr[0] = tq.x; arr[1] = tq.y; arr[2] = tq.z; arr[3] = tq.w; o.quaternion.fromArray(arr); }
          else if (op === 4) o.rotation.x = ang;
          else if (op === 5) o.rotation.y = ang;
          else if (op === 6) o.rotation.set(ang, -ang * 0.5, ang * 0.25, orders[k % 6]);
          else if (op === 7) o.rotation.reorder(orders[(k + 3) % 6]);
          else if (op === 8) o.quaternion.setFromAxisAngle(ax.set(v[0], v[1], v[2]).normalize(), ang);
          else if (op === 9) o.rotateY(ang);
          else if (op === 10) o.quaternion.invert();
          else o.lookAt(v[0] * 5, v[1] * 5, v[2] * 5);
        }
        if (rnd() < 0.5) { chk(a.rotation.x, b.rotation.x); chk(a.rotation.y, b.rotation.y); chk(a.rotation.z, b.rotation.z); chk(a.rotation.order, b.rotation.order); }
        chk(a.quaternion.x, b.quaternion.x); chk(a.quaternion.y, b.quaternion.y); chk(a.quaternion.z, b.quaternion.z); chk(a.quaternion.w, b.quaternion.w);
      }
      for (let i = 0; i < A.length; i++) { const a = A[i], b = Bq[i]; const ea = a.rotation.toArray(), eb = b.rotation.toArray(); for (let j = 0; j < 4; j++) chk(ea[j], eb[j]);
        a.updateMatrix(); b.updateMatrix(); for (let j = 0; j < 16; j++) chk(a.matrix.elements[j], b.matrix.elements[j]); }
      let bones = 0, boneBad = 0;
      world.traverse(o => { if (!o.isBone || !LAZY.has(o.rotation)) return; bones++; te.setFromQuaternion(o.quaternion, o.rotation.order, false);
        if (!same(te.x, o.rotation.x) || !same(te.y, o.rotation.y) || !same(te.z, o.rotation.z)) boneBad++; });
      return { compared: n, differed: bad, lazyBones: bones, bonesDiffering: boneBad };
    }
    function flatCard(g) {
      const p = g && g.attributes && g.attributes.position; if (!p || (g.morphAttributes && g.morphAttributes.position)) return false;
      const ix = g.index ? g.index.array : null, n = ix ? ix.length : p.count;
      let have = false, nx = 0, ny = 0, nz = 0, ax = 0, ay = 0, az = 0, off = 0, size = 0;
      for (let t = 0; t + 2 < n; t += 3) {
        const a = ix ? ix[t] : t, b = ix ? ix[t + 1] : t + 1, c = ix ? ix[t + 2] : t + 2;
        const Ax = p.getX(a), Ay = p.getY(a), Az = p.getZ(a), ux = p.getX(b) - Ax, uy = p.getY(b) - Ay, uz = p.getZ(b) - Az, wx = p.getX(c) - Ax, wy = p.getY(c) - Ay, wz = p.getZ(c) - Az;
        const cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx, L = Math.hypot(cx, cy, cz);
        if (!(L > 1e-12)) continue;
        if (!have) { nx = cx / L; ny = cy / L; nz = cz / L; ax = Ax; ay = Ay; az = Az; have = true; }
        if ((cx * nx + cy * ny + cz * nz) / L < 0.999999) return false;                    // (a triangle facing another way)
        for (let k = 0; k < 3; k++) { const X = Ax + (k === 1 ? ux : k === 2 ? wx : 0), Y = Ay + (k === 1 ? uy : k === 2 ? wy : 0), Z = Az + (k === 1 ? uz : k === 2 ? wz : 0);
          off = Math.max(off, Math.abs((X - ax) * nx + (Y - ay) * ny + (Z - az) * nz)); size = Math.max(size, Math.hypot(X - ax, Y - ay, Z - az)); }
      }
      return have && off <= 1e-6 * Math.max(size, 1e-6);
    }
    function onePassCheck() {
      const users = new Map();
      world.traverse(o => { if (!o.material) return; for (const m of [].concat(o.material)) if (m && m.forceSinglePass && m.name !== 'props:shade' /* (the sun's own shade on the ground: one flat card, and a program of its own is given one pass by three itself) */) { if (!users.has(m)) users.set(m, []); users.get(m).push(o); } });
      for (const [m, os] of users) {
        const bad = !m.isMeshBasicMaterial || !!m.envMap ? m.type : (os.find(o => !o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || !flatCard(o.geometry)) || null);
        if (!bad) continue;
        m.forceSinglePass = false;
        console.warn('onePass: a material given one pass is drawn in two (' + (typeof bad === 'string' ? bad : (bad.name || bad.type) + ' is not one flat plain card') + ')');
      }
      return users.size;
    }
    const wallNow = () => performance.now() / 1000;
    const have = (key) => DATA.assets.includes(key);      // a thing is asked for only once its file is in the build
    const waiting = new Set();                            // the keys the world names that have not landed yet (stage.info)
    const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smo = (k) => k * k * (3 - 2 * k), sgk = (t, a, b) => c01((t - a) / (b - a));
    const lp = (a, b, k) => a + (b - a) * k, lp3 = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)];
    const angTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
    const isNarrow = () => camera.aspect < 1;
    const TOUCHY = !!((window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window);   // (the engine's HAS_TOUCH: which words a brief gives)

    /* ------------------------------------------------------------- THE GROUND'S PLAN (the tracker's §10)
       x east, z south, the origin the middle of the turf. Every place in this chapter is one of these numbers. */
    const TURF = { x0: -10, x1: 10, z0: -9, z1: 12, strip: 2 };
    const GRAVEL = { z0: -10.5, z1: -9 };
    const TABLES = { x0: -2.5, x1: 2.5, z0: -12.4, z1: -10.0, tops: [0.75, 1.05, 1.35], step: 0.8 };   // three steps, the lowest in front (south)
    const WHEEL = { x: 0, z: -12.0 };
    const PARASOL = { x: 0, z: -12.75 };
    /* (v26.2 debug: at z -13.6 the pole went up through the parasol's canopy, 1.04 m from its middle, inside its 1.3 m rim:
       measured, tools/probes/clipscan.mjs. Behind it now, clear of the drawn-larger parasol's rim, before the banners) */
    const POLE = { x: 0.6, z: -14.3, h: 10 };
    /* photographs 13 to 16; its front 9 m behind the tables (8, 10). Measured on 15, the front square on: the skirt rises
       1.5 m and the gable 2.2 m above it, the gable's foot is 6.6 m wide; from 16 the skirt is steep enough to show its
       tiles to a man standing before it, so both tiers are pitched at about thirty degrees */
    const HALL = { x0: -5, x1: 5, z0: -38.72, z1: -21.7, floor: 0.48, wall: 3.1, over: 1.6, overS: 0.9, rise: 1.5, pitch: 30 * Math.PI / 180, gable: 2.2 };
    /* THE HALL'S INSIDE (v26.18: Chad, 16 Nov 2026, the morning's meeting moved inside it, "it needs to look exactly the
       same as the photos": his eleven photographs of it, read into a build sheet with every size and place, on the
       working machine only, masters/v26.0/ref/hall/notes/inventory.md; described in words in the tracker,
       docs/V26.18-E4C3-HALL.md). The room is 9.6 m wide and 16.8 m long under a ceiling 3.65 m up, its altars at the
       north end and its two glass doors at the south: so it stands BEHIND THE REAL FRONT, in place, at true size, its
       north wall at z -38.6 (the front built in v26.0 was 8 m deep: the shell is lengthened north). The sheet's own
       coordinates are kept: u is x (east), v is metres south of the north wall, h is height over the hall's floor.
       HALLSEAT is where the master sits: on his cushion on the main dais (0.28 m), by its front west corner, facing
       the doors; its y is the cushion's top, where his cross-legged seat stands him (c_cast.js). */
    const HIN = { x0: -4.8, x1: 4.8, zN: -38.6, zS: -21.8, ceil: 3.65, floor: HALL.floor, dais: { x0: 1.4, x1: 4.8, v1: 3.4, h: 0.28 }, cushion: 0.08 };
    const hallAt = (u, v, h = 0) => [u, HIN.floor + h, HIN.zN + v];              // the build sheet's (u, v, h) in the world
    const HALLSEAT = { x: 2.1, z: HIN.zN + 2.9, y: HIN.floor + HIN.dais.h + HIN.cushion, ry: 0 };
    /* a place by his seat on the dais, as the bench's are by the bench (benchAt's own two numbers: a metres to his right, b
       before him), so every look the morning's films make keeps its shape inside the hall (v26.18) */
    const seatAt = (a, b) => [HALLSEAT.x + 0.46 - a, HALLSEAT.z - 0.04 + b];
    const SHED = { x0: -16, x1: -10.5, z0: -14, z1: -8, eave: 2.4 };
    const TENT_W1 = { x: -9, z: -1 }, TENT_W2 = { x: -9, z: 5 }, TENT_E = { x: 9, z: -2 };
    const TENT = { w: 4, eave: 2.2, peak: 3.3 };
    /* THE MONKS' ROW under the east tent (photograph 2): three carved armchairs in one line, and the spot of each monk
       who sits in one. One table for the chairs, their blocker and the sitters (v16.7). The chair is drawn at 1.11 of
       its file: 0.946 m deep (its front face `half` ahead of its middle), its seat's top 0.466 m up, 0.708 m clear
       between its arms (tools/probes/seatread.mjs assets/w3chair.glb 1.11). The chairs stand 21 cm behind the
       sitters' spots: a seat that deep is sat on at its front, the shins down before its front face (c_cast.js:
       o.seat.legs), and the one who sits cross-legged sits back in it (`deep`: his hips behind the seat's middle) */
    const MONKS = { x: 10.22, zs: [-3.2, -2.0, -0.8], chair: 10.43, s: 1.11, half: 0.473, deep: 0.135 };
    /* HIS BENCH (photographs 1, 5, 6, read together): it stands at the canopy's south side and FACES THE OFFERING TABLES
       AND THE HALL (photograph 1 is taken over its back rail: the hall stands ahead, the west tents to the left, the
       lime pole at the front right), a little west of north. Two sit on it: he at its east end, the second master in
       white at his left. People kneel before it, to its north. (My first reading had it facing north-west.) A body and
       a seat face +z at a turn of 0. `benchAt(a, b)`: a point a metres to the sitters' right and b metres before them */
    const BENCH = { x: 5.9, z: 9.2, ry: Math.atan2(-0.3, -1) };
    const benchAt = (a, b) => { const fx = Math.sin(BENCH.ry), fz = Math.cos(BENCH.ry); return [BENCH.x - fz * a + fx * b, BENCH.z + fx * a + fz * b]; };
    /* HIS CANOPY stands square to the bench, and its front right pole (the one wrapped in lime) is 1.65 m to the
       sitters' right and 1.75 m before them: measured on photograph 1, where that pole fills a quarter of the frame's
       height 2.9 m from the lens. So the bench sits under the canopy's back half, against the buildings behind */
    const CHIEF = (() => { const [x, z] = benchAt(1.65 - 2.25, 1.75 - 2.25); return { x, z, w: 4.5, eave: 2.3, peak: 3.1, ry: BENCH.ry }; })();
    const HOUSE = { x: 12.5, z0: -7, z1: 6, h: 5.2 };
    const PLANK = { x0: 8.5, x1: 13, z: 11.5 };
    const GREY = { x0: 0, x1: 8.5, z: 13.2, h: 4.2 };
    const FENCE = { x: -10.3, z0: -9, z1: -4, h: 1.0 };
    const WAYIN = { x: -4, z: 12.3 };
    /* the sun of each look, as a direction it shines FROM (painted shadows fall the other way) */
    const SUNS = { DAY1: [17, 20, 10], DAWN: [22, 7.5, 9], AFTERNOON: [-20, 9, 6] };

    const world = new THREE.Group();
    scene.add(world);
    const dayOne = new THREE.Group(), dayTwo = new THREE.Group(), nightG = new THREE.Group();   // what only one of the three looks draws
    world.add(dayOne); world.add(dayTwo); world.add(nightG);
    dayTwo.visible = false; nightG.visible = false;

    const walls = [], solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };

    /* ------------------------------------------------- one parse per asset */
    function parseOnce(key) {
      if (!parsedGlb.has(key)) {
        parsedGlb.set(key, assetBytes(key).then(BUF => new Promise((res, rej) =>
          new GLTFLoader().parse(BUF, '', (gltf) => {
            rescueTextures(gltf, BUF);
            if (unifySkeletons) unifySkeletons(gltf.scene);
            mendTwins(key, gltf.scene);
            res({ scene: gltf.scene, animations: gltf.animations });
          }, rej))));
      }
      return parsedGlb.get(key);
    }
    /* (v24.17) Chad's Nang Kwak is bronze, about 0.8 metal by its own metal-roughness sheet, and a metal shows only what
       it reflects: under the scene's environment at 0.05 she drew as a black silhouette on the tray and the altar
       (photographed), where the bag's own view shows her warm bronze. The pickup's lift (v24.16), held to her metal: the
       material is shared by her two copies, so both read as the same piece */
    /* (v24.29) THE LIFT IS DRAWN NOW (tools/patchthree.mjs: three ignored a material's envMapIntensity under the scene's
       environment, so the 10 written here never reached a pixel and she stayed the black silhouette above). Drawn as
       written, 10 x 0.05 = 0.5 of the room washed the shop's bronze and gold to pale silver; photographed on a phone at
       0.05 / 0.08 / 0.12 / 0.18 / 0.25 the images read bronze-gold at 0.12-0.18 and pale from 0.25 — episode 3's own
       bracket for its Buddha images (BUDDHA_ENV 0.15) — so a piece takes 3 (0.15). A vehicle's paint and chrome take k 2
       (0.1: silver reads silver and red red, where 0.18 up washed the sedan white) */
    function bronzeLift(o, k = 3) { for (const mt of [].concat(o.material)) if (mt && mt.metalnessMap && 'envMapIntensity' in mt) mt.envMapIntensity = k; }
    /* (v24.22) MANY OF ONE MODEL: a real model stood at many places as InstancedMeshes — one per mesh of the file, the
       file's own node transform folded into every instance — so a shop full of stock costs a draw a kind a place, never a
       draw a piece. `list`: [{ x, y, z, ry, rx, rz, s }] in `parent`'s frame, turned ry about y, then rx about its own x
       (a lean back, a lying down), then rz about its own z. Its gold, bronze and copper are metal and show only what they
       reflect: the pickup's lift (bronzeLift). The instances are `owned`, so dispose frees their buffers */
    const _mq = new THREE.Quaternion(), _me = new THREE.Euler(0, 0, 0, 'YXZ'), _mp = new THREE.Vector3(), _ms = new THREE.Vector3(), _mm = new THREE.Matrix4();
    /* (v24.22) NEAR AND FAR. A stock file carries its piece twice: `<key>_near` as it was made, `<key>_far` a light level
       of the same surface (a cased piece's front baked onto its own geometry, tools/planarfar.mjs; a statue cut by
       tools/lodpair.mjs). Each place stands both and draws the near level only while its nearest piece would fill more
       than STOCK_NEAR of the frame's height (`stockLod`, every frame World S is shown): measured on the first build, the
       phone's widest look into the shop drew 406k triangles, three quarters of them pieces a few pixels tall at their
       full 2–12k. A file with no levels stands as it is, always */
    const stockLods = [], STOCK_NEAR = 0.04;
    /* (v24.36) `done`, if given, is handed every InstancedMesh made, once they stand (the samnak's cabinets shake theirs
       with the room and put their stand-ins away); without it, as before */
    function manyOf(key, list, parent, size = 0.06, done = null) {
      if (!list.length) return;
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        src.updateMatrixWorld(true);
        const lv = { near: [], far: [] }, made = [];
        src.traverse(o => {
          if (!o.isMesh) return;
          const mat = o.material.clone(); mats.push(mat); bronzeLift({ material: mat });
          const im = new THREE.InstancedMesh(o.geometry, mat, list.length);
          list.forEach((it, i) => {
            _me.set(it.rx || 0, it.ry || 0, it.rz || 0, 'YXZ'); _mq.setFromEuler(_me);
            _mm.compose(_mp.set(it.x, it.y, it.z), _mq, _ms.setScalar(it.s || 1)).multiply(o.matrixWorld);
            im.setMatrixAt(i, _mm);
          });
          im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
          im.castShadow = false; im.receiveShadow = true; im.name = 'stock:' + key;
          parent.add(im); owned.push(im); made.push(im);
          if (/_far$/.test(o.name)) lv.far.push(im); else if (/_near$/.test(o.name)) lv.near.push(im);
        });
        if (lv.near.length && lv.far.length) {
          /* the place's sphere in the world: the middle of its pieces and the farthest of them from it; and the size of
             its pieces on the shelf (the file's own height times their largest scale) */
          const c = new THREE.Vector3(); for (const it of list) c.add(_mp.set(it.x, it.y, it.z)); c.divideScalar(list.length);
          let r = 0; for (const it of list) r = Math.max(r, c.distanceTo(_mp.set(it.x, it.y, it.z)));
          parent.updateMatrixWorld(true); parent.localToWorld(c);
          const sMax = list.reduce((a, it) => Math.max(a, it.s || 1), 0);
          for (const im of lv.near) im.visible = false;                  // the far level until the first frame asks
          stockLods.push({ near: lv.near, far: lv.far, c, r: r + 0.05, size: size * sMax, on: false });
        }
        if (done) done(made);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    const _sl = new THREE.Vector3();
    function stockLod() {
      if (!stockLods.length) return;
      camera.getWorldPosition(_sl);
      const span = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      for (const L of stockLods) {
        const d = Math.max(0.05, _sl.distanceTo(L.c) - L.r), on = L.size / (d * span) > STOCK_NEAR;
        if (on === L.on) continue;
        L.on = on;
        for (const im of L.near) im.visible = on;
        for (const im of L.far) im.visible = !on;
      }
    }
    /* A SEAM'S TWINS MOVE AS ONE (v24.5, found by the photographs of Pong's head: a hair-thin dark line ran across the
       room's floor from behind his arm to the far wall). One vertex of his trousers, at his right hip, is weighted wholly
       to his LEFT KNEE while its two twins at the same place (a seam's copies) follow his hips — sat cross-legged, his
       knee carries it a metre off and three triangles of a 2 cm cap stretch into a needle across the floor. Twins at one
       place must deform as one: a vertex whose twins agree on a bone it carries no weight on at all takes their weights.
       Once a file, on the parse every clone shares; how many each file needed is kept (`stage.mends`) */
    const twinMends = {}, twinFound = {}; let twinLog = null;      // (twinFound: what the search had to find in this session, for tools/twins.mjs: nothing, while the table holds every file)
    const twinPrint = (m, ...L) => { let h = 2166136261; const on = (x) => { h = Math.imul(h ^ x, 16777619); }; for (const a of L) { const A = a.array, b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), N = b.length & ~3; if (A.byteOffset & 3) for (let i = 0; i < N; i += 4) on(b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24); else { const w = new Uint32Array(A.buffer, A.byteOffset, N >> 2); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w[i], 16777619); } for (let i = N; i < b.length; i++) on(b[i]); on(a.count); } const B = m.skeleton ? m.skeleton.bones : []; for (const o of B) on(B.indexOf(o && o.parent)); return h >>> 0; };
    function mendTwins(key, root) {
      let n = 0, mk = -1;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return; mk++;
        const g = m.geometry, pa = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
        if (!pa || !si || !sw) return;
        let mine = 0;
        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS43[key] && TWINS43[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3 * Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z);   // ~2.5 mm on a body
        const bones = m.skeleton ? m.skeleton.bones : [], near = (a, b2) => { const A = bones[a], B = bones[b2];
          return !A || !B || A === B || A.parent === B || B.parent === A; };   // a joint's own boundary is never mended
        if (!(tol > 0)) return;
        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;
        if (fast >= 0) { n += fast; mine += fast; }
        else {
          const cell = (v) => Math.floor(v / tol), cells = new Map(), K = (a, b2, c) => a + ',' + b2 + ',' + c;
          for (let i = 0; i < pa.count; i++) {
            const k = K(cell(pa.getX(i)), cell(pa.getY(i)), cell(pa.getZ(i)));
            let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i);
          }
          const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
          const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
          for (let i = 0; i < pa.count; i++) {
            const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), cx = cell(x), cy = cell(y), cz = cell(z), tw = [];
            for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) {
              const l = cells.get(K(cx + a, cy + b2, cz + c)); if (!l) continue;
              for (const j of l) if (j !== i && Math.hypot(pa.getX(j) - x, pa.getY(j) - y, pa.getZ(j) - z) <= tol) tw.push(j);
            }
            if (tw.length < 2) continue;
            const d0 = dom(tw[0]);
            if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
            for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
            n++; mine++;
          }
        }
        if (mine) { si.needsUpdate = true; sw.needsUpdate = true; }
      });
      if (n) twinMends[key] = n;
    }

    /* (v26.11, FASTTWINS: the speed-ups' third, the load's own work. The search above built a text key for every vertex and
       twenty-seven more for its neighbours' cells, on every vertex of every body file: 31 of the 96 seconds this box took
       to reach play. Here the same cells, of the same Math.floor(v / tol), are keyed by one exact whole number (the three
       cell numbers in mixed radix over the file's own range of cells, -0 the same as 0 as the text was), each cell's list
       in the vertices' own order, the neighbours visited in the same order, each position read once (the same doubles
       getX gives), the same distance test: so every vertex finds the same twins in the same order and is mended with the
       same weights. A file with a coordinate that is not a finite number takes the search above. `?opt=fastTwins:0`
       takes it always; the proof hashes every mended skin both ways (stage.twinHash)) */
    function twinsFast(pa, si, sw, tol, near) {
      const N = pa.count, X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N), C = new Float64Array(3 * N);
      let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
      for (let i = 0; i < N; i++) {
        const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return -1;
        X[i] = x; Y[i] = y; Z[i] = z;
        const cx = Math.floor(x / tol), cy = Math.floor(y / tol), cz = Math.floor(z / tol);
        C[3 * i] = cx; C[3 * i + 1] = cy; C[3 * i + 2] = cz;
        if (cx < x0) x0 = cx; if (cx > x1) x1 = cx; if (cy < y0) y0 = cy; if (cy > y1) y1 = cy; if (cz < z0) z0 = cz; if (cz > z1) z1 = cz;
      }
      if (!(N > 0)) return 0;
      const sy = y1 - y0 + 3, sz = z1 - z0 + 3;
      if (!((x1 - x0 + 3) * sy * sz < 4503599627370496)) return -1;          // (2^52: every key an exact whole number)
      const key = (a, b2, c) => ((a - x0 + 1) * sy + (b2 - y0 + 1)) * sz + (c - z0 + 1);
      const cells = new Map();
      for (let i = 0; i < N; i++) { const k = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i); }
      const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
      const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
      /* (a neighbour's key is the vertex's own plus a fixed whole number, in the old order: a, then b2, then c, each -1 to
         1; and the distance test is decided by the squares where they are clear of tol by a millionth of a millionth,
         Math.hypot only in between, so every decision is Math.hypot's own) */
      const syz = sy * sz, OFF = [], t2 = tol * tol, t2lo = t2 * (1 - 1e-9), t2hi = t2 * (1 + 1e-9);
      for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) OFF.push(a * syz + b2 * sz + c);
      let mine = 0; const tw = [];
      for (let i = 0; i < N; i++) {
        const x = X[i], y = Y[i], z = Z[i], kc = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); tw.length = 0;
        for (let o = 0; o < 27; o++) {
          const l = cells.get(kc + OFF[o]); if (!l) continue;
          for (const j of l) { if (j === i) continue; const dx = X[j] - x, dy = Y[j] - y, dz = Z[j] - z, q = dx * dx + dy * dy + dz * dz;
            if (q > t2hi) continue; if (q < t2lo || Math.hypot(dx, dy, dz) <= tol) tw.push(j); }
        }
        if (tw.length < 2) continue;
        const d0 = dom(tw[0]);
        if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
        for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;
      }
      return mine;
    }

    /* ------------------------------------------------- the ground's surfaces (masters/v26.0/tex)
       Each is a picture made from his photograph of the real surface. A material stands in its surface's own average
       colour until its picture lands, so nothing flashes white; an ImageBitmap ignores flipY, so the picture is turned
       by its repeat. `tile` is the size of one tile in metres (the geometry's UVs are metres). */
    const SURF = {
      turf: [0x3f9a22, 'image/jpeg'], petalturf: [0x9a9c2c, 'image/jpeg'], earth: [0xb0663e, 'image/jpeg'], gravel: [0x9b968d, 'image/jpeg'],
      redplank: [0x8a2c26, 'image/jpeg'], tin: [0xcb8083, 'image/jpeg'],
      brick: [0x96573f, 'image/jpeg'], skirt: [0x1f9c3a, 'image/jpeg'], satin: [0xe9e9e9, 'image/jpeg'], mat: [0xc7b78a, 'image/jpeg'],
      hpleat: [0xa79e46, 'image/jpeg'],                     // (v26.18: the gathered olive-gold satin of the hall's dais, masters/v26.18/skirt)
      carpet: [0x74202a, 'image/jpeg'], bluemat: [0x86c9c0, 'image/jpeg'], swag: [0xf2f0e4, 'image/webp'], banner: [0xe8e8e8, 'image/webp'], treeline: [0x4c7a3a, 'image/webp'],
      redroof: [0xc8483f, 'image/jpeg'], hallbrick: [0x9a4f3f, 'image/jpeg'], steptile: [0xc98c80, 'image/jpeg'], lawn: [0x5c9a35, 'image/jpeg'],
      kalae: [0x5a4a40, 'image/webp'], fretwork: [0x7a2a26, 'image/webp'], sign: [0xece8dc, 'image/webp'],
      render: [0xbdbebf, 'image/jpeg']                      // (v26.1: the grey building's rendered walls, masters/v26.1/env)
    };
    const surfTex = new Map();
    function surfLoad(name) {
      if (!surfTex.has(name)) {
        const key = 'w3t_' + name;
        if (!have(key)) { waiting.add(key); surfTex.set(name, Promise.resolve(null)); }
        else surfTex.set(name, loadImageTexture(key, SURF[name][1]).then(t => { if (t && alive) madeTex.push(t); return alive ? t : null; }).catch(() => null));
      }
      return surfTex.get(name);
    }
    /* a material of a surface. o: tile [u, v] metres (or one number), mirror 'u' | 'v' | 'uv', clamp (one picture, laid
       once: its piece is drawn with tile = its own size), tint, basic (unlit), cut (its holes cut out), and whatever else
       a material takes */
    function surf(name, o = {}) {
      const { tile = 1, mirror = '', tint = null, gain = null, basic = false, cut = false, clampV = false, clamp = false, ...rest } = o;
      const lift = (c) => { if (gain != null) { const k = Array.isArray(gain) ? gain : [gain, gain, gain]; c.r *= k[0]; c.g *= k[1]; c.b *= k[2]; } return c; };
      const avg = lift(new THREE.Color(SURF[name][0])); if (tint != null) avg.multiply(new THREE.Color(tint));
      const base = { color: avg, ...rest };
      if (!basic) { if (base.roughness == null) base.roughness = 0.9; if (base.metalness == null) base.metalness = 0; }
      if (cut) { base.alphaTest = 0.5; base.side = THREE.DoubleSide; }
      const m = basic ? B(base) : M(base);
      surfLoad(name).then(t0 => {
        if (!t0 || !alive) return;
        const t = t0.clone(); t.needsUpdate = true; madeTex.push(t);
        const tu = Array.isArray(tile) ? tile[0] : tile, tv = Array.isArray(tile) ? tile[1] : tile;
        t.wrapS = clamp ? THREE.ClampToEdgeWrapping : /u/.test(mirror) ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
        t.wrapT = clamp || clampV ? THREE.ClampToEdgeWrapping : /v/.test(mirror) ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
        t.repeat.set(1 / tu, -1 / tv); t.offset.set(0, 1);
        m.map = t; lift(m.color.set(tint != null ? tint : 0xffffff)); m.needsUpdate = true;
      });
      return m;
    }
    /* a surface's picture with its own holes and ONE flat colour (a fretwork painted pale grey: the cut-out is the
       picture's, the paint is not). The picture is drawn once onto a canvas and filled through its own alpha */
    function surfFlat(name, css, o = {}) {
      const { tile = 1, clampV = false, clamp = false, ...rest } = o;
      const m = M({ color: css, roughness: 0.85, metalness: 0, alphaTest: 0.5, side: THREE.DoubleSide, ...rest });
      surfLoad(name).then(t0 => {
        if (!t0 || !alive || !t0.image) return;
        const im = t0.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
        const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false;
        const tu = Array.isArray(tile) ? tile[0] : tile, tv = Array.isArray(tile) ? tile[1] : tile;
        t.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.wrapT = clamp || clampV ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
        t.repeat.set(1 / tu, -1 / tv); t.offset.set(0, 1); m.map = t; m.needsUpdate = true;
      });
      return m;
    }

    /* ------------------------------------------------- what never moves is merged, one mesh a material
       quad(): a flat four-cornered piece, a → b its u and a → d its v, both in metres (front: a, b, c, d anticlockwise).
       box(): six of them. geo(): any three geometry, its own UVs scaled. flush() makes the meshes. */
    const batches = new Map();
    const batchOf = (mat) => { let b = batches.get(mat); if (!b) batches.set(mat, b = { mat, p: [], n: [], u: [] }); return b; };
    function quad(mat, a, b, c, d, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat);
      const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], dx = d[0] - a[0], dy = d[1] - a[1], dz = d[2] - a[2];
      const lu = Math.hypot(ax, ay, az), lv = Math.hypot(dx, dy, dz);
      let nx = ay * dz - az * dy, ny = az * dx - ax * dz, nz = ax * dy - ay * dx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const P = [a, b, c, a, c, d], U = [[u0, v0], [u0 + lu, v0], [u0 + lu, v0 + lv], [u0, v0], [u0 + lu, v0 + lv], [u0, v0 + lv]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx, ny, nz); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a triangle (a gable's end), its UVs the wall's own metres from a */
    function tri(mat, a, b, c, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat);
      const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], dx = c[0] - a[0], dy = c[1] - a[1], dz = c[2] - a[2];
      let nx = ay * dz - az * dy, ny = az * dx - ax * dz, nz = ax * dy - ay * dx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const lu = Math.hypot(ax, az) || Math.hypot(ax, ay, az), hu = Math.hypot(dx, dz);
      const U = [[u0, v0], [u0 + lu, v0 + ay], [u0 + hu, v0 + dy]];
      [a, b, c].forEach((p, i) => { Bt.p.push(p[0], p[1], p[2]); Bt.n.push(nx, ny, nz); Bt.u.push(U[i][0], U[i][1]); });
    }
    /* a flat piece of any number of corners (anticlockwise from its front), its UVs true metres: u along its first edge,
       v up the piece. A hip roof's trapezoid drawn as a quad() would squeeze its tiles toward the hip. */
    function planar(mat, pts, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat), a = pts[0], b = pts[1], c = pts[2];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], ul = Math.hypot(ux, uy, uz) || 1, ex = ux / ul, ey = uy / ul, ez = uz / ul;
      let nx = uy * (c[2] - a[2]) - uz * (c[1] - a[1]), ny = uz * (c[0] - a[0]) - ux * (c[2] - a[2]), nz = ux * (c[1] - a[1]) - uy * (c[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const vx = ny * ez - nz * ey, vy = nz * ex - nx * ez, vz = nx * ey - ny * ex;
      for (let i = 1; i < pts.length - 1; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) {
        const dx = q[0] - a[0], dy = q[1] - a[1], dz = q[2] - a[2];
        Bt.p.push(q[0], q[1], q[2]); Bt.n.push(nx, ny, nz); Bt.u.push(u0 + dx * ex + dy * ey + dz * ez, v0 + dx * vx + dy * vy + dz * vz);
      }
    }
    const floor = (mat, x0, z0, x1, z1, y = 0) => quad(mat, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], x0, -z1);
    /* an upright piece from (x0, z0) to (x1, z1): it faces the left of that way (west to east faces south) */
    const wall = (mat, x0, z0, x1, z1, y0, y1, u0 = 0) => quad(mat, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u0, y0);
    function box(mat, cx, cy, cz, w, h, d, ry = 0, top = mat, skipBottom = true) {
      const c = Math.cos(ry), s = Math.sin(ry), hw = w / 2, hh = h / 2, hd = d / 2;
      const P = (lx, ly, lz) => [cx + lx * c + lz * s, cy + ly, cz - lx * s + lz * c];
      const a = P(-hw, -hh, hd), b = P(hw, -hh, hd), e = P(hw, -hh, -hd), f = P(-hw, -hh, -hd);
      const a1 = P(-hw, hh, hd), b1 = P(hw, hh, hd), e1 = P(hw, hh, -hd), f1 = P(-hw, hh, -hd);
      quad(mat, a, b, b1, a1, 0, cy - hh); quad(mat, b, e, e1, b1, 0, cy - hh); quad(mat, e, f, f1, e1, 0, cy - hh); quad(mat, f, a, a1, f1, 0, cy - hh);
      quad(top, a1, b1, e1, f1);
      if (!skipBottom) quad(mat, f, e, b, a);
    }
    const _gm = new THREE.Matrix4(), _gv = new THREE.Vector3(), _gn = new THREE.Matrix3();
    function geo(mat, g0, m4, su = 1, sv = 1) {
      const g = g0.index ? g0.toNonIndexed() : g0, Bt = batchOf(mat);
      const pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
      _gn.getNormalMatrix(m4);
      for (let i = 0; i < pa.count; i++) {
        _gv.fromBufferAttribute(pa, i).applyMatrix4(m4); Bt.p.push(_gv.x, _gv.y, _gv.z);
        _gv.fromBufferAttribute(na, i).applyMatrix3(_gn).normalize(); Bt.n.push(_gv.x, _gv.y, _gv.z);
        Bt.u.push(ua ? ua.getX(i) * su : 0, ua ? ua.getY(i) * sv : 0);
      }
      if (g !== g0) g.dispose(); g0.dispose();
    }
    /* an upright round post from the ground (or y0) to y1 */
    function post(mat, x, z, r, y0, y1, sides = 8, r1 = r) {
      geo(mat, new THREE.CylinderGeometry(r1, r, y1 - y0, sides, 1, true), _gm.makeTranslation(x, (y0 + y1) / 2, z), 2 * Math.PI * r, y1 - y0);
    }
    /* a straight round bar between two points */
    const _ba = new THREE.Vector3(), _bb = new THREE.Vector3(), _bq = new THREE.Quaternion(), _bu = new THREE.Vector3(0, 1, 0), _bs = new THREE.Vector3(1, 1, 1);
    function bar(mat, a, b, r, sides = 6) {
      _ba.set(a[0], a[1], a[2]); _bb.set(b[0], b[1], b[2]);
      const len = _ba.distanceTo(_bb); if (len < 1e-4) return;
      _bq.setFromUnitVectors(_bu, _bb.clone().sub(_ba).normalize());
      _gm.compose(_ba.clone().add(_bb).multiplyScalar(0.5), _bq, _bs);
      geo(mat, new THREE.CylinderGeometry(r, r, len, sides, 1, true), _gm, 2 * Math.PI * r, len);
    }
    function flush(parent = world) {
      for (const Bt of batches.values()) {
        if (!Bt.p.length) continue;
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(Bt.p, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(Bt.n, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(Bt.u, 2));
        g.computeBoundingSphere(); g.computeBoundingBox();
        const m = new THREE.Mesh(g, Bt.mat); m.receiveShadow = false; m.castShadow = false; m.matrixAutoUpdate = false; m.updateMatrix();
        parent.add(m); owned.push(m);
      }
      batches.clear();
    }

    /* (a seeded stream, v6.15: every scatter in this chapter is the same scatter on every run. `rng` is at the file's
       foot, beside the drawn surfaces that also use it) */

    /* ------------------------------------------------- a model stood once (a tree, a seat, the parasol)
       Prepped in real metres with its origin on its base's middle (v13.1), so a place is a place; `h` fits one that
       was not (a tree from an earlier chapter) to a height. Answers the group at once; the model lands in it. */
    function stand(key, x, y, z, ry = 0, o = {}) {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; (o.parent || world).add(g);
      if (!have(key)) { waiting.add(key); return g; }
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        const m = src.clone(true);
        m.traverse(q => { if (q.isMesh) { q.castShadow = false; q.receiveShadow = false; q.material = q.material.clone(); mats.push(q.material); bronzeLift(q, o.lift || 3); } });
        if (o.h) { m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m); const k = o.h / Math.max(1e-3, bb.max.y - bb.min.y);
          m.scale.multiplyScalar(k); m.position.y -= bb.min.y * k; m.position.x -= (bb.min.x + bb.max.x) / 2 * k; m.position.z -= (bb.min.z + bb.max.z) / 2 * k; }
        if (o.s) m.scale.multiplyScalar(o.s);
        g.add(m); g.userData.model = m;
        if (o.done) o.done(m, g);
        /* a file of TWO LEVELS (props/lods.sh: nodes <key>_near and <key>_far over the same vertices): the far one is
           drawn until the piece stands taller than a twenty-fifth of the screen (lodTick, the measure many() uses) */
        const near = [], far = []; m.traverse(q => { if (q.isMesh) { if (/_far$/.test(q.name)) far.push(q); else if (/_near$/.test(q.name)) near.push(q); } });
        /* (o.near: a copy that is only ever seen close, in his hands: its full level always, and no place in the world
           for lodTick to measure) */
        if (near.length && far.length && o.near) { for (const q of far) q.visible = false; }
        else if (near.length && far.length) { g.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3());
          for (const q of near) q.visible = false;
          standLods.push({ near, far, c, r: 0, size: Math.max(0.05, bb.max.y - bb.min.y), on: false, g, moves: !!o.moves }); }
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      return g;
    }
    /* every two-level thing's level, from the lens: called every frame of play, and by a film on its own clock (a cut
       chooses from the cut's own lens: v24.22). stockLod is many()'s (the copied one); this is stand()'s, the same rule */
    const standLods = [], _sl2 = new THREE.Vector3();
    function lodTick() {
      stockLod();
      if (!standLods.length) return;
      camera.getWorldPosition(_sl2);
      const span = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      for (const L of standLods) { if (L.g && L.moves) L.g.getWorldPosition(L.c).y += L.size / 2;                // (a thing the play carries about is measured where it is now)
        const d = Math.max(0.05, _sl2.distanceTo(L.c)), on = L.size / (d * span) > STOCK_NEAR;
        if (on === L.on) continue; L.on = on;
        for (const q of L.near) q.visible = on; for (const q of L.far) q.visible = !on; }
    }
    /* A HUE TURNED in a material (one soda bottle in red, orange and green; one small candle in pink and blue): the
       picture's own colour is turned about the grey axis before the light falls on it, so whites, blacks and greys
       stay as they are. A program of its own for each angle (compiled under the curtain with the rest: v14.15) */
    function hueTurn(mat, deg) {
      const a = deg * Math.PI / 180, uHue = { value: new THREE.Vector2(Math.cos(a), Math.sin(a)) };
      mat.onBeforeCompile = (sh) => { sh.uniforms.uHue = uHue;
        sh.fragmentShader = 'uniform vec2 uHue;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ vec3 hk = vec3(0.57735); vec3 hv = diffuseColor.rgb; diffuseColor.rgb = hv * uHue.x + cross(hk, hv) * uHue.y + hk * dot(hk, hv) * (1.0 - uHue.x); }'); };
      mat.customProgramCacheKey = () => 'hueTurn';
      mat.needsUpdate = true;
    }
    /* many of one thing (the copied manyOf), asked for only once its file is in the build */
    function many(key, list, parent = world, size = 0.3, done = null) {
      if (!list.length) return;
      if (!have(key)) { waiting.add(key); return; }
      manyOf(key, list, parent, size, done);
    }

    /* ================================================================ THE GROUND
       Red earth under everything; the turf in strips with their seams; a strip of gravel before the tables. */
    const mEarth = surf('earth', { tile: 2.5, roughness: 1 });
    const mTurf = surf('turf', { tile: 2, roughness: 0.95 });
    const mGravel = surf('gravel', { tile: 1.5, roughness: 1 });
    function buildGround() {
      floor(mEarth, -46, -46, 46, 46, -0.012);
      floor(mTurf, TURF.x0, TURF.z0, TURF.x1, TURF.z1, 0);
      floor(mGravel, TURF.x0 - 0.6, GRAVEL.z0, TURF.x1 + 0.6, GRAVEL.z1, -0.004);
      /* north of the gravel the ground is LAWN, up to the hall and round it (photographs 14 to 16), worn to a track of
         gravel up its middle from the tables to the fountain */
      floor(mLawn, -24, -40, 24, GRAVEL.z0, -0.008);
      floor(mGravel, -0.9, HALL.z1 + 3.9, 0.9, TABLES.z0 - 0.25, -0.005);
      /* the turf is rolls laid side by side, north to south: where two meet, a thin teal line (photograph 10) */
      const mSeam = M({ color: 0x1f8f7c, roughness: 0.9 });
      for (let x = TURF.x0 + TURF.strip; x < TURF.x1 - 0.01; x += TURF.strip) floor(mSeam, x - 0.012, TURF.z0, x + 0.012, TURF.z1, 0.003);
      /* its cut edge: a hand's width of darker pile all round, so it reads as a thing laid on the earth */
      const mEdge = M({ color: 0x2c6f1c, roughness: 1 });
      wall(mEdge, TURF.x0, TURF.z1, TURF.x1, TURF.z1, -0.012, 0.004); wall(mEdge, TURF.x1, TURF.z0, TURF.x0, TURF.z0, -0.012, 0.004);
      wall(mEdge, TURF.x1, TURF.z1, TURF.x1, TURF.z0, -0.012, 0.004); wall(mEdge, TURF.x0, TURF.z0, TURF.x0, TURF.z1, -0.012, 0.004);
    }

    /* ================================================================ THE HALL (photographs 13 to 16; and 8, 10 behind the tables)
       Chad, 11 Nov 2026: "More images of the building behind, at the wai kru". One storey, ten metres across its front:
       three steps of terracotta tile, walls of long red-brown brick, a dark red post at each corner and one in the
       middle of the front, two wide double doors of dark glass. Over it a roof in two tiers of bright red pressed tile:
       a hipped skirt all round with a wide overhang, and a steep gable to the south over the middle, its triangle in
       dark red boards. A fretwork board of pointed scallops hangs under every eave and up both rakes, and two carved
       boards cross at the peak (a kalae). In front: a white plank sign between two rough posts, the seven-headed naga
       fountain on its teal plinth, a naga on a plinth at each corner, bushes and jars. The tracker's §10 has the table.
       He cannot walk to it (it stands north of the ground he is kept on): it is for his eyes and for a film's lens. */
    const mRoofRed = surf('redroof', { tile: [2.4, 2.3], roughness: 0.62 });
    const mHallBrick = surf('hallbrick', { tile: [1.47, 1.4], tint: 0xc4a6a6, roughness: 0.9 });   // (photograph 15: a darker, browner red than the sunlit corner of 13)
    const mStep = surf('steptile', { tile: 1.2, roughness: 0.78 });
    const mRiser = surf('steptile', { tile: 1.2, tint: 0xd8c9c6, roughness: 0.85 });
    const mLawn = surf('lawn', { tile: 2.5, gain: [1.55, 1.3, 1.45], roughness: 1 });           // (dry and straw-pale in every photograph: lifted to them)
    const mFret = surf('fretwork', { tile: [1.68, 0.26], cut: true, clampV: true, roughness: 0.8 });
    const mSign = surf('sign', { tile: [2.4, 0.43], cut: true, clamp: true, roughness: 0.7 });
    const mFretGrey = surfFlat('fretwork', '#c4cad2', { tile: [1.68, 0.26], clampV: true });        // the gable's lace is painted pale grey (photograph 15)
    const mKalaeGrey = surfFlat('kalae', '#8e959c', { tile: [0.95, 0.97], clamp: true });           // and the kalae weathered grey
    const mBrick = surf('brick', { tile: 1.6, mirror: 'uv', roughness: 0.95 });
    const mRedPlank = surf('redplank', { tile: 2.0, mirror: 'uv', roughness: 0.85 });
    const mGable = surf('redplank', { tile: 2.0, mirror: 'uv', tint: 0xa9d0e8, roughness: 0.85 });   // (dark purple-brown boards, photograph 15)
    const mTin = surf('tin', { tile: 1.8, roughness: 0.7, side: THREE.DoubleSide });
    const mBarge = M({ color: 0xb23229, roughness: 0.6 });
    const mDark = M({ color: 0x15100c, roughness: 1 });
    const mWhite = M({ color: 0xf2efe6, roughness: 0.8 });
    const mConcrete = M({ color: 0xa9a49a, roughness: 0.95 });
    const mPostRed = M({ color: 0x4d231f, roughness: 0.7 });
    const mTeal = M({ color: 0x3a9a8e, roughness: 0.85 });
    /* the shade the deep eave lays on a wall: dark under the roof, gone a man's height below it (painted: v9.4) */
    const mEaveShade = (() => { const [c, x] = cnv(64); const g = x.createLinearGradient(0, 0, 0, 64);
      x.clearRect(0, 0, 64, 64); g.addColorStop(0, 'rgba(10,6,6,0.78)'); g.addColorStop(0.45, 'rgba(10,6,6,0.5)'); g.addColorStop(1, 'rgba(10,6,6,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      const t = tex(done(THREE, c, false)); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
      return B({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); })();
    /* the doors' glass: dark, and holding a dim picture of what stands before it (the sky over the trees over the lawn),
       painted, because nothing here is mirrored for real. Its quad's UVs are metres, so the sheet is fitted to a door */
    const mGlass = (() => { const [c, x] = cnv(64); const g = x.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, '#31475e'); g.addColorStop(0.3, '#22313a'); g.addColorStop(0.42, '#15221a'); g.addColorStop(0.72, '#0e1611'); g.addColorStop(1, '#070909');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      const t = tex(done(THREE, c, false)); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, 1 / 2.25); t.offset.set(0, -HALL.floor / 2.25);
      return B({ map: t }); })();
    const mBronze = M({ color: 0x3b2f2a, roughness: 0.5, metalness: 0.4 });
    const mSteel = M({ color: 0xb9bcc0, roughness: 0.35, metalness: 0.8 });
    const mSoffit = M({ color: 0x8b8f92, roughness: 0.8 });
    const mSignPost = M({ color: 0x4f3038, roughness: 1 });
    const hall = { lamps: [] };
    function buildHall() {
      const H = HALL, fl = H.floor, eave = fl + H.wall, cx = (H.x0 + H.x1) / 2, zf = H.z1, ov = H.over;
      /* THE STEPS: three across the whole front and a little past each corner, a white strip on each one's edge */
      const sx0 = H.x0 - 0.6, sx1 = H.x1 + 0.6, zb = zf - 0.1;
      const stepFront = (k) => zf + 0.9 + (2 - k) * 0.3;                        // k 0 the lowest: its front edge is the furthest south
      for (let k = 0; k < 3; k++) { const top = (k + 1) * fl / 3, front = stepFront(k);
        box(mRiser, cx, top / 2, (zb + front) / 2, sx1 - sx0, top, front - zb, 0, mStep);
        floor(mWhite, sx0, front - 0.05, sx1, front, top + 0.003); }
      hall.stepsFront = stepFront(0);
      /* THE WALLS, the grey band at their foot, the thin white line of a conduit near their top */
      /* (each wall runs up to just under the skirt where the skirt crosses it, so no slot of sky shows under the eave) */
      const yo = eave - 0.22, yi = yo + H.rise, run = H.rise / Math.tan(H.pitch);
      const topF = yo + H.rise * ov / run - 0.05, topS = yo + H.rise * H.overS / run - 0.05;
      /* (v26.18: THE FRONT WALL IS OPEN BEHIND THE WEST DOOR'S SLIDING HALF. It was one sheet of brick with the doors' glass
         laid before it, and with the leaf slid open the brick stood in the doorway (photographed from the lawn, 16 Nov).
         The wall is laid in three pieces round the opening, its bricks in line (each piece's own start along the wall);
         shut, the leaf's glass covers the opening and the front is the picture it was) */
      const dA = cx - 2.7, dB = dA + 1.15, dTop = fl + 2.25;
      wall(mHallBrick, H.x0, zf, dA, zf, fl, topF); wall(mHallBrick, dB, zf, H.x1, zf, fl, topF, dB - H.x0); wall(mHallBrick, dA, zf, dB, zf, dTop, topF, dA - H.x0);
      for (const [xa, za, xb, zw, top] of [[H.x1, zf, H.x1, H.z0, topS], [H.x1, H.z0, H.x0, H.z0, topF], [H.x0, H.z0, H.x0, zf, topS]]) wall(mHallBrick, xa, za, xb, zw, fl, top);
      /* (the eave's shade, laid 8 mm off each wall, behind the grey band and the doors' glass: from the wall's top down 2.1 m) */
      /* (a piece of it between two heights, `lo` to `hi`, keeps its place in the shade's own fall: the front's is laid round
         the west door's opening as the wall is, v26.18) */
      const shade = (xa, za, xb, zw, top, lo = top - 2.1, hi = top) => {
        const dx = xb - xa, dz = zw - za, L = Math.hypot(dx, dz), ox = -dz / L * 0.008, oz = dx / L * 0.008, y0 = top - 2.1;
        const g = new THREE.PlaneGeometry(1, 1);
        if (lo !== y0 || hi !== top) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, (lo - y0) / 2.1 + uv.getY(i) * (hi - lo) / 2.1); }
        const m = new THREE.Mesh(g, mEaveShade);
        m.position.set((xa + xb) / 2 + ox, (lo + hi) / 2, (za + zw) / 2 + oz); m.scale.set(L, hi - lo, 1); m.rotation.y = Math.atan2(ox, oz); m.renderOrder = 1; world.add(m); owned.push(m); };
      shade(H.x0, zf, dA, zf, topF); shade(dB, zf, H.x1, zf, topF); shade(dA, zf, dB, zf, topF, dTop + 0.07, topF);
      for (const [xa, za, xb, zw, top] of [[H.x1, zf, H.x1, H.z0, topS], [H.x1, H.z0, H.x0, H.z0, topF], [H.x0, H.z0, H.x0, zf, topS]]) shade(xa, za, xb, zw, top);
      wall(mConcrete, H.x0, zf + 0.012, dA, zf + 0.012, fl, fl + 0.16); wall(mConcrete, dB, zf + 0.012, H.x1, zf + 0.012, fl, fl + 0.16, dB - H.x0);
      bar(mWhite, [H.x0, fl + 2.72, zf + 0.02], [H.x1, fl + 2.72, zf + 0.02], 0.012, 4);
      /* THE POSTS: dark red, at the four corners and the middle of the front */
      for (const [px, pz] of [[H.x0 - 0.02, zf + 0.07], [cx, zf + 0.07], [H.x1 + 0.02, zf + 0.07], [H.x0 - 0.02, H.z0 - 0.07], [H.x1 + 0.02, H.z0 - 0.07]]) post(mPostRed, px, pz, 0.11, fl, eave + 0.15, 10);
      /* THE TWO DOORS: dark glass in bronze frames, a leaf either side of the meeting stiles, long bar handles */
      /* (v26.18: the WEST door's half nearer the middle is a leaf that slides, built in a group of its own where it stands
         shut (b_world1h.js buildHallLeaf: its glass, its meeting stile, its handle): shut, the door is the picture it was) */
      for (const sx of [-1, 1]) { const dx = cx + sx * 2.7, w = 2.3, h = 2.25, z = zf + 0.02, slides = sx < 0;
        wall(mGlass, dx - w / 2, z, slides ? dx : dx + w / 2, z, fl + 0.02, fl + h);
        box(mBronze, dx, fl + h + 0.035, z + 0.02, w + 0.14, 0.07, 0.07);
        /* (the sliding half's bottom rail goes with its leaf, b_world1h.js; in the opening lies the low track it runs on) */
        if (slides) { box(mBronze, dx - w / 4, fl + 0.05, z + 0.02, w / 2, 0.08, 0.06); box(mBronze, dx + w / 4, fl + 0.011, z + 0.02, w / 2, 0.018, 0.05); }
        else box(mBronze, dx, fl + 0.05, z + 0.02, w, 0.08, 0.06);
        for (const jx of [-w / 2 - 0.035, w / 2 + 0.035]) box(mBronze, dx + jx, fl + h / 2, z + 0.02, 0.07, h, 0.07);
        for (const jx of (slides ? [-0.03] : [-0.03, 0.03])) box(mBronze, dx + jx, fl + h / 2, z + 0.025, 0.05, h, 0.05);
        for (const jx of (slides ? [-0.13] : [-0.13, 0.13])) bar(mSteel, [dx + jx, fl + 0.85, z + 0.075], [dx + jx, fl + 1.35, z + 0.075], 0.014, 6); }
      /* THE LOWER ROOF: a skirt all round, from its edge out over the steps up to the foot of the upper roof. Each side
         is a flat trapezoid with true UVs (planar), the eave its picture's u, so the rows of tiles lie along it */
      const o = { x0: H.x0 - H.overS, x1: H.x1 + H.overS, z0: H.z0 - ov, z1: zf + ov }, g = { x0: o.x0 + run, x1: o.x1 - run, z0: o.z0 + run, z1: o.z1 - run };
      const sides = [
        [[o.x0, yo, o.z1], [o.x1, yo, o.z1], [g.x1, yi, g.z1], [g.x0, yi, g.z1]],      // south, the side the turf sees
        [[o.x1, yo, o.z1], [o.x1, yo, o.z0], [g.x1, yi, g.z0], [g.x1, yi, g.z1]],      // east
        [[o.x1, yo, o.z0], [o.x0, yo, o.z0], [g.x0, yi, g.z0], [g.x1, yi, g.z0]],      // north
        [[o.x0, yo, o.z0], [o.x0, yo, o.z1], [g.x0, yi, g.z1], [g.x0, yi, g.z0]]];     // west
      /* (v26.18: the underside is drawn only OUTSIDE the walls, under the eaves, where it was ever seen. The room inside has
         a ceiling of its own at floor + 3.65, and along the side walls the skirt's underside came down through it. Each
         side's sheet is cut by the walls' four lines in turn, each piece kept where it lies outside) */
      const clipTo = (pts, ax, k, keepLess) => { const out = [], n = pts.length; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], da = (a[ax] - k) * (keepLess ? -1 : 1), db = (b[ax] - k) * (keepLess ? -1 : 1);
        if (da >= 0) out.push(a); if ((da >= 0) !== (db >= 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } } return out; };
      const outsideWalls = (pts) => { const pieces = []; let rest = pts;
        for (const [ax, k, less] of [[0, H.x0, true], [0, H.x1, false], [2, zf, false], [2, H.z0, true]]) { const pc = clipTo(rest, ax, k, less); if (pc.length >= 3) pieces.push(pc); rest = clipTo(rest, ax, k, !less); if (rest.length < 3) break; }
        return pieces; };
      for (const q of sides) { planar(mRoofRed, q);
        /* its underside: grey sheet, a hand under the tiles and facing down (the corners turned the other way round) */
        for (const pc of outsideWalls([q[1], q[0], q[3], q[2]].map(v => [v[0], v[1] - 0.05, v[2]]))) planar(mSoffit, pc); }
      /* the purlins under the overhang (dark red), three on the south and on each side */
      for (const k of [0.12, 0.3, 0.46]) { const y = lp(yo, yi, k) - 0.09;
        bar(mPostRed, [lp(o.x0, g.x0, k), y, lp(o.z1, g.z1, k)], [lp(o.x1, g.x1, k), y, lp(o.z1, g.z1, k)], 0.035, 4);
        if (lp(o.x0, g.x0, k) > H.x0) continue;                                 // (v26.18: a side purlin inside the wall's line ran through the room)
        bar(mPostRed, [lp(o.x0, g.x0, k), y, lp(o.z0, g.z0, k)], [lp(o.x0, g.x0, k), y, lp(o.z1, g.z1, k)], 0.035, 4);
        bar(mPostRed, [lp(o.x1, g.x1, k), y, lp(o.z0, g.z0, k)], [lp(o.x1, g.x1, k), y, lp(o.z1, g.z1, k)], 0.035, 4); }
      /* its edge board, and THE FRETWORK hanging under it on all four sides (pointed scallops, dark red) */
      const fh = 0.26;
      for (const [xa, za, xb, zw] of [[o.x0, o.z1, o.x1, o.z1], [o.x1, o.z1, o.x1, o.z0], [o.x1, o.z0, o.x0, o.z0], [o.x0, o.z0, o.x0, o.z1]]) {
        wall(mBarge, xa, za, xb, zw, yo - 0.07, yo + 0.03);
        const dx = xb - xa, dz = zw - za, L = Math.hypot(dx, dz), ox = -dz / L * 0.012, oz = dx / L * 0.012;   // a finger outside the board
        quad(mFret, [xa + ox, yo - 0.05 - fh, za + oz], [xb + ox, yo - 0.05 - fh, zw + oz], [xb + ox, yo - 0.05, zw + oz], [xa + ox, yo - 0.05, za + oz]); }
      /* THE UPPER ROOF: a steep gable over the middle, its ridge running north to south, its end to the turf. It stands
         a short upstand above the skirt so its eaves clear the skirt's tiles */
      const g0 = yi + 0.25, ridge = g0 + H.gable, pitch = Math.atan2(H.gable, g.x1 - cx), eo = 0.3, ye = g0 - eo * Math.tan(pitch);
      const ex0 = g.x0 - eo, ex1 = g.x1 + eo, zr0 = g.z0 - 0.45, zr1 = g.z1 + 0.45;
      planar(mRoofRed, [[ex0, ye, zr0], [ex0, ye, zr1], [cx, ridge, zr1], [cx, ridge, zr0]]);          // the west slope
      planar(mRoofRed, [[ex1, ye, zr1], [ex1, ye, zr0], [cx, ridge, zr0], [cx, ridge, zr1]]);          // the east slope
      planar(mSoffit, [[ex0, ye - 0.04, zr1], [ex0, ye - 0.04, zr0], [cx, ridge - 0.04, zr0], [cx, ridge - 0.04, zr1]]);
      planar(mSoffit, [[ex1, ye - 0.04, zr0], [ex1, ye - 0.04, zr1], [cx, ridge - 0.04, zr1], [cx, ridge - 0.04, zr0]]);
      bar(mBarge, [cx, ridge + 0.02, zr0], [cx, ridge + 0.02, zr1], 0.06, 5);                           // the ridge cap
      /* the band between the two roofs and the gable's triangle, in dark red boards */
      for (const [xa, za, xb, zw] of [[g.x0, g.z1, g.x1, g.z1], [g.x1, g.z1, g.x1, g.z0], [g.x1, g.z0, g.x0, g.z0], [g.x0, g.z0, g.x0, g.z1]]) wall(mGable, xa, za, xb, zw, yi - 0.08, g0 + 0.02);
      tri(mGable, [g.x0, g0, g.z1], [g.x1, g0, g.z1], [cx, ridge - 0.08, g.z1]);
      tri(mGable, [g.x1, g0, g.z0], [g.x0, g0, g.z0], [cx, ridge - 0.08, g.z0]);
      /* the fretwork across the gable's foot and up both rakes (each strip's top edge on the roof's edge, its scallops
         hanging in the gable's plane), a red board along each rake's edge, and THE KALAE crossed at the peak */
      const zk = zr1 + 0.006;
      quad(mFret, [g.x0, g0 - fh, g.z1 + 0.03], [g.x1, g0 - fh, g.z1 + 0.03], [g.x1, g0, g.z1 + 0.03], [g.x0, g0, g.z1 + 0.03]);            // (dark red across the foot: photograph 15 has no pale lace there, only up the rakes)
      { const c = Math.cos(pitch), sn = Math.sin(pitch);
        const T0 = [ex0, ye, zk], T1 = [cx, ridge, zk], T2 = [ex1, ye, zk];
        quad(mFretGrey, [T0[0] + fh * sn, T0[1] - fh * c, zk], [T1[0] + fh * sn, T1[1] - fh * c, zk], T1, T0);         // the west rake (up to the peak)
        quad(mFretGrey, [T1[0] - fh * sn, T1[1] - fh * c, zk], [T2[0] - fh * sn, T2[1] - fh * c, zk], T2, T1);         // the east rake (down from it)
        bar(mBarge, [T0[0], T0[1] + 0.03, zk], [T1[0], T1[1] + 0.03, zk], 0.045, 4); bar(mBarge, [T2[0], T2[1] + 0.03, zk], [T1[0], T1[1] + 0.03, zk], 0.045, 4); }
      quad(mKalaeGrey, [cx - 0.475, ridge - 0.14, zk + 0.02], [cx + 0.475, ridge - 0.14, zk + 0.02], [cx + 0.475, ridge + 0.83, zk + 0.02], [cx - 0.475, ridge + 0.83, zk + 0.02]);
      /* THE SIGN: a white wavy plank between two rough posts in front of the steps (its words are a picture: z_tail's
         art; NOT the real place's name, v9.3) */
      /* (measured on photograph 15 against the doors: the plank 2.4 m by 0.43 m, its foot two metres up, on two posts
         that stand at the fountain's two sides; the fountain's plinth in two low tiers hard against the steps) */
      const zs = hall.stepsFront + 0.78;
      for (const sx of [-1, 1]) post(mSignPost, cx + sx * 1.1, zs, 0.085, 0, 2.02, 9, 0.075);
      quad(mSign, [cx - 1.2, 1.98, zs + 0.09], [cx + 1.2, 1.98, zs + 0.09], [cx + 1.2, 2.41, zs + 0.09], [cx - 1.2, 2.41, zs + 0.09]);
      /* THE PLINTHS, painted teal: the fountain's between the sign's posts, one at each corner for its naga */
      hall.fountain = { x: cx, z: zs, top: 0.4 };
      /* (v26.2: the upper tier 2.0 wide and the lower 2.2, out to the posts' feet as photograph 15 has it, so each small Ganesha
         sits on the top BESIDE the basin's end, between it and a post; at 1.8 the basin left no room and both stood half
         inside its wall) */
      box(mTeal, hall.fountain.x, 0.1, hall.fountain.z, 2.2, 0.2, 1.4); box(mTeal, hall.fountain.x, 0.3, hall.fountain.z - 0.06, 2.0, 0.2, 1.12);
      hall.west = { x: H.x0 - 1.7, z: zf + 1.35, top: 0.5 };  box(mTeal, hall.west.x, 0.25, hall.west.z, 2.4, 0.5, 0.95);
      hall.east = { x: H.x1 + 0.3, z: zf + 1.0, top: 0.55 }; box(mTeal, hall.east.x, 0.275, hall.east.z, 1.8, 0.55, 0.95);
      /* (each lamp's back plate on its post's front, the post 0.11 round about zf + 0.07: the lamp 0.106 from its back to its
         middle, so its middle stands at zf + 0.29; at zf + 0.2 its back half was inside the post, v26.2) */
      hall.lampAt = [[H.x0 - 0.02, fl + 1.95, zf + 0.29], [H.x1 + 0.02, fl + 1.95, zf + 0.29]];
      /* A LAMP ON A POLE, front left (photograph 16): a round solar street lamp on a grey pole */
      post(mConcrete, -7.4, zf + 2.4, 0.045, 0, 4.2, 8);
      geo(mSteel, new THREE.CylinderGeometry(0.34, 0.3, 0.07, 14), _gm.makeTranslation(-7.4, 4.24, zf + 2.4));
      geo(mDark, new THREE.CylinderGeometry(0.3, 0.3, 0.012, 14), _gm.makeTranslation(-7.4, 4.285, zf + 2.4));
    }
    /* what stands at the hall, each a model made from his photographs (masters/v26.0/hall): placed after the batch is
       flushed, each on the spot buildHall measured out */
    function dressHall() {
      const F = hall.fountain, W = hall.west, E = hall.east;
      stand('w3nagafount', F.x, F.top, F.z, 0);                                   // the seven heads, facing the turf
      /* the small golden Ganesha at each end of the basin, turned to it (photographs 13 and 15): each on the top between the
         basin and a post, 4.6 cm clear of the basin's wall and of the top's edges (fitted to both models' own points,
         tools/probes/fitbeside.mjs, v26.2; at F.x +/- 0.72 each stood half inside the basin's wall) */
      stand('w3ganesha', F.x + 0.85, F.top, F.z + 0.25, -1.6);
      stand('w3ganesha', F.x - 0.85, F.top, F.z + 0.25, 1.6, { done: (m) => { m.scale.x *= -1; } });
      stand('w3nagagreen', W.x, W.top, W.z, 0);                                   // west: the green naga, its heads to the west
      stand('w3nagawhite', E.x, E.top, E.z, 0, { s: 1.22 });                      // east: the white-bellied naga, upright (1.85 m on its plinth, photograph 15)
      /* (photograph 15: one yellow bush west of the fountain before the steps, one beyond the white naga; the dracaena
         in its brown jar at the east post's foot, as tall as the sign; a bowl of floating plants before the plinth) */
      stand('w3croton', F.x - 2.55, 0, F.z + 0.35, 0.6);
      stand('w3croton', E.x + 2.3, 0, E.z + 0.6, 2.2, { s: 0.92 });
      stand('w3dracaena', F.x + 1.55, 0, F.z + 0.45, 0.3, { s: 1.28 });
      stand('w3waterjar', F.x + 0.1, 0, F.z + 1.0, 0, { s: 0.8 });
      for (const [x, y, z] of hall.lampAt) hall.lamps.push(stand('w3walllamp', x, y, z, 0));
    }

    /* ================================================================ WHAT STANDS ROUND THE TURF
       The open shed (west), the white lattice fence, the red wooden house (east), the red plank wall and the pale grey
       building behind the chief canopy (south-east). Photographs 10, 12, 11, 5 and 6. */
    function buildSurround() {
      /* the open shed (photograph 10, read again beside 13 to 16): posts and a pink corrugated roof of TWO pitches, its
         ridge running north to south and its open gable end to the turf; tables of bai sri stand under it */
      const S0 = SHED, lo = S0.eave, hi = S0.eave + 1.25, sxc = (S0.x0 + S0.x1) / 2;
      const mPost = M({ color: 0x8a8376, roughness: 0.9 });
      for (const x of [S0.x0 + 0.2, S0.x1 - 0.2]) for (const z of [S0.z0 + 0.2, (S0.z0 + S0.z1) / 2, S0.z1 - 0.2]) box(mPost, x, lo / 2, z, 0.1, lo, 0.1);
      for (const z of [S0.z0 + 0.2, S0.z1 - 0.2]) box(mPost, sxc, hi / 2, z, 0.1, hi, 0.1);
      /* (a tin roof's eave is its picture's u, so the corrugations run down the slope) */
      planar(mTin, [[S0.x0 - 0.5, lo - 0.18, S0.z0 - 0.5], [S0.x0 - 0.5, lo - 0.18, S0.z1 + 0.6], [sxc, hi + 0.06, S0.z1 + 0.6], [sxc, hi + 0.06, S0.z0 - 0.5]]);
      planar(mTin, [[S0.x1 + 0.5, lo - 0.18, S0.z1 + 0.6], [S0.x1 + 0.5, lo - 0.18, S0.z0 - 0.5], [sxc, hi + 0.06, S0.z0 - 0.5], [sxc, hi + 0.06, S0.z1 + 0.6]]);
      const mRafter = M({ color: 0x5a4636, roughness: 0.9 });
      for (const z of [S0.z0 + 0.2, (S0.z0 + S0.z1) / 2, S0.z1 - 0.2]) { bar(mRafter, [S0.x0 + 0.2, lo, z], [sxc, hi, z], 0.04, 4); bar(mRafter, [S0.x1 - 0.2, lo, z], [sxc, hi, z], 0.04, 4); bar(mRafter, [S0.x0 + 0.2, lo, z], [S0.x1 - 0.2, lo, z], 0.035, 4); }
      bar(mRafter, [sxc, hi, S0.z0 + 0.2], [sxc, hi, S0.z1 - 0.2], 0.04, 4);
      /* a second, lower shed roof seen behind the west tents (photograph 10's left edge) */
      /* (v26.18: carried 0.35 m past each end of the house under it, a roof's overhang, its picture where it was: u0. The
         house is made whole in b_world3.js buildEdges, 5) */
      quad(mTin, [-12.2, 2.5, 9.35], [-12.2, 2.5, -6.35], [-17.5, 3.4, -6.35], [-17.5, 3.4, 9.35], -0.35);
      wall(mBrick, -12.4, 9, -12.4, -6, 0, 2.45); wall(mWhite, -12.38, 8.9, -12.38, -5.9, 0.9, 2.3);
      /* the white lattice fence: posts, two rails and the lattice between them (a drawn sheet with holes) */
      const mLattice = B({ map: tex(makeLattice(THREE, cnv)), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xf2f1ec });
      const fence = (xa, za, xb, zb) => {
        const len = Math.hypot(xb - xa, zb - za), g = new THREE.PlaneGeometry(len, FENCE.h - 0.12);
        const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, uv.getX(k) * len / 0.9);
        const m = new THREE.Mesh(g, mLattice); m.position.set((xa + xb) / 2, FENCE.h / 2 + 0.02, (za + zb) / 2); m.rotation.y = Math.atan2(xb - xa, zb - za) + Math.PI / 2;
        world.add(m); owned.push(m);
        for (let s = 0; s <= len + 0.01; s += 1.5) post(mWhite, lp(xa, xb, s / len), lp(za, zb, s / len), 0.04, 0, FENCE.h + 0.06, 6);
        bar(mWhite, [xa, FENCE.h, za], [xb, FENCE.h, zb], 0.025, 4); bar(mWhite, [xa, 0.1, za], [xb, 0.1, zb], 0.025, 4);
      };
      fence(FENCE.x, FENCE.z0, FENCE.x, FENCE.z1); fence(FENCE.x, FENCE.z0, FENCE.x - 3.5, FENCE.z0);
      /* the red wooden house east of the turf: plank walls painted red on a brick foot, a porch rail, a tin roof */
      const Hh = HOUSE;
      wall(mBrick, Hh.x, Hh.z0, Hh.x, Hh.z1, 0, 0.7); wall(mRedPlank, Hh.x, Hh.z0, Hh.x, Hh.z1, 0.7, Hh.h - 1.4);      // (north to south: it faces west, the turf)
      wall(mRedPlank, Hh.x + 9, Hh.z0, Hh.x, Hh.z0, 0, Hh.h - 1.4); wall(mRedPlank, Hh.x, Hh.z1, Hh.x + 9, Hh.z1, 0, Hh.h - 1.4);
      quad(mTin, [Hh.x - 0.8, Hh.h - 1.55, Hh.z0 - 0.6], [Hh.x - 0.8, Hh.h - 1.55, Hh.z1 + 0.6], [Hh.x + 4.5, Hh.h, Hh.z1 + 0.6], [Hh.x + 4.5, Hh.h, Hh.z0 - 0.6]);
      for (const z of [-4.5, -1.5, 1.5, 4.2]) { wall(mDark, Hh.x - 0.012, z - 0.5, Hh.x - 0.012, z + 0.5, 1.5, 2.6);
        box(mWhite, Hh.x - 0.03, 1.46, z, 0.06, 0.06, 1.12); box(mWhite, Hh.x - 0.03, 2.64, z, 0.06, 0.06, 1.12);
        for (const dz of [-0.56, 0.56]) box(mWhite, Hh.x - 0.03, 2.05, z + dz, 0.06, 1.2, 0.06); }
      for (let z = Hh.z0 + 0.5; z < Hh.z1; z += 1.6) post(mRedPlank, Hh.x - 0.9, z, 0.05, 0, 1.0, 6);
      bar(mRedPlank, [Hh.x - 0.9, 0.98, Hh.z0 + 0.5], [Hh.x - 0.9, 0.98, Hh.z1 - 0.3], 0.04, 4);
      /* behind the chief canopy: a red plank wall with a white-framed window (photographs 5, 6), and beside it a pale
         grey building with louvred windows */
      const P0 = PLANK;
      wall(mRedPlank, P0.x1, P0.z, P0.x0, P0.z, 0, 3.6); wall(mRedPlank, P0.x0, P0.z, P0.x0, P0.z + 4, 0, 3.6);
      wall(mDark, 11.4, P0.z - 0.012, 10.2, P0.z - 0.012, 1.25, 2.45);
      box(mWhite, 10.8, 1.2, P0.z - 0.03, 1.36, 0.08, 0.06); box(mWhite, 10.8, 2.5, P0.z - 0.03, 1.36, 0.08, 0.06); box(mWhite, 10.8, 1.85, P0.z - 0.03, 0.06, 1.3, 0.06);
      for (const dx of [-0.66, 0.66]) box(mWhite, 10.8 + dx, 1.85, P0.z - 0.03, 0.08, 1.38, 0.06);
      quad(mTin, [P0.x0 - 0.4, 3.55, P0.z - 0.7], [P0.x1 + 2, 3.55, P0.z - 0.7], [P0.x1 + 2, 4.5, P0.z + 4], [P0.x0 - 0.4, 4.5, P0.z + 4]);
      /* (v26.1: its walls rendered and weathered, and its louvres lit as the wall is: drawn unlit, they glowed white in its
         shade. Its frames, sills, roof and eave are b_world3.js's buildEdges) */
      const mGrey = surf('render', { tile: 3, roughness: 0.95 }), mLouvre = M({ map: tex(makeLouvre(THREE, cnv)), color: 0xe4e7e8, roughness: 0.6 });
      wall(mGrey, GREY.x1, GREY.z, GREY.x0 - 6, GREY.z, 0, GREY.h); wall(mGrey, GREY.x0 - 6, GREY.z, GREY.x0 - 6, GREY.z + 6, 0, GREY.h);
      for (const x of [6.6, 4.2, 1.8, -0.6, -3.0]) { const g = new THREE.PlaneGeometry(1.1, 1.3); const m = new THREE.Mesh(g, mLouvre);
        m.position.set(x, 1.95, GREY.z - 0.012); m.rotation.y = Math.PI; world.add(m); owned.push(m); }
      box(mGrey, 1.0, GREY.h + 0.08, GREY.z + 0.2, 15.1, 0.16, 1.2);           // (v26.1: under its new roof, not out past its ends)
    }

    /* ================================================================ A TENT (photographs 10, 11, 1)
       A green steel frame, a peaked green roof, and a valance of cloth round the eave with swags draped over it. */
    const mFrameGreen = M({ color: 0x1f7a3a, roughness: 0.5, metalness: 0.3 });
    const satinMats = new Map();
    const satin = (hex) => { let m = satinMats.get(hex); if (!m) satinMats.set(hex, m = surf('satin', { tile: [0.7, 0.7], mirror: 'u', tint: hex, roughness: 0.42, side: THREE.DoubleSide })); return m; };
    /* (the same cloth with its folds drawn two and a half times as wide: a band of it seen from a few metres, in a narrow
       lens, with the folds at their first size and a gold tint in the shade, was a plank of wood: photographed in the
       films at Grandmaster Pho's bench) */
    const satinWideMats = new Map();
    const satinWide = (hex) => { let m = satinWideMats.get(hex); if (!m) satinWideMats.set(hex, m = surf('satin', { tile: [1.8, 0.9], mirror: 'u', tint: hex, roughness: 0.42, side: THREE.DoubleSide })); return m; };
    /* a swag: cloth hung between two points of an eave and sagging between them, its folds running down it */
    function swag(mat, a, b, depth, drop, out, segs = 10) {
      const dx = b[0] - a[0], dz = b[2] - a[2], len = Math.hypot(dx, dz), nx = -dz / len, nz = dx / len;       // it bellies `out` metres to the left of its way (the side a wall drawn the same way faces)
      let u = 0;
      for (let i = 0; i < segs; i++) {
        const k0 = i / segs, k1 = (i + 1) / segs, s0 = Math.sin(k0 * Math.PI), s1 = Math.sin(k1 * Math.PI);
        const p0 = [a[0] + dx * k0 + nx * out * s0 * 0.5, a[1] - s0 * 0.04, a[2] + dz * k0 + nz * out * s0 * 0.5];
        const p1 = [a[0] + dx * k1 + nx * out * s1 * 0.5, a[1] - s1 * 0.04, a[2] + dz * k1 + nz * out * s1 * 0.5];
        const q0 = [p0[0] + nx * out * s0 * 0.5, p0[1] - depth * 0.45 - drop * s0, p0[2] + nz * out * s0 * 0.5];
        const q1 = [p1[0] + nx * out * s1 * 0.5, p1[1] - depth * 0.45 - drop * s1, p1[2] + nz * out * s1 * 0.5];
        quad(mat, q0, q1, p1, p0, u, 0); u += len / segs;
      }
    }
    const tentCorners = (cx, cz, w, ry = 0) => { const hw = w / 2, c = Math.cos(ry), s = Math.sin(ry);
      return [[-hw, hw], [hw, hw], [hw, -hw], [-hw, -hw]].map(([lx, lz]) => [cx + lx * c + lz * s, cz - lx * s + lz * c]); };
    function tent(cx, cz, o = {}) {
      const w = o.w || TENT.w, e = o.eave || TENT.eave, pk = o.peak || TENT.peak, hw = w / 2;
      const roof = o.roof || satinRoof(0x18a044), frame = o.frame || mFrameGreen;
      /* its four poles: SW, SE, NE, NW when it stands square to the ground; turned by o.ry about its middle, the same
         four in its own frame (a tent turned to face north has its first pole at its front right) */
      const C = tentCorners(cx, cz, w, o.ry || 0), L = hw * Math.SQRT2, out = ([x, z]) => [x + (x - cx) / L * 0.085, z + (z - cz) / L * 0.085];
      for (const [x, z] of C) post(frame, x, z, 0.022, 0, e, 6);
      for (let k = 0; k < 4; k++) { const [xa, za] = C[k], [xb, zb] = C[(k + 1) % 4], oa = out(C[k]), ob = out(C[(k + 1) % 4]);
        bar(frame, [xa, e, za], [xb, e, zb], 0.018, 4);
        quad(roof, [oa[0], e + 0.02, oa[1]], [ob[0], e + 0.02, ob[1]], [cx, pk, cz], [cx, pk, cz]);
        /* the valance: a band of cloth hanging from the eave, and swags over it */
        const vm = (o.wide ? satinWide : satin)(o.valance != null ? o.valance : 0xf4f4f0);
        wall(vm, xa, za, xb, zb, e - (o.band || 0.28), e + 0.01);
        const n = o.swags || 3, cols = o.swagCols || [0x18a044, 0xf4f4f0], sd = o.swagDepth || 0.42, dr = o.swagDrop || 0.2;
        for (let s = 0; s < n; s++) { const k0 = s / n, k1 = (s + 1) / n;
          swag(satin(cols[(s + k * (o.swagStep || 0)) % cols.length]), [lp(xa, xb, k0), e + 0.005, lp(za, zb, k0)], [lp(xa, xb, k1), e + 0.005, lp(za, zb, k1)], sd, dr, 0.07); }
      }
      return C;
    }
    const satinRoofs = new Map();
    /* THE DAY COMES THROUGH THE CLOTH (2 Jan 2027, Chad's R445 and R451, his ten photographs of the ground: each green tent stands bright green seen from beneath, the sun on its other side). Only the side that looks down, in the cloth's own colour, as strong as the hour's sun (paintShade sets it); its top, its shape and its place are as they were */
    const CLOTHDAY = { value: 0 }, CLOTHSUN = { DAY1: 0.62, DAWN: 0.34, AFTERNOON: 0.46 };
    function clothDay(m) { const was = m.onBeforeCompile; m.onBeforeCompile = function (sh, r) { if (was) was.call(this, sh, r); sh.uniforms.uClothDay = CLOTHDAY; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uClothDay;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * ( uClothDay * smoothstep( 0.05, 0.55, - inverseTransformDirection( normal, viewMatrix ).y ) );'); }; m.customProgramCacheKey = () => 'clothday'; return m; }
    /* (`glow`: a dark sheet seen from below still passes a little of the day: without it the chief canopy's top was a
       black hole over him) */
    const satinRoof = (hex, glow = 0) => { const k = hex + ':' + glow; let m = satinRoofs.get(k); if (!m) satinRoofs.set(k, m = clothDay(M({ color: hex, roughness: 0.62, side: THREE.DoubleSide, emissive: glow }))); return m; };

    /* ================================================================ THE HALL'S INSIDE (v26.18)
       Chad, 16 Nov 2026: the next morning's meeting with Grandmaster Pho is "inside the main hall that has the naga
       statues outside", its inside "exactly the same as the photos" (his eleven; the room's sheet with every size and
       place is on the working machine, masters/v26.0/ref/hall/notes/inventory.md, and the tracker describes it:
       docs/V26.18-E4C3-HALL.md). The room stands in place behind the real front, at its true size: 9.6 m wide, 16.8 m
       long, its ceiling 3.65 m; the altars at the north end, the two glass doors at the south.
       The sheet's coordinates are kept (hallAt): u metres east of the middle, v metres south of the north wall's inside
       face, h metres over the hall's floor.
       ITS LIGHT IS THE CHAPTER'S ONE SET OF LIGHTS (a preset of its own while he is inside: a_head.js HALL*), and what
       a lamp or a window gives besides is paint: each bulb a bright bead with a glow, its star on the tile; the glass
       bright by morning and dark by dusk (hallGlass).
       Nothing of it is drawn on day one (hallIn hidden; the west door's leaf shut): hallShow(). */
    const hallIn = new THREE.Group(); hallIn.visible = false; world.add(hallIn);
    const hin = { leaf: new THREE.Group(), leafSlide: 1.09, gates: [], bulbs: [], glows: [], solidsAt: [], many: {}, matRows: 5 };
    world.add(hin.leaf);
    const hRep = (t, tu, tv) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / tu, 1 / tv); return t; };
    /* (v26.18, THE ROOM'S TONES ARE MEASURED: the same surfaces sampled in his photographs 4 and 11 and in the game's
       pictures taken from their places, and each paint solved through the renderer's own tone mapping (ACES at the
       chapter's exposure) for the tone the photographs show. The plaster drew (125,72,45) where theirs is (138,97,74);
       the brick (95,41,24) for (90,55,36); the ceiling (190,187,180) for (140,138,136); the tile (209,208,206) for
       (190,193,188); the dais's skirt (131,118,43) for (158,147,67)) */
    /* (bare brick: long thin bricks, about 0.23 by 0.05, in running bond; inside, under the lamps, the joints read
       darker than the brick, where outside in the sun they read pale) */
    const mInBrick = (() => { const [c, x] = cnv(512), r = rng(3186), W = 512, BW = 128, N = 18, BH = W / N;
      x.fillStyle = '#66483c'; x.fillRect(0, 0, W, W);
      for (let j = 0; j < N; j++) for (let i = -1; i < 5; i++) { const ox = (j % 2 ? BW / 2 : 0) + i * BW, k = 0.84 + r() * 0.3, g = 0.94 + r() * 0.12;
        x.fillStyle = 'rgb(' + Math.round(140 * k) + ',' + Math.round(95 * k * g) + ',' + Math.round(66 * k * g) + ')'; x.fillRect(ox + 1.5, j * BH + 2, BW - 3, BH - 4);
        x.fillStyle = 'rgba(255,220,190,' + (0.03 + r() * 0.05).toFixed(3) + ')'; x.fillRect(ox + 2, j * BH + 2.5, BW - 4, 3); }
      for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.5 ? 'rgba(20,10,8,0.10)' : 'rgba(255,225,200,0.06)'; x.fillRect(r() * W, r() * W, 1 + r() * 3, 1 + r() * 2); }
      return M({ map: hRep(tex(done(THREE, c, true)), 0.92, 0.99), roughness: 0.94 }); })();
    /* (smooth plaster painted terracotta, brush-mottled, matt) */
    const mTerra = (() => { const [c, x] = cnv(512), r = rng(5521), W = 512;
      x.fillStyle = '#b48568'; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 520; i++) { const px = r() * W, py = r() * W, rad = 26 + r() * 70, g = x.createRadialGradient(px, py, 0, px, py, rad), d = r() < 0.5;
        g.addColorStop(0, d ? 'rgba(124,86,66,0.16)' : 'rgba(198,152,122,0.14)'); g.addColorStop(1, d ? 'rgba(124,86,66,0)' : 'rgba(198,152,122,0)');
        x.fillStyle = g; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { x.setTransform(1, 0, 0, 1, ox, oy); x.fillRect(px - rad, py - rad, rad * 2, rad * 2); } x.setTransform(1, 0, 0, 1, 0, 0); }
      return M({ map: hRep(tex(done(THREE, c, true)), 2.6, 2.6), roughness: 0.96 }); })();
    /* (the floor: glossy warm-white tiles 0.40 m square, a faint streak in each, joints two or three millimetres wide) */
    const mTile = (() => { const [c, x] = cnv(1024), r = rng(7740), W = 1024, T = 256;
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const k = 0.975 + r() * 0.05;
        x.fillStyle = 'rgb(' + Math.round(186 * k) + ',' + Math.round(190 * k) + ',' + Math.round(182 * k) + ')'; x.fillRect(i * T, j * T, T, T);
        x.save(); x.beginPath(); x.rect(i * T, j * T, T, T); x.clip();
        for (let s = 0; s < 5; s++) { const y0 = j * T + r() * T, a = (r() - 0.5) * 0.5, w = 6 + r() * 26, g = x.createLinearGradient(0, y0 - w, 0, y0 + w);
          g.addColorStop(0, 'rgba(150,154,160,0)'); g.addColorStop(0.5, 'rgba(150,154,160,' + (0.05 + r() * 0.07).toFixed(3) + ')'); g.addColorStop(1, 'rgba(150,154,160,0)');
          x.setTransform(1, a, 0, 1, 0, -a * (i * T + T / 2)); x.fillStyle = g; x.fillRect(i * T, y0 - w, T, w * 2); x.setTransform(1, 0, 0, 1, 0, 0); }
        x.restore(); }
      x.strokeStyle = '#8f8a80'; x.lineWidth = 1.8; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * T, 0); x.lineTo(i * T, W); x.stroke(); x.beginPath(); x.moveTo(0, i * T); x.lineTo(W, i * T); x.stroke(); }
      const t = hRep(tex(done(THREE, c, true)), 1.6, 1.6); t.anisotropy = 8;
      return M({ map: t, roughness: 0.28, metalness: 0 }); })();
    /* (the ceiling is unlit paint: a face that looks down takes only the ground's share of the chapter's light and drew
       as dark as wet earth, where his photographs have it pale grey and bright round each lamp: the pools are painted) */
    const mCeil = B({ color: 0x6c6b69 });
    const mCeilDark = B({ color: 0x3e3c3b });
    /* (the recess's step faces: a shade under the ceiling's grey. Its top was drawn in the dark grey and read, beside
       his photograph 6, as a dark hole over the canopy: in the photograph the recess's top is the ceiling's own grey
       and only its faces read darker) */
    const mCeilLip = B({ color: 0x504f4d });
    /* (and its west slope a shade lighter, as the lamp beside it lights it in his photographs 4 and 6, and its top a
       shade under the flat ceiling: all three the one grey, the recess did not read at all, laid beside photograph 6) */
    const mCeilSlope = B({ color: 0x7d7c79 }), mCeilTop = B({ color: 0x61605e });
    /* (v26.18, the room laid beside his photographs 4 and 6 again, measured: the slope drew (142, 140, 138) where his
       photograph 4 has it (101, 88, 88) and photograph 6 (126, 121, 121) to (133, 133, 131): a warm grey between the two,
       a shade darker than it was. The top and the faces matched and stay) */
    mCeilSlope.color.setHex(0x6a6464);
    /* (and the flat ceiling is boards 0.6 m square, their joints faint lines across the grey: his photographs 5 and 10.
       The quad's coordinates are the room's own metres, so the joints run straight across both pieces) */
    const mCeilGrid = (() => { const [c, x] = cnv(256), W = 256;
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, W);
      x.fillStyle = 'rgba(70,66,64,0.16)'; x.fillRect(0, 0, W, 3); x.fillRect(0, 0, 3, W);
      const t = hRep(tex(done(THREE, c, true)), 0.6, 0.6); t.anisotropy = 8;
      return B({ color: 0x6c6b69, map: t }); })();
    const mInPost = M({ color: 0x3d2830, roughness: 0.34 });
    /* (v26.18, his photographs 8, 9 and 11 laid beside the game's from the same places and measured: the posts are a
       plum maroon, (63, 43, 50) from the back of the hall beside the wall's (132, 87, 64), and the game drew them (31, 15,
       18) beside a wall it draws (145, 99, 70): half as bright and redder. Tried in the game at two paints: this one
       draws (73, 50, 55) from the back, as his photograph; from the front, on the post's side the room's light misses,
       (47, 30, 36)) */
    mInPost.color.setHex(0x664f58);
    const mInWhite = M({ color: 0xf1efe9, roughness: 0.6 });
    const mInDark = M({ color: 0x241f1d, roughness: 0.6 });
    const mAltarTop = M({ color: 0xd9d9d6, roughness: 0.32 });
    const mSkirtYellow = satin(0xdbbd3e);
    /* (the dais's skirt: his photograph 4 has it in wide soft box pleats, a fold every 0.15 to 0.25 m, bright along each
       crest and dark in the tucks. The game's white satin tiled small and tinted olive drew as fine wavy lines, the
       grain of a plank. Its own picture now: gathered olive-gold satin, four pleats to 0.765 m, made from the cloth
       alone in his photograph and laid once to the skirt's height, its gathers at the top: masters/v26.18/skirt) */
    const mSkirtOlive = surf('hpleat', { tile: [0.765, HIN.dais.h], mirror: 'u', roughness: 0.4, side: THREE.DoubleSide });
    const skirtWall = (mat, x0, z0, x1, z1, y0, y1, u0 = 0) => quad(mat, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u0, 0);
    /* (the second altar's skirt: his photographs 5 and 6 have it gathered in close soft folds, a fold every 0.1 to 0.12 m,
       where the plain satin drew it flat. The dais skirt's own picture, its folds closer, lifted to lemon) */
    const mSkirtLemon = surf('hpleat', { tile: [0.45, 0.65], mirror: 'u', gain: [1.27, 1.06, 0.7], roughness: 0.4, side: THREE.DoubleSide });
    /* (the braid along each skirt's top: a gold zigzag on the lemon one; green and gold with sequins on the olive one) */
    /* (the dais's braid is a narrow one in his photograph 4: about 3 cm, a dull olive green sewn with a fine gold wave
       and small sequins; the bold green band with a broad zigzag, 4.5 cm, read as a painted border) */
    const braid = (sequins) => { const [c, x] = cnv(128), W = 128;
      x.fillStyle = sequins ? '#56603a' : '#8a6a1c'; x.fillRect(0, 0, W, W);
      x.strokeStyle = sequins ? '#b89a44' : '#f0d060'; x.lineWidth = sequins ? 7 : 12; x.lineJoin = sequins ? 'round' : 'miter'; x.beginPath();
      for (let i = -1; i <= 4; i++) { x.lineTo(i * 32, sequins ? 96 : 104); x.lineTo(i * 32 + 16, sequins ? 40 : 24); } x.stroke();
      if (sequins) { const cols = ['#c8587c', '#5a86c0', '#6aa860', '#d8c060']; for (let i = 0; i < 8; i++) { x.fillStyle = cols[i % 4]; x.beginPath(); x.arc(i * 16 + 8, i % 2 ? 30 : 104, 4, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.arc(i * 16 + 7, (i % 2 ? 30 : 104) - 1.5, 1.4, 0, 7); x.fill(); } }
      const t = tex(done(THREE, c, true)); return M({ map: t, roughness: 0.45, metalness: sequins ? 0.1 : 0.3 }); };
    const mBraidGold = (() => { const m = braid(false); hRep(m.map, 0.12, 0.03); return m; })();
    const mBraidDais = (() => { const m = braid(true); hRep(m.map, 0.12, 0.03); return m; })();
    /* (GLASS: the windows' panes and the strips of glass blocks. Unlit, and one colour each for the hour: hallGlass) */
    const mPane = B({ color: 0xe8eef2 });
    const mBlocks = (() => { const [c, x] = cnv(128), W = 128;
      const g = x.createRadialGradient(64, 64, 6, 64, 64, 80); g.addColorStop(0, '#f4f8f4'); g.addColorStop(0.55, '#dbe6de'); g.addColorStop(1, '#b6c6bc');
      x.fillStyle = g; x.fillRect(0, 0, W, W);
      x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 3; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(14, 20 + i * 22); x.bezierCurveTo(44, 8 + i * 22, 84, 32 + i * 22, 114, 20 + i * 22); x.stroke(); }
      x.strokeStyle = '#f6f6f2'; x.lineWidth = 9; x.strokeRect(0, 0, W, W);
      return B({ map: hRep(tex(done(THREE, c, true)), 0.19, 0.19), color: 0xffffff }); })();
    const mGlassIn = B({ color: 0xd4e4ee, transparent: true, opacity: 0.09, depthWrite: false });
    /* (a bulb, and its light as paint: a glow that faces the eye, a soft star on the tile under it) */
    const mBulb = B({ color: 0xffffff, fog: false });
    const glowTex = (() => { const [c, x] = cnv(128); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(250,252,255,0.62)'); g.addColorStop(0.4, 'rgba(236,244,255,0.16)'); g.addColorStop(1, 'rgba(230,240,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const mGlow = new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.6, fog: false }); mats.push(mGlow);
    const mStar = B({ map: glowTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.2, fog: false });
    const mPool = B({ map: glowTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.3, fog: false });
    const bandTex = (() => { const [c, x] = cnv(64); const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.clearRect(0, 0, 64, 64); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    /* (the printed backdrop behind the second altar. Until its picture is made, from real references and after the
       research's second reader, this stands: the banner's own violet-grey mist in its navy border, and no figure) */
    const mBackdrop = (() => { const [c, x] = cnv(512), W = 512, r = rng(9112);
      const g = x.createLinearGradient(0, 0, 0, W); g.addColorStop(0, '#5a5c70'); g.addColorStop(0.5, '#79798e'); g.addColorStop(1, '#4d5060'); x.fillStyle = g; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 60; i++) { const px = r() * W, py = r() * W, rad = 40 + r() * 110, q = x.createRadialGradient(px, py, 0, px, py, rad);
        q.addColorStop(0, 'rgba(170,170,190,0.10)'); q.addColorStop(1, 'rgba(170,170,190,0)'); x.fillStyle = q; x.fillRect(px - rad, py - rad, rad * 2, rad * 2); }
      x.strokeStyle = '#27334d'; x.lineWidth = 14; x.strokeRect(7, 7, W - 14, W - 14);
      return M({ map: tex(done(THREE, c, false)), roughness: 0.55 }); })();
    const HDOOR = { cx: -2.7, w: 2.3, h: 2.25, head: 1.95 };                    // the west door (buildHall's own numbers); its head inside
    /* A PICTURE OF ITS OWN ON A CARD (the banner's print, a framed photograph): the engine's loader, the picture laid once
       and upright (a bitmap comes in top row first: turned over by its repeat, as every surface of this chapter is). It is
       drawn as it is, unlit and outside the tone map (`mPic`), so the screen shows the picture's own colours; the hour's
       look dims or warms it a little (hallGlass) */
    function picLoad(key, mime) {
      if (!have(key)) { waiting.add(key); return Promise.resolve(null); }
      return loadImageTexture(key, mime).then(t => { if (!t || !alive) return null; madeTex.push(t);
        t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); t.needsUpdate = true; return t; }).catch(() => null);
    }
    const mPic = () => B({ color: 0xffffff, fog: false, toneMapped: false });
    const hallPics = [];                                                       // (every such card's material and its own level: hallGlass sets each to the hour)
    const mMural = mPic(); hallPics.push([mMural, 1]);
    const hallAtV = (u, v, h = 0) => new THREE.Vector3(u, HIN.floor + h, HIN.zN + v);

    /* THE FLOOR UNDER A POINT (the engine's twenty-first seam): the three steps across the hall's front, the landing
       before its doors and the room's own floor are 0.48 m up; everywhere else the ground is the ground */
    function hallGround(x, z) {
      const zf = HALL.z1, fl = HALL.floor;
      if (z < zf - 0.1) return Math.abs(x) < 5 && z > HALL.z0 ? fl : 0;
      if (Math.abs(x) > 5.6) return 0;
      return z <= zf + 0.9 ? fl : z <= zf + 1.2 ? fl * 2 / 3 : z <= zf + 1.5 ? fl / 3 : 0;
    }

    function buildHallIn() {
      const H = HIN, zN = H.zN, zS = H.zS, x0 = H.x0, x1 = H.x1, fy = H.floor, cy = fy + H.ceil, BAY = 4.2;
      const Z = (v) => zN + v, Y = (h) => fy + h;
      /* THE FLOOR, and THE CEILING with its stepped recess over the dais (two steps of a quarter metre, against the
         north and east walls) */
      floor(mTile, x0, zN, x1, zS, fy + 0.003);
      const down = (mat, ax, az, bx, bz, y) => quad(mat, [ax, y, az], [bx, y, az], [bx, y, bz], [ax, y, bz], ax, az);   // a piece that faces down (az north of bz)
      const RC = { u0: 1.3, v1: 4.2, in: 0.3, step: 0.25 };
      down(mCeilGrid, x0, zN, RC.u0, zS, cy); down(mCeilGrid, RC.u0, Z(RC.v1), x1, zS, cy);
      wall(mCeilLip, RC.u0, Z(RC.v1), RC.u0, zN, cy, cy + RC.step); wall(mCeilLip, x1, Z(RC.v1), RC.u0, Z(RC.v1), cy, cy + RC.step);                       // the first step's faces (west, south)
      down(mCeil, RC.u0, zN, RC.u0 + RC.in, Z(RC.v1), cy + RC.step); down(mCeil, RC.u0 + RC.in, Z(RC.v1 - RC.in), x1, Z(RC.v1), cy + RC.step);        // its ledge
      wall(mCeilLip, RC.u0 + RC.in, Z(RC.v1 - RC.in), RC.u0 + RC.in, zN, cy + RC.step, cy + 2 * RC.step); wall(mCeilLip, x1, Z(RC.v1 - RC.in), RC.u0 + RC.in, Z(RC.v1 - RC.in), cy + RC.step, cy + 2 * RC.step);
      down(mCeilTop, RC.u0 + RC.in, zN, x1, Z(RC.v1 - RC.in), cy + 2 * RC.step);
      /* (laid beside his photographs 4, 5 and 6: the recess's west side is one broad slope, rising from the flat
         ceiling's edge to the recess's top, not steps: the grey plane over the top left of his photograph 4 and the
         one coming down over the right of photograph 5. It is laid over the steps, which stay behind it unseen. The
         wall inside the recess over the dais is grey in them, not terracotta: the north wall's terracotta stops at the
         flat ceiling's line, the east wall's goes on up) */
      quad(mCeilSlope, [RC.u0, cy, zN], [RC.u0 + 2 * RC.in, cy + 2 * RC.step, zN], [RC.u0 + 2 * RC.in, cy + 2 * RC.step, Z(RC.v1 - RC.in)], [RC.u0, cy, Z(RC.v1)]);
      /* THE WALLS: the north wall and the first bay of each side painted terracotta; bare brick south of the first posts */
      wall(mTerra, x0, zN, x1, zN, fy, cy); wall(mCeil, RC.u0, zN, x1, zN, cy, cy + 2 * RC.step);
      wall(mTerra, x1, zN, x1, Z(BAY), fy, cy); wall(mTerra, x1, zN, x1, Z(RC.v1), cy, cy + 2 * RC.step);
      wall(mInBrick, x1, Z(BAY), x1, zS, fy, cy);
      wall(mInBrick, x0, zS, x0, Z(BAY), fy, cy); wall(mTerra, x0, Z(BAY), x0, zN, fy, cy);
      /* the south wall: brick over the doors' heads (1.95 m inside) and three piers; each opening's reveal */
      const zo = HALL.z1 + 0.02;
      wall(mInBrick, x1, zS, x0, zS, Y(HDOOR.head), cy);
      for (const [a, b] of [[x1, 3.85], [1.55, -1.55], [-3.85, x0]]) wall(mInBrick, a, zS, b, zS, fy, Y(HDOOR.head));
      for (const [a, b] of [[-3.85, -1.55], [1.55, 3.85]]) { quad(mInBrick, [a, Y(HDOOR.head), zS], [b, Y(HDOOR.head), zS], [b, Y(HDOOR.head), zo], [a, Y(HDOOR.head), zo]);   // the head's underside (faces down)
        wall(mInBrick, a, zo, a, zS, fy, Y(HDOOR.head)); wall(mInBrick, b, zS, b, zo, fy, Y(HDOOR.head)); }
      bar(mInWhite, [x0, Y(HDOOR.head) + 0.035, zS - 0.014], [x1, Y(HDOOR.head) + 0.035, zS - 0.014], 0.016, 4);       // the white track line across the whole wall
      /* (the shut leaves' glass, seen from inside: a breath of sheen; the east door whole, the west door's fixed half) */
      wall(mGlassIn, 3.85, zo - 0.004, 1.55, zo - 0.004, fy + 0.02, Y(HDOOR.head)); wall(mGlassIn, HDOOR.cx, zo - 0.004, HDOOR.cx - HDOOR.w / 2, zo - 0.004, fy + 0.02, Y(HDOOR.head));
      /* a short yellow satin valance over the middle; the white electrical panel on the east pier */
      wall(mSkirtYellow, 1.2, zS - 0.03, -1.2, zS - 0.03, Y(2.42), Y(2.72));
      box(mInWhite, 4.25, Y(1.5), zS - 0.05, 0.3, 0.4, 0.09); bar(mInWhite, [4.25, Y(1.7), zS - 0.03], [4.25, cy, zS - 0.03], 0.012, 4);
      /* THE POSTS: one free post at the room's middle (round, 0.28 thick, a flared collar under the ceiling), and the
         same post half out of each wall: the middle of the north and south walls, each side wall at every bay, the corners */
      const PR = 0.14;
      post(mInPost, 0, Z(8.4), PR, fy, cy - 0.12, 14); post(mInPost, 0, Z(8.4), PR, cy - 0.12, cy, 14, PR + 0.07);
      for (const [u, v] of [[-0.15, 0.0], [0, 16.8], [x0, BAY], [x0, 2 * BAY], [x0, 3 * BAY], [x1, BAY], [x1, 2 * BAY], [x1, 3 * BAY], [x0, 0], [x1, 0], [x0, 16.8], [x1, 16.8]]) post(mInPost, u, Z(v), PR, fy, cy, 12);
      /* THE WHITE TRUNKING: round the room at 2.32 m, and across the ceiling at each line of posts, its bulbs under it */
      const ty = Y(2.32), tin = 0.02;
      for (const [a, b] of [[[x1 - tin, Z(BAY)], [x1 - tin, zS - tin]], [[x0 + tin, zS - tin], [x0 + tin, Z(BAY)]]]) box(mInWhite, (a[0] + b[0]) / 2, ty, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) + 0.04, 0.04, Math.abs(b[1] - a[1]) + 0.04);
      const ROWS = [[BAY, [-3.2, -1.35, 0.65, 2.5]], [2 * BAY, [-4.3, -2.0, 0.4, 2.6]], [3 * BAY, [-4.3, -2.0, 0.4, 2.6]]];
      for (const [v, us] of ROWS) { box(mInWhite, 0, cy - 0.02, Z(v), x1 - x0 - 0.3, 0.04, 0.06);
        for (const u of us) hin.bulbs.push([u, H.ceil - 0.17, v, 1]); }
      for (const q of [[RC.u0 + 0.5, H.ceil + 0.3, 2.0, 0.55], [x1 - 0.06, H.ceil + 0.36, 2.0, 0.55], [3.2, H.ceil + 0.19, RC.v1 - 0.04, 0.9]]) hin.bulbs.push(q);   // in the recess: on its west slope, its east face, the middle of its south lip
      for (const [u, h, v, k] of hin.bulbs) { geo(mInWhite, new THREE.CylinderGeometry(0.03, 0.035, 0.07, 8), _gm.makeTranslation(u, Y(h) + 0.105, Z(v)));
        geo(mBulb, new THREE.CapsuleGeometry(0.048 * (k < 1 ? 0.7 : 1), 0.09 * (k < 1 ? 0.6 : 1), 3, 8), _gm.makeTranslation(u, Y(h), Z(v))); }
      for (const u of [-3.4, -1.7]) box(mInWhite, u, cy - 0.09, Z(BAY) - 0.06, 0.07, 0.1, 0.07);                              // two small spot heads on the first trunking
      /* THE WINDOWS AND THE GLASS BLOCKS (each side wall, every bay south of the first posts): a strip of blocks from
         2.49 to 3.08 m, three rows of 0.19 m; under it a window from 1.00 to 2.07 m, dark frame, sliding panes, bars */
      const side = (sx, v0, v1, w0, w1) => { const xw = sx * (x1 - 0.006), dir = sx > 0 ? 1 : -1;
        const W2 = (mat, va, vb, ha, hb, off = 0) => (dir > 0 ? wall(mat, xw - off * dir, Z(va), xw - off * dir, Z(vb), Y(ha), Y(hb)) : wall(mat, xw - off * dir, Z(vb), xw - off * dir, Z(va), Y(ha), Y(hb)));
        /* (the blocks' sheet starts at the strip's own corner, so no block is cut: three rows, a whole number along) */
        if (dir > 0) quad(mBlocks, [xw, Y(2.51), Z(v0)], [xw, Y(2.51), Z(v1)], [xw, Y(3.08), Z(v1)], [xw, Y(3.08), Z(v0)]); else quad(mBlocks, [xw, Y(2.51), Z(v1)], [xw, Y(2.51), Z(v0)], [xw, Y(3.08), Z(v0)], [xw, Y(3.08), Z(v1)]);
        if (w0 == null) return;
        W2(mPane, w0, w1, 1.0, 2.07, 0.004);
        const fx = xw - 0.02 * dir;
        for (const hh of [1.0, 2.07]) box(mInDark, fx, Y(hh), Z((w0 + w1) / 2), 0.05, 0.06, w1 - w0 + 0.06);
        for (let i = 0; i <= 4; i++) box(mInDark, fx, Y(1.535), Z(w0 + (w1 - w0) * i / 4), 0.05, 1.07, i % 4 ? 0.035 : 0.06);
        for (const hh of [1.27, 1.535, 1.8]) box(mInDark, fx + 0.012 * dir, Y(hh), Z((w0 + w1) / 2), 0.012, 0.014, w1 - w0); };
      side(1, 4.5, 8.3, 5.4, 7.4); side(1, 9.55, 11.45, 9.5, 11.5); side(1, 13.75, 15.65, 13.7, 15.7);
      side(-1, 5.3, 7.2, 5.25, 7.25); side(-1, 9.55, 11.45, 9.5, 11.5); side(-1, 13.75, 15.65, 13.7, 15.7);
      /* THE DAIS (north-east): 3.4 m square, 0.28 high; glossy tile on top, a silver strip on its front edge, the
         olive-gold satin skirt in deep pleats on its two open sides, its braid along the top */
      const D = H.dais, dv = D.v1, dh = D.h;
      box(mAltarTop, (D.x0 + D.x1) / 2, Y(dh / 2), Z(dv / 2), D.x1 - D.x0, dh, dv, 0, mTile);
      skirtWall(mSkirtOlive, D.x0 - 0.012, Z(dv) + 0.012, D.x1, Z(dv) + 0.012, fy, Y(dh)); skirtWall(mSkirtOlive, D.x0 - 0.012, zN, D.x0 - 0.012, Z(dv) + 0.012, fy, Y(dh), 0.38);                 // its south face (faces south), its west face (faces west)
      wall(mBraidDais, D.x0 - 0.016, Z(dv) + 0.016, D.x1, Z(dv) + 0.016, Y(dh - 0.03), Y(dh)); wall(mBraidDais, D.x0 - 0.016, zN, D.x0 - 0.016, Z(dv) + 0.016, Y(dh - 0.03), Y(dh));
      box(mSteel, (D.x0 + D.x1) / 2, Y(dh) + 0.003, Z(dv) - 0.01, D.x1 - D.x0, 0.008, 0.03);
      /* THE SECOND ALTAR (the west half of the north wall): 5.8 long, 2.2 deep, 0.65 high; its lemon-yellow gathered
         skirt to the floor with a gold zigzag braid; behind it the printed backdrop, 4.4 by 2.8 */
      const A = { x0: x0, x1: 1.0, v1: 2.2, h: 0.65 };
      box(mAltarTop, (A.x0 + A.x1) / 2, Y(A.h / 2), Z(A.v1 / 2), A.x1 - A.x0, A.h, A.v1);
      skirtWall(mSkirtLemon, A.x0, Z(A.v1) + 0.012, A.x1 + 0.012, Z(A.v1) + 0.012, fy, Y(A.h)); skirtWall(mSkirtLemon, A.x1 + 0.012, Z(A.v1) + 0.012, A.x1 + 0.012, zN, fy, Y(A.h), 0.2);                 // its south face (faces south), its east end (faces east)
      wall(mBraidGold, A.x0, Z(A.v1) + 0.016, A.x1 + 0.016, Z(A.v1) + 0.016, Y(A.h - 0.035), Y(A.h - 0.005)); wall(mBraidGold, A.x1 + 0.016, Z(A.v1) + 0.016, A.x1 + 0.016, zN, Y(A.h - 0.035), Y(A.h - 0.005));
      /* THE PRINTED BANNER behind the second altar: the hall's own picture (Chad, 16 Nov 2026: "I believe this is the wall
         mural at the back of the hall, but you need to adjust the colour to look like the reference photo"). His picture
         whole, stretched to the banner's shape as the hall's print is (1.8 times wider than tall: measured on his
         photographs 5 and 10), in the print's own colours as those two photographs show them, its darker left side and
         its navy border in the picture (masters/v26.18/backdrop: register.py, mural.py). 4.4 m by 2.9 m and a border of
         3 cm, from the altar's top to under the ceiling. Until its picture lands, the placeholder's mist stands there */
      { const bz = zN + 0.075, m = new THREE.Mesh(new THREE.PlaneGeometry(4.46, 2.96), mBackdrop);
        m.position.set(-2.4, Y(0.65 + 1.48), bz); hallIn.add(m); owned.push(m);
        picLoad('w3t_hmural', 'image/jpeg').then(t => { if (!t || !alive) return; mMural.map = t; mMural.needsUpdate = true; m.material = mMural; }); }
      /* WHAT HE CANNOT WALK THROUGH: the shell's walls (its south wall with the west door's gap), the two platforms and
         what stands on the floor between them, the free post, and the big things along the walls (each a column) */
      const col = (ua, va, ub, vb) => solidBox(Math.abs(ub - ua), 3, Math.abs(vb - va), (ua + ub) / 2, 1.5, Z((va + vb) / 2));
      col(-5.3, -0.4, -4.78, 17.2); col(4.78, -0.4, 5.3, 17.2); col(-5.3, -0.5, 5.3, -0.02);                                    // west, east and north walls
      const gap0 = HDOOR.cx + 0.05, gap1 = HDOOR.cx + HDOOR.w / 2 - 0.05;                                                       // the open leaf's place: x -2.65 to -1.6
      col(-5.3, 16.72, gap0, 17.05); col(gap1, 16.72, 5.3, 17.05);
      col(A.x0, 0, A.x1 + 0.1, A.v1 + 0.1); col(D.x0 - 0.1, 0, D.x1, dv + 0.1); col(A.x1, 0, 1.75, 4.5);                          // the second altar, the dais, the floor between them
      col(-0.16, 8.24, 0.16, 8.56);                                                                                             // the free post
      for (const q of [[-4.8, 2.9, -3.7, 4.1], [-3.95, 4.3, -3.25, 4.9], [-4.8, 5.4, -3.85, 8.6], [3.9, 4.9, 4.8, 7.7], [3.75, 9.35, 4.65, 10.25], [3.85, 11.1, 4.8, 13.5], [3.85, 13.7, 4.8, 15.5], [3.9, 15.6, 4.8, 16.8], [-0.1, 15.25, 2.3, 15.95]]) col(q[0], q[1], q[2], q[3]);
    }
    /* THE WEST DOOR'S MOVING LEAF (the half nearer the middle): built where it stands shut, in a group of its own, so
       sliding it open is the group moved west over the fixed half (hallShow). On day one it is shut and the hall looks
       as it always did */
    function buildHallLeaf() {
      const fl = HALL.floor, z = HALL.z1 + 0.02, a = HDOOR.cx, b = HDOOR.cx + HDOOR.w / 2;
      wall(mGlass, a, z, b, z, fl + 0.02, fl + HDOOR.h);
      box(mBronze, (a + b) / 2, fl + 0.05, z + 0.02, b - a, 0.08, 0.06);                  // its own bottom rail (the fixed half keeps its own: b_world1.js)
      box(mBronze, a + 0.03, fl + HDOOR.h / 2, z + 0.025, 0.05, HDOOR.h, 0.05); box(mBronze, b - 0.03, fl + HDOOR.h / 2, z + 0.025, 0.05, HDOOR.h, 0.05);
      bar(mSteel, [a + 0.13, fl + 0.85, z + 0.075], [a + 0.13, fl + 1.35, z + 0.075], 0.014, 6);
      wall(mGlassIn, b, z - 0.004, a, z - 0.004, fl + 0.02, fl + HDOOR.head);
    }
    /* (the bulbs' glows and their stars on the tile: not merged, each faces the eye or lies on the floor) */
    function dressHallIn() {
      const starG = new THREE.PlaneGeometry(1, 1); starG.rotateX(-Math.PI / 2);
      const poolG = new THREE.PlaneGeometry(1, 1); poolG.rotateX(Math.PI / 2);
      for (const [u, h, v, k] of hin.bulbs) { const p = hallAtV(u, v, h), s = new THREE.Sprite(mGlow); s.position.copy(p); s.scale.setScalar(0.95 * k); hallIn.add(s); owned.push(s); hin.glows.push(s);
        if (k < 1) continue;
        const f = new THREE.Mesh(starG, mStar); f.position.set(p.x, HIN.floor + 0.006, p.z); f.scale.setScalar(2.3); f.renderOrder = 2; hallIn.add(f); owned.push(f);
        const c = new THREE.Mesh(poolG, mPool); c.position.set(p.x, HIN.floor + HIN.ceil - 0.004, p.z); c.scale.setScalar(3.4); c.renderOrder = 2; hallIn.add(c); owned.push(c); }
      /* (what the gloss of the tile gives back of each skirt: a band of its colour lying before it, strongest at its foot) */
      for (const [ua, ub, v, col, len] of [[HIN.x0, 1.0, 2.2, 0xe2c23a, 1.5], [HIN.dais.x0, HIN.dais.x1, HIN.dais.v1, 0xa89c48, 0.9]]) { const g = new THREE.PlaneGeometry(ub - ua, len); g.rotateX(-Math.PI / 2);
        const mt = B({ map: bandTex, color: col, transparent: true, depthWrite: false, opacity: 0.5, fog: false }); const m = new THREE.Mesh(g, mt); m.position.set((ua + ub) / 2, HIN.floor + 0.005, HIN.zN + v + len / 2 + 0.02); m.renderOrder = 1; hallIn.add(m); owned.push(m); }
      /* the gates: the turf's north edge (he is kept on the ground of the Wai Kru until the morning's walk) and the
         west door's gap; each a column, lifted out of the way while the way is open */
      const gate = (xa, za, xb, zb) => { const b3 = new THREE.Box3(new THREE.Vector3(Math.min(xa, xb), 0, Math.min(za, zb)), new THREE.Vector3(Math.max(xa, xb), 3.2, Math.max(za, zb))); hin.gates.push({ box: b3, lo: 0, hi: 3.2 }); return b3; };
      gate(HLANE.x0, HLANE.z1 - 0.5, HLANE.x1, -9.8);
      gate(HDOOR.cx - 0.1, HALL.z1 - 0.3, HDOOR.cx + HDOOR.w / 2 + 0.1, HALL.z1 + 0.3);
    }
    /* THE WAY FROM THE TURF TO THE DOOR. He was kept on the turf by the chapter's one box; the box now reaches the
       hall's north wall, and what lies between is shut by columns (never drawn): the lawn west of the lane, the tables
       and the lawn east of it, the steps east of the door. The lane runs from the turf's gravel west of the tables to
       the steps before the west door, 2.35 m wide; one banner pole stands in it. */
    /* (v26.18, after the first walk: 2.35 m wide it was a corridor on an open lawn, and whoever stepped aside of Ton met
       a wall he could not see. It is 3.65 m now, from the tables' end west past two of the banners' poles; its west
       side stops at the green naga's plinth) */
    const HLANE = { x0: -6.6, x1: -2.95, z0: HALL.z1 + 1.5, z1: -9.94 };              // (z1: with a column's 0.14 m of padding, the turf's old north edge to the centimetre)
    function buildHallWay() {
      const b = (xa, za, xb, zb) => solidBox(Math.abs(xb - xa), 3, Math.abs(zb - za), (xa + xb) / 2, 1.5, (za + zb) / 2);
      b(-11.2, -40, HLANE.x0, HLANE.z1); b(HLANE.x1, HLANE.z0, 11.2, HLANE.z1);                    // west of the lane (all the way north); the tables and the lawn east of it
      b(-1.3, HALL.z1 - 0.1, 11.2, HLANE.z0); b(5.3, -40, 11.2, HALL.z1);                            // the steps east of the door; the lawn east of the hall
      b(-4.37, -15.7, -4.09, -15.0); b(-6.06, -15.7, -5.78, -15.0);                                // the two banner poles that stand in the lane
      b(HLANE.x0, -40, -5.3, -19.75);                                                              // the green naga's plinth and the hall's west side beyond it
    }
    const hallShown = { on: false, open: false };
    /* (on: the inside is drawn. open: the turf's gate and the west door stand open, its leaf slid west) */
    function hallShow(on, open = on) {
      hallShown.on = !!on; hallShown.open = !!open;
      hallIn.visible = !!on; hin.leaf.position.x = open ? -hin.leafSlide : 0; hin.leaf.position.z = open ? 0.045 : 0;
      for (const g of hin.gates) { g.box.min.y = open ? 60 : g.lo; g.box.max.y = open ? 61 : g.hi; }
    }
    /* how many of the five rows of white mats lie on the floor, counted from the dais (ending A: the two at the back are
       already taken up) */
    function hallMats(rows) { hin.matRows = rows; for (const im of hin.many.w3hmat || []) im.count = Math.min(20, rows * 4); }
    /* (v35.0) THE TABLET'S STAND, PUT ASIDE FOR ONE PICTURE (y_stage.js closeFrame): as the woman who serves him stands at the altar with his bai sri, the black back of the tablet stood over her head, a third of a phone's picture. Put in the black before it to the altar's far end, where a wide screen still has it, and back at its place
       (his photograph 4's) in every other picture and in play: every mesh of it is moved by the same step, nothing else touched */
    const TABLET_BY = [-3.86, -0.2];
    function hallTablet(aside) { for (const im of hin.many.w3htabletstand || []) im.position.set(aside ? TABLET_BY[0] : 0, 0, aside ? TABLET_BY[1] : 0); }
    /* THE GLASS BY THE HOUR: bright with the morning, yellow with the afternoon, dark at dusk (his photographs' own look) */
    /* (the fourth number: the light on the room's own pictures, the banner's print and the framed photograph, that hour) */
    const HGLASS = { MORNING: [0xe8eef2, 0xffffff, 0.09, 0xffffff], OPEN: [0xfff6e0, 0xfffaf0, 0.09, 0xfffaf0], NOON: [0xf6e2a8, 0xfff0c8, 0.09, 0xfff6e2], DUSK: [0x0c0e12, 0x4a5456, 0.22, 0xe4e0e4], SHUT: [0xdfe2e2, 0xf4f6f4, 0.09, 0xd6d6da] };
    function hallGlass(name) { const q = HGLASS[name] || HGLASS.MORNING; mPane.color.setHex(q[0]); mBlocks.color.setHex(q[1]); mGlassIn.opacity = q[2];
      for (const [m, k] of hallPics) m.color.setHex(q[3]).multiplyScalar(k); }
    /* (one hour's glass eased into another's: the light opening with the lotus) */
    const _hg = new THREE.Color();
    function hallGlassMix(a, b, k) { const p = HGLASS[a], q = HGLASS[b]; if (!p || !q) return;
      mPane.color.setHex(p[0]).lerp(_hg.setHex(q[0]), k); mBlocks.color.setHex(p[1]).lerp(_hg.setHex(q[1]), k); mGlassIn.opacity = p[2] + (q[2] - p[2]) * k;
      for (const [m, lv] of hallPics) m.color.setHex(p[3]).lerp(_hg.setHex(q[3]), k).multiplyScalar(lv); }
    /* MANY OF ONE MODEL INSIDE THE HALL: as the copied manyOf, in the room's own (u, v, h), with a scale an axis and a
       tint a place where the room needs one (a mat made for a square laid long; two of the four drum columns gold).
       A thing is asked for only once its file is in the build: until then nothing stands in its place */
    /* (`paint`, v26.18: a function given the copy of each material, for a model drawn in another finish: the white frame
       at the second altar is the room's ornate frame painted a light silver, its own sheet left off) */
    function hallMany(key, list, lift = 3, paint = null) {
      if (!list.length) return;
      if (!have(key)) { waiting.add(key); return; }
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        src.updateMatrixWorld(true);
        const e = new THREE.Euler(0, 0, 0, 'YXZ'), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), m4 = new THREE.Matrix4(), col = new THREE.Color();
        const tinted = list.some(t => t.tint != null);
        src.traverse(o => {
          if (!o.isMesh || /_far$/.test(o.name)) return;
          const mat = o.material.clone(); mats.push(mat); bronzeLift({ material: mat }, lift); if (paint) paint(mat);
          const im = new THREE.InstancedMesh(o.geometry, mat, list.length);
          list.forEach((it, i) => { const [x, y, z] = hallAt(it.u, it.v, it.h || 0); e.set(it.rx || 0, it.ry || 0, it.rz || 0, 'YXZ'); q.setFromEuler(e);
            const k = it.s || 1; sc.set(k * (it.sx || 1), k * (it.sy || 1), k * (it.sz || 1));
            m4.compose(p.set(x, y, z), q, sc).multiply(o.matrixWorld); im.setMatrixAt(i, m4);
            if (tinted) im.setColorAt(i, col.set(it.tint != null ? it.tint : 0xffffff)); });
          im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
          im.computeBoundingSphere(); im.castShadow = false; im.receiveShadow = false; im.name = 'hall:' + key;
          (hin.many[key] = hin.many[key] || []).push(im); if (key === 'w3hmat') im.count = Math.min(list.length, hin.matRows * 4);
          hallIn.add(im); owned.push(im);
        });
      });
    }
    /* WHAT STANDS IN THE ROOM (the sheet's codes in brackets). Each is a model made from a crop of his own photograph of
       the thing (masters/v26.0/props), or one of the chapter's own that the sheet names as the same thing. The sacred
       images are not here: each waits for its real references and the research's second reader. */
    function dressHallThings() {
      const DH = HIN.dais.h, AH = 0.65, E = Math.PI / 2, W = -Math.PI / 2;
      const PIC_V = 0.2;                                                         // (a frame's middle on the north wall's middle post: the post stands 0.14 m into the room)
      /* THE CANDLES, one table for the candles and their flames: the dais's two thick ones (D13), the one before the red
         table, the second altar's two tall ones (L5, L10). (v26.18: lit, as his photographs 4 and 5 have them; his
         photograph 10, of an afternoon's work, has them out.) A flame stands on each wick (c_zfx.js hallFlames), the
         ground's own flame and glow at the size of its candle: a wick is the candle's top, 0.66 m on the middle one's
         model and 1.25 on the tall one's, as the night's tables have it (b_world2.js) */
      /* (v26.18, the dais's two laid beside his photograph 4 at its own size: each stands straight behind its gold bai
         sri and rises well over its fronds, the west one 0.62 m and the east one 0.79 (measured against the bai sri's
         0.88, behind it on the dais), about 6 cm thick, a deep golden yellow (183, 122, 5) lit; the game's stood 0.45 m,
         hidden behind the fronds, and drew orange (196, 93, 30). Each keeps its thickness and is drawn taller (`sy`), its
         flame at its new wick; tried in the game, the yellow draws (196, 129, 38). The one before the red table is as it
         was) */
      const HCAND = {
        mid: [{ u: 2.75, v: 2.48, h: DH, s: 0.68, sy: 1.38, tint: 0xf0de00 }, { u: 3.8, v: 2.5, h: DH, s: 0.68, sy: 1.76, tint: 0xf0de00 }, { u: 0.15, v: 2.0, h: AH, s: 0.53, tint: 0xf0a020 }],
        tall: [{ u: -3.35, v: 1.3, h: AH, s: 0.76 }, { u: -2.0, v: 1.3, h: AH, s: 0.72 }] };
      stageList.hallFlames = HCAND.mid.map(c => [c, 0.66, 1.15]).concat(HCAND.tall.map(c => [c, 1.25, 1.7]))
        .map(([c, top, fs]) => { const p = hallAtV(c.u, c.v, c.h + top * c.s * (c.sy || 1)); return { x: p.x, y: p.y, z: p.z, s: fs * c.s }; });
      /* the dais: the master's seat and its pillows (D8, D9), the four columns of drums at the wall (D4: the inner two
         gold), the two gold bai sri and the peacock before the lotus (D10, D11), the thick candles (D13) */
      /* THE WHITE BUDDHA ON ITS GOLD LOTUS (D1, D2): the hall's main image, in the dais's north-east, under the recess of
         the ceiling (Chad, 16 Nov 2026: "Where is the big buddha statue"). Made from his own photographs 3 and 6 of it
         and the second reader's brief (docs/research/V26.18-HALL-IMAGES-VERDICTS.md: seated, the right hand raised before
         the chest, palm out; the gold cloth over the left shoulder): the statue 1.97 m from its seat to its flame and
         the lotus 1.9 m across and 0.95 tall, two models so that each stands at its own measure; the finial's tip at
         3.2 m over the floor. (The lotus's model is 0.80 tall for its 1.9: it is drawn 1.19 times its height. Its flat
         top, inside its rim, is then at 0.925 m, and the statue's seat is set 4 mm into it: the generator's own plinth
         under the statue was cut off at prep, masters/v26.0/props/TABLE.txt) */
      /* (v26.18, laid beside his photographs: from the places his photographs 2, 4 and 6 were taken, the real lotus is
         1.26 times as wide as the one first built and the statue 1.2 to 1.27 times as tall, while the canopy over them
         and the lotus's rim stand where the photographs have them. His square-on photograph 1 gives the same shape in
         its own ratios: the statue from rim to flame 1.03 times the lotus's width, its lap 0.66 of it, the canopy's foot
         0.83 of it over the rim. So the lotus is 2.4 m across at the same height, and the statue 1.2 times its model:
         2.36 m from its seat to its flame, which goes up into the canopy as it does in every photograph) */
      hallMany('w3hlotus', [{ u: 3.35, v: 1.25, h: DH, sx: 1.263, sy: 1.19, sz: 1.263 }]);
      hallMany('w3hwhitebuddha', [{ u: 3.35, v: 1.25, h: DH + 0.921, s: 1.2 }], 2);
      /* on the lotus's ledge before his knees (D6, his photographs 2 and 4): the white lotuses in their vases at its two
         ends, three small brown-leaf bai sri on their gold bowls, and two slim cones of folded plain paper with gold tips */
      const LEDGE = DH + 0.925;
      hallMany('w3hlotusvase', [{ u: 2.45, v: 1.8, h: LEDGE, s: 0.73 }, { u: 4.25, v: 1.8, h: LEDGE, s: 0.73, ry: 2.4 }]);
      hallMany('w3hpapercone', [{ u: 3.05, v: 2.0, h: LEDGE, s: 1.25 }, { u: 3.68, v: 2.0, h: LEDGE, s: 1.25, ry: 1.9 }]);
      /* (the thread: his photographs 2 and 4 have a thin dark thread tied round the raised hand's fingers and running off
         to the east wall, high up, hanging slack near the hand. From the fingers as the model has them (0.24 m to the
         statue's right, 0.86 m over its seat, 0.255 m before its middle) to the wall at 2.95 m: where it leaves his
         photograph 4's right edge, solved from that photograph's own camera) */
      /* (v26.18, Chad, 16 Nov 2026: "Make the black string attached to the buddha a white string instead, and attach it
         to the top ceiling". So it is white, and it rises from the same fingers to the recess's top over the dais, 2.9 m
         from the north wall: in front of the canopy, whose fringe hangs from 3.2 m over the floor and reaches 1.93 m
         from the wall, so the thread passes it 0.3 m clear at that height; and a little to the statue's right, so it rises
         away from the face. Taut enough to sag only a little) */
      { const A = hallAt(3.35 - 0.24 * 1.2, 1.25 + 0.255 * 1.2, DH + 0.921 + 0.86 * 1.2), Bq = hallAt(2.75, 2.9, HIN.ceil + 2 * 0.25 - 0.002), pts = [], N = 18;
        for (let i = 0; i < N; i++) for (const k of [i / N, (i + 1) / N]) pts.push(lp(A[0], Bq[0], k), A[1] + (Bq[1] - A[1]) * (k - 0.12 * k * (1 - k)), lp(A[2], Bq[2], k));
        const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
        const ln = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xf2efe8 })); mats.push(ln.material); ln.name = 'hall:thread'; hallIn.add(ln); owned.push(ln); }
      hallMany('w3hseat', [{ u: 2.1, v: 2.9, h: DH, sy: 0.5 }]);
      hallMany('w3hpillow', [{ u: 2.42, v: 2.26, h: DH, ry: 0.25 }, { u: 2.96, v: 2.2, h: DH, ry: -0.3 }]);
      hallMany('w3hdrums', [{ u: 1.7, v: 0.2, h: DH }, { u: 1.95, v: 0.2, h: DH, tint: 0xe8c060, ry: 1 }, { u: 4.3, v: 0.2, h: DH, tint: 0xe8c060, ry: 2 }, { u: 4.55, v: 0.2, h: DH, ry: 3 }], 4);
      hallMany('w3hgoldbaisri', [{ u: 2.75, v: 2.7, h: DH }, { u: 3.8, v: 2.7, h: DH, ry: 1.3 }]);
      hallMany('w3hpeacock', [{ u: 3.3, v: 2.85, h: DH }]);
      hallMany('w3candlemid', HCAND.mid);
      hallMany('w3hgreencol', [{ u: 2.55, v: 0.15, h: DH }, { u: 4.15, v: 0.15, h: DH, ry: 2 }]);
      /* (the orange talapat fan on its pole in its stand, behind his left shoulder: his photographs 2, 4 and 6. Its blade
         is about 0.3 m across there (60 px at 6 m in photograph 6, 57 px behind him in photograph 4), so the model is
         drawn at 0.62, its top near his head) */
      hallMany('w3hfan', [{ u: 2.45, v: 2.45, h: DH, s: 0.62 }]);
      /* (the black tablet on its floor stand west of the dais, its back to his photograph 4's lens: its screen turned
         north-west, to the room) */
      hallMany('w3htabletstand', [{ u: 1.15, v: 3.0, h: 0, ry: 0.8 }]);
      hallMany('w3hcanopy', [{ u: 3.35, v: 1.25, h: 3.2 }]);
      hallMany('w3hwheel', [{ u: 4.4, v: 2.45, h: DH, ry: -0.35 }]);
      /* (v26.18, the second altar's row laid beside his photographs 5 and 10: ten of them, packed close along its middle
         before Somdej Toh and the wheel, each about 0.5 m tall on its bowl beside the tall candle's 0.95. Eight at 0.3 m
         spaced along the edge read as a few small things. Two rows, staggered, so no two leaf crowns pass through
         each other: the model is 0.26 m across) */
      hallMany('w3hbrownbaisri', [{ u: 2.78, v: 2.02, h: DH + 0.925 }, { u: 3.36, v: 2.12, h: DH + 0.925, ry: 1 }, { u: 3.95, v: 2.0, h: DH + 0.925, ry: 2 },
        ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => ({ u: -2.3 + 0.2 * i, v: i % 2 ? 1.62 : 1.86, h: AH, s: 1.1, ry: i * 1.1 }))]);
      hallMany('w3purple', [{ u: 4.3, v: 3.1, h: DH, s: 0.45 }, { u: -4.3, v: 1.5, h: AH, s: 0.41, ry: 1 }]);
      hallMany('w3hbooktable', [{ u: 1.68, v: 2.55, h: DH, ry: E }]);
      hallMany('w3hbroom', [{ u: 1.62, v: 3.12, h: DH, ry: 0.3 }, { u: 1.74, v: 3.2, h: DH, ry: 0.42 }]);
      hallMany('w3khantok', [{ u: 1.6, v: 2.95, h: DH, s: 1.1 }]);                       // (D17: the tray with its bottles, west of his seat)
      /* the second altar: the fan of leaf nagas (L2), the tall candles (L5, L10), the cone towers (L8), the bronze naga
         heads (L7), the swan (L6), the red table (L15), the bouquet (L22), the gold naga heads at its east end (L23) */
      hallMany('w3naga', [[-4.26, 1.34, 0.5, 0.2], [-4.1, 1.45, 0.28, 0.1], [-3.94, 1.5, 0, 0], [-3.78, 1.45, -0.28, -0.1], [-3.62, 1.34, -0.5, -0.2]].map(([u, s, ry, rz]) => ({ u, v: 0.55, h: AH, s, ry, rz })));
      hallMany('w3candle', HCAND.tall);
      hallMany('w3hconetower', [{ u: -2.95, v: 0.4, h: AH }, { u: -2.15, v: 0.4, h: AH, ry: 1.5 }]);
      hallMany('w3hnagabronze', [{ u: -3.2, v: 1.0, h: AH }, { u: -1.6, v: 0.45, h: AH, ry: 0.4 }]);
      /* (v26.18, Chad, 16 Nov 2026: "Where are the other assets, models, props, like the emerald buddha statue? And somdej
         toh's golden bucha?" The second altar's sacred images, each a checked picture, then Meshy (masters/v26.0/props/
         TABLE.txt), set where his photographs 5 and 11 have them: the gold Buddha between its two cone towers (which
         stand behind it there, so they go back), Somdej Toh's golden bucha on a small dark stand before the bronze
         naga carvings (behind it there), the green wheel on another beside the red table, each top at the height
         photograph 11 gives it; the Emerald Buddha on its throne on the red table, its base 0.39 m up, the table's top) */
      /* (the gold Buddha's paint came pale, a butter yellow beside his photograph 5's deep gilding: tinted toward it) */
      hallMany('w3hgoldbuddha', [{ u: -2.55, v: 0.75, h: AH, s: 1.1, tint: 0xffd36a }]);
      hallMany('w3lowtable', [{ u: -1.58, v: 0.95, h: AH, s: 0.55 }, { u: -1.05, v: 0.45, h: AH, s: 0.55 }]);
      hallMany('w3hsomdej', [{ u: -1.58, v: 0.95, h: AH + 0.21, tint: 0xffd36a }]);
      hallMany('w3hwheel2', [{ u: -1.05, v: 0.45, h: AH + 0.21, s: 1.1, tint: 0xfff2c8 }]);
      /* (laid beside his photograph 5 from its own place: the Emerald Buddha stands 1.12 times as tall for its width
         as the picture made it, and the red table is a quarter wider and reaches further east, his bouquet past its end) */
      hallMany('w3hemerald', [{ u: -0.12, v: 0.85, h: AH + 0.389, sy: 1.12 }]);
      hallMany('w3hswan', [{ u: -3.1, v: 1.65, h: AH, ry: 0.5 }]);
      hallMany('w3hlotusvase', [{ u: -3.7, v: 1.35, h: AH, s: 0.73 }, { u: 0.34, v: 1.45, h: AH, s: 0.73, ry: 2 }]);
      hallMany('w3hredtable', [{ u: 0.05, v: 0.95, h: AH, sx: 1.25 }]);
      /* (L18: two small cones of folded paper in gold bowls. v26.18, laid beside his photographs 5 and 10: they stand ON
         the red table at the Emerald Buddha's feet, either side of the small white figure, not on the altar before it.
         Measured on the models: the throne's front 1.16 m from the wall, the table's 1.37) */
      hallMany('w3hpapercone', [{ u: -0.45, v: 1.27, h: AH + 0.389, s: 0.8 }, { u: 0.21, v: 1.27, h: AH + 0.389, s: 0.8, ry: 1.2 }]);
      hallMany('w3roses', [{ u: 0.98, v: 1.2, h: AH, s: 1.5 }]);
      hallMany('w3hnagagold', [{ u: 0.84, v: 1.85, h: AH, ry: 0.3 }]);
      /* (the mat tinted: his photograph 6's is maroon, black and cream, darker than the model's red and white) */
      /* (v26.18, 17 Nov: 0.37 m west of where it first lay. The woman who serves him now stands back from the altar as she
         sets his bai sri down (y_stage.js AUNT_TABLE), and her left foot steps in 0.42 m east of the room's middle: the
         mat's east end lay at 0.58, and her foot stood up to 9.6 cm deep in it, measured. At 0.31 the toes of that foot
         still came inside the mat's end as she stepped back (measured on build 16); its east end is at 0.21 now. It still
         lies before the second altar, as his photograph 6 has it) */
      hallMany('w3hstripemat', [{ u: -0.49, v: 2.62, h: 0, tint: 0x9a6060 }]);
      /* the floor between the altars: the cloth sets (G3), the water (G5), the clay pot (G6), the tray (L24) */
      hallMany('w3hclothsets', [{ u: 1.26, v: 3.3, h: 0, ry: E }]);
      hallMany('w3water', [0, 1, 2, 3].flatMap(i => [0, 1, 2].map(j => ({ u: 1.14 + j * 0.068, v: 4.18 + i * 0.068, h: 0 }))));
      hallMany('w3claypot', [{ u: 1.2, v: 2.95, h: 0, s: 0.67 }]);                        // (in the gap between the altar's end and the dais: at u 1.47 it stood inside the dais)
      /* the west wall: the naga group (W1), the fan on its tripod (W2), the beige sofa and its armchair (W3) */
      hallMany('w3hnagagroup', [{ u: -4.25, v: 3.5, h: 0, ry: E }]);
      hallMany('w3hpedfan', [{ u: -3.6, v: 4.6, h: 0, s: 0.78, ry: 2.4 }, { u: 4.2, v: 9.8, h: 0, ry: -1.9 }]);
      /* (the armchair of the set is the three-seater made narrow: the chapter's own sofa is green, and no tint makes it beige) */
      /* (v26.18, his photograph 9 at its own size: BOTH sofas on the east wall are the same mint vinyl, (85, 126, 115) on
         the nearer one's seat, the further a shade darker in its corner; the game drew the first a grass green and the
         second olive. The beige model has too little blue for any tint under one to reach mint, so each is given in the
         renderer's linear terms, over one in blue and green (a multiply of a beige that never reaches one): tried in the
         game, the nearer draws (89, 138, 123) where his photograph has (92, 139, 125) in the game's light) */
      const mint = (k) => new THREE.Color().setRGB(0.28 * k, 0.96 * k, 1.34 * k, THREE.LinearSRGBColorSpace);
      hallMany('w3hsofa3', [{ u: -4.3, v: 6.55, h: 0, ry: E }, { u: -4.3, v: 8.15, h: 0, ry: E, sx: 0.46 }, { u: 4.3, v: 12.3, h: 0, ry: W, tint: mint(1) }, { u: 4.3, v: 14.6, h: 0, ry: W, tint: mint(0.9), s: 0.86 }]);
      /* the east wall: the strapped cushions (E1) and the grey mats (E2), the blue chairs stacked in the corner (E7) */
      hallMany('w3hcushions', [{ u: 4.3, v: 6.9, h: 0, ry: W }]);
      hallMany('w3hgreymats', [{ u: 4.3, v: 8.3, h: 0, ry: W }]);
      hallMany('w3pchair', [0, 1].flatMap(c => Array.from({ length: 9 }, (_, i) => ({ u: 4.32 - c * 0.62, v: 16.25, h: i * 0.062, ry: Math.PI, tint: 0x4f66d8 }))));
      /* the south wall: the bench with its folded mattresses (S1) */
      /* (v26.18, his photograph 9 at its own size: the bench under the mattresses is plain brown wood, (93, 62, 43) along
         its rail, hue 23 degrees and half saturated; the game drew the chapter's own bench in its red lacquer, (71, 4, 6).
         Its paint turned toward the wood in the shader (the hue turned 24 degrees, its colour taken a little over a third
         of the way from grey, lifted 2.1 times): tried in the game, its back draws (90, 61, 40), hue 25, as his photograph) */
      const woodTurn = (mat) => { const P = { h: { value: new THREE.Vector2(Math.cos(24 * Math.PI / 180), Math.sin(24 * Math.PI / 180)) }, s: { value: 0.36 }, g: { value: 2.1 } };
        mat.onBeforeCompile = (sh) => { sh.uniforms.uHue = P.h; sh.uniforms.uSat = P.s; sh.uniforms.uGain = P.g;
          sh.fragmentShader = 'uniform vec2 uHue;\nuniform float uSat;\nuniform float uGain;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ vec3 hk = vec3(0.57735); vec3 hv = diffuseColor.rgb; vec3 r = hv * uHue.x + cross(hk, hv) * uHue.y + hk * dot(hk, hv) * (1.0 - uHue.x); float l = dot(r, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(l), r, uSat) * uGain; }'); };
        mat.customProgramCacheKey = () => 'woodTurn'; mat.needsUpdate = true; };
      hallMany('w3bench', [{ u: 1.1, v: 15.6, h: 0, ry: Math.PI, s: 1.47 }], 3, woodTurn);
      hallMany('w3hmattresses', [{ u: 1.1, v: 15.6, h: 0.47, ry: Math.PI }]);
      /* THE MATS, laid in their grid (S3): four columns 1.7 m apart, five rows 1.8 m apart; the one before the master's
         seat is the one he is shown to, 2.2 m from Grandmaster Pho */
      const mats2 = []; for (const v of [5.1, 6.9, 8.7, 10.5, 12.3]) for (const u of [-2.55, -0.85, 0.85, 2.55]) mats2.push({ u: v === 5.1 && u === 2.55 ? HALLSEAT.x : u, v, h: 0, sz: 0.68, sy: 0.6 });
      hallMany('w3hmat', mats2);
      /* on the posts and the walls: two wall fans and two horns on the free post (2.3 and 2.05 m), a black box on each of
         the first wall posts, an exhaust fan a bay, the clock on the north wall's middle post */
      hallMany('w3hwallfan', [{ u: -0.12, v: 8.28, h: 2.1, ry: Math.PI + 0.75 }, { u: 0.12, v: 8.28, h: 2.1, ry: Math.PI - 0.75 }]);
      hallMany('w3hhorn', [{ u: -0.2, v: 8.4, h: 1.85, ry: W }, { u: 0.2, v: 8.4, h: 1.85, ry: E }]);
      hallMany('w3hpabox', [{ u: -4.62, v: 4.2, h: 2.28, ry: E + 0.5 }, { u: 4.62, v: 4.2, h: 2.28, ry: W - 0.5 }]);
      hallMany('w3hexhaust', [{ u: 4.76, v: 2.5, h: 2.31, ry: W }, { u: 4.76, v: 8.8, h: 2.31, ry: W }, { u: 4.76, v: 13.0, h: 2.31, ry: W }, { u: -4.76, v: 4.7, h: 2.31, ry: E }, { u: -4.76, v: 8.8, h: 2.31, ry: E }, { u: -4.76, v: 13.0, h: 2.31, ry: E }]);
      /* THE FRAME HUNG HIGH ON THE NORTH WALL'S MIDDLE POST, over the banner's corner, and the clock under it (L20, L21):
         Luang Pu Phiboon's photograph (Chad, 16 Nov 2026: "i believe one of the photo frames hung very high near the
         ceiling is the lp phiboon photo that you already have"): the game's own picture of him (episode 3 chapter 3's
         gallery, `mstr_lpphiboon`), its own bytes, whole at its own shape and never retouched (v21.11): the frame's
         opening is made to it (0.438 by 0.689 m). Measured on his photographs 5 and 10: the frame 0.60 by 0.90 m, its
         top at 3.5 m; the clock 0.38 m across, its top over the frame's foot */
      { const FR = { u: -0.08, v: PIC_V, h: 2.6, sx: 0.93, sy: 1.13 };
        hallMany('w3hframe', [{ u: FR.u, v: FR.v, h: FR.h, sx: FR.sx, sy: FR.sy }]);
        const pm = mPic(), pic = new THREE.Mesh(new THREE.PlaneGeometry(0.471 * FR.sx, 0.610 * FR.sy), pm); hallPics.push([pm, 0.92]); pm.color.multiplyScalar(0.92);
        pic.position.copy(hallAtV(FR.u, FR.v + 0.0105, FR.h + 0.385 * FR.sy)); pic.visible = false; hallIn.add(pic); owned.push(pic);
        picLoad('mstr_lpphiboon', 'image/jpeg').then(t => { if (!t || !alive) return; pm.map = t; pm.needsUpdate = true; pic.visible = true; }); }
      hallMany('w3hclock', [{ u: -0.14, v: PIC_V + 0.04, h: 2.29, s: 1.15 }]);
      /* THE TWO FRAMED PHOTOGRAPHS THAT STAND IN THE ROOM (Chad, 16 Nov 2026, of what they show: "The game's own people"),
         each a picture taken in the game on a plain light backdrop (masters/v26.18/frames): Grandmaster Pho on his bench,
         in the room's ornate frame standing on the books of the low table behind his seat, leaning back (his
         photographs 4 and 6: its top about 0.2 m over his head, its foot behind the books); and the young monk of the Wai
         Kru in black and white, in the same frame painted a light silver, on the second altar's west end behind the
         purple bouquet (his photographs 5 and 10). Each picture is a card laid in its frame's opening as the high
         frame's is, turned and leant with it */
      const standingFrame = (key, F, paint) => {
        hallMany('w3hframe', [{ u: F.u, v: F.v, h: F.h, s: F.s, sx: F.sx, sy: F.sy, rx: F.rx, ry: F.ry }], 3, paint);
        const k = F.s || 1, sx = k * (F.sx || 1), sy = k * (F.sy || 1), g = new THREE.Group(), p = hallAt(F.u, F.v, F.h);
        g.position.set(p[0], p[1], p[2]); g.rotation.set(F.rx || 0, F.ry || 0, 0, 'YXZ');
        const pm = mPic(), pic = new THREE.Mesh(new THREE.PlaneGeometry(0.471 * sx, 0.610 * sy), pm); hallPics.push([pm, F.lv]); pm.color.multiplyScalar(F.lv);
        pic.position.set(0, 0.385 * sy, 0.0105 * k); pic.visible = false; g.add(pic); hallIn.add(g); owned.push(g);
        picLoad(key, 'image/jpeg').then(t => { if (!t || !alive) return; pm.map = t; pm.needsUpdate = true; pic.visible = true; });
      };
      /* (photographed from its side, the low table's top is 0.30 m up and its stack of books 0.571, from 8 cm inside its
         north end. On the table's free strip the frame stood too low and, turned, put its corners into the books: it
         stands on the back of the stack, facing the room, the front of the top book before its foot) */
      standingFrame('w3t_hpicpho', { u: 1.68, v: 2.37, h: DH + 0.571, s: 0.88, rx: -0.1, ry: 0, lv: 0.92 });
      standingFrame('w3t_hpicmonk', { u: -4.3, v: 1.05, h: AH, sx: 0.85, sy: 0.82, rx: -0.1, ry: 0.35, lv: 0.95 },
        (m) => { m.map = null; m.color.setHex(0xdedbd4); m.metalness = 0.3; m.roughness = 0.45; m.needsUpdate = true; });
    }
    /* ================================================================ THE OFFERING TABLES (photographs 10, 9, 4, 8)
       Three steps under white cloth, the lowest in front; a bright green satin skirt to the ground hung with swags of
       jasmine lattice and marigold. Everything that stands on them is a real model, made from a crop of his photograph. */
    const mCloth = M({ color: 0xf5f4ef, roughness: 0.86 });
    const mSkirt = surf('skirt', { tile: [0.9, 0.78], mirror: 'u', roughness: 0.38, side: THREE.DoubleSide });
    const SWAG = { w: 1.25, h: 0.6 };
    /* one garland swag hung from (x0, z0) to (x1, z1) at height y, facing the left of that way */
    function garland(x0, z0, x1, z1, y) {
      const len = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / len, nz = (x1 - x0) / len, o = 0.018;
      const g = new THREE.PlaneGeometry(len, SWAG.h * len / SWAG.w);
      const m = new THREE.Mesh(g, mSwagPlane); m.position.set((x0 + x1) / 2 + nx * o, y - SWAG.h * len / SWAG.w / 2 + 0.03, (z0 + z1) / 2 + nz * o);
      m.rotation.y = Math.atan2(nx, nz); world.add(m); owned.push(m);
    }
    /* (a plane's own UVs are 0..1 with v up, and an ImageBitmap's first row is its top: the picture is turned once here) */
    const mSwagPlane = B({ color: SURF.swag[0], alphaTest: 0.5, side: THREE.DoubleSide });
    surfLoad('swag').then(t0 => { if (!t0 || !alive) return; const t = t0.clone(); t.needsUpdate = true; madeTex.push(t);
      t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); mSwagPlane.map = t; mSwagPlane.color.set(0xffffff); mSwagPlane.needsUpdate = true; });
    function buildTables() {
      const T0 = TABLES, n = T0.tops.length;
      for (let k = 0; k < n; k++) {                                          // k 0 the front step
        const zf = T0.z1 - k * T0.step, zb = zf - T0.step, top = T0.tops[k];
        box(mCloth, (T0.x0 + T0.x1) / 2, top / 2, (zf + zb) / 2, T0.x1 - T0.x0, top, T0.step);
        /* the skirt down each side of this step, and a garland on it */
        wall(mSkirt, T0.x1 + 0.01, zf, T0.x1 + 0.01, zb, 0, top - 0.02); wall(mSkirt, T0.x0 - 0.01, zb, T0.x0 - 0.01, zf, 0, top - 0.02);
        garland(T0.x1 + 0.012, zf, T0.x1 + 0.012, zb, top - 0.03); garland(T0.x0 - 0.012, zb, T0.x0 - 0.012, zf, top - 0.03);
      }
      /* the skirt across the front, and four garlands along it */
      wall(mSkirt, T0.x0 - 0.01, T0.z1 + 0.01, T0.x1 + 0.01, T0.z1 + 0.01, 0, T0.tops[0] - 0.02);
      for (let k = 0; k < 4; k++) garland(T0.x0 + k * SWAG.w, T0.z1 + 0.012, T0.x0 + (k + 1) * SWAG.w, T0.z1 + 0.012, T0.tops[0] - 0.03);
      solidBox(T0.x1 - T0.x0 + 0.5, 1.5, T0.z1 - T0.z0 + 0.3, 0, 0.75, (T0.z0 + T0.z1) / 2);
    }
    /* WHAT STANDS ON AND ROUND THEM. Each list is places in the world: x, y (the step's top), z, and a turn. A thing is
       drawn once its model is in the build (`have`); until then its key is listed as waiting (stage.info). */
    function dressTables() {
      const [y0, y1, y2] = TABLES.tops, zf = -10.4, zm = -11.2, zb = -12.0;
      stand('w3wheel', WHEEL.x, y2, WHEEL.z, 0);                                                   // the great bai sri and its wheel of marigolds
      /* the orange and gold parasol over it (v26.2 debug: drawn a tenth larger, its canopy lifted clear of the wheel's top,
         which it touched at 2.72 m: measured) */
      stand('w3parasol', PARASOL.x, 0, PARASOL.z, 0, { s: 1.1 });
      many('w3naga', [{ x: 1.15, y: y2, z: -11.95, ry: -0.5 }, { x: 1.6, y: y2, z: -12.1, ry: -0.75 }, { x: 2.05, y: y2, z: -11.9, ry: -1.0 }], world, 0.8);
      many('w3tower', [{ x: -3.25, y: 0, z: -11.0, ry: 0.3 }, { x: 3.25, y: 0, z: -11.0, ry: 2.1 }], world, 2.8);
      /* (M8, the photographs laid beside the game: NO bai sri in a golden bowl stands on the offering tables in any of
         them (3, 4, 9, 10): those are the devotees' own, carried and presented. The six I stood here at M3 are gone, and
         the tables hold what the photographs show instead: white chrysanthemums in silver bowls either side of the
         fruit before the wheel and at the ends, roses at the front corners, soda in rows of red, green and orange) */
      many('w3chrys', [{ x: -0.92, y: y2, z: -11.86, ry: 0.4, s: 1.3 }, { x: 0.7, y: y2, z: -11.8, ry: 2.1, s: 1.3 }, { x: -2.08, y: y1, z: -11.22, ry: 1.2, s: 1.3 }, { x: 2.08, y: y1, z: -11.22, ry: 3.4, s: 1.3 }], world, 0.3);   // (a bunch is as wide as a fruit tray in photograph 9: the model at 1.3. Its full level is 36,700 triangles, Hunyuan's least, and all four are drawn if one is in view: the size given here brings it in inside 7 m, where the far level's dome would begin to show its facets)
      many('w3roses', [{ x: 2.14, y: y0, z: -10.46, ry: 0.25 }, { x: -2.2, y: y0, z: -10.46, ry: -0.3 }], world, 0.25);
      many('w3pewter', [{ x: -1.55, y: y2, z: zb - 0.05, ry: 0.7 }, { x: -0.45, y: y1, z: zm + 0.1, ry: 1.9 }, { x: 0.5, y: y1, z: zm + 0.1, ry: 0.3 }], world, 0.5);
      many('w3fruit', [{ x: -1.65, y: y1, z: zm + 0.16, ry: 0.2 }, { x: 0, y: y1, z: zm - 0.12, ry: 1.1 }, { x: 1.65, y: y1, z: zm + 0.16, ry: 2.4 }, { x: -0.4, y: y0, z: zf - 0.1, ry: 0.6 }, { x: 1.2, y: y1, z: zm - 0.12, ry: 1.7 }], world, 0.3);
      many('w3sweets', [{ x: -1.76, y: y0, z: zf - 0.1, ry: 0.3 }, { x: 0.5, y: y0, z: zf - 0.12, ry: 1.5 }, { x: -1.12, y: y2, z: -12.18, ry: 2.6 }], world, 0.2);
      many('w3khantok', [{ x: -1.1, y: y0, z: zf - 0.08, ry: 0.9 }, { x: 1.22, y: y0, z: zf - 0.06, ry: 2.0 }], world, 0.25);
      const talls = [{ x: -2.95, y: 0, z: -10.25, ry: 0.2 }, { x: 2.95, y: 0, z: -10.25, ry: 1.4 }, { x: -2.2, y: y2, z: -12.2, ry: 0 }, { x: 2.3, y: y2, z: -12.25, ry: 0.8 }];
      many('w3candle', talls, world, 1.25);
      many('w3purple', [{ x: -3.9, y: 0, z: -10.2, ry: 0.5 }, { x: 3.9, y: 0, z: -10.2, ry: 2.2 }], world, 1.1);
      for (const sx of [-1, 1]) solidBox(0.7, 1.5, 0.7, sx * 3.25, 0.75, -11.0);
      /* THE SMALLER OFFERINGS (photographs 9, 10, 3): small candles in pink and blue along the front edge; candles in
         clay pots between the bai sri; soda in rows of red, green and orange, and water; baskets of sticky rice; a
         boiled chicken on its plate; green coconuts; small bai sri of leaf and lotus bud. One model each: a colour is a
         turn of its hue, and where each stands is a seeded scatter of a hand's width, so no row is ruled */
      const rnd = rng(9126), j = (k = 0.03) => (rnd() - 0.5) * 2 * k, turn = () => rnd() * 6.283;
      const hued = (deg) => (made) => { for (const im of made) hueTurn(im.material, deg); };
      const smalls = []; for (let x = -2.31; x <= 2.32; x += 0.33) smalls.push({ x: x + j(0.02), y: y0, z: -10.09 + j(0.012), ry: turn() });
      many('w3candlesmall', smalls.filter((_, i) => i % 2 === 0), world, 0.24);                    // pink, as made
      many('w3candlesmall', smalls.filter((_, i) => i % 2 === 1), world, 0.24, hued(-118));        // and blue
      const mids = [-1.62, -0.82, 0.86, 1.64].map(x => ({ x: x + j(), y: y1, z: zm - 0.3 + j(), ry: turn() }))
        .concat([{ x: -0.5, y: y2, z: zb - 0.22, ry: 0 }, { x: 0.55, y: y2, z: zb - 0.2, ry: 1 }])
        /* (photograph 10: yellow candles of this height stand among everything on the front step too) */
        .concat([-1.9, -0.95, 0.25, 1.05].map(x => ({ x: x + j(0.015), y: y0, z: -10.72 + j(0.01), ry: turn() })));
      many('w3candlemid', mids, world, 0.66);
      /* (every candle's wick, for the night's flames: c_zfx.js. `s` is the flame's size on a candle of that size) */
      stageList.flames = talls.map(c => ({ x: c.x, y: c.y + 1.25, z: c.z, s: 1.7 })).concat(mids.map(c => ({ x: c.x, y: c.y + 0.66, z: c.z, s: 1.15 })), smalls.map(c => ({ x: c.x, y: c.y + 0.24, z: c.z, s: 0.7 })));
      const rows = (x0, zs, xs) => { const L = []; for (const z of zs) for (const dx of xs) L.push({ x: x0 + dx + j(0.006), y: y0, z: z + j(0.006), ry: turn() }); return L; };
      const sodaZ = [-10.33, -10.42, -10.51];
      const soda = [rows(0.02, sodaZ, [-0.09]), rows(0.02, sodaZ, [0]), rows(0.02, sodaZ, [0.09])];   // red, green, orange
      /* a row of six along a step's edge, two of each colour side by side (photograph 9: red red, green green, orange orange) */
      const sodaRow = (x0, y, z) => { for (let i = 0; i < 6; i++) soda[i >> 1].push({ x: x0 + i * 0.09 + j(0.006), y, z: z + j(0.008), ry: turn() }); };
      sodaRow(-1.58, y2, -11.68); sodaRow(0.78, y1, -10.88); sodaRow(-1.25, y1, -10.88); sodaRow(1.46, y0, -10.7);
      many('w3soda', soda[0], world, 0.22);                                                        // red
      many('w3soda', soda[1], world, 0.22, hued(112));                                             // green
      many('w3soda', soda[2], world, 0.22, hued(26));                                              // orange
      many('w3water', rows(0.86, [-10.34, -10.43], [-0.045, 0.045]), world, 0.21);
      many('w3kratip', [{ x: -0.78, y: y0, z: -10.36, ry: 0.4 }, { x: -0.7, y: y0, z: -10.5, ry: 2.0 }, { x: -0.8, y: y0, z: -10.62, ry: 4.1 },
                        { x: -1.76, y: y2, z: -11.7, ry: 1.1 }, { x: -0.12, y: y1, z: -10.9, ry: 3.0 }, { x: -0.24, y: y1, z: -10.98, ry: 5.2 }], world, 0.14);
      many('w3chicken', [{ x: 1.6, y: y0, z: -10.42, ry: 0.5 }], world, 0.3);
      many('w3coconut', [{ x: -1.5, y: y0, z: -10.36, ry: 0.3 }, { x: -1.44, y: y0, z: -10.6, ry: 2.6 }, { x: 0.36, y: y1, z: zm + 0.3, ry: 1.2 }], world, 0.19);
      many('w3smallbaisri', [{ x: -2.05, y: y2, z: -11.86, ry: 0.6 }, { x: -1.18, y: y1, z: -11.3, ry: 2.4 }], world, 0.38);
      /* the clay pot of sand on the gravel before the tables, where the spent sticks go (photograph 10) */
      many('w3claypot', [{ x: 0.85, y: 0, z: -9.68, ry: 0.7 }], world, 0.32);
      solidBox(0.5, 0.7, 0.5, 0.85, 0.35, -9.68);
      namesSheet();
    }
    /* THE SHEET ON THE WHEEL (photographs 4, 9, 10): a printed list clipped to the great bai sri's left side. In the
       photographs it is a list of names: nobody's name is copied (the repository is public, and they are real people),
       so it is drawn as what a phone sees of it at that distance, rows of grey that cannot be read (words drawn into
       the world are art: v14.5). A sheet of paper is a flat thing: this is its real shape, not a stand-in */
    function namesSheet() {
      const [c, x] = cnv(256); c.height = 362;
      x.fillStyle = '#f4f3ee'; x.fillRect(0, 0, 256, 362);
      x.fillStyle = '#3d5a86'; x.fillRect(18, 16, 220, 15);                                      // its heading: one bar
      const r = rng(5512);
      for (let i = 0; i < 24; i++) { const y = 40 + i * 12.6;
        x.fillStyle = i % 2 ? '#e3e6ec' : '#f4f3ee'; x.fillRect(18, y - 1.5, 220, 12.6);         // ruled rows, shaded in turn
        x.fillStyle = '#5a5d66'; x.fillRect(22, y + 2.5, 9, 5);                                    // a number
        x.fillStyle = '#44464e'; let px = 40; for (let w = 0, n = 2 + Math.floor(r() * 3); w < n; w++) { const len = 14 + r() * 30; x.fillRect(px, y + 2.5, len, 5); px += len + 5; } }
      const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.297, 0.42), M({ map: t, roughness: 0.9, side: THREE.DoubleSide }));
      m.position.set(WHEEL.x - 0.37, TABLES.tops[2] + 0.7, WHEEL.z + 0.2); m.rotation.set(-0.12, 0.1, 0.17, 'YXZ');
      world.add(m); owned.push(m);
    }

    /* a plain folding table (a white top on blue steel legs: photographs 11, 12). A stand-in drawn in code until its
       model lands: it is furniture nobody looks at, under a dozen bai sri */
    const mBlueLeg = M({ color: 0x2b55a8, roughness: 0.5, metalness: 0.3 }), mTop = M({ color: 0xecebe6, roughness: 0.6 });
    function foldTable(x, z, ry, w = 1.8, d = 0.75, h = 0.75) {
      box(mTop, x, h - 0.02, z, w, 0.04, d, ry);
      const c = Math.cos(ry), s = Math.sin(ry);
      for (const [lx, lz] of [[-w / 2 + 0.08, -d / 2 + 0.08], [w / 2 - 0.08, -d / 2 + 0.08], [w / 2 - 0.08, d / 2 - 0.08], [-w / 2 + 0.08, d / 2 - 0.08]])
        post(mBlueLeg, x + lx * c + lz * s, z - lx * s + lz * c, 0.016, 0, h - 0.04, 6);
      solidBox(w + 0.1, 1.4, d + 0.1, x, 0.7, z, ry);
      return h;
    }
    const TON_TABLE = { x: -6.1, z: 8.3, ry: 0.0 }, WEST_TABLE = { x: -7.2, z: -6.5, ry: Math.PI / 2 };
    function buildBaiSriTables() {
      const rnd = rng(2611);
      const rows = (T0, n, key, size, own = -1) => {
        const h = foldTable(T0.x, T0.z, T0.ry), c = Math.cos(T0.ry), s = Math.sin(T0.ry), L = [];
        for (let i = 0; i < n; i++) { const lx = -0.72 + (i % (n / 2)) * (1.44 / (n / 2 - 1)), lz = i < n / 2 ? -0.17 : 0.18;
          L.push({ x: T0.x + lx * c + lz * s, y: h, z: T0.z - lx * s + lz * c, ry: rnd() * 6.28, s: size }); }
        many(key, L.filter((_, i) => i !== own), world, 0.6);
        return L;
      };
      stageList.tonBai = rows(TON_TABLE, 8, 'w3baisri', 0.85, 7)[7];           // Ton's group's, at the way in: one of them is his (the corner by Ton is his own: a thing by itself, c_zfx.js)
      rows(WEST_TABLE, 10, 'w3pewter', 1);                                     // the table by the west tents (photographs 11, 12)
    }
    const stageList = {};

    /* ================================================================ THE TENTS, AND WHAT IS UNDER THEM */
    const mCarpet = surf('carpet', { tile: [2.4, 1.6], clamp: true, roughness: 0.95 });
    const mMat = surf('mat', { tile: 1.1, mirror: 'uv', roughness: 0.9 });
    const mStripe = surf('mat', { tile: 0.8, mirror: 'uv', tint: 0xc8d8ff, roughness: 0.9 });
    /* (the turquoise mat with round flowers that lies by the hermit's sofa: photograph 12. One picture, one mat) */
    const mBlueMat = surf('bluemat', { tile: [1.9, 1.26], clamp: true, roughness: 0.92 });
    /* a rug or a mat lying on the turf: its long side `w` along its own x, turned ry */
    function rug(mat, x, z, w, d, ry, y = 0.007) {
      const c = Math.cos(ry), s = Math.sin(ry), P = (lx, lz) => [x + lx * c + lz * s, y, z - lx * s + lz * c];
      quad(mat, P(-w / 2, d / 2), P(w / 2, d / 2), P(w / 2, -d / 2), P(-w / 2, -d / 2));
    }
    function buildTents() {
      const opts = { valance: 0xf4f4f0, swagCols: [0x1ca548, 0xf4f4f0] };
      for (const T0 of [TENT_W1, TENT_W2, TENT_E]) { const C = tent(T0.x, T0.z, opts); for (const [x, z] of C) solidBox(0.16, 2.2, 0.16, x, 1.1, z); }
      /* west tent 1: the hermit in brown and the master in red on pale green sofas, facing east (a third sofa stands
         empty: the second master in white sits with Grandmaster Pho, photographs 1 and 5); straw mats and a striped
         mat before them */
      rug(mMat, -8.1, -1.0, 3.6, 1.8, Math.PI / 2); rug(mStripe, -7.0, -0.3, 1.9, 0.9, Math.PI / 2, 0.009);
      many('w3sofa', [{ x: -10.25, y: 0, z: -2.2, ry: Math.PI / 2 }, { x: -10.25, y: 0, z: -0.95, ry: Math.PI / 2 }, { x: -10.25, y: 0, z: 0.3, ry: Math.PI / 2 }], world, 0.9);
      solidBox(1.0, 1.4, 3.9, -10.3, 0.7, -0.95);
      many('w3petalsteel', [{ x: -9.1, y: 0, z: -1.6, ry: 0 }], world, 0.3);
      /* (12 Nov, the plan's lists read against the build: its "blue patterned mat" and "the small real things on the low
         tables: glasses, a roll of tissue" were never made. Photograph 12: a turquoise mat with round flowers lies by
         the hermit's sofa and under its end; a bottle of water and a glass of red soda stand by his bowl of petals) */
      rug(mBlueMat, -9.92, -2.6, 1.9, 1.26, 0, 0.0085);
      many('w3glass', [{ x: -9.32, y: 0.008, z: -1.92, ry: 0.6 }], world, 0.15);
      many('w3water', [{ x: -9.46, y: 0.008, z: -1.74, ry: 2.2 }], world, 0.21);
      /* (v26.2 debug: at (-7.0, 1.0) it stood on the tent's corner pole, which went up through it: Chad's picture, measured.
         Along the tent's open front now, 0.74 m from the pole, clear of those who kneel there at the blessing and of the
         stack of rolled mats ending A lays south of it; and a thing he walks round) */
      many('w3purple', [{ x: -6.75, y: 0, z: 0.3, ry: 1.0 }], world, 1.1); solidBox(0.62, 1.4, 0.62, -6.75, 0.7, 0.3);
      /* west tent 2: the hermit in the yellow shawl */
      rug(mMat, -8.1, 5.0, 3.2, 1.8, Math.PI / 2);
      many('w3sofa', [{ x: -10.25, y: 0, z: 5.0, ry: Math.PI / 2 }], world, 0.9);
      solidBox(1.0, 1.4, 1.5, -10.3, 0.7, 5.0);
      /* the east tent: the monks' row, the naga staff and the peacock fan, low round trays with coconuts and water */
      rug(mMat, 8.1, -2.0, 3.6, 1.8, Math.PI / 2);
      many('w3chair', MONKS.zs.map(z => ({ x: MONKS.chair, y: 0, z, ry: -Math.PI / 2, s: MONKS.s })), world, 1.28);   // (a tall carved armchair, drawn at 1.28 m: its seat 0.466 m up)
      /* (one blocker for the row, as it was: from the sitters' knees, half a metre ahead of their spots, to the chairs' backs) */
      { const x0 = MONKS.x - 0.5, x1 = MONKS.chair + MONKS.half; solidBox(x1 - x0, 1.4, 3.6, (x0 + x1) / 2, 0.7, -2.0); }
      many('w3khantok', [{ x: 9.2, y: 0, z: -2.6, ry: 0.4 }, { x: 9.2, y: 0, z: -1.2, ry: 1.9 }], world, 0.25);
      stand('w3nagastaff', 10.55, 0, -3.75, 0.3);
      /* (the fan 4 cm clear of the third monk's chair: at z -0.15 its grille's edge stood in the chair's back corner, v26.2) */
      stand('w3fan', 10.5, 0.02, -0.05, -1.2);
      /* THE CHIEF CANOPY (photographs 1, 5, 6): a dark top, a valance of gold and lime in swags, one pole wrapped in
         puffs of lime cloth; maroon carpets deep in petals; his bench, a carved chair, a low dark table */
      /* (its drapes are deep: photographs 5 and 6 are taken under them, and what fills their top is swags of lime, gold
         and orange satin, not the dark cloth over them) */
      /* (v26.8, Chad, 13 Nov 2026: "when grandmaster pho stands up to look at the player for the first time ... the cover
         sheet of the tent's top covers grandmaster pho's face". Its swags hung to 1.58 m at their middles, a standing man's
         face: from where he waits in line the swag across the canopy's front hid Grandmaster Pho's head from the neck up,
         and the lens narrowed onto the swag. Photograph 6 has them over the head of the master who stands under them, the
         lowest at about 1.85 m: so here, ends 0.25 m under the eave and middles 0.45, where they were 0.36 and 0.72) */
      const C = tent(CHIEF.x, CHIEF.z, { w: CHIEF.w, eave: CHIEF.eave, peak: CHIEF.peak, ry: CHIEF.ry, roof: satinRoof(0x2c4632, 0x1d2c22), valance: 0xf2c63c, wide: true, band: 0.4,
        swags: 3, swagCols: [0xb6d62e, 0xe2a61a, 0xf08a1c], swagDepth: 0.56, swagDrop: 0.2, swagStep: 1 });
      for (const [x, z] of C) solidBox(0.16, 2.2, 0.16, x, 1.1, z);
      /* THE LIME POLE (photographs 1, 5, 6): the canopy's front right pole, the one before the bench's right hand, wrapped
         from the ground to the eave in seven gathered tiers of lime cloth, each wider than it is tall and a little
         narrower than the one under it. The model is one puff of white satin (0.75 m tall, 0.52 across): each is drawn
         wider and pressed down to 0.46 m about its own foot, and tinted */
      /* (v26.2 debug: seven tiers 0.46 m tall on a rise of 0.31 reached 2.33 m, through the gold valance and the swags at
         the canopy's corner (measured: tools/probes/clipscan.mjs). Seven tiers 0.40 m tall on a rise of 0.245 end at
         1.88 m, under the valance, still overlapping so no pole shows between) */
      { const [px, pz] = C[0], tiers = [0, 1, 2, 3, 4, 5, 6].map(k => ({ x: px, y: 0.01 + k * 0.245, z: pz, ry: k * 1.9, s: 1.22 - k * 0.04 }));
        many('w3puff', tiers, world, 0.75, (made) => { const m4 = new THREE.Matrix4(), sq = new THREE.Matrix4();
          for (const im of made) { im.material.color.set(0xa6d82a);
            tiers.forEach((t, i) => { im.getMatrixAt(i, m4);
              sq.makeTranslation(0, t.y, 0).multiply(m4.clone().makeScale(1, 0.40 / (0.75 * t.s), 1)).multiply(new THREE.Matrix4().makeTranslation(0, -t.y, 0));
              im.setMatrixAt(i, sq.multiply(m4)); });
            im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); } }); }
      /* his bench (brown hardwood: the model came lacquer red, its hue turned and darkened here), drawn 2.05 m long for
         two; the low table at his right hand's front with a bai sri set down on it; a carved chair
         beyond it; maroon carpets before the bench where people kneel; purple flowers at both ends */
      const BA = (a, b) => benchAt(a, b), along = BENCH.ry + Math.PI / 2;
      { const [x1, z1] = BA(0.15, 1.95), [x2, z2] = BA(-1.95, 1.8); rug(mCarpet, x1, z1, 2.4, 1.6, along); rug(mCarpet, x2, z2, 2.4, 1.6, along + 0.07, 0.009); }
      /* (v26.17, the last round's phone pictures: seen low along its seat, as ending C's turn passes it, the seat read
         WHITE: the generated bench's varnish (its roughness map's median 0.38) under the props' reflection lift (3) gave
         back the sky, tripled. Photographed at four finishes in that look and from above: the lift alone at 1.5 left it
         pale; a rougher finish read as wood in both, so the bench has one (its roughness 1.7 times its map's, 0.65 at the
         median), the v25.5 law for a dark generated body, and keeps the lift every prop has) */
      stand('w3bench', BENCH.x, 0, BENCH.z, BENCH.ry, { s: 1.1, done: (m) => { m.scale.x *= 1.24; m.traverse(q => { if (q.isMesh) { hueTurn(q.material, 17); q.material.color.multiplyScalar(0.72); q.material.roughness = 1.7; } }); } });
      solidBox(2.2, 1.4, 0.8, BENCH.x, 0.7, BENCH.z, BENCH.ry);
      { const [x, z] = BA(2.25, -0.05); stand('w3chair', x, 0, z, BENCH.ry - 0.25, { s: 1.11 }); solidBox(0.9, 1.4, 0.9, x, 0.7, z, BENCH.ry); }
      /* (v26.2 debug, measured by tools/probes/clipscan.mjs: the low table, a metre square at (1.05, 1.1), stood in the lime
         pole's lowest puffs, under Grandmaster Pho's right foot and in the knee of the young man who kneels before him (and
         his bai sri, set on it at the last, stood in its glass). Drawn 0.7 m square now, a little to his right, every one of
         them 15 cm or more clear; and what stands on it is laid out on its smaller top, the bai sri's place left free) */
      const TB = BA(1.2, 0.95);
      stand('w3lowtable', TB[0], 0, TB[1], BENCH.ry + 0.12, { done: (m) => { m.scale.x *= 0.7; m.scale.z *= 0.7; } }); solidBox(0.74, 1.0, 0.74, TB[0], 0.5, TB[1], BENCH.ry);
      /* (v26.8: the two golden bowls of petals, one on this table and one on the carpet by his foot, taken out at Chad's
         word: "Actually is it even necessary to have this petal bowl? Or just remove it from the game", and his pick,
         "Remove it". The steel bowl under the west tent stays: photograph 11) */
      { const [wx, wz] = BA(1.38, 0.78);
        many('w3pewter', [{ x: wx, y: 0.38, z: wz, ry: 0.8 }], world, 0.5); }
      { const [gx, gz] = BA(0.95, 1.2), [tx, tz] = BA(1.12, 1.22); many('w3glass', [{ x: gx, y: 0.38, z: gz, ry: 1.3 }], world, 0.15); many('w3tissue', [{ x: tx, y: 0.38, z: tz, ry: 0.4 }], world, 0.11); }
      { const [ax, az] = BA(-1.55, 0.15), [cx2, cz2] = BA(2.95, 0.7); many('w3purple', [{ x: ax, y: 0, z: az, ry: 2.0 }, { x: cx2, y: 0, z: cz2, ry: 0.4 }], world, 1.1);
        /* (v26.2 debug: he could walk into the flowers, the lens inside the bouquet: each a thing he walks round) */
        solidBox(0.62, 1.4, 0.62, ax, 0.7, az); solidBox(0.62, 1.4, 0.62, cx2, 0.7, cz2); }
    }

    /* ================================================================ THE BANNERS, THE POLE, THE FLAGS (photographs 8, 10)
       Long banners of cloth in tiers on tall bamboo: fourteen in a row behind the tables, four along the west side; six
       colours. Each is one picture of a tiered banner (white, cut out) crossed with itself and tinted, hung from the tip
       of its pole; they turn a little in the wind (frame: windTick). */
    const BANNER = { w: 0.36, h: 3.2, top: 4.85 };
    const BCOL = { white: 0xf4f2ec, yellow: 0xf3c11c, red: 0xd9323a, purple: 0x8e52cc, pink: 0xf08cb6, green: 0x62bd72 };
    const banners = { im: null, list: [] };
    function buildBanners() {
      const order = ['white', 'yellow', 'red', 'white', 'purple', 'yellow', 'pink', 'red', 'white', 'purple', 'pink', 'yellow', 'green', 'white'];
      const mBamboo = M({ color: 0x9a8a5c, roughness: 0.8 });
      const rnd = rng(8104);
      const put = (x, z, col, lean) => {
        const tipX = x + Math.sin(lean) * 0.5, tipZ = z + Math.cos(lean) * 0.5;
        bar(mBamboo, [x, 0, z], [x + Math.sin(lean) * 0.12, 4.2, z + Math.cos(lean) * 0.12], 0.028, 6);
        bar(mBamboo, [x + Math.sin(lean) * 0.12, 4.2, z + Math.cos(lean) * 0.12], [tipX, BANNER.top + 0.12, tipZ], 0.02, 6);
        banners.list.push({ x: tipX, y: BANNER.top, z: tipZ, col, ph: rnd() * 6.28, ry: rnd() * 3.14, k: 0.7 + rnd() * 0.6 });
      };
      /* (v26.2 debug, measured by tools/probes/clipscan.mjs and seen in Chad's pictures of 13 Nov 2026: the row behind the
         tables stood under the parasol's rim (and its west end under the open shed's roof); the west row's first hung
         through the shed's roof and beams on its bamboo, its last through the west tent's eave. The row stands 0.8 m
         further back; the west row between the shed and the first tent, and one between the two tents) */
      order.forEach((c, i) => put(-11 + i * (22 / 13), -15.3 + (rnd() - 0.5) * 0.5, c, 0.2 + rnd() * 0.5));
      [['pink', -6.9], ['white', -5.6], ['yellow', -4.3], ['red', 2.0]].forEach(([c, z]) => put(-11.5 + (rnd() - 0.5) * 0.3, z, c, 1.4 + rnd() * 0.4));
      /* EACH IS ONE CLOTH, hanging DOWN from its own origin (so a turn about the origin is a swing from the tip), turned to
         face the middle of the ground (v26.2 debug: the picture crossed with itself read as a square pillar close by, and
         from far off as a red or yellow block: Chad's pictures) */
      for (const b of banners.list) b.ry = Math.atan2(0 - b.x, 1.5 - b.z) + (b.ry - Math.PI / 2) * 0.25;
      const g = new THREE.BufferGeometry(), w = BANNER.w / 2, h = BANNER.h, P = [], U = [], N = [];
      for (const [ax, az] of [[1, 0]]) {
        const v = [[-w * ax, 0, -w * az, 0, 0], [w * ax, 0, w * az, 1, 0], [w * ax, -h, w * az, 1, 1], [-w * ax, -h, -w * az, 0, 1]];
        for (const k of [0, 2, 1, 0, 3, 2]) { P.push(v[k][0], v[k][1], v[k][2]); U.push(v[k][3], v[k][4]); N.push(az, 0, ax); }
      }
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
      const mBan = M({ color: 0xffffff, roughness: 0.85, alphaTest: 0.5, side: THREE.DoubleSide });
      surfLoad('banner').then(t0 => { if (!t0 || !alive) return; const t = t0.clone(); t.needsUpdate = true; madeTex.push(t);
        t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; mBan.map = t; mBan.needsUpdate = true; });   // (v 0 at the tip: the picture's first row, its top)
      const im = new THREE.InstancedMesh(g, mBan, banners.list.length);
      const col = new THREE.Color();
      banners.list.forEach((b, i) => im.setColorAt(i, col.set(BCOL[b.col])));
      im.instanceColor.needsUpdate = true; im.frustumCulled = false;
      world.add(im); owned.push(im); banners.im = im;
      windTick(0);
    }
    const _wm = new THREE.Matrix4(), _wq = new THREE.Quaternion(), _we = new THREE.Euler(), _wp = new THREE.Vector3(), _ws = new THREE.Vector3(1, 1, 1);
    /* THE WIND (the plan's §3.7): the banners swing from their tips and turn a little. t is the clock that is running:
       the film's in a film (so a seek lands on the same picture, v6.4), the wall's in play */
    function windTick(t) {
      const im = banners.im; if (!im) return;
      /* (NOGARB: the same body in a plain loop, in the same order, where forEach was handed a new closure each frame) */
      if (NOGARB) { const L = banners.list; for (let i = 0; i < L.length; i++) windOne(im, t, L[i], i); }
      else banners.list.forEach((b, i) => windOne(im, t, b, i));
      im.instanceMatrix.needsUpdate = true;
    }
    function windOne(im, t, b, i) {
      const a = Math.sin(t * 0.9 * b.k + b.ph), c = Math.sin(t * 0.53 * b.k + b.ph * 1.7);
      _we.set(0.045 * a + 0.02, b.ry + 0.5 * c, 0.035 * c, 'YXZ'); _wq.setFromEuler(_we);
      im.setMatrixAt(i, _wm.compose(_wp.set(b.x, b.y, b.z), _wq, _ws));
    }
    /* the pole wrapped in tiers of coloured satin, and the strings of small flags that run from its top (photograph 8) */
    const TOP = [POLE.x, POLE.h - 0.25, POLE.z];
    function buildPole() {
      const mPole = M({ color: 0x8c8474, roughness: 0.7 });
      post(mPole, POLE.x, POLE.z, 0.05, 0, POLE.h, 8, 0.035);
      const puff = (y, hh, r, hex) => {
        const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push(new THREE.Vector2(0.05 + r * Math.pow(Math.sin(k * Math.PI), 0.6), k * hh)); }
        geo(satin(hex), new THREE.LatheGeometry(pts, 14), _gm.makeTranslation(POLE.x, y, POLE.z), 2.0, hh / 0.7);
      };
      /* from the top down, as photograph 10 shows it: teal, pink-white, yellow, yellow, red; then plainer ones below */
      puff(9.15, 0.75, 0.2, 0x16a698); puff(8.45, 0.72, 0.27, 0xf6dfe6); puff(7.8, 0.66, 0.3, 0xf5c81c); puff(7.2, 0.62, 0.29, 0xf2b616); puff(6.35, 0.86, 0.33, 0xd72a34);
      /* the strings: from the pole's top out to the trees, the tents, the hall and the sheds */
      /* (v26.2 debug: each string tied to a real thing. Two ran into the trees' crowns, their flags among the leaves, and one
         onto the shed's roof, its last flags through the tin (Chad's pictures; measured). They end now where each first
         meets its tree's leaves (tools/probes/stringend.mjs), on the tents' and the chief canopy's peaks, the two
         loudspeaker poles' tops, the shed's gable end, the hall's gable and the grey building's fascia) */
      const ends = [[-20.5, 6.9, -1.5], [14.25, 6.25, -16.35], [-9, 3.4, -1], [9, 3.4, -2], [5.47, 3.15, 9.85], [-9, 3.4, 5], [-9.7, 3.75, -9.35], [10.7, 3.75, -8.1], [0, 6.8, -20], [-13.25, 3.75, -7.45], [3, 4.15, 12.32], [-5, 4.15, 12.32]];
      const fl = [], lineP = [], rnd = rng(4410), FLAGS = [0x2fa64a, 0xf2c21c, 0x2f6fd0, 0xf07a1c, 0xf4f2ec, 0xe8528c];
      ends.forEach((e, si) => {
        const len = Math.hypot(e[0] - TOP[0], e[1] - TOP[1], e[2] - TOP[2]), n = Math.floor(len / 0.62), sag = len * 0.07;
        let prev = TOP;
        for (let i = 1; i <= n; i++) {
          const k = i / n, p = [lp(TOP[0], e[0], k), lp(TOP[1], e[1], k) - Math.sin(k * Math.PI) * sag, lp(TOP[2], e[2], k)];
          lineP.push(prev[0], prev[1], prev[2], p[0], p[1], p[2]); prev = p;
          if (i < n) fl.push({ p, ry: Math.atan2(e[0] - TOP[0], e[2] - TOP[2]) + Math.PI / 2 + (rnd() - 0.5) * 0.5, c: FLAGS[(i + si) % FLAGS.length], rz: (rnd() - 0.5) * 0.5 });
        }
      });
      const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lineP, 3));
      const ln = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x4a463e })); mats.push(ln.material); world.add(ln); owned.push(ln);
      const tg = new THREE.BufferGeometry();
      tg.setAttribute('position', new THREE.Float32BufferAttribute([-0.085, 0, 0, 0.085, 0, 0, 0, -0.24, 0], 3));
      tg.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
      const fm = M({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide });
      const fi = new THREE.InstancedMesh(tg, fm, fl.length), col = new THREE.Color();
      fl.forEach((f, i) => { _we.set(0, f.ry, f.rz, 'YXZ'); _wq.setFromEuler(_we); fi.setMatrixAt(i, _wm.compose(_wp.set(f.p[0], f.p[1], f.p[2]), _wq, _ws)); fi.setColorAt(i, col.set(f.c)); });
      fi.instanceMatrix.needsUpdate = true; fi.instanceColor.needsUpdate = true; fi.frustumCulled = false; world.add(fi); owned.push(fi);
      /* the power lines across the sky (photographs 8, 10), on two concrete poles beyond the ground */
      const wp = [];
      for (const dy of [0, 0.35, 0.7]) { const a = [15, 7.6 + dy, -24], b = [-20, 7.2 + dy, 17]; let pv = a;
        for (let i = 1; i <= 16; i++) { const k = i / 16, p = [lp(a[0], b[0], k), lp(a[1], b[1], k) - Math.sin(k * Math.PI) * 0.9, lp(a[2], b[2], k)]; wp.push(pv[0], pv[1], pv[2], p[0], p[1], p[2]); pv = p; } }
      const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3));
      const wl = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x23211f })); mats.push(wl.material); world.add(wl); owned.push(wl);
      post(mConcrete, 15, -24, 0.14, 0, 8.6, 8, 0.1); post(mConcrete, -20, 17, 0.14, 0, 8.2, 8, 0.1);
    }

    /* ================================================================ THE TREES
       Real models (v24.20: no tree is built in code): the rain tree and the mango of this episode's first chapter, the
       same countryside's trees (declared: reuseInEpisode). Far off, the line of trees is his kind of country's, a
       picture cut out and laid round the ground on a ring. */
    const TREES = [
      /* (the two that stand over the turf are the fuller level of each, whose crowns are leaves: the lighter level's are
         shards from close by, which is what Chad saw in chapter 1's yard at v24.27) */
      /* (v26.2 debug, Chad's pictures of 13 Nov 2026 and tools/probes/clipscan.mjs: the huge tree's trunk went up through the
         lower shed roof behind the west tents; the mango stood inside the red plank building behind the chief canopy, its
         crown through both roofs; the north-east tree's crown took in a power pole, the wires and a banner; and the four
         crowns met the groves' palms. Each stands now where its crown, at every height, clears every roof, wall, pole,
         wire, banner and other crown by 0.3 m (masters/v26.2/trees: the crowns measured from the files,
         tools/probes/treeprofile.mjs, and the nearest such place solved for each, the four first) */
      { key: 'e4raintreehd', x: -21.15, z: -1.1, h: 13.5, ry: 0.4 },     // the huge tree west of the turf (photograph 10)
      { key: 'e4mangohd', x: 13.75, z: 20.6, h: 9.5, ry: 2.1 },        // the tree behind the chief canopy's buildings
      { key: 'e4raintreehd', x: 23.4, z: -17.75, h: 10.5, ry: 3.0 },    // north-east (photograph 8)
      /* (v26.2 debug: this one at its fuller level too. Ending B looks up past the chief canopy into its crown from
         12 m, and the light file's crown, its leaves remeshed into big flat shards (v24.27), read there as crumpled foil.
         Its files are the same tree; the fuller one is already loaded for the tree over the turf) */
      { key: 'e4mango', x: -13.5, z: 16, h: 8.5, ry: 5.0 }         // south-west, by the way in
    ];
    /* LEAVES ARE NOT FOIL (v26.2 debug, Chad's picture of the tree behind the chief canopy, 13 Nov 2026: its crown shone like
       crumpled foil). The generated trees came with a metal-roughness sheet that reads their leaves as polished and partly
       metal (the v25.5 law for a generated body's paint, applied where it is drawn): metal off, a leaf's rough finish, their
       own colour and relief kept */
    function leafMatte(mt) { for (const m of [].concat(mt)) { if (!m || !('roughness' in m)) continue;
      m.metalnessMap = null; m.metalness = 0; m.roughnessMap = null; m.roughness = 0.88; m.needsUpdate = true; } }
    function buildTrees() {
      for (const T0 of TREES) stand(T0.key, T0.x, 0, T0.z, T0.ry, { h: T0.h, lift: 1, done: (m) => m.traverse(q => { if (q.isMesh) leafMatte(q.material); }) });
      const R = 64, Hh = 20;
      const g = new THREE.CylinderGeometry(R, R, Hh, 56, 1, true);
      const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, uv.getX(k) * 5);
      const mRing = B({ color: SURF.treeline[0], alphaTest: 0.5, side: THREE.BackSide, fog: true, transparent: false });
      surfLoad('treeline').then(t0 => { if (!t0 || !alive) return; const t = t0.clone(); t.needsUpdate = true; madeTex.push(t);
        t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); mRing.map = t; mRing.color.set(0xd8dcd4); mRing.needsUpdate = true; });
      const ring = new THREE.Mesh(g, mRing); ring.position.y = Hh / 2 - 1.2; ring.renderOrder = -5; world.add(ring); owned.push(ring);
      stageList.ring = ring;
      ring.visible = have('w3t_treeline');
    }

    /* ================================================================ PETALS ON THE GROUND
       Marigold petals by the handful lie where they were thrown: before each master's seat on day one; all over the
       turf by the next morning. One small cluster of petals (drawn: a few petals with holes between them) laid flat
       thousands of times, each turned its own way (a seeded scatter). */
    const petalMat = M({ color: 0xffffff, roughness: 0.75, alphaTest: 0.45, side: THREE.DoubleSide, map: tex(makePetals(THREE, cnv)) });
    function petalField(n, seed, where, parent) {
      const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2);
      const im = new THREE.InstancedMesh(g, petalMat, n), rnd = rng(seed), col = new THREE.Color();
      for (let i = 0; i < n; i++) {
        const [x, z] = where(rnd), s = 0.07 + rnd() * 0.07;
        _we.set((rnd() - 0.5) * 0.25, rnd() * 6.283, (rnd() - 0.5) * 0.25, 'YXZ'); _wq.setFromEuler(_we);
        im.setMatrixAt(i, _wm.compose(_wp.set(x, 0.012 + rnd() * 0.01, z), _wq, _ws.set(s, s, s)));
        im.setColorAt(i, col.setHSL(0.105 + rnd() * 0.04, 0.98, 0.5 + rnd() * 0.06, THREE.SRGBColorSpace));   // (said in sRGB: three reads a bare HSL as linear light, and marigold came out cream)
      }
      _ws.set(1, 1, 1);
      im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; im.frustumCulled = false; parent.add(im); owned.push(im);
      return im;
    }
    /* a scatter round a point: thick at its middle, thinning out (two of a stream's numbers averaged) */
    const around = (cx, cz, r) => (rnd) => { const a = rnd() * 6.283, d = r * (rnd() + rnd()) / 2; return [cx + Math.cos(a) * d, cz + Math.sin(a) * d]; };
    const mix = (...fs) => (rnd) => fs[Math.floor(rnd() * fs.length) % fs.length](rnd);
    function buildPetals() {
      /* day one: before the chief bench, before the two west tents and the east one, and at the tables' front */
      petalField(LOW ? 1500 : 2600, 5101, mix(around(5.7, 8.7, 2.6), around(5.7, 8.7, 1.5), around(-7.6, -0.8, 2.2), around(-7.6, 5.0, 1.7), around(7.6, -2.0, 2.0), around(0, -9.3, 2.6)), dayOne);
      /* (and a few at the way in, carried there on people's feet: what his eyes open on. Its own field and its own seed,
         so the field above is the scatter it was) */
      petalField(LOW ? 170 : 300, 5103, around(DATA.spawn.x, 10.6, 2.6), dayOne);
      /* day two: yesterday's petals everywhere, trodden into the turf */
      petalField(LOW ? 6500 : 11000, 5102, mix((rnd) => [TURF.x0 + rnd() * (TURF.x1 - TURF.x0), TURF.z0 + rnd() * (TURF.z1 - TURF.z0)],
        around(5.7, 8.7, 3.2), around(-7.6, -0.8, 2.8), around(7.6, -2.0, 2.6), around(0, -9.3, 3.0), around(0, 1.5, 6)), dayTwo);
    }

    /* ================================================================ PAINTED SHADOW (v9.3, v9.4)
       Nothing on a phone casts a shadow, and a hard sun with no shadows is a ground with nothing standing on it. So the
       shade is painted: one sheet over the whole ground, drawn from what stands on it and where the sun of the look is
       (SUNS), redrawn in the black when the look changes. A thing's shade is its outline at its height, slid along the
       ground away from the sun. */
    const SHADE = { x0: -14, x1: 14, z0: -15, z1: 14, px: 768 };
    const shade = { c: null, x: null, t: null, m: null, look: '' };
    function buildShade() {
      const [c, x] = cnv(SHADE.px); shade.c = c; shade.x = x;
      const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; shade.t = t;
      const m = B({ map: t, transparent: true, depthWrite: false, color: 0xffffff });
      const g = new THREE.PlaneGeometry(SHADE.x1 - SHADE.x0, SHADE.z1 - SHADE.z0); g.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(g, m); mesh.position.set((SHADE.x0 + SHADE.x1) / 2, 0.016, (SHADE.z0 + SHADE.z1) / 2); mesh.renderOrder = 2;
      world.add(mesh); owned.push(mesh); shade.m = mesh;
    }
    function paintShade(look) {
      CLOTHDAY.value = CLOTHSUN[look] || 0;
      if (shade.look === look || !shade.x) return;
      shade.look = look;
      const S0 = SHADE, px = S0.px, sun = SUNS[look];
      shade.x.clearRect(0, 0, px, px);
      if (!sun) { shade.t.needsUpdate = true; return; }                       // night, dusk: no sun's shade
      const sx = -sun[0] / sun[1], sz = -sun[2] / sun[1];                      // how far a point one metre up throws its shade
      const X = (wx) => (wx - S0.x0) / (S0.x1 - S0.x0) * px, Z = (wz) => (wz - S0.z0) / (S0.z1 - S0.z0) * px;
      const long = Math.hypot(sx, sz);
      /* every shape is drawn SOLID on a sheet of its own first, so shade over shade is still one shade; the sheet is
         then laid down once, at the shade's own strength */
      const [cA, x] = cnv(px); x.clearRect(0, 0, px, px);
      x.fillStyle = 'rgb(8,16,10)'; x.strokeStyle = 'rgb(8,16,10)';
      /* a flat outline at height h */
      const poly = (pts, h) => { x.beginPath(); pts.forEach(([wx, wz], i) => { const u = X(wx + sx * h), v = Z(wz + sz * h); if (i) x.lineTo(u, v); else x.moveTo(u, v); }); x.closePath(); x.fill(); };
      /* a standing box: its foot, its top's shade, and the four sides between */
      const boxS = (x0, z0, x1, z1, h) => { const F = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]; poly(F, 0); poly(F, h);
        for (let i = 0; i < 4; i++) { const p = F[i], q = F[(i + 1) % 4]; x.beginPath(); x.moveTo(X(p[0]), Z(p[1])); x.lineTo(X(q[0]), Z(q[1])); x.lineTo(X(q[0] + sx * h), Z(q[1] + sz * h)); x.lineTo(X(p[0] + sx * h), Z(p[1] + sz * h)); x.closePath(); x.fill(); } };
      const tentS = (T0, w, e) => poly(tentCorners(T0.x, T0.z, w, T0.ry || 0), e + 0.3);
      for (const T0 of [TENT_W1, TENT_W2, TENT_E]) tentS(T0, TENT.w + 0.2, TENT.eave);
      tentS(CHIEF, CHIEF.w + 0.2, CHIEF.eave);
      boxS(TABLES.x0, TABLES.z0, TABLES.x1, TABLES.z1, 1.2);
      boxS(TON_TABLE.x - 0.9, TON_TABLE.z - 0.38, TON_TABLE.x + 0.9, TON_TABLE.z + 0.38, 0.75); boxS(WEST_TABLE.x - 0.38, WEST_TABLE.z - 0.9, WEST_TABLE.x + 0.38, WEST_TABLE.z + 0.9, 0.75);
      for (const sxx of [-1, 1]) boxS(sxx * 3.25 - 0.3, -11.3, sxx * 3.25 + 0.3, -10.7, 2.7);
      boxS(HALL.x0 - 1, HALL.z0, HALL.x1 + 1, HALL.z1 + 1, 4.2);
      boxS(HOUSE.x, HOUSE.z0, HOUSE.x + 6, HOUSE.z1, 4.0); boxS(PLANK.x0, PLANK.z, PLANK.x1, PLANK.z + 3, 3.6); boxS(GREY.x0 - 6, GREY.z, GREY.x1, GREY.z + 3, 4.2);
      poly([[SHED.x0 - 0.5, SHED.z0 - 0.5], [SHED.x1 + 0.6, SHED.z0 - 0.5], [SHED.x1 + 0.6, SHED.z1 + 0.5], [SHED.x0 - 0.5, SHED.z1 + 0.5]], 2.9);
      /* each banner: a thin bar of shade from its pole's foot to its tip's */
      x.lineWidth = Math.max(1.5, 0.2 / (S0.x1 - S0.x0) * px);
      for (const b of banners.list) { x.beginPath(); x.moveTo(X(b.x), Z(b.z)); x.lineTo(X(b.x + sx * 4.8), Z(b.z + sz * 4.8)); x.stroke(); }
      /* THE TREES' DAPPLE: each crown a cloud of leaves' shade with the sun coming through between */
      const rnd = rng(7707);
      for (const T0 of TREES) {
        const hh = T0.h * 0.72, r = T0.h * 0.42, cx = T0.x + sx * hh, cz = T0.z + sz * hh;
        for (let i = 0; i < 150; i++) { const an = rnd() * 6.283, d = r * Math.sqrt(rnd()) * 1.05, rr = 0.35 + rnd() * 0.75;
          x.beginPath(); x.ellipse(X(cx + Math.cos(an) * d), Z(cz + Math.sin(an) * d), rr * (1 + long * 0.3) / (S0.x1 - S0.x0) * px, rr / (S0.z1 - S0.z0) * px, Math.atan2(sz, sx), 0, 6.283); x.fill(); }
      }
      /* soften every edge (the sheet drawn at half size and back: a canvas filter is not everywhere), then lay it down
         at the shade's strength: a long low shade is a paler one */
      const [c2, x2] = cnv(px / 2); x2.clearRect(0, 0, px / 2, px / 2); x2.imageSmoothingEnabled = true; x2.drawImage(cA, 0, 0, px / 2, px / 2);
      const out = shade.x; out.imageSmoothingEnabled = true; out.globalAlpha = Math.min(0.5, 0.42 / Math.sqrt(Math.max(1, long)));
      out.drawImage(c2, 0, 0, px, px); out.globalAlpha = 1;
      shade.t.needsUpdate = true;
    }

    /* ================================================================ THE WORLD IS BUILT (every name a builder or a frame
       asks for is declared above: the v21.1 TDZ law) */
    buildGround();
    buildHall();
    buildSurround();
    buildTables();
    buildBaiSriTables();
    buildTents();
    buildBanners();
    buildPole();
    flush();
    buildHallIn(); buildHallWay(); flush(hallIn);          // (v26.18: the hall's inside, a group of its own, drawn from the morning's walk on)
    buildHallLeaf(); flush(hin.leaf);
    dressHallIn(); dressHallThings();
    dressTables(); dressHall();
    buildTrees();
    buildPetals();
    buildShade();
    paintShade('DAY1');
    /* THE SAME SHADE, DRAWN BY THE SUN ITSELF (2 Jan 2027, Chad's R445, R450 and R451: light and shadows alone made better, held against his ten photographs of the ground, whose turf lies in the big soft shade of its trees and tents). The sheet above was painted from each thing's outline; here all that stands on the ground, every leaf of his trees, each tent, table and banner, throws its own shade along the
       same sun (SUNS), once for each of the three hours that have one, soft as far as it falls. Nothing stands elsewhere and nothing is added; the painted sheet stays behind it, and is there again where this is not. Whoever is near throws his own (src/place/who.mjs) */
    if (ctx.props && ctx.props.sun) { let any = 0; for (const key of ['DAY1', 'DAWN', 'AFTERNOON']) { if (!SUNS[key]) continue; const low = Math.hypot(SUNS[key][0], SUNS[key][2]) / SUNS[key][1]; ctx.props.sun(world, { way: SUNS[key], dark: low > 1.6 ? 0.34 : 0.42      /* (under his big trees his own painted shade lies already, and the two together were twice as deep as in his photographs: turf 106 151 54 in the sun, 49 88 42 in the shade) */, tint: 0x0a1410, fog: true, when: () => shade.look === key ? 1 : 0, skip: (o) => o === shade.m,
        on: [{ at: [SHADE.x0, 0, SHADE.z0], u: [SHADE.x1 - SHADE.x0, 0, 0], v: [0, 0, SHADE.z1 - SHADE.z0], px: 2048, soft: low > 1.6 ? 0.34 : 0.22, edge: 0.05 }] }); any++; } if (any) shade.m.visible = false; }

    /* ================================================================ THE SKY: CLOUDS, THE SUN'S GLARE, RAYS (v26.1)
       Chad, 12 Nov 2026: "I think the overall environment can be improved further with much more details ... and i think
       the skybox can be added and improved with much better detail, especially adding clouds, sun, rays, etc." The
       engine's sky is a gradient dome with its sun disc and a thin layer of cloud; over it now, painted (v15.1: no lamp):
       1. CLOUDS: photographic cards (GPT Image at its best, a transparent ground: masters/v26.1/env/refs, looked at over a
          blue before use) stood round the horizon above the line of the trees, each turned to face the middle of the
          ground: a long low bank of fair-weather cumulus in four places, tall and flat ones higher between them, a cluster
          of small ones, and wisps of cirrus higher still. A cloud lit from its upper right is turned round where the sun
          stands on the left of it, so every cloud is lit from the sun's side;
       2. THE SUN'S GLARE: a soft halo and a bright core where the hour's key light comes from, drawn additively and hidden
          by whatever stands before it;
       3. RAYS: shafts of light slanting down through the crowns of the two great trees along the sun's line, each turned
          about its own length to face the lens, breathing a little as leaves move.
       All of it follows the hour (the look, d_play.js `look`, y_stage.js `lit`): white at the late morning, warm at dawn,
       rose at dusk; no rays in the flat light of ending D or after the sun is down; nothing at night or indoors. The sky
       stands where the stage's sky stands (`skyAt`: a film's pocket set has its own). Its far side is inside the far plane
       (160 m) from anywhere on the ground. */
    Object.assign(SURF, { cloudbank: [0xffffff, 'image/webp'], cloudtall: [0xffffff, 'image/webp'], cloudflat: [0xffffff, 'image/webp'],
                          cloudthree: [0xffffff, 'image/webp'], cirrus: [0xffffff, 'image/webp'] });
    const SKY_R = 110;
    /* each card: its azimuth (degrees from north, toward the east), the elevation of its middle and its width (degrees, as
       seen from the middle of the ground), its picture and that picture's height for its width */
    const SKY_CARDS = [
      { az: 15, el: 17, w: 70, key: 'cloudbank', hw: 878 / 2048 }, { az: 105, el: 16, w: 66, key: 'cloudbank', hw: 878 / 2048 },
      { az: 196, el: 17.5, w: 72, key: 'cloudbank', hw: 878 / 2048 }, { az: 287, el: 16.5, w: 68, key: 'cloudbank', hw: 878 / 2048 },
      { az: 62, el: 25, w: 30, key: 'cloudtall', hw: 764 / 1024 }, { az: 248, el: 26, w: 32, key: 'cloudtall', hw: 764 / 1024 },
      { az: 160, el: 29, w: 38, key: 'cloudflat', hw: 579 / 1024 }, { az: 334, el: 28, w: 36, key: 'cloudflat', hw: 579 / 1024 },
      { az: 136, el: 22, w: 22, key: 'cloudthree', hw: 764 / 1024 }, { az: 302, el: 21, w: 24, key: 'cloudthree', hw: 764 / 1024 },
      { az: 38, el: 40, w: 60, key: 'cirrus', hw: 579 / 1024 }, { az: 214, el: 42, w: 58, key: 'cirrus', hw: 579 / 1024 }
    ];
    /* the hour's sky: the clouds' colour and strength, the glare's colour and strength, the rays' strength */
    const SKY_LOOK = {
      DAY1: { cloud: [1, 1, 1, 1], sun: [1, 0.95, 0.84, 1], rays: 0.15 },
      DAWN: { cloud: [1, 0.87, 0.76, 0.95], sun: [1, 0.76, 0.46, 1], rays: 0.17 },
      OPENED: { cloud: [1, 0.9, 0.8, 1], sun: [1, 0.82, 0.55, 1], rays: 0.19 },
      SHUT: { cloud: [0.82, 0.84, 0.88, 0.9], sun: null, rays: 0 },
      AFTERNOON: { cloud: [1, 0.95, 0.86, 1], sun: [1, 0.88, 0.66, 1], rays: 0.13 },
      DUSK: { cloud: [0.96, 0.64, 0.52, 0.85], sun: [1, 0.55, 0.3, 0.75], rays: 0 },
      DUSKOPEN: { cloud: [1, 0.7, 0.56, 0.9], sun: [1, 0.6, 0.34, 0.85], rays: 0 }
    };
    const skyFx = { g: new THREE.Group(), drift: new THREE.Group(), cards: [], halo: null, core: null, burst: null, rays: [], rayMat: null, look: '', dir: new THREE.Vector3(0, 1, 0) };
    /* (v26.8, Chad, 13 Nov 2026: "Have the clouds or sky box move slowly like clouds drifting, without affecting the tree
       background") THE CLOUDS DRIFT: the cards alone turn about the ground's middle, a tenth of a degree a second (a bank
       crosses its own width in about twelve minutes; watched for ten seconds, one degree: a cloud on the move, not one
       sliding). The sun, its glare and rays, the sky's gradient and the ring of trees stand still. On the wind's clock,
       wall time, as the leaves and the rays are (a film cut never moves them) */
    /* (v26.12, Chad, 14 Nov 2026: "the clouds move too slowly": three tenths of a degree a second, three times what it was. A
       bank crosses its own width in about four minutes; watched for ten seconds, three degrees, about thirty pixels of a
       phone held upright: a drift that is seen, where the tenth was a pixel a second and read as still) */
    const DRIFT = 0.3 * Math.PI / 180;
    /* the sun's own rays: thin streaks of light out from its core, of seeded lengths and strengths, each soft along its
       length and across it (a picture drawn once; it turns very slowly, so the streaks are never quite still) */
    function makeSunBurst() {
      const N = 512, [c, x] = cnv(N); x.clearRect(0, 0, N, N); x.globalCompositeOperation = 'lighter';
      const rnd = rng(5309), cx = N / 2;
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * 6.283 + (rnd() - 0.5) * 0.18, len = cx * (0.45 + 0.55 * rnd()), wd = 0.010 + 0.022 * rnd(), k = 0.25 + 0.75 * rnd();
        x.save(); x.translate(cx, cx); x.rotate(a);
        const g = x.createLinearGradient(0, 0, len, 0); g.addColorStop(0, `rgba(255,250,235,${(0.55 * k).toFixed(3)})`); g.addColorStop(0.35, `rgba(255,246,225,${(0.22 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,240,215,0)');
        x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.lineTo(len, -len * wd); x.lineTo(len, len * wd); x.closePath(); x.fill(); x.restore();
      }
      return tex(done(THREE, c, false));
    }
    function makeRay() {
      const [c, x] = cnv(64, 256); x.clearRect(0, 0, 64, 256);
      const img = x.createImageData(64, 256), rnd = rng(9137), streak = [];
      for (let i = 0; i < 64; i++) streak.push(0.75 + 0.25 * rnd());
      for (let v = 0; v < 256; v++) for (let u = 0; u < 64; u++) {
        const k = v / 255, across = (u - 31.5) / 31.5, side = Math.exp(-across * across * 3.2), along = Math.pow(1 - k, 1.6) * c01(k / 0.08);
        const a = 255 * side * along * streak[u], o = (v * 64 + u) * 4; img.data[o] = img.data[o + 1] = img.data[o + 2] = 255; img.data[o + 3] = a; }
      x.putImageData(img, 0, 0);
      return tex(done(THREE, c, false));
    }
    /* THE CLOUDS' PICTURES, DECODED AS THEY ARE (v26.12, Chad, 14 Nov 2026: "the clouds still have very distinct dark edges
       that look weird"). Measured on a phone's picture of the game: across a cloud's outline the light fell to 128-132,
       where the sky beside it stands at 156 and the cloud at 180-200; the same picture laid over that sky's colour by hand
       has no such band (masters/v26.12/make.sh §5). The engine decodes a picture with the browser's default
       (createImageBitmap(blob)), which in Chrome multiplies each pixel's colour by its alpha; a texture made from a bitmap
       is uploaded as it is (WebGL ignores its unpack flags for one), and the material multiplies by the alpha again, so a
       rim pixel at alpha 0.42 was drawn at 0.42 x 0.42 of its colour (predicted 125). Here the clouds are decoded with
       their colour left as it is ('none'), as the material expects. The engine's loader is left alone: it draws every
       chapter's pictures, and a change there is put to Chad, not made in passing (v19.2) */
    const skyTex = new Map();
    function skyLoad(key) {
      const name = 'w3t_' + key;
      if (!skyTex.has(key)) {
        if (!have(name)) { waiting.add(name); skyTex.set(key, Promise.resolve(null)); }
        else skyTex.set(key, assetBytes(name, true)
          .then(bytes => createImageBitmap(new Blob([bytes], { type: SURF[key][1] }), { premultiplyAlpha: 'none' }))
          .then(bmp => { const t = new THREE.Texture(bmp); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
            if (alive) madeTex.push(t); return alive ? t : null; })
          .catch((err) => { console.warn('a cloud picture did not load', name, err); return null; }));
      }
      return skyTex.get(key);
    }
    function buildSky() {
      skyFx.g.name = 'v26.1 sky'; world.add(skyFx.g); owned.push(skyFx.g); skyFx.drift.name = 'v26.8 drifting clouds'; skyFx.g.add(skyFx.drift);
      const d2r = Math.PI / 180, sunAz = Math.atan2(17, -10);                   // (DAY1's key, east-south-east: which side a card is lit from)
      skyFx.sunAz = sunAz;
      for (const C of SKY_CARDS) {
        const az = C.az * d2r, w = 2 * SKY_R * Math.tan(C.w * d2r / 2), h = w * C.hw;
        const m = B({ color: 0xffffff, transparent: true, depthWrite: false, fog: false, opacity: 0 });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
        mesh.position.set(Math.sin(az) * SKY_R, 1.6 + Math.tan(C.el * d2r) * SKY_R, -Math.cos(az) * SKY_R);
        mesh.lookAt(0, mesh.position.y, 0); mesh.renderOrder = -4; mesh.frustumCulled = false; skyFx.drift.add(mesh);
        /* (lit from its upper right in its picture: turned round where the sun is to the left of it as it is looked at) */
        const card = { mesh, m, C, az, flip: Math.sin(sunAz - az) < 0, r: 0.5 * Math.hypot(w, h) };
        skyLoad(C.key).then(t0 => { if (!t0 || !alive) return; const t = t0.clone(); t.needsUpdate = true; madeTex.push(t);
          t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(card.flip ? -1 : 1, -1); t.offset.set(card.flip ? 1 : 0, 1); m.map = t; m.needsUpdate = true; C.ready = true; });
        skyFx.cards.push(card);
      }
      const glow = tex(makeGlow(THREE, cnv));
      const sm = (s) => { const m = new THREE.SpriteMaterial({ map: glow, color: 0xffffff, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: 0 }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.scale.set(s, s, 1); sp.renderOrder = -3; sp.frustumCulled = false; skyFx.g.add(sp); return sp; };
      skyFx.halo = sm(SKY_R * 0.62); skyFx.core = sm(SKY_R * 0.14);
      { const m = new THREE.SpriteMaterial({ map: makeSunBurst(), color: 0xffffff, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: 0 }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.scale.set(SKY_R * 0.95, SKY_R * 0.95, 1); sp.renderOrder = -3; sp.frustumCulled = false; skyFx.g.add(sp); skyFx.burst = sp; }
      /* the rays: under the two great trees' crowns (b_world2.js TREES: the rain tree west of the turf, the mango behind
         the chief canopy), each from a place in the crown, seeded */
      skyFx.rayMat = B({ map: makeRay(), color: 0xfff1d6, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, forceSinglePass: ONEPASS, opacity: 0 });
      const rnd = rng(4129), g0 = new THREE.PlaneGeometry(1, 1); g0.translate(0, -0.5, 0);
      for (const [T0, n] of [[TREES[0], 10], [TREES[1], 6]]) for (let i = 0; i < n; i++) {
        const an = rnd() * 6.283, r = T0.h * (0.12 + 0.3 * Math.sqrt(rnd())), y = T0.h * (0.55 + 0.22 * rnd());
        const mesh = new THREE.Mesh(g0, skyFx.rayMat); mesh.frustumCulled = false; mesh.renderOrder = 3; world.add(mesh); owned.push(mesh);
        skyFx.rays.push({ mesh, at: new THREE.Vector3(T0.x + Math.cos(an) * r, y, T0.z + Math.sin(an) * r), w: 0.3 + 0.6 * rnd(), ph: rnd() * 6.283, f: 0.35 + 0.5 * rnd() });
      }
    }
    const _skC = new THREE.Vector3(), _skX = new THREE.Vector3(), _skV = new THREE.Vector3(), _skZ = new THREE.Vector3(), _skM = new THREE.Matrix4();
    const _cdF = new THREE.Frustum(), _cdPV = new THREE.Matrix4(), _cdS = new THREE.Sphere();
    /* every frame, in play and in a film (d_play.js updateNotes): where the sky stands, the hour's colours when the hour
       changes, and the rays turned to the lens */
    function skyTick(t) {
      const at = FL.sky; skyFx.g.position.set(at ? at.x : 0, 0, at ? at.z : 0);
      const L = SKY_LOOK[lookName] || null;
      if (skyFx.look !== lookName) {
        skyFx.look = lookName;
        const P0 = PRESETS[lookName], k = P0 && P0.key; if (k) skyFx.dir.set(k[2], k[3], k[4]).normalize();
        for (const c of skyFx.cards) { c.m.visible = !!L; if (L) { c.m.color.setRGB(L.cloud[0], L.cloud[1], L.cloud[2]); c.m.opacity = L.cloud[3]; } }
        for (const s of [skyFx.halo, skyFx.core, skyFx.burst]) { s.visible = !!(L && L.sun); if (L && L.sun) { s.material.color.setRGB(L.sun[0], L.sun[1], L.sun[2]); s.position.copy(skyFx.dir).multiplyScalar(SKY_R * 0.98); } }
        skyFx.halo.material.opacity = L && L.sun ? 0.42 * L.sun[3] : 0; skyFx.core.material.opacity = L && L.sun ? 0.9 * L.sun[3] : 0;
        skyFx.burst.material.opacity = L && L.sun ? 0.5 * L.sun[3] : 0;
        skyFx.rayMat.opacity = L ? L.rays : 0;
        for (const r of skyFx.rays) r.mesh.visible = !!(L && L.rays > 0 && skyFx.dir.y > 0.12);
      }
      if (skyFx.burst.visible) skyFx.burst.material.rotation = t * 0.012;
      skyFx.drift.rotation.y = -t * DRIFT;
      /* (v26.12: drifting three times as fast, a card crosses the sun's side in minutes, and one lit from the far side is a
         cloud lit from where no sun is. It is turned round again only while the lens cannot see it, as any change in the
         world is made (v24.12); one not yet loaded takes the side it will be drawn on) */
      _cdF.setFromProjectionMatrix(_cdPV.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      for (const c of skyFx.cards) {
        const want = Math.sin(skyFx.sunAz - (c.az + t * DRIFT)) < 0;
        if (want === c.flip) continue;
        if (!c.m.map) { c.flip = want; continue; }
        c.mesh.getWorldPosition(_cdS.center); _cdS.radius = c.r;
        if (_cdF.intersectsSphere(_cdS)) continue;
        c.flip = want; c.m.map.repeat.x = want ? -1 : 1; c.m.map.offset.x = want ? 1 : 0;
      }
      if (!(L && L.rays > 0 && skyFx.dir.y > 0.12)) return;
      camera.getWorldPosition(_skC);
      const d = skyFx.dir;
      /* (light scattered out of a shaft is seen most looking toward the light and hardly at all looking away: in the first
         photographs a shaft seen with the sun behind him lay across the grey wall as a pale smear) */
      camera.getWorldDirection(_skV); const toward = c01((_skV.dot(d) - 0.25) / 0.6);
      skyFx.rayMat.opacity = L.rays * toward * toward * (3 - 2 * toward);
      for (const r of skyFx.rays) {
        const len = Math.min(16, (r.at.y - 0.05) / d.y);
        _skV.copy(_skC).sub(r.at); _skX.crossVectors(d, _skV); if (_skX.lengthSq() < 1e-8) continue; _skX.normalize(); _skZ.crossVectors(_skX, d);
        _skM.makeBasis(_skX, d, _skZ); r.mesh.quaternion.setFromRotationMatrix(_skM);
        const breathe = 0.72 + 0.28 * Math.sin(t * r.f + r.ph);
        r.mesh.position.copy(r.at); r.mesh.scale.set(r.w * breathe, len, 1);
      }
    }
    buildSky();

    /* ================================================================ THE GROUND'S EDGES FILLED, ITS BUILDINGS FINISHED (v26.1)
       Chad, 12 Nov 2026: "i can find many empty spaces at the peripheral background, and the side buildings all have very
       basic and simple details ... Add more trees, fill out empty spaces, improve the overall environment much further."
       His photograph 10 is a ground ringed by big trees, tin roofs and houses, and from the middle of the game's ground the
       bare earth ran out to the painted ring of trees 64 m away on every side. Now:
       1. GROVES: the trees of this country stood round the ground between 16 and 45 m out, each kind one InstancedMesh a
          part (manyOf): his coconut palms and his banana (reuseInEpisode), the episode's rain tree and mango, a second
          banana and a frangipani made for this chapter (a checked picture on white, then Meshy at its highest settings:
          masters/v26.1/env);
       2. a stilt house of the district out past the way in, its water tank and a motorbike by it; a motorbike and a tank at
          the way in; the compressors of the grey building's cooling on its wall;
       3. THE GREY BUILDING as his photographs 5 and 6 show it: rendered walls with their weather streaks (a picture made
          for it: masters/v26.1/env/refs/render.png, made seamless), the louvred windows in dark frames on concrete sills,
          a plinth, a deep eave in shadow, a dark tin roof with its gable, a fascia, a gutter and its downpipe;
       4. THE RED HOUSE east of the turf finished: its back slope and both gables, a soffit and a fascia under the eave,
          trims, and its windows given open shutters and curtains; the red plank building behind the chief canopy and the
          white building behind the west tents given windows of their own.
       Nothing here stands on ground he can walk (stage.keepIn), so nothing here needs a blocker. */
    const R26 = rng(2611), turn26 = () => R26() * 6.283;
    /* [x, z, height in metres] (east, south). (v26.2 debug: placed again so no crown passes through another, a building,
       the power lines or a pole: Chad's picture of a palm growing up through a rain tree beyond the shed, 13 Nov 2026.
       Each is the nearest place to where it stood that clears all of them at every height: masters/v26.2/trees) */
    const GROVES = {
      /* (his palms at their full level within 32 m of the middle, where the light level's fronds came out soft against
         the sky in the first photographs; at the light level beyond) */
      e4palm1: [[-31.15, -14.45, 13], [-26.2, 15.2, 14.5], [20.95, 11.1, 14], [11, 29.25, 14], [12.25, 37.5, 13]],
      e4palm1far: [[-38.25, -4, 15], [-8.6, -35.2, 14], [9.9, -27.85, 12], [-26.15, 34.75, 13], [-16.7, 23.5, 12]],
      e4palm2: [[-16.4, -17.4, 12.5], [33.95, -12.7, 13.5], [27.9, 14.9, 12.5], [7.15, 22.45, 12], [-8.25, 23.85, 12.5]],
      e4palm2far: [[-35.2, -21.2, 13.5], [7.6, -37.8, 13], [-16, 31, 12.5]],
      e4banana: [[-19.6, -3.8, 4.2], [-19.25, 9.3, 3.8], [-21, 12, 4.4], [-24, -6, 4], [18.25, -11, 4], [16.2, 14.95, 4], [-0.9, 21, 3.8], [-12.35, 21.85, 4.2]],
      w3banana2: [[-20.05, 2.1, 3.6], [-22.5, 7, 3.4], [-26, -1, 3.8], [24, 3, 3.6], [-0.4, 25.5, 3.4], [-26.5, 19.5, 3.8]],
      e4raintree: [[-41.45, 11.65, 12], [-24, -27, 11], [19, -39.5, 12], [34.5, 2, 13], [-3, 36, 12]],
      e4mango: [[-33.55, 25.45, 9], [-2.5, -45.2, 10], [32.05, -29.85, 9.5], [22.5, 24, 9]],
      w3frangipani: [[-4.75, 22.3, 4.4], [3.3, 22.55, 4.6], [14.15, -10.3, 4.2]]
    };
    /* a grove: every copy fitted to its height by the file's own height, its foot on the ground, turned its own seeded way;
       the lift a tree standing alone is given (stand: lift 1) */
    function grove(key, list) {
      if (!list.length) return;
      if (!have(key)) { waiting.add(key); return; }
      const turns = list.map(() => turn26());
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        src.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(src), H0 = Math.max(1e-3, bb.max.y - bb.min.y);
        manyOf(key, list.map(([x, z, h], i) => { const s = h / H0; return { x, y: -bb.min.y * s, z, ry: turns[i], s }; }), world, 1,
          (made) => { for (const im of made) { bronzeLift(im, 1); if (/^e4(raintree|mango)/.test(key)) leafMatte(im.material); } });
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    /* the things by the houses: [key, x, y, z, turn] (a turn of 0 faces the model's own front to the south, +z; the
       compressors' wall plates are behind them, so turned round they hang on the grey wall, 0.3 m up on their brackets;
       v26.2 debug: 3 cm further out, their backs had sunk into the wall's plinth: measured, tools/probes/clipscan.mjs) */
    const EDGE_THINGS = [
      ['w3isanhouse', -24, 0, 26.5, Math.atan2(24, -26.5)],          // its front toward the middle of the ground
      ['w3tank', -19.4, 0, 24.2, 0.6], ['w3scooter', -20.6, 0, 21.4, 2.2],
      ['w3tank', -7.3, 0, 15.6, -1.2], ['w3scooter', -7.9, 0, 13.9, 1.25],
      ['w3aircon', 3.0, 0.3, GREY.z - 0.24, Math.PI], ['w3aircon', 5.4, 0.3, GREY.z - 0.24, Math.PI]
      /* (v26.16, the last round's sweep: the second stood at x -4.75, at the way in itself, his own sandals' row under it:
         the opening opened his eyes over its top, a grey slab at the foot of the frame. On the wall between the windows at
         4.2 and 6.6 now: 0.95 m wide, 3.5 cm clear of either sill, as its twin at 3.0 is) */
    ];
    /* a cloth hung inside a window: soft folds down it, a little lighter at its hem (one picture, every curtain) */
    function makeCurtain() {
      const [c, x] = cnv(64, 128); const g = x.createLinearGradient(0, 0, 64, 0);
      for (let i = 0; i <= 8; i++) { const k = i / 8, f = 0.5 + 0.5 * Math.cos(k * Math.PI * 6); g.addColorStop(k, `rgb(${Math.round(196 + 44 * f)},${Math.round(200 + 40 * f)},${Math.round(204 + 38 * f)})`); }
      x.fillStyle = g; x.fillRect(0, 0, 64, 128);
      x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 116, 64, 12);
      /* (one curtain is about 0.3 m by 1.1 m, and a quad's UVs are metres: the picture spread over one) */
      const t = tex(done(THREE, c, false)); t.wrapS = THREE.RepeatWrapping; t.repeat.set(1 / 0.3, 1 / 1.1); return t;
    }
    /* the shadow a deep eave lays on the wall under it: darkest under the eave, gone 0.8 m down */
    function makeEaveShade() {
      const [c, x] = cnv(4, 64); const g = x.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, 'rgba(18,16,14,0.55)'); g.addColorStop(0.45, 'rgba(18,16,14,0.22)'); g.addColorStop(1, 'rgba(18,16,14,0)');
      x.fillStyle = g; x.fillRect(0, 0, 4, 64);
      return tex(done(THREE, c, false));
    }
    function buildEdges() {
      for (const key of Object.keys(GROVES)) grove(key, GROVES[key]);
      /* (the tank's steel came from the generator fully metal: with nothing round it to reflect it drew black (v11.3). It is
         read as a brushed steel's paint here, its own silver showing, the v25.5 law applied where it is drawn) */
      const steel = (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if ('metalness' in mt) { mt.metalness = 0.35; mt.roughness = 0.55; mt.needsUpdate = true; } });
      for (const [key, x, y, z, ry] of EDGE_THINGS) stand(key, x, y, z, ry, { lift: 1, done: key === 'w3tank' ? steel : null });
      const mAlu = M({ color: 0x4a4f53, roughness: 0.55, metalness: 0.35 }), mSill = M({ color: 0xd2d0c8, roughness: 0.9 });
      const mPlinth = surf('render', { tile: 3, roughness: 0.95, tint: 0x8f8f8a }), mRender = surf('render', { tile: 3, roughness: 0.95 });
      const mTinBrown = surf('tin', { tile: 1.8, roughness: 0.7, side: THREE.DoubleSide, tint: 0x7a5546 });
      const mCurtain = M({ map: makeCurtain(), roughness: 0.9 }), mCurtainRose = M({ map: mCurtain.map, color: 0xf1c9c4, roughness: 0.9 });
      const mSoffit = M({ color: 0xe8e2d4, roughness: 0.9, side: THREE.DoubleSide });
      /* ---- 3. THE GREY BUILDING: its front faces north (the turf), its face at z = GREY.z */
      const zf = GREY.z, gx0 = GREY.x0 - 6, gx1 = GREY.x1;
      for (const x of [6.6, 4.2, 1.8, -0.6, -3.0]) {
        const w = 1.1, h = 1.3, y = 1.95, fr = 0.055, pd = 0.045;
        box(mAlu, x, y + h / 2 + fr / 2, zf - pd / 2, w + 2 * fr, fr, pd); box(mAlu, x, y - h / 2 - fr / 2, zf - pd / 2, w + 2 * fr, fr, pd);
        box(mAlu, x - w / 2 - fr / 2, y, zf - pd / 2, fr, h, pd); box(mAlu, x + w / 2 + fr / 2, y, zf - pd / 2, fr, h, pd);
        box(mAlu, x, y, zf - 0.02, 0.04, h, 0.03);
        box(mSill, x, y - h / 2 - fr - 0.035, zf - 0.075, w + 0.28, 0.07, 0.15);
        box(mRender, x, y + h / 2 + fr + 0.08, zf - 0.012, w + 0.34, 0.14, 0.024);
      }
      box(mPlinth, (gx0 + gx1) / 2, 0.23, zf - 0.016, gx1 - gx0, 0.46, 0.032);
      box(mPlinth, gx0 - 0.016, 0.23, zf + 3, 0.032, 0.46, 6);
      /* its roof: a gable along its length, the north slope over the turf, the eave 0.9 m out */
      const eY = 4.22, rY = 5.95, eZ = zf - 0.9, rZ = zf + 3, bZ = zf + 6.9, rx0 = gx0 - 0.6, rx1 = gx1 + 0.1;
      quad(mTinBrown, [rx1, eY, eZ], [rx0, eY, eZ], [rx0, rY, rZ], [rx1, rY, rZ]);
      quad(mTinBrown, [rx0, eY, bZ], [rx1, eY, bZ], [rx1, rY, rZ], [rx0, rY, rZ]);
      /* its gable ends and its back, the gables up under the roof's own line (4.58 m where the slopes cross the walls) */
      planar(mRender, [[gx0, GREY.h, zf], [gx0, GREY.h, zf + 6], [gx0, 4.58, zf + 6], [gx0, rY - 0.04, rZ], [gx0, 4.58, zf]]);
      planar(mRender, [[gx1, GREY.h, zf + 6], [gx1, GREY.h, zf], [gx1, 4.58, zf], [gx1, rY - 0.04, rZ], [gx1, 4.58, zf + 6]]);
      wall(mRender, gx1, zf + 6, gx1, zf, 0, GREY.h); wall(mRender, gx0, zf + 6, gx1, zf + 6, 0, GREY.h);
      quad(mSoffit, [rx0, eY - 0.06, eZ + 0.02], [rx1, eY - 0.06, eZ + 0.02], [rx1, GREY.h - 0.02, zf - 0.005], [rx0, GREY.h - 0.02, zf - 0.005]);
      box(mWhite, (rx0 + rx1) / 2, eY - 0.08, eZ - 0.02, rx1 - rx0, 0.2, 0.04);
      bar(mAlu, [rx0 + 0.1, eY - 0.2, eZ - 0.09], [rx1, eY - 0.2, eZ - 0.09], 0.055, 8);
      bar(mAlu, [gx0 + 0.25, eY - 0.22, eZ - 0.09], [gx0 + 0.25, eY - 0.6, zf - 0.07], 0.04, 6);
      post(mAlu, gx0 + 0.25, zf - 0.07, 0.04, 0.05, eY - 0.6, 6);
      /* the shadow of that eave on the wall */
      const shadeM = B({ map: makeEaveShade(), transparent: true, depthWrite: false, fog: true });
      const shM = new THREE.Mesh(new THREE.PlaneGeometry(gx1 - gx0, 0.85), shadeM);
      shM.position.set((gx0 + gx1) / 2, GREY.h - 0.425, zf - 0.006); shM.rotation.y = Math.PI; shM.renderOrder = 1; world.add(shM); owned.push(shM);
      /* ---- 4. THE RED HOUSE east of the turf (it faces west, its face at x = HOUSE.x) */
      const Hh = HOUSE, xf = Hh.x, zA = Hh.z0 - 0.6, zB = Hh.z1 + 0.6, ridgeX = Hh.x + 4.5;
      quad(mTin, [ridgeX, Hh.h, zA], [ridgeX, Hh.h, zB], [Hh.x + 9.8, Hh.h - 1.55, zB], [Hh.x + 9.8, Hh.h - 1.55, zA]);
      tri(mRedPlank, [Hh.x + 9, Hh.h - 1.4, Hh.z0], [Hh.x, Hh.h - 1.4, Hh.z0], [ridgeX, Hh.h - 0.06, Hh.z0]);
      tri(mRedPlank, [Hh.x, Hh.h - 1.4, Hh.z1], [Hh.x + 9, Hh.h - 1.4, Hh.z1], [ridgeX, Hh.h - 0.06, Hh.z1]);
      wall(mRedPlank, Hh.x + 9, Hh.z1, Hh.x + 9, Hh.z0, 0, Hh.h - 1.4);
      quad(mSoffit, [Hh.x - 0.78, Hh.h - 1.6, zB], [Hh.x - 0.78, Hh.h - 1.6, zA], [Hh.x, Hh.h - 1.4, zA], [Hh.x, Hh.h - 1.4, zB]);
      box(mWhite, Hh.x - 0.8, Hh.h - 1.64, (zA + zB) / 2, 0.04, 0.2, zB - zA);
      box(mWhite, xf - 0.022, 0.72, (Hh.z0 + Hh.z1) / 2, 0.03, 0.08, Hh.z1 - Hh.z0);
      for (const z of [Hh.z0 + 0.07, Hh.z1 - 0.07]) box(mWhite, xf - 0.022, (0.7 + Hh.h - 1.4) / 2, z, 0.03, Hh.h - 2.1, 0.14);
      for (const [i, z] of [-4.5, -1.5, 1.5, 4.2].entries()) {
        /* two shutters of red planks in white frames, swung open flat against the planks beside the window */
        for (const s of [-1, 1]) {
          const cz = z + s * 0.83;
          box(mRedPlank, xf - 0.05, 2.05, cz, 0.03, 1.08, 0.48);
          for (const dz of [-0.225, 0.225]) box(mWhite, xf - 0.068, 2.05, cz + dz, 0.012, 1.08, 0.035);
          for (const dy of [-0.52, 0.52]) box(mWhite, xf - 0.068, 2.05 + dy, cz, 0.012, 0.04, 0.48);
        }
        /* curtains drawn to each side inside */
        for (const s of [-1, 1]) {
          const m = i % 2 ? mCurtainRose : mCurtain, cz = z + s * 0.33;
          quad(m, [xf - 0.016, 1.52, cz - 0.15], [xf - 0.016, 1.52, cz + 0.15], [xf - 0.016, 2.58, cz + 0.15], [xf - 0.016, 2.58, cz - 0.15]);
        }
      }
      /* the red plank building behind the chief canopy: its window's curtains, the fascia of its eave */
      const P0 = PLANK;
      for (const s of [-1, 1]) quad(mCurtain, [10.8 + s * 0.36 + 0.14, 1.27, P0.z - 0.016], [10.8 + s * 0.36 - 0.14, 1.27, P0.z - 0.016], [10.8 + s * 0.36 - 0.14, 2.43, P0.z - 0.016], [10.8 + s * 0.36 + 0.14, 2.43, P0.z - 0.016]);
      box(mWhite, (P0.x0 - 0.4 + P0.x1 + 2) / 2, 3.47, P0.z - 0.72, P0.x1 + 2 - (P0.x0 - 0.4), 0.17, 0.04);
      /* the white building behind the west tents (photograph 10): its windows, dark glass in black frames */
      const mBlack = M({ color: 0x1b1c1d, roughness: 0.6 }), mGlass = M({ color: 0x23292c, roughness: 0.15, metalness: 0.6 });
      for (const z of [-3.6, 1.9, 7.2]) {
        wall(mGlass, -12.365, z + 0.55, -12.365, z - 0.55, 1.22, 2.12);
        box(mBlack, -12.35, 2.15, z, 0.04, 0.05, 1.2); box(mBlack, -12.35, 1.19, z, 0.04, 0.05, 1.2);
        for (const dz of [-0.575, 0, 0.575]) box(mBlack, -12.35, 1.67, z + dz, 0.04, 0.92, 0.045);
      }
      /* ---- 5. THE WHITE BUILDING BEHIND THE WEST TENTS, MADE WHOLE (v26.18, Chad, 17 Nov 2026, with his picture from the
         ground's south-west corner: "This house is not fully built out, improve it without affecting anything else"). It
         was its front alone (b_world1.js buildSurround: the brick wall facing the turf at x -12.4 from z 9 to -6, its white
         panel, these windows, and over it the tin roof rising west to x -17.5), drawn to be seen from the turf; from that
         corner the eye goes past its south end, and there it stood, one wall on its own under a sheet of roof with the
         earth running on under it. Now its two ends and its back, in its front's own brick with a white panel set in as
         the front's is; a door and a window in the south end, the end he sees, a window in the north end, three at the
         back as at the front; the roof carried 0.35 m past each end (b_world1.js) and given its edges, a board round all
         four. Its front is as it was, but for the 8 cm between the wall's head and the roof, which the eye went through
         into the house, closed in its brick. Nothing here stands on ground he can walk (stage.keepIn) */
      {
        const WX = -12.4, BX = -17.1, ZS = 9, ZN = -6, RZS = 9.35, RZN = -6.35, HV = 0.9, WIN = [1.22, 2.12];
        const roofY = (x) => 2.5 + 0.9 * (-12.2 - x) / 5.3;          // (the tin's own line: 2.5 m at its east eave, 3.4 at x -17.5)
        const headY = (x) => roofY(x) - 0.012;                        // (a wall's head, just under the sheet)
        const mBoard = M({ color: 0x6e4440, roughness: 0.8, side: THREE.DoubleSide });   // (the tin's own red-brown, darker: its edge)
        const mDoor = M({ color: 0x5a3a26, roughness: 0.7 }), mDoorPanel = M({ color: 0x4a2f1f, roughness: 0.7 }), mStep = M({ color: 0xbdb8ad, roughness: 0.95 });
        /* the front's head, closed to the roof */
        wall(mBrick, WX, ZS, WX, ZN, 2.45, headY(WX), 0);
        /* the south end (it faces south), the north end (north) and the back (west), each to the roof's line */
        quad(mBrick, [BX, 0, ZS], [WX, 0, ZS], [WX, headY(WX), ZS], [BX, headY(BX), ZS]);
        quad(mBrick, [WX, 0, ZN], [BX, 0, ZN], [BX, headY(BX), ZN], [WX, headY(WX), ZN]);
        wall(mBrick, BX, ZN, BX, ZS, 0, headY(BX));
        /* their white panels, 2 cm proud and 0.1 m in from each corner, from 0.9 m to 0.15 m under the head, as the front's */
        quad(mWhite, [BX + 0.1, HV, ZS + 0.02], [WX - 0.1, HV, ZS + 0.02], [WX - 0.1, headY(WX - 0.1) - 0.15, ZS + 0.02], [BX + 0.1, headY(BX + 0.1) - 0.15, ZS + 0.02]);
        quad(mWhite, [WX - 0.1, HV, ZN - 0.02], [BX + 0.1, HV, ZN - 0.02], [BX + 0.1, headY(BX + 0.1) - 0.15, ZN - 0.02], [WX - 0.1, headY(WX - 0.1) - 0.15, ZN - 0.02]);
        wall(mWhite, BX - 0.02, ZN + 0.1, BX - 0.02, ZS - 0.1, HV, headY(BX) - 0.15);
        /* the windows, the front's own: dark glass 1.1 by 0.9 m in black frames */
        const winAcross = (cx, z, s) => {                             // (in an end: s +1 faces south, -1 north)
          wall(mGlass, cx - s * 0.55, z + s * 0.035, cx + s * 0.55, z + s * 0.035, WIN[0], WIN[1]);
          box(mBlack, cx, 2.15, z + s * 0.05, 1.2, 0.05, 0.04); box(mBlack, cx, 1.19, z + s * 0.05, 1.2, 0.05, 0.04);
          for (const dx of [-0.575, 0, 0.575]) box(mBlack, cx + dx, 1.67, z + s * 0.05, 0.045, 0.92, 0.04);
        };
        winAcross(-13.75, ZS, 1); winAcross(-14.75, ZN, -1);
        for (const z of [-3.6, 1.9, 7.2]) {
          wall(mGlass, BX - 0.035, z - 0.55, BX - 0.035, z + 0.55, WIN[0], WIN[1]);
          box(mBlack, BX - 0.05, 2.15, z, 0.04, 0.05, 1.2); box(mBlack, BX - 0.05, 1.19, z, 0.04, 0.05, 1.2);
          for (const dz of [-0.575, 0, 0.575]) box(mBlack, BX - 0.05, 1.67, z + dz, 0.04, 0.92, 0.045);
        }
        /* the door, in the south end: a wooden leaf of two panels in a black frame, its handle, a concrete step before it */
        const dc = -15.85, dw = 0.9, dTop = 2.06;
        wall(mDoor, dc - dw / 2, ZS + 0.03, dc + dw / 2, ZS + 0.03, 0.12, dTop);
        box(mDoorPanel, dc, 1.56, ZS + 0.042, 0.62, 0.74, 0.02); box(mDoorPanel, dc, 0.64, ZS + 0.042, 0.62, 0.66, 0.02);
        box(mBlack, dc, dTop + 0.025, ZS + 0.045, dw + 0.1, 0.05, 0.05);
        for (const sx of [-1, 1]) box(mBlack, dc + sx * (dw / 2 + 0.025), (0.12 + dTop) / 2, ZS + 0.045, 0.05, dTop - 0.12, 0.05);
        box(mAlu, dc + 0.34, 1.05, ZS + 0.06, 0.03, 0.14, 0.03);
        box(mStep, dc, 0.06, ZS + 0.22, 1.3, 0.12, 0.42);
        /* the roof's edges: a board along the eave and the high edge, and up each end under the tin */
        box(mBoard, -12.215, 2.455, (RZS + RZN) / 2, 0.03, 0.15, RZS - RZN);
        box(mBoard, -17.515, 3.355, (RZS + RZN) / 2, 0.03, 0.15, RZS - RZN);
        quad(mBoard, [-17.5, 3.28, RZS + 0.01], [-12.2, 2.38, RZS + 0.01], [-12.2, 2.53, RZS + 0.01], [-17.5, 3.43, RZS + 0.01]);
        quad(mBoard, [-12.2, 2.38, RZN - 0.01], [-17.5, 3.28, RZN - 0.01], [-17.5, 3.43, RZN - 0.01], [-12.2, 2.53, RZN - 0.01]);
      }
      flush();
    }
    buildEdges();
    /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)
       Every body here was made for this chapter end to end (a reference on white in an A pose, Meshy at its highest
       settings, its rig with fingers, the library's takes and written ones: masters/v26.0/make.sh §1 to §3), prepped in
       real metres with its feet on the origin and its face along +z. Nobody is a block figure: a person is not drawn at
       all until its model has landed (v21.16).

       A PERSON is a group with the rig cloned into it and one mixer. Its takes all run, each at a weight; `take()` names
       the one that should be full and the rest ease out. A take may hold the body off its own origin (v25.5: measured
       per take, at its first moment), so each is brought back onto the person's spot as its weight rises. In a film a
       person is posed by the film's clock (`pose()`: the take and the moment, absolute, so a seek lands on the same
       picture: v6.4); in play the wall clock runs them.

       ONE SKELETON, SEVERAL SKINS (the tracker's §5 "The levels"). A person's file holds the body drawn from near by;
       `<key>m` and `<key>f` are the same body rebuilt lighter (Meshy's own remesh at 8,000 and 2,500 triangles, the
       rig laid on each by tools/riglod.mjs), and `<key>h` is the generator's own model with every triangle: for the two
       he speaks to face to face, and since v26.4 for the four seated masters and the woman lighting the candles (Chad, 13
       Nov 2026, of the brown hermit drawn from his 30,665-triangle body where he stood over him: "Why is the brown lersi
       so blocky here"; "30k triangles up close should never have been allowed"; and, told what a full body costs a
       phone: "Only the important people like ton, candle lighter female, seated masters, pho, and those that already are
       built this way can retain."). A crowd's driver takes none: its members never draw one.
       Each lighter or fuller skin is bound to the near body's own bones by name, so it
       wears every take and costs no skeleton; which one is drawn is chosen every frame from the lens (and so at a cut
       from the cut's own lens: v24.22), with a little slack so a person standing on a boundary does not flicker. */
    const people = [];
    /* NO SHRUNKEN COPIES OF A GENERATED BODY'S PAINT (v5.11's law, found again on 12 Nov: photographed on a phone's frame,
       every dark head on the turf was speckled white, a child's most of all). A generated body's sheet is hundreds of
       small patches packed edge to edge, each padded into its neighbours: black hair lies flush against white cloth.
       Every shrunken copy of the sheet averages one patch with the next, so a head drawn small is sampled from white
       and black mixed, along every seam of its hair. Plain sampling of the sheet itself never reaches past a texel,
       and the padding makes that texel the patch's own colour. Every body this chapter made (keys e4...), at every
       level; Chad's own models (Grandmaster Pho, the monk) are as he gave them and are not touched. */
    const NOMIP = /^e4/;
    /* v26.1 · A SHEET LAID OUT AGAIN WITH ROOM BETWEEN ITS CHARTS IS DRAWN WITH MIPMAPS (Chad, 12 Nov 2026: the faces
       "absolutely butchered", "really bad" on a 720p phone, "absolutely horrendous" on his own phone). Drawn without them, a
       face with more texels than the phone has pixels was SAMPLED: it sparkled and crawled as anything moved, and a still
       picture hides that. Every level of every body this chapter made is now baked into a sheet with a margin round each
       chart (masters/v26.0/people.sh REPAINT, tools/repaint.py), named `repainted`: such a sheet takes mipmaps and a
       little anisotropy, because averaging it can no longer bleed one chart into the next (v5.11's own answer). A sheet of
       any other name is drawn as it was. */
    /* (and A FACE BAKED ON A SHEET OF ITS OWN, `detail` (v26.3, Ton's: Chad, 13 Nov 2026, "the male character that the player
       keeps talking to, his face is too low res and compressed and blocky looking, improve it"). His full model kept the
       generator's flush charts (the repaint overlapped on its 310,000 triangles), so it was drawn without mipmaps, and from
       where he is talked to his face had three texels a pixel, sampled. His head's charts are baked by Blender into a 2048
       sheet of their own with a gutter round each (tools/rebake.py DETHANDS=0, masters/v26.3/make.sh), 1.6 times the
       texels, so it takes mipmaps as a repainted sheet does. Grandmaster Pho's own `detail` is his and is not touched) */
    /* A POSED VERTEX WITH EACH BONE'S MATRIX MADE ONCE A POSE (v26.11, FASTSKIN: the speed-ups' third, the load's own
       work). three's getVertexPosition multiplies a bone's world matrix by its inverse bind for every weight of every
       vertex it is asked for, and the chapter asks for every vertex of every body, at every moment it measures (the
       feet on the ground, the seats, the shins, the room round a body: several seconds of the load on this box). The
       product is the same sixteen numbers for every vertex of one pose, so it is made once a pose and a bone, by the
       same multiplyMatrices, and every vertex then takes three's own steps with it in the same order: the same base
       position (Mesh's, morphs and all), the same bind, the same weighted sum, the same inverse. `?opt=fastSkin:0` asks
       three every time; the proof reads every vertex of every body both ways (stage.skinProof) */
    const _svI = new THREE.Vector4(), _svW = new THREE.Vector4(), _svB = new THREE.Vector4(), _sv4 = new THREE.Vector4(), _svMats = new WeakMap();
    /* (25 Dec 2026, the older chapters' wait: THE POINT'S NUMBERS READ WHERE THEY LIE. Each of a point's eleven was fetched through three calls and written into a vector to be read out of it again: most of what a landing cost. They are read from the file's own lists now, by the library's own rule for each kind of
       number (skP a point's place, skI its bones, skW their weights), and every sum is the same sum in the same order: the same to the last bit (stage.skinProof; tools/probes/posesame.mjs). A body whose lists are of another kind is asked for as before) */
    const _svK = new WeakMap(); let _svQ = null, _svR = null;
    const skRow = (a, n) => { const D = a && a.isInterleavedBufferAttribute ? a.data : null, A = D ? D.array : a && a.array; if (!A || a.itemSize < n || a.isFloat16BufferAttribute) return null; const m = !a.normalized || A instanceof Float32Array ? 0 : A instanceof Uint8Array ? 255 : A instanceof Uint16Array ? 65535 : A instanceof Int16Array ? 32767 : A instanceof Int8Array ? 127 : -1; return m < 0 ? null : { A, st: D ? D.stride : a.itemSize, at: D ? a.offset : 0, m }; };
    function skRows(q) { const g = q.geometry, t = g.attributes, K = _svK.get(q); if (K && K.p === t.position && K.i === t.skinIndex && K.w === t.skinWeight) return K;
      const P = skRow(t.position, 3), I = skRow(t.skinIndex, 4), W = skRow(t.skinWeight, 4), N = { p: t.position, i: t.skinIndex, w: t.skinWeight, P, I, W, ok: !!(P && I && W && !I.m && W.m !== 32767 && W.m !== 127 && !(g.morphAttributes.position && q.morphTargetInfluences)) }; _svK.set(q, N); return N; }
    const skP = (K, i, c) => { if (!K.ok) return K.p.getComponent(i, c); const P = K.P, v = P.A[P.at + i * P.st + c]; return P.m ? Math.max(v / P.m, -1) : v; }, skI = (K, i, c) => K.ok ? K.I.A[K.I.at + i * K.I.st + c] : K.i.getComponent(i, c), skW = (K, i, c) => { if (!K.ok) return K.w.getComponent(i, c); const W = K.W, v = W.A[W.at + i * W.st + c]; return W.m ? v / W.m : v; };
    function skinMats(q) { _svQ = null;
      const S = q.skeleton, bones = S.bones, inv = S.boneInverses;
      let L = _svMats.get(q); if (!L || L.length !== bones.length) { L = bones.map(() => new THREE.Matrix4()); _svMats.set(q, L); }
      for (let b = 0; b < bones.length; b++) L[b].multiplyMatrices(bones[b].matrixWorld, inv[b]);
      return L;
    }
    function skinVertex(q, i, target, L) {
      if (_svQ !== q) { _svR = skRows(q); _svQ = q; } if (!_svR.ok) return skinAsked(q, i, target, L);
      const K = _svR, P = K.P, W = K.W, PA = P.A, WA = W.A, IA = K.I.A, p = P.at + i * P.st, a = W.at + i * W.st, b = K.I.at + i * K.I.st, B = q.bindMatrix.elements, V = q.bindMatrixInverse.elements; let x = PA[p], y = PA[p + 1], z = PA[p + 2]; if (P.m) { x = Math.max(x / P.m, -1); y = Math.max(y / P.m, -1); z = Math.max(z / P.m, -1); }
      const bx = B[0] * x + B[4] * y + B[8] * z + B[12], by = B[1] * x + B[5] * y + B[9] * z + B[13], bz = B[2] * x + B[6] * y + B[10] * z + B[14], bw = B[3] * x + B[7] * y + B[11] * z + B[15]; let tx = 0, ty = 0, tz = 0;
      for (let k = 0; k < 4; k++) { let w = WA[a + k]; if (w === 0) continue; if (W.m) w /= W.m; const M = L[IA[b + k]].elements; tx += (M[0] * bx + M[4] * by + M[8] * bz + M[12] * bw) * w; ty += (M[1] * bx + M[5] * by + M[9] * bz + M[13] * bw) * w; tz += (M[2] * bx + M[6] * by + M[10] * bz + M[14] * bw) * w; }
      const d = 1 / (V[3] * tx + V[7] * ty + V[11] * tz + V[15]); target.x = (V[0] * tx + V[4] * ty + V[8] * tz + V[12]) * d; target.y = (V[1] * tx + V[5] * ty + V[9] * tz + V[13]) * d; target.z = (V[2] * tx + V[6] * ty + V[10] * tz + V[14]) * d; return target;
    }
    function skinAsked(q, i, target, L) {
      THREE.Mesh.prototype.getVertexPosition.call(q, i, target);
      const g = q.geometry;
      _svI.fromBufferAttribute(g.attributes.skinIndex, i); _svW.fromBufferAttribute(g.attributes.skinWeight, i);
      _svB.set(target.x, target.y, target.z, 1); target.set(0, 0, 0);
      _svB.applyMatrix4(q.bindMatrix);
      for (let k = 0; k < 4; k++) { const w = _svW.getComponent(k); if (w !== 0) { const b = _svI.getComponent(k); target.addScaledVector(_sv4.copy(_svB).applyMatrix4(L[b]), w); } }
      return target.applyMatrix4(q.bindMatrixInverse);
    }
    /* (v26.11: ONCE. A body made for one film borrows the near body's sheet (addLevel), and setting it up again asked the
       chip for a second upload of the same picture with the same settings, at the film's start. A sheet this has already
       set, whose settings are still the ones it set, is left as it is: what is on the chip is what that upload would have
       put there. `?opt=sheetOnce:0` sets it again as before) */
    const SHEETED = new WeakSet();
    function sheetOf(key, t) {
      if (t.name === 'repainted' || (t.name === 'detail' && NOMIP.test(key))) {
        if (SHEETONCE && SHEETED.has(t) && t.generateMipmaps === true && t.minFilter === THREE.LinearMipmapLinearFilter && t.anisotropy === 4) return t;
        t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; SHEETED.add(t); return t; }
      if (!NOMIP.test(key)) return t;
      if (SHEETONCE && SHEETED.has(t) && t.generateMipmaps === false && t.minFilter === THREE.LinearFilter) return t;
      SHEETED.add(t);
      return noMip(THREE, t);
    }
    /* (the children's runs and their skip too: c_crowd.js) */
    const WALKS = /^(walkdance|Run_02|Run_03|Walking)$/;                                 // (the takes that travel: the dancers' walk-dance, the children's two runs)
    /* (the full model's reach was 2.7 m until 12 Nov. Photographed at 2.55 m at both levels, on a phone's frame and a
       desktop's, magnified: no difference to be seen at that distance, and the full model is 310,000 triangles. At
       2.2 m (taken up inside 2.05, let go past 2.35, measured from the lens) it is drawn where he has walked up to
       talk, which is what it was made for: the view from his place in the line, where the woman at the bench stood
       inside the old reach, went from 832,000 triangles to 563,000. It was NOT the spawn's weight, as I first wrote:
       from the spawn Ton was already outside the old reach's own taking-up (2.51 m from the lens). That was the
       sandals behind him: c_zfx.js) */
    /* (v26.1: the near body drawn to 7 m, where it was 5.4, and the mid to 14, where it was 11.5: Chad, 12 Nov 2026, "even on
       the phone, i want a higher rendering budget". Each body's paint is laid out with margins and drawn with mipmaps
       now (sheetOf, above), and the face has three times the robe's share of each sheet: where the near body hands over,
       its face is drawn at about the mid body's own detail, so nothing pops; measured on the brown hermit, 1,091 texels a
       metre on the near face and 186 on the mid's, against a phone's 166 pixels a metre of a face at 7 m) */
    const LEVELS = [['h', 2.2], ['', 7.0], ['m', 14], ['f', Infinity]];         // each skin's suffix and how far it is drawn to
    const _pv = new THREE.Vector3(), _pq = new THREE.Quaternion(), _lens = new THREE.Vector3();
    /* the soft dark under a body (a phone draws no shadows, so a contact shadow is painted: v9.3) */
    const blobTex = (() => { const [c, x] = cnv(64); const g = x.createRadialGradient(32, 32, 2, 32, 32, 31);
      x.clearRect(0, 0, 64, 64);
      g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(0.55, 'rgba(0,0,0,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    const blobGeo = new THREE.PlaneGeometry(1, 1); blobGeo.rotateX(-Math.PI / 2);        // (dispose() finds it through the world, as it finds every geometry)
    const blobMat = B({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const blob = (parent, w = 0.85, d = 0.7) => { const m = new THREE.Mesh(blobGeo, blobMat); m.position.y = 0.014; m.scale.set(w, 1, d); m.renderOrder = 2; parent.add(m); return m; };

    /* A WALK THAT IS NOT A LOOP, MADE ONE (o.loops: { take: [from, to, blend] }). A written take (text-to-motion) starts
       from standing and stops in mid-stride: played round, it jumps at its end. So one whole cycle of it is cut out, from
       a heel's strike to the same heel's next (tools/probes/gait.mjs reads the strikes), where the pace has settled; the
       hips' travel over that cycle is taken out evenly (the group travels: WALKS, below), and over the last `blend`
       seconds every joint is eased onto what it was doing one cycle earlier, so the end IS the start. v5.20: what is
       missing is made from what the file has. */
    const _lqa = new THREE.Quaternion(), _lqb = new THREE.Quaternion();
    function loopOf(clip, t0, t1, blend) {
      const L = t1 - t0, N = Math.max(8, Math.round(L * 30)), times = new Float32Array(N + 1); let travel = null;
      for (let i = 0; i <= N; i++) times[i] = L * i / N;
      const tracks = clip.tracks.map(tr => { const n = tr.getValueSize(), it = tr.createInterpolant(new Float32Array(n)), isQ = /\.quaternion$/.test(tr.name), hip = /Hips\.position$/.test(tr.name);
        const at = (t) => Array.from(it.evaluate(Math.max(0, Math.min(clip.duration, t))));
        const a0 = hip ? at(t0) : null, a1 = hip ? at(t1) : null;
        if (hip) travel = [a1[0] - a0[0], a1[2] - a0[2]];
        const val = (t) => { const v = at(t); if (hip) { const k = (t - t0) / L; v[0] -= (a1[0] - a0[0]) * k; v[2] -= (a1[2] - a0[2]) * k; } return v; };
        const out = new Float32Array((N + 1) * n);
        for (let i = 0; i <= N; i++) { const a = val(t0 + times[i]), w = blend > 0 ? smo(c01((times[i] - (L - blend)) / blend)) : 0;
          if (w > 0) { const b = val(t0 + times[i] - L);
            if (isQ) { _lqa.fromArray(a).slerp(_lqb.fromArray(b), w).toArray(a); } else for (let k = 0; k < n; k++) a[k] += (b[k] - a[k]) * w; }
          out.set(a, i * n); }
        return new tr.constructor(tr.name, times, out); });
      const made = new THREE.AnimationClip(clip.name, L, tracks); made.travel = travel;
      return made;
    }
    /* THE CROSS-LEGGED SEAT (v26.18: Chad, 16 Nov 2026, the morning's meeting moved inside the main hall: "Grandmaster pho
       is seated inside the main hall, waiting for the player", its inside "exactly the same as the photos"; in his
       photographs 2 to 4 of it the master sits cross-legged on the dais, in white, his lower cloth smooth over both
       knees, his right hand over the front of his lap, his left in it). o.cross seats a body so, from what its own
       file has (v5.20), and it is asked for by one person only, the hall's Grandmaster Pho: the bench's is a person of
       his own and is exactly as he was. Every step was photographed in the pose lab before the next was built, and
       three first tries were refused by photograph (the tracker's log, docs/V26.18-E4C3-HALL.md):
       1. THE TAKES ARE MIXED (crossTakes). His own floor take cannot be drawn close: its robe below the waist is a
          slab with a torn notch (one tube of cloth cannot wrap two crossed legs: v24.47), and it leans back 23
          degrees. So his hips, his legs and the bones of his robe below the waist are HELD at one moment of it
          (K.low at K.at), and everything above comes from a bench take, as it moves. His spine is given the turn that
          keeps his trunk as the bench take has it IN THE WORLD (the two takes hold his hips 27 degrees apart), and
          then his trunk is stood upright and square: over the stretch named (t0 to t1) its own frame is read (his
          left, his spine's line, his front) and turned onto a trunk leaning `lean` degrees forward (measured: his
          bench rest leans 16.5 degrees forward, 5.5 to his left and is turned 8; his bench talk leans back 6).
       2. HIS ROBE IS ENDED IN A LEVEL HEM, K.hem over the cushion (crossHem): his robe below the waist is a skin of its
          own and is not drawn; of his main skin, his legs are not drawn, nor any triangle wholly under the hem (his
          arms aside); a low point of a triangle that crosses the hem is brought up onto it, where the pose has it,
          and set back through its own skinning (a point his robe's waist bone carried is given to his spine: the hem
          is of one piece with his trunk, and NO point of him is his hip bone's). An ARM is what an arm's bones carry
          AND stands within a hand's breadth of the arm's own line: the cloth that hangs from his left arm is carried
          by it too, and is cloth. Hidden by "any point the robe carries", icicles 8 cm long hung from him.
       3. THE CLOTH OVER HIS LEGS IS MADE (masters/v26.18/pho/lapcloth.py, in Blender, on his skin as the game poses
          it; K.lap its key): laid taut on a ring under the hem and on his legs, then let settle. Its top leans with
          his trunk: it is bound here to his spine and his hips, each point's share of his spine read off its height
          under the ring and its way out from his waist's middle (so nothing rides on an attribute a pack might
          drop). It takes his robe's own look (o.look, after this), so the two are one white.
       4. HIS HANDS REST ON THE CLOTH (crossHands), by numbers read off photograph 3: where each palm's middle lies,
          the way its fingers run, how far down the cloth's fall they may follow it, where its elbow stands.
       His hip joint rides K.hips over the cushion's top (the lowest of his legs 6 mm over it), and the person's
       group stands ON the cushion's top: put() him there with its height. */
    const CROSS_LOW = /^(mixamorig:?)?(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*)|(Left|Right)LegGraft\w*|Skirt\w*|Cloth\w*)\./;
    const _cxA = new THREE.Vector3(), _cxB = new THREE.Vector3();
    function crossTakes(P, animations, K) {
      const Lw = animations.find(c => c.name === K.low); if (!Lw) { console.warn(P.key + ': no take ' + K.low + ' to sit cross-legged in'); return; }
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const held = [], hipQ = new THREE.Quaternion();
      for (const t of Lw.tracks) { if (!CROSS_LOW.test(t.name)) continue; const v = Array.from(t.createInterpolant(new Float32Array(t.getValueSize())).evaluate(K.at)); held.push([t, v]); if (/Hips\.quaternion$/.test(t.name)) hipQ.fromArray(v); }
      const nk = bone('Neck'), sp = bone('Spine'), la = bone('LeftArm'), ra = bone('RightArm');
      P.group.updateWorldMatrix(true, false);
      for (const name in K.takes) { const U = animations.find(c => c.name === name), A0 = P.acts[name], F = K.takes[name];
        if (!U || !A0) { console.warn(P.key + ': no take ' + name + ' to sit cross-legged with'); continue; }
        const fix = new THREE.Quaternion();
        if (nk && sp && la && ra && P.hips && P.hips.parent) { const u = new THREE.Vector3(), s = new THREE.Vector3(), N = 9, t0 = F.t0 || 0, t1 = F.t1 != null ? F.t1 : U.duration;
          for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
          for (let i = 0; i < N; i++) { A0.time = t0 + (t1 - t0) * i / (N - 1); P.mixer.update(0); P.group.updateWorldMatrix(false, true);
            nk.getWorldPosition(_cxA); P.group.worldToLocal(_cxA); sp.getWorldPosition(_cxB); P.group.worldToLocal(_cxB); u.add(_cxA.sub(_cxB).normalize());
            la.getWorldPosition(_cxA); P.group.worldToLocal(_cxA); ra.getWorldPosition(_cxB); P.group.worldToLocal(_cxB); s.add(_cxA.sub(_cxB).normalize()); }
          A0.setEffectiveWeight(0);
          u.normalize(); s.addScaledVector(u, -s.dot(u)).normalize(); const f = new THREE.Vector3().crossVectors(s, u).normalize(), Ln = (F.lean || 0) * Math.PI / 180;
          const M0 = new THREE.Matrix4().makeBasis(s, u, f), M1 = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, Math.cos(Ln), Math.sin(Ln)), new THREE.Vector3(0, -Math.sin(Ln), Math.cos(Ln)));
          const Rg = new THREE.Quaternion().setFromRotationMatrix(M1.multiply(M0.transpose())), aw = new THREE.Quaternion(), gw = new THREE.Quaternion();
          P.hips.parent.getWorldQuaternion(aw); P.group.getWorldQuaternion(gw); const c = aw.invert().multiply(gw); fix.copy(c).multiply(Rg).multiply(c.clone().invert()); }
        const tracks = U.tracks.filter(t => !CROSS_LOW.test(t.name)).map(t => t.clone());
        for (const [t, v] of held) tracks.push(new t.constructor(t.name, [0, U.duration], v.concat(v)));
        const hT = U.tracks.find(t => /Hips\.quaternion$/.test(t.name)), sT = tracks.find(t => /Spine\.quaternion$/.test(t.name));
        if (hT && sT) { const it = hT.createInterpolant(new Float32Array(4)), inv = hipQ.clone().invert(), a = new THREE.Quaternion(), b = new THREE.Quaternion(), vals = sT.values;
          /* (F.sway: on a bench his hips rock as he talks and all of him goes with them; cross-legged his seat is planted, and
             the whole of that rocking, given to his spine, swayed his trunk 15 degrees each way: so his hips' turn is taken
             only `sway` of the way from its middle over the take) */
          const mid = new THREE.Quaternion(), sway = F.sway != null ? F.sway : 1;
          if (sway < 1) { const acc = [0, 0, 0, 0], M = 24; for (let i = 0; i < M; i++) { a.fromArray(it.evaluate(U.duration * i / (M - 1))); if (i && a.x * acc[0] + a.y * acc[1] + a.z * acc[2] + a.w * acc[3] < 0) a.set(-a.x, -a.y, -a.z, -a.w); acc[0] += a.x; acc[1] += a.y; acc[2] += a.z; acc[3] += a.w; } mid.fromArray(acc).normalize(); }
          for (let i = 0; i < sT.times.length; i++) { a.fromArray(it.evaluate(sT.times[i])); if (sway < 1) a.copy(b.copy(mid).slerp(a, sway)); b.fromArray(vals, i * 4); a.multiply(b).premultiply(fix).premultiply(inv).normalize();
            if (i && (a.x * vals[i * 4 - 4] + a.y * vals[i * 4 - 3] + a.z * vals[i * 4 - 2] + a.w * vals[i * 4 - 1]) < 0) a.set(-a.x, -a.y, -a.z, -a.w);
            a.toArray(vals, i * 4); } }
        A0.stop(); P.mixer.uncacheAction(A0.getClip());
        const clip = new THREE.AnimationClip(name, U.duration, tracks), A = P.mixer.clipAction(clip); A.enabled = true; A.setEffectiveWeight(0); A.play(); P.acts[name] = A; P.w[name] = 0; }
    }
    /* (his hands on the cloth: `top` is the cloth's height under a point of his own frame) */
    function crossHands(P, spec, top) {
      const A = armsOf(P), R = {}, rep = {}; P.restHands = null; if (!A) return null;
      const loc = (b, out) => { b.getWorldPosition(out); return P.group.worldToLocal(out); };
      for (const [sd, sg] of [['L', 1], ['R', -1]]) { const a = A[sd], sp = spec[sd]; if (!sp) continue;
        hingeOf(a, sg);
        const d = new THREE.Vector3(Math.sin(sp.yaw), 0, Math.cos(sp.yaw)), e = 0.03, x = sp.x, z = sp.z, y = top(x, z);
        if (!(y > -1)) { console.warn(P.key + ': no cloth under his ' + sd + ' hand at ' + x + ', ' + z); continue; }
        const sl = Math.max(-(sp.slope != null ? sp.slope : 0.4), Math.min(0.2, (top(x + d.x * e, z + d.z * e) - top(x - d.x * e, z - d.z * e)) / (2 * e)));
        const gx = (top(x + 0.03, z) - top(x - 0.03, z)) / 0.06, gz = (top(x, z + 0.03) - top(x, z - 0.03)) / 0.06;
        if (!isFinite(sl) || !isFinite(gx) || !isFinite(gz)) { console.warn(P.key + ': the cloth ends under his ' + sd + ' hand'); continue; }
        const f = new THREE.Vector3(d.x, sl, d.z).normalize(), n = new THREE.Vector3(gx, -1, gz).normalize(); n.addScaledVector(f, -n.dot(f)).normalize();
        const HM = a.fingers ? null : handAxes(P, A, sd), PALM = sp.palm != null ? sp.palm : (HM ? HM.len * 0.45 : a.palm), OFF = sp.off != null ? sp.off : (HM ? Math.max(0.015, HM.depth) : 0.022);
        const Cp = new THREE.Vector3(x, y + (sp.lift || 0), z), W = Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, -OFF);
        const Sh = loc(a.up, new THREE.Vector3()), lu = loc(a.fore, new THREE.Vector3()).distanceTo(Sh), lf = loc(a.hand, new THREE.Vector3()).distanceTo(loc(a.fore, new THREE.Vector3()));
        R[sd] = { W, pdir: new THREE.Vector3().fromArray(sp.pole).normalize(), f, n, fing: [] };
        if (sp.follow) { const fl = sp.follow.map(nm => P.bone[nm]).filter(b => b && b.parent === a.up.parent).map(b => ({ b, q: new THREE.Quaternion(), on: false })); if (fl.length) R[sd].fol = fl; }
        if (HM) { R[sd].fL = HM.fL; R[sd].nL = HM.nL; R[sd].aL = HM.aL; }
        rep[sd] = { palm: [x, +y.toFixed(3), z], wrist: W.toArray().map(q => +q.toFixed(3)), reach: +(W.distanceTo(Sh) / (lu + lf)).toFixed(3), slope: +sl.toFixed(2) }; }
      P.restHands = { how: 'lap', R, hold: spec.hold || null }; return rep;
    }
    /* (his robe's hem, cut in the pose he stands in now) */
    function crossHem(P, q, HEM) {
      const g = q.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, idx = g.index, n = pos.count, v = new THREE.Vector3(), bones = q.skeleton.bones;
      if (!pos || !si || !sw || !idx) return null;
      const sideB = bones.map(b => /^(mixamorig:?)?Left(Arm|ForeArm|Hand)/.test(b.name) ? 1 : (/^(mixamorig:?)?Right(Arm|ForeArm|Hand)/.test(b.name) ? 2 : 0));
      const legB = bones.map(b => /(UpLeg|Leg|Foot|Toe)/.test(b.name)), robeB = bones.map(b => /^(Skirt|Cloth)/.test(b.name)), spineI = bones.findIndex(b => /^(mixamorig:?)?Spine$/.test(b.name));
      P.group.updateWorldMatrix(true, true); P.group.updateMatrixWorld(true);
      const SM = skinMats(q), toG = new THREE.Matrix4().copy(P.group.matrixWorld).invert().multiply(q.matrixWorld), A = armsOf(P), w3 = new THREE.Vector3(), w4 = new THREE.Vector3(), w5 = new THREE.Vector3();
      const line = (sd) => { const a = A && A[sd]; if (!a) return null; const pts = [a.up, a.fore, a.hand].map(b => P.group.worldToLocal(b.getWorldPosition(new THREE.Vector3()))), tip = a.hand.children.find(c => c.isBone);
        if (tip) pts.push(P.group.worldToLocal(tip.getWorldPosition(new THREE.Vector3()))); return pts; };
      const LN = [null, line('L'), line('R')], RAD = [0.085, 0.085, 0.1];
      const near = (p, pts) => { if (!pts) return true; for (let k = 0; k < pts.length - 1; k++) { const a = pts[k], ab = w3.copy(pts[k + 1]).sub(a), t = c01(ab.dot(w4.copy(p).sub(a)) / ab.lengthSq()); if (w5.copy(a).addScaledVector(ab, t).distanceTo(p) < RAD[k]) return true; } return false; };
      const V = new Float32Array(n * 3), Y = new Float32Array(n), arm = new Uint8Array(n), leg = new Uint8Array(n), robe = new Uint8Array(n), below = new Uint8Array(n);
      for (let i = 0; i < n; i++) { skinVertex(q, i, v, SM); V[i * 3] = v.x; V[i * 3 + 1] = v.y; V[i * 3 + 2] = v.z; v.applyMatrix4(toG); Y[i] = v.y; const aw = [0, 0, 0]; let lw = 0, rw = 0;
        for (let c = 0; c < 4; c++) { const j = si.getComponent(i, c), w = sw.getComponent(i, c); if (sideB[j]) aw[sideB[j]] += w; else if (legB[j]) lw += w; else if (robeB[j]) rw += w; }
        const sd = aw[1] >= aw[2] ? 1 : 2; arm[i] = aw[sd] > 0.5 && near(v, LN[sd]) ? 1 : 0; leg[i] = lw > 0.5 ? 1 : 0; robe[i] = rw > 0.5 ? 1 : 0; below[i] = !arm[i] && (leg[i] || robe[i] || Y[i] < HEM) ? 1 : 0; }
      const a = idx.array, out = new a.constructor(a.length), acc = new Float64Array(n * 5); let m = 0, cut = 0;
      for (let i = 0; i < a.length; i += 3) { const T = [a[i], a[i + 1], a[i + 2]], nb = below[T[0]] + below[T[1]] + below[T[2]];
        if (nb === 3 || (leg[T[0]] && leg[T[1]] && leg[T[2]])) continue;
        out[m++] = T[0]; out[m++] = T[1]; out[m++] = T[2]; if (!nb) continue; cut++;
        for (const p of T) if (below[p]) for (const u of T) if (!below[u] && Y[u] >= HEM) { acc[p * 5] += V[u * 3]; acc[p * 5 + 1] += V[u * 3 + 1]; acc[p * 5 + 2] += V[u * 3 + 2]; acc[p * 5 + 3] += Y[u]; acc[p * 5 + 4] += 1; } }
      /* (a triangle with a low point that nothing it keeps can bring up is not drawn either: the cloth that ran from his sleeve to his robe below the waist) */
      let m2 = 0, dropped = 0; for (let i = 0; i < m; i += 3) { const T0 = out[i], T1 = out[i + 1], T2 = out[i + 2];
        if ((below[T0] && !acc[T0 * 5 + 4]) || (below[T1] && !acc[T1 * 5 + 4]) || (below[T2] && !acc[T2 * 5 + 4])) { dropped++; continue; } out[m2++] = T0; out[m2++] = T1; out[m2++] = T2; }
      const copyOf = (at) => { const c2 = new THREE.BufferAttribute(new at.array.constructor(n * at.itemSize), at.itemSize, at.normalized); for (let i = 0; i < n; i++) for (let k = 0; k < at.itemSize; k++) c2.setComponent(i, k, at.getComponent(i, k)); return c2; };
      const p2 = copyOf(pos), si2 = copyOf(si), sw2 = copyOf(sw), Mq = new THREE.Matrix4(), Mb = new THREE.Matrix4(), e = new Float64Array(16); let moved = 0, given = 0;
      for (let p = 0; p < n; p++) { const c = acc[p * 5 + 4]; if (!c) continue; const my = acc[p * 5 + 3] / c, k = c01((HEM - Y[p]) / Math.max(1e-6, my - Y[p]));
        v.set(V[p * 3] + (acc[p * 5] / c - V[p * 3]) * k, V[p * 3 + 1] + (acc[p * 5 + 1] / c - V[p * 3 + 1]) * k, V[p * 3 + 2] + (acc[p * 5 + 2] / c - V[p * 3 + 2]) * k);
        e.fill(0);
        if (robe[p] && spineI >= 0) { const E0 = SM[spineI].elements; for (let x = 0; x < 16; x++) e[x] = E0[x]; si2.setXYZW(p, spineI, 0, 0, 0); sw2.setXYZW(p, 1, 0, 0, 0); given++; }
        else for (let c2 = 0; c2 < 4; c2++) { const w = sw.getComponent(p, c2); if (!w) continue; const E0 = SM[si.getComponent(p, c2)].elements; for (let x = 0; x < 16; x++) e[x] += E0[x] * w; }
        Mb.fromArray(e); Mq.copy(q.bindMatrixInverse).multiply(Mb).multiply(q.bindMatrix).invert(); v.applyMatrix4(Mq); p2.setXYZ(p, v.x, v.y, v.z); moved++; }
      const g2 = new THREE.BufferGeometry(); for (const k in g.attributes) g2.setAttribute(k, k === 'position' ? p2 : (k === 'skinIndex' ? si2 : (k === 'skinWeight' ? sw2 : g.attributes[k])));
      g2.setIndex(new THREE.BufferAttribute(out.slice(0, m2), 1)); g2.boundingSphere = g.boundingSphere; g2.boundingBox = g.boundingBox; q.geometry = g2;
      return { drawn: m2 / 3, of: a.length / 3, crossing: cut, moved, given, dropped };
    }
    function crossDress(P, K, lap) {
      const skins = P.lv[1], bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const spine = bone('Spine'), rest = K.ref[0]; if (!skins || !spine || !P.hips || !P.acts[rest]) { console.warn(P.key + ': cannot be seated cross-legged (no skin, spine, hips or rest)'); return; }
      const rep = P.crossRep = {};
      /* (his rest, as he will sit in it) */
      for (const k in P.acts) { P.w[k] = k === rest ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); }
      P.acts[rest].time = K.ref[1]; personSettle(P); P.mixer.update(0); P.group.updateWorldMatrix(true, true); P.group.updateMatrixWorld(true);
      const robe = skins.find(q => /\(both sides\)$/.test([].concat(q.material)[0].name)), main = skins.find(q => !/\)$/.test([].concat(q.material)[0].name));
      if (robe) { if (robe.parent) robe.parent.remove(robe); skins.splice(skins.indexOf(robe), 1); }
      /* (the cloth: its points in his own frame, in metres, whatever the pack did to the file's numbers) */
      let top = () => -Infinity;
      /* (HIS BEADS: Chad, 16 Nov 2026, of this seat: "The beads get cut off". His two black strands close in a V on his
         robe below the waist, which is not drawn here: so the cloth's file carries them on again from the hem, his own
         beads laid over the cloth in a hanging loop (masters/v26.18/pho/beadtail.py: a mesh named 'beads', its points
         in his own frame, its coordinates his body sheet's). It is drawn with his body's own material and bound as the
         cloth is; a hand rests on the cloth, so the beads are not part of `top`.) */
      if (lap) { let src = null, beads = null; lap.scene.updateMatrixWorld(true);
        lap.scene.traverse(q => { if (!q.isMesh) return; if (/beads/i.test(q.name) || (q.parent && /beads/i.test(q.parent.name))) beads = beads || q; else src = src || q; });
        const C = 0.015, cells = new Map(), gI = new THREE.Matrix4().copy(P.group.matrixWorld).invert(), inv = [spine, P.hips].map(b => new THREE.Matrix4().multiplyMatrices(gI, b.matrixWorld).invert());
        for (const [from, material, name] of [[src, src && src.material, 'lap'], [beads, main && [].concat(main.material)[0], 'beads']]) { if (!from || !material || (name === 'beads' && !P.lap)) continue;
          const g0 = from.geometry, p0 = g0.attributes.position, n0 = g0.attributes.normal, n = p0.count, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4);
          const v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(from.matrixWorld);
          for (let i = 0; i < n; i++) { v.fromBufferAttribute(p0, i).applyMatrix4(from.matrixWorld); pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
            if (name === 'lap') { const ck = Math.round(v.x / C) * 4096 + Math.round(v.z / C), cy = cells.get(ck); if (cy === undefined || v.y > cy) cells.set(ck, v.y); }
            const w = smo(c01((v.y - (K.ringY - K.reach)) / K.reach)) * (1 - smo(c01((Math.hypot(v.x - K.middle[0], v.z - K.middle[1]) - 0.2) / 0.1)));
            si[i * 4 + 1] = 1; sw[i * 4] = w; sw[i * 4 + 1] = 1 - w;
            if (n0) { v.fromBufferAttribute(n0, i).applyMatrix3(nm).normalize(); nor[i * 3] = v.x; nor[i * 3 + 1] = v.y; nor[i * 3 + 2] = v.z; } }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (n0) g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
          if (g0.attributes.uv) g.setAttribute('uv', g0.attributes.uv); g.setIndex(g0.index); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
          if (!n0) g.computeVertexNormals();
          const mesh = new THREE.SkinnedMesh(g, material); mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.name = name;
          P.model.add(mesh); mesh.bind(new THREE.Skeleton([spine, P.hips], inv.map(m4 => m4.clone())), new THREE.Matrix4()); skins.push(mesh); P[name] = mesh;
          rep[name] = { points: n, triangles: g0.index ? g0.index.count / 3 : n / 3 }; }
        if (P.lap) top = (x, z) => { const a = Math.round(x / C), b = Math.round(z / C); let best = -Infinity; for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const y = cells.get((a + dx) * 4096 + (b + dz)); if (y !== undefined && y > best) best = y; } return best; }; }
      else console.warn(P.key + ': the cloth over his legs has not landed: he is drawn without it');
      P.crossTop = top;
      if (K.hands && P.lap) { rep.hands = crossHands(P, K.hands, top); if (P.restHands) restHandsLay(P); P.group.updateWorldMatrix(true, true); }
      if (main && K.hem != null) rep.hem = crossHem(P, main, K.hem);
      armsBack(P); P.cross = K;
    }
    /* (v34.0, 24 Dec 2026, H-SPEED) WHO IS PUT AWAY IS NOT WALKED. The place of every bone in the scene is gone through on every drawing, shown or not: of this chapter's 4,650 things 2,300 are bones of people who are put away, and 1,700 a crowd's drivers'. In a film and in play a hidden person's are left alone until he is
       shown again or somebody asks for one (the engine knows by itself which places have grown old), and a driver's until it has been posed again */
    function restsUnseen(P) { const g = P.group, go = g.updateMatrixWorld; P.posed = true;
      g.updateMatrixWorld = function (all) { if (!all && (P.driver ? P.lazy && !P.posed : !this.visible)) { const st = getState(); if (st === 'play' || st === 'cine') return; } P.posed = false; go.call(this, all); }; }
    function mkPerson(key, x, z, ry, o = {}) {
      const P = { key, o, group: new THREE.Group(), ready: false, acts: {}, w: {}, off: {}, offY: {}, cur: o.take || 'Idle_3', fade: 0.4, win: o.win || null,
                  mixer: null, model: null, head: null, hips: null, bone: {}, lv: [null, null, null, null], lvNow: -1, force: null, members: [],
                  hidden: !!o.hidden, driver: !!o.driver, filmT: null, rate: o.rate || 1, phase: o.phase || 0, clock: (o.phase || 0) * 10, then: [],
                  span: null, gaze: null, gazeK: 0, rest: { take: o.take || 'Idle_3', win: o.win ? Object.assign({}, o.win) : null }, talkTake: o.talk || null, actN: 0 };
      P.group.position.set(x, o.y || 0, z); P.group.rotation.y = ry; P.group.visible = false; (o.parent || world).add(P.group);
      people.push(P); restsUnseen(P);
      if (!have(key)) { waiting.add(key); return P; }
      if (o.cross && o.cross.lap && !have(o.cross.lap)) waiting.add(o.cross.lap);
      (o.cross && o.cross.lap && have(o.cross.lap) ? Promise.all([parseOnce(key), parseOnce(o.cross.lap)]).then(([body, lap]) => { P.lapSrc = lap; return body; }) : parseOnce(key)).then(({ scene: src, animations }) => {
        if (!alive) return;
        const m = cloneSkinned(src), skins = [];
        m.traverse(q => {
          if (q.isSkinnedMesh) { q.castShadow = false; q.receiveShadow = false; q.frustumCulled = false; skins.push(q); }
          if (q.isBone) { P.bone[q.name] = q; lazyRot(q); if (/^(mixamorig:?)?Head$/.test(q.name)) P.head = q; if (/^(mixamorig:?)?Hips$/.test(q.name)) P.hips = q; }
        });
        if (o.s) m.scale.multiplyScalar(o.s);
        for (const q of skins) for (const mm of [].concat(q.material)) if (mm && mm.map) sheetOf(key, mm.map);
        P.group.add(m); P.model = m; P.lv[1] = skins;
        P.mixer = new THREE.AnimationMixer(m);
        for (const clip0 of animations) {
          let clip = clip0;
          if (o.loops && o.loops[clip0.name]) clip = loopOf(clip0, o.loops[clip0.name][0], o.loops[clip0.name][1], o.loops[clip0.name][2]);
          /* a walk is walked ON THE SPOT here: the group is what travels (so a path is a path), and the take's own
             travel over the ground is taken out of its hips (their sway and their rise kept) */
          if (WALKS.test(clip.name)) { if (clip === clip0) clip = clip0.clone(); const tr0 = clip.tracks.find(t => /Hips\.position$/.test(t.name));
            if (tr0) { const v = tr0.values, n = v.length / 3, x0 = v[0], z0 = v[2], x1 = v[(n - 1) * 3], z1 = v[(n - 1) * 3 + 2];
              for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) : 0; v[i * 3] -= (x1 - x0) * k; v[i * 3 + 2] -= (z1 - z0) * k; }
              /* (what was taken out, over the take's length, in the hips' own frame: a loop cut from a longer take has
                 handed on its share. A take that really travels is paced by this, exactly: `pace`, below) */
              (P.travel = P.travel || {})[clip.name] = [(clip.travel ? clip.travel[0] : 0) + (x1 - x0), (clip.travel ? clip.travel[1] : 0) + (z1 - z0)]; } }
          const a = P.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[clip.name] = a; P.w[clip.name] = 0;
        }
        /* A TAKE MADE FROM TWO (o.mix: [[name, upper, lower, at]]): the upper body of one take on the legs of another, held
           at one of its moments. Two of the written takes are right above the waist and wrong below it (the arms rising
           wide of photograph 12 kneel with the shins in the air: the tracker's §5), and a body's own grounded kneel is
           already in its file (v5.20: what is missing is made from what the file has). Hips and legs from `lower` at
           `at` seconds, held; everything above from `upper`, as it moves */
        if (o.mix) for (const [name, up, low, at] of o.mix) { const U = animations.find(c => c.name === up), L = animations.find(c => c.name === low);
          if (!U || !L) { console.warn(key + ': no take to mix ' + name + ' from (' + up + ', ' + low + ')'); continue; }
          const LOWER = /^(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*))\./, tracks = U.tracks.filter(t => !LOWER.test(t.name)).map(t => t.clone());
          for (const t of L.tracks) { if (!LOWER.test(t.name)) continue; const n = t.getValueSize(), T = t.times; let i = 0; while (i < T.length - 1 && T[i + 1] <= (at || 0)) i++;
            const v = Array.from(t.values.slice(i * n, i * n + n)); tracks.push(new t.constructor(t.name, [0, U.duration], v.concat(v))); }
          const clip = new THREE.AnimationClip(name, U.duration, tracks), a = P.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[name] = a; P.w[name] = 0; }
        if (o.cross) crossTakes(P, animations, o.cross);
        /* where each take holds the hips at its first moment (or at its window's start), from the person's own spot */
        if (P.hips) { const base = {};
          for (const name in P.acts) { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
            P.acts[name].time = P.win && P.win[name] ? P.win[name][0] : 0; P.mixer.update(0); P.group.updateWorldMatrix(true, true);
            P.hips.getWorldPosition(_pv); P.group.worldToLocal(_pv); base[name] = [_pv.x, _pv.z, _pv.y]; }
          const ref = o.centre ? [0, 0] : (base[o.ref || 'Idle_3'] || [0, 0]);    // centre: the hips themselves on the spot (a sitter on his seat)
          for (const name in base) P.off[name] = (o.keepOff && o.keepOff.test(name)) ? [0, 0] : [base[name][0] - ref[0], base[name][1] - ref[1]];
          /* A SITTER'S SEAT (o.seat: { y: the seat's top, over: how far the hips ride above it, takes: which takes sit }):
             every sitting take holds the hips at its own height (measured: Grandmaster Pho's talk sits 3 cm lower than
             his rest), so each is brought to the one height the seat asks for, and changing take never lifts him off
             it or sinks him through it (v16.8) */
          if (o.seat) for (const name in base) if (!o.seat.takes || o.seat.takes.test(name)) P.offY[name] = base[name][2] - (o.seat.y + (o.seat.over != null ? o.seat.over : 0.1)); }
        /* SEATED BY HIS OWN BODY (Chad, 12 Nov 2026, of the monks: "their body is clipping through the seats"; v16.8: a
           sitter is seated on his posed skin). A hip joint held a fixed way over a seat seats nobody: where a rig's hip
           joints ride in its body is the rig's own (Chad's monk's sit 17 cm over his knees in every seated take he
           has, Grandmaster Pho's 6: tools/probes/sitread.mjs), and so is how long its legs are. The three monks sat
           with their hips at the middle of a chair 0.93 m deep, their shins coming down through its seat and their
           soles a hand's length under the ground. Two ways, each read from the take posed at its window's start:
           o.seat.legs ({ edge, r, apron, sole }): a man on a CHAIR. He is set down by his SOLES (the lowest of what
             rides his feet stands `sole` from the ground: a seated man's feet reach the floor, whatever the seat),
             and brought forward until his SHINS (knee joint to ankle joint, read at the seat's top and at the foot of
             its apron) stand a calf's half-thickness `r` past the seat's front face, `edge` ahead of his spot. What
             is drawn of a robe below his thighs lies in the seat, as cloth does.
           o.seat.floor ({ sink }): a man sitting CROSS-LEGGED on a seat's top, in a take made for the floor: the
             lowest of all his skin (its second hundredth: the crossed ankles go under, as episode 3's cushion has
             them) is set `sink` into the seat's top.
           (updateMatrixWorld, not updateWorldMatrix: only the former is a skinned mesh's own, and it is there that
           the matrix a posed point is brought back through is made again. Without it every point came back in the
           world's frame and was moved by the group once more: a first build of this seated the monks metres from their
           chairs, caught by the boot check's printed numbers) */
        if (P.hips && o.seat && (o.seat.legs || o.seat.floor || o.seat.down) && skins[0] && skins[0].skeleton) for (const name in P.acts) { if (o.seat.takes && !o.seat.takes.test(name)) continue;
          for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
          P.acts[name].time = P.win && P.win[name] ? P.win[name][0] : 0; P.mixer.update(0); P.model.position.set(0, 0, 0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
          const ys = [], feet = []; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();      // (25 Dec 2026: his own place turned round once, not once a point: the same each time)
          for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
            const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name));
            const SM = FASTSKIN ? skinMats(q) : null;
            if (o.seat.down && !o.seat.floor) { ys.length += pos.count; continue; } const K9 = skRows(q);      // (set down on his seat by seatDown, who reads him himself: here only how many points he has is asked)
            for (let i = 0; i < pos.count; i++) { if (SM) skinVertex(q, i, _pv, SM); else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);
              let fw = 0; for (let c = 0; c < 4; c++) if (foot[skI(K9, i, c)]) fw += skW(K9, i, c); if (fw >= 0.5) feet.push(_pv.y); } }
          if (ys.length < 30) { console.warn(key + ': too little skin to seat him by'); continue; }
          /* (his spot in the model's own frame: what `centre` or `ref` set for this take) */
          const oz = P.off[name] ? P.off[name][1] : 0, rec = {}; let lift = 0, fwd = 0;
          if (o.seat.floor) { ys.sort((u, v2) => u - v2); const low = ys[Math.floor(ys.length * 0.02)]; lift = (o.seat.y - (o.seat.floor.sink != null ? o.seat.floor.sink : 0.01)) - low; rec.low = +low.toFixed(3); }
          else if (o.seat.down) { const keepLegs = P.restLegs, r = seatDown(P, name, o.seat, skins); if (!r) { P.restLegs = keepLegs; continue; }
            P.restLegs = keepLegs && name !== (o.take || 'Idle_3') ? keepLegs : r.legs; P.offY[name] = -r.lift; P.off[name] = [P.off[name] ? P.off[name][0] : 0, oz - r.fwd];
            (P.seated = P.seated || {})[name] = r.rep; continue; }
          else { const K = o.seat.legs, bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
            if (!feet.length) { console.warn(key + ': nothing rides his feet to set him down by'); continue; }
            let sole = Infinity; for (const y of feet) if (y < sole) sole = y;
            lift = (K.sole != null ? K.sole : -0.005) - sole;
            let back = Infinity, thigh = Infinity;
            for (const sd of ['Left', 'Right']) { const kn = bone(sd + 'Leg'), an = bone(sd + 'Foot'); if (!kn || !an) continue;
              kn.getWorldPosition(_pv); P.group.worldToLocal(_pv); const ky = _pv.y + lift, kz = _pv.z - oz;
              an.getWorldPosition(_pv); P.group.worldToLocal(_pv); const ay = _pv.y + lift, az = _pv.z - oz;
              P.hips.getWorldPosition(_pv); P.group.worldToLocal(_pv); thigh = Math.min(thigh, (ky + _pv.y + lift) / 2 - o.seat.y);
              for (const h of [o.seat.y, o.seat.y - (K.apron != null ? K.apron : 0.14)]) { const t = ky > ay ? Math.max(0, Math.min(1, (ky - h) / (ky - ay))) : 0; back = Math.min(back, kz + t * (az - kz)); } }
            if (!(back < Infinity)) { console.warn(key + ': no knees and ankles to seat him by'); continue; }
            fwd = Math.max(0, K.edge + (K.r != null ? K.r : 0.055) - back);
            rec.sole = +sole.toFixed(3); rec.back = +back.toFixed(3); rec.thigh = +thigh.toFixed(3);
            /* (a thigh's own half-thickness is some 8 cm: an axis nearer the seat than 4 is a body in the wood) */
            if (thigh < 0.04) console.warn(key + ': set down by his soles, his thighs lie in the seat (their axis ' + (thigh * 100).toFixed(0) + ' cm over it): this seat is too high for this take'); }
          if (!(Math.abs(lift) < 0.8) || fwd > 0.45) { console.warn(key + ': the seat read from his body is not a seat (up ' + lift.toFixed(2) + ' m, forward ' + fwd.toFixed(2) + ' m): left on his hips'); continue; }
          P.offY[name] = -lift; P.off[name] = [P.off[name] ? P.off[name][0] : 0, oz - fwd];
          rec.lift = +lift.toFixed(3); rec.fwd = +fwd.toFixed(3); (P.seated = P.seated || {})[name] = rec; }
        /* FEET ON THE GROUND (Chad, 13 Nov 2026: "You didn't notice many masters have their feet sunk clipping into the
           ground?"). A take holds a body at its own height, and a take made on another body (the library's, a written
           one) keeps that body's hips: on legs of another length the soles go under the ground. Measured by
           tools/probes/feetscan.mjs at the morning's start: 57 of 67 people had a foot more than a centimetre under
           the turf, the standing cast 3 to 6 cm, the crowd to 6. So every take that does not sit is set down by the
           body's own lowest contact over the part of it that is played (its window, or the whole take): a STANDING
           take by its soles (what rides the feet), a LOW one (a kneel, a bow to the ground: the hips at under 0.75 of
           their standing height, so a man kneeling upright counts) by the lowest of all its skin. It is set GROUND_SOLE into the ground under the
           person's spot (a body sinks a little into what it rests on, v9.3). This is the measure SINK and the dancers'
           o.sink took by hand, each once on one body, and it replaces them where it is made (groundTakes, below) */
        if (P.hips && o.seat && o.seat.rise && skins[0] && skins[0].skeleton) riseCurve(P, o.seat.rise, skins);
        if (P.hips && skins[0] && skins[0].skeleton) groundTakes(P, skins);
        if (o.headDamp) headDampInit(P);
        if (o.shoulders !== null) shouldersInit(P);
        /* THE GROUND A WALK OR A RUN COVERS IN A SECOND (o.pace: asked for by whoever moves the group, who drives the take's
           rate from the ground covered: v7.1). The library's walks and runs come on the spot (their hips travel nowhere:
           measured, a few millimetres a second), so the pace is read from the foot that is down: under a body that stays
           where it is, a planted foot goes back at the pace the body would go forward. Each foot at thirty-two moments of
           the take, in the person's own frame; a foot is down while it is within 3.5 cm of the lowest either reaches.
           A TAKE THAT TRAVELS (the dancers' written walk: nine tenths of a metre in the two seconds kept of it) is not read that way: its pace is the
           travel taken out of its hips over its length, exactly, and `heading` the way that travel went from the body's
           own front (this walk goes 21 degrees to her left). Moved at that pace along that line, the hips do over the
           ground just what the take had them do, and a planted foot stays where it was planted. Read from the foot
           that is down, this slow walk gave half its pace (0.21 m a second for 0.46: the foot is flat while the body
           waits over it, and the body's advance comes as the heel lifts), and the file crossed with every foot
           sliding back a hand's length a step: measured in the game on 12 Nov, a planted foot 17 cm in one stance */
        if (o.pace) { const LF = P.bone.LeftFoot || P.bone['mixamorig:LeftFoot'], RF = P.bone.RightFoot || P.bone['mixamorig:RightFoot'];
          if (LF && RF) for (const name in P.acts) { if (!WALKS.test(name)) continue;
            const A = P.acts[name], d = A.getClip().duration, N = 32, F = [[], []];
            const tv = P.travel && P.travel[name];
            if (tv && P.hips && P.hips.parent) { const par = P.hips.parent; P.group.updateWorldMatrix(true, true);
              _pv.set(tv[0], 0, tv[1]); par.localToWorld(_pv); P.group.worldToLocal(_pv); const ax = _pv.x, az = _pv.z;
              _pv.set(0, 0, 0); par.localToWorld(_pv); P.group.worldToLocal(_pv);
              const dx = ax - _pv.x, dz = az - _pv.z, sp = Math.hypot(dx, dz) / d;
              if (sp > 0.05) { (P.pace = P.pace || {})[name] = sp; (P.heading = P.heading || {})[name] = Math.atan2(dx, dz); continue; } }
            for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
            for (let i = 0; i <= N; i++) { A.time = Math.min(d - 1e-4, d * i / N); P.mixer.update(0); P.group.updateWorldMatrix(true, true);
              [LF, RF].forEach((b, j) => { b.getWorldPosition(_pv); P.group.worldToLocal(_pv); F[j].push([_pv.y, _pv.z]); }); }
            let lo = Infinity; for (const f of F) for (const q of f) lo = Math.min(lo, q[0]);
            let back = 0, n = 0; for (const f of F) for (let i = 0; i < N; i++) if (f[i][0] < lo + 0.035 && f[i + 1][0] < lo + 0.035) { back += f[i][1] - f[i + 1][1]; n++; }
            if (n > 2 && back > 0) (P.pace = P.pace || {})[name] = back / (n * d / N); } }
        if (!P.acts[P.cur]) { console.warn(key + ' has no take ' + P.cur + ' (it has: ' + Object.keys(P.acts).join(', ') + ')'); P.cur = Object.keys(P.acts)[0]; }
        for (const k in P.acts) { P.w[k] = k === P.cur ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); P.acts[k].time = (P.phase * P.acts[k].getClip().duration) % P.acts[k].getClip().duration; }
        /* (for a look: which way the face looks, from the head's BIND turn, never from the bone's own axes: v6.8. Every
           body here is prepped with its face along +z in its bind pose, so the head's turn since its bind, applied to
           +z, is the face's direction now) */
        if (P.head && skins[0] && skins[0].skeleton) { const sk = skins[0].skeleton, bi = sk.bones.indexOf(P.head);
          if (bi >= 0) { const bm = new THREE.Matrix4().copy(sk.boneInverses[bi]).invert().premultiply(skins[0].bindMatrix);
            P.headRest = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(bm)).invert(); } }
        P.ready = true; P.group.visible = !P.hidden && !P.driver;
        if (!P.driver && !o.noBlob) P.blob = blob(P.group, o.blobW || 0.85, o.blobD || 0.7);
        personSettle(P); windowTime(P); P.mixer.update(0);
        if (o.cross) { crossDress(P, o.cross, P.lapSrc || null); personSettle(P); windowTime(P); P.mixer.update(0); }
        if (o.handsOn) restHands(P, o.handsOn);
        if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
        for (const M0 of P.members) memberSkin(M0, 1);
        if (o.look) o.look(m);
        if (o.skins !== false) for (const i of [0, 2, 3]) if (i || (!P.driver && !o.fullFilm)) addLevel(P, i);
        if (o.fullFilm && have(P.key + LEVELS[0][0])) parseOnce(P.key + LEVELS[0][0]).catch(() => {});
        const L = P.then; P.then = []; for (const f of L) f(P);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      return P;
    }
    /* one more skin of a person, bound to the bones the near body already has */
    function addLevel(P, i) {
      const named = P.o.skins && P.o.skins[i], key = named || (P.o.skins ? null : P.key + LEVELS[i][0]);
      if (!key) return;
      if (!have(key)) { if (i !== 0 || named) waiting.add(key); return; }
      parseOnce(key).then(({ scene: src }) => {
        if (!alive || !P.model) return;
        const made = [];
        src.traverse(sm => { if (!sm.isSkinnedMesh) return;
          const bones = sm.skeleton.bones.map(b => P.bone[b.name]);
          if (bones.some(b => !b)) { console.warn(key + ': a bone of it is not on ' + P.key); return; }
          let mat = sm.material;
          if (!mat.map) { let near = null; for (const q of P.lv[1]) for (const nm of [].concat(q.material)) if (nm.name === mat.name) near = nm; if (near) mat = near; }
          if (mat.map) sheetOf(P.key, mat.map);
          const mesh = new THREE.SkinnedMesh(sm.geometry, mat);
          mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.visible = false;
          P.model.add(mesh); mesh.bind(new THREE.Skeleton(bones, sm.skeleton.boneInverses), sm.bindMatrix); made.push(mesh); });
        if (!made.length) return;
        P.lv[i] = made; P.lvNow = -1;
        if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
        for (const M0 of P.members) memberSkin(M0, i);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    /* (v26.8, Chad, 13 Nov 2026, of the woman raising her bai sri to the brown hermit, with my picture of it: "look at how
       bad and blocky the arms look , are these the full res models?"; they were not, and his answer to the two who go up:
       "Yes, full models", for those close film shots only) A FULL BODY FOR ONE FILM (o.fullFilm): read with the chapter, so
       nothing is decoded while the world is on screen, but laid on the bones only when the film that brings it close
       begins, and given back when it ends (its buffers and its own sheets out of the phone's graphics memory: about 50 MB
       each, v26.5's measure). The film first shows it after a black (the festival's second half begins under the cut's
       black), so its upload is never on screen. A sheet the full body borrows from the near one is not given back */
    function fullOn(P) { if (P && P.o.fullFilm && !P.lv[0]) whenReady(P, () => { if (!P.lv[0]) addLevel(P, 0); }); }
    /* (v26.11: AND NOTHING ANOTHER BODY DRAWS. A full body is read once a file and shared (parseOnce), so the film's two
       share their shapes and sheets with whoever else wears the same body at full detail all chapter (a man of the
       waiting line wears the second one's, e4devc): given back as the film ended, they were taken off the chip under him
       too, and put back on it, on screen, the next time the player walked up to him. What any other body draws, at any
       level, is kept now, as the near body's own always was; what is this body's alone is given back as before. Nothing
       drawn changes. `?opt=keepShared:0` gives everything back as before) */
    function fullOff(P) {
      if (!P || !P.o.fullFilm || !P.lv[0]) return;
      const near = new Set(); for (const q of P.lv[1] || []) for (const mt of [].concat(q.material)) near.add(mt);
      const keep = new Set();
      if (KEEPSHARED) for (const Q of people) if (Q !== P) for (const L of Q.lv) if (L) for (const q of L) {
        keep.add(q.geometry); for (const mt of [].concat(q.material)) { keep.add(mt); for (const k in mt) { const v = mt[k]; if (v && v.isTexture) keep.add(v); } } }
      for (const m of P.lv[0]) { P.model.remove(m); if (!keep.has(m.geometry)) m.geometry.dispose();
        for (const mt of [].concat(m.material)) if (!near.has(mt) && !keep.has(mt)) for (const k in mt) { const v = mt[k]; if (v && v.isTexture && !keep.has(v)) v.dispose(); } }
      P.lv[0] = null; P.lvNow = -1;
      /* (and the cull's list of the body's meshes read again without them: v26.8, the engine gives a re-registered
         body its own masks back first) */
      if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
    }
    const whenReady = (P, fn) => { if (!P) return; if (P.ready) fn(P); else P.then.push(fn); };
    /* the model slid so the body stands on the person's spot whatever its takes' own offsets, by their weights */
    /* (and set down: two written takes hold the whole body a few centimetres over the ground, measured on a devotee) */
    const SINK = { prostrate: 0.046, offer: 0.049 };
    /* FEET ON THE GROUND, read (mkPerson, above). For each take a body has that does not sit: the lowest of what touches
       the ground over the part of it that is played, and the height that sets that GROUND_SOLE under the person's spot
       (P.offY, with P.grounded saying it was read; P.groundRep keeps what was read, for a probe: feet, all, hips as a
       share of their standing height, low, off). The skin is read where it stands furthest out: of each bone's share of
       it, the points furthest along 64 ways (the feet's) or 14 (the rest's), because the lowest point of a posed body is
       one of its outermost, so a body is read at a thousand points and not at its tens of thousands, each exactly posed
       (getVertexPosition), at GROUND_N moments of a window or GROUND_NW of a whole take. Bodies of one file wearing a
       take in one window share a reading (groundMemo): a crowd of drivers costs it once */
    const GROUND_SOLE = -0.003, GROUND_N = 8, GROUND_NW = 12, GROUND_LOW = 0.75, groundMemo = new Map(), groundPts = new Map();
    const _grV = new THREE.Vector3(), _grI = new THREE.Matrix4(), _grM = new THREE.Matrix4();
    function sphereDirs(n) { const out = [], g = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = g * i; out.push([Math.cos(a) * r, y, Math.sin(a) * r]); } return out; }
    const DIRS_FOOT = sphereDirs(64), DIRS_BODY = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat([-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x / Math.sqrt(3), y / Math.sqrt(3), z / Math.sqrt(3)])))), DIRS_F = Float64Array.from(DIRS_FOOT.flat()), DIRS_B = Float64Array.from(DIRS_BODY.flat());      // (the same ways, one number after another)
    function groundPoints(P, skins) {
      if (groundPts.has(P.key)) return groundPts.get(P.key);
      /* (each point is kept as WHICH skin and which of its vertices, never the skin itself: every person of one file shares
         this list, and read through the first one's mesh, a crowd's driver was read in somebody else's pose: v26.2) */
      const out = { foot: [], body: [] };
      for (let si0 = 0; si0 < skins.length; si0++) { const q = skins[si0], pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name)), best = new Map(), K = skRows(q); let lk = -9, B = null;
        for (let i = 0; i < pos.count; i++) { let bj = -1, bw = -1, fw = 0;
          for (let c = 0; c < 4; c++) { const w = skW(K, i, c), j = skI(K, i, c); if (w > bw) { bw = w; bj = j; } if (foot[j]) fw += w; }
          const isF = fw >= 0.5, key2 = bj * 2 + (isF ? 1 : 0), D = isF ? DIRS_F : DIRS_B;
          if (key2 !== lk) { lk = key2; B = best.get(key2); if (!B) best.set(key2, B = { f: isF, v: new Float64Array(D.length / 3).fill(-Infinity), i: new Int32Array(D.length / 3).fill(-1) }); }
          const x = skP(K, i, 0), y = skP(K, i, 1), z = skP(K, i, 2), Bv = B.v, Bi = B.i;
          for (let d = 0, e = 0; d < Bv.length; d++, e += 3) { const u = x * D[e] + y * D[e + 1] + z * D[e + 2]; if (u > Bv[d]) { Bv[d] = u; Bi[d] = i; } } }
        for (const B of best.values()) { const seen = new Set(); for (const i of B.i) if (i >= 0 && !seen.has(i)) { seen.add(i); (B.f ? out.foot : out.body).push([si0, i]); } } }
      groundPts.set(P.key, out); return out;
    }
    function groundTakes(P, skins) {
      const o = P.o, seatT = (nm) => !!o.seat && (!o.seat.takes || o.seat.takes.test(nm));
      const sk = skins[0].skeleton, hi = sk.bones.indexOf(P.hips); if (hi < 0) return;
      P.model.position.set(0, 0, 0);
      const poseAt = (A, t) => { A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true); _grI.copy(P.group.matrixWorld).invert(); };
      const only = (name) => { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0); };
      const momentsOf = (name) => { const A = P.acts[name], d = A.getClip().duration, W = P.win && P.win[name], N = W ? GROUND_N : GROUND_NW, ts = [];
        for (let i = 0; i < N; i++) ts.push(W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : Math.min(d - 1e-3, d * i / (N - 1)));
        return ts; };
      /* (the hips' standing height: the highest they stand in any of this body's takes that do not sit. Read from the
         bind pose it came out at 2 to 15 cm on these files, and every take was left as it was: v26.2's first build) */
      let standH = groundPts.has(P.key + '|H') ? groundPts.get(P.key + '|H') : -Infinity;
      if (!(standH > -Infinity)) { for (const name in P.acts) { if (seatT(name)) continue; only(name);
          for (const t of momentsOf(name)) { poseAt(P.acts[name], t); standH = Math.max(standH, P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); } }
        groundPts.set(P.key + '|H', standH); }
      if (!(standH > 0.3)) { if (standH > -Infinity) console.warn(P.key + ': no standing height to read its takes against (' + standH.toFixed(2) + ')'); return; }
      const PTS = groundPoints(P, skins);
      const lowOf = (list) => { let m = Infinity; const mats = new Map(), sms = new Map();
        for (const [k, i] of list) { const q = skins[k]; if (!q) continue; let M = mats.get(q); if (!M) { M = new THREE.Matrix4().multiplyMatrices(_grI, q.matrixWorld); mats.set(q, M); }
          if (FASTSKIN) { let SM = sms.get(q); if (!SM) { SM = skinMats(q).map(x => x.clone()); sms.set(q, SM); } skinVertex(q, i, _grV, SM); } else q.getVertexPosition(i, _grV);
          _grV.applyMatrix4(M); if (_grV.y < m) m = _grV.y; } return m; };
      for (const name in P.acts) { if (seatT(name)) continue;
        const A = P.acts[name], d = A.getClip().duration, W = P.win && P.win[name], memo = P.key + '|' + name + '|' + (W ? W[0] + ',' + W[1] : '');
        let R = groundMemo.get(memo);
        if (!R) { const ts = momentsOf(name); only(name);
          let hipsLo = Infinity; for (const t of ts) { poseAt(A, t); hipsLo = Math.min(hipsLo, P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); }
          const low = hipsLo < GROUND_LOW * standH; let feet = Infinity, all = Infinity;
          for (let n = 0; n < ts.length; n++) { poseAt(A, ts[n]); feet = Math.min(feet, lowOf(PTS.foot));
            if (low || n === 0) all = Math.min(all, feet, lowOf(PTS.body)); }
          const contact = low ? all : feet;
          R = { feet: +feet.toFixed(4), all: +all.toFixed(4), hips: +(hipsLo / standH).toFixed(2), low, off: +(contact - GROUND_SOLE).toFixed(4) };
          if (!(Math.abs(R.off) < 0.2)) { console.warn(P.key + ': ' + name + ' read as standing ' + R.off.toFixed(3) + ' m off the ground: left as it was'); R.skip = true; }
          groundMemo.set(memo, R); }
        (P.groundRep = P.groundRep || {})[name] = R;
        if (R.skip) continue;
        P.offY[name] = R.off; (P.grounded = P.grounded || {})[name] = true; }
    }
    /* A RISE FROM A SEAT, on the ground (o.seat.rise: the name of the take he stands up in). Seated he is set on his seat
       by his bottom and his legs are laid down to the ground (seatDown); stood up he is set down by his soles, as any
       standing take is. Between, the take's own hips say how far he has risen: at each of 25 moments of it the height his
       hips have climbed from where he sits to the highest they reach, eased, takes him from the one height to the other
       (P.rise[name], read in personSettle at the take's own moment). Grandmaster Pho rises from his bench in play and in
       the films: on his seat's height his soles stood 7 cm under the ground the whole way up */
    function riseCurve(P, name, skins) {
      const A = P.acts[name]; if (!A || !(P.offY[name] != null)) return;
      const PTS = groundPoints(P, skins), d = A.getClip().duration, N = 25, ts = [], hs = [], fs = [];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
      P.model.position.set(0, 0, 0);
      for (let i = 0; i < N; i++) { const t = Math.min(d - 1e-3, d * i / (N - 1)); A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
        _grI.copy(P.group.matrixWorld).invert(); let m = Infinity;
        const sms = FASTSKIN ? new Map() : null;
        for (const [k, j] of PTS.foot) { const q = skins[k]; if (!q) continue; _grM.multiplyMatrices(_grI, q.matrixWorld);
          if (sms) { let SM = sms.get(q); if (!SM) { SM = skinMats(q).map(x => x.clone()); sms.set(q, SM); } skinVertex(q, j, _grV, SM); } else q.getVertexPosition(j, _grV);
          _grV.applyMatrix4(_grM); if (_grV.y < m) m = _grV.y; }
        ts.push(t); hs.push(P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); fs.push(m); }
      const W = P.win && P.win[name], t0 = W ? W[0] : 0; let h0 = hs[0]; for (let i = 0; i < N; i++) if (ts[i] <= t0) h0 = hs[i];
      const h1 = Math.max(...hs), seat = P.offY[name], off = [];
      if (!(h1 - h0 > 0.15)) { console.warn(P.key + ': ' + name + ' does not rise (' + (h1 - h0).toFixed(2) + ' m): left on its seat'); return; }
      const ks = [];
      for (let i = 0; i < N; i++) { const u = Math.max(0, Math.min(1, ((hs[i] - h0) / (h1 - h0) - 0.15) / 0.7)), k = u * u * (3 - 2 * u);
        off.push(seat + k * ((fs[i] - GROUND_SOLE) - seat)); ks.push(k); }
      (P.rise = P.rise || {})[name] = { ts, off, k: ks };
      (P.groundRep = P.groundRep || {})[name] = { seat: +seat.toFixed(4), stood: +(fs[N - 1] - GROUND_SOLE).toFixed(4), rise: +(h1 - h0).toFixed(3) };
    }
    /* HEAD TURNS RESTRAINED (o.headDamp: { take: [k, reference take] }; Chad, 13 Nov 2026: "for the audience looking left
       and right, i think the angle to left and right is too extreme, and can be slightly restrained", and "When
       grandmaster pho talks, his head also moves too much to the right, i think the head movement can be greatly
       restrained"). Measured (tools/probes/headturn.mjs): the kneel's look round swept the face from 54 degrees to one
       side to 61 to the other, and Grandmaster Pho's talk turned his face up to 56 degrees to his right. So while a take
       named here is worn, the turns of the upper chest, the neck and the head are laid `k` of the way from a reference to
       where the take puts them: the reference is that take's own middle (the mean of those turns over its window: the look
       round about its centre) or another take's (his talk about his rest, which faces his front). The motion is the
       take's, smaller, and nothing else moves. Laid after the mixer has posed the body every frame (the mixer writes those
       turns again each frame), in play and in a film's pose alike, before a look (gaze) is laid over it */
    const _hdQ = new THREE.Quaternion();
    function headDampInit(P) {
      const D = P.o.headDamp, bones = [];
      for (const nm of ['Spine2', 'Neck', 'Head']) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) { bones.push(P.bone[n]); break; } }
      if (!D || !bones.length) return;
      const meanOf = (name) => { const A = P.acts[name]; if (!A) return null; const d = A.getClip().duration, W = P.win && P.win[name], N = 24, acc = bones.map(() => [0, 0, 0, 0]), first = [];
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        for (let i = 0; i < N; i++) { A.time = W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : d * i / N; P.mixer.update(0);
          bones.forEach((b, j) => { const q = b.quaternion; if (i === 0) first[j] = q.clone();
            const s = q.x * first[j].x + q.y * first[j].y + q.z * first[j].z + q.w * first[j].w < 0 ? -1 : 1; acc[j][0] += q.x * s; acc[j][1] += q.y * s; acc[j][2] += q.z * s; acc[j][3] += q.w * s; }); }
        return acc.map(v => new THREE.Quaternion(v[0], v[1], v[2], v[3]).normalize()); };
      P.hd = { bones, take: {} };
      for (const name in D) { const spec = [].concat(D[name]), M = P.acts[name] ? meanOf(spec[1] || name) : null; if (M) P.hd.take[name] = { k: +spec[0], M }; }
    }
    function headDampLay(P) {
      const H = P.hd; if (!H) return;
      let best = null, bw = 0, cut = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0) { cut += w * (1 - H.take[n].k); if (w > bw) { bw = w; best = n; } } }
      if (!best || !(cut > 1e-4)) return;
      const M = H.take[best].M, kk = 1 - Math.min(1, cut);
      if (NOGARB) { const L = H.bones; for (let j = 0; j < L.length; j++) { const b = L[j]; _hdQ.copy(b.quaternion); b.quaternion.copy(M[j]).slerp(_hdQ, kk); } }
      else H.bones.forEach((b, j) => { _hdQ.copy(b.quaternion); b.quaternion.copy(M[j]).slerp(_hdQ, kk); });
      if (!P.driver) H.bones[0].updateWorldMatrix(false, true);
    }
    /* THE SHOULDERS LET DOWN (o.shoulders: { take: k }; v26.8, Chad, 13 Nov 2026: "ton's natural resting posture while
       standing, has his shoulders very raised and tensed up, make it look more natural"). Measured (tools/probes/
       jointscan.mjs: the collar bone's rise from its root at the neck out to the shoulder joint, against the body's own A
       pose, its neutral): the library's stand, laid on these bodies, holds both collar bones 27 to 49 degrees over their
       neutral, a full shrug (Ton 37 and 49), on everyone who wears it: it was made on a body whose arms begin level, and
       its collar bones came over raised. So while a take named here is worn, each collar bone is laid `k` of the way from
       where the take holds it to its bind pose with the take's own motion about its middle kept (the mean of its turn over
       the take's window: a breath that lifts the shoulders still lifts them), and the upper arm is given back its turn
       against the collar bone's parent, so the arm hangs and swings exactly as the take has it and only the shoulder
       comes down. Laid after the mixer and before any hand is laid (a hand on a thing reaches from the shoulder as it now
       is), taken off by armsBack() before the mixer runs again (v11.5) */
    /* (v26.8, Chad, the same evening, when the same shrug had been measured on everyone else who stands and left for his
       word: "there are also many other standing audience models all with the same raised shoulder problem, fix all of
       them the way you fixed Ton. All of them." So it is every body's: the stand and the talk let down wherever a body has
       them, unless it says `shoulders: null`) */
    const STAND_SH = { Idle_3: 1, Stand_and_Chat: 1 };
    const _sdq = new THREE.Quaternion(), _sdq2 = new THREE.Quaternion();
    function shouldersInit(P) {
      const asked = P.o.shoulders !== undefined, D = asked ? P.o.shoulders : STAND_SH; if (!D) return;
      if (!Object.keys(D).some(n => P.acts[n])) return;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const S = [];
      for (const S0 of ['Left', 'Right']) { const cl = bone(S0 + 'Shoulder'), up = bone(S0 + 'Arm'); if (!cl || !up || up.parent !== cl) continue;
        const qb = bindLocal(P, cl); if (qb) S.push({ cl, up, qb, scl: new THREE.Quaternion(), sup: new THREE.Quaternion(), M: {} }); }
      if (!S.length) { if (asked) console.warn(P.key + ': o.shoulders asked, and no collar bone with its upper arm under it'); return; }
      /* (each take's middle turn of each collar bone, over the window the take is worn in: headDampInit's measure) */
      for (const name in D) { const A = P.acts[name]; if (!A) continue; const d = A.getClip().duration, W = P.win && P.win[name], N = 24, acc = S.map(() => [0, 0, 0, 0]), first = [];
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        for (let i = 0; i < N; i++) { A.time = W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : d * i / N; P.mixer.update(0);
          S.forEach((R, j) => { const q = R.cl.quaternion; if (i === 0) first[j] = q.clone();
            const sg = q.x * first[j].x + q.y * first[j].y + q.z * first[j].z + q.w * first[j].w < 0 ? -1 : 1; acc[j][0] += q.x * sg; acc[j][1] += q.y * sg; acc[j][2] += q.z * sg; acc[j][3] += q.w * sg; }); }
        S.forEach((R, j) => { R.M[name] = new THREE.Quaternion(acc[j][0], acc[j][1], acc[j][2], acc[j][3]).normalize(); }); }
      P.shd = { S, take: Object.assign({}, D), on: false };
    }
    const _sdm = new THREE.Quaternion();
    function shouldersLay(P) {
      const H = P.shd; if (!H) return;
      let best = null, bw = 0, k = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0 && H.S[0].M[n]) { k += w * H.take[n]; if (w > bw) { bw = w; best = n; } } }
      if (!best || !(k > 1e-4)) return;
      k = Math.min(1, k);
      for (const R of H.S) {
        R.scl.copy(R.cl.quaternion); R.sup.copy(R.up.quaternion);
        /* the collar bone: its bind pose, with the take's motion about its middle laid on it; k of the way there */
        /* (v35.0: between two takes the middle is between theirs, by their weights: the heavier one's was taken, and as Ton began and ended a line
           his hands leapt 7 to 9 cm in the picture where the two weights crossed) */
        _sdm.copy(R.M[best]); let sw = bw; for (const n in H.take) { const w = P.w[n] || 0; if (n === best || !(w > 0) || !R.M[n]) continue; sw += w; _sdm.slerp(R.M[n], w / sw); }
        _sdq.copy(_sdm).invert().premultiply(R.cl.quaternion); _sdq2.copy(R.qb).multiply(_sdq);
        R.cl.quaternion.slerp(_sdq2, k);
        /* the upper arm: the same turn against the collar bone's parent as before (old collar * old arm = new collar * new arm) */
        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);
        if (!P.driver) R.cl.updateWorldMatrix(false, true);
      }
      H.on = true;
    }
    function riseOff(R, t, which = 'off') {
      const ts = R.ts, V = R[which], n = ts.length; if (t <= ts[0]) return V[0]; if (t >= ts[n - 1]) return V[n - 1];
      let i = 1; while (i < n - 1 && ts[i] < t) i++; const u = (t - ts[i - 1]) / (ts[i] - ts[i - 1]); return V[i - 1] + (V[i] - V[i - 1]) * u;
    }
    function personSettle(P) {
      if (!P.model) return; P.posed = true; let ox = 0, oz = 0, oy = 0, rk = 0;       // (posed: it is moved here, so it is gone through again: restsUnseen)
      /* (o.sink: a body's own measure for a take: the same written walk lays one dancer's feet 2.5 cm under the turf and
         the other's 1 cm over it: gait.mjs, each ankle against where it stands at rest) */
      const SK = P.o.sink;
      for (const k in P.w) { const w = P.w[k], f = P.off[k]; if (w > 0 && f) { ox += f[0] * w; oz += f[1] * w; }
        const sk = P.grounded && P.grounded[k] ? 0 : (SK && SK[k] != null ? SK[k] : SINK[k]); if (w > 0 && sk) oy += sk * w;
        const oyk = P.rise && P.rise[k] ? riseOff(P.rise[k], P.acts[k].time) : P.offY[k]; if (w > 0 && oyk) oy += oyk * w;
        if (w > 0 && P.rise && P.rise[k]) rk += w * riseOff(P.rise[k], P.acts[k].time, 'k'); }
      P.riseK = rk;
      P.model.position.x = -ox; P.model.position.z = -oz; P.model.position.y = -oy;
    }
    /* A WINDOW of a take (o.win: { take: [from, length, seconds] }): a take that is right only for part of its length is
       played back and forth inside that part, eased at both ends (the seated idle leans far forward for five of its ten
       seconds: only its upright ends are a master's rest). The window may run past the take's end: it wraps.
       THERE AND BACK TAKES `seconds` (Chad, 12 Nov 2026: "grandmaster pho is bobbing and bouncing too much in his
       passive pose, slow down the bobbing significantly"). Unsaid, it is twice the window's own length, the take's own
       pace: and a SHORT window at the take's own pace is a bob (his rest was 0.3 s of a take there and back every
       0.6 s: his head at 15 cm a second, measured by tools/probes/windowread.mjs; held half risen on 0.28 s of the rise
       it went 16 cm there and back every 0.56 s). A window that is a REST says its seconds. */
    function windowTime(P) {
      if (!P.win) return;
      for (const name in P.win) { const A = P.acts[name]; if (!A || !(P.w[name] > 0)) continue;
        const W = P.win[name], [from, len] = W, d = A.getClip().duration, u = (P.clock / (W[2] > 0 ? W[2] : len * 2)) % 1, k = 0.5 - 0.5 * Math.cos(u * 2 * Math.PI);
        A.time = (((from + k * len) % d) + d) % d; A.timeScale = 0; }
    }
    /* which take a person wears from now on (eased over `fade` seconds); `restart` begins it at its start */
    function take(P, name, fade = 0.4, restart = false) {
      if (!P) return false;
      if (!P.ready) { P.cur = name; P.then.push(() => take(P, name, 0, restart)); return true; }
      if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return false; }
      if (P.owed > 0) poseOwed(P);                                              // (time still owed to a crowd's driver belongs to the takes as they were: poseOwed)
      if (restart || P.cur !== name) { if (restart || P.w[name] < 0.01) P.acts[name].time = 0; }
      if (P.span && P.span.name !== name) P.span = null;
      if (!(P.win && P.win[name]) && !(P.span && P.span.name === name)) P.acts[name].timeScale = 1;       // (a take once windowed runs again when its window is gone)
      P.cur = name; P.fade = fade; P.filmT = null;
      if (!(fade > 0)) { for (const k in P.acts) { P.w[k] = k === name ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); } personSettle(P); }
      return true;
    }
    /* a film's pose: this take at this moment of its own length (held at its end, or wrapped if `loop`), absolutely */
    /* (a take a body does not have fails silently and the man stands as he was: v11.2. A film that asks for one is
       told so once, in the console, where every probe of this chapter reads it) */
    const _noTake = new Set();
    function noTake(P, name) { const k = P.key + ':' + name; if (_noTake.has(k)) return; _noTake.add(k); console.warn(P.key + ' has no take ' + name + ' (a film asked for it; it has: ' + Object.keys(P.acts).join(', ') + ')'); }
    /* (v26.8: an optional THIRD take, name3 at k3 from t3, so a body blended between two takes can go on into a third
       from exactly where it stands: the brown hermit sits up at 0.42 of his laying-on take, and at the petals the
       film switched to the whole of it in one frame, his lean jumping from about ten degrees to twenty-five. Absent,
       every weight is what it was) */
    function pose(P, name, t, loop = false, name2 = null, k2 = 0, t2 = 0, name3 = null, k3 = 0, t3 = 0) {
      if (!P || !P.ready) return;
      if (!P.acts[name]) { noTake(P, name); return; }
      if (P.owed > 0) poseOwed(P);
      if (name2 && !P.acts[name2]) noTake(P, name2);
      if (name3 && !P.acts[name3]) noTake(P, name3);
      for (const k in P.acts) { const w = k === name ? 1 - (name2 ? k2 : 0) - (name3 ? k3 : 0) : (k === name2 ? k2 : (k === name3 ? k3 : 0)); P.w[k] = w; P.acts[k].setEffectiveWeight(w); }
      const A = P.acts[name], d = A.getClip().duration; A.time = loop ? ((t % d) + d) % d : Math.max(0, Math.min(d - 1e-3, t));
      if (name2 && P.acts[name2]) { const A2 = P.acts[name2], d2 = A2.getClip().duration; A2.time = Math.max(0, Math.min(d2 - 1e-3, t2)); }
      if (name3 && P.acts[name3]) { const A3 = P.acts[name3], d3 = A3.getClip().duration; A3.time = Math.max(0, Math.min(d3 - 1e-3, t3)); }
      P.cur = name; P.filmT = t; P.posed = true; armsBack(P); personSettle(P); P.mixer.update(0);
      if (P.hd) headDampLay(P);
      if (P.shd) shouldersLay(P);
      if (P.restLegs) seatLegsLay(P);
      if (P.restHands && !(P.layK > 0)) restHandsLay(P);
      if (!P.htLate) handsTrue(P);
    }
    /* (v26.18: a person put somewhere stands on the floor that is there: the hall's is 0.48 m up, its steps between; on the
       ground of the Wai Kru that is 0, as it was) */
    function put(P, x, z, ry, y = hallGround(x, z)) { if (!P) return; P.group.position.set(x, y, z); if (ry != null) P.group.rotation.y = ry; }
    const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);                 // the turn that faces a +z-facing body at a point
    /* every frame of play: weights eased on the wall clock, takes run, bodies settled */
    let turnsSeen = -1;
    function peopleTick(wdt, live) {
      const turns = ctx.cullTurns ? ctx.cullTurns() : -1, drawn = turns !== turnsSeen; turnsSeen = turns;      // (has anything been drawn since the last tick)
      for (const P of people) {
        if (!P.ready || (!P.group.visible && !P.driver) || (P.driver && P.idle)) continue;
        if (P.filmT != null && !live) continue;                                  // a film holds its people where it posed them
        if (P.filmT != null) { P.filmT = null; }
        let moved = false;
        for (const k in P.acts) { const to = k === P.cur ? 1 : 0, w = P.w[k];
          if (w !== to) { const st = P.fade > 0 ? wdt / P.fade : 1; P.w[k] = to > w ? Math.min(to, w + st) : Math.max(to, w - st); P.acts[k].setEffectiveWeight(P.w[k]); moved = true; } }
        if (moved) personSettle(P);
        P.clock += wdt * P.rate; windowTime(P);
        if (P.span) spanTick(P, wdt);
        if (P.rise) personSettle(P);
        /* (v34.0, 24 Dec 2026, H-SPEED) A CROWD'S DRIVER IS POSED ONLY FOR SOMEBODY IN THE PICTURE. Its clock, its takes' weights and its place in a bow go on as ever; the bones themselves, the dearest thing in this chapter's frame (two dozen bodies, a tenth of a millisecond each on a fast machine), wait until the
           engine finds one of its members in the picture of the drawing about to be made (memberSkin: cullBySphere's `seen`), and are then laid for that very moment, with all the time that has gone by since the last. Nobody else reads a driver's bones: it stands at the world's origin and is never drawn */
        if (P.lazy && drawn && wdt > 0) { P.owed += wdt; continue; }           // (where nothing is drawn, as when the net or the motion check steps the game without a picture, nobody would ask for it: it is posed here, as ever; and so is a step of no length, which only a test makes: a head's calming, headDampLay, is laid once more in each)
        const w = P.owed > 0 ? P.owed + wdt : wdt; P.owed = 0; poseNow(P, w);
      }
    }
    function poseOwed(P) { if (!(P.owed > 0) || !P.ready || P.filmT != null) return; const w = P.owed; P.owed = 0; poseNow(P, w); }
    /* a body laid for this moment, `wdt` seconds after it was last */
    function poseNow(P, wdt) {
        P.posed = true; armsBack(P);
        P.mixer.update(wdt * P.rate);
        if (P.hd) headDampLay(P);
        if (P.shd) shouldersLay(P);
        if (P.gaze || P.gazeK > 0) gazeTick(P, wdt);
        if (P.lay || P.layK > 0) layTick(P, wdt);
        if (P.restLegs) seatLegsLay(P);
        if (P.restHands && !(P.layK > 0)) restHandsLay(P);
        if (!P.htLate) handsTrue(P);
    }
    /* A TAKE PLAYED ONCE between two of its own moments, over `secs` seconds, eased at both ends (t1 may be before t0:
       a rise played backwards is a sitting down), then HELD on a small window at its end (o.hold: seconds of the take,
       back and forth from where it stopped; negative runs back; o.holdSecs: how long that takes there and back, where
       the hold is a stillness and not a beat) or handed on (o.then). A rise from a seat, a throw, a
       bow. Its window and its end are the person's own state, so reset() need only name a take again. */
    function span(P, name, t0, t1, secs, o = {}) {
      if (!P) return;
      whenReady(P, () => { if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return; }
        if (P.win && P.win[name]) delete P.win[name];
        P.span = { name, t0, t1, secs: Math.max(0.05, secs), u: 0, hold: o.hold != null ? o.hold : 0, holdSecs: o.holdSecs > 0 ? o.holdSecs : 0, then: o.then || null, curve: o.curve || null, n: ++P.actN };
        take(P, name, o.fade != null ? o.fade : 0.4); P.acts[name].time = t0; P.acts[name].timeScale = 0; });
    }
    function spanTick(P, wdt) {
      const Sp = P.span, A = P.acts[Sp.name]; if (!A) { P.span = null; return; }
      Sp.u = Math.min(1, Sp.u + wdt / Sp.secs);                                 // (wall seconds, whatever the person's own rate: a bow is in time with the ground)
      const d = A.getClip().duration; A.time = Math.max(0, Math.min(d - 1e-3, Sp.curve ? Sp.curve(Sp.u * Sp.secs) : Sp.t0 + (Sp.t1 - Sp.t0) * smo(Sp.u))); A.timeScale = 0;      // (v35.0, `curve`: the take's moment by the seconds since it began)
      if (Sp.u < 1) return;
      P.span = null;
      if (Sp.hold) { (P.win = P.win || {})[Sp.name] = Sp.holdSecs > 0 ? [Sp.t1, Sp.hold, Sp.holdSecs] : [Sp.t1, Sp.hold]; P.clock = 0; }
      if (Sp.then) Sp.then(P);
    }
    /* a take with a window of its own from now on (a pose held: both hands laid forward), or with none (it runs whole);
       `secs`, where said, is how long the window takes there and back (windowTime) */
    function hold(P, name, from, len, fade = 0.5, secs = 0) {
      if (!P) return;
      whenReady(P, () => { if (!P.acts[name]) return; P.span = null; ++P.actN;
        if (len == null) { if (P.win) delete P.win[name]; } else { (P.win = P.win || {})[name] = secs > 0 ? [from, len, secs] : [from, len]; P.clock = 0; }
        take(P, name, fade); if (len == null) P.acts[name].timeScale = 1; });
    }
    /* back to the take a person was built in, and its window */
    function rest(P, fade = 0.6) {
      if (!P) return;
      whenReady(P, () => { P.span = null; ++P.actN; const R = P.rest;
        if (R.win && R.win[R.take]) { (P.win = P.win || {})[R.take] = R.win[R.take]; P.clock = 0; }
        take(P, R.take, fade); });
    }
    /* a person who speaks plays his talking take from the line's own start, and goes back to rest after it (v11.4);
       whatever he is given to do meanwhile wins (the act's number has moved on) */
    function talk(P, secs, name) {
      if (!P) return;
      whenReady(P, () => { const tk = name || P.talkTake; if (!tk || !P.acts[tk]) return;
        if (P.win && P.win[tk]) delete P.win[tk];
        P.span = null; const n = ++P.actN; take(P, tk, 0.35); P.acts[tk].timeScale = 1;
        after(Math.max(0.4, secs - 0.15), () => { if (P.actN === n) rest(P, 0.5); }); });
    }
    /* A LOOK (v6.9): the head eased onto a point (or the lens) within a neck's reach, laid on after the mixer has
       written the take and so never stacked (the take writes the head again before the next look is laid). The face's
       own direction is the head's turn since its bind (headRest), not the bone's axes. */
    const _lkq = new THREE.Quaternion(), _lkq2 = new THREE.Quaternion(), _lkq3 = new THREE.Quaternion(), _lkv = new THREE.Vector3(), _lkv2 = new THREE.Vector3(), _lkz = new THREE.Vector3();
    function gaze(P, target, o = {}) { if (!P) return; P.gaze = target ? { target, reach: o.reach != null ? o.reach : 0.75, secs: o.secs || 0.9, down: o.down != null ? o.down : 0.03 } : null; if (!target) P.gazeOut = o.secs || 0.9; }
    function gazeTick(P, wdt) {
      const G = P.gaze, secs = G ? G.secs : (P.gazeOut || 0.9);
      P.gazeK = G ? Math.min(1, P.gazeK + wdt / secs) : Math.max(0, P.gazeK - wdt / secs);
      const L = G || P.gazeLast; if (G) P.gazeLast = G;
      if (!L || !(P.gazeK > 0) || !P.head || !P.headRest) return;
      const tg = L.target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(L.target[0], L.target[1], L.target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      /* the face's direction now, in the world: the head's turn since its bind, applied to +z */
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      _lkv2.sub(_lkv); _lkv2.y -= L.down * _lkv2.length(); _lkv2.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(_lkv2)))); if (ang < 1e-3) return;
      const k = smo(P.gazeK) * Math.min(1, L.reach / ang);
      _lkq3.setFromUnitVectors(_lkz, _lkv2); _lkq2.identity().slerp(_lkq3, k);        // the turn, in the world
      /* onto the head bone: world' = turn * world, so local' = parentWorld^-1 * turn * world */
      const par = P.head.parent; par.getWorldQuaternion(_lkq3);
      P.head.quaternion.copy(_lkq3.invert().multiply(_lkq2).multiply(_lkq));
    }
    /* a film's look: the head turned onto a point (or the lens) by k, now, with no clock of its own (after pose()) */
    function lookNow(P, target, k = 1, reach = 0.75, down = 0.03) {
      if (!P || !P.ready || !P.head || !P.headRest || !(k > 0)) return;
      const tg = target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(target[0], target[1], target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      tg.sub(_lkv); tg.y -= down * tg.length(); tg.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(tg)))); if (ang < 1e-3) return;
      _lkq3.setFromUnitVectors(_lkz, tg); _lkq2.identity().slerp(_lkq3, smo(c01(k)) * Math.min(1, reach / ang));
      P.head.parent.getWorldQuaternion(_lkq3);
      P.head.quaternion.copy(_lkq3.invert().multiply(_lkq2).multiply(_lkq));
    }
    /* HANDS LAID ON A THING (photograph 5: the kneeling man raises his bai sri in both hands and the seated master "has
       both his hands on it too": that is the empowerment, Chad's §0). A take holds a body's hands where that body's own
       motion puts them, and no two takes of two bodies put four hands on one bowl. So the BOWL is the truth and the
       hands go to it: each arm solved as two bones onto its wrist's place, the elbow down and out (v24.21's solver,
       below), and the hand turned so its palm lies on the thing with its fingers along it. Laid on after the take has
       posed the body, and UNDONE before the mixer runs again (the v11.5 law: the mixer writes a bone only when its
       take's value changes, so a turn left in a bone would be turned again from itself).
       A hand's own axes are MEASURED on the body, once (v25.3: "each hand's own surface and thumb side"), from its
       bind pose: armsOf. */
    const _ia = new THREE.Vector3(), _ib = new THREE.Vector3(), _ic = new THREE.Vector3(), _it = new THREE.Vector3(), _ie = new THREE.Vector3(),
          _ipo = new THREE.Vector3(), _iu = new THREE.Vector3(), _iv = new THREE.Vector3(), _ig = new THREE.Vector3(),
          _iqa = new THREE.Quaternion(), _iqb = new THREE.Quaternion(), _iqp = new THREE.Quaternion();
    function armTo(a, target, pole) {
      a.up.updateWorldMatrix(true, true);
      a.up.getWorldPosition(_ia); a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      const la = _ia.distanceTo(_ib), lb = _ib.distanceTo(_ic);
      _it.copy(target).sub(_ia); let d = _it.length(); if (d < 1e-5 || la < 1e-5 || lb < 1e-5) return;
      _it.divideScalar(d); d = THREE.MathUtils.clamp(d, Math.abs(la - lb) + 1e-3, la + lb - 1e-3);
      _ipo.copy(pole).sub(_ia); _ipo.addScaledVector(_it, -_ipo.dot(_it)); if (_ipo.lengthSq() < 1e-10) return; _ipo.normalize();
      const ca = THREE.MathUtils.clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
      _ie.copy(_ia).addScaledVector(_it, la * ca).addScaledVector(_ipo, la * sa);
      _iu.copy(_ib).sub(_ia).normalize(); _iv.copy(_ie).sub(_ia).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.up.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.up.parent.getWorldQuaternion(_iqp); a.up.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.up.updateWorldMatrix(false, true);
      a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      _iu.copy(_ic).sub(_ib).normalize(); _iv.copy(target).sub(_ib).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.fore.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.fore.parent.getWorldQuaternion(_iqp); a.fore.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.fore.updateWorldMatrix(false, true);
    }
    const ARMS = { L: ['LeftArm', 'LeftForeArm', 'LeftHand'], R: ['RightArm', 'RightForeArm', 'RightHand'] };
    const _hb = new THREE.Vector3(), _hf = new THREE.Vector3(), _hn = new THREE.Vector3(), _ha = new THREE.Vector3(), _hW = new THREE.Vector3(), _hP = new THREE.Vector3(),
          _hL = new THREE.Vector3(), _hm = new THREE.Matrix4(), _hm2 = new THREE.Matrix4(), _hq = new THREE.Quaternion(), _hq2 = new THREE.Quaternion();
    function armsOf(P) {
      if (P.arms !== undefined) return P.arms;
      P.arms = null;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const skins = P.lv[1]; if (!skins || !skins.length) return null;
      /* (a bone's place and turn in the bind pose, from whichever skin is bound to it) */
      const bindOf = (b) => { if (!b) return null; for (const sm of skins) { const i = sm.skeleton.bones.indexOf(b); if (i >= 0) return new THREE.Matrix4().copy(sm.skeleton.boneInverses[i]).invert(); } return null; };
      const at = (b) => { const m = bindOf(b); return m ? new THREE.Vector3().setFromMatrixPosition(m) : null; };
      const out = {}, v = new THREE.Vector3();
      for (const sd of ['L', 'R']) {
        const S0 = sd === 'L' ? 'Left' : 'Right', side = sd === 'L' ? 1 : -1;
        const up = bone(S0 + 'Arm'), fore = bone(S0 + 'ForeArm'), hand = bone(S0 + 'Hand'); if (!up || !fore || !hand) return null;
        const mh = bindOf(hand), ph = at(hand), pf = at(fore); if (!mh || !ph || !pf) return null;
        let f, nrm, palm;
        const pMid = at(bone(S0 + 'HandMiddle1')), pOut = at(bone(S0 + 'HandPinky1')) || at(bone(S0 + 'HandRing1')), pIn = at(bone(S0 + 'HandIndex1')) || pMid;
        if (pMid && pOut && pIn) {
          /* A RIG WITH FINGERS: the fingers' line runs from the wrist to the middle finger's root; across the palm runs
             from the little finger's root to the first finger's; the palm faces their cross (a left hand held out flat,
             fingers along +x and thumb to +z, faces down: +x cross +z; a right hand is its mirror) */
          f = pMid.clone().sub(ph); palm = 0.55 * f.length(); f.normalize();
          const ac = pIn.clone().sub(pOut); ac.addScaledVector(f, -ac.dot(f)).normalize();
          nrm = new THREE.Vector3().crossVectors(f, ac).multiplyScalar(side).normalize();
        } else {
          /* A RIG WITH NONE: the forearm's line carried on; the palm's normal is the thin axis of the skin the hand bone
             carries, about that line, signed to face down and in (as an A pose or a T pose holds a palm) */
          f = ph.clone().sub(pf).normalize();
          const u = new THREE.Vector3(0, 1, 0); if (Math.abs(f.y) > 0.9) u.set(0, 0, 1); u.addScaledVector(f, -u.dot(f)).normalize(); const w = new THREE.Vector3().crossVectors(f, u);
          let n = 0, su = 0, sw = 0, suu = 0, sww = 0, suw = 0, len = 0;
          for (const sm of skins) { const hi = sm.skeleton.bones.indexOf(hand), g = sm.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sk = g.attributes.skinWeight; if (hi < 0 || !si || !sk) continue;
            for (let i = 0; i < pos.count; i++) { let wt = 0; for (let j = 0; j < 4; j++) if (si.getComponent(i, j) === hi) wt += sk.getComponent(i, j);
              if (wt < 0.6) continue;
              v.fromBufferAttribute(pos, i).applyMatrix4(sm.bindMatrix).sub(ph); const a = v.dot(u), b = v.dot(w); len = Math.max(len, v.dot(f));
              n++; su += a; sw += b; suu += a * a; sww += b * b; suw += a * b; } }
          if (n < 12) { console.warn(P.key + ': the ' + sd + ' hand has no fingers and no skin of its own to measure'); return null; }
          const cuu = suu / n - (su / n) * (su / n), cww = sww / n - (sw / n) * (sw / n), cuw = suw / n - (su / n) * (sw / n), th = 0.5 * Math.atan2(2 * cuw, cuu - cww) + Math.PI / 2;
          nrm = u.clone().multiplyScalar(Math.cos(th)).addScaledVector(w, Math.sin(th)).normalize();
          const ref = nrm.x * -side - nrm.y;                                     // (down and in: the left hand is at +x of a body that faces +z)
          if (Math.abs(ref) < 0.2) console.warn(P.key + ': the ' + sd + ' palm faces neither down nor in at rest (' + ref.toFixed(2) + '): its side is a guess');
          if (ref < 0) nrm.negate();
          palm = 0.3 * Math.max(0.12, Math.min(0.24, len));
        }
        const ri = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(mh)).invert();
        const fL = f.clone().applyQuaternion(ri), nL = nrm.clone().applyQuaternion(ri), aL = new THREE.Vector3().crossVectors(nL, fL);
        out[sd] = { up, fore, hand, fL, nL, aL, palm, side, fingers: !!(pMid && pOut && pIn), wrote: false, qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qHand: new THREE.Quaternion() };
      }
      P.arms = out; return out;
    }
    /* (before a body's mixer runs: what was laid on its arms is taken off) */
    function armsBack(P) { const HT0 = P.ht; if (HT0 && HT0.on) { for (const R of HT0.W) if (R.on) { R.fore.quaternion.copy(R.sf); R.hand.quaternion.copy(R.sh); R.on = false; }
        for (const R of HT0.J) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; }
        for (const R of HT0.K) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; } HT0.on = false; }
      const LG = P.restLegs; if (LG && LG.wrote) { for (const sd in LG.R) { const r = LG.R[sd]; r.up.quaternion.copy(r.qUp); r.fore.quaternion.copy(r.qFore); r.foot.quaternion.copy(r.qFoot);
        if (r.gUp) r.gUp.quaternion.copy(r.qGUp); if (r.gLow) r.gLow.quaternion.copy(r.qGLow); } LG.wrote = false; }
      const A = P.arms; if (A) for (const sd in A) { const a = A[sd];
      if (a.curled) { for (const F of a.fing) F.b.quaternion.copy(F.q); if (a.fingRest) { for (const F of a.fingRest) F.b.quaternion.copy(F.q); a.fingRest = null; } a.curled = false; }
      if (!a.wrote) continue; a.up.quaternion.copy(a.qUp); a.fore.quaternion.copy(a.qFore); a.hand.quaternion.copy(a.qHand); a.wrote = false; }
      const RH0 = P.restHands; if (RH0) for (const sd in RH0.R) { const fl = RH0.R[sd].fol; if (fl) for (const F of fl) if (F.on) { F.b.quaternion.copy(F.q); F.on = false; } }
      /* (the shoulders let down were laid first, under every hand: so they are taken off last) */
      const SH = P.shd; if (SH && SH.on) { for (const R of SH.S) { R.cl.quaternion.copy(R.scl); R.up.quaternion.copy(R.sup); } SH.on = false; } }
    /* A HAND CLOSED ROUND A THING (the woman with the taper): each finger's three joints turned by `th` radians toward
       the palm's own facing, about the hand's own measured across-axis as it lies in the world now. Laid on after
       handTo() and taken off by armsBack() before the mixer runs again, as every laid pose is (v11.5). A rig with no
       finger bones is left as it is. */
    function curlFingers(P, sd, th) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a) return;
      if (!a.fing) { a.fing = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'Hand' + f + i] || P.bone['mixamorig:' + S0 + 'Hand' + f + i]; if (b) a.fing.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.fing.length) return;
      if (!a.curled) { for (const F of a.fing) F.q.copy(F.b.quaternion); a.curled = true; }
      a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq); _hn.copy(a.nL).applyQuaternion(_hq); _ha.crossVectors(_hf, _hn).normalize();
      for (const F of a.fing) { _hq.setFromAxisAngle(_ha, th * (F.i === 3 ? 0.7 : 1)); F.b.parent.getWorldQuaternion(_hq2);
        /* world' = turn * world, so local' = parentWorld^-1 * turn * parentWorld * local */
        F.b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); }
    }
    /* (v26.11, NOGARB) a hand's resting turns, kept before a pose is laid on them: ONE list a hand and a caller (`key`),
       its turns copied in again each time (the same numbers a new list held: q copied from the bone as clone() made it;
       `i` the joint's own, or the one given), where a new list and a new turn for each joint were made every frame */
    function restList(a, key, from, i1) {
      let L = a[key];
      if (!L || L.length !== from.length) { L = a[key] = from.map(F => ({ b: F.b, q: new THREE.Quaternion(), i: 0 })); }
      for (let j = 0; j < from.length; j++) { const F = from[j], R = L[j]; R.b = F.b; R.q.copy(F.b.quaternion); R.i = i1 > 0 ? i1 : F.i; }
      return L;
    }
    /* (v26.8) A HAND OPENED ROUND A THING HELD FROM BELOW (photograph 5: the kneeling man's fingers spread up the bowl's
       sides, straight and a little bent, where the woman's take left hers closed in fists against it, Chad: "the arms of
       the female ... dont look very natural and abit awkward while holding the bai sri"): each finger's and the thumb's
       joints laid at the body's own A pose (open, relaxed: the generated people were made in it), then the four fingers
       bent toward the palm by `curl` radians at their three joints (the bowl's curve), about the hand's own across-axis.
       Laid after handTo() and taken off by armsBack() before the mixer runs again (the same bookkeeping curlFingers
       keeps). A rig with no finger bones is left as it is */
    function fingersOpen(P, sd, k = 1, curl = [0.18, 0.22, 0.12]) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a || !(k > 0)) return;
      if (!a.fing) { a.fing = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'Hand' + f + i] || P.bone['mixamorig:' + S0 + 'Hand' + f + i]; if (b) a.fing.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.thumb) { a.thumb = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'HandThumb' + i] || P.bone['mixamorig:' + S0 + 'HandThumb' + i]; if (b) a.thumb.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.fing.length) return;
      if (!a.curled) { for (const F of a.fing) F.q.copy(F.b.quaternion); a.fingRest = NOGARB ? restList(a, 'frT', a.thumb, 0) : a.thumb.map(F => ({ b: F.b, q: F.b.quaternion.clone(), i: F.i })); a.curled = true; }
      if (NOGARB) { for (const F of a.fing) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); }
        for (const F of a.thumb) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); } }
      else for (const F of a.fing.concat(a.thumb)) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); }
      a.hand.updateWorldMatrix(true, true);
      a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq); _hn.copy(a.nL).applyQuaternion(_hq); _ha.crossVectors(_hf, _hn).normalize();
      for (const F of a.fing) { _hq.setFromAxisAngle(_ha, curl[F.i - 1] || 0); F.b.parent.getWorldQuaternion(_hq2);
        F.b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); F.b.updateWorldMatrix(false, true); }
      /* (part of the way, while the hold begins or ends: each joint eased from the take's own) */
      if (k < 0.999) { for (const F of a.fing) { _hq.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_hq, k); }
        for (const F of a.fingRest) { _hq.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_hq, k); }
        a.hand.updateWorldMatrix(false, true); }
    }
    /* ONE HAND onto a thing, by k: its palm's middle at `at` (a point of the thing's surface), its fingers along `f`,
       its palm facing `n` (into the thing). o: { back: how far behind the palm's middle the wrist is, in metres (the
       hand's own measure unless said); off: how far the wrist stands off the surface; out, down: the elbow's side,
       from the shoulder } */
    function handTo(P, sd, at, f, n, k = 1, o = {}) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a || !(k > 0)) return false;
      if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
      P.group.updateWorldMatrix(true, true);
      const ks = smo(c01(k));
      _hf.set(f[0], f[1], f[2]).normalize(); _hn.set(n[0], n[1], n[2]); _hn.addScaledVector(_hf, -_hn.dot(_hf)).normalize();
      _hW.set(at[0], at[1], at[2]).addScaledVector(_hf, -(o.back != null ? o.back : a.palm)).addScaledVector(_hn, -(o.off != null ? o.off : 0.022));
      a.hand.getWorldPosition(_hb); _hW.set(lp(_hb.x, _hW.x, ks), lp(_hb.y, _hW.y, ks), lp(_hb.z, _hW.z, ks));
      a.up.getWorldPosition(_hP); P.group.getWorldQuaternion(_hq); _hL.set(1, 0, 0).applyQuaternion(_hq);
      _hP.addScaledVector(_hL, a.side * (o.out != null ? o.out : 0.3)); _hP.y -= (o.down != null ? o.down : 0.32);
      /* (o.aft: the elbow drawn behind the body too, for a hand held at the hip: the woman with the taper. Absent, nothing moves) */
      if (o.aft) { _hL.set(0, 0, 1).applyQuaternion(_hq); _hP.addScaledVector(_hL, -o.aft); }
      armTo(a, _hW, _hP);
      _ha.crossVectors(_hn, _hf); _hm.makeBasis(_ha, _hn, _hf); _hm2.makeBasis(a.aL, a.nL, a.fL).transpose(); _hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);
      a.hand.parent.getWorldQuaternion(_hq2); _hq.premultiply(_hq2.invert());
      if (ks < 0.999) a.hand.quaternion.slerp(_hq, ks); else a.hand.quaternion.copy(_hq);
      a.hand.updateWorldMatrix(false, true);
      return true;
    }
    /* both hands, from a grip (baiGrip below) */
    function handsTo(P, grip, k = 1) { if (!grip) return; for (const sd of ['L', 'R']) if (grip[sd]) handTo(P, sd, grip[sd].at, grip[sd].f, grip[sd].n, k, grip[sd]); }
    /* WHERE TWO HANDS LIE ON A BAI SRI that stands at `c` (the middle of its foot, in the world) drawn at size s, for a
       body at `from` (so "forward" is from the body to the bowl). ON it (a master's: the palms down and in on the tiers
       of marigold above the bowl's rim, the fingers forward and a little down) or UNDER it (the one who offers it: the
       palms up and in under the bowl's swell, the fingers forward and up). The bowl's measures are the model's own
       (tools/probes/bands.mjs: the foot 0.09 m wide, the swell 0.13 at 0.15 m, the rim 0.19 at 0.21, tiers above) */
    function baiGrip(c, s, from, how = 'on') {
      const fx = c[0] - from[0], fz = c[2] - from[1], d = Math.hypot(fx, fz) || 1, F = [fx / d, fz / d], Lf = [F[1], -F[0]], out = {};
      for (const [sd, sg] of [['L', 1], ['R', -1]]) {
        if (how === 'on') { const r = 0.128 * s, y = 0.285 * s;
          out[sd] = { at: [c[0] + Lf[0] * sg * r - F[0] * 0.035, c[1] + y, c[2] + Lf[1] * sg * r - F[1] * 0.035],
                      f: [F[0] * 0.9 - Lf[0] * sg * 0.32, -0.3, F[1] * 0.9 - Lf[1] * sg * 0.32], n: [-Lf[0] * sg * 0.62, -0.78, -Lf[1] * sg * 0.62], out: 0.3, down: 0.3 }; }
        else { const r = 0.112 * s, y = 0.105 * s;
          out[sd] = { at: [c[0] + Lf[0] * sg * r - F[0] * 0.03, c[1] + y, c[2] + Lf[1] * sg * r - F[1] * 0.03],
                      f: [F[0] * 0.85 - Lf[0] * sg * 0.22, 0.48, F[1] * 0.85 - Lf[1] * sg * 0.22], n: [-Lf[0] * sg * 0.8, 0.55, -Lf[1] * sg * 0.8], out: 0.22, down: 0.4 }; }
      }
      return out;
    }
    /* WHERE TWO HANDS CARRY A TRAY that stands at `c` (the middle of its foot, in the world), its foot r in radius, for a
       body at `from`: the palms up under its foot at either side, the fingers forward and a little in */
    function trayGrip(c, r, from) {
      const fx = c[0] - from[0], fz = c[2] - from[1], d = Math.hypot(fx, fz) || 1, F = [fx / d, fz / d], Lf = [F[1], -F[0]], out = {};
      for (const [sd, sg] of [['L', 1], ['R', -1]])
        out[sd] = { at: [c[0] + Lf[0] * sg * r * 0.84 - F[0] * 0.03, c[1] - 0.004, c[2] + Lf[1] * sg * r * 0.84 - F[1] * 0.03],
                    f: [F[0] * 0.92 - Lf[0] * sg * 0.3, 0.1, F[1] * 0.92 - Lf[1] * sg * 0.3], n: [-Lf[0] * sg * 0.25, 0.95, -Lf[1] * sg * 0.25], out: 0.2, down: 0.42 };
      return out;
    }
    /* in play: a body's hands eased onto a grip and off it again (a grip may be a function, answering where the thing
       is now); in a film handsTo() is called by the film's own clock */
    function lay(P, grip, o = {}) { if (!P) return; if (grip) { P.lay = { grip, secs: o.secs || 0.8 }; P.layLast = P.lay; } else { P.lay = null; P.layOut = o.secs || 0.8; } }
    function layTick(P, wdt) {
      const G = P.lay, secs = G ? G.secs : (P.layOut || 0.8);
      P.layK = G ? Math.min(1, (P.layK || 0) + wdt / secs) : Math.max(0, (P.layK || 0) - wdt / secs);
      const L = G || P.layLast; if (!L || !(P.layK > 0)) return;
      handsTo(P, typeof L.grip === 'function' ? L.grip() : L.grip, P.layK);
    }
    /* HIS HANDS AT REST (o.handsOn; Chad, 12 Nov 2026, of the three monks as they first went live: "Look at the arms
       and hands of those monks, its completely unacceptable, how did that pass your review?"). MINE, both times: a
       seated take lays a body's hands where the body it was made on had its thighs, and on these robed bodies they went
       into the cloth; my first fix sent each palm flat onto the lap whatever the arm had to do (the wrists broke back,
       the elbows flared, the fingers stood stiff: claws), and my second moved the take's own arm as little as it could
       (the take's fingers closed into fists on the robe; Chad's monk's hands hung in the air before his knees). Both
       went past me in small pictures; and my third, the first laid as below, sent both elbows back and IN, inside his
       flank, the forearms out through the roll of his robe at the waist (an elbow bent toward a point behind the wrist,
       and by the shortest arc), seen only when the pictures were opened full size. So a rest is now DESIGNED as a body
       rests, and every one is photographed full size, high res, from before him, from each side and close on each
       hand, before it is built on (tracker §15.5).
       how 'lap': THE PALMS ON THE THIGHS, THE ELBOWS AT HIS SIDES. Each palm's middle on what is drawn of his lap (his
         body without his arms, read as heights up to 30 cm over his hip joints: `top`), wherever along the thigh leaves
         the reach from shoulder to wrist `ratio` of the arm's length (0.87, an elbow bent as an arm at rest bends it),
         the thigh's middle preferred where it cannot be had (or at `at`, if given); `out` to its outer side. The elbow
         behind the line from shoulder to wrist and below it, turned out from his side a step at a time until the upper
         arm and the forearm, each swept at its own thickness, clear what is drawn of him; the arm solved about its own
         elbow's hinge, read off his take (armHinge). The fingers carried on along the forearm's own line seen from
         above, a quarter of the way toward the thigh's, following the cloth's slope, the palm facing the cloth; the
         wrist `off` above it. Fingers with bones are his file's own at rest (the bind pose: a relaxed open hand), each
         joint curled by `curl` toward the palm, the little finger most. Measured once, on the take he rests in at its
         window's start, and reported (P.restRep: where, the reach, how far turned out, the wrist's bend).
       A HAND OF ONE PIECE (Chad's monk: no finger bones; each hand is his scan's, open, the fingers spread and a little
         cupped: tools/probes/handaxes.mjs, and photographed) is laid the same way by its own measured axes (handAxes).
         Palms joined before his chest were tried first, episode 3's solve and then one of mine, and refused by
         photograph: open spread fingers cannot press flat, and from in front the two hands showed as two open palms
         side by side.
       Laid every frame after the mixer has posed him, and taken off before it runs again (armsBack: the v11.5 law) */
    const _rhA = new THREE.Vector3(), _rhB = new THREE.Vector3(), _rhC = new THREE.Vector3(), _rhD = new THREE.Vector3(), _rhQ = new THREE.Quaternion(), _rhQ2 = new THREE.Quaternion();
    const FINGERS = ['Index', 'Middle', 'Ring', 'Pinky'];
    /* (a bone's turn in its parent in the bind pose, from the skin's own inverse binds) */
    function bindLocal(P, b) {
      for (const sm of P.lv[1] || []) { const sk = sm.skeleton, i = sk.bones.indexOf(b), ip = b.parent ? sk.bones.indexOf(b.parent) : -1; if (i < 0 || ip < 0) continue;
        const m = new THREE.Matrix4().copy(sk.boneInverses[ip]).multiply(new THREE.Matrix4().copy(sk.boneInverses[i]).invert());     // (the parent's bind inverted, times this bone's bind)
        const q = new THREE.Quaternion(); m.decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; }
      return null;
    }
    /* A MAN SITTING ON A CHAIR AS PHOTOGRAPH 2'S MONKS SIT (o.seat.down: { y, sink, edge, r, apron, sole }): his bottom
       on the seat, his feet flat on the ground below his knees, whatever take he sits in. Chad's monk's chair-sits
       perch, made for a seat some 8 cm higher than this chair's (his hip joints 17 cm over his knees, his thighs sloping
       thirty-three degrees: sitread.mjs), so set down by his soles his bottom hung over the seat, and set on the seat his
       feet went under the ground. So his bottom is set on the seat (the second hundredth of the skin his hips and
       thighs carry, `sink` into it), and each LEG is solved as two bones (armTo, the arms' own solver) from his hip
       joint to where the take puts that ankle, on the ground (its sole `sole` from it), the knee forward; each foot
       keeps the turn the take gives it in the world. Then he is brought forward until his shins, between the seat's
       top and the foot of its apron, stand `r` past its front face (`edge` ahead of his spot), feet and all. Laid every
       frame after the mixer has posed him and taken off before it runs again (armsBack), as a hand's grip is */
    function seatDown(P, name, SE, skins) {
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const v = new THREE.Vector3(), loc = (b) => { b.getWorldPosition(v); return P.group.worldToLocal(v.clone()); };
      const feet = { Left: [], Right: [] }; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const role = q.skeleton.bones.map(b => /^(mixamorig:?)?(Hips|(Left|Right)UpLeg)$/.test(b.name) ? 'U' : /^(mixamorig:?)?Left(Foot|Toe\w*)$/.test(b.name) ? 'Left' : /^(mixamorig:?)?Right(Foot|Toe\w*)$/.test(b.name) ? 'Right' : '');
        const SM = FASTSKIN ? skinMats(q) : null;
        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let wU = 0, wL = 0, wR = 0; for (let c = 0; c < 4; c++) { const r = role[skI(K9, i, c)]; if (r) { const w = skW(K9, i, c); if (r === 'U') wU += w; else if (r === 'Left') wL += w; else wR += w; } }
          if (wU >= 0.5 || wL < 0.5 && wR < 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);      // (his feet alone are asked for below; what hangs under his hips was read and used by nobody)
          feet[wL >= 0.5 ? 'Left' : 'Right'].push([v.x, v.y, v.z]); } }
      const H = loc(P.hips), K = SE.down, legs = { R: {}, wrote: false, keepKnee: K.knees === 'keep', tuck: K.tuck !== false };
      /* (his bottom: `hipOver` under his hip joints. Read from his skin it cannot be: his scan is his robe, and what
         hangs lowest under his hips in a seated take is the robe's skirt, 24 to 31 cm down (measured twice, and lifted
         off the chair both times: photographed). A seated man's hip joints stand some 12 to 15 cm over the seat
         (measured on the two new monks in the library's chair-sit: 15, in thick robes) */
      const bottom = H.y - (K.hipOver != null ? K.hipOver : 0.13), drop = bottom - (SE.y - (K.sink != null ? K.sink : 0.01));
      for (const S0 of ['Left', 'Right']) { const up = bone(S0 + 'UpLeg'), fore = bone(S0 + 'Leg'), foot = bone(S0 + 'Foot'); if (!up || !fore || !foot || !feet[S0].length) { console.warn(P.key + ': no ' + S0 + ' leg to seat'); return null; }
        const A0 = loc(foot), K0 = loc(fore);
        let sole = Infinity; for (const q of feet[S0]) if (q[1] < sole) sole = q[1];
        let footQ = P.group.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(foot.getWorldQuaternion(new THREE.Quaternion()));
        /* A FOOT LAID FLAT (K.flat: v26.2 debug, the masters' feet on the ground). A chair-sit made for a higher seat
           holds the foot toe down; set on the ground as the take has it, the foot stood on its toes. So the foot is turned
           about its own breadth until the lowest of its heel and the lowest of its toes are level (the sole flat on the
           ground), the turn taken at the ankle, and the ankle set by the sole so turned */
        if (K.flat) { const toe = bone(S0 + 'ToeBase'), T0 = toe ? loc(toe) : null;
          if (T0) { const fd = new THREE.Vector3(T0.x - A0.x, 0, T0.z - A0.z); if (fd.lengthSq() > 1e-6) { fd.normalize();
            let s0 = Infinity, s1 = -Infinity; for (const q of feet[S0]) { const u = (q[0] - A0.x) * fd.x + (q[2] - A0.z) * fd.z; if (u < s0) s0 = u; if (u > s1) s1 = u; }
            const span = s1 - s0, heel = [0, Infinity], toes = [0, Infinity];
            for (const q of feet[S0]) { const u = (q[0] - A0.x) * fd.x + (q[2] - A0.z) * fd.z;
              if (u < s0 + 0.3 * span && q[1] < heel[1]) { heel[0] = u; heel[1] = q[1]; } if (u > s1 - 0.3 * span && q[1] < toes[1]) { toes[0] = u; toes[1] = q[1]; } }
            if (span > 0.08 && heel[1] < Infinity && toes[1] < Infinity && toes[0] - heel[0] > 0.05) {
              const d3 = new THREE.Vector3().copy(fd).multiplyScalar(toes[0] - heel[0]); d3.y = toes[1] - heel[1]; d3.normalize();
              const qF = new THREE.Quaternion().setFromUnitVectors(d3, fd); footQ = qF.clone().multiply(footQ);
              sole = Infinity; const pv = new THREE.Vector3();
              for (const q of feet[S0]) { pv.set(q[0] - A0.x, q[1] - A0.y, q[2] - A0.z).applyQuaternion(qF); if (pv.y + A0.y < sole) sole = pv.y + A0.y; }
              (legs.flat = legs.flat || {})[S0] = +(Math.atan2(d3.y, Math.hypot(d3.x, d3.z)) * 180 / Math.PI).toFixed(1); } } } }
        /* (the ankle where the take has it across the ground, its sole on it; the knee's pole well ahead of the take's knee) */
        legs.R[S0] = { up, fore, foot, ank: new THREE.Vector3(A0.x, A0.y - sole + (K.sole != null ? K.sole : -0.005), A0.z), pole: new THREE.Vector3(K0.x * 1.15, K0.y + 0.1, K0.z + 0.6),
          footQ, qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qFoot: new THREE.Quaternion(),
          /* (a body whose legs are a graft on bones of their own beside its own legs: Grandmaster Pho's, leggraft.mjs,
             thigh and shin hung from his hips. They are turned as his own legs are turned, or his shins would stay
             where the take has them while his feet went where the seat lays them) */
          gUp: bone(S0 + 'LegGraftUp'), gLow: bone(S0 + 'LegGraftLow'), qGUp: new THREE.Quaternion(), qGLow: new THREE.Quaternion() }; }
      /* lowered by `drop`: the targets in the group's frame are where the ground is, so they do not move with him */
      P.restLegs = legs; P.model.position.set(0, -drop, 0); P.group.updateMatrixWorld(true); seatLegsLay(P);
      /* forward until the shins clear the seat's front face */
      let back = Infinity; const apron = K.apron != null ? K.apron : 0.14;
      for (const S0 in legs.R) { const r = legs.R[S0], Kn = loc(r.fore), An = loc(r.foot);
        for (const h of [SE.y, SE.y - apron]) { const t = Kn.y > An.y ? Math.max(0, Math.min(1, (Kn.y - h) / (Kn.y - An.y))) : 0; back = Math.min(back, Kn.z + t * (An.z - Kn.z) - H.z); } }
      const fwd = Math.max(0, K.edge + (K.r != null ? K.r : 0.055) - back);
      /* (measured with his model at the group's origin; played, it stands where `centre` puts his hips, `off`, and
         `fwd` further forward: the feet go with him) */
      const off = P.off[name] || [0, 0];
      for (const S0 in legs.R) { const r = legs.R[S0]; r.ank.x -= off[0]; r.ank.z += fwd - off[1]; r.pole.x -= off[0]; r.pole.z += fwd - off[1]; }
      armsBack(P); P.model.position.set(0, 0, 0); P.group.updateMatrixWorld(true);
      return { legs, lift: -drop, fwd, rep: { bottom: +bottom.toFixed(3), drop: +drop.toFixed(3), fwd: +fwd.toFixed(3), shins: +back.toFixed(3), flat: legs.flat || null } };
    }
    /* A KNEEL LAID ON THE FLOOR (v26.18). The kneel the woman who serves him and Ton wear in the hall was made on
       another body, and on theirs it knelt with the shins in the air: measured in the lab, her knees 13 and 16 cm over
       the tile, her ankles 15 and 17, the whole body held up on the tips of her toes behind her (the lowest of her skin),
       and the same on Ton. A real kneel sits back on the heels: the knees on the floor in front, the shins flat along it,
       the tops of the feet flat behind, the hips a little over the heels. So the body is let down (`drop`), the take's
       thigh kept to its own heading in plan and brought down until the knee is on the floor, the shin laid flat back
       along its own heading, and the foot turned to point back along the floor: the legs laid by the seated legs' own
       layer (seatLegsLay, armTo), only while the kneel is worn (P.kneelTakes, seatShare). Measured at the window's middle
       of the take; its own legs barely move across the window (the knees 2 cm) */
    function kneelLegs(P, name = 'seiza', K = {}) {
      if (!P || !P.ready || !P.acts[name] || !P.hips || P.kneelTakes) return null;
      const drop = K.drop != null ? K.drop : 0.09, kneeY = K.knee != null ? K.knee : 0.065, ankY = K.ankle != null ? K.ankle : 0.065, toeY = K.toe != null ? K.toe : 0.055;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      armsBack(P);
      const W = P.win && P.win[name], A = P.acts[name], d = A.getClip().duration, w0 = {};
      for (const k in P.acts) { w0[k] = P.acts[k].getEffectiveWeight(); P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      const t0 = A.time; A.time = W ? (((W[0] + W[1] / 2) % d) + d) % d : d / 2; P.mixer.update(0);
      const m0 = P.model.position.clone(); P.model.position.set(0, 0, 0); P.group.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(P.group.matrixWorld).invert(), gq = P.group.getWorldQuaternion(new THREE.Quaternion()).invert();
      const loc = (b) => b.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv);
      const legs = { R: {}, kneel: true }, rep = {};
      for (const S0 of ['Left', 'Right']) {
        const up = bone(S0 + 'UpLeg'), fore = bone(S0 + 'Leg'), foot = bone(S0 + 'Foot'), toe = bone(S0 + 'ToeBase');
        if (!up || !fore || !foot || !toe) { console.warn(P.key + ': no ' + S0 + ' leg to kneel'); legs.R = null; break; }
        const H = loc(up), Kn = loc(fore), An = loc(foot), Tn = loc(toe);
        const L1 = H.distanceTo(Kn), L2 = Kn.distanceTo(An), L3 = An.distanceTo(Tn);
        H.y -= drop;
        const th = new THREE.Vector2(Kn.x - H.x, Kn.z - H.z).normalize(), dy1 = H.y - kneeY, r1 = Math.sqrt(Math.max(0, L1 * L1 - dy1 * dy1));
        const knee = new THREE.Vector3(H.x + th.x * r1, kneeY, H.z + th.y * r1);
        const sh = new THREE.Vector2(An.x - Kn.x, An.z - Kn.z).normalize(), dy2 = kneeY - ankY, r2 = Math.sqrt(Math.max(0, L2 * L2 - dy2 * dy2));
        const ank = new THREE.Vector3(knee.x + sh.x * r2, ankY, knee.z + sh.y * r2);
        const ft = new THREE.Vector2(Tn.x - An.x, Tn.z - An.z).normalize(), dy3 = ankY - toeY, r3 = Math.sqrt(Math.max(0, L3 * L3 - dy3 * dy3));
        const vNow = new THREE.Vector3().subVectors(Tn, An).normalize(), vNew = new THREE.Vector3(ft.x * r3, toeY - ankY, ft.y * r3).normalize();
        const footQ = new THREE.Quaternion().setFromUnitVectors(vNow, vNew).multiply(gq.clone().multiply(foot.getWorldQuaternion(new THREE.Quaternion())));
        /* (the pole points out from the hip-to-ankle line through the knee wanted, so the solve puts the knee there and
           nowhere lower: a pole set under and before it drew the knees 2 cm into the tile, measured in the hall) */
        const ax = new THREE.Vector3().subVectors(ank, H).normalize(), foot0 = H.clone().addScaledVector(ax, new THREE.Vector3().subVectors(knee, H).dot(ax));
        const pole = knee.clone().addScaledVector(new THREE.Vector3().subVectors(knee, foot0).normalize(), 0.5);
        legs.R[S0] = { up, fore, foot, ank, pole, footQ,
          qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qFoot: new THREE.Quaternion(), gUp: null, gLow: null, qGUp: new THREE.Quaternion(), qGLow: new THREE.Quaternion() };
        rep[S0] = { kneeWas: +Kn.y.toFixed(3), ankleWas: +An.y.toFixed(3), toeWas: +Tn.y.toFixed(3), knee: [knee.x, knee.z].map(v => +v.toFixed(3)), ankle: [ank.x, ank.z].map(v => +v.toFixed(3)) };
      }
      A.time = t0; for (const k in P.acts) P.acts[k].setEffectiveWeight(w0[k]); P.model.position.copy(m0); P.mixer.update(0); P.group.updateMatrixWorld(true);
      if (!legs.R) return null;
      P.offY[name] = (P.offY[name] || 0) + drop; P.restLegs = legs; P.kneelTakes = new RegExp('^' + name + '$');
      personSettle(P); P.kneelRep = rep; return rep;
    }
    /* THE KNEELERS' HANDS ON THEIR THIGHS (v26.18). Laid on the floor, the kneel's own arms hung straight down past the
       thighs to the tile, photographed from her side and front in the hall: a woman kneeling to serve, and Ton kneeling
       beside the mat, rest their hands on their thighs. The seated people's own layer lays them (restHands, 'lap': the
       hands on what the body offers under them), solved in the kneel at its window's middle and drawn only while the
       kneel is worn (`only`), with the kneeling crowd's own options (c_crowd.js KNEEL_HANDS: the wrist solved against
       its forearm; the monks' options left her wrists 35 degrees toward the thumb, jointscan) */
    function kneelHands(P, name = 'seiza', K = { how: 'lap', out: 0.035, inner: 0, turn: 0.2 }) {
      if (!P || !P.ready || !P.acts[name] || !P.kneelTakes) return null;
      const W = P.win && P.win[name], A = P.acts[name], d = A.getClip().duration, w0 = {}, pw0 = Object.assign({}, P.w);
      for (const k in P.acts) { w0[k] = P.acts[k].getEffectiveWeight(); P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      for (const k in P.w) P.w[k] = 0; P.w[name] = 1;
      const t0 = A.time; A.time = W ? (((W[0] + W[1] / 2) % d) + d) % d : d / 2; P.mixer.update(0); personSettle(P); P.group.updateMatrixWorld(true);
      const r = restHands(P, K);
      if (P.restHands) P.restHands.only = new RegExp('^' + name + '$');
      armsBack(P); A.time = t0; for (const k in P.acts) P.acts[k].setEffectiveWeight(w0[k]);
      for (const k in P.w) delete P.w[k]; Object.assign(P.w, pw0); P.mixer.update(0); personSettle(P); P.group.updateMatrixWorld(true);
      return r;
    }
    const _slA = new THREE.Vector3(), _slB = new THREE.Vector3(), _slQ = new THREE.Quaternion();
    const _slQ1 = new THREE.Quaternion(), _slQ2 = new THREE.Quaternion(), _slQ3 = new THREE.Quaternion(), _slQ4 = new THREE.Quaternion(), _slQd = new THREE.Quaternion(), _slQp = new THREE.Quaternion();
    /* (how far he wears a take that SITS, by the takes' weights: a seated man's legs are laid only while he sits. In the
       late afternoon's photograph the masters stand in Idle_3, and laid there their feet were pinned to where they
       sit: v26.2 debug. A fade between a seat and a stand lays them that share of the way) */
    const _slT = new THREE.Quaternion();
    function seatShare(P) { if (P.kneelTakes) { let k = 0; for (const n in P.w) if (P.kneelTakes.test(n)) k += P.w[n]; return Math.min(1, k); }
      const so = P.o.seat; if (!so || !so.takes) return 1 - (P.riseK || 0); let k = 0; for (const n in P.w) if (so.takes.test(n)) k += P.w[n]; return Math.min(1, k) * (1 - (P.riseK || 0)); }
    /* THE SHIN SWUNG, THE KNEE KEPT (o.seat.down.knees 'keep': Grandmaster Pho). His robe below the waist is cloth baked
       round each take's own thighs (robesim, robeshell: v24.47), so legs laid from the hip (armTo) lifted his knees
       through it: skin through the white, photographed (v26.2 debug). So his thigh stays as the take has it and only the
       shin turns about the knee, the ankle brought to the height the seat lays it at, kept to the take's own reach
       aside, the rest of its reach forward or (`tuck`) back under the seat: a man sitting with his feet drawn in */
    const _skK = new THREE.Vector3(), _skA = new THREE.Vector3(), _skF = new THREE.Vector3(), _skL = new THREE.Vector3(), _skN = new THREE.Vector3(), _skQ = new THREE.Quaternion(), _skP = new THREE.Quaternion();
    function shinTo(r, yT, tuck) {
      r.fore.getWorldPosition(_skK); r.foot.getWorldPosition(_skA);
      const L = _skK.distanceTo(_skA); if (!(L > 1e-4)) return;
      const dy = Math.max(-L + 1e-4, Math.min(L - 1e-4, yT - _skK.y));
      _skF.set(0, 0, 1).applyQuaternion(_slQ); _skF.y = 0; _skF.normalize();            // (the body's front, flat)
      const ax = _skA.x - _skK.x, az = _skA.z - _skK.z, along = ax * _skF.x + az * _skF.z;
      _skL.set(ax - along * _skF.x, 0, az - along * _skF.z);                            // (the take's reach aside, kept)
      const room = L * L - dy * dy - _skL.lengthSq(), c = room > 0 ? Math.sqrt(room) * (tuck ? -1 : Math.sign(along) || 1) : 0;
      _skN.set(_skK.x + _skL.x + _skF.x * c, _skK.y + dy, _skK.z + _skL.z + _skF.z * c);
      _skA.sub(_skK).normalize(); _skN.sub(_skK).normalize();
      _skQ.setFromUnitVectors(_skA, _skN); r.fore.getWorldQuaternion(_skP); _skQ.multiply(_skP);
      r.fore.parent.getWorldQuaternion(_skP); r.fore.quaternion.copy(_skP.invert().multiply(_skQ)); r.fore.updateWorldMatrix(false, true);
    }
    function seatLegsLay(P) {
      const LG = P.restLegs; if (!LG) return;
      const share = seatShare(P); if (!(share > 0.001)) return;
      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_slQ);
      for (const S0 in LG.R) { const r = LG.R[S0];
        if (!LG.wrote) { r.qUp.copy(r.up.quaternion); r.qFore.copy(r.fore.quaternion); r.qFoot.copy(r.foot.quaternion);
          if (r.gUp) r.qGUp.copy(r.gUp.quaternion); if (r.gLow) r.qGLow.copy(r.gLow.quaternion); }
        if (r.gUp) { r.up.getWorldQuaternion(_slQ1); r.fore.getWorldQuaternion(_slQ2); r.gUp.getWorldQuaternion(_slQ3); if (r.gLow) r.gLow.getWorldQuaternion(_slQ4); }
        _slA.copy(r.ank); P.group.localToWorld(_slA); _slB.copy(r.pole); P.group.localToWorld(_slB);
        if (LG.keepKnee) shinTo(r, _slA.y, LG.tuck); else armTo({ up: r.up, fore: r.fore, hand: r.foot }, _slA, _slB);
        r.foot.parent.getWorldQuaternion(_hq2); _hq.copy(_slQ).multiply(r.footQ); r.foot.quaternion.copy(_hq2.invert().multiply(_hq)); r.foot.updateWorldMatrix(false, true);
        /* (a graft's thigh turned in the world as his own thigh was, and its shin as his own shin: D = after x before^-1) */
        if (r.gUp) { r.up.getWorldQuaternion(_slQd).multiply(_slQ1.invert()); _slQ3.premultiply(_slQd);
          r.gUp.parent.getWorldQuaternion(_slQp); r.gUp.quaternion.copy(_slQp.invert().multiply(_slQ3)); r.gUp.updateWorldMatrix(false, true);
          if (r.gLow) { r.fore.getWorldQuaternion(_slQd).multiply(_slQ2.invert()); _slQ4.premultiply(_slQd);
            r.gLow.parent.getWorldQuaternion(_slQp); r.gLow.quaternion.copy(_slQp.invert().multiply(_slQ4)); r.gLow.updateWorldMatrix(false, true); } }
        /* (part of the way, while he goes from sitting to standing or back: each turn eased from the take's own) */
        if (share < 0.999) { for (const [b, q0] of [[r.up, r.qUp], [r.fore, r.qFore], [r.foot, r.qFoot], [r.gUp, r.qGUp], [r.gLow, r.qGLow]]) { if (!b) continue;
            _slT.copy(b.quaternion); b.quaternion.copy(q0).slerp(_slT, share); }
          r.up.updateWorldMatrix(false, true); if (r.gUp) r.gUp.updateWorldMatrix(false, true); } }
      LG.wrote = true;
    }
    /* A HAND OF ONE PIECE, MEASURED (tools/probes/handaxes.mjs reads the same from the file): its skin in the hand bone's
       own bind frame, and its three axes (the longest is the fingers' line, signed toward the tip bone; the shortest, the
       palm's facing, signed toward his middle as his arms hang at his sides in the bind pose); how long the hand is
       along its fingers and how far the palm's skin stands from the bone. Chad's monk's tip bone lies 27 to 31 degrees
       off his fingers' line: laid by it, his two hands met only at the heels, in a V */
    function handAxes(P, A, sd) {
      const a = A[sd], hand = a.hand, tip = hand.children.find(ch => ch.isBone), pts = [], S0 = sd === 'L' ? 'Left' : 'Right', v = new THREE.Vector3(); let ri = null;
      for (const o of P.lv[1] || []) { if (!o.skeleton) continue; const bi = o.skeleton.bones.indexOf(hand), ti = tip ? o.skeleton.bones.indexOf(tip) : -1, sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight; if (bi < 0 || !sI || !sW) continue;
        const bw = new THREE.Matrix4().copy(o.skeleton.boneInverses[bi]).invert(); if (!ri) ri = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(bw)).invert();
        const pos = o.geometry.attributes.position, bwI = o.skeleton.boneInverses[bi];
        for (let i = 0; i < pos.count; i++) { let w = 0; for (let k = 0; k < 4; k++) { const j = sI.getComponent(i, k); if (j === bi || (ti >= 0 && j === ti)) w += sW.getComponent(i, k); } if (w < 0.6) continue;
          v.fromBufferAttribute(pos, i).applyMatrix4(o.bindMatrix).applyMatrix4(bwI); pts.push(v.clone()); } }
      if (pts.length < 30 || !ri) { console.warn(P.key + ': too little skin on his ' + S0 + ' hand to measure'); return null; }
      const mean = new THREE.Vector3(); for (const q of pts) mean.add(q); mean.multiplyScalar(1 / pts.length);
      const Cv = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (const q of pts) { const d = [q.x - mean.x, q.y - mean.y, q.z - mean.z]; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) Cv[r][c] += d[r] * d[c]; }
      const axes = []; for (let e = 0; e < 3; e++) { let x = [0.3 + e, 0.7, 0.2 - e];
        for (let it = 0; it < 300; it++) { x = [0, 1, 2].map(r => Cv[r][0] * x[0] + Cv[r][1] * x[1] + Cv[r][2] * x[2]); const l = Math.hypot(x[0], x[1], x[2]) || 1; x = x.map(u => u / l); }
        const lam = [0, 1, 2].reduce((sm, r) => sm + (Cv[r][0] * x[0] + Cv[r][1] * x[1] + Cv[r][2] * x[2]) * x[r], 0); axes.push(new THREE.Vector3(x[0], x[1], x[2]));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) Cv[r][c] -= lam * x[r] * x[c]; }
      const fL = axes[0].clone(); if (tip ? fL.dot(tip.position) < 0 : fL.dot(a.fL) < 0) fL.negate();
      let len = 0; for (const q of pts) len = Math.max(len, q.dot(fL));
      const nL = axes[2].clone().addScaledVector(fL, -axes[2].dot(fL)).normalize();
      { const bw = nL.clone().applyQuaternion(ri.clone().invert()); if (bw.x * (S0 === 'Left' ? 1 : -1) > 0) nL.negate(); }
      const ds = pts.map(q => q.dot(nL)).sort((x, y) => x - y);
      return { fL, nL, aL: new THREE.Vector3().crossVectors(nL, fL).normalize(), len, depth: ds[Math.floor(ds.length * 0.97)] };
    }
    function restHands(P, K = {}) {
      const A = P && P.ready ? armsOf(P) : null, skins = P.lv[1]; P.restHands = null; P.restRep = null;
      if (!A || !skins || !skins.length) return null;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      armsBack(P); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
      /* (his legs where his seat lays them: the lap the hands lie on is theirs) */
      if (P.restLegs) { seatLegsLay(P); P.group.updateMatrixWorld(true); }
      /* (the take's own turns kept, so that what is solved here is taken off again: armsBack) */
      for (const sd in A) { const a = A[sd]; a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
      const loc = (b, out) => { b.getWorldPosition(out); return P.group.worldToLocal(out); };
      const R = {}, rep = {};
      /* how 'lap': his body without his arms, as heights over the ground on a grid in his own frame */
      const CELL = 0.012, X0 = -0.6, Z0 = -0.6, NX = 100, NZ = 112, H = new Float32Array(NX * NZ).fill(-Infinity), v = new THREE.Vector3();
      /* (and the same points in cells of 3 cm, so an arm can be swept through him at its own thickness: clearSeg) */
      const VC = 0.03, near = [];
      /* (the heights are his LAP's: nothing over his hip joints by more than 30 cm is read into them. Sought nearer his
         hips, a palm's place came under his face, and the highest thing drawn there was his nose) */
      const hipB = bone('Hips'), LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const arm = q.skeleton.bones.map(b => /(Shoulder|Arm|Hand)/.test(b.name));
        const SM = FASTSKIN ? skinMats(q) : null;
        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let a = 0; for (let c = 0; c < 4; c++) if (arm[skI(K9, i, c)]) a += skW(K9, i, c); if (a > 0.3) continue;
          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
          near.push(v.x, v.y, v.z);
          if (v.y > LAPTOP) continue;
          const cx = Math.round((v.x - X0) / CELL), cz = Math.round((v.z - Z0) / CELL); if (cx < 0 || cz < 0 || cx >= NX || cz >= NZ) continue; if (v.y > H[cz * NX + cx]) H[cz * NX + cx] = v.y; } }
      const H2 = new Float32Array(NX * NZ); for (let cz = 0; cz < NZ; cz++) for (let cx = 0; cx < NX; cx++) { let m = -Infinity; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const x = cx + dx, z = cz + dz; if (x >= 0 && z >= 0 && x < NX && z < NZ && H[z * NX + x] > m) m = H[z * NX + x]; } H2[cz * NX + cx] = m; }
      const top = (x, z) => { const cx = Math.round((x - X0) / CELL), cz = Math.round((z - Z0) / CELL); return cx < 0 || cz < 0 || cx >= NX || cz >= NZ ? -Infinity : H2[cz * NX + cx]; };
      const OUT = K.out != null ? K.out : 0.01, TURN = K.turn != null ? K.turn : 0.2, OFF0 = K.off != null ? K.off : 0.022, RATIO = K.ratio != null ? K.ratio : 0.87;
      const CURL = K.curl || [0.22, 0.38, 0.22], SPREAD = [1.0, 1.06, 1.14, 1.24];
      /* (is anything drawn of him within r of p? and is a segment clear of him at that thickness, from `from` of its
         length on, a ball of radius skipR about skipC aside: the cloth a palm lies on) */
      /* (25 Dec 2026: the cells laid out as one block and their points one cell after another, where each cell had been looked up by its number among thousands, at each of a hundred and twenty-five round every place tried; a cell no part of which is within r is not opened. The answer is the same: whether any point is nearer than r) */
      let GR = null; const cells = () => { const n = near.length / 3, C = new Int32Array(near.length), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; for (let i = 0; i < near.length; i++) { const c = C[i] = Math.floor(near[i] / VC), a = i % 3; if (c < lo[a]) lo[a] = c; if (c > hi[a]) hi[a] = c; }
        if (!n) return { n: 0 }; const ny = hi[1] - lo[1] + 1, nz = hi[2] - lo[2] + 1, at = new Int32Array((hi[0] - lo[0] + 1) * ny * nz + 1), k = new Int32Array(n), P = new Float64Array(near.length);
        for (let i = 0; i < n; i++) { k[i] = ((C[i * 3] - lo[0]) * ny + C[i * 3 + 1] - lo[1]) * nz + C[i * 3 + 2] - lo[2]; at[k[i] + 1]++; } for (let i = 1; i < at.length; i++) at[i] += at[i - 1]; const to = at.slice(); for (let i = 0; i < n; i++) { const j = to[k[i]]++ * 3; P[j] = near[i * 3]; P[j + 1] = near[i * 3 + 1]; P[j + 2] = near[i * 3 + 2]; }
        return { n, lo, hi, ny, nz, at, P }; };
      const nearBody = (p, r) => { if (!GR) GR = cells(); if (!GR.n) return false; const { lo, hi, ny, nz, at, P } = GR, n = Math.ceil(r / VC), px = p.x, py = p.y, pz = p.z, cx = Math.floor(px / VC), cy = Math.floor(py / VC), cz = Math.floor(pz / VC), r2 = r * r, far = r2 + 1e-9, x1 = Math.min(hi[0], cx + n), y1 = Math.min(hi[1], cy + n), z1 = Math.min(hi[2], cz + n);
        for (let ix = Math.max(lo[0], cx - n); ix <= x1; ix++) { const gx = ix < cx ? px - (ix + 1) * VC : ix > cx ? ix * VC - px : 0, hx = gx * gx; if (hx > far) continue;
          for (let iy = Math.max(lo[1], cy - n); iy <= y1; iy++) { const gy = iy < cy ? py - (iy + 1) * VC : iy > cy ? iy * VC - py : 0, hy = hx + gy * gy; if (hy > far) continue;
            for (let iz = Math.max(lo[2], cz - n); iz <= z1; iz++) { const gz = iz < cz ? pz - (iz + 1) * VC : iz > cz ? iz * VC - pz : 0; if (hy + gz * gz > far) continue; const k = ((ix - lo[0]) * ny + iy - lo[1]) * nz + iz - lo[2];
              for (let i = at[k] * 3, e = at[k + 1] * 3; i < e; i += 3) { const x = P[i] - px, y = P[i + 1] - py, z = P[i + 2] - pz; if (x * x + y * y + z * z < r2) return true; } } } }
        return false; };
      const clearSeg = (A0, B0, r, from, skipC, skipR) => { const p = new THREE.Vector3();
        for (let s = 0; s <= 12; s++) { const u = from + (1 - from) * s / 12; p.lerpVectors(A0, B0, u); if (skipC && p.distanceTo(skipC) < skipR) continue; if (nearBody(p, r)) return false; }
        return true; };
      for (const [sd, S0, sg] of [['L', 'Left', 1], ['R', 'Right', -1]]) {
        const a = A[sd], bu = bone(S0 + 'UpLeg'), bk = bone(S0 + 'Leg'); if (!bu || !bk) continue;
        const U = loc(bu, new THREE.Vector3()), Kn = loc(bk, new THREE.Vector3()), Sh = loc(a.up, new THREE.Vector3()), E0 = loc(a.fore, new THREE.Vector3()), W0 = loc(a.hand, new THREE.Vector3());
        const la = Sh.distanceTo(E0), lb = E0.distanceTo(W0), th = new THREE.Vector3(Kn.x - U.x, 0, Kn.z - U.z).normalize(), across = new THREE.Vector3(th.z, 0, -th.x); if (across.x * sg < 0) across.negate();
        const HM = a.fingers ? null : handAxes(P, A, sd), PALM = HM ? HM.len * 0.45 : a.palm, OFF = HM ? Math.max(0.015, HM.depth) : OFF0;
        const phi = -sg * TURN, fh = new THREE.Vector3(th.x * Math.cos(phi) + th.z * Math.sin(phi), 0, -th.x * Math.sin(phi) + th.z * Math.cos(phi));
        let best = null;
        /* (WHERE ON THE THIGH. With `at`, the palm there or as near it as his arm reaches. Without, wherever along the
           thigh leaves his elbow bent as a resting arm is bent: the reach from his shoulder to his wrist `ratio` of the
           arm's whole length (0.87: about 120 degrees inside the elbow). At a fixed share of the thigh, the long arms of
           the two monks made here reached their knees all but straight: photographed full size, 12 Nov) */
        /* (the hand's frame with its palm's middle at Cp and its fingers toward d seen from above: the fingers following
           the cloth's slope along d, the palm facing the cloth. A hand at rest lies within twenty degrees of level along
           its fingers, and its palm within twenty-five of facing straight down: the cloth's slope is followed only that far) */
        const frameAt = (Cp, d) => { const e = 0.03, cx = Cp.x, cz = Cp.z, sl = (top(cx + d.x * e, cz + d.z * e) - top(cx - d.x * e, cz - d.z * e)) / (2 * e), gx = (top(cx + 0.025, cz) - top(cx - 0.025, cz)) / 0.05, gz = (top(cx, cz + 0.025) - top(cx, cz - 0.025)) / 0.05;
          if (!isFinite(sl) || !isFinite(gx) || !isFinite(gz)) return null;
          const f = new THREE.Vector3(d.x, Math.max(-0.36, Math.min(0.15, sl)), d.z).normalize(), nS = new THREE.Vector3(-gx, 1, -gz).normalize();
          if (nS.y < Math.cos(0.44)) { const hz = Math.hypot(nS.x, nS.z) || 1; nS.set(nS.x / hz * Math.sin(0.44), Math.cos(0.44), nS.z / hz * Math.sin(0.44)); }
          /* (K.palmUp, v26.6: THE PALM TURNED UP, the hand's back on the cloth, for a body whose take holds its forearms
             rolled palm up: the hermit in the pale yellow shawl's wrists stood wrung 56 to 77 degrees at every setting of
             a palm laid down. A seated sage's hands rest so on his knees as often as palm down. Absent, all as it was) */
          const n = K.palmUp ? nS.clone() : nS.clone().negate(); n.addScaledVector(f, -n.dot(f)).normalize();
          /* (K.palmTilt, v26.6: { L, R } radians, the palm turned about the fingers' line toward his middle, the hand on its
             little finger's edge that much: a resting hand lies so as often as flat, and the forearm turns that much less.
             Absent, flat as before) */
          const tilt = K.palmTilt && K.palmTilt[sd]; if (tilt) n.applyAxisAngle(f, sg * (K.palmUp ? -tilt : tilt)).normalize();
          return { f, n, W: Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, K.palmUp ? OFF : -OFF) }; };
        const ts = K.at != null ? Array.from({ length: 13 }, (_, k) => K.at - 0.04 * k) : Array.from({ length: 15 }, (_, k) => 0.28 + 0.04 * k);
        for (const t of ts) {
          /* (on the CREST of what is drawn over the thigh: the highest point across its line within six centimetres of
             `out`, the inner one where two are within 4 mm. Laid where the robe falls away down the thigh's outer side,
             a hand followed that slope and hung down it, fingers to the floor: photographed on monk B's left, 12 Nov) */
          /* (`inner`: how far toward his middle the crest may be sought. On a robe that drapes one lap over both knees the
             crest is between them, and both hands went to it, one on the other: photographed on Chad's monk) */
          let cx = 0, cz = 0, cy = -Infinity;
          for (let o = -(K.inner != null ? K.inner : 0.06); o <= 0.0601; o += 0.01) { const x = U.x + (Kn.x - U.x) * t + across.x * (OUT + o), z = U.z + (Kn.z - U.z) * t + across.z * (OUT + o), y = top(x, z); if (y > cy + 0.004) { cx = x; cz = z; cy = y; } }
          if (!(cy > 0.05)) continue;
          const Cp = new THREE.Vector3(cx, cy, cz), fr = frameAt(Cp, fh); if (!fr) continue;
          const { f, n, W } = fr, dS = W.distanceTo(Sh);
          if (dS > la + lb - 0.012 || dS < Math.abs(la - lb) + 0.03) continue;
          /* (and nearer the thigh's middle where the reach cannot be had: where every place on it left his arm straighter
             than that, the nearest to his shoulder was his hip crease, and his elbow went out to his side as a hand on a
             hip does: Chad's monk's right, photographed full size, 12 Nov) */
          const score = K.at != null ? 0 : Math.abs(dS / (la + lb) - RATIO) + 0.25 * Math.abs(t - 0.55);
          if (!best || score < best.score) best = { t, Cp, W, f, n, score, ratio: dS / (la + lb) };
          if (K.at != null) break; }
        if (!best) { console.warn(P.key + ': his ' + S0 + ' hand cannot reach his thigh: left as the take has it'); continue; }
        /* (his elbow's HINGE, read off the take he rests in. The takes on these rigs keep the forearm in one plane of the
           upper arm's frame, 0.0 degrees out of it at every key (masters/v25.3/measure/hinge.cjs, run on each monk's
           file: the tracker's §15.3), so one flexed moment names it; and the forearm's turn about its own line is kept as
           the take has it, as theirs never roll it) */
        if (!a.hinge) { const uL = a.fore.position.clone().normalize(), dL = a.hand.position.clone().normalize().applyQuaternion(a.fore.quaternion);
          const h = new THREE.Vector3().crossVectors(uL, dL); if (h.length() < 0.08) h.set(0.8, 0, sg > 0 ? -0.6 : 0.6); h.normalize();
          const flex = Math.atan2(new THREE.Vector3().crossVectors(uL, dL).dot(h), uL.dot(dL));
          a.hinge = { uL, h, rest: new THREE.Quaternion().setFromAxisAngle(h, -flex).multiply(a.fore.quaternion) }; }
        /* THE ELBOW (12 Nov, the first pictures of it seen full size: both elbows had gone back and IN, inside his flank,
           and each forearm came out through the roll of his robe at his waist). An arm at rest has its elbow behind the
           line from the shoulder to the wrist and below it, turned out from the side only as far as it must be: so it is
           turned out from straight behind a step at a time until the upper arm and the forearm, each swept at its own
           thickness, pass clear of what is drawn of him without his arms (the cloth under the palm aside). The arm is
           then solved as an arm, about its own elbow's hinge (armHinge) */
        const back = th.clone().negate();
        const findElbow = (Wt, Cpt) => { const T = Wt.clone().sub(Sh).normalize(), dW = Math.min(Sh.distanceTo(Wt), la + lb - 1e-3), ca = (la * la + dW * dW - lb * lb) / (2 * la * dW), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
          let B = across.clone();
          for (let psi = 0.35; psi <= 1.56; psi += 0.087) {
            const Bp = back.clone().multiplyScalar(Math.cos(psi)).addScaledVector(across, Math.sin(psi)); Bp.y -= 0.4;
            Bp.addScaledVector(T, -Bp.dot(T)); if (Bp.lengthSq() < 1e-8) continue; B = Bp.normalize();
            const E = Sh.clone().addScaledVector(T, la * ca).addScaledVector(B, la * sa);
            if (clearSeg(Sh, E, 0.045, 0.3) && clearSeg(E, Wt, 0.035, 0, Cpt, 0.12)) return { pdir: B, psi, E, clear: true }; }
          return { pdir: B, psi: 1.56, E: Sh.clone().addScaledVector(T, la * ca).addScaledVector(B, la * sa), clear: false }; };
        let el = findElbow(best.W, best.Cp);
        /* (THE HAND ALONG ITS FOREARM: its fingers carried on along the forearm's own line seen from above, a quarter of
           the way toward the thigh's, and the elbow found again for that wrist. Laid along the thigh while the forearm came
           in from his side, each wrist was bent sideways, by up to fifty degrees: photographed full size, 12 Nov) */
        /* (K.along, v26.7: the forearm's share of that line; K.alongIt, how many times the step is taken, the elbow
           found again for each new wrist; K.handYaw { L, R }, radians the line is then turned about the upright before
           the hand is laid along it. At a quarter toward the thigh, the hermit in the pale yellow shawl's left hand,
           palm up, stood bent 35 degrees toward its little finger, the end of a real wrist's range (jointscan, v26.7's
           build); the whole way along the forearm four times over, the elbow moved each time and left the wrist bent 38
           to 47 degrees toward the thumb and the forearm wrung 115 to 122. Absent, a share of 0.75 and one step, as before) */
        { const SH = K.along != null ? K.along : 0.75, IT = K.alongIt || 1, YW = K.handYaw && K.handYaw[sd];
          for (let it = 0; it < IT; it++) { const fa = best.W.clone().sub(el.E); fa.y = 0;
            if (!(fa.lengthSq() > 1e-6)) break; const d2 = fa.normalize().multiplyScalar(SH).addScaledVector(th, 1 - SH); d2.y = 0; d2.normalize();
            if (YW) d2.applyAxisAngle(new THREE.Vector3(0, 1, 0), YW); const fr = frameAt(best.Cp, d2);
            if (!(fr && fr.W.distanceTo(Sh) < la + lb - 0.012)) break; best.f = fr.f; best.n = fr.n; best.W = fr.W; el = findElbow(best.W, best.Cp); } }
        /* (K.flexMax, v26.3: THE WRIST KEPT NEAR STRAIGHT. The brown hermit's body is short from hip to shoulder, so his
           elbow hangs at the height of his knees and his forearm climbs to them; his hand, laid along the cloth where it
           falls away over the knee, was bent down at the wrist 40 degrees (measured, tools/probes/jointscan.mjs; a real
           man's palm rests on top of the knee with the wrist near straight and only the fingers curving down over it:
           masters/v26.3/make.sh). So the hand is turned up about its own across-axis, its palm's middle where it was,
           until it bends toward the palm no more than flexMax from the forearm's line, the elbow found again each time) */
        const flexHold = () => { for (let it = 0; it < 4; it++) {
          const e = best.W.clone().sub(el.E).normalize(), f = best.f, n = best.n, ne = n.clone().addScaledVector(e, -n.dot(e)); if (ne.lengthSq() < 1e-8) break; ne.normalize();
          const flex = Math.atan2(f.dot(ne), f.dot(e)); if (flex <= K.flexMax + 0.005) break;
          const ax = new THREE.Vector3().crossVectors(n, f).normalize(), q = new THREE.Quaternion().setFromAxisAngle(ax, flex - K.flexMax);
          best.f = f.clone().applyQuaternion(q).normalize(); best.n = n.clone().applyQuaternion(q).normalize();
          best.W = best.Cp.clone().addScaledVector(best.f, -PALM).addScaledVector(best.n, K.palmUp ? OFF : -OFF);
          el = findElbow(best.W, best.Cp); } };
        if (K.flexMax != null) flexHold();
        /* (K.wristSolve, v26.7: THE HAND'S LINE SOLVED AGAINST ITS FOREARM. Laid along a line of fixed shares (above),
           the hermit in the pale yellow shawl's left wrist, palm up, stood 35 degrees toward its little finger; a whole
           share, 40 the same way; turned 26 degrees by hand either way, 35 toward the thumb or 50 toward the little
           finger, the forearm wrung past its range (jointscan, v26.7): each new wrist moves the elbow found for it. So
           the hand's line over the cloth is tried every four degrees within sixty either side of where it stands, the
           elbow found for each, and the one kept whose wrist is nearest straight with its forearm turned within a
           forearm's range and its elbow clear of him, each measured as tools/probes/jointscan.mjs measures it) */
        /* (K.flexAfter, v26.8: THE WRIST KEPT NEAR STRAIGHT WHILE ITS LINE IS SOLVED. wristSolve lays the hand again along the
           cloth's slope for each line it tries and lets the wrist bend toward the palm up to 25 degrees; on a body whose rest
           holds it to flexMax (the brown hermit's, v26.3) each line tried is held to flexMax first, its elbow found again,
           and only then measured. Held after the pick instead, the hold moved his elbow and undid the pick: his left wrist
           stood 25 to 34 degrees toward its little finger, worse than the 20 to 27 it was mended for (jointscan, v26.9's
           first build). holdOf is flexHold's own turn, on a line being tried. Absent, all as it was) */
        const holdOf = (fr, e0) => { let f = fr.f, n = fr.n, W = fr.W, e1 = e0;
          for (let it = 0; it < 4; it++) { const e = W.clone().sub(e1.E).normalize(), ne = n.clone().addScaledVector(e, -n.dot(e)); if (ne.lengthSq() < 1e-8) break; ne.normalize();
            const flex = Math.atan2(f.dot(ne), f.dot(e)); if (flex <= K.flexMax + 0.005) break;
            const ax = new THREE.Vector3().crossVectors(n, f).normalize(), q = new THREE.Quaternion().setFromAxisAngle(ax, flex - K.flexMax);
            f = f.clone().applyQuaternion(q).normalize(); n = n.clone().applyQuaternion(q).normalize();
            W = best.Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, K.palmUp ? OFF : -OFF); e1 = findElbow(W, best.Cp); }
          return { fr: { f, n, W }, el: e1 }; };
        if (K.wristSolve) { const wsUp = new THREE.Vector3(0, 1, 0), wsD0 = new THREE.Vector3(best.f.x, 0, best.f.z), DG = 180 / Math.PI;
          if (wsD0.lengthSq() > 1e-8) { wsD0.normalize(); let wsPick = null;
            for (let wsK = -15; wsK <= 15; wsK++) { let wsFr = frameAt(best.Cp, wsD0.clone().applyAxisAngle(wsUp, wsK * 4 / DG)); if (!wsFr || wsFr.W.distanceTo(Sh) >= la + lb - 0.012) continue;
              let wsEl = findElbow(wsFr.W, best.Cp); if (!wsEl.clear) continue;
              if (K.flexAfter && K.flexMax != null) { const wsH = holdOf(wsFr, wsEl); wsFr = wsH.fr; wsEl = wsH.el; if (!wsEl.clear) continue; }
              const wsE = wsFr.W.clone().sub(wsEl.E).normalize(), wsU = wsEl.E.clone().sub(Sh).normalize(), wsRad = new THREE.Vector3().crossVectors(wsFr.n, wsFr.f).multiplyScalar(sg);
              const wsRe = wsRad.clone().addScaledVector(wsE, -wsRad.dot(wsE)).normalize(), wsNe = wsFr.n.clone().addScaledVector(wsE, -wsFr.n.dot(wsE)).normalize();
              const wsDev = Math.atan2(wsFr.f.dot(wsRe), wsFr.f.dot(wsE)) * DG, wsFlex = Math.atan2(wsFr.f.dot(wsNe), wsFr.f.dot(wsE)) * DG;
              const wsMed = new THREE.Vector3().crossVectors(wsU, wsE).normalize().multiplyScalar(sg), wsDn = wsU.clone().addScaledVector(wsE, -wsU.dot(wsE)).normalize();
              const wsTurn = Math.atan2(wsNe.dot(wsDn), wsNe.dot(wsMed)) * DG;
              const wsC = Math.max(0, Math.abs(wsDev) - 8) ** 2 + 2 * Math.max(0, Math.abs(wsTurn) - 85) ** 2 + Math.max(0, Math.abs(wsFlex) - 25) ** 2 + 0.01 * wsK * wsK;
              if (!wsPick || wsC < wsPick.c) wsPick = { c: wsC, fr: wsFr, el: wsEl, dev: wsDev, turn: wsTurn, flex: wsFlex, yaw: wsK * 4 }; }
            if (wsPick) { best.f = wsPick.fr.f; best.n = wsPick.fr.n; best.W = wsPick.fr.W; el = wsPick.el;
              best.solve = { yaw: wsPick.yaw, dev: +wsPick.dev.toFixed(1), turn: +wsPick.turn.toFixed(1), flex: +wsPick.flex.toFixed(1) }; } } }
        if (!el.clear) console.warn(P.key + ': his ' + S0 + ' arm finds no way clear of his body: laid turned out as far as was tried');
        const pdir = el.pdir, psiAt = el.psi;
        /* the fingers: his file's own at rest, each joint curled toward the palm about the hand's own across-axis,
           worked out once in the hand's own frame */
        /* (K.gather, v26.3: THE FINGERS TOGETHER. A hand at rest on a knee holds its fingers side by side; the brown
           hermit's file rests them apart, and laid from it his fingers stood 12 to 16 degrees apart, gaps a rake's:
           Chad, 13 Nov 2026, "You dont see the problem with the hands and fingers?". Each finger's first joint is turned
           about the palm's facing toward the middle finger's line, by `gather` of what it stands apart at rest) */
        let gat = null;
        if (K.gather) { const mh = bindWorldOf(P, a.hand); if (mh) { const rh = new THREE.Quaternion(); mh.decompose(new THREE.Vector3(), rh, new THREE.Vector3()); rh.invert();
          const dirOf = (fn) => { const b1 = bone(S0 + 'Hand' + fn + '1'), b2 = bone(S0 + 'Hand' + fn + '2'), m1 = b1 && bindWorldOf(P, b1), m2 = b2 && bindWorldOf(P, b2); if (!m1 || !m2) return null;
            const dd = new THREE.Vector3().setFromMatrixPosition(m2).sub(new THREE.Vector3().setFromMatrixPosition(m1)).applyQuaternion(rh); return Math.atan2(dd.dot(a.aL), dd.dot(a.fL)); };
          const tl = FINGERS.map(dirOf), tm = tl[1]; if (tm != null) gat = tl.map(t0 => t0 == null ? 0 : -K.gather * (t0 - tm));
          /* (K.converge: TOUCHING, NOT ONLY PARALLEL. Drawn together to his middle finger's line, his fingers lay side by
             side with a gap between each, being thinner than his knuckles are apart (photographed, v26.3, after the
             scan read them 0 to 2 degrees apart). A resting hand's fingers aim a little in, at a point some way before
             the middle knuckle, and touch: each finger's first joint is turned to aim at that point, K.converge metres
             before the middle knuckle along the middle finger's line) */
          if (K.converge && tm != null) { const kn = (fn) => { const b1 = bone(S0 + 'Hand' + fn + '1'), m1 = b1 && bindWorldOf(P, b1); return m1 ? new THREE.Vector3().setFromMatrixPosition(m1) : null; };
            const pm = kn('Middle'), ph0 = new THREE.Vector3().setFromMatrixPosition(mh); if (pm) {
              const toH = (w) => w.clone().sub(ph0).applyQuaternion(rh), pmH = toH(pm);
              const cH = pmH.clone().addScaledVector(a.fL, Math.cos(tm) * K.converge).addScaledVector(a.aL, Math.sin(tm) * K.converge);
              gat = FINGERS.map((fn, fi) => { const pk = kn(fn); if (!pk || tl[fi] == null) return 0; const dd = cH.clone().sub(toH(pk)); return Math.atan2(dd.dot(a.aL), dd.dot(a.fL)) - tl[fi]; }); } } } }
        /* (a finger's three turns at a curl of k times CURL: kept, so that K.drape can find each finger's own) */
        const fingerQs = (fi, k) => { const out = []; let rel = new THREE.Quaternion(); const ax = a.aL.clone();
          for (let j = 1; j <= 3; j++) { const b = bone(S0 + 'Hand' + FINGERS[fi] + j); if (!b) break; const q0 = bindLocal(P, b); if (!q0) break;
            /* (this joint's parent turned in the hand's frame is `rel`; the across-axis in that parent's frame) */
            /* (toward the palm is a turn the other way about the across-axis: armsOf's aL is the palm's facing crossed
               with the fingers' line, and a finger turned about the fingers' line crossed with the palm's facing goes
               toward the palm) */
            const axP = ax.clone().applyQuaternion(rel.clone().invert()).normalize(), ang = CURL[j - 1] * SPREAD[fi] * k;
            const qj = new THREE.Quaternion().setFromAxisAngle(axP, -ang);
            if (j === 1 && gat) qj.multiply(new THREE.Quaternion().setFromAxisAngle(a.nL, gat[fi]));
            qj.multiply(q0);
            out.push({ b, q: qj, fi }); rel = rel.multiply(qj); }
          return out; };
        const fing = []; for (let fi = 0; fi < FINGERS.length; fi++) fing.push(...fingerQs(fi, 1));
        /* (K.thumb 'bind', v26.7: THE THUMB AS HIS FILE RESTS IT. A take's thumb is posed for the hand it was made with,
           and a palm turned up carries it with the palm: the hermit in the pale yellow shawl's thumbs stood lifted 42
           degrees off his palms and turned across them, toward his little fingers, pointing up (measured; the reference
           picture's lie out beside the palm, barely lifted). His file's own rest has each thumb 26 degrees out from his
           index finger and 11 to 18 off the palm: laid so, joint by joint, while the rest is laid. Absent, the take's) */
        if (K.thumb === 'bind') for (let j = 1; j <= 3; j++) { const b = bone(S0 + 'HandThumb' + j), q0 = b && bindLocal(P, b); if (q0) fing.push({ b, q: q0, fi: -1 }); }
        R[sd] = { W: best.W, pdir, f: best.f, n: best.n, fing, fingerQs };
        /* (a hand of one piece is laid by its own measured axes: armsOf's, for a hand with no finger bones, is the
           forearm's line carried on) */
        if (!a.fingers) { const m = handAxes(P, A, sd); if (m) { R[sd].fL = m.fL; R[sd].nL = m.nL; R[sd].aL = m.aL; } }
        rep[sd] = { at: +best.t.toFixed(2), reach: +best.ratio.toFixed(3), turnedOut: +(psiAt * 180 / Math.PI).toFixed(0), palm: best.Cp.toArray().map(u => +u.toFixed(3)) }; if (best.solve) rep[sd].solve = best.solve; }
      P.restHands = { how: 'lap', R }; P.restRep = rep;
      /* (once laid, the elbow and the wrist's bend are read and reported: what a picture of it must agree with) */
      restHandsLay(P); P.group.updateMatrixWorld(true);
      /* (K.drape, v26.3: EACH FINGER CURLED UNTIL ITS TIP RESTS ON WHAT IS DRAWN OF HIS LAP, r over it: a palm on top of a
         knee has its fingers curving down over the kneecap's front, each as far as it reaches the cloth, no further and no
         less. Found finger by finger by halving, on the curl from 0.3 to `max` times CURL) */
      if (K.drape && !K.palmUp) { for (const sd in R) { const S0 = sd === 'L' ? 'Left' : 'Right', r = R[sd]; if (!r.fingerQs) continue; const kk = [];
          for (let fi = 0; fi < FINGERS.length; fi++) {
            const t4 = bone(S0 + 'Hand' + FINGERS[fi] + '4'), t3 = bone(S0 + 'Hand' + FINGERS[fi] + '3'); if (!t3) { kk.push(null); continue; }
            const tipAt = (out) => { if (t4) t4.getWorldPosition(out); else { t3.getWorldPosition(out); const e3 = t3.matrixWorld.elements; out.add(new THREE.Vector3(e3[4], e3[5], e3[6]).normalize().multiplyScalar(0.02)); } return P.group.worldToLocal(out); };
            const tryK = (kv) => { const qs = r.fingerQs(fi, kv); for (const F of qs) F.b.quaternion.copy(F.q); if (qs[0]) qs[0].b.updateWorldMatrix(false, true); const tp = tipAt(new THREE.Vector3()); return tp.y - top(tp.x, tp.z) - (K.drape.r != null ? K.drape.r : 0.008); };
            if (!isFinite(tryK(1))) { kk.push(null); for (const F of r.fing) if (F.fi === fi) F.b.quaternion.copy(F.q); continue; }
            let lo = K.drape.min != null ? K.drape.min : 0.3, hi = K.drape.max || 2, k = 1;
            for (let it = 0; it < 12; it++) { k = 0.5 * (lo + hi); const gk = tryK(k); if (!isFinite(gk)) break; if (gk > 0) lo = k; else hi = k; }
            kk.push(+k.toFixed(2)); r.fing = r.fing.filter(F => F.fi !== fi).concat(r.fingerQs(fi, k)); }
          rep[sd].drape = kk; }
        restHandsLay(P); P.group.updateMatrixWorld(true); }
      for (const sd in R) { const a = A[sd]; loc(a.up, _rhA); loc(a.fore, _rhB); loc(a.hand, _rhC);
        const fa = _rhC.clone().sub(_rhB).normalize(), bend = Math.acos(Math.max(-1, Math.min(1, fa.dot(R[sd].f)))) * 180 / Math.PI;
        rep[sd].elbow = _rhB.toArray().map(u => +u.toFixed(3)); rep[sd].elbowOut = +((Math.abs(_rhB.x) - Math.abs(_rhA.x))).toFixed(3); rep[sd].wristBend = +bend.toFixed(0); }
      armsBack(P); P.group.updateMatrixWorld(true); return rep;
    }
    /* AN ARM SOLVED AS AN ARM (v25.3's law; episode 4 chapter 2's armSolve, made for any rig whose hinge has been read):
       the elbow on the pole's side of the reach, the upper arm's line run to it with its hinge square to the arm's plane
       (so the shoulder rolls, as a shoulder does), and the forearm flexed about that hinge onto the wrist, its turn about
       its own line kept as the take has it. armTo (chapter 1's) turns each bone by the shortest arc, which bends an
       elbow sideways, out of its hinge: the monks' first rest */
    const _ahS = new THREE.Vector3(), _ahE = new THREE.Vector3(), _ahW = new THREE.Vector3(), _ahT = new THREE.Vector3(), _ahP = new THREE.Vector3(),
          _ahU = new THREE.Vector3(), _ahH = new THREE.Vector3(), _ahZ = new THREE.Vector3(), _ahV = new THREE.Vector3(), _ahZl = new THREE.Vector3(),
          _ahM = new THREE.Matrix4(), _ahM2 = new THREE.Matrix4(), _ahQ = new THREE.Quaternion(), _ahQp = new THREE.Quaternion();
    /* AN ELBOW'S HINGE read off the pose its arm stands in now (the takes on these rigs keep the forearm in one plane of the
       upper arm's frame: masters/v25.3/measure/hinge.cjs), as restHands reads it for the monks; kept on the arm. Read
       before anything is laid on the arm (v26.1, for the woman with the taper) */
    /* (v26.1: `hm`, a hinge MEASURED off another of the body's takes, in the upper arm's own frame. One who stands with her
       arms straight gives no hinge from her rest, and the guess put her elbow's crease 16 degrees off the one her own
       takes bend it about) */
    function hingeOf(a, sg, hm) {
      if (a.hinge) return a.hinge;
      const uL = a.fore.position.clone().normalize(), dL = a.hand.position.clone().normalize().applyQuaternion(a.fore.quaternion);
      const h = hm ? new THREE.Vector3().fromArray(hm) : new THREE.Vector3().crossVectors(uL, dL);
      if (hm) h.addScaledVector(uL, -h.dot(uL)); else if (h.length() < 0.08) h.set(0.8, 0, sg > 0 ? -0.6 : 0.6);
      h.normalize();
      const flex = Math.atan2(new THREE.Vector3().crossVectors(uL, dL).dot(h), uL.dot(dL));
      a.hinge = { uL, h, rest: new THREE.Quaternion().setFromAxisAngle(h, -flex).multiply(a.fore.quaternion) };
      return a.hinge;
    }
    /* (the class of v26.1's first taper: a point that is not a number never reaches a bone. Once NaN is written into an
       arm it stays there, for the take does not write it back, and the arm is not drawn; so it is refused, and said) */
    const armBad = new Set();
    /* (v34.0, H-SPEED: NOBODY READS A BONE OF A CROWD'S DRIVER BEFORE IT IS DRAWN. So while its arms are laid (`lean`) only the bones from its body to the hand are worked out, once each: 25 places an arm where the whole body, the arm and its fifteen finger bones were gone through ten times over, 250. The numbers are the same to the last bit) */
    let lean = false; const _wqV = new THREE.Vector3(), _wqS = new THREE.Vector3(), worldQuat = (b, q) => { if (lean) { b.matrixWorld.decompose(_wqV, q, _wqS); return q; } return b.getWorldQuaternion(q); };
    function armDown(a, from) { if (!a.path) { a.path = []; for (let b = a.hand; b; b = b.parent) { a.path.unshift(b); if (b === a.up) break; } } let on = false; for (const b of a.path) { on = on || b === from; if (on) b.updateWorldMatrix(b === a.up && from === a.up && !a.upSet, false); } }
    function armHinge(a, target, pdir) {
      if (!(Number.isFinite(target.x + target.y + target.z) && Number.isFinite(pdir.x + pdir.y + pdir.z))) {
        if (!armBad.has(a)) { armBad.add(a); console.warn('armHinge: a target that is not a number, refused'); } return; }
      const G = a.hinge; if (!G) { armTo(a, target, _ahP.copy(target).add(pdir)); return; }
      if (lean) { a.upSet = false; armDown(a, a.up); _ahS.setFromMatrixPosition(a.up.matrixWorld); _ahE.setFromMatrixPosition(a.fore.matrixWorld); _ahW.setFromMatrixPosition(a.hand.matrixWorld); }
      else { a.up.updateWorldMatrix(true, true); a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW); }
      const la = _ahS.distanceTo(_ahE), lb = _ahE.distanceTo(_ahW);
      _ahT.copy(target).sub(_ahS); const d0 = _ahT.length(); if (d0 < 1e-5 || la < 1e-5 || lb < 1e-5) return;
      _ahT.divideScalar(d0); const d = THREE.MathUtils.clamp(d0, Math.abs(la - lb) + 1e-3, la + lb - 1e-3);
      _ahP.copy(pdir).addScaledVector(_ahT, -pdir.dot(_ahT)); if (_ahP.lengthSq() < 1e-10) return; _ahP.normalize();
      const ca = THREE.MathUtils.clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
      _ahU.copy(_ahT).multiplyScalar(ca).addScaledVector(_ahP, sa);                       // the upper arm's line
      _ahH.crossVectors(_ahP, _ahT).normalize(); _ahZ.crossVectors(_ahU, _ahH);           // its hinge, flexion positive
      _ahV.copy(_ahT).multiplyScalar(d).addScaledVector(_ahU, -la).normalize();          // the forearm's line
      _ahZl.crossVectors(G.uL, G.h);
      _ahM.makeBasis(_ahU, _ahH, _ahZ); _ahM2.makeBasis(G.uL, G.h, _ahZl).transpose(); _ahM.multiply(_ahM2);
      _ahQ.setFromRotationMatrix(_ahM); worldQuat(a.up.parent, _ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));
      if (!lean) a.up.updateWorldMatrix(false, true);
      a.fore.quaternion.setFromAxisAngle(G.h, Math.acos(THREE.MathUtils.clamp(_ahU.dot(_ahV), -1, 1))).multiply(G.rest);
      if (lean) { a.upSet = true; armDown(a, a.up); } else a.fore.updateWorldMatrix(false, true);
    }
    /* (every frame, after the take has posed him) */
    /* (laid while he RESTS, by the rest take's weight: v26.3, the brown hermit, whose films bless with his hands (handson,
       petals, palmover) out of the same rest. A body with one take, the monks, rests in it always) */
    const _rhT = new THREE.Quaternion();
    function restHandsLay(P) {
      const RH = P.restHands, A = RH ? armsOf(P) : null; if (!A) return;
      const rt = P.rest && P.rest.take; let share = rt && P.w[rt] != null ? Math.min(1, P.w[rt]) : 1;
      /* (v26.18: the takes a rest's hands stay laid through too. The hall's Grandmaster Pho talks with his hands in his lap:
         his talk is a bench's, and its left hand, which lay on his thigh there, hung in the air over his crossed legs) */
      if (RH.hold) for (const k in P.w) if (k !== rt && RH.hold.test(k)) share = Math.min(1, share + P.w[k]);
      /* (v26.18: hands laid for one take only (a kneel), whatever the person's rest is: kneelHands) */
      if (RH.only) { share = 0; for (const k in P.w) if (RH.only.test(k)) share += P.w[k]; share = Math.min(1, share); }
      if (!(share > 0.001)) return;
      lean = P.driver; if (lean) for (const sd in RH.R) if (!A[sd].hinge) lean = false;
      if (!lean) P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);
      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];
        if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
        _rhA.copy(r.W); P.group.localToWorld(_rhA); _rhB.copy(r.pdir).applyQuaternion(_rhQ);
        armHinge(a, _rhA, _rhB);
        _rhC.copy(r.f).applyQuaternion(_rhQ); _rhD.copy(r.n).applyQuaternion(_rhQ);
        _ha.crossVectors(_rhD, _rhC); _hm.makeBasis(_ha, _rhD, _rhC); _hm2.makeBasis(r.aL || a.aL, r.nL || a.nL, r.fL || a.fL).transpose(); _hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);
        worldQuat(a.hand.parent, _hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); if (!lean) a.hand.updateWorldMatrix(false, true);
        if (r.fing.length) { if (!a.fing) a.fing = []; if (!a.curled) { a.fingRest = NOGARB ? restList(a, 'frR', r.fing, 1) : r.fing.map(F => ({ b: F.b, q: F.b.quaternion.clone(), i: 1 })); a.curled = true; }
          for (const F of r.fing) F.b.quaternion.copy(F.q); }
        /* (part of the way, while a gesture fades in or out: each turn eased from the take's own) */
        if (share < 0.999) { if (NOGARB) { _rhT.copy(a.up.quaternion); a.up.quaternion.copy(a.qUp).slerp(_rhT, share);
            _rhT.copy(a.fore.quaternion); a.fore.quaternion.copy(a.qFore).slerp(_rhT, share);
            _rhT.copy(a.hand.quaternion); a.hand.quaternion.copy(a.qHand).slerp(_rhT, share); }
          else for (const [b, q0] of [[a.up, a.qUp], [a.fore, a.qFore], [a.hand, a.qHand]]) { _rhT.copy(b.quaternion); b.quaternion.copy(q0).slerp(_rhT, share); }
          if (a.fingRest) for (const F of a.fingRest) { _rhT.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_rhT, share); }
          if (!lean) a.up.updateWorldMatrix(false, true); }
        /* (v26.18: bones that carry cloth hanging from this arm, and are its upper arm's brothers (his sleeve's drape), are
           given the turn the laying gave the upper arm: left as the take had them, the sleeve stood where the take's arm
           was and the laid arm came through it) */
        if (r.fol) { _rhT.copy(a.qUp).invert().premultiply(a.up.quaternion);
          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }
      lean = false;
    }
    /* THE HANDS HELD TRUE (v26.3: Chad, 13 Nov 2026, "You dont see the problem with the hands and fingers?", and of my
       answer, "Stop pretending you know what is the problem"). MEASURED on every person (tools/probes/jointscan.mjs),
       two faults that no real hand makes:
       1. FINGERS BENT SIDEWAYS at their middle and end joints, which are hinges (the brown hermit's grip in v26.2: 54 to
          70 degrees; the hermit in white, the master in white and two of the crowd's bodies in their takes, 30 to 50):
          a take made on another body and carried over by turns puts a finger's bend into a joint whose rest stands
          differently. Each such joint keeps only its turn about its own hinge (the knuckles' line as the body stands at
          rest, in the joint's parent's frame), and never bends backward past HT.back.
       2. A HAND WRUNG ROUND ON ITS FOREARM (my lap rest for the brown hermit: 77 and 111 degrees; the seated takes, 50 to
          64): a rig with no twist bones carries the forearm's whole turn at the wrist, and the skin there twists like a
          sweet's wrapper (the taper woman's, v26.3's first fix of her arm). A forearm turns along its length, so HT.roll of
          the hand's turn about the forearm's line beyond HT.free is laid on the forearm, about its own line, and the hand
          turned back by as much: the hand stays exactly where and as it was.
       3. A FINGER ROLLED ON ITS OWN LINE at its knuckle, which no finger does more than a few degrees: what a take
          carried over by turns leaves there turns the whole finger's bend aside. Its knuckle keeps its bend and its
          spread, and loses the roll.
       Laid last of a body's lays, on every body drawn and on a crowd's drivers (whose bones its members wear; a first
       pass laid it on the near skins only, and the joint scan, which reads every body from wherever it stands, read the
       far ones unmended), and taken off before the mixer runs again (armsBack: the v11.5 law). A body whose
       arm is laid after the people's own tick (the taper woman's, taperTick) says so (P.htLate) and is held true there,
       after it: laid under that lay, the wrist's share would be saved as that lay's rest and laid again every frame */
    const HT = { free: 25 * Math.PI / 180, roll: 0.5, back: -5 * Math.PI / 180 };
    const _htQ = new THREE.Quaternion(), _htQ2 = new THREE.Quaternion();
    function bindWorldOf(P, b) { for (const sm of P.lv[1] || []) { const i = sm.skeleton.bones.indexOf(b); if (i >= 0) return new THREE.Matrix4().copy(sm.skeleton.boneInverses[i]).invert(); } return null; }
    function handsTrueInit(P) {
      P.ht = null; const out = { J: [], W: [], K: [], on: false };
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      for (const [S0, side] of [['Left', 1], ['Right', -1]]) {
        const hand = bone(S0 + 'Hand'), fore = bone(S0 + 'ForeArm'); if (!hand || !fore) continue;
        /* (the wrist: the forearm's line in its own frame, and the hand's turn in it at rest) */
        const qh0 = bindLocal(P, hand);
        if (qh0 && hand.parent === fore && hand.position.lengthSq() > 1e-10) out.W.push({ fore, hand, qh0, ax: hand.position.clone().normalize(), sf: new THREE.Quaternion(), sh: new THREE.Quaternion(), on: false });
        /* (the fingers: the knuckles' line and the palm's facing at rest, in the bind's world) */
        const at = (n) => { const b = bone(S0 + 'Hand' + n), m = b ? bindWorldOf(P, b) : null; return m ? new THREE.Vector3().setFromMatrixPosition(m) : null; };
        const pI = at('Index1'), pM = at('Middle1'), pK = at('Pinky1') || at('Ring1'), mh = bindWorldOf(P, hand); if (!pI || !pM || !pK || !mh) continue;
        const ph = new THREE.Vector3().setFromMatrixPosition(mh), f = pM.clone().sub(ph).normalize(), kl = pI.clone().sub(pK); kl.addScaledVector(f, -kl.dot(f)).normalize();
        const nrm = new THREE.Vector3().crossVectors(f, kl).multiplyScalar(side).normalize();
        for (const fn of ['Index', 'Middle', 'Ring', 'Pinky']) {
          const k1 = bone(S0 + 'Hand' + fn + '1'), k2 = bone(S0 + 'Hand' + fn + '2'), q1 = k1 && bindLocal(P, k1);
          if (k1 && k2 && q1 && k2.parent === k1 && k2.position.lengthSq() > 1e-12) out.K.push({ b: k1, q0: q1, ax: k2.position.clone().normalize(), sv: new THREE.Quaternion(), on: false }); }
        for (const fn of ['Index', 'Middle', 'Ring', 'Pinky']) for (let j = 2; j <= 3; j++) {
          const b = bone(S0 + 'Hand' + fn + j); if (!b || !b.parent) continue;
          const q0 = bindLocal(P, b), mp = bindWorldOf(P, b.parent); if (!q0 || !mp) continue;
          const rp = new THREE.Quaternion(); mp.decompose(new THREE.Vector3(), rp, new THREE.Vector3()); rp.invert();
          const u = b.position.clone(); if (u.lengthSq() < 1e-12) continue; u.normalize();
          const ax = kl.clone().applyQuaternion(rp); ax.addScaledVector(u, -ax.dot(u)); if (ax.lengthSq() < 1e-8) continue; ax.normalize();
          /* (which way about it closes the finger: its next bone turned a little about it, against the palm's facing) */
          const ch = b.children.find(x => x.isBone), c = (ch && ch.position.lengthSq() > 1e-12 ? ch.position.clone() : new THREE.Vector3(0, 1, 0)).normalize().applyQuaternion(q0);
          const np = nrm.clone().applyQuaternion(rp), sg = Math.sign(new THREE.Vector3().crossVectors(ax, c).dot(np)) || 1;
          out.J.push({ b, q0, ax, sg, max: (j === 2 ? 115 : 95) * Math.PI / 180, sv: new THREE.Quaternion(), on: false }); }
      }
      if (out.J.length || out.W.length || out.K.length) P.ht = out;
    }
    function handsTrue(P) {
      if (P.ht === undefined) handsTrueInit(P);
      const H = P.ht; if (!H || H.on) return;
      H.on = true;
      /* 0. each knuckle: its turn from the rest with its roll about the finger's own line taken out (swing kept) */
      for (const R of H.K) { const b = R.b; R.sv.copy(b.quaternion); R.on = true;
        _htQ.copy(R.q0).invert().multiply(b.quaternion);                                         // (its turn from the rest, in its own frame)
        const d = _htQ.x * R.ax.x + _htQ.y * R.ax.y + _htQ.z * R.ax.z, tl = Math.hypot(d, _htQ.w); if (!(tl > 1e-9)) continue;
        _htQ2.set(R.ax.x * d / tl, R.ax.y * d / tl, R.ax.z * d / tl, _htQ.w / tl);                // (the roll)
        b.quaternion.copy(R.q0).multiply(_htQ.multiply(_htQ2.invert())); }
      /* 1. each finger's middle and end joint: only its turn about its own hinge, from the rest */
      for (const R of H.J) { const b = R.b; R.sv.copy(b.quaternion); R.on = true;
        _htQ.copy(R.q0).invert(); _htQ2.copy(b.quaternion).multiply(_htQ);                       // (its turn from the rest, in its parent's frame)
        const d = _htQ2.x * R.ax.x + _htQ2.y * R.ax.y + _htQ2.z * R.ax.z;
        let ang = 2 * Math.atan2(d, _htQ2.w); if (ang > Math.PI) ang -= 2 * Math.PI; if (ang < -Math.PI) ang += 2 * Math.PI;
        const fl = Math.max(HT.back, Math.min(R.max, ang * R.sg));
        b.quaternion.setFromAxisAngle(R.ax, fl * R.sg).multiply(R.q0); }
      /* 2. the hand's turn about the forearm's line, shared with the forearm */
      for (const R of H.W) { R.sf.copy(R.fore.quaternion); R.sh.copy(R.hand.quaternion); R.on = true;
        _htQ.copy(R.qh0).invert(); _htQ2.copy(R.hand.quaternion).multiply(_htQ);                // (the hand's turn from its rest, in the forearm's frame)
        const d = _htQ2.x * R.ax.x + _htQ2.y * R.ax.y + _htQ2.z * R.ax.z;
        let tw = 2 * Math.atan2(d, _htQ2.w); if (tw > Math.PI) tw -= 2 * Math.PI; if (tw < -Math.PI) tw += 2 * Math.PI;
        if (Math.abs(tw) <= HT.free) continue;
        const mv = HT.roll * tw;
        _htQ.setFromAxisAngle(R.ax, mv); R.fore.quaternion.multiply(_htQ);
        _htQ.setFromAxisAngle(R.ax, -mv); R.hand.quaternion.premultiply(_htQ); }
    }
    /* the middle of a person's two hands, in the world (what a raised bowl is stood on) */
    const HANDS = { L: /^(mixamorig:?)?LeftHand$/, R: /^(mixamorig:?)?RightHand$/ };
    function handsMid(P, out) {
      if (!P || !P.ready) return null;
      if (!P.handL) for (const n in P.bone) { if (HANDS.L.test(n)) P.handL = P.bone[n]; if (HANDS.R.test(n)) P.handR = P.bone[n]; }
      if (!P.handL || !P.handR) return null;
      P.group.updateWorldMatrix(true, true);
      P.handL.getWorldPosition(out); P.handR.getWorldPosition(_lkv); return out.add(_lkv).multiplyScalar(0.5);
    }
    /* where a take would hold a person's hands at one of its moments, in the person's own frame (measured, then the
       take the person wears is put back): a body is stood where two pairs of hands can meet on one bowl */
    function handsAt(P, name, t, out, sd) {
      if (!P || !P.ready || !P.acts[name]) return null;
      armsBack(P);
      const keep = {}; for (const k in P.acts) { keep[k] = [P.acts[k].getEffectiveWeight(), P.acts[k].time]; P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      const w0 = Object.assign({}, P.w); for (const k in P.w) P.w[k] = k === name ? 1 : 0;
      P.acts[name].time = t; personSettle(P); P.mixer.update(0);
      const ok = handsMid(P, out); if (ok && sd) (sd === 'L' ? P.handL : P.handR).getWorldPosition(out);      // (sd: that one hand, not the middle of the two)
      if (ok) P.group.worldToLocal(out);
      for (const k in P.acts) { P.acts[k].setEffectiveWeight(keep[k][0]); P.acts[k].time = keep[k][1]; }
      Object.assign(P.w, w0); personSettle(P); P.mixer.update(0);
      return ok ? out : null;
    }

    /* THE CROWD (the tracker's §12). Forty-odd people cannot each have a skeleton on a phone. Each of the eight devotee
       bodies has a few DRIVERS instead: a person nobody sees, with its mixer, wearing one take at one phase. A MEMBER of
       the crowd is that body's skins drawn again from the driver's bones, wherever the member sits (three's detached
       bind mode: the pose comes from the bones, the place from the member's own group; episode 1 chapter 3's crowd,
       v5.21). So the whole crowd breathes, sways and bows on a score of mixers. A driver stands at the world's origin,
       unturned, or every member would be thrown by its place. */
    const crowd = [];
    function mkDriver(key, o = {}) { return mkPerson(key, 0, 0, 0, Object.assign({ driver: true }, o)); }
    function mkMember(D, x, z, ry, o = {}) {
      const s = o.s || 1, M0 = { D, group: new THREE.Group(), lv: [null, null, null, null], lvNow: -1, s, o };
      M0.group.position.set(x, o.y || 0, z); M0.group.rotation.y = ry; M0.group.scale.set(o.mirror ? -s : s, s, s); (o.parent || world).add(M0.group);
      if (!o.noBlob) M0.blob = blob(M0.group, (o.blobW || 0.95) / s, (o.blobD || 0.9) / s);
      crowd.push(M0); D.members.push(M0);
      for (let i = 1; i < 4; i++) if (D.lv[i]) memberSkin(M0, i);
      return M0;
    }
    function memberSkin(M0, i) {
      const src = M0.D.lv[i]; if (!src || M0.lv[i]) return;
      M0.lv[i] = src.map(sm => { const c = sm.clone(); c.bindMode = 'detached'; c.bindMatrix.identity(); c.bindMatrixInverse.identity();
        c.frustumCulled = false; c.visible = false; M0.group.add(c); return c; });
      M0.lvNow = -1;
      if (ctx.cullBySphere) { ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6, () => poseOwed(M0.D)); M0.D.lazy = !!M0.D.o.lazy; M0.D.owed = M0.D.owed || 0; }         // a sitter or a stander, and room for a bow
    }

    /* WHICH SKIN IS DRAWN, every frame, from the lens. b: a boundary is crossed only 7 % past it (no flicker). A missing
       skin is stood in for by the next fuller one that is there. `force` (a film's close shot) names a level outright. */
    function levelFor(now, d, max) {
      let lv = 0;
      for (let i = 0; i < 3; i++) { const b = LEVELS[i][1]; if (now > i ? !(d < b * 0.93) : d > b * 1.07) lv++; }
      return Math.max(lv, max);
    }
    function showLevel(X, want) {
      let k = want; while (k > 1 && !X.lv[k]) k--;                                // the far skins fall back on the near one
      if (!X.lv[k]) k = 1;
      if (!X.lv[k]) return;
      if (k === X.lvShown && X.lvNow === want) return;
      for (let i = 0; i < 4; i++) if (X.lv[i]) for (const m of X.lv[i]) m.visible = i === k;
      X.lvShown = k; X.lvNow = want;
    }
    /* (v26.8: A LEVEL BY THE SIZE ON THE SCREEN. A level was chosen by the distance from the lens alone, so a film's narrow
       lens drew a man far off as big as one beside him and gave him the far man's body: the brown hermit, 2.3 m from the
       lens at the festival's bai sri through a 26 to 45 degree lens, as big on the screen as a man 0.7 to 1.3 m away in
       play's 72, drawn from his 30,000 triangles where his full model is made for that (Chad: "look at how bad and blocky
       the arms look , are these the full res models?"). The distance is now read through the lens: times the lens's
       half-height against play's. Play's own lens reads exactly as before) */
    const LENS0 = Math.tan(72 * Math.PI / 360);
    function peopleLevels(cam = camera) {
      cam.getWorldPosition(_lens);
      const lk = Math.tan((cam.fov || 72) * Math.PI / 360) / LENS0;
      for (const P of people) { if (!P.ready || P.driver) { if (P.driver && P.ready && P.lvShown !== -2) { for (let i = 0; i < 4; i++) if (P.lv[i]) for (const m of P.lv[i]) m.visible = false; P.lvShown = -2; } continue; }
        if (!P.group.visible) continue;
        /* (o.lodK: a child is two thirds of a grown body's height, and is drawn at each level two thirds as far) */
        const g = P.group.position, d = lk * Math.hypot(g.x - _lens.x, g.y + 1.0 - _lens.y, g.z - _lens.z) / (P.o.lodK || 1);
        showLevel(P, P.force != null ? P.force : levelFor(P.lvNow < 0 ? 3 : P.lvNow, d, P.lv[0] ? 0 : 1)); }
      for (const M0 of crowd) { if (!M0.group.visible || !M0.D.ready) continue;
        const g = M0.group.position, d = lk * Math.hypot(g.x - _lens.x, g.y + 0.8 - _lens.y, g.z - _lens.z);
        showLevel(M0, levelFor(M0.lvNow < 0 ? 3 : M0.lvNow, d, 1)); }
    }

    /* THE CAST OF DAY ONE AND DAY TWO. Who they are is the plan's §3.3. Each stands or sits where the photographs put
       their kind: the masters under their tents on the west side, the monks under the east one, Grandmaster Pho under the
       gold. (The crowd, the dancers and those who go up are placed by the play and the films.) */
    const cast = {};
    const SIT_E = Math.PI / 2, SIT_W = -Math.PI / 2;                            // seated facing east; facing west
    const REST = { Chair_Sit_Idle_M: [9.4, 2.85] };                             // the seated idle's upright window (it wraps its end)
    /* THE KNEEL'S WINDOW, there and back in 34 seconds (Chad, 12 Nov 2026: "The audience's facing left and right animation
       plays too fast and can be slowed down"). The take's own pace sent the head 24 cm round its look to either side and
       back in 13.6 s, at up to 11 cm a second (tools/probes/windowread.mjs on e4deva); at 34 s it is 4.4 at its fastest:
       a calm look round. Every kneeler wears it: the crowd (c_crowd.js SIT), the young man, Ton when he kneels */
    const SEIZA_WIN = [0.4, 6.8, 34];
    /* (and its look round RESTRAINED, a little: Chad, 13 Nov 2026, "slightly restrained so they are not looking so far
       left and so far right". 0.6 of the take's own turn about its middle: the face swept 54 and 61 degrees either side,
       now about 33 and 36 (headDamp, headturn.mjs). Every kneeler wears it with the window). (v26.8, Chad, 13 Nov 2026,
       evening: "the looking left and right passive animation of all the audience can further reduce the range of motion,
       as they still look very far left and very far right and abit awkward": 0.35 of it, about 19 and 21 degrees either
       side: still a look round, a calm one, not a stare ahead) */
    const SEIZA_LOOK = { seiza: [0.35] };
    const PHO_AT = benchAt(0.46, 0.04);                                          // Grandmaster Pho's place: the bench's east end
    /* each seat's top in metres, MEASURED on its model (tools/probes/seatmeasure.mjs: the sofa's cushion 0.46 and sat
       into by 3 cm; the bench's slats 0.40 and the chair's seat 0.39, each at the size b_world2.js draws it) */
    /* (v26.2 debug: the bench made again, its first seat's slats having come back from the generator torn and wavy. Its
       frame's top is where the old slats were, 0.40 of its file, and its slats lie 4 to 5 cm inside it, 0.35: the two who
       sit on it keep their height, on the frame, their robes over the slats, so nothing they sit in moved) */
    /* (the monks' armchair is drawn at 1.11 of its file, where its seat's top is 0.42 m up: 0.466. It was written here
       as 0.43, the file's own, and the three sat four centimetres into it: measured from the chair's own mesh, 12 Nov) */
    const SEATS = { sofa: 0.43, bench: 0.44, chair: 0.466 };
    /* (v26.18: the cross-legged seat's numbers. hips, hem, ringY, middle: masters/v26.18/pho/lapcloth.py's own, written
       into lap.json with the cloth; the takes' leans measured in the pose lab; the hands read off his photograph 3 of
       the hall and laid on the cloth's own heights: the tracker's log) */
    const CROSS = { low: 'Sit_Cross_Legged_on_Floor', at: 1.25, hips: 0.0848, hem: 0.276, ringY: 0.262, reach: 0.08, middle: [-0.0035, -0.1226], lap: 'w3pholap', ref: ['Sit_to_Stand_Transition_M', 0.15],
      takes: { Sit_to_Stand_Transition_M: { lean: 3, t0: 0.02, t1: 0.3 }, Sitting_Answering_Questions: { lean: 1, sway: 0.4 }, Sit_Cheer_with_Left_Hand: { lean: 1, t0: 0, t1: 0.2 } },
      hands: { hold: /^Sitting_Answering_Questions$/, R: { x: -0.19, z: 0.32, yaw: 0.25, slope: 1.2, pole: [-0.35, -0.25, -0.9] }, L: { x: 0.02, z: 0.17, yaw: -1.0, slope: 0.3, pole: [0.8, -0.35, -0.5], follow: ['DrapeArm', 'DrapeHang'] } } };
    /* (v26.2 debug: THE MASTERS' FEET ON THE GROUND. Set on their seats by their hips, the sitters on the sofas and the
       bench had their soles 3 to 8.5 cm under the ground: feetscan.mjs. So they sit as the monk in the middle sits
       (o.seat.down): the bottom where it was (hipOver 0.11 with sink 0.01 puts the hip joints 0.10 over the seat, the
       height they were given), each leg solved down to the ground from there, and nobody moved forward (edge: a sofa
       and a bench are not his chair)) */
    const MASTER_DOWN = { hipOver: 0.11, sink: 0.01, sole: GROUND_SOLE, edge: -9, flat: true };
    /* (and brought forward until their shins clear the front of what they sit on, as the monks are: Chad, 13 Nov 2026, "This
       lersi is clipping into the seat", of the hermit in white in this build's own test, his shins laid down through his
       sofa's cushion and his toes out of its front. `edge` is that front's distance ahead of the sitter's spot, measured on
       the models as drawn (tools/probes/glbbox.mjs): a sofa 0.846 m deep at x -10.25, its sitters at -10.17, its cushion's
       face 2 cm inside its arms; the bench 0.712 deep, the master in white 4 cm before its middle) */
    const SOFA_DOWN = Object.assign({}, MASTER_DOWN, { edge: 0.423 - 0.08 - 0.02 }), BENCH_DOWN = Object.assign({}, MASTER_DOWN, { edge: 0.356 - 0.04 });
    function buildCast() {
      const tonAt = [TON_TABLE.x + 1.25, TON_TABLE.z + 0.35];
      /* (lodK 1.25: his full model drawn to 2.75 m, not 2.2: he is talked to from 1.9 to 2.3 m, where the lighter body's soft
         face was what was seen. In the line he stands 1.8 m from the player, inside the old reach: no new cost there) */
      /* (v26.8: his shoulders let down in his stand and his talk: shouldersLay) */
      cast.ton = mkPerson('e4ton', tonAt[0], tonAt[1], faceTo(tonAt[0], tonAt[1], DATA.spawn.x, DATA.spawn.z), { take: 'Idle_3', talk: 'Stand_and_Chat', headDamp: SEIZA_LOOK, lodK: 1.25, shoulders: { Idle_3: 1, Stand_and_Chat: 1, Walking: 1, seiza: 1 }, pace: true });   // (v26.18: his own rig's walk, for the morning's way to the hall: paced from its planted foot)
      cast.ton.home = { x: tonAt[0], z: tonAt[1], ry: faceTo(tonAt[0], tonAt[1], DATA.spawn.x, DATA.spawn.z) };
      /* the woman at his bench stands by the low table at his right hand, turned to those who kneel (photograph 6) */
      { const [ax, az] = benchAt(1.95, 0.95), [kx, kz] = benchAt(0.3, 1.9);
        cast.aunt = mkPerson('e4bench', ax, az, faceTo(ax, az, kx, kz), { take: 'Idle_3', phase: 0.4, talk: 'Stand_and_Chat' });
        cast.aunt.home = { x: ax, z: az, ry: faceTo(ax, az, kx, kz) }; }
      /* (in the hall both kneel: laid on the floor, as a kneel is: kneelLegs) */
      for (const P of [cast.aunt, cast.ton]) whenReady(P, (Q) => { Q.win = Object.assign({}, Q.win, { seiza: SEIZA_WIN }); kneelLegs(Q, 'seiza'); Q.kneelHandsRep = kneelHands(Q, 'seiza', KNEEL_HANDS); });
      /* THE YOUNG MAN WHO GOES UP at Grandmaster Pho's bench (photographs 5 and 6): the man in the group's shirt, a
         person of his own (he raises his bai sri, and goes somewhere the player cannot follow). Stood by the play, where
         his raised hands and the master's can meet on one bowl (ymPlace) */
      cast.ym = mkPerson('e4devg', PHO_AT[0], PHO_AT[1] - 1.4, 0, { take: 'seiza', centre: true, win: { seiza: SEIZA_WIN }, headDamp: SEIZA_LOOK, hidden: true, blobW: 0.95, blobD: 1.0 });
      /* (each on his sofa: its cushion's top is SEATS.sofa, his hips a little forward of the sofa's own middle) */
      const seat = (key, x, z, phase) => { const P = mkPerson(key, x, z, SIT_E, { take: 'Chair_Sit_Idle_M', centre: true, win: REST, phase, blobW: 1.0, blobD: 1.1,
        seat: { y: SEATS.sofa, takes: /^(Chair_Sit|Sitting_|handson|petals|palmover)/, down: SOFA_DOWN } }); P.home = { x, z, ry: SIT_E }; return P; };
      /* (THE BROWN HERMIT'S HANDS ON HIS LAP: Chad, 13 Nov 2026, "the brown lersi hands and arms look weird". His seated
         rest hung both arms straight down through his lap, the fingers out under the robe between his knees, as the
         monks' did before their hands were laid (o.handsOn, 'lap': palms on the thighs, elbows at his sides). The same
         rest, his; his gestures in the films are his takes', and he rests between them) */
      cast.hermitA = seat('e4hermita', -10.17, -2.2, 0.1);
      /* (v26.3: and his hands as a real man's rest on his knees, from the measure and a photograph of one: the fingers
         together, the wrist within eight degrees of straight, each finger curled down over the knee until it rests on it;
         the wrist's turn shared with the forearm, as every body's is now: handsTrue) */
      /* (his fingers are thin for his knuckles' spread, so laid over the knee they show a gap between each, whatever their
         aim (photographed, v26.3). Curled under into a loose hand further back on the thigh, they dug into the robe as if
         clutching it (photographed the same day): worse, and taken back out. What stands is the palm on the knee and the
         fingers over it, the gaps said to Chad) */
      cast.hermitA.o.handsOn = { how: 'lap', gather: 1, converge: 0.11, curl: [0.30, 0.60, 0.30], flexMax: 8 * Math.PI / 180, drape: { r: 0.008, min: 0.8, max: 1.5 } };
      cast.red = seat('e4red', -10.17, -0.95, 0.55);
      /* (v26.5: Chad, 13 Nov 2026, "Look at the fingers of the red master, its butchered". His seated rest hung his left
         hand down into his trousers, the cloth cutting the fingers off (photographed on both bodies; his joints measured
         within a real hand's ranges: the cloth, not the bones). The brown hermit's rest as it stood, solved on his body,
         set his hands at his belly with his elbows 4 to 9 cm behind his shoulders (jointscan); with the palm at his knee
         (`at` 1.0 along the thigh), as a seated man's rests (the photograph of one, v26.3), every joint of both arms
         measures within a real body's at every moment sampled. A copy each, so no man's rest is another's) */
      const kneeRest = () => { const A = cast.hermitA.o.handsOn; return Object.assign({}, A, { curl: A.curl.slice(), drape: Object.assign({}, A.drape), at: 1.0 }); };
      cast.red.o.handsOn = kneeRest();
      /* the second master in white sits at Grandmaster Pho's left on the same bench (photographs 1, 5, 6) */
      { const [wx, wz] = benchAt(-0.52, 0.04);
        cast.white = mkPerson('e4white', wx, wz, BENCH.ry, { take: 'Chair_Sit_Idle_M', centre: true, win: REST, phase: 0.8, blobW: 1.0, blobD: 1.1,
          seat: { y: SEATS.bench, takes: /^(Chair_Sit|Sitting_|handson|petals|palmover)/, down: BENCH_DOWN } }); cast.white.home = { x: wx, z: wz, ry: BENCH.ry }; }
      /* (and the master in white's: his seated rest sank his right hand into his thigh, photographed from his side; the
         same rest at his knee measures within a real body's too) */
      cast.white.o.handsOn = kneeRest();
      cast.hermitB = seat('e4hermitb', -10.17, 5.0, 0.3);
      /* (v26.6: his seated rest hung both forearms into his robe, his fingertips out of it before his knees (found
         photographing his full body, v26.5). A palm laid down on his knee wrung his wrists 56 to 77 degrees at every
         setting: his take holds his forearms rolled palm up. So his hands rest palm up on his knees, the backs of his
         hands on his robe, as a seated sage's often do. Measured (jointscan) on the running game: flat palm up at the knee,
         his right forearm turned 102 to 106 degrees, past a forearm's; each hand tipped 20 degrees onto its little
         finger's edge (palmTilt), the forearms clear, an elbow 3 to 4 cm behind his shoulder at one moment in four; the
         palm 0.16 of his thigh further on (`at` 1.16, over the front of the knee), every joint within a real body's at
         all twelve moments sampled on the running game; built, his right forearm read 100.2 degrees at one moment in
         eight, so tipped 23 degrees (0.40): within a real body's at all sixteen moments sampled) */
      /* (v26.7, set beside its reference picture (masters/v26.3/make.sh): his fingers curled as the brown hermit's are
         over a kneecap stood cupped like a beggar's, 33 to 53 degrees at their middle joints, where the picture's lie
         gently curved; his thumbs stood up off his palms; his left wrist was bent 35 degrees toward its little finger.
         So his fingers are curled about half as much at the middle and end joints (curl), his thumbs rest as his file
         rests them (thumb), and each hand's line over his knee is solved against its forearm (wristSolve)) */
      cast.hermitB.o.handsOn = Object.assign(kneeRest(), { palmUp: true, palmTilt: { L: -0.40, R: -0.40 }, at: 1.16, curl: [0.30, 0.32, 0.16], thumb: 'bind', wristSolve: true });
      /* (v26.8: the brown hermit's left wrist and the master in white's right stood bent sideways toward the little finger
         20 to 27 degrees (and the white master's left 15.5 toward the thumb), past where a resting wrist lies (jointscan
         on v26.8's build). Each hand's line is solved against its forearm as the pale-yellow hermit's is (wristSolve),
         every line tried held within flexMax of straight first (flexAfter). New objects, made after every copy
         above, so the red master's rest and the pale-yellow hermit's stand exactly as they were) */
      cast.hermitA.o.handsOn = Object.assign({}, cast.hermitA.o.handsOn, { wristSolve: true, flexAfter: true });
      cast.white.o.handsOn = Object.assign({}, cast.white.o.handsOn, { wristSolve: true, flexAfter: true });
      /* GRANDMASTER PHO (Chad's own model, prepared over v24.38 to v24.56: masters/v24.56/PLAN.md), on his bench under
         the gold canopy, facing the offering tables and those who kneel to him. His look is D, Chad's pick ("unlit, except for the robe", v24.52):
         lookD below. His rest is the first half second of his seated take, back and forth (the rest of it is talk). Far
         across the turf he is drawn from a lighter cut of the same body (permissive: fit for distance only, v21.8). */
      /* (his rest, judged on every seated take of his file at its first and last moments: the start of his rise from
         a seat, where he sits upright with both hands on his knees; its first third of a second, back and forth. His
         talk take holds both hands out before his chest from its first frame: that is talk, not rest) */
      /* (and that third of a second is there and back in PHO_BREATH seconds, a slow breath: at the take's own pace it
         was a bob every 0.6 s, his head at 15 cm a second. Now 1.5 at its fastest: windowread.mjs) */
      const PHO_BREATH = 6;
      /* (HIS HEAD WHEN HE TALKS, GREATLY RESTRAINED: Chad, 13 Nov 2026, "When grandmaster pho talks, his head also moves too
         much to the right, i think the head movement can be greatly restrained". His talk turned his face from 5 degrees
         to his left to 56 to his right (headturn.mjs); now 0.3 of that turn, about his rest, which faces his front) */
      const PHO_TALK_HEAD = { Sitting_Answering_Questions: [0.3, 'Sit_to_Stand_Transition_M'] };
      cast.pho = mkPerson('pho', PHO_AT[0], PHO_AT[1], BENCH.ry, { take: 'Sit_to_Stand_Transition_M', centre: true,
        win: { Sit_to_Stand_Transition_M: [0.02, 0.3, PHO_BREATH] }, seat: { y: SEATS.bench, takes: /^Sit/, down: Object.assign({}, MASTER_DOWN, { knees: 'keep', tuck: true }), rise: 'Sit_to_Stand_Transition_M' }, skins: { 3: 'phof' }, look: lookD, blobW: 1.1, blobD: 1.2,
        talk: 'Sitting_Answering_Questions', headDamp: PHO_TALK_HEAD });
      cast.pho.home = { x: PHO_AT[0], z: PHO_AT[1], ry: BENCH.ry };
      /* GRANDMASTER PHO IN THE HALL (v26.18): the same body, a person of his own, seated cross-legged on the dais's
         cushion (o.cross, above mkPerson: every number of CROSS is measured there or in masters/v26.18/pho). He is
         hidden until the morning; the bench's Grandmaster Pho is day one's and is not touched. His rest, his talk and
         his throw are the bench's own takes by name, each with his legs crossed under it, so a film asks him for a
         take exactly as it asks the bench's. No far body: the hall is 17 m long and he is its middle. */
      cast.phoH = mkPerson('pho', HALLSEAT.x, HALLSEAT.z, HALLSEAT.ry, { y: HALLSEAT.y, take: 'Sit_to_Stand_Transition_M', centre: true, hidden: true,
        win: { Sit_to_Stand_Transition_M: [0.02, 0.3, PHO_BREATH] }, seat: { y: 0, over: CROSS.hips, takes: /^Sit/ }, skins: false, look: lookD, blobW: 1.05, blobD: 0.85,
        talk: 'Sitting_Answering_Questions', headDamp: PHO_TALK_HEAD, cross: CROSS });
      cast.phoH.home = { x: HALLSEAT.x, z: HALLSEAT.z, ry: HALLSEAT.ry, y: HALLSEAT.y };
      /* THE MONKS' ROW under the east tent, on chairs, facing the turf (photograph 2): THREE DIFFERENT MONKS (Chad,
         12 Nov 2026: "the 3 monks are the same model, can we have different monks? And their body is clipping through
         the seats"). His own monk (declared: `reuse`) keeps the middle chair, his far skin episode 3's row; either
         side of him sit two made here end to end (an older, heavy monk in deep maroon and a slim young one in a dark
         reddish brown: photograph 2's row is mixed, and the tracker's §5 has their ids).
         THE TWO NEW MONKS wear the library's seated idle and sit as men sit on a chair: set down by their soles and
         brought forward by their shins (o.seat.legs), which on a seat 0.93 m deep is its front; their hands laid on
         their laps where the robe is drawn (o.handsOn). Each rests on 1.3 s of the idle's upright end (10.0 to 0.6 s
         of it: the head goes 4 cm a way; the masters' longer window catches the start of its lean, 18 cm), there and
         back in seven and a half and six and a half seconds, so no two breathe together: windowread.mjs.
         HIS MONK SITS ON THE CHAIR WITH HIS FEET DOWN, as photograph 2's monks sit (cross-legged on it was tried and
         refused by photograph: his feet went through the chair's sides). Every chair-sit his file has perches, made
         for a seat some 8 cm higher (the hip joints 17 cm over the knees, the thighs sloping thirty-three degrees:
         sitread.mjs), so his bottom is set on the seat and each leg solved down to the ground from it (o.seat.down,
         seatDown). His hands are laid on his thighs as the others' are; he rests on 0.6 s of his thumbs-up take
         where its end runs into its start, the thumb down (sitread.mjs), there and back in nine seconds */
      const MONK_SEAT = { y: SEATS.chair, takes: /^Chair_Sit/, legs: { edge: MONKS.x - (MONKS.chair - MONKS.half), r: 0.055, apron: 0.14, sole: -0.005 } };
      const MONK_HANDS = { how: 'lap' };
      cast.monks = [
        mkPerson('e4monkb', MONKS.x, MONKS.zs[0], SIT_W, { take: 'Chair_Sit_Idle_M', centre: true, win: { Chair_Sit_Idle_M: [10.0, 1.3, 7.5] }, phase: 0.05, seat: MONK_SEAT, handsOn: MONK_HANDS, blobW: 1.0, blobD: 1.1 }),
        mkPerson('monkshop', MONKS.x, MONKS.zs[1], SIT_W, { take: 'Sit_Thumbs_Up_Right', centre: true, win: { Sit_Thumbs_Up_Right: [3.5, 0.6, 9] }, phase: 0.5,
          seat: { y: SEATS.chair, takes: /^Sit_Thumbs/, down: { edge: MONKS.x - (MONKS.chair - MONKS.half), r: 0.055, apron: 0.14, sole: -0.005, sink: 0.01 } },
          handsOn: { how: 'lap', out: 0.035, inner: 0, turn: 0.2 }, skins: { 3: 'monkrow' }, blobW: 1.0, blobD: 1.1 }),
        mkPerson('e4monkc', MONKS.x, MONKS.zs[2], SIT_W, { take: 'Chair_Sit_Idle_M', centre: true, win: { Chair_Sit_Idle_M: [10.0, 1.3, 6.5] }, phase: 0.85, seat: MONK_SEAT, handsOn: MONK_HANDS, blobW: 1.0, blobD: 1.1 })];
    }
    /* LOOK D on Grandmaster Pho: after the tone mapping, the scan's own colour is laid back wherever the texel is
       saturated (his skin, his beads, the gold) and over the whole of his face-and-hands part; the white robe keeps the
       scene's light and its folds. `level` scales the laid colour to the hour (an unlit colour ignores the sun: at dawn
       or by candle it must be dimmed by hand): look() sets it. tools/probes/phoingame.mjs is where it was proved.
       `lift` (M8): THE MAN IN WHITE MUST READ WHITE. Day two is a backlit dawn (its sun behind his bench): the robe,
       lit only by the sky there, came out mid-grey under a face laid at 0.86, in every close shot of the morning: a
       teacher in grey, darker than his own skin. So where the robe's lit colour falls under nine tenths of its own
       colour at that hour, it is lifted `lift` of the way back to it: never past it, and nothing where the sun already
       has it brighter. Its folds stay: they are the light's (kept in part) and the scan's own. Photographed at 0, 0.4,
       0.55 and 0.75 in the morning's close shot and at 0 and 0.55 on day one (masters/v26.0: the tracker's log, M8):
       0.55 is white with its folds; 0.75 is whiter and flat. Under his canopy he sits in shade on day one too, and is
       lifted there as well: among three hundred in white, he is the one who reads as white. */
    const phoLook = { k: { value: 1 }, level: { value: 1 }, lift: { value: 0.55 } };
    function lookD(model) {
      model.traverse(q => { if (!q.isMesh) return;
        const list = [].concat(q.material).map(m0 => { const mt = m0.clone(); mats.push(mt); const WHOLE = /\(face and hands\)$/.test(m0.name);
          mt.onBeforeCompile = (sh) => { sh.uniforms.uK = phoLook.k; sh.uniforms.uLevel = phoLook.level; sh.uniforms.uLift = phoLook.lift;
            sh.fragmentShader = 'uniform float uLevel;\nuniform float uK;\nuniform float uLift;\n' + sh.fragmentShader.replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\n'
              + (WHOLE ? 'float skn = 1.0;\n' : 'vec3 sc = pow(max(diffuseColor.rgb, vec3(1e-4)), vec3(1.0 / 2.2)); float mxc = max(sc.r, max(sc.g, sc.b)); float skn = smoothstep(0.12, 0.25, (mxc - min(sc.r, min(sc.g, sc.b))) / max(mxc, 1e-4));\n')
              + 'float kS = clamp(uK * skn, 0.0, 1.0); vec3 unl = diffuseColor.rgb * uLevel;\n'
              + 'gl_FragColor.rgb += (1.0 - kS) * uK * uLift * max(vec3(0.0), unl * 0.9 - gl_FragColor.rgb);\n'
              + 'gl_FragColor.rgb = mix(gl_FragColor.rgb, unl, kS);'); };
          mt.customProgramCacheKey = () => 'phoLookD' + (WHOLE ? ':whole' : ''); return mt; });
        q.material = Array.isArray(q.material) ? list : list[0]; });
    }
    buildCast();
    /* THE DANCERS (§4.1 P3: "dancers in traditional thai clothes ... dancing to show respect to the tewadas", Chad). Six
       women in white and gold on the open turf, in two rows of three, turned to Grandmaster Pho's canopy: two bodies,
       each drawn three times from one hidden driver (they dance in unison, as a troupe does), every other one mirrored.
       The film of the festival poses the two drivers from its own clock. In PLAY they are on the ground all of day one
       (c_crowd.js, "the dancers on the ground": they wait, they cross ahead of him, they stand by after their dance), so
       a driver rests in its stand and its walk's pace is measured; the film stands them on their dance places. */
    const danceG = new THREE.Group(); danceG.visible = false; world.add(danceG);
    const DANCE = { c: [0.2, -2.6], gap: 1.35, row: 0.75 };
    /* THEIR WALK-DANCE is written for them (masters/v26.0/people/MOTIONS.txt `walkdance2`; Chad, 12 Nov 2026: "this
       looping walk dance is just like a simple walk and dance at the same time"): she walks with small steps, both
       arms out from her sides, rising and falling in turn. Two of its cycles, heel to heel (4.633 to 7.4 s: gait.mjs,
       where its pace has settled: 0.92 m a second, straight ahead within a degree), made a loop; the file walks it
       slowed to a dance's pace (c_crowd.js DWALK.rate). The walk written for their one crossing, `procession`, went
       with that crossing (its take is out of their files; the motion is kept in masters/v26.0/src). The library's
       walk on them was a stride: photographed crossing the ground, and refused. */
    const DLOOP = { walkdance: [4.633, 7.4, 0.35],
    /* (v26.8, Chad: "when the dancers start dancing, and they switch positions, they clip and collide into each other":
       the film's second dance walked 2.6 m to one side, the mirrored dancers the other way, into their neighbours. The
       film dances only their dance made in place, the whole 14.6 s: made a loop here, its last 1.2 s eased onto its
       first pose (its hips come back within 10 cm of where they began, so the ease carries no step); people.sh) */
                    dance1: [0, 9.95, 1.2] };
    /* (each body's feet set on the turf by her own measure, gait.mjs: in this walk the second dancer's ankles never come
       lower than 10.5 cm, where they stand at 8.3 at rest: she walked two and a half centimetres over the grass. The
       first dancer's come to 7.5 and 8.1 against 8.1: left as they are) */
    const dancers = { A: mkDriver('e4dancera', { take: 'Idle_3', pace: true, loops: DLOOP }),
                      B: mkDriver('e4dancerb', { take: 'Idle_3', pace: true, phase: 0.37, loops: DLOOP, sink: { walkdance: 0.024 } }), at: [], ry: 0, m: [] };
    { const fx = PHO_AT[0] - DANCE.c[0], fz = PHO_AT[1] - DANCE.c[1], fl = Math.hypot(fx, fz), f = [fx / fl, fz / fl], r = [f[1], -f[0]], ry = Math.atan2(f[0], f[1]);
      for (let row = 0; row < 2; row++) for (let k = -1; k <= 1; k++) { const x = DANCE.c[0] + f[0] * (row ? -DANCE.row : DANCE.row) + r[0] * k * DANCE.gap, z = DANCE.c[1] + f[1] * (row ? -DANCE.row : DANCE.row) + r[1] * k * DANCE.gap;
        const D = (row + k + 2) % 2 ? dancers.B : dancers.A;
        dancers.m.push(mkMember(D, x, z, ry, { parent: danceG, mirror: k === 1 || (row === 1 && k === 0), s: 0.97 + 0.02 * ((row * 3 + k + 4) % 3), blobW: 0.8, blobD: 0.7 })); dancers.at.push([x, z]); }
      dancers.ry = ry; }
    /* THOSE WHO GO UP at the west tent in the film (photographs 11 and 12): a woman who raises her bai sri to the hermit
       and goes quite still; a man heaped with petals whose arms rise wide (his own take's upper body on a grounded
       kneel: o.mix). Each is stood where his hands and the master's can meet (meetHands) */
    cast.goA = mkPerson('e4deva', -9.2, -2.2, Math.PI / 2 * -1, { take: 'seiza', centre: true, hidden: true, blobW: 0.95, blobD: 1.0, fullFilm: true });
    cast.goB = mkPerson('e4devc', -9.2, -0.95, Math.PI / 2 * -1, { take: 'seiza', centre: true, hidden: true, blobW: 0.95, blobD: 1.0, mix: [['armsup', 'armsopen', 'seiza', 0.5]], fullFilm: true });
    /* PETALS LYING ON A BODY (photograph 12: "heaped with petals from his hair to his lap"). Each petal is laid on the
       body's own surface in its bind pose and given to the bone under it (the crown to the head, the shoulders to the
       collar bones, the lap to the thighs: a thigh's front is its top when a man kneels), so it rides him as he moves,
       and no height is guessed: the top of his hair and of his shoulders and the front of his thighs are read from his
       own skin. (My first heap was seventy clusters at heights typed in his group's frame: they stood inside his head
       and his shoulders, and the photograph showed a man with a few petals in his lap.) */
    function petalsOn(P, o = {}) {
      const skins = P.lv[1]; if (!skins || !skins.length) return null;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const bindOf = (b) => { if (!b) return null; for (const sm of skins) { const i = sm.skeleton.bones.indexOf(b); if (i >= 0) return new THREE.Matrix4().copy(sm.skeleton.boneInverses[i]).invert(); } return null; };
      const at = (b) => { const m = bindOf(b); return m ? new THREE.Vector3().setFromMatrixPosition(m) : null; };
      const pts = [], v = new THREE.Vector3();
      for (const sm of skins) { const pos = sm.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(sm.bindMatrix); pts.push(v.x, v.y, v.z); } }
      /* the skin's top over a spot of the floor plan, and its front before a spot of the body's front view */
      const topAt = (x, z, r, y0, y1) => { let m = -Infinity; const r2 = r * r; for (let i = 0; i < pts.length; i += 3) { const y = pts[i + 1]; if (y <= m || y < y0 || y > y1) continue; const dx = pts[i] - x, dz = pts[i + 2] - z; if (dx * dx + dz * dz <= r2) m = y; } return m; };
      const frontAt = (x, y, r, z0, z1) => { let m = -Infinity; const r2 = r * r; for (let i = 0; i < pts.length; i += 3) { const z = pts[i + 2]; if (z <= m || z < z0 || z > z1) continue; const dx = pts[i] - x, dy = pts[i + 1] - y; if (dx * dx + dy * dy <= r2) m = z; } return m; };
      const rnd = rng(o.seed || 9911), col = new THREE.Color(), e = new THREE.Euler(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), nn = new THREE.Vector3(), made = [];
      /* one bone's petals: `spots` answers [x, y, z, nx, ny, nz] in the bind pose, or null where there is no skin */
      const strew = (b, n, spots) => { const mb = bindOf(b); if (!mb) return; const inv = mb.clone().invert(), im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), petalAirMat, n); let k = 0;
        for (let i = 0; i < n * 3 && k < n; i++) { const sp = spots(); if (!sp) continue;
          nn.set(sp[3], sp[4], sp[5]).normalize(); q.setFromUnitVectors(up, nn); e.set(-Math.PI / 2 + (rnd() - 0.5) * 0.5, rnd() * 6.283, (rnd() - 0.5) * 0.5, 'YXZ'); q.multiply(q2.setFromEuler(e));
          const sz = (o.s || 0.042) * (0.75 + rnd() * 0.6);
          m4.compose(v.set(sp[0], sp[1], sp[2]).addScaledVector(nn, 0.004 + rnd() * 0.006), q, _ws.set(sz, sz, sz)).premultiply(inv);
          im.setMatrixAt(k, m4); im.setColorAt(k, col.setHSL(0.105 + rnd() * 0.04, 0.98, 0.5 + rnd() * 0.06, THREE.SRGBColorSpace)); k++; }
        im.count = k; _ws.set(1, 1, 1); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.frustumCulled = false; b.add(im); owned.push(im); made.push(im); };
      /* his hair: a cap round the crown, and forward onto his fringe (his face lifts in the trance: the crown tips
         away from whoever stands before him) */
      const ph = at(P.head);
      if (ph && o.head) strew(P.head, o.head, () => { const a = rnd() * 6.283, d = 0.1 * Math.sqrt(rnd()), dx = Math.cos(a) * d, dz = Math.sin(a) * d + 0.035, y = topAt(ph.x + dx, ph.z + dz, 0.022, ph.y + 0.04, ph.y + 0.45);
        return y > -1e9 ? [ph.x + dx, y, ph.z + dz, dx * 7, 1, dz * 7] : null; });
      /* his chest: a few caught in the folds of his shirt, high on it */
      const sp = bone('Spine2') || bone('Spine02') || bone('Spine1') || bone('Spine01'), pn = at(bone('LeftArm')), pm = at(bone('RightArm'));
      if (sp && pn && pm && o.chest) { const cy = (pn.y + pm.y) / 2, cx = (pn.x + pm.x) / 2, hw = Math.abs(pn.x - pm.x) / 2;
        strew(sp, o.chest, () => { const x = cx + (rnd() - 0.5) * 2 * hw * 0.8, y = cy - 0.03 - rnd() * 0.2, z = frontAt(x, y, 0.024, pn.z - 0.05, pn.z + 0.3);
          return z > -1e9 ? [x, y, z, (x - cx) * 2, 0.5, 1] : null; }); }
      /* his shoulders: along each collar bone, from beside the neck out to the arm */
      if (o.shoulders) for (const S0 of ['Left', 'Right']) { const cb = bone(S0 + 'Shoulder'), pa = at(bone(S0 + 'Arm')), pc = at(cb); if (!cb || !pa || !pc) continue;
        strew(cb, o.shoulders, () => { const u = 0.25 + rnd() * 0.8, x = pc.x + (pa.x - pc.x) * u, z = pc.z + (pa.z - pc.z) * u + (rnd() - 0.5) * 0.09, y = topAt(x, z, 0.022, pa.y - 0.06, pa.y + 0.14);
          return y > -1e9 ? [x, y, z, (pa.x - pc.x) * 0.6, 1, (z - pa.z) * 3] : null; }); }
      /* his lap: down the front of each thigh (which is its top, kneeling) */
      if (o.lap) for (const S0 of ['Left', 'Right']) { const tb = bone(S0 + 'UpLeg'), p0 = at(tb), p1 = at(bone(S0 + 'Leg')); if (!tb || !p0 || !p1) continue;
        strew(tb, o.lap, () => { const u = 0.06 + rnd() * 0.84, x = p0.x + (p1.x - p0.x) * u + (rnd() - 0.5) * 0.11, y = p0.y + (p1.y - p0.y) * u, z = frontAt(x, y, 0.024, p0.z - 0.02, p0.z + 0.3);
          return z > -1e9 ? [x, y, z, (x - p0.x) * 4, 0, 1] : null; }); }
      return made;
    }
    whenReady(cast.goB, (P) => { cast.goB.heap = petalsOn(P, { head: 64, shoulders: 30, chest: 14, lap: 60, seed: 9911 }); });
    /* a kneeler stood where his raised hands and a master's laid forward stand over one another (both measured on the
       bodies at the moments named); answers the two heights */
    const _mha = new THREE.Vector3(), _mhb = new THREE.Vector3();
    function meetHands(M0, mTake, mT, K0, kTake, kT) {
      const hp = handsAt(M0, mTake, mT, _mha), hy = handsAt(K0, kTake, kT, _mhb);
      if (!hp || !hy) return null;
      M0.group.updateWorldMatrix(true, false); M0.group.localToWorld(hp); K0.group.updateWorldMatrix(true, false); K0.group.localToWorld(hy);
      K0.group.position.x += hp.x - hy.x; K0.group.position.z += hp.z - hy.z;
      return { master: hp.y, kneeler: hy.y };
    }
    /* those of the cast who STAND where he walks are things he walks round: a column each, set where its person stands
       (the engine walks the very list it was handed, so a box is moved in place, and lifted clear when its person is
       not on the ground) */
    /* THE FOUR WHO WAIT THEIR TURN (ending C: "An old man. Two women. A young man ... Nobody is in distress; they are
       waiting"): people of their own, so each can look where he looks. The other endings borrow them: one kneels to
       Grandmaster Pho in ending B's afternoon while two wait; two roll mats and one carries one in ending A. Hidden
       until an ending stands them (a hidden person is not run: peopleTick) */
    /* (v26.18: they are the morning's people, and the morning is in the hall: their places by his seat on the dais, the
       bench's own numbers; on the hall's floor) */
    const WAIT_AT = [[2.3, 3.0], [2.95, 3.35], [3.5, 3.85], [4.2, 4.05]].map(([a, b]) => seatAt(a, b));
    cast.wait = ['e4devh', 'e4deve', 'e4devb', 'e4devc'].map((key, i) => { const [x, z] = WAIT_AT[i];
      const P = mkPerson(key, x, z, faceTo(x, z, HALLSEAT.x, HALLSEAT.z), { y: HALL.floor, take: 'Idle_3', hidden: true, phase: 0.17 + 0.23 * i, blobW: 0.8, blobD: 0.7 });
      P.home = { x, z, ry: faceTo(x, z, HALLSEAT.x, HALLSEAT.z) }; return P; });
    const castBlock = {};
    for (const k of ['ton', 'aunt']) castBlock[k] = new THREE.Box3(new THREE.Vector3(0, 60, 0), new THREE.Vector3(0, 61, 0));
    function castSolid() { for (const k in castBlock) { const P = cast[k], b = castBlock[k], on = !!(P && P.group.visible && !P.hidden && !P.noBlock), g = P.group.position, r = 0.45;
      b.min.set(g.x - r, on ? g.y : 60, g.z - r); b.max.set(g.x + r, on ? g.y + 1.5 : 61, g.z + r); } }   // (v26.18: from the floor its person is on: the hall's is 0.48 m up)
    for (const k in castBlock) whenReady(cast[k], castSolid);


    /* ================================================================ THE CROWD OF DAY ONE (the plan's §3.3; photographs 1, 8, 10, 12)
       Devotees in white on the turf. Eight bodies were made for them; a crowd of copies reads as copies, so WHO SITS WHERE
       IS SOLVED (Chad's rule, v5.29): a balanced deal of the eight over the places, then a seeded local search that swaps
       two people whenever the swap puts the same body further from its own copies; every other one is mirrored and each
       is a little taller or shorter. `stage.crowdStats()` reports what the solve reached, so the claim can be checked.

       Each body has three drivers (c_cast.js): two kneeling at different moments, one standing. So the people of one
       body do not all breathe together, and the whole crowd is twenty-four mixers.

       THE PHOTOGRAPHS SHOW THREE CROWDS, NOT ONE (the tracker's §12 "Formations"), so the same forty-seven people have a
       FORMATION for each: `arrive` (photograph 10: loose kneeling rows facing the offering tables, a line waiting at
       them, twos and threes at the edges), and `bless` (photographs 1, 5, 6, 11, 12: a throng kneeling before each
       master's seat, friends standing behind, a line at Grandmaster Pho's bench). A person keeps his body, his size and
       whether he kneels or stands; which seat he takes in a formation is solved the same way. A formation is changed in
       the black or on a cut, never under the player's eye (v24.12). Day two has nobody on the turf but two far off. */
    const DEVOTEES = ['e4deva', 'e4devb', 'e4devc', 'e4devd', 'e4deve', 'e4devf', 'e4devg', 'e4devh'];
    const crowdSeats = [];                                                       // the people: { kind: 'sit' | 'stand', body, mirror, s, half, member, at: { formation: seat } }
    const FORMS = { arrive: [], bless: [], photo: [] };
    /* the group's photograph (photograph 8): twelve kneel in one row before the offering tables, facing south */
    const PHOTO = { x0: -3.3, dx: 0.6, z: -5.2 };                                     // each: [{ x, z, ry, kind }]
    const crowdDrivers = {};                                                     // key -> { A, B, S }
    const crowdBlock = [], dawnBlock = [];
    /* how close he may come to one of them (v26.2 debug: buildCrowd) */
    const PERSONAL = { sit: 0.5, stand: 0.45 };
    let formNow = '';
    /* the line of sight from where Grandmaster Pho sits to the one who kneels to him, and the line that waits behind */
    const LANE = { a0: -0.35, a1: 1.45 };
    function planCrowd() {
      const R = rng(41203);
      const aim = (x, z) => faceTo(x, z, 0, -11.2);                              // toward the offering tables
      const A = FORMS.arrive, Bf = FORMS.bless;
      /* ---- ARRIVE. The sitting blocks: a jittered grid in each, and only so many of its places taken (loose rows) */
      const block = (x0, x1, z0, z1, n) => { const cells = [];
        for (let z = z0; z <= z1 + 1e-6; z += 1.18) for (let x = x0 + ((Math.round((z - z0) / 1.18) % 2) ? 0.5 : 0); x <= x1 + 1e-6; x += 1.08) cells.push([x, z]);
        for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = cells[i]; cells[i] = cells[j]; cells[j] = t; }
        for (const [x, z] of cells.slice(0, n)) { const px = x + (R() - 0.5) * 0.3, pz = z + (R() - 0.5) * 0.3;
          A.push({ x: px, z: pz, ry: aim(px, pz) + (R() - 0.5) * 0.3, kind: 'sit' }); } };
      block(-8.2, -3.4, 2.6, 6.6, 12);          // south-west of the middle (clear of his own place at its north-east corner)
      block(2.2, 5.4, 1.4, 5.2, 6);             // south-east, short of the chief canopy
      block(-6.4, -2.4, -6.6, -2.8, 8);         // north-west, before the west tent
      block(2.4, 6.4, -7.2, -3.6, 6);           // north-east, before the monks
      /* those who stand: in twos and threes at the edges, turned to one another or to the tables */
      const pair = (F, x, z, n, r = 0.55) => { const a0 = R() * 6.283;
        for (let i = 0; i < n; i++) { const a = a0 + i * 6.283 / n, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r;
          F.push({ x: px, z: pz, ry: n > 1 ? faceTo(px, pz, x, z) + (R() - 0.5) * 0.4 : aim(px, pz), kind: 'stand' }); } };
      /* (v26.2 debug: the pair by the west fence stood at (-9.6, -8.4), one of them in the fence with an arm through its top
         rail: Chad's picture, measured. They stand a step east of it now; the seeded stream draws as it did) */
      pair(A, -8.6, 10.6, 2); pair(A, 9.6, 3.6, 3, 0.62); pair(A, 8.9, 6.2, 1); pair(A, -8.9, -8.1, 2); pair(A, 4.4, -8.9, 2); pair(A, -1.9, 10.9, 1);
      /* the line waiting its turn at the offering tables (photograph 10), east of the middle so the way up it is his */
      for (let i = 0; i < 4; i++) { const px = 1.55 + (R() - 0.5) * 0.16, pz = -8.5 + i * 0.92 + (R() - 0.5) * 0.1; A.push({ x: px, z: pz, ry: aim(px, pz) + (R() - 0.5) * 0.16, kind: 'stand' }); }

      /* ---- BLESS. A throng kneels before each master's seat and faces him; their friends stand behind */
      const sitTo = (x, z, tx, tz) => Bf.push({ x: x + (R() - 0.5) * 0.18, z: z + (R() - 0.5) * 0.18, ry: faceTo(x, z, tx, tz) + (R() - 0.5) * 0.22, kind: 'sit' });
      const standTo = (x, z, tx, tz) => Bf.push({ x, z, ry: faceTo(x, z, tx, tz) + (R() - 0.5) * 0.3, kind: 'stand' });
      const bA = (a, b) => benchAt(a, b), PH = PHO_AT;
      /* before Grandmaster Pho's bench, either side of the lane the line comes up (ten) */
      for (const [a, b] of [[-1.55, 2.0], [-0.95, 2.35], [-2.65, 2.15], [-2.1, 2.95], [-1.4, 3.1], [2.0, 3.25], [2.5, 2.4], [-1.75, 4.0], [1.9, 4.2], [2.7, 3.5]]) { const [x, z] = bA(a, b); sitTo(x, z, PH[0], PH[1]); }
      /* before the hermit in brown and the master in red, on the mats under the west tent (nine); the two places right
         before their sofas are kept for those who go up */
      const iWest = Bf.length;
      /* (v26.2: the kneeler at the tent's south-east corner moved from (-7.3, 0.85) to (-7.55, 0.55): there her shoulder was in
         the tent's corner pole at (-7.0, 1.0), measured in the festival by tools/probes/clipscan.mjs) */
      for (const [x, z] of [[-8.3, -3.1], [-8.2, -1.55], [-8.3, 0.0], [-7.4, -2.6], [-7.3, -1.3], [-7.4, -0.2], [-7.55, 0.55], [-6.4, -2.0], [-6.3, -0.8]]) sitTo(x, z, -10.2, z > -1.6 ? -0.95 : -2.2);
      /* before the hermit in the yellow shawl (five) */
      for (const [x, z] of [[-8.4, 4.2], [-8.3, 5.8], [-7.4, 4.0], [-7.5, 5.1], [-7.4, 6.2]]) sitTo(x, z, -10.2, 5.0);
      /* before the monks' row (five) */
      for (const [x, z] of [[8.4, -3.4], [8.5, -2.2], [8.4, -1.0], [7.4, -2.8], [7.5, -1.6]]) sitTo(x, z, 10.2, -2.0);
      /* on the open turf, facing the tables (three) */
      const iOpen = Bf.length;
      for (const [x, z] of [[-3.4, -5.6], [-2.3, -5.1], [2.6, -5.4]]) sitTo(x, z, 0, -11.2);
      /* the line at his bench, behind the place the player stands (three); friends at the throng's edge (three) */
      for (const [a, b] of [[0.9, 4.2], [0.98, 5.1], [0.84, 6.0]]) { const [x, z] = bA(a, b); standTo(x, z, PH[0], PH[1]); }
      /* (v26.2 debug: the second friend stood at (3.0, 3.2), 0.43 m from the kneeler at (2.7, 3.5): their legs passed through
         one another, measured in the festival film by tools/probes/clipscan.mjs. A step further out) */
      for (const [a, b] of [[-2.9, 3.7], [3.45, 3.5], [3.3, 2.1]]) { const [x, z] = bA(a, b); standTo(x, z, PH[0], PH[1]); }
      /* behind the kneelers at the west tents (three); at the tables (two); by the monks (one); talking at the edges (three) */
      standTo(-5.5, -2.9, -10.2, -2.2); standTo(-5.4, -0.4, -10.2, -0.95); standTo(-6.3, 5.2, -10.2, 5.0);
      standTo(1.3, -8.7, 0, -11.2); standTo(-1.6, -8.8, 0, -11.2);
      standTo(6.5, -0.3, 10.2, -2.0);
      pair(Bf, -8.7, 10.6, 2); pair(Bf, 9.5, 4.0, 1);
      for (const k of ['sit', 'stand']) if (A.filter(s => s.kind === k).length !== Bf.filter(s => s.kind === k).length)
        console.warn('the crowd: ' + A.filter(s => s.kind === k).length + ' ' + k + ' at the way in, ' + Bf.filter(s => s.kind === k).length + ' at the blessing');

      /* THE SOLVE. A formation's cost: a pair of the same body costs the square of what they lack of six metres apart.
         ARRIVE deals the bodies evenly over its seats, then swaps bodies; each later formation gives the same people
         its own seats of their kind, then swaps two people's seats (same kind) while that parts copies further. */
      const N = A.length, body = new Int32Array(N);
      const order = Array.from({ length: N }, (_, i) => i);
      for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = order[i]; order[i] = order[j]; order[j] = t; }
      order.forEach((seat, k) => { body[seat] = k % DEVOTEES.length; });
      const solve = (seatOf, canSwap, swap) => { let swaps = 0;
        const pairCost = (i, j) => { if (body[i] !== body[j]) return 0; const a = seatOf(i), b = seatOf(j), d = Math.hypot(a.x - b.x, a.z - b.z); return d < 6 ? (6 - d) * (6 - d) : 0; };
        const costOf = (i) => { let c = 0; for (let j = 0; j < N; j++) if (j !== i) c += pairCost(i, j); return c; };
        for (let it = 0; it < 6000; it++) { const a = Math.floor(R() * N), b = Math.floor(R() * N); if (a === b || !canSwap(a, b)) continue;
          const before = costOf(a) + costOf(b); swap(a, b);
          if (costOf(a) + costOf(b) < before - 1e-9) swaps++; else swap(a, b); }
        return swaps; };
      const swapsA = solve((i) => A[i], (a, b) => body[a] !== body[b], (a, b) => { const t = body[a]; body[a] = body[b]; body[b] = t; });
      for (let i = 0; i < N; i++) crowdSeats.push({ kind: A[i].kind, body: body[i], mirror: R() < 0.5, s: 0.955 + R() * 0.085, half: R() < 0.5 ? 'A' : 'B', at: { arrive: A[i] } });
      /* bless: the people of each kind onto that kind's seats in order, then the swaps */
      const seatB = new Int32Array(N); { const free = { sit: [], stand: [] }; Bf.forEach((s, k) => free[s.kind].push(k)); for (let i = 0; i < N; i++) seatB[i] = free[crowdSeats[i].kind].shift(); }
      const swapsB = solve((i) => Bf[seatB[i]], (a, b) => crowdSeats[a].kind === crowdSeats[b].kind && body[a] !== body[b], (a, b) => { const t = seatB[a]; seatB[a] = seatB[b]; seatB[b] = t; });
      for (let i = 0; i < N; i++) crowdSeats[i].at.bless = Bf[seatB[i]];
      /* PHOTO (photograph 8: "Twelve devotees in white kneel in a row on bright green turf, hands joined. Behind them
         stand eleven masters"): the blessing's ground, but the nine who knelt before the west tent's two masters and the
         three on the open turf kneel in one row before the offering tables, turned to the one who takes the picture.
         Everyone keeps his blessing seat's kind; then the same swaps, so no body kneels beside itself. (Made after
         everything above: the stream's numbers for the way in and the blessing are the ones they were.) */
      const Pf = FORMS.photo; for (const s0 of Bf) Pf.push(Object.assign({}, s0));
      [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => iWest + i).concat([iOpen, iOpen + 1, iOpen + 2]).forEach((si, k) => {
        Pf[si] = { x: PHOTO.x0 + k * PHOTO.dx + (R() - 0.5) * 0.07, z: PHOTO.z + (R() - 0.5) * 0.09, ry: (R() - 0.5) * 0.1, kind: 'sit' }; });
      const seatP = Int32Array.from(seatB);
      const swapsP = solve((i) => Pf[seatP[i]], (a, b) => crowdSeats[a].kind === crowdSeats[b].kind && body[a] !== body[b], (a, b) => { const t = seatP[a]; seatP[a] = seatP[b]; seatP[b] = t; });
      for (let i = 0; i < N; i++) crowdSeats[i].at.photo = Pf[seatP[i]];
      crowdSeats.swaps = { arrive: swapsA, bless: swapsB, photo: swapsP };
    }
    /* (v26.2 debug: `seats` true also lists who sits or stands where in the formation, so a probe can name a person it
       photographs: tools/probes/clipscan.mjs) */
    function crowdStats(form = formNow || 'arrive', seats = false) {
      if (seats) return crowdSeats.map(s => ({ body: DEVOTEES[s.body], kind: s.kind, x: +s.at[form].x.toFixed(2), z: +s.at[form].z.toFixed(2) }));
      const N = crowdSeats.length, per = DEVOTEES.map(() => 0); let near = Infinity, sum = 0, touching = 0;
      const at = (i) => crowdSeats[i].at[form];
      for (let i = 0; i < N; i++) { per[crowdSeats[i].body]++; let best = Infinity;
        for (let j = 0; j < N; j++) if (j !== i && crowdSeats[j].body === crowdSeats[i].body) best = Math.min(best, Math.hypot(at(i).x - at(j).x, at(i).z - at(j).z));
        near = Math.min(near, best); sum += best; if (best < 1.6) touching++; }
      return { formation: form, people: N, sitting: crowdSeats.filter(s => s.kind === 'sit').length, standing: crowdSeats.filter(s => s.kind === 'stand').length,
               perBody: per, nearestSameBody: +near.toFixed(2), meanNearestSameBody: +(sum / N).toFixed(2), sameBodyWithin1m6: touching, swaps: crowdSeats.swaps[form], drivers: Object.keys(crowdDrivers).length * 3 };
    }
    /* each kneeling driver's rest: A sits on the heels, B sits too at the way in and holds a kneeling wai at the blessing
       (the krap's first second, back and forth); the bows of the homage are spans on both */
    const SIT = { seiza: SEIZA_WIN }, WAI = [0.15, 0.85];
    /* (each driver starts at its own place round the kneel's slower cycle: a person's clock starts at ten times its phase, so
       the phases are spread over 3.4 to keep the kneelers as far apart round it as they were round the take's own 13.6 s) */
    const SITSPREAD = SEIZA_WIN[2] / 10;
    /* (v26.3: THEIR HANDS ON THEIR THIGHS. The kneel was made on a body with thinner thighs, and on these, in their loose
       trousers, each hand sank into the thigh to the knuckles, its fingertips out through the cloth (photographed full
       size beside two of them, 13 Nov). A kneeler's palms rest on top of the thighs, as the masters' rest on their knees:
       the same lap rest (c_cast.js restHands), laid while the kneel is worn; their members wear the drivers' bones) */
    /* (v26.8: and each hand's line solved against its forearm (c_cast.js wristSolve, flexAfter): jointscan on v26.8's
       build read four kneelers' left wrists bent 27 to 45 degrees toward the thumb, past a real wrist's 20) */
    const KNEEL_HANDS = { how: 'lap', gather: 1, converge: 0.11, curl: [0.30, 0.60, 0.30], flexMax: 8 * Math.PI / 180, drape: { r: 0.008, min: 0.8, max: 1.5 }, wristSolve: true, flexAfter: true };
    /* (v26.8, row P: "fix all of them the way you fixed Ton. All of them." The stand and the talk were let down on every
       body; jointscan then read the same shrug on the kneelers, 12 to 17 degrees over the A pose in their kneel (Ton's
       stand was 37 and 49), so the kneel is let down the same way: KNEEL_SH, laid before their hands are laid on the lap) */
    const KNEEL_SH = { seiza: 1 };
    function buildCrowd() {
      planCrowd();
      for (const key of DEVOTEES) crowdDrivers[key] = {
        A: mkDriver(key, { take: 'seiza', centre: true, win: SIT, headDamp: SEIZA_LOOK, handsOn: KNEEL_HANDS, shoulders: KNEEL_SH, lazy: true, phase: (0.07 + 0.11 * DEVOTEES.indexOf(key)) * SITSPREAD }),
        B: mkDriver(key, { take: 'seiza', centre: true, win: SIT, headDamp: SEIZA_LOOK, handsOn: KNEEL_HANDS, shoulders: KNEEL_SH, lazy: true, phase: (0.55 + 0.09 * DEVOTEES.indexOf(key)) * SITSPREAD, rate: 0.86 }),
        S: mkDriver(key, { take: 'Idle_3', centre: true, lazy: true, phase: 0.13 * DEVOTEES.indexOf(key) }) };
      for (const s of crowdSeats) { const D = crowdDrivers[DEVOTEES[s.body]][s.kind === 'stand' ? 'S' : s.half], p = s.at.arrive;
        s.member = mkMember(D, p.x, p.z, p.ry, { s: s.s, mirror: s.mirror, parent: dayOne, blobW: s.kind === 'stand' ? 0.8 : 0.95, blobD: s.kind === 'stand' ? 0.7 : 1.0 });
        /* a person is a thing he walks round: a column from the ground (collide() samples at a metre). (v26.2 debug: 0.3 m
           each way let his eye come 10 cm from a woman's hair, Chad's picture: half a metre for one who kneels, whose knees
           reach forward, 0.45 for one who stands) */
        const r = PERSONAL[s.kind]; s.block = new THREE.Box3(new THREE.Vector3(p.x - r, 0, p.z - r), new THREE.Vector3(p.x + r, 1.5, p.z + r)); crowdBlock.push(s.block); }
      formNow = 'arrive';
      /* day two: two people far off by the offering tables, clearing up (the ground is not quite empty: §4.3) */
      /* (v26.18: the morning begins west of the tables now, looking at the hall's door, and the one who stood at -3.3 was
         straight behind Ton in that first picture, a second head at his shoulder, a metre from the way he leads. She
         stands 1.4 m further along the tables: clear of him in the picture, and of the way) */
      for (const [key, x, z, ry] of [['e4devb', -1.9, -9.25, 2.6], ['e4devh', 3.9, -9.3, -2.2]]) { mkMember(crowdDrivers[key].S, x, z, ry, { parent: dayTwo, blobW: 0.8, blobD: 0.7 });
        dawnBlock.push(new THREE.Box3(new THREE.Vector3(x - 0.3, 60, z - 0.3), new THREE.Vector3(x + 0.3, 61, z + 0.3))); }
    }
    /* THE FORMATION, by name: every member onto his seat in it, his column with him; the kneelers' second driver to the
       pose the formation asks. Called in the black or on a cut. */
    function setFormation(name) {
      if (!FORMS[name]) return;
      formNow = name;
      const on = dayOne.visible;
      for (const s of crowdSeats) { const p = s.at[name], r = PERSONAL[s.kind]; s.member.group.position.set(p.x, 0, p.z); s.member.group.rotation.y = p.ry; s.member.lvNow = -1;
        s.block.min.set(p.x - r, on ? 0 : 60, p.z - r); s.block.max.set(p.x + r, on ? 1.5 : 61, p.z + r); }
      for (const key of DEVOTEES) { const D = crowdDrivers[key];
        if (name === 'bless' || name === 'photo') hold(D.B, 'prostrate', WAI[0], WAI[1], 0); else rest(D.B, 0);
        rest(D.A, 0); rest(D.S, 0); }
      { let sx = 0, sz = 0; for (const s of crowdSeats) { sx += s.at[name].x; sz += s.at[name].z; } crowdMid.x = sx / crowdSeats.length; crowdMid.z = sz / crowdSeats.length; }
      kidsForm(name); dancersForm(name); extrasLive();
    }
    /* (the middle of the crowd as it sits now: the crowd's own noise is fullest there, d_play.js mixBeds) */
    const crowdMid = { x: 0, z: 0 };
    /* THE WHOLE GROUND BOWS (the homage): every kneeling driver makes the krap once, from the kneeling wai down to the
       ground and back, over `secs`; the members follow because they are drawn from its bones. Then each is back at rest */
    const KRAP = { from: 0.2, to: 6.75 };
    function crowdBow(secs, last) {
      for (const key of DEVOTEES) for (const h of ['A', 'B']) { const D = crowdDrivers[key][h];
        span(D, 'prostrate', KRAP.from, KRAP.to, secs * (h === 'B' ? 1.0 : 0.96), { fade: 0.5, hold: last ? 0 : -0.35, then: last ? (P) => rest(P, 0.9) : null }); }
    }
    /* the crowd's columns stand only while the crowd does: the engine walks the very list it was handed, so each box is
       lifted clear of his head height when the crowd is gone, and set down again when it is back */
    function crowdSolid(on) { for (const b of crowdBlock) { b.min.y = on ? 0 : 60; b.max.y = on ? 1.5 : 61; }
      const two = dayTwo.visible; for (const b of dawnBlock) { b.min.y = two ? 0 : 60; b.max.y = two ? 1.5 : 61; }
      crowdLive(); }
    /* a driver nobody wears on this day is not run (twenty-four mixers for a crowd that is not drawn are a phone's heat
       for nothing: v15.0) */
    function crowdLive() {
      for (const P of people) { if (!P.driver) continue;
        P.idle = !P.members.some(m => m.group.visible && (!m.group.parent || m.group.parent.visible)); }
      extrasLive();
    }
    buildCrowd();

    /* ================================================================ THE WOMAN WITH THE TAPER
       (the plan's 4.1 P1: "a woman ahead of him lighting hers with a long taper"; photograph 10: at the head of the line
       that waits at the offering tables a woman in white holds a long yellow taper to the candles on the front step.)
       Found unbuilt by the audit of 12 Nov. A person of her own at the head of the game's line while the ground gathers
       (the `arrive` formation), nobody of the photograph copied: the young woman with the ponytail (the long-haired
       woman's body stands third in that same line: counted). Her LEFT hand carries the taper, the side he comes up on:
       its tip goes from one small candle's wick to the next, is drawn back, and goes again, on the day's own clock; her
       elbow stays at her side and her eyes are on the flame. The taper is a real model (w3taper, 0.70 m) laid along her
       fingers, and a flame stands on its tip. */
    /* (`hinge`: her left elbow's own, measured off her takes in her upper arm's frame (masters/v26.1/make.sh): 'prostrate'
       bends it 128.6 degrees about (0.607, 0, -0.794), 'seiza' 27 degrees within 6 degrees of that; her standing take is
       straight-armed and gives none. `wrist`: where her wrist rests from her shoulder, to her right, up and before her, in
       metres: the upper arm hanging, the forearm reaching forward level (her arm is 0.46 m to the wrist); it follows the
       wick by `follow`: half its way to her left or right, half its rise. `hold`: a probe's seam, a moment of her round
       to stand at; null in play) */
    /* (v26.3: Chad, 13 Nov 2026, "This arm is natural to you?" and "Biggest joke ever to see you call that arm natural", of
       her from her left side. MEASURED (tools/probes/jointscan.mjs): her elbow 4.5 cm behind her shoulder and folded 115
       degrees, her wrist 17 cm before her shoulder and bent 43 degrees toward the little finger, past what a wrist does.
       Why: she stood so near the wicks that the taper's 0.73 m from wrist to tip drew her hand back to her chest, the elbow
       solved toward a point behind her, and the taper leaned toward the thumb (up, her thumb being on top) so the hand
       had to bend down hard to bring it to the wick. A real woman lighting a candle with a long taper (photographed for
       it: masters/v26.3/make.sh) holds the elbow at her side under the shoulder, the forearm forward and near level, the
       taper along her fingers and a little down. So: `back`, she stands 6 cm further from the table; `wrist`, her wrist's
       place 24 cm before her shoulder, 22 under it, 6 out; `slant`, the taper a little toward the little finger (down);
       and her elbow solved toward a point under the shoulder, a little out and a little forward (taperTick)) */
    const TAPER = { at: [1.5, -9.25], back: 0.06, held: 0.12, len: 0.70, T: 12.5, slant: -0.1, hinge: [0.607, 0, -0.794], wrist: [-0.06, -0.22, 0.24], follow: [0.5, 0.5], roll: 0.65, turn: 0.7 };
    const taper = (() => {
      const y = TABLES.tops[0] + 0.245;
      const P = mkPerson('e4devf', TAPER.at[0], TAPER.at[1] + TAPER.back, Math.PI, { take: 'Idle_3', phase: 0.63, parent: dayOne, hidden: true, blobW: 0.8, blobD: 0.7 });
      P.htLate = true;                                                         // (her hands are held true after her arm is laid: taperTick)
      const g = stand('w3taper', 0, -40, 0, 0, { parent: dayOne, near: true }); g.visible = false;
      const gF = new THREE.PlaneGeometry(1, 1); gF.translate(0, 0.5, 0);
      const fl = new THREE.Mesh(gF, B({ map: tex(makeFlame(THREE, cnv)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, forceSinglePass: ONEPASS }));
      fl.renderOrder = 4; fl.visible = false; fl.frustumCulled = false; dayOne.add(fl); owned.push(fl);
      cast.taper = P; castBlock.taper = new THREE.Box3(new THREE.Vector3(0, 60, 0), new THREE.Vector3(0, 61, 0));
      /* two wicks of the front row (b_world2.js: every 0.33 m along z -10.09), and the taper held up between them (v26.1:
         it was drawn back 15 cm and up 20; with a taper this long that brought her hand to her shoulder, the elbow folded
         141 degrees and the wrist bent 74: measured, and moved out to where her arm holds it at rest) */
      return { P, g, fl, on: false, W: [[1.32, y, -10.09], [0.99, y, -10.09], [1.15, y + 0.12, -10.03]], tip: new THREE.Vector3(), hold: null };
    })();
    /* where the taper's tip is asked to be at a moment of her round (seconds), eased from stop to stop */
    const _tpA = [0, 0, 0];
    function taperAim(t) {
      const W = taper.W, u = ((t % TAPER.T) + TAPER.T) % TAPER.T;
      /* at the first wick 3 s; over to the second 1.5; there 3; drawn back 1.5; held back 2; down to the first 1.5 */
      const leg = (a, b, k, lift) => { const e = smo(c01(k)); _tpA[0] = lp(a[0], b[0], e); _tpA[1] = lp(a[1], b[1], e) + lift * Math.sin(Math.PI * e); _tpA[2] = lp(a[2], b[2], e); return _tpA; };
      if (u < 3) return leg(W[0], W[0], 0, 0);
      if (u < 4.5) return leg(W[0], W[1], (u - 3) / 1.5, 0.05);
      if (u < 7.5) return leg(W[1], W[1], 0, 0);
      if (u < 9) return leg(W[1], W[2], (u - 7.5) / 1.5, 0);
      if (u < 11) return leg(W[2], W[2], 0, 0);
      return leg(W[2], W[0], (u - 11) / 1.5, 0);
    }
    const _tpS = new THREE.Vector3(), _tpF = new THREE.Vector3(), _tpN = new THREE.Vector3(), _tpP = new THREE.Vector3(), _tpQ = new THREE.Quaternion(), _tpY = new THREE.Vector3(0, 1, 0), _tpC = new THREE.Vector3(),
          _tpT = new THREE.Vector3(), _tpW = new THREE.Vector3();
    const _tpR = new THREE.Vector3(), _tpU = new THREE.Vector3(), _tpB = new THREE.Vector3(), _tpPole = new THREE.Vector3(), _tpG = new THREE.Vector3(), _tpE = new THREE.Vector3(),
          _tpHf = new THREE.Vector3(), _tpHn = new THREE.Vector3(), _tpHa = new THREE.Vector3(), _tpHd = new THREE.Vector3(), _tpM = new THREE.Matrix4(), _tpM2 = new THREE.Matrix4(),
          _tpQ2 = new THREE.Quaternion(), _tpQ3 = new THREE.Quaternion(), _tpAim = new THREE.Vector3(), _tpD = new THREE.Vector3(), _tpQT = new THREE.Quaternion(), _tpQ4 = new THREE.Quaternion();
    /* her hand from her forearm's line: the fingers along it, bent ten degrees down at the wrist; the palm to her right (her
       middle: this is her left hand) and a little down, so the first finger and the thumb are on top (across, for a left
       hand, runs from the little finger to the first: armsOf); the taper out along the fingers, leaning by TAPER.slant
       toward the thumb (since v26.3 a negative lean: toward the little finger, down, as a held taper points to a wick
       below the hand) */
    function taperHand(fore, asIs) {
      if (asIs) _tpHf.copy(fore); else _tpHf.copy(fore).addScaledVector(_tpU, -0.18).normalize();
      _tpHn.copy(_tpR).addScaledVector(_tpU, -0.3); _tpHn.addScaledVector(_tpHf, -_tpHn.dot(_tpHf)).normalize();
      _tpHa.crossVectors(_tpHn, _tpHf).normalize();
      _tpHd.copy(_tpHf).addScaledVector(_tpHa, TAPER.slant).normalize();
    }
    function taperTick(t) {
      const T = taper, P = T.P;
      if (!T.on || !P.ready || !dayOne.visible) { if (P.ready) { P.group.rotation.y = Math.PI; handsTrue(P); } if (T.g.visible) { T.g.visible = false; T.fl.visible = false; } return; }
      const As = armsOf(P), a = As && As.L; if (!a) { handsTrue(P); return; }
      /* HOW SHE HOLDS IT, v26.1 (Chad, 12 Nov 2026: "The lady standing at the front of the altar lighting the candles have
         very weird distorted arms and hands while lighting the candle"). Photographed from her side, the old ask had her
         elbow solved by the shortest arc and her hand then turned to whatever the taper's line asked: the wrist folded
         back over the forearm and the taper ran through the hand at her waist. Now it is solved as a person holds a taper
         to a candle on a table before her, from the hand outward and in one pass (a first try moved the wrist by what the
         tip missed and solved again: the taper's half-metre lever swung the tip further each round, and her hand rose
         over her head):
         1. her wrist's RESTING PLACE is taken from her own shoulder (TAPER.wrist): the upper arm hanging, the forearm
            reaching forward level, the elbow near a right angle (a first try set the hand a fixed way back from each wick:
            the far wick, 0.4 m to her left, was then out of her reach, and the near one folded the wrist 54 degrees);
         2. the TAPER'S LINE is from that place to the wick; the hand is turned to carry it as a pen is held: the fingers
            along the line less the slant toward the thumb, the palm toward her middle and a little down, so the thumb
            and the first finger are on top;
         3. the WRIST is where that hand, so turned, puts the taper's tip on the wick; the arm is solved to it once,
            bending about its own measured hinge (armHinge; TAPER.hinge), the elbow down, a little out and back */
      /* (taperAim answers an array, read here as a point: copied as it was, v26.1's first build solved her arm from NaN and
         she stood with no left arm and no taper) */
      const Q = _tpAim.fromArray(taperAim(T.hold != null ? T.hold : t)), Lt = TAPER.len - TAPER.held + 0.012;
      /* SHE TURNS TOWARD THE WICK SHE LIGHTS (v26.3: reaching to the far wick, 0.51 m to her left, with her body square to
         the table, her arm went all but straight and her wrist bent 35 degrees toward the thumb: tools/probes/jointscan.mjs).
         A person lighting a row of candles turns her body to each: TAPER.turn of the way from square to facing the
         wick, on the day's clock, so a seek lands on the same turn; square again when she is not lighting */
      { let dY = Math.atan2(Q.x - P.group.position.x, Q.z - P.group.position.z) - Math.PI; while (dY > Math.PI) dY -= 2 * Math.PI; while (dY < -Math.PI) dY += 2 * Math.PI;
        P.group.rotation.y = Math.PI + TAPER.turn * dY; }
      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_tpQ);
      _tpR.set(-1, 0, 0).applyQuaternion(_tpQ); _tpU.set(0, 1, 0); _tpB.set(0, 0, 1).applyQuaternion(_tpQ);   // her right, up, her front
      _tpPole.copy(_tpU).multiplyScalar(-1).addScaledVector(_tpR, -0.15).addScaledVector(_tpB, 0.15).normalize();   // the elbow: down under the shoulder, a little out to her left and forward (v26.3)
      hingeOf(a, 1, TAPER.hinge);
      if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }   // (armsBack gives them back before the mixer: v11.5)
      /* 1. her wrist's resting place (and where the wick takes it: a wick off to her left turns the forearm that way, not
         the wrist; a raised one raises the hand. Measured on the first pass of this: the wick 0.35 m to her left bent the
         wrist 45 degrees sideways, the raised one 42 degrees up) */
      a.up.getWorldPosition(_tpS); _tpC.copy(Q).sub(_tpS);
      const side = _tpC.dot(_tpR) - TAPER.wrist[0], rise = Q.y - taper.W[0][1];
      _tpS.addScaledVector(_tpR, TAPER.wrist[0] + TAPER.follow[0] * side).addScaledVector(_tpU, TAPER.wrist[1] + TAPER.follow[1] * rise).addScaledVector(_tpB, TAPER.wrist[2]);
      /* 2. the taper's line, and the hand turned to carry it (the fingers' line found in three rounds: it leans off the
         taper by the slant, which is measured about the fingers themselves) */
      _tpD.copy(Q).sub(_tpS).normalize(); _tpHf.copy(_tpD);
      for (let it = 0; it < 3; it++) { taperHand(_tpHf, true); _tpHf.copy(_tpD).addScaledVector(_tpHa, -TAPER.slant).normalize(); }
      taperHand(_tpHf, true);
      /* 3. the wrist that puts the tip on the wick, and the arm to it */
      _tpG.copy(Q).addScaledVector(_tpHd, -Lt).addScaledVector(_tpHf, -a.palm * 0.85).addScaledVector(_tpHa, -0.02).addScaledVector(_tpHn, -0.012);
      armHinge(a, _tpG, _tpPole);
      /* the hand turned to it: its own measured axes (across, palm, fingers) onto the ones asked */
      _tpM.makeBasis(_tpHa, _tpHn, _tpHf); _tpM2.makeBasis(a.aL, a.nL, a.fL).transpose(); _tpM.multiply(_tpM2); _tpQ2.setFromRotationMatrix(_tpM);
      /* THE FOREARM TAKES ITS SHARE OF THE TURN (v26.3: Chad, 13 Nov 2026, "the candle lighter female's arm still looks thin
         and distorted and strange"). The hand's turn about the forearm itself was all laid at the wrist, so the skin of
         her forearm, which rides both, was wrung: photographed from her left and from before her, half a forearm's width
         and pinched at the elbow. A forearm turns along its length (the radius rolls round the ulna), so TAPER.roll of
         that turn is laid on the forearm, about its own line, and the wrist keeps the rest; the hand ends where it was
         asked to be. T.twist keeps the turn read, in degrees, for a probe */
      a.fore.getWorldPosition(_tpE); a.hand.getWorldPosition(_tpW); _tpW.sub(_tpE).normalize();
      a.hand.getWorldQuaternion(_tpQ3); _tpQ3.invert().premultiply(_tpQ2);                  // (the turn still to make, in the world)
      { const d = _tpQ3.x * _tpW.x + _tpQ3.y * _tpW.y + _tpQ3.z * _tpW.z; _tpQT.set(_tpW.x * d, _tpW.y * d, _tpW.z * d, _tpQ3.w);
        if (_tpQT.lengthSq() > 1e-12) { _tpQT.normalize(); T.twist = +(2 * Math.atan2(d, _tpQ3.w) * 180 / Math.PI).toFixed(1);
          _tpQ3.identity().slerp(_tpQT, TAPER.roll); a.fore.getWorldQuaternion(_tpQ4); _tpQ4.premultiply(_tpQ3);
          a.fore.parent.getWorldQuaternion(_tpQ3); a.fore.quaternion.copy(_tpQ3.invert().multiply(_tpQ4)); a.fore.updateWorldMatrix(false, true); } }
      a.hand.parent.getWorldQuaternion(_tpQ3); a.hand.quaternion.copy(_tpQ3.invert().multiply(_tpQ2)); a.hand.updateWorldMatrix(false, true);
      /* THE ANSWER: the taper lies where the hand came to be, between the thumb and the first finger */
      a.hand.getWorldPosition(_tpS); a.hand.getWorldQuaternion(_tpQ);
      _tpF.copy(a.fL).applyQuaternion(_tpQ).normalize(); _tpN.copy(a.nL).applyQuaternion(_tpQ).normalize(); _tpW.crossVectors(_tpN, _tpF);
      _tpT.copy(_tpF).addScaledVector(_tpW, TAPER.slant).normalize();
      _tpP.copy(_tpS).addScaledVector(_tpF, a.palm * 0.85).addScaledVector(_tpW, 0.02).addScaledVector(_tpN, 0.012);
      T.g.position.copy(_tpP).addScaledVector(_tpT, -TAPER.held); T.g.quaternion.setFromUnitVectors(_tpY, _tpT); T.g.visible = true;
      T.tip.copy(_tpP).addScaledVector(_tpT, Lt);
      curlFingers(P, 'L', 0.62);
      handsTrue(P);
      camera.getWorldPosition(_tpC);
      const fk = 0.84 + 0.11 * Math.sin(t * 9.1) + 0.05 * Math.sin(t * 23.7);
      T.fl.position.copy(T.tip); T.fl.rotation.set(0, Math.atan2(_tpC.x - T.tip.x, _tpC.z - T.tip.z), 0.06 * Math.sin(t * 2.3)); T.fl.scale.set(0.026 * (1.12 - 0.12 * fk), 0.062 * fk, 1); T.fl.visible = true;
    }

    /* ================================================================ THE CHILDREN
       (the plan's 4.1: "a full ground, children running"; 3.7: "children among them"; photographs 1 and 11: a small girl
       among the people in white.) Found unbuilt by the same audit. A girl of seven and a boy of five, made here end to
       end like every person (masters/v26.0/people; nobody in a photograph is copied). WHILE THE GROUND GATHERS (the
       `arrive` formation) they chase one another along one line across the open turf south of the rows, between two
       places where they stop for breath: beside Ton's table, inside the first frame he sees, and on the turf before the
       chief canopy. The first run comes IN, so they are seen running in play's first seconds. AT THE BLESSINGS (`bless`,
       `photo`) each stands by a grown person at a master's seat, as the photographs have them.
       A running child is not solid: each stops short of him, and of the other, and waits. Their state is a run's, so it
       is integrated on the wall clock while he plays (frozen under a panel), set again by every setFormation (reset()
       names one), and in a film of the gathering they are not drawn (a film is its own clock's: v6.4). */
    const KID = { gap: 0.7, V: 2.5, acc: 4.5, restW: 7.5, restE: 9.5, lag: 0.9, give: 1.25 };
    /* (each: where the child stands, and what it faces: the girl beside the man at the edge of the throng before
       Grandmaster Pho's bench, the boy beside the one who stands behind the kneelers at the west tent) */
    const KID_STAND = [(() => { const [x, z] = benchAt(-3.5, 3.45); return [x, z, PHO_AT[0], PHO_AT[1]]; })(), [-5.0, 0.15, -10.17, -0.95]];
    const kidPath = (() => {
      const pts = [[-4.15, 7.3], [-1.6, 6.95], [0.6, 7.6], [1.25, 9.4], [0.3, 11.1]], out = [], N = 14;
      const cr = (p0, p1, p2, p3, t) => 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
      for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b0 = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)];
        for (let k = 0; k < N; k++) out.push([cr(a[0], b0[0], c[0], d[0], k / N), cr(a[1], b0[1], c[1], d[1], k / N), 0]); }
      out.push([pts[pts.length - 1][0], pts[pts.length - 1][1], 0]);
      let L = 0; for (let i = 1; i < out.length; i++) { L += Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]); out[i][2] = L; }
      return { pts: out, L };
    })();
    /* the place s metres along it, and the way it runs there (west to east) */
    function kidAt(s, o) {
      const A = kidPath.pts; s = Math.max(0, Math.min(kidPath.L, s)); let i = 1; while (i < A.length - 1 && A[i][2] < s) i++;
      const a = A[i - 1], b0 = A[i], dl = Math.max(1e-6, b0[2] - a[2]), k = (s - a[2]) / dl;
      o.x = lp(a[0], b0[0], k); o.z = lp(a[1], b0[1], k); o.hx = (b0[0] - a[0]) / dl; o.hz = (b0[1] - a[1]) / dl; return o;
    }
    const kids = [['e4girl', 0.3, 'Run_02'], ['e4boy', 0.71, 'Run_03']].map(([key, phase, run], i) => {
      const P = mkPerson(key, 0, 0, 0, { take: 'Idle_3', phase, parent: dayOne, hidden: true, blobW: 0.55, blobD: 0.5, lodK: 0.66, pace: true });
      P.noBlock = true; cast[i ? 'boy' : 'girl'] = P; castBlock[i ? 'boy' : 'girl'] = new THREE.Box3(new THREE.Vector3(0, 60, 0), new THREE.Vector3(0, 61, 0));
      return { P, i, s: 0, v: 0, to: 0, wait: 0, run, moving: false, ry: 0, looks: false };
    });
    const kidsDir = { ph: '', t: 0, hold: false, toss: null, stops: 0 };
    const _ko = { x: 0, z: 0, hx: 0, hz: 1 }, _ko2 = { x: 0, z: 0, hx: 0, hz: 1 };
    function kidsForm(name) {
      const run = name === 'arrive';
      kidsDir.ph = run ? 'runW' : ''; kidsDir.t = 0; kidsDir.hold = false; kidsDir.toss = null; kidsDir.stops = 0; kidsDir.follow = null;
      for (const K of kids) { const P = K.P; K.v = 0; K.moving = false; K.looks = false; P.noBlock = run; P.rate = 1;
        whenReady(P, () => { gaze(P, null); rest(P, 0); });
        if (run) { K.s = Math.min(kidPath.L, kidPath.L * 0.62 + K.i * 1.5); K.to = K.i * KID.gap; K.wait = 0.15 + K.i * 0.35;
          kidAt(K.s, _ko); K.ry = Math.atan2(-_ko.hx, -_ko.hz); put(P, _ko.x, _ko.z, K.ry); }
        else { const [x, z, tx, tz] = KID_STAND[K.i]; K.ry = faceTo(x, z, tx, tz); put(P, x, z, K.ry); } }
    }
    function kidsTick(wdt, st) {
      const D = kidsDir; if (!D.ph || !dayOne.visible) return;
      if (D.follow) { kidsFollowTick(wdt, st); return; }
      /* (not drawn in a film of the gathering; held as they are under a panel, their running stopped with them) */
      const drawn = st !== 'cine';
      for (const K of kids) { const P = K.P; if (P.ready && P.group.visible !== drawn) { P.group.visible = drawn; P.hidden = !drawn; } }
      if (st !== 'play') { for (const K of kids) if (K.moving) K.P.rate = 0; return; }
      D.t += wdt;
      const running = D.ph === 'runW' || D.ph === 'runE', dir = D.ph === 'runE' ? 1 : -1;
      let there = true;
      for (const K of kids) {
        const P = K.P; if (!P.ready) { there = false; continue; }
        const O = kids[1 - K.i]; let want = 0;
        kidAt(K.s, _ko);
        const px = yaw.position.x - _ko.x, pz = yaw.position.z - _ko.z, pd = Math.hypot(px, pz);
        if (running) { const left = Math.abs(K.to - K.s);
          if (K.wait > 0) K.wait -= wdt;
          else if (left > 0.02) { want = Math.min(KID.V, Math.sqrt(2 * KID.acc * left));
            /* he is in the way, or the other child is: slower, then stopped short, and waiting */
            if ((px * _ko.hx + pz * _ko.hz) * dir > -0.2 && pd < KID.give + 0.75) want *= c01((pd - KID.give) / 0.75);
            const ds = (O.s - K.s) * dir; if (ds > 0 && ds < 1.05) want *= c01((ds - 0.55) / 0.5); }
          if (left > 0.05) there = false; }
        K.v = want > K.v ? Math.min(want, K.v + KID.acc * wdt) : Math.max(want, K.v - KID.acc * 1.6 * wdt);
        if (K.v > 0) { K.s += dir * Math.min(K.v * wdt, Math.abs(K.to - K.s)); kidAt(K.s, _ko); }
        const mv = K.v > 0.35;
        if (mv !== K.moving) { K.moving = mv; take(P, mv ? K.run : 'Idle_3', mv ? 0.18 : 0.3); if (!mv) P.rate = 1; }
        /* (the run's own rate from the ground covered: v7.1) */
        if (K.moving) P.rate = Math.max(0.6, Math.min(1.3, K.v / ((P.pace && P.pace[K.run]) || KID.V)));
        /* running, a child faces the way it runs; stopped, it turns to the other child; and it looks at a grown man who comes near */
        let ry = K.ry;
        if (K.v > 0.05) ry = Math.atan2(_ko.hx * dir, _ko.hz * dir);
        else if (Math.abs(O.s - K.s) > 0.2) { kidAt(O.s, _ko2); ry = Math.atan2(_ko2.x - _ko.x, _ko2.z - _ko.z); }
        const dq = Math.atan2(Math.sin(ry - K.ry), Math.cos(ry - K.ry)); K.ry += Math.max(-7 * wdt, Math.min(7 * wdt, dq));
        P.group.position.set(_ko.x, 0, _ko.z); P.group.rotation.y = K.ry;
        const looks = !K.moving && pd < 3.2;
        if (looks !== K.looks) { K.looks = looks; gaze(P, looks ? 'lens' : null, { reach: 0.9, secs: 0.7 }); }
      }
      if (running && (there || D.t > 14)) { D.ph = D.ph === 'runW' ? 'restW' : 'restE'; D.t = 0;
        /* AT EVERY STOP THEY PLAY WITH THE PETALS (Chad, 12 Nov 2026: "The kids only play with the flowers once, and never
           again. I want the kids to play the flowers more often as they loop running around. It should happen more than
           once, and keep looping it every cycle"): a second after they stop, one jumps for joy and throws a handful up over
           the other, and the other answers a moment later; who throws first changes from stop to stop (d_play.js kidThrow).
           Not when they have come to watch him with Ton (kidsCall holds them: the girl's own throw is that stop's) */
        D.stops++; const a = D.stops % 2, b = 1 - a;
        D.toss = D.hold ? null : [{ i: a, at: 1.0 }, { i: b, at: 2.7 }]; }
      else if (!running && D.toss && D.toss.length && !D.hold && D.t >= D.toss[0].at) {
        const T0 = D.toss.shift(); kidThrow(kids[T0.i], kids[1 - T0.i]); }
      else if (!running && !D.hold && D.t > (D.ph === 'restW' ? KID.restW : KID.restE)) {
        const east = D.ph === 'restW'; D.ph = east ? 'runE' : 'runW'; D.t = 0;
        /* whoever stands further along goes first; the other gives chase a moment later */
        const order = kids.slice().sort((p, q) => east ? q.s - p.s : p.s - q.s);
        order[0].to = east ? kidPath.L : 0; order[0].wait = 0;
        order[1].to = east ? kidPath.L - KID.gap : KID.gap; order[1].wait = KID.lag; }
    }
    /* (v26.12, Chad, 14 Nov 2026, asked whether the children should throw a second handful as he reaches the offering
       tables: "Add a second") THE CHILDREN FOLLOW HIM TO THE TABLES: once the bai sri is in his hands (`baisri`) the two
       leave their chase and run after him along the very way he walks (a trail of where he has been: they go only where he
       went, so through nobody), the girl FOLLOW.girl metres behind him along it and the boy FOLLOW.boy, stopping there
       when he stops and turning to him; at the tables they throw their handfuls over him as he raises his bai sri
       (d_play.js kidsTables), and after his bow they are back on their chase while his eyes are on the tables (a change
       no shot sees: v24.12). Their state is a run's: begun by kidsFollow, cleared by every setFormation (kidsForm) */
    const FOLLOW = { girl: 1.7, boy: 2.5, crumb: 0.25, V: 2.6 };
    function kidsFollow(on) {
      const D = kidsDir;
      if (!on) { D.follow = null; return; }
      if (formNow !== 'arrive' || !D.ph) return;
      D.follow = { crumbs: [[yaw.position.x, yaw.position.z]] }; D.hold = true; D.toss = null;
      for (const K of kids) { K.ft = null; K.fs = 0; K.v = 0; }
    }
    function kidsFollowTick(wdt, st) {
      const F = kidsDir.follow, drawn = st !== 'cine';
      for (const K of kids) { const P = K.P; if (P.ready && P.group.visible !== drawn) { P.group.visible = drawn; P.hidden = !drawn; } }
      if (st !== 'play') { for (const K of kids) if (K.moving) K.P.rate = 0; return; }
      /* his trail: a crumb each FOLLOW.crumb metres he moves, given to both children's own trails (each begins where that
         child stood when he set off) */
      const hx = yaw.position.x, hz = yaw.position.z, last = F.crumbs[F.crumbs.length - 1];
      const crumb = Math.hypot(hx - last[0], hz - last[1]) >= FOLLOW.crumb;
      if (crumb) F.crumbs.push([hx, hz]);
      for (const K of kids) {
        const P = K.P; if (!P.ready) continue;
        if (!K.ft) { const g = P.group.position; K.ft = { pts: [[g.x, g.z]], L: [0] }; K.fs = 0; }
        const T = K.ft;
        if (crumb) { const q0 = T.pts[T.pts.length - 1]; T.pts.push([hx, hz]); T.L.push(T.L[T.L.length - 1] + Math.hypot(hx - q0[0], hz - q0[1])); }
        const n = T.pts.length, q = T.pts[n - 1], end = T.L[n - 1] + Math.hypot(hx - q[0], hz - q[1]);
        const want = Math.max(K.fs, end - (K.i ? FOLLOW.boy : FOLLOW.girl)), left = want - K.fs;
        const v = left > 0.02 ? Math.min(FOLLOW.V, Math.sqrt(2 * KID.acc * left)) : 0;
        K.v = v > K.v ? Math.min(v, K.v + KID.acc * wdt) : Math.max(v, K.v - KID.acc * 1.6 * wdt);
        K.fs = Math.min(want, K.fs + K.v * wdt);
        /* where that is along the trail (past its last crumb, on the way to him) and the way it runs there */
        let x, z, dx = 0, dz = 1;
        if (K.fs >= T.L[n - 1]) { const d = Math.max(1e-6, end - T.L[n - 1]), k = Math.min(1, (K.fs - T.L[n - 1]) / d);
          x = lp(q[0], hx, k); z = lp(q[1], hz, k); dx = (hx - q[0]) / d; dz = (hz - q[1]) / d; }
        else { let i = 1; while (i < n - 1 && T.L[i] < K.fs) i++;
          const a = T.pts[i - 1], b0 = T.pts[i], dl = Math.max(1e-6, T.L[i] - T.L[i - 1]), k = (K.fs - T.L[i - 1]) / dl;
          x = lp(a[0], b0[0], k); z = lp(a[1], b0[1], k); dx = (b0[0] - a[0]) / dl; dz = (b0[1] - a[1]) / dl; }
        const mv = K.v > 0.35;
        if (mv !== K.moving) { K.moving = mv; take(P, mv ? K.run : 'Idle_3', mv ? 0.18 : 0.3); if (!mv) P.rate = 1; }
        if (K.moving) P.rate = Math.max(0.6, Math.min(1.3, K.v / ((P.pace && P.pace[K.run]) || KID.V)));
        /* running, a child faces the way it runs; stopped, it turns to him */
        const ry = K.v > 0.05 ? Math.atan2(dx, dz) : Math.atan2(hx - x, hz - z);
        const dq = Math.atan2(Math.sin(ry - K.ry), Math.cos(ry - K.ry)); K.ry += Math.max(-7 * wdt, Math.min(7 * wdt, dq));
        P.group.position.set(x, 0, z); P.group.rotation.y = K.ry;
        const looks = !K.moving && Math.hypot(hx - x, hz - z) < 3.2;
        if (looks !== K.looks) { K.looks = looks; gaze(P, looks ? 'lens' : null, { reach: 0.9, secs: 0.7 }); }
      }
    }
    /* THE CHILDREN COME TO SEE (the plan's §3.7, picture 2: "a handful of petals thrown beside him (play)"). When he
       speaks to Ton they run to their place by Ton's table, wherever their chase has them, and stay there while the two
       men talk (children watch a stranger being given something); when the bai sri is in his hands the girl jumps for
       joy and throws up a handful of the petals that lie everywhere (d_play.js kidsToss, which owns the clock and the
       sound). Then their chase goes on. */
    function kidsCall() {
      const D = kidsDir; if (formNow !== 'arrive' || !D.ph) return;
      D.hold = true; D.toss = null;
      if (D.ph === 'restW') { D.t = 0; return; }
      if (D.ph === 'runW') return;                                               // (already on their way there)
      D.ph = 'runW'; D.t = 0;
      const order = kids.slice().sort((p, q) => p.s - q.s);
      order[0].to = 0; order[0].wait = 0; order[1].to = KID.gap; order[1].wait = KID.lag;
    }

    /* ================================================================ THE DANCERS ON THE GROUND
       THEY LOOP (Chad, 12 Nov 2026: "can you make the dancers dance more often in a looping manner going/dancing from
       one end of the venue, then dancing to the other end, then repeat and loop, during the gameplay sequence. The real
       full dance happens in the cutscene, while this looping walk dance is just like a simple walk and dance at the same
       time, looping for more visual flair."). This is the later word on the dancers in play, and it replaces what the
       release's closing pass built from the plan's §3.7 (a file that set off as the bai sri came into his hands,
       stood at his way until he came up past the first tent, crossed once and waited before the masters' tent).
       All of day one's play the six go up and down the open band between the rows in three pairs, in their WALK-DANCE
       (c_cast.js: a walk with the arms out and rising and falling in turn, written for them), from the east end of the
       band to the west end, where each turns about by way of the offering tables, stands a breath, and comes back; and
       again. The film's dance is its own stretch, on its own cut:
         `loop`   while the ground gathers and through his respects (the formation `arrive`), and again at the blessings
                  (`bless`: a shorter band, short of those who kneel before the west tent);
         `still`  for the homage: when the chant begins they stop where they are, turn to the offering tables and
                  stand, as the whole ground does (dancersStill);
         `dance`  the film's dance, on their dance places (the film poses the drivers and shows the group itself);
         `home`   any other ground of day one (the photograph): resting in three pairs by the monks' tent.
       Which of these it is on a Continue is read from the formation (dancersForm), never stored: a loop begins at the
       band's east end. A file is one thing: if he steps into its way the whole of it stops and waits for him, and goes
       on when he is clear (so nobody walks through anybody, and each column is solid wherever she is). The two drivers
       walk on the spot and the members travel (c_cast.js WALKS), each driver's rate from the ground the file covers
       (v7.1); pairs are one of each body, the two bodies half a stride apart so no pair steps together. A walking
       dancer is turned by her take's own heading, so her steps fall along the file's line (eased in and out with the
       take: standing, she faces the way she stands). On the ground all six are worn the same way round (a troupe's
       shawls lie on the same shoulder; the film's dance mirrors every other one, as it did). */
    const DWALK = { z: -0.75, lat: 0.42, gap: 1.25, x0: 2.2, x1: { arrive: -7.0, bless: -3.9 }, rate: 0.72, halt: 1.15, up: 0.6, down: 1.6, take: 'walkdance',
                    turn: 1.5, rest: 0.9, first: 1.2 };
    const DHOME = [[7.35, 1.05], [8.15, 1.0], [7.3, 1.95], [8.2, 2.0], [7.75, 2.85], [8.55, 2.8]];
    /* (d: how far the file has come from the band's east end; dir: +1 going west, -1 coming back; at: 'walk', or 'turn'
       at an end, t seconds into it) */
    const dancersDir = { ph: 'loop', d: 0, dir: 1, at: 'turn', t: 0, v: 0, walking: false, clear: 0, n: 0, wk: 0, laps: 0 };
    const danceBlock = dancers.m.map(() => new THREE.Box3(new THREE.Vector3(0, 60, 0), new THREE.Vector3(0, 61, 0)));
    const dancerSpot = (i, d) => { const pair = i >> 1, side = i & 1 ? 1 : -1; return [DWALK.x0 + pair * DWALK.gap - d, DWALK.z + side * DWALK.lat]; };
    const dLen = () => DWALK.x0 - (formNow === 'bless' ? DWALK.x1.bless : DWALK.x1.arrive);
    const NORTH = Math.PI, facing = (dir) => (dir > 0 ? -Math.PI / 2 : Math.PI / 2);     // (a body at 0 faces +z: west is -90 degrees, the tables' way 180)
    function dancersPlace() {
      /* (their columns stand wherever day one is the ground, shown or put away for a film; never on the next morning) */
      const D = dancersDir, on = dayOne.visible, r = 0.3;
      dancers.m.forEach((M0, i) => { let x, z, ry;
        if (D.ph === 'dance') { [x, z] = dancers.at[i]; ry = dancers.ry; }
        else if (D.ph === 'home') { [x, z] = DHOME[i]; const o = DHOME[i ^ 1]; ry = faceTo(x, z, o[0], o[1]) + (i & 1 ? 0.25 : -0.2); }
        else { [x, z] = dancerSpot(i, D.d); ry = D.ph === 'still' ? NORTH : facing(D.dir); }
        M0.group.position.set(x, 0, z); M0.group.rotation.y = ry; M0.lvNow = -1;
        M0.group.scale.x = D.ph === 'dance' && M0.o.mirror ? -M0.s : M0.s;
        danceBlock[i].min.set(x - r, on && D.ph !== 'dance' ? 0 : 60, z - r); danceBlock[i].max.set(x + r, on && D.ph !== 'dance' ? 1.5 : 61, z + r); });
    }
    /* where they are for this formation: on a ground they loop on, at the band's east end and about to set off west */
    function dancersForm(name = formNow) {
      const D = dancersDir; D.v = 0; D.clear = 0; D.walking = false; D.wk = 0; D.n++;
      D.ph = name === 'arrive' || name === 'bless' ? 'loop' : 'home';
      D.d = 0; D.dir = 1; D.at = 'turn'; D.t = DWALK.turn + DWALK.rest - DWALK.first; D.laps = 0;   // (they stand a moment, then set off)
      for (const Dr of [dancers.A, dancers.B]) { Dr.rate = 1; rest(Dr, 0); }
      for (const M0 of dancers.m) M0.turn = null;
      dancersPlace();
    }
    /* the film's dance: on their dance places (the film poses the drivers and shows the group itself) */
    function dancersDance() { const D = dancersDir; D.ph = 'dance'; D.v = 0; D.walking = false; D.wk = 0; for (const M0 of dancers.m) M0.turn = null; dancersPlace(); }
    /* THE HOMAGE: they stop where they are and turn to the offering tables (d_play.js, as the chant begins) */
    function dancersStill() {
      const D = dancersDir; if (D.ph !== 'loop') return;
      D.ph = 'still'; D.v = 0; D.wk = 0;
      if (D.walking) { D.walking = false; for (const Dr of [dancers.A, dancers.B]) { Dr.rate = 1; rest(Dr, 0.6); } }
      for (const M0 of dancers.m) M0.turn = { from: M0.group.rotation.y, to: NORTH, t: 0, secs: 1.3 };
    }
    function dancersTick(wdt, st) {
      const D = dancersDir;
      if (st === 'cine') return;                                                 // (a film shows or hides them itself: y_stage.js)
      const show = dayOne.visible;
      /* (shown, and solid, exactly while day one is the ground: a film puts the group away without telling this, and the
         night between changes the day inside a film, so what was last done is kept here and not read off the group) */
      if (danceG.visible !== show || D.shown !== show) { D.shown = show; danceG.visible = show; dancers.A.idle = dancers.B.idle = !show; dancersPlace(); }
      if (!show || st !== 'play') { if (D.walking) { dancers.A.rate = 0; dancers.B.rate = 0; } return; }
      if (D.ph === 'dance') dancersForm();                                       // (the film is over and nothing has said where they are: where the formation has them)
      if (D.ph !== 'loop') return;
      const A = dancers.A, B2 = dancers.B; if (!A.ready || !B2.ready) return;
      /* (a probe's still: tools/probes/e4c3beats.mjs holds the file in mid-step to photograph a walk on a box that draws a
         frame a second; never set in play) */
      if (D.freeze) { A.rate = 0; B2.rate = 0; return; }
      const TK = DWALK.take, L = dLen(), r = 0.3;
      /* (each body's own pace over the ground and the way its walk goes from its own front: c_cast.js `pace`. The file
         goes at the slower body's pace, slowed to a dance's, and each take is slowed to the file, so both walk with
         their feet planted) */
      const pA = (A.pace && A.pace[TK]) || 0.9, pB = (B2.pace && B2.pace[TK]) || 0.9, V = Math.min(pA, pB) * DWALK.rate;
      const hOf = (Dr) => (Dr.heading && Dr.heading[TK] != null ? Dr.heading[TK] : 0);
      if (D.at === 'turn') {
        /* at an end: stopped, each turns about (by way of the offering tables), they stand a breath, and set off again */
        D.t += wdt;
        if (D.t >= DWALK.turn + DWALK.rest) { D.at = 'walk'; D.clear = 1; }
      } else {
        /* is he in their way? within reach of any of them, or just ahead of the two who lead */
        let near = false; const px = yaw.position.x, pz = yaw.position.z, lead = D.dir > 0 ? 0 : dancers.m.length - 2;
        for (let i = 0; i < dancers.m.length && !near; i++) { const [x, z] = dancerSpot(i, D.d); if (Math.hypot(px - x, pz - z) < DWALK.halt) near = true; }
        { const [lx] = dancerSpot(lead, D.d); if (Math.hypot(px - (lx - D.dir * 0.75), pz - DWALK.z) < 1.0) near = true; }
        D.clear = near ? 0 : D.clear + wdt;
        /* (they slow into the end of the band: no faster than a stop from there asks) */
        const left = D.dir > 0 ? L - D.d : D.d, cap = Math.sqrt(Math.max(0, 2 * DWALK.down * 0.5 * left)) + 0.04;
        const want = near ? 0 : (D.v < 0.01 && D.clear < 0.4 ? 0 : Math.min(V, cap));   // (stopped for him, they wait a moment after he is clear)
        D.v = want > D.v ? Math.min(want, D.v + DWALK.up * wdt) : Math.max(want, D.v - DWALK.down * wdt);
        D.d = Math.max(0, Math.min(L, D.d + D.dir * D.v * wdt));
        if ((D.dir > 0 ? L - D.d : D.d) < 1e-3) {                                // the end of the band: they stop, and turn about
          D.v = 0; D.at = 'turn'; D.t = 0; D.laps++;
          dancers.m.forEach((M0) => { M0.turn = { from: M0.group.rotation.y, dq: -D.dir * Math.PI, t: 0, secs: DWALK.turn }; });
          D.dir = -D.dir; }
      }
      const mv = D.at === 'walk' && D.v > 0.08;
      if (mv !== D.walking) { D.walking = mv;
        if (mv) { take(A, TK, 0.5, true); take(B2, TK, 0.5, true); if (B2.acts[TK]) B2.acts[TK].time = B2.acts[TK].getClip().duration * 0.5; }
        else { A.rate = 1; B2.rate = 1; rest(A, 0.5); rest(B2, 0.5); } }
      if (D.walking) { A.rate = Math.max(0.35, Math.min(1.2, D.v / pA)); B2.rate = Math.max(0.35, Math.min(1.2, D.v / pB)); }
      D.wk = D.walking ? Math.min(1, D.wk + wdt / 0.5) : Math.max(0, D.wk - wdt / 0.5);
      /* (a body is turned so that its WALK goes along the band, not its front: by the take's own heading, eased in with the take) */
      const wkS = D.wk * D.wk * (3 - 2 * D.wk);
      dancers.m.forEach((M0, i) => { const [x, z] = dancerSpot(i, D.d); M0.group.position.set(x, 0, z); if (D.at === 'walk' && !M0.turn) M0.group.rotation.y = facing(D.dir) - hOf(M0.D) * wkS;
        danceBlock[i].min.set(x - r, 0, z - r); danceBlock[i].max.set(x + r, 1.5, z + r); });
    }
    /* (a turn, eased: about at an end of the band (`dq`, the way round given), or to a facing by the shorter way (`to`);
       apart from the walk's own tick so it runs on after the state has changed) */
    function dancersTurn(wdt) {
      for (const M0 of dancers.m) { const T = M0.turn; if (!T) continue; T.t = Math.min(1, T.t + wdt / (T.secs || 0.9));
        const k = T.t * T.t * (3 - 2 * T.t), dq = T.dq != null ? T.dq : Math.atan2(Math.sin(T.to - T.from), Math.cos(T.to - T.from));
        M0.group.rotation.y = T.from + dq * k; if (T.t >= 1) M0.turn = null; }
    }

    /* WHO OF THESE IS THERE: the woman with the taper only while the ground gathers; the children all of day one (in
       their chase, kidsTick draws them); none on any other day. Each one's own flag is set (a hidden person is not
       run, and castSolid stands a column only under one who is drawn: the children's only while they stand still) */
    function extrasLive() {
      const one = dayOne.visible, tp = one && formNow === 'arrive';
      taper.on = tp; taper.P.hidden = !tp; if (taper.P.ready) taper.P.group.visible = tp;
      if (!tp) { taper.g.visible = false; taper.fl.visible = false; }
      for (const K of kids) { if (one && kidsDir.ph) continue; K.P.hidden = !one; if (K.P.ready) K.P.group.visible = one; }
      castSolid();
    }
    whenReady(taper.P, (P) => { gaze(P, taper.W[0], { reach: 0.6, secs: 0.01, down: 0 }); extrasLive(); });
    for (const K of kids) whenReady(K.P, extrasLive);
    kidsForm('arrive'); dancersForm('arrive');

    /* ================================================================ WHAT THE PLAY MOVES, AND ITS EFFECTS (the plan's §3.7)
       His bai sri (one thing all day: on Ton's table, in Ton's hands, in his own, on the mat before him, beside him on
       the carpet the next morning); the young man's; the place to kneel; a handful of petals thrown; the gold that is
       Grandmaster Pho's alone; the morning's ground mist. Everything here is built hidden, so the curtain warms it
       (v14.15), and every motion is a function of a clock it is handed (wall time in play, the film's in a film). */

    /* ---- THE BAI SRI. In the world it is the model at the size the tables wear it. IN HIS HANDS it is drawn in the
       hands' own pass, where a thing 51 cm tall at a carrying distance would fill a phone from edge to edge: it is drawn
       at BAI.hand of the model, which on a phone's frame is what a thing that size looks like held before the chest.
       HIS HANDS ARE UNDER THE FRAME'S FOOT, as they are in the photograph of one held up (7: the hands at its bowl, the
       picture cut at the wrists) and as his own would be to his own eyes (a bowl raised before the face hides the
       hands that hold it). Six ways of drawing two hands on its bowl were photographed on a phone and a desktop and
       refused: the rig's fingers cannot wrap a bowl, and an arm that points at the lens fills the screen. Chad's own
       ruling for a thing a hand cannot be made to grip is the same (v23.0: "just have the bottle animate itself"). So:
       carried, only the top of its cone stands in the frame's foot; raised, its ring of marigolds and the rim of its
       bowl. One size wherever one shot follows another is kept by never showing the two in one picture: it goes down
       under the frame's foot, and stands on the mat on the next look (v25.4).
       Each place is where its BASE stands in the hands' own frame (metres: +x right, +y up, -z ahead). */
    const BAI = { s: 0.85, hand: 0.55, yaw: 0.5, carry: [0, -0.4, -0.46], raise: [0, -0.305, -0.49], high: [0, -0.262, -0.4], down: [0, -0.62, -0.46] };
    const TON_BAI = stageList.tonBai;                                              // its place on Ton's table (b_world2.js keeps the corner by Ton free for it)
    const myBai = stand('w3baisri', TON_BAI.x, TON_BAI.y, TON_BAI.z, TON_BAI.ry, { s: BAI.s, moves: true });
    const ymBai = stand('w3baisri', 0, 0, 0, 0.6, { s: BAI.s, moves: true }); ymBai.visible = false;
    /* WHAT THOSE WHO WAIT HAVE BROUGHT (endings B and C): a small bai sri on its brass tray each, carried in both hands.
       The tray's foot is 0.19 m in radius as the model is made (tools/probes/bands.mjs), drawn here at WAIT_TRAY.s */
    const WAIT_TRAY = { s: 0.8, r: 0.19 * 0.8 };
    const waitBai = [0, 1, 2, 3].map(() => { const g = stand('w3smallbaisri', 0, 0, 0, 0, { s: WAIT_TRAY.s, moves: true }); g.visible = false; return g; });
    const handBaiHolder = new THREE.Group();                                       // (never in a scene: where the hands' copy waits when nobody holds it)
    const handBai = stand('w3baisri', 0, 0, 0, 0, { s: BAI.hand, near: true, parent: handBaiHolder });
    const baiPut = (g, x, y, z, ry) => { g.position.set(x, y, z); if (ry != null) g.rotation.y = ry; g.visible = true; };
    /* a bai sri stood on a person's two hands (the bowl's foot between the palms): where the hands are this frame */
    const _bhm = new THREE.Vector3();
    function baiOnHands(g, P, dy = -0.04) { const m = handsMid(P, _bhm); if (!m) return false; g.position.set(m.x, m.y + dy, m.z); g.visible = true; return true; }

    /* ---- THE PLACE TO KNEEL: a soft ring on the ground, breathing (white: gold is one man's) */
    const zone = (() => {
      const g = new THREE.Group(); g.visible = false; world.add(g);
      const flatM = (geo, o) => { const m = new THREE.Mesh(geo, B(Object.assign({ color: 0xffffff, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: ONEPASS }, o))); m.rotation.x = -Math.PI / 2; m.renderOrder = 3; g.add(m); return m; };
      const disc = flatM(new THREE.CircleGeometry(0.4, 32), { opacity: 0.18 });
      const ring = flatM(new THREE.RingGeometry(0.36, 0.43, 40), { opacity: 0.85 }); ring.position.y = 0.003;
      const wave = flatM(new THREE.RingGeometry(0.38, 0.43, 40), { opacity: 0.7 }); wave.position.y = 0.005;
      return { g, disc, ring, wave };
    })();
    function zoneAt(p) { if (!p) { zone.g.visible = false; return; } zone.g.position.set(p.x, hallGround(p.x, p.z) + 0.03, p.z); zone.g.visible = true; }
    function zoneTick(now) {
      if (!zone.g.visible) return;
      const k = (now % 2) / 2;
      zone.wave.scale.setScalar(1 + k * 0.9); zone.wave.material.opacity = 0.7 * (1 - k);
      zone.ring.material.opacity = 0.62 + 0.26 * Math.sin(now * 3.1); zone.disc.material.opacity = 0.15 + 0.07 * Math.sin(now * 3.1);
    }

    /* ---- A HANDFUL OF PETALS, THROWN. One small cluster of petals drawn many times (the ground's own petal and its
       material, so no new program is compiled on screen: v15.1). Each rises from the hand, is slowed by the air, and
       flutters down to where it will lie; where it is at any age is a pure function of that age, so a film can slow a
       throw or seek through it, and play runs it on the wall clock. When it has all landed it lies there until the
       ground is reset or the day changes. */
    /* (a petal in the AIR is one petal, at its real size: the ground's cluster of sixteen, thrown past a close lens,
       was a bunch of yellow blades a hand long: photographed in the film of the festival, and refused) */
    const petalAirMat = M({ color: 0xffffff, roughness: 0.75, alphaTest: 0.45, side: THREE.DoubleSide, map: tex(makePetal(THREE, cnv)) });
    const BURSTS = 4, BURST_N = LOW ? 110 : 170;
    const bursts = [];
    { const g0 = new THREE.PlaneGeometry(1, 1);
      for (let b = 0; b < BURSTS; b++) { const im = new THREE.InstancedMesh(g0, petalAirMat, BURST_N); im.frustumCulled = false; im.visible = false; im.count = BURST_N;
        const col = new THREE.Color(); for (let i = 0; i < BURST_N; i++) { im.setMatrixAt(i, _wm.makeScale(0, 0, 0)); im.setColorAt(i, col.setRGB(1, 1, 1)); }
        im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; world.add(im); owned.push(im);
        bursts.push({ im, on: false, t0: 0, P: [], end: 0 }); } }
    /* (v26.1: THE CHILDREN'S OWN HANDFULS, a pool of their own so their throws at every stop of their chase never take a
       master's handful off the carpet. Each is a third of a master's; what they throw lies on the turf a while and sinks
       into it (`sink`), so the pool is never taken back from a handful still to be seen) */
    const KIDB = 6, KID_N = 48, kidPool = [];
    { const g0 = new THREE.PlaneGeometry(1, 1);
      for (let b = 0; b < KIDB; b++) { const im = new THREE.InstancedMesh(g0, petalAirMat, KID_N); im.frustumCulled = false; im.visible = false; im.count = KID_N;
        const col = new THREE.Color(); for (let i = 0; i < KID_N; i++) { im.setMatrixAt(i, _wm.makeScale(0, 0, 0)); im.setColorAt(i, col.setRGB(1, 1, 1)); }
        im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; world.add(im); owned.push(im);
        kidPool.push({ im, on: false, t0: 0, P: [], end: 0, n: KID_N }); } }
    let kidNext = 0;
    const _ptq = new THREE.Quaternion(), _pte = new THREE.Euler(), _ptp = new THREE.Vector3(), _pts = new THREE.Vector3(), _ptq2 = new THREE.Quaternion();
    const FLAT_Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    let burstNext = 0;
    const PETAL_SINK = 3;                                                     // (how long a child's petal takes to go into the turf)
    /* thrown from `from` [x, y, z] so that it falls round `to` [x, z] (`r`: how wide it lands; `s`: a petal's length, 3.4 cm
       unless said: a little over life, so a throw reads across the turf; a close lens asks for less); t0 on the clock it is run on.
       `n`: how many petals of the handful there are (a child's is a third of a master's); the rest of the mesh's copies are
       never shown. Unsaid, every copy is thrown and each lands where it always did */
    function petalBurst(from, to, t0, o = {}) {
      const kid = o.pool === kidPool, CAP = kid ? KID_N : BURST_N;
      const Bu = kid ? kidPool[kidNext++ % KIDB] : bursts[burstNext++ % BURSTS], rnd = rng(o.seed || (7001 + burstNext * 131)), r = o.r != null ? o.r : 0.55, yg = o.ground != null ? o.ground : 0.014, col = new THREE.Color();
      const nShown = o.n != null ? Math.min(CAP, o.n) : CAP;
      Bu.P.length = 0; Bu.t0 = t0; Bu.on = true; Bu.end = 0; Bu.im.visible = true; Bu.sink = o.sink || 0;
      for (let i = 0; i < CAP; i++) {
        if (i >= nShown) { Bu.P.push({ late: Infinity, land: 0 }); continue; }
        const an = rnd() * 6.283, d = r * Math.sqrt(rnd()), tx = to[0] + Math.cos(an) * d, tz = to[1] + Math.sin(an) * d;
        const p = { x0: from[0] + (rnd() - 0.5) * 0.08, y0: from[1] + (rnd() - 0.5) * 0.06, z0: from[2] + (rnd() - 0.5) * 0.08, tx, tz,
                    vy: (o.up != null ? o.up : 1.9) * (0.55 + rnd() * 0.9), vt: 0.75 + rnd() * 0.75, th: 0.42 + rnd() * 0.3, ty: 0.3 + rnd() * 0.12,
                    wob: 0.05 + rnd() * 0.08, wf: 2.2 + rnd() * 2.6, wp: rnd() * 6.283, sx: 1.6 + rnd() * 3.4, sz: 1.4 + rnd() * 3.2, ry: rnd() * 6.283,
                    s: (o.s != null ? o.s : 0.034) * (0.75 + rnd() * 0.6), late: rnd() * 0.22, land: 0, yg: yg + rnd() * 0.01 };
        /* when it lands: the age at which its height meets the ground (it only falls after its apex: bisected) */
        const yAt = (a) => p.y0 + p.vy * p.ty * (1 - Math.exp(-a / p.ty)) - p.vt * (a - p.ty * (1 - Math.exp(-a / p.ty)));
        let lo = 0, hi = 12; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (yAt(m) > p.yg) lo = m; else hi = m; }
        p.land = hi; Bu.end = Math.max(Bu.end, hi + p.late + (Bu.sink ? Bu.sink + PETAL_SINK + 0.1 : 0.4));
        Bu.P.push(p);
        Bu.im.setColorAt(i, col.setHSL(0.105 + rnd() * 0.04, 0.98, 0.5 + rnd() * 0.07, THREE.SRGBColorSpace));
      }
      Bu.im.instanceColor.needsUpdate = true;
      burstAt(Bu, t0);
      return Bu;
    }
    function burstAt(Bu, t) {
      if (!Bu.on) return;
      const age0 = t - Bu.t0;
      for (let i = 0; i < Bu.P.length; i++) { const p = Bu.P[i], a = Math.max(0, age0 - p.late), al = Math.min(a, p.land), kh = 1 - Math.exp(-al / p.th), ky = 1 - Math.exp(-al / p.ty);
        if (age0 < p.late) { Bu.im.setMatrixAt(i, _wm.makeScale(0, 0, 0)); continue; }
        const fl = c01((a - p.land) / 0.25 + 1) * (a >= p.land ? 1 : 0), air = a < p.land ? 1 : 0;
        const x = p.x0 + (p.tx - p.x0) * kh + Math.sin(al * p.wf + p.wp) * p.wob * air * kh, z = p.z0 + (p.tz - p.z0) * kh + Math.cos(al * p.wf * 0.8 + p.wp) * p.wob * air * kh;
        let y = a >= p.land ? p.yg : Math.max(p.yg, p.y0 + p.vy * p.ty * ky - p.vt * (al - p.ty * ky));
        /* (a child's petal, `sink` seconds after it lands, goes down into the turf over PETAL_SINK seconds and is not drawn after) */
        if (Bu.sink && a > p.land + Bu.sink) { const ks = (a - p.land - Bu.sink) / PETAL_SINK; if (ks >= 1) { Bu.im.setMatrixAt(i, _wm.makeScale(0, 0, 0)); continue; } y = p.yg - 0.03 * smo(ks); }
        _pte.set(al * p.sx, p.ry + al * 0.9, al * p.sz, 'YXZ'); _ptq.setFromEuler(_pte);
        if (a >= p.land) { _pte.set(-Math.PI / 2, 0, p.ry, 'YXZ'); _ptq2.setFromEuler(_pte); _ptq.slerp(_ptq2, smo(c01((a - p.land) / 0.18))); }
        Bu.im.setMatrixAt(i, _wm.compose(_ptp.set(x, y, z), _ptq, _pts.set(p.s, p.s, p.s))); }
      Bu.im.instanceMatrix.needsUpdate = true;
    }
    /* play's own clock runs them (a film calls burstAt with its own); one that has all landed is drawn once more and left */
    function burstsTick(t) { for (const Bu of bursts) { if (!Bu.on || Bu.film) continue; burstAt(Bu, t); if (t - Bu.t0 > Bu.end) Bu.on = false; }
      for (const Bu of kidPool) { if (!Bu.on) continue; burstAt(Bu, t); if (t - Bu.t0 > Bu.end) { Bu.on = false; Bu.im.visible = false; } } }
    function burstsClear() { for (const Bu of bursts) { Bu.on = false; Bu.film = false; Bu.im.visible = false; }
      for (const Bu of kidPool) { Bu.on = false; Bu.im.visible = false; } }
    /* (v26.2 debug) PLAY'S PETALS COME TO REST WHEN A FILM BEGINS. Play's clock throws them (burstsTick) and play's frame
       does not run under a film, so a handful still in the air when a film began hung there for the whole film: the
       festival's showed petals stuck on a kneeling man's hair and down his thigh, the same in every shot. At a film's
       first frame (its cut) each is laid where it would come to rest: a grown hand's on the turf, a child's gone into it */
    function burstsLand() {
      for (const Bu of bursts) { if (!Bu.on || Bu.film) continue; burstAt(Bu, Bu.t0 + Bu.end); Bu.on = false; }
      for (const Bu of kidPool) { if (!Bu.on) continue; burstAt(Bu, Bu.t0 + Bu.end); Bu.on = false; Bu.im.visible = false; }
    }

    /* ---- THE GOLD (the plan's §3.4: his alone; chapter 2 kept its colours and strengths for him, CLAUDE.md). Painted
       light, never a lamp (v15.1): a soft light the shape of a man sitting, behind him, in two layers (the colour laid
       on as a colour and the glow added over it: added alone over a pale ground a colour sums to white, v8.8); a fan
       of rays turning slowly behind that; a pool of it on the carpet with one slow ring; and motes rising round him,
       behind him where they would cross his body. It breathes once in five seconds. `auraAt(k, t)`: its strength and
       the clock it is run on. */
    const AURA = { hue: 0xf0a41c, glow: 0xffc65a, mote: 0xffdc8c, motes: 64 };
    const AURA_K = { shade: 0.5, hue: 0.78, glow: 0.55, rays: 0.5, pool: 0.5, ring: 0.26, mote: 1 };
    const aura = (() => {
      const g = new THREE.Group(); g.position.set(PHO_AT[0], 0, PHO_AT[1]); g.rotation.y = BENCH.ry; g.visible = false; world.add(g);
      const tBody = tex(makeAuraBody(THREE, cnv)), tRays = tex(makeAuraRays(THREE, cnv)), tDot = tex(makeGlow(THREE, cnv)), tRing = tex(makeAuraRing(THREE, cnv));
      const sprite = (map, blending, w, h, y, z, order) => {
        const m = new THREE.SpriteMaterial({ map, transparent: true, opacity: 0, depthWrite: false, fog: false, blending }); mats.push(m);
        const s = new THREE.Sprite(m); s.scale.set(w, h, 1); s.position.set(0, y, z); s.renderOrder = order; g.add(s); return s;
      };
      /* behind them all a soft dark, because light is only seen against less light (v25.5) */
      const shade = sprite(tDot, THREE.NormalBlending, 4.6, 3.8, 1.25, -0.62, 0); shade.material.color.setHex(0x0b0906);
      const hue = sprite(tBody, THREE.NormalBlending, 2.1, 2.3, 1.18, -0.4, 1);
      const rays = sprite(tRays, THREE.AdditiveBlending, 3.0, 3.0, 1.28, -0.46, 2);
      const glow = sprite(tBody, THREE.AdditiveBlending, 1.8, 2.0, 1.05, -0.36, 3);
      const flat = (map, size, y) => { const m = B({ map, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
        const o = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); o.rotation.x = -Math.PI / 2; o.position.set(0, y, 0.5); o.renderOrder = 3; g.add(o); return o; };
      const pool = flat(tDot, 3.2, 0.024), ring = flat(tRing, 1, 0.027);
      const N = AURA.motes, r = rng(9157), seed = [];
      for (let i = 0; i < N; i++) seed.push({ a: r() * 6.283, rad: 0.4 + r() * 0.7, T: 4.4 + r() * 3.6, ph: r(), sw: 0.4 + r() * 0.8, top: 1.5 + r() * 0.8 });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      const pm = new THREE.PointsMaterial({ map: tDot, size: 0.055, sizeAttenuation: true, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, vertexColors: true }); mats.push(pm);
      const pts = new THREE.Points(geo, pm); pts.frustumCulled = false; pts.renderOrder = 4; g.add(pts); owned.push(pts);
      return { g, shade, hue, rays, glow, pool, ring, pts, seed, tm: new THREE.Color() };
    })();
    /* (v26.18) WHERE THE GOLD STANDS: at the bench on day one, as it was built; in the morning on the hall's dais, raised by
       what his head is raised (0.265 m: a floor sit on a cushion on the dais against a chair sit on the bench), and its pool
       on the tile before the dais (on the dais's own top it would hang past its edge) */
    function auraSeat(two) {
      const A = aura, up = two ? HALLSEAT.y + 0.725 - 1.3 : 0;
      A.g.position.set(two ? HALLSEAT.x : PHO_AT[0], up, two ? HALLSEAT.z : PHO_AT[1]); A.g.rotation.y = two ? HALLSEAT.ry : BENCH.ry;
      A.pool.position.set(0, two ? HIN.floor + 0.024 - up : 0.024, two ? 1.25 : 0.5); A.ring.position.set(0, two ? HIN.floor + 0.027 - up : 0.027, two ? 1.25 : 0.5);
    }
    /* ---- HIS OWN LIGHT, IN THE CLOSE (v26.8, Chad, 13 Nov 2026: "the second minigame part, instead of playing the
       minigame, just show the player hands vibrating while a glow surronding him and his hands and his bai sri. all
       around his silohuette, to show that the player is now in control while vibrating"). He is never seen (every shot
       is his eyes: v24.56), so the glow round his silhouette is drawn as he would see it: a light all round the edge of
       his sight, a sheet laid over the hands' pass and fitted to its lens each frame; and a halo round the bai sri he
       holds up, shaking in his hands. WHITE, faint warm: the gold is Grandmaster Pho's alone (v25.5). `youGlowAt(k, t,
       at, vm)`: its strength, the film's clock, where the bai sri stands, and the film's hands' pass (or null) */
    const youGlow = (() => {
      const [c, x] = cnv(256), gr = x.createRadialGradient(128, 128, 54, 128, 128, 182);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,251,242,0.16)'); gr.addColorStop(0.82, 'rgba(255,248,234,0.62)'); gr.addColorStop(1, 'rgba(255,246,228,0.95)');
      x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
      const tEdge = tex(new THREE.CanvasTexture(c)); tEdge.colorSpace = THREE.SRGBColorSpace;
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), B({ map: tEdge, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, toneMapped: false }));
      edge.renderOrder = 999; edge.frustumCulled = false; edge.visible = false; world.add(edge); owned.push(edge);
      const hm = new THREE.SpriteMaterial({ map: tex(makeGlow(THREE, cnv)), color: 0xfff7ea, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }); mats.push(hm);
      const halo = new THREE.Sprite(hm); halo.renderOrder = 998; halo.visible = false; world.add(halo);
      return { edge, halo };
    })();
    function youGlowAt(k, t, at, vm) {
      const G = youGlow, on = k > 0.002;
      G.halo.visible = on; G.edge.visible = on && !!vm;
      if (!on) { if (G.edge.parent !== world) world.add(G.edge); return; }
      const br = 0.84 + 0.16 * Math.sin(t * 2 * Math.PI / 1.7);                  // (it breathes, a little faster than his teacher's)
      if (at) { G.halo.position.set(at[0], at[1] + 0.2, at[2]); G.halo.scale.set(0.95, 1.05, 1); }
      G.halo.material.opacity = 0.62 * k * br;
      /* (v26.8: the edge is laid before the film's OWN lens, in the world's pass, just past its near plane (0.08 m). It
         was laid in the hands' pass, which the engine skips while no hand of his is drawn, and a film hides his hands:
         photographed at its brightest, no light at the edge at all) */
      if (vm) {
        if (G.edge.parent !== camera) camera.add(G.edge);
        G.edge.position.set(0, 0, -0.1); G.edge.quaternion.identity(); cardsToLens();
        G.edge.material.opacity = 0.7 * k * br;
      }
    }
    /* ---- ENDING D: HIS OPENING CLOSED, SEEN (v26.12, Chad, 14 Nov 2026: "the closing sound effect of option D, when
       grandmaster pho closes the player's ability, that sound effect is very strange. Please generate a proper sound
       effect, and have a visual effect to go along with it, so the player know what happened"). His eyes close on "stay";
       in the dark is the lotus of his first teaching, the breath's own picture (shell.html, #evBreath.lotus: its eight
       petals, their colours, their fan and their heart of light, drawn here number for number), open and lit; it folds
       shut, and the world's sound closes with it; the last of its light goes out in a ring; his eyes open on the plain
       world. The dark is a sheet before the film's own lens, as his light in the close is (youGlow): the film's fade is
       drawn over the whole picture, the lotus too. (The rule that a colour over the whole screen is the film's fade is for
       a colour: the vignette greys a white card at its sides, and his hands' pass is drawn over the world. Neither holds
       here: under the vignette a black sheet is black, and no hand of his is drawn in this shot.) `shutVisionAt(u)`: u
       the seconds from the ending's `shut` (SHUTV); before it or past the waking nothing is drawn */
    const shutVision = (() => {
      const blk = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), B({ color: 0x000000, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
      blk.renderOrder = 1000; blk.frustumCulled = false; blk.visible = false; world.add(blk); owned.push(blk);
      const [svC, svX] = cnv(512), svT = tex(new THREE.CanvasTexture(svC)); svT.colorSpace = THREE.SRGBColorSpace;
      const lot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), B({ map: svT, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
      lot.renderOrder = 1001; lot.frustumCulled = false; lot.visible = false; world.add(lot); owned.push(lot);
      return { blk, lot, svX, svT, drawn: '' };
    })();
    /* (one petal as the breath's CSS draws it, 32 x 66 px, its foot at the origin: border-radius 50% 50% 46% 46% / 64% 64%
       36% 36%, an egg, its top two quarter ellipses drawn as the curves that make them. pt, 0 to 1, draws its top up to a
       POINT, as a bud's petals close: the egg stacked eight deep read as a pink pill, photographed) */
    function petalPath(x, pt) {
      const ty = -66 - 8 * pt, c1y = -23.76 - 0.5523 * 42.24, c2x = 8.84 - 5.34 * pt, c2y = -66 + 14 * pt;
      x.beginPath();
      x.moveTo(-16, -23.76);
      x.bezierCurveTo(-16, c1y, -c2x, c2y, 0, ty);
      x.bezierCurveTo(c2x, c2y, 16, c1y, 16, -23.76);
      x.ellipse(1.28, -23.76, 14.72, 23.76, 0, 0, Math.PI * 0.5);
      x.ellipse(-1.28, -23.76, 14.72, 23.76, 0, Math.PI * 0.5, Math.PI);
      x.closePath();
    }
    /* (the lotus at k open, 1 wide and 0 the breath's own closed fan, drawn at a (its fade); b how far that fan has drawn in
       to a BUD, its petals laid one on another to a point (the breath's closed fan, its eight tips in a row, read as a tooth:
       photographed); its heart of light, 156 px, scaled .3 + .8k and lit .3 + .7k as the breath's is; a ring of soft light r
       of the way out, at light g. In the canvas's 512 pixels, the picture's 256 about its middle, as the breath's own
       pixels doubled) */
    function lotusPaint(k, a, r, g, b) {
      const S = shutVision, x = S.svX, key = [k, a, r, g, b].map((v) => v.toFixed(3)).join(',');
      if (key === S.drawn) return; S.drawn = key;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 512, 512); x.setTransform(2, 0, 0, 2, 256, 256);
      if (a > 0.002) {
        const sc = 0.3 + 0.8 * k, lit = (0.3 + 0.7 * k) * a, R = 110.3 * sc, hg = x.createRadialGradient(0, 0, 0, 0, 0, R);
        hg.addColorStop(0, `rgba(255,252,236,${(0.96 * lit).toFixed(3)})`); hg.addColorStop(0.16, `rgba(255,252,236,${(0.96 * lit).toFixed(3)})`);
        hg.addColorStop(0.38, `rgba(255,240,206,${(0.5 * lit).toFixed(3)})`); hg.addColorStop(0.68, 'rgba(255,240,206,0)'); hg.addColorStop(1, 'rgba(255,240,206,0)');
        x.fillStyle = hg; x.beginPath(); x.arc(0, 0, 78 * sc, 0, Math.PI * 2); x.fill();
        /* (as it buds, each petal keeps its side: its tip slides in from where the fold has it to the bud's one point
           while it is still round, its foot slides out to where the bud has it, a little below and to its own side, and
           only then does its tip draw to a point: a bud's petals wrapped round it. Each is drawn from its foot to its tip,
           as wide as ever. Refused, each drawn and photographed: turned about their feet to the last, the points fanned
           into a jagged crown; turned about a point that climbed from foot to tip, every petal crossed to the other side
           at it and stood a stub on the bud's shoulders (v26.14, photographed full size); slid there pointed and crossing,
           a jagged flat top on a waist) */
        const s2 = 0.7 + 0.3 * k, fan = (7 + 38 * k) * (1 - 0.55 * b) * Math.PI / 180, pt = smo(sgk(b, 0.7, 1)), lpl = 66 + 8 * pt, lTy = -lpl * s2;
        const leT = smo(sgk(b, 0, 0.75)), leF = smo(sgk(b, 0.25, 1));
        for (let i = 0; i < 8; i++) {
          const lth = (i - 3.5) * fan, lsn = Math.sin(lth), lcs = Math.cos(lth);
          const lfx = -leF * lTy * lsn, lfy = 14 + leF * (lTy - lTy * lcs), ltx = -(1 - leT) * lTy * lsn, lty = 14 + lTy * lcs + leT * (lTy - lTy * lcs);
          x.save(); x.globalAlpha = a; x.translate(lfx, lfy); x.rotate(Math.atan2(ltx - lfx, lfy - lty)); x.scale(s2, Math.hypot(ltx - lfx, lty - lfy) / lpl);
          petalPath(x, pt);
          const pg = x.createLinearGradient(0, -66, 0, 0); pg.addColorStop(0, '#FFF6F8'); pg.addColorStop(0.52, '#F7CFDB'); pg.addColorStop(1, '#E8A0B8');
          x.shadowColor = 'rgba(255,226,236,0.5)'; x.shadowBlur = 18 * s2; x.fillStyle = pg; x.fill();
          x.shadowBlur = 0; x.shadowColor = 'rgba(0,0,0,0)'; x.clip();
          const ig = x.createLinearGradient(0, -20, 0, 0); ig.addColorStop(0, 'rgba(214,120,150,0)'); ig.addColorStop(1, 'rgba(214,120,150,0.35)');
          x.fillStyle = ig; x.fillRect(-16, -66, 32, 66);
          x.restore();
        }
      }
      if (g > 0.002) {
        /* (a band of soft light, not a drawn line: the first, a stroke 2.4 px wide, read as a circle drawn on the dark) */
        const R = 14 + 104 * r, wd = 9 + 14 * r, rg = x.createRadialGradient(0, -6, Math.max(0, R - wd), 0, -6, R + wd);
        rg.addColorStop(0, 'rgba(255,248,232,0)'); rg.addColorStop(0.5, `rgba(255,248,232,${(0.42 * g).toFixed(3)})`); rg.addColorStop(1, 'rgba(255,248,232,0)');
        x.fillStyle = rg; x.beginPath(); x.arc(0, -6, R + wd, 0, Math.PI * 2); x.fill();
      }
      S.svT.needsUpdate = true;
    }
    function shutVisionAt(u) {
      const S = shutVision, V = SHUTV;
      const kE = u < 0 ? 0 : smo(sgk(u, V.eyes[0], V.eyes[1])) * (1 - smo(sgk(u, V.wake[0], V.wake[1])));
      if (kE <= 0.001) {
        S.blk.visible = false; S.lot.visible = false;
        for (const m of [S.blk, S.lot]) if (m.parent !== world) world.add(m);
        return;
      }
      for (const m of [S.blk, S.lot]) if (m.parent !== camera) camera.add(m);
      S.blk.position.set(0, 0, -0.1); S.blk.quaternion.identity(); S.blk.material.opacity = kE; S.blk.visible = true;
      S.lot.position.set(0, 0, -0.099); S.lot.quaternion.identity(); cardsToLens();
      /* (open and lit as it comes; a breath of movement while it stands open; then it folds; its light goes out in a ring) */
      const a = smo(sgk(u, V.show[0], V.show[1])) * (1 - smo(sgk(u, V.gone[0], V.gone[1])));
      const kf = smo(sgk(u, V.fold[0], V.fold[1])), k = (1 - kf) * (1 - 0.035 * (0.5 - 0.5 * Math.cos(u * 2 * Math.PI / 1.6)) * (1 - smo(sgk(u, V.fold[0] - 0.2, V.fold[0]))));
      /* (v26.18: the ring widens slowing to its edge, and its light comes up over a third of a second, not in a tenth: on
         the slower close a flash read as a strike. The bud draws in over its own window, SHUTV.bud) */
      const rr = sgk(u, V.ring[0], V.ring[1]), r = 1 - (1 - rr) * (1 - rr), g = smo(sgk(u, V.ring[0] - 0.1, V.ring[0] + 0.25)) * (1 - smo(sgk(u, V.ring[0] + 0.25, V.ring[1])));
      const b = smo(sgk(u, V.bud[0], V.bud[1]));
      if (a <= 0.001 && g <= 0.001) { S.lot.visible = false; return; }
      lotusPaint(k, a, r, g, b);
      S.lot.visible = true;
    }
    /* THE CARDS LAID BEFORE THE FILM'S OWN LENS, sized from it (v26.16): the black and the lotus of ending D's shut, his
       light's edge in the close. Sized as each is laid AND again by films.frame once the film's frame has set its lens:
       sized only as the frame began, a card lagged the lens by a frame, and where the lens moves fast under it (ending
       D's shut: 25 to 48 degrees on a phone in a twentieth of a second, three frames of a phone's sixty) the black stood
       up to a fifth too small and the world showed round it, and the bud shrank. (The lotus: the breath's 256 px picture
       over nine tenths of the screen's shorter side, so the open lotus stands about 45 % of it, on a phone held upright
       and on a desktop alike: at three quarters, 35 % of a phone's width) */
    function cardsToLens() {
      const h = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), w = h * camera.aspect, S = shutVision, G = youGlow;
      if (S.blk.parent === camera) S.blk.scale.set(w * 0.1 * 1.1, h * 0.1 * 1.1, 1);
      if (S.lot.parent === camera) { const side = 0.9 * 0.099 * Math.min(w, h); S.lot.scale.set(side, side, 1); }
      if (G.edge.parent === camera) G.edge.scale.set(w * 0.1 * 1.04, h * 0.1 * 1.04, 1);
    }
    /* ---- HIS OWN HANDS ON HIS BAI SRI IN THE CLOSE (v26.8, row M). Chad, 13 Nov 2026, of the close: "just show the player
       hands vibrating while a glow surronding him and his hands and his bai sri. all around his silohuette, to show that the
       player is now in control while vibrating." v26.8 drew the bai sri shaking and the light, and not his hands: they were
       under the frame's foot, where play carries it (BAI above: six ways of drawing two hands of the hands' pass on its
       bowl were refused at v26.0, none of them touching it, for the hands' pass is drawn over the world and its arm is
       one rigid piece). So they are drawn IN THE WORLD here, where the bowl is, and a finger behind the bowl is behind it:
       his own arms (the engine's rig, arms.glb: both arms, with their elbows; the engine draws the right alone and shrinks
       the left away, and this copy gives the left back), stood at his shoulders under his eyes and solved onto the bowl
       as the chapter solves a master's hands (armsOf, handTo: two bones, the elbow down and out). The hold is his
       photograph 7's, the bai sri held up in two hands as its holder sees it: the forearms rising from the frame's lower
       corners, the palms on the bowl's sides under its swell, the fingers round them, the young man's offering in
       photograph 5 (baiGrip 'under'). `myArmsAt(api, eye, ya, c, k, glow, t)`: the film's api (the hands' model is the
       engine's, api.rightHand()), his eye, the way his body faces (a heading as eyes() takes it), the bai sri's foot in
       the world (or null), how far his hands are on it (0 under the frame, 1 on it), the glow, the film's clock */
    const MYARMS = { P: null, made: false, G: null, halos: [], left: null, petal: null };
    const SHOULD = { drop: 0.21, back: 0.05, reach: 0.6, lean: 0.16 };   // (his shoulders' middle against his eye; how far he leans to a bowl beyond reach)
    /* (MYGRIP: each finger's two nearer joints bent so far round the bowl's curve, the end joint 0.7 of it: c_cast.js
       curlFingers. MYARMS_SHOW: how far his hands must be on their way to the bowl before they are drawn) */
    const MYGRIP = 0.45, MYARMS_SHOW = 0.15;
    /* THE PALM'S OWN SKIN (v35.0, R240). The engine's hand is one flat colour, made to be seen from its back; seen from its palm, close, it was a glove. What a palm has is laid on this copy of it alone, in the hand's own measures (its bones as the file binds them, so it stays on the skin however the hand is
       turned): the three lines and the folds at each finger's joints and the wrist, soft, dying away at their ends; the blood under the two mounds and the finger ends; a palm a little lighter and warmer than the back. Nothing of the file is touched, and no other chapter's hand */
    function palmSkin(P, a, sm) {
      const O = { line: 0.5, tone: [1.10, 1.015, 0.985] };
      const hi = sm.skeleton.bones.indexOf(a.hand), inv = sm.skeleton.boneInverses[hi].clone().multiply(sm.bindMatrix), V = (b) => { const i = sm.skeleton.bones.indexOf(b); return new THREE.Vector3().setFromMatrixPosition(sm.skeleton.boneInverses[i].clone().invert()).applyMatrix4(sm.skeleton.boneInverses[hi]); };
      const B = (n) => P.bone['RightHand' + n], mid = V(B('Middle1')), k = 0.111 / mid.length(), ac = new THREE.Vector3().crossVectors(a.fL, a.nL).normalize();
      const M = new THREE.Matrix4().makeBasis(ac, a.nL.clone().normalize(), a.fL.clone().normalize()).transpose().multiply(inv); M.premultiply(new THREE.Matrix4().makeScale(k, k, k));
      const J = (n) => { const v = V(B(n)); return [v.dot(ac) * k * 1000, v.dot(a.fL) * k * 1000]; };
      /* 130 mm across (the thumb's side to the right), 240 mm along; four dots a millimetre */
      const S = 4, X0 = -62, W = 130, Hh = 240, Z0 = -14, [c, x] = cnv(Hh * S), px = (u) => (u - X0) * S, pz = (v) => (Hh - (v - Z0)) * S;
      c.width = W * S; x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
      let sd = 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      /* the blood under it: the pads and the two mounds a little redder, the hollow paler */
      const blot = (u, v, q, col, al) => { const g = x.createRadialGradient(px(u), pz(v), 0, px(u), pz(v), q * S); g.addColorStop(0, col.replace('A', al)); g.addColorStop(1, col.replace('A', 0)); x.fillStyle = g; x.fillRect(px(u) - q * S, pz(v) - q * S, 2 * q * S, 2 * q * S); };
      blot(24, 38, 26, 'rgba(236,158,138,A)', 0.18); blot(-32, 40, 24, 'rgba(236,158,138,A)', 0.14); for (const n of ['Index', 'Middle', 'Ring', 'Pinky']) { const p1 = J(n + '1'), p3 = J(n + '3'); blot(p1[0], p1[1] - 2, 12, 'rgba(238,156,138,A)', 0.16); blot(p3[0] + (p3[0] - p1[0]) * 0.22, p3[1] + (p3[1] - p1[1]) * 0.22, 12, 'rgba(240,152,134,A)', 0.22); }
      { const t2 = J('Thumb2'), t3 = J('Thumb3'); blot(t3[0] + (t3[0] - t2[0]) * 0.6, t3[1] + (t3[1] - t2[1]) * 0.6, 13, 'rgba(240,152,134,A)', 0.22); }
      for (let i = 0; i < 420; i++) blot(X0 + r() * W, Z0 + r() * Hh, 2 + r() * 5, r() < 0.5 ? 'rgba(206,128,106,A)' : 'rgba(255,246,226,A)', 0.05 + r() * 0.05);
      /* the lines: a soft fold and, in it, the thin dark of the crease, dying away at both ends. Each laid as a few shapes one in another, wide and faint to narrow and dark (a canvas blurs nothing in Safari) */
      const curve = (Q, w, d) => { const pt = []; for (let i = 0; i + 3 < Q.length; i += 3) for (let k = i ? 1 : 0; k <= 14; k++) { const u = k / 14, v = 1 - u, c0 = v * v * v, c1 = 3 * v * v * u, c2 = 3 * v * u * u, c3 = u * u * u; pt.push([px(c0 * Q[i][0] + c1 * Q[i + 1][0] + c2 * Q[i + 2][0] + c3 * Q[i + 3][0]), pz(c0 * Q[i][1] + c1 * Q[i + 1][1] + c2 * Q[i + 2][1] + c3 * Q[i + 3][1])]); }
        const n = pt.length - 1; for (const [lw, al] of [[6.4, 0.035], [4.6, 0.045], [3.2, 0.06], [2.2, 0.08], [1.4, 0.10], [0.85, 0.13], [0.5, 0.12]]) { const L = [], R2 = []; for (let i = 0; i <= n; i++) { const p = pt[Math.max(0, i - 1)], q = pt[Math.min(n, i + 1)], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, u = i / n, t = Math.pow(Math.min(1, u / 0.22, (1 - u) / 0.26), 0.7) * lw * w * S * 0.5; L.push([pt[i][0] - dy / l * t, pt[i][1] + dx / l * t]); R2.push([pt[i][0] + dy / l * t, pt[i][1] - dx / l * t]); }
          x.fillStyle = 'rgba(122,58,40,' + (al * d * O.line).toFixed(3) + ')'; x.beginPath(); L.concat(R2.reverse()).forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]))); x.closePath(); x.fill(); } };
      curve([[37, 84], [20, 84], [5, 66], [3, 46], [2, 32], [6, 20], [12, 10]], 1.5, 1);                      // (life: round the thumb's mound)
      curve([[36, 87], [18, 86], [-8, 76], [-33, 54]], 1.3, 0.9);   // (head)
      curve([[-49, 76], [-30, 80], [-8, 88], [4, 97], [9, 101], [11, 105], [12, 109]], 1.4, 0.95);   // (heart)
      curve([[-4, 22], [-7, 40], [-8, 56], [-6, 72]], 0.7, 0.45); curve([[-40, 28], [-34, 33], [-28, 36], [-22, 37]], 0.6, 0.35);
      const across = (p, q, half, w, d, off = 0) => { const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l, cx = p[0] + ux * off, cz = p[1] + uz * off; curve([[cx - uz * half, cz + ux * half], [cx - uz * half * 0.4 - ux * 0.8, cz + ux * half * 0.4 - uz * 0.8], [cx + uz * half * 0.4 - ux * 0.8, cz - ux * half * 0.4 - uz * 0.8], [cx + uz * half, cz - ux * half]], w, d); };
      for (const n of ['Index', 'Middle', 'Ring', 'Pinky']) { const p1 = J(n + '1'), p2 = J(n + '2'), p3 = J(n + '3'), h = n === 'Pinky' ? 6.5 : 8; across(p1, p2, h, 1.0, 0.6, 17); across(p2, p3, h, 1.1, 0.62, -1.2); across(p2, p3, h, 0.8, 0.42, 1.4); across(p3, [p3[0] * 2 - p2[0], p3[1] * 2 - p2[1]], h - 0.8, 1.0, 0.55); }
      { const t2 = J('Thumb2'), t3 = J('Thumb3'); across(t2, t3, 9, 1.0, 0.52); across(t3, [t3[0] * 2 - t2[0], t3[1] * 2 - t2[1]], 9, 1.0, 0.6); }
      curve([[-30, 2], [-12, 6], [10, 6], [28, 2]], 1.0, 0.6); curve([[-28, -4], [-12, -1], [10, -1], [26, -4]], 0.8, 0.45);
      const T = tex(done(THREE, c, false)); T.anisotropy = 8;
      const U = { uPalmM: { value: M }, uPalmT: { value: T }, uPalmC: { value: new THREE.Vector3(...O.tone) }, uPalmB: { value: new THREE.Vector4(X0 / 1000, Z0 / 1000, W / 1000, Hh / 1000) } };
      for (const m of [].concat(sm.material)) { const was = m.onBeforeCompile; m.onBeforeCompile = function (sh, rr) { if (was) was.call(this, sh, rr); Object.assign(sh.uniforms, U);
          const put = (s, at, add) => { if (!s.includes(at)) console.warn('e4c3: the palm\'s skin has no place in this shader', at); return s.replace(at, add); };
          sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nuniform mat4 uPalmM;\nvarying vec3 vPalm;\nvarying float vPalmN;'), '#include <begin_vertex>', '#include <begin_vertex>\nvPalm = (uPalmM * vec4(position, 1.0)).xyz; vPalmN = normalize(mat3(uPalmM) * normal).y;');
          sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nuniform sampler2D uPalmT;\nuniform vec3 uPalmC;\nuniform vec4 uPalmB;\nvarying vec3 vPalm;\nvarying float vPalmN;'), '#include <color_fragment>', '#include <color_fragment>\n{ vec2 pq = (vPalm.xz - uPalmB.xy) / uPalmB.zw; float pk = smoothstep(-0.05, 0.45, vPalmN) * step(0.0, pq.x) * step(pq.x, 1.0) * step(0.0, pq.y) * step(pq.y, 1.0) * smoothstep(-0.010, 0.012, vPalm.z);\n  diffuseColor.rgb *= mix(vec3(1.0), texture2D(uPalmT, pq).rgb * uPalmC, pk); }'); };
        m.customProgramCacheKey = () => 'palmSkin'; m.palmT = T; m.needsUpdate = true; }
    }
    function myArmsMake(api) {
      if (MYARMS.made) return MYARMS.P; MYARMS.made = true;
      const src = api && api.rightHand && api.rightHand(); if (!src) { console.warn('his arms: the hands model is not here'); return null; }
      const m = cloneSkinned(src), bone = {};
      m.traverse(o => { if (o.isBone) bone[o.name] = o; if (o.isMesh) { o.material = o.material.clone(); o.material.userData.placeOff = true; o.frustumCulled = false; } });      /* (placeOff: his own hand keeps the light he gave it. Read from the air at the table's edge it was dark brown, 31 Dec 2026) */
      for (const n of ['upper_armL', 'handL']) if (bone[n]) bone[n].scale.setScalar(1);          // (the left the engine shrinks away, given back)
      const skins = []; m.traverse(o => { if (o.isSkinnedMesh) skins.push(o); });
      const piv = new THREE.Group(), G = new THREE.Group(); piv.add(m); G.add(piv); world.add(G); G.visible = false;
      /* (the rig's own frame, measured from its bones as they stand: across from the right shoulder to the left, forward
         from the shoulders to the hands; turned so its forward is the group's +z and its left +x, as a person's is) */
      G.updateMatrixWorld(true);
      /* (each hand given to its forearm: the rig carries both hands as children of its armature, beside the arms, because
         the engine moves the hand and its arm as one rigid piece and never bends an elbow. Bent here, a hand left with the
         armature stays where it was drawn and the skin of the wrist is drawn out to it in a long tube: photographed, the
         first build. Each hand stands at its forearm's end in the file (0.0 mm apart), so it is attached keeping where it
         is, and the arm carries it) */
      for (const sd of ['L', 'R']) { const fa = bone['forearm' + sd], hd = bone['hand' + sd]; if (fa && hd && hd.parent !== fa) fa.attach(hd); }
      const at = (n) => bone[n] ? bone[n].getWorldPosition(new THREE.Vector3()) : null;
      const sL = at('upper_armL'), sR = at('upper_armR'), hL = at('handL'), hR = at('handR');
      if (!sL || !sR || !hL || !hR) { console.warn('his arms: the rig has not the bones it should'); return null; }
      const mid = sL.clone().add(sR).multiplyScalar(0.5), xa = sL.clone().sub(sR).normalize(), za = hL.clone().add(hR).multiplyScalar(0.5).sub(mid);
      za.addScaledVector(xa, -za.dot(xa)).normalize(); const ya = new THREE.Vector3().crossVectors(za, xa).normalize();
      const R = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xa, ya, za)).invert();
      piv.quaternion.copy(R); piv.position.copy(mid).applyQuaternion(R).negate();
      const map = { Arm: 'upper_arm', ForeArm: 'forearm', Hand: 'hand' }, fin = { Index: 'f_index0', Middle: 'f_middle0', Ring: 'f_ring0', Pinky: 'f_pinky0', Thumb: 'thumb0' };
      const P = { key: 'hisarms', ready: true, group: G, bone: {}, lv: { 1: skins } };
      for (const [sd, S0] of [['L', 'Left'], ['R', 'Right']]) {
        for (const k in map) P.bone[S0 + k] = bone[map[k] + sd];
        for (const k in fin) for (let i = 1; i <= 3; i++) P.bone[S0 + 'Hand' + k + i] = bone[fin[k] + i + sd]; }
      /* (his fingers, both hands: side by side, as a hand holding a bowl keeps them: the engine's prayer pose, the four
         straight and together. The rig ships them fanned, and the walking curl, laid about one axis across a fanned hand,
         bent every middle joint sideways, 28 to 37 degrees: measured on the first build (jointscan). The thumb as the
         walking hand holds it, out from the palm and a little curled. Curled round the bowl each frame (curlFingers, in
         myArmsAt). The left's copied over from the right by mirror, joint for joint, so the two are one hand twice) */
      if (api.setHandCurl) api.setHandCurl(m, 1);
      const th0 = {}; for (const nm in bone) if (/^thumb0[123]R$/.test(nm)) th0[nm] = bone[nm].quaternion.clone();
      if (api.setHandPrayer) api.setHandPrayer(m, 1);
      for (const nm in th0) bone[nm].quaternion.copy(th0[nm]);
      for (const nm in bone) { const r = /^(f_(index|middle|ring|pinky)|thumb)0([123])R$/.exec(nm); if (!r) continue;
        const bl = bone[nm.slice(0, -1) + 'L'], br = bone[nm]; if (bl) bl.quaternion.set(br.quaternion.x, -br.quaternion.y, -br.quaternion.z, br.quaternion.w); }
      const hm = new THREE.SpriteMaterial({ map: tex(makeGlow(THREE, cnv)), color: 0xfff7ea, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }); mats.push(hm);
      for (let i = 0; i < 2; i++) { const sp = new THREE.Sprite(hm); sp.renderOrder = 998; sp.visible = false; world.add(sp); MYARMS.halos.push(sp); }
      MYARMS.left = bone.upper_armL || null;                                  // (v26.12: shrunk away again while his right hand is open alone: myOpenHand)
      MYARMS.G = G; MYARMS.P = P;
      { const As = armsOf(P); if (As && As.R) for (const sm of skins) if (sm.skeleton.bones.indexOf(As.R.hand) >= 0) palmSkin(P, As.R, sm); }
      return P;
    }
    /* HIS GRIP, as his photograph 7 holds a bai sri up before the eyes: each palm on the bowl's lower body under its swell,
       a little to his side of its middle (GRIP.round, in radians round from the side toward him), turned in to it; the
       fingers up its side and round it; so each thumb lies across the side toward him and the backs of his hands are what
       he sees, as in the photograph. The elbows low and in, under the bowl, the forearms rising to it. (baiGrip's
       'under', the one who offers a bai sri to a master seen from beside, set the fingers forward along the bowl: from
       his own eyes that put both hands behind it) */
    /* (the fingers point up the bowl's side only as it is raised before his eyes; held at his chest, below the frame, they
       point forward along it as a bowl held there is held: with the raised hold's fingers at his chest the joint scan read
       his wrists 36 to 55 degrees toward the thumb, which no wrist does. `raised`, 0 at his chest to 1 at his eyes) */
    const GRIP = { round: 0.42, up: 0.115, fUp: 0.82, fFwd: 0.38, fUp0: 0.3, fFwd0: 0.95, nUp: 0.18, out: 0.1, down: 0.46 };
    function myGrip(c, s, from, raised = 1) {
      const fx = c[0] - from[0], fz = c[2] - from[1], d = Math.hypot(fx, fz) || 1, F = [fx / d, fz / d], Lf = [F[1], -F[0]], out = {};
      const r = 0.112 * s, y = GRIP.up * s, ca = Math.cos(GRIP.round), sa = Math.sin(GRIP.round), kr = smo(c01(raised));
      const fu = lp(GRIP.fUp0, GRIP.fUp, kr), ff = lp(GRIP.fFwd0, GRIP.fFwd, kr);
      for (const [sd, sg] of [['L', 1], ['R', -1]]) {
        const rx = Lf[0] * sg * ca - F[0] * sa, rz = Lf[1] * sg * ca - F[1] * sa;          // (from the bowl's axis out to his palm)
        out[sd] = { at: [c[0] + rx * r, c[1] + y, c[2] + rz * r],
                    f: [F[0] * ff, fu, F[1] * ff], n: [-rx, GRIP.nUp, -rz], out: GRIP.out, down: GRIP.down };
      }
      return out;
    }
    function myArmsAt(api, eye, ya, c, k, glow, t, held, raised = 1) {
      /* (`held`: drawn from the close's first frame, under the frame's foot where nothing of them is seen, so the phone
         builds their shading under the close's black and not in the picture as his hands come up) */
      /* (and drawn only while they are on the bowl or near it: on their way down to his sides, below the frame, the hand
         turned for the bowl read the wrist 56 degrees toward the thumb (jointscan), so there they are not drawn at all) */
      const drawn = !!c && (k > MYARMS_SHOW || !!held);
      const P = drawn ? myArmsMake(api) : MYARMS.P;
      if (!P || !drawn) { if (MYARMS.G) MYARMS.G.visible = false; for (const sp of MYARMS.halos) sp.visible = false; return; }
      armsBack(P);
      if (MYARMS.left) MYARMS.left.scale.setScalar(1);
      const G = MYARMS.G, fx = -Math.sin(ya), fz = -Math.cos(ya), lx = -Math.cos(ya), lz = Math.sin(ya);
      /* (held and not on the bowl: drawn 1.2 m behind his eyes, where no look of his can see them) */
      if (!(k > MYARMS_SHOW)) { G.position.set(eye[0] - fx * 1.2, eye[1] - SHOULD.drop, eye[2] - fz * 1.2); G.rotation.set(0, ya + Math.PI, 0); G.visible = true;
        for (const sp of MYARMS.halos) sp.visible = false; return; }
      let gx = eye[0] - fx * SHOULD.back, gy = eye[1] - SHOULD.drop, gz = eye[2] - fz * SHOULD.back;
      /* (a bowl beyond his reach, on the carpet beside his knee: he leans to it, so far and no further) */
      { const dx = c[0] - gx, dy = c[1] + 0.09 - gy, dz = c[2] - gz, d = Math.hypot(dx, dy, dz), ex = Math.min(SHOULD.lean, Math.max(0, d - SHOULD.reach)) * smo(c01(k));
        if (ex > 0) { gx += dx / d * ex; gy += dy / d * ex; gz += dz / d * ex; } }
      G.position.set(gx, gy, gz); G.rotation.set(0, ya + Math.PI, 0); G.visible = true; G.updateMatrixWorld(true);
      const gr = myGrip(c, BAI.s, [eye[0], eye[2]], raised), ke = smo(c01(k));
      const palm = {};
      for (const sd of ['L', 'R']) { const g = gr[sd], sg = sd === 'L' ? 1 : -1;
        /* (from under the frame: below his chest and to his side, eased up onto the bowl) */
        const lo = [eye[0] + fx * 0.3 + lx * sg * 0.17, eye[1] - 0.62, eye[2] + fz * 0.3 + lz * sg * 0.17];
        palm[sd] = [lp(lo[0], g.at[0], ke), lp(lo[1], g.at[1], ke), lp(lo[2], g.at[2], ke)];
        handTo(P, sd, palm[sd], g.f, g.n, 1, g);
        curlFingers(P, sd, MYGRIP * ke); }
      /* the light round his hands as round the bai sri (it breathes with it): on each palm where it lies on the bowl (on
         the wrist it stood off at the frame's corners: photographed) */
      const on = glow > 0.002, br = 0.84 + 0.16 * Math.sin(t * 2 * Math.PI / 1.7);
      MYARMS.halos.forEach((sp, i) => { sp.visible = on; if (!on) return; const q = palm[i ? 'R' : 'L']; sp.position.set(q[0], q[1], q[2]); sp.scale.set(0.3, 0.3, 1); sp.material.opacity = 0.42 * glow * br; });
    }
    /* (v26.12, his answer of 14 Nov to the close's last image, "Petal on his hand") ONE PETAL LEFT ON HIS OPEN HAND, then
       black: one of the marigold petals his teacher threw over him, kept on his palm. His right hand, open and palm up, held
       before his lower chest as a man holds a hand to look into it, LEARNED from two reference pictures before it was built
       (masters/v26.12/make.sh: from his own eyes, and from his side): the upper arm hanging close to his side, the elbow
       bent about 120 degrees, the forearm rising some 30 degrees forward, the wrist straight but for a little lift (the
       fingers rise some 15 degrees, the forearm 30), the fingers on along the forearm's line and some 20 degrees in toward
       his middle, gently curved, the thumb relaxed out from the palm; the palm some 0.42 m from his eye, a little right of
       his middle. The left arm is shrunk away as the engine shrinks it in play: it is in no picture of this.
       OPENHAND: the palm's middle forward of his eye, below it, to his right; the fingers' way (in, up, against forward 1);
       the palm's facing (back toward him, in toward his middle, against up 1); the elbow's side (out, down, aft: the
       upper arm hanging); the fingers' curl at each joint (radians); the petal's length, how far it lies off the palm and
       how far its length is turned from the fingers' line. (Its first build, photographed: the palm stood nearly face on to
       his eye, where the reference's is seen aslant: the fingers now rise some 8 degrees where they rose 15, and the wrist
       is read again by the joint scan. Its second: the fingers ran some 40 degrees in toward his middle in the picture where
       the reference's run 21: now some 9 in, in the world) */
    const OPENHAND = { fwd: 0.28, down: 0.31, right: 0.05, fIn: 0.15, fUp: 0.15, nBack: 0.15, nIn: 0.18, out: 0.1, edown: 0.5, aft: 0.06,
                       curl: 0.24, petal: 0.032, lift: 0.004, turn: 0.7 };
    const _ohP = new THREE.Vector3(), _ohQ = new THREE.Quaternion(), _ohF = new THREE.Vector3(), _ohN = new THREE.Vector3(), _ohA = new THREE.Vector3(),
          _ohY = new THREE.Vector3(), _ohS = new THREE.Vector3(), _ohM = new THREE.Matrix4();
    /* (where the palm is held, for his eyes too: they look at where it is held, never chase it as it comes up) */
    function openHandAt(eye, ya, o = OPENHAND) {
      const fx = -Math.sin(ya), fz = -Math.cos(ya), rx = Math.cos(ya), rz = -Math.sin(ya);
      return [eye[0] + fx * o.fwd + rx * o.right, eye[1] - o.down, eye[2] + fz * o.fwd + rz * o.right];
    }
    /* A HAND THAT LIES OPEN (v35.0, R240; his R20: straight, together, the thumb alongside). It was the engine's prayer hand curled: the first two fingers in a V, the last two seen end on as stumps, the thumb standing off. Laid now from the hand as the engine closes it, each finger by its own numbers, worked out on
       this rig's own joints: turned in the palm's plane until the four lie side by side (radians toward the middle finger), each joint opened to a slight cup (the middle joints stood 45 degrees up out of the palm, they stand 20 to 30), the thumb brought in beside the first finger; and the fingers a
       third thicker, which the model draws half as wide as a man's (this copy's own bones, put back as they were for the bowl's grip). Taken off by armsBack as every laid pose is */
    const OPENFIN = [['Index', 0.18, [0.02, 0.02, 0]], ['Middle', 0, [-0.02, -0.24, -0.05]], ['Ring', -0.08, [0.05, -0.26, -0.05]], ['Pinky', -0.24, [0.10, -0.26, -0.05]]], OPENTH = [0.66, 0, 0.05], OPENWIDE = 1.3;
    function openWide(P, w) { for (const F of OPENFIN) { const b = P.bone['RightHand' + F[0] + '1']; if (b) b.scale.set(w, 1, w); } MYARMS.wide = w !== 1; }
    function openFingers(P) {
      const As = armsOf(P), a = As && As.R; if (!a) return; if (MYARMS.wide) openWide(P, 1);
      curlFingers(P, 'R', 0); if (!a.fing || !a.fing.length) return;                       // (every joint's own turn kept, for armsBack; none of them moved)
      if (!a.openTh) a.openTh = [1, 2, 3].map(i => ({ b: P.bone['RightHandThumb' + i], q: new THREE.Quaternion(), i })).filter(F => F.b);
      for (const F of a.openTh) F.q.copy(F.b.quaternion); a.fingRest = a.openTh;
      a.hand.updateWorldMatrix(true, true); a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq).normalize(); _hn.copy(a.nL).applyQuaternion(_hq).normalize(); _ha.crossVectors(_hf, _hn).normalize();
      const turn = (b, ax, an) => { if (!b || !an) return; _hq.setFromAxisAngle(ax, an); b.parent.getWorldQuaternion(_hq2); b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); };
      for (const [nm, add, cu] of OPENFIN) { turn(P.bone['RightHand' + nm + '1'], _hn, add); for (let i = 1; i <= 3; i++) turn(P.bone['RightHand' + nm + i], _ha, cu[i - 1]); }
      for (const F of a.openTh) turn(F.b, _hn, OPENTH[F.i - 1]);
      openWide(P, OPENWIDE);
    }
    /* `myOpenHand(api, eye, ya, k)`: k 0 below the frame's foot (nothing drawn: his arms are then myArmsAt's), 1 held open
       before him. Called after myArmsAt in the same frame, which has hidden his arms by then once the bowl is given */
    function myOpenHand(api, eye, ya, k, o = OPENHAND) {
      if (!eye || !(k > 0.001)) { if (MYARMS.petal) MYARMS.petal.visible = false; if (MYARMS.wide && MYARMS.P) openWide(MYARMS.P, 1); return; }
      const P = myArmsMake(api); if (!P) return;
      armsBack(P);
      if (MYARMS.left) MYARMS.left.scale.setScalar(1e-4);
      for (const sp of MYARMS.halos) sp.visible = false;
      const G = MYARMS.G, fx = -Math.sin(ya), fz = -Math.cos(ya), lx = -Math.cos(ya), lz = Math.sin(ya);
      G.position.set(eye[0] - fx * SHOULD.back, eye[1] - SHOULD.drop, eye[2] - fz * SHOULD.back); G.rotation.set(0, ya + Math.PI, 0); G.visible = true; G.updateMatrixWorld(true);
      /* (from under the frame, below his chest and to his right, as myArmsAt brings his hands up, eased to where it is held) */
      const ke = smo(c01(k)), at = openHandAt(eye, ya, o), lo = [eye[0] + fx * 0.3 - lx * 0.17, eye[1] - 0.62, eye[2] + fz * 0.3 - lz * 0.17];
      const pt = [lp(lo[0], at[0], ke), lp(lo[1], at[1], ke), lp(lo[2], at[2], ke)];
      const f = [fx + lx * OPENHAND.fIn, OPENHAND.fUp, fz + lz * OPENHAND.fIn], n = [-fx * OPENHAND.nBack + lx * OPENHAND.nIn, 1, -fz * OPENHAND.nBack + lz * OPENHAND.nIn];
      handTo(P, 'R', pt, f, n, 1, { out: OPENHAND.out, down: OPENHAND.edown, aft: OPENHAND.aft });
      /* (the fingers curled from the engine's prayer pose, which holds them side by side: the joint scan reads them 2 to 7
         degrees apart on the palm. The gaps a picture shows between them are the hand model's own thin fingers, spaced at its
         knuckles: measured, not a spread) */
      openFingers(P);
      if (o.bare) { if (MYARMS.petal) MYARMS.petal.visible = false; return; }
      /* THE PETAL: one of the handful's own (the same picture, the same marigold, the same shading: a copy of the handfuls'
         drawing, so no new program is built on screen), lying on the middle of his palm, from the hand as it is drawn */
      if (!MYARMS.petal) { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), petalAirMat, 1); im.frustumCulled = false; im.count = 1;
        im.setColorAt(0, new THREE.Color().setHSL(0.12, 0.98, 0.53, THREE.SRGBColorSpace)); im.instanceColor.needsUpdate = true; world.add(im); MYARMS.petal = im;
        /* (v35.0: AND IT LIES ON HIS PALM: with nothing under it it hung there. The soft shade every person of this chapter stands on, cut to a petal's size) */
        const sm = blobMat.clone(); sm.opacity = 0.62; sm.polygonOffsetUnits = -36000; mats.push(sm); const sh = MYARMS.shade = new THREE.Mesh(blobGeo, sm); sh.frustumCulled = false; sh.renderOrder = 2; sh.matrixAutoUpdate = false; im.add(sh); }      // (the petal's own child: shown, hidden and taken away with it; laid 3 mm toward the eye, or the mound of the thumb cut it along an edge)
      const a = armsOf(P) && armsOf(P).R; if (!a) { MYARMS.petal.visible = false; return; }
      a.hand.updateWorldMatrix(true, false); a.hand.getWorldPosition(_ohP); a.hand.getWorldQuaternion(_ohQ);
      _ohF.copy(a.fL).applyQuaternion(_ohQ).normalize(); _ohN.copy(a.nL).applyQuaternion(_ohQ).normalize();
      _ohP.addScaledVector(_ohF, a.palm * 0.95).addScaledVector(_ohN, 0.022 + OPENHAND.lift);
      _ohA.copy(_ohF).applyAxisAngle(_ohN, OPENHAND.turn); _ohY.crossVectors(_ohN, _ohA).normalize(); _ohA.crossVectors(_ohY, _ohN).normalize();
      _ohM.makeBasis(_ohA, _ohY, _ohN).scale(_ohS.set(OPENHAND.petal, OPENHAND.petal, 1)).setPosition(_ohP);
      MYARMS.petal.setMatrixAt(0, _ohM); MYARMS.petal.instanceMatrix.needsUpdate = true; MYARMS.petal.visible = true;
      { const sh = MYARMS.shade, s = OPENHAND.petal; _ohP.addScaledVector(_ohN, -0.95 * OPENHAND.lift); _ohP.x += (-lx - fx) * 0.0021; _ohP.z += (-lz - fz) * 0.0021;
        sh.matrix.makeBasis(_ohA, _ohN, _ohY.negate()).scale(_ohS.set(s * 1.12, 1, s * 0.86)).setPosition(_ohP); sh.matrixWorldNeedsUpdate = true; }
    }
    /* (his arms are a copy of the engine's own hand: its shape and its pictures are the engine's, drawn in every
       chapter's play, and never this chapter's to dispose. dispose() takes them out of the world before it disposes
       what is left there, and gives back only what this copy made: its materials and its bone sheet) */
    function myArmsDrop() {
      /* (the petal on his palm: its own sheet of places and its own square; its drawing is the handfuls', never this one's to dispose) */
      if (MYARMS.petal) { const im = MYARMS.petal; if (im.parent) im.parent.remove(im); im.geometry.dispose(); im.dispose(); MYARMS.petal = null; }
      MYARMS.left = null;
      const G = MYARMS.G; if (!G) return;
      if (G.parent) G.parent.remove(G);
      G.traverse(o => { if (o.isSkinnedMesh && o.skeleton) o.skeleton.dispose(); if (o.isMesh) for (const m of [].concat(o.material)) m.dispose(); });
      MYARMS.G = null; MYARMS.P = null; MYARMS.made = false;
    }
    let auraK = 0;
    function auraAt(k, t) {
      const A = aura; auraK = k;
      A.g.visible = k > 0.002; if (!A.g.visible) return;
      const br = 0.86 + 0.14 * Math.sin(t * 2 * Math.PI / 5.2);
      A.shade.material.opacity = AURA_K.shade * k;
      A.hue.material.color.setHex(AURA.hue); A.hue.material.opacity = AURA_K.hue * k * br;
      A.glow.material.color.setHex(AURA.glow); A.glow.material.opacity = AURA_K.glow * k * (1.1 - 0.2 * br);
      A.rays.material.color.setHex(AURA.glow); A.rays.material.opacity = AURA_K.rays * k * br; A.rays.material.rotation = t * 0.06;
      A.pool.material.color.setHex(AURA.hue); A.pool.material.opacity = AURA_K.pool * k * br;
      { const u = (((t / 5.2) % 1) + 1) % 1, d = 1.5 + 1.3 * u; A.ring.scale.set(d, d, 1); A.ring.material.color.setHex(AURA.glow); A.ring.material.opacity = AURA_K.ring * k * Math.sin(Math.PI * u) * (1 - 0.5 * u); }
      const P = A.pts.geometry.attributes.position, V = A.pts.geometry.attributes.color; A.tm.setHex(AURA.mote);
      A.seed.forEach((s, i) => { const u = (((t / s.T + s.ph) % 1) + 1) % 1, a = s.a + s.sw * Math.sin(u * 4.4 + s.ph * 6.283), rr = s.rad * (1 - 0.3 * u);
        const mx = Math.cos(a) * rr, mz = Math.sin(a) * rr * 0.7;
        P.setXYZ(i, mx, 0.08 + s.top * u, mz > -0.05 && Math.abs(mx) < 0.55 ? -mz - 0.3 : mz - 0.1);     // (one that would rise before his body goes behind it: a mote on a face is a speck on a lip, v25.5)
        const al = AURA_K.mote * k * Math.pow(Math.sin(Math.PI * u), 1.4) * (0.55 + 0.45 * Math.sin(t * 3.1 + s.ph * 40));
        V.setXYZ(i, A.tm.r * al, A.tm.g * al, A.tm.b * al); });
      P.needsUpdate = true; V.needsUpdate = true;
    }

    /* ---- THE MORNING'S MIST (day two): a few wide soft sheets low over the turf, drifting; they thin as the light opens */
    const mist = (() => {
      const g = new THREE.Group(); dayTwo.add(g);
      const t0 = tex(makeGlow(THREE, cnv)), rnd = rng(6611), list = [];
      /* (seeded places over the turf, and eight said ones where the morning is looked at: before the chief bench, across
         the middle, by the west tents. The first fourteen were all seeded, faint, and none stood in the picture play
         begins the morning on: photographed three times, and not there) */
      const at = [[4.2, 6.0], [7.6, 6.6], [1.2, 8.4], [-3.2, 4.8], [-6.5, 8.6], [0.4, 0.2], [5.4, 1.0], [-5.2, -3.0]];
      for (let i = 0; i < (LOW ? 6 : 10); i++) at.push([TURF.x0 + rnd() * (TURF.x1 - TURF.x0), TURF.z0 + 2 + rnd() * (TURF.z1 - TURF.z0 - 3)]);
      for (const [x, z] of at) {
        const m = new THREE.SpriteMaterial({ map: t0, color: 0xffeccc, transparent: true, opacity: 0, depthWrite: false, fog: false }); mats.push(m);
        const s = new THREE.Sprite(m);
        s.scale.set(9 + rnd() * 7, 1.2 + rnd() * 0.9, 1); s.position.set(x, 0.34 + rnd() * 0.26, z); s.renderOrder = 2; g.add(s);
        list.push({ s, x, z, a: 0.5 + rnd() * 0.25, v: (rnd() - 0.5) * 0.12, ph: rnd() * 6.283 });
      }
      return { g, list };
    })();
    let mistK = 1;
    function mistTick(t) {
      if (!dayTwo.visible) return;
      for (const m of mist.list) { m.s.position.x = m.x + Math.sin(t * 0.05 + m.ph) * 1.4 + m.v * ((t % 40) - 20); m.s.material.opacity = m.a * mistK * (0.8 + 0.2 * Math.sin(t * 0.21 + m.ph)); }
    }

    /* ---- THE NIGHT'S FLAMES (§4.2: "the candles on the offering tables burning low in the dark"). One flame drawn on
       the wick of every candle that stands on the tables (their tops are the tables' own list: b_world2.js), each
       with its own flicker and lean, turned to the lens, and a soft glow round it. The light they give is the look's
       own key (NIGHT: warm and low, from before the tables), never a lamp a flame (v15.1). Drawn only at night. */
    const flames = (() => {
      const L = stageList.flames || [], n = L.length;
      const gF = new THREE.PlaneGeometry(1, 1); gF.translate(0, 0.5, 0);           // (a flame stands on its wick)
      const mF = B({ map: tex(makeFlame(THREE, cnv)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide });
      const mG = B({ map: tex(makeGlow(THREE, cnv)), color: 0xff9a3c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.6, side: THREE.DoubleSide });
      const imF = new THREE.InstancedMesh(gF, mF, Math.max(1, n)), imG = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mG, Math.max(1, n));
      imF.frustumCulled = false; imG.frustumCulled = false; imF.renderOrder = 4; imG.renderOrder = 3; imF.count = n; imG.count = n;
      nightG.add(imG); nightG.add(imF); owned.push(imF); owned.push(imG);
      const rnd = rng(7733), seed = L.map(() => ({ ph: rnd() * 6.283, f: 7 + rnd() * 6, g: 1.3 + rnd() * 1.4 }));
      return { L, imF, imG, seed };
    })();
    /* ---- THE HALL'S CANDLES (v26.18): a flame on each wick in the room (b_world1h.js HCAND), drawn with the inside
       (hallIn) and so only while it is, each with its own flicker: the night's flame and glow, a stream of their own,
       the glow lower in a lit room */
    const hallFlames = (() => {
      const L = stageList.hallFlames || [], n = L.length;
      const gF = new THREE.PlaneGeometry(1, 1); gF.translate(0, 0.5, 0);
      const mF = B({ map: tex(makeFlame(THREE, cnv)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide });
      const mG = B({ map: tex(makeGlow(THREE, cnv)), color: 0xff9a3c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.35, side: THREE.DoubleSide });
      const imF = new THREE.InstancedMesh(gF, mF, Math.max(1, n)), imG = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mG, Math.max(1, n));
      imF.frustumCulled = false; imG.frustumCulled = false; imF.renderOrder = 4; imG.renderOrder = 3; imF.count = n; imG.count = n;
      hallIn.add(imG); hallIn.add(imF); owned.push(imF); owned.push(imG);
      const rnd = rng(7734), seed = L.map(() => ({ ph: rnd() * 6.283, f: 7 + rnd() * 6, g: 1.3 + rnd() * 1.4 }));
      return { L, imF, imG, seed };
    })();
    const _flp = new THREE.Vector3(), _fls = new THREE.Vector3(), _flc = new THREE.Vector3();
    function flamesTick(t) {
      if (!nightG.visible || !flames.L.length) return;
      flameSetTick(flames, t);
    }
    function hallFlamesTick(t) {
      if (!hallIn.visible || !hallFlames.L.length) return;
      flameSetTick(hallFlames, t);
    }
    /* (one set of flames turned to the lens and flickered: the night's body, moved out whole and unchanged) */
    function flameSetTick(F, t) {
      camera.getWorldPosition(_flc);
      F.L.forEach((c, i) => { const sd = F.seed[i], fl = 0.82 + 0.12 * Math.sin(t * sd.f + sd.ph) + 0.06 * Math.sin(t * sd.f * 2.7 + sd.ph * 3);
        const ry = Math.atan2(_flc.x - c.x, _flc.z - c.z);
        _pte.set(0, ry, 0.07 * Math.sin(t * sd.g + sd.ph), 'YXZ'); _ptq.setFromEuler(_pte);
        F.imF.setMatrixAt(i, _wm.compose(_flp.set(c.x, c.y - 0.004, c.z), _ptq, _fls.set(0.04 * c.s * (1.1 - 0.12 * fl), 0.095 * c.s * fl, 1)));
        const gs = 0.56 * c.s * (0.88 + 0.22 * fl);
        _pte.set(0, ry, 0, 'YXZ'); _ptq.setFromEuler(_pte);
        F.imG.setMatrixAt(i, _wm.compose(_flp.set(c.x, c.y + 0.045 * c.s, c.z), _ptq, _fls.set(gs, gs, 1))); });
      F.imF.instanceMatrix.needsUpdate = true; F.imG.instanceMatrix.needsUpdate = true;
    }

    /* ---- THE RENTED ROOM (§4.2: "his bai sri on the sill of a rented room, beside his bag"): a window, its sill and the
       wall round it, and nothing else of a room: a pocket set far past the far plane, so the ground and the room never
       see one another (v8.9: distance does the hiding). His bai sri and his bag (chapter 2's own: reuseInEpisode) are
       the real models. Outside it is the real sky (the stage moves the sky there for the shot: skyAt), dark ground, a
       rain tree and the line of trees, dark against it. */
    const ROOM = { x: 300, z: 300, sill: 0.94, wall: 300 - 1.7, w: 0.92, h: 1.25 };
    const roomG = new THREE.Group(); world.add(roomG);
    const room = { ring: null, ringMat: null, ground: null, sync: null, tree: [] };
    function buildRoom() {
      const X = ROOM.x, Zw = ROOM.wall, sl = ROOM.sill, top = sl + ROOM.h, hw = ROOM.w / 2;
      const mWall = M({ color: 0xcfc6b2, roughness: 0.96 }), mWood = M({ color: 0x5c3d27, roughness: 0.72 });
      /* (the ground outside is a shape, not a lit surface: nothing lights a field before dawn) */
      const mGround = B({ color: 0x070a07 }); room.ground = mGround;
      /* the wall round the opening (narrow enough that a phone's frame holds both its sides), and the reveal's wood */
      box(mWall, X - hw - 1.0, 1.5, Zw, 2.0, 3.0, 0.16); box(mWall, X + hw + 1.0, 1.5, Zw, 2.0, 3.0, 0.16);
      box(mWall, X, sl / 2, Zw, ROOM.w, sl, 0.16); box(mWall, X, (top + 3.0) / 2, Zw, ROOM.w, 3.0 - top, 0.16);
      box(mWood, X - hw - 0.02, sl + ROOM.h / 2, Zw, 0.05, ROOM.h, 0.2); box(mWood, X + hw + 0.02, sl + ROOM.h / 2, Zw, 0.05, ROOM.h, 0.2); box(mWood, X, top + 0.02, Zw, ROOM.w + 0.09, 0.05, 0.2);
      /* the sill: a deep board, proud of the wall on the room's side */
      box(mWood, X, sl - 0.025, Zw + 0.13, ROOM.w + 0.2, 0.05, 0.5);
      /* two shutters, folded back against the wall outside */
      for (const sx of [-1, 1]) box(mWood, X + sx * (hw + 0.3), sl + ROOM.h / 2, Zw - 0.11, 0.46, ROOM.h, 0.035);
      /* the dark ground outside */
      floor(mGround, X - 90, ROOM.z - 110, X + 90, Zw - 0.2, -0.3);
      flush(roomG);
      /* his bai sri at the sill's inner edge; his bag behind it and to its right, against the reveal */
      stand('w3baisri', X - 0.15, sl, Zw + 0.21, 0.6, { s: BAI.s, near: true, parent: roomG });
      stand('e4bag', X + 0.2, sl, Zw + 0.05, -0.3, { parent: roomG });
      /* (the tree outside is a shape against the sky until the light comes: its own paint is held down, and let up as
         the window pales) */
      room.tree = [];
      stand('e4raintree', X - 3.6, -0.3, Zw - 27, 1.2, { h: 10.5, lift: 1, parent: roomG, done: (m) => m.traverse(q => { if (q.isMesh) { q.material.color.setScalar(0.05); room.tree.push(q.material); } }) });
      /* the line of trees round it: the ground's own ring again, low and far, its picture darkened to a shape against
         the sky (the ring's picture is laid on its material when it has loaded: this one takes it then) */
      if (stageList.ring) { const r0 = stageList.ring, mt = r0.material.clone(); mats.push(mt); mt.fog = false; mt.color.set(0x0b0f0b);
        const r2 = new THREE.Mesh(r0.geometry, mt); r2.scale.y = 0.5; r2.position.set(X, r0.position.y * 0.5 - 0.3, ROOM.z); r2.renderOrder = -5; roomG.add(r2); room.ring = r2; room.ringMat = mt;
        room.sync = () => { if (r0.material.map && mt.map !== r0.material.map) { mt.map = r0.material.map; mt.needsUpdate = true; } r2.visible = r0.visible; }; }
    }
    buildRoom();

    /* ---- THE ROLLED MATS (ending A: "New ones roll the mats, bro."): a stack by the west tents, one at each of the two
       who roll, the two on Ton's arms and the one the young man carries, and his own, carried in the hands' own pass
       and then laid on the stack. The model is one rolled reed mat, 1.2 m long along its own x, lying on the ground
       (made his way: a checked picture on white, then Meshy: masters/v26.0/make.sh) */
    const matsG = new THREE.Group(); world.add(matsG); matsG.visible = false;
    const MATS_AT = { x: -6.25, z: 1.9, ry: 0.32 };
    /* (v26.18: ending A is inside the hall. The whole picture of the mats (the stack, those who roll, the one who carries,
       his own walk) is carried as it was built to the back of the hall: MATD, from its place on the turf to the floor
       between the door and the hall's last rows of mats. What the film sets by a place in the world, it sets less MATD) */
    const MATD = { x: 4.8, y: HALL.floor, z: -27.45 };
    matsG.position.set(MATD.x, MATD.y, MATD.z);
    const rolled = { stack: [], own: null, ton: [], carry: null, rolls: [] };
    { const c = Math.cos(MATS_AT.ry), sn = Math.sin(MATS_AT.ry), rnd = rng(3391);
      /* (v26.2 debug: a roll is 0.232 m thick (tools/probes/glbbox.mjs w3matroll); laid 0.16 apart and 0.128 a level they
         sank into one another, the stack a solid bank of stripes. Side by side now, each level in the hollow between two
         below it: 0.24 apart, 0.2 a level. Then 0.27 apart: each roll's own small turn (up to 0.05 between two) brought
         two 0.232 rolls together at their ends, measured in ending A by tools/probes/clipscan.mjs; the hollow above two
         0.27 apart is 0.19 up, so 0.2 a level still rests each on the two below) */
      const at = (dz, lvl, dx = 0) => { const lx = dx + (rnd() - 0.5) * 0.08; return stand('w3matroll', MATS_AT.x + lx * c + dz * sn, lvl * 0.2, MATS_AT.z - lx * sn + dz * c, MATS_AT.ry + (rnd() - 0.5) * 0.05, { parent: matsG }); };
      for (const [dz, lvl] of [[-0.27, 0], [0, 0], [0.27, 0], [-0.135, 1], [0.135, 1]]) rolled.stack.push(at(dz, lvl));
      rolled.own = at(0, 2); rolled.own.visible = false;                           // his own: the stack's top, once he has laid it there
      for (let i = 0; i < 2; i++) rolled.ton.push(stand('w3matroll', 0, 0, 0, 0, { parent: matsG, moves: true }));
      rolled.carry = stand('w3matroll', 0, 0, 0, 0, { parent: matsG, moves: true });
      for (let i = 0; i < 2; i++) rolled.rolls.push(stand('w3matroll', 0, 0, 0, 0, { parent: matsG, moves: true })); }
    const handMatHolder = new THREE.Group();
    const handMat = stand('w3matroll', 0, 0, 0, 0, { s: 0.8, near: true, parent: handMatHolder });
    /* a mat lying across a person's two forearms (`n`: the second lies on the first). v26.2 debug (Chad's picture of ending
       A, 13 Nov 2026: Ton's cupped hands stood out of the front of his two mats, the mats sunk through his forearms and into
       each other): they LIE on his arms now. A mat's foot is its model's origin; it is set on his forearms' tops where it
       crosses them, 13 cm back from his wrists (each forearm's bone line there, from its elbow to its wrist, raised by a
       forearm's half-thickness), and the second on the first, 0.226 m up (a roll is 0.232 thick: the upper sits 6 mm into
       the one below, as one soft roll does on another). Read off his own bones on
       every frame, so his take's breathing carries them */
    const _mtv = new THREE.Vector3(), _mte = new THREE.Vector3(), _mtw = new THREE.Vector3(), _mpL = new THREE.Vector3(), _mpR = new THREE.Vector3();
    const FOREARMS = { L: /^(mixamorig:?)?LeftForeArm$/, R: /^(mixamorig:?)?RightForeArm$/ };
    function matOnArms(g, P, n = 0) { const m = handsMid(P, _mtv); if (!m) return false; const ry = P.group.rotation.y;
      if (!P.foreL) for (const k in P.bone) { if (FOREARMS.L.test(k)) P.foreL = P.bone[k]; if (FOREARMS.R.test(k)) P.foreR = P.bone[k]; }
      let top = m.y;
      if (P.foreL && P.foreR && P.handL && P.handR) { let y = 0;
        for (const [fb, hb] of [[P.foreL, P.handL], [P.foreR, P.handR]]) { fb.getWorldPosition(_mte); hb.getWorldPosition(_mtw);
          const k = Math.min(1, 0.13 / Math.max(0.05, _mte.distanceTo(_mtw))); y += _mtw.y + (_mte.y - _mtw.y) * k; }
        top = y / 2; }
      /* (v26.18, in the hall: his 'give' take holds the forearms sloping down to open palms, and the roll laid at the
         forearms' point 13 cm up from the wrists hung 10 cm over his empty palms, photographed in ending A. It lies on
         the palms now: its foot 2 cm over the higher wrist's joint, a little nearer the palms) */
      /* (v26.18, ending A on build 12, photographed: laid by the higher wrist alone, the roll touched one hand's fingertips
         and stood 5 cm over the other palm, his 'give' holding that hand lower. It lies on BOTH palms now: each palm's
         middle, halfway from its wrist to its middle finger's root and 1.5 cm up to the skin of a palm turned up, the
         roll's foot on the line between the two and turned to its slope) */
      if (P.knL === undefined) { P.knL = P.knR = null;
        for (const k in P.bone) { if (/^(mixamorig:?)?LeftHandMiddle1$/.test(k)) P.knL = P.bone[k]; if (/^(mixamorig:?)?RightHandMiddle1$/.test(k)) P.knR = P.bone[k]; } }
      if (P.knL && P.knR) {
        P.handL.getWorldPosition(_mpL).lerp(P.knL.getWorldPosition(_mte), 0.5); _mpL.y += 0.015;
        P.handR.getWorldPosition(_mpR).lerp(P.knR.getWorldPosition(_mtw), 0.5); _mpR.y += 0.015;
        const yw = ry + (n ? 0.07 : -0.04), dl = (_mpR.x - _mpL.x) * Math.cos(yw) - (_mpR.z - _mpL.z) * Math.sin(yw);   // (the right palm along the roll's length from the left: its local x, turned by the yaw)
        const tilt = Math.abs(dl) > 0.02 ? Math.atan((_mpR.y - _mpL.y) / dl) : 0;
        g.position.set((_mpL.x + _mpR.x) / 2, (_mpL.y + _mpR.y) / 2 + n * 0.226, (_mpL.z + _mpR.z) / 2); if (g.parent === matsG) g.position.sub(matsG.position);
        g.rotation.set(0, yw, tilt); g.visible = true; return true; }
      const wy = Math.max(P.handL.getWorldPosition(_mte).y, P.handR.getWorldPosition(_mtw).y) - 0.02, back = top > wy ? 0.07 : 0.13; top = Math.min(top, wy);
      g.position.set(m.x - Math.sin(ry) * back, top + 0.04 + n * 0.226, m.z - Math.cos(ry) * back); if (g.parent === matsG) g.position.sub(matsG.position);
      g.rotation.set(0, ry + (n ? 0.07 : -0.04), 0); g.visible = true; return true; }

    /* ---- THE BULBS AT DUSK (ending B: "the bulbs under the shed's roof come on"): a string of bare bulbs along the eaves
       of the chief canopy and the three tents, each a small warm glow turned to the lens, and the pool of their light
       on the carpets before his bench. Painted light, never a lamp (v15.1). Drawn only at dusk. */
    const duskG = new THREE.Group(); world.add(duskG); duskG.visible = false;
    const bulbs = (() => {
      const L = [];
      const edge = (T0, w, e, ry, sides) => { const C = tentCorners(T0.x, T0.z, w, ry || 0);
        for (const k of sides) { const a = C[k], b = C[(k + 1) % 4], n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.55));
          for (let i = 0; i <= n; i++) { const u = i / n, sag = Math.sin(Math.PI * ((u * 3) % 1)) * 0.05; L.push({ x: lp(a[0], b[0], u), y: e + 0.07 - sag, z: lp(a[1], b[1], u) }); } } };
      edge(CHIEF, CHIEF.w + 0.12, CHIEF.eave, CHIEF.ry, [0, 1, 2, 3]);
      for (const T0 of [TENT_W1, TENT_W2, TENT_E]) edge(T0, TENT.w + 0.12, TENT.eave, 0, [0, 1, 2, 3]);
      const n = L.length, mG = B({ map: tex(makeGlow(THREE, cnv)), color: 0xffb060, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide });
      const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mG, Math.max(1, n)); im.count = n; im.frustumCulled = false; im.renderOrder = 4; duskG.add(im); owned.push(im);
      /* the pool of their light: a soft warm disc on the ground under the chief canopy and before it */
      const mP = B({ map: mG.map, color: 0xffa050, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.3 });
      const g0 = new THREE.PlaneGeometry(1, 1); g0.rotateX(-Math.PI / 2);
      const [px, pz] = benchAt(0.2, 1.3), pool = new THREE.Mesh(g0, mP); pool.position.set(px, 0.022, pz); pool.scale.set(8.5, 1, 7); pool.renderOrder = 3; duskG.add(pool); owned.push(pool);
      const rnd = rng(8812), seed = L.map(() => rnd() * 6.283);
      return { L, im, seed };
    })();
    function bulbsTick(t) {
      if (!duskG.visible || !bulbs.L.length) return;
      camera.getWorldPosition(_flc);
      bulbs.L.forEach((c, i) => { const s = 0.3 * (0.94 + 0.06 * Math.sin(t * 2.3 + bulbs.seed[i]));
        _pte.set(0, Math.atan2(_flc.x - c.x, _flc.z - c.z), 0, 'YXZ'); _ptq.setFromEuler(_pte);
        bulbs.im.setMatrixAt(i, _wm.compose(_flp.set(c.x, c.y, c.z), _ptq, _fls.set(s, s, 1))); });
      bulbs.im.instanceMatrix.needsUpdate = true;
    }

    /* ---- HIS COUNTER AT NIGHT (the opening film, §4.0: "The laptop and notebook stand on a dark slice of his counter and
       nothing else of the shop is loaded"): a pocket set far past the far plane (v8.9), laid out as chapter 2's counter
       is (he sits on its -z side and looks +z): his laptop, its screen the forum's thread chapter 2 ended on (that
       chapter's own drawing and its own words, read from the chapter itself so the two can never differ); his notebook,
       its next page; his bag; a folded white shirt. One lamp: the look's own key (COUNTER) and a pool of it painted on
       the glass. */
    /* (along the glass, from his right hand to his left: his laptop, square to him; his notebook; then what he takes, the
       folded shirt before his bag, one behind the other so a phone's frame holds both) */
    const DESK = { x: -300, z: 300, top: 0.92, lap: [-0.2, 0.0], book: [0.3, -0.02], shirt: [0.73, -0.14], bag: [0.74, 0.2] };
    const LAP_UV = [0.99236, 0.60901, 0.003275, 0.19951];                       // the screen's own island on the model's sheet (measured for chapter 2: its LAP.uv)
    const deskG = new THREE.Group(); world.add(deskG); deskG.visible = false;
    const desk = { lapX: null, lapT: null, lapM: null, lapG: null, lapSig: '', fit: null, pageX: null, pageT: null, page: null, pageSig: '', bag: null, shirt: null, book: null };
    function buildDesk() {
      const X = DESK.x, Z = DESK.z, top = DESK.top;
      const mTop = M({ color: 0x2a1c12, roughness: 0.42 }), mEdge = M({ color: 0x191009, roughness: 0.7 }), mWall = M({ color: 0x15100c, roughness: 1 });
      box(mTop, X, top - 0.02, Z, 2.6, 0.04, 0.95); box(mEdge, X, (top - 0.04) / 2, Z + 0.1, 2.6, top - 0.04, 0.7);
      wall(mWall, X + 4, Z + 2.2, X - 4, Z + 2.2, 0, 3.4);                       // the dark of the shop behind it
      flush(deskG);
      /* the lamp's pool on the glass */
      { const mP = B({ map: tex(makeGlow(THREE, cnv)), color: 0xffb870, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.22 });
        const g0 = new THREE.PlaneGeometry(1, 1); g0.rotateX(-Math.PI / 2); const pool = new THREE.Mesh(g0, mP); pool.position.set(X + 0.1, top + 0.002, Z - 0.02); pool.scale.set(2.2, 1, 1.3); pool.renderOrder = 3; deskG.add(pool); owned.push(pool); }
      /* HIS LAPTOP: the model's own screen takes a drawn sheet (always mapped; only its colour lights it: v15.1) */
      { const [c, x] = cnv(1024); c.height = 720; x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 720);
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.repeat.set(LAP_UV[0], LAP_UV[1]); t.offset.set(LAP_UV[2], LAP_UV[3]);
        desk.lapX = x; desk.lapT = t; desk.lapM = B({ color: 0x050608, map: t });
        if (have('filmlaptop')) parseOnce('filmlaptop').then(({ scene: src }) => { if (!alive) return;
          const g = src.clone(true); g.position.set(X + DESK.lap[0], top, Z + DESK.lap[1]); g.rotation.y = -Math.PI / 2;
          g.traverse(o => { if (!o.isMesh) return; o.castShadow = false; const m = o.material; o.material = (m && m.name === 'screen') ? desk.lapM : m.clone(); if (o.material !== desk.lapM) mats.push(o.material); });
          deskG.add(g); desk.lapG = g; }).catch(err => { console.warn('filmlaptop failed to load', err); if (ctx.loadFail) ctx.loadFail('filmlaptop', err); });
        else waiting.add('filmlaptop'); }
      /* HIS NOTEBOOK, open, and its page: a drawn sheet laid ON the model's own pages (they bow up from the spine: a
         grid each of whose points is dropped onto the page under it, chapter 2's way) */
      { const bk = new THREE.Group(); bk.position.set(X + DESK.book[0], top, Z + DESK.book[1]); bk.rotation.y = 0.05; deskG.add(bk); desk.book = bk;
        const [c, x] = cnv(1024); c.height = 640; const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
        const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.28), M({ map: t, roughness: 0.85 })); pg.rotation.set(-Math.PI / 2, 0, Math.PI); pg.position.y = 0.0135; pg.visible = false; bk.add(pg); owned.push(pg);
        desk.pageX = x; desk.pageT = t; desk.page = pg;
        if (have('e4notebook')) parseOnce('e4notebook').then(({ scene: src }) => { if (!alive) return;
          const m = src.clone(true); m.rotation.set(0, Math.PI, 0); m.updateMatrixWorld(true);
          const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()); m.scale.setScalar(0.46 / sz.x); m.updateMatrixWorld(true); bb.setFromObject(m);
          m.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); m.traverse(o => { if (o.isMesh) o.castShadow = false; });
          bk.add(m); bk.updateWorldMatrix(true, true);
          /* (25 Dec 2026, R239: the wait) WHERE MANY RAYS THAT FALL STRAIGHT DOWN MEET A MODEL: the library's own answer, ray by ray, each asked only of the triangles that lie over or under it, in the model's own order: the same numbers to the last bit. (All 441 through all 40,000 triangles of the book were 8 to 12 s of a slow phone's
             wait.) `O` where each begins, in the world; `meshes` stand where they stand; -> what each meets first, or undefined */
          const fallOn = (meshes, O) => { const C = 0.01, cells = new Map(), hits = O.map(() => []), rc = new THREE.Raycaster(), dn = new THREE.Vector3(0, -1, 0), v = new THREE.Vector3(), cell = (x, z) => Math.floor(x / C) * 100003 + Math.floor(z / C);
            O.forEach((o, r) => { const k = cell(o.x, o.z); if (cells.has(k)) cells.get(k).push(r); else cells.set(k, [r]); });
            for (const m of meshes) { const g = m.geometry, P = g.attributes.position, ix = g.index, n = ix ? ix.count : P.count, X = new Float64Array(P.count), Z = new Float64Array(P.count), L = O.map(() => null);
              if (Array.isArray(m.material) || g.morphAttributes.position) { O.forEach((o, r) => { rc.set(o, dn); m.raycast(rc, hits[r]); }); continue; }
              for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); X[i] = v.x; Z[i] = v.z; }
              for (let i = 0; i + 2 < n; i += 3) { const a = ix ? ix.getX(i) : i, b = ix ? ix.getX(i + 1) : i + 1, c = ix ? ix.getX(i + 2) : i + 2, e = 1e-5, x0 = Math.min(X[a], X[b], X[c]) - e, x1 = Math.max(X[a], X[b], X[c]) + e, z0 = Math.min(Z[a], Z[b], Z[c]) - e, z1 = Math.max(Z[a], Z[b], Z[c]) + e;
                for (let p = Math.floor(x0 / C); p <= Math.floor(x1 / C); p++) for (let q = Math.floor(z0 / C); q <= Math.floor(z1 / C); q++) for (const r of cells.get(p * 100003 + q) || []) if (O[r].x >= x0 && O[r].x <= x1 && O[r].z >= z0 && O[r].z <= z1) (L[r] = L[r] || []).push(a, b, c); }
              if (!g.boundingSphere) g.computeBoundingSphere(); const t = new THREE.Mesh(new THREE.BufferGeometry(), m.material); t.geometry.setAttribute('position', P); t.geometry.boundingSphere = g.boundingSphere; t.matrixWorld.copy(m.matrixWorld);
              O.forEach((o, r) => { if (!L[r]) return; t.geometry.setIndex(L[r]); rc.set(o, dn); t.raycast(rc, hits[r]); }); }
            return hits.map(h => h.sort((a, b) => a.distance - b.distance)[0]); };
          const g = new THREE.PlaneGeometry(0.42, 0.28, 48, 8), pos = g.attributes.position, meshes = []; m.traverse(q => { if (q.isMesh) meshes.push(q); });
          const O = Array.from({ length: pos.count }, (_, i) => bk.localToWorld(new THREE.Vector3(-pos.getX(i), 0.3, pos.getY(i))));      // (the plane's (x, y) is the book's (-x, z))
          fallOn(meshes, O).forEach((hit, i) => pos.setZ(i, (hit ? bk.worldToLocal(hit.point).y : 0.04) + 0.0015 - pg.position.y));
          g.computeVertexNormals(); pg.geometry.dispose(); pg.geometry = g; pg.visible = true;
        }).catch(err => { console.warn('e4notebook failed to load', err); if (ctx.loadFail) ctx.loadFail('e4notebook', err); });
        else waiting.add('e4notebook'); }
      /* what he takes: his bag, and a folded white shirt */
      desk.bag = stand('e4bag', X + DESK.bag[0], top, Z + DESK.bag[1], 0.2, { parent: deskG });
      /* (the shirt was modelled standing, as its picture showed it: laid on its back here, its collar away from him) */
      desk.shirt = stand('w3shirt', X + DESK.shirt[0], top, Z + DESK.shirt[1], Math.PI - 0.12, { parent: deskG, done: (m) => { m.rotation.x = -Math.PI / 2; m.position.set(0, 0.026, 0.156); } }); desk.shirt.visible = false;
    }
    buildDesk();
    /* a point of the laptop's screen in the room, by where it is drawn on the screen's sheet (px of 1024 x 720): the
       screen is a flat piece of the model, so its own points and their places on the sheet give the plane (a least
       squares fit of place = A [u, v, 1], solved once the model has landed: chapter 2's lapPoint) */
    const _dkv = new THREE.Vector3();
    function deskScreen(cx, cy) {
      if (!desk.fit) { const g = desk.lapG; if (!g) return null;
        let mesh = null; g.traverse(o => { if (o.isMesh && o.material === desk.lapM) mesh = o; });
        const P = mesh && mesh.geometry.attributes.position, U = mesh && mesh.geometry.attributes.uv; if (!P || !U) return null;
        const Sm = [0, 0, 0, 0, 0, 0, 0, 0, 0], Bm = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
        for (let i = 0; i < P.count; i++) { const a = [U.getX(i), U.getY(i), 1], q = [P.getX(i), P.getY(i), P.getZ(i)];
          for (let r = 0; r < 3; r++) { for (let c2 = 0; c2 < 3; c2++) Sm[r * 3 + c2] += a[r] * a[c2]; for (let k = 0; k < 3; k++) Bm[r][k] += a[r] * q[k]; } }
        const m3 = new THREE.Matrix3().set(Sm[0], Sm[1], Sm[2], Sm[3], Sm[4], Sm[5], Sm[6], Sm[7], Sm[8]);
        if (Math.abs(m3.determinant()) < 1e-14) return null;
        const e = m3.invert().elements;                                         // (column-major: row r of column c at e[c * 3 + r])
        desk.fit = { mesh, X: [0, 1, 2].map(r => [0, 1, 2].map(k => e[r] * Bm[0][k] + e[3 + r] * Bm[1][k] + e[6 + r] * Bm[2][k])) }; }
      const u = (cx / 1024 - LAP_UV[2]) / LAP_UV[0], v = (1 - cy / 720 - LAP_UV[3]) / LAP_UV[1], Xf = desk.fit.X;
      desk.fit.mesh.updateWorldMatrix(true, false);
      desk.fit.mesh.localToWorld(_dkv.set(u * Xf[0][0] + v * Xf[1][0] + Xf[2][0], u * Xf[0][1] + v * Xf[1][1] + Xf[2][1], u * Xf[0][2] + v * Xf[1][2] + Xf[2][2]));
      return [_dkv.x, _dkv.y, _dkv.z];
    }
    /* a point of the notebook's page in the room, by where it is on the page's sheet (px of 1024 x 640) */
    function deskPage(cx, cy) { const pg = desk.page; if (!pg) return null; pg.updateWorldMatrix(true, false); pg.localToWorld(_dkv.set((cx / 1024 - 0.5) * 0.42, (0.5 - cy / 640) * 0.28, 0.012)); return [_dkv.x, _dkv.y, _dkv.z]; }
    /* THE SCREEN, drawn when what it shows changes: the thread chapter 2 ended on (its `post` page), and over its answer
       box what he has typed so far (n letters), the caret, and its button once it is sent; `on` 0 is a dark screen */
    function deskLap(on, n, caret, sent) {
      if (!desk.lapX) return;
      const sig = on ? [n, caret ? 1 : 0, sent ? 1 : 0].join('|') : 'off'; if (sig === desk.lapSig) return; desk.lapSig = sig;
      desk.lapM.color.setRGB(on ? 1 : 0.02, on ? 1 : 0.024, on ? 1 : 0.03);
      if (!on) return;
      const x = desk.lapX, C2 = (window.__CHAPTERS__ && window.__CHAPTERS__.e4c2) || {}, CW = FX1 - FX0;
      drawForum(x, { words: C2.words || {}, mode: 'post' });
      const rr = (px, py, w, h, r) => { x.beginPath(); x.moveTo(px + r, py); x.lineTo(px + w - r, py); x.quadraticCurveTo(px + w, py, px + w, py + r); x.lineTo(px + w, py + h - r);
        x.quadraticCurveTo(px + w, py + h, px + w - r, py + h); x.lineTo(px + r, py + h); x.quadraticCurveTo(px, py + h, px, py + h - r); x.lineTo(px, py + r); x.quadraticCurveTo(px, py, px + r, py); x.closePath(); };
      const F = (sz, w = '') => `${w} ${sz}px "Helvetica Neue", Helvetica, Arial, sans-serif`, txt = String(W.forumReply || '').slice(0, n);
      x.fillStyle = '#ffffff'; rr(FX0, 656, CW - 110, 40, 8); x.fill(); x.strokeStyle = sent ? '#d9e0e7' : '#7fa8d8'; x.lineWidth = 2; x.stroke();
      x.textAlign = 'left'; x.textBaseline = 'alphabetic';
      if (sent) { x.fillStyle = '#9aa6b2'; x.font = F(15); x.fillText('Write a reply…', FX0 + 16, 681);
        x.fillStyle = '#2f8a5a'; rr(FX1 - 98, 656, 98, 40, 8); x.fill(); x.fillStyle = '#ffffff'; x.font = F(15, 'bold'); x.textAlign = 'center'; x.fillText(W.forumSent || '', FX1 - 49, 681.5); x.textAlign = 'left';
        /* and his answer, the newest under the thread: over the count of replies */
        x.fillStyle = '#edf0f3'; x.fillRect(FX0, 484, 200, 20); x.fillStyle = '#6d7a88'; x.font = F(14, 'bold'); x.fillText('3 replies', FX0 + 4, 498); }
      else { x.fillStyle = '#1b2733'; x.font = F(21, 'bold'); x.fillText(txt + (caret ? '|' : ''), FX0 + 16, 683); }
      desk.lapT.needsUpdate = true;
    }
    /* THE PAGE, drawn when what it shows changes: his three questions in his own hand (art, not sheet strings: v14.5),
       each underlined by its k; `turn` 0 to 1 turns the leaf to a blank one */
    function deskLeaf(k1, k2, k3, turn) {
      if (!desk.pageX) return;
      const q = (v) => Math.round(c01(v) * 60), sig = [q(k1), q(k2), q(k3), q(turn)].join('|'); if (sig === desk.pageSig) return; desk.pageSig = sig;
      drawQuestions(desk.pageX, { k: [c01(k1), c01(k2), c01(k3)], turn: c01(turn) }); desk.pageT.needsUpdate = true;
    }

    /* ---- THE SANDALS LEFT AT THE TURF'S EDGE (the opening film: "green turf, yellow petals and rows of sandals"): Chad's
       own sandal (episode 3 chapter 1's: `reuse`), a left and a right of it a pair, a colour a pair, in two loose rows on
       the earth at the way in, his own way between them left clear. Nothing is drawn until the file is in. */
    (function sandals() {
      if (!have('slipper')) { waiting.add('slipper'); return; }
      const PAL = [0x1f2a4a, 0x1d1d1f, 0xb3261e, 0x2d6fb0, 0xd97aa5, 0x3f7a4c, 0xe8b830, 0x7a4a2a, 0xe6e1d6, 0xe0762a, 0x6a3aa0, 0x2a8a8a];
      const rnd = rng(1207), list = [];
      for (const z of [12.34, 12.74]) for (let x = -7.9; x <= -1.6; x += 0.36 + rnd() * 0.12) { if (Math.abs(x - DATA.spawn.x) < 0.3) continue; if (rnd() < 0.12) continue;
        list.push({ x: x + (rnd() - 0.5) * 0.06, z: z + (rnd() - 0.5) * 0.08, ry: Math.PI + (rnd() - 0.5) * 0.5, col: PAL[Math.floor(rnd() * PAL.length)] }); }
      list.push({ x: DATA.spawn.x + 0.02, z: 12.84, ry: Math.PI + 0.06, col: 0x1d1d1f });        // his own, where he steps out of them
      parseOnce('slipper').then((gltf) => { if (!alive) return;
        let one = null; gltf.scene.traverse(o => { if (o.isMesh && o.name === 'one') { const g = o.geometry.clone(); o.updateWorldMatrix(true, false); g.applyMatrix4(o.matrixWorld); g.computeVertexNormals(); one = g; } });
        if (!one) throw new Error('the sandal file has no single sandal');
        const right = one.clone(); right.scale(-1, 1, 1);
        if (right.index) { const ix = right.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } right.index.needsUpdate = true; } right.computeVertexNormals();
        const mat = M({ color: 0xffffff, roughness: 0.62 }), d = new THREE.Object3D(), col = new THREE.Color();
        /* DRAWN IN SHORT LENGTHS OF A ROW (12 Nov; the same sandals in the same places, the picture bit for bit). They were
           two meshes for all fifty-odd, and a mesh is handed to the GPU whole if its sphere touches the view: the rows lie
           a step BEHIND where play begins, their one sphere (3.3 m) reached past the lens, and every frame he stood at
           the way in paid 152,768 triangles for sandals behind his back (counted by mesh: the spawn drew 1.12 million, 7 %
           over chapter 1's heaviest look, and I had put it down first to the bai sri and then to Ton's full model: both
           wrong). A length of a row is a metre and a half: its sphere no longer reaches a lens that looks away */
        const bins = new Map();
        for (const q of list) { const k = Math.floor((q.x + 8) / 1.6) + (q.z > 12.5 ? ':b' : ':a'); if (!bins.has(k)) bins.set(k, []); bins.get(k).push(q); }
        for (const part of bins.values()) for (const [g, off] of [[one, -0.056], [right, 0.056]]) { const im = new THREE.InstancedMesh(g, mat, part.length);
          part.forEach((q, i) => { d.position.set(q.x + off * Math.cos(q.ry), 0.004, q.z - off * Math.sin(q.ry)); d.rotation.set(0, q.ry, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, col.setHex(q.col)); });
          im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = false; world.add(im); owned.push(im); }
      }).catch(err => { console.warn('slipper failed to load', err); if (ctx.loadFail) ctx.loadFail('slipper', err); });
    })();

    /* ---- THE HAZE OVER THE OFFERING TABLES (day one; the plan's §3.7, look I: "a haze of incense and candle smoke that
       catches it"; photograph 3: thin smoke standing in the sun above the candles). A few tall soft sheets that rise
       slowly from the tables and from the pot of sand before them, lean with the air and thin as they climb: each a pure
       function of the clock it is handed. Faint: air that catches the light, not an effect (found missing by the audit
       of 12 Nov: the plan had it, the build did not) */
    const haze = (() => {
      const g = new THREE.Group(); dayOne.add(g);
      const t0 = tex(makeGlow(THREE, cnv)), rnd = rng(7741), list = [];
      for (const [x, z] of [[-1.7, -11.0], [-0.6, -11.5], [0.5, -10.9], [1.5, -11.4], [-0.1, -12.1], [2.1, -10.7], [-2.2, -11.8], [0.85, -9.7]]) {
        const m = new THREE.SpriteMaterial({ map: t0, color: 0xfff3e0, transparent: true, opacity: 0, depthWrite: false, fog: false }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.renderOrder = 2; g.add(sp);
        list.push({ s: sp, x, z, w: 0.9 + rnd() * 0.8, T: 14 + rnd() * 9, ph: rnd(), a: 0.1 + rnd() * 0.06, dr: 0.5 + rnd() * 0.7, y0: z > -10 ? 0.4 : 1.5 });
      }
      return { g, list };
    })();
    function hazeTick(t) {
      if (!dayOne.visible) return;
      for (const h of haze.list) { const u = (((t / h.T + h.ph) % 1) + 1) % 1;
        h.s.position.set(h.x + h.dr * u * u + Math.sin(t * 0.23 + h.ph * 6.283) * 0.12 * (0.3 + u), h.y0 + 0.5 + 3.4 * u, h.z);
        h.s.scale.set(h.w * (0.7 + 1.1 * u), 1.3 + 1.6 * u, 1);
        h.s.material.opacity = h.a * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 1.2) * (1 - 0.35 * u); }
    }

    /* ---- THE PLASTIC CHAIRS AND THE LOUDSPEAKERS (the plan's §6.3; found unmade by the audit of 12 Nov).
       CHAIRS (photographs 5 and 6: white ones behind the master's bench, blue ones at its east side, people's things on
       them): one white model, the blue a tint of it (white times a colour is that colour). They are the day's: they
       stand with the crowd and are stacked away by the morning, so they are day one's group and their columns are the
       crowd's (lifted when the crowd is gone: crowdSolid). No far level: a chair's legs and slots ARE its outline. */
    (function chairsAndHorns() {
      const B2 = (a, b) => benchAt(a, b), to = benchAt(0.3, 2.2), r = 0.26;
      const seat = (a, b, turn) => { const [x, z] = B2(a, b); crowdBlock.push(new THREE.Box3(new THREE.Vector3(x - r, 0, z - r), new THREE.Vector3(x + r, 1.5, z + r)));
        return { x, y: 0, z, ry: faceTo(x, z, to[0], to[1]) + turn }; };
      /* (and two at the way in, by the tables of bai sri: the plan's §3.2, "plastic chairs in blue and white") */
      const at = (x, z, ry) => { crowdBlock.push(new THREE.Box3(new THREE.Vector3(x - r, 0, z - r), new THREE.Vector3(x + r, 1.5, z + r))); return { x, y: 0, z, ry }; };
      /* (each place its own mesh, 12 Nov: one mesh for the chairs at the bench AND the one at the way in had a sphere the
         width of the ground, so all of them were handed to the GPU wherever he looked. The same chairs, the same places) */
      const blue = (made) => { for (const im of made) im.material.color.set(0x2f62c8); };
      many('w3pchair', [seat(-1.7, -1.45, 0.12), seat(-0.6, -1.7, -0.08), seat(1.15, -1.55, 0.2)], dayOne, 0.8);
      many('w3pchair', [at(-9.2, 9.0, 1.45)], dayOne, 0.8);
      many('w3pchair', [seat(3.1, -0.75, -0.15), seat(3.6, -0.05, 0.1)], dayOne, 0.8, blue);
      many('w3pchair', [at(-9.25, 9.8, 1.7)], dayOne, 0.8, blue);
      /* LOUDSPEAKERS: a pair of grey horns on a steel pole at three corners of the ground, where the music and the
         chanting come from (the pole is a post: structure, like the tents' frames; the horns are the model) */
      const mPole = M({ color: 0x8b8e90, roughness: 0.55, metalness: 0.45 }), H = 4.1, list = [];
      /* (v26.2 debug: the north-west pole stood at -10.45, under the open shed's eave, and went up through its roof (Chad's
         picture of the corner by the fence); it stands clear of the eave now, outside the fence's corner) */
      for (const [x, z, ry] of [[-9.7, -9.35, 0.9], [10.7, -8.1, -0.8], [-9.5, 12.7, 2.3]]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, H, 8), mPole); pole.position.set(x, H / 2, z); pole.matrixAutoUpdate = false; pole.updateMatrix();
        world.add(pole); owned.push(pole); solidBox(0.2, 2.2, 0.2, x, 1.1, z);
        list.push({ x, y: H - 0.3, z, ry });
      }
      /* (a pole a mesh: three poles at three corners of the ground made one sphere over all of it) */
      for (const horn of list) many('w3horns', [horn], world, 0.6);
    })();
    /* ================================================================ THE PLAY (the plan's §4.1, §4.3, §9)
       Every beat on the chapter clock (wall time, v7.1); every line through the queue, one voice at a time; each beat's
       receipt in the phase string, so a Continue lands where a reload would.
       The plan's §3.7, "cinematic in play": the ground answers his feet (things happen at his marks, not on a clock);
       his look is borrowed gently and given back; his hands are the actor (the bai sri carried all day); nothing is on
       the screen but the world in the set pieces. */
    /* (v26.18: `hall`, between the morning's walk and the kneel: he is inside the hall and has not knelt. A Continue made there
       lands inside its door; without it, it began the walk again from the turf) */
    const PHASES = ['arrive', 'baisri', 'tables', 'place', 'festival', 'seen', 'check', 'dawn', 'hall', 'knelt', 'told', 'breath', 'taught', 'decide'];
    const DAY_TWO = new Set(['dawn', 'hall', 'knelt', 'told', 'breath', 'taught', 'decide']);
    let phase = 'arrive';
    let booted = false, preplaced = '';
    const dayClock = { t: 0 };
    let lastWall = 0, pausedAt = 0, lastWall0 = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0 };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length, a line whose bytes
       have not landed is held a moment (v8.0) and then spoken silently, so a beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if ((soundOff && soundOff()) || !worldSfx) { start(); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(); return true; }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 1.6 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    const lineQ = [];
    function queueLine(name, onStart, vol = 1, pan = 0) { lineQ.push({ name, onStart, vol, pan }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(gap) { lineQ.push({ gap }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.fn) { q.fn(); return; }
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }
    /* a line said by someone: he talks from its own start and rests after it (v11.4) */
    function line(name, who, onStart) { queueLine(name, () => { if (who) talk(who, SECS[name] || 2.5); if (onStart) onStart(); }); }
    /* a sound of the place, if its file is in the build (M7 makes them; until one lands its cue is simply silent) */
    function fx(name, vol = 1, pan = 0) { if (worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, 1, pan); }

    /* ---- THE GROUND'S SOUND (M7). THE BEDS, each eased toward what the day and the beat want: the festival's crowd
       and its music over the loudspeakers (day one), the morning's birds (day two), the world heard OPEN (the breath's
       own level: the game's sound there, with kit.hush closing it), the pull's drone (the pull's own number: however
       long he stands in it). In a film the beds are the film's (filmBed: y_stage.js writes it from the film's clock;
       every film cues the rest of its sound itself). The engine ducks every bed under a voice (8 dB). The order is
       DATA.ambience.beds'.
       THE LEVELS are set from each file's measured level (masters/v26.0/sound/levels.py -> LEVELS.txt: the median of
       its seconds), to where the bed stands with nobody speaking: the quiet places at the house's -35 dBFS (the morning's
       birds, the night, his shop a little under), and DAY ONE LOUD, as the real one is (Chad: "festive, loud, and
       colourful"): its music over the loudspeakers at -26.5 and the crowd at -31 under it, -25 together, which a
       voice (-16) still stands 17 dB over through the duck. The world heard open at -28.5 when it is wide; the pull's
       drone at -30 at its height, the ground's noise fallen away under it */
    /* (v26.18: THE HALL'S OWN BED, the room's tone and its wall fans, a quiet place at -35 as the morning's birds are:
       the file at -30, as theirs, by masters/v26.18/sound/make.sh. Inside, the birds come in through the door at under
       half their level outside, as they do in the films inside, and crossing the threshold eases one into the other) */
    /* (v26.18, Chad, 16 Nov 2026: "I think the hall should have its own music theme as well but i dont know what it
       should be". Its own quiet theme, a loop, in play inside the hall only: at -33 dBFS, two decibels over the room's
       tone and seventeen under a voice; not under the films, which have their own scores, and not in the breath, whose
       sound is the world heard open. Which theme is his ear's: masters/v26.18/sound/make.sh) */
    const BED = { fest: 0.64, mus: 0.38, birds: 0.56, open: 0.75, crick: 0.56, pull: 0.62, shop: 0.56, hall: 0.56, hallmus: 0.5 };
    const bedMix = { fest: 0, mus: 0, birds: 0, open: 0, crick: 0, pull: 0, shop: 0, hall: 0, hallmus: 0 };
    const filmBed = { on: false, fest: 0, mus: 0, birds: 0, open: 0, crick: 0, pull: 0, shop: 0, hall: 0, hallmus: 0 };
    const BED_EASE = { fest: 1.0, mus: 1.6, birds: 1.0, open: 0.22, crick: 0.8, pull: 0.3, shop: 0.5, hall: 1.0, hallmus: 1.6 };
    const BIRDS_IN = 0.45;
    const inHall = () => hallShown.on && yaw.position.z < HALL.z1 - 0.1 && yaw.position.z > HALL.z0 && Math.abs(yaw.position.x) < 5;
    const DAY1 = new Set(['arrive', 'baisri', 'tables', 'place', 'festival', 'seen', 'check']);
    /* THE MIX FOLLOWS WHERE HE STANDS (the plan's §3.7: "each tent, the tables and the open turf has its own sound"; left
       unbuilt until the release's closing pass: the beds were mixed by the beat alone). On day one, in play: the
       loudspeakers' music stands up to a decibel and a quarter over its level beside a horn and as much under it across
       the ground from all three, and it comes from where the horns are (the bed's own pan, eased); the crowd's noise is
       fullest in among the people and a decibel under at the ground's edges; and each of the ground's own noises
       (ambTick) is loudest where it is made. The levels written above are the middle of these */
    const HORNS = [[-9.7, -9.35], [10.7, -8.1], [-9.5, 12.7]];                  // (c_zfx.js: the three poles)
    let musPan = 0;
    function placeMix() {
      let w = 0, pan = 0; const x = yaw.position.x, z = yaw.position.z;
      for (const [hx, hz] of HORNS) { const d2 = Math.max(4, (hx - x) * (hx - x) + (hz - z) * (hz - z)), k = 1 / d2; w += k; pan += k * panAt(hx, hz); }
      const dh = 1 / Math.sqrt(w);                                               // one horn at this distance would sound as the three do
      return { mus: lp(1.15, 0.87, smo(c01((dh - 3) / 9))), pan: 0.5 * pan / w,
               fest: lp(1.06, 0.89, smo(c01((Math.hypot(x - crowdMid.x, z - crowdMid.z) - 4) / 9))) };
    }
    function mixBeds(wdt, st) {
      if (!(wdt > 0)) return;
      const want = { fest: 0, mus: 0, birds: 0, open: 0, crick: 0, pull: 0, shop: 0, hall: 0, hallmus: 0 };
      let panTo = 0;
      if (st === 'cine') { if (filmBed.on) for (const k in want) want[k] = filmBed[k]; }
      /* (on the title and the chapter's card nothing is heard: the engine holds every bed at 0 there. Nothing is RAISED
         there either: this frame runs under the title too, and the opening film began on a second of day one's crowd,
         eased down from the level play would have had: my own fault, found by the sound probe's first reading) */
      else if (st === 'title' || st === 'chapter') { /* all at 0 */ }
      else if (DAY1.has(phase)) {
        /* (the pull: the ground's own noise falls away under it, the music first; kit.hush closes the bus besides) */
        const pk = play.pull ? smo(c01(play.pull.k)) : 0;
        want.fest = BED.fest * (1 - 0.5 * pk) * (phase === 'check' ? 0.8 : 1); want.mus = BED.mus * (1 - pk) * (phase === 'check' ? 0.8 : 1);
        want.pull = BED.pull * pk;
        if (play.chanting) { want.mus = 0; want.fest *= 0.55; }                             // the chant is on the loudspeakers, and the ground is bowing
        if (st === 'play') { const PM = placeMix(); want.mus *= PM.mus; want.fest *= PM.fest; panTo = PM.pan; }
      } else { const ink = inHall() ? 1 : 0; want.birds = BED.birds * (1 - (1 - BIRDS_IN) * ink); want.hall = BED.hall * ink; want.hallmus = phase === 'breath' ? 0 : BED.hallmus * ink; if (phase === 'breath') want.open = BED.open * Math.max(0, open.shown); }
      for (const k in bedMix) bedMix[k] += (want[k] - bedMix[k]) * (1 - Math.exp(-wdt / BED_EASE[k]));
      musPan += (panTo - musPan) * (1 - Math.exp(-wdt / 0.7));
      const B = DATA.ambience.beds; B[0][1] = bedMix.fest; B[1][1] = bedMix.mus; B[2][1] = bedMix.birds; B[3][1] = bedMix.open; B[4][1] = bedMix.crick; B[5][1] = bedMix.pull; B[6][1] = bedMix.shop; B[7][1] = bedMix.hall; B[8][1] = bedMix.hallmus;
      B[1][2] = Math.abs(musPan) < 0.002 ? 0 : musPan;
    }
    /* where a sound of the ground is, on his screen */
    function panAt(x, z) {
      const dx = x - yaw.position.x, dz = z - yaw.position.z, a = Math.atan2(dx, -dz) + yaw.rotation.y;
      return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75);
    }
    /* THE GROUND'S OWN NOISES, one at a time on the chapter's clock from their own seeded stream (e3c3's shape, v21.13):
       on day one a child running past, the loudspeaker's crackle, the flags and banners in a gust, bottles in a crate, a
       master's hand bell, a burst of clapping; on day two a dove in the tree, a motorbike on the road, a far temple's
       bell, the flags. Each panned to where it comes from, a third quieter while a line is being said. Never two at
       once; never in the bows, the line and the pull, or OPEN AND CLOSE (those have their own sound); in play only;
       reset() rewinds the stream (v8.1). Every one-shot file has its loudest twentieth of a second at -14 dBFS (sound.sh), so a
       volume here says where it stands: day one's at -23 or so over a ground at -25 (heard as the ground's own, never
       in front of it), the morning's at -29 over birds at -35 */
    const AMB_SEED = 0x2603;
    let ambSeed = AMB_SEED, ambAt = 0, ambBusy = 0, ambLast = '', ambN = 0;
    /* (which wick the taper stood at when last looked at, and what the children were doing: extrasSound, below) */
    let wickAt = -1, kidsPh = '';
    /* (how often each has sounded: a sound played through worldSfx is in no cue log, so the claim is made countable, v5.29) */
    const extrasHeard = { wick: 0, laugh: 0, toss: 0 };
    function ambRand() {
      ambSeed = (ambSeed + 0x6D2B79F5) | 0; let t = ambSeed;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    const ambSide = (lo, hi) => (ambRand() < 0.5 ? -1 : 1) * (lo + ambRand() * (hi - lo));
    const AMB = {
      one: [
        { n: 'x3os1', v: 0.36, len: 3.0, at: () => ({ x: ambSide(2, 9), z: 2 + ambRand() * 8 }) },          // a child, somewhere among the mats
        { n: 'x3os2', v: 0.28, len: 3.0, at: () => ({ x: 0, z: -13 }) },                                    // the loudspeakers, at the hall
        { n: 'x3os3', v: 0.36, len: 4.0, at: () => ({ x: ambSide(0, 4), z: -2 + ambRand() * 4 }) },         // the pole's flags and the banners
        { n: 'x3os4', v: 0.34, len: 2.5, at: () => ({ x: 9 + ambRand() * 3, z: ambSide(1, 6) }) },          // bottles, at the east tents
        { n: 'x3os5', v: 0.34, len: 2.5, at: () => ({ x: -9.5, z: ambSide(0, 4) }) },                       // a hand bell, along the masters' row
        { n: 'x3os6', v: 0.36, len: 4.0, at: () => ({ x: -8, z: 2 + ambRand() * 3 }) },                     // clapping, by the masters
      ],
      two: [
        { n: 'x3os7', v: 0.18, len: 3.0, at: () => ({ x: 9, z: 8 }) },                                      // a dove, in the tree by his bench
        { n: 'x3os8', v: 0.16, len: 5.0, at: () => ({ x: ambSide(20, 40), z: 25 }) },                       // a motorbike, on the road
        { n: 'x3os9', v: 0.18, len: 5.0, at: () => ({ x: -40, z: -10 }) },                                  // a far temple's bell
        { n: 'x3os3', v: 0.17, len: 4.0, at: () => ({ x: ambSide(0, 4), z: -2 + ambRand() * 4 }) },         // the flags
      ],
    };
    function ambTick() {
      if (!worldSfx || (soundOff && soundOff())) return;
      const one = phase === 'arrive' || phase === 'baisri' || phase === 'tables' || phase === 'seen' || phase === 'check';
      const two = phase === 'dawn' || phase === 'hall' || phase === 'decide';
      if (!(one || two) || play.bow || play.pull) { ambAt = 0; return; }
      if (!ambAt) { ambAt = dayClock.t + 3 + ambRand() * 5; return; }
      if (dayClock.t < ambAt || dayClock.t < ambBusy) return;
      const pool = one ? AMB.one : AMB.two;
      let k = Math.floor(ambRand() * pool.length);
      if (pool[k].n === ambLast) k = (k + 1 + Math.floor(ambRand() * (pool.length - 1))) % pool.length;
      const sd = pool[k], at = sd.at();
      /* (and by how far off it is made: full within five metres, three fifths across the ground) */
      const far = one ? lp(1, 0.6, smo(c01((Math.hypot(at.x - yaw.position.x, at.z - yaw.position.z) - 5) / 13))) : 1;
      const vol = sd.v * far * (dayClock.t < speak.until ? 0.66 : 1) * (0.85 + 0.3 * ambRand());
      if (worldSfx(sd.n, vol, 0.95 + 0.1 * ambRand(), panAt(at.x, at.z))) {
        ambN++; ambLast = sd.n; ambBusy = dayClock.t + sd.len + 0.8;
        ambAt = dayClock.t + (one ? 6 + ambRand() * 8 : 9 + ambRand() * 11);
      } else ambAt = dayClock.t + 1.5;
    }
    /* (v26.1) HIS FEET ON THE GRASS: eight falls of one walk on a lawn, cut apart so each ends before the next begins (a
       footfall comes every 0.22 s), dealt from a seeded stream so no fall comes twice running (Chad, 12 Nov 2026: "i dislike
       the walking sound effect, it does not sound like walking on grass ground, do a better sound effect for it please":
       masters/v26.1/sound/steps.sh). The engine asks every footfall (stage.stepSound, v16.0) */
    const STEPS_GRASS = ['x3grass1', 'x3grass2', 'x3grass3', 'x3grass4', 'x3grass5', 'x3grass6', 'x3grass7', 'x3grass8'];
    const STEP_SEED = 8807;
    let stepSeed = STEP_SEED, stepLast = -1;
    /* (v26.18) HIS BARE FEET ON THE HALL'S TILE, and on its steps and landing: the grass's method for a new kind
       (masters/v26.18/sound/make.sh), from a stream of their own so the grass's run of falls is as it was */
    /* (the three falls of the one take that a phone plays: make.sh) */
    const STEPS_TILE = ['x3tile1', 'x3tile2', 'x3tile3'];
    const TILE_SEED = 8821;
    let tileSeed = TILE_SEED, tileLast = -1;
    function stepNext() {
      if (hallShown.on && hallGround(yaw.position.x, yaw.position.z) > 0.05) {
        tileSeed = (tileSeed * 1664525 + 1013904223) >>> 0;
        let j = Math.floor(tileSeed / 4294967296 * (STEPS_TILE.length - (tileLast < 0 ? 0 : 1)));
        if (tileLast >= 0 && j >= tileLast) j++;
        tileLast = j; return STEPS_TILE[j];
      }
      stepSeed = (stepSeed * 1664525 + 1013904223) >>> 0;
      let i = Math.floor(stepSeed / 4294967296 * (STEPS_GRASS.length - (stepLast < 0 ? 0 : 1)));
      if (stepLast >= 0 && i >= stepLast) i++;
      stepLast = i; return STEPS_GRASS[i];
    }
    function ambReset() { ambSeed = AMB_SEED; ambAt = 0; ambBusy = 0; ambLast = ''; ambN = 0; for (const k in bedMix) bedMix[k] = 0; filmBed.on = false; wickAt = -1; kidsPh = ''; musPan = 0; stepSeed = STEP_SEED; stepLast = -1; tileSeed = TILE_SEED; tileLast = -1; }

    const W = DATA.words;
    const play = { run: 0, busy: false, turning: null, bow: null, bai: false, baiP: 0, baiTo: 0, baiSecs: 1, knelt: false, homage: false,
                   pull: null, looked: false, asked: new Set(), checked: false, bowed: false, breath: null, lookEase: null,
                   tonGive: null, ymCarry: false, ymSet: null, pull3: 0, ymHands: null, away: false, chanting: false,
                   walk: null, said2: false, inK: -1 };                           // (v26.18: Ton's walk to the hall, his line at its door, and how far inside its light he stands)
    let decOpen = false;
    const live = (run) => alive && run === play.run;
    /* the receipts inside a phase (§9): the homage made; who has been asked; the bow made; how the breaths went */
    function mark() {
      const t = [];
      if (phase === 'place' && play.homage) t.push('h');
      if (phase === 'check') { if (play.asked.has('ton')) t.push('t'); if (play.asked.has('aunt')) t.push('a'); if (play.checked) t.push('x'); }
      if (phase === 'knelt' && play.bowed) t.push('b');
      if (play.breath) t.push('c' + play.breath.closed, 'f' + play.breath.held);
      return t.join(',');
    }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'arrive', f = new Set(tag.split(',').filter(Boolean));
      const num = (c) => { for (const v of f) if (v[0] === c && /^\d$/.test(v.slice(1))) return +v.slice(1); return null; };
      return { p, homage: f.has('h'), ton: f.has('t'), aunt: f.has('a'), checked: f.has('x'), bowed: f.has('b'), closed: num('c'), held: num('f') };
    }
    function setPhase(p, opts) { phase = p; if (kit) kit.setPhase(p + ':' + mark()); objectiveFor(p, opts); }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }        // a beat inside a phase banks its receipt the moment it counts
    function bank(note, a = 0) {
      if (!kit || !note) return;
      const got = kit.getConduct ? kit.getConduct().notes : [];
      if (!got.includes(note)) kit.conduct({ note, s: 0, a });
    }

    /* ---------------------------------------------------------------- places (x east, z south; the tracker's §10) */
    const EYE = 1.62;
    const KNEEL = { y: 0.9, span: 1.2, lo: -0.9, hi: 0.55 };                  // his eye sat back on his heels, and how far he may look about
    const TON_HEAD = () => { const g = cast.ton.group.position; return { x: g.x, y: g.y + (cast.ton.seated ? 0.95 : 1.52), z: g.z }; };
    const TABLES_AT = { x: 0, z: -8.85 };                                     // where he stands to pay his respects, on the gravel before the tables
    const BUDDHA = { x: WHEEL.x, y: 1.95, z: WHEEL.z };                       // where he looks as he pays his respects: the hub of the wheel of marigolds (the small seated image photograph 10 shows before it is not made until Chad says what it is: a sacred image is never guessed)
    const PLACE = { x: -2.25, z: 1.25 };                                      // his place on the turf, at the north-east corner of the group's rows
    const PLACE_RY = Math.atan2(-(0 - PLACE.x), -(-11.2 - PLACE.z));          // (a look's yaw: toward the offering tables)
    const TON_PLACE = { x: PLACE.x - 1.05, z: PLACE.z + 0.12 };
    /* second in the line at his bench, half a step to one side of the one who kneels: straight behind him the young man
       was hidden by the player's own bai sri the moment he sat back on his heels (photographed) */
    const LINE_AT = (() => { const [x, z] = benchAt(0.95, 3.05); return { x, z }; })();
    const TON_LINE = (() => { const [x, z] = benchAt(-0.7, 3.65); return { x, z }; })();
    /* the woman at his bench, on day one: at the carpet's edge beside the lime pole, where each bai sri is handed to her
       (by the table, the pole stood between her and anyone who came to ask her: photographed) */
    /* (v26.2 debug: at (1.5, 2.1) she stood 0.38 m from the lime pole's middle, inside its lowest puffs: measured,
       tools/probes/clipscan.mjs. A step to her right and back) */
    const AUNT_LINE = (() => { const [x, z] = benchAt(1.85, 2.5), [kx, kz] = benchAt(0.46, 1.3); return { x, z, ry: faceTo(x, z, kx, kz) }; })();
    const YM_B = 1.28;                                                        // how far before the bench the young man kneels (then moved so the two pairs of hands meet: ymPlace)
    /* THE MORNING IS IN THE HALL (v26.18: Chad, 16 Nov 2026). Its places are measured from Grandmaster Pho's seat on the
       dais as the bench's were from the bench (`seatAt(a, b)`, b_world1.js: a metres to his right, b before him: benchAt's
       own two numbers, so every look the films make keeps its shape), and every height typed for the morning inside is
       over the hall's floor, HF up. Day one keeps the bench and the ground. */
    const HF = HALL.floor;
    const PHO2_AT = [HALLSEAT.x, HALLSEAT.z];
    const HDOOR_AT = { x: HDOOR.cx + HDOOR.w / 4, z: HALL.z1 };                 // the middle of the west door's open half
    /* where the morning finds him: on the turf west of the offering tables, where the line of his eyes to the hall's open
       door runs clear of the tables and their tower and between two of the banners' poles (photographed) */
    const DAWN_AT = { x: -5.2, z: -4.0 };
    const DAWN_PITCH = -0.04;                                                 // (the tilt play begins the morning in, and the night's film ends on: one number, v5.25)
    /* HIS HANDS, KNEELING: on his knees, under the frame's foot. The walking hand the engine draws stood in the middle of
       a phone's frame across his teacher's lap (photographed); it is put away the way a carried thing's hand is (kit.hold
       `bare`, with nothing in it), and comes back for a bow (kit.pray draws both) and when he stands */
    const noHand = new THREE.Group();
    function handsAway(on) { play.away = !!on; if (!kit || !kit.hold) return; if (!on && kit.holding && kit.holding() === noHand) kit.hold(null); }
    function awayTick() { if (!play.away || !kit || !kit.hold || play.bai) return; if (kit.praying && kit.praying()) return; if (!kit.holding()) kit.hold(noHand, { bare: true }); }
    /* Ton, the morning after: a dozen degrees to the right of the line from where the player stands to Grandmaster Pho,
       2.6 m off, so a portrait phone holds him whole beside the bench (he stood at its edge, cut in half: photographed) */
    const TON_DAWN = (() => { const a = Math.atan2(HDOOR_AT.x - DAWN_AT.x, HDOOR_AT.z - DAWN_AT.z) - 0.21; return { x: DAWN_AT.x + Math.sin(a) * 2.6, z: DAWN_AT.z + Math.cos(a) * 2.6 }; })();   // (v26.18: the line is to the hall's door now)
    /* before Grandmaster Pho, on the carpet's outer half: 2.2 m from him, so his whole seated figure stands in a phone's
       frame (at 1.5 m his chest filled it under the canopy's roof: photographed) */
    const KNEEL2 = (() => { const [x, z] = seatAt(0.46, 2.25); return { x, z }; })();          // (v26.18: on the hall's mat, 2.2 m before his seat on the dais)
    const KNEELH = Object.assign({}, KNEEL, { y: KNEEL.y + HF });                             // his kneeling eye over the hall's floor (a pose keeps its own height: the engine's twenty-first seam)
    const HALL_IN = { x: HDOOR_AT.x, z: HALL.z1 - 1.3 };                                      // a step and a half inside the door: where a Continue made inside finds him
    const PHO_HEAD = { x: PHO_AT[0], y: 1.3, z: PHO_AT[1] };
    const PHO2_HEAD = { x: PHO2_AT[0], y: HALLSEAT.y + 0.725, z: PHO2_AT[1] };                // his head as he sits cross-legged on the dais (measured: 0.725 over his cushion)
    const yawTo = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));         // the look's yaw from a place onto a point
    const phoYawFrom = (p) => yawTo(p.x, p.z, PHO_AT[0], PHO_AT[1]);
    const pho2YawFrom = (p) => yawTo(p.x, p.z, PHO2_AT[0], PHO2_AT[1]), doorYawFrom = (p) => yawTo(p.x, p.z, HDOOR_AT.x, HDOOR_AT.z);
    const AUNT_HEAD = () => { const g = cast.aunt.group.position; return { x: g.x, y: 1.42, z: g.z }; };

    /* a person turned to a heading over a moment (never a snap: v14.5) */
    const turns = [];
    function turnPerson(P, to, secs) { if (!P) return; for (let i = turns.length - 1; i >= 0; i--) if (turns[i].P === P) turns.splice(i, 1); turns.push({ P, from: P.group.rotation.y, to, t: 0, secs: Math.max(0.05, secs) }); }
    function turnsTick(wdt) { for (let i = turns.length - 1; i >= 0; i--) { const T2 = turns[i]; T2.t = Math.min(1, T2.t + wdt / T2.secs); T2.P.group.rotation.y = T2.from + angTo(T2.from, T2.to) * smo(T2.t); if (T2.t >= 1) turns.splice(i, 1); } }

    /* the orders (§4.1, §4.3). `complete: false` where the change is not his doing (the v8.7 lie) */
    function objectiveFor(p, opts) {
      if (!kit) return;
      let o = null, wp = null;
      if (p === 'arrive') { if (!play.busy) { o = W.objTon; wp = TON_HEAD(); } }
      else if (p === 'baisri') { if (!play.busy) { o = W.objTables; wp = { x: TABLES_AT.x, y: 1.25, z: TABLES_AT.z - 1.0 }; } }
      else if (p === 'tables') { o = W.objPlace; wp = { x: PLACE.x, y: 0.5, z: PLACE.z }; }
      else if (p === 'place') { if (play.knelt && !play.homage && !play.busy) o = W.objHomage; }
      else if (p === 'festival') { if (play.pull && play.pull.offer && !play.looked) { o = W.objLook; wp = PHO_HEAD_NOW(); } else if (!play.looked) o = W.objLine; }
      else if (p === 'check') { if (!play.checked && !play.busy) { o = W.objCheck; wp = !play.asked.has('ton') ? TON_HEAD() : !play.asked.has('aunt') ? AUNT_HEAD() : null; } }
      else if (p === 'dawn') { if (!play.busy) { o = W.objHall; wp = { x: HDOOR_AT.x, y: HF + 1.3, z: HDOOR_AT.z }; } }   // (v26.18: the order names the hall, its mark on the door: v14.8, v25.5)
      else if (p === 'hall') { if (!play.busy) { o = W.objGo; wp = { x: KNEEL2.x, y: HF + 0.5, z: KNEEL2.z }; } }
      else if (p === 'knelt') { if (!play.busy) o = play.bowed ? W.objTell : W.objBow; }
      kit.objective(o, opts);
      kit.waypoint(wp);
    }
    const _ph = new THREE.Vector3();
    /* (v26.18: the morning's Grandmaster Pho is the one on the hall's dais, a person of his own: c_cast.js cast.phoH) */
    const phoOf = () => (DAY_TWO.has(phase) ? cast.phoH : cast.pho);
    function PHO_HEAD_NOW() { const two = DAY_TWO.has(phase), P = two ? cast.phoH : cast.pho; if (P && P.ready && P.head) { P.head.getWorldPosition(_ph); return { x: _ph.x, y: _ph.y + 0.06, z: _ph.z }; } return two ? PHO2_HEAD : PHO_HEAD; }

    /* THE LOOK: which of the looks the ground wears (a preset of light, the painted shade, and what only that day draws) */
    let lookName = 'DAY1';
    const PHO_LEVEL = { DAY1: 1, DAWN: 0.86, OPENED: 1, SHUT: 0.8, AFTERNOON: 0.95, DUSK: 0.62, NIGHT: 0.3, HALLDAY: 1, HALLOPEN: 1, HALLSHUT: 0.86, HALLNOON: 1, HALLDUSK: 0.95, HALLDUSKOPEN: 1 };   // the unlit share of his look, dimmed to the hour (c_cast.js lookD)
    /* (v26.18: a look INSIDE THE HALL is its hour's look outside with the room's own light: the ground wears the hour's
       shade and dressing, and the hall's glass is set to the hour) */
    const HALL_HOUR = { HALLDAY: ['DAWN', 'MORNING'], HALLOPEN: ['DAWN', 'OPEN'], HALLSHUT: ['DAWN', 'SHUT'], HALLNOON: ['AFTERNOON', 'NOON'], HALLDUSK: ['DUSK', 'DUSK'], HALLDUSKOPEN: ['DUSK', 'DUSK'] };
    function look(name, secs = 0) {
      if (kit) kit.daylight(PRESETS[name] || null, secs);
      lookName = name;
      const inHall = HALL_HOUR[name] || null, out = inHall ? inHall[0] : name;
      const two = out === 'DAWN' || out === 'OPENED' || out === 'SHUT' || out === 'AFTERNOON' || out === 'DUSK';
      dayOne.visible = out === 'DAY1'; dayTwo.visible = two; nightG.visible = out === 'NIGHT'; duskG.visible = out === 'DUSK';
      crowdSolid(dayOne.visible);
      paintShade(out === 'OPENED' || out === 'SHUT' ? 'DAWN' : out);
      phoLook.level.value = PHO_LEVEL[name] != null ? PHO_LEVEL[name] : 1;
      hallGlass(inHall ? inHall[1] : out === 'DUSK' || out === 'NIGHT' ? 'DUSK' : out === 'AFTERNOON' ? 'NOON' : 'MORNING');
    }
    function openDecision() { decOpen = true; if (getState() === 'play') startDecision(); }

    /* ---------------------------------------------------------------- his look, borrowed and given back (v11.1)
       A glide and a turn to a heading with the eye easing to its height (chapter 2's turnTo), and for a standing man a
       plain ease of the look onto a point; the player's own look is his again the moment either ends. */
    function turnTo(to, secs, o, done) {
      play.turning = { t: 0, from: yaw.rotation.y, to, secs, y: o.y, span: o.span, lo: o.lo, hi: o.hi, done, stand: !!o.stand,
                       pos: o.pos || null, p0: { x: yaw.position.x, z: yaw.position.z }, pitch: o.pitch, pt0: pitch.rotation.x };
    }
    function turnTick(wdt) {
      const T2 = play.turning; if (!T2) return;
      T2.t += wdt / T2.secs;
      const k = smo(Math.min(1, T2.t));
      yaw.rotation.y = T2.from + angTo(T2.from, T2.to) * k;
      if (T2.pos) { yaw.position.x = T2.p0.x + (T2.pos.x - T2.p0.x) * k; yaw.position.z = T2.p0.z + (T2.pos.z - T2.p0.z) * k; }
      if (T2.pitch != null) pitch.rotation.x = T2.pt0 + (T2.pitch - T2.pt0) * k;
      if (kit && !T2.stand) kit.pose('lying', { y: T2.y, yaw: yaw.rotation.y, span: 0.02, pitchLo: Math.min(T2.lo, pitch.rotation.x - 0.01), pitchHi: Math.max(T2.hi, pitch.rotation.x + 0.01), secs: 0.9 });
      if (T2.t >= 1) {
        play.turning = null;
        if (kit && !T2.stand) kit.pose('lying', { y: T2.y, yaw: T2.to, span: T2.span, pitchLo: T2.lo, pitchHi: T2.hi, secs: 0.05 });
        if (T2.done) T2.done();
      }
    }
    /* standing: the look eased onto a point (and, with `pos`, his feet to a spot) */
    function lookAt(pt, secs, done, pos) {
      const px = pos ? pos.x : yaw.position.x, pz = pos ? pos.z : yaw.position.z, d = Math.hypot(pt.x - px, pt.z - pz);
      turnTo(yawTo(px, pz, pt.x, pt.z), secs, { stand: true, pos: pos || null, pitch: Math.atan2(pt.y - yaw.position.y, Math.max(0.3, d)) }, done);
    }

    /* ---------------------------------------------------------------- THE BAI SRI IN HIS HANDS
       Carried all day, his hands under the frame's foot (c_zfx.js BAI says why): low while he walks, only the top of its
       cone in sight; raised when he offers it. It rides the hands' own frame (kit.hold, the hand out of sight), so it
       bobs with his steps and shakes when his hands do. `p`: -1 gone down under the frame, 0 carried, 1 raised, 2 held
       high before his face; eased on the wall clock. */
    const _bq0 = new THREE.Quaternion(), _bv0 = new THREE.Vector3();
    function baiHands(on, o = {}) {
      play.bai = !!on;
      if (!kit) return;
      if (on) {
        if (o.p != null) play.baiP = o.p;
        if (o.from != null) { play.baiP = o.from; play.baiTo = o.p != null ? o.p : 0; play.baiSecs = Math.max(0.05, o.secs != null ? o.secs : 0.7); } else play.baiTo = play.baiP;
        kit.hold(handBai, { bare: true }); baiPlace();
      } else {
        if (kit.holding && kit.holding() === handBai) kit.hold(null);
        handBaiHolder.add(handBai);
        play.baiP = play.baiTo = 0;
      }
    }
    function baiRaise(p, secs = 1.2) { play.baiTo = p; play.baiSecs = Math.max(0.05, secs); }
    /* where it stands in the hands' frame at p (a smooth path through its places), and the pull laid on it */
    function baiPlace() {
      const A = handBai.parent; if (!A || A === handBaiHolder) return;
      const p = play.baiP, Pu = play.pull, k = Pu ? smo(Pu.k) : 0, t = dayClock.t;
      const seg = p < 0 ? [BAI.carry, BAI.down, smo(c01(-p))] : p <= 1 ? [BAI.carry, BAI.raise, smo(c01(p))] : [BAI.raise, BAI.high, smo(c01(p - 1))];
      let x = lp(seg[0][0], seg[1][0], seg[2]), y = lp(seg[0][1], seg[1][1], seg[2]), z = lp(seg[0][2], seg[1][2], seg[2]), tilt = 0;
      /* the pull: his hands begin to lift it and to sway with it, slowly, by themselves */
      if (k > 0) { y += k * (0.05 + 0.022 * Math.sin(t * 0.9) + 0.01 * Math.sin(t * 2.3)); x += k * 0.02 * Math.sin(t * 0.62); tilt = k * 0.09 * Math.sin(t * 0.62 + 0.6); }
      _bq0.copy(A.quaternion).invert();
      handBai.position.copy(_bv0.set(x, y, z).sub(A.position).applyQuaternion(_bq0));
      handBai.quaternion.copy(_bq0); handBai.rotateY(BAI.yaw); if (tilt) handBai.rotateZ(tilt);
    }
    function baiTick(wdt) {
      if (!play.bai || !kit) return;
      if (kit.holding && kit.holding() !== handBai && getState() === 'play') kit.hold(handBai, { bare: true });   // (a film let go of it: it is his again)
      if (play.baiP !== play.baiTo) { const st = wdt / play.baiSecs * Math.max(1, Math.abs(play.baiTo - play.baiP) > 1 ? 2 : 1); play.baiP = play.baiTo > play.baiP ? Math.min(play.baiTo, play.baiP + st) : Math.max(play.baiTo, play.baiP - st); }
      baiPlace();
    }

    /* ================================================================ P1 · TON, AND THE BAI SRI */
    const WARM_DAY1 = ['q3v', 'tn3a1', 'q3p1', 'tn3a2', 'q3u1', 'q3u2', 'tn3m1', 'q3u3', 'tn3m2', 'q3c1', 'tn3c1', 'q3c2', 'ds3c1', 'tn3c2', 'q3c3',
                       'x3baitake', 'x3baiset', 'x3kneel', 'x3bowall', 'x3petals', 'x3chant', 'x3tone',
                       'x3grass1', 'x3grass2', 'x3grass3', 'x3grass4', 'x3grass5', 'x3grass6', 'x3grass7', 'x3grass8', 'x3os1', 'x3os2', 'x3os3', 'x3os4', 'x3os5', 'x3os6', 'x3wick'];
    const WARM_DAY2 = ['tn3h1', 'tn3h2', 'x3tile1', 'x3tile2', 'x3tile3', 'ph3g1', 'ph3b0', 'ph3b1', 'ph3b2', 'ph3b3', 'ph3b4', 'ph3bx', 'ph3by', 'ph3b5', 'ph3p1', 'x3kneel', 'x3baiset', 'x3bell',
                       'x3grass1', 'x3grass2', 'x3grass3', 'x3grass4', 'x3grass5', 'x3grass6', 'x3grass7', 'x3grass8', 'x3os3', 'x3os7', 'x3os8', 'x3os9'];
    function dayOneStage() {
      look('DAY1', 0); auraAt(0, 0); mistK = 1; burstsClear();
      zoneAt(null); hallDay(false);
      whenReady(cast.ton, (P) => { P.noBlock = false; P.rate = 1; gaze(P, null); });
      whenReady(cast.pho, (P) => { rest(P, 0); gaze(P, null); });
      whenReady(cast.ym, (P) => { P.group.visible = false; }); ymBai.visible = false;
      whenReady(cast.aunt, (P) => { put(P, P.home.x, P.home.z, P.home.ry); P.seated = false; P.rest.take = 'Idle_3'; P.rest.win = null; rest(P, 0); P.group.visible = true; castSolid(); });
      dayCast(true);
    }
    /* who is on the ground: the other masters and the monks on day one only (the next morning he sits alone) */
    function dayCast(one) { for (const P of [cast.hermitA, cast.red, cast.hermitB, cast.white].concat(cast.monks)) whenReady(P, (Q) => { Q.group.visible = one; }); }
    function tonHome() { whenReady(cast.ton, (P) => { put(P, P.home.x, P.home.z, P.home.ry); P.seated = false; rest(P, 0); P.rest.take = 'Idle_3'; take(P, 'Idle_3', 0); P.group.visible = true; castSolid(); }); }
    function arriveBegin() {
      dayOneStage(); setFormation('arrive'); tonHome();
      baiPut(myBai, TON_BAI.x, TON_BAI.y, TON_BAI.z, TON_BAI.ry);
      setPhase('arrive', { complete: false });
      if (warmSounds) warmSounds(WARM_DAY1);
      const run = play.run;
      after(4.2, () => { if (live(run) && phase === 'arrive' && !play.busy && !heard.has('q3v')) queueLine('q3v'); });
    }
    /* THE GIRL'S HANDFUL OF PETALS (the plan's §3.7, picture 2: "a handful of petals thrown beside him (play)"). The
       children have come to Ton's table to watch (kidsCall); when the bai sri is in his hands and Ton has said his line,
       the girl jumps for joy and throws up what she has gathered off the turf: one jump of her own take (its fifth
       second: crouch, both arms thrown up, down again), a third of a master's handful let go as her hands pass her head,
       falling round her and toward him, her laugh with it; his eyes are on her for it (tonTalk). If the two of them are
       not there (he spoke to Ton as they ran in), nothing is thrown: a jump that begins from a run is a stumble. */
    const JUMP = { t0: 4.42, t1: 5.42, secs: 1.2, let: 0.56 };
    function kidsToss(run) {
      const D = kidsDir, K = kids[0], P = K.P; D.hold = false; D.t = 0;
      if (formNow !== 'arrive' || D.ph !== 'restW' || !P.ready || K.moving || !P.group.visible || !P.acts.Happy_jump) return false;
      const g = P.group.position, dx = yaw.position.x - g.x, dz = yaw.position.z - g.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d;
      span(P, 'Happy_jump', JUMP.t0, JUMP.t1, JUMP.secs, { fade: 0.22, then: (Q) => rest(Q, 0.35) });
      after(JUMP.let, () => { if (!live(run) || !P.group.visible) return;
        petalBurst([g.x + ux * 0.1, 1.62, g.z + uz * 0.1], [g.x + ux * 0.5, g.z + uz * 0.5], dayClock.t, { r: 0.6, up: 1.25, n: 56, s: 0.03, seed: 4417 });
        if (worldSfx && !(soundOff && soundOff())) { const pan = panAt(g.x, g.z);
          worldSfx('x3petals', 0.3, 1.08, pan);
          if (worldSfx('x3os1', 0.34, 1, pan)) { ambLast = 'x3os1'; ambBusy = dayClock.t + 3.6; extrasHeard.laugh++; } }
        extrasHeard.toss++; });
      return true;
    }
    /* THEIR PLAY AT EVERY STOP OF THEIR CHASE (c_crowd.js kidsTick schedules it; Chad, 12 Nov 2026: "keep looping it every
       cycle"). The child jumps for joy (its own jump: the girl's is JUMP above; the boy's, read from his take by
       tools/probes/takeheights.mjs, crouches at 0.6 s and has his right hand over his head at 1.0 to 1.2) and lets go of a
       handful as its hands pass its head, up over the other child, to fall round them both: a third of a master's handful,
       from the children's own pool, lying on the turf eighteen seconds and then going into it (c_zfx.js). The petals'
       rustle with it, quiet and by how near he is, never over a line, a bow or the pull; nothing is thrown in the pull */
    const BOYJUMP = { t0: 0.55, t1: 1.55, secs: 1.25, let: 0.62, hand: 1.12 };
    function kidThrow(K, O) {
      const P = K.P; if (!P.ready || !P.group.visible || K.moving || !P.acts.Happy_jump || play.pull || play.bow || formNow !== 'arrive') return false;
      const J = K.i ? BOYJUMP : JUMP, g = P.group.position, o = O.P.group.position, run = play.run;
      const dx = o.x - g.x, dz = o.z - g.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, reach = Math.min(0.85, 0.55 * d + 0.25);
      span(P, 'Happy_jump', J.t0, J.t1, J.secs, { fade: 0.22, then: (Q) => rest(Q, 0.35) });
      const seed = 5101 + 97 * kidsDir.stops + 31 * K.i;
      after(J.let, () => { if (!live(run) || !P.group.visible || play.pull) return;
        petalBurst([g.x + ux * 0.1, J.hand || 1.62, g.z + uz * 0.1], [g.x + ux * reach, g.z + uz * reach], dayClock.t, { r: 0.55, up: 1.15, n: 40, s: 0.03, seed, pool: kidPool, sink: 18 });
        const dh = Math.hypot(yaw.position.x - g.x, yaw.position.z - g.z);
        if (worldSfx && !(soundOff && soundOff()) && dayClock.t >= speak.until && !play.bow && dh < 9) worldSfx('x3petals', 0.26 * c01(1.3 - dh / 9), K.i ? 1.14 : 1.06, panAt(g.x, g.z));
        extrasHeard.toss++; });
      return true;
    }
    /* (v26.12: "Add a second") AS HE RAISES HIS BAI SRI AT THE TABLES the children who followed him there (c_crowd.js
       kidsFollow) throw their handfuls up over him, to fall before him past his eyes: the girl, and the boy a moment after
       her, each from its own jump (JUMP, BOYJUMP), each a third of a master's handful from the children's pool, lying on
       the gravel and going into it as theirs do; her laugh with it. A child not standing still within four metres of him
       (still on the way) throws nothing: a throw from out of reach is not one. Thrown high to land 1.5 m before him, where
       his eyes on the tables see them come down: at 0.7 m they fell under his raised bai sri, unseen (photographed) */
    const TABLE_TOSS = { ahead: 1.5, reach: 4.0, gap: 0.65, first: 0.15 };
    function kidsTables(run) {
      if (!kidsDir.follow) return false;
      const fx = -Math.sin(yaw.rotation.y), fz = -Math.cos(yaw.rotation.y), to = [yaw.position.x + fx * TABLE_TOSS.ahead, yaw.position.z + fz * TABLE_TOSS.ahead];
      let n = 0;
      for (const K of kids) {
        const P = K.P, g = P.group.position;
        if (!P.ready || !P.group.visible || K.moving || !P.acts.Happy_jump || Math.hypot(yaw.position.x - g.x, yaw.position.z - g.z) > TABLE_TOSS.reach) continue;
        const J = K.i ? BOYJUMP : JUMP, i = n++;
        after(TABLE_TOSS.first + i * TABLE_TOSS.gap, () => { if (!live(run) || !P.group.visible) return;
          span(P, 'Happy_jump', J.t0, J.t1, J.secs, { fade: 0.22, then: (Q) => rest(Q, 0.35) });
          after(J.let, () => { if (!live(run) || !P.group.visible) return;
            petalBurst([g.x, J.hand || 1.62, g.z], to, dayClock.t, { r: 0.7, up: 1.7, n: 44, s: 0.03, seed: 6203 + 17 * K.i, pool: kidPool, sink: 18 });
            if (worldSfx && !(soundOff && soundOff())) { const pan = panAt(g.x, g.z);
              worldSfx('x3petals', 0.3, K.i ? 1.12 : 1.06, pan);
              if (!K.i && worldSfx('x3os1', 0.3, 1, pan)) { ambLast = 'x3os1'; ambBusy = dayClock.t + 3.6; extrasHeard.laugh++; } }
            extrasHeard.toss++; }); });
      }
      return n > 0;
    }
    function tonTalk() {
      if (phase !== 'arrive' || play.busy) return false;
      const run = play.run; play.busy = true; objectiveFor('arrive');
      kidsCall();
      /* he is stood a stated distance before Ton and turned to his face (v14.1: never from wherever he happened to stop),
         and held there while they speak; Ton turns to him */
      { const g = cast.ton.group.position, dx = yaw.position.x - g.x, dz = yaw.position.z - g.z, d = Math.hypot(dx, dz) || 1, r = Math.max(1.9, Math.min(2.3, d));
        const at = { x: g.x + dx / d * r, z: g.z + dz / d * r };
        if (kit) kit.root(true);
        lookAt({ x: g.x, y: 1.5, z: g.z }, 0.8, null, at);
        whenReady(cast.ton, (P) => turnPerson(P, faceTo(g.x, g.z, at.x, at.z), 0.5)); }
      line('tn3a1', cast.ton); queueGap(0.3); line('q3p1'); queueGap(0.3);
      /* "Take one.": he turns to the table, takes it up and holds it out in both hands (his own take), and it is the
         player's when the line has said so */
      queueLine('tn3a2', () => { if (!live(run)) return;
        const P = cast.ton, g = P.group.position, toTable = faceTo(g.x, g.z, TON_BAI.x, TON_BAI.z), toHim = faceTo(g.x, g.z, yaw.position.x, yaw.position.z);
        P.actN++; turnPerson(P, toTable, 0.4); hold(P, 'give', 0.18, 0.5, 0.4);                       // his hands come up before his chest as he turns to the table
        after(0.45, () => { if (live(run)) play.tonGive = { k: 0 }; fx('x3baitake', 0.3, -0.3); });   // it is in his hands
        after(0.95, () => { if (!live(run)) return; turnPerson(P, toHim, 0.55); span(P, 'give', 0.5, 1.9, 1.4, { fade: 0.2, hold: 1.5 }); });   // and held out to him in both
        after(1.7, () => { if (live(run)) lookAt({ x: myBai.position.x, y: myBai.position.y + 0.3, z: myBai.position.z }, 1.0); });           // his eyes go down to it
        after(3.1, () => { if (!live(run)) return; play.tonGive = null; myBai.visible = false; fx('x3baitake', 0.36); baiHands(true, { from: -1, p: 0, secs: 0.8 });
          span(P, 'give', 3.6, 5.85, 1.9, { fade: 0.3, then: (Q) => rest(Q, 0.7) });
          after(0.9, () => { if (live(run)) lookAt({ x: g.x, y: 1.5, z: g.z }, 1.1); }); }); });                                                // and back up to Ton
      /* and as Ton's line ends, the girl by the table jumps for joy and throws up her petals: his eyes go to her (borrowed
         for the moment it takes, v11.1: wherever he stood to speak to Ton, the throw is in his frame), and then the
         ground is his to walk */
      queueFn(() => { if (!live(run)) return;
        const tossed = kidsToss(run);
        if (tossed) { const g = kids[0].P.group.position; lookAt({ x: g.x, y: 1.3, z: g.z }, 0.75); }
        after(tossed ? 1.75 : 0, () => { if (!live(run)) return; play.busy = false; play.tonGive = null; if (kit) kit.root(false);
          if (!play.bai) { myBai.visible = false; baiHands(true, { from: -1, p: 0, secs: 0.5 }); } kidsDir.hold = false; setPhase('baisri'); kidsFollow(true); }); });
      return true;
    }
    /* THE OFFERING TABLES: he raises the bai sri in both hands to the small Buddha at the centre of the wheel, and bows his head */
    function payRespects() {
      if (phase !== 'baisri' || play.busy || !play.bai) return false;
      const run = play.run; play.busy = true; objectiveFor('baisri');
      if (kit) kit.root(true);
      lookAt(BUDDHA, 1.1, () => { if (!live(run)) return;
        baiRaise(1, 1.4); kidsTables(run);
        after(1.5, () => { if (!live(run)) return; play.bow = { t: 0, prev: 0, n: 1, secs: 3.4, depth: 0.5, run, sound: '', done: () => {
          baiRaise(0, 1.3);
          after(1.2, () => { if (!live(run)) return; if (kit) kit.root(false); play.busy = false; tonToPlace(); kidsForm('arrive'); setPhase('tables'); }); } }; }); });
      return true;
    }
    /* Ton goes to his group while the player's eyes are on the tables (a change made where no shot can see it: v24.12) */
    function tonToPlace() { whenReady(cast.ton, (P) => { put(P, TON_PLACE.x, TON_PLACE.z, faceTo(TON_PLACE.x, TON_PLACE.z, 0, -11.2)); P.seated = true; P.rest.take = 'seiza'; P.rest.win = { seiza: SEIZA_WIN }; rest(P, 0); castSolid(); }); }

    /* ================================================================ P2 · A PLACE; P3 · THE HOMAGE */
    function kneelPlace(instant) {
      if (play.knelt && !instant) return false;
      play.knelt = true; zoneAt(null);
      if (kit) kit.root(true);
      /* the bai sri goes down out of his hands under the frame's foot, and stands on the turf before him */
      /* (a metre before him and a little to his left: nearer, it stood under the frame's foot and behind his own hand) */
      const front = { x: PLACE.x - Math.sin(PLACE_RY) * 1.0 - Math.cos(PLACE_RY) * 0.3, z: PLACE.z - Math.cos(PLACE_RY) * 1.0 + Math.sin(PLACE_RY) * 0.3 };
      const setDown = () => { baiHands(false); baiPut(myBai, front.x, 0.012, front.z, 0.6); handsAway(true); };
      if (instant) {
        setDown();
        yaw.position.x = PLACE.x; yaw.position.z = PLACE.z; yaw.rotation.y = PLACE_RY; pitch.rotation.x = -0.05;
        if (kit) kit.pose('lying', { y: KNEEL.y, yaw: PLACE_RY, span: KNEEL.span, pitchLo: KNEEL.lo, pitchHi: KNEEL.hi, secs: 0.05 });
        return true;
      }
      const run = play.run; play.busy = true;
      fx('x3kneel', 0.32); setPhase('place'); baiRaise(-1, 0.9);                // (it goes down under the frame's foot as he kneels, and is on the turf before him when he looks)
      turnTo(PLACE_RY, 1.1, Object.assign({ pos: PLACE, pitch: -0.3 }, KNEEL), () => { if (!live(run)) return; fx('x3baiset', 0.36); setDown();
        after(0.5, () => { if (!live(run)) return; play.busy = false; objectiveFor('place', { complete: false }); }); });
      return true;
    }
    /* THE HOMAGE: the monks' chant over the loudspeakers; the whole ground makes the krap three times on its three
       lines and once more for the teachers, and he with it, his hands joined. Each line is captioned as it is chanted
       (v21.31), timed from the homage's own start so it is right when the game is muted. */
    const HOMAGE = { bow: 5.6, n: 4, lead: 1.2 };
    /* WHERE EACH LINE OF THE CHANT IS in its file, seconds from its start (masters/v26.0/chant/timing.json: the lines
       are laid where the bows are, and measured there): on the ground's loudspeakers, and from the temple across the
       fields (ending D). The captions stand on these, so they are right when the game is muted (v21.31) */
    const CHANT = { near: [[1.4, 6.6], [7.0, 10.9], [12.6, 18.0]], far: [[0.5, 5.7], [6.1, 10.0], [11.7, 17.1]] };
    function homage() {
      if (phase !== 'place' || !play.knelt || play.homage || play.busy) return false;
      const run = play.run; play.busy = true; objectiveFor('place');
      handsAway(false);
      if (kit) { kit.pray(true, { secs: 0.9, y: -0.3 });
        kit.pose('lying', { y: KNEEL.y, yaw: PLACE_RY, span: 0.02, pitchLo: -1.4, pitchHi: KNEEL.hi, secs: 0.3 });
        if (kit.captions) kit.captions([1, 2, 3].map((k) => ({ at: CHANT.near[k - 1][0], end: CHANT.near[k - 1][1], text: W['cap' + k], sub: W['cap' + k + 'Sub'] }))); }
      fx('x3chant', 0.64); play.chanting = true;                               // (the loudspeakers carry the chant now: the ground's music stops for it, mixBeds)
      dancersStill();                                                          // (and the dancers stop where they are and turn to the tables: c_crowd.js)
      whenReady(cast.ton, (P) => hold(P, 'prostrate', 0.15, 0.85, 0.6));
      after(HOMAGE.lead, () => { if (!live(run)) return;
        play.bow = { t: 0, prev: 0, n: HOMAGE.n, secs: HOMAGE.bow * HOMAGE.n, depth: 1.0, run, sound: 'x3bowall', done: () => homageDone(run) };
        for (let k = 0; k < HOMAGE.n; k++) after(k * HOMAGE.bow, () => { if (!live(run)) return; crowdBow(HOMAGE.bow - 0.25, k === HOMAGE.n - 1);
          span(cast.ton, 'prostrate', KRAP.from, KRAP.to, HOMAGE.bow - 0.3, { fade: 0.4, hold: k === HOMAGE.n - 1 ? 0 : -0.35, then: k === HOMAGE.n - 1 ? (P) => rest(P, 0.9) : null }); }); });
      return true;
    }
    function homageDone(run) {
      if (!live(run)) return;
      play.homage = true; play.chanting = false; saveMark();
      if (kit) { kit.pray(false, { secs: 1.2 }); kit.pose('lying', { y: KNEEL.y, yaw: PLACE_RY, span: KNEEL.span, pitchLo: KNEEL.lo, pitchHi: KNEEL.hi, secs: 0.3 }); if (kit.captions) kit.captions(null); }
      after(1.4, () => { if (live(run)) festivalBegin(); });
    }
    /* THE BOWS, his own: the view lowered to the ground and brought back, laid on his look as a delta and taken off again
       (v11.1), once for each bow of `n` over `secs` */
    function bowTick(wdt) {
      const Bw = play.bow; if (!Bw) return;
      if (!live(Bw.run)) { play.bow = null; return; }
      const t0 = Bw.t; Bw.t += wdt;
      const one = Bw.secs / Bw.n, u = Math.min(1, Bw.t / Bw.secs);
      const ph = (Bw.t % one) / one, d = -Bw.depth * Math.pow(Math.sin(Math.PI * Math.min(1, ph * 1.12)), 2) * (u < 1 ? 1 : 0);
      pitch.rotation.x += d - Bw.prev; Bw.prev = d;
      if (Bw.sound) for (let k = 0; k < Bw.n; k++) { const at = k * one + one * 0.3; if (t0 < at && Bw.t >= at) fx(Bw.sound, 0.36); }
      if (u >= 1) { pitch.rotation.x -= Bw.prev; play.bow = null; if (Bw.done) Bw.done(); }
    }

    /* ================================================================ THE FILM OF THE FESTIVAL, THEN P4 · THE LINE AND THE PULL */
    function festivalBegin() {
      const run = play.run;
      const ok = kit && kit.film && kit.film('festival', { onDone: () => { if (live(run)) lineBegin(false); } });
      if (!ok) lineBegin(false);
    }
    /* the line at Grandmaster Pho's bench, as the film leaves it: the throngs before the masters, the young man kneeling
       before the bench, the player second, Ton at his shoulder */
    function lineStage() {
      look('DAY1', 0); setFormation('bless'); zoneAt(null);
      whenReady(cast.ton, (P) => { put(P, TON_LINE.x, TON_LINE.z, faceTo(TON_LINE.x, TON_LINE.z, PHO_AT[0], PHO_AT[1])); P.seated = false; P.rest.take = 'Idle_3'; P.rest.win = null; rest(P, 0); castSolid(); });
      whenReady(cast.aunt, (P) => { put(P, AUNT_LINE.x, AUNT_LINE.z, AUNT_LINE.ry); rest(P, 0); castSolid(); });
      ymPlace();
      myBai.visible = false;
    }
    /* THE YOUNG MAN IS STOOD WHERE FOUR HANDS CAN MEET ON ONE BOWL: where Grandmaster Pho's two hands are when he lays
       them forward (his own take, at its stillest moment) and where the young man's are when he raises his bai sri are
       both measured on the bodies (handsAt), and the young man is moved so that the two middles stand over one another */
    const PHO_ON = { take: 'Sitting_Answering_Questions', from: 3.5, len: 1.2 }, YM_UP = 2.6;
    /* (his hands laid on it are a STILLNESS: a third of a second of that take round its middle, the pose the raised
       bai sri was solved to meet, there and back in six seconds. Played whole at the take's pace, 1.2 s there and back
       every 2.4, his head went 15 cm a way at 12 cm a second while his hands were pinned: Chad, 12 Nov, "bobbing and
       bouncing too much". And held half risen and standing, below, on a twentieth and a tenth of a second of the rise
       in six and seven seconds: on 0.28 and 0.5 s at the take's pace he bounced 16 and 11 cm, every half second and
       every second, all the while the player was offered the press) */
    const PHO_STILL = { len: 0.3, secs: 6 };
    function ymPlace() {
      const Y = cast.ym, Ph = cast.pho; if (!Y || !Ph) return;
      const [bx, bz] = benchAt(0.46, YM_B), ry = faceTo(bx, bz, PHO_AT[0], PHO_AT[1]);
      put(Y, bx, bz, ry);
      whenReady(Y, () => whenReady(Ph, () => {
        play.ymHands = meetHands(Ph, PHO_ON.take, PHO_ON.from + PHO_ON.len * 0.5, Y, 'offer', YM_UP);
        Y.group.visible = true; rest(Y, 0);
        baiPut(ymBai, Y.group.position.x, 0.012, Y.group.position.z, 0.4); ymBai.visible = false; }));
    }
    function lineBegin(resumed) {
      const run = play.run;
      lineStage();
      yaw.position.set(LINE_AT.x, EYE, LINE_AT.z); yaw.rotation.y = phoYawFrom(LINE_AT); pitch.rotation.x = -0.08;
      if (kit) { kit.pose('standing', { secs: 0.05 }); kit.root(true); if (kit.getFade && kit.getFade() > 0.01) kit.fade(0, 1.1); }
      play.knelt = false; play.looked = false; play.busy = true; play.pull = null; handsAway(false);
      baiHands(true, { p: 0, secs: 0.01 });
      setPhase('festival', { complete: false });
      /* THE BLESSING AHEAD OF HIM (photographs 5 and 6), then the pull */
      const T = { up: 1.2, on: 2.6, petals: 6.4, down: 9.6, trance: 10.4, rise: 11.2, pull: 12.0, say: 15.5 };
      after(T.up, () => { if (!live(run)) return; ymBai.visible = true; play.ymCarry = true; span(cast.ym, 'offer', 5.9, YM_UP, 1.5, { hold: 0.5, fade: 0.5 }); lay(cast.ym, ymGrip, { secs: 0.5 }); fx('x3baitake', 0.22, 0.2); });
      after(T.on, () => { if (!live(run)) return; hold(cast.pho, PHO_ON.take, PHO_ON.from + PHO_ON.len * 0.5 - PHO_STILL.len * 0.5, PHO_STILL.len, 0.9, PHO_STILL.secs); lay(cast.pho, phoGrip, { secs: 1.0 }); });
      after(T.petals, () => { if (!live(run)) return; lay(cast.pho, null, { secs: 0.45 }); span(cast.pho, 'Sit_Cheer_with_Left_Hand', 2.2, 2.2, 2.4, { fade: 0.5, curve: petalTake, then: (P) => rest(P, 0.8) });      // (v35.0: y_stage.js petalTake)
        after(1.3, () => { if (!live(run)) return; const Y = cast.ym.group.position, h = PHO_HAND_UP(); petalBurst(h, [Y.x, Y.z], dayClock.t, { r: 0.7, up: 1.2, seed: 6151 }); fx('x3petals', 0.45, 0.2); }); });
      after(T.down, () => { if (!live(run)) return; lay(cast.ym, null, { secs: 0.5 });
        span(cast.ym, 'offer', YM_UP + 0.5, 6.4, 1.6, { fade: 0.2, then: (P) => { play.ymCarry = false; ymSetDown(); take(P, 'sway', 1.4); } }); });
      after(T.rise, () => { if (live(run)) span(cast.pho, 'Sit_to_Stand_Transition_M', 0.3, 2.25, 2.6, { fade: 0.6, hold: 0.05, holdSecs: 6 }); });
      after(T.pull, () => { if (!live(run)) return; play.pull = { k: 0, to: 1, secs: 9, offer: false }; });
      after(T.say, () => { if (!live(run)) return; queueLine('q3u1');
        queueFn(() => { if (!live(run)) return;
          /* he stands, and has lifted his eyes: he is looking straight at him */
          span(cast.pho, 'Sit_to_Stand_Transition_M', 2.25, 3.4, 1.8, { fade: 0.3, hold: 0.16, holdSecs: 7 }); gaze(cast.pho, 'lens', { secs: 1.6, reach: 0.9 });
          play.pull.offer = true; play.busy = false; objectiveFor('festival', { complete: false }); }); });
    }
    /* where his raised hand is at the top of the throw */
    /* FOUR HANDS ON ONE BOWL (photograph 5), in play as in the film: the young man's bai sri rides his take's hands
       (measured before anything is laid on them: the grip is asked for before the hands are moved), his own hands
       hold it under its swell, and Grandmaster Pho's are laid on it from above */
    const ymGrip = () => { if (play.ymCarry) baiOnHands(ymBai, cast.ym, -0.03); const p = ymBai.position, g = cast.ym.group.position; return baiGrip([p.x, p.y, p.z], BAI.s, [g.x, g.z], 'under'); };
    const phoGrip = () => { const p = ymBai.position, g = cast.pho.group.position; return baiGrip([p.x, p.y, p.z], BAI.s, [g.x, g.z], 'on'); };
    /* (lowered, it is set down on the carpet before his knees) */
    function ymSetDown() { const Y = cast.ym.group, p = ymBai.position, ry = Y.rotation.y; play.ymSet = { from: [p.x, p.y, p.z], to: [Y.position.x + Math.sin(ry) * 0.46, 0.012, Y.position.z + Math.cos(ry) * 0.46], k: 0 }; }
    function PHO_HAND_UP() { const P = cast.pho; if (P && P.handR) { P.group.updateWorldMatrix(true, true); P.handR.getWorldPosition(_ph); return [_ph.x, _ph.y + 0.08, _ph.z]; } return [PHO_AT[0], 1.75, PHO_AT[1] - 0.3]; }
    /* the pull, every frame: his hands, his heart, the edges of the day and its sound, all on one number */
    function pullTick(wdt) {
      const Pu = play.pull; if (!Pu || !kit) return;
      if (Pu.k !== Pu.to) { const st = wdt / Pu.secs; Pu.k = Pu.to > Pu.k ? Math.min(Pu.to, Pu.k + st) : Math.max(Pu.to, Pu.k - st); }
      const k = smo(Pu.k);
      if (kit.tremble) kit.tremble(0.55 * k, { secs: 0.2 });
      if (kit.pulse) kit.pulse(k > 0.02 ? { bpm: 72 + 54 * k, erratic: 0.25 * k, vol: 0.5 * k } : null);
      if (kit.chill) kit.chill(0.5 * k, { secs: 0.2, tint: 'grey' });
      if (kit.hush && !Pu.hushOwn) kit.hush(0.55 * k, { secs: 0.2 });
      if (Pu.to === 0 && Pu.k === 0) { play.pull = null; if (kit.tremble) kit.tremble(0, { secs: 0.3 }); if (kit.pulse) kit.pulse(null); if (kit.chill) kit.chill(0, { secs: 0.5 }); if (kit.hush) kit.hush(0, { secs: 0.6 }); }
    }
    /* LOOK AT HIM: one press. The lens narrows a little on the man in white while the day's sound closes down to one
       tone; he does nothing but look. The hands come down, the heart slows, and the music is only music again. */
    function lookAtHim() {
      const Pu = play.pull;
      if (phase !== 'festival' || !Pu || !Pu.offer || play.looked || play.busy) return false;
      const run = play.run; play.looked = true; play.busy = true; objectiveFor('festival');
      Pu.hushOwn = true;
      if (kit.hush) kit.hush(1, { secs: 1.3 }); if (kit.lens) kit.lens(46, { secs: 1.7 });
      fx('x3tone', 0.45);
      lookAt(PHO_HEAD_NOW(), 1.5, () => { if (!live(run)) return;
        Pu.to = 0; Pu.secs = 3.2;
        after(3.4, () => { if (!live(run)) return;
          if (kit.lens) kit.lens(null, { secs: 2.4 }); if (kit.hush) kit.hush(0, { secs: 2.6 });
          gaze(cast.pho, null, { secs: 1.4 });
          span(cast.pho, 'Sit_to_Stand_Transition_M', 3.4, 0.3, 3.4, { fade: 0.3, then: (P) => rest(P, 0.8) });
          whenReady(cast.ym, (P) => { P.rest.take = 'seiza'; rest(P, 2.0); });
          setPhase('seen');
          after(1.2, () => { if (live(run)) seenLines(run); }); }); });
      return true;
    }
    function seenLines(run) {
      play.busy = true;
      queueLine('q3u2'); queueGap(0.4); line('tn3m1', cast.ton); queueGap(0.3); queueLine('q3u3'); queueGap(0.3); line('tn3m2', cast.ton);
      queueFn(() => { if (live(run)) checkBegin(false); });
    }

    /* ================================================================ P5 · THE CHECK */
    function checkBegin(resumed) {
      play.busy = false; play.pull = null;
      if (kit) { kit.root(false); if (resumed) { kit.pose('standing', { secs: 0.05 }); if (kit.getFade && kit.getFade() > 0.01) kit.fade(0, 0.9); } }
      setPhase('check', { complete: false });
      if (play.asked.size >= 2 && !play.checked) { const run = play.run; after(0.8, () => { if (live(run)) checkClose(run); }); }
    }
    function ask(who) {
      if (phase !== 'check' || play.busy || play.asked.has(who) || play.checked) return false;
      const run = play.run; play.busy = true; play.asked.add(who); saveMark(); objectiveFor('check');
      const P = who === 'ton' ? cast.ton : cast.aunt;
      /* (turned to him over half a second: v14.5, never a snap. It was set outright, and the one asked swung round on
         the frame of the press: the v26.2 debug's code lens) */
      whenReady(P, (Q) => turnPerson(Q, faceTo(Q.group.position.x, Q.group.position.z, yaw.position.x, yaw.position.z), 0.55));
      if (who === 'ton') { queueLine('q3c1'); queueGap(0.3); line('tn3c1', cast.ton); }
      else { queueLine('q3c2'); queueGap(0.3); line('ds3c1', cast.aunt); }
      queueFn(() => { if (!live(run)) return; play.busy = false;
        if (play.asked.size >= 2) checkClose(run); else objectiveFor('check', { complete: false }); });
      return true;
    }
    function checkClose(run) {
      play.busy = true; objectiveFor('check');
      queueGap(0.4); line('tn3c2', cast.ton); queueGap(0.4); queueLine('q3c3');
      queueFn(() => { if (!live(run)) return; play.checked = true; bank(W.noteAsked, 3); saveMark(); play.busy = false; betweenBegin(); });
    }

    /* ================================================================ THE NIGHT BETWEEN (a film), THEN DAY TWO */
    function betweenBegin() {
      const run = play.run;
      /* (v26.18: the morning's sounds decoded under the night film, so Ton's first line, half a second into the morning,
         is never asked of a cold buffer) */
      if (warmSounds) warmSounds(WARM_DAY2);
      const ok = kit && kit.film && kit.film('between', { onDone: () => { if (live(run)) dawnBegin(false); } });
      if (!ok) dawnBegin(false);
    }
    /* THE MORNING'S STAGE (v26.18, Chad, 16 Nov 2026: "instead of meeting him outside, i would like the scene to be set
       inside the main hall that has the naga statues outside"). The hall stands open, its inside drawn; Grandmaster Pho
       sits on its dais (the bench outside stands empty); the woman who serves him sits on the tile at his right hand; he
       is the chapter's pile where he sits. `hallDay(false)` puts day one back: the hall shut behind its glass, the
       bench's own man on it. */
    function hallDay(on) {
      hallShow(on, on);
      whenReady(cast.pho, (P) => { P.group.visible = !on; });
      whenReady(cast.phoH, (P) => { P.group.visible = on; if (on) { put(P, P.home.x, P.home.z, P.home.ry, P.home.y); rest(P, 0); gaze(P, null); } });
      PILE_POS.set(on ? PHO2_AT[0] : PHO_AT[0], on ? HF : 0, on ? PHO2_AT[1] : PHO_AT[1]); pile.position.copy(PILE_POS);
      auraSeat(on);
      play.inK = -1;
    }
    /* the woman who serves him, inside: seated on the tile at his right hand (the bench's own two numbers, from his seat),
       turned to the one who kneels. Nobody stands over a master who sits on the floor */
    const AUNT_IN = (() => { const [x, z] = seatAt(1.95, 0.95), [kx, kz] = seatAt(0.3, 1.9); return { x, z, ry: faceTo(x, z, kx, kz) }; })();
    function auntIn() { whenReady(cast.aunt, (P) => { put(P, AUNT_IN.x, AUNT_IN.z, AUNT_IN.ry); P.seated = true; P.rest.take = 'seiza'; P.rest.win = { seiza: SEIZA_WIN }; rest(P, 0); P.group.visible = true; castSolid(); }); }
    function tonStand(x, z, ry) { whenReady(cast.ton, (P) => { put(P, x, z, ry); P.seated = false; P.noBlock = false; P.rate = 1; P.rest.take = 'Idle_3'; P.rest.win = null; rest(P, 0); gaze(P, null); P.group.visible = true; castSolid(); }); }
    function tonSit() { whenReady(cast.ton, (P) => { put(P, TON_MAT.x, TON_MAT.z, faceTo(TON_MAT.x, TON_MAT.z, PHO2_AT[0], PHO2_AT[1])); P.seated = true; P.noBlock = false; P.rate = 1; P.rest.take = 'seiza'; P.rest.win = { seiza: SEIZA_WIN }; rest(P, 0); gaze(P, null); P.group.visible = true; castSolid(); }); }
    function dawnStage() {
      look('DAWN', 0); auraAt(0, 0); mistK = 1; burstsClear(); zoneAt(null);
      whenReady(cast.ym, (P) => { P.group.visible = false; }); ymBai.visible = false;
      hallDay(true); play.walk = null;
      tonStand(TON_DAWN.x, TON_DAWN.z, faceTo(TON_DAWN.x, TON_DAWN.z, DAWN_AT.x, DAWN_AT.z));
      auntIn();
      dayCast(false);
    }
    /* TON LEADS THE WAY (v26.18, Chad: "I want Ton to guide the player and walk together from the main outdoor waikru area,
       and walk towards the main hall and enter the main hall inside"). He says where they are going, turns and walks:
       by the lane west of the offering tables, east of the banner's pole that stands in it, up the three steps, to the
       landing beside the open half of the west door, where he turns and waits. Nothing here is timed (v7.4): he walks
       at his own walk's pace (the take's planted foot: c_cast.js `pace`), his take's rate driven from the ground he
       covers (v7.1); he stops and looks back when the one he leads is far behind, and goes on when he has come up; if
       he is passed he keeps walking. At the door he says his second line, lets him in first, follows, and sits down on
       a mat at the back when nobody is looking at him (a change made where no shot can see it: v24.12). */
    const TON_DOOR = { x: -3.3, z: HALL.z1 + 0.55 };                              // on the landing, before the door's fixed half
    const TON_MAT = { x: -0.85, z: HIN.zN + 8.7 };                                // the third row's mat, west of the hall's free post: 140 degrees behind the one who kneels, outside any frame
    const TON_WAY = [[TON_DAWN.x, TON_DAWN.z], [-4.35, -9.6], [-3.55, -15.35], [-3.4, -19.9], [TON_DOOR.x, TON_DOOR.z],
                     [HDOOR_AT.x - 0.12, HALL.z1 + 0.5], [HDOOR_AT.x, HALL.z1 - 1.0], [-1.25, -25.6], [TON_MAT.x, TON_MAT.z]];
    const TON_STOP = 4;                                                          // (the way's point at the door: he goes no further until the one he leads is inside)
    const WAY_END = [HDOOR_AT.x, HALL.z1];
    function turnDrop(P) { for (let i = turns.length - 1; i >= 0; i--) if (turns[i].P === P) turns.splice(i, 1); }
    function tonLead() { play.walk = { i: 1, v: 0, moving: false, waiting: false, hold: false, sat: false }; whenReady(cast.ton, (P) => { P.noBlock = true; castSolid(); }); }
    function walkTick(wdt) {
      const Wk = play.walk, P = cast.ton; if (!Wk || !P || !P.ready) return;
      const g = P.group.position, px = yaw.position.x, pz = yaw.position.z;
      const stop = (look) => { if (Wk.moving) { Wk.moving = false; Wk.v = 0; P.rate = 1; rest(P, 0.35); }
        if (look && !Wk.looking) { Wk.looking = true; turnPerson(P, faceTo(g.x, g.z, px, pz), 0.7); gaze(P, 'lens', { secs: 0.8, reach: 0.7 }); } };
      /* at his mat: he stands turned to the dais, and kneels once he is out of every frame */
      if (Wk.i >= TON_WAY.length) {
        if (Wk.moving) { stop(false); turnPerson(P, faceTo(g.x, g.z, PHO2_AT[0], PHO2_AT[1]), 0.6); }
        camera.updateMatrixWorld(); _hv.set(g.x, g.y + 1.1, g.z).project(camera);
        const seen = _hv.z < 1 && Math.abs(_hv.x) < 1.3 && Math.abs(_hv.y) < 1.5;
        if (!seen || play.knelt) { tonSit(); play.walk = null; }
        return; }
      if (Wk.hold) { stop(true); return; }                                       // (he is speaking: a line is finished before he moves off, v11.4)
      /* at the door he waits for the one he leads to go in first */
      if (Wk.i === TON_STOP + 1 && phase === 'dawn') { stop(true); return; }
      /* how far behind him the one he leads is, by each one's way left to the door */
      const lag = Wk.i <= TON_STOP ? Math.hypot(px - WAY_END[0], pz - WAY_END[1]) - Math.hypot(g.x - WAY_END[0], g.z - WAY_END[1]) : 0;
      if (Wk.i <= TON_STOP) { if (!Wk.waiting && lag > 6.5) Wk.waiting = true; else if (Wk.waiting && lag < 3.6) Wk.waiting = false; }
      else Wk.waiting = false;
      if (Wk.waiting) { stop(true); return; }
      if (!Wk.moving) { Wk.moving = true; Wk.looking = false; turnDrop(P); gaze(P, null, { secs: 0.5 }); P.actN++; take(P, 'Walking', 0.3); }
      const pace = (P.pace && P.pace.Walking) || 1.25, to = TON_WAY[Wk.i], dx = to[0] - g.x, dz = to[1] - g.z, d = Math.hypot(dx, dz);
      Wk.v += (pace * (lag < 0.6 ? 1.2 : 1) - Wk.v) * Math.min(1, wdt * 3.5);     // (eased into his stride; a little quicker when he has been passed)
      const step = Wk.v * wdt;
      if (d <= Math.max(step, 0.02)) { g.x = to[0]; g.z = to[1]; Wk.i++; }
      else { g.x += dx / d * step; g.z += dz / d * step; P.group.rotation.y += angTo(P.group.rotation.y, Math.atan2(dx, dz)) * Math.min(1, wdt * 5.5); }
      g.y += (hallGround(g.x, g.z) - g.y) * Math.min(1, wdt * 9);                 // (the steps are climbed as a stair: the floor under him, eased)
      P.rate = Math.max(0.5, Math.min(1.35, Wk.v / pace));
    }
    /* the line at the door, once: said when the one he leads comes to the steps (wherever Ton has got to: passed on the
       way, he says it from where he stands and comes on after), and never over another line */
    function doorTick() {
      if (phase !== 'dawn' || play.said2 || play.busy || lineQ.length || dayClock.t < speak.until) return;
      if (Math.hypot(yaw.position.x - HDOOR_AT.x, yaw.position.z - HDOOR_AT.z) > 4.4) return;
      const run = play.run; play.said2 = true;
      if (play.walk) { play.walk.hold = true; play.walk.looking = false; }
      line('tn3h2', cast.ton);
      queueFn(() => { if (live(run) && play.walk) play.walk.hold = false; });
    }
    /* HE IS INSIDE (the phase `hall`): banked the moment it counts. The order to go to his teacher comes when Ton's line
       is over (v21.21), with the ring on his mat */
    function hallEnter() {
      const run = play.run;
      play.busy = true; setPhase('hall');
      queueFn(() => { if (!live(run) || phase !== 'hall') return; play.busy = false; zoneAt(KNEEL2); objectiveFor('hall', { complete: false }); });
    }
    /* THE HALL'S LIGHT, BY WHERE HE STANDS: the morning's own outside, the room's inside, and between the foot of its
       steps and a metre past its door the one eased into the other by his place (never by a clock: he may stand in the
       doorway as long as he likes, and walk out again) */
    function hallLightTick() {
      if (phase !== 'dawn' && phase !== 'hall') return;
      const k = smo(c01((HALL.z1 + 1.5 - yaw.position.z) / 2.6));
      if (Math.abs(k - play.inK) < 0.008 && !(k !== play.inK && (k === 0 || k === 1))) return;
      play.inK = k;
      if (kit) kit.daylight(k <= 0 ? PRESETS.DAWN : k >= 1 ? PRESETS.HALLDAY : dayBlend(DAWN, HALLDAY, k), 0);
      phoLook.level.value = PHO_LEVEL.DAWN + (PHO_LEVEL.HALLDAY - PHO_LEVEL.DAWN) * k;
      lookName = k >= 1 ? 'HALLDAY' : 'DAWN';
    }
    function dawnBegin(resumed) {
      const run = play.run;
      dawnStage();
      yaw.position.set(DAWN_AT.x, EYE, DAWN_AT.z); yaw.rotation.y = doorYawFrom(DAWN_AT); pitch.rotation.x = DAWN_PITCH;
      if (kit) { kit.pose('standing', { secs: 0.05 }); kit.root(true); if (kit.getFade && kit.getFade() > 0.01) kit.fade(0, 1.4); }
      play.knelt = false; play.bowed = false; play.busy = true; play.said2 = false; handsAway(false);
      myBai.visible = false; baiHands(true, { p: 0, secs: 0.01 });
      setPhase('dawn', { complete: false });
      if (warmSounds) warmSounds(WARM_DAY2);
      /* Ton says where they are going; then the ground is his to walk, and Ton turns and leads */
      after(resumed ? 0.9 : 0.5, () => { if (!live(run)) return; line('tn3h1', cast.ton);
        queueFn(() => { if (!live(run) || phase !== 'dawn') return; if (kit) kit.root(false); play.busy = false; tonLead(); objectiveFor('dawn', { complete: false }); }); });
    }
    /* a Continue made inside the hall: he stands a step and a half inside its door, his teacher across the room */
    function hallBegin() {
      dawnStage();
      yaw.position.set(HALL_IN.x, EYE, HALL_IN.z); yaw.rotation.y = pho2YawFrom(HALL_IN); pitch.rotation.x = -0.02;
      if (kit) { kit.pose('standing', { secs: 0.05 }); kit.root(false); if (kit.getFade && kit.getFade() > 0.01) kit.fade(0, 1.4); }
      play.knelt = false; play.bowed = false; play.busy = false; play.said2 = true; handsAway(false);
      myBai.visible = false; baiHands(true, { p: 0, secs: 0.01 });
      tonSit(); zoneAt(KNEEL2);
      setPhase('hall', { complete: false });
      if (warmSounds) warmSounds(WARM_DAY2);
    }
    /* P6 · he kneels on the mat before him, and sets the bai sri down beside him */
    /* (v26.18: inside the hall, from his seat on the dais by the bench's own two numbers: on the tile beside the mat, by his
       left knee and a little before it) */
    const BESIDE = (() => { const [x, z] = seatAt(0.8, 1.9); return { x, z }; })();
    const BESIDE_Y = HF + 0.012;
    function kneelPho(instant) {
      if (play.knelt && !instant) return false;
      play.knelt = true; zoneAt(null);
      if (kit) kit.root(true);
      const ry = pho2YawFrom(KNEEL2), setDown = () => { baiHands(false); baiPut(myBai, BESIDE.x, BESIDE_Y, BESIDE.z, 0.6); handsAway(true); };
      if (instant) {
        setDown();
        yaw.position.x = KNEEL2.x; yaw.position.z = KNEEL2.z; yaw.rotation.y = ry; pitch.rotation.x = 0.16;
        if (kit) kit.pose('lying', { y: KNEELH.y, yaw: ry, span: KNEELH.span, pitchLo: KNEELH.lo, pitchHi: KNEELH.hi, secs: 0.05 });
        look('HALLDAY', 0); play.inK = 1;
        return true;
      }
      const run = play.run; play.busy = true;
      fx('x3kneel', 0.32); setPhase('knelt'); baiRaise(-1, 0.9);
      look('HALLDAY', 0.5); play.inK = 1;
      turnTo(ry, 1.1, Object.assign({ pos: KNEEL2, pitch: 0.16 }, KNEELH), () => { if (!live(run)) return; fx('x3baiset', 0.36); setDown();
        after(0.5, () => { if (!live(run)) return; play.busy = false; objectiveFor('knelt', { complete: false }); }); });
      return true;
    }
    /* one bow, the bow owed a teacher; then he is told to sit */
    function bowPho() {
      if (phase !== 'knelt' || !play.knelt || play.bowed || play.busy) return false;
      const run = play.run, ry = pho2YawFrom(KNEEL2); play.busy = true; objectiveFor('knelt');
      handsAway(false);
      if (kit) { kit.pray(true, { secs: 0.8, y: -0.3 }); kit.pose('lying', { y: KNEELH.y, yaw: ry, span: 0.02, pitchLo: -1.4, pitchHi: KNEELH.hi, secs: 0.3 }); }
      after(0.9, () => { if (!live(run)) return;
        play.bow = { t: 0, prev: 0, n: 1, secs: 4.6, depth: 1.05, run, sound: 'x3kneel', done: () => { if (!live(run)) return;
          play.bowed = true; saveMark();
          if (kit) { kit.pray(false, { secs: 1.1 }); kit.pose('lying', { y: KNEELH.y, yaw: ry, span: KNEELH.span, pitchLo: KNEELH.lo, pitchHi: KNEELH.hi, secs: 0.3 }); }
          after(1.25, () => { if (live(run)) handsAway(true); });
          after(0.7, () => { if (!live(run)) return; line('ph3g1', cast.phoH);
            queueFn(() => { if (!live(run)) return; play.busy = false; objectiveFor('knelt', { complete: false }); }); }); } }; });
      return true;
    }
    /* P7, P8 · the telling and the answers: two films, one after the other */
    function tellAll() {
      if (phase !== 'knelt' || !play.bowed || play.busy || !kit || !kit.film) return false;
      const run = play.run; play.busy = true; objectiveFor('knelt');
      const next = () => { if (!live(run)) return; const ok2 = kit.film('answers', { onDone: () => { if (live(run)) toldBegin(false); } }); if (!ok2) toldBegin(false); };
      const ok = kit.film('tell', { onDone: next });
      if (!ok) next();
      return true;
    }
    function toldBegin(resumed) {
      const run = play.run;
      play.busy = true; setPhase('told', { complete: false }); handsAway(true);
      if (kit && kit.getFade && kit.getFade() > 0.01) kit.fade(0, 1.0);
      after(resumed ? 1.0 : 0.6, () => { if (!live(run)) return; line('ph3b0', cast.phoH); queueFn(() => { if (live(run)) breathBegin(); }); });
    }

    /* ================================================================ P9 · OPEN AND CLOSE (the forty-sixth seam)
       Hold to open, let go to close. While he holds, THE WORLD COMES IN: the light widens, the morning's mist thins, the
       gold on Grandmaster Pho rises, and (M7) every sound of the ground comes near. Each breath has a band that is
       enough, seconds wide, and an edge beyond it; nothing here tests a finger's speed. Three breaths: he is told when;
       he chooses when; it pulls, and he closes anyway. */
    /* OPEN AND CLOSE BY A GATE (v26.3, Chad, 13 Nov 2026: "the mini game is hard to play, can you change the mechanism to
       something else, or something that is more fun and engaging?", and his pick of four: "Drag a glowing gate open with
       one finger: soft lights of presences drift in toward you. Drag it shut when you feel it is enough, before they crowd
       you." The engine's gate, the forty-ninth seam). The same three breaths, their bands now seconds WIDE OPEN: a drag up
       opens it, the lights come in as fast as it stands open, and a drag down shuts it; the third pulls (heavier to shut,
       and it creeps open while he lets go). Grandmaster Pho's lines are the breath's, unchanged */
    /* FILL TO THE GOLD MARK (v26.8, Chad, 13 Nov 2026: "the minigame, looks very buggy, and i still dont understand how to
       play it, nor is it fun. You need to improve it visually, and think of how to make it even more engaging and fun";
       of three ways put to him, his: "Fill to the gold mark: Hold to open the lotus, and let go when its light reaches a
       big gold mark. Three times; on the third the chanting pulls it faster"). The engine's breath (the forty-sixth
       seam) in its lotus look: hold anywhere and the lotus opens, its light climbing a ring; the big gold mark on the
       ring is the band; let go inside it. LET GO is said in the gold every time (`told`), so the rule is always on
       screen. The third breath fills faster the fuller it is (`accel`): the chanting pulling it. Each band is about
       two seconds of holding wide; nothing tests a finger's speed */
    const BREATHS = [{ enough: 2.6, edge: 4.8, told: true, lead: 1.4 }, { enough: 2.4, edge: 4.6, told: true }, { enough: 2.2, edge: 4.6, told: true, accel: 1.3 }];
    const open = { k: 0, shown: -1, over: 0, i: -1, st: '' };
    function breathBegin() {
      if (!kit || !kit.event) { taughtBegin(false, { closed: 0, held: 0 }); return; }
      const run = play.run;
      play.busy = true; setPhase('breath', { complete: false });
      const said = { open: false };
      kit.event({
        kind: 'breath', look: 'lotus', demo: 'lotus', low: true, title: W.breathTitle, prompt: W.breathTitle, label: W.breathTitle,
        brief: TOUCHY ? W.breathBrief : W.breathBriefKey, whereWord: TOUCHY ? W.breathWhere : W.breathWhereKey,
        openWord: W.breathOpen, closeWord: W.breathClose, restWord: '', breaths: BREATHS, gain: 2, cost: 2, idle: 22, fall: 1.4, at: { sx: 0.5, sy: 0.7 },
        /* (the world opens with the lotus: the light, the mist, the gold on his teacher, and every sound of the ground) */
        onLevel: (k, held, i, st) => { open.k = k; open.i = i; open.st = st;
          if (st === 'wait' && i === 0 && !said.open) { said.open = true; fxLine('ph3b1'); }
          if (i === 2 && (st === 'open' || st === 'pull')) play.pull3 = k; else play.pull3 = 0; },
        onEnough: (i) => { if (i === 0) fxLine('ph3b2'); },
        onBreath: (rep) => { if (!live(run)) return 0;
          if (rep.result === 'held') { open.over = 1; fxLine('ph3bx'); if (kit.flash) kit.flash({ color: '#fff6e0', secs: 0.9, k: 0.55 });
            /* (he closes it for him, and THEN says what the next breath asks: held to its edge, the second breath went
               straight to the third with "It will pull. Close anyway." never said. The finger's play-through found it,
               on a box slow enough to hold two breaths past their edge) */
            const nx = rep.i === 0 ? 'ph3b3' : rep.i === 1 ? 'ph3b4' : null;
            if (!nx) return 1.6;
            const gap = (SECS.ph3bx || 0.8) + 0.9;
            after(gap, () => { if (live(run) && phase === 'breath') fxLine(nx); });
            return gap + (SECS[nx] || 3.5) + 0.4; }
          if (rep.result === 'unopened' && rep.again) { fxLine('ph3by'); return (SECS.ph3by || 5) + 0.5; }
          const next = rep.i + 1;
          if (next === 1) { fxLine('ph3b3'); return (SECS.ph3b3 || 3.5) + 0.4; }
          if (next === 2) { fxLine('ph3b4'); return (SECS.ph3b4 || 4.2) + 0.4; }
          return 0.6; },
        onIdle: (i) => { if (i === 0) fxLine('ph3b1'); }
      }).then((r) => { if (!live(run) || phase !== 'breath') return; open.k = 0; play.pull3 = 0;
        if (r && r.aborted) return;                                              // (a film or a reset took it: whoever did owns what is next)
        taughtBegin(false, { closed: r && r.closed != null ? r.closed : 0, held: r && r.held != null ? r.held : 0 }); });
    }
    /* a line said INSIDE the event: its clock is the event's, and the queue is held while a panel is up; it is one voice
       at a time because the event waits each line's length before the next breath is live (onBreath's answer) */
    function fxLine(name) { heard.add(name); whenReady(cast.phoH, (P) => talk(P, SECS[name] || 1.2)); if (worldSfx && !(soundOff && soundOff())) worldSfx(name, 1, 1, 0); }
    /* the world laid on the level, every frame: the light, the mist, the gold; past the band, the white and the lag */
    const _lerpHex = (a, b, k) => _c1.setHex(a).lerp(_c2.setHex(b), k).getHex(), _c1 = new THREE.Color(), _c2 = new THREE.Color();
    function dayBlend(A, Bp, k) {
      const n = (x, y) => x + (y - x) * k, arr = (x, y, col) => x.map((v, i) => (col[i] ? _lerpHex(v, y[i], k) : n(v, y[i])));
      return { stops: A.stops.map((s, i) => [n(s[0], Bp.stops[i][0]), '#' + _c1.set(s[1]).lerp(_c2.set(Bp.stops[i][1]), k).getHexString()]),
               bg: _lerpHex(A.bg, Bp.bg, k), fog: arr(A.fog, Bp.fog, [1, 0]), hemi: arr(A.hemi, Bp.hemi, [1, 1, 0]), key: arr(A.key, Bp.key, [1, 0, 0, 0, 0]),
               fill: arr(A.fill, Bp.fill, [1, 0]), stars: 0, moon: 0, sun: n(A.sun, Bp.sun), clouds: n(A.clouds, Bp.clouds),
               vmHemi: arr(A.vmHemi, Bp.vmHemi, [1, 1, 0]), vmKey: arr(A.vmKey, Bp.vmKey, [1, 0]) };
    }
    function openTick(wdt, t) {
      if (phase !== 'breath' && open.shown <= 0 && open.over <= 0) return;
      const live2 = phase === 'breath', k = live2 ? open.k : 0, e = smo(c01(k / 0.9));
      if (Math.abs(e - open.shown) > 0.004 || (!live2 && open.shown !== 0)) { open.shown = live2 ? e : 0;
        /* (v26.18: inside the hall, the room's own pair of looks; the light in its glass warms with it) */
        if (kit) kit.daylight(open.shown > 0 ? dayBlend(HALLDAY, HALLOPEN, open.shown) : PRESETS.HALLDAY, 0);
        hallGlassMix('MORNING', 'OPEN', open.shown);
        phoLook.level.value = PHO_LEVEL.HALLDAY + (PHO_LEVEL.HALLOPEN - PHO_LEVEL.HALLDAY) * open.shown; mistK = 1 - 0.7 * open.shown; }
      auraAt(open.shown * 0.95, t);
      /* the third breath pulls: his hands begin to drift as they did in the line */
      if (kit && kit.tremble) kit.tremble(live2 ? 0.4 * smo(c01((play.pull3 || 0) * 1.4 - 0.5)) : 0, { secs: 0.2 });
      /* held to the edge: the picture lags and shakes a moment, and settles */
      if (open.over > 0) { open.over = Math.max(0, open.over - wdt / 1.8); if (kit && kit.smear) kit.smear(0.6 * open.over, { secs: 0.1 }); }
    }
    function taughtBegin(resumed, res) {
      const run = play.run;
      play.breath = res || play.breath || { closed: 0, held: 0 };
      play.busy = true; setPhase('taught', { complete: false });
      const c = play.breath.closed;
      bank(c >= 3 ? W.noteBreath3 : c === 2 ? W.noteBreath2 : c === 1 ? W.noteBreath1 : W.noteBreath0, 0);
      after(resumed ? 1.0 : 0.9, () => { if (!live(run)) return;
        line('ph3b5', cast.phoH); queueGap(0.6); line('ph3p1', cast.phoH);         // (v26.8: the road in one line, Chad's "greatly shortened")
        queueFn(() => { if (live(run)) decideBegin(false); }); });
    }
    function decideBegin(resumed) {
      play.busy = false;
      setPhase('decide', { complete: false });
      /* the four endings share one close, and its cues are fired by a helper (endingScene): the engine warms a scene's
         cues by reading that scene's OWN source, so these would play nothing the first time. Warmed here by name, a
         whole ending before they are wanted (chaptertest reads this list, and fails a cue of the close it lacks) */
      if (warmSounds) warmSounds(['x3closemus', 'x3baitake', 'ph3z0', 'ph3z1', 'x3tone', 'x3petals', 'q3z1', 'x3lastmus', 'x3baiset', 'ph3z2', 'q3K1']);
      if (resumed) after(0.6, openDecision); else openDecision();
    }

    /* ---------------------------------------------------------------- the decision: Grandmaster Pho, on his bench */
    const _ndc = new THREE.Vector3();
    const INTERACT_R = 3.4;
    const PILE_POS = new THREE.Vector3(PHO_AT[0], 0, PHO_AT[1]);              // (he is the chapter's pile: where he sits, not the bench's middle; in the morning, on the hall's dais: hallDay)
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileLive = () => decOpen && phase === 'decide';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, PILE_POS.y + 1.0, PILE_POS.z).project(camera); }
    function pileInView() { if (!pileLive()) return false; const n = pileScreen(); return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1; }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() { if (!pileLive()) return false; startDecision(); return true; }

    /* ---------------------------------------------------------------- the hotspots (each pressed, never looked at: v21.9) */
    const _hv = new THREE.Vector3();
    const markHit = (posF, frac = 0.1) => (x, y) => { const p = posF(); camera.updateMatrixWorld(); _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 && Math.hypot(x - _hv.x, (y - _hv.y) / Math.max(0.3, camera.aspect)) < frac; };
    const hsTon = { id: 'ton', pos: { x: 0, y: 1.5, z: 0 }, radius: 2.9, prompt: W.hotTon, hits: markHit(TON_HEAD, 0.14),
      enabled: () => phase === 'arrive' && !play.busy, onInteract() { return tonTalk(); } };
    const hsAskTon = { id: 'askTon', pos: { x: 0, y: 1.5, z: 0 }, radius: 2.9, prompt: W.hotAskTon, hits: markHit(TON_HEAD, 0.14),
      enabled: () => phase === 'check' && !play.busy && !play.checked && !play.asked.has('ton'), onInteract() { return ask('ton'); } };
    const hsAskAunt = { id: 'askAunt', pos: { x: 0, y: 1.42, z: 0 }, radius: 2.9, prompt: W.hotAskAunt, hits: markHit(AUNT_HEAD, 0.14),
      enabled: () => phase === 'check' && !play.busy && !play.checked && !play.asked.has('aunt'), onInteract() { return ask('aunt'); } };
    const hsLook = { id: 'look', pos: { x: PHO_HEAD.x, y: PHO_HEAD.y, z: PHO_HEAD.z }, radius: 9, prompt: W.hotLook, anyView: true, hits: markHit(PHO_HEAD_NOW, 0.16),
      enabled: () => phase === 'festival' && !!play.pull && play.pull.offer && !play.looked && !play.busy, onInteract() { return lookAtHim(); } };
    const hotspots = [
      hsTon,
      { id: 'tables', pos: { x: TABLES_AT.x, y: 1.25, z: TABLES_AT.z - 1.0 }, radius: 2.6, prompt: W.hotTables, hits: markHit(() => BUDDHA, 0.2),
        enabled: () => phase === 'baisri' && play.bai && !play.busy, onInteract() { return payRespects(); } },
      { id: 'place', pos: { x: PLACE.x, y: 0.9, z: PLACE.z }, radius: 2.3, prompt: W.hotPlace, mark: false,
        enabled: () => phase === 'tables' && !play.knelt && !play.busy, onInteract() { return kneelPlace(false); } },
      /* (pressed from where he kneels, named by the badge, no mark: chapter 2's rule for a press made kneeling) */
      { id: 'homage', pos: { x: PLACE.x, y: 0.9, z: PLACE.z }, radius: 4, anyView: true, prompt: W.hotHomage, mark: false,
        enabled: () => phase === 'place' && play.knelt && !play.homage && !play.busy && !play.turning, onInteract() { return homage(); } },
      hsLook, hsAskTon, hsAskAunt,
      /* (v26.18: the three places of the morning are inside the hall, behind a gate the first frame keeps shut: walktest
         tries them in the ground they belong to, stage.grounds) */
      { id: 'kneel2', ground: 'the next morning', pos: { x: KNEEL2.x, y: HF + 0.9, z: KNEEL2.z }, radius: 2.3, prompt: W.hotKneel, mark: false,
        enabled: () => phase === 'hall' && !play.knelt && !play.busy, onInteract() { return kneelPho(false); } },
      { id: 'bow2', ground: 'the next morning', pos: { x: PHO2_HEAD.x, y: HF + 1.0, z: PHO2_HEAD.z }, radius: 4, anyView: true, prompt: W.hotBow, mark: false,
        enabled: () => phase === 'knelt' && play.knelt && !play.bowed && !play.busy && !play.turning, onInteract() { return bowPho(); } },
      { id: 'tell', ground: 'the next morning', pos: { x: PHO2_HEAD.x, y: HF + 1.0, z: PHO2_HEAD.z }, radius: 4, anyView: true, prompt: W.hotTell, mark: false,
        enabled: () => phase === 'knelt' && play.bowed && !play.busy, onInteract() { return tellAll(); } }
    ];
    /* a mark rides the person it is on */
    function hotTick() {
      const t = TON_HEAD(); hsTon.pos.x = hsAskTon.pos.x = t.x; hsTon.pos.y = hsAskTon.pos.y = t.y; hsTon.pos.z = hsAskTon.pos.z = t.z;
      const a = AUNT_HEAD(); hsAskAunt.pos.x = a.x; hsAskAunt.pos.z = a.z;
      const h = PHO_HEAD_NOW(); hsLook.pos.x = h.x; hsLook.pos.y = h.y; hsLook.pos.z = h.z;
    }

    /* ---------------------------------------------------------------- the frame */
    let windClock = 0;
    function updateNotes(dt, t) {
      const st = getState();
      const now = wallNow(), raw = lastWall0 ? Math.max(0, now - lastWall0) : 0, wdt = Math.min(0.25, raw); lastWall0 = now;
      /* (the people's own clocks run in a film too, v5.19: a film holds only those it has posed) */
      windClock += wdt; windTick(windClock); peopleTick(wdt, st !== 'cine'); mistTick(windClock); hazeTick(windClock); skyTick(windClock); flamesTick(windClock); hallFlamesTick(windClock); bulbsTick(windClock);
      /* (after the people: what is laid on a body's arm is laid on the pose its take has just written) */
      taperTick(windClock); kidsTick(wdt, st); dancersTick(wdt, st); dancersTurn(wdt);
      if (st !== 'cine') { peopleLevels(); lodTick(); zoneTick(now); }
      /* a Continue is placed before the card (the v4.8 contract): the saved moment's picture stands under it */
      if (!booted && !preplaced && kit) { const w0 = preStage(kit.getPhase()); if (w0) preplaced = w0; }
      mixBeds(wdt, st);
      const liveSt = st === 'play';
      if (!liveSt) { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
      /* a voice plays on under a panel while the chapter's clock stands still: its booking comes forward by the time the
         panel was up, as far as the voice's own end (e3c3's v21.21 law) */
      if (pausedAt) { const away = Math.max(0, now - pausedAt); pausedAt = 0;
        if (speak.voiceTo > dayClock.t) { const cut = Math.min(away, speak.voiceTo - dayClock.t); speak.until -= cut; speak.voiceTo -= cut; } }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      runTodo(); runSpeak(); runQueue();
      playTick(now, wdt);
    }
    function playTick(now, wdt) {
      hotTick();
      turnTick(wdt); bowTick(wdt); baiTick(wdt); awayTick(); pullTick(wdt); openTick(wdt, windClock);
      walkTick(wdt); doorTick(); hallLightTick();
      ambTick(); extrasSound();
      burstsTick(dayClock.t);
      /* what a person carries rides his hands */
      if (play.tonGive) { const G = play.tonGive; G.k = Math.min(1, G.k + wdt / 0.45);                   // lifted off the table into his hands, then carried by them
        if (handsMid(cast.ton, _hv)) { const k = smo(G.k); myBai.position.set(lp(TON_BAI.x, _hv.x, k), lp(TON_BAI.y, _hv.y - 0.02, k), lp(TON_BAI.z, _hv.z, k)); } }
      turnsTick(wdt);
      if (play.ymCarry && !(cast.ym.lay || cast.ym.layK > 0)) baiOnHands(ymBai, cast.ym, -0.03);     // (while his hands are laid on it, the grip itself carries it: ymGrip)
      if (play.ymSet) { const G = play.ymSet; G.k = Math.min(1, G.k + wdt / 0.5); const k = smo(G.k); ymBai.position.set(lp(G.from[0], G.to[0], k), lp(G.from[1], G.to[1], k * k), lp(G.from[2], G.to[2], k)); if (G.k >= 1) play.ymSet = null; }
      /* he walks onto the place: he kneels (the press is offered too) */
      if (phase === 'tables' && !play.knelt && !play.busy && Math.hypot(yaw.position.x - PLACE.x, yaw.position.z - PLACE.z) < 0.45) kneelPlace(false);
      /* (v26.18) he steps through the hall's door: he is inside; and onto his mat: he kneels */
      if (phase === 'dawn' && yaw.position.z < HALL.z1 - 0.35) hallEnter();
      if (phase === 'hall' && !play.knelt && !play.busy && Math.hypot(yaw.position.x - KNEEL2.x, yaw.position.z - KNEEL2.z) < 0.45) kneelPho(false);
      if (phase === 'hall' && !zone.g.visible && !play.knelt && !play.busy) zoneAt(KNEEL2);
      if (phase === 'tables' && !zone.g.visible && !play.knelt) zoneAt(PLACE);
    }
    /* TWO SOUNDS THAT BELONG TO SOMEONE (12 Nov). The wick catching, each time the taper's tip comes to a candle: heard
       by one who stands near her, quieter the further he is. And the child's laugh the ground already had, the
       children's own when they break into a run, at their place. Each waits its turn with the ground's other
       one-shots (one at a time, never over a line, never in the bow or the pull) */
    function extrasSound() {
      if (!worldSfx || (soundOff && soundOff())) return;
      const free = dayClock.t >= ambBusy && dayClock.t >= speak.until && !play.bow && !play.pull;
      if (taper.on && taper.P.ready) { const u = ((windClock % TAPER.T) + TAPER.T) % TAPER.T, at = u < 3 ? 0 : (u >= 4.5 && u < 7.5 ? 1 : -1);
        if (at >= 0 && at !== wickAt && free) { const wx = TAPER.at[0] - 0.2, wz = TAPER.at[1] - 0.84, d = Math.hypot(yaw.position.x - wx, yaw.position.z - wz);
          if (d < 6 && worldSfx('x3wick', 0.3 * c01(1.25 - d / 6), 1, panAt(wx, wz))) { ambBusy = dayClock.t + 1.4; extrasHeard.wick++; } }
        wickAt = at; }
      const ph = kidsDir.ph;
      if (ph !== kidsPh) { kidsPh = ph;
        if ((ph === 'runE' || ph === 'runW') && free && dayOne.visible && kids[0].P.ready) { const g = kids[0].P.group.position;
          if (worldSfx('x3os1', 0.34, 1, panAt(g.x, g.z))) { ambLast = 'x3os1'; ambBusy = dayClock.t + 3.8; extrasHeard.laugh++; } } }
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* ------------------------------------------------------------ a resume (§9)
       A CONTINUE IS PLACED BEFORE THE CARD (the v4.8 contract): under the chapter card the saved moment's picture is set,
       so nothing jumps when play begins; applyPhase does it all again on the first live frame, idempotently. The world's
       state (day one, day two, the formation) is derived from the phase and never stored beside it (§9). */
    function preStage(p0) {
      const R = readMark(p0);
      if (R.p === 'arrive') return '';
      if (DAY_TWO.has(R.p)) { dawnStage();
        const knelt = R.p !== 'dawn' && R.p !== 'hall';
        if (knelt) { tonSit(); look('HALLDAY', 0); play.inK = 1;
          yaw.position.x = KNEEL2.x; yaw.position.z = KNEEL2.z; yaw.rotation.y = pho2YawFrom(KNEEL2); pitch.rotation.x = 0.16; baiPut(myBai, BESIDE.x, BESIDE_Y, BESIDE.z, 0.6);
          if (kit) kit.pose('lying', { y: KNEELH.y, yaw: pho2YawFrom(KNEEL2), span: KNEELH.span, pitchLo: KNEELH.lo, pitchHi: KNEELH.hi, secs: 0.05 }); }
        else if (R.p === 'hall') { tonSit(); look('HALLDAY', 0); play.inK = 1; yaw.position.set(HALL_IN.x, EYE, HALL_IN.z); yaw.rotation.y = pho2YawFrom(HALL_IN); pitch.rotation.x = -0.02; myBai.visible = false; }
        else { yaw.position.set(DAWN_AT.x, EYE, DAWN_AT.z); yaw.rotation.y = doorYawFrom(DAWN_AT); pitch.rotation.x = DAWN_PITCH; myBai.visible = false; }
        return R.p; }
      dayOneStage();
      if (R.p === 'festival' || R.p === 'seen' || R.p === 'check') { lineStage(); yaw.position.set(LINE_AT.x, EYE, LINE_AT.z); yaw.rotation.y = phoYawFrom(LINE_AT); pitch.rotation.x = -0.08; return R.p; }
      setFormation('arrive');
      if (R.p === 'baisri') { tonHome(); myBai.visible = false; return R.p; }
      tonToPlace();
      if (R.p === 'tables') { myBai.visible = false; yaw.position.set(TABLES_AT.x, EYE, TABLES_AT.z); yaw.rotation.y = Math.PI; pitch.rotation.x = 0; return R.p; }
      if (R.p === 'place') { kneelPlace(true); play.knelt = false; return R.p; }
      return '';
    }
    function applyPhase(p0) {
      const R = readMark(p0);
      play.homage = R.homage; play.asked = new Set([R.ton && 'ton', R.aunt && 'aunt'].filter(Boolean)); play.checked = R.checked; play.bowed = R.bowed;
      play.breath = R.closed != null ? { closed: R.closed, held: R.held || 0 } : null;
      play.knelt = false; play.looked = false; play.pull = null; play.busy = false;
      if (R.p === 'arrive') { arriveBegin(); return; }
      if (DAY_TWO.has(R.p)) {
        if (R.p === 'dawn') { dawnBegin(true); return; }
        hallBegin();                                                              // (v26.18: every later morning phase finds him inside the hall, Ton on his mat at the back)
        if (R.p === 'hall') return;
        play.bowed = R.bowed;                                                    // (the morning's stage begins fresh and forgets the bow: its receipt is given back. The resume sweep found it: a Continue after his bow offered the bow again)
        kneelPho(true); setPhase('knelt', { complete: false });
        if (R.p === 'knelt') { if (!play.bowed) return; play.busy = true; const run = play.run;
          after(0.8, () => { if (!live(run)) return; line('ph3g1', cast.phoH); queueFn(() => { if (live(run)) { play.busy = false; objectiveFor('knelt', { complete: false }); } }); }); return; }
        play.bowed = true;
        if (R.p === 'told' || R.p === 'breath') { toldBegin(true); return; }
        if (R.p === 'taught') { taughtBegin(true, play.breath); return; }
        play.breath = play.breath || { closed: 0, held: 0 };
        decideBegin(true); return;
      }
      /* day one */
      dayOneStage();
      if (warmSounds) warmSounds(WARM_DAY1);
      if (R.p === 'festival') { lineBegin(true); return; }
      if (R.p === 'seen') { lineStage(); baiHands(true, { p: 0, secs: 0.01 }); if (kit) kit.root(true); play.looked = true; setPhase('seen', { complete: false }); const run = play.run; after(0.8, () => { if (live(run)) seenLines(run); }); return; }
      if (R.p === 'check') { lineStage(); baiHands(true, { p: 0, secs: 0.01 }); play.looked = true;
        if (play.checked) { betweenBegin(); return; }
        checkBegin(true); return; }
      setFormation('arrive');                                                         // (and the dancers begin their loop again: c_crowd.js dancersForm, which setFormation calls)
      if (R.p === 'baisri') { tonHome(); myBai.visible = false; baiHands(true, { p: 0, secs: 0.01 }); setPhase('baisri', { complete: false }); kidsFollow(true); return; }
      tonToPlace();
      if (R.p === 'tables') { myBai.visible = false; baiHands(true, { p: 0, secs: 0.01 }); zoneAt(PLACE); setPhase('tables', { complete: false }); return; }
      /* place */
      kneelPlace(true); setPhase('place', { complete: false });
      if (play.homage) { const run = play.run; play.busy = true; after(0.7, () => { if (live(run)) festivalBegin(); }); }
    }

    /* ================================================================ THE FILMS' PICTURES (M6: each film's shots are
       written here; the cues are below the build) */
    /* Every film is HIS EYES (the grown Master Zavier is never seen: CLAUDE.md, v24.56): the lens stands where he
       kneels or stands, narrows and pans, and never moves through the people (the plan's §7). Every picture is a pure
       function of the film's clock (v6.4): people are POSED at the moment the clock asks for (pose), a look is laid on
       at once (lookNow), a throw of petals is where its age puts it (burstAt), so a seek, a skip and a slow phone land
       on the same picture. Whatever a film changes in the world is put back by the play that follows it (lineBegin,
       dawnBegin, toldBegin stage everything again), so a film skipped leaves what a film played leaves (v24.12). */
    const FL = { key: '', api: null, once: new Set(), must: null, lit: '', bursts: {}, vf: null, throwAt: null, throwPho: null, throwHall: null, shot: '', sky: null, bai: false, wai: false, waiPos: null, waiQ: null, faces: {}, openK: 0, openOut: 0, litE: -1, litA: -1, goldMin: 0, tabled: false, rest0: null };
    const PLAY_FOV = camera.fov;                                              // the lens play is seen through (a film that ends in the clear ends on it)
    const _ffv = new THREE.Vector3();
    function fLook(name, secs = 0) { if (FL.lit !== name) { FL.lit = name; look(name, secs); } }
    function onceAt(id, t, at, fn, span = 1.5) { if (t >= at && t < at + span && !FL.once.has(id)) { FL.once.add(id); fn(); } }
    function fLens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    function camAt(p, q, roll = 0) {
      yaw.position.set(p[0], p[1], p[2]);
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
      camera.rotation.z = roll;
      stockLod();                                  // (v24.22) the stock's levels for THIS frame's lens, never the last one's (v25.0: one world)
    }
    /* where his FACE is, for a lens to frame: the head bone is the skull's base, 9 cm under the eyes, and a shot aimed
       at it put the eyes at the top of a phone's frame and cut them in the cab (CP9, by photograph) */
    function faceOf(P, fb) { const h = headOf(P, null); return h ? [h[0], h[1] + 0.08, h[2]] : fb; }
    /* where a person's head is (his look's target), or a fallback point */
    function headOf(P, fb) { if (P && P.ready && P.head && P.group.visible) { P.head.getWorldPosition(_ffv); return [_ffv.x, _ffv.y, _ffv.z]; } return fb; }
    function shot(eye, at, fPhone, fDesk, roll = 0) { fLens(isNarrow() ? fPhone : fDesk); camAt(eye, at, roll); }
    const FIT = { x: 0.84, y: 0.8, max: 74 };
    const _fitV = new THREE.Vector3();
    function fitProject(eye, psi, th, fov, P) {
      const cp = Math.cos(th), sp = Math.sin(th), cy = Math.cos(psi), sy = Math.sin(psi);
      _fitV.set(P[0] - eye[0], P[1] - eye[1], P[2] - eye[2]);
      const zc = -_fitV.x * cp * sy + _fitV.y * sp - _fitV.z * cp * cy;                  // along the look
      const xc = _fitV.x * cy - _fitV.z * sy;                                            // to the right
      const yc = _fitV.x * sp * sy + _fitV.y * cp + _fitV.z * sp * cy;                     // up
      const tv = Math.tan(fov * Math.PI / 360);
      return zc > 1e-3 ? [xc / (zc * tv * camera.aspect), yc / (zc * tv), xc, yc, zc] : [9, 9, xc, yc, zc];
    }
    function fit(eye, at, fl, must) {
      const dx = at[0] - eye[0], dy = at[1] - eye[1], dz = at[2] - eye[2];
      let psi = Math.atan2(-dx, -dz), th = Math.atan2(dy, Math.hypot(dx, dz)), fov = fl;
      const pts = (must || []).filter(Boolean);
      if (isNarrow() && pts.length) {
        const all = pts.concat([at]), psi0 = psi, th0 = th;
        /* (v25.5, Chad: "at the final last part when camera zooms into the call pong note, the camera bounces several
           times") THE LENS IS SOLVED, NOT STEPPED. v25.2 widened it two degrees at a time until the points fitted, one
           turn of the aim to each step: as a shot pushed in, the lens it was asked for narrowed smoothly and the lens it
           was given jumped back out by a step each time the points stopped fitting (measured on the note's push at a
           phone's size: twelve jumps of about 1.5 degrees in three seconds). Now, for one lens, the aim is turned until
           it settles (`aimFor`), and the lens is the narrowest that then holds every point, found by halving between
           the lens asked for and FIT.max: a smooth function of the eye, the aim and the lens asked for, so a push is
           one move. Where the asked lens already holds them, it is the asked lens exactly */
        const aimFor = (fv) => {
          let p = psi0, h = th0;
          const tv = Math.tan(fv * Math.PI / 360), AX = Math.atan(FIT.x * tv * camera.aspect), AY = Math.atan(FIT.y * tv);
          for (let it = 0; it < 40; it++) {
            /* each point's bearing and height from the look, in angles; the turn that centres their spread where it overflows */
            let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
            for (const P of all) { const q = fitProject(eye, p, h, fv, P), ax = Math.atan2(q[2], q[4]), ay = Math.atan2(q[3], Math.hypot(q[2], q[4]));
              a0 = Math.min(a0, ax); a1 = Math.max(a1, ax); b0 = Math.min(b0, ay); b1 = Math.max(b1, ay); }
            const sx = a1 - a0 <= 2 * AX ? Math.min(Math.max(0, a1 - AX), a0 + AX) : (a0 + a1) / 2;
            const sy = b1 - b0 <= 2 * AY ? Math.min(Math.max(0, b1 - AY), b0 + AY) : (b0 + b1) / 2;
            p -= sx; h += sy;
            if (Math.abs(sx) + Math.abs(sy) < 1e-6) break;
          }
          let over = 0;                                                  // how far the worst point stands outside the safe part
          for (const P of all) { const q = fitProject(eye, p, h, fv, P); over = Math.max(over, Math.abs(q[0]) - FIT.x, Math.abs(q[1]) - FIT.y); }
          return { p, h, out: over > 1e-3 };
        };
        let A = aimFor(fov);
        if (A.out && fov < FIT.max) {
          const top = aimFor(FIT.max);
          if (top.out) { A = top; fov = FIT.max; }
          else { let lo = fov, hi = FIT.max; A = top;
            for (let it = 0; it < 22; it++) { const mid = (lo + hi) / 2, M = aimFor(mid); if (M.out) lo = mid; else { hi = mid; A = M; } }
            fov = hi; }
        }
        psi = A.p; th = A.h;
      }
      FL.must = pts.map(P => { const q = fitProject(eye, psi, th, fov, P); return [+q[0].toFixed(3), +q[1].toFixed(3)]; });
      const cp = Math.cos(th);
      return { at: [eye[0] - Math.sin(psi) * cp * 10, eye[1] + Math.sin(th) * 10, eye[2] - Math.cos(psi) * cp * 10], fl: fov };
    }
    /* a shot that must hold `must` on every screen: fit, then the lens and the aim */
    function fitShot(eye, at, fPhone, fDesk, must, roll = 0) { const F = fit(eye, at, isNarrow() ? fPhone : fDesk, must); fLens(F.fl); camAt(eye, F.at, roll); }
    const E0 = [PLACE.x, KNEEL.y, PLACE.z];                                   // his eye, kneeling at his place
    /* (v26.16, the last round's sweep: as he turns to Ton his eye leans 18 cm to his right. From E0 itself the red banner
       beyond Ton stood straight up out of the top of his head, on a phone and a desktop alike: Ton 1.1 m off and the banner
       some fifteen, the lean moves one against the other by nine degrees) */
    const E0T = [PLACE.x, KNEEL.y, PLACE.z - 0.18];
    const E2 = [-5.0, EYE, -1.55];                                            // his eye, standing among the people before the west tent
    /* the festival's second half: those who go up (the woman before the hermit in brown, the man before the hermit in
       the yellow shawl), her bai sri raised and then set down at her left knee, and where he is to see each: at the
       north end of the masters' row, kneeling among those who wait, the two of them side on (PN: from standing height
       the lens looked down on the tops of two heads); beside the yellow hermit's sofa, standing, onto the man's face
       (PM) */
    /* (v26.8, Chad, 13 Nov 2026: "the arms of the female, and the arms of the brown lersi dont look very natural and abit
       awkward while holding the bai sri". Measured: the bowl's grip stood at 0.81 m, 0.5 m before her shoulders (0.76 m),
       so her arms went out dead straight; the hermit folded so far forward to reach it that his head (0.92 m) stood under
       his own hands. Photograph 5, the real one: the bowl raised above the kneeling man's bowed head, about 0.3 m before
       his face, his elbows bent near a right angle and his forearms rising steeply to it, his palms under it and his
       fingers spread up its sides; the seated master upright, his arms reaching forward to it at his chest. That kneeler
       kneels upright, his hips over his knees; she sits back on her heels, her head 0.25 m lower, and the master's chest
       is where it was: lifted to the top of her head (tried first), the bowl put the hermit's hands over his own
       shoulders and his face behind his arms (photographed). So it stands between the two, 0.31 m before her face with
       its foot at her chin: her elbows bend about 100 degrees, her forearms rising to it, and his hands meet it at his
       chin with a lean of about ten degrees) */
    const GO_A = [-9.16, -2.2], GO_B = [-9.15, 5.0], BAI_UP = [-9.53, 0.80, -2.2], BAI_DOWN = [-9.5, 0.012, -1.76];
    const PN = [-9.9, 1.08, -4.5], PM = [-10.4, EYE, 3.6];
    /* and where he stands for the man in white: 7.5 m before the bench, on the line that passes between Ton and those
       who wait their turn (measured in the bench's own frame against every seat of the `bless` formation) */
    const E3 = (() => { const [x, z] = benchAt(-0.22, 7.5); return [x, EYE, z]; })();
    const FILMS = {};

    /* ---------------------------------------------------------------- THE FESTIVAL (§4.1 P3; its clock: FEST)
       The dance, watched from where he kneels; a cut; those who go up at the west tent, watched from where he stands
       with Ton's group; the lens along the masters, and its stop on the man in white. */
    /* a film's own throw of petals: made once when the film's clock reaches it, run by that clock (so a seek lands on
       the same petals), and gone with the film */
    function filmBurst(id, t, t0, from, to, o) {
      if (t >= t0 && !FL.bursts[id] && from) { const Bu = petalBurst(from, to, t0, o); Bu.film = true; FL.bursts[id] = Bu; }
      if (FL.bursts[id]) burstAt(FL.bursts[id], t);
    }
    function filmBurstsEnd() { for (const id in FL.bursts) { const Bu = FL.bursts[id]; Bu.film = false; Bu.on = false; Bu.im.visible = false; } FL.bursts = {}; }
    FILMS.festival = {
      begin(api) {
        if (api.handsRoot) api.handsRoot.visible = false;
        FL.bursts = {}; FL.throwPho = null;
        fullOn(cast.goA); fullOn(cast.goB);                                     // (their full bodies, for this film's close shots only)
        /* those who go up: the woman before the hermit in brown, the man before the hermit in the yellow shawl */
        whenReady(cast.goA, (A) => put(A, GO_A[0], GO_A[1], -Math.PI / 2));
        whenReady(cast.goB, (Bm) => put(Bm, GO_B[0], GO_B[1], -Math.PI / 2));
        FL.throwAt = null;
        dancersDance();                                                          // (in play they stand at the masters' side: the dance is danced on its places)
      },
      frame(t, api) {
        const T = FEST, second = t >= T.cut + 0.62;                            // (the formation changes inside the cut's black)
        if ((formNow === 'bless') !== second) {
          setFormation(second ? 'bless' : 'arrive');
          if (second) { put(cast.ton, TON_LINE.x, TON_LINE.z, faceTo(TON_LINE.x, TON_LINE.z, PHO_AT[0], PHO_AT[1])); cast.ton.rest.take = 'Idle_3'; cast.ton.rest.win = null; rest(cast.ton, 0);
            put(cast.aunt, AUNT_LINE.x, AUNT_LINE.z, AUNT_LINE.ry); myBai.visible = false; }
          else { put(cast.ton, TON_PLACE.x, TON_PLACE.z, faceTo(TON_PLACE.x, TON_PLACE.z, 0, -11.2)); put(cast.aunt, cast.aunt.home.x, cast.aunt.home.z, cast.aunt.home.ry); }
          castSolid();
        }
        danceG.visible = !second;
        for (const P of [cast.goA, cast.goB]) if (P.ready) P.group.visible = second;
        if (!second && dancersDir.ph !== 'dance') dancersDance();              // (a seek back over the cut: the formation has stood them by)
        if (!second) {
          /* THE DANCE: the two drivers posed from the film's clock, their dance in place danced as a loop (v26.8: the
             second take, given them from 9 s, walked each dancer 1.2 m to one side and the mirrored ones the other, into
             their neighbours) */
          for (const D of [dancers.A, dancers.B]) pose(D, 'dance1', t, true);
          /* Ton, beside him, turns his head to say it */
          pose(cast.ton, 'seiza', 1.2 + 0.3 * Math.sin(t * 0.7), false);
          lookNow(cast.ton, 'lens', sgk(t, T.tn3d1 - 0.5, T.tn3d1 + 0.3) * (1 - sgk(t, T.q3m0 - 0.9, T.q3m0 - 0.2)), 1.2);
          const dc = [DANCE.c[0], 1.3, DANCE.c[1]], lead = [dancers.at[1][0], 1.36, dancers.at[1][1]];
          if (t < T.tn3d1 - 0.45) fitShot(E0, lp3([0.4, 1.3, -9.5], dc, smo(sgk(t, 0.1, 1.9))), 66, 56, dancers.at.map(p => [p[0], 1.65, p[1]]));
          else if (t < T.q3m0 - 0.75) shot(E0T, [TON_PLACE.x, 0.98, TON_PLACE.z], 52, 42);
          else { const k = smo(sgk(t, T.q3m0 - 0.75, T.cut)); shot(E0, lead, lp(34, 25, k), lp(27, 20, k)); }
          auraAt(0, t);
        } else {
          const A = cast.goA, Bm = cast.goB, H = cast.hermitA, R = cast.red, HB = cast.hermitB, Ph = cast.pho, tm = t - T.masters;
          /* (where a hand lets its petals go: the take's own hand at its throw, measured once before the body is
             posed, so a seek and a play throw from one place) */
          if (!FL.throwAt && H.ready) { const v = handsAt(H, 'petals', 2.3, new THREE.Vector3(), 'R'); if (v) { H.group.localToWorld(v); FL.throwAt = [v.x, v.y + 0.05, v.z]; } }
          if (!FL.throwPho && Ph.ready) { const v = handsAt(Ph, 'Sit_Cheer_with_Left_Hand', PETAL_OFF, new THREE.Vector3(), 'R'); if (v) { Ph.group.localToWorld(v); FL.throwPho = [v.x, v.y + 0.08, v.z]; } }
          /* HER BAI SRI IS THE TRUTH, and the four hands go to it (handsTo): raised before her bowed head, riding her
             breath; then set down at her left knee (behind the cut to the man) */
          const kd = smo(sgk(t, T.low, T.low + 1.25)), bc = lp3(BAI_UP, BAI_DOWN, kd);
          bc[1] = lp(BAI_UP[1], BAI_DOWN[1], kd * kd) + 0.006 * Math.sin(tm * 1.3) * (1 - kd);
          baiPut(ymBai, bc[0], bc[1], bc[2], 0.4);
          /* the hermit in brown: from his rest both hands come onto it and lie there (photograph 5: the empowerment);
             then a handful of petals (his take from a little way in: the hand is already lifting); at rest again */
          const hs = 1.6 + 0.4 * Math.sin(tm * 0.9), idle = 9.6 + 0.3 * Math.sin(t * 0.5), kOn = smo(sgk(t, T.masters + 0.35, T.masters + 1.5)), tp = 0.6 + Math.max(0, t - T.pet);
          /* (v26.8: he sits up to it as photograph 5's master does, 0.42 of his take's lean forward (its 25 degrees: about
             ten) where it was all of it, and looks at the bai sri, not into his own arm) */
          if (t < T.pet) pose(H, 'Chair_Sit_Idle_M', idle, false, 'handson', 0.42 * kOn, hs);
          /* (v26.8: into the petals from the very blend he sat in, by pose's third take: the whole of his laying-on take
             here, as it was, made his lean jump fifteen degrees at the petals' first frame) */
          else if (tp < 3.9) { const kp = smo(sgk(t, T.pet, T.pet + 0.5));
            pose(H, 'Chair_Sit_Idle_M', idle, false, 'handson', 0.42 * (1 - kp), hs, 'petals', kp, tp); }
          else pose(H, 'petals', 3.9, false, 'Chair_Sit_Idle_M', smo(sgk(tp, 3.9, 4.6)), idle);
          const kHon = kOn * (1 - smo(sgk(t, T.pet - 0.1, T.pet + 0.45)));
          handsTo(H, baiGrip(bc, BAI.s, [H.group.position.x, H.group.position.z], 'on'), kHon);
          lookNow(H, [bc[0], bc[1] + 0.3, bc[2]], kHon, 0.6, 0);
          /* the woman: on her heels, her head bowed, the bowl raised in both hands above it, her fingers open round it; it
             is set down; she goes quite still */
          pose(A, 'seiza', 1.4 + 0.3 * Math.sin(tm * 0.7), false, 'sway', smo(sgk(t, T.low + 1.5, T.low + 2.8)), 0.3 + Math.max(0, t - T.low - 1.5) * 0.9);
          const kAh = 1 - smo(sgk(t, T.low + 1.2, T.low + 1.8));
          handsTo(A, baiGrip(bc, BAI.s, [A.group.position.x, A.group.position.z], 'under'), kAh);
          fingersOpen(A, 'L', kAh); fingersOpen(A, 'R', kAh);
          lookNow(A, [bc[0] - 0.25, 0.2, bc[2]], 0.75, 0.6, 0);
          if (A.ready) filmBurst('hermit', t, T.throw, FL.throwAt, [A.group.position.x - 0.12, A.group.position.z], { r: 0.5, up: 1.25, seed: 4471, s: 0.03 });
          /* the master in red speaks with those who kneel to him */
          pose(R, 'Sitting_Answering_Questions', 0.8 + tm, true);
          /* the hermit in the yellow shawl: his hand held out over the man; the man, heaped with petals, whose arms
             rise wide and whose face lifts (photograph 12) */
          pose(HB, 'palmover', 1.7 + 0.8 * (0.5 - 0.5 * Math.cos(tm * 0.5)), false);
          pose(Bm, 'armsup', 1.3 + (5.4 - 1.3) * smo(sgk(t, T.man + 0.3, T.man + 5.2)) + (t > T.man + 5.2 ? 0.1 * Math.sin((t - T.man - 5.2) * 1.1) : 0), false);
          lookNow(Bm, [GO_B[0] - 1.4, 2.5, GO_B[1]], 0.6 * smo(sgk(t, T.man + 0.6, T.man + 4.8)), 0.42, 0);
          if (t < T.man) {
            /* HANDS ON THE BAI SRI: from the row's end, kneeling among those who wait, the two of them side on with
               the bowl between them; a slow push as the hands are laid and the petals come */
            const k = smo(sgk(t, T.masters, T.man));
            fitShot(PN, [BAI_UP[0] + 0.02, lp(0.95, 0.92, k), BAI_UP[2]], lp(45, 40, k), lp(31, 26, k), [[-10.12, 1.24, -2.2], [GO_A[0] - 0.08, 1.0, GO_A[1]], [BAI_UP[0], BAI_UP[1] + 0.45, BAI_UP[2]], [BAI_UP[0], BAI_UP[1] - 0.05, BAI_UP[2]]]);
            auraAt(0, t);
          } else if (t < T.sweep) {
            /* THE TRANCE: from beside the hermit's sofa, the man's face and his arms as they rise */
            const k = smo(sgk(t, T.man, T.sweep));
            fitShot(PM, [GO_B[0], lp(0.92, 1.0, k), GO_B[1]], lp(50, 44, k), lp(34, 29, k), [[GO_B[0], 1.7, GO_B[1] - 0.72], [GO_B[0], 1.7, GO_B[1] + 0.72], [GO_B[0], 0.3, GO_B[1]]]);
            auraAt(0, t);
          } else if (t < T.pho) {
            /* THE LENS ALONG THE MASTERS: from the west tent (she kneels there still, her bai sri beside her) round by
               the north (the tables, the hall) and the east (the monks) to the gold canopy across the turf, where it
               slows, stops and begins to narrow. One move, eased at both ends; its lens a smooth function of the clock */
            const y0 = yawTo(E2[0], E2[2], -9.9, -1.6), y1 = yawTo(E2[0], E2[2], PHO_AT[0], PHO_AT[1]), ks = smo(sgk(t, T.sweep, T.sweep + 5.6));
            const ya = y0 + (y1 - y0) * ks, dPho = Math.hypot(PHO_AT[0] - E2[0], PHO_AT[1] - E2[2]), kz = smo(sgk(t, T.sweep + 4.4, T.pho));
            const ay = lp(lp(0.15, 1.45, smo(sgk(ks, 0, 0.3))), EYE + (1.45 - EYE) * 10 / dPho, smo(sgk(ks, 0.62, 1)));
            shot(E2, [E2[0] - Math.sin(ya) * 10, ay, E2[2] - Math.cos(ya) * 10], lp(58, 31, kz), lp(46, 24, kz));
            auraAt(0, t);
          } else {
            /* THE MAN IN WHITE: nearer, down the lane the line comes up, nothing between; the lens narrows on him. He
               is at his work: a handful of petals over those who kneel to him (photograph 1), then quite still, his
               eyes on them and never on the lens (that look is kept for the play: §4.1 P4). The gold comes up on him */
            const kc = smo(sgk(t, T.cheer, T.cheer + 0.45)) * (1 - smo(sgk(t, T.cheer + 2.25, T.cheer + 2.95)));
            pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.8), false, 'Sit_Cheer_with_Left_Hand', kc, petalTake(t - T.cheer));
            { const [lx, lz] = benchAt(-1.2, 2.2); lookNow(Ph, [lx, 0.85, lz], 1, 0.45, 0.02); }
            { const [tx, tz] = benchAt(0.15, 1.7); filmBurst('pho', t, T.throw2, FL.throwPho, [tx, tz], { r: 0.95, up: 1.5, seed: 9127, s: 0.034 }); }
            const k = smo(sgk(t, T.pho, T.black)), [ax, az] = benchAt(0.52, 0.04);
            shot(E3, [ax, lp(1.0, 1.1, k), az], lp(27, 15, k), lp(19, 9.5, k));
            auraAt(0.4 * smo(sgk(t, T.q3w2 + 4.5, T.q3w3 + 3)), t);
          }
        }
      },
      /* (the dancers are the ground's again: where the formation has them, at rest; play's own frame shows them) */
      end() { danceG.visible = false; dancersForm(); for (const P of [cast.goA, cast.goB]) { P.group.visible = false; fullOff(P); } filmBurstsEnd(); auraAt(0, 0); }
    };

    /* ---------------------------------------------------------------- THE OPENING FILM (§4.0; its clock: OPENT)
       His counter at night: the forum's thread, and his answer typed; his notebook; what he takes; then the turf. */
    const OPEN_IN = [DATA.spawn.x, EYE, 12.98];                                  // where his eyes open: on the earth at the turf's edge, his sandals just off
    FILMS.open = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.shot = ''; },
      stage(n) {
        FL.shot = n;
        if (n === 'desk') { lit('COUNTER', ''); deskG.visible = true; desk.bag.visible = true; desk.shirt.visible = false; if (desk.book) desk.book.visible = true; }
        else if (n === 'pack1') { desk.shirt.visible = true; deskLap(0); }
        else if (n === 'pack2') { desk.shirt.visible = false; if (desk.book) desk.book.visible = false; }
        else if (n === 'turf') { deskG.visible = false; lit('DAY1', 'one'); mistK = 1; setFormation('arrive'); dayCast(true); tonHome(); castSolid(); }
      },
      frame(t, api) {
        const T = OPENT, X = DESK.x, Z = DESK.z, top = DESK.top;
        const n = t >= T.o4 - 0.5 ? 'turf' : t >= T.o3 + 2.4 ? 'pack2' : t >= T.o3 ? 'pack1' : 'desk';
        if (n !== FL.shot) { if (n !== 'desk' && !FL.shot) FILMS.open.stage('desk'); FILMS.open.stage(n); }
        /* where he sits to pack: before the shirt and the bag */
        const eyeP = [X + 0.74, 1.42, Z - 0.74], bx = X + DESK.bag[0], bz = Z + DESK.bag[1], sx = X + DESK.shirt[0], sz = Z + DESK.shirt[1];
        if (n === 'desk') {
          /* THE SCREEN: the thread; his answer typed a letter at a time as he says the first line; sent */
          const typ = String(W.forumReply || ''), t0 = T.q3o1 + 1.0, tSend = T.q3o1 + SECS['q3o1'] + 0.9;
          const nCh = Math.max(0, Math.min(typ.length, Math.floor((t - t0) / 0.13))), kOff = smo(sgk(t, T.o2 + 0.5, T.o2 + 1.3));
          deskLap(kOff < 0.999, nCh, Math.floor(t * 2.2) % 2 === 0, t >= tSend);
          if (kOff > 0 && kOff < 0.999) desk.lapM.color.setScalar(1 - kOff);                // (his laptop shut: the screen goes down to dark as his eyes leave it)
          /* THE PAGE: each question underlined as he asks it; the leaf turned on the last sentence */
          const u = (a, d) => sgk(t, a + 0.35, a + 0.35 + d), tTurn = T.q3o5 + SECS['q3o5'] - 1.9;
          deskLeaf(u(T.q3o2, 1.3), u(T.q3o3, 2.2), u(T.q3o4, 3.4), smo(sgk(t, tTurn, tTurn + 1.5)));
          /* HIS EYES. On the screen, square to it (a phone's frame holds the thread's column whole); a slow push onto
             the answers and the box he types in; then he LEANS to his notebook (the eye itself goes over it, so its page
             is read square and not from the side: photographed) and down the page with his questions */
          const Q = (L, f) => L.map(([a, b]) => f(a, b)), mid = (P4) => [(P4[0][0] + P4[2][0]) / 2, (P4[0][1] + P4[2][1]) / 2, (P4[0][2] + P4[2][2]) / 2];
          const col = Q([[FX0, 118], [FX1, 118], [FX1, 708], [FX0, 708]], deskScreen), low = Q([[FX0, 470], [FX1, 470], [FX1, 708], [FX0, 708]], deskScreen);
          const leaf = Q([[540, 60], [1000, 60], [1000, 470], [540, 470]], deskPage);
          if (!col[0] || !leaf[0]) { shot([X, 1.36, Z - 0.66], [X, top + 0.1, Z], 50, 40); return; }
          const kb = smo(sgk(t, T.o2, T.o2 + 1.8)), kp = smo(sgk(t, T.q3o1 + 0.3, tSend - 0.4)), kq = smo(sgk(t, T.q3o2, T.q3o5 + 6));
          const cS = mid(col), cL = mid(leaf), eye = lp3([cS[0], 1.36, Z - 0.68], [cL[0], 1.46, cL[2] - 0.4], kb), nar = isNarrow();
          /* (v26.16, the last round's sweep: DOWN THE PAGE, QUESTION BY QUESTION, AND BACK. The page was held whole, and the
             leaf's width binds a phone held upright, so the push asked for was never given: 25 s on his four lines and not
             a degree of movement, measured, against Chad's word of 13 Nov, "When grandmaster pho or the player talks for
             very long stretches, you should rotate between different camera panning, angles, etc". Now his eyes go down
             the page with his questions: the leaf held as before, the look TILTED from its first question to its last as
             he asks them (a share of the lens's half-height, so a phone and a desktop move alike and no line leaves the
             frame), never turned (looking down on a page, a turn reads as the page rolling: built so first, photographed
             and refused, as was a frame closed on each question, which cut the next one's lines at a phone's edge); then,
             through "I had met many practitioners... Nobody could really explain the truth of it to me", he sits back from
             it: the eye drawn slowly up and back along its own line, the desk round the book coming into the frame, and
             the leaf turns over blank in the wider look) */
          const k1 = smo(sgk(t, T.q3o2 - 0.6, T.q3o2 + 0.9)), k2 = smo(sgk(t, T.q3o3 - 0.4, T.q3o3 + 1.2)), k3 = smo(sgk(t, T.q3o4 - 0.4, T.q3o4 + 1.8)), k4 = smo(sgk(t, T.q3o5 + 0.6, tTurn - 0.4));
          const F1 = fit(eye, cS, nar ? 46 : 34, col), F2 = fit(eye, mid(low), nar ? 30 : 22, low), F3 = fit(eye, cL, nar ? lp(40, 36, kq) : lp(30, 27, kq), leaf);
          const bx = eye[0] - F3.at[0], by = eye[1] - F3.at[1], bz = eye[2] - F3.at[2], bl = Math.hypot(bx, by, bz) || 1;
          const eyeQ = [eye[0] + bx / bl * 0.24 * k4, eye[1] + by / bl * 0.24 * k4 + 0.05 * k4, eye[2] + bz / bl * 0.24 * k4];
          const tk = lp(lp(lp(lp(0, 0.12, k1), -0.04, k2), -0.2, k3), -0.03, k4), qx = F3.at[0] - eyeQ[0], qy = F3.at[1] - eyeQ[1], qz = F3.at[2] - eyeQ[2];
          const qpsi = Math.atan2(-qx, -qz), qth = Math.atan2(qy, Math.hypot(qx, qz)) + tk * F3.fl / 2 * Math.PI / 180;
          const qAt = [eyeQ[0] - Math.cos(qth) * Math.sin(qpsi), eyeQ[1] + Math.sin(qth), eyeQ[2] - Math.cos(qth) * Math.cos(qpsi)];
          fLens(lp(lp(F1.fl, F2.fl, kp), F3.fl, kb)); camAt(lp3(eye, eyeQ, kb), lp3(lp3(F1.at, F2.at, kp), qAt, kb));
        } else if (n === 'pack1') {
          /* WHAT HE TAKES: a folded white shirt, before his open bag */
          const k = smo(sgk(t, T.o3, T.o3 + 2.4));
          fitShot(eyeP, [lp(sx, bx, 0.5), top + lp(0.07, 0.09, k), lp(sz, bz, 0.45)], lp(52, 48, k), lp(38, 35, k), [[sx - 0.19, top, sz - 0.25], [sx + 0.19, top, sz - 0.25], [bx - 0.2, top + 0.3, bz + 0.14], [bx + 0.2, top + 0.3, bz + 0.14]]);     // (named a hand's width past the shirt's hem and the bag's top: the fit's own margin reaches under the film's bars)
        } else if (n === 'pack2') {
          /* PACKED: the bag alone on the glass */
          const k = smo(sgk(t, T.o3 + 2.4, T.o4 - 0.5));
          fitShot(eyeP, [bx, top + lp(0.12, 0.14, k), bz], lp(40, 36, k), lp(30, 27, k), [[bx - 0.2, top, bz - 0.14], [bx + 0.2, top, bz - 0.14], [bx - 0.2, top + 0.26, bz + 0.14], [bx + 0.2, top + 0.26, bz + 0.14]]);
        } else {
          /* THE TURF: his eyes open on the earth, his own sandals, the rows of others' and the grass with its petals; he
             steps out of his own and onto it; and up, to all of it. It ends on the very spot, heading and lens play
             begins in */
          const k = smo(sgk(t, T.o4 + 1.3, T.q3o6 + 3.4)), kUp = smo(sgk(t, T.o4 + 2.3, T.q3o6 + 4.6));
          const ez = lp(OPEN_IN[2], DATA.spawn.z, k), step = Math.sin(Math.PI * c01(k * 2.2)) * (k < 0.46 ? 1 : 0);
          const e2 = [DATA.spawn.x, EYE - 0.035 * step + 0.012 * Math.sin((OPEN_IN[2] - ez) * 2 * Math.PI / 0.7) * (1 - kUp), ez];
          eyes(e2, 0, lp(-1.02, 0, kUp), PLAY_FOV, PLAY_FOV);
        }
      },
      end() { if (FL.shot !== 'turf') FILMS.open.stage('turf'); deskG.visible = false; FL.shot = ''; }
    };

    /* ---------------------------------------------------------------- THE NIGHT BETWEEN (§4.2; its clock: BETW)
       Five pictures, each staged in the black before it. */
    /* a film's light: a look by name, and which day's dressing stands under it said apart (the afternoon of DAY ONE is
       a film's own: play's AFTERNOON is day two's). Called in the black (v16.1). */
    function lit(name, day) {
      if (kit) kit.daylight(PRESETS[name] || null, 0);
      lookName = name; FL.lit = name;
      /* (v26.18: a look inside the hall wears its hour's dressing outside, and sets the hall's glass and pictures to the hour) */
      const hh = HALL_HOUR[name], out = hh ? hh[0] : name;
      dayOne.visible = /one/.test(day); dayTwo.visible = /two/.test(day); nightG.visible = /night/.test(day); duskG.visible = out === 'DUSK';
      crowdSolid(dayOne.visible);
      paintShade(out);
      phoLook.level.value = PHO_LEVEL[name] != null ? PHO_LEVEL[name] : 1;
      hallGlass(hh ? hh[1] : out === 'DUSK' || out === 'NIGHT' ? 'DUSK' : out === 'AFTERNOON' ? 'NOON' : 'MORNING');
      mistK = 0;
    }
    /* HIS BAI SRI IN HIS HANDS, IN A FILM: exactly as play carries it (the hands' own pass, his hands under the frame's
       foot, play's own place for it: baiPlace), so it is the size on the screen it has been all day whatever the
       film's lens is. (Stood in the world before the lens instead, a narrow lens showed four incense sticks.) */
    function filmBai(on, p = 0) {
      const A = FL.api; if (!A || !A.armR) return;
      const rh = A.rightHand && A.rightHand();
      if (!on) { if (FL.bai) { FL.bai = false; handBaiHolder.add(handBai); if (rh) rh.visible = true; if (A.handsRoot) A.handsRoot.visible = false; } return; }
      if (!FL.bai) { FL.bai = true; A.armR.add(handBai); }
      if (A.handsRoot) A.handsRoot.visible = true;
      A.armR.visible = true; if (rh) rh.visible = false;
      const keep = play.baiP, pull = play.pull; play.baiP = p; play.pull = null; baiPlace(); play.baiP = keep; play.pull = pull;
    }
    /* where he is for each: at the side of the photograph; before the tables, looking up; before the tables at night,
       a little lower (he has sat down on the turf); in the room, a pace back from its window */
    const BW = { eye1: [-5.0, EYE, -1.7], eye2: [-2.4, EYE, -6.3], eye3: [0.95, 1.5, -7.6], eye4: [ROOM.x + 0.03, 1.2, ROOM.wall + 1.8] };
    /* (v26.8, Chad, 13 Nov 2026: "make the masters stand more straightly in a row, they currently dont look like they are
       in a proper row, and there is alot of uneven spacing between each master, make them stand closer to each other so
       it actually looks like real photo taking") THE ROW AS A GROUP PHOTOGRAPH STANDS IT (photograph 8: the masters
       shoulder to shoulder directly behind the kneelers, square to the row, everyone looking at the one who takes it):
       five marks 0.66 m apart on one line 0.92 m behind the kneelers, centred on them, each master STOOD ON HIS MARK BY
       HIS HIPS (a standing take holds a body off its own origin: Grandmaster Pho's stand ends 31 cm behind his; the old
       row put origins 1.25 m apart and fanned them), and still: each held at a moment of his own stand where his
       shoulders are level within half a centimetre and his head straight (dbgupright: the four in Idle_3 at 9.0, 9.0,
       4.0 and 7.0 s). The woman who counts it in stands where a photographer would, in front of the row's middle, out
       of his frame on both screens (she is heard, not seen) */
    const PHOTO_ROW = { x0: -1.32, dx: 0.66, z: PHOTO.z - 0.92, hold: [9.0, 9.0, null, 4.0, 7.0] }, PHOTO_CAM = { x: 0, z: PHOTO.z + 5.5 };
    function hipsTo(P, x, z) { if (!P || !P.ready || !P.hips) return; P.group.updateWorldMatrix(true, true); P.hips.getWorldPosition(_ffv); P.group.position.x += x - _ffv.x; P.group.position.z += z - _ffv.z; }
    /* (v26.12, Chad, 14 Nov 2026, asked whether a devotee standing 2.5 m behind the five, who on a desktop read as a sixth
       man in the row, should be moved: "Move him (Recommended)") WHOEVER WOULD STAND IN THE ROW STEPS ASIDE: anyone the
       afternoon's seats put behind the row and inside the five's span as the photograph's lens (BW.eye1) sees it, the
       span widened by a master's half-width each side, stands for this one shot behind the woman who takes it, out of the
       frame on both screens, turned to the row; any other shot puts him back exactly where his seat had him. (Measured on
       v26.11: one man, the standing e4devd 9.42 m from the lens, between the hermit in the yellow shawl and the red master) */
    const ASIDE = { dx: 1.0, dz: 1.2, gap: 0.7, edge: 0.04, behind: 0.3 }, asideOf = [];
    function stepAside(on) {
      while (asideOf.length) { const [g, x, z, ry] = asideOf.pop(); g.position.x = x; g.position.z = z; g.rotation.y = ry; }
      if (!on) return;
      const E = BW.eye1, ang = (x, z) => Math.atan2(z - E[2], x - E[0]);
      const a0 = ang(PHOTO_ROW.x0, PHOTO_ROW.z), a1 = ang(PHOTO_ROW.x0 + 4 * PHOTO_ROW.dx, PHOTO_ROW.z);
      const lo = Math.min(a0, a1) - ASIDE.edge, hi = Math.max(a0, a1) + ASIDE.edge;
      for (const st of crowdSeats) {
        const g = st.member && st.member.group; if (!g) continue;
        if (g.position.z > PHOTO_ROW.z - ASIDE.behind) continue;                 // (in front of the row: the kneelers)
        const a = ang(g.position.x, g.position.z); if (a < lo || a > hi) continue;
        const x = PHOTO_CAM.x + ASIDE.dx + asideOf.length * ASIDE.gap, z = PHOTO_CAM.z + ASIDE.dz;
        asideOf.push([g, g.position.x, g.position.z, g.rotation.y]);
        g.position.x = x; g.position.z = z; g.rotation.y = faceTo(x, z, 0, PHOTO_ROW.z);
      }
    }
    FILMS.between = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.shot = ''; FL.bai = false; },
      stage(n) {
        FL.shot = n; filmBai(n === 'n1');
        if (n !== 'n5') hallDay(false);                                          // (v26.18: the hall stands shut, and the bench's own man is on it, until first light)
        const row = [cast.hermitB, cast.red, cast.pho, cast.white, cast.hermitA];
        FL.sky = n === 'n4' ? { x: ROOM.x, z: ROOM.z } : null;
        if (n === 'n1') {
          /* THE PHOTOGRAPH (photograph 8), late in the afternoon of day one: twelve kneel in a row before the tables,
             hands joined, and the masters stand behind them, Grandmaster Pho in their middle */
          lit('AFTERNOON', 'one'); setFormation('photo'); dayCast(true);
          row.forEach((P, i) => put(P, PHOTO_ROW.x0 + i * PHOTO_ROW.dx, PHOTO_ROW.z, 0));
          put(cast.ton, PHOTO.x0 + 12 * PHOTO.dx + 0.06, PHOTO.z + 0.04, -0.1); put(cast.aunt, PHOTO_CAM.x, PHOTO_CAM.z, faceTo(PHOTO_CAM.x, PHOTO_CAM.z, 0, PHOTO.z));
          for (const P of [cast.ym, cast.goA, cast.goB]) if (P.ready) P.group.visible = false;
          ymBai.visible = false; myBai.visible = false; stepAside(true); castSolid();
          return;
        }
        /* (everyone the photograph stood up or moved is back where the days keep him, and at rest) */
        stepAside(false);
        for (const P of row) { if (P.home) put(P, P.home.x, P.home.z, P.home.ry); if (P.ready) rest(P, 0); }
        for (const P of [cast.ton, cast.aunt]) { put(P, P.home.x, P.home.z, P.home.ry); if (P.ready) rest(P, 0); }
        myBai.visible = false;
        if (n === 'n2') { lit('DUSK', 'two'); setFormation('bless'); dayCast(false); }
        else if (n === 'n3') { lit('NIGHT', 'two night'); dayCast(false); }
        else if (n === 'n4') { lit('ROOM0', ''); if (room.sync) room.sync(); }
        else if (n === 'n5') dawnStage();
        castSolid();
      },
      frame(t, api) {
        const T = BETW, n = t >= T.n5 ? 'n5' : t >= T.n4 ? 'n4' : t >= T.n3 ? 'n3' : t >= T.n2 ? 'n2' : t >= T.n1 ? 'n1' : '';
        if (!n) return;                                                         // (play's own picture, going to black)
        if (n !== FL.shot) FILMS.between.stage(n);
        if (n === 'n1') {
          const u = t - T.n1, k = smo(sgk(t, T.n1, T.n2));
          /* every kneeler's hands are joined; the five behind them stand for the photograph, still, on their marks, and
             look at the one who takes it */
          const row = [cast.hermitB, cast.red, cast.pho, cast.white, cast.hermitA];
          DEVOTEES.forEach((key, i) => { const D = crowdDrivers[key]; pose(D.A, 'prostrate', 0.5 + 0.12 * Math.sin(u * 0.7 + i), false); pose(D.B, 'prostrate', 0.45 + 0.12 * Math.sin(u * 0.6 + i * 1.7), false); });
          row.forEach((P, i) => {
            if (P === cast.pho) pose(P, 'Sit_to_Stand_Transition_M', 4.3 + 0.04 * Math.sin(u * 0.9), false);
            else pose(P, 'Idle_3', PHOTO_ROW.hold[i] + 0.06 * Math.sin(u * 1.1 + i), false);
            hipsTo(P, PHOTO_ROW.x0 + i * PHOTO_ROW.dx, PHOTO_ROW.z);
            lookNow(P, [PHOTO_CAM.x, 1.45, PHOTO_CAM.z], 1, 0.5); });
          pose(cast.ton, 'seiza', 1.3 + 0.3 * Math.sin(u * 0.7), false); pose(cast.aunt, 'Idle_3', 2 + u, true);
          fitShot(BW.eye1, [lp(-0.2, 0.1, k), 1.12, PHOTO.z - 0.5], lp(58, 54, k), lp(40, 37, k),
            [[PHOTO.x0 - 0.45, 1.0, PHOTO.z], [PHOTO.x0 - 0.45, 0.1, PHOTO.z], [PHOTO.x0 + 12 * PHOTO.dx + 0.4, 1.0, PHOTO.z],
             [PHOTO_ROW.x0 - 0.4, 1.9, PHOTO_ROW.z], [PHOTO_ROW.x0 + 4 * PHOTO_ROW.dx + 0.4, 1.9, PHOTO_ROW.z]]);
          /* his own bai sri, still in his hands */
          filmBai(true, 0);
        } else if (n === 'n2') {
          /* THE BANNERS AGAINST A RED EVENING: he looks up, past the long banners to the pole in its tiers of satin
             and its strings of flags (looking west instead, the sky was behind a tree: photographed) */
          const k = smo(sgk(t, T.n2, T.n3)); shot(BW.eye2, [lp(0.2, 0.5, k), lp(4.6, 5.9, k), -13.9], 62, 50);
        } else if (n === 'n3') {
          /* THE OFFERING TABLES BY THEIR OWN CANDLES */
          const k = smo(sgk(t, T.n3, T.n4)); shot(BW.eye3, [lp(0.15, 0, k), lp(1.22, 1.36, k), -11.5], lp(48, 42, k), lp(36, 31, k));
        } else if (n === 'n4') {
          /* HIS BAI SRI ON THE SILL, BESIDE HIS BAG: the window pales behind it */
          const k = smo(sgk(t, T.n4 + 0.4, T.n5 - 0.3)), d = dayBlend(ROOM0, ROOM1, k);
          d.stars = lp(ROOM0.stars, ROOM1.stars, k); if (kit) kit.daylight(d, 0);
          if (room.ringMat) room.ringMat.color.setRGB(lp(0.01, 0.06, k), lp(0.014, 0.075, k), lp(0.012, 0.065, k));
          if (room.ground) room.ground.color.setRGB(lp(0.004, 0.022, k), lp(0.006, 0.03, k), lp(0.005, 0.022, k));
          for (const m of room.tree) m.color.setScalar(lp(0.04, 0.3, k));
          { const X = ROOM.x, Zw = ROOM.wall, sl = ROOM.sill, hw = ROOM.w / 2 + 0.06;
            fitShot(BW.eye4, [X, sl + lp(0.5, 0.46, k), Zw], lp(60, 54, k), lp(46, 41, k), [[X - hw, sl - 0.1, Zw], [X + hw, sl - 0.1, Zw], [X - hw, sl + 1.1, Zw], [X + hw, sl + 1.1, Zw]]); }
        } else {
          /* FIRST LIGHT ON THE TURF: his eyes come up from yesterday's petals to the hall beyond the offering tables, its
             west door standing open (v26.18: his teacher sits inside it that morning; the bench is empty); and Ton,
             beside him. It ends on the very picture play begins the morning in */
          const k = smo(sgk(t, T.n5 + 0.3, T.tn3n1 + 0.2)), ya = doorYawFrom(DAWN_AT), pi = lp(-0.6, DAWN_PITCH, k), eye = [DAWN_AT.x, EYE, DAWN_AT.z];
          shot(eye, [eye[0] - Math.sin(ya) * Math.cos(pi) * 10, EYE + Math.sin(pi) * 10, eye[2] - Math.cos(ya) * Math.cos(pi) * 10], PLAY_FOV, PLAY_FOV);
          mistK = 1;
          /* Ton says it, and is at rest again before play has him */
          const tt = t - T.tn3n1, kt = smo(sgk(tt, -0.15, 0.25)) * (1 - smo(sgk(tt, SECS['tn3n1'] - 0.1, SECS['tn3n1'] + 0.55)));
          pose(cast.ton, 'Idle_3', 3 + (t - T.n5), true, 'Stand_and_Chat', kt, Math.max(0, tt));
          lookNow(cast.ton, 'lens', 1, 0.6);
        }
      },
      end() { if (FL.shot !== 'n5') FILMS.between.stage('n5'); filmBai(false); FL.shot = ''; FL.sky = null; myBai.visible = false; }
    };

    /* ---------------------------------------------------------------- THE TELLING AND THE ANSWERS (§4.3 P7, P8)
       He kneels before Grandmaster Pho and does not move: both films are ONE HELD LOOK from where he kneels, and every
       change in it is a move of his eyes (a push of the lens, a look away and back), never a cut on the man he is
       looking at (a lens that changes in one frame while the eye and its subject stay is a jolt: v25.5). The one place
       the lens changes unseen is behind his own eyelids, once, before the teaching. */
    /* (his eye, kneeling; and FOOT, the carpet at Grandmaster Pho's foot, deep in petals, where his eyes drop on "kumanthong".
       v26.8: a golden bowl of petals stood there and the drops looked into it; taken out at Chad's word, "Remove it") */
    /* (v26.18: inside the hall. His eye over its floor; FOOT, the white tile and the hem of the dais's skirt at his
       teacher's foot: the same drop of his eyes, onto the new ground) */
    const EK = [KNEEL2.x, KNEELH.y, KNEEL2.z], FOOT = seatAt(0.1, 0.72);
    /* (where his eyes DROP to, photographed: at the tile before the skirt through a phone's 56 degrees, two thirds of the
       picture was blank white tile. They drop to the front of his teacher's seat instead, the hem of the white cloth on
       the cushion: the old man's still hands over it, the cushion's edge, the skirt and a strip of the tile under it;
       narrower, so nothing of the face is in it) */
    const DROP = [HALLSEAT.x + 0.16, HF + HIN.dais.h + 0.07, HIN.zN + HIN.dais.v1 - 0.16];
    /* the woman who serves him, seated at his right hand: quite still */
    const auntRest = (t) => pose(cast.aunt, 'seiza', 1.5 + 0.3 * Math.sin(t * 0.5), false);
    /* his eyes from a place: a heading and a tilt (up is positive), at a lens */
    function eyes(eye, ya, pi, fPhone, fDesk, roll = 0) { const c = Math.cos(pi); shot(eye, [eye[0] - Math.sin(ya) * c * 10, eye[1] + Math.sin(pi) * 10, eye[2] - Math.cos(ya) * c * 10], fPhone, fDesk, roll); }
    const aimOf = (eye, p) => [yawTo(eye[0], eye[2], p[0], p[2]), Math.atan2(p[1] - eye[1], Math.hypot(p[0] - eye[0], p[2] - eye[2]))];
    /* THE TILT THAT HOLDS A FACE WELL at a lens: a face at the middle of the picture leaves its top half to whatever is
       over the man's head (the canopy's dark cloth: photographed, nearly half the frame). So the look rests below the
       face by a fifth of what the lens sees there (the film's band is 0.776 of the screen's height on a phone and a
       desktop alike), and never by so much that his crown leaves the picture. A smooth function of the lens */
    function faceTilt(eye, F, fPhone, fDesk) {
      const d = Math.hypot(F[0] - eye[0], F[2] - eye[2]), vis = 2 * d * Math.tan(THREE.MathUtils.degToRad(isNarrow() ? fPhone : fDesk) / 2) * 0.776;
      const off = Math.max(0, Math.min(0.2 * vis, 0.5 * vis - 0.2));
      return Math.atan2(F[1] - off - eye[1], d);
    }
    /* 0 before a; up to 1 over `up` seconds; held; down to 0 over the `down` seconds before b */
    const bump = (t, a, b, up = 0.8, down = up) => smo(sgk(t, a, a + up)) * (1 - smo(sgk(t, b - down, b)));
    /* (v35.0) HIS TEACHER'S HANDFUL OF PETALS, `u` seconds after he begins it: his hand comes up from before him over a second, is over them for a
       moment, and comes forward and down over the next; the petals leave it at 1.3 s, as it starts to come. (The end of the cheering take, there and
       back. Its beginning was used, a cheer: his hand flung up at six and a half metres a second, and shaken twice over his head) */
    const petalTake = (u) => (u < 1.15 ? lp(2.2, 1.43, smo(sgk(u, 0.05, 1.15))) : lp(1.43, 2.2, smo(sgk(u, 1.15, 2.2)))), PETAL_OFF = petalTake(1.3);
    /* WHERE A FACE IS, measured once on the body at its rest and then held: a film's look rests on that place and never
       rides the living head (v25.5: a look locked to a talking head sways the whole picture behind it) */
    function faceAt(id, P, restTake, restT) {
      if (!FL.faces[id] && P && P.ready) { pose(P, restTake, restT, false); const h = headOf(P, null); if (h) FL.faces[id] = [h[0], h[1] + 0.06, h[2]]; }
      return FL.faces[id] || [P.group.position.x, P === cast.phoH ? HALLSEAT.y + 0.72 : 1.3, P.group.position.z];
    }
    /* A SEATED MASTER SPEAKS, in a film: his talking take under each of his lines (eased in at the line's start and out
       at its end; each line begins the take somewhere else, so no two begin with one gesture), his rest between */
    function speaks(P, t, T, lines) {
      let k = 0, tt = 0;
      lines.forEach((ln, i) => { if (T[ln] == null) return; const a = T[ln], d = SECS[ln] || 2.5, kk = smo(sgk(t, a - 0.12, a + 0.4)) * (1 - smo(sgk(t, a + d - 0.3, a + d + 0.5)));
        if (kk > k) { k = kk; tt = i * 2.9 + (t - a); } });
      const A = P.ready && P.acts[P.talkTake], d = A ? A.getClip().duration : 1;
      pose(P, P.rest.take, 0.16 + 0.13 * Math.sin(t * 0.7), false, P.talkTake, k, ((tt % d) + d) % d);
      return k;
    }
    /* HIS HANDS IN A FILM: the clasp risen from under the frame to play's own height (kUp), and out of it into the slow
       gesture his hands make by themselves, by g (the engine's own: handsPose, the twenty-fourth seam). The arm's own
       pose is kept and given back when they go down (chapter 2's waiAt) */
    function handsFilm(kUp, g = 0, tFlow = 0) {
      const A = FL.api; if (!A || !A.handsPose || !A.armR) return;
      if (kUp <= 0.001) {
        if (FL.wai) { FL.wai = false; A.armR.position.copy(FL.waiPos); A.armR.quaternion.copy(FL.waiQ); const L = A.prayerArm && A.prayerArm(); if (L) L.visible = false; if (A.handsRoot) A.handsRoot.visible = false; }
        return;
      }
      if (!FL.wai) { FL.wai = true; FL.waiPos = A.armR.position.clone(); FL.waiQ = A.armR.quaternion.clone(); }
      if (A.handsRoot) A.handsRoot.visible = true;
      A.handsPose(c01(g), tFlow, { y: lp(-0.72, -0.3, smo(c01(kUp))) });
    }
    /* HIS HAND AT REST, LIFTED INTO HIS SIGHT by k: the walking hand exactly as play draws it (its own turn, its own
       fingers), raised by half the frame's half-height at its own depth, so it stands over the foot of the picture
       where a caption is. The arm's own place is kept and given back */
    function handStill(k) {
      const A = FL.api; if (!A || !A.armR || !A.vmCam) return;
      if (k <= 0.001) { if (FL.rest0) { A.armR.position.copy(FL.rest0); FL.rest0 = null; if (A.handsRoot) A.handsRoot.visible = false; } return; }
      if (!FL.rest0) FL.rest0 = A.armR.position.clone();
      const halfH = Math.tan(THREE.MathUtils.degToRad(A.vmCam.fov / 2)) * Math.abs(FL.rest0.z);
      if (A.handsRoot) A.handsRoot.visible = true; A.armR.visible = true;
      A.armR.position.set(FL.rest0.x, FL.rest0.y + halfH * 0.5 * smo(c01(k)), FL.rest0.z);
    }
    const filmChill = (k, tint) => { if (kit && kit.chill) kit.chill(k, { secs: 0, cine: k > 0, tint: tint || null }); };
    FILMS.tell = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; },
      frame(t, api) {
        const T = TELL, Ph = cast.phoH, F = phoFace(), [yF, pF] = aimOf(EK, F);
        /* he listens: quite still, his eyes on the one who speaks */
        pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false);
        lookNow(Ph, 'lens', 1, 0.5, 0);
        auntRest(t);
        /* A LOOK OF ITS OWN FOR EACH SENTENCE (v26.8, Chad: "When grandmaster pho or the player talks for very long
           stretches, you should rotate between different camera panning, angles, etc, to make it less static and boring,
           so there is sustained visual interest"). Every change is still a move of his eyes or his lens, never a cut on
           the man he looks at (v25.5): his sensitivity, a slow push on the old man's face; the chanting, down at his own
           hands as they begin to move by themselves, the picture swaying with them; the amulets, to the beads on his
           teacher's chest, the edge of his sight gone cold for "I can feel its energy"; the kumanthong, he cannot hold
           the old man's eyes, and his own drop to the petals on the carpet at his teacher's foot; "He listened.", the face
           again, nearer. (The plan had him look up at the cloth overhead: photographed twice, it is the dark underside
           of a roof and an eave seen from below) */
        const kH = bump(t, T.q3t2 + 0.4, T.q3t2 + SECS['q3t2'] + 0.4, 0.9, 1.0), kN = bump(t, T.q3t3 + 0.3, T.q3t3 + SECS['q3t3'] + 0.3, 1.0, 1.1);
        const kC = bump(t, T.q3t4 + 0.5, T.q3t4 + SECS['q3t4'] + 0.9, 1.1, 1.2);
        /* (v26.17, the last round's desktop pictures: the beads at 0.34 m under his face through a desktop's 24 degrees put
           the frame's top edge through his nose for the six seconds of the line. On a desktop the look goes to 0.40 m
           under it through 18 degrees: an insert of the beads and the pendant from his neck down. A phone's tall frame
           holds his face and the beads together, as before) */
        const [yC, pC] = aimOf(EK, DROP), [yN, pN] = aimOf(EK, [F[0], F[1] - (isNarrow() ? 0.34 : 0.40), F[2]]);
        /* and the slow push on the old man's face through the whole telling */
        const kp = smo(sgk(t, 0, T.q3t8)), fP = lp(46, 25, kp), fD = lp(34, 18.5, kp), pT = faceTilt(EK, F, fP, fD);
        /* "my body moves by itself": for that sentence his body remembers it, and the picture sways a little */
        const kS = bump(t, T.q3t2 + 1.0, T.q3t2 + SECS['q3t2'] + 0.2, 1.3, 1.4), sway = kS * 0.03 * Math.sin((t - T.q3t2) * 1.7);
        /* (v26.8: the drop WIDE, his eyes on the ground at his teacher's foot: at 38 degrees the bowl that stood there filled
           the frame and its heap read as dough; the bowl is gone now, at his word, and his eyes drop to the carpet's petals) */
        eyes(EK, yF + (yN - yF) * kN + (yC - yF) * kC + sway * 0.5, pT + (-0.6 - pT) * kH + (pN - pT) * kN + (pC - pT) * kC,
          lp(lp(lp(fP, 60, kH), 33, kN), 56, kC), lp(lp(lp(fD, 46, kH), 18, kN), 42, kC), sway);
        handsFilm(kH, 0.36 * bump(t, T.q3t2 + 1.1, T.q3t2 + SECS['q3t2'] - 0.2, 1.2, 1.2), t - T.q3t2);
        /* what the amulets' sentence remembers, laid over his sight for as long as it is said: the cold of a piece in
           the shop, its energy in his hand */
        filmChill(0.3 * bump(t, T.q3t3 + 1.7, T.q3t3 + SECS['q3t3'] + 0.5, 0.9, 1.1), null);
      },
      end() { handsFilm(0); filmChill(0); }
    };
    FILMS.answers = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; },
      frame(t, api) {
        const T = ANSW, Ph = cast.phoH, Au = cast.aunt, W8 = ANSW_WORDS;
        phoFace(); phoTalkFace();                                                // (both his places measured before he is posed)
        const kTalk = speaks(Ph, t, T, ['ph3n1', 'ph3n2', 'ph3n3', 'ph3n4']);
        const F = phoF(kTalk), [yF, pF] = aimOf(EK, F);
        lookNow(Ph, 'lens', 1, 0.5, 0);
        auntRest(t);
        /* A LOOK OF ITS OWN FOR EACH THING HE SAYS (v26.8, Chad: "When grandmaster pho or the player talks for very long
           stretches, you should rotate between different camera panning, angles, etc"), each on the word it is about,
           measured on the takes (ANSW_WORDS): "Different people bring different things", his eyes go down to what he
           brought, his bai sri on the carpet beside his knee, and come back up for "and different baramee"; "You were
           born with a gift", down to his own hands, risen into the picture, and up for "and with a mission"; "Without
           control, it will overwhelm you, and it will hurt you", a push on the old man's face and a greyness at the edge
           of his sight; "You opened your body to the kumanthong", he cannot hold the old man's eyes: down to the petals
           on the carpet at his teacher's foot; his eyes close a moment; "To open when you choose, and to close when you choose", he draws
           back and the gold rises on his teacher. Every change is a move of his eyes or his lens, never a cut (v25.5) */
        const kB = bump(t, T.ph3n1 + W8.n1diff - 0.15, T.ph3n1 + W8.n1and + 0.25, 0.9, 1.0), [yB, pB] = aimOf(EK, [BESIDE.x, HF + 0.27, BESIDE.z]);
        const kH = bump(t, T.ph3n2 + W8.n2born - 0.2, T.ph3n2 + W8.n2and + 0.3, 0.8, 0.8);
        const kC = bump(t, T.ph3n3 + W8.n3you - 0.15, T.ph3n3 + SECS['ph3n3'] + 0.3, 1.0, 1.1), [yC, pC] = aimOf(EK, DROP);
        /* THE LENS, one smooth line through the whole film (its knots: [second, phone, desktop]); a second line after
           his eyes have closed and opened */
        const first = t < T.blink + 0.33;
        const L = first ? [[0, 54, 40], [T.q3a1 + SECS['q3a1'], 41, 30], [T.ph3n1 + W8.n1diff - 0.2, 30, 22], [T.ph3n1 + SECS['ph3n1'] + 0.3, 27, 20],
                           [T.ph3n2 + W8.n2born - 0.3, 22, 16], [T.ph3n2 + SECS['ph3n2'] + 0.3, 31, 23], [T.ph3n3 + W8.n3wo, 30, 22],
                           [T.ph3n3 + W8.n3you - 0.2, 21, 15], [T.blink, 24, 17]]
                        : [[T.blink, 20, 14], [T.ph3n4 + W8.n4to, 26, 18.5], [T.ph3n4 + SECS['ph3n4'] + 0.2, 44, 33], [T.end - 0.4, PLAY_FOV, PLAY_FOV]];
        let fP = L[0][1], fD = L[0][2];
        for (let i = 0; i < L.length - 1; i++) if (t >= L[i][0]) { const k = smo(sgk(t, L[i][0], L[i + 1][0])); fP = lp(L[i][1], L[i + 1][1], k); fD = lp(L[i][2], L[i + 1][2], k); }
        /* it ends on play's own picture: play's heading, tilt and lens from where he kneels */
        const kEnd = smo(sgk(t, T.ph3n4 + SECS['ph3n4'] + 0.3, T.end - 0.4)), yaP = pho2YawFrom(KNEEL2), piP = 0.16;
        const pT = faceTilt(EK, F, fP, fD);
        /* (v26.8: the drop wide, to the carpet's petals, as in the telling) */
        eyes(EK, lp(yF + (yB - yF) * kB + (yC - yF) * kC, yaP, kEnd), lp(pT + (pB - pT) * kB + (-0.6 - pT) * kH + (pC - pT) * kC, piP, kEnd),
          lp(lp(lp(fP, 52, kB), 56, kH), 56, kC), lp(lp(lp(fD, 40, kB), 42, kH), 42, kC));
        /* "born with a gift": his own hands, risen into the picture, held still */
        handsFilm(kH, 0, 0);
        /* "it will overwhelm you, and it will hurt you": for those words, a greyness at the edge of his sight */
        filmChill(0.24 * bump(t, T.ph3n3 + W8.n3wo + 0.2, T.ph3n3 + W8.n3you + 0.1, 1.0, 1.0), 'grey');
        /* "to open when you choose, and to close when you choose": the gold rises on him, and settles */
        auraAt(0.36 * bump(t, T.ph3n4 + W8.n4to, T.ph3n4 + SECS['ph3n4'] + 1.2, 1.6, 2.0), t);
      },
      end() { filmChill(0); auraAt(0, 0); handsFilm(0); }
    };

    /* ---------------------------------------------------------------- THE FOUR ENDINGS, AND THE CLOSE (§4.5, §4.6)
       Each ending is his eyes from where he kneels before his teacher, with one stretch of its own somewhere else on
       the ground (the mats; the edge of the turf until dusk; the people who wait; the middle of an emptied ground), and
       each comes back to that carpet for the close all four share. Pictures only: the cues are below the build. */
    const lensAt = (t, L) => { let fP = L[0][1], fD = L[0][2]; for (let i = 0; i < L.length - 1; i++) if (t >= L[i][0]) { const k = smo(sgk(t, L[i][0], L[i + 1][0])); fP = lp(L[i][1], L[i + 1][1], k); fD = lp(L[i][2], L[i + 1][2], k); } return [fP, fD]; };
    const yawMix = (a, b, k) => a + angTo(a, b) * k;                          // from heading a to heading b the short way, by k (angTo: the signed short turn)
    const phoFace = () => faceAt('phoH', cast.phoH, 'Sit_to_Stand_Transition_M', 0.16);   // (v26.18: the morning's man, cross-legged on the hall's dais)
    /* WHERE HIS FACE IS WHILE HE TALKS: his talking take leans him forward and sets his head a hand lower than his rest
       does (from 1.3 m, in a narrow lens, his face fell out of the foot of the picture: photographed on "Tomorrow we
       begin."). A look still never rides a living head (v25.5), so the take's own MEAN place is measured once, and the
       look glides between the two places by how much he is talking (`speaks` answers it: a smooth function of the
       film's clock) */
    function phoTalkFace() {
      const P = cast.phoH;
      if (!FL.faces.phoHTalk && P.ready && P.acts[P.talkTake]) { const d = P.acts[P.talkTake].getClip().duration, s = [0, 0, 0]; let n = 0;
        for (let i = 0; i < 12; i++) { pose(P, P.talkTake, (i + 0.5) / 12 * d, false); const h = headOf(P, null); if (h) { s[0] += h[0]; s[1] += h[1] + 0.06; s[2] += h[2]; n++; } }
        if (n) FL.faces.phoHTalk = [s[0] / n, s[1] / n, s[2] / n]; }
      return FL.faces.phoHTalk || phoFace();
    }
    const phoF = (k = 0) => (k > 0.001 ? lp3(phoFace(), phoTalkFace(), c01(k)) : phoFace());
    /* his eyes on Grandmaster Pho from an eye: the heading, and the tilt that holds the face well at this lens (k: how
       much he is talking) */
    function toPho(eye, fP, fD, k = 0) { const F = phoF(k); return [aimOf(eye, F)[0], faceTilt(eye, F, fP, fD)]; }
    /* HE BOWS (his eyes): forward and down over his knees with his hands joined, and up again; u from 0 to 1 */
    function bowEyes(eye, ya, p0, u, fP, fD) {
      const k = Math.sin(Math.PI * smo(c01(u))), fx = -Math.sin(ya), fz = -Math.cos(ya);
      eyes([eye[0] + fx * 0.24 * k, eye[1] - 0.3 * k, eye[2] + fz * 0.24 * k], ya, lp(p0, -1.2, k), fP, fD);
      handsFilm(c01(Math.min(u / 0.14, (1 - u) / 0.16)), 0);
    }
    /* A THING CARRIED IN A FILM, in the hands' own pass, his hands under the frame's foot (filmBai's way, for anything):
       `at` is its place in that pass's frame, `rot` its turn there */
    const _fhq = new THREE.Quaternion(), _fhe = new THREE.Euler(), _fhv = new THREE.Vector3();
    function filmCarry(obj, holder, on, at, rot) {
      const A = FL.api; if (!A || !A.armR) return;
      const rh = A.rightHand && A.rightHand();
      if (!on) { if (obj.parent === A.armR) { holder.add(obj); if (rh) rh.visible = true; if (A.handsRoot) A.handsRoot.visible = false; } return; }
      if (obj.parent !== A.armR) A.armR.add(obj);
      if (A.handsRoot) A.handsRoot.visible = true;
      A.armR.visible = true; if (rh) rh.visible = false;
      _fhq.copy(A.armR.quaternion).invert();
      obj.position.copy(_fhv.set(at[0], at[1], at[2]).sub(A.armR.position).applyQuaternion(_fhq));
      obj.quaternion.copy(_fhq).multiply(_bqe.setFromEuler(_fhe.set(rot[0], rot[1], rot[2], 'YXZ')));
    }
    const _bqe = new THREE.Quaternion();
    /* where his hand lets a handful of petals go: his own take's hand at its throw, measured once each ending */
    /* (v26.18, Chad, 17 Nov 2026: "no matter which first option i choose, the petals dont appear on first try. They only
       appear if i refresh the browser again, continue game, and select other options". The point was kept in FL.throwPho,
       which the festival's film had already filled from Grandmaster Pho at his bench outside on day one, so in a play
       that had seen the festival the close threw its handful from the bench, 44 m from the hall (measured: from
       6.24, 1.73, 8.89 to his eye at 2.01, -34.79), and none came from his hand; after a reload and a Continue the
       festival had not been seen and the point was measured here. The hall's point is its own (FL.throwHall), measured
       from the old man on the dais, and forgotten at every ending's start) */
    function phoThrow() { const Ph = cast.phoH; if (!FL.throwHall && Ph.ready) { const v = handsAt(Ph, 'Sit_Cheer_with_Left_Hand', PETAL_OFF, new THREE.Vector3(), 'R'); if (v) { Ph.group.localToWorld(v); FL.throwHall = [v.x, v.y + 0.08, v.z]; } } return FL.throwHall; }

    const EKN = (() => { const [x, z] = seatAt(0.46, 1.3); return [x, KNEELH.y, z]; })();              // his eye, knelt nearer: where two pairs of hands meet on one bowl
    /* (v26.2 debug: the low table is smaller and a little to the right, clear of his foot, of the young man's knee and of
       the lime pole (b_world2.js TB); the bai sri is set on its front left, where nothing else stands, and the woman
       stands at its right) */
    /* (v26.18: inside the hall there is no low table at his hand, and the dais beside him is full (his photograph 3). His
       bai sri is set among the offerings on the altar at his right, at its front by its east end, by the woman who serves
       him: she rises from where she sits and stands before it, and is seen as her hands leave it, as she was at the
       bench) */
    const TABLE_BAI = hallAt(0.5, 2.1, 0.65 + 0.012);
    /* (v26.18, Chad, 17 Nov 2026: "At the ending cutscene when the old lady help to place the bai sri on the hall platform,
       her body clips into the platform". Measured through the close: her 'give' from 3.7 s carries her hips 0.72 m
       forward of where she stands (the take steps in to the table and back), and stood 0.4 m before the altar's front
       her legs went 0.49 m into it while her hands left the bai sri. She stands 0.55 m further back: her body then clears
       the altar's front by about 6 cm at that moment, her hands come to the bai sri's middle, and she steps back from it) */
    /* (v35.0: she STANDS at it. The giving take was used from where it steps back: on a phone, where she is half of the picture, she went out of it backwards with both knees bent and her hips behind her heels. Now she is on her feet before the altar in her own standing take, her two hands on the bowl where they have set it down
       (baiGrip, as every pair of hands in this film lies on it), and they leave it and come down beside her as his eyes go back to his teacher; nobody walks. Her skin clear of the platform: measured) */
    const AUNT_TABLE = (() => { const x = 0.46, z = HIN.zN + 2.2 + 0.24; return { x, z, ry: faceTo(x, z, TABLE_BAI[0], TABLE_BAI[2]) }; })();
    /* each ending's light at the close: the look it arrives in; what OPEN widens it to; the look it is left in */
    const END_LOOK = { A: ['HALLDAY', 'HALLOPEN', 'HALLDAY'], B: ['HALLDUSK', 'HALLDUSKOPEN', 'HALLDUSK'], C: ['HALLDAY', 'HALLOPEN', 'HALLDAY'], D: ['HALLSHUT', 'HALLOPEN', 'HALLDAY'] };   // (v26.18: the hall's own)
    const shadeOf = (name) => { const o = HALL_HOUR[name] ? HALL_HOUR[name][0] : name; return o === 'OPENED' || o === 'SHUT' ? 'DAWN' : o === 'DUSKOPEN' ? 'DUSK' : o; };
    /* THOSE WHO WAIT CARRY WHAT THEY BROUGHT: a small bai sri on its tray, in both hands at the waist (a hand's width
       under the elbow's height, measured from that body's own shoulder), the hands solved onto the tray's foot. Called
       after the body's take is posed, every frame it is seen */
    const _wc = new THREE.Vector3();
    function waitCarry(i) {
      const P = cast.wait[i], b = waitBai[i], A = P.ready && P.group.visible ? armsOf(P) : null;
      if (!A || !A.L || !A.R) { b.visible = false; return; }
      const g = P.group, ry = g.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry);
      g.updateWorldMatrix(true, true); A.L.up.getWorldPosition(_wc);
      const c = [g.position.x + fx * 0.29, _wc.y - 0.345, g.position.z + fz * 0.29];
      b.position.set(c[0], c[1], c[2]); b.rotation.y = ry + i * 1.3; b.visible = true;
      handsTo(P, trayGrip(c, WAIT_TRAY.r, [g.position.x, g.position.z]), 1);
    }
    /* (v26.18) INSIDE THE HALL THEY SIT: nobody stands over a master who sits on the floor (his photographs 5 and 10: every
       devotee in the hall is on the tile). Each waits on his heels, and what he brought stands on the tile before his
       knees, as offerings wait in a hall; his hands lie in his lap, the take's own. Called after the body is posed */
    function waitSet(i, t) {
      const P = cast.wait[i], b = waitBai[i]; if (!P.ready || !P.group.visible) { b.visible = false; return; }
      pose(P, 'seiza', 1.3 + 0.9 * i + 0.3 * Math.sin(t * (0.45 + 0.04 * i) + i * 1.7), false);
      const g = P.group, ry = g.rotation.y;
      b.position.set(g.position.x + Math.sin(ry) * 0.5, g.position.y + 0.004, g.position.z + Math.cos(ry) * 0.5); b.rotation.y = ry + i * 1.3; b.visible = true;
    }
    /* the world as play left it at the decision: the morning of day two, Grandmaster Pho on the hall's dais, the woman who
       serves him seated at his right hand, Ton on his mat at the back, his bai sri on the tile beside him; and everything
       an ending may stand, put away */
    function endStage() {
      lit('HALLDAY', 'two'); mistK = 0.6; dayCast(false); hallDay(true); hallMats(5); hallTablet(false);
      auntIn(); tonSit();
      for (const P of cast.wait) { if (P.ready) P.group.visible = false; put(P, P.home.x, P.home.z, P.home.ry); }
      for (const b of waitBai) b.visible = false;
      for (const P of [cast.ym, cast.goA, cast.goB]) if (P.ready) P.group.visible = false;
      matsG.visible = false; rolled.own.visible = false; ymBai.visible = false;
      for (const g of rolled.ton.concat(rolled.rolls, [rolled.carry])) g.visible = false;
      baiPut(myBai, BESIDE.x, BESIDE_Y, BESIDE.z, 0.6); myBai.visible = true;
      auraAt(0, 0); FL.litE = -1; FL.litA = -1; FL.goldMin = 0; FL.shot = ''; FL.throwHall = null;
      if (kit && kit.hush) kit.hush(0, { secs: 0 });
      castSolid();
    }
    function endTidy() {
      handsFilm(0); handStill(0); filmChill(0); filmBai(false); filmCarry(handMat, handMatHolder, false); youGlowAt(0, 0, null, null); shutVisionAt(-1);
      myArmsAt(null, null, 0, null, 0, 0, 0); myOpenHand(null, null, 0, 0);
      for (const P of cast.wait) if (P.ready) P.group.visible = false;
      for (const b of waitBai) b.visible = false;
      matsG.visible = false; hallMats(5); hallTablet(false); auraAt(0, 0); filmBurstsEnd();
      if (kit && kit.hush) kit.hush(0, { secs: 0 });
      if (kit && kit.captions) kit.captions(null);
    }

    /* THE CLOSE'S LIGHT: the ending's own look; widened by e (the breath's level while it is played, eased shut after);
       and for the one ending that arrives closed, let up into the morning afterwards (a) */
    function closeLight(k, e, a, t) {
      const [base, opn, aft] = END_LOOK[k];
      if (Math.abs(e - FL.litE) > 0.004 || Math.abs(a - FL.litA) > 0.004) { FL.litE = e; FL.litA = a;
        let d = e > 0.004 ? dayBlend(PRESETS[base], PRESETS[opn], e) : PRESETS[base];
        if (a > 0.004) d = dayBlend(d, PRESETS[aft], a);
        if (kit) kit.daylight(d, 0);
        { const g0 = HALL_HOUR[base][1]; if (a > 0.004) hallGlassMix(g0, HALL_HOUR[aft][1], a); else hallGlassMix(g0, g0 === 'DUSK' ? 'DUSK' : 'OPEN', e); }
        phoLook.level.value = lp(lp(PHO_LEVEL[base], PHO_LEVEL.HALLOPEN, e), PHO_LEVEL[aft], a); mistK = 0; }
      auraAt(Math.max(e * 0.95, FL.goldMin || 0), t);
    }
    function closeStage(k) {
      const [base] = END_LOOK[k];
      endTidy();
      lit(base, 'two'); mistK = 0; dayCast(false); hallDay(true); hallMats(5);
      auntIn();
      { const T0 = cast.ton, was = T0.ready ? T0.group.visible : true; tonSit(); if (T0.ready) T0.group.visible = was; }     // (an ending that put him away keeps him away)
      baiPut(myBai, BESIDE.x, BESIDE_Y, BESIDE.z, 0.6); myBai.visible = true;
      FL.litE = -1; FL.litA = -1; FL.goldMin = 0; FL.tabled = false;
      castSolid();
    }
    /* (the bai sri raised before his eyes: how far before his eye, its foot how far below it, and where the look rests on
       it, over its foot. Raised as his photograph 7 holds one: the bowl at his eyes' height, seen from a little below, so
       his hands are seen on its sides under the ring of marigolds; held at his chest, looked down on, the marigolds hid
       both hands: photographed, v26.10's third build) */
    const HOLD = { d: 0.48, y: 0.12, mid: 0.24 };
    const LEANC = { by: 0.17, off: 0.08 };      // (how far he leans to see past the flowers, metres; how far his teacher's face then stands to the other side, radians)
    function closeFrame(tc, k, api) {
      const T = CLOSE, Ph = cast.phoH, Au = cast.aunt;
      if (FL.shot !== 'close') { FL.shot = 'close'; closeStage(k); }
      /* THE EYE: from where he knelt, forward on his knees to where four hands can meet on one bowl */
      const kf = smo(sgk(tc, T.take + 1.3, T.take + 3.3)), eye = lp3(EK, EKN, kf);
      eye[1] += 0.016 * Math.abs(Math.sin(kf * Math.PI * 3));
      const F = phoFace(), yF = aimOf(eye, F)[0], fx = -Math.sin(yF), fz = -Math.cos(yF);
      /* HIS TEACHER'S FACE BESIDE THE FLOWERS, NEVER BEHIND THEM (v35.0, R240). From the moment he holds the bai sri out until he draws it in again, twenty seconds in every ending, its joss sticks and its candle stood across the old man's chin and mouth while he said "It is not the flowers you give a
         teacher. It is your trust." He leans a hand's breadth to one side to see him, as anybody would: the lens alone (his arms, the bowl and his teacher's hands on it are where they were), eased over a second and a half and back, and the face a little to the side the flowers are not on */
      const kL = bump(tc, T.take + 2.0, T.glow - 0.2, 1.6, 1.5), eL = [eye[0] - fz * LEANC.by * kL, eye[1], eye[2] + fx * LEANC.by * kL];
      /* THE LENS */
      /* (what this stretch must hold is TALL, not wide: his face over his two hands on the bowl, from 1.3 m. So a desktop is
         given nearly a phone's lens: at 50 it cut his brow at the top and his hands at the foot: photographed. And at 33
         and 30 his face from 1.3 m was brow to lip) */
      const [fP, fD] = lensAt(tc, [[0, 58, 46], [T.take + 3.3, 66, 64], [T.glow, 66, 64], [T.q3z1 + SECS['q3z1'], 60, 58], [T.give + 3.2, 60, 58], [T.ph3z2, 44, 40],
                                   [T.ph3z2 + SECS['ph3z2'] + 0.9, 40, 36], [T.q3K1 + 3.5, 48, 44], [T.palm + 0.999, 48, 44], [T.palm + 1.0, 60, 50], [T.black + 1.8, 54, 45]]);
      /* (v26.12: no longer widened to the whole of it at the last: held on his open hand, and drawn in on it a little as the
         line ends and the black comes. Wide enough that a phone holds the whole hand: at 46 its fingers ran out of the
         frame's side, photographed. Its lens is the new shot's, from the cut: T.palm + 1.0) */
      /* THE LIGHT */
      /* (v26.8: the close's breath is no longer played, but shown (docs/V26.8-E4C3-NOTES.md M): his own light comes up on
         him and his bai sri while his hands shake, the world opening a little round him, and lets go as he says he shut
         the door himself; the after-light comes as it goes) */
      const kG = bump(tc, T.glow + 0.2, T.q3z1 + 2.0, 1.4, 1.6), e = 0.3 * kG;
      FL.goldMin = 0.24 * smo(sgk(tc, T.ph3z2, T.q3K1 + 2.5));
      closeLight(k, smo(c01(e / 0.9)), END_LOOK[k][0] !== END_LOOK[k][2] ? smo(sgk(tc, T.q3z1 + 0.3, T.q3z1 + 2.6)) : 0, tc);
      /* HIS BAI SRI: on the carpet beside him; taken up and raised before him in both hands; shaking as it rises in
         him; given into his teacher's hands; and, behind a bow of his head, on the table */
      /* (v26.8 row M: raised before his teacher at arm's length for the old man's hands to meet it (0.6 m out); drawn in
         and raised before his eyes, while his light rises and his hands hold it shaking (HOLD: where his arms hold a thing with their
         elbows bent, his arms being the engine's, 0.27 m to the elbow and 0.25 on to the wrist: at 0.6 they stood straight
         and short of it, measured), and held out again to be taken. Taken up from the carpet after his eyes have left it
         for his teacher's face, so the lift is never seen without the hands that make it) */
      /* (drawn in at his chest's height first, below the frame, then raised; lowered straight down before him again, his
         hands on it all the way (at no point out of his arms' reach: the joint scan read the wrists 57 degrees over as one
         move carried it out and down at once), let go below the frame, and only then held out for his teacher) */
      const kNear = bump(tc, T.glow - 1.6, T.give + 0.6, 1.0, 0.7), kUp = bump(tc, T.glow - 0.5, T.give - 0.2, 1.5, 0.9);
      const hd = lp(0.6, HOLD.d, kNear), hy = lp(0.42, HOLD.y, kUp);
      const H = [eye[0] + fx * hd, eye[1] - hy + 0.004 * Math.sin(tc * 1.3), eye[2] + fz * hd];
      const kl = smo(sgk(tc, T.take + 0.9, T.take + 2.7)), kg = smo(sgk(tc, T.give + 0.9, T.give + 2.0));
      const G1 = [PHO2_AT[0] + Math.sin(HALLSEAT.ry) * 0.5, HALLSEAT.y + 0.28, PHO2_AT[1] + Math.cos(HALLSEAT.ry) * 0.5];   // (v26.18: half a metre before him, as far over his seat as it was over the bench's)
      const tabled = tc >= T.give + 2.3;
      let bc = tabled ? TABLE_BAI.slice() : lp3(lp3([BESIDE.x, BESIDE_Y, BESIDE.z], H, kl), G1, kg);
      if (!tabled) { bc[1] += 0.1 * Math.sin(Math.PI * kl) * (1 - kl);                                 // (lifted in an arc, not dragged)
        const ks = smo(sgk(tc, T.petals + 2.2, T.glow + 0.4)) * (1 - smo(sgk(tc, T.q3z1, T.q3z1 + 1.6)));
        bc[0] += ks * 0.0045 * Math.sin(tc * 61); bc[1] += ks * 0.004 * Math.sin(tc * 53 + 1); bc[2] += ks * 0.0045 * Math.sin(tc * 47 + 2); }
      baiPut(myBai, bc[0], bc[1], bc[2], 0.6);
      youGlowAt(kG, tc, tabled ? null : bc, FL.api);
      /* HIS OWN HANDS ON IT (v26.8 row M: c_zfx.js myArmsAt): on it below the frame's foot before he draws it in, held
         while it shakes in his own light, and let go below the frame once it is held out to his teacher. Under the
         close's first black they are drawn once behind his eyes (`held`), so their shading is built where nothing is seen */
      const kMy = bump(tc, T.glow - 0.9, T.give + 0.1, 0.5, 0.5);
      myArmsAt(api || FL.api, eye, yF, tabled ? null : bc, kMy, kG, tc, tc < 0.8, kUp);
      /* ONE PETAL LEFT ON HIS OPEN HAND (v26.12, his answer of 14 Nov, "Petal on his hand": c_zfx.js myOpenHand): his right
         hand comes up open before him with one of his teacher's petals on it as he says the teacher could guide him; the
         black comes down on it */
      const kOpen = smo(sgk(tc, T.palm - 0.6, T.palm + 0.8));
      myOpenHand(api || FL.api, eye, yF, kOpen);
      /* GRANDMASTER PHO: he speaks; both his hands on the bowl; a handful of petals; his hands on it again to take it */
      phoFace(); phoTalkFace();
      let kTalk = 0;
      /* (v35.0: his hands go from the bowl straight to the handful: the one ended before the other had begun, and his right hand went from his lap to
         over his head in three pictures. And once the bowl is taken from them they come down slowly, behind his look at the altar) */
      const kOn = bump(tc, T.hands, T.petals + 0.55, 1.3, 0.6), kTake = bump(tc, T.give + 0.2, T.give + 3.3, 0.9, 0.95);
      const kc = bump(tc, T.petals - 0.05, T.petals + 3.2, 0.6, 0.7), kh = Math.max(kOn, kTake);
      if (kh > 0.001 || kc > 0.001) pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(tc * 0.7), false, PHO_ON.take, kh, PHO_ON.from + 0.6 + 0.2 * Math.sin(tc * 0.8), 'Sit_Cheer_with_Left_Hand', kc, petalTake(tc - T.petals - 0.3));
      else kTalk = speaks(Ph, tc, T, ['ph3z0', 'ph3z1']);                       // ("Tomorrow we begin." is said quite still: his rest, and his eyes)
      if (kh > 0.001 && !tabled) handsTo(Ph, baiGrip(bc, BAI.s, [Ph.group.position.x, Ph.group.position.z], 'on'), kh);
      /* (his eyes: on the one who kneels; on the bowl while his hands are on it) */
      const kpb = bump(tc, T.hands + 0.2, T.hands + 2.4, 0.7, 0.8);
      lookNow(Ph, 'lens', 1 - kpb, 0.5, 0); if (kpb > 0) lookNow(Ph, [bc[0], bc[1] + 0.3, bc[2]], kpb, 0.5, 0);
      const pt = phoThrow();
      filmBurst('close', tc, T.petals + 1.6, pt, [eye[0] + fx * 0.42, eye[2] + fz * 0.42], { r: 0.42, up: 1.15, seed: 5521, s: 0.03, ground: HF + 0.014 });   // (they land on the hall's tile)
      /* the woman who serves him: she takes it from him and sets it on the altar (seen as her hands leave it) */
      if (tabled && !FL.tabled) { FL.tabled = true; put(Au, AUNT_TABLE.x, AUNT_TABLE.z, AUNT_TABLE.ry); castSolid(); }
      if (tabled) { pose(Au, 'Idle_3', 4.8 + (tc - T.give - 2.3) * 0.3, true); lookNow(Au, [TABLE_BAI[0], TABLE_BAI[1] + 0.16, TABLE_BAI[2]], 1, 0.42, 0);
        handsTo(Au, baiGrip(TABLE_BAI, BAI.s, [AUNT_TABLE.x, AUNT_TABLE.z], 'on'), 1 - smo(sgk(tc, T.give + 2.75, T.give + 3.95))); }
      else auntRest(tc);
      hallTablet(tabled);
      /* HIS EYES: on his bai sri beside him; up to his teacher as he raises it; bowed a little while the old man's
         hands lie on it; to the table when it is set there; on the old man's face for "Tomorrow we begin."; and the
         whole of it at the last */
      const [yB, pB] = aimOf(eye, [BESIDE.x, HF + 0.3, BESIDE.z]), kB = 1 - smo(sgk(tc, T.take + 0.4, T.take + 2.0));
      const pWide = Math.atan2(0.05, 1.2), pFace = faceTilt(eye, phoF(kTalk), fP, fD), kFace = smo(sgk(tc, T.give + 3.4, T.ph3z2)) * (1 - smo(sgk(tc, T.q3K1 + 3.5, T.black - 1)));
      const kBow = bump(tc, T.hands + 0.9, T.hands + 2.8, 0.8, 0.9) * 0.05, [yTb, pTb] = aimOf(eye, [TABLE_BAI[0], TABLE_BAI[1] + 0.34, TABLE_BAI[2]]);
      const kTb = tc >= T.give + 2.3 ? 1 - smo(sgk(tc, T.give + 3.5, T.ph3z2 - 0.1)) : 0;
      /* (v26.8 row M: while his own light rises in him and his hands shake, his eyes go with the bai sri he raises before
         them, his two hands on its bowl; and back to his teacher as he lowers it and the old man reaches to take it. The
         look rests on the bai sri where it is held (HOLD), never on the bowl as it shakes) */
      const kHold = bump(tc, T.glow - 0.4, T.give + 0.9, 1.6, 1.2);
      const pHold = aimOf(eye, [eye[0] + fx * HOLD.d, eye[1] - HOLD.y + HOLD.mid, eye[2] + fz * HOLD.d])[1];
      const ya = yawMix(yawMix(yF, yB, kB), yTb, kTb), pi = lp(lp(lp(lp(pWide, pFace, kFace) - kBow, pHold, kHold), pB, kB), pTb, kTb);
      /* (v26.12: and his open hand, where it is held, for the line's last words and the black: A CUT, on the line's comma,
         from his teacher's face ("...the teacher who could guide me to the real answers,") to his hand ("and I will always
         be grateful for it."). A look carried down from the face passed over the old man's lap and his left wrist close
         and large, his model's ragged robe at the waist and the band round his wrist (photographed on a phone and a
         desktop, at 1.8 s and at 1.3 s): the cut shows neither. The hand has come up below the frame before it) */
      const kPalm = tc >= T.palm + 1.0 ? 1 : 0, [yPm, pPm] = aimOf(eye, openHandAt(eye, yF));
      eyes(eL, yawMix(ya, yPm, kPalm) + (kL > 0 ? kL * (angTo(yF, aimOf(eL, F)[0]) + LEANC.off) : 0), lp(pi, pPm, kPalm), fP, fD);
    }

    FILMS.A = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.A, Ph = cast.phoH, Tn = cast.ton;
        if (t >= T.close) { closeFrame(t - T.close, 'A', api); return; }
        const [o60, w60, w40, yng] = cast.wait;
        if (t < T.mats) {
          if (FL.shot !== 'a1') { FL.shot = 'a1';
            /* Ton, behind him, with a rolled mat on his arms, by the mats stacked at the hall's east wall; at the back of
               the hall the floor is being cleared (v26.18: inside the hall) */
            put(Tn, TON_A1.x, TON_A1.z, faceTo(TON_A1.x, TON_A1.z, KNEEL2.x, KNEEL2.z)); if (Tn.ready) Tn.group.visible = true; matsG.visible = true; castSolid(); }      // (3.5 m off: at 1.9 m a kneeling eye saw two mats and no face)
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3A1', 'ph3A2']); lookNow(Ph, 'lens', 1, 0.5, 0);
          auntRest(t);
          pose(Tn, 'give', 2.6 + 0.12 * Math.sin(t * 0.8), false); lookNow(Tn, 'lens', 1, 0.7);
          /* (v26.2 debug: ONE mat on his arms. Two, lying on his forearms as they now do and not through them, stood 0.44 m
             tall at his chest and hid his face from the kneeling eye: photographed. The second is not drawn) */
          matOnArms(rolled.ton[0], Tn, 0); rolled.ton[1].visible = false;
          /* the yes; the long moment he is looked at; what he says yes to; the bow; and the turn to Ton behind him */
          const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3A0 + SECS['q3A0'], 40, 30], [T.ph3A1, 24, 17.5], [T.q3A1, 27, 20], [T.q3A1 + SECS['q3A1'], 23, 17], [T.ph3A2 + SECS['ph3A2'], 34, 25], [T.bow, 46, 34]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk);
          if (t < T.bow) eyes(EK, yF, pT, fP, fD);
          else if (t < T.ton) bowEyes(EK, yF, pT, (t - T.bow) / (T.ton - T.bow), 46, 34);
          else { handsFilm(0); const kT = smo(sgk(t, T.ton, T.ton + 1.5)), [yN, pN] = aimOf(EK, [Tn.group.position.x, Tn.group.position.y + 1.02, Tn.group.position.z]);
            eyes(EK, yawMix(yF, yN, kT), lp(pT, pN, kT), lp(46, 50, kT), lp(34, 36, kT)); }
        } else {
          if (FL.shot !== 'a2') { FL.shot = 'a2'; handsFilm(0);
            /* THE MATS: Ton has set his down and stands by the stack; two kneel and roll, one carries; he walks up with
               one in his arms */
            /* (v26.18: the same picture, carried whole to the back of the hall: MATD, c_zfx.js. The hall's own white mats
               of its two back rows are already taken up) */
            { const sx = MATS_AT.x + MATD.x, sz = MATS_AT.z + MATD.z, dx = MATD.x, dz = MATD.z;
              put(Tn, sx - 1.35, sz + 0.55, faceTo(sx - 1.35, sz + 0.55, A_W1[0], A_W1[1]));
              for (const g of rolled.ton) g.visible = false;
              put(w60, -7.55 + dx, -0.35 + dz, -1.9); put(w40, -8.15 + dx, 1.25 + dz, -1.35); put(yng, -5.5 + dx, 0.15 + dz, faceTo(-5.5 + dx, 0.15 + dz, sx, sz)); put(o60, -8.9 + dx, 3.3 + dz, 1.2); }
            hallMats(3);
            for (const P of cast.wait) if (P.ready) P.group.visible = true;
            castSolid(); }
          /* those who work: two on their knees with their hands on a mat, rolling it; one walking it to the stack; the
             old man watching, his hands behind him */
          [w60, w40].forEach((P, i) => { pose(P, 'prostrate', 2.35 + 0.22 * Math.sin(t * 1.5 + i * 2), false);
            const ry = P.group.rotation.y, g = rolled.rolls[i]; g.position.set(P.group.position.x + Math.sin(ry) * 0.62 - MATD.x, 0, P.group.position.z + Math.cos(ry) * 0.62 - MATD.z); g.rotation.set(0, ry, 0); g.visible = true; });
          /* (the young man carries one before him in both hands: his body has no take that holds a thing out, so the
             mat is the truth and his hands are solved under its two ends. Posed by a take he does not have, he stood with
             his arms down and the mat hung in the air beside him: photographed on a desktop) */
          pose(yng, 'Idle_3', 1 + t, true);
          { const g = yng.group, ry = g.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), c = [g.position.x + fx * 0.3, g.position.y + 1.0, g.position.z + fz * 0.3], m = rolled.carry;
            /* (v26.2 debug: the mat's foot at his hands' bones had his palms and fingers inside its lower half, measured in the
               film by tools/probes/clipscan.mjs: it rests ON his palms now, a palm's thickness above his wrists' bones) */
            m.position.set(c[0] - MATD.x, c[1] - 0.064 + 0.045 - MATD.y, c[2] - MATD.z); m.rotation.set(0, ry, 0); m.visible = true;
            for (const [sd, sg] of [['L', 1], ['R', -1]]) handTo(yng, sd, [c[0] + fz * sg * 0.3, c[1] - 0.064, c[2] - fx * sg * 0.3], [fx, 0.1, fz], [0, 1, 0], 1, { out: 0.2, down: 0.4 }); }
          pose(o60, 'Idle_3', 1 + t, true);
          pose(Tn, 'Idle_3', 3 + t, true); lookNow(Tn, 'lens', 1, 0.7);
          pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false); auntRest(t);
          /* HE WALKS, a mat in his arms: across the back of the hall to the stack, his eyes on those who roll and then on
             the stack */
          const kw = smo(sgk(t, T.mats + 0.5, T.q3A3 + 0.5)), ex = lp(A_W0[0], A_W1[0], kw), ez = lp(A_W0[1], A_W1[1], kw), dist = 3.62 * kw;
          const eye = [ex, HF + EYE + 0.02 * Math.sin(dist * 2 * Math.PI / 0.72) * Math.min(1, 6 * kw * (1 - kw)), ez], ts = t - T.q3A3;
          const [yR, pR] = aimOf(eye, [-7.7 + MATD.x, HF + 0.5, 0.3 + MATD.z]), [yS, pS] = aimOf(eye, [MATS_AT.x + MATD.x, HF + 0.25, MATS_AT.z + MATD.z]), [yT, pT] = aimOf(eye, [Tn.group.position.x, Tn.group.position.y + 1.5, Tn.group.position.z]);
          const [yP, pP] = aimOf(eye, phoFace());
          const k1 = smo(sgk(t, T.q3A2 + 2.6, T.q3A3 - 0.2)), k2 = smo(sgk(ts, 0.1, 1.0)) * (1 - smo(sgk(ts, 1.5, 2.3)));
          const ya0 = yawMix(yawMix(yR, yS, k1), yT, k2), pi0 = lp(lp(lp(pR, -0.12, 0.6), pS, k1 * smo(sgk(ts, 1.5, 2.4))), pT, k2);
          /* (his eyes come UP off the stack first, and then go round to the dais across the hall: turned and lifted on one
             ease, the middle of the move was a frame of floor) */
          const kUp = smo(sgk(ts, 3.3, 4.5)), kRound = smo(sgk(ts, 3.9, 6.3)), kz = smo(sgk(ts, 5.6, 8.8));
          eyes(eye, yawMix(ya0, yP, kRound), lp(lp(pi0, 0.02, kUp), pP, kRound), lp(60, 13, kz), lp(46, 9.5, kz));
          /* his own mat: under his arm as he walks; lowered onto the stack while his eyes are on Ton; and there, on the
             top of it, when they drop */
          const kdn = smo(sgk(ts, 0.3, 1.2));
          /* (a roll under his arm, its end pointing ahead of him: held across his body, a phone's frame saw a quarter of
             its length, a flat band of stripes) */
          if (ts < 1.25) filmCarry(handMat, handMatHolder, true, [0.07, lp(-0.3, -0.72, kdn), -0.62], [0.1, 1.45, 0]);
          else { filmCarry(handMat, handMatHolder, false); rolled.own.visible = true; }
        }
      },
      end() { endTidy(); }
    };
    const A_W0 = [-1.7 + MATD.x, 2.95 + MATD.z], A_W1 = [-5.3 + MATD.x, 2.55 + MATD.z];
    const TON_A1 = { x: 3.55, z: -30.3 };                                       // (v26.18) by the stack of mats at the hall's east wall, 3.5 m behind the one who kneels and to his right

    /* B · CHALLENGE THE PATH: he is asked to tell again how he came there; he sits apart until the light goes; he comes back */
    /* (v26.18: inside the hall. The hall's width is to the west of the dais, so he sits apart on that side: the bench's own
       place for it, turned over the line from his teacher to the one who kneels) */
    const B_EDGE = (() => { const [x, z] = seatAt(5.52, 7.2); return [x, HF + 0.86, z]; })();          // where he sits apart: on a mat at the back of the hall and well to its west, the old man seen across the room
    FILMS.B = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.B, Ph = cast.phoH;
        if (t >= T.close) { closeFrame(t - T.close, 'B', api); return; }
        const [o60, w60, w40] = cast.wait;
        if (t < T.edge) {
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3B1', 'ph3B2', 'ph3B3']); lookNow(Ph, 'lens', 1, 0.5, 0); auntRest(t);
          const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3B0 + SECS['q3B0'], 38, 28], [T.ph3B1, 29, 21], [T.ph3B2 + SECS['ph3B2'], 33, 24], [T.q3B1 + 1, 50, 38], [T.q3B1 + 13, 50, 38],
                                      [T.q3B1 + SECS['q3B1'], 31, 23], [T.ph3B3 + 1.2, 22, 16], [T.q3B2, 23, 17], [T.edge, 28, 20]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk);
          /* "Tell me again how you came to this mat. Slowly.": his eyes go down to it, and come up one step with each
             thing he names, to the old man's face at the last */
          const ts = t - T.q3B1, at = [0, 2.2, 3.5, 6.2, 10.2, 12.8, 15.6], p0 = -0.96, kd = smo(sgk(ts, -1.0, 0.2));
          let pi = lp(pT, p0, kd);
          for (let i = 1; i < at.length; i++) pi += (pT - p0) / (at.length - 1) * smo(sgk(ts, at[i] - 0.2, at[i] + 0.9));
          eyes(EK, yF, pi, fP, fD);
        } else if (t < T.dusk) {
          if (FL.shot !== 'b2') { FL.shot = 'b2';
            /* the afternoon, from where he sits apart: one kneels to him, two wait */
            lit('HALLNOON', 'two'); mistK = 0; myBai.visible = true;
            if (cast.ton.ready) cast.ton.group.visible = false;                 // (Ton has gone to help clear the ground: where the morning stood him he filled this picture, his back to it: photographed)
            put(o60, KNEEL2.x, KNEEL2.z, faceTo(KNEEL2.x, KNEEL2.z, PHO2_AT[0], PHO2_AT[1]));
            /* (the two who wait, on the tile beyond the one who kneels: from where he sits apart they are clear of the old man) */
            for (const [P, x, z] of [[w60, 2.9, -31.5], [w40, 3.4, -30.5]]) put(P, x, z, faceTo(x, z, PHO2_AT[0], PHO2_AT[1]));
            for (const P of [o60, w60, w40]) if (P.ready) P.group.visible = true;
            castSolid(); }
          const u = t - T.edge;
          pose(o60, 'seiza', 1.2 + 0.3 * Math.sin(u * 0.6), false); auntRest(t);
          waitSet(1, u); waitSet(2, u);
          /* he talks with the one who kneels, and never once looks this way */
          { const A2 = Ph.ready && Ph.acts[Ph.talkTake], d = A2 ? A2.getClip().duration : 1; pose(Ph, Ph.talkTake, (1.3 + u) % d, false); }
          lookNow(Ph, [KNEEL2.x, HF + 0.95, KNEEL2.z], 1, 0.5, 0);
          const k = smo(sgk(t, T.edge, T.dusk)), F = phoFace();
          /* (both of them WHOLE: the old man's far shoulder and the kneeler's back are named, not only their middles: a
             fit is given the extent of what it must hold, v25.5. Named by their middles, each was cut by an edge:
             photographed) */
          const [s0x, s0z] = seatAt(-0.1, 0.1), [s1x, s1z] = seatAt(1.02, 0.1), [k0x, k0z] = seatAt(0.46, 2.85);
          fitShot(B_EDGE, [lp(F[0], KNEEL2.x, 0.45), HF + 0.9, lp(F[2], KNEEL2.z, 0.45)], lp(31, 28, k), lp(22, 19.5, k), [[F[0], F[1] + 0.18, F[2]], [s0x, HALLSEAT.y + 0.45, s0z], [s1x, HALLSEAT.y + 0.45, s1z], [k0x, HF + 0.7, k0z], [KNEEL2.x, HF + 0.08, KNEEL2.z]]);
        } else if (t < T.back) {
          if (FL.shot !== 'b3') { FL.shot = 'b3';
            /* dusk: they have gone; the bulbs along the eaves are on; he sits there still */
            lit('HALLDUSK', 'two'); for (const P of cast.wait) if (P.ready) P.group.visible = false; for (const b of waitBai) b.visible = false; castSolid(); }
          pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false); auntRest(t);
          const k = smo(sgk(t, T.dusk, T.back)), F = phoFace();
          shot(B_EDGE, [F[0] - 0.3, F[1] + lp(0.45, 0.2, k), F[2]], lp(46, 40, k), lp(34, 29, k));
        } else {
          if (FL.shot !== 'b4') { FL.shot = 'b4'; }
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3B4']); lookNow(Ph, 'lens', 1, 0.5, 0); auntRest(t);
          const [fP, fD] = lensAt(t, [[T.back, 46, 34], [T.q3B4 + SECS['q3B4'], 36, 27], [T.ph3B4 + SECS['ph3B4'], 28, 20], [T.close, 32, 24]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk); eyes(EK, yF, pT, fP, fD);
        }
      },
      end() { endTidy(); }
    };

    /* C · ASK WHY: he is given a better question, and shown who is waiting */
    /* WHERE THEY WAIT, for this ending: at the far edge of the second carpet, 4 m to his right as he kneels and a little
       ahead of him (he turns his head, and does not look behind him), in a loose row ACROSS his line of sight, so a
       phone's frame holds all four. (Stood where the morning's line stood, the first of them was two metres off and
       filled the picture, and hid the other three: photographed) */
    /* (and clear of the canopy's front left pole, which stood between the second of them and the third when they waited
       at the carpet's side: photographed. From where he kneels the pole is five degrees outside this row's end) */
    /* (v26.18: inside the hall the open floor is to his LEFT as he kneels, the dais running on to the east wall at his
       right: the bench's own place for them, turned over his own line to his teacher. They sit on their heels there, on
       the mats and the tile: waitSet) */
    const WAIT_C = (() => { const [cx, cz] = seatAt(4.32, 3.0), d = Math.hypot(cx - KNEEL2.x, cz - KNEEL2.z), ux = (cx - KNEEL2.x) / d, uz = (cz - KNEEL2.z) / d, dep = [0.14, -0.1, 0.18, -0.05];
      return [-0.84, -0.28, 0.28, 0.84].map((s, i) => [cx - uz * s + ux * dep[i], cz + ux * s + uz * dep[i]]); })();     // (0.56 m apart: at 0.67 a phone's widest lens cut the first of them down his middle: photographed)
    FILMS.C = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.C, Ph = cast.phoH, Wt = cast.wait;
        if (t >= T.close) { closeFrame(t - T.close, 'C', api); return; }
        if (FL.shot !== 'c1') { FL.shot = 'c1';
          Wt.forEach((P, i) => { put(P, WAIT_C[i][0], WAIT_C[i][1], faceTo(WAIT_C[i][0], WAIT_C[i][1], PHO2_AT[0], PHO2_AT[1]) + [0.1, -0.12, 0.06, -0.08][i]); if (P.ready) P.group.visible = true; });
          if (cast.ton.ready) cast.ton.group.visible = false; castSolid(); }
        const mid = [(WAIT_C[1][0] + WAIT_C[2][0]) / 2, HF + 0.62, (WAIT_C[1][1] + WAIT_C[2][1]) / 2];
        phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3C1', 'ph3C2', 'ph3C3']); auntRest(t);
        /* "For whom?": his own eyes go to them first */
        const kq = bump(t, T.ph3C2 + 1.6, T.backto + 0.6, 0.9, 1.0);
        lookNow(Ph, 'lens', 1 - kq, 0.5, 0); if (kq > 0) lookNow(Ph, mid, kq, 0.6, 0);
        /* those who wait: they sit on their heels, and look to the old man on his dais; the first of them meets his eye,
           and nods */
        Wt.forEach((P, i) => waitSet(i, t));
        const kn = bump(t, T.q3C1 + 2.2, T.q3C1 + 6.4, 0.9, 1.0);
        lookNow(Wt[0], 'lens', kn, 0.7, 0.02 + 0.06 * kn * Math.max(0, Math.sin((t - T.q3C1 - 3.2) * 2.4)));
        const kW = smo(sgk(t, T.turn, T.turn + 2.4)) * (1 - smo(sgk(t, T.backto, T.backto + 1.5)));
        const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3C0 + SECS['q3C0'], 38, 28], [T.ph3C1 + SECS['ph3C1'], 27, 20], [T.turn, 29, 21],
                                    [T.backto + 1.5, 32, 24], [T.ph3C3 + SECS['ph3C3'], 25, 18], [T.bow, 46, 34]]);
        const [yF, pT] = toPho(EK, fP, fD, kTalk);
        /* his head is turned: the four of them, whole, in one picture (a fit, for this screen); a slow drift along them
           as he says what he was shown */
        const pan = smo(sgk(t, T.turn + 2.0, T.q3C1 + SECS['q3C1'])), must = [];
        for (const [wx, wz] of WAIT_C) { must.push([wx, HF + 1.08, wz]); must.push([wx, HF + 0.02, wz]);
          const a = faceTo(wx, wz, PHO2_AT[0], PHO2_AT[1]); must.push([wx + Math.sin(a) * 0.6, HF + 0.3, wz + Math.cos(a) * 0.6]); }     // (and what each brought, on the tile before him)
        /* (and the row's two ends by their far SHOULDERS, not their middles: a fit is given the extent of what it holds, v25.5) */
        { const ex = WAIT_C[3][0] - WAIT_C[0][0], ez = WAIT_C[3][1] - WAIT_C[0][1], el = Math.hypot(ex, ez) || 1;
          must.push([WAIT_C[0][0] - ex / el * 0.32, HF + 0.8, WAIT_C[0][1] - ez / el * 0.32]); must.push([WAIT_C[3][0] + ex / el * 0.32, HF + 0.8, WAIT_C[3][1] + ez / el * 0.32]); }
        const Fw = fit(EK, [mid[0], HF + 0.58, mid[2]], isNarrow() ? 50 : 34, must), [yW0, pW] = aimOf(EK, Fw.at), yW = yW0 + 0.03 * (pan - 0.5);
        if (t >= T.bow && t < T.q3C3) bowEyes(EK, yF, pT, (t - T.bow) / (T.q3C3 - T.bow), 46, 34);
        else { handsFilm(0); eyes(EK, yawMix(yF, yW, kW), lp(pT, pW, kW), lp(fP, Fw.fl, kW), lp(fD, Fw.fl, kW)); }
      },
      end() { endTidy(); }
    };

    /* D · ASK TO MAKE IT STOP: he is taught to close and stay closed; he sits in the quiet; the chanting comes, and
       nothing takes him */
    /* (v26.18, his answer of 16 Nov: everything inside. He sits at the back of the emptied hall, on a mat of its last row,
       east of the hall's one free post, so the long look to his teacher across the room runs clear of it) */
    /* (on the row's EAST mat: from its third, the look to the second altar's banner ran through the free post, which stood
       in the middle of a phone's picture and cut the banner's face in two (photographed, v26.18); from here the post is
       twelve degrees west of the banner's middle, at the frame's side, and the look to his teacher is straight ahead) */
    const D_SIT = [2.55, HF + KNEEL.y, HIN.zN + 12.3];
    const STILLHAND = { fwd: 0.31, down: 0.21, right: 0.035, bare: true };      // (where his open hand is held for him to look at, higher than the last picture's: the chant's words stand under it)
    FILMS.D = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.D, Ph = cast.phoH;
        if (t < 0.7) myArmsAt(api, EK, 0, t < 0.6 ? [EK[0], EK[1] - 0.6, EK[2]] : null, 0, 0, t, t < 0.6);                // (v35.0: his own arms' shading built under the ending's first black, for his still hand)
        shutVisionAt(t - T.shut);                                                  // (v26.12: his opening closed, seen: SHUTV)
        if (t >= T.close) { closeFrame(t - T.close, 'D', api); return; }
        auntRest(t);
        if (t < T.sit) {
          /* (his eyes close on "stay", and open on a plain world: the look changes behind them) */
          if (t >= T.shut + SHUTV.fold[1] && FL.shot !== 'd2') { FL.shot = 'd2'; lit('HALLSHUT', 'two'); mistK = 0; if (kit && kit.hush) kit.hush(0.85, { secs: 0.8 }); }
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3D1', 'ph3D2', 'ph3D3']); lookNow(Ph, 'lens', 1, 0.5, 0);
          const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3D0 + SECS['q3D0'], 36, 27], [T.ph3D2 + SECS['ph3D2'], 28, 20], [T.shut, 25, 18], [T.shut + SHUTV.fold[1] - 0.05, 25, 18], [T.shut + SHUTV.fold[1], 48, 36], [T.sit, 44, 33]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk); eyes(EK, yF, pT, fP, fD);
        } else if (t < T.back) {
          if (FL.shot !== 'd3') { FL.shot = 'd3'; myBai.visible = false; if (cast.ton.ready) cast.ton.group.visible = false; castSolid(); }   // (Ton is clearing the ground: where the morning stood him, his back filled the far look at the bench: photographed)
          pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false);
          /* THE EMPTIED HALL, from a mat at its back: the rows of mats nobody sits on, the altar and its banner under the
             lamps; then the chanting from across the fields, through the walls, and his own hand, which is only his hand;
             then, across the room, the old man */
          const ts = t - T.chant, [yN, pN] = aimOf(D_SIT, [-2.2, HF + 1.75, HIN.zN + 0.1]), [yP, pP] = aimOf(D_SIT, phoFace());
          const kH = smo(sgk(ts, 0.9, 2.4)) * (1 - smo(sgk(t, T.q3D3 + 0.3, T.q3D3 + 2.2))), kP = smo(sgk(t, T.q3D3 + 0.6, T.q3D3 + 3.4)), kz = smo(sgk(t, T.q3D3 + 2.6, T.back - 0.6));
          const drift = 0.05 * Math.sin((t - T.sit) * 0.25);
          eyes(D_SIT, yawMix(yN + drift, yP, kP), lp(lp(pN, -0.52, kH), pP, kP), lp(62, 12.5, kz), lp(48, 9.5, kz));
          /* HIS OWN HAND, the one the player has had all game, at its own rest, lifted a little into his sight as his eyes
             go down to it: and it does not move. (Two other ways were photographed and refused: at its walking place the
             hand lay at the frame's foot under the chant's words; the engine's `reach` pose lifted clear of them was a
             limp hand hanging from a bent wrist, seen from the side it was never made to be seen from) */
          /* (v35.0, R240: that hand was a claw at the frame's foot, its wrist bent, seen from the one side it was never made to be seen from. He looks at his hand as a man does who wants to see whether it is his: open before him, palm up, as it lies in the last picture of the chapter with a petal on it; and it does
             not move) */
          { const yS = yawMix(yN + drift, yP, kP); myArmsAt(api, D_SIT, yS, null, 0, 0, t, false); myOpenHand(api, D_SIT, yS, kH, STILLHAND); }
          if (ts >= 0.3 && !FL.once.has('chant')) { FL.once.add('chant');
            if (kit && kit.captions) kit.captions([1, 2, 3].map((n) => ({ at: CHANT.far[n - 1][0], end: CHANT.far[n - 1][1], text: W['cap' + n], sub: W['cap' + n + 'Sub'] }))); }
        } else {
          if (FL.shot !== 'd4') { FL.shot = 'd4'; myOpenHand(api, D_SIT, 0, 0); myArmsAt(api, D_SIT, 0, null, 0, 0, t, false); handStill(0); if (api.handsRoot) api.handsRoot.visible = false; myBai.visible = true; if (kit && kit.captions) kit.captions(null); }
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3D4']); lookNow(Ph, 'lens', 1, 0.5, 0);
          const [fP, fD] = lensAt(t, [[T.back, 46, 34], [T.q3D4 + SECS['q3D4'], 34, 25], [T.ph3D4 + SECS['ph3D4'], 27, 20], [T.close, 31, 23]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk); eyes(EK, yF, pT, fP, fD);
        }
      },
      end() { endTidy(); }
    };

    /* THE FILMS' OWN BEDS (M7): the ground's loops under each film, a pure function of the film's clock (the rest of a
       film's sound is its cues: z_tail.js). Each is a share of play's own level (BED), so a film that begins or ends on
       play's picture begins and ends on play's sound */
    function filmBeds(key, t) {
      let fest = 0, mus = 0, birds = 0, crick = 0, open = 0, shop = 0, hall = 0;
      if (key === 'open') { const T = OPENT, k4 = smo(sgk(t, T.o4 + 0.2, T.o4 + 1.8)), kf = smo(sgk(t, T.o4 + 1.8, T.o4 + 3.6));
        birds = 0.8 * k4 * (1 - 0.7 * kf); fest = kf; mus = 0.3 * kf;                      // his eyes open on the turf: birds, then the ground's noise comes up over them (its loudspeakers only a hint: the film's own music is still playing, and two musics at once are a clash; play begins on the ground's own)
        shop = smo(sgk(t, T.o1 + 0.3, T.o1 + 1.6)) * (1 - smo(sgk(t, T.o4 - 1.4, T.o4 - 0.3))); }   // and before it, his shop at night: its fridge, the street far off
      else if (key === 'festival') { const T = FEST, kc = smo(sgk(t, T.cut + 0.3, T.cut + 1.5)), kp = smo(sgk(t, T.sweep + 3.6, T.pho + 0.5));
        fest = lp(0.75, 1, kc) * (1 - 0.8 * kp); mus = kc * (1 - kp); }                    // the dance has its own piece (a cue); the ground's music comes back at the cut, and all of it falls away for the man in white
      else if (key === 'between') { const T = BETW;
        fest = 0.6 * (1 - smo(sgk(t, T.n1 + 0.5, T.n1 + 3.6)));                           // the day's noise falls away under the night's music
        crick = smo(sgk(t, T.n3 - 0.2, T.n3 + 0.8)) * (1 - smo(sgk(t, T.n5 - 0.5, T.n5 + 0.6)));
        birds = smo(sgk(t, T.n5, T.n5 + 1.5)); }                                          // first light: play's own morning
      /* (v26.18: every film after the morning's walk is inside the hall, and has the room's own tone under it, its birds
         through the door at the share play gives them inside: BIRDS_IN) */
      else if (key === 'tell' || key === 'answers') { birds = 0.45; hall = 1; }
      else if (key === 'A' || key === 'B' || key === 'C' || key === 'D') {
        const T = ENDT[key]; birds = 0.5; hall = 1;
        if (key === 'B') { birds = (0.5 + 0.6 * bump(t, T.silence, T.edge - 0.4, 0.6, 0.5)) * (1 - smo(sgk(t, T.edge - 0.5, T.edge + 0.1)));   // the long silence is held by the birds; the afternoon has its own bed (a cue)
          crick = smo(sgk(t, T.dusk, T.dusk + 1.0)); }                                    // dusk, and on through the close
        if (key === 'D') { birds = 0.5 * (1 - smo(sgk(t, T.shut + SHUTV.show[0], T.shut + SHUTV.fold[1]))) + 0.25 * smo(sgk(t, T.back, T.back + 1.5));   // the world closes; he comes back to a quieter morning
          hall = (1 - smo(sgk(t, T.shut + SHUTV.show[0], T.shut + SHUTV.fold[1]))) + 0.5 * smo(sgk(t, T.back, T.back + 1.5));
          open = 0.7 * bump(t, T.shut + SHUTV.show[0], T.shut + SHUTV.fold[1] - 0.3, 0.5, 1.4); }                      // (v26.12: the world heard open, as the lotus was in his first teaching, while it stands open in the dark)
        if (t >= T.close) { const tc = t - T.close; open = 0.6 * bump(tc, CLOSE.glow + 0.2, CLOSE.q3z1 + 2.0, 1.4, 1.6); }   // his own light in the close: the world heard a little open while it is on him
      }
      filmBed.on = true; filmBed.fest = BED.fest * fest; filmBed.mus = BED.mus * mus; filmBed.birds = BED.birds * birds; filmBed.crick = BED.crick * crick;
      filmBed.open = BED.open * open; filmBed.pull = 0; filmBed.shop = BED.shop * shop; filmBed.hall = BED.hall * hall; filmBed.hallmus = 0;
    }
    const films = {
      key: '',
      /* (the dancers: play has them on the ground all of day one; every film but the festival's was directed without
         them, so each begins with them put away, and play's frame shows them again) */
      begin(key, c, api) { FL.key = films.key = key; FL.api = api; FL.once.clear(); FL.lit = lookName; danceG.visible = false; burstsLand(); if (FILMS[key] && FILMS[key].begin) FILMS[key].begin(api); },
      /* (a film's own frame: play's frame does not run under it, so the levels are chosen here, from the film's lens: v24.22) */
      frame(key, t, api) { if (FILMS[key]) FILMS[key].frame(t, api);
        filmBeds(key, t);
        /* (a probe's viewfinder: tools/probes/e4c3beats.mjs tries a lens here before a shot is written; never set in play) */
        if (FL.vf) { fLens(FL.vf[6]); camAt([FL.vf[0], FL.vf[1], FL.vf[2]], [FL.vf[3], FL.vf[4], FL.vf[5]]); }
        /* (the cards before the lens, sized from the lens this frame ends on: c_zfx.js cardsToLens) */
        cardsToLens();
        peopleLevels(); lodTick(); },
      /* (HIS HANDS COME BACK when a film ends. Every film here hides them at its start, and the engine shows them again
         only after a film from play (v21.1): the opening film is not one, so play began with them hidden and the bai sri
         Ton hands him was never drawn until the festival's film had ended. Found at M8 by a photograph of it held) */
      end() { const F = FILMS[FL.key]; if (F && F.end) F.end(); if (FL.api && FL.api.handsRoot) FL.api.handsRoot.visible = true; FL.key = films.key = ''; FL.api = null; camera.rotation.z = 0; filmBed.on = false; },
    };

    /* ---------------------------------------------------------------- the stage's life */
    function snap() { return { phase }; }
    function restore() {}
    function reset() {
      films.end();
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear(); turns.length = 0; ambReset();
      booted = false; preplaced = ''; dayClock.t = 0; lastWall = 0; lastWall0 = 0; pausedAt = 0;
      decOpen = false;
      for (const h of hotspots) { h.done = false; h.dwellT = 0; }
      /* everything a run changes is put back (v8.1: a same-chapter replay never runs build() again) */
      play.run++;
      Object.assign(play, { busy: false, turning: null, bow: null, bai: false, baiP: 0, baiTo: 0, baiSecs: 1, knelt: false, homage: false, pull: null, looked: false,
                            checked: false, bowed: false, breath: null, lookEase: null, tonGive: null, ymCarry: false, ymSet: null, pull3: 0, ymHands: null, away: false, chanting: false,
                            walk: null, said2: false, inK: -1 });
      play.asked = new Set(); open.k = 0; open.shown = -1; open.over = 0; open.i = -1; open.st = '';
      if (kit) {
        if (kit.abortEvent) kit.abortEvent();
        kit.objective(null, { complete: false });
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.hold) kit.hold(null);
        if (kit.pray) kit.pray(false, { secs: 0 });
        if (kit.tremble) kit.tremble(0, { secs: 0 });
        if (kit.pulse) kit.pulse(null);
        if (kit.chill) kit.chill(0, { secs: 0 });
        if (kit.smear) kit.smear(0, { secs: 0 });
        if (kit.hush) kit.hush(0, { secs: 0 });
        if (kit.lens) kit.lens(null, { secs: 0 });
        kit.presence(0);
        kit.daylight(null, 0);
        kit.setPhase('arrive');
        if (kit.captions) kit.captions(null);
        kit.waypoint(null);
      }
      handBaiHolder.add(handBai);
      phase = 'arrive';
      for (const P of people) { if (P.driver || !P.ready) continue; P.span = null; P.gaze = null; P.gazeK = 0; P.lay = null; P.layK = 0; armsBack(P); }
      whenReady(cast.pho, (P) => { P.rest.take = 'Sit_to_Stand_Transition_M'; });
      whenReady(cast.ym, (P) => { P.rest.take = 'seiza'; });
      /* (v8.1: "takes a scene set". Whoever a film or a beat left in a take of its own is back in the one he was built
         in: the man whose arms rose in the festival, the old man who knelt in an ending, both put away and both still
         in those takes when the run was read after a Retry (tools/probes/e4c3replay.mjs, 12 Nov). One who is still in
         his own is left alone, so his clock runs on and nobody on the bench falls into step with his neighbour. And
         every body's level is chosen afresh, as a first run chooses it: Grandmaster Pho has no middle body, and on a
         second run he was drawn in his full one from the spawn, held there by the band that stops a level flickering) */
      for (const P of people) { if (P.driver || !P.ready) continue; P.lvNow = -1; if (P.cur !== P.rest.take) rest(P, 0); }
      for (const M0 of crowd) M0.lvNow = -1;
      dayOneStage(); setFormation('arrive'); tonHome();
      baiPut(myBai, TON_BAI.x, TON_BAI.y, TON_BAI.z, TON_BAI.ry);
    }
    function blockers() {
      const out = [];
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const s of solids) solid(s);
      for (const b of crowdBlock) out.push(b);                                   // the crowd, a column a person (lifted out of his way when they are gone: crowdSolid)
      for (const b of dawnBlock) out.push(b);                                    // the two who clear up on day two
      for (const b of danceBlock) out.push(b);                                   // the six dancers, wherever they stand or walk (c_crowd.js)
      for (const k in castBlock) out.push(castBlock[k]);                         // and those of the cast who stand on the turf (each follows its person: castSolid)
      for (const g of hin.gates) out.push(g.box);                                // (v26.18) the turf's north gate and the hall's west door, shut until the morning's walk (hallShow)
      return out;
    }
    function dispose() {
      alive = false;
      myArmsDrop();                                                                 // (the engine's own hand is not this chapter's to dispose: c_zfx.js)
      const geos = new Set(), ms = new Set(), skels = new Set();
      world.traverse(o => {
        if (o.isSkinnedMesh && o.skeleton) skels.add(o.skeleton);                  // each skin's bone sheet is a texture of its own
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      for (const p of parsedGlb.values()) p.then(({ scene: sc }) => sc.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
          m.dispose();
        }
      })).catch(() => {});
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const k of skels) k.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    onePassCheck();                                      // (b_world1.js: every card given one pass is one flat plain card)
    const SNAP = [];                                     // (the proof's snapshot: stage.proofSnap)
    /* the ground he is kept on (stage.keepIn): the day's, and the morning's three boxes (HLANE, HALL and HIN are the
       hall's own numbers; the landing is the lane's foot east to the steps' solid, b_world1h.js buildHallWay) */
    const KEEP_DAY = { what: 'the ground of the Wai Kru', minX: DATA.bounds.minX, maxX: DATA.bounds.maxX, minZ: -9.8, maxZ: DATA.bounds.maxZ };
    const KEEP_MORNING_BOXES = [KEEP_DAY,
      { minX: HLANE.x0, maxX: HLANE.x1, minZ: HLANE.z0, maxZ: KEEP_DAY.minZ },
      { minX: -5.3, maxX: -1.3, minZ: HALL.z1 - 0.1, maxZ: HLANE.z0 },
      { minX: HIN.x0, maxX: HIN.x1, minZ: HIN.zN, maxZ: HALL.z1 }];
    const KEEP_MORNING = { what: 'the ground of the Wai Kru, the lane to the hall and the hall', boxes: KEEP_MORNING_BOXES,
      minX: Math.min(...KEEP_MORNING_BOXES.map(q => q.minX)), maxX: Math.max(...KEEP_MORNING_BOXES.map(q => q.maxX)),
      minZ: Math.min(...KEEP_MORNING_BOXES.map(q => q.minZ)), maxZ: Math.max(...KEEP_MORNING_BOXES.map(q => q.maxZ)) };
    const KEEP_MORNING_PH = new Set(['dawn', 'hall', 'knelt', 'told', 'breath', 'taught', 'decide']);
    /* WHOSE FACE MOVES (31 Dec 2026; Chad's R170, R307 "facial animations", inside his own shots, R377): of somebody drawn by several bodies, near and far, the one the face is made for, by itself; and while it is played that body stands (src/faces/plain.mjs `person`, `stands`) */
    const faceBodies = new Map(), faceBody = (P, i) => { if (!P || !P.ready || !P.lv || !P.lv[i] || !P.lv[i].length) return null; let q = faceBodies.get(P); if (!q) faceBodies.set(P, q = { get ready() { return P.ready; }, group: P.group, head: P.head, model: { traverse: (f) => { for (const m of P.lv[i]) f(m); for (const b in P.bone) f(P.bone[b]); }, add: (m) => P.model.add(m) } }); return q; },
      faceStands = (P, i) => (on) => { if (!P) return; if (on) { if (!P.fzOn) { P.fzOn = true; P.fz0 = P.force; } P.force = i; } else if (P.fzOn) { P.fzOn = false; P.force = P.fz0 == null ? null : P.fz0; } };
    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => true,
      /* (what each feels on a line: masters/v34.0/faces/notes/e4c3.txt; Grandmaster Pho unlit but for his robe, as he is) */
      faced: { load: 'e4c3faces', secs: SECS, unlit: { pho: phoLook }, people: {
        pho: { person: () => faceBody(cast.phoH && cast.phoH.group && cast.phoH.group.visible ? cast.phoH : cast.pho, 1), stands: (on) => faceStands(cast.phoH && cast.phoH.group && cast.phoH.group.visible ? cast.phoH : cast.pho, 1)(on), file: 'phohf', code: 'ph3', body: /\(face and hands\)$/, self: { seed: 3, lead: 'left', shows: 0.6, hold: 0.5, smile: 0.35, frown: 0.25, knit: 0.2, lift: 0.4, blink: 5.6, apart: 2.3, bed: 0.15, low: 0.28, side: 0.7, head: 0.4 }, mood: ['calm', 0.3] } } },
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => FL.sky,                                                      // (the sky stands over the turf; a film's pocket set asks for it over itself)
      stepSound: stepNext,                                                      // his own feet on the grass: he left his sandals at the turf's edge (d_play.js STEPS_GRASS, v26.1)
      /* walktest: where play puts him besides the spawn, and the ground he must STAY on (v25.5): the turf, the gravel
         before the tables and the tents' fronts. He cannot leave it */
      /* (walktest reads the collision of the FIRST frame: the gathering, its people kneeling where the next morning
         finds him. So the morning's own arrival is not named here, where it would be tried against yesterday's crowd
         (it failed so the day the chapter was first put on walktest's list, 12 Nov): tools/probes/e4c3walk.mjs walks
         each of the chapter's three grounds in its own collision, from where each phase puts him) */
      arrivals: [{ what: 'in the line at his bench', x: LINE_AT.x, z: LINE_AT.z },
                 { what: 'kneeling at his place', x: PLACE.x, z: PLACE.z }],           // (v26.18: where he kneels before Grandmaster Pho is inside the hall now, behind a gate that is shut on the day walktest floods: tools/probes/e4c3walk.mjs walks the morning's own ground)
      /* (v26.18: the chapter's box reaches the hall's north wall now; on day one, which walktest floods, he is still held on
         the ground of the Wai Kru, by the gate across the lane's mouth and the columns either side of it. From the morning
         on, the gate open, his ground is three boxes: the turf, the lane with the landing before the west door, and the
         hall's inside (`boxes`, which tools/probes/e4c3walk.mjs reads; the four numbers are the three's sum, for a reader
         of one box) */
      get keepIn() { return KEEP_MORNING_PH.has(phase) ? KEEP_MORNING : KEEP_DAY; },
      /* (v26.18: the later ground walktest walks too: the next morning, the gate across the lane and the hall's west door
         open and yesterday's crowd gone, put in place the way a Continue lands (the stage reset, the phase set, its next
         live frame applying it) and flooded from where its phase puts him; the hall's three places name it, `ground`) */
      grounds: [{ what: 'the next morning', enter() { S.reset(); kit.setPhase('dawn:'); },
                  ready() { const i = S.info(); return i.phase === 'dawn' && i.applied && dayClock.t > 1.2 && !i.busy && !i.pending && !i.queued; } }],
      groundAt: hallGround,                                                     // the hall's steps and its floor, 0.48 m up (b_world1h.js)
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine, queueLine, queueFn, queueGap,
      look, presets: PRESETS, films, crowdStats, setFormation,
      /* for the probes (tools/probes/e4c3drive.mjs): the play's own state and its beats by name */
      dbg: { hallShow, hallGlass, hin, hallIn, hallAtV, myGrip: GRIP, hold: HOLD, myArms: MYARMS, viewfinder(v) { FL.vf = v || null; }, clocks: { A: ENDT.A, B: ENDT.B, C: ENDT.C, D: ENDT.D, CLOSE, FEST, BETW, TELL, ANSW, OPEN: OPENT }, armsOf, handTo, handsTo, restHands, baiGrip, baiPut, play, open, cast, bursts, BAI, handBai, myBai, ymBai, petalBurst, auraAt, baiHands, baiRaise, lineBegin, dawnBegin, breathBegin, places: { PLACE, LINE_AT, KNEEL2, DAWN_AT, TABLES_AT }, dancers, dancersDir, danceBlock, dancerSpot, kids, kidsDir, kidPath, taper, extrasHeard, people, crowd, headDampLay,
        /* (v26.16: the stage's own black over the picture, 0 to 1: ending D's shut lays a black of its own before the lens,
           which the film's fade layer does not show; tools/probes/e4c3beats.mjs's lens step counts it as the black it is) */
        black: () => (shutVision.blk.visible && shutVision.blk.parent === camera ? shutVision.blk.material.opacity : 0) },
      who: () => people.filter(P => !P.driver).map(P => ({ key: P.key, ready: P.ready, take: P.cur, skin: P.lvShown, skins: P.lv.map(v => (v ? 1 : 0)).join('') })),
      /* (v26.11) THE SPEED-UPS' PROOF IN ONE PAGE: garb(on) turns NOGARB over. proofSnap() takes every ready body's laid
         poses off (armsBack) and keeps its bones' turns, places and sizes and its mixer's own buffers (three's mixer writes
         a bone only when its value changed since its last write, so what a run lays on depends on those buffers too);
         proofUnsnap() takes the poses off again and puts all of it back, so the two ways start from the same bits.
         relay() runs each body's take where it stands and lays every pose after it (what peopleTick lays); wind(t) the
         banners at t, their matrices returned; lazyProof (b_world1.js) the angles' own proof */
      garb(on) { NOGARB = !!on; return NOGARB; },
      lazyProof,
      proofSnap() { SNAP.length = 0; for (const P of people) { if (!P.ready) continue; armsBack(P);
          const B = []; for (const n in P.bone) { const b = P.bone[n]; B.push([b, b.quaternion.clone(), b.position.clone(), b.scale.clone()]); }
          const M = P.mixer, bufs = M ? M._bindings.map(x => [x, x.buffer.slice(), x.cumulativeWeight, x.cumulativeWeightAdditive]) : [];
          SNAP.push([P, B, M ? M._accuIndex : 0, bufs]); } return SNAP.length; },
      proofUnsnap() { for (const [P, B, ai, bufs] of SNAP) { armsBack(P);
          for (const [b, q, p0, s0] of B) { b.quaternion.copy(q); b.position.copy(p0); b.scale.copy(s0); }
          if (P.mixer) { P.mixer._accuIndex = ai; for (const [x, buf, cw, ca] of bufs) { x.buffer.set(buf); x.cumulativeWeight = cw; x.cumulativeWeightAdditive = ca; } } }
        return SNAP.length; },
      relay() { let n = 0; for (const P of people) { if (!P.ready) continue; n++; armsBack(P); P.mixer.update(0);
          if (P.hd) headDampLay(P); if (P.shd) shouldersLay(P); if (P.restLegs) seatLegsLay(P);
          if (P.restHands && !(P.layK > 0)) restHandsLay(P); if (!P.htLate) handsTrue(P); } return n; },
      wind(t) { windTick(t); return banners.im ? Array.from(banners.im.instanceMatrix.array) : null; },
      /* (a probe's timing: every ready body's take run and its poses laid n times, ms each time; lazy(on) puts every
         body's bones' angles the lazy way or three's own, so the two are timed on the same bodies in one page) */
      animBench(n = 20, dt = 1 / 60) { const t0 = performance.now(); for (let k = 0; k < n; k++) for (const P of people) { if (!P.ready) continue;
          armsBack(P); P.mixer.update(dt); if (P.hd) headDampLay(P); if (P.shd) shouldersLay(P); if (P.restLegs) seatLegsLay(P);
          if (P.restHands && !(P.layK > 0)) restHandsLay(P); if (!P.htLate) handsTrue(P); }
        return +((performance.now() - t0) / n).toFixed(3); },
      lazy(on) { let n = 0; for (const P of people) for (const k in P.bone) { (on ? lazyInstall : lazyUninstall)(P.bone[k]); n++; } return n; },
      /* (the load's proofs: every skinned mesh of every parsed file, its weights' bytes hashed after the seams' mends, with
         the mends' counts, to be compared with a load where fastTwins is off; and every vertex of every skinned mesh in the
         world read by three's getVertexPosition and by skinVertex in its pose as it stands, compared bit for bit) */
      async twinHash() { const out = {}; for (const [key, pr] of parsedGlb) { const r = await Promise.resolve(pr).catch(() => null); if (!r || !r.scene) continue; const hs = [];
          r.scene.traverse(o => { if (!o.isSkinnedMesh) return; for (const nm of ['skinIndex', 'skinWeight']) { const a = o.geometry.attributes[nm]; if (!a) continue;
            const ar = a.isInterleavedBufferAttribute ? a.data.array : a.array, u = new Uint8Array(ar.buffer, ar.byteOffset, ar.byteLength); let h = 2166136261;
            for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 16777619); } hs.push((h >>> 0).toString(16)); } });
          out[key] = hs.join(' '); }
        return { mends: Object.assign({}, twinMends), files: Object.keys(out).length, hash: out }; },
      skinProof() { let meshes = 0, verts = 0, bad = 0; const A = new THREE.Vector3(), B = new THREE.Vector3();
        world.updateMatrixWorld(true);
        world.traverse(q => { if (!q.isSkinnedMesh || !q.skeleton || !q.geometry.attributes.skinIndex) return; meshes++; const L = skinMats(q), n = q.geometry.attributes.position.count;
          for (let i = 0; i < n; i++) { q.getVertexPosition(i, A); skinVertex(q, i, B, L); verts++; if (!Object.is(A.x, B.x) || !Object.is(A.y, B.y) || !Object.is(A.z, B.z)) bad++; } });
        return { meshes, verts, differing: bad }; },
      plan: { TURF, TABLES, HALL, TENT_W1, TENT_W2, TENT_E, CHIEF, BENCH, POLE, TON_TABLE, WEST_TABLE },
      /* the ground's own noises (ambTick): how many have sounded, and the last (a probe counts them over a stretch of play) */
      amb: () => ({ n: ambN, last: ambLast, next: +ambAt.toFixed(2), beds: Object.assign({}, bedMix), pan: +musPan.toFixed(3) }),
      /* Grandmaster Pho's look, for a probe that brackets it (tools/probes/e4c3beats.mjs: eval E.stage.phoLook.lift.value = 0.4) */
      phoLook,
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, decOpen, look: lookName, busy: play.busy, applied: booted,
                     waiting: [...waiting].sort(), mends: twinMends }),
      /* how much the world draws, by counting the thing itself (v25.5): meshes, triangles, and the pictures' memory */
      census: () => {
        let meshes = 0, tris = 0; const texs = new Set();
        world.traverse(o => { if (!o.isMesh && !o.isLine && !o.isLineSegments) return; let v = true; for (let q = o; q; q = q.parent) if (!q.visible) { v = false; break; }
          if (!v) return; meshes++;
          const g = o.geometry, n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
          tris += n * (o.isInstancedMesh ? o.count : 1);
          for (const m of [].concat(o.material)) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) if (m && m[k] && m[k].image) texs.add(m[k].source || m[k]); });
        let mb = 0; for (const s of texs) { const im = s.data || s.image; if (im && im.width) mb += im.width * im.height * 4 * 1.33 / 1048576; }
        return { meshes, tris: Math.round(tris), textures: texs.size, texMB: +mb.toFixed(1) };
      },
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }


  /* ====================================================== THIS CHAPTER'S DRAWN SURFACES
     Flat things with holes in them that are drawn, not modelled (the plan's §6.3: cloth, woven things and wire): the
     lattice of the fence, a louvred window, and one handful of petals. */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  /* painted light: a soft glow; and the gold's three sheets (the master's aura as chapter 2 drew it and kept for him) */
  function makeGlow(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(0.6, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeAuraBody(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.clearRect(0, 0, S, S); x.globalCompositeOperation = 'lighter';
    const blob = (cx, cy, rx, ry, a) => { x.save(); x.translate(cx, cy); x.scale(rx / 100, ry / 100);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, 100);
      g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(0.45, `rgba(255,255,255,${(a * 0.6).toFixed(3)})`); g.addColorStop(0.75, `rgba(255,255,255,${(a * 0.18).toFixed(3)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(-100, -100, 200, 200); x.restore(); };
    blob(128, 178, 126, 72, 0.52); blob(128, 132, 92, 96, 0.5); blob(128, 82, 68, 74, 0.5);
    x.globalCompositeOperation = 'destination-in';
    const f = x.createLinearGradient(0, 0, 0, S); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(0.78, 'rgba(0,0,0,1)'); f.addColorStop(0.97, 'rgba(0,0,0,0)');
    x.fillStyle = f; x.fillRect(0, 0, S, S);
    x.globalCompositeOperation = 'source-over';
    return done(THREE, c, false);
  }
  function makeAuraRays(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(9161), N = 40;
    x.clearRect(0, 0, S, S); x.save(); x.translate(S / 2, S / 2); x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < N; i++) {
      const a = (i + r() * 0.8) / N * Math.PI * 2, len = 150 + r() * 96, w = 0.014 + r() * 0.04, al = 0.1 + r() * 0.2;
      for (const [ww, aa] of [[w * 2.4, al * 0.35], [w * 1.4, al * 0.6], [w * 0.6, al]]) {
        const g = x.createRadialGradient(0, 0, 36, 0, 0, len); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.3, `rgba(255,255,255,${aa.toFixed(3)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, len, a - ww, a + ww); x.closePath(); x.fill();
      }
    }
    x.restore(); x.globalCompositeOperation = 'source-over';
    return done(THREE, c, false);
  }
  function makeAuraRing(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.clearRect(0, 0, S, S);
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.6, 'rgba(255,255,255,0)'); g.addColorStop(0.8, 'rgba(255,255,255,0.7)'); g.addColorStop(0.86, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  /* (the hall's fretwork is a picture cut from his photograph now: the surface `fretwork`) */
  /* the fence's lattice: thin white laths crossed on the diagonal */
  function makeLattice(THREE, cnv) {
    const [c, x] = cnv(256); x.clearRect(0, 0, 256, 256);
    x.strokeStyle = '#ffffff'; x.lineWidth = 13; x.lineCap = 'butt';
    for (let i = -4; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 + 256, 256); x.stroke(); x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 - 256, 256); x.stroke(); }
    return done(THREE, c, true);
  }
  /* a louvred window: a pale frame and grey glass slats, tilted */
  function makeLouvre(THREE, cnv) {
    const [c, x] = cnv(128); x.fillStyle = '#d9dcdc'; x.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 9; i++) { const y = 8 + i * 13; const g = x.createLinearGradient(0, y, 0, y + 11); g.addColorStop(0, '#5e6a70'); g.addColorStop(0.6, '#8fa0a8'); g.addColorStop(1, '#3d464b'); x.fillStyle = g; x.fillRect(8, y, 112, 11); }
    x.fillStyle = '#eef0f0'; x.fillRect(61, 4, 6, 120);
    x.strokeStyle = '#f4f5f5'; x.lineWidth = 6; x.strokeRect(3, 3, 122, 122);
    const t = done(THREE, c, false); return t;
  }
  /* one handful of marigold petals lying together: pale, so each handful is tinted its own yellow or orange */
  function makePetals(THREE, cnv) {
    const [c, x] = cnv(128); x.clearRect(0, 0, 128, 128);
    let s = 90210; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = 0; i < 16; i++) {
      const px = 22 + r() * 84, py = 22 + r() * 84, a = r() * 6.283, l = 13 + r() * 12, w = 4.5 + r() * 4;
      x.save(); x.translate(px, py); x.rotate(a);
      const g = x.createLinearGradient(-l, 0, l, 0); g.addColorStop(0, '#fff7d8'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#ffe9a8');
      x.fillStyle = g; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(0, -w * 1.6, l, 0); x.quadraticCurveTo(0, w * 1.6, -l, 0); x.fill();
      x.strokeStyle = 'rgba(190,120,20,0.55)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-l * 0.8, 0); x.lineTo(l * 0.8, 0); x.stroke();
      x.restore();
    }
    return noMip(THREE, done(THREE, c, false));
  }

  /* a cut-out picture of SMALL things is drawn without mipmaps: minified, its alpha averages under the cut, and what is
     far is not drawn at all (a turf "yellow with petals" was green ten metres off: photographed at dawn) */
  function noMip(THREE, t) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
  /* one marigold petal (a ray floret: narrow at its base, broad and a little notched at its tip), filling its tile */
  function makePetal(THREE, cnv) {
    const [c, x] = cnv(64); x.clearRect(0, 0, 64, 64);
    x.save(); x.translate(32, 32);
    const g = x.createLinearGradient(-28, 0, 28, 0); g.addColorStop(0, '#ffe9a8'); g.addColorStop(0.45, '#ffffff'); g.addColorStop(1, '#fff3c4');
    x.fillStyle = g; x.beginPath(); x.moveTo(-29, 0); x.bezierCurveTo(-14, -9, 8, -19, 24, -13); x.quadraticCurveTo(31, -8, 26, -2); x.lineTo(29, 2); x.quadraticCurveTo(31, 9, 24, 13); x.bezierCurveTo(8, 19, -14, 9, -29, 0); x.fill();
    x.strokeStyle = 'rgba(190,120,20,0.5)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-24, 0); x.lineTo(20, 0); x.moveTo(-10, -1); x.lineTo(18, -8); x.moveTo(-10, 1); x.lineTo(18, 8); x.stroke();
    x.restore();
    return noMip(THREE, done(THREE, c, false));
  }

  /* HIS LAPTOP'S FORUM: chapter 2's own drawing of it (the thread that chapter ended on is the opening film's first
     picture), copied whole so the two are one page */
  const FX0 = 192, FX1 = 832;
  function drawForum(x, o = {}) {
    const W = 1024, H = 720, Wd = o.words || {}, CW = FX1 - FX0;
    const F = (s, w = '') => `${w} ${s}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
    const SERIF = (s, w = '') => `${w} ${s}px Georgia, "Times New Roman", serif`;
    const INK = '#1b2733', DIM = '#6d7a88', LINE = '#d9e0e7', GOLD = '#d9a441', TEAL = '#1e3338';
    const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    const rr = (px, py, w, h, r) => { x.beginPath(); x.moveTo(px + r, py); x.lineTo(px + w - r, py); x.quadraticCurveTo(px + w, py, px + w, py + r); x.lineTo(px + w, py + h - r);
      x.quadraticCurveTo(px + w, py + h, px + w - r, py + h); x.lineTo(px + r, py + h); x.quadraticCurveTo(px, py + h, px, py + h - r); x.lineTo(px, py + r); x.quadraticCurveTo(px, py, px + r, py); x.closePath(); };
    const card = (px, py, w, h, fill = '#ffffff', edge = LINE, lw = 1.5) => { x.fillStyle = 'rgba(20,34,48,0.06)'; rr(px, py + 2, w, h, 9); x.fill();
      x.fillStyle = fill; rr(px, py, w, h, 9); x.fill(); x.strokeStyle = edge; x.lineWidth = lw; x.stroke(); };
    /* words onto lines no wider than w: the lines, as many as `max` (the last one closed with … if words are left) */
    const lines = (s, w, max = 9) => { const ws = String(s || '').split(' '), out = []; let line = '';
      for (let i = 0; i < ws.length; i++) { const t = line ? line + ' ' + ws[i] : ws[i];
        if (x.measureText(t).width > w && line) { out.push(line); line = ws[i]; if (out.length === max) { out[max - 1] += '…'; return out; } } else line = t; }
      if (line) out.push(line); return out; };
    const para = (s, px, py, w, lh, max) => { const L = lines(s, w, max); L.forEach((l, i) => x.fillText(l, px, py + i * lh)); return py + L.length * lh; };
    /* a member's round picture: a colour by who it is, and the first letter */
    const TINTS = ['#3f8f7b', '#c0703a', '#5a78b8', '#9a5aa8', '#b8923a', '#4f8fae', '#b85a6a', '#6a8a4a'];
    const face = (cx, cy, r, who) => { let h = 0; for (const ch of who) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
      x.fillStyle = TINTS[h % TINTS.length]; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#ffffff'; x.font = F(Math.round(r * 1.05), 'bold'); x.textAlign = 'center'; x.fillText(who.charAt(0).toUpperCase(), cx, cy + r * 0.37); x.textAlign = 'left'; };
    const chip = (px, py, label, fill, ink) => { x.font = F(12, 'bold'); const w = x.measureText(label).width + 16; x.fillStyle = fill; rr(px, py, w, 20, 10); x.fill(); x.fillStyle = ink; x.fillText(label, px + 8, py + 14.5); return w; };

    /* ---- the page, its header, its tabs */
    x.fillStyle = '#edf0f3'; x.fillRect(0, 0, W, H);
    const hg = x.createLinearGradient(0, 0, W, 0); hg.addColorStop(0, '#162a2e'); hg.addColorStop(0.5, '#22404a'); hg.addColorStop(1, '#162a2e');
    x.fillStyle = hg; x.fillRect(0, 0, W, 66);
    /* its mark: a lotus bud in a ring, drawn (no real site's) */
    { const mx = FX0 + 22, my = 33; x.strokeStyle = '#f0cf7e'; x.lineWidth = 2; x.beginPath(); x.arc(mx, my, 19, 0, Math.PI * 2); x.stroke();
      x.fillStyle = '#f0cf7e'; for (const a of [-0.55, 0, 0.55]) { x.save(); x.translate(mx, my + 9); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-7, -11, 0, -21); x.quadraticCurveTo(7, -11, 0, 0); x.fill(); x.restore(); } }
    x.fillStyle = '#f3d68e'; x.font = SERIF(27, 'bold'); x.fillText(Wd.forumName || '', FX0 + 52, 33);
    x.fillStyle = '#a8c2bf'; x.font = F(13); x.fillText(Wd.forumSub || '', FX0 + 53, 52);
    /* a search field, and who is signed in */
    x.fillStyle = 'rgba(255,255,255,0.12)'; rr(FX1 - 210, 19, 158, 28, 14); x.fill();
    x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 1.8; x.beginPath(); x.arc(FX1 - 192, 32, 5.5, 0, Math.PI * 2); x.moveTo(FX1 - 188, 36); x.lineTo(FX1 - 184, 40); x.stroke();
    face(FX1 - 18, 33, 15, 'newshop_sg');
    x.fillStyle = '#12232a'; x.fillRect(0, 66, W, 38);
    { let tx = FX0; x.font = F(15, 'bold');
      String(Wd.forumTabs || '').split('|').forEach((tab, i) => { const w = x.measureText(tab).width, on = i === 1;
        x.fillStyle = on ? '#f3d68e' : '#9db3b6'; x.fillText(tab, tx, 91); if (on) { x.fillStyle = '#f3d68e'; x.fillRect(tx, 100, w, 3); } tx += w + 30; }); }
    /* the page loading (a bar under the tabs) */
    if ((o.load || 0) > 0) { x.fillStyle = GOLD; x.fillRect(0, 104, W * c01(o.load) * 0.92, 3); }

    /* ---- the gutters: what a wide screen has room for (a phone's crop does not reach them) */
    { card(16, 122, 160, 236); x.fillStyle = DIM; x.font = F(12, 'bold'); x.fillText('BOARDS', 30, 146);
      String(Wd.forumBoards || '').split('|').forEach((b, i) => { const by = 158 + i * 32, on = b === (Wd.forumBoard || '');
        if (on) { x.fillStyle = '#eaf2f1'; rr(22, by, 148, 27, 6); x.fill(); x.fillStyle = '#2a6a62'; x.fillRect(22, by + 4, 3, 19); }
        x.fillStyle = TINTS[(i * 3 + 1) % TINTS.length]; rr(32, by + 7, 13, 13, 3); x.fill();
        x.fillStyle = on ? TEAL : '#44515e'; x.font = F(13, on ? 'bold' : ''); let lb = b; while (lb.length > 3 && x.measureText(lb).width > 112) lb = lb.slice(0, -2) + '…'; x.fillText(lb, 53, by + 18.5); });
      /* the lineage chart: a teacher and his students, boxes and lines, no names that could be read */
      const lx = FX1 + 16, lw = W - lx - 16; card(lx, 122, lw, 250); x.fillStyle = DIM; x.font = F(12, 'bold'); x.fillText('LINEAGE', lx + 14, 146);
      const cx0 = lx + lw / 2, nd = [[0, 176], [-38, 232], [38, 232], [-56, 288], [-18, 288], [40, 288], [-18, 342]];
      x.strokeStyle = '#8fada6'; x.lineWidth = 1.6;
      for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [4, 6]]) { x.beginPath(); x.moveTo(cx0 + nd[a][0], nd[a][1]); x.lineTo(cx0 + nd[b][0], nd[b][1]); x.stroke(); }
      nd.forEach(([dx, y], i) => { x.fillStyle = i ? '#e6eeeb' : '#f5e6bd'; rr(cx0 + dx - 17, y - 11, 34, 22, 5); x.fill(); x.strokeStyle = i ? '#8fada6' : '#c9a655'; x.stroke();
        x.fillStyle = i ? '#a7bcb6' : '#c9a655'; x.fillRect(cx0 + dx - 10, y - 2, 20, 4); });
      card(lx, 386, lw, 92); x.fillStyle = DIM; x.font = F(12, 'bold'); x.fillText('ONLINE', lx + 14, 410);
      ['kopi_uncle', 'Mdm Tan', 'boonchai88', 'old_hand'].forEach((w2, i) => { face(lx + 28 + i * 33, 444, 13, w2); x.fillStyle = '#39b36b'; x.beginPath(); x.arc(lx + 38 + i * 33, 454, 4, 0, Math.PI * 2); x.fill(); }); }

    const crumb = (tail) => { x.font = F(14); x.fillStyle = DIM; let cx = FX0; const parts = ['Forums', Wd.forumBoard || ''].concat(tail ? [tail] : []);
      parts.forEach((p, i) => { const last = i === parts.length - 1; x.fillStyle = last ? INK : DIM; x.font = F(14, last ? 'bold' : ''); x.fillText(p, cx, 136); cx += x.measureText(p).width + 8;
        if (!last) { x.fillStyle = '#9aa6b2'; x.font = F(14); x.fillText('›', cx, 136); cx += 15; } }); };
    const button = (px, py, w, h, label, fill, ink) => { x.fillStyle = fill; rr(px, py, w, h, 8); x.fill(); x.fillStyle = ink; x.font = F(15, 'bold'); x.textAlign = 'center'; x.fillText(label, px + w / 2, py + h / 2 + 5.5); x.textAlign = 'left'; };
    const pointer = (cx, cy, click) => {
      if ((click || 0) > 0 && click < 1) { x.strokeStyle = `rgba(217,164,65,${(0.85 * (1 - click)).toFixed(3)})`; x.lineWidth = 3; x.beginPath(); x.arc(cx + 2, cy + 2, 8 + 20 * click, 0, Math.PI * 2); x.stroke(); }
      x.fillStyle = '#16181c'; x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.lineJoin = 'round';
      x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy + 25); x.lineTo(cx + 6.5, cy + 19); x.lineTo(cx + 11.5, cy + 30); x.lineTo(cx + 16, cy + 28); x.lineTo(cx + 11, cy + 17.5); x.lineTo(cx + 19.5, cy + 17.5); x.closePath(); x.stroke(); x.fill(); };
    const mode = o.mode || 'list';

    if (mode === 'compose') {
      const title = Wd.postTitle || '', body = Wd.postBody || '', n = o.chars || 0, car = o.caret && !o.post ? '|' : '';
      const tT = title.slice(0, Math.min(n, title.length)), tB = body.slice(0, Math.max(0, n - title.length));
      crumb('New thread');
      card(FX0, 152, CW, 470);
      x.fillStyle = INK; x.font = SERIF(24, 'bold'); x.fillText('Start a new thread', FX0 + 24, 194);
      x.fillStyle = DIM; x.font = F(13, 'bold'); x.fillText('TITLE', FX0 + 24, 228); x.fillText('MESSAGE', FX0 + 24, 310);
      const field = (py, h, live) => { x.fillStyle = '#f7f9fb'; rr(FX0 + 24, py, CW - 48, h, 7); x.fill(); x.strokeStyle = live ? '#7fa8d8' : LINE; x.lineWidth = live ? 2 : 1.5; x.stroke(); };
      field(238, 48, n < title.length); field(320, 216, n >= title.length && !o.post);
      x.fillStyle = INK; x.font = F(21, 'bold'); x.fillText(tT + (n < title.length ? car : ''), FX0 + 38, 269);
      x.font = F(20); para(tB + (n >= title.length ? car : ''), FX0 + 38, 354, CW - 80, 30, 6);
      face(FX0 + 42, 580, 16, 'newshop_sg'); x.fillStyle = DIM; x.font = F(14); x.fillText('Posting as newshop_sg', FX0 + 68, 585);
      if (o.post) { button(FX1 - 158, 560, 134, 42, 'Posted', '#2f8a5a', '#ffffff');
        x.strokeStyle = '#ffffff'; x.lineWidth = 2.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(FX1 - 140, 581); x.lineTo(FX1 - 134, 587); x.lineTo(FX1 - 124, 575); x.stroke(); x.lineCap = 'butt'; }
      else button(FX1 - 158, 560, 134, 42, 'Post thread', GOLD, '#2a2110');
      return;
    }
    if (mode === 'thread') {
      crumb();
      const n = Math.max(0, Math.min(5, o.n || 0)), full = Math.floor(n + 1e-6);
      card(FX0, 152, CW, 150);
      x.fillStyle = INK; x.font = SERIF(25, 'bold'); x.fillText(Wd.postTitle || '', FX0 + 22, 190);
      face(FX0 + 38, 222, 15, 'newshop_sg'); x.fillStyle = INK; x.font = F(14, 'bold'); x.fillText('newshop_sg', FX0 + 62, 220);
      x.fillStyle = DIM; x.font = F(13); x.fillText('4 days ago', FX0 + 62, 237);
      x.fillStyle = '#2a3643'; x.font = F(19); para(Wd.postBody || '', FX0 + 22, 272, CW - 44, 27, 2);
      x.fillStyle = DIM; x.font = F(14, 'bold'); x.textAlign = 'right'; x.fillText(`${full} ${full === 1 ? 'reply' : 'replies'}`, FX1 - 4, 136); x.textAlign = 'left';
      const reps = ['reply1', 'reply2', 'reply3', 'reply4', 'reply5'].map(k => Wd[k] || ''), who = ['kopi_uncle', 'Mdm Tan', 'boonchai88', 'pradit_sg', 'old_hand'];
      for (let i = 0; i < 5; i++) { const k = c01(n - i); if (k <= 0) break;
        const y = 316 + i * 78 + 14 * (1 - k); x.globalAlpha = k; card(FX0, y, CW, 68, i === full && k < 1 ? '#fffbee' : '#ffffff');
        face(FX0 + 36, y + 34, 17, who[i]);
        x.fillStyle = TEAL; x.font = F(14, 'bold'); x.fillText(who[i], FX0 + 64, y + 26);
        x.fillStyle = '#2a3643'; x.font = F(18); let rp = reps[i]; while (rp.length > 8 && x.measureText(rp).width > CW - 88) rp = rp.slice(0, -2) + '…'; x.fillText(rp, FX0 + 64, y + 50); x.globalAlpha = 1; }
      return;
    }
    if (mode === 'post') {
      /* the thread opened: its own words (the chapter's last picture, so a phone's crop holds every line: the column) */
      crumb(); x.globalAlpha = o.fade == null ? 1 : c01(o.fade);
      card(FX0, 152, CW, 318, '#ffffff', '#e0c476', 2);
      chip(FX0 + 22, 168, 'WAI KRU', '#f6e7bd', '#7a5a12'); chip(FX0 + 104, 168, 'UDON THANI', '#e3eef0', '#2a5f66');
      x.fillStyle = INK; x.font = SERIF(25, 'bold'); const ty = para(Wd.threadNew || '', FX0 + 22, 222, CW - 44, 31, 2);
      face(FX0 + 38, ty + 8, 15, 'ton_udon'); x.fillStyle = INK; x.font = F(14, 'bold'); x.fillText('ton_udon', FX0 + 62, ty + 6);
      x.fillStyle = DIM; x.font = F(13); x.fillText(Wd.threadNewSub || '', FX0 + 62, ty + 23);
      x.fillStyle = '#263240'; x.font = F(18.5); para(Wd.threadNewBody || '', FX0 + 22, ty + 56, CW - 44, 26.5, 7);
      x.fillStyle = DIM; x.font = F(14, 'bold'); x.fillText('2 replies', FX0 + 4, 498);
      [['kopi_uncle', Wd.threadNewReply1], ['Mdm Tan', Wd.threadNewReply2]].forEach(([w2, s], i) => { const y = 510 + i * 70; card(FX0, y, CW, 60);
        face(FX0 + 34, y + 30, 16, w2); x.fillStyle = TEAL; x.font = F(14, 'bold'); x.fillText(w2, FX0 + 60, y + 24);
        x.fillStyle = '#2a3643'; x.font = F(17); x.fillText(s || '', FX0 + 60, y + 46); });
      x.fillStyle = '#f7f9fb'; rr(FX0, 656, CW - 110, 40, 8); x.fill(); x.strokeStyle = LINE; x.lineWidth = 1.5; x.stroke();
      x.fillStyle = '#9aa6b2'; x.font = F(15); x.fillText('Write a reply…', FX0 + 16, 681); button(FX1 - 98, 656, 98, 40, 'Reply', GOLD, '#2a2110');
      x.globalAlpha = 1;
      return;
    }
    /* ---- the list: the board's threads, read down; the new one arriving at the top (the rest moved down for it) */
    crumb();
    button(FX1 - 122, 116, 122, 30, 'New thread', GOLD, '#2a2110');
    const keys = ['thread1', 'thread2', 'thread3', 'thread4', 'thread2b', 'thread3b', 'thread5', 'thread6', 'thread7', 'thread8'];
    const rows = keys.map(k => Wd[k] || '').filter(Boolean);
    const who = ['old_hand', 'pradit_sg', 'Mdm Tan', 'lersi_fan', 'kopi_uncle', 'boonchai88', 'ton_udon', 'ah_seng', 'nong_may', 'first_timer'];
    const tags = [['PINNED', '#f6e7bd', '#7a5a12'], ['ACCOUNTS', '#e3eef0', '#2a5f66'], ['GUIDE', '#e6ecf8', '#33508a'], ['ACCOUNTS', '#e3eef0', '#2a5f66'], ['GUIDE', '#e6ecf8', '#33508a'],
                  ['WAI KRU', '#f6e7bd', '#7a5a12'], ['WAI KRU', '#f6e7bd', '#7a5a12'], ['TEMPLES', '#efe6f4', '#6a3f86'], ['PICTURES', '#e9f2e4', '#3f6a2a'], ['NEWCOMERS', '#f8e9e4', '#8a4a33']];
    const newK = c01(o.newK || 0), NEWH = 104, PITCH = 92, top = 158, hov = c01(o.hover || 0);
    x.save(); x.beginPath(); x.rect(0, 150, W, H - 150); x.clip();
    const y0 = top - (o.scroll || 0);
    if (newK > 0) {
      const yN = y0 - (NEWH + 8) * (1 - newK); x.globalAlpha = newK;
      card(FX0, yN, CW, NEWH, hov > 0 ? '#fff1c9' : '#fff7df', '#e0b84a', 2 + hov);
      face(FX0 + 36, yN + 40, 20, 'ton_udon');
      const cw2 = chip(FX0 + 68, yN + 12, 'NEW', '#d9532f', '#ffffff'); chip(FX0 + 74 + cw2, yN + 12, 'WAI KRU', '#f6e7bd', '#7a5a12');
      x.fillStyle = INK; x.font = F(19.5, 'bold'); const ly = para(Wd.threadNew || '', FX0 + 68, yN + 56, CW - 96, 24, 2);
      if (hov > 0.5) { x.fillStyle = INK; x.fillRect(FX0 + 68, yN + 59, Math.min(CW - 96, x.measureText(lines(Wd.threadNew || '', CW - 96, 2)[0] || '').width), 1.5); }
      x.fillStyle = DIM; x.font = F(13.5); x.fillText('ton_udon · ' + (Wd.threadNewSub || ''), FX0 + 68, Math.max(ly, yN + 80) + 8);
      x.globalAlpha = 1;
    }
    rows.forEach((t, i) => { const yy = y0 + (NEWH + 8) * newK + i * PITCH; if (yy > H || yy + 84 < 150) return;
      card(FX0, yy, CW, 84);
      face(FX0 + 36, yy + 42, 20, who[i % who.length]);
      x.fillStyle = INK; x.font = F(19.5, 'bold'); let tt = t; while (tt.length > 8 && x.measureText(tt).width > CW - 176) tt = tt.slice(0, -2) + '…'; x.fillText(tt, FX0 + 68, yy + 36);
      x.fillStyle = DIM; x.font = F(13.5); const meta = `${who[i % who.length]} · ${2 + i} days ago`; x.fillText(meta, FX0 + 68, yy + 60);
      const tg = tags[i % tags.length]; chip(FX0 + 80 + x.measureText(meta).width, yy + 45.5, tg[0], tg[1], tg[2]);
      x.fillStyle = INK; x.font = F(18, 'bold'); x.textAlign = 'center'; x.fillText(String(12 + i * 7), FX1 - 44, yy + 40);
      x.fillStyle = DIM; x.font = F(12); x.fillText('replies', FX1 - 44, yy + 58); x.textAlign = 'left'; });
    x.restore();
    /* the list's own scroll bar, at the column's edge */
    { const full = rows.length * PITCH + (NEWH + 8) * newK + 16, view = H - 150, k = Math.min(1, view / full), at = c01((o.scroll || 0) / Math.max(1, full - view));
      x.fillStyle = 'rgba(30,50,60,0.10)'; rr(FX1 + 5, 156, 5, view - 12, 2.5); x.fill();
      x.fillStyle = 'rgba(30,50,60,0.38)'; rr(FX1 + 5, 156 + (view - 12) * (1 - k) * at, 5, (view - 12) * k, 2.5); x.fill(); }
    /* his finger on the pad: the pointer where the film has it, and its click */
    if (o.cx != null) pointer(o.cx, o.cy, o.click);
  }
  /* HIS NOTEBOOK'S NEXT PAGE (the opening film), 1024 x 640: on its left leaf the last of what chapter 2's coda showed
     (his list of masters checked, as faint lines: its words are not read here); on its right leaf THE THREE QUESTIONS,
     in his own hand, each underlined as he asks it (k 0 to 1); `turn` 0 to 1 turns that leaf over to a blank one.
     Words drawn in the world are art (v14.5): they are the case file's three questions as a man writes them to himself */
  const BOOK_HAND3 = '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive';
  function drawQuestions(x, o = {}) {
    const Wd = 1024, H = 640, k = o.k || [0, 0, 0], turn = o.turn || 0, r = rng(5519);
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const leaf = () => { x.fillStyle = '#f8f4e8'; x.fillRect(0, 0, Wd, H); x.fillStyle = '#e8dcc0'; x.fillRect(Wd / 2 - 3, 0, 6, H);
      x.strokeStyle = 'rgba(90,120,170,0.25)'; x.lineWidth = 1.5; for (let y = 70; y < H; y += 42) { x.beginPath(); x.moveTo(20, y); x.lineTo(Wd / 2 - 20, y); x.moveTo(Wd / 2 + 20, y); x.lineTo(Wd - 20, y); x.stroke(); } };
    leaf();
    /* the left leaf: lines of writing, too faint and too small to be read */
    x.strokeStyle = 'rgba(28,42,106,0.28)'; x.lineWidth = 2.2;
    for (let i = 0; i < 9; i++) { const y = 104 + i * 42 + (i > 4 ? 42 : 0); let px = 44; x.beginPath(); while (px < 430 - r() * 120) { const w = 26 + r() * 54; x.moveTo(px, y + r() * 3); x.lineTo(px + w, y + r() * 3); px += w + 12; } x.stroke(); }
    const Q = [['Why am I so sensitive?'], ['Can any of it be used', 'to help others?'], ['How do I cultivate enough', 'to control it... and use it', 'at will?']];
    const x0 = Wd / 2 + 44, kt = turn < 0.5 ? 1 : 0;
    if (kt) { let y = 108;
      Q.forEach((L, qi) => { x.fillStyle = '#1c2a6a'; x.font = `bold 30px ${BOOK_HAND3}`; let wmax = 0;
        L.forEach((ln, li) => { x.fillText(ln, x0, y + li * 42); wmax = Math.max(wmax, x.measureText(ln).width); });
        const yb = y + (L.length - 1) * 42 + 12, kk = k[qi];
        if (kk > 0) { x.strokeStyle = 'rgba(160,34,34,0.9)'; x.lineWidth = 3.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(x0 - 4, yb + 1); x.quadraticCurveTo(x0 + wmax * kk * 0.5, yb + 5, x0 + wmax * kk, yb - 1); x.stroke(); x.lineCap = 'butt'; }
        y += L.length * 42 + 54; }); }
    /* the leaf turning: its edge sweeps from the right to the spine, a shadow before it; past the middle the new leaf is there */
    if (turn > 0 && turn < 1) { const ex = Wd - (Wd / 2 - 6) * turn * 1.0, sh = x.createLinearGradient(ex - 90, 0, ex, 0); sh.addColorStop(0, 'rgba(60,50,30,0)'); sh.addColorStop(1, 'rgba(60,50,30,0.34)');
      x.fillStyle = sh; x.fillRect(ex - 90, 0, 90, H); x.fillStyle = '#fbf8ee'; x.fillRect(ex, 0, Wd - ex, H); x.fillStyle = 'rgba(120,100,60,0.5)'; x.fillRect(ex, 0, 2, H); }
  }

  /* one candle flame: a teardrop, white-hot at its core and amber at its edge, a little blue at its foot; on black
     (it is added to the picture, and what is black adds nothing) */
  function makeFlame(THREE, cnv) {
    const [c, x] = cnv(64); x.fillStyle = '#000'; x.fillRect(0, 0, 64, 64);
    x.save(); x.beginPath(); x.moveTo(32, 2); x.bezierCurveTo(45, 22, 50, 40, 44, 52); x.bezierCurveTo(40, 62, 24, 62, 20, 52); x.bezierCurveTo(14, 40, 19, 22, 32, 2); x.closePath(); x.clip();
    const g = x.createRadialGradient(32, 46, 1, 32, 36, 30); g.addColorStop(0, 'rgb(255,250,228)'); g.addColorStop(0.28, 'rgb(255,216,124)'); g.addColorStop(0.62, 'rgb(240,128,36)'); g.addColorStop(1, 'rgb(90,24,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const b = x.createRadialGradient(32, 58, 0, 32, 58, 9); b.addColorStop(0, 'rgba(110,150,255,0.6)'); b.addColorStop(1, 'rgba(110,150,255,0)'); x.fillStyle = b; x.fillRect(18, 46, 28, 18);
    x.restore();
    return done(THREE, c, false);
  }

  /* ====================================================== THE FOUR ENDINGS (§4.5), EACH WITH THE CLOSE (§4.6)
     An ending's pictures are the stage's (y_stage.js FILMS.A to D, and closeFrame); here are its clock's one track, its
     fades and its cues, and the close's, which every ending shares. It ends on its black (the card lies over it). */
  function endingScene(c, api, k, cues) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, T = ENDT[k], C = CLOSE, t0 = T.close, total = t0 + C.end;
    step(0, () => stage.films.begin(k, c, api));
    tr(0, total, (kk, t) => stage.films.frame(k, t, api), rawK);
    cues(T);
    /* THE CLOSE: out of a short black, on his bai sri beside him */
    fade(t0 - 0.5, t0, 0, 1); fade(t0, t0 + 0.15, 1, 1); fade(t0 + 0.15, t0 + 0.9, 1, 0);
    sfx(t0 - 4.5, 'x3closemus', 0.39);         // the close's music comes in under the ending's last line, and carries it
    sfx(t0 + C.take + 0.7, 'x3baitake', 0.32);  // his bai sri taken up
    sfx(t0 + C.ph3z0, 'ph3z0', 1);             // "Yesterday you would not kneel to a man you did not know. Good. Keep that."
    sfx(t0 + C.ph3z1, 'ph3z1', 1);             // "It is not the flowers you give a teacher. It is your trust. Give that slowly."
    sfx(t0 + C.hands + 1.0, 'x3tone', 0.28);    // both his hands on the bowl: the held tone, low
    sfx(t0 + C.petals + 1.6, 'x3petals', 0.4); // a handful of petals, falling past his eyes
    /* (v26.8: the breath is no longer played here (Chad: "i dont think there is a need for the same minigame to be played
       a second time"); its moment is shown: his own light on him and his bai sri while his hands shake. The held tone
       of his teacher's hands on the bowl carries it, and lets go with the light. The close's music is two cues: one to
       his light, ending unresolved; one after it, that resolves) */
    sfxFade(t0 + C.glow - 1.4, t0 + C.glow - 0.05, 'x3closemus');
    sfxFade(t0 + C.q3z1 + 0.4, t0 + C.q3z1 + 2.2, 'x3tone');
    sfx(t0 + C.q3z1 - 0.3, 'x3lastmus', 0.45); // his light is letting go: the close's second cue, resolved
    sfx(t0 + C.q3z1, 'q3z1', 1);               // "Yesterday I watched people go where I could not follow. Today I opened the door a hand's width..."
    fade(t0 + C.give + 1.9, t0 + C.give + 2.2, 0, 1); fade(t0 + C.give + 2.2, t0 + C.give + 2.6, 1, 1); fade(t0 + C.give + 2.6, t0 + C.give + 3.1, 1, 0);   // he bows his head as it is taken from him
    sfx(t0 + C.give + 2.45, 'x3baiset', 0.4);  // set down on the table: the last of the Wai Kru
    sfx(t0 + C.ph3z2, 'ph3z2', 1);             // "Tomorrow we begin."
    sfx(t0 + C.q3K1, 'q3K1', 1);               // "For the first time in my life I had found the teacher who could guide me to the real answers..."
    fade(t0 + C.black, t0 + C.end - 0.2, 0, 1);
    sfxFade(t0 + C.black - 0.6, t0 + C.end - 0.05, 'x3lastmus');
    step(total, () => stage.films.end());
    c.endFade = 1; c.keep.view = true;
  }
  /* A · ACCEPT YOUR PATH (best) */
  function scAccept(c, s, api) {
    const { sfx, sfxFade, fade } = api;
    endingScene(c, api, 'A', (T) => {
      sfx(T.q3A0, 'q3A0', 1);                  // "Then teach me. I will walk it."
      sfx(T.long + 0.2, 'x3endA', 0.5);        // the ending's music: plain and warm, under the long moment he is looked at
      sfx(T.ph3A1, 'ph3A1', 1);                // "You say yes quickly. Yes to what?"
      sfx(T.q3A1, 'q3A1', 1);                  // "To hold it first. However many years. And then to use it for others. Not for myself."
      sfx(T.ph3A2, 'ph3A2', 1);                // "Good. Remember the order when it is slow. Slow is where people leave."
      sfx(T.bow + 0.9, 'x3kneel', 0.32);        // he bows, once
      sfx(T.tn3A1, 'tn3A1', 1);                // "New ones roll the mats, bro."
      fade(T.mats - 0.4, T.mats, 0, 1); fade(T.mats, T.mats + 0.12, 1, 1); fade(T.mats + 0.12, T.mats + 0.7, 1, 0);
      sfx(T.mats + 0.5, 'x3matroll', 0.32);     // mats being rolled; bare feet on turf
      sfx(T.q3A2, 'q3A2', 1);                  // "I had imagined something grander. My path began with other people's mats."
      sfx(T.q3A3 + 0.9, 'x3matset', 0.4);     // his mat laid on the stack
      sfx(T.q3A3, 'q3A3', 1);                  // "I did not mind. For once I knew what I was doing, and who I was doing it under."
      sfxFade(T.close - 2.0, T.close, 'x3endA');
    });
  }
  /* B · CHALLENGE THE PATH (bad) */
  function scChallenge(c, s, api) {
    const { sfx, sfxFade, fade } = api;
    endingScene(c, api, 'B', (T) => {
      sfx(T.q3B0, 'q3B0', 1);                  // "I sell amulets. I came into all of this for my business. I never asked for a path."
      sfx(T.ph3B1, 'ph3B1', 1);                // "Nobody asks."
      sfx(T.ph3B2, 'ph3B2', 1);                // "Tell me again how you came to this mat. Slowly."
      sfx(T.q3B1, 'q3B1', 1);                  // "A Sak Yant, for luck. Then another. A shop I kept going back to..."
      sfx(T.q3B1 + 0.6, 'x3endB', 0.57);       // the ending's music: spare, each step of his own named over it
      sfx(T.ph3B3, 'ph3B3', 1);                // "Who carried you?"
      sfxFade(T.silence - 0.4, T.silence + 2.2, 'x3endB');   // the music lets go into the long silence (the birds hold it; then the afternoon, the dusk: the ground's own sound to the close)
      /* (the long silence is held by the birds, and dusk by the crickets, on through the close: the beds, filmBeds) */
      sfx(T.q3B2, 'q3B2', 1);                  // "Nobody. I walked."
      fade(T.edge - 0.4, T.edge, 0, 1); fade(T.edge, T.edge + 0.15, 1, 1); fade(T.edge + 0.15, T.edge + 0.8, 1, 0);
      sfx(T.edge + 0.3, 'x3afternoon', 0.5);   // the afternoon: cicadas, a broom on the turf, people talking low
      sfx(T.q3B3, 'q3B3', 1);                  // "I sat there angry until the light went yellow. He never once looked my way."
      fade(T.dusk - 0.4, T.dusk, 0, 1); fade(T.dusk, T.dusk + 0.15, 1, 1); fade(T.dusk + 0.15, T.dusk + 0.9, 1, 0);
      sfxFade(T.dusk - 0.5, T.dusk + 0.3, 'x3afternoon');
      sfx(T.dusk + 0.9, 'x3bulbs', 0.35);      // a switch, and the string of bulbs humming on
      fade(T.back - 0.4, T.back, 0, 1); fade(T.back, T.back + 0.15, 1, 1); fade(T.back + 0.15, T.back + 0.8, 1, 0);
      sfx(T.back + 0.2, 'x3kneel', 0.32);       // he kneels in front of him again
      sfx(T.q3B4, 'q3B4', 1);                  // "All right. Teach me."
      sfx(T.ph3B4, 'ph3B4', 1);                // "A man who walked here can walk on."
      sfx(T.q3B5, 'q3B5', 1);                  // "I had not chosen the road. I had taken every step of it myself."
    });
  }
  /* C · ASK WHY (good) */
  function scWhy(c, s, api) {
    const { sfx, sfxFade } = api;
    endingScene(c, api, 'C', (T) => {
      sfx(T.q3C0, 'q3C0', 1);                  // "Why me? Of everyone in that shop, in that temple... why me?"
      sfx(T.ph3C1, 'ph3C1', 1);                // "Why me... that question has no floor. A man can fall in it his whole life."
      sfx(T.ph3C2, 'ph3C2', 1);                // "Ask a better one. For whom?"
      sfx(T.turn + 0.2, 'x3endC', 0.45);        // the ending's music: it opens as his head is turned
      sfx(T.turn + 0.6, 'x3waiting', 0.32);    // those who wait: a cough, a low word, sandals shifted on the turf
      sfx(T.q3C1, 'q3C1', 1);                  // "I had asked why it had happened to me. He turned my head and showed me who was waiting."
      sfx(T.ph3C3, 'ph3C3', 1);                // "What you have is for them. Not for you. One day. Not yet. First you hold it."
      sfx(T.q3C2, 'q3C2', 1);                  // "Then that is why."
      sfx(T.bow + 0.9, 'x3kneel', 0.32);        // he bows
      sfx(T.q3C3, 'q3C3', 1);                  // "Teach me."
      sfx(T.q3C4, 'q3C4', 1);                  // "I had asked why me. I was given something to do with it instead."
      sfxFade(T.close - 2.0, T.close, 'x3endC');
    });
  }
  /* D · ASK TO MAKE IT STOP (worst) */
  function scStop(c, s, api) {
    const { sfx, sfxFade, fade } = api;
    endingScene(c, api, 'D', (T) => {
      sfx(T.q3D0, 'q3D0', 1);                  // "Can you make it stop? I don't want a path. I want my life back."
      sfx(T.ph3D1, 'ph3D1', 1);                // "You are tired of it. I understand."
      sfx(T.ph3D2, 'ph3D2', 1);                // "I can teach you to close. I cannot take the door away."
      sfx(T.ph3D3, 'ph3D3', 1);                // "Close. And this time, stay."
      /* (his eyes close, and open on a plain world. v26.12: the dark is the stage's own, a sheet before the lens (SHUTV,
         c_zfx.js shutVisionAt), because the film's fade is drawn over the whole picture and would hide the lotus seen in it;
         the falling tone that was here, x3shut, is retired: Chad, "that sound effect is very strange") */
      sfx(T.shut + SHUTV.fold[1] - 0.35, 'x3fold', 0.5);   // the lotus folds shut: a soft shimmer that gathers in (its crest 0.35 s in, on the shut) and settles
      sfx(T.q3D1, 'q3D1', 1);                  // "For the first time in years, it was quiet."
      fade(T.sit - 0.4, T.sit, 0, 1); fade(T.sit, T.sit + 0.15, 1, 1); fade(T.sit + 0.15, T.sit + 0.9, 1, 0);
      sfx(T.sit - 0.5, 'x3sweep', 0.6);        // the ground cleared round him: a broom, mats, far voices, all of it flat (it leads the black by half a second: his line is left one second of true quiet, never more: a longer bare stretch reads as a fault, v21.30)
      sfx(T.chant + 0.3, 'x3chantfar', 0.5);   // the chanting, from the temple across the fields, on its loudspeakers (captioned)
      sfx(T.q3D2, 'q3D2', 1);                  // "The chanting came, and I waited for it to take me. Nothing. My hands were only my hands."
      sfx(T.q3D3, 'q3D3', 1);                  // "And then I understood what I had been afraid of all those years..."
      sfx(T.q3D3 + 1.5, 'x3endD', 0.4);        // the ending's music: it comes in as his eyes rise to the far bench
      sfxFade(T.back - 1.2, T.back + 0.4, 'x3chantfar');
      fade(T.back - 0.4, T.back, 0, 1); fade(T.back, T.back + 0.15, 1, 1); fade(T.back + 0.15, T.back + 0.8, 1, 0);
      sfx(T.back + 0.2, 'x3kneel', 0.32);       // he goes back, and kneels
      sfx(T.q3D4, 'q3D4', 1);                  // "If I can close it, I can carry it. Teach me the rest."
      sfx(T.ph3D4, 'ph3D4', 1);                // "Fear never closed it. You did."
      sfx(T.q3D5, 'q3D5', 1);                  // "I had asked him to take it away. He gave me the handle, and I found I could keep it."
      sfxFade(T.close - 2.0, T.close, 'x3endD');
    });
  }

  /* ====================================================== THE FILMS FROM PLAY (the plan's §4.1 P3, §4.2, §4.3 P7 and P8)
     Each film's pictures are the stage's (y_stage.js: stage.films); here are its clock's tracks, its fades and its cues. */

  /* THE OPENING FILM, THE QUESTIONS (§4.0): it begins on black and ends on black (the chapter's card comes up over
     it: v14.1), on the light and the spot play begins in */
  function introFilm(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, T = OPENT;
    c.keepFade = true; c.endFade = 1;
    step(0, () => stage.films.begin('open', c, api));
    tr(0, T.end, (k, t) => stage.films.frame('open', t, api), rawK);
    fade(0, T.o1, 1, 1); fade(T.o1, T.o1 + 1.5, 1, 0);
    sfx(0.4, 'x3openmus', 0.66);                 // the film's own cue, under all of it
    /* (the shop at night, its fridge and the street far off: a bed, filmBeds) */
    sfx(T.q3o1, 'q3o1', 1);                     // "For years I had been searching for the answers to the same questions."
    sfx(T.q3o1 + 1.0, 'x3keys', 0.32);           // typing it
    sfx(T.q3o1 + SECS['q3o1'] + 0.9, 'x3send', 0.4);   // sent
    sfx(T.o2 + 0.3, 'x3page', 0.32);             // his notebook drawn to him
    sfx(T.q3o2, 'q3o2', 1);                     // "Why was I so sensitive?"
    sfx(T.q3o2 + 0.5, 'x3pen', 0.35);           // the pen, under each as he asks it
    sfx(T.q3o3, 'q3o3', 1);                     // "Could any of it be used to help others?"
    sfx(T.q3o3 + 0.8, 'x3pen', 0.35);
    sfx(T.q3o4, 'q3o4', 1);                     // "How could I cultivate enough to control it — and eventually use it at will?"
    sfx(T.q3o4 + 1.2, 'x3pen', 0.35);
    sfx(T.q3o5, 'q3o5', 1);                     // "I had met many practitioners and many masters. Some gave me advice..."
    sfx(T.q3o5 + SECS['q3o5'] - 1.6, 'x3page', 0.36);    // the page turned to a blank one on its last sentence
    fade(T.o3 - 0.35, T.o3, 0, 1); fade(T.o3, T.o3 + 0.12, 1, 1); fade(T.o3 + 0.12, T.o3 + 0.6, 1, 0);
    sfx(T.o3 + 2.3, 'x3zip', 0.5);              // the zip: it is packed
    fade(T.o3 + 2.2, T.o3 + 2.4, 0, 1); fade(T.o3 + 2.4, T.o3 + 2.55, 1, 1); fade(T.o3 + 2.55, T.o3 + 2.9, 1, 0);
    fade(T.o4 - 1.3, T.o4 - 0.5, 0, 1); fade(T.o4 - 0.5, T.o4, 1, 1);
    sfx(T.o4 - 1.2, 'x3cabin', 0.34);            // under the black, an aircraft cabin's hum
    sfxFade(T.o4 + 0.2, T.o4 + 1.4, 'x3cabin'); //   ... gives way to morning birds (the bed itself: filmBeds)
    fade(T.o4, T.o4 + 1.5, 1, 0);
    /* (up, and the noise with it: the ground's own crowd and its music are the BEDS, brought up by filmBeds, so the film
       ends on play's own sound) */
    sfx(T.q3o6, 'q3o6', 1);                     // "I was attending a Wai Kru ceremony in Thailand where many masters and practitioners were present."
    fade(T.black, T.end - 0.2, 0, 1);
    sfxFade(T.black - 0.6, T.end - 0.05, 'x3openmus');
    step(T.end, () => stage.films.end());
  }

  /* THE NIGHT BETWEEN (§4.2): from play's picture (the check) to black; five pictures, each lifted out of a short black
     and let back into one (the day, the light and the ground change in those blacks: v16.1); it ENDS IN THE CLEAR on
     the very picture play begins the morning in (the same eye, heading and lens: v5.25), so nothing snaps and no
     black is spent between a picture and itself. One line in the photograph (the woman who counts it in), then no word
     until Ton's. */
  function betweenFilm(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, T = BETW;
    step(0, () => stage.films.begin('between', c, api));
    tr(0, T.end, (k, t) => stage.films.frame('between', t, api), rawK);
    /* (pushed in the order they happen: a seek applies every track it has passed in the order they were pushed) */
    fade(0, T.n1, 0, 1);
    [T.n1, T.n2, T.n3, T.n4, T.n5].forEach((m, i) => { if (i) fade(m - 0.4, m, 0, 1); fade(m, m + 0.12, 1, 1); fade(m + 0.12, m + 0.62, 1, 0); });
    sfx(0.2, 'x3nightmus', 0.5);                // the film's own cue: the day's noise falls away under it
    sfx(T.ds3p1, 'ds3p1', 1);                   // "Three, two, one!" (v26.8: Chad, 13 Nov)
    sfx(T.ds3p1 + 1.95, 'x3shutter', 1);        // the photograph is taken, as "one!" ends (its energy, 1.58 to 1.96 s)
    /* (the night: crickets, frogs, a far dog, through the room's shot, then first light's birds: the beds, filmBeds) */
    sfx(T.n5 + 0.5, 'x3cock', 0.25);            // first light: a cock, far off
    sfx(T.tn3n1, 'tn3n1', 1);                   // "Come. He is free now."
    sfxFade(T.tn3n1 + 0.4, T.end - 0.05, 'x3nightmus');
    step(T.end, () => stage.films.end());
  }

  /* THE TELLING (§4.3 P7): from play's own picture (he has bowed, and kneels) in the clear; it ends on a short black
     that the answers lift. Under each sentence, very low, the sound it remembers */
  function tellFilm(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, T = TELL;
    c.keepFade = true; c.endFade = 1;
    step(0, () => stage.films.begin('tell', c, api));
    tr(0, T.end, (k, t) => stage.films.frame('tell', t, api), rawK);
    sfx(0.2, 'x3tellmus', 0.62);                 // the telling's own cue, low
    sfx(T.q3t1, 'q3t1', 1);                     // "Since I was a boy, I have been very sensitive. I feel things other people cannot feel."
    sfx(T.q3t1 + 1.0, 'x3mem1', 0.2);           //   a void deck at night: a far lift, a burner's fire
    sfx(T.q3t2, 'q3t2', 1);                     // "When I hear chanting, my body moves by itself, and I cannot control it."
    sfx(T.q3t2 + 0.9, 'x3mem2', 0.2);           //   monks chanting, far (wordless here: a hum of it)
    sfx(T.q3t3, 'q3t3', 1);                     // "When I hold an amulet, I can feel its energy. Every amulet feels different."
    sfx(T.q3t3 + 1.4, 'x3mem4', 0.22);          //   a cold breath of air; glass counters ticking (the amulet shop)
    sfx(T.q3t4, 'q3t4', 1);                     // "And I once kept three kumanthong, and opened my body to them."
    sfx(T.q3t4 + 0.9, 'x3mem5', 0.2);           //   a music box, three notes, slow
    sfx(T.q3t8, 'q3t8', 1);                     // "He listened."
    fade(T.black, T.end - 0.1, 0, 1);
    sfxFade(T.black - 0.5, T.end, 'x3tellmus');
    step(T.end, () => stage.films.end());
  }
  /* THE ANSWERS (§4.3 P8): out of the telling's black (or, the telling skipped, out of play: the film's first fade is
     then a blink); his eyes close once before the teaching; it ends in the clear on play's own picture */
  function answersFilm(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, T = ANSW;
    step(0, () => stage.films.begin('answers', c, api));
    tr(0, T.end, (k, t) => stage.films.frame('answers', t, api), rawK);
    fade(0, 0.25, 1, 1); fade(0.25, 1.5, 1, 0);
    sfx(0.3, 'x3answmus', 0.4);                 // the answers' own cue
    sfx(T.q3a1, 'q3a1', 1);                     // "Then he said things that shocked me. He knew the answers to every question..."
    sfx(T.ph3n1, 'ph3n1', 1);                   // "Every person is born carrying something from past lives. Different people bring different things, and different baramee."
    sfx(T.ph3n2, 'ph3n2', 1);                   // "You brought yours with you. You were born with a gift, and with a mission."
    sfx(T.ph3n3, 'ph3n3', 1);                   // "But sensitivity alone is not enough. Without control, it will overwhelm you, and it will hurt you. You opened your body to the kumanthong..."
    fade(T.blink, T.blink + 0.2, 0, 1); fade(T.blink + 0.2, T.blink + 0.46, 1, 1); fade(T.blink + 0.46, T.blink + 0.85, 1, 0);   // his eyes close a moment, and open
    sfx(T.blink + 0.1, 'x3bell', 0.25);          // one small bell, far, under his closed eyes
    sfx(T.ph3n4, 'ph3n4', 1);                   // "So first, you learn control. To open when you choose, and to close when you choose."
    sfx(T.ph3n4 + 2.2, 'x3tone', 0.25);         //   the gold rises on him: the held tone, low
    sfxFade(T.ph3n4 + SECS['ph3n4'] + 0.9, T.end, 'x3answmus'); sfxFade(T.ph3n4 + SECS['ph3n4'] - 0.4, T.ph3n4 + SECS['ph3n4'] + 2.6, 'x3tone');
    step(T.end, () => stage.films.end());
  }

  /* THE FESTIVAL (§4.1 P3): it begins on play's own picture (he kneels at his place) and ends on its black, which the
     line at Grandmaster Pho's bench lifts */
  function festivalFilm(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, T = FEST;
    c.keepFade = true; c.endFade = 1;
    step(0, () => stage.films.begin('festival', c, api));
    tr(0, T.end, (k, t) => stage.films.frame('festival', t, api), rawK);
    sfx(0.05, 'x3dancemus', 0.55);              // the music changes: the dance's own piece, over the loudspeakers
    sfx(T.tn3d1, 'tn3d1', 1);                  // "For the Thevadas. To show respect."
    sfx(T.q3m0, 'q3m0', 1);                    // "I knew those hands. Mine had moved like that, by themselves."
    fade(T.cut, T.cut + 0.45, 0, 1); fade(T.cut + 0.45, T.cut + 0.8, 1, 1); fade(T.cut + 0.8, T.masters + 0.1, 1, 0);
    sfxFade(T.cut - 0.6, T.cut + 0.7, 'x3dancemus');
    /* (the festival's own music again, and the ground's noise: the beds, filmBeds) */
    /* (v26.12, Chad, 14 Nov 2026: "add a soft chanting voice to the brown lersi as he touches the bai sri, that the player
       cannot really hear", and "add a soft chanting sound to the lersi who is making him trance. Soft enough that the
       player cannot really hear what is being chanted": each hermit murmurs while his hands work, a murmur with no word
       a transcriber can hear, under the ground's music and crowd, and under the line through the voice's duck) */
    sfx(T.masters + 0.45, 'x3chantb', 0.32);    // the hermit in brown, as his hands come onto her bai sri
    sfxFade(T.pet - 0.2, T.pet + 0.45, 'x3chantb');   //   and gone as they leave it for the petals
    sfx(T.q3m1, 'q3m1', 1);                    // "One by one they went up with their bai sri..."
    sfx(T.man + 0.05, 'x3chanty', 0.32);        // the hermit in the yellow shawl, his hand held out over the man
    sfxFade(T.sweep - 0.8, T.sweep + 0.1, 'x3chanty');
    sfx(T.cry, 'x3cry', 0.55);                 // the man in trance cries out: a gasp, then a long cry (wordless)
    sfx(T.throw, 'x3petals', 0.4);             // the hermit's handful, falling on her
    sfx(T.man + 1.0, 'x3trance', 0.45);        // the man whose arms rise: a low voiced breath (wordless)
    sfx(T.pho - 0.05, 'x3tone', 0.32);          // the man in white: one held tone and a bell, on the cut to him
    sfx(T.pho + 0.6, 'x3sightmus', 0.7);      // and his own music, under the three sentences that name him
    sfx(T.throw2, 'x3petals', 0.36);            // his own handful
    sfx(T.q3w1, 'q3w1', 1);                    // "Only one person caught my attention."
    sfx(T.q3w2, 'q3w2', 1);                    // "He was dressed in white and carried the presence of a true master."
    sfx(T.q3w3, 'q3w3', 1);                    // "That person was Grandmaster Pho, and something inside me knew..."
    fade(T.black, T.end - 0.15, 0, 1);
    sfxFade(T.black - 0.4, T.end - 0.05, 'x3tone'); sfxFade(T.black - 0.5, T.end - 0.05, 'x3sightmus');
    step(T.end, () => stage.films.end());
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c3 = Object.assign(DATA, {
    build,
    intro: introFilm,
    scenes: [scAccept, scChallenge, scWhy, scStop],
    films: { festival: festivalFilm, between: betweenFilm, tell: tellFilm, answers: answersFilm }
  });
})();
