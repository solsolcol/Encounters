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
    bg: 0x10131f, fog: [0x8b6d60, 0.006],   // (R125: the street below the windows fades into the far picture's haze, as the tone mapping shows it; the room is 9 m deep, a 200th of it)
    hemi: [0xffe2c0, 0x3a2e28, 0.66], key: [0xffd2a0, 0.56, 1.6, 2.2, -0.8], fill: [0x8088a8, 0.2],
    vmHemi: [0xffe2c0, 0x3a2e28, 0.66], vmKey: [0xffd2a0, 0.5] });
  /* A ROOM ON ITS LAMPS (the main light off: his after the order, hers as he follows her in): the bedside lamps' warm pools,
     the rest of the room falling into the city's blue */
  const LAMPS = sky({
    stops: [[0.00, '#1a1e2c'], [0.46, '#20222f'], [0.50, '#30293a'], [0.53, '#2a2536'], [0.60, '#1c1f30'], [0.80, '#121626'], [1.00, '#0c0f1e']],
    bg: 0x0c0e16, fog: [0x8b6d60, 0.008],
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
    bg: 0x1a1616, fog: [0x5a4842, 0.0055],   // (R125, 23 Dec 2026: 0.0125 hid everything past 150 m; with the city built round it the eye sees the street to its end and the blocks behind it)
    hemi: [0xe8c8a4, 0x2e2a28, 0.52], key: [0xffb87a, 0.44, 0.6, 2.6, 2.2], fill: [0x6a78a8, 0.24],
    vmHemi: [0xe8c8a4, 0x2e2a28, 0.52], vmKey: [0xffb87a, 0.4] });
  /* THE TAXI'S BACK SEAT (the opening's first shots): dark, the city's lights streaming over the window, her phone's glow */
  const TAXI = sky({
    stops: [[0.00, '#2c2624'], [0.50, '#3c322e'], [1.00, '#1a1616']],
    bg: 0x0c0c12, fog: [0x5a4842, 0.0055],
    hemi: [0xb8b0c8, 0x1a1818, 0.3], key: [0xffb87a, 0.22, -1.6, 1.4, 0.4], fill: [0x5a6a98, 0.14],
    vmHemi: [0xb8b0c8, 0x1a1818, 0.3], vmKey: [0xffb87a, 0.2] });
  /* SEVEN IN THE MORNING (ending D's breakfast room): grey turning to day through tall windows. (M7) Its sun from behind the
     hotel, over its roof, so the far row across the road (its faces toward the hotel) stands in the morning light seen
     through the coffee shop's window: from the street's side it lit their backs and the street read as dusk (build 41) */
  const MORNING = sky({
    stops: [[0.00, '#e6d6bc'], [0.10, '#dcd2c2'], [0.30, '#b4c4d6'], [0.60, '#88a8cc'], [1.00, '#5e88c0']],
    bg: 0xb4c4d6, fog: [0xccd4dc, 0.0105],     // (FRAMES, 23 Dec 2026: 0.0024; the morning's haze over the road, so the far row stands back in it)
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
  const GR = (o) => Object.assign({ black: 0.02, contrast: 0.32, sat: 1.0, glow: 0.4, knee: 0.66, grain: 0.035, vignette: 0.38, split: 0.7, foot: 0,
                                    shadow: [0.93, 0.97, 1.07], high: [1.06, 1.0, 0.92] }, o);
  const GRADES = {
    /* (24 Dec 2026: build 179 had lifted every dark by `foot`, because deep shadows had closed up; a blind judge saw fourteen moments in three ways: the lightest was last six times, the old deepest best in the taxi and the street, half way best or second everywhere else) */
    ROOM: GR({ black: 0.014, contrast: 0.307, foot: 1 }),
    LAMPS: GR({ black: 0.014, contrast: 0.3265, foot: 1, glow: 0.55, knee: 0.6, vignette: 0.46, shadow: [0.86, 0.95, 1.12], high: [1.1, 1.0, 0.86] }),
    HALL: GR({ black: 0.0175, contrast: 0.3455, foot: 1.05, glow: 0.5, knee: 0.62, vignette: 0.46, shadow: [0.92, 0.96, 1.05], high: [1.08, 1.0, 0.88] }),
    HALL12: GR({ black: 0.014, contrast: 0.307, foot: 1, glow: 0.42, vignette: 0.42, shadow: [0.92, 0.98, 1.08], high: [1.0, 1.0, 1.0] }),
    LOBBY: GR({ black: 0.014, contrast: 0.288, foot: 0.9, glow: 0.48, knee: 0.64, vignette: 0.36 }),
    STREET: GR({ black: 0.035, contrast: 0.4, sat: 1.1, glow: 0.75, knee: 0.55, vignette: 0.42, shadow: [0.84, 1.0, 1.12], high: [1.12, 1.0, 0.84] }),
    TAXI: GR({ black: 0.02, contrast: 0.36, glow: 0.7, knee: 0.55, vignette: 0.52, shadow: [0.86, 0.98, 1.12], high: [1.1, 1.0, 0.86] }),
    MORNING: GR({ black: 0.007, contrast: 0.192, foot: 0.5, glow: 0.25, knee: 0.8, grain: 0.02, vignette: 0.2, sat: 0.96, shadow: [0.98, 1.0, 1.03], high: [1.04, 1.0, 0.96] }),
    /* (R33's F4) the dawn: warm and soft, the light blooming a little, the shadows cool */
    DAWN: GR({ black: 0.0105, contrast: 0.2495, foot: 0.6, glow: 0.55, knee: 0.66, grain: 0.03, vignette: 0.34, sat: 1.05, shadow: [0.9, 0.96, 1.1], high: [1.1, 1.0, 0.88] }),
    /* (R33, the AAA pass's C4: "play as visions") A GLIMPSE'S OWN LOOK, laid over the place's while the vision shows and for a
       moment when what it showed comes true, so a vision is never read as the room as it is (build 129's glimpses read as "a foggy
       picture of a corridor", the plan's 20.1). It was drained to a third of its colour until Chad saw it (R231, 24 Dec 2026: "why are they
       black and white"): IN COLOUR, told by a cold, wrong light: the dark blue where the hotel's is warm, the lamps white where they are
       amber, the carpet a deeper red, her skin her own; a dark edge, its light blooming, its colours a little apart at the sides */
    VISION: GR({ black: 0.035, contrast: 0.44, sat: 1.0, glow: 0.9, knee: 0.5, grain: 0.06, vignette: 0.7, split: 1.4, foot: 0.4, shadow: [0.72, 1.01, 1.48], high: [0.97, 1.09, 1.2] }),
    /* (the first one's second picture, a dark door that opens by itself in a dark hall: its wood, its number and the room behind it are to be seen) */
    VISIONDOOR: GR({ black: 0.004, contrast: 0.3, sat: 1.0, glow: 0.9, knee: 0.5, grain: 0.06, vignette: 0.55, split: 1.4, foot: 1.8, shadow: [0.72, 1.01, 1.48], high: [0.97, 1.09, 1.2] }),
    /* (23 Dec 2026) the same for a place lit by day (the lobby at first light): at the night's glow and knee its pale walls and her shirt burned to one white */
    VISIONDAY: GR({ black: 0.05, contrast: 0.44, sat: 0.95, glow: 0.28, knee: 0.84, grain: 0.06, vignette: 0.68, split: 1.4, shadow: [0.70, 0.96, 1.32], high: [0.90, 0.99, 1.1] })
  };

//@@LINES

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
    brief: 'You are on a trip to Thailand with your friend Cheryl. You each have your own room, next door to each other.',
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
        say: 'I sent her out first, and I let it talk.',
        teach: 'Some things aren’t for anyone else to see. I sent her out, let it talk, and did what I was told after.' },
      { k: 'B', text: 'Come on. We’re leaving. Now.',
        d: { sanity: 6, awareness: 12, wisdom: 15 }, verdict: 'good',
        say: 'We tried to leave, and it caught me at the door.',
        teach: 'It was already coming through me. It caught me at the door, with her right behind me. I should have sent her on first.' },
      { k: 'C', text: 'Stay where you are. If something goes wrong, shake me.',
        d: { sanity: -9, awareness: 6, wisdom: -12 }, verdict: 'bad',
        say: 'She shook me, because I asked her to.',
        teach: 'I gave her a job in something she couldn’t understand. She did it because I asked, and it broke the conversation halfway.' },
      { k: 'D', text: 'It’s just the pipes. Swap rooms with me and go to sleep.',
        d: { sanity: -18, awareness: -9, wisdom: -27 }, verdict: 'worst', critical: true,
        say: 'I told her it was the pipes. It was not.',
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
    render: { freePictures: true, frontFirst: true, restHidden: true, onlySeen: true, grade: GRADES.ROOM, far: 1700, noLight: true, ownLamps: true, curtainRest: true },   // (R33: the film's look, the AAA pass's A1; each place's own: GRADES)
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
      'p55cheryl', 'p55cherylh', 'p55clerk', 'p55zav', 'p55zavh', 'p55drv', 'p55sta', 'p55stb', 'p55stc', 'p55std',
      'p55ste', 'p55stf', 'p55stg', 'p55faces', 'p55cherylsk', 'p55zavsk', 'p55clerksk', 'p55sky', 'p55hairs',
      'w55bed', 'w55chair', 'w55case', 'w55bag', 'w55worn', 'w55slip', 'w55mbag', 'w55kettle', 'w55city9',
      'w55city12', 'w55signs', 'w55trolley', 'w55plant', 'w55painting', 'w55sofa', 'w55foodcart', 'w55taxi',
      'w55shopfronts', 'w55shopsigns', 'w55neon', 'w55plate', 'w55cab', 'w55tuk', 'w55bus', 'w55grill', 'w55fruit',
      'w55wires', 'w55trash', 'w55mstand', 'w55carup', 'w55suvup', 'w55cuts', 'w55road', 'w55shrine', 'w55busstop',
      'w55bin', 'w55cartup', 'w55motoup', 'w55bistro', 'w55saucer', 'w55kopi', 'w55handset', 'w55ltr914',
      'w55ltr916', 'w55ltc9', 'w55ltc12', 'w55ltlobby', 'w55ltp', 'w55env', 'w55season',
      /* <<< this chapter's own keys <<< */
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: { p55zav: "Master Zavier himself: the body is this chapter's own; the opening of episode 3 chapter 3, shot again on 1 Jan 2027 at his word (R398), has him in its picture" },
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
    /* (R92, 22 Dec 2026: "Why does the title card not have a black background like previous chapters? It should be the same as
       previous chapters") the card on black, as every chapter's: the opening eases to black into it (z_tail.js); the engine's
       hundred-and-third seam (`cardOver`), laid here for R67, is no longer asked for */
    /* THE BEDS (the plan's 14) and the play's loops, each declared at 0 and eased by the chapter's mixer by place and beat
       (c_play.js bedsTick): in play by the phase, under a film by the film's own wants (c_yfilm.js, set from its clock),
       under the cards by the card's. The places' own (the rooms' air conditioning, the corridor, the city through the
       window, the lobby, the street, the taxi) and the music that is always under the picture (R56 of e5c3): his room's,
       THE EXCHANGE's three layers, the cards', the season's close */
    /* (R109: the opening's own loops, unpacked before it begins: main.js introSamples) */
    introBeds: ['u55bstreet', 'u55btaxi', 'u55blobby', 'u55bcor', 'u55carp1', 'u55carp2', 'u55carp3', 'u55carp4', 'u55carp5', 'u55tile1', 'u55tile2', 'u55tile3', 'u55tile4'],      // (and the steps its people take: played by their feet, no cue of the film's)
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
      pickHello: 'Say: “Hello?”',
      pickQuiet: 'Stay quiet.',
      pickTruth: '“There’s something in that wall.”',
      pickPipes: '“It could just be the pipes.”',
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
      mapRoom: 'In your room', mapDoor: 'At your door', mapFall: 'When she fell', mapAnswer: 'Your answer', mapHer: 'Cheryl',
      mapPlayed: 'How you played', mapBlack: 'At the end',
      mapScores: 'Knocking answered {e} of 6 times, {a}% on the beat. Quick moments {q} of {m}. Visions {v} of 3.', mapHeld: 'You held still.', mapMoved1: 'You moved once.', mapMoved: 'You moved {n} times.',
      mapCaught: 'You grabbed her arm.', mapFell: 'She fell and hurt her wrist.',
      mapHelloNote: 'It heard you. It banged right behind your bed.',
      /* (R33, the AAA pass's E1, F3 and F4: the opening's titles over Bangkok at night; the season's close at dawn, its credits rolling) */
      titleSeries: 'Encounters',      // (R163, 23 Dec 2026: "Remove master z's")
      titleSeason: 'Season 1 Finale',
      credSeason: 'Season 1',
      credEpisodes: 'The season',
      credPeople: 'The people',
      credNames: 'Master Zavier\nMa\nThe tang-ki\nThe encik\nAjahn Krukai\nPong\nLersi Chin\nGrandmaster Pho\nTon\nRavi, Mala and Amma\nJun\nGrace\nMarcus\nDarren\nDesmond\nPim\nAuntie Lily\nRyan\nJason\nUncle Benny\nAuntie Rose\nMei Ling\nCheryl',
      credBased: 'Based on the case files of',
      credSource: 'Master Z\'s Spiritual Encounters',
      credSourceBy: 'Triple Gem Affiliation Consultancy, Singapore',
      credThanks: 'With thanks to',
      credEnd: 'Thank you for playing.',
      herCalm: 'Calm.', herShaken: 'Shaken.', herAfraid: 'Frightened.',
      cardBlack: 'You blacked out. It went on without you.',
      cardRank: 'Your night: {r}', cardRankBest: 'Your night: {r}. Your best: {b}',
      /* ANSWER IT (R28 and R29, 20 Dec 2026: the exchange's six held breaths made a knock-and-answer): its window's title and its
         instructions, once, as the first round opens (v8.7: with START); the input named for the device (v18.5) */
      echoTitle: 'ANSWER IT',
      echoBrief: 'It knocks a rhythm on the glass, and each knock leaves a mark. Listen first. Then tap the same rhythm back, one tap for each mark, just as its ring closes. A tap at the wrong time is a miss, so tapping fast will not work.',
      echoBriefKey: 'It knocks a rhythm on the glass, and each knock leaves a mark. Listen first. Then knock it back, one press of Space or one click for each mark, just as its ring closes. A press at the wrong time is a miss, so pressing fast will not work.',
      echoPerfect: 'PERFECT', echoGreat: 'GREAT', echoGood: 'GOOD', echoEarly: 'TOO EARLY', echoLate: 'MISSED', echoRun: 'x{n}', echoRound: '{h} of {n} on the beat',
      changeRoom: 'CHANGE THE ROOM'
    },
    captions: 'play',         // (v35.0: its films write every line's words themselves; this: a line said in play where nobody can hear it, the game muted or the sound never here)
    sayPrefix: 'zv55'
  };
