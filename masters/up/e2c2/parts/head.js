/* Episode 2 · Chapter 2 · "Nobody There"
   ---------------------------------------------------------------------------
   The nights between. Night after night the shower in the block beside bed
   one turns itself on, and it always starts at three. This morning, at the
   cookhouse, he has decided to say something: ask three of the men who sleep
   in that room what they heard, then tell the encik — who is standing in the
   corner watching the recruits eat, the way he always is.

   Two sets in one chapter. The FILM is THE BUNK at night — since v10.1 the
   whole room of chapter 1, rebuilt to its own numbers eighty metres off the
   cookhouse (the nine bunks, the lockers, the long table, the block and its
   far cubicle, and the eight men asleep in it, four statues and four who
   breathe), because Chad's note on v10.0 was exact: "must look exactly to
   how it was built in ep2 chp1 with the bunkmates sleeping on the beds".
   PLAY is the COOKHOUSE: pink laminate tables on steel frames, attached
   benches, trays, Chad's food warmers on the servery and his cafe staff
   behind it, both long sides OPEN onto the camp — the parade square on one
   side, the bunk blocks on the other, trees round both — under a proper
   morning sky. Six admintee doze over breakfast; the encik is the chapter's
   PILE, so this costs the engine nothing.

   Built against the same contract as chapters 1–5, the fixture and e2c1:
   build(ctx) -> stage, scenes[i](c, s, api), intro(c, s, api). The plan is
   docs/V10.0-E2C2-PLAN.md (§7 is v10.1).

   ENGINE SEAMS TOUCHED: none.                                              */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 2,
    episode: 2,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'Nobody There',
    cardLabel: 'Chapter 2',
    cardTitle: 'Nobody There',
    brief: 'Night after night, at three in the morning, the shower beside bed one turns itself on. This morning you have decided to say something. Ask three bunkmates what they heard. Then tell the encik.',
    prompt: 'The encik is watching the recruits eat. You have asked three men. Now you are standing in front of him. What do you say?',
    choices: [
      { k: 'A', text: '"Encik, something happened. I don\'t know what."',
        d: { sanity: 18, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I told him what I knew, and only that. He didn\'t laugh.',
        teach: 'Document before interpreting. Wisdom can include: I don\'t know yet.' },
      { k: 'B', text: '"Encik, the bunk is haunted. I\'m sure."',
        d: { sanity: -12, awareness: -9, wisdom: -30 }, verdict: 'worst', critical: true,
        say: 'I said I was sure. I wasn\'t. Now nobody will listen.',
        teach: 'Confirmation bias can make ordinary events feel like proof.' },
      { k: 'C', text: '"Never mind encik, I think I was just tired."',
        d: { sanity: 9, awareness: -21, wisdom: -21 }, verdict: 'bad',
        say: 'I called it nothing. It wasn\'t nothing. Three a.m. knew that.',
        teach: 'Scepticism is not the same as dismissal.' },
      { k: 'D', text: '"Encik, what do you think it is?"',
        d: { sanity: 15, awareness: 21, wisdom: 30 }, verdict: 'good',
        say: 'He gave me three answers and one rule. The rule was the answer.',
        teach: 'Good guidance expands your thinking; it does not replace your judgement.' }
    ],
    core: '"Haunted, I\'m sure" and "it was nothing" are the same grip on opposite sides. "Something happened, I don\'t know what" is the mind held open until it has enough.<br><i>Diṭṭhupādāna — clinging to a view. Either certainty stops you looking.</i>',

    /* units metres, y up. The cookhouse hall is x −9…9, z −7…7; the servery
       runs along the −x wall, BOTH long sides (±z) are open to the camp
       between pillars, the encik's corner is +x, −z. The parade square lies
       out past the +z side, the bunk blocks past the −z side. The night
       pocket for the film stands eighty metres off at z −80, outside the
       bounds and behind the blocks. */
    spawn:     { x: -5.0, y: 1.62, z: 0, rot: -Math.PI / 2 },   // by the servery, facing down the middle aisle
    shrine:    { x: 7.6, z: -5.6 },                            // the engine's anchor: the encik's corner
    ghostHome: { x: 7.6, z: -5.6 },                            // unused (ghost: null)
    bounds:    { minX: -8.6, maxX: 8.6, minZ: -6.6, maxZ: 6.6 },

    /* the eleventh leak (v4.3): no haunting from the engine. This chapter's
       haunting is the film's, and the memory of it. */
    ghost: null,

    /* v10.1: A PROPER MORNING SKY (Chad: "Sky should be properly done"). A
       Tekong morning at seven: a blue that deepens to the zenith, a warm
       haze on the horizon, the sun up and clouds over it, a light fog so the
       far block and the trees sit in air rather than cut out of it. The
       hands are lit warm from above — outdoors, not under tubes. */
    daylight: {
      stops: [[0.00, '#c9d9e6'], [0.10, '#9dbde0'], [0.30, '#6a9fd8'],
              [0.60, '#4a86cc'], [1.00, '#2f6fbd']],
      bg: 0x8fb4d8,
      fog: [0xb4cadf, 0.0055],
      hemi: [0xdce9f5, 0x8a8a78, 1.0],
      key: [0xfff0d8, 0.95, 14, 20, 8],
      fill: [0xbfd3e6, 0.35],
      stars: 0, moon: 0,
      sun: 0.8, clouds: 0.5,
      vmHemi: [0xf1f4f8, 0x9a9488, 0.95],
      vmKey: [0xfff2dc, 0.7]
    },

    /* v10.1: the bunk pocket is the whole room, so it needs the room's
       models — the bunks, the two sleeper files — and the trees outside;
       the cookhouse gets Chad's staff and his food warmers. */
    assets: ['admintee', 'encik2', 'bunkbed', 'sleeper', 'sleepanim',
             'tree1', 'tree2', 'tree3', 'tree4', 'cafestaff', 'foodwarmer',
             'fbosling'],   // v14.16: the flagpole ghost (v10.8), declared

    /* v10.1: the cookhouse is LOUD. Four loops layered over the room tone —
       the men talking (`cookchat`), the kitchen behind the hatch
       (`kitchen`, keyed to how close the player stands to the servery), a
       (v10.1–v10.3 a morning bed, `cookmusic`, ran here too; retired at v10.4
       — the episode's dread bed IS the chapter's music now, at 0.85, Chad's
       "same loud eerie music ... throughout this entire chapter") — and the
       episode's dread under everything. `showerrun` and `clocktick` are the film's
       and scene C's, written up by the chapter (a loop at 0 is never decoded
       until it is asked for). The four hall loops are DUCKED to nothing in
       every cut to the bunk. */
    musicVol: 0,
    /* v10.4, Chad: "For ep 2 chp 2 playable scene and throughout this entire
       chapter, i want the same loud eerie music in the background." The
       cookhouse's morning bed (`cookmusic`, v10.1/v10.2) is retired and the
       dread runs at chapter 1's level, keyed to nothing — film, hall, scenes. */
    ambience: { beds: [['cookamb', 0.26], ['cookchat', 0.30], ['kitchen', 0.24],
                       ['e2dread', 1.0], ['showerrun', 0], ['clocktick', 0]] },   // v10.7: the dread at full (was 0.85), and its file levelled by RMS

    words: {
      /* v13.0 (Chad: "the 'the encik' label still appears when player is near
         to him and looking at him. I dont think this serves any real purpose").
         An EMPTY approach word means no floating label at all — the engine
         shows the prompt only when a chapter has given it something to say,
         which is the sheet's own rule for an empty cell. */
      approach: '',
      act: 'E to speak to the encik',
      actTouch: 'Tap to speak to the encik',
      interact: 'E to speak to the encik',
      interactTouch: 'Tap to speak to the encik',
      actLine: 'Press E to speak to the encik',          // v18.5: Step back's hint (the fallback named chapter 1's pile of notes)
      actLineTouch: 'Tap to speak to the encik',
      presence: 'Something followed you here.',
      objAsk: 'Ask three bunkmates what they heard · {n}/3',
      objEncik: 'Tell the encik',
      hotBunkmate: 'Ask your bunkmate',
      hotRecruit: 'Ask him',
      hotRecruit2: 'Ask the recruit beside him'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'n2'
  };

  /* the night the FILM is shot in — e2c1's NIGHT */
  const NIGHT = {
    stops: [[0.00, '#1a1714'], [0.20, '#121420'], [0.45, '#0b1020'],
            [0.75, '#060912'], [1.00, '#03050a']],
    bg: 0x070a10,
    fog: [0x090d14, 0.020],
    hemi: [0x2c3652, 0x0f1114, 0.55],
    key: [0x8fa4c8, 0.35, 20, 16, 4],
    fill: [0x4e6086, 0.18],
    stars: 0.9, moon: 0,
    sun: 0, clouds: 0.25,
    vmHemi: [0x2e3a58, 0x0c0e12, 0.5],
    vmKey: [0x8ea3cc, 0.42]
  };

  /* the measured length of every line said outside a cutscene. v10.1: the
     "it starts at 3am" line is `r2hear` (David, a Singaporean Chinese voice —
     Chad's ask), said by a fourth recruit; `b2hear` stays in the pack unused. */
