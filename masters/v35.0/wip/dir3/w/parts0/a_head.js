/* Episode 5 · Chapter 3 · "The Room That Didn't Want Us There"
   ---------------------------------------------------------------------------
   THE THIRD CHAPTER OF CASE FILE 5, "The Signal And The Translator": S1·18, case six, TEN YEARS into his cultivation. He
   has taken a group of devotees on a temple trip; some are on a tight budget, so they stay at a simple two-star hotel in a
   small town in Thailand. Late at night a devotee, Desmond, bangs on his door: something feels weird in his room. Zavier
   opens that room's door and a force gushes at him, pushing him away; his mouth starts chanting on its own; he blows at it
   and it gives way. They back down the corridor to the lift, "Chant. Blow. Retreat.", and the moment the lift doors close
   the pressure is gone. "There was no reason to challenge whatever was in there."

   THIS FILE IS GENERATED (masters/v31.0/assemble.py, from masters/v31.0/parts/*.js and the script,
   masters/v31.0/script/lines.json): edit the parts and the script and assemble again, never this file.
   docs/V31.0-E5C3-PLAN.md is the design (its 0 Chad's words, the contract; its 5 the story beat by beat and every line,
   its 6 BACK AWAY, its 7 the decision, its 8 the four endings, its 9 the lesson card, its 10 the films, its 11 the
   sound); docs/V31.0-E5C3-BUILD.md is where the build stands (read it first).

   CHAD'S DIRECTION (10 Dec 2026, the plan's R3, his four taps): "Build it as written"; the four answers kept; the lesson
   card PARIVAJJANA (MN 2); the hotel in a small town in Thailand. The plan approved whole: built end to end without
   stopping for approvals (R5 with R2: "dont stop halfway to ask me things, just do it entirely").

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain; nor a person of the place): Pim at the
   desk is kind in every ending; the hotel is never named (its sign says only HOTEL and โรงแรม). The presence is never a
   body or a face, only a force (wind, the tubes going out, the pressure in his ears) and, in Spirit Vision, dark smoke
   edged in the Pee's violet. WHAT COMES THROUGH HIM is a chant in his own voice that he does not choose (a Thevada's, the
   case's word), never captioned (its words are not his to tell), and a breath, pale white-blue in Spirit Vision (gold is
   Grandmaster Pho's alone, v25.5; he is not in this chapter).

   THE ENDINGS STOP BY THE NEXT MORNING (A and B at dawn, D at breakfast): the rest of the temple trip is never shown. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     The looks of the plan's 3 and 10, each the sky, the fog and the three global lights; the places' own light is painted
     (b_world.js: the tubes, the lamps, the signs). A Thai provincial town at night: warm sodium and a minimart's white
     outside, cool tube light inside, the lobby's television; dawn grey and gold */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* HIS ROOM, 304, at night: the bedside lamp's warm pool, the town's light through a gap in the curtain */
  const ROOM = sky({
    stops: [[0.00, '#1e2230'], [0.46, '#262838'], [0.50, '#3e3648'], [0.53, '#342f44'], [0.60, '#22253a'], [0.80, '#151a2e'], [1.00, '#0e1224']],
    bg: 0x10131f, fog: [0x14141c, 0.006],
    hemi: [0xffd8b0, 0x3a2e28, 0.6], key: [0xffc890, 0.52, 1.6, 2.2, -0.8], fill: [0x8088a8, 0.18],
    vmHemi: [0xffd8b0, 0x3a2e28, 0.6], vmKey: [0xffc890, 0.46] });
  /* THE CORRIDORS (third and fifth floors) and the lift: tube light, cool and a little green, the tiles pale */
  const HALL = sky({
    stops: [[0.00, '#1e2230'], [0.50, '#262a38'], [1.00, '#0e1224']],
    bg: 0x101218, fog: [0x141619, 0.0075],
    hemi: [0xe6f0ff, 0x3a3a3c, 0.62], key: [0xf0f6ff, 0.5, 0.2, 3.0, 0.1], fill: [0x90a0a8, 0.22],
    vmHemi: [0xe6f0ff, 0x3a3a3c, 0.62], vmKey: [0xf0f6ff, 0.44] });
  /* THE LOBBY at night: the counter's lights, the television's blue, the street's sodium through the glass */
  const LOBBY = sky({
    stops: [[0.00, '#262838'], [0.46, '#302c40'], [0.50, '#4e4054'], [0.53, '#423a52'], [0.60, '#2a2a40'], [0.80, '#181c32'], [1.00, '#101426']],
    bg: 0x14161f, fog: [0x1a1a24, 0.005],
    hemi: [0xffe6c8, 0x3c3430, 0.64], key: [0xffe0b8, 0.5, -0.6, 2.6, 1.2], fill: [0x7a88b0, 0.22],
    vmHemi: [0xffe6c8, 0x3c3430, 0.64], vmKey: [0xffe0b8, 0.44] });
  /* THE STREET AT NIGHT (the opening): sodium lamps, the minimart's white, a warm sky over a small town */
  const STREET = sky({
    stops: [[0.00, '#2a2a3a'], [0.44, '#34303e'], [0.50, '#5a4652'], [0.53, '#4a3e4e'], [0.60, '#302e44'], [0.75, '#1e2238'], [1.00, '#10142a']],
    bg: 0x161826, fog: [0x221f2c, 0.011],                 // (R10: a humid night's haze, the street fading into it far off)
    hemi: [0xe8c49a, 0x2e2a28, 0.5], key: [0xffb468, 0.44, 0.6, 2.6, 2.2], fill: [0x6a78a8, 0.22],
    stars: 0, moon: 0,                                    // (R11: the stars are the sky's own photograph's now)
    vmHemi: [0xe8c49a, 0x2e2a28, 0.5], vmKey: [0xffb468, 0.4] });
  /* DAWN (endings A and B: 6.20 am; D's breakfast a little later): grey turning gold, the street's lamps still on */
  const DAWN = sky({
    stops: [[0.00, '#d8b08a'], [0.10, '#c8a69a'], [0.30, '#8e94ac'], [0.60, '#5e6c92'], [1.00, '#3e4c78']],
    bg: 0x6e7490, fog: [0x80808e, 0.0042],
    hemi: [0xdcd8e2, 0x5c4e46, 0.72], key: [0xffcc9e, 0.52, 1.2, 1.4, 3.0], fill: [0x8494c2, 0.24],
    sun: 0.2,
    vmHemi: [0xdcd8e2, 0x5c4e46, 0.72], vmKey: [0xffcc9e, 0.46] });
  /* (R10) THE CORRIDOR WITH ITS TUBES OUT: the same light at a quarter, for the moments the tubes fail as the lift's doors
     open (the opening's third floor, play's fifth): a film or the play flickers between this and HALL as the tubes do */
  const HALLOUT = sky({
    stops: [[0.00, '#0e1018'], [0.50, '#12141c'], [1.00, '#080a12']],
    bg: 0x08090d, fog: [0x0a0b0e, 0.011],
    hemi: [0xc8d4e8, 0x1c1c1e, 0.16], key: [0xd8e0f0, 0.1, 0.2, 3.0, 0.1], fill: [0x6a7884, 0.06],
    vmHemi: [0xc8d4e8, 0x1c1c1e, 0.16], vmKey: [0xd8e0f0, 0.1] });
  /* (R46, Chad, 12 Dec 2026: "when he goes back to the room in option 3 and 4 cutscenes, the room should remain dark and eerie
     and creepy right? Why does it have all lights turned on? ... Room should be dark and lights flickering with flickering
     sound") 508 WITH ITS LIGHTS OFF, seen from inside: the world's light at a fifth, cold, only the town's glow through the
     curtains; and its two flickers, the bedside lamp's warm stutter (C) and the ceiling tube's cold one (D), each a few
     frames at a time over the dark */
  const DARK508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x090a0f, fog: [0x0b0c10, 0.012],
    hemi: [0x98a4c4, 0x101012, 0.085], key: [0xb0bcd8, 0.05, 1.6, 2.2, -0.8], fill: [0x4a5468, 0.03],
    vmHemi: [0x98a4c4, 0x101012, 0.085], vmKey: [0xb0bcd8, 0.05] });
  const LAMP508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x0c0b0d, fog: [0x100d0c, 0.01],
    hemi: [0xffc890, 0x221a14, 0.24], key: [0xffb470, 0.2, 2.6, 1.2, -1.6], fill: [0x6a6070, 0.05],
    vmHemi: [0xffc890, 0x221a14, 0.24], vmKey: [0xffb470, 0.18] });
  const FLICK508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x0e1014, fog: [0x111317, 0.008],
    hemi: [0xd4e2ff, 0x1c1e22, 0.2], key: [0xe0ecff, 0.14, 0.0, 3.0, 0.0], fill: [0x6a7a88, 0.07],
    vmHemi: [0xd4e2ff, 0x1c1e22, 0.2], vmKey: [0xe0ecff, 0.13] });
  /* (R53, Chad, 12 Dec 2026: "the room looks so lame when you went back up to it. I thought i said to make it feel creepy and
     scary?") 508's television switched on by itself in the dark: the static's cold blue-grey light thrown across the room
     from the desk's wall, a few frames at a time (c_yfilm.js picks it frame by frame while the screen is lit) */
  const TV508 = sky({
    stops: [[0.00, '#1a1e2c'], [0.50, '#20232f'], [1.00, '#0c1020']],
    bg: 0x0b0d13, fog: [0x0c0e12, 0.01],
    hemi: [0xb8c8ff, 0x0e1016, 0.15], key: [0xc8d6ff, 0.14, 0.0, 1.0, 2.2], fill: [0x5a6a88, 0.05],
    vmHemi: [0xb8c8ff, 0x0e1016, 0.15], vmKey: [0xc8d6ff, 0.12] });
  const PRESETS = { ROOM, HALL, LOBBY, STREET, DAWN, HALLOUT, DARK508, LAMP508, FLICK508, TV508 };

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
    id: 3,
    episode: 5,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    /* (the casebook's own title: v23.3) */
    title: 'The Room That Didn’t Want Us There',
    cardLabel: 'Chapter 3',
    cardTitle: 'The Room That Didn’t Want Us There',
    /* (mine: the plan writes none; plain words, the opening's own situation) */
    brief: 'You are taking a group of devotees on a temple trip. It is late, and everyone has gone to their rooms.',
    /* THE DECISION (the plan's 7, Chad's R3: "Keep these four"), at the turning point, the lift's doors opening on the lobby.
       Its question and its four answers word for word; ranks A best, B good, C bad, D worst; not timed. Four KINDS of
       answer (walk away and tell; walk away and protect everyone; try to reason with it; go back and fight it) and four
       roads to the same place: in all four the room is changed in the end. Checked against all 22 earlier decisions in the
       plan's 7.
       THE DELTAS are the plan's own (its 7: sanity / awareness / wisdom), D critical.
       EACH `say` is the plan's own line under the card (its 7; held to the script's zv53A to zv53D by the assembler).
       EACH `teach` (the case file's own sentence first, then what he did) is MINE: the plan writes none. */
    prompt: 'The pressure is gone. The room is still up there. What now?',
    choices: [
      { k: 'A', text: 'Tell the front desk. Get Desmond another room.',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'We changed rooms. That was the right answer.',
        teach: 'Having an ability does not mean you need to challenge everything you meet. He told the people who look after the place, they gave Desmond another room, and that was the end of it.' },
      { k: 'B', text: 'Get him another room. Then tell everyone to wear their amulets tonight.',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I should have told them before we left.',
        /* (R30, Chad: "the option2 outcome learning make no sense at all": its second sentence, "Asking for it at midnight only
           frightened everyone.", named no "it". Now it says what happened in the scene: his message came after the danger
           had passed, frightened the group, and one of them had left his amulet at home (Uncle Benny's voice note)) */
        teach: 'Protection is not about going looking for encounters; it is about being ready for one you never intended to have. His message came at midnight, after the danger had passed. It frightened the group, and one of them had left his amulet at home. The time to tell them was before the trip.' },
      { k: 'C', text: 'Go back up and talk to it. Maybe it wants something.',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'It was never going to listen.',
        teach: 'You cannot assume every presence can be reasoned with. This one only wanted them out, and going back to talk to it only brought it down on him again.' },
      /* (R36: ending D made again as the bad ending it is: it threw him out of its room into the corridor's wall. Its cost to
         Sanity is the fall's (-12, was -3); its lesson says what the scene now shows) */
      { k: 'D', text: 'Go back up and clear it. I pushed it back once already.',
        d: { sanity: -12, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I went back up to see if I could.',
        teach: 'Cultivation is not about proving how powerful you are. He went back into its room to clear it, it threw him out into the wall, and Desmond still had to change rooms.' }
    ],
    /* THE LESSON CARD (the plan's 9, Chad's R3: "Parivajjana, MN 2"): the case file's own words first, then the Pali naming
       what every player did (backed away from it to the lift) and what the best answer is (leave it and change the room),
       with its sutta (MN 2, the Sabbāsava Sutta, mn2:19.2 to 19.4, read at the source on 9 Dec 2026) */
    core: 'Having an ability does not mean you need to challenge everything you meet. Know when to simply walk away: we changed rooms, and that was the right answer.<br><i>Parivajjana: avoiding, on wise reflection; keeping away from a wild elephant or the edge of a cliff, so the distress that would come never comes (MN 2).</i>',

    /* THE WORLD (masters/v31.0/parts/b_world.js; the plan's 3 and 10): units metres, y up. The hotel's places as pocket
       worlds, each drawn only while the lens stands in it (b_world.js worldTick): the third floor at the origin, the fifth
       floor 60 m along -z, the street and the lobby 60 m along +z, room 214 200 m along +x. b_world.js sets the spawn, the
       decision's anchor and the bounds from its places (the numbers below are overwritten there: R14's code read found this
       note still describing an early layout) */
    spawn:     { x: 203.2, y: 1.62, z: -4.0, rot: 1.57 },
    shrine:    { x: 0.0, z: -8.6 },               // the engine's anchor (ghost: null): the lift's doors in the lobby, where the question opens
    ghostHome: { x: 0.0, z: -8.6 },
    bounds:    { minX: -220.0, maxX: 420.0, minZ: -40.0, maxZ: 40.0 },

    ghost: null,
    fireLight: null,
    daylight: ROOM,
    render: { freePictures: true, ownLamps: true },          // (v35.0: no lamp of another chapter's: chapter 1's burner lamp, orange and sixteen metres wide, burned on in this hotel for whoever began it from the title; its people are lit by the lamps one sees: c_castlight.js)
    /* SPIRIT VISION (chapter 4's fiftieth seam, as episode 4 chapters 4 and 5 and episode 5 chapters 1 and 2 tuned it):
       offered from the fifth floor (the plan's 6); the force a wall of dark smoke edged in the Pee's violet, his breath a pale
       white-blue mist. Its own two sounds: chapter 4's, copied under this chapter's names (u53vison, u53visoff: v7.1), as
       episode 5's chapters copy them */
    vision: { rmax: 60, sky: 60, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              /* (R31 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026, "do every chapter have the proper and complete spirit vision with
                 all of its effects?": what Spirit Vision has where it began, his words of 17 Nov, "its own sounds, ambience and
                 music, the heart rate and its beat rising": its bed, its music and its heart, episode 4 chapter 4's at its levels
                 under this chapter's names (the strain ring's steps still set the rate as the eye stays open)) */
              heart: { bpm: 112, rest: 76, sound: 'u53heart', vol: 0.55, secs: 2.2, restSecs: 4.5 },
              sound: { on: 'u53vison', off: 'u53visoff', vol: 0.85, bed: ['u53visbed', 0.56], music: ['u53vismus', 0.32], duck: 0.6 } },
    /* (in the run from its first build: Chad's rule of v27.0, every build a full release; never a preview chapter) */

    assets: [
      /* >>> this chapter's own keys: written by masters/v31.0/keys.py (edit its table, not this list) >>> */
      'p53desmond', 'p53pim', 'p53pimhf', 'p53lily', 'p53faces', 'w53spirit', 'w53trolley', 'w53plant', 'w53bag',
      'w53bed', 'w53fhotel', 'w53frow3a', 'w53frow3b', 'w53frow2a', 'w53frow2b', 'w53fmart', 'w53ftown', 'w53fsign',
      'w53ffascia', 'w53fsky', 'w53signs', 'w53petals', 'w53alms', 'w53lt',
      /* <<< this chapter's own keys <<< */
      /* the models of episode 4 the places stand, declared in `reuseInEpisode` (b_world.js WORLD_REUSE adds its own) */
      'e4dog', 'e4buddha', 'w4garland',
      /* Master Zavier himself, for the pictures of the opening that are not his own eyes (c_zzahim.js; declared in `reuseInEpisode`) */
      'p55zav', 'p55zavn', 'p55zavsk',
      /* Desmond and Auntie Lily with faces that move: the next chapter's own full bodies of the same two (their rows: masters/v32.0/people/keys.json; declared in `reuseInEpisode`) */
      'p53desmondhf', 'p53lilyhf'
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {},
    /* what it takes from episode 4, declared all the same (v17.4: any reuse is declared) */
    reuseInEpisode: {
      e4dog: "the soi dog asleep on the pavement outside the hotel (the opening): episode 4 chapter 1's dog in its street (Chad's, \"Animated Dog, Shiba Inu\" by quander, CC-BY, credited)",
      e4buddha: "the small seated Buddha on the shelf high behind the reception counter: episode 4 chapter 1's altar Buddha (Chad's, \"Yoga - Buddha\" by T.Koeniger, CC-BY, credited), seen small and far",
      w4garland: "the jasmine and marigold garlands on the reception shelf's Buddha and on the spirit house: episode 4 chapter 4's garland",
      p55zav: "Master Zavier himself, the body of episode 5 chapter 5 (R73): in the films' pictures that are not his own eyes (v35.0, R291); never in play",
      p55zavn: "his full body with a face that moves, the same way (the finale's, its cloth cut for a phone's film)",
      p55zavsk: "his skin's own lines and shine",
      p53desmondhf: "Desmond himself with a face that moves: the full body episode 5 chapter 4 wears for the same man (v35.0, R291)",
      p53lilyhf: "Auntie Lily herself with a face that moves: the full body episode 5 chapter 4 wears for the same woman" },
    placeholders: {},
    /* (R34: his LP Phiboon, given in his room where he has none: the curtain warms its model) */
    items: ['amulet'],

    musicVol: 0,
    /* (R58, Chad, 12 Dec 2026: "The background music is all too soft") THE CHAPTER'S OWN MIX (the engine's 87th seam,
       main.js mixSync): its music raised to about -19 dBFS where a phone plays (with nobody speaking), the background dips
       11 dB under a line instead of the game's 8, so every line stays 10 dB or more over what is under it, and a limiter
       holds the sum under full scale (every film of build 33 went over it for a few milliseconds). Measured, film by film,
       as the game plays it: tools/probes/mixrender.mjs */
    mix: { duck: 0.28, limit: true },
    /* THE BEDS (the plan's 11) and the play's loops, each declared at 0 and eased by the play's mixer by place and beat
       (c_play.js bedsTick): his room, the corridor's tubes and drip, the lobby, the lift's motor; the walk up's dread; BACK
       AWAY's pulse, the force's roar and the chant through him. A film's own are its sfx cues (z_tail.js, y_endings.js) */
    /* (R26: his room's own music, u53mroom, a bed like the corridors' (M10)) */
    ambience: { beds: [['u53broom', 0], ['u53bhall', 0], ['u53blobby', 0], ['u53blift', 0], ['u53mwalk', 0], ['u53mback', 0],
                       ['u53roar', 0], ['u53chant', 0], ['u53mroom', 0]] },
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
         plan's own (its 5 and 6), word for word; the marks' words are mine (each names the thing by what the player sees) */
      objDoor: 'Open the door.',
      hotDoor: 'Open the door',
      objLift: 'Go with Desmond to his room.',
      hotLift: 'Get in the lift',
      objOpen508: 'Open Desmond’s door.',
      hotOpen508: 'Open the door',
      // BACK AWAY (the plan's 6; made again at his word, R21 and R22: look, blow, back away): its window's words, START first
      // (v8.7); the input named for the device (v18.5); a blow that fails says why (blowBlind, blowFar, blowFace)
      /* (R32, Chad: "the instructions are so badly written. Can't you write it in very concise, direct, easy to read
         manner?"; R33: "it should say spirit vision not eye, why did it imvent new words?"; R34: the amulet first, then BLOW,
         and four hits a faint. Short steps, one action each, the buttons by the names on them: Inventory, Spirit Vision,
         BLOW. The window keeps line breaks: #event.brief #evPrompt is pre-line) */
      evBackTitle: 'BACK AWAY',
      evBackBrief: 'It’s coming after you. Get to the lift.',
      evBackTouch: '1. Tap Inventory. Put on your LP Phiboon amulet.\n2. Tap Spirit Vision to see it.\n3. When it’s close, face it and tap BLOW.\n4. Pull the stick back to back away.\nIf it hits you 4 times, you faint.',
      evBackKey: '1. Press I. Put on your LP Phiboon amulet.\n2. Press V to open Spirit Vision and see it.\n3. When it’s close, face it and press Space to BLOW.\n4. Press S to back away.\nIf it hits you 4 times, you faint.',
      blowBlind: 'You can’t see it. Open your Spirit Vision.',
      blowFar: 'Not yet. Let it come closer.',
      blowFace: 'Turn and face it.',
      objBack: 'Back away to the lift.',
      objWear: 'Open Inventory and put on your LP Phiboon amulet.',
      objBackHits: 'Back away to the lift. Hits: {n} of {of}.',
      hitCount: 'HIT {n} OF {of}',
      blowReady: 'Now you can BLOW.',
      lostSay: 'It hit you four times, and you fainted in the corridor.',
      lostTeach: 'Know when to respond, know how to protect yourself, and know when to simply walk away.',
      objInLift: 'Get in the lift.',
      blowLabel: 'BLOW',
      hotInLift: 'Get in the lift',
      /* (the decision's thing to press, the lift's buttons, if he steps back from the question: mine) */
      hotPanel: 'Decide'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'zv53'
  };
