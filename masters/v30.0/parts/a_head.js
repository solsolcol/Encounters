/* Episode 5 · Chapter 2 · "The Language I Couldn't Understand"
   ---------------------------------------------------------------------------
   THE SECOND CHAPTER OF CASE FILE 5, "The Signal And The Translator": S1·17, case five, his third year under Grandmaster
   Pho. A friend, Darren, asks him to come by his café after closing; something sometimes takes Darren over, and
   mid-sentence it happens. Pho is in Thailand. He tries anyway to draw it out from the forehead: a tug of war of forty-five
   minutes that nothing wins, and he is spent. He video-calls Thailand; Pho murmurs in a language he has never heard, the
   same one he once murmured himself when his Lersi came (episode 4 chapter 5), and it leaves. Pho explains Thep and Pee;
   Darren admits the Yin amulet by his till and the promise he never kept. "I simply did not have the translator yet."

   THIS FILE IS GENERATED (masters/v30.0/assemble.py, from masters/v30.0/parts/*.js and the script,
   masters/v30.0/script/lines.json): edit the parts and the script and assemble again, never this file.
   docs/V30.0-E5C2-PLAN.md is the design (its 0 Chad's words, the contract; its 5 the story beat by beat and every line,
   its 6 the tug of war, its 7 the decision, its 8 the four endings, its 9 the lesson card, its 10 the films, its 11 the
   sound); docs/V30.0-E5C2-BUILD.md is where the build stands (read it first).

   WHAT THIS FILE IS TODAY: THE SKELETON (the tracker's M1). The chapter's data and every word of it are in place; its
   places, its people, its play and its films are stand-ins, each marked where it stands with the piece that builds it:
     TODO-WORLD   the places (b_world.js: plain shells of the café after closing, its street, the back lane, the bus stop,
                  and Grandmaster Pho's room in Thailand; the plan's 3 and 10)
     TODO-CAST    Darren (c_cast.js: one of the game's own men wears the role until his own body lands, p52darren; M3)
     TODO-PLAY    a phase's play (c_play.js: one thing to press for each order; the tug of war the engine's own kind at
                  its own numbers, ENGINE's eighty-third seam; the plan's 5 and 6)
     TODO-FILM    a film or an ending (z_tail.js, y_endings.js: its lines shown over a held picture; the plan's 5, 8, 10)
     TODO-SOUND   a line's take and its measured length (lines.json; every length here is PROVISIONAL), the two languages,
                  the beds, the music, the effects (the plan's 11)
   A line whose take has not landed is shown as a caption for its provisional length, so the skeleton can be walked and
   read from its first frame to its four endings.

   CHAD'S DIRECTION (4 Dec 2026, the plan's 0): the café after closing (R8); Darren, no apron (R8: "Darren but no apron");
   a small Yin amulet in a clear case (R8); lesson card 1 (R8); the choice and its four answers as written, Grandmaster
   Pho's lines as written (R9). The plan approved whole: built end to end without stopping for approvals.

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain). The master who made the amulet is
   kind throughout (ending B: "No problem. Come when you're ready."); the presence is never a body, only a dark glow in
   Spirit Vision and a murmur; the wish and the debt are Darren's own. GOLD is Grandmaster Pho's alone (v25.5).

   THE ENDINGS STOP THAT NIGHT (the latest, A, at first light): Pho's promise to settle it when he is back is never shown. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     WORLD's to tune (masters/v30.0/parts/b_world.js builds the places these light; TODO-WORLD). The looks of the plan's 3
     and 10, each the sky, the fog and the three global lights. A key's direction is where its light comes from: the street
     is to the café's +z (its glass front), Thailand's lamp beside Grandmaster Pho. */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* THE CAFÉ AFTER CLOSING (10:12 to about 11 PM): its half-off warm service lights over the counter and the one table, the
     street's sodium and white LED through the glass (painted in the world: b_world.js) */
  const CAFE = sky({
    stops: [[0.00, '#2a3048'], [0.20, '#20263c'], [0.50, '#181d32'], [0.80, '#11152a'], [1.00, '#0c1022']],
    bg: 0x121626, fog: [0x141828, 0.006],
    hemi: [0xffe2c0, 0x4a3c30, 0.66], key: [0xffd2a0, 0.56, -1.2, 2.4, -1.6], fill: [0x8090b0, 0.22],
    stars: 0, moon: 0,
    vmHemi: [0xffe2c0, 0x4a3c30, 0.66], vmKey: [0xffd2a0, 0.48] });
  /* THE STREET AT NIGHT (the five-foot way, the road, the bus stop: the opening's outside and ending D): sodium orange and
     white LED, the sky the city's glow */
  const STREET = sky({
    stops: [[0.00, '#4a4660'], [0.12, '#36364e'], [0.35, '#262a40'], [0.70, '#181c30'], [1.00, '#101426']],
    bg: 0x161a2c, fog: [0x1c1e30, 0.0075],
    hemi: [0xd8b890, 0x2e2a2a, 0.5], key: [0xffb070, 0.42, 0.4, 2.6, 2.0], fill: [0x6a78a8, 0.22],
    stars: 0.03, moon: 0,
    vmHemi: [0xd8b890, 0x2e2a2a, 0.5], vmKey: [0xffb070, 0.4] });
  /* GRANDMASTER PHO'S ROOM IN THAILAND AT NIGHT (the call and the teaching): one warm lamp beside him, the teak dark, the
     garden black through the window */
  const THAI = sky({
    stops: [[0.00, '#1c2030'], [0.30, '#141826'], [0.70, '#0e111e'], [1.00, '#0a0c18']],
    bg: 0x0c0e18, fog: [0x0e1018, 0.008],
    hemi: [0xffd8a8, 0x3a2c20, 0.6], key: [0xffc888, 0.7, 1.4, 1.6, 0.8], fill: [0x6a5a50, 0.18],
    stars: 0, moon: 0,
    vmHemi: [0xffd8a8, 0x3a2c20, 0.6], vmKey: [0xffc888, 0.5] });
  /* THE BACK LANE UNDER ONE LAMP (ending C): the bin, a drain, one lamp's cold white */
  const LANE = sky({
    stops: [[0.00, '#30344a'], [0.30, '#22263a'], [0.70, '#161a2c'], [1.00, '#0e1122']],
    bg: 0x10131f, fog: [0x12141f, 0.009],
    hemi: [0xb8c4d8, 0x24242a, 0.42], key: [0xdce6ff, 0.5, 0.2, 3.0, 0.4], fill: [0x505c88, 0.18],
    stars: 0.02, moon: 0,
    vmHemi: [0xb8c4d8, 0x24242a, 0.42], vmKey: [0xdce6ff, 0.42] });
  /* FIRST LIGHT (ending A: the street starting to get light, the first bus, the hawker centre across the road switching on) */
  const FIRST = sky({
    stops: [[0.00, '#e8b890'], [0.10, '#c8a8a0'], [0.30, '#8c90ac'], [0.60, '#5a6890'], [1.00, '#3c4a76']],
    bg: 0x6a7090, fog: [0x7a7c94, 0.004],
    hemi: [0xd8d4e0, 0x5a4e48, 0.72], key: [0xffc8a0, 0.5, 0.4, 1.2, 3.0], fill: [0x8090c0, 0.24],
    stars: 0, moon: 0, sun: 0.2,
    vmHemi: [0xd8d4e0, 0x5a4e48, 0.72], vmKey: [0xffc8a0, 0.46] });
  const PRESETS = { CAFE, STREET, THAI, LANE, FIRST };

//@@LINES

  /* A FILM'S TIMES are built from SECS (chapter 3's tl, as episode 4 and episode 5 chapter 1 have it): a list of ['line',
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
    id: 2,
    episode: 5,
    /* (the casebook's own title: v23.3) */
    title: 'The Language I Couldn’t Understand',
    cardLabel: 'Chapter 2',
    cardTitle: 'The Language I Couldn’t Understand',
    /* (mine: the plan writes none; plain words, the opening's own situation) */
    brief: 'A friend asked you to come by his café after closing. He said there was something he wanted to talk about.',
    /* THE DECISION (the plan's 7, Chad's R9: "OK as written"), at the turning point, Darren's confession, as the amulet is
       set down. Its question and its four answers word for word; ranks A best, B good, C bad, D worst; not timed. Four
       KINDS of answer (settle it through the teacher, settle it alone, get rid of it, keep the gain) and four roads to the
       same place: in every one he learns, through his teacher, what is owed. Checked against every earlier decision in the
       plan's 7: none turned on a promise owed to a spirit.
       THE DELTAS are the plan's own (its 7: sanity / awareness / wisdom), D critical.
       EACH `say` is the plan's own line under the card (its 7; held to the script's zv52A to zv52D by the assembler).
       EACH `teach` (the case file's own sentence first, then what he did) is MINE: the plan writes none. */
    prompt: 'He’s told you everything. What should he do about the promise?',
    choices: [
      { k: 'A', text: 'Keep it safe. When Grandmaster Pho is back, go settle it with him.',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'He’ll keep his promise. Pho will go with him.',
        teach: 'If you receive, you must return. He will pay back what he promised, and he will do it with the one who has already given his word to settle it.' },
      { k: 'B', text: 'Go back to the one who made it and settle it yourself.',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I should have let Pho finish first.',
        teach: 'If you receive, you must return. Wanting to pay it back was right, but Grandmaster Pho had already given his word to settle it, and you went around him.' },
      { k: 'C', text: 'Just throw it away.',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'Throwing it out made it worse.',
        teach: 'Never make wishes from unknown sources or spirits lightly. A promise that is owed does not end when the thing is thrown away, and treating it with disrespect only made it worse.' },
      { k: 'D', text: 'Keep it. It’s been good for the shop.',
        d: { sanity: -3, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I told him to keep it. I was wrong.',
        teach: 'If you receive, you must return. He kept the gift and forgot what he owed for it, and that is how all of this began.' }
    ],
    /* THE LESSON CARD (the plan's 9, option 1: Chad's pick, R8, "Gift, not mastery"): the case file's own words, both halves,
       the player's and the friend's. No Pali term (v11.10) */
    core: 'A gift is not the same as mastery.<br><i>If you receive, you must return.</i>',

    /* THE WORLD (masters/v30.0/parts/b_world.js; the plan's 3 and 10): units metres, y up. TODO-WORLD: two pocket worlds
       past the lens's far plane (160 m) from each other (v8.9): the café and its street at the origin (the glass front on
       +z, the back lane behind -z, the bus stop down the road), Grandmaster Pho's room in Thailand 300 m along +x. b_world.js
       sets the spawn, the decision's anchor and the bounds from its places. */
    spawn:     { x: 1.6, y: 1.62, z: -0.2, rot: -1.09 },
    shrine:    { x: 2.3, z: -1.0 },                // the engine's anchor (ghost: null): the one table still down, where the amulet is set
    ghostHome: { x: 2.3, z: -1.0 },
    bounds:    { minX: -60.0, maxX: 312.0, minZ: -20.0, maxZ: 20.0 },

    ghost: null,
    fireLight: null,
    daylight: CAFE,
    render: { freePictures: true },
    /* SPIRIT VISION (chapter 4's fiftieth seam, as episode 4 chapters 4 and 5 and episode 5 chapter 1 tuned it): offered from
       the first play (the plan's 6); the dark glow over Darren, thickest at his forehead (ctx.spiritAura), the thread from the
       amulet (ctx.spirit), Grandmaster Pho's gold in the call. Its reach is the café and the street through its glass.
       TODO-SOUND: its own two sounds (u52...), never another chapter's; until they land it is silent */
    vision: { rmax: 70, sky: 70, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1 },
    /* (in the run from its first build: Chad's rule of v27.0, every build a full release; never a preview chapter) */

    assets: [
      /* >>> this chapter's own keys: written by masters/v30.0/keys.py (edit its table, not this list) >>> */
      'p52darren', 'p52darrenh', 'p52darreneyes', 'p52darrenheyes', 'w52counter', 'w52till', 'w52table', 'w52bench',
      'w52shelf', 'w52menu', 'w52clock', 'w52sign', 'w52kopi', 'w52cup', 'w52saucer', 'w52glass', 'w52napkin',
      'w52hook', 'w52bin', 'w52busstop', 'w52chair', 'w52amulet', 'w52jacket',
      /* <<< this chapter's own keys <<< */
      /* the shared cast's reuse and stand-ins (masters/v30.0/parts/c_cast.js), each declared in `reuseInEpisode`:
         Grandmaster Pho as episode 4 and episode 5 chapter 1 cast him seated (his own file, look D), the white cloth over his
         crossed legs; and Darren's stand-in until his own body lands (TODO-CAST) */
      'pho', 'w3pholap', 'p4ravi', 'p4ravim', 'p4ravih'
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {},
    /* what it takes from episode 4, declared all the same (v17.4: any reuse is declared), and what wears a role until its
       own model lands */
    reuseInEpisode: {
      pho: "Grandmaster Pho, Chad's own model, as episode 4 chapters 3 to 5 and episode 5 chapter 1 cast him (his look D): seated cross-legged in his room in Thailand on the call, framed head and shoulders (the plan's 4 and 10)",
      w3pholap: "the white cloth over Grandmaster Pho's crossed legs, episode 4 chapter 3's hall, as episode 5 chapter 1 seats him",
      p4ravi: "STAND-IN for Darren until his own body lands (p52darren, CAST, M3): Ravi, Amma's son, met only in episode 4 chapter 4 and never in episode 5; standing only (he has no seated or lying take), so he is drawn where Darren stands and hidden where Darren sits or lies",
      p4ravim: "Ravi's lighter body, with the stand-in", p4ravih: "Ravi's full body within 2.2 m, with the stand-in" },
    placeholders: {
      p4ravi: "Darren's stand-in: goes when p52darren lands (docs/V30.0-E5C2-BUILD.md M3)",
      p4ravim: "Darren's stand-in (its lighter body)", p4ravih: "Darren's stand-in (its full body)" },
    items: [],

    musicVol: 0,
    /* THE BEDS (the plan's 11) and the play's loops, each declared at 0 and eased by the play's mixer by place and beat.
       TODO-SOUND: none yet (u52...: the café, the back lane, the bus stop, Thailand; the tug of war's line) */
    ambience: { beds: [] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer',
      interactTouch: 'Tap to answer',
      actLine: 'Press E to answer',
      actLineTouch: 'Tap to answer',
      /* EVERY WORD THE PLAYER READS IS PLAIN, DIRECT, EVERYDAY ENGLISH (Chad, R112 of episode 4 chapter 5). The orders are
         the plan's own (its 5), word for word; the marks' words are mine (each names the thing by what the player sees) */
      // KEEP HIM SAFE (the plan's 5, beat 2)
      objTable: 'Move the table away from him.',
      objLay: 'Get him lying on the bench.',
      objCheck: 'Check on him.',
      objDraw: 'Try to draw it out from his forehead.',
      hotTable: 'Move the table',
      hotLay: 'Lay him down',
      hotCheck: 'Check on him',
      hotDraw: 'Draw it out',
      // THE TUG OF WAR (the plan's 6): its window's words, START first (v8.7); the input named for the device (v18.5)
      evTugTitle: 'PULL IT OUT',
      evTugBrief: 'Something has hold of him. Hold to pull it out from his forehead. When it pulls back, let go, or it costs you.',
      evTugTouch: 'Hold a finger anywhere on the screen to pull. Lift it when the line goes dark.',
      evTugKey: 'Hold the mouse button, E or Space to pull. Let go when the line goes dark.',
      // SIT WITH HIM (the plan's 5, beat 6)
      objWater: 'Get him some water.',
      objSit: 'Sit with him.',
      hotTap: 'Fill a glass',
      hotSit: 'Sit down',
      /* (the decision's thing to press, the amulet set on the table between them; mine) */
      hotAmulet: 'The amulet'
    },
    sayPrefix: 'zv52'
  };
