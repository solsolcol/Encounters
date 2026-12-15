/* Episode 5 · Chapter 4 · "The Thing In The Tree"
   ---------------------------------------------------------------------------
   THE FOURTH CHAPTER OF CASE FILE 5, "The Signal And The Translator": S1·19, case seven, TEN YEARS into his cultivation.
   An outing with the devotees, around ten of them; after dinner at Changi Village someone suggests walking to the outside
   of Old Changi Hospital. They keep to the public road. He leads from the front; his mouth begins chanting on its own and
   he blows forward where the dark is heavy: "Chant. Blow. Keep moving." On the way back one devotee stops under a large
   tree, stares up into it and says it out loud: "eh, there is something sitting on the tree". "Don't look, just walk."
   The next morning that devotee has a high fever; holy water, and a doctor.

   THIS FILE IS GENERATED (masters/v32.0/assemble.py, from masters/v32.0/parts/*.js and the script,
   masters/v32.0/script/lines.json): edit the parts and the script and assemble again, never this file.
   docs/V32.0-E5C4-PLAN.md is the design (its 0 Chad's words, the contract; its 4 the creative direction; its 5 the
   storytelling direction; its 8 the story beat by beat and every line; its 9 the two games; its 10 the decision; its 11
   the four endings; its 12 the lesson card; its 13 the films; its 14 the sound); docs/V32.0-E5C4-BUILD.md is where the
   build stands (read it first).

   CHAD'S DIRECTION (14 Dec 2026, the plan's R2 and R4, his five taps): "Build it, show me when whole"; the four answers
   kept; the walk back's game KEEP THEM WALKING; the lesson card AMANASIKARA (MN 20); two new men, Jason and Ryan.

   THE THREE LAWS (the plan's 4.2; every scene, shot, sound and rule of play obeys them):
     1 THE GAME NEVER LOOKS EITHER. What is in the tree is never a figure on screen, never a face, never named. It is its
       shadow on the road, six tenths of a second of something dark behind leaves in one ending, and a patch Spirit Vision
       cannot make clear.
     2 IT DOES NOTHING. Nothing attacks anyone. Every harm in the chapter comes from people looking, pointing, calling
       out and running.
     3 WARM, THEN DARK, THEN MORNING. The village's light and noise; the road; full morning sun.

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain; nor a person of the place): nobody in
   any ending is angry with him or with Ryan; Jason is curious, never mocked for it; the old hospital is a real place
   seen from the public road only, its popular ghost stories never told as fact (docs/research/V32.0-CHANGI.md).
   WHAT COMES THROUGH HIM is a chant in his own voice that he does not choose, never captioned (its words are not his to
   tell), and a breath, gold when he blows (his word for the last chapter's, R24 there). Grandmaster Pho is not in this
   chapter.

   EVERY ENDING STOPS THE NEXT DAY, at his door or on his balcony: nothing of what the practice becomes is shown. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     The looks of the plan's 4.4, each the sky, the fog and the three global lights; the places' own light is painted
     (b_world.js: the lamps' pools, the tubes, the signs). WARM, THEN DARK, THEN MORNING (Law 3): the hawker centre's
     tubes and the car park's lamps; a road of sodium lamps thirty metres apart with real dark between them; darker
     under the tree; darkest at the hill's foot, the sky lit from below; then his flat in full morning sun */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* THE VILLAGE'S EDGE at twenty to ten: the hawker centre's white tubes behind them, warm lamps over the car park */
  const VILLAGE = sky({
    stops: [[0.00, '#3a3038'], [0.44, '#3e3440'], [0.50, '#5c4a4c'], [0.53, '#4a4048'], [0.60, '#2e2c40'], [0.80, '#1a1e34'], [1.00, '#0e1226']],
    bg: 0x181a26, fog: [0x24212a, 0.008],
    hemi: [0xfff0d8, 0x3a3430, 0.66], key: [0xffe6c0, 0.5, -1.2, 3.0, 2.4], fill: [0x7a88b0, 0.22],
    vmHemi: [0xfff0d8, 0x3a3430, 0.66], vmKey: [0xffe6c0, 0.44] });
  /* THE ROAD: sodium lamps far apart, the dark between them real; what the torch finds is all there is */
  const ROAD = sky({
    stops: [[0.00, '#2a2630'], [0.44, '#2c2834'], [0.50, '#40363c'], [0.53, '#34303a'], [0.60, '#222232'], [0.80, '#14182a'], [1.00, '#0a0e1e']],
    bg: 0x0c0d13, fog: [0x121116, 0.015],
    hemi: [0xb8a890, 0x1c1a18, 0.27], key: [0xffa858, 0.2, 1.4, 3.2, 0.6], fill: [0x4a5878, 0.12],
    vmHemi: [0xb8a890, 0x1c1a18, 0.27], vmKey: [0xffa858, 0.18] });
  /* UNDER THE TREE: the crown shuts the sky out; the one lamp's light comes in low from the side */
  const TREE = sky({
    stops: [[0.00, '#201e28'], [0.44, '#22202a'], [0.50, '#2e2a30'], [0.53, '#27252e'], [0.60, '#1a1a28'], [0.80, '#101322'], [1.00, '#080b18']],
    bg: 0x08090d, fog: [0x0c0c10, 0.021],
    hemi: [0xa89880, 0x141312, 0.19], key: [0xff9c48, 0.16, 2.4, 1.6, -1.0], fill: [0x3e4a66, 0.08],
    vmHemi: [0xa89880, 0x141312, 0.19], vmKey: [0xff9c48, 0.14] });
  /* THE HILL'S FOOT: no lamp of its own; the slope black, the sky over the hill lit from below by the airport */
  const HILL = sky({
    stops: [[0.00, '#2c2a36'], [0.44, '#2e2c3a'], [0.50, '#463c44'], [0.53, '#383440'], [0.60, '#242436'], [0.80, '#14182c'], [1.00, '#0a0e20']],
    bg: 0x0a0b11, fog: [0x101014, 0.017],
    hemi: [0x9098b0, 0x161514, 0.2], key: [0x9aa4c4, 0.14, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.1],
    vmHemi: [0x9098b0, 0x161514, 0.2], vmKey: [0x9aa4c4, 0.12] });
  /* THE NEXT MORNING, his flat: full sun through the balcony, the first daylight of the chapter */
  const MORNING = sky({
    stops: [[0.00, '#f2e2c4'], [0.10, '#e6dcc8'], [0.30, '#bcd0e0'], [0.60, '#8eb4dc'], [1.00, '#5e94d0']],
    bg: 0xbcd0e0, fog: [0xd6e0e6, 0.0022],
    hemi: [0xfff6e6, 0x8a7a66, 0.98], key: [0xffe4b4, 1.0, 2.2, 2.6, 1.4], fill: [0xa8c0e0, 0.32],
    sun: 0.7,
    vmHemi: [0xfff6e6, 0x8a7a66, 0.98], vmKey: [0xffe4b4, 0.9] });
  const PRESETS = { VILLAGE, ROAD, TREE, HILL, MORNING };

  /* LINES BEGIN: written by masters/v32.0/assemble.py from masters/v32.0/script/lines.json (edit that file and
     assemble again: never this block). EVERY LINE THE CHAPTER SPEAKS: its length, its speaker, its place, its words. */
  /* every line's length. PROVISIONAL unless its row in lines.json carries a measured `secs`: a provisional length is
     the line's words / 2.3 a second (a chant's at its own pace), and is REPLACED by the take's measured length when the
     line is voiced (the queue books its window by it and every film's times are built from it, so a measured take moves
     what follows it: v5.15). The names are QUOTED on purpose: build.py gives a sound to a chapter's own pack only when the
     chapter names it in quotes (v21.1). */
  const SECS = {      // 265 of 351 MEASURED from their takes; the other 86 PROVISIONAL (words / 2.3 s)
    /* Master Zavier (the player) */
    'zv54o1': 4.57, 'zv54o2': 1.37, 'zv54o3': 3.53, 'zv54o4': 7.77, 'zv54i1': 3.21, 'zv54i2': 1.37, 'zv54i3': 7.05,
    'zv54i4': 2.41, 'zv54i5': 3.85, 'zv54i6': 3.61, 'zv54i7': 3.93, 'zv54i8': 8.09, 'zv54i9': 2.17, 'zv54i10': 1.85,
    'zv54f1': 2.57, 'zv54f2': 5.45, 'zv54f3': 3.93, 'zv54f4': 2.81, 'zv54b9': 5.29, 'zv54t1': 5.45, 'zv54A': 4.35,
    'zv54B': 5.65, 'zv54C': 5.22, 'zv54D': 5.22, 'zv54A1': 1.74, 'zv54A2': 2.17, 'zv54A3': 0.87, 'zv54A4': 9.13,
    'zv54A5': 5.65, 'zv54A6': 5.65, 'zv54A7': 3.04, 'zv54A8': 5.65, 'zv54A9': 7.83, 'zv54A10': 0.87,
    'zv54A11': 2.61, 'zv54A12': 6.09, 'zv54A13': 10.43, 'zv54A14': 7.39, 'zv54B1': 2.61, 'zv54B2': 3.04,
    'zv54B3': 6.96, 'zv54B4': 3.48, 'zv54B5': 1.3, 'zv54B6': 6.09, 'zv54B7': 8.26, 'zv54B8': 15.22, 'zv54B9': 2.17,
    'zv54B10': 3.48, 'zv54C1': 2.17, 'zv54C2': 0.87, 'zv54C3': 3.91, 'zv54C4': 7.83, 'zv54C5': 10.87,
    'zv54C6': 3.04, 'zv54C7': 14.78, 'zv54C8': 6.09, 'zv54C9': 9.13, 'zv54D1': 5.22, 'zv54D2': 2.17, 'zv54D3': 8.26,
    'zv54D4': 3.04, 'zv54D5': 2.17, 'zv54D6': 8.26, 'zv54D7': 8.26, 'zv54D8': 9.13, 'zv54D9': 5.22, 'zv54g1': 4.25,
    'zv54g2': 3.77, 'zv54g3': 4.17, 'zv54g4': 2.25, 'zv54g5': 5.37, 'zv54g6': 5.29, 'zv54g7': 3.93, 'zv54g8': 2.89,
    'zv54g9': 1.29, 'zv54g10': 1.69, 'zv54g11': 2.33, 'zv54g12': 1.61, 'zv54g13': 1.91, 'zv54g14': 2.33,
    'zv54g15': 3.13, 'zv54g16': 1.93, 'zv54g17': 0.97, 'zv54g18': 2.09, 'zv54g19': 0.97, 'zv54g20': 1.09,
    'zv54g21': 1.21, 'zv54g22': 0.73, 'zv54g23': 1.77, 'zv54g24': 1.37, 'zv54g25': 1.77, 'zv54g26': 1.05,
    'zv54g27': 1.29, 'zv54g28': 1.51, 'zv54g29': 1.53, 'zv54g30': 2.41, 'zv54g31': 2.17, 'zv54g32': 2.33,
    'zv54g33': 2.73, 'zv54g34': 1.29, 'zv54g35': 1.53, 'zv54g36': 1.93, 'zv54g37': 1.77, 'zv54g38': 1.93,
    'zv54g39': 2.41, 'zv54g40': 2.09, 'zv54g41': 1.43, 'zv54g42': 2.33, 'zv54g43': 1.85, 'zv54g44': 3.29,
    'zv54g45': 2.73, 'zv54g46': 1.13, 'zv54g47': 3.37, 'zv54g48': 2.49, 'zv54g49': 2.81, 'zv54g50': 2.73,
    'zv54g51': 2.41, 'zv54g52': 2.25, 'zv54g53': 1.21, 'zv54g54': 1.29, 'zv54g55': 2.09, 'zv54g56': 2.49,
    'zv54g57': 2.81, 'zv54g58': 1.85, 'zv54g59': 2.61, 'zv54g60': 3.05, 'zv54g61': 2.89, 'zv54g62': 2.89,
    'zv54g63': 2.09, 'zv54g64': 3.45, 'zv54g65': 2.81, 'zv54g66': 2.81, 'zv54g67': 2.57, 'zv54g68': 2.01,
    'zv54g69': 2.17, 'zv54g70': 2.89, 'zv54g71': 1.85, 'zv54g72': 1.61, 'zv54g73': 1.84, 'zv54g74': 2.89,
    'zv54g75': 1.69, 'zv54g76': 2.89, 'zv54g77': 2.81, 'zv54g78': 2.73, 'zv54g79': 3.21, 'zv54g80': 2.41,
    'zv54g81': 1.61, 'zv54g82': 1.45, 'zv54g83': 2.89, 'zv54g84': 3.21, 'zv54g85': 3.21, 'zv54g86': 3.37,
    'zv54g87': 2.81, 'zv54g88': 1.85, 'zv54g89': 2.33, 'zv54g90': 1.21, 'zv54g91': 4.41, 'zv54g92': 4.17,
    'zv54g93': 5.53, 'zv54g94': 4.01, 'zv54g95': 5.37, 'zv54g96': 3.69, 'zv54g97': 6.01, 'zv54g98': 5.37,
    'zv54g99': 4.81, 'zv54g100': 5.37, 'zv54x1': 2.65, 'zv54x2': 3.69, 'zv54x3': 1.13, 'zv54x4': 1.53,
    'zv54x5': 1.85, 'zv54x6': 1.45, 'zv54x7': 2.49, 'zv54x8': 2.57, 'zv54x9': 1.45, 'zv54x10': 2.97,
    'zv54x11': 2.65, 'zv54x12': 2.97, 'zv54x13': 1.53, 'zv54x14': 3.05, 'zv54u1': 1.69, 'zv54u2': 1.21,
    'zv54u3': 1.13, 'zv54u4': 2.09, 'zv54u5': 1.45, 'zv54u6': 0.81, 'zv54u7': 2.73, 'zv54u8': 2.25,
    /* Ryan */
    'ry54o1': 2.57, 'ry54o2': 1.67, 'ry54i1': 2.5, 'ry54t1': 3.26, 'ry54A1': 0.87, 'ry54A2': 2.17, 'ry54A3': 0.87,
    'ry54A4': 3.04, 'ry54A5': 1.3, 'ry54A6': 3.91, 'ry54A7': 1.3, 'ry54B1': 0.43, 'ry54C1': 3.48, 'ry54C2': 5.65,
    'ry54C3': 1.74, 'ry54C4': 0.87, 'ry54D1': 3.48, 'ry54D2': 1.74, 'ry54D3': 5.22, 'ry54x1': 3.61, 'ry54x2': 2.01,
    'ry54x3': 3.45, 'ry54x4': 2.23, 'ry54x5': 2.45, 'ry54x6': 2.08, 'ry54x7': 2.17, 'ry54x8': 3.47,
    /* Jason */
    'js54o1': 3.47, 'js54o2': 3.77, 'js54o3': 3.81, 'js54o4': 2.55, 'js54i1': 2.8, 'js54f1': 2.49, 'js54f2': 1.88,
    'js54f3': 1.63, 'js54A1': 2.61, 'js54B1': 0.87, 'js54C1': 1.3, 'js54C2': 3.04, 'js54D1': 1.3, 'js54D2': 3.04,
    'js54g1': 2.93, 'js54g2': 3.75, 'js54g3': 2.43, 'js54g4': 4.1, 'js54g5': 3, 'js54g6': 3.49, 'js54g7': 3.4,
    'js54g8': 3.06, 'js54x1': 2.67, 'js54x2': 2.61, 'js54c1': 1.35, 'js54c2': 1.74,
    /* Auntie Lily */
    'ly54o1': 4.84, 'ly54o2': 4.73, 'ly54o3': 7.05, 'ly54o4': 2.37, 'ly54i1': 1.93, 'ly54f1': 0.95, 'ly54A1': 1.3,
    'ly54A2': 6.52, 'ly54A3': 3.91, 'ly54B1': 2.17, 'ly54B2': 5.22, 'ly54C1': 0.87, 'ly54C2': 5.65, 'ly54D1': 3.04,
    'ly54D2': 1.3, 'ly54g1': 2.48, 'ly54g2': 3.07, 'ly54g3': 2.46, 'ly54g4': 3.12, 'ly54g5': 3.27, 'ly54g6': 2.75,
    'ly54g7': 3.33, 'ly54g8': 2.89, 'ly54x1': 2.23, 'ly54x2': 3.9, 'ly54c1': 1.47,
    /* Desmond */
    'ds54o1': 4.41, 'ds54o2': 2.46, 'ds54i1': 1.36, 'ds54i2': 3.21, 'ds54f1': 2.41, 'ds54A1': 3.48, 'ds54g1': 2.66,
    'ds54g2': 3.71, 'ds54g3': 2.68, 'ds54g4': 3.48, 'ds54g5': 2.47, 'ds54g6': 2.68, 'ds54g7': 3.54, 'ds54g8': 3.61,
    'ds54x1': 3, 'ds54x2': 2.12, 'ds54c1': 2.39,
    /* Uncle Benny */
    'bn54o1': 4.88, 'bn54i1': 2.27, 'bn54f1': 6.01, 'bn54B1': 2.61, 'bn54D1': 1.3, 'bn54g1': 3.85, 'bn54g2': 4.25,
    'bn54g3': 3.93, 'bn54g4': 4.41, 'bn54g5': 3.78, 'bn54g6': 3.85, 'bn54g7': 3.21, 'bn54g8': 2.32, 'bn54g9': 3.14,
    'bn54g10': 3.13, 'bn54g11': 3.14, 'bn54g12': 2.94, 'bn54x1': 2.47, 'bn54x2': 2.57, 'bn54c1': 1.21,
    'bn54c2': 0.91,
    /* Auntie Rose */
    'rs54o1': 3.45, 'rs54i1': 0.74, 'rs54i2': 2.81, 'rs54f1': 3.21, 'rs54B1': 2.61, 'rs54B2': 2.17, 'rs54B3': 3.91,
    'rs54C1': 1.74, 'rs54D1': 0.43, 'rs54g1': 2.93, 'rs54g2': 2.59, 'rs54g3': 3.59, 'rs54g4': 3.47, 'rs54g5': 2.27,
    'rs54g6': 3.7, 'rs54g7': 2.6, 'rs54g8': 4.13, 'rs54g9': 2.61, 'rs54g10': 3.07, 'rs54g11': 2.17, 'rs54g12': 3.2,
    'rs54x1': 2.23, 'rs54x2': 2.4, 'rs54c1': 1.09, 'rs54c2': 1.68,
    /* Mei Ling */
    'ml54o1': 2.15, 'ml54i1': 2.31, 'ml54f1': 3.06, 'ml54B1': 1.3, 'ml54C1': 2.61, 'ml54g1': 3.9, 'ml54g2': 2.42,
    'ml54g3': 2, 'ml54g4': 3.35, 'ml54g5': 2.07, 'ml54g6': 2.4, 'ml54g7': 2.05, 'ml54g8': 3.51, 'ml54g9': 2.49,
    'ml54g10': 2.9, 'ml54g11': 3.25, 'ml54g12': 2.44, 'ml54x1': 2.27, 'ml54x2': 2.82, 'ml54c1': 1.24,
    'ml54c2': 2.05
  };
  /* every line's words: key: [who, where in the chapter, the words exactly as said] */
  const LINES = {
    'zv54o1': ['zv', 'open', "Another outing with the devotees. Around ten of us that night."],
    'bn54o1': ['bn', 'open', "Wah. Every time queue so long, every time still worth it."],
    'rs54o1': ['rs', 'open', "You ate two plates. Of course worth it."],
    'ly54o1': ['ly', 'open', "Ryan, enough or not? So quiet, I thought you never eat."],
    'ry54o1': ['ry', 'open', "Enough, Auntie. Very full."],
    'ly54o2': ['ly', 'open', "Brother, this one my nephew. Ryan. First time follow us."],
    'zv54o2': ['zv', 'open', "Welcome, Ryan."],
    'js54o1': ['js', 'open', "Eh, not even ten o'clock. So early go home ah?"],
    'ml54o1': ['ml', 'open', "Then you want to do what?"],
    'js54o2': ['js', 'open', "Old Changi Hospital. Down the road only. Walk there, walk back."],
    'ds54o1': ['ds', 'open', "No. No, no. After that hotel? I'm not going."],
    'js54o3': ['js', 'open', "Outside only lah. Never go in. Just see see."],
    'ly54o3': ['ly', 'open', "Jason. Night time, don't anyhow go these places. Don't anyhow point, don't anyhow say."],
    'js54o4': ['js', 'open', "Auntie, Brother is here what."],
    'zv54o3': ['zv', 'open', "They were going to go, with me or without me."],
    'zv54o4': ['zv', 'open', "Okay. Outside only. Public road. Nobody goes past any fence. And all of you walk behind me."],
    'ds54o2': ['ds', 'open', "...I walk in the middle."],
    'ly54o4': ['ly', 'open', "Ryan. What are you looking at?"],
    'ry54o2': ['ry', 'open', "Nothing, Auntie."],
    'zv54i1': ['zv', 'in', "Before we go. Everybody wearing your amulet?"],
    'rs54i1': ['rs', 'in', "Got."],
    'ds54i1': ['ds', 'in', "Got, Brother."],
    'bn54i1': ['bn', 'in', "This time I bring."],
    'zv54i2': ['zv', 'in', "I led from the front."],
    'zv54i3': ['zv', 'in', "As we walked through the dark, the familiar thing happened again. My mouth began chanting on its own."],
    'ry54i1': ['ry', 'in', "Brother? You're saying something?"],
    'zv54i4': ['zv', 'in', "It's okay. Keep walking."],
    'ds54i2': ['ds', 'in', "That one is normal. Last time also like that."],
    'zv54i5': ['zv', 'in', "By then I had experienced it enough to recognise what was happening."],
    'zv54i6': ['zv', 'in', "It felt almost as though I was clearing the path ahead of the group."],
    'js54i1': ['js', 'in', "So quiet. Where got ghost."],
    'ly54i1': ['ly', 'in', "Jason. Mouth."],
    'ml54i1': ['ml', 'in', "Eh, the plane so low."],
    'zv54i7': ['zv', 'in', "Chant. Blow. Keep moving."],
    'rs54i2': ['rs', 'in', "Wah, suddenly so cold."],
    'zv54i8': ['zv', 'in', "It was heavier along this stretch than anywhere else. Nothing in me said to blow. So I kept walking."],
    'zv54i9': ['zv', 'in', "Don't. Keep walking."],
    'zv54i10': ['zv', 'in', "No. Not this one."],
    'js54f1': ['js', 'fence', "This one ah? Like that only?"],
    'rs54f1': ['rs', 'fence', "So dark. Cannot see anything."],
    'bn54f1': ['bn', 'fence', "Last time I came here for X-ray, you know. Army time. That time still a proper hospital."],
    'ml54f1': ['ml', 'fence', "'State property.' Cannot go in one."],
    'zv54f1': ['zv', 'fence', "We stop here. Nobody goes up."],
    'js54f2': ['js', 'fence', "Hello? Anybody home?"],
    'ly54f1': ['ly', 'fence', "Jason!"],
    'zv54f2': ['zv', 'fence', "Don't call out. We came, we saw the outside. Enough."],
    'zv54f3': ['zv', 'fence', "Nothing dramatic happened. But the atmosphere was heavy."],
    'js54f3': ['js', 'fence', "Nothing happen leh."],
    'ds54f1': ['ds', 'fence', "Nothing happen is good. Can go?"],
    'zv54f4': ['zv', 'fence', "We go back the same way. Stay together."],
    'zv54b9': ['zv', 'game', "I counted them into the light. Eight. Ryan was not there."],
    'ry54t1': ['ry', 'turn', "Eh, there is something sitting on the tree."],
    'zv54t1': ['zv', 'turn', "I knew that look. I had it once myself, as a recruit, on a night range."],
    'zv54A': ['zv', 'card', "I told him: don't look, just walk. And we left."],
    'zv54B': ['zv', 'card', "I stopped to help him, under the very thing he was staring at."],
    'zv54C': ['zv', 'card', "I asked him what he saw. Then everyone wanted to see it."],
    'zv54D': ['zv', 'card', "I told them it was nothing, and pointed ten torches at it."],
    'zv54A1': ['zv', 'endA', "Don't look. Just walk."],
    'ry54A1': ['ry', 'endA', "But it's—"],
    'zv54A2': ['zv', 'endA', "Ryan. Look at me. Walk."],
    'ds54A1': ['ds', 'endA', "Come, come. Don't see. I also don't see."],
    'js54A1': ['js', 'endA', "Brother. What was it? You saw?"],
    'zv54A3': ['zv', 'endA', "Walk first."],
    'zv54A4': ['zv', 'endA', "We did not approach it. We did not call out to it. We did not investigate. And most importantly, we left."],
    'ly54A1': ['ly', 'endA', "Ryan. You okay?"],
    'ry54A2': ['ry', 'endA', "Okay. A bit cold only."],
    'zv54A5': ['zv', 'endA', "Everybody go home. Drink something hot. Anything not right tonight, you call me."],
    'zv54A6': ['zv', 'endA', "The next morning that same devotee developed a high fever and contacted me."],
    'ly54A2': ['ly', 'endA', "Brother, sorry, so early. Whole night he burning. I gave him medicine, never come down."],
    'zv54A7': ['zv', 'endA', "Come in. Ryan, you seen a doctor?"],
    'ry54A3': ['ry', 'endA', "Not yet."],
    'zv54A8': ['zv', 'endA', "After this you go. Today. Fever never come down, you go back again."],
    'zv54A9': ['zv', 'endA', "I prepared holy water and bathed him with it, as part of the practice I had been taught."],
    'ry54A4': ['ry', 'endA', "Brother. Last night. I really saw something."],
    'zv54A10': ['zv', 'endA', "I know."],
    'ry54A5': ['ry', 'endA', "What was it?"],
    'zv54A11': ['zv', 'endA', "I don't know. I didn't look."],
    'ry54A6': ['ry', 'endA', "Then how you know to tell me don't look?"],
    'zv54A12': ['zv', 'endA', "The chanting. It comes when a place is heavy. That's all it tells me."],
    'ry54A7': ['ry', 'endA', "Thank you, Brother."],
    'ly54A3': ['ly', 'endA', "Thank you, Brother. Come, Ryan. We go see doctor."],
    'zv54A13': ['zv', 'endA', "Afterwards he recovered. Whether every physical symptom is spiritual should never be assumed. But the timing of it left a strong impression on me."],
    'zv54A14': ['zv', 'endA', "Sensitivity gives you the signal. Cultivation gives you the translator. Wisdom tells you how to use it."],
    'zv54B1': ['zv', 'endB', "Everybody stop. Stay where you are."],
    'ry54B1': ['ry', 'endB', "...Brother?"],
    'zv54B2': ['zv', 'endB', "It worked. He came back to himself."],
    'rs54B1': ['rs', 'endB', "What is it? What's up there?"],
    'ml54B1': ['ml', 'endB', "Got something ah?"],
    'js54B1': ['js', 'endB', "Where? Where?"],
    'zv54B3': ['zv', 'endB', "I was seeing to one of them. The other eight were standing under it, looking up."],
    'zv54B4': ['zv', 'endB', "Don't look up. Nobody look up. Walk. Now."],
    'rs54B2': ['rs', 'endB', "Tonight I cannot sleep already."],
    'bn54B1': ['bn', 'endB', "Brother, what was that just now?"],
    'zv54B5': ['zv', 'endB', "Go home first."],
    'ly54B1': ['ly', 'endB', "Brother. Whole night he burning."],
    'rs54B3': ['rs', 'endB', "I also. Headache, never sleep. I follow them come."],
    'zv54B6': ['zv', 'endB', "Come in, both of you. Seen a doctor? No? After this, you go. Both."],
    'ly54B2': ['ly', 'endB', "Brother, last night you already chanted for him what. Why still fever?"],
    'zv54B7': ['zv', 'endB', "Because I did it there. Under it, with everybody watching. I should have got all of you out first."],
    'zv54B8': ['zv', 'endB', "I was not wrong to help him. I was wrong to do it under that tree, with nine people standing round us. Next time we walk away first, and I see to the person after."],
    'zv54B9': ['zv', 'endB', "And most importantly, we left."],
    'zv54B10': ['zv', 'endB', "That night, we did not leave soon enough."],
    'zv54C1': ['zv', 'endC', "Ryan. What do you see?"],
    'ry54C1': ['ry', 'endC', "There. On the big branch. Like somebody sitting."],
    'js54C1': ['js', 'endC', "Where? Which branch?"],
    'ly54C1': ['ly', 'endC', "Jason, don't—"],
    'zv54C2': ['zv', 'endC', "Sitting how?"],
    'ry54C2': ['ry', 'endC', "Legs hanging down. Long. I don't know what. The head is like this."],
    'ry54C3': ['ry', 'endC', "It's looking at me."],
    'zv54C3': ['zv', 'endC', "Enough. Stop. Don't say anymore. Eyes down. Everybody walk."],
    'zv54C4': ['zv', 'endC', "I had asked him to describe it. With every word, all of them looked harder. So did I."],
    'js54C2': ['js', 'endC', "I didn't see anything. You all saw?"],
    'ml54C1': ['ml', 'endC', "I think I saw the legs."],
    'rs54C1': ['rs', 'endC', "I saw the hair."],
    'zv54C5': ['zv', 'endC', "Mei Ling and Auntie Rose had not seen anything. They had only heard Ryan. Now both of them could tell me what it looked like."],
    'ly54C2': ['ly', 'endC', "Whole night he keep saying 'it's looking at me'. I very scared, Brother."],
    'zv54C6': ['zv', 'endC', "Bring him in. Doctor after this. Today."],
    'zv54C7': ['zv', 'endC', "Ryan. Last night I asked you what you saw. I should not have asked. Next time you see something like that, you don't tell anybody what it looks like. Not even me. You walk."],
    'ry54C4': ['ry', 'endC', "Okay, Brother."],
    'zv54C8': ['zv', 'endC', "If you encounter something you cannot explain, you do not need to acknowledge it."],
    'zv54C9': ['zv', 'endC', "I had always known that about staring and pointing. I had not thought that asking a question was the same thing."],
    'zv54D1': ['zv', 'endD', "It's a tree. Everybody, torches. Shine up there and see for yourself."],
    'js54D1': ['js', 'endD', "See lah. Nothing."],
    'bn54D1': ['bn', 'endD', "Ya, nothing what."],
    'ry54D1': ['ry', 'endD', "Why you all cannot see? It's right there."],
    'ry54D2': ['ry', 'endD', "It's not sitting anymore."],
    'rs54D1': ['rs', 'endD', "Aaah!"],
    'zv54D2': ['zv', 'endD', "Torches down! Don't run! Walk!"],
    'js54D2': ['js', 'endD', "Uncle Benny! Come, come, I got you."],
    'zv54D3': ['zv', 'endD', "I told them it was nothing. I did not know that. I only wanted them to stop being afraid."],
    'ly54D1': ['ly', 'endD', "Brother. Why you ask them to shine?"],
    'zv54D4': ['zv', 'endD', "I wanted them not to be scared."],
    'ly54D2': ['ly', 'endD', "Now all scared."],
    'zv54D5': ['zv', 'endD', "Seen a doctor? Go today."],
    'zv54D6': ['zv', 'endD', "Four of them had a fever by morning. It took the whole day to see to all of them."],
    'ry54D3': ['ry', 'endD', "Brother. Is it my fault? I was the one who said it."],
    'zv54D7': ['zv', 'endD', "No. You only saw it. I was the one who told ten people to point their lights at it."],
    'zv54D8': ['zv', 'endD', "Don't stare. Don't point. Don't challenge it. Don't deliberately draw its attention. Respect what you understand, and respect what you don't."],
    'zv54D9': ['zv', 'endD', "I had treated it as nothing because I could not see it."],
    'zv54g1': ['zv', 'game', "A pocong. Still tied. Nobody untied it."],
    'zv54g2': ['zv', 'game', "Still in the burial cloth. Still not at rest."],
    'zv54g3': ['zv', 'game', "A soldier. No head. That uniform is from the war."],
    'zv54g4': ['zv', 'game', "No head, and still marching."],
    'zv54g5': ['zv', 'game', "That smell. Frangipani. She is near."],
    'zv54g6': ['zv', 'game', "White dress, long hair. The old folks call her pontianak."],
    'zv54g7': ['zv', 'game', "A woman in red. She only moves when I am not looking."],
    'zv54g8': ['zv', 'game', "People say a woman who dies in red comes back."],
    'zv54g9': ['zv', 'game', "Here it comes."],
    'zv54g10': ['zv', 'game', "It's coming for us."],
    'zv54g11': ['zv', 'game', "Steady. Now."],
    'zv54g12': ['zv', 'game', "This one is close."],
    'zv54g13': ['zv', 'game', "Don't let it reach them."],
    'zv54g14': ['zv', 'game', "Blow. Now."],
    'zv54g15': ['zv', 'game', "Careful. Careful."],
    'zv54g16': ['zv', 'game', "Quick, before it reaches us."],
    'zv54g17': ['zv', 'game', "Go."],
    'zv54g18': ['zv', 'game', "Go. You have no business with them."],
    'zv54g19': ['zv', 'game', "Not tonight."],
    'zv54g20': ['zv', 'game', "Move aside."],
    'zv54g21': ['zv', 'game', "Leave them alone."],
    'zv54g22': ['zv', 'game', "Go back."],
    'zv54g23': ['zv', 'game', "We are only passing through."],
    'zv54g24': ['zv', 'game', "Nothing for you here."],
    'zv54g25': ['zv', 'game', "Back to where you came from."],
    'zv54g26': ['zv', 'game', "Let us pass."],
    'zv54g27': ['zv', 'game', "That one felt it."],
    'zv54g28': ['zv', 'game', "Just in time."],
    'zv54g29': ['zv', 'game', "At the last second."],
    'zv54g30': ['zv', 'game', "So close. Good."],
    'zv54g31': ['zv', 'game', "Good. Keep going."],
    'zv54g32': ['zv', 'game', "Cold. It went right through me."],
    'zv54g33': ['zv', 'game', "My chest. So cold."],
    'zv54g34': ['zv', 'game', "It touched me."],
    'zv54g35': ['zv', 'game', "I was too slow."],
    'zv54g36': ['zv', 'game', "That one got through."],
    'zv54g37': ['zv', 'game', "I can't feel my fingers."],
    'zv54g38': ['zv', 'game', "Focus. Focus."],
    'zv54g39': ['zv', 'game', "I'm okay. Keep walking."],
    'zv54g40': ['zv', 'game', "Don't look. Just walk."],
    'zv54g41': ['zv', 'game', "Eyes on the road."],
    'zv54g42': ['zv', 'game', "Only my feet. Good."],
    'zv54g43': ['zv', 'game', "It can look all it wants."],
    'zv54g44': ['zv', 'game', "One step. Then the next one."],
    'zv54g45': ['zv', 'game', "Just the road. Only the road."],
    'zv54g46': ['zv', 'game', "It will pass."],
    'zv54g47': ['zv', 'game', "Keep chanting. Keep walking."],
    'zv54g48': ['zv', 'game', "Whatever you hear, keep walking."],
    'zv54g49': ['zv', 'game', "Stay close. Nobody stops."],
    'zv54g50': ['zv', 'game', "Torches down. On the path only."],
    'zv54g51': ['zv', 'game', "Hold on to the person in front of you."],
    'zv54g52': ['zv', 'game', "Don't run. Walk."],
    'zv54g53': ['zv', 'game', "Stay behind me."],
    'zv54g54': ['zv', 'game', "Nobody looks back."],
    'zv54g55': ['zv', 'game', "Follow the lamps. Keep moving."],
    'zv54g56': ['zv', 'game', "If you are scared, chant with me."],
    'zv54g57': ['zv', 'game', "Don't talk to it. Don't answer it."],
    'zv54g58': ['zv', 'game', "Keep your eyes on the ground."],
    'zv54g59': ['zv', 'game', "Good. Like that. Keep going."],
    'zv54g60': ['zv', 'game', "Mei Ling! Look at me, not at it!"],
    'zv54g61': ['zv', 'game', "Mei Ling, keep walking. Don't stop."],
    'zv54g62': ['zv', 'game', "Mei Ling. Mei Ling! Come."],
    'zv54g63': ['zv', 'game', "Uncle Benny! Don't stand there. Come."],
    'zv54g64': ['zv', 'game', "Uncle Benny, walk. One step."],
    'zv54g65': ['zv', 'game', "Uncle! Eyes down. Come to me."],
    'zv54g66': ['zv', 'game', "Auntie Rose! Don't look at it. Walk."],
    'zv54g67': ['zv', 'game', "Auntie Rose, hold somebody's hand. Come."],
    'zv54g68': ['zv', 'game', "Auntie! Stay with us."],
    'zv54g69': ['zv', 'game', "I have you. Walk."],
    'zv54g70': ['zv', 'game', "Good. You're with us. Walk."],
    'zv54g71': ['zv', 'game', "That's it. Slowly."],
    'zv54g72': ['zv', 'game', "Come. Next to me."],
    'zv54g73': ['zv', 'game', "Okay. Okay. Keep moving."],
    'zv54g74': ['zv', 'game', "My hands are shaking. Not now."],
    'zv54g75': ['zv', 'game', "My head is spinning."],
    'zv54g76': ['zv', 'game', "I need to breathe. Breathe."],
    'zv54g77': ['zv', 'game', "I can't take many more of those."],
    'zv54g78': ['zv', 'game', "Stay awake. Stay awake."],
    'zv54g79': ['zv', 'game', "They are losing it. I have to steady them."],
    'zv54g80': ['zv', 'game', "I can hear them crying behind me."],
    'zv54g81': ['zv', 'game', "They are slowing down."],
    'zv54g82': ['zv', 'game', "They can't take much more."],
    'zv54g83': ['zv', 'game', "Somebody is going to stop. I can feel it."],
    'zv54g84': ['zv', 'game', "No breath left. Eyes down."],
    'zv54g85': ['zv', 'game', "I need a moment. Eyes down."],
    'zv54g86': ['zv', 'game', "Nothing left in me. Wait."],
    'zv54g87': ['zv', 'game', "Everybody. Chant with me. Loud."],
    'zv54g88': ['zv', 'game', "Now. All together."],
    'zv54g89': ['zv', 'game', "Nothing there. Keep walking."],
    'zv54g90': ['zv', 'game', "Only the leaves."],
    'zv54g91': ['zv', 'game', "On the way in, nothing showed itself. Now they were coming out."],
    'zv54g92': ['zv', 'game', "I kept chanting. It was the only thing I knew to do."],
    'zv54g93': ['zv', 'game', "Those were the wrapped ones. People buried, and not at rest."],
    'zv54g94': ['zv', 'game', "I blew, and each one went. I did not ask where."],
    'zv54g95': ['zv', 'game', "Soldiers. They died here in the war. They are still on duty."],
    'zv54g96': ['zv', 'game', "No heads. And still they kept in step."],
    'zv54g97': ['zv', 'game', "The old folks say she waits by the banana trees. I did not want to find out more."],
    'zv54g98': ['zv', 'game', "Her cry was loud when she was far. When it went soft, she was beside us."],
    'zv54g99': ['zv', 'game', "Something in the big tree was looking at us. I kept my eyes down."],
    'zv54g100': ['zv', 'game', "The woman in red never came while I watched her. Only when I looked away."],
    'zv54x1': ['zv', 'tree', "Ryan. He is not hearing us."],
    'zv54x2': ['zv', 'tree', "Those threads. They go all the way up into the tree."],
    'zv54x3': ['zv', 'tree', "One gone."],
    'zv54x4': ['zv', 'tree', "Come back, Ryan."],
    'zv54x5': ['zv', 'tree', "Another one. Keep going."],
    'zv54x6': ['zv', 'tree', "It has him tighter."],
    'zv54x7': ['zv', 'tree', "He is going up on his toes."],
    'zv54x8': ['zv', 'tree', "It is looking. Eyes down."],
    'zv54x9': ['zv', 'tree', "Down. Don't look up."],
    'zv54x10': ['zv', 'tree', "It is not angry. It is only looking."],
    'zv54x11': ['zv', 'tree', "Its hair. It is coming down the tree."],
    'zv54x12': ['zv', 'tree', "It is on the ground. It is going for the others."],
    'zv54x13': ['zv', 'tree', "One got past me."],
    'zv54x14': ['zv', 'tree', "The woman in red. Beside him."],
    'js54g1': ['js', 'game', "Eh! Behind that tree! Something behind the tree!"],
    'js54g2': ['js', 'game', "Brother, in front. Got people standing under the lamp."],
    'js54g3': ['js', 'game', "On top! Something flew over us!"],
    'js54g4': ['js', 'game', "Okay. Okay. I believe already. Can we go faster?"],
    'js54g5': ['js', 'game', "I'm not filming. See? Phone in pocket."],
    'js54g6': ['js', 'game', "I take back what I said just now. I take back everything."],
    'js54g7': ['js', 'game', "Why I open my big mouth. Why."],
    'js54g8': ['js', 'game', "I see nothing leh. You all sure or not?"],
    'js54x1': ['js', 'tree', "Ryan! Eh, Ryan! Come back lah!"],
    'js54x2': ['js', 'tree', "Brother, what is that on him? What is that?"],
    'ly54g1': ['ly', 'game', "Brother! Behind us! Behind!"],
    'ly54g2': ['ly', 'game', "The drain! Something climbing out of the drain!"],
    'ly54g3': ['ly', 'game', "Who is that woman at the lamp?"],
    'ly54g4': ['ly', 'game', "Ryan, hold my hand. Don't let go."],
    'ly54g5': ['ly', 'game', "Namo Amituofo. Namo Amituofo."],
    'ly54g6': ['ly', 'game', "I told his mother I would look after him."],
    'ly54g7': ['ly', 'game', "Everybody stay together. Don't anyhow run."],
    'ly54g8': ['ly', 'game', "Jason, you better not say anything now."],
    'ly54x1': ['ly', 'tree', "Ryan! Boy, come back!"],
    'ly54x2': ['ly', 'tree', "Let me go to him. Brother, please. Let me go to him."],
    'ds54g1': ['ds', 'game', "Brother, across the road. Three of them."],
    'ds54g2': ['ds', 'game', "Under the lamp in front. Somebody is standing there."],
    'ds54g3': ['ds', 'game', "Soldiers! At the side, coming to us!"],
    'ds54g4': ['ds', 'game', "Same feeling as the hotel. Same feeling."],
    'ds54g5': ['ds', 'game', "Don't look, don't look, don't look."],
    'ds54g6': ['ds', 'game', "Brother knows what to do. Just follow him."],
    'ds54g7': ['ds', 'game', "I am holding my amulet so tight my hand hurts."],
    'ds54g8': ['ds', 'game', "This place is not right. I can feel it already."],
    'ds54x1': ['ds', 'tree', "He is not moving. Brother, he is not moving."],
    'ds54x2': ['ds', 'tree', "Nobody go near. Listen to Brother."],
    'bn54g1': ['bn', 'game', "Eh, what is that on the path? Who throw rubbish here?"],
    'bn54g2': ['bn', 'game', "In front there. One fellow standing in the middle of the road."],
    'bn54g3': ['bn', 'game', "Something ran across. Far in front. You all saw or not?"],
    'bn54g4': ['bn', 'game', "Namo tassa... namo tassa... aiyah, what comes next."],
    'bn54g5': ['bn', 'game', "My knee. Of all nights, my knee."],
    'bn54g6': ['bn', 'game', "Next time we go for supper only. No more walk."],
    'bn54g7': ['bn', 'game', "I am too old for this. Really."],
    'bn54g8': ['bn', 'game', "Walk off the dinner, good also."],
    'bn54g9': ['bn', 'game', "I cannot. My legs don't want to move."],
    'bn54g10': ['bn', 'game', "Wait. Wait. I cannot breathe."],
    'bn54g11': ['bn', 'game', "Okay. Okay. I can walk."],
    'bn54g12': ['bn', 'game', "Sorry ah. Sorry. I'm coming."],
    'bn54x1': ['bn', 'tree', "That boy. Somebody get that boy."],
    'bn54x2': ['bn', 'tree', "Don't look up, don't look up, don't look up."],
    'rs54g1': ['rs', 'game', "The lamp post! On top of the lamp post!"],
    'rs54g2': ['rs', 'game', "From the sea side! Something white!"],
    'rs54g3': ['rs', 'game', "There! In the bushes! ...Eh. Nothing."],
    'rs54g4': ['rs', 'game', "So cold. Why so cold suddenly."],
    'rs54g5': ['rs', 'game', "Benny, walk faster lah."],
    'rs54g6': ['rs', 'game', "I want to go home. I just want to go home."],
    'rs54g7': ['rs', 'game', "Don't leave me behind. Please."],
    'rs54g8': ['rs', 'game', "So dark here. My torch also like no use."],
    'rs54g9': ['rs', 'game', "I cannot walk. I cannot."],
    'rs54g10': ['rs', 'game', "My legs are like jelly. I cannot."],
    'rs54g11': ['rs', 'game', "Thank you ah. Thank you."],
    'rs54g12': ['rs', 'game', "I'm okay. I'm okay. Walk, walk."],
    'rs54x1': ['rs', 'tree', "Aiyoh, the boy. The boy!"],
    'rs54x2': ['rs', 'tree', "Lily, don't go. Don't go!"],
    'ml54g1': ['ml', 'game', "The banana trees. Somebody is standing inside."],
    'ml54g2': ['ml', 'game', "Up there! Hanging from the tree!"],
    'ml54g3': ['ml', 'game', "They are coming down from the branch!"],
    'ml54g4': ['ml', 'game', "I don't want to see. I don't want to see."],
    'ml54g5': ['ml', 'game', "Can somebody hold my hand?"],
    'ml54g6': ['ml', 'game', "My heart is beating so fast."],
    'ml54g7': ['ml', 'game', "Are we near the village yet?"],
    'ml54g8': ['ml', 'game', "It is just a road. Just a road at night."],
    'ml54g9': ['ml', 'game', "I can't. I can't move."],
    'ml54g10': ['ml', 'game', "It's looking at me. It's looking at me."],
    'ml54g11': ['ml', 'game', "Okay. I'm here. I'm walking."],
    'ml54g12': ['ml', 'game', "Sorry. Sorry, Brother."],
    'ml54x1': ['ml', 'tree', "Ryan! Ryan, can you hear us?"],
    'ml54x2': ['ml', 'tree', "Why is he looking up? Why is he looking up?"],
    'ry54x1': ['ry', 'tree', "It is so tall. Even sitting down."],
    'ry54x2': ['ry', 'tree', "It is looking at me."],
    'ry54x3': ['ry', 'tree', "Auntie, don't shout. It doesn't like it."],
    'ry54x4': ['ry', 'tree', "I can't close my eyes."],
    'ry54x5': ['ry', 'tree', "Its hair is so long."],
    'ry54x6': ['ry', 'tree', "It wants me to come up."],
    'ry54x7': ['ry', 'tree', "So quiet up there."],
    'ry54x8': ['ry', 'tree', "I'm okay. I just want to look a bit more."],
    'zv54u1': ['zv', 'game', "Ugh!"],
    'zv54u2': ['zv', 'game', "Agh!"],
    'zv54u3': ['zv', 'game', "Hnngh!"],
    'zv54u4': ['zv', 'game', "Aagh... ugh."],
    'zv54u5': ['zv', 'game', "Hah!"],
    'zv54u6': ['zv', 'game', "Ah!"],
    'zv54u7': ['zv', 'game', "Aaaghh... nnnghh..."],
    'zv54u8': ['zv', 'game', "Ohh... ugh..."],
    'ml54c1': ['ml', 'game', "Aaah!"],
    'ml54c2': ['ml', 'game', "No, no, no!"],
    'bn54c1': ['bn', 'game', "Aiyoh!"],
    'bn54c2': ['bn', 'game', "Wah!"],
    'rs54c1': ['rs', 'game', "Aiyah!"],
    'rs54c2': ['rs', 'game', "Aiyoh, aiyoh!"],
    'js54c1': ['js', 'game', "Wah lau!"],
    'js54c2': ['js', 'game', "Oi, oi, oi!"],
    'ly54c1': ['ly', 'game', "Amituofo!"],
    'ds54c1': ['ds', 'game', "Oh no. Oh no."]
  };
  /* which lines each place says, in the script's order (a film's builder reads its lines from here) */
  const SAID = {
    open: ['zv54o1', 'bn54o1', 'rs54o1', 'ly54o1', 'ry54o1', 'ly54o2', 'zv54o2', 'js54o1', 'ml54o1', 'js54o2', 'ds54o1', 'js54o3', 'ly54o3', 'js54o4', 'zv54o3', 'zv54o4', 'ds54o2', 'ly54o4', 'ry54o2'],
    in: ['zv54i1', 'rs54i1', 'ds54i1', 'bn54i1', 'zv54i2', 'zv54i3', 'ry54i1', 'zv54i4', 'ds54i2', 'zv54i5', 'zv54i6', 'js54i1', 'ly54i1', 'ml54i1', 'zv54i7', 'rs54i2', 'zv54i8', 'zv54i9', 'zv54i10'],
    fence: ['js54f1', 'rs54f1', 'bn54f1', 'ml54f1', 'zv54f1', 'js54f2', 'ly54f1', 'zv54f2', 'zv54f3', 'js54f3', 'ds54f1', 'zv54f4'],
    game: ['zv54b9', 'zv54g1', 'zv54g2', 'zv54g3', 'zv54g4', 'zv54g5', 'zv54g6', 'zv54g7', 'zv54g8', 'zv54g9', 'zv54g10', 'zv54g11', 'zv54g12', 'zv54g13', 'zv54g14', 'zv54g15', 'zv54g16', 'zv54g17', 'zv54g18', 'zv54g19', 'zv54g20', 'zv54g21', 'zv54g22', 'zv54g23', 'zv54g24', 'zv54g25', 'zv54g26', 'zv54g27', 'zv54g28', 'zv54g29', 'zv54g30', 'zv54g31', 'zv54g32', 'zv54g33', 'zv54g34', 'zv54g35', 'zv54g36', 'zv54g37', 'zv54g38', 'zv54g39', 'zv54g40', 'zv54g41', 'zv54g42', 'zv54g43', 'zv54g44', 'zv54g45', 'zv54g46', 'zv54g47', 'zv54g48', 'zv54g49', 'zv54g50', 'zv54g51', 'zv54g52', 'zv54g53', 'zv54g54', 'zv54g55', 'zv54g56', 'zv54g57', 'zv54g58', 'zv54g59', 'zv54g60', 'zv54g61', 'zv54g62', 'zv54g63', 'zv54g64', 'zv54g65', 'zv54g66', 'zv54g67', 'zv54g68', 'zv54g69', 'zv54g70', 'zv54g71', 'zv54g72', 'zv54g73', 'zv54g74', 'zv54g75', 'zv54g76', 'zv54g77', 'zv54g78', 'zv54g79', 'zv54g80', 'zv54g81', 'zv54g82', 'zv54g83', 'zv54g84', 'zv54g85', 'zv54g86', 'zv54g87', 'zv54g88', 'zv54g89', 'zv54g90', 'zv54g91', 'zv54g92', 'zv54g93', 'zv54g94', 'zv54g95', 'zv54g96', 'zv54g97', 'zv54g98', 'zv54g99', 'zv54g100', 'js54g1', 'js54g2', 'js54g3', 'js54g4', 'js54g5', 'js54g6', 'js54g7', 'js54g8', 'ly54g1', 'ly54g2', 'ly54g3', 'ly54g4', 'ly54g5', 'ly54g6', 'ly54g7', 'ly54g8', 'ds54g1', 'ds54g2', 'ds54g3', 'ds54g4', 'ds54g5', 'ds54g6', 'ds54g7', 'ds54g8', 'bn54g1', 'bn54g2', 'bn54g3', 'bn54g4', 'bn54g5', 'bn54g6', 'bn54g7', 'bn54g8', 'bn54g9', 'bn54g10', 'bn54g11', 'bn54g12', 'rs54g1', 'rs54g2', 'rs54g3', 'rs54g4', 'rs54g5', 'rs54g6', 'rs54g7', 'rs54g8', 'rs54g9', 'rs54g10', 'rs54g11', 'rs54g12', 'ml54g1', 'ml54g2', 'ml54g3', 'ml54g4', 'ml54g5', 'ml54g6', 'ml54g7', 'ml54g8', 'ml54g9', 'ml54g10', 'ml54g11', 'ml54g12', 'zv54u1', 'zv54u2', 'zv54u3', 'zv54u4', 'zv54u5', 'zv54u6', 'zv54u7', 'zv54u8', 'ml54c1', 'ml54c2', 'bn54c1', 'bn54c2', 'rs54c1', 'rs54c2', 'js54c1', 'js54c2', 'ly54c1', 'ds54c1'],
    tree: ['zv54x1', 'zv54x2', 'zv54x3', 'zv54x4', 'zv54x5', 'zv54x6', 'zv54x7', 'zv54x8', 'zv54x9', 'zv54x10', 'zv54x11', 'zv54x12', 'zv54x13', 'zv54x14', 'js54x1', 'js54x2', 'ly54x1', 'ly54x2', 'ds54x1', 'ds54x2', 'bn54x1', 'bn54x2', 'rs54x1', 'rs54x2', 'ml54x1', 'ml54x2', 'ry54x1', 'ry54x2', 'ry54x3', 'ry54x4', 'ry54x5', 'ry54x6', 'ry54x7', 'ry54x8'],
    turn: ['ry54t1', 'zv54t1'],
    endA: ['zv54A1', 'ry54A1', 'zv54A2', 'ds54A1', 'js54A1', 'zv54A3', 'zv54A4', 'ly54A1', 'ry54A2', 'zv54A5', 'zv54A6', 'ly54A2', 'zv54A7', 'ry54A3', 'zv54A8', 'zv54A9', 'ry54A4', 'zv54A10', 'ry54A5', 'zv54A11', 'ry54A6', 'zv54A12', 'ry54A7', 'ly54A3', 'zv54A13', 'zv54A14'],
    endB: ['zv54B1', 'ry54B1', 'zv54B2', 'rs54B1', 'ml54B1', 'js54B1', 'zv54B3', 'zv54B4', 'rs54B2', 'bn54B1', 'zv54B5', 'ly54B1', 'rs54B3', 'zv54B6', 'ly54B2', 'zv54B7', 'zv54B8', 'zv54B9', 'zv54B10'],
    endC: ['zv54C1', 'ry54C1', 'js54C1', 'ly54C1', 'zv54C2', 'ry54C2', 'ry54C3', 'zv54C3', 'zv54C4', 'js54C2', 'ml54C1', 'rs54C1', 'zv54C5', 'ly54C2', 'zv54C6', 'zv54C7', 'ry54C4', 'zv54C8', 'zv54C9'],
    endD: ['zv54D1', 'js54D1', 'bn54D1', 'ry54D1', 'ry54D2', 'rs54D1', 'zv54D2', 'js54D2', 'zv54D3', 'ly54D1', 'zv54D4', 'ly54D2', 'zv54D5', 'zv54D6', 'ry54D3', 'zv54D7', 'zv54D8', 'zv54D9'],
    card: ['zv54A', 'zv54B', 'zv54C', 'zv54D']
  };
  /* THE GAME'S POOLS (the plan's 9.3.8b; his R35): the lines each state of the way back and of the fight draws from, in
     the script's order (c_zvoice.js draws one, never the same twice inside its pool's length) */
  const POOLS = {
    roadEnd: ['zv54b9'],
    seePocong: ['zv54g1', 'zv54g2'],
    seeSoldier: ['zv54g3', 'zv54g4'],
    seePonti: ['zv54g5', 'zv54g6'],
    seeLady: ['zv54g7', 'zv54g8'],
    tell: ['zv54g9', 'zv54g10', 'zv54g11', 'zv54g12', 'zv54g13', 'zv54g14', 'zv54g15', 'zv54g16'],
    clear: ['zv54g17', 'zv54g18', 'zv54g19', 'zv54g20', 'zv54g21', 'zv54g22', 'zv54g23', 'zv54g24', 'zv54g25', 'zv54g26'],
    perfect: ['zv54g27', 'zv54g28', 'zv54g29', 'zv54g30', 'zv54g31'],
    hit: ['zv54g32', 'zv54g33', 'zv54g34', 'zv54g35', 'zv54g36', 'zv54g37', 'zv54g38', 'zv54g39'],
    down: ['zv54g40', 'zv54g41', 'zv54g42', 'zv54g43', 'zv54g44', 'zv54g45', 'zv54g46', 'zv54g47'],
    nine: ['zv54g48', 'zv54g49', 'zv54g50', 'zv54g51', 'zv54g52', 'zv54g53', 'zv54g54', 'zv54g55', 'zv54g56', 'zv54g57', 'zv54g58', 'zv54g59'],
    stopMl: ['zv54g60', 'zv54g61', 'zv54g62'],
    stopBn: ['zv54g63', 'zv54g64', 'zv54g65'],
    stopRs: ['zv54g66', 'zv54g67', 'zv54g68'],
    back: ['zv54g69', 'zv54g70', 'zv54g71', 'zv54g72', 'zv54g73'],
    lowS: ['zv54g74', 'zv54g75', 'zv54g76', 'zv54g77', 'zv54g78'],
    lowN: ['zv54g79', 'zv54g80', 'zv54g81', 'zv54g82', 'zv54g83'],
    nobreath: ['zv54g84', 'zv54g85', 'zv54g86'],
    chantUp: ['zv54g87', 'zv54g88'],
    fake: ['zv54g89', 'zv54g90'],
    after0: ['zv54g91', 'zv54g92'],
    after1: ['zv54g93', 'zv54g94'],
    after2: ['zv54g95', 'zv54g96'],
    after3: ['zv54g97', 'zv54g98'],
    after4: ['zv54g99', 'zv54g100'],
    treeStart: ['zv54x1', 'zv54x2'],
    snap: ['zv54x3', 'zv54x4', 'zv54x5'],
    tight: ['zv54x6', 'zv54x7'],
    look: ['zv54x8', 'zv54x9', 'zv54x10'],
    down2: ['zv54x11', 'zv54x12'],
    through: ['zv54x13'],
    ladyRyan: ['zv54x14'],
    w_trunk: ['js54g1'],
    w_parade: ['js54g2'],
    w_overhead: ['js54g3'],
    fear: ['js54g4', 'js54g5', 'js54g6', 'js54g7', 'ly54g4', 'ly54g5', 'ly54g6', 'ly54g7', 'ds54g4', 'ds54g5', 'ds54g6', 'ds54g7', 'bn54g4', 'bn54g5', 'bn54g6', 'bn54g7', 'rs54g4', 'rs54g5', 'rs54g6', 'rs54g7', 'ml54g4', 'ml54g5', 'ml54g6', 'ml54g7'],
    early: ['js54g8', 'ly54g8', 'ds54g8', 'bn54g8', 'rs54g8', 'ml54g8'],
    treeNine: ['js54x1', 'js54x2', 'ly54x1', 'ly54x2', 'ds54x1', 'ds54x2', 'bn54x1', 'bn54x2', 'rs54x1', 'rs54x2', 'ml54x1', 'ml54x2'],
    w_tail: ['ly54g1'],
    w_drain: ['ly54g2'],
    w_ladyLamp: ['ly54g3'],
    w_across: ['ds54g1'],
    w_farLamp: ['ds54g2'],
    w_flank: ['ds54g3'],
    w_bundle: ['bn54g1'],
    w_sentry: ['bn54g2'],
    w_crosser: ['bn54g3'],
    stoppedBn: ['bn54g9', 'bn54g10'],
    freedBn: ['bn54g11', 'bn54g12'],
    w_perch: ['rs54g1'],
    w_sea: ['rs54g2'],
    w_fake: ['rs54g3'],
    stoppedRs: ['rs54g9', 'rs54g10'],
    freedRs: ['rs54g11', 'rs54g12'],
    w_banana: ['ml54g1'],
    w_crown: ['ml54g2'],
    w_limb: ['ml54g3'],
    stoppedMl: ['ml54g9', 'ml54g10'],
    freedMl: ['ml54g11', 'ml54g12'],
    ryanHeld: ['ry54x1', 'ry54x2', 'ry54x3', 'ry54x4', 'ry54x5', 'ry54x6', 'ry54x7', 'ry54x8'],
    ugh: ['zv54u1', 'zv54u2', 'zv54u3', 'zv54u4'],
    gasp: ['zv54u5', 'zv54u6'],
    faint: ['zv54u7', 'zv54u8'],
    cryNine: ['ml54c1', 'ml54c2', 'bn54c1', 'bn54c2', 'rs54c1', 'rs54c2', 'js54c1', 'js54c2', 'ly54c1', 'ds54c1']
  };
  /* THE CHANTS' CAPTIONS (the plan's 11.6; v21.31): each chant's lines as [the Pali as chanted, its meaning], in order.
     Timed on the take's breaths from the line's own start once it is voiced (kit.captions, the thirtieth seam) */
  const CHANTS = {
  };
  /* the lines whose takes have landed and been measured (their rows carry `secs`): a line not in it has no take yet,
     and the play shows its words at once rather than wait for a sound that will not come (c_play.js sayLine) */
  const VOICED = new Set(['zv54o1', 'bn54o1', 'rs54o1', 'ly54o1', 'ry54o1', 'ly54o2', 'zv54o2', 'js54o1', 'ml54o1', 'js54o2', 'ds54o1', 'js54o3', 'ly54o3', 'js54o4', 'zv54o3', 'zv54o4', 'ds54o2', 'ly54o4', 'ry54o2', 'zv54i1', 'rs54i1', 'ds54i1', 'bn54i1', 'zv54i2', 'zv54i3', 'ry54i1', 'zv54i4', 'ds54i2', 'zv54i5', 'zv54i6', 'js54i1', 'ly54i1', 'ml54i1', 'zv54i7', 'rs54i2', 'zv54i8', 'zv54i9', 'zv54i10', 'js54f1', 'rs54f1', 'bn54f1', 'ml54f1', 'zv54f1', 'js54f2', 'ly54f1', 'zv54f2', 'zv54f3', 'js54f3', 'ds54f1', 'zv54f4', 'zv54b9', 'ry54t1', 'zv54t1', 'zv54g1', 'zv54g2', 'zv54g3', 'zv54g4', 'zv54g5', 'zv54g6', 'zv54g7', 'zv54g8', 'zv54g9', 'zv54g10', 'zv54g11', 'zv54g12', 'zv54g13', 'zv54g14', 'zv54g15', 'zv54g16', 'zv54g17', 'zv54g18', 'zv54g19', 'zv54g20', 'zv54g21', 'zv54g22', 'zv54g23', 'zv54g24', 'zv54g25', 'zv54g26', 'zv54g27', 'zv54g28', 'zv54g29', 'zv54g30', 'zv54g31', 'zv54g32', 'zv54g33', 'zv54g34', 'zv54g35', 'zv54g36', 'zv54g37', 'zv54g38', 'zv54g39', 'zv54g40', 'zv54g41', 'zv54g42', 'zv54g43', 'zv54g44', 'zv54g45', 'zv54g46', 'zv54g47', 'zv54g48', 'zv54g49', 'zv54g50', 'zv54g51', 'zv54g52', 'zv54g53', 'zv54g54', 'zv54g55', 'zv54g56', 'zv54g57', 'zv54g58', 'zv54g59', 'zv54g60', 'zv54g61', 'zv54g62', 'zv54g63', 'zv54g64', 'zv54g65', 'zv54g66', 'zv54g67', 'zv54g68', 'zv54g69', 'zv54g70', 'zv54g71', 'zv54g72', 'zv54g73', 'zv54g74', 'zv54g75', 'zv54g76', 'zv54g77', 'zv54g78', 'zv54g79', 'zv54g80', 'zv54g81', 'zv54g82', 'zv54g83', 'zv54g84', 'zv54g85', 'zv54g86', 'zv54g87', 'zv54g88', 'zv54g89', 'zv54g90', 'zv54g91', 'zv54g92', 'zv54g93', 'zv54g94', 'zv54g95', 'zv54g96', 'zv54g97', 'zv54g98', 'zv54g99', 'zv54g100', 'zv54x1', 'zv54x2', 'zv54x3', 'zv54x4', 'zv54x5', 'zv54x6', 'zv54x7', 'zv54x8', 'zv54x9', 'zv54x10', 'zv54x11', 'zv54x12', 'zv54x13', 'zv54x14', 'js54g1', 'js54g2', 'js54g3', 'js54g4', 'js54g5', 'js54g6', 'js54g7', 'js54g8', 'js54x1', 'js54x2', 'ly54g1', 'ly54g2', 'ly54g3', 'ly54g4', 'ly54g5', 'ly54g6', 'ly54g7', 'ly54g8', 'ly54x1', 'ly54x2', 'ds54g1', 'ds54g2', 'ds54g3', 'ds54g4', 'ds54g5', 'ds54g6', 'ds54g7', 'ds54g8', 'ds54x1', 'ds54x2', 'bn54g1', 'bn54g2', 'bn54g3', 'bn54g4', 'bn54g5', 'bn54g6', 'bn54g7', 'bn54g8', 'bn54g9', 'bn54g10', 'bn54g11', 'bn54g12', 'bn54x1', 'bn54x2', 'rs54g1', 'rs54g2', 'rs54g3', 'rs54g4', 'rs54g5', 'rs54g6', 'rs54g7', 'rs54g8', 'rs54g9', 'rs54g10', 'rs54g11', 'rs54g12', 'rs54x1', 'rs54x2', 'ml54g1', 'ml54g2', 'ml54g3', 'ml54g4', 'ml54g5', 'ml54g6', 'ml54g7', 'ml54g8', 'ml54g9', 'ml54g10', 'ml54g11', 'ml54g12', 'ml54x1', 'ml54x2', 'ry54x1', 'ry54x2', 'ry54x3', 'ry54x4', 'ry54x5', 'ry54x6', 'ry54x7', 'ry54x8', 'zv54u1', 'zv54u2', 'zv54u3', 'zv54u4', 'zv54u5', 'zv54u6', 'zv54u7', 'zv54u8', 'ml54c1', 'ml54c2', 'bn54c1', 'bn54c2', 'rs54c1', 'rs54c2', 'js54c1', 'js54c2', 'ly54c1', 'ds54c1']);
  /* who speaks, as a caption names them (a line whose take has not landed is shown, not lost) */
  const WHO = { zv: "Master Zavier", ry: "Ryan", js: "Jason", ly: "Auntie Lily", ds: "Desmond", bn: "Uncle Benny", rs: "Auntie Rose", ml: "Mei Ling" };
  /* LINES END */

  /* A FILM'S TIMES are built from SECS (chapter 3's tl, as episode 4 and episode 5's chapters have it): a list of ['line',
     gap], [secs] (a pause) and ['@mark'] (a named moment); the answer maps every line and mark to its start on the film's
     own clock, and `end` to where the list ends, so the cues and the pictures read the same numbers, and a measured take
     moves everything after it (v5.15) */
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

  const DATA = {
    id: 4,
    episode: 5,
    /* (the casebook's own title: v23.3) */
    title: 'The Thing In The Tree',
    cardLabel: 'Chapter 4',
    cardTitle: 'The Thing In The Tree',
    /* (mine: the plan writes none; plain words, the opening's own situation) */
    brief: 'You are out for dinner with about ten of your devotees at Changi Village. It is not yet ten o’clock.',
    /* THE DECISION (the plan's 10, Chad's R2: "Keep these four"), at the turning point: the instant after Ryan says it,
       with the thing above them and everyone listening. Its question and its four answers word for word; ranks A best,
       B good, C bad, D worst; not timed. Four KINDS of answer (leave; tend him in place; question the one who saw; show the
       group), all four about how he leads PEOPLE, and four roads to the same place: in all four they get out, the boy is
       ill by morning, and he is bathed with holy water and sent to a doctor. Checked against every earlier decision in the
       plan's 10.
       THE DELTAS are the plan's own (its 10: sanity / awareness / wisdom), D critical.
       EACH `say` is the plan's own line under the card (held to the script's zv54A to zv54D by the assembler).
       EACH `teach` begins with the plan's teaching line (the case file's own sentence), then says plainly what he did in
       that ending: the second part is MINE, added because a lesson that names nothing of the scene "make no sense at all"
       (his R30 of the last chapter); said to him with the build. */
    /* (15 Dec 2026: the question comes at the END of the fight at the tree now, his R26/R28 (9.3.4, THE TURNING POINT):
       its hair on Ryan's shoulders, the nine calling his name behind him. Its words said again for that moment, the four
       answers kept word for word, his "Keep these four" (R2). Mine, R37's default, told in the final report) */
    prompt: 'Its hair is on Ryan’s shoulders and he is still looking up. Everyone is calling his name. What do you do?',
    choices: [
      { k: 'A', text: 'Don’t look. Just walk.',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'I told him: don’t look, just walk. And we left.',
        teach: 'If you encounter something you cannot explain, you do not need to acknowledge it. He said one thing to Ryan, looked at nothing himself, and got everyone out from under the tree.' },
      { k: 'B', text: 'Stop everyone. Chant over him right here.',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I stopped to help him, under the very thing he was staring at.',
        teach: 'And most importantly, we left. He was right to help Ryan, but he did it under the tree, and the other eight stood there looking up while he did. Leave first, then see to the person.' },
      { k: 'C', text: 'Ask him what he sees.',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'I asked him what he saw. Then everyone wanted to see it.',
        teach: 'Don’t stare. Don’t point. Don’t deliberately draw its attention. Asking Ryan to describe it did all three: with every word the whole group looked harder, and so did he.' },
      { k: 'D', text: 'Torches up. Show them it’s nothing.',
        d: { sanity: -9, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I told them it was nothing, and pointed ten torches at it.',
        teach: 'Respect what you understand, and respect what you don’t. He could not see it, so he called it nothing, and told ten people to point their lights at it. Four of them had a fever by morning.' }
    ],
    /* THE LESSON CARD (the plan's 12, Chad's R2: "Amanasikāra, MN 20"): the case file's own words first, then the Pali
       naming what the best answer is (a man who could look, and does not), with its sutta (MN 20, the Vitakkasaṇṭhāna
       Sutta, mn20:5.1 and 5.4 to 5.5, read at the source on 14 Dec 2026). THE HONEST NOTE stays in the records, not on
       the card: the sutta teaches this for unskilful thoughts; the card says only what its picture says */
    core: 'If you encounter something you cannot explain, you do not need to acknowledge it. Don’t stare. Don’t point. Don’t challenge it. Stay respectful and keep walking. Respect what you understand, and respect what you don’t.<br><i>Amanasikāra: not giving it your attention; as a man with good eyes, when something he does not want to see comes into view, shuts them or looks away (MN 20).</i>',

    /* THE WORLD (masters/v32.0/parts/b_world.js; the plan's 6): units metres, y up. ONE ROAD, Netheravon Road shortened to
       about 215 m with its things in their real order, laid along a curve (the road's own line: straight, a little to
       the right, then round to the left at the hill): the village's edge, the road past the chalets, the bus stop, the
       tree, the bend, the hill's foot. His flat (the next morning) is a pocket world 300 m out along +x that only the
       endings see. b_world.js sets the spawn, the decision's anchor and the bounds from the road (the numbers below are
       overwritten there) */
    spawn:     { x: 0.0, y: 1.62, z: 80.0, rot: 0.0 },
    shrine:    { x: 0.0, z: 0.0 },               // the engine's anchor (ghost: null): where Ryan stands as the question opens
    ghostHome: { x: 0.0, z: 0.0 },
    bounds:    { minX: -80.0, maxX: 60.0, minZ: -130.0, maxZ: 120.0 },

    ghost: null,
    fireLight: null,
    daylight: ROAD,
    render: { freePictures: true },
    /* HIS TORCH (the plan's 7 and 9): its light only, no hand of his drawn (R17); on as play begins, his to switch (F or
       its button). The rule of the walk back reads it: a look held in the branches counts in half the time with it on */
    /* (14 Dec 2026, CP3.4: at the engine's own fall-off (1.6) and 22 the torch read 44 on a face 0.65 m off and burnt it
       and a pale shirt to white, photographed on a phone; at a fall-off of 1 and 6 it reads 9 there, 4 at 1.4 m, and a
       little MORE than before from 12 m out, where the road needs it) */
    torch: { on: true, angle: 0.40, intensity: 6, distance: 30, decay: 1.0, penumbra: 0.65, color: 0xfff1dc },
    /* SPIRIT VISION (chapter 4's fiftieth seam, as episode 5's chapters tuned it). Near the tree it shows a patch it
       cannot make clear and shuts by itself (c_play.js). Its own two sounds are this chapter's copies (u54vison,
       u54visoff: v7.1), made with the chapter's sound (M8); until then it opens and closes silently */
    vision: { rmax: 60, sky: 60, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              sound: { on: 'u54vison', off: 'u54visoff', vol: 0.85 } },
    /* (in the run from its first LIVE build, which is its last: Chad's pick of 14 Dec 2026, "show me when whole"; never a
       preview chapter, v27.0. Until then nothing of it is deployed: the tracker's rule 1) */

    assets: [
      /* >>> this chapter's own keys: written by masters/v32.0/keys.py (edit its table, not this list) >>> */
      'p54ryan', 'p54jason', 'p54ryanh', 'p54jasonh', 'p54gpontianak', 'p54gredlady', 'p54gsoldier',
      'p54gsoldierfar', 'w54rainfar', 'w54angfar', 'w54rain', 'w54rainhd', 'w54ang', 'w54anghd', 'w54stalla',
      'w54stallb', 'w54hawkname', 'w54carfar', 'w54suvfar', 'w54pocong', 'w54sky', 'w54tree', 'w54treefar',
      /* <<< this chapter's own keys <<< */
      /* Desmond and Auntie Lily: the last chapter's two people, the same two here (declared in `reuseInEpisode`) */
      'p53desmond', 'p53desmondh', 'p53lily', 'p53lilyh'
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {},
    /* what it takes from episodes 4 and 5, declared all the same (v17.4: any reuse is declared); b_world.js and c_cast.js
       add theirs (WORLD_REUSE, CAST_REUSE) */
    reuseInEpisode: {
      p53desmond: "Desmond, the devotee of episode 5 chapter 3 (met there only), the same man on this outing: \"After that hotel? I'm not going.\"",
      p53desmondh: "Desmond's full body, drawn within 2.2 m and in close shots (v26.5)",
      p53lily: "Auntie Lily of episode 5 chapter 3 (met there only), the same woman; Ryan is her nephew",
      p53lilyh: "Auntie Lily's full body, drawn within 2.2 m and in close shots (v26.5)" },
    /* WHAT WEARS A ROLE UNTIL ITS OWN MODEL LANDS (c_cast.js and b_world.js add theirs: a reminder, each one a stand-in
       that goes the day its model is in the build) */
    placeholders: {},
    /* (his LP Phiboon, asked for at the village's last lamp: the curtain warms its model) */
    items: ['amulet'],

    musicVol: 0,
    /* THE CHAPTER'S OWN MIX from its first build (the engine's 87th seam; his R58 of the last chapter: "The background
       music is all too soft"): the background dips 11 dB under a line and a limiter holds the sum under full scale.
       Measured film by film as the game plays it (tools/probes/mixrender.mjs) before it goes live */
    mix: { duck: 0.28, limit: true },
    /* THE BEDS (the plan's 14) and the play's loops, each declared at 0 and eased by the play's mixer by place and beat
       (c_play.js bedsTick): the village, the road's insects, the tree's hush, the hill; the walk's music in and back; the
       chant through him. A film's own are its sfx cues (z_tail.js, y_endings.js) */
    ambience: { beds: [['u54bvillage', 0], ['u54broad', 0], ['u54btree', 0], ['u54bhill', 0], ['u54min', 0], ['u54mback', 0],
                       ['u54chant', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer',
      interactTouch: 'Tap to answer',
      actLine: 'Press E to answer',
      actLineTouch: 'Tap to answer',
      /* EVERY WORD THE PLAYER READS IS PLAIN, DIRECT, EVERYDAY ENGLISH (Chad, R112 of episode 4 chapter 5; R32 and R33 of
         the last chapter: short steps, one action each, the buttons by the names on them: Inventory, Spirit Vision, BLOW).
         The orders and the two windows' steps are the plan's own (its 8 and 9), word for word */
      objWear: 'Open Inventory and put on your LP Phiboon amulet.',
      objLead: 'Lead the group down the road to the old hospital. Stay in front.',
      objBack: 'Lead everyone back to Changi Village.',
      // CLEAR THE PATH (the plan's 9.1): its window's words, START first (v8.7); the input named for the device (v18.5)
      evClearTitle: 'CLEAR THE PATH',
      evClearBrief: 'Something heavy is on the road ahead.',
      evClearTouch: '1. Listen to your chant. It gets faster when something heavy is ahead.\n2. Turn until the dust in your torch’s light stops moving.\n3. Tap BLOW.',
      evClearKey: '1. Listen to your chant. It gets faster when something heavy is ahead.\n2. Turn until the dust in your torch’s light stops moving.\n3. Press Space to BLOW.',
      blowLabel: 'BLOW',
      blowFace: 'Turn until the dust stops moving.',
      /* THE WAY BACK'S GAME (the plan's 9.3; c_zgame.js): its callouts, the hold's name, what a tap says when it cannot
         be made, and its line on the outcome card. Plain words (R112 of episode 4 chapter 5; his R23: the golden breath) */
      rgBlow: 'BLOW. Tap what is coming.',
      rgKeep: 'KEEP MOVING.',
      rgChant: 'CHANT. Your breath is coming back.',
      rgHold: 'EYES DOWN',
      rgLift: 'Lift your eyes to blow.',
      rgNoBreath: 'No breath left. Hold EYES DOWN.',
      rgPerfect: 'PERFECT',
      rgLine: 'Cleared: {n}. Hit: {h}. Still walking behind you: {w} of 9. Rank {r}.',
      /* its instructions (the plan's 9.3.7), START under them; a phone's line and a desktop's */
      rgTitle: 'CHANT. BLOW. KEEP MOVING.',
      rgBrief: '1. You walk by yourself, and your eyes go to whatever is coming. Tap a ghost, near or far, to blow the golden breath at it.\n2. When its ring turns red, it is about to reach you. Clear it, or hold EYES DOWN: nothing can touch you while your eyes are down.\n3. With your eyes down, your chant gives your breath back.\n4. Some go for the nine behind you. Whatever reaches them, or gets past you, costs them their nerve.',
      /* (R38 to R40: what one of the nine calls out as something comes for them from behind or from the road) */
      rgBehind: 'Behind us!', rgFlank: 'They are going for your people!', rgWho: 'Who is that at the back?',
      /* (R41: the words the game's own HUD is drawn with: the plate over the nine's flames; under the chant's gauge) */
      rgNine: 'THE NINE', rgChantLbl: 'CHANT',
      rgTouch: 'Tap a ghost to blow. Hold EYES DOWN with your other thumb.',
      rgKey: 'Click a ghost to blow. Hold Space for EYES DOWN.',
      /* its callouts, what the tree's look says, and who of the nine has stopped */
      rgBlowCall: 'BLOW.', rgKeepCall: 'KEEP MOVING.', rgLookCall: 'EYES DOWN!', rgChantBtn: 'CHANT ALOUD', rgChantCall: 'CHANT!',
      rgSeen: 'It saw you.', rgLookOff: 'It looked away.',
      rgBroke: '{who} cannot go on.', rgBack: '{who} is walking again.',
      rgSteady: 'They chant with you. You steady.',
      rgChantNot: 'Not yet. Clear more of them and it fills.',
      rgRank: 'ROAD CLEARED · {r}',
      /* the loss (begun again at the last stretch reached, the run as it stood there) */
      rgLostNine: 'They cannot go on.', rgLostFaint: 'You could not go on.', rgLostRyan: 'It has him.',
      /* under the tree (the plan's 9.3.4): its hold on Ryan, and its hair along the ground */
      /* ending A's walk out, played (c_yfilm.js picEndA): its title, and its instructions for a finger and for keys */
      walkLabel: 'Keep your eyes down. Walk Ryan away.',
      walkTouch: 'Hold your finger anywhere on the screen to keep your eyes down and walk Ryan away from the tree. If you let go, your eyes come up.',
      walkKey: 'Hold E, Space or the mouse button to keep your eyes down and walk Ryan away from the tree. If you let go, your eyes come up.',
      rbJob1: 'Blow each pale light before it reaches Ryan.', rbJob2: 'Blow the hair on the ground before it reaches you.',
      rbHigh: 'Not up there. Only what is near him.', rbDown: 'IT IS COMING DOWN.', rbTight: 'It is pulling him up.',
      rgLostTeach: 'Clear what comes, and don’t hide too long: what you let past goes for the people behind you.',
      /* each stretch's job, in a sentence (the objective while nothing is coming) */
      rgJobs: ['Walk back to the village. Stay in front.', 'Clear the road round the bend.', 'Clear the road past the dead lamp.', 'Keep going. Watch the trees.', 'Get everyone past the big tree.'],
      /* (the decision's thing to press, Ryan himself, if he steps back from the question: mine) */
      hotPanel: 'Decide'
    },
    sayPrefix: 'zv54'
  };
  /* ================================================================ THE NINE WHO WALK BEHIND HIM: THEIR ROLES (masters/v32.0/
     parts/a_roles.js; the plan's 5.3 and 7). Read before build(), so the models each role loads are in the head's `assets`
     when the engine and the build's checks read it. The people themselves are made in c_cast.js */
  /* EACH ROLE: its own body's key and takes (Meshy's own on its own rig), and who wears it until that body lands. A rig
     made at Meshy with no finger bones names its spine Spine, neck, Head (`meshy`): the head's damp reads them */
  /* (CP3.4, measured 14 Dec 2026 by tools/probes/e5c3arms.mjs CH=e5c4 RUN=lab: Jason's Listening_Gesture, bought with his
     stand and his talk, presses both forearms up to 10 cm into his loose shirt (3 cm more than his arms stand in it at
     rest), so he listens in his stand; Ryan's four standing takes stay within 2 cm of his rest. His sitting take sinks
     the hands 11 to 12 cm into the thighs, as it did on every body of the last chapter: the stool is framed above them) */
  const ROLES = {
    ryan:    { key: 'p54ryan', full: 'p54ryanh', rest: 'Idle_4', walk: 'Walking', talk: 'Stand_and_Chat', listen: 'Listening_Gesture', sit: 'Chair_Sit_Idle_M', meshy: true,
               standin: { key: 'p52darren', full: 'p52darrenh', rest: 'Idle', walk: 'Walking', talk: null, meshy: true,
                          why: "wears RYAN until his own body lands (p54ryan, the tracker's CP3.2): Darren of episode 5 chapter 2, a young man with a walk of his own" } },
    jason:   { key: 'p54jason', full: 'p54jasonh', rest: 'Long_Breathe_and_Look_Around', walk: 'Walking', talk: 'Talk_with_Hands_Open', listen: 'Long_Breathe_and_Look_Around', meshy: true,
               standin: { key: 'p51marcus', full: 'p51marcush', rest: 'Idle', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true,
                          why: "wears JASON until his own body lands (p54jason, CP3.3): Marcus of episode 5 chapter 1" } },
    lily:    { key: 'p53lily', full: 'p53lilyh', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true },
    desmond: { key: 'p53desmond', full: 'p53desmondh', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true },
    benny:   { key: 'p54benny', full: null, rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open', meshy: true,
               standin: { key: 'p5koh', full: 'p5kohh', mid: 'p5kohm', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open',
                          why: "wears UNCLE BENNY until his own body lands (p54benny, CP3.5): Mr Koh of episode 4 chapter 5" } },
    rose:    { key: 'p54rose', full: null, rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true,
               standin: { key: 'p51grace', full: 'p51graceh', rest: 'Idle', walk: 'Walking', talk: null, meshy: true,
                          why: "wears AUNTIE ROSE until her own body lands (p54rose, CP3.5): Grace of episode 5 chapter 1" } },
    meiling: { key: 'p54meiling', full: null, rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', meshy: true,
               standin: { key: 'p5jun', full: 'p5junh', mid: 'p5junm', rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open',
                          why: "wears MEI LING until her own body lands (p54meiling, CP3.5): Jun of episode 4 chapter 5" } },
    ravi:    { key: 'p4ravi', full: 'p4ravih', mid: 'p4ravim', rest: 'Idle_3', walk: 'Walking', talk: 'Stand_and_Chat' },
    mala:    { key: 'p4mala', full: 'p4malah', mid: 'p4malam', rest: 'Idle_3', walk: 'Walking', talk: 'Stand_and_Chat' }
  };
  /* what the cast takes from episodes 4 and 5, declared (v17.4), each with where the player has met it (v25.5) */
  const CAST_REUSE = {
    p4ravi: "Ravi of episode 4 chapter 4 (met there as Amma's son, and nowhere else by name), on this outing as himself: the family of his first case walk with the group, at the back of the line, with no lines",
    p4ravih: "Ravi's full body, within 2.2 m (v26.5)", p4ravim: "Ravi's lighter body, far down the road",
    p4mala: "Mala of episode 4 chapter 4 (met there as Amma's daughter, and nowhere else by name), on this outing as herself, beside her brother",
    p4malah: "Mala's full body, within 2.2 m (v26.5)", p4malam: "Mala's lighter body, far down the road"
  };
  const CAST_STANDINS = {};
  const castKeys = (R) => [R.key, R.full, R.mid].filter(Boolean);
  for (const n of Object.keys(ROLES)) { const R = ROLES[n];
    if (R.standin && !DATA.assets.includes(R.key)) { R.use = R.standin; for (const k of castKeys(R.standin)) { CAST_STANDINS[k] = R.standin.why; if (!DATA.assets.includes(k)) DATA.assets.push(k); } }
    else { R.use = R;
      /* (a body made for this chapter is in the head's list only once its file has landed: masters/v32.0/keys.py. A man
         whose remesh is not bought yet has ONE file, his full body with his takes, and no separate full skin to switch to) */
      if (R.full && /^p54/.test(R.full) && !DATA.assets.includes(R.full)) R.full = null;
      for (const k of castKeys(R)) if (!DATA.assets.includes(k) && (CAST_REUSE[k] || /^p53/.test(k))) DATA.assets.push(k); } }
  Object.assign(DATA.reuseInEpisode, CAST_REUSE, CAST_STANDINS);
  Object.assign(DATA.placeholders, CAST_STANDINS);
  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v32.0)
     Every one of the chapter's effects, beds and music cues (masters/v32.0/sound) named here once, so build.py gives each to
     this chapter's own pack: a sound no chapter names falls into the SHARED pack, every player's boot download. The films and
     the play cue each by its literal name. A sound not made yet is not in this list, and the play's own cue of it plays
     nothing (c_play.js sfx54: SND54), so a beat never waits on a sound that is not there */
  /* (15 Dec 2026: the game's first batch, masters/v32.0/sound/picks.json: 36 effects, the four places' beds, the three ghosts' looping figures, and THE GAME'S MUSIC (the score's four layers, the held note, the
     pontianak's note, the tree's two pieces, the choice, six stings). The films' music and the voices are not made yet: their names are not
     here, and their cues play nothing until they are) */
  const U54_SOUNDS = [
    'u54blow', 'u54blowb', 'u54breath', 'u54clear', 'u54refill', 'u54eyesdn', 'u54eyesup', 'u54scare', 'u54cold',
    'u54seen', 'u54far', 'u54cleared', 'u54broke', 'u54cry', 'u54chantall', 'u54lampdie', 'u54creak', 'u54rustle',
    'u54splash', 'u54knock', 'u54pochop', 'u54pocland', 'u54poctell', 'u54snap', 'u54march', 'u54whistle', 'u54pcry',
    'u54swoop', 'u54plaugh', 'u54lady', 'u54look', 'u54lookoff', 'u54tight', 'u54down', 'u54hair', 'u54burn',
    'u54broad', 'u54btree', 'u54bhill', 'u54bvillage', 'u54mfpoc', 'u54mfsol', 'u54mflady', 'u54mlow', 'u54mstr',
    'u54mdrum', 'u54mchoir', 'u54mheld', 'u54mfpon', 'u54mtree1', 'u54mtree2', 'u54mchoice', 'u54mswell',
    'u54msting', 'u54mlift', 'u54mfall', 'u54mrank', 'u54mchantup',
  ];
  const SND54 = new Set(U54_SOUNDS);
  /* ================================================================ THE WORLD'S PLAN (the tracker's M5; the plan's 6). Read
     before build(): the numbers the chapter's data and every other part take from the place. Units metres, y up; a body at
     a turn of 0 faces +z; the lens at a yaw of 0 looks -z.
     ONE ROAD: Netheravon Road in Changi, its things in their real order (plan 6.1): the village's edge, the road past the
     chalets (shortened: the real 700 m in about 120), bus stop 99109 "Opp Govt Chalets", THE TREE beside it (where the
     real road's great trees are), then the stretch to the foot of the old hospital's hill AT ABOUT ITS REAL LENGTH (150 m
     here; the map has about 115 from the stop to the hospital's north approach), the bend, the hill. It is laid along a
     CURVE, the road's own line as the map has it (straight, bearing a little to the right, then round to the left at
     the hill).
     THE ROAD GROWN (14 Dec 2026; the plan's 9.3.0: the way back's game is three minutes of walking): 84 m were laid in
     between THE TREE and the bend (ROAD_ADD: four new points on the line; the points past them are the old ones, moved
     whole, so the bend and the hill keep their shape), and THE TREE came down to the bus stop. What stood at the
     hospital's end before is still written as it was, through HE(): its old place and the 84 m.
     EVERYTHING ON IT IS PLACED BY TWO NUMBERS: s, its metres along the footway from the village's end, and d, its metres to
     the RIGHT of the footway's middle as he walks IN (the road is on his right: he walks the hospital's side; the slope
     and the old trees are on his left). The play, the films, the people's line and the walls all read the same two
     numbers through roadAt / roadPos / roadNear, so what is drawn and what is tested are the same function (v8.7).
     HIS FLAT, the next morning, is a pocket world 300 m out along +x that only the endings see.
     WHAT b_world.js SETS IN THE HEAD'S DATA (the place decides it): the spawn (the village's last lamp, looking down the
     road), the decision's anchor (where Ryan stops), the bounds, and the models of the game the place stands, declared */
  /* (its last three points, CP5.2: past the stair it bends left behind the hill and its trees, as the real one goes round
     the hill's west side, so the road is never seen to stop; he is kept to s 226, RS.end) */
  /* (measured: masters/v32.0/props/roadlen.mjs lays both lines as this file does and reads each old point's metres along:
     every point of the old tail stands exactly 84.00 m further along the new line) */
  const ROAD_ADD = 84, HE = (s) => s + ROAD_ADD;
  const ROAD_PTS = [[0, 106], [0, 82], [1.5, 52], [7, 22], [11.5, -8], [10, -38], [11, -66], [17, -93], [20, -120],
                    [15, -147.5], [2, -168.5], [-12, -183.5], [-24, -193.5], [-38, -200.5], [-54, -200.5], [-68, -191.5]];
  const RD = (() => {
    const P = ROAD_PTS, pts = [];
    const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
    for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
      for (let k = 0; k < 48; k++) { const t = k / 48; pts.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); } }
    pts.push(P[P.length - 1].slice());
    const A = [0]; for (let i = 1; i < pts.length; i++) A.push(A[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const STEP = 0.5, N = Math.floor(A[A.length - 1] / STEP), X = new Float32Array(N + 1), Z = new Float32Array(N + 1);
    let j = 0;
    for (let i = 0; i <= N; i++) { const s = i * STEP; while (j < A.length - 2 && A[j + 1] < s) j++;
      const u = (s - A[j]) / Math.max(1e-6, A[j + 1] - A[j]); X[i] = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u; Z[i] = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u; }
    return { L: N * STEP, STEP, N, X, Z };
  })();
  /* the footway's middle at s, and the way the road runs there (tx, tz: a unit, toward the hospital; read over 3 m so it turns
     smoothly) */
  function roadAt(s) {
    const u = Math.max(0, Math.min(RD.L, s)) / RD.STEP, i = Math.min(RD.N - 1, Math.floor(u)), k = u - i;
    const x = RD.X[i] + (RD.X[i + 1] - RD.X[i]) * k, z = RD.Z[i] + (RD.Z[i + 1] - RD.Z[i]) * k;
    const a = Math.max(0, i - 3), b = Math.min(RD.N, i + 4);
    let tx = RD.X[b] - RD.X[a], tz = RD.Z[b] - RD.Z[a]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
    return { x, z, tx, tz };
  }
  /* the point d metres to the right of the footway's middle at s, as [x, z] */
  function roadPos(s, d = 0) { const R = roadAt(s); return [R.x - R.tz * d, R.z + R.tx * d]; }
  /* where a point is on the road: its s (searched round `hint`, his last s, when given) and its d */
  function roadNear(x, z, hint) {
    let i0 = 0, i1 = RD.N;
    if (hint != null) { i0 = Math.max(0, Math.floor((hint - 16) / RD.STEP)); i1 = Math.min(RD.N, Math.ceil((hint + 16) / RD.STEP)); }
    let bi = i0, bd = Infinity;
    for (let i = i0; i <= i1; i++) { const dx = x - RD.X[i], dz = z - RD.Z[i], q = dx * dx + dz * dz; if (q < bd) { bd = q; bi = i; } }
    const R = roadAt(bi * RD.STEP), s = Math.max(0, Math.min(RD.L, bi * RD.STEP + (x - R.x) * R.tx + (z - R.z) * R.tz)), Q = roadAt(s);
    return { s, d: (x - Q.x) * -Q.tz + (z - Q.z) * Q.tx };
  }
  /* the lens's yaw looking along the road toward the hospital (`out`: back toward the village), and a body's turn facing
     the same way */
  const yawIn = (s) => { const R = roadAt(s); return Math.atan2(-R.tx, -R.tz); };
  const yawOut = (s) => yawIn(s) + Math.PI;
  const faceIn = (s) => { const R = roadAt(s); return Math.atan2(R.tx, R.tz); };
  const faceOut = (s) => faceIn(s) + Math.PI;
  /* WHERE THINGS ARE ALONG IT (s). The lamps about thirty-six metres apart, the tree's stretch the darkest (plan 4.4):
     lamp A on the village's side of the tree, lamp B on the hospital's side, 36 m between them, THE TREE midway. Past
     lamp B the long stretch to the hill has three more: one dead, one that flickers (and dies on the way back), and the
     last one burning 26 m short of the stair's foot */
  const RS = {
    front: 1.5,                               // the hawker centre's front, across the footway's start
    ring: 9,                                  // where the nine stand after dinner (the opening)
    spawn: 23,                                // the village's last lamp: play begins here
    lamps: [24, 56, 88, 118, 154, 190, 226, 262],   // every street lamp; [3] is lamp A, [4] lamp B, [5] dead, [6] flickers, [7] the last
    lampDead: 190, lampFlick: 226, lampLast: 262,
    chant: 56,                                // the second lamp: his chant begins
    heavy: [[70, 78], [100, 110], [HE(182), HE(190)]],// the stretches the three heavy places fall in (their spots seeded: c_play.js)
    plane: 90,                                // the plane comes in low
    bus: 124,                                 // bus stop 99109, "Opp Govt Chalets"
    lampA: 118, ryan: 126.5, tree: 136, treeD: -5.0, limb: [128, 145], lampB: 154,
    bend: HE(172),
    hill: HE(198),                            // the hill's foot comes to the footway: THE FENCE's film begins as he reaches it
    stair: HE(206),                           // the long stair's foot
    end: HE(226)                              // as far as he walks: the road itself goes on round the bend, out of sight
  };
  /* ACROSS IT (d): the footway 2.4 m wide; a grass verge on each side of it; the kerb; two lanes; the far kerb and verge;
     the chalets' fence and hedge. He may walk from the left verge's edge to the far verge (the road is a quiet one) */
  const XS = { foot: 1.2, left: -3.0, kerb: 2.8, road: 7.0, far: 9.8, fence: 11.2 };
  /* THE VILLAGE'S EDGE (b_zvillage.js, CP5.3): the forecourt's pavers run from the hall's front to `fore`, where the
     footway's slabs and the verges begin; across the road the car park runs to `park`, where the chalets' fence begins */
  const VIL54 = { fore: 12, park: 34 };
  const WORLD_AT = {
    spawn: { s: RS.spawn, d: 0 },
    ask: { s: RS.ryan, d: -0.2 },
    flat: { x: 300, z: 0 }                    // his flat, the next morning (the endings only)
  };
  { const [x, z] = roadPos(WORLD_AT.spawn.s, WORLD_AT.spawn.d); Object.assign(DATA.spawn, { x, z, rot: yawIn(WORLD_AT.spawn.s) }); }
  { const [x, z] = roadPos(WORLD_AT.ask.s, WORLD_AT.ask.d); Object.assign(DATA.shrine, { x, z }); Object.assign(DATA.ghostHome, { x, z }); }
  Object.assign(DATA.bounds, (() => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i <= RD.N; i++) { x0 = Math.min(x0, RD.X[i]); x1 = Math.max(x1, RD.X[i]); z0 = Math.min(z0, RD.Z[i]); z1 = Math.max(z1, RD.Z[i]); }
    return { minX: x0 - 16, maxX: x1 + 16, minZ: z0 - 16, maxZ: z1 + 16 }; })());
  /* the models of the game the place stands, and why each is the thing itself (each of episodes 4 and 5: `reuse` stays
     empty). A tree and a lamp are real models (v24.20), never built in code */
  const WORLD_REUSE = {
    w4streetlamp: "the road's street lamps, a grey pole and a head on its arm: episode 4 chapter 4's estate lamp, a Singapore street lamp there and here",
    w52busstop: "the bus stop's shelter at stop 99109: episode 5 chapter 2's Singapore bus shelter, its pole and panel this stop's own",
    w52bin: "the wheeled bin behind the bus stop: episode 5 chapter 2's back-lane bin, a generic 240-litre one with no crest or words",
    w5shrub: "the bushes gone wild along the bank's drain: episode 4 chapter 5's ixora (its estate's beds), a roadside shrub of this island",
    e4banana: "the banana clumps on the hospital's bank: episode 4 chapter 1's banana tree (his own model, credited there)",
    e4palm2far: "the palms at the top of the bank under the forest's edge: episode 4 chapter 1's second palm, its lighter form",
    e4sedanfar: "the taxi waiting at the village's stand (and, made lighter by tools/farbody.cjs as w54carfar, the cars in the car park's far row): episode 4 chapter 1's sedan, its lighter file, as episode 5 chapter 2's taxis were",
    e4moto: "the two motorbikes parked on the hawker centre's forecourt: episode 4 chapter 1's motorbike (and episode 5 chapter 2's coffee shop's), a small commuter bike with no maker's mark"
  };
  /* WHAT STANDS IN UNTIL ITS OWN MODEL LANDS (the tracker's M4): THE TREE is episode 4 chapter 1's yard rain tree drawn
     large, a real tree (never one built in code: v24.20), until the old fig made for this chapter is in the build */
  const WORLD_STANDINS = {
  };
  /* (THE TREE's own model is in the build since 14 Dec 2026, w54tree, and the road's trees are this chapter's own since
     the same day (w54rain, w54ang, each in three bodies: b_xroad.js): episode 4's rain tree, its yard's fuller one and
     episode 4 chapter 4's angsana are no longer loaded by this chapter. If the fig's file failed to land, the road's own
     rain tree would stand large at its place: v4.7, a failed download costs a nicer prop, never the chapter) */
  for (const k of Object.keys(WORLD_REUSE).concat(Object.keys(WORLD_STANDINS))) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE, WORLD_STANDINS);
  Object.assign(DATA.placeholders, WORLD_STANDINS);
  /* THE CHAPTER'S OWN THINGS (the tracker's M4 and M5), by the keys they land under (masters/v32.0/props/keys.json; keys.py
     adds a landed one to `assets`): each stood at its place now, drawn the moment its file is in the build, so nothing
     moves when it lands (v4.7). A key not made yet is simply never drawn (v21.16) */
  const WK = { tree: 'w54tree', treeFar: 'w54treefar' };

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v32.0/assemble.py
       pins episode 5 chapter 1's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,
            assetBytes, rescueTextures, getState, startDecision, worldSfx, warmSounds, soundOff, unifySkeletons,
            makeHellNote, HEAD_RE } = ctx;

    /* (the v21.1 TDZ law: everything a builder or a frame asks for is declared up here, before anything is built) */
    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    let parsePend = 0;                                   // (R51: models being unpacked now: stage.ready waits for none)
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
      world.traverse(o => { if (!o.material) return; for (const m of [].concat(o.material)) if (m && m.forceSinglePass) { if (!users.has(m)) users.set(m, []); users.get(m).push(o); } });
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

    const EYE = 1.62;
    const DEG = Math.PI / 180;
    const world = new THREE.Group(); world.name = 'e5c4'; scene.add(world);
    const solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };
    /* THE ROAD'S EDGES are a curve, and the engine's solids are boxes square to the world: an edge is a row of small
       columns along it, each a box of its own in the list the engine reads (d_play.js blockers), never a mesh: [x, z, half] */
    const edgeCols = [];
    function edgeRun(s0, s1, d, half = 0.3, step = 0.45) { for (let s = s0; s <= s1 + 1e-6; s += step) { const [x, z] = roadPos(s, d); edgeCols.push([x, z, half]); } }
    function edgeAcross(s, d0, d1, half = 0.3, step = 0.45) { for (let d = d0; d <= d1 + 1e-6; d += step) { const [x, z] = roadPos(s, d); edgeCols.push([x, z, half]); } }

    /* ------------------------------------------------- one parse per asset, many of one, a model stood (chapter 3's own,
       as episode 4 and episode 5's chapters copied them), and the merged pieces of what never moves */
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
      const pr = parsedGlb.get(key); parsePend++;
      pr.then(() => setTimeout(() => { parsePend--; }, 0), () => { parsePend--; });
      return pr;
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
    const twinMends = {};
    function mendTwins(key, root) {
      let n = 0;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return;
        const g = m.geometry, pa = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
        if (!pa || !si || !sw) return;
        let mine = 0;
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3 * Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z);   // ~2.5 mm on a body
        const bones = m.skeleton ? m.skeleton.bones : [], near = (a, b2) => { const A = bones[a], B = bones[b2];
          return !A || !B || A === B || A.parent === B || B.parent === A; };   // a joint's own boundary is never mended
        if (!(tol > 0)) return;
        const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1;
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
        mine++;
      }
      return mine;
    }

    /* ------------------------------------------------- the flat's surfaces (none from a picture yet: every one is
       painted below; the table stays so the copied loaders read their own) */
    const SURF = {};
    const surfTex = new Map();
    function surfLoad(name) {
      if (!surfTex.has(name)) {
        const key = 'w4t_' + name;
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

    /* ================================================================ THE PEOPLE: chapter 3's machinery, as episode 4 copied
       it and mended it and episode 5's chapters carry it (one skeleton and several skins a person, the takes at weights, the
       films' poses by the clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the
       levels by the lens, a Meshy rig's spine read as a Mixamo rig's), and its posture laws for a body sat or stood up
       straight. Every one of its laws was learned on those chapters' bodies; see its own notes. The one change
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p54), the last chapter's two (p53) and the
       stand-ins' as their own chapters drew them. */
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
    const NOMIP = /^p(54|53|51|5|4)/;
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
    function skinMats(q) {
      const S = q.skeleton, bones = S.bones, inv = S.boneInverses;
      let L = _svMats.get(q); if (!L || L.length !== bones.length) { L = bones.map(() => new THREE.Matrix4()); _svMats.set(q, L); }
      for (let b = 0; b < bones.length; b++) L[b].multiplyMatrices(bones[b].matrixWorld, inv[b]);
      return L;
    }
    function skinVertex(q, i, target, L) {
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
    const WALKS = /^(walkdance|Run_02|Run_03|Walking|Running)$/;                                 // (the takes that travel: the dancers' walk-dance, the children's two runs)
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
        const f = new THREE.Vector3(d.x, sl, d.z).normalize(), n = sp.level ? new THREE.Vector3(0, -1, 0) : new THREE.Vector3(gx, -1, gz).normalize(); n.addScaledVector(f, -n.dot(f)).normalize();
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
    function mkPerson(key, x, z, ry, o = {}) {
      const P = { key, o, group: new THREE.Group(), ready: false, acts: {}, w: {}, off: {}, offY: {}, cur: o.take || 'Idle_3', fade: 0.4, win: o.win || null,
                  mixer: null, model: null, head: null, hips: null, bone: {}, lv: [null, null, null, null], lvNow: -1, force: null, members: [],
                  hidden: !!o.hidden, driver: !!o.driver, filmT: null, rate: o.rate || 1, phase: o.phase || 0, clock: (o.phase || 0) * 10, then: [],
                  span: null, gaze: null, gazeK: 0, rest: { take: o.take || 'Idle_3', win: o.win ? Object.assign({}, o.win) : null }, talkTake: o.talk || null, actN: 0 };
      P.group.position.set(x, o.y || 0, z); P.group.rotation.y = ry; P.group.visible = false; (o.parent || world).add(P.group);
      people.push(P);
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
          const ys = [], feet = [];
          for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
            const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name));
            const SM = FASTSKIN ? skinMats(q) : null;
            for (let i = 0; i < pos.count; i++) { if (SM) skinVertex(q, i, _pv, SM); else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld); P.group.worldToLocal(_pv); ys.push(_pv.y);
              let fw = 0; for (let c = 0; c < 4; c++) if (foot[si.getComponent(i, c)]) fw += sw.getComponent(i, c); if (fw >= 0.5) feet.push(_pv.y); } }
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
        if (o.upright) uprightInit(P);
        if (o.armRest) armRestInit(P);
        if (o.knees) kneesInit(P);
        if (o.armOut) armOutInit(P);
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
    const DIRS_FOOT = sphereDirs(64), DIRS_BODY = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat([-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x / Math.sqrt(3), y / Math.sqrt(3), z / Math.sqrt(3)]))));
    function groundPoints(P, skins) {
      if (groundPts.has(P.key)) return groundPts.get(P.key);
      /* (each point is kept as WHICH skin and which of its vertices, never the skin itself: every person of one file shares
         this list, and read through the first one's mesh, a crowd's driver was read in somebody else's pose: v26.2) */
      const out = { foot: [], body: [] };
      for (let si0 = 0; si0 < skins.length; si0++) { const q = skins[si0], pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name)), best = new Map();
        for (let i = 0; i < pos.count; i++) { let bj = -1, bw = -1, fw = 0;
          for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c), j = si.getComponent(i, c); if (w > bw) { bw = w; bj = j; } if (foot[j]) fw += w; }
          const isF = fw >= 0.5, key2 = bj * 2 + (isF ? 1 : 0), D = isF ? DIRS_FOOT : DIRS_BODY;
          let B = best.get(key2); if (!B) best.set(key2, B = { f: isF, v: new Float64Array(D.length).fill(-Infinity), i: new Int32Array(D.length).fill(-1) });
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          for (let d = 0; d < D.length; d++) { const u = x * D[d][0] + y * D[d][1] + z * D[d][2]; if (u > B.v[d]) { B.v[d] = u; B.i[d] = i; } } }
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
      for (const nm of (P.o.hdBones || ['Spine2', 'Neck', 'Head'])) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) { bones.push(P.bone[n]); break; } }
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
      H.bones[0].updateWorldMatrix(false, true);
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
        const qb = bindLocal(P, cl); if (qb) S.push({ cl, up, qb, scl: new THREE.Quaternion(), sup: new THREE.Quaternion(), M: {}, fol: cl.children.filter(c => c.isBone && c !== up && /^Drape/.test(c.name)).map(b => ({ b, sv: new THREE.Quaternion() })) }); }
      if (!S.length) { if (asked) console.warn(P.key + ': o.shoulders asked, and no collar bone with its upper arm under it'); return; }
      /* (each take's middle turn of each collar bone, over the window the take is worn in: headDampInit's measure) */
      for (const name in D) { const A = P.acts[name]; if (!A) continue; const d = A.getClip().duration, W = (P.o.shWin && P.o.shWin[name]) || (P.win && P.win[name]), N = 24, acc = S.map(() => [0, 0, 0, 0]), first = [];
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        for (let i = 0; i < N; i++) { A.time = W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : d * i / N; P.mixer.update(0);
          S.forEach((R, j) => { const q = R.cl.quaternion; if (i === 0) first[j] = q.clone();
            const sg = q.x * first[j].x + q.y * first[j].y + q.z * first[j].z + q.w * first[j].w < 0 ? -1 : 1; acc[j][0] += q.x * sg; acc[j][1] += q.y * sg; acc[j][2] += q.z * sg; acc[j][3] += q.w * sg; }); }
        S.forEach((R, j) => { R.M[name] = new THREE.Quaternion(acc[j][0], acc[j][1], acc[j][2], acc[j][3]).normalize(); }); }
      P.shd = { S, take: Object.assign({}, D), on: false };
    }
    function shouldersLay(P) {
      const H = P.shd; if (!H) return;
      let best = null, bw = 0, k = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0 && H.S[0].M[n]) { k += w * H.take[n]; if (w > bw) { bw = w; best = n; } } }
      if (!best || !(k > 1e-4)) return;
      k = Math.min(1, k);
      for (const R of H.S) {
        R.scl.copy(R.cl.quaternion); R.sup.copy(R.up.quaternion);
        /* the collar bone: its bind pose, with the take's motion about its middle laid on it; k of the way there */
        _sdq.copy(R.M[best]).invert().premultiply(R.cl.quaternion); _sdq2.copy(R.qb).multiply(_sdq);
        R.cl.quaternion.slerp(_sdq2, k);
        /* the upper arm: the same turn against the collar bone's parent as before (old collar * old arm = new collar * new arm) */
        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);
        for (const F of R.fol || []) { F.sv.copy(F.b.quaternion); F.b.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(F.sv); }
        R.cl.updateWorldMatrix(false, true);
      }
      H.on = true;
    }
    function riseOff(R, t, which = 'off') {
      const ts = R.ts, V = R[which], n = ts.length; if (t <= ts[0]) return V[0]; if (t >= ts[n - 1]) return V[n - 1];
      let i = 1; while (i < n - 1 && ts[i] < t) i++; const u = (t - ts[i - 1]) / (ts[i] - ts[i - 1]); return V[i - 1] + (V[i] - V[i - 1]) * u;
    }
    function personSettle(P) {
      if (!P.model) return; let ox = 0, oz = 0, oy = 0, rk = 0;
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
      if (name2 && !P.acts[name2]) noTake(P, name2);
      if (name3 && !P.acts[name3]) noTake(P, name3);
      for (const k in P.acts) { const w = k === name ? 1 - (name2 ? k2 : 0) - (name3 ? k3 : 0) : (k === name2 ? k2 : (k === name3 ? k3 : 0)); P.w[k] = w; P.acts[k].setEffectiveWeight(w); }
      const A = P.acts[name], d = A.getClip().duration; A.time = loop ? ((t % d) + d) % d : Math.max(0, Math.min(d - 1e-3, t));
      if (name2 && P.acts[name2]) { const A2 = P.acts[name2], d2 = A2.getClip().duration; A2.time = Math.max(0, Math.min(d2 - 1e-3, t2)); }
      if (name3 && P.acts[name3]) { const A3 = P.acts[name3], d3 = A3.getClip().duration; A3.time = Math.max(0, Math.min(d3 - 1e-3, t3)); }
      P.cur = name; P.filmT = t; armsBack(P); personSettle(P); P.mixer.update(0);
      if (P.hd) headDampLay(P);
      if (P.upr) uprightLay(P);
      if (P.arst) armRestLay(P);
      if (P.upr) uprightArmsLay(P);
      if (P.knees) kneesLay(P);
      if (P.aout) armOutLay(P);
      if (P.shd) shouldersLay(P);
      if (P.lift5) liftLay5(P);
      if (P.restLegs) seatLegsLay(P);
      if (P.restHands && !(P.layK > 0)) restHandsLay(P);
      if (!P.htLate) handsTrue(P);
    }
    /* (v26.18: a person put somewhere stands on the floor that is there: the hall's is 0.48 m up, its steps between; on the
       ground of the Wai Kru that is 0, as it was) */
    function put(P, x, z, ry, y = flatGround(x, z)) { if (!P) return; P.group.position.set(x, y, z); if (ry != null) P.group.rotation.y = ry; }
    const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);                 // the turn that faces a +z-facing body at a point
    /* every frame of play: weights eased on the wall clock, takes run, bodies settled */
    function peopleTick(wdt, live) {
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
        armsBack(P);
        P.mixer.update(wdt * P.rate);
        if (P.hd) headDampLay(P);
        if (P.upr) uprightLay(P);
        if (P.arst) armRestLay(P);
        if (P.upr) uprightArmsLay(P);
        if (P.knees) kneesLay(P);
        if (P.aout) armOutLay(P);
        if (P.shd) shouldersLay(P);
        if (P.lift5) liftLay5(P);
        if (P.gaze || P.gazeK > 0) gazeTick(P, wdt);
        if (P.lay || P.layK > 0) layTick(P, wdt);
        if (P.restLegs) seatLegsLay(P);
        if (P.restHands && !(P.layK > 0)) restHandsLay(P);
        if (!P.htLate) handsTrue(P);
      }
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
        P.span = { name, t0, t1, secs: Math.max(0.05, secs), u: 0, hold: o.hold != null ? o.hold : 0, holdSecs: o.holdSecs > 0 ? o.holdSecs : 0, then: o.then || null, n: ++P.actN };
        take(P, name, o.fade != null ? o.fade : 0.4); P.acts[name].time = t0; P.acts[name].timeScale = 0; });
    }
    function spanTick(P, wdt) {
      const Sp = P.span, A = P.acts[Sp.name]; if (!A) { P.span = null; return; }
      Sp.u = Math.min(1, Sp.u + wdt / Sp.secs);                                 // (wall seconds, whatever the person's own rate: a bow is in time with the ground)
      const d = A.getClip().duration; A.time = Math.max(0, Math.min(d - 1e-3, Sp.t0 + (Sp.t1 - Sp.t0) * smo(Sp.u))); A.timeScale = 0;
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
      lookSave(P);
      const tg = L.target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(L.target[0], L.target[1], L.target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      /* the face's direction now, in the world: the head's turn since its bind, applied to +z */
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      _lkv2.sub(_lkv); _lkv2.y -= L.down * _lkv2.length(); _lkv2.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(_lkv2)))); if (ang < 1e-3) return;
      natLook(P, _lkz, _lkv2, smo(P.gazeK), L.reach, _lkq);
    }
    /* a film's look: the head turned onto a point (or the lens) by k, now, with no clock of its own (after pose()) */
    function lookNow(P, target, k = 1, reach = 0.75, down = 0.03) {
      if (!P || !P.ready || !P.head || !P.headRest || !(k > 0)) return;
      lookSave(P);
      const tg = target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(target[0], target[1], target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      tg.sub(_lkv); tg.y -= down * tg.length(); tg.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(tg)))); if (ang < 1e-3) return;
      natLook(P, _lkz, tg, smo(c01(k)), reach, _lkq);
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
    function armsBack(P) { lookBack(P); if (P.lift5) liftBack5(P); const HT0 = P.ht; if (HT0 && HT0.on) { for (const R of HT0.W) if (R.on) { R.fore.quaternion.copy(R.sf); R.hand.quaternion.copy(R.sh); R.on = false; }
        for (const R of HT0.J) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; }
        for (const R of HT0.K) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; } HT0.on = false; }
      const LG = P.restLegs; if (LG && LG.wrote) { for (const sd in LG.R) { const r = LG.R[sd]; r.up.quaternion.copy(r.qUp); r.fore.quaternion.copy(r.qFore); r.foot.quaternion.copy(r.qFoot);
        if (r.gUp) r.gUp.quaternion.copy(r.qGUp); if (r.gLow) r.gLow.quaternion.copy(r.qGLow); } LG.wrote = false; }
      const A = P.arms; if (A) for (const sd in A) { const a = A[sd];
      if (a.curled) { for (const F of a.fing) F.b.quaternion.copy(F.q); if (a.fingRest) { for (const F of a.fingRest) F.b.quaternion.copy(F.q); a.fingRest = null; } a.curled = false; }
      if (!a.wrote) continue; a.up.quaternion.copy(a.qUp); a.fore.quaternion.copy(a.qFore); a.hand.quaternion.copy(a.qHand); a.wrote = false; }
      const RH0 = P.restHands; if (RH0) for (const sd in RH0.R) { const fl = RH0.R[sd].fol; if (fl) for (const F of fl) if (F.on) { F.b.quaternion.copy(F.q); F.on = false; } }
      /* (the shoulders let down were laid first, under every hand: so they are taken off last) */
      const SH = P.shd; if (SH && SH.on) { for (const R of SH.S) { R.cl.quaternion.copy(R.scl); R.up.quaternion.copy(R.sup); if (R.fol) for (const F of R.fol) F.b.quaternion.copy(F.sv); } SH.on = false; }
      const AO = P.aout; if (AO && AO.on) { for (const R of AO.B) R.b.quaternion.copy(R.sv); AO.on = false; }
      const KN = P.knees; if (KN && KN.on) { KN.hips.position.copy(KN.hp); for (const R of KN.B) R.b.quaternion.copy(R.sv); KN.on = false; }
      const UP = P.upr; if (UP && UP.armsOn) { for (const A of UP.arms) A.b.quaternion.copy(A.sv); UP.armsOn = false; }
      const AR = P.arst; if (AR && AR.on) { for (const R of AR.B) R.b.quaternion.copy(R.sv); AR.on = false; }
      if (UP && UP.on) { for (const R of UP.B) R.b.quaternion.copy(R.sv); UP.on = false; } }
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
      const under = [], feet = { Left: [], Right: [] };
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const role = q.skeleton.bones.map(b => /^(mixamorig:?)?(Hips|(Left|Right)UpLeg)$/.test(b.name) ? 'U' : /^(mixamorig:?)?Left(Foot|Toe\w*)$/.test(b.name) ? 'Left' : /^(mixamorig:?)?Right(Foot|Toe\w*)$/.test(b.name) ? 'Right' : '');
        const SM = FASTSKIN ? skinMats(q) : null;
        for (let i = 0; i < pos.count; i++) { const w = { U: 0, Left: 0, Right: 0 }; for (let c = 0; c < 4; c++) { const r = role[si.getComponent(i, c)]; if (r) w[r] += sw.getComponent(i, c); }
          if (w.U < 0.5 && w.Left < 0.5 && w.Right < 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          if (w.U >= 0.5) under.push([v.y, v.z, v.x]); else feet[w.Left >= 0.5 ? 'Left' : 'Right'].push([v.x, v.y, v.z]); } }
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
      if (P.upr) { uprightLay(P); P.group.updateMatrixWorld(true); }
      /* (his legs where his seat lays them: the lap the hands lie on is theirs) */
      if (P.restLegs) { seatLegsLay(P); P.group.updateMatrixWorld(true); }
      /* (the take's own turns kept, so that what is solved here is taken off again: armsBack) */
      for (const sd in A) { const a = A[sd]; a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
      const loc = (b, out) => { b.getWorldPosition(out); return P.group.worldToLocal(out); };
      const R = {}, rep = {};
      /* how 'lap': his body without his arms, as heights over the ground on a grid in his own frame */
      const CELL = 0.012, X0 = -0.6, Z0 = -0.6, NX = 100, NZ = 112, H = new Float32Array(NX * NZ).fill(-Infinity), v = new THREE.Vector3();
      /* (and the same points in cells of 3 cm, so an arm can be swept through him at its own thickness: clearSeg) */
      const VC = 0.03, vox = new Map(), vk = (x, y, z) => ((Math.floor(x / VC) + 512) * 1024 + (Math.floor(y / VC) + 512)) * 1024 + (Math.floor(z / VC) + 512);
      /* (the heights are his LAP's: nothing over his hip joints by more than 30 cm is read into them. Sought nearer his
         hips, a palm's place came under his face, and the highest thing drawn there was his nose) */
      const hipB = bone('Hips'), LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity;
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const arm = q.skeleton.bones.map(b => /(Shoulder|Arm|Hand)|^Drape/.test(b.name));
        const SM = FASTSKIN ? skinMats(q) : null;
        for (let i = 0; i < pos.count; i++) { let a = 0; for (let c = 0; c < 4; c++) if (arm[si.getComponent(i, c)]) a += sw.getComponent(i, c); if (a > 0.3) continue;
          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v);
          { const k = vk(v.x, v.y, v.z); let L = vox.get(k); if (!L) vox.set(k, L = []); L.push(v.x, v.y, v.z); }
          if (v.y > LAPTOP) continue;
          const cx = Math.round((v.x - X0) / CELL), cz = Math.round((v.z - Z0) / CELL); if (cx < 0 || cz < 0 || cx >= NX || cz >= NZ) continue; if (v.y > H[cz * NX + cx]) H[cz * NX + cx] = v.y; } }
      const H2 = new Float32Array(NX * NZ); for (let cz = 0; cz < NZ; cz++) for (let cx = 0; cx < NX; cx++) { let m = -Infinity; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const x = cx + dx, z = cz + dz; if (x >= 0 && z >= 0 && x < NX && z < NZ && H[z * NX + x] > m) m = H[z * NX + x]; } H2[cz * NX + cx] = m; }
      const top = (x, z) => { const cx = Math.round((x - X0) / CELL), cz = Math.round((z - Z0) / CELL); return cx < 0 || cz < 0 || cx >= NX || cz >= NZ ? -Infinity : H2[cz * NX + cx]; };
      const OUT = K.out != null ? K.out : 0.01, TURN = K.turn != null ? K.turn : 0.2, OFF0 = K.off != null ? K.off : 0.022, RATIO = K.ratio != null ? K.ratio : 0.87;
      const CURL = K.curl || [0.22, 0.38, 0.22], SPREAD = [1.0, 1.06, 1.14, 1.24];
      /* (is anything drawn of him within r of p? and is a segment clear of him at that thickness, from `from` of its
         length on, a ball of radius skipR about skipC aside: the cloth a palm lies on) */
      const nearBody = (p, r) => { const n = Math.ceil(r / VC), cx = Math.floor(p.x / VC), cy = Math.floor(p.y / VC), cz = Math.floor(p.z / VC), r2 = r * r;
        for (let dx = -n; dx <= n; dx++) for (let dy = -n; dy <= n; dy++) for (let dz = -n; dz <= n; dz++) {
          const L = vox.get(((cx + dx + 512) * 1024 + (cy + dy + 512)) * 1024 + (cz + dz + 512)); if (!L) continue;
          for (let i = 0; i < L.length; i += 3) { const x = L[i] - p.x, y = L[i + 1] - p.y, z = L[i + 2] - p.z; if (x * x + y * y + z * z < r2) return true; } }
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
        if (K.follow && K.follow[sd]) { const fl = K.follow[sd].map(nm => P.bone[nm]).filter(b => b && b.parent === a.up.parent).map(b => ({ b, q: new THREE.Quaternion(), on: false })); if (fl.length) R[sd].fol = fl; else console.warn(P.key + ': K.follow names no brother of his ' + sd + ' upper arm'); }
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
    function armHinge(a, target, pdir) {
      if (!(Number.isFinite(target.x + target.y + target.z) && Number.isFinite(pdir.x + pdir.y + pdir.z))) {
        if (!armBad.has(a)) { armBad.add(a); console.warn('armHinge: a target that is not a number, refused'); } return; }
      const G = a.hinge; if (!G) { armTo(a, target, _ahP.copy(target).add(pdir)); return; }
      a.up.updateWorldMatrix(true, true);
      a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW);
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
      _ahQ.setFromRotationMatrix(_ahM); a.up.parent.getWorldQuaternion(_ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));
      a.up.updateWorldMatrix(false, true);
      a.fore.quaternion.setFromAxisAngle(G.h, Math.acos(THREE.MathUtils.clamp(_ahU.dot(_ahV), -1, 1))).multiply(G.rest);
      a.fore.updateWorldMatrix(false, true);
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
      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);
      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];
        if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
        _rhA.copy(r.W); P.group.localToWorld(_rhA); _rhB.copy(r.pdir).applyQuaternion(_rhQ);
        armHinge(a, _rhA, _rhB);
        _rhC.copy(r.f).applyQuaternion(_rhQ); _rhD.copy(r.n).applyQuaternion(_rhQ);
        _ha.crossVectors(_rhD, _rhC); _hm.makeBasis(_ha, _rhD, _rhC); _hm2.makeBasis(r.aL || a.aL, r.nL || a.nL, r.fL || a.fL).transpose(); _hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);
        a.hand.parent.getWorldQuaternion(_hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); a.hand.updateWorldMatrix(false, true);
        if (r.fing.length) { if (!a.fing) a.fing = []; if (!a.curled) { a.fingRest = NOGARB ? restList(a, 'frR', r.fing, 1) : r.fing.map(F => ({ b: F.b, q: F.b.quaternion.clone(), i: 1 })); a.curled = true; }
          for (const F of r.fing) F.b.quaternion.copy(F.q); }
        /* (part of the way, while a gesture fades in or out: each turn eased from the take's own) */
        if (share < 0.999) { if (NOGARB) { _rhT.copy(a.up.quaternion); a.up.quaternion.copy(a.qUp).slerp(_rhT, share);
            _rhT.copy(a.fore.quaternion); a.fore.quaternion.copy(a.qFore).slerp(_rhT, share);
            _rhT.copy(a.hand.quaternion); a.hand.quaternion.copy(a.qHand).slerp(_rhT, share); }
          else for (const [b, q0] of [[a.up, a.qUp], [a.fore, a.qFore], [a.hand, a.qHand]]) { _rhT.copy(b.quaternion); b.quaternion.copy(q0).slerp(_rhT, share); }
          if (a.fingRest) for (const F of a.fingRest) { _rhT.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_rhT, share); }
          a.up.updateWorldMatrix(false, true); }
        /* (v26.18: bones that carry cloth hanging from this arm, and are its upper arm's brothers (his sleeve's drape), are
           given the turn the laying gave the upper arm: left as the take had them, the sleeve stood where the take's arm
           was and the laid arm came through it) */
        if (r.fol) { _rhT.copy(a.qUp).invert().premultiply(a.up.quaternion);
          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }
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
      if (ctx.cullBySphere) ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6);         // a sitter or a stander, and room for a bow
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
    /* A LOOK AS A NECK MAKES IT (R86, R87; Chad, 19 Nov: "neck is too bent", of Amma standing in ending A, and "yellow
       woman's head is too bent and unnatural", of Mala in ending B's floor shot). Two faults, both measured in the code:
       1. A look was laid on the head after the mixer and never taken off. The mixer writes a bone only when its take's
          value changes (the v11.5 law), so on a take run to its end and held (her rise; a kneel held), the head kept the
          last frame's look and the next was laid on top: in a few frames the head swung all the way onto its mark,
          whatever the reach (Amma's chin up into her son's face; Mala's head down onto her mother's). Now each look is
          kept with what it turned (lookSave) and taken off before the next pose is written (lookBack, from armsBack, the
          undo before the mixer), and laid again from the take's own pose.
       2. A look was the shortest turn of the head bone onto its mark, up to 0.9 rad at one joint: a look down and to one
          side is a turn about a slanted axis, which TIPS the head over (Mala's, nearly on its side). Now a look is a turn
          about the chest's own up and a nod over the face's own side axis, never a tip; the turn held within the
          caller's reach and 57 degrees of the chest, the nod within 19 up and 31 down of the chest's level (a real
          neck's comfortable range, inside its full one: flexion and extension about 45 each, rotation about 60 to 80;
          the AAOS's normal values, an elderly neck less); and the neck takes two fifths of it, the head the rest, so the
          bend is spread over the neck as a body's is, not folded at the skull. A reach over 1 rad is a spirit's (the
          one on her back looks at the lens): it keeps the shortest turn. */
    const LOOK_UP = 0.33, LOOK_DOWN = 0.55, LOOK_YAW = 1.0, LOOK_NECK = 0.4;
    const _nlA = new THREE.Vector3(), _nlB = new THREE.Vector3(), _nlU = new THREE.Vector3(), _nlF = new THREE.Vector3(), _nlR = new THREE.Vector3(),
          _nlq = new THREE.Quaternion(), _nlq2 = new THREE.Quaternion(), _nlq3 = new THREE.Quaternion(), _nlq4 = new THREE.Quaternion();
    function neckOf(P) { const p = P.head && P.head.parent; return p && p.isBone && /Neck$/.test(p.name) ? p : null; }
    function lookSave(P) {
      let L = P.lkSave;
      if (!L) { const nb = neckOf(P); L = P.lkSave = { on: false, h: new THREE.Quaternion(), nb, n: new THREE.Quaternion() }; }
      if (L.on) { P.head.quaternion.copy(L.h); if (L.nb) L.nb.quaternion.copy(L.n); }     // (laid again with no pose between: from the same pose)
      else { L.h.copy(P.head.quaternion); if (L.nb) L.n.copy(L.nb.quaternion); L.on = true; }
    }
    function lookBack(P) { const L = P.lkSave; if (!L || !L.on) return; P.head.quaternion.copy(L.h); if (L.nb) L.nb.quaternion.copy(L.n); L.on = false; }
    /* a bone's bind turn, inverted (as headRest): its turn since its bind, applied to +z and +y, is where it faces and its up */
    function boneRest(P, b) {
      if (!b) return null; P.bRest = P.bRest || new Map(); if (P.bRest.has(b)) return P.bRest.get(b);
      let q = null;
      P.group.traverse((o) => { if (q || !o.isSkinnedMesh || !o.skeleton) return; const i = o.skeleton.bones.indexOf(b); if (i < 0) return;
        const m = new THREE.Matrix4().copy(o.skeleton.boneInverses[i]).invert().premultiply(o.bindMatrix);
        q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(m)).invert(); });
      P.bRest.set(b, q); return q;
    }
    /* f: where the face looks now (world), g: where it is asked to (world, unit), s: how far (0..1), hq: the head's world
       turn before this look */
    function natLook(P, f, g, s, reach, hq) {
      const head = P.head, neck = neckOf(P), chest = neck ? neck.parent : head.parent;
      if (reach > 1) {                                       // (a spirit's: the shortest turn, at the head)
        const a = Math.acos(Math.max(-1, Math.min(1, f.dot(g)))); if (a < 1e-3) return;
        _nlq3.setFromUnitVectors(f, g); _nlq2.identity().slerp(_nlq3, s * Math.min(1, reach / a));
        head.parent.getWorldQuaternion(_nlq3); head.quaternion.copy(_nlq3.invert().multiply(_nlq2).multiply(hq)); return;
      }
      const cr = boneRest(P, chest);
      if (cr && chest) { chest.getWorldQuaternion(_nlq); _nlq.multiply(cr); } else P.group.getWorldQuaternion(_nlq);
      _nlF.set(0, 0, 1).applyQuaternion(_nlq); _nlU.set(0, 1, 0).applyQuaternion(_nlq); _nlR.crossVectors(_nlU, _nlF).normalize();
      const yawOf = (v) => Math.atan2(v.dot(_nlR), v.dot(_nlF)), nodOf = (v) => Math.asin(Math.max(-1, Math.min(1, v.dot(_nlU))));
      const fy = yawOf(f), fn = nodOf(f), gy = yawOf(g), gn = nodOf(g), ym = Math.max(LOOK_YAW, reach);
      let dy = Math.atan2(Math.sin(gy - fy), Math.cos(gy - fy)); dy = Math.max(-reach, Math.min(reach, dy));
      dy = Math.max(-ym, Math.min(ym, fy + dy)) - fy;
      let dn = Math.max(-LOOK_DOWN, Math.min(LOOK_UP, gn)) - fn; dn = Math.max(-reach, Math.min(reach, dn));
      dy *= s; dn *= s; if (Math.abs(dy) < 1e-4 && Math.abs(dn) < 1e-4) return;
      _nlq2.setFromAxisAngle(_nlU, dy);                       // the turn, about the chest's up
      _nlA.copy(f).applyQuaternion(_nlq2); _nlB.crossVectors(_nlA, _nlU);
      if (_nlB.lengthSq() < 1e-8) _nlB.copy(_nlR); _nlB.normalize();
      _nlq3.setFromAxisAngle(_nlB, dn).multiply(_nlq2);       // then the nod, about the turned face's side: never a tip
      if (neck && neck.parent) {
        neck.getWorldQuaternion(_nlq4); _nlq.identity().slerp(_nlq3, LOOK_NECK); _nlq4.premultiply(_nlq);   // the neck's share
        neck.parent.getWorldQuaternion(_nlq2); neck.quaternion.copy(_nlq2.invert().multiply(_nlq4));
        _nlq2.copy(_nlq3).multiply(hq); head.quaternion.copy(_nlq4.invert().multiply(_nlq2));          // the head: the whole, less the neck's
      } else {
        _nlq2.copy(_nlq3).multiply(hq); head.parent.getWorldQuaternion(_nlq4); head.quaternion.copy(_nlq4.invert().multiply(_nlq2));
      }
    }
    /* A BODY SAT OR STOOD UP STRAIGHT (o.upright; R42, Chad, 18 Nov 2026: "From the very start of the intro cutscene to the
       gameplay and to the ending cutscene, grandmaster pho has some animations and poses that look unnatural and overly
       hunched with shoulders tightened upwards. Fix it so that he looks more natural."). MEASURED first (tools/probes/
       posture.mjs, on his own body in the takes this chapter has him wear): seated at rest, the first moment of his rise
       from a seat (his hands on his knees) leans his trunk 17.7 degrees forward of the vertical with his neck 27.6 forward,
       the stoop of a man about to push himself up, held as if it were his sitting; his seated talk lifts both collar bones
       25 to 28 degrees over his rest (7.8 and 8.4 cm). A man sitting upright on a stool with his hands on his knees holds
       his trunk within ten degrees of the vertical. So while a take named in o.upright is worn, its trunk is turned back
       about the body's own left-right line by that take's `trunk` degrees (shared out over the three spine bones, so the
       back stays a curve) and its neck by its `head` degrees, weighted by the take's weight (a take fading in or out
       takes its share): a CONSTANT turn per take, so every breath and gesture of the take moves as it did about the new
       stance. Laid after the mixer and the head's damping, before the shoulders and the hands (a hand laid on a knee
       reaches from the shoulder as it now stands: restHands lays it after), taken off by armsBack() before the mixer runs
       again (v11.5), and laid for restHands' own measure of the arms (assemble.py) */
    const _upA = new THREE.Vector3(), _upF = new THREE.Vector3(), _upQ = new THREE.Quaternion(), _upQp = new THREE.Quaternion(), _upV = new THREE.Vector3();
    /* (`hips`: the pelvis turned back about its own joint as a man sits up on his sit bones, each thigh given back the turn
       so his legs lie where they lay (the bow's own way, c_story.js); the whole trunk goes with it as one, so a lean of
       the hips is a lean of the trunk degree for degree. `trunk`: the spine's three bones, shared out. `head`: the neck) */
    function uprightInit(P) {
      const find = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const B = [find(/(^|:|mixamorig)Spine$/i), find(/Spine0?1$/i), find(/Spine0?2$/i)], neck = find(/(^|:|mixamorig)Neck$/i), hips = find(/Hips$/), legs = [find(/LeftUpLeg$/), find(/RightUpLeg$/)];
      if (B.some(b => !b) || !neck || !hips || legs.some(b => !b)) { console.warn(P.key + ': o.upright asked, and its spine is not all there'); return; }
      /* (R88: the head and the collar bones too, for a take that names `chest`, `nod` or `clav`) */
      const head = find(/(^|:|mixamorig)Head$/i), clL = find(/LeftShoulder$/), clR = find(/RightShoulder$/);
      P.upr = { hips, legs, spine: B, neck, head, clL, clR, B: [hips].concat(legs, B, [neck], [head, clL, clR].filter(Boolean)).map(b => ({ b, sv: new THREE.Quaternion() })), take: Object.assign({}, P.o.upright), on: false };
      /* (R88: the upper arms, and the drape that hangs beside the left one from the same collar bone, for a take that names `arms`) */
      const arms = [find(/^(mixamorig:?)?LeftArm$/), find(/^(mixamorig:?)?RightArm$/)].filter(Boolean);
      const drapes = clL ? clL.children.filter(c => c.isBone && /^Drape/.test(c.name)) : [];
      P.upr.arms = arms.concat(drapes).map(b => ({ b, sv: new THREE.Quaternion(), pw: new THREE.Quaternion() })); P.upr.ka = 0; P.upr.armsOn = false;
    }
    const _upW0 = new THREE.Quaternion(), _upW1 = new THREE.Quaternion(), _upD = new THREE.Quaternion();
    function uprightLay(P) {
      const U = P.upr; if (!U) return;
      let tr = 0, hd = 0, hp = 0, ch = 0, nd = 0, cl = 0, cr = 0, ka = 0, dl = 0, dr = 0;
      for (const n in U.take) { const w = P.w[n] || 0, T = U.take[n]; if (w > 0) { tr += w * (T.trunk || 0); hd += w * (T.head || 0); hp += w * (T.hips || 0);
        ch += w * (T.chest || 0); nd += w * (T.nod || 0); cl += w * (T.clavL || 0); cr += w * (T.clavR || 0); ka += w * (T.arms || 0); dl += w * (T.dropL || 0); dr += w * (T.dropR || 0); } }
      U.ka = Math.min(1, ka);
      if (Math.abs(tr) < 1e-3 && Math.abs(hd) < 1e-3 && Math.abs(hp) < 1e-3 && Math.abs(ch) < 1e-3 && Math.abs(nd) < 1e-3 && Math.abs(cl) < 1e-3 && Math.abs(cr) < 1e-3 && Math.abs(dl) < 1e-3 && Math.abs(dr) < 1e-3) return;
      for (const R of U.B) R.sv.copy(R.b.quaternion);
      U.on = true;
      P.group.updateWorldMatrix(true, false); P.group.getWorldQuaternion(_upQ);
      _upF.set(0, 0, 1).applyQuaternion(_upQ); _upF.y = 0; _upF.normalize();
      _upA.set(0, 1, 0).cross(_upF).normalize();                       // (a turn about it by a positive angle leans the body forward)
      /* (R88: where each upper arm hangs from before the back is turned: uprightArmsLay hangs it from there again) */
      if (U.ka > 1e-3) for (const A of U.arms) A.b.parent.getWorldQuaternion(A.pw);
      const turn = (b, deg) => { b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.copy(_upA).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      if (Math.abs(hp) >= 1e-3) { U.hips.getWorldQuaternion(_upW0); turn(U.hips, hp); U.hips.getWorldQuaternion(_upW1);
        _upD.copy(_upW1).invert().multiply(_upW0);                      // (each thigh's turn given back: new hips^-1 * old hips)
        for (const L of U.legs) { L.quaternion.premultiply(_upD); L.updateWorldMatrix(false, true); } }
      if (Math.abs(tr) >= 1e-3) for (const b of U.spine) turn(b, tr / 3);
      /* (R88: the upper back opened: the last two spine bones turned back, two thirds and one third, so the curve between
         the lower back and the upper eases as a back straightening does, not at one joint) */
      if (Math.abs(ch) >= 1e-3) { turn(U.spine[1], ch / 3); turn(U.spine[2], ch * 2 / 3); }
      if (Math.abs(hd) >= 1e-3) turn(U.neck, hd);
      if (Math.abs(nd) >= 1e-3 && U.head) turn(U.head, nd);
      /* (R88: a collar bone drawn back: turned about the vertical, its arm's top carried back with it; a positive turn takes
         either side back) */
      const clav = (b, deg, sgn) => { if (!b || Math.abs(deg) < 1e-3) return; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.set(0, 1, 0).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, sgn * deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      clav(U.clL, cl, 1); clav(U.clR, cr, -1);
      /* (R93, Chad, 19 Nov 2026: "And relax his shoulders by moving it down very slightly": each collar bone turned down
         about the body's forward line by `dropL` and `dropR` degrees, its shoulder going down with it; the arms are hung
         again from where the collar bones stood before (uprightArmsLay), so they hang as they did) */
      const drop = (b, deg, sgn) => { if (!b || Math.abs(deg) < 1e-3) return; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.copy(_upF).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, sgn * deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      drop(U.clL, dl, -1); drop(U.clR, dr, 1);
    }
    /* THE ARMS LEFT HANGING WHERE THE TAKE HUNG THEM (R88, Chad, 19 Nov 2026: "grandmaster pho's shoulders are still too
       bent forward, make it more natural"). A back straightened by the upright lay carries both upper arms with it, the
       hands swung forward of his thighs: photographed from his side on build 34 at the order to take the holy water, his
       left forearm out ahead of his leg and its hand open before it, as no man stands at ease (a hanging arm hangs by its
       weight, whatever his back does). So where a take names `arms` (by its weight), each upper arm, and the drape that
       hangs beside the left one from the same collar bone, is hung again from where its collar bone stood before the lay
       turned it: the arm keeps the turn it has now (the take's, or the rest the arm's hold gave it), only the turn the lay
       put on the back above it is taken away, so every gesture of the take keeps its aim in the room. Laid after the arm's
       hold and before the knees, the arm let out and the shoulders (which hold the upper arm where it then stands), and
       taken off by armsBack() before the arm's hold is (v11.5) */
    function uprightArmsLay(P) {
      const U = P.upr; if (!U || !U.on || !(U.ka > 1e-3) || !U.arms.length) return;
      for (const A of U.arms) { A.b.parent.getWorldQuaternion(_upQp);
        _upQ.copy(_upQp).invert().multiply(A.pw).multiply(A.b.quaternion);   // (the arm's own turn, hung from where its collar bone stood)
        A.sv.copy(A.b.quaternion); A.b.quaternion.slerp(_upQ, U.ka); }
      for (const A of U.arms) A.b.updateWorldMatrix(false, true);
      U.armsOn = true;
    }
    /* AN ARM HELD AT ITS REST under its cloth (o.armRest; R77, Chad, 18 Nov 2026: "his arms and hands keep clipping into
       his robes in many of his poses"). Grandmaster Pho's left arm is under the drape of his robe, and the drape hangs from
       his collar bone on two bones of its own (DrapeArm, DrapeHang: tools/robeskin.mjs's DRAPE family) baked to follow
       the arm in each take; in his standing talk the take's left hand comes up and in, and the drape, which follows it
       only part of the way, opens on his forearm (photographed: the close's word to the family, skin showing through the
       white at his left side). While a take named in o.armRest.takes is worn, the arm's bones and the drape's are laid at
       their turns in his rest (o.armRest.from: a take and its moment, where the drape covers the arm whole), by that take's
       weight: his left hand hangs at his side under the cloth and his right talks. Laid after the upright lay, taken off
       by armsBack() before the mixer runs again (v11.5). Measured once, from the rest take, when the body lands */
    function armRestInit(P) {
      const O = P.o.armRest, A = P.acts[O.from[0]]; if (!A) { console.warn(P.key + ': o.armRest asked, and no rest take ' + O.from[0]); return; }
      const B = []; for (const n in P.bone) if (O.re.test(n)) B.push({ b: P.bone[n], q: new THREE.Quaternion(), sv: new THREE.Quaternion() });
      if (!B.length) { console.warn(P.key + ': o.armRest asked, and no bone answers it'); return; }
      const keep = {}; for (const k in P.acts) keep[k] = [P.acts[k].time, P.acts[k].getEffectiveWeight()];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === O.from[0] ? 1 : 0);
      A.time = Math.min(A.getClip().duration - 1e-3, O.from[1]); P.mixer.update(0);
      for (const R of B) R.q.copy(R.b.quaternion);
      for (const k in keep) { P.acts[k].time = keep[k][0]; P.acts[k].setEffectiveWeight(keep[k][1]); }
      P.mixer.update(0);
      const up = B.find(R => /LeftArm$/.test(R.b.name));
      P.arst = { B, top: up ? up.b.parent : B[0].b.parent, take: Object.assign({}, O.takes), on: false };
    }
    function armRestLay(P) {
      const H = P.arst; if (!H) return;
      let k = 0; for (const n in H.take) k += (P.w[n] || 0) * H.take[n];
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      for (const R of H.B) { R.sv.copy(R.b.quaternion); R.b.quaternion.slerp(R.q, k); }
      H.top.updateWorldMatrix(false, true);                // (the collar bone: the arm and the drape both hang from it)
      H.on = true;
    }
    /* HIS LEFT ARM LET HANG A LITTLE OUT FROM HIS SIDE, STANDING (o.armOut; R77, Chad, 18 Nov 2026: "his arms and hands
       keep clipping into his robes in many of his poses"). Photographed standing in the blessing (build 25, four sides,
       the robe's back faces in red, the pixels read back): his left hand hung through the folds of the robe at his hip,
       a strip of white across it seen from his left, and his own forearm showed in a gap of the drape at his waist. Not my
       upright lay (taken off, more of the forearm showed) nor the drape's hanging band (swung 8 and 15 degrees out, back
       and forward on the live build: the strip stayed, it is the robe at his hip). His whole left arm with the drape over
       it (DrapeArm, DrapeHang: the upper arm's brothers under his collar bone), turned out about his forward line, was
       tried at 4, 7 and 10 degrees: at 7 the hand hangs clear of the robe and nothing of it crosses it, the forearm bare
       from the sleeve to the hand, as a robed man's arm hangs at ease (at 4 a streak of the drape still lay on the forearm;
       10 bought nothing more). Laid while a take named in o.armOut.takes is worn (inside its window: the standing end of
       his rise), by its weight, after the knees and before the shoulders (which hold the upper arm where it then stands),
       and taken off by armsBack() before the mixer runs again (v11.5) */
    const _aoQ = new THREE.Quaternion(), _aoP = new THREE.Quaternion(), _aoV = new THREE.Vector3(), _aoR = new THREE.Quaternion();
    function armOutInit(P) {
      const O = P.o.armOut; let up = null;
      for (const n in P.bone) if (/^(mixamorig:?)?LeftArm$/.test(n)) up = P.bone[n];
      if (!up) { console.warn(P.key + ': o.armOut asked, and no left upper arm'); return; }
      const B = [up].concat((O.follow || []).map(n => P.bone[n]).filter(b => b && b.parent === up.parent)).map(b => ({ b, sv: new THREE.Quaternion() }));
      P.aout = { B, take: Object.assign({}, O.takes), win: O.win || {}, rad: (O.deg || 0) * Math.PI / 180, on: false };
    }
    function armOutLay(P) {
      const H = P.aout; if (!H) return;
      let k = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (!(w > 0)) continue; const W = H.win[n], A = P.acts[n];
        if (W && A && (A.time < W[0] || A.time > W[1])) continue; k += w * H.take[n]; }
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      P.group.updateWorldMatrix(true, false); P.group.getWorldQuaternion(_aoQ);
      _aoV.set(0, 0, 1).applyQuaternion(_aoQ);                    // (his forward: a turn about it by a positive angle takes his left arm out)
      const par = H.B[0].b.parent; par.updateWorldMatrix(true, false); par.getWorldQuaternion(_aoP);
      _aoV.applyQuaternion(_aoP.invert());                         // (in the collar bone's frame, which all of them hang from)
      _aoR.setFromAxisAngle(_aoV.normalize(), H.rad * k);
      for (const R of H.B) { R.sv.copy(R.b.quaternion); R.b.quaternion.premultiply(_aoR); }
      par.updateWorldMatrix(false, true);
      H.on = true;
    }
    /* KNEES STRAIGHT STANDING (o.knees; R76, Chad, 18 Nov 2026: "his knees seem bent even when standing"). MEASURED
       (tools/probes/posture.mjs, KNEE, on 21u): standing at rest the legs that are seen (the grafted ones,
       tools/leggraft.mjs) are bent 9.8 and 11.7 degrees, in his talk 12.7 and 12.2; a man standing at ease holds his knees
       within about 5 (the group photograph of the masters at the Wai Kru, masters/v26.0/ref/waikru-8: every one standing
       straight). Near straight a knee's bend is all in the last millimetres of the leg's reach (from 12 degrees to 4 the
       hip rises 4 mm), so while a take named in o.knees is worn (inside its window) his hips are lifted by what brings
       each grafted knee to `bend` degrees, by the take's weight, and both legs reach again to where his feet stood: his
       rig's (which carries his feet) and the grafted one (which is seen), each knee bending forward, each foot keeping
       its turn. Laid after the arm's hold, taken off by armsBack() before the mixer runs again (v11.5) */
    const _kA = new THREE.Vector3(), _kB = new THREE.Vector3(), _kC = new THREE.Vector3(), _kP = new THREE.Vector3(), _kF = new THREE.Vector3(), _kQ = new THREE.Quaternion();
    const _kD = new THREE.Vector3();
    function kneesInit(P) {
      const O = P.o.knees, bone = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const hips = bone(/^(mixamorig:?)?Hips$/), S = [];
      for (const sd of ['Left', 'Right']) {
        const up = bone(new RegExp('^(mixamorig:?)?' + sd + 'UpLeg$')), leg = bone(new RegExp('^(mixamorig:?)?' + sd + 'Leg$')), foot = bone(new RegExp('^(mixamorig:?)?' + sd + 'Foot$'));
        const gu = bone(new RegExp('^' + sd + 'LegGraftUp$')), gl = bone(new RegExp('^' + sd + 'LegGraftLow$'));
        if (!up || !leg || !foot || !gu || !gl) { console.warn(P.key + ': o.knees asked, and the ' + sd + ' legs are not all there'); return; }
        /* (the grafted shin's end, at the ankle it was solved to reach: his foot, measured in the shin's own frame) */
        P.group.updateWorldMatrix(true, true); foot.getWorldPosition(_kA); const gEnd = new THREE.Object3D(); gl.add(gEnd); gl.worldToLocal(gEnd.position.copy(_kA));
        S.push({ up, leg, foot, gu, gl, gEnd, T: new THREE.Vector3(), Q: new THREE.Quaternion() });
      }
      if (!hips) return;
      const B = []; for (const sd of S) for (const b of [sd.up, sd.leg, sd.foot, sd.gu, sd.gl]) B.push({ b, sv: new THREE.Quaternion() });
      P.knees = { hips, S, B, hp: new THREE.Vector3(), take: Object.assign({}, O.takes), win: O.win || {}, bend: (O.bend != null ? O.bend : 4) * Math.PI / 180, max: O.max || 0.012, on: false,
        own: O.own != null ? O.own * Math.PI / 180 : null };
    }
    function kneesLay(P) {
      const K = P.knees; if (!K) return;
      let k = 0;
      for (const n in K.take) { const w = P.w[n] || 0; if (!(w > 0)) continue; const W = K.win[n], A = P.acts[n];
        if (W && A && (A.time < W[0] || A.time > W[1])) continue; k += w * K.take[n]; }
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      P.group.updateWorldMatrix(true, true);
      let lift = Infinity;
      for (const sd of K.S) {
        sd.foot.getWorldPosition(sd.T); sd.foot.getWorldQuaternion(sd.Q);
        sd.gu.getWorldPosition(_kA); sd.gl.getWorldPosition(_kB); sd.gEnd.getWorldPosition(_kC);
        const a = _kA.distanceTo(_kB), b = _kB.distanceTo(_kC), d = _kA.distanceTo(_kC);
        if (!(d > 0.2)) return;
        const bend = Math.PI - Math.acos(THREE.MathUtils.clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
        if (bend > 0.6) return;                                    // (not standing: a knee bent past 34 degrees is left as the take has it)
        const want = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(K.bend)), up = (_kA.y - _kC.y) / d;
        lift = Math.min(lift, Math.max(0, (want - d) / Math.max(0.5, up)));
      }
      lift = Math.min(lift, K.max) * k;
      if (!(lift > 1e-5) && K.own == null) return;
      if (!(lift > 1e-5)) lift = 0;
      for (const R of K.B) R.sv.copy(R.b.quaternion); K.hp.copy(K.hips.position);
      K.on = true;
      K.hips.getWorldPosition(_kA); _kA.y += lift; K.hips.parent.worldToLocal(_kA); K.hips.position.copy(_kA); K.hips.updateWorldMatrix(false, true);
      const ry = P.group.rotation.y; _kF.set(Math.sin(ry), 0, Math.cos(ry));
      for (const sd of K.S) {
        sd.leg.getWorldPosition(_kP); _kP.addScaledVector(_kF, 0.5);
        /* (R92: his own legs, which his robe follows, are 3.6 to 4.5 cm longer than the grafted ones that are seen, so at
           the same hips and ankles they stood bent 21.6 and 31.1 degrees, the robe pushed forward at the knees, while the
           grafted legs stood at 5.9 and 7.4: measured at the order to take the holy water on build 37. The grafted legs
           cannot reach further, so his hips stay; his own legs reach their ankles on down along the leg until they stand
           at `own` degrees, the ankles the robe's hem hangs from going down with them) */
        let T = sd.T;
        if (K.own != null) { sd.up.getWorldPosition(_kA); const a = _kA.distanceTo(sd.leg.getWorldPosition(_kB)), b = _kB.distanceTo(sd.foot.getWorldPosition(_kC)),
            d = _kA.distanceTo(sd.T), want = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(K.own));
          if (d > 0.2 && d < want) T = _kD.copy(sd.T).sub(_kA).multiplyScalar(1 + (want / d - 1) * k).add(_kA); }
        armTo({ up: sd.up, fore: sd.leg, hand: sd.foot }, T, _kP);
        sd.foot.parent.getWorldQuaternion(_kQ); sd.foot.quaternion.copy(_kQ.invert().multiply(sd.Q)); sd.foot.updateWorldMatrix(false, true);
        sd.gl.getWorldPosition(_kP); _kP.addScaledVector(_kF, 0.5);
        armTo({ up: sd.gu, fore: sd.gl, hand: sd.gEnd }, sd.T, _kP);
      }
    }

    /* ---------------------------------------------- THE GROUND: the road, its footway and its verges are y 0 from the
       village to the hill's foot (the slope and its stair are outside what he walks); his flat's floor is y 0 too */
    function flatGround(x, z) { return 0; }

    /* ---------------------------------------------- THE PAINTED SURFACES' HELPERS (episode 5 chapter 2's own, as chapter 3
       carried them: masters/v31.0/parts/b_world.js, copied as they stand) */
    /* ================================================================ THE SURFACES (painted here, each at its real size: a
       metre of wall is a metre of its picture; the merged pieces' UVs are metres). No lamp is added (v15.1): a surface a lamp
       warms carries that warmth as its own emissive light, and every lamp's light is a painted pool (v9.4) */
    const wCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    const wPic = (c, tu, tv, aniso = 8) => { const t = tex(done(THREE, c, true)); t.repeat.set(1 / tu, 1 / tv); t.anisotropy = aniso; return t; };
    /* soft spots over a ground, wrapping with no seam */
    function wSpots(x, W, H, r, n, k, lo = 8, hi = 34) {
      for (let s = 0; s < n; s++) { const cx0 = r() * W, cy0 = r() * H, q = lo + r() * (hi - lo), dark = r() < 0.55;
        for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { const cx = cx0 + ox, cy = cy0 + oy;
          if (cx + q < 0 || cx - q > W || cy + q < 0 || cy - q > H) continue;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, dark ? `rgba(0,0,0,${k})` : `rgba(255,255,255,${k * 1.2})`); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); } }
    }
    /* plaster painted: an even colour with soft spots */
    function wPaint(hex, seed, spots = 110, k = 0.012) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, spots, k); return c;
    }
    /* a weathered face: the paint, and the dark streaks rain leaves running down from every ledge (the picture is one
       storey tall: its top is the ledge's underside) */
    function wWeather(hex, seed) {
      const [c, x] = wCanvas(256, 512), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 512); wSpots(x, 256, 512, r, 160, 0.025, 10, 50);
      for (let i = 0; i < 26; i++) { const sx = r() * 256, w = 2 + r() * 9, L = 60 + r() * 300, a = 0.04 + r() * 0.08;
        const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(40,36,30,${a})`); g.addColorStop(1, 'rgba(40,36,30,0)');
        x.fillStyle = g; for (const ox of [-256, 0, 256]) x.fillRect(sx + ox, 0, w, L); }
      const g2 = x.createLinearGradient(0, 380, 0, 512); g2.addColorStop(0, 'rgba(30,28,24,0)'); g2.addColorStop(1, 'rgba(30,28,24,0.12)'); x.fillStyle = g2; x.fillRect(0, 380, 256, 132);
      return c;
    }
    /* rectangular tiles (`nu` across, `nv` up), each a little varied, their grout, a few specks */
    function wTiles(W, H, nu, nv, base, grout, seed, vary = 0.08, speck = 0, bond = 0) {
      const [c, x] = wCanvas(W, H), r = rng(seed), TU = W / nu, TV = H / nv, [R, G, Bl] = base;
      x.fillStyle = grout; x.fillRect(0, 0, W, H);
      for (let j = 0; j < nv; j++) for (let i = -1; i < nu; i++) {
        const k = 1 - vary / 2 + r() * vary, ox = (j % 2) * bond * TU;
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(i * TU + ox + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        if (i === -1 && ox > 0) x.fillRect(i * TU + ox + W + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        for (let s = 0; s < speck; s++) { x.fillStyle = r() < 0.5 ? 'rgba(40,36,30,0.22)' : 'rgba(255,255,250,0.2)';
          x.fillRect(i * TU + ox + 2 + r() * (TU - 4), j * TV + 2 + r() * (TV - 4), 1 + r() * 1.6, 1 + r() * 1.6); }
      }
      return c;
    }
    /* boards along u: timber, each board its own shade, a dark joint between, the grain drawn with each */
    function wBoards(seed, base, bw = 32, wrapW = 512, joint = '#2a1c12') {
      const [c, x] = wCanvas(wrapW, 512), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = joint; x.fillRect(0, 0, wrapW, 512);
      for (let j = 0; j * bw < 512; j++) { let px = -r() * 200; const px0 = px;
        while (px < px0 + wrapW) { const L = Math.min(150 + r() * 260, px0 + wrapW - px), k = 0.86 + r() * 0.2, gr = [];
          for (let s = 0; s < 5; s++) gr.push([j * bw + 3 + r() * (bw - 6), (r() - 0.5) * 3, 0.08 + r() * 0.1]);
          for (const off of [0, wrapW, -wrapW]) { const qx = px + off;
            x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(qx + 1, j * bw + 1, L - 2, bw - 2);
            for (const [yy, dy, a] of gr) { x.strokeStyle = `rgba(40,24,12,${a})`; x.lineWidth = 1; x.beginPath(); x.moveTo(qx + 2, yy); x.lineTo(qx + L - 2, yy + dy); x.stroke(); } }
          px += L; } }
      return c;
    }
    /* the same boards standing upright (a teak wall's) */
    function wBoardsUp(seed, base, bw) { const s = wBoards(seed, base, bw), [c, x] = wCanvas(512, 512); x.translate(256, 256); x.rotate(Math.PI / 2); x.drawImage(s, -256, -256); return c; }
    /* POLISHED CONCRETE: a grey screed, clouded where it was troweled, fine aggregate showing, two hairline cracks, scuffs */
    function wConcrete(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#8c8982'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 90, 0.06, 30, 120); wSpots(x, 512, 512, r, 220, 0.04, 4, 16);
      for (let i = 0; i < 5000; i++) { const v = 90 + r() * 90; x.fillStyle = `rgba(${v},${v - 2},${v - 6},${0.15 + r() * 0.25})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      /* two hairline cracks, wandering little from their line; the trowel's faint sweeps */
      for (let k = 0; k < 2; k++) { let px = r() * 512, py = r() * 512; const a0 = r() * Math.PI; x.strokeStyle = 'rgba(46,44,40,0.28)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 26; i++) { const a = a0 + (r() - 0.5) * 0.7; px += Math.cos(a) * 7; py += Math.sin(a) * 7; x.lineTo(px, py); } x.stroke(); }
      for (let i = 0; i < 18; i++) { x.strokeStyle = `rgba(255,255,250,${0.012 + r() * 0.018})`; x.lineWidth = 6 + r() * 10; x.beginPath(); const a = r() * 512, b = r() * 512; x.arc(a, b, 40 + r() * 80, r() * 6, r() * 6 + 0.8); x.stroke(); }
      return c;
    }
    /* OLD BRICK (the café's party wall, its plaster taken back to the brick): 230 x 76 mm bricks in stretcher bond, worn
       lime mortar, each brick its own red, a few soot-dark and a few pale, the last of an old whitewash in patches */
    function wBrick(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed), CH = 512 / 14, BW = 512 / 5;
      /* the mortar: old lime, greyed and recessed (in its own shadow) */
      x.fillStyle = '#6e665a'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 6000; i++) { const v = 80 + r() * 70; x.fillStyle = `rgba(${v},${v - 6},${v - 14},0.35)`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1); }
      const PAL = [[132, 64, 44], [118, 58, 42], [144, 82, 58], [104, 52, 40], [126, 74, 54], [96, 48, 38]];
      for (let j = 0; j < 14; j++) for (let i = -1; i <= 5; i++) {
        const ox = (j % 2) * BW / 2, kind = r(), k = 0.86 + r() * 0.22;
        const [R, G, Bl] = kind < 0.06 ? [70, 42, 34] : PAL[(r() * PAL.length) | 0];
        /* each brick a hand-made one: its edges a little off true, a corner or two knocked */
        const bx = i * BW + ox + 2 + r() * 1.5, by = j * CH + 2 + r() * 1.2, bw = BW - 4 - r() * 2.5, bh = CH - 4 - r() * 1.6;
        for (const wx of [0, 512]) { const X0 = bx - wx; if (X0 + bw < 0 || X0 > 512) continue;
          x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`;
          x.beginPath(); x.moveTo(X0 + (r() < 0.3 ? 3 : 0), by); x.lineTo(X0 + bw, by + (r() < 0.2 ? 2 : 0)); x.lineTo(X0 + bw - (r() < 0.3 ? 3 : 0), by + bh); x.lineTo(X0, by + bh - (r() < 0.2 ? 2 : 0)); x.closePath(); x.fill();
          /* its face: fired unevenly (a darker end, a lighter patch), pitted, a little lime left on it */
          const g = x.createLinearGradient(X0, 0, X0 + bw, 0); const e = r() < 0.5; g.addColorStop(0, `rgba(30,14,8,${e ? 0.22 : 0})`); g.addColorStop(1, `rgba(30,14,8,${e ? 0 : 0.18})`);
          x.fillStyle = g; x.fillRect(X0, by, bw, bh);
          for (let s2 = 0; s2 < 26; s2++) { x.fillStyle = `rgba(${r() < 0.6 ? '30,14,8' : '200,160,130'},${0.06 + r() * 0.12})`; x.fillRect(X0 + r() * bw, by + r() * bh, 1 + r() * 2.5, 1 + r() * 1.5); }
          if (r() < 0.12) { x.fillStyle = `rgba(214,206,190,${0.18 + r() * 0.2})`; x.fillRect(X0 + r() * bw * 0.6, by + r() * bh * 0.5, 6 + r() * 20, 3 + r() * 6); }
          x.strokeStyle = 'rgba(20,10,6,0.25)'; x.lineWidth = 1; x.strokeRect(X0 + 0.5, by + 0.5, bw - 1, bh - 1); }
      }
      return c;
    }
    /* RED QUARRY TILES (the five-foot way): 200 mm squares, terracotta, each its own, worn pale along the walking line,
       dark grout, chips at the corners */
    function wQuarry(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), T = 64;
      x.fillStyle = '#3e2a22'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = 0.8 + r() * 0.3;
        x.fillStyle = `rgb(${(152 * k) | 0},${(72 * k) | 0},${(50 * k) | 0})`; x.fillRect(i * T + 2, j * T + 2, T - 4, T - 4);
        for (let s = 0; s < 30; s++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,20,14' : '220,170,140'},${0.05 + r() * 0.12})`; x.fillRect(i * T + 2 + r() * (T - 6), j * T + 2 + r() * (T - 6), 1 + r() * 3, 1 + r() * 3); }
        if (r() < 0.3) { x.fillStyle = '#4a3026'; x.beginPath(); x.moveTo(i * T + 2, j * T + 2); x.lineTo(i * T + 8 + r() * 6, j * T + 2); x.lineTo(i * T + 2, j * T + 8 + r() * 6); x.fill(); } }
      wSpots(x, 256, 256, r, 40, 0.06, 20, 60);
      return c;
    }
    /* asphalt, with its patches and its stones */
    function wAsphalt(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#34363a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4200; i++) { const v = 30 + r() * 50; x.fillStyle = `rgba(${v},${v},${v + 4},${0.25 + r() * 0.3})`; x.fillRect(r() * 256, r() * 256, 1, 1); }
      wSpots(x, 256, 256, r, 30, 0.05, 20, 70);
      return c;
    }
    /* a roller shutter's slats (painted steel, its paint rubbed back to grey along the slats' edges) */
    function wShutter(base, seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed), [R, G, Bl] = base;
      for (let j = 0; j < 256; j++) { const u = (j % 16) / 16, k = u < 0.12 ? 0.45 : 0.78 + 0.3 * Math.sin(u * Math.PI);
        x.fillStyle = `rgb(${Math.min(255, R * k) | 0},${Math.min(255, G * k) | 0},${Math.min(255, Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${r() < 0.6 ? '120,72,40' : '200,200,196'},${0.1 + r() * 0.2})`; x.fillRect(r() * 64, r() * 256, 1 + r() * 4, 1 + r() * 2); }
      return c;
    }
    /* a folding steel gate's lattice (cut out of its picture: alpha) */
    function wGrille(seed) {
      const [c, x] = wCanvas(128, 256); x.clearRect(0, 0, 128, 256);
      x.strokeStyle = '#3a3c3e'; x.lineCap = 'butt';
      for (const px of [6, 64, 122]) { x.lineWidth = 7; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 256); x.stroke(); }
      x.lineWidth = 4;
      for (let y = -64; y < 320; y += 64) { x.beginPath(); x.moveTo(6, y); x.lineTo(64, y + 32); x.lineTo(122, y); x.moveTo(6, y + 64); x.lineTo(64, y + 32); x.lineTo(122, y + 64); x.stroke(); }
      return c;
    }
    /* a sign's board: its ground, its words (drawn into the world: art, v14.5; generic, never a real name: v9.3) */
    function wSignBoard(ground, ink, words, sub, seed, font = 'bold 54px Georgia, serif') {
      const [c, x] = wCanvas(512, 96), r = rng(seed);
      x.fillStyle = ground; x.fillRect(0, 0, 512, 96); wSpots(x, 512, 96, r, 30, 0.05, 6, 30);
      x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font; x.fillText(words, 256, sub ? 40 : 50);
      if (sub) { x.font = 'bold 20px Arial, Helvetica, sans-serif'; x.fillText(sub, 256, 78); }
      x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 3; x.strokeRect(3, 3, 506, 90);
      return c;
    }
    /* a window's curtain, drawn from behind (lit: a room's lamp behind it) */
    function wCurtain(hex, seed) {
      const [c, x] = wCanvas(128, 128), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 128; i += 2) { const k = 0.6 + 0.4 * Math.abs(Math.sin(i / 128 * Math.PI * (5 + r() * 0.2))); x.fillStyle = `rgba(0,0,0,${0.45 * (1 - k)})`; x.fillRect(i, 0, 2, 128); }
      return c;
    }
    /* an air-conditioner's outdoor unit, its face: white casing, the round fan grille, its louvred side */
    function wACFace(seed) {
      const [c, x] = wCanvas(256, 192), r = rng(seed);
      x.fillStyle = '#d8d8d2'; x.fillRect(0, 0, 256, 192); wSpots(x, 256, 192, r, 40, 0.06, 6, 30);
      x.fillStyle = '#1c1d1e'; x.beginPath(); x.arc(96, 96, 78, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#a8a8a2'; x.lineWidth = 2; for (let q = 14; q < 80; q += 9) { x.beginPath(); x.arc(96, 96, q, 0, Math.PI * 2); x.stroke(); }
      for (let a = 0; a < 8; a++) { x.beginPath(); x.moveTo(96, 96); x.lineTo(96 + 78 * Math.cos(a * Math.PI / 4), 96 + 78 * Math.sin(a * Math.PI / 4)); x.stroke(); }
      x.fillStyle = '#b8b8b2'; for (let y = 24; y < 170; y += 8) x.fillRect(190, y, 50, 3);
      const g = x.createLinearGradient(0, 120, 0, 192); g.addColorStop(0, 'rgba(70,60,40,0)'); g.addColorStop(1, 'rgba(70,60,40,0.3)'); x.fillStyle = g; x.fillRect(0, 120, 256, 72);
      return c;
    }
    /* a woven reed mat (Grandmaster Pho's floor): a two-over-two weave, the reeds pale gold, worn */
    function wReedMat(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const k = 0.82 + r() * 0.22, along = ((i >> 1) + (j >> 1)) % 2;
        x.fillStyle = `rgb(${(196 * k) | 0},${(164 * k) | 0},${(104 * k) | 0})`; x.fillRect(i * 8, j * 8, 8, 8);
        x.fillStyle = 'rgba(60,40,10,0.25)'; if (along) x.fillRect(i * 8, j * 8, 8, 1); else x.fillRect(i * 8, j * 8, 1, 8); }
      x.strokeStyle = 'rgba(120,30,24,0.8)'; x.lineWidth = 6; x.strokeRect(10, 10, 236, 236);
      return c;
    }
    /* a cushion's cloth: deep red, a gold band near its edge, a fine weave */
    function wCushion(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#6a1e1a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.06 + r() * 0.05})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      x.strokeStyle = '#b8903a'; x.lineWidth = 10; x.strokeRect(22, 22, 212, 212); x.lineWidth = 2; x.strokeRect(36, 36, 184, 184);
      return c;
    }
    /* the lobby sofa's faux leather (an old provincial hotel's dark brown PU): a fine pebbled grain, each pebble lit from
       above and shaded under, soft creases where people have sat for years, paler worn patches; wraps with no seam, laid at
       half a metre a picture */
    function wLeather(hex, seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      wSpots(x, 256, 256, r, 70, 0.035, 12, 46);
      for (let i = 0; i < 2600; i++) { const px = r() * 256, py = r() * 256, q = 0.9 + r() * 1.8;
        for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const cx = px + ox, cy = py + oy;
          if (cx < -4 || cx > 260 || cy < -4 || cy > 260) continue;
          x.fillStyle = 'rgba(0,0,0,0.16)'; x.beginPath(); x.ellipse(cx, cy + 0.7, q, q * 0.8, 0, 0, Math.PI * 2); x.fill();
          x.fillStyle = 'rgba(255,236,210,0.07)'; x.beginPath(); x.ellipse(cx, cy - 0.6, q * 0.7, q * 0.5, 0, 0, Math.PI * 2); x.fill(); } }
      for (let i = 0; i < 16; i++) { const x0 = 24 + r() * 208, y0 = 24 + r() * 208, a = r() * Math.PI, L = 18 + r() * 46;
        const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L, mx = (x0 + x1) / 2 + (r() - 0.5) * 16, my = (y0 + y1) / 2 + (r() - 0.5) * 16;
        x.lineCap = 'round'; x.lineWidth = 1.2 + r() * 1.4; x.strokeStyle = `rgba(0,0,0,${0.10 + r() * 0.08})`;
        x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo(mx, my, x1, y1); x.stroke();
        x.lineWidth = 0.8; x.strokeStyle = 'rgba(255,230,200,0.06)';
        x.beginPath(); x.moveTo(x0, y0 - 1.2); x.quadraticCurveTo(mx, my - 1.2, x1, y1 - 1.2); x.stroke(); }
      return c;
    }
    /* a radial pool of light, a soft-edged rectangle, a glow: pictures of light, never a light */
    const poolTex = (() => { const [c, x] = wCanvas(128, 128);
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const rectTex = (() => { const [c, x] = wCanvas(64, 128); x.clearRect(0, 0, 64, 128);
      x.filter = 'blur(4px)'; x.fillStyle = '#ffffff'; x.fillRect(8, 8, 48, 112); return tex(done(THREE, c, false)); })();
    const glowTex = (() => { const [c, x] = wCanvas(64, 64);
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();

    /* ---------------------------------------------- THIS ROAD'S OWN SURFACES (each painted at its real size). STAND-INS
       of the tracker's M1: the real surfaces (the footway's slabs and its joints, the road's patched asphalt and its
       lines, the kerb's worn black and white, the grass, the hedge, the slope) are M5's, made beside the photographs */
    const mAsphalt = M({ map: wPic(wAsphalt(54001), 3.0, 3.0), roughness: 0.92 });
    const mFoot = M({ map: wPic(wConcrete(54002), 2.4, 2.4), roughness: 0.9 });
    const mKerb = M({ color: 0x8a8880, roughness: 0.85 });
    const mGrass = M({ map: wPic(wPaint('#3c4a2c', 54003, 200, 0.03), 2.0, 2.0), roughness: 1 });
    const mHedge = M({ map: wPic(wPaint('#243020', 54004, 220, 0.05), 1.4, 1.4), roughness: 1 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [128, 124, 116], '#4c4a46', 54005, 0.1, 8), 1.0, 1.0), roughness: 0.85 });
    const mWallWhite = M({ map: wPic(wWeather('#cfc8b8', 54006), 3.0, 3.0), roughness: 0.9 });
    const mRust = M({ color: 0x5a3a26, roughness: 0.8, metalness: 0.3 });
    const mStep = M({ map: wPic(wConcrete(54007), 1.2, 1.2), roughness: 0.92 });
    const mFenceWire = M({ color: 0x4a4e4c, roughness: 0.7, metalness: 0.4 });
    const mBoardBlue = M({ color: 0x1c3e8a, roughness: 0.5, emissive: 0x040a18 });
    const mNightWin = B({ color: 0x05060a });
    /* the road at night is painted darker than a day's (the scene's light is one for the whole chapter: a film set painted
       at half the brightness wanted, CLAUDE.md) */
    for (const m of [mAsphalt, mFoot, mKerb, mPave, mStep]) m.color.multiplyScalar(0.6);

    /* ---------------------------------------------- THE GEOMETRY'S HELPERS (episode 5 chapter 2's own, as chapter 3 carried them, copied as they stand) */

    /* ---------------------------------------------- a wall's piece with its picture laid by the world's own metres on every
       face: `faces` 1 +z, 2 -z, 4 +x, 8 -x, 16 top, 32 bottom */
    function boxW(mat, cx, cy, cz, w, h, d, faces = 63) {
      const hw = w / 2, hh = h / 2, hd = d / 2, y0 = cy - hh, y1 = cy + hh;
      if (faces & 1) quad(mat, [cx - hw, y0, cz + hd], [cx + hw, y0, cz + hd], [cx + hw, y1, cz + hd], [cx - hw, y1, cz + hd], cx - hw, y0);
      if (faces & 2) quad(mat, [cx + hw, y0, cz - hd], [cx - hw, y0, cz - hd], [cx - hw, y1, cz - hd], [cx + hw, y1, cz - hd], -(cx + hw), y0);
      if (faces & 4) quad(mat, [cx + hw, y0, cz + hd], [cx + hw, y0, cz - hd], [cx + hw, y1, cz - hd], [cx + hw, y1, cz + hd], -(cz + hd), y0);
      if (faces & 8) quad(mat, [cx - hw, y0, cz - hd], [cx - hw, y0, cz + hd], [cx - hw, y1, cz + hd], [cx - hw, y1, cz - hd], cz - hd, y0);
      if (faces & 16) quad(mat, [cx - hw, y1, cz + hd], [cx + hw, y1, cz + hd], [cx + hw, y1, cz - hd], [cx - hw, y1, cz - hd], cx - hw, -(cz + hd));
      if (faces & 32) quad(mat, [cx - hw, y0, cz - hd], [cx + hw, y0, cz - hd], [cx + hw, y0, cz + hd], [cx - hw, y0, cz + hd], cx - hw, cz - hd);
    }
    /* A VERTICAL QUAD in the plane x = X (z0 to z1, y0 to y1) facing +x (f 1) or -x (f -1), or in the plane z = Z facing
       +z or -z; its picture in metres, or laid once whole (`once`); a CEILING quad facing down */
    function vquadX(mat, X, z0, z1, y0, y1, f, once = false) {
      const a = f > 0 ? [X, y0, z1] : [X, y0, z0], b = f > 0 ? [X, y0, z0] : [X, y0, z1], c = f > 0 ? [X, y1, z0] : [X, y1, z1], d = f > 0 ? [X, y1, z1] : [X, y1, z0];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? -z1 : z0, y0);
    }
    function vquadZ(mat, Z, x0, x1, y0, y1, f, once = false) {
      const a = f > 0 ? [x0, y0, Z] : [x1, y0, Z], b = f > 0 ? [x1, y0, Z] : [x0, y0, Z], c = f > 0 ? [x1, y1, Z] : [x0, y1, Z], d = f > 0 ? [x0, y1, Z] : [x1, y1, Z];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? x0 : -x1, y0);
    }
    const ceilQ = (mat, x0, z0, x1, z1, y) => quad(mat, [x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1], z0, x0);
    /* a quad whose picture is laid on it once, whole (a sign, a face): UVs 0..1 */
    function quadUV(mat, a, b, c, d) {
      const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a quad turned to face up (or down): a roof's top or its underside, whichever way its corners were given */
    function orientQ(mat, a, b, c, d, up) {
      const ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]);
      if ((ny > 0) === up) quad(mat, a, b, c, d); else quad(mat, a, d, c, b);
    }
    /* A BOX WITH ITS EDGES ROUNDED (a cabinet, a fridge, a door: R13's bevel, never a sharp block): a rounded rectangle
       extruded and bevelled by `r`; its pictures in metres; turned ry about y */
    const _rm = new THREE.Matrix4(), _rq = new THREE.Quaternion(), _rv = new THREE.Vector3(), _rs = new THREE.Vector3(1, 1, 1), _ry = new THREE.Vector3(0, 1, 0);
    function rbox(mat, cx, cy, cz, w, h, d, r = 0.01, ry = 0) {
      r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
      const sh = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = -h / 2 + r, y1 = h / 2 - r;
      sh.moveTo(x0, y0); sh.lineTo(x1, y0); sh.lineTo(x1, y1); sh.lineTo(x0, y1); sh.lineTo(x0, y0);
      const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-4, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 2 });
      g.translate(0, 0, -(d - 2 * r) / 2);
      g.computeVertexNormals();
      _rq.setFromAxisAngle(_ry, ry); _rm.compose(_rv.set(cx, cy, cz), _rq, _rs);
      geo(mat, g, _rm);
    }
    /* A TURNED PIECE (a lamp's shade, a stool, a candlestick, a column): a profile [[radius, y], ...] spun about y, its
       picture wrapped once round it; `inside` turns its faces in (a shade's inside) */
    function lathe(mat, prof, x, y, z, n = 24, inside = false, s = 1) {
      const pts = (inside ? prof.slice().reverse() : prof).map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr * s), yy * s));
      const g = new THREE.LatheGeometry(pts, n);
      _rm.makeTranslation(x, y, z); geo(mat, g, _rm);
    }
    /* (R50) a turned piece laid on its side: its axis along x, its profile's y running toward `ax` (1: +x, -1: -x): a door's
       peephole stands out of the door's face, never up from it */
    const _rz = new THREE.Vector3(0, 0, 1);
    function latheX(mat, prof, x, y, z, ax, n = 24) {
      const pts = prof.map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr), yy));
      const g = new THREE.LatheGeometry(pts, n);
      _rq.setFromAxisAngle(_rz, ax > 0 ? -Math.PI / 2 : Math.PI / 2); _rm.compose(_rv.set(x, y, z), _rq, _rs); geo(mat, g, _rm);
    }
    /* A WALL along x (its middle at z = mid, `d` thick) or along z (at x = mid), from a0 to a1, y0 to y1, with openings
       [{ a0, a1, y0, y1 }] cut through it, each with its reveals; every piece solid where it stands on the floor he walks
       (v5.03). o: solid, sides (1 the +z / +x face, 2 the -z / -x face), mat2 (the second side's paint), reveals */
    function wallRun(mat, along, mid, d, a0, a1, y0, y1, opens = [], o = {}) {
      /* (R37: `caps: false` draws no piece's top or underside: a room's own face of a wall the corridor already builds (the
         same box) drew the underside over every door a second time, in the corridor's own plane) */
      const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false, caps = o.caps !== false;
      const cuts = opens.slice().sort((p, q) => p.a0 - q.a0); let at = a0; const hd = d / 2;
      const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        const c = (a + b) / 2, h = yb - ya, yc = (ya + yb) / 2;
        if (along === 'x') {
          if (sides & 1) boxW(mat, c, yc, mid, b - a, h, d, 1); if (sides & 2) boxW(mat2, c, yc, mid, b - a, h, d, 2); if (caps) boxW(mat, c, yc, mid, b - a, h, d, 16 | 32);
          if (sol && solid) solidBox(b - a, Math.max(1.2, h), d, c, Math.max(0.6, yc), mid); }
        else {
          if (sides & 1) boxW(mat, mid, yc, c, d, h, b - a, 4); if (sides & 2) boxW(mat2, mid, yc, c, d, h, b - a, 8); if (caps) boxW(mat, mid, yc, c, d, h, b - a, 16 | 32);
          if (sol && solid) solidBox(d, Math.max(1.2, h), b - a, mid, Math.max(0.6, yc), c); } };
      const reveal = (a, ya, yb, f) => { if (!reveals || yb - ya < 0.005) return;
        if (along === 'x') vquadX(mat, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(mat, a, mid - hd, mid + hd, ya, yb, f); };
      for (const op of cuts) {
        piece(at, op.a0, y0, y1, true); piece(op.a0, op.a1, y0, op.y0, op.y0 > 0.3); piece(op.a0, op.a1, op.y1, y1, false);
        const ya = Math.max(y0, op.y0), yb = Math.min(y1, op.y1); reveal(op.a0, ya, yb, 1); reveal(op.a1, ya, yb, -1);
        at = op.a1; }
      piece(at, a1, y0, y1, true);
      /* (R48, Chad, 12 Dec 2026: "Look at this gap": a run's two ends were never drawn, as every run ended in another wall; the
         bathroom's front wall ends in the room, and through its open end a slit 10 cm wide ran floor to ceiling at the
         corner, into the wall's inside. `ends` draws an end that stands free: 1 the a0 end, 2 the a1 end) */
      const ends = o.ends || 0;
      if (along === 'x') { if (ends & 1) vquadX(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadX(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
      else { if (ends & 1) vquadZ(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadZ(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
    }
    /* a flat card of painted light lying on a surface or standing in the air (never a light: v9.4); a glow round a bulb */
    const pools = [];
    function pool(x, y, z, w, h, color, opacity, o = {}) {
      const m = new THREE.MeshBasicMaterial({ map: o.map || poolTex, color, transparent: true, opacity, depthWrite: false, blending: o.add === false ? THREE.NormalBlending : THREE.AdditiveBlending, fog: o.fog !== false });
      if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); owned.push(q.geometry);
      q.position.set(x, y, z);
      q.rotation.order = 'YXZ';
      if (o.ry != null) q.rotation.y = o.ry;
      q.rotation.x = o.rx != null ? o.rx : -Math.PI / 2;
      if (o.rz != null) q.rotation.z = o.rz;
      q.renderOrder = 2; (o.parent || sideOf(x)).add(q);
      const rec = { q, m, o0: opacity, look: o.look || null }; pools.push(rec); return rec;
    }
    function glow(x, y, z, s, color, opacity, look = null, parent = null) {
      const m = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(m); const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.set(s, s, 1); (parent || sideOf(x)).add(sp);
      const rec = { q: sp, m, o0: opacity, look }; pools.push(rec); return rec;
    }

    /* ---------------------------------------------- the groups, each place's own (the world's tick draws each only while the
       lens stands in it: worldTick) */
    const gR = new THREE.Group(); gR.name = 'the road'; world.add(gR);
    const gD = new THREE.Group(); gD.name = 'his flat, the next morning'; world.add(gD);
    const sideOf = (x) => (x > 150 ? gD : gR);
    const groupAt = (x, z) => sideOf(x);
    const things = {};
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || groupAt(x, z) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }
    /* a strip of ground along the road between two lateral lines (d0 to d1), from s0 to s1, in pieces short enough to
       follow the curve; its picture laid by the world's metres */
    function strip(mat, s0, s1, d0, d1, y = 0, step = 2) {
      for (let s = s0; s < s1 - 1e-6; s += step) { const e = Math.min(s1, s + step);
        const a = roadPos(s, d0), b = roadPos(s, d1), c = roadPos(e, d1), d = roadPos(e, d0);
        quad(mat, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], s, d0); }
    }
    /* a low wall or band standing along the road at lateral d, from s0 to s1, y0 to y1, both faces */
    function band(mat, s0, s1, d, y0, y1, step = 2) {
      for (let s = s0; s < s1 - 1e-6; s += step) { const e = Math.min(s1, s + step), a = roadPos(s, d), b = roadPos(e, d);
        quad(mat, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], s, y0);
        quad(mat, [b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], -e, y0); }
    }

    /* ================================================================ THE ROAD (set B) is BUILT in b_xroad.js (the tracker's
       CP5.1: `roadBuild()`, called at that part's foot once everything it uses is made). Here: its two ends' numbers, the
       lamps' list and their dimming, the walls that keep him on it. SETS A AND D below are still M1's STAND-IN SHELLS
       (CP5.3, CP5.5), never a block figure, every tree and lamp a real model of the game's; set C is b_yhill.js */
    const L0 = -4, L1 = RD.L;
    /* THE WALLS THAT KEEP HIM ON IT: the left verge's edge, the far verge's edge, the hawker centre's front behind the
       opening, the road's end past the stair */
    edgeRun(0, RD.L, XS.left - 0.2); edgeRun(0, RD.L, XS.fence - 0.2);
    edgeAcross(RS.front, XS.left - 0.2, XS.fence - 0.2); edgeAcross(RS.end, XS.left - 0.2, XS.fence - 0.2);
    /* THE LAMPS: filled by roadBuild; `lampK(i, k)` burns one low (the heavy places, the walk back) */
    const LAMPS = [];
    function lampK(i, k) { const Lp = LAMPS[i]; if (!Lp) return; Lp.k = k; const on = lightK('lamps'), dead = Lp.st === 'dead', f = dead ? 0 : (Lp.st === 'flick' ? Lp.fk : 1);
      Lp.pool.m.opacity = Lp.pool.o0 * k * on * f; Lp.head.m.opacity = dead ? 0 : Lp.head.o0 * (0.25 + 0.75 * k) * on * (0.3 + 0.7 * f);
      for (const r of Lp.more || []) r.m.opacity = r.o0 * k * on * f;
      if (Lp.tuft) Lp.tuft.emissiveIntensity = 0.55 * k * on * f; }
    /* A LAMP'S STATE: 'on', 'dead' (nothing of it lit: its pole stands dark), or 'flick' (it burns, and every few seconds
       stutters: lampFlick, on the wall's clock; a film's seek shows whichever instant it lands on: it is weather, not story).
       The road grown stands one dead and one flickering down the long stretch; the way back's game puts others out */
    function lampSet(i, st) { const Lp = LAMPS[i]; if (!Lp) return; Lp.st = st; Lp.fk = 1; lampK(i, Lp.k); }
    const lampAt = (s) => LAMPS.findIndex(Lp => Lp.s === s);
    const lampHash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    function lampFlick(t, i) { const w = 3.7 + (i % 3) * 0.6, n = Math.floor(t / w), u = t - n * w, c = Math.floor(t / 0.07);
      if (lampHash(n * 7.3 + i * 31) < 0.42 || u > 0.85) return 0.94 + 0.06 * lampHash(c * 1.7 + i);      // burning steadily
      return lampHash(c * 3.1 + i * 13) > 0.52 ? 0.06 + 0.3 * lampHash(c * 5.3 + i) : 1; }                 // a stutter: out, on, out
    function lampsTick() { const t = performance.now() / 1000;
      for (const Lp of LAMPS) if (Lp.st === 'flick') { const f = lampFlick(t, Lp.i); if (Math.abs(f - Lp.fk) > 0.01) { Lp.fk = f; lampK(Lp.i, Lp.k); } } }

    /* SET A, THE VILLAGE'S EDGE: built in its own part, b_zvillage.js (CP5.3: the hawker centre's hall, its forecourt, the
       road on to the village's street, the car park and the taxi stand). M1's stand-in stood here until 14 Dec 2026: a lit
       quad, a roof's edge, a strip of paving and one pool of light */
    /* SET C, THE HILL'S FOOT: built in its own part, b_yhill.js (CP5.2); its two measures are kept here, where the films
       and the stage's plan read them (the fence is at the TOP: docs/research/V32.0-CHANGI.md 5) */
    const HILLTOP = { rise: 11, run: 24 };
    /* SET D, HIS FLAT THE NEXT MORNING (a stand-in shell, the endings only: the tracker's CP5.5 builds episode 5 chapter
       1's flat here, its altar, its balcony, the stool and the water): a floor, three walls, the balcony's opening */
    {
      const F = WORLD_AT.flat;
      floor(mPave, F.x - 4, F.z - 5, F.x + 4, F.z + 5, 0);
      boxW(mWallWhite, F.x - 4.06, 1.35, F.z, 0.12, 2.7, 10, 4); boxW(mWallWhite, F.x + 4.06, 1.35, F.z, 0.12, 2.7, 10, 8);
      boxW(mWallWhite, F.x, 1.35, F.z + 5.06, 8, 2.7, 0.12, 2);
      flush(gD);
    }

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light; `worldLight(what, k)` sets one light from a film or the play (null gives it back) */
    const LOOKS_ON = {
      VILLAGE: { lamps: 1, tubes: 1 }, ROAD: { lamps: 1, tubes: 1 }, TREE: { lamps: 1, tubes: 1 }, HILL: { lamps: 1, tubes: 1 },
      MORNING: { lamps: 0, tubes: 0 }
    };
    let lookNameW = 'ROAD';
    const lookOver = {};
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      lookNameW = name;
      for (const p of pools) if (p.look) { const k = lightK(p.look); p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }
      for (const Lp of LAMPS) lampK(Lp.i, Lp.k);
      return true;
    }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens stands in it, and the look following the sky */
    const _camW = new THREE.Vector3();
    let pocketW = '';
    function worldTick(cam) {
      cam.getWorldPosition(_camW);
      const at = _camW.x > 150 ? 'D' : 'R';
      /* (the place the lens stands in is never rightly hidden: when it is (the engine's warm-up shows every hidden thing
         for a frame and turns each back), every place is put right again: episode 5 chapter 3's build 15) */
      const own = at === 'D' ? gD : gR;
      if (at !== pocketW || !own.visible) { pocketW = at; gD.visible = at === 'D'; gR.visible = at === 'R'; }
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
      if (at === 'R') roadCull(_camW);                              // the road's far trees left undrawn (b_xroad.js)
      if (at === 'R') lampsTick();                                  // the lamp that flickers
      if (typeof nightTick === 'function') nightTick();             // the lamps' light on the nine (c_cast.js: the night on the living)
      if (typeof spiritKeep === 'function') spiritKeep();           // a ghost's later body given its look as it lands (c_zgame.js)
      skyTick(_camW, at);                                           // the night's sky stands where the lens is (b_zzsky.js)
      if (at === 'R') hillTick(cam);                                // the board on the hill's fence answers his torch (b_yhill.js)
      if (at === 'R') villageTick(_camW);                           // the village's fans and its crossing's beacons (b_zvillage.js)
    }
    /* (a hook let go only while it is the HEAD of the chain; dispose gives it back while it is the head: d_play.js; R50's
       code review of chapter 2, F1) */
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c4 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('ROAD');

    /* the world as a run begins (and as reset() puts it back): every lamp at its full light */
    function worldRest() {
      for (const Lp of LAMPS) Lp.k = 1;
      for (const k of Object.keys(lookOver)) delete lookOver[k];
      worldLook('ROAD');
    }
    worldRest();

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE NINE (the plan's 8
       and 9: each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start (s, d and
       whether he faces `out`, back toward the village); `line` is where the nine stand behind him then: the s of the head
       of their line and which way it runs (c_cast.js lays them two by two from it) */
    const STATION = {
      /* THE WALK IN: he at the village's last lamp looking down the road, the nine behind him toward the village */
      in:    { at: { s: RS.spawn, d: 0, out: false }, line: { s: RS.spawn - 2.4, dir: -1 } },
      /* AFTER THE FENCE: he at the stair's foot turned back toward the village, the nine loose behind him toward the hill */
      fence: { at: { s: RS.stair - 5, d: 0, out: true }, line: { s: RS.stair - 2.6, dir: 1 } },
      /* THE WAY BACK'S GAME: it begins where THE FENCE's film leaves him, at the stair's foot turned toward the village,
         the nine behind him (the road grown, 14 Dec 2026: the whole stretch to the tree is the game's) */
      back:  { at: { s: RS.stair - 5, d: 0, out: true }, line: { s: RS.stair - 2.6, dir: 1 } },
      /* THE TURN: he at lamp A turned back to Ryan; the eight ahead of him toward the village, turned back too */
      turn:  { at: { s: RS.lampA - 0.5, d: 0.2, out: false }, line: { s: RS.lampA - 3.0, dir: -1 }, ryan: { s: RS.ryan, d: -0.2 } }
    };
    const stationAt = (A) => { const [x, z] = roadPos(A.s, A.d); return { x, z, ry: A.out ? yawOut(A.s) : yawIn(A.s) }; };
    /* where the walk test starts from besides the spawn, what he may walk in, and the grounds a phase changes */
    const ARRIVALS = [{ what: "the stair's foot (THE FENCE's film carries him there)", x: stationAt(STATION.fence.at).x, z: stationAt(STATION.fence.at).z },
                      { what: "the stair's foot again (the way back's game begins again there)", x: stationAt(STATION.back.at).x, z: stationAt(STATION.back.at).z }];
    const PILE_VIA = null;
    const KEEP = { what: 'the road from the village to the foot of the hill', minX: DATA.bounds.minX, maxX: DATA.bounds.maxX, minZ: DATA.bounds.minZ, maxZ: DATA.bounds.maxZ };
    /* (the later grounds: c_play.js fills `enter`, as the play's phases put the world there) */
    const GROUNDS = [];
    /* the sky stands where the lens is (each pocket its own) */
    function worldSkyAt() { return { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, light: worldLight, rest: worldRest, lampK, lampSet, lampAt, LAMPS,
                    place: { RD, RS, XS, WORLD_AT, roadAt, roadPos, roadNear, yawIn, yawOut, faceIn, faceOut },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), pocket: pocketW, waiting: [...waiting], lamps: LAMPS.map(l => +l.k.toFixed(2)) }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5's chapters have them) */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function noMip(THREE, t) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
    /* ================================================================ SET B · NETHERAVON ROAD, BUILT (masters/v32.0/parts/
       b_xroad.js; the tracker's CP5.1; the plan's 4.4 and 6.2). `roadBuild()` is called from b_world.js where the stand-in
       road of M1 stood; everything it lays is placed by the road's own two numbers (s along, d to the right: b_world.js).

       WHAT IT IS BUILT FROM, SAID PLAINLY: the map's line of the real road, the real stop's code and name, the parks board's
       photograph of this road's own kind of tree, and what every such road in Singapore has (a two-lane carriageway with a
       broken white middle line, double yellow lines along both kerbs, precast kerbs, a concrete footway in slabs, a mown
       verge, sodium lamps on grey poles, an open drain with green railings at the foot of a bank, a chain-link boundary
       with a hedge behind it). NO PHOTOGRAPH OF THIS STRETCH ITSELF COULD BE REACHED (14 Dec 2026: street-level pictures
       refused by this machine's network, the trail guides served as web pages), so it is not claimed to be laid beside
       one; his own photographs of the road are asked once (the tracker's 7) and close it if they come.

       ACROSS IT (d, metres right of the footway's middle as he walks in), left to right:
         -19, -12.3   two walls of forest up the hospital's bank (pictures of the far: silhouettes, never looked straight at)
         -12 .. -6.1  the bank's undergrowth, rising 2.4 m
         -6.1 .. -5.2 the open drain (0.7 m deep), its green railing on the near side
         -5.2 .. -1.2 the left verge, mown, the old trees standing in it
         -1.2 .. 1.2  THE FOOTWAY: concrete slabs 2.4 m square
          1.2 .. 2.65 the kerbside verge: the lamps, the road's name plate, the bus stop's hardstanding
          2.65 .. 2.83 the kerb; the road 12.5 cm below it, to 9.77; the far kerb to 9.95
          9.95 .. 11.2 the far verge; the chalets' chain-link fence at 11.2; their hedge to 12.75; their lawn, three
                       chalets with dark tiled roofs, trees, and a far wall of trees at 46 (open to the sea between s 96
                       and 112: CP5.4 fills it)
       No lamp is a light (v9.4, v15.1): each is a painted pool and a glow, as M1 had them. */
    const RY54 = -0.125;                                             // the road's surface under the footway's
    const ROADTREES = [];                                            // every tree stood along it: { g, x, z, on } (roadCull)
    /* the road trees along the footway's bank side, in the road's own metres: [s, d, kind] (r a rain tree, a an angsana; a
       fourth number: how near its fuller body is drawn). ONE TABLE (v16.7): the trees are stood from it below, and the way
       back's game stages its encounters by it (c_zgame.js treeAhead: a crown to hang from, a trunk to step out behind) */
    const RTREES54 = [[34, -3.4, 'r'], [50, -4.5, 'a'], [68, -3.0, 'r'], [84, -4.6, 'a'], [101, -3.2, 'r'], [116, -4.4, 'a'],
                      [153, -4.5, 'a'], [170, -3.3, 'r'], [187, -4.6, 'a'], [204, -3.1, 'r'], [221, -4.4, 'a'], [238, -3.5, 'r'], [253, -4.5, 'a'],
                      [HE(181), -4.6, 'a'], [HE(191), -3.4, 'r', 10], [HE(238), -3.6, 'r', 10], [HE(258), -4.2, 'a']];
    const TUFT54 = {};                                               // each lamp's own grass, by the lamp's place along the road (its glow follows the lamp)
    const ROADBUSH = [];                                             // each stretch of the bank's plants: { x, z, on, ims } (roadCull)

    /* ---------------------------------------------- a ribbon along the road: from s0 to s1, from the lateral d0 at height y0 to
       d1 at y1 (d0 = d1 stands it upright). Its picture is laid u ACROSS (metres from d0's edge, from o.u0) and v ALONG (the
       road's own s), so slab joints, dashes and wheel tracks run true round the bend; o.swap lays u along and v across (a
       wall's picture that runs with the road). It faces up (or, upright, to the left of the walk in); o.flip turns it */
    function ribbon(mat, s0, s1, d0, d1, y0 = 0, y1 = y0, o = {}) {
      const Bt = batchOf(mat), step = o.step || 2, u0 = o.u0 || 0, w = Math.hypot(d1 - d0, y1 - y0);
      for (let s = s0; s < s1 - 1e-6; s += step) {
        const e = Math.min(s1, s + step), a = roadPos(s, d0), b = roadPos(s, d1), c = roadPos(e, d1), d = roadPos(e, d0);
        const A = [a[0], y0, a[1]], Bp = [b[0], y1, b[1]], C = [c[0], y1, c[1]], D = [d[0], y0, d[1]];
        const ux = Bp[0] - A[0], uy = Bp[1] - A[1], uz = Bp[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        const uv = (ac, al) => (o.swap ? [al, ac] : [ac, al]);
        const P = o.flip ? [A, C, Bp, A, D, C] : [A, Bp, C, A, C, D];
        const U = o.flip ? [uv(u0, s), uv(u0 + w, e), uv(u0 + w, s), uv(u0, s), uv(u0, e), uv(u0 + w, e)]
                         : [uv(u0, s), uv(u0 + w, s), uv(u0 + w, e), uv(u0, s), uv(u0 + w, e), uv(u0, e)];
        const k = o.flip ? -1 : 1;
        for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx * k, ny * k, nz * k); Bt.u.push(U[i][0], U[i][1]); }
      }
    }
    /* a point by the road's own numbers, as a three-number place */
    const at3 = (s, d, y = 0) => { const p = roadPos(s, d); return [p[0], y, p[1]]; };

    /* ---------------------------------------------- THE ROAD'S OWN SURFACES, painted here at their real sizes */
    /* THE CARRIAGEWAY, its whole 7 m across and 14 m of its length: fine dark aggregate; two paler, polished wheel tracks a
       lane; the oil line down each lane's middle; trench repairs with sealed edges; sealed cracks; dust and leaf-fall
       along both kerbs. It repeats along the road only */
    function wRoad54(seed) {
      const W = 512, H = 1024, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 7.0, pl = H / 14.0;
      x.fillStyle = '#2c2d30'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 60000; i++) { const v = 22 + r() * 74; x.fillStyle = `rgba(${v},${v},${v + 3},${0.2 + r() * 0.3})`; x.fillRect(r() * W, r() * H, 1, 1); }
      for (const lane of [0, 3.5]) for (const off of [0.95, 2.55]) { const cx = (lane + off) * pm, hw = 0.44 * pm, g = x.createLinearGradient(cx - hw, 0, cx + hw, 0);
        g.addColorStop(0, 'rgba(126,124,118,0)'); g.addColorStop(0.5, 'rgba(126,124,118,0.17)'); g.addColorStop(1, 'rgba(126,124,118,0)'); x.fillStyle = g; x.fillRect(cx - hw, 0, hw * 2, H); }
      for (const lane of [0, 3.5]) { const cx = (lane + 1.75) * pm; for (let y = 0; y < H; y += 5) { const w = (0.22 + r() * 0.22) * pm; x.fillStyle = `rgba(6,6,8,${0.05 + r() * 0.1})`; x.fillRect(cx - w / 2 + (r() - 0.5) * 7, y, w, 6); } }
      /* trench repairs: a newer, blacker asphalt in a long rectangle, its edge sealed with a bead of bitumen */
      for (const [px, py, pw, ph] of [[0.5, 1.6, 1.1, 4.4], [4.3, 8.2, 2.2, 1.3], [2.9, 11.6, 0.8, 3.6]]) for (const oy of [-H, 0, H]) {
        const X0 = px * pm, Y0 = py * pl + oy, Wp = pw * pm, Hp = ph * pl;
        if (Y0 > H || Y0 + Hp < 0) continue;
        x.fillStyle = 'rgba(12,12,14,0.5)'; x.fillRect(X0, Y0, Wp, Hp);
        for (let i = 0; i < Wp * Hp / 22; i++) { const v = 30 + r() * 44; x.fillStyle = `rgba(${v},${v},${v},0.22)`; x.fillRect(X0 + r() * Wp, Y0 + r() * Hp, 1, 1); }
        x.strokeStyle = 'rgba(4,4,5,0.75)'; x.lineWidth = 2.2; x.strokeRect(X0, Y0, Wp, Hp); }
      /* sealed cracks: wandering beads of bitumen */
      for (let k = 0; k < 7; k++) { let px = r() * W, py = r() * H; const a0 = (r() < 0.6 ? Math.PI / 2 : 0) + (r() - 0.5) * 0.5;
        x.strokeStyle = 'rgba(5,5,6,0.6)'; x.lineWidth = 1.6 + r() * 1.2; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 30; i++) { const a = a0 + (r() - 0.5) * 0.9; px += Math.cos(a) * 9; py += Math.sin(a) * 9; x.lineTo(px, py); } x.stroke(); }
      /* the kerbs' dust, and what falls from the trees and is blown to the edge */
      for (const side of [0, 1]) { const g = x.createLinearGradient(side ? W : 0, 0, side ? W - 0.55 * pm : 0.55 * pm, 0);
        g.addColorStop(0, 'rgba(120,104,78,0.34)'); g.addColorStop(1, 'rgba(120,104,78,0)'); x.fillStyle = g; x.fillRect(side ? W - 0.55 * pm : 0, 0, 0.55 * pm, H);
        for (let i = 0; i < 520; i++) { const dx = Math.pow(r(), 2.2) * 0.5 * pm, px = side ? W - 2 - dx : 2 + dx, py = r() * H, a = r() * 6.28, L = 2 + r() * 3.4;
          x.fillStyle = ['rgba(150,112,48,0.75)', 'rgba(118,84,40,0.7)', 'rgba(170,140,66,0.7)', 'rgba(84,62,36,0.75)'][Math.floor(r() * 4)];
          x.beginPath(); x.ellipse(px, py, L, L * 0.42, a, 0, 6.2832); x.fill(); } }
      wSpots(x, W, H, r, 70, 0.045, 24, 110);
      return c;
    }
    /* THE FOOTWAY: one slab, 2.4 m square: broom-finished concrete (the broom drawn across the walk), a tooled joint along
       the slab's end with its pale arris, the two edges dark with algae where the grass keeps them damp, old stains, gum */
    function wFoot54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#86837b'; x.fillRect(0, 0, W, W);
      wSpots(x, W, W, r, 80, 0.06, 30, 130); wSpots(x, W, W, r, 200, 0.04, 4, 18);
      for (let i = 0; i < 9000; i++) { const v = 84 + r() * 96; x.fillStyle = `rgba(${v},${v - 2},${v - 7},${0.14 + r() * 0.24})`; x.fillRect(r() * W, r() * W, 1 + r(), 1); }
      for (let y = 0; y < W; y += 2) { x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,250'},${0.012 + r() * 0.03})`; x.fillRect(0, y + r(), W, 1); }
      for (const side of [0, 1]) { const g = x.createLinearGradient(side ? W : 0, 0, side ? W - 46 : 46, 0);
        g.addColorStop(0, 'rgba(24,34,20,0.62)'); g.addColorStop(0.4, 'rgba(30,38,24,0.26)'); g.addColorStop(1, 'rgba(30,38,24,0)'); x.fillStyle = g; x.fillRect(side ? W - 46 : 0, 0, 46, W);
        for (let i = 0; i < 420; i++) { const q = 0.8 + r() * 2.6, px = side ? W - r() * r() * 34 : r() * r() * 34, py = r() * W;
          x.fillStyle = `rgba(${20 + r() * 16},${32 + r() * 18},${18 + r() * 10},${0.16 + r() * 0.2})`; x.beginPath(); x.ellipse(px, py, q, q * (0.5 + r() * 0.5), r() * 3, 0, 6.2832); x.fill(); } }
      for (let i = 0; i < 9; i++) { const px = 40 + r() * (W - 80), py = r() * W, q = 14 + r() * 40, g = x.createRadialGradient(px, py, 0, px, py, q);
        g.addColorStop(0, `rgba(40,36,30,${0.14 + r() * 0.14})`); g.addColorStop(1, 'rgba(40,36,30,0)'); x.fillStyle = g; x.fillRect(px - q, py - q, q * 2, q * 2); }
      for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(22,22,22,${0.5 + r() * 0.3})`; x.beginPath(); x.ellipse(50 + r() * (W - 100), r() * W, 2.2 + r() * 2.4, 1.8 + r() * 2, r() * 3, 0, 6.2832); x.fill(); }
      { let px = 120 + r() * 240, py = 0; x.strokeStyle = 'rgba(40,38,34,0.42)'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 40; i++) { px += (r() - 0.5) * 16; py += 6 + r() * 10; x.lineTo(px, py); if (py > W * 0.7) break; } x.stroke(); }
      /* the joint across the walk, at the slab's end (the picture's top and bottom edge meet in it) */
      x.fillStyle = 'rgba(22,22,20,0.9)'; x.fillRect(0, 0, W, 2.4); x.fillRect(0, W - 2.4, W, 2.4);
      x.fillStyle = 'rgba(210,206,196,0.28)'; x.fillRect(0, 2.4, W, 1.6); x.fillRect(0, W - 4, W, 1.6);
      return c;
    }
    /* MOWN GRASS at night, 3 m square: short blades in a dozen greens, the sun-dried ones straw, bare earth worn through,
       and the fallen leaves nobody sweeps off a verge */
    function wGrass54(seed, leaf = 260) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#2f3a22'; x.fillRect(0, 0, W, W);
      wSpots(x, W, W, r, 120, 0.07, 16, 90);
      for (let i = 0; i < 6; i++) { const px = r() * W, py = r() * W, q = 18 + r() * 44; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, q);
        g.addColorStop(0, 'rgba(74,60,42,0.5)'); g.addColorStop(1, 'rgba(74,60,42,0)'); x.fillStyle = g; x.fillRect(px + ox - q, py + oy - q, q * 2, q * 2); } }
      x.lineCap = 'round';
      for (let i = 0; i < 26000; i++) { const px = r() * W, py = r() * W, a = -Math.PI / 2 + (r() - 0.5) * 1.5, L = 2.5 + r() * 5, t = r();
        x.strokeStyle = t < 0.08 ? `rgba(${128 + r() * 40},${120 + r() * 30},${60 + r() * 20},0.5)` : `rgba(${34 + r() * 46},${52 + r() * 60},${22 + r() * 26},${0.4 + r() * 0.4})`;
        x.lineWidth = 0.8 + r() * 0.7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
      for (let i = 0; i < leaf; i++) { const px = r() * W, py = r() * W, L = 2.4 + r() * 3.6;
        x.fillStyle = ['rgba(142,104,44,0.85)', 'rgba(110,78,36,0.8)', 'rgba(164,134,60,0.8)', 'rgba(78,56,32,0.85)', 'rgba(126,60,30,0.7)'][Math.floor(r() * 5)];
        x.beginPath(); x.ellipse(px, py, L, L * 0.45, r() * 6.28, 0, 6.2832); x.fill(); }
      return c;
    }
    /* A PRECAST KERB, 0.3 m of its face and top by one unit's length (0.92 m): weathered concrete, a joint at the unit's end,
       tyre-black rubbed along its road edge */
    function wKerb54(seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed);
      x.fillStyle = '#8f8c84'; x.fillRect(0, 0, 64, 256);
      for (let i = 0; i < 2600; i++) { const v = 96 + r() * 80; x.fillStyle = `rgba(${v},${v - 2},${v - 6},${0.16 + r() * 0.24})`; x.fillRect(r() * 64, r() * 256, 1, 1); }
      wSpots(x, 64, 256, r, 24, 0.09, 6, 30);
      { const g = x.createLinearGradient(64, 0, 34, 0); g.addColorStop(0, 'rgba(14,14,14,0.5)'); g.addColorStop(1, 'rgba(14,14,14,0)'); x.fillStyle = g; x.fillRect(34, 0, 30, 256); }
      x.fillStyle = 'rgba(20,20,18,0.92)'; x.fillRect(0, 0, 64, 2); x.fillRect(0, 254, 64, 2);
      x.fillStyle = 'rgba(40,52,30,0.35)'; for (let i = 0; i < 40; i++) x.fillRect(r() * 64, r() < 0.5 ? r() * 6 : 250 + r() * 6, 2 + r() * 4, 1 + r() * 2);
      return c;
    }
    /* ROAD PAINT, worn: the thermoplastic's own grain, chipped where tyres cross it (its colour is the material's) */
    function wPaint54(seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed);
      x.fillStyle = '#e8e6de'; x.fillRect(0, 0, 64, 256);
      for (let i = 0; i < 1500; i++) { const v = 150 + r() * 90; x.fillStyle = `rgba(${v},${v},${v - 6},${0.2 + r() * 0.3})`; x.fillRect(r() * 64, r() * 256, 1 + r(), 1 + r()); }
      for (let i = 0; i < 46; i++) { const q = 1.5 + r() * 5; x.fillStyle = `rgba(40,40,42,${0.35 + r() * 0.4})`; x.beginPath(); x.ellipse(r() * 64, r() * 256, q, q * (0.4 + r() * 0.6), r() * 3, 0, 6.2832); x.fill(); }
      return c;
    }
    /* FALLEN LEAVES, a drift of them 2 m across on clear glass (the picture's own alpha): dry leaves 4 to 7 cm long, each
       a pointed blade with its midrib, in the browns and dull yellows of a week on the ground; the rain tree's own
       leaflets, a centimetre long, scattered among them; a few twigs. Thick at its middle, thinning out.
       (The first drift was painted as plain ovals in bright orange, red and green: sweets on a pavement, seen in its own
       picture looking down, 14 Dec 2026) */
    function wLitter54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.clearRect(0, 0, W, W);
      const spot = () => { const a = r() * 6.2832, q = Math.pow(r(), 0.75) * 240; return [W / 2 + Math.cos(a) * q, W / 2 + Math.sin(a) * q, q]; };
      for (let i = 0; i < 26; i++) { const [px, py, q] = spot(); if (r() < q / 300) continue; const a = r() * 6.2832, L = 14 + r() * 26;
        x.strokeStyle = `rgba(${52 + r() * 24},${40 + r() * 16},${28 + r() * 10},0.95)`; x.lineWidth = 1.2 + r() * 1.2; x.lineCap = 'round';
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
      for (let i = 0; i < 620; i++) { const [px, py, q] = spot(); if (r() < q / 290) continue; const a = r() * 6.2832, L = 2.2 + r() * 1.6;
        x.fillStyle = [`rgb(${110 + r() * 30},${96 + r() * 24},${40 + r() * 14})`, `rgb(${84 + r() * 20},${70 + r() * 18},${36 + r() * 10})`, `rgb(${64 + r() * 20},${72 + r() * 22},${34 + r() * 12})`][Math.floor(r() * 3)];
        x.beginPath(); x.ellipse(px, py, L, L * 0.42, a, 0, 6.2832); x.fill(); }
      for (let i = 0; i < 330; i++) { const [px, py, q] = spot(); if (r() < q / 270) continue; const a = r() * 6.2832, L = 5 + r() * 4.2, wd = L * (0.3 + r() * 0.16), t = r();
        const col = t < 0.5 ? [86 + r() * 26, 62 + r() * 18, 34 + r() * 10] : t < 0.8 ? [64 + r() * 20, 46 + r() * 14, 28 + r() * 8] : t < 0.93 ? [118 + r() * 26, 98 + r() * 20, 44 + r() * 12] : [70 + r() * 16, 78 + r() * 20, 36 + r() * 10];
        x.save(); x.translate(px, py); x.rotate(a);
        x.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`;
        x.beginPath(); x.moveTo(-L, 0); x.quadraticCurveTo(0, -wd * 1.9, L, 0); x.quadraticCurveTo(0, wd * 1.9, -L, 0); x.fill();
        x.strokeStyle = 'rgba(28,20,12,0.6)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(-L, 0); x.lineTo(L * 1.18, 0); x.stroke();
        x.strokeStyle = 'rgba(255,236,190,0.12)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(-L * 0.6, -wd * 0.45); x.quadraticCurveTo(0, -wd * 0.95, L * 0.6, -wd * 0.45); x.stroke();
        x.restore(); }
      return c;
    }
    /* CHAIN-LINK, 0.4 m of it: galvanised wire 4 mm thick in diamonds 6.7 cm across, on clear glass (the first was drawn a
       centimetre thick and near white: a garden trellis, seen in its own picture at the fence) */
    function wMesh54() {
      const W = 256, [c, x] = wCanvas(W, W);
      x.clearRect(0, 0, W, W); x.lineCap = 'square';
      for (const pass of [0, 1]) { x.strokeStyle = pass ? '#6e746c' : '#2a2e2a'; x.lineWidth = pass ? 2.4 : 3.4; const o = pass ? 0 : 0.8;
        for (let k = -W; k <= W * 2; k += W / 6) { x.beginPath(); x.moveTo(k + o, 0); x.lineTo(k + W + o, W); x.stroke(); x.beginPath(); x.moveTo(k + o, W); x.lineTo(k + W + o, 0); x.stroke(); } }
      return c;
    }
    /* A CLIPPED HEDGE's face, 1.6 m of it: small dark leaves, lapped, a few catching light */
    function wLeaves54(seed, base = [20, 34, 18], bright = 0.12) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; x.fillRect(0, 0, W, W);
      wSpots(x, W, W, r, 140, 0.12, 10, 60);
      for (let i = 0; i < 9000; i++) { const px = r() * W, py = r() * W, L = 3 + r() * 5, a = r() * 6.28, t = r();
        const g = t < bright ? [70 + r() * 40, 98 + r() * 44, 46 + r() * 20] : [base[0] - 8 + r() * 30, base[1] - 10 + r() * 44, base[2] - 8 + r() * 20];
        x.fillStyle = `rgba(${g[0] | 0},${g[1] | 0},${g[2] | 0},${0.55 + r() * 0.4})`;
        for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { if (px + ox < -8 || px + ox > W + 8 || py + oy < -8 || py + oy > W + 8) continue;
          x.beginPath(); x.ellipse(px + ox, py + oy, L, L * 0.5, a, 0, 6.2832); x.fill(); } }
      return c;
    }
    /* A WALL OF TREES seen far off at night, 40 m of it: crowns heaped against the sky as one dark shape on clear glass, a
       little of the sky's light on their tops. A picture of the far, never looked straight at (v24.22) */
    function wTreeWall54(seed, crowns = 46) {
      const W = 1024, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.clearRect(0, 0, W, H);
      const blob = (px, py, q, col) => { for (const ox of [-W, 0, W]) { if (px + ox + q < 0 || px + ox - q > W) continue; x.fillStyle = col; x.beginPath(); x.ellipse(px + ox, py, q, q * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill(); } };
      x.fillStyle = '#0b0f0b'; x.fillRect(0, H * 0.52, W, H * 0.48);
      for (let i = 0; i < crowns; i++) { const px = r() * W, top = H * (0.1 + r() * 0.34), q = 44 + r() * 70;
        blob(px, top + q * 0.6, q, '#0b0f0b');
        for (let k = 0; k < 9; k++) blob(px + (r() - 0.5) * q * 1.9, top + q * (0.3 + r() * 1.1), q * (0.28 + r() * 0.34), '#0b0f0b'); }
      /* the crowns' tops, where the lit sky reaches the leaves: only inside the shape */
      x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 2600; i++) { const px = r() * W, py = H * (0.06 + r() * 0.6), q = 3 + r() * 9;
        x.fillStyle = `rgba(${40 + r() * 26},${52 + r() * 30},${40 + r() * 20},${0.05 + r() * 0.1})`; x.beginPath(); x.ellipse(px, py, q, q * 0.6, 0, 0, 6.2832); x.fill(); }
      { const g = x.createLinearGradient(0, H * 0.4, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
      x.globalCompositeOperation = 'source-over';
      return c;
    }
    /* A CLUMP OF THOSE TREES, 12 m of it, rising from nothing at either side and as tall as the wall's tallest crown across
       its middle: stood before a far wall's end, which it hides */
    function wTreeClump54(seed) {
      const W = 512, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.clearRect(0, 0, W, H);
      const env = (u) => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.55);     // 0 at either side, 1 across the middle
      x.fillStyle = '#0b0f0b';
      x.beginPath(); x.moveTo(0, H);
      for (let i = 0; i <= 64; i++) { const u = i / 64; x.lineTo(u * W, H * (1 - 0.8 * env(u))); }
      x.lineTo(W, H); x.closePath(); x.fill();
      for (let i = 0; i < 38; i++) { const u = 0.05 + r() * 0.9, e = env(u), qr = (22 + r() * 40) * (0.4 + 0.6 * e);
        const px = Math.min(W - qr * 1.4 - 3, Math.max(qr * 1.4 + 3, u * W)), top = H * (1 - (0.83 + r() * 0.11) * e);
        x.beginPath(); x.ellipse(px, top + qr * 0.6, qr, qr * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill();
        for (let k = 0; k < 7; k++) { const q2 = qr * (0.28 + r() * 0.34), bx = Math.min(W - q2 - 2, Math.max(q2 + 2, px + (r() - 0.5) * qr * 1.9));
          x.beginPath(); x.ellipse(bx, Math.min(H - 2, top + qr * (0.3 + r() * 1.1)), q2, q2 * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill(); } }
      x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 900; i++) { const px = r() * W, py = H * (0.04 + r() * 0.62), q2 = 3 + r() * 9;
        x.fillStyle = `rgba(${40 + r() * 26},${52 + r() * 30},${40 + r() * 20},${0.05 + r() * 0.1})`; x.beginPath(); x.ellipse(px, py, q2, q2 * 0.6, 0, 0, 6.2832); x.fill(); }
      { const g = x.createLinearGradient(0, H * 0.4, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
      x.globalCompositeOperation = 'source-over';
      return c;
    }
    /* CLAY ROOF TILES in courses, 2 m of them: each tile its own shade, lichen-dark in the laps */
    function wTile54(seed) {
      const W = 256, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#4a2a20'; x.fillRect(0, 0, W, W);
      for (let row = 0; row < 8; row++) for (let col = -1; col < 9; col++) { const tx0 = col * 32 + (row % 2) * 16, ty0 = row * 32, v = r();
        x.fillStyle = `rgb(${(74 + v * 34) | 0},${(40 + v * 16) | 0},${(30 + v * 12) | 0})`; x.fillRect(tx0 + 1, ty0 + 1, 30, 30);
        const g = x.createLinearGradient(0, ty0, 0, ty0 + 32); g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(tx0, ty0, 32, 32); }
      wSpots(x, W, W, r, 60, 0.1, 8, 40);
      return c;
    }

    /* ---------------------------------------------- a low house with a hipped roof, stood by the road's numbers: its long side
       along the road, `front` the side toward it. Walls of weathered render, a tiled roof with eaves, dark windows; `lit`
       gives it one curtained window with a lamp behind and a porch light (painted: no light is added) */
    function chalet54(M_, s, d, len, dep, o = {}) {
      const R = roadAt(s), c = roadPos(s, d), tx = R.tx, tz = R.tz, nx = -R.tz, nz = R.tx;
      const P = (u, v, y) => [c[0] + tx * u + nx * v, y, c[1] + tz * u + nz * v];
      const hl = len / 2, hd = dep / 2, wh = 2.9, ev = 0.75, rh = wh + (hd + ev) * 0.52;
      /* walls (the road sees the one toward it and the two ends) */
      quad(M_.wall, P(hl, -hd, 0), P(-hl, -hd, 0), P(-hl, -hd, wh), P(hl, -hd, wh));
      quad(M_.wall, P(-hl, hd, 0), P(hl, hd, 0), P(hl, hd, wh), P(-hl, hd, wh));
      quad(M_.wall, P(-hl, -hd, 0), P(-hl, hd, 0), P(-hl, hd, wh), P(-hl, -hd, wh));
      quad(M_.wall, P(hl, hd, 0), P(hl, -hd, 0), P(hl, -hd, wh), P(hl, hd, wh));
      /* the roof: two long slopes and two hips, the eaves out past the walls */
      const el = hl + ev, ed = hd + ev, rl = Math.max(0.4, hl - hd);
      planar(M_.roof, [P(el, -ed, wh), P(-el, -ed, wh), P(-rl, 0, rh), P(rl, 0, rh)]);
      planar(M_.roof, [P(-el, ed, wh), P(el, ed, wh), P(rl, 0, rh), P(-rl, 0, rh)]);
      tri(M_.roof, P(-el, -ed, wh), P(-el, ed, wh), P(-rl, 0, rh));
      tri(M_.roof, P(el, ed, wh), P(el, -ed, wh), P(rl, 0, rh));
      /* the eaves' underside, so the roof has a thickness from the road */
      quad(M_.dark, P(-el, -ed, wh), P(el, -ed, wh), P(el, -hd, wh - 0.02), P(-el, -hd, wh - 0.02));
      /* windows and a door on the road's side, 2 cm proud of the wall (never on its plane: v19.3) */
      const f = -hd - 0.02;
      for (const u of [-hl + 1.5, -hl + 4.0, hl - 2.6]) quad(o.lit != null && Math.abs(o.lit - u) < 0.05 ? M_.lamp : M_.pane, P(u + 0.6, f, 1.0), P(u - 0.6, f, 1.0), P(u - 0.6, f, 2.2), P(u + 0.6, f, 2.2));
      quad(M_.pane, P(0.55, f, 0), P(-0.45, f, 0), P(-0.45, f, 2.1), P(0.55, f, 2.1));
      if (o.lit != null) { const w = P(o.lit, f - 0.02, 1.6); glow(w[0], w[1], w[2], 2.2, 0xffc890, 0.3, 'lamps', gR);
        const pl = P(1.4, -hd - 0.5, 2.5); glow(pl[0], pl[1], pl[2], 1.0, 0xffdcae, 0.8, 'lamps', gR);
        const pg = P(1.4, -hd - 1.6, 0.03); pool(pg[0], pg[1], pg[2], 6, 5, 0xffc890, 0.22, { look: 'lamps', parent: gR }); }
    }

    /* ================================================================ THE BUILDING OF IT */
    function roadBuild() {
      /* (the bank, its drain and its plants run from the village to where the hill rises, B0 to B1, and again past it
         round the bend, C0 to C1; the hill between them is CP5.2's: b_yhill.js) */
      const q = rng(54100), B0 = 18, B1 = HE(184), C0 = HE(232), C1 = HE(262), BANKS = [[B0, B1], [C0, C1]];
      /* (THE TREE's roots lie across the drain's line, 7 m of them: the trench goes into a pipe each side of them, a
         headwall at each end as at the bank's own ends, its railing stops there, and the verge runs on to the bank's
         foot between) */
      const TG0 = RS.tree - 5.6, TG1 = RS.tree + 5.6, DRAINS = [[B0, TG0], [TG1, B1], [C0, C1]];
      const RD0 = XS.kerb + 0.03, RD1 = XS.far - 0.03, MID = (XS.kerb + XS.far) / 2;
      const night = (m, k = 0.6) => { m.color.multiplyScalar(k); return m; };
      /* (painted darker than a day's: the scene's light is one for the whole chapter and the torch adds to it) */
      const mRoad = night(M({ map: wPic(wRoad54(54101), 7.0, 14.0), roughness: 0.94 }));
      const mFootW = night(M({ map: wPic(wFoot54(54102), 2.4, 2.4), roughness: 0.9 }));
      const mVerge = night(M({ map: wPic(wGrass54(54103), 3.0, 3.0), roughness: 1 }), 0.7);
      const mLawn = night(M({ map: wPic(wGrass54(54104, 40), 4.0, 4.0), roughness: 1 }), 0.45);
      const mKerbW = night(M({ map: wPic(wKerb54(54105), 0.3, 0.92), roughness: 0.88 }));
      const mLineW = night(M({ map: wPic(wPaint54(54106), 0.24, 1.0), roughness: 0.7 }), 0.62);
      const mLineY = night(M({ map: wPic(wPaint54(54107), 0.24, 1.0), color: 0xe8b21c, roughness: 0.7 }), 0.5);
      const mDrain = night(M({ map: wPic(wConcrete(54108), 1.6, 1.6), roughness: 0.92 }), 0.42);
      const mDrainBed = M({ color: 0x0c0e0c, roughness: 0.25, metalness: 0.1 });
      const mRail = M({ color: 0x244a30, roughness: 0.5, metalness: 0.35 });
      const mPost = M({ color: 0x5a5e5a, roughness: 0.55, metalness: 0.5 });
      const mMesh = night(M({ map: wPic(wMesh54(), 0.4, 0.4), alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.7, metalness: 0.3 }), 0.7);
      const mHedgeW = night(M({ map: wPic(wLeaves54(54109), 1.6, 1.6), roughness: 1 }), 0.8);
      const mUnder = night(M({ map: wPic(wLeaves54(54110, [15, 22, 13], 0.015), 2.6, 2.6), roughness: 1 }), 0.5);
      const mLitter = night(M({ map: wPic(wLitter54(54111), 1, 1), alphaTest: 0.5, roughness: 1 }), 0.62);
      /* (the nearest wall a third darker than it was painted: 12 m from the path, his torch does not reach it, and at its
         full brightness its leaves stood as a pattern of pale dots behind every trunk he looked past: 14 Dec 2026) */
      const wallA = B({ map: wPic(wTreeWall54(54112), 40, 10.2), alphaTest: 0.5, side: THREE.DoubleSide, color: 0x9aa09a });
      const wallB = B({ map: wPic(wTreeWall54(54113, 60), 52, 16.4), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xb0b6b0 });
      const wallC = B({ map: wPic(wTreeWall54(54114, 54), 46, 13.3), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xc4c8c4 });
      const wallEnd = B({ map: wPic(wTreeClump54(54115), 12, 14), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xc4c8c4 });
      const wallEndB = B({ map: wPic(wTreeClump54(54117), 12, 21), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xb0b6b0 });
      /* (a wall's picture is laid once up its height and many times along it: laid to wrap both ways, its top edge took
         the picture's bottom row, the trunks' dark feet, and stood as a line one pixel thick across the sky above every
         wall whose ribbon is exactly its picture's height: seen over the chalets' side, 14 Dec 2026) */
      for (const m of [wallA, wallB, wallC, wallEnd, wallEndB]) { m.map.wrapT = THREE.ClampToEdgeWrapping; m.map.needsUpdate = true; }
      const MC = { wall: night(M({ map: wPic(wWeather('#cfc8b8', 54115), 3.0, 3.0), roughness: 0.9 }), 0.5), roof: night(M({ map: wPic(wTile54(54116), 2.0, 2.0), roughness: 0.85, side: THREE.DoubleSide }), 0.55),
                   dark: M({ color: 0x100e0d, roughness: 1 }), pane: B({ color: 0x06070a }), lamp: B({ color: 0xb8823c }) };

      /* ---- THE CARRIAGEWAY and its paint */
      ribbon(mRoad, L0, L1, RD0, RD1, RY54);
      for (let s = 2; s < HE(150); s += 6) ribbon(mLineW, s, s + 2, MID - 0.06, MID + 0.06, RY54 + 0.004);             // the broken middle line: 2 m and 4 m
      for (const o of [-0.14, 0.04]) ribbon(mLineW, HE(150), L1, MID + o, MID + o + 0.1, RY54 + 0.004);                // doubled and unbroken round the bend
      for (const [a, b] of [[L0, 112], [136, L1]]) for (const o of [0.28, 0.48]) ribbon(mLineY, a, b, RD0 + o, RD0 + o + 0.1, RY54 + 0.004);   // double yellow, his side
      for (const o of [0.28, 0.48]) ribbon(mLineY, L0, L1, RD1 - o - 0.1, RD1 - o, RY54 + 0.004);                      // and the chalets' side
      /* the bus stop's box on the road: a yellow outline, a bus and a half long */
      { const a = 112, b = 136, i0 = RD0 + 0.12, i1 = RD0 + 2.9;
        ribbon(mLineY, a, b, i0, i0 + 0.1, RY54 + 0.004); ribbon(mLineY, a, b, i1 - 0.1, i1, RY54 + 0.004);
        ribbon(mLineY, a, a + 0.1, i0, i1, RY54 + 0.004, RY54 + 0.004, { step: 0.1 }); ribbon(mLineY, b - 0.1, b, i0, i1, RY54 + 0.004, RY54 + 0.004, { step: 0.1 }); }

      /* ---- THE KERBS: a top flush with the verge, a small chamfer, the face down to the road */
      ribbon(mKerbW, L0, L1, XS.kerb - 0.15, XS.kerb, 0, 0);
      ribbon(mKerbW, L0, L1, XS.kerb, RD0, 0, -0.03, { u0: 0.15 });
      ribbon(mKerbW, L0, L1, RD0, RD0, RY54, -0.03, { u0: 0.19, flip: true });
      ribbon(mKerbW, L0, L1, XS.far, XS.far + 0.15, 0, 0);
      ribbon(mKerbW, L0, L1, RD1, XS.far, -0.03, 0, { u0: 0.15 });
      ribbon(mKerbW, L0, L1, RD1, RD1, RY54, -0.03, { u0: 0.19 });

      /* ---- HIS SIDE: the footway's slabs; the kerbside verge; the left verge under the old trees; the bus stop's
         hardstanding (the verge paved for the stop's length) */
      ribbon(mFootW, VIL54.fore, L1, -XS.foot, XS.foot, 0);                                      // (from where the forecourt's pavers end: b_zvillage.js)
      ribbon(mVerge, VIL54.fore, 114, XS.foot, XS.kerb - 0.15, 0); ribbon(mVerge, 134, L1, XS.foot, XS.kerb - 0.15, 0);
      ribbon(mFootW, 114, 134, XS.foot, XS.kerb - 0.15, 0, 0, { u0: 2.4 });
      ribbon(mVerge, VIL54.fore, L1, -5.2, -XS.foot, 0);
      ribbon(mLawn, VIL54.fore, B0, -44, -5.2, 0, 0, { step: 2 });                                // the lawn between the forecourt and the bank's start

      /* ---- THE OPEN DRAIN at the bank's foot, and its railing: a coping each side, two walls, a wet bed; green pipe rails
         on posts every 2.4 m along its near side, as the drains by this island's footways have them */
      ribbon(mVerge, TG0, TG1, -6.1, -5.2, 0);
      for (const [a, b] of DRAINS) {
        ribbon(mDrain, a, b, -5.3, -5.2, 0); ribbon(mDrain, a, b, -6.1, -6.0, 0);
        ribbon(mDrain, a, b, -5.3, -5.3, -0.7, 0, { swap: true }); ribbon(mDrain, a, b, -6.0, -6.0, -0.7, 0, { swap: true, flip: true });
        ribbon(mDrainBed, a, b, -6.0, -5.3, -0.7);
        /* (its two ends: a headwall across the trench, where it goes into a pipe under the hill's foot) */
        for (const e of [a, b]) { const p0 = at3(e, -6.1, -0.7), p1 = at3(e, -5.2, -0.7), p2 = at3(e, -5.2, 0.0), p3 = at3(e, -6.1, 0.0); if (e === a) quad(mDrain, p0, p1, p2, p3); else quad(mDrain, p1, p0, p3, p2); }
        let prev = null;
        for (let s = a; s <= b + 1e-6; s += 2.4) { const p = at3(s, -5.12);
          bar(mRail, [p[0], 0, p[2]], [p[0], 1.08, p[2]], 0.03, 6);
          if (prev) for (const y of [0.56, 1.05]) bar(mRail, [prev[0], y, prev[2]], [p[0], y, p[2]], 0.022, 6);
          prev = p; } }

      /* ---- THE BANK: undergrowth rising from the drain, then two walls of forest up the hospital's hill */
      for (const [a, b] of BANKS) ribbon(mUnder, a, b, -12, -6.1, 2.4, 0, { step: 2 });
      /* what grows on it (real models, never built in code: v24.20; each declared in b_world.js): ixora gone wild along
         the drain, banana clumps above them, a palm at the top under the forest's edge. Laid in stretches of about 30 m,
         each left undrawn past about 65 m (roadCull: nothing of a dark bank is seen that far on this night). (The bank's
         first form was its ground alone, a dotted plane tipped toward him: seen in its own picture looking left from the
         footway, 14 Dec 2026. Its second was three long stretches of 30 plants each, crotons among them at 18,778
         triangles a bush: 480,000 triangles of undergrowth, in a frame of 1.3 million, and the crotons the brightest thing
         on the road. Counted the same day; this is a third of it) */
      { const slope = (d) => Math.max(0, 2.4 * (-6.1 - d) / 5.9), toneDown = (k) => (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(k); mt.roughness = 1; mt.metalness = 0; } };
        const STR = []; for (const [a0, b0] of BANKS) { const NB = Math.max(1, Math.round((b0 - a0) / 30)); for (let kb = 0; kb < NB; kb++) STR.push([a0 + (b0 - a0) * kb / NB, a0 + (b0 - a0) * (kb + 1) / NB]); }
        for (const [a, b] of STR) { const sh = [], ba = [], pa = [];
          /* (nothing of the bank grows through THE TREE's roots: a plant drawn inside their reach stands just past
             them, the stream's draws as they were, so every other plant keeps its place) */
          const put = (L, d0, d1, s0, s1, sink) => { let s = a + q() * (b - a); const d = d0 + q() * (d1 - d0);
            if (Math.abs(s - RS.tree) < 5.4 && d > -10.4) s = RS.tree + (s < RS.tree ? -1 : 1) * (5.4 + Math.abs(s - RS.tree) * 0.5);
            const [x, z] = roadPos(s, d); L.push({ x, y: slope(d) - sink, z, ry: q() * 6.2832, s: s0 + q() * (s1 - s0) }); };
          for (let i = 0; i < 6; i++) put(sh, -8.8, -6.5, 1.5, 2.7, 0.12);
          for (let i = 0; i < 2; i++) put(ba, -10.8, -8.0, 3.2, 4.8, 0.05);
          for (let i = 0; i < 1; i++) put(pa, -11.9, -9.6, 5.5, 8.0, 0.05);
          const [mx, mz] = roadPos((a + b) / 2, -8.5), St = { x: mx, z: mz, on: true, ims: [], w: [] }; ROADBUSH.push(St);
          const keep = (k) => (ims) => { toneDown(k)(ims); for (const im of [].concat(ims)) { St.ims.push(im); St.w.push(St.on); im.visible = St.on; } };
          many('w5shrub', sh, gR, 1.5, keep(0.4)); many('e4banana', ba, gR, 4, keep(0.4)); many('e4palm2far', pa, gR, 6, keep(0.36)); } }
      /* (the two walls of forest stop where the hill's own slope opens to the road, and stand again round the bend past
         it; between them the hill's trees are its own: b_yhill.js) */
      /* (both walls begin where the bank does: begun 6 and 10 m sooner, they stood in the air over the village's forecourt.
         Two real trees stand before their cut ends there: below) */
      for (const [a, b] of [[B0, HE(186)], [HE(234), HE(258)]]) ribbon(wallA, a, b, -12.3, -12.3, 2.2, 12.2, { step: 2, swap: true, flip: true });
      for (const [a, b] of [[B0, HE(186)], [HE(234), HE(258)]]) ribbon(wallB, a, b, -19, -19, 2.2, 18.2, { step: 2, swap: true, flip: true });
      /* (each end of those two walls beside the hill, and their last end round the bend, stands behind a clump that
         rises from nothing at both its sides, as the chalets' far wall's ends do: seen from the stair's foot on a
         desktop's wide frame, the walls' ends stood on the hill's flanks as three dark slabs with straight sides, 14 Dec
         2026. A clump is laid from a multiple of 12, its picture's own width) */
      for (const a of [HE(180), HE(228), HE(252)]) { ribbon(wallEnd, a, a + 12, -11.8, -11.8, 1.4, 15.4, { step: 3, swap: true, flip: true }); ribbon(wallEndB, a, a + 12, -18.4, -18.4, 1.4, 22.4, { step: 3, swap: true, flip: true }); }

      /* ---- THE CHALETS' SIDE: the far verge; the chain-link on its posts with a top rail; the clipped hedge behind it;
         the lawn; three chalets; a far wall of trees, open to the sea between s 96 and 112 */
      ribbon(mVerge, L0, L1, XS.far + 0.15, 11.75, 0, 0, { u0: 1.1 });
      ribbon(mMesh, VIL54.park, L1, XS.fence, XS.fence, 0.04, 1.84, { step: 3, swap: true });
      { let prev = null;
        for (let s = VIL54.park; s <= L1 + 1e-6; s += 3) { const p = at3(s, XS.fence);
          bar(mPost, [p[0], 0, p[2]], [p[0], 1.92, p[2]], 0.03, 6);
          if (prev) bar(mPost, [prev[0], 1.86, prev[2]], [p[0], 1.86, p[2]], 0.02, 6);
          prev = p; } }
      ribbon(mHedgeW, VIL54.park, L1, 11.75, 11.75, 0, 1.9, { swap: true });
      ribbon(mHedgeW, VIL54.park, L1, 11.75, 12.75, 1.9, 1.9);
      ribbon(mLawn, VIL54.park, L1, 12.75, 46, 0, 0, { step: 6 });
      /* (the chalets' boundary turns the corner where the village's car park ends, CP5.3: the fence and its hedge run back
         from the road along the car park's end to the far trees) */
      { const s = VIL54.park; let prev = null;
        for (let d = XS.fence; d <= 46 + 1e-6; d += 2.9) { const p = at3(s, d); bar(mPost, [p[0], 0, p[2]], [p[0], 1.92, p[2]], 0.03, 6);
          if (prev) { bar(mPost, [prev[0], 1.86, prev[2]], [p[0], 1.86, p[2]], 0.02, 6); quad(mMesh, [prev[0], 0.04, prev[2]], [p[0], 0.04, p[2]], [p[0], 1.84, p[2]], [prev[0], 1.84, prev[2]], 0, 0); }
          prev = p; }
        const a = at3(s + 0.55, 11.75), b = at3(s + 0.55, 46), c = at3(s + 1.55, 46), e = at3(s + 1.55, 11.75);
        quad(mHedgeW, [a[0], 0, a[2]], [b[0], 0, b[2]], [b[0], 1.9, b[2]], [a[0], 1.9, a[2]]);                       // its face to the car park
        quad(mHedgeW, [a[0], 1.9, a[2]], [b[0], 1.9, b[2]], [c[0], 1.9, c[2]], [e[0], 1.9, e[2]]); }
      chalet54(MC, 46, 25, 12, 7, { lit: -2.0 }); chalet54(MC, 84, 27, 11, 7); chalet54(MC, 118, 24.5, 12, 7, { lit: 3.4 });
      for (const [a, b] of [[L0 - 8, 90], [114, L1 + 8]]) ribbon(wallC, a, b, 46, 46, 0, 13, { step: 6, swap: true });
      /* each end of that wall stands behind a clump that rises from nothing at both its sides (its picture one clump wide,
         12 m, laid from a multiple of 12): the wall's own picture, cut through mid-crown, stood against the sky as a block
         with a straight side (seen from the road in the second pictures, 14 Dec 2026) */
      for (const a of [84, 108]) ribbon(wallEnd, a, a + 12, 45.4, 45.4, 0, 14, { step: 6, swap: true });

      /* ---- WHAT FALLS FROM THE TREES: drifts of leaves on the footway's edges and the verges (2 cm clear of the ground:
         v19.3), thickest under the crowns */
      for (let i = 0; i < 94; i++) { const s = 20 + q() * (172 + ROAD_ADD), d = (q() < 0.5 ? -1 : 1) * (0.7 + q() * 0.9) - (q() < 0.3 ? 1.6 : 0), w = 1.4 + q() * 1.2, a = q() * 6.2832, y = 0.012 + (i % 5) * 0.002;
        const c = roadPos(s, d), cx = Math.cos(a) * w / 2, sx = Math.sin(a) * w / 2;
        quadUV(mLitter, [c[0] - cx + sx, y, c[1] - sx - cx], [c[0] - cx - sx, y, c[1] - sx + cx], [c[0] + cx - sx, y, c[1] + sx + cx], [c[0] + cx + sx, y, c[1] + sx - cx]); }

      /* ---- THE ROAD'S NAME, on its green plate at the kerb (a real road keeps its real name: R49), read from both sides */
      { const s = 30, d = 2.25, p = at3(s, d), R = roadAt(s), t = [R.tx * 0.46, R.tz * 0.46];
        const mName = night(M({ map: tex(done(THREE, wSignBoard('#0b5a38', '#f2f2ea', 'Netheravon Rd', null, 54120, 'bold 56px Arial, Helvetica, sans-serif'), false)), roughness: 0.55 }), 0.7);
        bar(mPost, [p[0], 0, p[2]], [p[0], 2.75, p[2]], 0.032, 8); solidBox(0.2, 2.4, 0.2, p[0], 1.2, p[2]);
        for (const f of [-1, 1]) { const ox = -R.tz * 0.04 * f, oz = R.tx * 0.04 * f, a = [p[0] - t[0] * f + ox, 2.5, p[2] - t[1] * f + oz], b = [p[0] + t[0] * f + ox, 2.5, p[2] + t[1] * f + oz];
          quadUV(mName, a, b, [b[0], 2.68, b[2]], [a[0], 2.68, a[2]]); } }

      /* ---- THE BUS STOP, 99109 "Opp Govt Chalets" (its real code and name; no operator's mark: v9.3): the shelter a real
         model (episode 5 chapter 2's), open to the road; its pole and plate at the kerb; a wheeled bin behind it */
      { const s = RS.bus, [x, z] = roadPos(s, 1.95);
        place('busstop', 'w52busstop', x, 0, z, faceIn(s) - Math.PI / 2, { parent: gR, solid: [4.3, 0.5, 2.4] });
        const [c, cx] = wCanvas(128, 160); cx.fillStyle = '#f2f2ee'; cx.fillRect(0, 0, 128, 160); cx.fillStyle = '#1e2a36'; cx.fillRect(6, 6, 116, 60);
        cx.fillStyle = '#f2f2ee'; cx.font = 'bold 26px Arial, Helvetica, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('BUS', 64, 24); cx.fillText('STOP', 64, 50);
        cx.fillStyle = '#1e2a36'; cx.font = 'bold 34px Arial, Helvetica, sans-serif'; cx.fillText('99109', 64, 108); cx.font = 'bold 15px Arial, Helvetica, sans-serif'; cx.fillText('Opp Govt Chalets', 64, 140);
        const mStop = night(M({ map: tex(done(THREE, c, false)), roughness: 0.6 }), 0.6);
        const p = at3(s - 3.4, 2.4), R = roadAt(s - 3.4), nx = -R.tz, nz = R.tx;
        bar(mPost, [p[0], 0, p[2]], [p[0], 2.75, p[2]], 0.035, 8); solidBox(0.2, 2.4, 0.2, p[0], 1.2, p[2]);
        for (const f of [-1, 1]) { const ox = R.tx * 0.042 * f, oz = R.tz * 0.042 * f, a = [p[0] + nx * 0.25 * f + ox, 1.96, p[2] + nz * 0.25 * f + oz], b = [p[0] - nx * 0.25 * f + ox, 1.96, p[2] - nz * 0.25 * f + oz];
          quadUV(mStop, a, b, [b[0], 2.58, b[2]], [a[0], 2.58, a[2]]); }
        const [bx, bz] = roadPos(s + 3.3, 1.75); place('bin', 'w52bin', bx, 0, bz, faceIn(s) + Math.PI / 2, { parent: gR, solid: [0.6, 0.75, 1.1] }); }

      /* ---- THE ROAD'S SMALL THINGS (CP5.1b; his R6: "Do you see how incomplete your road and outdoor environment looks
         like"): what every road of this kind on this island has and this one had none of, each simple enough to be made
         here (R13 of episode 5 chapter 1: a few clean shapes, painted with wear, never a block of colour): cast-iron
         manhole covers in the path and the carriageway; gully gratings at both kerbs' feet; a number plate on every lamp
         post; a 50 sign and a bend warning for the lane he walks beside (they face the traffic, so he sees their faces
         walking in and their bare backs walking back); chevron boards and a steel guard rail round the outside of the
         bend at the hill's foot; two pillar hydrants; a utility cabinet on its plinth; and grass gone to tufts along both
         edges of the path and at the kerb, so no edge is ruled. No maker's or authority's mark on any of it (v9.3). Its
         own stream, so nothing else that is drawn from a stream moves */
      { const r2 = rng(54180), pic = (c) => tex(done(THREE, c, false));
        const disc = (W, fn) => { const [c, x] = wCanvas(W, W); x.clearRect(0, 0, W, W); fn(x, W); return c; };
        /* a cast-iron cover: its frame, a tread of small squares, two lifting keyholes, rust at the rim */
        const wCover = (seed) => disc(256, (x, W) => { const r = rng(seed), R = W / 2;
          x.fillStyle = '#3b3a37'; x.beginPath(); x.arc(R, R, R - 2, 0, 6.2832); x.fill();
          x.fillStyle = '#2a2927'; x.beginPath(); x.arc(R, R, R - 16, 0, 6.2832); x.fill();
          x.save(); x.beginPath(); x.arc(R, R, R - 20, 0, 6.2832); x.clip();
          for (let i = 0; i < W; i += 14) for (let j = 0; j < W; j += 14) { x.fillStyle = `rgba(${70 + r() * 30},${68 + r() * 26},${62 + r() * 22},0.85)`; x.fillRect(i + 2, j + 2, 9, 9); }
          x.restore();
          x.strokeStyle = 'rgba(12,12,11,0.9)'; x.lineWidth = 3; x.beginPath(); x.arc(R, R, R - 17, 0, 6.2832); x.stroke();
          for (const [kx, ky] of [[R - 58, R], [R + 58, R]]) { x.fillStyle = '#0c0c0b'; x.fillRect(kx - 9, ky - 3.5, 18, 7); }
          for (let i = 0; i < 260; i++) { const a = r() * 6.2832, q = R - 2 - r() * r() * 40; x.fillStyle = `rgba(${110 + r() * 50},${62 + r() * 30},${28 + r() * 18},${0.12 + r() * 0.3})`; x.fillRect(R + Math.cos(a) * q, R + Math.sin(a) * q, 2 + r() * 3, 2 + r() * 3); } });
        /* a gully grating: seven slots in an iron frame, leaves caught in two of them */
        const wGrate = () => disc(128, (x, W) => { const r = rng(54182);
          x.fillStyle = '#34332f'; x.fillRect(0, 0, W, W); x.fillStyle = '#4a4944'; x.fillRect(5, 5, W - 10, W - 10);
          for (let k = 0; k < 7; k++) { x.fillStyle = '#060606'; x.fillRect(14 + k * 15, 12, 8, W - 24); }
          for (let i = 0; i < 14; i++) { x.fillStyle = ['rgba(140,104,46,0.8)', 'rgba(96,70,36,0.8)'][i % 2]; x.beginPath(); x.ellipse(20 + r() * 88, 16 + r() * 96, 5 + r() * 4, 2.4, r() * 3, 0, 6.2832); x.fill(); } });
        /* paint on iron or steel, worn: runs, chips to the primer, rust from the chips down */
        const wPaint = (hex, seed) => { const [c, x] = wCanvas(128, 128), r = rng(seed); x.fillStyle = hex; x.fillRect(0, 0, 128, 128); wSpots(x, 128, 128, r, 40, 0.07, 6, 30);
          for (let i = 0; i < 26; i++) { const px = r() * 128, py = r() * 128, q = 1.5 + r() * 4; x.fillStyle = `rgba(${96 + r() * 40},${52 + r() * 24},${30 + r() * 14},${0.5 + r() * 0.4})`; x.beginPath(); x.ellipse(px, py, q, q * (0.5 + r() * 0.6), r() * 3, 0, 6.2832); x.fill();
            x.fillStyle = 'rgba(86,48,26,0.16)'; x.fillRect(px - 1, py, 2, 8 + r() * 22); }
          for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(0,0,0,${r() * 0.1})`; x.fillRect(r() * 128, r() * 128, 1, 1 + r() * 3); } return c; };
        /* a lamp post's number plate */
        const wPlate = (words) => { const [c, x] = wCanvas(128, 80); x.fillStyle = '#e9e6da'; x.fillRect(0, 0, 128, 80); x.strokeStyle = '#1c1c1c'; x.lineWidth = 3; x.strokeRect(4, 4, 120, 72);
          x.fillStyle = '#161616'; x.font = 'bold 38px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(words, 64, 42); return c; };
        /* the signs' faces and their bare backs (each its own shape, cut out) */
        const wSpeed = () => disc(256, (x, W) => { x.fillStyle = '#c4201c'; x.beginPath(); x.arc(128, 128, 124, 0, 6.2832); x.fill(); x.fillStyle = '#f1efe8'; x.beginPath(); x.arc(128, 128, 96, 0, 6.2832); x.fill();
          x.fillStyle = '#111'; x.font = 'bold 120px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('50', 128, 136); });
        const triPath = (x, W, m) => { x.beginPath(); x.moveTo(W / 2, m); x.lineTo(W - m, W - m * 1.2); x.lineTo(m, W - m * 1.2); x.closePath(); };
        const wBend = () => disc(256, (x, W) => { x.fillStyle = '#c4201c'; triPath(x, W, 6); x.fill(); x.fillStyle = '#f1efe8'; triPath(x, W, 40); x.fill();
          x.strokeStyle = '#111'; x.lineWidth = 15; x.lineCap = 'butt'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(140, 214); x.lineTo(140, 164); x.lineTo(108, 128); x.stroke();
          x.fillStyle = '#111'; x.beginPath(); x.moveTo(88, 106); x.lineTo(126, 116); x.lineTo(98, 144); x.closePath(); x.fill(); });
        const wBack = (round) => disc(128, (x, W) => { x.fillStyle = '#7a7d7c'; if (round) { x.beginPath(); x.arc(64, 64, 62, 0, 6.2832); x.fill(); } else { triPath(x, W, 3); x.fill(); }
          x.fillStyle = '#5c5f5e'; x.fillRect(60, 20, 8, 96); });
        const wChev = () => { const [c, x] = wCanvas(384, 128); x.fillStyle = '#e2b616'; x.fillRect(0, 0, 384, 128); x.fillStyle = '#121212';
          for (let k = 0; k < 4; k++) { const ox = 20 + k * 92; x.beginPath(); x.moveTo(ox + 52, 8); x.lineTo(ox + 82, 8); x.lineTo(ox + 30, 64); x.lineTo(ox + 82, 120); x.lineTo(ox + 52, 120); x.lineTo(ox, 64); x.closePath(); x.fill(); }
          x.strokeStyle = '#121212'; x.lineWidth = 6; x.strokeRect(3, 3, 378, 122); return c; };
        /* a steel guard rail's beam, 30 cm of its height: two rounded ribs, zinc gone dull, a bolt every 60 cm */
        const wBeam = () => { const [c, x] = wCanvas(128, 64), r = rng(54184), g = x.createLinearGradient(0, 0, 0, 64);
          for (const [o, v] of [[0, 96], [0.14, 168], [0.3, 110], [0.5, 70], [0.7, 110], [0.86, 168], [1, 96]]) g.addColorStop(o, `rgb(${v},${v + 2},${v + 4})`);
          x.fillStyle = g; x.fillRect(0, 0, 128, 64); wSpots(x, 128, 64, r, 30, 0.08, 4, 22);
          x.fillStyle = '#3a3c3d'; x.beginPath(); x.arc(64, 32, 4.5, 0, 6.2832); x.fill(); return c; };
        /* grass gone to tufts: four of them across the picture, each a fan of blades from one foot */
        const wTuft = (seed) => { const [c, x] = wCanvas(256, 96), r = rng(seed); x.clearRect(0, 0, 256, 96);
          for (let t = 0; t < 4; t++) { const cx = 32 + t * 64; for (let b = 0; b < 46; b++) { const a = (r() - 0.5) * 1.5, L = 30 + r() * 62, w = 1.6 + r() * 2.2, ex = cx + Math.sin(a) * L * 0.62 + (r() - 0.5) * 8, ey = 96 - Math.cos(a) * L;
              x.strokeStyle = [`rgb(${58 + r() * 30},${84 + r() * 36},${34 + r() * 16})`, `rgb(${96 + r() * 40},${98 + r() * 30},${48 + r() * 16})`, `rgb(${40 + r() * 16},${62 + r() * 20},${28 + r() * 10})`][Math.floor(r() * 3)];
              x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx + (r() - 0.5) * 16, 97); x.quadraticCurveTo(cx + Math.sin(a) * L * 0.2, 96 - L * 0.55, ex, ey); x.stroke(); } } return c; };

        /* manhole covers: in the path, and in the carriageway where the wheels go round them */
        const mCover = night(M({ map: pic(wCover(54181)), alphaTest: 0.5, roughness: 0.62, metalness: 0.45 }), 0.75);
        for (const [s, d, y, rr] of [[62, 0.2, 0, 0.33], [96, 5.3, RY54, 0.37], [140.5, 4.4, RY54, 0.37], [166, -0.25, 0, 0.33], [215, 6.6, RY54, 0.37], [249, 0.3, 0, 0.33], [274, 4.8, RY54, 0.37]]) {
          const c = roadPos(s, d), a = r2() * 6.2832, cx = Math.cos(a) * rr, sx = Math.sin(a) * rr, yy = y + 0.006;
          quadUV(mCover, [c[0] - cx + sx, yy, c[1] - sx - cx], [c[0] - cx - sx, yy, c[1] - sx + cx], [c[0] + cx - sx, yy, c[1] + sx + cx], [c[0] + cx + sx, yy, c[1] + sx - cx]); }
        /* gully gratings at both kerbs' feet, every 26 m */
        const mGrate = night(M({ map: pic(wGrate()), roughness: 0.7, metalness: 0.35 }), 0.75);
        for (let s = 32; s < L1 - 6; s += 26) for (const far of [0, 1]) { const d0 = far ? RD1 - 0.46 : RD0 + 0.02, y = RY54 + 0.005;
          quadUV(mGrate, at3(s - 0.23, d0, y), at3(s - 0.23, d0 + 0.44, y), at3(s + 0.23, d0 + 0.44, y), at3(s + 0.23, d0, y)); }
        /* every lamp post's number, on the path's side of its pole */
        RS.lamps.forEach((s, i) => { const mP = night(M({ map: pic(wPlate('NR ' + String(11 + i * 2))), roughness: 0.6, side: THREE.DoubleSide }), 0.7);
          quadUV(mP, at3(s + 0.07, 1.9, 1.7), at3(s - 0.07, 1.9, 1.7), at3(s - 0.07, 1.9, 1.79), at3(s + 0.07, 1.9, 1.79)); });
        /* a plate on its post, facing the village: the traffic of the lane beside the path sees it, and he does walking in */
        const mAlu = night(M({ color: 0x8a8d8c, roughness: 0.5, metalness: 0.6 }), 0.7);
        const sign = (s, d, y, w, h, face, back) => { const p = at3(s, d), R = roadAt(s), nx = -R.tx, nz = -R.tz, ex = -R.tz, ez = R.tx;
          bar(mPost, [p[0], 0, p[2]], [p[0], y + h / 2 + 0.04, p[2]], 0.03, 8); solidBox(0.16, 2.4, 0.16, p[0], 1.2, p[2]);
          const A = (k, o, yy) => [p[0] + ex * w / 2 * k + nx * o, yy, p[2] + ez * w / 2 * k + nz * o];
          quadUV(face, A(-1, 0.036, y - h / 2), A(1, 0.036, y - h / 2), A(1, 0.036, y + h / 2), A(-1, 0.036, y + h / 2));
          quadUV(back, A(1, 0.03, y - h / 2), A(-1, 0.03, y - h / 2), A(-1, 0.03, y + h / 2), A(1, 0.03, y + h / 2)); };
        const sm = (c, o = {}) => night(M(Object.assign({ map: pic(c), alphaTest: 0.5, roughness: 0.5 }, o)), 0.72);
        sign(41, 2.25, 2.3, 0.6, 0.6, sm(wSpeed()), sm(wBack(true)));
        sign(HE(152), 2.25, 2.25, 0.74, 0.74, sm(wBend()), sm(wBack(false)));
        /* round the outside of the bend at the hill's foot: the guard rail before the chalets' fence, and three chevron
           boards over it (a board reads the right way from both sides: seen from behind its arrows point the other way,
           which is the way the bend goes for whoever comes from there) */
        { const G0 = HE(168), G1 = HE(214), dG = XS.fence - 0.3, mBeam = night(M({ map: wPic(wBeam(), 0.6, 0.3), roughness: 0.45, metalness: 0.6 }), 0.7);
          band(mBeam, G0, G1, dG, 0.44, 0.74, 2);
          for (let s = G0; s <= G1 + 1e-6; s += 2) { const p = at3(s, dG + 0.06); bar(mPost, [p[0], 0, p[2]], [p[0], 0.78, p[2]], 0.045, 6); }
          const mChev = night(M({ map: pic(wChev()), roughness: 0.5, side: THREE.DoubleSide }), 0.72);
          for (const s of [HE(178), HE(190), HE(202)]) { const p = at3(s, dG - 0.1), R = roadAt(s), ex = -R.tz, ez = R.tx, w = 0.75;
            for (const k of [-0.5, 0.5]) bar(mPost, [p[0] + ex * k, 0, p[2] + ez * k], [p[0] + ex * k, 1.5, p[2] + ez * k], 0.028, 6);
            quadUV(mChev, [p[0] - ex * w - R.tx * 0.03, 0.98, p[2] - ez * w - R.tz * 0.03], [p[0] + ex * w - R.tx * 0.03, 0.98, p[2] + ez * w - R.tz * 0.03], [p[0] + ex * w - R.tx * 0.03, 1.48, p[2] + ez * w - R.tz * 0.03], [p[0] - ex * w - R.tx * 0.03, 1.48, p[2] - ez * w - R.tz * 0.03]); } }
        /* two pillar hydrants on the kerbside verge: a flanged foot, the barrel, a collar, the bonnet and its nut; two
           capped outlets, one to the road and one along it */
        { const mHyd = night(M({ map: wPic(wPaint('#c8a11c', 54186), 0.42, 0.42), roughness: 0.6, metalness: 0.15 }), 0.52), mCap = night(M({ map: wPic(wPaint('#9e2a1e', 54187), 0.3, 0.3), roughness: 0.55, metalness: 0.15 }), 0.55);
          const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _u = new THREE.Vector3(0, 1, 0), _one = new THREE.Vector3(1, 1, 1);
          const cyl = (mat, a, b, r0, r1, n = 14) => { const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]), L = A.distanceTo(Bv);
            _q.setFromUnitVectors(_u, _v.copy(Bv).sub(A).normalize()); _m.compose(A.add(Bv).multiplyScalar(0.5), _q, _one);
            geo(mat, new THREE.CylinderGeometry(r1, r0, L, n, 1, false), _m, 2 * Math.PI * Math.max(r0, r1), L); };
          for (const s of [76, HE(148)]) { const p = at3(s, 2.15), R = roadAt(s), up = (y0, y1, r0, r1 = r0, m = mHyd) => cyl(m, [p[0], y0, p[2]], [p[0], y1, p[2]], r0, r1);
            up(0, 0.035, 0.15); up(0.035, 0.1, 0.108, 0.09); up(0.1, 0.58, 0.086); up(0.58, 0.625, 0.108); up(0.625, 0.7, 0.098, 0.07); up(0.7, 0.74, 0.07, 0.05); up(0.74, 0.79, 0.032, 0.032, mCap);
            for (const [ux, uz] of [[-R.tz, R.tx], [-R.tx, -R.tz]]) { cyl(mHyd, [p[0] + ux * 0.06, 0.46, p[2] + uz * 0.06], [p[0] + ux * 0.15, 0.46, p[2] + uz * 0.15], 0.052, 0.052, 12);
              cyl(mCap, [p[0] + ux * 0.15, 0.46, p[2] + uz * 0.15], [p[0] + ux * 0.19, 0.46, p[2] + uz * 0.19], 0.06, 0.06, 8); }
            solidBox(0.32, 1.0, 0.32, p[0], 0.5, p[2]); } }
        /* a utility cabinet on its plinth at the path's bank side: two doors with louvres and a hasp, a roof that
           overhangs, paint worn at its edges (no owner's mark) */
        { const wDoor = () => { const [c, x] = wCanvas(256, 256), r = rng(54189); x.fillStyle = '#3e5a45'; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, 60, 0.06, 8, 50);
            x.strokeStyle = 'rgba(8,14,10,0.85)'; x.lineWidth = 3; x.strokeRect(6, 6, 244, 244); x.beginPath(); x.moveTo(128, 6); x.lineTo(128, 250); x.stroke();
            for (const ox of [22, 146]) for (let k = 0; k < 7; k++) { x.fillStyle = 'rgba(6,10,8,0.8)'; x.fillRect(ox, 26 + k * 12, 88, 5); x.fillStyle = 'rgba(160,186,166,0.22)'; x.fillRect(ox, 24 + k * 12, 88, 2); }
            x.fillStyle = '#8f9290'; x.fillRect(118, 132, 20, 30); x.fillStyle = '#1a1c1b'; x.beginPath(); x.arc(128, 150, 4, 0, 6.2832); x.fill();
            x.fillStyle = '#d8b21c'; x.beginPath(); x.moveTo(190, 150); x.lineTo(216, 196); x.lineTo(164, 196); x.closePath(); x.fill(); x.fillStyle = '#141414'; x.fillRect(188, 166, 4, 16); x.fillRect(188, 186, 4, 4);
            for (let i = 0; i < 40; i++) { const px = r() < 0.5 ? r() * 14 : 242 + r() * 14, py = r() * 256; x.fillStyle = `rgba(${110 + r() * 40},${66 + r() * 26},${36 + r() * 16},${0.3 + r() * 0.4})`; x.fillRect(px, py, 2 + r() * 4, 2 + r() * 5); } return c; };
          const s = HE(112), d = -1.95, R = roadAt(s), p = at3(s, d), tx = R.tx, tz = R.tz, ex = -R.tz, ez = R.tx, hw = 0.4, hd = 0.2, y0 = 0.1, y1 = 1.2;
          const mDoor = night(M({ map: pic(wDoor()), roughness: 0.6, metalness: 0.2 }), 0.7), mSide = night(M({ map: wPic(wPaint('#3e5a45', 54190), 0.5, 0.5), roughness: 0.6, metalness: 0.2 }), 0.7), mPl = night(M({ color: 0x8a877e, roughness: 0.9 }), 0.6);
          const C = (ks, kd, y) => [p[0] + tx * hw * ks + ex * hd * kd, y, p[2] + tz * hw * ks + ez * hd * kd];
          quadUV(mDoor, C(1, 1, y0), C(-1, 1, y0), C(-1, 1, y1), C(1, 1, y1));                        // its doors, to the path
          quad(mSide, C(-1, -1, y0), C(1, -1, y0), C(1, -1, y1), C(-1, -1, y1)); quad(mSide, C(-1, 1, y0), C(-1, -1, y0), C(-1, -1, y1), C(-1, 1, y1)); quad(mSide, C(1, -1, y0), C(1, 1, y0), C(1, 1, y1), C(1, -1, y1));
          const T = (ks, kd, y) => [p[0] + tx * (hw + 0.03) * ks + ex * (hd + 0.03) * kd, y, p[2] + tz * (hw + 0.03) * ks + ez * (hd + 0.03) * kd];
          quad(mSide, T(-1, -1, y1 + 0.04), T(-1, 1, y1 + 0.04), T(1, 1, y1 + 0.04), T(1, -1, y1 + 0.04));                                            // the roof, and its four edges
          quad(mSide, T(1, 1, y1), T(-1, 1, y1), T(-1, 1, y1 + 0.04), T(1, 1, y1 + 0.04)); quad(mSide, T(-1, -1, y1), T(1, -1, y1), T(1, -1, y1 + 0.04), T(-1, -1, y1 + 0.04));
          quad(mSide, T(-1, 1, y1), T(-1, -1, y1), T(-1, -1, y1 + 0.04), T(-1, 1, y1 + 0.04)); quad(mSide, T(1, -1, y1), T(1, 1, y1), T(1, 1, y1 + 0.04), T(1, -1, y1 + 0.04));
          const Pq = (ks, kd, y) => [p[0] + tx * (hw + 0.06) * ks + ex * (hd + 0.06) * kd, y, p[2] + tz * (hw + 0.06) * ks + ez * (hd + 0.06) * kd];
          quad(mPl, Pq(-1, -1, y0), Pq(-1, 1, y0), Pq(1, 1, y0), Pq(1, -1, y0));
          quad(mPl, Pq(1, 1, 0), Pq(-1, 1, 0), Pq(-1, 1, y0), Pq(1, 1, y0)); quad(mPl, Pq(-1, -1, 0), Pq(1, -1, 0), Pq(1, -1, y0), Pq(-1, -1, y0)); quad(mPl, Pq(-1, 1, 0), Pq(-1, -1, 0), Pq(-1, -1, y0), Pq(-1, 1, y0)); quad(mPl, Pq(1, -1, 0), Pq(1, 1, 0), Pq(1, 1, y0), Pq(1, -1, y0));
          solidBox(0.5, 1.2, 0.9, p[0], 0.6, p[2], Math.atan2(tx, tz)); }
        /* grass gone to tufts along both edges of the path and at the kerb: each a card standing a little off upright,
           lit as the ground is (its normal the ground's), one of the picture's four tufts. EACH CARD IS LAID TWICE, once
           each way round, on a one-sided material: a two-sided one turns a card's normal over when it is seen from behind,
           and half of these stood as black splats on the grass (seen in their first pictures, 14 Dec 2026). And a tuft
           inside a lamp's pool is on a material of its own, lifted and warmed as the pool lifts the ground under it (the
           pool is paint on the ground: nothing standing in it is lit by it) */
        /* (a lifted colour was not enough: the scene's own light is a night's, and the tufts in a pool still stood black on
           it. Each lamp's tufts have a material of their own that GLOWS a little in the lamp's colour, and the lamp's own
           dimming drives it (b_world.js lampK: `Lp.tuft`), so a lamp that dies or stutters takes its grass with it) */
        { const tm = pic(wTuft(54188)), mTuft = night(M({ map: tm, alphaTest: 0.4, roughness: 1 }), 0.5);
          const pools = RS.lamps.map(s => { const q = roadPos(s, 1.6), m = M({ map: tm, alphaTest: 0.4, roughness: 1, color: 0x6e5a3c, emissive: 0xb07a34, emissiveMap: tm, emissiveIntensity: 0.55 }); TUFT54[s] = m; return [q[0], q[1], m]; });
          for (const [dE, n] of [[-XS.foot - 0.05, 330], [XS.foot + 0.05, 330], [XS.kerb - 0.22, 240]]) for (let k = 0; k < n; k++) {
            const s = VIL54.fore + 1.5 + r2() * (L1 - VIL54.fore - 5), d = dE + (r2() - 0.5) * 0.14, w = 0.24 + r2() * 0.3, h = 0.07 + r2() * 0.12, a = r2() * 3.1416, c = roadPos(s, d), cx = Math.cos(a) * w / 2, cz = Math.sin(a) * w / 2, u0 = Math.floor(r2() * 4) / 4, lean = (r2() - 0.5) * 0.06;
            const P = [[c[0] - cx, 0, c[1] - cz], [c[0] + cx, 0, c[1] + cz], [c[0] + cx + lean, h, c[1] + cz + lean], [c[0] - cx + lean, h, c[1] - cz + lean]], U = [[u0, 0], [u0 + 0.25, 0], [u0 + 0.25, 1], [u0, 1]];
            const near = pools.find(q => Math.hypot(q[0] - c[0], q[1] - c[1]) < 8.2), Bt = batchOf(near ? near[2] : mTuft);
            for (const i of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(0, 1, 0); Bt.u.push(U[i][0], U[i][1]); } } }
      }

      flush(gR);

      /* ---- THE LAMPS (real models: episode 4 chapter 4's street lamp), each on the kerbside verge, its arm over the road;
         its light a painted pool on the ground and a glow at its head, sodium orange (never a light: v9.4, v15.1).
         `lampK(i, k)` burns one low (the heavy places, the walk back).
         THE MODEL, MEASURED (14 Dec 2026, after two passes of pictures had its glow floating a metre beside it): its
         pole stands 0.72 m to one side of its own origin (+x) and its head 0.68 m to the other (-x), 6.8 m up; a turn of
         atan2(-tz, tx) laid that arm ALONG the road. So: its origin 0.72 m roadward of where the pole is wanted, turned
         so -x is the road's side; the glow is then on the head. Its pole is painted steel at full metal: under this
         night's sky it read as chrome, so it is dulled here (the file untouched) */
      { const list = [];
        RS.lamps.forEach((s, i) => { const [x, z] = roadPos(s, 2.0), R = roadAt(s), [ox, oz] = roadPos(s, 2.72);
          list.push({ x: ox, y: 0, z: oz, ry: Math.atan2(R.tx, R.tz), s: 1 });
          solidBox(0.24, 2.4, 0.24, x, 1.2, z);
          const [hx, hz] = roadPos(s, 3.4), [px, pz] = roadPos(s, 1.6);
          /* (every part of a lamp's light is its own record's, so a lamp can be DEAD, the whole of it, or flicker: the road
             grown has one of each: b_world.js lampSet) */
          LAMPS.push({ s, i, x: hx, z: hz, k: 1, st: s === RS.lampDead ? 'dead' : s === RS.lampFlick ? 'flick' : 'on', fk: 1, tuft: TUFT54[s] || null,
            pool: pool(px, 0.03, pz, 19, 19, 0xff8426, 0.6, { look: 'lamps', parent: gR }),
            head: glow(hx, 6.76, hz, 1.7, 0xff9c44, 0.95, 'lamps', gR),
            more: [pool(hx, 0.034, hz, 7.5, 7.5, 0xffa040, 0.4, { look: 'lamps', parent: gR }), glow(hx, 6.7, hz, 7.0, 0xff8a30, 0.1, 'lamps', gR)] }); });
        many('w4streetlamp', list, gR, 7.5, (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt) { mt.metalness = 0.3; if (mt.color) mt.color.multiplyScalar(0.6); } }); }

      /* ---- THE ROAD'S OLD TREES (real models, never built in code: v24.20): rain trees, the wide umbrellas this road is
         known for, and angsanas between them, in the left verge and behind the chalets' hedge. Each stood by itself (one
         copy of its model's surfaces among them all) so the far ones can be left undrawn (roadCull). Night-toned, as
         episode 5 chapter 2's street trees were */
      /* (a leaf is matte: the models' own sheen made wet plastic of the crowns under the torch, seen from below them. A
         roughness of 1 was not enough: the models' own gloss sheet multiplies it back down, and the fourth pictures still
         had orange glints on every leaf over his head; the sheet is let go on these copies (the files untouched), after
         the copied `stand` has read it for its lift) */
      const dim = (k) => (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { const mt = o.material; mt.color.multiplyScalar(k); mt.roughness = 1; mt.metalness = 0;
        if (mt.roughnessMap || mt.metalnessMap) { mt.roughnessMap = null; mt.metalnessMap = null; mt.needsUpdate = true; } } });
      /* `near`: the same tree's fuller model (the yard's own rain tree, 112,118 triangles to the road tree's 34,787: one
         tree in two remeshes), drawn for the one tree he stands by (within about 16 m: the rain trees stand 33 m apart, so
         never two at once), where the lighter one's leaves are shards as long as a forearm (seen in the first pictures, 14
         Dec 2026; within 40 m, as the second pass had it, three and four of them were drawn at once, 450,000 triangles) */
      /* `far`: the same tree's FAR BODY (this chapter's own files, made from the models by tools/farbody.cjs:
         masters/v32.0/props/make.sh), drawn past about 45 m, where the night leaves a crown its shape and little else:
         6,652 and 5,621 triangles for the models' 34,787 and 27,684. Ten trees stand between 45 and 100 m of him on most
         of this road; a far body that has not landed leaves the model drawn all the way (v4.7) */
      /* THE ROAD'S TWO TREES ARE THIS CHAPTER'S OWN since 14 Dec 2026 (his R6: episode 4's two, at 34,787 and 27,684
         triangles, had leaves like shards against the new sky): a rain tree and an angsana made his way (a checked picture,
         Meshy, its remesh: masters/v32.0/props/make.sh), each in three bodies: `hd` at 60,000 for the one he walks beside,
         its own at 20,000 to about 45 m, its far body beyond (the far bodies made again from these). RT names each */
      const RT = { r: 'w54rain', a: 'w54ang' }, RTHD = { r: 'w54rainhd', a: 'w54anghd' };
      const FAR54 = { w54rain: 'w54rainfar', w54ang: 'w54angfar' };
      /* (a far body is lit as its model is: the models carry a metal map, so the copied `stand` lifts what the sky gives
         them threefold (bronzeLift), diffuse light and all; a far body without that lift stood a third less green beside
         its own model in the same view, measured 14 Dec 2026, though its colours by surface are the model's to the
         third decimal) */
      const farDim = (m) => { dim(0.36)(m); m.traverse(o => { if (o.isMesh && o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = 3; }); };
      const tree = (key, s, d, size, solid, near, rHd = 16, y0 = 0) => { const [x, z] = roadPos(s, d), ry = q() * 6.2832, g = stand(key, x, y0, z, ry, { parent: gR, s: size, done: dim(0.36) });
        const hd = near ? stand(near, x, y0, z, ry, { parent: gR, s: size, done: dim(0.36) }) : null; if (hd) hd.visible = false;
        const ff = FAR54[key] && have(FAR54[key]) ? stand(FAR54[key], x, y0, z, ry, { parent: gR, s: size, done: farDim }) : null; if (ff) ff.visible = false;
        ROADTREES.push({ g, hd, ff, x, z, on: true, onHd: false, onMid: true, wG: true, wHd: false, wFf: false, rHd, rMid: 45 }); if (solid) solidBox(solid, 2.4, solid, x, 1.2, z); };
      /* (the last rain tree, past the bend: its fuller body only right under it, 10 m: from where he stands on the walk
         back, looking at the others pass the tree, it is over his shoulder and the heaviest frame of the chapter) */
      /* (and two past the hill, on the inside of the bend, where the road goes out of sight: CP5.2) */
      /* (THE ROAD GROWN: THE TREE stands where the seventh of these stood, by the bus stop; the long stretch past lamp B has
         six more, a rain tree and an angsana by turns about seventeen metres apart, as the stretch before the stop has) */
      for (const [s, d, k, rHd] of RTREES54)
        tree(RT[k], s, d, k === 'r' ? 11.5 + q() * 2.5 : 1.25 + q() * 0.25, k === 'r' ? 0.8 : 0.7, RTHD[k], rHd || 16);
      /* (two at the forecourt's down-road edge, before the forest's two walls begin, CP5.3: each its lighter model only;
         the opening's eye stands 5 m from them, looking the other way until its last turn) */
      tree(RT.r, 15, -9.4, 12.5, 0, null); tree(RT.a, 16.5, -17.5, 1.35, 0, null);
      for (const [s, d, k] of [[20, 12.6, 'a'], [44, 14.6, 'r'], [70, 15.4, 'a'], [92, 14.4, 'r'], [118, 16, 'a'], [142, 14.8, 'r'], [164, 15.6, 'a'], [186, 14.6, 'r'], [206, 15.2, 'a'], [228, 15, 'r'], [250, 14.6, 'a'], [272, 15.4, 'r'],
                               [294, 14.8, 'a'], [316, 15.2, 'r'], [336, 14.6, 'a'], [356, 15.4, 'r']])
        tree(RT[k], s, d, k === 'r' ? 12 + q() * 3 : 1.3 + q() * 0.3, 0);
      /* (four on the hill's two flanks, up on the bank, before the forest's walls' ends: a wall of trees is a picture, and
         seen end-on from the stair's foot on a desktop's wide frame its end was a spire 20 m high; a real crown stands
         before each now) */
      for (const [s, d, k] of [[HE(186), -14.5, 'r'], [HE(181), -21, 'a'], [HE(231), -14, 'r'], [HE(239), -20.5, 'a']])
        tree(RT[k], s, d, k === 'r' ? 13 + q() * 3 : 1.4 + q() * 0.3, 0, null, 16, 2.0);

      /* ---- THE TREE (w54tree: the old fig made for this chapter, 19 m, masters/v32.0/props/make.sh), at the bank's foot
         at RS.tree, its trunk RS.treeD left of the footway's middle: a trunk 3.2 m across on roots 7 m wide, the drain
         piped under them (above). Turned so its ONE LONG LOW LIMB (the model's +x) reaches across the footway and the
         road, 13 m of it, 6.9 m up, its two hanging roots over the footway's middle, and its front is to the village.
         Its own body within 70 m (212,368 triangles: the model and its own crown again, crossed, tools/treecross.mjs);
         its far body beyond (tools/farbody.cjs); nothing past the haze (roadCull). If its file never lands: the road's own
         rain tree drawn large at its place, a real tree (v4.7) */
      { const [tx, tz] = roadPos(RS.tree, RS.treeD);
        if (have(WK.tree)) { const ry = faceIn(RS.tree) + Math.PI;
          things.tree = place('tree', WK.tree, tx, 0, tz, ry, { parent: gR, done: dim(0.36) });
          const ff = have(WK.treeFar) ? stand(WK.treeFar, tx, 0, tz, ry, { parent: gR, done: farDim }) : null; if (ff) ff.visible = false;
          ROADTREES.push({ g: things.tree, hd: null, ff, x: tx, z: tz, on: true, onHd: false, onMid: true, wG: true, wHd: false, wFf: false, rHd: 0, rMid: 70 });
          solidBox(3.4, 2.4, 3.4, tx, 1.2, tz); }
        else things.tree = place('tree', RTHD.r, tx, 0, tz, 0.6, { parent: gR, s: 19, done: dim(0.36) });
        /* (the stand-in is 112,118 triangles: its fuller body within 60 m, the road tree's own beyond, nothing past the
           haze: it was drawn whole from the road's other end, 130 m off, until its frame was weighed) */
        if (!have(WK.tree)) { const mid = stand(RT.r, tx, 0, tz, 0.6, { parent: gR, s: 19, done: dim(0.36) }); things.tree.visible = false;
          ROADTREES.push({ g: mid, hd: things.tree, ff: null, x: tx, z: tz, on: true, onHd: false, onMid: true, wG: true, wHd: false, wFf: false, rHd: 60, rMid: 45 }); }
        if (!have(WK.tree)) solidBox(1.6, 2.4, 1.6, tx, 1.2, tz); }
    }
    /* THE FAR TREES LEFT UNDRAWN: one more than about 100 m from the lens is behind the night's own haze (the road's look
       hides nine tenths of anything by then); it comes back at 92 m, so it never flickers at the line. A rain tree's
       fuller body for the one he stands by; each tree's far body past about 45 m; the bank's plants by their stretch.
       ONE RULE FOR EVERYTHING THIS SHOWS AND HIDES (`shown`): a thing's flag is written only while it still holds what
       this function last wrote. The engine's warm-up shows every hidden thing for one drawing and then turns each back
       BY TOGGLING it (main.js warmGeometry: `o.visible = !o.visible`), and this function runs inside that drawing (the
       scene's onBeforeRender): a flag written there was toggled to its opposite and never looked at again, because the
       first form wrote only when its own record changed. Found on this road, 14 Dec 2026 (tools/probes/e5c4weigh.mjs, then
       each tree's record read against its flags): after the curtain six far trees stood drawn that the record held
       undrawn, two of them with both bodies at once, and the tree beside him had neither: 990,000 triangles a frame where
       the record's own sum was 560,000. Now a thing another hand has shown is left alone for that drawing, so the warm-up
       draws it (its geometry is made ready under the curtain) and puts it back, and the next drawing sets it right; a
       flag found off its record for 45 drawings running is taken back (nothing but a warm-up should ever hold one) */
    const shown = (o, rec, k, want) => {
      if (o.visible !== rec[k]) { rec['n' + k] = (rec['n' + k] || 0) + 1; if (rec['n' + k] < 45) return; }
      rec['n' + k] = 0;
      if (o.visible !== want) o.visible = want;
      rec[k] = want;
    };
    function roadCull(cam) {
      /* (A LONG LENS BRINGS A TREE NEARER: its fuller body is chosen by how near it LOOKS, not how near it stands: the way
         back's zooms, his R40. At 2.3 times, a tree 30 m off was drawn in its far body, its leaves like blades across the
         top of a phone's frame: seen in the far lamp's own picture, 15 Dec 2026) */
      const zf = Math.max(1, Math.tan(35 * Math.PI / 180) / Math.tan(camera.fov * Math.PI / 360)), z2 = zf * zf;
      for (const T of ROADTREES) { const dx = T.x - cam.x, dz = T.z - cam.z, d2r = dx * dx + dz * dz, d2 = d2r / z2;
        T.on = T.on ? d2r < 100 * 100 : d2r < 92 * 92;
        T.onHd = !!T.hd && (T.onHd ? d2 < (T.rHd + 2) * (T.rHd + 2) : d2 < T.rHd * T.rHd);
        T.onMid = !T.ff || (T.onMid ? d2 < (T.rMid + 4) * (T.rMid + 4) : d2 < T.rMid * T.rMid);
        shown(T.g, T, 'wG', T.on && T.onMid && !T.onHd); if (T.hd) shown(T.hd, T, 'wHd', T.onHd); if (T.ff) shown(T.ff, T, 'wFf', T.on && !T.onMid); }
      for (const St of ROADBUSH) { const dx = St.x - cam.x, dz = St.z - cam.z, d2 = dx * dx + dz * dz;
        St.on = St.on ? d2 < 70 * 70 : d2 < 63 * 63;
        for (let i = 0; i < St.ims.length; i++) shown(St.ims[i], St.w, i, St.on); }
    }
    roadBuild();
    /* ================================================================ SET C, THE HILL'S FOOT (the tracker's CP5.2), built for real
       FROM THE PHOTOGRAPHS (docs/research/V32.0-CHANGI.md 2: looked at full size, never committed, nothing of them in
       the game): a steep grass slope; one long narrow concrete stair up it between chunky side kerbs, with landings; one
       rusted pipe rail on its left, broken in places; across the slope's TOP an old chain-link fence on posts with
       cranked heads, a gate at the stair's head and a blue board beside it; behind, the white three-storey block end-on,
       a dark hipped roof with wide eaves, CHANGI HOSPITAL in black on its end wall beside a plain round plaque (the
       real one carries a badge: no organisation's device is drawn, v9.3), louvred windows black; a lower two-storey
       wing to its left; a tall later slab behind; big trees round them.
       AT NIGHT, with no light on the site (the note's own account): the slope is black, the stair's edges and the rail
       catch his torch, the fence's mesh glints, THE BOARD ANSWERS A TORCH (it is reflective: `hillTick`), the block is a
       pale mass against a sky lit from below, its windows black.
       THE GROUND: the hill is a mound behind the road's bank. Its slope comes down to the footway only between about
       s 195 and 218 of the road before it grew (HE(): b_world.js; 279 and 302 now); before and after, its foot stands 14 m back behind the bank and the two walls of forest (b_xroad.js
       stops them for it), and its top is flat for the blocks. One function gives its height anywhere (`hillAt`), so the
       stair, the fence, the trees and the blocks stand on it.
       Nobody walks here (the walls of the road keep him on it), so nothing of it is solid. */
    const HILL54 = { board: null, at: null, k: 0, t: 0, far: [] };

    /* THE BLOCK'S END WALL, 15 m by 11.2 m: white render gone grey in streaks under every sill and down from the eaves;
       three floors of louvred windows, black; the place's name in black capitals beside a plain round plaque; a
       rainwater pipe; a door at the ground. Painted pale: the night and its haze darken it */
    function wHospEnd54(seed) {
      const W = 1024, H = 768, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 15.0;
      x.fillStyle = '#d9d4c6'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 260, 0.03, 14, 90);
      for (let i = 0; i < 90; i++) { const sx = r() * W, w = 2 + r() * 12, L = 60 + r() * 420, a = 0.04 + r() * 0.1, y0 = r() < 0.5 ? 0 : r() * H * 0.6;
        const g = x.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, `rgba(52,50,42,${a})`); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, y0, w, L); }
      /* moss low down and at the corners */
      for (let i = 0; i < 160; i++) { const px = r() * W, py = H - r() * r() * 190, q = 6 + r() * 26; x.fillStyle = `rgba(${52 + r() * 20},${70 + r() * 24},${44 + r() * 14},${0.05 + r() * 0.09})`; x.beginPath(); x.ellipse(px, py, q, q * 0.6, 0, 0, 6.2832); x.fill(); }
      /* the floors' string courses */
      for (const y of [3.75, 7.45]) { const py = H - y / 11.2 * H; x.fillStyle = 'rgba(70,66,58,0.35)'; x.fillRect(0, py - 3, W, 6); x.fillStyle = 'rgba(255,255,250,0.18)'; x.fillRect(0, py - 6, W, 3); }
      const win = (u, y, w, h, lou) => { const px = (u + 7.5) * pm, py = H - (y + h) / 11.2 * H, pw = w * pm, ph = h / 11.2 * H;
        x.fillStyle = '#0a0b0c'; x.fillRect(px, py, pw, ph);
        if (lou) { x.fillStyle = 'rgba(86,84,78,0.55)'; for (let k = 0; k < Math.floor(ph / 9); k++) x.fillRect(px + 2, py + 3 + k * 9, pw - 4, 3); }
        x.strokeStyle = 'rgba(120,116,104,0.8)'; x.lineWidth = 3; x.strokeRect(px, py, pw, ph);
        const g = x.createLinearGradient(0, py + ph, 0, py + ph + 90); g.addColorStop(0, 'rgba(48,46,40,0.3)'); g.addColorStop(1, 'rgba(48,46,40,0)'); x.fillStyle = g; x.fillRect(px - 2, py + ph, pw + 4, 90); };
      /* top floor: a row of four small louvres and two tall; middle: three vents and two tall; ground: a door and three small */
      for (const u of [-5.6, -3.4, 2.6, 4.8]) win(u, 8.6, 1.1, 1.5, true);
      for (const u of [-0.9, 0.5]) win(u, 8.2, 0.9, 2.1, false);
      for (const u of [-5.4, -3.2, 3.0]) win(u, 5.0, 1.3, 1.0, true);
      for (const u of [-0.9, 0.5]) win(u, 4.5, 0.9, 2.1, false);
      for (const u of [-5.8, -3.6, 3.4]) win(u, 1.5, 1.0, 0.9, true);
      win(-0.6, 0, 1.2, 2.3, false);
      win(5.2, 4.6, 1.2, 1.9, false);
      /* the name, as the wall has it: two lines of black capitals; the plaque left of it, plain */
      x.fillStyle = '#14130f'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = 'bold 44px Arial, Helvetica, sans-serif';
      const nx = (1.3 + 7.5) * pm, ny = H - 7.0 / 11.2 * H;
      x.fillText('CHANGI', nx, ny - 26); x.fillText('HOSPITAL', nx, ny + 24);
      x.fillStyle = 'rgba(150,160,170,0.55)'; x.beginPath(); x.arc(nx - 52, ny, 34, 0, 6.2832); x.fill(); x.strokeStyle = 'rgba(90,100,112,0.6)'; x.lineWidth = 3; x.stroke();
      /* a rainwater pipe down the right, its stain */
      { const px = (6.6 + 7.5) * pm; x.fillStyle = 'rgba(60,58,52,0.9)'; x.fillRect(px, 0, 7, H); x.fillStyle = 'rgba(40,38,34,0.16)'; x.fillRect(px - 10, 0, 28, H); }
      return c;
    }
    /* A LONG SIDE of it, 34 m by 11.2 m, drawn on clear glass: the ground floor's square openings, two floors of arches
       above with their lattice rails; every opening is a HOLE in the picture, the dark of the verandah behind it built */
    function wHospSide54(seed) {
      const W = 2048, H = 512, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 34.0, py = (y) => H - y / 11.2 * H;
      x.fillStyle = '#d6d1c3'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 300, 0.03, 12, 80);
      for (let i = 0; i < 150; i++) { const sx = r() * W, w = 2 + r() * 10, L = 40 + r() * 260, a = 0.04 + r() * 0.1, y0 = [0, py(7.45), py(3.75)][Math.floor(r() * 3)];
        const g = x.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, `rgba(52,50,42,${a})`); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, y0, w, L); }
      for (const y of [3.75, 7.45]) { x.fillStyle = 'rgba(70,66,58,0.4)'; x.fillRect(0, py(y) - 2, W, 5); }
      x.globalCompositeOperation = 'destination-out';
      const BAY = 34 / 10;
      for (let b = 0; b < 10; b++) { const u0 = b * BAY + 0.45, u1 = (b + 1) * BAY - 0.45, w = (u1 - u0) * pm;
        x.fillRect(u0 * pm, py(3.05), w, py(0.25) - py(3.05));                                               // the ground floor's square opening
        for (const y0 of [4.85, 8.5]) { const top = y0 + 1.55, rad = w / 2;                                  // an arch a floor: straight sides, a round head
          x.beginPath(); x.moveTo(u0 * pm, py(y0)); x.lineTo(u0 * pm, py(top)); x.arc(u0 * pm + rad, py(top), rad, Math.PI, 0); x.lineTo(u1 * pm, py(y0)); x.closePath(); x.fill(); } }
      x.globalCompositeOperation = 'source-over';
      /* the lattice rails under each arch: a band of crossed bars, pale */
      for (let b = 0; b < 10; b++) { const u0 = b * BAY + 0.45, u1 = (b + 1) * BAY - 0.45;
        for (const y0 of [3.95, 7.6]) { const a = u0 * pm, e = u1 * pm, t = py(y0 + 0.9), bt = py(y0);
          x.fillStyle = '#cfcabc'; x.fillRect(a, t, e - a, 5); x.fillRect(a, bt - 5, e - a, 5);
          x.strokeStyle = '#c9c4b6'; x.lineWidth = 3; for (let k = 0; k < 4; k++) { const q0 = a + (e - a) * k / 4, q1 = a + (e - a) * (k + 1) / 4; x.beginPath(); x.moveTo(q0, t); x.lineTo(q1, bt); x.moveTo(q1, t); x.lineTo(q0, bt); x.stroke(); } } }
      return c;
    }
    /* THE LOWER WING'S FRONT, 22.5 m by 7.6 m: two floors, nine windows a floor, black; the same tired white */
    function wHospWing54(seed) {
      const W = 1024, H = 384, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 22.5, py = (y) => H - y / 7.6 * H;
      x.fillStyle = '#d2cdbf'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 200, 0.03, 12, 70);
      for (let i = 0; i < 80; i++) { const sx = r() * W, w = 2 + r() * 10, L = 40 + r() * 200, a = 0.04 + r() * 0.1; const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(52,50,42,${a})`); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, r() < 0.6 ? 0 : py(3.7), w, L); }
      x.fillStyle = 'rgba(70,66,58,0.4)'; x.fillRect(0, py(3.7) - 2, W, 5);
      for (let f = 0; f < 2; f++) for (let k = 0; k < 9; k++) { const u = 0.7 + k * 2.4, y = 0.95 + f * 3.7; x.fillStyle = '#090a0b'; x.fillRect(u * pm, py(y + 1.7), 1.6 * pm, py(y) - py(y + 1.7)); x.strokeStyle = 'rgba(120,116,104,0.75)'; x.lineWidth = 2; x.strokeRect(u * pm, py(y + 1.7), 1.6 * pm, py(y) - py(y + 1.7));
        x.beginPath(); x.moveTo((u + 0.8) * pm, py(y + 1.7)); x.lineTo((u + 0.8) * pm, py(y)); x.stroke(); }
      return c;
    }
    /* THE TALL LATER SLAB, seen far behind: bands of dark windows between pale spandrels */
    function wHospSlab54(seed) {
      const W = 512, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#c9c5b9'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 120, 0.035, 12, 70);
      for (let f = 0; f < 7; f++) { const y = 22 + f * 70; x.fillStyle = '#0b0c0d'; x.fillRect(14, y, W - 28, 34); x.fillStyle = 'rgba(120,116,104,0.7)'; for (let k = 1; k < 10; k++) x.fillRect(14 + (W - 28) * k / 10 - 1, y, 3, 34); }
      for (let i = 0; i < 40; i++) { const sx = r() * W, L = 60 + r() * 300; const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, 'rgba(52,50,42,0.12)'); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, 0, 3 + r() * 8, L); }
      return c;
    }
    /* THE BOARD on the fence: blue, white words. The place's real boards carry an authority's mark, a telephone number and
       a code; this one carries the words alone (v9.3) */
    function wBoard54() {
      const W = 512, H = 352, [c, x] = wCanvas(W, H), r = rng(54290);
      x.fillStyle = '#1b4a9a'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 40, 0.05, 6, 40);
      x.strokeStyle = '#eef2f6'; x.lineWidth = 6; x.strokeRect(12, 12, W - 24, H - 24);
      x.fillStyle = '#f2f5f8'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = 'bold 62px Arial, Helvetica, sans-serif'; x.fillText('STATE', W / 2, 78); x.fillText('PROPERTY', W / 2, 146);
      x.fillRect(60, 188, W - 120, 5);
      x.font = 'bold 44px Arial, Helvetica, sans-serif'; x.fillText('NO TRESPASSING', W / 2, 238);
      x.font = 'bold 22px Arial, Helvetica, sans-serif'; x.fillText('Trespassers will be prosecuted', W / 2, 296);
      /* rust at two of its bolts, a scrape */
      for (const [bx, by] of [[30, 30], [W - 30, H - 30]]) { const g = x.createRadialGradient(bx, by, 2, bx, by, 30); g.addColorStop(0, 'rgba(110,60,30,0.7)'); g.addColorStop(1, 'rgba(110,60,30,0)'); x.fillStyle = g; x.fillRect(bx - 30, by - 30, 60, 60); }
      return c;
    }

    /* ONE TREAD of the stair, seen from above (its nosing along the picture's foot): old concrete, its front edge worn pale
       by feet, the back of it dark and green where nobody steps and the wet stays, a few fallen leaves */
    function wTread54(seed) {
      const W = 256, H = 128, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#77746c'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 2600; i++) { const v = 70 + r() * 80; x.fillStyle = `rgba(${v},${v - 2},${v - 8},${0.15 + r() * 0.25})`; x.fillRect(r() * W, r() * H, 1 + r() * 1.5, 1 + r() * 1.5); }
      { const g = x.createLinearGradient(0, 0, 0, H * 0.5); g.addColorStop(0, 'rgba(22,30,18,0.78)'); g.addColorStop(1, 'rgba(22,30,18,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H * 0.5); }
      for (let i = 0; i < 40; i++) { const px = r() * W, py = r() * r() * H * 0.6, q2 = 4 + r() * 14; x.fillStyle = `rgba(${40 + r() * 20},${62 + r() * 26},${34 + r() * 14},${0.18 + r() * 0.3})`; x.beginPath(); x.ellipse(px, py, q2, q2 * 0.5, 0, 0, 6.2832); x.fill(); }
      { const g = x.createLinearGradient(0, H * 0.78, 0, H); g.addColorStop(0, 'rgba(200,196,184,0)'); g.addColorStop(1, 'rgba(200,196,184,0.5)'); x.fillStyle = g; x.fillRect(0, H * 0.78, W, H * 0.22); }
      x.fillStyle = 'rgba(20,20,18,0.55)'; x.fillRect(0, H - 3, W, 3);
      for (let i = 0; i < 9; i++) { const px = r() * W, py = 10 + r() * (H - 26), a = r() * 3.14; x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = `rgba(${96 + r() * 50},${70 + r() * 30},${30 + r() * 16},0.85)`; x.beginPath(); x.ellipse(0, 0, 7 + r() * 4, 2.6 + r() * 1.4, 0, 0, 6.2832); x.fill(); x.restore(); }
      return c;
    }

    function hillBuild() {
      const q = rng(54200), H = HILLTOP.rise, RUN = HILLTOP.run, dA = XS.left - 0.4, ST = RS.stair;
      const S0 = HE(166), S1 = HE(232), OPEN0 = HE(184), OPEN1 = HE(232);     // the mound; where its mesh comes forward of the bank's line
      const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
      const wAt = (s) => sm(HE(184), HE(195), s) * (1 - sm(HE(218), HE(230), s));   // 1 where the slope comes down to the footway
      const footAt = (s) => dA - 14 * (1 - wAt(s));                           // the slope's foot: at the verge, or 14 m back behind the bank
      const bankAt = (d) => d > -6.1 ? 0 : Math.min(2.4, 2.4 * (-6.1 - d) / 5.9);
      /* (the slope is all but straight from foot to crest, so the stair, which is straight, lies IN it: with a rounder
         foot the stair's lower flight stood a third of a metre proud of the grass on its kerbs, like a new ramp: seen in
         the hill's first pictures, 14 Dec 2026) */
      const ease = (t) => { const e = 0.02; t = Math.min(1, Math.max(0, t)); return (t < e ? t * t / (2 * e) : t <= 1 - e ? t - e / 2 : (1 - e) - (1 - t) * (1 - t) / (2 * e)) / (1 - e); };
      const hillAt = (s, d) => Math.max(bankAt(d), H * ease((footAt(s) - d) / RUN));
      const P3h = (s, d, up = 0) => { const p = roadPos(s, d); return [p[0], hillAt(s, d) + up, p[1]]; };
      const night = (m, k) => { m.color.multiplyScalar(k); return m; };
      const mSlope = night(M({ map: wPic(wGrass54(54201, 150), 4.0, 4.0), roughness: 1 }), 0.62);
      const mConc = night(M({ map: wPic(wConcrete(54202), 1.4, 1.4), roughness: 0.94 }), 0.4);
      const mConcDark = night(M({ map: wPic(wConcrete(54203), 1.4, 1.4), roughness: 0.96 }), 0.26);
      const mTread = night(M({ map: wPic(wTread54(54212), 1, 1), roughness: 0.95 }), 0.5);
      /* (the rail's rust: brown and dull. Its first colour came up orange-red under the torch, the brightest thing on the
         hill after the board, and as thick as a wrist) */
      const mRustH = M({ color: 0x3a2318, roughness: 0.95, metalness: 0.1 });
      const mPostH = M({ color: 0x5c605e, roughness: 0.55, metalness: 0.5 });
      const mMeshH = night(M({ map: wPic(wMesh54(), 0.4, 0.4), alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.45 }), 0.85);
      const mEnd = night(M({ map: wPic(wHospEnd54(54204), 1, 1), roughness: 0.9 }), 0.62);
      const mSide = night(M({ map: wPic(wHospSide54(54205), 1, 1), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 }), 0.6);
      const mWing = night(M({ map: wPic(wHospWing54(54206), 1, 1), roughness: 0.9 }), 0.55);
      const mSlab = night(M({ map: wPic(wHospSlab54(54207), 1, 1), roughness: 0.9 }), 0.42);
      const mWhite = night(M({ map: wPic(wWeather('#d2cdbf', 54208), 3.0, 3.0), roughness: 0.9 }), 0.55);
      const mDark = B({ color: 0x050607 });                                    // the dark behind an opening: nothing is lit in there
      const mRoofH = night(M({ map: wPic(wTile54(54209), 2.0, 2.0), roughness: 0.9, side: THREE.DoubleSide }), 0.34);
      const mSoffit = night(M({ map: wPic(wBoards(54210, '#8a8478', 40), 2.4, 2.4), roughness: 0.95, side: THREE.DoubleSide }), 0.36);
      const mBoard = M({ map: wPic(wBoard54(), 1, 1), roughness: 0.45, metalness: 0.1, emissive: 0xffffff, emissiveMap: null, emissiveIntensity: 0 });
      mBoard.emissiveMap = mBoard.map; mBoard.color.multiplyScalar(0.7);
      const wallH = B({ map: wPic(wTreeWall54(54211, 70), 60, 26), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xaab0aa });

      /* ---- THE GROUND: one surface, smooth across its folds (each point's normal from the height's own slope) */
      { const Bt = batchOf(mSlope), DS = [dA, -4.8, -6.1, -9, -12, -15.4, -19.4, -23.4, -27.4, -32, -38, -44, -56, -76];
        const N = (s, d) => { const a = P3h(s - 0.5, d), b = P3h(s + 0.5, d), c = P3h(s, d - 0.5), e = P3h(s, d + 0.5);
          const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = e[0] - c[0], vy = e[1] - c[1], vz = e[2] - c[2];
          let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
          const l = Math.hypot(nx, ny, nz) || 1; return [nx / l, ny / l, nz / l]; };
        for (let s = S0; s < S1 - 1e-6; s += 2) { const e = Math.min(S1, s + 2), fore = s >= OPEN0 && e <= OPEN1;
          for (let i = fore ? 0 : 4; i < DS.length - 1; i++) { const d0 = DS[i], d1 = DS[i + 1];
            const V = [[s, d0], [e, d0], [e, d1], [s, d1]].map(([a, b]) => ({ p: P3h(a, b), n: N(a, b), u: [-b, a] }));
            const ax = V[1].p[0] - V[0].p[0], az = V[1].p[2] - V[0].p[2], bx = V[2].p[0] - V[0].p[0], bz = V[2].p[2] - V[0].p[2];
            const upw = (az * bx - ax * bz) > 0;                                // does (0, 1, 2) face up?
            for (const k of (upw ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2])) { const v = V[k]; Bt.p.push(v.p[0], v.p[1], v.p[2]); Bt.n.push(v.n[0], v.n[1], v.n[2]); Bt.u.push(v.u[0], v.u[1]); } } }
        /* (its two ends, behind the forest's walls: closed, so no lens ever looks under it) */
        for (const se of [S0, S1]) for (let i = 4; i < DS.length - 1; i++) { const a = P3h(se, DS[i]), b = P3h(se, DS[i + 1]); quad(mConcDark, [a[0], 0, a[2]], [b[0], 0, b[2]], b, a); quad(mConcDark, [b[0], 0, b[2]], [a[0], 0, a[2]], a, b); } }

      /* ---- THE STAIR: 56 risers of 19.6 cm in four flights, a landing between; its foot on the verge at the footway's
         edge, its head at the fence's gate. Two chunky side kerbs follow it up, as the photographs have them */
      const NST = 56, RISE = H / NST, LAND = 1.05, TREAD = (RUN - 0.5 - 3 * LAND) / NST, HALF = 0.62;
      const stairPts = [];                                                     // [d, y] at each nosing, from the foot
      { let d = dA - 0.25, y = 0; stairPts.push([d, y]);
        for (let i = 0; i < NST; i++) { y += RISE; const run = TREAD + ((i + 1) % 14 === 0 && i < NST - 1 ? LAND : 0);
          const a0 = at3(ST - HALF, d, y - RISE), a1 = at3(ST + HALF, d, y - RISE), b0 = at3(ST - HALF, d, y), b1 = at3(ST + HALF, d, y);
          quad(mConcDark, a0, a1, b1, b0, 0, i * 0.37);                          // the riser, facing down the slope, in its tread's shade
          const c0 = at3(ST - HALF, d - run, y), c1 = at3(ST + HALF, d - run, y);
          quadUV(mTread, b0, b1, c1, c0);                                        // the tread, its nosing at the picture's foot
          d -= run; stairPts.push([d, y]); }
        /* the side kerbs: a sloped coping 16 cm wide, 14 cm proud of the nosings, its faces down into the grass */
        for (const sd of [-1, 1]) for (let i = 0; i < stairPts.length - 1; i++) { const [d0, y0] = stairPts[i], [d1, y1] = stairPts[i + 1], u0 = ST + sd * HALF, u1 = ST + sd * (HALF + 0.16);
          const a = at3(u0, d0, y0 + 0.14), b = at3(u1, d0, y0 + 0.14), c = at3(u1, d1, y1 + 0.14), e = at3(u0, d1, y1 + 0.14);
          if (sd > 0) { quad(mConc, a, b, c, e); quad(mConcDark, b, at3(u1, d0, y0 - 0.5), at3(u1, d1, y1 - 0.5), c); quad(mConcDark, at3(u0, d0, y0 - 0.5), a, e, at3(u0, d1, y1 - 0.5)); }
          else { quad(mConc, b, a, e, c); quad(mConcDark, at3(u1, d0, y0 - 0.5), b, c, at3(u1, d1, y1 - 0.5)); quad(mConcDark, a, at3(u0, d0, y0 - 0.5), at3(u0, d1, y1 - 0.5), e); } }
        /* a slab at its foot, across the verge to the footway */
        ribbon(mConc, ST - HALF - 0.16, ST + HALF + 0.16, dA - 0.25, -XS.foot, 0.012, 0.012, { step: 0.8 }); }

      /* ---- ITS ONE RAIL, on the left going up: rusted pipe posts every nine risers, a top pipe and a middle one; two bays
         of it are gone (the top pipe of one hangs from its last post), one post leans */
      { const sR = ST - HALF - 0.08, posts = [];
        for (let i = 0; i < stairPts.length; i += 7) { const [d, y] = stairPts[i], lean = posts.length === 5 ? 0.16 : 0; posts.push({ d, y, lean });
          const a = at3(sR, d, y - 0.3), b = at3(sR - lean, d + lean * 0.4, y + 0.98); bar(mRustH, a, b, 0.019, 6); }
        for (let i = 0; i < posts.length - 1; i++) { const A = posts[i], Bq = posts[i + 1];
          if (i === 3) { const a = at3(sR, A.d, A.y + 0.96), b = at3(sR - 0.05, A.d - 0.9, A.y + 0.2); bar(mRustH, a, b, 0.016, 6); continue; }   // the top pipe, hanging from its post
          if (i === 4) continue;
          for (const h of [0.96, 0.52]) bar(mRustH, at3(sR - A.lean * h, A.d + A.lean * 0.4 * h, A.y + h), at3(sR - Bq.lean * h, Bq.d + Bq.lean * 0.4 * h, Bq.y + h), 0.016, 6); } }

      /* ---- THE FENCE along the slope's top, a metre back from its crest: chain-link 2.1 m on posts every 2.7 m, each with
         a head cranked out toward the road for three strands of wire; a GATE of two framed leaves at the stair's head,
         chained; the board beside it */
      { const crest = (s) => footAt(s) - RUN - 1.0, FS0 = HE(186), FS1 = HE(230); let prev = null;
        for (let s = FS0; s <= FS1 + 1e-6; s += 2.7) { const d = crest(s), p = P3h(s, d), gate = Math.abs(s - ST) < 1.36;
          const top = [p[0], p[1] + 2.1, p[2]], R = roadAt(s), hx = -R.tz * 0.34, hz = R.tx * 0.34, head = [top[0] + hx, top[1] + 0.34, top[2] + hz];
          bar(mPostH, [p[0], p[1] - 0.2, p[2]], top, 0.035, 6); bar(mPostH, top, head, 0.03, 6);
          if (prev && !(gate || prev.gate)) { quad(mMeshH, prev.p, p, top, prev.top, 0, 0);
            bar(mPostH, prev.top, top, 0.018, 5);
            for (const k of [0.3, 0.65, 1]) bar(mPostH, [prev.top[0] + (prev.head[0] - prev.top[0]) * k, prev.top[1] + 0.34 * k, prev.top[2] + (prev.head[2] - prev.top[2]) * k], [top[0] + hx * k, top[1] + 0.34 * k, top[2] + hz * k], 0.006, 4); }
          prev = { p, top, head, gate }; }
        /* the gate: two leaves of tube and mesh between two heavier posts, 2 m high, a chain where they meet */
        { const d = crest(ST), g0 = P3h(ST - 1.3, d), g1 = P3h(ST + 1.3, d), gm = P3h(ST, d), y0 = gm[1] + 0.08, y1 = gm[1] + 2.0;
          for (const g of [g0, g1]) bar(mPostH, [g[0], g[1] - 0.2, g[2]], [g[0], g[1] + 2.25, g[2]], 0.05, 8);
          for (const [a, b] of [[g0, gm], [gm, g1]]) { const A0 = [a[0], y0, a[2]], B0 = [b[0], y0, b[2]], A1 = [a[0], y1, a[2]], B1 = [b[0], y1, b[2]];
            quad(mMeshH, A0, B0, B1, A1, 0, 0); for (const [u, v] of [[A0, B0], [A1, B1], [A0, A1], [B0, B1], [A0, B1]]) bar(mPostH, u, v, 0.02, 6); }
          bar(mRustH, [gm[0] - 0.06, gm[1] + 1.05, gm[2]], [gm[0] + 0.06, gm[1] + 0.95, gm[2]], 0.02, 6);
          /* THE BOARD, a little right of the gate, wired to the mesh: it faces down the stair */
          const b0 = P3h(ST + 1.55, d, 1.0), b1 = P3h(ST + 2.75, d, 1.0), R = roadAt(ST), ox = -R.tz * 0.05, oz = R.tx * 0.05;
          const A = [b0[0] + ox, b0[1], b0[2] + oz], Bq = [b1[0] + ox, b1[1], b1[2] + oz];
          quadUV(mBoard, A, Bq, [Bq[0], Bq[1] + 0.82, Bq[2]], [A[0], A[1] + 0.82, A[2]]);
          HILL54.at = new THREE.Vector3((A[0] + Bq[0]) / 2, A[1] + 0.41, (A[2] + Bq[2]) / 2); HILL54.board = mBoard; } }
      /* ---- bushes gone wild by the stair's head and along the fence, as the photographs have them to the stair's right
         (real models: the road's own ixora, declared there), dark */
      { const dB2 = dA - RUN, list = [[ST + 2.6, dB2 + 2.2, 2.2], [ST + 4.2, dB2 + 0.8, 2.7], [ST + 6.4, dB2 + 3.0, 1.9], [ST + 8.5, dB2 + 1.2, 2.4], [ST - 3.8, dB2 + 1.4, 2.0], [ST - 8.2, dB2 + 0.6, 2.5]]
          .map(([s, d, size]) => { const p = P3h(s, d, -0.15); return { x: p[0], y: p[1], z: p[2], ry: q() * 6.2832, s: size }; });
        many('w5shrub', list, gR, 1.5, (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(0.36); mt.roughness = 1; mt.metalness = 0; } }); }
      flush(gR);

      /* ---- THE BLOCKS, on the hill's flat top, in a frame of their own: u along the road at the stair (to the right as he
         looks up the stair), v away from the road, y up from the hilltop */
      { const TB = roadAt(ST - 2), OB = roadPos(ST - 2, dA - RUN - 9), L3 = (u, y, v) => [OB[0] + TB.tx * u + TB.tz * v, H + y, OB[1] + TB.tz * u - TB.tx * v];
        const W2 = 7.5, DEP = 34, EV = 11.2, OV = 1.7, RID = 4.2;
        /* the hilltop's own ground under the blocks and the far trees, a hand lower than the mound's top where the two
           overlap (the mound's mesh follows the road's curve and stops 50 m back: further in, on the inside of that
           curve, its lines would cross) */
        quad(mSlope, L3(-92, -0.06, -6), L3(92, -0.06, -6), L3(92, -0.06, 72), L3(-92, -0.06, 72));
        /* the end wall he looks up at; its other three walls; the dark behind the long sides' openings, 2.6 m in */
        quadUV(mEnd, L3(-W2, 0, 0), L3(W2, 0, 0), L3(W2, EV, 0), L3(-W2, EV, 0));
        quadUV(mSide, L3(-W2, 0, DEP), L3(-W2, 0, 0), L3(-W2, EV, 0), L3(-W2, EV, DEP));
        quadUV(mSide, L3(W2, 0, 0), L3(W2, 0, DEP), L3(W2, EV, DEP), L3(W2, EV, 0));
        quad(mWhite, L3(W2, 0, DEP), L3(-W2, 0, DEP), L3(-W2, EV, DEP), L3(W2, EV, DEP));
        quad(mDark, L3(-W2 + 2.6, 0, DEP), L3(-W2 + 2.6, 0, 0.3), L3(-W2 + 2.6, EV, 0.3), L3(-W2 + 2.6, EV, DEP));
        quad(mDark, L3(W2 - 2.6, 0, 0.3), L3(W2 - 2.6, 0, DEP), L3(W2 - 2.6, EV, DEP), L3(W2 - 2.6, EV, 0.3));
        for (const y of [3.75, 7.45]) for (const sd of [-1, 1]) { const a = sd * W2, b = sd * (W2 - 2.6);                    // the verandahs' floors, seen from below through the arches
          quad(mSoffit, L3(Math.min(a, b), y, 0.3), L3(Math.max(a, b), y, 0.3), L3(Math.max(a, b), y, DEP), L3(Math.min(a, b), y, DEP)); }
        /* the roof: a low hip over wide eaves; their boarded underside is what he sees most of, from the stair's foot */
        const e0 = [-W2 - OV, -OV], e1 = [W2 + OV, DEP + OV], r0 = [0, W2 + 0.2], r1 = [0, DEP - W2 - 0.2];
        quad(mSoffit, L3(e0[0], EV, e1[1]), L3(e1[0], EV, e1[1]), L3(e1[0], EV, e0[1]), L3(e0[0], EV, e0[1]));
        tri(mRoofH, L3(e0[0], EV + 0.05, e0[1]), L3(e1[0], EV + 0.05, e0[1]), L3(r0[0], EV + RID, r0[1]));
        tri(mRoofH, L3(e1[0], EV + 0.05, e1[1]), L3(e0[0], EV + 0.05, e1[1]), L3(r1[0], EV + RID, r1[1]));
        planar(mRoofH, [L3(e0[0], EV + 0.05, e1[1]), L3(e0[0], EV + 0.05, e0[1]), L3(r0[0], EV + RID, r0[1]), L3(r1[0], EV + RID, r1[1])]);
        planar(mRoofH, [L3(e1[0], EV + 0.05, e0[1]), L3(e1[0], EV + 0.05, e1[1]), L3(r1[0], EV + RID, r1[1]), L3(r0[0], EV + RID, r0[1])]);
        /* the eaves' edge, a board a hand deep all round */
        { const C = [[e0[0], e0[1]], [e1[0], e0[1]], [e1[0], e1[1]], [e0[0], e1[1]]];
          for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4]; quad(mSoffit, L3(a[0], EV - 0.16, a[1]), L3(b[0], EV - 0.16, b[1]), L3(b[0], EV + 0.06, b[1]), L3(a[0], EV + 0.06, a[1])); } }
        /* the brackets under the end's eave: eight, each a small timber from the wall out to the edge */
        for (let k = 0; k < 8; k++) { const u = -W2 + 0.9 + k * (2 * W2 - 1.8) / 7; bar(mSoffit, L3(u, EV - 1.0, 0.02), L3(u, EV - 0.12, -OV + 0.2), 0.07, 4); }
        /* THE LOWER WING to the left: two floors, a flat roof behind a low parapet */
        { const u0 = -30, u1 = -W2, v0 = 8, v1 = 19, h = 7.6;
          quadUV(mWing, L3(u0, 0, v0), L3(u1, 0, v0), L3(u1, h, v0), L3(u0, h, v0));
          quad(mWhite, L3(u0, 0, v1), L3(u0, 0, v0), L3(u0, h, v0), L3(u0, h, v1));
          quad(mWhite, L3(u1, 0, v1), L3(u0, 0, v1), L3(u0, h, v1), L3(u1, h, v1));
          quad(mRoofH, L3(u0, h, v0), L3(u1, h, v0), L3(u1, h, v1), L3(u0, h, v1));
          quad(mWhite, L3(u0, h, v0), L3(u1, h, v0), L3(u1, h + 0.5, v0), L3(u0, h + 0.5, v0)); }
        /* THE TALL SLAB far behind to the right: six floors, its lift tower */
        { const u0 = 13, u1 = 33, v0 = 44, v1 = 57, h = 24;
          quadUV(mSlab, L3(u0, 0, v0), L3(u1, 0, v0), L3(u1, h, v0), L3(u0, h, v0));
          quadUV(mSlab, L3(u0, 0, v1), L3(u0, 0, v0), L3(u0, h, v0), L3(u0, h, v1));
          quad(mWhite, L3(u1, 0, v0), L3(u1, 0, v1), L3(u1, h, v1), L3(u1, h, v0));
          quad(mRoofH, L3(u0, h, v0), L3(u1, h, v0), L3(u1, h, v1), L3(u0, h, v1));
          quad(mWhite, L3(u1 - 5, h, v0 + 0.3), L3(u1 - 1, h, v0 + 0.3), L3(u1 - 1, h + 3.2, v0 + 0.3), L3(u1 - 5, h + 3.2, v0 + 0.3));
          quad(mWhite, L3(u1 - 5, h, v0 + 4.3), L3(u1 - 5, h, v0 + 0.3), L3(u1 - 5, h + 3.2, v0 + 0.3), L3(u1 - 5, h + 3.2, v0 + 4.3)); }
        /* the forecourt's far wall of trees, and the big trees round the blocks (the road trees' own far bodies: nobody
           comes within 45 m of the hilltop) */
        quad(wallH, L3(-84, -3, 66), L3(84, -3, 66), L3(84, 23, 66), L3(-84, 23, 66), 0, 0);
        const farDim = (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } });
        for (const [u, v, k, size] of [[-21, 30, 'r', 22], [21, 16, 'r', 25], [-38, 4, 'a', 1.9], [27, -1, 'a', 1.7], [-13, 46, 'r', 27], [9, 56, 'r', 23], [-52, 22, 'r', 24], [44, 30, 'a', 2.0]]) {
          const key = k === 'r' ? 'w54rainfar' : 'w54angfar'; if (!have(key)) continue; const p = L3(u, 0, v);
          HILL54.far.push(stand(key, p[0], p[1] - 0.3, p[2], q() * 6.2832, { parent: gR, s: size, done: farDim })); } }
      /* ---- WHERE THE ROAD GOES OUT OF SIGHT: an arc of far trees round its last point, 58 m out, from behind the chalets'
         own far wall round to behind the hill's. The road's far wall of trees stops where the road's line does, and from
         the stair's foot its end stood against the sky as a block with a straight side (seen in the hill's first pictures:
         the same fault the sea gap's ends had) */
      /* (from the outside round to dead ahead, no further: on the inside the road bends back toward the hill, and an arc
         carried on round came out as a wall 25 m high across the stair itself: the hill's second pictures. The inside of
         the bend is closed by the forest's own two walls and the hilltop's) */
      { const Eh = roadAt(RD.L), R0 = 58, N0 = 8, a0 = 118, a1 = -5; let prev = null, u = 0;
        for (let i = 0; i <= N0; i++) { const a = (a0 + (a1 - a0) * i / N0) * Math.PI / 180, cx = Math.cos(a), sx = Math.sin(a);
          const p = [Eh.x + (Eh.tx * cx - Eh.tz * sx) * R0, Eh.z + (Eh.tz * cx + Eh.tx * sx) * R0];
          if (prev) { quad(wallH, [prev[0], -1, prev[1]], [p[0], -1, p[1]], [p[0], 25, p[1]], [prev[0], 25, prev[1]], u, 0); u += Math.hypot(p[0] - prev[0], p[1] - prev[1]); }
          prev = p; } }
      flush(gR);
    }
    /* THE BOARD ANSWERS HIS TORCH: a reflective sign gives a torch's light back to the one holding it. With the torch on and
       the lens turned toward it, the board's own words glow, more the squarer he faces it and the nearer he stands; with
       the torch off it is a dark panel. Eased, so it comes up as the beam crosses it */
    const _hbd = { f: null, v: null };
    function hillTick(cam) {
      const Bd = HILL54.board; if (!Bd || !HILL54.at) return;
      if (!_hbd.f) { _hbd.f = new THREE.Vector3(); _hbd.v = new THREE.Vector3(); }
      const now = performance.now(), wdt = Math.min(0.1, Math.max(0, (now - (HILL54.t || now)) / 1000)); HILL54.t = now;
      let want = 0;
      if (kit && kit.torchIsOn && kit.torchIsOn()) { cam.getWorldDirection(_hbd.f); _hbd.v.copy(HILL54.at).sub(cam.getWorldPosition(_camW)); const d = _hbd.v.length();
        if (d < 70) { const c = Math.max(0, _hbd.f.dot(_hbd.v) / Math.max(1e-3, d)); want = Math.pow(c, 24) * Math.min(1, 1.25 - d / 70) * 0.9; } }
      HILL54.k += (want - HILL54.k) * Math.min(1, wdt * 9);
      const k = HILL54.k < 0.003 ? 0 : HILL54.k;
      if (Math.abs(Bd.emissiveIntensity - k) > 0.002) Bd.emissiveIntensity = k;
    }
    hillBuild();
    /* ================================================================ SET A · THE VILLAGE'S EDGE, BUILT (masters/v32.0/parts/
       b_zvillage.js; the tracker's CP5.3; the plan's 6.2 and 8, F0). Until 14 Dec 2026 this was M1's stand-in: a tiled
       floor under an empty sky and a road that ended in nothing (Chad, R6: "Do you see how incomplete your road and
       outdoor environment looks like").

       WHAT STANDS HERE, as that kind of place in Singapore is: the road's village end is a hawker centre beside its
       road. The footway comes out from under the hall's front; the nine stand on its forecourt in the opening.
         THE HALL: an open-sided hall under one low pitched roof on square columns, 22 m across and 16.5 m deep. Its
           front bay is the eating floor (round fixed tables, each with its four stools; ceiling fans; fluorescent tubes);
           seven metres in, the row of eight stalls: two pictures of four stalls each, made as pictures and their boards'
           words drawn here (masters/v32.0/props/stallboards.py), laid on a wall with the hall's own columns standing
           before each pier (the last chapter's way: a picture on real depth, never one flat card). The centre's name on
           the beam over the way in: a real place keeps its real name (R49), no authority's mark (v9.3).
         THE FORECOURT: precast pavers from the hall's front to where the footway's slabs begin; two tables out in the
           open; two motorbikes; planters.
         THE ROAD goes on past the hall's side to the village's street, 23 m on: a zebra crossing with its two amber
           beacons, the junction, and across it a four-storey block of flats over a row of shops behind a covered way.
         ACROSS THE ROAD: the car park behind a clipped hedge, its bays, its two lamps, cars in its far row; a taxi
           stand on the kerb with one taxi waiting; past the car park the dark line of trees Ryan looks at.
       He walks none of it: the road's own walls keep him this side of the hall's front line (b_world.js). It is seen
       from the forecourt (the opening's eye stands 12 m from the stalls), from the road beside it, and from down the
       road as the lit thing he leaves behind. EVERYTHING HERE IS PLACED IN THE WORLD'S OWN METRES: the road's first
       24 m run straight down -z from z 106 with x its lateral d, so a place here is (d, 106 - s).

       THE LIGHT: no lamp is added (v9.4, v15.1). What the tubes light carries that light itself: the pictures are
       unlit, the hall's own things carry their picture as their own light; pools and glows are painted. */
    const VIL = { g: null, cx: 0, cz: 118, on: true, w: true, fans: [], beacons: [], t: 0 };
    const VZ0 = RD.Z[0];                                             // 106: the road's first point
    const HALL54 = { z0: VZ0 - RS.front, zs: VZ0 - RS.front + 7.0, z1: VZ0 - RS.front + 16.5, x0: -19.8, x1: 2.2, cols: [2.0, -3.4, -8.8, -14.2, -19.6], beam: 3.7, eaveY: 4.2, eaveZ: VZ0 - RS.front - 1.4, ridgeY: 6.5 };

    /* ---------------------------------------------- the pictures made for it (props/keys.json): each loaded once, its faces
       unseen until it lands (v4.7); the curtain waits for them (parsePend) */
    const VPIC = new Map();
    function villagePic(key, k = 0.8) {
      const m = B({ color: 0xffffff, toneMapped: false }); m.color.multiplyScalar(k); m.visible = false;
      let F = VPIC.get(key);
      if (!F) { F = { mats: [], tx: null }; VPIC.set(key, F);
        if (!have(key)) waiting.add(key);
        else { parsePend++;
          loadImageTexture(key, 'image/webp').then(tx => { parsePend--; if (!alive) return;
            if (!tx) { console.warn('e5c4 world: the picture ' + key + ' did not load: its face stays unseen'); return; }
            tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.needsUpdate = true; madeTex.push(tx); F.tx = tx;
            for (const q of F.mats) { q.map = tx; q.visible = true; q.needsUpdate = true; } }).catch(() => { parsePend = Math.max(0, parsePend - 1); }); } }
      F.mats.push(m); if (F.tx) { m.map = F.tx; m.visible = true; }
      return m;
    }
    /* a picture standing in the plane z = Z (x0..x1, y0..y1) facing -z (toward the road's length), read the right way
       round from there; its rows from the picture's top (v 0) down to `vb` (the wall's foot in the picture) */
    function vPicZ(mat, Z, x0, x1, y0, y1, vb, parent) {
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute([x1, y0, Z, x0, y0, Z, x0, y1, Z, x1, y1, Z], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, vb, 1, vb, 1, 0, 0, 0], 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const q = new THREE.Mesh(g, mat); q.name = 'the village: a picture'; q.matrixAutoUpdate = false; q.updateMatrix(); parent.add(q); return q;
    }

    /* ---------------------------------------------- ITS PAINTED SURFACES (each at its real size) */
    /* THE FORECOURT'S PAVERS, 1.6 m square: precast blocks 20 x 10 cm in stretcher courses, grey with a share of old red,
       sand in the joints, a darker walked line, gum and oil spots */
    function wPavers54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed), bw = W / 8, bh = W / 16;
      x.fillStyle = '#4e4a44'; x.fillRect(0, 0, W, W);
      for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const ox = (j % 2) * bw / 2, t = r(), k = 0.84 + r() * 0.24;
        const col = t < 0.2 ? [132, 92, 80] : t < 0.3 ? [112, 106, 98] : [126, 122, 114];
        for (const wx of [0, W]) { const px = i * bw + ox + wx; if (px > W || px + bw < 0) continue;
          x.fillStyle = `rgb(${(col[0] * k) | 0},${(col[1] * k) | 0},${(col[2] * k) | 0})`; x.fillRect(px + 1.2, j * bh + 1.2, bw - 2.4, bh - 2.4);
          for (let s2 = 0; s2 < 14; s2++) { x.fillStyle = `rgba(${r() < 0.5 ? '30,28,24' : '220,214,200'},${0.06 + r() * 0.1})`; x.fillRect(px + 2 + r() * (bw - 4), j * bh + 2 + r() * (bh - 4), 1 + r() * 2, 1 + r()); } } }
      wSpots(x, W, W, r, 60, 0.07, 20, 90);
      for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(18,18,18,${0.4 + r() * 0.35})`; x.beginPath(); x.ellipse(r() * W, r() * W, 2 + r() * 3, 1.6 + r() * 2.4, r() * 3, 0, 6.2832); x.fill(); }
      return c;
    }
    /* THE HALL'S FLOOR, 1.2 m square: homogeneous tiles 30 cm, a warm grey-beige, each its own, dark grout, the sheen worn
       off along the aisles, mop streaks */
    function wHallTile54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed), T = W / 4;
      x.fillStyle = '#3c3a36'; x.fillRect(0, 0, W, W);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const k = 0.9 + r() * 0.16;
        x.fillStyle = `rgb(${(168 * k) | 0},${(160 * k) | 0},${(144 * k) | 0})`; x.fillRect(i * T + 1.5, j * T + 1.5, T - 3, T - 3);
        for (let s2 = 0; s2 < 220; s2++) { const v = r(); x.fillStyle = v < 0.5 ? `rgba(60,54,46,${0.08 + r() * 0.14})` : `rgba(240,236,224,${0.08 + r() * 0.12})`; x.fillRect(i * T + 2 + r() * (T - 4), j * T + 2 + r() * (T - 4), 1 + r() * 1.6, 1 + r() * 1.6); } }
      wSpots(x, W, W, r, 70, 0.06, 24, 110);
      for (let i = 0; i < 12; i++) { x.strokeStyle = `rgba(255,252,240,${0.03 + r() * 0.04})`; x.lineWidth = 10 + r() * 18; x.beginPath(); const a = r() * W, b = r() * W; x.moveTo(a, b); x.quadraticCurveTo(a + (r() - 0.5) * 300, b + (r() - 0.5) * 300, a + (r() - 0.5) * 420, b + (r() - 0.5) * 420); x.stroke(); }
      return c;
    }
    /* THE ROOF'S UNDERSIDE, 2.4 m square: profiled steel sheet (a rib every 20 cm) painted off-white years ago, a purlin
       across it every 1.2 m in its own shadow, dust, a water stain or two */
    function wDeck54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#b9b6aa'; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 12; i++) { const px = i * W / 12; const g = x.createLinearGradient(px, 0, px + W / 12, 0);
        g.addColorStop(0, 'rgba(0,0,0,0.28)'); g.addColorStop(0.18, 'rgba(255,255,255,0.1)'); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.2)'); x.fillStyle = g; x.fillRect(px, 0, W / 12, W); }
      for (const py of [W * 0.25, W * 0.75]) { x.fillStyle = '#6f6d66'; x.fillRect(0, py - 9, W, 18); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(0, py + 9, W, 12); x.fillStyle = 'rgba(255,255,255,0.14)'; x.fillRect(0, py - 9, W, 3); }
      wSpots(x, W, W, r, 60, 0.08, 20, 90);
      for (let i = 0; i < 3; i++) { const px = r() * W, py = r() * W, q = 30 + r() * 50, g = x.createRadialGradient(px, py, q * 0.5, px, py, q); g.addColorStop(0, 'rgba(120,96,60,0.16)'); g.addColorStop(0.8, 'rgba(120,96,60,0.24)'); g.addColorStop(1, 'rgba(120,96,60,0)'); x.fillStyle = g; x.fillRect(px - q, py - q, q * 2, q * 2); }
      return c;
    }
    /* A TABLE'S TOP, seen from above: cream laminate, a darker moulded rim, ring marks and scratches */
    function wTableTop54(seed) {
      const W = 256, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#d9d2bd'; x.fillRect(0, 0, W, W); wSpots(x, W, W, r, 60, 0.05, 6, 40);
      for (let i = 0; i < 9; i++) { x.strokeStyle = `rgba(90,70,40,${0.07 + r() * 0.09})`; x.lineWidth = 1.2 + r(); x.beginPath(); x.arc(40 + r() * 176, 40 + r() * 176, 9 + r() * 10, 0, 6.2832); x.stroke(); }
      for (let i = 0; i < 60; i++) { x.strokeStyle = `rgba(255,255,250,${0.05 + r() * 0.08})`; x.lineWidth = 0.6; x.beginPath(); const a = r() * W, b = r() * W; x.moveTo(a, b); x.lineTo(a + (r() - 0.5) * 50, b + (r() - 0.5) * 50); x.stroke(); }
      return c;
    }
    /* THE WALL OVER THE STALLS and the hall's road side, 4 m of it by 2 m: painted render the colour of the piers, greasy
       dust gathered toward the roof, a row of precast vent blocks, a conduit */
    function wUpper54(seed) {
      const W = 1024, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#cfc8b2'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 220, 0.035, 10, 70);
      { const g = x.createLinearGradient(0, 0, 0, H * 0.7); g.addColorStop(0, 'rgba(40,34,24,0.5)'); g.addColorStop(1, 'rgba(40,34,24,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H * 0.7); }
      for (let b = 0; b < 4; b++) for (let k = 0; k < 5; k++) { const px = b * 256 + 34 + k * 38, py = H * 0.46;
        x.fillStyle = '#0e0f10'; x.fillRect(px, py, 32, 32); x.strokeStyle = '#a8a290'; x.lineWidth = 3; x.strokeRect(px, py, 32, 32);
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + 32, py + 32); x.moveTo(px + 32, py); x.lineTo(px, py + 32); x.stroke(); }
      x.fillStyle = 'rgba(80,76,66,0.9)'; x.fillRect(0, H * 0.84, W, 5);
      for (let i = 0; i < 40; i++) { const sx = r() * W, L = 40 + r() * 200; const g = x.createLinearGradient(0, H * 0.56, 0, H * 0.56 + L); g.addColorStop(0, `rgba(50,44,34,${0.1 + r() * 0.12})`); g.addColorStop(1, 'rgba(50,44,34,0)'); x.fillStyle = g; x.fillRect(sx, H * 0.56, 3 + r() * 9, L); }
      return c;
    }
    /* A DRAIN'S GRATING along the hall's front, 1.2 m of it: cast bars across a dark slot */
    function wGrating54() {
      const [c, x] = wCanvas(256, 64); x.fillStyle = '#0c0d0d'; x.fillRect(0, 0, 256, 64);
      x.fillStyle = '#4a4c4a'; for (let i = 0; i < 32; i++) x.fillRect(i * 8 + 1, 5, 4.5, 54);
      x.fillStyle = '#5c5e5a'; x.fillRect(0, 0, 256, 5); x.fillRect(0, 59, 256, 5); x.fillRect(0, 29, 256, 5);
      return c;
    }
    /* THE BLOCK ACROSS THE JUNCTION, its three upper floors (76 m by 8.7 m): a common corridor along each floor behind a
       parapet with one band of old colour, a column every 3.8 m, doors and windows dark in the corridor's shade */
    function wBlockUp54(seed) {
      const W = 2048, H = 256, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 76, fh = H / 3;
      x.fillStyle = '#cdc6b4'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 400, 0.035, 8, 60);
      for (let f = 0; f < 3; f++) { const y0 = f * fh;                                         // (a floor, its top at y0)
        x.fillStyle = '#0d0e11'; x.fillRect(0, y0 + fh * 0.1, W, fh * 0.55);                    // the corridor's opening
        for (let b = 0; b < 20; b++) { const px = b * 3.8 * pm;
          x.fillStyle = '#1b1d22'; x.fillRect(px + 0.5 * pm, y0 + fh * 0.16, 0.9 * pm, fh * 0.49);                  // a door
          x.fillStyle = '#15171b'; x.fillRect(px + 1.8 * pm, y0 + fh * 0.2, 1.5 * pm, fh * 0.28);                   // a window, louvred
          x.fillStyle = 'rgba(70,72,78,0.5)'; for (let k = 0; k < 5; k++) x.fillRect(px + 1.8 * pm, y0 + fh * (0.22 + k * 0.05), 1.5 * pm, 1.5);
          x.fillStyle = '#c4bdab'; x.fillRect(px - 0.17 * pm, y0, 0.34 * pm, fh); }                                   // the column
        x.fillStyle = '#c9c2b0'; x.fillRect(0, y0 + fh * 0.65, W, fh * 0.35);                    // the parapet
        x.fillStyle = '#5d7f84'; x.fillRect(0, y0 + fh * 0.7, W, fh * 0.07);                     // its band of colour
        x.fillStyle = 'rgba(60,54,44,0.35)'; x.fillRect(0, y0 + fh * 0.985, W, fh * 0.015);
        for (let i = 0; i < 70; i++) { const sx = r() * W, L = 6 + r() * (fh * 0.3); const g = x.createLinearGradient(0, y0 + fh * 0.72, 0, y0 + fh * 0.72 + L); g.addColorStop(0, `rgba(46,42,34,${0.1 + r() * 0.14})`); g.addColorStop(1, 'rgba(46,42,34,0)'); x.fillStyle = g; x.fillRect(sx, y0 + fh * 0.72, 2 + r() * 6, L); } }
      return c;
    }
    /* ITS LIGHTS, on clear glass, laid a hand before the wall: a tube in the corridor's ceiling at most doors (a corridor
       at night is a dotted line of them), the wash each throws down the wall behind it, and a few flats still awake */
    function wBlockLit54(seed) {
      const W = 2048, H = 256, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 76, fh = H / 3;
      x.clearRect(0, 0, W, H);
      for (let f = 0; f < 3; f++) { const y0 = f * fh;
        for (let b = 0; b < 20; b++) { const px = b * 3.8 * pm;
          if (r() < 0.82) { const cx = px + 1.9 * pm, g = x.createRadialGradient(cx, y0 + fh * 0.14, 1, cx, y0 + fh * 0.3, 1.9 * pm);
            g.addColorStop(0, 'rgba(226,236,224,0.5)'); g.addColorStop(1, 'rgba(226,236,224,0)'); x.fillStyle = g; x.fillRect(px, y0 + fh * 0.1, 3.8 * pm, fh * 0.55);
            x.fillStyle = 'rgba(240,248,240,1)'; x.fillRect(cx - 0.55 * pm, y0 + fh * 0.115, 1.1 * pm, 2.4); }
          if (r() < 0.24) { const warm = r() < 0.7; x.fillStyle = warm ? 'rgba(255,214,150,0.95)' : 'rgba(170,200,255,0.9)'; x.fillRect(px + 1.86 * pm, y0 + fh * 0.21, 1.38 * pm, fh * 0.26);
            x.fillStyle = 'rgba(40,30,20,0.5)'; for (let k = 0; k < 5; k++) x.fillRect(px + 1.86 * pm, y0 + fh * (0.22 + k * 0.05), 1.38 * pm, 1.2); } } }
      return c;
    }
    /* ITS ROW OF SHOPS behind the covered way (76 m by 3.4 m): twenty fronts, most shuttered for the night, a board over
       each; and on clear glass the few still open, their boards lit (plain trade words, no real shop's name: v9.3) */
    const SHOPS54 = [['MINIMART', '#1d5fa8', 1], ['HAIR SALON', '#7a2c62', 0], ['BICYCLE RENTAL', '#c2491c', 0], ['SEAFOOD', '#b4141a', 1], ['PROVISION SHOP', '#2c6b3a', 0], ['TAILOR', '#51443a', 0], ['FISHING TACKLE', '#17508c', 0],
      ['COFFEE SHOP', '#a8141a', 1], ['CLINIC', '#1f7a70', 0], ['LAUNDRY', '#3a66b0', 0], ['BAKERY', '#a26a1c', 0], ['MONEY CHANGER', '#1c1c1c', 0], ['BEER GARDEN', '#1e5a2c', 1], ['HARDWARE', '#8a2a1a', 0],
      ['SUNDRIES', '#5a3c8a', 0], ['PHOTO STUDIO', '#2a2a2a', 0], ['24 HR MART', '#0c7a3c', 1], ['TRAVEL', '#1a4c8a', 0], ['OPTICIAN', '#6a1c3c', 0], ['BARBER', '#2c2c5a', 0]];
    function wBlockShops54(seed, lit) {
      const W = 2048, H = 128, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 76, sy = H * 0.2;
      if (lit) x.clearRect(0, 0, W, H); else { x.fillStyle = '#2b2a28'; x.fillRect(0, 0, W, H); }
      for (let b = 0; b < 20; b++) { const px = b * 3.8 * pm, pw = 3.8 * pm, [word, ground, open] = SHOPS54[b];
        if (!lit) {
          x.fillStyle = '#6f7074'; x.fillRect(px + 4, sy, pw - 8, H - sy);                                              // the shutter, its slats
          for (let y = sy; y < H; y += 5) { x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(px + 4, y, pw - 8, 1.6); x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(px + 4, y + 2, pw - 8, 1); }
          x.fillStyle = ground; x.fillRect(px + 3, 2, pw - 6, sy - 4); x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(px + 3, 2, pw - 6, sy - 4);
          x.fillStyle = 'rgba(236,232,220,0.75)'; x.font = 'bold 15px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word, px + pw / 2, sy / 2 + 1, pw - 14);
          x.fillStyle = '#1c1b1a'; x.fillRect(px - 2, 0, 4, H); }
        else if (open) {
          const g = x.createLinearGradient(0, sy, 0, H); g.addColorStop(0, 'rgba(238,244,232,0.98)'); g.addColorStop(1, 'rgba(206,214,196,0.98)'); x.fillStyle = g; x.fillRect(px + 5, sy + 2, pw - 10, H - sy - 2);
          for (let k = 0; k < 16; k++) { x.fillStyle = `rgba(${40 + r() * 170},${40 + r() * 150},${30 + r() * 130},0.85)`; x.fillRect(px + 8 + r() * (pw - 22), sy + 10 + r() * (H - sy - 26), 4 + r() * 12, 5 + r() * 16); }   // goods on shelves, far off
          x.fillStyle = 'rgba(30,30,30,0.85)'; x.fillRect(px + pw * 0.5 - 1.5, sy + 2, 3, H - sy);
          x.fillStyle = ground; x.fillRect(px + 3, 2, pw - 6, sy - 4);
          x.fillStyle = '#fffbe8'; x.font = 'bold 15px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word, px + pw / 2, sy / 2 + 1, pw - 14); } }
      return c;
    }
    /* A BEACON'S POLE at the crossing: black and white bands */
    function wBeacon54() { const [c, x] = wCanvas(16, 128); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#e8e8e2' : '#141414'; x.fillRect(0, i * 16, 16, 16); } return c; }

    function villageBuild() {
      const q = rng(54300), H = HALL54, gV = new THREE.Group(); gV.name = "the village's edge"; gR.add(gV); VIL.g = gV;
      const RD0 = XS.kerb + 0.03, RD1 = XS.far - 0.03, MID = (XS.kerb + XS.far) / 2;
      const night = (m, k = 0.6) => { m.color.multiplyScalar(k); return m; };
      /* a thing the hall's tubes light: its picture is its own light too (no lamp is added) */
      const lit = (o, e = 0.5, k = 0.55) => { const m = M(Object.assign({ roughness: 0.8 }, o)); m.emissive = new THREE.Color(0xffffff); m.emissiveMap = m.map || null; if (!m.map) m.emissive.copy(m.color); m.emissiveIntensity = e; m.color.multiplyScalar(k); return m; };
      const yUnder = (z) => (z <= VZ0 - RS.front + 8.25 ? H.eaveY + (z - H.eaveZ) * (H.ridgeY - H.eaveY) / (H.z0 + 8.25 - H.eaveZ) : H.eaveY + (2 * (H.z0 + 8.25) - H.eaveZ - z) * (H.ridgeY - H.eaveY) / (H.z0 + 8.25 - H.eaveZ));
      const ZR = H.z0 + 8.25, ZB = 2 * ZR - H.eaveZ, XL = H.x0 - 1.2, XR = H.x1 + 1.2;     // the ridge, the back eave, the roof's two ends

      /* ---- materials */
      const mPavers = night(M({ map: wPic(wPavers54(54301), 1.6, 1.6), roughness: 0.92 }), 0.62);
      const mHallFloor = lit({ map: wPic(wHallTile54(54302), 1.2, 1.2), roughness: 0.5 }, 0.5, 0.5);
      const mDeck = lit({ map: wPic(wDeck54(54303), 2.4, 2.4), roughness: 0.9, side: THREE.DoubleSide }, 0.42, 0.4);
      const mRoofTop = M({ color: 0x1b2022, roughness: 0.55, metalness: 0.35 });
      const mCol = lit({ map: wPic(wWeather('#d6cfba', 54304), 1.6, 3.2), roughness: 0.85 }, 0.5, 0.55);
      const mColLow = lit({ map: wPic(wWeather('#2f5a44', 54305), 1.6, 3.2), roughness: 0.8 }, 0.42, 0.55);
      const mBeam = lit({ map: wPic(wWeather('#cfc8b4', 54306), 3.0, 3.0), roughness: 0.9 }, 0.4, 0.5);
      const mUpper = lit({ map: wPic(wUpper54(54307), 4.0, 2.0), roughness: 0.9 }, 0.34, 0.5);
      const mSideWall = night(M({ map: wPic(wUpper54(54308), 4.0, 2.0), roughness: 0.9 }), 0.5);
      const mFascia = night(M({ color: 0x1f4a36, roughness: 0.7 }), 0.7);
      const mGrating = night(M({ map: wPic(wGrating54(), 1.2, 0.3), roughness: 0.6, metalness: 0.4 }), 0.8);
      const mTop = lit({ map: wPic(wTableTop54(54309), 1.07, 1.07), roughness: 0.4 }, 0.5, 0.55);
      const mSteel = lit({ color: 0x8e9296, roughness: 0.35, metalness: 0.7 }, 0.16, 1);
      const mStoolA = lit({ color: 0xc8541e, roughness: 0.55 }, 0.34, 0.8), mStoolB = lit({ color: 0xd8a21c, roughness: 0.55 }, 0.34, 0.8);
      const mTube = B({ color: 0xf2f8ff, toneMapped: false });
      const mTubeBody = lit({ color: 0xd8d8d2, roughness: 0.6 }, 0.5, 0.8);
      const mFan = lit({ color: 0xcfcbc0, roughness: 0.5, metalness: 0.2 }, 0.3, 0.7);
      const mRoadV = night(M({ map: wPic(wRoad54(54310), 7.0, 14.0), roughness: 0.94 }));
      const mKerbV = night(M({ map: wPic(wKerb54(54311), 0.3, 0.92), roughness: 0.88 }));
      const mLineWV = night(M({ map: wPic(wPaint54(54312), 0.24, 1.0), roughness: 0.7 }), 0.62);
      const mLineYV = night(M({ map: wPic(wPaint54(54313), 0.24, 1.0), color: 0xe8b21c, roughness: 0.7 }), 0.5);
      const mVergeV = night(M({ map: wPic(wGrass54(54314), 3.0, 3.0), roughness: 1 }), 0.7);
      const mLawnV = night(M({ map: wPic(wGrass54(54315, 40), 4.0, 4.0), roughness: 1 }), 0.45);
      const mPark = night(M({ map: wPic(wAsphalt(54316), 3.0, 3.0), roughness: 0.95 }), 0.5);
      const mHedgeV = night(M({ map: wPic(wLeaves54(54317), 1.6, 1.6), roughness: 1 }), 0.8);
      const mConcV = night(M({ map: wPic(wConcrete(54318), 1.6, 1.6), roughness: 0.92 }), 0.45);
      const mPostV = M({ color: 0x5a5e5a, roughness: 0.55, metalness: 0.5 });
      const mShelter = night(M({ color: 0x2c5a48, roughness: 0.6, metalness: 0.3 }), 0.8);
      const mBlockUp = night(M({ map: wPic(wBlockUp54(54319), 76, 8.7), roughness: 0.9 }), 0.42);
      const mBlockLit = B({ map: wPic(wBlockLit54(54320), 76, 8.7), transparent: true, depthWrite: false, toneMapped: false });
      const mShops = night(M({ map: wPic(wBlockShops54(54321, false), 76, 3.4), roughness: 0.8 }), 0.4);
      const mShopsLit = B({ map: wPic(wBlockShops54(54322, true), 76, 3.4), transparent: true, alphaTest: 0.5, toneMapped: false, color: 0xd8d8d0 });
      const mBlockPlain = night(M({ map: wPic(wWeather('#cdc6b4', 54323), 3.0, 3.0), roughness: 0.9 }), 0.4);
      const mWayDark = M({ color: 0x0c0c0d, roughness: 1 });
      const mBeacon = night(M({ map: wPic(wBeacon54(), 1, 2.0), roughness: 0.6 }), 0.8);
      const mAmber = B({ color: 0xffa21c, toneMapped: false });
      const wallV = B({ map: wPic(wTreeWall54(54324, 54), 46, 13.3), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xc4c8c4 });
      const wallVB = B({ map: wPic(wTreeWall54(54325, 60), 52, 17), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xb0b6b0 });
      const clumpV = B({ map: wPic(wTreeClump54(54326), 12, 14), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xc4c8c4 });
      const pStallA = villagePic('w54stalla', 0.82), pStallB = villagePic('w54stallb', 0.82), pName = villagePic('w54hawkname', 0.8);

      /* ================================================ THE GROUND
         the forecourt's pavers from the hall's front line to where the footway's slabs and the verges begin (the road's
         part lays those from VIL54.fore on); a kerb stone along the pavers' end */
      ribbon(mPavers, RS.front, VIL54.fore, H.x0, XS.kerb - 0.15, 0, 0, { step: 2 });
      ribbon(mKerbV, VIL54.fore - 0.12, VIL54.fore, H.x0, -XS.foot, 0.006, 0.006, { step: 2 }); ribbon(mKerbV, VIL54.fore - 0.12, VIL54.fore, XS.foot, XS.kerb - 0.15, 0.006, 0.006, { step: 2 });
      /* the lawn beyond the forecourt's left edge and round behind the hall; the hall's floor; the grating along its front */
      ribbon(mLawnV, RS.front, VIL54.fore, -44, H.x0, 0, 0, { step: 4 });
      floor(mLawnV, -44, H.z0, H.x0, 128, 0);
      floor(mHallFloor, H.x0, H.z0, H.x1, H.zs, 0.012);
      floor(mGrating, H.x0, H.z0 - 0.3, H.x1, H.z0, 0.01);
      /* behind the stalls: the hall's back, unseen; the yard behind the hall to the street */
      floor(mPavers, H.x0, H.z1, XS.kerb - 0.15, 128, 0);
      floor(mConcV, H.x1, H.z0, XS.kerb - 0.15, H.z1, 0.002);                                   // the apron along the hall's road side
      /* THE ROAD GOING ON to the village's street: its surface, its kerbs, its lines; the crossing's stripes */
      floor(mRoadV, RD0, VZ0, RD1, 128, RY54);
      for (const [xa, xb, xf] of [[XS.kerb - 0.15, XS.kerb, RD0], [XS.far, XS.far + 0.15, RD1]]) {
        floor(mKerbV, xa, VZ0, xb, 128, 0);
        vquadX(mKerbV, xf, VZ0, 128, RY54, -0.01, xf < MID ? 1 : -1); }
      floor(mVergeV, XS.far + 0.15, VZ0, 11.75, 128, 0);
      for (const z of [108, 114]) floor(mLineWV, MID - 0.06, z, MID + 0.06, z + 2, RY54 + 0.004);
      for (const o of [0.28, 0.48]) { floor(mLineYV, RD0 + o, VZ0, RD0 + o + 0.1, 120.6, RY54 + 0.004); floor(mLineYV, RD1 - o - 0.1, VZ0, RD1 - o, 120.6, RY54 + 0.004); }
      for (let k = 0; k < 7; k++) floor(mLineWV, RD0 + 0.25 + k * 0.98, 121.6, RD0 + 0.75 + k * 0.98, 124.8, RY54 + 0.004);
      floor(mLineWV, RD0 + 0.1, 120.9, MID - 0.1, 121.1, RY54 + 0.004);                          // the stop line before it, his lane's
      /* THE VILLAGE'S STREET across the road's end, its far pavement, the block's covered way */
      floor(mRoadV, -44, 128, 64, 137.2, RY54);
      floor(mKerbV, -44, 137.2, 64, 137.4, 0); vquadZ(mKerbV, 137.2, -44, 64, RY54, 0, -1);
      floor(mPavers, -44, 137.4, 64, 143.0, 0);
      for (const [xa, xb] of [[-44, XS.kerb - 0.15], [XS.far + 0.15, 64]]) { floor(mKerbV, xa, 127.8, xb, 128, 0); vquadZ(mKerbV, 128, xa, xb, RY54, 0, 1); }
      for (let xx = -42; xx < 62; xx += 6) floor(mLineWV, xx, 132.54, xx + 2, 132.66, RY54 + 0.004);
      for (const o of [0.28, 0.48]) { floor(mLineYV, -44, 128 + o, RD0 - 0.4, 128 + o + 0.1, RY54 + 0.004); floor(mLineYV, RD1 + 0.4, 128 + o, 64, 128 + o + 0.1, RY54 + 0.004); floor(mLineYV, -44, 137.2 - o - 0.1, 64, 137.2 - o, RY54 + 0.004); }
      flush(gV);

      /* ================================================ THE HALL
         its columns: a square concrete column 36 cm, its edges eased, the foot of it in the centre's dark green to
         1.2 m (kicked and mopped against for years); one at the front line and one engaged in the stalls' wall on
         each of five lines, one more half way down each open side */
      const colAt = (x, z) => { rbox(mColLow, x, 0.6, z, 0.36, 1.2, 0.36, 0.02); rbox(mCol, x, 1.2 + (H.beam - 1.2) / 2, z, 0.36, H.beam - 1.2, 0.36, 0.02); };
      for (const x of H.cols) { colAt(x, H.z0 + 0.2); colAt(x, H.zs - 0.16); }
      colAt(H.cols[0], H.z0 + 3.5); colAt(H.cols[4], H.z0 + 3.5);
      /* the beams: along the front, down both open sides, and one back from each front column to the stalls */
      boxW(mBeam, (H.x0 + H.x1) / 2, H.beam + 0.225, H.z0 + 0.2, H.x1 - H.x0, 0.45, 0.3, 1 | 2 | 32);
      for (const x of [H.cols[0], H.cols[4]]) boxW(mBeam, x, H.beam + 0.225, (H.z0 + H.zs) / 2, 0.3, 0.45, H.zs - H.z0, 4 | 8 | 32);
      for (const x of H.cols.slice(1, 4)) boxW(mBeam, x, H.beam + 0.2, (H.z0 + H.zs) / 2 + 0.15, 0.25, 0.4, H.zs - H.z0 - 0.3, 4 | 8 | 32);
      /* the roof: one low pitch each way from a ridge over the stalls; its underside is the hall's ceiling */
      for (const [za, ya, zb, yb] of [[H.eaveZ, H.eaveY, ZR, H.ridgeY], [ZR, H.ridgeY, ZB, H.eaveY]]) {
        orientQ(mRoofTop, [XL, ya + 0.07, za], [XR, ya + 0.07, za], [XR, yb + 0.07, zb], [XL, yb + 0.07, zb], true);
        quad(mDeck, [XR, ya, za], [XL, ya, za], [XL, yb, zb], [XR, yb, zb], 0, za); }
      vquadZ(mFascia, H.eaveZ, XL, XR, H.eaveY - 0.16, H.eaveY + 0.09, -1);                       // the front eave's board
      for (const [X, f] of [[XR, 1], [XL, -1]]) {                                                 // the two gable verges' boards, and the gables
        for (const [za, ya, zb, yb] of [[H.eaveZ, H.eaveY, ZR, H.ridgeY], [ZR, H.ridgeY, ZB, H.eaveY]]) {
          const a = [X, ya - 0.16, za], b = [X, yb - 0.16, zb], c = [X, yb + 0.09, zb], d = [X, ya + 0.09, za];
          if (f > 0) quad(mFascia, b, a, d, c); else quad(mFascia, a, b, c, d); } }
      { const yb = H.beam + 0.45, X = H.x1;                                                        // the road side's gable over its beam: boarded, dark
        tri(mSideWall, [X, yb, H.z1], [X, yb, H.z0], [X, yUnder(ZR) - 0.02, ZR]); }
      /* the wall over the stalls, up to the roof; the hall's road side behind the stalls' line, with its service door */
      vquadZ(mUpper, H.zs, H.x0, H.x1, 4.24, yUnder(H.zs) + 0.02, -1);
      vquadX(mSideWall, H.x1, H.zs, H.z1, 0, H.beam + 0.45, 1);
      { const mDoor = night(M({ map: wPic(wShutter([150, 152, 150], 54330), 0.64, 2.56), roughness: 0.6, metalness: 0.3 }), 0.5);
        vquadX(mDoor, H.x1 + 0.015, H.zs + 2.4, H.zs + 4.8, 0, 2.5, 1); }
      vquadX(mSideWall, H.x0, H.zs, H.z1, 0, H.beam + 0.45, -1);
      flush(gV);
      /* THE STALLS, eight in a row: two pictures of four, each laid from its own wall's foot; the name over the way in */
      vPicZ(pStallA, H.zs, H.x1 - 11, H.x1, 0, 880 * 11 / 2240, 880 / 960, gV);
      vPicZ(pStallB, H.zs, H.x0, H.x0 + 11, 0, 865 * 11 / 2240, 865 / 960, gV);
      vPicZ(pName, H.z0 + 0.04, -3.0, 1.6, H.beam - 0.03, H.beam + 0.47, 1, gV);

      /* ---- THE TUBES: twin battens hung under the roof in three rows, two to a bay; each its own light, a soft glow,
         and their wash on the floor and out over the forecourt */
      { const bays = [(H.cols[0] + H.cols[1]) / 2, (H.cols[1] + H.cols[2]) / 2, (H.cols[2] + H.cols[3]) / 2, (H.cols[3] + H.cols[4]) / 2];
        for (const z of [H.z0 + 1.4, H.z0 + 3.5, H.z0 + 5.6]) for (const bx of bays) for (const o of [-1.3, 1.3]) { const x = bx + o, y = 3.42;
          boxW(mTubeBody, x, y + 0.035, z, 1.3, 0.05, 0.14, 63); boxW(mTube, x, y - 0.012, z - 0.035, 1.2, 0.028, 0.028, 63); boxW(mTube, x, y - 0.012, z + 0.035, 1.2, 0.028, 0.028, 63);
          for (const e of [-0.5, 0.5]) bar(mPostV, [x + e, y + 0.06, z], [x + e, yUnder(z) - 0.02, z], 0.006, 4);
          glow(x, y - 0.03, z, 1.5, 0xe6f2ff, 0.42, 'tubes', gV); }
        for (const bx of bays) pool(bx, 0.03, H.z0 + 3.4, 6.4, 8.4, 0xeaf2ff, 0.2, { look: 'tubes', parent: gV });
        pool((H.x0 + H.x1) / 2, 0.03, H.z0 - 3.2, 26, 9, 0xf2ecd8, 0.2, { look: 'tubes', parent: gV });      // out over the forecourt
        pool(H.x1 + 3.6, RY54 + 0.03, H.z0 + 3.4, 7, 11, 0xf2ecd8, 0.14, { look: 'tubes', parent: gV }); }   // and over the road beside it
      /* ---- THE TABLES: a round fixed table and its four stools, as every centre has them, in two rows of seven; two
         more out on the forecourt */
      const tableAt = (x, z, ry, mS) => {
        lathe(mTop, [[0.001, 0.74], [0.5, 0.74], [0.53, 0.748], [0.535, 0.765], [0.53, 0.782], [0.5, 0.79], [0.001, 0.79]], x, 0, z, 22);
        lathe(mSteel, [[0.27, 0], [0.27, 0.018], [0.07, 0.05], [0.045, 0.3], [0.045, 0.7], [0.18, 0.74]], x, 0, z, 12);
        for (let k = 0; k < 4; k++) { const a = ry + k * Math.PI / 2, sx = x + Math.sin(a) * 0.84, sz = z + Math.cos(a) * 0.84;
          lathe(mS, [[0.001, 0.44], [0.15, 0.44], [0.172, 0.448], [0.176, 0.462], [0.168, 0.476], [0.14, 0.482], [0.001, 0.482]], sx, 0, sz, 14);
          lathe(mSteel, [[0.13, 0], [0.13, 0.014], [0.04, 0.04], [0.03, 0.44]], sx, 0, sz, 8);
          bar(mSteel, [x + Math.sin(a) * 0.2, 0.06, z + Math.cos(a) * 0.2], [sx, 0.06, sz], 0.018, 4); } };
      { let i = 0; for (const z of [H.z0 + 1.75, H.z0 + 4.3]) for (let k = 0; k < 7; k++) { tableAt(0.35 - k * 2.95, z + (k % 2) * 0.12, Math.PI / 4 + (q() - 0.5) * 0.2, (i++ % 3) ? mStoolA : mStoolB); } }
      tableAt(-7.2, H.z0 - 4.4, 0.5, mStoolA); tableAt(-12.4, H.z0 - 3.2, 1.1, mStoolB);
      flush(gV);
      /* ---- THE FANS: eight under the roof, each a rod, a motor and three blades, turning (villageTick) */
      { const fan0 = new THREE.Group();
        post(mFan, 0, 0, 0.012, 0, 0.62, 6); lathe(mFan, [[0.001, -0.09], [0.07, -0.09], [0.1, -0.05], [0.1, 0], [0.03, 0.03], [0.001, 0.03]], 0, 0, 0, 12);
        for (let k = 0; k < 3; k++) { const a = k * 2.0944; box(mFan, Math.sin(a) * 0.42, -0.045, Math.cos(a) * 0.42, 0.13, 0.008, 0.62, a, mFan, false); }
        flush(fan0);
        let n = 0;
        for (const z of [H.z0 + 2.45, H.z0 + 4.65]) for (const bx of [(H.cols[0] + H.cols[1]) / 2, (H.cols[1] + H.cols[2]) / 2, (H.cols[2] + H.cols[3]) / 2, (H.cols[3] + H.cols[4]) / 2]) {
          const g = n ? fan0.clone(true) : fan0; g.position.set(bx, 3.05, z); g.userData = { w: 5.4 + (n % 3) * 0.5, p: n * 1.3 }; g.name = 'the hall: a fan'; gV.add(g); VIL.fans.push(g); n++; } }
      /* ---- on the forecourt: two motorbikes by the hall's front, two wheeled bins, planters along the hall's left */
      const dimV = (k) => (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(k); } });
      if (have('e4moto')) { stand('e4moto', -5.3, 0, H.z0 - 1.7, 0.3, { parent: gV, done: dimV(0.6) }); stand('e4moto', -6.5, 0, H.z0 - 1.9, 0.15, { parent: gV, done: dimV(0.5) }); }
      if (have('w52bin')) { stand('w52bin', -18.9, 0, H.z0 - 0.9, 0.1, { parent: gV, done: dimV(0.6) }); stand('w52bin', -18.0, 0, H.z0 - 0.95, -0.08, { parent: gV, done: dimV(0.55) }); }
      if (have('w5shrub')) many('w5shrub', [[-14.5, H.z0 - 8.6, 1.5], [-17.4, H.z0 - 9.1, 1.8], [-19.3, H.z0 - 6.4, 1.6], [-19.4, H.z0 - 3.4, 1.4]].map(([x, z, s]) => ({ x, y: -0.1, z, ry: q() * 6.2832, s })), gV, 1.5,
        (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(0.4); mt.roughness = 1; mt.metalness = 0; } });

      /* ================================================ THE CROSSING'S TWO BEACONS: a banded pole, an amber globe that
         winks (villageTick), as every zebra crossing on this island has them */
      for (const [x, z, i] of [[XS.kerb - 0.5, 121.3, 0], [XS.far + 0.5, 125.1, 1]]) {
        post(mBeacon, x, z, 0.04, 0, 2.3, 8); geo(mAmber, new THREE.SphereGeometry(0.15, 12, 8), new THREE.Matrix4().makeTranslation(x, 2.44, z));
        const G = glow(x, 2.44, z, 1.5, 0xffa21c, 0.8, 'lamps', gV); VIL.beacons.push({ G, i, k: 1 }); }
      flush(gV);

      /* ================================================ ACROSS THE ROAD: the planting strip and its clipped hedge, open at
         the car park's way in; the car park; its bays; a strip of lawn and the line of trees behind */
      const P0 = VIL54.park, IN0 = 6, IN1 = 13;                                   // the car park runs from the street back to here; its way in
      ribbon(mVergeV, 0, IN0, 11.75, 13.4, 0, 0); ribbon(mVergeV, IN1, P0, 11.75, 13.4, 0, 0); floor(mVergeV, 11.75, VZ0, 13.4, 128, 0);
      for (const [a, b] of [[0, IN0 - 0.3], [IN1 + 0.3, P0 - 0.6]]) { ribbon(mHedgeV, a, b, 12.1, 12.1, 0, 0.95, { swap: true }); ribbon(mHedgeV, a, b, 13.1, 13.1, 0, 0.95, { swap: true, flip: true }); ribbon(mHedgeV, a, b, 12.1, 13.1, 0.95, 0.95); }
      vquadX(mHedgeV, 12.1, VZ0, 127.4, 0, 0.95, -1); vquadX(mHedgeV, 13.1, VZ0, 127.4, 0, 0.95, 1); floor(mHedgeV, 12.1, VZ0, 13.1, 127.4, 0.95);
      ribbon(mPark, 0, P0, 13.4, 40, 0.008, 0.008, { step: 4 }); floor(mPark, 13.4, VZ0, 40, 128, 0.008);
      ribbon(mConcV, IN0, IN1, RD1 - 0.5, 10.3, RY54 + 0.006, 0.014, { step: 1 }); ribbon(mConcV, IN0, IN1, 10.3, 13.4, 0.014, 0.014, { step: 1 });   // the way in: a ramp over the kerb, an apron
      ribbon(mLawnV, 0, P0, 40, 46, 0, 0, { step: 4 }); floor(mLawnV, 40, VZ0, 64, 128, 0);
      for (let s = -20; s <= P0 - 1.4; s += 2.5) for (const [d0, d1] of [[28.2, 33.0], [14.0, 18.8]]) {
        if (s >= 0) ribbon(mLineWV, s, s + 0.1, d0, d1, 0.014, 0.014, { step: 0.1 }); else floor(mLineWV, d0, VZ0 - s - 0.1, d1, VZ0 - s, 0.014); }
      /* the far wall of trees goes on behind the car park to the street; a clump before its end there */
      vquadX(wallV, 46, VZ0, 126, 0, 13, -1);
      quadUV(clumpV, [45.4, 0, 114], [45.4, 0, 126], [45.4, 14, 126], [45.4, 14, 114]);
      flush(gV);
      /* its two lamps (the road's own model), each a pool and a glow; its cars in the far row, light bodies made from the
         game's sedan and its SUV (never seen from nearer than 17 m: masters/v32.0/props/make.sh); three trees */
      const VP = (s, d) => (s >= 0 ? roadPos(s, d) : [roadPos(0, d)[0], VZ0 - s]);
      { const list = [];
        for (const s of [14, -12]) { const R = roadAt(Math.max(0, s)), [x, z] = VP(s, 23.5), [hx, hz] = VP(s, 24.18);
          list.push({ x, y: 0, z, ry: Math.atan2(R.tx, R.tz), s: 1 });
          glow(hx, 6.76, hz, 1.7, 0xff9c44, 0.95, 'lamps', gV); pool(hx, 0.04, hz, 15, 15, 0xffa040, 0.34, { look: 'lamps', parent: gV }); glow(hx, 6.7, hz, 7.0, 0xff8a30, 0.1, 'lamps', gV); }
        if (have('w4streetlamp')) many('w4streetlamp', list, gV, 7.5, (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt) { mt.metalness = 0.3; if (mt.color) mt.color.multiplyScalar(0.6); } }); }
      { const CARS = [[28.75, 'c', [0.5, 0.5, 0.52]], [26.25, 's', [0.16, 0.17, 0.2]], [21.25, 'c', [0.78, 0.78, 0.8]], [13.75, 'c', [0.14, 0.22, 0.4]], [8.75, 's', [0.58, 0.58, 0.6]], [1.25, 'c', [0.5, 0.12, 0.1]], [-6.25, 'c', [0.3, 0.31, 0.34]], [-13.75, 's', [0.72, 0.72, 0.7]]];
        for (const [s, kind, tint] of CARS) { const key = kind === 'c' ? 'w54carfar' : 'w54suvfar'; if (!have(key)) continue;
          const [x, z] = VP(s, 30.6), R = roadAt(Math.max(0, s));
          stand(key, x, 0.01, z, Math.atan2(-R.tz, R.tx) + (q() < 0.3 ? Math.PI : 0), { parent: gV, done: (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.setRGB(tint[0] * 0.6, tint[1] * 0.6, tint[2] * 0.6); o.material.roughness = 0.5; o.material.metalness = 0.2; } }) }); } }
      { const farDimV = (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } });
        for (const [x, z, k, size] of [[42.5, 84, 'r', 13], [43, 102, 'a', 1.2], [42, 119, 'r', 12], [-24, 100, 'r', 14], [-27, 113, 'a', 1.3], [-9, 124.6, 'a', 1.0], [-33, 124, 'r', 13], [56, 124, 'a', 1.25]]) {
          const key = k === 'r' ? 'w54rainfar' : 'w54angfar'; if (!have(key)) continue;
          stand(key, x, -0.2, z, q() * 6.2832, { parent: gV, s: size, done: farDimV }); } }

      /* ================================================ THE TAXI STAND on the far kerb: its pole and board, a small
         shelter with a bench, the bay's yellow box on the road, and one taxi waiting in it, nose to the village (the
         game's sedan in a taxi's blue, its roof sign lit: no operator's name or mark, v9.3) */
      { const s = 21, mSign = night(M({ map: tex(done(THREE, wSignBoard('#1a4f9c', '#f4f4ee', 'TAXI', null, 54331, 'bold 62px Arial, Helvetica, sans-serif'), false)), roughness: 0.5 }), 0.75);
        const pp = at3(s + 3.4, 10.7), R = roadAt(s), t = [R.tx, R.tz], n = [-R.tz, R.tx];
        bar(mPostV, [pp[0], 0, pp[2]], [pp[0], 2.9, pp[2]], 0.035, 8);
        for (const f of [-1, 1]) { const ox = n[0] * 0.02 * f, oz = n[1] * 0.02 * f, a = [pp[0] - t[0] * 0.5 * f + ox, 2.4, pp[2] - t[1] * 0.5 * f + oz], b = [pp[0] + t[0] * 0.5 * f + ox, 2.4, pp[2] + t[1] * 0.5 * f + oz];
          quadUV(mSign, a, b, [b[0], 2.72, b[2]], [a[0], 2.72, a[2]]); }
        const c0 = at3(s, 11.0);
        for (const e of [-1.3, 1.3]) { const p = at3(s + e, 11.5); bar(mPostV, [p[0], 0, p[2]], [p[0], 2.45, p[2]], 0.04, 8); }
        box(mShelter, c0[0], 2.5, c0[2], 3.3, 0.07, 1.7, Math.atan2(t[0], t[1]) + Math.PI / 2, mShelter, false);
        box(mConcV, c0[0] + n[0] * 0.35, 0.43, c0[2] + n[1] * 0.35, 2.2, 0.06, 0.4, Math.atan2(t[0], t[1]) + Math.PI / 2, mConcV, false);
        for (const e of [-0.9, 0.9]) { const p = at3(s + e, 11.35); box(mConcV, p[0], 0.2, p[2], 0.08, 0.4, 0.36, Math.atan2(t[0], t[1]) + Math.PI / 2); }
        /* the bay on the road */
        const i0 = RD1 - 2.4, i1 = RD1 - 0.14, a = s - 6, b = s + 6;
        ribbon(mLineYV, a, b, i0, i0 + 0.1, RY54 + 0.005); ribbon(mLineYV, a, a + 0.1, i0, i1, RY54 + 0.005, RY54 + 0.005, { step: 0.1 }); ribbon(mLineYV, b - 0.1, b, i0, i1, RY54 + 0.005, RY54 + 0.005, { step: 0.1 });
        flush(gV);
        if (have('e4sedanfar')) { const [x, z] = roadPos(s + 1.5, RD1 - 1.25), ry = Math.atan2(-t[0], -t[1]);
          const g = stand('e4sedanfar', x, RY54 + 0.01, z, ry, { parent: gV, done: (m) => m.traverse(o => { if (!o.isMesh) return; for (const mt of [].concat(o.material)) if (mt && mt.color) mt.color.setRGB(0.1, 0.24, 0.62); }) });
          const mTaxiSign = B({ map: tex(done(THREE, (() => { const [c, x2] = wCanvas(128, 48); x2.fillStyle = '#f2ecd2'; x2.fillRect(0, 0, 128, 48);
            x2.fillStyle = '#1c1c1c'; x2.font = 'bold 30px Arial, Helvetica, sans-serif'; x2.textAlign = 'center'; x2.textBaseline = 'middle'; x2.fillText('TAXI', 64, 26); return c; })(), false)), color: 0xd8d4c0 });
          const sg = new THREE.Group(); sg.position.set(0, 1.39, 0.15); g.add(sg);
          boxW(mWayDark, 0, 0.06, 0, 0.62, 0.12, 0.22, 63 & ~32);
          quadUV(mTaxiSign, [-0.29, 0.03, 0.115], [0.29, 0.03, 0.115], [0.29, 0.21, 0.115], [-0.29, 0.21, 0.115]);
          quadUV(mTaxiSign, [0.29, 0.03, -0.115], [-0.29, 0.03, -0.115], [-0.29, 0.21, -0.115], [0.29, 0.21, -0.115]);
          flush(sg);
          solidBox(2.0, 1.5, 4.6, x, 0.75, z, ry); } }

      /* ================================================ THE BLOCK ACROSS THE JUNCTION: four storeys, 76 m long. The covered
         way along its foot is built (its columns, its soffit, the dark of it), the shops behind it a picture 2.5 m in;
         the three floors above overhang the way, their lights a layer of their own; a parapet and a flat roof */
      { const X0 = -26, X1 = 50, ZF = 140.5, ZS = 143.0, G0 = 3.6, TOP = 3.6 + 8.7;
        quadUV(mShops, [X1, 0.1, ZS], [X0, 0.1, ZS], [X0, 3.5, ZS], [X1, 3.5, ZS]); quadUV(mShopsLit, [X1, 0.1, ZS - 0.03], [X0, 0.1, ZS - 0.03], [X0, 3.5, ZS - 0.03], [X1, 3.5, ZS - 0.03]);
        quad(mWayDark, [X1, G0 - 0.02, ZF], [X0, G0 - 0.02, ZF], [X0, G0 - 0.02, ZS], [X1, G0 - 0.02, ZS]);                    // the way's soffit
        for (let x = X0; x <= X1 + 1e-6; x += 3.8) boxW(mBlockPlain, x, G0 / 2, ZF + 0.2, 0.4, G0, 0.4, 2 | 4 | 8);
        quadUV(mBlockUp, [X1, G0, ZF], [X0, G0, ZF], [X0, TOP, ZF], [X1, TOP, ZF]); quadUV(mBlockLit, [X1, G0, ZF - 0.05], [X0, G0, ZF - 0.05], [X0, TOP, ZF - 0.05], [X1, TOP, ZF - 0.05]);
        vquadZ(mBlockPlain, ZF, X0, X1, TOP, TOP + 0.9, -1);                                                                       // the parapet
        vquadX(mBlockPlain, X0, ZF, 154, 0, TOP + 0.9, -1); vquadX(mBlockPlain, X1, ZF, 154, 0, TOP + 0.9, 1);
        floor(mRoofTop, X0, ZF, X1, 154, TOP + 0.9);
        /* the open shops' light out on the way and the pavement before them */
        for (let b = 0; b < 20; b++) if (SHOPS54[b][2]) { const x = X1 - (b + 0.5) * 3.8; pool(x, 0.03, 140.6, 5, 6, 0xeef4e2, 0.3, { look: 'tubes', parent: gV }); glow(x, 1.9, ZS - 0.4, 3.4, 0xe8f2dc, 0.2, 'tubes', gV); }
        /* trees past the block's two ends and along the street's far ends, so the street is never seen to stop in open sky */
        vquadZ(wallVB, 147, -44, X0, 0, 17, -1); vquadZ(wallVB, 147, X1, 64, 0, 17, -1);
        vquadX(wallVB, -44, 96, 147, 0, 17, 1); vquadX(wallV, 64, 100, 147, 0, 13, -1); }
      flush(gV);
      VIL.cx = -4; VIL.cz = 120;
    }
    /* THE VILLAGE'S OWN TICK (b_world.js worldTick, the road's pocket only): it is left undrawn past the fog's reach; its
       fans turn; the crossing's beacons wink in turn */
    function villageTick(camW) {
      const V = VIL; if (!V.g) return;
      const dx = camW.x - V.cx, dz = camW.z - V.cz, d2 = dx * dx + dz * dz;
      V.on = V.on ? d2 < 190 * 190 : d2 < 178 * 178;
      shown(V.g, V, 'w', V.on);
      if (!V.on) return;
      const t = performance.now() / 1000;
      for (const F of V.fans) F.rotation.y = t * F.userData.w + F.userData.p;
      for (const Bc of V.beacons) { const k = ((Math.floor(t / 0.62) + Bc.i) % 2) ? 1 : 0.1; if (Bc.k !== k) { Bc.k = k; Bc.G.m.opacity = Bc.G.o0 * k * lightK('lamps'); } }
    }
    villageBuild();
    /* ================================================================ THE NIGHT'S SKY (masters/v32.0/parts/b_zzsky.js; the
       tracker's CP5.4; his R6 of the plan: "Do you see how incomplete your road and outdoor environment looks like": the
       sky was one flat gradient, no cloud, nothing lit from below). A PHOTOGRAPH OF A NIGHT SKY over this coast (w54sky,
       made for it and toned for the game's night: masters/v32.0/props/sky.py): broken low cloud, its undersides lit a
       dirty amber by the city and the airport, blue-black between with a few stars. Laid on a dome round the lens (it
       stands where the lens is, so it is infinitely far): the picture TWICE round, the second time mirrored, so each
       join meets itself; from 4 degrees under the horizon to 70 over it, a cap of its top row's own colour above. Drawn
       just after the engine's gradient dome and before everything else (no depth: the world stands in front of it), as
       episode 5 chapter 3's was. The next morning's flat keeps the engine's own morning sky.
       ITS SHARE BY THE LOOK (the head's presets): the village's edge brightest (its own lights lift the haze), the road,
       then under the tree and at the hill's foot, where the night is thickest. */
    const SKY54 = { g: new THREE.Group(), mat: null, cap: null, k: 0, want: 0.8, on: true };
    SKY54.g.name = 'the night sky (CP5.4)'; world.add(SKY54.g);
    const SKY_K = { VILLAGE: 0.92, ROAD: 0.8, TREE: 0.62, HILL: 0.72, MORNING: 0 };
    {
      const m = villagePic('w54sky', 1); m.side = THREE.FrontSide; m.depthWrite = false; m.depthTest = false; m.fog = false; SKY54.mat = m;
      const R = 130, NA = 96, NE = 18, e0 = -4 * Math.PI / 180, e1 = 70 * Math.PI / 180, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NE; j++) { const e = e0 + (e1 - e0) * j / NE;
        for (let i = 0; i <= NA; i++) { const a = 2 * Math.PI * i / NA;
          pos.push(R * Math.cos(e) * Math.sin(a), R * Math.sin(e), R * Math.cos(e) * Math.cos(a));
          uv.push(a <= Math.PI ? a / Math.PI : 2 - a / Math.PI, (e1 - e) / (e1 - e0)); } }
      /* (wound so its faces look in at the lens: drawn front-sided, as chapter 3's was after its first form was culled
         from inside and never seen) */
      for (let j = 0; j < NE; j++) for (let i = 0; i < NA; i++) { const q = j * (NA + 1) + i; idx.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const band = new THREE.Mesh(g, m); band.name = 'the night sky'; band.renderOrder = -999; band.frustumCulled = false; SKY54.g.add(band);
      /* the cap: the picture's top row's own colour (sky.py prints it: 9, 11, 20), drawn as the band is (unlit) */
      const cg = new THREE.SphereGeometry(R, 48, 8, 0, Math.PI * 2, 0, Math.PI / 2 - e1 + 0.004); owned.push(cg);
      const cm = B({ color: 0xffffff, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false }); SKY54.cap = cm;
      const cap = new THREE.Mesh(cg, cm); cap.name = 'the night sky: its cap'; cap.renderOrder = -999; cap.frustumCulled = false; SKY54.g.add(cap);
    }
    /* ---- THE FAR SHORE (CP5.4: "ship lights and Pulau Ubin's dark line where the trees open toward the sea"; seen over
       the chalets' hedge where their far trees part, s 96 to 108, the gap stood open on nothing but sky: its own picture,
       14 Dec 2026). Across the water from this road lies Pulau Ubin, a kilometre and a half off: at night a low black
       shape under the sky's glow, one red light on a mast, and the anchorage's ships. It is as far as the sky at a
       walker's scale, so it goes with the lens on the same dome: a band from a degree and a half under the horizon to
       four over it, a third of the way round, centred on the sea's side (east: +x). His eyes stand 28 cm under the
       hedge's top, 12 m off: nothing under 1.3 degrees is seen from the footway, so what the band shows him is the
       island's back against the glow and what stands on it; the water under it is painted for anywhere he stands
       higher. A CUT-OUT (alphaTest), drawn with the sky before the world: a see-through layer would be drawn after every
       solid thing, over the trees. Painted here (a picture of the far, as the far tree walls are): no map in a file */
    { const W = 2048, H = 96, [c, x] = wCanvas(W, H), r = rng(54130), A0 = 30, A1 = 150, E0 = -1.5, E1 = 4;
      const X = (deg) => (deg - A0) / (A1 - A0) * W, Y = (el) => (E1 - el) / (E1 - E0) * H;
      x.clearRect(0, 0, W, H);
      /* the water, to the horizon */
      x.fillStyle = '#080a10'; x.fillRect(0, Y(0), W, H - Y(0));
      /* the island: low hills, 1.5 to 2.7 degrees at their tops, down to the water at both ends; a ragged tree line */
      const i0 = 52, i1 = 131, hill = (u) => { const env = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.5);
        return env * (2.35 + 0.6 * Math.sin(u * 7.3 + 0.6) + 0.34 * Math.sin(u * 17.1 + 2.1) + 0.12 * Math.sin(u * 41 + 0.3)); };
      x.fillStyle = '#0a0d12'; x.beginPath(); x.moveTo(X(i0), Y(0));
      for (let px = X(i0); px <= X(i1); px += 2) { const u = (px - X(i0)) / (X(i1) - X(i0)); x.lineTo(px, Y(hill(u)) - (r() < 0.5 ? r() * 1.6 : 0)); }
      x.lineTo(X(i1), Y(0)); x.closePath(); x.fill();
      /* a second, lower shore past its left end (the mainland across the strait), and its far lights */
      x.fillStyle = '#0b0e14'; x.beginPath(); x.moveTo(X(31), Y(0)); for (let px = X(31); px <= X(50); px += 3) { const u = (px - X(31)) / (X(50) - X(31)); x.lineTo(px, Y(0.35 + 0.3 * Math.sin(u * 5 + 1) * Math.sin(Math.PI * u))); } x.lineTo(X(50), Y(0)); x.closePath(); x.fill();
      const dot = (deg, el, col, rad = 1.5) => { x.fillStyle = col; x.beginPath(); x.arc(X(deg), Y(el), rad, 0, 6.2832); x.fill(); };
      for (let k = 0; k < 22; k++) dot(31.5 + r() * 18, 0.42 + r() * 0.3, r() < 0.7 ? '#e9b877' : '#f4ead2', 0.9 + r() * 0.5);
      /* the mast on one of its hills: one red light. (WHERE EACH THING STANDS ROUND THE BAND is set by where the chalets'
         far trees part: from the footway that opening shows about 15 degrees of the horizon, sliding from 100 degrees
         round at s 90 to 60 at s 118 as he walks, measured in the first picture, where the mast and both ships stood
         behind the trees at either side of it) */
      const MAST = 86; dot(MAST, hill((MAST - i0) / (i1 - i0)) + 0.8, '#ff3a26', 1.9); x.fillStyle = '#0a0d12'; x.fillRect(X(MAST) - 0.7, Y(hill((MAST - i0) / (i1 - i0)) + 0.75), 1.4, Y(0) - Y(hill((MAST - i0) / (i1 - i0)) + 0.75));
      /* a jetty's two lamps low on its shore; a kampong's one */
      dot(78, 0.32, '#f1c68a', 1.3); dot(79.2, 0.3, '#f1c68a', 1.2); dot(112, 0.45, '#eab36e', 1.2);
      /* two ships at anchor before it: a hull's dark length, a masthead light, deck lights, one side light */
      /* (a ship at anchor a few hundred metres out stands higher than the island behind it: its house's lit windows and
         its masthead light are over the hedge's line, its deck lights under it) */
      const ship = (deg, len, mast) => { x.fillStyle = '#06080c'; x.fillRect(X(deg), Y(0.9), X(deg + len) - X(deg), Y(0) - Y(0.9));
        x.fillRect(X(deg + len * 0.7), Y(2.25), X(deg + len * 0.92) - X(deg + len * 0.7), Y(0.9) - Y(2.25));
        x.fillRect(X(deg + len * 0.8) - 0.7, Y(mast), 1.4, Y(2.25) - Y(mast));
        dot(deg + len * 0.8, mast, '#fff4dc', 1.8); dot(deg + len * 0.1, 1.5, '#fff4dc', 1.2);
        for (let k = 0; k < 4; k++) dot(deg + len * (0.73 + k * 0.05), 1.95, '#f3cd92', 1.0);
        for (let k = 0; k < 5; k++) dot(deg + len * (0.16 + k * 0.1), 1.05, '#f3cd92', 1.0);
        dot(deg + len * 0.9, 2.1, deg < 85 ? '#ff4630' : '#3be07a', 1.2); };
      ship(71, 5.6, 3.0); ship(95, 6.2, 3.25);
      const t = tex(done(THREE, c, false)); t.anisotropy = 4;
      const m = B({ map: t, alphaTest: 0.5, side: THREE.FrontSide, depthWrite: false, depthTest: false, fog: false });
      const R = 128, NA = 40, pos = [], uv = [], idx = [], rad = Math.PI / 180;
      for (let j = 0; j <= 1; j++) { const e = (j ? E1 : E0) * rad;
        for (let i = 0; i <= NA; i++) { const a = (A0 + (A1 - A0) * i / NA) * rad; pos.push(R * Math.cos(e) * Math.sin(a), R * Math.sin(e), R * Math.cos(e) * Math.cos(a)); uv.push(i / NA, j); } }
      for (let i = 0; i < NA; i++) { const q = i; idx.push(q, q + 1, q + NA + 1, q + 1, q + NA + 2, q + NA + 1); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      m.side = THREE.DoubleSide;                                     // (seen from inside, whichever way it winds)
      const far = new THREE.Mesh(g, m); far.name = 'the far shore'; far.renderOrder = -998; far.frustumCulled = false; SKY54.g.add(far); SKY54.far = far; }
    const _skyC = new THREE.Color();
    function skyShare(k) { SKY54.k = k; if (SKY54.mat) SKY54.mat.color.setScalar(k);
      if (SKY54.cap) SKY54.cap.color.copy(_skyC.setRGB(9 / 255, 11 / 255, 20 / 255, THREE.SRGBColorSpace)).multiplyScalar(k); }
    skyShare(SKY_K.ROAD);
    /* every drawing: the dome where the lens is; seen only on the road's side of the world (never in his flat the next
       morning) and only once its picture has landed (a flat cap alone would be a lid); its share eased to the look's */
    function skyTick(camW, at) {
      SKY54.g.position.copy(camW);
      const want = SKY_K[lookNameW] != null ? SKY_K[lookNameW] : 0.8, on = at === 'R' && want > 0 && !!(SKY54.mat && SKY54.mat.map);
      if (SKY54.g.visible !== on) SKY54.g.visible = on;
      if (on && Math.abs(want - SKY54.k) > 0.002) skyShare(SKY54.k + Math.max(-0.02, Math.min(0.02, want - SKY54.k)));
    }
    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v32.0/parts/c_cast.js;
       the plan's 5.3 and 7). NINE PEOPLE WALK BEHIND HIM, each ONE BODY (nothing is cast twice):
         cast.ryan     RYAN (NEW, the tracker's CP3.2): Auntie Lily's quiet nephew, about 23, on his first outing; the one who
                       sees it without wanting to. The story turns on him: his full body within 2.2 m and in every close shot
         cast.jason    JASON (NEW, CP3.3): about 32, his phone always out; wants a ghost and sees nothing all night
         cast.lily     AUNTIE LILY, cast.desmond DESMOND: the last chapter's two, the same two people (declared)
         cast.benny    UNCLE BENNY, cast.rose AUNTIE ROSE, cast.meiling MEI LING (CP3.5: three of the Wai Kru's crowd of
                       episode 4 chapter 3, people the player has never been told a name for, each given Meshy's own Walking
                       and talk on its own rig and its clothes' colours changed; never one of the three he has retired)
         cast.ravi, cast.mala  RAVI and MALA of episode 4 chapter 4, the family of his first case, on the outing as themselves
                       (the "two more" of the plan's 7: no lines, the back of the line; declared)
       Each a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the play's wall clock (take,
       rest, talk). Made here his way (R35 to R55 of episode 5 chapter 1): Meshy's model, rig (no finger bones) and takes,
       played as they come; no code pass on their hands (`P.ht = null`). Nobody is a block figure: a body is not drawn at all
       until its model has landed (v21.16).
       UNTIL A ROLE'S OWN BODY LANDS, ONE OF THE GAME'S OWN PEOPLE WEARS IT (the tracker's M1; CAST_STANDINS, declared in the
       head's `placeholders`): the build is not deployed with a stand-in in it (the tracker's rule 1; checked at M9) */

    /* ---------------------------------------------------------------- THE COPIED LAWS THE PEOPLE'S MACHINERY READS
       (episode 5 chapter 1's, as it stands: assemble.py pins its sha1): Grandmaster Pho's posture numbers and looks (he is
       not in this chapter; the machinery names them), chapter 3's numbers for a body seated cross-legged */
    /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen
       during gameplay"). WRITTEN BY tools/phoflecks.py from assets/pho.glb (sha1 df95bef025b1958c22e20c8e05493e17b86461a8), never by hand:
       48 islands of skin colour lying inside the white of his robe in his body sheet (4096 x 4096), each on a piece of
       robe the game draws (never a piece of skin: build 21z), each grown by 4 texels, and 1350 patches of the empty
       texels beside the robe that hold skin colour (build 24), as runs [row, first cell, cells] of a 1024 x 1024 mask,
       each in the colour of the robe round it (sRGB).
       c_scast.js lookD paints them once and lays them over his sheet; his file is unchanged. */
    const PHO_FLECKS = { size: 1024, f: [
      [254, 253, 246, [21,156,3,22,155,5,23,155,5,24,156,4,25,156,4,26,156,4,27,156,3]],
      [252, 247, 238, [63,898,3,64,898,3,65,898,3,66,899,1]],
      [254, 253, 243, [74,246,4,75,245,6,76,245,6,77,245,7,78,245,7,79,246,6,80,246,6,81,245,7,82,245,7,83,244,8,84,244,9,85,244,9,86,244,9,87,246,7,88,246,7,89,246,8,90,247,6,91,249,4]],
      [254, 253, 241, [87,243,3,88,243,3,89,243,3,90,243,4,91,244,2]],
      [252, 252, 239, [87,891,2,88,890,3,89,890,4,90,890,4,91,890,4,92,891,2]],
      [254, 252, 243, [92,250,3,93,249,5,94,249,5,95,249,5,96,250,4,97,250,3]],
      [221, 219, 216, [94,750,2,95,748,5,96,747,5,97,746,7,98,745,8,99,745,8,100,745,8,101,744,9,102,745,8,103,746,1,103,751,2]],
      [251, 248, 243, [95,180,3,96,179,4,97,178,6,98,178,7,99,179,7,100,181,4,101,182,2]],
      [239, 237, 228, [105,736,3,106,735,5,106,742,1,107,735,9,108,735,10,109,735,10,110,735,9,111,735,8,112,736,6,113,737,5,114,738,4]],
      [252, 251, 243, [206,149,5,207,149,6,208,148,8,209,147,9,210,146,10,211,146,11,212,147,10,213,149,8,214,149,8,215,149,8,216,150,6,217,151,5,218,152,4,219,153,2]],
      [226, 225, 223, [237,955,2,238,954,4,239,953,5,240,952,6,241,952,6,242,952,6,243,953,5,244,953,5,245,954,2]],
      [223, 219, 217, [288,953,8,289,952,10,290,952,10,291,952,10,292,952,9,293,956,1]],
      [253, 251, 245, [309,335,1,310,334,4,311,334,5,312,333,6,313,333,5,314,333,4,315,334,1]],
      [254, 253, 248, [315,331,3,316,330,4,317,329,5,318,329,5,319,328,6,320,329,3]],
      [238, 236, 232, [350,967,3,351,967,6,352,967,6,353,967,6,354,967,7,355,968,5,356,970,2]],
      [251, 250, 244, [358,84,3,359,81,7,360,80,8,361,80,8,362,80,7,363,80,7,364,80,6,365,81,4]],
      [249, 246, 241, [371,1016,2,372,1016,3,373,1016,2]],
      [254, 251, 246, [410,4,3,411,3,6,412,3,7,413,3,7,414,4,6,415,5,5,416,6,3,417,6,3]],
      [255, 253, 247, [418,6,3,419,5,5,420,5,5,421,5,5,422,5,5,423,6,4,424,7,3,425,8,1]],
      [253, 251, 246, [522,925,5,523,924,7,524,924,6,525,924,5,526,924,5,527,926,1]],
      [253, 251, 246, [530,925,5,531,925,6,532,925,5,533,925,4,534,926,2]],
      [247, 246, 236, [568,922,4,569,922,5,570,921,6,571,922,5,572,922,5,573,918,3,573,922,6,574,917,11,575,918,10,576,918,9,577,918,9,578,918,9,579,918,9,580,918,8,581,917,10,582,917,10,583,917,6,583,924,3,584,917,10,585,917,10,586,917,10,587,918,9,588,918,10,589,920,8,590,920,7,591,919,8,592,919,8,593,920,7,594,920,7,595,920,7,596,920,7,597,920,6,598,920,5,599,921,4,600,920,4,601,920,5,602,920,5,603,921,4,604,922,2]],
      [229, 229, 227, [571,732,1,572,731,3,573,731,3,574,730,4,575,730,4,576,731,2]],
      [241, 237, 234, [594,718,2,595,717,4,596,717,4,597,718,2]],
      [212, 205, 202, [598,282,2,599,281,3,600,282,1]],
      [254, 252, 242, [599,918,3,600,917,3,601,917,3,602,917,3,603,917,3]],
      [254, 253, 245, [605,919,1,606,918,3,607,917,5,608,917,5,609,917,5,610,917,5,611,917,5,612,917,5,613,917,5,614,917,5,615,917,5,616,918,4,617,918,4,618,919,3]],
      [254, 253, 243, [607,922,3,608,922,4,609,922,4,610,922,4,611,922,4,612,922,4,613,922,4,614,922,3,615,922,2]],
      [254, 254, 244, [607,234,3,608,233,5,609,232,6,610,231,6,611,229,7,612,227,8,613,226,9,614,226,7,615,225,7,616,223,7,617,221,8,618,220,9,619,219,10,620,218,11,621,216,12,622,215,12,623,215,11,624,215,9,625,217,5,626,218,4,627,218,3]],
      [231, 227, 225, [610,717,5,611,716,6,612,716,6,613,717,1]],
      [253, 253, 242, [610,252,1,611,251,3,612,246,2,612,250,4,613,245,8,614,245,8,615,245,7,616,245,7,617,244,8,618,244,8,619,244,7,620,244,7,621,244,6,622,244,5,623,243,6,624,242,7,625,242,8,626,242,9,627,242,9,628,242,9,629,242,8,630,242,7,631,243,6,632,247,1]],
      [254, 254, 244, [612,235,1,613,235,2,614,233,4,615,233,3]],
      [253, 252, 243, [615,232,1,616,230,4,617,229,4,618,229,3,619,229,2,620,229,1]],
      [202, 196, 195, [619,266,5,620,266,6,621,266,6,622,265,7,623,264,9,624,263,10,625,261,12,626,260,13,627,260,14,628,259,14,629,260,13,630,261,12,631,262,11,632,261,12,633,262,2]],
      [254, 253, 244, [620,922,3,621,921,4,622,921,9,623,920,10,623,931,3,624,919,16,624,936,2,625,919,20,626,919,20,627,919,20,628,920,18,629,920,14,630,920,12,631,920,12,632,920,12,633,919,12,634,918,12,635,918,11,636,918,9,637,918,6,638,919,5,639,919,5,640,919,4,641,920,3]],
      [249, 249, 239, [626,205,1,626,208,3,627,203,9,628,203,9,629,202,10,630,203,8,631,204,6,632,205,3]],
      [250, 249, 239, [642,913,2,643,912,4,644,911,5,645,911,4,646,912,2]],
      [220, 222, 223, [675,925,2,676,924,4,677,925,3,678,925,2]],
      [236, 235, 233, [689,1006,2,690,1004,5,691,1003,6,692,1003,6,693,1003,6,694,1003,5,695,1006,2]],
      [215, 209, 210, [706,1007,3,707,1006,5,708,1007,3]],
      [207, 200, 204, [708,1006,1,709,1007,2]],
      [232, 235, 228, [886,204,2,887,203,4,888,204,3,889,205,1]],
      [232, 231, 227, [893,375,3,894,375,4,895,376,3,896,376,3,897,376,3]],
      [220, 222, 221, [896,402,1,897,401,3,898,401,3]],
      [233, 232, 230, [918,367,2,919,366,4,920,366,4,921,366,4,922,366,4,923,366,4,924,367,2]],
      [240, 239, 230, [933,391,1,934,390,5,935,388,8,936,388,8,937,388,8,938,387,8,939,385,10,940,384,11,941,384,11,942,385,9,943,385,10,944,385,11,945,385,11,946,385,12,947,385,12,948,386,11,949,385,10,950,385,10,951,385,10,952,385,10,953,385,10,954,385,10,955,385,10,956,385,10,957,385,8,958,386,7,959,387,7,960,387,6,961,391,1]],
      [237, 236, 227, [934,385,4,935,384,4,936,384,4,937,384,4,938,384,3]],
      [253, 251, 247, [956,485,3,957,485,5,958,485,6,959,485,6,960,486,5,961,486,4]],
      [255, 254, 255, [0,93,1,1,93,1]],
      [252, 255, 253, [0,171,2,1,171,2,2,172,2,3,172,2,4,172,2,5,173,1,6,173,1,7,173,1,8,173,1]],
      [255, 255, 253, [0,260,1,1,260,2]],
      [253, 254, 249, [1,246,2,2,245,2,3,245,3,4,246,2,5,246,2,6,246,2,7,246,2,8,246,2]],
      [253, 255, 255, [1,128,1,2,127,2,3,128,1,4,128,1]],
      [253, 255, 255, [1,167,2,2,167,2,3,167,2,4,167,2,5,167,2,6,168,1,7,168,1,8,168,2,9,168,2,10,168,1]],
      [255, 254, 253, [1,328,2,2,328,2,3,327,3,4,327,2,5,327,2,6,327,2,7,327,2,8,327,2,9,327,4,10,327,5]],
      [255, 253, 253, [1,435,1,2,435,1,3,435,1,4,435,2,5,435,2,6,435,3,7,435,3,8,435,2,9,435,3,10,436,2]],
      [255, 254, 249, [1,102,2,2,102,3,3,102,3,4,102,2,5,102,2,6,102,2,7,102,2,8,102,2,9,103,1]],
      [250, 253, 249, [1,12,1]],
      [254, 254, 253, [1,463,1,2,462,2,3,462,3,4,463,2,5,463,2,6,463,2,7,462,3,8,463,2,9,462,2]],
      [246, 244, 244, [2,295,1,3,294,2,4,294,2,5,294,2,6,294,2,7,294,2,8,294,2,9,294,2,10,294,1]],
      [251, 255, 252, [2,421,2,3,421,1]],
      [252, 252, 252, [2,431,1,3,431,1,4,431,2,5,431,2,6,431,2,7,431,2,8,431,2]],
      [251, 251, 251, [2,550,1,3,547,1,3,549,2,4,547,4,5,548,3,6,549,2,7,550,1,8,549,2,9,549,2]],
      [253, 253, 251, [2,612,1,3,612,2,4,612,2,5,612,2,6,612,2,7,612,2,8,612,2,9,612,2,10,611,2]],
      [255, 253, 246, [2,475,1,3,474,2]],
      [254, 254, 253, [2,483,1,3,482,2,4,482,4,5,482,3,6,482,2,7,482,2,8,482,2,9,482,2,10,481,3,11,481,2,12,481,3,13,482,2,14,482,2,15,480,4,16,480,4]],
      [254, 255, 253, [2,530,1,3,530,1,4,529,2,5,529,2,6,529,2,7,529,2,8,529,1]],
      [253, 253, 252, [2,617,2,3,615,4,4,615,5,5,615,2,5,618,2,6,615,5,7,615,5,8,615,2,8,618,2,9,615,6,10,615,4]],
      [255, 254, 254, [3,9,1]],
      [253, 254, 253, [3,372,3,4,372,3,5,372,3,6,372,3,7,372,2,8,372,1]],
      [254, 254, 254, [3,396,2]],
      [255, 255, 252, [3,467,1]],
      [253, 255, 255, [3,52,2,4,52,1,5,52,1]],
      [252, 255, 253, [3,57,2,4,57,1]],
      [254, 253, 252, [3,97,1,4,97,2,5,96,3,6,96,1,6,98,1]],
      [253, 254, 253, [3,290,2,4,290,3,5,290,3,6,290,3,7,290,3,8,290,3,9,290,3,10,289,2]],
      [229, 225, 225, [3,333,2,4,332,3]],
      [255, 255, 254, [3,362,1]],
      [253, 255, 255, [3,393,1]],
      [253, 255, 255, [3,634,1,4,634,1]],
      [253, 255, 255, [3,35,1,4,35,1]],
      [254, 255, 252, [3,112,2,4,112,3,5,112,3,6,112,3,7,112,3,8,111,4,9,111,1]],
      [254, 255, 254, [3,262,2,4,262,2,5,262,2,6,262,2,7,262,2,8,262,2,9,262,2,10,259,4]],
      [198, 198, 192, [3,411,1,4,411,1,5,411,1,6,410,2,7,410,2,8,410,2]],
      [254, 254, 254, [3,145,1,4,143,3,5,143,2,6,143,2,7,143,2,8,143,3,9,144,1]],
      [252, 252, 251, [3,182,1,4,182,2,5,182,3,6,183,2,7,183,2,8,183,2,9,183,2]],
      [250, 252, 248, [3,287,1,4,286,2]],
      [252, 255, 254, [3,323,1,4,323,3,5,324,2,6,324,3,7,325,2,8,325,2,9,325,2,10,324,2]],
      [255, 255, 255, [3,445,2,4,445,1]],
      [253, 255, 255, [3,505,1,4,505,1,5,505,1]],
      [252, 255, 254, [3,591,1,4,591,1]],
      [255, 252, 248, [3,780,1,4,780,3,5,780,3,6,781,2,7,781,1,8,780,2,9,781,1]],
      [251, 254, 254, [3,821,1,4,820,2,5,820,2,6,820,2,7,820,2,8,820,2,9,820,2]],
      [254, 254, 249, [3,969,1,4,967,5,5,967,5,6,967,2,6,970,2,7,967,2,7,970,2,8,967,2,8,970,2,9,967,2]],
      [251, 253, 253, [4,135,2,5,136,2,6,136,2]],
      [255, 255, 254, [4,219,1,5,218,2,6,218,2,7,218,2,8,218,2]],
      [214, 213, 217, [4,309,3,5,310,3,6,311,2,7,311,2,8,310,3,9,305,1,9,307,5,10,305,6]],
      [255, 255, 255, [4,345,1]],
      [218, 214, 214, [4,478,3,5,479,2,6,480,1]],
      [255, 254, 252, [4,526,2,5,526,2,6,526,2,7,526,2,8,526,2,9,526,3,10,526,3]],
      [255, 255, 255, [4,761,1]],
      [253, 255, 255, [4,866,1,5,867,1]],
      [252, 255, 252, [4,1008,2,5,1008,1]],
      [255, 255, 255, [4,19,1,5,19,1]],
      [254, 255, 253, [4,252,1,5,252,2,6,252,2,7,252,2,8,252,2,9,252,2]],
      [254, 254, 244, [4,401,2,5,401,2,6,401,3,7,402,2]],
      [233, 234, 230, [4,414,2,5,414,3,6,414,3,7,414,3,8,415,2,9,415,2,10,416,1]],
      [255, 254, 251, [4,514,2,5,514,2,6,514,2,7,513,3,8,513,3,9,513,3,10,514,2]],
      [253, 255, 253, [4,534,1,5,533,1]],
      [254, 254, 251, [4,539,2,5,539,2,6,539,3,7,539,4,8,539,4,9,540,1,9,542,1]],
      [255, 255, 255, [4,569,1]],
      [255, 255, 255, [4,607,1]],
      [255, 255, 255, [4,624,1,5,624,1]],
      [248, 253, 252, [4,700,1]],
      [255, 255, 255, [4,749,1]],
      [209, 207, 205, [4,769,4,5,769,3,6,771,1]],
      [251, 254, 247, [4,979,1,5,978,2,6,978,1]],
      [255, 254, 251, [4,991,3,5,992,2,6,992,2,7,992,2,8,992,2,9,989,5,10,989,4,11,989,2,12,989,2]],
      [254, 255, 251, [4,1013,1,5,1013,2,6,1013,4,7,1013,4,8,1015,4,9,1015,5]],
      [253, 254, 250, [4,14,3,5,14,3,6,14,3,7,14,3,8,14,2,9,14,2]],
      [254, 255, 254, [4,681,1,5,680,3,6,680,2,7,680,2,8,680,2]],
      [255, 255, 253, [4,805,1,5,805,3,6,805,3,7,805,3,8,805,3,9,806,1]],
      [253, 255, 255, [4,813,2,5,813,2,6,813,1,7,813,1,8,813,1]],
      [255, 254, 254, [4,832,1,5,832,2,6,832,2,7,832,2,8,830,4,9,830,4,10,832,2]],
      [253, 254, 253, [4,895,2,5,895,2,6,895,2,7,895,2,8,895,2]],
      [252, 254, 254, [4,929,3,5,929,3,6,930,1]],
      [255, 255, 252, [4,84,1,5,83,2]],
      [254, 254, 253, [4,658,1,5,658,2,6,657,3,7,659,1,8,659,1,9,659,3,10,659,3,11,660,2,12,660,2,13,660,3,14,660,3,15,661,4,16,662,3,17,663,2,18,663,2,19,663,2,20,663,2,21,663,2,22,663,2,23,663,2]],
      [241, 241, 241, [4,836,1,5,836,1]],
      [254, 254, 252, [4,925,1,5,924,2,6,924,2,7,925,1,8,924,2,9,924,4,10,925,3]],
      [253, 255, 253, [4,946,1,5,946,1]],
      [245, 235, 243, [5,517,2]],
      [254, 255, 253, [5,795,2,6,795,2,7,795,2,8,795,2,9,795,4,10,795,6,11,795,2,11,799,3,12,795,2,12,799,3,13,795,3,13,799,3,14,796,2,14,799,2,15,796,5,16,796,4]],
      [239, 238, 241, [5,879,2,6,879,2]],
      [254, 254, 254, [5,917,2,6,918,1,7,918,1,8,918,1]],
      [255, 255, 254, [5,982,2,6,982,2,7,983,1]],
      [254, 254, 254, [5,668,1]],
      [254, 255, 254, [5,710,2,6,709,3,7,709,3,8,710,2,9,710,2,10,710,2]],
      [255, 255, 255, [5,849,1]],
      [254, 254, 250, [5,883,2,6,883,2,7,883,2,8,883,2,9,883,3,10,884,2,11,883,3,12,884,2,13,883,3,14,883,3,15,883,2,16,883,3,17,883,3,18,884,2,19,884,2]],
      [248, 250, 249, [5,889,2,6,889,2]],
      [255, 255, 255, [5,622,1]],
      [253, 255, 254, [5,800,2,6,800,2,7,800,2,8,800,2,9,800,2]],
      [252, 253, 253, [5,823,2,6,823,2,7,823,2,8,823,2,9,823,3,10,823,2]],
      [254, 253, 252, [5,951,1,6,950,2,7,951,2,8,951,1]],
      [253, 255, 255, [5,965,1,6,965,1]],
      [255, 252, 250, [5,999,1]],
      [254, 255, 248, [6,976,1]],
      [255, 254, 254, [6,988,2,7,989,1,8,987,3,9,987,2]],
      [255, 255, 255, [6,830,1,7,830,1]],
      [252, 254, 254, [6,942,2,7,942,2]],
      [179, 169, 170, [6,197,1,7,197,2,8,197,1,9,197,2,10,197,2]],
      [255, 255, 255, [6,596,1,7,596,1]],
      [253, 252, 251, [6,357,1,7,356,3,8,356,3]],
      [253, 253, 253, [6,953,2,7,953,2,8,953,2]],
      [255, 255, 254, [7,500,2,8,500,2,9,500,2,10,501,1]],
      [255, 254, 251, [7,622,1]],
      [254, 254, 254, [7,667,3,8,667,3,9,667,4,10,668,1,11,668,1]],
      [254, 254, 252, [7,418,1,8,418,2,9,418,2,10,418,2]],
      [253, 255, 253, [7,83,2,8,82,3,9,82,1]],
      [199, 191, 183, [7,272,1,8,270,3,9,269,4,10,269,2]],
      [171, 167, 164, [7,467,1]],
      [251, 255, 250, [8,625,2]],
      [253, 254, 253, [8,771,1]],
      [253, 255, 255, [8,964,2]],
      [252, 254, 250, [8,4,1,9,3,2]],
      [252, 255, 254, [8,685,2,9,685,2,10,686,1]],
      [238, 241, 240, [8,835,1]],
      [242, 242, 241, [8,859,1,9,859,1]],
      [253, 254, 253, [8,8,2,9,6,4,10,6,4,11,6,3,12,6,6,13,6,1,13,8,3]],
      [255, 255, 253, [8,318,2,9,319,1]],
      [254, 255, 254, [8,596,2,9,597,2,10,597,2]],
      [255, 255, 254, [9,951,2]],
      [237, 233, 230, [8,478,1,9,477,2]],
      [254, 255, 252, [9,675,7,10,674,8]],
      [255, 255, 253, [9,65,5,10,65,5]],
      [252, 252, 252, [9,212,2,10,212,2]],
      [252, 255, 255, [9,635,2,10,635,2]],
      [226, 227, 229, [9,742,1,10,742,1]],
      [252, 250, 248, [9,749,1]],
      [243, 238, 235, [9,25,3,10,24,4]],
      [253, 255, 255, [9,43,1,10,43,2]],
      [255, 254, 253, [9,141,2,10,141,3]],
      [254, 255, 255, [9,313,4,10,311,5]],
      [255, 255, 253, [9,563,1,10,563,1]],
      [254, 254, 251, [9,580,2,10,580,2]],
      [255, 253, 254, [9,639,3,10,639,3]],
      [252, 255, 255, [9,647,2,10,647,2]],
      [253, 254, 254, [9,703,3,9,707,1,10,703,6,11,707,2,12,707,2,13,707,2,14,707,2,15,707,2,16,707,2,17,707,2,18,707,2,19,707,2,20,708,2,21,708,2,22,708,2]],
      [249, 248, 247, [9,898,5,10,898,6]],
      [255, 255, 255, [9,1013,2,10,1013,1]],
      [248, 248, 248, [9,87,4,10,87,4]],
      [254, 254, 252, [9,139,2,10,139,2]],
      [253, 255, 255, [9,151,2,10,151,3]],
      [254, 255, 253, [9,224,2,10,224,3,11,225,2,12,225,2,13,225,2,14,225,2,15,225,2,16,225,2,17,226,1,18,226,1,19,226,1,20,226,1,21,226,1,22,226,1]],
      [253, 255, 255, [9,346,1]],
      [252, 255, 255, [9,367,1]],
      [253, 255, 253, [9,503,2,10,503,2,10,508,1,11,503,2,11,507,2,12,504,2,12,507,2,13,504,2,13,507,2,14,504,5,15,505,4,16,507,2]],
      [254, 253, 255, [9,590,1,10,590,1]],
      [252, 255, 253, [9,914,2,10,913,3]],
      [254, 254, 252, [9,948,2,10,947,3]],
      [252, 254, 255, [9,12,1,10,12,1]],
      [254, 255, 254, [9,36,2,10,36,3,11,38,1,12,37,2,13,37,2,14,37,2,15,37,2,16,37,1,17,37,1]],
      [253, 255, 255, [9,45,1,10,45,1]],
      [254, 254, 254, [9,54,1]],
      [255, 255, 255, [9,99,1,10,99,4]],
      [254, 254, 252, [9,109,2]],
      [255, 253, 255, [9,115,1,10,115,1]],
      [255, 255, 255, [9,301,1]],
      [255, 255, 255, [9,317,1,10,316,1]],
      [198, 198, 200, [9,443,1]],
      [254, 254, 252, [9,481,1]],
      [255, 255, 253, [9,485,1]],
      [255, 255, 251, [9,559,1,10,559,1]],
      [254, 255, 253, [9,567,2,10,567,2,11,567,2,12,567,2,13,567,2,14,567,3,15,567,3,16,567,3,17,569,1]],
      [253, 255, 253, [9,701,1,10,698,4]],
      [255, 254, 253, [9,729,1,10,724,2,10,728,2,11,724,2,11,728,2,12,723,3,12,728,2,13,723,3,13,728,2,14,723,3,14,728,2,15,724,6,16,725,3]],
      [255, 253, 254, [9,759,2]],
      [253, 255, 254, [9,776,3,10,774,5]],
      [253, 255, 255, [9,792,1]],
      [253, 255, 252, [9,880,1,10,879,2,11,879,1]],
      [255, 255, 255, [9,922,1,10,921,2]],
      [253, 254, 254, [9,964,1,10,963,2,11,963,3,12,964,2,13,964,3,14,965,2]],
      [254, 254, 255, [9,999,1,10,999,1]],
      [246, 246, 234, [10,30,1]],
      [252, 249, 240, [10,33,1,11,33,2]],
      [255, 255, 255, [10,103,1]],
      [242, 243, 242, [10,180,5,11,182,2,12,182,2,13,182,2,14,182,1,15,182,1,16,182,1,17,182,1]],
      [251, 254, 250, [10,188,2]],
      [255, 255, 255, [10,240,1]],
      [255, 255, 252, [10,420,1]],
      [255, 255, 253, [10,424,1]],
      [255, 255, 253, [10,426,1]],
      [254, 254, 254, [10,571,3]],
      [255, 254, 253, [10,592,2,11,592,2,12,592,2,13,592,2,14,591,3,15,590,3,16,590,2,17,589,1]],
      [255, 255, 253, [10,621,1]],
      [252, 252, 249, [10,642,3,11,642,2,12,641,3,13,641,2,14,642,1]],
      [253, 255, 253, [10,657,2,11,657,3,12,658,2,13,658,2,14,658,2,15,658,2,16,658,2,17,658,2,18,658,2,19,658,2,20,658,2,21,658,3,22,659,2]],
      [250, 250, 251, [10,730,2,11,730,2,12,730,2,13,731,2,14,731,1]],
      [255, 253, 254, [10,759,1]],
      [255, 255, 255, [10,773,1]],
      [254, 254, 254, [10,875,1]],
      [252, 255, 254, [10,1004,6]],
      [255, 255, 253, [10,62,1]],
      [253, 255, 255, [10,104,2]],
      [249, 253, 253, [10,165,2,11,165,2,12,165,2,13,165,1]],
      [255, 255, 253, [10,387,1]],
      [255, 255, 253, [10,551,1]],
      [255, 255, 254, [10,565,1]],
      [252, 251, 254, [10,631,1]],
      [251, 253, 255, [10,720,1]],
      [254, 255, 250, [10,757,1]],
      [253, 246, 246, [10,783,1]],
      [255, 255, 253, [10,788,1]],
      [252, 255, 252, [10,841,2]],
      [251, 255, 254, [10,851,1]],
      [246, 246, 246, [10,888,5]],
      [253, 255, 253, [10,912,1]],
      [255, 255, 255, [10,958,1]],
      [255, 255, 254, [10,976,4,11,976,1,12,975,3,13,976,2,14,976,2,15,976,2,16,975,3,17,975,2]],
      [253, 255, 255, [10,985,1]],
      [255, 254, 255, [10,986,1]],
      [253, 255, 253, [10,11,1]],
      [253, 255, 255, [10,178,1]],
      [254, 255, 253, [11,310,1,12,309,2,13,309,2,14,309,2,15,310,1,16,310,2,17,310,2,18,310,2,19,310,2,20,310,2,21,310,2,22,310,2,23,311,2,24,311,4,25,312,3]],
      [253, 255, 254, [10,451,1,11,450,2,12,450,2,13,450,2,14,451,1,15,450,2,16,450,2,17,450,2,18,450,2,19,450,2,20,451,1]],
      [255, 255, 255, [10,538,1]],
      [252, 255, 253, [10,564,1]],
      [255, 253, 254, [10,758,1]],
      [254, 255, 253, [10,825,4,11,825,2,11,828,2,12,825,2,12,828,3,13,825,2,13,829,2,14,825,2,14,829,2,15,825,2,15,829,2,16,825,2,16,829,2,17,825,2,17,828,3,18,825,2,18,828,2,19,825,2]],
      [255, 255, 255, [10,886,2]],
      [253, 255, 254, [11,979,2,12,979,2,13,978,3,14,978,2,15,978,3,16,979,2,17,979,2,18,979,1]],
      [253, 255, 255, [10,984,1]],
      [253, 255, 255, [10,179,1]],
      [251, 255, 255, [10,204,2]],
      [252, 255, 254, [10,337,1,11,337,1]],
      [255, 255, 255, [10,493,1]],
      [253, 255, 253, [10,519,1]],
      [255, 255, 254, [11,864,1]],
      [253, 255, 255, [11,49,1]],
      [252, 255, 255, [11,62,1]],
      [255, 252, 249, [11,65,4,12,65,4,13,67,3,14,68,2]],
      [255, 255, 253, [11,255,1]],
      [253, 254, 254, [11,179,1,12,179,1,13,179,1,14,179,1,15,178,2,16,178,2,17,178,2,18,178,2,19,178,2,20,178,2,21,178,2,21,182,2,22,178,2,22,182,2,23,178,2,23,182,2,24,179,5,25,180,4,26,181,3,27,183,1]],
      [255, 255, 255, [11,486,1,12,486,1]],
      [252, 255, 254, [11,553,1,12,553,2,13,553,2,14,553,2,15,553,2,16,553,5,17,553,6,18,557,1]],
      [247, 243, 232, [11,26,1,12,25,2,13,25,3,14,25,2,15,25,3,16,26,2]],
      [255, 254, 255, [11,608,1]],
      [252, 255, 253, [11,669,1]],
      [200, 201, 196, [11,860,1]],
      [255, 254, 253, [12,149,2,13,149,3,14,149,3,15,150,2,16,150,1]],
      [254, 252, 251, [12,681,3,13,680,4,14,680,3,15,680,1]],
      [253, 255, 254, [12,945,2,13,946,1,14,946,1,15,945,2,16,945,2,17,945,2,18,945,2,19,945,3,20,946,3,21,947,3]],
      [253, 255, 255, [12,48,1]],
      [255, 254, 255, [12,61,1]],
      [252, 254, 255, [12,125,1]],
      [193, 196, 188, [12,425,1]],
      [252, 254, 255, [12,492,1]],
      [254, 255, 254, [12,206,1,13,205,2,14,205,2,15,205,2,16,205,2,17,205,2,18,205,2,19,205,2,20,205,2,21,205,2,22,205,2,23,205,2,24,204,3,25,204,4,26,205,8,27,207,2,27,211,2,28,211,2,29,212,1,30,212,1,31,212,1,32,212,1,33,212,1,34,212,1,35,212,1,36,212,1,37,212,1,38,212,1,39,212,1]],
      [217, 218, 220, [12,703,2,13,702,4,14,704,3,15,705,2,16,704,3,17,705,2,18,705,2,19,705,1]],
      [252, 255, 254, [12,879,1]],
      [252, 254, 252, [13,425,2,14,425,2,15,425,2,16,425,1,17,424,2,18,424,2,19,424,2,20,423,3,21,423,2,22,423,3,23,424,2,24,425,2,25,426,1]],
      [254, 254, 251, [12,436,2,13,436,2,14,436,2,15,435,3,16,435,3,17,435,3,18,436,2,19,436,2,20,436,2,21,434,4,22,434,4,23,433,3,24,433,2]],
      [254, 255, 253, [12,913,4,12,918,2,13,913,10,14,914,4,14,920,3,15,921,2,16,921,2,17,921,2,18,920,3,19,920,2,20,920,2,21,920,2,22,920,2,23,920,2,24,920,2,25,920,3,26,921,2,27,921,2,28,921,2,29,921,2,30,920,3,31,920,2,32,920,3,33,920,2,34,919,3,35,919,2,36,918,2]],
      [255, 255, 253, [13,81,1]],
      [253, 247, 228, [13,34,2,14,34,2]],
      [248, 249, 247, [13,430,2,14,430,4,15,430,5,16,430,3,17,431,2,18,431,1,19,431,1,20,431,1,21,431,2,22,431,2,23,431,2]],
      [252, 255, 254, [13,879,1]],
      [255, 255, 255, [13,959,1]],
      [252, 253, 251, [13,155,1,14,154,2,15,154,2,16,154,2,17,154,2,18,154,2,19,154,2,20,153,3,21,153,2,22,153,2,23,153,2,24,153,3,25,153,3,26,154,2,27,155,1]],
      [253, 255, 255, [13,366,1]],
      [229, 228, 227, [13,717,2,14,717,2]],
      [255, 255, 254, [14,111,2,15,110,3,16,110,2,17,110,2,18,110,2,19,110,2,20,110,2,21,109,3]],
      [255, 255, 255, [14,693,1]],
      [139, 138, 143, [14,186,1]],
      [254, 255, 253, [14,457,3,15,458,2,16,457,3,17,457,3,18,456,3,19,455,3,20,454,3]],
      [254, 254, 254, [14,126,2,15,127,1]],
      [254, 255, 252, [14,367,1]],
      [253, 255, 254, [14,614,2,15,614,3,16,613,3,17,614,2,18,614,1,19,614,1,20,614,2,21,614,2,22,614,2,23,614,3,24,614,3,25,614,2,26,614,2,27,614,2,28,614,2,29,614,2,30,614,2,31,614,2,32,614,2,33,614,1,34,614,1,35,614,1,36,614,1,37,614,1,38,614,1,39,614,1,40,614,2,41,614,2,42,614,2,43,614,2,44,614,2,45,614,2,46,614,1,47,614,1,48,614,1,49,614,1,50,614,1,51,614,2,52,615,1,53,615,1,54,615,1]],
      [253, 255, 255, [14,331,1,15,330,2,16,329,3,17,329,1]],
      [212, 206, 203, [14,782,1,15,780,3,16,781,1]],
      [253, 253, 249, [15,18,1]],
      [253, 255, 255, [15,250,1]],
      [255, 254, 253, [15,279,4,16,278,5,17,277,4,18,277,2]],
      [244, 241, 234, [15,75,2]],
      [254, 254, 252, [15,85,2,16,85,2,17,85,2,18,85,2,19,85,2,20,85,2,21,86,2,22,85,3,23,85,3,24,85,3,25,85,3,26,85,3,27,85,3,28,85,3,29,85,2,30,85,2,31,85,1,32,85,1,33,85,1,34,84,2,35,84,1,36,84,1]],
      [255, 255, 253, [15,183,1]],
      [255, 255, 254, [15,380,3,16,378,5,17,378,2,18,378,2,19,378,2,20,378,2,21,378,5,22,378,6,23,379,1,23,382,2,24,382,2]],
      [253, 255, 255, [15,909,1]],
      [252, 255, 252, [15,753,1]],
      [255, 253, 255, [15,908,1]],
      [255, 255, 255, [16,317,2,17,317,1]],
      [248, 253, 252, [16,472,1]],
      [253, 255, 253, [16,1015,2]],
      [246, 250, 253, [16,473,2,17,473,2]],
      [255, 255, 255, [16,693,1]],
      [251, 249, 247, [16,731,2,17,730,3,18,731,2]],
      [254, 252, 249, [16,757,3,16,761,4,17,757,8,18,757,2,18,760,5,19,756,3,19,764,1,20,756,2,20,764,1,21,756,2,21,764,1,22,756,1]],
      [255, 255, 255, [16,1006,3]],
      [252, 254, 252, [16,384,2,17,384,3,18,384,3,19,384,3,20,384,2,21,384,2,22,384,2,23,384,2]],
      [253, 255, 255, [16,574,1,17,573,1]],
      [255, 255, 253, [17,33,1]],
      [255, 255, 255, [17,807,1]],
      [252, 255, 254, [17,241,2]],
      [254, 255, 254, [17,258,5,18,257,7,19,257,1,19,263,1]],
      [253, 255, 255, [17,337,2,18,338,1]],
      [253, 255, 255, [17,570,1]],
      [253, 255, 253, [17,769,1]],
      [253, 254, 252, [17,838,3,18,838,2,19,837,3,20,837,3,21,838,2,22,838,2,23,838,3,24,838,3,25,838,2,26,838,2,27,838,2,28,838,1,29,838,1,30,838,1,31,838,2,32,839,1]],
      [253, 255, 255, [17,69,1,18,70,1]],
      [253, 255, 255, [17,236,1]],
      [253, 255, 255, [17,326,1]],
      [253, 255, 255, [17,571,1]],
      [253, 255, 255, [17,621,1]],
      [255, 255, 255, [17,833,2,18,833,2,19,833,2,20,833,1]],
      [253, 255, 253, [17,240,1]],
      [253, 254, 254, [17,252,2,18,250,4,19,251,2,20,251,1,21,251,1,22,251,2,23,251,2,24,252,2,25,252,2,26,252,2,27,252,2,28,252,2,29,252,2,30,252,2,31,252,2,32,252,2,33,252,2,34,252,2,35,253,1,36,253,1]],
      [254, 255, 254, [17,285,1,18,285,2,19,285,2,20,285,2,21,285,2,22,285,2,23,285,2,24,285,2,25,285,2,26,285,2,27,284,3,28,284,2,29,284,2,30,284,2,31,283,2,32,283,2,33,283,1]],
      [252, 255, 254, [17,477,1,18,477,1]],
      [248, 251, 248, [18,339,1]],
      [253, 255, 255, [18,420,1,19,420,1]],
      [253, 254, 254, [18,603,2,18,606,2,19,603,5,20,602,5,21,602,2,22,603,2,23,603,2,24,603,2,25,603,2,26,603,2,27,603,2,28,603,2,29,603,2,30,603,2,31,603,2,32,603,4,33,603,5,34,606,2,35,606,2,36,606,3,37,607,2,38,607,2,39,607,2,40,607,2,41,607,2,42,607,2,43,607,2,44,607,2,45,608,1,46,607,2,47,607,2,48,607,2,49,608,1,50,607,2,51,608,1,52,608,1,53,608,1,54,608,1,55,608,1]],
      [255, 255, 251, [18,801,1]],
      [255, 254, 255, [18,474,3,19,474,1]],
      [253, 255, 254, [18,927,1,19,927,1,20,926,2,21,926,1,22,926,1,23,925,2,24,925,2,25,926,2,26,926,2,27,926,2,28,926,1,29,926,1,30,926,2,31,926,1,32,926,1,33,926,2,34,926,2,35,926,2,36,926,2,37,926,1]],
      [255, 255, 253, [18,928,1]],
      [252, 255, 254, [18,907,1,19,907,1,20,907,2,21,907,2,22,907,1,23,907,2,24,907,2,25,907,2]],
      [255, 255, 253, [19,53,2,20,53,3]],
      [252, 251, 248, [19,188,2,20,188,2,21,188,2,22,188,2,23,188,2,24,188,3,25,187,3,26,186,3]],
      [242, 233, 228, [19,525,1]],
      [251, 252, 245, [19,730,2,20,729,2,21,729,1]],
      [253, 255, 255, [19,801,1]],
      [254, 254, 253, [19,941,2,20,939,5,21,938,6,22,942,2,23,943,2,24,944,1]],
      [253, 255, 255, [20,48,1,21,48,1,22,48,2,23,48,2]],
      [255, 254, 255, [20,474,1]],
      [246, 247, 248, [20,717,2,21,717,2,22,716,3,23,716,2,24,717,2,25,717,2,26,717,2,27,717,2,28,718,1]],
      [252, 255, 255, [20,973,1]],
      [254, 255, 255, [20,61,1]],
      [254, 255, 254, [20,290,2,21,289,3,22,289,2,23,289,2,24,289,2,25,289,2,26,289,2,27,289,2,28,288,3,29,288,3,30,288,3,31,289,2,32,289,2,33,289,2,34,289,2,35,289,2,36,289,2]],
      [255, 255, 250, [20,107,1]],
      [255, 255, 255, [20,950,1]],
      [254, 254, 253, [20,101,1,21,101,2,22,101,2,23,101,3,24,102,2,25,102,2,26,103,1,27,103,1,28,103,1]],
      [254, 254, 252, [20,106,1]],
      [253, 255, 255, [20,518,1,21,518,1]],
      [253, 255, 255, [21,121,1]],
      [252, 254, 249, [21,1016,1,22,1015,2,23,1015,2]],
      [253, 255, 255, [21,420,1]],
      [192, 189, 186, [21,734,1,22,733,2]],
      [254, 255, 252, [21,295,1,22,295,1,23,295,1,24,295,1,25,295,1,26,295,1,27,295,1,28,295,1,29,294,2,30,294,2,31,294,2,32,294,2,33,294,1,34,294,1,35,293,2,36,293,2,37,294,2]],
      [253, 255, 255, [22,764,1]],
      [239, 237, 236, [21,863,1,22,862,2]],
      [247, 247, 247, [22,343,1]],
      [253, 255, 255, [22,728,1]],
      [254, 255, 253, [22,771,1,23,771,2,24,771,2,25,771,2,26,771,2,27,771,3,28,772,2,29,771,3,30,771,3,31,771,3,32,771,3,33,771,3,34,771,3,35,771,3,36,771,3,37,771,3,38,771,3,39,771,2,40,771,2,41,771,2,42,771,2,43,771,2,44,771,2,45,771,1,46,771,1,47,770,2,48,770,1,49,770,1,50,770,1]],
      [253, 255, 255, [22,420,1]],
      [255, 255, 255, [22,221,2,23,221,2,24,221,3,25,221,2,26,221,2,27,221,2,28,221,1,29,221,1,30,220,2,31,221,2,32,221,2,33,221,2,34,221,2,35,221,2,36,221,2,37,222,1]],
      [254, 254, 253, [22,890,2,23,891,2,24,891,2,25,891,2,26,891,2,27,891,2,28,891,2,29,891,2,30,892,1,31,892,1,32,891,2,33,890,3,34,891,2,35,891,2,36,891,2,37,891,2,38,892,2,39,892,2,40,892,1,41,892,1,42,892,1]],
      [255, 255, 255, [22,257,1,23,257,2,24,258,2,25,258,2,26,258,3,27,259,2,28,260,1]],
      [255, 254, 255, [22,473,1]],
      [253, 255, 254, [23,198,2,24,198,2]],
      [254, 255, 254, [23,879,1]],
      [255, 255, 255, [23,132,2,24,132,2,25,132,2,26,132,2,27,132,2,28,132,2,29,133,1,30,133,1,31,133,1]],
      [252, 248, 250, [23,525,1,24,524,2]],
      [188, 185, 184, [23,343,2,24,343,2,25,343,2]],
      [255, 254, 255, [23,474,1]],
      [255, 255, 255, [23,833,1,24,833,2,25,833,2,26,833,2,27,832,3,28,832,2,29,832,2,30,832,2,31,833,1,32,833,2,33,833,3,34,834,3,35,835,3]],
      [255, 255, 255, [24,109,1]],
      [253, 255, 255, [24,48,1]],
      [254, 255, 255, [25,109,1,26,109,2,27,110,2,28,110,2,29,110,2,30,110,2,31,110,2,32,110,2,33,110,2,34,110,2,35,110,2,36,110,1]],
      [254, 255, 255, [24,217,2,25,217,2,26,217,2,27,216,3,28,216,3,29,216,2,30,216,2,31,216,2,32,216,2,33,216,2,34,216,2,35,217,1,36,217,1,37,217,1,38,217,1]],
      [253, 255, 253, [24,675,1,25,675,1]],
      [254, 255, 254, [24,935,1,25,934,2,26,934,2,27,935,2,28,935,2,29,935,2,30,935,2,31,935,2,32,935,2,33,936,1,34,935,2,35,935,2]],
      [253, 254, 251, [24,421,2,25,420,5,26,420,7]],
      [253, 255, 254, [24,856,2,25,854,4]],
      [253, 255, 255, [24,879,1]],
      [253, 255, 254, [25,529,4,26,528,6,27,528,2,28,528,2,29,528,2,30,528,1,31,528,2,32,528,3,33,528,3,34,529,3,35,530,2,36,531,1]],
      [194, 185, 181, [25,166,1,26,166,1]],
      [255, 254, 255, [25,858,1]],
      [253, 255, 255, [26,199,1]],
      [255, 254, 255, [26,859,1]],
      [253, 254, 253, [26,359,3,27,358,5,27,365,2,28,356,4,28,361,6,29,356,3,29,362,4,30,356,2,31,356,2,32,356,2,33,356,2,34,356,2,35,357,1,36,357,1,37,357,1,38,357,1,39,357,1]],
      [253, 255, 254, [26,688,1,27,687,3]],
      [253, 255, 255, [26,694,1]],
      [251, 255, 254, [27,185,1]],
      [253, 255, 255, [27,727,1,28,727,1,29,726,2,30,726,2,31,727,1,32,727,1,33,726,2,34,726,2,35,726,2,36,726,2]],
      [253, 255, 255, [27,447,1]],
      [252, 255, 252, [27,810,1,28,809,1]],
      [253, 254, 251, [27,56,1,28,56,1,29,56,1,30,55,2,31,55,2,32,55,2,33,55,3,34,57,2]],
      [255, 254, 255, [27,982,1]],
      [253, 255, 255, [27,879,1,28,879,1]],
      [253, 255, 255, [27,988,1]],
      [255, 255, 253, [28,199,1,29,199,1]],
      [253, 255, 255, [28,539,1]],
      [255, 255, 254, [28,808,1]],
      [254, 254, 254, [28,117,2,29,116,2,30,115,3,31,115,2,32,115,2,33,115,3,34,116,1,35,116,2,36,116,2,37,116,2,38,116,2,39,116,2,40,116,2,41,116,2,42,114,4,43,114,2]],
      [253, 255, 255, [28,988,1]],
      [253, 255, 255, [29,539,1]],
      [252, 255, 255, [29,818,1]],
      [253, 255, 255, [29,989,1]],
      [253, 255, 254, [29,121,1,30,119,3,31,120,1]],
      [253, 255, 253, [29,368,1,30,368,1,31,367,2,32,367,2,33,367,2,34,366,3,35,366,2,36,366,2,37,367,1,38,366,2,39,366,2,40,366,2]],
      [255, 255, 255, [29,200,1,30,200,1]],
      [254, 254, 252, [29,520,1,30,520,2,31,520,2,32,520,2,33,519,3,34,520,2,35,520,2,36,520,2,37,520,2,38,519,3,39,519,3,40,520,2,41,520,2,42,519,3,43,519,3,44,519,3,45,519,2,46,519,1,47,519,1,48,518,2,49,518,1,50,518,1]],
      [253, 254, 254, [29,578,4,30,577,1,30,579,5,31,580,5,32,584,1,33,584,1,34,584,1,35,584,1,36,584,1,37,583,2,38,583,2,39,584,1,40,584,1,41,584,1,42,584,2,43,585,1,44,585,1,45,585,1,46,585,1]],
      [253, 255, 255, [29,982,1,30,982,1]],
      [255, 255, 254, [30,183,1,31,183,2,32,183,2,33,183,2,34,183,2,35,183,2,36,183,2,37,183,2,38,183,2,39,183,2,40,183,2,41,183,2,42,183,2,43,183,2,44,183,2,45,183,2,46,183,2,47,184,1,48,184,1,49,184,1]],
      [254, 255, 254, [30,539,1,31,539,2,32,540,1,33,539,2,34,539,2,35,539,2,36,539,2,37,539,2,38,539,2,39,539,2,40,538,3,41,538,3,41,544,7,41,556,1,42,538,3,42,542,16,43,538,2,43,542,1,43,544,1,43,551,8,44,538,2,44,541,2,44,557,2,45,538,5,46,538,5,47,539,4,48,541,1]],
      [169, 157, 157, [30,1009,2]],
      [255, 255, 255, [30,787,1,31,787,1]],
      [252, 255, 255, [30,983,1]],
      [255, 255, 253, [31,576,1]],
      [255, 255, 255, [31,200,1,32,200,2,33,200,2]],
      [253, 255, 255, [31,562,1,32,562,1,33,562,1,34,562,1,35,562,1,36,562,1,37,562,1]],
      [254, 255, 254, [31,575,1]],
      [250, 248, 228, [31,849,1,32,849,1]],
      [255, 255, 255, [31,983,1,32,984,1]],
      [254, 254, 254, [33,48,1,34,48,1,35,48,1,36,48,2,37,48,2,38,48,2,39,49,4,40,49,8,41,52,4]],
      [255, 255, 253, [33,1011,1]],
      [253, 255, 255, [33,996,1,34,995,2]],
      [254, 255, 253, [34,91,6,35,90,9,36,90,2,36,97,2,37,98,2]],
      [253, 255, 255, [34,846,1,35,846,1]],
      [254, 249, 242, [34,1014,3,35,1014,3,36,1015,2]],
      [253, 255, 255, [34,879,1,35,879,1]],
      [254, 255, 255, [35,137,3,36,136,5,37,135,2,37,139,3,38,134,3,38,140,3,39,134,2,40,134,2,41,135,1,42,136,1]],
      [255, 255, 255, [36,572,1,37,572,1,38,571,2,39,571,1,40,571,1,41,571,1,42,571,1,43,571,1,44,571,1,45,571,1]],
      [255, 255, 255, [36,935,1]],
      [253, 252, 250, [36,86,3,37,85,2]],
      [254, 255, 251, [36,225,3,37,224,4,38,224,4]],
      [253, 255, 255, [36,879,1,37,879,1]],
      [252, 254, 254, [36,920,3,37,919,5,38,922,3,39,924,1]],
      [255, 255, 255, [36,69,1]],
      [255, 255, 253, [36,820,1]],
      [195, 191, 190, [37,995,1]],
      [252, 255, 255, [37,78,1]],
      [252, 255, 254, [37,757,1]],
      [255, 255, 255, [37,888,1]],
      [255, 255, 255, [37,820,1,38,820,1]],
      [253, 255, 255, [38,418,1]],
      [254, 255, 255, [38,789,1,39,789,1,40,789,1,41,789,1,42,789,1,43,789,1,44,789,1]],
      [253, 255, 255, [38,757,1]],
      [255, 255, 254, [38,1014,3,39,1014,3,40,1014,1]],
      [255, 255, 255, [38,888,1,39,888,1]],
      [255, 248, 234, [38,980,1,39,979,2]],
      [253, 255, 253, [39,757,2,40,757,2,41,757,2,42,757,2,43,757,2,44,757,2,45,757,2,46,757,2,47,758,1]],
      [222, 211, 208, [39,999,2]],
      [202, 193, 192, [39,149,1]],
      [253, 255, 255, [39,819,1]],
      [253, 255, 255, [40,356,1]],
      [252, 255, 255, [40,727,1]],
      [255, 255, 255, [40,860,1]],
      [253, 255, 255, [40,1000,1]],
      [253, 255, 255, [41,907,1,42,907,1,43,907,1,44,907,1]],
      [254, 255, 255, [41,943,1,42,942,2,43,942,1,44,942,1,45,941,2,46,941,2,47,941,2,48,941,2,49,941,2,50,941,2,51,941,2,52,942,1]],
      [252, 254, 251, [41,301,5,42,298,8,43,294,7,43,305,2,44,306,1]],
      [253, 255, 254, [41,718,1,42,718,1,43,718,1,44,717,3,45,717,2,46,716,3,47,716,2]],
      [255, 255, 255, [42,562,1]],
      [253, 255, 255, [42,998,2]],
      [253, 255, 254, [42,688,1,43,687,2]],
      [252, 255, 255, [43,84,1]],
      [249, 250, 251, [43,111,2,44,112,2,45,112,1]],
      [253, 255, 255, [43,135,1]],
      [253, 255, 255, [44,446,1]],
      [255, 255, 255, [44,418,1]],
      [255, 255, 255, [44,687,1,45,687,2]],
      [255, 254, 249, [44,47,2,45,47,2,46,47,3]],
      [254, 255, 254, [45,418,1]],
      [255, 255, 253, [45,121,1,46,121,1,47,121,1,48,120,2,49,120,2]],
      [253, 254, 254, [46,417,1]],
      [254, 254, 254, [46,307,3,47,308,7,48,310,9,49,315,4]],
      [253, 255, 255, [46,688,1,47,688,1]],
      [255, 255, 255, [47,200,1]],
      [253, 255, 255, [47,880,1]],
      [254, 255, 254, [47,643,1,48,643,1,49,643,1,50,642,2,51,642,2,52,642,2,53,642,2,54,642,2,55,642,2,56,642,2,57,642,2,58,641,3,59,641,2,60,641,2,61,641,3,62,641,3,63,641,2,64,641,2,65,641,2,66,641,2,67,641,2,68,641,1,69,641,1,70,641,1]],
      [254, 255, 254, [47,891,1,48,891,1]],
      [255, 254, 252, [48,687,2,49,687,2,50,687,2,51,687,2,52,687,2,53,688,1]],
      [255, 255, 253, [48,888,1,49,888,1]],
      [253, 255, 255, [49,621,1,50,621,1,51,621,1,52,621,1,53,620,2,54,620,2,55,620,1,56,620,1,57,620,1,58,620,1]],
      [252, 255, 252, [49,99,2]],
      [255, 255, 255, [50,1016,3,51,1016,2]],
      [255, 255, 255, [50,762,1,51,762,2,52,762,2,53,763,1]],
      [253, 254, 254, [50,773,2,51,770,5,52,771,3]],
      [254, 251, 236, [51,97,2,52,97,3,53,98,1]],
      [254, 252, 250, [51,777,2,52,777,2,53,777,2,54,777,2,55,776,3,56,776,3,57,777,2,58,778,1]],
      [255, 255, 255, [51,1014,2,52,1014,2,53,1013,3]],
      [253, 255, 255, [52,892,1,53,892,1]],
      [253, 255, 255, [53,943,1]],
      [253, 255, 255, [53,944,1]],
      [255, 254, 252, [53,48,2]],
      [253, 255, 254, [54,892,1]],
      [254, 252, 253, [53,1016,1,54,1015,2,55,1014,3]],
      [253, 255, 255, [54,46,1]],
      [254, 255, 254, [54,859,1,55,859,1]],
      [253, 255, 255, [54,887,1,55,887,1]],
      [255, 255, 255, [54,951,1,55,951,1]],
      [254, 253, 251, [55,782,3,56,781,3,57,781,2,58,781,1]],
      [255, 255, 255, [55,200,1]],
      [254, 255, 253, [55,46,1,56,45,2,57,45,1]],
      [255, 255, 255, [55,952,1]],
      [254, 255, 255, [56,608,4,57,609,4,58,610,4,59,612,2]],
      [255, 255, 252, [56,708,3,57,707,4]],
      [255, 254, 251, [57,291,1,58,290,3]],
      [255, 253, 249, [57,851,1,58,850,2,59,850,3,60,851,3]],
      [253, 255, 255, [58,808,1]],
      [253, 255, 255, [58,198,2,59,194,6,60,194,5]],
      [253, 255, 253, [59,576,5,60,575,5]],
      [252, 255, 253, [59,46,1,60,45,5,61,45,1,61,48,1]],
      [254, 255, 250, [60,1016,3,61,1016,3]],
      [255, 254, 233, [60,895,1]],
      [255, 255, 255, [61,193,1]],
      [251, 250, 239, [61,94,1,62,94,1]],
      [252, 254, 252, [62,324,3,63,321,5,64,321,5,65,321,3,66,322,1]],
      [253, 255, 255, [62,809,1]],
      [255, 254, 255, [63,1013,3,64,1014,3]],
      [253, 255, 255, [64,1013,1]],
      [253, 255, 255, [64,809,1]],
      [254, 255, 255, [64,509,1,65,508,2,66,508,2,67,508,1,68,508,2,69,508,2,70,508,2,71,508,2,72,508,2,73,508,2,74,508,2,75,508,2,76,508,2,77,508,2,78,508,2,79,508,2,80,508,2,81,509,1,82,509,1,83,509,1,84,509,1,85,509,1]],
      [254, 250, 231, [64,93,1]],
      [254, 251, 227, [64,905,1,65,905,1]],
      [253, 252, 249, [65,1013,5,66,1016,3,67,1016,3]],
      [252, 255, 254, [65,121,1,66,121,1]],
      [253, 255, 255, [68,136,1,69,135,2,70,135,2,71,134,3,72,134,2,73,134,1]],
      [253, 255, 255, [68,935,1]],
      [253, 254, 254, [70,431,1]],
      [253, 255, 255, [70,935,1]],
      [255, 255, 255, [70,430,1]],
      [255, 255, 255, [70,820,1,71,820,1]],
      [253, 255, 255, [71,935,1]],
      [253, 255, 255, [70,954,1]],
      [253, 255, 253, [71,954,1]],
      [253, 255, 255, [72,935,1]],
      [255, 255, 255, [72,820,1,73,820,1]],
      [253, 255, 255, [73,1016,1]],
      [253, 255, 255, [73,150,1]],
      [253, 255, 255, [73,636,1]],
      [255, 255, 255, [73,797,1]],
      [253, 255, 255, [74,138,2,75,136,3]],
      [253, 255, 255, [74,154,1]],
      [253, 255, 255, [74,1013,1,75,1013,1]],
      [253, 255, 255, [74,796,1]],
      [253, 255, 255, [74,155,1]],
      [253, 255, 255, [75,935,1]],
      [254, 255, 255, [76,80,1]],
      [255, 255, 255, [76,81,1]],
      [253, 255, 253, [76,1016,2]],
      [253, 255, 255, [76,935,1]],
      [253, 255, 255, [77,794,1]],
      [253, 255, 255, [78,422,1]],
      [253, 253, 250, [79,422,1,80,421,2,81,420,2,82,420,2]],
      [252, 255, 255, [81,211,1]],
      [252, 255, 255, [82,212,1]],
      [253, 255, 255, [82,935,1,83,935,2,84,935,2,85,935,2,86,935,1,87,935,1,88,934,2,89,934,2,90,934,2,91,934,2,92,934,1]],
      [252, 255, 255, [83,212,1]],
      [255, 255, 251, [82,121,1]],
      [253, 255, 255, [83,673,1]],
      [253, 255, 254, [83,664,3,84,663,2,85,663,1]],
      [253, 255, 255, [83,674,2]],
      [255, 254, 255, [83,1015,2,84,1013,4,85,1013,4]],
      [253, 255, 255, [85,211,1]],
      [253, 255, 255, [85,659,1]],
      [255, 255, 255, [85,679,1,86,679,2]],
      [253, 255, 255, [86,659,1]],
      [255, 255, 255, [86,115,1]],
      [255, 252, 250, [86,1013,2,87,1013,4,88,1014,3]],
      [253, 254, 253, [87,123,1,88,122,2,89,122,2,90,122,2,91,122,2,92,122,1,93,121,2,94,121,2,95,121,2,96,121,2,97,121,2,98,121,2,99,121,2,100,121,2,101,121,2,102,121,2,103,121,2,104,121,2,105,121,2,106,122,1,107,122,2,108,122,2,109,122,2,110,122,2,111,122,2,112,122,1]],
      [253, 255, 255, [87,211,1,88,211,1]],
      [255, 255, 255, [87,9,1]],
      [252, 255, 254, [87,116,2]],
      [253, 255, 255, [89,199,3]],
      [250, 248, 247, [89,709,1]],
      [254, 254, 253, [90,529,1,91,528,3,92,528,3,93,528,2]],
      [253, 255, 255, [90,189,1]],
      [255, 255, 253, [91,188,1]],
      [255, 254, 250, [92,1017,2]],
      [253, 255, 255, [93,934,1]],
      [254, 254, 251, [94,374,5,95,373,5,96,373,3]],
      [254, 255, 255, [94,775,4,95,774,5,96,774,2,97,774,2,98,774,2,99,774,2,100,774,2,101,774,2,102,774,2,103,774,2,104,774,2,105,774,2,106,774,2,107,774,2,108,774,2,109,768,2,109,775,2,110,768,3,110,774,2,111,768,8,112,770,4]],
      [253, 255, 255, [94,934,1]],
      [253, 255, 255, [96,934,1]],
      [254, 254, 254, [96,744,1,97,744,2]],
      [255, 252, 249, [97,413,1]],
      [250, 251, 248, [98,68,1]],
      [255, 254, 254, [98,743,1,99,743,1]],
      [255, 253, 250, [99,413,1]],
      [253, 255, 255, [99,1017,1]],
      [255, 250, 240, [99,414,1,100,413,1]],
      [254, 255, 252, [99,375,2,100,374,5,101,373,2,101,377,2]],
      [255, 254, 250, [100,742,2]],
      [254, 254, 254, [101,1010,1]],
      [255, 253, 251, [102,1015,2,103,1015,2]],
      [245, 235, 221, [102,414,2,103,413,3]],
      [253, 255, 255, [103,778,1]],
      [255, 255, 255, [103,993,5,104,994,2]],
      [255, 255, 254, [104,316,2,105,307,11,106,304,13,107,304,4]],
      [253, 255, 255, [104,944,1,105,945,2]],
      [255, 251, 247, [105,416,1,106,415,2]],
      [255, 255, 255, [106,374,1]],
      [254, 255, 254, [106,778,1,107,778,1,108,778,1,109,778,1,110,778,1,111,778,1,112,777,2,113,777,2,114,777,2,115,777,2,116,777,2,117,777,1]],
      [253, 255, 254, [106,1010,1,107,1010,2]],
      [255, 255, 255, [107,374,1]],
      [255, 250, 247, [106,417,1,107,417,1]],
      [255, 255, 255, [108,988,2,109,988,2,110,988,2,111,988,2,112,988,2,113,988,2,114,989,1]],
      [255, 255, 255, [109,373,1]],
      [255, 255, 254, [110,999,1,111,998,2,112,998,2,113,998,2,114,998,2,115,998,2,116,998,2,117,998,2,118,998,2,119,998,2,120,998,2,121,997,3,122,997,2,123,997,2,124,997,2,125,997,2,126,998,1]],
      [255, 255, 255, [114,582,2,115,582,1]],
      [255, 255, 253, [114,584,3]],
      [255, 255, 255, [114,580,2,115,580,2]],
      [244, 242, 240, [114,1015,2,115,1014,3,116,1014,3,117,1014,3,118,1014,1]],
      [253, 255, 255, [115,688,1]],
      [255, 255, 255, [115,588,2]],
      [245, 246, 243, [116,414,2,117,414,2]],
      [255, 255, 253, [116,590,2]],
      [255, 255, 255, [116,593,1]],
      [255, 255, 255, [116,592,1]],
      [255, 255, 255, [116,596,2]],
      [255, 255, 255, [117,373,1,118,373,1,119,373,1]],
      [253, 255, 253, [118,777,1]],
      [253, 255, 255, [118,304,1,119,304,1,120,304,1]],
      [248, 244, 229, [118,1015,2,119,1015,3,120,1015,2,121,1015,2]],
      [253, 255, 255, [119,787,1]],
      [252, 255, 250, [120,787,1]],
      [255, 255, 255, [120,374,1,121,374,1]],
      [253, 255, 254, [122,777,1,123,777,1,124,777,1,125,777,1,126,777,1,127,777,1,128,777,1,129,777,1,130,777,1,131,777,1,132,777,1,133,776,2,134,776,2,135,776,1,136,776,1,137,776,2,138,776,2,139,776,2,140,776,2,141,776,2,142,776,2,143,776,2,144,776,1]],
      [253, 255, 255, [123,60,1]],
      [255, 254, 252, [123,991,1,124,991,1,125,990,2,126,990,2,127,990,2,128,990,2,129,990,3,130,990,6,131,990,3,132,990,2]],
      [253, 255, 255, [124,60,1]],
      [255, 255, 255, [124,294,1]],
      [255, 255, 253, [124,1018,1]],
      [253, 255, 255, [125,850,1]],
      [255, 255, 255, [125,155,1]],
      [255, 255, 255, [125,294,1,126,294,1,127,294,1,128,294,1,129,294,2,130,294,2,131,294,2,132,295,1,133,295,1]],
      [252, 255, 253, [125,424,2]],
      [254, 255, 255, [129,59,1]],
      [255, 255, 255, [130,59,1]],
      [254, 250, 242, [130,863,1]],
      [254, 255, 251, [130,1009,3,131,1008,5,131,1014,3,132,1007,10,133,1007,3,133,1012,6,134,1007,7,134,1015,4,135,1008,6,135,1017,2]],
      [253, 255, 255, [130,509,1]],
      [253, 255, 255, [130,563,1,131,563,1]],
      [255, 255, 255, [131,59,1]],
      [255, 252, 251, [131,863,1,132,864,1,133,864,1,134,864,2]],
      [255, 255, 255, [131,374,1]],
      [255, 255, 255, [131,373,1,132,373,1,133,373,1,134,373,1,135,373,1,136,373,1,137,373,1,138,373,1,139,373,1,140,373,1,141,373,1,142,373,2,143,373,2,144,373,2,145,373,2,146,373,2,147,374,2,148,374,2,149,374,2,150,374,2,151,374,2,152,374,2,153,374,2,154,374,2,155,374,2,156,374,2]],
      [253, 255, 255, [131,788,1]],
      [255, 255, 255, [132,431,1]],
      [253, 255, 255, [132,789,1]],
      [252, 255, 255, [132,509,1]],
      [253, 255, 255, [132,563,1]],
      [251, 253, 253, [132,425,2]],
      [253, 255, 255, [132,432,1,133,432,1,134,431,2,135,431,1,136,431,2,137,431,2,138,431,1,139,431,1,140,430,2,141,430,1,142,430,1,143,430,1]],
      [253, 255, 255, [133,563,1]],
      [253, 255, 255, [134,60,1]],
      [255, 255, 255, [134,295,1,135,295,1]],
      [253, 255, 255, [134,563,1]],
      [255, 255, 255, [135,563,1]],
      [255, 247, 236, [135,865,1]],
      [251, 248, 247, [135,27,3,136,21,9,137,21,4,138,20,2,139,21,1,140,21,2,141,20,3,142,19,3,143,18,3,144,18,2,145,17,3,146,17,3,147,17,2,148,16,2,149,12,6,150,9,7,151,9,4,152,8,3,153,7,3,154,7,2]],
      [253, 255, 255, [136,562,2,137,562,2]],
      [252, 252, 251, [136,1016,2,137,1017,2]],
      [255, 254, 247, [136,865,1]],
      [255, 255, 255, [136,295,1,137,295,1]],
      [249, 243, 240, [137,865,1]],
      [250, 251, 237, [137,62,1,138,62,1]],
      [255, 255, 255, [138,563,1]],
      [255, 255, 255, [139,209,1]],
      [255, 255, 253, [139,295,1]],
      [254, 255, 255, [139,563,2,140,563,1,141,563,1]],
      [253, 255, 255, [139,689,1]],
      [255, 252, 237, [140,61,2]],
      [255, 255, 255, [140,209,1]],
      [240, 221, 212, [141,867,1]],
      [253, 255, 255, [142,563,1]],
      [253, 255, 253, [142,695,2]],
      [254, 255, 254, [142,1013,4,143,1013,4,144,1014,3,145,1014,3]],
      [253, 255, 255, [143,563,1]],
      [253, 255, 255, [143,493,1]],
      [253, 255, 255, [144,562,2,145,562,2,146,562,2,147,562,2]],
      [253, 255, 255, [144,492,1,145,492,1]],
      [254, 255, 254, [145,423,1,146,423,2,147,423,2,148,423,2,149,423,2,150,423,2,151,423,2,152,423,2,153,423,2,154,423,2,155,423,3,156,423,3,157,423,3,158,423,3,159,423,3,160,423,3,161,423,3,162,423,3,163,423,3,164,423,2,165,423,2,166,423,1]],
      [254, 255, 254, [145,776,1,146,776,1,147,775,2,148,775,1,149,775,1]],
      [254, 253, 226, [147,64,1]],
      [241, 224, 214, [147,870,1]],
      [253, 255, 253, [147,1017,2]],
      [253, 255, 255, [147,247,1,148,247,2,149,248,2,150,248,2,151,248,2,152,248,2,153,248,2,154,248,2,155,248,1]],
      [253, 255, 255, [147,430,1,148,430,2,149,430,2,150,430,1,151,430,2,152,430,2,153,430,2]],
      [253, 255, 253, [148,562,1,149,562,1]],
      [245, 237, 231, [149,870,1]],
      [252, 254, 252, [149,1017,2]],
      [253, 255, 254, [150,775,1]],
      [253, 255, 253, [150,562,1]],
      [254, 255, 254, [150,607,1,151,607,2,152,607,2,153,607,2,154,607,2,155,607,1,156,607,1]],
      [252, 255, 254, [151,562,1,152,562,1,153,562,2,154,562,2,155,562,2,156,563,2,157,563,2,158,563,2,159,563,1,160,563,1,161,563,1]],
      [252, 248, 227, [151,62,2]],
      [252, 255, 254, [151,492,1]],
      [253, 254, 253, [152,775,2,153,775,2,154,775,2,155,775,3,156,775,3,157,775,2,158,775,2,159,775,3,160,776,2,161,776,3,162,777,2]],
      [253, 255, 255, [152,736,1,153,735,2,154,735,1]],
      [255, 255, 255, [152,303,1,153,303,1]],
      [254, 248, 244, [152,871,1]],
      [255, 255, 251, [153,1014,3,154,1014,3]],
      [252, 255, 248, [153,51,1]],
      [252, 255, 248, [154,50,1]],
      [253, 255, 255, [154,430,1,155,430,2,156,430,2,157,430,1]],
      [255, 255, 252, [154,304,1,155,304,1]],
      [255, 255, 255, [155,735,1,156,734,2,157,735,1,158,735,1,159,735,1,160,734,2,161,734,2,162,734,1]],
      [253, 255, 255, [155,872,1]],
      [252, 252, 238, [156,52,2]],
      [255, 255, 255, [156,304,1,157,304,1,158,304,1,159,304,1]],
      [255, 255, 254, [159,1013,1,160,1013,1]],
      [255, 255, 250, [159,1015,2,160,1014,3,161,1014,3,162,1014,2]],
      [254, 255, 254, [159,651,1,160,651,1,161,651,1,162,651,1,163,651,1,164,650,2,165,650,2,166,650,2,167,650,2,168,650,2,169,650,1,170,649,2,171,649,2,172,649,2,173,649,2,174,649,2,175,649,1,176,649,1,177,649,1,178,649,1,179,649,1,180,649,1,181,649,1,182,649,1,183,649,1,184,649,1,185,649,1]],
      [253, 255, 255, [160,430,1,161,430,2,162,430,1,163,430,1,164,430,1]],
      [255, 255, 253, [160,1008,2]],
      [252, 255, 255, [161,379,1,162,379,1,163,379,1]],
      [253, 255, 255, [162,541,1,163,541,1]],
      [255, 255, 255, [162,299,1]],
      [253, 254, 251, [163,1016,3,164,1016,3]],
      [255, 255, 255, [164,708,1]],
      [255, 255, 255, [164,305,1]],
      [255, 255, 255, [165,306,1]],
      [255, 255, 253, [165,1007,1]],
      [251, 253, 253, [165,379,1]],
      [253, 255, 255, [165,541,1]],
      [255, 255, 255, [166,306,1]],
      [255, 255, 255, [167,306,1]],
      [255, 255, 255, [167,307,1]],
      [255, 255, 253, [167,1007,1]],
      [253, 255, 254, [168,1007,1,169,1007,1,170,1007,1,171,1007,1]],
      [252, 255, 255, [169,74,1]],
      [255, 255, 255, [169,1016,1]],
      [253, 255, 255, [169,75,1]],
      [253, 255, 255, [171,377,2]],
      [253, 255, 255, [173,541,1]],
      [255, 255, 255, [173,656,1]],
      [255, 255, 255, [173,709,1]],
      [255, 255, 255, [174,656,1]],
      [254, 254, 252, [174,1016,3,175,1016,3]],
      [255, 254, 251, [174,541,1,175,541,1,176,541,1]],
      [254, 255, 253, [176,543,3,177,543,4]],
      [255, 255, 255, [176,709,1]],
      [255, 253, 252, [177,878,1,178,878,1]],
      [255, 255, 255, [178,709,1]],
      [248, 255, 255, [178,71,1,179,71,1]],
      [254, 254, 251, [179,1015,2,180,1014,3,181,1014,3]],
      [248, 255, 255, [180,71,1]],
      [255, 255, 255, [181,299,1,182,299,1]],
      [240, 246, 244, [181,70,1,182,70,1]],
      [255, 255, 255, [183,299,1]],
      [255, 254, 254, [184,507,2,185,507,2]],
      [253, 255, 255, [184,655,1]],
      [253, 255, 253, [185,655,1]],
      [249, 255, 255, [186,71,1]],
      [254, 255, 255, [186,656,1,187,656,1]],
      [254, 254, 251, [187,1008,1,188,1008,1,189,1008,1,190,1007,3,191,1007,3,192,1007,2,193,1007,2,194,1007,5,195,1008,4,196,1011,2]],
      [236, 237, 236, [188,506,1]],
      [255, 255, 255, [188,656,1,189,656,1,190,656,1,191,656,1]],
      [255, 255, 253, [188,1013,1,189,1013,1,190,1013,3]],
      [255, 255, 247, [188,867,1]],
      [254, 255, 255, [189,509,1,190,509,1,191,509,1,192,509,1,193,509,1,194,509,1,195,509,1]],
      [251, 246, 228, [189,70,2,190,70,2]],
      [253, 255, 255, [189,919,1,190,920,1]],
      [255, 255, 254, [190,868,2,191,868,2,192,868,2,193,868,2,194,868,2,195,868,2,196,868,2,197,869,1]],
      [245, 241, 220, [191,69,3]],
      [255, 255, 253, [192,127,1]],
      [254, 255, 254, [192,393,5,193,392,4,194,392,2,195,392,2,196,392,2,197,392,2,198,393,2,199,393,2,200,393,2,201,393,2,202,393,2]],
      [255, 255, 255, [192,710,1]],
      [255, 255, 254, [192,398,4]],
      [255, 255, 253, [192,402,2,193,402,2]],
      [253, 254, 250, [192,404,3,193,404,2]],
      [255, 254, 252, [192,407,1,193,406,4,194,408,2]],
      [255, 255, 255, [193,127,2,194,127,2,195,128,2,196,128,2,197,128,2,198,128,2,199,128,2,200,128,2,201,128,2,202,128,2,203,128,2,204,128,2,205,128,2,206,128,2,207,128,2,208,128,1]],
      [255, 255, 255, [196,299,1]],
      [252, 255, 254, [197,915,1,198,914,2,199,914,2,200,914,1]],
      [253, 255, 255, [198,657,1]],
      [253, 255, 255, [199,656,1]],
      [253, 255, 255, [199,723,1]],
      [255, 255, 253, [199,732,1,200,732,1,201,732,1]],
      [253, 255, 254, [200,1014,1,201,1014,3,202,1014,3,203,1015,2]],
      [255, 255, 253, [201,731,1]],
      [255, 255, 255, [201,299,1,202,299,1,203,299,1]],
      [255, 255, 253, [202,730,1]],
      [252, 251, 250, [204,1016,3,205,1013,6,206,1013,5,207,1013,1,207,1016,1]],
      [253, 255, 252, [206,147,2,207,147,1]],
      [255, 255, 255, [209,128,2,210,128,2,211,128,2,212,128,2,213,128,2,214,128,2,215,128,1,216,128,1,217,128,1]],
      [255, 255, 255, [209,1013,1]],
      [255, 255, 255, [210,731,3,211,732,3,212,734,1]],
      [254, 255, 255, [213,735,1,214,735,1]],
      [249, 243, 238, [214,31,1]],
      [249, 243, 238, [214,30,1]],
      [254, 255, 254, [215,299,2,216,299,2,217,299,2,218,299,2,219,299,2,220,299,2,221,299,2,222,299,2,223,299,2,224,299,2,225,299,2,226,299,2,227,299,2,228,299,2,229,299,2,230,299,2,231,299,2,232,299,2,233,299,2,234,299,2,235,299,2,236,299,2]],
      [254, 254, 251, [216,289,6,217,292,4,218,294,2,219,293,3,220,293,2,221,293,2,222,293,2,223,293,2,224,293,3,225,294,2,226,294,2,227,294,2,228,294,3,229,295,3,230,296,2,231,297,1,232,297,2,233,297,2,234,297,2]],
      [254, 254, 252, [216,276,10,217,277,3]],
      [251, 255, 255, [216,286,1]],
      [254, 255, 255, [216,736,1,217,736,2,218,736,2,219,736,2,220,736,2,221,736,2,222,737,1,223,737,1,224,737,1,225,737,1,226,736,2,227,736,2,228,736,2,229,736,2,230,737,1,231,737,1,232,737,1,233,737,1]],
      [254, 253, 254, [217,1011,1]],
      [253, 255, 255, [217,1017,2]],
      [219, 218, 216, [217,59,2]],
      [255, 255, 255, [217,729,1]],
      [253, 255, 255, [217,649,1,218,649,1,219,649,1]],
      [231, 231, 232, [218,59,3,219,60,2,220,60,2,221,60,2]],
      [255, 255, 255, [218,729,1]],
      [253, 255, 254, [221,70,2,222,70,2,223,70,2,224,70,2,225,70,3,226,70,2,227,70,2]],
      [176, 173, 177, [222,61,2,223,61,1]],
      [253, 255, 255, [222,650,1,223,650,1]],
      [238, 236, 244, [223,23,1]],
      [254, 255, 255, [224,650,1,225,650,1]],
      [254, 255, 255, [227,650,1,228,650,1]],
      [242, 230, 223, [227,915,1]],
      [254, 255, 253, [231,1014,3,232,1014,3,233,1015,2]],
      [146, 144, 142, [233,966,2]],
      [234, 235, 236, [234,1012,2]],
      [161, 156, 154, [235,966,2]],
      [254, 254, 254, [235,1013,1]],
      [253, 255, 254, [235,1016,2,236,1016,3,237,1016,4]],
      [223, 222, 220, [236,1013,1]],
      [251, 255, 255, [239,934,1,240,933,2,241,932,2,242,932,2]],
      [254, 255, 254, [239,988,1,240,984,2,240,987,2,241,984,5,242,983,5,243,983,2,244,982,3,245,982,3,246,982,2,247,982,2,248,982,2,249,982,1]],
      [252, 255, 253, [240,1013,2,241,1013,2,242,1013,2,243,1013,2,244,1013,2,245,1013,2,246,1013,2,247,1013,2]],
      [185, 176, 176, [241,1010,3,242,1009,4]],
      [253, 255, 254, [244,988,2,245,988,2,246,988,2,247,989,2,248,984,7,249,983,8]],
      [253, 255, 253, [245,916,1]],
      [255, 255, 254, [247,536,4,248,534,7,249,534,3,249,539,2,250,540,1]],
      [253, 255, 255, [247,1009,1]],
      [252, 255, 254, [247,944,1,248,944,1,249,944,1]],
      [253, 255, 255, [248,430,1]],
      [253, 255, 255, [248,821,1,249,821,1]],
      [253, 255, 253, [248,1009,1]],
      [255, 255, 254, [249,429,1,250,429,1,251,429,1]],
      [255, 255, 253, [249,1009,1,250,1009,1]],
      [253, 255, 255, [251,821,1]],
      [253, 255, 255, [251,430,1,252,430,1]],
      [253, 255, 255, [252,821,1]],
      [254, 255, 253, [253,944,2,254,944,2,255,944,1,256,943,2,257,943,2,258,942,3,259,942,2,260,942,2,261,942,2]],
      [255, 255, 253, [253,1016,2,254,1016,2]],
      [253, 255, 255, [253,821,1]],
      [253, 255, 255, [254,821,1,255,821,1]],
      [255, 255, 254, [255,129,2,256,129,2,257,129,2,258,129,2,259,129,2]],
      [255, 255, 255, [256,474,1]],
      [253, 255, 255, [257,471,2]],
      [253, 255, 255, [257,1014,2,258,1014,2,259,1014,2,260,1014,2]],
      [253, 255, 255, [258,822,1]],
      [255, 255, 255, [260,526,1]],
      [255, 255, 255, [261,525,1]],
      [255, 255, 255, [262,525,1]],
      [251, 253, 252, [262,953,2,263,953,2,264,953,2]],
      [254, 252, 249, [266,517,2,267,515,5,268,515,6,269,519,2]],
      [255, 255, 255, [269,305,1]],
      [254, 255, 254, [269,1010,3,270,1010,1]],
      [255, 250, 243, [269,1013,1,270,1013,1,270,1015,2,271,1014,4,272,1016,1]],
      [251, 252, 252, [270,1017,3,271,1018,2]],
      [255, 255, 253, [270,305,1]],
      [255, 255, 254, [272,632,4,273,633,4,274,634,3,275,636,2]],
      [255, 255, 255, [273,848,1]],
      [253, 255, 254, [273,24,2,274,24,1]],
      [254, 253, 247, [274,1014,3,275,1015,2,276,1014,3]],
      [255, 255, 255, [274,1009,1]],
      [253, 255, 250, [275,15,2,276,15,2,277,15,1]],
      [255, 255, 252, [276,1009,2,277,1009,2]],
      [253, 255, 255, [279,56,1]],
      [254, 254, 252, [280,1017,1]],
      [255, 255, 255, [281,1017,1]],
      [252, 253, 250, [281,1018,1]],
      [254, 255, 255, [281,56,1,282,56,1]],
      [253, 255, 253, [282,1014,1,283,1014,1]],
      [255, 255, 253, [282,1015,2,283,1015,2,284,1015,2]],
      [252, 255, 253, [286,1010,1]],
      [255, 255, 255, [287,1010,1]],
      [254, 255, 255, [291,1010,1,292,1011,1]],
      [253, 255, 255, [294,432,1,295,432,1]],
      [253, 255, 255, [296,432,1]],
      [255, 254, 249, [296,1015,4,297,1016,3]],
      [253, 255, 255, [298,1014,1]],
      [254, 255, 252, [298,1015,5,299,1014,6,300,1014,2]],
      [254, 255, 252, [300,429,2,301,429,2,302,429,2,303,429,2,304,429,2,305,429,2,306,429,4,307,429,4]],
      [255, 255, 255, [300,848,1]],
      [255, 255, 255, [301,849,1,302,849,1,303,849,1]],
      [255, 243, 232, [304,331,1]],
      [255, 255, 255, [304,849,1,305,849,1,306,849,1,307,849,1]],
      [253, 255, 255, [305,822,1,306,822,2,307,822,2,308,822,1]],
      [252, 255, 252, [306,1014,1,307,1014,1]],
      [237, 237, 237, [307,1015,2]],
      [254, 255, 253, [308,1011,2,309,1011,1]],
      [255, 254, 249, [310,1011,1,311,1011,2,312,1011,4,313,1011,3,314,1011,2]],
      [255, 255, 253, [311,1018,2,312,1016,3,313,1016,3,314,1017,2]],
      [255, 255, 255, [313,849,1]],
      [254, 254, 252, [314,319,1,315,319,1]],
      [252, 255, 255, [315,56,1]],
      [253, 255, 255, [316,56,1]],
      [253, 255, 253, [317,304,1]],
      [253, 255, 255, [317,56,1]],
      [253, 255, 255, [318,57,1]],
      [253, 255, 255, [319,57,1]],
      [251, 255, 251, [320,316,2]],
      [252, 255, 252, [321,315,1]],
      [253, 254, 254, [321,314,1]],
      [253, 255, 255, [322,58,1]],
      [254, 253, 250, [327,1014,6,328,1014,6]],
      [253, 255, 255, [329,1014,1]],
      [253, 255, 254, [332,822,1,333,822,2,334,823,1]],
      [253, 255, 255, [333,1017,1]],
      [253, 255, 255, [334,1018,1]],
      [254, 255, 255, [334,1010,1,335,1009,2]],
      [254, 255, 254, [335,969,2,336,967,4,337,965,5,338,964,4]],
      [253, 255, 255, [336,823,1,337,823,1,338,823,1,339,823,1,340,823,1,341,823,1]],
      [255, 255, 255, [336,849,1,337,849,1]],
      [255, 255, 248, [336,1015,2,337,1015,3,338,1015,2]],
      [252, 255, 255, [337,55,1]],
      [255, 255, 255, [337,973,1,338,972,2,339,972,2,340,972,2,341,972,2,342,972,2]],
      [253, 255, 253, [338,54,2]],
      [248, 248, 248, [338,1017,1,339,1016,4]],
      [253, 255, 255, [342,823,1]],
      [254, 254, 252, [342,1010,1,343,1009,2,344,1009,3,345,1009,3,346,1009,2,347,1009,2,348,1009,2]],
      [254, 255, 254, [343,1006,1,344,1006,1,345,1006,1,346,1006,2,347,1006,2,348,1006,2,349,1006,2,350,1006,2,351,1006,2,352,1006,2,353,1006,2,354,1006,2,355,1006,2,356,1006,2,357,1006,2,358,1006,2,359,1006,2,360,1006,2,361,1006,2,362,1005,3,363,1005,3,364,1005,3,365,1006,2,366,1006,2,367,1006,3,367,1013,2,368,1006,9,369,1008,7,370,1008,2]],
      [255, 255, 255, [347,848,1]],
      [254, 255, 255, [347,972,2,348,971,3,349,970,3,350,970,2]],
      [253, 255, 255, [348,823,1,349,823,2]],
      [254, 255, 253, [350,848,1,351,847,2,352,847,1,353,847,1]],
      [253, 255, 255, [350,824,1]],
      [253, 255, 255, [351,824,1]],
      [253, 255, 255, [352,1019,1]],
      [255, 254, 255, [353,1016,2,354,1016,3,355,1017,1]],
      [255, 255, 253, [354,1014,1,355,1013,2,356,1013,2]],
      [255, 254, 251, [360,1016,1,361,1015,2,362,1015,2]],
      [253, 253, 254, [366,1015,1]],
      [252, 251, 252, [366,1017,2,367,1017,3,368,1017,3]],
      [254, 255, 253, [370,1015,2,371,1015,1]],
      [254, 255, 254, [374,1016,2,375,1016,3]],
      [254, 254, 252, [378,1010,4,379,1010,5,380,1010,2,381,1010,2,382,1010,2,383,1010,2,384,1011,4,385,1011,4,386,1013,2]],
      [255, 255, 254, [381,1015,2,382,1015,2,383,1015,2]],
      [246, 242, 243, [391,1014,2,392,1014,2,393,1014,1]],
      [251, 255, 252, [391,1016,1,392,1016,1]],
      [252, 255, 254, [393,1016,1]],
      [252, 255, 253, [400,515,1]],
      [254, 254, 253, [400,1018,1,401,1017,3]],
      [255, 252, 251, [405,1016,3,406,1015,5,407,1017,1]],
      [254, 255, 255, [405,516,1,406,516,1,407,516,1,408,516,1,409,516,1,410,516,1,411,516,1,412,516,1,413,516,1,414,516,1]],
      [253, 252, 250, [406,1012,1,407,1012,1,408,1011,2,409,1010,3,410,1010,3,411,1010,3,412,1010,3,413,1010,3,414,1011,4,415,1011,4,416,1012,3]],
      [249, 247, 245, [408,1015,4,409,1013,4,410,1013,3,411,1013,2,412,1013,2]],
      [241, 240, 240, [413,1014,3,414,1015,2]],
      [255, 250, 242, [421,560,2,422,560,1]],
      [253, 255, 255, [422,1019,1]],
      [251, 254, 252, [423,1016,3,424,1016,2]],
      [255, 255, 255, [426,1012,1]],
      [253, 254, 254, [426,1013,2,427,1013,2,428,1013,2,429,1013,2,430,1013,2,431,1013,2,432,1013,2,433,1013,2,434,1013,2,435,1013,2,436,1013,2,437,1013,2,438,1013,2,439,1013,2,440,1010,5,441,1012,5,442,1014,3]],
      [235, 241, 244, [427,1011,1,428,1010,2,429,1010,2]],
      [247, 245, 244, [427,20,1]],
      [242, 244, 245, [432,1010,2]],
      [255, 255, 249, [433,22,1]],
      [254, 254, 251, [436,868,1,437,867,2,438,867,2,439,867,3,440,867,3,441,867,3,442,868,2,443,868,2,444,869,1,445,869,1,446,869,1,447,869,1]],
      [253, 255, 253, [437,875,1]],
      [252, 255, 254, [437,883,2,438,883,2,439,884,2,440,885,1]],
      [253, 254, 253, [437,1016,4,438,1016,3,439,1016,2]],
      [253, 255, 255, [437,879,1,438,876,4,439,877,2]],
      [255, 255, 253, [437,946,2,438,942,7,439,942,5]],
      [253, 253, 252, [438,949,7,439,949,7]],
      [253, 255, 255, [439,960,1]],
      [255, 253, 246, [439,302,3,440,302,4,441,303,3]],
      [254, 255, 252, [441,885,2,442,884,3,443,884,2,444,884,2,445,884,2,446,885,1,447,885,1]],
      [255, 255, 255, [441,27,1]],
      [255, 255, 247, [443,1017,2,444,1016,3]],
      [253, 255, 255, [444,29,1,445,29,1,446,29,1]],
      [253, 255, 255, [445,942,1]],
      [253, 255, 255, [445,941,1]],
      [255, 255, 253, [446,1004,1]],
      [255, 255, 255, [446,958,2]],
      [253, 255, 254, [446,1014,2,447,1014,2,448,1014,2,449,1014,2]],
      [255, 255, 255, [448,869,1]],
      [255, 255, 255, [449,1004,1]],
      [254, 254, 251, [451,1014,3,452,1014,3,453,1014,3]],
      [254, 255, 252, [451,303,3,452,302,4,453,302,1]],
      [253, 255, 251, [454,1016,2,455,1016,3,456,1016,4]],
      [255, 255, 255, [454,867,1,455,867,1,456,866,2,457,866,1,458,866,1]],
      [255, 255, 255, [454,1004,1,455,1004,1]],
      [253, 255, 255, [457,903,5]],
      [254, 255, 254, [457,902,1,458,902,2,459,902,2,460,902,2,461,901,3,462,901,2,463,901,2,464,901,1]],
      [253, 255, 255, [458,886,2,459,885,2,460,884,3,461,884,2,462,870,5,462,879,8,463,870,17,464,875,4,464,883,4]],
      [254, 255, 251, [458,906,3,459,905,3,460,905,3,461,905,2,462,905,3,463,906,2,464,906,2,465,906,1]],
      [255, 254, 255, [458,1014,2,459,1014,3,460,1014,3,461,1014,3,462,1014,4,463,1016,2,464,1016,2]],
      [242, 239, 238, [461,1004,1,462,1004,1,463,1004,1,464,1004,1]],
      [255, 254, 255, [461,1019,1,462,1018,2]],
      [255, 255, 255, [465,1004,1]],
      [255, 255, 253, [466,1016,2,467,1017,1]],
      [254, 252, 252, [467,1018,1,468,1017,1]],
      [255, 255, 250, [478,996,1]],
      [253, 255, 255, [479,991,1]],
      [255, 254, 254, [479,1004,1]],
      [255, 254, 255, [480,1004,1]],
      [255, 255, 247, [480,1015,2,481,1015,2,482,1015,2,483,1015,2]],
      [250, 250, 243, [485,1015,2,486,1015,2,487,1015,2,488,1016,1]],
      [253, 255, 255, [488,991,2,489,991,2]],
      [253, 255, 255, [488,1004,1]],
      [253, 255, 255, [490,1004,1]],
      [254, 253, 251, [490,996,1,491,996,2,492,995,3,493,995,3,494,996,1,495,996,2,496,996,2,497,996,2,498,997,1]],
      [253, 255, 255, [494,1004,1]],
      [255, 255, 253, [495,1017,3,496,1017,3]],
      [254, 255, 254, [496,1014,2,497,1014,2,498,1014,3,499,1015,2]],
      [200, 197, 198, [503,1009,1,504,1009,1]],
      [250, 231, 221, [504,151,1]],
      [254, 254, 254, [504,1016,3,505,1016,3]],
      [254, 255, 254, [505,1013,2,506,1013,2,507,1012,3,508,1011,4,509,1012,3,510,1013,1]],
      [251, 251, 249, [506,1018,1,507,1017,2]],
      [255, 255, 255, [509,986,1,510,986,1,511,986,1,512,986,1,513,986,2,514,986,2,515,986,1,516,985,2,517,984,2,518,984,2]],
      [251, 242, 233, [510,145,2,511,145,2]],
      [248, 231, 225, [520,918,1]],
      [254, 255, 252, [521,918,1,522,918,1,523,918,1,524,918,2,525,919,1]],
      [254, 255, 254, [521,1013,2,522,1013,2,523,1013,2,524,1013,2,525,1013,2,526,1012,3,527,1011,4]],
      [214, 211, 217, [522,1011,2,523,1010,3,524,1011,2]],
      [253, 255, 255, [524,997,1,525,997,1,526,997,1,527,997,1,528,996,2,529,996,1]],
      [254, 253, 254, [524,1017,2,525,1017,2,526,1017,2]],
      [252, 255, 254, [525,1006,1]],
      [232, 221, 215, [527,1006,1,528,1006,1]],
      [254, 254, 253, [530,996,1,531,995,2,532,995,2,533,995,2,534,995,2,535,995,2,536,995,2,537,995,2,538,993,4,539,992,5,540,992,2,541,992,2]],
      [254, 254, 254, [534,1016,3,535,1016,4,536,1016,3]],
      [247, 250, 248, [539,1006,3,540,1006,3]],
      [250, 253, 250, [541,1011,1,542,1011,1]],
      [255, 254, 255, [541,996,1,542,996,1]],
      [252, 255, 253, [541,998,1]],
      [253, 255, 255, [543,1016,3,544,1016,4,545,1018,2]],
      [249, 249, 249, [548,1015,2,549,1016,1]],
      [253, 255, 255, [548,532,1]],
      [253, 255, 255, [550,1004,1]],
      [255, 255, 255, [551,1004,1]],
      [255, 255, 255, [551,1005,1]],
      [218, 216, 217, [552,569,1]],
      [255, 255, 255, [553,1005,1]],
      [218, 218, 218, [553,569,1]],
      [196, 198, 200, [554,570,1]],
      [253, 255, 255, [554,1017,1]],
      [255, 255, 249, [557,1015,2,558,1015,2,559,1015,2]],
      [255, 255, 250, [560,1015,2,561,1014,3]],
      [254, 253, 255, [561,931,2]],
      [255, 254, 247, [561,1017,3,562,1018,2]],
      [253, 254, 254, [561,887,3,562,886,7,563,885,4]],
      [253, 254, 253, [562,901,8,563,901,8,564,902,1]],
      [253, 255, 255, [563,936,1]],
      [248, 246, 245, [563,576,1]],
      [255, 254, 252, [564,927,1]],
      [252, 254, 253, [564,1017,3,565,1017,3]],
      [252, 251, 252, [565,927,1,566,927,1]],
      [253, 255, 255, [566,936,1,567,936,1]],
      [254, 255, 252, [567,902,1,568,901,2,569,901,2,570,901,2,571,901,2,572,901,2,573,901,2,574,901,2,575,900,3,576,900,1]],
      [254, 250, 233, [567,922,1]],
      [255, 255, 255, [568,997,1]],
      [254, 254, 252, [568,1017,1,569,1016,3,570,1016,2,571,1016,2,572,1017,1]],
      [253, 255, 255, [571,936,1,572,936,2,573,937,1,574,937,1,575,936,2,576,936,1]],
      [255, 255, 255, [572,997,1,573,997,1]],
      [255, 255, 253, [572,560,1]],
      [255, 255, 254, [574,1013,2,575,1013,2,576,1013,3,577,1014,5,578,1014,4]],
      [249, 255, 254, [575,928,1]],
      [253, 255, 255, [577,1011,1]],
      [253, 255, 254, [577,1010,1,578,1010,1,579,1009,2,580,1009,1]],
      [253, 255, 253, [578,560,1]],
      [254, 255, 253, [579,1017,2]],
      [255, 255, 253, [580,1018,1]],
      [248, 251, 251, [580,1014,2,581,1009,7,582,1009,6]],
      [252, 255, 252, [581,915,1,582,915,2,583,915,2]],
      [239, 238, 234, [583,1014,6,584,1014,6,585,1014,3,586,1016,1]],
      [255, 255, 249, [584,915,2]],
      [252, 255, 255, [585,560,1,586,560,1]],
      [253, 255, 254, [585,915,2,586,915,2,587,915,2,588,915,2,589,915,2,590,915,2,591,915,2,592,914,2,593,914,2,594,914,2,595,915,1,596,915,1]],
      [251, 254, 250, [587,1017,2,588,1017,2,589,1017,1]],
      [255, 253, 252, [592,1016,3]],
      [253, 255, 255, [592,996,1,593,996,1]],
      [253, 253, 251, [593,585,1]],
      [255, 253, 249, [593,1014,3,594,1014,3,595,1014,3]],
      [253, 255, 255, [593,564,1]],
      [253, 255, 255, [594,564,1,595,564,1,596,564,1,597,564,1,598,564,1,599,564,1]],
      [253, 255, 255, [597,915,1,598,915,2,599,915,2,600,915,2,601,915,2,602,915,2]],
      [253, 255, 253, [599,889,2,600,889,1]],
      [255, 255, 254, [601,1014,1]],
      [254, 255, 255, [602,893,1,603,893,1,604,892,2,605,892,2,606,891,2,607,891,2,608,891,2]],
      [254, 254, 253, [604,1009,4,605,1009,5,606,1009,1,606,1011,4,607,1009,1,607,1013,2,608,1009,1,608,1013,2,609,1013,2,610,1013,2,611,1013,2,612,1013,2,613,1014,1]],
      [253, 255, 255, [606,502,1]],
      [252, 252, 249, [607,276,1]],
      [251, 253, 255, [608,588,1]],
      [255, 255, 255, [608,883,2]],
      [255, 249, 249, [609,590,1]],
      [254, 255, 255, [609,1009,1,610,1009,1,611,1009,2,612,1010,1]],
      [254, 255, 254, [612,891,1,613,891,1,614,890,2,615,890,3,616,891,2,617,891,2,618,892,1,619,892,1,620,892,1,621,892,1]],
      [254, 255, 255, [612,1016,2,613,1016,4,614,1016,4]],
      [255, 254, 232, [613,733,1,614,733,2,615,734,1]],
      [255, 249, 236, [613,736,1,614,736,1]],
      [255, 249, 236, [614,737,1]],
      [254, 255, 254, [615,1010,1,616,1010,1,617,1010,1,618,1010,1,619,1010,2,620,1010,4,621,1010,4]],
      [254, 253, 248, [615,1015,2,616,1015,3,617,1015,3]],
      [253, 253, 252, [618,1017,2]],
      [253, 255, 255, [619,580,1]],
      [253, 255, 255, [620,1017,2]],
      [253, 255, 255, [620,1015,2]],
      [255, 255, 255, [623,893,1]],
      [252, 254, 251, [624,1014,1,625,1014,3,626,1014,4,627,1014,3,628,1014,2]],
      [255, 250, 245, [625,584,1]],
      [253, 255, 254, [628,1016,3,629,1016,3]],
      [250, 252, 255, [630,258,1,631,258,1]],
      [255, 253, 235, [630,902,2,631,902,2,632,902,1]],
      [254, 254, 252, [630,1015,2,631,1014,3,632,1014,3,633,1014,3]],
      [230, 224, 217, [633,213,1,634,213,2]],
      [253, 255, 253, [633,589,1]],
      [179, 173, 159, [633,212,1,634,212,1,635,212,1]],
      [253, 251, 247, [634,216,1]],
      [253, 255, 255, [635,1005,1]],
      [255, 255, 255, [636,1005,1]],
      [255, 255, 246, [636,199,1]],
      [252, 255, 250, [637,908,1]],
      [252, 254, 249, [638,908,2,639,908,2,640,907,3,641,906,2]],
      [253, 255, 255, [641,801,1]],
      [251, 254, 254, [641,771,1,642,771,1]],
      [254, 255, 253, [642,844,1,643,844,2,643,848,3,644,844,7,645,845,4]],
      [255, 254, 255, [642,1017,2,643,1017,2]],
      [254, 254, 249, [643,839,1,644,839,2,645,839,3,646,839,3,647,839,3,648,839,2,649,839,2,650,839,2,651,839,3,652,840,2,653,841,1]],
      [255, 255, 255, [645,808,1]],
      [250, 250, 250, [645,1014,4,646,1014,4,647,1015,3,648,1017,2]],
      [255, 255, 255, [648,798,2]],
      [253, 254, 251, [650,1016,3,651,1016,4,652,1018,2]],
      [253, 254, 254, [650,796,1,651,796,2,652,796,2,653,795,3,654,796,1,655,796,1,656,796,2,657,796,2,658,796,2]],
      [253, 255, 255, [652,788,1]],
      [253, 255, 255, [653,788,1]],
      [253, 255, 255, [654,788,2,655,788,2,656,788,1,657,788,1]],
      [254, 253, 252, [656,1017,2,657,1017,2]],
      [253, 255, 255, [658,788,2,659,789,1]],
      [253, 253, 249, [664,1015,2,665,1015,4,666,1016,2]],
      [255, 242, 230, [666,756,1]],
      [252, 252, 249, [666,1011,1]],
      [254, 253, 254, [668,1017,2,669,1016,4,670,1016,4]],
      [255, 255, 255, [671,753,1]],
      [254, 255, 253, [672,1016,4,673,1016,4,674,1018,1]],
      [254, 254, 253, [677,870,2,678,871,1,679,871,2,680,871,2,681,871,2]],
      [255, 254, 252, [684,1018,3,685,1018,3]],
      [244, 246, 244, [688,1015,2,689,1015,2,690,1015,2]],
      [253, 255, 255, [689,1018,1,689,1020,1,690,1018,3]],
      [253, 255, 255, [694,956,1]],
      [253, 255, 255, [694,955,1]],
      [255, 250, 239, [694,961,2,695,961,3,696,963,1]],
      [196, 195, 200, [694,1014,2,695,1014,2,696,1012,3,697,1012,1]],
      [255, 252, 245, [695,1018,3,696,1018,3]],
      [255, 255, 255, [696,936,1]],
      [253, 255, 255, [696,949,1]],
      [253, 255, 255, [696,939,2,697,940,2]],
      [249, 255, 255, [696,992,1,697,992,1]],
      [252, 255, 252, [697,1010,1]],
      [255, 255, 255, [697,767,1]],
      [253, 255, 255, [697,942,1]],
      [253, 255, 253, [697,1014,1,698,1013,2,699,1013,2,700,1013,2,701,1013,2,702,1013,2,703,1013,2]],
      [253, 255, 253, [698,1016,2]],
      [250, 249, 232, [698,963,1,699,963,1,700,963,2]],
      [255, 251, 248, [700,759,2,701,759,2,702,759,1]],
      [255, 255, 252, [700,1018,1,701,1016,3,702,1017,2,703,1017,2,704,1017,2]],
      [255, 250, 227, [701,951,1]],
      [255, 253, 252, [702,916,1]],
      [255, 250, 227, [702,952,1]],
      [252, 255, 252, [702,981,1]],
      [241, 240, 243, [702,1010,2,703,1010,2,704,1010,3,705,1011,2,706,1011,3,707,1011,4,708,1013,1]],
      [255, 255, 253, [703,916,1]],
      [255, 255, 253, [703,939,1]],
      [255, 255, 253, [703,915,1]],
      [218, 211, 202, [703,925,1,704,925,1]],
      [255, 252, 235, [703,963,1,704,963,1]],
      [253, 255, 253, [704,966,2]],
      [255, 255, 237, [704,961,2,705,961,1]],
      [255, 255, 255, [704,965,1,705,965,1]],
      [254, 255, 254, [705,696,1,706,688,2,706,693,6,707,686,11,708,685,2,708,690,2]],
      [249, 251, 249, [706,1018,3,707,1018,3]],
      [253, 253, 249, [707,992,3,708,992,3]],
      [255, 255, 253, [707,991,1]],
      [255, 255, 253, [708,989,2]],
      [192, 178, 177, [708,995,2,709,995,2]],
      [255, 255, 255, [709,989,1]],
      [255, 255, 255, [709,987,1]],
      [236, 239, 245, [710,1005,1,711,1006,1]],
      [254, 255, 254, [710,1014,2,711,1014,3,712,1014,3,713,1014,3]],
      [255, 255, 255, [711,985,1]],
      [255, 255, 255, [712,985,1]],
      [254, 253, 255, [712,1018,3]],
      [251, 255, 254, [713,977,1]],
      [251, 255, 254, [713,978,1]],
      [255, 255, 255, [713,985,1,714,985,1]],
      [255, 255, 255, [715,985,1]],
      [255, 254, 252, [715,1016,3,716,1016,3,717,1016,3]],
      [214, 213, 218, [719,1005,1]],
      [253, 253, 252, [719,1016,3,720,1016,3,721,1017,2,722,1017,1]],
      [255, 255, 253, [720,1009,1]],
      [252, 255, 250, [723,958,1]],
      [204, 196, 201, [723,1006,1]],
      [219, 214, 219, [725,1005,2,726,1005,2]],
      [254, 253, 248, [725,1016,3,726,1016,3,727,1016,3,728,1017,2]],
      [246, 252, 255, [727,1005,1,728,1005,1]],
      [252, 254, 250, [731,1015,2,732,1015,2,733,1015,2]],
      [209, 208, 201, [731,759,1]],
      [239, 239, 237, [734,757,1]],
      [254, 252, 253, [734,1018,1]],
      [197, 190, 188, [734,1007,1,735,1007,1]],
      [152, 139, 134, [734,1017,1]],
      [254, 255, 252, [736,1013,1,737,1013,4,738,1014,3,739,1015,2,740,1015,2,741,1014,3,742,1013,4]],
      [253, 252, 253, [736,1017,2]],
      [253, 254, 245, [736,954,2,737,954,2]],
      [255, 252, 234, [740,963,2]],
      [253, 255, 253, [743,1013,1]],
      [254, 250, 231, [745,965,1]],
      [251, 254, 252, [747,978,2,748,978,2,749,977,3,750,977,3,751,978,2]],
      [255, 254, 255, [748,1021,1]],
      [254, 255, 253, [749,1018,3,750,1018,3,751,1018,3,752,1020,1]],
      [255, 255, 255, [751,1013,1,752,1013,1,753,1013,1]],
      [255, 255, 255, [754,1013,1,755,1013,1]],
      [252, 253, 247, [753,1017,2,754,1016,3,755,1016,3,756,1016,3,757,1016,2]],
      [255, 254, 255, [756,1013,1]],
      [255, 255, 253, [757,1013,1]],
      [255, 255, 255, [758,1013,1,759,1013,1,760,1013,1,761,1013,1]],
      [250, 244, 223, [758,973,1,759,974,1]],
      [253, 254, 252, [759,1017,2,760,1016,3,761,1016,3,762,1016,3]],
      [255, 255, 255, [765,1016,1]],
      [254, 254, 254, [770,970,1]],
      [254, 254, 253, [773,1016,2,774,1016,3,775,1016,3]],
      [255, 255, 251, [776,1014,3,777,1013,4,778,1015,2]],
      [254, 254, 253, [779,1016,2,780,1016,3,781,1017,2]],
      [250, 253, 251, [779,1009,4,780,1008,6,781,1012,2,782,1011,3,783,1011,2,784,1011,2,785,1011,1,786,1011,2,787,1011,2]],
      [253, 255, 253, [782,1016,1,783,1016,2,784,1015,2]],
      [255, 255, 252, [783,1018,2,784,1018,3]],
      [255, 255, 255, [786,1015,1]],
      [255, 255, 254, [789,1016,1]],
      [252, 255, 254, [790,1018,1,791,1018,1]],
      [244, 243, 243, [792,968,2,793,968,2]],
      [255, 255, 255, [792,1017,2]],
      [254, 254, 254, [792,1007,1]],
      [255, 255, 255, [792,1019,1,793,1018,2,794,1018,2]],
      [254, 254, 254, [793,1008,1]],
      [255, 255, 255, [793,1007,1]],
      [201, 197, 193, [795,1012,1]],
      [253, 255, 255, [795,1013,1]],
      [255, 255, 255, [797,1019,2,798,1018,3,799,1018,2]],
      [251, 248, 251, [798,1016,2]],
      [233, 221, 213, [804,965,1]],
      [251, 255, 255, [804,1012,1]],
      [253, 255, 253, [805,1020,1,806,1018,3,807,1018,2]],
      [255, 255, 254, [808,1016,2,809,1016,3,810,1017,2]],
      [222, 224, 228, [811,962,3]],
      [253, 254, 252, [813,1016,2,814,1016,2,815,1016,2,816,1016,2,817,1016,1,818,1016,1,819,1016,1]],
      [236, 232, 239, [819,1010,1,820,1009,3,821,1009,3]],
      [254, 255, 255, [820,1007,1,821,1007,2,822,1007,2,823,1007,2,824,1008,2,825,1008,2,826,1008,2,827,1008,1,828,1008,1,829,1008,1,830,1007,2,831,1007,2,832,1007,2,833,1007,2,834,1007,2,835,1007,2,836,1007,2,837,1006,3,838,1006,3,839,1007,2,840,1007,2,841,1007,2,842,1007,1]],
      [254, 255, 254, [821,1013,1,822,1013,1]],
      [251, 252, 252, [823,1017,2,824,1017,2]],
      [254, 255, 255, [824,1013,1,825,1013,1,826,1013,1,827,1013,1]],
      [172, 168, 167, [826,962,1]],
      [253, 255, 255, [829,1013,1,830,1013,1,831,1013,1]],
      [149, 145, 142, [832,961,1]],
      [255, 252, 246, [832,1016,3,833,1016,3,834,1017,2]],
      [255, 254, 247, [841,1018,1,842,1016,3,843,1015,3,844,1015,2,845,1015,2,846,1015,2]],
      [252, 255, 255, [845,783,1,846,782,2,847,782,2,848,782,2,849,782,3,850,782,2,851,782,2,852,782,2,853,782,2]],
      [255, 255, 255, [846,1009,2]],
      [255, 255, 255, [846,876,2,847,873,4,848,874,2]],
      [254, 255, 253, [846,880,1,847,880,5,848,881,4]],
      [254, 254, 252, [847,1011,3,848,1011,4,849,1011,4,850,1011,4,851,1011,4,852,1011,4,853,1011,4,854,1011,4,855,1011,6,856,1010,7,857,1011,7,858,1014,5,859,1016,2]],
      [253, 255, 255, [847,866,1]],
      [253, 255, 255, [847,867,1]],
      [243, 239, 234, [848,955,1]],
      [253, 255, 255, [848,904,1]],
      [253, 255, 255, [848,1018,2]],
      [253, 255, 255, [848,905,1]],
      [255, 254, 250, [851,740,4,852,737,7,853,736,4,853,742,1]],
      [255, 250, 246, [851,765,2,852,764,4,853,764,5]],
      [246, 251, 248, [853,1018,3,854,1018,2]],
      [254, 255, 255, [854,778,3,855,780,1]],
      [255, 255, 255, [854,865,1]],
      [253, 255, 255, [857,870,1]],
      [255, 255, 255, [858,953,1]],
      [171, 164, 157, [859,958,2,860,958,2]],
      [255, 255, 255, [860,952,1]],
      [254, 254, 249, [861,1016,3,862,1016,4,863,1018,3]],
      [247, 247, 247, [865,953,1]],
      [255, 254, 249, [867,1017,1,868,1016,3,869,1016,3]],
      [253, 254, 250, [875,1016,2,876,1016,1]],
      [255, 252, 239, [876,1018,4,877,1018,3,878,1019,1]],
      [252, 252, 251, [879,1018,2,880,1018,3,881,1018,2]],
      [255, 255, 255, [880,918,1]],
      [255, 255, 255, [882,918,1]],
      [255, 255, 255, [883,918,1,884,918,1]],
      [255, 252, 248, [885,1018,3,886,1018,3]],
      [255, 255, 255, [888,919,1]],
      [255, 253, 248, [890,1018,3,891,1018,3]],
      [255, 255, 255, [890,919,1,891,919,1,892,919,1]],
      [253, 253, 251, [892,1017,2,893,1016,3,894,1016,2,895,1016,2]],
      [253, 255, 255, [894,920,1]],
      [254, 254, 254, [895,1018,1]],
      [253, 255, 255, [895,969,1]],
      [253, 255, 255, [896,969,1]],
      [253, 255, 255, [897,969,1]],
      [252, 255, 253, [897,1014,3,898,1014,3,899,1014,3,900,1014,3]],
      [253, 255, 255, [898,970,1]],
      [255, 255, 255, [899,970,1]],
      [255, 251, 249, [900,1018,3,901,1018,3,902,1018,3]],
      [254, 255, 254, [904,968,2,905,967,3,906,967,2,907,966,3,908,966,3,909,966,2,910,966,2,911,966,2,912,966,2,913,966,1,913,969,2,914,965,5,915,965,4]],
      [226, 226, 224, [905,408,1]],
      [253, 255, 251, [906,56,2]],
      [253, 254, 252, [906,1017,2,907,1017,2]],
      [255, 255, 251, [908,1010,2,909,1010,2,910,1010,1,911,1010,1]],
      [255, 255, 253, [909,1016,3,910,1016,3,911,1016,3]],
      [255, 255, 255, [913,1010,1]],
      [200, 202, 201, [913,410,2]],
      [255, 255, 253, [913,1018,1,914,1018,2,915,1017,3,916,1017,2]],
      [255, 255, 255, [914,1010,1,915,1010,1]],
      [252, 255, 255, [914,982,1]],
      [253, 255, 253, [917,1009,1]],
      [254, 254, 254, [918,1017,2,919,1017,2,920,1017,2]],
      [253, 255, 255, [919,1001,1]],
      [255, 255, 255, [920,919,1]],
      [253, 255, 253, [921,1019,1]],
      [253, 255, 253, [921,1020,1]],
      [253, 254, 254, [922,1001,1,923,1000,2,924,1000,2,925,1000,2,926,1000,2,927,999,3,928,999,2,929,999,1,930,999,2,931,999,2,932,999,1,933,998,2,934,999,1,935,999,2,936,998,2,937,999,2,938,999,3,939,999,3,940,999,2,941,999,1,942,999,1]],
      [249, 251, 250, [924,837,1]],
      [248, 246, 230, [924,833,3]],
      [252, 255, 254, [925,837,2]],
      [249, 254, 255, [926,839,1]],
      [254, 251, 247, [926,1016,3,927,1016,3]],
      [253, 255, 255, [927,1020,1]],
      [253, 255, 255, [927,1019,1]],
      [253, 255, 255, [927,1010,1]],
      [252, 255, 255, [928,1018,2,929,1018,3,930,1020,1]],
      [253, 255, 255, [928,1011,1,929,1011,1]],
      [254, 254, 252, [930,1013,1,931,1011,4,932,1011,4,933,1011,2,933,1014,1,934,1011,2,934,1014,1,935,1011,4,936,1011,4,937,1011,4,938,1011,4,939,1011,4,940,1011,6,940,1018,1,941,1012,2,941,1015,3,942,1012,7,943,1011,8,944,1011,4,945,1011,4,946,1012,1,946,1014,1]],
      [253, 255, 255, [931,907,2]],
      [255, 255, 255, [931,686,1]],
      [255, 250, 238, [934,187,1]],
      [255, 255, 251, [934,1018,3,935,1018,3,936,1019,1]],
      [255, 255, 252, [936,1017,2,937,1016,3,938,1016,3]],
      [248, 238, 228, [937,827,2]],
      [254, 252, 232, [942,827,1]],
      [255, 253, 235, [943,195,1]],
      [254, 253, 248, [944,1016,2,945,1016,2,946,1015,3,947,1015,3,948,1015,2,949,1015,2,950,1013,3]],
      [253, 255, 254, [947,1011,2,948,1011,1,949,1011,2,950,1011,2]],
      [254, 255, 253, [952,1015,2,953,1014,3,954,1014,3,955,1013,3,956,1012,3,957,1012,2]],
      [253, 255, 255, [958,864,1]],
      [253, 255, 255, [959,864,2]],
      [254, 254, 252, [959,1017,2,960,1017,2]],
      [253, 255, 255, [961,865,1]],
      [252, 255, 252, [961,1017,1,962,1017,2,963,1018,1]],
      [253, 254, 252, [962,1013,1,963,1011,4,964,1011,4,965,1011,4,966,1011,4,967,1011,4,968,1011,4,969,1011,4,970,1012,4,971,1014,2,972,1014,2,973,1014,1]],
      [253, 255, 255, [962,865,1]],
      [253, 255, 255, [963,1019,1,964,1019,2]],
      [253, 255, 255, [965,865,1]],
      [255, 255, 253, [967,866,1]],
      [255, 255, 250, [967,1018,1,968,1017,2,969,1017,2]],
      [253, 255, 255, [968,866,1]],
      [254, 255, 250, [971,1016,1,972,1016,1,973,1016,1]],
      [255, 255, 255, [971,1018,2,972,1018,3,973,1018,3]],
      [255, 255, 253, [974,866,1,975,866,1]],
      [255, 254, 251, [976,865,1,977,865,1]],
      [252, 255, 250, [978,1014,2,979,1014,3,980,1014,3,981,1014,2]],
      [253, 255, 255, [986,862,1]],
      [253, 255, 255, [986,863,1]],
      [255, 255, 253, [987,1019,1,988,1018,2]],
      [254, 253, 253, [989,1017,2,990,1016,3,991,1016,2,992,1016,3]],
      [236, 235, 233, [997,1014,3,998,1014,3,999,1014,3,1000,1014,3,1001,1014,3,1002,1013,4]],
      [252, 255, 251, [1001,1019,2,1002,1018,3,1003,1018,3]],
      [248, 250, 249, [1004,1017,1]],
      [255, 255, 254, [1005,1016,2,1006,1016,3,1007,1017,3,1008,1018,2]],
      [255, 255, 255, [1006,1009,1,1007,1009,1]],
      [253, 255, 255, [1008,1009,1]],
      [253, 255, 255, [1008,1010,1]],
      [169, 163, 158, [1009,352,1]],
      [255, 252, 248, [1011,1010,1]],
      [255, 255, 255, [1018,955,1]],
      [255, 255, 253, [1021,1014,1,1022,1013,2,1023,1013,2]]
    ] };
    /* chapter 3's numbers for a man set on a seat by his own body (its c_cast.js MASTER_DOWN, PHO_BREATH, PHO_TALK_HEAD,
       each with its reason there): the bottom on the seat, each leg solved down to the floor, the feet laid flat */
    const MASTER_DOWN = { hipOver: 0.11, sink: 0.01, sole: GROUND_SOLE, edge: -9, flat: true };
    const PHO_BREATH = 6;
    /* (R42: his seated rest sat up straight, his pelvis turned back 11 of its 17.7 degrees (to 6.7, a man sitting upright:
       turned at the spine instead, by the same 11 shared out, the trunk came back only 4, measured), his neck as the take
       holds it on the straightened trunk (27.6 less 11: 16.6 forward, his face level); his hands laid on
       his thighs where his arms reach them with the elbow bent (restHands 'lap'), since the trunk's turn carries his
       shoulders back off his knees; his seated talk's shrug let down whole) */
    const PHO_SIT_UPRIGHT = { Sit_to_Stand_Transition_M: { hips: -11, trunk: 0, head: 0 } };
    const PHO_SIT_SHOULDERS = { Sitting_Answering_Questions: 1 };
    /* (R77: the drape over his left arm goes with the arm as his hand is laid on his thigh: assemble.py's K.follow) */
    const PHO_SIT_HANDS = { how: 'lap', follow: { L: ['DrapeArm', 'DrapeHang'] } };
    const PHO_TALK_HEAD = { Sitting_Answering_Questions: [0.3, 'Sit_to_Stand_Transition_M'] };
    /* (standing, his talk's head held as his seated one is: Chad's word on chapter 3's, "greatly restrained", v26.3; its
       head swings 9 cm side to side in its own file: tools/probes/takepath.mjs) */
    const PHO_STAND_HEAD = { Talk_with_Hands_Open: [0.3, 'Sit_to_Stand_Transition_M'] };
    /* (R64, Chad, 18 Nov 2026: "not just pho's sitting posture, but also fix his standing posture, talking posture, and
       other postures he uses in this particular chapter". MEASURED first on his standing body in the takes it wears here
       (tools/probes/posture.mjs, the tracker's log): at rest on the end of his rise his head is held 15.1 degrees back
       of his bind pose's 2.5, in his talk 17.8, a chin raised as if looking down his nose at her (a face tilted up reads
       as disdain, v6.9); his talk lifts his right collar bone 5.3 degrees; his push (the cast's 0.50 to 0.95 s) lifts both
       collar bones 32 and 35 degrees, 9 and 13 cm, his shoulders at his ears. So his neck is turned forward 12 degrees in
       his rest and his talk (back to within a degree of his bind pose), his talk's shoulders let down whole, and his push's
       let down 0.6 of the way, measured over the part of the take he plays: a man who thrusts both hands out does lift
       and bring his shoulders forward, by a little, not to his ears) */
    /* (R76, Chad, 18 Nov 2026: "Grandmaster pho's standing pose and standing talking pose is still hunchbacked and not
       natural". Measured on 21u: his trunk leans 4.3 degrees forward at rest and 5.9 in his talk (8.7 at most); turned
       back by as much, his neck given it back so his face stays where R64 set it) */
    /* (R88, Chad, 19 Nov 2026: "grandmaster pho's shoulders are still too bent forward, make it more natural", with his
       photograph of play from his side. MEASURED on build 33 (tools/probes/posture.mjs LIVE, the blessing, his standing
       body with every lay): his trunk 2.6 degrees from the vertical and his head over his shoulders, but his back bent
       53 degrees between its lower and upper parts, the upper back 20.5 degrees further forward than his own scan's bind
       pose, and his right shoulder's top 10 cm further forward: the rounded back of the photograph. So the upper back is
       opened (`chest`: the last two spine bones turned back), the whole trunk given back the lean that takes away
       (`trunk`), the neck's forward turn eased and the skull's nod given the rest, so his head stays over his shoulders
       and his face where it was (`head`, `nod`), and his right collar bone drawn back (`clavR`). The numbers chosen by
       photographs from his side at several strengths, and measured again: the tracker's log) */
    /* (CHOSEN on build 35's code with the arms' lay (r88b, 19 Nov): photographed from his left at the order to take the holy
       water, four ways, each full size, and laid beside the people standing in line at the offering tables in Chad's own
       photograph 10 of the Wai Kru (upright, the head level over the shoulders, the arms hanging at the sides, the hands
       at the front of the thigh). R76's stance (trunk -4.5, head 16.5) dropped his chin to his chest over a rounded back;
       the opened back without `arms` swung his left forearm out ahead of his thigh, the hand spread (build 34); with
       `arms`, chest -15 and the rest below (V1a) stand as the photograph stands, his upper arm 3.8 degrees behind the
       vertical and his forearm 7.5 forward, the hand at his thigh; chest -20 (V2a) looked the same with his head a
       little further back, and the milder of the two was taken (v22.0: never overshoot). His talk takes the same,
       its own lean kept (its trunk and head one and a half degrees more, as R76 had them)) */
    /* (R93, 19 Nov: his collar bones let down 3 degrees each, "very slightly", standing and talking: chosen beside 5 by
       photographs from his side and from where his shot was taken) */
    const PHO_STAND_UPRIGHT = { Sit_to_Stand_Transition_M: { trunk: 0.5, chest: -15, head: 10, nod: 9, clavR: 10, arms: 1, dropL: 3, dropR: 3 },
      Talk_with_Hands_Open: { trunk: -1, chest: -15, head: 11.5, nod: 9, clavR: 10, arms: 1, dropL: 3, dropR: 3 } };
    /* (R92, 19 Nov: and his own legs, which his robe follows, straightened to 5 degrees at the knee (kneesLay `own`)) */
    const PHO_KNEES = { takes: { Sit_to_Stand_Transition_M: 1, Talk_with_Hands_Open: 1 }, win: { Sit_to_Stand_Transition_M: [5.2, 99] }, bend: 4, max: 0.012, own: 5 };
    const PHO_STAND_SHOULDERS = { Talk_with_Hands_Open: 1, mage_soell_cast_3: 0.6 };
    const PHO_STAND_SHWIN = { mage_soell_cast_3: [0.5, 0.45] };
    /* (R77: his left arm and the drape over it held at his rest's while he talks standing, so the cloth covers the arm) */
    const PHO_ARM_REST = { takes: { Talk_with_Hands_Open: 1 }, from: ['Sit_to_Stand_Transition_M', 6.0],
      re: /^(mixamorig:?)?Left(ForeArm|Hand|Hand(Thumb|Index|Middle|Ring|Pinky)\d)$|^(mixamorig:?)?LeftArm$|^Drape(Arm|Hang)$/ };
    /* (R77: standing, his left arm and the drape over it let hang 7 degrees out from his side, clear of the robe at his hip) */
    const PHO_ARM_OUT = { takes: { Sit_to_Stand_Transition_M: 1, Talk_with_Hands_Open: 1 }, win: { Sit_to_Stand_Transition_M: [5.2, 99] },
      deg: 7, follow: ['DrapeArm', 'DrapeHang'] };
    /* the shoulders let down in every standing and talking take (v26.8, every standing person) */
    const STAND_SHOULDERS = { Idle_3: 1, Stand_and_Chat: 1, Listening_Gesture: 1, Talk_with_Hands_Open: 1, Talk_with_Right_Hand_Open: 1, Walking: 1 };
    /* LOOK D on Grandmaster Pho (Chad's pick, v24.52: "unlit, except for the robe"), chapter 3's own (c_cast.js lookD,
       its reason there): his face, hands and beads laid back at their own colour after the tone mapping, the robe lit.
       `level` is the hour's: under the tube he is lit as the room is (1); by the lamp alone the laid colour is dimmed */
    const phoLook = { k: { value: 1 }, level: { value: 1 }, lift: { value: 0.55 } };
    /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen during
       gameplay"): his body sheet holds small islands of skin colour lying inside the white of the robe, and look D draws
       whatever its test calls skin unlit, so each one stood out of the lit robe as an orange speck (in his file's own lit
       look they show too, fainter). His file is unchanged: the islands (PHO_FLECKS, c_phofleck.js, found in his sheet by
       tools/phoflecks.py) are painted once on a canvas in the colour of the robe round each, and laid over his sheet where
       its colour is read (premultiplied: a cell is the robe's colour, opaque, or nothing). */
    let phoFleckTex = null;
    function phoFleck() {
      if (phoFleckTex) return phoFleckTex;
      const N = PHO_FLECKS.size, cv = document.createElement('canvas'); cv.width = cv.height = N;
      const g = cv.getContext('2d');
      for (const [r, gr, b, R] of PHO_FLECKS.f) { g.fillStyle = `rgb(${r},${gr},${b})`; for (let i = 0; i < R.length; i += 3) g.fillRect(R[i + 1], R[i], R[i + 2], 1); }
      const t = tex(new THREE.CanvasTexture(cv)); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
      return (phoFleckTex = t);
    }
    function lookD(model) {
      model.traverse(q => { if (!q.isMesh) return;
        const list = [].concat(q.material).map(m0 => { const mt = m0.clone(); mats.push(mt); const WHOLE = /\(face and hands\)$/.test(m0.name);
          mt.onBeforeCompile = (sh) => { sh.uniforms.uK = phoLook.k; sh.uniforms.uLevel = phoLook.level; sh.uniforms.uLift = phoLook.lift;
            if (!WHOLE && mt.map) { sh.uniforms.uFleck = { value: phoFleck() };
              sh.fragmentShader = 'uniform sampler2D uFleck;\n' + sh.fragmentShader.replace('#include <map_fragment>',
                '#include <map_fragment>\n{ vec4 fl = texture2D(uFleck, vMapUv); diffuseColor.rgb = diffuseColor.rgb * (1.0 - fl.a) + fl.rgb * diffuse; }'); }
            sh.fragmentShader = 'uniform float uLevel;\nuniform float uK;\nuniform float uLift;\n' + sh.fragmentShader.replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\n'
              + (WHOLE ? 'float skn = 1.0;\n' : 'vec3 sc = pow(max(diffuseColor.rgb, vec3(1e-4)), vec3(1.0 / 2.2)); float mxc = max(sc.r, max(sc.g, sc.b)); float skn = smoothstep(0.12, 0.25, (mxc - min(sc.r, min(sc.g, sc.b))) / max(mxc, 1e-4));\n')
              + 'float kS = clamp(uK * skn, 0.0, 1.0); vec3 unl = diffuseColor.rgb * uLevel;\n'
              + 'gl_FragColor.rgb += (1.0 - kS) * uK * uLift * max(vec3(0.0), unl * 0.9 - gl_FragColor.rgb);\n'
              + 'gl_FragColor.rgb = mix(gl_FragColor.rgb, unl, kS);'); };
          mt.customProgramCacheKey = () => 'phoLookD' + (WHOLE ? ':whole' : ':fleck'); return mt; });
        q.material = Array.isArray(q.material) ? list : list[0]; });
    }
    /* R33 (23 Nov; R28, "brown bits" on his robe in the fight): chapter 4's cover takes the robe's islands of SKIN colour;
       the scan also left small DARK specks in the robe's white (grey, brown and black dots, seen on his front and back at
       three metres on a phone). They are found in his sheet by tools/phodark.py (PHO_DARK5, c_phodark.js: on pieces that
       paint mostly robe, clear of the bead strands) and painted into the same cover once, in the robe's colour round each:
       chapter 4's look D, its mask and his file unchanged. */
    { const fleck0 = phoFleck;
      phoFleck = function () { const t = fleck0();
        if (t && !t.userData.dark5 && typeof PHO_DARK5 === 'object' && t.image && t.image.getContext) {
          const g = t.image.getContext('2d'), s = t.image.width / PHO_DARK5.size;
          for (const [r, gr, b, R] of PHO_DARK5.f) { g.fillStyle = `rgb(${r},${gr},${b})`; for (let i = 0; i < R.length; i += 3) g.fillRect(R[i + 1] * s, R[i] * s, R[i + 2] * s, s); }
          t.userData.dark5 = true; t.needsUpdate = true; }
        return t; }; }
    /* and chapter 3's numbers for him seated CROSS-LEGGED on a cushion (its hall, v26.18: masters/v26.18/pho), with the
       white cloth over his crossed legs (w3pholap, a declared reuse) */
    const CROSS = { low: 'Sit_Cross_Legged_on_Floor', at: 1.25, hips: 0.0848, hem: 0.276, ringY: 0.262, reach: 0.08, middle: [-0.0035, -0.1226], lap: 'w3pholap', ref: ['Sit_to_Stand_Transition_M', 0.15],
      takes: { Sit_to_Stand_Transition_M: { lean: 3, t0: 0.02, t1: 0.3 }, Sitting_Answering_Questions: { lean: 1, sway: 0.4 }, Sit_Cheer_with_Left_Hand: { lean: 1, t0: 0, t1: 0.2 } },
      hands: { hold: /^Sitting_Answering_Questions$/, R: { x: -0.19, z: 0.32, yaw: 0.25, slope: 1.2, pole: [-0.35, -0.25, -0.9] }, L: { x: 0.02, z: 0.17, yaw: -1.0, slope: 0.3, pole: [0.8, -0.35, -0.5], follow: ['DrapeArm', 'DrapeHang'] } } };
    /* R33 (23 Nov 2026; R28, the brown bits on his robe). WRITTEN BY tools/phodark.py from his body sheet (texture_0,
       sha1 2410efbf776b5dbf2145e67647ec0415ba08b5d8, the same bytes in assets/pho.glb and assets/p5pho.glb), never by hand: 249 small dark specks lying
       inside the white of his robe (4096 x 4096), robe all round each, on pieces that paint 20% robe or more, clear of the bead
       strands, never a line (a seam), grown by 2 texels, as runs [row, first cell, cells] of a 1024 x 1024 mask, each in the
       colour of the robe round it (sRGB).
       c_cast.js paints them over chapter 4's own cover (PHO_FLECKS) once; his file is unchanged. */
    const PHO_DARK5 = { size: 1024, f: [
      [189, 180, 178, [4,44,1,5,43,2,6,43,1,7,43,2,8,44,1]],
      [218, 219, 224, [4,297,1,5,296,3,6,296,2]],
      [230, 227, 227, [5,360,2,6,360,2,7,360,2,8,360,2]],
      [208, 197, 198, [5,334,2]],
      [218, 209, 211, [5,199,2,6,199,3,7,199,2,8,199,2]],
      [198, 192, 192, [5,444,1,6,444,2]],
      [210, 206, 205, [5,477,2,6,476,3,7,476,2,8,476,2]],
      [234, 233, 232, [5,641,1,6,641,2,7,642,1,8,642,1]],
      [215, 212, 208, [6,663,2,7,663,2]],
      [185, 177, 172, [6,749,2,7,749,1]],
      [157, 154, 146, [6,766,1]],
      [224, 223, 220, [6,858,2,7,858,1]],
      [244, 244, 240, [5,916,1,6,916,1,7,916,1,8,916,1]],
      [219, 223, 220, [6,139,1,7,138,2,8,138,1]],
      [236, 238, 236, [6,93,2,7,93,2]],
      [227, 225, 221, [6,377,1,7,377,1,8,377,1]],
      [221, 218, 220, [6,769,1,7,769,1,8,769,1]],
      [241, 239, 239, [6,202,1,7,201,2]],
      [182, 178, 176, [6,335,1,7,334,2,8,334,2]],
      [180, 180, 182, [6,412,2,7,412,2,8,412,2]],
      [200, 199, 200, [6,459,2,7,459,2,8,459,2]],
      [196, 194, 188, [6,91,1,7,91,2,8,90,3]],
      [190, 189, 187, [7,444,2,8,444,2]],
      [204, 200, 193, [6,765,1,7,765,2,8,765,2]],
      [243, 245, 243, [6,1006,1,7,1006,2]],
      [211, 208, 208, [7,296,2]],
      [185, 177, 174, [7,578,1,8,578,1]],
      [244, 246, 246, [7,835,2,8,836,1]],
      [224, 222, 223, [7,880,1,8,880,1]],
      [228, 225, 221, [8,664,1]],
      [235, 233, 232, []],
      [192, 189, 189, [9,465,2,10,465,2,11,465,1]],
      [214, 214, 213, [10,28,2,11,28,1]],
      [208, 212, 211, [10,862,1,11,861,2,12,861,2,13,861,2,14,862,1]],
      [164, 160, 159, [10,467,1,11,466,2,12,466,2]],
      [163, 161, 159, [11,714,4,12,714,4,13,716,1]],
      [224, 224, 222, [12,27,3,13,27,3,14,28,1]],
      [242, 246, 246, [12,167,2]],
      [228, 230, 227, [11,860,1,12,860,1]],
      [194, 192, 195, [13,714,2,14,715,2,15,713,4,16,713,5,17,715,1,18,714,3,19,713,4,20,713,4,21,714,2]],
      [224, 222, 223, [13,733,1,14,733,2,15,733,3,16,733,3,17,733,2,18,733,2]],
      [216, 214, 211, [14,27,1]],
      [208, 208, 211, [13,184,1,14,184,1]],
      [236, 237, 235, [14,358,3,15,358,3,16,358,2,17,358,3,18,357,3,19,357,3,20,356,5,21,357,4,22,357,5,23,357,5,24,358,4,25,361,1]],
      [221, 225, 228, [14,860,2,15,861,1]],
      [227, 232, 232, [15,862,2,16,861,3,17,861,2,18,861,2]],
      [198, 196, 193, [15,185,1,16,184,3,17,184,3,18,184,4,19,184,4,20,185,2,21,185,2]],
      [215, 216, 214, [17,341,3,18,340,4,19,340,5,20,340,3]],
      [237, 237, 237, [19,168,2,20,168,2]],
      [227, 226, 225, [20,732,2,21,731,2,22,731,2]],
      [190, 190, 192, [20,860,2,21,860,2,22,860,1]],
      [246, 247, 244, [23,862,1]],
      [236, 238, 237, [23,733,1,24,733,2,25,733,2,26,734,1]],
      [240, 242, 241, [24,357,1,25,357,1]],
      [228, 226, 224, [44,115,2]],
      [231, 232, 231, [45,114,2,46,114,3,47,114,3,48,115,2]],
      [235, 236, 233, [46,111,1]],
      [227, 228, 225, [46,110,1,47,109,3,48,110,3,49,111,2]],
      [211, 215, 214, [79,48,2,80,48,2]],
      [234, 236, 236, [86,709,1,87,709,1]],
      [228, 226, 223, [87,987,1,88,987,2,89,987,3,90,988,2,91,988,2,92,988,3,93,989,2]],
      [236, 237, 236, [88,707,1,89,707,2,90,707,2,91,707,2,92,708,1]],
      [238, 236, 234, []],
      [202, 201, 203, [94,989,2]],
      [232, 230, 227, [95,749,2,96,747,4,97,746,5,98,746,5,99,745,5,100,745,4,101,745,3,102,745,2]],
      [245, 245, 243, [95,747,1,96,746,1]],
      [221, 222, 221, [99,68,2,100,68,2,101,67,3,102,68,1]],
      [219, 222, 224, [103,976,2,104,975,6,105,975,7,106,977,5]],
      [216, 214, 213, [114,419,1,115,416,5,116,416,6,117,417,5,118,418,4,119,419,2]],
      [196, 193, 195, [115,1011,1,116,1011,2,117,1011,2]],
      [216, 216, 218, [117,1013,1,118,1012,2]],
      [206, 204, 204, [119,1012,2,120,1011,3,121,1011,2]],
      [235, 237, 237, [143,238,3,144,238,3]],
      [237, 239, 237, [182,504,3,183,504,3,184,505,2]],
      [240, 242, 241, [186,505,1,187,505,1]],
      [215, 213, 212, [189,51,2,190,51,3,191,51,3,192,52,2,193,52,1]],
      [198, 197, 196, [193,53,1,194,52,3,195,52,4,196,52,4,197,53,2]],
      [206, 206, 206, [198,54,3,199,54,4,200,54,3]],
      [244, 244, 241, [201,652,2,202,652,3,203,652,3,204,653,2,205,653,2,206,653,1]],
      [210, 209, 210, [201,56,1,202,56,3,203,56,3,204,56,3,205,57,1]],
      [214, 214, 214, [203,53,1,204,52,3,205,53,2,206,53,2]],
      [211, 208, 207, [205,58,1,206,57,2,207,57,2,208,57,2]],
      [234, 233, 232, [215,27,3,216,23,7,217,19,10,218,19,9]],
      [207, 207, 206, [217,29,3,218,28,3,219,29,1]],
      [237, 238, 236, [217,32,2,218,32,2]],
      [220, 219, 218, [219,20,4,219,28,1,220,20,12,221,24,8,222,25,4]],
      [228, 226, 225, [219,19,1,220,15,5,221,14,9,222,14,9,223,15,2,223,18,3]],
      [231, 229, 228, [220,9,4,221,8,5,222,8,5,223,7,4,223,12,1]],
      [208, 209, 210, [220,32,1,221,32,2,222,31,2]],
      [213, 212, 213, [222,63,2]],
      [238, 238, 237, [222,5,1,223,2,5,224,2,4]],
      [224, 224, 224, [231,968,2,232,968,3,233,968,3]],
      [189, 186, 187, [234,968,2]],
      [216, 216, 216, [234,970,1,235,969,3,236,969,3,237,969,2]],
      [205, 203, 203, []],
      [187, 186, 184, [235,968,1,236,968,1,237,968,1]],
      [207, 206, 206, [240,152,2,241,151,4,242,151,4,243,151,4,244,151,4,245,151,4,246,151,4,247,151,4,248,151,4,249,151,4]],
      [236, 234, 231, [242,953,2,243,954,1]],
      [238, 236, 237, [261,1017,1,262,1017,1]],
      [240, 240, 240, [286,958,2,287,958,1]],
      [225, 223, 224, []],
      [238, 233, 232, [288,958,1,289,957,2,290,957,2,291,957,1,292,957,1]],
      [218, 217, 218, [301,153,1,302,153,1,303,153,1,304,153,1]],
      [250, 248, 246, [306,152,1]],
      [215, 217, 216, [341,562,1,342,562,1,343,562,1]],
      [250, 248, 250, [393,1015,1,394,1015,1]],
      [228, 222, 220, [501,1005,4,502,1006,3,503,1006,2,504,1006,3,505,1006,3,506,1006,4,507,1006,4,508,1007,3,509,1006,4,510,1005,6,511,1005,5]],
      [223, 215, 213, [512,1007,3,513,1007,3,514,1007,3,515,1007,3,516,1007,2,517,1006,4,518,1006,5,519,1006,4,520,1007,3,521,1007,3,522,1008,3]],
      [215, 213, 212, [523,1007,3,524,1007,4,525,1007,4,526,1008,3,527,1010,1]],
      [200, 195, 193, [528,1008,2,529,1008,3,530,1008,3,531,1009,2]],
      [230, 225, 224, [531,1008,1,532,1008,2,533,1007,3,534,1006,4]],
      [223, 223, 221, [537,571,1,538,571,2,539,571,2,540,571,2,541,571,1]],
      [229, 230, 229, [541,572,1,542,571,2,543,572,1]],
      [218, 220, 221, [541,1007,2,542,1006,4,543,1008,1]],
      [224, 221, 219, [546,572,1,547,572,1]],
      [208, 207, 208, [546,568,2,547,568,4,547,573,1,548,567,7,549,567,7,550,569,5,551,571,2,552,571,3,553,571,3,554,573,1]],
      [212, 210, 210, [555,573,2,556,573,3,557,572,4,558,573,4,559,573,4,560,573,5,561,574,5,562,577,2]],
      [220, 223, 223, [562,732,3,563,732,3,564,731,3,565,731,3,566,731,2]],
      [230, 231, 229, [571,732,1,572,731,3,573,731,3,574,731,3,575,731,2,576,731,2]],
      [223, 222, 219, [573,726,2,574,726,3,575,726,4,576,726,4,577,726,3,578,726,3,579,727,1]],
      [238, 239, 237, [573,728,2,574,729,1,575,730,1,576,730,1]],
      [241, 240, 240, [579,729,2,580,729,2]],
      [210, 208, 209, [587,588,1,588,588,1,589,588,1]],
      [225, 229, 228, [594,276,1,595,276,2,596,276,2]],
      [220, 222, 221, [597,275,2,598,275,2]],
      [224, 219, 217, [598,282,1,599,281,3,600,282,1]],
      [220, 217, 215, [600,281,1,600,283,1,601,280,4,602,280,3,603,281,2]],
      [232, 231, 230, [600,279,2,601,277,3,602,277,3,603,277,3,604,277,2]],
      [215, 209, 208, []],
      [211, 207, 206, [603,280,1,604,279,3]],
      [219, 220, 221, [602,276,1,603,275,2,604,274,3,605,275,1]],
      [238, 237, 237, [603,589,1,604,589,1]],
      [218, 222, 221, [603,722,1,604,722,2]],
      [211, 216, 215, [605,722,2,606,723,1]],
      [235, 233, 232, [605,588,2,606,588,3,607,589,2]],
      [211, 211, 210, [605,721,1,606,721,2,607,722,2,608,722,2,609,722,2]],
      [215, 218, 219, [605,273,2,606,273,2]],
      [200, 204, 205, [606,724,1,607,724,1,608,724,1]],
      [236, 235, 236, [606,275,1,607,274,2]],
      [218, 220, 222, [607,584,2,608,584,2,609,584,2]],
      [233, 232, 231, [608,271,2,609,270,3]],
      [225, 223, 221, [609,275,2]],
      [208, 205, 205, [609,273,2,610,272,3,611,271,3,612,271,3,613,271,4,614,271,5,615,267,9,616,266,10,617,266,5,617,273,3]],
      [203, 202, 200, [610,271,1]],
      [224, 226, 226, [610,584,2]],
      [238, 236, 236, [609,720,1,610,718,3,611,719,3,612,719,2]],
      [206, 205, 204, [610,275,2,611,274,4,612,274,3,613,275,1]],
      [210, 207, 206, []],
      [220, 216, 217, [612,721,1,613,720,3,614,721,2,615,721,2,616,722,1]],
      [215, 214, 214, [618,273,1]],
      [237, 236, 234, [618,272,1,619,272,1]],
      [234, 233, 232, []],
      [218, 212, 213, [620,266,2,621,266,3,622,267,2,623,266,3,624,264,6,625,263,6,626,264,3,627,263,4,628,264,3,629,265,2]],
      [224, 220, 223, [626,261,2,627,260,3,628,260,4]],
      [192, 186, 185, [626,263,1]],
      [221, 221, 222, [628,258,2,629,258,3]],
      [239, 238, 236, [630,214,3,631,212,5,632,211,5]],
      [237, 236, 233, [632,209,2,633,207,5,634,207,5]],
      [237, 237, 235, [636,870,3,637,870,3,638,870,3,639,870,3,640,871,2,641,871,2,642,871,2]],
      [235, 234, 232, [639,773,1,640,772,3,641,773,2,642,772,3,643,772,3,644,773,2,645,773,2,646,773,2,647,773,3,648,774,2]],
      [226, 229, 231, [644,934,2,645,932,5,646,932,4,647,932,5,648,933,5,649,935,2]],
      [227, 229, 232, [650,935,2,651,935,2]],
      [202, 207, 207, [658,935,1,659,934,2,660,934,2,661,934,2,662,934,2,663,935,1]],
      [239, 240, 241, [666,904,1,667,903,2,668,904,1]],
      [236, 239, 238, [670,908,2,671,908,3]],
      [235, 238, 237, [673,911,1,674,910,3]],
      [221, 223, 225, [675,926,1,676,925,2,677,925,3,678,925,2]],
      [209, 209, 210, [683,979,3,684,979,4,685,979,3,686,979,3,687,979,3,688,979,3,689,980,2]],
      [216, 218, 219, [685,987,2,686,987,3,687,987,5,688,987,9,689,989,8,690,989,8,691,991,5]],
      [231, 234, 233, [686,920,3,687,920,4,688,922,1]],
      [217, 218, 223, [689,1011,3,690,1011,3]],
      [244, 247, 247, [689,979,1,690,979,1]],
      [235, 236, 235, [690,1004,2,691,1003,3,692,1003,2,693,1003,2]],
      [241, 239, 237, [691,761,4,692,761,4,693,760,4,694,760,4,695,760,3,696,760,2]],
      [210, 210, 214, [691,1011,3,692,1011,3,693,1011,3,694,1011,3,695,1011,2]],
      [246, 251, 251, [694,766,2,695,767,1]],
      [211, 207, 205, [699,1007,2,700,1007,3,701,1007,3,702,1007,1,702,1009,1]],
      [219, 211, 207, [699,994,1,700,993,4,701,993,4,702,993,4,703,995,2]],
      [210, 204, 207, [702,1008,1,703,1007,3,704,1007,3,705,1007,2]],
      [225, 218, 214, [703,994,1,704,993,3,705,993,4,706,994,3,707,995,2]],
      [219, 214, 216, [706,1007,3,707,1007,3,708,1007,2,709,1007,1]],
      [234, 231, 224, [710,1007,2]],
      [191, 190, 189, [710,1009,1,711,1009,1]],
      [220, 214, 215, [711,1007,2]],
      [196, 194, 196, [712,1008,3,713,1008,3,714,1008,1]],
      [232, 227, 227, [717,1006,1,718,1006,2]],
      [225, 223, 224, [717,1007,2,718,1008,1,719,1006,3,720,1006,2]],
      [241, 243, 242, [717,762,1,718,761,2,719,762,1]],
      [232, 233, 232, [720,762,3,721,762,3,722,763,1]],
      [191, 187, 187, [721,1008,2]],
      [232, 230, 227, [722,762,1,723,762,2]],
      [209, 206, 209, [722,1006,2,723,1006,2]],
      [230, 222, 224, [729,1006,2,730,1006,3]],
      [244, 242, 236, [730,762,1,731,761,3]],
      [233, 229, 229, [731,756,2,732,755,3,733,755,2]],
      [211, 212, 214, [731,1008,3,732,1008,3,733,1008,2]],
      [226, 227, 227, [732,1006,2,733,1006,2]],
      [231, 229, 225, [732,761,1,733,760,3,734,759,3]],
      [230, 228, 221, [734,1016,1,735,1016,1]],
      [239, 240, 238, [734,755,1,735,754,2]],
      [225, 222, 221, [810,960,2,811,959,3,812,959,3,813,960,1]],
      [208, 206, 205, []],
      [230, 228, 228, [815,959,3,816,959,3,817,959,2,818,959,2,819,959,3,820,959,3,821,959,3,822,958,4,823,957,4,824,957,5,825,960,2]],
      [229, 228, 228, [825,958,2,826,957,4,827,957,4,828,958,3,829,959,2]],
      [226, 225, 225, [829,958,1,830,957,3,831,957,3,832,957,3,833,957,3,834,957,3,835,957,4,836,957,4,837,957,4,838,957,3,839,957,4,840,957,4]],
      [238, 241, 236, [886,205,1,887,204,2,888,204,3]],
      [231, 233, 232, [887,396,2,888,396,2,889,396,2]],
      [230, 232, 231, [888,398,2,889,398,2]],
      [233, 235, 235, [888,400,1,889,400,3,890,400,2]],
      [196, 199, 198, [890,388,3,891,388,3]],
      [241, 244, 244, [891,394,3,892,395,1]],
      [197, 203, 203, [891,392,2,892,391,4,893,392,3]],
      [240, 241, 240, [893,397,4,894,398,3,895,399,1]],
      [241, 243, 240, [893,402,2,894,402,2,895,402,2]],
      [230, 231, 228, [893,376,2,894,375,3]],
      [235, 234, 232, [894,407,1,895,406,2,896,406,2,897,406,2,898,405,3,899,405,3,900,406,1]],
      [220, 222, 219, [896,376,3,897,376,2,898,376,2]],
      [232, 234, 233, [897,401,3,898,401,2]],
      [196, 194, 194, [899,374,6,900,373,7,901,373,6,902,373,5,903,374,3,904,374,3,905,374,3,906,375,2]],
      [238, 240, 239, [899,396,2,900,396,2,901,397,1]],
      [230, 232, 230, [900,621,1,901,620,2,902,619,4,903,619,5,904,621,3]],
      [224, 227, 225, [901,176,2,902,176,3,903,176,3]],
      [235, 237, 237, [901,403,2,902,403,2]],
      [234, 236, 235, [901,87,2,902,87,2]],
      [222, 224, 223, [902,385,3,903,386,2,904,386,2]],
      [234, 236, 235, [902,408,1,903,408,1]],
      [183, 185, 184, [903,406,1,904,406,1]],
      [197, 196, 198, [903,373,1,904,373,1,905,373,1]],
      [213, 214, 213, [904,407,1,905,406,2,906,406,2,907,406,3,908,406,2]],
      [240, 242, 242, [904,398,1,905,398,2,906,398,2]],
      [233, 234, 235, [906,405,1,907,405,1]],
      [231, 230, 229, [906,409,1,907,409,2,908,408,3,909,408,3,910,408,3,911,408,2,912,408,2]],
      [242, 244, 244, [917,183,2,918,183,2]],
      [243, 244, 240, [925,969,2,926,969,1]],
      [227, 227, 224, [927,969,1,928,968,4,929,968,4,930,968,3,931,967,4,932,969,2,933,969,2]],
      [238, 237, 236, [963,851,2,964,851,2]],
      [229, 232, 231, [966,849,1,967,849,2,968,849,1]],
      [226, 228, 226, [967,848,1,968,848,1]],
      [243, 243, 241, [968,734,1]],
      [237, 240, 240, [971,849,3,972,849,2]],
      [223, 224, 223, [973,851,3,974,851,3,975,851,4,976,850,5,977,850,3,978,850,5,979,851,4,980,853,1]],
      [213, 212, 213, [974,850,1,975,850,1]],
      [221, 225, 224, [980,852,1]],
      [219, 224, 222, [981,851,2,982,852,1]],
      [232, 234, 235, [983,853,2,984,853,2,985,854,1]],
      [238, 240, 239, [985,853,1,985,855,1,986,853,3,987,853,3,988,853,3,989,854,2]],
      [223, 224, 224, [988,856,1]],
      [227, 227, 222, [992,1015,1,993,1015,2]],
      [201, 200, 202, [1022,945,2,1023,945,3]]
    ] };

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, copied
       with the people: laid only on a body given `P.lift5`: nobody here) */
    const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3(), _lfC = new THREE.Vector3(), _lfU = new THREE.Vector3(), _lfQ = new THREE.Quaternion(), _lfR = new THREE.Quaternion();
    function liftInit5(P, O) {
      const bone = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const S = {};
      for (const sd of ['Left', 'Right']) {
        const up = bone(new RegExp('^(mixamorig:?)?' + sd + 'Arm$')), fo = bone(new RegExp('^(mixamorig:?)?' + sd + 'ForeArm$')), hd = bone(new RegExp('^(mixamorig:?)?' + sd + 'Hand$'));
        if (!up || !fo || !hd || fo.parent !== up) { console.warn(P.key + ': no ' + sd + ' arm to lift'); continue; }
        S[sd[0]] = { up, fo, hd, sv: new THREE.Quaternion(), on: false };
      }
      P.lift5 = { S, O, take: Object.assign({}, O.takes) };
    }
    function liftLay5(P) {
      const H = P.lift5; if (!H) return;
      let k = 0; for (const n in H.take) k += (P.w[n] || 0) * H.take[n];
      if (H.O.rise && P.rise && P.w.rise > 0) k += Math.max(0, P.w.rise - (P.riseK || 0));
      if (!(k > 1e-4)) return; k = Math.min(1, k);
      for (const sd in H.S) {
        const R = H.S[sd], deg = +H.O[sd] || 0; if (!deg) continue;
        R.up.updateWorldMatrix(true, true);
        R.up.getWorldPosition(_lfA); R.fo.getWorldPosition(_lfB); R.hd.getWorldPosition(_lfC);
        _lfU.subVectors(_lfB, _lfA); _lfC.sub(_lfB);                 // (the upper arm, shoulder to elbow; the forearm, elbow to wrist)
        const ax = _lfU.cross(_lfC); if (ax.lengthSq() < 1e-10) continue;   // (a straight arm has no hinge to read)
        ax.normalize();                                              // (u x f: a turn about it by a positive angle bends the elbow more)
        R.up.getWorldQuaternion(_lfQ); ax.applyQuaternion(_lfQ.invert());    // (in the upper arm's frame, the forearm's parent)
        _lfR.setFromAxisAngle(ax, deg * Math.PI / 180 * k);
        R.sv.copy(R.fo.quaternion); R.fo.quaternion.premultiply(_lfR); R.on = true;
        R.fo.updateWorldMatrix(false, true);
      }
    }
    function liftBack5(P) { const H = P.lift5; if (!H) return; for (const sd in H.S) { const R = H.S[sd]; if (R.on) { R.fo.quaternion.copy(R.sv); R.on = false; } } }

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    /* (the roles, who wears each until its body lands, and what is declared: a_roles.js, read before build()) */
    function castOne(name) {
      const R = ROLES[name].use, sk = {}; if (R.full) sk[0] = R.full; if (R.mid) sk[2] = R.mid;
      const o = { y: 0, take: R.rest, talk: R.talk || null, skins: sk, blobW: 0.75, blobD: 0.55, pace: true };
      if (R.meshy) { o.hdBones = ['Spine', 'neck', 'Head']; if (R.talk) o.headDamp = { [R.talk]: [0.5] }; }
      const P = mkPerson(R.key, 0, 0, 0, o);
      P.name54 = name; P.takes54 = R;
      P.ht = null;                                                 // (R45 to R55 of episode 5 chapter 1: no code pass on a hand made here)
      /* (R7 of the last chapter: in PLAY a person can be seen from anywhere, so one speaks there without the talking take's
         gesture, which presses an elbow or a hand into its own body on some of these rigs; the films show the gesture only
         where its arms have been measured clear: tools/probes/armclip.js, the tracker's CP3.4) */
      P.stillTalk = true;
      P.hidden = true; P.group.visible = false;
      return P;
    }
    const NINE = ['ryan', 'jason', 'lily', 'desmond', 'benny', 'rose', 'meiling', 'ravi', 'mala'];
    for (const n of NINE) cast[n] = castOne(n);

    /* ================================================================ THE NIGHT ON THE LIVING (seen in the game's own pictures,
       15 Dec 2026, his R41: beside the cold ghosts the nine looked lit by a flash; a white tee was white in the dark
       between two lamps). The road's lamps are painted light (v9.4: no light is added), and painted light falls on the
       ground only: the people were lit by the sky's two lights alone, the same at every step. Now each of the nine
       carries THE LAMPS' LIGHT ON ITS OWN PAINT: one colour its picture is multiplied by after its lights are summed
       (a patch on its standard materials, its own copies: a clone shares its paint, v9.1), set before every drawing
       from where it stands: warm sodium under a lamp, falling off to a cool dark between two, stuttering with a lamp
       that stutters, nothing from a dead one. In the village (the hawker centre's tubes, the car park's lamps) and in
       his flat the next morning the colour is exactly 1: nothing there changes by a bit. */
    const NIGHT54 = { dark: [0.30, 0.33, 0.43], hill: [0.42, 0.44, 0.53], lit: [1.0, 0.86, 0.63], reach: 12.5, pow: 1.3, village: [22, 44] };
    function nightOwn(P) { if (!P.nt54) P.nt54 = { uNt54: { value: new THREE.Color(1, 1, 1) } };
      P.group.traverse(q => { if (!q.isMesh || q.userData.nt54) return; q.userData.nt54 = 1;
        q.material = Array.isArray(q.material) ? q.material.map(m => m.clone()) : q.material.clone();
        for (const m of [].concat(q.material)) { mats.push(m); if (!m.isMeshStandardMaterial) continue;
          const prev = m.onBeforeCompile, pk = m.customProgramCacheKey, U = P.nt54;
          m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); const at = '#include <opaque_fragment>'; if (sh.fragmentShader.indexOf(at) < 0) return;
            sh.uniforms.uNt54 = U.uNt54; sh.fragmentShader = 'uniform vec3 uNt54;\n' + sh.fragmentShader.replace(at, 'outgoingLight *= uNt54;\n' + at); };
          m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':nt54'; }; m.needsUpdate = true; } }); }
    for (const n of NINE) whenReady(cast[n], () => nightOwn(cast[n]));
    let nightN54 = 0;
    /* (run by the world's tick before every drawing, in play and in a film alike: b_world.js worldTick) */
    function nightTick() {
      const N = NIGHT54, morning = lookNameW === 'MORNING'; nightN54++;
      for (const n of NINE) { const P = cast[n]; if (!P || !P.nt54 || !P.ready) continue;
        /* (a lighter or a fuller body of his that landed later: laid on it the frame it lands, not some frames after:
           build 50's first pictures had the nine as bright as before, their middle bodies having landed after the patch) */
        { const nl = (P.lv[0] ? 1 : 0) + (P.lv[1] ? 2 : 0) + (P.lv[2] ? 4 : 0) + (P.lv[3] ? 8 : 0) + (P.model ? P.model.children.length * 16 : 0); if (nl !== P.ntL54 || (nightN54 & 63) === 0) { P.ntL54 = nl; nightOwn(P); } }
        const c = P.nt54.uNt54.value, x = P.group.position.x, z = P.group.position.z;
        if (morning || x > 150 || !P.group.visible) { c.setRGB(1, 1, 1); continue; }
        let k = 0;
        for (const Lp of LAMPS) { if (Lp.st === 'dead') continue; const d = Math.hypot(x - Lp.x, z - Lp.z); if (d >= N.reach) continue;
          const q = Math.pow(1 - d / N.reach, N.pow) * (Lp.st === 'flick' ? Lp.fk : 1) * (Lp.k == null ? 1 : Lp.k); if (q > k) k = q; }
        /* (the road's own metres under him, looked for near where he was last frame; one who has been PUT elsewhere,
           a phase's placing or a film's, reads far off the road there and is looked for along its whole length) */
        let R = roadNear(x, z, P.ns54); if (Math.abs(R.d) > 16) R = roadNear(x, z); P.ns54 = R.s;
        const v0 = (R.s - N.village[0]) / (N.village[1] - N.village[0]), v1 = v0 < 0 ? 0 : v0 > 1 ? 1 : v0, v = v1 * v1 * (3 - 2 * v1);
        /* (at the hill's foot no lamp stands and the sky over the hill is lit from below: its dark is a little lighter) */
        const h0 = (R.s - (RS.bend + 4)) / 16, h1 = h0 < 0 ? 0 : h0 > 1 ? 1 : h0, hf = h1 * h1 * (3 - 2 * h1);
        const d0 = N.dark[0] + (N.hill[0] - N.dark[0]) * hf, d1 = N.dark[1] + (N.hill[1] - N.dark[1]) * hf, d2 = N.dark[2] + (N.hill[2] - N.dark[2]) * hf;
        c.setRGB(1 + (d0 + (N.lit[0] - d0) * k - 1) * v, 1 + (d1 + (N.lit[1] - d1) * k - 1) * v, 1 + (d2 + (N.lit[2] - d2) * k - 1) * v); } }

    /* ================================================================ THE LINE BEHIND HIM (the plan's 9.1: two by two, at his
       pace, never overtaking). Who walks where: on the way IN Auntie Lily keeps her nephew right behind the Brother, and
       Desmond walks in the middle, as he said; on the way BACK Ryan is last, alone, Auntie Lily just ahead of him.
       A place in the line is a row and a side: row r stands ROW metres behind the row before it, the two of a row 0.55 m
       either side of the footway's middle; a last one alone walks its middle */
    const LINE = {
      in:   ['lily', 'ryan', 'jason', 'meiling', 'desmond', 'rose', 'benny', 'ravi', 'mala'],
      back: ['jason', 'meiling', 'rose', 'benny', 'desmond', 'ravi', 'mala', 'lily', 'ryan']
    };
    const ROW = 1.55, SIDE = 0.55;
    /* where the i-th of a line of n stands when the line's head is at s and it runs `dir` along the road (-1: toward the
       village, the walk in; 1: toward the hospital, the walk back): its s, its d, and the turn that faces it along the walk */
    function lineSpot(i, n, s, dir) {
      const row = Math.floor(i / 2), alone = (i === n - 1) && (n % 2 === 1);
      const sp = s + dir * row * ROW, d = alone ? 0 : (i % 2 === 0 ? -SIDE : SIDE);
      return { s: sp, d, ry: dir < 0 ? faceIn(sp) : faceOut(sp) };
    }
    function lineStand(order, s, dir, skip) {
      order.forEach((n, i) => { if (skip && skip.includes(n)) return; const q = lineSpot(i, order.length, s, dir), [x, z] = roadPos(q.s, q.d); standAt(cast[n], { x, z, ry: q.ry }); });
    }

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.in; worldAt = p;
      if (p === 'turn') {
        /* the eight ahead of him toward the village, turned back; Ryan alone at the lamp's edge, his body to the tree */
        lineStand(LINE.back.filter(n => n !== 'ryan'), st.line.s, st.line.dir);
        const [rx, rz] = roadPos(st.ryan.s, st.ryan.d), [tx, tz] = roadPos(RS.tree, RS.treeD);
        standAt(cast.ryan, { x: rx, z: rz, ry: Math.atan2(tx - rx, tz - rz) });
      } else lineStand(p === 'in' ? LINE.in : LINE.back, st.line.s, st.line.dir);
      if (place && st.at) { const A = stationAt(st.at); yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.05; }
    }
    function worldFrame(wdt, st) {
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldRest(); worldPhase('in', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
    /* ================================================================ THE PLAY (masters/v32.0/parts/c_play.js: the plan's 8, 9
       and 10)
       THE PHASES (each a save): in -> fence -> back -> turn.
         in     THE WALK IN, "CLEAR THE PATH" (the plan's 9.1): from the village's last lamp. "Everybody wearing your amulet?";
                the nine fall in behind him two by two; his chant begins at the second lamp; three heavy places, each cleared
                with BLOW (the chapter's button, only with his LP Phiboon on); the plane, the bus stop, the taxi; THE TREE the
                first time (no BLOW; the look up and Spirit Vision each answered once); the bend; at the hill's foot THE
                FENCE's film (`fence`), `fence` booked before it
         fence  AFTER THE FENCE: he at the stair's foot turned back; "Lead everyone back to Changi Village."; the nine loose
                behind him; at lamp B the walk back's game, `back` booked as he reaches it
         back   KEEP THEM WALKING (the plan's 9.2, his pick): its instructions and START; the run held as it begins
                (kit.losePoint: every save in it is its start); lapses, presses, the count, his own look; four notices and
                he begins again at lamp B; past lamp A the eight file past him, Ryan has stopped, THE TURN's film (`turn`),
                `turn` booked before it
         turn   the decision (the plan's 10), opened as the film ends; opened again from Ryan himself
       A Continue lands at the START of its phase. The phase string is the save's only receipt (v7.3).
       THIS IS THE TRACKER'S M1 SKELETON: every phase is reachable and each game is played in its plain form (the line
       behind him, the heavy places and BLOW, the lapses and their presses, the count, the loss). What M6 adds is said
       where it goes: the dust in the torch's beam, the lamps burning low, the gold breath, the rings over the people,
       the darkening at the top of the picture, the taxi and the plane, every sound */
    const W = DATA.words;
    const PHASES = ['in', 'fence', 'back', 'tree', 'turn'];
    /* (the way back's game keeps its place in the mark: the stretch reached, and how many of the nine had stopped by
       then: c_zgame.js rgCheckpoint) */
    const RECEIPTS = { in: [], fence: [], back: ['st1', 'st2', 'st3', 'st4', 'bk1', 'bk2', 'bk3'], tree: ['bk1', 'bk2', 'bk3'], turn: ['bk1', 'bk2', 'bk3'] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'ROAD';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'in', f = new Set(tag.split(',').filter(Boolean));   // (a chapter-start save, no phase, begins the walk in)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet; the order that was up is done, and the
       new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      phase = p; play.found = new Set();
      if (kit) { kit.setPhase(p + ':'); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
    }

    /* ---------------------------------------------------------------- the light by where he is on the road (the chapter's own
       presets: the village's edge, the road, under the tree, the hill's foot), eased as he walks from one into the next */
    function lookAt0(name, secs = 0) { lookName = name; worldLook(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || ROAD, secs); }
    const placeLook = (s) => (phase === 'tree' ? 'TREE' : s < 36 ? 'VILLAGE' : (s > RS.limb[0] - 8 && s < RS.limb[1] + 6) ? 'TREE' : s > RS.bend + 12 ? 'HILL' : 'ROAD');

    /* ---------------------------------------------------------------- the chapter's clock and its one voice at a time
       (chapter 3's queue, as episode 4 and episode 5's chapters copy it). The clock runs in play only, on wall time, so a
       panel stands it still while a voice plays on (v21.21); the line queue and every timer of the play run on it. */
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0, src: null, name: null };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; speak.src = null; speak.name = null; }
    const lineBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0;
    /* A LINE WHOSE TAKE HAS NOT LANDED IS SHOWN: its words at the foot of the screen for its length, under who says them */
    function showLine(name) {
      const L = LINES[name];
      if (!L || !kit || !kit.captions) return;
      kit.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.4, text: L[2], sub: WHO[L[0]] || '' }]);
    }
    /* WHO SAYS IT TALKS FROM THE LINE'S OWN START and rests after (v11.4), and looks at the lens */
    const SPEAKER = { ry: () => cast.ryan, js: () => cast.jason, ly: () => cast.lily, ds: () => cast.desmond, bn: () => cast.benny, rs: () => cast.rose, ml: () => cast.meiling };
    function speakerStarts(name) {
      const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      if (P.talkTake && !walkerOf(P) && !P.stillTalk) talk(P, SECS[name] || 2.5);
      gaze(P, 'lens', { secs: 0.7, reach: 0.7 });
      after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && P.gaze.target === 'lens') gaze(P, null, { secs: 1.0 }); });
    }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length; a line with no take
       yet (not in VOICED) is shown at once; a voiced line whose bytes have not landed is held a while and then shown, so a
       beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = (silent) => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); speakerStarts(name); if (silent) showLine(name); if (onStart) onStart(); };
      if (!VOICED.has(name)) { start(true); return true; }
      if ((soundOff && soundOff()) || !worldSfx) { start(false); return true; }
      { const src = worldSfx(name, vol, 1, pan); if (src) { speak.src = src; speak.name = name; start(false); return true; } }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 6.0 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (soundOff && soundOff()) { speak.pending = null; q.start(false); return; }
      if (dayClock.t > q.give) { speak.pending = null; q.start(true); return; }
      const src = worldSfx(q.name, q.vol, 1, q.pan);
      if (src) { speak.pending = null; speak.src = src; speak.name = q.name; q.start(false); }
      else speak.until = dayClock.t + 0.2;
    }
    /* (R41, Chad, 12 Dec 2026: "Same for every hit the player gets, but maybe more like an ughh sound": a hit landing while he
       is speaking knocks the words out of him: his line taken down in 60 ms (the engine's own `__g`, "so a caller can ramp it
       down instead of cutting it dead") and the window it held let go, so his grunt is heard alone; `who` names whose line
       may be cut (his own, at a hit; anyone's, as he faints)) */
    function cutLine(who) {
      const s = speak.src, n = speak.name;
      if (!s || !n || dayClock.t >= speak.voiceTo || (who && !n.startsWith(who))) return false;
      try { const g = s.__g && s.__g.gain, ac = s.context, t = ac ? ac.currentTime : 0;
        if (g && ac) { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.06); }
        s.stop(ac ? t + 0.08 : 0); } catch (e) { }
      speak.src = null; speak.name = null; speak.voiceTo = dayClock.t; speak.until = dayClock.t;
      return true;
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
    /* a line of the script, by its key; a person's line heard from where they stand */
    function say(name) { if (!LINES[name]) console.warn('e5c4: no line ' + name + ' in the script'); queueLine(name); }
    function sayFrom(P, name) { if (!LINES[name]) console.warn('e5c4: no line ' + name + ' in the script'); queueLine(name, null, 1, P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0); }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next, o = {}) {
      const run = play.run, go = () => { if (live(run)) next(); };
      if (!kit || !kit.film || !kit.film(key, Object.assign({ onDone: go, layFirst: true }, o))) go();
    }

    /* ================================================================ WHERE HE IS ON THE ROAD, AND WHAT HE PRESSES */
    const _hv = new THREE.Vector3();
    /* a mark pressed as the thing itself (a tap or a click within a share of the screen of where it is drawn) */
    const markHit = (posF, frac = 0.09) => function (x, y) {
      const p = posF(), r = Math.min(innerWidth, innerHeight) * frac;
      camera.updateMatrixWorld();
      _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < r;
    };
    /* does he face a point (level): the angle between where he looks and where it is, within `cone` radians */
    function faces(x, z, cone) {
      const fx = -Math.sin(yaw.rotation.y), fz = -Math.cos(yaw.rotation.y), dx = x - myX(), dz = z - myZ(), L = Math.hypot(dx, dz) || 1;
      return Math.acos(Math.max(-1, Math.min(1, (fx * dx + fz * dz) / L))) <= cone;
    }
    /* HIS PLACE ON THE ROAD, read every frame of play: his s and d, the furthest he has led the line the way it is going
       (`dir` 1 toward the hospital, -1 back toward the village) */
    const lead = { s: RS.spawn, d: 0, far: RS.spawn, dir: 1 };
    function leadTick() {
      const q = roadNear(myX(), myZ(), lead.s); lead.s = q.s; lead.d = q.d;
      lead.far = lead.dir > 0 ? Math.max(lead.far, q.s) : Math.min(lead.far, q.s);
    }
    function leadSet(s, dir) { lead.s = lead.far = s; lead.d = 0; lead.dir = dir; }

    /* ================================================================ R17 (CLAUDE.md, "A HAND IS SHOWN ONLY WHERE IT CAN BE
       SHOWN RIGHT"): NO HAND OF HIS IS DRAWN. What he carries floats in the hands' own scene (the lens's frame), found once
       through the engine's right arm, as episode 5's chapters float theirs (flRoot, flShow, flPutAway); his arms are kept out
       of the hands' root while the chapter plays (flNoArms) and given back as it is left */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    /* (what he carries in a film's hands' scene and where it floats: the endings' bowl and dipper are M7's) */
    const FLOAT54 = {};
    function flRoot() {
      if (FL.root) return FL.root;
      if (!kit || !kit.hold) return null;
      const a = new THREE.Group(); kit.hold(a, { hand: 'right', bare: true });
      let q = a; while (q.parent && !q.parent.isScene) q = q.parent;
      kit.hold(null, { hand: 'right' });
      if (q !== a && q.parent && q.parent.isScene && q.parent !== scene) FL.root = q;
      return FL.root;
    }
    const hasLight = (c) => { let y = false; c.traverse(q => { if (q.isLight) y = true; }); return y; };
    function flShow(g, A, k) {
      const root = flRoot(); if (!root || !g || !A) return;
      if (g.parent !== root) root.add(g);
      if (FL.rootVis == null) FL.rootVis = root.visible;
      root.visible = true; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0);
      const mine = new Set(FL.held.keys());
      for (const c of root.children) if (!mine.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
      g.visible = k > 0.001;
      g.position.set(A.at[0], A.at[1] - 0.35 * (1 - smo(c01(k))), A.at[2]);
      g.rotation.set(A.tilt, 0, 0);
    }
    function flPutAway(g) {
      if (g && g.parent) g.parent.remove(g);
      if (g) FL.held.delete(g);
      if (FL.held.size) return;
      if (FL.root && FL.rootVis != null) FL.root.visible = FL.rootVis; FL.rootVis = null;
    }
    function flNoArms(st) {
      if (st === 'cine') return;
      const root = FL.root || (st === 'play' ? flRoot() : null); if (!root) return;
      for (const c of root.children) if (!FL.held.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
    }
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT54[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }

    /* ================================================================ THE NINE BEHIND HIM (the plan's 9.1: "Nine people walk
       behind him two by two at his pace, each at their own take's walking speed, each solid (he cannot walk through them,
       they cannot walk through him), stopping when he stops, never overtaking"). Each has a PLACE IN THE LINE (c_cast.js
       lineSpot) that follows the furthest he has led; each walks the footway's own line toward its place at the pace its
       own walk covers the ground (the people's machinery's `pace`, read from the planted foot: never a speed made up),
       picking up and easing down, its take played at the speed it is really moving so its feet keep to the ground; each a
       solid column that follows it and is never shut over him (a solid moved onto him would hold him in it), and a step
       that would bring one onto him waits. On wall time (v7.1). A film never asks this: it is moved only in play */
    const FOL = [];
    const FOL_GAP = 2.3, FOL_HALF = 0.2, FOL_REACH = FOL_HALF + 0.14 + 0.06, FOL_ACC = 2.0, FOL_DEC = 1.8;
    const folSolid = NINE.map(() => solidBox(FOL_HALF * 2, 2.2, FOL_HALF * 2, 0, -5, 0));
    const walkerOf = (P) => FOL.find(F => F.P === P && F.walking) || null;
    function folPace(F) { const tk = F.P.takes54.walk, pc = F.P.pace && F.P.pace[tk]; return pc > 0.3 ? Math.max(0.7, Math.min(1.6, pc)) : 1.15; }
    /* the line as a phase begins: who is where (c_cast.js has just stood them there), and which way it walks */
    function folSet(order, s, dir, skip) {
      folOff(); FOL.length = 0;
      order.forEach((n, i) => { if (skip && skip.includes(n)) return; const q = lineSpot(i, order.length, s, dir);
        FOL.push({ P: cast[n], name: n, i, s: q.s, d: q.d, v: 0, still: 9, held: false, face: null, stopAt: null, walking: false, sol: folSolid[NINE.indexOf(n)], on: false, sx: 0, sz: 0 }); });
    }
    function folOff() { for (const F of FOL) if (F.on) { F.sol.position.y = -5; if (typeof reblock === 'function') reblock(F.sol, true); F.on = false; } }
    function folSolidTick(F) {
      const P = F.P, x = P.group.position.x, z = P.group.position.z, r = FOL_HALF + 0.14 + 0.02;
      if (P.hidden || (Math.abs(myX() - x) < r && Math.abs(myZ() - z) < r)) { if (F.on) { F.sol.position.y = -5; if (typeof reblock === 'function') reblock(F.sol, true); F.on = false; } return; }
      if (F.on && Math.abs(F.sx - x) < 0.004 && Math.abs(F.sz - z) < 0.004) return;
      F.sol.position.set(x, 1.1, z);
      if (typeof reblock === 'function') reblock(F.sol, false);
      F.on = true; F.sx = x; F.sz = z;
    }
    function folTick(wdt) {
      if (!FOL.length) return;
      const dt = Math.min(0.1, wdt), dir = lead.dir, px = myX(), pz = myZ();
      for (const F of FOL) {
        const P = F.P; if (!P || !P.ready || P.hidden) continue;
        const row = Math.floor(F.i / 2), slot0 = lead.far - dir * (FOL_GAP + row * ROW);
        /* (one who stops at a place goes no further than it: Ryan, under the limb, on the way back) */
        const slot = F.stopAt == null ? slot0 : dir > 0 ? Math.min(slot0, F.stopAt) : Math.max(slot0, F.stopAt);
        const togo = F.held ? 0 : (slot - F.s) * dir, pace = folPace(F);
        let v = Math.min(pace, Math.sqrt(2 * FOL_DEC * Math.max(0, togo - 0.05)), F.v + FOL_ACC * dt);
        if (togo <= 0.05) v = 0;
        const ns = F.s + dir * v * dt, [nx, nz] = roadPos(ns, F.d);
        /* (a step TOWARD him that would bring this one's solid onto him waits; one away from him never does) */
        if (v > 0 && Math.abs(px - nx) < FOL_REACH + 0.2 && Math.abs(pz - nz) < FOL_REACH + 0.2
            && Math.hypot(px - nx, pz - nz) < Math.hypot(px - P.group.position.x, pz - P.group.position.z)) v = 0;
        F.v = v;
        if (v > 0.02) { F.s = ns; F.still = 0; } else F.still += wdt;
        const [x, z] = roadPos(F.s, F.d), want = F.face != null ? F.face : (dir > 0 ? faceIn(F.s) : faceOut(F.s));
        put(P, x, z, P.group.rotation.y + angTo(P.group.rotation.y, want) * Math.min(1, wdt * 5), 0);
        const tk = P.takes54.walk, act = P.acts && P.acts[tk];
        if (v > 0.08) { if (!F.walking) { take(P, tk, 0.3); F.walking = true; } if (act) act.timeScale = Math.max(0.34, Math.min(1.15, v / pace)); }
        else if (F.walking && F.still > 0.25) { if (act) act.timeScale = 1; rest(P, 0.4); F.walking = false; }
        folSolidTick(F);
      }
    }
    function folReset() { folOff(); for (const F of FOL) { const a = F.P && F.P.acts && F.P.acts[F.P.takes54.walk]; if (a) a.timeScale = 1; } FOL.length = 0; }
    const folOf = (name) => FOL.find(F => F.name === name) || null;

    /* ================================================================ HIS LP PHIBOON AMULET (the plan's 8: "If the player's own
       is not on, the objective asks him to wear it; BLOW can only come with it on", as he asked for the last chapter: R34
       there). The engine's item `amulet`, the bag carrying it since episode 1. A player who has none (a chapter opened from
       the selector) is given his, in the bag. Read off the bag every frame (v11.6) */
    const AMULET = 'amulet';
    const amuletOn = () => !!(kit && kit.equipped && kit.equipped(AMULET));
    function amuletReady() { if (kit && kit.has && kit.give && !amuletOn() && !kit.has(AMULET)) kit.give(AMULET); }

    /* ================================================================ BLOW (the chapter's button: in the screen's middle, a
       little low, gold; pressed as the finger comes down, so a tap made with the other thumb on the stick counts: the last
       chapter's R14 and R24, the engine's 86th seam) */
    const blowIcon = (() => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
      x.strokeStyle = '#fff0c4'; x.lineCap = 'round'; x.lineJoin = 'round';
      x.lineWidth = 6; x.beginPath(); x.arc(22, 48, 9, 0, Math.PI * 2); x.stroke();
      x.lineWidth = 5;
      for (const [y, L] of [[30, 54], [48, 64], [66, 50]]) { x.beginPath(); x.moveTo(38, y); x.bezierCurveTo(38 + L * 0.35, y - 8, 38 + L * 0.65, y + 8, 38 + L, y); x.stroke(); }
      return c; })();
    function blowButton(on) {
      if (!kit || !kit.button) return;
      if (!on) { kit.button('blow', null); return; }
      kit.button('blow', { icon: blowIcon, label: W.blowLabel, key: 'Space', wait: 0, pulse: true, down: true, mid: true, onPress: () => blow() });
    }
    function blowWhy(text) { if (kit && kit.pop && dayClock.t >= IN.hint) { kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.6, key: 'blow54' }); IN.hint = dayClock.t + 0.9; } }

    /* ================================================================ PLAY 1 · THE WALK IN, "CLEAR THE PATH" (the plan's 9.1;
       no fail). What he learns by playing it is the case's own sentence: the chanting is not random; it comes where the dark
       is heavy, and the urge to blow comes only where something needs clearing.
       THE SIGNAL: his chant (a loop, the play's mixer sets its level from `IN.chantK`: how near a heavy place is, from 14 m;
       under the tree, its highest). THE HEAVY PLACES: three, their spots from a seeded stream inside fixed stretches (the
       same on a replay after reset). BLOW is offered within 7 m of one, with his amulet on, and clears it when he faces it.
       Led into one uncleared, the group shivers and it lets go once the line has passed. Nothing fails.
       THE TREE: the chant at its highest and BLOW never offered; his look risen into the branches and Spirit Vision opened
       there are each answered once, so the rule of the way back is taught on the way in, before it can cost anything (v8.7) */
    const HV = { hear: 14, reach: 7, cone: 0.62, into: 2.2 };
    const IN = { on: false, done: new Set(), hv: [], q: 54, chantK: 0, taught: false, briefing: false, worn: false, asked: false, btn: false,
                 cleared: 0, recharge: 0, hint: 0, upT: 0, upSaid: false, svSaid: false };
    const inRnd = () => ((IN.q = (IN.q * 9301 + 49297) % 233280) / 233280);
    const SPOT = { stair: (() => { const [x, z] = roadPos(RS.stair - 3, 0); return { x, y: 1.4, z }; })(),
                   village: (() => { const [x, z] = roadPos(RS.spawn - 6, 0); return { x, y: 1.4, z }; })() };
    function inObjective() {
      if (!kit || phase !== 'in' || play.busy || !IN.asked) return;
      if (!IN.worn) { kit.objective(W.objWear); kit.waypoint(null); if (kit.urge) kit.urge(AMULET); return; }
      if (kit.urge) kit.urge(null);
      kit.objective(W.objLead); kit.waypoint(SPOT.stair);
    }
    function inBegin() {
      phase = 'in'; lookAt0('VILLAGE'); warm('in');
      worldPhase('in'); folSet(LINE.in, STATION.in.line.s, STATION.in.line.dir); leadSet(STATION.in.at.s, 1);
      Object.assign(IN, { on: true, done: new Set(), q: 54, chantK: 0, taught: false, briefing: false, asked: false, btn: false, cleared: 0, recharge: 0, hint: 0, upT: 0, upSaid: false, svSaid: false });
      IN.hv = RS.heavy.map(([a, b], i) => { const s = a + (b - a) * inRnd(), d = i === 1 ? 3.6 + 2.4 * inRnd() : -1.2 + 2.2 * inRnd(), [x, z] = roadPos(s, d); return { i, s, d, x, z, st: 0 }; });
      amuletReady(); IN.worn = amuletOn();
      const run = play.run;
      after(0.8, () => { if (!live(run)) return;
        say('zv54i1'); sayFrom(cast.rose, 'rs54i1'); sayFrom(cast.desmond, 'ds54i1'); sayFrom(cast.benny, 'bn54i1');
        andThen(() => { IN.asked = true; inObjective(); }); });
    }
    /* what happens where, as he leads the line past it (each once: `IN.done`) */
    const IN_BEATS = [
      [RS.spawn + 11, 'led', () => say('zv54i2')],
      [RS.chant, 'chantOn', () => { say('zv54i3'); sayFrom(cast.ryan, 'ry54i1'); say('zv54i4'); sayFrom(cast.desmond, 'ds54i2'); }],
      [RS.plane, 'plane', () => { sayFrom(cast.jason, 'js54i1'); sayFrom(cast.lily, 'ly54i1'); sayFrom(cast.meiling, 'ml54i1'); }],
      [RS.limb[0] - 2, 'tree', () => say('zv54i8')],
      [RS.hill + 2, 'fence', () => toFence()]
    ];
    const underTree = (s) => s > RS.limb[0] - 8 && s < RS.limb[1] + 5;
    /* THE INSTRUCTIONS, the first time his chant quickens (the plan's 9.1), in the small window at the screen's foot, with
       its picture and START (v8.7, v18.2); the words for a finger wherever the engine treats the device as a phone */
    function teach() {
      IN.briefing = true; play.busy = true;
      const run = play.run, finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      const brief = W.evClearBrief + '\n' + (finger ? W.evClearTouch : W.evClearKey);
      const go = () => { if (!live(run)) return; IN.taught = true; IN.briefing = false; play.busy = false; say('zv54i5'); inObjective(); };
      if (kit && kit.event) kit.event({ kind: 'guard', label: W.evClearTitle, demo: 'blow', brief, low: true }).then(go, go); else go();
    }
    function blow() {
      if (!IN.on || IN.recharge > 0 || !IN.worn) return false;
      IN.recharge = 1.0;
      sfx54('u54blow', 0.8, 0);
      let H = null, nd = 1e9; for (const h of IN.hv) { if (h.st >= 2) continue; const d = distTo(h.x, h.z); if (d < nd) { nd = d; H = h; } }
      if (!H || nd > HV.reach + 0.5) return true;                  // (nothing to clear: his breath goes out, nothing more)
      if (!faces(H.x, H.z, HV.cone)) { blowWhy(W.blowFace); return true; }
      H.st = 2; IN.cleared++;
      sfx54('u54clear', 0.7, panTo(H.x, H.z));
      if (IN.cleared === 1) say('zv54i6'); else if (IN.cleared === 2) say('zv54i7');
      return true;
    }
    /* IS HIS LOOK IN THE BRANCHES: the middle of his view, as a ray, against the tree's crown (a ball over its trunk and
       the long low limb's own, across the footway and the road): 0 clear, toward 1 as it goes in. The play warns from
       above 0 and counts from a half (c_play.js: the walk back). The balls are the fig's own, measured on its model
       (masters/v32.0/props/make.sh): its crown from 7.6 to 19 m, 6.4 m bankward of the trunk to 13 m roadward; its limb
       6.9 m up, reaching 13 m toward the road */
    const CROWN = (() => { const [x, z] = roadPos(RS.tree, RS.treeD + 1.5), [lx, lz] = roadPos(RS.tree, RS.treeD + 7.2); return [{ x, y: 13, z, r: 8.6 }, { x: lx, y: 7.4, z: lz, r: 4.6 }]; })();
    const _lk = new THREE.Vector3(), _lo = new THREE.Vector3();
    function lookInBranches() {
      camera.getWorldPosition(_lo); camera.getWorldDirection(_lk);
      let best = 0;
      for (const C of CROWN) { const ox = C.x - _lo.x, oy = C.y - _lo.y, oz = C.z - _lo.z, t = ox * _lk.x + oy * _lk.y + oz * _lk.z; if (t <= 0) continue;
        const miss = Math.sqrt(Math.max(0, ox * ox + oy * oy + oz * oz - t * t)); best = Math.max(best, c01(1.35 - miss / C.r)); }
      return best;
    }
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    function inTick(wdt) {
      if (!IN.on || phase !== 'in' || getState() !== 'play') return;
      IN.recharge = Math.max(0, IN.recharge - wdt);
      const worn = amuletOn(); if (worn !== IN.worn) { IN.worn = worn; inObjective(); }
      if (play.busy) return;
      for (const [s, id, fn] of IN_BEATS) if (lead.far >= s && !IN.done.has(id)) { IN.done.add(id); fn(); if (phase !== 'in') return; }
      /* the heavy places: the nearest one not yet cleared */
      let H = null, nd = 1e9;
      for (const h of IN.hv) { if (h.st >= 2) continue; if (lead.far > h.s + HV.hear) { h.st = 3; continue; }   // (led past it: it lets go once the line has passed)
        const d = distTo(h.x, h.z); if (d < nd) { nd = d; H = h; } }
      const tree = underTree(lead.s);
      IN.chantK = !IN.done.has('chantOn') ? 0 : tree ? 1 : H ? 0.25 + 0.6 * c01(1 - nd / HV.hear) : 0.25;
      if (H && nd < HV.hear && !IN.taught && !IN.briefing && IN.done.has('chantOn') && !lineBusy()) { teach(); return; }
      const can = IN.taught && IN.worn && !!H && nd < HV.reach && !tree;
      if (can !== IN.btn) { IN.btn = can; blowButton(can); }
      if (H && H.st === 0 && nd < HV.into) { H.st = 1; sayFrom(cast.rose, 'rs54i2'); if (kit && kit.award) kit.award('sanity', -2); }
      /* under the tree, the first time: his look in the branches, and his sight opened there */
      if (tree) {
        if (lookInBranches() > 0.5) { IN.upT += wdt; if (IN.upT > 0.5 && !IN.upSaid) { IN.upSaid = true; say('zv54i9'); if (kit && kit.award) kit.award('sanity', -2); } } else IN.upT = 0;
        if (visOpen() && !IN.svSaid) { IN.svSaid = true; if (kit && kit.vision) kit.vision(false); say('zv54i10'); }
      }
    }
    function inStop() { IN.on = false; IN.btn = false; blowButton(false); if (kit && kit.urge) kit.urge(null); }
    /* THE FENCE's film from play (the plan's 8, F1): `fence` booked before it, so a game closed in it comes back after it */
    function toFence() {
      inStop(); book('fence'); play.busy = true; folOff();
      film('fence', () => fenceBegin(), {});
    }

    /* ================================================================ PLAY 2 · AFTER THE FENCE (the plan's 8, P2's first row):
       he at the stair's foot turned back toward the village, the nine loose behind him; "Lead everyone back to Changi
       Village."; at lamp B the game */
    function fenceBegin() {
      phase = 'fence'; play.busy = false; lookAt0('HILL'); warm('fence');
      worldPhase('fence'); folSet(LINE.back, STATION.fence.line.s, STATION.fence.line.dir); leadSet(STATION.fence.at.s, -1);
      if (kit) { kit.objective(W.objBack); kit.waypoint(SPOT.village); }
    }
    function fenceTick() {
      if (phase !== 'fence' || play.busy || getState() !== 'play') return;
      /* (the way back's game begins at the stair's foot, where the film left him: the plan's 9.3.3, stretch 0) */
      book('back'); railsBegin(false);
    }

    /* ================================================================ PLAY 3 · THE WAY BACK is the rails' game (c_zgame.js:
       railsBegin at the stair's foot, then THE TURN's film and the tree, bossBegin). The first game written here, KEEP
       THEM WALKING (the plan's 9.2: nine people looked after without looking up, each lapse settled by a press), was
       replaced at his word (R8 to R34 of docs/V32.0-E5C4-PLAN.md) and stayed dormant behind a switch until the rails'
       game played through; it was taken out whole on 15 Dec 2026 (the tracker's M6b.6): its code, its two things to
       press, its fifteen lines and its words. Git keeps it (the commit before that one). */

    /* ================================================================ THE DECISION (the plan's 10): opened as THE TURN's film
       ends, he at lamp A turned back to Ryan. Not timed; the world is held while the panel is open (v11.4); opened again
       from Ryan himself (d_play.js: the pile is live only while the question stands) */
    function turnBegin() {
      phase = 'turn'; play.busy = false; lookAt0('TREE'); warm('turn');
      worldPhase('turn'); folReset();
      const run = play.run;
      after(0.6, () => { if (live(run)) openDecision(); });
    }
    function openDecision() {
      decOpen = true;
      if (visOpen() && kit && kit.vision) kit.vision(false);
      if (getState() === 'play') startDecision();
    }
    function onVision(on) {}

    /* ================================================================ THE PLAY'S SOUND (the plan's 14). Every sound is named
       once in a_sounds.js (U54_SOUNDS); a sound not made yet plays nothing (SND54). The beds eased by place and beat */
    function sfx54(name, vol, pan = 0, rate = 1) { if (SND54.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, rate, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    /* (a bed's short name is never a sound's name: the assembler reads quoted names) */
    const BED_NAMES = ['vil', 'road', 'tree', 'hill', 'min', 'mbk', 'chnt'];
    const BED_SND = { vil: 'u54bvillage', road: 'u54broad', tree: 'u54btree', hill: 'u54bhill', min: 'u54min', mbk: 'u54mback', chnt: 'u54chant' };
    const BED_EASE = { vil: 2.0, road: 2.0, tree: 1.5, hill: 2.0, min: 2.5, mbk: 2.0, chnt: 0.8 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {} };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B0 = DATA.ambience.beds;
      /* THERE IS ALWAYS MUSIC (CLAUDE.md, R56 of the last chapter): every phase's beds carry a music bed, never a room tone
         alone: the walk in's (u54min) from the village to the fence, the walk back's (u54mback) from the fence to the
         question, held under the question for as long as he takes. The insects go quiet under the tree; the chant through
         him by how near a heavy place is */
      if (BED_ON.has(st) && phase) {
        const lk = placeLook(lead.s);
        want.vil = lk === 'VILLAGE' ? 0.5 : 0; want.road = lk === 'ROAD' ? 0.5 : lk === 'VILLAGE' ? 0.2 : 0; want.tree = lk === 'TREE' ? 0.5 : 0; want.hill = lk === 'HILL' ? 0.45 : 0;
        if (phase === 'in') { want.min = 1; want.chnt = IN.chantK; }
        else { want.mbk = 1; want.chnt = phase === 'fence' ? 0.3 : 0; }
      }
      for (const n of BED_NAMES) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / BED_EASE[n])); if (B0[BEDS.at[n]]) B0[BEDS.at[n]][1] = SND54.has(BED_SND[n]) ? BEDS.mix[n] : 0; }
    }
    function soundReset() { scStop(); for (const k of BED_NAMES) BEDS.mix[k] = 0; for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2) */
    const LINE_WARM = { in: /^(zv|ry|js|ly|ds|bn|rs|ml)54i\d+$/, fence: /^zv54b1$/, back: /^(zv|ry|js|ly|ds|bn|rs|ml)54b\d+$/, tree: /^(zv|ry|ly)54t\d+$/, turn: /^zv54[A-D]$/ };
    function warm(p) {
      if (!warmSounds) return;
      const list = Object.keys(LINES).filter(n => LINE_WARM[p] && LINE_WARM[p].test(n) && VOICED.has(n));
      for (const s of U54_SOUNDS) list.push(s);
      if (list.length) warmSounds(list.filter(n => VOICED.has(n) || SND54.has(n)));
    }

    /* ---------------------------------------------------------------- the things he can press: none of the chapter's own in
       play (the walk in is played with BLOW, the chapter's button; the way back and the tree with a tap on the picture and
       the rails' own buttons). The first way-back game's two (the one who had lapsed, and Ryan) went out with it */
    const hotspots = [];
    /* the later ground the walk test enters (v26.18): the walk back's game at lamp B, the nine behind him there (the ground
       after the fence has nothing of its own to press and the same walls: the first frame's flood covers it, and its
       arrival, the stair's foot, is one of the stage's `arrivals`) */
    GROUNDS.push({ what: 'the walk back (lamp B)', enter() { setPhase('back'); }, ready() { return phase === 'back'; } });

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    function storyTick(wdt) { leadTick(); if (phase && !play.busy) { const want = placeLook(lead.s); if (want !== lookName) lookAt0(want, 3.0); }
      folTick(wdt); inTick(wdt); fenceTick(); }
    function fxTick(wdt, st) { flTick(wdt, st); bedsTick(wdt, st); scTick(wdt, st); }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk test's
       later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is covered, and
       anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'in'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.press) kit.press(0, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      if (kit.urge) kit.urge(null);
      inStop(); railsStop(); bossStop(); folReset();
      flRestore();
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      WORLD.rest();
      if (R.p === 'in') inBegin();
      else if (R.p === 'fence') { book('fence'); fenceBegin(); }
      else if (R.p === 'back') { book('back'); play.found = new Set(R.found); saveMark(); railsBegin(true); }
      else if (R.p === 'tree') { book('tree'); play.found = new Set(R.found); saveMark(); bossBegin(); }
      else { book('turn'); play.found = new Set(R.found); saveMark(); turnBegin(); }
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      IN.q = 54;
      leadSet(RS.spawn, 1);
      lookAt0('ROAD');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, lead: { s: +lead.s.toFixed(2), d: +lead.d.toFixed(2), far: +lead.far.toFixed(2), dir: lead.dir },
                                    line: FOL.map(F => [F.name, +F.s.toFixed(1), F.walking ? 1 : 0, F.held ? 1 : 0]),
                                    walkIn: { on: IN.on, chant: +IN.chantK.toFixed(2), taught: IN.taught, worn: IN.worn, cleared: IN.cleared, heavy: IN.hv.map(h => [+h.s.toFixed(1), +h.d.toFixed(1), h.st]), btn: IN.btn },
                                    rails: railsSnap() }; }
    /* ================================================================ THE FILMS' PICTURES (masters/v32.0/parts/c_yfilm.js: the
       plan's 13). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (the plan's 4.6): EVERY SHOT IS HIS EYES, but one: the three seconds from above, through the
       leaves, down at Ryan's upturned face (THE TURN). A shot is a track of keys (each key's eye, its aim and its lens for a
       phone, fp, and a desk, fd), eased between keys; a key marked `cut` is jumped to. LAW 1: no frame of any film looks
       into the tree's branches, and its top edge stays under them (measured before it ships: the plan's 13 and 17).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks.
       THIS IS THE TRACKER'S M1 SKELETON: every film runs its whole clock with every line in its place, on plain held shots.
       Their direction (the long takes, the torch up the stair, the walk out at a walker's pace, the water) is M7's */
    const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };
    const PLAYFOV1 = 72;
    /* his look D's face and hands unlit at the level the light asks (chapter 5's R33 measure: night 0.55, the evening 0.7,
       dusk 0.8, day 1), wherever a film sets the light; the play's own light is PLAY's (said in FILMS.md) */
    const PHO_LEVEL1 = { VILLAGE: 0.7, ROAD: 0.6, TREE: 0.55, HILL: 0.55, MORNING: 1 };
    function f1PhoLevel(name) { if (typeof phoLook === 'object' && phoLook && phoLook.level) phoLook.level.value = PHO_LEVEL1[name] != null ? PHO_LEVEL1[name] : 1; }
    function f1Look(name, secs = 0) { if (F1.lit !== name) { F1.lit = name; f1PhoLevel(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || ROAD, secs); } }
    function f1Lens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    /* the rig at an eye, aimed at a point (yaw turns, pitch tilts: a turn of 0 looks toward -z) */
    function f1Aim(p, q, roll = 0) {
      yaw.position.set(p[0], p[1], p[2]);
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz)); camera.rotation.z = roll;
    }
    /* (the levels of the people and the things for THIS frame's lens, never the last one's: v24.22) */
    function f1Levels() { camera.updateMatrixWorld(true); lodTick(); peopleLevels(); }
    const f1v = (o) => (typeof o === 'function' ? o() : o);
    /* A SHOT SOLVED FOR THE SCREEN IT IS DRAWN ON (chapter 5's fmHold, R25; CLAUDE.md v21.8): a key's `hold` lists places
       [x, y, z, r] that must stand inside 0.86 of the half-width and F1BAND (0.74; 0.88 until v29.1) of the half-height of THIS screen; the eye is drawn
       back along its own line of sight until they do (at most `back`, 0.6 m unless said: these are his eyes, a lean, never a
       walk), never through a solid (it stops 0.3 m short and the lens widens for the rest, to `fmax`) */
    const _f1E = new THREE.Vector3(), _f1R = new THREE.Ray(), _f1H = new THREE.Vector3();
    /* (v29.1, R124: tools/probes/holdband.mjs) THE HEIGHT A HELD POINT MAY STAND AT, inside the film's black bars: they
       cover 11 % of the screen at the top and at the bottom (shell.html .cineBar), so 0.78 of the half-height is all that is
       seen, and a point held to 0.88 stood under a bar (Grace's hair through the cord film's shots of her); 0.74 keeps a
       held thing a little clear of the bar's edge */
    const F1BAND = 0.74;
    const f1Short = new WeakSet();                       // (the keys whose hold no lens within their fmax can keep: said once each)
    let f1Solids = null;
    function f1PullOf(K) {
      const H = K && K.hold ? f1v(K.hold) : null; if (!H || !H.length) return 0;
      camera.updateMatrixWorld(true); camera.getWorldPosition(_f1E);
      const e = camera.matrixWorld.elements, th = Math.tan(camera.fov * Math.PI / 360), tw = th * camera.aspect;
      let d = 0;
      for (const h of H) { if (!h) continue; const dx = h[0] - _f1E.x, dy = h[1] - _f1E.y, dz = h[2] - _f1E.z, r = h[3] || 0;
        const z = -(dx * e[8] + dy * e[9] + dz * e[10]); if (z <= 0.05) continue;
        const x = dx * e[0] + dy * e[1] + dz * e[2], y = dx * e[4] + dy * e[5] + dz * e[6];
        d = Math.max(d, (Math.abs(x) + r) / (tw * 0.86) - z, (Math.abs(y) + r) / (th * (h[4] || K.band || F1BAND)) - z); }
      return Math.min(K.back != null ? K.back : 0.6, Math.max(0, d));
    }
    function f1NeedTh(K) {
      const th0 = Math.tan(camera.fov * Math.PI / 360), H = K && K.hold ? f1v(K.hold) : null; if (!H || !H.length) return th0;
      camera.getWorldPosition(_f1E); const e = camera.matrixWorld.elements; let th = th0;
      for (const h of H) { if (!h) continue; const dx = h[0] - _f1E.x, dy = h[1] - _f1E.y, dz = h[2] - _f1E.z, r = h[3] || 0;
        const z = -(dx * e[8] + dy * e[9] + dz * e[10]); if (z <= 0.05) continue;
        const x = dx * e[0] + dy * e[1] + dz * e[2], y = dx * e[4] + dy * e[5] + dz * e[6];
        th = Math.max(th, (Math.abs(x) + r) / (z * 0.86 * camera.aspect), (Math.abs(y) + r) / (z * (h[4] || K.band || F1BAND))); }
      return th;
    }
    /* EACH KEY'S HOLD IS SOLVED AT THE KEY'S OWN POSE (its eye, its aim, its lens, on this screen), and a move between two
       keys eases from the one solved eye to the other: a pull re-solved from wherever a move has got to went there and back
       (the crane on a phone, 27 Nov: its eye 9.09 -> 9.31 -> 9.05 m along the street as the pull grew faster than the move,
       and on a desk 7.07 -> 7.82 -> 6.61 m across it), so the keys' own answers are what is eased (v25.5: a fit is a smooth
       function of the clock). Answers the world offset of the eye and the lens the key is drawn with */
    const _f1Sv = { p: new THREE.Vector3(), ry: 0, rx: 0, rz: 0, f: 0 };
    /* A KEY'S OWN AIM AND HOLD FOR A PHONE (`atP`, `holdP`; 27 Nov, photographed: on a phone, a third of a desk's width, the
       keepsake's first shot could hold his teacher's face or his open hand, never both, and held neither): a key that names
       them is aimed and held by them on a narrow screen, and by `at` and `hold` on a wide one */
    /* the aim point `a` seen from `e`, raised so the look tilts up by `deg` more (its distance kept) */
    function f1Tilt(e, a, deg) {
      const D = Math.hypot(a[0] - e[0], a[2] - e[2]), p0 = Math.atan2(a[1] - e[1], Math.max(1e-3, D));
      return [a[0], e[1] + D * Math.tan(p0 + deg * Math.PI / 180), a[2]];
    }
    const f1Shape = (K, nar) => (K && nar && (K.atP || K.holdP) ? Object.assign({}, K, { at: K.atP || K.at, hold: K.holdP || K.hold }) : K);
    function f1Solve(K0, nar) {
      const K = f1Shape(K0, nar), f0 = nar ? K.fp : K.fd, out = { x: 0, y: 0, z: 0, f: f0 };
      if (!K.hold) return out;
      _f1Sv.p.copy(yaw.position); _f1Sv.ry = yaw.rotation.y; _f1Sv.rx = pitch.rotation.x; _f1Sv.rz = camera.rotation.z; _f1Sv.f = camera.fov;
      f1Lens(f0);
      if (K.yaw != null || !K.at) { const p = f1v(K.eye), [yw, pt] = f1KeyYP(K); yaw.position.set(p[0], p[1], p[2]); yaw.rotation.y = yw; pitch.rotation.x = pt; camera.rotation.z = K.roll || 0; }
      else f1Aim(f1v(K.eye), f1v(K.at), K.roll || 0);
      camera.updateMatrixWorld(true);
      const d = f1PullOf(K);
      if (d > 1e-4) {
        camera.getWorldPosition(_f1E);
        const e = camera.matrixWorld.elements; _f1R.origin.copy(_f1E); _f1R.direction.set(e[8], e[9], e[10]).normalize();
        if (!f1Solids) { f1Solids = []; for (const s of solids) { s.updateWorldMatrix(true, false); f1Solids.push(new THREE.Box3().setFromObject(s)); } }
        let dd = d;
        for (const bb of f1Solids) { if (bb.containsPoint(_f1E)) continue; const hit = _f1R.intersectBox(bb, _f1H); if (hit) dd = Math.min(dd, Math.max(0, _f1E.distanceTo(hit) - 0.3)); }
        out.x = _f1R.direction.x * dd; out.y = _f1R.direction.y * dd; out.z = _f1R.direction.z * dd;
        /* (v29.1, R124: tools/probes/holdband.mjs) the lens widens for whatever the pull could not hold, wherever the pull
           stopped: at a solid, or at `back`. It widened only at a solid, so a pull that ran out at `back` held nothing more
           and the hold failed without a word (the cord film's shots of Grace: Marcus, standing behind the sofa, out of the
           top of a desk's frame to 1.19 of the half-height, the lens left at 40). Where the pull holds every point the lens
           asked for is kept exactly (f1NeedTh answers it unchanged) */
        yaw.position.addScaledVector(_f1R.direction, dd); camera.updateMatrixWorld(true);
        /* (and only where the widening HOLDS them, within the key's fmax: a lens widened to fmax that still cannot hold a point
           turned a clean single into a face cut by the edge (the keepsake's first desk shot, aimed at Grace, 44 -> 60 with his
           teacher's face still half out); such a key keeps the lens it asked for and says so once) */
        const fn = 2 * Math.atan(f1NeedTh(K)) * 180 / Math.PI;
        if (fn <= (K.fmax || 76) + 1e-6) { if (fn > out.f) out.f = fn; }
        /* (said once for each key as written: on a phone f1Shape hands a fresh copy each frame, and a note keyed on the copy
           was printed every frame of the shot, holdband on build 5) */
        else if (!f1Short.has(K0)) { f1Short.add(K0); console.warn('e5c4 film: the hold of shot "' + K.name + '" at ' + K.t.toFixed(1) + ' s needs ' + fn.toFixed(1) + ' degrees, past its fmax ' + (K.fmax || 76) + ': the lens left as asked'); }
      }
      yaw.position.copy(_f1Sv.p); yaw.rotation.y = _f1Sv.ry; pitch.rotation.x = _f1Sv.rx; camera.rotation.z = _f1Sv.rz; f1Lens(_f1Sv.f);
      camera.updateMatrixWorld(true);
      return out;
    }
    /* the eased offset of two keys' solved eyes laid on the eye a move has reached, and the lens drawn at least as wide as
       the two keys' solved lenses eased (u the move's own share) */
    function f1Hold(A, B, u, nar) {
      if (!(A && A.hold) && !(B && B.hold)) return;
      const sA = f1Solve(A, nar), sB = B ? f1Solve(B, nar) : sA, w = B ? u : 0;
      yaw.position.x += lp(sA.x, sB.x, w); yaw.position.y += lp(sA.y, sB.y, w); yaw.position.z += lp(sA.z, sB.z, w);
      const f = lp(sA.f, sB.f, w); if (f > camera.fov + 1e-3) f1Lens(f);
      camera.updateMatrixWorld(true);
    }
    function f1KeyYP(K) { if (K.yaw != null) return [K.yaw, K.pitch || 0];
      const p = f1v(K.eye), q = f1v(K.at), dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; return [Math.atan2(-dx, -dz), Math.atan2(dy, Math.hypot(dx, dz))]; }
    const f1Bad = new Set();
    /* the track: `K` a list of keys { t, name, eye, at (or yaw, pitch), fp, fd, roll, cut, hold, back, fmax, band, flow, stop }.
       Between two keys the eye, the aim, the lens and the roll ease (smoothstep); a run of keys marked `flow` is ONE move,
       passing through each key at a speed taken from the keys either side (chapter 5's R169: a cubic with Catmull-Rom's
       tangents on the clock), resting only at a key marked `stop` and at the run's ends */
    function f1Track(t, K) {
      for (let j = 1; j < K.length; j++) if (K[j].t < K[j - 1].t) { const w = (K[j - 1].name || '') + '@' + K[j - 1].t.toFixed(2) + ' > ' + (K[j].name || '') + '@' + K[j].t.toFixed(2);
        if (!f1Bad.has(w)) { f1Bad.add(w); console.error('e5c4: a film\'s camera keys run backwards in time: ' + w); } }
      let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;
      const nar = isNarrow(), A = f1Shape(K[i], nar), B = f1Shape(K[i + 1], nar);
      if (!B || B.cut) {
        f1Lens(nar ? A.fp : A.fd);
        if (A.yaw != null || !A.at) { const p = f1v(A.eye), [yw, pt] = f1KeyYP(A); yaw.position.set(p[0], p[1], p[2]); yaw.rotation.y = yw; pitch.rotation.x = pt; camera.rotation.z = A.roll || 0; }
        else f1Aim(f1v(A.eye), f1v(A.at), A.roll || 0);
        f1Hold(A, null, 1, nar);
        F1.shot = A.name || ''; return;
      }
      if (A.flow && B.flow && A.at && B.at && A.yaw == null && B.yaw == null) {
        const P0 = !A.cut && K[i - 1] && K[i - 1].flow ? f1Shape(K[i - 1], nar) : null, P3 = K[i + 2] && K[i + 2].flow && !K[i + 2].cut ? f1Shape(K[i + 2], nar) : null;
        const val = (X) => { const e = f1v(X.eye), a = f1v(X.at); return [e[0], e[1], e[2], a[0], a[1], a[2], nar ? X.fp : X.fd, X.roll || 0]; };
        const vA = val(A), vB = val(B), dt = Math.max(1e-3, B.t - A.t), n = vA.length;
        const m0 = new Array(n).fill(0), m1 = new Array(n).fill(0);
        if (P0 && !A.stop) { const v0 = val(P0), d = Math.max(1e-3, B.t - P0.t); for (let j = 0; j < n; j++) m0[j] = (vB[j] - v0[j]) / d; }
        if (P3 && !B.stop) { const v3 = val(P3), d = Math.max(1e-3, P3.t - A.t); for (let j = 0; j < n; j++) m1[j] = (v3[j] - vA[j]) / d; }
        const sx = c01((t - A.t) / dt), s2 = sx * sx, s3 = s2 * sx, h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + sx, h01 = 3 * s2 - 2 * s3, h11 = s3 - s2;
        const v = vA.map((a, j) => h00 * a + h10 * dt * m0[j] + h01 * vB[j] + h11 * dt * m1[j]);
        f1Lens(v[6]); f1Aim([v[0], v[1], v[2]], [v[3], v[4], v[5]], v[7]);
        f1Hold(A, B, smo(sx), nar);
        F1.shot = (A.name || '') + '>' + (B.name || ''); return;
      }
      const x0 = c01((t - A.t) / Math.max(1e-3, B.t - A.t)), u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : smo(x0);
      f1Lens(lp(nar ? A.fp : A.fd, nar ? B.fp : B.fd, u));
      const pe = lp3(f1v(A.eye), f1v(B.eye), u);
      if (A.yaw != null || B.yaw != null || !A.at || !B.at) { const [ya, pa] = f1KeyYP(A), [yb, pb] = f1KeyYP(B);
        yaw.position.set(pe[0], pe[1], pe[2]); yaw.rotation.y = ya + angTo(ya, yb) * u; pitch.rotation.x = lp(pa, pb, u); camera.rotation.z = lp(A.roll || 0, B.roll || 0, u); }
      else f1Aim(pe, lp3(f1v(A.at), f1v(B.at), u), lp(A.roll || 0, B.roll || 0, u));
      f1Hold(A, B, u, nar);
      F1.shot = (A.name || '') + '>' + (B.name || '');
    }
    /* the view a phase begins in (the snapshot the engine restores at a film's end), as a key */
    const f1SnapKey = (t, name = 'play') => { const s = F1.s; return s && s.yawPos ? { t, name, eye: [s.yawPos.x, s.yawPos.y, s.yawPos.z], yaw: s.yawRot, pitch: s.pitchX, fp: PLAYFOV1, fd: PLAYFOV1 } : null; };
    const f1Run = (t, t0, t1, a, b) => lp(a, b, smo(c01((t - t0) / Math.max(1e-3, t1 - t0))));
    const f1Ping = (t, from, len, secs) => from + len * (0.5 - 0.5 * Math.cos(Math.PI * 2 * t / secs));
    /* a smooth bump: 0 before t0, up to 1 over `a`, held, down to 0 over `b` before t1 */
    const f1Env = (t, t0, t1, a = 0.4, b = 0.4) => smo(c01((t - t0) / Math.max(1e-3, a))) * (1 - smo(c01((t - t1 + b) / Math.max(1e-3, b))));
    /* WHERE A PERSON'S HEAD IS, FOR A SHOT OR A LOOK: where the film stands him (his group) at the height named, never his
       LIVING head (v25.5: a shot whose aim rides a talking head sways with his take) */
    function f1Head(P, fb, h) { if (P && P.ready && P.group.visible) { const g = P.group.position; return [g.x, h != null ? g.y + h : (fb ? fb[1] : 1.55), g.z]; } return fb; }
    const f1Show = (P, on) => { if (!P) return; P.hidden = !on; if (P.ready) P.group.visible = on; };
    const f1Bone = (P, nm) => { if (!P || !P.bone) return null; const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };

    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    const P3 = (s, d, y) => { const [x, z] = roadPos(s, d); return [x, y, z]; };
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment */
    function standF(P, x, z, ry, t, tk) {
      if (!P) return;
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const T = tk || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) pose(P, T, t, true);
    }
    function hideF(P) { if (P) { P.hidden = true; P.group.visible = false; } }
    function lineF(order, s, dir, t, skip) {
      order.forEach((n, i) => { if (skip && skip.includes(n)) { return; } const q = lineSpot(i, order.length, s, dir), [x, z] = roadPos(q.s, q.d); standF(cast[n], x, z, q.ry, t + i * 0.37); });
    }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* (`post`, laid on the lens AFTER the track has written it; `onEnd`, what the film gives back as it ends; a look may be
       a function of the film's clock) */
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); folOff(); },
        frame(t) {
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(typeof lk === 'function' ? lk(t) : lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          if (post) post(t);
          f1Levels();
        },
        end() { F1.film = ''; if (kit && kit.press) kit.press(0); if (onEnd) onEnd(); }
      };
    }
    const headOf = (st, y = 1.5) => [st.x, y, st.z];

    /* ================================================================ F0 · AFTER DINNER (the plan's 8; its clock OP54 is
       z_tail.js's): black, the hawker centre's noise; the picture comes up on his eyes: nine people in a loose ring on the
       pavement under the tube lights, the stalls behind them. ONE LONG TAKE: his eyes go from speaker to speaker as a
       person's would. Ryan half a step outside the ring, looking past the car park at the dark line of trees. At its end
       his eyes turn from the light to the road */
    const RING = (() => {
      const c = roadPos(RS.ring, 0), me = roadPos(RS.ring + 2.9, 0.3), a0 = Math.atan2(c[0] - me[0], c[1] - me[1]);
      const order = ['benny', 'rose', 'lily', 'ryan', 'jason', 'meiling', 'desmond', 'ravi', 'mala'], at = {};
      order.forEach((n, i) => { const a = a0 - 1.75 + 3.5 * i / (order.length - 1), r = n === 'ryan' ? 2.95 : 2.15 + (i % 2) * 0.3;
        const x = c[0] + Math.sin(a) * r, z = c[1] + Math.cos(a) * r;
        at[n] = { x, z, ry: n === 'ryan' ? faceIn(RS.ring) - 0.5 : Math.atan2(c[0] - x, c[1] - z) }; });
      return { c, me, at, order };
    })();
    const WHO_KEY = { ry: 'ryan', js: 'jason', ly: 'lily', ds: 'desmond', bn: 'benny', rs: 'rose', ml: 'meiling' };
    function ringF(t) { for (const n of RING.order) { const q = RING.at[n]; standF(cast[n], q.x, q.z, q.ry, t + RING.order.indexOf(n) * 0.41); } }
    function picOpen(T) {
      const eye = [RING.me[0], EYE, RING.me[1]], mid = [RING.c[0], 1.45, RING.c[1]];
      const keys = [keyAt(0, 'ring', eye, mid, { cut: true, fp: 66, fd: 56 })];
      /* his eyes to whoever speaks, a third of a second into their line; back to the ring's middle for his own */
      for (const n of SAID.open) { if (T[n] == null) continue; const w = WHO_KEY[LINES[n][0]];
        keys.push(keyAt(T[n] + 0.35, 'to ' + (w || 'ring'), eye, w ? headOf(RING.at[w]) : mid, { fp: 64, fd: 54 })); }
      keys.push(keyAt(T.turn, 'ring', eye, headOf(RING.at.ryan), { fp: 64, fd: 54 }));
      keys.push(keyAt(T.road, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58 }));
      keys.push(keyAt(T.end, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 70, fd: 60 }));
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t); });
    }

    /* ================================================================ F1 · THE FENCE (the plan's 8; its clock FN54 is
       z_tail.js's): his eyes: the foot of a long stair; his torch goes up it, step by step, along its one rusted rail, to a
       fence across the top of the slope, a blue board that answers the light, and above it a white wall with the words
       CHANGI HOSPITAL and a window with no glass. Then round to the group at the stair's foot, lit by their own phones.
       One slow take. Play takes it at the stair's foot, turned back toward the village */
    const FENCE = (() => {
      const order = ['jason', 'rose', 'benny', 'meiling', 'lily', 'desmond', 'ryan', 'ravi', 'mala'], at = {};
      const spots = [[-3.2, 1.3], [-4.6, 0.2], [-4.0, 2.0], [-2.4, -0.2], [-5.6, 1.2], [-6.6, 0.3], [-6.2, 2.1], [-7.6, 1.1], [-8.2, 0.0]];
      order.forEach((n, i) => { const [x, z] = roadPos(RS.stair + spots[i][0], spots[i][1]), top = roadPos(RS.stair, XS.left - 6);
        at[n] = { x, z, ry: Math.atan2(top[0] - x, top[1] - z) }; });
      return { at, order };
    })();
    function fenceF(t) { for (const n of FENCE.order) { const q = FENCE.at[n]; standF(cast[n], q.x, q.z, q.ry, t + FENCE.order.indexOf(n) * 0.43); } }
    function picFence(T) {
      const eye = P3(RS.stair - 1.4, -0.5, EYE), dA = XS.left - 0.6, dB = XS.left - 0.4 - HILLTOP.run;
      const foot = P3(RS.stair, dA, 0.5), top = P3(RS.stair, dB + 0.4, HILLTOP.rise + 1.2), wall = P3(RS.stair - 2, dB - 7, HILLTOP.rise + 5.5);
      const grp = P3(RS.stair - 4.6, 1.0, 1.4), A = stationAt(STATION.fence.at);
      const keys = [
        keyAt(0, 'stair', eye, foot, { cut: true, fp: 62, fd: 52 }),
        keyAt(T.top, 'stair', eye, top, { fp: 56, fd: 46 }),
        keyAt(T.wall, 'wall', eye, wall, { fp: 56, fd: 46 }),
        keyAt(T.group, 'group', eye, grp, { fp: 64, fd: 54 })
      ];
      for (const n of SAID.fence) { if (T[n] == null || T[n] < T.group) continue; const w = WHO_KEY[LINES[n][0]];
        keys.push(keyAt(T[n] + 0.35, 'to ' + (w || 'group'), eye, w ? headOf(FENCE.at[w]) : grp, { fp: 62, fd: 52 })); }
      keys.push(keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 4, 1.4, A.z - Math.cos(A.ry) * 4], { fp: 72, fd: 72 }));
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('fence', keys, [[0, 'HILL']], (t) => { fenceF(t); });
    }

    /* ================================================================ F2 · THE TURN (the plan's 8; its clock TN54 is
       z_tail.js's): his eyes turn back down the path. Ryan stands alone at the lamp's edge, his face lifted, lit orange down
       one side. Ahead, the torch pools on the road stop moving, one by one. The chant stops. THE ONLY CUT OF THE SCENE: from
       above, through leaves, straight down at Ryan's upturned face, small, looking into the lens. Three seconds. Back to his
       eyes. Play takes it there, the question open */
    const TURNAT = (() => { const A = stationAt(STATION.turn.at), [rx, rz] = roadPos(STATION.turn.ryan.s, STATION.turn.ryan.d), [tx, tz] = roadPos(RS.tree, RS.treeD);
      return { A, ryan: { x: rx, z: rz, ry: Math.atan2(tx - rx, tz - rz) } }; })();
    function turnF(t) {
      lineF(LINE.back.filter(n => n !== 'ryan'), STATION.turn.line.s, STATION.turn.line.dir, t);
      standF(cast.ryan, TURNAT.ryan.x, TURNAT.ryan.z, TURNAT.ryan.ry, t);
    }
    function picTurn(T) {
      const A = TURNAT.A, R = TURNAT.ryan, eye = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const ahead = P3(STATION.turn.line.s - 3, 0.2, 1.3);
      const keys = [
        keyAt(0, 'ahead', eye, ahead, { cut: true, fp: 66, fd: 56 }),
        keyAt(T.look, 'ryan', eye, rface, { fp: 56, fd: 46 }),
        keyAt(T.above - 0.01, 'ryan', eye, rface, { fp: 52, fd: 42 }),
        /* the one cut: from above, through the leaves, straight down at his face (the limb's height, a little off the
           plumb line so his face is seen and not the top of his head) */
        keyAt(T.above, 'above', [R.x + 0.5, 6.4, R.z + 0.9], rface, { cut: true, fp: 38, fd: 30 }),
        keyAt(T.back - 0.01, 'above', [R.x + 0.45, 6.2, R.z + 0.85], rface, { fp: 36, fd: 28 }),
        keyAt(T.back, 'ryan', eye, rface, { cut: true, fp: 54, fd: 44 }),
        keyAt(T.end, 'hand', eye, rface, { fp: 72, fd: 72 })
      ];
      return stubFilm('turn', keys, [[0, 'TREE']], (t) => { turnF(t); });
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 11; their clocks
       are y_endings.js's): each a run of held places by its clock's marks, the people where the story has them:
       under the tree (his eyes on Ryan), the walk out, the village's lights, the next morning at his door, the altar, the
       balcony, the door again. In every ending his eyes stay off the tree and the frame's top edge stays under its
       branches. THE M1 SKELETON: one picture-maker for the four; M7 gives each its own (CP7.5 to CP7.8) */
    const FLAT = WORLD_AT.flat;
    const FLATAT = { eye: [FLAT.x, EYE, FLAT.z - 1.2], door: [FLAT.x, 1.5, FLAT.z + 5], altar: [FLAT.x - 3.6, 1.2, FLAT.z + 1.0], balcony: [FLAT.x + 0.4, 1.0, FLAT.z - 4.6],
                     lily: { x: FLAT.x - 0.5, z: FLAT.z + 3.6, ry: Math.PI }, ryan: { x: FLAT.x + 0.5, z: FLAT.z + 3.8, ry: Math.PI },
                     rose: { x: FLAT.x + 1.4, z: FLAT.z + 4.1, ry: Math.PI }, meiling: { x: FLAT.x - 1.5, z: FLAT.z + 4.2, ry: Math.PI }, benny: { x: FLAT.x + 2.2, z: FLAT.z + 3.9, ry: Math.PI },
                     stool: { x: FLAT.x + 0.4, z: FLAT.z - 4.0, ry: 0 } };
    const END_AT_DOOR = { A: ['lily', 'ryan'], B: ['lily', 'ryan', 'rose'], C: ['lily', 'ryan'], D: ['lily', 'ryan', 'meiling', 'rose', 'benny'] };
    /* ================================================================ ENDING A'S WALK OUT, PLAYED (15 Dec 2026, the tracker's M7:
       9.3.4's last beat). He walks back to Ryan (one take at a brisk walk, his eyes on the back of Ryan's head and the hair on
       his shoulders), says "Ryan. Look at me. Walk.", and Ryan turns his face from the tree to him. Then THE FILM'S CLOCK WAITS
       at @hold (the engine's eventWait, a `yield`: held anywhere, it fills) while he walks Ryan out from under the tree with
       his eyes on the path. Its first share turns him from Ryan to the road and draws the hair up off Ryan's shoulders; Ryan
       comes to his side and walks with him. THE SHARE WALKED NEVER GOES BACK: let go and the walk stops (its bar drains), his
       eyes come up and are pulled round over his shoulder toward the tree, a red edge closes in and her laugh comes at his ear,
       Sanity paid while they are up; held again, his eyes go down and the walk goes on. If he never holds at all, Desmond comes
       back for them after 28 s and the walk goes on slowly by itself (nothing soft-locks: v7.4). The hold's state is play's
       (the event's frames); every other frame of the film is its clock's */
    const WK = {};
    const WKP = { s0: RS.ryan - 1.0, d0: -0.15, s1: RS.lampA - 0.6, d1: 0.25, turn: 0.08, fill: 10, led: 28, ledV: 0.45, pay: 2.2, payMax: 16, go: 4.3 };
    function wkReset() { Object.assign(WK, { pos: 0, up: 0, pull: 0, held: false, pressed: false, dist: 0, rDist: 0, rMove: 0, wall: 0, t0: 0, led: 0, paid: 0, owe: 0,
                                             upSaid: false, laughed: false, hairOff: 0, done: false, ft: 0, T: null }); }
    wkReset();
    /* the share of the hold that is walking (its first share is the turn), and where he and Ryan are on the footway */
    const wkU = () => c01((WK.pos - WKP.turn) / (1 - WKP.turn));
    const wkS = () => WKP.s0 + (WKP.s1 - WKP.s0) * wkU();
    function wkBob(dist, k) { const ph = dist / 0.65 * Math.PI; return [Math.sin(ph * 0.5) * 0.012 * k, Math.abs(Math.sin(ph)) * 0.026 * k - 0.013 * k]; }
    function wkEye() {
      const u = wkU(), s = wkS(), d = lp(WKP.d0, WKP.d1, smo(u)), [x, z] = roadPos(s, d), [bx, by] = wkBob(WK.dist, WK.rMove);
      const h = faceOut(s) + Math.PI / 2;
      return [x + Math.sin(h) * bx, EYE + by, z + Math.cos(h) * bx];
    }
    function wkAt() {
      const E = wkEye(), R = TURNAT.ryan, s = wkS(), [px, pz] = roadPos(s - 2.3, lp(WKP.d0, WKP.d1, smo(wkU())));
      /* the two looks as horizontal angle and pitch (never a point between them: they face opposite ways) */
      const fx = R.x - E[0], fy = 1.45 - E[1], fz = R.z - E[2], wx = px - E[0], wy = 0.15 - E[1], wz = pz - E[2];
      const hF = Math.atan2(fx, fz), pF = Math.atan2(fy, Math.hypot(fx, fz)), hW = Math.atan2(wx, wz), pW = Math.atan2(wy, Math.hypot(wx, wz));
      const tk = smo(c01(WK.pos / WKP.turn));
      /* (he turns away from the tree on his own left side, always the same way round) */
      let dH = angTo(hF, hW); if (dH < 0) dH += 2 * Math.PI; dH -= 2 * Math.PI * (dH > Math.PI * 1.02 ? 1 : 0);
      let h = hF + dH * tk, p = lp(pF, pW, tk);
      /* up: his eyes to the road ahead; pulled: round over his shoulder toward the tree, as far as a neck turns */
      const [tx, tz] = roadPos(RS.tree, RS.treeD), hT = Math.atan2(tx - E[0], tz - E[2]);
      h += angTo(h, hT) * 0.42 * WK.pull; p = lp(p, 0.05, WK.up);
      const cp = Math.cos(p);
      return [E[0] + Math.sin(h) * cp * 3, E[1] + Math.sin(p) * 3, E[2] + Math.cos(h) * cp * 3];
    }
    /* the walk back to him before the hold (the film's own clock: a brisk walk, 1.9 m a second, eased at both ends) */
    function goK() { return WK.T ? smo(c01((WK.ft - WK.T.go) / WKP.go)) : 0; }
    function goEye() {
      const A = STATION.turn.at, k = goK(), s = lp(A.s, WKP.s0, k), d = lp(A.d, WKP.d0, k), [x, z] = roadPos(s, d);
      const run = Math.abs(A.s - s), sp = Math.sin(Math.PI * k), [bx, by] = wkBob(run, sp), h = faceIn(s) + Math.PI / 2;
      return [x + Math.sin(h) * bx, EYE + by, z + Math.cos(h) * bx];
    }
    const goAt = () => { const R = TURNAT.ryan; return [R.x, 1.45, R.z]; };
    /* THE HOLD'S FRAME (the event calls it every frame it runs: wall time) */
    function wkHold(k, held) {
      const now = performance.now() / 1000, dt = WK.wall ? Math.min(0.1, now - WK.wall) : 0; WK.wall = now; if (!WK.t0) WK.t0 = now;
      if (held && !WK.pressed) { WK.pressed = true; sfx54('u54eyesdn', 0.9); }
      if (!WK.pressed && now - WK.t0 > WKP.led) WK.led = Math.min(1, WK.led + dt / 1.5);
      const was = WK.pos, L = WKP.s0 - WKP.s1;
      WK.pos = Math.max(WK.pos, k);
      if (WK.led > 0 && !held) WK.pos = Math.min(1, WK.pos + dt * WKP.ledV / L);
      const moved = WK.pos - was;
      WK.dist += moved * L; WK.rDist += moved * L * 1.12;
      WK.rMove += ((moved > 1e-5 ? 1 : 0) - WK.rMove) * Math.min(1, dt / 0.25);
      WK.held = held;
      WK.hairOff = smo(c01((WK.pos - 0.02) / 0.22));
      if (was < 0.03 && WK.pos >= 0.03) sfx54('u54hair', 0.8, 0.2);
      /* his eyes: down while he holds (or is led); up, and pulled round toward the tree, once he lets go of a hold */
      const upTo = (held || WK.led > 0 || !WK.pressed) ? 0 : 1;
      WK.up += (upTo - WK.up) * Math.min(1, dt / 0.3);
      WK.pull = upTo ? Math.min(1, WK.pull + dt / 2.6) : Math.max(0, WK.pull - dt / 0.6);
      if (WK.up > 0.5 && !WK.upSaid) { WK.upSaid = true; sfx54('u54eyesup', 0.9); }
      if (WK.up < 0.2 && WK.upSaid) { WK.upSaid = false; if (held) sfx54('u54eyesdn', 0.8); }
      if (WK.pull > 0.55 && !WK.laughed) { WK.laughed = true; sfx54('u54plaugh', 0.95, -0.55); }
      if (WK.pull < 0.08) WK.laughed = false;
      if (WK.up > 0.5 && WK.paid < WKP.payMax) { WK.owe += WKP.pay * dt; while (WK.owe >= 1 && WK.paid < WKP.payMax) { WK.owe -= 1; WK.paid += 1; if (kit && kit.award) kit.award('sanity', -1, { minigame: true }); } }
      if (kit && kit.edge) kit.edge({ color: [150, 8, 6], k: Math.min(0.85, 0.5 * WK.up + 0.4 * WK.pull), secs: 0.01, cine: true });
      /* led all the way: the walk is done without the event's own bar, so the film is let go of here (after this frame) */
      if (WK.pos >= 1 && !WK.done) { WK.done = true; if (k < 1) Promise.resolve().then(() => { if (kit && kit.abortEvent) kit.abortEvent(); }); }
    }
    /* RYAN THROUGH THE ENDING'S FIRST SCENE: facing the tree, turning to him on "Look at me", then at his side on the walk */
    function wkRyan(t, T) {
      const P = cast.ryan, R = TURNAT.ryan; if (!P) return;
      if (t < T.hold || WK.pos <= 0) {
        const tk = T.zv54A2 != null ? smo(c01((t - T.zv54A2 - 0.6) / 1.0)) : 0, ry = R.ry + angTo(R.ry, faceOut(RS.ryan)) * tk;
        standF(P, R.x, R.z, ry, t); return;
      }
      const e = smo(c01((WK.pos - 0.02) / 0.16)), sZ = wkS(), s = lp(RS.ryan, sZ - 0.45, e), d = lp(STATION.turn.ryan.d, -0.75, e), [x, z] = roadPos(s, d);
      const tk = P.takes54 && P.takes54.walk, rest = (P.takes54 && P.takes54.rest) || 'Idle_3', pace = (P.pace && tk && P.pace[tk]) || 1.2;
      P.hidden = false; put(P, x, z, faceOut(s), 0); if (P.ready) P.group.visible = true;
      if (P.acts && tk && P.acts[tk] && P.acts[rest]) pose(P, tk, WK.rDist / pace, true, rest, 1 - WK.rMove, t % 4);
      else standF(P, x, z, faceOut(s), t);
    }
    function picEndA(T) {
      wkReset(); WK.T = T;
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const others = LINE.back.filter(n => n !== 'ryan'), dI = others.indexOf('desmond'), jI = others.indexOf('jason');
      const spot = (i) => { const q = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), [x, z] = roadPos(q.s, q.d); return [x, 1.55, z]; };
      const endEye = () => { const [x, z] = roadPos(WKP.s1, WKP.d1); return [x, EYE, z]; };
      const ahead = () => P3(WKP.s1 - 12, 0.2, 1.3);
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        keyAt(T.go, 'ryan', eye0, rface, { fp: 56, fd: 46 }),
        /* the walk back to him: his eyes on the back of Ryan's head and the hair on his shoulders all the way */
        keyAt(T.go + 0.02, 'to him', goEye, goAt, { fp: 56, fd: 46 }),
        keyAt(T.go + WKP.go, 'to him', goEye, goAt, { fp: 60, fd: 50 }),
        /* the hold (the film waits here): the eye and its aim are the walk's own */
        keyAt(T.hold, 'walk him out', wkEye, wkAt, { fp: 60, fd: 50 }),
        keyAt(T.hold + 0.02, 'walk him out', wkEye, wkAt, { fp: 60, fd: 50 }),
        keyAt(T.ds54A1 + 0.35, 'desmond', endEye, spot(dI), { fp: 60, fd: 50 }),
        keyAt(T.js54A1 + 0.3, 'jason', endEye, spot(jI), { fp: 58, fd: 48 }),
        keyAt(T.zv54A3 + 0.2, 'the road', endEye, ahead, { fp: 64, fd: 54 }),
        keyAt(T.walk - 0.01, 'the road', endEye, ahead, { fp: 64, fd: 54 })
      ];
      const rest = picEnd('A', T, true);
      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('endA', keys, rest.looks, (t) => {
        WK.ft = t;
        if (t < T.walk) { lineF(others, STATION.turn.line.s, STATION.turn.line.dir, t); wkRyan(t, T); }
        else rest.onFrame(t);
      }, (t) => {
        /* the hair: on him until the hold's first share draws it up (a skip or a seek past the hold: gone) */
        hairFilm(t < T.walk, t < T.hold ? 0 : t > T.hold + 0.01 ? 1 : WK.hairOff, t);
        if (t > T.hold + 0.01 && kit && kit.edge && (WK.up > 0 || WK.pull > 0)) { WK.up = 0; WK.pull = 0; kit.edge(null); }
      }, () => { hairFilm(false); if (kit && kit.edge) kit.edge(null); });
    }
    /* the hold's event, asked for by y_endings.js at @hold (its words the sheet's: a_head.js W.walk*) */
    function walkAOpts() {
      const finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      return { kind: 'yield', label: W.walkLabel, brief: finger ? W.walkTouch : W.walkKey, demo: 'press', fill: WKP.fill, back: 0.35, auto: false,
               at: () => { const s = wkS() - 1.6, [x, z] = roadPos(s, lp(WKP.d0, WKP.d1, smo(wkU()))); return { x, y: 0.35, z }; },
               onHold: wkHold };
    }
    function walkADone() { WK.pos = 1; WK.up = 0; WK.pull = 0; WK.hairOff = 1; if (kit && kit.edge) kit.edge(null); }

    /* A PERSON WALKED BY A FILM'S CLOCK from `a` to `b` (world [x, z]) between t0 and t1, eased at both ends, the walk take's
       time read from the ground covered (P.pace), turned to `ryEnd` over 0.6 s once there; before t0 standing at a facing
       `ry0` (or the way it will walk) */
    function walkF(P, a, b, t0, t1, t, ryEnd, ry0) {
      if (!P) return;
      const k = smo(c01((t - t0) / Math.max(0.1, t1 - t0))), x = lp(a[0], b[0], k), z = lp(a[1], b[1], k), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const hd = Math.atan2(b[0] - a[0], b[1] - a[1]), mv = t > t0 && t < t1 ? Math.min(1, 3 * Math.sin(Math.PI * c01((t - t0) / (t1 - t0)))) : 0;
      let ry = hd;
      if (t <= t0 && ry0 != null) ry = ry0;
      else if (t >= t1 && ryEnd != null) ry = hd + angTo(hd, ryEnd) * smo(c01((t - t1) / 0.6));
      else if (t < t0 + 0.4 && ry0 != null) ry = ry0 + angTo(ry0, hd) * smo(c01((t - t0) / 0.4));
      const tk = P.takes54 && P.takes54.walk, rest = (P.takes54 && P.takes54.rest) || 'Idle_3', pace = (P.pace && tk && P.pace[tk]) || 1.2;
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      if (P.acts && tk && P.acts[tk] && P.acts[rest] && mv > 0.001) pose(P, tk, (L * k) / pace, true, rest, 1 - mv, t % 4);
      else if (P.acts && P.acts[rest]) pose(P, rest, t, true);
    }
    /* ================================================================ ENDING B (15 Dec 2026, the tracker's CP7.6; the plan's
       11 B): "Everybody stop. Stay where you are." He goes back fast, round Ryan, and stands between him and the tree, close,
       his eyes on Ryan's upturned face (the tree behind HIM: nothing of it in the frame). The chant comes back, louder; the lens
       closes in on the face; he blows, and the gold goes over Ryan's face; the hair is drawn up off him; Ryan's eyes come down
       to him: "...Brother?" Behind Ryan, all through it, the eight have been coming back along the path, slowly. His eyes go
       past Ryan: they stand round the two of them, under its edge, watching. One face tips up. Then another. Their questions,
       one after another, each looked at; the ring with its faces up; then his eyes go to the ground: "Don't look up." */
    const BST = (() => { const R = TURNAT.ryan, f = [Math.sin(R.ry), Math.cos(R.ry)], p2 = [R.x + f[0] * 0.95, R.z + f[1] * 0.95];
      const p0 = roadPos(STATION.turn.at.s, STATION.turn.at.d), p1 = roadPos(RS.ryan - 1.0, 0.85), c = [2 * p1[0] - (p0[0] + p2[0]) / 2, 2 * p1[1] - (p0[1] + p2[1]) / 2];
      const C = [(R.x + p2[0]) / 2, (R.z + p2[1]) / 2], A = roadPos(STATION.turn.at.s, STATION.turn.at.d), v = [A[0] - C[0], A[1] - C[1]], vl = Math.hypot(v[0], v[1]) || 1;
      const others = LINE.back.filter(n => n !== 'ryan'), ring = {};
      /* the ring: round the two of them on the village side and both sides (never between them and the tree) */
      const order = ['lily', 'jason', 'rose', 'meiling', 'benny', 'desmond', 'ravi', 'mala'];
      order.forEach((n, i) => { const ang = (-105 + 210 * i / (order.length - 1)) * Math.PI / 180, r = 2.5 + (i % 2) * 0.35, ca = Math.cos(ang), sa = Math.sin(ang);
        const dx = (v[0] * ca - v[1] * sa) / vl, dz = (v[0] * sa + v[1] * ca) / vl, x = C[0] + dx * r, z = C[1] + dz * r;
        ring[n] = { x, z, ry: Math.atan2(C[0] - x, C[1] - z) }; });
      const tipOrder = ['rose', 'meiling', 'jason', 'benny', 'lily', 'desmond', 'ravi', 'mala'];
      return { p0, c, p2, C, others, ring, tipOrder };
    })();
    function bGoK(T) { return smo(c01((WK.ft - T.go) / 4.6)); }
    function bGoEye(T) { const k = bGoK(T), u = 1 - k, x = u * u * BST.p0[0] + 2 * u * k * BST.c[0] + k * k * BST.p2[0], z = u * u * BST.p0[1] + 2 * u * k * BST.c[1] + k * k * BST.p2[1];
      const [bx, by] = wkBob(k * 9.6, Math.sin(Math.PI * k)); return [x + bx * 0.6, EYE + by, z + bx * 0.8]; }
    const ryanFace = () => { const P = cast.ryan; if (P && P.ready && P.head && P.group.visible) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_fvB); return [_fvB.x, _fvB.y + 0.04, _fvB.z]; } const R = TURNAT.ryan; return [R.x, 1.55, R.z]; };
    const _fvB = new THREE.Vector3(), _fvC = new THREE.Vector3();
    const crownPt = () => [CROWN[0].x, CROWN[0].y, CROWN[0].z];
    function picEndB(T) {
      WK.ft = 0;
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z], stand = [BST.p2[0], EYE, BST.p2[1]];
      const head = (n) => { const q = BST.ring[n]; return [q.x, 1.55, q.z]; };
      const lowAt = () => { const [x, z] = roadPos(RS.ryan - 2.0, -0.1); return [x, 0.2, z]; };
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        keyAt(T.go, 'ryan', eye0, rface, { fp: 56, fd: 46 }),
        keyAt(T.go + 0.02, 'round him', () => bGoEye(T), ryanFace, { fp: 56, fd: 46 }),
        keyAt(T.go + 4.6, 'his face', () => bGoEye(T), ryanFace, { fp: 56, fd: 46 }),
        keyAt(T.chant, 'his face', stand, ryanFace, { fp: 54, fd: 45 }),
        keyAt(T.blow, 'his face', stand, ryanFace, { fp: 44, fd: 36 }),
        keyAt(T.ry54B1 + 0.4, 'his face', stand, ryanFace, { fp: 46, fd: 38 }),
        keyAt(T.ring - 0.01, 'his face', stand, ryanFace, { fp: 50, fd: 42 }),
        keyAt(T.ring + 0.7, 'past him', stand, head('rose'), { fp: 60, fd: 50 }),
        keyAt(T.rs54B1 + 0.3, 'rose', stand, head('rose'), { fp: 58, fd: 48 }),
        keyAt(T.ml54B1 + 0.3, 'meiling', stand, head('meiling'), { fp: 58, fd: 48 }),
        keyAt(T.js54B1 + 0.3, 'jason', stand, head('jason'), { fp: 58, fd: 48 }),
        keyAt(T.zv54B3 + 0.4, 'the ring', stand, [BST.C[0] + (BST.p0[0] - BST.C[0]) * 0.18, 1.7, BST.C[1] + (BST.p0[1] - BST.C[1]) * 0.18], { fp: 68, fd: 58 }),
        keyAt(T.zv54B4, 'eyes down', stand, lowAt, { fp: 66, fd: 56 }),
        keyAt(T.walk - 0.01, 'eyes down', stand, lowAt, { fp: 66, fd: 56 })
      ];
      const rest = picEnd('B', T, true);
      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('endB', keys, rest.looks, (t) => {
        WK.ft = t;
        if (t >= T.walk) { rest.onFrame(t); return; }
        /* Ryan: faced to the tree, his face up at it until the breath, then his eyes down to the lens */
        const P = cast.ryan; standF(P, R.x, R.z, R.ry, t);
        if (P && P.ready) { const e = smo(c01((t - T.blow - 0.35) / 0.9)), cp = crownPt(); camera.getWorldPosition(_fvC);
          lookNow(P, [lp(cp[0], _fvC.x, e), lp(cp[1], _fvC.y, e), lp(cp[2], _fvC.z, e)], 1, 0.95, 0); }
        /* the eight: from where they stood by the lamp, back along the path to the ring, slowly; then their faces tip up */
        BST.others.forEach((n, i) => { const q0 = lineSpot(i, BST.others.length, STATION.turn.line.s, STATION.turn.line.dir), a = roadPos(q0.s, q0.d), q = BST.ring[n];
          walkF(cast[n], a, [q.x, q.z], T.go + 1.4 + 0.33 * i, T.ring - 0.6 + 0.12 * i, t, q.ry, q0.ry);
          const j = BST.tipOrder.indexOf(n), tip = T.ring + 0.6 + 0.55 * j;
          if (cast[n] && cast[n].ready && t > tip) lookNow(cast[n], crownPt(), smo(c01((t - tip) / 0.8)), 0.95, 0); });
      }, (t) => {
        hairFilm(t < T.walk, c01((t - T.blow - 0.3) / 0.6), t);
        /* the breath: from his mouth to Ryan's face */
        if (t > T.blow - 0.1 && t < T.blow + 1.4) { camera.getWorldPosition(_fvC); const f = ryanFace(); breathFilm(t, T.blow, [_fvC.x + (f[0] - _fvC.x) * 0.12, _fvC.y - 0.12, _fvC.z + (f[2] - _fvC.z) * 0.12], f); }
        else breathFilm(t, -99, [0, 0, 0], [0, 0, 0]);
      }, () => { hairFilm(false); breathFilm(0, -99, [0, 0, 0], [0, 0, 0]); });
    }
    /* ================================================================ ENDING C (15 Dec 2026, the tracker's CP7.7; the plan's
       11 C): he goes up beside Ryan, close, and asks it low: "Ryan. What do you see?" Ryan answers without taking his face off
       the tree. Behind them Jason comes forward along the path, looking up; Lily's "Jason, don't—". "Sitting how?" Ryan's head
       tips over, slowly, too far. Faces tip up along the line. THEN HIS OWN EYES RISE (the one look into the branches any film
       of the chapter makes, and the plan's own: the lowest limb, a fern, a darker place between two limbs; six tenths of a
       second) and he pulls them down, the picture pressing in from its edges. "It's looking at me." "Enough. Stop." Eyes down */
    const CST = (() => { const R = TURNAT.ryan, side = roadPos(RS.ryan - 0.55, 0.62), limb = roadPos(RS.tree - 6.5, RS.treeD + 3.2);
      return { side, limb: [limb[0], 6.6, limb[1]], fern: [limb[0] + 0.4, 6.2, limb[1] + 0.3] }; })();
    function picEndC(T) {
      WK.ft = 0;
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z], side = [CST.side[0], EYE, CST.side[1]];
      const others = LINE.back.filter(n => n !== 'ryan'), spot = (n) => { const i = others.indexOf(n), q = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), [x, z] = roadPos(q.s, q.d); return { x, z, ry: q.ry, s: q.s, d: q.d }; };
      const jA = spot('jason'), jB = roadPos(jA.s + 3.2, jA.d * 0.5), lily = spot('lily');
      const goEyeC = () => { const k = smo(c01((WK.ft - T.go) / 4.0)), [x0, z0] = [A.x, A.z], x = lp(x0, side[0], k), z = lp(z0, side[2], k), [bx, by] = wkBob(k * 8.4, Math.sin(Math.PI * k)); return [x + bx, EYE + by, z]; };
      const lowAt = () => { const [x, z] = roadPos(RS.ryan - 2.4, 0.1); return [x, 0.2, z]; };
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        keyAt(T.go, 'ryan', eye0, rface, { fp: 56, fd: 46 }),
        keyAt(T.go + 0.02, 'up to him', goEyeC, ryanFace, { fp: 56, fd: 46 }),
        keyAt(T.go + 4.0, 'his face', goEyeC, ryanFace, { fp: 52, fd: 44 }),
        keyAt(T.ry54C1 + 0.4, 'his face', side, ryanFace, { fp: 48, fd: 40 }),
        keyAt(T.js54C1 + 0.2, 'jason', side, () => { const P = cast.jason; if (P && P.ready && P.head) { P.head.getWorldPosition(_fvC); return [_fvC.x, _fvC.y, _fvC.z]; } return [jB[0], 1.6, jB[1]]; }, { fp: 58, fd: 48 }),
        keyAt(T.ly54C1 + 0.15, 'lily', side, [lily.x, 1.5, lily.z], { fp: 58, fd: 48 }),
        keyAt(T.zv54C2 + 0.2, 'his face', side, ryanFace, { fp: 50, fd: 42 }),
        keyAt(T.ry54C2 + 0.5, 'his face', side, ryanFace, { fp: 44, fd: 37 }),
        keyAt(T.up, 'his face', side, ryanFace, { fp: 44, fd: 37 }),
        /* his eyes rise: the lowest limb, a fern, the dark between two limbs (0.6 s up, a breath held, pulled down) */
        keyAt(T.up + 0.6, 'the branches', side, CST.limb, { fp: 50, fd: 42 }),
        keyAt(T.up + 0.95, 'the branches', side, CST.fern, { fp: 48, fd: 40 }),
        keyAt(T.up + 1.3, 'his face', side, ryanFace, { fp: 46, fd: 38 }),
        keyAt(T.ry54C3 + 0.6, 'his face', side, ryanFace, { fp: 42, fd: 35 }),
        keyAt(T.zv54C3 + 0.3, 'eyes down', side, lowAt, { fp: 62, fd: 52 }),
        keyAt(T.walk - 0.01, 'eyes down', side, lowAt, { fp: 62, fd: 52 })
      ];
      const rest = picEnd('C', T, true);
      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      const tipAt = { jason: T.js54C1 - 0.2, meiling: T.ry54C2 + 0.4, rose: T.ry54C2 + 0.9, benny: T.ry54C2 + 1.4, desmond: T.up - 0.2, lily: T.up + 0.3, ravi: T.ry54C2 + 1.9, mala: T.up + 0.1 };
      return stubFilm('endC', keys, rest.looks, (t) => {
        WK.ft = t;
        if (t >= T.walk) { rest.onFrame(t); return; }
        /* Ryan: his face on the tree all through; at "The head is like this" his head tips over, slowly, too far */
        const P = cast.ryan; standF(P, R.x, R.z, R.ry, t);
        if (P && P.ready) { lookNow(P, crownPt(), 1, 0.95, 0);
          const tip = smo(c01((t - T.ry54C2 - 1.6) / 2.4)) * (1 - smo(c01((t - T.zv54C3) / 1.2)));
          if (tip > 0 && P.head) { P.head.rotateZ(0.62 * tip); P.head.updateMatrixWorld(true); } }
        /* the line where it stood; Jason comes forward, looking up; the faces tip up one by one */
        others.forEach((n) => { const q = spot(n);
          if (n === 'jason') walkF(cast.jason, [q.x, q.z], jB, T.js54C1 - 0.4, T.js54C1 + 2.4, t, q.ry, q.ry);
          else standF(cast[n], q.x, q.z, q.ry, t + others.indexOf(n) * 0.41);
          if (cast[n] && cast[n].ready && t > tipAt[n]) lookNow(cast[n], crownPt(), smo(c01((t - tipAt[n]) / 0.9)), 0.95, 0); });
      }, (t) => {
        hairFilm(t < T.walk, c01((t - (T.walk - 1.2)) / 1.0), t);
      }, () => { hairFilm(false); });
    }
    /* ================================================================ ENDING D (15 Dec 2026, the tracker's CP7.8; the plan's
       11 D): "It's a tree. Everybody, torches." He turns to them; ten cold beams go up from their hands, past the top of the
       frame, over his head toward the tree; "See lah. Nothing." Back to Ryan, alone under it: "Why you all cannot see? It's
       right there." ... "It's not sitting anymore." The scream; a phone drops, its beam spinning on the road; they run. He
       goes after them fast, shouting to walk; ahead, in the dark, Uncle Benny goes down hard and Jason stops for him. The
       beams are light drawn as light (cones of a cold white, added to the picture), never a lamp: v9.4 */
    const DBM = { made: false, list: [], phone: null };
    function beamsMake() {
      if (DBM.made) return; DBM.made = true;
      const geo = new THREE.ConeGeometry(0.85, 9, 18, 1, true); geo.translate(0, -4.5, 0); owned.push(geo);
      const short = new THREE.ConeGeometry(0.45, 3.2, 14, 1, true); short.translate(0, -1.6, 0); owned.push(short);
      for (let i = 0; i < 10; i++) { const m = B({ color: 0xdfe9ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
        const mesh = new THREE.Mesh(i === 9 ? short : geo, m); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 6; world.add(mesh); DBM.list.push(mesh); }
    }
    const _bmUp = new THREE.Vector3(0, -1, 0), _bmD = new THREE.Vector3();
    function beamAt(mesh, from, to, op) {
      mesh.visible = op > 0.002; if (!mesh.visible) return;
      mesh.position.set(from[0], from[1], from[2]); _bmD.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]).normalize();
      mesh.quaternion.setFromUnitVectors(_bmUp, _bmD); mesh.material.opacity = op;
    }
    function beamsOff() { for (const m of DBM.list) m.visible = false; }
    function picEndD(T) {
      WK.ft = 0; beamsMake();
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const others = LINE.back.filter(n => n !== 'ryan'), spot = (n) => { const i = others.indexOf(n), q = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), [x, z] = roadPos(q.s, q.d); return { x, z, ry: q.ry, s: q.s, d: q.d }; };
      const grp = (() => { const [x, z] = roadPos(STATION.turn.line.s - 1.2, 0.1); return [x, 1.45, z]; })(), grpUp = [grp[0], 2.9, grp[2]];
      const head = (n) => { const q = spot(n); return [q.x, 1.55, q.z]; };
      const runS = (t) => { const t0 = T.zv54D2, u = Math.max(0, t - t0), s = STATION.turn.at.s - (u < 2.5 ? 2.6 * u * u / 5 : 3.25 + 1.6 * (u - 2.5)); return Math.max(RS.lampA - 19, s); };
      const runEye = () => { const s = runS(WK.ft), [x, z] = roadPos(s, 0.15), u = Math.max(0, WK.ft - T.zv54D2), [bx, by] = wkBob((STATION.turn.at.s - s) * 1.15, Math.min(1, u * 2)), h = faceOut(s) + Math.PI / 2;
        const sh = 0.012 * Math.sin(WK.ft * 23) * c01(1 - u / 6); return [x + Math.sin(h) * (bx * 1.6 + sh), EYE + by * 1.5, z + Math.cos(h) * (bx * 1.6 + sh)]; };
      const runAt = () => { const s = runS(WK.ft) - 9, [x, z] = roadPos(s, 0.3); return [x, 1.2, z]; };
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        keyAt(T.zv54D1 + 0.35, 'the group', eye0, grp, { cut: true, fp: 60, fd: 50 }),
        keyAt(T.beams, 'the group', eye0, grp, { fp: 60, fd: 50 }),
        keyAt(T.beams + 1.2, 'the beams', eye0, grpUp, { fp: 64, fd: 54 }),
        keyAt(T.js54D1 + 0.25, 'jason', eye0, head('jason'), { fp: 58, fd: 48 }),
        keyAt(T.bn54D1 + 0.25, 'benny', eye0, head('benny'), { fp: 58, fd: 48 }),
        keyAt(T.ry54D1, 'ryan', eye0, rface, { cut: true, fp: 52, fd: 44 }),
        keyAt(T.ry54D2 + 0.2, 'ryan', eye0, rface, { fp: 46, fd: 38 }),
        keyAt(T.rs54D1 - 0.02, 'ryan', eye0, rface, { fp: 45, fd: 37 }),
        keyAt(T.rs54D1, 'rose', eye0, head('rose'), { cut: true, fp: 62, fd: 52 }),
        keyAt(T.zv54D2 - 0.02, 'rose', eye0, head('rose'), { fp: 64, fd: 54 }),
        keyAt(T.zv54D2, 'after them', runEye, runAt, { cut: true, fp: 66, fd: 56 }),
        keyAt(T.village - 0.01, 'after them', runEye, runAt, { fp: 66, fd: 56 })
      ];
      const rest = picEnd('D', T, true);
      for (const K of rest.keys) if (K.t >= T.village) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      const tRun = T.rs54D1 + 0.35, tFall = T.js54D2 - 0.9;
      return stubFilm('endD', keys, rest.looks, (t) => {
        WK.ft = t;
        if (t >= T.village) { rest.onFrame(t); beamsOff(); return; }
        /* Ryan: his face up at the tree; he runs after the others when they run, faster than they do */
        { const P = cast.ryan, [ex, ez] = roadPos(RS.lampA - 17, -0.5);
          if (t < tRun + 0.6) { standF(P, R.x, R.z, R.ry, t); if (P && P.ready) lookNow(P, crownPt(), 1, 0.95, 0); }
          else walkF(P, [R.x, R.z], [ex, ez], tRun + 0.6, tRun + 0.6 + 7.2, t, faceOut(RS.lampA - 17), R.ry); }
        /* the eight: where they stood; their faces up with the beams; then they run (Benny goes down ahead, out of the light) */
        others.forEach((n, i) => { const q = spot(n), P = cast[n];
          if (t < tRun + 0.15 * i) { standF(P, q.x, q.z, q.ry, t + i * 0.41); if (P && P.ready && t > T.beams + 0.2 * i) lookNow(P, crownPt(), smo(c01((t - T.beams - 0.2 * i) / 0.7)), 0.95, 0); return; }
          if (n === 'benny' && t > tFall) { hideF(P); return; }
          const far = n === 'benny' ? roadPos(RS.lampA - 22, 0.5) : n === 'jason' && t > tFall ? null : roadPos(RS.lampA - 30 - (i % 3) * 3, (i % 2 ? 0.7 : -0.6));
          if (far) walkF(P, [q.x, q.z], far, tRun + 0.15 * i, tRun + 0.15 * i + (n === 'benny' ? 3.6 : 9.5), t, faceOut(RS.lampA - 30), q.ry);
          else { const [bx, bz] = roadPos(RS.lampA - 22, 0.9); standF(P, bx, bz, faceIn(RS.lampA - 22), t); } });
      }, (t) => {
        /* the beams: up from their hands toward the tree, swinging as they look; the dropped phone's beam spinning on the road */
        if (t < T.beams || t >= T.village) { beamsOff(); }
        else {
          const k = smo(c01((t - T.beams) / 0.5)), panic = c01((t - T.rs54D1) / 0.4), cp = crownPt();
          others.forEach((n, i) => { const q = spot(n), M = DBM.list[i]; if (!M) return;
            const sw = 0.6 * Math.sin(t * 1.3 + i * 1.7) + panic * 3.5 * Math.sin(t * 7 + i), to = [cp[0] + sw, cp[1] - 2 + Math.cos(t * 0.9 + i) * 0.8, cp[2] + sw * 0.6];
            const from = [q.x + Math.sin(q.ry) * 0.3, 1.35, q.z + Math.cos(q.ry) * 0.3], off = n === 'rose' ? panic : panic * c01((t - tRun - 0.15 * i) / 0.6);
            beamAt(M, from, to, 0.075 * k * (1 - off)); });
          /* (his own, the tenth, from under the lens) */
          camera.getWorldPosition(_fvC); { const M = DBM.list[8]; if (M) beamAt(M, [_fvC.x + 0.25, _fvC.y - 0.35, _fvC.z], [cp[0], cp[1] - 1.5, cp[2]], 0.05 * k * (1 - panic)); }
          { const M = DBM.list[9], q = spot('rose'), sp = c01((t - T.rs54D1 - 0.25) / 0.3); if (M) { const w = 9 * Math.exp(-(t - T.rs54D1) * 0.9) * (t - T.rs54D1);
            beamAt(M, [q.x + 0.4, 0.05, q.z + 0.3], [q.x + 0.4 + Math.cos(w), 0.05, q.z + 0.3 + Math.sin(w)], 0.12 * sp * c01(1 - (t - T.rs54D1 - 4) / 3)); } }
        }
        hairFilm(t < T.walk, c01((t - (T.ry54D2 + 0.4)) / 0.8), t);
      }, () => { hairFilm(false); beamsOff(); });
    }
    function picEnd(k, T, parts) {
      if (k === 'A' && !parts) return picEndA(T);
      if (k === 'B' && !parts) return picEndB(T);
      if (k === 'C' && !parts) return picEndC(T);
      if (k === 'D' && !parts) return picEndD(T);
      const A = TURNAT.A, R = TURNAT.ryan, eye = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const vEye = P3(RS.spawn + 4, 0.1, EYE), vAt = P3(RS.spawn - 1, 0, 1.4);
      const keys = [keyAt(0, 'ryan', eye, rface, { cut: true, fp: 56, fd: 46 })];
      if (T.walk != null) { keys.push(keyAt(T.walk - 0.01, 'ryan', eye, rface, { fp: 56, fd: 46 }));
        /* the walk out: his eyes along the footway toward the village, at a walker's pace (1.4 m a second), a cut at each end */
        const s0 = RS.lampA - 2, v = 1.4, s1 = Math.max(RS.spawn + 10, s0 - v * (T.village - T.walk));
        keys.push(keyAt(T.walk, 'walk out', P3(s0, 0.1, EYE), P3(s0 - 12, 0.2, 1.2), { cut: true, fp: 66, fd: 56 }));
        keys.push(keyAt(T.village - 0.01, 'walk out', P3(s1, 0.1, EYE), P3(s1 - 12, 0.2, 1.2), { fp: 66, fd: 56 })); }
      if (T.village != null) { keys.push(keyAt(T.village, 'village', vEye, vAt, { cut: true, fp: 64, fd: 54 }));
        keys.push(keyAt(T.morning - 0.01, 'village', vEye, vAt, { fp: 62, fd: 52 })); }
      keys.push(keyAt(T.morning, 'door', FLATAT.eye, FLATAT.door, { cut: true, fp: 64, fd: 54 }));
      if (T.altar != null) keys.push(keyAt(T.altar, 'altar', FLATAT.eye, FLATAT.altar, { cut: true, fp: 56, fd: 46 }));
      if (T.balcony != null) keys.push(keyAt(T.balcony, 'balcony', [FLAT.x - 0.6, EYE, FLAT.z - 2.2], FLATAT.balcony, { cut: true, fp: 60, fd: 50 }));
      if (T.later != null) keys.push(keyAt(T.later, 'door', FLATAT.eye, FLATAT.door, { cut: true, fp: 64, fd: 54 }));
      keys.push(keyAt(T.end, 'last', keys[keys.length - 1].eye, keys[keys.length - 1].at, { fp: keys[keys.length - 1].fp, fd: keys[keys.length - 1].fd }));
      keys.sort((a, b) => a.t - b.t);
      const looks = [[0, 'TREE']]; if (T.walk != null) looks.push([T.walk, 'ROAD']); if (T.village != null) looks.push([T.village, 'VILLAGE']); looks.push([T.morning, 'MORNING']);
      const onFrame = (t) => {
        if (t < (T.walk != null ? T.walk : T.morning)) turnF(t);
        else if (t < (T.village != null ? T.village : T.morning)) { for (const n of NINE) hideF(cast[n]); }
        else if (t < T.morning) lineF(LINE.in, RS.spawn - 0.5, -1, t);
        else { for (const n of NINE) if (!END_AT_DOOR[k].includes(n)) hideF(cast[n]);
          const onBalcony = T.balcony != null && t >= T.balcony && (T.later == null || t < T.later);
          for (const n of END_AT_DOOR[k]) { const q = (n === 'ryan' && onBalcony) ? FLATAT.stool : FLATAT[n]; standF(cast[n], q.x, q.z, q.ry, t); } }
      };
      if (parts) return { keys, looks, onFrame };
      /* (the hair on Ryan's shoulders until each ending is directed: drawn up in the second before the walk out) */
      const W0 = T.walk != null ? T.walk : T.morning;
      return stubFilm('end' + k, keys, looks, onFrame, (t) => hairFilm(t < W0, c01((t - (W0 - 1.2)) / 1.0), t), () => hairFilm(false));
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, fence: picFence, turn: picTurn },
      end: picEnd, walkA: { opts: walkAOpts, done: walkADone, state: () => Object.assign({}, WK, { T: null }) },
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      people: () => people, shot: () => F1.shot
    };
    /* ================================================================ THE WAY BACK: THE CHAPTER'S GAME (masters/v32.0/parts/
       c_zgame.js; the plan's 9.3; his R8 to R37 of docs/V32.0-E5C4-PLAN.md). AN ON-RAILS GAME THROUGH HIS OWN EYES, in the
       manner of the genre he picked (R13, R18), made this chapter's own (R23: no gun: THE GOLDEN BREATH):
         - THE WALK keeps moving forward on a rail (R32, R34): the engine's eighty-ninth seam carries his eyes down the
           footway at a walking pace with a walker's bob (R33); the nine follow him by themselves (c_play.js folTick);
         - HIS EYES are up by themselves. EYES DOWN (the seam's hold: a button under the left thumb, Space) drops them to
           the road: a ghost cannot touch him while they are down, and his chant gives his breath back;
         - A TAP where it should go (a click) sends THE GOLDEN BREATH there: five marks, one a tap;
         - WHAT COMES DOWN THE ROAD are the region's own ghosts (R24). Each wears a ring: white while it is only there,
           amber as it comes for him, RED and closing as it strikes. Clear it first, or drop his eyes at that instant.
       THIS FILE SO FAR (the tracker's M6b): the rail from the stair's foot down the long stretch to lamp B (the road
       grown, 14 Dec 2026: 126 m of it; the tree's own stretch comes with M6b.4), the hold, the breath, the rings, the scare,
       and THE FOUR KINDS: the pocong (it hops, leans back, throws itself); the headless soldiers (a file of three
       marching up the footway, each breaking ranks in turn to run at him and seize him); the pontianak (she hangs high
       ahead, then dives at his face: one breath turns her back, a second, or one as she strikes, breaks her up); the
       lady in red (she stands on the path and is only ever nearer when his eyes come back up: three breaths). The
       stretches as the plan's 9.3.3 writes them, the nine's nerve, CHANT ALOUD, the ranks, the tree, the voices and
       every sound are built on it. (The first way-back game, c_play.js's "PLAY 3", stayed dormant behind a switch,
       RAILS54, until this one played through, and was taken out whole on 15 Dec 2026: the tracker's M6b.6.)
       Every state here is a function of the mode's own clock (kit.rails' t), so its slow motion slows all of it and a
       menu, a window or a hidden tab stands all of it still. */
    const RW = { pace: 0.92, from: RS.stair - 5, to: STATION.turn.at.s, eye: EYE - 0.03, downPitch: -0.95, upPitch: -0.03, downSecs: 0.15, upSecs: 0.2,
                 breath: 5, refill: 0.4, reach: 45, grace: 0.22, far: 0.052, bound: 3.1, boundLen: 2.3,
                 hopUp: 0.55, hopDown: 0.38, hopLen: 1.15, hopY: 0.34, tellAt: 2.5, tell: 0.75, tellFast: 0.42, strike: 0.2, back: 0.65,
                 hitSanity: -10, throughNerve: 0.12,
                 /* the soldiers: a file's march, the run, where he seizes; the pontianak's dive; the lady's steps */
                 march: 1.05, run: 4.2, chargeAt: 9.5, grabAt: 2.0, grab: 0.36, fall: 1.0,
                 /* WHERE A STRIKE ENDS, by measure (tools/probes/e5c4takeread.mjs: each take's head, hips and hands in
                    the body's own frame): the HEAD brought [metres ahead of the lens, metres under his eye line]. The
                    pocong's face stands 1.54 up its bundle and 0.11 ahead of its middle; the soldier's Grab is laid from
                    0.9 to 1.35 s of the take (his hands rise and close: both end 1.21 m ahead of his own spot, 42 degrees
                    to his left: he is turned by that, so they close on the lens) */
                 face: { pocong: [0.42, 0.04], soldier: [0.9, 0.05], pontianak: [0.5, 0.13], redlady: [0.5, 0.03] },
                 pocFace: [1.54, 0.11], pocLean: 0.32, grabT: [0.9, 1.35], ladyTell: 0.8, ladyTellT: [0.2, 1.05], ladyStrikeT: [1.05, 1.4], ladyStrike: 0.25,
                 hang: [15, 3.4, 3.1], dive: 1.3, diveTell: 0.7, diveFast: 0.75, diveTellFast: 0.42, reel: 0.9, passes: 3,
                 ladyAt: 13, ladyStep: 5.5, ladyNear: 1.8, ladyPush: 4.2, ladyHp: 3 };
    /* THE GAME'S SECOND SET OF NUMBERS (the plan's 9.3.1, 9.3.3, 9.3.5): the nine's nerve (what runs it down and what
       gives it back; when it is empty one of them stops, and at four the stretch is lost); the tree's look (how long its
       ring gives, how long his eyes must stay down after it, what being seen costs); CHANT ALOUD (how many clean clears
       fill it); the look back over his shoulder; and WHERE EACH STRETCH BEGINS on the grown road (s falls as he walks:
       the stair's foot, the bend, the lamp that dies, the banana clumps under the dead lamp, under the limb; the last
       number is the rail's end, seven metres short of the tree) */
    /* (15 Dec 2026, R25: "The game actually needs to be challenging and with things at stake". THE FIRST HONEST PLAY-THROUGHS
       (tools/probes/e5c4bot.mjs on build 51, its reaction clock mended): a player answering in 0.35 s reached the tree with ONE
       hit, ranks S S S S A, Sanity 93 and the nine's nerve never under full; one answering in 0.6 s with one tap in ten wide took
       five hits, Sanity 72, the nine untouched. Nothing was at stake. So: a hit costs 10 Sanity (it was 7) and more of the nine's
       nerve; their nerve runs down half as fast again while anything is coming and a clear gives a little less back; a stretch
       cleared gives 0.15 (it was 0.25); a strike's warning is 0.75 s (0.85), her dive's 0.7 (0.8), the lady's 0.8 (0.9); the fast
       ones stay at 0.42 (R30). Measured again (build 53): 2 hits and Sanity 78; 4 hits and Sanity 68; the nine's nerve never
       under 0.79. So the breath itself is dearer: one comes back in 0.4 s of his eyes down (0.3), and what he lets past while
       they are down costs the nine 0.22 (0.18). The tracker's M6b.5b) */
    const RN = { drain: 0.024, through: 0.22, clear: 0.03, perfect: 0.06, hit: 0.10, stretch: 0.15, breakTo: 0.5, maxBroken: 4, faintAt: 4,
                 /* (15 Dec 2026, the tree fight's first play-throughs: the player's hands here answer 0.75 s after a thing shows
                    (its 0.35 s and this box's own lag: an ordinary person's time); EVERY fast look landed on it, five in a fight,
                    12 Sanity each, and six of its seven hits were looks. A fast look now warns for 0.85 s (0.62): still half a
                    second less than a slow one (R30), and it can be met; a look that lands costs 10, as a hit does) */
                 lookWarn: 1.25, lookWarnFast: 0.85, lookHold: 0.7, lookSanity: -10, lookNerve: 0.2,
                 chantPer: 0.07, chantPerfect: 0.14, glance: 1.5, glanceYaw: 2.5, hurry: 1.65 };
    const RST = [RS.stair - 5, RS.lampLast + 5.5, 236.5, 212, 178, RS.tree + 7];
    const NINE54 = ['Mei Ling', 'Uncle Benny', 'Auntie Rose', 'Jason'];        // who stops, in this order, by the names the player was told
    const RG = { on: false, run: 0, t: 0, s: 0, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: 5, refT: 0, kick: 0, kickT: -9, yawOff: 0, pitchAim: 0,
                 clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, said: 0, wave: 0, q: 977, ghosts: [], fx: [], marks: [], frozen: false, only: null,
                 redT: -9, redK: 0, coldT: -9, coldK: 0,
                 stg: 0, stDone: false, called: false, nerve: 1, broken: 0, chant: 0, chantShown: false, streak: 0, perfects: 0, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                 failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0, ranks: [],
                 /* (R38 to R40) what is to happen on the game's clock; the lens (its subject and its three springs); the draw */
                 due: [], tOff: 0, frozeAt: null, cam: { sub: null, zoom: 1, until: -9, w: 3.6, roll: 0 }, cy: { x: 0, v: 0 }, cp: { x: 0, v: 0 }, cz: { x: 1, v: 0 }, cr: { x: 0, v: 0 }, camHold: null, idleAt: 0, q2: 4099, tries: 0, seedPin: null, plan: [], kickA: 1, shadow: null, smK: 0,
                 boss: false, mirror: false, hushed: false };
    const rgRnd = () => ((RG.q = (RG.q * 9301 + 49297) % 233280) / 233280);
    const rgEase = (u) => u * u * (3 - 2 * u), rg01 = (v) => Math.max(0, Math.min(1, v));

    /* ================================================================ FROM ALL OVER (his R38 to R40, 15 Dec 2026; the plan's
       9.3.3b). A ghost moves IN THE PLANE of the road's own metres (s along it, d across it), by its own line to WHAT IT
       IS AFTER: him, or one of the nine behind him (`tgt`, that follower's record). Nothing walks onto the path first. */
    const gy54 = (d) => (d < -6.1 ? Math.min(2.4, 2.4 * (-6.1 - d) / 5.9) : d > XS.kerb + 0.03 && d < XS.far - 0.03 ? RY54 : 0);    // the ground's own height there
    const ghTgt = (G) => (G.tgt && G.tgt.P ? [G.tgt.s, G.tgt.d] : [RG.s, RG.d]);
    function ghStep(G, step) { const T = ghTgt(G), ds = T[0] - G.s, dd = T[1] - G.d, L = Math.hypot(ds, dd); if (L < 1e-4) return; const k = (step > L ? L : step) / L; G.s += ds * k; G.d += dd * k; }
    /* the spot K metres short of what it is after, on the line it came by (where a strike ends) */
    function ghShort(G, K) { const T = ghTgt(G), ds = G.from[0] - T[0], dd = G.from[1] - T[1], L = Math.hypot(ds, dd) || 1; return [T[0] + ds / L * K, T[1] + dd / L * K]; }
    /* which way is away from him, from where it stands (a breath throws it that way); and on past what it went for */
    function ghAway(G) { const ds = G.s - RG.s, dd = G.d - RG.d, L = Math.hypot(ds, dd); return L < 0.05 ? [-1, 0] : [ds / L, dd / L]; }
    function ghDirSet(G) { const T = ghTgt(G), f = G.from || [G.s, G.d], ds = T[0] - f[0], dd = T[1] - f[1], L = Math.hypot(ds, dd); G.dir = L < 0.05 ? [1, 0] : [ds / L, dd / L]; }
    function ghPast(G, step) { const v = G.dir || [1, 0]; G.s += v[0] * step; G.d += v[1] * step; }
    /* whether a ghost is in his sight now (the lens as it was last drawn) */
    function ghSeen(G) { if (!G.at) return false; _zgA.set(G.at[0], G.at[1], G.at[2]).project(camera); return _zgA.z < 1 && Math.abs(_zgA.x) < 1.02 && Math.abs(_zgA.y) < 1.05; }
    /* a thing to happen `secs` on, ON THE GAME'S OWN CLOCK (slow motion, a pause and a loss hold it); a place of the road
       as a place in the world; the road tree and the lamp a given way ahead of a place (he walks toward the smaller s) */
    function rgAt(secs, fn, quiet) { RG.due.push({ at: RG.t + secs, fn, quiet: !!quiet }); }
    function rgDue() { for (let i = 0; i < RG.due.length; i++) if (RG.t >= RG.due[i].at) { const f = RG.due.splice(i--, 1)[0].fn; f(); } }
    const tick54 = (cond, then, every = 0.2) => { const f = () => { if (cond()) then(); else rgAt(every, f); }; rgAt(every, f); };
    const wp54 = (s, d, y) => { const [x, z] = roadPos(RG.mirror ? 2 * RG.s - s : s, d); return [x, y, z]; };
    const treeAhead = (s, lo, hi) => RTREES54.find(T => s - T[0] >= lo && s - T[0] <= hi) || null;
    const lampAhead = (s, lo, hi) => { const q = RS.lamps.find(l => s - l >= lo && s - l <= hi); return q == null ? null : q; };
    const clearOfTrees = (s) => { const T = RTREES54.find(q => Math.abs(q[0] - s) < 1.7); return T ? T[0] + (s < T[0] ? -1.8 : 1.8) : s; };
    /* THE LENS IS TOLD WHAT TO LOOK AT (R40): a ghost (followed) or a place in the world; how far in (a FACTOR of the
       page's own lens, so a phone and a wide page hold the same thing); for how long; and how it gets there: a WHIP
       (there in a third of a second), FOLLOW, a PAN (about a second), a CREEP. Its turn, tilt and zoom each ride a
       critically damped spring on the game's clock, exact for any step (a slow frame cannot overshoot it) */
    const CAMW = { whip: 15, follow: 8, pan: 3.6, creep: 1.5 };
    function camTo(sub, o = {}) { const C = RG.cam; C.sub = sub; C.zoom = o.zoom || 1; C.until = RG.t + (o.secs != null ? o.secs : 1.6); C.w = CAMW[o.how || 'pan'] || 3.6; C.roll = o.roll || 0; }
    const camLive = (q) => !q.kind || (q.on && q.st !== 'back' && q.st !== 'through' && q.st !== 'hid' && q.st !== 'fadeout');
    function spr54(S, target, w, dt) { const x = S.x - target, e = Math.exp(-w * dt), n = (S.v + w * x) * dt; S.x = target + (x + n) * e; S.v = (S.v - w * n) * e; }
    const angN = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
    function rgCamReset(p) { RG.cy.x = RG.cy.v = 0; RG.cp.x = p != null ? p : RW.upPitch; RG.cp.v = 0; RG.cz.x = 1; RG.cz.v = 0; RG.cr.x = RG.cr.v = 0; RG.cam.sub = null; RG.cam.until = -9; RG.camHold = null; RG.idleAt = 4; RG.shadow = null; }
    /* (the sitting's own share of the draw: a new page does not begin with the last page's first attempt) */
    const RG_BOOT = Math.floor(((typeof performance !== 'undefined' && performance.timeOrigin) || 0) / 1000) % 9973 * 31;
    /* every lamp as the road itself has it (a game's encounter may have put one out) */
    function lampsAsRoad() { LAMPS.forEach((Lp, i) => { Lp.gh54 = false; lampSet(i, Lp.s === RS.lampDead ? 'dead' : Lp.s === RS.lampFlick ? 'flick' : 'on'); }); }

    /* ---------------------------------------------------------------- the ghosts' bodies, made once under the curtain (the
       pocong is a thing: a bound column moved whole; nothing of it is rigged: masters/v32.0/people/RECORD.md section 7) */
    /* ================================================================ THE SPIRIT LOOK (his R41, 15 Dec 2026: "The ghosts dont look
       ghostly or scary enough"). What he was shown were four clean models stood in the scene and lit as the road is: a
       cream bundle, a khaki uniform, a white dress. Nothing of a ghost is lit as the world is now:
         - ITS OWN COLD LIGHT, AND LESS OF THE ROAD'S. A shader on its own paint (below): the lamps' light on it is
           drained of colour, cooled and held down, so it is a darker thing than the living and the orange never
           warms it; its paint glows from inside in a cold colour, the same in the dark between the lamps as under
           one, rising through it as smoke does and never quite steady; a pale light runs along its edges as he
           sees it;
         - ITS FEET COME OUT OF NOTHING, in a low mist; a cold glow stands behind it and its light lies on the ground
           under it (the first cut's black smoke could not be seen against a night: build 47's pictures);
         - EYES seen from far off: two points of light at its face, never smaller than a point the eye can find;
         - IT MOVES WRONGLY: the people among them are posed a few times a second, as a film with frames missing (the
           lens stays smooth); a bundle on its way blinks out and is nearer;
         - THE WORLD ANSWERS IT: a lamp gutters while one stands near it; his own sight chills as one closes on him.
       A shader patch, sprites and paint: no light is added (v9.4), all of it made here, under the curtain. */
    /* EACH KIND'S LOOK (a probe may change any number while the game stands: dbg.rails.spirit, so a look is set from
       pictures at several strengths, never written blind: v24.29). `world`: how much of the road's own light it keeps;
       `sat`: how much of its colour; `tint`: what that light is turned to; `glow`: its own cold light, given by its
       paint's brightness to the power `crush` (so folds and hair stay dark); `rim`: the light along its edges as he
       sees it; `red`: 1 keeps what is painted red red and lets it burn (`redGlow`); `feet`: the metres over which its
       feet come out of nothing; `foot`: where that begins from the low end of its body's line; `halo`, `mist`, `pool`:
       the cold glow behind it, the mist at its feet, its light on the ground (each a strength); `eye`... its eyes */
    const SPIRIT = {
      pocong:    { world: 0.46, sat: 0.22, tint: [0.72, 0.86, 1.0], glow: [0.20, 0.27, 0.36], crush: 1.5, rim: [0.40, 0.60, 0.80], rimP: 2.4, red: 0, redGlow: [0, 0, 0], feet: 0.46, foot: -0.2,
                   halo: 0.20, mist: 0.30, pool: 0.20, eye: 0xd8ffe8, eyeAt: null, eyeS: 0.05 },
      soldier:   { world: 0.22, sat: 0.28, tint: [0.70, 0.84, 1.0], glow: [0.02, 0.03, 0.04], crush: 1.2, rim: [0.80, 1.10, 1.40], rimP: 2.4, red: 0, redGlow: [0, 0, 0], feet: 0.42, foot: 0,
                   halo: 0.16, mist: 0.30, pool: 0.14, eye: 0, eyeAt: null, eyeS: 0 },
      pontianak: { world: 0.46, sat: 0.18, tint: [0.76, 0.88, 1.0], glow: [0.24, 0.30, 0.40], crush: 1.7, rim: [0.55, 0.70, 0.92], rimP: 2.2, red: 0, redGlow: [0, 0, 0], feet: 0.55, foot: 0,
                   halo: 0.22, mist: 0.0, pool: 0.0, eye: 0xff2a14, eyeAt: [0.105, 0.105, 0.031], eyeS: 0.06 },
      redlady:   { world: 0.42, sat: 0.3, tint: [0.80, 0.84, 0.96], glow: [0.10, 0.12, 0.16], crush: 1.4, rim: [0.45, 0.50, 0.62], rimP: 2.2, red: 1, redGlow: [0.10, 0.007, 0.006], feet: 0.42, foot: 0,
                   halo: 0.12, mist: 0.26, pool: 0.12, eye: 0, eyeAt: null, eyeS: 0 } };
    /* THE SPIRIT'S SHADER, laid on each ghost's own paint (a standard, lit material: the patch other chapters make the
       same way, v28.0's Prai). After the road's lights have been summed and before the picture is written:
         what the road's light made of it is drained of colour, cooled and held down (`world`): the lamps' orange never
           warms it, and it is a darker thing than the living;
         ITS OWN LIGHT is added: its paint seen by a cold light from inside, the same in the dark between the lamps as
           under one, never quite steady, moving up it as smoke does (a noise of the place, rising);
         A LIGHT ALONG ITS EDGES as he sees it (where its surface turns from the lens): the pale line a thing not of
           this light is drawn with. Given by how bright its paint is there: black hair stays black (the first cut
           turned the lady's and the pontianak's hair grey: build 48's pictures), and what is painted red is edged in
           its own red, not in milk;
         ITS FEET COME OUT OF NOTHING: along its own body's line (from `uSpF` up `uSpA`: so a thing that dives or hangs
           loses its feet, not its face; one that stands, from the ground under it straight up), broken by the same
           noise. Its body is drawn AFTER the lamps' painted light on the path (render order 3; their pools are 2):
           build 48's first pictures had a dark patch on the path in the shape of its faded feet, which had written
           their depth before the lamp's light was laid; and what has faded to nothing is not drawn at all.
       One program for every ghost (the numbers are uniforms); built under the curtain with the body it is on. */
    const spiritT = { value: 0 };
    const SP_GLSL = `uniform float uSpT, uSpK, uSpWorld, uSpSat, uSpCrush, uSpRimP, uSpRed, uSpFeet;
uniform vec3 uSpTint, uSpGlow, uSpRim, uSpRedGlow, uSpF, uSpA;
varying vec3 vSw;
float spH(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float spN3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(spH(i), spH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(spH(i + vec3(0.0, 1.0, 0.0)), spH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(spH(i + vec3(0.0, 0.0, 1.0)), spH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(spH(i + vec3(0.0, 1.0, 1.0)), spH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }
`;
    const SP_MAIN = `{ vec3 spP = diffuseColor.rgb; float spL = dot(spP, vec3(0.2126, 0.7152, 0.0722));
    float spRd = uSpRed * smoothstep(0.05, 0.28, spP.r - max(spP.g, spP.b));
    float spWl = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
    vec3 spW = mix(vec3(spWl), outgoingLight, mix(uSpSat, 1.0, spRd)) * mix(uSpTint, vec3(1.0), spRd) * uSpWorld;
    float spF = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), uSpRimP);
    float spNz = spN3(vec3(vSw.x * 2.6, vSw.y * 1.9 - uSpT * 0.5, vSw.z * 2.6));
    vec3 spOwn = mix(uSpGlow * pow(max(spL, 0.0), uSpCrush), spP * uSpRedGlow, spRd);
    vec3 spRm = mix(uSpRim * mix(0.12, 1.0, smoothstep(0.015, 0.16, spL)), spP * 0.9, spRd);
    outgoingLight = spW + (spOwn * (0.8 + 0.4 * spNz) + spRm * spF * (0.5 + spNz)) * uSpK;
    diffuseColor.a *= smoothstep(0.0, 1.0, (dot(vSw - uSpF, uSpA) + (spNz - 0.5) * uSpFeet * 0.8) / uSpFeet);
    if (diffuseColor.a < 0.02) discard; }
`;
    /* (a kind's numbers as uniforms, one set shared by every material of that kind; a ghost's own: where its feet are,
       which way its body runs, how bright its own light is this instant) */
    function spiritKind(kind) { const Q = SPIRIT[kind]; if (!Q.U) Q.U = { uSpWorld: { value: 0 }, uSpSat: { value: 0 }, uSpCrush: { value: 1 }, uSpRimP: { value: 2 }, uSpRed: { value: 0 }, uSpFeet: { value: 0.4 },
        uSpTint: { value: new THREE.Color() }, uSpGlow: { value: new THREE.Color() }, uSpRim: { value: new THREE.Color() }, uSpRedGlow: { value: new THREE.Color() } };
      const U = Q.U; U.uSpWorld.value = Q.world; U.uSpSat.value = Q.sat; U.uSpCrush.value = Q.crush; U.uSpRimP.value = Q.rimP; U.uSpRed.value = Q.red; U.uSpFeet.value = Q.feet;
      U.uSpTint.value.setRGB(Q.tint[0], Q.tint[1], Q.tint[2]); U.uSpGlow.value.setRGB(Q.glow[0], Q.glow[1], Q.glow[2]); U.uSpRim.value.setRGB(Q.rim[0], Q.rim[1], Q.rim[2]); U.uSpRedGlow.value.setRGB(Q.redGlow[0], Q.redGlow[1], Q.redGlow[2]);
      return U; }
    const spiritOwn = () => ({ uSpF: { value: new THREE.Vector3(0, -99, 0) }, uSpA: { value: new THREE.Vector3(0, 1, 0) }, uSpK: { value: 1 } });
    function spiritPaint(kind, list, own) { const KU = spiritKind(kind); for (const m of list) { if (!m || m.userData.spirit54) continue; m.userData.spirit54 = 1;
      if (!m.isMeshStandardMaterial) { console.warn('e5c4: a ghost\'s paint is not a lit standard material (' + m.type + '): its spirit look is not laid'); continue; }
      m.roughness = Math.max(m.roughness, 0.9); m.metalness = 0; m.envMapIntensity = 0.3;
      const prev = m.onBeforeCompile, pk = m.customProgramCacheKey;
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r);
        const at = '#include <opaque_fragment>', vt = '#include <project_vertex>';
        if (sh.fragmentShader.indexOf(at) < 0 || sh.vertexShader.indexOf(vt) < 0) { console.warn('e5c4: the spirit look found no line to write at (three changed?)'); return; }
        Object.assign(sh.uniforms, KU, own, { uSpT: spiritT });
        sh.vertexShader = 'varying vec3 vSw;\n' + sh.vertexShader.replace(vt, vt + '\n  vSw = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = SP_GLSL + sh.fragmentShader.replace(at, SP_MAIN + at); };
      m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':spirit54'; };
      m.needsUpdate = true; } }
    /* its cold glow, the mist at its feet and its light on the ground (one soft picture, pale at its middle); the point
       of light an eye is */
    const haloTex54 = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 63);
      g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.25, 'rgba(255,255,255,0.5)'); g.addColorStop(0.55, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    /* (the mist: uneven, sixty soft dabs wider than tall from a stream of its own) */
    const mistTex54 = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); let q = 7331; const rnd = () => ((q = (q * 9301 + 49297) % 233280) / 233280);
      for (let i = 0; i < 60; i++) { const px = 128 + (rnd() - 0.5) * 150 * Math.sqrt(rnd()), py = 70 + (rnd() - 0.5) * 44, r = 14 + rnd() * 30, g = x.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, 'rgba(255,255,255,' + (0.05 + rnd() * 0.09).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
      const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const eyeTex54 = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0.5, 32, 32, 31);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.16, 'rgba(255,255,255,0.9)'); g.addColorStop(0.4, 'rgba(255,255,255,0.22)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const poolG54 = new THREE.PlaneGeometry(1, 1); owned.push(poolG54);
    const SP_COLD = 0x9fc4ee;
    function spiritMake(G) { const Q = SPIRIT[G.kind]; G.U = G.U || spiritOwn();
      const mk = (map, color, blend, ro) => { const m = new THREE.SpriteMaterial({ map, color, blending: blend, depthWrite: false, transparent: true, fog: true, opacity: 0 }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = ro; world.add(sp); return sp; };
      /* [its cold glow behind it, the mist at its feet]; its light on the ground under it */
      G.au = [mk(haloTex54, G.kind === 'redlady' ? 0xc8607a : SP_COLD, THREE.AdditiveBlending, 1), mk(mistTex54, 0xb9cfe8, THREE.NormalBlending, 6)];
      /* (the soldier has no head: where it was, a pale breath rises from his collar, again and again) */
      if (G.kind === 'soldier') G.au.push(mk(mistTex54, 0xd4e4f6, THREE.NormalBlending, 6));
      { const pmat = new THREE.MeshBasicMaterial({ map: haloTex54, color: G.kind === 'redlady' ? 0xb8566a : SP_COLD, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(pmat);
        const q = new THREE.Mesh(poolG54, pmat); q.rotation.x = -Math.PI / 2; q.renderOrder = 2; q.visible = false; q.frustumCulled = false; world.add(q); G.gp = q; }
      G.ey = Q.eye ? [mk(eyeTex54, Q.eye, THREE.AdditiveBlending, 7), mk(eyeTex54, Q.eye, THREE.AdditiveBlending, 7)] : null; if (G.ey) for (const sp of G.ey) sp.material.fog = false; G.pm = G.pm || null; }
    const _spA = new THREE.Vector3(), _spF = new THREE.Vector3(), _spR = new THREE.Vector3(), _spQ = new THREE.Quaternion();
    /* laid where the ghost now is (the end of ghostPlace): its glow BEHIND it from his eye, so the body is drawn on it;
       the mist over its feet; its light on the ground under it; its eyes at its face; where its feet come out of
       nothing; its own light unsteady */
    function spiritAt(G) {
      if (!G.au) return;
      const Q = SPIRIT[G.kind], shown = G.on && G.st !== 'hid' && (G.P ? G.P.group.visible : G.g.visible), k = shown ? (G.fade == null ? 1 : G.fade) : 0, t = RG.t + (G.ph || 0);
      const ax = G.c1[0] - G.c0[0], ay = G.c1[1] - G.c0[1], az = G.c1[2] - G.c0[2], al = Math.hypot(ax, ay, az) || 1;
      const mx = (G.c0[0] + G.c1[0]) / 2, my = (G.c0[1] + G.c1[1]) / 2, mz = (G.c0[2] + G.c1[2]) / 2, hgt = Math.max(1.3, Math.min(2.1, al * (G.P ? 1.05 : 1.15)));
      const ex = yaw.position.x, ez = yaw.position.z, dx = mx - ex, dz = mz - ez, dl = Math.hypot(dx, dz) || 1, bx = dx / dl, bz = dz / dl;
      /* (its own numbers in its shader: the low end of its body's line and the line's way; its light breathing and catching) */
      spiritT.value = RG.t;
      const stood = !!G.P && !G.air, gyy = stood ? gy54(G.d) + (G.y || 0) : 0;
      { const U = G.U, f0 = Q.foot;
        if (stood) { U.uSpA.value.set(0, 1, 0); U.uSpF.value.set(G.c0[0], gyy, G.c0[2]); }
        else { U.uSpA.value.set(ax / al, ay / al, az / al); U.uSpF.value.set(G.c0[0] + ax / al * f0, G.c0[1] + ay / al * f0, G.c0[2] + az / al * f0); }
        U.uSpK.value = 0.9 + 0.1 * Math.sin(t * 2.3) + 0.16 * Math.sin(t * 17) * Math.sin(t * 5.3 + 1); }
      const fx = stood ? mx : G.c0[0] + ax / al * Q.foot, fy = stood ? gyy : G.c0[1] + ay / al * Q.foot, fz = stood ? mz : G.c0[2] + az / al * Q.foot, low = fy - (G.air ? -99 : gy54(G.d)) < 0.6;
      { const sp = G.au[0], on = k > 0.01 && Q.halo > 0; sp.visible = on;
        if (on) { const sz = hgt * 1.75 * (1 + 0.05 * Math.sin(t * 1.3)); sp.position.set(mx + bx * 0.5, my + 0.1, mz + bz * 0.5); sp.scale.set(sz * 0.8, sz, 1); sp.material.opacity = Q.halo * k * (0.85 + 0.15 * Math.sin(t * 3.1)); } }
      { const sp = G.au[1], on = k > 0.01 && Q.mist > 0 && low; sp.visible = on;
        if (on) { sp.position.set(fx - bx * 0.18, fy + 0.2, fz - bz * 0.18); sp.scale.set(hgt * 1.2 * (1 + 0.08 * Math.sin(t * 0.7)), hgt * 0.5, 1); sp.material.rotation = Math.sin(t * 0.4) * 0.1; sp.material.opacity = Q.mist * k; } }
      { const q = G.gp, on = k > 0.01 && Q.pool > 0 && low; q.visible = on;
        if (on) { q.position.set(fx, gy54(G.d) + 0.035, fz); const sz = 2.9 * (1 + 0.06 * Math.sin(t * 2.3)); q.scale.set(sz, sz, 1); q.material.opacity = Q.pool * k * (0.8 + 0.2 * Math.sin(t * 17) * Math.sin(t * 5.3 + 1)); } }
      if (G.au[2]) { const sp = G.au[2], on = k > 0.01; sp.visible = on;
        if (on) { const u = ((t * 0.42) % 1 + 1) % 1; sp.position.set(G.c1[0], G.c1[1] + 0.06 + 0.3 * u, G.c1[2]); sp.scale.set(0.34 + 0.3 * u, 0.3 + 0.34 * u, 1); sp.material.rotation = 0.6 * Math.sin(t * 0.3); sp.material.opacity = 0.7 * k * Math.sin(Math.PI * u); } }
      if (G.ey) { let ok = k > 0.01; const E = Q;
        if (ok && G.P) { const P = G.P; ok = !!(P.ready && P.head && P.headRest);
          if (ok) { P.head.getWorldPosition(_spA); P.head.getWorldQuaternion(_spQ); _spF.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_spQ).normalize(); _spR.set(_spF.z, 0, -_spF.x).normalize();
            const A = E.eyeAt; for (let i = 0; i < 2; i++) { const sg = i ? 1 : -1; G.ey[i].position.set(_spA.x + _spF.x * A[1] + _spR.x * A[2] * sg, _spA.y + A[0] + _spF.y * A[1], _spA.z + _spF.z * A[1] + _spR.z * A[2] * sg); } } }
        else if (ok) { const A = E.eyeAt || [0.035, 0.045, 0.033]; for (let i = 0; i < 2; i++) { _spA.set((i ? 1 : -1) * A[2], RW.pocFace[0] + A[0], RW.pocFace[1] + A[1]); G.g.localToWorld(_spA); G.ey[i].position.copy(_spA); } }
        const dist = Math.hypot(mx - ex, mz - ez), sz = Math.max(E.eyeS, dist * 0.0042);
        for (let i = 0; i < 2; i++) { const sp = G.ey[i]; sp.visible = ok; if (ok) { sp.scale.set(sz, sz, 1); sp.material.opacity = k * (0.8 + 0.2 * Math.sin(t * 11 + i)); } } }
    }
    function spiritOff(G) { if (G.au) for (const sp of G.au) sp.visible = false; if (G.gp) G.gp.visible = false; if (G.ey) for (const sp of G.ey) sp.visible = false; }
    /* a take posed a few times a second (frames missing from a film): `n` poses to a second of the take */
    const stut = (t, n) => Math.round(t * n) / n;

    const POCONGS = [];
    /* (the cord a bundle hangs by in a crown, or is let down on: one thin dark line from its knot up into the leaves) */
    const tieG54 = new THREE.CylinderGeometry(0.011, 0.011, 1, 5), tieM54 = B({ color: 0x17120c }); owned.push(tieG54);
    for (let i = 0; i < 4; i++) {
      const pm = [], own = spiritOwn(), g = stand('w54pocong', 0, -40, 0, 0, { done(m) { m.traverse(q => { if (q.isMesh) { q.frustumCulled = false; for (const mm of [].concat(q.material)) { mm.transparent = true; mm.depthWrite = true; spiritPaint('pocong', [mm], own); pm.push(mm); } q.renderOrder = 3; } }); } });
      const tie = new THREE.Mesh(tieG54, tieM54); tie.visible = false; tie.frustumCulled = false; world.add(tie);
      g.visible = false; POCONGS.push({ kind: 'pocong', id: 'p' + i, g, tie, U: own, on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, fast: false, from: [0, 0, 0], to: [0, 0, 0], hop: 0 });
      spiritMake(POCONGS[i]); POCONGS[i].pm = pm;
    }
    /* THE THREE THAT ARE PEOPLE of the chapter's own machinery (c_cast.js mkPerson; their files: masters/v32.0/people/
       ghosts.sh): each ONE BODY a copy, its take laid at an exact moment by pose() from the game's own clock (P.rate 0: the
       machinery's own step never runs it on), so slow motion slows it and a frame is one picture. No hand of any is bent
       by code (P.ht null). The soldier's far body is his 12,000 file, drawn by the machinery past its own distance */
    function ghostPerson(key, take, skins) {
      const P = mkPerson(key, 0, 0, 0, { y: 0, take, skins: skins || false, noBlob: true, pace: true });
      P.ht = null; P.rate = 0; P.stillTalk = true; P.hidden = true; P.group.visible = false;
      return P;
    }
    const SOLDIERS = []; for (let i = 0; i < 3; i++) SOLDIERS.push({ kind: 'soldier', id: 's' + i, P: ghostPerson('p54gsoldier', 'Walking', { 2: 'p54gsoldierfar' }), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, rank: i, g0: 0, from: [0, 0, 0], to: [0, 0, 0], walked: 0 });
    const PONTI = { kind: 'pontianak', id: 'pt', P: ghostPerson('p54gpontianak', 'Float'), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, pass: 0, hp: 2, side: 1, from: [0, 0, 0], to: [0, 0, 0] };
    const LADY = { kind: 'redlady', id: 'ld', P: ghostPerson('p54gredlady', 'Walking'), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, hp: 3, gap: 0, from: [0, 0, 0], to: [0, 0, 0] };
    const _zgA = new THREE.Vector3(), _zgB = new THREE.Vector3();
    /* a copy's own paint, made its own the first time it is faded (a clone shares its materials: v9.1) */
    function ghostPaint(G) { const out = []; G.P.group.traverse(q => { if (!q.isMesh) return;
      if (!q.userData.own54) { q.material = Array.isArray(q.material) ? q.material.map(m => m.clone()) : q.material.clone(); q.userData.own54 = 1; q.renderOrder = 3; for (const m of [].concat(q.material)) { m.transparent = true; mats.push(m); spiritPaint(G.kind, [m], G.U); } }
      for (const m of [].concat(q.material)) out.push(m); }); return out; }
    /* (its paint made its own as the body lands, under the curtain: never at its first fade, in play) */
    for (const G of SOLDIERS.concat([PONTI, LADY])) { spiritMake(G); whenReady(G.P, () => { G.pm = ghostPaint(G); }); }
    /* (a lighter or fuller body of a ghost's that lands after its first: given its look the frame it lands, under the
       curtain, never at its first appearing in play, where the new paint's program would be built on screen (v14.15):
       read on build 51, the soldier's far body stood unpainted until he was first sent. Run by the world's tick) */
    function spiritKeep() { for (const G of SOLDIERS) spiritKeep1(G); spiritKeep1(PONTI); spiritKeep1(LADY); }
    function spiritKeep1(G) { const P = G.P; if (!P || !P.ready || !P.model) return;
      const n = P.model.children.length + (P.lv[0] ? 100 : 0) + (P.lv[2] ? 1000 : 0) + (P.lv[3] ? 10000 : 0); if (n === G.lvN) return; G.lvN = n;
      G.pm = ghostPaint(G); const k = G.fade == null ? 1 : G.fade; for (const m of G.pm) m.opacity = k; }
    function ghostFade(G, k) { G.fade = k;
      if (G.P) { if (G.P.ready) { G.pm = ghostPaint(G); for (const m of G.pm) m.opacity = k; } return; }
      const m = G.g.userData.model; if (!m) return; m.traverse(q => { if (q.isMesh) for (const mm of [].concat(q.material)) mm.opacity = k; }); }
    /* A BODY'S HEAD READ IN THE BODY'S OWN FRAME, as its take has it at this moment (after pose()): how far it leads the
       body's own spot (`lead`), which way that lead points from the body's front (`hdir`, to its left), how high it rides
       (`hy`). A strike is composed on these (headTo, below), so a take that crouches, leans or turns as it lunges still
       brings its face to his */
    function ghMeasure(G) { const P = G.P; if (!P || !P.ready || !P.head) return;
      P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_zgA); P.group.worldToLocal(_zgA);
      G.lead = Math.hypot(_zgA.x, _zgA.z); G.hdir = Math.atan2(_zgA.x, _zgA.z); G.hy = _zgA.y;
      if (P.hips) { P.hips.getWorldPosition(_zgB); P.group.worldToLocal(_zgB); G.hipz = _zgB.z; } }
    /* THE HEAD BROUGHT TO HIS FACE: where a body's spot must stand, at the share `e` of its strike, for its head to end
       `hd` metres ahead of the lens and `drop` under his eye line (it rises off the ground for it where its take is low:
       a ghost comes UP at a face) */
    function headTo(G, e, hd, drop) { const lead = G.lead != null ? G.lead : 0.4, hy = G.hy != null ? G.hy : 1.3;
      /* (by the line it came on, to what it is after: from the road, the bank, behind; never round to the path in front of him) */
      const T = ghShort(G, hd + lead);
      G.s = G.from[0] + (T[0] - G.from[0]) * e; G.d = G.from[1] + (T[1] - G.from[1]) * e; G.y = G.from[2] + ((RW.eye - drop - hy) - G.from[2]) * e; }
    /* where a ghost is drawn; the line of its body a breath can land on (c0 to c1); where its ring stands (at); and its
       FACE (what the lens turns to as it strikes): for a body, read from its own head and hips where it is drawn */
    const GH_AT = { soldier: [-0.24, -0.08], pontianak: [-0.1, 0.09], redlady: [-0.2, -0.05] };      // [the ring, the face] from the head joint, metres up
    function ghostPlace(G) {
      /* (UNDER THE TREE he stands turned back, and what comes at him comes from the tree's side: every ghost keeps its own
         numbers, ahead being the smaller s, and is DRAWN the other side of him: RG.mirror) */
      const [x, z] = roadPos(RG.mirror ? 2 * RG.s - G.s : G.s, G.d), gy = G.air ? 0 : gy54(G.d);
      /* it faces what it is after (him, or the one of the nine it goes for); `turn` turns it from that (a back turned); a
         thing crossing his way faces where it is going (`ryFix`) */
      let fx = yaw.position.x, fz = yaw.position.z;
      if (G.tgt && G.tgt.P) { const p = G.tgt.P.group.position; fx = p.x; fz = p.z; }
      const ry = (G.ryFix != null ? G.ryFix : Math.atan2(fx - x, fz - z)) + (G.turn || 0), by = G.y + gy;
      if (!G.c0) { G.c0 = [0, 0, 0]; G.c1 = [0, 0, 0]; G.at = [0, 0, 0]; G.face = [0, 0, 0]; }
      if (G.P) {
        put(G.P, x, z, ry, by);
        if (G.P.ready && G.P.head && G.P.hips) { G.P.group.updateWorldMatrix(true, true); G.P.head.getWorldPosition(_zgA); G.P.hips.getWorldPosition(_zgB);
          const A = GH_AT[G.kind];
          G.c1[0] = _zgA.x; G.c1[1] = _zgA.y; G.c1[2] = _zgA.z;
          G.c0[0] = _zgB.x + (_zgB.x - _zgA.x) * 0.9; G.c0[1] = _zgB.y + (_zgB.y - _zgA.y) * 0.9; G.c0[2] = _zgB.z + (_zgB.z - _zgA.z) * 0.9;
          G.at[0] = _zgA.x; G.at[1] = _zgA.y + A[0]; G.at[2] = _zgA.z; G.face[0] = _zgA.x; G.face[1] = _zgA.y + A[1]; G.face[2] = _zgA.z; spiritAt(G); return; }
        G.c0[0] = x; G.c0[1] = by + 0.2; G.c0[2] = z; G.c1[0] = x; G.c1[1] = by + 1.45; G.c1[2] = z; G.at[0] = x; G.at[1] = by + 1.1; G.at[2] = z; G.face[0] = x; G.face[1] = by + 1.4; G.face[2] = z; spiritAt(G); return;
      }
      G.g.position.set(x, by, z); G.g.rotation.set(G.lean, ry, 0, 'YXZ');
      /* (the bundle leans about its foot: its face and its middle go with the lean) */
      const fy = RW.pocFace[0], fz2 = RW.pocFace[1], sl = Math.sin(G.lean), cl = Math.cos(G.lean), sy = Math.sin(ry), cy = Math.cos(ry);
      const ff = fy * sl + fz2 * cl, fu = fy * cl - fz2 * sl, mf = 1.15 * sl, mu = 1.15 * cl;
      G.c0[0] = x; G.c0[1] = by + 0.2; G.c0[2] = z; G.c1[0] = x + sy * 1.72 * sl; G.c1[1] = by + 1.72 * cl; G.c1[2] = z + cy * 1.72 * sl;
      G.at[0] = x + sy * mf; G.at[1] = by + mu; G.at[2] = z + cy * mf; G.face[0] = x + sy * ff; G.face[1] = by + fu; G.face[2] = z + cy * ff;
      if (G.tie) { const up = (G.st === 'hangUp' || G.st === 'lower') && G.tieTop != null && G.g.visible; G.tie.visible = up;
        if (up) { const y0 = G.c1[1] + 0.06, len = Math.max(0.05, G.tieTop - y0); G.tie.position.set(G.c1[0], y0 + len / 2, G.c1[2]); G.tie.scale.set(1, len, 1); } }
      spiritAt(G);
    }
    function ghostShow(G, on) { if (G.P) { G.P.hidden = !on; G.P.group.visible = on && G.P.ready; } else { G.g.visible = on; if (!on) { G.g.position.y = -40; if (G.tie) G.tie.visible = false; } } if (!on) spiritOff(G); }
    function ghostStart(G, o) { Object.assign(G, { on: true, t: 0, y: 0, lean: 0, turn: 0, tgt: null, idle: false, air: false, ryFix: null, solo: false, bound: false, then: null, dropS: null, vaultTo: null, v: 0, chargeAt: null, goAt: null, dir: null, ring0: 0, stations: false, stn: 0, born: null, blinkAt: null, blink: 0, toldV: false, ph: RG.ghosts.length * 1.7 + RG.t }, o); ghostFade(G, 1); ghostShow(G, true); ghostPlace(G); if (!RG.ghosts.includes(G)) RG.ghosts.push(G); voSee(G.kind); return G; }
    /* (a pocong's entrances, the plan's 9.3.2: hopping in down the path; in from the side, `dTo` the line it comes onto;
       up out of the drain or down from the tree's limb, `y0` where it starts and `drop` its lowering; `lying`, a bundle
       in the road that sits up as he reaches it: the first fast one) */
    function ghostSpawn(s, d, fast, o = {}) {
      const G = POCONGS.find(p => !p.on); if (!G) return null;
      const st = o.st || (o.lying ? 'lie' : o.drop ? 'lower' : o.y0 < 0 ? 'rise' : 'come');
      return ghostStart(G, Object.assign({ st, s, d, fast: !!fast, hop: 0, dTo: null, y0: 0, tellAt: 2.4 + rgRnd() * 1.9, tieTop: st === 'hangUp' ? (o.y0 || 0) + 4.3 : st === 'lower' ? (o.y0 || 0) + 2.9 : null }, o, o.lying ? { lean: 1.42, y: 0.16 } : o.y0 ? { y: o.y0 } : null));
    }
    /* a file of three soldiers standing in the footway ahead, one behind another; the pontianak hung high to one side;
       the lady in red standing on the path */
    /* (`side` 1: the file comes onto the path from the road's side; the pontianak's `over`: straight down from overhead,
       at her fast pace from the first; the lady may be stood at a place of the road's own: under lamp B) */
    function soldiersSpawn(s, side = 0) { SOLDIERS.forEach((G, i) => { if (!G.on) { const dT = (i % 2 ? 0.22 : -0.22); ghostStart(G, { st: 'rank', s: s - i * 1.25, d: side ? side * (3.4 + i * 0.5) : dT, dTo: dT, rank: i, walked: 0 }); } }); }
    function pontiSpawn(side, over) { if (!PONTI.on) ghostStart(PONTI, { st: 'hang', s: RG.s - (over ? 8 : RW.hang[0]), d: side * RW.hang[1], y: over ? 5.4 : RW.hang[2], pass: over ? 1 : 0, hp: 2, side: side || 1, over: !!over }); }
    function ladySpawn(sAt, d, stations) { if (!LADY.on) ghostStart(LADY, { st: 'stand', s: sAt != null ? sAt : RG.s - RW.ladyAt, d: d != null ? d : 0.25, hp: RW.ladyHp, walked: 0, stations: !!stations, stn: 0, turn: stations ? Math.PI : 0, idle: !!stations, downT: 0, unseenT: 0, moved: false, calledOut: false }); }
    function ghostGone(G) { G.on = false; G.st = 'off'; ghostShow(G, false); const i = RG.ghosts.indexOf(G); if (i >= 0) RG.ghosts.splice(i, 1); }
    /* how far a ghost is from what it is after (him, or the one of the nine it goes for), in the road's plane */
    const ghostGap = (G) => { const T = ghTgt(G); return Math.hypot(T[0] - G.s, T[1] - G.d); };

    /* ---------------------------------------------------------------- the golden breath, seen: a burst where it lands and a
       quick streak up to it from under his eyes (no hand, no thing in a hand: R17, R23). Two small textures, drawn once */
    const rgTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
      g.addColorStop(0, 'rgba(255,246,214,1)'); g.addColorStop(0.25, 'rgba(255,214,120,0.85)'); g.addColorStop(0.6, 'rgba(232,160,48,0.3)'); g.addColorStop(1, 'rgba(200,120,20,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const BURSTS = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.SpriteMaterial({ map: rgTex, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, fog: false, opacity: 0 }); mats.push(m);
      const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 9; world.add(sp); BURSTS.push({ sp, t0: -9, size: 1, life: 0.4, drift: [0, 0, 0] });
    }
    function burstAt(p, size, life, drift) {
      const B = BURSTS.reduce((a, b) => (a.t0 <= b.t0 ? a : b));
      B.t0 = RG.t; B.size = size; B.life = life; B.drift = drift || [0, 0.25, 0]; B.sp.position.set(p[0], p[1], p[2]); B.sp.visible = true;
    }
    function burstTick(dt) {
      for (const B of BURSTS) { if (!B.sp.visible) continue; const u = (RG.t - B.t0) / B.life;
        if (u >= 1 || u < 0) { B.sp.visible = false; B.sp.material.opacity = 0; continue; }
        const k = 0.35 + 0.65 * rgEase(Math.min(1, u * 1.6)); B.sp.scale.setScalar(B.size * k); B.sp.material.opacity = (1 - u) * (1 - u);
        B.sp.position.x += B.drift[0] * dt; B.sp.position.y += B.drift[1] * dt; B.sp.position.z += B.drift[2] * dt; }
    }

    /* ---------------------------------------------------------------- a tap: his breath goes where it was pointed. The
       nearest ghost whose body the ray passes (a hand-span's grace round it) is thrown back; a miss still spends the mark */
    function rayToGhost(r, G) {
      const o = r.origin, d = r.dir, a = G.c0, b = G.c1;
      /* the closest approach of the ray to the body's own line (its feet to its head; the flying one's hips to her head),
         taken at a few places along it (a short line: enough) */
      let best = 1e9, at = 0;
      if (a) for (let i = 0; i <= 6; i++) { const k = i / 6, vx = a[0] + (b[0] - a[0]) * k - o[0], vy = a[1] + (b[1] - a[1]) * k - o[1], vz = a[2] + (b[2] - a[2]) * k - o[2], t = vx * d[0] + vy * d[1] + vz * d[2];
        if (t < 0.4 || t > RW.reach) continue; const dx = vx - d[0] * t, dy = vy - d[1] * t, dz = vz - d[2] * t, dd = Math.hypot(dx, dy, dz); if (dd < best) { best = dd; at = t; } }
      return { miss: best, at };
    }
    /* which states of a ghost a breath can land on, and whether it is striking (a breath then is a PERFECT) */
    const GH_OPEN = { pocong: ['come', 'tell', 'strike', 'lie', 'situp', 'rise', 'lower', 'stand', 'hangUp', 'fall', 'cross', 'vault'], soldier: ['rank', 'march', 'halt', 'charge', 'grab', 'stand', 'mark'], pontianak: ['hang', 'dive', 'perch', 'arc'], redlady: ['stand', 'tell', 'strike'] };
    const ghStriking = (G) => G.st === 'tell' || G.st === 'strike' || G.st === 'grab' || (G.st === 'charge') || (G.st === 'dive' && ghRing(G) > 0);
    function breathAt(r) {
      if (!RG.on || RG.ended) return;
      RG.taps++;
      if (RG.downK > 0.5) { rgSay(W.rgLift, 'lift54'); return; }
      if (RG.breath <= 0) { rgSay(W.rgNoBreath, 'nobr54'); voSay('nobreath', { pri: 2 }); if (kit && kit.buzz) kit.buzz([30]); return; }
      RG.breath--; RG.refT = 0;
      let hit = null, hb = null;
      for (const G of RG.ghosts) { if (!GH_OPEN[G.kind].includes(G.st)) continue; const q = rayToGhost(r, G); if (q.miss < Math.max(0.42 + RW.grace, q.at * RW.far) && (!hb || q.at < hb.at)) { hit = G; hb = q; } }
      /* (under the tree: a pale light on a strand, or the tip of its hair on the ground, if that is nearer than any ghost) */
      const bh = RG.boss ? bossRay(r) : null;
      if (bh && (!hb || bh.at < hb.at)) { const o2 = r.origin, d2 = r.dir;
        burstAt([o2[0] + d2[0] * 1.1, o2[1] - 0.16 + d2[1] * 1.1, o2[2] + d2[2] * 1.1], 0.5, 0.22, [d2[0] * 6, d2[1] * 6, d2[2] * 6]); burstAt(bh.p, 1.9, 0.5, [0, 0.4, 0]);
        sfx54('u54breath', 0.9, 0); RG.tapT = RG.t; bossStruck(bh); return; }
      const o = r.origin, d = r.dir, far = hit ? hb.at : 9, p = [o[0] + d[0] * far, o[1] + d[1] * far, o[2] + d[2] * far];
      burstAt([o[0] + d[0] * 1.1, o[1] - 0.16 + d[1] * 1.1, o[2] + d[2] * 1.1], 0.5, 0.22, [d[0] * 6, d[1] * 6, d[2] * 6]);
      burstAt(p, hit ? Math.max(2.3, far * 0.16) : 1.1, hit ? 0.5 : 0.3, [0, 0.4, 0]);
      /* (a far one: the breath is SEEN going out to it, a run of gold down its line) */
      if (far > 7) for (let m = 4; m < far - 1.5; m += 4) RG.fx.push({ at: RG.t + m * 0.004, p: [o[0] + d[0] * m, o[1] - 0.12 + d[1] * m, o[2] + d[2] * m], size: 0.8, life: 0.22 });
      /* (his breath on the road: its two takes in turn and never at the same pitch twice running, by a count of its own,
         so nothing is drawn from the game's stream for a sound: v6.15) */
      { const n = RG.blowN = (RG.blowN || 0) + 1; sfx54(n % 2 ? 'u54blow' : 'u54blowb', 0.9, 0, BLOW_RATE[n % BLOW_RATE.length]); } RG.tapT = RG.t;
      if (!hit) { RG.misses++; RG.streak = 0; return; }
      const perfect = ghStriking(hit);
      /* what a breath does to each: the pocong and a soldier go at once; the pontianak is turned back by the first and
         broken by the second (or by one as she strikes); the lady in red is pushed back, and broken by her third */
      /* (thrown AWAY FROM HIM, whichever side it came from) */
      let gone = true; const aw = ghAway(hit);
      if (hit.kind === 'pontianak' && !perfect && hit.hp > 1) { hit.hp--; gone = false; hit.st = 'reel'; hit.t = 0; hit.from = [hit.s, hit.d, hit.y]; hit.to = [hit.s + aw[0] * 7, hit.d + aw[1] * 7, hit.y + 4.5]; hit.side = -hit.side; }
      else if (hit.kind === 'redlady' && hit.hp > 1) { hit.hp--; gone = false; hit.st = 'pushed'; hit.t = 0; hit.from = [hit.s, hit.d, 0]; { const k = hit.stations ? 1.6 : RW.ladyPush; hit.to = [hit.s + aw[0] * k, hit.d + aw[1] * k, 0]; } }
      else { const k = 3.2 + rgRnd(), j = (rgRnd() - 0.5) * 1.6; hit.st = 'back'; hit.t = 0; hit.idle = false; hit.ryFix = null; hit.from = [hit.s, hit.d, hit.y]; hit.to = [hit.s + aw[0] * k - aw[1] * j, hit.d + aw[1] * k + aw[0] * j, 0.5]; }
      if (gone) { RG.clears++; RG.stClears++; RG.streak++; rgNerve(perfect ? RN.perfect : RN.clear); RG.chant = Math.min(1, RG.chant + (perfect ? RN.chantPerfect : RN.chantPer)); }
      /* (a PERFECT is a held instant: the game's clock at a third for a breath: R33) */
      if (perfect) { RG.perfects++; if (kit && kit.railsSlow) { kit.railsSlow(0.3, { secs: 0.05 }); RG.slowT = RG.t + 0.14; } }
      if (gone) voSay(perfect ? 'perfect' : 'clear', { pri: 1, wait: 0.5, cool: 'clear' });
      if (kit && kit.buzz) kit.buzz(perfect ? [20, 30, 60] : [25]);
      /* (the breath lands: one thrown back, whole; one only turned or pushed, lighter and higher; heard from its side) */
      { const hp = hit.at || p, pan = panTo(hp[0], hp[2]); if (gone) sfx54('u54clear', 0.85, pan); else sfx54('u54clear', 0.6, pan, 1.22); }
      if (perfect && kit && kit.pop) kit.pop(W.rgPerfect, { at: [p[0], p[1] + 0.5, p[2]], tone: 'gold', secs: 0.9, key: 'perf54' });
    }
    const BLOW_RATE = [1, 1.05, 0.96, 1.02, 0.94];
    let rgSaidAt = -9;
    function rgSay(text, key) { if (kit && kit.pop && RG.t - rgSaidAt > 1.6) { rgSaidAt = RG.t; kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.5, key }); } }

    /* ---------------------------------------------------------------- a pocong's whole life, on the game's clock */
    function pocongTick(G, dt) {
      G.t += dt;
      if (G.st === 'hid') return;                                // (gone into the trees: nothing of it is drawn until its encounter brings it back)
      if (G.st === 'fadeout') { ghostFade(G, 1 - rg01(G.t / 0.7)); if (G.t >= 0.7) { ghostGone(G); return; } }
      else if (G.st === 'stand') {
        /* standing where it was put (far off under a lamp, along the far kerb): only there, until its encounter sends it */
        G.y = 0; G.lean = 0.03 * Math.sin(G.t * 1.1 + G.ph);
      } else if (G.st === 'hangUp') {
        /* strung up in a crown on its own ties: it turns a little and sways. Its tie lets go as he comes under it
           (`dropS`); one he has walked on past is gone */
        G.lean = 0.1 * Math.sin(G.t * 1.2 + G.ph); G.turn = 0.7 * Math.sin(G.t * 0.45 + G.ph);
        if (G.dropS != null && RG.s <= G.dropS) { G.st = 'fall'; G.t = 0; G.y0 = G.y; G.turn = 0; G.idle = false; sfx54('u54snap', 1, 0); camTo(G, { zoom: 1.1, secs: 1.6, how: 'whip' }); }
        else if (RG.s < G.s - 5) { G.st = 'fadeout'; G.t = 0; }
      } else if (G.st === 'fall') {
        /* its tie let go: straight down onto its feet, in under half a second; near him, it leans back at once */
        const u = rg01(G.t / 0.45); G.y = G.y0 * (1 - u * u); G.lean = 0.25 * (1 - u);
        if (u >= 1) { G.y = 0; G.air = false; G.lean = 0; sfx54('u54pocland', 0.9, 0); RG.kickA = 0.3; RG.kickT = RG.t;
          if (ghostGap(G) < 5) { G.st = 'tell'; G.t = 0; G.fast = true; G.ring0 = 0.5; sfx54('u54poctell', 0.9, 0); } else { G.st = 'come'; G.t = 0; } }
      } else if (G.st === 'cross') {
        /* bounding across his way, not at him: from where it was to `to`; then what its encounter says */
        const L = Math.hypot(G.to[0] - G.from[0], G.to[1] - G.from[1]) || 1, u = rg01(G.t * RW.bound / L), per = 0.62, a = (G.t % per) / per;
        G.s = G.from[0] + (G.to[0] - G.from[0]) * u; G.d = G.from[1] + (G.to[1] - G.from[1]) * u; G.y = 0.5 * Math.sin(Math.PI * a); G.lean = 0.18 * Math.sin(Math.PI * a);
        { const p0 = wp54(G.from[0], G.from[1], 0), p1 = wp54(G.to[0], G.to[1], 0); G.ryFix = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]); }
        if (u >= 1) { G.y = 0; G.lean = 0; G.ryFix = null; const f = G.then; G.then = null; if (f) f(G); else { G.st = 'fadeout'; G.t = 0; } if (G.st === 'hid') return; }
      } else if (G.st === 'vault') {
        /* one high hop over the drain's rail, onto the verge */
        const u = rg01(G.t / 0.7); G.s = G.from[0] + (G.to[0] - G.from[0]) * u; G.d = G.from[1] + (G.to[1] - G.from[1]) * u; G.y = 1.55 * Math.sin(Math.PI * u); G.lean = 0.3 * Math.sin(Math.PI * u);
        if (u >= 1) { G.y = 0; G.lean = 0; G.st = 'come'; G.t = 0; sfx54('u54pochop', 0.8, 0); }
      } else if (G.st === 'lie') {
        /* a bundle lying across the path, still; it sits up as he reaches it, and it is a fast one */
        G.lean = 1.42; G.y = 0.16; if (ghostGap(G) < 5.4) { G.st = 'situp'; G.t = 0; sfx54('u54poctell', 0.9, 0); }
      } else if (G.st === 'situp') {
        const u = rg01(G.t / 0.42); G.lean = 1.42 * (1 - rgEase(u)); G.y = 0.16 * (1 - u);
        if (u >= 1) { G.st = 'tell'; G.t = 0; G.y = 0; G.fast = true; }
      } else if (G.st === 'rise') {
        /* up out of the drain: straight up from under the coping; then over its rail in one hop (`vaultTo`) */
        const u = rg01(G.t / 1.25); G.y = G.y0 * (1 - rgEase(u)); G.lean = 0.1 * Math.sin(G.t * 5) * (1 - u);
        if (u >= 1) { G.y = 0; G.t = 0; if (G.vaultTo) { G.st = 'vault'; G.from = [G.s, G.d, 0]; G.to = [G.vaultTo[0], G.vaultTo[1], 0]; } else G.st = 'come'; }
      } else if (G.st === 'lower') {
        /* lowered from the tree's limb on its own ties, turning a little as it comes */
        const u = rg01(G.t / 2.3); G.y = G.y0 * (1 - rgEase(u)); G.lean = 0.07 * Math.sin(G.t * 2.2);
        if (u >= 1) { G.st = 'come'; G.t = 0; G.y = 0; G.air = false; sfx54('u54pochop', 0.7, 0); }
      } else if (G.st === 'come') {
        /* hop, land, wait, hop, STRAIGHT FOR WHAT IT IS AFTER (a long bound for one with ground to cover): the bundle
           rises and comes down a stride nearer; it leans into each hop */
        const per = RW.hopUp + RW.hopDown, k = (G.fast ? 1.5 : 1) * (G.bound ? 1.25 : 1), len = G.bound ? RW.boundLen : RW.hopLen, u = (G.t * k) % per, air = u < RW.hopUp, a = air ? u / RW.hopUp : 0;
        /* (a bound never carries it past the place it draws itself back at: a fast one had landed 0.9 m from him before it
           could lean back at all: read in the false alarm's own numbers, 15 Dec 2026) */
        if (air) { const room = ghostGap(G) - ((G.tellAt || RW.tellAt) - 0.35); if (room > 0) ghStep(G, Math.min((len / RW.hopUp) * k * dt, room)); G.y = (G.bound ? 0.52 : RW.hopY) * Math.sin(Math.PI * a); G.lean = 0.16 * Math.sin(Math.PI * a); }
        else { if (G.y > 0) sfx54('u54pochop', 0.7, 0); G.y = 0; G.lean = 0; }
        /* (it is not always there: on its way it is gone for a tenth of a second, and a little nearer when it is back) */
        if (G.blinkAt == null) G.blinkAt = G.t + 1.1 + ((G.ph * 7.3) % 1) * 1.4;
        if (!G.blink && G.t >= G.blinkAt) { G.blink = G.t + 1e-6; ghostFade(G, 0); }
        else if (G.blink && G.t - G.blink > 0.1) { G.blink = 0; G.blinkAt = G.t + 1.3 + ((G.t * 3.7 + G.ph) % 1) * 1.6; ghostFade(G, 1); const room = ghostGap(G) - ((G.tellAt || RW.tellAt) + 0.4); if (room > 0.2) ghStep(G, Math.min(0.75, room)); }
        if (ghostGap(G) < (G.tellAt || RW.tellAt) && !air) { G.st = 'tell'; G.t = 0; G.y = 0; if (G.blink) { G.blink = 0; ghostFade(G, 1); } sfx54('u54poctell', 0.9, 0); }
      } else if (G.st === 'tell') {
        /* it draws itself back before it throws itself: the red ring closes over exactly this long */
        const T = G.fast ? RW.tellFast : RW.tell, u = rg01(G.t / T); G.lean = -0.3 * rgEase(u); G.y = 0.02 * Math.sin(G.t * 40);
        if (u >= 1) { G.st = 'strike'; G.t = 0; G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'strike') {
        /* it throws itself at a face, by the line it came on: over in a fifth of a second */
        /* (its FACE ends in front of his: the bundle leans in about its foot and rises a hand, so the face, 1.54 up it,
           stands 0.42 m before the lens just under his eye line: read at 0.96 of the strike, tools/probes/e5c4ghosts.mjs) */
        const u = rg01(G.t / RW.strike), e = u * u, L = -0.3 + (RW.pocLean + 0.3) * e, fy = RW.pocFace[0], fz = RW.pocFace[1];
        const ff = fy * Math.sin(L) + fz * Math.cos(L), fu = fy * Math.cos(L) - fz * Math.sin(L), T = ghShort(G, RW.face.pocong[0] + ff);
        G.s = G.from[0] + (T[0] - G.from[0]) * e; G.d = G.from[1] + (T[1] - G.from[1]) * e;
        G.y = (RW.eye - RW.face.pocong[1] - fu) * e + 0.18 * Math.sin(Math.PI * u); G.lean = L;
        if (u >= 1) ghostLands(G);
      } else if (G.st === 'back') {
        /* thrown back by the breath: up and away from him, turning over, breaking up in gold */
        const u = rg01(G.t / RW.back), e = 1 - (1 - u) * (1 - u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e;
        G.y = G.from[2] + 1.1 * Math.sin(Math.PI * Math.min(1, u * 1.1)) * (1 - 0.4 * u); G.lean = -1.5 * e; ghostFade(G, 1 - rgEase(rg01((u - 0.35) / 0.65)));
        if (u > 0.35 && !G.popped) { G.popped = true; const p = G.g.position; burstAt([p.x, p.y + 0.9, p.z], 2.6, 0.6, [0, 0.9, 0]); }
        if (u >= 1) { G.popped = false; ghostGone(G); return; }
      } else if (G.st === 'through') {
        /* it went through him, cold: on past him by its own line, fading; what was not cleared falls on the nine */
        const u = rg01(G.t / 0.5); ghPast(G, 6 * dt); ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; }
      }
      ghostPlace(G);
    }
    /* how far a ghost's red ring has closed, 0 to 1 (0: not red yet) */
    function ghRing(G) {
      if (G.st === 'tell') { const r0 = G.ring0 || 0; return r0 + (1 - r0) * rg01(G.t / (G.kind === 'redlady' ? RW.ladyTell : G.fast ? RW.tellFast : RW.tell)); }
      if (G.st === 'strike' || G.st === 'grab') return 1;
      if (G.st === 'fall') return 0.5 * rg01(G.t / 0.45);
      if (G.st === 'charge') return rg01(1 - (ghostGap(G) - RW.grabAt) / Math.max(0.5, G.g0 - RW.grabAt));
      if (G.st === 'dive') { const T = G.pass ? RW.diveFast : RW.dive, tell = G.pass ? RW.diveTellFast : RW.diveTell; return rg01((G.t - (T - tell)) / tell); }
      return 0;
    }
    /* thrown back by the breath and breaking up in gold: every kind's end (its own take over it where it has one) */
    function ghostBack(G, dt, take, t0, t1) {
      const u = rg01(G.t / (G.kind === 'soldier' ? RW.fall : RW.back)), e = 1 - (1 - u) * (1 - u);
      G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e;
      if (G.kind === 'pontianak') G.y = G.from[2] + 1.2 * e; else if (G.kind !== 'soldier' && G.kind !== 'redlady') G.y = G.from[2] + 1.1 * Math.sin(Math.PI * Math.min(1, u * 1.1)) * (1 - 0.4 * u);
      if (take) pose(G.P, take, t0 + (t1 - t0) * u); else G.lean = -1.5 * e;
      ghostFade(G, 1 - rgEase(rg01((u - 0.4) / 0.6)));
      if (u > 0.4 && !G.popped) { G.popped = true; burstAt([G.at[0], G.at[1], G.at[2]], 2.6, 0.6, [0, 0.9, 0]); }
      if (u >= 1) { G.popped = false; ghostGone(G); return true; }
      return false;
    }
    /* a strike that has landed: on him (his eyes up) or through him (down) */
    function ghostLands(G) { ghDirSet(G); if (G.tgt && G.tgt.P) { lineHit(G); return; } if (RG.downK > 0.6) passThrough(G); else scare(G); }
    /* one that got to the nine: what reaches them costs them as one let past him does */
    function lineHit(G) { RG.through++; RG.stThrough++; G.st = 'through'; G.t = 0; sfx54('u54cry', 1, 0); if (kit && kit.buzz) kit.buzz([60, 40, 60]); if (RG.stg > 0) rgNerve(-RN.through);
      voSay('cryNine', { pri: 2 }); }                                        // (one of them cries out, if nobody is speaking: said now or not at all)
    /* THE HEADLESS SOLDIERS: a file standing in the footway; it marches on him in step; each in turn breaks ranks, runs
       and seizes with both hands. (Walking and Running are the rig's own; Grab a written take; thrown back, he stands
       to attention, his arms fly wide and he falls flat: Shot_and_Fall_Backward) */
    /* (the file's own order: the one at its head is the lowest rank still standing in it; while one of it is running at
       him or has hold of him the rest stand to attention where they are, and the next goes a beat after that one is
       settled, each a little faster than the one before: the third's ring closes in about a second) */
    function soldierLead() { let L = null; for (const G of SOLDIERS) if (G.on && !G.solo && (G.st === 'rank' || G.st === 'march' || G.st === 'halt') && (!L || G.rank < L.rank)) L = G; return L; }
    const soldierBusy = () => SOLDIERS.some(G => G.on && !G.solo && (G.st === 'charge' || G.st === 'grab'));
    function soldierGo(G) { G.st = 'charge'; G.t = 0; G.turn = 0; G.idle = false; G.g0 = ghostGap(G); G.walked = 0; G.runK = 1 + 0.22 * SOLDIERS.filter(o => !o.on || o.st === 'back' || o.st === 'through').length; sfx54('u54whistle', 0.9, 0); }
    function soldierTick(G, dt) {
      G.t += dt; const P = G.P, gap = ghostGap(G);
      if (G.st === 'hid') return;                               // (gone in the dark: not drawn until his encounter puts him somewhere)
      if (G.st === 'stand') pose(P, 'Shot_and_Fall_Backward', 0.12);           // at attention where he was put, until his encounter sends him
      else if (G.st === 'mark') {
        /* marking time far down the road, his back turned; near enough, he turns and runs */
        const pc = (P.pace && P.pace.Walking) || RW.march; G.walked += RW.march * dt; pose(P, 'Walking', stut(G.walked / pc, 8), true);
        if (gap < (G.goAt || 12)) soldierGo(G);
      }
      else if (G.st === 'rank') { pose(P, 'Shot_and_Fall_Backward', 0.12); if (G.t > 1.2 + G.rank * 0.15) { G.st = 'march'; G.t = 0; } }
      else if (G.st === 'march') {
        /* in step, straight for what he is after (him, or one of the nine: a file across the road at their side) */
        const pc = (P.pace && P.pace.Walking) || RW.march, v = G.v || RW.march; ghStep(G, v * dt); G.walked += v * dt; pose(P, 'Walking', stut(G.walked / pc, 8), true);
        if (!G.solo && soldierBusy()) { G.st = 'halt'; G.t = 0; }
        else if ((G.solo || G === soldierLead()) && gap < (G.chargeAt || RW.chargeAt)) soldierGo(G);
      } else if (G.st === 'halt') {
        pose(P, 'Shot_and_Fall_Backward', 0.12);
        if (!soldierBusy() && G === soldierLead() && G.t > 0.4) soldierGo(G);
      } else if (G.st === 'charge') {
        const pc = (P.pace && P.pace.Running) || RW.run, v = RW.run * (G.runK || 1); ghStep(G, v * dt); G.walked += v * dt; pose(P, 'Running', stut(G.walked / pc, 11), true);
        if (gap < RW.grabAt) { G.st = 'grab'; G.t = 0;
          /* (the take has already stepped in by its 0.9 s: his own spot goes back by that step, so the body does not jump) */
          pose(P, 'Grab', RW.grabT[0]); ghMeasure(G); ghStep(G, -(G.hipz || 0)); G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'grab') {
        /* his hands rise and close on a face, the empty collar behind them: turned by the take's own swing to his
           left, and lifted so the collar ends at the eye line with a hand either side under it */
        const u = rg01(G.t / RW.grab), e = u * u * (3 - 2 * u); pose(P, 'Grab', RW.grabT[0] + (RW.grabT[1] - RW.grabT[0]) * u); ghMeasure(G);
        G.turn = -(G.hdir || 0); headTo(G, e, RW.face.soldier[0], RW.face.soldier[1]);
        if (u >= 1) { ghostLands(G); }
      } else if (G.st === 'back') { if (ghostBack(G, dt, 'Shot_and_Fall_Backward', 0.75, 2.75)) return; }
      else if (G.st === 'through') { const u = rg01(G.t / 0.5); ghPast(G, 6 * dt); ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; } }
      ghostPlace(G);
    }
    /* THE PONTIANAK: she hangs high ahead to one side, drifting; then she dives at his face. One breath turns her back
       up into the dark to come again from the other side, faster; a second, or one as she strikes, breaks her up. Three
       passes and she is gone. (Float, a written take, is her flight; BeHit_FlyUp her being turned back) */
    function pontiDive(G) { G.st = 'dive'; G.t = 0; G.from = [G.s, G.d, G.y]; sfx54('u54pcry', 1, 0); }
    /* (turned back or past him, she is out of sight; she comes again from somewhere else: high ahead on the road's side,
       round from behind over the bank, in over the road, or straight overhead: drawn, never the same twice running) */
    const PONTI_RE = [
      (G) => { G.st = 'hang'; G.over = false; G.side = 1; sfx54('u54plaugh', 0.5, 0.4); },
      /* (her ways through the air keep to the road's side and under the crowns: the road trees stand on the bank's side
         and reach over the path from about 5 m up; a limb lay across her in the overhead pass's own picture, 15 Dec 2026) */
      (G) => { G.st = 'arc'; G.path = [[-5, 9, 6.5], [9, 8, 4.5], [8, 3.0, 3.2]]; G.dur = 2.0; },
      (G) => { G.st = 'arc'; G.path = [[2, 12.6, 6.5], [13, 6, 4.5], [7, -0.9, 3.0]]; G.dur = 2.2; },
      (G) => { G.st = 'hang'; G.over = true; sfx54('u54plaugh', 0.55, 0); },
    ];
    function pontiRe(G) { let k = Math.floor(rgRnd() * PONTI_RE.length); if (k === G.reLast) k = (k + 1) % PONTI_RE.length; G.reLast = k;
      G.t = 0; ghostFade(G, 1); PONTI_RE[k](G);
      if (G.st === 'arc') { G.s = RG.s - G.path[0][0]; G.d = RG.d + G.path[0][1]; G.y = G.path[0][2]; } else { G.s = RG.s - (G.over ? 8 : RW.hang[0]); G.d = G.over ? 0 : G.side * RW.hang[1]; G.y = G.over ? 4.6 : RW.hang[2]; }
      ghostPlace(G); camTo(G, { zoom: 1.3, secs: 2.4, how: 'whip' }); }
    function pontiTick(G, dt) {
      G.t += dt; const P = G.P; G.air = true;
      if (G.st === 'perch') {
        /* hung where her encounter put her (over a lamp's head against the sky; low among the banana leaves): she only
           hangs there, her hair moving; then she comes the whole way */
        G.s = G.home[0]; G.d = G.home[1] + Math.sin(RG.t * 0.9) * 0.12; G.y = G.home[2] + Math.sin(RG.t * 1.3) * 0.1; pose(P, 'Float', stut(RG.t, 9), true);
        if (G.t > (G.wait || 2)) pontiDive(G);
      } else if (G.st === 'arc') {
        /* a long sweep round him, in his own frame so she keeps her distance as he walks ([ahead, toward the road, up]) */
        const u = rg01(G.t / G.dur), e = rgEase(u), a = G.path, q = (i) => (1 - e) * (1 - e) * a[0][i] + 2 * (1 - e) * e * a[1][i] + e * e * a[2][i];
        G.s = RG.s - q(0); G.d = RG.d + q(1); G.y = q(2); pose(P, 'Float', stut(RG.t, 9), true);
        if (u >= 1) pontiDive(G);
      } else if (G.st === 'hang') {
        if (G.over) { G.s = RG.s - 8; G.d = Math.sin(RG.t * 0.9) * 0.3; G.y = 4.6 + Math.sin(RG.t * 1.3) * 0.2; }
        else { G.s = RG.s - RW.hang[0]; G.d = G.side * RW.hang[1] + Math.sin(RG.t * 0.9) * 0.4; G.y = RW.hang[2] + Math.sin(RG.t * 1.3) * 0.25; }
        pose(P, 'Float', stut(RG.t, 9), true);
        if (G.t > (G.pass ? 1.4 : 2.4)) pontiDive(G);
      } else if (G.st === 'dive') {
        const T = G.pass ? RW.diveFast : RW.dive, u = rg01(G.t / T), e = u * u * (0.6 + 0.4 * u);
        /* (her HEAD comes to his face: how far it leads her own spot and how high it rides are read from her take) */
        pose(P, 'Float', RG.t, true); ghMeasure(G); headTo(G, e, RW.face.pontianak[0], RW.face.pontianak[1]);
        if (u >= 1) { const down = RG.downK > 0.6; ghostLands(G); G.st = 'round'; G.t = 0; G.from = [G.s, G.d, G.y]; if (down) ghostFade(G, 1); }
      } else if (G.st === 'reel') {
        /* turned back by a breath: up and away from him, and gone into the dark */
        const u = rg01(G.t / RW.reel), e = rgEase(u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e; G.y = G.from[2] + (G.to[2] - G.from[2]) * e; pose(P, 'BeHit_FlyUp', 0.2 + 0.9 * u);
        ghostFade(G, 1 - rg01((u - 0.55) / 0.45));
        if (u >= 1) { G.pass++; pontiRe(G); }
      } else if (G.st === 'round') {
        /* past him: up and on by her own line, out of sight; she comes again from somewhere else, or she is gone after her third pass */
        const u = rg01(G.t / 0.6); ghPast(G, 7 * dt); G.y += 3 * dt; ghostFade(G, 1 - u); pose(P, 'Float', RG.t, true);
        if (u >= 1) { G.pass++; if (G.pass >= RW.passes) { ghostGone(G); return; } pontiRe(G); }
      } else if (G.st === 'back') { if (ghostBack(G, dt, 'Hit_Reaction', 0.1, 1.4)) return; }
      ghostPlace(G);
    }
    /* THE LADY IN RED: she stands on the path. She never moves while he looks: every moment his eyes are down she is
       nearer, and when they come up she is standing still again. Near enough, she opens her arms and comes. A breath
       pushes her back down the path; the third breaks her up. (Her stand is her Walking take's upright passing frame;
       her coming is Zombie_Scream) */
    /* HER STATIONS (the plan's 9.3.3b; the way back's last stretch): she is NEVER SEEN TO MOVE. Every time his eyes have
       been down a third of a second, or she has stood unseen for three, she is somewhere else and nearer: across the
       road abreast of him; behind the last of the nine, among their torches (one of them calls out: the lens turns);
       on the path ahead, her back to him; at his right hand, where her arms open. A breath sends her back one station;
       her third breaks her up. Each a place from him as he then stands: [s, d, her turn from facing him] */
    function ladyAt54(n) {
      if (n === 1) return [RG.s - 4.5, 9.6, 0];
      if (n === 2) { const F = FOL.length ? FOL.reduce((a, b) => (b.s > a.s ? b : a)) : null; return F ? [F.s + 1.35, 0.3, 0] : [RG.s + 9, 0.3, 0]; }
      if (n === 3) return [RG.s - 6.5, 0.3, Math.PI];
      return [RG.s - 1.7, -1.75, 0];
    }
    function ladyMove(G, n) { n = Math.max(1, Math.min(4, n)); const q = ladyAt54(n); G.stn = n; G.s = q[0]; G.d = q[1]; G.turn = q[2]; G.t = 0; G.unseenT = 0; G.walked = n * 0.43; ghostFade(G, 1); ghostPlace(G);
      if (n === 2 && !G.calledOut) { G.calledOut = true; rgAt(0.5, () => { if (!G.on || G.stn !== 2 || G.st !== 'stand') return;
        if (kit && kit.pop) kit.pop(W.rgWho, { screen: { sx: 0.5, sy: 0.4 }, tone: 'white', big: true, secs: 1.5, key: 'nine54' }); sfx54('u54cry', 0.8, 0); camTo(G, { zoom: 1.5, secs: 2.2, how: 'whip' }); }); } }
    function ladyTick(G, dt) {
      G.t += dt; const P = G.P, gap = ghostGap(G);
      if (G.st === 'stand') {
        if (G.stations) {
          if (RG.downK > 0.5) { G.downT = (G.downT || 0) + dt; if (G.downT >= 0.3 && !G.moved) { G.moved = true; ladyMove(G, G.stn + 1); } } else { G.downT = 0; G.moved = false; }
          if (G.stn < 4) { if (!ghSeen(G)) { G.unseenT = (G.unseenT || 0) + dt; if (G.unseenT > 3.2 && G.t > 5) ladyMove(G, G.stn + 1); } else G.unseenT = 0; }
          /* (she stands exactly as a step left her, a foot off the ground: a different step at every station) */
          pose(P, 'Walking', 0.03 + (G.walked || 0), true);
          if (G.stn >= 4 && RG.downK < 0.3 && G.t > 0.45) { G.st = 'tell'; G.t = 0; G.idle = false; sfx54('u54lady', 1, 0); }
        } else {
          /* (she walks only while his eyes are down, her own walk driven by the ground she covers; when they come up she is
             standing exactly as that step left her, a foot off the ground: never the same picture twice) */
          if (RG.downK > 0.5 && gap > RW.ladyNear) { const st = Math.min(RW.ladyStep * dt, gap - RW.ladyNear); ghStep(G, st); G.walked = (G.walked || 0) + st; }
          pose(P, 'Walking', 0.03 + (G.walked || 0) / ((P.pace && P.pace.Walking) || 1.17), true);
          if (ghostGap(G) <= RW.ladyNear + 0.05 && RG.downK < 0.3) { G.st = 'tell'; G.t = 0; sfx54('u54lady', 1, 0); }
        }
      } else if (G.st === 'tell') {
        /* her arms open and she sinks: the red ring closes over exactly this */
        const u = rg01(G.t / RW.ladyTell); pose(P, 'Zombie_Scream', RW.ladyTellT[0] + (RW.ladyTellT[1] - RW.ladyTellT[0]) * u);
        if (u >= 1) { G.st = 'strike'; G.t = 0; G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'strike') {
        /* out of that crouch she comes UP at his face, her arms wide under it */
        const u = rg01(G.t / RW.ladyStrike); pose(P, 'Zombie_Scream', RW.ladyStrikeT[0] + (RW.ladyStrikeT[1] - RW.ladyStrikeT[0]) * u); ghMeasure(G);
        headTo(G, u * u, RW.face.redlady[0], RW.face.redlady[1]);
        if (u >= 1) { ghostLands(G); }
      } else if (G.st === 'pushed') {
        const u = rg01(G.t / 0.55), e = 1 - (1 - u) * (1 - u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e; pose(P, 'Hit_Reaction', 0.1 + 1.2 * u);
        if (G.stations) ghostFade(G, 1 - rg01((u - 0.5) / 0.5));
        if (u >= 1) { G.st = 'stand'; G.t = 0; if (G.stations) { G.idle = true; G.moved = true; ladyMove(G, G.stn - 1); } }
      } else if (G.st === 'back') { if (ghostBack(G, dt, 'BeHit_FlyUp', 0.1, 1.3)) return; }
      else if (G.st === 'through') { const u = rg01(G.t / 0.5); ghPast(G, 6 * dt); ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; } }
      ghostPlace(G);
    }
    const GH_TICK = { pocong: (G, dt) => pocongTick(G, dt), soldier: soldierTick, pontianak: pontiTick, redlady: ladyTick };
    function passThrough(G) {
      RG.through++; RG.stThrough++; G.st = 'through'; G.t = 0; RG.coldT = RG.t;
      sfx54('u54cold', 0.8, 0);
      if (RG.stg > 0) rgNerve(-RN.through);                     // (what he lets past goes for the nine behind him)
    }
    /* WHAT A HIT AND A PASS DO TO HIS SIGHT, on the game's own clock like everything else (so slow motion slows them, a
       pause holds them, and a probe that holds the clock can photograph them): the red at the edges of his sight from
       the instant he is hit, gone in seven tenths of a second; the cold as one goes through him, gone in a second and
       a fifth. Each is asked of the engine only when its share has changed */
    function rgFx() {
      const ur = (RG.t - RG.redT) / 0.7, kr = ur >= 0 && ur < 1 ? +(0.85 * (1 - ur) * (1 - 0.5 * ur)).toFixed(3) : 0;
      if (kit && kit.edge && kr !== RG.redK) { RG.redK = kr; kit.edge(kr > 0.004 ? { color: [190, 24, 24], k: kr, secs: 0.01 } : null); }
      /* (R41: HIS SIGHT CHILLS AS ONE CLOSES ON HIM: how near the nearest thing that is after HIM is; and whether
         anything is landing this instant) */
      let near = 99, land = 0;
      for (const G of RG.ghosts) { if (G.idle || (G.tgt && G.tgt.P) || !GH_OPEN[G.kind].includes(G.st)) continue; const dd = Math.hypot(G.s - RG.s, G.d - RG.d); if (dd < near) near = dd;
        if (G.st === 'strike' || G.st === 'grab' || G.st === 'fall' || (G.st === 'dive' && ghRing(G) > 0.45)) land = 1; }
      const nk = rg01((5.5 - near) / 4), uc = (RG.t - RG.coldT) / 1.2, kc = +Math.max(uc >= 0 && uc < 1 ? 0.55 * (1 - uc) : 0, Math.round(0.3 * nk * 25) / 25).toFixed(3);
      if (kit && kit.chill && kc !== RG.coldK) { RG.coldK = kc; kit.chill(kc, { secs: 0.01 }); }
      /* (R42: "some motion blur effect for the dramatic parts": THE PICTURE STREAKS while the lens whips to something,
         while a thing lands, and as he is hit, and at no other time: the engine's own after-image (the 35th seam), driven
         from how fast the lens is turning; asked of it only as its share changes) */
      { const w = Math.hypot(RG.cy.v, RG.cp.v), ku = (RG.t - RG.kickT) / 0.5, hit = ku >= 0 && ku < 1 ? (1 - ku) * (RG.kickA || 1) : 0;
        const sm = Math.round(Math.max(rg01((w - 1.4) / 5) * 0.62, land * 0.5, hit * 0.6) * 20) / 20;
        if (sm !== RG.smK) { RG.smK = sm; if (kit && kit.smear) kit.smear(sm, { secs: 0.06 }); } }
      /* (R41: A LAMP GUTTERS WHILE ONE STANDS NEAR IT, and burns again when it has gone) */
      for (let i = 0; i < LAMPS.length; i++) { const Lp = LAMPS[i]; if (Lp.st === 'dead' && !Lp.gh54) continue;
        let by = false; for (const G of RG.ghosts) if (G.on && G.at && G.st !== 'hid' && Math.hypot(G.at[0] - Lp.x, G.at[2] - Lp.z) < 7.5) { by = true; break; }
        if (by && Lp.st === 'on') { Lp.gh54 = true; lampSet(i, 'flick'); } else if (!by && Lp.gh54) { Lp.gh54 = false; if (Lp.st === 'flick') lampSet(i, 'on'); } }
    }
    function scare(G) {
      RG.hits++; RG.stHits++; RG.streak = 0; RG.kick = 1; RG.kickA = 1; RG.kickT = RG.t; RG.redT = RG.t; G.st = 'through'; G.t = 0;
      if (kit && kit.buzz) kit.buzz([90, 40, 180]);
      sfx54('u54scare', 1, 0); sfx54('u54msting', 0.9, 0);       // (the scare's own sound and the score's hit, together)
      cutLine('zv'); VO.wait.length = 0; voGrunt('ugh'); rgAt(1.1, () => voSay('hit', { pri: 2, wait: 1.5 }));   // (a hit knocks his words out of him, and a cry: R41 of chapter 3; then what he says of it)
      if (RG.stg === 0) return;                                  // (the stair's foot cannot be failed: its scare costs nothing)
      rgNerve(-RN.hit); RG.chant *= 0.5;                      // (a scare takes half of what the chant had gathered)
      rgCost(RW.hitSanity);
    }
    /* what a hit takes from his Sanity (the minigame's price, v9.3); one that would take the last of it is the loss: he
       begins the stretch again as it stood, never the chapter (the plan's 9.3.1) */
    function rgCost(d) { const san = kit && kit.stat ? kit.stat('sanity') : 100;
      if (Number.isFinite(san) && san + d <= RN.faintAt) { rgFail('faint'); return; }
      if (kit && kit.award) kit.award('sanity', d, { minigame: true }); }
    /* THE NINE'S NERVE: a bar. It runs down while anything is coming and at every one that goes through him; a clear
       gives a little back. Empty, one of the nine stops (said by name, a mark goes dark, the bar half refills); at the
       fourth, they cannot go on */
    function rgNerve(d) { if (RG.failed || RG.ended) return; RG.nerve = Math.max(0, Math.min(1, RG.nerve + d));
      if (RG.nerve > 0 || RG.stg === 0) return;
      RG.broken++; RG.stBroken++; RG.nerve = RN.breakTo;
      if (kit && kit.pop) kit.pop(W.rgBroke.replace('{who}', NINE54[Math.min(NINE54.length - 1, RG.broken - 1)]), { screen: { sx: 0.5, sy: 0.36 }, tone: 'white', big: true, secs: 1.9, key: 'nine54' });
      sfx54('u54broke', 1, 0); if (kit && kit.buzz) kit.buzz([60, 60, 60]);
      if (RG.broken >= RN.maxBroken) rgFail('nine'); else voBroke(RG.broken - 1); }
    const rgLoss = () => ({ say: RG.failWhy === 'nine' ? W.rgLostNine : RG.failWhy === 'ryan' ? W.rgLostRyan : W.rgLostFaint, teaching: W.rgLostTeach, resume: true });
    function rgFail(why) { if (RG.failed) return; RG.failed = true; RG.failWhy = why; RG.held = false; RG.look = null; voStop(); voFaint();
      sfx54('u54mfall', 1, 0);                                 // (the loss is not silent either: a low swell and its tail)
      rgSightBack(); chantBtn();
      if (kit) { kit.railsMarks(null); kit.objective(null); if (kit.railsSlow) kit.railsSlow(null, { secs: 0 }); }
      RG.loseWait = !(kit && kit.lose && kit.lose(rgLoss())); }
    function rgCall(text) { if (kit && kit.pop) kit.pop(text, { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 1.25, key: 'call54' }); }
    /* THE TREE LOOKS (the plan's 9.3.3, stretch 4): a white ring opens from the top of his sight; when it has opened, his
       eyes must be down, and stay down until it has looked away. Seen: Sanity, hard, and the nine's nerve */
    function treeLook(fast) { RG.look = { t0: RG.t, warn: fast ? RN.lookWarnFast : RN.lookWarn, st: 'warn', t1: 0 }; sfx54('u54look', 1, 0); rgCall(W.rgLookCall); voSay('look', { pri: 3 }); }
    function lookLands() { const K = RG.look; K.st = 'seen'; K.t1 = RG.t; RG.hits++; RG.stHits++; RG.streak = 0; RG.kick = 1; RG.kickA = 1; RG.kickT = RG.t; RG.redT = RG.t; cutLine('zv'); VO.wait.length = 0; voGrunt('gasp');
      if (kit && kit.buzz) kit.buzz([200, 60, 200]); sfx54('u54seen', 1, 0);
      if (kit && kit.pop) kit.pop(W.rgSeen, { screen: { sx: 0.5, sy: 0.36 }, tone: 'white', big: true, secs: 1.6, key: 'nine54' });
      rgNerve(-RN.lookNerve); rgCost(RN.lookSanity); }
    function lookTick() { const K = RG.look; if (!K) return;
      if (K.st === 'warn') { if (RG.t - K.t0 >= K.warn) { if (RG.downK > 0.6) { K.st = 'held'; K.t1 = RG.t; } else lookLands(); } }
      else if (K.st === 'held') { if (RG.downK < 0.4) lookLands(); else if (RG.t - K.t1 >= RN.lookHold) { RG.look = null; rgNerve(0.05); sfx54('u54lookoff', 0.8, 0); rgSay(W.rgLookOff, 'lookoff54'); } }
      else if (RG.t - K.t1 > 0.9) RG.look = null; }
    /* CHANT ALOUD (the plan's 9.3.1: the genre's smart bomb): clean clears fill it; full, a gold button stands in the
       middle; pressed, he chants out loud and the nine take it up: gold rolls down the road, everything on it is
       thrown back, the nine's nerve lifts, and one who had stopped walks again. The game's clock slows for it */
    /* (15 Dec 2026, the tree fight's own picture: full, it stood 90 px across in the MIDDLE of the screen, on the path its hair
       runs along: "a minigame panel never covers what it asks the player to watch" (v18.0). It is now one of the engine's
       round buttons in the right column from the moment anything has gathered: its ring fills as the chant gathers (the
       button's own `wait`), it says why while it is not full (`locked`), and it beats when it is. The gauge once drawn
       at the screen's foot is gone with it: one thing in one place) */
    function chantBtn() { if (!kit || !kit.button) return;
      const k = RG.on && !RG.ended && !RG.failed ? Math.round(rg01(RG.chant) * 20) / 20 : -1;
      if (k === RG.chantShown) return; RG.chantShown = k;
      if (k < 0.05) { kit.button('chant54', null); return; }
      kit.button('chant54', { label: k >= 1 ? W.rgChantBtn : W.rgChantLbl, key: 'KeyC', down: true, wait: 1 - k, pulse: k >= 1, locked: k >= 1 ? null : W.rgChantNot, onPress: () => chantAloud() }); }
    function chantAloud() { if (!RG.on || RG.ended || RG.failed || RG.chant < 1) return;
      RG.chant = 0; chantBtn(); voSay('chantUp', { pri: 3 });
      for (const G of RG.ghosts.slice()) { if (!GH_OPEN[G.kind].includes(G.st) && G.st !== 'reel' && G.st !== 'pushed' && G.st !== 'round') continue;
        { const aw = ghAway(G), k = 3.4 + rgRnd(); G.st = 'back'; G.idle = false; G.ryFix = null; G.t = -0.1 * Math.min(6, Math.hypot(G.s - RG.s, G.d - RG.d) / 2.5); G.from = [G.s, G.d, G.y]; G.to = [G.s + aw[0] * k, G.d + aw[1] * k + (rgRnd() - 0.5) * 1.6, 0.5]; } RG.clears++; RG.stClears++; }
      rgNerve(0.2);
      if (RG.broken > 0) { RG.broken--; voFreed(RG.broken); if (kit && kit.pop) kit.pop(W.rgBack.replace('{who}', NINE54[Math.min(NINE54.length - 1, RG.broken)]), { screen: { sx: 0.5, sy: 0.42 }, tone: 'white', secs: 1.8, key: 'nine54' }); }
      if (kit && kit.railsSlow) { kit.railsSlow(0.35, { secs: 0.1 }); RG.slowT = RG.t + 0.42; }
      rgCall(W.rgChantCall); sfx54('u54chantall', 1, 0); sfx54('u54mchantup', 0.9, 0); if (kit && kit.buzz) kit.buzz([40, 30, 40, 30, 120]);
      for (let i = 1; i <= 8; i++) { const [x, z] = roadPos(RG.s - i * 2.4 * (RG.mirror ? -1 : 1), RG.d + (i % 2 ? 0.55 : -0.55)); RG.fx.push({ at: RG.t + i * 0.06, p: [x, 0.85, z] }); }
      if (RG.boss) for (const Q of RB.runners) if (Q.on) { Q.on = false; RG.clears++; } }
    /* A STRETCH BEGUN, AND A STRETCH CLEARED: its rank from what it cost (S, A, B or C), the nerve lifted, the look back
       over his shoulder at the nine, and THE GAME'S PLACE KEPT: the mark says which stretch is next and how many of the
       nine have stopped, and the run is held as it stands (kit.losePoint), so a loss begins that stretch again */
    function stretchBegin(k) { RG.stg = k; RG.stDone = false; RG.called = false; RG.stClears = 0; RG.stHits = 0; RG.stThrough = 0; RG.stBroken = 0; }
    /* THE NINE STEADY HIM where the run is held (15 Dec 2026). A loss begins the stretch again AS IT STOOD (the plan's 9.3.1): a slow
       player reached the fourth stretch with Sanity 40 (build 54), and one who reaches a held place with almost none would begin it
       again and again with almost none: nothing soft-locks (v7.4). So before the run is held his Sanity is brought up to a floor:
       45 on the road, 60 at the tree (its fight takes more). Said on the screen in plain words; never a gift over the floor */
    function rgSteady(min) { const san = kit && kit.stat ? kit.stat('sanity') : 100; if (!Number.isFinite(san) || san >= min) return;
      if (kit && kit.award) kit.award('sanity', min - san);          // (a gain: nothing of a minigame's price, which a worn amulet would halve)
      if (kit && kit.pop) kit.pop(W.rgSteady, { screen: { sx: 0.5, sy: 0.42 }, tone: 'gold', secs: 2.0, key: 'nine54' }); }
    function rgCheckpoint(k) { rgSteady(45); play.found = new Set((k > 0 ? ['st' + k] : []).concat(RG.broken > 0 ? ['bk' + Math.min(3, RG.broken)] : [])); saveMark(); if (kit && kit.losePoint) kit.losePoint(); }
    function stretchDone() { RG.stDone = true;
      const cost = RG.stHits + RG.stBroken + (RG.stThrough >= 2 ? 1 : 0), r = ['S', 'A', 'B', 'C'][Math.min(3, cost)]; RG.ranks.push(r);
      rgNerve(RN.stretch); RG.glanceT = RG.t + 0.5;
      if (kit && kit.pop) kit.pop(W.rgRank.replace('{r}', r), { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 1.6, key: 'call54' });
      sfx54('u54cleared', 0.7, 0); sfx54('u54mswell', 0.9, 0);    // (the gong and the score's swell)
      { const k = RG.stg; rgAt(1.8, () => voSay('after' + k, { pri: 2, wait: 4 })); }             // (what he saw, and what he thinks it was: said as the road goes quiet)
      if (RG.stg + 1 < RST.length - 1) rgCheckpoint(RG.stg + 1); }

    /* ---------------------------------------------------------------- what the engine asks every frame: where his eyes
       are and how they look. He walks the footway toward the village; the lens turns a little toward what is coming for him
       (it guides: R32), and falls to the road at his feet while EYES DOWN is held */
    /* what is about to land (its ring red): the one furthest along; and, with nothing landing, the nearest thing that is
       coming (one that only stands there does not draw his eyes: the lady in red is never pointed out) */
    function rgHot() { let best = null, bu = 0; for (const G of RG.ghosts) { if (!G.at || !GH_OPEN[G.kind].includes(G.st)) continue; const u = ghRing(G); if (u > bu) { bu = u; best = G; } } return best; }
    function rgFocus() { let best = null, bs = 1e9;
      for (const G of RG.ghosts) { if (!G.at || G.idle || !GH_OPEN[G.kind].includes(G.st)) continue; const gp = ghostGap(G); if (gp < 0.3 || gp > 26) continue; if (gp < bs) { bs = gp; best = G; } }
      return best; }
    /* under the tree, with nothing landing: Ryan and the strands over him; then the nearest of its hair on the ground */
    function bossAim() {
      /* (15 Dec 2026, the fight's pictures on build 56: the lens followed the hair furthest along down to his own feet,
         and Ryan, the tree and the lady in red left the picture: the path alone for seconds at a time. ITS SECOND PART
         IS ONE HELD FRAME: a point on the path two fifths of the way to Ryan, so he and the tree's foot stand in the
         picture's upper half and the path runs down its lower half to the screen's foot, where the hair must be
         stopped; it leans a tenth of the way toward the hair that is furthest along, never more) */
      if (RB.ph === 2) { const [ax, az] = roadPos(RG.s + 5.2, RG.d - 0.5), o = [ax, 0.5, az];
        let best = null, bu = -1; for (const Q of RB.runners) if (Q.on && Q.u > bu) { bu = Q.u; best = Q; }
        if (best) { o[0] += (best.tip[0] - o[0]) * 0.12; o[2] += (best.tip[2] - o[2]) * 0.12; }
        return o; }
      /* (15 Dec 2026, the fight's first pictures: aimed straight over his head, Ryan stood in the middle and went under the
         EYES DOWN button whenever the lens tilted to what the tree sent. The lens now aims a fifth of the way from him toward
         the crown its strands come from: he stands right of the middle, the strands' lower halves in the clear) */
      const A = RB.strands.length ? RB.strands[2].a : RB.head; return [RB.head[0] + (A[0] - RB.head[0]) * 0.2, RB.head[1] + 1.9, RB.head[2] + (A[2] - RB.head[2]) * 0.2]; }
    /* WHILE NOTHING IS COMING THE LENS LOOKS ABOUT, as a walker at night does (R40): up through the crown he is coming
       under, across the road at the far lights, down at the drain, ahead to the next lamp. A stream of its own (v6.15).
       Never near THE TREE: there his eyes keep to the road (the chapter's own rule: don't look) */
    const idleRnd = () => ((RG.q2 = (RG.q2 * 9301 + 49297) % 233280) / 233280);
    function idleLook() {
      if (RG.boss || RG.t < RG.idleAt || RG.s < RS.limb[1] + 12 || rgLeft()) return;
      const nxt = rgWaves()[RG.wave]; if (nxt && RG.s - nxt.s < 3.2) return;
      const r = idleRnd(), T = treeAhead(RG.s, 3, 11), L = lampAhead(RG.s, 8, 30);
      if (r < 0.3 && T) camTo(wp54(T[0] - 0.5, T[1] + 1.5, 7.2), { zoom: 1.2, secs: 2.0, how: 'creep' });
      else if (r < 0.52) camTo(wp54(RG.s - 16, 13.5, 3.2), { zoom: 1.5, secs: 2.0, how: 'pan' });
      else if (r < 0.74) camTo(wp54(RG.s - 7, -6.6, 0.3), { zoom: 1.15, secs: 1.7, how: 'pan' });
      else if (L != null) camTo(wp54(L, 3.4, 6.6), { zoom: 1.7, secs: 1.8, how: 'pan' });
      else camTo(wp54(RG.s - 30, 0.4, 1.2), { zoom: 1.8, secs: 1.8, how: 'creep' });
      RG.idleAt = RG.t + 3.6 + idleRnd() * 3.2;
    }
    function rgPose(t, dt) {
      /* (faceOut turns a BODY, which faces +z, toward the village; the lens looks down -z, so its turn is that and a half turn: v5.0) */
      const [x, z] = roadPos(RG.s, RG.d), face = faceOut(RG.s) + Math.PI + (RG.mirror ? Math.PI : 0), C = RG.cam, hot = rgHot();
      /* ONE SUBJECT AT A TIME: what is about to land, at once, wherever it is; the shot an entrance asked for; under the
         tree, Ryan and what holds him; the nearest thing coming; the road ahead */
      let sub = null, w = 2.6, zoom = 1, roll = 0;
      if (hot) { sub = ghRing(hot) >= 1 && hot.face ? hot.face : hot.at; w = CAMW.whip; zoom = 1 + 0.1 * ghRing(hot); }
      else if (C.sub && RG.t < C.until && camLive(C.sub)) { sub = C.sub.kind ? C.sub.at : C.sub; w = C.w; zoom = C.zoom; roll = C.roll;
        /* (at the tree he looks only PART-WAY to what it sends: Ryan stays in the picture, and clear of the button) */
        if (RG.boss && sub) { const b = bossAim(); sub = [sub[0] * 0.55 + b[0] * 0.45, sub[1] * 0.55 + b[1] * 0.45, sub[2] * 0.55 + b[2] * 0.45]; zoom = 1 + (zoom - 1) * 0.5; } }
      else if (RG.boss) { sub = bossAim(); w = 2.4; }
      else { const F = rgFocus(); if (F) sub = F.at; }
      let wantYaw = RG.cy.x - angN(RG.cy.x), wantPitch = RG.boss ? 0.2 : RW.upPitch;
      if (sub) { const off = angN(Math.atan2(-(sub[0] - x), -(sub[2] - z)) - face), dist = Math.hypot(sub[0] - x, sub[2] - z);
        wantYaw = RG.cy.x + angN(off - RG.cy.x); wantPitch = Math.max(-1.05, Math.min(1.3, Math.atan2(sub[1] - RW.eye, Math.max(0.35, dist)))); }
      if (RG.camHold) { wantYaw = RG.camHold[0]; wantPitch = RG.camHold[1]; w = 30; zoom = RG.camHold[2] || 1; }      // (a probe's own aim)
      const sd = RG.frozen ? 0 : Math.min(0.25, Math.max(0, dt || 0));
      spr54(RG.cy, wantYaw, w, sd); spr54(RG.cp, wantPitch, w, sd); spr54(RG.cz, zoom, Math.max(3, w * 0.7), sd); spr54(RG.cr, roll, 3, sd);
      RG.cy.x = angN(RG.cy.x);
      const dk = rgEase(RG.downK), bob = Math.sin(RG.dist * (2 * Math.PI / 0.74)) * 0.022 * Math.min(1, RG.v / 0.6), sway = Math.sin(RG.dist * (Math.PI / 0.74)) * 0.012;
      const ku = (RG.t - RG.kickT) / 0.5, kick = ku >= 0 && ku < 1 ? (1 - ku) * (1 - ku) * (RG.kickA || 1) : 0;
      const portrait = innerHeight > innerWidth;
      /* (the film's means, R33, each a function of the game's clock: THE LOOK BACK over his shoulder once a stretch is
         cleared, the nine behind him, a second and a half; THE DIP as a lamp dies, his torch going toward his feet and coming
         back up the road (a glance of eleven degrees, a second long: at twenty-six, the first cut's, a phone showed only
         the path for a second while the row vanished: the parade's own picture, build 47); A SLOW CREEP IN of the lens while a ring is red; a hair's kick for each breath; and a long
         lens shows the hand that holds it: a breath's sway, never a bounce) */
      const gu = (RG.t - RG.glanceT) / RN.glance, gl = gu >= 0 && gu < 1 ? Math.pow(Math.sin(Math.PI * gu), 0.7) : 0;
      const du = (RG.t - RG.dipT) / 1.0, dip = du >= 0 && du < 1 ? Math.sin(Math.PI * du) : 0;
      const tu = (RG.t - RG.tapT) / 0.12, tk = tu >= 0 && tu < 1 ? 1 - tu : 0;
      const zk = Math.max(0.6, RG.cz.x) * (1 + 0.1 * RG.zoomK), fov = 2 * Math.atan(Math.tan((portrait ? 70 : 60) * Math.PI / 360) / zk) * 180 / Math.PI, hand = 0.0022 * zk * (1 - dk);
      return { x: x + sway * Math.cos(face), y: RW.eye + bob, z: z - sway * Math.sin(face),
               yaw: face + RG.cy.x * (1 - dk) * (1 - gl) + RN.glanceYaw * gl + hand * Math.sin(RG.t * 1.7 + 1.3),
               pitch: (RG.cp.x * (1 - dk) + RW.downPitch * dk) * (1 - gl) - 0.06 * gl - 0.2 * dip * (1 - dk) + kick * 0.22 + tk * 0.012 + hand * Math.sin(RG.t * 2.3),
               roll: kick * 0.09 * Math.sin(ku * 26) + RG.cr.x * (1 - dk), fov: fov + 4 * gl };
    }
    /* where the objective's box ends on the page, in px (null while it is not shown) */
    let _obEl = null;
    function rgObjBox() { if (!_obEl) _obEl = document.querySelector('#objective .obox') || document.getElementById('objective'); if (!_obEl) return null;
      const r = _obEl.getBoundingClientRect(); return r.height > 4 && r.bottom > 0 ? r.bottom : null; }
    /* the rings over what is coming, and his breath's five marks round the hold (the seam's canvas) */
    function rgMarks() {
      const L = RG.marks; L.length = 0;
      const ex = yaw.position.x, ez = yaw.position.z, T = RG.t, Ww = innerWidth, Hh = innerHeight;
      /* THE GAME'S OWN HUD FOLLOWS THE ENGINE'S ONE SCALE (v30.0, R81 to R92): the number the engine itself wrote on the
         page for its HUD (`--hudK` on the root's own style: absent at full size; main.js hudScaleSet), so the plate, the
         marks and the beads are a squeezed page's size with everything else on it (a 384 x 650 page: three quarters;
         its first picture had the plate at full size, wider than the objective over it). Never read from the hold
         button's drawn size: it is drawn a little smaller while it is pressed, and the plate would twitch with it */
      const S = kit.railsState(), Hd = S && S.holdAt, hk0 = parseFloat(document.documentElement.style.getPropertyValue('--hudK')), hk = hk0 > 0.3 && hk0 < 2 ? hk0 : 1;
      RG.hk = hk;
      const scaled = (fn) => (g, x, y, r, w, h) => { g.save(); g.translate(x, y); g.scale(hk, hk); fn(g, r / hk, w, h); g.restore(); };
      /* EVERY MARK IS DRAWN BY THE GAME'S OWN HAND (c_zhud.js; his R41): the seam only says where each stands.
         THE TREE'S LOOK first, under all the rest: its regard coming down from the top of his sight */
      if (RG.look) { const K = RG.look, st = K.st, u = st === 'warn' ? rg01((T - K.t0) / K.warn) : st === 'held' ? rg01((T - K.t1) / RN.lookHold) : rg01((T - K.t1) / 0.9);
        L.push({ sx: 0, sy: 0, r: 1, draw: (g, x, y, r, w, h) => H54.look(g, w, h, { st, u, t: T }) }); }
      /* THE RING ON EACH GHOST: pale while it only stands or hangs, amber as it comes, red and closing as it strikes.
         Sized by the ANGLE it takes of his sight, so a ring is the same ring at thirty metres and at arm's length (and
         a far one is never drawn smaller than a finger can find); it flies in as a thing is first seen */
      /* (where the nine's plate stands, read once a frame: 10 px under the objective's own box. THE CHEVRONS AT THE SCREEN'S EDGE KEEP
         UNDER IT: at the top of the screen they were drawn over the stat bars, seen in the tree fight's own picture on build 58) */
      const ob = rgObjBox(), nineTop = ob ? ob + 10 * hk : Hh * (Hh > Ww ? 0.22 : 0.28), edgeMin = (nineTop + 74 * hk) / Hh;
      for (const G of RG.ghosts) { if (!G.at || !GH_OPEN[G.kind].includes(G.st)) continue; const gp = ghostGap(G), u = ghRing(G), at = u >= 1 && G.face ? G.face : G.at;
        const dist = Math.max(0.3, Math.hypot(at[0] - ex, at[1] - RW.eye, at[2] - ez));
        if (G.born == null) G.born = T;
        if (u > 0 && !G.toldV) { G.toldV = true; voSay('tell', { pri: 1 }); }
        const near = gp < 7 || G.st === 'dive' || G.st === 'arc', st = u > 0 ? 'red' : near ? 'near' : 'there', age = T - G.born, seed = G.ph || 0;
        L.push({ at, rm: u > 0 ? dist * 0.2 : Math.max(Math.min(0.55, dist * 0.16), dist * 0.045), draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st, u, t: T, age, seed, k: hk }) });
        /* (one that is coming and is NOT in his sight: chevrons at the edge of the screen on its side, red if its ring is) */
        if ((u > 0 || !G.idle) && !ghSeen(G)) { const off = angN(Math.atan2(-(at[0] - ex), -(at[2] - ez)) - yaw.rotation.y), pv = Math.atan2(at[1] - RW.eye, Math.hypot(at[0] - ex, at[2] - ez)) - pitch.rotation.x;
          const vf = camera.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * camera.aspect), kx = Math.max(-1, Math.min(1, off / hf)), ky = Math.abs(off) > 1.6 ? 0 : Math.max(-1, Math.min(1, pv / vf));
          const sx = 0.5 - kx * 0.45, sy = Math.max(Math.min(edgeMin, 0.45), 0.5 - ky * 0.43), ang = Math.atan2((0.5 - ky * 0.43 - 0.5) * Hh, (sx - 0.5) * Ww), red = u > 0;
          L.push({ sx, sy, r: 1, draw: scaled((g) => H54.edge(g, 0, 0, ang, { red, t: T })) }); } }
      /* THE NINE AND THEIR NERVE: a plate of dark glass under the objective (placed by measure: 10 px under the
         objective's own box where it really stands, read each frame: on a phone that box is one line or two); THE CHANT
         GATHERING at the screen's foot until its button stands in the middle */
      { const top = nineTop, nerve = RG.nerve, broken = RG.broken, pw = Math.min(236, Ww * 0.6 / hk);
        L.push({ sx: 0.5, sy: top / Hh, r: 1, draw: scaled((g) => H54.nine(g, 0, 0, { nerve, broken, t: T, w: pw, label: W.rgNine })) });
        /* (the chant's gauge is the engine's own button now: chantBtn) */ }
      if (RG.boss) bossMarks(L);
      /* HIS BREATH: five beads of gold over the hold; the next one seen coming back while his eyes are down */
      if (Hd) { const n = RG.breath, part = RG.held && RG.breath < RW.breath ? RG.refT / RW.refill : 0;
        L.push({ sx: Hd[0] / Ww, sy: Hd[1] / Hh, r: Hd[2], draw: scaled((g, r) => H54.breath(g, 0, 0, r, { n, of: RW.breath, part, t: T })) }); }
      kit.railsMarks(L);
    }
    /* ================================================================ THE ENTRANCES (the plan's 9.3.3b; his R38 to R40): each a
       way something comes, FROM ITS OWN SIDE, AT ITS OWN DISTANCE, with what the lens does for it. `side` is where it
       comes from (A ahead, L the road, R the bank, U above, B behind, X either, T the tree): no two in a row from one
       side. `can(s)`: whether the road has what it needs at that place. Each is fired alone by a probe
       (dbg.rails.beat). A `stand`, `hangUp` or `mark` thing can be blown from where it is: the breath reaches. */
    /* THE NINE LOOK ROUND at what comes for them: their heads only, within a neck's reach, eased on and off (the
       machinery's gaze, which follows the thing as it moves); the ones named, or the whole line */
    function nineLook(G, who) { const L = who || FOL.slice(); for (const F of L) if (F.P && F.P.ready) gaze(F.P, G.at, { secs: 0.5, reach: 0.9 });
      tick54(() => !G.on || !camLive(G), () => { for (const F of L) if (F.P) gaze(F.P, null, { secs: 0.8 }); }, 0.3); }
    const BEATS = {
      /* FAR LAMP: a figure stands under the lamp ahead; the lamp goes dark a moment; it is nearer; dark; nearer; it comes */
      farLamp: { side: 'A', kind: 'pocong', can: (s) => lampAhead(s, 16, 40) != null, go() {
        const ls = lampAhead(RG.s, 16, 40); if (ls == null) return BEATS.crosser.go();
        const li = lampAt(ls), st0 = LAMPS[li].st === 'dead' ? 'dead' : LAMPS[li].st, G = ghostSpawn(ls + 0.9, 1.1, false, { st: 'stand' }); if (!G) return;
        camTo(G, { zoom: 2.3, secs: 3.6, how: 'pan' }); sfx54('u54far', 0.8, 0);
        const jump = (a, last) => { if (!G.on || G.st !== 'stand') return; lampSet(li, 'dead'); sfx54('u54lampdie', 0.6, 0);
          rgAt(0.34, () => { lampSet(li, st0); if (!G.on || G.st !== 'stand') return; G.s = RG.s - a; G.d = last ? 0.35 : 0.8; ghostPlace(G);
            if (last) { G.st = 'come'; G.t = 0; G.bound = true; } camTo(G, { zoom: last ? 1.2 : 1.7, secs: 2.2, how: 'whip' }); }); };
        rgAt(1.8, () => jump(13.5, false)); rgAt(3.5, () => jump(7.5, true)); } },
      /* TRUNK: one hop out from behind the road tree he is passing; it leans back at once */
      trunk: { side: 'R', kind: 'pocong', can: (s) => !!treeAhead(s, 1.2, 4.4), go() {
        const T = treeAhead(RG.s, 1.2, 4.4); if (!T) return BEATS.drain.go();
        const G = ghostSpawn(T[0] - 1.25, T[1] - 0.1, false, { st: 'cross' }); if (!G) return;
        G.from = [G.s, G.d, 0]; G.to = [T[0] - 1.5, T[1] + 1.75, 0]; G.then = (g) => { g.st = 'tell'; g.t = 0; sfx54('u54poctell', 0.9, 0); };
        sfx54('u54knock', 0.9, 0); camTo(G, { zoom: 1.15, secs: 2.2, how: 'whip' }); } },
      /* DRAIN: up out of the trench, over its rail in one high hop, straight at him from the side */
      drain: { side: 'R', kind: 'pocong', can: (s) => Math.abs(s - 5.5 - RS.tree) > 9, go() {
        const s = clearOfTrees(RG.s - 5 - rgRnd() * 1.5); if (Math.abs(s - RS.tree) < 7) return BEATS.fake.go();
        const G = ghostSpawn(s, -5.65, false, { y0: -1.05 }); if (!G) return;
        G.vaultTo = [s + 0.5, -3.7]; sfx54('u54splash', 0.9, 0);
        camTo(wp54(s, -5.5, 0.1), { zoom: 1.3, secs: 1.3, how: 'whip' }); rgAt(1.15, () => { if (G.on) camTo(G, { zoom: 1.1, secs: 2.4, how: 'follow' }); }); } },
      /* ACROSS: three stand along the far kerb; one bounds across the road; then another, faster; the third is gone */
      across: { side: 'L', kind: 'pocong', go() {
        const Gs = [10.5, 15.5, 21].map((a, i) => ghostSpawn(RG.s - a, 9.25 - i * 0.2, false, { st: 'stand' })).filter(Boolean); if (!Gs.length) return;
        camTo(Gs[Math.min(1, Gs.length - 1)], { zoom: 1.5, secs: 2.6, how: 'pan' }); sfx54('u54far', 0.8, 0);
        const order = Gs.slice(); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rgRnd() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
        const send = (G, fast) => { if (!G || !G.on || G.st !== 'stand') return; G.st = 'come'; G.t = 0; G.bound = true; G.fast = !!fast; camTo(G, { zoom: 1.2, secs: 2.6, how: 'follow' }); };
        rgAt(2.0, () => send(order[0], false)); rgAt(5.0, () => send(order[1], true));
        rgAt(7.5, () => { const G = order[2]; if (G && G.on && G.st === 'stand') { G.st = 'fadeout'; G.t = 0; } }); } },
      /* CROWN: two hang in the tree's crown on their ties, turning; one's tie lets go as he comes under it and it
         drops; the other is lowered, or only hangs there until he has passed */
      crown: { side: 'U', kind: 'pocong', can: (s) => !!treeAhead(s, 4.5, 9.2), go() {
        const T = treeAhead(RG.s, 4.5, 9.2); if (!T) return BEATS.across.go();
        const up = (ds, dd, y) => ghostSpawn(T[0] + ds, T[1] + dd, false, { st: 'hangUp', y0: y, air: true }), A = up(0.4, 2.3, 5.5), B2 = up(-1.2, 3.3, 6.2); if (!A) return;
        camTo(wp54(T[0] - 0.4, T[1] + 2.8, 6.0), { zoom: 1.3, secs: 3.4, how: 'pan' }); sfx54('u54creak', 0.8, 0);
        const first = B2 && rgRnd() < 0.5 ? B2 : A, other = first === A ? B2 : A;
        first.dropS = T[0] + 3.0 + rgRnd() * 0.8;
        if (other) { if (rgRnd() < 0.6) rgAt(2.4 + rgRnd() * 1.6, () => { if (other.on && other.st === 'hangUp') { other.st = 'lower'; other.t = 0; other.y0 = other.y; other.idle = false; } }); else other.idle = true; } } },
      /* CROSSER: one bounds across the road far off and into the trees; seconds later it comes out of them beside him */
      crosser: { side: 'A', kind: 'pocong', go() {
        const G = ghostSpawn(RG.s - 27, 9.4, false, { st: 'cross' }); if (!G) return;
        G.from = [G.s, G.d, 0]; G.to = [clearOfTrees(RG.s - 23.5), -7.4, 0];
        G.then = (g) => { g.st = 'hid'; g.t = 0; ghostShow(g, false);
          rgAt(2.0 + rgRnd() * 2.6, () => { if (!g.on || g.st !== 'hid') return; const s = clearOfTrees(RG.s - 4.2); if (Math.abs(s - RS.tree) < 7) { ghostGone(g); return; }
            g.s = s; g.d = -7.0; g.y = 0; ghostShow(g, true); ghostFade(g, 1); g.st = 'vault'; g.t = 0; g.from = [g.s, g.d, 0]; g.to = [s + 0.4, -3.6, 0]; g.fast = true;
            sfx54('u54rustle', 1, 0); camTo(g, { zoom: 1.1, secs: 2.4, how: 'whip' }); }); };
        sfx54('u54far', 0.8, 0); camTo(G, { zoom: 2.2, secs: 5.6, how: 'follow' }); } },
      /* FALSE ALARM: a rustle; the lens finds only leaves; it is already coming from his other side, fast */
      fake: { side: 'X', kind: 'pocong', go() {
        const flip = rgRnd() < 0.5;                              // (which side the noise is on: the bank's leaves, or the road's far hedge)
        sfx54('u54rustle', 1, 0); camTo(flip ? wp54(RG.s - 6, 10.6, 1.2) : wp54(RG.s - 5.5, -7.6, 1.5), { zoom: 1.2, secs: 1.2, how: 'whip' });
        rgAt(1.0, () => { const G = flip ? ghostSpawn(clearOfTrees(RG.s - 3.6), -4.4, true, {}) : ghostSpawn(RG.s - 3.4, 6.8, true, {}); if (!G) return;
          G.bound = true; sfx54('u54pochop', 1, 0); camTo(G, { zoom: 1.1, secs: 2.4, how: 'whip' }); }); } },
      /* TAIL: one comes up behind the last of the nine; a devotee calls out; the lens turns right round */
      tail: { side: 'B', kind: 'pocong', can: () => FOL.length > 0, go() {
        const F = FOL.length ? FOL.reduce((a, b) => (b.s > a.s ? b : a)) : null; if (!F) return BEATS.fake.go();
        const G = ghostSpawn(F.s + 6, F.d + 0.25, false, {}); if (!G) return; G.tgt = F; G.bound = true; G.tellAt = 2.2;
        if (kit && kit.pop) kit.pop(W.rgBehind, { screen: { sx: 0.5, sy: 0.4 }, tone: 'white', big: true, secs: 1.4, key: 'nine54' }); sfx54('u54cry', 0.9, 0);
        nineLook(G, FOL.slice().sort((a, b) => b.s - a.s).slice(0, 4));
        camTo(G, { zoom: 1.3, secs: 4.5, how: 'whip' }); } },
      /* FLANK: a file of three marches across the road at the nine's side: all three before the first reaches them */
      flank: { side: 'B', kind: 'soldier', can: () => FOL.length > 2, go() {
        if (SOLDIERS.some(G => G.on) || FOL.length < 3) return BEATS.tail.go();
        const byS = FOL.slice().sort((a, b) => a.s - b.s);                   // from the front of the line to its back
        SOLDIERS.forEach((G, i) => { const F = byS[Math.min(byS.length - 1, 1 + i * 3)]; ghostStart(G, { st: 'march', s: F.s + 0.6, d: 9.3 + i * 1.0, rank: i, walked: 0, tgt: F, v: 1.9, chargeAt: 3.4 }); });
        if (kit && kit.pop) kit.pop(W.rgFlank, { screen: { sx: 0.5, sy: 0.4 }, tone: 'white', big: true, secs: 1.6, key: 'nine54' }); sfx54('u54march', 1, 0);
        nineLook(SOLDIERS[0]);
        camTo(SOLDIERS[0], { zoom: 1.25, secs: 5.5, how: 'whip' }); } },
      /* THE PARADE: three headless men at attention in a row under the lamp; the lamp dies; one runs at him from the road,
         then one from behind on the verge, then one is standing in front of him: each a little faster */
      parade: { side: 'A', kind: 'soldier', can: (s) => s - RS.lampFlick > 6 && s - RS.lampFlick < 14, go() {
        if (SOLDIERS.some(G => G.on)) return BEATS.crosser.go();
        const ls = RS.lampFlick, li = lampAt(ls);
        /* (the row stands clear of the lamp's own post, which is 2.0 m toward the road: at 1.45 m apart its third man stood
           in front of the post and read as one thing with it: seen in the parade's own picture, 15 Dec 2026) */
        SOLDIERS.forEach((G, i) => ghostStart(G, { st: 'stand', s: ls + 0.7, d: -1.15 + i * 1.25, rank: i, walked: 0, solo: true }));
        camTo(SOLDIERS[1], { zoom: 1.6, secs: 2.2, how: 'pan' }); sfx54('u54far', 0.9, 0);
        rgAt(1.7, () => { lampSet(li, 'dead'); sfx54('u54lampdie', 0.9, 0); RG.dipT = RG.t;
          for (const G of SOLDIERS) if (G.on && G.st === 'stand') { G.st = 'hid'; G.t = 0; ghostShow(G, false); }
          const put1 = (G, s, d) => { if (!G.on || G.st !== 'hid') return; G.s = s; G.d = d; G.y = 0; ghostShow(G, true); ghostFade(G, 1); soldierGo(G); camTo(G, { zoom: 1.1, secs: 2.2, how: 'whip' }); };
          const quiet = () => !SOLDIERS.some(o => o.on && (o.st === 'charge' || o.st === 'grab' || o.st === 'back'));
          rgAt(1.15, () => { put1(SOLDIERS[0], RG.s - 2.4, 7.3);
            tick54(quiet, () => rgAt(0.4, () => { put1(SOLDIERS[1], clearOfTrees(RG.s + 4.4), -3.8);
              tick54(quiet, () => rgAt(0.35, () => put1(SOLDIERS[2], RG.s - 4.8, 0.35))); })); }); }); } },
      /* SENTRY: one marks time on the road's middle line far ahead, his back turned; then he turns and runs at him */
      sentry: { side: 'A', kind: 'soldier', go() {
        const G = SOLDIERS.find(g => !g.on); if (!G) return BEATS.crosser.go();
        ghostStart(G, { st: 'mark', s: RG.s - 24, d: 6.3, rank: 0, walked: 0, solo: true, goAt: 15 + rgRnd() * 3, turn: Math.PI, idle: true });
        camTo(G, { zoom: 2.2, secs: 2.8, how: 'pan' }); sfx54('u54march', 0.7, 0); } },
      /* PERCH: she hangs over the lamp's head against the sky; then she dives the whole way */
      perch: { side: 'U', kind: 'pontianak', can: (s) => lampAhead(s, 10, 18) != null, go() {
        const ls = lampAhead(RG.s, 10, 18); if (ls == null || PONTI.on) return BEATS.sea.go();
        ghostStart(PONTI, { st: 'perch', home: [ls + 0.1, 3.05, 6.95], s: ls + 0.1, d: 3.05, y: 6.95, wait: 2.3, pass: 0, hp: 2, side: 1, over: false, air: true });
        camTo(PONTI, { zoom: 2.0, secs: 2.8, how: 'pan' }); sfx54('u54pcry', 0.5, 0); } },
      /* THE SEA: she rises over the fence across the road and sweeps round in front of him to the bank's side; then dives */
      sea: { side: 'L', kind: 'pontianak', go() {
        if (PONTI.on) return BEATS.banana.go();
        ghostStart(PONTI, { st: 'arc', path: [[4, 12.6, 2.2], [17, 9, 8.0], [8.5, -0.9, 3.0]], dur: 3.4, s: RG.s - 4, d: 12.6, y: 2.2, pass: 0, hp: 2, side: -1, over: false, air: true });
        camTo(PONTI, { zoom: 1.8, secs: 3.8, how: 'whip' }); sfx54('u54pcry', 0.6, 0); } },
      /* BANANA: she stands low among the banana leaves on the bank; then rushes over the drain's rail */
      banana: { side: 'R', kind: 'pontianak', can: (s) => Math.abs(s - 7.5 - RS.tree) > 10, go() {
        if (PONTI.on) return BEATS.across.go(); const s = clearOfTrees(RG.s - 7.5);
        ghostStart(PONTI, { st: 'perch', home: [s, -8.4, 1.5], s, d: -8.4, y: 1.5, wait: 2.1, pass: 1, hp: 2, side: -1, over: false, air: true });
        camTo(PONTI, { zoom: 1.5, secs: 2.6, how: 'pan' }); sfx54('u54rustle', 0.8, 0); } },
      /* OVERHEAD: her shadow slides forward along the road beside him; she is above, going ahead; she turns and dives */
      overhead: { side: 'U', kind: 'pontianak', go() {
        if (PONTI.on) return BEATS.crosser.go();
        /* (over the ROAD beside him, clear of the crowns that reach over the path: her shadow goes along the tarmac at his left) */
        ghostStart(PONTI, { st: 'arc', path: [[-7, 5.4, 6.5], [1, 4.9, 5.0], [9, 4.2, 5.4]], dur: 1.8, s: RG.s + 7, d: 5.4, y: 6.5, pass: 1, hp: 2, side: 1, over: false, air: true });
        RG.shadow = RG.t; camTo(wp54(RG.s - 2.6, 4.9, RY54), { zoom: 1, secs: 0.8, how: 'whip' }); rgAt(0.75, () => { if (PONTI.on) camTo(PONTI, { zoom: 1.2, secs: 3, how: 'whip' }); }); sfx54('u54swoop', 1, 0); } },
      /* THE BUNDLE lying across the path, still: it sits up as he reaches it (the first fast one: as first built) */
      bundle: { side: 'A', kind: 'pocong', go() { const G = ghostSpawn(RG.s - 8.5, 0.05, true, { lying: true }); if (G) camTo(G, { zoom: 1.5, secs: 2.6, how: 'creep' }); } },
      /* THE LADY IN RED under lamp B, her back to him: from here on she is at her stations (ladyMove) */
      ladyLamp: { side: 'A', kind: 'redlady', go() { ladySpawn(RS.lampB + 1.4, 1.25, true); camTo(LADY, { zoom: 2.3, secs: 2.6, how: 'pan' }); sfx54('u54far', 0.9, 0); } },
      /* THE TREE LOOKS (as built); bundles let down from its limb on their ties, far ahead and high */
      look: { side: 'T', kind: 'look', over: true, go() { treeLook(false); } },
      lookFast: { side: 'T', kind: 'look', over: true, go() { treeLook(true); } },
      limb: { side: 'U', kind: 'pocong', over: true, go() {
        const A = ghostSpawn(RS.tree + 1.4, 0.35, false, { y0: 6.1, drop: true }), B2 = ghostSpawn(RS.tree + 0.4, -0.8, false, { y0: 6.1, drop: true });
        for (const G of [A, B2]) if (G) { G.air = true; G.bound = true; }
        camTo(wp54(RS.tree + 0.9, -0.2, 5.4), { zoom: 2.0, secs: 2.8, how: 'pan' }); sfx54('u54creak', 0.9, 0); } },
    };
    /* WHERE EACH STRETCH'S ENCOUNTERS BEGIN (the road's own metres; s falls as he walks), what is FIXED there (its
       signature), and THE POOL the rest are drawn from. A name ending in `!` is always played, at a drawn place that is
       not the stretch's first. The stretches (as 9.3.3 has them): 0 the stair's foot (it cannot be failed: it teaches the
       far one and the one from the side); 1 the bend; 2 the lamp that dies; 3 the banana clumps under the dead lamp;
       4 under the limb (the lady in red for the whole of it; the tree's two looks). */
    const SLOTS = [
      [[284.2, 'farLamp'], [277.6, 'trunk']],
      [[266.4, null], [260, null], [253.6, null], [247, null], [241, null]],
      [[236.2, 'parade'], [229.5, null], [223.5, null], [217.5, null]],
      [[210.6, null], [204.2, 'perch'], [197.6, null], [191, null], [184.6, null]],
      [[176.5, 'ladyLamp'], [170, null], [162, 'look'], [155.5, 'limb'], [151, null], [147.5, 'lookFast']],
    ];
    const POOL = [[], ['bundle!', 'drain', 'across', 'crown', 'crosser', 'fake', 'tail', 'trunk'], ['flank', 'sentry', 'drain', 'crown', 'tail', 'fake', 'trunk'],
                  ['sea', 'banana', 'overhead', 'crosser', 'flank', 'tail', 'crown', 'drain'], ['flank', 'drain', 'fake', 'tail']];
    /* THE DRAW (R39: "This is so predictable"): for each free place, one of the pool that has not played in this stretch,
       that the road can stage there, and that does not come from the side the last one came from. The stream it draws
       from moves on with every attempt (railsBegin), so a second try is not the first again; a probe pins it */
    function planStretch(k) {
      const out = [], used = new Set(), pool = POOL[k] || [], must = pool.filter(n => n.endsWith('!')).map(n => n.slice(0, -1)), names = pool.map(n => n.replace('!', '')).filter(n => !must.includes(n));
      const free = SLOTS[k].map((q, i) => (q[1] ? -1 : i)).filter(i => i > 0), mustAt = {};
      for (const m of must) { if (!free.length) break; mustAt[free.splice(Math.floor(rgRnd() * free.length), 1)[0]] = m; }
      let prev = null;
      SLOTS[k].forEach(([s, fixed], i) => { let name = fixed || mustAt[i];
        if (!name) { let c = names.filter(n => !used.has(n) && BEATS[n].side !== prev && (!BEATS[n].can || BEATS[n].can(s)));
          if (!c.length) c = names.filter(n => !used.has(n) && (!BEATS[n].can || BEATS[n].can(s)));
          name = c.length ? c[Math.floor(rgRnd() * c.length)] : 'fake'; }
        used.add(name); const Bt = BEATS[name]; prev = Bt.side;
        out.push({ st: k, s: fixed ? s : s + (rgRnd() - 0.5) * 1.6, name, side: Bt.side, kind: Bt.kind, over: !!Bt.over || (k === 4 && name !== 'ladyLamp'), go: () => Bt.go() }); });
      return out; }
    function planAll() { RG.plan.length = 0; for (let k = 0; k < SLOTS.length; k++) for (const w of planStretch(k)) RG.plan.push(w); }
    const rgWaves = () => (RG.only ? RG.plan.filter(q => q.kind === RG.only) : RG.plan);
    /* BUSY: something is coming now (the next encounter waits for it; the walk slows). LEFT: anything of the stretch still
       there at all, a thing that only stands or hangs included (the stretch is not cleared, the game not over) */
    const GH_MID = ['reel', 'round', 'pushed', 'hid', 'fadeout'];
    const rgBusy = () => !!RG.look || RG.due.some(q => !q.quiet) || RG.ghosts.some(G => !G.idle && (GH_OPEN[G.kind].includes(G.st) || GH_MID.includes(G.st)));
    const rgLeft = () => !!RG.look || RG.due.some(q => !q.quiet) || RG.ghosts.some(G => GH_OPEN[G.kind].includes(G.st) || GH_MID.includes(G.st));
    /* her shadow on the path (OVERHEAD): a dark soft patch under her while she passes over, made once */
    let shadowQ = null;
    function shadowTick() {
      if (RG.shadow == null) { if (shadowQ && shadowQ.visible) shadowQ.visible = false; return; }
      const u = (RG.t - RG.shadow) / 2.2; if (u >= 1 || !PONTI.on) { RG.shadow = null; if (shadowQ) shadowQ.visible = false; return; }
      if (!shadowQ) { const m = new THREE.MeshBasicMaterial({ map: rgTex, color: 0x000000, transparent: true, depthWrite: false, opacity: 0 }); mats.push(m);
        shadowQ = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.7), m); owned.push(shadowQ.geometry); shadowQ.rotation.x = -Math.PI / 2; shadowQ.renderOrder = 3; world.add(shadowQ); }
      const p = wp54(PONTI.s, PONTI.d, gy54(PONTI.d) + 0.045); shadowQ.position.set(p[0], p[1], p[2]); shadowQ.rotation.z = faceOut(RG.s); shadowQ.material.opacity = 0.7 * Math.sqrt(Math.sin(Math.PI * u)); shadowQ.visible = true;
    }
    function rgFrame(t, dt) {
      if (!RG.on || RG.ended) return;
      /* (a probe's hold: the clock stands, every ghost laid where its state has it, so a moment a fifth of a second
         long can be photographed: the chapter's dbg.rails) */
      if (RG.frozen) { if (RG.frozeAt == null) RG.frozeAt = t; for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, 0); burstTick(0); rgFx(); rgMarks(); return; }
      /* (held, the game's clock STOOD: the time the hold took is taken out of it, so what was to happen at a moment still
         happens at that moment, and a picture taken in a hold is of the instant it was asked for) */
      if (RG.frozeAt != null) { RG.tOff += t - RG.frozeAt; RG.frozeAt = null; }
      t -= RG.tOff;
      /* (the loss: asked of the engine until it takes it: a window was up) */
      if (RG.failed) { if (RG.loseWait && kit && kit.lose && kit.lose(rgLoss())) RG.loseWait = false; return; }
      if (RG.boss) { bossFrame(t, dt); return; }
      RG.t = t;
      if (RG.slowT > 0 && RG.t >= RG.slowT) { RG.slowT = -9; if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0.25 }); }
      /* the walk: always forward (R32, R34). A walker's pace through what is coming, slower while a ring is red; a
         hurried one between waves with the road clear; a crawl where a wave is still standing as he comes to the next,
         and where the rail is running out: never a stop */
      const Wv = rgWaves(), nxt = Wv[RG.wave], alive = rgBusy(), glancing = RG.t >= RG.glanceT && RG.t - RG.glanceT < RN.glance;
      const tense = !!RG.look || RG.ghosts.some(G => ghRing(G) > 0), left = !!nxt || rgLeft();
      let want = tense ? RW.pace * 0.45 : alive ? RW.pace : (nxt && RG.s - nxt.s > 4) || !nxt ? RN.hurry : RW.pace;
      if (alive && nxt && !nxt.over) want *= Math.max(0.18, Math.min(1, (RG.s - nxt.s + 1.5) / 5));
      /* (past the last wave he walks UNDER THE TREE to lamp A: a walker's pace, the night's sound closed down round him) */
      if (!nxt && !alive) want = RW.pace * 1.2;
      { const under = !nxt && RG.s < RS.tree + 10 && RG.s > RS.tree - 9; if (under !== !!RG.hushed) { RG.hushed = under; if (kit && kit.hush) kit.hush(under ? 0.85 : 0, { secs: 1.4 }); } }
      if (left) want *= Math.max(0.16, Math.min(1, (RG.s - RW.to) / 6));
      RG.v += Math.max(-1.6 * dt, Math.min(1.2 * dt, want - RG.v)); RG.s -= RG.v * dt; RG.dist += RG.v * dt;
      RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs));
      RG.zoomK += Math.max(-2 * dt, Math.min(1.4 * dt, (tense ? 1 : 0) - RG.zoomK));
      if (RG.held && RG.breath < RW.breath) { RG.refT += dt; if (RG.refT >= RW.refill) { RG.refT -= RW.refill; RG.breath++; sfx54('u54refill', 0.5, 0); } }
      /* the next wave, as he reaches it with the road clear */
      if (nxt && RG.s <= nxt.s && (!alive || (nxt.over && !RG.look)) && !glancing) { RG.wave++; if (nxt.st !== RG.stg || RG.stDone) stretchBegin(nxt.st); nxt.go(); voWarn(nxt.name); if (!RG.called) { RG.called = true; rgCall(W.rgBlowCall); } }
      /* the nine's nerve runs down while anything is coming for him */
      if (RG.stg > 0) { let n = 0; for (const G of RG.ghosts) if (!G.idle && GH_OPEN[G.kind].includes(G.st) && (ghRing(G) > 0 || ghostGap(G) < 7)) n++; if (n) rgNerve(-RN.drain * n * dt); }
      for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt);
      lookTick(); rgDue();
      rgFxDue();
      if (RG.failed) return;
      voTick();
      idleLook(); shadowTick();
      burstTick(dt); rgFx(); rgMarks(); chantBtn();
      /* a stretch is cleared when its last wave has come and nothing of it stands */
      if (!RG.stDone && RG.wave > 0 && !rgLeft() && !Wv.slice(RG.wave).some(w => w.st === RG.stg)) { stretchDone(); rgCall(W.rgKeepCall); }
      const act = rgBusy();
      if (kit) kit.objective(RG.downK > 0.5 ? W.rgChant : act ? W.rgBlow : W.rgJobs[Math.min(W.rgJobs.length - 1, RG.stDone ? RG.stg + 1 : RG.stg)], { complete: false });
      /* (the rail's end: he does not walk on past it; and she who still stands comes for him now) */
      if (RG.s <= RW.to + 0.3 && !nxt && LADY.on && LADY.stations && LADY.st === 'stand' && LADY.stn < 4) ladyMove(LADY, 4);
      if (RG.s <= RW.to) { RG.s = RW.to; RG.v = 0; }
      if (RG.s <= RW.to + 0.05 && !left && !glancing) rgEnd();
    }
    function rgFxDue() { for (const f of RG.fx.slice()) if (RG.t >= f.at) { burstAt(f.p, f.size || 3.3, f.life || 0.75, f.life ? [0, 0.15, 0] : [0, 0.7, 0]); RG.fx.splice(RG.fx.indexOf(f), 1); } }

    /* ================================================================ THE TREE, AND RYAN UNDER IT (the plan's 9.3.4; his R26:
       "the devotee being stuck and enthralled by an entity on the treetop, and the player needs to fight it in a boss like
       moment"; his tap R28: the fight is FOR RYAN; the thing is never blown at and never beaten). He stands at lamp A
       turned back. Ryan stands at the lamp's edge with his face lifted to the tree. NOTHING OF THE THING IS DRAWN (the
       plan's first law): only what it does.
         1 · ITS HOLD. Five dark strands come down out of the crown, out of the frame's top, to Ryan's face. A PALE LIGHT
             slides down each; when one reaches him the strand pulls tight and he is drawn up a little. A breath on a
             light on the LOWER half of its strand snaps the strand (gold runs up it and out of sight). A moment after
             every snap IT LOOKS (the white ring: eyes down), and while his eyes are down what it sends arrives: pocongs
             let down from its limbs, the soldiers from behind its trunk. A snapped strand grows back: all five must be
             down at once. Four pulled tight together: it has him. A breath sent up the upper half of a strand is a look.
         2 · IT COMES DOWN. Ryan sags; the strands hold. Its hair runs out along the ground from the tree's foot toward
             the nine: each runner's tip is blown before it reaches him. It looks in pairs, the second fast. The lady
             in red stands by Ryan and is nearer each time his eyes come up.
       Then the picture holds, and the question (c_play.js turnBegin). The same hold, breath, rings, nerve, chant and loss
       as the way back's: this is its last part, and a loss begins it again here (the mark is `tree`) */
    /* (15 Dec 2026, THE FIGHT'S FIRST PLAY-THROUGH, tools/probes/e5c4boss.mjs on build 53: a player answering in 0.35 s snapped a
       strand every 4 s (the snap, its look 0.45 s after, 1.25 s of warning, 0.7 s held, his eyes back up, what it sent, the next
       strand) and so needed 20 s for five; a snapped strand grew back after 14, so its hold could NEVER be broken: 14 snaps in
       65 s, seven hits, Sanity 20, still its first part. A fight nobody can win is no fight: a strand now grows back after 24 s.
       One who does nothing still loses Ryan in 13 s (four pulled tight)) */
    const BN = { strands: 5, slide: 6.2, slideMin: 4.4, stagger: 1.5, regrow: 24, tightMax: 4, lookGap: 0.45, tightDrain: 0.02, lift: 0.055,
                 runSpeed: 1.9, runGap: [3.0, 1.7], runs: 14, p2: 40, pair: [7, 17, 27, 36], lady: 12, runNerve: 0.14 };
    const RB = { on: false, ph: 0, t: 0, t2: 0, strands: [], runners: [], snaps: 0, tight: 0, lookDue: -1, lookN: 0, sendN: 0, pairStep: 0, pairSecond: -1, ladyDone: false, nextRun: 0, runN: 0, lift: 0,
                 made: false, g: null, head: [0, 0, 0], torch: null };
    const _sp = new Float32Array(96);
    /* the pale lights' own picture (the breath's is gold, and a tint cannot make gold white) */
    const rbTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 1, 32, 32, 31);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(214,228,246,0.8)'); g.addColorStop(0.65, 'rgba(160,190,230,0.22)'); g.addColorStop(1, 'rgba(120,160,220,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    /* (15 Dec 2026, the fight's pictures) A STRAND'S AND A RUNNER'S OWN PAINT, ACROSS ITS WIDTH: black hair, soft at both
       edges, with one dim line of sheen off its middle, as a lamp catches hair. (Its first cut had a bright cold edge either
       side of a dark core: on build 57 every strand read as two WHITE WIRES and its hair on the ground as a ribbon outlined
       in white; flat black before that, on build 56, read as cable. The pale things on a strand are its lights alone.)
       Drawn with mipmaps, so a strand a few pixels wide is the average of this (a soft dark line), never a sampled
       sheen that crawls as it sways (v26.1) */
    const rbHair = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 4; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 64, 0);
      g.addColorStop(0, 'rgba(9,9,13,0)'); g.addColorStop(0.15, 'rgba(9,9,13,0.93)'); g.addColorStop(0.27, 'rgba(9,9,13,1)'); g.addColorStop(0.315, 'rgba(92,108,138,1)'); g.addColorStop(0.36, 'rgba(9,9,13,1)');
      g.addColorStop(0.85, 'rgba(9,9,13,0.93)'); g.addColorStop(1, 'rgba(9,9,13,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 4); const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    function bossMake() {
      if (RB.made) return; RB.made = true;
      const g = new THREE.Group(); g.name = "the tree's hold on Ryan (the game's last part)"; g.visible = false; world.add(g); RB.g = g;
      const strip = (NS) => { const geo = new THREE.BufferGeometry(), idx = []; for (let k = 0; k < NS; k++) { const a = k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NS + 1) * 6), 3));
        { const uv = new Float32Array((NS + 1) * 4); for (let k = 0; k <= NS; k++) { uv[k * 4] = 0; uv[k * 4 + 1] = k / NS; uv[k * 4 + 2] = 1; uv[k * 4 + 3] = k / NS; } geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
        geo.setIndex(idx); owned.push(geo); return geo; };
      const mS = B({ map: rbHair, color: 0xffffff, side: THREE.DoubleSide, transparent: true, depthWrite: false });
      const mF = B({ map: rbHair, color: 0xffffff, side: THREE.DoubleSide, transparent: true, depthWrite: false, opacity: 0.8 });
      const [tx, tz] = roadPos(RS.tree, RS.treeD + 1.2);
      for (let i = 0; i < BN.strands; i++) {
        const geo = strip(16), mesh = new THREE.Mesh(geo, mS); mesh.frustumCulled = false; g.add(mesh);
        const bm = new THREE.SpriteMaterial({ map: rbTex, color: 0xffffff, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, fog: false, opacity: 0 }); mats.push(bm);
        const bead = new THREE.Sprite(bm); bead.renderOrder = 8; bead.scale.setScalar(0.34); g.add(bead);
        const an = i * 1.26 + 0.4;
        /* (15 Dec 2026, build 59's pictures: a strand alone, however painted, read as a straight black WIRE from the crown to
           his head. EACH STRAND IS A LOCK OF HAIR: its main strand and five fine hairs beside it, apart near the crown, all
           gathered at his head, each with a wave of its own) */
        const fine = []; for (let j = 0; j < 7; j++) { const fg = strip(16), fm = new THREE.Mesh(fg, mF); fm.frustumCulled = false; fm.visible = false; g.add(fm); fine.push({ geo: fg, mesh: fm, j }); }
        RB.strands.push({ i, NS: 16, geo, mesh, bead, fine, a: [tx + Math.cos(an) * 1.7, 13.2 + (i % 3) * 1.1, tz + Math.sin(an) * 1.7], st: 'off', t: 0, u: 0, dur: BN.slide, at: [0, 0, 0], round: 0 });
      }
      const mR = B({ map: rbHair, color: 0xffffff, side: THREE.DoubleSide, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      /* (15 Dec 2026, the fight's pictures: its hair on the ground began from nowhere, a dark strip out of dark grass. EACH
         RUNNER IS NOW THE END OF A FALL OF HAIR let down out of the crown to the ground where it begins: "down the trunk comes
         its hair, like water" is the plan's own picture of this part, 9.3.4; the thing itself stays out of the frame's top) */
      for (let i = 0; i < 6; i++) { const geo = strip(20), mesh = new THREE.Mesh(geo, mR); mesh.frustumCulled = false; mesh.visible = false; g.add(mesh);
        const fgeo = strip(10), fmesh = new THREE.Mesh(fgeo, mS); fmesh.frustumCulled = false; fmesh.visible = false; g.add(fmesh);
        RB.runners.push({ i, NS: 20, geo, mesh, fgeo, fmesh, on: false, u: 0, t0: -9, from: [0, 0], to: [0, 0], len: 1, tip: [0, 0, 0], seed: i * 1.7, burn: -9 }); }
      /* his torch, fallen at his feet: a pool of its light on the path and a small glow (painted: never a light, v9.4) */
      const R = TURNAT.ryan;
      RB.torch = [pool(R.x + 0.35, 0.036, R.z + 0.2, 2.6, 2.6, 0xffe6b0, 0.55, { parent: g }), glow(R.x + 0.45, 0.12, R.z + 0.3, 0.5, 0xfff0c8, 0.9, null, g)];
    }
    /* a point of a strand at the share u of its length from the crown (0) to his face (1): it hangs and sways unless it
       is pulled tight */
    function strandAt(S, u, out) { const H = RB.head, A = S.a, tight = S.st === 'tight' || S.st === 'held', env = Math.sin(Math.PI * u), ph = RB.t * 0.8 + S.i * 1.9 + u * 3.1, sw = tight ? 0.02 : 0.3;
      const p = out || [0, 0, 0]; p[0] = A[0] + (H[0] - A[0]) * u + Math.sin(ph) * sw * env; p[1] = A[1] + (H[1] - A[1]) * u - (tight ? 0 : 0.55 * env); p[2] = A[2] + (H[2] - A[2]) * u + Math.cos(ph * 0.83) * sw * env; return p; }
    function strandLay(S, cam) {
      const NS = S.NS, pos = S.geo.attributes.position.array, tight = S.st === 'tight' || S.st === 'held';
      /* (how much of it is there, from the crown down: growing back, or drawn up out of sight when it is snapped) */
      const has = S.st === 'gone' ? 1 - rg01(S.t / 0.45) : S.st === 'grow' ? rg01(S.t / 1.6) : S.st === 'off' || S.st === 'wait' ? 0 : 1;
      S.mesh.visible = has > 0.01; if (S.fine) for (const F of S.fine) F.mesh.visible = S.mesh.visible; if (!S.mesh.visible) return;
      const q = [0, 0, 0];
      for (let k = 0; k <= NS; k++) { strandAt(S, (k / NS) * has, q); _sp[k * 3] = q[0]; _sp[k * 3 + 1] = q[1]; _sp[k * 3 + 2] = q[2]; }
      for (let k = 0; k <= NS; k++) { const a = Math.max(0, k - 1), b = Math.min(NS, k + 1);
        const dx = _sp[b * 3] - _sp[a * 3], dy = _sp[b * 3 + 1] - _sp[a * 3 + 1], dz = _sp[b * 3 + 2] - _sp[a * 3 + 2], cx = cam.x - _sp[k * 3], cy = cam.y - _sp[k * 3 + 1], cz = cam.z - _sp[k * 3 + 2];
        let sx = dy * cz - dz * cy, sy = dz * cx - dx * cz, sz = dx * cy - dy * cx; const sl = Math.hypot(sx, sy, sz) || 1, w = (tight ? 0.07 : 0.055) * (1 - 0.5 * (k / NS));     /* (15 Dec 2026: at 0.024 to 0.032 a strand was two pixels of a phone's picture: the fight's main thing, hardly drawn) */ sx *= w / sl; sy *= w / sl; sz *= w / sl;
        pos[k * 6] = _sp[k * 3] - sx; pos[k * 6 + 1] = _sp[k * 3 + 1] - sy; pos[k * 6 + 2] = _sp[k * 3 + 2] - sz; pos[k * 6 + 3] = _sp[k * 3] + sx; pos[k * 6 + 4] = _sp[k * 3 + 1] + sy; pos[k * 6 + 5] = _sp[k * 3 + 2] + sz; }
      S.geo.attributes.position.needsUpdate = true;
      if (S.fine) for (const F of S.fine) fineLay(S, F, cam);
    }
    /* A FINE HAIR OF A LOCK: beside the main strand's centre line (_sp, laid just now), out from it by a share of the lock's
       spread that is widest at the crown and none at his head, turned round the strand by its own angle, waving on its
       own; a ribbon a third as wide, turned to the lens as the strand is */
    const _fq = new Float32Array(96);
    function fineLay(S, F, cam) {
      const NS = S.NS, pos = F.geo.attributes.position.array, tight = S.st === 'tight' || S.st === 'held', th = F.j * 0.8976 + S.i * 0.7;
      /* (15 Dec 2026, build 61's pictures: five hairs apart at the crown and meeting at one point on his head read as cables
         tied to him. HAIR FALLS ONTO HIM: gathered at the crown, where its head is, and fanning out over his head and
         shoulders, each hair to its own reach, the last fifth dropping onto him; a small wave all along, even pulled tight) */
      const reach = (tight ? 0.17 : 0.24) * (0.72 + 0.56 * (((F.j * 37 + S.i * 11) % 7) / 6));
      for (let k = 0; k <= NS; k++) { const a = Math.max(0, k - 1), b = Math.min(NS, k + 1), u = k / NS;
        let dx = _sp[b * 3] - _sp[a * 3], dy = _sp[b * 3 + 1] - _sp[a * 3 + 1], dz = _sp[b * 3 + 2] - _sp[a * 3 + 2]; const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
        /* (two axes square to the strand: across it level, and the third square to both) */
        let n1x = -dz, n1z = dx; const n1l = Math.hypot(n1x, n1z) || 1; n1x /= n1l; n1z /= n1l;
        const n2x = dy * n1z, n2y = dz * n1x - dx * n1z, n2z = -dy * n1x;
        const spread = 0.03 * (1 - u) + reach * Math.pow(u, 1.7), wav = (tight ? 0.02 : 0.035) * Math.sin(u * 13 + F.j * 1.7 + RB.t * (tight ? 2.6 : 1.1)) * Math.sin(Math.PI * Math.min(u, 0.5)), drop = 0.2 * rg01((u - 0.8) / 0.2);
        const ang = th + 0.4 * Math.sin(u * 3 + F.j), ox = Math.cos(ang) * (spread + wav), oy = Math.sin(ang) * (spread + wav);
        _fq[k * 3] = _sp[k * 3] + n1x * ox + n2x * oy; _fq[k * 3 + 1] = _sp[k * 3 + 1] + n2y * oy - drop; _fq[k * 3 + 2] = _sp[k * 3 + 2] + n1z * ox + n2z * oy; }
      for (let k = 0; k <= NS; k++) { const a = Math.max(0, k - 1), b = Math.min(NS, k + 1);
        const dx = _fq[b * 3] - _fq[a * 3], dy = _fq[b * 3 + 1] - _fq[a * 3 + 1], dz = _fq[b * 3 + 2] - _fq[a * 3 + 2], cx = cam.x - _fq[k * 3], cy = cam.y - _fq[k * 3 + 1], cz = cam.z - _fq[k * 3 + 2];
        let sx = dy * cz - dz * cy, sy = dz * cx - dx * cz, sz = dx * cy - dy * cx; const sl = Math.hypot(sx, sy, sz) || 1, w = 0.017 * (1 - 0.45 * (k / NS)) / sl;
        sx *= w; sy *= w; sz *= w;
        pos[k * 6] = _fq[k * 3] - sx; pos[k * 6 + 1] = _fq[k * 3 + 1] - sy; pos[k * 6 + 2] = _fq[k * 3 + 2] - sz; pos[k * 6 + 3] = _fq[k * 3] + sx; pos[k * 6 + 4] = _fq[k * 3 + 1] + sy; pos[k * 6 + 5] = _fq[k * 3 + 2] + sz; }
      F.geo.attributes.position.needsUpdate = true;
    }
    /* a runner of its hair on the ground: where the share u of its way is (the road's own x and z), wavering less as it
       nears him */
    function runnerAt(Q, u) { const s = Q.from[0] + (Q.to[0] - Q.from[0]) * u, d = Q.from[1] + (Q.to[1] - Q.from[1]) * u + 0.38 * Math.sin(u * 9 + Q.seed) * (1 - u); return roadPos(s, d); }
    /* a runner's fall: from the crown (out of the frame's top) to the ground where the runner begins; let down in the third
       of a second before the runner sets off, drawn back up as the runner burns */
    const FALL = { top: 12.5, secs: 0.35, n: 10 };
    function fallLay(Q, cam, burn) {
      const NS = FALL.n, pos = Q.fgeo.attributes.position.array, has = rg01((RG.t - Q.t0) / FALL.secs) * (1 - burn);
      Q.fmesh.visible = has > 0.02; if (!Q.fmesh.visible) return;
      const r0 = runnerAt(Q, 0);
      for (let k = 0; k <= NS; k++) { const u = (k / NS) * has, env = Math.sin(Math.PI * Math.min(1, u)), ph = RB.t * 0.9 + Q.seed + u * 2.6;
        _sp[k * 3] = r0[0] + Math.sin(ph) * 0.14 * env; _sp[k * 3 + 1] = FALL.top + (0.035 - FALL.top) * u; _sp[k * 3 + 2] = r0[1] + Math.cos(ph * 0.8) * 0.14 * env; }
      for (let k = 0; k <= NS; k++) { const a = Math.max(0, k - 1), b = Math.min(NS, k + 1);
        const dx = _sp[b * 3] - _sp[a * 3], dy = _sp[b * 3 + 1] - _sp[a * 3 + 1], dz = _sp[b * 3 + 2] - _sp[a * 3 + 2], cx = cam.x - _sp[k * 3], cy = cam.y - _sp[k * 3 + 1], cz = cam.z - _sp[k * 3 + 2];
        let sx = dy * cz - dz * cy, sy = dz * cx - dx * cz, sz = dx * cy - dy * cx; const sl = Math.hypot(sx, sy, sz) || 1, w = 0.07 + 0.06 * (k / NS); sx *= w / sl; sy *= w / sl; sz *= w / sl;
        pos[k * 6] = _sp[k * 3] - sx; pos[k * 6 + 1] = _sp[k * 3 + 1] - sy; pos[k * 6 + 2] = _sp[k * 3 + 2] - sz; pos[k * 6 + 3] = _sp[k * 3] + sx; pos[k * 6 + 4] = _sp[k * 3 + 1] + sy; pos[k * 6 + 5] = _sp[k * 3 + 2] + sz; }
      Q.fgeo.attributes.position.needsUpdate = true;
    }
    function runnerLay(Q, cam) {
      const NS = Q.NS, pos = Q.geo.attributes.position.array, burn = Q.burn > 0 ? rg01((RG.t - Q.burn) / 0.4) : 0;
      Q.mesh.visible = Q.on || (Q.burn > 0 && burn < 1); if (!Q.mesh.visible) { Q.fmesh.visible = false; return; }
      fallLay(Q, cam, burn);
      const uu = Q.u * (1 - burn);
      for (let k = 0; k <= NS; k++) { const p = runnerAt(Q, uu * k / NS); _sp[k * 3] = p[0]; _sp[k * 3 + 1] = 0.035; _sp[k * 3 + 2] = p[1]; }
      for (let k = 0; k <= NS; k++) { const a = Math.max(0, k - 1), b = Math.min(NS, k + 1); const dx = _sp[b * 3] - _sp[a * 3], dz = _sp[b * 3 + 2] - _sp[a * 3 + 2], l = Math.hypot(dx, dz) || 1, w = (k === NS ? 0.012 : 0.06) + 0.16 * Math.pow(1 - k / NS, 0.7);
        pos[k * 6] = _sp[k * 3] - dz / l * w; pos[k * 6 + 1] = 0.035; pos[k * 6 + 2] = _sp[k * 3 + 2] + dx / l * w; pos[k * 6 + 3] = _sp[k * 3] + dz / l * w; pos[k * 6 + 4] = 0.035; pos[k * 6 + 5] = _sp[k * 3 + 2] - dx / l * w; }
      Q.geo.attributes.position.needsUpdate = true;
    }
    function bossBegin() {
      bossMake();
      phase = 'tree'; play.busy = true; lookAt0('TREE'); warm('tree');
      worldPhase('turn'); folReset();
      let b0 = 0; for (const c of play.found) if (/^bk\d$/.test(c)) b0 = Math.max(b0, +c[2]);
      for (const G of RG.ghosts.slice()) ghostGone(G);
      RG.fx.length = 0;
      Object.assign(RG, { on: true, boss: true, mirror: true, run: play.run, t: 0, tOff: 0, frozeAt: null, s: STATION.turn.at.s, d: STATION.turn.at.d, v: 0, dist: 0, held: false, downK: 0, breath: RW.breath, refT: 0, kick: 0, kickT: -9, yawOff: 0, pitchAim: 0.2,
                          ended: false, frozen: false, redT: -9, redK: 0, coldT: -9, coldK: 0, stg: 5, stDone: false, nerve: Math.max(0.6, RG.nerve || 1), broken: b0, chantShown: false, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                          failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0 });
      Object.assign(RB, { on: true, ph: 1, t: 0, t2: 0, snaps: 0, tight: 0, lookDue: -1, lookN: 0, sendN: 0, pairStep: 0, pairSecond: -1, ladyDone: false, nextRun: 0, runN: 0, lift: 0 });
      RB.strands.forEach((S, i) => { S.st = 'wait'; S.t = -(0.8 + i * BN.stagger); S.u = 0; S.round = 0; S.dur = BN.slide; S.bead.material.opacity = 0; });
      for (const Q of RB.runners) { Q.on = false; Q.burn = -9; Q.t0 = -9; Q.mesh.visible = false; Q.fmesh.visible = false; }
      RB.g.visible = true;
      { const R = TURNAT.ryan; RB.head[0] = R.x; RB.head[1] = 1.62; RB.head[2] = R.z; }
      if (typeof gaze === 'function') gaze(cast.ryan, RB.strands[2].a, { reach: 0.9, secs: 1.4 });
      rgSaidAt = -9; rgCamReset(0.2); RG.due.length = 0; voReset(true); VO.ryanAt = 6; VO.nineAt = 3.2; rgAt(1.4, () => voSay('treeStart', { pri: 2, wait: 2 }));
      if (visOpen() && kit && kit.vision) kit.vision(false);
      const run = play.run;
      /* (a Continue lands under the card: asked again on the chapter's clock until play has him) */
      const open = () => { if (!live(run) || !RB.on) return; if (getState() !== 'play') { after(0.1, open); return; }
        rgSteady(60); if (kit && kit.losePoint) kit.losePoint();
        const ok = kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt, hold: { label: W.rgHold, key: 'Space', icon: 'eye', onChange(down) { RG.held = down; sfx54(down ? 'u54eyesdn' : 'u54eyesup', 0.6, 0); if (down && !RG.look) voSay('down', { pri: 1 }); } } });
        if (!ok) { console.warn('e5c4: the rails would not open under the tree (state ' + getState() + ')'); RG.on = false; RB.on = false; turnBegin(); return; }
        play.busy = false; rgCall(W.rgBlowCall); };
      after(0.05, open);
    }
    /* what it sends while his eyes are down: pocongs let down from its limbs; every third time, the soldiers from behind
       its trunk (each kept to what is free: never more than he could answer) */
    function bossSend() { RB.sendN++; const n = RG.ghosts.filter(G => GH_OPEN[G.kind].includes(G.st)).length; if (n >= 2) return;
      if (RB.sendN % 3 === 0) { soldiersSpawn(RG.s - 13, -1); camTo(SOLDIERS[0], { zoom: 1.4, secs: 2.2, how: 'pan' }); }
      /* (let down under the limb, far behind Ryan and clear of where he stands: each comes by his side, never through him) */
      else { const G = ghostSpawn(RG.s - 15, RB.sendN % 2 ? 1.1 : -1.9, false, { y0: 5.2, drop: true }); if (G) { G.air = true; G.bound = true; camTo(G, { zoom: 1.5, secs: 2.4, how: 'pan' }); } } }
    function bossRay(r) { const o = r.origin, d = r.dir; let best = null;
      const test = (p, rad, what) => { const vx = p[0] - o[0], vy = p[1] - o[1], vz = p[2] - o[2], t = vx * d[0] + vy * d[1] + vz * d[2]; if (t < 0.4 || t > 26) return;
        const m = Math.hypot(vx - d[0] * t, vy - d[1] * t, vz - d[2] * t); if (m < rad && (!best || t < best.at)) best = Object.assign({ at: t, p: [p[0], p[1], p[2]] }, what); };
      if (RB.ph === 1) for (const S of RB.strands) if (S.st === 'slide' || S.st === 'tight') test(S.at, 0.45 + RW.grace, { S });
      if (RB.ph === 2) for (const Q of RB.runners) if (Q.on) test(Q.tip, 0.55 + RW.grace, { Q });
      return best; }
    function bossStruck(h) {
      if (h.S) { const S = h.S;
        /* (a breath sent up the upper half of a strand goes nowhere, and counts as a look: the plan's 9.3.4) */
        if (S.u < 0.5) { RG.misses++; RG.streak = 0; rgSay(W.rbHigh, 'high54'); if (!RG.look) treeLook(true); return; }
        const perfect = S.st === 'tight' || S.u > 0.86, u0 = S.u; S.st = 'gone'; S.t = 0; RB.snaps++; RG.clears++; RG.stClears++; RG.streak++;
        rgNerve(perfect ? RN.perfect : RN.clear); RG.chant = Math.min(1, RG.chant + RN.chantPer);
        sfx54('u54snap', 1, 0); sfx54('u54mlift', 0.85, 0); if (kit && kit.buzz) kit.buzz([30, 20, 50]); voSay('snap', { pri: 1, wait: 0.4 });
        for (let k = 1; k <= 6; k++) RG.fx.push({ at: RG.t + k * 0.05, p: strandAt(S, u0 * (1 - k / 7)), size: 1.3 });
        if (RB.lookDue < 0) RB.lookDue = RG.t + BN.lookGap; return; }
      if (h.Q) { const Q = h.Q; Q.on = false; Q.burn = RG.t; RG.clears++; RG.stClears++; RG.streak++; rgNerve(RN.clear); RG.chant = Math.min(1, RG.chant + RN.chantPer);
        sfx54('u54burn', 0.9, 0); if (kit && kit.buzz) kit.buzz([25]);
        for (let k = 1; k <= 6; k++) { const p = runnerAt(Q, Q.u * (1 - k / 7)); RG.fx.push({ at: RG.t + k * 0.05, p: [p[0], 0.25, p[1]], size: 1.6 }); } } }
    function bossPhase2() { RB.ph = 2; RB.t2 = RG.t; RB.nextRun = RG.t + 1.4; RB.runN = 0; RB.pairStep = 0; RB.pairSecond = -1; RB.ladyDone = false; RB.lookDue = -1;
      for (const S of RB.strands) { S.st = 'held'; S.t = 0; S.u = 1; }             // (its hold on him is whole again, and nothing of it can be blown now)
      rgCall(W.rbDown); sfx54('u54down', 1, 0); if (kit && kit.buzz) kit.buzz([120, 60, 220]); RG.kick = 1; RG.kickA = 1; RG.kickT = RG.t; rgNerve(0.15); voSay('down2', { pri: 3 }); }
    function bossFrame(t, dt) {
      RG.t = t; RB.t = t;
      if (RG.slowT > 0 && RG.t >= RG.slowT) { RG.slowT = -9; if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0.25 }); }
      RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs));
      if (RG.held && RG.breath < RW.breath) { RG.refT += dt; if (RG.refT >= RW.refill) { RG.refT -= RW.refill; RG.breath++; sfx54('u54refill', 0.5, 0); } }
      /* where his face is now (the strands end at it), and how far he has been drawn up */
      { const P = cast.ryan; if (P && P.ready && P.head) { P.group.position.y = RB.lift; P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_zgA); RB.head[0] = _zgA.x; RB.head[1] = _zgA.y + 0.09; RB.head[2] = _zgA.z; } }
      if (RB.ph === 1) {
        let tight = 0, gone = 0;
        for (const S of RB.strands) { S.t += dt;
          if (S.st === 'wait') { if (S.t >= 0) { S.st = 'grow'; S.t = 0; } }
          else if (S.st === 'grow') { if (S.t >= 1.6) { S.st = 'slide'; S.t = 0; S.u = 0; } }
          else if (S.st === 'slide') { S.u = S.t / S.dur; if (S.u >= 1) { S.u = 1; S.st = 'tight'; S.t = 0; sfx54('u54tight', 0.9, 0); if (kit && kit.buzz) kit.buzz([40]); rgSay(W.rbTight, 'tight54'); voSay('tight', { pri: 2, wait: 0.5 }); } }
          else if (S.st === 'tight') tight++;
          else if (S.st === 'gone') { gone++; if (S.t >= BN.regrow) { S.st = 'grow'; S.t = 0; S.round++; S.dur = Math.max(BN.slideMin, BN.slide - 0.6 * S.round); } } }
        RB.tight = tight; if (tight) rgNerve(-BN.tightDrain * tight * dt);
        RB.lift += Math.max(-0.4 * dt, Math.min(0.4 * dt, tight * BN.lift - RB.lift));
        if (!RG.failed && tight >= BN.tightMax) rgFail('ryan');
        else if (gone === BN.strands && !RG.look) bossPhase2();
        else if (RB.lookDue >= 0 && RG.t >= RB.lookDue && !RG.look) { RB.lookDue = -1; RB.lookN++; treeLook(RB.lookN % 3 === 0); bossSend(); }
      } else {
        const t2 = RG.t - RB.t2; RB.lift += Math.max(-0.4 * dt, Math.min(0.4 * dt, 0 - RB.lift));
        /* its hair along the ground, sooner and sooner, sometimes two at once */
        if (RB.runN < BN.runs && RG.t >= RB.nextRun) { const two = RB.runN % 4 === 3 ? 2 : 1;
          for (let k = 0; k < two; k++) { const Q = RB.runners.find(q => !q.on && !(q.burn > 0 && RG.t - q.burn < 0.5)); if (!Q) break;
            const side = (RB.runN + k) % 2 ? 1 : -1; Q.on = true; Q.u = 0; Q.t0 = RG.t; Q.burn = -9; Q.seed = RB.runN * 1.9 + k;
            Q.from = [RS.tree - 2.2 - rgRnd() * 1.5, -3.6 + rgRnd() * 3.4]; Q.to = [RG.s - 0.6, RG.d + side * (0.25 + rgRnd() * 0.7)]; Q.len = Math.abs(Q.from[0] - Q.to[0]); RB.runN++; }
          const kk = RB.runN / BN.runs; RB.nextRun = RG.t + BN.runGap[0] + (BN.runGap[1] - BN.runGap[0]) * kk; sfx54('u54hair', 0.8, 0); }
        for (const Q of RB.runners) { if (!Q.on) continue; if (RG.t - Q.t0 >= FALL.secs) Q.u += BN.runSpeed * (1 + 0.25 * (RB.runN / BN.runs)) * dt / Q.len;
          const p = runnerAt(Q, Math.min(1, Q.u)); Q.tip[0] = p[0]; Q.tip[1] = 0.12; Q.tip[2] = p[1];
          if (Q.u >= 1) { Q.on = false; Q.burn = -9; RG.through++; RG.stThrough++; RG.coldT = RG.t; sfx54('u54cold', 0.8, 0); rgNerve(-BN.runNerve); voSay('through', { pri: 1 }); } }
        /* it looks in pairs, the second fast; the lady in red, by Ryan */
        if (RB.pairStep < BN.pair.length && t2 >= BN.pair[RB.pairStep] && !RG.look) { RB.pairStep++; treeLook(false); RB.pairSecond = 0; }
        else if (RB.pairSecond === 0 && !RG.look) { RB.pairSecond = RG.t + 0.35; }
        else if (RB.pairSecond > 0 && RG.t >= RB.pairSecond && !RG.look) { RB.pairSecond = -1; treeLook(true); }
        if (!RB.ladyDone && t2 >= BN.lady) { RB.ladyDone = true; ladySpawn(RG.s - 8.0, -1.25); rgAt(0.8, () => voSay('ladyRyan', { pri: 2, wait: 2.5 })); }      // (beside him on the tree's side, a pace nearer: at 0.25 she stood ON him, her mark over his head: build 54's picture)
        if (!RG.failed && (t2 >= BN.p2 || RB.runN >= BN.runs) && !RB.runners.some(q => q.on) && !RG.look && RB.pairSecond < 0) { bossEnd(); return; }
      }
      RG.zoomK += Math.max(-2 * dt, Math.min(1.4 * dt, ((RG.look || RB.tight >= 2) ? 1 : 0) - RG.zoomK));
      { let n = 0; for (const G of RG.ghosts) if (!G.idle && GH_OPEN[G.kind].includes(G.st) && (ghRing(G) > 0 || ghostGap(G) < 7)) n++; if (n) rgNerve(-RN.drain * n * dt); }
      for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt);
      lookTick(); rgDue(); rgFxDue();
      if (RG.failed) return;
      voTick();
      /* its strands and their lights, its hair, drawn where they are now */
      camera.getWorldPosition(_zgB);
      for (const S of RB.strands) { strandLay(S, _zgB); const live1 = S.st === 'slide' || S.st === 'tight';
        if (live1) { strandAt(S, S.u, S.at); S.bead.position.set(S.at[0], S.at[1], S.at[2]); }
        S.bead.material.opacity = live1 ? 0.95 : Math.max(0, S.bead.material.opacity - 4 * dt); S.bead.scale.setScalar(live1 && S.st === 'tight' ? 0.42 + 0.06 * Math.sin(RG.t * 22) : 0.34); }
      for (const Q of RB.runners) runnerLay(Q, _zgB);
      burstTick(dt); rgFx(); rgMarks(); chantBtn();
      if (kit) kit.objective(RG.downK > 0.5 ? W.rgChant : RB.ph === 1 ? W.rbJob1 : W.rbJob2, { complete: false });
    }
    /* the rings under the tree: on each pale light (dim and small while it is too high to blow; amber on the lower half;
       red, and closing, as it reaches him; red and steady while it holds him), and on each runner's tip */
    function bossMarks(L) { const ex = yaw.position.x, ez = yaw.position.z, T = RG.t;
      if (RB.ph === 1) for (const S of RB.strands) { if (S.st !== 'slide' && S.st !== 'tight') continue; const dist = Math.max(0.3, Math.hypot(S.at[0] - ex, S.at[1] - RW.eye, S.at[2] - ez)), seed = S.i * 1.3;
        if (S.st === 'tight') L.push({ at: S.at, rm: dist * 0.11, draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st: 'red', u: 0.72, t: T, seed, k: RG.hk || 1, small: true }) });
        else if (S.u < 0.5) L.push({ at: S.at, rm: dist * 0.03, draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st: 'there', t: T, seed, a: 0.45, free: true }) });
        else { const u = rg01((S.u - 0.72) / 0.28); L.push({ at: S.at, rm: u > 0 ? dist * 0.15 : dist * 0.075, draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st: u > 0 ? 'red' : 'near', u, t: T, seed, k: RG.hk || 1, small: true }) }); } }
      else for (const Q of RB.runners) { if (!Q.on) continue; const dist = Math.max(0.3, Math.hypot(Q.tip[0] - ex, Q.tip[1] - RW.eye, Q.tip[2] - ez)), u = rg01((Q.u - 0.62) / 0.38), seed = Q.i;
        L.push({ at: Q.tip, rm: u > 0 ? dist * 0.16 : dist * 0.08, draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st: u > 0 ? 'red' : 'near', u, t: T, seed, k: RG.hk || 1, small: true }) }); } }
    /* THE FIGHT'S END: the picture holds (its strands still on him: the question is asked under them), the rails closed,
       the mark the question's with how many of the nine had stopped */
    function bossEnd() {
      RB.on = false; RG.ended = true; rgSightBack(); voStop();
      if (kit) { kit.railsMarks(null); kit.rails(null, { back: true }); kit.objective(null); if (kit.railsSlow) kit.railsSlow(null, { secs: 0 }); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      for (const Q of RB.runners) { Q.on = false; Q.mesh.visible = false; Q.fmesh.visible = false; }
      chantBtn(); RG.on = false; RG.boss = false; RG.mirror = false;
      book('turn'); play.found = new Set(RG.broken > 0 ? ['bk' + Math.min(3, RG.broken)] : []); saveMark();
      turnBegin();
    }
    /* put back whole (a restart, a Continue, another phase): nothing of the fight left drawn, Ryan on the ground */
    /* THE HAIR IN A FILM (15 Dec 2026, the endings after the fight: "Its hair is on Ryan's shoulders and he is still looking
       up"): the fight's own strands, laid by a film's frame (no play frame runs under a film), on his head as the fight left
       them; `off` 0 on him to 1 drawn up out of sight (the strands' own 'gone', its 0.45 s spread over the share); `t` the
       film's clock, its sway. Called after the film's lens is placed (stubFilm's `post`), so every ribbon faces this frame's
       lens. Its runners and its pale lights are the fight's alone: none in a film */
    function hairFilm(on, off, t) {
      if (!on) { if (RB.g) RB.g.visible = false; return; }
      bossMake(); RB.g.visible = true; RB.t = t;
      const P = cast.ryan;
      if (P && P.ready && P.head && P.group.visible) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_zgA); RB.head[0] = _zgA.x; RB.head[1] = _zgA.y + 0.09; RB.head[2] = _zgA.z; }
      else { const R = TURNAT.ryan; RB.head[0] = R.x; RB.head[1] = 1.62; RB.head[2] = R.z; }
      camera.getWorldPosition(_zgB);
      for (const S of RB.strands) { S.st = off > 0.001 ? 'gone' : 'held'; S.t = 0.45 * Math.min(1, Math.max(0, off)); strandLay(S, _zgB); if (S.bead) S.bead.material.opacity = 0; }
      for (const Q of RB.runners) { Q.on = false; if (Q.mesh) Q.mesh.visible = false; if (Q.fmesh) Q.fmesh.visible = false; }
    }
    /* HIS BREATH IN A FILM (the endings: B's breath over Ryan's face): the game's own gold puffs laid by the film's clock
       (`t`, from `t0`) along the line from his mouth to the point it is blown at: a run of puffs going out and the bloom
       where it lands, each grown and faded as the game's are (burstTick's own curves); none of the game's clock */
    function breathFilm(t, t0, from, to) {
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      const u0 = t - t0; if (!(u0 >= 0 && u0 <= 1.3)) return;
      let n = 0;
      const lay = (p, size, life, age) => { const B = BURSTS[n++]; if (!B || age < 0 || age > life) return; const u = age / life, k = 0.35 + 0.65 * rgEase(Math.min(1, u * 1.6));
        B.sp.visible = true; B.sp.position.set(p[0], p[1] + 0.25 * age, p[2]); B.sp.scale.setScalar(size * k); B.sp.material.opacity = (1 - u) * (1 - u); };
      for (let i = 0; i < 6; i++) { const f = (i + 1) / 7; lay([lp(from[0], to[0], f), lp(from[1], to[1], f), lp(from[2], to[2], f)], 0.35 + 0.09 * i, 0.38, u0 - 0.045 * i); }
      lay(to, 1.5, 0.75, u0 - 0.27); lay([to[0], to[1] + 0.1, to[2]], 0.9, 0.9, u0 - 0.4);
    }
    function bossStop() {
      RB.on = false; RG.boss = false; RG.mirror = false; voStop();
      if (RB.g) RB.g.visible = false;
      for (const Q of RB.runners) { Q.on = false; Q.burn = -9; if (Q.mesh) Q.mesh.visible = false; if (Q.fmesh) Q.fmesh.visible = false; }
      for (const S of RB.strands) { S.st = 'off'; if (S.bead) S.bead.material.opacity = 0; if (S.mesh) S.mesh.visible = false; if (S.fine) for (const F of S.fine) F.mesh.visible = false; }
      if (cast.ryan && cast.ryan.group) cast.ryan.group.position.y = 0;
      if (typeof gaze === 'function' && cast.ryan) gaze(cast.ryan, null, { secs: 0.2 });
      RB.lift = 0;
    }

    /* A PROBE'S HANDLE (the chapter's dbg.rails): hold the game's clock; stand one kind alone; lay a ghost of a kind in a
       state at a share `u` of that state's length, `gap` metres ahead, so its tell, its strike's last frame and its
       being thrown back can each be photographed full size (the tracker's M6b.2). Nothing in play calls it */
    const RG_LEN = { pocong: { come: 1, tell: RW.tell, strike: RW.strike, back: RW.back, lie: 1, situp: 0.42, rise: 1.25, lower: 2.3, stand: 1, hangUp: 1, fall: 0.45, cross: 1, vault: 0.7 }, soldier: { rank: 1, march: 1, halt: 1, charge: 1, grab: RW.grab, back: RW.fall, stand: 1, mark: 1 },
                     pontianak: { hang: 1, dive: RW.dive, reel: RW.reel, back: RW.back, perch: 1, arc: 1 }, redlady: { stand: 1, tell: RW.ladyTell, strike: RW.ladyStrike, pushed: 0.55, back: RW.back } };
    function rgLay(kind, st, u, o = {}) {
      const gap = o.gap != null ? o.gap : 3, d = o.d || 0;
      let G = null;
      if (kind === 'pocong') G = ghostSpawn(RG.s - gap, d, !!o.fast, st === 'lie' || st === 'situp' ? { lying: true } : st === 'rise' ? { y0: -1.0 } : st === 'lower' ? { y0: 6.1, drop: true } : {});
      else if (kind === 'soldier') { G = SOLDIERS.find(q => !q.on); if (G) ghostStart(G, { st: 'rank', s: RG.s - gap, d, rank: 0, walked: 0 }); }
      else if (kind === 'pontianak') { pontiSpawn(o.side || 1); G = PONTI; G.s = RG.s - gap; G.d = d; G.y = o.y != null ? o.y : RW.hang[2]; }
      else if (kind === 'redlady') { ladySpawn(); G = LADY; G.s = RG.s - gap; G.d = d; }
      if (!G) return null;
      G.st = st; G.t = (RG_LEN[kind][st] || 1) * (u || 0); G.g0 = o.g0 || gap + 3; G.walked = o.walked || 0;
      G.from = [G.s, G.d, G.y]; G.to = [G.s - 3.6, G.d + 0.5, 0.5];
      if (st === 'strike' || st === 'dive') G.from = [RG.s - (o.from != null ? o.from : gap), d, G.y];
      if (kind === 'soldier' && st === 'grab') { pose(G.P, 'Grab', RW.grabT[0]); ghMeasure(G); G.s -= (G.hipz || 0); G.from = [G.s, G.d, 0]; }
      GH_TICK[kind](G, 0);
      return { kind, st: G.st, gap: +ghostGap(G).toFixed(2), at: G.at && G.at.map(v => +v.toFixed(2)) };
    }
    const rgDbg = { freeze(on = true) { RG.frozen = !!on; return RG.frozen; }, only(kind) { RG.only = kind || null; return RG.only; }, lay: rgLay,
                    /* (a probe begins the game with no instructions window; sets a stretch to begin at; fills the chant's meter) */
                    score: () => scSnap(), voice: (all) => ({ n: VO.n, log: all ? VO.log.slice() : VO.log.slice(-40), waiting: VO.wait.length, on: VO.on }),
                    brief(on) { RG.noBrief = !on; return !RG.noBrief; }, at(k, b = 0) { RG.atOnce = [k, b]; return RG.atOnce; }, fill() { RG.chant = 1; return true; }, treeLook(fast) { treeLook(!!fast); return true; }, RN, RST,
                    /* (the held game stepped on by exactly `dt`: a strike a fifth of a second long, a twentieth at a time) */
                    step(dt) { RG.t += dt; RG.tOff -= dt; RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs)); for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt); rgDue(); rgFxDue(); burstTick(dt); rgFx(); rgMarks(); return railsSnap(); },
                    clear() { for (const G of RG.ghosts.slice()) ghostGone(G); for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; B.t0 = -9; } return true; }, look(yawOff, pitch, zoom) { RG.camHold = yawOff == null ? null : [yawOff, pitch != null ? pitch : RW.upPitch, zoom || 1]; return true; },
                    /* (R38 to R40: one entrance fired alone where he stands; the draw pinned; he and the nine put at a place of the road; the lens and the plan read) */
                    beat(name) { const Bt = BEATS[name]; if (!Bt) return Object.keys(BEATS); Bt.go(); return name; }, seed(n) { RG.seedPin = n == null ? null : +n; return RG.seedPin; },
                    go(s) { RG.s = s; RG.v = 0; folSet(LINE.back, s + 2.4, 1); leadSet(s, -1); for (const F of FOL) { const [x, z] = roadPos(F.s, F.d); put(F.P, x, z, faceOut(F.s), 0); } return s; },
                    cam: () => [+RG.cy.x.toFixed(3), +RG.cp.x.toFixed(3), +RG.cz.x.toFixed(3)], RB, BN,
                    /* (R41: a kind's look changed while the game stands, so each number is set from pictures at several strengths) */
                    spirit(kind, o) { const Q = SPIRIT[kind]; if (!Q) return Object.keys(SPIRIT); if (o) { Object.assign(Q, o); spiritKind(kind); } const out = {}; for (const k in Q) if (k !== 'U') out[k] = Q[k]; return out; }, plan: () => RG.plan.map(w => [w.st, +w.s.toFixed(1), w.name, w.side]),
                    eyes(down) { RG.held = !!down; RG.downK = down ? 1 : 0; return RG.downK; }, people: () => ({ SOLDIERS, PONTI, LADY, POCONGS }), RW, RG };
    /* THE GAME BEGUN: at the stretch the mark names (a Continue, a Retry: `st2,bk1` is the third stretch with one of the
       nine stopped; none: the stair's foot), the lamps as that stretch finds them, the nine behind him. Before the
       first stretch its instructions, with START (every minigame gives its instructions first: v8.7); the rails open
       as that window closes */
    function railsBegin(place = true) {
      phase = 'back'; play.busy = true; lookAt0('ROAD'); warm('back');
      let k0 = 0, b0 = 0; for (const c of play.found) { if (/^st\d$/.test(c)) k0 = Math.max(k0, +c[2]); else if (/^bk\d$/.test(c)) b0 = Math.max(b0, +c[2]); }
      if (RG.atOnce) { k0 = RG.atOnce[0]; b0 = RG.atOnce[1]; RG.atOnce = null; }             // (a probe's own start)
      const s0 = RST[Math.min(RST.length - 2, k0)];
      worldPhase('back'); folSet(LINE.back, s0 + 2.4, 1); leadSet(s0, -1);
      for (const G of RG.ghosts.slice()) ghostGone(G);
      RG.fx.length = 0; RG.ranks.length = 0;
      /* THE DRAW for this attempt (R39): the stream moves on with every attempt and with the sitting; a probe pins it */
      RG.tries++; RG.q = RG.seedPin != null ? RG.seedPin : (977 + 7919 * RG.tries + RG_BOOT) % 233280; RG.due.length = 0; RG.s = s0; RG.d = 0; planAll();
      Object.assign(RG, { on: true, run: play.run, t: 0, tOff: 0, frozeAt: null, s: s0, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: RW.breath, refT: 0, kick: 0, kickT: -9, yawOff: 0, pitchAim: RW.upPitch,
                          clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, wave: Math.max(0, rgWaves().findIndex(w => w.st >= k0)), frozen: false, redT: -9, redK: 0, coldT: -9, coldK: 0,
                          stg: k0, stDone: false, called: false, nerve: 1, broken: b0, chant: 0, chantShown: false, streak: 0, perfects: 0, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                          failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0 });
      rgSaidAt = -9; rgCamReset(); lampsAsRoad(); voReset(k0 > 0);
      if (k0 === 0) { rgAt(2.4, () => voSay('early', { pri: 1, wait: 1.5 })); rgAt(7.5, () => voSay('early', { pri: 1, wait: 1.5 })); }
      lampSet(lampAt(RS.lampLast), 'on'); lampSet(lampAt(RS.lampFlick), k0 >= 3 ? 'dead' : 'flick');
      if (visOpen() && kit && kit.vision) kit.vision(false);
      const run = play.run;
      const open = () => { if (!live(run) || !RG.on) return;
        if (kit && kit.losePoint) kit.losePoint();
        const ok = kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt, hold: { label: W.rgHold, key: 'Space', icon: 'eye', onChange(down) { RG.held = down; sfx54(down ? 'u54eyesdn' : 'u54eyesup', 0.6, 0); if (down && !RG.look) voSay('down', { pri: 1 }); } } });
        if (!ok) { console.warn('e5c4: the rails would not open (state ' + getState() + ')'); RG.on = false; }
        play.busy = false; };
      const finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      /* (a Continue or a Retry lands under the card: nothing opens until play has him: asked again on the chapter's own
         clock, which runs in play only) */
      const start = () => { if (!live(run) || !RG.on) return; if (getState() !== 'play') { after(0.1, start); return; }
        if (k0 === 0 && !RG.only && kit && kit.event && !RG.noBrief) kit.event({ kind: 'guard', label: W.rgTitle, demo: 'spot', brief: W.rgBrief + '\n' + (finger ? W.rgTouch : W.rgKey) }).then(open, open);
        else open(); };
      start();
    }
    function rgSightBack() { if (kit && kit.edge) kit.edge(null); if (kit && kit.chill) kit.chill(0, { secs: 0.2 }); if (kit && kit.smear) kit.smear(0, { secs: 0.1 }); RG.redK = 0; RG.coldK = 0; RG.smK = 0; RG.redT = -9; RG.coldT = -9; }
    function rgEnd() {
      RG.ended = true; rgSightBack(); voStop();
      if (kit) { kit.railsMarks(null); kit.rails(null); kit.objective(null); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; }
      chantBtn(); if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0 });
      /* the way back's own rank: its stretches' ranks, the worst counted twice (one bad stretch is not hidden by four good) */
      { const v = { S: 0, A: 1, B: 2, C: 3 }, a = RG.ranks.map(r => v[r]), all = a.length ? Math.round((a.reduce((x, y) => x + y, 0) + Math.max(...a)) / (a.length + 1)) : 0;
        /* (the card's line: the kit takes it as a note: a bare string is dropped without a word) */
        if (kit && kit.conduct) kit.conduct({ note: W.rgLine.replace('{n}', String(RG.clears)).replace('{h}', String(RG.hits)).replace('{w}', String(9 - RG.broken)).replace('{r}', ['S', 'A', 'B', 'C'][all]) }); }
      RG.on = false; if (RG.hushed) { RG.hushed = false; if (kit && kit.hush) kit.hush(0, { secs: 0.8 }); }
      /* the walk is done: his line, THE TURN's film (his eyes go back down the path: Ryan), and then the tree (bossBegin).
         The mark is the tree's from here, with how many of the nine had stopped */
      const run = play.run; play.busy = true;
      sfx54('u54mrank', 0.8, 0);                              // (the way back done: one firm chord under his line)
      say('zv54b9');
      andThen(() => { if (!live(run)) return; book('tree'); play.found = new Set(RG.broken > 0 ? ['bk' + Math.min(3, RG.broken)] : []); saveMark(); folOff();
        film('turn', () => bossBegin(), { noSkip: !(ctx.sealedBefore && ctx.sealedBefore('e5c4')) }); });
    }
    function railsStop() {
      scStop(); voStop();
      if (kit && kit.railsState && kit.railsState().on) { kit.railsMarks(null); kit.rails(null, { back: true }); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      if (RG.redK || RG.coldK || RG.smK) rgSightBack();
      RG.on = false; RG.ended = false; RG.held = false; RG.downK = 0; RG.failed = false; RG.loseWait = false; RG.look = null; RG.fx.length = 0;
      RG.due.length = 0; RG.hushed = false; RG.shadow = null; if (shadowQ) shadowQ.visible = false; RG.cam.sub = null; RG.camHold = null;
      chantBtn();
      /* (the lamps the game put out or set stuttering are as the road has them again: a replay never rebuilds) */
      lampsAsRoad();
    }
    const railsSnap = () => ({ on: RG.on, t: +RG.t.toFixed(2), s: +RG.s.toFixed(2), v: +RG.v.toFixed(2), held: RG.held, down: +RG.downK.toFixed(2), breath: RG.breath, clears: RG.clears, hits: RG.hits,
                               stg: RG.stg, nerve: +RG.nerve.toFixed(3), broken: RG.broken, chant: +RG.chant.toFixed(2), look: RG.look ? RG.look.st : null, failed: RG.failed ? RG.failWhy : '', ranks: RG.ranks.join(''), perfects: RG.perfects,
                               through: RG.through, taps: RG.taps, misses: RG.misses, wave: RG.wave, ended: RG.ended,
                               ghosts: RG.ghosts.map(G => [G.kind, G.st, +ghostGap(G).toFixed(2), +G.d.toFixed(2), +G.y.toFixed(2), +G.fade.toFixed(2), G.at ? G.at.map(v => +v.toFixed(2)) : null, +ghRing(G).toFixed(2), G.P ? !!G.P.ready : true, G.id]) });
    /* ================================================================ THE GAME'S OWN HUD, DRAWN (masters/v32.0/parts/c_zhud.js;
       his R41 of docs/V32.0-E5C4-PLAN.md: "the hud ui looks so bad, cant you polish it to look better?"). Every mark of
       the way back is painted here, on the seam's own canvas (a mark may paint itself: main.js railsPaint, `draw`).
       ONE HAND FOR ALL OF IT, the game's own: thin gold lines with a light of their own on dark glass, as the
       objective's box is; pale for what is only there; amber for what is coming; RED only for what is about to land.
       Pure drawing: nothing here reads the game (c_zgame.js says what to draw, where, and how far along it is), so
       each piece can be drawn alone on a blank page and judged (masters/v32.0/hud/proto.html). Lengths in CSS pixels. */
    const H54 = (() => {
      const TAU = Math.PI * 2, GOLD = '#F3D58C', GOLDHI = '#FFF1C6', AMBER = '#FFB14A', RED = '#FF4633', PALE = '#E6EDF6';
      const c01 = (v) => Math.max(0, Math.min(1, v)), ease = (u) => u * u * (3 - 2 * u);
      const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };
      const lit = (g, color, blur) => { g.shadowColor = color; g.shadowBlur = blur; };
      const unlit = (g) => { g.shadowColor = 'rgba(0,0,0,0)'; g.shadowBlur = 0; };
      const ring = (g, x, y, r, a0, a1) => { g.beginPath(); g.arc(x, y, Math.max(0.2, r), a0, a1); g.stroke(); };
      const plate = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.arcTo(x + w, y, x + w, y + r, r); g.lineTo(x + w, y + h - r); g.arcTo(x + w, y + h, x + w - r, y + h, r);
        g.lineTo(x + r, y + h); g.arcTo(x, y + h, x, y + h - r, r); g.lineTo(x, y + r); g.arcTo(x, y, x + r, y, r); g.closePath(); };
      /* words set letter by letter (a canvas's own letter spacing is not in every phone's browser), centred on x */
      function caps(g, text, x, y, px, gap, color, a) {
        g.font = '700 ' + px + 'px Inter, "Helvetica Neue", Arial, system-ui, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left';
        let w = 0; const ws = []; for (const ch of text) { const m = g.measureText(ch).width; ws.push(m); w += m + gap; } w -= gap;
        let cx = x - w / 2; g.fillStyle = rgba(color, a); for (let i = 0; i < text.length; i++) { g.fillText(text[i], cx, y); cx += ws[i] + gap; }
        return w; }
      /* A SMALL FLAME: tip up, its foot at (x, y); `h` its height. Lit: a pale heart in gold with its own light */
      function flame(g, x, y, h, lean) {
        const w = h * 0.36, tx = x + lean * h;
        g.beginPath(); g.moveTo(tx, y - h);
        g.bezierCurveTo(x + w * 1.15, y - h * 0.52, x + w * 0.95, y - h * 0.02, x, y);
        g.bezierCurveTo(x - w * 0.95, y - h * 0.02, x - w * 1.15, y - h * 0.52, tx, y - h); g.closePath(); }

      /* ---- THE RING ON A GHOST. `st`: 'there' (it only stands or hangs: pale), 'near' (it is coming: amber), 'red' (its
         strike is on its way: `u` 0 to 1 is how far its ring has closed; at 1 it lands). `r` is the ring's own radius
         on the page; `age` seconds since it was first seen (it locks on: its marks fly in); `t` the game's clock */
      function reticle(g, x, y, r, o) {
        /* (ITS SIZE IS A MARK'S, NOT THE THING'S: build 47's pictures had the ring of a bundle four metres off half the
           screen across. It hugs what it is on: never smaller than a finger can find, never larger than a mark; `k` the
           page's own scale. `o.free` lets a caller's own size stand: the tree's small lights) */
        const t = o.t || 0, age = o.age == null ? 9 : o.age, inK = 1 - ease(c01(age / 0.28)), kk = o.k || 1,
              /* (`o.small`: a mark on a POINT OF LIGHT, not on a body: the tree's lights on its strands and its hair's tips. Sized as a
                 body's they stood 150 px across on a phone, two of them over Ryan: the fight's first picture, 15 Dec 2026) */
              r0 = o.free ? Math.max(9, r) : o.small ? Math.max((o.st === 'red' ? 15 : 12) * kk, Math.min((o.st === 'red' ? 22 : 17) * kk, r))
                 : o.st === 'red' ? Math.max(24 * kk, Math.min(58 * kk, r)) : Math.max(18 * kk, Math.min((o.st === 'near' ? 44 : 36) * kk, r)),
              R = r0 * (1 + 0.85 * inK), al = (1 - 0.6 * inK) * (o.a == null ? 1 : o.a);
        g.lineCap = 'round';
        if (o.st === 'red') {
          const u = c01(o.u), beat = 0.5 + 0.5 * Math.sin(t * (10 + 14 * u)), rc = R * (1 + 1.15 * (1 - u));
          /* THE MARK IT WILL LAND ON: a ring with four ticks pointing in; and THE RING THAT CLOSES ONTO IT FROM OUTSIDE:
             when the two meet, it lands. It frames the thing and never covers it (build 47's pictures: its heart and
             its ring, closing inward, lay over a far body's face) */
          g.globalAlpha = al * 0.9; lit(g, RED, 6); g.strokeStyle = RED; g.lineWidth = 1.6; ring(g, x, y, R, 0, TAU);
          for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * TAU / 4; g.beginPath(); g.moveTo(x + Math.cos(a) * R * 0.98, y + Math.sin(a) * R * 0.98); g.lineTo(x + Math.cos(a) * R * 0.76, y + Math.sin(a) * R * 0.76); g.stroke(); }
          g.globalAlpha = al; lit(g, RED, 10 + 10 * u); g.strokeStyle = u > 0.8 ? rgba('#FFD9D0', 1) : RED; g.lineWidth = 2.5 + 2.5 * u; ring(g, x, y, rc, 0, TAU);
          /* (its last fifth: the mark itself beats) */
          if (u > 0.8) { unlit(g); g.globalAlpha = al * 0.16 * beat; g.fillStyle = RED; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); }
          unlit(g); g.globalAlpha = 1; return; }
        const near = o.st === 'near', col = near ? AMBER : PALE, spin = t * (near ? 0.9 : 0.32) + (o.seed || 0);
        /* four arcs of a ring, turning; each with a tick at its middle pointing in; a faint whole ring inside for one that is coming */
        g.globalAlpha = al * (near ? 0.95 : 0.8); g.strokeStyle = col; g.lineWidth = near ? 2.4 : 1.5; lit(g, col, near ? 9 : 5);
        const half = (near ? 30 : 24) * Math.PI / 180;
        for (let i = 0; i < 4; i++) { const a = spin + i * TAU / 4; ring(g, x, y, R, a - half, a + half);
          g.beginPath(); g.moveTo(x + Math.cos(a) * R * 0.99, y + Math.sin(a) * R * 0.99); g.lineTo(x + Math.cos(a) * R * 0.84, y + Math.sin(a) * R * 0.84); g.stroke(); }
        if (near) { unlit(g); g.globalAlpha = al * 0.4; g.lineWidth = 1; g.setLineDash([3, 5]); ring(g, x, y, R * 0.7, 0, TAU); g.setLineDash([]); }
        unlit(g); g.globalAlpha = 1;
      }

      /* ---- THE NINE: a plate of dark glass under the objective; their name; nine small flames (one gone to an ember for
         each of them who has stopped); and their nerve as a line of light under them, red and beating when it is low.
         (cx, top): the plate's top middle. Answers the plate's height */
      function nine(g, cx, top, o) {
        const t = o.t || 0, k = c01(o.nerve), gone = o.broken | 0, w = Math.min(236, o.w || 236), h = 50, x0 = cx - w / 2, low = k < 0.3, pulse = 0.5 + 0.5 * Math.sin(t * 8);
        g.save();
        lit(g, 'rgba(0,0,0,0.55)', 14); const gr = g.createLinearGradient(0, top, 0, top + h); gr.addColorStop(0, 'rgba(30,25,17,0.80)'); gr.addColorStop(1, 'rgba(9,8,6,0.84)');
        plate(g, x0, top, w, h, 10); g.fillStyle = gr; g.fill(); unlit(g);
        g.lineWidth = 1; g.strokeStyle = rgba(low ? RED : GOLD, low ? 0.45 + 0.35 * pulse : 0.5); plate(g, x0 + 0.5, top + 0.5, w - 1, h - 1, 10); g.stroke();
        g.strokeStyle = rgba(GOLD, 0.14); plate(g, x0 + 3.5, top + 3.5, w - 7, h - 7, 7); g.stroke();
        caps(g, o.label || '', cx, top + 10.5, 9, 2.6, low ? '#FFB8AC' : GOLD, 0.92);
        /* the flames */
        const pitch = Math.min(22, (w - 34) / 8), fx0 = cx - pitch * 4, fy = top + 35;
        for (let i = 0; i < 9; i++) { const x = fx0 + i * pitch, out = i >= 9 - gone;
          if (out) { unlit(g); g.fillStyle = '#3A1410'; g.beginPath(); g.arc(x, fy - 3, 2.6, 0, TAU); g.fill(); g.strokeStyle = 'rgba(170,60,46,0.75)'; g.lineWidth = 1; g.stroke(); continue; }
          const fl = Math.sin(t * 9 + i * 1.9) * 0.5 + Math.sin(t * 15.3 + i * 0.7) * 0.5, hh = (12.5 + 1.6 * fl) * (low ? 0.82 + 0.14 * Math.sin(t * 21 + i) : 1), lean = 0.06 * Math.sin(t * 5.2 + i * 2.3);
          lit(g, AMBER, 9); const fg = g.createLinearGradient(0, fy - hh, 0, fy); fg.addColorStop(0, rgba(AMBER, 0.95)); fg.addColorStop(0.55, GOLD); fg.addColorStop(1, GOLDHI);
          flame(g, x, fy, hh, lean); g.fillStyle = fg; g.fill(); unlit(g);
          flame(g, x, fy - 0.6, hh * 0.5, lean * 0.6); g.fillStyle = 'rgba(255,252,238,0.9)'; g.fill(); }
        /* their nerve */
        const bx = x0 + 16, bw = w - 32, by = top + h - 8.5;
        g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = 'rgba(0,0,0,0.6)'; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw, by); g.stroke();
        g.lineWidth = 1; g.strokeStyle = rgba(GOLD, 0.2); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw, by); g.stroke();
        if (k > 0.01) { const ex = bx + bw * k, lg = g.createLinearGradient(bx, 0, ex, 0), col = low ? RED : GOLD; lg.addColorStop(0, rgba(col, 0.55)); lg.addColorStop(1, low ? '#FFC9C0' : GOLDHI);
          lit(g, col, low ? 6 + 8 * pulse : 7); g.lineWidth = 3; g.strokeStyle = lg; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, by); g.stroke();
          g.fillStyle = low ? '#FFE1DB' : '#FFFBEA'; g.beginPath(); g.arc(ex, by, 2.3, 0, TAU); g.fill(); }
        g.restore(); return h;
      }

      /* ---- HIS BREATH: five beads of gold on an arc over the EYES DOWN button (hx, hy its middle, hr its radius). `n`
         how many he has; `part` how far the next one has come back (0 to 1) while his eyes are down */
      function breath(g, hx, hy, hr, o) {
        const of = o.of || 5, n = o.n | 0, t = o.t || 0, R = hr + 19, a0 = -150 * Math.PI / 180, a1 = -30 * Math.PI / 180;
        g.save(); g.lineCap = 'round';
        g.strokeStyle = rgba(GOLD, 0.22); g.lineWidth = 1; ring(g, hx, hy, R, a0 - 0.12, a1 + 0.12);
        for (let i = 0; i < of; i++) { const a = a0 + (a1 - a0) * i / (of - 1), x = hx + Math.cos(a) * R, y = hy + Math.sin(a) * R, on = i < n, r = 6.6;
          if (on) { lit(g, GOLD, 11); const rg = g.createRadialGradient(x - 1.6, y - 1.9, 0.5, x, y, r); rg.addColorStop(0, '#FFFDF2'); rg.addColorStop(0.45, GOLD); rg.addColorStop(1, '#B9812F');
            g.fillStyle = rg; g.beginPath(); g.arc(x, y, r * (1 + 0.04 * Math.sin(t * 3 + i)), 0, TAU); g.fill(); unlit(g); }
          else { g.fillStyle = 'rgba(10,9,7,0.7)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = rgba(GOLD, 0.38); g.lineWidth = 1.2; g.stroke();
            if (i === n && o.part > 0.02) { lit(g, GOLD, 6); g.strokeStyle = GOLDHI; g.lineWidth = 2.2; ring(g, x, y, r - 1.4, -Math.PI / 2, -Math.PI / 2 + TAU * c01(o.part)); unlit(g); } } }
        g.restore();
      }

      /* ---- SOMETHING COMING THAT IS NOT IN HIS SIGHT: two chevrons at the screen's edge, pointing the way to turn */
      function edge(g, x, y, ang, o) {
        const t = o.t || 0, col = o.red ? RED : AMBER, ph = (t * (o.red ? 2.6 : 1.5)) % 1;
        g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; g.lineJoin = 'round';
        for (let i = 0; i < 2; i++) { const dx = -i * 9 + ph * 5, al = (i ? 0.45 : 1) * (0.55 + 0.45 * (1 - ph));
          g.globalAlpha = al; lit(g, col, 10); g.strokeStyle = col; g.lineWidth = 3.2; g.beginPath(); g.moveTo(dx - 6, -9); g.lineTo(dx + 3, 0); g.lineTo(dx - 6, 9); g.stroke(); }
        g.restore();
      }

      /* ---- THE CHANT GATHERING: a small ring at the screen's foot filling with gold, a flame growing in it */
      function chant(g, x, y, r, k, t, label) {
        g.save(); k = c01(k);
        if (label) caps(g, label, x, y + r + 10, 9, 2.2, GOLD, 0.55 + 0.4 * k);
        lit(g, 'rgba(0,0,0,0.5)', 8); g.fillStyle = 'rgba(12,10,7,0.72)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); unlit(g);
        g.strokeStyle = rgba(GOLD, 0.28); g.lineWidth = 1; ring(g, x, y, r, 0, TAU);
        g.lineCap = 'round'; lit(g, GOLD, 8); g.strokeStyle = GOLDHI; g.lineWidth = 3; ring(g, x, y, r - 3, -Math.PI / 2, -Math.PI / 2 + TAU * k); unlit(g);
        const hh = r * (0.55 + 0.55 * k) * (1 + 0.05 * Math.sin((t || 0) * 11)); lit(g, AMBER, 6);
        const fg = g.createLinearGradient(0, y + r * 0.5 - hh, 0, y + r * 0.5); fg.addColorStop(0, rgba(AMBER, 0.5 + 0.45 * k)); fg.addColorStop(1, rgba(GOLDHI, 0.55 + 0.45 * k));
        flame(g, x, y + r * 0.5, hh, 0.04 * Math.sin((t || 0) * 6)); g.fillStyle = fg; g.fill();
        g.restore();
      }

      /* ---- THE TREE LOOKS: its regard comes down from the top of his sight: a pale wash and rings opening from above
         (`st` 'warn' with `u` how far open; 'held' while his eyes are down under it; 'seen' when it has him) */
      function look(g, W, H, o) {
        const u = c01(o.u), st = o.st, cx = W / 2, cy = -H * 0.08, R1 = H * 0.6, seen = st === 'seen', col = seen ? RED : '#F4F7FB';
        g.save();
        const wash = g.createLinearGradient(0, 0, 0, H * 0.62), wa = seen ? 0.34 * (1 - u) : st === 'held' ? 0.2 * (1 - u * 0.6) : 0.05 + 0.2 * u;
        wash.addColorStop(0, rgba(col, wa)); wash.addColorStop(1, rgba(col, 0)); g.fillStyle = wash; g.fillRect(0, 0, W, H * 0.62);
        g.lineCap = 'round';
        if (st === 'warn') { const r = H * 0.1 + (R1 - H * 0.1) * u;
          g.strokeStyle = rgba(col, 0.3); g.lineWidth = 1.2; ring(g, cx, cy, R1, 0, Math.PI);
          for (let i = 0; i < 3; i++) { const rr = r - i * 16; if (rr < 8) continue; g.globalAlpha = (1 - i * 0.33) * (0.5 + 0.5 * u); lit(g, col, 12); g.strokeStyle = col; g.lineWidth = Math.max(1, 5 + 3 * u - i * 2.2); ring(g, cx, cy, rr, 0, Math.PI); }
        } else { g.globalAlpha = (seen ? 0.95 : 0.9) * (1 - u); lit(g, col, 16); g.strokeStyle = col; g.lineWidth = seen ? 9 : 7; ring(g, cx, cy, R1, 0, Math.PI); }
        g.restore();
      }
      return { reticle, nine, breath, edge, chant, look, GOLD, AMBER, RED, PALE };
    })();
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
    /* ================================================================ THE GAME'S VOICES (the plan's 9.3.8b; Chad's R35, 15 Dec
       2026: "There must be a lot of voicelines, player self narrating what he think or saw or experienced himself, shock,
       all kinds of emotions, reactions, etc, and devotees should also have many voicelines too. To make this whole game
       feel alive"). THE GAME TALKS THE WHOLE WAY: what he says to himself at each thing he sees, at each one sent back, at
       each one that reaches him; what he tells the nine; what each of the nine calls out as something comes, and says in
       their own fear; Ryan under the tree. Every line is a row of the script (masters/v32.0/script/lines.json: `pool` the
       state that draws it), so its words have one copy and its take is a voice line like any other.

       THE RULES (each one the plan's):
       · ONE VOICE AT A TIME (v5.30): a line starts only when nobody is speaking.
       · A WARNING THAT ARRIVES LATE IS A LIE: a line with no `wait` is said now or not at all; one that may wait says how
         long, and is dropped after that.
       · WHAT MUST BE HEARD NOW (pri 3: the tree looks, one of the nine stops) cuts a lower line short (the engine's own
         ramp, 60 ms: cutLine), never another line as urgent.
       · NEVER THE SAME LINE TWICE inside its pool's length (a shuffled bag, drawn empty before it is filled again), never
         the same one of the nine twice running, never one who has stopped walking.
       · HE IS NOT A COMMENTATOR: each kind of remark has its own rest (VO_COOL), and when nothing has been said for a few
         seconds somebody says something (his word to the nine; a devotee's fear, more of it as their nerve falls).
       A stream of its own for every draw (v6.15): nothing of the game's stream is spent on a voice. */
    const VO = { bag: {}, lastOf: {}, cool: {}, wait: [], pri: 0, lastWho: '', lastSaid: -9, gap: 3.5, seen: new Set(), lowS: 0, lowN: false, ryanAt: 0, nineAt: 0, rnd: 4177, on: false, n: 0, log: [], zvAt: -99, busyTill: 0 };
    /* (each pool's rest, seconds of the game's clock. Build 59's tree fight, 57 s, read by tools/probes/e5c4said.py: the
       tree looked ten times and the look pool's three lines were said ten times; "One got past me" (a pool of one) three
       times. A look or a strand's pull still has its own sound and its own word on the screen when he says nothing) */
    const VO_COOL = { tell: 7, clear: 4.5, perfect: 5, down: 7, nine: 8, fear: 6, nobreath: 8, snap: 6, tight: 9, through: 16, hit: 3, look: 12, cryNine: 4 };
    /* (who has stopped, by the script's two letters, in the order the game stops them: NINE54) */
    const VO_STOP = ['ml', 'bn', 'rs', 'js'], VO_CAP = { ml: 'Ml', bn: 'Bn', rs: 'Rs' };
    const VO_SEE = { pocong: 'seePocong', soldier: 'seeSoldier', pontianak: 'seePonti', redlady: 'seeLady' };
    const voRnd = () => ((VO.rnd = (VO.rnd * 9301 + 49297) % 233280) / 233280);
    function voReset(keepSeen) {
      VO.bag = {}; VO.lastOf = {}; VO.cool = {}; VO.wait.length = 0; VO.pri = 0; VO.lastWho = ''; VO.lastSaid = -9; VO.gap = 3.5; VO.zvAt = -99; VO.busyTill = 0; VO.lowS = 0; VO.lowN = false; VO.ryanAt = 0; VO.nineAt = 0; VO.on = true;
      if (!keepSeen) VO.seen.clear();
    }
    function voStop() { VO.wait.length = 0; VO.on = false; }
    const voStopped = (who) => { const i = VO_STOP.indexOf(who); return i >= 0 && i < RG.broken; };
    /* one of a pool: the next of its shuffled bag whose speaker may speak now (his own lines always may) */
    function voPick(pool) {
      const P = POOLS[pool]; if (!P || !P.length) return null;
      let b = VO.bag[pool];
      if (!b || !b.length) { b = P.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(voRnd() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; }
        if (b.length > 1 && b[b.length - 1] === VO.lastOf[pool]) { const t = b[0]; b[0] = b[b.length - 1]; b[b.length - 1] = t; }
        VO.bag[pool] = b; }
      const ok = (k, strict) => { const w = LINES[k][0]; return w === 'zv' || w === 'ry' || (!voStopped(w) && (!strict || w !== VO.lastWho)); };
      let at = -1;
      for (let i = b.length - 1; i >= 0 && at < 0; i--) if (ok(b[i], true)) at = i;
      for (let i = b.length - 1; i >= 0 && at < 0; i--) if (ok(b[i], false)) at = i;
      if (at < 0) return null;
      const k = b.splice(at, 1)[0]; VO.lastOf[pool] = k; return k;
    }
    /* BUSY ON BOTH CLOCKS: the voice's own (the chapter's, as every line's window) AND the game's. The game's clock is the
       rails', a tenth of a second a drawn frame at most: on a phone that falls under ten frames a second (and on this
       box, about one) the game runs slower than the voices do, and a player busy only on the voice's clock crowded three
       lines into the game's second where a fast phone says one (build 59's tree fight: 39 lines in 57 s of the game,
       where a phone would have said about thirteen). A line holds the game's clock for its own length too */
    const voBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0 || RG.t < VO.busyTill;
    function voStart(key, pri) {
      const who = LINES[key][0], f = SPEAKER[who], P = f ? f() : null, pan = P && P.group && !P.hidden ? panTo(P.group.position.x, P.group.position.z) : 0;
      if (!sayLine(key, 1, null, pan)) return false;
      VO.pri = pri; if (who !== 'zv') VO.lastWho = who; else VO.zvAt = RG.t; VO.lastSaid = RG.t; VO.gap = 3.0 + voRnd() * 2.4; VO.busyTill = RG.t + (SECS[key] || 2.5) + 0.25;
      voLog(key);
      return true;
    }
    /* WHAT WAS SAID AND WHEN, for a probe: [the game's clock, the key, the chapter's clock]. The game's clock slows in its
       slow motion while a voice plays on at its own pace: lengths and gaps are measured on the chapter's (dayClock.t) */
    function voLog(key) { VO.n++; VO.log.push([+RG.t.toFixed(2), key, +dayClock.t.toFixed(2)]); if (VO.log.length > 600) VO.log.shift(); }
    /* A REMARK OF HIS (pri 1, a pool all his) WAITS until his last line began a few seconds ago (his share: build 59's tree
       fight was 37 of his lines in 57 s against one of the nine's and one of Ryan's). Seconds of the game's clock */
    const ZV_BUDGET = () => (RG.boss ? 5.5 : 3.0);
    const voHis = (pool) => !!POOLS[pool] && POOLS[pool].every(k => LINES[k] && LINES[k][0] === 'zv');
    /* SAY ONE OF A POOL. `pri` 1 a remark, 2 something he should hear, 3 what must be heard now; `wait` the seconds it
       may wait for a gap (none: now or not at all); `cool` the rest it shares (its pool's own unless named) */
    function voSay(pool, o = {}) {
      if (!VO.on || !RG.on || RG.failed || RG.ended || !POOLS[pool]) return false;
      const pri = o.pri || 1, ck = o.cool || pool, cool = VO_COOL[ck];
      if (cool && VO.cool[ck] != null && RG.t - VO.cool[ck] < cool) return false;
      if (pri < 2 && voHis(pool) && RG.t - VO.zvAt < ZV_BUDGET()) return false;
      if (voBusy()) {
        /* (a line with no take yet has nothing to ramp down: its window is let go and its words taken off) */
        if (pri >= 3 && VO.pri < 3 && !lineQ.length && !speak.pending) { VO.busyTill = RG.t; const live = dayClock.t < speak.voiceTo; if (!cutLine(null)) { speak.voiceTo = dayClock.t; speak.until = dayClock.t; } if (live) { voLog('-cut'); VO.n--; } if (kit && kit.captions) kit.captions(null); }
        else { if (o.wait > 0 && VO.wait.length < 3) VO.wait.push({ pool, o: Object.assign({}, o, { wait: 0 }), pri, till: RG.t + o.wait }); return false; }
      }
      const key = voPick(pool); if (!key) return false;
      if (!voStart(key, pri)) return false;
      if (cool) VO.cool[ck] = RG.t;
      return true;
    }
    /* what follows a line (one of the nine stops, then his word to them by name): kept in order, each with its own limit */
    function voThen(pool, o = {}) { if (!VO.on || !POOLS[pool] || VO.wait.length >= 3) return; VO.wait.push({ pool, o: Object.assign({}, o, { wait: 0 }), pri: o.pri || 2, till: RG.t + (o.wait || 5), after: true }); }
    /* SOMETHING COMES (an entrance is fired): one of the nine calls it out, if one of them has words for it */
    function voWarn(name) {
      if (name === 'fake') { voSay(voRnd() < 0.5 ? 'w_fake' : 'fake', { pri: 2, cool: 'warn' }); return; }
      if (POOLS['w_' + name]) voSay('w_' + name, { pri: 2, wait: 0.5, cool: 'warn' });
    }
    /* THE FIRST TIME HE SEES EACH KIND, a second after it shows: what it is, as he knows it */
    function voSee(kind) { const pool = VO_SEE[kind]; if (!pool || VO.seen.has(kind) || !VO.on) return; VO.seen.add(kind); rgAt(1.5, () => voSay(pool, { pri: 2, wait: 3.5 })); }
    /* ONE OF THE NINE STOPS (their own words first, then his, by name), AND WALKS AGAIN */
    function voBroke(i) { const c = VO_CAP[VO_STOP[i]]; if (!c) return; voSay('stopped' + c, { pri: 3 }); voThen('stop' + c, { pri: 3, wait: 6 }); }
    function voFreed(i) { const c = VO_CAP[VO_STOP[i]]; if (!c) return; voThen('freed' + c, { pri: 2, wait: 6 }); voThen('back', { pri: 2, wait: 9 }); }
    /* A CRY LANDS ON THE FRAME ITS CAUSE DOES (v13.0; Chad's R41 of episode 5 chapter 3: "Same for every hit the player gets,
       but maybe more like an ughh sound"): never queued behind a line, never a caption. His own line still speaking is
       knocked out of him (cutLine: the engine's 60 ms ramp), the cry is played at once as a sound, and the line window is
       held for its length, so what he says of the hit comes after it. A cry with no take yet is nothing at all (a
       caption reading "Ugh!" is worse than silence under the hit's own sound). */
    function voGrunt(pool) {
      if (!VO.on || !RG.on || RG.failed || RG.ended || !POOLS[pool]) return false;
      const key = voPick(pool); if (!key) return false;
      /* (15 Dec 2026, build 61's runs: a cry laid over one of the nine's lines twice; a hit takes down whoever is speaking, as
         everyone turns to it, and the cut is logged whether or not a sound was playing, so a muted probe reads it too) */
      { const live = dayClock.t < speak.voiceTo; if (!cutLine(null) && live) { speak.voiceTo = dayClock.t; speak.until = dayClock.t; } if (live) { voLog('-cut'); VO.n--; VO.busyTill = RG.t; if (kit && kit.captions) kit.captions(null); } }
      if (!VOICED.has(key)) return false;
      if (worldSfx && !(soundOff && soundOff())) worldSfx(key, 1, 1, 0);
      speak.voiceTo = Math.max(speak.voiceTo, dayClock.t + (SECS[key] || 1.0)); speak.until = Math.max(speak.until, speak.voiceTo + 0.15); heard.add(key); VO.busyTill = Math.max(VO.busyTill, RG.t + (SECS[key] || 1.0) + 0.15);
      VO.pri = 3; VO.lastSaid = RG.t; voLog(key);
      return true;
    }
    /* HE GOES DOWN (the game lost; his R41 there: "When the player faints, as he faints there should maybe be a groaning
       voice from the player"): whatever is being said goes down with him (the engine's own law at a faint, v6.6) and his
       groan begins on that frame, under the engine's faint. Called after voStop(), so it asks nothing of the player */
    function voFaint() {
      const P = POOLS.faint; if (!P || !P.length) return false;
      const key = P[Math.floor(voRnd() * P.length) % P.length];
      cutLine(null);
      if (!VOICED.has(key) || !worldSfx || (soundOff && soundOff())) return false;
      worldSfx(key, 1, 1, 0); heard.add(key); voLog(key);
      return true;
    }
    /* EVERY FRAME OF THE GAME: what was waiting for a gap; his Sanity and their nerve, said once as each falls; and, when
       nobody has spoken for a few seconds, somebody does */
    function voTick() {
      if (!VO.on || !RG.on || RG.failed || RG.ended) return;
      while (VO.wait.length && RG.t > VO.wait[0].till) VO.wait.shift();
      if (VO.wait.length && !voBusy()) { const q = VO.wait.shift(); voSay(q.pool, q.o); return; }
      const san = kit && kit.stat ? kit.stat('sanity') : 100;
      if (Number.isFinite(san)) { const lv = san < 20 ? 2 : san < 38 ? 1 : 0; if (lv > VO.lowS) { VO.lowS = lv; voSay('lowS', { pri: 2, wait: 3 }); } else if (san > 55) VO.lowS = 0; }
      if (!RG.boss) { if (RG.nerve < 0.3 && !VO.lowN && RG.stg > 0) { VO.lowN = true; voSay('lowN', { pri: 2, wait: 3 }); } else if (RG.nerve > 0.6) VO.lowN = false; }
      if (voBusy() || RG.look) return;
      /* (15 Dec 2026, build 61's tree fight: 3 of the nine's lines in 56 s against 17 of his: under the tree they call after a
         second and a half of quiet, not after his own gap of three to five; Ryan's far, calm voice when its time is due) */
      if (RG.boss && RG.t - VO.lastSaid > 1.5) {
        if (RG.t >= VO.ryanAt && VO.ryanAt <= VO.nineAt) { VO.ryanAt = RG.t + 8 + voRnd() * 4; if (voSay('ryanHeld', { pri: 1 })) return; }
        if (RG.t >= VO.nineAt) { VO.nineAt = RG.t + 4 + voRnd() * 2.5; if (voSay('treeNine', { pri: 1 })) return; }
      }
      if (RG.t - VO.lastSaid < VO.gap) return;
      if (RG.boss) {
        /* under the tree: Ryan, far away and calm; the nine behind him, calling */
        /* (the nine first, every 4 to 6.5 s: build 59's fight gave them one line in 57 s, his lines filling every gap) */
        /* (their calls are made above, after a short quiet; his own remarks there are his pools' alone) */
        return;
      }
      if (RG.downK > 0.5) { voSay('down', { pri: 1 }); return; }
      if (RG.ghosts.some(G => ghRing(G) > 0)) return;                          // (while something is landing only what it asks for is said)
      const fear = RG.stg === 0 ? 0 : Math.max(0.2, Math.min(0.85, 0.2 + (1 - RG.nerve) * 0.9));
      if (voRnd() < fear) { if (!voSay('fear', { pri: 1 })) voSay('nine', { pri: 1 }); } else if (!voSay('nine', { pri: 1 })) voSay('fear', { pri: 1 });
    }
    /* ================================================================ THE FRAME, AND THE STAGE HANDED TO THE ENGINE
       (masters/v32.0/parts/d_play.js; from episode 5 chapter 3's) */
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;

    /* the decision's anchor (the engine's pile): where Ryan has stopped, the question opened as THE TURN's film ends
       (c_play.js turnBegin), never by walking up to it; the pile is live only while the question stands, so a decision
       stepped back from is opened again there (a press on Ryan) */
    const INTERACT_R = 12;
    const PILE_POS = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'turn';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, PILE_POS.y + 1.5, PILE_POS.z).project(camera); }
    function pileInView() { if (!pileLive()) return false; const n = pileScreen(); return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1; }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() { if (!pileLive() || getState() !== 'play') return false; openDecision(); return true; }

    /* THE FRAME (episode 4's): the chapter's clock runs in play only; a voice plays on under a panel while the clock
       stands still, so its booking comes forward by the time the panel was up, as far as the voice's own end (e3c3's
       v21.21 law); the saved phase is applied on the first frame of play, never before (v9.3) */
    function updateNotes(dt, t) {
      const st = getState();
      const now = wallNow(), raw = lastWall0 ? Math.max(0, now - lastWall0) : 0, wdt = Math.min(0.25, raw); lastWall0 = now;
      wallClock.t += wdt;
      worldFrame(wdt, st);                                     // (the world's hook: its people and their levels)
      fxTick(wdt, st);                                         // (the play's drawn things: c_play.js)
      if (st !== 'play') { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
      if (pausedAt) { const away = Math.max(0, now - pausedAt); pausedAt = 0;
        if (speak.voiceTo > dayClock.t) { const cut = Math.min(away, speak.voiceTo - dayClock.t); speak.until -= cut; speak.voiceTo -= cut; } }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      runTodo(); runSpeak(); runQueue();
      storyTick(Math.min(0.25, wdt));
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    function snap() { return { phase, story: storySnap() }; }
    function restore() {}
    /* A SAME-CHAPTER REPLAY never runs build() again: everything a run changes is put back here (v8.1) */
    function reset() {
      phase = null; booted = false; dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      dayClock.t = 0; wallClock.t = 0; lastWall0 = 0; lastWall = 0; pausedAt = 0;
      storyReset(); worldReset();
    }

    /* what he cannot walk through: every solid of the place, a column from the floor (v5.03) */
    var BX54 = null;   // (each solid's box in the list the engine reads: var, so an earlier part may ask before this one has run)
    function blockers() {
      const out = []; BX54 = new Map();
      /* (a solid taken off the floor before this list is made, put below it at -5 (the nine's own, until each stands), is
         no column: read as one it stood 1.4 m tall where it had been: episode 5 chapter 3's build 9) */
      for (const s of solids) { s.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(s);
        if (bb.max.y < 0) bb.makeEmpty(); else { bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }
        out.push(bb); BX54.set(s, bb); }
      /* THE ROAD'S EDGES (b_world.js edgeCols): each a column of its own, square to the world, a row of them along the curve */
      for (const [x, z, h] of edgeCols) out.push(new THREE.Box3(new THREE.Vector3(x - h, 0, z - h), new THREE.Vector3(x + h, 2.2, z + h)));
      return out;
    }
    /* A SOLID TAKEN OFF THE FLOOR OR PUT BACK after the build (each of the nine's own, as it walks): its box in the engine's
       list changed in place (the engine reads the list itself, never a copy: main.js BLOCKERS); `gone` empties it (no point is
       in an empty box, and the engine passes empty ones by) */
    function reblock(s, gone) { const bb = BX54 && BX54.get(s); if (!bb) return;
      if (gone) { bb.makeEmpty(); return; }
      s.updateWorldMatrix(true, false); bb.setFromObject(s); if (bb.max.y < 0) { bb.makeEmpty(); return; } bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }

    function dispose() {
      alive = false;
      /* (R50, F1: the world's hook given back while it is the head) */
      if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR;
      flRestore(true);                                         // (the hands' root as the engine had it, his arms given back: c_play.js R17)
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); if (o.dispose) o.dispose(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) if (m[k] && m[k].dispose) m[k].dispose();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) if (t && t.dispose) t.dispose();
      world.clear();
      S = null;
    }

    worldPhase('in', false);
    return (S = {
      world, noteTex, blockers: blockers(),
      /* true only once every model is unpacked and every body that has landed is set up, so all of it is done under the
         curtain and warmed before the black lifts (episode 4 chapter 4's R51; v14.15) */
      ready: () => worldReady(),
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => worldSkyAt(),
      arrivals: ARRIVALS, keepIn: KEEP, grounds: GROUNDS, groundAt: flatGround, pileVia: PILE_VIA,
      get phase() { return phase; },
      setPhase, applyPhase,
      presets: PRESETS,
      /* (Spirit Vision opened or shut by the player: c_play.js onVision) */
      onVision,
      plan: { RD, RS, XS, WORLD_AT, STATION, SPOT, WORLD, HILLTOP, CROWN, roadAt, roadPos, roadNear, yawIn, yawOut, faceIn, faceOut },
      /* (the body probes' handle: feetscan, jointscan, clipscan, headturn read the cast and every person by it) */
      dbg: { cast, people, clocks: { end: () => END54 }, fn: { rest, take, pose, hold, put, gaze, blow, lookInBranches }, lead, FOL, IN, HV, THREE, rails: rgDbg, ghosts: { soldier: SOLDIERS[0].P, pontianak: PONTI.P, redlady: LADY.P }, road: { trees: ROADTREES, bush: ROADBUSH },
        /* where the lens is and where it looks (a probe's read: the films' framing measured, never guessed) */
        cam: () => { camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements;
          return [e[12], e[13], e[14], -e[8], -e[9], -e[10], camera.fov, camera.aspect].map(v => +v.toFixed(3)); } },
      info: () => ({ phase, mark: mark(), t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, busy: play.busy, decOpen, story: storySnap(), world: WORLD.state() }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      /* (a probe's handle on the script as the chapter holds it) */
      script: { SECS, LINES, SAID, VOICED },
      films: FILMSAPI,
      hotspots: worldHotspots(hotspots),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v32.0/
     parts/y_endings.js: the plan's 11). Their pictures are c_yfilm.js's (stage.films.end). The registration that names scEndA
     to scEndD stays in z_tail.js. Each a whole story (v21.30), none past the next day; in all four they get out, Ryan is
     ill by morning, and he is bathed with holy water and sent to a doctor:
       A  "Don't look. Just walk."                        a word to the boy, and everyone leaves; the walk out; the village;
          the morning at his door, the bowl, the balcony and the water; "I don't know. I didn't look."; the case's last lines
       B  "Stop everyone. Chant over him right here."     he brings Ryan back, and looks up to find the other eight under the
          tree looking up; out fast; Auntie Rose ill too; "I should have got all of you out first."
       C  "Ask him what he sees."                          every word makes them look harder, him too: six tenths of a second;
          two who saw nothing can describe it by the village; a longer bath; "I should not have asked."
       D  "Torches up. Show them it's nothing."            ten beams; "It's not sitting anymore."; they run; four with a fever
          by morning; "I was the one who told ten people to point their lights at it."
     Then the engine's line under the card (zv54A to zv54D: the plan's 10) and the lesson card (DATA.core: the plan's 12).
     EVERY CLOCK is built by tl() from SECS (v5.15): each line in the plan's order, a named moment (@walk, @village, @morning,
     @altar, @balcony, @later, @black) where the place changes. Until a take lands, each line is SHOWN as a caption on its
     provisional length (capAt); once voiced, its literal cue takes the caption's place (v10.2), none past the film's last
     track (v12.3). THE M1 SKELETON: the lines and the places; the music, the sounds and the direction are M7's and M8's */
  /* a line shown where captions go, on its own length (a step: a seek, a skip and a slow phone land on the same words) */
  function capAt(api, t, name) {
    const L = LINES[name]; if (!L) { console.warn('e5c4: no line ' + name); return; }
    api.step(t, () => { const K = api.kit; if (K && K.captions) K.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.3, text: L[2], sub: WHO[L[0]] || '' }]); });
  }
  const END54 = {
    /* (A: he walks back to Ryan (@go, the 4.3 s walk and a breath), says it to his face, and the film WAITS at @hold while
       the player walks him out: c_yfilm.js picEndA) */
    A: (() => { const T = tl(0.8, [['zv54A1', 0.5], ['ry54A1', 0.3], ['@go'], [4.5], ['zv54A2', 0.5], ['@hold'], [0.3], ['ds54A1', 0.8], ['js54A1', 0.3], ['zv54A3', 0.8],
                                   ['@walk'], [1.0], ['zv54A4', 3.0], ['@village'], [0.8], ['ly54A1', 0.3], ['ry54A2', 0.5], ['zv54A5', 1.2],
                                   ['@morning'], [1.6], ['zv54A6', 0.8], ['ly54A2', 0.4], ['zv54A7', 0.3], ['ry54A3', 0.3], ['zv54A8', 1.0],
                                   ['@altar'], [1.4], ['zv54A9', 2.2], ['@balcony'], [3.0], ['ry54A4', 0.5], ['zv54A10', 0.6], ['ry54A5', 0.4], ['zv54A11', 0.7],
                                   ['ry54A6', 0.5], ['zv54A12', 1.4], ['@later'], [1.2], ['ry54A7', 0.3], ['ly54A3', 1.0], ['zv54A13', 0.9], ['zv54A14', 1.0], ['@black']]);
                T.end = T.black + 1.8; return T; })(),
    /* (B: he goes round Ryan (@go), the chant (@chant), the breath (@blow), the ring of the others round them (@ring):
       c_yfilm.js picEndB) */
    B: (() => { const T = tl(0.8, [['zv54B1', 0.4], ['@go'], [4.8], ['@chant'], [2.4], ['@blow'], [1.0], ['ry54B1', 0.5], ['zv54B2', 0.8], ['@ring'], [1.4], ['rs54B1', 0.3], ['ml54B1', 0.2], ['js54B1', 0.5], ['zv54B3', 0.6], ['zv54B4', 0.8],
                                   ['@walk'], [3.6], ['@village'], [0.8], ['rs54B2', 0.4], ['bn54B1', 0.4], ['zv54B5', 1.2],
                                   ['@morning'], [1.6], ['ly54B1', 0.3], ['rs54B3', 0.4], ['zv54B6', 1.0], ['@altar'], [3.4],
                                   ['@balcony'], [1.6], ['ly54B2', 0.5], ['zv54B7', 0.8], ['zv54B8', 1.2], ['@later'], [1.4], ['zv54B9', 0.6], ['zv54B10', 1.0], ['@black']]);
                T.end = T.black + 1.8; return T; })(),
    /* (C: he goes up beside Ryan first (@go); his own eyes rise into the branches at @up: c_yfilm.js picEndC) */
    C: (() => { const T = tl(0.8, [['@go'], [4.2], ['zv54C1', 0.5], ['ry54C1', 0.5], ['js54C1', 0.2], ['ly54C1', 0.3], ['zv54C2', 0.5], ['ry54C2', 0.8], ['@up'], [1.6], ['ry54C3', 0.7],
                                   ['zv54C3', 0.8], ['zv54C4', 0.8], ['@walk'], [3.4], ['@village'], [0.8], ['js54C2', 0.4], ['ml54C1', 0.3], ['rs54C1', 0.7], ['zv54C5', 1.2],
                                   ['@morning'], [1.6], ['ly54C2', 0.5], ['zv54C6', 1.0], ['@altar'], [3.8], ['@balcony'], [2.4], ['zv54C7', 0.6], ['ry54C4', 1.2],
                                   ['@later'], [1.2], ['zv54C8', 0.7], ['zv54C9', 1.0], ['@black']]);
                T.end = T.black + 1.8; return T; })(),
    D: (() => { const T = tl(0.8, [['zv54D1', 0.4], ['@beams'], [1.6], ['js54D1', 0.3], ['bn54D1', 0.6], ['ry54D1', 0.9], ['ry54D2', 0.5], ['rs54D1', 0.2], ['zv54D2', 0.4],
                                   ['@walk'], [1.0], ['js54D2', 0.6], ['zv54D3', 1.2], ['@village'], [1.2], ['ly54D1', 0.6], ['zv54D4', 0.5], ['ly54D2', 1.4],
                                   ['@morning'], [2.4], ['zv54D5', 0.8], ['zv54D6', 1.0], ['@altar'], [3.0], ['@balcony'], [2.0], ['ry54D3', 0.6], ['zv54D7', 1.4],
                                   ['@later'], [1.0], ['zv54D8', 0.7], ['zv54D9', 1.0], ['@black']]);
                T.end = T.black + 1.8; return T; })()
  };
  const END_LINES = { A: SAID.endA, B: SAID.endB, C: SAID.endC, D: SAID.endD };
  function endBegin(k, api, s) { const F = api.stage.films.end(k, END54[k]); F.begin(api, s); return F; }
  function endScene(k) {
    return function (c, s, api) {
      const { tr, step, fade, rawK } = api, T = END54[k]; let F = null;
      step(0, () => { F = endBegin(k, api, s); });
      tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
      fade(0, 0.6, 1, 0);
      /* (A's walk out is played: the film's clock waits at @hold until it is walked, c_yfilm.js picEndA) */
      if (k === 'A' && T.hold != null) { const WA = api.stage.films.walkA; api.eventWait(T.hold, WA.opts(), (r) => WA.done(r)); }
      /* (B's sounds: the chant coming back under him, his breath, the hair drawn up off Ryan, the cold as their faces tip up) */
      /* (C's: a limb creaks as his eyes rise; the heavy fall as he pulls them down; the picture pressed in from its edges, and let
         go as they walk) */
      /* (D's: its tone as Ryan says it is no longer sitting; the group's cry with her scream; the panic's sting; Uncle Benny
         going down on the road ahead) */
      if (k === 'D') { api.sfx(T.ry54D2 + 0.3, 'u54far', 0.8); api.sfx(T.rs54D1 + 0.1, 'u54cry', 0.9); api.sfx(T.rs54D1 + 0.3, 'u54msting', 0.8); api.sfx(T.js54D2 - 0.9, 'u54pocland', 0.7); }
      if (k === 'C') { api.sfx(T.up + 0.45, 'u54creak', 0.75); api.sfx(T.up + 1.0, 'u54seen', 0.8); api.sfx(T.ry54C3, 'u54cold', 0.6);
        api.step(T.up + 1.0, () => { const K = api.kit; if (K && K.press) K.press(0.5, { secs: 0.35, cine: true }); });
        api.step(T.walk, () => { const K = api.kit; if (K && K.press) K.press(0, { secs: 1.2 }); }); }
      if (k === 'B') { api.sfx(T.chant, 'u54mchantup', 0.85); api.sfx(T.blow, 'u54blow', 0.95); api.sfx(T.blow + 0.35, 'u54hair', 0.8); api.sfx(T.ring + 0.7, 'u54cold', 0.55); }
      for (const n of END_LINES[k]) { if (T[n] == null) { console.warn('e5c4: ending ' + k + ' has no time for ' + n); continue; } capAt(api, T[n], n); }
      /* (each voiced line's take on its own start: the literal cues the assembler writes, CUE) */
      { const sfx = api.sfx;
        if (k === 'A') {
        } else if (k === 'B') {
        } else if (k === 'C') {
        } else {
        } }
      /* (the night's end and the morning's start pass through a second of black, the birds already under it: the plan's 11) */
      fade(T.morning - 0.7, T.morning, 0, 1); fade(T.morning, T.morning + 1.0, 1, 0);
      fade(T.black, T.end - 0.2, 0, 1);
      step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); if (F) F.end(); });
      c.keepFade = true; c.endFade = 1;
    };
  }
  const scEndA = endScene('A'), scEndB = endScene('B'), scEndC = endScene('C'), scEndD = endScene('D');
  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v32.0/parts/z_tail.js:
     the plan's 8 and 13): the opening, the fence and the turn; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Until a take lands each line is SHOWN as a caption (y_endings.js capAt); once voiced, its literal cue (v10.2).
     THE M1 SKELETON: the lines and their order; the music, the sounds and the direction are M7's and M8's */

  /* F0 · AFTER DINNER (the plan's 8): black, the hawker centre's noise under it; the picture comes up on his eyes; one long
     take round the ring; his eyes turn from the light to the road; the title card; then the night */
  const OP54 = (() => {
    const T = tl(1.2, [['zv54o1', 1.0], ['bn54o1', 0.3], ['rs54o1', 0.5], ['ly54o1', 0.3], ['ry54o1', 0.5], ['ly54o2', 0.4], ['zv54o2', 0.8],
                       ['js54o1', 0.3], ['ml54o1', 0.3], ['js54o2', 0.4], ['ds54o1', 0.3], ['js54o3', 0.4], ['ly54o3', 0.4], ['js54o4', 1.2],
                       ['zv54o3', 0.6], ['zv54o4', 0.6], ['ds54o2', 0.8], ['@turn'], ['ly54o4', 0.4], ['ry54o2', 0.8], ['@road'], [2.4], ['@black']]);
    T.end = T.black + 1.4;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = OP54, F = stage.films.films.open(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0.4, 2.2, 1, 0);                                               // (black, the hawker centre's noise, then the picture on his eyes)
    for (const n of SAID.open) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
        if (T.zv54o1 != null) sfx(T.zv54o1, 'zv54o1', 1);
        if (T.bn54o1 != null) sfx(T.bn54o1, 'bn54o1', 1);
        if (T.rs54o1 != null) sfx(T.rs54o1, 'rs54o1', 1);
        if (T.ly54o1 != null) sfx(T.ly54o1, 'ly54o1', 1);
        if (T.ry54o1 != null) sfx(T.ry54o1, 'ry54o1', 1);
        if (T.ly54o2 != null) sfx(T.ly54o2, 'ly54o2', 1);
        if (T.zv54o2 != null) sfx(T.zv54o2, 'zv54o2', 1);
        if (T.js54o1 != null) sfx(T.js54o1, 'js54o1', 1);
        if (T.ml54o1 != null) sfx(T.ml54o1, 'ml54o1', 1);
        if (T.js54o2 != null) sfx(T.js54o2, 'js54o2', 1);
        if (T.ds54o1 != null) sfx(T.ds54o1, 'ds54o1', 1);
        if (T.js54o3 != null) sfx(T.js54o3, 'js54o3', 1);
        if (T.ly54o3 != null) sfx(T.ly54o3, 'ly54o3', 1);
        if (T.js54o4 != null) sfx(T.js54o4, 'js54o4', 1);
        if (T.zv54o3 != null) sfx(T.zv54o3, 'zv54o3', 1);
        if (T.zv54o4 != null) sfx(T.zv54o4, 'zv54o4', 1);
        if (T.ds54o2 != null) sfx(T.ds54o2, 'ds54o2', 1);
        if (T.ly54o4 != null) sfx(T.ly54o4, 'ly54o4', 1);
        if (T.ry54o2 != null) sfx(T.ry54o2, 'ry54o2', 1);
    }
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
    c.keepFade = true; c.endFade = 1;
  }

  /* F1 · THE FENCE (the plan's 8): from play, as he reaches the hill's foot: the stair by his torch, the fence at its top,
     the wall; round to the group; their lines; "We go back the same way. Stay together."; play takes it at the stair's
     foot, turned back toward the village */
  const FN54 = (() => {
    const T = tl(0.4, [['@stair'], [1.6], ['@top'], [2.4], ['@wall'], [2.2], ['@group'], [0.8], ['js54f1', 0.4], ['rs54f1', 0.4], ['bn54f1', 0.5], ['ml54f1', 0.4],
                       ['zv54f1', 0.6], ['js54f2', 0.3], ['ly54f1', 0.3], ['zv54f2', 0.8], ['zv54f3', 0.8], ['js54f3', 0.3], ['ds54f1', 0.5], ['zv54f4', 0.8], ['@stop']]);
    /* (the plan's order: Jason, Auntie Rose, Uncle Benny, Mei Ling, his "We stop here", Jason's call, Auntie Lily, his answer,
       his thought, Jason, Desmond, his last line) */
    T.end = T.stop + 0.3;
    return T;
  })();
  function filmFence(c, s, api) {
    const { tr, step, rawK, stage } = api, T = FN54, F = stage.films.films.fence(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.fence) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
        if (T.js54f1 != null) sfx(T.js54f1, 'js54f1', 1);
        if (T.rs54f1 != null) sfx(T.rs54f1, 'rs54f1', 1);
        if (T.bn54f1 != null) sfx(T.bn54f1, 'bn54f1', 1);
        if (T.ml54f1 != null) sfx(T.ml54f1, 'ml54f1', 1);
        if (T.zv54f1 != null) sfx(T.zv54f1, 'zv54f1', 1);
        if (T.js54f2 != null) sfx(T.js54f2, 'js54f2', 1);
        if (T.ly54f1 != null) sfx(T.ly54f1, 'ly54f1', 1);
        if (T.zv54f2 != null) sfx(T.zv54f2, 'zv54f2', 1);
        if (T.zv54f3 != null) sfx(T.zv54f3, 'zv54f3', 1);
        if (T.js54f3 != null) sfx(T.js54f3, 'js54f3', 1);
        if (T.ds54f1 != null) sfx(T.ds54f1, 'ds54f1', 1);
        if (T.zv54f4 != null) sfx(T.zv54f4, 'zv54f4', 1);
    }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F2 · THE TURN (the plan's 8): from play, not skippable the first time (c_zgame.js, the road's end: kit.film's noSkip): his eyes
     turn back down the path; Ryan at the lamp's edge, his face lifted; his line; the one cut, from above; back to his eyes;
     his thought; the question opens (c_play.js turnBegin) */
  const TN54 = (() => {
    const T = tl(0.3, [['@look'], [2.2], ['ry54t1', 1.2], ['@above'], [3.0], ['@back'], [0.6], ['zv54t1', 0.8], ['@stop']]);
    T.end = T.stop + 0.3;
    return T;
  })();
  function filmTurn(c, s, api) {
    const { tr, step, rawK, stage } = api, T = TN54, F = stage.films.films.turn(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.turn) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
        if (T.ry54t1 != null) sfx(T.ry54t1, 'ry54t1', 1);
        if (T.zv54t1 != null) sfx(T.zv54t1, 'zv54t1', 1);
    }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c4 = Object.assign(DATA, {
    build,
    intro,
    films: { fence: filmFence, turn: filmTurn },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
