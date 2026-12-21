/* Episode 5 · Chapter 5 · "The Mirror That Wouldn't Stop Banging"
   ---------------------------------------------------------------------------
   THE LAST CHAPTER OF CASE FILE 5, "The Signal And The Translator", AND OF SEASON 1: S1·20, case eight. A trip to Thailand
   with a friend; the hotel gives them two rooms side by side; in his room, banging inside the wall, near the mirror; her
   knock ("Are you pranking me? Were you knocking on my door?"); in her room, one side of her mirror shaking with neither of
   them near it; the familiar feeling; a connection that takes his body while he can still see and hear; an exchange,
   words in his mouth that are not his, then a pause, then an answer again; the quiet; one strong instinct: change the
   room. "Not every encounter needs to be fought."

   THIS FILE IS GENERATED (masters/v33.0/assemble.py, from masters/v33.0/parts/*.js and the script,
   masters/v33.0/script/lines.json): edit the parts and the script and assemble again, never this file.
   docs/V33.0-E5C5-PLAN.md is the design (its 0 Chad's words, the contract; its 4 the creative direction; its 5 the
   storytelling direction; its 8 the story beat by beat and every line; its 9 THE NIGHT, the game; its 10 the decision;
   its 11 the four endings; its 12 the lesson card; its 13 the films; its 14 the sound); docs/V33.0-E5C5-BUILD.md is where
   the build stands (read it first).

   CHAD'S DIRECTION (17 Dec 2026, the plan's R3 and R6): "Build all as written", shown to him once, whole; the night
   played as a horror drama in the style of Until Dawn: choices with a moth, quick moments, DON'T MOVE, HOLD YOUR BREATH,
   glimpses; no game over.

   THE THREE LAWS (the plan's 4.2; every scene, shot, sound and rule of play obeys them):
     1 NOTHING IS FOUGHT. There is no way to fight anywhere in the chapter; the hardest thing asked of the player is to
       hold still. What is in the wall is the being of that room, with its own reason for being there, never an enemy.
     2 EVERYTHING COMES IN PAIRS. Two rooms, two mirrors back to back, two friends; a blow and its answer; a word and a
       pause.
     3 THE EXCHANGE IS THE TOP. Every scene leads to the few minutes his mouth speaks for something else, and every
       ending is about what that cost the one beside him.

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain; nor a person of the place): the clerk
   is kind and asks no question; Cheryl is never mocked, and no ending blames her; the hotel is a kind of place, never a
   real one named; the belief about mirrors is popular belief, said by Cheryl if at all (docs/research/V33.0-BANGKOK.md).
   WHAT COMES THROUGH HIM is the Thevada's voice in his own mouth, in no language, never captioned (its words are not his
   to tell). Grandmaster Pho is not in this chapter.

   EVERY ENDING STOPS THAT NIGHT OR THE NEXT MORNING: nothing of the next season is shown. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     The looks of the plan's 4.4, each the sky, the fog and the three global lights; the places' own light is painted
     (b_world.js: the lamps' pools, the wall lamps, the street's signs). A HOTEL AT NIGHT: warm lamps and dark wood; the
     city's light through the glass; the exchange's white is an effect at the edges of his sight, never a light here */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* HIS ROOM, 914, with its main light on: warm and even, the city's blue through the sheer */
  const ROOM = sky({
    stops: [[0.00, '#1e2230'], [0.46, '#262838'], [0.50, '#3e3648'], [0.53, '#342f44'], [0.60, '#22253a'], [0.80, '#151a2e'], [1.00, '#0e1224']],
    bg: 0x10131f, fog: [0x14141c, 0.006],
    hemi: [0xffe2c0, 0x3a2e28, 0.66], key: [0xffd2a0, 0.56, 1.6, 2.2, -0.8], fill: [0x8088a8, 0.2],
    vmHemi: [0xffe2c0, 0x3a2e28, 0.66], vmKey: [0xffd2a0, 0.5] });
  /* A ROOM ON ITS LAMPS (the main light off: his after the order, hers as he follows her in): the bedside lamps' warm pools,
     the rest of the room falling into the city's blue */
  const LAMPS = sky({
    stops: [[0.00, '#1a1e2c'], [0.46, '#20222f'], [0.50, '#30293a'], [0.53, '#2a2536'], [0.60, '#1c1f30'], [0.80, '#121626'], [1.00, '#0c0f1e']],
    bg: 0x0c0e16, fog: [0x101016, 0.008],
    hemi: [0xffc890, 0x221a16, 0.25], key: [0xffb878, 0.22, 2.4, 1.4, -1.4], fill: [0x5a6688, 0.11],
    vmHemi: [0xffc890, 0x221a16, 0.36], vmKey: [0xffb878, 0.28] });
  /* THE NINTH FLOOR'S CORRIDOR: wall lamps in a row, warm on dark wood and the red-and-gold carpet */
  const HALL = sky({
    stops: [[0.00, '#1e2230'], [0.50, '#262a38'], [1.00, '#0e1224']],
    bg: 0x100e0e, fog: [0x161210, 0.007],
    hemi: [0xffdcb0, 0x3a2a20, 0.44], key: [0xffd09a, 0.36, 0.2, 3.0, 0.1], fill: [0x8a7a78, 0.16],
    vmHemi: [0xffdcb0, 0x3a2a20, 0.6], vmKey: [0xffd09a, 0.42] });
  /* THE TWELFTH FLOOR (the endings' new rooms): a cooler corridor, its carpet blue-grey, so the move is felt */
  const HALL12 = sky({
    stops: [[0.00, '#1e2230'], [0.50, '#262a38'], [1.00, '#0e1224']],
    bg: 0x0e1014, fog: [0x121418, 0.007],
    hemi: [0xe8eef8, 0x2e3036, 0.58], key: [0xf0f2f8, 0.44, 0.2, 3.0, 0.1], fill: [0x8894a8, 0.2],
    vmHemi: [0xe8eef8, 0x2e3036, 0.58], vmKey: [0xf0f2f8, 0.4] });
  /* THE LOBBY at night: polished stone under warm downlights, the long wooden desk, the street's light through the glass */
  const LOBBY = sky({
    stops: [[0.00, '#262838'], [0.46, '#302c40'], [0.50, '#4e4054'], [0.53, '#423a52'], [0.60, '#2a2a40'], [0.80, '#181c32'], [1.00, '#101426']],
    bg: 0x14161f, fog: [0x1a1a24, 0.005],
    hemi: [0xffe6c8, 0x3c3430, 0.66], key: [0xffe0b8, 0.52, -0.6, 2.6, 1.2], fill: [0x7a88b0, 0.22],
    vmHemi: [0xffe6c8, 0x3c3430, 0.66], vmKey: [0xffe0b8, 0.46] });
  /* THE STREET AT NIGHT (the opening): the city's haze lit orange from below, the railway's concrete, shop light. (build 21) Its
     sky a dark warm brown overhead as the rooms' view of the same city has it (the navy was another city's), and its haze the
     colour of the glow at the horizon, so the long road and the viaduct fade into it, never stopping on an edge */
  const STREET = sky({
    stops: [[0.00, '#2c2624'], [0.44, '#3c322e'], [0.50, '#5c4a44'], [0.53, '#54443e'], [0.60, '#3e3430'], [0.75, '#2e2624'], [1.00, '#1a1616']],
    bg: 0x1a1616, fog: [0x5a4842, 0.0125],
    hemi: [0xe8c8a4, 0x2e2a28, 0.52], key: [0xffb87a, 0.44, 0.6, 2.6, 2.2], fill: [0x6a78a8, 0.24],
    vmHemi: [0xe8c8a4, 0x2e2a28, 0.52], vmKey: [0xffb87a, 0.4] });
  /* THE TAXI'S BACK SEAT (the opening's first shots): dark, the city's lights streaming over the window, her phone's glow */
  const TAXI = sky({
    stops: [[0.00, '#2c2624'], [0.50, '#3c322e'], [1.00, '#1a1616']],
    bg: 0x0c0c12, fog: [0x5a4842, 0.0125],
    hemi: [0xb8b0c8, 0x1a1818, 0.3], key: [0xffb87a, 0.22, -1.6, 1.4, 0.4], fill: [0x5a6a98, 0.14],
    vmHemi: [0xb8b0c8, 0x1a1818, 0.3], vmKey: [0xffb87a, 0.2] });
  /* SEVEN IN THE MORNING (ending D's breakfast room): grey turning to day through tall windows. (M7) Its sun from behind the
     hotel, over its roof, so the far row across the road (its faces toward the hotel) stands in the morning light seen
     through the coffee shop's window: from the street's side it lit their backs and the street read as dusk (build 41) */
  const MORNING = sky({
    stops: [[0.00, '#e6d6bc'], [0.10, '#dcd2c2'], [0.30, '#b4c4d6'], [0.60, '#88a8cc'], [1.00, '#5e88c0']],
    bg: 0xb4c4d6, fog: [0xc8d0d8, 0.0024],
    hemi: [0xf4f0ea, 0x7a6e62, 1.05], key: [0xffe6c4, 1.05, -0.8, 2.2, -2.0], fill: [0xa8b8d4, 0.32],
    sun: 0.4,
    vmHemi: [0xf4f0ea, 0x7a6e62, 0.92], vmKey: [0xffeed4, 0.72] });
  /* (R33, the AAA pass's F4: "the season's close: dawn over Bangkok") THE STREET AT FIRST LIGHT, after the night: the sky deep
     blue overhead going to peach and gold at the horizon, the road's haze warm with it, a low sun down the street, the lamps
     and the shops still lit a little */
  const DAWN = sky({
    stops: [[0.00, '#26345e'], [0.22, '#46507e'], [0.38, '#8c7a98'], [0.45, '#d89a84'], [0.50, '#f4bc8a'], [0.53, '#d8a07e'], [0.62, '#7c6670'], [1.00, '#3a3440']],
    bg: 0x8c7a98, fog: [0xc8987e, 0.0095],
    hemi: [0xffdcc4, 0x4a3e3c, 0.78], key: [0xffb47c, 0.85, -2.4, 0.9, 0.6], fill: [0x7c8cc0, 0.3],
    sun: 0.3,
    vmHemi: [0xffdcc4, 0x4a3e3c, 0.74], vmKey: [0xffc090, 0.55] });
  const PRESETS = { ROOM, LAMPS, HALL, HALL12, LOBBY, STREET, TAXI, MORNING, DAWN };
  /* THE FILM'S LOOK, place by place (R32 and R33, 21 Dec 2026: the AAA pass's A1; the engine's ninety-fourth seam, `render.grade`,
     `kit.grade`): Until Dawn's chiaroscuro, "fear without just darkening everything down" (docs/research/V33.0-UNTILDAWN.md §1):
     real blacks (`black`, an S-curve's `contrast`), the shadows a little cool and the highlights warm (`shadow`, `high`), a glow
     round what shines (`glow` from `knee`: the lamps, the windows, the neon, the Thevada's white), fine grain, a soft dark edge
     and the colour split at the corners. Each place its own, eased as the place changes (b_world.js worldLook); a moment's own
     (the connection's white, a glimpse) laid over it by the films. Numbers set from pictures, phone and desktop */
  const GR = (o) => Object.assign({ black: 0.02, contrast: 0.32, sat: 1.0, glow: 0.4, knee: 0.66, grain: 0.035, vignette: 0.38, split: 0.7,
                                    shadow: [0.93, 0.97, 1.07], high: [1.06, 1.0, 0.92] }, o);
  const GRADES = {
    ROOM: GR({}),
    LAMPS: GR({ black: 0.02, contrast: 0.34, glow: 0.55, knee: 0.6, vignette: 0.46, shadow: [0.86, 0.95, 1.12], high: [1.1, 1.0, 0.86] }),
    HALL: GR({ black: 0.025, contrast: 0.36, glow: 0.5, knee: 0.62, vignette: 0.46, shadow: [0.92, 0.96, 1.05], high: [1.08, 1.0, 0.88] }),
    HALL12: GR({ black: 0.02, contrast: 0.32, glow: 0.42, vignette: 0.42, shadow: [0.92, 0.98, 1.08], high: [1.0, 1.0, 1.0] }),
    LOBBY: GR({ black: 0.02, contrast: 0.3, glow: 0.48, knee: 0.64, vignette: 0.36 }),
    STREET: GR({ black: 0.035, contrast: 0.4, sat: 1.1, glow: 0.75, knee: 0.55, vignette: 0.42, shadow: [0.84, 1.0, 1.12], high: [1.12, 1.0, 0.84] }),
    TAXI: GR({ black: 0.02, contrast: 0.36, glow: 0.7, knee: 0.55, vignette: 0.52, shadow: [0.86, 0.98, 1.12], high: [1.1, 1.0, 0.86] }),
    MORNING: GR({ black: 0.01, contrast: 0.2, glow: 0.25, knee: 0.8, grain: 0.02, vignette: 0.2, sat: 0.96, shadow: [0.98, 1.0, 1.03], high: [1.04, 1.0, 0.96] }),
    /* (R33's F4) the dawn: warm and soft, the light blooming a little, the shadows cool */
    DAWN: GR({ black: 0.015, contrast: 0.26, glow: 0.55, knee: 0.66, grain: 0.03, vignette: 0.34, sat: 1.05, shadow: [0.9, 0.96, 1.1], high: [1.1, 1.0, 0.88] }),
    /* (R33, the AAA pass's C4: "play as visions") A GLIMPSE'S OWN LOOK, laid over the place's while the vision shows and for a
       moment when what it showed comes true: drained and cold, its blacks crushed, its light blooming, a heavy dark edge and
       coarse grain, so a vision is never read as the room as it is (build 129's glimpses read as "a foggy picture of a
       corridor", the plan's 20.1) */
    VISION: GR({ black: 0.06, contrast: 0.52, sat: 0.32, glow: 0.95, knee: 0.48, grain: 0.1, vignette: 0.78, split: 1.4, shadow: [0.78, 0.92, 1.22], high: [0.94, 1.0, 1.1] })
  };

  /* LINES BEGIN: written by masters/v33.0/assemble.py from masters/v33.0/script/lines.json (edit that file and
     assemble again: never this block). EVERY LINE THE CHAPTER SPEAKS: its length, its speaker, its place, its words. */
  /* every line's length. PROVISIONAL unless its row in lines.json carries a measured `secs`: a provisional length is
     the line's words / 2.3 a second (a chant's at its own pace), and is REPLACED by the take's measured length when the
     line is voiced (the queue books its window by it and every film's times are built from it, so a measured take moves
     what follows it: v5.15). The names are QUOTED on purpose: build.py gives a sound to a chapter's own pack only when the
     chapter names it in quotes (v21.1). */
  const SECS = {      // 102 of 102 MEASURED from their takes; the other 0 PROVISIONAL (words / 2.3 s)
    /* Master Zavier (the player) */
    'zv55o1': 3.69, 'zv55o4': 1.05, 'zv55o5': 6.65, 'zv55t1': 1.85, 'zv55r1': 1.69, 'zv55r2': 5.15, 'zv55r3': 1.53,
    'zv55k1': 2.17, 'zv55k2': 2.41, 'zv55k3': 2.17, 'zv55k4': 3.93, 'zv55h1': 1.93, 'zv55h2': 1.93, 'zv55m1': 4.69,
    'zv55m2': 8.89, 'zv55l1': 12.49, 'zv55l2': 4.57, 'zv55l3': 2.33, 'zv55q1': 5.85, 'zv55q2': 7.53, 'zv55v1': 4.25,
    'zv55v2': 3.45, 'zv55v3': 5.37, 'zv55v4': 2.73, 'zv55v5': 3.77, 'zv55v6': 3.05, 'zv55v7': 4.17, 'zv55v9': 4.09,
    'zv55v10': 3.13, 'zv55v11': 8.57, 'zv55v12': 7.87, 'zv55a1': 1.85, 'zv55a9': 1.93, 'zv55a2': 2.65,
    'zv55a3': 1.53, 'zv55a4': 3.45, 'zv55a5': 0.64, 'zv55a6': 0.65, 'zv55b1': 1.37, 'zv55b2': 1.05, 'zv55b3': 6.65,
    'zv55c1': 2.81, 'zv55c2': 1.45, 'zv55c3': 7.53, 'zv55d1': 2.09, 'zv55d2': 0.89, 'zv55d3': 5.29, 'zv55A': 2.65,
    'zv55B': 1.69, 'zv55C': 2.33, 'zv55D': 1.69, 'zv55e1': 4.09, 'zv55e2': 5.37,
    /* Cheryl */
    'ch55o6': 1.48, 'ch55t1': 3.21, 'ch55k1': 3.68, 'ch55k0': 2.24, 'ch55k2': 2.19, 'ch55k3': 1.49, 'ch55k4': 3.03,
    'ch55h1': 2.75, 'ch55h2': 2.35, 'ch55h3': 2.2, 'ch55m1': 0.99, 'ch55m2': 2.2, 'ch55m3': 2.03, 'ch55m4': 3.55,
    'ch55a1': 1.37, 'ch55a2': 1.43, 'ch55a9': 3.2, 'ch55a3': 4.33, 'ch55a4': 1.84, 'ch55a5': 2.63, 'ch55a6': 2.28,
    'ch55a7': 2.38, 'ch55b1': 2.62, 'ch55b2': 2.46, 'ch55b3': 2.44, 'ch55b4': 5.29, 'ch55b5': 1.73, 'ch55b6': 6.25,
    'ch55c1': 3.01, 'ch55c2': 2.55, 'ch55c3': 7.58, 'ch55c4': 3.37, 'ch55d1': 3.21, 'ch55d2': 2.29, 'ch55d9': 2.58,
    'ch55d8': 1.56, 'ch55d3': 5.39, 'ch55d4': 2.9, 'ch55d5': 2.65, 'ch55d6': 4.43,
    /* the night clerk */
    'ck55o1': 3.9, 'ck55o2': 2.1, 'ck55a1': 3.76, 'ck55a2': 1.78, 'ck55a3': 3.2, 'ck55b1': 3.76, 'ck55b2': 1.78,
    'ck55d1': 1.53,
    /* the taxi driver */
    'dr55o1': 1.41
  };
  /* every line's words: key: [who, where in the chapter, the words exactly as said] */
  const LINES = {
    'zv55o1': ['zv', 'open', "On one of my trips to Thailand, I travelled with a friend."],
    'dr55o1': ['dr', 'open', "Hotel, khrap."],
    'ck55o1': ['ck', 'open', "Two rooms. Nine-one-four and nine-one-six, khrap."],
    'ck55o2': ['ck', 'open', "Breakfast six to ten, khrap."],
    'ch55o6': ['ch', 'open', "Breakfast at seven?"],
    'zv55o4': ['zv', 'open', "Seven."],
    'zv55o5': ['zv', 'open', "The hotel gave us separate rooms beside each other. After checking in, we each went into our own."],
    'ch55t1': ['ch', 'text', "Checked in safely. See you at breakfast tomorrow."],
    'zv55t1': ['zv', 'text', "Noted. Breakfast at seven."],
    'zv55r1': ['zv', 'room', "Everything seemed normal."],
    'zv55r2': ['zv', 'room', "It seemed to come from one side of my room. Near the mirror."],
    'zv55r3': ['zv', 'room', "Hello?"],
    'ch55k1': ['ch', 'knock', "Are you pranking me? Were you knocking on my door?"],
    'ch55k0': ['ch', 'knock', "It was right behind my bed!"],
    'zv55k1': ['zv', 'knock', "No. I haven't touched anything."],
    'ch55k2': ['ch', 'knock', "Then who's knocking?"],
    'zv55k2': ['zv', 'knockB', "Something's in that wall."],
    'ch55k3': ['ch', 'knockB', "Don't say that."],
    'zv55k3': ['zv', 'knockB', "Old building. Pipes, maybe."],
    'ch55k4': ['ch', 'knockB', "Pipes. Okay. Pipes."],
    'zv55k4': ['zv', 'knockB', "That made both of us uneasy, so I followed her into her room."],
    'ch55h1': ['ch', 'hers', "I thought it was you, honestly."],
    'ch55h2': ['ch', 'hers', "It's coming from this wall."],
    'zv55h1': ['zv', 'hers', "My room's on the other side of it."],
    'ch55h3': ['ch', 'hers', "So it is you."],
    'zv55h2': ['zv', 'hers', "I'm standing right here."],
    'ch55m1': ['ch', 'mirror', "Zavier."],
    'zv55m1': ['zv', 'mirror', "One side of the mirror was shaking. Neither of us was anywhere near it."],
    'ch55m2': ['ch', 'mirrorB', "Sorry. Sorry."],
    'ch55m3': ['ch', 'mirrorB', "Ah! My wrist..."],
    'zv55m2': ['zv', 'mirrorB', "Standing there, I felt that familiar sensation. By now I recognised it. I knew something was about to happen."],
    'ch55m4': ['ch', 'mirrorB', "Zavier? You okay? Your face is..."],
    'zv55l1': ['zv', 'link', "The connection came through strongly. I could see, I could hear, I knew exactly where I was. But I couldn't control my body, or the words coming out of my mouth."],
    'zv55l2': ['zv', 'link', "It wasn't simply chanting. It felt like an exchange."],
    'zv55l3': ['zv', 'link', "Don't move. Let it talk."],
    'zv55q1': ['zv', 'quiet', "Eventually it went quiet, and I had control again. I still don't know what was discussed."],
    'zv55q2': ['zv', 'quiet', "But I had one extremely strong instinct. Change the room. I didn't argue with it."],
    'zv55v1': ['zv', 'thevada', "Ovaro... esseth imaral."],
    'zv55v2': ['zv', 'thevada', "Lareth ovaro, sovaru melith."],
    'zv55v3': ['zv', 'thevada', "Evrid... evrid esseth, tavrel."],
    'zv55v4': ['zv', 'thevada', "Imaral dovaen. Ovaro sovaru."],
    'zv55v5': ['zv', 'thevada', "Melith esseth... lareth evrid."],
    'zv55v6': ['zv', 'thevada', "Tavrel ovaro, imaral ilvaen."],
    'zv55v7': ['zv', 'thevada', "Sovaru... melith ovaro esseth."],
    'zv55v9': ['zv', 'thevada', "Lareth... imaral esseth, ovaro."],
    'zv55v10': ['zv', 'thevada', "Melith dovaen, sovaru tavrel."],
    'zv55v11': ['zv', 'thevada', "Ovaro... ovaro, esseth. Imaral dovaen... lareth sovaru, melith tavrel."],
    'zv55v12': ['zv', 'thevada', "Esseth, esseth... evrid ovaro. Tavrel imaral."],
    'ch55a1': ['ch', 'endA', "Okay."],
    'ch55a2': ['ch', 'endA', "You're sure?"],
    'zv55a1': ['zv', 'endA', "Go. I'll come out."],
    'ch55a9': ['ch', 'endA', "If it's pipes, why do I have to go out?"],
    'zv55a9': ['zv', 'endA', "Please. Just wait outside."],
    'zv55a2': ['zv', 'endA', "She stepped outside, and I stayed alone."],
    'ch55a3': ['ch', 'endA', "I could hear you. Talking. Who were you talking to?"],
    'zv55a3': ['zv', 'endA', "I don't know."],
    'ch55a4': ['ch', 'endA', "You don't know."],
    'zv55a4': ['zv', 'endA', "We need to change rooms. Both of them."],
    'ck55a1': ['ck', 'endA', "Twelfth floor, khrap. Twelve-oh-three, twelve-oh-five."],
    'ck55a2': ['ck', 'endA', "Ice for the wrist, khrap?"],
    'ck55a3': ['ck', 'endA', "ห้องเก้าหนึ่งสี่... อีกแล้วเหรอ"],
    'ch55a5': ['ch', 'endA', "He didn't even ask why."],
    'ch55a6': ['ch', 'endA', "Is your new room okay?"],
    'zv55a5': ['zv', 'endA', "Yes."],
    'ch55a7': ['ch', 'endA', "Same. Still seven?"],
    'zv55a6': ['zv', 'endA', "Seven."],
    'ch55b1': ['ch', 'endB', "Yes. Okay. Yes."],
    'ch55b2': ['ch', 'endB', "Zavier? Come on. Zavier!"],
    'ch55b3': ['ch', 'endB', "Zavier. Please."],
    'ch55b4': ['ch', 'endB', "You were talking. To the mirror. What was that? What language was that?"],
    'zv55b1': ['zv', 'endB', "I don't know."],
    'ch55b5': ['ch', 'endB', "Does that happen a lot?"],
    'zv55b2': ['zv', 'endB', "Not like that."],
    'ck55b1': ['ck', 'endB', "Twelfth floor, khrap. Twelve-oh-three, twelve-oh-five."],
    'ck55b2': ['ck', 'endB', "Ice for the wrist, khrap?"],
    'zv55b3': ['zv', 'endB', "We tried to leave together. It came through me at the door anyway, with her right behind me."],
    'ch55b6': ['ch', 'endB', "No, I'm okay. Just a weird hotel. Yeah. I'll tell you when I'm back."],
    'ch55c1': ['ch', 'endC', "Shake you how? Like, hard?"],
    'zv55c1': ['zv', 'endC', "If it goes wrong. You'll know."],
    'ch55c2': ['ch', 'endC', "Zavier! Zavier, wake up!"],
    'ch55c3': ['ch', 'endC', "You said to shake you. Your eyes were... I'm sorry. Did I do it wrong? I'm sorry."],
    'zv55c2': ['zv', 'endC', "You did what I asked."],
    'ch55c4': ['ch', 'endC', "Can we stay down here? Just until it's light."],
    'zv55c3': ['zv', 'endC', "I asked her to shake me, and she did. She broke something that needed to finish, and she thought it was her fault."],
    'ch55d1': ['ch', 'endD', "Pipes? The mirror was shaking."],
    'zv55d1': ['zv', 'endD', "Old building. Take my room. Here."],
    'ch55d2': ['ch', 'endD', "Okay. Night."],
    'ch55d9': ['ch', 'endD', "You just said something's in the wall."],
    'ch55d8': ['ch', 'endD', "Fine. Night."],
    'ch55d3': ['ch', 'endD', "There was someone in the mirror. In your room. Standing behind me in the mirror."],
    'ch55d4': ['ch', 'endD', "It wasn't the pipes. You knew."],
    'zv55d2': ['zv', 'endD', "I'm sorry."],
    'ch55d5': ['ch', 'endD', "Can I have a room on a different floor?"],
    'ck55d1': ['ck', 'endD', "Fifteen, khrap."],
    'zv55d3': ['zv', 'endD', "I told her it was the pipes, so she'd sleep. She was alone on the other side of the wall with it."],
    'ch55d6': ['ch', 'endD', "Changed my flight. Going home today. Don't come to the airport."],
    'zv55A': ['zv', 'card', "I sent her out, and let it talk."],
    'zv55B': ['zv', 'card', "It caught me at the door."],
    'zv55C': ['zv', 'card', "She shook me, like I told her to."],
    'zv55D': ['zv', 'card', "I told her it was the pipes."],
    'zv55e1': ['zv', 'close', "I could receive the signal. Something could speak through me."],
    'zv55e2': ['zv', 'close', "But actually understanding what was said needs another level of cultivation entirely."]
  };
  /* which lines each place says, in the script's order (a film's builder reads its lines from here) */
  const SAID = {
    open: ['zv55o1', 'dr55o1', 'ck55o1', 'ck55o2', 'ch55o6', 'zv55o4', 'zv55o5'],
    text: ['ch55t1', 'zv55t1'],
    room: ['zv55r1', 'zv55r2', 'zv55r3'],
    knock: ['ch55k1', 'ch55k0', 'zv55k1', 'ch55k2'],
    knockB: ['zv55k2', 'ch55k3', 'zv55k3', 'ch55k4', 'zv55k4'],
    hers: ['ch55h1', 'ch55h2', 'zv55h1', 'ch55h3', 'zv55h2'],
    mirror: ['ch55m1', 'zv55m1'],
    mirrorB: ['ch55m2', 'ch55m3', 'zv55m2', 'ch55m4'],
    link: ['zv55l1', 'zv55l2', 'zv55l3'],
    thevada: ['zv55v1', 'zv55v2', 'zv55v3', 'zv55v4', 'zv55v5', 'zv55v6', 'zv55v7', 'zv55v9', 'zv55v10', 'zv55v11', 'zv55v12'],
    quiet: ['zv55q1', 'zv55q2'],
    endA: ['ch55a1', 'ch55a2', 'zv55a1', 'ch55a9', 'zv55a9', 'zv55a2', 'ch55a3', 'zv55a3', 'ch55a4', 'zv55a4', 'ck55a1', 'ck55a2', 'ck55a3', 'ch55a5', 'ch55a6', 'zv55a5', 'ch55a7', 'zv55a6'],
    endB: ['ch55b1', 'ch55b2', 'ch55b3', 'ch55b4', 'zv55b1', 'ch55b5', 'zv55b2', 'ck55b1', 'ck55b2', 'zv55b3', 'ch55b6'],
    endC: ['ch55c1', 'zv55c1', 'ch55c2', 'ch55c3', 'zv55c2', 'ch55c4', 'zv55c3'],
    endD: ['ch55d1', 'zv55d1', 'ch55d2', 'ch55d9', 'ch55d8', 'ch55d3', 'ch55d4', 'zv55d2', 'ch55d5', 'ck55d1', 'zv55d3', 'ch55d6'],
    card: ['zv55A', 'zv55B', 'zv55C', 'zv55D'],
    close: ['zv55e1', 'zv55e2']
  };
  /* THE GAME'S POOLS (the plan's 9.3.8b; his R35): the lines each state of the way back and of the fight draws from, in
     the script's order (c_zvoice.js draws one, never the same twice inside its pool's length) */
  const POOLS = {
    tv: ['zv55v1', 'zv55v2', 'zv55v3', 'zv55v4', 'zv55v5', 'zv55v6', 'zv55v7', 'zv55v9', 'zv55v10']
  };
  /* THE CHANTS' CAPTIONS (the plan's 11.6; v21.31): each chant's lines as [the Pali as chanted, its meaning], in order.
     Timed on the take's breaths from the line's own start once it is voiced (kit.captions, the thirtieth seam) */
  const CHANTS = {
  };
  /* the lines whose takes have landed and been measured (their rows carry `secs`): a line not in it has no take yet,
     and the play shows its words at once rather than wait for a sound that will not come (c_play.js sayLine) */
  const VOICED = new Set(['zv55o1', 'dr55o1', 'ck55o1', 'ck55o2', 'ch55o6', 'zv55o4', 'zv55o5', 'ch55t1', 'zv55t1', 'zv55r1', 'zv55r2', 'zv55r3', 'ch55k1', 'ch55k0', 'zv55k1', 'ch55k2', 'zv55k2', 'ch55k3', 'zv55k3', 'ch55k4', 'zv55k4', 'ch55h1', 'ch55h2', 'zv55h1', 'ch55h3', 'zv55h2', 'ch55m1', 'zv55m1', 'ch55m2', 'ch55m3', 'zv55m2', 'ch55m4', 'zv55l1', 'zv55l2', 'zv55l3', 'zv55q1', 'zv55q2', 'zv55v1', 'zv55v2', 'zv55v3', 'zv55v4', 'zv55v5', 'zv55v6', 'zv55v7', 'zv55v9', 'zv55v10', 'zv55v11', 'zv55v12', 'ch55a1', 'ch55a2', 'zv55a1', 'ch55a9', 'zv55a9', 'zv55a2', 'ch55a3', 'zv55a3', 'ch55a4', 'zv55a4', 'ck55a1', 'ck55a2', 'ck55a3', 'ch55a5', 'ch55a6', 'zv55a5', 'ch55a7', 'zv55a6', 'ch55b1', 'ch55b2', 'ch55b3', 'ch55b4', 'zv55b1', 'ch55b5', 'zv55b2', 'ck55b1', 'ck55b2', 'zv55b3', 'ch55b6', 'ch55c1', 'zv55c1', 'ch55c2', 'ch55c3', 'zv55c2', 'ch55c4', 'zv55c3', 'ch55d1', 'zv55d1', 'ch55d2', 'ch55d9', 'ch55d8', 'ch55d3', 'ch55d4', 'zv55d2', 'ch55d5', 'ck55d1', 'zv55d3', 'ch55d6', 'zv55A', 'zv55B', 'zv55C', 'zv55D', 'zv55e1', 'zv55e2']);
  /* who speaks, as a caption names them (a line whose take has not landed is shown, not lost) */
  const WHO = { zv: "Master Zavier", ch: "Cheryl", ck: "the night clerk", dr: "the taxi driver" };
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
    id: 5,
    episode: 5,
    /* (the casebook's own title: v23.3) */
    title: 'The Mirror That Wouldn’t Stop Banging',
    cardLabel: 'Chapter 5',
    cardTitle: 'The Mirror That Wouldn’t Stop Banging',
    /* (mine: the plan writes none; plain words, the opening's own situation) */
    brief: 'You are on a trip to Thailand with your friend Cheryl. The hotel has given you two rooms side by side.',
    /* THE DECISION (the plan's 10; Chad's R3: "Build all as written"), at the case's own turning point: the end of THE MIRROR,
       one side of her mirror shaking and her beside him. Its question and its four answers word for word; ranks A best,
       B good, C bad, D worst; not timed (the one choice of the night with no ring). Four KINDS of answer: send her out and
       let it come (trust, and care); run together (flight); keep her with you and give her a job (using her); lie to her
       and move her (deceit). Checked against all twenty-five earlier decisions in the plan's 10.
       THE DELTAS are the plan's own (its 10: sanity / awareness / wisdom), D critical.
       EACH `say` is the plan's own line under the card (held to the script's zv55A to zv55D by the assembler).
       EACH `teach` is the plan's own card teaching (its 10) */
    prompt: 'Something is about to come through you, and she’s right beside you. What do you tell her?',
    choices: [
      { k: 'A', text: 'Wait outside. Don’t come in until I come out.',
        d: { sanity: 12, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I sent her out, and let it talk.',
        teach: 'Some things aren’t for anyone else to see. I sent her out, let it talk, and did what I was told after.' },
      { k: 'B', text: 'Come on. We’re leaving. Now.',
        d: { sanity: 6, awareness: 12, wisdom: 15 }, verdict: 'good',
        say: 'It caught me at the door.',
        teach: 'It was already coming through me. It caught me at the door, with her right behind me. I should have sent her on first.' },
      { k: 'C', text: 'Stay next to me. If anything goes wrong, shake me.',
        d: { sanity: -9, awareness: 6, wisdom: -12 }, verdict: 'bad',
        say: 'She shook me, like I told her to.',
        teach: 'I gave her a job in something she couldn’t understand. She did it because I asked, and it broke the conversation halfway.' },
      { k: 'D', text: 'It’s just the pipes. Swap rooms with me and go to sleep.',
        d: { sanity: -18, awareness: -9, wisdom: -27 }, verdict: 'worst', critical: true,
        say: 'I told her it was the pipes.',
        teach: 'I told her it was the pipes so she would sleep. She was alone on the other side of the wall with it.' }
    ],
    /* THE LESSON CARD (the plan's 12; Chad's R3 took its default: Subhāsitajaya, SN 11.5): the case file's own words first,
       then the Pali naming the structure of what happened in that room and of how the night is played: two kinds of being
       settling it by speaking in turn, not by fighting (SN 11.5, the Subhāsitajaya Sutta, sn11.5:1.4 and 14.4 to 14.6, read
       at the source on SuttaCentral on 17 Dec 2026) */
    core: 'Not every encounter needs to be fought. Sometimes it can be talked out, and wisdom is knowing the difference. Sensitivity lets you know something is there. Cultivation teaches you how to communicate. Wisdom tells you when not to confront.<br><i>Subhāsitajaya: victory by fine words; when the gods and the titans met for war, they settled it by speaking in turn, and the words that did not call for violence won (SN 11.5).</i>',

    /* THE WORLD (masters/v33.0/parts/b_world.js; the plan's 6): units metres, y up. The hotel's places as pocket worlds,
       each drawn only while the lens stands in it (b_world.js worldTick). b_world.js sets the spawn, the decision's anchor
       and the bounds from its places (the numbers below are overwritten there) */
    spawn:     { x: 0.0, y: 1.62, z: 0.0, rot: 0.0 },
    shrine:    { x: 0.0, z: 0.0 },               // the engine's anchor (ghost: null): her mirror, where the question opens
    ghostHome: { x: 0.0, z: 0.0 },
    bounds:    { minX: -40.0, maxX: 40.0, minZ: -40.0, maxZ: 40.0 },

    ghost: null,
    fireLight: null,
    daylight: ROOM,
    render: { freePictures: true, grade: GRADES.ROOM },   // (R33: the film's look, the AAA pass's A1; each place's own: GRADES)
    decideScene: true,   // (R33, the AAA pass's D3: the decision drawn over the picture, the engine's ninety-eighth seam; c_play.js decTick)
    /* SPIRIT VISION (chapter 4's fiftieth seam, as episode 5's chapters tuned it): offered in his room and hers (the plan's
       8): it shows the room in the mirror darker on the banging side, and the night's three glimpses glowing faintly. Its
       own sounds, this chapter's copies (u55vison, u55visoff, its heart, bed and music: v7.1, as e5c4's R79 learned), made
       with the chapter's sound (M8); until then it opens and closes silently */
    vision: { rmax: 60, sky: 60, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              /* (M8, 18 Dec 2026: its sounds made, this chapter's copies of episode 5 chapter 4's at its levels: opened, closed,
                 his heart while it is open, its bed and its music) */
              heart: { bpm: 112, rest: 76, sound: 'u55visheart', vol: 0.55, secs: 2.2, restSecs: 4.5 },
              sound: { on: 'u55vison', off: 'u55visoff', vol: 0.85, bed: ['u55visbed', 0.56], music: ['u55vismus', 0.32], duck: 0.6 } },
    /* (in the run from its first LIVE build, which is its last: Chad's pick of 17 Dec 2026, "Build all as written", shown
       to him once, whole; never a preview chapter, v27.0. Until then nothing of it is deployed: the tracker's rule 1) */

    assets: [
      /* >>> this chapter's own keys: written by masters/v33.0/keys.py (edit its table, not this list) >>> */
      'p55cheryl', 'p55cherylh', 'p55clerk', 'w55bed', 'w55chair', 'w55case', 'w55bag', 'w55slip', 'w55mbag',
      'w55kettle', 'w55city9', 'w55city12', 'w55signs', 'w55trolley', 'w55plant', 'w55painting', 'w55sofa',
      'w55foodcart', 'w55taxi', 'w55shopfronts', 'w55shopsigns',
      /* <<< this chapter's own keys <<< */
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {},
    /* what it takes from episodes 4 and 5, declared all the same (v17.4: any reuse is declared); b_world.js and c_cast.js
       add theirs (WORLD_REUSE, CAST_REUSE) */
    reuseInEpisode: {},
    /* WHAT WEARS A ROLE UNTIL ITS OWN MODEL LANDS (c_cast.js and b_world.js add theirs) */
    placeholders: {},
    items: [],

    musicVol: 0,
    /* THE CHAPTER'S OWN MIX from its first build (the engine's 87th seam; R58 of e5c3: "The background music is all too
       soft"): the background dips under a line and a limiter holds the sum under full scale; measured film by film as the
       game plays it (tools/probes/mixrender.mjs) before it goes live */
    mix: { duck: 0.2, limit: true },
    /* THE BEDS (the plan's 14) and the play's loops, each declared at 0 and eased by the chapter's mixer by place and beat
       (c_play.js bedsTick): in play by the phase, under a film by the film's own wants (c_yfilm.js, set from its clock),
       under the cards by the card's. The places' own (the rooms' air conditioning, the corridor, the city through the
       window, the lobby, the street, the taxi) and the music that is always under the picture (R56 of e5c3): his room's,
       THE EXCHANGE's three layers, the cards', the season's close */
    ambience: { beds: [['u55bac', 0], ['u55bcor', 0], ['u55bcity', 0], ['u55blobby', 0], ['u55bstreet', 0], ['u55btaxi', 0],
                       ['u55mroom', 0], ['u55chant', 0], ['u55mxhigh', 0], ['u55mxheld', 0], ['u55mcard', 0], ['u55mclose', 0],
                       ['u55glimhum', 0],      // (R33's C4: a glimpse's hum in Spirit Vision, louder the nearer he stands: c_play.js glimTick)
                       /* (R33's E2 and E3: THE EXCHANGE's rising layer, higher and louder round by round; Cheryl's frightened breath
                          close by; his own held breath in DON'T MOVE and the quiet before a catch) */
                       ['u55mrise', 0], ['u55herbreath', 0], ['u55zbreath', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer',
      interactTouch: 'Tap to answer',
      actLine: 'Press E to answer',
      actLineTouch: 'Tap to answer',
      /* EVERY WORD THE PLAYER READS IS PLAIN, DIRECT, EVERYDAY ENGLISH (Chad, R112 of episode 4 chapter 5). The orders are the
         plan's own (its 8 and 9), word for word; the marks' words are mine (each names the thing by what the player sees) */
      objBag: 'Put your bag down.',
      hotBag: 'Put the bag down',
      objCurtains: 'Close the curtains.',
      hotCurtains: 'Close the curtains',
      objLight: 'Turn off the main light.',
      hotLight: 'Turn off the light',
      objFind: 'Find where the banging is coming from.',
      objDoor: 'Answer the door.',
      hotDoor: 'Answer the door',
      objLook: 'Look around her room.',
      hotCase: 'Her suitcase',
      hotTable: 'The dressing table',
      hotWindow: 'The window',
      hotGlimpse: 'Look closer',
      /* (R33's C4) what a glimpse showed, coming true: said as it flashes back (y_endings.js glimFlash) */
      glimSaw: 'You saw this.',
      /* THE NIGHT'S CARD (the plan's 9.2): what the moth means, with START (v8.7). (R32 and R33, 21 Dec 2026: the AAA pass's C4:
         it taught every moment at once, a wall of words before the night; each moment is taught now where it first comes,
         with START: the quick moments at the first, DON'T MOVE at its own, ANSWER IT at its first round. The input named for
         the device, v18.5) */
      nightTitle: 'THE NIGHT',
      nightBrief: 'Some choices change what happens later. A moth at the lamp means one just did.',
      mothSaid: 'This will change what happens.',
      pickHello: 'Say: “Hello?”',
      pickQuiet: 'Stay quiet.',
      pickTruth: '“Something’s in that wall.”',
      pickPipes: '“Old building. Pipes, maybe.”',
      /* (R33, the AAA pass's D2: the moth says what the choice changed) */
      mothPipes: 'She thinks it’s the pipes.',
      mothTruth: 'She knows it’s real.',
      quickTitle: 'QUICK',
      quickBrief: 'A ring will close on something. Tap anywhere before it closes.',
      quickBriefKey: 'A ring will close on something. Press E or click before it closes.',
      stillBrief: 'Something will press out of the glass. Put a finger on the screen and hold the phone perfectly still until it passes.',
      stillBriefKey: 'Something will press out of the glass. Hold Space and keep the mouse perfectly still until it passes.',
      quickHer: 'Tap to grab her arm',
      quickHerKey: 'Press E to grab her arm',
      quickMirror: 'Tap to catch it',
      quickMirrorKey: 'Press E to catch it',
      quickDoor: 'Tap to open the door for her',
      quickDoorKey: 'Press E to open the door for her',
      stillWord: 'Don’t move',
      stillTouch: 'Keep your finger on the screen. Hold the phone still.', stillKey: 'Hold Space. Don’t move the mouse.',
      changeWhy: 'Your instinct says get out.',
      /* THE NIGHT, the card at the end of every ending (the plan's 9.6): what the night was, its rank, the best kept */
      cardTitle: 'THE NIGHT', cardGo: 'CONTINUE',
      /* (R33, the AAA pass's D4) THE NIGHT'S MAP: each moment's name over what happened (y_endings.js nightCard) */
      mapRoom: 'In your room', mapDoor: 'At her door', mapFall: 'When she fell', mapAnswer: 'Your answer', mapHer: 'Cheryl',
      mapPlayed: 'How you played', mapBlack: 'At the end',
      mapScores: 'Knocks answered {e} of 6. Quick moments {q} of {m}. Visions {v} of 3.', mapHeld: 'You held still.', mapMoved1: 'You moved once.', mapMoved: 'You moved {n} times.',
      mapCaught: 'You grabbed her arm.', mapFell: 'She fell and hurt her wrist.',
      mapHelloNote: 'It heard you. The banging came to your wall.',
      /* (R33, the AAA pass's E1 and F2 to F4: the opening's titles over Bangkok at night; her first message in his room, on his
         phone's screen; the season's close at dawn, its credits rolling) */
      titleSeries: 'Master Z\'s Encounters',
      titleSeason: 'Season 1 Finale',
      phoneCheryl: 'Cheryl',
      phoneCherylSub: 'Room 916',
      phoneTyping: 'typing…',
      credSeason: 'Season 1',
      credEpisodes: 'The season',
      credPeople: 'The people',
      credNames: 'Master Zavier\nMa\nThe tang-ki\nThe encik\nAjahn Krukai\nPong\nLersi Chin\nGrandmaster Pho\nTon\nRavi, Mala and Amma\nJun\nGrace\nMarcus\nDarren\nDesmond\nPim\nAuntie Lily\nRyan\nJason\nUncle Benny\nAuntie Rose\nMei Ling\nCheryl',
      credBased: 'Based on the case files of',
      credSource: 'Master Z\'s Spiritual Encounters',
      credSourceBy: 'Triple Gem Affiliation Consultancy, Singapore',
      credThanks: 'With thanks to',
      credEnd: 'Thank you for playing.',
      cardEcho: 'Rhythms answered: {n} of 6',
      cardStill: 'DON’T MOVE: you held still', cardFlinch: 'DON’T MOVE: you moved {n} times', cardFlinch1: 'DON’T MOVE: you moved once',
      cardQuick: 'Quick moments in time: {n} of {m}',
      cardSeen: 'Seen with Spirit Vision: {n} of 3',
      cardHer: 'Cheryl at the end: {s}', herStates: ['calm', 'shaken', 'frightened', 'gone home'],
      cardBlack: 'You blacked out. It went on without you.',
      cardRank: 'Your night: {r}', cardRankBest: 'Your night: {r}. Your best: {b}',
      /* ANSWER IT (R28 and R29, 20 Dec 2026: the exchange's six held breaths made a knock-and-answer): its window's title and its
         instructions, once, as the first round opens (v8.7: with START); the input named for the device (v18.5) */
      echoTitle: 'ANSWER IT',
      echoBrief: 'It knocks a rhythm on the glass, and each knock leaves a mark. Listen. Then tap the same rhythm back: tap anywhere as the ring closes on each mark.',
      echoBriefKey: 'It knocks a rhythm on the glass, and each knock leaves a mark. Listen. Then knock it back: press Space or click as the ring closes on each mark.',
      changeRoom: 'CHANGE THE ROOM',
      /* (the decision's thing to press, her mirror, if he steps back from the question: mine) */
      hotAsk: 'Decide'
    },
    sayPrefix: 'zv55'
  };
  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v33.0)
     Every one of the chapter's effects, beds and music cues (masters/v33.0/sound) named here once, so build.py gives each to
     this chapter's own pack: a sound no chapter names falls into the SHARED pack, every player's boot download. The films and
     the play cue each by its literal name. A sound not made yet is not in this list, and the play's own cue of it plays
     nothing (c_play.js sfx55: SND55), so a beat never waits on a sound that is not there. (M8, 18 Dec 2026: all 66 made,
     masters/v33.0/sound/picks.json: 47 effects and beds, the banging's three voices, 13 pieces of music, Spirit Vision's 5.
     R28 and R29, 20 Dec 2026: the exchange's low struck layer u55mxlow, heard as "a marching band", retired; his whispered
     chant u55chant in its place; ANSWER IT's twelve: the call's knocks u55rap1 to 3, the wall's language u55wall1 to 3, its
     recoil and its snarl, his whispered answer a syllable a tap u55tep1 to 4: masters/v33.0/sound/echo/make.py) */
  const U55_SOUNDS = [
    'u55bac', 'u55bang', 'u55bang2', 'u55bang3', 'u55bangstop', 'u55bcity', 'u55bcor', 'u55blackout', 'u55blobby',
    'u55break', 'u55bstreet', 'u55btaxi', 'u55bulge', 'u55card', 'u55catch', 'u55change', 'u55chant', 'u55crack', 'u55creak',
    'u55curtain', 'u55deskbell', 'u55ding', 'u55door', 'u55doorfar', 'u55doorshut', 'u55exhale', 'u55gasp', 'u55glim', 'u55glimhum', 'u55heart',
    'u55ice', 'u55inhale', 'u55knock', 'u55liftdoor', 'u55marrive', 'u55mcard', 'u55mclose', 'u55mendA', 'u55mendB',
    'u55mendC', 'u55mendD', 'u55minibar', 'u55mknock', 'u55mmirror', 'u55moth', 'u55moto', 'u55mroom', 'u55mxheld',
    'u55mxhigh', 'u55phone', 'u55plane', 'u55quick', 'u55rack', 'u55rap1', 'u55rap2', 'u55rap3', 'u55scream', 'u55shard', 'u55siren',
    'u55slide', 'u55switch', 'u55taxidoor', 'u55tep1', 'u55tep2', 'u55tep3', 'u55tep4', 'u55tone', 'u55trainfar', 'u55trainnear',
    'u55tray', 'u55visbed', 'u55visheart', 'u55vismus', 'u55visoff', 'u55vison', 'u55wall1', 'u55wall2', 'u55wall3', 'u55wallback',
    'u55wallsnarl',
    /* (R33, 21 Dec 2026: the AAA pass's sound and story: the finale's theme, the exchange's rising layer, the hotel at one in the
       morning (two guests passing his door, the lift far off), her breath, her steps and a swallowed sob, his held breath) */
    'u55theme', 'u55mrise', 'u55passby', 'u55dingfar', 'u55herbreath', 'u55herwalk', 'u55sob', 'u55zbreath',
    /* (R48, R50, 21 Dec 2026) his mirror's glass and frame rattling on its hooks at each blow */
    'u55rattle',
    /* (R52, 21 Dec 2026) her landing on the carpet when her fall is not caught */
    'u55thud'
  ];
  const SND55 = new Set(U55_SOUNDS);
  /* ================================================================ THE WORLD'S PLAN (the tracker's M4; the plan's 6). Read
     before build(): the numbers the chapter's data and every other part take from the places. Units metres, y up; a
     Mixamo body at a turn of 0 faces +z; the lens at a yaw of 0 looks -z.
     AN OLDER MID-RANGE HOTEL IN CENTRAL BANGKOK (the plan's 6.1; Chad's R3), built in the 1990s, never named (its sign is
     drawn into a picture: v14.5). THREE POCKET WORLDS, each drawn only while the lens is in it (worldTick: each place's
     group shown by where the lens stands), 80 m apart along z (so the walk test's flood stays small):
       THE NINTH FLOOR at the origin: a long carpeted corridor (x -0.95..0.95, z 3.2 at the lift's end down to the fire
                 stairs' door at its far end), eight rooms' doors on each side, the lift at its +z end; 914 HIS and 916
                 HERS, the last pair on the right, side by side, mirror images of each other: their dressing tables, their
                 mirrors and their beds' heads all against THE WALL BETWEEN THEM (the plan's 6.2: the two mirrors back to
                 back), each door near its room's other wall, each bathroom by its entry
       THE TWELFTH FLOOR 80 m along -z: the same corridor in a cooler colour (the endings' move must be felt: the plan's
                 6.2), 1203 and 1205 on the left, side by side
       THE STREET AND THE LOBBY 80 m along +z: the porch over the drop-off, the glass doors, the road and the railway
                 above it (the opening); the lobby behind the glass: polished stone, the long wooden desk, the lift in its
                 back wall; the breakfast room beside it (ending D's morning)
     WHAT b_world.js SETS IN THE HEAD'S DATA (the places decide it): the spawn (inside 914's door, looking into the room),
     the decision's anchor (916's mirror, where the question opens), the bounds of what he walks (the ninth floor) */
  const FL9 = { x: 0, z: 0 }, FL12 = { x: 0, z: -80 }, LOB = { x: 0, z: 80 };
  const BAY_W = 4.2, NBAY = 8;
  /* the rooms' bays along the corridor (z top, z bottom), from the lift down */
  const BAYS = Array.from({ length: NBAY }, (_, i) => [1.6 - BAY_W * i, 1.6 - BAY_W * (i + 1)]);
  const COR = { x0: -0.95, x1: 0.95, zl: 3.2, ze: BAYS[NBAY - 1][1] - 1.0, h: 2.6, wall: 0.12 };   // a floor's corridor, in its own frame
  const DOOR_W = 0.9, DOOR_H = 2.1;
  /* THE PAIRS: real hotels pair their rooms as mirror images about the wall between them. On the ninth floor the pairs
     are bays (0,1), (2,3), (4,5), (6,7), so 914 (bay 6) and 916 (bay 7) share the line between bays 6 and 7; on the
     twelfth, (1,2): 1203 and 1205. A room whose shared wall is its bay's lower side (`sharedLow`) has its door near its
     upper side, and the other way round: each door near its room's outer wall, away from the wall the story is in */
  const PAIRLOW = { 9: 0, 12: 1 };
  const sharedLow = (F, i) => (i % 2) === PAIRLOW[F];
  const doorZ = (i, F = 9) => sharedLow(F, i) ? BAYS[i][0] - 0.8 : BAYS[i][1] + 0.8;
  const CAR = { x0: -0.8, x1: 0.8, z0: COR.zl + COR.wall, z1: COR.zl + COR.wall + 1.6, h: 2.35 };   // the lift's car behind its doors, in the floor's frame
  const RIN = { x0: COR.x1 + COR.wall, D: 6.8, h: 2.6 };                                // a room's inside: from the corridor wall's room face, D deep
  /* 914 and 916: the ninth floor's bays 6 and 7, on the right */
  const B914 = 6, B916 = 7;
  /* the line of the wall between them, in the world */
  const ZSHARE = FL9.z + BAYS[B914][1];
  const WORLD_AT = {
    /* his first place in 914 (play begins where the opening film ends: just inside his door, looking into the room) */
    spawn: { x: FL9.x + RIN.x0 + 0.65, z: FL9.z + doorZ(B914), ry: -Math.PI / 2 },
    /* the question opens before 916's mirror (the plan's 10: at the end of THE MIRROR): the engine's anchor. (M7: TO ITS
       SIDE, 0.85 m along the wall from its middle and 1.45 m out: straight in front of it the glass would show where he
       stands, and nobody stands there (the plan's 4.7 and 13: his face is never in a mirror, and no mirror may show his
       empty place); from here it shows the window and the city, and nobody of him) */
    ask: { x: FL9.x + RIN.x0 + 5.0, z: ZSHARE - 0.06 - 1.45 }
  };
  Object.assign(DATA.spawn, { x: WORLD_AT.spawn.x, z: WORLD_AT.spawn.z, rot: WORLD_AT.spawn.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  /* (the ninth floor he walks: the corridor, 914 and 916; the lobby, the street and the twelfth floor are the films') */
  Object.assign(DATA.bounds, { minX: COR.x0 - 0.3, maxX: RIN.x0 + RIN.D + 0.3, minZ: FL9.z + COR.ze - 0.3, maxZ: FL9.z + CAR.z1 + 0.3 });
  /* the models of the game the places stand (each declared with its reason: v17.4). None yet: the hotel's own things are
     made for it (M4: the plan's 6.2) */
  const WORLD_REUSE = {
    /* (build 17) parked on the street's near pavement past the porch: episode 4 chapter 1's underbone motorbike (v24.20, met
       under the first master's house); Bangkok's pavements are lined with the same kind */
    e4moto: 'e4c1 (v24.20): the underbone motorbike, parked on the hotel street\'s pavement',
    /* (R33, the AAA pass's A4) the opening's traffic, both ways with its lamps lit: episode 4 chapter 1's night-traffic sedan
       and SUV, their lighter files (met in its taxi street and in episode 5 chapter 2's night traffic), tinted */
    e4sedanfar: 'e4c1 (v25.5): the night-traffic sedan, three of the cars moving on the hotel street in the opening, tinted',
    e4suvfar: 'e4c1 (v25.5): the night-traffic SUV, the black one crossing the porch\'s shot in the opening',
    /* (M7) the breakfast room dressed, ending D's last picture: the cafe's bentwood chairs, and his own phone, plate, cup,
       saucer and napkin on his table laid for one */
    w52chair: 'e5c2 (v30.0): the cafe\'s bentwood bistro chair, two at each breakfast table',
    w52kopi: 'e5c2 (v30.0): a cup of coffee on its saucer, at his place in the breakfast room',
    w52saucer: 'e5c2 (v30.0): the cup\'s saucer and spoon',
    w52napkin: 'e5c2 (v30.0): a folded paper napkin by his plate',
    w51plate: 'e5c1 (v29.0): a white porcelain plate, made a breakfast plate\'s size',
    e4phone: 'e4c2 (v25.5): his own phone, face up on his breakfast table as her message comes',
    /* (M7) the taxi's back seat in the opening: its two front seats, seen from behind (a car's seat, made at Meshy his way) */
    e4seat: 'e4c1 (v24.21): a car\'s front seat (Meshy his way), the Bangkok taxi\'s two front seats seen from its back seat',
    /* (M7) the taxi's driver, seen only from the back seat (the back of his head and a shoulder): the old man in glasses in
       his white shirt from the Wai Kru's crowd (e4c3), met there and as a face at the hawker centre's tables, never spoken to */
    e4devh: 'e4c3 (v26.0): the old man in glasses from the Wai Kru\'s crowd, the taxi\'s driver seen from its back seat'
  };
  /* (episodes 1 to 3, declared all the same: v17.4) Chad's buffet warmers, on the breakfast room's counter. (R12: a table of
     its own, read by the assembler as the other two are: placed by a literal name, the warmers were refused as undeclared) */
  const WORLD_REUSE_OLD = {
    foodwarmer: 'e2c2 (v10.1): Chad\'s own buffet warmers, on the hotel breakfast room\'s counter'
  };
  Object.assign(DATA.reuse, WORLD_REUSE_OLD);
  for (const k of Object.keys(WORLD_REUSE_OLD)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  for (const k of Object.keys(WORLD_REUSE)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE);
  /* THE HOTEL'S THINGS made at Meshy his way (M4), by the keys THINGS lands them under (masters/v33.0/props/keys.json;
     keys.py adds a landed one to `assets`): each stood at its place with an invisible stand-in for its collision, drawn the
     moment its file is in the build, so nothing moves when it lands (v4.7). A key not made yet is never drawn (v21.16) */
  const WK = { bed: 'w55bed', chair: 'w55chair', trolley: 'w55trolley', bag: 'w55bag', case: 'w55case', plant: 'w55plant',
    kettle: 'w55kettle', slip: 'w55slip', mbag: 'w55mbag' };   // (build 7: the kettle, the slippers and her make-up bag, made his way)

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v33.0/assemble.py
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
    const world = new THREE.Group(); world.name = 'e5c5'; scene.add(world);
    const solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };
    /* a solid by its two corners on the floor */
    const solidXZ = (x0, z0, x1, z1, h = 2.2) => solidBox(Math.abs(x1 - x0), h, Math.abs(z1 - z0), (x0 + x1) / 2, h / 2, (z0 + z1) / 2);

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
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p55) and the stand-ins' as their own
       chapters drew them. */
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
    const NOMIP = /^p(55|54|53|51|5|4)/;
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

    /* ---------------------------------------------- THE GROUND: every floor he walks is y 0 (the corridors, the rooms, the
       lift's car); the street's own heights for a film's lens and its people (the porch's drive a step down from the
       lobby's floor, the road a kerb below it) */
    const GY_DRIVE = -0.15, GY_ROAD = -0.3;
    function flatGround(x, z) {
      if (z > LOB.z + 4.0 && z < LOB.z + 13.0 && Math.abs(x - LOB.x) < 60) return GY_DRIVE;   // the porch's drive
      if (z >= LOB.z + 13.0 && z < LOB.z + 34.0 && Math.abs(x - LOB.x) < 120) return GY_ROAD;  // the road under the railway
      return 0;
    }

    /* ---------------------------------------------- THE PAINTED SURFACES' HELPERS (episode 5 chapter 2's own, copied as they
       stand: masters/v30.0/parts/b_world.js) */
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
    /* (build 7) A VENEER: furniture's wood, its grain running one way in long fine lines that wander a little, its colour
       drifting in broad bands, a few figure arcs (a crown cut), open pores; no boards and no joints (the first rooms wore
       the floor's boards on every cabinet: from his door the wardrobe's side read as a fence). Wraps both ways */
    function wVeneer(seed, base, wrap = 512) {
      const [c, x] = wCanvas(wrap, wrap), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = `rgb(${R},${G},${Bl})`; x.fillRect(0, 0, wrap, wrap);
      for (let i = 0; i < 9; i++) { const y0 = r() * wrap, h = 30 + r() * 90, k = 0.86 + r() * 0.22;
        x.fillStyle = `rgba(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0},0.45)`; for (const off of [0, wrap, -wrap]) x.fillRect(0, y0 + off, wrap, h); }
      for (let j = 0; j < 170; j++) {
        const y0 = r() * wrap, a = 0.05 + r() * 0.12, amp = 1 + r() * 4, fr = (1 + ((r() * 3) | 0)) * 2 * Math.PI / wrap, ph = r() * 6.3;
        x.strokeStyle = `rgba(36,20,10,${a})`; x.lineWidth = 0.6 + r() * 1.1;
        for (const off of [0, wrap, -wrap]) { x.beginPath();
          for (let px = 0; px <= wrap; px += 8) { const py = y0 + off + amp * Math.sin(px * fr + ph); if (px) x.lineTo(px, py); else x.moveTo(px, py); }
          x.stroke(); }
      }
      for (let f = 0; f < 3; f++) { const cx = r() * wrap, cy = r() * wrap;
        for (let k = 0; k < 7; k++) { x.strokeStyle = `rgba(40,22,10,${0.06 + r() * 0.06})`; x.lineWidth = 1;
          for (const ox of [0, wrap, -wrap]) for (const oy of [0, wrap, -wrap]) { x.beginPath(); x.ellipse(cx + ox, cy + oy, 60 + k * 14, 12 + k * 6, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke(); } } }
      for (let q = 0; q < 1400; q++) { x.fillStyle = `rgba(20,10,4,${0.08 + r() * 0.1})`; x.fillRect(r() * wrap, r() * wrap, 1 + r() * 2, 1); }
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

    /* brushed steel: fine vertical strokes, a soft sheen across it, a few fingerprints at hand height */
    function wBrushed(seed, base = 168) {
      const [c, x] = wCanvas(256, 512), r = rng(seed);
      x.fillStyle = `rgb(${base},${base + 2},${base + 6})`; x.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 900; i++) { const v = base - 30 + r() * 60; x.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.12 + r() * 0.2})`; x.fillRect(r() * 256, r() * 512, 1, 20 + r() * 160); }
      const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,255,255,0.0)'); g.addColorStop(0.45, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.06)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 10; i++) { x.fillStyle = `rgba(90,90,90,${0.04 + r() * 0.05})`; x.beginPath(); x.ellipse(r() * 256, 180 + r() * 140, 6 + r() * 8, 9 + r() * 8, r() * 3, 0, Math.PI * 2); x.fill(); }
      return c;
    }
    /* a door's brass number plate: the number engraved, a little worn at its edges */
    function wPlate(text, seed) {
      const [c, x] = wCanvas(128, 64), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#c9a659'); g.addColorStop(0.5, '#a88536'); g.addColorStop(1, '#8a6a28');
      x.fillStyle = g; x.fillRect(0, 0, 128, 64); wSpots(x, 128, 64, r, 18, 0.06, 3, 12);
      x.strokeStyle = 'rgba(60,40,10,0.7)'; x.lineWidth = 3; x.strokeRect(4, 4, 120, 56);
      x.fillStyle = '#3a2a0e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 40px Georgia, serif'; x.fillText(text, 64, 34);
      x.fillStyle = 'rgba(255,240,200,0.25)'; x.fillText(text, 63, 33);
      return c;
    }
    /* the fire stairs' sign: a green panel, a white running figure and its door, the words generic */
    /* (build 17) THE HOTEL'S TOWER FACE at night: `floors` of `bays` over the porch, drawn here (simple enough: R13 of e5c1):
       weathered dark concrete with its streaks, each bay a window in its dark frame and mullion, lit warm behind curtains
       drawn part way (about `lit` of them; a few cool white), or dark glass with the street's orange low in it; an air
       conditioner under some; the floors' spandrels a little lighter, the fins between the bays darker. Drawn with no light
       of the world's (a night face shows its own) */
    /* (build 21) THE LOBBY'S RUG: 3.1 by 2.4 m in one picture (1024 by 792): a deep red field, a dark outer band, a gold border
       of small lozenges between two thin lines, a lozenge medallion in gold and indigo with its corners in quarter, the weave's
       fine rows, a little wear down the middle where people walk */
    function wRug(seed) {
      const W = 1024, H = 792, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#5c1614'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#2a0c0c'; x.fillRect(0, 0, W, 26); x.fillRect(0, H - 26, W, 26); x.fillRect(0, 0, 26, H); x.fillRect(W - 26, 0, 26, H);
      x.fillStyle = '#a8803e'; for (const [a, b] of [[34, 86], [W - 86, W - 34]]) { x.fillRect(a, 34, b - a, H - 68); }
      for (const [a, b] of [[34, 86], [H - 86, H - 34]]) x.fillRect(34, a, W - 68, b - a);
      x.fillStyle = '#5c1614'; x.fillRect(86, 86, W - 172, H - 172);
      const loz = (cx, cy, w, h, f) => { x.fillStyle = f; x.beginPath(); x.moveTo(cx, cy - h); x.lineTo(cx + w, cy); x.lineTo(cx, cy + h); x.lineTo(cx - w, cy); x.closePath(); x.fill(); };
      for (let i = 60; i < W - 40; i += 32) { loz(i, 60, 11, 16, '#5c1614'); loz(i, H - 60, 11, 16, '#5c1614'); }
      for (let j = 92; j < H - 70; j += 32) { loz(60, j, 16, 11, '#5c1614'); loz(W - 60, j, 16, 11, '#5c1614'); }
      x.strokeStyle = '#c69a52'; x.lineWidth = 4; x.strokeRect(100, 100, W - 200, H - 200); x.lineWidth = 2; x.strokeRect(112, 112, W - 224, H - 224);
      loz(W / 2, H / 2, 250, 200, '#a8803e'); loz(W / 2, H / 2, 226, 178, '#2a1e3c'); loz(W / 2, H / 2, 190, 148, '#7a1e1a');
      loz(W / 2, H / 2, 120, 92, '#a8803e'); loz(W / 2, H / 2, 96, 72, '#2a1e3c'); loz(W / 2, H / 2, 44, 34, '#c69a52');
      for (const [cx, cy] of [[112, 112], [W - 112, 112], [112, H - 112], [W - 112, H - 112]]) { loz(cx, cy, 120, 96, '#a8803e'); loz(cx, cy, 98, 78, '#2a1e3c'); loz(cx, cy, 64, 50, '#7a1e1a'); }
      x.fillStyle = '#5c1614'; x.fillRect(0, 0, W, 86); x.fillRect(0, H - 86, W, 86); x.fillRect(0, 0, 86, H); x.fillRect(W - 86, 0, 86, H);
      x.fillStyle = '#2a0c0c'; x.fillRect(0, 0, W, 26); x.fillRect(0, H - 26, W, 26); x.fillRect(0, 0, 26, H); x.fillRect(W - 26, 0, 26, H);
      x.fillStyle = '#a8803e'; x.fillRect(34, 34, W - 68, 52); x.fillRect(34, H - 86, W - 68, 52); x.fillRect(34, 34, 52, H - 68); x.fillRect(W - 86, 34, 52, H - 68);
      for (let i = 60; i < W - 40; i += 32) { loz(i, 60, 11, 16, '#5c1614'); loz(i, H - 60, 11, 16, '#5c1614'); }
      for (let j = 92; j < H - 70; j += 32) { loz(60, j, 16, 11, '#5c1614'); loz(W - 60, j, 16, 11, '#5c1614'); }
      for (let y = 0; y < H; y += 3) { x.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`; x.fillRect(0, y, W, 1); }
      for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,230,200,0.05)'; x.fillRect(r() * W, r() * H, 1 + r() * 2, 1); }
      const g = x.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 380); g.addColorStop(0, 'rgba(210,190,170,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      return c;
    }
    /* (build 24, R10 of the plan) THE STREET'S SHOPHOUSES' OWN SURFACES, drawn here to the reference picture's look
       (props/PROMPTS.txt 12): the old concrete's plaster (one near-white sheet that tiles, each unit's paint its colour), the
       black streaks the rain leaves under every sill and ledge, the windows (dark glass, curtains lit warm, a strip light's
       room, louvred glass, old shutters) in their aluminium frames, the steel grilles in front of them, the air
       conditioners' fronts, the roller shutters' slats, the folding gate's bars, the awnings' canvas */
    function wPlaster(seed) {
      const R = rng(seed), S = 1024, [c, x] = wCanvas(S, S);
      x.fillStyle = '#ebe7df'; x.fillRect(0, 0, S, S);
      const wrap = (fn) => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) fn(ox, oy); };
      for (let i = 0; i < 110; i++) { const cx = R() * S, cy = R() * S, r = 30 + R() * 160, dark = R() < 0.6, a = 0.03 + R() * 0.07;
        wrap((ox, oy) => { const g = x.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, r);
          g.addColorStop(0, dark ? `rgba(70,62,52,${a})` : `rgba(255,252,244,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx + ox - r, cy + oy - r, r * 2, r * 2); }); }
      for (let i = 0; i < 6; i++) { const cx = R() * S, cy = R() * S, n = 26 + (R() * 12 | 0), rr = 18 + R() * 46, pts = [];
        for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, q = rr * (0.55 + R() * 0.5) * (k % 3 ? 1 : 0.7 + R() * 0.25); pts.push([Math.cos(a) * q, Math.sin(a) * q * (0.6 + R() * 0.3)]); }
        wrap((ox, oy) => { x.beginPath(); pts.forEach(([px, py], k) => k ? x.lineTo(cx + ox + px, cy + oy + py) : x.moveTo(cx + ox + px, cy + oy + py)); x.closePath();
          x.fillStyle = 'rgba(200,196,188,0.3)'; x.fill(); x.strokeStyle = 'rgba(252,248,240,0.22)'; x.lineWidth = 1; x.stroke(); }); }
      for (let i = 0; i < 26; i++) { let px = R() * S; const w = 4 + R() * 26, len = S * (0.15 + R() * 0.5), y0 = R() * S, a = 0.03 + R() * 0.06;
        for (let y = 0; y < len; y += 6) { px += (R() - 0.5) * 2; const k = 1 - y / len; wrap((ox, oy) => { x.fillStyle = `rgba(60,52,44,${(a * k).toFixed(3)})`; x.fillRect(px + ox - w / 2, y0 + y + oy, w, 6); }); } }
      x.lineCap = 'round';
      for (let i = 0; i < 14; i++) { let px = R() * S, py = R() * S; const a0 = R() * Math.PI * 2; x.strokeStyle = `rgba(60,52,44,${0.12 + R() * 0.18})`; x.lineWidth = 0.6 + R() * 0.8;
        x.beginPath(); x.moveTo(px, py); for (let s = 0; s < 14; s++) { const a = a0 + (R() - 0.5) * 1.1; px += Math.cos(a) * 7; py += Math.sin(a) * 7; x.lineTo(px, py); } x.stroke(); }
      const d = x.getImageData(0, 0, S, S); for (let i = 0; i < d.data.length; i += 4) { const n = (R() - 0.5) * 16; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; }
      x.putImageData(d, 0, 0); return c;
    }
    function wStreaks(seed) {
      const R = rng(seed), W = 256, H = 512, [c, x] = wCanvas(W, H);
      for (let i = 0; i < 26; i++) { let px = R() * W; const w = 3 + R() * 16, len = (0.2 + R() * 0.8) * H, a = 0.1 + R() * 0.38;
        for (let y = 0; y < len; y += 4) { px += (R() - 0.5) * 1.6; const k = 1 - y / len; x.fillStyle = `rgba(26,22,18,${(a * k * k).toFixed(3)})`; x.fillRect(px - w / 2, y, w, 4); } }
      const g = x.createLinearGradient(0, 0, 0, 40); g.addColorStop(0, 'rgba(26,22,18,0.55)'); g.addColorStop(1, 'rgba(26,22,18,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 40);
      return c;
    }
    /* the windows' atlas: 2 across, 4 down, each 512 x 256 (a window band 2:1), its aluminium frame on it:
       0 dark glass, 1 dark with curtains, 2 curtains lit warm, 3 a strip light's room, 4 louvres dark, 5 louvres lit, 6 a
       lamp-lit room's wall, 7 old wooden shutters closed */
    const WINCELL = (i) => [(i % 2) * 0.5, (i >> 1) * 0.25, (i % 2) * 0.5 + 0.5, (i >> 1) * 0.25 + 0.25];
    function wWindows(seed) {
      const R = rng(seed), [c, x] = wCanvas(1024, 1024);
      const frame = (ox, oy, panes) => { x.strokeStyle = '#9a9c9c'; x.lineWidth = 10; x.strokeRect(ox + 5, oy + 5, 502, 246);
        x.lineWidth = 7; for (let k = 1; k < panes; k++) { const px = ox + k * 512 / panes; x.beginPath(); x.moveTo(px, oy + 6); x.lineTo(px, oy + 250); x.stroke(); }
        x.beginPath(); x.moveTo(ox + 6, oy + 70); x.lineTo(ox + 506, oy + 70); x.stroke();
        x.strokeStyle = 'rgba(255,255,255,0.18)'; x.lineWidth = 2; x.strokeRect(ox + 9, oy + 9, 494, 238); };
      const glass = (ox, oy, top, bot) => { const g = x.createLinearGradient(0, oy, 0, oy + 256); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(ox, oy, 512, 256); };
      const reflect = (ox, oy, k) => { for (let i = 0; i < 5; i++) { const px = ox + R() * 512; x.fillStyle = `rgba(190,170,150,${(0.03 + R() * 0.05) * k})`; x.beginPath(); x.moveTo(px, oy); x.lineTo(px + 60, oy); x.lineTo(px - 40, oy + 256); x.lineTo(px - 100, oy + 256); x.fill(); } };
      const curtains = (ox, oy, col, lit) => { for (let px = 0; px < 512; px += 14) { const k = 0.75 + 0.25 * Math.sin(px * 0.45 + R()); x.fillStyle = `rgba(${col.map(v => Math.round(v * k)).join(',')},1)`; x.fillRect(ox + px, oy, 14, 256); }
        if (lit) { const g = x.createRadialGradient(ox + 256, oy + 150, 10, ox + 256, oy + 150, 300); g.addColorStop(0, 'rgba(255,230,170,0.5)'); g.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = g; x.fillRect(ox, oy, 512, 256); } };
      let ox = 0, oy = 0;
      glass(ox, oy, '#20262e', '#0c0f14'); reflect(ox, oy, 1); frame(ox, oy, 4);
      ox = 512; glass(ox, oy, '#1a1c20', '#0c0d10'); curtains(ox, oy, [42, 38, 40], false); reflect(ox, oy, 0.7); frame(ox, oy, 2);
      ox = 0; oy = 256; curtains(ox, oy, [236, 186, 110], true); frame(ox, oy, 2);
      ox = 512; glass(ox, oy, '#dce8f0', '#9cb0bc'); x.fillStyle = '#f4fbff'; x.fillRect(ox + 120, oy + 26, 280, 10);
      x.fillStyle = 'rgba(40,52,60,0.75)'; x.fillRect(ox + 40, oy + 120, 150, 136); x.fillRect(ox + 330, oy + 150, 26, 80); x.fillRect(ox + 300, oy + 140, 90, 12); frame(ox, oy, 3);
      ox = 0; oy = 512; glass(ox, oy, '#1e2228', '#0e1014'); for (let y = 14; y < 256; y += 22) { x.fillStyle = 'rgba(170,176,180,0.22)'; x.fillRect(ox + 8, oy + y, 496, 3); } frame(ox, oy, 2);
      ox = 512; glass(ox, oy, '#e8b878', '#a8703c'); for (let y = 14; y < 256; y += 22) { x.fillStyle = 'rgba(90,50,20,0.35)'; x.fillRect(ox + 8, oy + y, 496, 4); } frame(ox, oy, 2);
      ox = 0; oy = 768; glass(ox, oy, '#e6c690', '#b88a52'); x.fillStyle = 'rgba(70,46,26,0.8)'; x.fillRect(ox + 300, oy + 60, 90, 70);
      x.fillStyle = 'rgba(240,226,196,0.9)'; x.fillRect(ox + 308, oy + 68, 74, 54); x.fillStyle = 'rgba(60,44,30,0.7)'; x.beginPath(); x.arc(ox + 120, oy + 110, 46, 0, Math.PI * 2); x.fill(); frame(ox, oy, 2);
      ox = 512; x.fillStyle = '#3e5a52'; x.fillRect(ox, oy, 512, 256); for (let px = 0; px < 512; px += 64) { x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(ox + px, oy, 4, 256);
        for (let y = 10; y < 256; y += 16) { x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(ox + px + 8, oy + y, 48, 5); } }
      for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(200,190,170,${0.05 + R() * 0.1})`; x.fillRect(ox + R() * 512, oy + R() * 256, 4 + R() * 30, 2 + R() * 6); }
      x.strokeStyle = '#5a5246'; x.lineWidth = 10; x.strokeRect(ox + 5, oy + 5, 502, 246);
      return c;
    }
    /* the grilles: 2 across, 4 down, 512 x 256 each, the bars with their alpha: 0 squares with a diamond in each (white),
       1 the same rusted, 2 bars with a sunburst (white), 3 a plain grid (green), 4 a dense diamond lattice (grey), 5 bars
       with a mid rail (rust), 6 squares (white), 7 diamonds (green) */
    function wGrilles() {
      const [c, x] = wCanvas(1024, 1024);
      const cols = ['#e6e4dc', '#6e4c34', '#e6e4dc', '#2f4a3c', '#8c8c88', '#6e4c34', '#e6e4dc', '#2f4a3c'];
      x.lineCap = 'square';
      for (let i = 0; i < 8; i++) { const ox = (i % 2) * 512, oy = (i >> 1) * 256, kind = [0, 0, 1, 2, 3, 4, 2, 3][i];
        x.save(); x.beginPath(); x.rect(ox, oy, 512, 256); x.clip(); x.strokeStyle = cols[i]; x.lineWidth = 6;
        x.strokeRect(ox + 4, oy + 4, 504, 248);
        if (kind === 0 || kind === 2) { const s = kind === 0 ? 64 : 42; x.lineWidth = 5; for (let px = s; px < 512; px += s) { x.beginPath(); x.moveTo(ox + px, oy); x.lineTo(ox + px, oy + 256); x.stroke(); }
          for (let py = s; py < 256; py += s) { x.beginPath(); x.moveTo(ox, oy + py); x.lineTo(ox + 512, oy + py); x.stroke(); }
          if (kind === 0) { x.lineWidth = 3.5; for (let px = 0; px < 512; px += s) for (let py = 0; py < 256; py += s) { x.beginPath(); x.moveTo(ox + px + s / 2, oy + py + 8); x.lineTo(ox + px + s - 8, oy + py + s / 2);
            x.lineTo(ox + px + s / 2, oy + py + s - 8); x.lineTo(ox + px + 8, oy + py + s / 2); x.closePath(); x.stroke(); } } }
        else if (kind === 1) { x.lineWidth = 5; for (let px = 26; px < 512; px += 26) { x.beginPath(); x.moveTo(ox + px, oy); x.lineTo(ox + px, oy + 256); x.stroke(); }
          x.lineWidth = 4; for (let k = 0; k < 9; k++) { const a = Math.PI + k / 8 * Math.PI; x.beginPath(); x.moveTo(ox + 256, oy + 250); x.lineTo(ox + 256 + Math.cos(a) * 220, oy + 250 + Math.sin(a) * 220); x.stroke(); }
          x.beginPath(); x.arc(ox + 256, oy + 250, 90, Math.PI, 0); x.stroke(); }
        else if (kind === 3) { x.lineWidth = 4; for (let k = -16; k < 32; k++) { x.beginPath(); x.moveTo(ox + k * 32, oy); x.lineTo(ox + k * 32 + 256, oy + 256); x.stroke(); x.beginPath(); x.moveTo(ox + k * 32 + 256, oy); x.lineTo(ox + k * 32, oy + 256); x.stroke(); } }
        else { x.lineWidth = 6; for (let px = 32; px < 512; px += 32) { x.beginPath(); x.moveTo(ox + px, oy); x.lineTo(ox + px, oy + 256); x.stroke(); }
          x.lineWidth = 7; x.beginPath(); x.moveTo(ox, oy + 128); x.lineTo(ox + 512, oy + 128); x.stroke(); }
        x.restore(); }
      return c;
    }
    function wACFront(seed) {
      const R = rng(seed), [c, x] = wCanvas(256, 176);
      x.fillStyle = '#d6d4cc'; x.fillRect(0, 0, 256, 176);
      x.fillStyle = '#26282a'; x.beginPath(); x.arc(96, 88, 70, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#b8b6ae'; x.lineWidth = 3; for (let r = 14; r < 72; r += 10) { x.beginPath(); x.arc(96, 88, r, 0, Math.PI * 2); x.stroke(); }
      x.lineWidth = 2.5; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; x.beginPath(); x.moveTo(96, 88); x.lineTo(96 + Math.cos(a) * 70, 88 + Math.sin(a) * 70); x.stroke(); }
      x.fillStyle = '#9c9a92'; for (let y = 22; y < 160; y += 10) x.fillRect(182, y, 58, 4);
      for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(60,50,40,${0.05 + R() * 0.12})`; x.fillRect(R() * 256, R() * 176, 2 + R() * 10, 2 + R() * 30); }
      const g = x.createLinearGradient(0, 120, 0, 176); g.addColorStop(0, 'rgba(70,58,44,0)'); g.addColorStop(1, 'rgba(70,58,44,0.45)'); x.fillStyle = g; x.fillRect(0, 120, 256, 56);
      return c;
    }
    function wRoller(seed) {
      const R = rng(seed), [c, x] = wCanvas(256, 256);
      for (let y = 0; y < 256; y += 16) { const g = x.createLinearGradient(0, y, 0, y + 16); g.addColorStop(0, '#d8d8d4'); g.addColorStop(0.45, '#f4f4f0'); g.addColorStop(0.7, '#9a9a96'); g.addColorStop(1, '#6a6a66');
        x.fillStyle = g; x.fillRect(0, y, 256, 16); }
      for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(50,40,30,${0.04 + R() * 0.1})`; x.fillRect(R() * 256, R() * 256, 1 + R() * 4, 6 + R() * 60); }
      return c;
    }
    function wGate() {
      const [c, x] = wCanvas(256, 256);
      x.strokeStyle = '#a8aeaa'; x.lineWidth = 7; for (let px = 16; px < 256; px += 32) { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 256); x.stroke(); }
      x.lineWidth = 4; for (let px = 16; px < 256; px += 32) for (let py = 0; py < 256; py += 64) { x.beginPath(); x.moveTo(px, py); x.lineTo(px + 32, py + 64); x.stroke(); x.beginPath(); x.moveTo(px + 32, py); x.lineTo(px, py + 64); x.stroke(); }
      return c;
    }
    function wAwning(a, b) {
      const [c, x] = wCanvas(256, 128);
      for (let px = 0; px < 256; px += 32) { x.fillStyle = (px / 32) % 2 ? a : b; x.fillRect(px, 0, 32, 128); }
      const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 128);
      for (let i = 0; i < 24; i++) { x.fillStyle = `rgba(40,30,20,${0.05 + (i % 5) * 0.02})`; x.fillRect((i * 53) % 256, (i * 29) % 128, 3, 20 + (i % 7) * 8); }
      return c;
    }
    /* A LAMPSHADE'S LINEN (CP5.1's pictures: the bedside shades were a plain cream cone, closed on top): an off-white weave,
       its threads each way with their slubs, the binding darker at both rims, one seam; wrapped once round the shade (u round
       it, v down it). Lit from inside, the same picture is its glow (emissiveMap), so the weave shows as a real shade's does */
    function wLinen() {
      const R = rng(55310), W = 1024, H = 256, [c, x] = wCanvas(W, H);
      x.fillStyle = '#efe3c9'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < W; i += 2) { const k = 0.05 + R() * 0.07; x.fillStyle = 'rgba(120,100,70,' + k.toFixed(3) + ')'; x.fillRect(i, 0, 1, H); }
      for (let j = 0; j < H; j += 2) { const k = 0.04 + R() * 0.06; x.fillStyle = 'rgba(255,250,235,' + k.toFixed(3) + ')'; x.fillRect(0, j, W, 1); }
      for (let i = 0; i < 900; i++) { const sx = R() * W, sy = R() * H, L = 4 + R() * 18;
        x.fillStyle = R() < 0.5 ? 'rgba(140,118,84,0.16)' : 'rgba(255,252,240,0.18)'; if (R() < 0.5) x.fillRect(sx, sy, L, 1); else x.fillRect(sx, sy, 1, L * 0.5); }
      const gb = (y0, y1, a) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(150,120,80,' + a + ')'); g.addColorStop(1, 'rgba(150,120,80,0)'); x.fillStyle = g; x.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
      x.fillStyle = 'rgba(170,140,95,0.55)'; x.fillRect(0, 0, W, 7); x.fillRect(0, H - 7, W, 7);
      gb(7, 20, 0.18); gb(H - 7, H - 20, 0.18);
      x.fillStyle = 'rgba(150,125,90,0.35)'; x.fillRect(W * 0.62, 0, 2, H); x.fillStyle = 'rgba(255,250,235,0.25)'; x.fillRect(W * 0.62 + 2, 0, 1, H);
      return c; }
    function wKerbRed() { const [c, x] = wCanvas(256, 32); x.fillStyle = '#d6d2c8'; x.fillRect(0, 0, 128, 32); x.fillStyle = '#9a2a24'; x.fillRect(128, 0, 128, 32);
      x.fillStyle = 'rgba(0,0,0,0.2)'; for (let i = 0; i < 40; i++) x.fillRect((i * 37) % 256, (i * 13) % 32, 6, 2); return c; }
    function wTower(seed, floors, bays, lit = 0.42) {
      const R = rng(seed), W = 1024, H = 2048, [c, x] = wCanvas(W, H);
      x.fillStyle = '#2a2723'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 5000; i++) { const g = 34 + R() * 20; x.fillStyle = 'rgba(' + (g + 6) + ',' + (g + 2) + ',' + (g - 4) + ',0.22)'; x.fillRect(R() * W, R() * H, 2 + R() * 7, 2 + R() * 7); }
      for (let i = 0; i < 70; i++) { const sx = R() * W, sy = R() * H * 0.85, gr = x.createLinearGradient(0, sy, 0, sy + 260 + R() * 420);
        gr.addColorStop(0, 'rgba(0,0,0,0.28)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(sx, sy, 3 + R() * 9, 700); }
      const fh = H / floors, bw = W / bays;
      for (let f = 0; f < floors; f++) {
        const y0 = f * fh;
        x.fillStyle = 'rgba(78,73,66,0.6)'; x.fillRect(0, y0 + fh * 0.8, W, fh * 0.2);
        for (let b = 0; b < bays; b++) {
          const wx = b * bw + bw * 0.13, wy = y0 + fh * 0.16, ww = bw * 0.74, wh = fh * 0.58;
          x.fillStyle = '#121212'; x.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
          if (R() < lit) {
            const cool = R() < 0.18, gr = x.createRadialGradient(wx + ww / 2, wy + wh * 0.45, 4, wx + ww / 2, wy + wh * 0.45, ww * 0.75);
            gr.addColorStop(0, cool ? '#e6ecff' : '#ffd9a0'); gr.addColorStop(1, cool ? '#8c98b4' : '#b8783e'); x.fillStyle = gr; x.fillRect(wx, wy, ww, wh);
            const cl = ww * (0.08 + R() * 0.38), cr = ww * (0.08 + R() * 0.38), cc = cool ? 'rgba(70,78,96,0.92)' : 'rgba(120,70,40,0.9)';
            x.fillStyle = cc; x.fillRect(wx, wy, cl, wh); x.fillRect(wx + ww - cr, wy, cr, wh);
            x.fillStyle = 'rgba(0,0,0,0.25)'; for (let k = 0; k < 6; k++) { x.fillRect(wx + (cl / 6) * k, wy, 2, wh); x.fillRect(wx + ww - cr + (cr / 6) * k, wy, 2, wh); }
          } else {
            const gr = x.createLinearGradient(0, wy, 0, wy + wh); gr.addColorStop(0, '#0d1118'); gr.addColorStop(0.75, '#141820'); gr.addColorStop(1, '#3a2a1c');
            x.fillStyle = gr; x.fillRect(wx, wy, ww, wh);
          }
          x.fillStyle = '#121212'; x.fillRect(wx + ww / 2 - 2, wy, 4, wh);
          if (R() < 0.32) { x.fillStyle = '#5e5c56'; x.fillRect(wx + ww * 0.58, wy + wh + 7, ww * 0.32, fh * 0.1); x.fillStyle = '#3a3936'; x.fillRect(wx + ww * 0.6, wy + wh + 10, ww * 0.12, fh * 0.07); }
        }
        for (let b = 0; b <= bays; b++) { x.fillStyle = 'rgba(16,15,13,0.75)'; x.fillRect(b * bw - 5, y0, 10, fh); }
      }
      return c;
    }
    /* (build 17) one long side of a train car at night: its body grey in the street's light, a stripe, two doors and its
       windows lit cool white, nearly empty (a seat's back here and there); drawn here */
    function wTrainSide(seed) {
      const R = rng(seed), W = 1024, H = 160, [c, x] = wCanvas(W, H);
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3a3d42'); gr.addColorStop(1, '#62656c'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1c4a86'; x.fillRect(0, H * 0.72, W, H * 0.07);
      const lit = (x0, x1, y0, y1) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#f2f6ff'); g.addColorStop(1, '#c8d2e6'); x.fillStyle = g; x.fillRect(x0, y0, x1 - x0, y1 - y0);
        x.fillStyle = 'rgba(70,84,110,0.5)'; for (let k = x0 + 10; k < x1 - 20; k += 44) if (R() < 0.35) x.fillRect(k, y1 - 18, 26, 18); };
      for (const dx of [190, 760]) { x.fillStyle = '#26282c'; x.fillRect(dx - 4, H * 0.12 - 4, 78, H * 0.6 + 8); lit(dx, dx + 34, H * 0.16, H * 0.52); lit(dx + 37, dx + 70, H * 0.16, H * 0.52); }
      for (const [a, b] of [[24, 176], [280, 744], [850, 1004]]) { for (let k = a; k < b; k += 116) { const e = Math.min(b, k + 104); x.fillStyle = '#26282c'; x.fillRect(k - 3, H * 0.2 - 3, e - k + 6, H * 0.34 + 6); lit(k, e, H * 0.2, H * 0.54); } }
      return c;
    }
    /* (build 17) a median's kerb painted in black and white blocks a metre each */
    function wKerbPaint() { const [c, x] = wCanvas(256, 32); x.fillStyle = '#d8d6d0'; x.fillRect(0, 0, 128, 32); x.fillStyle = '#16161a'; x.fillRect(128, 0, 128, 32);
      x.fillStyle = 'rgba(0,0,0,0.18)'; for (let i = 0; i < 40; i++) x.fillRect((i * 37) % 256, (i * 13) % 32, 6, 2); return c; }
    /* (build 17) the coffee shop's lit window beside the lobby: a warm room, its tables and chairs' dark shapes, a lamp or two,
       the glass's frames */
    function wShopGlow(seed) {
      const R = rng(seed), W = 512, H = 320, [c, x] = wCanvas(W, H);
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#d49a5c'); gr.addColorStop(0.55, '#a8683a'); gr.addColorStop(1, '#4a2c1a'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      for (const lx of [110, 300, 450]) { const g = x.createRadialGradient(lx, 60, 4, lx, 60, 90); g.addColorStop(0, 'rgba(255,236,190,0.95)'); g.addColorStop(1, 'rgba(255,236,190,0)'); x.fillStyle = g; x.fillRect(lx - 90, 0, 180, 160); }
      x.fillStyle = 'rgba(40,22,12,0.85)';
      for (let i = 0; i < 5; i++) { const tx = 40 + i * 95 + R() * 20; x.fillRect(tx, 215, 70, 8); x.fillRect(tx + 32, 223, 6, 60); x.fillRect(tx - 18, 230, 16, 50); x.fillRect(tx + 72, 230, 16, 50); }
      x.fillStyle = '#1a1612'; for (const fx of [0, 170, 340, W - 6]) x.fillRect(fx, 0, 6, H); x.fillRect(0, 0, W, 6); x.fillRect(0, H - 6, W, 6);
      return c;
    }
    function wExit() {
      const [c, x] = wCanvas(256, 96);
      x.fillStyle = '#0f8a3c'; x.fillRect(0, 0, 256, 96);
      x.fillStyle = '#f2fff4';
      /* the door, then the running figure (a few strokes: a head, a body leaning, two legs, two arms) */
      x.fillRect(176, 14, 46, 68); x.fillStyle = '#0f8a3c'; x.fillRect(182, 20, 34, 62); x.fillStyle = '#f2fff4';
      x.beginPath(); x.arc(118, 24, 9, 0, Math.PI * 2); x.fill();
      x.lineCap = 'round'; x.strokeStyle = '#f2fff4'; x.lineWidth = 11;
      const ln = (a, b, c2, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); };
      ln(112, 38, 98, 60); ln(98, 60, 116, 74); ln(116, 74, 112, 88); ln(98, 60, 84, 72); ln(84, 72, 70, 70); ln(110, 44, 126, 54); ln(110, 44, 92, 48);
      x.font = 'bold 22px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.fillText('EXIT', 18, 56);
      return c;
    }
    /* a bed's sheet: white cotton, a faint weave, soft creases */
    function wSheet(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#ecebe6'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.012 + r() * 0.012})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      for (let i = 0; i < 16; i++) { x.strokeStyle = `rgba(120,118,110,${0.05 + r() * 0.06})`; x.lineWidth = 2 + r() * 4; x.beginPath(); const a = r() * 256, b = r() * 256; x.moveTo(a, b); x.quadraticCurveTo(a + (r() - 0.5) * 120, b + (r() - 0.5) * 120, a + (r() - 0.5) * 200, b + (r() - 0.5) * 200); x.stroke(); }
      return c;
    }
    /* the lift's floor number (red figures on black): ONE picture for every display, drawn again when the
       number changes (liftNum) */
    const LIFTNUM = { cv: null, x: null, tx: null, text: '' };
    { const [c, x] = wCanvas(128, 64); LIFTNUM.cv = c; LIFTNUM.x = x; LIFTNUM.tx = tex(new THREE.CanvasTexture(c)); LIFTNUM.tx.colorSpace = THREE.SRGBColorSpace; }
    function liftNum(text, dir = 0) {
      text = String(text); const key = text + '|' + dir; if (key === LIFTNUM.text) return; LIFTNUM.text = key;
      const x = LIFTNUM.x; x.fillStyle = '#080404'; x.fillRect(0, 0, 128, 64);
      x.fillStyle = '#ff3a1e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 46px Arial, Helvetica, sans-serif'; x.fillText(text, 78, 35);
      if (dir) { x.beginPath(); if (dir > 0) { x.moveTo(22, 44); x.lineTo(42, 44); x.lineTo(32, 20); } else { x.moveTo(22, 22); x.lineTo(42, 22); x.lineTo(32, 46); } x.closePath(); x.fill(); }
      LIFTNUM.tx.needsUpdate = true;
    }
    liftNum('9');

    /* ---------------------------------------------- THIS HOTEL'S OWN SURFACES (each painted at its real size, as the helpers
       above lay a picture by the world's metres). An older mid-range Bangkok hotel (the plan's 6.1): a deep red carpet with a
       gold pattern in its corridors, cream textured wallpaper over a dark wood wainscot, dark wood doors with brass number
       plates, brushed steel and brass at the lift; the rooms a soft beige with a low brown carpet, white sheets, a padded
       headboard, heavy curtains. (M4 reads every surface against the real kind of place before it is called finished) */
    /* THE CORRIDOR'S CARPET: a deep red ground, a gold trellis of small diamonds, a medallion in every second square, worn
       paler down the middle where people walk (the picture is a metre square; it wraps with no seam) */
    function wCarpet(seed, ground = [118, 22, 26], gold = [196, 150, 72]) {
      const [c, x] = wCanvas(512, 512), r = rng(seed), [R, G, Bl] = ground;
      x.fillStyle = `rgb(${R},${G},${Bl})`; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 9000; i++) { const k = 0.7 + r() * 0.6; x.fillStyle = `rgba(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0},0.5)`; x.fillRect(r() * 512, r() * 512, 1, 1 + r() * 2); }
      const [gr, gg, gb] = gold, S = 128;
      x.strokeStyle = `rgba(${gr},${gg},${gb},0.85)`; x.lineWidth = 3;
      for (let i = -1; i <= 4; i++) for (let j = -1; j <= 4; j++) {
        const cx = i * S + S / 2, cy = j * S + S / 2;
        x.beginPath(); x.moveTo(cx, cy - S / 2); x.lineTo(cx + S / 2, cy); x.lineTo(cx, cy + S / 2); x.lineTo(cx - S / 2, cy); x.closePath(); x.stroke();
        if ((i + j) % 2 === 0) { x.fillStyle = `rgba(${gr},${gg},${gb},0.8)`;
          for (let a = 0; a < 8; a++) { x.beginPath(); x.ellipse(cx + Math.cos(a * Math.PI / 4) * 14, cy + Math.sin(a * Math.PI / 4) * 14, 9, 4, a * Math.PI / 4, 0, Math.PI * 2); x.fill(); }
          x.beginPath(); x.arc(cx, cy, 6, 0, Math.PI * 2); x.fill(); }
        else { x.fillStyle = `rgba(${gr},${gg},${gb},0.55)`; x.beginPath(); x.arc(cx, cy, 4, 0, Math.PI * 2); x.fill(); }
      }
      wSpots(x, 512, 512, r, 60, 0.05, 20, 80);
      return c;
    }
    /* a room's low-pile carpet: warm brown, a fine loop, soft wear */
    function wPile(seed, base = [122, 96, 72]) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = `rgb(${R},${G},${Bl})`; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 7000; i++) { const k = 0.78 + r() * 0.44; x.fillStyle = `rgba(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0},0.6)`; x.fillRect(r() * 256, r() * 256, 1, 1); }
      wSpots(x, 256, 256, r, 40, 0.05, 16, 60);
      return c;
    }
    /* textured wallpaper: a fine vertical weave in its colour, soft spots */
    function wPaper(hex, seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.015 + r() * 0.02})`; x.fillRect(i, 0, 1, 256); }
      for (let i = 0; i < 256; i += 3) { x.fillStyle = `rgba(255,255,255,${0.01 + r() * 0.015})`; x.fillRect(0, i, 256, 1); }
      wSpots(x, 256, 256, r, 80, 0.012);
      return c;
    }
    /* a padded headboard's cloth: a soft grey-beige weave, its buttons' dimples in a grid */
    function wPadded(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#9a8e80'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.03})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const cx = 32 + i * 64 + (j % 2) * 32, cy = 32 + j * 64;
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, 26); g.addColorStop(0, 'rgba(0,0,0,0.35)'); g.addColorStop(0.25, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = g; x.fillRect(cx - 26, cy - 26, 52, 52); }
      return c;
    }
    /* polished stone (the lobby's floor): big cream slabs, their faint veins, a thin dark joint */
    function wStone(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#8e806c'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const k = 0.94 + r() * 0.1;
        x.fillStyle = `rgb(${(214 * k) | 0},${(202 * k) | 0},${(184 * k) | 0})`; x.fillRect(i * 256 + 0.75, j * 256 + 0.75, 254.5, 254.5);
        for (let v = 0; v < 7; v++) { let px = i * 256 + r() * 256, py = j * 256 + r() * 256; const a0 = r() * Math.PI;
          x.strokeStyle = `rgba(150,130,110,${0.12 + r() * 0.14})`; x.lineWidth = 0.6 + r() * 1.4; x.beginPath(); x.moveTo(px, py);
          for (let s = 0; s < 20; s++) { const a = a0 + (r() - 0.5) * 0.9; px += Math.cos(a) * 9; py += Math.sin(a) * 9; x.lineTo(px, py); } x.stroke(); } }
      wSpots(x, 512, 512, r, 50, 0.012, 30, 110);
      return c;
    }
    const mCorFloor = M({ map: wPic(wCarpet(55001), 1.0, 1.0), roughness: 0.95, emissive: 0x0c0404 });
    const mCorFloor12 = M({ map: wPic(wCarpet(55031, [56, 66, 84], [170, 176, 186]), 1.0, 1.0), roughness: 0.95, emissive: 0x04060a });
    const mRoomFloor = M({ map: wPic(wPile(55002), 1.2, 1.2), roughness: 0.96, emissive: 0x0a0806 });
    const mRoomFloor12 = M({ map: wPic(wPile(55032, [104, 108, 112]), 1.2, 1.2), roughness: 0.96, emissive: 0x08080a });
    const mCorWall = M({ map: wPic(wPaper('#d6c4a2', 55003), 1.2, 1.2), roughness: 0.9, emissive: 0x0e0c08 });
    const mCorWall12 = M({ map: wPic(wPaper('#c8ccd0', 55033), 1.2, 1.2), roughness: 0.9, emissive: 0x0a0c0e });
    const mCorDado = M({ map: wPic(wBoardsUp(55004, [74, 46, 30], 64), 1.0, 1.0), roughness: 0.6, emissive: 0x070403 });
    const mCorDado12 = M({ map: wPic(wBoardsUp(55034, [126, 104, 82], 64), 1.0, 1.0), roughness: 0.6, emissive: 0x080604 });
    /* (M7: under the lamps' warm light the ceiling read as a cold grey slab beside the warm walls in every room picture: its
       own faint light warm, as the walls' is) */
    const mCeil = M({ map: wPic(wPaint('#e8e4da', 55005, 60, 0.008), 1.5, 1.5), roughness: 0.95, emissive: 0x15100b });
    /* (M7, the endings' pictures from inside 916: the leaf's boards read as a wall of small wooden bricks; a hotel's door is one
       veneered leaf, as the furniture is since build 7) */
    const mDoorWood = M({ map: wPic(wVeneer(55006, [72, 44, 28]), 1.0, 1.0), roughness: 0.5, emissive: 0x070403 });
    const mFrame = M({ color: 0x3a2416, roughness: 0.55, emissive: 0x050302 });
    const mSkirt = M({ color: 0x2e1c12, roughness: 0.6 });
    const mBrass = M({ color: 0xc8a050, roughness: 0.32, metalness: 0.8, emissive: 0x241a08 });
    const mSteel = M({ map: wPic(wBrushed(55007), 0.8, 1.6), roughness: 0.38, metalness: 0.65, emissive: 0x141414 });
    const mSteelDark = M({ color: 0x3a3c40, roughness: 0.45, metalness: 0.6 });
    const mReader = M({ color: 0x08090b, roughness: 0.12, metalness: 0.3, emissive: 0x020203 });
    /* (M7, the opening's close look at his lock as his card is read: the reader's glass was plain black. A real one has its
       mark printed on the glass in pale grey: a card, its chip, and the three arcs of a reader that is touched. Drawn here,
       laid on the glass of every door's lock as a quad of its own) */
    function wReaderMark() {
      const [c, x] = wCanvas(96, 160); x.clearRect(0, 0, 96, 160);
      x.strokeStyle = 'rgba(214,218,224,0.78)'; x.fillStyle = 'rgba(214,218,224,0.78)'; x.lineWidth = 5; x.lineCap = 'round';
      /* the three arcs, opening upward over the card */
      for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(48, 74, 16 + i * 11, Math.PI * 1.22, Math.PI * 1.78); x.stroke(); }
      /* the card, upright, its corners round, its chip */
      const cx = 24, cy = 82, cw = 48, ch = 64, r = 7;
      x.beginPath(); x.moveTo(cx + r, cy); x.lineTo(cx + cw - r, cy); x.quadraticCurveTo(cx + cw, cy, cx + cw, cy + r); x.lineTo(cx + cw, cy + ch - r);
      x.quadraticCurveTo(cx + cw, cy + ch, cx + cw - r, cy + ch); x.lineTo(cx + r, cy + ch); x.quadraticCurveTo(cx, cy + ch, cx, cy + ch - r);
      x.lineTo(cx, cy + r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.closePath(); x.lineWidth = 4; x.stroke();
      x.fillRect(cx + 9, cy + 14, 14, 11);
      return c;
    }
    const mReaderMark = M({ map: tex(done(THREE, wReaderMark(), false)), transparent: true, depthWrite: false, roughness: 0.3, metalness: 0, emissive: 0x0c0c0d });
    const LED55 = { idle: [0x1a0504, 0x3a0806], go: [0x0c3a18, 0x3cff78] };
    const mLedIdle = M({ color: LED55.idle[0], roughness: 0.3, emissive: LED55.idle[1] });
    const mFireDoor = M({ map: wPic(wPaint('#6f7d74', 55008, 90, 0.02), 1.0, 1.0), roughness: 0.6, metalness: 0.2, emissive: 0x060807 });
    const mRoomWall = M({ map: wPic(wPaper('#e0d4bc', 55009), 1.2, 1.2), roughness: 0.9, emissive: 0x0e0a06 });
    const mRoomWall12 = M({ map: wPic(wPaper('#d4d8da', 55039), 1.2, 1.2), roughness: 0.9, emissive: 0x0a0c0e });
    const mWood = M({ map: wPic(wVeneer(55010, [96, 62, 38]), 1.0, 1.0), roughness: 0.42, emissive: 0x070403 });   // (build 7: a veneer, not the floor's boards)
    const mShelfIn = M({ color: 0x1c130c, roughness: 0.85 });                                                       // (an open shelf's shadowed inside)
    const mGlassCup = M({ color: 0xdfe8ea, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.32, depthWrite: false });   // (her water glass)
    const mWaterIn = M({ color: 0xb8ccd2, roughness: 0.05, transparent: true, opacity: 0.38, depthWrite: false });
    const mPadded = M({ map: wPic(wPadded(55011), 0.6, 0.6), roughness: 0.92, emissive: 0x0a0908 });
    const mSheet = M({ map: wPic(wSheet(55012), 1.2, 1.2), roughness: 0.92, emissive: 0x161614 });
    const mRunner = M({ color: 0x6a2a24, roughness: 0.9, emissive: 0x080302 });
    const mCurtain = M({ map: wPic(wCurtain('#8a7456', 55013), 1.0, 2.0), roughness: 0.95, emissive: 0x080604, side: THREE.DoubleSide });
    const mSheer = M({ color: 0xece6da, roughness: 0.9, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false });   // (build 7: at 0.5 it washed the city grey)
    const mGlass = M({ color: 0x0c1420, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 0.1 });
    /* THE MIRROR'S GLASS (until M4 lays the room behind it: the plan's 6.2): dark and bright-edged, as a mirror at night is */
    const mMirror = M({ color: 0x2a3038, roughness: 0.06, metalness: 0.9, emissive: 0x06080a });
    const mGilt = M({ color: 0xa88a52, roughness: 0.38, metalness: 0.7, emissive: 0x140e06 });
    const mAlu = M({ color: 0x9a9c98, roughness: 0.4, metalness: 0.6 });
    const mWhite = M({ color: 0xe8e6e0, roughness: 0.5, emissive: 0x101010 });
    const mPlastic = M({ color: 0xd6d4cc, roughness: 0.45 });
    const mTVBlack = M({ color: 0x0c0c0e, roughness: 0.3, metalness: 0.2 });
    const mScreen = M({ color: 0x05070a, roughness: 0.15, metalness: 0.2 });
    const linenTex = tex(done(THREE, wLinen(), false)); linenTex.anisotropy = 8;
    const mLampShade = M({ color: 0xf0e2c4, map: linenTex, roughness: 0.92, emissive: 0x806030, emissiveMap: linenTex, side: THREE.DoubleSide });
    const mBulb = B({ color: 0xfff2d0 });
    /* (M7: the fallen mirror's pieces read as white paper triangles on the dark table: glass lying flat shows the dark room over
       it, and only a piece here and there the light; three in nine catch it) */
    const mShard = B({ color: 0x6a7179, side: THREE.DoubleSide }), mShardDark = B({ color: 0x272c32, side: THREE.DoubleSide });
    /* (the air conditioner: a warm white plastic, its front panel a little glossier, its slots dark, its one lamp green) */
    const mACw = M({ color: 0xe9e6de, roughness: 0.42, emissive: 0x0e0e0c }), mACp = M({ color: 0xf1efe9, roughness: 0.28, emissive: 0x101010 });
    const mACslot = M({ color: 0x1b1b1a, roughness: 0.85 }), mACled = B({ color: 0x5cff9a });
    const mExit = B({ map: tex(done(THREE, wExit(), false)) });
    /* THE HOTEL'S SIGNS (build 14; props/signs.py: Thai and English drawn into one picture, never left to a phone's fonts,
       R49 of e5c2): each sign a part of the one sheet, its box as signs.py prints it (v from the picture's top); the card's
       hole for a lever cut out (alpha) */
    const SIGN55 = { plan9: [0.0, 0.0, 0.58594, 0.27865], plan12: [0.0, 0.27995, 0.58594, 0.55859], hose: [0.58789, 0.0, 0.99805, 0.35156],
                     ext: [0.58789, 0.35286, 0.99805, 0.53516], dnd: [0.0, 0.5599, 0.17578, 0.8724], lift: [0.17969, 0.5599, 0.58984, 0.69661],
                     hotel: [0.17969, 0.70312, 0.99609, 0.89844],
                     faces: [[0.06934, 0.90495, 0.19043, 0.98568], [0.31738, 0.90495, 0.43848, 0.98568], [0.56543, 0.90495, 0.68652, 0.98568], [0.81348, 0.90495, 0.93457, 0.98568]],
                     plaques: [[0.04688, 0.98568, 0.21289, 0.9987], [0.29492, 0.98568, 0.46094, 0.9987], [0.54297, 0.98568, 0.70898, 0.9987], [0.79102, 0.98568, 0.95703, 0.9987]],
                     reception: [0.58984, 0.53776, 0.99805, 0.70052] };   // (signs.py's clock0..3, plaque0..3 as two lists)
    const mSigns = M({ color: 0x2a2a2a, roughness: 0.55, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0x0e0e0e });
    const mSignsLit = B({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false });   // (build 17: the roof's lit sign)
    mSignsLit.visible = false;                                                                           // (drawn only once its picture has landed)
    if (have('w55signs')) loadImageTexture('w55signs', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8; mSigns.map = t; mSigns.color.setHex(0xe8e8e8); mSigns.needsUpdate = true;
      mSignsLit.map = t; mSignsLit.visible = true; mSignsLit.needsUpdate = true; }).catch(() => {});
    else waiting.add('w55signs');
    /* the corridor's fittings (build 14): the fire hose reel's cabinet and the extinguisher's red steel, the hose and the
       valve's black, the smoke detector's lamp, the air's slots */
    const mFireRed = M({ color: 0xa8161a, roughness: 0.34, metalness: 0.3, emissive: 0x140303 });
    const mBlackRub = M({ color: 0x121214, roughness: 0.65 });
    const mLedRed = B({ color: 0xff3424 });
    const mSlot = M({ color: 0x141414, roughness: 0.9 });
    /* where the hose reel (the left wall) and the extinguisher (the right) hang on each floor, each in a stretch of wall no
       door's frame reaches (signs.py draws each floor's evacuation plan with them where they are) */
    const FIT55 = { 9: { hose: -12.6, ext: -17.6, tray: 911, cart: -20.6 }, 12: { hose: -8.4, ext: -16.8 } };
    const mTrayBlk = M({ color: 0x1e1814, roughness: 0.32 });
    const mPlate = M({ color: 0xf0ede6, roughness: 0.18, side: THREE.DoubleSide, emissive: 0x0e0e0e });
    const mNapkin = M({ color: 0xe8e4dc, roughness: 0.95, emissive: 0x0c0c0c });
    const mLiftNum = B({ map: LIFTNUM.tx });
    const mStone = M({ map: wPic(wStone(55014), 2.4, 2.4), roughness: 0.16, metalness: 0.1, emissive: 0x0c0a08 });
    const mLobbyWall = M({ map: wPic(wPaper('#dcccb0', 55015), 1.2, 1.2), roughness: 0.9, emissive: 0x100e0a });
    const mDeskWood = M({ map: wPic(wBoards(55016, [80, 50, 30], 24), 1.2, 1.2), roughness: 0.45, emissive: 0x070403 });
    const mDeskTop = M({ color: 0x1e1a16, roughness: 0.2, metalness: 0.1 });
    /* (R33, the AAA pass's A4: the road wet after rain, a little darker and smoother) */
    const mAsphalt = M({ map: wPic(wAsphalt(55022), 3.0, 3.0), color: 0xc4c4c4, roughness: 0.5 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [128, 124, 116], '#4c4a46', 55021, 0.1, 8), 1.0, 1.0), roughness: 0.85 });
    const mKerb = M({ color: 0x8a8880, roughness: 0.85 });
    const mConcrete = M({ map: wPic(wConcrete(55023), 3.0, 3.0), roughness: 0.9, emissive: 0x060606 });
    /* (build 17) the street's own: the porch's pale stone, the median's painted kerbs, the road's lines, galvanised poles, the
       sodium lamps' lit lenses and the porch's lit discs, the coffee shop's lit window, the trolley's red carpet, the
       train's body; the lit sign on the roof is the signs' sheet drawn with no light of the world's (its letters' glow) */
    const mStonePale = M({ map: wPic(wPaint('#c4b69e', 55024, 90, 0.012), 1.2, 1.2), roughness: 0.38, emissive: 0x0c0a08 });
    const mKerbPaint = M({ map: wPic(wKerbPaint(), 2.0, 0.3), roughness: 0.8, emissive: 0x080808 });
    const mLine = M({ color: 0xd8d8d0, roughness: 0.7, emissive: 0x0a0a0a });
    const mGalv = M({ color: 0x6c7074, roughness: 0.5, metalness: 0.6, emissive: 0x08080a });
    const mSodium = B({ color: 0xffc070 });
    const mSodiumWarm = B({ color: 0xfff0d8 });
    const mShopGlow = B({ map: tex(done(THREE, wShopGlow(55320), false)) });
    const mCarpetRed = M({ color: 0x7a1820, roughness: 0.95 });
    const mMonitor = B({ color: 0x2c3a52 });                     // (the clerk's monitor, on, seen from his side)
    const mCeladon = M({ color: 0x8fae9a, roughness: 0.22, metalness: 0.05, side: THREE.DoubleSide });
    /* (build 21) THE LOBBY'S CEILING: its own plaster, a touch brighter than the rooms' (the floor and the cove give it back
       their light), its cove's lit face (warm where the hidden strip is, falling off toward the tray), the glow the cove lays
       on the tray (a linear fall-off, bright along its edge), and the seating's rug: a deep red Thai-style weave, its gold
       border, a lozenge medallion and its corners, a little worn where feet go */
    const mLobCeil = M({ map: wPic(wPaint('#e8e4da', 55026, 60, 0.008), 1.5, 1.5), roughness: 0.95, emissive: 0x2a2620 });
    const mCove = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(8, 128); const g = x.createLinearGradient(0, 128, 0, 0);
      g.addColorStop(0, '#f6dcb2'); g.addColorStop(0.35, '#c8ae88'); g.addColorStop(1, '#5e5446'); x.fillStyle = g; x.fillRect(0, 0, 8, 128); return c; })(), false)) });
    const coveTex = (() => { const [c, x] = wCanvas(8, 128); const g = x.createLinearGradient(0, 128, 0, 0);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.45)'); g.addColorStop(0.6, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 8, 128); return tex(done(THREE, c, false)); })();
    const mRug = M({ map: tex(done(THREE, wRug(55320), false)), roughness: 0.96, emissive: 0x0a0605 });
    const mSoffit = M({ map: wPic(wPaint('#d8d2c6', 55025, 60, 0.008), 1.5, 1.5), roughness: 0.9, emissive: 0x16140f });
    const mTrainBody = M({ color: 0x4a4e54, roughness: 0.4, metalness: 0.5, emissive: 0x0a0a0c });
    const mNight = B({ color: 0x0a0d16 });
    /* the street is painted darker than the inside (the scene's light is one for the whole chapter, and the inside's look is
       the one it is set for: a film set painted at half the brightness wanted, CLAUDE.md) */
    for (const m of [mAsphalt, mPave, mKerb, mConcrete]) m.color.multiplyScalar(0.55);

    /* ---------------------------------------------- THE GEOMETRY'S HELPERS (episode 5 chapter 2's own, copied as they stand) */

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
    /* a quad showing one PART of a picture (a sign in the signs' sheet, SIGN55): `r` its box [u0, v0, u1, v1], v from the
       picture's TOP (a picture loaded as an ImageBitmap keeps its top at v 0); a its bottom left as it is read */
    function quadPart(mat, a, b, c, d, r) {
      const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const [u0, v0, u1, v1] = r, nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[u0, v1], [u1, v1], [u1, v0], [u0, v1], [u1, v0], [u0, v0]];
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
    /* a mesh switched by a look (a lit tube, a lit window): shown and hidden with it */
    const looked = [];

    /* ---------------------------------------------- the groups, each place's own (the world's tick draws each only while the
       lens stands in it: worldTick) */
    const g9 = new THREE.Group(); g9.name = 'the ninth floor'; world.add(g9);
    const g12 = new THREE.Group(); g12.name = 'the twelfth floor'; world.add(g12);
    const gL = new THREE.Group(); gL.name = 'the street and the lobby'; world.add(gL);
    const groupAt = (x, z) => (z > 40 ? gL : z < -40 ? g12 : g9);
    const sideOf = (x, z = 0) => groupAt(x, z);
    const things = {};
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || groupAt(x, z) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }

    /* ================================================================ A DOOR'S LEAF (dark wood, its brass number at eye
       height, a lever handle, the peephole), built in its pivot's frame: the hinge at the origin, the leaf running along +z,
       its corridor face toward -x (`side` 1, a door in the right-hand wall) or +x (-1, the left). Static leaves are merged
       with their floor; the doors the story opens are their own groups on pivots */
    const plateMats = new Map();
    function plateMat(no) { let m = plateMats.get(no); if (!m) { m = M({ map: tex(done(THREE, wPlate(String(no), 55100 + no), false)), roughness: 0.35, metalness: 0.7, emissive: 0x201608 }); plateMats.set(no, m); } return m; }
    /* (R20) THE CARD LOCK on a room door's corridor face, as a real hotel's is: a brushed plate round the lever's root, the
       reader's dark glass above the lever, the reader's small lamp over the glass (dim until a card is read: a door the story
       opens has a lamp of its own, `led`, turned green by WORLD.doorLed). Its measures, shared with WORLD.doorReader so a
       film holds a card to the glass drawn here: along the leaf `back` from its latch edge; the plate `ph` tall about `py`,
       `pw` wide, `pt` thick; the glass `gh` by `gw` about `gy`; the lamp at `ly` */
    const LOCK55 = { back: 0.08, py: 1.04, ph: 0.30, pw: 0.066, pt: 0.009, gy: 1.115, gh: 0.085, gw: 0.05, ly: 1.18, leafT: 0.045 };
    function leafAt(side, no, x, z, led) {
      const w = DOOR_W - 0.012, h = DOOR_H - 0.008, t = 0.045, fx = -side * (t / 2 + 0.001);
      rbox(mDoorWood, x, h / 2, z + w / 2, t, h, w, 0.006);
      /* (two shallow panels on each face, a darker line round each) */
      for (const s of [-1, 1]) {
        boxW(mFrame, x + s * (t / 2 + 0.0015), 1.55, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
        boxW(mFrame, x + s * (t / 2 + 0.0015), 0.92, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
      }
      /* the number, the peephole, the lever on the corridor side; the lever inside too */
      const pz = z + w / 2, px = x + fx - side * 0.002;
      /* (M9, the opening's close look at his lock, 18 Dec 2026: the number and the reader's mark were wound to face INTO the
         leaf, so neither was ever drawn from the corridor: no door in the hotel showed its number. A quad here is seen from
         the side its corners run anticlockwise; from the corridor of a door with `side` 1 (its face toward -x) +z is on
         the right, so its first corner is the low one at -z) */
      /* (and above the upper panel's line, 1.55 m, whose strip stands 3 mm proud as the plate does: the line ran across the
         plate's foot, seen once the numbers showed) */
      if (no) { const pm = plateMat(no); if (side < 0) quadUV(pm, [px, 1.575, pz + 0.08], [px, 1.575, pz - 0.08], [px, 1.655, pz - 0.08], [px, 1.655, pz + 0.08]);
                 else quadUV(pm, [px, 1.575, pz - 0.08], [px, 1.575, pz + 0.08], [px, 1.655, pz + 0.08], [px, 1.655, pz - 0.08]); }
      /* (R50, Chad, 12 Dec 2026: "Why is the doorhole mounted like that for every room? It does not make sense": it was a brass
         cylinder standing UP out of the face, its round end to the ceiling, a peg. A real door viewer goes THROUGH the door:
         on the corridor face a low brass rim round a small dark lens, flush with the face; on the room face its eyepiece, a
         wider cap a centimetre proud with the lens in it; both on one line through the leaf at the same height) */
      { const fo = x - side * (t / 2), fi = x + side * (t / 2);
        latheX(mBrass, [[0.0135, 0], [0.0135, 0.0018], [0.0105, 0.0042], [0.0062, 0.0048]], fo, 1.42, pz, -side, 18);
        latheX(mReader, [[0.0062, 0.0047], [0.0001, 0.0049]], fo, 1.42, pz, -side, 18);
        latheX(mBrass, [[0.0165, 0], [0.0165, 0.007], [0.0135, 0.0105], [0.0075, 0.0112]], fi, 1.42, pz, side, 18);
        latheX(mReader, [[0.0075, 0.0111], [0.0001, 0.0114]], fi, 1.42, pz, side, 18); }
      for (const s of [-1, 1]) { const lx = x + s * (t / 2 + 0.03);
        bar(mBrass, [x + s * (t / 2), 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.08], 0.009, 8);
        bar(mBrass, [lx, 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.2], 0.009, 8); }
      { const L = LOCK55, fz = x - side * (t / 2), cz = z + w - L.back;
        rbox(mSteel, fz - side * L.pt / 2, L.py, cz, L.pt, L.ph, L.pw, 0.003);
        rbox(mReader, fz - side * (L.pt + 0.0006), L.gy, cz, 0.0012, L.gh, L.gw, 0.0005);
        /* (its mark on the glass, 0.8 mm off it, read the right way round from the corridor) */
        { const mx = fz - side * (L.pt + 0.0020), hh = L.gh * 0.36, hw = L.gw * 0.33;
          if (side < 0) quadUV(mReaderMark, [mx, L.gy - hh, cz + hw], [mx, L.gy - hh, cz - hw], [mx, L.gy + hh, cz - hw], [mx, L.gy + hh, cz + hw]);
          else quadUV(mReaderMark, [mx, L.gy - hh, cz - hw], [mx, L.gy - hh, cz + hw], [mx, L.gy + hh, cz + hw], [mx, L.gy + hh, cz - hw]); }
        rbox(led || mLedIdle, fz - side * (L.pt + 0.0008), L.ly, cz, 0.0016, 0.008, 0.008, 0.0007); }
    }
    /* the architrave round an opening on one face of a wall along z (at x `fx`, `f` the way that face looks: 1 +x, -1 -x) */
    function archZ(fx, f, z0, z1, h) {
      const t = 0.022, xx = fx + f * t / 2;
      boxW(mFrame, xx, h / 2, z0 - 0.035, t, h, 0.07, 63); boxW(mFrame, xx, h / 2, z1 + 0.035, t, h, 0.07, 63);
      boxW(mFrame, xx, h + 0.035, (z0 + z1) / 2, t, 0.07, z1 - z0 + 0.14, 63);
    }
    function archX(fz, f, x0, x1, h, mat = mFrame) {
      const t = 0.022, zz = fz + f * t / 2;
      boxW(mat, x0 - 0.035, h / 2, zz, 0.07, h, t, 63); boxW(mat, x1 + 0.035, h / 2, zz, 0.07, h, t, 63);
      boxW(mat, (x0 + x1) / 2, h + 0.035, zz, x1 - x0 + 0.14, 0.07, t, 63);
    }

    /* ================================================================ A FLOOR (real hotels' floors are the same, so one kit
       for the ninth and the twelfth, each in its own paint: `mo` its floor, wall and dado): its corridor, its doors, its
       lift, its wall lamps. `P` the floor's origin; `opens` the doors the story opens (their own pivots) */
    const FLOORS = {};
    function floorKit(F, P, G, opens, mo = {}) {
      const mCF = mo.floor || mCorFloor, mCW = mo.wall || mCorWall, mCD = mo.dado || mCorDado;
      const X = P.x, Z = P.z, H = COR.h, wd = COR.wall, zl = Z + COR.zl, ze = Z + COR.ze;
      const R = { F, P, G, lamps: [], doors: {}, lift: null };
      floor(mCF, X + COR.x0, ze, X + COR.x1, zl, 0);
      ceilQ(mCeil, X + COR.x0, ze, X + COR.x1, zl, H);
      /* the side walls: a dark wood wainscot to 1.0, wallpaper above; each room's door in its opening (odd numbers on the
         left, even on the right, from the lift down: x01 nearest it); a solid in every opening the story never opens */
      const ops = BAYS.map((b, i) => ({ a0: Z + doorZ(i, F) - DOOR_W / 2, a1: Z + doorZ(i, F) + DOOR_W / 2, y0: 0, y1: DOOR_H }));
      for (const side of [-1, 1]) {
        const mid = side < 0 ? X + COR.x0 - wd / 2 : X + COR.x1 + wd / 2, sides = side < 0 ? 1 : 2, face = side < 0 ? X + COR.x0 : X + COR.x1;
        wallRun(mCD, 'z', mid, wd, ze, zl, 0, 1.0, ops, { sides });
        wallRun(mCW, 'z', mid, wd, ze, zl, 1.0, H, ops, { sides, solid: false });
        /* the dado's rail and the skirting, between the doors. (R18, his phone picture: a dark bar straight across 304's open
           doorway at waist height. The doors' openings were walked in the order of the bays, from the lift DOWN the corridor,
           while this walk goes UP it from the far end: the first door's gap ran the rail from the far end to the door nearest
           the lift, and the end ran it back again, so the rail and the skirting crossed EVERY door, twice over most of the
           corridor, in the same place. wallRun sorts its openings; this walk now does too) */
        let at = ze;
        for (const op of ops.slice().sort((p, q) => p.a0 - q.a0).concat([{ a0: zl, a1: zl }])) {
          if (op.a0 - at > 0.05) { boxW(mFrame, face - side * 0.012, 1.0, (at + op.a0) / 2, 0.024, 0.035, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16);
                                   boxW(mSkirt, face - side * 0.008, 0.05, (at + op.a0) / 2, 0.016, 0.1, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16); }
          at = op.a1; }
        BAYS.forEach((b, i) => {
          const no = F * 100 + 2 * i + (side < 0 ? 1 : 2), zc = Z + doorZ(i, F), key = String(no);
          archZ(face, -side, zc - DOOR_W / 2, zc + DOOR_W / 2, DOOR_H);
          /* (M7: on the room's face the leaf stood in a bare hole in the plaster, no casing round it (the endings' pictures from
             inside 916): the corridor's architrave laid on that face too, its hinge side 2 cm wider of the opening so the leaf,
             opened into the room on its pivot at the opening's edge, clears it) */
          { const rf = face + side * wd, t = 0.022, xx = rf + side * t / 2, z0 = zc - DOOR_W / 2, z1 = zc + DOOR_W / 2;
            boxW(mFrame, xx, DOOR_H / 2, z0 - 0.055, t, DOOR_H, 0.07, 63); boxW(mFrame, xx, DOOR_H / 2, z1 + 0.035, t, DOOR_H, 0.07, 63);
            boxW(mFrame, xx, DOOR_H + 0.035, (z0 - 0.02 + z1) / 2, t, 0.07, z1 - z0 + 0.16, 63); }
          /* (and its stop: the leaf shuts against a strip round the opening on its corridor side, which closes the 6 mm either
             side of the leaf that the corridor's carpet and light showed through from the room, build 60's desktop picture; on
             the corridor side of the shut leaf, so the leaf swings away from it into the room) */
          { const lxs = face + side * (wd - 0.03), sx = lxs - side * 0.03, z0 = zc - DOOR_W / 2, z1 = zc + DOOR_W / 2;
            boxW(mFrame, sx, DOOR_H / 2, z0 + 0.012, 0.015, DOOR_H, 0.024, 63); boxW(mFrame, sx, DOOR_H / 2, z1 - 0.012, 0.015, DOOR_H, 0.024, 63);
            boxW(mFrame, sx, DOOR_H - 0.012, zc, 0.015, 0.024, DOOR_W, 63); }
          /* (R14, photographed on a phone: the wall's own thickness under every door had no floor, the sky's colour showing in
             a strip at its foot, 12 cm across under an open door (304's, looked down at from inside it) and 7 in front of a
             shut one: a threshold of the frame's wood laid across it, 4 mm proud of both floors (v19.3: never a plane with
             another) and a centimetre onto each) */
          { const xa = side > 0 ? X + COR.x1 - 0.01 : X + COR.x0 - wd - 0.01, xb = side > 0 ? X + COR.x1 + wd + 0.01 : X + COR.x0 + 0.01;
            boxW(mFrame, (xa + xb) / 2, 0.002, zc, xb - xa, 0.004, DOOR_W, 16); }
          /* the leaf recessed to the room's side of the wall; a door the story opens hangs on its own pivot */
          const lx = side > 0 ? X + COR.x1 + wd - 0.03 : X + COR.x0 - wd + 0.03;
          if (opens.includes(no)) {
            const piv = new THREE.Group(); piv.position.set(lx, 0, zc - DOOR_W / 2 + 0.006); G.add(piv);
            const sol = solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc);
            /* (R14, the clip scan's "things he can walk into": the leaf open against the room's wall had no solid, so he
               walked through it into the corner behind it, the lens inside the door: its own solid once it stands open,
               along where it stands (95 degrees in from its hinge), taken away while it is not) */
            const pz = zc - DOOR_W / 2 + 0.006, leafSol = solidBox(DOOR_W - 0.01, 2.2, 0.1, lx + side * 0.442, -5, pz - 0.039);
            const led = M({ color: LED55.idle[0], roughness: 0.3, emissive: LED55.idle[1] });   // (R20 of e5c3: its own lamp)
            flush(G); leafAt(side, no, 0, 0, led); flush(piv);         // (what is batched so far is the floor's, never the door's)
            /* (R20) the reader's glass, where a card is held to it, with the door shut: leafAt's own numbers */
            const reader = new THREE.Vector3(lx - side * (LOCK55.leafT / 2 + LOCK55.pt + 0.0012), LOCK55.gy, pz + (DOOR_W - 0.012) - LOCK55.back);
            R.doors[key] = { piv, sol, leafSol, side, mid, zc, k: 0, led, ledOn: false, reader };
          } else { leafAt(side, no, lx, zc - DOOR_W / 2 + 0.006); solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc); }
        });
      }
      /* THE FAR END (z ze): the fire stairs' door (grey-green steel, its push bar), the green sign over it */
      wallRun(mCD, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1 });
      wallRun(mCW, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1, solid: false });
      rbox(mFireDoor, X, DOOR_H / 2, ze - 0.03, 0.89, DOOR_H - 0.01, 0.05, 0.006);
      bar(mSteel, [X - 0.36, 1.0, ze + 0.02], [X + 0.32, 1.0, ze + 0.02], 0.018, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * 0.34, 1.0, ze + 0.02], [X + s * 0.34, 1.0, ze - 0.005], 0.012, 8);
      archX(ze, 1, X - 0.45, X + 0.45, DOOR_H, mSteelDark);
      solidBox(0.9, 2.2, wd, X, 1.1, ze - wd / 2);
      quadUV(mExit, [X - 0.22, 2.24, ze + 0.012], [X + 0.22, 2.24, ze + 0.012], [X + 0.22, 2.4, ze + 0.012], [X - 0.22, 2.4, ze + 0.012]);
      rbox(mWhite, X, 2.32, ze + 0.005, 0.47, 0.19, 0.012, 0.004);
      /* THE LIFT'S END (z zl): its opening in a brushed steel surround, the two doors that part from the middle, the floor's
         number over them, the call buttons on the right; the car behind */
      const LO = [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }];
      /* (its -z face the corridor's paint, its +z face the car's steel: wallRun draws face 1 (+z) in its first material) */
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, LO, { sides: 3, mat2: mCD });
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, LO, { sides: 3, mat2: mCW, solid: false });
      archX(zl, -1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      archX(zl + wd, 1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      /* (R10: the number 3 mm off its dark bezel's face: it lay in the bezel's own plane) */
      quadUV(mLiftNum, [X + 0.16, 2.2, zl - 0.033], [X - 0.16, 2.2, zl - 0.033], [X - 0.16, 2.36, zl - 0.033], [X + 0.16, 2.36, zl - 0.033]);
      rbox(mSteelDark, X, 2.28, zl - 0.02, 0.38, 0.22, 0.02, 0.004);
      rbox(mSteel, X + 0.66, 1.12, zl - 0.012, 0.1, 0.22, 0.016, 0.003);
      const btn = B({ color: 0x504a40 });
      for (const y of [1.06, 1.18]) lathe(btn, [[0.0, 0], [0.018, 0], [0.018, 0.006], [0.0, 0.008]], X + 0.66, y, zl - 0.02, 14);
      /* the car: brushed steel all round, a dark stone floor, a handrail at the back, its panel and its own number, its
         ceiling's light and the little fan's grille */
      const cz0 = Z + CAR.z0, cz1 = Z + CAR.z1;
      floor(mSteelDark, X + CAR.x0, cz0, X + CAR.x1, cz1, 0.002);
      /* (R14: and the lift's doorway the same, the wall's thickness between the corridor's tiles and the car's floor: its
         doors' sill, brushed steel, 4 mm proud) */
      boxW(mSteel, X, 0.002, zl + wd / 2, 0.92, 0.004, wd + 0.02, 16);
      ceilQ(mSteel, X + CAR.x0, cz0, X + CAR.x1, cz1, CAR.h);
      vquadX(mSteel, X + CAR.x0, cz0, cz1, 0, CAR.h, 1); vquadX(mSteel, X + CAR.x1, cz0, cz1, 0, CAR.h, -1); vquadZ(mSteel, cz1, X + CAR.x0, X + CAR.x1, 0, CAR.h, -1);
      solidXZ(X + CAR.x0 - 0.1, cz0, X + CAR.x0, cz1); solidXZ(X + CAR.x1, cz0, X + CAR.x1 + 0.1, cz1); solidXZ(X + CAR.x0 - 0.1, cz1, X + CAR.x1 + 0.1, cz1 + 0.1);
      bar(mSteel, [X + CAR.x0 + 0.12, 0.92, cz1 - 0.05], [X + CAR.x1 - 0.12, 0.92, cz1 - 0.05], 0.016, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.05], [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.002], 0.012, 8);
      rbox(mSteelDark, X + CAR.x1 - 0.008, 1.15, cz0 + 0.35, 0.012, 0.5, 0.16, 0.004);
      for (let k = 0; k < 7; k++) lathe(btn, [[0.0, 0], [0.012, 0], [0.012, 0.004], [0.0, 0.006]], X + CAR.x1 - 0.016, 0.96 + k * 0.055, cz0 + 0.35, 12);
      /* (R10, "in the lift, the floor number display is clipped": at 2.12 to 2.24 m, 1 cm off the wall, its lower half lay
         behind the doorway frame's top bar (archX: 2.10 to 2.17 m, standing 2.2 cm off the wall); raised clear of it on a
         dark bezel of its own, 4 cm under the car's ceiling) */
      rbox(mSteelDark, X, 2.25, zl + wd + 0.01, 0.30, 0.15, 0.02, 0.004);
      quadUV(mLiftNum, [X - 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.31, zl + wd + 0.023], [X - 0.12, 2.31, zl + wd + 0.023]);
      const carLight = B({ color: 0xfff6e8 }); boxW(carLight, X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32);
      /* the doors: two brushed leaves on their own groups, sliding into the wall's pocket (liftDoors) */
      flush(G);
      const doorsG = new THREE.Group(); G.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl + wd / 2, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }
      const lsol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl + wd / 2);
      R.lift = { lL, lR, sol: lsol, k: -1, btn };
      /* THE WALL LAMPS: a pair facing each other across the corridor on EVERY BAY'S LINE, so between a pair's two doors or in
         the middle of the long wall between pairs, no door's frame within 18 cm (build 14, the corridor read from the lift and
         up close against the plan's 6.1: at 1.2 m from the lift's wall and every 4.2 m on, every second door's frame ran over
         a lamp's back plate, and each shade floated off its plate with nothing holding it). Each a brass back plate, a short
         brass arm under the shade to a stem and its socket, a fabric drum lit from inside (its inside seen from below), its
         painted pools on the wall round it and on the carpet (lampK: a lamp's light, 0 out to 1) */
      for (let i = 0; i <= NBAY; i++) {
        const lz = Z + BAYS[0][0] - i * BAY_W;
        for (const s of [-1, 1]) {
          const fx = s < 0 ? X + COR.x0 : X + COR.x1, mt = B({ color: 0xffe2b0, side: THREE.DoubleSide }), sx = fx - s * 0.15;
          rbox(mBrass, fx - s * 0.008, 1.93, lz, 0.016, 0.22, 0.11, 0.004);
          bar(mBrass, [fx - s * 0.016, 1.858, lz], [sx, 1.858, lz], 0.0065, 8);
          bar(mBrass, [sx, 1.852, lz], [sx, 1.935, lz], 0.009, 10);
          lathe(mBrass, [[0.0, 0], [0.016, 0], [0.016, 0.03], [0.0, 0.03]], sx, 1.935, lz, 12);
          const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.2, 28, 1, true), mt); shade.position.set(sx, 1.97, lz); G.add(shade); owned.push(shade.geometry);
          const pw = pool(fx - s * 0.006, 1.95, lz, 1.2, 1.5, 0xffd49a, 0.22, { parent: G, ry: s < 0 ? Math.PI / 2 : -Math.PI / 2, rx: 0 });
          const pf = pool(fx - s * 0.5, 0.006, lz, 1.4, 1.8, 0xffd49a, 0.14, { parent: G });
          R.lamps.push({ mt, pools: [pw, pf], z: lz, k: 1 });
        }
      }
      /* THE CEILING (build 14: it was one bare plane): a plaster cornice stepped three times along both walls and both ends
         (each side's step stopping where the end's same step begins, so no two faces lie in one plane: v19.3); recessed
         downlights down the middle every 2.1 m, lit a warm amber (the plan's 4.4) in white trims, a faint pool of each on the
         carpet (all of them one mesh, one draw), the lamps' entry so lampsAll dims them with the rest (off, their dark discs
         had read as holes in the ceiling); a smoke detector every 6.3 m with its red lamp; two slot diffusers of the air */
      const CORN = [[0.03, 0.1], [0.055, 0.06], [0.075, 0.025]];
      for (const s of [-1, 1]) {
        const fx = s < 0 ? X + COR.x0 : X + COR.x1, fc = s < 0 ? 4 | 32 : 8 | 32;
        for (const [w, h] of CORN) boxW(mCeil, fx - s * w / 2, H - h / 2, (ze + zl) / 2, w, h, zl - ze - 2 * w, fc);
      }
      for (const [zz, f, sg] of [[zl, 2, -1], [ze, 1, 1]]) for (const [w, h] of CORN) boxW(mCeil, X, H - h / 2, zz + sg * w / 2, COR.x1 - COR.x0, h, w, f | 32);
      { const dl = B({ color: 0xffe2bc }), dp = [], du = [], di = [];
        for (let zz = zl - 1.05; zz > ze + 0.6; zz -= 2.1) {
          lathe(mWhite, [[0.058, -0.006], [0.074, -0.006], [0.076, -0.002], [0.076, 0.0]], X, H, zz, 24);
          lathe(dl, [[0.0, -0.0042], [0.058, -0.0042], [0.058, -0.0062]], X, H, zz, 24);
          const k = dp.length / 3, hw = 0.6;
          dp.push(X - hw, 0.0075, zz + hw, X + hw, 0.0075, zz + hw, X + hw, 0.0075, zz - hw, X - hw, 0.0075, zz - hw);
          du.push(0, 0, 1, 0, 1, 1, 0, 1); di.push(k, k + 1, k + 2, k, k + 2, k + 3); }
        const g = new THREE.BufferGeometry(); owned.push(g);
        g.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(du, 2)); g.setIndex(di);
        const m = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xffd8a8, transparent: true, opacity: 0.075, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m);
        const q = new THREE.Mesh(g, m); q.name = 'the downlights\' pools'; q.renderOrder = 2; G.add(q);
        const rec = { q, m, o0: 0.075, look: null }; pools.push(rec);
        R.lamps.push({ mt: dl, pools: [rec], z: null, k: 1 }); }
      for (let zz = zl - 2.1; zz > ze + 0.6; zz -= 6.3) {
        lathe(mWhite, [[0.0, -0.034], [0.03, -0.032], [0.05, -0.026], [0.056, -0.016], [0.056, 0.0]], X, H, zz, 24);
        lathe(mLedRed, [[0.0, -0.0365], [0.0035, -0.036], [0.0045, -0.033]], X + 0.022, H, zz, 8);
      }
      for (const zz of [Z - 9.2, Z - 21.8]) {
        rbox(mWhite, X, H - 0.005, zz, 0.13, 0.01, 1.0, 0.003);
        for (const o of [-0.032, 0, 0.032]) boxW(mSlot, X + o, H - 0.012, zz, 0.014, 0.0004, 0.94, 32);
      }
      /* THE FIRE FITTINGS AND THE SIGNS (build 14; the plan's 6.1: a real floor has them): the hose reel's red cabinet on the
         left wall, its glass front the signs' sheet's; the extinguisher hung on its bracket on the right wall, its hose and
         valve, its sign over it; the floor's evacuation plan framed by the lift; "in case of fire do not use the lift" over
         the call buttons. Each its solid (furniture is a column from the floor: v5.03) */
      const FT = FIT55[F] || {};
      if (FT.hose != null) {
        const hz = Z + FT.hose, hx = X + COR.x0, fxh = hx + 0.2015;
        rbox(mFireRed, hx + 0.1, 1.2, hz, 0.2, 0.92, 0.72, 0.012);
        quadPart(mSigns, [fxh, 0.75, hz + 0.35], [fxh, 0.75, hz - 0.35], [fxh, 1.65, hz - 0.35], [fxh, 1.65, hz + 0.35], SIGN55.hose);
        solidBox(0.2, 1.2, 0.72, hx + 0.1, 0.6, hz);
      }
      if (FT.ext != null) {
        const ez = Z + FT.ext, wx = X + COR.x1, ex = wx - 0.095, sxx = wx - 0.003;
        rbox(mSteelDark, wx - 0.006, 0.86, ez, 0.012, 0.3, 0.05, 0.003);
        lathe(mSteelDark, [[0.077, 0.83], [0.082, 0.83], [0.082, 0.86], [0.077, 0.86]], ex, 0, ez, 24);
        lathe(mFireRed, [[0.0, 0.55], [0.068, 0.55], [0.075, 0.562], [0.075, 0.95], [0.068, 0.99], [0.05, 1.02], [0.024, 1.035], [0.0, 1.038]], ex, 0, ez, 28);
        lathe(mBlackRub, [[0.0, 1.036], [0.02, 1.036], [0.02, 1.08], [0.0, 1.08]], ex, 0, ez, 14);
        bar(mSteel, [ex, 1.086, ez], [ex - 0.075, 1.104, ez], 0.006, 6);
        bar(mSteel, [ex, 1.066, ez], [ex - 0.068, 1.056, ez], 0.006, 6);
        latheX(mWhite, [[0.016, 0], [0.016, 0.006], [0.0, 0.008]], ex - 0.016, 1.058, ez - 0.012, -1, 16);
        bar(mBlackRub, [ex + 0.004, 1.05, ez + 0.02], [ex - 0.01, 0.98, ez + 0.084], 0.009, 8);
        bar(mBlackRub, [ex - 0.01, 0.98, ez + 0.084], [ex - 0.02, 0.73, ez + 0.09], 0.009, 8);
        bar(mBlackRub, [ex - 0.02, 0.73, ez + 0.09], [ex - 0.02, 0.665, ez + 0.09], 0.013, 8);
        quadPart(mSigns, [sxx, 1.36, ez - 0.15], [sxx, 1.36, ez + 0.15], [sxx, 1.56, ez + 0.15], [sxx, 1.56, ez - 0.15], SIGN55.ext);
        solidBox(0.18, 1.2, 0.22, ex, 0.6, ez);
      }
      { const pz = Z + 2.4, px = X + COR.x0, qx = px + 0.0115;
        rbox(mSteel, px + 0.005, 1.54, pz, 0.01, 0.35, 0.48, 0.003);
        quadPart(mSigns, [qx, 1.38, pz + 0.225], [qx, 1.38, pz - 0.225], [qx, 1.70, pz - 0.225], [qx, 1.70, pz + 0.225], F === 12 ? SIGN55.plan12 : SIGN55.plan9); }
      /* a ROOM SERVICE TRAY left on the floor beside a neighbour's door (911's, the left wall), clear of its frame: the tray,
         a plate under its steel cover, a side plate with a crumpled napkin, a glass, the bill's folder (the plan's 6.1) */
      if (FT.tray) {
        const bi = (FT.tray % 100 - 1) >> 1, side = FT.tray % 2 ? -1 : 1, zc = Z + doorZ(bi, F);
        const tx = (side < 0 ? X + COR.x0 : X + COR.x1) - side * 0.22, tz = zc + 0.86;
        rbox(mTrayBlk, tx, 0.011, tz, 0.34, 0.018, 0.46, 0.006);
        lathe(mPlate, [[0.0, 0.02], [0.085, 0.02], [0.11, 0.028], [0.12, 0.036]], tx, 0, tz - 0.07, 32);
        lathe(mSteel, [[0.112, 0.024], [0.112, 0.04], [0.105, 0.07], [0.088, 0.097], [0.06, 0.115], [0.03, 0.123], [0.0, 0.125]], tx, 0, tz - 0.07, 32);
        lathe(mSteel, [[0.0, 0.124], [0.008, 0.125], [0.014, 0.134], [0.012, 0.141], [0.0, 0.143]], tx, 0, tz - 0.07, 12);
        lathe(mPlate, [[0.0, 0.02], [0.05, 0.02], [0.068, 0.026], [0.075, 0.031]], tx - 0.06, 0, tz + 0.13, 24);
        rbox(mNapkin, tx - 0.06, 0.04, tz + 0.13, 0.09, 0.026, 0.07, 0.012, 0.5);
        rbox(mNapkin, tx - 0.045, 0.05, tz + 0.12, 0.05, 0.02, 0.05, 0.01, -0.3);
        lathe(mGlassCup, [[0.0, 0.02], [0.03, 0.02], [0.035, 0.13], [0.033, 0.132], [0.027, 0.026], [0.0, 0.026]], tx + 0.09, 0, tz + 0.14, 20);
        rbox(mTrayBlk, tx + 0.1, 0.024, tz + 0.02, 0.08, 0.008, 0.14, 0.003, 0.15);
        solidBox(0.36, 1.2, 0.48, tx, 0.6, tz);
      }
      /* the HOUSEKEEPING CART parked for the night along the left wall (Meshy, his way: props/PROMPTS.txt 10), its shelves to
         the corridor, between the tray and the bay's lamp */
      if (FT.cart != null && have(WK.trolley)) place('cart' + F, WK.trolley, X + COR.x0 + 0.22, 0, Z + FT.cart, Math.PI / 2, { parent: G, h: 1.1, solid: [1.26, 0.42, 1.2] });
      { const qz = zl - 0.0045, x0 = X + 0.54, x1 = X + 0.78;
        rbox(mWhite, (x0 + x1) / 2, 1.48, zl - 0.0015, 0.25, 0.13, 0.003, 0.001);
        quadPart(mSigns, [x1, 1.42, qz], [x0, 1.42, qz], [x0, 1.54, qz], [x1, 1.54, qz], SIGN55.lift); }
      flush(G);
      FLOORS[F] = R;
      return R;
    }

    /* the doors the story opens: `k` 0 shut, 1 wide (95 degrees into the room); its solid gone once it is open */
    /* (R20) a door's card lamp: green as a card is read (`on`), else dim red; and where its reader's glass is (door shut) */
    function doorLed(F, no, on) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D || !D.led || D.ledOn === !!on) return;
      D.ledOn = !!on; const c = on ? LED55.go : LED55.idle; D.led.color.setHex(c[0]); D.led.emissive.setHex(c[1]);
    }
    function doorReader(F, no) { const R = FLOORS[F], D = R && R.doors[String(no)]; return D ? D.reader.clone() : null; }
    function doorOpen(F, no, k) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D) return;
      /* (R12: swung 88 degrees, not 95: wide open its free edge went 3 cm into the entry's wall, tools/probes/e5c5clips.mjs) */
      D.k = k; D.piv.rotation.y = D.side * k * 88 * DEG;
      D.sol.position.y = k > 0.08 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(D.sol, k > 0.08);
      if (D.leafSol) { D.leafSol.position.y = k > 0.95 ? 1.1 : -5; if (typeof reblock === 'function') reblock(D.leafSol, !(k > 0.95)); }
    }
    /* a lift's doors on a floor (9, 12, or 'L' the lobby): `k` 0 shut, 1 open, each leaf 0.44 m into the wall */
    function liftDoors(F, k) {
      const R = FLOORS[F]; if (!R || !R.lift) return;
      const L = R.lift; k = c01(k); if (Math.abs(k - L.k) < 1e-4) return; L.k = k;
      for (const g of [L.lL, L.lR]) g.position.x = g.userData.s * 0.44 * k;
      L.sol.position.y = k > 0.6 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(L.sol, k > 0.6);
    }
    /* the call button lit (pressed) on a floor */
    function liftCall(F, on) { const R = FLOORS[F]; if (R && R.lift) R.lift.btn.color.setHex(on ? 0xffc860 : 0x504a40); }
    /* a wall lamp's light (0 out, 1 on), its pools with it */
    function lampK(F, i, k) {
      const R = FLOORS[F], T = R && R.lamps[i]; if (!T) return;
      k = Math.max(0, Math.min(1.4, k)); if (Math.abs(k - T.k) < 1e-3) return; T.k = k;
      const v = 0.12 + 0.88 * Math.min(1, k); T.mt.color.setRGB(1.0 * v, 0.89 * v, 0.69 * v);
      for (const p of T.pools) { p.m.opacity = p.o0 * k * (POOLGAIN[lookNameW] || 1); p.q.visible = k > 0.01; }   // (R33: the look's pool gain kept)
    }
    function lampsAll(F, k) { const R = FLOORS[F]; if (R) for (let i = 0; i < R.lamps.length; i++) lampK(F, i, k); }

    /* ================================================================ A ROOM (914 his, 916 hers, 1203 and 1205 the endings'),
       behind the door of bay `bi` on side `side` (1 the corridor's right, -1 its left) of floor `F` (its origin `P`). Built in
       the room's own terms, so a pair are true mirror images (the plan's 6.1): `e` metres in from the corridor wall's room
       face toward the window (0 to RIN.D), `d` metres out from THE WALL THE PAIR SHARES toward the room's other wall (0 to
       W). The wall they share holds, from the corridor in: the bathroom's back, the bed's padded headboard with a lamp on a
       table each side, and the dressing table with its big framed mirror; the room's other wall the wardrobe by the entry,
       the luggage rack, the television on its low cabinet facing the bed, the minibar and the kettle; the window across the
       far end, an armchair by it; the air conditioner high on the other wall. `o.look` the name its painted light answers
       to (its lamps `<look>Lamp`, its main light `<look>Light`); `o.walls`/`o.floor` its paint (the twelfth floor's own) */
    const ROOMS = {}, LOBCHAIR = { at: null, ry: 0 };
    /* (R33, C3) a television's static: grey snow with a faint roll, its offset jumped every frame it shows (tvStatic) */
    const snowTex = (() => { const [c, x] = wCanvas(160, 96), img = x.createImageData(160, 96), r = rng(55420);
      for (let j = 0; j < 96; j++) { const roll = 0.85 + 0.15 * Math.sin(j / 96 * Math.PI * 2); for (let i = 0; i < 160; i++) { const v = Math.round(255 * Math.pow(r(), 1.6) * roll), q = (j * 160 + i) * 4;
        img.data[q] = v; img.data[q + 1] = v; img.data[q + 2] = Math.min(255, v + 8); img.data[q + 3] = 255; } }
      x.putImageData(img, 0, 0); const t = tex(done(THREE, c, true)); t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; })();
    function tvStatic(name, k, t = 0) {
      const R = ROOMS[name]; if (!R || !R.snow) return;
      R.snow.opacity = Math.max(0, Math.min(1, k)); R.snow.visible = k > 0.01;
      if (k > 0.01) { const f = Math.floor(t * 30); snowTex.offset.set((f * 0.37) % 1, (f * 0.61) % 1); }
    }
    /* (R33, the AAA pass's C4: "the glimpses shimmer and hum to be found") THE GLIMPSES' SHIMMER: a soft cold light breathing over
       each glimpse's thing while Spirit Vision is open and it is there to be found (c_play.js glimTick), a wide halo and a small
       bright core that flickers, on the world's own soft dot; drawn over what stands at its depth (a card of light low by a
       bed is cut by the floor as a hard line otherwise: the v25.5 rule). `glimmer(list, t)` lays them ([{ x, y, z, k }], k
       0..1); null hides every one */
    const GLIM = [];
    function glimmer(list, t = 0) {
      const L = list || [];
      while (GLIM.length < L.length) {
        const mk = (color) => { const m = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
          mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 6; world.add(sp); return sp; };
        GLIM.push({ halo: mk(0xbcd8ff), core: mk(0xf4f9ff) });
      }
      for (let i = 0; i < GLIM.length; i++) {
        const g = GLIM[i], q = L[i], k = q ? Math.max(0, Math.min(1, +q.k || 0)) : 0, on = k > 0.002;
        g.halo.visible = g.core.visible = on;
        if (!on) continue;
        g.halo.position.set(q.x, q.y, q.z); g.core.position.set(q.x, q.y + 0.015, q.z);
        /* (a slow breath under a quick uneven flicker: never a steady lamp) */
        const b = 0.72 + 0.28 * Math.sin(t * 2.3 + i * 1.7), f = 0.7 + 0.3 * Math.abs(Math.sin(t * 11.3 + i * 2.1) * Math.sin(t * 6.7 + i));
        g.halo.material.opacity = 0.5 * k * b; const hs = 0.5 + 0.1 * b; g.halo.scale.set(hs, hs, 1);
        g.core.material.opacity = 0.85 * k * f; const cs = 0.13 + 0.05 * f; g.core.scale.set(cs, cs, 1);
      }
    }
    function roomKit(name, F, P, side, bi, G, o = {}) {
      const low = sharedLow(F, bi), dir = low ? 1 : -1, H = RIN.h;
      const zs = P.z + (low ? BAYS[bi][1] + COR.wall / 2 : BAYS[bi][0] - COR.wall / 2);   // the shared wall's room face
      const W = BAY_W - COR.wall, D = RIN.D;
      const X = (e) => P.x + side * (RIN.x0 + e), Z = (d) => zs + dir * d;
      const lo = (a, b) => Math.min(a, b), hi = (a, b) => Math.max(a, b);
      /* a face named in the room's terms: E toward the window, e toward the corridor, Dd away from the shared wall, d toward it */
      const FE = side > 0 ? 4 : 8, Fe = side > 0 ? 8 : 4, FD = dir > 0 ? 1 : 2, Fd = dir > 0 ? 2 : 1;
      const box = (mat, e, y, d, we, h, wd, faces = 63) => {
        let f = faces & (16 | 32); if (faces & 4) f |= FE; if (faces & 8) f |= Fe; if (faces & 1) f |= FD; if (faces & 2) f |= Fd;
        boxW(mat, X(e), y, Z(d), we, h, wd, f);
      };
      const rb = (mat, e, y, d, we, h, wd, r = 0.01) => rbox(mat, X(e), y, Z(d), we, h, wd, r);
      /* (build 7) THE FURNITURE'S FRONTS, laid on a carcass's face at `dF` (in the room's d), standing out toward `out` (+1
         toward the other wall, -1 toward the shared one): a door as a slab with its frame of rails and stiles standing 8 mm
         proud (so its middle reads as a sunk panel, by its own edges in the room's light, never painted); a drawer's front;
         a brass bar pull on two posts; a knob; an open shelf's shadowed inside */
      const door = (e, y, dF, out, we, h, fw = 0.065) => {
        rb(mWood, e, y, dF + out * 0.008, we, h, 0.016, 0.003);
        const dz = dF + out * 0.02;
        rb(mWood, e, y + h / 2 - fw / 2, dz, we, fw, 0.008, 0.002); rb(mWood, e, y - h / 2 + fw / 2, dz, we, fw, 0.008, 0.002);
        rb(mWood, e - we / 2 + fw / 2, y, dz, fw, h - 2 * fw, 0.008, 0.002); rb(mWood, e + we / 2 - fw / 2, y, dz, fw, h - 2 * fw, 0.008, 0.002);
      };
      const drawer = (e, y, dF, out, we, h) => rb(mWood, e, y, dF + out * 0.009, we, h, 0.018, 0.004);
      const pull = (e, y, dF, out, len = 0.12, up = false) => {
        rb(mBrass, e, y, dF + out * 0.042, up ? 0.012 : len, up ? len : 0.012, 0.012, 0.004);
        for (const k of [-1, 1]) rb(mBrass, e + (up ? 0 : k * len * 0.38), y + (up ? k * len * 0.38 : 0), dF + out * 0.03, 0.009, 0.009, 0.026, 0.002);
      };
      const knob = (e, y, dF, out) => rb(mBrass, e, y, dF + out * 0.03, 0.026, 0.026, 0.026, 0.011);
      const shelfIn = (e, y, dF, out, we, h) => rb(mShelfIn, e, y, dF + out * 0.001, we, h, 0.002, 0.001);
      const sol = (e0, d0, e1, d1, h = 2.2) => solidXZ(lo(X(e0), X(e1)), lo(Z(d0), Z(d1)), hi(X(e0), X(e1)), hi(Z(d0), Z(d1)), h);
      /* a wall at e (along the room's width) facing the room (+e) or out; a wall at d facing the room (+d) */
      const wallE = (mat, e, t, d0, d1, opens, ow = {}) => wallRun(mat, 'z', X(e), t, lo(Z(d0), Z(d1)), hi(Z(d0), Z(d1)), 0, H,
        opens.map(q => ({ a0: lo(Z(q.d0), Z(q.d1)), a1: hi(Z(q.d0), Z(q.d1)), y0: q.y0, y1: q.y1 })), Object.assign({ sides: side > 0 ? 1 : 2 }, ow));
      const wallD = (mat, d, t, e0, e1, opens, ow = {}) => wallRun(mat, 'x', Z(d), t, lo(X(e0), X(e1)), hi(X(e0), X(e1)), 0, H,
        opens.map(q => ({ a0: lo(X(q.e0), X(q.e1)), a1: hi(X(q.e0), X(q.e1)), y0: q.y0, y1: q.y1 })), Object.assign({ sides: dir > 0 ? 1 : 2 }, ow));
      const wPaint0 = o.walls || mRoomWall, fl = o.floor || mRoomFloor;
      const R = { name, F, P, side, bi, dir, zs, W, D, X, Z, curtains: [], look: o.look || name };
      floor(fl, lo(X(0), X(D)), lo(Z(0), Z(W)), hi(X(0), X(D)), hi(Z(0), Z(W)), 0);
      ceilQ(mCeil, lo(X(0), X(D)), lo(Z(0), Z(W)), hi(X(0), X(D)), hi(Z(0), Z(W)), H);
      /* THE WALLS' ROOM FACES (the corridor's wall holds its own solid): the door's wall, the window's wall, the shared wall,
         the other wall */
      const dd = Math.abs(P.z + doorZ(bi, F) - zs);                                        // the door's middle, from the shared wall
      wallE(wPaint0, -COR.wall / 2, COR.wall, 0, W, [{ d0: dd - DOOR_W / 2, d1: dd + DOOR_W / 2, y0: 0, y1: DOOR_H }], { solid: false, reveals: false, caps: false });
      const win = { d0: 0.45, d1: W - 0.45, y0: 0.55, y1: 2.42 };
      wallE(wPaint0, D + 0.06, 0.12, 0, W, [win]);
      wallD(wPaint0, -0.06, 0.12, 0, D, []);
      wallD(wPaint0, W + 0.06, 0.12, 0, D, [], { sides: dir > 0 ? 2 : 1 });
      box(mSkirt, D / 2, 0.04, 0.006, D, 0.08, 0.012, 1 | 16); box(mSkirt, D / 2, 0.04, W - 0.006, D, 0.08, 0.012, 2 | 16);
      /* THE WINDOW: floor to near the ceiling, a dark aluminium frame in three panes, its sill low */
      vquadX(mGlass, X(D) - side * 0.02, lo(Z(win.d0), Z(win.d1)), hi(Z(win.d0), Z(win.d1)), win.y0, win.y1, -side);
      for (const q of [win.d0 + 0.02, (win.d0 + win.d1) / 2, win.d1 - 0.02]) box(mAlu, D - 0.02, (win.y0 + win.y1) / 2, q, 0.05, win.y1 - win.y0, 0.04);
      for (const yy of [win.y0 + 0.02, win.y1 - 0.02]) box(mAlu, D - 0.02, yy, (win.d0 + win.d1) / 2, 0.05, 0.04, win.d1 - win.d0);
      box(mWhite, D - 0.07, win.y0 - 0.02, (win.d0 + win.d1) / 2, 0.14, 0.04, win.d1 - win.d0 + 0.16);
      /* (R49, 21 Dec 2026: "Also the windows, and around the windows, there are empty spaces that can see directly into the
         street below. Build it properly?") THE WINDOW WALL'S ROOM FACE ROUND THE OPENING. Rays cast from inside every room
         found no face where the window wall stands beside, above and below the opening (its run's room side did not draw),
         so past the curtains and the frame the city showed straight through the wall. Laid here as whole boxes in the
         room's own paint: beside the opening each side to the corner, under it to the floor, over it to the ceiling, their
         room face 3 mm proud of the wall's line and their edges 3 mm back from the opening's own reveals (v19.3: no two
         surfaces in one plane) */
      { const e0 = D - 0.003, e1 = D + 0.1, ec = (e0 + e1) / 2, we = e1 - e0, g = 0.003, mid = (win.d0 + win.d1) / 2;
        box(wPaint0, ec, H / 2, (g + win.d0 - g) / 2, we, H - 2 * g, win.d0 - 2 * g);                 // beside, toward the shared wall
        box(wPaint0, ec, H / 2, (win.d1 + g + W - g) / 2, we, H - 2 * g, W - win.d1 - 2 * g);          // beside, toward the other wall
        box(wPaint0, ec, (g + win.y0 - g) / 2, mid, we, win.y0 - 2 * g, win.d1 - win.d0);              // under it, to the floor
        box(wPaint0, ec, (win.y1 + g + H - g) / 2, mid, we, H - win.y1 - 2 * g, win.d1 - win.d0); }   // over it, to the ceiling
      sol(D - 0.45, win.d0 - 0.4, D, win.d1 + 0.4, 1.2);                                 // (the curtains: he stops at them, as at a real window)
      bar(mAlu, [X(D - 0.3), 2.46, Z(win.d0 - 0.35)], [X(D - 0.3), 2.46, Z(win.d1 + 0.35)], 0.012, 8);
      /* THE AIR CONDITIONER high on the other wall by the window: a split unit (CP5.1's pictures: a plain grey box behind the
         decision). Its rounded body, a glossier front panel standing proud with its seam under it, the outlet's dark slot
         across its foot and the louvre's blade before it, the intake's slots along its top, a small display at its right with
         one green lamp. `ac` its middle; its front faces the shared wall (toward d = 0) */
      { const ae = D - 1.0, ad = W - 0.13, ay = 2.3, fr = ad - 0.11;
        rb(mACw, ae, ay, ad, 0.86, 0.28, 0.22, 0.035);
        rb(mACp, ae, ay + 0.035, fr - 0.004, 0.82, 0.18, 0.01, 0.004);
        rb(mACslot, ae, ay - 0.095, fr + 0.004, 0.74, 0.04, 0.012, 0.003);
        rb(mACw, ae, ay - 0.116, fr - 0.014, 0.72, 0.012, 0.05, 0.004);
        rb(mACslot, ae + 0.3, ay - 0.045, fr - 0.009, 0.07, 0.018, 0.004, 0.002);
        rb(mACled, ae + 0.318, ay - 0.045, fr - 0.012, 0.008, 0.008, 0.004, 0.001); }
      /* THE BATHROOM by the entry, against the shared wall (its back is the shared wall's first stretch): its two walls, its
         door ajar onto the entry with its light behind it (a warm slot) */
      const be = 2.0, bd = 1.85;
      wallE(wPaint0, be + 0.05, 0.1, 0, bd + 0.1, [], {});
      wallD(wPaint0, bd + 0.05, 0.1, 0, be + 0.1, [{ e0: 0.55, e1: 1.25, y0: 0, y1: 2.05 }], { sides: 3, ends: 2 });
      sol(0, 0, be + 0.1, bd + 0.1);
      R.bathDoor = [X(0.9), 1.0, Z(bd + 0.1)];
      /* (R25 of the finale: "What is this supposed to be? Why is it empty": the doorway stood open with no door, no frame and
         nothing behind it, the room's carpet running into an empty box. A hotel bathroom's door, SHUT at night with its light
         on: the leaf of the room doors' own wood in the opening, its two panels standing proud on the entry face, a frame
         round it, a brass lever at its latch side, and the light behind it showing in the gap under it and in a thin spill
         on the floor before it (the room's lights keep their names: `<look>Bath`). The bathroom is never walked into (its
         solid) and nothing looks into it */
      { const dF = bd + 0.1, e0 = 0.553, e1 = 1.247, we = e1 - e0, ec = (e0 + e1) / 2, y0 = 0.012, y1 = 2.04, h = y1 - y0, yc = (y0 + y1) / 2, fw = 0.07;
        rb(mDoorWood, ec, yc, dF - 0.01, we, h, 0.04, 0.004);
        for (const [pc, ph] of [[1.52, 0.86], [0.56, 0.82]]) {
          const pz = dF + 0.014, pw = we - 0.18;
          rb(mDoorWood, ec, pc + ph / 2, pz, pw, 0.03, 0.008, 0.002); rb(mDoorWood, ec, pc - ph / 2, pz, pw, 0.03, 0.008, 0.002);
          rb(mDoorWood, ec - pw / 2 + 0.015, pc, pz, 0.03, ph, 0.008, 0.002); rb(mDoorWood, ec + pw / 2 - 0.015, pc, pz, 0.03, ph, 0.008, 0.002); }
        rb(mDoorWood, e0 - fw / 2, (y1 + 0.06) / 2, dF + 0.009, fw, y1 + 0.06, 0.018, 0.003);
        rb(mDoorWood, e1 + fw / 2, (y1 + 0.06) / 2, dF + 0.009, fw, y1 + 0.06, 0.018, 0.003);
        rb(mDoorWood, ec, y1 + 0.06 - fw / 2 + 0.01, dF + 0.009, we + 2 * fw, fw, 0.018, 0.003);
        rb(mBrass, e1 - 0.075, 1.0, dF + 0.016, 0.054, 0.054, 0.012, 0.01);
        rb(mBrass, e1 - 0.075, 1.0, dF + 0.03, 0.016, 0.016, 0.03, 0.004);
        rb(mBrass, e1 - 0.13, 1.0, dF + 0.046, 0.13, 0.02, 0.02, 0.008);
        pool(X(ec), y0 / 2, Z(dF + 0.012), we - 0.02, y0 + 0.004, 0xffd8a0, 0.55, { parent: G, rx: 0, ry: dir > 0 ? 0 : Math.PI, look: R.look + 'Bath' });
        pool(X(ec), 0.006, Z(dF + 0.2), we + 0.1, 0.34, 0xfff0d8, 0.12, { parent: G, look: R.look + 'Bath' }); }
      /* THE BED: its padded headboard on the shared wall, a double, made up in white, a dark red runner across its foot */
      const bedE = 3.6, bedW = 1.62, bedL = 2.05;
      flush(G); const bedG = new THREE.Group(); bedG.name = name + "'s bed drawn in code (a stand-in)"; G.add(bedG); R.bedG = bedG;
      rb(mWood, bedE, 0.17, bedL / 2 + 0.06, bedW + 0.06, 0.26, bedL, 0.02);
      rb(mSheet, bedE, 0.42, bedL / 2 + 0.08, bedW, 0.24, bedL - 0.04, 0.06);
      rb(mRunner, bedE, 0.545, bedL - 0.4, bedW + 0.02, 0.02, 0.45, 0.008);
      for (const s of [-1, 1]) rb(mSheet, bedE + s * 0.4, 0.6, 0.35, 0.66, 0.12, 0.4, 0.05);
      rb(mPadded, bedE, 0.95, 0.04, bedW + 0.3, 1.1, 0.08, 0.03);
      flush(bedG);
      sol(bedE - bedW / 2 - 0.03, 0, bedE + bedW / 2 + 0.03, bedL + 0.08, 0.6);
      R.bed = { e: bedE, w: bedW, L: bedL, top: 0.56, foot: Z(bedL + 0.08), head: Z(0.1), x: X(bedE) };
      if (have(WK.bed)) place(name + 'Bed', WK.bed, X(bedE), 0, Z(bedL / 2 + 0.08), dir > 0 ? 0 : Math.PI, { parent: G, done: () => { R.bedG.visible = false; } });
      /* the two bedside tables, a lamp on each (their warm pools on the shared wall and the floor: the room's light at night);
         the room's switch panel beside the near one (P1: "Turn off the main light") */
      R.lamps = [];
      for (const ne of [bedE - bedW / 2 - 0.38, bedE + bedW / 2 + 0.38]) {
        rb(mWood, ne, 0.28, 0.24, 0.46, 0.56, 0.42, 0.015); sol(ne - 0.23, 0, ne + 0.23, 0.45, 0.6);
        drawer(ne, 0.465, 0.45, 1, 0.41, 0.13); knob(ne, 0.465, 0.468, 1); shelfIn(ne, 0.22, 0.45, 1, 0.38, 0.28);
        lathe(mBrass, [[0.06, 0], [0.06, 0.02], [0.012, 0.03], [0.012, 0.32], [0.0, 0.32]], X(ne), 0.56, Z(0.22), 14);
        /* the shade OPEN at the top as a real one (its inside lit, the bulb and its fitting seen from above), its linen
           wrapped round it, a binding at each rim (CP5.1: it was a closed cream cone) */
        lathe(mLampShade, [[0.16, 0], [0.11, 0.22]], X(ne), 0.8, Z(0.22), 72);
        lathe(mLampShade, [[0.159, 0.002], [0.109, 0.218]], X(ne), 0.8, Z(0.22), 72, true);
        lathe(mLampShade, [[0.157, -0.004], [0.1625, -0.002], [0.1625, 0.006], [0.157, 0.008]], X(ne), 0.8, Z(0.22), 72);
        lathe(mLampShade, [[0.107, 0.214], [0.1125, 0.216], [0.1125, 0.224], [0.107, 0.226]], X(ne), 0.8, Z(0.22), 72);
        lathe(mBrass, [[0.016, 0], [0.016, 0.045], [0.0, 0.045]], X(ne), 0.88, Z(0.22), 16);
        lathe(mBulb, [[0.0, 0.0], [0.014, 0.004], [0.027, 0.028], [0.03, 0.05], [0.022, 0.072], [0.0, 0.08]], X(ne), 0.925, Z(0.22), 20);
        for (const a of [0, 2.094, 4.189]) bar(mBrass, [X(ne), 1.005, Z(0.22)], [X(ne) + Math.cos(a) * 0.108, 1.02, Z(0.22) + Math.sin(a) * 0.108], 0.0025, 6);
        lathe(mBrass, [[0.012, 0], [0.012, 0.006], [0.006, 0.014], [0.0, 0.016]], X(ne), 1.0, Z(0.22), 12);
        pool(X(ne), 0.95, Z(0.004), 1.9, 1.6, 0xffb060, 0.3, { parent: G, rx: 0, ry: dir > 0 ? 0 : Math.PI, look: R.look + 'Lamp' });
        pool(X(ne), 0.006, Z(0.6), 2.4, 1.9, 0xffb060, 0.2, { parent: G, look: R.look + 'Lamp' });
        /* (M7: with only the lamps on, the ceiling was one flat dark grey slab in every ending's picture: the light out of each
           shade's open top on the ceiling over it, kept to this room's side of the shared wall) */
        pool(X(ne), H - 0.006, Z(0.56), 1.9, 1.1, 0xffb060, 0.16, { parent: G, rx: Math.PI / 2, look: R.look + 'Lamp' });
        glow(X(ne), 0.9, Z(0.22), 0.5, 0xffc070, 0.5, R.look + 'Lamp', G);
        R.lamps.push([X(ne), 0.9, Z(0.22)]);
      }
      R.switchAt = [X(bedE - bedW / 2 - 0.66), 0.95, Z(0.01)];
      /* the switch panel (CP5.1's pictures: a plain grey slab where P1 asks "Turn off the main light"): a cream plate with
         its two rockers standing proud, each with its small lamp line, two screws */
      { const se = bedE - bedW / 2 - 0.66;
        rb(mACp, se, 0.95, 0.008, 0.12, 0.12, 0.012, 0.004);
        for (const k of [-1, 1]) { rb(mACw, se + k * 0.027, 0.95, 0.017, 0.044, 0.072, 0.008, 0.004);
          rb(mACslot, se + k * 0.027, 0.975, 0.0215, 0.012, 0.004, 0.002, 0.001); }
        for (const k of [-1, 1]) rb(mBrass, se, 0.95 + k * 0.05, 0.0148, 0.007, 0.007, 0.002, 0.002); }
      /* THE DRESSING TABLE against the shared wall between the bed and the window, its stool before it, and THE MIRROR over
         it: a big framed glass on two hooks (its own group, so the night can shake it on its hooks and take it off them) */
      const te = 5.85;
      rb(mWood, te, 0.74, 0.25, 1.15, 0.04, 0.5, 0.01);
      for (const s of [-1, 1]) rb(mWood, te + s * 0.52, 0.37, 0.25, 0.05, 0.72, 0.46, 0.008);
      rb(mWood, te + 0.3, 0.6, 0.25, 0.5, 0.2, 0.46, 0.01);
      drawer(te + 0.3, 0.6, 0.48, 1, 0.46, 0.16); pull(te + 0.3, 0.6, 0.498, 1, 0.14);
      sol(te - 0.58, 0, te + 0.58, 0.52, 0.8);
      lathe(mPadded, [[0.0, 0], [0.19, 0], [0.19, 0.06], [0.0, 0.07]], X(te), 0.4, Z(0.85), 20);
      for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) rb(mWood, te + a * 0.13, 0.2, 0.85 + b * 0.13, 0.03, 0.4, 0.03, 0.006);
      sol(te - 0.2, 0.65, te + 0.2, 1.05, 0.5);
      flush(G);
      { const mg = new THREE.Group(); mg.name = name + "'s mirror"; mg.position.set(X(te), 1.55, Z(0.02)); G.add(mg);
        const fw = 0.96, fh = 1.12, ft = 0.045;
        /* (built about its own middle on the wall: x across it, y up, z out of the wall into the room) */
        const ry = dir > 0 ? 0 : Math.PI; mg.rotation.y = ry;
        const frame = new THREE.Group(); mg.add(frame);
        for (const [cx, cy, w, h] of [[0, fh / 2 - 0.03, fw, 0.06], [0, -fh / 2 + 0.03, fw, 0.06], [-fw / 2 + 0.03, 0, 0.06, fh], [fw / 2 - 0.03, 0, 0.06, fh]]) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, ft), mGilt); m.position.set(cx, cy, ft / 2); frame.add(m); owned.push(m.geometry); }
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(fw - 0.1, fh - 0.1, 24, 28), mMirror); glass.position.set(0, 0, ft * 0.6); frame.add(glass); owned.push(glass.geometry);
        const gm = mirrorLive(glass, fw - 0.1, fh - 0.1);                                    // (build 7: the room in the glass)
        /* (M6) its shards, for the night it falls: small pieces of the glass on the dressing table before it, hidden until then */
        const sh = new THREE.Group(); sh.name = name + "'s broken glass"; sh.visible = false; G.add(sh);
        { const Rr = rng(55370 + bi * 7 + (name === 'r916' ? 3 : 0));
          for (let i = 0; i < 9; i++) { const a = 0.012 + Rr() * 0.03, g = new THREE.BufferGeometry();
            g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, a, 0, a * (0.3 + Rr() * 0.6), a * (Rr() - 0.4), 0, -a * (0.6 + Rr() * 0.5)], 3));
            g.computeVertexNormals(); owned.push(g);
            const m = new THREE.Mesh(g, i % 3 === 0 ? mShard : mShardDark); m.position.set(X(te + (Rr() - 0.5) * 0.9), 0.763 + Rr() * 0.002, Z(0.16 + Rr() * 0.3)); m.rotation.y = Rr() * 6.28; sh.add(m); } }
        R.mirror = { g: mg, frame, glass, w: fw, h: fh, at: [X(te), 1.55, Z(0.02)], face: dir, u: gm.uniforms, shards: sh, pose: 'hang' };
      }
      /* THE OTHER WALL: the wardrobe by the entry, the luggage rack (P1: "Put your bag down"), the television on its low
         cabinet facing the bed, the minibar and the kettle's tray */
      rb(mWood, 1.45, 1.1, W - 0.31, 1.1, 2.2, 0.6, 0.012); sol(0.9, W - 0.62, 2.0, W);
      for (const k of [-1, 1]) { door(1.45 + k * 0.274, 1.14, W - 0.61, -1, 0.535, 1.98); pull(1.45 + k * 0.05, 1.12, W - 0.637, -1, 0.34, true); }
      rb(mSkirt, 1.45, 0.06, W - 0.612, 1.08, 0.1, 0.006, 0.002);
      { const re = 2.52;
        for (let k = 0; k < 5; k++) rb(mWood, re, 0.452, W - 0.43 + k * 0.09, 0.72, 0.026, 0.07, 0.006);
        for (const a of [-1, 1]) { rb(mWood, re + a * 0.32, 0.43, W - 0.25, 0.04, 0.03, 0.4, 0.005);
          for (const b of [-1, 1]) { rb(mWood, re + a * 0.32, 0.215, W - 0.25 + b * 0.17, 0.036, 0.43, 0.036, 0.006); rb(mBrass, re + a * 0.32, 0.012, W - 0.25 + b * 0.17, 0.04, 0.024, 0.04, 0.004); }
          rb(mWood, re, 0.1, W - 0.25 + a * 0.17, 0.6, 0.03, 0.022, 0.004); }
        sol(re - 0.38, W - 0.48, re + 0.38, W, 0.5); R.rackAt = [X(re), 0.47, Z(W - 0.25)]; }
      { const ce = bedE + 0.12; rb(mWood, ce, 0.3, W - 0.25, 1.5, 0.6, 0.46, 0.015); sol(ce - 0.75, W - 0.5, ce + 0.75, W, 0.6);
        for (const k of [-1, 1]) { door(ce + k * 0.37, 0.31, W - 0.48, -1, 0.72, 0.5); knob(ce + k * 0.06, 0.4, W - 0.497, -1); }
        rb(mTVBlack, ce, 1.1, W - 0.12, 1.1, 0.64, 0.05, 0.008); box(mScreen, ce, 1.1, W - 0.145, 1.06, 0.6, 0.002, 2);
        /* (R32 and R33, 21 Dec 2026: the AAA pass's C3) the set's static, laid 4 mm over its glass, its own material so it is
           this room's alone: off until the night turns it on (tvStatic) */
        { const mSnow = B({ map: snowTex, transparent: true, opacity: 0, depthWrite: false }); mSnow.visible = false;
          box(mSnow, ce, 1.1, W - 0.149, 1.06, 0.6, 0.002, 2); R.snow = mSnow; }
        R.tvAt = [X(ce), 1.1, Z(W - 0.15)]; }
      { const me = 4.95; rb(mWood, me, 0.42, W - 0.25, 0.8, 0.84, 0.46, 0.015); sol(me - 0.4, W - 0.5, me + 0.4, W, 0.9);
        door(me, 0.42, W - 0.48, -1, 0.74, 0.76); knob(me + 0.3, 0.62, W - 0.497, -1);
        /* (build 7) the kettle's tray on top: a dark tray, two white cups on their saucers, and the kettle (its model, made
           his way; a white stand-in until it lands, hidden then) */
        rb(mSkirt, me - 0.05, 0.849, W - 0.27, 0.52, 0.018, 0.34, 0.006);
        for (const k of [0, 1]) { const ce2 = me + 0.07 + k * 0.13;
          lathe(mWhite, [[0.0, 0], [0.06, 0], [0.065, 0.006], [0.0, 0.008]], X(ce2), 0.858, Z(W - 0.2), 18);
          lathe(mWhite, [[0.0, 0], [0.03, 0], [0.04, 0.062], [0.036, 0.064], [0.026, 0.006], [0.0, 0.006]], X(ce2), 0.866, Z(W - 0.2), 18); }
        flush(G); const kG = new THREE.Group(); kG.name = name + "'s kettle drawn in code (a stand-in)"; G.add(kG);
        rb(mWhite, me - 0.18, 0.95, W - 0.3, 0.16, 0.18, 0.13, 0.03); flush(kG);
        if (have(WK.kettle)) place(name + 'Kettle', WK.kettle, X(me - 0.18), 0.858, Z(W - 0.3), Math.atan2(-side * 0.5, -dir), { parent: G, h: 0.24, done: () => { kG.visible = false; } }); }
      /* (build 7) THE LUGGAGE ON ITS RACK: in hers, her suitcase lying on its back; in his, his backpack, shown from the
         moment he puts it down (P1: bagOn, from the play's own ledger every frame) */
      { const re = 2.52, top = 0.47;
        if (name === 'r916' && have(WK.case)) place(name + 'Case', WK.case, X(re), top, Z(W - 0.25), Math.PI / 2, { parent: G, h: 0.58, done: (m, g) => {
          m.rotation.x = -Math.PI / 2; m.updateWorldMatrix(true, true);
          const bb = new THREE.Box3().setFromObject(m), lo = g.worldToLocal(bb.min.clone()), c = g.worldToLocal(bb.getCenter(new THREE.Vector3()));
          m.position.y -= lo.y; m.position.x -= c.x; m.position.z -= c.z; } });
        if (name === 'r914' && have(WK.bag)) R.bagG = place(name + 'Bag', WK.bag, X(re), top, Z(W - 0.25), Math.atan2(-side * 0.3, -dir), { parent: G, h: 0.46 }); }
      /* the armchair by the window, turned a little into the room (R12: 8 cm further from the window than it stood: its back's
         corner went 3 cm into the closed curtain, tools/probes/e5c5clips.mjs, 18 Dec 2026) */
      { const ae = D - 0.78, ad = W - 0.9;
        flush(G); const cG = new THREE.Group(); cG.name = name + "'s armchair drawn in code (a stand-in)"; G.add(cG);
        rb(mPadded, ae, 0.22, ad, 0.72, 0.44, 0.72, 0.06); rb(mPadded, ae + 0.3, 0.6, ad, 0.12, 0.8, 0.72, 0.04);
        for (const s of [-1, 1]) rb(mPadded, ae, 0.5, ad + s * 0.32, 0.72, 0.16, 0.1, 0.03);
        flush(cG);
        sol(ae - 0.38, ad - 0.38, ae + 0.38, ad + 0.38, 0.9); R.chairAt = [X(ae), 0.45, Z(ad)];
        R.chairRy = Math.atan2(-side * Math.cos(0.42), -dir * Math.sin(0.42));              // (M7: the way a sitter in it faces)
        /* (R12: a lower, shallower armchair, a low hotel club chair: at 0.84 m its cushion stood 0.50 m high and 0.55 deep, and
           every seated take of hers (three made at Meshy on her own rig) left her feet 13 cm off the floor with her back on its
           back, or floated her in front of it, or sank her shins through its seat; 24 % lower and 20 % shallower, its back's
           front kept where it was, she sits on its cushion with her back on its back and her feet on the floor
           (tools/probes/e5c5seat.mjs SOLVE: the cushion and the back read by rays at the chair's own mesh) */
        if (have(WK.chair)) place(name + 'Chair', WK.chair, X(ae), 0, Z(ad), Math.atan2(-side * Math.cos(0.42), -dir * Math.sin(0.42)), { parent: G, h: 0.84, done: (m) => {
          cG.visible = false; m.scale.y *= 0.76; m.scale.z *= 0.8; m.position.z += 0.05; } }); }
      /* (build 7) the slippers by the bed's near side, toes out; in hers, her water glass on her near bedside table and her
         make-up bag on her dressing table (the night's glimpses look at these three: c_play.js SPOT) */
      if (have(WK.slip)) place(name + 'Slippers', WK.slip, X(bedE - bedW / 2 - 0.25), 0.004, Z(bedL * 0.62), Math.atan2(-side, 0), { parent: G, h: 0.075 });
      /* (build 14) the room's "please do not disturb" card lying on the dressing table's left end, as a room's card is left
         (the plan's 6.1), read the right way by one standing at the table facing the mirror */
      { const c = [X(te - 0.47), 0.7615, Z(0.36)], th = 0.22, cs = Math.cos(th), sn = Math.sin(th), hw = 0.045, hh = 0.12;
        /* facing the wall (-dir in z) his right is +dir in x; both turned th about y: right (dir cos, -dir sin), the card's
           top toward the wall (-dir sin, -dir cos); right x top is +y, so it faces up */
        const rt = [dir * cs, -dir * sn], up = [-dir * sn, -dir * cs];
        const P = (a, b) => [c[0] + a * hw * rt[0] + b * hh * up[0], c[1], c[2] + a * hw * rt[1] + b * hh * up[1]];
        quadPart(mSigns, P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), SIGN55.dnd); }
      if (name === 'r916') {
        lathe(mGlassCup, [[0.0, 0], [0.032, 0], [0.036, 0.11], [0.034, 0.112], [0.029, 0.006], [0.0, 0.006]], X(bedE - bedW / 2 - 0.38), 0.56, Z(0.32), 20);
        lathe(mWaterIn, [[0.0, 0.006], [0.029, 0.006], [0.032, 0.07], [0.0, 0.07]], X(bedE - bedW / 2 - 0.38), 0.56, Z(0.32), 20);
        if (have(WK.mbag)) place(name + 'MBag', WK.mbag, X(5.6), 0.76, Z(0.32), Math.atan2(side * 0.3, dir), { parent: G, h: 0.11 });
      }
      /* the room's main light (painted: its pool on the floor, the ceiling's own glow) */
      pool(X(4.4), 0.006, Z(W / 2), 4.4, 3.6, 0xfff0d8, 0.18, { parent: G, look: R.look + 'Light' });
      pool(X(4.4), H - 0.006, Z(W / 2), 1.6, 1.6, 0xfff6e8, 0.3, { parent: G, rx: Math.PI / 2, look: R.look + 'Light' });
      lathe(mWhite, [[0.0, -0.001], [0.22, -0.001], [0.2, -0.06], [0.0, -0.08]], X(4.4), H, Z(W / 2), 20);
      flush(G);
      /* THE CURTAINS (their own groups, so play can draw them: curtainsAt): two heavy panels on the rail, a sheer behind;
         `o.drawn` 0 drawn back to the window's sides, 1 closed */
      const cw = (win.d1 - win.d0) / 2 + 0.32;
      for (const s of [-1, 1]) {
        const g = new THREE.Group(); g.position.set(X(D - 0.3), 2.44, Z(s < 0 ? win.d0 - 0.32 : win.d1 + 0.32)); G.add(g);
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(cw, 2.38, 14, 1), mCurtain); owned.push(panel.geometry);
        const pa = panel.geometry.attributes.position;
        for (let i = 0; i < pa.count; i++) pa.setZ(i, 0.035 * Math.sin(pa.getX(i) * 40));    // its folds
        panel.geometry.computeVertexNormals();
        panel.geometry.translate(cw / 2, -1.19, 0);                                         // (its outer edge at the group's origin)
        /* the panel runs from its outer edge toward the window's middle (world z, +dir for the near side's, s -1): its own x
           turned onto that line (a turn of -t quarter turns about y puts x on +t z) */
        const t = s < 0 ? dir : -dir; panel.rotation.y = -t * Math.PI / 2; g.add(panel);
        R.curtains.push({ g, panel, s, cw });
      }
      { const sh = new THREE.Mesh(new THREE.PlaneGeometry(win.d1 - win.d0 + 0.5, 2.3), mSheer); owned.push(sh.geometry);
        sh.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2; sh.position.set(X(D - 0.18), 2.44 - 1.15, Z((win.d0 + win.d1) / 2)); G.add(sh); R.sheer = sh; }
      ROOMS[name] = R;
      curtainsAt(name, o.drawn != null ? o.drawn : 0);
      return R;
    }
    /* the curtains drawn: `k` 0 back at the window's sides (each bunched to a quarter), 1 closed (the two meeting) */
    function curtainsAt(name, k) {
      const R = ROOMS[name]; if (!R) return;
      k = c01(k);
      /* (the panel's own x runs along the window from its outer edge, which stays: scaled about that edge) */
      for (const C of R.curtains) C.panel.scale.x = 0.22 + 0.78 * k;
      R.drawn = k;
    }
    /* THE MIRROR on its hooks: `shake` how hard one side of it is struck (0 still), `t` the clock it shakes on, `side` which
       side as he faces it (-1 his left, 1 his right), `tilt` how far it has come off its hooks (0 hanging, 1 fallen forward) */
    /* (build 7) THE MIRROR'S GLASS SHOWS THE ROOM (the plan's 6.2: "their two mirrors each with the room ... behind the
       glass"; the first rooms drew it a black pane). A planar reflection, three's own Reflector worked here as the last
       chapter worked its live phone screen (an onBeforeRender of the glass's own, a render target, everything it changes
       put back): the lens reflected through the glass's plane, the picture clipped at that plane (an oblique near plane,
       so nothing behind the wall, 916's mirror included, is ever drawn into it), the glass sampling the picture where it
       stands on the screen, tone-mapped as the world is, a little cool and dim as an old hotel mirror is. Drawn only on a
       frame the glass itself is drawn (in the frustum and visible), one mirror at a time (MIR.busy: never a mirror in a
       mirror), at a size from the phone's class. He has no body, so he is never in it (the plan's 19: his face never
       seen). The stand-in's dark material stays as the glass's own until the first reflection is drawn */
    /* ONE picture for every mirror (the rooms' four): a mirror's picture is drawn into it in the glass's own onBeforeRender
       and sampled by that glass's draw at once, so a second mirror drawn later in a frame may draw over it (a phone pays
       for one picture, never four) */
    const MIR = { busy: false, n: 0, list: [], warmed: false, sz: new THREE.Vector2(),
                  rt: tex(new THREE.WebGLRenderTarget(256, 256, { samples: 4, type: THREE.HalfFloatType })) };
    /* (M6) THE CRACK: lines out from where it touched, each a little crooked, branching now and then, rings of short ones
       round the middle; drawn once, laid on the glass about the touch at a scale (small for a flinch, the whole glass when
       it falls) */
    /* THE CRACK, drawn once as a map of the glass's own pieces. Painted lines read as lines, not glass, twice: white strokes
       over the picture (build 33), then thin strokes in a picture that grew thick with the lens close (build 34: the fallen
       mirror filled a phone's screen with ropes). So the map holds, for every point of the glass, its piece's tilt (R and G,
       128 still: what that piece shows is moved, its light a little other) and HOW FAR IT IS FROM A BREAK (B, 16 of the
       map's 1024 across its range): the glass draws each break a hairline in the SCREEN's own pixels, however near the lens
       comes, dark with a glint where the light catches it. A spider's web from where it was struck, uneven: rays out, a few
       rings only near the blow, every ray ending inside the map so a small crack never shows its square. crackS 3 is a
       hand's width, 0.66 the whole glass. Read as numbers, so no colour space */
    const crackTex = (() => {
      const R = rng(55361), N = 1024, C = N / 2, TAU = Math.PI * 2;
      const [ca, xa] = wCanvas(N, N), [cb, xb] = wCanvas(N, N);
      const nR = 12, rays = [];
      for (let i = 0; i < nR; i++) {
        const end = N * (0.36 + R() * 0.12), pts = []; let a = (i / nR) * TAU + (R() - 0.5) * 0.4;
        for (let r = 0; r < end; r += 9 + R() * 9) { a += (R() - 0.5) * 0.09; pts.push([r, a]); }
        pts.push([end, a]); rays.push({ pts, end });
      }
      const angAt = (ray, r, wrap) => { const P = ray.pts; let a = P[P.length - 1][1];
        for (let j = 1; j < P.length; j++) if (P[j][0] >= r) { const u = (r - P[j - 1][0]) / ((P[j][0] - P[j - 1][0]) || 1); a = P[j - 1][1] + (P[j][1] - P[j - 1][1]) * u; break; }
        return a + (wrap ? TAU : 0); };
      const at = (r, a) => [C + Math.cos(a) * r, C + Math.sin(a) * r];
      xa.fillStyle = 'rgb(128,128,0)'; xa.fillRect(0, 0, N, N);
      xb.fillStyle = '#000'; xb.fillRect(0, 0, N, N); xb.lineCap = 'round'; xb.lineJoin = 'round'; xb.strokeStyle = '#fff'; xb.lineWidth = 1.6;
      const RINGS = [[0.022, 1], [0.05, 0.75], [0.095, 0.5], [0.17, 0.25], [0.27, 0.15]];
      for (let i = 0; i < nR; i++) {
        const A = rays[i], B = rays[(i + 1) % nR], wrap = i === nR - 1, top = Math.min(A.end, B.end);
        const radii = [0]; for (const [q, pr] of RINGS) { const r = N * q * (0.85 + R() * 0.3); if (r < top - 14 && R() < pr) radii.push(r); }
        radii.push(top);
        for (let j = 0; j + 1 < radii.length; j++) {
          const r0 = radii[j], r1 = radii[j + 1], P = [];
          for (let r = r0; r < r1; r += 8) P.push(at(r, angAt(A, r)));
          const a1 = angAt(A, r1), b1 = angAt(B, r1, wrap);
          for (let m = 0; m <= 6; m++) P.push(at(r1, a1 + (b1 - a1) * m / 6));
          for (let r = r1; r > r0; r -= 8) P.push(at(r, angAt(B, r, wrap)));
          if (r0 > 0) { const a0 = angAt(A, r0), b0 = angAt(B, r0, wrap); for (let m = 6; m >= 0; m--) P.push(at(r0, a0 + (b0 - a0) * m / 6)); }
          const mg = 1.0 - 0.5 * (r1 / (N * 0.48)), dx = (R() * 2 - 1) * mg, dy = (R() * 2 - 1) * mg;
          xa.fillStyle = 'rgb(' + Math.round(128 + dx * 115) + ',' + Math.round(128 + dy * 115) + ',0)';
          xa.beginPath(); P.forEach((p, n) => n ? xa.lineTo(p[0], p[1]) : xa.moveTo(p[0], p[1])); xa.closePath(); xa.fill();
          if (j + 1 < radii.length - 1) { xb.beginPath();
            for (let m = 0; m <= 6; m++) { const q = at(r1 * (0.985 + R() * 0.03), a1 + (b1 - a1) * m / 6); m ? xb.lineTo(q[0], q[1]) : xb.moveTo(q[0], q[1]); } xb.stroke(); }
        }
      }
      for (const ray of rays) { const P = ray.pts; xb.beginPath(); P.forEach((q, n) => { const p = at(q[0], q[1]); n ? xb.lineTo(p[0], p[1]) : xb.moveTo(p[0], p[1]); }); xb.stroke();
        for (let j = 2; j < P.length - 2; j++) if (R() < 0.07) { let a = P[j][1] + (R() < 0.5 ? -1 : 1) * (0.4 + R() * 0.5), q = at(P[j][0], P[j][1]);
          xb.beginPath(); xb.moveTo(q[0], q[1]); for (let m = 0; m < 4; m++) { a += (R() - 0.5) * 0.4; q = [q[0] + Math.cos(a) * 10, q[1] + Math.sin(a) * 10]; xb.lineTo(q[0], q[1]); } xb.stroke(); } }
      /* where it struck: short breaks crowded round the blow (the glass crushed there), drawn as breaks, never a glow */
      for (let i = 0; i < 26; i++) { const a = R() * TAU, r0 = N * 0.004 * R(), r1 = N * (0.01 + R() * 0.016); const p0 = at(r0, a), p1 = at(r1, a + (R() - 0.5) * 0.5);
        xb.beginPath(); xb.moveTo(p0[0], p0[1]); xb.lineTo(p1[0], p1[1]); xb.stroke(); }
      /* how far each point is from a break, in the map's own texels (a two-pass chamfer over the drawn breaks) */
      const ia = xa.getImageData(0, 0, N, N), ib = xb.getImageData(0, 0, N, N), d = ia.data, e = ib.data, L = new Float32Array(N * N);
      for (let i = 0; i < N * N; i++) L[i] = e[i * 4] > 110 ? 0 : 1e6;
      const D2 = Math.SQRT2;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; let v = L[i];
        if (x > 0 && L[i - 1] + 1 < v) v = L[i - 1] + 1;
        if (y > 0) { if (L[i - N] + 1 < v) v = L[i - N] + 1; if (x > 0 && L[i - N - 1] + D2 < v) v = L[i - N - 1] + D2; if (x < N - 1 && L[i - N + 1] + D2 < v) v = L[i - N + 1] + D2; }
        L[i] = v; }
      for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) { const i = y * N + x; let v = L[i];
        if (x < N - 1 && L[i + 1] + 1 < v) v = L[i + 1] + 1;
        if (y < N - 1) { if (L[i + N] + 1 < v) v = L[i + N] + 1; if (x < N - 1 && L[i + N + 1] + D2 < v) v = L[i + N + 1] + D2; if (x > 0 && L[i + N - 1] + D2 < v) v = L[i + N - 1] + D2; }
        L[i] = v; }
      for (let i = 0; i < N * N; i++) { d[i * 4 + 2] = Math.min(255, Math.round(L[i] * 255 / 16)); d[i * 4 + 3] = 255; }
      xa.putImageData(ia, 0, 0);
      const t = tex(new THREE.CanvasTexture(ca)); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; return t; })();
    function mirrorLive(glass, gw = 0.86, gh = 1.02) {
      const rt = MIR.rt;
      /* (the picture at this share of the screen's own pixels, its edges smoothed by four samples: a phone's was 0.45 with
         none, and its glass showed every edge of the room in steps (CP5.1's pictures, 18 Dec 2026); a phone is held to the
         desktop's standard, v26.1) */
      const K = 0.62;
      const tm = new THREE.Matrix4(), cam = new THREE.PerspectiveCamera(), pl = new THREE.Plane(), nrm = new THREE.Vector3(), at = new THREE.Vector3(),
            eye = new THREE.Vector3(), rot = new THREE.Matrix4(), look = new THREE.Vector3(), view = new THREE.Vector3(), tgt = new THREE.Vector3(),
            clip = new THREE.Vector4(), q = new THREE.Vector4();
      /* (M6, the night's exchange: the plan's 9.5) the glass RIPPLES on the side that is struck as the room speaks (the
         picture in it moved like water there); A DARK SHAPE PRESSES OUT of it toward him at the fifth answer (the glass
         bulges about it, the room in it bent round it; at its middle nearly black, smoke at its edge and red there; no
         figure: the plan's 4.3); where it touched, a CRACK; fallen, cracked all over. Each zero is the glass as it was */
      const mat = new THREE.ShaderMaterial({
        uniforms: { tDiffuse: { value: rt.texture }, textureMatrix: { value: tm }, tint: { value: new THREE.Color(0x8e959c) }, dim: { value: 0.86 },
                    ripple: { value: 0 }, rT: { value: 0 }, side: { value: -1 }, press: { value: 0 }, pc: { value: new THREE.Vector2(0.44, 0.56) },
                    gs: { value: new THREE.Vector2(gw, gh) }, crack: { value: 0 }, crackS: { value: 2.4 }, crackTex: { value: crackTex },
                    mkA: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, mkB: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) } },
        vertexShader: ['uniform mat4 textureMatrix; uniform float press; uniform vec2 pc; uniform vec2 gs; varying vec4 vUv; varying vec2 vLoc;',
          'void main() {',
          '  vec3 p = position; vLoc = p.xy / gs + 0.5;',
          '  vec2 q = (vLoc - pc) * gs;',
          '  p.z += press * 0.085 * exp(-dot(q, q) / (0.012 + 0.05 * press));',
          '  vUv = textureMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }'].join('\n'),
        fragmentShader: ['uniform sampler2D tDiffuse; uniform vec3 tint; uniform float dim; varying vec4 vUv; varying vec2 vLoc;',
          'uniform float ripple; uniform float rT; uniform float side; uniform float press; uniform vec2 pc; uniform vec2 gs;',
          'uniform float crack; uniform float crackS; uniform sampler2D crackTex; uniform vec4 mkA[8]; uniform vec4 mkB[8];',
          'float ov(float b, float c) { return b < 0.5 ? 2.0 * b * c : 1.0 - 2.0 * (1.0 - b) * (1.0 - c); }',
          'float hs(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
          'float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
          '  return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }',
          'void main() {',
          '  vec4 u = vUv; float ln = 0.0, cs = 0.0, lit = 1.0;',
          '  if (ripple > 0.001) {',
          '    float m = smoothstep(-0.05, 0.3, (vLoc.x - 0.5) * side);',
          '    float w = sin(vLoc.y * 38.0 + rT * 9.0) * 0.6 + sin(vLoc.y * 21.0 - rT * 6.0 + vLoc.x * 9.0) * 0.4;',
          '    u.xy += vec2(w, w * 0.5) * ripple * m * 0.012 * u.w; }',
          '  if (crack > 0.001) { vec2 cu = (vLoc - pc) * gs / gs.y * crackS + 0.5;',
          '    float inb = step(0.0, cu.x) * step(cu.x, 1.0) * step(0.0, cu.y) * step(cu.y, 1.0) * crack;',
          '    vec4 ck = texture2D(crackTex, cu);',
          '    u.xy += (ck.rg - 0.5) * 0.06 * inb * u.w;',
          '    lit = 1.0 + (ck.r - ck.g) * 0.45 * inb;',
          '    vec2 fw = fwidth(cu) * 1024.0;',
          '    float px = ck.b * 16.0 / max(max(fw.x, fw.y), 0.0001);',
          '    cs = (1.0 - smoothstep(0.7, 2.0, px)) * inb;',
          '    ln = (1.0 - smoothstep(0.0, 0.9, px)) * (0.25 + 0.75 * vn(cu * 41.0)) * inb; }',
          '  vec3 b = texture2DProj(tDiffuse, u).rgb;',
          '  vec3 c = vec3(ov(b.r, tint.r), ov(b.g, tint.g), ov(b.b, tint.b)) * dim * lit;',
          /* (M7: build 41's shape read as red specks in a ring, the reflection showing through: the outline that stands too
             close behind the glass (the plan's 4.3) is A HEAD AND SHOULDERS pressing out of it, growing as it comes closer,
             its edge ragged smoke, never a clean body (R41); nearly black inside, a thin red line along its edge, its shadow
             round it on the glass, the reflection bent at its edge where the glass bulges) */
          '  if (press > 0.001) {',
          '    vec2 q = (vLoc - pc) * gs; float S = 0.55 + 0.75 * press; vec2 h = q / S;',
          '    float n1 = vn(h * 9.0 + vec2(rT * 0.35, -rT * 0.5)), n2 = vn(h * 23.0 - vec2(rT * 0.9, rT * 0.3)), n3 = vn(h * 4.0 + vec2(-rT * 0.2, rT * 0.28));',
          '    float dh = (length((h - vec2(0.0, 0.11)) / vec2(0.115, 0.15)) - 1.0) * 0.12;',
          '    vec2 sp = h - vec2(0.0, -0.21); sp.x /= 1.0 + 0.9 * clamp(-sp.y * 3.0, 0.0, 1.0);',
          '    float ds = length(max(abs(sp) - vec2(0.15, 0.1), 0.0)) - 0.07;',
          '    float kk = 0.07, hb = clamp(0.5 + 0.5 * (ds - dh) / kk, 0.0, 1.0), sd = mix(ds, dh, hb) - kk * hb * (1.0 - hb);',
          /* (M7, CP3.5, judged in pictures from the exchange's own distance on a phone: its edge read as a neon tube, a red
             outline drawn round a black sticker; now the edge smoulders, a dim crimson that comes and goes along it, the edge
             itself ragged, a little smoke leaving it, so the head and shoulders read as something dark pressing in, never as a
             sign; two looks with the ember in patches lost the figure into blotches, as build 41's did) */
          /* (R32 and R33, 21 Dec 2026: the AAA pass's A5. Its pictures read as a dark sticker with a red outline drawn round it,
             ON the glass. Now it is IN the glass: no line along its edge; its body ink, thick at its middle and thinning out
             ragged at its edge, moving on itself; the red deep inside it, embers that come and go, never on its edge; the glass
             round it misting from the inside (the reflection paler and softened there), with a few wipes through the mist where
             something drew across it from the other side; the room in the glass bent round it. Still no face and no clean
             body (the plan's 4.7; the gate's row 1)) */
          '    sd += (n1 - 0.5) * 0.09 + (n2 - 0.5) * 0.035;',
          '    float pk = smoothstep(0.0, 0.3, press);',
          '    float body = (1.0 - smoothstep(-0.07, 0.05, sd)) * pk;',
          '    float ink = body * (0.72 + 0.28 * vn(h * 13.0 + vec2(rT * 0.55, -rT * 0.38)));',
          '    float core = (1.0 - smoothstep(-0.14, -0.03, sd)) * pk;',
          '    float ember = core * smoothstep(0.58, 0.86, vn(h * 6.5 + vec2(-rT * 0.22, rT * 0.37))) * (0.55 + 0.45 * sin(rT * 2.1 + n3 * 6.2));',
          '    float fog = (1.0 - smoothstep(0.0, 0.34, sd)) * pk * (0.62 + 0.38 * vn(q * 31.0 + vec2(rT * 0.08, 0.0)));',
          '    float wipe = smoothstep(0.64, 0.9, vn(vec2(q.x * 24.0, q.y * 2.6 - rT * 0.04))) * fog;',
          '    vec2 qn = q / max(length(q), 0.0001);',
          '    vec3 bb = texture2DProj(tDiffuse, u + vec4(qn * (fog * 0.6 + body * 0.4) * 0.024 * u.w, 0.0, 0.0)).rgb;',
          '    vec3 cb = vec3(ov(bb.r, tint.r), ov(bb.g, tint.g), ov(bb.b, tint.b)) * dim * lit;',
          '    c = mix(c, cb, clamp(fog, 0.0, 1.0));',
          '    vec3 fb = (texture2DProj(tDiffuse, u + vec4(0.006, 0.004, 0.0, 0.0) * u.w).rgb + texture2DProj(tDiffuse, u + vec4(-0.005, 0.006, 0.0, 0.0) * u.w).rgb',
          '             + texture2DProj(tDiffuse, u + vec4(0.004, -0.006, 0.0, 0.0) * u.w).rgb) / 3.0;',
          '    vec3 fogc = mix(vec3(dot(fb, vec3(0.3333))), fb, 0.45) * dim * 1.12 + 0.025;',
          '    c = mix(c, fogc, fog * 0.6 * (1.0 - wipe * 0.85));',
          '    c = mix(c, vec3(0.004, 0.004, 0.006) + 0.016 * n1, clamp(ink * 0.97, 0.0, 1.0));',
          '    c += vec3(0.17, 0.022, 0.009) * ember; }',
          /* (R32 and R33, 21 Dec 2026: the AAA pass's C1, ANSWER IT ON THE GLASS) each knock a mark where it lands: a bloom of rime
             from the other side (mkA.z), a ring closing on it as his answer to it comes due (mkA.w), burning white as he answers
             it (mkB.x), split and reddened where he let it pass (mkB.y); mkA.xy its place on the glass (0..1), mkB.z its own seed */
          '  for (int i = 0; i < 8; i++) { vec4 MA = mkA[i]; vec4 MB = mkB[i];',
          '    if (MA.z + MA.w + MB.x + MB.y < 0.001) continue;',
          '    vec2 md = (vLoc - MA.xy) * gs; float mr = length(md), ma = atan(md.y, md.x);',
          '    float msp = 0.5 + 0.5 * vn(vec2(ma * 2.6 + MB.z * 40.0, MB.z * 9.0)), mrr = 0.026 + 0.034 * msp;',
          '    float mfr = (1.0 - smoothstep(0.0, mrr, mr)) * (0.5 + 0.5 * vn(md * 170.0 + MB.z * 23.0));',
          '    c = mix(c, vec3(0.66, 0.76, 0.9) * dim * 1.25, clamp(mfr * MA.z * 0.85, 0.0, 1.0));',
          '    float mR = 0.03 + 0.085 * (1.0 - MA.w);',
          '    c += vec3(0.78, 0.88, 1.0) * MA.w * exp(-((mr - mR) / 0.004) * ((mr - mR) / 0.004)) * 0.85;',
          '    c += vec3(1.0, 0.95, 0.85) * MB.x * (1.0 - smoothstep(0.0, mrr * 1.25, mr)) * 1.15;',
          '    float msplit = (1.0 - smoothstep(0.0, mrr * 1.5, mr)) * smoothstep(0.55, 0.85, vn(vec2(ma * 5.0 + MB.z * 13.0, mr * 95.0)));',
          '    c = mix(c, vec3(0.4, 0.03, 0.02), clamp(MB.y * msplit, 0.0, 1.0)); }',
          '  if (cs > 0.001) { c *= 1.0 - cs * 0.5; c = mix(c, vec3(0.86, 0.88, 0.91), ln * 0.4); }',
          '  c *= 1.0 - crack * 0.12 * step(crackS, 1.2);',
          '  gl_FragColor = vec4(c, 1.0);',
          '  #include <tonemapping_fragment>',
          '  #include <colorspace_fragment>',
          '}'].join('\n'),
        toneMapped: true, fog: false });
      mats.push(mat);
      const draw = function (renderer, sc, camera) {
        if (MIR.busy || !camera.isPerspectiveCamera) return;
        renderer.getDrawingBufferSize(MIR.sz);
        const w = Math.max(64, Math.round(MIR.sz.x * K)), h = Math.max(64, Math.round(MIR.sz.y * K));
        if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
        at.setFromMatrixPosition(glass.matrixWorld); eye.setFromMatrixPosition(camera.matrixWorld);
        rot.extractRotation(glass.matrixWorld); nrm.set(0, 0, 1).applyMatrix4(rot);
        view.subVectors(at, eye); if (view.dot(nrm) > 0) return;                       // (the lens behind the glass)
        view.reflect(nrm).negate().add(at);
        rot.extractRotation(camera.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(eye);
        tgt.subVectors(at, look).reflect(nrm).negate().add(at);
        cam.position.copy(view); cam.up.set(0, 1, 0).applyMatrix4(rot).reflect(nrm); cam.lookAt(tgt);
        cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);
        tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1); tm.multiply(cam.projectionMatrix); tm.multiply(cam.matrixWorldInverse); tm.multiply(glass.matrixWorld);
        pl.setFromNormalAndCoplanarPoint(nrm, at); pl.applyMatrix4(cam.matrixWorldInverse);
        clip.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant);
        const P = cam.projectionMatrix.elements;
        q.x = (Math.sign(clip.x) + P[8]) / P[0]; q.y = (Math.sign(clip.y) + P[9]) / P[5]; q.z = -1.0; q.w = (1.0 + P[10]) / P[14];
        clip.multiplyScalar(2.0 / clip.dot(q));
        P[2] = clip.x; P[6] = clip.y; P[10] = clip.z + 1.0 - 0.003; P[14] = clip.w;
        MIR.busy = true; glass.visible = false;
        const prevT = renderer.getRenderTarget(), prevAuto = renderer.shadowMap.autoUpdate, xr = renderer.xr.enabled;
        renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false;
        renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true);
        if (renderer.autoClear === false) renderer.clear();
        renderer.render(sc, cam);
        renderer.xr.enabled = xr; renderer.shadowMap.autoUpdate = prevAuto;
        renderer.setRenderTarget(prevT);
        const vp = camera.viewport; if (vp !== undefined) renderer.state.viewport(vp);
        glass.visible = true; MIR.busy = false; MIR.n++;
        if (glass.material !== mat) glass.material = mat;
      };
      glass.onBeforeRender = draw;
      /* under the curtain: drawn once from two metres in front of it, so every program its picture needs is built before
         the black lifts (v14.15), as the last chapter warmed its phone's picture */
      const wc = new THREE.PerspectiveCamera(72, 1, 0.08, 160), wv = new THREE.Vector3(), wn = new THREE.Vector3(), wr = new THREE.Matrix4();
      MIR.list.push({ warm(renderer, sc) {
        glass.updateWorldMatrix(true, false); wv.setFromMatrixPosition(glass.matrixWorld); wr.extractRotation(glass.matrixWorld); wn.set(0, 0, 1).applyMatrix4(wr);
        renderer.getDrawingBufferSize(MIR.sz); wc.aspect = MIR.sz.x / Math.max(1, MIR.sz.y); wc.updateProjectionMatrix();
        wc.position.copy(wv).addScaledVector(wn, 2.2); wc.position.y += 0.07; wc.lookAt(wv); wc.updateMatrixWorld();
        draw(renderer, sc, wc); } });
      return mat;
    }
    /* the mirrors' warm: a mesh that is never shown, so only the engine's warm passes (which show everything for one drawing,
       under the curtain) ever draw it; the first such pass with the world ready draws each mirror's picture once */
    {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); owned.push(g);
      const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }); mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = "the mirrors' warm (drawn only by the engine's warm passes)";
      q.visible = false; q.frustumCulled = false; world.add(q);
      q.onBeforeRender = (r, sc) => {
        if (MIR.warmed || MIR.busy || !worldReady()) return;
        MIR.warmed = true; for (const M0 of MIR.list) M0.warm(r, sc);
      };
    }
    /* (M6) THE MIRROR AT THE END OF THE EXCHANGE (the plan's 9.5): `hang` on its hooks; `in`, caught, set down on the
       dressing table against the wall with its face in (the wall either side of the table leaves no room for it to stand
       on the carpet: the lamps' table one side, the window's curtain the other, the stool before it); `broken`, missed: it
       dropped from its hooks onto the dressing table, leaning on the wall a little crooked, its glass shattered, its pieces
       on the table. Each pose is laid by mirrorAt (a pose that is not `hang` holds still) */
    function mirrorPose(name, pose = 'hang') {
      const R = ROOMS[name]; if (!R || !R.mirror) return;
      R.mirror.pose = pose; R.mirror.shards.visible = pose === 'broken';
      if (pose === 'broken') mirrorFx(name, { crack: 1, crackS: 0.66, pc: [0.47, 0.55] });
      else if (pose === 'hang') mirrorFx(name, null);
    }
    /* the glass's moments: `ripple` (0..1) on the side struck, `t` its clock, `side`, `press` the shape (0..1) at `pc` (a
       place on the glass, 0..1 across and up), `crack` (0..1) at `pc` at `crackS` (3 a hand's width, 0.66 the whole glass);
       null puts the glass back as it was */
    function mirrorFx(name, o) {
      const R = ROOMS[name]; if (!R || !R.mirror || !R.mirror.u) return; const U = R.mirror.u;
      if (!o) { U.ripple.value = 0; U.press.value = 0; U.crack.value = 0; U.crackS.value = 2.4; return; }
      if (o.ripple != null) U.ripple.value = +o.ripple || 0; if (o.t != null) U.rT.value = +o.t || 0; if (o.side != null) U.side.value = o.side;
      if (o.press != null) U.press.value = +o.press || 0; if (o.pc) U.pc.value.set(o.pc[0], o.pc[1]);
      if (o.crack != null) U.crack.value = +o.crack || 0; if (o.crackS != null) U.crackS.value = +o.crackS || 2.4;
    }
    /* (R33, C1) the knocks' marks on a glass: up to eight { x, y, frost, ring, hit, miss, seed }; null clears them */
    function mirrorMarks(name, list) {
      const R = ROOMS[name]; if (!R || !R.mirror || !R.mirror.u || !R.mirror.u.mkA) return; const A = R.mirror.u.mkA.value, B = R.mirror.u.mkB.value;
      for (let i = 0; i < 8; i++) { const m = list && list[i];
        if (!m) { A[i].set(0, 0, 0, 0); B[i].set(0, 0, 0, 0); continue; }
        A[i].set(m.x, m.y, m.frost || 0, m.ring || 0); B[i].set(m.hit || 0, m.miss || 0, m.seed || 0, 0); }
    }
    function mirrorAt(name, shake = 0, t = 0, side = -1, tilt = 0) {
      const R = ROOMS[name]; if (!R || !R.mirror) return;
      const F = R.mirror.frame, a = shake * (Math.sin(t * 61) * 0.6 + Math.sin(t * 37 + 1.3) * 0.4);
      F.rotation.set(0, 0, 0); F.position.set(0, 0, 0);
      if (R.mirror.pose === 'in') { F.rotation.set(-0.09, Math.PI, 0); F.position.set(0, -0.232, 0.085); return; }
      if (R.mirror.pose === 'broken') { F.rotation.set(-0.09, 0, 0.05); F.position.set(0.02, -0.207, 0.035); return; }
      /* struck on one side, it rocks about the other hook: a turn about its upright middle and a little lift on that side */
      F.rotation.y = a * 0.035 * side; F.rotation.z = a * 0.02 * -side; F.position.z = Math.abs(a) * 0.012;
      /* off its hooks: it slides down and turns about its TOP edge, the top kept at the wall and the foot swinging out (R12: it
         turned about its middle, so its top went into the wall, 27 cm deep in glimpse 3, through the wall into 914's mirror
         behind it: tools/probes/e5c5clips.mjs, 18 Dec 2026) */
      if (tilt > 0) { const th = tilt * 0.9, hh = R.mirror.h / 2;
        F.rotation.x = -th; F.position.z += hh * Math.sin(th) + 0.005; F.position.y = -tilt * 0.35 + hh * (1 - Math.cos(th)); }
    }

    /* ================================================================ BUILT: the ninth floor with 914 and 916, the twelfth
       floor with 1203 and 1205 (each a pair about its shared wall: roomKit) */
    floorKit(9, FL9, g9, [914, 916]);
    roomKit('r914', 9, FL9, 1, B914, g9, { look: 'r914' });
    roomKit('r916', 9, FL9, 1, B916, g9, { look: 'r916' });
    floorKit(12, FL12, g12, [1203, 1205], { floor: mCorFloor12, wall: mCorWall12, dado: mCorDado12 });
    roomKit('r1203', 12, FL12, -1, 1, g12, { look: 'r1203', walls: mRoomWall12, floor: mRoomFloor12 });
    roomKit('r1205', 12, FL12, -1, 2, g12, { look: 'r1205', walls: mRoomWall12, floor: mRoomFloor12 });

    /* ================================================================ (build 7) THE CITY THROUGH THE WINDOWS (the tracker's
       CP4.4; the plan's 6.1: "towers and their lit windows, a lit elevated line crossing below, roofs with water tanks and
       air-conditioner units ... blinking warning lights, the city's haze"; its 6.2: a picture on a curved band). Each
       floor's own night picture (props/city.py) on a band 62 m out, its middle straight out from that floor's windows,
       110 degrees of it, its copy mirrored at each end so no window ever sees past it; the picture's horizon (0.45 down
       it, read off it) at the eye; drawn as it is, unlit and fogless, a little dimmer than the file; its red aircraft
       lamps blinking where the picture has them (CITY[key].lamps, read off it by city.py); on the ninth floor's, a lit
       train crossing the viaduct the picture shows, along the deck's own line (read off it), every 44 s */
    const CITY = {
      w55city9: { lamps: [[0.5272, 0.1209], [0.545, 0.127], [0.5358, 0.1366], [0.5197, 0.141], [0.2536, 0.1603], [0.8378, 0.1615], [0.5815, 0.1679],
        [0.2245, 0.1876], [0.0863, 0.2042], [0.4073, 0.2022], [0.0902, 0.2129], [0.1046, 0.2174], [0.6451, 0.218], [0.7963, 0.2529], [0.8288, 0.2558],
        [0.7058, 0.2536], [0.8231, 0.2542], [0.8681, 0.2569], [0.9136, 0.2581], [0.3435, 0.2763], [0.1883, 0.2858], [0.5176, 0.3025], [0.0366, 0.3079]],
        deck: [[0.262, 0.626], [0.5, 0.657], [1.0, 0.713]] },
      w55city12: { lamps: [[0.1913, 0.101], [0.2077, 0.1018], [0.2665, 0.1869], [0.1859, 0.1966], [0.2112, 0.2117], [0.2751, 0.2235],
        [0.6016, 0.2422], [0.9228, 0.2507], [0.1272, 0.2493], [0.9289, 0.2493], [0.4371, 0.2539], [0.596, 0.2552], [0.6127, 0.2548], [0.2344, 0.2644],
        [0.7497, 0.2678], [0.7835, 0.2715], [0.8311, 0.3067], [0.4451, 0.3471], [0.5581, 0.3479], [0.8453, 0.3918], [0.8115, 0.3913]] }
    };
    const CITYS = { lamps: [], trains: [], hold: null };
    /* (build 17) the street's train on the viaduct (the opening: "a train slides by above, lit and nearly empty"): its group,
       running by itself on the wall clock unless a film holds it (WORLD.skyTrain) */
    const SKYTRAIN = { g: null, auto: true, len: 0 };
    function cityBand(key, parent, cx, cz, dir) {
      const R = 62, span = 1.92, AR = 3584 / 1536, Wb = R * span, Hb = Wb / AR, y0 = EYE - Hb * (1 - 0.45), seg = 40;
      const at = (a, y, r = R) => [cx + dir * r * Math.cos(a), y, cz + dir * r * Math.sin(a)];
      /* four rows of points a column: the foot, a tenth up it, the picture's top, and the top of the night sky made over it
         in the same file (props/city.py: SKY_K of the file's height, SKY_M metres; build 14, a window looked up through from
         close showed the picture's top edge and the background behind it); the foot darkened into the streets' own dark so
         the picture's foot meets the ground below with no line */
      const pos = [], uv = [], idx = [], col = [], FOOT = 0.1, SKY_K = 512 / 1609, SKY_M = 200, vP = f => SKY_K + (1 - SKY_K) * (1 - f);
      for (let c = -1; c <= 1; c++) {
        const base = pos.length / 3, a0 = c * span - span / 2;
        for (let i = 0; i <= seg; i++) { const a = a0 + span * i / seg, u0 = i / seg, u = c === 0 ? u0 : 1 - u0;
          pos.push(...at(a, y0), ...at(a, y0 + Hb * FOOT), ...at(a, y0 + Hb), ...at(a, y0 + Hb + SKY_M));
          uv.push(u, vP(0), u, vP(FOOT), u, vP(1), u, 0);                    // (the loader keeps the file's top at v 0: no flip)
          col.push(0.12, 0.11, 0.1, 1, 1, 1, 1, 1, 1, 1, 1, 1); }
        for (let i = 0; i < seg; i++) { const k = base + i * 4;
          for (let r = 0; r < 3; r++) idx.push(k + r, k + 4 + r, k + r + 1, k + r + 1, k + 4 + r, k + 5 + r); }
      }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      const mat = B({ color: 0xc8c8c8, fog: false, side: THREE.DoubleSide, vertexColors: true });
      const band = new THREE.Mesh(g, mat); band.name = 'the city through the windows (' + key + ')'; band.frustumCulled = false; parent.add(band);
      if (have(key)) loadImageTexture(key, 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8; mat.map = t; mat.color.setHex(0xd2d2d2); mat.needsUpdate = true; }).catch(() => {});
      else { waiting.add(key); mat.color.setHex(0x1a1612); }
      const C = CITY[key] || { lamps: [] };
      /* the lamps: a red glow each, a little in front of the band, each blinking on its own phase */
      for (const [u, v] of C.lamps) {
        const a = -span / 2 + span * u, p = at(a, y0 + Hb * (1 - v), R - 0.3);
        const r = glow(p[0], p[1], p[2], 0.75, 0xff2a1a, 0.0, null, parent);
        CITYS.lamps.push({ m: r.m, ph: (u * 7.31 + v * 3.17) % 1, per: 1.6 + ((u * 13.7) % 0.8) });
      }
      /* the train: a strip in front of the band along the deck's line (main copy only), lit carriages drawn by a small
         shader at the head's place, faded in at the band's right end where the mirrored copy begins */
      if (C.deck) {
        const D0 = C.deck, vAt = (u) => { for (let i = 0; i < D0.length - 1; i++) if (u <= D0[i + 1][0]) { const k = (u - D0[i][0]) / (D0[i + 1][0] - D0[i][0]); return D0[i][1] + (D0[i + 1][1] - D0[i][1]) * k; } return D0[D0.length - 1][1]; };
        const tp = [], tu = [], ti = [], n = 32, uA = D0[0][0], h = Hb * 0.042;
        for (let i = 0; i <= n; i++) { const u = uA + (1 - uA) * i / n, a = -span / 2 + span * u, yb = y0 + Hb * (1 - vAt(u)) - h * 0.15;
          tp.push(...at(a, yb, R - 0.4), ...at(a, yb + h, R - 0.4)); tu.push(u, 0, u, 1); }
        for (let i = 0; i < n; i++) { const k = i * 2; ti.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
        const tg = new THREE.BufferGeometry(); owned.push(tg);
        tg.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3)); tg.setAttribute('uv', new THREE.Float32BufferAttribute(tu, 2)); tg.setIndex(ti);
        const tm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false,
          uniforms: { head: { value: -1 }, len: { value: 0.5 }, uA: { value: uA } },
          vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: ['varying vec2 vUv; uniform float head, len, uA;',
            'void main() {',
            /* (build 14: six cars of eleven tall windows each in 24 m read as a barcode; five cars, each its seven windows
               about a metre wide and three quarters tall, a cool white each a little its own, the body a lit silver grey,
               its roof darker, a thin stripe under the windows) */
            '  float x = (head - vUv.x) / len;',
            '  if (x < 0.0 || x > 1.0 || vUv.x < uA) discard;',
            '  float cx = x * 5.0, car = fract(cx), gap = step(0.012, car) * step(car, 0.988);',
            '  float cell = fract(car * 7.0), wi = floor(cx) * 7.0 + floor(car * 7.0);',
            '  float lit = 0.72 + 0.28 * fract(sin(wi * 12.9898) * 43758.5453);',
            '  float win = step(0.40, vUv.y) * step(vUv.y, 0.75) * step(0.18, cell) * step(cell, 0.82);',
            '  vec3 body = vUv.y > 0.82 ? vec3(0.14, 0.15, 0.16) : (vUv.y > 0.30 && vUv.y < 0.34 ? vec3(0.10, 0.20, 0.34) : vec3(0.30, 0.31, 0.33));',
            '  vec3 col = mix(body, vec3(0.84, 0.90, 0.96) * lit, win);',
            '  float a = gap * smoothstep(1.0, 0.95, vUv.x) * step(0.12, vUv.y) * step(vUv.y, 0.94);',
            '  gl_FragColor = vec4(col, a);',
            '}'].join('\n') });
        mats.push(tm);
        const tr = new THREE.Mesh(tg, tm); tr.name = 'the train on the viaduct'; tr.frustumCulled = false; tr.renderOrder = 2; parent.add(tr);
        CITYS.trains.push({ m: tm, uA });
      }
    }
    /* THE STREETS BELOW (the band's foot stands at their level, 27 m under the floor: nine storeys): the night's ground
       between the hotel and the band, dark roofs and lanes with their scattered lamps and lit windows, so a look down
       past the sill sees a city, never the band's edge (a window lets him look 67 degrees down; the picture covers 24) */
    let groundC = null;
    function wGround() {
      if (groundC) return groundC;
      const [c, x] = wCanvas(1024, 1024), r = rng(55801);
      x.fillStyle = '#0d0c0b'; x.fillRect(0, 0, 1024, 1024);
      for (let i = 0; i < 520; i++) { const w = 20 + r() * 90, h = 20 + r() * 90, px = r() * 1024, py = r() * 1024, k = 10 + r() * 22;
        x.fillStyle = `rgb(${k + 4},${k + 2},${k})`; x.fillRect(px, py, w, h);
        if (r() < 0.25) { x.fillStyle = 'rgba(150,140,120,0.35)'; x.beginPath(); x.arc(px + w * 0.3, py + h * 0.3, 2 + r() * 3, 0, 6.3); x.fill(); } }
      for (let i = 0; i < 9; i++) { const vert = r() < 0.5, p0 = r() * 1024; x.fillStyle = 'rgba(40,30,20,0.9)';
        if (vert) x.fillRect(p0, 0, 10 + r() * 14, 1024); else x.fillRect(0, p0, 1024, 10 + r() * 14);
        for (let k = 0; k < 40; k++) { const q = r() * 1024; x.fillStyle = `rgba(255,${170 + r() * 50 | 0},${80 + r() * 40 | 0},0.85)`;
          if (vert) x.fillRect(p0 + 3, q, 4, 4); else x.fillRect(q, p0 + 3, 4, 4); } }
      for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(255,${200 + r() * 40 | 0},${130 + r() * 60 | 0},${0.25 + r() * 0.5})`; x.fillRect(r() * 1024, r() * 1024, 2, 2); }
      groundC = c; return c;
    }
    function cityGround(parent, cx, cz, dir) {
      const g = new THREE.PlaneGeometry(62, 130); g.rotateX(-Math.PI / 2); owned.push(g);
      const t = tex(done(THREE, wGround(), true)); t.anisotropy = 8;
      const m = B({ map: t, color: 0x9a948c, fog: false });
      const q = new THREE.Mesh(g, m); q.name = 'the streets below the windows'; q.position.set(cx + dir * 31.5, -26.6, cz); parent.add(q);
    }
    { const R9w = ROOMS.r914, R6w = ROOMS.r916;
      cityGround(g9, R9w.X(RIN.D), (R9w.Z(R9w.W / 2) + R6w.Z(R6w.W / 2)) / 2, 1);
      cityGround(g12, ROOMS.r1203.X(RIN.D), (ROOMS.r1203.Z(ROOMS.r1203.W / 2) + ROOMS.r1205.Z(ROOMS.r1205.W / 2)) / 2, -1);
      cityBand('w55city9', g9, R9w.X(RIN.D), (R9w.Z(R9w.W / 2) + R6w.Z(R6w.W / 2)) / 2, 1);
      const R3w = ROOMS.r1203, R5w = ROOMS.r1205;
      cityBand('w55city12', g12, R3w.X(RIN.D), (R3w.Z(R3w.W / 2) + R5w.Z(R5w.W / 2)) / 2, -1); }
    /* every frame (the world's tick): the lamps' blink, the train's run (on the wall clock: the city goes on under a film) */
    /* (build 17) the street's train with its head at x (the deck runs -200 to 200 since build 21: drawn only while any of it is on it) */
    function skyTrainAt(x) { const T = SKYTRAIN; if (!T.g) return; T.g.position.x = x; T.g.visible = x > -202 && x - T.len < 202; }
    function cityTick() {
      const t = performance.now() / 1000;
      for (const L of CITYS.lamps) { const f = ((t / L.per) + L.ph) % 1; L.m.opacity = f < 0.42 ? 0.85 : 0.1; }
      if (SKYTRAIN.g && SKYTRAIN.auto) skyTrainAt(-240 + 11 * (t % 60));
      for (const T of CITYS.trains) { const per = 44, ph = CITYS.hold != null ? CITYS.hold : (t % per) / 22, L = T.m.uniforms.len.value;   // (a crossing of 22 s, then 22 s of empty viaduct; R33's F2: a film may hold where it is)
        const h0 = 1.05 + L, h1 = T.uA - 0.02;                                                    // (from wholly past the band's right end to wholly gone at the deck's left)
        T.m.uniforms.head.value = ph <= 1 ? h0 - (h0 - h1) * ph : -1; }
    }

    /* ================================================================ THE LOBBY (its own pocket, LOB): x -6..6 of it, z -10..3,
       its ceiling 3.6; polished stone, cream walls. The long wooden front desk along the left with its brass bell and its rack
       of key cards; the lift in the back wall with brass doors and the floor's number over them; sofas on the right; the
       glass front onto the porch. (M4: his reading of the real kind of place, its painting and its things, the plan's 6.1) */
    const LB = { x0: LOB.x - 6, x1: LOB.x + 6, z0: LOB.z - 10.0, z1: LOB.z + 3.0, h: 3.6 };
    const DESK = { x0: LOB.x - 5.2, x1: LOB.x - 4.4, z0: LOB.z - 7.0, z1: LOB.z - 1.5, top: 1.1 };
    floor(mStone, LB.x0, LB.z0, LB.x1, LB.z1, 0);
    ceilQ(mLobCeil, LB.x0, LB.z0, LB.x1, LB.z1, LB.h);
    { const LO = [{ a0: LOB.x - 0.45, a1: LOB.x + 0.45, y0: 0, y1: DOOR_H }];
      wallRun(mLobbyWall, 'x', LB.z0 - 0.06, 0.12, LB.x0, LB.x1, 0, LB.h, LO, { sides: 1 });
      wallRun(mLobbyWall, 'z', LB.x0 - 0.06, 0.12, LB.z0, LB.z1, 0, LB.h, [], { sides: 1 });
      wallRun(mLobbyWall, 'z', LB.x1 + 0.06, 0.12, LB.z0, LB.z1, 0, LB.h, [], { sides: 2 });
      archX(LB.z0, 1, LOB.x - 0.45, LOB.x + 0.45, DOOR_H, mBrass);
      rbox(mSteelDark, LOB.x, 2.4, LB.z0 + 0.02, 0.34, 0.18, 0.02, 0.004);
      quadUV(mLiftNum, [LOB.x - 0.13, 2.33, LB.z0 + 0.033], [LOB.x + 0.13, 2.33, LB.z0 + 0.033], [LOB.x + 0.13, 2.47, LB.z0 + 0.033], [LOB.x - 0.13, 2.47, LB.z0 + 0.033]); }
    /* the glass front onto the porch, its doors in the middle */
    vquadZ(mGlass, LB.z1, LB.x0, LB.x1, 0, LB.h, -1);
    for (const xx of [LB.x0 + 0.05, LOB.x - 1.0, LOB.x + 1.0, LB.x1 - 0.05]) boxW(mSteelDark, xx, LB.h / 2, LB.z1, 0.08, LB.h, 0.08);
    solidXZ(LB.x0, LB.z1 - 0.05, LOB.x - 1.0, LB.z1 + 0.05); solidXZ(LOB.x + 1.0, LB.z1 - 0.05, LB.x1, LB.z1 + 0.05);
    /* the desk: its wooden front toward the lobby, its dark top, the bell, the rack of key cards behind */
    rbox(mDeskWood, (DESK.x0 + DESK.x1) / 2, DESK.top / 2, (DESK.z0 + DESK.z1) / 2, DESK.x1 - DESK.x0, DESK.top, DESK.z1 - DESK.z0, 0.02);
    rbox(mDeskTop, (DESK.x0 + DESK.x1) / 2 + 0.05, DESK.top + 0.02, (DESK.z0 + DESK.z1) / 2, DESK.x1 - DESK.x0 + 0.2, 0.04, DESK.z1 - DESK.z0 + 0.1, 0.01);
    solidXZ(DESK.x0, DESK.z0, DESK.x1 + 0.1, DESK.z1, 1.2);
    lathe(mBrass, [[0.0, 0], [0.05, 0], [0.05, 0.008], [0.042, 0.03], [0.012, 0.055], [0.006, 0.07], [0.0, 0.072]], DESK.x1 - 0.12, DESK.top + 0.04, LOB.z - 3.4, 18);
    /* (build 17) BEHIND THE DESK, on the left wall (the plan's 6.1, the reader standing at the desk): the old key cabinet, its
       pigeonholes in five rows of six with a few cards and envelopes left in them; the four world clocks over it on their
       gilt plaques (Bangkok at twenty to eleven at night: the hour they check in); RECEPTION in gilt over the clocks. The
       desk's front in raised panels with a brass kick rail; a brochure stand and a pen cup on the top; the clerk's monitor
       and the key cards' encoder on his side; a picture light over the painting */
    { const wx = LB.x0 + 0.005, kz = LOB.z - 4.2;
      rbox(mWood, LB.x0 + 0.09, 1.62, kz, 0.18, 0.92, 1.18, 0.012);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const cy = 1.25 + r * 0.17 + 0.075, cz = kz - 0.5 + c * 0.2;
        boxW(mDeskTop, LB.x0 + 0.181, cy, cz, 0.002, 0.14, 0.17, 4);
        if ((r * 7 + c * 3) % 5 === 1) rbox(mWhite, LB.x0 + 0.17, cy - 0.02, cz, 0.03, 0.07, 0.11, 0.004); }
      for (let i = 0; i < 4; i++) { const cz = LOB.z - 6.0 + i * 1.2, fx = wx + 0.012;
        quadPart(mSigns, [fx, 2.33, cz + 0.155], [fx, 2.33, cz - 0.155], [fx, 2.64, cz - 0.155], [fx, 2.64, cz + 0.155], SIGN55.faces[i]);
        quadPart(mSigns, [fx, 2.24, cz + 0.17], [fx, 2.24, cz - 0.17], [fx, 2.28, cz - 0.17], [fx, 2.28, cz + 0.17], SIGN55.plaques[i]); }
      quadPart(mSigns, [wx + 0.006, 2.74, kz + 0.42], [wx + 0.006, 2.74, kz - 0.42], [wx + 0.006, 3.24, kz - 0.42], [wx + 0.006, 3.24, kz + 0.42], SIGN55.reception);
      for (let k = 0; k < 5; k++) { const pz = DESK.z0 + 0.55 + k * ((DESK.z1 - DESK.z0 - 1.1) / 4);
        rbox(mDeskWood, DESK.x1 + 0.012, DESK.top * 0.5, pz, 0.024, DESK.top - 0.32, (DESK.z1 - DESK.z0 - 0.6) / 5 - 0.12, 0.006); }
      boxW(mBrass, DESK.x1 + 0.016, 0.07, (DESK.z0 + DESK.z1) / 2, 0.012, 0.08, DESK.z1 - DESK.z0 - 0.04, 4 | 16);
      rbox(mDeskWood, DESK.x1 - 0.1, DESK.top + 0.16, LOB.z - 5.8, 0.12, 0.24, 0.2, 0.01);
      for (const [dy, dz] of [[0.05, -0.04], [0.1, 0.04]]) rbox(mWhite, DESK.x1 - 0.04, DESK.top + 0.12 + dy, LOB.z - 5.8 + dz, 0.01, 0.16, 0.1, 0.003);
      lathe(mSteelDark, [[0.0, 0], [0.03, 0], [0.032, 0.09], [0.0, 0.09]], DESK.x1 - 0.18, DESK.top + 0.04, LOB.z - 2.4, 14);
      for (const pz of [-0.012, 0.012]) bar(mDeskTop, [DESK.x1 - 0.18 + pz, DESK.top + 0.1, LOB.z - 2.4], [DESK.x1 - 0.16 + pz, DESK.top + 0.2, LOB.z - 2.39], 0.004, 5);
      rbox(mDeskTop, DESK.x0 + 0.25, DESK.top + 0.25, LOB.z - 4.6, 0.06, 0.34, 0.52, 0.01);
      boxW(mMonitor, DESK.x0 + 0.218, DESK.top + 0.27, LOB.z - 4.6, 0.002, 0.28, 0.46, 8);
      rbox(mDeskTop, DESK.x0 + 0.25, DESK.top + 0.08, LOB.z - 4.6, 0.12, 0.12, 0.06, 0.01);
      rbox(mSteelDark, DESK.x0 + 0.3, DESK.top + 0.07, LOB.z - 3.6, 0.16, 0.06, 0.1, 0.01); }
    /* (build 17) THE PAINTING over the sofas on the right wall (props/PROMPTS.txt 13: a canal at dawn in old Siam), whole in a
       deep gilt frame, its picture light above it (a brass shade on an arm, its glow on the painting) */
    { const pw = 2.41, ph = 1.6, cz = LOB.z - 4.15, cy = 2.25, fx = LB.x1 - 0.01;
      const mPaint = M({ color: 0x1a1a1a, roughness: 0.62, emissive: 0x060606 }); mPaint.visible = false;
      quadUV(mPaint, [fx - 0.05, cy - ph / 2, cz - pw / 2], [fx - 0.05, cy - ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz - pw / 2]);
      if (have('w55painting')) loadImageTexture('w55painting', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8; t.flipY = false; mPaint.map = t; mPaint.color.setHex(0xf4f0e8); mPaint.visible = true; mPaint.needsUpdate = true; }).catch(() => {});
      else waiting.add('w55painting');
      for (const [dy, dz, h, w] of [[ph / 2 + 0.06, 0, 0.12, pw + 0.24], [-ph / 2 - 0.06, 0, 0.12, pw + 0.24], [0, pw / 2 + 0.06, ph, 0.12], [0, -pw / 2 - 0.06, ph, 0.12]])
        rbox(mGilt, fx - 0.05, cy + dy, cz + dz, 0.1, h, w, 0.02);
      bar(mBrass, [fx - 0.01, cy + ph / 2 + 0.22, cz], [fx - 0.2, cy + ph / 2 + 0.26, cz], 0.012, 8);
      rbox(mBrass, fx - 0.24, cy + ph / 2 + 0.25, cz, 0.12, 0.06, 0.7, 0.02);
      pool(fx - 0.06, cy + 0.35, cz, 2.6, 1.6, 0xffe6c0, 0.18, { parent: gL, ry: -Math.PI / 2, rx: 0, look: 'lobby' }); }
    /* (build 17) a low coffee table before the sofas, dark wood on four short legs, a celadon bowl on it (build 21: between the two
       sofas, which face each other across it) */
    { const tx = LB.x1 - 1.55, tz = LOB.z - 4.15;
      rbox(mWood, tx, 0.42, tz, 0.7, 0.05, 1.3, 0.012);
      for (const [a, b] of [[-0.3, -0.58], [0.3, -0.58], [-0.3, 0.58], [0.3, 0.58]]) rbox(mDeskWood, tx + a, 0.2, tz + b, 0.05, 0.4, 0.05, 0.008);
      lathe(mCeladon, [[0.0, 0], [0.06, 0], [0.12, 0.05], [0.15, 0.1], [0.14, 0.11], [0.11, 0.06], [0.0, 0.05]], tx, 0.445, tz, 28);
      solidXZ(tx - 0.38, tz - 0.68, tx + 0.38, tz + 0.68, 0.6); }
    /* (build 21) THE SOFAS (props/PROMPTS.txt 16: a 1990s three-seater in burgundy velvet on carved teak; Meshy, his way): one
       against the right wall under the painting, facing the lobby, the other facing it across the table, the rug under the
       three; the boxes that stood for them are drawn only until the model lands (their own group, out of the lobby's merge) */
    { const sz = LOB.z - 4.15, SOFAS = [[LB.x1 - 0.43, -Math.PI / 2, 0], [LB.x1 - 2.67, Math.PI / 2, 1]];
      quadUV(mRug, [LB.x1 - 3.15, 0.003, sz + 1.2], [LB.x1 - 0.05, 0.003, sz + 1.2], [LB.x1 - 0.05, 0.003, sz - 1.2], [LB.x1 - 3.15, 0.003, sz - 1.2]);
      flush(gL);
      const stand0 = new THREE.Group(); stand0.name = 'the lobby sofas\' stand-ins (drawn until the model lands)'; gL.add(stand0);
      for (const [sx, ry] of SOFAS) { const back = ry < 0 ? 1 : -1;
        rbox(mPadded, sx, 0.22, sz, 0.78, 0.44, 1.9, 0.06); rbox(mPadded, sx + back * 0.3, 0.62, sz, 0.18, 0.8, 1.9, 0.04);
        solidXZ(sx - 0.39, sz - 1.03, sx + 0.39, sz + 1.03, 0.9); }
      flush(stand0);
      if (have('w55sofa')) for (const [sx, ry, i] of SOFAS) place('lobbySofa' + i, 'w55sofa', sx, 0, sz, ry, { parent: gL, h: 1.087, done: () => { stand0.visible = false; } }); }
    /* (R37, 21 Dec 2026: "Is there any part in this chapter that could be non platonic? Make sure it is kept strictly platonic with
       no room for other interpretation") AN ARMCHAIR IN THE LOBBY, the rooms' own low club chair, before the coffee table and
       facing the glass doors: in ending C the two of them wait down here for the light, in the lobby with the night clerk at his
       desk, not in his room, and she falls asleep in it; the second glimpse shows it. Her sleeping take was fitted to this chair
       in 1203 (R14 to R24, tools/probes/e5c5seat.mjs): here the same model, scaled the same and moved the same 5 cm along its own
       depth (a placed model's `done` is handed the model INSIDE its turned group, so 1203's `position.z += 0.05` is already in the
       chair's own frame: build 135 turned it as if it were the world's and stood the chair 7 cm back and 5 cm aside of her, her
       hips 1.3 cm out over the front of its seat, measured by e5c5shots.mjs DIAG), so the fit holds. Its code stand-in drawn
       only until the model lands */
    { const cx = LB.x1 - 1.55, cz = LOB.z - 2.3, ry = 0, cr = Math.cos(ry), sr = Math.sin(ry);
      LOBCHAIR.at = [cx, 0.45, cz]; LOBCHAIR.ry = ry;
      const sG = new THREE.Group(); sG.name = "the lobby's armchair drawn in code (a stand-in)"; gL.add(sG);
      rbox(mPadded, cx, 0.22, cz, 0.72, 0.44, 0.72, 0.06); rbox(mPadded, cx - 0.3 * sr, 0.6, cz - 0.3 * cr, 0.72, 0.8, 0.12, 0.04);
      flush(sG);
      solidXZ(cx - 0.38, cz - 0.38, cx + 0.38, cz + 0.38, 0.9);
      /* (R38, 21 Dec 2026: "She is still floating off the sofa or chair. Cant you move her into the chair more without her legs
         clipping into it?") her sleeping take slumps forward with her feet drawn back under her, so on this deep seat her
         calves met its front unless she sat on its edge (27 cm out from where 1203's fit stands her). This one chair, the
         lobby's, is made a third shallower (its depth 0.66 of 1203's, its back's front kept where it was: tools/probes/
         e5c5seat.mjs CHAIRS='1,1,0.66,-0.085'), so she sits 17 cm further into it with nothing of her through it (0 chair hits
         at her rest, her seat carried: c_yfilm.js SEAT55.dozeDf, dozeDy) */
      if (have(WK.chair)) place('lobbyChair', WK.chair, cx, 0, cz, ry, { parent: gL, h: 0.84, done: (m) => {
        sG.visible = false; m.scale.y *= 0.76; m.scale.z *= 0.8 * 0.66; m.position.z += 0.05 - 0.085; } }); }
    /* (build 17) THE LOBBY'S PALMS (Meshy, his way: props/PROMPTS.txt 11): a pair inside the glass doors, a pair by the lift */
    if (have(WK.plant)) for (const [px, pz, ry, i] of [[-1.75, LB.z1 - 0.7, 0.4, 0], [1.75, LB.z1 - 0.7, 2.1, 1], [-1.45, LB.z0 + 0.7, 3.3, 2], [1.45, LB.z0 + 0.7, 4.6, 3]])
      place('lobbyPalm' + i, WK.plant, LOB.x + px, 0, pz, ry, { parent: gL, h: 1.6, solid: [0.5, 0.5, 1.2] });
    /* the warm downlights' pools on the stone */
    for (const [px, pz] of [[LOB.x - 3, LOB.z - 6], [LOB.x + 3, LOB.z - 6], [LOB.x - 3, LOB.z - 1.5], [LOB.x + 3, LOB.z - 1.5], [LOB.x, LOB.z - 4]]) {
      pool(px, 0.006, pz, 2.6, 2.6, 0xffe2b8, 0.22, { parent: gL, look: 'lobby' }); }
    /* (build 21) THE LOBBY'S CEILING, read against the kind of place (a three-star of the 1990s in Bangkok at night: it was one
       dark plane with no light in it): a plaster drop 0.9 m wide round the back and both side walls, its underside at 3.30, and
       over the middle the raised tray at 3.60 with a hidden warm strip along its edge (the cove: its face lit warm and its glow
       laid along the tray); round downlights in the drop every two metres or so, each washing the wall under it, and five in
       the tray over the five pools of light on the stone */
    { const BW = 0.9, yb = 3.30, ys = 3.45, inset = 0.75;
      boxW(mLobCeil, LOB.x, (yb + ys) / 2, LB.z0 + BW / 2, LB.x1 - LB.x0, ys - yb, BW, 32 | 1);
      boxW(mLobCeil, LB.x0 + BW / 2, (yb + ys) / 2, (LB.z0 + BW + LB.z1 - 0.01) / 2, BW, ys - yb, LB.z1 - 0.01 - (LB.z0 + BW), 32 | 4 | 1);
      boxW(mLobCeil, LB.x1 - BW / 2, (yb + ys) / 2, (LB.z0 + BW + LB.z1 - 0.01) / 2, BW, ys - yb, LB.z1 - 0.01 - (LB.z0 + BW), 32 | 8 | 1);
      vquadZ(mCove, LB.z0 + inset, LB.x0 + inset, LB.x1 - inset, ys, LB.h, 1, true);
      vquadX(mCove, LB.x0 + inset, LB.z0 + inset, LB.z1 - 0.01, ys, LB.h, 1, true);
      vquadX(mCove, LB.x1 - inset, LB.z0 + inset, LB.z1 - 0.01, ys, LB.h, -1, true);
      const ty = LB.h - 0.003, tl = LB.z1 - 0.01 - (LB.z0 + inset);
      pool(LOB.x, ty, LB.z0 + inset + 1.0, LB.x1 - LB.x0 - 2 * inset, 2.0, 0xffd6a8, 0.46, { parent: gL, rx: Math.PI / 2, map: coveTex, look: 'lobby' });
      pool(LB.x0 + inset + 1.0, ty, (LB.z0 + inset + LB.z1) / 2, tl, 2.0, 0xffd6a8, 0.46, { parent: gL, rx: Math.PI / 2, ry: Math.PI / 2, map: coveTex, look: 'lobby' });
      pool(LB.x1 - inset - 1.0, ty, (LB.z0 + inset + LB.z1) / 2, tl, 2.0, 0xffd6a8, 0.46, { parent: gL, rx: Math.PI / 2, ry: -Math.PI / 2, map: coveTex, look: 'lobby' });
      const down = (x, y, z, r, wall) => {
        lathe(mSodiumWarm, [[0.0, -0.002], [r - 0.01, -0.002], [r, 0.0]], x, y - 0.004, z, 20);
        lathe(mBrass, [[r, -0.001], [r + 0.025, -0.001], [r + 0.025, 0.002], [r, 0.002]], x, y - 0.004, z, 20);
        glow(x, y - 0.06, z, 0.5, 0xfff0d8, 0.4, 'lobby', gL);
        if (wall) { const [wx, wz, ry] = wall; pool(wx, 2.35, wz, 1.0, 2.0, 0xffdcb0, 0.12, { parent: gL, ry, rx: 0, look: 'lobby' }); } };
      for (const xx of [-4.2, -2.4, 2.4, 4.2]) down(LOB.x + xx, yb, LB.z0 + BW / 2, 0.06, [LOB.x + xx, LB.z0 + 0.008, 0]);
      for (const zz of [71.8, 74.2, 77.4, 80.2]) down(LB.x0 + BW / 2, yb, LOB.z - 80 + zz, 0.06, [LB.x0 + 0.008, LOB.z - 80 + zz, Math.PI / 2]);
      for (const zz of [71.8, 80.2]) down(LB.x1 - BW / 2, yb, LOB.z - 80 + zz, 0.06, [LB.x1 - 0.008, LOB.z - 80 + zz, -Math.PI / 2]);
      for (const [px, pz] of [[LOB.x - 3, LOB.z - 6], [LOB.x + 3, LOB.z - 6], [LOB.x - 3, LOB.z - 1.5], [LOB.x + 3, LOB.z - 1.5], [LOB.x, LOB.z - 4]]) down(px, LB.h, pz, 0.08, null); }
    /* the dado: teak boards to 0.95 m round the lobby's three walls (the lift's frame left clear), its moulded rail on top */
    { const dh = 0.95;
      for (const [a, b] of [[LB.x0, LOB.x - 0.62], [LOB.x + 0.62, LB.x1]]) { vquadZ(mCorDado, LB.z0 + 0.008, a, b, 0, dh, 1); boxW(mDeskWood, (a + b) / 2, dh + 0.02, LB.z0 + 0.02, b - a, 0.04, 0.03, 1 | 16 | 32); }
      vquadX(mCorDado, LB.x0 + 0.008, LB.z0, LB.z1 - 0.02, 0, dh, 1); boxW(mDeskWood, LB.x0 + 0.02, dh + 0.02, (LB.z0 + LB.z1) / 2, 0.03, 0.04, LB.z1 - LB.z0 - 0.04, 4 | 16 | 32);
      vquadX(mCorDado, LB.x1 - 0.008, LB.z0, LB.z1 - 0.02, 0, dh, -1); boxW(mDeskWood, LB.x1 - 0.02, dh + 0.02, (LB.z0 + LB.z1) / 2, 0.03, 0.04, LB.z1 - LB.z0 - 0.04, 8 | 16 | 32); }
    /* brass sconces in the corridors' own pattern, a size up: either side of the lift and either side of the painting */
    { const sconce = (px, pz, nx, nz, y) => { const mt = B({ color: 0xffe2b0, side: THREE.DoubleSide }), sx = px + nx * 0.17, sz = pz + nz * 0.17;
        rbox(mBrass, px + nx * 0.008, y + 0.075, pz + nz * 0.008, nx ? 0.016 : 0.12, 0.24, nz ? 0.016 : 0.12, 0.004);
        bar(mBrass, [px + nx * 0.016, y, pz + nz * 0.016], [sx, y, sz], 0.0075, 8);
        bar(mBrass, [sx, y - 0.006, sz], [sx, y + 0.085, sz], 0.01, 10);
        lathe(mBrass, [[0.0, 0], [0.018, 0], [0.018, 0.032], [0.0, 0.032]], sx, y + 0.085, sz, 12);
        const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.115, 0.22, 28, 1, true), mt); shade.position.set(sx, y + 0.17, sz); gL.add(shade); owned.push(shade.geometry);
        pool(px + nx * 0.006, y + 0.1, pz + nz * 0.006, 1.3, 1.7, 0xffd49a, 0.2, { parent: gL, ry: nx > 0 ? Math.PI / 2 : nx < 0 ? -Math.PI / 2 : 0, rx: 0, look: 'lobby' });
        glow(sx, y + 0.17, sz, 0.55, 0xffe0b0, 0.3, 'lobby', gL); };
      for (const xx of [-2.2, 2.2]) sconce(LOB.x + xx, LB.z0, 0, 1, 1.95);
      for (const zz of [LOB.z - 6.1, LOB.z - 2.2]) sconce(LB.x1, zz, -1, 0, 1.95); }
    /* the lift's call button beside its frame (one: the ground floor only goes up), lit by liftCall as the floors' are */
    const lbtn = B({ color: 0x504a40 });
    rbox(mSteel, LOB.x + 0.66, 1.12, LB.z0 + 0.012, 0.1, 0.16, 0.016, 0.003);
    bar(lbtn, [LOB.x + 0.66, 1.12, LB.z0 + 0.018], [LOB.x + 0.66, 1.12, LB.z0 + 0.026], 0.018, 14);
    /* the lobby's lift: its car behind the back wall (its doors' leaves for liftDoors: FLOORS.L) */
    { const X = LOB.x, zl = LB.z0;
      floor(mSteelDark, X + CAR.x0, zl - 0.12 - 1.6, X + CAR.x1, zl - 0.12, 0.002);
      ceilQ(mSteel, X + CAR.x0, zl - 0.12 - 1.6, X + CAR.x1, zl - 0.12, CAR.h);
      vquadX(mSteel, X + CAR.x0, zl - 0.12 - 1.6, zl - 0.12, 0, CAR.h, 1); vquadX(mSteel, X + CAR.x1, zl - 0.12 - 1.6, zl - 0.12, 0, CAR.h, -1);
      vquadZ(mSteel, zl - 0.12 - 1.6, X + CAR.x0, X + CAR.x1, 0, CAR.h, 1);
      flush(gL);
      const doorsG = new THREE.Group(); gL.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mBrass, X + s * 0.225, DOOR_H / 2, zl - 0.06, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }
      const lsol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl - 0.06);
      FLOORS.L = { F: 'L', P: LOB, G: gL, lamps: [], doors: {}, lift: { lL, lR, sol: lsol, k: -1, btn: lbtn } }; }
    /* THE BREAKFAST ROOM (ending D's seven in the morning). (M7) It stood east of the lobby with tall windows onto nothing: from
       his table the lens looked out at a bare grey sky and the street's far row hanging in it on the wrong side of the hotel
       (build 40, the picture Dd-15). It is now THE HOTEL'S COFFEE SHOP, west of the lobby inside the tower's own width, behind
       the lit window the opening's street already shows in the stone left of the lobby's glass (CAFEWIN, the one table both
       read): seen from inside in the morning, that window looks out over the forecourt and the porch to the road, the
       viaduct and the far row, the street the night began on */
    const CAFEWIN = { x0: LOB.x - 11.2, x1: LOB.x - 7.0, y0: 0.5, y1: 3.2 };
    const BR = { x0: LOB.x - 12.0, x1: LB.x0 - 0.12, z0: LOB.z - 10.0, z1: LB.z1 - 0.12 };
    floor(mStone, BR.x0, BR.z0, BR.x1, BR.z1, 0);
    ceilQ(mCeil, BR.x0, BR.z0, BR.x1, BR.z1, LB.h);
    wallRun(mLobbyWall, 'x', BR.z0 - 0.06, 0.12, BR.x0, BR.x1, 0, LB.h, [], { sides: 1 });
    wallRun(mLobbyWall, 'x', BR.z1 + 0.06, 0.12, BR.x0, BR.x1, 0, LB.h, [{ a0: CAFEWIN.x0, a1: CAFEWIN.x1, y0: CAFEWIN.y0, y1: CAFEWIN.y1 }], { sides: 2 });
    wallRun(mLobbyWall, 'z', BR.x0 - 0.06, 0.12, BR.z0, BR.z1, 0, LB.h, [], { sides: 1 });
    /* (its east wall is the lobby's west wall's other face: that box is drawn and made solid by the lobby, so no caps here) */
    wallRun(mLobbyWall, 'z', LB.x0 - 0.06, 0.12, BR.z0, BR.z1, 0, LB.h, [], { sides: 2, caps: false, solid: false });
    /* the window from inside: its glass, a dark steel frame in three panes and a transom, a stone sill */
    { const gz = LB.z1 - 0.05, fz = LB.z1 - 0.06, cw = (CAFEWIN.x0 + CAFEWIN.x1) / 2, ww = CAFEWIN.x1 - CAFEWIN.x0, hh = CAFEWIN.y1 - CAFEWIN.y0;
      vquadZ(mGlass, gz, CAFEWIN.x0, CAFEWIN.x1, CAFEWIN.y0, CAFEWIN.y1, -1);
      for (const fx of [CAFEWIN.x0 + 0.03, LOB.x - 9.8, LOB.x - 8.4, CAFEWIN.x1 - 0.03]) boxW(mSteelDark, fx, (CAFEWIN.y0 + CAFEWIN.y1) / 2, fz, 0.06, hh, 0.06, 63);
      for (const fy of [CAFEWIN.y0 + 0.03, 2.55, CAFEWIN.y1 - 0.03]) boxW(mSteelDark, cw, fy, fz, ww, 0.06, 0.06, 63);
      rbox(mStonePale, cw, CAFEWIN.y0 - 0.02, BR.z1 - 0.07, ww + 0.16, 0.04, 0.16, 0.006); }
    /* HIS TABLE by the window's middle pane, and four more in the room, each a table for two (its chairs across it, along the
       room's length); the buffet along the back wall */
    const BKT = [LOB.x - 9.1, BR.z1 - 1.06];
    const BREAKFAST = [BKT, [LOB.x - 10.75, LOB.z - 4.7], [LOB.x - 7.45, LOB.z - 4.7], [LOB.x - 10.75, LOB.z - 1.4], [LOB.x - 7.45, LOB.z - 1.4]];
    for (const [tx, tz] of BREAKFAST) {
      lathe(mWhite, [[0.0, 0], [0.4, 0], [0.4, 0.03], [0.0, 0.03]], tx, 0.72, tz, 28);
      lathe(mSteelDark, [[0.04, 0], [0.04, 0.72], [0.0, 0.72]], tx, 0, tz, 12);
      lathe(mSteelDark, [[0.0, 0], [0.24, 0], [0.24, 0.015], [0.0, 0.015]], tx, 0, tz, 20);
      solidXZ(tx - 0.42, tz - 0.42, tx + 0.42, tz + 0.42, 0.8); }
    flush(gL);
    /* (M7) THE BREAKFAST ROOM DRESSED: two of the cafe's bentwood chairs at each table (episode 5 chapter 2's, declared:
       WORLD_REUSE), facing across it; the buffet along the back wall, a counter in code with Chad's own chafing dishes on it
       (episode 2 chapter 2's, declared); and HIS TABLE laid for one: a plate, a cup of coffee on its saucer, a napkin, his
       phone face up (episode 4 chapter 2's, his own); the chair across from him empty, the morning street behind it */
    BREAKFAST.forEach(([tx, tz], i) => {
      place('bkChair' + i + 'S', 'w52chair', tx, 0, tz - 0.58, 0, { parent: gL, h: 0.86 });
      place('bkChair' + i + 'N', 'w52chair', tx, 0, tz + 0.58, Math.PI, { parent: gL, h: 0.86 }); });
    { const cx = (BR.x0 + BR.x1) / 2, cz = BR.z0 + 0.42;
      rbox(mWood, cx, 0.44, cz, 4.4, 0.88, 0.62, 0.02); rbox(mStone, cx, 0.895, cz, 4.48, 0.03, 0.68, 0.01);
      solidXZ(cx - 2.24, cz - 0.34, cx + 2.24, cz + 0.34, 0.9);
      /* (R12: his chafing dishes are ONE model of the whole row of them, 2.9 m long at this height: four copies 1.07 m apart
         stood inside one another and the last ran into the wall past the counter's end, two 2 m apart still overlapped by
         0.9 m (tools/probes/e5c5clips.mjs, 18 Dec 2026). The one row, in the middle of the counter's 4.4 m) */
      place('bkWarm0', 'foodwarmer', cx, 0.91, cz, 0, { parent: gL, h: 0.3 }); }
    /* his setting, he sitting on the room's side facing the window (his right toward -x): the plate before him, the cup on
       its saucer at his right hand, the napkin at his left, his phone face up beyond the plate. HIS PHONE'S SCREEN (the film
       lights it as her message comes: bkScreen): a picture of the phone's lock screen laid just over the model's own glass,
       sized to the model as it lands (e5c1's holdPhone measures the same way), its top away from him */
    const bkScr = { m: null, k: 0 };
    function bkScreen(k) { bkScr.k = k; if (bkScr.m) { bkScr.m.visible = k > 0.005; bkScr.m.material.color.setScalar(Math.min(1, Math.max(0, k))); } }
    { const [tx, tz] = BKT, top = 0.752;
      place('bkPlate', 'w51plate', tx, top, tz - 0.2, 0, { parent: gL, h: 0.024 });
      place('bkSaucer', 'w52saucer', tx - 0.24, top, tz - 0.12, 0, { parent: gL, h: 0.018 });
      place('bkCup', 'w52kopi', tx - 0.24, top + 0.012, tz - 0.12, Math.PI * 0.3, { parent: gL, h: 0.068 });
      place('bkNapkin', 'w52napkin', tx + 0.24, top, tz - 0.2, 0.3 - Math.PI / 2, { parent: gL, h: 0.004 });
      place('bkPhone', 'e4phone', tx - 0.07, top, tz + 0.08, 0.12, { parent: gL, done: (m, g) => {
        g.updateWorldMatrix(true, true);
        const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), bb = new THREE.Box3(), mm = new THREE.Matrix4();
        m.traverse(q => { if (q.isMesh && q.geometry) { if (!q.geometry.boundingBox) q.geometry.computeBoundingBox();
          bb.union(q.geometry.boundingBox.clone().applyMatrix4(mm.multiplyMatrices(inv, q.matrixWorld))); } });
        if (bb.isEmpty()) return;
        const lx = bb.max.x - bb.min.x, lz = bb.max.z - bb.min.z, alongZ = lz >= lx, L = alongZ ? lz : lx, W = alongZ ? lx : lz;
        const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d');
        const gr = x.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#1c2a3e'); gr.addColorStop(1, '#0a1018'); x.fillStyle = gr; x.fillRect(0, 0, 256, 512);
        x.textAlign = 'center'; x.fillStyle = '#e8eef6'; x.font = '300 66px sans-serif'; x.fillText('7:12', 128, 112);
        x.font = '18px sans-serif'; x.fillStyle = '#a8b6c8'; x.fillText('Friday', 128, 144);
        x.fillStyle = 'rgba(236,240,246,0.9)'; x.beginPath(); x.roundRect(14, 186, 228, 118, 16); x.fill();
        x.fillStyle = '#2e9e5c'; x.beginPath(); x.roundRect(26, 198, 26, 26, 6); x.fill();
        x.textAlign = 'left'; x.fillStyle = '#1a1e26'; x.font = 'bold 17px sans-serif'; x.fillText('Cheryl', 60, 218);
        x.font = '13px sans-serif'; x.fillStyle = '#6a7280'; x.textAlign = 'right'; x.fillText('now', 230, 218);
        x.textAlign = 'left'; x.fillStyle = '#20242c'; x.font = '15px sans-serif';
        ['Changed my flight. Going home', 'today. Don\'t come to the', 'airport.'].forEach((ln, j) => x.fillText(ln, 26, 248 + j * 19));
        const tx2 = new THREE.CanvasTexture(cv); tx2.colorSpace = THREE.SRGBColorSpace; tx2.anisotropy = 8; madeTex.push(tx2);
        const sm = new THREE.MeshBasicMaterial({ map: tx2, toneMapped: false }); mats.push(sm);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.86, L * 0.9), sm); scr.name = 'his phone\'s lit screen (M7)';
        scr.rotation.set(-Math.PI / 2, 0, alongZ ? Math.PI : -Math.PI / 2);
        scr.position.set((bb.min.x + bb.max.x) / 2, bb.max.y + 0.0012, (bb.min.z + bb.max.z) / 2);
        g.add(scr); bkScr.m = scr; bkScreen(bkScr.k); } }); }

    /* ================================================================ THE STREET AT NIGHT (the opening): the porch over the
       drop-off, its drive, the road under the elevated railway's concrete, its pillars and its deck (M4: the plan's 6.1, its
       real things read against the kind of place: the food carts closing, the shop's light, the motorbike taxis, the signs) */
    const ST = { porch: LB.z1, drive: [LB.z1, LOB.z + 13.0], road: [LOB.z + 13.0, LOB.z + 34.0], rail: LOB.z + 23.5 };
    /* (R32 and R33, 21 Dec 2026: the AAA pass's A4, THE ROAD WET AFTER RAIN) every light over the road laid again in it as a
       streak running from under it toward the lens, as a wet road at night shows it: painted light (v9.4), one card a light
       in one instanced mesh, laid each frame from where the lens stands (wetTick), only on the road's asphalt (the drive under
       the porch's roof and the raised median stay dry). A light that stands gives its own here as it is built (a lamp's head,
       a lit shop, its sign, the pharmacy's cross: wetSrc); the cars and the taxi give theirs each frame (WET.cars, WET.taxi).
       Each: x, y, z its place; w its streak's width; c its colour; k its strength; f the way it shines (a car's lamp, seen in
       the road only from where it points) */
    const WET = { src: [], cars: [], taxi: [], mesh: null, max: 220 };
    const wetSrc = (x, y, z, w, c, k, f = null) => { WET.src.push({ x, y, z, w, c, k, f }); };
    floor(mPave, LOB.x - 200, ST.drive[0], LOB.x + 200, ST.drive[1], GY_DRIVE);
    floor(mAsphalt, LOB.x - 200, ST.road[0], LOB.x + 200, ST.road[1], GY_ROAD);
    boxW(mKerb, LOB.x, (GY_DRIVE + GY_ROAD) / 2, ST.drive[1], 400, GY_DRIVE - GY_ROAD, 0.2, 1 | 16);
    /* the porch's roof on four columns, its soffit's downlights */
    rbox(mConcrete, LOB.x, 4.2, (ST.drive[0] + ST.drive[1]) / 2, 14, 0.4, ST.drive[1] - ST.drive[0], 0.05);
    for (const [px, pz] of [[-6, 4.0], [6, 4.0], [-6, 11.5], [6, 11.5]]) {
      rbox(mStonePale, LOB.x + px, 2.0 + GY_DRIVE / 2, LOB.z + pz, 0.5, 4.0 - GY_DRIVE, 0.5, 0.03);
      for (const yy of [GY_DRIVE + 0.18, 3.7]) rbox(mBrass, LOB.x + px, yy, LOB.z + pz, 0.53, 0.05, 0.53, 0.01);
      solidBox(0.6, 1.2, 0.6, LOB.x + px, 0.6, LOB.z + pz); }
    for (const [px, pz] of [[-3, 6], [3, 6], [-3, 10], [3, 10], [0, 8]]) pool(LOB.x + px, GY_DRIVE + 0.006, LOB.z + pz, 3.2, 3.2, 0xffe0b0, 0.2, { parent: gL, look: 'street' });
    /* the railway's deck over the road, on its pillars every 25 m */
    rbox(mConcrete, LOB.x, 11.0, ST.rail, 400, 1.6, 8.5, 0.1);
    const mPier = M({ map: mConcrete.map || null, color: 0x9a948a, roughness: 0.92, emissive: 0x1e1812 });
    for (let px = -200; px <= 200; px += 25) { rbox(mPier, LOB.x + px, 5.2, ST.rail, 1.8, 10.4 - GY_ROAD, 1.8, 0.06); rbox(mPier, LOB.x + px, 10.0, ST.rail, 3.0, 0.8, 7.0, 0.05); }
    /* (build 17) THE STREET MADE A PLACE, read against the plan's 6.1 from the opening's porch shot (it was a lit box on a dark
       plain with one pillar and the sky): the viaduct's parapets; THE ROAD's median under the piers with its black and white
       kerbs, its lane dashes and edge lines; the far pavement and its kerb; SODIUM LAMPS on both kerbs every 25 m, their arms
       over the road (one mesh of pools under them all); THE HOTEL'S TOWER over the porch (thirteen floors, its windows drawn
       here) with its sides and its roof's red "HOTEL" sign; the ground floor's stone either side of the lobby's glass with the
       coffee shop's lit window; the porch's fascia and its lit soffit, the glass doors' frames, the doorman's stand, a brass
       luggage trolley, two palms; and THE TRAIN on the near track: four lit cars, nearly empty (the plan's 8) */
    const STX = { far: ST.road[1] + 4.5, medZ: [ST.rail - 2.0, ST.rail + 2.0], hw: 12.0, top: 46.0, deep: 20.0 };
    for (const zz of [ST.rail - 4.15, ST.rail + 4.15]) boxW(mConcrete, LOB.x, 12.35, zz, 400, 1.1, 0.2, 1 | 2 | 16);
    /* the median: raised, its kerbs painted in black and white blocks (as Bangkok's are), the piers standing on it */
    { const my = GY_ROAD + 0.18;
      floor(mConcrete, LOB.x - 200, STX.medZ[0], LOB.x + 200, STX.medZ[1], my);
      for (const [zz, f] of [[STX.medZ[0], 2], [STX.medZ[1], 1]]) boxW(mKerbPaint, LOB.x, (my + GY_ROAD) / 2, zz, 400, my - GY_ROAD, 0.02, f);
      solidXZ(LOB.x - 200, STX.medZ[0], LOB.x + 200, STX.medZ[1], 0.5); }
    /* ================================================================ (build 24) THE STREET'S SHOPHOUSES, BUILT IN CODE
       (R10 of the plan: "The street looks ridiculous with that single image looking like a flat card throughout. You need
       to build it in code to look like the image as the area is too big."): the reference picture (props/PROMPTS.txt 12)
       read for what a Bangkok shophouse row is, and every unit BUILT: its width and storeys, its paint and its weather (the
       black streaks under every sill and ledge, the mould under its coping), the concrete ledges that draw the picture's
       deep lines, its windows dark or lit in their frames and surrounds behind their steel grilles, its air conditioners on
       their brackets, its balcony with a railing and the washing, its shop (a lit mini mart, a pharmacy and its green
       cross, a noodle shop under its half-raised shutter, a guest house's small lobby: their insides the picture's own,
       props/shopfronts.py) or its roller shutter or folding gate, its sign in Thai and English (props/shopsigns.py), its
       awning, its parapet, water tank and aerial; the concrete poles on the kerb with their cables sagging between them
       and down to the houses. The far side along its own pavement; the hotel's neighbours on theirs, the hotel set back
       behind its porch. Full detail within 95 m of the porch; plainer past it, where the haze takes them. */
    const SHOPIN = { mart: [0.0, 0.0, 0.5, 0.5], pharm: [0.0, 0.5, 0.5, 0.9915], noodle: [0.5, 0.0, 1.0, 0.28612], lobby: [0.5, 0.28612, 1.0, 1.0] };   // (props/shopfronts.py)
    const SIGNCELL = (i) => [(i % 2) * 0.5, (i >> 1) / 9, (i % 2) * 0.5 + 0.5, ((i >> 1) + 1) / 9], CROSSCELL = [0.0, 8 / 9, 0.125, 1.0];   // (props/shopsigns.py)
    const GRILLE = (i) => [(i % 2) * 0.5, (i >> 1) * 0.25, (i % 2) * 0.5 + 0.5, (i >> 1) * 0.25 + 0.25];
    const SHOPH = { far: ST.road[1] + 3.5, near: ST.drive[1] - 3.5, gf: 3.8, st: 3.2, detail: 95, end: 200 };
    const flipped = (c) => { const t = tex(done(THREE, c, false)); t.flipY = false; return t; };
    const plasterMap = wPic(wPlaster(55330), 5.0, 5.0);
    /* (each paint glows a little of its own colour: the street lamps' light on it, so the pastels read at night as the picture's do) */
    const PAINTS = [0xd9d2c0, 0xa9cdb9, 0xbfb39e, 0xc99d92, 0xcfcdc4, 0xd6c79f, 0xa9a69c, 0xb9c4c8].map(c => M({ map: plasterMap, color: c, roughness: 0.94, emissive: new THREE.Color(c).multiplyScalar(0.07) }));
    const mStreak = M({ map: flipped(wStreaks(55331)), transparent: true, opacity: 0.75, depthWrite: false, roughness: 1 });
    const winMap = flipped(wWindows(55332));
    const mWinDark = M({ map: winMap, roughness: 0.3, metalness: 0.1, emissive: 0x050608 }), mWinLit = B({ map: winMap });
    const mGrille = M({ map: flipped(wGrilles()), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6 });
    const mBracket = M({ color: 0x9c9a94, roughness: 0.7, emissive: 0x0c0c0c });
    const mACBody = M({ color: 0xd0cec6, roughness: 0.7, emissive: 0x0a0a0a }), mACFront = M({ map: flipped(wACFront(55333)), roughness: 0.7, emissive: 0x0a0a0a });
    const rollMap = wPic(wRoller(55334), 2.0, 1.2);
    const mRollGrey = M({ map: rollMap, color: 0xb0b2b0, roughness: 0.55, metalness: 0.1, emissive: 0x0a0a0a }), mRollGold = M({ map: rollMap, color: 0xc8a056, roughness: 0.45, metalness: 0.15, emissive: 0x140e04 });
    const mGate = M({ map: wPic(wGate(), 0.64, 0.64), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6, emissive: 0x141414 }), mShopDark = B({ color: 0x1a1816 });
    const AWNS = [['#2a4a8a', '#e6e6e0'], ['#2a6a44', '#e6e6e0'], ['#7c7c78', '#8e8e8a'], ['#8a2a2a', '#e6e6e0']].map(([a, b]) => M({ map: wPic(wAwning(a, b), 1.2, 1.2), roughness: 0.9, side: THREE.DoubleSide }));
    const mTube = B({ color: 0xf4fbff }), mCable = M({ color: 0x141414, roughness: 0.8 }), mPole = M({ color: 0x9a968e, roughness: 0.92, emissive: 0x0c0a08 });
    const mTank = M({ color: 0xb4b8bc, roughness: 0.4, metalness: 0.2, emissive: 0x080808 }), mTankBlue = M({ color: 0x2c5a9c, roughness: 0.6 });
    /* the laundry: a towel or a shirt hung by its shoulders, each picture its folds (soft dark runs down it), the pegged top
       and the hem a little darker; the same two pictures in five colours */
    function wCloth(seed, shirt) {
      const R = rng(seed), W = 128, H = 160, [c, x] = wCanvas(W, H);
      x.fillStyle = '#e8e6e2';
      if (shirt) { x.beginPath(); x.moveTo(34, 0); x.lineTo(50, 0); x.quadraticCurveTo(64, 16, 78, 0); x.lineTo(94, 0); x.lineTo(128, 28); x.lineTo(114, 52); x.lineTo(100, 42);
        x.lineTo(100, 160); x.lineTo(28, 160); x.lineTo(28, 42); x.lineTo(14, 52); x.lineTo(0, 28); x.closePath(); x.fill(); }
      else x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 8; i++) { const px = R() * W, w = 6 + R() * 18, a = 0.08 + R() * 0.16, g = x.createLinearGradient(px - w, 0, px + w, 0);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, `rgba(0,0,0,${a.toFixed(3)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - w, 0, w * 2, H); }
      const v = x.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(0,0,0,0.2)'); v.addColorStop(0.14, 'rgba(0,0,0,0)'); v.addColorStop(0.9, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.24)');
      x.fillStyle = v; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
      return c; }
    const clothTex = [false, true].map((sh, i) => tex(done(THREE, wCloth(55350 + i, sh), false)));
    const mCloth = [0xc84a3a, 0xe8e4d8, 0x3a5a8a, 0xd8b440, 0x5a8a5a].flatMap(c => clothTex.map(t => M({ map: t, color: c, roughness: 0.95, alphaTest: 0.5, side: THREE.DoubleSide })));
    const mKerbRed = M({ map: wPic(wKerbRed(), 2.0, 0.3), roughness: 0.8, emissive: 0x080808 });
    const mShopIn = B({ color: 0xececec }), mSignLit = B({ color: 0xf2f2f2 }), mSignDim = M({ roughness: 0.75, emissive: 0x070707 });
    const mCross = B({ color: 0xffffff, alphaTest: 0.5, side: THREE.DoubleSide }), mCrossBox = B({ color: 0x23b35f });
    for (const m of [mShopIn, mSignLit, mSignDim, mCross]) m.visible = false;
    for (const [key, ms] of [['w55shopfronts', [mShopIn]], ['w55shopsigns', [mSignLit, mSignDim, mCross]]])
      if (have(key)) loadImageTexture(key, 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
        for (const m of ms) { m.map = t; m.visible = true; m.needsUpdate = true; } }).catch(() => {});
      else waiting.add(key);
    /* a flat piece on the row's face, its corners given along the row (xa < xb) and the way it faces (f: +1 to +z, -1 to
       -z), a cell of its picture (v from the top) laid the right way round for whoever looks at it */
    const P0side = (o) => PAINTS[o.paint];
    const fq = (mat, xa, xb, y0, y1, z, f, r = [0, 0, 1, 1]) => f > 0 ? quadPart(mat, [xa, y0, z], [xb, y0, z], [xb, y1, z], [xa, y1, z], r)
                                                                      : quadPart(mat, [xb, y0, z], [xa, y0, z], [xa, y1, z], [xb, y1, z], r);
    /* ONE UNIT, u0..u1 along x, its face on z = zf turned to f, standing on `base`; `o` what it is (kind, sign, storeys, paint,
       lit), `full` whether it is drawn whole or plain */
    function shopUnit(R, u0, u1, zf, f, base, o, full) {
      const w = u1 - u0, cx = (u0 + u1) / 2, Z = (d) => zf + f * d, P = PAINTS[o.paint], gf = SHOPH.gf, st = SHOPH.st;
      const top = base + gf + (o.storeys - 1) * st, par = 0.95, a0 = u0 + 0.2, a1 = u1 - 0.2, FB = f > 0 ? 63 & ~2 : 63 & ~1;
      if (!full) {                                                     // the plain unit: its face, its ledges, its windows flat, its shutter, its parapet
        vquadZ(P, Z(0), u0, u1, base, top + par, f);
        for (let k = 0; k < o.storeys; k++) { const y0 = base + gf + (k - 1) * st;
          if (k > 0) { boxW(P, cx, y0 + 0.06, Z(0.18), w, 0.12, 0.36, f > 0 ? 1 | 16 | 32 : 2 | 16 | 32);
            const cell = R() < 0.22 ? [2, 3, 5, 6][(R() * 4) | 0] : [0, 1, 4, 7][(R() * 4) | 0];
            fq(cell === 2 || cell === 3 || cell === 5 || cell === 6 ? mWinLit : mWinDark, u0 + 0.5, u1 - 0.5, y0 + 0.95, y0 + 2.35, Z(0.01), f, WINCELL(cell)); } }
        vquadZ(R() < 0.25 ? mRollGold : mRollGrey, Z(0.012), a0, a1, base, base + 2.9, f);
        boxW(P, cx, top + par + 0.04, Z(0.06), w, 0.08, 0.3, f > 0 ? 1 | 16 : 2 | 16);
        return;
      }
      // the party walls' pilasters, full height, a little proud
      for (const px of [u0 + 0.1, u1 - 0.1]) boxW(P, px, (base + top + par) / 2, Z(0.04), 0.2, top + par - base, 0.08, FB);
      // THE GROUND FLOOR: the shopfront 0.25 back in its opening, its returns and soffit, the fascia over it with the sign
      const sh = base + 3.0, rec = Z(-0.25);
      vquadX(P, a0, Math.min(rec, Z(0)), Math.max(rec, Z(0)), base, sh, 1); vquadX(P, a1, Math.min(rec, Z(0)), Math.max(rec, Z(0)), base, sh, -1);
      orientQ(P, [a0, sh, rec], [a1, sh, rec], [a1, sh, Z(0)], [a0, sh, Z(0)], false);
      vquadZ(P, Z(0), a0, a1, sh, base + gf, f);
      if (o.sign != null) { fq(o.lit ? mSignLit : mSignDim, u0 + 0.36, u1 - 0.36, sh + 0.08, sh + 0.68, Z(0.035), f, SIGNCELL(o.sign));
        boxW(mACBody, cx, sh + 0.38, Z(0.016), w - 0.7, 0.64, 0.03, FB);
        if (o.lit) wetSrc(cx, sh + 0.38, Z(0.1), Math.min(2.0, (w - 0.72) * 0.6), 0xfff0d8, 0.2); }
      const k = o.kind;
      if (k === 'shut' || k === 'gold') {
        vquadZ(k === 'gold' ? mRollGold : mRollGrey, rec, a0, a1, base, sh - 0.12, f);
        boxW(mACBody, cx, sh - 0.08, Z(-0.12), a1 - a0, 0.2, 0.22, FB);
        boxW(mCable, cx, base + 0.04, Z(-0.24), a1 - a0, 0.08, 0.03, f > 0 ? 1 | 16 : 2 | 16);
      } else if (k === 'gate') {
        vquadZ(mShopDark, rec, a0, a1, base, sh, f);
        vquadZ(mGate, Z(-0.08), a0, a1, base, sh - 0.05, f);
        boxW(mCable, cx, sh - 0.04, Z(-0.08), a1 - a0, 0.08, 0.06, 63);
      } else if (k === 'noodle') {
        fq(mShopIn, a0, a1, base, base + 1.55, rec, f, SHOPIN.noodle);
        vquadZ(mRollGrey, Z(-0.23), a0, a1, base + 1.55, sh - 0.12, f);
        boxW(mACBody, cx, sh - 0.08, Z(-0.12), a1 - a0, 0.2, 0.22, FB);
        boxW(mCable, cx, base + 1.57, Z(-0.22), a1 - a0, 0.05, 0.04, 63);
        boxW(mTube, cx, base + 1.5, Z(-0.24), a1 - a0 - 0.4, 0.03, 0.01, 63);
        pool(cx, base + 0.006, Z(1.4), w - 0.4, 2.4, 0xffe2b0, 0.24, { parent: gL, look: 'street' });
        wetSrc(cx, base + 1.0, Z(0.3), Math.min(2.0, w * 0.5), 0xffe2b0, 0.24);
      } else {                                                         // a lit shop: the picture's own inside behind its glass
        fq(mShopIn, a0, a1, base, sh, rec, f, SHOPIN[k]);
        for (const px of [a0 + 0.03, a1 - 0.03]) boxW(mSteelDark, px, (base + sh) / 2, Z(-0.2), 0.05, sh - base, 0.05, 63);
        boxW(mSteelDark, cx, sh - 0.03, Z(-0.2), a1 - a0, 0.05, 0.05, 63);
        boxW(mTube, cx, sh - 0.09, Z(-0.15), a1 - a0 - 0.5, 0.03, 0.04, 63);
        pool(cx, base + 0.006, Z(1.6), w, 3.0, k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xf4f8ff, 0.3, { parent: gL, look: 'street' });
        wetSrc(cx, base + 1.7, Z(0.3), Math.min(2.2, w * 0.55), k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xf4f8ff, 0.34);
        if (k === 'pharm') {                                          // its lit cross, out from the fascia's corner, both faces
          const px = u1 - 0.55, py = sh + 0.95, zA = Math.min(Z(0.15), Z(0.85)), zB = Math.max(Z(0.15), Z(0.85));
          for (const dx of [-0.032, 0.032]) quadPart(mCross, [px + dx, py - 0.35, zA], [px + dx, py - 0.35, zB], [px + dx, py + 0.35, zB], [px + dx, py + 0.35, zA], CROSSCELL);
          const zc = (zA + zB) / 2; boxW(mCrossBox, px, py, zc, 0.05, 0.623, 0.24, 63); boxW(mCrossBox, px, py, zc, 0.05, 0.24, 0.623, 63);
          bar(mSteelDark, [px, py, Z(0)], [px, py, Z(0.22)], 0.02, 6);
          glow(px, py, Z(0.5), 1.8, 0x40ff90, 0.5, 'street', gL); pool(px, base + 0.006, Z(1.2), 3.0, 3.0, 0x60ff98, 0.16, { parent: gL, look: 'street' });
          wetSrc(px, py, Z(0.5), 0.7, 0x40ff90, 0.5); }
      }
      if (o.awning != null) {                                         // a canvas awning over the shopfront, its valance
        const am = AWNS[o.awning], ay0 = sh - 0.02, ay1 = sh - 0.5, ad = 1.3;
        quadUV(am, [a0 + 0.05, ay0, Z(0.02)], [a1 - 0.05, ay0, Z(0.02)], [a1 - 0.05, ay1, Z(ad)], [a0 + 0.05, ay1, Z(ad)]);
        vquadZ(am, Z(ad), a0 + 0.05, a1 - 0.05, ay1 - 0.22, ay1, f);
        for (const px of [a0 + 0.08, a1 - 0.08]) bar(mSteelDark, [px, ay0 - 0.3, Z(0.02)], [px, ay1, Z(ad - 0.02)], 0.012, 5); }
      // THE STOREYS: the slab's ledge at each floor, the window band (a window in its surround, or two, or a balcony set back)
      for (let s = 1; s < o.storeys; s++) {
        const y0 = base + gf + (s - 1) * st, y1 = y0 + st, kind = o.floors[s];
        rbox(P, cx, y0 + 0.06, Z(0.2), w - 0.02, 0.12, 0.4, 0.01);
        fq(mStreak, u0 + 0.25, u0 + 0.25 + 0.5 + R() * 0.6, y0 - 1.2 - R() * 1.2, y0, Z(0.011), f);
        fq(mStreak, u1 - 0.75 - R() * 0.6, u1 - 0.25, y0 - 1.0 - R() * 1.4, y0, Z(0.011), f);
        const lit = () => R() < 0.28, cellOf = (on) => on ? [2, 3, 5, 6][(R() * 4) | 0] : [0, 1, 4, 7][(R() * 4) | 0];
        const windowAt = (xa, xb, sy, h, dz = 0) => { const on = lit(), cell = cellOf(on), Zw = (d) => Z(d + dz);
          fq(on ? mWinLit : mWinDark, xa, xb, sy, sy + h, Zw(0.012), f, WINCELL(cell));
          for (const [ux, uy, uw, uh] of [[xa - 0.06, sy + h / 2, 0.12, h + 0.24], [xb + 0.06, sy + h / 2, 0.12, h + 0.24], [(xa + xb) / 2, sy + h + 0.06, xb - xa + 0.24, 0.12]])
            boxW(P, ux, uy, Zw(0.05), uw, uh, 0.1, FB);
          boxW(P, (xa + xb) / 2, sy - 0.05, Zw(0.08), xb - xa + 0.3, 0.1, 0.16, FB);
          fq(mStreak, xa + 0.1, xb - 0.1, sy - 1.0 - R() * 1.4, sy - 0.1, Zw(0.011), f);
          if (R() < 0.72) fq(mGrille, xa - 0.04, xb + 0.04, sy - 0.02, sy + h + 0.02, Zw(0.106), f, GRILLE(o.grille)); };
        if (kind !== 'balc') vquadZ(P, Z(0), a0, a1, y0, y1, f);
        if (kind === 'balc') {                                        // set back 0.9: its back wall, returns, ceiling; a door and a window; its railing on the ledge
          const back = Z(-0.9), zz = [Math.min(back, Z(0)), Math.max(back, Z(0))];
          vquadZ(P, back, a0, a1, y0, y1, f); vquadX(P, a0, zz[0], zz[1], y0, y1, 1); vquadX(P, a1, zz[0], zz[1], y0, y1, -1);
          orientQ(P, [a0, y1 - 0.001, back], [a1, y1 - 0.001, back], [a1, y1 - 0.001, Z(0)], [a0, y1 - 0.001, Z(0)], false);
          orientQ(P, [a0, y0 + 0.121, back], [a1, y0 + 0.121, back], [a1, y0 + 0.121, Z(0)], [a0, y0 + 0.121, Z(0)], true);
          const dl = R() < 0.4; fq(dl ? mWinLit : mWinDark, a0 + 0.3, a0 + 1.2, y0 + 0.12, y0 + 2.3, Z(-0.888), f, WINCELL(dl ? 2 : 1));
          windowAt(a0 + 1.6, a1 - 0.35, y0 + 0.95, 1.3, -0.9);
          fq(mGrille, a0 + 0.02, a1 - 0.02, y0 + 0.12, y0 + 1.1, Z(0.37), f, GRILLE(5));
          boxW(mSteelDark, cx, y0 + 1.12, Z(0.37), a1 - a0, 0.05, 0.05, 63);
          if (R() < 0.5) { const ly = y0 + 2.05, lz = Z(-0.35); bar(mCable, [a0 + 0.1, ly, lz], [a1 - 0.1, ly, lz], 0.006, 4);
            for (let q = 0, px = a0 + 0.35; px < a1 - 0.5 && q < 5; q++, px += 0.45 + R() * 0.3) { const mi = (R() * mCloth.length) | 0, ch = 0.45 + R() * 0.4, cw = mi % 2 ? ch * 0.8 : 0.3 + R() * 0.25;
              quadUV(mCloth[mi], [px, ly - ch, lz], [px + cw, ly - ch, lz], [px + cw, ly, lz], [px, ly, lz]); } }
        } else if (kind === 'twin') {
          const mid = cx, h = 1.35, sy = y0 + 0.95; windowAt(a0 + 0.35, mid - 0.25, sy, h); windowAt(mid + 0.25, a1 - 0.35, sy, h);
        } else windowAt(a0 + 0.4, a1 - 0.4, y0 + 0.92, 1.4);
        // its air conditioners: on brackets under or beside a window, a stain run down from each
        const nAC = R() < 0.55 ? 1 : R() < 0.35 ? 2 : 0;
        for (let q = 0; q < nAC && kind !== 'balc'; q++) { const ax = q === 0 ? (R() < 0.5 ? a0 + 0.55 : a1 - 0.55) : cx + (R() - 0.5) * 0.6, ay = q === 0 ? y0 + 0.42 : y0 + 2.72;
          rbox(mACBody, ax, ay, Z(0.2), 0.78, 0.52, 0.28, 0.02);
          fq(mACFront, ax - 0.37, ax + 0.37, ay - 0.24, ay + 0.24, Z(0.341), f);
          for (const bx of [ax - 0.3, ax + 0.3]) { bar(mBracket, [bx, ay - 0.27, Z(0.0)], [bx, ay - 0.27, Z(0.36)], 0.012, 4); if (q > 0) bar(mBracket, [bx, ay - 0.27, Z(0.34)], [bx, ay - 0.6, Z(0.0)], 0.01, 4); }
          fq(mStreak, ax - 0.12, ax + 0.12, ay - 1.6, ay - 0.27, Z(0.011), f);
          const px = ax + 0.36; bar(mACBody, [px, ay + 0.12, Z(0.2)], [px, ay + 0.12, Z(0.03)], 0.016, 6); bar(mACBody, [px, ay + 0.12, Z(0.03)], [px, ay + 1.0 + R() * 0.8, Z(0.03)], 0.016, 6); }
      }
      // THE TOP: the parapet, its coping, the mould under it; a water tank on its stand, an aerial, now and then a shed
      vquadZ(P, Z(0), a0, a1, top, top + par, f);
      rbox(P, cx, top + 0.06, Z(0.2), w - 0.02, 0.12, 0.4, 0.01);
      boxW(P, cx, top + par + 0.04, Z(0.04), w, 0.08, 0.3, FB);
      fq(mStreak, a0, a1, top + 0.15, top + par - 0.06, Z(0.011), f);
      if (R() < 0.6) { const tx = u0 + 0.9 + R() * (w - 1.8), tz = Z(-2.2 - R() * 1.5), ty = top + par - 0.2, blue = R() < 0.35;
        for (const [lx, lz] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) bar(mSteelDark, [tx + lx, top, tz + lz], [tx + lx, ty, tz + lz], 0.025, 4);
        lathe(blue ? mTankBlue : mTank, [[0.0, 0], [0.55, 0], [0.56, 0.05], [0.56, 1.05], [0.5, 1.18], [0.12, 1.25], [0.0, 1.27]], tx, ty, tz, 16); }
      if (R() < 0.5) { const mx = u0 + 0.6 + R() * (w - 1.2), mz = Z(-1.2 - R() * 2), my = top + par; bar(mSteelDark, [mx, top, mz], [mx, my + 2.4, mz], 0.02, 4);
        for (let q = 0; q < 3; q++) bar(mSteelDark, [mx - 0.5 + q * 0.08, my + 1.4 + q * 0.35, mz], [mx + 0.5 - q * 0.08, my + 1.4 + q * 0.35, mz], 0.008, 4); }
      if (R() < 0.18) { const sz = Z(-1.6), sx = u0 + w * 0.5; boxW(P, sx, top + 1.2, sz, w * 0.5, 2.4, 2.0, 63);
        boxW(mRollGrey, sx, top + 2.45, sz, w * 0.6, 0.06, 2.3, 63); }
    }
    /* A ROW: units of 3.9 to 4.6 m (one in three keeps its neighbour's paint and height, as the picture's pairs do) from x0
       to x1; `plan` gives a unit by its start, where the row is designed (opposite the porch), else the seed deals it */
    function shopRow(seed, x0, x1, zf, f, base, plan) {
      const R = rng(seed), units = [];
      let x = x0, prev = null;
      while (x < x1 - 1.0) {
        const w = Math.min(x1 - x, 3.9 + R() * 0.7), pair = prev && R() < 0.33;
        const o = pair ? Object.assign({}, prev) : { paint: (R() * PAINTS.length) | 0, storeys: R() < 0.15 ? 3 : R() < 0.75 ? 4 : 5, grille: (R() * 8) | 0 };
        const d = plan && plan(x, x + w), r = R();
        Object.assign(o, d || (r < 0.42 ? { kind: 'shut', sign: R() < 0.55 ? [4, 5, 6, 7, 9, 10, 12, 13, 14, 15][(R() * 10) | 0] : null, lit: false }
                                : r < 0.56 ? { kind: 'gold', sign: R() < 0.6 ? 1 : null, lit: false }
                                : r < 0.84 ? { kind: 'gate', sign: R() < 0.4 ? [5, 7, 10, 12, 15][(R() * 5) | 0] : null, lit: false }
                                : r < 0.9 ? { kind: 'noodle', sign: [2, 13, 14][(R() * 3) | 0], lit: R() < 0.5 }
                                : { kind: 'mart', sign: 3, lit: true }));
        if (!(d && 'awning' in d)) o.awning = R() < 0.42 ? (R() * AWNS.length) | 0 : null;
        o.floors = [null]; for (let s = 1; s < o.storeys; s++) o.floors.push(s < o.storeys - 1 && R() < 0.24 ? 'balc' : R() < 0.35 ? 'twin' : 'win');
        units.push([x, x + w, o]); prev = o; x += w;
      }
      for (const [u0, u1, o] of units) shopUnit(R, u0, u1, zf, f, base, o, Math.abs((u0 + u1) / 2 - LOB.x) < SHOPH.detail);
      return units;
    }
    /* the far side, opposite the porch, as the picture has it: a motorcycle shop's shutter, the mini mart, the gold shop,
       the noodle shop, the pharmacy, a folding gate, the barber's shutter, the guest house, ... */
    const FARPLAN = [['shut', 4, false, 0], ['mart', 3, true, null], ['gold', 1, false, null], ['noodle', 2, true, 2], ['pharm', 0, true, null], ['gate', 7, false, null],
                     ['shut', 5, false, 1], ['lobby', 8, true, 3], ['gold', null, false, null], ['gate', 10, false, null], ['shut', 12, false, 0], ['noodle', 13, true, null]];
    { let fi = 0;
      floor(mPave, LOB.x - SHOPH.end, ST.road[1], LOB.x + SHOPH.end, SHOPH.far, GY_DRIVE);
      boxW(mKerbRed, LOB.x, (GY_DRIVE + GY_ROAD) / 2, ST.road[1] + 0.1, SHOPH.end * 2, GY_DRIVE - GY_ROAD, 0.2, 2 | 16);
      shopRow(55340, LOB.x - SHOPH.end, LOB.x + SHOPH.end, SHOPH.far, -1, GY_DRIVE, (a, b) => {
        if (b < LOB.x - 26 || a > LOB.x + 26 || fi >= FARPLAN.length) return null;
        const [kind, sign, lit, awning] = FARPLAN[fi++]; return { kind, sign, lit, awning }; });
      /* the hotel's neighbours, either side of its forecourt, their faces on the pavement 3.5 m from the kerb; the first
         one's side wall bare to the forecourt (the hotel stands back behind its porch) */
      const rowE = shopRow(55341, LOB.x + STX.hw, LOB.x + SHOPH.end, SHOPH.near, 1, GY_DRIVE, (a) => Math.abs(a - (LOB.x + 24)) < 2.3 ? { kind: 'mart', sign: 3, lit: true, awning: null } : null);
      const rowW = shopRow(55342, LOB.x - SHOPH.end, LOB.x - STX.hw, SHOPH.near, 1, GY_DRIVE, (a, b) => Math.abs(b - (LOB.x - 26)) < 2.3 ? { kind: 'noodle', sign: 14, lit: true, awning: 2 } : null);
      for (const [sx, o] of [[1, rowE[0][2]], [-1, rowW[rowW.length - 1][2]]]) {
        const X = LOB.x + sx * STX.hw + sx * 0.01, hh = SHOPH.gf + (o.storeys - 1) * SHOPH.st + 1.03, y0 = GY_DRIVE, y1 = GY_DRIVE + hh;
        vquadX(PAINTS[o.paint], X, ST.porch, SHOPH.near, y0, y1, -sx);
        const Xo = X - sx * 0.012, pz = ST.porch + 1.0;
        bar(mACBody, [X - sx * 0.08, y0 + 0.1, pz], [X - sx * 0.08, y1 - 0.2, pz], 0.05, 8);
        for (let s = 1; s < o.storeys; s++) { const wy = GY_DRIVE + SHOPH.gf + (s - 1) * SHOPH.st + 1.2, wz = ST.porch + 3.2 + (s % 2) * 1.2;
          const zA = wz - 0.45, zB = wz + 0.45, mt = s % 3 === 1 ? mWinLit : mWinDark, cl = WINCELL(s % 3 === 1 ? 6 : 4);
          if (sx > 0) { quadPart(mt, [Xo, wy, zA], [Xo, wy, zB], [Xo, wy + 0.7, zB], [Xo, wy + 0.7, zA], cl); quadPart(mGrille, [Xo - sx * 0.05, wy - 0.03, zA - 0.03], [Xo - sx * 0.05, wy - 0.03, zB + 0.03], [Xo - sx * 0.05, wy + 0.73, zB + 0.03], [Xo - sx * 0.05, wy + 0.73, zA - 0.03], GRILLE(4)); }
          else { quadPart(mt, [Xo, wy, zB], [Xo, wy, zA], [Xo, wy + 0.7, zA], [Xo, wy + 0.7, zB], cl); quadPart(mGrille, [Xo - sx * 0.05, wy - 0.03, zB + 0.03], [Xo - sx * 0.05, wy - 0.03, zA - 0.03], [Xo - sx * 0.05, wy + 0.73, zA - 0.03], [Xo - sx * 0.05, wy + 0.73, zB + 0.03], GRILLE(4)); }
          boxW(P0side(o), X - sx * 0.05, wy - 0.06, wz, 0.1, 0.08, 1.04, 63); }
        rbox(mACBody, X - sx * 0.2, GY_DRIVE + SHOPH.gf + 0.6, ST.porch + 5.2, 0.28, 0.52, 0.78, 0.02);
        { const ay = GY_DRIVE + SHOPH.gf + 0.6, xf = X - sx * 0.341, za = ST.porch + 5.2 - 0.37, zb = ST.porch + 5.2 + 0.37;
          if (sx > 0) quadPart(mACFront, [xf, ay - 0.24, za], [xf, ay - 0.24, zb], [xf, ay + 0.24, zb], [xf, ay + 0.24, za], [0, 0, 1, 1]);
          else quadPart(mACFront, [xf, ay - 0.24, zb], [xf, ay - 0.24, za], [xf, ay + 0.24, za], [xf, ay + 0.24, zb], [0, 0, 1, 1]);
          for (const bz of [za + 0.07, zb - 0.07]) { bar(mBracket, [X, ay - 0.27, bz], [X - sx * 0.36, ay - 0.27, bz], 0.012, 4); bar(mBracket, [X - sx * 0.34, ay - 0.27, bz], [X, ay - 0.6, bz], 0.01, 4); } }
        for (let q = 0; q < 3; q++) { const za = ST.porch + 0.6 + q * 2.0, zb = za + 1.4;
          if (sx > 0) quadPart(mStreak, [X, y0 + 2, za], [X, y0 + 2, zb], [X, y1 - 0.1, zb], [X, y1 - 0.1, za], [0, 0, 1, 1]);
          else quadPart(mStreak, [X, y0 + 2, zb], [X, y0 + 2, za], [X, y1 - 0.1, za], [X, y1 - 0.1, zb], [0, 0, 1, 1]); } } }
    /* THE POLES AND THEIR CABLES: a square concrete pole on each kerb every 25 m between the lamps, a crossarm, a
       transformer on every fourth, a coil of spare cable on every other; ten cables sagging pole to pole in a loose bundle,
       and three down from each pole to the houses */
    { const R = rng(55343);
      for (const [pz, base, fz, side] of [[ST.road[1] + 0.7, GY_DRIVE, SHOPH.far, -1], [ST.drive[1] - 0.6, GY_DRIVE, SHOPH.near, 1]]) {
        const poles = []; for (let px = -SHOPH.end + 25; px < SHOPH.end; px += 25) { if (side > 0 && Math.abs(px) < 20) continue; poles.push(LOB.x + px); }
        poles.forEach((px, i) => {
          boxW(mPole, px, base + 3.0, pz, 0.3, 6.0, 0.3, 63 & ~32); boxW(mPole, px, base + 8.0, pz, 0.24, 4.0, 0.24, 63 & ~32);
          boxW(mPole, px, base + 8.6, pz, 0.12, 0.12, 1.3, 63);
          boxW(mACBody, px, base + 2.6, pz + side * 0.2, 0.3, 0.42, 0.14, 63);
          if (i % 4 === 1) { lathe(mTank, [[0.0, 0], [0.32, 0], [0.32, 1.0], [0.0, 1.05]], px, base + 6.4, pz - side * 0.42, 12); bar(mSteelDark, [px, base + 6.9, pz], [px, base + 6.9, pz - side * 0.42], 0.03, 4); }
          if (i % 2 === 0) for (let q = 0; q < 3; q++) { const t = new THREE.TorusGeometry(0.34, 0.016, 4, 18);
            geo(mCable, t, _gm.makeRotationY(0.3 + q * 0.4).setPosition(px + 0.32, base + 5.4 - q * 0.05, pz)); }
          for (let q = 0; q < 3; q++) { const tx = px + (R() - 0.5) * 9, ty = base + 4.6 + R() * 1.6, a = [px, base + 7.0 + R() * 0.6, pz], b = [tx, ty, fz + side * 0.05];
            let prevP = a; for (let s = 1; s <= 6; s++) { const t = s / 6, sag = Math.sin(t * Math.PI) * 0.35; const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag, a[2] + (b[2] - a[2]) * t];
              bar(mCable, prevP, p, 0.01, 4); prevP = p; } }
          const nx = poles[i + 1]; if (nx == null || nx - px > 26) return;
          for (let j = 0; j < 10; j++) { const h0 = base + 6.1 + j * 0.2 + (R() - 0.5) * 0.08, dz = (j % 3 - 1) * 0.07, sag = 0.3 + R() * 0.6, r = 0.01 + R() * 0.01;
            let prevP = [px, h0, pz + dz]; for (let s = 1; s <= 8; s++) { const t = s / 8, p = [px + (nx - px) * t, h0 - Math.sin(t * Math.PI) * sag, pz + dz + Math.sin(t * Math.PI) * 0.06 * (R() - 0.5)];
              bar(mCable, prevP, p, r, 4); prevP = p; } }
        });
      }
      /* the street lamps' light on the far houses' faces (the picture's orange wash from below) */
      for (let xx = -187.5; xx <= 187.5; xx += 25) pool(LOB.x + xx, GY_DRIVE + 5.0, SHOPH.far - 0.02, 12, 10, 0xffa860, 0.16, { parent: gL, rx: 0, ry: Math.PI, look: 'street' }); }
    /* the lines: dashes between each side's two lanes, solid lines along both kerbs and the median */
    { const ly = GY_ROAD + 0.003;
      for (const zz of [(ST.road[0] + STX.medZ[0]) / 2, (STX.medZ[1] + ST.road[1]) / 2]) for (let xx = -198; xx < 198; xx += 9) floor(mLine, LOB.x + xx, zz - 0.07, LOB.x + xx + 3.0, zz + 0.07, ly);
      for (const zz of [ST.road[0] + 0.35, STX.medZ[0] - 0.3, STX.medZ[1] + 0.3, ST.road[1] - 0.35]) floor(mLine, LOB.x - 200, zz - 0.06, LOB.x + 200, zz + 0.06, ly); }
    /* the sodium lamps: a galvanised pole on each kerb every 25 m (between the piers), its arm over the road, the lamp's
       head, its glow; every pool on the road one mesh */
    { const lp = [], lu = [], li = [];
      for (let xx = -187.5; xx <= 187.5; xx += 25) for (const [pz, dz, baseY] of [[ST.road[0] - 0.6, 1, GY_DRIVE], [ST.road[1] + 0.45, -1, GY_DRIVE]]) {
        const x = LOB.x + xx, hz = pz + dz * 2.7;
        lathe(mGalv, [[0.0, 0], [0.13, 0], [0.12, 0.6], [0.075, 8.7], [0.0, 8.75]], x, baseY, pz, 10);
        bar(mGalv, [x, 8.45, pz], [x, 8.95, pz + dz * 0.9], 0.05, 8);
        bar(mGalv, [x, 8.95, pz + dz * 0.9], [x, 9.1, hz], 0.045, 8);
        rbox(mGalv, x, 9.06, hz + dz * 0.15, 0.28, 0.12, 0.62, 0.03);
        boxW(mSodium, x, 8.995, hz + dz * 0.18, 0.2, 0.004, 0.44, 32);
        glow(x, 8.9, hz + dz * 0.18, 1.6, 0xffa850, 0.55, 'street', gL);
        wetSrc(x, 8.9, hz + dz * 0.18, 1.25, 0xffa850, 0.62);
        const k = lp.length / 3, hw = 4.2, cz = hz + dz * 0.6, y = GY_ROAD + 0.008;
        lp.push(x - hw, y, cz + hw, x + hw, y, cz + hw, x + hw, y, cz - hw, x - hw, y, cz - hw); lu.push(0, 0, 1, 0, 1, 1, 0, 1); li.push(k, k + 1, k + 2, k, k + 2, k + 3);
        solidBox(0.4, 1.2, 0.4, x, 0.6, pz); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(lu, 2)); g.setIndex(li);
      const m = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xffa860, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = "the street lamps' pools"; q.renderOrder = 2; gL.add(q); pools.push({ q, m, o0: 0.2, look: 'street' }); }
    /* THE HOTEL'S TOWER over the porch: its face drawn here (wTower), its two sides, its roof's parapet and the red sign */
    { const tz = ST.porch - 0.05, x0 = LOB.x - STX.hw, x1 = LOB.x + STX.hw, y0 = 4.4, y1 = STX.top;
      const mFace = B({ map: tex(done(THREE, wTower(55300, 13, 8), false)) }), mSide = B({ map: tex(done(THREE, wTower(55301, 13, 7, 0.3), false)) });
      quadUV(mFace, [x0, y0, tz], [x1, y0, tz], [x1, y1, tz], [x0, y1, tz]);
      quadUV(mSide, [x1, y0, tz], [x1, y0, tz - STX.deep], [x1, y1, tz - STX.deep], [x1, y1, tz]);
      quadUV(mSide, [x0, y0, tz - STX.deep], [x0, y0, tz], [x0, y1, tz], [x0, y1, tz - STX.deep]);
      boxW(mConcrete, LOB.x, y1 + 0.6, tz - 0.15, STX.hw * 2 + 0.2, 1.2, 0.3, 1 | 4 | 8 | 16);
      /* the sign on the roof: a steel frame and the red letters lit (the signs' sheet's "HOTEL"), never a name */
      for (const xx of [-3.2, 3.2]) bar(mGalv, [LOB.x + xx, y1 + 1.2, tz - 1.0], [LOB.x + xx, y1 + 4.6, tz - 1.0], 0.06, 6);
      bar(mGalv, [LOB.x - 3.4, y1 + 2.4, tz - 1.0], [LOB.x + 3.4, y1 + 2.4, tz - 1.0], 0.05, 6);
      quadPart(mSignsLit, [LOB.x - 3.6, y1 + 1.6, tz - 0.94], [LOB.x + 3.6, y1 + 1.6, tz - 0.94], [LOB.x + 3.6, y1 + 4.2, tz - 0.94], [LOB.x - 3.6, y1 + 4.2, tz - 0.94], SIGN55.hotel);
      glow(LOB.x, y1 + 2.9, tz - 0.6, 9.0, 0xff4030, 0.22, 'street', gL); }
    /* the ground floor either side of the lobby's glass: stone, and the coffee shop's lit window on the left */
    for (const sx of [-1, 1]) { const xa = LOB.x + sx * 6.0, xb = LOB.x + sx * STX.hw, zf = ST.porch;
      vquadZ(mStonePale, zf, Math.min(xa, xb), Math.max(xa, xb), GY_DRIVE, 4.4, 1);
      solidXZ(Math.min(xa, xb), zf - 0.1, Math.max(xa, xb), zf, 1.2); }
    quadUV(mShopGlow, [CAFEWIN.x0, CAFEWIN.y0, ST.porch + 0.01], [CAFEWIN.x1, CAFEWIN.y0, ST.porch + 0.01], [CAFEWIN.x1, CAFEWIN.y1, ST.porch + 0.01], [CAFEWIN.x0, CAFEWIN.y1, ST.porch + 0.01]);
    pool((CAFEWIN.x0 + CAFEWIN.x1) / 2, GY_DRIVE + 0.006, ST.porch + 1.4, 4.6, 2.6, 0xffd8a0, 0.16, { parent: gL, look: 'street' });
    /* the porch: its fascia with a brass line, the soffit's lit discs over the pools, the doors' steel frames, the doorman's
       stand, a brass luggage trolley, two palms by the doors */
    { const pz1 = ST.drive[1];
      boxW(mStonePale, LOB.x, 4.05, pz1 + 0.02, 14.04, 0.7, 0.04, 1 | 32);
      boxW(mBrass, LOB.x, 3.78, pz1 + 0.045, 14.06, 0.03, 0.01, 1);
      for (const [px, pz] of [[-3, 6], [3, 6], [-3, 10], [3, 10], [0, 8]]) { lathe(mSodiumWarm, [[0.0, -0.002], [0.11, -0.002], [0.12, 0.0]], LOB.x + px, 3.990, LOB.z + pz, 20);
        lathe(mSteelDark, [[0.12, -0.001], [0.15, -0.001], [0.15, 0.002], [0.12, 0.002]], LOB.x + px, 3.990, LOB.z + pz, 20);
        pool(LOB.x + px, 3.991, LOB.z + pz, 2.4, 2.4, 0xffe0b0, 0.18, { parent: gL, rx: Math.PI / 2, look: 'street' });
        glow(LOB.x + px, 3.93, LOB.z + pz, 0.7, 0xfff0d8, 0.45, 'street', gL); }
      /* (its soffit a painted white under the slab, and the transom over the lobby's glass to the porch's roof: through the gap
         between them the night sky had shown, a band of navy over the doors) */
      boxW(mSoffit, LOB.x, 3.995, (ST.drive[0] + ST.drive[1]) / 2, 14.0, 0.002, ST.drive[1] - ST.drive[0] - 0.02, 32);
      vquadZ(mStonePale, ST.porch + 0.004, LOB.x - STX.hw, LOB.x + STX.hw, 3.6, 4.4, 1);
      for (const xx of [-1.0, 0.0, 1.0]) boxW(mSteelDark, LOB.x + xx, 1.2, ST.porch + 0.02, 0.05, 2.4, 0.05, 63);
      boxW(mSteelDark, LOB.x, 2.42, ST.porch + 0.02, 2.05, 0.05, 0.05, 63);
      for (const xx of [-0.12, 0.12]) bar(mBrass, [LOB.x + xx, 0.8, ST.porch + 0.06], [LOB.x + xx, 1.5, ST.porch + 0.06], 0.014, 8);
      rbox(mDeskWood, LOB.x + 2.7, GY_DRIVE + 0.55, ST.porch + 1.2, 0.55, 1.1, 0.42, 0.02);
      rbox(mDeskTop, LOB.x + 2.7, GY_DRIVE + 1.12, ST.porch + 1.17, 0.62, 0.04, 0.5, 0.01);
      solidBox(0.6, 1.2, 0.5, LOB.x + 2.7, 0.6, ST.porch + 1.2);
      { const bx = LOB.x - 2.9, bz = ST.porch + 1.3, by = GY_DRIVE;
        rbox(mCarpetRed, bx, by + 0.2, bz, 1.0, 0.06, 0.6, 0.01);
        for (const [wx, wz] of [[-0.42, -0.24], [0.42, -0.24], [-0.42, 0.24], [0.42, 0.24]]) latheX(mBlackRub, [[0.06, 0], [0.06, 0.03], [0.0, 0.03]], bx + wx, by + 0.07, bz + wz, 1, 12);
        for (const sx of [-0.48, 0.48]) bar(mBrass, [bx + sx, by + 0.23, bz], [bx + sx, by + 1.85, bz], 0.018, 10);
        bar(mBrass, [bx - 0.48, by + 1.85, bz], [bx + 0.48, by + 1.85, bz], 0.02, 10);
        for (const sx of [-0.48, 0.48]) bar(mBrass, [bx + sx, by + 0.24, bz - 0.29], [bx + sx, by + 0.24, bz + 0.29], 0.012, 8);
        solidBox(1.1, 1.2, 0.7, bx, 0.6, bz); }
      if (have(WK.plant)) for (const [px, ry, i] of [[-1.75, 1.1, 0], [1.75, 3.9, 1]]) place('porchPalm' + i, WK.plant, LOB.x + px, GY_DRIVE, ST.porch + 0.75, ry, { parent: gL, h: 1.6, solid: [0.5, 0.5, 1.2] }); }
    /* (build 21) two noodle carts closed up on the pavement past the motorbikes, their serving sides to the pavement */
    if (have('w55foodcart')) for (const [px, ry, i] of [[19.6, Math.PI, 0], [-20.4, Math.PI + 0.12, 1]]) place('streetCart' + i, 'w55foodcart', LOB.x + px, GY_DRIVE, ST.drive[1] - 1.05, ry, { parent: gL, h: 1.85 });
    /* (build 21) the taxi under the porch, its nose to +x as it pulls in (the films show it: WORLD.taxi; hidden in play) */
    const taxiG = new THREE.Group(); taxiG.name = 'the taxi at the porch (the films\' own)'; taxiG.visible = false; gL.add(taxiG);
    /* (M7) the model at the group's own origin and the group placed, so the opening drives it in off the road (taxiAt) */
    if (have('w55taxi')) place('streetTaxi', 'w55taxi', 0, 0, 0, Math.PI, { parent: taxiG, h: 1.762 });
    const TAXI_REST = { x: LOB.x + 0.5, z: LOB.z + 8.2, y: GY_DRIVE };
    taxiG.position.set(TAXI_REST.x, TAXI_REST.y, TAXI_REST.z);
    /* where the taxi stands: x, z, its heading th (0 along +x, its nose), y its wheels' ground; null hides it */
    /* (R33, the AAA pass's A4) its lamps lit as it comes in off the wet road: the heads at its nose (+x of its group), the
       tails at its back, brighter as it brakes to its stop (taxiAt's `brake`), its beam on the road ahead of it; the four laid
       in the wet road (WET.taxi) */
    const TAXILAMP = { head: 2.22, tail: -2.27, side: 0.66, hy: 0.72, ty: 0.88 };
    const mTaxiHead = new THREE.PointsMaterial({ map: glowTex, color: 0xfff4e4, size: 1.4, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mTaxiTail = new THREE.PointsMaterial({ map: glowTex, color: 0xff3424, size: 0.8, sizeAttenuation: true, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending });
    const mTaxiBeam = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xdfe8f4, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending });
    mats.push(mTaxiHead, mTaxiTail, mTaxiBeam);
    { const pts = (x, y, mat) => { const gl = new THREE.BufferGeometry(); owned.push(gl);
        gl.setAttribute('position', new THREE.Float32BufferAttribute([x, y, -TAXILAMP.side, x, y, TAXILAMP.side], 3));
        const q = new THREE.Points(gl, mat); q.frustumCulled = false; taxiG.add(q); };
      pts(TAXILAMP.head, TAXILAMP.hy, mTaxiHead); pts(TAXILAMP.tail, TAXILAMP.ty, mTaxiTail);
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 2.6), mTaxiBeam); owned.push(beam.geometry);
      beam.rotation.x = -Math.PI / 2; beam.position.set(TAXILAMP.head + 3.4, 0.03, 0); beam.renderOrder = 2; taxiG.add(beam); }
    function taxiAt(x, z, th, y, brake) {
      WET.taxi.length = 0;
      if (x == null) { taxiG.visible = false; return; }
      taxiG.visible = true; taxiG.position.set(x, y != null ? y : GY_ROAD, z); taxiG.rotation.y = -(th || 0);
      const b = Math.max(0, Math.min(1, brake || 0)), c = Math.cos(th || 0), sn = Math.sin(th || 0), y0 = y != null ? y : GY_ROAD;
      TAXILAMP.b = b; TAXILAMP.f = [c, sn]; TAXILAMP.at = [x, z];
      mTaxiTail.size = 0.8 + 0.45 * b;
      for (const sd of [-TAXILAMP.side, TAXILAMP.side]) {
        const at = (lx) => [x + lx * c - sd * sn, z + lx * sn + sd * c];
        const [hx, hz] = at(TAXILAMP.head), [tx, tz] = at(TAXILAMP.tail);
        WET.taxi.push({ x: hx, y: y0 + TAXILAMP.hy, z: hz, w: 0.5, c: 0xfff0dc, k: 0.85, f: [c, sn], own: true });
        WET.taxi.push({ x: tx, y: y0 + TAXILAMP.ty, z: tz, w: 0.38, c: 0xff3020, k: 0.45 + 0.4 * b, f: [-c, -sn], own: true }); }
    }
    /* motorbikes parked on the near pavement past the porch (e4c1's, declared: WORLD_REUSE) */
    if (have('e4moto')) for (const [px, ry, i] of [[-14.4, 0.42, 0], [-15.6, 0.36, 1], [-16.9, 0.48, 2], [16.2, -0.4, 3]]) place('streetMoto' + i, 'e4moto', LOB.x + px, GY_DRIVE, ST.drive[1] - 1.2, ry, { parent: gL, h: 1.05 });
    flush(gL);
    /* (R33, the AAA pass's A4) THE WET ROAD'S STREAKS: one card a light, on the line from the lens to under the light, as a
       wet road at night shows a light: brightest where the road would mirror it (e/(e+h) of the way out, e the lens's height
       over the road and h the light's, so a street lamp's lies near the lens and a car's lamp near the car), and running on
       from there to under the light, a little back toward the lens too; broken across by the road's ripples (the picture
       drawn here), brighter in its shallow puddles (a second picture, laid by the world's own x and z), never off the
       asphalt (a card's every point tested against the road's two carriageways). Each frame from where the lens stands,
       only while the street is drawn (wetTick). (Build 129's first cut ran each streak only from under the light a fixed
       length toward the lens: from a lens 1.75 m over the road the lamps' lay as short dim smudges by their poles) */
    { const [c, x] = wCanvas(64, 256), img = x.createImageData(64, 256), r = rng(55400);
      const band = new Float32Array(256); for (let j = 0; j < 256; j++) band[j] = 0.45 + 0.55 * r();
      const sm = new Float32Array(256); for (let j = 0; j < 256; j++) sm[j] = (band[Math.max(0, j - 1)] + 2 * band[j] + band[Math.min(255, j + 1)]) / 4;
      for (let j = 0; j < 256; j++) { const sAlong = j / 255;                            // 0 at the lens's end (the picture's top), 1 under the light
        /* (build 129's measure: a tall lamp's mirror point lies 3 to 6 m from a lens 1.75 m over the road, under the foot of the
           picture, and a profile falling fast after it left only its dim tail in sight. Wet asphalt shows a light as a pillar:
           even from near the mirror point to near the light's foot, then fading) */
        const b = Math.min(1, sAlong / 0.06) * (sAlong < 0.45 ? 1 : 1 - 0.65 * Math.pow((sAlong - 0.45) / 0.55, 1.2));
        for (let i = 0; i < 64; i++) { const u = (i + 0.5) / 64 - 0.5, a = Math.exp(-(u / 0.24) * (u / 0.24)), q = (j * 64 + i) * 4;
          const v = Math.max(0, Math.min(1, a * b * sm[j] * (0.85 + 0.15 * r())));
          img.data[q] = 255; img.data[q + 1] = 255; img.data[q + 2] = 255; img.data[q + 3] = Math.round(v * 255); } }
      x.putImageData(img, 0, 0);
      const [pc, px] = wCanvas(128, 128), pr = rng(55401); px.fillStyle = '#000'; px.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 26; i++) { const cx = pr() * 128, cy = pr() * 128, rr = 6 + pr() * 20;
        for (const [ox, oy] of [[0, 0], [128, 0], [-128, 0], [0, 128], [0, -128]]) { const g = px.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, rr);
          g.addColorStop(0, `rgba(255,255,255,${0.55 + pr() * 0.45})`); g.addColorStop(0.6, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          px.fillStyle = g; px.fillRect(cx + ox - rr, cy + oy - rr, rr * 2, rr * 2); } }
      const pud = tex(done(THREE, pc, false)); pud.wrapS = pud.wrapT = THREE.RepeatWrapping; pud.colorSpace = THREE.NoColorSpace;
      const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const zr = new THREE.Vector4(ST.road[0] + 0.25, STX.medZ[0] - 0.05, STX.medZ[1] + 0.05, ST.road[1] - 0.25);
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uWetZ = { value: zr }; sh.uniforms.uPud = { value: pud };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWetXZ;')
          .replace('#include <fog_vertex>', '#include <fog_vertex>\n{ vec4 wq = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n wq = instanceMatrix * wq;\n#endif\n vWetXZ = (modelMatrix * wq).xz; }');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWetXZ;\nuniform vec4 uWetZ;\nuniform sampler2D uPud;')
          .replace('void main() {', 'void main() {\n if (vWetXZ.y < uWetZ.x || vWetXZ.y > uWetZ.w || (vWetXZ.y > uWetZ.y && vWetXZ.y < uWetZ.z)) discard;')
          .replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= 0.5 + 1.1 * texture2D(uPud, vWetXZ * 0.075).r;');
      };
      m.customProgramCacheKey = () => 'wet55';
      const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g);
      const im = new THREE.InstancedMesh(g, m, WET.max); im.name = "the wet road's streaks"; im.frustumCulled = false; im.renderOrder = 2;
      const blk = new THREE.Color(0, 0, 0); for (let i = 0; i < WET.max; i++) im.setColorAt(i, blk);
      im.count = 0; gL.add(im); WET.mesh = im; }
    const _wm = new THREE.Matrix4(), _wp = new THREE.Vector3(), _wq = new THREE.Quaternion(), _ws = new THREE.Vector3(), _wy = new THREE.Vector3(0, 1, 0), _wc = new THREE.Color();
    function wetTick(E) {
      const im = WET.mesh; if (!im) return;
      const e = E.y - GY_ROAD, lk = lightK('street');
      let n = 0;
      const lay = (s) => {
        if (n >= WET.max) return;
        const dx = s.x - E.x, dz = s.z - E.z, D = Math.hypot(dx, dz); if (D < 1.2 || D > 95) return;
        const h = s.y - GY_ROAD; if (h <= 0.05) return;
        let k = s.k * (1 - Math.max(0, Math.min(1, (D - 50) / 45)));
        if (s.f) { const dot = -(s.f[0] * dx + s.f[1] * dz) / D; k *= 0.12 + 0.88 * Math.pow(Math.max(0, dot), 0.6); }
        if (!s.own) k *= lk;
        if (k < 0.01) return;
        const ux = dx / D, uz = dz / D, dm = D * e / (e + h), dn = Math.max(0.5, (dm - 0.12 * D) / 0.88), L = Math.max(0.5, D - dn), dc = (D + dn) / 2;
        _wp.set(E.x + ux * dc, GY_ROAD + 0.012, E.z + uz * dc);
        _wq.setFromAxisAngle(_wy, Math.atan2(ux, uz)); _ws.set(s.w * (1 + 0.01 * D), 1, L);
        im.setMatrixAt(n, _wm.compose(_wp, _wq, _ws)); im.setColorAt(n, _wc.setHex(s.c).multiplyScalar(k)); n++;
      };
      if (e > 0.05) { for (const s of WET.src) lay(s); for (const s of WET.cars) lay(s); for (const s of WET.taxi) lay(s); }
      im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
    /* (R33, the AAA pass's A4) THE STREET'S TRAFFIC in the opening, a function of the film's clock (streetTraffic, from
       c_yfilm.js picOpen): episode 4 chapter 1's night-traffic sedan and SUV (their lighter files, met in its taxi street and
       in episode 5 chapter 2's: WORLD_REUSE), tinted, their lamps lit and their beams on the road, their lamps laid in the
       wet road (WET.cars). The near carriageway runs +x (the hotel's side: the left, as Thailand drives), the far one -x.
       The silver sedan overtakes the cab as he talks and is the car crossing the porch's shot as it opens; the dark red one
       and the white one pass the cab the other way; the black SUV comes up the far side as the taxi turns in and crosses
       in front of the lens, over the stopped taxi, as the shot cuts to the desk (build 129's first cut had it cross at the
       shot's start, over the taxi turning in). Their glass is painted dark, as the taxi's: nobody is seen inside them */
    const LANE55 = { A: ST.road[0] + 2.3, B: ST.road[0] + 6.0, C: STX.medZ[1] + 2.2, D: STX.medZ[1] + 6.2 };
    const TRAF55 = [
      { key: 'e4sedanfar', tint: [0.78, 0.78, 0.8], lane: 'B', dir: 1, v: 9.5, x0: -76.4, half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.42, 0.08, 0.07], lane: 'C', dir: -1, v: 11.0, x0: -27.6, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.1, 0.1, 0.11], lane: 'C', dir: -1, v: 11.0, x0: 140.0, half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.85, 0.85, 0.87], lane: 'D', dir: -1, v: 10.0, x0: -60.0, half: 2.2, lamp: 0.72 }
    ];
    { const mH = new THREE.PointsMaterial({ map: glowTex, color: 0xfff4e4, size: 1.5, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      const mT = new THREE.PointsMaterial({ map: glowTex, color: 0xff3424, size: 0.85, sizeAttenuation: true, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending });
      const mB = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xdfe8f4, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(mH, mT, mB);
      for (const R of TRAF55) {
        const g = new THREE.Group(); g.name = "the street's traffic: " + R.key; g.visible = false; gL.add(g); R.g = g;
        R.mh = mH.clone(); R.mt = mT.clone(); mats.push(R.mh, R.mt);
        const pts = (z, y, mat) => { const gl = new THREE.BufferGeometry(); owned.push(gl);
          gl.setAttribute('position', new THREE.Float32BufferAttribute([-0.62, y, z, 0.62, y, z], 3));
          const q = new THREE.Points(gl, mat); q.frustumCulled = false; g.add(q); };
        pts(-R.half + 0.06, R.lamp, R.mh); pts(R.half - 0.05, R.lamp + 0.1, R.mt);
        const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 7.5), mB); owned.push(beam.geometry);
        beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0.03, -R.half - 3.6); beam.renderOrder = 2; g.add(beam);
        stand(R.key, 0, 0, 0, 0, { parent: g, done: (m) => m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(R.tint[0], R.tint[1], R.tint[2]); }) });
      } }
    /* (build 129's pictures: a car's head lamps, drawn as glows, shone white off its nose seen from behind) EACH LAMP SEEN FROM
       WHERE IT POINTS: its glow full facing the lens, a faint ember from the side, nothing from behind; each drawing of the
       street, from where the lens stands (worldTick) */
    function trafficFacing(E) {
      const face = (fx, fz, x, z) => { const dx = E.x - x, dz = E.z - z, d = Math.hypot(dx, dz) || 1; return (fx * dx + fz * dz) / d; };
      for (const R of TRAF55) { if (!R.g.visible) continue;
        const k = face(R.dir, 0, R.g.position.x, R.g.position.z);
        R.mh.opacity = 0.06 + 0.94 * Math.pow(Math.max(0, k), 0.7); R.mt.opacity = 0.75 * (0.2 + 0.8 * Math.pow(Math.max(0, -k), 0.5)); }
      if (taxiG.visible && TAXILAMP.f) { const k = face(TAXILAMP.f[0], TAXILAMP.f[1], TAXILAMP.at[0], TAXILAMP.at[1]);
        mTaxiHead.opacity = 0.06 + 0.94 * Math.pow(Math.max(0, k), 0.7); mTaxiTail.opacity = (0.7 + 0.3 * (TAXILAMP.b || 0)) * (0.2 + 0.8 * Math.pow(Math.max(0, -k), 0.5)); }
    }
    function streetTraffic(t) {
      WET.cars.length = 0;
      for (const R of TRAF55) {
        const x = Number.isFinite(t) ? LOB.x + R.x0 + R.dir * R.v * t : null;
        if (x == null || Math.abs(x - LOB.x) > 195) { R.g.visible = false; continue; }
        const zl = LANE55[R.lane];
        R.g.visible = true; R.g.position.set(x, GY_ROAD, zl); R.g.rotation.y = R.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
        const hx = x + R.dir * (R.half - 0.06), tx = x - R.dir * (R.half - 0.05);
        for (const sd of [-0.62, 0.62]) {
          WET.cars.push({ x: hx, y: GY_ROAD + R.lamp, z: zl + sd, w: 0.5, c: 0xfff0dc, k: 0.85, f: [R.dir, 0], own: true });
          WET.cars.push({ x: tx, y: GY_ROAD + R.lamp + 0.1, z: zl + sd, w: 0.36, c: 0xff3020, k: 0.5, f: [-R.dir, 0], own: true }); }
      }
    }
    /* ================================================================ (M7) THE TAXI'S BACK SEAT (the plan's 8, F0: "The back
       seat of a taxi at night; the city's lights streaming over the window; Cheryl beside him, her phone's light on her
       face"). It had never been built: build 40's opening began on the porch. A Bangkok taxi's cabin drawn here, DRIVEN ALONG
       THE STREET'S NEAR LANE toward the hotel on the film's own clock (cabAt), so what streams past its windows is the street
       itself: the shophouses beside her window, the lamps and the viaduct's piers ahead. Its frame: the car faces its own -z,
       its right (+x) the driver's side as Thailand drives; its origin on the road. Its light (never a light: v15.1): a band of
       the sodium lamps' warm light running back over its surfaces as each lamp passes overhead (its place along the road,
       episode 4 chapter 1's way written again for a cabin that moves through a real street), and under it the city's glow on
       what faces up or toward a window. Its front seats are episode 4 chapter 1's (declared: WORLD_REUSE); the rest drawn
       here: the floor's mats, the roof's pale lining, the doors to the belt line with their armrests and handles, the
       pillars, the rear bench and its headrests, the dashboard and its console, the wheel, the meter's red figures, the mirror
       and a jasmine garland hanging from it (a Bangkok taxi's), the glass */
    const CAB = { W: 0.75, FLOOR: 0.3, ROOF: 1.55, z: ST.road[0] + 2.3, eye: [0.36, 1.31, 0.6], her: [-0.37, 1.19, 0.62], drv: [0.37, 1.24, -0.56],
                  inv: { value: new THREE.Matrix4() }, band: { value: -9 }, sweep: [], x: 0, th: 0 };
    const cabG = new THREE.Group(); cabG.name = "the taxi's back seat (F0)"; cabG.visible = false; gL.add(cabG);
    const cabBand = function (sh) {
      sh.uniforms.uCabInv = CAB.inv; sh.uniforms.uBand = CAB.band;
      sh.uniforms.uGlow = { value: (this.userData && this.userData.glow) || new THREE.Color(0, 0, 0) };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uCabInv;\nvarying float vCabZ;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvCabZ = (uCabInv * modelMatrix * vec4(transformed, 1.0)).z;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vCabZ;\nuniform float uBand;\nuniform vec3 uGlow;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nW = inverseTransformDirection(normal, viewMatrix); float sw = (vCabZ - uBand) / 0.55;\n'
          + '  totalEmissiveRadiance *= exp(-sw * sw) * (0.15 + 0.85 * max(nW.y, 0.0) + 0.35 * abs(nW.z));\n'
          + '  totalEmissiveRadiance += uGlow * (0.55 + 0.45 * abs(nW.z) + 0.6 * max(nW.y, 0.0)); }');
    };
    const cabM = (o, gl) => { const m = M(o); m.userData.glow = new THREE.Color(gl[0], gl[1], gl[2]); m.onBeforeCompile = cabBand; CAB.sweep.push(m); return m; };
    const mCabSeat = cabM({ color: 0x2c2825, roughness: 0.93 }, [0.009, 0.008, 0.0075]), mCabPanel = cabM({ color: 0x2e2d30, roughness: 0.72 }, [0.009, 0.0085, 0.009]);
    const mCabLiner = cabM({ color: 0x8c877e, roughness: 0.96 }, [0.022, 0.02, 0.019]), mCabDash = cabM({ color: 0x161618, roughness: 0.62 }, [0.006, 0.0055, 0.0055]);
    const mCabMat = cabM({ color: 0x1c1b1c, roughness: 0.98 }, [0.005, 0.005, 0.005]), mCabChrome = M({ color: 0x9aa0a6, roughness: 0.28, metalness: 0.9 });
    const mCabGlass = M({ color: 0x0a1016, roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.16, depthWrite: false });
    { const W = CAB.W, CFL = CAB.FLOOR, RF = CAB.ROOF;
      const cm = (g, m, x, y, z, p = cabG) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
      /* the floor and its mats, the roof's lining */
      rbox(mCabMat, 0, CFL - 0.01, -0.35, 2 * W, 0.02, 3.3, 0.004);
      for (const sx of [-1, 1]) rbox(mCabMat, sx * 0.37, CFL + 0.006, 0.2, 0.52, 0.012, 0.5, 0.01);
      rbox(mCabLiner, 0, RF + 0.012, -0.12, 2 * W + 0.04, 0.03, 2.5, 0.012);
      for (const sx of [-1, 1]) {
        rbox(mCabPanel, sx * (W + 0.02), CFL + 0.34, -0.25, 0.06, 0.68, 2.72, 0.02);            // the doors below the windows
        rbox(mCabPanel, sx * W, 0.99, -0.25, 0.09, 0.05, 2.72, 0.016);                          // the belt line's sill
        rbox(mCabPanel, sx * (W + 0.01), 1.27, -0.12, 0.08, 0.56, 0.12, 0.02);                  // the B-pillar
        rbox(mCabPanel, sx * (W + 0.01), 1.27, 0.95, 0.08, 0.56, 0.22, 0.02);                   // the C-pillar
        rbox(mCabPanel, sx * (W - 0.05), 0.86, 0.42, 0.1, 0.05, 0.5, 0.02);                     // the rear arm rest
        rbox(mCabPanel, sx * (W - 0.05), 0.86, -0.62, 0.1, 0.05, 0.45, 0.02);                   // the front arm rest
        rbox(mCabChrome, sx * (W - 0.005), 0.97, 0.22, 0.012, 0.03, 0.12, 0.006);               // the rear door's handle
        rbox(mCabChrome, sx * (W - 0.005), 0.97, -0.82, 0.012, 0.03, 0.12, 0.006);              // the front door's handle
        rbox(mCabSeat, sx * 0.36, 1.37, 1.0, 0.25, 0.17, 0.1, 0.045);                           // the rear headrests
        rbox(mCabChrome, sx * 0.36 - 0.06, 1.26, 1.0, 0.014, 0.08, 0.014, 0.004); rbox(mCabChrome, sx * 0.36 + 0.06, 1.26, 1.0, 0.014, 0.08, 0.014, 0.004); }
      /* the rear bench, its cushion and back; the parcel shelf and the rear glass behind it */
      rbox(mCabSeat, 0, 0.6, 0.62, 1.44, 0.18, 0.58, 0.05);
      { const rb = cm(new THREE.BoxGeometry(1.44, 0.64, 0.15), mCabSeat, 0, 0.98, 0.95); rb.rotation.x = -0.18;
        const roll = cm(new THREE.CylinderGeometry(0.075, 0.075, 1.44, 16), mCabSeat, 0, 1.29, 1.0); roll.rotation.z = Math.PI / 2; }
      rbox(mCabPanel, 0, 1.2, 1.18, 2 * W, 0.04, 0.32, 0.01);
      { const rg = cm(new THREE.PlaneGeometry(2 * W - 0.1, 0.42), mCabGlass, 0, 1.4, 1.27); rg.rotation.x = -0.9; }
      /* the dashboard, its face and the console between the front seats */
      rbox(mCabDash, 0, 0.98, -1.42, 2 * W, 0.1, 0.5, 0.03); rbox(mCabDash, 0, 0.77, -1.2, 2 * W, 0.36, 0.07, 0.02);
      rbox(mCabDash, 0, 0.52, -0.74, 0.26, 0.42, 0.72, 0.03);
      /* the meter on the dash's middle, its red figures toward the back */
      rbox(mCabDash, -0.06, 1.07, -1.27, 0.2, 0.07, 0.11, 0.012);
      { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 48; const x = cv.getContext('2d');
        x.fillStyle = '#0a0202'; x.fillRect(0, 0, 128, 48); x.fillStyle = '#ff3a22'; x.font = 'bold 34px monospace'; x.textAlign = 'right'; x.fillText('62.00', 122, 38);
        const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; madeTex.push(t);
        const mt = cm(new THREE.PlaneGeometry(0.17, 0.055), B({ map: t, toneMapped: false }), -0.06, 1.075, -1.213); mt.rotation.x = -0.15; }
      /* the wheel on the driver's side */
      { const wg = new THREE.Group(); wg.position.set(0.37, 0.95, -0.98); wg.rotation.x = -0.44; cabG.add(wg);
        wg.add(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.018, 8, 36), mCabDash));
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 14), mCabDash); hub.rotation.x = Math.PI / 2; wg.add(hub); }
      /* the glass: the windscreen, the four side windows (faint: the street seen through them) */
      /* (R33, the AAA pass's A4) THE RAIN ON ITS GLASS: the drops the rain has just left on the side windows, and a few the
         wipers missed on the windscreen, each lit as a street lamp passes over the cab (cabAt: its band's own k) and creeping
         back along the glass with the cab's going, a function of the film's clock; a card 1 cm inside each pane */
      const [dc, dx2] = wCanvas(512, 256), dr = rng(55410); dx2.clearRect(0, 0, 512, 256);
      for (let i = 0; i < 300; i++) { const px = dr() * 512, py = dr() * 256, rr = 1.2 + Math.pow(dr(), 2.2) * 5.5;
        dx2.strokeStyle = `rgba(255,255,255,${(0.16 + dr() * 0.2).toFixed(3)})`; dx2.lineWidth = 0.8; dx2.beginPath(); dx2.arc(px, py, rr, 0, Math.PI * 2); dx2.stroke();
        const gd = dx2.createRadialGradient(px, py + rr * 0.35, 0, px, py + rr * 0.35, rr * 0.55); gd.addColorStop(0, `rgba(255,255,255,${(0.55 + dr() * 0.45).toFixed(3)})`); gd.addColorStop(1, 'rgba(255,255,255,0)');
        dx2.fillStyle = gd; dx2.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
      for (let i = 0; i < 26; i++) { const px = dr() * 512, py = dr() * 200, len = 14 + dr() * 50;
        const gd = dx2.createLinearGradient(px, py, px + len * 0.9, py + len * 0.3); gd.addColorStop(0, 'rgba(255,255,255,0)'); gd.addColorStop(1, `rgba(255,255,255,${(0.22 + dr() * 0.2).toFixed(3)})`);
        dx2.strokeStyle = gd; dx2.lineWidth = 1.1; dx2.beginPath(); dx2.moveTo(px, py); dx2.lineTo(px + len * 0.9, py + len * 0.3); dx2.stroke(); }
      const dropT = tex(done(THREE, dc, true));
      const mDrops = B({ map: dropT, color: 0xffd8a8, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const mDropsW = B({ map: dropT, color: 0xffd8a8, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      CAB.drops = { t: dropT, m: mDrops, w: mDropsW };
      const dropCard = (wd, ht, m, parent, z) => { const g = new THREE.PlaneGeometry(wd, ht); owned.push(g);
        const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * wd, uv.getY(i) * ht * 2);
        const q = new THREE.Mesh(g, m); q.position.z = z; q.renderOrder = 3; parent.add(q); };
      { const ws = cm(new THREE.PlaneGeometry(2 * W, 0.7), mCabGlass, 0, 1.26, -1.47); ws.rotation.x = 0.86;
        dropCard(2 * W, 0.7, mDropsW, ws, 0.012);
        for (const sx of [-1, 1]) for (const [zc, wl] of [[0.4, 0.9], [-0.6, 0.86]]) { const g = cm(new THREE.PlaneGeometry(wl, 0.46), mCabGlass, sx * (W + 0.012), 1.24, zc); g.rotation.y = sx * Math.PI / 2;
          dropCard(wl, 0.46, mDrops, g, -0.01); }
        for (const sx of [-1, 1]) { const ap = cm(new THREE.BoxGeometry(0.07, 0.74, 0.07), mCabPanel, sx * (W - 0.03), 1.24, -1.46); ap.rotation.x = 0.86; } }
      /* the mirror on its stem and the jasmine garland hanging from it: a loop of white buds, a red rose at its foot, two
         ribbons (CAB.garland swings with the road) */
      rbox(mCabDash, 0, 1.37, -1.3, 0.24, 0.07, 0.035, 0.015); rbox(mCabDash, 0, 1.46, -1.33, 0.02, 0.14, 0.02, 0.006);
      { const gg = new THREE.Group(); gg.position.set(0, 1.335, -1.29); cabG.add(gg); CAB.garland = gg;
        const bud = new THREE.SphereGeometry(0.0075, 8, 6), mBud = M({ color: 0xf2eee2, roughness: 0.6, emissive: 0x1a1a16 });
        const N = 34, im = new THREE.InstancedMesh(bud, mBud, N), mm = new THREE.Matrix4();
        for (let i = 0; i < N; i++) { const a = (i / (N - 1)) * Math.PI * 2, r = 0.032; const bx = Math.sin(a) * r, by = -0.06 + Math.cos(a) * 0.06;
          mm.makeTranslation(bx, by, 0.004 * Math.sin(a * 3.0)); im.setMatrixAt(i, mm); }
        im.instanceMatrix.needsUpdate = true; gg.add(im);
        const rose = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), M({ color: 0x8e1018, roughness: 0.7, emissive: 0x1a0204 })); rose.position.set(0, -0.128, 0); gg.add(rose);
        for (const [rx, col] of [[-0.008, 0x2f8a3a], [0.008, 0xd8b24a]]) { const rbn = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.09), M({ color: col, roughness: 0.6, side: THREE.DoubleSide }));
          rbn.position.set(rx, -0.185, 0.002); gg.add(rbn); } }
      /* (build 45: the phone's light was a glow hung in the air in front of her, a ball of light where no phone is; her
         phone stays under the frame, its light only on her face: c_yfilm.js phoneLight) */
      flush(cabG);
      /* its front seats: episode 4 chapter 1's, the passing light riding them too */
      for (const sx of [-1, 1]) place('cabSeat' + (sx > 0 ? 'R' : 'L'), 'e4seat', sx * 0.37, CFL, -0.52, 0, { parent: cabG, done: (m) => {
        m.traverse(o => { if (o.isMesh && o.material) { o.material.userData.glow = new THREE.Color(0.0075, 0.0065, 0.0065); o.material.onBeforeCompile = cabBand; o.material.needsUpdate = true; CAB.sweep.push(o.material); } }); } });
    }
    /* THE CABIN AT ITS PLACE ON THE ROAD: x along the street, heading th (0: +x, toward the hotel); the lamps' band from the
       nearest lamp on the near kerb (every 25 m from -187.5: the street lamps' own table), its light fading out before a
       lamp is half the way to the next, so the band never jumps; a road's small bounce. null hides it */
    const _cabV = new THREE.Vector3();
    function cabAt(x, th, t) {
      if (x == null) { cabG.visible = false; return; }
      CAB.x = x; CAB.th = th || 0; cabG.visible = true;
      const bob = t != null ? 0.006 * Math.sin(t * 8.6) + 0.004 * Math.sin(t * 13.3 + 1.1) : 0;
      cabG.position.set(x, GY_ROAD + bob, CAB.z); cabG.rotation.set(t != null ? 0.0025 * Math.sin(t * 5.1) : 0, -Math.PI / 2 - CAB.th, 0);
      cabG.updateMatrixWorld(true); CAB.inv.value.copy(cabG.matrixWorld).invert();
      const xl = LOB.x - 187.5 + 25 * Math.round((x - (LOB.x - 187.5)) / 25), d = xl - x;
      /* (build 42 read the cab as a beige box lit by day: the band four times episode 4 chapter 1's; now its numbers) */
      CAB.band.value = -d * 0.12; const k = Math.exp(-(d / 7) * (d / 7));
      for (const m of CAB.sweep) m.emissive.setRGB(0.1 * k, 0.068 * k, 0.028 * k);
      if (CAB.drops) { CAB.drops.m.opacity = 0.14 + 0.6 * k; CAB.drops.w.opacity = 0.06 + 0.24 * k; if (t != null) CAB.drops.t.offset.set(0.012 * t, 0.004 * t); }
      if (CAB.garland && t != null) CAB.garland.rotation.set(0.12 * Math.sin(t * 1.7) + 0.05 * Math.sin(t * 3.1), 0, 0.06 * Math.sin(t * 1.3));
    }
    /* a point of the cabin's own frame, in the world (the film's eye and look, the places of the people in it) */
    function cabWorld(p, out) { cabG.updateMatrixWorld(true); return (out || _cabV).set(p[0], p[1], p[2]).applyMatrix4(cabG.matrixWorld); }
    /* THE TRAIN: four cars on the viaduct's near track, built along -x from its head; each a dark grey body, its two sides
       drawn here (wTrainSide: the lit windows and doors, a stripe, nearly empty); moved as one group (skyTrainAt) */
    { const tg = new THREE.Group(); tg.name = 'the train on the street\'s viaduct'; gL.add(tg);
      const zc = ST.rail - 1.7, yc = 14.1, CL = 20.0, GAP = 0.8, side = B({ map: tex(done(THREE, wTrainSide(55310), false)) });
      for (let k = 0; k < 4; k++) { const cx = -(CL / 2) - k * (CL + GAP);
        rbox(mTrainBody, cx, yc, zc, CL, 3.6, 3.0, 0.2);
        quadUV(side, [cx - CL / 2 + 0.2, yc - 1.6, zc + 1.506], [cx + CL / 2 - 0.2, yc - 1.6, zc + 1.506], [cx + CL / 2 - 0.2, yc + 1.5, zc + 1.506], [cx - CL / 2 + 0.2, yc + 1.5, zc + 1.506]);
        quadUV(side, [cx + CL / 2 - 0.2, yc - 1.6, zc - 1.506], [cx - CL / 2 + 0.2, yc - 1.6, zc - 1.506], [cx - CL / 2 + 0.2, yc + 1.5, zc - 1.506], [cx + CL / 2 - 0.2, yc + 1.5, zc - 1.506]); }
      flush(tg); SKYTRAIN.g = tg; SKYTRAIN.len = 4 * CL + 3 * GAP; skyTrainAt(-400); }

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light; `worldLight(what, k)` sets one light from a film or the play (null gives it back).
       The rooms' lamps, main lights and bathrooms by their own names (r914Lamp, r914Light, r914Bath ...) */
    const ROOMLIGHTS = (lamp, light) => ({ r914Lamp: lamp, r914Light: light, r914Bath: 1, r916Lamp: lamp, r916Light: light, r916Bath: 1,
      r1203Lamp: 1, r1203Light: 0, r1203Bath: 1, r1205Lamp: 1, r1205Light: 0, r1205Bath: 1, lobby: 1, street: 1 });
    const LOOKS_ON = {
      ROOM:    ROOMLIGHTS(1, 1),
      LAMPS:   ROOMLIGHTS(1, 0),
      HALL:    ROOMLIGHTS(1, 1),
      HALL12:  ROOMLIGHTS(1, 1),
      LOBBY:   ROOMLIGHTS(1, 1),
      STREET:  ROOMLIGHTS(1, 1),
      TAXI:    ROOMLIGHTS(1, 1),
      MORNING: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.5, street: 0.2 }),
      /* (R33's F4) the season's close at first light: the street's lamps and shops still a little lit */
      DAWN: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.6, street: 0.45 })
    };
    let lookNameW = 'ROOM';
    const lookOver = {};
    /* (R33, the AAA pass's A2: with less of the flat light where only lamps light the room (LAMPS) and in the corridor (HALL),
       each lamp's own painted pools carry more, so the light comes from the lamps and the corners fall dark: the head's
       LAMPS and HALL) */
    const POOLGAIN = { LAMPS: 1.35, HALL: 1.3, HALL12: 1.15 };
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    /* (R33, the AAA pass's A1: and the film's look eased to the place's own, a moment's look laid over it by its film: gradeOver) */
    let gradeOver = null;
    function worldGrade(secs = 0.9) { if (kit && kit.grade) kit.grade(gradeOver || GRADES[lookNameW] || GRADES.ROOM, { secs }); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      const was = lookNameW;
      lookNameW = name;
      const pg = POOLGAIN[name] || 1;
      for (const p of pools) { const k = p.look ? lightK(p.look) : 1; p.m.opacity = p.o0 * k * pg; p.q.visible = k > 0.001; }
      if (was !== name || !worldGrade.laid) { worldGrade.laid = true; worldGrade(was === name ? 0 : 0.9); }
      return true;
    }
    /* a moment's own look over the place's (a glimpse, the connection's white): null gives the place's back */
    function worldGradeOver(o, secs = 0.6) { gradeOver = o || null; worldGrade(secs); }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens stands in it, and the look following the sky */
    const _camW = new THREE.Vector3();
    let pocketW = '';
    function worldTick(cam) {
      cityTick();
      cam.getWorldPosition(_camW);
      const at = _camW.z > 40 ? 'L' : _camW.z < -40 ? '12' : '9';
      /* (e5c3's build 15: the engine's warm-up shows every hidden thing for one frame and turns each back after it; the place
         the lens stands in is never rightly hidden: when it is, every place is put right again) */
      const own = at === 'L' ? gL : at === '12' ? g12 : g9;
      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g12.visible = at === '12'; g9.visible = at === '9'; }
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
      filmLightTick(cam);                                                  // (R33, the AAA pass's A3: c_cast.js)
      if (at === 'L') { wetTick(_camW); trafficFacing(_camW); }
    }
    /* (R50's code review, F1 of episode 5 chapter 2: a hook let go only while it is the HEAD of the chain; dispose gives it
       back while it is the head: d_play.js) */
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c5 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('ROOM');

    /* the world as a run begins (and as reset() puts it back): every door shut, the lifts' doors open on the ninth floor,
       every wall lamp on, the curtains back, the mirrors still on their hooks, the lift's number at 9 */
    function worldRest() {
      doorOpen(9, 914, 0); doorOpen(9, 916, 0); doorOpen(12, 1203, 0); doorOpen(12, 1205, 0);
      for (const n of [914, 916]) doorLed(9, n, false);
      liftDoors(9, 1); liftDoors(12, 1); liftDoors('L', 0);
      liftCall(9, false); liftCall(12, false);
      lampsAll(9, 1); lampsAll(12, 1);
      for (const n of Object.keys(ROOMS)) { curtainsAt(n, 0); mirrorPose(n, 'hang'); mirrorAt(n, 0); mirrorMarks(n, null); tvStatic(n, 0); }
      glimmer(null);
      CITYS.hold = null; SKYTRAIN.auto = true;          // (R33's F2 and F4: a film's held trains go back to their own clocks)
      liftNum('9'); bkScreen(0);
      for (const k of Object.keys(lookOver)) delete lookOver[k];
      gradeOver = null; worldGrade.laid = false;
      worldLook('ROOM');
    }
    worldRest();

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the plan's 8:
       each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start (ry the lens's turn: 0
       looks -z); a person's station is where that person is while the phase is played (null: not in the place) */
    const R9 = ROOMS.r914, R6 = ROOMS.r916;
    const STATION = {
      /* his room: just inside his door, looking into the room; Cheryl in hers (not seen) */
      room:  { at: { x: WORLD_AT.spawn.x, z: WORLD_AT.spawn.z, ry: WORLD_AT.spawn.ry }, cheryl: null, clerk: null },
      /* her room: he just inside her door, she ahead of him by her dressing table */
      hers:  { at: { x: R6.X(0.65), z: FL9.z + doorZ(B916), ry: -Math.PI / 2 }, cheryl: { x: R6.X(4.9), z: R6.Z(1.3), ry: Math.PI / 2 }, clerk: null },
      /* the knock's choice (the plan's 9.3): he at his open door, she in the corridor before it, waiting for his answer
         (between the knock's two films: a station of play, never a saved phase) */
      door:  { at: { x: FL9.x + 1.3, z: FL9.z + doorZ(B914), ry: Math.PI / 2 }, cheryl: { x: FL9.x - 0.25, z: FL9.z + doorZ(B914) - 0.25, ry: Math.PI / 2 }, clerk: null },
      /* the question: before her mirror, she at his shoulder */
      /* (M7: he to the mirror's side, looking at it; she at his left shoulder, a little behind, where she steadied herself
         after the stumble (c_yfilm.js HER_BACK), turned to him) */
      ask:   { at: { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z, ry: Math.atan2(-(R6.mirror.at[0] - WORLD_AT.ask.x), -(R6.mirror.at[2] - WORLD_AT.ask.z)) },
               cheryl: { x: R6.X(5.45), z: R6.Z(1.95), ry: Math.atan2(WORLD_AT.ask.x - R6.X(5.45), WORLD_AT.ask.z - R6.Z(1.95)) }, clerk: null },
      /* (the films' own: the clerk at his desk) */
      /* (R12: 15 cm nearer the desk: his back went 5 cm into the key cabinet on the wall behind him, and 16 cm when he was put
         10 cm further back; his own rest take (Idle_3, the body's only standing take but a sway) holds his right forearm 6 cm
         into his side, 1 to 3 points of it in sight over the counter in the desk's shots: nearer the counter, its top hides
         them (tools/probes/e5c5clips.mjs, e5c5take.mjs). His front stands about 10 cm off the desk's back. Still 1 or 2 points
         of it in sight there: turned 13 degrees to his right, his right side (the one in sight, a little left of the
         picture's middle) goes back from the lens; he still faces the counter) */
      lobby: { clerk: { x: DESK.x0 - 0.30, z: LOB.z - 3.6, ry: Math.PI / 2 - 0.22 } }
    };
    /* THE FILMS' PLACES (the plan's 13): an eye and the point it looks at */
    const FILMPLACE = {
      porch:   { eye: [LOB.x + 7.5, GY_DRIVE + 1.6, LOB.z + 15.5], at: [LOB.x, 2.0, LOB.z + 6.0] },                 // across the drive: the porch, the glass doors
      desk:    { eye: [LOB.x - 2.2, EYE, LOB.z - 3.0], at: [DESK.x0 - 0.45, 1.45, LOB.z - 3.6] },                   // at the desk: the clerk, the key cards
      liftUp:  { eye: [FL9.x, EYE, FL9.z + CAR.z1 - 0.35], at: [FL9.x, 2.2, FL9.z + COR.zl] },                      // in the car, its number over the doors
      hall9:   { eye: [FL9.x, EYE, FL9.z + 2.4], at: [FL9.x, 1.2, FL9.z + COR.ze] },                                  // down the ninth floor from the lift
      doors:   { eye: [FL9.x - 0.4, EYE, ZSHARE + 0.4], at: [FL9.x + COR.x1, 1.3, ZSHARE] },                           // between their two doors
      room914: { eye: [R9.X(0.8), EYE, R9.Z(3.2)], at: [R9.X(5.0), 1.0, R9.Z(0.6)] },                                // 914 from its door: the bed, the mirror
      mirror:  { eye: [R6.X(5.85), EYE, R6.Z(1.6)], at: [R6.X(5.85), 1.45, R6.Z(0.0)] }                              // before her mirror
    };
    /* where the walk test starts from (the spawn; her room, where the knock's film puts him), what he may walk in
       (stage.keepIn: his room, the ninth floor's corridor, her room), and the grounds a phase changes */
    const ARRIVALS = [{ what: 'her room, where the knock puts him', x: STATION.hers.at.x, z: STATION.hers.at.z }];
    const PILE_VIA = { what: "her room (the knock's film puts him there)", x: STATION.hers.at.x, z: STATION.hers.at.z };
    const KEEP = { what: 'the ninth floor he walks (914, the corridor, 916)', boxes: [
      { minX: FL9.x + COR.x0, maxX: FL9.x + COR.x1, minZ: FL9.z + COR.ze, maxZ: FL9.z + CAR.z1 },
      { minX: FL9.x + COR.x1, maxX: FL9.x + RIN.x0, minZ: FL9.z + doorZ(B914) - DOOR_W / 2, maxZ: FL9.z + doorZ(B914) + DOOR_W / 2 },
      { minX: FL9.x + COR.x1, maxX: FL9.x + RIN.x0, minZ: FL9.z + doorZ(B916) - DOOR_W / 2, maxZ: FL9.z + doorZ(B916) + DOOR_W / 2 },
      { minX: R9.X(0), maxX: R9.X(RIN.D), minZ: Math.min(R9.Z(0), R9.Z(R9.W)), maxZ: Math.max(R9.Z(0), R9.Z(R9.W)) },
      { minX: R6.X(0), maxX: R6.X(RIN.D), minZ: Math.min(R6.Z(0), R6.Z(R6.W)), maxZ: Math.max(R6.Z(0), R6.Z(R6.W)) } ] };
    /* (the later grounds: c_play.js fills `enter`, as the play's phases put the world there) */
    const GROUNDS = [];
    /* the sky stands where the lens is (each pocket its own) */
    function worldSkyAt() { return { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    /* (build 7) his backpack on 914's rack, from the moment he puts it down (the play derives it from its ledger every frame) */
    function bagOn(on) { const g = ROOMS.r914 && ROOMS.r914.bagG; if (g && g.visible !== !!on) g.visible = !!on; }
    const WORLD = { things, look: worldLook, lookName: () => lookNameW, light: worldLight, gradeOver: worldGradeOver, rest: worldRest, doorOpen, doorLed, doorReader, liftDoors, liftCall, liftNum, lampK, lampsAll,
                    curtainsAt, mirrorAt, mirrorPose, mirrorFx, FLOORS, ROOMS, LOBCHAIR, bagOn, taxi: taxiG, bkScreen, taxiAt, cabAt, cabWorld, CAB, TAXI_REST, streetTraffic, mirrorMarks, tvStatic, glimmer,
                    skyTrain: (x) => { SKYTRAIN.auto = x == null; if (x != null) skyTrainAt(x); },
                    /* (R33's F2) the train in the city through the ninth floor's windows: its crossing held at u (0 its head entering
                       at the band's right end, 1 gone at the left), null back to its own clock */
                    cityTrain: (u) => { CITYS.hold = u == null ? null : Math.max(0, Math.min(1.2, u)); },
                    place: { FL9, FL12, LOB, COR, BAYS, CAR, RIN, LB, DESK, BR, ST, B914, B916, ZSHARE, doorZ },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), pocket: pocketW,
                                    doors: { '914': FLOORS[9].doors['914'].k, '916': FLOORS[9].doors['916'].k },
                                    curtains: { r914: ROOMS.r914.drawn, r916: ROOMS.r916.drawn },
                                    lifts: { 9: FLOORS[9].lift.k, 12: FLOORS[12].lift.k, L: FLOORS.L.lift.k } }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5's chapters have them) */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function noMip(THREE, t) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v33.0/parts/c_cast.js)
         cast.cheryl  CHERYL, his friend on the trip (the plan's 7): made here end to end his way (a reference in his A pose,
                      measured; Meshy's model with no pose setting; rigged at Meshy with NO finger bones; Meshy's own takes on
                      her own rig, played as they come; no code pass on her hands, `P.ht = null`): in the taxi, at the desk,
                      at her door, in her room, in every ending. Her story's importance gives her the full body within 2.2 m
                      (v26.5: `skins`, landed with her prep: M3)
       The night clerk and the taxi driver are bodies the game already has (the plan's 7), each counted and declared at M3
       (CP3.4). Nobody is a block figure: a body is not drawn at all until its model has landed (v21.16). */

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
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* HER TAKES, Meshy's own on her own rig (masters/v33.0/people/takes.sh; the plan's 7), measured and photographed before
       they are cast (M3, CP3.3; masters/v33.0/people/RECORD.md): her talk the soft open stance (Listening_Gesture), not the
       palms-up shrug, which read as "who knows?" under her frightened lines; `back` F2's step away from the mirror. Until
       her file lands nothing is drawn and no take is asked for */
    const TAKES = {
      /* (R12: `seat` and `doze` her own seated takes, made at Meshy on her own rig for the cab's back seat and the armchair:
         a standing take lowered into the cab and Meshy's library Asleep_Chair, its eyes open and its hands held up off the
         arms, put her legs through both seats, tools/probes/e5c5clips.mjs and e5c5seat.mjs, 18 Dec 2026) */
      /* (`doze` is Sleep_Chair, the third tried: Doze_Chair, like Asleep_Chair before it, read as awake from every lens (her eyes
         are painted open; her hands floated a hand's width over her lap); Sleep_Chair folds her arms and lays her head to
         her right on the chair's wing, people/takes.sh) */
      /* (R14 to R17, 20 Dec 2026: Chad: "Did you even look at the lady's sitting animation and posture? Its ridiculously bad.
         Seriously why cant you reuse an old proper sitting animation?"; of the taxi, "the way she sits and turns her head";
         and "Why keep wasting credits generating new animations when you could have just reused old ones". Sit_Cab and
         Sleep_Chair, both text-to-motion written for her, reclined her like a sit-up (his picture, R19) and are out of her
         file. Her two seats now wear takes the game already had, laid on her rig in world space (tools/retarget.mjs, `same`,
         --align --hips; docs/ANIMATION-LIBRARY.md): `seat` the library's Chair_Sit_Idle_M from Lily's file (episode 5 chapter
         3's lobby), upright, played only in its calm window (SEAT55.seatWin: from 1.5 s to 8.5 s its right hand goes to its
         chin); `doze` the library's Sit_and_Doze_Off from Darren's file (episode 5 chapter 2; Ryan's sit in chapter 4), the
         head bowed and nodding, played whole (it loops on itself: its last pose is its first)) */
      cheryl: { rest: 'Idle_3', walk: 'Walking', talk: 'Listening_Gesture', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', doze: 'Sit_and_Doze_Off', full: 'p55cherylh' },
      /* THE NIGHT CLERK (CP3.4): a body the game has, in the hotel's uniform (people/clerk.sh); his file's own takes (Idle_3,
         seiza, prostrate, offer, sway: Meshy's, on his rig), standing behind the desk in his rest and speaking in it (no
         talking gesture: P.stillTalk); his near body at every distance (`skins` empty: the desk's shot is 1.75 m) */
      clerk: { rest: 'Idle_3', walk: 'Idle_3', talk: 'Idle_3' },
      /* THE TAXI'S DRIVER (M7, the opening's back seat): e4devh's near body as it is (WORLD_REUSE), his file's own Idle_3,
         seated by the cabin's own place (c_yfilm.js seatF); seen only from behind */
      driver: { rest: 'Idle_3', walk: 'Idle_3', talk: 'Idle_3' }
    };
    function castOne(name, key, st) {
      const S0 = st || { x: 0, z: 0, ry: 0 }, T = TAKES[name];
      /* (build 24) her FULL body (every triangle the generator made, on her own rig's bones by name) within 2.2 m and in
         every close shot: a person the story turns on is never drawn up close from her lighter body (v26.5) */
      const P = mkPerson(key, S0.x, S0.z, S0.ry, { y: 0, take: T.rest, talk: T.talk, blobW: 0.7, blobD: 0.5,
        headDamp: { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true, skins: T.full ? { 0: T.full } : {} });
      P.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      P.ht = null;                                                 // (R45 to R55 of e5c1: no code pass on a hand made here)
      P.stillTalk = true;
      P.hidden = !st; P.group.visible = false;
      return P;
    }
    cast.cheryl = castOne('cheryl', 'p55cheryl', at0('hers', 'cheryl'));
    cast.clerk = castOne('clerk', 'p55clerk', null);
    cast.driver = castOne('driver', 'e4devh', null);

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase (null: not in the place) */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
      /* (R26 of the finale: "Why is she loop walking on the same spot". A film poses its people (pose() sets P.cur), and the
         film that walks her into her room left her walking take as hers; play went on playing it where she stood. A person
         stood at a station of play stands: at rest, eased in; a take the play then gives her (the door's Tremble) wins) */
      rest(P, 0.4);
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.cheryl, st.cheryl || null);
      standAt(cast.clerk, st.clerk || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.05; }
    }
    function worldFrame(wdt, st) {
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldRest(); worldPhase('room', false); }
    /* ================================================================ THE PEOPLE LIT LIKE FILM (R32 and R33, 21 Dec 2026: the
       AAA pass's A3; docs/research/V33.0-UNTILDAWN.md §1: Until Dawn's "lighting rigs that only affected specific characters"
       and its per-shot lighting, faces modelled by light). Every person's own materials carry two painted lights of their own,
       never a light added on screen (v15.1): a RIM, the edges of a body lit from behind (the light standing opposite the lens,
       as a film's back light stands), strongest on the side that faces it, laid partly by the paint's own colour so dark hair
       keeps a sheen and skin a warm edge; and a KEY, a soft three-quarter light from beside the lens and above it, on what
       faces it, by the paint's own colour. Each place its own pair of colours (FILMLIGHT, by the look's name), eased as the
       place changes; a film may set a shot's own (filmLightSet). Each material's program is built once, as the person is
       first drawn (under the curtain); chained onto any hook already there (her phone's light) */
    const FLU = { rc: { value: new THREE.Color(0, 0, 0) }, rd: { value: new THREE.Vector3(0, 0, 1) }, rp: { value: 2.4 },
                  kc: { value: new THREE.Color(0, 0, 0) }, kd: { value: new THREE.Vector3(0, 1, 0) } };
    const filmHook = function (sh) {
      sh.uniforms.uFlRC = FLU.rc; sh.uniforms.uFlRD = FLU.rd; sh.uniforms.uFlRP = FLU.rp; sh.uniforms.uFlKC = FLU.kc; sh.uniforms.uFlKD = FLU.kd;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFlRC;\nuniform vec3 uFlRD;\nuniform float uFlRP;\nuniform vec3 uFlKC;\nuniform vec3 uFlKD;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nFl = inverseTransformDirection(normal, viewMatrix); float fFl = pow(1.0 - clamp(dot(nonPerturbedNormal, normalize(vViewPosition)), 0.0, 1.0), uFlRP); totalEmissiveRadiance += uFlRC * fFl * max(dot(nFl, uFlRD), 0.0) * smoothstep(-0.45, 0.05, nFl.y) * (0.3 + 0.7 * diffuseColor.rgb); totalEmissiveRadiance += uFlKC * diffuseColor.rgb * max(dot(nFl, uFlKD), 0.0); }');
    };
    /* (21 Dec 2026, build 129's pictures: the rim read off the normal as its map bends it drew a thin broken white line along
       her jaw in the taxi, the line where the map's two sides meet: the rim reads the surface's own normal, before its map) */
    /* (21 Dec 2026, build 134's pictures: a pale blue band under her jaw and on the underside of her nose in every close shot.
       The rim gave 0.4 of itself to any surface seen edge-on, whichever way it faced, and the underside of a jaw is seen
       edge-on from eye level. A back light lights only what faces it, and nothing facing the floor: the rim now by how much the
       surface faces the light behind her, and none on what faces down) */
    /* each place's rim (its colour from behind) and key (the lamp's warmth), as the plan's 4.4 colours them: warm rooms and
       corridors, the city's blue through the glass, the street's teal and sodium, the morning's daylight */
    const FILMLIGHT = {
      ROOM:    { rim: [0.26, 0.32, 0.46], key: [0.16, 0.12, 0.08], side: 1 },
      LAMPS:   { rim: [0.30, 0.40, 0.60], key: [0.36, 0.25, 0.13], side: 1 },
      HALL:    { rim: [0.44, 0.31, 0.18], key: [0.22, 0.16, 0.10], side: -1 },
      HALL12:  { rim: [0.34, 0.37, 0.44], key: [0.18, 0.18, 0.2], side: -1 },
      LOBBY:   { rim: [0.38, 0.29, 0.18], key: [0.2, 0.15, 0.1], side: 1 },
      STREET:  { rim: [0.2, 0.36, 0.46], key: [0.34, 0.21, 0.1], side: 1 },
      TAXI:    { rim: [0.16, 0.22, 0.34], key: [0.08, 0.07, 0.06], side: -1 },
      MORNING: { rim: [0.3, 0.28, 0.24], key: [0.16, 0.15, 0.14], side: 1 }
    };
    let flShot = null;
    const flRim = new THREE.Color(), flKey = new THREE.Color(), _flP = new THREE.Vector3(), _flC = new THREE.Vector3(), _flV = new THREE.Vector3();
    let flSide = 1, flLast = 0;
    /* a shot's own light (null gives the place's back): { rim: [r, g, b], key: [r, g, b], side: 1 or -1 } */
    function filmLightSet(o) { flShot = o || null; }
    function filmLightHook(P) {
      P.group.traverse(o => { if (!o.isMesh || !o.material) return; for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
        if (!m.isMeshStandardMaterial || m.userData.flHook) continue;
        const prev = m.onBeforeCompile, pk = prev ? String(prev) : '', pkey = m.customProgramCacheKey ? m.customProgramCacheKey() : '';
        m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); filmHook.call(this, sh); };
        m.customProgramCacheKey = () => 'filmLight:' + pkey + '|' + pk;
        /* (build 129's pictures: a hairline gap along her jaw, where two pieces of the generated skin meet, let the lit shop
           behind her through as a broken white line once the street was lit behind her. Both faces of every surface drawn:
           the gap shows the inside of her own head, dark) */
        m.side = THREE.DoubleSide;
        m.userData.flHook = true; m.needsUpdate = true; } });
    }
    /* each drawing of the scene (b_world.js worldTick): the light eased to the place's (or the shot's), its rim set opposite
       the lens from the main person in sight, its key from beside the lens and above */
    function filmLightTick(cam) {
      for (const P of people) if (P.ready && P.group && P.group.visible) filmLightHook(P);   // (a body landing later, her full one within 2.2 m, is hooked the frame it is first drawn)
      const now = performance.now() / 1000, dt = flLast ? Math.min(0.25, now - flLast) : 1; flLast = now;
      const L = flShot || FILMLIGHT[WORLD.lookName ? WORLD.lookName() : 'ROOM'] || FILMLIGHT.ROOM, e = 1 - Math.exp(-dt / 0.6);
      flRim.setRGB(flRim.r + (L.rim[0] - flRim.r) * e, flRim.g + (L.rim[1] - flRim.g) * e, flRim.b + (L.rim[2] - flRim.b) * e);
      flKey.setRGB(flKey.r + (L.key[0] - flKey.r) * e, flKey.g + (L.key[1] - flKey.g) * e, flKey.b + (L.key[2] - flKey.b) * e);
      FLU.rc.value.copy(flRim); FLU.kc.value.copy(flKey); flSide = L.side || 1;
      cam.getWorldPosition(_flC);
      const C = cast.cheryl, P = C && C.ready && C.group.visible ? C : people.find(q => q.ready && q.group.visible);
      if (P) { P.group.getWorldPosition(_flP); _flP.y += 1.5; } else { cam.getWorldDirection(_flV); _flP.copy(_flC).add(_flV); }
      _flV.subVectors(_flP, _flC); _flV.y = 0; if (_flV.lengthSq() < 1e-6) _flV.set(0, 0, -1); _flV.normalize();
      FLU.rd.value.set(_flV.x, 0.15, _flV.z).normalize();
      /* the key: from the lens's side of the face, turned a quarter toward `side` and raised */
      FLU.kd.value.set(-_flV.x - flSide * 0.75 * _flV.z, 0.55, -_flV.z + flSide * 0.75 * _flV.x).normalize();
    }

    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
    /* ================================================================ THE PLAY (masters/v33.0/parts/c_play.js: the plan's 8 and
       9, its 10)
       THE PHASES (the plan's 8: each a save): room -> hers -> ask.
         room   HIS ROOM, 914: "Put your bag down." (the luggage rack), "Close the curtains." (the window), "Turn off the main
                light." (the switch by the bed): the room down to its lamps; "Everything seemed normal."; then the first
                blow inside the wall; "Find where the banging is coming from." (it is loudest at the mirror's left side;
                within a metre it stops); "It seemed to come from one side of my room. Near the mirror."; three knocks at his
                door; "Answer the door." (a press): THE KNOCK's film (`knock`), `hers` booked before it
         hers   HER ROOM, 916: "Look around her room." (three marks: her suitcase, the dressing table, the window), her lines
                and his as he looks; then THE MIRROR's film (`mirror`, unskippable the first time), `ask` booked before it
         ask    the decision (the plan's 10), opened as the mirror's film ends; opened again from her mirror
       A Continue lands at the START of its phase, and what was done rides the phase string. The phase string is the save's
       only receipt (v7.3). THE NIGHT'S LEDGER rides it too, in capitals, carried from phase to phase (the plan's 9.4: what
       each choice and quick moment changes, read by the endings): H he said "Hello?" to the wall; P he told her it was the
       pipes; X she fell (the catch missed); 1, 2, 3 the glimpses seen.
       THE M1 SKELETON (the tracker's CP1.3): the night's own moments (CHOOSE, QUICK, DON'T MOVE, HOLD YOUR BREATH, the
       glimpses, the moth) are M2's engine pieces and M5's and M6's play; until then each choice takes the quieter way (the
       plan's 9.2: what a closed ring takes) and the ledger stays empty */
    const W = DATA.words;
    const PHASES = ['room', 'hers', 'ask'];
    const LEDGER = ['H', 'P', 'X', '1', '2', '3'];
    /* THE RECEIPTS a phase can carry on the phase string:
         room  b the bag down, c the curtains closed, l the main light off, f the banging found, k the knock heard
         hers  s her suitcase, t her dressing table, w her window (each looked at)
         and the ledger's capitals in every phase from the one they can be set in */
    const RECEIPTS = { room: ['n', 'b', 'c', 'l', 'f', 'k', 'H', '1'], hers: ['s', 't', 'w', 'H', 'P', '1', '2', '3'], ask: ['H', 'P', 'X', '1', '2', '3'] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'ROOM';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);
    const ledger = (c) => play.found.has(c);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'room', f = new Set(tag.split(',').filter(Boolean));   // (a chapter-start save, no phase, begins in his room)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    function got(c) { play.found.add(c); saveMark(); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet but the ledger it carries; the order
       that was up is done, and the new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      const keep = [...play.found].filter(c => LEDGER.includes(c) && RECEIPTS[p].includes(c));
      phase = p; play.found = new Set(keep);
      if (kit) { kit.setPhase(p + ':' + mark()); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      strain.urge = false;
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    function lookAt0(name, secs = 0) { lookName = name; worldLook(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || HALL, secs); }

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
    const SPEAKER = { ch: () => cast.cheryl };
    function speakerStarts(name) {
      const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      if (P.talkTake && !P.stillTalk) talk(P, SECS[name] || 2.5);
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
    function say(name) { if (!LINES[name]) console.warn('e5c5: no line ' + name + ' in the script'); queueLine(name); }
    function sayFrom(P, name) { if (!LINES[name]) console.warn('e5c5: no line ' + name + ' in the script'); queueLine(name, null, 1, P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0); }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    function objectiveFor(opts) {
      if (!kit || play.busy) return;
      let o = null, wp = null;
      if (phase === 'room') {
        if (!play.found.has('b')) { o = W.objBag; wp = SPOT.rack; }
        else if (!play.found.has('c')) { o = W.objCurtains; wp = SPOT.curtains; }
        else if (!play.found.has('l')) { o = W.objLight; wp = SPOT.switch; }
        /* (R48, 21 Dec 2026: "i cant even hear any banging, and i dont know where to go, the objective cant be cleared?":
           on a phone's speaker the blow's low thud is barely there, and the order had no mark. The mark comes with the first
           blow, on the side of the mirror it is loudest at: v14.8, the next place is always marked once it is the goal) */
        else if (room.banging && !play.found.has('f')) { o = W.objFind; wp = room.blows > 0 ? SPOT.bang : null; }
        else if (play.found.has('k')) { o = W.objDoor; wp = SPOT.door914; }
      } else if (phase === 'hers' && hers.looking) { o = W.objLook; wp = null; }
      kit.objective(o, opts);
      kit.waypoint(wp);
    }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next, o = {}) {
      const run = play.run, go = () => { if (live(run)) next(); };
      if (!kit || !kit.film || !kit.film(key, Object.assign({ onDone: go, layFirst: true }, o))) go();
    }

    /* ================================================================ WHERE HE IS AND WHAT HE PRESSES (each mark at the
       height it is read at: v7.5; each a press on the thing itself: v14.7) */
    const SPOT = {
      rack:     { x: ROOMS.r914.rackAt[0], y: 0.9, z: ROOMS.r914.rackAt[2] },
      curtains: { x: ROOMS.r914.X(RIN.D - 0.4), y: 1.5, z: ROOMS.r914.Z(ROOMS.r914.W / 2) },
      switch:   { x: ROOMS.r914.switchAt[0], y: ROOMS.r914.switchAt[1], z: ROOMS.r914.switchAt[2] },
      /* the banging: loudest at the mirror's left side as he faces it (the plan's 8, P1) */
      bang:     { x: ROOMS.r914.mirror.at[0] + 0.55, y: 1.5, z: ROOMS.r914.mirror.at[2] },
      door914:  { x: FL9.x + RIN.x0 + 0.3, y: 1.3, z: FL9.z + doorZ(B914) },
      hCase:    { x: ROOMS.r916.X(2.7), y: 0.9, z: ROOMS.r916.Z(ROOMS.r916.W - 0.3) },
      hTable:   { x: ROOMS.r916.X(5.85), y: 1.1, z: ROOMS.r916.Z(0.3) },
      hWindow:  { x: ROOMS.r916.X(RIN.D - 0.4), y: 1.5, z: ROOMS.r916.Z(ROOMS.r916.W / 2) },
      mirror:   { x: ROOMS.r916.mirror.at[0], y: 1.5, z: ROOMS.r916.mirror.at[2] },
      /* THE GLIMPSES' THINGS (the plan's 9.3), each glowing faintly in Spirit Vision: the slippers by his bed, her water
         glass on her bedside table, her make-up bag on her dressing table (their models are M4's) */
      slippers: { x: ROOMS.r914.X(ROOMS.r914.bed.e - ROOMS.r914.bed.w / 2 - 0.25), y: 0.25, z: ROOMS.r914.Z(ROOMS.r914.bed.L * 0.62) },
      glass:    { x: ROOMS.r916.lamps[0][0], y: 0.62, z: ROOMS.r916.lamps[0][2] + 0.1 },
      mbag:     { x: ROOMS.r916.X(5.6), y: 0.82, z: ROOMS.r916.Z(0.35) }
    };
    const _hv = new THREE.Vector3();
    /* a mark pressed as the thing itself (a tap or a click within a share of the screen of where it is drawn) */
    const markHit = (posF, frac = 0.09) => function (x, y) {
      const p = posF(), r = Math.min(innerWidth, innerHeight) * frac;
      camera.updateMatrixWorld();
      _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < r;
    };

    /* ================================================================ R17 (CLAUDE.md, "A HAND IS SHOWN ONLY WHERE IT CAN BE
       SHOWN RIGHT"): NO HAND OF HIS IS DRAWN. What he carries floats in the hands' own scene (the lens's frame), found once
       through the engine's right arm, as episode 5's chapters float theirs (flRoot, flShow, flPutAway); his arms are kept out
       of the hands' root while the chapter plays (flNoArms) and given back as it is left */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    const FLOAT55 = { bag: { at: [0.06, -0.2, -0.55], tilt: -0.2 }, phone: { at: [0.03, -0.10, -0.40], tilt: -0.9 } };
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
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT55[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }

    /* ================================================================ PLAY 1 · HIS ROOM, 914 (the plan's 8, P1; its 9.3)
       Three small things that settle a man into a hotel room for the night, each a press; the room down to its lamps; the
       quiet, and then the first blow inside the wall. The banging comes again as he walks, panned truly, loudest at the
       mirror's left side; within a metre of it it stops. Three knocks at his door, small and human */
    const room = { banging: false, next: 0, blows: 0, knockAt: 0, blowAt: 0, shakeAt: 0 };
    const BANG = { first: 2.2, gap: [2.6, 4.2], near: 1.1 };
    function roomBegin(found) {
      lookAt0(found.includes('l') ? 'LAMPS' : 'ROOM');
      WORLD.curtainsAt('r914', found.includes('c') ? 1 : 0);
      if (found.includes('l')) WORLD.light('r914Light', 0);
      room.banging = found.includes('l') && !found.includes('f');
      room.blows = 0; room.next = dayClock.t + BANG.first; room.blowAt = 0; room.shakeAt = 0;
      if (found.includes('f') && !found.includes('k')) { knockSoon(0.6); return; }
      nightCard(() => objectiveFor());
    }
    /* THE NIGHT'S CARD (the plan's 9.2): the five things the player does, taught once with START and its own picture (v8.7,
       v18.2) as play first begins, before the first order; its receipt ('n') keeps a Continue from showing it again. Its
       words name the input for the device (v18.5) */
    function nightCard(then) {
      if (play.found.has('n') || !kit || !kit.event) { then(); return; }
      const run = play.run;
      play.busy = true;
      const go = () => { if (!live(run)) return; play.busy = false; got('n'); then(); };
      const ev = kit.event({ kind: 'guard', label: W.nightTitle, demo: 'night', brief: W.nightBrief });
      if (ev && ev.then) ev.then(go, go); else go();
    }
    function putBag() {
      if (phase !== 'room' || play.found.has('b') || play.busy) return false;
      got('b'); sfx55('u55rack', 0.8, panTo(SPOT.rack.x, SPOT.rack.z));
      if (play.found.has('t') || !kit) { objectiveFor({ complete: true }); return true; }
      /* (R33, 21 Dec 2026: the AAA pass's F2, "Cheryl, a person before the fear") HER FIRST MESSAGE: the order done and nothing
         new offered (v21.21) until his phone has buzzed, her message has come through the wall and he has answered it, the
         train crossing the city below his window as it comes (c_yfilm.js picText, z_tail.js filmText); its receipt ('t')
         keeps a Continue from showing it again */
      kit.objective(null, { complete: true }); kit.waypoint(null);
      play.busy = true;
      const run = play.run;
      after(1.1, () => { if (!live(run)) return; film('text', () => { play.busy = false; got('t'); objectiveFor(); }); });
      return true;
    }
    function closeCurtains() {
      if (phase !== 'room' || play.found.has('c') || play.busy) return false;
      got('c'); curt55.want = 1; curt55.name = 'r914'; sfx55('u55curtain', 0.8, panTo(SPOT.curtains.x, SPOT.curtains.z)); objectiveFor({ complete: true });
      return true;
    }
    function lightOff() {
      if (phase !== 'room' || play.found.has('l') || play.busy) return false;
      got('l'); sfx55('u55switch', 0.8, panTo(SPOT.switch.x, SPOT.switch.z)); WORLD.light('r914Light', 0); lookAt0('LAMPS', 0.4); objectiveFor({ complete: true });
      /* "Everything seemed normal." Two seconds of the room's quiet; then the first blow inside the wall */
      say('zv55r1');
      andThen(() => { room.banging = true; room.blows = 0; room.next = dayClock.t + BANG.first; objectiveFor(); });
      return true;
    }
    /* the banging's own clock: a blow every few seconds while he looks for it; within a metre of its side it stops */
    function bangTick() {
      if (phase !== 'room' || !room.banging || play.busy) return;
      if (distTo(SPOT.bang.x, SPOT.bang.z) < BANG.near && room.blows > 0) {
        room.banging = false; objectiveFor({ complete: true });
        say('zv55r2');
        andThen(() => chooseHello());
        return;
      }
      if (dayClock.t >= room.next) {
        room.blows++;
        /* (R48, R50: "When it is banging, the mirror should shake, with a mirror shaking sound") the blow a little louder; at
           its own hit (each take's, sound/picks.json) his mirror shakes on its hooks, struck on its left as he faces it, with
           its glass and frame rattling (u55rattle: in the band a phone plays, where the thud is not), and the room's music
           and air dip under it for a moment (bangDuck) */
        const pan = panTo(SPOT.bang.x, SPOT.bang.z), hit = BANG_HIT[bangAt.i % 3];
        bang55(1.0, pan);
        room.blowAt = dayClock.t; room.shakeAt = dayClock.t + hit;
        after(Math.max(0, hit - 0.1), () => { if (phase === 'room') sfx55('u55rattle', 0.8, pan); });   // (its own hit 0.1 s in)
        if (room.blows === 1) objectiveFor();
        room.next = dayClock.t + BANG.gap[0] + (BANG.gap[1] - BANG.gap[0]) * ((room.blows * 0.37) % 1);
      }
    }
    /* THE NIGHT'S FIRST CHOICE (the plan's 9.3, 9.4), as the banging stops beside the mirror: "Say: 'Hello?'" or "Stay
       quiet." (8 s; time takes the quiet one), and the moth with its words. Its receipt ('f') is booked only once it is
       answered, so a Continue in the middle of it finds the banging again and asks again. HELLO: he says it to the wall;
       the next blow lands at once behind his headboard, then three beyond the wall on her side, and her knock comes
       sooner (the ledger's H: her first line in the knock is "It was right behind my bed!", and the exchange's first
       windows are shorter). QUIET: as the case */
    const HELLO = { first: 0.15, hers: [0.9, 1.45, 1.9], knock: 2.4, quiet: 2.0 };
    function chooseHello() {
      const run = play.run;
      const answered = (hello) => {
        if (!live(run)) return;
        play.busy = false; got('f');
        if (kit && kit.moth) { kit.moth({ say: true }); sfx55('u55moth', 0.7); }
        if (!hello) { knockSoon(HELLO.quiet); return; }
        got('H');
        say('zv55r3');
        andThen(() => {
          const B9 = ROOMS.r914.bed, B6 = ROOMS.r916.bed;
          after(HELLO.first, () => { if (live(run)) bang55(1.0, panTo(B9.x, B9.head)); });
          for (const t of HELLO.hers) after(t, () => { if (live(run)) bang55(0.55, panTo(B6.x, B6.head)); });
          knockSoon(HELLO.knock);
        });
      };
      if (!kit || !kit.event) { answered(false); return; }
      play.busy = true;
      const ev = kit.event({ kind: 'pick', options: [W.pickHello, W.pickQuiet], quiet: 1, secs: 8 });
      if (ev && ev.then) ev.then(r => answered(!!r && r.pick === 0), () => answered(false)); else answered(false);
    }
    /* A GLIMPSE pressed (the plan's 9.3): its receipt booked, his sight shut, its film; nothing changes in the world */
    function glimpse(n) {
      const c = String(n);
      if (play.found.has(c) || play.busy) return false;
      play.busy = true; got(c);
      if (kit && kit.vision && visOpen()) kit.vision(false);
      film('glimpse' + n, () => { play.busy = false; objectiveFor(); });
      return true;
    }
    function knockSoon(secs) {
      const run = play.run;
      after(secs, () => { if (!live(run)) return; sfx55('u55knock', 0.9, panTo(SPOT.door914.x, SPOT.door914.z)); got('k'); objectiveFor(); });
    }
    function answerDoor() {
      if (phase !== 'room' || !play.found.has('k') || play.busy) return false;
      play.busy = true; if (kit) { kit.objective(null); kit.waypoint(null); }
      /* (she waits at his door in her fear, not her rest: Tremble, her arms in and a glance back over her shoulder toward
         her own room. Her rest take holds her arms out from her sides and read as a mannequin there, on a phone and a
         desktop alike: CP5.1's pictures, 18 Dec 2026) */
      film('knock', () => { worldPhase('door'); BEDS.where = 'door'; take(cast.cheryl, 'Tremble', 0.5); WORLD.doorOpen(9, 914, 1); WORLD.doorOpen(9, 916, 1); doorChoice(); });
      return true;
    }
    /* THE NIGHT'S SECOND CHOICE (the plan's 9.3, 9.4), made in play between the knock's two films, she waiting at his open
       door after "Then who's knocking?": the truth, "Something's in that wall.", or the pipes (the ledger's P). 8 s; time
       takes the pipes, the answer that calms (drawn dashed from the start). The moth flies, without its words now. Her
       room is booked only once he has answered, so a Continue in the middle of it is at his door's knock again */
    function doorChoice() {
      const run = play.run;
      const answered = (pipes) => {
        if (!live(run)) return;
        if (kit && kit.moth) { kit.moth({ say: pipes ? W.mothPipes : W.mothTruth }); sfx55('u55moth', 0.6); }
        if (pipes) got('P');
        book('hers');
        film('knockB', () => { play.busy = false; worldPhase('hers'); BEDS.where = 'hers'; hersBegin([]); });
      };
      if (!kit || !kit.event) { answered(true); return; }
      const ev = kit.event({ kind: 'pick', options: [W.pickTruth, W.pickPipes], quiet: 1, secs: 8 });
      if (ev && ev.then) ev.then(r => answered(!r || r.pick !== 0), () => answered(true)); else answered(true);
    }

    /* ================================================================ PLAY 2 · HER ROOM, 916 (the plan's 8, P2): his room
       turned round, her things in it; "Look around her room." (three marks), her lines and his as he looks; then THE
       MIRROR's film, not skippable the first time (kit.film noSkip), and the question */
    const hers = { looking: false, said: 0 };
    const HER_LINES = [['ch55h1'], ['ch55h2', 'zv55h1'], ['ch55h3', 'zv55h2']];
    function hersBegin(found) {
      lookAt0('LAMPS');
      hers.looking = true; hers.said = ['s', 't', 'w'].filter(c => found.includes(c)).length;
      objectiveFor();
      if (hers.said >= 3) mirrorSoon();
    }
    function lookAt(c) {
      if (phase !== 'hers' || play.found.has(c) || play.busy) return false;
      got(c);
      for (const n of HER_LINES[Math.min(hers.said, 2)]) say(n);
      hers.said++;
      if (hers.said >= 3) { hers.looking = false; objectiveFor({ complete: true }); andThen(() => mirrorSoon()); }
      return true;
    }
    function mirrorSoon() {
      const run = play.run;
      after(1.2, () => { if (!live(run)) return; play.busy = true;
        book('ask');
        const noSkip = !(ctx.sealedBefore && ctx.sealedBefore('e5c5'));
        film('mirror', () => film('mirrorB', () => { play.busy = false; worldPhase('ask'); askBegin(); }, { noSkip }), { noSkip }); });
    }

    /* ================================================================ THE DECISION (the plan's 10): opened as THE MIRROR ends,
       her mirror shaking and her beside him. Not timed; the world is held while the panel is open (v11.4); opened again from
       her mirror (d_play.js: the pile is live only while the question stands) */
    let rooted55 = false;
    function unroot() { if (rooted55 && kit && kit.root) kit.root(false); rooted55 = false; }
    function askBegin() {
      phase = 'ask'; lookAt0('LAMPS');
      if (kit && kit.root) { kit.root(true); rooted55 = true; }
      const run = play.run;
      after(0.6, () => { if (live(run)) openDecision(); });
    }
    function openDecision() {
      decOpen = true;
      if (kit && kit.vision && visOpen()) kit.vision(false);
      if (kit && kit.pulse) kit.pulse(null); strain.step = -1;
      if (getState() === 'play') startDecision();
    }

    /* ================================================================ (R33, the AAA pass's D3: "the decision as a scene: her face
       held and slowly pushed in on") THE QUESTION AS A SHOT: as the decision opens his eyes go to her face (eased over 1.4 s
       from wherever they were; he cannot look round while it is open) and the lens closes on it slowly over the question
       (from the world's 72 degrees to 50, over 24 s), the window drawn over the picture (a_head.js decideScene). Stepping back
       gives the lens back over 0.6 s and leaves his eyes where they are; a pick hands the lens to its film */
    const DEC55 = { on: false, t: 0, y0: 0, p0: 0, hb: undefined };
    const wrapPI = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    function decTick(wdt, st) {
      const P = cast.cheryl;
      if (st === 'decide' && decOpen) {
        if (!DEC55.on) { DEC55.on = true; DEC55.t = 0; DEC55.y0 = yaw.rotation.y; DEC55.p0 = pitch.rotation.x; if (kit && kit.lens) kit.lens(50, { secs: 24 }); }
        DEC55.t += Math.max(0, Math.min(0.1, wdt || 0));
        if (P && P.ready && P.group.visible) {
          /* (her head itself, read from its bone each frame: where she stands left her face at the frame's left edge, her take
             holding her head off her feet, build 131's pictures) */
          if (DEC55.hb === undefined) { DEC55.hb = null; if (P.bone) for (const n in P.bone) if (/^(mixamorig:?)?Head$/.test(n)) { DEC55.hb = P.bone[n]; break; } }
          const g = P.group.position, hp = DEC55.hb ? DEC55.hb.getWorldPosition(_hv) : _hv.set(g.x, g.y + 1.47, g.z);
          const dx = hp.x - yaw.position.x, dz = hp.z - yaw.position.z, dy = hp.y + 0.05 - yaw.position.y;
          /* (her face held in the picture's upper part, above the window: the look aimed below it by the angle that puts it
             0.42 of the half-height above the middle at the lens of this moment, so it stays there as the lens closes;
             aimed at her face, it stood behind the question on a phone, build 131's first pictures) */
          const up = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * 0.42);
          const ty = Math.atan2(-dx, -dz), tp = Math.atan2(dy, Math.hypot(dx, dz)) - up, u = smo(c01(DEC55.t / 1.4));
          yaw.rotation.y = DEC55.y0 + wrapPI(ty - DEC55.y0) * u; pitch.rotation.x = DEC55.p0 + (tp - DEC55.p0) * u;
        }
      } else if (DEC55.on) { DEC55.on = false; if (st === 'play' && kit && kit.lens) kit.lens(null, { secs: 0.6 }); }
    }

    /* ================================================================ THE PLAY'S DRAWN THINGS (each frame, whatever the state):
       his curtains drawn as he asked, eased on wall time */
    const curt55 = { name: 'r914', k: 0, want: 0, secs: 1.6 };
    function curtTick(wdt, st) {
      if (st === 'cine') return;
      const w = Math.min(0.1, wdt || 0);
      if (curt55.k !== curt55.want) { curt55.k += Math.sign(curt55.want - curt55.k) * Math.min(Math.abs(curt55.want - curt55.k), w / curt55.secs); WORLD.curtainsAt(curt55.name, smo(curt55.k)); }
    }

    /* ================================================================ SPIRIT VISION'S STRAIN (episode 4 chapter 4's, as episode
       5's chapters carry it): his heart climbs while his sight is open and settles while it is shut, the ring on the eye red
       from 0.85; past full his nerve drains a point a second, never under 20 */
    const STRAIN = { up: 1 / 40, down: 1 / 3.0, drain: 1.0, floor: 20, warn: 0.85 };
    const strain = { heat: 0, step: -1, urge: false };
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    function strainTick(wdt) {
      if (!kit || !kit.vision) return;
      const open = visOpen();
      strain.heat = Math.max(0, Math.min(1.2, strain.heat + (open ? STRAIN.up : -STRAIN.down) * wdt));
      const step = !open ? -1 : strain.heat >= 1 ? 3 : strain.heat >= 0.75 ? 2 : strain.heat >= 0.45 ? 1 : 0;
      if (step !== strain.step) {
        if (kit.pulse) kit.pulse(step < 0 ? null : { bpm: [100, 116, 134, 156][step], secs: 2, erratic: step === 3 ? 0.35 : 0 });
        strain.step = step;
      }
      if (open && strain.heat >= 1 && getState() === 'play') {
        const v = kit.stat ? kit.stat('sanity') : null, roomLeft = (Number.isFinite(v) ? v : 100) - STRAIN.floor;
        if (roomLeft > 0) kit.award('sanity', -Math.min(roomLeft, STRAIN.drain * wdt), { minigame: true });
      }
      if (kit.visionStrain) kit.visionStrain(strain.heat > 0.002 ? Math.min(1, strain.heat) : null, { warn: STRAIN.warn });
      if (kit.visionUrge) { const want = open && strain.heat >= STRAIN.warn ? 'close' : false;
        if (want !== strain.urge) { strain.urge = want; kit.visionUrge(want); } }
    }
    function strainReset() { strain.heat = 0; strain.step = -1; strain.urge = false; if (kit && kit.visionStrain) kit.visionStrain(null); }
    function onVision(on) {}

    /* ================================================================ THE PLAY'S SOUND (the plan's 14). Every sound is named
       once in a_sounds.js (U55_SOUNDS); a sound not made yet plays nothing (SND55). The beds eased by place and beat (M8) */
    function sfx55(name, vol, pan = 0, rate = 1) { if (SND55.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, rate, pan); }
    /* THE THEVADA'S VOICE (M8, CP8.2): a line of words of no language played as his voice (his bus, the music ducked under it:
       main.js isVoice holds every line of his), never captioned; a line with no take yet passes without a sound */
    function tv55(name, vol = 1) { if (VOICED.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, 1, 0); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    /* THE BANGING'S THREE VOICES (the plan's 14: "never the same twice running"): taken in turn, each a little off in pitch */
    const BANG55 = ['u55bang', 'u55bang2', 'u55bang3'], bangAt = { i: 0 };
    /* (R48) each take's hit, in seconds from its start as encoded (sound/picks.json `hit`) */
    const BANG_HIT = [0.67, 0.07, 0.76];
    /* (R50) THE MIRROR SHAKING at a blow: hard at the hit, dying in 0.9 s; given back still once it has */
    function shakeTick() {
      if (!room.shakeAt) return;
      const s = dayClock.t - room.shakeAt;
      if (s < 0) return;
      if (s >= 0.9 || phase !== 'room') { room.shakeAt = 0; WORLD.mirrorAt('r914', 0); return; }
      const k = 1 - s / 0.9; WORLD.mirrorAt('r914', k * k, dayClock.t, -1);
    }
    /* (R48) how far the room's music and air are dipped under a blow: down over 0.3 s from its start, held to just past
       its hit, back over 1.2 s */
    function bangDuck() {
      if (!room.blowAt || phase !== 'room') return 0;
      const s = dayClock.t - room.blowAt, h = room.shakeAt ? room.shakeAt - room.blowAt : 0.7;
      const dn = Math.min(1, Math.max(0, s / 0.3)), up = Math.min(1, Math.max(0, (s - h - 0.45) / 1.2));
      return dn * (1 - up);
    }
    function bang55(vol, pan = 0) { const i = bangAt.i++ % 3; sfx55(BANG55[i], vol, pan, [1, 0.96, 1.04][(bangAt.i * 2) % 3]); }
    /* THE BEDS, MIXED BY PLACE AND BEAT (the plan's 14; THERE IS ALWAYS MUSIC, R56 of e5c3, and it is heard, R58). Each bed's
       want in play by the phase and where he stands; under a film by the film's own wants (bedsFilm: set every frame from
       its clock by its picture, c_yfilm.js; a film that asks nothing keeps what was playing); under the cards after an
       ending by the cards' (the lesson card's bed; the season's close once the episode card is up). Eased on wall time.
       (a bed's short name is never a sound's name: the assembler reads quoted names) */
    const BED_NAMES = ['ac', 'cor', 'city', 'lobby', 'street', 'taxi', 'room', 'xlow', 'xhigh', 'xheld', 'card', 'close', 'glim', 'rise', 'herb', 'zb'];
    const BED_SND = { ac: 'u55bac', cor: 'u55bcor', city: 'u55bcity', lobby: 'u55blobby', street: 'u55bstreet', taxi: 'u55btaxi',
                      room: 'u55mroom', xlow: 'u55chant', xhigh: 'u55mxhigh', xheld: 'u55mxheld', card: 'u55mcard', close: 'u55mclose', glim: 'u55glimhum',
                      rise: 'u55mrise', herb: 'u55herbreath', zb: 'u55zbreath' };   // (R33's E2 and E3: the exchange's rise, her breath, his held breath)   // (R28: the exchange's low layer is his whispered chant, never the struck drum heard as "a marching band")
    const BED_EASE = { ac: 1.0, cor: 1.0, city: 1.0, lobby: 1.0, street: 1.0, taxi: 1.0, room: 2.0, xlow: 0.6, xhigh: 0.5, xheld: 1.2, card: 2.0, close: 1.6, glim: 0.45,
                       rise: 0.6, herb: 0.8, zb: 0.7 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {}, film: null, where: 'room' };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    /* a film's wants for this frame ({ ac: 0.4, room: 1, ... }: a bed it names; every other at 0), or null to keep what plays */
    function bedsFilm(w) { BEDS.film = w; }
    const epCardUp = () => { const e = typeof document !== 'undefined' && document.getElementById('episode'); return !!e && !e.classList.contains('hide'); };
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B0 = DATA.ambience.beds; let hold = false, fast = 1;
      if (BED_ON.has(st) && phase) {
        BEDS.film = null;
        const w = BEDS.where;
        /* his room: its air conditioning, the city through the window (less once the curtains are drawn), his room's music; at
           his open door after the knock, the corridor; her room and the question as his */
        if (w === 'door') { want.cor = 0.45; want.ac = 0.25; want.room = 1; }
        else { want.ac = 0.5; want.city = phase === 'room' ? 0.32 - 0.22 * curt55.k : 0.1; want.room = 1; }
        want.glim = glimK.hum;
      } else if (st === 'cine') {
        if (BEDS.film) { Object.assign(want, BEDS.film); fast = 0.35; } else hold = true;
      } else if (st === 'result' || st === 'complete' || st === 'lost') {
        if (epCardUp()) want.close = 1; else want.card = 1;
      } else hold = true;
      const dk = st === 'play' ? bangDuck() : 0;          // (R48) the music and the air dipped under a blow, 6 dB at most
      for (const n of BED_NAMES) {
        if (!hold) BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / (BED_EASE[n] * fast)));
        const dip = dk && (n === 'room' || n === 'ac' || n === 'city') ? 1 - 0.5 * dk : 1;
        if (B0[BEDS.at[n]]) B0[BEDS.at[n]][1] = SND55.has(BED_SND[n]) ? BEDS.mix[n] * dip : 0;
      }
      /* (R33's E2) a film may raise a bed's pitch (its `_rate`: the exchange's pad and its rise, a semitone up every two rounds);
         every other moment plays each at its own (the bed's fourth value, main.js loopRate) */
      { const RT = (!hold && st === 'cine' && BEDS.film && BEDS.film._rate) || null;
        for (const n of ['xhigh', 'rise']) { const b = B0[BEDS.at[n]]; if (b) b[3] = RT && Number.isFinite(RT[n]) ? RT[n] : 1; } }
    }
    function soundReset() { for (const k of BED_NAMES) BEDS.mix[k] = 0; BEDS.film = null; BEDS.where = 'room'; bangAt.i = 0; ambReset();
      for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* THE NIGHT'S OWN SOUNDS ON THE CHAPTER CLOCK (v21.13): a door down the corridor, the ice machine, a tray, the minibar, a
       far siren, a plane, a motorbike, a train far off, one at a time from a seeded stream, panned, never while a line is
       said, only in the rooms (never while the banging is his to find, never in the question) */
    const AMB55 = { next: 20, seed: 5 };
    const AMB_LIST = ['u55doorfar', 'u55ice', 'u55tray', 'u55minibar', 'u55siren', 'u55plane', 'u55moto', 'u55trainfar', 'u55passby', 'u55dingfar'];
    function ambRnd() { AMB55.seed = (AMB55.seed * 16807) % 2147483647; return (AMB55.seed - 1) / 2147483646; }
    function ambReset() { AMB55.next = dayClock.t + 20; AMB55.seed = 5; }
    function ambTick() {
      if (!(phase === 'room' || phase === 'hers') || play.busy || (phase === 'room' && room.banging) || BEDS.where === 'door') return;
      if (dayClock.t < AMB55.next) return;
      if (lineBusy()) { AMB55.next = dayClock.t + 2; return; }
      const n = AMB_LIST[Math.floor(ambRnd() * AMB_LIST.length) % AMB_LIST.length];
      /* (R33's E3) two guests passing outside his door (her door, in her room), the lift's bell far down the corridor: heard
         from the door's side of the room; everything else from anywhere about it */
      const door = phase === 'room' ? SPOT.door914 : { x: FL9.x + RIN.x0 + 0.3, z: FL9.z + doorZ(B916) };
      if (n === 'u55passby' || n === 'u55dingfar') sfx55(n, n === 'u55passby' ? 0.5 : 0.36, panTo(door.x, door.z));
      else sfx55(n, 0.3 + 0.14 * ambRnd(), (ambRnd() * 2 - 1) * 0.7);
      AMB55.next = dayClock.t + 16 + 14 * ambRnd();
    }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2) */
    const LINE_WARM = { room: /^zv55r[1-3]$/, hers: /^(ch55h[1-3]|zv55h[12])$/, ask: /^(zv55[A-D]|zv55v\d+)$/ };
    function warm(p) {
      if (!warmSounds) return;
      const list = Object.keys(LINES).filter(n => LINE_WARM[p] && LINE_WARM[p].test(n) && VOICED.has(n));
      for (const s of U55_SOUNDS) list.push(s);
      if (list.length) warmSounds(list.filter(n => VOICED.has(n) || SND55.has(n)));
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const hotspots = [
      { id: 'rack', pos: SPOT.rack, radius: 2.2, prompt: W.hotBag, markY: 0, hits: markHit(() => SPOT.rack),
        enabled: () => phase === 'room' && !play.busy && !play.found.has('b'), onInteract() { return putBag(); } },
      { id: 'curtains', pos: SPOT.curtains, radius: 2.4, prompt: W.hotCurtains, markY: 0, hits: markHit(() => SPOT.curtains),
        enabled: () => phase === 'room' && !play.busy && play.found.has('b') && !play.found.has('c'), onInteract() { return closeCurtains(); } },
      { id: 'switch', pos: SPOT.switch, radius: 2.0, prompt: W.hotLight, markY: 0, hits: markHit(() => SPOT.switch),
        enabled: () => phase === 'room' && !play.busy && play.found.has('c') && !play.found.has('l'), onInteract() { return lightOff(); } },
      { id: 'door914', pos: SPOT.door914, radius: 2.4, prompt: W.hotDoor, markY: 0, hits: markHit(() => SPOT.door914),
        enabled: () => phase === 'room' && !play.busy && play.found.has('k'), onInteract() { return answerDoor(); } },
      { id: 'hCase', pos: SPOT.hCase, radius: 2.2, prompt: W.hotCase, markY: 0, hits: markHit(() => SPOT.hCase), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('s') && !lineBusy(), onInteract() { return lookAt('s'); } },
      { id: 'hTable', pos: SPOT.hTable, radius: 2.2, prompt: W.hotTable, markY: 0, hits: markHit(() => SPOT.hTable), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('t') && !lineBusy(), onInteract() { return lookAt('t'); } },
      { id: 'hWindow', pos: SPOT.hWindow, radius: 2.4, prompt: W.hotWindow, markY: 0, hits: markHit(() => SPOT.hWindow), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('w') && !lineBusy(), onInteract() { return lookAt('w'); } },
      /* the glimpses, seen and pressed only in Spirit Vision */
      { id: 'g1', pos: SPOT.slippers, radius: 2.6, prompt: W.hotGlimpse, markY: 0, hits: markHit(() => SPOT.slippers),
        enabled: () => phase === 'room' && !play.busy && visOpen() && play.found.has('b') && !play.found.has('1') && !lineBusy(), onInteract() { return glimpse(1); } },
      { id: 'g2', pos: SPOT.glass, radius: 2.4, prompt: W.hotGlimpse, markY: 0, hits: markHit(() => SPOT.glass), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && visOpen() && !play.found.has('2') && !lineBusy(), onInteract() { return glimpse(2); } },
      { id: 'g3', pos: SPOT.mbag, radius: 2.4, prompt: W.hotGlimpse, markY: 0, hits: markHit(() => SPOT.mbag), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && visOpen() && !play.found.has('3') && !lineBusy(), onInteract() { return glimpse(3); } }
    ];
    /* the later ground the walk test enters (v26.18): her room, as the knock's film puts him there */
    GROUNDS.push({ what: 'her room (the knock done)', enter() { setPhase('hers'); }, ready() { return phase === 'hers'; } });

    /* ================================================================ (R33, the AAA pass's C4: "the glimpses shimmer and hum to
       be found") THE GLIMPSES TO BE FOUND: while Spirit Vision is open, each glimpse there to be pressed (its place's phase,
       not yet seen, the first once his bag is down: the hotspots' own tests) shimmers over its thing (WORLD.glimmer) and hums,
       faint anywhere in its room and louder the nearer he stands (the hum is a bed, eased: BEDS' glim). The light eases in
       as his sight opens and out as it shuts or a film or a window takes the screen */
    const GLIMS = [{ c: '1', ph: 'room', need: 'b', at: () => SPOT.slippers, y: 0.12 },
                   { c: '2', ph: 'hers', need: null, at: () => SPOT.glass, y: 0.66 },
                   { c: '3', ph: 'hers', need: null, at: () => SPOT.mbag, y: 0.86 }];
    const glimK = { v: 0, hum: 0, t: 0 };
    function glimTick(wdt, st) {
      const live = st === 'play' && !play.busy && visOpen();
      glimK.v += ((live ? 1 : 0) - glimK.v) * (1 - Math.exp(-Math.max(0, wdt) / 0.35));
      glimK.t += Math.max(0, wdt);
      const list = []; let hum = 0;
      for (const g of GLIMS) {
        const there = phase === g.ph && !play.found.has(g.c) && (!g.need || play.found.has(g.need));
        const p = g.at(), k = there ? glimK.v : 0;
        list.push({ x: p.x, y: g.y, z: p.z, k });
        if (k > 0) { const d = Math.hypot(p.x - myX(), p.z - myZ()); hum = Math.max(hum, k * (0.14 + 0.5 * Math.pow(Math.max(0, Math.min(1, (4.5 - d) / 3.7)), 1.4))); }
      }
      glimK.hum = hum;
      if (WORLD.glimmer) WORLD.glimmer(glimK.v > 0.002 ? list : null, glimK.t);
    }

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    function storyTick(wdt) { strainTick(wdt); bangTick(); shakeTick(); ambTick(); }
    function fxTick(wdt, st) { flTick(wdt, st); curtTick(wdt, st); glimTick(wdt, st); decTick(wdt, st); bedsTick(wdt, st);
      WORLD.bagOn(play.found.has('b') || (phase != null && phase !== 'room')); }   // (build 7: his backpack on the rack once he has put it down)

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk test's
       later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is covered, and
       anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'room'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.press) kit.press(0, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      strainReset(); unroot();
      flRestore();
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false; DEC55.on = false; DEC55.hb = undefined;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      WORLD.rest(); curt55.k = 0; curt55.want = 0; curt55.name = 'r914';
      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0;
      worldPhase(R.p); warm(R.p); BEDS.where = R.p; ambReset();
      if (R.p === 'room') { if (R.found.includes('c')) { curt55.k = 1; curt55.want = 1; } roomBegin(R.found); }
      else if (R.p === 'hers') hersBegin(R.found);
      else askBegin();
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false; DEC55.on = false; DEC55.hb = undefined;
      recReset(); exReset();
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      curt55.k = 0; curt55.want = 0; curt55.name = 'r914';
      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0; room.next = 0;
      lookAt0('ROOM');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, held: FL.held.size,
                                    room: { banging: room.banging, blows: room.blows }, hers: { looking: hers.looking, said: hers.said } }; }
    /* ================================================================ THE FILMS' PICTURES (masters/v33.0/parts/c_yfilm.js: the
       plan's 13). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5's): every shot is HIS EYES, but for the opening's outside (the porch from across the
       drive); a shot is a track of keys (each key's eye, its aim and its lens for a phone, fp, and a desk, fd), eased between
       keys; a key marked `cut` is jumped to; a key may name what it must HOLD on this screen. His face is never in a mirror
       (the plan's 7 and 19: every mirror is seen from the side, or holds the room, never him).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks.
       THE M1 SKELETON: each film's beats in order with its lines, its places and a first camera; the direction is M7's (the
       plan's 13: every shot measured on a phone and a desktop before it ships) */
    const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };
    const PLAYFOV1 = 72;
    /* his look D's face and hands unlit at the level the light asks (chapter 5's R33 measure: night 0.55, the evening 0.7,
       dusk 0.8, day 1), wherever a film sets the light; the play's own light is PLAY's (said in FILMS.md) */
    const PHO_LEVEL1 = { ROOM: 0.6, HALL: 0.6, LOBBY: 0.7, STREET: 0.6, TAXI: 0.6, MORNING: 1 };
    function f1PhoLevel(name) { if (typeof phoLook === 'object' && phoLook && phoLook.level) phoLook.level.value = PHO_LEVEL1[name] != null ? PHO_LEVEL1[name] : 1; }
    function f1Look(name, secs = 0) { if (F1.lit !== name) { F1.lit = name; f1PhoLevel(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || HALL, secs); } }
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
      yaw.updateMatrixWorld(true);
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
        yaw.position.addScaledVector(_f1R.direction, dd); yaw.updateMatrixWorld(true);
        /* (and only where the widening HOLDS them, within the key's fmax: a lens widened to fmax that still cannot hold a point
           turned a clean single into a face cut by the edge (the keepsake's first desk shot, aimed at Grace, 44 -> 60 with his
           teacher's face still half out); such a key keeps the lens it asked for and says so once) */
        const fn = 2 * Math.atan(f1NeedTh(K)) * 180 / Math.PI;
        if (fn <= (K.fmax || 76) + 1e-6) { if (fn > out.f) out.f = fn; }
        /* (said once for each key as written: on a phone f1Shape hands a fresh copy each frame, and a note keyed on the copy
           was printed every frame of the shot, holdband on build 5) */
        else if (!f1Short.has(K0)) { f1Short.add(K0); console.warn('e5c5 film: the hold of shot "' + K.name + '" at ' + K.t.toFixed(1) + ' s needs ' + fn.toFixed(1) + ' degrees, past its fmax ' + (K.fmax || 76) + ': the lens left as asked'); }
      }
      yaw.position.copy(_f1Sv.p); yaw.rotation.y = _f1Sv.ry; pitch.rotation.x = _f1Sv.rx; camera.rotation.z = _f1Sv.rz; f1Lens(_f1Sv.f);
      yaw.updateMatrixWorld(true);
      return out;
    }
    /* the eased offset of two keys' solved eyes laid on the eye a move has reached, and the lens drawn at least as wide as
       the two keys' solved lenses eased (u the move's own share) */
    function f1Hold(A, B, u, nar) {
      if (!(A && A.hold) && !(B && B.hold)) return;
      const sA = f1Solve(A, nar), sB = B ? f1Solve(B, nar) : sA, w = B ? u : 0; F1.hold = [sA.x, sA.y, sA.z, sB.x, sB.y, sB.z, w];
      yaw.position.x += lp(sA.x, sB.x, w); yaw.position.y += lp(sA.y, sB.y, w); yaw.position.z += lp(sA.z, sB.z, w);
      const f = lp(sA.f, sB.f, w); if (f > camera.fov + 1e-3) f1Lens(f);
      yaw.updateMatrixWorld(true);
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
        if (!f1Bad.has(w)) { f1Bad.add(w); console.error('e5c5: a film\'s camera keys run backwards in time: ' + w); } }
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
      else { const ea = f1v(A.eye), eb = f1v(B.eye), ta = f1v(A.at), tb = f1v(B.at), da = [ta[0] - ea[0], ta[1] - ea[1], ta[2] - ea[2]], db = [tb[0] - eb[0], tb[1] - eb[1], tb[2] - eb[2]];
        const la = Math.hypot(da[0], da[1], da[2]) || 1, lb = Math.hypot(db[0], db[1], db[2]) || 1, ua = da.map(q => q / la), ub = db.map(q => q / lb);
        const cs = Math.max(-1, Math.min(1, ua[0] * ub[0] + ua[1] * ub[1] + ua[2] * ub[2])), th = Math.acos(cs), L = la + (lb - la) * u;
        let w0 = 1 - u, w1 = u; if (th > 1e-3) { const sn = Math.sin(th) || 1e-6; w0 = Math.sin((1 - u) * th) / sn; w1 = Math.sin(u * th) / sn; }
        const dd = [ua[0] * w0 + ub[0] * w1, ua[1] * w0 + ub[1] * w1, ua[2] * w0 + ub[2] * w1], dl = Math.hypot(dd[0], dd[1], dd[2]) || 1;
        f1Aim(pe, [pe[0] + dd[0] / dl * L, pe[1] + dd[1] / dl * L, pe[2] + dd[2] / dl * L], lp(A.roll || 0, B.roll || 0, u)); }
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

    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 62, fd: 52, cut: true }, o);
    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    /* ================================================================ HER HANDS ON HER LEGS (R21 of this chapter, 20 Dec 2026: his
       three pictures of her borrowed seated takes, the forearms sunk to the wrist in her thighs and her fingers coming out at
       her knees, ringed). The formula that ended this in episode 5 chapter 3 (his R38 to R40 there, c_yfilm.js of masters/
       v31.0, copied whole): after the take has posed her seated, each arm is raised from the shoulder and the elbow (a
       two-bone solve, the elbow kept in its own bend's plane) just enough that no point of the hand or forearm lies inside
       her legs, 8 mm clear; the hand, the wrist and the fingers as the take made them. Read once a take on her posed skin at
       the moments it plays (SLIFT.at), laid after every pose and taken off before the next. Her two seated takes only */
    /* (8 mm clear; read at eight moments of the still stretch: at five, one of Lily's arms still lay 1.4 cm in a thigh at a
       moment between them, build 27's first measure) */
    /* (her takes' moments: Chair_Sit_Idle_M only in its calm stretch, SEAT55.seatWin; Sit_and_Doze_Off played whole, so read
       across all of it, its nods and its jerks awake included) */
    const SLIFT = { gap: 0.008, max: 0.16, near: 0.06, umax: { Chair_Sit_Idle_M: 0.58, Sit_and_Doze_Off: 0.45 }, at: { Sit_Rest: [0, 0.75, 1.5, 2.25, 3, 3.75, 4.5, 5.25, 5.9], Chair_Sit_Idle_M: [9.45, 9.6, 9.75, 9.9, 10.05, 10.2, 10.35, 10.5, 10.55],
      Sit_and_Doze_Off: [4.0, 4.4, 4.8, 5.2, 5.6, 6.0, 6.4, 6.8, 7.2] } };
    const _slf = { a: new THREE.Vector3(), e: new THREE.Vector3(), h: new THREE.Vector3(), t: new THREE.Vector3(), n: new THREE.Vector3(),
                  u: new THREE.Vector3(), v: new THREE.Vector3(), e2: new THREE.Vector3(), d1: new THREE.Vector3(), d2: new THREE.Vector3(),
                  q: new THREE.Quaternion(), pq: new THREE.Quaternion(), bq: new THREE.Quaternion(), p: new THREE.Vector3() };
    function slBone(P, nm) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; }
    /* the lift each arm needs, read once a person on the posed skin (null where the person has no arms or no skin) */
    function seatLiftOf(P, rest) {
      if (!SLIFT.at[rest]) return null;
      P.sliftBy = P.sliftBy || {};
      const full = !!(P.lv && P.lv[0] && P.lv[0].length), had = P.sliftBy[rest];
      if (had !== undefined && (had === null || had.full === full)) return had;
      P.sliftBy[rest] = null;
      const R0 = {};
      for (const sd of ['Left', 'Right']) { const up = slBone(P, sd + 'Arm'), fo = slBone(P, sd + 'ForeArm'), hd = slBone(P, sd + 'Hand');
        if (!up || !fo || !hd || fo.parent !== up) return null;
        R0[sd] = { up, fo, hd, ul: slBone(P, sd + 'UpLeg'), kn: slBone(P, sd + 'Leg') }; }
      /* (R21: read on every skin she has, her near body and her full one: drawn close, the full body's trousers stand wider than
         the near one's, and a lift read on the near alone left her forearms in them, build 123's first pictures) */
      const meshes = [].concat((P.lv && P.lv[1]) || [], (P.lv && P.lv[0]) || []).filter(q => q && q.isSkinnedMesh && q.skeleton);
      if (!meshes.length) return null;
      /* (R21: a lift for EACH skin, laid by the one drawn: read as one, the lift the near body needed held the full body's
         hands a few centimetres over its legs, and the full body's held the near one's) */
      const SL = { byLv: {}, full };
      for (const m of meshes) {
      const lvl = (P.lv && P.lv[0] && P.lv[0].includes(m)) ? 0 : 1;
      const R = SL.byLv[lvl] = {};
      for (const sd in R0) R[sd] = { up: R0[sd].up, fo: R0[sd].fo, hd: R0[sd].hd, ul: R0[sd].ul, kn: R0[sd].kn, qUp: new THREE.Quaternion(), qFo: new THREE.Quaternion(), L: 0, Le: 0, on: false };
      P.sliftLevel = lvl;
      const g = m.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = m.skeleton.bones, n = pos.count;
      /* each vertex by the bone that carries most of it: the arms' (forearm and hand, each side) and the legs' (both thighs) */
      const ARMV = { Left: [], Right: [] }, HANDV = { Left: [], Right: [] }, UPV = { Left: [], Right: [] }, LEG = [], isLeg = new Uint8Array(n);
      for (let i = 0; i < n; i++) { let best = -1, bw = -1; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
        const nm = bones[best] ? bones[best].name : '';
        /* (the thighs, and the knees and shins: build 26's measure found the hands in both) */
        if (/(Left|Right)(UpLeg|Leg)$/.test(nm)) { LEG.push(i); isLeg[i] = 1; }
        else if (/LeftForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Left.push(i); }
        else if (/RightForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Right.push(i); }
        else if (/LeftHand$/.test(nm)) { if (i % 2 === 0) HANDV.Left.push(i); }
        else if (/RightHand$/.test(nm)) { if (i % 2 === 0) HANDV.Right.push(i); }
        else if (/LeftArm$/.test(nm)) { if (i % 2 === 0) UPV.Left.push(i); }
        else if (/RightArm$/.test(nm)) { if (i % 2 === 0) UPV.Right.push(i); } }
      if (!LEG.length) continue;
      /* the legs' own triangles, for their posed normals */
      const ix = g.index ? g.index.array : null, tri = ix ? ix.length / 3 : n / 3, LT = [];
      for (let t = 0; t < tri; t++) { const a = ix ? ix[t * 3] : t * 3, b = ix ? ix[t * 3 + 1] : t * 3 + 1, c = ix ? ix[t * 3 + 2] : t * 3 + 2; if (isLeg[a] && isLeg[b] && isLeg[c]) LT.push(a, b, c); }
      const at = new Float32Array(n * 3), nrm = new Float32Array(n * 3), p = _slf.p;
      /* (R21, build 123's pictures: a point read deep along a sloped normal, at a knee's front, was lifted by twice its depth and
         her hands hung in the air over her knees. A point inside the leg is lifted to THE TOP OF THE LEG OVER IT: the highest
         of the leg's own points facing up within 2.5 cm of it across, a little above it at most 20 cm; the normal's depth
         only where the leg has no top over it) */
      const slTop = (q, cx, cy, cz, H, ck, fall) => { let top = -1e9;
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 4; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
          for (const j of cell) { if (nrm[j * 3 + 1] < 0.3) continue; const dx = at[j * 3] - q.x, dz = at[j * 3 + 2] - q.z, dy = at[j * 3 + 1] - q.y;
            if (dx * dx + dz * dz < 0.025 * 0.025 && dy > -0.01 && dy < 0.2 && at[j * 3 + 1] > top) top = at[j * 3 + 1]; } }
        return top > -1e9 ? Math.max(0, top - q.y) : fall; };
      const put3 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld); at[i * 3] = p.x; at[i * 3 + 1] = p.y; at[i * 3 + 2] = p.z; };
      for (const ts of SLIFT.at[rest]) {
        pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
        for (const i of LEG) put3(i);
        for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
        for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
          const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
          const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
        for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
        /* (the legs' points in cells of SLIFT.near, so each arm point asks only the 27 cells round it) */
        const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
        for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
        /* how far a point must rise to leave the legs (0 where it is outside them) */
        const sinkAt = (q) => {
          let best = -1, bd = SLIFT.near * SLIFT.near; const p = q;
          const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
          for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
            for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
          if (best < 0) return 0;
          const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
          if (!(depth > 0)) return 0;
          return slTop(p, cx, cy, cz, H, ck, depth / Math.max(0.5, nrm[best * 3 + 1])); };
        const vtx = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld); return p; };
        for (const sd of ['Left', 'Right']) { const r = R[sd];
          /* (R21) where the take lays the hand over the knee, it is first moved BACK ALONG THE THIGH to the middle of it, where a
             resting hand lies and the leg's top is flat (slShift): over a knee's curve a hand can only sink or hang in the air */
          const sh = slShift(r, SLIFT.umax[rest] || 0.58);
          /* the hand: lifted by its own deepest point, so it rests ON the leg (build 27's first cut lifted it by the forearm's,
             and the hands hovered over the laps) */
          let Lh = 0; for (const i of HANDV[sd]) { vtx(i); if (sh) p.add(sh); Lh = Math.max(Lh, sinkAt(p)); }
          Lh = Lh > 0.002 ? Lh + SLIFT.gap : 0;
          /* the forearm: each point rises by its share of the hand's lift and the elbow's (its place from the elbow, u); the
             elbow is raised by what the deepest point still lacks */
          r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h); _slf.d1.subVectors(_slf.h, _slf.e); const fl2 = _slf.d1.lengthSq() || 1;
          let Le = 0; for (const i of ARMV[sd]) { vtx(i);
            const u = Math.max(0, Math.min(1, _slf.d2.subVectors(p, _slf.e).dot(_slf.d1) / fl2));
            if (sh) p.addScaledVector(sh, u);
            const dz = sinkAt(p); if (!(dz > 0)) continue;
            if (u < 0.92) Le = Math.max(Le, (dz + SLIFT.gap - Lh * u) / (1 - u)); }
          r.L = Math.max(r.L, Math.min(SLIFT.max, Lh)); r.Le = Math.max(r.Le, Math.min(SLIFT.max, Le)); } }
      P.sliftBy[rest] = SL;
      /* THE LIFT CHECKED ON ITS OWN RESULT (build 27's first measure: with the hand lifted, one of Lily's elbows came to rest
         1.3 cm in her thigh, the solve having moved it): at every moment again, the lift laid, every point of the hand, the
         forearm and the elbow's half of the upper arm read against the legs; what still lies in raises the hand (a hand's
         point) or the elbow (an arm's point, by the share of the elbow's rise it gets), up to four times */
      for (let round = 0; round < 4; round++) { let more = false;
        for (const ts of SLIFT.at[rest]) {
          pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const i of LEG) put3(i);
          for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
          for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
            const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
            const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
            const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
          for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
          const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
          for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
          const sink2 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld);
            let best = -1, bd = C * C;
            const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
            for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
              for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
            if (best < 0) return 0;
            const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
            if (!(depth > 0)) return 0;
            return slTop(p, cx, cy, cz, H, ck, depth / Math.max(0.5, nrm[best * 3 + 1])); };
          seatLift(P, rest); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const sd of ['Left', 'Right']) { const r = R[sd];
            let dh = 0; for (const i of HANDV[sd]) dh = Math.max(dh, sink2(i));
            r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); _slf.d1.subVectors(_slf.e, _slf.a); const ul2 = _slf.d1.lengthSq() || 1;
            let de = 0;
            for (const i of ARMV[sd]) { const dz = sink2(i); if (dz > 0.002) de = Math.max(de, dz / 0.7); }
            for (const i of UPV[sd]) { const dz = sink2(i); if (!(dz > 0.002)) continue; const w = _slf.d2.subVectors(p, _slf.a).dot(_slf.d1) / ul2; if (w > 0.45) de = Math.max(de, dz / Math.max(0.45, Math.min(1, w))); }
            if (dh > 0.002) { r.L = Math.min(SLIFT.max, r.L + dh + 0.002); more = true; }
            if (de > 0) { r.Le = Math.min(SLIFT.max, r.Le + de + 0.002); more = true; } }
          seatLiftOff(P); }
        if (!more) break; }
      }
      P.sliftLevel = null;
      return SL;
    }
    /* (R21) how far back along the thigh a hand must go to rest on its middle: the hand's place along the thigh from the hip
       (0) to the knee (1); past `umax` (the take's own, SLIFT.umax: 0.58 for the chair sit, whose hands rest on the thigh's
       top there; 0.45 for the doze, bent forward, whose hands at 0.58 still hung over her knees) it is moved back by the difference, along the thigh's own line (null where it
       lies short of that, or the body has no thigh bones) */
    const _slsh = new THREE.Vector3(), _slhp = new THREE.Vector3(), _slkn = new THREE.Vector3(), _slhd = new THREE.Vector3();
    function slShift(r, umax) {
      if (!r.ul || !r.kn) return null;
      r.ul.getWorldPosition(_slhp); r.kn.getWorldPosition(_slkn); r.hd.getWorldPosition(_slhd);
      _slsh.subVectors(_slkn, _slhp); const l2 = _slsh.lengthSq(); if (!(l2 > 1e-6)) return null;
      const u = _slhd.sub(_slhp).dot(_slsh) / l2; if (!(u > umax)) return null;
      return _slsh.multiplyScalar(-(u - umax));
    }
    /* turn a bone by a rotation given in the world (its parent's frame read from the scene) */
    function slTurn(b, q) { b.parent.getWorldQuaternion(_slf.pq); b.getWorldQuaternion(_slf.bq); _slf.bq.premultiply(q); b.quaternion.copy(_slf.pq.invert().multiply(_slf.bq)); b.updateWorldMatrix(false, true); }
    function seatLift(P, rest) {
      const S = seatLiftOf(P, rest); if (!S) return;
      /* (the drawn skin's own lift: the full body within its distance, else the near body's) */
      const R = S.byLv[P.sliftLevel != null ? P.sliftLevel : (P.lvNow === 0 ? 0 : 1)] || S.byLv[1] || S.byLv[0]; if (!R) return;
      P.sliftOn = R;
      const um = SLIFT.umax[rest] || 0.58;
      for (const sd in R) { const r = R[sd]; if (!(r.L > 0) && !(r.Le > 0) && !slShift(r, um)) continue;
        r.up.updateWorldMatrix(true, true);
        r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        const A = _slf.e.distanceTo(_slf.a), B = _slf.h.distanceTo(_slf.e);
        _slf.t.copy(_slf.h); { const sh = slShift(r, um); if (sh) _slf.t.add(sh); } _slf.t.y += r.L;
        _slf.d1.subVectors(_slf.e, _slf.a);
        let d = _slf.t.distanceTo(_slf.a); d = Math.min(d, (A + B) * 0.999); d = Math.max(d, Math.abs(A - B) * 1.001);
        _slf.u.subVectors(_slf.t, _slf.a).normalize();
        const cA = (A * A + d * d - B * B) / (2 * A * d), sA = Math.sqrt(Math.max(0, 1 - cA * cA));
        /* (the elbow toward where it stood, raised by its own lift: of the circle the two lengths allow, the point nearest it) */
        _slf.n.copy(_slf.e); _slf.n.y += r.Le; _slf.v.subVectors(_slf.n, _slf.a); _slf.v.addScaledVector(_slf.u, -_slf.v.dot(_slf.u));
        if (_slf.v.lengthSq() < 1e-10) continue; _slf.v.normalize();
        _slf.e2.copy(_slf.a).addScaledVector(_slf.u, A * cA).addScaledVector(_slf.v, A * sA);
        r.qUp.copy(r.up.quaternion); r.qFo.copy(r.fo.quaternion); r.on = true;
        _slf.q.setFromUnitVectors(_slf.d1.normalize(), _slf.d2.subVectors(_slf.e2, _slf.a).normalize()); slTurn(r.up, _slf.q);
        r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        _slf.q.setFromUnitVectors(_slf.d1.subVectors(_slf.h, _slf.e).normalize(), _slf.d2.subVectors(_slf.t, _slf.e).normalize()); slTurn(r.fo, _slf.q); }
    }
    /* (taken off before the next pose, so a take's own values are what the mixer reads, and nothing stacks) */
    function seatLiftOff(P) {
      const S = P && P.sliftOn; if (!S) return;
      P.sliftOn = null;
      for (const sd in S) { const r = S[sd]; if (!r.on) continue; r.fo.quaternion.copy(r.qFo); r.up.quaternion.copy(r.qUp); r.on = false; }
      if (P.group) P.group.updateWorldMatrix(true, true);
    }

    /* (the lift laid on a seated take after its pose; read the first time a take is asked for, then the take posed again at
       this moment, since the reading poses her at each of its own) */
    function seatLiftAt(P, T, t) {
      if (!P || !P.ready || !SLIFT.at[T]) return;
      const S0 = P.sliftBy && P.sliftBy[T], full = !!(P.lv && P.lv[0] && P.lv[0].length);
      if (S0 === undefined || (S0 && S0.full !== full)) { seatLiftOf(P, T); seatLiftOff(P); pose(P, T, t, true); }
      P.group.updateWorldMatrix(true, true); seatLift(P, T);
    }
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment */
    function standF(P, x, z, ry, t, take, y = 0) {
      if (!P) return;
      seatLiftOff(P);
      P.hidden = false; put(P, x, z, ry, y); if (P.ready) P.group.visible = true;
      const T = take || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) { pose(P, T, t, true); seatLiftAt(P, T, t); }
    }
    function hideF(P) { if (P) { seatLiftOff(P); P.hidden = true; P.group.visible = false; } }
    /* (M7) A PERSON SEATED IN THE TAXI'S CABIN (the opening's back seat): their own rest take, stood where the cabin's frame
       puts them (`pl`, the cabin's own [x, head's height, z]) and lowered until their head bone is at the height the cabin
       gives: a seated body from a standing take, everything below the seat's back and the door's belt line inside the car's
       own seat and floor and never in a shot; facing the car's way; `look` a world point their head turns to (lookNow) */
    const _seV = new THREE.Vector3();
    /* (R12: `take` a seated take of the person's own where they have one, laid `fwd` metres along the way they face; a
       standing take lowered into the seat put her legs through the seat in front: the measure, e5c5clips.mjs) */
    function seatF(P, pl, t, look, reach = 0.75, take = null, fwd = 0) {
      if (!P) return;
      seatLiftOff(P);
      const ry = Math.PI / 2 - WORLD.CAB.th, w = WORLD.cabWorld([pl[0], 0, pl[2]]), wx = w.x + Math.sin(ry) * fwd, wz = w.z + Math.cos(ry) * fwd;
      P.hidden = false; put(P, wx, wz, ry, 0); if (P.ready) P.group.visible = true;
      const T0 = (take && P.acts && P.acts[take]) ? take : ((P.rest && P.rest.take) || 'Idle_3'); if (P.acts && P.acts[T0]) pose(P, T0, t, true);
      if (P.ready && P.head) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_seV);
        const hy = WORLD.cabWorld(pl).y; P.group.position.y += hy - _seV.y; P.group.updateWorldMatrix(true, true); }
      seatLiftAt(P, T0, t);
      if (look) lookNow(P, look, 1, reach, 0);
    }
    /* (R12) THE SEATS' OWN NUMBERS, measured: `cabF` how far along the way she faces her seated take (Sit_Cab) sits in the
       cab's back seat (tools/probes/e5c5cab.mjs: 0 crossings with the seat at 0.3 m, 300 to 7,400 nearer); `dozeDy` up and
       `dozeDf` along the way the armchair faces for her sleeping take, Sleep_Chair, solved by contact (tools/probes/e5c5seat.mjs
       SOLVE: her bottom on the low chair's cushion, her back on its back, her feet on the floor); `dozeLook` where her
       sleeping head would be laid by the neck (forward, to her left, up, a reach): null, the take's own bowed head */
    /* (R14 to R17) `seatWin` [from, span, period]: her seated take (Chair_Sit_Idle_M, borrowed: c_cast.js TAKES) played only
       in its calm upright stretch, eased there and back like a breath (from 1.5 s to 8.5 s of it her right hand goes to her
       chin and her head goes down onto it: measured on her rig, scratch takemeas) */
    /* (R14, build 122, tools/probes/e5c5cab.mjs over the cab's three moments 3, 5 and 6.8 s: her borrowed seat take sits clean
       in the back seat 0.1 m along the way she faces, 0 crossings; 572 at 0, 2,669 at 0.2, 8,131 at the old 0.3) */
    /* (R14, build 122: her borrowed doze in 1203's low armchair, tools/probes/e5c5seat.mjs over -0.06 to 0.12 m along and -0.04 to
       0.08 up: at 0 and 0 her bottom on the cushion and her feet on the floor (lowest point 3 mm under it); higher lifts her
       feet off it. Her shins meet the chair's low front from 0.15 to 0.41 m at every place tried, under the seat and seen
       from no lens of either film: glimpse 2 and C's after look at her from behind her chair, photographed on a phone and a
       desktop) */
    /* (R21) `dozeWin` the doze's steady stretch, its head bowed and its hands still (4.0 to 7.2 s, measured on her rig: the hands
       within 1 cm through it), eased there and back as the seat's is: its nods and its jerks awake moved her hands up to 3 cm,
       and a lift read over all of them held her hands in the air at its quiet moments */
    /* (R22 to R24) her doze tucks her heels back under her thighs, and 1203's low armchair has a closed front: sat at 0 her
       shins went into that front (his ringed pictures). At 0.3 m her bottom was past the cushion's edge, in the air (R24: "Move
       her back by just a little bit so she doesn't clip nor float"). `dozeDf` 0.27 m along the way she faces, measured at 4.0,
       5.6 and 7.2 s of the take (tools/probes/e5c5seat.mjs, her bottom read behind her hip joint): 0 crossings of the chair
       from 0.27 (66 to 122 at 0.26); her bottom over the cushion's front roll from end to end, its lowest point 2 to 3 mm over
       it (at 0.3 only 3 to 10 % of it had the cushion under it); her feet on the floor (lowest point 3 mm under it).
       Photographed from the front, beside and three quarters (tools/probes/e5c5lift.mjs) and through both films' lenses */
    /* (R38, 21 Dec 2026) her sleep in the lobby's chair, made a third shallower (b_world.js): 17 cm further into it than build
       136 sat her, 1.2 cm into its cushion */
    const SEAT55 = { cabF: 0.1, dozeDy: -0.012, dozeDf: 0.10, dozeLook: null, seatWin: [9.45, 1.1, 6.0], dozeWin: [4.0, 3.2, 10.0] };
    const seatT = (t) => { const W = SEAT55.seatWin; return W ? W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / W[2])) : t; };
    const dozeT = (t) => { const W = SEAT55.dozeWin; return W ? W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / W[2])) : t; };
    /* (R12) HER ASLEEP IN AN ARMCHAIR (glimpse 2; ending C's after): her own sleeping take (TAKES.cheryl.doze), seated by
       contact; her eyes are painted open (a generated body has no lids to close) and her hands rest on her stomach, fingers
       apart, so the shots that look at her stand behind her chair: her bowed head and hair, never her face or her hands
       (R17) */
    function dozeF(C, ry, t) {
      const df = SEAT55.dozeDf, P = cast.cheryl;
      standF(P, C[0] + Math.sin(ry) * df, C[2] + Math.cos(ry) * df, ry, dozeT(t), TAKES.cheryl.doze, SEAT55.dozeDy);
      const L = SEAT55.dozeLook;
      if (L && P && P.ready && P.head) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_seV);
        const s = Math.sin(ry), c = Math.cos(ry);
        lookNow(P, [_seV.x + s * L[0] + c * L[1], _seV.y + L[2], _seV.z + c * L[0] - s * L[1]], 1, L[3], 0); }
    }
    /* (R37, 21 Dec 2026: strictly platonic) HER ASLEEP IN THE LOBBY'S ARMCHAIR, SEEN FROM BEHIND IT: the lens where 1203's shot of
       her asleep stood in its chair's own frame (found from 29 places, R12, so her bowed head and hair show and her painted-open
       eyes and her hands do not): 0.58 m behind the chair's middle and 0.13 m to its own right, at 1.7 m, looking down at its
       seat; easing to 0.56 and 0.12 at 1.68 over the shot. The lobby's chair (b_world.js LOBCHAIR) */
    function chairShot(name, t0, t1, o = {}) {
      const L = WORLD.LOBCHAIR, C = L.at, f = [Math.sin(L.ry), Math.cos(L.ry)], xl = [Math.cos(L.ry), -Math.sin(L.ry)];
      const eye = (b, s, y) => [C[0] + f[0] * b + xl[0] * s, y, C[2] + f[1] * b + xl[1] * s];
      return [keyAt(t0, name, eye(-0.578, 0.127, 1.7), [C[0], 0.85, C[2]], Object.assign({ cut: true, fp: 50, fd: 40 }, o)),
              keyAt(t1, name, eye(-0.56, 0.119, 1.68), [C[0], 0.85, C[2]], { fp: 47, fd: 38 })];
    }
    /* (R33, 21 Dec 2026: the AAA pass's F3, "She looks him in the eye on every line she says to him") HER EYES ON HIS: through
       each line she says to him in a film (`lines`: [name, start, target] with the start on the film's clock and the line's
       length its SECS), her head eased onto his eyes from 0.35 s before she speaks to 0.6 s after it, and back to her take's
       own; every shot of this chapter is his eyes (v24.56), so his eyes are the lens. A line to someone else names its own
       `target` (a function giving a world point: the lobby's clerk). The look is a neck's (lookNow, natLook: the turn shared
       with the neck, never past a neck's range: 0.8 rad, 46 degrees, to either side). A pure function of the film's clock,
       laid AFTER the shot is solved (a film's `post`), so the lens it looks at is this frame's, never the frame before a cut.
       Never in the taxi (R15: her head there is her take's own; she says nothing in it now). `base` a look the picture lays
       there already (A's corridor, where her take turns her head well away: `baseReach` 1.1), kept where it is the stronger,
       one reach throughout so nothing jumps as a line comes and goes. Undone by her next pose (armsBack, lookBack) */
    function herEyes(t, lines, base = 0, baseReach = 0.8) {
      const P = cast.cheryl; if (!P || !P.ready || P.hidden || !P.group.visible || !P.head) return;
      let k = 0, at = 'lens';
      for (const L of lines) { const st = L[1]; if (!Number.isFinite(st)) continue; const len = L[3] != null ? L[3] : (SECS[L[0]] || 2.5);
        const w = smo(c01((t - st + 0.35) / 0.45)) * (1 - smo(c01((t - st - len - 0.1) / 0.6)));
        if (w > k) { k = w; at = L[2] ? L[2]() : 'lens'; } }
      const reach = base > 1e-3 ? Math.max(0.8, baseReach) : 0.8;
      if (base >= k && base > 1e-3) lookNow(P, 'lens', base, reach, 0.03);
      else if (k > 1e-3 && at) lookNow(P, at, k, reach, 0.03);
    }
    /* (M7) HER PHONE'S LIGHT ON HER FACE (the back seat): a cool light from her lap, laid by her own materials' shader on
       what faces it and by her own paint's colour, so her dark hair stays dark (build 42 added a flat cool emissive to all
       of her and turned her hair blue): painted, never a light (v15.1). Each material's program is built once, the first
       time it is asked for (the opening's black); `k` 0 lays nothing. `dirW` the way from her face to the light.
       (build 45, a desktop's close shot: a white line ran along her hairline and pale patches lay under her eyes and on
       her ears' rims; with the light laid off they went, measured by the same picture: the hair's lower edge faces the
       phone and its border texels are her skin's. So the light is laid only on her face UNDER her eyes, `yCut` the world
       height it fades out over, 3 cm: a phone held low lights the chin, the lips and under the nose) */
    const PHL = { c: { value: new THREE.Color(0, 0, 0) }, d: { value: new THREE.Vector3(0, -1, 0) }, y: { value: -1e4 } };
    const phoneHook = function (sh) {
      sh.uniforms.uPhC = PHL.c; sh.uniforms.uPhD = PHL.d; sh.uniforms.uPhY = PHL.y;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vPhY;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvPhY = (modelMatrix * vec4(transformed, 1.0)).y;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uPhC;\nuniform vec3 uPhD;\nuniform float uPhY;\nvarying float vPhY;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nPh = inverseTransformDirection(normal, viewMatrix); totalEmissiveRadiance += uPhC * diffuseColor.rgb * max(dot(nPh, uPhD), 0.0) * smoothstep(uPhY + 0.03, uPhY, vPhY); }');
    };
    function phoneLight(P, k, dirW, yCut, rgb) {
      if (!P || !P.group) return;
      P.group.traverse(o => { if (!o.isMesh || !o.material) return; for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
        if (!m.isMeshStandardMaterial || m.userData.phHook) continue;
        const prev = m.onBeforeCompile, pk = prev ? String(prev) : '';
        m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); phoneHook.call(this, sh); };
        m.customProgramCacheKey = () => 'phoneLight:' + pk;
        m.userData.phHook = true; m.needsUpdate = true; } });
      if (rgb) PHL.c.value.setRGB(rgb[0] * k, rgb[1] * k, rgb[2] * k); else PHL.c.value.setRGB(0.5 * k, 0.72 * k, 1.05 * k); if (dirW) PHL.d.value.copy(dirW).normalize();
      PHL.y.value = yCut != null ? yCut : -1e4;
    }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* `post`, laid on the lens AFTER the track has written it (a shake, a function of the clock like everything else);
       `onEnd`, what the film gives back as it ends */
    /* ================================================================ THE CAMERA'S LIFE (R32 and R33, 21 Dec 2026: the AAA pass's B1
       and B2; docs/research/V33.0-UNTILDAWN.md §2: every scene composed, a lens that is never a dead hold). Laid on every film
       after its shot is solved, a pure function of the film's clock (v6.4: a seek, a skip and a slow phone land on the same
       picture): a held shot (its two keys' eye and aim the same) pushes in a little over its length (HOLDPUSH of the way to
       what it looks at); the lens breathes, a slow drift of its turn, tilt and roll far smaller than a hand would make,
       stronger where the film is frightening (LIFE, by film); and the lens is focused on what the shot looks at, the room
       behind softened by how near that is (the engine's ninety-fifth seam, kit.focus; a key's `focus: false` keeps a shot
       sharp throughout), never on a wide shot. Taken back by the next frame's shot, which writes the lens whole */
    /* (R40, 21 Dec 2026: "some scenes have way overdone blur and depth of field, like the hotel room corridor, and the lift
       inside the lift, etc, it should be tastefully done, not blanket blurring like this". The lens was the same on every
       shot, a point a whole 1/metre off the focus softened to 8 pixels at an 800-pixel-tall screen: in a corridor or a lift,
       where every wall is a step or two from the lens, everything but the one point looked at went soft. Now the focus is a
       close shot's: its whole strength only where the shot looks at something within FOCUSNEAR metres, none past FOCUSFAR
       (a wide shot, a corridor looked down, the street, all sharp), a gentler lens (2^FOCUSLENS, 3.5 pixels at the most),
       and a deeper sharp band (FOCUSBAND: a face, its shoulders and what stands just round it)) */
    const HOLDPUSH = 0.04, FOCUSLENS = 1.8, FOCUSNEAR = 1.5, FOCUSFAR = 3.0, FOCUSBAND = [0.15, 0.1];
    const LIFE = { open: 0.45, knock: 0.85, knockB: 0.85, mirror: 1.0, mirrorB: 1.0, glimpse1: 0.7, glimpse2: 0.7, glimpse3: 0.7,
                   endA: 0.8, endB: 0.8, endC: 0.9, endD: 0.9 };
    const _flE = new THREE.Vector3(), _flA = new THREE.Vector3();
    const lifeN = (t, a, b, c) => 0.5 * Math.sin(t * a + 1.3) + 0.3 * Math.sin(t * b + 4.1) + 0.2 * Math.sin(t * c + 2.2);
    function filmLife(name, t, keys) {
      let i = 0; while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
      const A = keys[i], B = keys[i + 1];
      let at = null;
      if (A && A.at) { at = f1v(A.at); if (B && !B.cut && B.at) { const bt = f1v(B.at), u = c01((t - A.t) / Math.max(1e-3, B.t - A.t)); at = lp3(at, bt, smo(u)); } }
      /* the hold's push */
      if (A && B && !B.cut && A.at && B.at && A.eye && B.eye && A.yaw == null && B.yaw == null) {
        const ea = f1v(A.eye), eb = f1v(B.eye), ta = f1v(A.at), tb = f1v(B.at);
        if (Math.hypot(ea[0] - eb[0], ea[1] - eb[1], ea[2] - eb[2]) < 0.01 && Math.hypot(ta[0] - tb[0], ta[1] - tb[1], ta[2] - tb[2]) < 0.01) {
          const u = smo(c01((t - A.t) / Math.max(1e-3, B.t - A.t))), k = HOLDPUSH * u * (A.push != null ? A.push : 1);
          yaw.position.set(yaw.position.x + (ta[0] - yaw.position.x) * k, yaw.position.y + (ta[1] - yaw.position.y) * k, yaw.position.z + (ta[2] - yaw.position.z) * k);
        }
      }
      /* the lens breathing */
      const L = LIFE[name] != null ? LIFE[name] : 0.6;
      yaw.rotation.y += 0.0032 * L * lifeN(t, 0.41, 0.93, 1.71);
      pitch.rotation.x += 0.0026 * L * lifeN(t + 7.3, 0.37, 0.81, 1.53);
      camera.rotation.z += 0.0016 * L * lifeN(t + 3.1, 0.29, 0.67, 1.27);
      /* the focus, on what the shot looks at */
      if (kit && kit.focus) {
        const f = A ? A.focus : undefined;
        if (f === false || !at) kit.focus(null, { secs: 0 });
        else {
          camera.getWorldPosition(_flE); _flA.set(at[0], at[1], at[2]);
          /* (a focus pulled, never snapped: coming from a key held sharp it comes in over 0.6 s; going to one, it goes over the
             last 0.6 s before it, unless a cut stands between) */
          const P0 = i > 0 ? keys[i - 1] : null;
          let pull = P0 && P0.focus === false && !A.cut ? smo(c01((t - A.t) / 0.6)) : 1;
          if (B && B.focus === false && !B.cut) pull *= 1 - smo(c01((t - (B.t - 0.6)) / 0.6));
          /* (R36, 21 Dec 2026: "The depth of field blur effect is abit too unnatural, it should be more natural and distance based
             like a real AAA game". It was a step: sharp to half a metre behind the focus, then the whole room at the same blur,
             which the focus's distance then cut down by hand. Now ONE LENS for every shot: a point a whole 1/metre off the focus
             softens to 2^FOCUSLENS pixels at an 800-pixel-tall screen, and the engine's thin-lens circle does the rest by
             distance (the room behind her a little soft at a step, more at ten; what is nearer than the focus soft too; a far
             focus softens the far room less, as a real lens does); the sharp band a face and its shoulders deep; the pull eases
             the blur's size in pixels, never in its log) */
          const d = _flE.distanceTo(_flA), near = 1 - smo(c01((d - FOCUSNEAR) / Math.max(0.01, FOCUSFAR - FOCUSNEAR)));
          const px = pull * near * Math.pow(2, f && f.blur != null ? f.blur : FOCUSLENS);
          if (px < 0.75) kit.focus(null, { secs: 0 });
          else kit.focus({ at, range: f && f.range != null ? f.range : FOCUSBAND[0] + FOCUSBAND[1] * d, blur: Math.log2(px) }, { secs: 0 });
        }
      }
    }
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); },
        frame(t) {
          /* (an ending's knock aside is laid on the lens's own turn after the shot; taken off before the shot is solved, or the
             hold measured the knocked view and threw its lens 4.6 degrees as she shook him in C, filmpace LENS=1) */
          camera.rotation.y = 0;
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(typeof lk === 'function' ? lk(t) : lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          /* (the shot's own segment, for a measure: the last key at or before t that is a cut. Two moments in different
             segments are either side of a cut, however near their eyes stand: filmpace read the knock's cut of 0.87 m as a
             glide and its lens change as a jump) */
          let seg = 0; for (let j = 0; j < keys.length; j++) if (keys[j].t <= t && keys[j].cut) seg = j;
          F1.seg = seg;
          filmLife(name, t, keys);
          if (post) post(t);
          f1Levels();
        },
        /* (the lens's own turn, which only an ending's knock aside writes, given back however the film ends: a skip in the
           middle of a knock leaves no frame after it to take it back) */
        end() { F1.film = ''; camera.rotation.y = 0; if (kit && kit.press) kit.press(0); if (kit && kit.hush) kit.hush(0, { secs: 0 }); for (const n of Object.keys(WORLD.ROOMS)) { WORLD.mirrorPose(n, 'hang'); WORLD.mirrorAt(n, 0); if (WORLD.mirrorMarks) WORLD.mirrorMarks(n, null); } exRoomOff(); exReset(); if (onEnd) onEnd(); }
      };
    }
    /* (M6) THE EXCHANGE'S LIVE STATE (the plan's 9.5; written by y_endings.js's exchange as he answers, read by the ending's
       picture every frame): while a round of ANSWER IT or DON'T MOVE is open the film's own clock stands still (eventWait),
       so what moves then (the mirror's shake and its rippling glass, the shape pressing out of it, Cheryl's pull on his arm)
       moves on the wall clock from here. `on` the exchange under way; `shake` and `ripple` the room speaking; `press` the
       shape (0..1) at `pc`; `crack` where it touched; `tilt` the mirror off a hook; `pose` its end (hang, in, broken);
       `jolt` a pull on his arm (its strength, easing off). R28 and R29 (20 Dec 2026), ANSWER IT's: `echo` a round open,
       `cue` its answer asked for, `bangAt` and `tapAt` the wall clock's last knock and last tap, `ep` the shape pressed by
       the call (eased toward `epT`), `ans` his answer's turn (0..1, his chant up under it), `ewLast` the wall clock's last
       frame of the exchange's track */
    const EX0 = () => ({ on: false, shake: 0, ripple: 0, press: 0, pc: [0.44, 0.58], crack: 0, crackS: 2.4, tilt: 0, pose: 'hang', jolt: 0, joltAt: 0,
                         black: false, late: false, flinch: false, flinch1At: null, flinch2At: null, lastT: 0, pulled: false,
                         voice: 0, echo: false, cue: false, bangAt: -9, tapAt: -9, ep: 0, epT: 0, ans: 0, ewLast: 0,
                         mk: null, mkEnd: -9, eph: '', eh: 0, esh: null, hurtAt: -9, rn: 0, zbT: 0 });
    const EX = EX0();
    function exReset() { Object.assign(EX, EX0()); if (EXGR.on && WORLD.gradeOver) { EXGR.on = false; WORLD.gradeOver(null, 0); } }
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C1, ANSWER IT ON THE GLASS) THE KNOCKS' MARKS, from the round's live state (EX.mk,
       laid by y_endings.js; the engine's echo kind `bare`, its `onFrame` giving the round's phase and its light's place): each
       mark blooms where its knock lands and waits dimmed once his turn comes; a ring closes on it as his answer to it comes
       due; it burns white as he answers it, splits red where he let it pass; the last two rounds' knocks come from the room
       (the headboard, the ceiling, the door), and their marks only rise on the glass as his turn comes. Gone over half a
       second after the round */
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C3, THE ROOM ANSWERS HOW HE PLAYS) each knock let pass and each round lost is
       felt in her room (EX.hurtAt, the night's record REC): her lamps dip and stutter and come back; the television comes on to
       static (seen in the glass, behind him) and stays on once a round is lost; her curtain stirs as if a window had opened;
       clean rounds let them settle; and after the exchange the room keeps what the night did (her lamps low after many
       misses, out after five; the set left hissing after a lost round). A function of the wall clock while the exchange runs,
       of the record after it; given back at the film's end */
    const ROOMFX = { lamp: 1, c0: null };
    function exRoom(now, t, during, after) {
      const R = WORLD.ROOMS && WORLD.ROOMS.r916; if (!R || !WORLD.tvStatic) return;
      let lamp = 1, snow = 0, sway = 0;
      if (during) { const dt = Math.max(0, now - EX.hurtAt), hit = Math.exp(-dt * 1.8);
        lamp = (1 - 0.75 * hit * (0.55 + 0.45 * Math.sin(now * 41) * Math.sin(now * 17.3))) * (1 - 0.06 * Math.min(6, REC.missed));
        snow = REC.held > 0 ? 0.5 + 0.3 * Math.exp(-dt * 1.2) : (REC.missed > 0 ? 0.65 * Math.exp(-dt * 2.4) : 0);
        sway = 0.07 * Math.exp(-dt * 0.9) * Math.sin(now * 3.1) * (REC.missed > 0 ? 1 : 0); }
      else if (after) { lamp = REC.missed >= 5 ? 0.04 : 1 - 0.07 * Math.min(4, REC.missed); snow = REC.held > 0 ? 0.32 : 0; }
      if (Math.abs(lamp - ROOMFX.lamp) > 0.01) { ROOMFX.lamp = lamp; WORLD.light('r916Lamp', lamp >= 0.995 ? null : lamp); }
      WORLD.tvStatic('r916', snow, now);
      if (ROOMFX.c0 == null && Math.abs(sway) > 0.001) ROOMFX.c0 = R.drawn || 0;
      if (ROOMFX.c0 != null) { WORLD.curtainsAt('r916', ROOMFX.c0 + sway); if (Math.abs(sway) < 0.001) ROOMFX.c0 = null; }
    }
    function exRoomOff() { if (ROOMFX.lamp !== 1) { ROOMFX.lamp = 1; WORLD.light('r916Lamp', null); } if (WORLD.tvStatic) WORLD.tvStatic('r916', 0); if (ROOMFX.c0 != null) { WORLD.curtainsAt('r916', ROOMFX.c0); ROOMFX.c0 = null; } }
    function exMarks(now) {
      const M = EX.mk; if (!M) return null;
      const fade = EX.mkEnd > 0 ? 1 - c01((now - EX.mkEnd) / 0.6) : 1;
      if (fade <= 0) { EX.mk = null; return null; }
      const ans = EX.eph === 'answer' || EX.eph === 'done';
      return M.map((m, j) => {
        const callK = m.callAt != null ? c01((now - m.callAt) / 0.12) : 0;
        const frost = m.byEar ? (EX.eph === 'cue' || ans ? 0.55 : 0) : callK * (EX.eph === 'call' ? 1 : 0.55);
        let ring = 0;
        if (EX.eph === 'answer' && m.hitAt == null && m.missAt == null && EX.esh && Number.isFinite(EX.esh[j])) { const d = EX.esh[j] - EX.eh; ring = d >= -0.03 ? 1 - c01(d / 0.2) : 0; }
        const hit = m.hitAt != null ? (m.g === 'perfect' || m.g === 'great' ? 1 : 0.7) * (0.45 + 0.55 * Math.exp(-(now - m.hitAt) * 2.2)) : 0;
        const miss = m.missAt != null ? c01((now - m.missAt) / 0.15) : 0;
        return { x: m.x, y: m.y, frost: frost * fade, ring: ring * fade, hit: hit * fade, miss: miss * fade, seed: m.seed };
      });
    }
    /* (R32 and R33, 21 Dec 2026: the AAA pass's A1, each moment its own colour) THE EXCHANGE'S OWN LOOK: the room goes cold as
       the glass takes him (its shadows blue, its colour drained a little, the edges closing), whitens as the connection comes
       (the glow up, the highlights softer: "I could see, I could hear ... but I couldn't control my body"), and is given back
       in the quiet. A function of the film's clock laid over the room's own look each frame (WORLD.gradeOver; endPic's exGrade),
       taken off whenever the exchange's state is put back */
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) THE MOMENTS TAUGHT WHERE THEY FIRST COME: the kinds taught this sitting
       (a quick moment's brief, with START, at the first quick moment of the sitting; after a reload, at the first again) */
    const TAUGHT55 = new Set();
    /* A QUICK MOMENT MADE BIG: while its ring closes the film runs on at a fifth of its pace (the engine's ninety-sixth seam,
       `slow`), the colour drains from the edges in and his heart is heard; all of it given back as it resolves (`back` the
       cold to return to: DON'T MOVE's own where a quick moment comes inside it, whose heart then beats on) */
    const QUICKSLOW = { k: 0.2, w: 0.35 };
    function quickOpen(K, o, back = 0) {
      if (!TAUGHT55.has('quick')) { TAUGHT55.add('quick'); const fine = !!(document.body && document.body.classList.contains('finePtr'));
        Object.assign(o, { label: DATA.words.quickTitle, brief: fine ? DATA.words.quickBriefKey : DATA.words.quickBrief }); }
      if (!K) return;
      if (K.chill) K.chill(0.55, { secs: 0.15, cine: true });
      if (K.pulse && !back) K.pulse({ bpm: 140, erratic: 0.1, secs: 0.4, sound: 'u55heart', vol: 0.6 });
    }
    function quickShut(K, back = 0) { if (!K) return; if (K.chill) K.chill(back, { secs: 0.5, cine: true }); if (K.pulse && !back) K.pulse(null); }
    const EXGR = { on: false, cold: { contrast: 0.38, sat: 0.82, glow: 0.6, vignette: 0.52, shadow: [0.8, 0.93, 1.18], high: [0.94, 1.0, 1.1] } };
    /* THE NIGHT'S RECORD of the exchange (the card at the end reads it: the plan's 9.6; CP6.3): clean answers of seven, held
       past the window, early, flinches, the mirror caught (true, false or null where there was no catch), A's door, a
       black-out, the instinct pressed. Kept past the film's end; put back by the chapter's reset (storyReset) */
    const REC0 = () => ({ clean: 0, held: 0, missed: 0, flinch: 0, mirror: null, door: null, black: false, changed: false, rank: null });
    const REC = REC0();
    function recReset() { Object.assign(REC, REC0()); }
    /* where the exchange's quick moments are marked: the mirror's hook on its struck side (his left as he faces it), and her
       door's handle (A, with the pipes) */
    const _hk = new THREE.Vector3();
    const hookAt = () => { const M = R6.mirror; M.g.updateMatrixWorld(true); M.g.localToWorld(_hk.set(-0.36, 0.5, 0.06)); return { x: _hk.x, y: _hk.y, z: _hk.z }; };
    const doorAt = () => ({ x: FL9.x + RIN.x0 + 0.3, y: 1.05, z: FL9.z + doorZ(B916) });
    /* (M7) THE NIGHT CLERK in a film: behind his desk (STATION.lobby), in his rest; and where she stands at it, on the guests'
       side, a step from the counter (the opening's draft and the endings' stood her behind it, out of sight, and he was never
       placed in a film at all) */
    const HER_DESK = { x: DESK.x1 + 0.45, z: LOB.z - 3.95 };
    function clerkAt(t) { const C = STATION.lobby.clerk; standF(cast.clerk, C.x, C.z, C.ry, t); }
    /* where Cheryl stands in a film: her station's place, else a point given */
    const herAt = (x, z, ry, t) => standF(cast.cheryl, x, z, ry, t);

    /* ================================================================ (M7) WALKS AT A WALKER'S OWN PACE. A walk eased end to end
       by one smoothstep runs half as fast again as its mean through its middle (episode 5 chapter 4's R104, build 112: a
       scurry of little steps); a person gets up to pace in about half a second, keeps it, and slows over three quarters of
       one. walkProf: at the film's moment t of a walk from t0 to t1, the share of the way covered (u) and the speed as a share
       of the cruise (v); a pure function of the clock (v6.4) */
    function walkProf(t, t0, t1, ta = 0.55, td = 0.75) {
      const D = Math.max(1e-3, t1 - t0), a = Math.min(ta, D * 0.35), d = Math.min(td, D * 0.4), vm = 1 / (D - a / 2 - d / 2), x = t - t0;
      if (x <= 0) return { u: 0, v: 0 };
      if (x >= D) return { u: 1, v: 0 };
      if (x < a) return { u: vm * x * x / (2 * a), v: x / a };
      if (x > D - d) { const r = D - x; return { u: 1 - vm * r * r / (2 * d), v: r / d }; }
      return { u: vm * (a / 2 + (x - a)), v: 1 };
    }
    /* a polyline of world [x, z] points: its length, and the point and heading at share u of it */
    const lenPts = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
    function alongPts(pts, u) {
      const L = lenPts(pts); let s = c01(u) * L;
      for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (s <= d || i === pts.length - 1) { const f = d > 1e-6 ? c01(s / d) : 0; return [lp(a[0], b[0], f), lp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1])]; }
        s -= d; }
      const e = pts[pts.length - 1]; return [e[0], e[1], 0];
    }
    /* the seconds a walk of these points takes at a pace (metres a second at the cruise), with its easing in and out */
    const walkSecs = (pts, mps = 1.2) => lenPts(pts) / mps + 0.65;
    /* A PERSON WALKED along `pts` from t0 to t1: her walk take's time from the ground covered (P.pace, its own metres a second),
       blended into her rest as she starts and stops, turned along the way; before t0 standing turned to `ry0`, after t1 turned
       to `ryEnd` over 0.6 s */
    function walkP(P, pts, t0, t1, t, ryEnd, ry0, take = TAKES.cheryl.walk, rest = TAKES.cheryl.rest) {
      if (!P) return;
      const pr = walkProf(t, t0, t1), [x, z, hd] = alongPts(pts, pr.u), L = lenPts(pts);
      let ry = hd;
      if (t <= t0) ry = ry0 != null ? ry0 : hd;
      else if (t >= t1) ry = ryEnd != null ? hd + angTo(hd, ryEnd) * smo(c01((t - t1) / 0.6)) : hd;
      else if (ry0 != null && t < t0 + 0.45) ry = ry0 + angTo(ry0, hd) * smo(c01((t - t0) / 0.45));
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const pace = (P.pace && P.pace[take]) || 1.1;
      if (P.acts && P.acts[take] && P.acts[rest] && pr.v > 0.001) pose(P, take, (L * pr.u) / pace, true, rest, 1 - pr.v, t);
      else if (P.acts && P.acts[rest]) pose(P, rest, t, true);
    }
    /* HIS EYES WALKED along `pts` from t0 to t1, for a film key (an eye or an aim may be a function: f1v): FT55 is the film's
       moment, set by each film's frame before its keys are read. The walker's bob is laid after the track by walkBob, from
       the same walks, so a key and its bob never disagree */
    let FT55 = 0;
    function eyeWalk(pts, t0, t1, y = EYE) {
      const f = () => { const a = alongPts(pts, walkProf(FT55, t0, t1).u); return [a[0], y, a[1]]; };
      f.walk = { pts, t0, t1 }; return f;
    }
    /* a point ahead along a walk (where his eyes go as he walks): `ahead` metres on along the way, at the height given */
    function aheadWalk(pts, t0, t1, ahead = 3, y = 1.45) {
      const L = lenPts(pts), n = pts.length, ex = pts[n - 1][0] - pts[n - 2][0], ez = pts[n - 1][1] - pts[n - 2][1], el = Math.hypot(ex, ez) || 1;
      /* (past the walk's end it runs on along the last piece: aimed at the end itself, the look went straight down onto the
         carpet as he reached it, build 38) */
      return () => { const u = walkProf(FT55, t0, t1).u, s = u * L + ahead;
        if (s <= L) { const a = alongPts(pts, s / Math.max(0.1, L)); return [a[0], y, a[1]]; }
        const o = s - L; return [pts[n - 1][0] + ex / el * o, y, pts[n - 1][1] + ez / el * o]; };
    }
    /* the bob of a walk (episode 5 chapter 4's numbers: a step every 0.74 m, up 22 mm, aside 12, a roll and a nod), by the share
       of the cruise it is going at, so it starts and stops with the walk */
    const FBOB = { step: 0.74, up: 0.022, side: 0.012, roll: 0.005, nod: 0.004 };
    function walkBob(t, walks) {
      for (const w of walks) {
        if (!(t > w.t0 && t < w.t1)) continue;
        const pr = walkProf(t, w.t0, w.t1), s = pr.u * lenPts(w.pts), ph = (s / FBOB.step) * Math.PI, k = pr.v;
        yaw.position.y += (Math.abs(Math.sin(ph)) - 0.5) * FBOB.up * 2 * k;
        yaw.position.x += Math.sin(ph * 0.5) * FBOB.side * k * Math.cos(yaw.rotation.y);
        yaw.position.z -= Math.sin(ph * 0.5) * FBOB.side * k * Math.sin(yaw.rotation.y);
        camera.rotation.z += Math.sin(ph * 0.5) * FBOB.roll * k; pitch.rotation.x += Math.sin(ph) * FBOB.nod * k;
        camera.updateMatrixWorld(true); return;
      }
    }

    /* ================================================================ F0 · ARRIVAL (the plan's 8; its clock OP55 is z_tail.js's):
       (M4: the taxi's back seat, the city streaming over its window; until then) the porch from across the drive as the taxi
       turns in under it; the lobby, the desk and the two key cards; the lift's numbers climbing; the ninth floor's corridor,
       their two doors; his door opening; play begins in his room, on its light */
    function picOpen(T) {
      const dz = FL9.z + doorZ(B914), dz6 = FL9.z + doorZ(B916);
      /* (M7) THE BACK SEAT (the plan's 8, F0; b_world.js cabAt): the taxi along the street's near lane at 6.5 m/s, reaching the
         porch's mouth as their talk ends (T.porch); his eyes in the cab's frame (CW: a point of the cab's, where the cab is
         now). First through the windscreen past the driver's shoulder, the garland swinging and the lamps coming; then, on
         "I travelled with a friend", turned to her: sitting quietly beside him, the street's lamps sliding over her face, the
         shophouses streaming past her window (R14/R15, 20 Dec 2026: the talk about the carpet is out, and her head is her
         take's own, never turned by code). THEN THE PORCH from across the road, under the viaduct: the taxi turning in off the road (taxiAt),
         a lit, nearly empty train sliding over the top of the picture (skyTrain), "Hotel, khrap." as it stops */
      const PL = WORLD.place, CV = 6.5, CX1 = LOB.x - 24;
      const cabX = (t) => CX1 - CV * (T.porch - Math.min(t, T.porch));
      const CW = (p) => () => { const v = WORLD.cabWorld(p); return [v.x, v.y, v.z]; };
      /* (R15) AT_HER: her face and shoulders, the frame's foot above her lap on a phone and a desktop (her forearms meet her
         thighs in any seated take on her body: never in the shot, R17) */
      /* (build 122's pictures: aimed at her seat's head place the phone's narrow picture held the back of her head and her hair,
         her face out at its right edge: in her seated take her face is ahead of her head bone, and her seat stands 0.1 m
         forward (SEAT55.cabF). Aimed at her face: a phone shows 0.17 m either side at this distance) */
      const EYEC = CW(CAB.eye), AHEAD = CW([-0.1, 1.08, -2.9]), AT_HER = CW([-0.37, 1.24, 0.46]);
      const _phd = new THREE.Vector3();
      /* the taxi off the road and into the porch: a curve from the lane to its rest, at the cab's speed slowing to a stop */
      const TR = WORLD.TAXI_REST, P0 = [CX1, CAB.z], P1 = [LOB.x - 12, CAB.z], P2 = [LOB.x - 7.5, TR.z], P3 = [TR.x, TR.z], TD = 5.0;
      const bz = (u, a, b, c, d) => (1 - u) * (1 - u) * (1 - u) * a + 3 * (1 - u) * (1 - u) * u * b + 3 * (1 - u) * u * u * c + u * u * u * d;
      const bzd = (u, a, b, c, d) => 3 * (1 - u) * (1 - u) * (b - a) + 6 * (1 - u) * u * (c - b) + 3 * u * u * (d - c);
      const TL = 27.5, v0n = CV * TD / TL;
      const taxiU = (t) => { const u = c01((t - T.porch) / TD); return Math.min(1, -2 * u * u * u + 3 * u * u + v0n * (u * u * u - 2 * u * u + u)); };
      const taxiPos = (t) => { const u = taxiU(t), x = bz(u, P0[0], P1[0], P2[0], P3[0]), z = bz(u, P0[1], P1[1], P2[1], P3[1]);
        const dx = bzd(Math.min(u, 0.995), P0[0], P1[0], P2[0], P3[0]), dzz = bzd(Math.min(u, 0.995), P0[1], P1[1], P2[1], P3[1]);
        const y = GY_ROAD + (GY_DRIVE - GY_ROAD) * smo(c01((PL.ST.road[0] + 0.4 - z) / 0.8));
        return { x, z, y, th: Math.atan2(dzz, dx) }; };
      /* (R33, B1: build 129's pictures: from x + 10.5 the viaduct's pier at the porch's own x stood between the lens and the taxi
         for two seconds of its turn. From x - 6 the line to every point of its way passes clear of the piers) */
      const PE = [LOB.x - 6.0, 1.45, PL.ST.road[1] + 2.4], PA = [LOB.x - 0.5, 5.5, PL.ST.porch + 6.0];
      const AT_TAXI = () => { const q = taxiPos(F1.t != null ? F1.t : T.porch); return [q.x, 5.5, q.z]; };
      /* (M7, the pace measure, tools/probes/filmpace.mjs BOB=1: the corridor flew past at 5.4 m/s with no step in it, through
         her, and she slid down it in her standing take, 20 m back up the corridor when she asked about breakfast) HIS WALK OUT
         OF THE LIFT behind her at a walker's pace, its bob laid by walkBob, she ahead in her own walk (walkP); then, between
         their two doors, his walk back up to his own while she asks about breakfast at hers, behind him */
      const walksO = [], WO = (pts, t0, t1) => { const f = eyeWalk(pts, t0, t1); walksO.push(f.walk); return f; };
      const HALLW = [[FL9.x, FL9.z + 2.4], [FL9.x, FL9.z - 2.2]], h0 = T.hall + 0.3, h1 = h0 + walkSecs(HALLW, 1.35);
      const HERW = [[FL9.x - 0.35, FL9.z + 1.0], [FL9.x - 0.35, FL9.z - 3.8]], hw0 = T.hall + 0.2, hw1 = hw0 + walkSecs(HERW, 1.3);
      const DOORW = [[FP.doors.eye[0], FP.doors.eye[2]], [FL9.x + 0.2, dz + 0.4]], d0 = T.doors + 0.2, d1 = d0 + walkSecs(DOORW, 1.15);
      const fH = WO(HALLW, h0, h1), aH = aheadWalk(HALLW, h0, h1, 3, 1.35), fD = WO(DOORW, d0, d1), aD = aheadWalk(DOORW, d0, d1, 2, 1.35);
      /* (his lock's reader on his door's corridor face, as the world drew it; a point a little below its glass, where the
         card is held) */
      const RD = WORLD.doorReader(9, 914), LOCKAT = RD ? [RD.x, RD.y - 0.04, RD.z] : [FL9.x + COR.x1, 1.1, dz + 0.35];
      /* (R32 and R33, 21 Dec 2026: the AAA pass's B1) THE CITY FIRST. The film opened in the cab's back seat. Now, as he begins
         ("On one of my trips to Thailand,"), a crane down over the wet street ahead of the taxi: the lamps' light lying in the
         road, the traffic both ways, the taxi passing under the lens and on toward the hotel's red sign; then the cut into its
         back seat as he says "I travelled with a friend", the windscreen and the garland, and his look to her (R15: a
         quarter turn over 1.4 s), and the slow push on her face to the porch. The film no longer: the crane is the cab's first
         three seconds */
      const T_IN = T.zv55o1 + 1.85;
      /* (build 129's pictures: a crane standing still ahead of the taxi let it pass under the lens and never into the picture,
         on either crop. It trails the taxi from behind and above, coming down from 11.5 m to 6.5 m, its look on the road
         5 m ahead of the taxi, so the taxi rides a little under the middle of the picture, clear of the caption) */
      const CRE = () => { const t = F1.t != null ? F1.t : 0, u = c01(t / T_IN); return [cabX(t) - 16 + 3.5 * u, 11.5 - 5.0 * smo(u), PL.ST.road[0] + 0.4 - 0.8 * u]; };
      const CRA = () => { const t = F1.t != null ? F1.t : 0; return [cabX(t) + 5, 0.5, CAB.z + 0.6]; };
      const keys = [
        keyAt(0, 'crane', CRE, CRA, { fp: 64, fd: 52, focus: false }),
        keyAt(T_IN - 0.01, 'crane', CRE, CRA, { fp: 62, fd: 50, focus: false }),
        keyAt(T_IN, 'cab', EYEC, AHEAD, { cut: true, fp: 62, fd: 54, focus: false }),
        keyAt(T_IN + 0.55, 'cab', EYEC, AHEAD, { fp: 62, fd: 54, focus: false }),
        keyAt(T_IN + 1.95, 'cab', EYEC, AT_HER, { fp: 58, fd: 48 }),
        keyAt(T.porch - 0.01, 'cab', EYEC, AT_HER, { fp: 55, fd: 45 }),
        keyAt(T.porch, 'porch', PE, AT_TAXI, { cut: true, fp: 66, fd: 58 }),
        keyAt(T.porch + 3.4, 'porch', [PE[0] - 0.4, PE[1], PE[2] - 0.2], PA, { fp: 64, fd: 56 }),
        keyAt(T.desk - 0.01, 'porch', [PE[0] - 0.7, PE[1], PE[2] - 0.4], PA, { fp: 62, fd: 54 }),
        key0(T.desk, 'desk', FP.desk, { fp: 58, fd: 48 }),
        keyAt(T.lift - 0.01, 'desk', [FP.desk.eye[0] - 0.4, FP.desk.eye[1], FP.desk.eye[2] - 0.3], FP.desk.at, { fp: 56, fd: 46 }),
        key0(T.lift, 'liftUp', FP.liftUp, { fp: 70, fd: 60 }),
        keyAt(T.hall - 0.01, 'liftUp', FP.liftUp.eye, FP.liftUp.at, { fp: 70, fd: 60 }),
        keyAt(T.hall, 'hall', fH, aH, { cut: true, fp: 66, fd: 56 }),
        keyAt(T.doors - 0.01, 'hall', fH, aH, { fp: 64, fd: 54 }),
        keyAt(T.doors, 'doors', fD, aD, { cut: true, fp: 62, fd: 52 }),
        /* (filmpace LENS=1: his walk to his door ends 0.09 s before the cut into his room, and his look went from ahead of the
           walk to his door in that time, 263 degrees a second. Turned to the door over the walk's last 1.4 s, both sides of
           the cut then looked at his door from a step apart: a jump. So his look goes down to HIS LOCK as he reaches it,
           there before his card is read (T.mine - 0.5), its lamp turning green, a little closer as the lock opens; the cut is
           then from the lock to his door swinging open on the room, a change of what is looked at) */
        keyAt(T.mine - 1.8, 'doors', fD, aD, { fp: 62, fd: 52 }),
        keyAt(T.mine - 0.62, 'doors', fD, LOCKAT, { fp: 58, fd: 48 }),
        keyAt(T.mine - 0.01, 'doors', fD, LOCKAT, { fp: 55, fd: 45 }),
        keyAt(T.mine, 'mine', [FL9.x + 0.3, EYE, dz], [FL9.x + 4.0, 1.3, dz], { cut: true, fp: 66, fd: 56 }),
        keyAt(T.end, 'mine', [WORLD_AT.spawn.x, EYE, WORLD_AT.spawn.z], [R9.X(RIN.D), 1.2, WORLD_AT.spawn.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('open', keys, [[0, 'TAXI'], [T.porch, 'STREET'], [T.desk, 'LOBBY'], [T.lift, 'HALL'], [T.mine, 'ROOM']], (t) => {
        F1.t = t; FT55 = t;
        /* (M8) the places' own sound under the arrival's music (its cue: z_tail.js): the taxi's cab, the street at the porch, the
           lobby at night, the corridor on nine, his room's air and the city through its window; each eased in and out as its
           place comes and goes, a function of the film's clock */
        { const into = (a, w) => smo(c01((t - a) / w)), outof = (b, w) => 1 - smo(c01((t - b) / w));
          bedsFilm({ taxi: 0.55 * into(T_IN - 0.15, 0.3) * outof(T.porch - 0.3, 0.6), street: 0.5 * outof(T_IN - 0.15, 0.3) + 0.5 * into(T.porch - 0.3, 0.6) * outof(T.desk - 0.3, 0.6),
                     lobby: 0.45 * into(T.desk - 0.3, 0.6) * outof(T.lift + 0.8, 1.4), cor: 0.45 * into(T.hall - 0.4, 0.6) * outof(T.mine + 0.4, 1.0),
                     ac: 0.4 * into(T.mine, 1.0), city: 0.25 * into(T.mine, 1.0) }); }
        /* (R33, B1) the crane: the taxi seen from outside on its way, its back seat not drawn, nobody in it seen */
        if (t < T_IN) {
          WORLD.cabAt(null); WORLD.taxiAt(cabX(t), CAB.z, 0, GY_ROAD, 0); WORLD.skyTrain(-400);
          phoneLight(cast.cheryl, 0); hideF(cast.cheryl); hideF(cast.driver);
        } else
        /* the cab and the two in it, until the porch */
        if (t < T.porch) {
          WORLD.cabAt(cabX(t), 0, t); WORLD.taxiAt(null); WORLD.skyTrain(-400);
          /* (R14/R15) she sits in her seated take's calm stretch, her head as the take holds it: no look laid on it */
          seatF(cast.cheryl, CAB.her, seatT(t), null, 0.75, TAKES.cheryl.seat, SEAT55.cabF);
          /* (R15) no phone now (she holds none, and nothing of her talk is left): THE STREET'S LAMPS sliding over her from her
             window as the cab passes them, about one every 1.6 s at its 6.5 m/s, a warm sodium light laid on her own paint
             (the same path, phoneLight's: no light added), over the whole of her (its cut height above her head) */
          { const hw = WORLD.cabWorld(CAB.her), wn = WORLD.cabWorld([CAB.her[0] - 1.0, CAB.her[1] + 0.35, CAB.her[2] - 0.2]);
            _phd.set(wn.x - hw.x, wn.y - hw.y, wn.z - hw.z);
            const lamp = Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * t / 1.6), 3);
            phoneLight(cast.cheryl, 0.22 + 0.5 * lamp, _phd, 1e4, [1.0, 0.72, 0.42]); }
          const ah = WORLD.cabWorld([CAB.drv[0], 1.2, -6.0]); seatF(cast.driver, CAB.drv, t, [ah.x, ah.y, ah.z]);
        } else {
          WORLD.cabAt(null); phoneLight(cast.cheryl, 0); hideF(cast.driver);
          if (t < T.desk) { const q = taxiPos(t); WORLD.taxiAt(q.x, q.z, q.th, q.y, smo(c01((t - T.porch - TD + 2.0) / 1.5))); WORLD.skyTrain(LOB.x - 40 + 16 * (t - T.porch)); }
          else { WORLD.taxiAt(null); WORLD.skyTrain(null); }
        }
        /* (R33, the AAA pass's A4) the street's traffic, both ways, while the film is on the street (b_world.js streetTraffic) */
        if (WORLD.streetTraffic) WORLD.streetTraffic(t < T.desk ? t : null);
        /* the night clerk behind his desk while they are at it */
        if (t >= T.desk && t < T.lift) clerkAt(t); else hideF(cast.clerk);
        /* Cheryl beside him all the way, until her door shuts */
        if (t < T.porch) { /* (in the cab, above) */ }
        else if (t < T.desk) hideF(cast.cheryl);
        else if (t < T.lift) herAt(HER_DESK.x, HER_DESK.z, -Math.PI / 2, t);
        else if (t < T.hall) hideF(cast.cheryl);
        else if (t < T.doors) walkP(cast.cheryl, HERW, hw0, hw1, t, Math.PI, Math.PI);
        else if (t < T.mine - 0.6) herAt(FL9.x + 0.45, dz6 + 0.35, 0, t);
        else hideF(cast.cheryl);
        WORLD.liftNum(t < T.lift + 0.8 ? '5' : t < T.lift + 1.6 ? '7' : '9', t < T.lift + 2.4 ? 1 : 0);
        WORLD.liftDoors(9, t < T.hall ? 0 : 1);
        WORLD.doorOpen(9, 914, t < T.mine ? 0 : smo(c01((t - T.mine) / 1.4)));
        /* (each lock's lamp green as its card is read, her card at her door and his at his (z_tail.js's cues), then idle) */
        WORLD.doorLed(9, 916, t >= T.doors + 0.72 && t < T.doors + 3.2);
        WORLD.doorLed(9, 914, t >= T.mine - 0.38 && t < T.mine + 2.5);
      }, (t) => { walkBob(t, walksO); herEyes(t, [['ch55o6', T.ch55o6]]); }, () => { WORLD.cabAt(null); WORLD.taxiAt(null); WORLD.skyTrain(null); if (WORLD.streetTraffic) WORLD.streetTraffic(null); phoneLight(cast.cheryl, 0); hideF(cast.driver); });
    }

    /* ================================================================ F1 · THE KNOCK (the plan's 8; its clock KN55): his door
       opens; Cheryl in the corridor in the hotel's slippers, arms folded, half laughing; her two questions and his answer;
       through her open door a blow inside her wall; she turns to look; he follows her into her room. Play takes it just
       inside her door */
    /* (the knock is TWO films, its choice made in play between them, she waiting at his door: the night's second CHOOSE,
       the plan's 9.3. The first ends on play's own view from the door station, STATION.door; the second begins on it) */
    function picKnock(T) {
      const dz = FL9.z + doorZ(B914), D = STATION.door;
      const keys = [
        /* (M7, the pace measure: 0.8 m in his first 0.6 s, gliding: he is at his door as it opens, leaning to it) */
        keyAt(0, 'door', [WORLD_AT.spawn.x + 0.55, EYE, dz], [FL9.x, 1.45, dz], { cut: true, fp: 60, fd: 50 }),
        keyAt(T.her - 0.01, 'door', [WORLD_AT.spawn.x + 0.45, EYE, dz], [FL9.x - 0.2, 1.45, dz], { fp: 56, fd: 46 }),
        keyAt(T.her, 'her', [D.at.x, EYE, dz], [FL9.x - 0.3, 1.5, dz - 0.2], { cut: true, fp: 52, fd: 42 }),
        keyAt(T.hold - 0.01, 'her', [D.at.x - 0.1, EYE, dz], [FL9.x - 0.3, 1.5, dz - 0.3], { fp: 52, fd: 42 }),
        /* (onto play's own look from the door station: yaw a quarter turn, the pitch a little down) */
        keyAt(T.end, 'her', [D.at.x, EYE, D.at.z], [D.at.x - 4, EYE - 0.2, D.at.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('knock', keys, [[0, 'LAMPS'], [T.her, 'HALL']], (t) => {
        /* (M8) his room's air, the corridor coming in as his door opens, his room's music under the knock's own (z_tail.js) */
        bedsFilm({ ac: 0.3, cor: 0.45 * smo(c01(t / 1.1)), room: 0.55, herb: 0.4 * smo(c01((t - T.her) / 0.8)) });   // (R33's E3: her breath, frightened, at his door)
        WORLD.doorOpen(9, 914, t < T.her ? smo(c01(t / 1.1)) : 1);
        WORLD.doorOpen(9, 916, 1);
        herAt(D.cheryl.x, D.cheryl.z, D.cheryl.ry, t);
      }, (t) => herEyes(t, [['ch55k0', T.ch55k0], ['ch55k1', T.ch55k1], ['ch55k2', T.ch55k2]]));
    }
    function picKnockB(T) {
      const dz = FL9.z + doorZ(B914), dz6 = FL9.z + doorZ(B916), D = STATION.door, HS = STATION.hers;
      /* (M7, the pace measure: his eyes jumped 0.6 m in a hundredth of a second at the turn, then glided after her with no
         step in them, and she slid down the corridor in her standing take) SHE TURNS to the blow through her open door, then
         walks to it and into her room as far as her dressing table (where play has her), in her own walk; HIS EYES stay at
         his door as she turns, then follow her at a walker's pace with its bob, ending just inside her door, play's own place */
      const walksK = [], WK2 = (pts, t0, t1) => { const f = eyeWalk(pts, t0, t1); walksK.push(f.walk); return f; };
      const HERK = [[D.cheryl.x, D.cheryl.z], [FL9.x + 0.1, dz6 + 1.7], [FL9.x + 0.5, dz6 + 0.2], [R6.X(0.9), dz6], [HS.cheryl.x, HS.cheryl.z]];
      const k0 = T.follow, k1 = k0 + walkSecs(HERK, 1.3);
      const EYEK = [[D.at.x - 0.1, dz], [FL9.x + 0.35, dz - 1.0], [FL9.x + 0.3, dz6 + 1.0], [FL9.x + 0.55, dz6 + 0.1], [HS.at.x, HS.at.z]];
      const e0 = T.follow + 0.5, e1 = Math.min(T.end - 0.15, e0 + walkSecs(EYEK, 1.3)), fK = WK2(EYEK, e0, e1), aK = aheadWalk(EYEK, e0, e1, 2.5, 1.35);
      const keys = [
        keyAt(0, 'her', [D.at.x, EYE, D.at.z], [D.at.x - 4, EYE - 0.2, D.at.z], { fp: 72, fd: 72 }),
        keyAt(T.turn - 0.01, 'her', [D.at.x - 0.1, EYE, dz], [FL9.x - 0.3, 1.5, dz - 0.3], { fp: 56, fd: 46 }),
        keyAt(T.turn + 0.9, 'turn', [D.at.x - 0.1, EYE, dz], [FL9.x + 0.4, 1.3, dz6], { fp: 62, fd: 52 }),
        keyAt(e0, 'follow', fK, aK, { fp: 64, fd: 54 }),
        keyAt(e1 - 0.5, 'follow', fK, aK, { fp: 66, fd: 56 }),
        keyAt(T.end, 'in', fK, [R6.X(RIN.D), 1.2, HS.at.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('knockB', keys, [[0, 'HALL'], [T.end - 0.8, 'LAMPS']], (t) => {
        FT55 = t;
        /* (M8) the corridor, then her room's air as he follows her in; his room's music on under it all */
        { const inn = smo(c01((t - T.follow) / 2.0)); bedsFilm({ cor: 0.45 * (1 - inn), ac: 0.5 * inn, room: 0.9, herb: 0.32 * (1 - inn) }); }
        WORLD.doorOpen(9, 914, 1);
        WORLD.doorOpen(9, 916, 1);
        /* (she turns to the blow at the turn, toward her door down the corridor, before she walks) */
        if (t < T.follow) herAt(D.cheryl.x, D.cheryl.z, D.cheryl.ry + angTo(D.cheryl.ry, Math.PI) * smo(c01((t - T.turn) / 0.6)), t);
        else walkP(cast.cheryl, HERK, k0, k1, t, HS.cheryl.ry, Math.PI);
      }, (t) => { walkBob(t, walksK); herEyes(t, [['ch55k3', T.ch55k3], ['ch55k4', T.ch55k4]]); });
    }

    /* ================================================================ THE GLIMPSES (the plan's 9.1 and 9.3: Until Dawn's totems
       made this night's own): three things glowing faintly in Spirit Vision; pressed, his sight goes white and a few seconds
       of what may come plays through it, bleached and cold; then his own view again as the white clears. 1: a run down the
       corridor's carpet toward the lift, low, breathing (it may come in D); 2: a woman asleep in an armchair in another
       room, every lamp on (it may come in C); 3: her mirror coming off its hooks (it warns of the catch to come). Its clock
       GL55 is z_tail.js's. M7 directs them, M8 gives them their sound; here their beats, places and first camera */
    function picGlimpse(n, T) {
      const ry = yaw.rotation.y, p = pitch.rotation.x, fx = -Math.sin(ry) * Math.cos(p), fz = -Math.cos(ry) * Math.cos(p);
      const home = [yaw.position.x, yaw.position.y, yaw.position.z], homeAt = [home[0] + fx * 4, home[1] + Math.sin(p) * 4, home[2] + fz * 4];
      const was = lookName, dz6 = FL9.z + doorZ(B916);
      const ends = [keyAt(T.back, 'home', home, homeAt, { cut: true, fp: 72, fd: 72 }), keyAt(T.end, 'home', home, homeAt, { fp: 72, fd: 72 })];
      let keys = [keyAt(0, 'home', home, homeAt, { fp: 72, fd: 72 })], look = 'HALL', onFrame = null, post = null;
      if (n === 1) {
        keys.push(keyAt(T.vis, 'run', [FL9.x + 0.25, 0.62, dz6 + 2.0], [FL9.x + 0.1, 0.55, FL9.z + COR.zl], { cut: true, fp: 64, fd: 54 }),
                  keyAt(T.out, 'run', [FL9.x - 0.1, 0.6, dz6 + 12.0], [FL9.x, 0.55, FL9.z + COR.zl], { fp: 64, fd: 54 }));
        /* (a run: the lens low and bobbing, a step every 0.21 s) */
        post = (t) => { if (t > T.vis && t < T.out) { const ph = (t - T.vis) * 15; camera.position.y += Math.abs(Math.sin(ph)) * 0.05 - 0.025; camera.position.x += Math.sin(ph * 0.5) * 0.02; } };
        onFrame = (t) => hideF(cast.cheryl);
      } else if (n === 2) {
        /* (R37, 21 Dec 2026: what it foretells is ending C's last place, now the lobby at first light, the night clerk at his
           desk, not his room) */
        const L = WORLD.LOBCHAIR;
        /* (R12: the lens stood at X 1.0, inside the bathroom's walls, its whole picture the bathroom's wall. Then from in front
           she was a woman looking down at her lap: her eyes are painted open, a generated body's are; so the lens stands behind
           her chair by the window, her head bowed, her hair over her face, her folded arms and her hands hidden by her own body:
           asleep. From behind her right shoulder her left hand showed on her stomach, its fingers apart (R20): from her back, and
           narrower on a desktop, whose picture is wider. Tried from 29 places in the room, tools/probes/e5c5seat.mjs LENSES) */
        keys.push(...chairShot('asleep', T.vis, T.out));
        look = 'MORNING';
        /* (M7: her own sleeping take in the armchair the way it faces, dozeF: the draft asked for a take she does not have and
           stood her through the chair in her rest) */
        onFrame = (t) => { if (t > T.in && t < T.back) { dozeF(L.at, L.ry, t); clerkAt(t); } else { hideF(cast.cheryl); hideF(cast.clerk); } };
      } else {
        const R = ROOMS.r916, M = R.mirror.at;
        keys.push(keyAt(T.vis, 'glass', [R.X(4.4), EYE, R.Z(1.6)], [M[0], 1.35, M[2]], { cut: true, fp: 52, fd: 44 }),
                  keyAt(T.out, 'glass', [R.X(4.6), EYE - 0.05, R.Z(1.5)], [M[0], 1.15, M[2]], { fp: 48, fd: 40 }));
        look = 'LAMPS';
        onFrame = (t) => { hideF(cast.cheryl); const k = c01((t - T.vis - 0.6) / (T.out - T.vis - 0.6)); WORLD.mirrorAt('r916', t < T.out ? 0.8 * (1 - k) : 0, t, -1, smo(k)); };
      }
      keys = keys.concat(ends);
      /* (R33, the AAA pass's C4: "play as visions") THE VISION'S OWN LOOK over the place's while it shows (GRADES.VISION: drained,
         cold, its light blooming, a heavy dark edge, coarse grain), laid on its cut and given back on the cut home; its flicker,
         its shutter and its sound are the film's (z_tail.js filmGlimpse) */
      const post0 = post, visGr = { on: false };
      post = (t) => { if (post0) post0(t);
        const v = t >= T.vis && t < T.back;
        if (v !== visGr.on && WORLD.gradeOver) { visGr.on = v; WORLD.gradeOver(v ? GRADES.VISION : null, 0); } };
      return stubFilm('glimpse' + n, keys, [[0, was], [T.vis, look], [T.back, was]], onFrame, post, () => { WORLD.mirrorAt('r916', 0); hideF(cast.cheryl);
        if (visGr.on && WORLD.gradeOver) { visGr.on = false; WORLD.gradeOver(null, 0); } });
    }

    /* ================================================================ F2 · THE MIRROR (the plan's 8; its clock MR55): his look
       taken to her mirror; a blow, and its left side shakes in its frame; another; another; she takes hold of his sleeve;
       the blows settle into a rhythm; the city's sound thins; the familiar feeling (white at the edges of his sight: M7);
       her face; the question opens */
    /* (THE MIRROR is TWO films, its first quick moment between them, the plan's 9.3: as she backs away from the shaking
       glass her heel catches her open suitcase, and the first film stops on it while the ring closes on her (eventWait,
       z_tail.js); the second plays what followed (caught: she lands against his shoulder; missed: she is on the carpet,
       her wrist hurt, the ledger's X) and goes on to the feeling and the question) */
    /* (M7) THE MIRROR, STAGED: he to the side of her mirror (WORLD_AT.ask: the glass never shows where he stands); she before
       it, a step to his left; as she backs away from the shaking glass she comes past his left shoulder and her heel catches
       there (HER_BACK: where she stands for the question after, STATION.ask's), the ring on her head. Caught: steadied there
       (no hands drawn: R17); missed: down on the carpet beside him, her wrist hurt, and up again */
    const HER_ASK = STATION.ask.cheryl, HER_BACK = { x: HER_ASK.x, z: HER_ASK.z };
    const HER_GLASS = { x: R6.X(5.6), z: R6.Z(1.05) }, ASKEYE = () => [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z];
    const toward = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
    /* where she is as she trips: the ring's mark is at her head */
    const tripAt = () => ({ x: HER_BACK.x, y: 1.45, z: HER_BACK.z });
    /* (R52) THE FALL'S STATE: `res` the ring's answer (null while open; true held, false not), `at` the film's time of the first
       frame after it (the fall's own time there is `at` - the trip), `off` where her hips lie at the fall's end, from where
       mirrorB's floor takes go on (measured on her own posed bones, once) */
    const FALL55 = { res: null, at: null, off: null, thud: false };
    const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
    /* where a take's hips stand against another's at their own times, on her posed bones (world x and z): laid at that
       difference, the second take goes on with her hips exactly where the first left them */
    function hipsOff(P, a, ta, b, tb) {
      const H = slBone(P, 'Hips'); if (!H) return [0, 0];
      pose(P, a, ta, false); H.updateWorldMatrix(true, false); const A = H.getWorldPosition(new THREE.Vector3());
      pose(P, b, tb, false); H.updateWorldMatrix(true, false); const B = H.getWorldPosition(new THREE.Vector3());
      return [A.x - B.x, A.z - B.z];
    }
    const _hlV = new THREE.Vector3();
    function headLive(P, fb) {
      if (!P || !P.ready || !P.group.visible) return fb;
      const b = slBone(P, 'Head'); if (!b) return fb;
      b.updateWorldMatrix(true, false); b.getWorldPosition(_hlV); return [_hlV.x, _hlV.y, _hlV.z];
    }
    /* her fall from the heel's catch (u, the film's seconds since it): Benny's fall laid on her own rig (Fall_Down,
       tools/retarget.mjs, people/RECORD.md); held, it runs back over 0.8 s from where the answer came (she is pulled up),
       her breath's own take taking her over as she stands; not held, it runs on at the film's pace to the floor */
    function fallAt(u, ry, t) {
      const P = cast.cheryl; if (!P) return;
      if (FALL55.res !== null && FALL55.at === null) FALL55.at = t;
      seatLiftOff(P); P.hidden = false; put(P, HER_BACK.x, HER_BACK.z, ry); if (P.ready) P.group.visible = true;
      if (!P.acts || !P.acts.Fall_Down) { standF(P, HER_BACK.x, HER_BACK.z, ry, u, TAKES.cheryl.back); return; }
      if (FALL55.res === true && FALL55.at !== null) {
        const ua = Math.max(0, FALL55.at - (t - u)), k = smo(c01((t - FALL55.at) / 0.8)), kb = smo(c01((t - FALL55.at - 0.45) / 0.5));
        /* (and turned from the glass to him as she comes up: mirrorB's first frame has her facing him, HER_ASK.ry) */
        P.group.rotation.y = ry + angDiff(ry, HER_ASK.ry) * k;
        pose(P, 'Fall_Down', ua * (1 - k), false, TAKES.cheryl.rest, kb, t - FALL55.at);
      } else {
        pose(P, 'Fall_Down', u, false);
        /* (not held: the sound of her landing, on the take's own moment of it) */
        if (FALL55.res === false && !FALL55.thud && u >= 0.84) { FALL55.thud = true; sfx55('u55thud', 0.9, 0); }
      }
    }
    function picMirror(T) {
      const MA = R6.mirror.at, MC = { x: MA[0], z: MA[2] }, herHead = () => f1Head(cast.cheryl, [HER_BACK.x, 1.5, HER_BACK.z], 1.48);
      /* (R52, 21 Dec 2026: "the moment she falls the camera should track her in slow motion as she falls slowly, and let the
         player do the action. Right now everything cuts so plainly with no connected flow") ONE TAKE FROM THE BLOWS TO THE
         FLOOR OR HIS HOLD: his eyes on her real head as she goes (headLive, never the group's place), a push as she tips (the
         film's clock running at 0.3 of the wall's while the ring is open: z_tail.js FALLSLOW), the lens opening again as she
         is held or as she lands; mirrorB carries on from this frame with no cut */
      FALL55.res = null; FALL55.at = null; FALL55.off = null; FALL55.thud = false;
      const herLive = () => headLive(cast.cheryl, herHead());
      const keys = [
        keyAt(0, 'look', ASKEYE(), [MA[0], 1.48, MA[2]], { cut: true, fp: 62, fd: 50 }),
        keyAt(T.back - 0.01, 'look', ASKEYE(), [MA[0] - 0.05, 1.5, MA[2]], { fp: 58, fd: 46 }),
        /* her step back: his eyes go with her, round to his left shoulder */
        keyAt(T.back + 0.6, 'back', ASKEYE(), herLive, { fp: 60, fd: 50 }),
        keyAt(T.trip, 'back', ASKEYE(), herLive, { fp: 60, fd: 50 }),
        /* the heel catches: the push while she tips (0.45 s of the film at a third of the wall's pace: a second and a half) */
        keyAt(T.trip + 0.45, 'fall', ASKEYE(), herLive, { fp: 47, fd: 39 }),
        keyAt(T.trip + 1.3, 'fall', ASKEYE(), herLive, { fp: 54, fd: 45 }),
        keyAt(T.end, 'fall', ASKEYE(), herLive, { fp: 56, fd: 47 })
      ];
      return stubFilm('mirror', keys, [[0, 'LAMPS']], (t) => {
        FT55 = t;
        /* (M8) her room's air; his room's music giving way to the room's turn (THE EXCHANGE's low, struck layer) as the blows
           begin: the night's motif heard first here */
        { const k = smo(c01((t - T.b1) / 1.4)); bedsFilm({ ac: 0.4, city: 0.1, room: 1 - 0.7 * k, xlow: 0.8 * k, herb: 0.42 * k }); }
        WORLD.doorOpen(9, 916, 0);
        /* she backs away from the glass (her step-back take, still facing it), and her heel catches as the film stops on it */
        const ryG = toward(HER_GLASS, MC);
        if (t < T.back) herAt(HER_GLASS.x, HER_GLASS.z, ryG, t);
        else if (t < T.trip) { const k = smo(c01((t - T.back) / (T.trip - T.back)));
          standF(cast.cheryl, lp(HER_GLASS.x, HER_BACK.x, k), lp(HER_GLASS.z, HER_BACK.z, k), ryG, t - T.back, TAKES.cheryl.back); }
        else fallAt(t - T.trip, ryG, t);
        const b = [T.b1, T.b2, T.b3]; let k = 0;
        for (const tb of b) if (t >= tb) k = Math.max(k, Math.exp(-(t - tb) * 3.2));
        WORLD.mirrorAt('r916', Math.max(k, t >= T.b3 ? 0.4 : 0), t, -1, 0);
      });
    }
    function picMirrorB(T, missed) {
      const MA = R6.mirror.at, herHead = () => f1Head(cast.cheryl, [HER_BACK.x, 1.5, HER_BACK.z], missed ? 0.5 : 1.48);
      const herFace = () => f1Head(cast.cheryl, [HER_BACK.x, 1.5, HER_BACK.z], 1.5);
      /* (R52) no cut from the mirror's last frame: the same eye, the same lens, his eyes on her real head (headLive) */
      const herLive = () => headLive(cast.cheryl, herHead());
      const ryF = toward(HER_GLASS, { x: MA[0], z: MA[2] });
      const keys = [
        keyAt(0, 'after', ASKEYE(), herLive, { fp: 56, fd: 47 }),
        /* (R52: on the floor, his eyes stay on her) */
        keyAt(T.rhythm - 0.01, 'after', ASKEYE(), missed ? herLive : herFace, { fp: 60, fd: 50 }),
        /* the blows settle into a rhythm: his eyes go back to the glass, and close in */
        /* (each turn between her face at his shoulder and the glass given a second and a half or more: at 0.9 to 1.1 s they
           went at 231 to 294 degrees a second, filmpace LENS=1) */
        keyAt(T.rhythm + 1.6, 'look', ASKEYE(), [MA[0], 1.48, MA[2]], { fp: 58, fd: 46 }),
        keyAt(T.face - 0.01, 'close', ASKEYE(), [MA[0] - 0.08, 1.52, MA[2]], { fp: 44, fd: 34 }),
        /* her face, then the glass again as the question opens */
        keyAt(T.face + 1.5, 'face', ASKEYE(), herFace, { fp: 58, fd: 48 }),
        keyAt(T.end - 1.6, 'face', ASKEYE(), herFace, { fp: 58, fd: 48 }),
        keyAt(T.end, 'ask', ASKEYE(), [MA[0], 1.45, MA[2]], { fp: 62, fd: 52 })
      ];
      return stubFilm('mirrorB', keys, [[0, 'LAMPS']], (t) => {
        FT55 = t;
        /* (M8) the city's sound thins as the blows settle into their rhythm; the turn's layer under the feeling (the mirror's
           own music rises over it: z_tail.js), gone by her face; his room's music back under the question as it opens */
        { const th = smo(c01((t - T.rhythm) / 3.0)), fl = smo(c01((t - T.face) / 2.0)), q = smo(c01((t - T.end + 2.2) / 2.0));
          bedsFilm({ ac: 0.4 - 0.25 * th, city: 0.1 * (1 - th), room: 0.3 * (1 - th) + q, xlow: 0.8 * (1 - fl), herb: 0.38 * (1 - th) }); }
        WORLD.doorOpen(9, 916, 0);
        /* caught: steadied at his shoulder, turned to him; missed: on the carpet holding her wrist, and up again (her own
           takes) before the feeling */
        const ry = HER_ASK.ry;
        /* (R52) not held: from the fall's last frame into her lying holding her wrist, her hips kept where she fell and her
           body turned as it fell (ryF), until his eyes have gone to the glass; up and standing at his shoulder when they come
           back to her (a change made where no shot sees it: v24.12). Held: standing at his shoulder, turned to him */
        const P = cast.cheryl;
        if (missed && t < T.rhythm + 1.6 && P && P.ready && P.acts && P.acts.Fall_Down && P.acts.SideLying_Reach_Help) {
          if (!FALL55.off) FALL55.off = hipsOff(P, 'Fall_Down', 2.29, 'SideLying_Reach_Help', 0);
          const k = smo(c01(t / 0.8));
          seatLiftOff(P); P.hidden = false; P.group.visible = true;
          put(P, HER_BACK.x + FALL55.off[0] * k, HER_BACK.z + FALL55.off[1] * k, ryF);
          pose(P, 'SideLying_Reach_Help', t, false, 'Fall_Down', 1 - k, 2.29);
        } else if (missed && t < T.rhythm) standF(cast.cheryl, HER_BACK.x, HER_BACK.z, ry, t, t < T.rhythm - 1.6 ? 'SideLying_Reach_Help' : 'Stand_Up1');
        else herAt(HER_BACK.x, HER_BACK.z, ry, t);
        /* the rhythm: one side of the mirror shaking (as he faces it, its left) */
        let k = 0.4;
        if (t >= T.rhythm) k = Math.max(k, 0.55 + 0.35 * Math.max(0, Math.sin((t - T.rhythm) * Math.PI * 1.4)));
        WORLD.mirrorAt('r916', k, t, -1, 0);
      }, (t) => herEyes(t, [['ch55m2', T.ch55m2], ['ch55m4', T.ch55m4]]));
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 11; their clocks
       END55 are y_endings.js's). THE M1 SKELETON: each ending's places in order (her room, the corridor, the lobby, the
       twelfth floor or the breakfast room), its lines over them; THE EXCHANGE (the plan's 9.5) is M6's, played inside each */
    /* (M7) THE ENDINGS, STAGED (the plan's 11 and 4.6; the night's exchange inside each is y_endings.js's):
         A  she goes out of her room alone (with the pipes, P: she argues at the door, he walks her to it and opens it, and
            walks back); the exchange held on the glass from his place at its side; then he goes out to her: she on the
            corridor's carpet, getting up; the lobby; 1203
         B  they walk to her door together; at the door it takes him: the exchange from the doorway across the room, a long
            lens on the glass, she beside him; in the quiet he crosses to the glass (the hook gives as he gets there); then
            back to her at the door as she asks; the lobby; 1203
         C  she at his shoulder, a step behind; the exchange held on the glass; at the fifth she shakes him (the lens knocked);
            after, his eyes back to her, shaking; the lobby; 1203 with her asleep in its armchair, every lamp on
         D  she goes out to his room (914) as A; the exchange alone; her knocks through the wall; then he goes out and she comes
            down the corridor from 914 toward him; the lobby; the breakfast room
       THE EXCHANGE'S SHOT: the whole glass in its frame and the dressing table's top under it held on every screen (its
       points named; the lens widens for a narrow one: f1Hold), seen from the side so it never shows where he stands; the
       camera's only motion his breath (the plan's 13). His walks at a walker's pace with a walker's bob (walkProf, walkBob) */
    /* (R33's F3) her line to him at the desk, by ending */
    const DESK_LINE = { A: 'ch55a5', C: 'ch55c4' };
    function endPic(k, T, L) {
      const MA = R6.mirror.at, R12 = WORLD.ROOMS.r1203, LX = LOB.x, LZ = LOB.z, P = !!(L && L.has && L.has('P'));
      const dz6 = FL9.z + doorZ(B916), dz4 = FL9.z + doorZ(B914), ASK = ASKEYE(), HB = HER_BACK, ryHB = HER_ASK.ry;
      const herHead = (h = 1.5) => () => f1Head(cast.cheryl, [HB.x, h, HB.z], h);
      const MID = [MA[0], 1.38, R6.Z(0.14)];
      const HOLD = [[R6.X(5.37), 2.11, R6.Z(0.02)], [R6.X(6.33), 2.11, R6.Z(0.02)], [R6.X(5.37), 0.99, R6.Z(0.02)], [R6.X(6.33), 0.99, R6.Z(0.02)],
                    [R6.X(5.27), 0.76, R6.Z(0.5)], [R6.X(6.43), 0.76, R6.Z(0.5)]];
      const held = (t, name = 'held', eye = ASK, o = {}) => keyAt(t, name, eye, MID, Object.assign({ fp: 62, fd: 48, hold: HOLD, back: 0.6 }, o));
      /* the ways out: hers from his shoulder past the bed's foot and out through the doorway's middle; his to the corridor */
      const OUT = [[HB.x, HB.z], [R6.X(4.75), R6.Z(2.75)], [R6.X(1.4), R6.Z(3.15)], [R6.X(0.4), dz6], [R6.X(-0.75), dz6]];
      const HOUT = [[ASK[0], ASK[2]], [R6.X(4.7), R6.Z(2.6)], [R6.X(1.4), R6.Z(3.15)], [R6.X(0.35), dz6], [FL9.x + 0.35, dz6]];
      const DOORPT = [R6.X(0.0), 1.35, dz6], CORR = [FL9.x + 0.35, EYE, dz6];
      const walks = [], keys = [], B_GO = 1.2;
      const W = (pts, t0, t1) => { const f = eyeWalk(pts, t0, t1); walks.push(f.walk); return f; };
      /* a walk of his eyes as TWO keys on the same walk (a key eased toward a fixed one would hurry the walk) */
      const walkKeys = (name, pts, t0, t1, at, o) => { const f = W(pts, t0, t1); return [keyAt(t0, name, f, at, o), keyAt(t1, name, f, at, o)]; };
      const ryAtDoor = toward({ x: R6.X(0.4), z: dz6 }, { x: R6.X(1.5), z: R6.Z(3.05) });
      /* her walk out (A, D): starts after his answer, through the door, gone; the door opened as she reaches it and shut after */
      let her0 = 0, her1 = 0, door0 = -1, door1 = -1;
      if (k === 'A' || k === 'D') {
        her0 = k === 'A' ? T.zv55a1 + 0.9 : (P ? T.ch55d2 : T.ch55d8) + 0.3;
        her1 = her0 + walkSecs(OUT, 1.2);
        const toDoor = lenPts(OUT.slice(0, 4)) / lenPts(OUT);
        door0 = her0 + (her1 - her0) * toDoor - 1.0; door1 = her1 + 0.6;
      }
      /* the opening, 0 to the connection */
      keys.push(keyAt(0, 'her', ASK, herHead(), { cut: true, fp: 64, fd: 56 }));
      if (k === 'A' && P) {
        /* with the pipes: she argues at the door; he walks her to it; the quick moment at its handle; he walks back */
        const HD = [[ASK[0], ASK[2]], [R6.X(4.7), R6.Z(2.6)], [R6.X(1.5), R6.Z(3.05)]], t0 = her0 + 0.6, t1 = t0 + walkSecs(HD, 1.25);
        const back = HD.slice().reverse(), b0 = T.door + 0.9, b1 = b0 + walkSecs(back, 1.3);
        keys.push(keyAt(t0 - 0.01, 'her', ASK, herHead(), { fp: 60, fd: 50 }),
                  ...walkKeys('follow', HD, t0, t1, herHead(), { fp: 62, fd: 52 }),
                  keyAt(T.door - 0.3, 'door', [HD[2][0], EYE, HD[2][1]], DOORPT, { fp: 60, fd: 50 }),
                  keyAt(b0 - 0.01, 'door', [HD[2][0], EYE, HD[2][1]], DOORPT, { fp: 60, fd: 50 }),
                  ...walkKeys('back', back, b0, b1, aheadWalk(back, b0, b1, 3, 1.4), { fp: 62, fd: 52 }),
                  keyAt(b1 + 0.6, 'back', ASK, MID, { fp: 62, fd: 50 }));
        her1 = T.door + 1.6; door0 = T.door - 0.05; door1 = T.door + 2.4;
      } else if (k === 'A' || k === 'D') {
        /* he stays; his eyes go with her to the door, rest on it as it shuts, and turn back to the glass */
        /* (the lens the follow's own from the key before it: 60 to 62 degrees in a hundredth of a second was a snap with no cut,
           filmpace LENS=1) */
        keys.push(keyAt(her0, 'her', ASK, herHead(), { fp: 62, fd: 52 }),
                  keyAt(her0 + 0.01, 'follow', ASK, herHead(), { fp: 62, fd: 52 }),
                  keyAt(her1 - 0.4, 'follow', ASK, DOORPT, { fp: 62, fd: 52 }),
                  keyAt(T.link - 1.5, 'door', ASK, DOORPT, { fp: 62, fd: 52 }));
      } else if (k === 'B') {
        /* they go together: she ahead, he after her; at the door she turns: "Zav? Come on." */
        const HB2 = [[ASK[0], ASK[2]], [R6.X(4.7), R6.Z(2.6)], [R6.X(1.45), R6.Z(3.05)]], t0 = T.ch55b1 + 2.0, t1 = t0 + walkSecs(HB2, 1.2);
        keys.push(keyAt(t0 - 0.01, 'her', ASK, herHead(), { fp: 60, fd: 50 }),
                  ...walkKeys('go', HB2, t0, t1, aheadWalk(HB2, t0, t1, 3, 1.35), { fp: 62, fd: 52 }),
                  keyAt(t1 + 0.3, 'door', [HB2[2][0], EYE, HB2[2][1]], herHead(), { fp: 60, fd: 50 }),
                  keyAt(T.link - 0.01, 'door', [HB2[2][0], EYE, HB2[2][1]], herHead(), { fp: 60, fd: 50 }));
      } else {
        keys.push(keyAt(T.link - 0.01, 'her', ASK, herHead(), { fp: 60, fd: 50 }));
      }
      /* THE CONNECTION: his look taken to the glass, and held (B: across the room from the door, a long lens) */
      const BDOOR = [R6.X(1.45), EYE, R6.Z(3.05)], NEAR = [R6.X(5.05), EYE, R6.Z(1.55)];
      if (k === 'B') {
        const IN = [[BDOOR[0], BDOOR[2]], [R6.X(4.7), R6.Z(2.6)], [NEAR[0], NEAR[2]]], w0 = T.walkin, w1 = T.walkin + walkSecs(IN, 1.25);
        const OUTB = IN.slice().reverse(), o0 = T.change + 0.8, o1 = o0 + walkSecs(OUTB, 1.25);
        /* (the lens widens for what it must hold only past a pull: a pull of 0 held nothing, and the glass's top was cut, build 38) */
        /* (filmpace LENS=1: the long lens came in over 1.4 s, a degree and a half a step; and it let go to the walk's lens in a
           hundredth of a second, 31 to 58 degrees with his eye still at the door: it comes in over 2.4 s and widens over 1.5 s
           before he walks) */
        keys.push(held(T.link + 2.4, 'link', BDOOR, { fp: 26, fd: 20, back: 0.05 }),
                  held(w0 - 1.5, 'held', BDOOR, { fp: 26, fd: 20, back: 0.05 }),
                  keyAt(w0 - 0.01, 'widen', BDOOR, MID, { fp: 58, fd: 48 }),
                  ...walkKeys('cross', IN, w0, w1, MID, { fp: 58, fd: 48 }),
                  held(w1 + 0.5, 'held', NEAR, { back: 0.3 }),
                  /* (M7, the pace measure: the hold's 0.3 m pull dropped in a hundredth of a second as his walk back began, and his
                     look whipped from the glass to her at the door in the same instant: both eased before he walks, over 1.6 s since
                     the look's own speed was measured, filmpace LENS=1: 426 degrees a second at 0.9) */
                  held(o0 - 1.6, 'held', NEAR, { back: 0.3 }),
                  keyAt(o0 - 0.01, 'held', NEAR, herHead(), { fp: 60, fd: 50 }),
                  ...walkKeys('toHer', OUTB, o0, o1, herHead(), { fp: 60, fd: 50 }),
                  keyAt(o1 + 0.3, 'her', BDOOR, herHead(), { fp: 58, fd: 48 }),
                  keyAt(T.lobby - 0.01, 'her', BDOOR, herHead(), { fp: 58, fd: 48 }));
      } else {
        /* (M7, the pace measure of build 58: in C his look went from her at his shoulder to the glass, and back, with the hold's
           0.6 m pull made in 1.4 and 1.2 s, a step's speed with no step in it; there each move takes 2.4 s, a lens drifting,
           and he comes back to himself slowly while she speaks. A and D turn from the door over 2.9 s already) */
        keys.push(held(T.link + (k === 'C' ? 2.4 : 1.4), 'link'), held(T.change + 0.8, 'held'));
        if (k === 'C') {
          /* after: his eyes back to her at his shoulder, shaking */
          /* (M7, measured by e5c5shots.mjs HEAD=1: in her talking take her head stands at 1.35 m, a tenth of a metre ahead of her
             feet, half a metre from his eyes, swaying a tenth either way as she talks; aimed at 1.5 m over her feet from his own
             place, her face sat at the frame's foot, half out of it: his eyes take half a step back from her and look at her face) */
          const hv = [ASK[0] - HB.x, ASK[2] - HB.z], hl = Math.hypot(hv[0], hv[1]) || 1, EC = [ASK[0] + hv[0] / hl * 0.35, ASK[1], ASK[2] + hv[1] / hl * 0.35];
          const herFaceC = () => { const g = f1Head(cast.cheryl, [HB.x, 1.4, HB.z], 1.4); return [g[0] + Math.sin(ryHB) * 0.1, g[1], g[2] + Math.cos(ryHB) * 0.1]; };
          keys.push(keyAt(T.change + 3.2, 'her', EC, herFaceC, { fp: 60, fd: 50 }), keyAt(T.lobby - 0.01, 'her', EC, herFaceC, { fp: 60, fd: 50 }));
        } else {
          /* A, D: he goes out to the corridor; A: she on its carpet, getting up; D: she comes down it from 914 */
          const o0 = T.out + 0.6, o1 = o0 + walkSecs(HOUT, 1.3);
          const herC = k === 'A' ? () => f1Head(cast.cheryl, [FL9.x - 0.6, 1.5, dz6 + 0.15], 1.5) : herHead();
          /* (M7: in D she speaks as he opens his door and walks out; a look turned to her as the door opened went into his room's
             wall, she being out in the corridor (build 61's picture): his eyes stay ahead through the doorway, and find her as
             he steps out, as they always did) */
          const outLook = aheadWalk(HOUT, o0, o1, 3, 1.4);
          /* (R33's F3: her first line out here, "I could hear you. Talking." (A) and "There was someone in the mirror." (D), was
             said while his eyes still looked on ahead down the corridor, she at the picture's edge or out of it (measured, build
             133's first pass: 40 degrees off at its edge; out of the frame in D). His eyes now leave the way ahead as he steps
             through the doorway (before it they would look into his room's wall, build 61) and find her face over 1.2 s as he
             walks the last metre, the same walk under them (one walk, four keys: a key eased toward a fixed one hurries it).
             The turn's 1.2 s as before: over 0.6 s it was 221 degrees a second, filmpace LENS=1) */
          const fOut = W(HOUT, o0, o1), tDoor = o0 + (o1 - o0) * (lenPts(HOUT.slice(0, 4)) / lenPts(HOUT));
          const tTurn = Math.max(o0 + 0.4, Math.min(tDoor, o1 - 0.6)), tFace = tTurn + 1.2;
          keys.push(keyAt(o0 - 0.01, 'held', ASK, MID, { fp: 62, fd: 50 }),
                    keyAt(o0, 'out', fOut, outLook, { fp: 62, fd: 52 }),
                    keyAt(tTurn, 'out', fOut, outLook, { fp: 62, fd: 52 }),
                    keyAt(tFace, 'out', fOut, herC, { fp: 58, fd: 48 }),
                    keyAt(Math.max(o1, tFace) + 0.01, 'corridor', CORR, herC, { fp: 58, fd: 48 }),
                    keyAt(T.lobby - 0.01, 'corridor', CORR, herC, { fp: 58, fd: 48 }));
        }
      }
      /* the lobby, then after: 1203 (A, B, C: in C she is asleep in its armchair, every lamp on), D the breakfast room */
      /* (M7, the endings' pictures on a phone: aimed at the clerk alone, she stood at the frame's edge, a shoulder and an arm:
         the two of them now, the lens between his face and hers) */
      const DESK2 = [(FP.desk.at[0] + HER_DESK.x) / 2, FP.desk.at[1], (FP.desk.at[2] + HER_DESK.z) / 2];
      /* (R33's F3: at the desk her line to him (A, C) was said side-on at the picture's edge, 104 and 110 degrees from his eyes,
         measured, build 133's first pass: she turns to him as she speaks (herDeskRy) and his eyes go to her face; C's comes 0.8 s
         after the cut, so the shot opens on her) */
      const DLINE = DESK_LINE[k], dst = DLINE ? T[DLINE] : NaN, herDesk = () => f1Head(cast.cheryl, [HER_DESK.x, 1.5, HER_DESK.z], 1.5);
      if (Number.isFinite(dst) && dst - T.lobby < 1.5)
        keys.push(keyAt(T.lobby, 'lobby', FP.desk.eye, herDesk, { cut: true, fp: 56, fd: 46 }),
                  keyAt(T.after - 0.01, 'lobby', [FP.desk.eye[0] - 0.2, EYE, FP.desk.eye[2] - 0.1], herDesk, { fp: 54, fd: 44 }));
      else if (Number.isFinite(dst)) { const m0 = Math.max(T.lobby + 0.3, dst - 0.9), m1 = m0 + 1.0;
        keys.push(keyAt(T.lobby, 'lobby', FP.desk.eye, DESK2, { cut: true, fp: 60, fd: 50 }),
                  keyAt(m0, 'lobby', [FP.desk.eye[0] - 0.05, EYE, FP.desk.eye[2] - 0.03], DESK2, { fp: 60, fd: 50 }),
                  keyAt(m1, 'lobby', [FP.desk.eye[0] - 0.1, EYE, FP.desk.eye[2] - 0.05], herDesk, { fp: 56, fd: 46 }),
                  keyAt(T.after - 0.01, 'lobby', [FP.desk.eye[0] - 0.2, EYE, FP.desk.eye[2] - 0.1], herDesk, { fp: 54, fd: 44 })); }
      else keys.push(keyAt(T.lobby, 'lobby', FP.desk.eye, DESK2, { cut: true, fp: 60, fd: 50 }),
                     keyAt(T.after - 0.01, 'lobby', [FP.desk.eye[0] - 0.2, EYE, FP.desk.eye[2] - 0.1], DESK2, { fp: 58, fd: 48 }));
      /* D: seated at his table by the coffee shop's window, laid for one (b_world.js's breakfast room). (M7) The shot opens
         on his phone face up beyond his plate, dark; it lights as her message comes (bkScreen, in the frame below) and the
         lens stays on it while her words are read, then lifts to the chair across from him, empty, and the street through
         the window behind it: the street the night began on, in the morning (build 40 looked past an empty chair at a bare
         grey sky) */
      if (k === 'D') { const [tx, tz] = BKT, E0 = [tx, 1.16, tz - 0.6], PH = [tx - 0.07, 0.76, tz + 0.06], OUTV = [tx, 1.02, tz + 3.0];
        const tMsg = Number.isFinite(T.ch55d6) ? T.ch55d6 : T.after + 1.4, tUp = Math.min(T.end - 2.0, tMsg + 1.9);
        keys.push(keyAt(T.after, 'after', E0, PH, { cut: true, fp: 50, fd: 42 }),
                  keyAt(tUp, 'after', E0, PH, { fp: 48, fd: 40 }),
                  keyAt(tUp + 1.6, 'after', [tx, 1.17, tz - 0.64], OUTV, { fp: 62, fd: 52 }),
                  keyAt(T.end, 'after', [tx, 1.17, tz - 0.58], OUTV, { fp: 58, fd: 48 })); }
      else if (k === 'C') {
        /* (R12: his eyes behind her chair, looking down at her asleep, as glimpse 2 showed it: from in front she was looking down at
           her lap, her eyes painted open; from behind her shoulder her hand showed on her stomach. R37, 21 Dec 2026: "Make sure it is
           kept strictly platonic with no room for other interpretation": they wait for the light in the LOBBY, the night clerk at
           his desk, she asleep in its armchair; never his room) */
        keys.push(...chairShot('after', T.after, T.end)); }
      else keys.push(keyAt(T.after, 'after', [R12.X(0.8), EYE, R12.Z(3.0)], [R12.X(RIN.D), 1.2, R12.Z(2.0)], { cut: true, fp: 62, fd: 52 }),
                     keyAt(T.end, 'after', [R12.X(1.0), EYE, R12.Z(3.0)], [R12.X(RIN.D), 1.2, R12.Z(2.0)], { fp: 62, fd: 52 }));
      const looks = [[0, 'LAMPS'], [T.lobby, 'LOBBY'], [T.after, k === 'D' || k === 'C' ? 'MORNING' : 'HALL12']];
      /* (R32 and R33, 21 Dec 2026: the AAA pass's B3, THE CLIMAX'S CAMERA BUILDS. The exchange was one held shot of the glass for its
         whole length. Now, laid on the hold: AS THE CONNECTION TAKES HIM, a dolly-zoom, the room stretching away round the glass
         while the glass keeps its size (the lens from wide and near to its own over 3 s: "I could see, I could hear ... but I
         couldn't control my body"); ROUND BY ROUND his eyes drawn nearer the glass and the frame tilting a little further off true;
         EACH KNOCK a small push toward the glass and each of his answers a small give back (the wall clock: a round stands the
         film's own); AS THE SHAPE PRESSES OUT at DON'T MOVE, his eyes drawn in after it. A phone's narrow picture is drawn in less
         (the glass's edges stay in it). All of it gone in the quiet, eased, as his look is his again) */
      const ANS = [1, 2, 3, 4, 6, 7].map(i => T['a' + i]).filter(Number.isFinite);
      const linkHeld = Number.isFinite(T.link) ? T.link + (k === 'C' ? 2.4 : 1.4) : null;
      function exGrade(t) {
        if (!WORLD.gradeOver) return;
        if (!Number.isFinite(T.link) || !Number.isFinite(T.quiet) || t < T.link - 0.2 || t > T.quiet + 2.2) { if (EXGR.on) { EXGR.on = false; WORLD.gradeOver(null, 0); } return; }
        const B0 = GRADES.LAMPS, C = EXGR.cold, c = smo(c01((t - T.link + 0.2) / 1.6)) * (1 - smo(c01((t - T.quiet) / 2.2)));
        const wl = linkHeld != null ? Math.exp(-Math.pow((t - linkHeld + 0.4) / 0.8, 2)) : 0, g = {};
        for (const q of ['black', 'contrast', 'sat', 'glow', 'knee', 'grain', 'vignette', 'split']) g[q] = B0[q] + ((C[q] != null ? C[q] : B0[q]) - B0[q]) * c;
        for (const q of ['shadow', 'high']) g[q] = [0, 1, 2].map(i => B0[q][i] + ((C[q] || B0[q])[i] - B0[q][i]) * c);
        g.glow += 1.1 * wl; g.knee = Math.max(0.3, g.knee - 0.3 * wl); g.black = Math.max(0, g.black - 0.02 * wl);
        EXGR.on = true; WORLD.gradeOver(g, 0);
      }
      const _xe = new THREE.Vector3(), _xd = new THREE.Vector3();
      function exCam(t) {
        if (!Number.isFinite(T.link) || !Number.isFinite(T.quiet) || t < T.link || t >= T.quiet + 2.0 || EX.black) return;
        if (k === 'B' && Number.isFinite(T.walkin) && t >= T.walkin - 1.5) return;
        const nar = isNarrow(), w = performance.now() / 1000;
        const out = 1 - smo(c01((t - T.quiet) / 2.0));
        let rk = 0; for (const a of ANS) rk += smo(c01((t - a + 0.6) / 1.2)); rk = ANS.length ? rk / ANS.length : 0;
        const kb = Math.exp(-Math.max(0, w - (EX.bangAt || -9)) * 6), kt = Math.exp(-Math.max(0, w - (EX.tapAt || -9)) * 9);
        camera.getWorldPosition(_xe); _xd.set(MID[0] - _xe.x, MID[1] - _xe.y, MID[2] - _xe.z); const D = _xd.length(); if (D < 0.3) return; _xd.multiplyScalar(1 / D);
        /* the dolly-zoom as the connection takes him */
        if (linkHeld != null && t >= linkHeld && t < linkHeld + 3.0) {
          const u = smo(c01((t - linkHeld) / 3.0)), z = 1 + 0.45 * (1 - u), F = camera.fov * Math.PI / 180;
          f1Lens(2 * Math.atan(Math.tan(F / 2) * z) * 180 / Math.PI);
          const pull = D - D / z; yaw.position.addScaledVector(_xd, pull);
        }
        const near = (nar ? 0.2 : 0.32) * rk + (nar ? 0.1 : 0.18) * Math.min(1, EX.press || 0) + 0.035 * kb - 0.015 * kt;
        yaw.position.addScaledVector(_xd, Math.min(D - 0.6, near) * out);
        camera.rotation.z += (0.01 + 0.07 * rk) * out;
      }
      /* (M8) THE ENDING'S BEDS, a function of its clock and the exchange's live state: her room's air, the corridor while he is
         out in it (A, D), the lobby, 1203's air and the city (D: the street through the breakfast room's window); his room's
         music to the connection; THE EXCHANGE in its three layers (the plan's 14; R28 and R29: the low struck layer, heard as
         "a marching band", gone): his whispered chant always under it, up as he answers (EX.ans) or the voice in his mouth
         speaks (EX.voice), thin in the last round; the high white pad, never under half (the exchange's music), up as the voice
         answers (EX.voice); both with the shape pressing out at DON'T MOVE (EX.press); the quiet a single held note, from the
         quiet to the instinct; then the ending's own music (a cue: y_endings.js); the cards' bed coming in under the black */
      const endBeds = (t) => {
        const into = (a, w) => Number.isFinite(a) ? smo(c01((t - a) / w)) : 0, w = {};
        w.ac = t < T.lobby ? 0.35 : (t >= T.after && k !== 'D' && k !== 'C' ? 0.4 : 0);
        if ((k === 'A' || k === 'D') && Number.isFinite(T.out) && t < T.lobby) { const c = into(T.out + 1.5, 1.5); w.cor = 0.45 * c; w.ac = 0.35 * (1 - 0.6 * c); }
        if (t >= T.lobby && (t < T.after || k === 'C')) w.lobby = 0.45;
        if (t >= T.after) { if (k === 'D') w.street = 0.3; else if (k === 'C') w.street = 0.12; else w.city = 0.15; }
        w.room = 1 - into(T.link, 2.0);
        const qk = into(T.quiet - 0.3, 1.2), exk = into(T.link + 0.4, 2.0) * (1 - qk) * (t < T.lobby ? 1 : 0), pr = Math.min(1, (EX.press || 0) * 1.5);
        const thin = Number.isFinite(T.a7) && t >= T.a7 - 0.5 ? 0.6 : 1;
        /* (CP8.4, measured as the game plays it: in C, from her shake to the second DON'T MOVE, six seconds with nobody speaking
           and no voice in his mouth, the room's layer sat at its floor, -30 dBFS where a phone plays it: there it stands whole,
           the room thrown by her hands, easing off as the second DON'T MOVE opens) */
        const lurch = k === 'C' && Number.isFinite(T.dm) && Number.isFinite(T.dm2) ? into(T.dm + 2.4, 0.8) * (1 - into(T.dm2 - 0.4, 1.2)) : 0;
        w.xlow = exk * Math.min(1, Math.max((0.5 + 0.35 * Math.max(EX.ans || 0, EX.voice || 0)) * thin + 0.3 * pr, lurch));
        w.xhigh = EX.black && t < T.lobby ? 1 : exk * Math.min(1, 0.5 + 0.5 * (EX.voice || 0) + 0.3 * pr);
        w.xheld = qk * (1 - into(T.change + 1.0, 3.0));
        w.card = into(T.black - 0.4, 1.6);
        /* (R33, 21 Dec 2026: the AAA pass's E2, "music that follows the danger second by second") THE RISE: a layer of tight
           tremolo strings over the exchange, a little louder and higher each round of ANSWER IT (EX.rn, 1 to 6: a semitone up
           every two rounds, its pad with it), held down while a round is open so it never fights the knocks he answers, up with
           the shape pressing out at DON'T MOVE; gone in the quiet */
        const rn = Math.max(0, Math.min(6, EX.rn || 0));
        w.rise = EX.black ? 0 : exk * Math.min(1, (rn ? 0.24 + 0.12 * rn : 0.12) * (EX.echo ? 0.45 : 1) + 0.35 * pr);
        const up = t < T.lobby ? Math.pow(2, 0.5 * Math.max(0, rn - 1) / 12) : 1;
        w._rate = { xhigh: up, rise: up };
        /* (E3: fear heard) her breath close by while she is in the room with it (B at his arm, C beside him), frightened, under
           everything; his own held breath through DON'T MOVE and the moment before the mirror's hook gives (EX.zbT, laid by
           y_endings.js's exchange) */
        if ((k === 'B' || k === 'C') && Number.isFinite(T.link) && Number.isFinite(T.quiet)) w.herb = 0.42 * into(T.link + 0.5, 1.5) * (1 - into(T.quiet + 1.0, 2.0));
        w.zb = EX.zbT || 0;
        return w;
      };
      /* (M8) the doors heard as the picture opens and shuts them: hers as she goes out (A, D) and as they leave (B), hers again as
         he goes out after her (A, D), his own room's as she comes down from it (D). Each once, inside its moment (a seek far past
         it stays silent) */
      const heardDoor = {};
      const doorAt = (key, t, at, name, vol, pan) => { if (!heardDoor[key] && Number.isFinite(at) && t >= at && t < at + 1.2) { heardDoor[key] = true; sfx55(name, vol, pan); } };
      const clerkHead = () => { const C = STATION.lobby.clerk; return f1Head(cast.clerk, [C.x, 1.6, C.z], 1.6); };
      /* ("Okay. Night." and "Fine. Night." in D are said as she turns to go: her walk begins 0.3 s into them, and her eyes go with
         her; measured at 82 degrees off his, build 133's first pass, a look held back over her shoulder as she walked) */
      const EYES = {
        A: [['ch55a1', T.ch55a1], ['ch55a2', T.ch55a2], ['ch55a9', T.ch55a9], ['ch55a3', T.ch55a3], ['ch55a4', T.ch55a4], ['ch55a5', T.ch55a5]],
        B: [['ch55b1', T.ch55b1, null, B_GO - 0.1], ['ch55b2', T.ch55b2], ['ch55b3', T.ch55b3], ['ch55b4', T.ch55b4], ['ch55b5', T.ch55b5]],
        C: [['ch55c1', T.ch55c1], ['ch55c2', T.ch55c2], ['ch55c3', T.ch55c3], ['ch55c4', T.ch55c4]],
        D: [['ch55d1', T.ch55d1], ['ch55d9', T.ch55d9], ['ch55d3', T.ch55d3], ['ch55d4', T.ch55d4], ['ch55d5', T.ch55d5, clerkHead]]
      };
      const ryHim = toward(HER_DESK, { x: FP.desk.eye[0], z: FP.desk.eye[2] });
      const herDeskRy = (t) => { const n = DESK_LINE[k], st = n ? T[n] : NaN; if (!Number.isFinite(st)) return -Math.PI / 2;
        return -Math.PI / 2 + angTo(-Math.PI / 2, ryHim) * smo(c01((t - st + 0.7) / 0.7)); };
      const HE = { base: 0 };
      /* (R33's F3, B: "Yes. Okay." said to him before she turns to go, her walk 1.2 s into the line (it was 0.6: at 0.8 s into it she
         was already turned 102 degrees from him, measured, build 133's first pass); 4.9 s of walk, so she still reaches the door
         before it opens at "Zavier? Come on.") */
      return stubFilm('end' + k, keys, looks, (t) => {
        FT55 = t; HE.base = 0;
        bedsFilm(endBeds(t));
        if (door0 >= 0) { doorAt('o', t, door0, 'u55door', 0.6, 0.2); doorAt('s', t, door1 + 0.5, 'u55doorshut', 0.6, 0.2); }
        if (k === 'B') doorAt('b', t, T.ch55b2 - 0.6, 'u55door', 0.6, 0);
        /* (R33's E3) her steps on the carpet as she goes out (A, D) */
        if ((k === 'A' || k === 'D') && her0 > 0) doorAt('hw', t, her0, 'u55herwalk', 0.5, 0.15);
        if ((k === 'A' || k === 'D') && Number.isFinite(T.out)) { doorAt('x', t, T.out + 3.4, 'u55door', 0.55, 0); if (k === 'D') doorAt('d', t, T.out + 0.6, 'u55door', 0.45, 0.4); }
        /* (D: his phone's screen lights a quarter of a second before her words are read) */
        if (k === 'D') WORLD.bkScreen(t >= T.after && Number.isFinite(T.ch55d6) ? smo(c01((t - T.ch55d6 + 0.25) / 0.2)) : 0);
        if (t < T.lobby) {
          /* her room's door: shut but for her going (A, D) and their leaving (B: open from when they reach it) */
          const dk = door0 >= 0 ? smo(c01((t - door0) / 0.7)) * (1 - smo(c01((t - door1) / 1.0))) : 0;
          let open = dk;
          if (k === 'B') open = smo(c01((t - T.ch55b2 + 0.6) / 0.7));
          if ((k === 'A' || k === 'D') && Number.isFinite(T.out)) open = Math.max(open, smo(c01((t - T.out - 3.4) / 0.7)));
          WORLD.doorOpen(9, 916, open);
          WORLD.doorOpen(9, 914, k === 'D' && Number.isFinite(T.out) ? smo(c01((t - T.out - 0.6) / 0.7)) : 0);
          /* her */
          if (k === 'A' || k === 'D') {
            if (t < her1 + 0.05 || (k === 'A' && P && t < T.door)) {
              if (k === 'A' && P) { const IN = OUT.slice(0, 4);
                if (t < T.door + 0.4) walkP(cast.cheryl, IN, her0, her0 + walkSecs(IN, 1.2), t, ryAtDoor, ryHB);
                else walkP(cast.cheryl, OUT.slice(3), T.door + 0.4, her1, t, null, ryAtDoor); }
              else walkP(cast.cheryl, OUT, her0, her1, t, null, ryHB);
            } else if (Number.isFinite(T.out) && t >= T.out) {
              /* (A: waiting in the corridor against its far wall, arms in, as she was told: her Stand_Up1 begins lying flat on her
                 back with her arms out, and stood under his eyes in build 38's corridor) */
              if (k === 'A') { standF(cast.cheryl, FL9.x - 0.6, dz6 + 0.15, Math.PI / 2, t, 'Tremble');
                /* (M7, the endings' pictures: her take keeps her head turned away down the corridor, so as he came out to her
                   she stood in profile, looking past him: she looks to him as he steps out, eased over 0.9 s) */
                const oA = T.out + 0.6 + walkSecs(HOUT, 1.3), lk = smo(c01((t - oA + 1.4) / 0.9));
                /* (her take turns her head well to her right: a neck's 0.75 left her three-quarters away, build 60) */
                HE.base = lk; }   // (laid after the shot, with her lines: herEyes in the post below)
              else { const C4 = [[FL9.x - 0.1, dz4 - 0.6], [FL9.x - 0.1, dz6 + 1.0]], c0 = T.out + 1.0;
                walkP(cast.cheryl, C4, c0, c0 + walkSecs(C4, 1.4), t, toward({ x: FL9.x - 0.1, z: dz6 + 1.0 }, { x: CORR[0], z: CORR[2] }), Math.PI); }
            } else hideF(cast.cheryl);
          } else if (k === 'B') {
            const HBW = [[HB.x, HB.z], [R6.X(4.75), R6.Z(2.75)], [R6.X(1.4), R6.Z(3.15)], [R6.X(0.55), dz6]], t0 = T.ch55b1 + B_GO;
            walkP(cast.cheryl, HBW, t0, t0 + walkSecs(HBW, 1.25), t, toward({ x: R6.X(0.55), z: dz6 }, { x: BDOOR[0], z: BDOOR[2] }), ryHB);
          } else standF(cast.cheryl, HB.x, HB.z, ryHB, t, t >= T.change ? TAKES.cheryl.talk : null);   // (C after: speaking to him, never the take that glances away)
          /* (M6) the exchange drives the mirror from its live state; before it and after it, the film's own clock */
          if (EX.on) { const now = performance.now() / 1000;
            WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', EX.shake, now, -1, EX.tilt);
            WORLD.mirrorFx('r916', { ripple: EX.ripple, t: now, side: -1, press: EX.press, pc: EX.pc, crack: EX.crack, crackS: EX.crackS });
            if (WORLD.mirrorMarks) WORLD.mirrorMarks('r916', exMarks(now));
            exRoom(now, t, true, false); }
          else { WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', t >= T.link && t < T.quiet ? 0.6 : 0, t, -1, 0); if (WORLD.mirrorMarks) WORLD.mirrorMarks('r916', null);
            exRoom(performance.now() / 1000, t, false, Number.isFinite(T.quiet) && t >= T.quiet); }
        } else if (t < T.after) {
          /* the lobby: the clerk behind his desk; she at the counter beside him, on the guests' side (the draft stood her behind
             it, out of sight, and never showed him at all) */
          herAt(HER_DESK.x, HER_DESK.z, herDeskRy(t), t); clerkAt(t);
        } else if (k === 'C') { dozeF(WORLD.LOBCHAIR.at, WORLD.LOBCHAIR.ry, t); clerkAt(t); }
        else hideF(cast.cheryl);
        if (t < T.lobby || (t >= T.after && k !== 'C')) hideF(cast.clerk);
      }, (t) => {
        /* his walks' bob; his breath while his look is taken (a few millimetres, on the wall clock: the film's own stands
           while a round is open); a pull on his arm (B's second answer) or her shaking (C's fifth): the lens knocked aside
           and easing back on the wall clock */
        walkBob(t, walks);
        if (EX.on && !EX.black) { const w = performance.now() / 1000; yaw.position.y += Math.sin(w * 1.35) * 0.004; pitch.rotation.x += Math.sin(w * 1.35 + 0.6) * 0.0012; }
        exCam(t);
        exGrade(t);
        /* (R33's F3) her eyes on his through every line she says to him; at the desk her room on another floor asked of the clerk */
        herEyes(t, EYES[k] || [], HE.base, 1.1);
        /* (M7, ending C's eye flipping 0.6 m six times through its exchange: the knock aside was ADDED to the lens's own turn
           every frame and never taken back, so the lens stood turned for the rest of the film and the shot's pull went where
           it pointed; the turn is laid fresh each frame from nothing, the roll as before onto the track's own) */
        camera.rotation.y = 0;
        if (!(EX.jolt > 0)) return;
        const u = performance.now() / 1000 - EX.joltAt, k0 = EX.jolt * Math.exp(-u * 3.2);
        if (k0 < 0.002) { EX.jolt = 0; return; }
        camera.rotation.z += Math.sin(u * 23) * 0.03 * k0; camera.rotation.y = Math.sin(u * 17 + 0.7) * 0.05 * k0;
      });
    }

    /* ================================================================ (R33, 21 Dec 2026: the AAA pass's F2) HER FIRST MESSAGE,
       in his room after he puts his bag down (its clock TX55, z_tail.js): his phone buzzes; his eyes go from where he stands to
       his window and down to the city, where the lit train crosses the viaduct as her message comes through the wall ("My window
       faces the train. Yours?"); he answers; his eyes come back to where they were, so play takes up exactly where it left. No
       hand is drawn: his phone is the film's own screen over the picture (api.phone, the forty-eighth seam). The window's
       city is the ninth floor's band, 62 m out, its train held by the film (WORLD.cityTrain); his look down to the viaduct and
       a narrower lens put the train in the upper half of a phone's picture, clear of the phone's screen at its foot */
    function picText(T) {
      const ry = yaw.rotation.y, p = pitch.rotation.x, fx = -Math.sin(ry) * Math.cos(p), fz = -Math.cos(ry) * Math.cos(p);
      const home = [yaw.position.x, yaw.position.y, yaw.position.z], homeAt = [home[0] + fx * 4, home[1] + Math.sin(p) * 4, home[2] + fz * 4];
      const R = ROOMS.r914, WIN = [R.X(RIN.D - 0.4), 1.45, R.Z(R.W / 2)];
      const dx = WIN[0] - home[0], dz = WIN[2] - home[2], dl = Math.hypot(dx, dz) || 1;
      const OUT = [home[0] + dx / dl * 62, home[1] - 20, home[2] + dz / dl * 62];
      const keys = [keyAt(0, 'home', home, homeAt, { fp: 72, fd: 72 }),
                    keyAt(T.turn, 'home', home, homeAt, { fp: 72, fd: 72 }),
                    keyAt(T.turn + 1.6, 'win', home, OUT, { fp: 52, fd: 50 }),
                    keyAt(T.back, 'win', home, OUT, { fp: 50, fd: 48 }),
                    keyAt(T.back + 1.5, 'home', home, homeAt, { fp: 72, fd: 72 }),
                    keyAt(T.end, 'home', home, homeAt, { fp: 72, fd: 72 })];
      const was = lookName;
      return stubFilm('text', keys, [[0, was]], (t) => { hideF(cast.cheryl); WORLD.cityTrain(0.42 + 0.55 * c01((t - T.train) / Math.max(0.5, T.back + 0.4 - T.train))); },
                      null, () => { WORLD.cityTrain(null); });
    }

    /* ================================================================ (R33, the AAA pass's F4) THE SEASON'S CLOSE: dawn over
       Bangkok, after the season's last card (the engine's hundredth seam, `closing`; its clock CL55, z_tail.js). The street
       below the hotel at first light (DAWN: deep blue overhead, peach and gold where the road meets the haze), the night's
       lamps still a little lit; from the porch's level his eyes rise slowly over the road, down the street toward the haze,
       as the first train of the morning slides away along the viaduct; his last thought; the credits roll over the picture
       held dim (never black, v7.7) to the theme's end. Nobody in it: the night is over. The opening's crane came DOWN into
       this street at night; this one goes UP out of it at dawn */
    function picClose(T) {
      const PL = WORLD.place, zc = (PL.ST.road[0] + PL.ST.road[1]) / 2, x0 = LOB.x - 2;
      const E0 = [x0, 1.7, zc + 0.6], A0 = [x0 - 60, 4.2, zc + 0.2];
      const E1 = [x0 - 9, 8.2, zc + 0.9], A1 = [x0 - 90, 9.5, zc];
      const keys = [keyAt(0, 'dawn', E0, A0, { fp: 60, fd: 52, focus: false }),
                    keyAt(T.roll, 'dawn', E1, A1, { fp: 58, fd: 50, focus: false }),
                    keyAt(T.end, 'dawn', [E1[0] - 4, E1[1] + 0.6, E1[2]], A1, { fp: 58, fd: 50, focus: false })];
      return stubFilm('close', keys, [[0, 'DAWN']], (t) => {
        hideF(cast.cheryl);
        if (WORLD.lookName() !== 'DAWN') WORLD.look('DAWN');
        WORLD.skyTrain(x0 - 6 - 7.5 * t);
        bedsFilm({ street: 0.3 });
      }, null, () => { WORLD.skyTrain(null); WORLD.look('ROOM'); });
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, knock: picKnock, knockB: picKnockB, mirror: picMirror, mirrorB: picMirrorB, glimpse: picGlimpse, text: picText, close: picClose, tripAt, hookAt, doorAt },
      FALL55, FALLSLOW: { k: 0.3, w: 0.6 },
      end: endPic, ex: EX, exReset, rec: REC, recReset, quickOpen, quickShut, QUICKSLOW,
      /* (R33's C4) a glimpse coming true: the vision's own look laid over the place's for a moment (y_endings.js glimFlash) */
      visionLook: (on, secs = 0) => { if (WORLD.gradeOver) WORLD.gradeOver(on ? GRADES.VISION : null, secs); },
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit, seg: F1.film ? F1.seg : null }),
      people: () => people, shot: () => F1.shot
    };
    /* ================================================================ THE FRAME, AND THE STAGE HANDED TO THE ENGINE
       (masters/v33.0/parts/d_play.js; from episode 5 chapter 3's) */
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;

    /* the decision's anchor (the engine's pile): her mirror, where the question opens as THE MIRROR's film ends (c_play.js
       askBegin), never by walking up to it; the pile is live only while the question stands, so a decision stepped back
       from is opened again there (a press on her mirror) */
    const INTERACT_R = 2.6;
    const PILE_POS = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'ask';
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
    var BX55 = null;   // (each solid's box in the list the engine reads: var, so b_world.js's doors may ask before this part has run)
    function blockers() {
      const out = []; BX55 = new Map();
      /* (a solid taken off the floor before this list is made, put below it at -5 (a door already open, the force not yet
         there), is no column: read as one it stood 1.4 m tall where it had been: e5c3's build 9) */
      for (const s of solids) { s.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(s);
        if (bb.max.y < 0) bb.makeEmpty(); else { bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }
        out.push(bb); BX55.set(s, bb); }
      return out;
    }
    /* A SOLID TAKEN OFF THE FLOOR OR PUT BACK after the build (a door opened, a lift's doors): its box in the engine's
       list changed in place (the engine reads the list itself, never a copy: main.js BLOCKERS); `gone` empties it (no point is
       in an empty box, and the engine passes empty ones by) */
    function reblock(s, gone) { const bb = BX55 && BX55.get(s); if (!bb) return;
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

    worldPhase('room', false);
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
      /* (what the night left, the plan's 9.4: the endings and the knock's film read it as they begin) */
      ledger: () => [...play.found].filter(c => LEDGER.includes(c)),
      /* (a film's moment booking one of the ledger's letters: the mirror's catch missed, X) */
      night: (c) => { if (LEDGER.includes(c)) got(c); },
      setPhase, applyPhase,
      presets: PRESETS,
      /* (Spirit Vision opened or shut by the player: c_play.js onVision) */
      onVision,
      plan: { FL9, FL12, LOB, COR, BAYS, CAR, RIN, LB, DESK, BR, ST, STATION, SPOT, FILMPLACE, WORLD, ZSHARE },
      /* (the body probes' handle: feetscan, jointscan, clipscan, headturn read the cast and every person by it) */
      dbg: { cast, people, takes: TAKES, clocks: {}, fn: { rest, take, pose, hold, put, gaze, look: lookAt0, lookNow, doze: dozeF, stand: standF }, THREE, rooms: ROOMS, seat: SEAT55, beds: () => (BEDS.film ? Object.assign({}, BEDS.film) : null), bedSnd: BED_SND, hold: () => F1.hold || null,
        /* where the lens is and where it looks (a probe's read: the films' framing measured, never guessed) */
        cam: () => { camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements;
          return [e[12], e[13], e[14], -e[8], -e[9], -e[10], camera.fov, camera.aspect].map(v => +v.toFixed(3)); } },
      info: () => ({ phase, mark: mark(), t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, busy: play.busy, decOpen, story: storySnap(), world: WORLD.state() }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      /* (M6: the exchange's live sounds, played inside a breath or DON'T MOVE while the film's clock stands: the play's own
         sound, which plays nothing for a sound not yet made) */
      sfx: sfx55, tv: tv55,
      /* (whether the chapter was ever finished: the endings carry the night's game, so they cannot be skipped until it has
         been, as episode 3 chapter 5's films (the 41st seam's own rule)) */
      sealed: () => !!(ctx.sealedBefore && ctx.sealedBefore('e5c5')),
      /* (a probe's handle on the script as the chapter holds it) */
      script: { SECS, LINES, SAID, VOICED },
      films: FILMSAPI,
      hotspots: worldHotspots(hotspots),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
  /* ================================================================ THE FOUR ENDINGS: THEIR CLOCKS AND CUES (masters/v33.0/
     parts/y_endings.js: the plan's 11). Their pictures are c_yfilm.js's (stage.films.end). The registration that names scEndA
     to scEndD stays in z_tail.js. Each a whole story (v21.30), none past the next morning:
       A  "Wait outside. Don't come in until I come out."  she goes; the exchange, alone; she on the corridor's carpet; the
          clerk takes the two key cards without a question; the twelfth floor; her message, "You awake?"
       B  "Come on. We're leaving. Now."  it takes him at the door, she pulling at his arm; the exchange from the doorway;
          "What language was that?"; the twelfth floor; her laugh through the wall, too loud
       C  "Stay next to me. If anything goes wrong, shake me."  she shakes him at the fifth answer, as he asked; it breaks the
          exchange halfway; she cries; they wait in the lobby for the light, the night clerk at his desk, she asleep in its
          armchair (R37: strictly platonic; it was his new room)
       D  "It's just the pipes. Swap rooms with me and go to sleep."  she in his room, alone with it on the other side of the
          wall; her knocks, her scream; "It wasn't the pipes. You knew."; a room on another floor; breakfast for one
     Then the engine's line under the card (zv55A to zv55D: the plan's 10) and the lesson card (DATA.core: the plan's 12).
     EVERY CLOCK is built by tl() from SECS (v5.15), at the scene's start, from what the night left (the plan's 9.4: the
     ledger, read off the stage); every line a literal cue the warm scan can read (v10.2), none past the film's last track
     (v12.3). THE M1 SKELETON: the lines in order over their places; THE EXCHANGE (the plan's 9.5) is M6's */
  /* a line shown where its take has not landed: its words at the foot of the screen for its length, from its own start */
  function capAt(api, t, name) {
    const L = LINES[name]; if (!L) { console.warn('e5c5: no line ' + name); return; }
    if (!Number.isFinite(t)) return;
    api.step(t, () => { const K = api.kit; if (K && K.captions) K.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.3, text: L[2], sub: WHO[L[0]] || '' }]); });
  }
  /* WHAT THE NIGHT LEFT (the plan's 9.4), read off the stage as the ending begins */
  const ledgerOf = (api) => new Set((api && api.stage && api.stage.ledger) ? api.stage.ledger() : []);
  const has = (L, c) => L.has(c);
  /* THE EXCHANGE, PLAYED (M6, CP6.2; the plan's 9.5, the case's heart, in all four endings; R28 and R29, 20 Dec 2026: no more
     held breaths). SEVEN ANSWERS: six of them ANSWER IT (the echo kind: the wall knocks a rhythm on the glass and speaks its
     own language; he taps the same rhythm back, a whispered syllable of the voice in his mouth a tap; a round answered
     pushes the shape back, a dot let pass cracks the glass, Sanity -1, a round lost Sanity -4, every round faster: the loop
     below), each answered on by the voice in his mouth for `ans` seconds of the film (the white at the edges of his sight
     brightening). AT THE FIFTH,
     DON'T MOVE (the hold kind's ring, 8 s, the film running on under it while the shape presses out of the glass toward
     him): held, it sinks back; flinched, the glass cracks where it touched, Sanity -10, and it comes again (a second DON'T
     MOVE, 6 s). After the seventh, THE QUIET; then (A, B, D) the hook the night loosened gives: QUICK "Catch it" (caught:
     set down face in; missed: it drops onto the dressing table and the glass breaks); then THE INSTINCT, CHANGE THE ROOM,
     pressed (never a timer). EACH ENDING'S OWN: B, Cheryl pulls his arm and says his name as the second answer begins;
     C, she shakes him at the fifth as he asked: the shape snaps back, the mirror lurches off a hook (QUICK at once), then it
     takes him again with a second DON'T MOVE; D, her knocks through the wall just as he must answer the second and third,
     her scream through the wall at the fifth. "Hello?" (the ledger's H) makes the first two rounds faster; A with the pipes
     (P) has her argue at the door and a QUICK to open it for her (missed: the first round is faster). Sanity at 12 or under:
     he blacks out, and the rest runs without him (the plan's 9.6) */
  const EXCH = { fast: 0.88, ans: 3.4, dm: 8.0, dm2: 6.0, held: 4, miss: 1, flinch: 10, floor: 12, close: 1.15 };
  /* each ending's clock from its ledger: the connection (@link), the seven answers (@a1 to @a7, the fifth DON'T MOVE at
     @dm and @dm2), the quiet (@quiet), the hook and its catch (@hook, @catch), the instinct (@change), the lobby (@lobby)
     and what comes after (@after) */
  /* THE THEVADA'S VOICE (M8, CP8.2; the plan's 4.5 and 14): his own voice in words of no language, never captioned, each
     answer a different take of the pool (POOLS.tv) and never the same twice running; each ending begins the pool at its own
     place, so the four hear different words (the same on a replay). An answer lasts its take and a breath after it, never
     less than EXCH.ans; a take not yet landed passes in EXCH.ans, as before. At DON'T MOVE the voice speaks to the shape,
     close (zv55v11; not in C, where she shakes him out of it at 2.4 s), and the fifth answer, or the second DON'T MOVE, is
     zv55v12 */
  const TV_FROM = { A: 0, B: 2, C: 4, D: 6 };
  function tvTakes(k) { const P = POOLS.tv || [], o = {}; [1, 2, 3, 4, 6, 7].forEach((i, j) => { o[i] = P.length ? P[((TV_FROM[k] || 0) + j) % P.length] : null; }); return o; }
  const tvSecs = (n) => (n && VOICED.has(n) && Number.isFinite(SECS[n])) ? SECS[n] : 0;
  const ansLen = (k, i) => Math.max(EXCH.ans, tvSecs(tvTakes(k)[i]) + 0.3);
  const dm2Len = () => Math.max(EXCH.dm2, tvSecs('zv55v12') + 0.25);
  function endClock(k, L) {
    const P = has(L, 'P'), X = has(L, 'X');
    const link = [['@link'], [0.6], ['zv55l1', 0.5],
      ['@a1'], [ansLen(k, 1)], ['zv55l2', 0.4],
      ['@a2'], [ansLen(k, 2)], ['@a3'], [ansLen(k, 3)], ['@a4'], [ansLen(k, 4)],
      ['zv55l3', 0.3], ['@dm'], [EXCH.dm + 0.8], ['@dm2'], [dm2Len() + 0.8],
      ['@a6'], [ansLen(k, 6)], ['@a7'], [ansLen(k, 7)],
      ['@quiet'], [0.8], ['zv55q1', 0.5]].concat(k === 'C' ? [] : (k === 'B' ? [['@walkin'], [4.4]] : []).concat([['@hook'], [1.3], ['@catch'], [1.5]]), [['zv55q2', 0.4], ['@change'], [0.8]]);
    let list;
    /* (M7: the gaps the staging needs: A, her walk out of the room after "Go." (with the pipes, he walks her to the door and back);
       B, the two of them to the door; D, her walk out; A and D, his walk out to the corridor after the instinct (@out); B, his
       walk across the room to the glass in the quiet (@walkin). Each a walk at a walker's pace: c_yfilm.js endPic) */
    if (k === 'A') list = [['ch55a1', 0.6], ['ch55a2', 0.4], ['zv55a1', P ? 4.6 : 4.0]].concat(P ? [['ch55a9', 0.4], ['zv55a9', 0.3], ['@door'], [2.0]] : [])
      .concat([['zv55a2', 0.8]], link, [['@out'], [5.2], ['ch55a3', 0.4], ['zv55a3', 0.3], ['ch55a4', 0.4], ['zv55a4', 0.8], ['@lobby'], [0.8], ['ck55a1', 0.4]],
              X ? [['ck55a2', 0.4]] : [], [['ch55a5', 0.8], ['@after'], [1.2], ['ch55a6', 0.6], ['zv55a5', 0.6], ['ch55a7', 0.6], ['zv55a6', 1.6], ['@black']]);
    else if (k === 'B') list = [['ch55b1', 4.2], ['ch55b2', 0.6]].concat(link, [['ch55b4', 0.4], ['zv55b1', 0.4], ['ch55b5', 0.4], ['zv55b2', 0.8], ['@lobby'], [0.8], ['ck55b1', 0.4]],
              X ? [['ck55b2', 0.4]] : [], [['@after'], [1.0], ['zv55b3', 0.8], ['ch55b6', 1.6], ['@black']]);
    /* (C: her question asked at the desk, then her asleep in the lobby's armchair: build 38 had her ask it over the picture of her
       already asleep. R37, 21 Dec 2026: "Can we stay down here? Just until it's light.", the two of them in the lobby with the
       night clerk till the morning, never in his room) */
    else if (k === 'C') list = [['ch55c1', 0.4], ['zv55c1', 0.6]].concat(link, [['ch55c3', 0.5], ['zv55c2', 0.8], ['@lobby'], [0.8], ['ch55c4', 1.4], ['@after'], [0.8],
              ['zv55c3', 1.6], ['@black']]);
    else list = [['ch55d1', 0.4], ['zv55d1', 0.5]].concat(has(L, 'P') ? [['ch55d2', 7.2]] : [['ch55d9', 0.4], ['ch55d8', 7.2]], link,
              [['@out'], [3.4], ['ch55d3', 0.5], ['ch55d4', 0.6], ['zv55d2', 0.8], ['@lobby'], [0.6], ['ch55d5', 0.3], ['ck55d1', 0.8], ['zv55d3', 0.8], ['@after'], [1.4], ['ch55d6', 1.6], ['@black']]);
    const T = tl(0.8, list); T.end = T.black + 1.6;
    /* (the lines said INSIDE the exchange, at its own moments: B's "Zav. Please." as the second turn begins; C's "Zav! Zav,
       wake up!" as she shakes him at the fifth) */
    if (k === 'B') T.ch55b3 = T.a2;
    if (k === 'C') T.ch55c2 = T.dm + 2.4;
    return T;
  }
  function exchange(k, c, api, T, L) {
    const { rawK } = api, K = api.kit, S = api.stage, EX = S.films.ex, REC = S.films.rec, D = DATA.words;
    const first = !(S.sealed && S.sealed());
    /* (every moment at a time the clock really has: a time that is not a number is said on the console and left out, never
       run at the film's first frame, which is what an unnamed moment did on its first build) */
    const ok = (t, what) => { if (Number.isFinite(t)) return true; console.warn('e5c5: the exchange has no time for ' + what); return false; };
    const step = (t, fn) => { if (ok(t, 'a step')) api.step(t, fn); };
    const tr = (t0, t1, fn, e) => { if (ok(t0, 'a track') && ok(t1, 'a track')) api.tr(t0, t1, fn, e); };
    const waitAt = (t, o, done) => { if (ok(t, 'a moment')) api.eventWait(t, o, done); };
    const fine = typeof document !== 'undefined' && !!(document.body && document.body.classList.contains('finePtr'));
    const snd = (n, v = 0.8, pan = 0) => { if (S.sfx) S.sfx(n, v, pan); };
    const now = () => performance.now() / 1000;
    const sane = () => { const v = K && K.stat ? K.stat('sanity') : 100; if (v != null && v <= EXCH.floor && !EX.black) { EX.black = true; REC.black = true;
      snd('u55blackout', 0.9, 0); if (K && K.edge) K.edge({ color: [255, 255, 255], k: 1, secs: 1.2, cine: true }); } };
    /* the connection: the white comes in at the edges of his sight; the room's own voice will speak through the glass */
    /* (a crack only ever grows: a smaller crackS is a larger crack, 3 a hand's width, 0.66 the whole glass) */
    const crackTo = (sz) => { EX.crackS = EX.crack ? Math.min(EX.crackS, sz) : sz; EX.crack = 1; };
    /* ONE TRACK DRAWS THE EXCHANGE, from the film's own clock and what he has done (a film calls every track it has passed on
       every frame with the clock's time, so a track of its own for each piece kept writing its last value over everything
       after it: the shape stayed full on the glass to the end, build 33). While a round of ANSWER IT is open the film's clock
       stands, and the round's own knocks and taps move the glass on the wall clock (EX.echo, EX.bangAt, EX.tapAt, EX.epT) */
    const TV = tvTakes(k);
    const ANS = [1, 2, 3, 4, 6, 7].filter(i => Number.isFinite(T['a' + i])).map(i => ({ at: T['a' + i], len: ansLen(k, i) }));
    const sm = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
    const voiceAt = (t) => {
      for (const a of ANS) if (t >= a.at && t < a.at + a.len) return Math.sin(Math.PI * (t - a.at) / a.len);
      /* (the fifth answer, where the shape sank back with no flinch: the voice answers it) */
      if (Number.isFinite(T.dm2) && !EX.flinch && t >= T.dm2 && t < T.dm2 + dm2Len()) return Math.sin(Math.PI * (t - T.dm2) / dm2Len());
      return 0;
    };
    /* (the shape sinks back in 0.7 s, inside the 0.8 s before the next moment: a breath stands the film's clock, and a shape
       still half out as it opened stood there all through the answer, build 34) */
    const pressAt = (t) => {
      const DM = T.dm, DM2 = T.dm2, d1 = EXCH.dm, d2 = EXCH.dm2;
      if (!(t >= DM)) return 0;
      if (k === 'C') {
        if (t < DM + 2.4) return 0.6 * sm((t - DM) / 2.4);
        if (t < DM2) return 0;
        if (t < DM2 + d2) { const f = EX.flinch2At; return f != null && t >= f ? Math.max(0.3, 1 - (t - f) * 0.6) : 0.9 * sm((t - DM2) / d2); }
        return Math.max(0, 0.9 * (1 - (t - DM2 - d2) / 0.7));
      }
      const f1 = EX.flinch1At, f2 = EX.flinch2At;
      if (t < DM + d1) return f1 != null && t >= f1 ? Math.max(0.35, 1 - (t - f1) * 0.6) : 0.92 * sm((t - DM) / d1);
      if (t < DM2) return f1 != null ? 0.35 : Math.max(0, 0.92 * (1 - (t - DM - d1) / 0.7));
      if (f1 == null) return 0;
      if (t < DM2 + d2) return f2 != null && t >= f2 ? Math.max(0.3, 1 - (t - f2) * 0.6) : 0.35 + 0.57 * sm((t - DM2) / d2);
      return Math.max(0, 0.92 * (1 - (t - DM2 - d2) / 0.7));
    };
    tr(T.link, T.end, (kk, t) => {
      EX.lastT = t;
      /* (no Skip while a moment of it is up: its panel stands at the foot, where the button is, and a skip there would throw
         the moment away; none at all the first time through) */
      c.noSkip = first || !!(K && K.eventActive && K.eventActive());
      EX.voice = t >= T.link && t < T.quiet ? voiceAt(t) : 0;
      if (t >= T.lobby) { if (EX.on) { EX.on = false; EX.shake = 0; EX.ripple = 0; EX.press = 0; EX.ep = 0; EX.epT = 0; EX.ans = 0; if (K && K.edge) K.edge(null); } return; }
      EX.on = true;
      /* the white at the edges of his sight: there through the whole exchange, brighter as the voice in his mouth answers,
         gone in the quiet; all of it in a black-out */
      /* ANSWER IT's own motion, on the wall clock (the film's stands while a round is open): each knock shakes the mirror and
         ripples its glass, each tap of his answer ripples it and flashes the white at his sight's edges; the shape presses out
         of the glass as the call goes on (EX.epT) and is pushed back as he answers; after a round it eases back (a round lost:
         from a surge); his answer's turn (EX.ans) brings his chant up under it (c_yfilm.js endBeds) */
      const w = now(), wdt = Math.min(0.1, Math.max(0, w - (EX.ewLast || w))); EX.ewLast = w;
      const kb = Math.exp(-(w - EX.bangAt) * 6), kt = Math.exp(-(w - EX.tapAt) * 8);
      EX.ep += (EX.epT - EX.ep) * (1 - Math.exp(-wdt / 0.14));
      if (!EX.echo && EX.epT > 0) EX.epT = Math.max(0, EX.epT - wdt * 0.55);
      EX.ans = EX.cue ? Math.min(1, EX.ans + wdt * 4) : Math.max(0, EX.ans - wdt * 1.5);
      let white = t >= T.quiet ? Math.max(0, 0.3 * (1 - (t - T.quiet) / 1.6)) : 0.3 + 0.45 * voiceAt(t) + (EX.echo ? 0.3 * kt : 0);
      if (EX.black) white = 1;
      if (K && K.edge) K.edge({ color: [255, 255, 255], k: Math.min(1, white), secs: 0.01, cine: true });
      if (EX.echo) { EX.shake = 0.85 * kb; EX.ripple = Math.max(0.95 * kb, 0.55 * kt); }
      else { EX.shake = 0; EX.ripple = t < T.quiet ? 0.25 * voiceAt(t) : 0; }
      EX.press = Math.max(pressAt(t), EX.ep);
      /* the mirror on its hooks: C's lurch at the fifth; A, B and D's hook giving in the quiet, then caught or fallen */
      if (k === 'C') {
        if (t < T.dm + 2.4) EX.tilt = 0;
        else if (REC.mirror === true) EX.tilt = 0;
        else if (REC.mirror === false) { EX.tilt = 0.3; EX.crack = 1; EX.crackS = 0.66; EX.pc = [0.47, 0.55]; }
        else EX.tilt = 0.24;
      } else if (Number.isFinite(T.hook)) {
        if (t < T.hook) EX.tilt = 0;
        else if (t < T.catch) EX.tilt = 0.22 * sm((t - T.hook) / (T.catch - T.hook));
        else { const u = t - T.catch;
          if (REC.mirror === true) { if (u >= 0.25) { EX.pose = 'in'; EX.tilt = 0; } else EX.tilt = 0.22; }
          else if (REC.mirror === false) {
            if (u < 0.3) EX.tilt = 0.22 + 0.48 * (u / 0.3);
            else { if (EX.pose !== 'broken') snd('u55break', 1.0, -0.3); EX.pose = 'broken'; EX.tilt = 0; EX.crack = 1; EX.crackS = 0.66; EX.pc = [0.47, 0.55]; } }
          else EX.tilt = 0.22; }
      }
    }, rawK);
    /* A, with the pipes: she argues at the door; a QUICK to open it for her before it takes him */
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) every quick moment made big as it opens (the film slowed, the colour
       draining, his heart: c_yfilm.js quickOpen) and taught, with START, at the first of the sitting */
    const quickAt = (at, o, done, back = 0) => { o.slow = S.films.QUICKSLOW; step(at, () => { if (!c.skipped) S.films.quickOpen(K, o, back); });
      waitAt(at, o, (r) => { S.films.quickShut(K, back); done(r); }); };
    if (Number.isFinite(T.door)) {
      const D0 = S.films.films.doorAt();
      quickAt(T.door, { kind: 'timed', ring: true, demo: 'quick', at: D0, word: fine ? D.quickDoorKey : D.quickDoor, open: 0, close: EXCH.close, guard: 0.15 },
        (r) => { REC.door = !!(r && r.ok); if (!REC.door) EX.late = true; });
    }
    /* SIX ROUNDS OF ANSWER IT; the fifth answer is DON'T MOVE (R28 and R29, 20 Dec 2026: "the mini game of holding the circle
       while banging is seriously lame and not fun at all, its extremely draggy and pointless"; his tap, "Answer it beat for
       beat": "It bangs and speaks a phrase; you tap the same rhythm back as the Thevada answers through your mouth. Faster
       each round. Good answers push it back into the glass; misses crack the glass and cost sanity"). Each round the wall
       knocks its rhythm on the glass (a knock a dot, its three knocks in turn) and speaks a phrase of its own language as it
       begins; then he taps the same rhythm back, each tap a syllable of the voice in his mouth (Na, Mo, Sa, Ra: every answer
       begins "Na... mo"). A round answered pushes the shape back into the glass and the wall recoils; a dot let pass cracks
       the glass a little more and costs EXCH.miss; a round lost costs EXCH.held, the shape surging and the wall snarling.
       Every round more knocks in about the same time (ROUND). He said "Hello?" to the wall (H): its first two rounds come
       faster (EXCH.fast); in A, the door not opened for her: the first. The engine's kind (`echo`, the ninety-third seam)
       keeps the round's clock and grades each tap by its own time stamp; the film's clock stands while a round is open */
    const ROUND = { 1: [0, 0.6, 1.2], 2: [0, 0.5, 0.75, 1.25], 3: [0, 0.4, 0.8, 1.0, 1.4], 4: [0, 0.35, 0.55, 0.9, 1.25, 1.45],
                    6: [0, 0.3, 0.45, 0.75, 1.05, 1.2, 1.5], 7: [0, 0.25, 0.4, 0.65, 0.8, 1.05, 1.3, 1.45] };
    const RAP = ['u55rap1', 'u55rap2', 'u55rap3'], WALL = ['u55wall1', 'u55wall2', 'u55wall3'], TEP = ['u55tep1', 'u55tep2', 'u55tep3', 'u55tep4'];
    for (const i of [1, 2, 3, 4, 6, 7]) {
      const at = T['a' + i]; if (!Number.isFinite(at)) continue;
      /* (R32 and R33, 21 Dec 2026: the AAA pass's C1) THE ROUND ON THE GLASS: the line at the foot of the screen off (the echo
         kind's `bare`), each knock a mark on the glass where it lands (c_yfilm.js exMarks), a ring closing on each as his
         answer to it comes due; in the last two rounds the knocks move into the room, the headboard, the ceiling, the door,
         and he answers by ear, the marks rising on the glass only as his turn comes */
      const o = { kind: 'echo', beats: ROUND[i].slice(), low: true, hold: 0.7, bare: true };
      if (i === 1) Object.assign(o, { label: D.echoTitle, brief: fine ? D.echoBriefKey : D.echoBrief, demo: 'echoglass' });
      let taps = 0;
      const EAR = i >= 6, EPAN = [0.75, -0.05, -0.8];
      o.onFrame = (ph, h, sh) => { EX.eph = ph; EX.eh = h; EX.esh = sh; };
      o.onCall = (b, n) => { snd(RAP[b % 3], 0.95, EAR ? EPAN[b % 3] : -0.35); if (b === 0) snd(WALL[(i - 1) % 3], 0.9, -0.3);
        if (!EAR && EX.mk && EX.mk[b]) EX.mk[b].callAt = now();
        EX.bangAt = now(); EX.epT = Math.min(0.62, 0.18 + 0.44 * (b + 1) / n); };
      /* (his breath drawn as the voice in his mouth is about to answer) */
      o.onCue = () => { EX.cue = true; snd('u55inhale', 0.6, 0);
        /* D: her knock through the wall just as he must answer; B: she pulls at his arm as the second answer begins */
        if (k === 'D' && (i === 2 || i === 3)) snd('u55knock', 0.9, 0.7);
        if (k === 'B' && i === 2 && !EX.pulled) { EX.pulled = true; EX.jolt = 1; EX.joltAt = now(); } };
      o.onTap = (b, g) => { EX.tapAt = now(); if (b < 0) return;
        if (EX.mk && EX.mk[b]) { EX.mk[b].hitAt = now(); EX.mk[b].g = g; }
        snd(TEP[taps++ % TEP.length], g === 'perfect' ? 0.95 : 0.8, 0);
        EX.epT = Math.max(0, EX.epT - 0.55 / o.beats.length); };
      o.onMiss = (j) => { REC.missed++; EX.hurtAt = now(); if (EX.mk && EX.mk[j]) EX.mk[j].missAt = now(); crackTo(Math.max(1.8, 3.4 - 0.2 * REC.missed)); snd('u55shard', 0.5, -0.25);
        if (K && K.award) K.award('sanity', -EXCH.miss, { minigame: true }); sane(); };
      /* (its knocks set as the round opens, from what the night has left; a black-out lets every round go at once) */
      step(at, () => {
        const f = (has(L, 'H') && i <= 2) || (i === 1 && EX.late) ? EXCH.fast : 1;
        o.beats = EX.black ? [] : ROUND[i].map(b => b * f);
        EX.echo = true; EX.cue = false; EX.pc = [0.44, 0.6]; taps = 0;
        EX.rn = [1, 2, 3, 4, 6, 7].indexOf(i) + 1;          // (R33's E2: which round this is, 1 to 6: the music rises with it, c_yfilm.js endBeds)
        /* (the marks in a loose ring round where the shape presses, clockwise from the top, a little off true each, inside the
           glass's edges) */
        { const n = o.beats.length, a0 = 1.6 + 0.37 * i;
          EX.mk = o.beats.map((b, j) => { const hj = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453, rj = hj - Math.floor(hj), a = a0 - j * (2 * Math.PI * 0.82 / Math.max(1, n)) + (rj - 0.5) * 0.3;
            return { x: Math.max(0.14, Math.min(0.86, 0.44 + Math.cos(a) * (0.22 + 0.06 * rj))), y: Math.max(0.16, Math.min(0.86, 0.6 + Math.sin(a) * (0.26 + 0.05 * rj))),
                     seed: rj, byEar: EAR, callAt: null, hitAt: null, missAt: null, g: null }; });
          EX.mkEnd = -9; EX.eph = ''; EX.eh = 0; EX.esh = null; }
      });
      waitAt(at, o, (r) => {
        EX.echo = false; EX.cue = false; EX.mkEnd = now();
        if (EX.black || !r || r.aborted || !o.beats.length) { EX.epT = 0; return; }
        /* answered: the wall recoils and the glass settles; lost: it snarls, the glass cracks, he gasps as the shape surges */
        if (r.ok) { REC.clean++; EX.epT = 0; snd('u55wallback', 0.85, -0.3); snd('u55bangstop', 0.5, -0.3); return; }
        REC.held++; EX.hurtAt = now(); EX.epT = 0.85; snd('u55wallsnarl', 0.95, -0.3); snd('u55crack', 0.9, -0.2); snd('u55gasp', 0.8, 0); crackTo(Math.max(1.6, 2.8 - 0.35 * REC.held));
        if (K && K.award) K.award('sanity', -EXCH.held, { minigame: true }); sane();
      });
      /* (CP8.2) the voice in his mouth answers on, once the round is over */
      step(at + 0.05, () => { if (!c.skipped && TV[i] && S.tv) S.tv(TV[i], 1.0); });
    }
    /* DON'T MOVE AT THE FIFTH (C: she breaks it, the catch at once, and the second always comes). (2.5 s to put a finger
       down: the second comes with no warning after the first, and 1.8 was a scramble) */
    /* (M9, the plan's 17.6: DON'T MOVE read against a real thumb. 8 CSS pixels on a phone is 1.3 mm of glass, and a thumb resting
       on a screen for eight seconds moves its touch's middle by 1 to 2 mm as its contact flattens and lifts, with no flinch in
       it: 14 (2.3 mm) lets a still thumb through, and the startle the probe makes, 26 (4.3 mm), still fails; a mouse held
       still keeps 6) */
    /* (R33, the AAA pass's C2: "DON'T MOVE by the phone itself") on a phone whose motion sensor is sending, the phone's own
       turning judges it (the engine's ninety-seventh seam, `motion`): past 45 degrees a second for an eighth of a second is a
       flinch; anywhere else the finger, as before */
    const dmOpts = (secs) => ({ kind: 'hold', ring: true, secs, grace: 2.5, drift: fine ? 6 : 14, lookTol: 0.06, prompt: fine ? D.stillKey : D.stillTouch, label: D.stillWord, low: true, motion: { limit: 45 } });
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) DON'T MOVE taught where it first comes, with START: the film held on the
       moment the shape is about to press out (a brief of its own: the night's card no longer teaches it) */
    waitAt(T.dm - 0.05, { kind: 'guard', label: D.stillWord, demo: 'still', brief: fine ? D.stillBriefKey : D.stillBrief, motion: true }, () => {});
    step(T.dm, () => { if (K && K.pulse) K.pulse({ bpm: 118, erratic: 0.25, secs: 1.2, sound: 'u55heart', vol: 0.6 }); if (K && K.chill) K.chill(0.4, { secs: 1.5, cine: true }); EX.pc = [0.44, 0.6]; });
    /* (M8) the glass under the pressure as the shape presses out of it */
    step(T.dm + 0.6, () => snd('u55bulge', 0.8, -0.2));
    /* (CP8.2) the voice speaking to the shape as it presses out, close (C: she shakes him out of it at 2.4 s, so it does not
       begin there); the fifth answer, or the voice through the second DON'T MOVE, at dm2 in all four */
    if (k !== 'C') step(T.dm + 0.15, () => { if (!c.skipped && S.tv) S.tv('zv55v11', 0.9); });
    step(T.dm2 + 0.1, () => { if (!c.skipped && S.tv) S.tv('zv55v12', 0.95); });
    if (k !== 'C') {
      step(T.dm, () => { if (c.skipped || EX.black || !K || !K.event) return;
        K.event(dmOpts(EXCH.dm)).then((r) => { if (r && r.aborted) return; if (r && r.ok) return;
          EX.flinch = true; EX.flinch1At = EX.lastT; REC.flinch++; crackTo(3.0); snd('u55crack', 1.0, -0.2); snd('u55shard', 0.55, -0.25);
          if (K.award) K.award('sanity', -EXCH.flinch, { minigame: true }); sane(); }); });
      /* D: her scream through the wall while he must not move */
      if (k === 'D') step(T.dm + 4.2, () => snd('u55scream', 1.0, 0.75));
      /* the second: only after a flinch; else the shape sinks back and the fifth answer is the voice's */
      step(T.dm2, () => { if (!EX.flinch) return; if (c.skipped || EX.black || !K || !K.event) return;
        K.event(dmOpts(EXCH.dm2)).then((r) => { if (r && (r.ok || r.aborted)) return; EX.flinch2At = EX.lastT; REC.flinch++; crackTo(2.0); snd('u55crack', 1.0, -0.2); snd('u55shard', 0.5, -0.25);
          if (K.award) K.award('sanity', -EXCH.flinch, { minigame: true }); sane(); }); });
    } else {
      /* C: the shape presses; at 2.4 s she shakes him: it snaps back, the mirror lurches off a hook, QUICK at once */
      step(T.dm + 2.4, () => { EX.jolt = 1.2; EX.joltAt = now(); snd('u55creak', 0.9, -0.3); });
      step(T.dm + 2.9, () => snd('u55quick', 0.8, 0));
      quickAt(T.dm + 2.9, { kind: 'timed', ring: true, demo: 'quick', at: S.films.films.hookAt(), word: fine ? D.quickMirrorKey : D.quickMirror, open: 0, close: EXCH.close, guard: 0.15 },
        (r) => { REC.mirror = !!(r && r.ok); if (!REC.mirror) snd('u55break', 1.0, -0.3); else snd('u55catch', 0.9, -0.3); }, 0.4);
      step(T.dm2, () => { if (c.skipped || EX.black || !K || !K.event) return;
        K.event(dmOpts(EXCH.dm2)).then((r) => { if (r && (r.ok || r.aborted)) return; EX.flinch = true; EX.flinch2At = EX.lastT; REC.flinch++; crackTo(3.0); snd('u55crack', 1.0, -0.2);
          if (K.award) K.award('sanity', -EXCH.flinch, { minigame: true }); sane(); }); });
    }
    step(T.a6, () => { if (K && K.pulse) K.pulse(null); if (K && K.chill) K.chill(0, { secs: 1.2, cine: true }); });
    /* (R33, 21 Dec 2026: the AAA pass's E2) A HELD HUSH BEFORE EACH BIG MOMENT: the world's sound drawn down and closed (the
       engine's forty-eighth seam; the voices are off its bus and stay clear) a breath before the shape presses out and before
       the mirror's hook gives, let go the instant it comes; and (E3) his own held breath under DON'T MOVE and the catch */
    const hush = (on, secs) => { if (K && K.hush) K.hush(on ? 0.85 : 0, on ? { secs, floor: 0.35 } : { secs }); };
    step(T.dm - 1.3, () => { if (!c.skipped && !EX.black) hush(true, 0.5); EX.zbT = 0.7; });
    step(T.dm, () => hush(false, 0.12));
    step(T.dm + EXCH.dm + 0.5, () => { if (!EX.flinch) EX.zbT = 0; });
    step(T.dm2, () => { EX.zbT = EX.flinch ? 0.7 : EX.zbT; });
    step(T.dm2 + dm2Len() + 0.4, () => { EX.zbT = 0; });
    if (Number.isFinite(T.hook)) {
      step(T.hook - 1.1, () => { if (!c.skipped && !EX.black) hush(true, 0.4); EX.zbT = 0.55; });
      step(T.hook, () => hush(false, 0.12));
      step(T.catch + 0.8, () => { EX.zbT = 0; });
    }
    /* (E3) her swallowed sob after what she says through her tears (C) and after "You knew." (D) */
    if (k === 'C' && Number.isFinite(T.ch55c3)) step(T.ch55c3 + (SECS.ch55c3 || 2.5) + 0.15, () => snd('u55sob', 0.75, 0.1));
    if (k === 'D' && Number.isFinite(T.ch55d4)) step(T.ch55d4 + (SECS.ch55d4 || 2.5) + 0.2, () => snd('u55sob', 0.7, 0));
    /* THE HOOK GIVES, QUICK "Catch it" (A, B, D) */
    if (Number.isFinite(T.hook)) {
      step(T.hook, () => snd('u55creak', 0.9, -0.3));
      step(T.hook + 0.7, () => snd('u55slide', 0.8, -0.3));
      step(T.catch, () => snd('u55quick', 0.8, 0));
      quickAt(T.catch, { kind: 'timed', ring: true, demo: 'quick', at: S.films.films.hookAt(), word: fine ? D.quickMirrorKey : D.quickMirror, open: 0, close: EXCH.close, guard: 0.15 },
        (r) => { REC.mirror = !!(r && r.ok); if (REC.mirror) snd('u55catch', 0.9, -0.3); });
    }
    /* (M8) A's door with the pipes: its mark */
    if (Number.isFinite(T.door)) step(T.door, () => snd('u55quick', 0.8, 0));
    /* (M8) the quiet: a long breath out */
    step(T.quiet + 0.2, () => snd('u55exhale', 0.85, 0));
    /* THE INSTINCT: CHANGE THE ROOM, pressed (never a timer: it waits as long as it must, and gives itself after 45 s
       so nothing locks) */
    waitAt(T.change, { kind: 'tap', button: D.changeRoom, prompt: D.changeWhy, secs: 45, low: true }, (r) => { REC.changed = !!(r && r.ok); if (REC.changed) snd('u55change', 0.9, 0); });
    step(T.lobby, () => { if (K && K.pulse) K.pulse(null); if (K && K.chill) K.chill(0, { secs: 0.3 }); if (K && K.hush) K.hush(0, { secs: 0.2 }); EX.zbT = 0; });
  }
  /* CHERYL AT THE END (the plan's 9.6: never a number on the screen; read by the card and the endings): from the answer
     first (A calm, B shaken, C frightened, D gone home: she leaves in the morning), then a step worse for each thing she
     went through: he said "Hello?" to the wall in front of her (H), she fell (X), he blacked out in front of her; never
     "gone home" but in D, whose own story has her go */
  function herState(k, L, REC) {
    if (k === 'D') return 3;
    return Math.min(2, { A: 0, B: 1, C: 2 }[k] + (L.has('H') ? 1 : 0) + (L.has('X') ? 1 : 0) + (REC && REC.black ? 1 : 0));
  }
  /* THE NIGHT, THE CARD (the plan's 9.6; CP6.3): opened over the ending's last picture, before its black (the film waits on
     it): the breaths let go in time, DON'T MOVE, the quick moments (catching her, the mirror, A's door), the glimpses, how
     Cheryl is, and a rank: S every one right, A one wrong, B finished, C blacked out; the best kept on this device (a browser
     that keeps nothing shows none). A card, the briefing-only kind (`guard`), its button CONTINUE */
  const BEST55 = 'mz.e5c5.nightBest';
  function nightCard(k, api, T, L) {
    const S = api.stage, REC = S.films.rec, W = DATA.words;
    const o = { kind: 'guard', label: W.cardTitle, demo: 'night', brief: '', briefButton: W.cardGo };
    api.step(T.black, () => {
      const quick = [!L.has('X')].concat(REC.mirror == null ? [] : [REC.mirror], REC.door == null ? [] : [REC.door]);
      const inTime = quick.filter(Boolean).length, wrong = (6 - REC.clean) + REC.flinch + (quick.length - inTime);   // (six rounds of ANSWER IT: the fifth answer is DON'T MOVE)
      const rank = REC.black ? 'C' : wrong === 0 ? 'S' : wrong === 1 ? 'A' : 'B', ord = { S: 0, A: 1, B: 2, C: 3 };
      let old = null; try { old = localStorage.getItem(BEST55); } catch (e) { old = null; }
      if (old && !(old in ord)) old = null;
      if (!old || ord[rank] < ord[old]) { try { localStorage.setItem(BEST55, rank); } catch (e) { /* kept nowhere: shown none */ } }
      const best = old && ord[old] < ord[rank] ? old : null;
      /* (R33, the AAA pass's D4: "the night's map at its end: every choice and moment drawn as a road (his own lit, the roads
         not taken shown locked), each moth and what it changed, then the rank") THE NIGHT AS A ROAD (the engine's ninety-ninth
         seam, `map`): his two choices, each with the road he did not take locked under it and what it changed; catching her;
         his answer, the three he did not give locked under it; how Cheryl is; how he played, on one line (the knocking,
         holding still, the quick moments, the visions: six rows, so a small phone's window holds the road); then the rank,
         the card's own words */
      const H = L.has('H'), P = L.has('P'), X = L.has('X'), seen = ['1', '2', '3'].filter(c => L.has(c)).length;
      const ans = (DATA.choices || []).find(c => c.k === k), others = (DATA.choices || []).filter(c => c.k !== k).map(c => c.text);
      o.map = [
        { what: W.mapRoom, took: H ? W.pickHello : W.pickQuiet, not: H ? W.pickQuiet : W.pickHello, note: H ? W.mapHelloNote : null, good: true },
        { what: W.mapDoor, took: P ? W.pickPipes : W.pickTruth, not: P ? W.pickTruth : W.pickPipes, note: P ? W.mothPipes : W.mothTruth, good: true },
        { what: W.mapFall, took: X ? W.mapFell : W.mapCaught, good: !X },
        { what: W.mapAnswer, took: ans ? ans.text : '', not: others, good: true },
        { what: W.mapHer, took: (s => s.charAt(0).toUpperCase() + s.slice(1) + '.')(W.herStates[herState(k, L, REC)]) },
        { what: W.mapPlayed, took: W.mapScores.replace('{e}', String(REC.clean)).replace('{q}', String(inTime)).replace('{m}', String(quick.length)).replace('{v}', String(seen))
            + ' ' + (REC.flinch === 0 ? W.mapHeld : REC.flinch === 1 ? W.mapMoved1 : W.mapMoved.replace('{n}', String(REC.flinch))), good: wrong === 0 }
      ].concat(REC.black ? [{ what: W.mapBlack, took: W.cardBlack, good: false }] : []);
      o.brief = best ? W.cardRankBest.replace('{r}', rank).replace('{b}', best) : W.cardRank.replace('{r}', rank); REC.rank = rank;
    });
    api.eventWait(T.black, o, () => {});
  }
  /* (R33, the AAA pass's C4: the glimpses "flash back when their moment comes ('You saw this.')") A GLIMPSE COMING TRUE, only
     where it was seen (the night's ledger: 1, 2, 3): the mirror off its hook (3) as it begins to slide, before the catch's ring
     (A, B, D: C has no hook); her asleep in the armchair at dawn (2) as C's last place opens; the corridor toward the lift (1)
     as she goes down it in D. As it lands: the vision's own sound, a white flash and a shutter's black blink, the vision's
     look over the picture for a moment and his sight cold at its edges, and the words over it. Given between the ending's
     opening fade and its closing one, so the closing black still stands over everything (a film applies every passed track
     every frame in the order given: endRun) */
  function glimFlash(k, api, T, L) {
    const W = DATA.words, F = api.stage.films, K = api.kit, { fade, step } = api;
    const at = [];
    if (has(L, '3') && k !== 'C' && Number.isFinite(T.hook)) at.push(T.hook + 0.1);
    if (has(L, '2') && k === 'C' && Number.isFinite(T.after)) at.push(T.after + 0.05);
    if (has(L, '1') && k === 'D' && Number.isFinite(T.out)) at.push(T.out + 1.0);
    for (const t of at) {
      api.sfx(t, 'u55glim', 0.7);
      fade(t, t + 0.04, 0, 0.85, '#fff');
      fade(t + 0.04, t + 0.12, 0.85, 0, '#fff');
      fade(t + 0.16, t + 0.19, 0, 0.9);
      fade(t + 0.19, t + 0.27, 0.9, 0);
      step(t, () => { if (F.visionLook) F.visionLook(true, 0.06); if (K && K.chill) K.chill(0.5, { secs: 0.08, cine: true });
        if (K && K.captions) K.captions([{ at: 0, end: 1.15, text: W.glimSaw, sub: '' }]); });
      step(t + 0.75, () => { if (F.visionLook) F.visionLook(false, 0.6); if (K && K.chill) K.chill(0, { secs: 0.6, cine: true }); });
    }
  }
  function endRun(k, c, s, api) {
    const { tr, step, fade, rawK } = api, L0 = ledgerOf(api), T = endClock(k, L0); let F = null;
    /* (the night's game is in every ending: unskippable until the chapter has been finished once) */
    c.noSkip = !(api.stage.sealed && api.stage.sealed());
    api.stage.films.T = T;                                       // (a probe's handle on the ending's clock: tools/probes/e5c5shots.mjs)
    step(0, () => { F = api.stage.films.end(k, T, L0); F.begin(api, s); });
    /* (the exchange first: its one track writes what the frame then draws, in the same frame) */
    exchange(k, c, api, T, L0);
    tr(0, T.end, (kk, t) => { if (F) F.frame(t); }, rawK);
    nightCard(k, api, T, L0);
    fade(0, 0.6, 1, 0);
    glimFlash(k, api, T, L0);
    fade(T.black, T.end - 0.2, 0, 1);
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); if (F) F.end(); });
    c.keepFade = true; c.endFade = 1;
    return T;
  }
  function scEndA(c, s, api) {
    const T = endRun('A', c, s, api);
    for (const n of SAID.endA) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
        if (T.ch55a1 != null) sfx(T.ch55a1, 'ch55a1', 1);
        if (T.ch55a2 != null) sfx(T.ch55a2, 'ch55a2', 1);
        if (T.zv55a1 != null) sfx(T.zv55a1, 'zv55a1', 1);
        if (T.ch55a9 != null) sfx(T.ch55a9, 'ch55a9', 1);
        if (T.zv55a9 != null) sfx(T.zv55a9, 'zv55a9', 1);
        if (T.zv55a2 != null) sfx(T.zv55a2, 'zv55a2', 1);
        if (T.ch55a3 != null) sfx(T.ch55a3, 'ch55a3', 1);
        if (T.zv55a3 != null) sfx(T.zv55a3, 'zv55a3', 1);
        if (T.ch55a4 != null) sfx(T.ch55a4, 'ch55a4', 1);
        if (T.zv55a4 != null) sfx(T.zv55a4, 'zv55a4', 1);
        if (T.ck55a1 != null) sfx(T.ck55a1, 'ck55a1', 1);
        if (T.ck55a2 != null) sfx(T.ck55a2, 'ck55a2', 1);
        if (T.ck55a3 != null) sfx(T.ck55a3, 'ck55a3', 1);
        if (T.ch55a5 != null) sfx(T.ch55a5, 'ch55a5', 1);
        if (T.ch55a6 != null) sfx(T.ch55a6, 'ch55a6', 1);
        if (T.zv55a5 != null) sfx(T.zv55a5, 'zv55a5', 1);
        if (T.ch55a7 != null) sfx(T.ch55a7, 'ch55a7', 1);
        if (T.zv55a6 != null) sfx(T.zv55a6, 'zv55a6', 1);
        if (T.zv55l1 != null) sfx(T.zv55l1, 'zv55l1', 1);
        if (T.zv55l2 != null) sfx(T.zv55l2, 'zv55l2', 1);
        if (T.zv55l3 != null) sfx(T.zv55l3, 'zv55l3', 1);
        if (T.zv55q1 != null) sfx(T.zv55q1, 'zv55q1', 1);
        if (T.zv55q2 != null) sfx(T.zv55q2, 'zv55q2', 1);
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; the new room's card and door; her message */
    { const sfx = api.sfx;
      sfx(T.change - 0.4, 'u55mendA', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendA');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.15, 'u55card', 0.5); sfx(T.after + 0.55, 'u55door', 0.55);
      sfx(T.ch55a6 - 0.7, 'u55phone', 0.6); }
  }
  function scEndB(c, s, api) {
    const T = endRun('B', c, s, api);
    for (const n of SAID.endB) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.ch55b1 != null) sfx(T.ch55b1, 'ch55b1', 1);
        if (T.ch55b2 != null) sfx(T.ch55b2, 'ch55b2', 1);
        if (T.ch55b3 != null) sfx(T.ch55b3, 'ch55b3', 1);
        if (T.ch55b4 != null) sfx(T.ch55b4, 'ch55b4', 1);
        if (T.zv55b1 != null) sfx(T.zv55b1, 'zv55b1', 1);
        if (T.ch55b5 != null) sfx(T.ch55b5, 'ch55b5', 1);
        if (T.zv55b2 != null) sfx(T.zv55b2, 'zv55b2', 1);
        if (T.ck55b1 != null) sfx(T.ck55b1, 'ck55b1', 1);
        if (T.ck55b2 != null) sfx(T.ck55b2, 'ck55b2', 1);
        if (T.zv55b3 != null) sfx(T.zv55b3, 'zv55b3', 1);
        if (T.ch55b6 != null) sfx(T.ch55b6, 'ch55b6', 1);
        if (T.zv55l1 != null) sfx(T.zv55l1, 'zv55l1', 1);
        if (T.zv55l2 != null) sfx(T.zv55l2, 'zv55l2', 1);
        if (T.zv55l3 != null) sfx(T.zv55l3, 'zv55l3', 1);
        if (T.zv55q1 != null) sfx(T.zv55q1, 'zv55q1', 1);
        if (T.zv55q2 != null) sfx(T.zv55q2, 'zv55q2', 1);
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; the new room's card and door */
    { const sfx = api.sfx;
      sfx(T.change - 0.4, 'u55mendB', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendB');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.15, 'u55card', 0.5); sfx(T.after + 0.55, 'u55door', 0.55); }
  }
  function scEndC(c, s, api) {
    const T = endRun('C', c, s, api);
    for (const n of SAID.endC) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.ch55c1 != null) sfx(T.ch55c1, 'ch55c1', 1);
        if (T.zv55c1 != null) sfx(T.zv55c1, 'zv55c1', 1);
        if (T.ch55c2 != null) sfx(T.ch55c2, 'ch55c2', 1);
        if (T.ch55c3 != null) sfx(T.ch55c3, 'ch55c3', 1);
        if (T.zv55c2 != null) sfx(T.zv55c2, 'zv55c2', 1);
        if (T.ch55c4 != null) sfx(T.ch55c4, 'ch55c4', 1);
        if (T.zv55c3 != null) sfx(T.zv55c3, 'zv55c3', 1);
        if (T.zv55l1 != null) sfx(T.zv55l1, 'zv55l1', 1);
        if (T.zv55l2 != null) sfx(T.zv55l2, 'zv55l2', 1);
        if (T.zv55l3 != null) sfx(T.zv55l3, 'zv55l3', 1);
        if (T.zv55q1 != null) sfx(T.zv55q1, 'zv55q1', 1);
        if (T.zv55q2 != null) sfx(T.zv55q2, 'zv55q2', 1);
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; (R37) no card and no door after it: the two of them stay in the lobby
       till it is light, so the morning comes in from the street, the first train far off over the road */
    { const sfx = api.sfx;
      sfx(T.change - 0.4, 'u55mendC', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendC');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.6, 'u55trainfar', 0.4); }
  }
  function scEndD(c, s, api) {
    const T = endRun('D', c, s, api);
    for (const n of SAID.endD) capAt(api, T[n], n);
    for (const n of SAID.link) capAt(api, T[n], n);
    for (const n of SAID.quiet) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.ch55d1 != null) sfx(T.ch55d1, 'ch55d1', 1);
        if (T.zv55d1 != null) sfx(T.zv55d1, 'zv55d1', 1);
        if (T.ch55d2 != null) sfx(T.ch55d2, 'ch55d2', 1);
        if (T.ch55d9 != null) sfx(T.ch55d9, 'ch55d9', 1);
        if (T.ch55d8 != null) sfx(T.ch55d8, 'ch55d8', 1);
        if (T.ch55d3 != null) sfx(T.ch55d3, 'ch55d3', 1);
        if (T.ch55d4 != null) sfx(T.ch55d4, 'ch55d4', 1);
        if (T.zv55d2 != null) sfx(T.zv55d2, 'zv55d2', 1);
        if (T.ch55d5 != null) sfx(T.ch55d5, 'ch55d5', 1);
        if (T.ck55d1 != null) sfx(T.ck55d1, 'ck55d1', 1);
        if (T.zv55d3 != null) sfx(T.zv55d3, 'zv55d3', 1);
        if (T.ch55d6 != null) sfx(T.ch55d6, 'ch55d6', 1);
        if (T.zv55l1 != null) sfx(T.zv55l1, 'zv55l1', 1);
        if (T.zv55l2 != null) sfx(T.zv55l2, 'zv55l2', 1);
        if (T.zv55l3 != null) sfx(T.zv55l3, 'zv55l3', 1);
        if (T.zv55q1 != null) sfx(T.zv55q1, 'zv55q1', 1);
        if (T.zv55q2 != null) sfx(T.zv55q2, 'zv55q2', 1);
    }
    /* (M8) its own music from the instinct to the black, taken down with the picture (the cards' bed comes in under it:
       c_yfilm.js endBeds); the lift on the way down; the new room's card and door; her message */
    { const sfx = api.sfx;
      sfx(T.change - 0.4, 'u55mendD', 0.8);
      api.sfxFade(T.black - 0.2, T.end - 0.1, 'u55mendD');
      sfx(T.lobby - 0.6, 'u55ding', 0.5); sfx(T.lobby - 0.1, 'u55liftdoor', 0.5);
      sfx(T.after + 0.3, 'u55tray', 0.45);
      sfx(T.ch55d6 - 0.45, 'u55phone', 0.6); }
  }
  /* ================================================================ THE FILMS' CLOCKS AND CUES (masters/v33.0/parts/z_tail.js:
     the plan's 8 and 13): the arrival, the knock and the mirror; their pictures are the stage's (c_yfilm.js, reached as
     api.stage.films.films). Each clock is built from SECS (a_head.js) by tl(), so a measured take moves everything after it
     (v5.15). Until a take lands each line is SHOWN as a caption (y_endings.js capAt); once voiced, its literal cue (v10.2).
     THE M1 SKELETON: the lines and their order; the music, the sounds and the direction are M7's and M8's */

  /* F0 · ARRIVAL (the plan's 8): the taxi's talk, the porch, the desk, the lift, the corridor and its carpet, their two
     doors; his door opening; play begins in his room, on its light */
  const TITLES55 = 4.6;
  const OP55 = (() => {
    /* (M7) the back seat's talk, then THE PORCH (@porch): the taxi turning in off the road and stopping, "Hotel, khrap." as it
       stops, then the desk */
    /* (R14, 20 Dec 2026: Chad: "that talk about side by side and snoring is completely unnecessary and disrespectful. Same for
       the carpet mention, totally pointless": the back seat's talk about the carpet, the desk's about snoring and the
       corridor's "Oh. The carpet." are out; the clerk says only the rooms (his take, "side by side" cut out). The cab holds
       on her 2.4 s after his line; the corridor's walk keeps its own length, 4.59 s, now under its music and the corridor) */
    /* (R33, 21 Dec 2026: the AAA pass's E1) THE TITLES first: the crane down onto the street at night under "Master Z's
       Encounters · Season 1 Finale" on the finale's theme, TITLES55 seconds before he begins (the crane takes the same way
       down over the longer time, the taxi coming on from further up the street) */
    const T = tl(1.2 + TITLES55, [['zv55o1', 2.4], ['@porch'], [3.6], ['dr55o1', 0.9], ['@desk'], [0.6], ['ck55o1', 0.6],
                       ['ck55o2', 0.8], ['@lift'], [3.0], ['@hall'], [4.59], ['@doors'], [0.6], ['ch55o6', 0.3],
                       ['zv55o4', 1.0], ['@mine'], [0.6], ['zv55o5', 1.0], ['@stop']]);
    T.end = T.stop + 0.6;
    return T;
  })();
  function intro(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = OP55, F = stage.films.films.open(T);
    stage.films.OP = T;                                                 // (its clock, for the probes that photograph it: e5c5open.mjs)
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0.2, 1.5, 1, 0);                                               // (black, the city under it, then the picture: R33's crane seen from its first second)
    /* (R33's E1) the titles over the crane, gone before his first line (the engine's hundred-and-second seam) */
    api.title(0.9, 1.1 + TITLES55, { lines: [{ text: DATA.words.titleSeries, cls: 'main' }, { text: DATA.words.titleSeason, cls: 'sub' }], inS: 1.3, outS: 1.1 });
    for (const n of SAID.open) capAt(api, T[n], n);
    { const sfx = api.sfx;                                       // (each voiced line's take on its own start)
        if (T.zv55o1 != null) sfx(T.zv55o1, 'zv55o1', 1);
        if (T.dr55o1 != null) sfx(T.dr55o1, 'dr55o1', 1);
        if (T.ck55o1 != null) sfx(T.ck55o1, 'ck55o1', 1);
        if (T.ck55o2 != null) sfx(T.ck55o2, 'ck55o2', 1);
        if (T.ch55o6 != null) sfx(T.ch55o6, 'ch55o6', 1);
        if (T.zv55o4 != null) sfx(T.zv55o4, 'zv55o4', 1);
        if (T.zv55o5 != null) sfx(T.zv55o5, 'zv55o5', 1);
    }
    /* (M8) THE ARRIVAL'S SOUND: its music from the first second (taken down with the picture at its end); the train over the
       street as the porch comes; the taxi's door once it has stopped; the bell on the desk; the lift's bell and doors on nine;
       her card and her door, his card and his door (the places' beds: c_yfilm.js picOpen) */
    { const sfx = api.sfx;
      /* (R33's E1) the finale's theme under the titles, giving way to the arrival's own music as he begins */
      sfx(0.0, 'u55theme', 0.8);
      api.sfxFade(T.zv55o1 - 0.8, T.zv55o1 + 2.6, 'u55theme');
      sfx(T.zv55o1 - 1.4, 'u55marrive', 0.8);
      sfx(T.porch + 0.4, 'u55trainnear', 0.55);
      sfx(T.porch + 5.3, 'u55taxidoor', 0.6);
      sfx(T.desk + 0.5, 'u55deskbell', 0.5);
      sfx(T.hall - 0.7, 'u55ding', 0.55);
      sfx(T.hall - 0.1, 'u55liftdoor', 0.6);
      sfx(T.doors + 0.6, 'u55card', 0.55);
      sfx(T.mine - 0.9, 'u55doorshut', 0.55);
      sfx(T.mine - 0.5, 'u55card', 0.6);
      sfx(T.mine + 0.05, 'u55door', 0.65);
      api.sfxFade(T.end - 3.0, T.end - 0.1, 'u55marrive'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F1 · THE KNOCK (the plan's 8, 9.3), in two films with the night's second CHOOSE between them, made in play as she
     waits at his door (c_play.js doorChoice). THE FIRST: from play, as he answers his door: her two questions (and first,
     if he called out to the wall, "It was right behind my bed!"), his answer, "Then who's knocking?", and she waits */
  function knockClock(L) {
    const list = (L.has('H') ? [['ch55k0', 0.4]] : []).concat([['@her'], [0.2], ['ch55k1', 0.5], ['zv55k1', 0.4], ['ch55k2', 0.5], ['@hold'], [0.9], ['@stop']]);
    const T = tl(0.6, list); T.end = T.stop + 0.2; return T;
  }
  /* THE SECOND: his answer (the truth, or the pipes: the ledger's P) and hers to it, a blow through her open door, and he
     follows her into her room */
  function knockClockB(L) {
    const list = (L.has('P') ? [['zv55k3', 0.4], ['ch55k4', 0.6]] : [['zv55k2', 0.4], ['ch55k3', 0.6]]).concat([['@turn'], [1.4],
                  ['@follow'], [0.6], ['zv55k4', 2.6], ['@stop']]);
    /* (M7: 2.6 s after his line, not 1.0: his walk after her to her door and in, at a walker's pace, c_yfilm.js picKnockB) */
    const T = tl(0.3, list); T.end = T.stop + 0.4; return T;
  }
  function filmKnockB(c, s, api) {
    const { tr, step, rawK, stage } = api, T = knockClockB(ledgerOf(api)), F = stage.films.films.knockB(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.knockB) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.zv55k2 != null) sfx(T.zv55k2, 'zv55k2', 1);
        if (T.ch55k3 != null) sfx(T.ch55k3, 'ch55k3', 1);
        if (T.zv55k3 != null) sfx(T.zv55k3, 'zv55k3', 1);
        if (T.ch55k4 != null) sfx(T.ch55k4, 'ch55k4', 1);
        if (T.zv55k4 != null) sfx(T.zv55k4, 'zv55k4', 1);
    }
    /* (M8) a blow through her open door as she turns to look; her room's air as he follows her in (c_yfilm.js) */
    { const sfx = api.sfx; sfx(T.turn - 0.35, 'u55bang2', 0.85); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }
  function filmKnock(c, s, api) {
    const { tr, step, rawK, stage } = api, T = knockClock(ledgerOf(api)), F = stage.films.films.knock(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.knock) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.ch55k1 != null) sfx(T.ch55k1, 'ch55k1', 1);
        if (T.ch55k0 != null) sfx(T.ch55k0, 'ch55k0', 1);
        if (T.zv55k1 != null) sfx(T.zv55k1, 'zv55k1', 1);
        if (T.ch55k2 != null) sfx(T.ch55k2, 'ch55k2', 1);
    }
    /* (M8) his door opening on her; the knock's own music under her questions, taken down as the film hands to the choice */
    { const sfx = api.sfx; sfx(0.05, 'u55door', 0.65); sfx(0.0, 'u55mknock', 0.75); api.sfxFade(T.end - 1.2, T.end - 0.05, 'u55mknock'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* F2 · THE MIRROR (the plan's 8): from play, not skippable the first time (c_play.js mirrorSoon: kit.film's noSkip): one
     side of her mirror shaking, neither of them near it; her hand on his sleeve; the familiar feeling; her face; the
     question opens (c_play.js askBegin). (M6: QUICK, "Catch her", as her heel catches her suitcase) */
  const MR55 = (() => {
    /* (R52) the trip's tail long enough for the whole fall in the same take: held, pulled up and turned to him; not held, to
       the floor (c_yfilm.js fallAt) */
    const T = tl(0.6, [['@b1'], [1.3], ['@b2'], [1.1], ['@b3'], [0.4], ['ch55m1', 0.6], ['zv55m1', 0.4], ['@back'], [1.1], ['@trip'], [2.6], ['@stop']]);
    T.end = T.stop;
    return T;
  })();
  /* THE NIGHT'S FIRST QUICK MOMENT (the plan's 9.2, 9.3): "Catch her", the timed kind's ring closing on her head in 1.2 s
     as her heel catches her suitcase; the film's clock waits on it (eventWait); missed books the ledger's X (her wrist) */
  const QUICK55 = { close: 1.2, fall: 1.5 };
  function filmMirror(c, s, api) {
    const { tr, step, rawK, stage } = api, T = MR55, F = stage.films.films.mirror(T);
    const finePtr = typeof document !== 'undefined' && !!(document.body && document.body.classList.contains('finePtr'));   // (a film walked outside a page, by chaptertest, has no document)
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.mirror) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.ch55m1 != null) sfx(T.ch55m1, 'ch55m1', 1);
        if (T.zv55m1 != null) sfx(T.zv55m1, 'zv55m1', 1);
    }
    /* (M8) three blows, one side of her mirror shaking in its frame with each, the glass buzzing; the mark as her heel catches */
    { const sfx = api.sfx;
      sfx(T.b1, 'u55bang2', 0.95); sfx(T.b1 + 0.05, 'u55bulge', 0.45);
      sfx(T.b2, 'u55bang', 0.9); sfx(T.b3, 'u55bang3', 0.95); sfx(T.b3 + 0.05, 'u55bulge', 0.5);
      sfx(T.trip, 'u55quick', 0.8); }
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) her trip, the night's first quick moment, made big and taught where it comes */
    { const oq = { kind: 'timed', ring: true, demo: 'quick', at: stage.films.films.tripAt(), word: finePtr ? DATA.words.quickHerKey : DATA.words.quickHer,
                   open: 0, close: QUICK55.fall, guard: 0.15, slow: stage.films.FALLSLOW || stage.films.QUICKSLOW };
      step(T.trip, () => { if (!c.skipped) stage.films.quickOpen(api.kit, oq); });
      api.eventWait(T.trip, oq, (r) => { stage.films.quickShut(api.kit); if (!(r && r.ok)) stage.night('X');
        /* (R52) the answer to the fall: held, it unwinds; not held, it goes on to the floor (c_yfilm.js fallAt) */
        if (stage.films.FALL55) stage.films.FALL55.res = !!(r && r.ok); }); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }
  /* THE SECOND: what followed the catch (caught: "Sorry. Sorry."; missed: "Ah! My wrist..."), the blows settling into a
     rhythm, the familiar feeling, her face; the question opens */
  function mirrorClockB(L) {
    const list = (L.has('X') ? [['ch55m3', 0.6]] : [['ch55m2', 0.6]]).concat([['@rhythm'], [0.6], ['@close'], [0.4], ['zv55m2', 0.8], ['@face'], [0.4], ['ch55m4', 1.2], ['@stop']]);
    const T = tl(0.3, list); T.end = T.stop + 0.3; return T;
  }
  function filmMirrorB(c, s, api) {
    const { tr, step, rawK, stage } = api, L = ledgerOf(api), T = mirrorClockB(L), F = stage.films.films.mirrorB(T, L.has('X'));
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    for (const n of SAID.mirrorB) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.ch55m2 != null) sfx(T.ch55m2, 'ch55m2', 1);
        if (T.ch55m3 != null) sfx(T.ch55m3, 'ch55m3', 1);
        if (T.zv55m2 != null) sfx(T.zv55m2, 'zv55m2', 1);
        if (T.ch55m4 != null) sfx(T.ch55m4, 'ch55m4', 1);
    }
    /* (M8) the blows settled into a rhythm, on the shake's own beats (c_yfilm.js picMirrorB: a beat every 1.43 s from 0.36 s
       after it begins), the banging's three voices in turn; the mirror's music rising under the familiar feeling into its high
       white tone, the thin high tone at the feeling itself; taken down as the question opens */
    { const sfx = api.sfx;
      /* (CP8.4: the first of them 6.1 dB under the music at 0.8, past the 6 dB an effect may sit under the music it lands on;
         the three at the first film's own levels) */
      for (let i = 0, t = T.rhythm + 0.36; t < T.end - 0.4; i++, t += 1.43) {
        if (i % 3 === 0) sfx(t, 'u55bang', 0.95); else if (i % 3 === 1) sfx(t, 'u55bang2', 0.9); else sfx(t, 'u55bang3', 0.95); }
      sfx(T.rhythm - 0.4, 'u55mmirror', 0.8);
      sfx(T.close, 'u55tone', 0.6);
      api.sfxFade(T.end - 1.6, T.end - 0.05, 'u55mmirror'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  /* THE GLIMPSES (the plan's 9.1, 9.3): pressed in Spirit Vision, his sight goes white, a few seconds of what may come
     play through it bleached and cold (the chill, asked of the film), and the white clears on his own view */
  const GL55 = (() => { const T = tl(0, [['@in'], [0.35], ['@vis'], [3.4], ['@out'], [0.45], ['@back'], [0.55], ['@stop']]); T.end = T.stop; return T; })();
  function filmGlimpse(n) {
    return function (c, s, api) {
      const { tr, step, fade, rawK, stage } = api, T = GL55, F = stage.films.films.glimpse(n, T), K = api.kit;
      step(0, () => F.begin(api, s));
      tr(0, T.end, (k, t) => {
        F.frame(t);
        /* (R33's C4: the vision's own look is laid by its picture, GRADES.VISION; the cold at the edges lighter than build
           129's 0.85, which with a white veil left over it read as "a foggy picture of a corridor") */
        const v = t < T.vis ? 0 : t < T.out ? 0.5 : t < T.back ? 0.5 * (1 - (t - T.out) / (T.back - T.out)) : 0;
        if (K && K.chill) K.chill(v, { secs: 0, cine: true });
      }, rawK);
      /* (R33, the AAA pass's C4: "play as visions (a flicker, a shutter, a sound of their own)"): his sight goes white; the
         vision snaps in CLEAR (no veil left over it), a shutter's black blink and a white flicker as it settles, another
         shutter and flicker as it runs, a flash as it is torn away, and the white back to his room. Each blink lasts three
         drawn frames on a phone (v13.1: what must be seen lasts frames as well as time). In time order: a film applies every
         passed track every frame in the order given, so the latest given is the one standing */
      const V = T.vis, M1 = V + 1.45, M2 = V + 2.5;
      fade(T.in, V, 0, 1, '#fff');
      fade(V, V + 0.07, 1, 0, '#fff');
      fade(V + 0.1, V + 0.13, 0, 0.92);
      fade(V + 0.13, V + 0.21, 0.92, 0);
      fade(V + 0.3, V + 0.33, 0, 0.6, '#fff');
      fade(V + 0.33, V + 0.46, 0.6, 0, '#fff');
      fade(M1, M1 + 0.03, 0, 0.85);
      fade(M1 + 0.03, M1 + 0.11, 0.85, 0);
      fade(M2, M2 + 0.03, 0, 0.45, '#fff');
      fade(M2 + 0.03, M2 + 0.14, 0.45, 0, '#fff');
      fade(T.out, T.out + 0.05, 0, 0.9, '#fff');
      fade(T.out + 0.05, T.out + 0.11, 0.9, 0.2, '#fff');
      fade(T.out + 0.11, T.back, 0.2, 1, '#fff');
      fade(T.back, T.end, 1, 0, '#fff');
      /* (R33's C4) the vision's own sound as his sight goes white, and the same, quieter, as it is torn away (in place of
         M8's thin high tone, which is the connection's own: a glimpse is not the Thevada) */
      { const sfx = api.sfx; sfx(T.in, 'u55glim', 0.85); sfx(T.out - 0.05, 'u55glim', 0.4); }
      step(T.end, () => { if (K && K.chill) K.chill(0, { secs: 0 }); F.end(); });
    };
  }

  /* (R33, 21 Dec 2026: the AAA pass's F2) HER FIRST MESSAGE, from play once his bag is on the rack (c_play.js putBag; its picture
     c_yfilm.js picText): his phone buzzes; his eyes to the window; her message on his phone's screen as the train crosses the
     city below, in her voice; his reply typed and said; his eyes back. The words are on the phone's screen, so no caption */
  const TX55 = (() => {
    const T = tl(0.3, [['@turn'], [0.6], ['@phone'], [0.5], ['@train'], [0.6], ['@msg'], [0.05], ['ch55t1', 0.8], ['@reply'], [0.05], ['zv55t1', 0.6], ['@back'], [1.7], ['@stop']]);
    T.end = T.stop; return T;
  })();
  function filmText(c, s, api) {
    const { tr, step, rawK, stage } = api, T = TX55, F = stage.films.films.text(T), W = DATA.words;
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    { const sfx = api.sfx;
        if (T.ch55t1 != null) sfx(T.ch55t1, 'ch55t1', 1);
        if (T.zv55t1 != null) sfx(T.zv55t1, 'zv55t1', 1);
    }
    api.phone(T.phone, T.back + 0.5, { name: W.phoneCheryl, sub: W.phoneCherylSub, ava: { text: String(W.phoneCheryl || 'C').charAt(0), color: '#7a4a6a' },
      typingWord: W.phoneTyping, msgs: [{ at: T.msg - T.phone, who: 'them', text: LINES.ch55t1[2], typing: 1.0 },
                                        { at: T.reply - T.phone, who: 'me', text: LINES.zv55t1[2], typing: 1.1 }] });
    { const sfx = api.sfx; sfx(0.05, 'u55phone', 0.6); }
    step(T.end, () => F.end());
  }

  /* (R33, the AAA pass's F4) THE SEASON'S CLOSE: the engine's hundredth seam plays this after the season's last card (its
     picture c_yfilm.js picClose): the street at first light, his last thought (the case file's own lesson, word for word), and
     the season's credits rolling over the picture to the theme's end: the season's five episodes by the game's own names for
     them, the people he met, the case files it is drawn from, and everyone else's work in the game as its credits panel
     names it. Its words are the sheet's (the finale's own and the game's own, read as the page holds them) */
  const CL55 = (() => {
    const T = tl(1.6, [['zv55e1', 0.9], ['zv55e2', 1.2], ['@roll'], [74], ['@rollEnd'], [0.2], ['@stop']]);
    T.end = T.stop + 4.8; return T;
  })();
  function creditRows() {
    const W = DATA.words, TX = (typeof window !== 'undefined' && window.__TEXT__) || {}, rows = [];
    const plain = (v) => String(v == null ? '' : v).replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&middot;/g, '·').replace(/\s+/g, ' ').trim();
    rows.push({ title: W.titleSeries }, { head: W.credSeason }, { gap: true }, { head: W.credEpisodes });
    for (let n = 1; n <= 5; n++) { const lab = plain(TX['ep' + n + '.label']), tit = plain(TX['ep' + n + '.title']); if (tit) rows.push({ text: (lab ? lab + ' · ' : '') + tit }); }
    rows.push({ gap: true }, { head: W.credPeople });
    for (const nm of String(W.credNames || '').split('\n')) if (nm.trim()) rows.push({ text: nm.trim() });
    rows.push({ gap: true }, { head: W.credBased }, { text: W.credSource }, { text: W.credSourceBy });
    const keys = Object.keys(TX).filter(k => /^credits\.[A-Za-z0-9]+Who$/.test(k));
    if (keys.length) { rows.push({ gap: true }, { head: W.credThanks });
      for (const k of keys) { const lab = plain(TX[k.slice(0, -3)]), who = plain(TX[k]); if (who) rows.push({ text: (lab ? lab + ' · ' : '') + who }); } }
    rows.push({ gap: true }, { gap: true }, { title: W.credEnd });
    return rows;
  }
  function closing(c, s, api) {
    const { tr, step, fade, rawK, stage } = api, T = CL55, F = stage.films.films.close(T);
    step(0, () => F.begin(api, s));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    fade(0, 2.4, 1, 0);                                  // (out of the episode card's black onto the street at first light)
    fade(T.roll - 1.5, T.roll + 2.5, 0, 0.62);           // (the picture held dim under the credits, never black: v7.7)
    fade(T.rollEnd - 1.0, T.end - 0.4, 0.62, 1);         // (to black with the theme's last notes)
    for (const n of SAID.close) capAt(api, T[n], n);
    { const sfx = api.sfx;
        if (T.zv55e1 != null) sfx(T.zv55e1, 'zv55e1', 1);
        if (T.zv55e2 != null) sfx(T.zv55e2, 'zv55e2', 1);
    }
    api.roll(T.roll, T.rollEnd, creditRows());
    { const sfx = api.sfx; sfx(0.0, 'u55theme', 0.85); api.sfxFade(T.end - 4.0, T.end - 0.2, 'u55theme'); }
    step(T.end, () => { const K = api.kit; if (K && K.captions) K.captions(null); F.end(); });
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e5c5 = Object.assign(DATA, {
    build,
    intro,
    closing,
    films: { text: filmText, knock: filmKnock, knockB: filmKnockB, mirror: filmMirror, mirrorB: filmMirrorB, glimpse1: filmGlimpse(1), glimpse2: filmGlimpse(2), glimpse3: filmGlimpse(3) },
    scenes: [scEndA, scEndB, scEndC, scEndD]
  });
})();
