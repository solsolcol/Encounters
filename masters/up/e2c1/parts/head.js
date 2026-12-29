/* Episode 2 · Chapter 1 · "The Worst Bed"
   ---------------------------------------------------------------------------
   Hawk Company's bunk on Tekong, day one of Basic Military Training. Twenty
   recruits to a room, two rows of double-deck beds, and his is the bottom
   bunk nearest the toilet door — bed one, the one nobody wanted. The day
   (fall in, the standby bed, the bunk), lights out, and at three in the
   morning the shower in the block beside his bed turns itself on.

   The first chapter built on the PLAY KIT (v7.0): a timed fall-in, a
   reaction test for the standby bed, hotspots round the bunk, lying down in
   play, the sky tweened from morning to night, presence without a ghost
   mesh, conduct on the card, a saved phase. Episode 2's axis is EXPOSURE —
   a dormitory of strangers, a sound nobody else reacts to, and a rule (no
   talking after lights out) that makes the human answer cost something.

   Built against the same contract as chapters 1–5 and the fixture:
   build(ctx) -> stage, scenes[i](c, s, api), intro(c, s, api). The plan
   this chapter was built from, checkpoint by checkpoint, is
   docs/V7.1-E2C1-PLAN.md; the models are docs/E2-SOLDIER-MODELS.md.

   ENGINE SEAMS TOUCHED: none. Every verb here is v7.0's kit.              */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 1,
    episode: 2,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Worst Bed',
    cardLabel: 'Chapter 1',
    cardTitle: 'The Worst Bed',
    brief: 'Day one of Basic Military Training. Nine recruits to a bunk, and yours is the bottom bed nearest the toilet door. Nobody wanted it. Get through the day; then get through the night.',
    prompt: 'Three in the morning. The shower in the block next to your bed has turned itself on. What do you do?',
    choices: [
      { k: 'A', text: 'Get up and open the toilet door.',
        d: { sanity: 0, awareness: 15, wisdom: 6 }, verdict: 'good',
        say: 'I got up and looked. I found water, and nothing else, and a corridor I did not like.',
        teach: 'Investigating can provide information, but moving straight toward uncertainty is not automatically the wisest first step.' },
      { k: 'B', text: 'Stay still and listen.',
        d: { sanity: 9, awareness: 18, wisdom: 18 }, verdict: 'best',
        say: 'I stayed still and listened. What I heard was a sound. What it meant, I did not know yet.',
        teach: 'Hearing something frightening is an observation. Deciding what caused it is an interpretation.' },
      { k: 'C', text: 'Whisper to your bunkmate — "You awake?"',
        d: { sanity: 6, awareness: 15, wisdom: 15 }, verdict: 'good',
        say: 'I asked the one person who could tell me. He heard nothing. That was worth knowing.',
        teach: 'Check simple human explanations before building a more complicated interpretation.' },
      { k: 'D', text: 'It\'s a ghost — blanket over your head.',
        d: { sanity: -15, awareness: -9, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I decided what it was before I knew anything. Under the blanket, the water kept running.',
        teach: 'Fear is a signal, not proof.' }
    ],
    core: 'Attention is not neutral. To acknowledge a presence is to open a connection that was not there. If nothing is asking anything of you, give it nothing.<br><i>What you attend to, attends to you.</i>',

    /* units metres, y up. The bunk is one long room (x −6…6, z −4…4); the
       shower block is off its +z end; a balcony runs along +x with the parade
       square past its parapet. docs/V7.1-E2C1-PLAN.md §6 has the map. */
    spawn:     { x: 0, y: 1.62, z: -3.4, rot: Math.PI },   // just inside the entrance, FACING down the room (v7.5: rot)
    shrine:    { x: -4.6, z: 3.0 },               // the engine's anchor: his bed
    ghostHome: { x: -3.6, z: 6.0 },               // unused (ghost: null): the block's corridor
    bounds:    { minX: -5.7, maxX: 20.0, minZ: -3.7, maxZ: 7.2 },   // v9.2: out past the balcony onto the parade square, where the fall-in is now

    /* the eleventh leak (v4.3): NO haunting from the engine. The presence in
       this chapter is the kit's — a bar that drains while the shower runs —
       and one figure for one frame in scene A, a chapter prop. */
    ghost: null,

    /* v7.5: THE EVENING. The wall clock says 21:58 when play begins, and
       until now the sky outside said ten in the morning — the film crossed
       a day and then handed back a morning, which Chad saw as "the intro
       cinematic suddenly turn into night, and then gameplay is morning
       again". Play begins in the evening the film ends on: dusk gone to a
       deep blue, the square under sodium lamps, the room lit by its own
       tubes (so the HANDS are lit warm, not by the sky). MORNING (below) is
       what the film opens in; NIGHT is what lights out goes to. */
    daylight: {
      stops: [[0.00, '#2a2420'], [0.20, '#1a1e30'], [0.45, '#111a30'],
              [0.75, '#0a1224'], [1.00, '#060b18']],
      bg: 0x0d1424,
      fog: [0x10161f, 0.016],
      hemi: [0x3a4664, 0x1a1a18, 0.75],
      key: [0x9fb0d0, 0.32, 20, 16, 4],
      fill: [0x556890, 0.22],
      stars: 0.55, moon: 0,
      sun: 0, clouds: 0.3,
      vmHemi: [0xeef1f4, 0x6a6660, 0.9],
      vmKey: [0xfff2dc, 0.62]
    },

    /* v8.3: `fbonosling` is gone from the chapter — the bunkmate wears the
       admin tee now and nobody else was ever the FBO without a rifle, so it
       stopped being downloaded (4.1 MB off e2c1's asset bill). The key stays
       in build.py for a later chapter. */
    assets: ['fbosling', 'admintee', 'botak', 'encik2', 'sleeper', 'sleepanim',
             'tree1', 'tree2', 'tree3', 'tree4', 'hdb', 'bunkbed'],   // v14.16: bunkbed declared (v9.0 loaded it undeclared)

    /* the explore music bed is chapter 1's title theme and has no place in a
       bunk; this chapter's own bed (e2bed) is a loop the night starts. */
    musicVol: 0,
    ambience: { beds: [['bunkday', 0.24], ['fanloop', 0.14], ['clocktick', 0.06]] },

    /* every word this chapter puts on the screen outside a card: the five
       the engine names the pile by, the presence banner, and (v7.1) the
       kit's words — objectives, hotspot prompts, event titles, conduct
       notes, the standby bed's eight items. All of them reach the sheet. */
    words: {
      approach: 'your bed',
      /* v8.7: 'Lie down' was the hint for a toggle that no longer exists —
         and never did anything the chapter needed. The bed now names what
         it is, and the badge only appears when it has something to do. */
      act: 'E at your bed',
      actTouch: 'Tap your bed',
      interact: 'E at your bed',
      interactTouch: 'Tap your bed',
      actLine: 'Press E at your bed',          // v18.5: Step back's hint (the fallback named chapter 1's pile of notes)
      actLineTouch: 'Tap your bed',
      presence: 'Something is in the block.',
      objArrive: 'Find your bed — bed one',
      objFallIn: 'FALL IN — on the yellow line',
      objLate: 'FALL IN — get to the line',
      objPunish: 'TWENTY PUSH-UPS — the whole section',
      objCount: 'REPORT STRENGTH — number off',
      objStandby: 'Back to your bed — standby bed',
      objStood: 'Stand by your bed — wait for orders',
      objBed: 'STANDBY BED — lay it out, fast',
      bedBrief: 'Drag each item on the left onto its place on the right. The faster you lay the whole set out, the better it is inspected — and every item put in the wrong place costs you.',
      objFree: 'Look around the bunk before lights out — check the toilet block',
      objWarn: 'Lights out is coming — get to your bed',
      objLights: 'Lights out',
      objFear: 'FEAR CONTROL — keep the beat',
      hotShower: 'Look into the shower block',
      hotBuddy: 'Talk to him',
      hotBunkmate: 'Ask him about bed one',
      evBed: 'STANDBY BED',
      evFear: 'FEAR CONTROL',
      noteOnTime: 'Fell in on time.',
      noteLate: 'Late to fall in. Push-ups.',
      noteBedOk: 'A good standby bed.',
      noteBedFail: 'The bunk did it again because of you.',
      item1: 'Towel',
      item2: 'Boots',
      item3: 'FAD kit',
      item4: 'Toggle rope'
    },
    lines: { near: 'n1near', close: 'n1near', nearAt: 2.4, act: 'n1act' },
    voiceLine: 'n1voice',
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'n1'
  };

  /* lights out: the sky the kit tweens to. Darker than chapter 1's midnight
     in the fog (the room's own tubes are what go dark; outside is a camp
     with a few sodium lamps) and no moon disc — the balcony faces a square. */
  /* v7.5: the morning the FILM opens in (the declaration until v7.4): a
     flat overcast Tekong morning, the key from the balcony side. */
  const MORNING = {
    stops: [[0.00, '#e9e4d6'], [0.22, '#d5dde2'], [0.48, '#b7c9d6'],
            [0.76, '#98b3c8'], [1.00, '#86a6c0']],
    bg: 0xb7c9d6,
    fog: [0xcfd8dc, 0.010],
    hemi: [0xe6eaee, 0x8a8478, 0.95],
    key: [0xfff1dc, 0.75, 20, 16, 4],
    fill: [0xbfcdd8, 0.32],
    stars: 0, moon: 0,
    sun: 0.35, clouds: 0.6,
    vmHemi: [0xeef1f4, 0x9a9488, 0.9],
    vmKey: [0xfff2dc, 0.65]
  };
  /* v35.0 (Chad's R319, 29 Dec 2026, of the terminal and the parade square: "they are all too bare and flat"): the same morning with the sun out, for the two sets that stand in it. Where it stands is said once, for the light and for every shade it throws (src/props/shade.mjs) */
  const SUN_J = [-0.50, 0.60, 0.62], SUN_P = [0.74, 0.52, -0.42], SUN_S = [-0.46, 0.52, 0.72];
  const MORNING_J = { ...MORNING, hemi: [0xdde8f3, 0x8a8478, 0.72], key: [0xffeed2, 2.0, ...SUN_J.map(v => v * 26)], fill: [0xbfcdd8, 0.2] };
  const MORNING_S = { ...MORNING, hemi: [0xdde8f3, 0x8a8478, 0.7], key: [0xffeccc, 1.8, ...SUN_S.map(v => v * 26)], fill: [0xbfcdd8, 0.2] };      // the square from the balcony
  const MORNING_P = { ...MORNING, hemi: [0xdde8f3, 0x8a8478, 0.66], key: [0xffeccc, 2.5, ...SUN_P.map(v => v * 26)], fill: [0xbfcdd8, 0.2] };
  const NIGHT = {
    stops: [[0.00, '#1a1714'], [0.20, '#121420'], [0.45, '#0b1020'],
            [0.75, '#060912'], [1.00, '#03050a']],
    bg: 0x070a10,
    fog: [0x090d14, 0.020],
    /* v10.4, Chad: "Make the bunk darker when player wakes up at 3am ... It
       should be darker, contrasted against the light from the toilet." The
       three global lights come down by about half; the block's tube (1.6,
       flickering) and the balcony lamp are untouched, so the light in the
       room is the light that comes through the door. */
    hemi: [0x2c3652, 0x0f1114, 0.22],
    key: [0x8fa4c8, 0.16, 20, 16, 4],
    fill: [0x4e6086, 0.08],
    stars: 0.9, moon: 0,
    sun: 0, clouds: 0.25,
    vmHemi: [0x2e3a58, 0x0c0e12, 0.5],
    vmKey: [0x8ea3cc, 0.42]
  };

  /* the measured length of every line this chapter says outside a cutscene
     (src/voicelines.js is the registry; the chapter cannot import it), so a
     line in play never starts over another */
