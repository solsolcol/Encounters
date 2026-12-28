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

   WHAT THIS FILE IS (begun 4 Dec 2026 as the tracker's M1 skeleton; built since): the places (b_world.js), Darren's own body
   (c_cast.js), the play (c_play.js: the three orders, the tug of war, the water, the confession, the thread in Spirit
   Vision, the question), the films (c_yfilm.js, z_tail.js, y_endings.js), the voices and the sound (a_sounds.js; the play's
   own beds and sounds in c_play.js, build 6). A line whose take has not landed would be shown as a caption for its length,
   so a beat chained on a line never stops (none is missing today).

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
     tuned by WORLD (masters/v30.0/parts/b_world.js builds the places these light). The looks of the plan's 3
     and 10, each the sky, the fog and the three global lights. A key's direction is where its light comes from: the street
     is to the café's +z (its glass front), Thailand's lamp beside Grandmaster Pho. */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* THE CAFÉ AFTER CLOSING (10:12 to about 11 PM): its half-off warm service lights over the counter and the one table, the
     street's sodium and white LED through the glass (painted in the world: b_world.js) */
  /* (R54: the sky over a city at night, warmed at the horizon by its lights, as a Singapore night's is (0 under foot, 0.5 the
     horizon, 1 overhead); the haze thinner, so the city round the field is seen to its edge) */
  const CAFE = sky({
    stops: [[0.00, '#262838'], [0.46, '#2e2c40'], [0.50, '#4a3e54'], [0.53, '#3e3850'], [0.58, '#2a2a42'], [0.68, '#1a1e34'], [0.84, '#11152a'], [1.00, '#0c1022']],
    bg: 0x121626, fog: [0x1a1a2c, 0.0048],
    hemi: [0xffe2c0, 0x4a3c30, 0.66], key: [0xffd2a0, 0.56, -1.2, 2.4, -1.6], fill: [0x8090b0, 0.22],
    stars: 0, moon: 0,
    vmHemi: [0xffe2c0, 0x4a3c30, 0.66], vmKey: [0xffd2a0, 0.48] });
  /* THE STREET AT NIGHT (the five-foot way, the road, the bus stop: the opening's outside and ending D): white LED (R52: the
     real street's lamps), the sky the city's glow */
  const STREET = sky({
    stops: [[0.00, '#2a2a3c'], [0.46, '#322e42'], [0.50, '#524458'], [0.53, '#463c54'], [0.58, '#302e46'], [0.68, '#1e2238'], [0.84, '#141830'], [1.00, '#101426']],
    bg: 0x161a2c, fog: [0x201f32, 0.0058],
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
  /* FIRST LIGHT (ending A: the street starting to get light, a bus heard on Sims Avenue, the coffee shop at the row's end opening,
     the first train sliding into Aljunied station; R52) */
  const FIRST = sky({
    stops: [[0.00, '#e8b890'], [0.10, '#c8a8a0'], [0.30, '#8c90ac'], [0.60, '#5a6890'], [1.00, '#3c4a76']],
    bg: 0x6a7090, fog: [0x7a7c94, 0.004],
    hemi: [0xd8d4e0, 0x5a4e48, 0.72], key: [0xffc8a0, 0.5, 0.4, 1.2, 3.0], fill: [0x8090c0, 0.24],
    stars: 0, moon: 0, sun: 0.2,
    vmHemi: [0xd8d4e0, 0x5a4e48, 0.72], vmKey: [0xffc8a0, 0.46] });
  const PRESETS = { CAFE, STREET, THAI, LANE, FIRST };

//@@LINES

  /* THE PHI'S LANGUAGE (R44 to R46, 5 Dec 2026; docs/V30.0-E5C2-STORY2.md): the spirit's own words, heard through Darren's
     mouth all night (u52phi1..6: his voice taken down, an octave under it, a reversed echo before each phrase:
     masters/v30.0/sound/batch13.py) and, on the call, whispered back by Grandmaster Pho through the phone (u52pho1..3). Made-up
     words (never English or Thai: every take heard by a transcriber, those it wrote English from refused; each phrase's words
     are written at its cue in the films and in masters/v30.0/sound/batch13.py). HEARD, NEVER CAPTIONED (R55, 7 Dec 2026: "There
     is no need for captions for the phi language"; until then its words stood where captions go) and never translated: he
     cannot understand them (the case: "I had the connection ... I simply did not have the translator yet"); the teaching's
     meaning of the one it kept saying is Grandmaster Pho's own line, ph52t6, heard. Each phrase's length, measured
     (assets/audio-opus) */
  const PHI_SECS = { u52phi1: 5.06, u52phi2: 3.38, u52phi3: 2.82, u52phi4: 4.42, u52phi5: 8.66, u52phi6: 3.54,
                     u52pho1: 4.97, u52pho2: 5.05, u52pho3: 2.97 };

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
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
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
        teach: 'If you receive, you must return. He will pay what he owes, openly, with the one who has already given his word to settle it.' },
      { k: 'B', text: 'Go back to the one who made it and settle it yourself.',
        d: { sanity: 3, awareness: 6, wisdom: 9 }, verdict: 'good',
        say: 'I should have let Pho finish first.',
        teach: 'If you receive, you must return. Wanting to pay what he owed was right, but Grandmaster Pho had already given his word to settle it, and Darren went around him.' },
      { k: 'C', text: 'Just throw it away.',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'Throwing it out made it worse.',
        teach: 'A debt does not end when the thing is thrown away. Throwing it out was one more way of pretending he owed nothing, and treating it with disrespect only made it worse.' },
      /* (R75, 7 Dec 2026: "option 4 should not be to keep it, but to challenge the amulet directly yourself as the player,
         thats why it caused darren to faint after player leaves the shop": his own challenge to it, there and then) */
      { k: 'D', text: 'Leave it to me. I’ll challenge it myself, right now.',
        d: { sanity: -3, awareness: 0, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I fought it alone. Darren paid for it.',
        teach: 'Know your limits, and do not take on what you are not ready for. It was only waiting to be paid, and Grandmaster Pho had already given his word to settle it. Challenging it alone only turned it on Darren.' }
    ],
    /* THE LESSON CARD (R70 to R78, 7 Dec 2026: the teachings had drifted from "real spiritual wisdom, dhamma and pali";
       three options put to him, plan §9.1, and his pick, R77, "Iṇa (debt)", exactly as shown to him): the case file's own
       words first, then the Pali naming what the story turns on, a debt received, hidden and pressed for, with its sutta
       (AN 6.45, the Iṇa Sutta, checked at the source). Was R8's "A gift is not the same as mastery. / If you receive, you
       must return." The four lines under the answers written again around it */
    core: 'If you receive, you must return. Darren pretended for three years that he owed nothing, and that is when it came to collect.<br><i>Iṇa: what is owed and hidden presses, then hounds (AN 6.45).</i>',

    /* THE WORLD (masters/v30.0/parts/b_world.js; the plan's 3 and 10): units metres, y up. Two pocket worlds
       past the lens's far plane (160 m) from each other (v8.9): the café and its street at the origin (the glass front on
       +z, the back lane behind -z, the bus stop round the corner on Sims Avenue: R52, the real Lorong 25A by Aljunied
       station), Grandmaster Pho's room in Thailand 300 m along +x. b_world.js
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
       Its own two sounds (build 6): chapter 4's, copied under this chapter's names (u52vison, u52visoff: v7.1), as episode 5
       chapter 1 copies them; no bed of its own: the café's and the Pee's murmur play under it (c_play.js) */
    vision: { rmax: 70, sky: 70, outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              /* (R31 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026, "do every chapter have the proper and complete spirit vision with
                 all of its effects?": what Spirit Vision has where it began, his words of 17 Nov, "its own sounds, ambience and
                 music, the heart rate and its beat rising": its bed, its music and its heart, episode 4 chapter 4's at its levels
                 under this chapter's names (the strain ring's steps still set the rate as the eye stays open)) */
              heart: { bpm: 112, rest: 76, sound: 'u52heart', vol: 0.55, secs: 2.2, restSecs: 4.5 },
              sound: { on: 'u52vison', off: 'u52visoff', vol: 0.85, bed: ['u52visbed', 0.56], music: ['u52vismus', 0.32], duck: 0.6 } },
    /* (in the run from its first build: Chad's rule of v27.0, every build a full release; never a preview chapter) */

    assets: [
      /* >>> this chapter's own keys: written by masters/v30.0/keys.py (edit its table, not this list) >>> */
      'p52darren', 'p52darrenhf', 'p52darreneyes', 'p52darrenheyes', 'p52faces', 'w52counter', 'w52till', 'w52table',
      'w52bench', 'w52shelf', 'w52menu', 'w52clock', 'w52sign', 'w52kopi', 'w52cup', 'w52saucer', 'w52glass',
      'w52napkin', 'w52hook', 'w52bin', 'w52busstop', 'w52chair', 'w52amulet', 'w52jacket', 'w52espresso',
      'w52grinder', 'w52monstera', 'w52pothos', 'w52rubber', 'w52mrtlead', 'w52mrtmid', 'w52signs',
      /* <<< this chapter's own keys <<< */
      /* the shared cast's reuse (masters/v30.0/parts/c_cast.js), declared in `reuseInEpisode`: Grandmaster Pho as episode 4
         and episode 5 chapter 1 cast him seated (his own file, look D), the white cloth over his crossed legs. (Darren's
         stand-in, Ravi, went when Darren's own body landed: 4 Dec 2026) */
      'pho', 'phohf', 'w3pholap'
    ],
    /* FRESH (chaptertest): what this chapter takes from episodes 1 to 3, declared (Chad, v17.4): nothing */
    reuse: {},
    /* what it takes from episode 4, declared all the same (v17.4: any reuse is declared), and what wears a role until its
       own model lands */
    reuseInEpisode: {
      phohf: "Grandmaster Pho's own face, moving: laid over the piece of his model that holds his face and hands, at rest the same to the point (28 Dec 2026, R307)",
      pho: "Grandmaster Pho, Chad's own model, as episode 4 chapters 3 to 5 and episode 5 chapter 1 cast him (his look D): seated cross-legged in his room in Thailand on the call, framed head and shoulders (the plan's 4 and 10)",
      w3pholap: "the white cloth over Grandmaster Pho's crossed legs, episode 4 chapter 3's hall, as episode 5 chapter 1 seats him" },
    placeholders: {},
    items: [],

    musicVol: 0,
    /* THE BEDS (the plan's 11) and the play's loops, each declared at 0 and eased by the play's mixer by place and beat
       (c_play.js bedsTick, build 6): the café after closing, its fridge's hum, the drone and the Pee's murmur while Darren
       is held, the tug of war's music, the wall clock and his breath under it, the confession's music. A film's own are its
       sfx cues (z_tail.js, y_endings.js): under a film every one of these is 0 */
    /* (R63, 7 Dec 2026: the opening's suspense handed from the film's end to its bed, which plays on under the card that follows
       a film (the engine's state stays 'cine' until play: no engine change) into play on one source; R64: the dread after
       the turn, u52m2dread, handed the same way: c_play.js HAND52) */
    ambience: { beds: [['u52bcafe', 0], ['u52fridge', 0], ['u52drone', 0], ['u52pee', 0], ['u52m3tug', 0], ['u52m6conf', 0],
                       ['u52clock', 0], ['u52breath', 0, 0, 1], ['u52m6after', 0], ['u52m1sus', 0], ['u52m2dread', 0]] },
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
      // CLOSING UP (build 13, R43: docs/V30.0-E5C2-STORY2.md beat 2; mine, plain words: R112)
      objChairs: 'Put the chairs up on the tables.',
      objCoffee: 'Pick up the two coffees from the counter.',
      objAmulet: 'Look at the amulet on the shelf by the till.',
      objSeeDarren: 'Look at Darren with your Spirit Vision.',
      objCoffeeTable: 'Take the coffees to the table by the bench.',
      hotChair: 'Put the chair up',
      hotCoffee: 'Pick up the coffees',
      hotAmuletShelf: 'Look at the amulet',
      hotCoffeeTable: 'Put them down',
      // KEEP HIM SAFE (the plan's 5, beat 2)
      objTable: 'Move the table away from him.',
      objLay: 'Get him lying on the floor.',
      objCheck: 'Check on him.',
      /* (build 13, R38 and R44: an order of its own, so the language is seen and heard before he pulls) */
      objLookHim: 'Look at him with your Spirit Vision.',
      objDraw: 'Try to draw it out from his forehead.',
      hotTable: 'Move the table',
      hotLay: 'Lay him down',
      hotCheck: 'Check on him',
      hotDraw: 'Draw it out',
      // THE TUG OF WAR (the plan's 6): its window's words, START first (v8.7); the input named for the device (v18.5)
      evTugTitle: 'PULL IT OUT',
      /* (R23, R24: a rhythm game, coming down three lanes from his forehead; R25, R26: drawn as threads of light and dark
         streaks, the words naming what is seen) */
      evTugBrief: 'Something has hold of him. Pull it out: dark streaks of it come down three threads of light toward you. Hold each one as it reaches the circle at the foot of its thread, and let go as it ends. Miss one and it pulls back, and that costs you.',
      evTugTouch: 'Hold a finger down above the circle a streak is coming to. Two can come at once.',
      evTugKey: 'Hold J, K or L for the left, middle or right thread. Two can come at once.',
      // SIT WITH HIM (the plan's 5, beat 6)
      objWater: 'Get him some water.',
      objSit: 'Sit with him.',
      /* (the thread, the plan's 5 beat 6: "Spirit Vision on it: a faint dark thread from the amulet to him"; the order is mine,
         so the beat is guaranteed to be seen before the question opens: v21.17; a press of the eye: v21.9) */
      objThread: 'Look at the amulet with your Spirit Vision.',
      hotTap: 'Fill a glass',
      hotSit: 'Sit down',
      /* (the decision's thing to press, the amulet set on the table between them; mine) */
      hotAmulet: 'The amulet'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'zv52'
  };
