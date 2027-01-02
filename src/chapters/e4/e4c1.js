/* Episode 4 · Chapter 1 · "The Master I Did Not Know"
   ---------------------------------------------------------------------------
   THE FIRST CHAPTER OF CASE FILE 4, "The Teacher In White" — the first half of
   S1·11, "Not Every Master Should Be Trusted". He has his own amulet shop now,
   and a worry about its future. A dealer he buys from knows "a very strong
   master" in Thailand; nobody can tell him anything else about the man. In a
   house among the rice fields, with a storm coming, the master is kind,
   unhurried, and dressed in black. His room shows things it does not explain.
   The chapter ends on the case file's own words: "When I got back to
   Singapore, I stopped feeling like myself."

   WHAT THE PLAYER LEARNS TO DO: LOOK. Ask the ordinary questions; write down
   what you saw rather than what you think it means; notice only what is
   really there. Three new ways to play carry it — ASK (the people waiting),
   THE LEDGER (his stock book's back pages: a fact or a meaning) and WHAT
   CHANGED? (the storm's lightning as a blink).

   FAIRNESS (Chad's standing rule: no practice and no practitioner is ever the
   villain). The master is warm, competent in his own practice and hospitable;
   he never pushes an item and nothing he does is harm. What unsettles the room
   is only what Master Z perceives, and the chapter never says what it means.

   FIVE WORLDS (the far plane is 160 m, v8.9: none is ever drawn from another):
   - WORLD C, x 0: the master's compound in the central plains' rice country —
     the lane and the gate, the stilt house, the waiting sala, the receiving
     room's outside, the takhian tree — and the road on its dyke across the
     paddies (the opening film's rice country is shot here). Play I.
   - WORLD R, x +250: the receiving room inside. Play II–IV, the decision.
   - WORLD S, x −250: his own new shop at dawn, and the closed mall outside it.
     The opening film and the coda.
   - WORLD T, x −500: a Singapore taxi at night in the rain. The coda.

   RELEASED at v24.0 (CP14): built and deployed as a preview (the forty-second
   seam, out of the run) at v23.6 while it was voiced, reviewed and re-said,
   and taken into the run by taking the flag out.

   docs/V24.0-E4C1-PLAN.md is the build's memory, checkpoint by checkpoint. */

(() => {
  'use strict';

  let S = null;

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
  /* ====================================================== THE FILMS' TIMES (CP9) — shared by the films' cues (below the
     build) and their pictures (films, inside it): seconds on each film's own clock. The lines' lengths are estimates until
     CP11 records them; CP12 re-times by the takes. */
  const OPEN = { o2: 9.6, o2b: 14.8, o3: 19.4, o3b: 24.8, o4: 27.6, buzz: 30.0, o4b: 31.4, o5: 37.0, o5b: 43.8, o6: 50.6,
                 o7: 61.4, stop: 68.4, black: 70.9, end: 72.2 };
  /* (CP13: the last chord is 8 s and swells to its peak 5 s in; the black at 20.6 and the end at 21.8 cut it at its loudest —
     the last image holds through the swell now, and the black comes down on its fade) */
  const CODA = { k2: 10.6, k3: 16.6, black: 22.6, end: 24.2 };          // from the coda's own start (END[k].coda)
  const END = {
    A: { pao: 6.5, bless: 13.5, look: 27.5, book: 34.0, out: 40.0, walk: 51.0, cab: 57.0, wide: 62.6, coda: 70.0 },
    B: { ask: 4.9, look: 14.4, pong: 25.6, who: 34.4, come: 42.0, door: 56.0, cab: 64.5, wide: 75.5, coda: 83.9 },   // (v24.32: no card — her goodbye and the walk to the pickup, 1.5 s longer)
    C: { said: 7.4, up: 9.4, calm: 12.4, pong: 19.4, out: 24.0, car: 33.2, road: 39.2, coda: 51.6 },
    D: { ask: 7.0, nod: 19.0, out: 24.0, shelter: 36.0, dusk: 52.0, coda: 60.4 }
  };
  /* THE STORM, WATCHED (v24.12, Chad: the lightning game was "way too hard" — of three replacements he picked "No game, just
     watch"): five flashes, each cut to what changed in the dark before it, as WHAT CHANGED? changed it — the cup along the
     table (f2); the cloth over the bowl, then the clock stopped (f3, lit longer for both); her a step closer at the edge of
     his sight (f4); nothing, the loudest (f5) — and back to his eyes on the master for the hush. `mv` is when each change
     is made, always in a shot that cannot see it; `s` when each shot cuts in */
  /* (the cup and the cloth change ON the cut to their own close shot — the room's wide had the cup in it, the cup's close
     shot the bowl at its edge; she steps in the clock shot, 52° off her — each by measuring what the shot before sees) */
  const STORM = { f1: 0.9, s2: 3.3, cupMv: 3.3, f2: 4.2, s3: 6.3, clothMv: 6.3, f3: 7.2, s3b: 7.95, herMv: 9.3, s4: 9.7,
                  f4: 11.3, s5: 13.7, f5: 14.4, back: 16.3, end: 17.4, lit: 1.3, lit3: 1.75 };


  const DATA = {
    id: 1,
    episode: 4,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Master I Did Not Know',
    cardLabel: 'Chapter 1',
    cardTitle: 'The Master I Did Not Know',
    brief: 'Your own shop, and a question about its future. A dealer says he knows a master in Thailand. Nobody knows anything else about him.',
    prompt: 'The rain has stopped. He is waiting for you.',
    /* Master Z's own trial, 5.1, verbatim (docs/source/mztrial-episodes.md): the four options, their verdicts and their
       lessons; the deltas are the trial's ×3, as in episode 3 (§2.2 9) */
    choices: [
      { k: 'A', text: 'Observe quietly before reacting',
        d: { sanity: -3, awareness: 9, wisdom: 12 }, verdict: 'good',
        say: 'I kept what I saw as what I saw, and didn\'t decide what it meant.',
        teach: 'Observe before concluding. Unusual does not automatically mean understood. Careful observation gave you more detail without forcing an interpretation.' },
      { k: 'B', text: 'Ask directly about what you notice',
        d: { sanity: -3, awareness: 6, wisdom: 6 }, verdict: 'bad',
        say: 'I asked to understand. I showed more than I learned.',
        teach: 'Questions can gather context, but reveal only what is necessary. The answer gave you context — and you showed a stranger what you can perceive.' },
      { k: 'C', text: 'Assume the master is dangerous',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'worst', critical: true,
        say: 'Fear made up my mind before I knew anything at all.',
        teach: 'Suspicion can justify caution, but it is not proof. Your certainty moved ahead of the evidence.' },
      { k: 'D', text: 'Leave without getting more involved',
        d: { sanity: 3, awareness: 6, wisdom: 15 }, verdict: 'best',
        say: 'I knew when to leave. Understanding could wait.',
        teach: 'Knowing when to leave can be wisdom. You avoided unnecessary exposure, and kept what you saw for later.' }
    ],
    /* S1·11's own lesson, its first half (the choosing; the "be especially careful" half is chapter 2's) — the case
       file's words, trimmed (§2.3 Q7); no Pali tag */
    /* (v30.0, R91: the Pali line under the card his pick; SN 3.11 read at its source, docs/V30.0-E5C2-PLAN.md §9.2) */
    core: 'Do not choose a spiritual master simply because somebody calls them a master. Ask the ordinary questions you would ask about anyone you are about to trust: who are they, what is their character, and who can genuinely vouch for them? Spiritual knowledge and good character are not automatically the same thing, and the title alone tells you nothing about the second one.<br><i>Na vissase ittaradassanena — "do not trust at first sight" (SN 3.11).</i>',

    /* units metres, y up. WORLD C (x 0): the yard x −16…14, z −13…8, the gate at z 8 on the lane (x 0), the road
       across the paddies at z 21. WORLD R (x +250): the room x −2.5…2.5, z −2…2 (local). WORLD S (x −250) and WORLD T
       (x −500) are seen only in films. Play begins beside the pickup outside the gate, facing in. */
    spawn:     { x: -0.6, y: 1.62, z: 12.6, rot: 0 },
    shrine:    { x: 7.9, z: -6.2 },           // the engine's anchor (ghost: null): the receiving room's door
    ghostHome: { x: 7.9, z: -6.2 },
    bounds:    { minX: -62, maxX: 262, minZ: -22, maxZ: 30 },

    /* NO HAUNTING (the eleventh leak): the chapter frightens with stillness, and nothing hunts him */
    ghost: null,
    fireLight: null,
    daylight: YARD0,

    /* the first master is his own (§2.1 2); every other person was a PLACEHOLDER until Chad's model landed
       (docs/E4-MODELS.md), declared in `reuse` and `placeholders` so the FRESH check named it on every run */
    /* (v24.9, Chad's call: the yard is straight in — Khun Joy, Uncle Lim and Ta Sombat left the chapter with the queue,
       and with them `e4lim`, `sitwomantalk` and `encik`) */
    /* (v24.15, Chad's models: Pong, Pa Noi, the woman at the stall and the presence are his own — `e4pong` and `e4noi`
       are his files under the stand-ins' keys, `e4stall` replaces `e4joy`, and `e4ghost`, his old woman, replaces episode
       1's `granny`; nothing in the chapter is a stand-in for a person any more) */
    assets: ['firstmaster', 'ponghf', 'e4c1faces', 'fmshadow', 'e4sky', 'e4pong', 'e4noi', 'e4stall', 'e4ghost', 'e4dog', 'e4palm1', 'e4palm2', 'e4palm1far', 'e4palm2far', 'e4banana', 'e4buddha', 'e4ghostjar', 'e4pickup', 'e4nangkwak', 'e4phrangan', 'e4takrut', 'e4phayant',
             'e4bamboo', 'e4takhian', 'e4raintree', 'e4mango', 'e4raintreehd', 'e4mangohd', 'e4buffalo', 'e4sandalsa', 'e4sandalsb', 'e4rahu', 'e4sedan', 'e4truck', 'e4suv', 'e4sedanfar', 'e4truckfar', 'e4suvfar', 'e4moto',
             'e4seat', 'owner', 'sitman', 'sitclap', 'sitshout',
             'e4somdej', 'e4khunpaen', 'e4rian', 'e4pidta', 'e4jatukham', 'e4kring', 'e4meedmor', 'e4bucha', 'e4takrutsm', 'filmlaptop',
             'e4kuman', 'e4ngang', 'e4tani', 'e4phraioil', 'e4phraitab', 'e4praicase', 'e4tanitab',
             'staffman', 'sitwoman', 'wifewalk', 'sitangry', 'fatherwalk'],
    /* (v24.21) the taxi uncle at the wheel stands in until Chad's model (docs/E4-MODELS.md) */
    /* (v24.22) his laptop is HIS: the one his dashcam orders climbed on in episode 3 chapter 1's film (Chad's model), now
       keeping his shop's sales (Chad: "why he is recording sales on paper? It makes no sense. It should be on laptop") */
    reuse: { owner: "the taxi uncle at the wheel in the coda — chapter 3's amulet-shop owner, an older Chinese man, wearing the role until Chad's model (docs/E4-MODELS.md)",
             filmlaptop: "his own laptop — the one his dashcam business's orders climbed on in episode 3 chapter 1's film — on his shop's counter now, keeping its sales",
             /* (v24.35) people at the coffee shops' tables the taxi passes in the coda, each a still a few metres off through the
                rain, never close (seatSitters) */
             sitman: "a man at a coffee shop's table, seen from the taxi in the coda — episode 1 chapter 3's seated man from the tentage, at rest",
             sitclap: "a man at a coffee shop's table, seen from the taxi in the coda — episode 1 chapter 3's seated man, at rest",
             sitshout: "a man at a coffee shop's table, seen from the taxi in the coda — episode 1 chapter 3's seated man, at the first frame of his take",
             /* (v24.37) the mall open round his shop (Chad: "Why are other stores also closed. Why not show real people walking
                past the shop etc."): the people walking past it and the goldsmith's man across the corridor, each a few metres
                off and seen for a few seconds */
             staffman: "the goldsmith's man behind his counter across the corridor from his shop, seen through its open front in the opening film — episode 3 chapter 3's staff man, in a red shop shirt",
             sitwoman: "a woman walking past his shop as he opens it in the opening film, and back the other way while nothing sells — episode 3 chapter 3's wife, on her own walk",
             wifewalk: "her walk, the clip alone (episode 3 chapter 3's)",
             sitangry: "a man walking past his shop, seen from behind his counter in the opening film, and again as he opens it in the coda — episode 3 chapter 3's father, on his own walk" },
    placeholders: {},
    items: [],

    musicVol: 0,
    /* the beds (§9.3), every one at 0 here: mixBeds sets each by the world he is in, the hour and the storm (masters/
       v24.0/make.sh: looped by hand, levelled by RMS) */
    /* (CP13: the taxi's bed went — nothing ever raised it, and its 28.5 s of stereo was decoded at the start of play for
       nothing; the coda cues the taxi as a one-shot) */
    /* (v24.34, Chad: "a serious lack of background music, ambient music, mood music, not just in gameplay, but all the
       cutscenes") and the two pieces of music play has now, looped by hand: the yard's (khaen and phin) and the room's
       (a reed and violas, close and uneasy) — mixBeds sets them by the world and the phase like every other bed */
    /* (v29.1, R112, Chad: "replace the thai background music with something creepier even before entering the house. From
       the outside the creepy music should already start.") the yard's music is a dark one now (`w4yardmus`, its khaen and
       phin let go: masters/v29.1/make.sh), and the stilt house's luk thung radio is no longer heard in the yard (its bed
       went; Pong's pickup radio in the opening film is the same file, and stays) */
    ambience: { beds: [['w4yard', 0], ['w4paddy', 0], ['w4roomtone', 0], ['w4rainl', 0], ['w4rainh', 0], ['w4after', 0],
                       ['w4yardmus', 0], ['w4roommus', 0]] },
    voiceLine: null,

    words: {
      approach: '',                          // no floating label (v12.5): the orders name what to do
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to choose what you do',
      interactTouch: 'Tap to choose what you do',
      actLine: 'Press E to choose what you do',
      actLineTouch: 'Tap to choose what you do',
      // PLAY I · the yard (§4.2; v24.9 — straight in, Chad's call): the orders, and the one question at the door
      objFollow: 'Follow Pong into the samnak',
      objGoIn: 'Go in',
      hotPong: 'Ask Pong',
      hotTree: 'The dresses on the tree',
      hotDoor: 'The receiving room',
      // THE STOCK BOOK in endings A and D: what he found, in his own hand (v24.9: no page is written in play — the
      // book is built from what he did, bookEntries)
      ledWho: 'Who is he?',
      ledSaw: 'What I saw',
      ledPongF: 'Pong had never been here either. His cousin knows him.',
      ledSmokeF: 'The smoke leaned toward the covered jar, against the fan.',
      ledClothF: 'The cloth over the jar moved.',
      ledShadowF: 'His shadow moved after he did.',
      ledHerF: 'I glimpsed someone behind him. When I looked, no one was there.',
      // PLAY II · the reading (§4.3)
      objKneel: 'Kneel on the mat',
      hotMat: 'Kneel',
      chooseLabel: 'Take one',
      chooseTitle: 'For your shop',
      objOffer: 'Set your offering on the tray',
      hotOffer: 'Set down your offering',
      // v24.24 · THE MASTER'S WORDS, SUBTITLED: what he says in Thai, in English at the foot of the screen while he says it
      // (Chad, 1 Nov 2026: "subtitles for everything that the black ajahn says, subtitles in english while he speaks thai")
      subHello: 'Hello... sit, sit. Make yourself comfortable.',
      subShop: 'What kind of shop do you have?',
      subGood: 'Good, good... an amulet shop. You make merit and earn a living at the same time.',
      subHm: 'Mm...',
      subRead1: 'His shop is a good place... but it is still new.',
      subRead2: 'People don\'t know it yet, so money comes slowly —',
      subRead3: 'like a new well: you wait for the water to seep in.',
      subRead4: 'If he wants it to come faster, I can help...',
      subRead5: '...but he must make merit often too, and keep his mind calm.',
      subItems: 'Choose whichever piece you like. Please, don\'t be shy.',
      subAnu: 'Thank you.',             // (v24.25, Chad: not anumodana — "that can only be said by a monk")
      subEyes: 'You may close your eyes. Relax.',
      subBlessA: 'May your trade go well. May you prosper.',
      subAbye: 'Go well, come back well.',
      subB1: 'That one has been in this house longer than me... not many people see them.',
      subB2: 'Who taught him?',
      subB3: 'If he wants to learn, come back. I can teach him to use it.',
      subC1: 'Oh... it\'s all right, it\'s all right.',
      subC2: 'It\'s still slippery outside. Go carefully.',
      subD1: 'Of course, of course. No problem. As you like.',
      // PLAY III · the work (§4.4): the four signs (v24.24: the chant is whispered, and has no words on screen — Chad:
      // "Except for his creepy chanting, that part will not have any subtitles")
      objWatch: 'Watch closely · {n}/4',
      lookSmoke: 'The smoke',
      lookCloth: 'The red cloth',
      lookShadow: 'His shadow on the wall',
      lookHer: 'The doorway',
      // (PLAY IV · the storm is watched since v24.12 — its game, WHAT CHANGED?, its two words and its three card notes are gone)
      // the card's What you did (§4.9)
      noteAsked: 'You asked who he was. Nobody knew.',
      noteNeverAsked: 'You never asked who he was.',
      // (v29.1, R112) the piece is a Phra Ngan; its id stays 'nangkwak', so a save carrying it keeps it
      note_nangkwak: 'You took a Phra Ngan for the shop.',
      note_takrut: 'You took a takrut for the shop.',
      note_phayant: 'You took a pha yant for the shop.',
      // the opening film's message (§4.0 O4): the chat over the picture, and his phone's lock screen
      phonePong: 'Pong',
      phonePongSub: 'Amulets · Bangkok',
      phoneTyping: 'typing…',
      phoneNow: 'now',
      chat1: 'Brother!! Come Thailand. I bring you see one Ajahn. Very strong for business 🙏',
      chat2: 'Who is he?',
      chat3: 'Very famous. Trust me.',
      // the coda's last image in ending B (§4.8 K3): the master's message on his phone
      phoneAjahn: 'Ajahn',
      phoneAjahnMsg: 'Sawasdee krap',
      phoneAjahnMsg2: 'May your shop do well.',
      // the endings (§4.7): the line he writes in the back of his book (A, D)
      endAline: 'I don\'t know what I saw.',
      endDline: 'Some things I don\'t need to understand today.'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'q1'
  };

  /* every line's length — MEASURED from its recorded take (CP11; ten re-said at CP13), the registry carrying the same
     numbers; the line queue books its window by it, so a voice never starts over another. The names are QUOTED on
     purpose: build.py gives a sound to a chapter's own pack only when the chapter names it in quotes (v21.1). Written
     from the registry by masters/v24.0/script/secs.py. */
  /* SECS BEGIN */
  const SECS = {
    /* q */
      'q1pro1': 7.45, 'q1pro2': 6.01, 'q1pro3': 6.01, 'q1pro4': 4.01, 'q1pro5': 3.29, 'q1water': 0.89,
      'q1pg1': 2.81, 'q1nobody': 2.81, 'q1tree': 2.97, 'q1wai': 1.21, 'q1shop': 5.45, 'q1short': 2.01,
      'q1smoke': 7.13, 'q1cloth': 2.89, 'q1shadow': 3.77, 'q1her': 5.61, 'q1A1': 1.83, 'q1A2': 0.65, 'q1A3': 0.81,
      'q1A4': 5.61, 'q1B1': 3.29, 'q1B2': 0.93, 'q1B3': 2.73, 'q1B4': 6.21, 'q1C0': 6.25, 'q1C1': 1.77,
      'q1C2': 1.29, 'q1C3': 5.13, 'q1D1': 5.45, 'q1D2': 4.17, 'q1D3': 2.97, 'q1D4': 3.21, 'q1D5': 3.29,
      'q1K1': 6.25, 'q1K2': 1.61, 'q1K3': 2.09, 'q1A': 4.63, 'q1B': 4.33, 'q1C': 3.13, 'q1D': 3.45,
    /* pg */
      'pg1car': 5.29, 'pg1here': 2.4, 'pg1come': 2.62, 'pg1me': 6.87, 'pg1go': 2.46, 'pg1tree': 3.01,
      'pg1shop': 1.85, 'pg1th1': 2.97, 'pg1good': 5.77, 'pg1read': 7.81, 'pg1items': 3.2, 'pg1nk': 3.13,
      'pg1tk': 5.26, 'pg1py': 4.89, 'pg1offer': 4.17, 'pg1eyes': 3.72, 'pg1power': 3.67, 'pg1Ank': 7.08,
      'pg1Atk': 7.69, 'pg1Apy': 8.65, 'pg1A1': 3.61, 'pg1A2': 0.94, 'pg1B1': 3.73, 'pg1B2': 4.3, 'pg1B3': 6.84,
      'pg1B4': 1.65, 'pg1B5': 4.21, 'pg1B6': 2.99, 'pg1B7': 4.01, 'pg1C1': 3.35, 'pg1C2': 2.49, 'pg1D1': 3.87,
      'pg1D2': 3, 'pg1D3': 4.37,
    /* pn */
      'pn1ready': 4.25, 'pn1water': 6.41, 'pn1tray': 0.83, 'pn1guava': 6.49, 'pn1bye': 4.78, 'pn1C1': 6.03,
    /* fm */
      'fm1hello': 4.21, 'fm1shop': 1.25, 'fm1good': 4.49, 'fm1hm': 1.21, 'fm1read': 14.81, 'fm1items': 2.25,
      'fm1anu': 1, 'fm1eyes': 3.33, 'fm1chant': 23.03, 'fm1chant2': 13.82, 'fm1chant2D': 6.31, 'fm1blessA': 2.33,
      'fm1Abye': 1.85, 'fm1B1': 3.77, 'fm1B2': 1.69, 'fm1B3': 2.57, 'fm1C1': 2.09, 'fm1C2': 2.73, 'fm1D1': 2.73,
    /* tx */
      'tx1where': 1.17,
  };
  /* SECS END */

  /* v24.24 · THE MASTER'S WORDS, IN ENGLISH WHILE HE SPEAKS THAI (Chad, 1 Nov 2026: "i want subtitles for everything that
     the black ajahn says, subtitles in english while he speaks thai" — "Except for his creepy chanting, that part will
     not have any subtitles"). Every line he speaks, on the engine's captions (kit.captions: the foot of the screen, wall
     time from the call), put up on the moment his voice starts — in play by the line queue's start (a muted game's
     too, on the line's own length), in an ending on the same scene time as its cue. Each stays 0.4 s past his last
     word, a short line at least 1.6 s, so it can be read; the next words replace it. The reading goes up in five,
     timed on its take's own pauses (measured: 2.96, 5.30-5.77, 8.30-8.80 and 11.07-11.68 of its 14.80 s). One table,
     read by play and by the four endings alike; the chant is not in it. */
  const SUBS = {
    'fm1hello': 'subHello', 'fm1shop': 'subShop', 'fm1good': 'subGood', 'fm1hm': 'subHm', 'fm1items': 'subItems',
    'fm1anu': 'subAnu', 'fm1eyes': 'subEyes', 'fm1blessA': 'subBlessA', 'fm1Abye': 'subAbye', 'fm1B1': 'subB1',
    'fm1B2': 'subB2', 'fm1B3': 'subB3', 'fm1C1': 'subC1', 'fm1C2': 'subC2', 'fm1D1': 'subD1',
    'fm1read': [['subRead1', 0, 2.98], ['subRead2', 2.98, 5.6], ['subRead3', 5.6, 8.6], ['subRead4', 8.6, 11.4],
                ['subRead5', 11.4, 15.21]]
  };
  function subsFor(name) {
    const s = SUBS[name];
    if (!s) return null;
    /* (v24.24, L4-2: and long enough to be READ, at 15 characters a second — five lines ran at 18–20, the ceiling) */
    const list = typeof s === 'string' ? [[s, 0, Math.max((SECS[name] || 2.5) + 0.4, 1.6, (DATA.words[s] || '').length / 15)]] : s;
    return list.map(([w, at, end]) => ({ at, end, text: DATA.words[w] }));
  }
  function subtitle(kit, name) {
    const list = subsFor(name);
    if (list && kit && kit.captions) kit.captions(list);
  }
  /* an ending's sfx, the same in every way, and when the cue is one of his lines its words go up on the same scene time
     (so the voice and its subtitle can never drift apart, and the cues stay literal calls the warm scan reads) */
  function subbedSfx(api) {
    return (t, name, vol) => {
      api.sfx(t, name, vol);
      if (SUBS[name]) api.step(t, () => subtitle(api.kit, name));
    };
  }

    /* ================================================================ THE SEAMS' TWINS, FOUND ONCE WHEN A BODY'S FILE IS MADE (25 Dec 2026, H-LOAD's measure of the wait before each chapter; the finale's own piece, masters/v33.0/parts/a_twins.js, which says it whole)
       mendTwins (a seam's copies of one point must move as one) searched every point of every body for its twins at every loading, on every phone. Here is what it found, written by tools/twins.mjs: for each body's file, for each of its skins in the file's own order, a print of the very numbers the search reads,
       the box round it, and after them the points it mended, two by two (this point takes that one's weights). mendTwins takes the print again and believes the row only where it is the same: a file made again without its row is searched as it always was, never wrong, only slower. MADE AGAIN BY THE ASSEMBLING ITSELF
       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1: e4dog 24bdf76fd1d1, e4noi 81253cfd3e70, e4pong 5567e7c41d27, e4stall 8728ba661eec, firstmaster 56d590d6ea9e, fmshadow c072a33fde43, noihf 5d0ac5969f5d, owner b3deea2bde72, ponghf f9a169e2eb06, sitangry 130e79f2281e, sitclap 422b4ecb973a, sitman 5237cab7f69a, sitshout 0fdfb75d81d6, sitwoman 11dc3a13767a, staffman ab438a8aa176 */
    const TWINS41 = {
      e4dog: { 0: [3990346950, [-0.29984435560167244, -0.7234717856379894, -1, 0.29984435560167244, 0.7234717856379894, 1], 2726, 2725, 3727, 3731, 17726, 8750, 17731, 8691, 17737, 8526, 17738, 8514, 17739, 8695, 17860, 8476, 17865, 8636, 17868, 8435, 18015, 8435, 18016, 8634] },
      e4noi: { 0: [3993761516, [-0.40177617725150305, -1, -0.21131015961180455, 0.40177617725150305, 1, 0.21131015961180455]] },
      e4pong: { 0: [1678763126, [-0.46830652790917693, -1, -0.17468794824060793, 0.46830652790917693, 1, 0.17468794824060793]] },
      e4stall: { 0: [1890593977, [-0.543656727805414, -1, -0.2164372692037721, 0.543656727805414, 1, 0.2164372692037721]] },
      firstmaster: { 0: [3789972988, [-0.5280312509537034, -1, -0.217169713431196, 0.5280312509537034, 1, 0.217169713431196]] },
      fmshadow: { 0: [2674635946, [-0.5277871028778954, -1, -0.2161931211279641, 0.5277871028778954, 1, 0.2161931211279641]] },
      noihf: { 0: [1885376053, [-0.09558397167882321, 0.6287423322244942, -0.027588732566301462, 0.09692678609576709, 0.8998077333903012, 0.14624469740897855]], 1: [153689364, [-0.12619403668324836, 0.6296273689992985, -0.06408886989959411, 0.12506485183263646, 0.9606616412854392, 0.2737510299996949]], 2: [1912030817, [-0.0553605761894589, 0.8207342753379925, 0.10074159978026674, 0.05499435407574694, 0.8495437482833339, 0.1273537400433363]] },
      owner: { 0: [2445750463, [-0.4846644489883114, -1, -0.21362956633198035, 0.4846644489883114, 1, 0.21362956633198035]] },
      ponghf: { 0: [2452480932, [-0.0925321207312235, 0.6028626361888485, -0.002563554795983764, 0.0902127140110477, 0.8872646259956664, 0.15845210119937742]], 1: [1032526414, [-0.11175878170110173, 0.624011963255715, -0.049592577898495416, 0.11099581896420178, 0.9230628376110107, 0.27689443647572254]], 2: [3892951340, [-0.053285317545091096, 0.8053529465620899, 0.11319315164647357, 0.05236976226081118, 0.8352000488296152, 0.13879818109683523]] },
      sitangry: { 0: [2447095416, [-0.8899649381637573, 0.04797401651740074, -0.08567901700735092, 0.8900150060653687, 1.75969398021698, 0.14282923936843872]], 1: [4051207144, [-0.19722753763198853, 0.07750266790390015, -0.11625708639621735, 0.19993747770786285, 1.0219385623931885, 0.14020228385925293]], 2: [2539264779, [-0.7100170254707336, 0.9420461654663086, -0.12221834808588028, 0.6774880886077881, 1.530840277671814, 0.15672647953033447]], 3: [2138444484, [-0.08612029254436493, 1.4639297723770142, -0.06889864802360535, 0.08791837841272354, 1.552598237991333, 0.060081418603658676]], 4: [1056541192, [-0.05429799109697342, 1.641102910041809, 0.10170400142669678, 0.05429799109697342, 1.6611756086349487, 0.11912606656551361]], 5: [821092696, [-0.2407316118478775, -0.0019177199574187398, -0.1128278449177742, 0.23984767496585846, 0.11986572295427322, 0.2075314223766327]], 6: [2037672439, [-0.08877939730882645, 1.5673631429672241, -0.09032031148672104, 0.0921061784029007, 1.780165672302246, 0.10956963151693344]] },
      sitclap: { 0: [452456358, [-0.8338417410850525, 0.01214365940541029, -0.08638941496610641, 0.8339315056800842, 1.7354273796081543, 0.16521891951560974]], 1: [725764796, [-0.23123285174369812, 0.10373689234256744, -0.10207351297140121, 0.22923745214939117, 0.9884051084518433, 0.12642045319080353]], 2: [2104646748, [-0.15051861107349396, 1.3417099714279175, -0.07094164937734604, 0.14883379638195038, 1.502066969871521, 0.13619694113731384]], 3: [535460434, [-0.654100775718689, 0.8986419439315796, -0.09640537202358246, 0.654200553894043, 1.505486249923706, 0.17077282071113586]], 4: [3877049275, [-0.20954614877700806, 0.00020942999981343746, -0.09056348353624344, 0.20954611897468567, 0.13415679335594177, 0.14248718321323395]], 5: [2956946601, [-0.055328208953142166, 1.6156569719314575, 0.1207602247595787, 0.05505051836371422, 1.6368736028671265, 0.13882574439048767]], 6: [4066865799, [-0.10089953988790512, 1.5326188802719116, -0.06986488401889801, 0.1007857397198677, 1.7639355659484863, 0.15440893173217773]] },
      sitman: { 0: [3400012517, [-0.6823328348643453, -1, -0.17676320688497574, 0.6823328348643453, 1, 0.17676320688497574]] },
      sitshout: { 0: [1291635249, [-1, -0.9250465407269509, -0.17957090975676748, 1, 0.9250465407269509, 0.17957090975676748]] },
      sitwoman: { 0: [2985475, [-0.554277169103061, -1, -0.18836024048585467, 0.554277169103061, 1, 0.18836024048585467]] },
      staffman: { 0: [4051934157, [-1, -0.8038270210882901, -0.12634662923062837, 1, 0.8038270210882901, 0.12634662923062837]], 1: [1969912939, [-0.5716116824854274, -0.4593951231421857, -1, 0.5716116824854274, 0.4593951231421857, 1]], 2: [471122330, [-0.5705130161442915, -0.45902890102847377, -1, 0.5705130161442915, 0.45902890102847377, 1]], 3: [666738789, [-0.4617145298623615, -1, -0.1867732779931028, 0.4617145298623615, 1, 0.1867732779931028], 3860, 120, 3861, 1660], 4: [103587635, [-0.631427961058382, -1, -0.6470534379100925, 0.631427961058382, 1, 0.6470534379100925]], 5: [3375731276, [-0.9257789849543748, -0.9259010589922788, -1, 0.9257789849543748, 0.9259010589922788, 1]], 6: [1566971144, [-0.924192022461623, -0.924314096499527, -1, 0.924192022461623, 0.924314096499527, 1]], 7: [1069528602, [-0.7010101626636555, -0.3642994476149785, -1, 0.7010101626636555, 0.3642994476149785, 1]], 8: [4281998495, [-0.6966154972991119, -0.3094882045960875, -1, 0.6966154972991119, 0.3094882045960875, 1]], 9: [2071423539, [-1, -0.19275490585039826, -0.15100558488723412, 1, 0.19275490585039826, 0.15100558488723412]] }
    };

  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,
            assetBytes, rescueTextures, getState, startDecision, worldSfx, warmSounds, soundOff, unifySkeletons,
            makeHellNote, plantTrees, HEAD_RE } = ctx;

    /* (the v21.1 TDZ law: everything a builder or a frame asks for is declared up here, before anything is built) */
    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    const madeTex = [];
    const tex = (t) => { madeTex.push(t); return t; };
    const noteTex = tex(makeHellNote());                  // the contract wants one (the engine's note prop reads it at boot)
    const mats = [];
    const M = (o) => { const m = new THREE.MeshStandardMaterial(o); mats.push(m); return m; };
    const B = (o) => { const m = new THREE.MeshBasicMaterial(o); mats.push(m); return m; };   // unlit: a glow, a painted view
    const wallNow = () => performance.now() / 1000;
    const domeLive = { mesh: null, mat: null, tint: new THREE.Color(1, 1, 1), tintTo: new THREE.Color(1, 1, 1), tintFrom: new THREE.Color(1, 1, 1), t0: 0, t1: 0 };

    /* ------------------------------------------------------------- the map */
    const RX = 250, SX = -250, TX = -500;                 // WORLD R's, S's and T's x
    const YARD = { x0: -16, x1: 14, z0: -13, z1: 8 };     // WORLD C's compound
    const GATE = { x: 0, z: 8, w: 4.2 };                  // the gate on the lane
    const ROAD_Z = 21;                                     // the road on its dyke, along x
    const RM = { x0: -2.7, x1: 2.7, z0: -2.6, z1: 2.0, H: 2.9 };   // WORLD R, local (CP4: §6.2's room, 5.4 × 4.6)
    const RDOOR = { x: 7.9, z: -5.6 };                    // the receiving room's door at the top of its steps, in the yard (they face +z)
    const R_ARRIVE = { x: RX - 0.6, z: 1.45, ry: -0.175 };  // just inside the room's door, turned to the master
    const MASTER = { x: 0, z: -1.95 };                    // on his platform at the back wall, facing +z (local)
    const CMAT = { x: 0, z: 0.0 };                        // the client's mat (local)

    const world = new THREE.Group();
    scene.add(world);
    const worldC = new THREE.Group(); world.add(worldC);
    const worldR = new THREE.Group(); worldR.position.x = RX; world.add(worldR);
    const worldS = new THREE.Group(); worldS.position.x = SX; worldS.visible = false; world.add(worldS);
    const worldT = new THREE.Group(); worldT.position.x = TX; worldT.visible = false; world.add(worldT);

    const walls = [], solids = [];
    const box = (w, h, d, x, y, z, mat, parent = world, cast = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = cast && !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    const hidBox = (w, h, d, x, y, z, parent) => { const m = box(w, h, d, x, y, z, matProxy, parent, false); m.visible = false; return m; };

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
    /* (v24.26) a car's sheets filtered at a slant as the trees' are (main.js plantTrees): a bonnet and a roof are seen
       edge-on from where he stands, and at anisotropy 1 they smeared (masters/v24.20/make.sh). Set before the first draw,
       so nothing is uploaded twice */
    function carSharp(o) { for (const mt of [].concat(o.material)) if (mt) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap']) if (mt[k]) mt[k].anisotropy = 8; }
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
    const FASTTWINS = !ctx.opt || ctx.opt('fastTwins');               // (the seams' twins found by whole-number cells: twinsFast; and once, when a body's file is made: a_twins.js)
    const twinMends = {}, twinFound = {}; let twinLog = null;      // (twinFound: what the search had to find in this session, for tools/twins.mjs: nothing, while the table holds every file)
    const twinPrint = (m, ...L) => { let h = 2166136261; const on = (x) => { h = Math.imul(h ^ x, 16777619); }; for (const a of L) { const A = a.array, b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), N = b.length & ~3; if (A.byteOffset & 3) for (let i = 0; i < N; i += 4) on(b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24); else { const w = new Uint32Array(A.buffer, A.byteOffset, N >> 2); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w[i], 16777619); } for (let i = N; i < b.length; i++) on(b[i]); on(a.count); } const B = m.skeleton ? m.skeleton.bones : []; for (const o of B) on(B.indexOf(o && o.parent)); return h >>> 0; };
    function mendTwins(key, root) {
      let n = 0, mk = -1;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return; mk++;
        const g = m.geometry, pa = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
        if (!pa || !si || !sw) return;
        let mine = 0;
        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS41[key] && TWINS41[key][mk];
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

    /* the cars' windows: the sky they reflect, painted (top: the pale storm light; down to the dark of the cabin) — a
       glass with no environment to reflect renders as a black slab (CP9, by photograph: the pickup's windows in the
       opening's tracking shot) */
    let carGlassTex = null;
    function carGlassSky() {
      if (carGlassTex) return carGlassTex;
      const [c, x] = sized(cnv, 4, 64);
      const g = x.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, '#9fb2c6'); g.addColorStop(0.32, '#61707e'); g.addColorStop(0.62, '#262e36'); g.addColorStop(1, '#0d1115');
      x.fillStyle = g; x.fillRect(0, 0, 4, 64);
      carGlassTex = tex(done(THREE, c, false));
      return carGlassTex;
    }

    /* ============================================== THE SKY DOME (CP1, §3.3)
       The rice country's storm: a generated equirectangular panorama (assets/e4sky.jpg — the zenith down to 6° under
       the horizon, row 1029 of 1098 the horizon) on a sphere segment of radius 140 that rides with the lens, so its
       horizon is the true one wherever he stands. Drawn after the engine's own dome (renderOrder −900 to its −1000)
       and before everything else, neither tested nor written to depth; unlit and untoned, so the photograph's own
       colours stand and a preset's `dome` tint is the only thing that moves them. The light here is still the
       presets' — the dome is a picture, never a light (v15.1). */
    const DOME_R = 140, DOME_THETA = THREE.MathUtils.degToRad(96.46);
    {
      const g = new THREE.SphereGeometry(DOME_R, 64, 24, 0, Math.PI * 2, 0, DOME_THETA);
      const m = B({ color: 0xffffff, side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false, toneMapped: false });
      const d = new THREE.Mesh(g, m);
      d.renderOrder = -900; d.frustumCulled = false; d.visible = false;
      world.add(d);
      domeLive.mesh = d; domeLive.mat = m;
      loadImageTexture('e4sky', 'image/jpeg').then(t => {
        if (!alive || !t) return;
        madeTex.push(t);
        /* an ImageBitmap ignores flipY (its first row is the image's top): flipped here by the repeat, so the zenith
           is the top of the sphere segment */
        t.wrapS = THREE.RepeatWrapping; t.repeat.set(1, -1); t.offset.set(0, 1);
        m.map = t; m.needsUpdate = true; d.visible = true;
      });
    }
    /* the tint a preset gives the dome (the photograph is the gold arrival; the waiting greys it, the storm darkens it) */
    const DOME_TINT = { YARD0: [1, 1, 1], YARD1: [0.84, 0.84, 0.88], YARD2: [0.46, 0.46, 0.55], AFTER: [0.86, 0.9, 1.0],
                        ROAD: [1.06, 1.02, 0.98], ROOM: [0.5, 0.52, 0.6], DARK: [0.16, 0.17, 0.22], FLASH: [0.9, 0.95, 1.1], HUSH: [0.6, 0.66, 0.78] };
    function domeTint(name, secs = 0) {
      const v = DOME_TINT[name] || [1, 1, 1];
      domeLive.tintFrom.copy(domeLive.tint); domeLive.tintTo.setRGB(v[0], v[1], v[2]);
      domeLive.t0 = wallNow(); domeLive.t1 = domeLive.t0 + Math.max(0.001, secs);
    }
    function domeFrame(now) {
      /* only the world the lens is in is drawn: from the shop (x −250) the paddies' far edge, the road and its palms are
         inside the far plane and were drawn behind the shop's walls for nothing (168 draws where 39 belong) */
      { const w = worldOf(yaw.position.x); doorWorld(w === 'R');
        worldC.visible = w === 'C' || (w === 'R' && doorSeen()); worldR.visible = w === 'R'; worldS.visible = w === 'S'; worldT.visible = w === 'T';
        doorFrame(now); }
      const d = domeLive.mesh; if (!d) return;
      /* the dome rides with the lens in WORLD C (the rice country); the room, the shop and the taxi have their own skies —
         (v24.26) and the room's door looks out on World C, so its sky is the yard's whenever the yard is drawn */
      const w = worldOf(yaw.position.x);
      d.visible = !!domeLive.mat.map && (w === 'C' || (w === 'R' && worldC.visible));
      d.position.set(yaw.position.x, 0, yaw.position.z);
      const k = Math.min(1, Math.max(0, (now - domeLive.t0) / Math.max(0.001, domeLive.t1 - domeLive.t0)));
      domeLive.tint.copy(domeLive.tintFrom).lerp(domeLive.tintTo, k);
      domeLive.mat.color.copy(domeLive.tint);
    }

    /* (v24.27) THE PALM FRONDS' OWN GLOW, HELD TO THE LIGHT. Chad's palms carry an emissive fill on their fronds — their
       author's daylight translucency, dropped at prep until v24.27 (the crowns drew as black silhouettes against the sky).
       Kept as delivered, a glow is the same in the storm and the dark as at noon, so its strength follows the hemisphere
       light's: the arrival's 0.95 is the author's full fill, the storm's 0.58 about three fifths, a lightning stroke lifts
       it with everything else. Found once the near palms' stand has landed (the only materials with an emissive map) */
    const glow = { mats: null, next: 0, hemi: null };
    function glowFrame(now) {
      if (!glow.mats) {
        if (now < glow.next) return;
        glow.next = now + 2;
        const ms = new Set();
        for (const st of yard.stands) if (st && st.traverse) st.traverse(o => { for (const m of [].concat(o.material || [])) if (m && m.emissiveMap) ms.add(m); });
        if (!ms.size) return;
        glow.mats = [...ms];
        scene.traverse(o => { if (o.isHemisphereLight && !glow.hemi) glow.hemi = o; });
      }
      const k = glow.hemi ? Math.min(1, Math.max(0.12, glow.hemi.intensity / 0.95)) : 1;
      for (const m of glow.mats) m.emissiveIntensity = k;
    }

    /* ============================================== THE YARD THROUGH THE DOOR (v24.26)
       Chad, 1 Nov 2026: "in the ajahn room, the door looks to the outside scenery but it is drawn so badly?" — it was a
       picture painted in code on a board 2.4 m out. The room's door opens on the yard it stands in, so the door shows the
       yard itself now: Chad's trees and cars, the sala, the gate, the fields and the sky, at their real distances.
       While the lens is in World R, World C is moved under the room by the room's own mapping — the yard's (x, y, z) is
       the room's (x − 8.5, y − 0.5, z + 8.4): the yard's receiving room IS the room, its door RDOOR the room's ENTRY, the
       top of its plinth the room's floor — its own receiving room is set aside (yard.roomShell: its walls, floor and roof
       stand where the room's are drawn) and its people are parked in a hidden group, out of sight and out of every "is he
       visible" test exactly as they were while the yard was hidden, and handed back to their own parents, unmoved, on the
       frame the lens leaves the room. The yard is drawn only while the doorway is in the lens's frustum, and then only
       what can be seen THROUGH it (doorFrame: the rest is taken off the camera's layers, never its visibility, as the
       engine's own sphere cull does). Nothing that reads the yard moves with it: the blockers were read once at build,
       the yard's frame functions wait for the lens to be in it, and the key light's shadow box stands over the yard's own
       origin, so nothing moved casts into the room. Outside the door it rains as the room's windows say (room.rainK, and
       the drizzle he walked in through before the storm), and the light out there is the storm's, not the room's tube
       (the veil). */
    const DOOR_OFF = new THREE.Vector3(RX - 8.5, -0.5, 8.4);
    const doorView = { on: false, parked: [], hold: null, cands: null, cull: true,
                       box: new THREE.Box3(), fr: new THREE.Frustum(), pm: new THREE.Matrix4(),
                       planes: [new THREE.Plane(), new THREE.Plane(), new THREE.Plane(), new THREE.Plane()],
                       eye: new THREE.Vector3(), q: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], c: new THREE.Vector3() };
    function doorWorld(inR) {
      if (inR === doorView.on) return;
      doorView.on = inR;
      if (!doorView.hold) { doorView.hold = new THREE.Group(); doorView.hold.visible = false; doorView.hold.name = 'yardPeopleParked'; world.add(doorView.hold); }
      if (inR) {
        worldC.position.copy(DOOR_OFF);
        if (yard.roomShell) yard.roomShell.visible = false;
        for (const P of people) {
          let under = false; for (let q = P.group.parent; q; q = q.parent) if (q === worldC) { under = true; break; }
          if (under) { doorView.parked.push([P.group, P.group.parent]); doorView.hold.add(P.group); }
        }
        doorView.cands = null;                            // what the portal may cull, gathered afresh (models land late)
      } else {
        worldC.position.set(0, 0, 0);
        if (yard.roomShell) yard.roomShell.visible = true;
        for (const [g, par] of doorView.parked) par.add(g);
        doorView.parked.length = 0;
        doorShowAll();
      }
      worldC.updateMatrixWorld(true);
    }
    /* the doorway's opening, in the room's own metres: ENTRY on the front wall, floor to head */
    function doorCorners(out) {
      const E = RMC.ENTRY;
      out[0].set(RX + E.x0, 0, RM.z1); out[1].set(RX + E.x1, 0, RM.z1); out[2].set(RX + E.x1, E.h, RM.z1); out[3].set(RX + E.x0, E.h, RM.z1);
      return out;
    }
    function doorSeen() {
      camera.updateWorldMatrix(true, false);
      doorView.pm.multiplyMatrices(camera.projectionMatrix, doorView.pm.copy(camera.matrixWorld).invert());
      doorView.fr.setFromProjectionMatrix(doorView.pm);
      const E = RMC.ENTRY;
      doorView.box.min.set(RX + E.x0, 0, RM.z1 - 0.02); doorView.box.max.set(RX + E.x1, E.h, RM.z1 + 0.02);
      return doorView.fr.intersectsBox(doorView.box);
    }
    /* THE PORTAL: what cannot be seen through the opening is not drawn. Each of the yard's own pieces (its top-level
       children: a car, a tree, a stand of palms, a house — not the merged ground, which is everywhere) is a sphere; a
       sphere wholly outside one of the four planes through his eye and the opening's edges is behind the room's walls
       wherever it is, and its meshes go off the camera's layers (their own masks kept, and put back the moment it comes
       into the opening or the lens leaves the room) */
    function doorCands() {
      const list = [], bb = new THREE.Box3(), sp = new THREE.Sphere();
      for (const o of worldC.children) {
        if (o === yard.roomShell || o.name === 'merged') continue;
        const meshes = [];
        o.traverse(m => { if (m.isMesh || m.isPoints || m.isLine || m.isSprite) meshes.push(m); });
        if (!meshes.length) continue;
        o.updateWorldMatrix(true, true); bb.setFromObject(o); if (bb.isEmpty()) continue;
        bb.getBoundingSphere(sp);
        list.push({ o, meshes, masks: meshes.map(m => m.layers.mask), c: sp.center.clone().sub(worldC.position), r: sp.radius, out: false });
      }
      return list;
    }
    function doorShow(k) { if (!k.out) return; k.meshes.forEach((m, i) => { m.layers.mask = k.masks[i]; }); k.out = false; }
    function doorShowAll() { if (doorView.cands) for (const k of doorView.cands) doorShow(k); doorView.cands = null; }
    function doorFrame(now) {
      const seen = doorView.on && worldC.visible;
      if (room.doorRain) room.doorRain.visible = false;
      if (room.doorVeil) room.doorVeil.visible = seen;
      if (!seen) return;
      /* the portal's planes, from his eye through the opening's four edges (pointing inward) */
      camera.getWorldPosition(doorView.eye);
      const Q = doorCorners(doorView.q), eye = doorView.eye;
      /* a point surely inside the portal, to say which side of each plane is in: on the line from his eye through the
         opening's centre, as far beyond it again (a point straight out from the door is outside the portal from the
         room's far corner — the probe's pixel check found the gate's post culled through the open door) */
      doorView.c.set(RX + (RMC.ENTRY.x0 + RMC.ENTRY.x1) / 2, RMC.ENTRY.h / 2, RM.z1).sub(eye).multiplyScalar(2).add(eye);
      const deep = eye.z < RM.z1 - 0.05;                  // at the threshold itself the four planes fold flat: draw what the lens sees
      for (let i = 0; i < 4; i++) {
        const pl = doorView.planes[i]; pl.setFromCoplanarPoints(eye, Q[i], Q[(i + 1) % 4]);
        if (pl.distanceToPoint(doorView.c) < 0) pl.negate();
      }
      if (!doorView.cands) doorView.cands = doorCands();
      for (const k of doorView.cands) {
        let inside = true;
        if (doorView.cull && deep) {
          if (!k.o.parent) { doorShow(k); continue; }
          const c = doorView.c.copy(k.c).add(worldC.position);
          for (const pl of doorView.planes) if (pl.distanceToPoint(c) < -k.r) { inside = false; break; }
        }
        if (inside) doorShow(k);
        else if (!k.out) { k.meshes.forEach((m, i) => { k.masks[i] = m.layers.mask; m.layers.mask = 0; }); k.out = true; }
      }
      /* the rain outside: as heavy as the room's windows say it is, and the drizzle he walked in through until the storm */
      const R2 = room.doorRain;
      if (R2) {
        const k = Math.max(room.rainK, phase === 'consult' || phase === 'items' ? DOOR_DRIZZLE : 0);
        R2.visible = k > 0.003;
        if (R2.visible) { const U = R2.material.uniforms; U.uTime.value = now % 1000; U.uK.value = k; }
      }
      /* the veil: the yard is lit by the room's lights (the engine's three are the only lights there are), so the
         doorway multiplies what is seen through it toward the storm's light — the preset's own dome tint, eased with it */
      if (room.doorVeil) {
        const T = domeLive.tint, V = DOOR_VEIL;
        room.doorVeil.material.color.setRGB(Math.min(1, V[0] + V[3] * T.r), Math.min(1, V[1] + V[3] * T.g), Math.min(1, V[2] + V[3] * T.b), THREE.SRGBColorSpace);
      }
    }
    const DOOR_DRIZZLE = 0.18;                            // the rain he came in through (kit.rain 0.12 in the yard, seen at a distance)
    const DOOR_VEIL = [0.38, 0.39, 0.44, 0.62];           // the veil's floor and how much of the preset's dome tint lifts it

    /* ============================================== THE WORLDS, AS BOXES (CP2)
       CP4–CP6 build each place out; until then each is its floor, its walls and its masses, so the chapter boots, every
       world can be reached and the flow can be walked end to end. */
    const mEarth = M({ color: 0x9a5a3c, roughness: 0.95 });       // red earth
    const mPaddy = M({ color: 0x5a7a3a, roughness: 0.6 });         // the paddies (CP5: water and rice)
    const mRoad  = M({ color: 0x4a4a4c, roughness: 0.9 });
    const mTeak  = M({ color: 0x5a3e2a, roughness: 0.8 });
    const mConc  = M({ color: 0xb8b2a8, roughness: 0.9 });
    const mZinc  = M({ color: 0x8a8e92, roughness: 0.5, metalness: 0.4 });
    const mMint  = M({ color: 0x9ac8b4, roughness: 0.9 });
    const mFloor = M({ color: 0x8a8278, roughness: 0.8 });
    const mWhite = M({ color: 0xf0f0ec, roughness: 0.6 });
    const mDark  = M({ color: 0x1a1a1e, roughness: 0.7 });

    // WORLD C: the compound — built in full below (CP5)
    // WORLD R: the receiving room — built in full below (CP4)
    // WORLD S: his shop at dawn (local) — built in full below (CP6)
    // WORLD T: the taxi's cabin (local) — built in full below (CP6)

    /* ============================================== WORLD R · THE RECEIVING ROOM (CP4, §4.3, §6.2)
       The master's receiving room: 5.4 × 4.6 m, 2.9 high, at x +250. Faded mint distemper over a darker dado, old cement
       tiles, a fibre-board ceiling on battens; one fluorescent tube, a ceiling fan that does not turn and a wall fan that
       does; his teak platform along the back wall under a three-tier altar shelf; a low table at its edge; two glass
       cabinets of amulets; louvred windows with the storm beyond; the door he came in by, and a curtained doorway into
       the house behind the master's left shoulder.
       EVERYTHING THE STORM'S "WHAT CHANGED?" ASKS ABOUT IS INSIDE A PHONE'S SLICE FROM THE MAT (§4.5): a portrait phone
       sees the centre third of the desktop's frame (AUDIT-2026-09), ±0.35 m at the table and ±0.87 m at the back wall
       from where he kneels — so the covered bowl, the cup and the candles are on the low table, the clock hangs beside
       the altar, and the place she steps to on a phone is behind his left shoulder. The four signs (§4.4) are look-spots
       and may sit anywhere: he turns to find them.
       Lit by the presets and painted glows only — never a new light (v15.1). */
    const RMC = {
      PLAT: { x0: -1.5, x1: 1.5, z0: RM.z0, z1: -1.4, top: 0.34 },      // the master's teak platform
      LOWT: { x0: -0.55, x1: 0.55, z0: -1.4, z1: -0.95, top: 0.38 },    // the low table at its edge
      ENTRY: { x0: -1.05, x1: -0.15, h: 2.05 },                          // the door he came in by (front wall)
      CURT: { x0: 1.7, x1: 2.45, h: 2.1 },                               // the curtained doorway into the house (back wall)
      WINL: { z0: -0.55, z1: 0.95, y0: 0.95, y1: 2.15 },                 // the louvred window, left wall
      WINR: { z0: -0.35, z1: 1.15, y0: 0.95, y1: 2.15 },                 // and right
      CLOCK: { x: 0.72, y0: 1.33, y1: 2.05 },                            // the pendulum clock beside the altar
      CUP: [{ x: 0.26, z: -1.03 }, { x: 0.06, z: -1.03 }],               // the water cup, and where it is at flash 2 (§4.5)
      BOWL: { x: -0.28, z: -1.08 },                                       // the covered bowl
      INC: { x: 0.16, z: -1.22 },                                         // the incense cup on the table (off the line to his face:
                                                                          // CP9, by photograph — at x 0 its straight smoke rose
                                                                          // through the master's face in every shot from the mat)
      HER: { door: { x: 1.98, z: -2.36 }, deskStep: { x: 1.72, z: -1.92 }, phoneStep: { x: 0.6, z: -2.25 } },
      EYE: { x: 0, y: 1.0, z: 0.0 }                                        // his eye when he kneels on the mat
    };
    const room = {
      tubeMat: null, tubeHalo: null, tubeCeil: null, tubeK: 1, tubeTo: 1, tubeDie: 0, tubeFlick: 0,
      candles: [], candleK: 0, candleTo: 0, pools: [], wash: null,
      fanBlades: null, fanBlur: null, fanRibbon: null, fanOn: true,
      ribbons: [], curtain: null, curtainBase: null,
      pendulum: null, clockRun: true, clockT: 0, hands: null,
      cup: null, cupAt: 0, cloth: null, clothBase: null, clothW: null, breathT: -1,
      smoke: [], smokeLean: 1,
      views: [], rains: [], floorBands: [], rainK: 0, rainTo: 0,
      drip: null, ripple: null, dripT: 0,
      shakers: [], hangs: [], tremor: 0, shook: false,   // (v24.24: the room under the chant — roomFrame)
      doorPaint: [], doorRain: null, doorVeil: null,      // (v24.26: the yard through the door — doorView)
      last: 0, forced: false
    };
    function buildRoom() {
      const R = worldR, { x0, x1, z0, z1, H } = RM, Wd = x1 - x0, Dp = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const { PLAT, LOWT, ENTRY, CURT, WINL, WINR, CLOCK } = RMC;
      /* (v35.0, 2 Jan 2027; Chad's R391, R392 "Many chapters still look bad", R363: "it must be a total upgrade, even in buildings, floor, wall") THE ROOM ITSELF IS MODELLED NOW (masters/up/e4c1/samnak/samnak.py, the place ph_sam): its walls, floor, boards, windows, doors, seat, table, cabinets and bench, wall for wall where these stand.
         These stay whole in a group of their own (`was`), joined by itself, and step aside when the modelled room has landed; whatever moves, burns, rattles or tells the story is his own as it was. `at9`: where the next thing is put */
      const was = room.was = new THREE.Group(); was.name = 'roomWas'; was.userData.dyn = true; R.add(was);
      let at9 = R;
      const add = (o, p = at9) => { p.add(o); return o; };
      const mesh = (g, m, x, y, z, p = at9) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !LOW; o.receiveShadow = true; p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = at9) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      const cyl = (rt, rb, h, m, x, y, z, seg = 16, p = at9) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);
      const lathe = (pts, m, x, y, z, seg = 20, p = at9) => mesh(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), seg), m, x, y, z, p);
      const flat = (w, h, m, p = at9) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.add(o); return o; };
      const m4 = new THREE.Matrix4();
      /* (v24.24, Chad: "make things move or vibrate or shake as he chants") a thing that rattles under the chant: kept out of
         the room's merge, its own place and turn kept to come back to, and its own phase (roomFrame).
         v24.31 (Chad: "They look like they are flying around detached from where they are"): each rattles about ITS OWN
         base. An instanced group (the cabinets' bottles, scrolls and bundles) rattles instance by instance, each about its
         own origin with its own phase — the group itself was turned about the room's origin, two metres off, and swung
         them up to 14 cm through their glass (tools/probes/shake.mjs). And a thing that stands on its base keeps its foot on
         what it stands on: `base` is the radius of its foot (its lowest ring of points, when its origin is on it), and it
         is lifted by that radius times its tilt, so no edge of it sinks into the shelf as it tips. */
      const footR = (geo) => {
        geo.computeBoundingBox(); const P = geo.attributes.position, y0 = geo.boundingBox.min.y;
        if (Math.abs(y0) > 0.005) return 0;                   // (its origin is not on its foot: it turns about its middle)
        let r = 0; for (let i = 0; i < P.count; i++) if (P.getY(i) < y0 + 0.004) r = Math.max(r, Math.hypot(P.getX(i), P.getZ(i)));
        return r;
      };
      /* (v24.36) `ph`, if given, is its phase: a piece's near and far levels share one, so the level it is drawn in never
         jumps in its rattle */
      const shake = (o, amp = 1, ph = null) => {
        o.userData.dyn = true;
        const s = { o, p: o.position.clone(), r: o.rotation.clone(), ph: ph ?? 0.7 + room.shakers.length * 1.913, amp, base: o.geometry ? footR(o.geometry) : 0 };
        if (o.isInstancedMesh) {
          s.inst = [];
          for (let i = 0; i < o.count; i++) {
            o.getMatrixAt(i, m4); const I = { p: new THREE.Vector3(), q: new THREE.Quaternion(), sc: new THREE.Vector3(), ph: s.ph + i * 2.618 };
            m4.decompose(I.p, I.q, I.sc); s.inst.push(I);
          }
        }
        room.shakers.push(s); return o;
      };

      /* ---- the drawn sheets (the drawers are at the foot of the file) */
      const tTile = tex(makeCementTiles(THREE, cnv)); tTile.repeat.set(Wd / 0.4, Dp / 0.4);
      const tWall = tex(makeMintWall(THREE, cnv, H)); tWall.repeat.set(1 / 2.0, 1 / H);
      const tCeil = tex(makeCeilBoards(THREE, cnv)); tCeil.repeat.set(Wd / 1.2, Dp / 1.2);
      const tPlat = tex(makePlanks(THREE, cnv, 4461)); tPlat.repeat.set((PLAT.x1 - PLAT.x0) / 1.0, (PLAT.z1 - PLAT.z0) / 0.6);
      const tTable = tex(makePlanks(THREE, cnv, 4463, [74, 46, 26])); tTable.repeat.set(1.1, 0.75);
      const tDoor = tex(makePlanks(THREE, cnv, 4465, [86, 56, 34])); tDoor.repeat.set(0.25, 3.4); tDoor.rotation = Math.PI / 2;
      const tMat = tex(makeReedMat(THREE, cnv, 4471)), tMat2 = tex(makeReedMat(THREE, cnv, 4473));
      const tGlow = tex(makeGlow(THREE, cnv)), tFlame = tex(makeFlame(THREE, cnv)), tPuff = tex(makePuff(THREE, cnv));
      const tCurt = tex(makeCurtainPrint(THREE, cnv)); tCurt.repeat.set(2.2, 4.5);

      /* ---- materials */
      const mWall = M({ map: tWall, roughness: 0.93 });
      const mPaint = M({ color: 0x96c4ae, roughness: 0.9 });               // a reveal, a sill: the same distemper, plain
      const mGreen = M({ color: 0x2e4a3c, roughness: 0.55 });              // frames, bars: old dark-green gloss
      const mTeak = M({ color: 0x4a2e1a, roughness: 0.7 });
      const mTeakD = M({ color: 0x2e1c10, roughness: 0.75 });
      const mLacq = M({ color: 0x861414, roughness: 0.42 });               // red lacquer
      const mGold = M({ color: 0xc9a043, roughness: 0.38, metalness: 0.75 });
      const mBrass = M({ color: 0xb8892e, roughness: 0.32, metalness: 0.85 });
      const mSilver = M({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9 });
      /* (v24.40) the open vessels' own two-sided brass and silver: a lathe's floor faces down and its far inside wall
         away, so from above an open bowl drew as a rim with the platform or the tablet's lettering through it — the
         reviewer's photographs of v24.39's jar shots (the holy-water bowl behind the jar, the incense cup); the class of
         v24.12's offering dish */
      const mBrassIn = M({ color: 0xb8892e, roughness: 0.32, metalness: 0.85, side: THREE.DoubleSide });
      const mSilverIn = M({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9, side: THREE.DoubleSide });
      const mGlass = M({ color: 0xcfe2dc, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.12, depthWrite: false });
      const mFrost = M({ color: 0xbcd0d4, roughness: 0.35, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
      const mWhiteP = M({ color: 0xe8e4da, roughness: 0.5 });
      const mCream = M({ color: 0xe6dfcc, roughness: 0.38, metalness: 0.05 });
      const mConduit = M({ color: 0xd8d6cc, roughness: 0.6 });
      const mRedCloth = M({ color: 0x9a1418, roughness: 0.82, side: THREE.DoubleSide });
      const mCandle = M({ color: 0xf2eee2, roughness: 0.6, emissive: 0x2a1a08, emissiveIntensity: 0.4 });
      const mDarkRoom = M({ color: 0x0c0b0a, roughness: 1 });

      /* ---- the floor, the ceiling, the four walls (the door and the curtain cut from the foot of theirs, the windows
         holed) — each wall one ShapeGeometry whose UVs are its own metres, so the dado sits at a metre everywhere */
      at9 = was;
      const floor = flat(Wd, Dp, M({ map: tTile, roughness: 0.58 })); floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0, cz); floor.receiveShadow = true;
      const mCeil = M({ map: tCeil, roughness: 0.95, emissive: 0xffffff, emissiveMap: tCeil, emissiveIntensity: 0.32 }); room.ceilMat = mCeil;
      const ceil = flat(Wd, Dp, mCeil); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, H, cz);
      const wallGeo = (u0, u1, o) => {
        const s = new THREE.Shape(); s.moveTo(u0, 0);
        for (const n of (o.notch || [])) { s.lineTo(n[0], 0); s.lineTo(n[0], n[2]); s.lineTo(n[1], n[2]); s.lineTo(n[1], 0); }
        s.lineTo(u1, 0); s.lineTo(u1, H); s.lineTo(u0, H); s.lineTo(u0, 0);
        for (const h of (o.holes || [])) { const p = new THREE.Path(); p.moveTo(h[0], h[1]); p.lineTo(h[2], h[1]); p.lineTo(h[2], h[3]); p.lineTo(h[0], h[3]); p.lineTo(h[0], h[1]); s.holes.push(p); }
        return new THREE.ShapeGeometry(s);
      };
      const wBack = add(new THREE.Mesh(wallGeo(x0, x1, { notch: [[CURT.x0, CURT.x1, CURT.h]] }), mWall)); wBack.position.z = z0;
      const wFront = add(new THREE.Mesh(wallGeo(-x1, -x0, { notch: [[-ENTRY.x1, -ENTRY.x0, ENTRY.h]] }), mWall)); wFront.rotation.y = Math.PI; wFront.position.z = z1;
      const wLeft = add(new THREE.Mesh(wallGeo(-z1, -z0, { holes: [[-WINL.z1, WINL.y0, -WINL.z0, WINL.y1]] }), mWall)); wLeft.rotation.y = Math.PI / 2; wLeft.position.x = x0;
      const wRight = add(new THREE.Mesh(wallGeo(z0, z1, { holes: [[WINR.z0, WINR.y0, WINR.z1, WINR.y1]] }), mWall)); wRight.rotation.y = -Math.PI / 2; wRight.position.x = x1;
      for (const w of [wBack, wFront, wLeft, wRight]) w.receiveShadow = true;
      at9 = R;
      /* the walls' blockers: thick boxes behind each (the doorways too — he leaves by the door's hotspot, never on foot) */
      walls.push(hidBox(Wd + 1, H, 0.3, cx, H / 2, z0 - 0.15, R), hidBox(Wd + 1, H, 0.3, cx, H / 2, z1 + 0.15, R),
                 hidBox(0.3, H, Dp + 1, x0 - 0.15, H / 2, cz, R), hidBox(0.3, H, Dp + 1, x1 + 0.15, H / 2, cz, R));
      /* a stain where the roof has leaked over the bucket, and one under each window where the rain comes in */
      const tStainA = tex(makeStain(THREE, cnv, 4481)), tStainB = tex(makeStain(THREE, cnv, 4483));
      const stain = (t, w, h, op) => flat(w, h, B({ map: t, transparent: true, depthWrite: false, opacity: op }));
      { const s = stain(tStainA, 0.9, 0.9, 1); s.rotation.x = Math.PI / 2; s.position.set(2.2, H - 0.003, 1.6); }
      { const s = stain(tStainB, 0.9, 0.7, 1); s.rotation.y = Math.PI / 2; s.position.set(x0 + 0.003, 0.62, (WINL.z0 + WINL.z1) / 2); }

      /* ---- the louvred windows: the reveal, the sill, the frame, nine frosted slats open on their carriers, the
         grille, and outside them the painted storm and a sheet of rain on its own scroll (§7.1) */
      const tStormL = tex(makeStormView(THREE, cnv, 4491, false)), tStormR = tex(makeStormView(THREE, cnv, 4493, false));
      const window_ = (side, Wn, tStorm) => {
        const zc = (Wn.z0 + Wn.z1) / 2, zw = Wn.z1 - Wn.z0, yc = (Wn.y0 + Wn.y1) / 2, yh = Wn.y1 - Wn.y0;
        const xw = side < 0 ? x0 : x1, out = side < 0 ? -1 : 1;
        const G = new THREE.Group(); R.add(G); const F9 = new THREE.Group(); was.add(F9);      // (F9: its wood, sill and iron)
        bx(0.18, 0.02, zw, mPaint, xw + out * 0.09, Wn.y1 + 0.01, zc, F9);                    // the head's underside
        bx(0.18, yh, 0.02, mPaint, xw + out * 0.09, yc, Wn.z0 - 0.01, F9);                    // the jambs
        bx(0.18, yh, 0.02, mPaint, xw + out * 0.09, yc, Wn.z1 + 0.01, F9);
        bx(0.26, 0.045, zw + 0.1, mPaint, xw + out * 0.07, Wn.y0 - 0.02, zc, F9);              // the sill, proud of the wall
        const fx = xw + out * 0.1;
        bx(0.05, 0.05, zw, mGreen, fx, Wn.y0 + 0.025, zc, F9); bx(0.05, 0.05, zw, mGreen, fx, Wn.y1 - 0.025, zc, F9);
        bx(0.05, yh, 0.05, mGreen, fx, yc, Wn.z0 + 0.025, F9); bx(0.05, yh, 0.05, mGreen, fx, yc, Wn.z1 - 0.025, F9);
        bx(0.04, yh - 0.1, 0.04, mGreen, fx, yc, zc, F9);                                       // the mullion
        for (const zz of [Wn.z0 + 0.07, zc - 0.04, zc + 0.04, Wn.z1 - 0.07]) bx(0.012, yh - 0.1, 0.012, mSilver, fx - out * 0.02, yc, zz, F9);   // the carriers
        const NS = 9, sg = new THREE.BoxGeometry(0.006, 0.122, (zw - 0.14) / 2 - 0.02);
        for (const half of [-1, 1]) for (let k = 0; k < NS; k++) {
          const s = new THREE.Mesh(sg, mFrost); s.position.set(fx - out * 0.01, Wn.y0 + 0.1 + k * (yh - 0.2) / (NS - 1), zc + half * ((zw - 0.14) / 4 + 0.03));
          s.rotation.z = out * 0.5; G.add(s);
        }
        /* the grille inside the glass: verticals and two flats (Thai lek dad, painted the frames' green) */
        const bars = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.008, yh - 0.04, 6), mGreen, 12);
        const m4 = new THREE.Matrix4(); let n = 0;
        for (let k = 0; k < 12; k++) { m4.makeTranslation(xw - out * 0.02, yc, Wn.z0 + 0.06 + k * (zw - 0.12) / 11); bars.setMatrixAt(n++, m4); }
        bars.count = n; F9.add(bars);
        for (const yy of [Wn.y0 + yh * 0.33, Wn.y0 + yh * 0.66]) bx(0.012, 0.03, zw - 0.04, mGreen, xw - out * 0.02, yy, zc, F9);
        /* outside: the storm, painted, and its rain */
        const view = flat(4.6, 3.0, B({ map: tStorm, fog: false, toneMapped: false, color: 0x8a8a96 }), G);
        view.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; view.position.set(xw + out * 1.6, 1.5, zc);
        room.views.push(view);
        /* (v24.5, L5 P2: from a spot near the window wall the gaps between the slats looked past the picture's edges and
           under it, at the bare background's flat colour — the picture is closed into a box on its own material, which the
           lightning lights: its ground laid flat from the wall out to it, its two edge columns carried back to the wall) */
        const onView = (gm, f) => { const uv = gm.attributes.uv; for (let i = 0; i < uv.count; i++) { const [a, b2] = f(uv.getX(i), uv.getY(i)); uv.setXY(i, a, b2); }
                                    const o = new THREE.Mesh(gm, view.material); G.add(o); return o; };
        const ground = onView(new THREE.PlaneGeometry(1.6, 4.6), (a, b2) => [side < 0 ? b2 : 1 - b2, 0.01 + 0.09 * (side < 0 ? a : 1 - a)]);
        ground.rotation.x = -Math.PI / 2; ground.position.set(xw + out * 0.8, 0, zc);
        for (const sd of [-1, 1]) {
          const wing = onView(new THREE.PlaneGeometry(1.6, 3.0), (a, b2) => [(sd > 0) === (side < 0) ? 0.004 : 0.996, b2]);
          wing.rotation.y = sd > 0 ? Math.PI : 0; wing.position.set(xw + out * 0.8, 1.5, zc + sd * 2.3);
        }
        const tRain = tex(makeRainSheet(THREE, cnv, 4501 + room.rains.length)); tRain.repeat.set(3, 1.6);
        const rain = flat(2.6, 1.8, B({ map: tRain, transparent: true, depthWrite: false, opacity: 0, color: 0xc8d4ec, fog: false }), G);
        rain.rotation.y = view.rotation.y; rain.position.set(xw + out * 0.55, 1.5, zc);
        room.rains.push(rain);
        /* the louvres' light on the floor when the lightning comes: blue bands, painted */
        const band = flat(1.1, zw, B({ map: tGlow, transparent: true, depthWrite: false, opacity: 0, color: 0x9ab0ff, blending: THREE.AdditiveBlending }), G);
        band.rotation.x = -Math.PI / 2; band.position.set(xw - out * 0.65, 0.006, zc);
        room.floorBands.push(band);
        return G;
      };
      window_(-1, WINL, tStormL); window_(1, WINR, tStormR);

      /* ---- the door he came in by: a teak frame, the panel door open against the wall, the threshold, and outside the
         yard in the storm under its eave (painted) */
      {
        const xc = (ENTRY.x0 + ENTRY.x1) / 2, w = ENTRY.x1 - ENTRY.x0;
        at9 = was;
        bx(0.07, ENTRY.h + 0.07, 0.2, mTeak, ENTRY.x0 - 0.035, (ENTRY.h + 0.07) / 2, z1 + 0.06);
        bx(0.07, ENTRY.h + 0.07, 0.2, mTeak, ENTRY.x1 + 0.035, (ENTRY.h + 0.07) / 2, z1 + 0.06);
        bx(w + 0.14, 0.07, 0.2, mTeak, xc, ENTRY.h + 0.035, z1 + 0.06);
        bx(w, 0.035, 0.22, mTeakD, xc, 0.0175, z1 + 0.05);
        const hinge = new THREE.Group(); hinge.position.set(ENTRY.x0 + 0.01, 0, z1 - 0.03); hinge.rotation.y = Math.PI - 0.16; was.add(hinge);
        const mDoor = M({ map: tDoor, roughness: 0.62 });
        bx(w - 0.02, ENTRY.h - 0.02, 0.04, mDoor, (w - 0.02) / 2, (ENTRY.h - 0.02) / 2, 0, hinge);
        for (const [py, ph] of [[0.5, 0.62], [1.45, 0.82]]) {
          bx(w - 0.24, ph, 0.012, mTeakD, (w - 0.02) / 2, py, 0.024, hinge);
          bx(w - 0.3, ph - 0.06, 0.014, mDoor, (w - 0.02) / 2, py, 0.028, hinge);
        }
        cyl(0.012, 0.012, 0.03, mBrass, w - 0.1, 1.0, 0.04, 10, hinge).rotation.x = Math.PI / 2;
        at9 = R;
        const tYard = tex(makeStormView(THREE, cnv, 4497, true));
        const v = flat(5.0, 3.2, B({ map: tYard, fog: false, toneMapped: false, color: 0x8a8a96 })); v.rotation.y = Math.PI; v.position.set(xc, 1.25, z1 + 2.4);
        room.views.push(v);
        const paint = [v];                                 // (v24.26: the painted yard, its step and its eave — hidden below)
        /* (v24.5, L5 P1: the painted yard stood 2.4 m out with nothing under it and nothing at its sides, so from inside
           the door a band of the bare background's flat colour showed between the step and the painted earth, and beside
           the step from either side of the room — the picture is closed into a box on its own material: its wet earth laid
           flat under the step and out to it, its edge columns carried back to the wall) */
        const onPic = (gm, f) => { const uv = gm.attributes.uv; for (let i = 0; i < uv.count; i++) { const [a, b2] = f(uv.getX(i), uv.getY(i)); uv.setXY(i, a, b2); }
                                   const o = new THREE.Mesh(gm, v.material); R.add(o); paint.push(o); return o; };
        const gnd = onPic(new THREE.PlaneGeometry(5.0, 2.4), (a, b2) => [a, 0.16 - 0.15 * b2]);
        gnd.rotation.set(-Math.PI / 2, 0, Math.PI); gnd.position.set(xc, -0.3, z1 + 1.25);
        for (const sd of [-1, 1]) {
          const wing = onPic(new THREE.PlaneGeometry(2.35, 3.2), (a, b2) => [sd > 0 ? 0.004 : 0.996, b2]);
          wing.rotation.y = -sd * Math.PI / 2; wing.position.set(xc + sd * 2.5, 1.25, z1 + 1.225);
        }
        const tRainD = tex(makeRainSheet(THREE, cnv, 4507)); tRainD.repeat.set(2.5, 1.6);
        const rd = flat(2.4, 2.6, B({ map: tRainD, transparent: true, depthWrite: false, opacity: 0, color: 0xc8d4ec, fog: false })); rd.rotation.y = Math.PI; rd.position.set(xc, 1.2, z1 + 0.8);
        room.rains.push(rd);
        const step = flat(1.6, 1.6, M({ color: 0x3a3632, roughness: 0.3, metalness: 0.1 })); step.rotation.x = -Math.PI / 2; step.position.set(xc, -0.16, z1 + 0.9);   // the wet step down
        const riser = bx(1.6, 0.16, 0.05, M({ color: 0x4a4440, roughness: 0.6 }), xc, -0.08, z1 + 0.12);
        const eave = flat(2.2, 1.4, mDarkRoom); eave.rotation.x = Math.PI / 2; eave.position.set(xc, ENTRY.h + 0.35, z1 + 0.75);   // the veranda roof over it
        /* (v24.26, Chad: "in the ajahn room, the door looks to the outside scenery but it is drawn so badly?") the painted
           yard is superseded by the yard itself, drawn round the room (doorView): the picture, its ground and wings, the
           step and the eave are hidden from the start, kept rather than removed, and nothing shows them again */
        paint.push(step, riser, eave);
        for (const o of paint) o.visible = false;
        room.doorPaint = paint;
        /* (v24.26) THE YARD'S RAIN, through the door: the engine's streaks (a thin quad each, turned to face him about its
           own fall) in a FIXED box over the yard in front of the door — never in the room, which the engine's own rain
           would fill, since it falls round the lens. doorFrame says how much falls */
        { const N = LOW ? 900 : 2200, B0 = [-9, -0.6, z1 + 0.25], BS = [17, 9.6, 22];
          const seed = new Float32Array(N * 16), corner = new Float32Array(N * 8), idx = [];
          let r = 0x2545f491; const rnd = () => { r ^= r << 13; r >>>= 0; r ^= r >>> 17; r ^= r << 5; r >>>= 0; return r / 4294967296; };
          for (let i = 0; i < N; i++) {
            const a = rnd(), b2 = rnd(), c = rnd(), d = rnd();
            for (let k = 0; k < 4; k++) { const j = i * 4 + k; seed.set([a, b2, c, d], j * 4); corner.set([(k & 1) ? 1 : -1, (k & 2) ? 1 : 0], j * 2); }
            const o = i * 4; idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
          }
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 12), 3));
          g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4)); g.setAttribute('aCorner', new THREE.BufferAttribute(corner, 2)); g.setIndex(idx);
          const rm = new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 }, uK: { value: 0 }, uB0: { value: new THREE.Vector3(...B0) }, uBS: { value: new THREE.Vector3(...BS) },
                        uWind: { value: new THREE.Vector2(0.12, 0.04) }, uLen: { value: 0.55 }, uWidth: { value: LOW ? 0.016 : 0.011 },
                        uSpeed: { value: 9.0 }, uColor: { value: new THREE.Color(0xc8d4e4) }, uOpacity: { value: 0.42 } },
            vertexShader: `
              uniform float uTime, uK, uLen, uWidth, uSpeed; uniform vec3 uB0, uBS; uniform vec2 uWind;
              attribute vec4 aSeed; attribute vec2 aCorner; varying float vA; varying float vEnd;
              void main() {
                if (aSeed.w > uK) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; vEnd = 0.0; return; }
                vec3 w = uB0 + vec3(aSeed.x * uBS.x, mod(aSeed.y * uBS.y - uSpeed * uTime, uBS.y), aSeed.z * uBS.z);
                vec3 dir = normalize(vec3(uWind.x, -1.0, uWind.y));
                vec3 wp = (modelMatrix * vec4(w, 1.0)).xyz;
                vec3 to = wp - cameraPosition;
                vec3 side = normalize(cross(dir, to + vec3(0.0001)));
                vec3 p = wp - dir * uLen * aCorner.y + side * uWidth * aCorner.x;
                float d = length(to);
                vA = (1.0 - smoothstep(9.0, 26.0, d)) * smoothstep(0.6, 1.6, d);
                vEnd = aCorner.y;
                gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
              }`,
            fragmentShader: `
              uniform vec3 uColor; uniform float uOpacity; varying float vA; varying float vEnd;
              void main() {
                float a = uOpacity * vA * (1.0 - vEnd * 0.75) * smoothstep(0.0, 0.12, vEnd) * (1.0 - smoothstep(0.82, 1.0, vEnd));
                if (a < 0.003) discard;
                gl_FragColor = vec4(uColor, a);
              }`,
            transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide
          });
          mats.push(rm);
          const rain = new THREE.Mesh(g, rm); rain.frustumCulled = false; rain.renderOrder = 6; rain.visible = false; rain.userData.dyn = true;
          R.add(rain); room.doorRain = rain; }
        /* (v24.26) THE VEIL: a pane in the opening that MULTIPLIES what is seen through it. The yard is lit by the room's
           own lights (the engine's three are the only lights there are), so the storm's light outside is laid on here:
           doorFrame colours it from the preset's own dome tint, eased with it. It is drawn after the yard and its rain
           and tested against the room's depth, so nothing in the room in front of the door is touched */
        { const vm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, fog: false, toneMapped: false,
            blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
            blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
          mats.push(vm);
          const veil = new THREE.Mesh(new THREE.PlaneGeometry(w, ENTRY.h), vm); veil.rotation.y = Math.PI; veil.position.set(xc, ENTRY.h / 2, z1 + 0.012);
          veil.renderOrder = 7; veil.visible = false; veil.userData.dyn = true; R.add(veil); room.doorVeil = veil; }
      }

      /* ---- the curtained doorway into the house: its frame, the dark passage behind, a plaque over it, and the
         curtain on its rod, drawn not quite across — she stands by it (§4.4) */
      {
        const xc = (CURT.x0 + CURT.x1) / 2, w = CURT.x1 - CURT.x0;
        at9 = was;
        bx(0.07, CURT.h + 0.07, 0.18, mTeak, CURT.x0 - 0.035, (CURT.h + 0.07) / 2, z0 - 0.05);
        bx(0.07, CURT.h + 0.07, 0.18, mTeak, CURT.x1 + 0.035, (CURT.h + 0.07) / 2, z0 - 0.05);
        bx(w + 0.14, 0.07, 0.18, mTeak, xc, CURT.h + 0.035, z0 - 0.05);
        at9 = R;
        const P = new THREE.Group(); P.position.set(xc, 0, z0 - 0.75); R.add(P);    // the passage: four dark faces and a far glimmer
        const pf = (ww, hh, rx, ry, px, py, pz) => { const o = flat(ww, hh, mDarkRoom, P); o.rotation.set(rx, ry, 0); o.position.set(px, py, pz); return o; };
        pf(w + 0.2, 1.4, -Math.PI / 2, 0, 0, 0.002, 0); pf(w + 0.2, 1.4, Math.PI / 2, 0, 0, CURT.h, 0);
        pf(1.4, CURT.h, 0, Math.PI / 2, -w / 2 - 0.1, CURT.h / 2, 0); pf(1.4, CURT.h, 0, -Math.PI / 2, w / 2 + 0.1, CURT.h / 2, 0);
        pf(w + 0.2, CURT.h, 0, 0, 0, CURT.h / 2, -0.7);
        const glim = flat(0.5, 1.2, B({ map: tGlow, transparent: true, depthWrite: false, opacity: 0.22, color: 0x6a5a40, blending: THREE.AdditiveBlending }), P);
        glim.position.set(0.2, 0.9, -0.69);
        cyl(0.01, 0.01, w + 0.18, mBrass, xc, CURT.h - 0.03, z0 + 0.03, 8).rotation.z = Math.PI / 2;
        const cw = 0.64, cg = new THREE.PlaneGeometry(cw, CURT.h - 0.06, 28, 1);
        const pos = cg.attributes.position;
        for (let i = 0; i < pos.count; i++) { const u = (pos.getX(i) + cw / 2) / cw; pos.setZ(i, 0.03 * Math.sin(u * Math.PI * 2 * 5.5)); }
        pos.needsUpdate = true; cg.computeVertexNormals();
        room.curtainBase = new Float32Array(pos.array);
        const cu = new THREE.Mesh(cg, M({ map: tCurt, roughness: 0.92, side: THREE.DoubleSide }));
        cu.position.set(CURT.x0 + cw / 2 + 0.01, (CURT.h - 0.06) / 2, z0 + 0.04); cu.castShadow = !LOW; R.add(cu);
        room.curtain = cu;
        const pl = flat(0.74, 0.185, B({ map: tex(makePlaque(THREE, cnv)) })); pl.position.set(xc, CURT.h + 0.3, z0 + 0.012);
        bx(0.78, 0.22, 0.02, mTeakD, xc, CURT.h + 0.3, z0 + 0.0);
      }

      /* ---- the master's platform: teak boards, a dark fascia, his cushion and the triangular pillow behind him, and
         what lives on it — the betel set, the palm-leaf books, the holy-water bowl, a flask, his mala in its dish */
      {
        const w = PLAT.x1 - PLAT.x0, d = PLAT.z1 - PLAT.z0, pxc = (PLAT.x0 + PLAT.x1) / 2, pzc = (PLAT.z0 + PLAT.z1) / 2;
        at9 = was;
        const top = bx(w, 0.05, d, [mTeak, mTeak, M({ map: tPlat, roughness: 0.58 }), mTeak, mTeak, mTeak], pxc, PLAT.top - 0.025, pzc);
        solids.push(top);
        bx(w, PLAT.top - 0.05, 0.04, mTeakD, pxc, (PLAT.top - 0.05) / 2, PLAT.z1 - 0.02);
        bx(0.04, PLAT.top - 0.05, d, mTeakD, PLAT.x0 + 0.02, (PLAT.top - 0.05) / 2, pzc);
        bx(0.04, PLAT.top - 0.05, d, mTeakD, PLAT.x1 - 0.02, (PLAT.top - 0.05) / 2, pzc);
        bx(w + 0.03, 0.02, 0.02, mTeak, pxc, PLAT.top - 0.06, PLAT.z1 + 0.005);        // the nosing
        at9 = R;
        const T0 = PLAT.top;
        bx(0.9, 0.05, 0.9, mGold, MASTER.x, T0 + 0.025, MASTER.z);
        bx(0.86, 0.075, 0.86, M({ color: 0x8a1a1c, roughness: 0.75 }), MASTER.x, T0 + 0.055, MASTER.z);
        /* the mon khwan: a triangular pillow, red with gold seams, against the wall behind him */
        const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(0.36, 0); tri.lineTo(0.04, 0.4); tri.lineTo(0, 0.4); tri.lineTo(0, 0);
        const tg = new THREE.ExtrudeGeometry(tri, { depth: 0.56, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 });
        const pil = mesh(tg, M({ color: 0x9a1c1e, roughness: 0.7 }), -0.28, T0, PLAT.z0 + 0.04); pil.rotation.y = Math.PI / 2;
        const tray = lathe([[0, 0], [0.15, 0], [0.16, 0.025], [0.15, 0.03]], mBrassIn, 0.98, T0 + 0.002, -2.22, 24);
        for (const [ox, oz, hh] of [[-0.06, -0.05, 0.07], [0.05, -0.06, 0.05], [0.07, 0.05, 0.06], [-0.05, 0.06, 0.08]])
          lathe([[0, 0], [0.028, 0], [0.034, hh * 0.6], [0.022, hh], [0.026, hh + 0.008]], mBrass, 0.98 + ox, T0 + 0.025, -2.22 + oz, 14);
        void tray;
        const mCloth = M({ color: 0xb06a2c, roughness: 0.85 });
        bx(0.46, 0.055, 0.075, mCloth, -1.08, T0 + 0.028, -2.32).rotation.y = 0.12;
        bx(0.46, 0.055, 0.075, mCloth, -1.06, T0 + 0.083, -2.31).rotation.y = 0.06;
        bx(0.42, 0.05, 0.07, M({ color: 0x7a2a1e, roughness: 0.85 }), -1.0, T0 + 0.025, -2.18).rotation.y = -0.1;
        bx(0.006, 0.061, 0.08, mGold, -1.08, T0 + 0.03, -2.32).rotation.y = 0.12;
        lathe([[0, 0], [0.07, 0], [0.12, 0.05], [0.125, 0.07], [0.118, 0.072]], mSilverIn, -0.74, T0 + 0.002, -1.62, 24);
        const grass = M({ color: 0x5a8a3a, roughness: 0.8, side: THREE.DoubleSide });
        for (let k = 0; k < 5; k++) { const g = flat(0.012, 0.16, grass); g.position.set(-0.74 + (k - 2) * 0.012, T0 + 0.1, -1.62); g.rotation.set(0.3, k * 0.6, (k - 2) * 0.18); }
        cyl(0.055, 0.055, 0.28, M({ color: 0xb02828, roughness: 0.45 }), 1.12, T0 + 0.14, -1.68);
        cyl(0.04, 0.05, 0.05, mWhiteP, 1.12, T0 + 0.305, -1.68);
        lathe([[0, 0], [0.032, 0], [0.036, 0.09], [0.034, 0.095]], mGlass, 1.0, T0, -1.62, 14);
        lathe([[0, 0], [0.07, 0], [0.08, 0.012]], mBrassIn, 0.52, T0 + 0.002, -1.6, 20);
        const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0085, 8, 6), M({ color: 0x3a2014, roughness: 0.5 }), 54);
        for (let k = 0; k < 54; k++) { const a = k / 54 * Math.PI * 2; m4.makeTranslation(0.52 + Math.cos(a) * 0.05, T0 + 0.02, -1.6 + Math.sin(a) * 0.04); beads.setMatrixAt(k, m4); }
        R.add(beads);
      }

      /* ---- the low table at the platform's edge, and what is on it: the covered bowl (§4.4), the incense, the slate,
         his water, two candles in brass, the matches, the dish where the teacher's offering goes */
      {
        const w = LOWT.x1 - LOWT.x0, d = LOWT.z1 - LOWT.z0, tx = (LOWT.x0 + LOWT.x1) / 2, tz = (LOWT.z0 + LOWT.z1) / 2;
        at9 = was;
        const top = bx(w, 0.04, d, [mTeakD, mTeakD, M({ map: tTable, roughness: 0.5 }), mTeakD, mTeakD, mTeakD], tx, LOWT.top - 0.02, tz);
        solids.push(top);
        for (const [lx, lz] of [[LOWT.x0 + 0.05, LOWT.z0 + 0.05], [LOWT.x1 - 0.05, LOWT.z0 + 0.05], [LOWT.x0 + 0.05, LOWT.z1 - 0.05], [LOWT.x1 - 0.05, LOWT.z1 - 0.05]])
          bx(0.05, LOWT.top - 0.04, 0.05, mTeakD, lx, (LOWT.top - 0.04) / 2, lz);
        bx(w - 0.08, 0.06, 0.02, mTeakD, tx, LOWT.top - 0.07, LOWT.z1 - 0.03);
        bx(w - 0.08, 0.06, 0.02, mTeakD, tx, LOWT.top - 0.07, LOWT.z0 + 0.03);
        at9 = R;
        const T = LOWT.top;
        /* the covered bowl: a brass bowl on a footed tray (phan) under a red cloth that falls in folds to the tray —
           (v24.39) the FALLBACK now: Chad's ghost jar stands in its place (below), and these three hide when it lands, so
           they are kept out of the room's merge (a merged mesh cannot be hidden) */
        const BW = RMC.BOWL;
        const bowlTray = lathe([[0, 0], [0.06, 0], [0.05, 0.03], [0.13, 0.045], [0.135, 0.06], [0.125, 0.062]], mBrass, BW.x, T, BW.z, 28);
        const bowlBrass = lathe([[0, 0], [0.06, 0], [0.1, 0.03], [0.115, 0.08], [0.11, 0.084]], mBrass, BW.x, T + 0.06, BW.z, 28);
        bowlTray.userData.dyn = true; bowlBrass.userData.dyn = true;
        const cg = new THREE.PlaneGeometry(0.42, 0.42, 26, 26); cg.rotateX(-Math.PI / 2);
        const cp = cg.attributes.position, base = new Float32Array(cp.count * 3), wts = new Float32Array(cp.count);
        const RIM = 0.118, TOPY = 0.144;
        for (let i = 0; i < cp.count; i++) {
          const u = cp.getX(i), v = cp.getZ(i), r = Math.hypot(u, v), a = Math.atan2(v, u);
          let px, py, pz;
          if (r <= RIM) { py = TOPY + 0.016 * (1 - (r / RIM) ** 2); px = u; pz = v; wts[i] = 1 - (r / RIM) ** 2; }
          else {
            const s = r - RIM, fold = 0.012 * Math.min(1, s / 0.05) * Math.sin(a * 7 + 0.6), drop = Math.min(s, 0.075);
            const rr = RIM + 0.012 + s * 0.25 + fold + Math.max(0, s - 0.075) * 0.85;
            py = TOPY - drop * 0.95 - Math.max(0, s - 0.075) * 0.05; px = Math.cos(a) * rr; pz = Math.sin(a) * rr; wts[i] = 0;
            py = Math.max(py, 0.064);
          }
          base[i * 3] = px; base[i * 3 + 1] = py; base[i * 3 + 2] = pz;
        }
        cp.array.set(base); cp.needsUpdate = true; cg.computeVertexNormals();
        const cloth = new THREE.Mesh(cg, mRedCloth); cloth.position.set(BW.x, T, BW.z); cloth.castShadow = !LOW; R.add(cloth);
        room.cloth = cloth; room.clothBase = base; room.clothW = wts;
        /* (v24.39) THE GHOST JAR — Chad: "You can replace ep4 chp 1, the red clothed jar in the ajahn's room with this model"
           ("Thai ghost jar หม้อแม่นาค" by N0M4DXII, Sketchfab, CC BY-NC-SA 4.0, credited): a clay pot, its mouth tied under a
           red cloth with a silver band, a yantra wheel inked on top. Prepared to the bowl's own height (16 cm) with its base
           on the bowl's spot, so every shot, sign and smoke path that looks there is unmoved (masters/v24.39/make.sh: its
           metal kept to the band, as the author's own render has it; levelled). It lands under the curtain; the bowl, its
           tray and its cloth then hide. Its cloth's DOME breathes as the bowl's cloth did — the vertices above the band,
           weighted to the middle (measured on the file: the band at 12.8–13.5 cm, the dome to 16 cm, radius 9.5 cm) — and
           at the storm's third flash the jar lies turned, as the cloth did (clothShift). */
        parseOnce('e4ghostjar').then(({ scene: js }) => {
          if (!alive) return;
          const j = js.clone(true);
          j.position.set(BW.x, T, BW.z);
          let jm = null;
          j.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; if (!jm) jm = o; } });
          R.add(j);
          if (jm) {
            /* its own copy of the geometry (the parsed original is never touched), and the dome's weights in the mesh's
               own (quantized) units: the file's node carries the dequantizing scale, so a lift in metres is divided by it */
            jm.geometry = jm.geometry.clone(); jm.updateMatrix();
            const P = jm.geometry.attributes.position, me = jm.matrix.elements, idx = [], w = [], base = new Float32Array(P.count);
            const v = new THREE.Vector3(), sm = (a, b, x) => { const q = Math.max(0, Math.min(1, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
            for (let i = 0; i < P.count; i++) {
              base[i] = P.getY(i);
              v.set(P.getX(i), P.getY(i), P.getZ(i)).applyMatrix4(jm.matrix);
              if (v.y <= 0.136) continue;
              const r = Math.hypot(v.x, v.z), wt = sm(0.136, 0.152, v.y) * Math.max(0, 1 - (r / 0.095) ** 2);
              if (wt > 0.002) { idx.push(i); w.push(wt); }
            }
            room.jarB = { attr: P, base, idx, w, lift: 0.018 / Math.max(1e-6, Math.hypot(me[4], me[5], me[6])) };
          }
          /* (v24.40) its contact shadow, painted (v9.3: on a phone nothing casts one): the bowl stood on its brass tray, the
             jar stands on the bare wood, and the reviewer's close-ups found it set down rather than resting. A soft dark
             disc a millimetre over the table under it, dark to just past its widest (9.5 cm: the camera sees the table
             only outside the bulge, so a disc of the jar's own size hid under it and read as nothing) and gone by 15 cm,
             a child of the jar so the storm's turn carries it */
          { const [cs] = cnv(64), cx2 = cs.getContext('2d'), gr = cx2.createRadialGradient(32, 32, 2, 32, 32, 32);
            gr.addColorStop(0, 'rgba(0,0,0,0.6)'); gr.addColorStop(0.62, 'rgba(0,0,0,0.52)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
            cx2.fillStyle = gr; cx2.fillRect(0, 0, 64, 64);
            const sh = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), new THREE.MeshBasicMaterial({ map: tex(done(THREE, cs, false)),
              transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
            sh.rotation.x = -Math.PI / 2; sh.position.y = 0.001; sh.renderOrder = -1; j.add(sh); }
          room.jar = j;
          if (room.clothShifted) { j.rotation.y = 0.45; j.position.x = BW.x + 0.028; j.position.z = BW.z - 0.012; }
          bowlTray.visible = false; bowlBrass.visible = false; cloth.visible = false;
        }).catch(err => { console.warn('e4ghostjar failed to load', err); if (ctx.loadFail) ctx.loadFail('e4ghostjar', err); });
        /* (v35.0, 2 Jan 2027, Chad's R367 "Why are there some object, models, props ... with no shadows?") EVERY THING ON THE LOW TABLE RESTS ON IT: a soft shade under each, as wide as its foot and a little over, gone within two fingers; it goes with whatever moves (the cup at the second flash) and is gone with whatever is taken away */
        const shade9 = (box) => { const [c] = cnv(64), g = c.getContext('2d'), d = g.createImageData(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const u = Math.abs(x - 31.5) / 32, v = Math.abs(y - 31.5) / 32, e = box ? Math.hypot(Math.max(0, u - 0.62), Math.max(0, v - 0.62)) / 0.38 : Math.max(0, Math.hypot(u, v) - 0.55) / 0.45, k = Math.max(0, 1 - e); d.data[(y * 64 + x) * 4 + 3] = 255 * 0.58 * k * k * (3 - 2 * k); } g.putImageData(d, 0, 0); return new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); };
        const round9 = shade9(false), box9 = shade9(true), under = (P, m, x, y, z, w, d, ry = 0) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); q.rotation.set(-Math.PI / 2, 0, ry); q.position.set(x, y, z); q.renderOrder = -1; q.userData.dyn = true; P.add(q); return q; };
        under(R, round9, RMC.INC.x, T + 0.0012, RMC.INC.z, 0.135, 0.135); under(R, box9, 0.21, T + 0.001, -1.25, 0.325, 0.245, -0.12); under(R, box9, 0.15, T + 0.0012, -1.02, 0.078, 0.06, 0.3); under(R, round9, -0.06, T + 0.0012, -1.03, 0.175, 0.175); for (const sx2 of [-0.42, 0.42]) under(R, round9, sx2, T + 0.001, -1.3, 0.15, 0.15);
        room.under9 = { round9, box9, under };
        /* the incense: a small brass cup of sand and three sticks; their tips glow */
        const IC = RMC.INC;
        lathe([[0, 0], [0.03, 0], [0.042, 0.04], [0.045, 0.05], [0.04, 0.052]], mBrassIn, IC.x, T + 0.002, IC.z, 18);
        /* (v24.40) its sand, at the sticks' feet (they stand from 4 cm up): before this the cup was empty and open */
        const sand = new THREE.Mesh(new THREE.CircleGeometry(0.0432, 18), M({ color: 0x6e6252, roughness: 1 }));
        sand.rotation.x = -Math.PI / 2; sand.position.set(IC.x, T + 0.044, IC.z); R.add(sand);
        const stick = M({ color: 0x8a2a1a, roughness: 0.8 });
        for (let k = 0; k < 3; k++) {
          const s = cyl(0.0026, 0.0026, 0.24, stick, IC.x + (k - 1) * 0.008, T + 0.16, IC.z, 5); s.rotation.z = (k - 1) * 0.07;
          const tip = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: 0xff6a2a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
          tip.scale.set(0.014, 0.014, 1); tip.position.set(IC.x + (k - 1) * 0.008 - Math.sin((k - 1) * 0.07) * 0.12, T + 0.28, IC.z); R.add(tip);
        }
        /* the slate, in its frame; the master writes his day on it (CP8 draws the word) */
        const sc = cnv(256)[0]; sc.height = 180;
        const sx = sc.getContext('2d'); sx.fillStyle = '#20262a'; sx.fillRect(0, 0, 256, 180);
        for (let i = 0; i < 300; i++) { sx.fillStyle = `rgba(200,210,214,${(Math.random() * 0.05).toFixed(3)})`; sx.fillRect(Math.random() * 256, Math.random() * 180, 2, 1); }
        const st = tex(done(THREE, sc, false)); room.slate = { canvas: sc, ctx: sx, tex: st };
        bx(0.25, 0.012, 0.18, mTeak, 0.21, T + 0.006, -1.25).rotation.y = -0.12;
        const sl = flat(0.22, 0.155, M({ map: st, roughness: 0.85 })); sl.rotation.set(-Math.PI / 2, 0, -0.12); sl.position.set(0.21, T + 0.0125, -1.25);
        bx(0.05, 0.008, 0.008, mWhiteP, 0.31, T + 0.016, -1.18);                                   // chalk
        /* his water: an enamel cup, white with a blue rim — it moves along the table at flash 2 */
        const cupG = new THREE.Group(); cupG.position.set(RMC.CUP[0].x, T, RMC.CUP[0].z); R.add(cupG);
        lathe([[0, 0], [0.034, 0], [0.038, 0.08], [0.04, 0.084]], mWhiteP, 0, 0, 0, 18, cupG);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.039, 0.003, 6, 20), M({ color: 0x1e3c8a, roughness: 0.4 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.084; cupG.add(rim);
        const hd = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.004, 6, 12, Math.PI), mWhiteP); hd.position.set(0.04, 0.045, 0); hd.rotation.z = -Math.PI / 2; cupG.add(hd);
        const water = flat(0.07, 0.07, M({ color: 0x9ab0b8, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.8 }), cupG); water.rotation.x = -Math.PI / 2; water.position.y = 0.07;
        /* (v24.31) its foot's radius, the lathe's first ring: roomFrame lifts it by this times its tip */
        under(cupG, round9, 0, 0.0012, 0, 0.125, 0.125);
        room.cup = cupG; room.cupFoot = 0.034;
        /* (v24.12) the wet ring it leaves where it stood — the storm film's close shot shows the cup moved by the ring beside it */
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.029, 0.037, 24), M({ color: 0x1a110b, roughness: 0.25, transparent: true, opacity: 0.5,
          depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
        ring.rotation.x = -Math.PI / 2; ring.position.set(RMC.CUP[0].x, T + 0.0008, RMC.CUP[0].z); ring.visible = false; R.add(ring); room.cupRing = ring;
        bx(0.05, 0.016, 0.035, M({ color: 0xc8a030, roughness: 0.6 }), 0.15, T + 0.008, -1.02).rotation.y = 0.3;     // the matches
        /* the offering dish (v24.12: its own two-sided silver — a lathe's floor faces down, so from above only the rim was
           drawn and the dish read as a hollow grey ring in the storm film's close shot of the cup beside it; and 4 mm off
           the wood, or its floor, drawn now, shares a plane with the table top (a jagged star of wood in the silver) or,
           at 2 mm, with the candles' painted pool laid over the table there (room.pools, LOWT.top + 0.002 — a pinwheel of
           its wedges)) */
        lathe([[0, 0], [0.05, 0], [0.062, 0.012], [0.058, 0.014]], M({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9, side: THREE.DoubleSide }), -0.06, T + 0.004, -1.03, 22);
        for (const sx2 of [-0.42, 0.42]) {
          lathe([[0, 0], [0.045, 0], [0.04, 0.012], [0.012, 0.02], [0.01, 0.07], [0.025, 0.08], [0.022, 0.086]], mBrass, sx2, T, -1.3, 18);
          room.candles.push(candle(sx2, T + 0.086, -1.3, 0.16));
        }
      }

      /* ---- the altar shelf (a hing phra): three red-lacquered tiers stepping back up the wall, gold edges, gilt
         brackets, a valance; the Buddha on the top tier (v24.14, Chad's model; a gilded chedi stood in for it until then);
         candles, incense, water, fruit, marigolds, two jasmine garlands; ribbons on its ends that the wall fan's air takes
         (§4.4 — beside the smoke that does not go with it) */
      {
        const Z = z0;
        /* (v24.14) each tier 10 cm deeper, so the top one seats Chad's Buddha ("Yoga - Buddha" by T.Koeniger, Sketchfab, CC
           BY 4.0 — 0.32 m tall and 0.185 deep, on a tier that was 0.12): everything on a tier keeps its distance from the
           tier's FRONT lip (ZF), so the shelf reads as it did with the image added above; the back panel and the brackets
           stay on the wall */
        const DEEP = 0.10, ZF = Z + DEEP;
        const tiers = [[0.9, 1.95, 0.26 + DEEP], [0.78, 2.17, 0.19 + DEEP], [0.66, 2.39, 0.12 + DEEP]];
        for (const [w, y, d] of tiers) { bx(w, 0.03, d, mLacq, 0, y, Z + d / 2); bx(w, 0.014, 0.012, mGold, 0, y + 0.002, Z + d - 0.004); }
        bx(0.92, 0.55, 0.012, mLacq, 0, 2.2, Z + 0.006);
        for (const [x, y] of [[-0.46, 2.2], [0.46, 2.2]]) bx(0.016, 0.57, 0.016, mGold, x, y, Z + 0.012);
        bx(0.94, 0.016, 0.016, mGold, 0, 2.48, Z + 0.012);
        for (const bxp of [-0.33, 0.33]) {
          const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.2, 0); sh.quadraticCurveTo(0.06, -0.04, 0, -0.2); sh.lineTo(0, 0);
          const br = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.024, bevelEnabled: false }), mGold, bxp - 0.012, 1.935, Z); br.rotation.y = -Math.PI / 2;
        }
        const val = flat(0.9, 0.11, B({ map: tex(makeValance(THREE, cnv)), transparent: true })); val.position.set(0, 1.88, ZF + 0.262);
        /* tier 3: the Buddha, highest, as a home altar keeps it (v24.14, Chad's model — the gilded chedi stood in for the image
           until it landed, and stands until it loads, v4.7), and two small brass bowls before it */
        const chedi = lathe([[0, 0], [0.06, 0], [0.06, 0.02], [0.05, 0.02], [0.05, 0.035], [0.042, 0.035], [0.045, 0.06], [0.04, 0.1], [0.028, 0.12],
               [0.02, 0.125], [0.02, 0.135], [0.016, 0.135], [0.016, 0.145], [0.012, 0.15], [0.009, 0.2], [0.004, 0.25], [0, 0.26]], mGold, 0, 2.405, ZF + 0.06, 20);
        /* (kept out of the room's merge, which bakes every still gold mesh into one and removes the original — hiding the
           original then hid nothing: photographed, the chedi stood in front of the Buddha) */
        chedi.userData.dyn = true;
        parseOnce('e4buddha').then(({ scene: bs }) => {
          if (!alive) return;
          const b = bs.clone(true);
          b.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
          b.position.set(0, 2.405, Z + (0.12 + DEEP) / 2 + 0.005); R.add(b);
          chedi.visible = false;
        }).catch(err => { console.warn('e4buddha failed to load', err); if (ctx.loadFail) ctx.loadFail('e4buddha', err); });
        for (const x of [-0.22, 0.22]) shake(lathe([[0, 0], [0.02, 0], [0.034, 0.03], [0.036, 0.034]], mBrass, x, 2.405, ZF + 0.06, 16), 1.1);
        /* tier 2: vases of marigolds, glasses of water */
        /* (v24.31) each vase's marigolds are its own bunch, a child of the vase, so they rattle IN it: the thirty were one
           group turned about the room's origin, and flew 23 cm out of their vases (tools/probes/shake.mjs) */
        const mariG = new THREE.IcosahedronGeometry(0.018, 1), mariM = M({ color: 0xf08a1a, roughness: 0.8 });
        for (const x of [-0.28, 0.28]) {
          const vase = shake(lathe([[0, 0], [0.03, 0], [0.024, 0.02], [0.034, 0.07], [0.024, 0.11], [0.03, 0.12]], mBrass, x, 2.185, ZF + 0.09, 16), 1.2);
          const mari = new THREE.InstancedMesh(mariG, mariM, 15);
          for (let k = 0; k < 15; k++) { const a = k * 2.39, rr = 0.012 + (k % 5) * 0.009; m4.makeTranslation(Math.cos(a) * rr, 2.31 - 2.185 + (k % 3) * 0.018, Math.sin(a) * rr); mari.setMatrixAt(k, m4); }
          vase.add(mari);
        }
        for (const x of [-0.1, 0.1]) shake(lathe([[0, 0], [0.018, 0], [0.02, 0.05], [0.021, 0.052]], mGlass, x, 2.185, ZF + 0.09, 12), 1.3);
        /* (v24.17) a Nang Kwak between the glasses — Chad's scan, the beckoning lady a shop keeps facing its door, below
           the Buddha as a home altar keeps her; the light cut the tray's piece is, 12 cm on her base */
        parseOnce('e4nangkwak').then(({ scene: ns }) => {
          if (!alive) return;
          const n = ns.clone(true); n.updateMatrixWorld(true);
          const bb = new THREE.Box3().setFromObject(n); n.scale.setScalar(0.12 / Math.max(1e-3, bb.max.y - bb.min.y));
          n.updateMatrixWorld(true); bb.setFromObject(n);
          n.position.set(-(bb.min.x + bb.max.x) / 2, 2.185 - bb.min.y, ZF + 0.07 - (bb.min.z + bb.max.z) / 2);
          n.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; bronzeLift(o); } });
          R.add(n);
        }).catch(err => { console.warn('e4nangkwak failed to load', err); if (ctx.loadFail) ctx.loadFail('e4nangkwak', err); });
        /* (v24.20) a Phra Rahu beside her, to her right — the image a Thai altar keeps against misfortune: Rahu who swallows
           the moon, a black bust with no body below the chest (the discus cut it away), rising from clouds, both hands
           holding the gold moon at his open mouth. Made from photographs of the REAL ones (Chad: "your rahu dont even look
           like the real thing. When you generate such statues or even amulets, you must always research real images first
           and base it off real image references") — Wat Si Sa Thong's great black Rahu with its golden moon, a black altar
           Rahu with a gold orb, an antique bronze one — as the reference picture's image references, then Meshy
           (masters/v24.20/make.sh). Black lacquer and gold leaf: the gold is metal by its own sheet and takes the bronze's
           lift. 15 cm tall at x −0.185, which keeps a centimetre's air to the glass of water and the marigold vase either
           side of him */
        parseOnce('e4rahu').then(({ scene: rs }) => {
          if (!alive) return;
          const r2 = rs.clone(true); r2.updateMatrixWorld(true);
          const bb = new THREE.Box3().setFromObject(r2); r2.scale.setScalar(0.15 / Math.max(1e-3, bb.max.y - bb.min.y));
          r2.updateMatrixWorld(true); bb.setFromObject(r2);
          r2.position.set(-0.185 - (bb.min.x + bb.max.x) / 2, 2.185 - bb.min.y, ZF + 0.07 - (bb.min.z + bb.max.z) / 2);
          r2.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; bronzeLift(o); } });
          R.add(r2);
        }).catch(err => { console.warn('e4rahu failed to load', err); if (ctx.loadFail) ctx.loadFail('e4rahu', err); });
        /* tier 1: the altar's incense, candles, a plate of bananas, a green coconut */
        lathe([[0, 0], [0.04, 0], [0.058, 0.04], [0.062, 0.06], [0.056, 0.064]], mBrass, 0, 1.965, ZF + 0.15, 20);
        for (let k = 0; k < 5; k++) { const s = cyl(0.0018, 0.0018, 0.2, M({ color: 0xc23a1c, roughness: 0.8 }), (k - 2) * 0.012, 2.1, ZF + 0.15, 5); s.rotation.z = (k - 2) * 0.05; }
        for (const x of [-0.38, 0.38]) {
          lathe([[0, 0], [0.025, 0], [0.008, 0.012], [0.007, 0.05], [0.016, 0.056]], mBrass, x, 1.965, ZF + 0.15, 14);
          room.candles.push(candle(x, 2.021, ZF + 0.15, 0.09));
        }
        lathe([[0, 0], [0.09, 0], [0.1, 0.012]], mSilver, -0.2, 1.965, ZF + 0.15, 22);
        const ban = M({ color: 0xd8c040, roughness: 0.6 });
        for (let k = 0; k < 5; k++) {
          const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, 0.05, 0), new THREE.Vector3(0.1, 0.03, 0));
          const b = mesh(new THREE.TubeGeometry(curve, 8, 0.012, 6), ban, -0.27, 1.985 + k * 0.004, ZF + 0.1 + k * 0.022); b.rotation.y = -0.3 + k * 0.05;
        }
        const coco = mesh(new THREE.SphereGeometry(0.06, 14, 10), M({ color: 0x6a9a3a, roughness: 0.55 }), 0.22, 2.025, ZF + 0.15); coco.scale.set(1, 1.1, 1);
        shake(coco, 0.8);
        /* the garlands: jasmine in a U from the tier's lip, a red tassel — (v24.31) each hung on its own pivot on the lip,
           the line through both its ends, so the chant swings it a little out from the shelf as one string (roomFrame,
           room.hangs) and both ends stay on the lip; the pair was one group turned about the room's origin, and swung 13 cm */
        const jasG = new THREE.SphereGeometry(0.008, 6, 5), jasM = M({ color: 0xf4f0e4, roughness: 0.7 });
        const rosG = new THREE.SphereGeometry(0.012, 6, 5), rosM = M({ color: 0xb4141c, roughness: 0.7 });
        for (const gx of [-0.16, 0.16]) {
          const pv = new THREE.Group(); pv.position.set(gx, 1.95, ZF + 0.265); pv.userData.dyn = true; R.add(pv);
          const jas = new THREE.InstancedMesh(jasG, jasM, 31), ros = new THREE.InstancedMesh(rosG, rosM, 7);
          let ji = 0, ri = 0;
          for (let k = 0; k <= 26; k++) { const u = k / 26; m4.makeTranslation((u - 0.5) * 0.16, -Math.sin(u * Math.PI) * 0.1, 0); jas.setMatrixAt(ji++, m4); }
          for (let k = 0; k < 7; k++) { m4.makeTranslation(0, 1.84 - k * 0.018 - 1.95, 0.001); (k < 4 ? jas : ros).setMatrixAt(k < 4 ? ji++ : ri++, m4); }
          for (let k = 0; k < 4; k++) { m4.makeTranslation((k - 1.5) * 0.008, 1.76 - (k % 2) * 0.01 - 1.95, 0.001); ros.setMatrixAt(ri++, m4); }
          jas.count = ji; ros.count = ri; pv.add(jas); pv.add(ros);
          room.hangs.push({ g: pv, ph: 1.1 + gx * 9, amp: 0.35, sway: false });
        }
        /* the ribbons on the shelf's ends: red, yellow, green; the fan's air takes them right */
        const ribC = [0xc81e24, 0xe8b020, 0x2a8a4a];
        for (const end of [-0.45, 0.45]) for (let k = 0; k < 3; k++) {
          const g = new THREE.PlaneGeometry(0.022, 0.3, 1, 6); g.translate(0, -0.15, 0);
          const rib = new THREE.Mesh(g, M({ color: ribC[k], roughness: 0.6, side: THREE.DoubleSide }));
          rib.position.set(end + (k - 1) * 0.024, 1.95, ZF + 0.262); R.add(rib);
          room.ribbons.push({ m: rib, ph: k * 1.7 + end * 3, base: new Float32Array(g.attributes.position.array) });
        }
        /* the altar's own smoke rises and goes with the fan's air, to the right: the control beside the table's */
        room.smoke.push(smokePath([[0, 2.08, ZF + 0.15], [0.01, 2.26, ZF + 0.15], [0.09, 2.42, ZF + 0.17], [0.26, 2.56, ZF + 0.2], [0.5, 2.68, ZF + 0.25], [0.78, 2.76, ZF + 0.32]], 24, 5.8, 0.32));
      }

      /* ---- the table's smoke, which does not: it rises, turns against the fan and goes down to the cloth (§4.4, §7.6) */
      {
        const I = RMC.INC, BW = RMC.BOWL, T = LOWT.top;
        room.smoke.push(smokePath([[I.x, T + 0.29, I.z], [I.x - 0.005, T + 0.45, I.z + 0.004], [I.x - 0.05, T + 0.58, I.z + 0.04], [BW.x + 0.13, T + 0.6, BW.z - 0.04],
                                   [BW.x + 0.03, T + 0.44, BW.z - 0.01], [BW.x, T + 0.24, BW.z], [BW.x, T + 0.17, BW.z]], 30, 5.2, 0.36));
        /* and after the storm, when every sign has settled (§4.6, ending A): the same stick's smoke rising straight and
           going with the fan like the altar's (smoke[2], off until roomCtl.smokeStraight) */
        room.smoke.push(smokePath([[I.x, T + 0.29, I.z], [I.x + 0.004, T + 0.47, I.z], [I.x + 0.02, T + 0.64, I.z + 0.01], [I.x + 0.08, T + 0.8, I.z + 0.03],
                                   [I.x + 0.2, T + 0.94, I.z + 0.06]], 26, 5.6, 0.34));
      }

      /* ---- the pendulum clock beside the altar: a teak case, a glass door, the dial at twenty to five, the pendulum
         (it stops at flash 3, §4.5) */
      {
        const xc = CLOCK.x, h = CLOCK.y1 - CLOCK.y0, yc = (CLOCK.y0 + CLOCK.y1) / 2, Z = z0;
        /* (v24.12) a case with a WINDOW: the pendulum hung inside a solid 10 cm box and was never seen, so "the clock has
           stopped" (flash 3) showed nothing in any shot. The case is a back 6 cm deep, and in front of it the dial's board,
           a bottom rail and two stiles, the pendulum swinging between them behind the glass; every front face stays at
           Z + 0.1, under the dial, the hands and the glass as before */
        bx(0.26, h, 0.06, mTeak, xc, yc, Z + 0.03);
        { const wTop = CLOCK.y1 - 0.26, wBot = CLOCK.y0 + 0.06;
          bx(0.26, CLOCK.y1 - wTop, 0.04, mTeak, xc, (CLOCK.y1 + wTop) / 2, Z + 0.08);      // the dial's board
          bx(0.26, wBot - CLOCK.y0, 0.04, mTeak, xc, (wBot + CLOCK.y0) / 2, Z + 0.08);      // the bottom rail
          for (const sd of [-1, 1]) bx(0.03, wTop - wBot, 0.04, mTeak, xc + sd * 0.115, (wTop + wBot) / 2, Z + 0.08); }   // the stiles
        const crest = new THREE.Shape(); crest.moveTo(-0.15, 0); crest.lineTo(0.15, 0); crest.lineTo(0.12, 0.05); crest.quadraticCurveTo(0, 0.13, -0.12, 0.05); crest.lineTo(-0.15, 0);
        mesh(new THREE.ExtrudeGeometry(crest, { depth: 0.11, bevelEnabled: false }), mTeakD, xc, CLOCK.y1, Z);
        bx(0.29, 0.03, 0.12, mTeakD, xc, CLOCK.y0 + 0.015, Z + 0.06);
        const dial = flat(0.17, 0.17, M({ map: tex(makeClockDial(THREE, cnv)), roughness: 0.5, transparent: true })); dial.position.set(xc, CLOCK.y1 - 0.13, Z + 0.101);
        const hm = M({ color: 0x1a1612, roughness: 0.5 });
        const hand = (len, wid) => { const g = new THREE.Group(); g.position.set(xc, CLOCK.y1 - 0.13, Z + 0.104); const b = new THREE.Mesh(new THREE.BoxGeometry(wid, len, 0.002), hm); b.position.y = len / 2 - 0.008; g.add(b); R.add(g); return g; };
        const hh = hand(0.045, 0.006), mh = hand(0.066, 0.004);
        hh.rotation.z = -((4 + 40 / 60) / 12) * Math.PI * 2; mh.rotation.z = -(40 / 60) * Math.PI * 2;
        room.hands = { hh, mh };
        const pend = new THREE.Group(); pend.position.set(xc, CLOCK.y1 - 0.25, Z + 0.07); R.add(pend);
        const rod = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.3, 0.004), mBrass); rod.position.y = -0.15; pend.add(rod);
        const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.008, 22), mBrass); bob.rotation.x = Math.PI / 2; bob.position.y = -0.31; pend.add(bob);
        room.pendulum = pend;
        const gl = flat(0.22, h - 0.06, mGlass); gl.position.set(xc, yc, Z + 0.103);
        bx(0.22, 0.012, 0.004, mBrass, xc, CLOCK.y1 - 0.22, Z + 0.105);
      }

      /* ---- the wall fan, high on the back wall left of the altar: an old Hatari-style head on its bracket, three pale
         blades and the blur they make, a red ribbon on the guard streaming in its own air — the air goes right (+x) */
      {
        const P0 = new THREE.Vector3(-1.75, 2.28, z0 + 0.26);
        bx(0.05, 0.05, 0.22, mWhiteP, P0.x, P0.y + 0.02, z0 + 0.11);
        cyl(0.05, 0.06, 0.06, mWhiteP, P0.x, P0.y - 0.04, z0 + 0.24, 14);
        const head = new THREE.Group(); head.position.copy(P0); R.add(head);
        head.lookAt(P0.x + 1, P0.y - 0.28, P0.z + 0.62);
        const mFanBody = M({ color: 0xd4d2c8, roughness: 0.45 });
        const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.16, 16), mFanBody); motor.rotation.x = Math.PI / 2; motor.position.z = -0.1; head.add(motor);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.006, 6, 40), mSilver); head.add(ring);
        const ring2 = ring.clone(); ring2.position.z = -0.04; ring2.scale.setScalar(0.96); head.add(ring2);
        for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, sp = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.2, 4), mSilver); sp.position.set(Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.004); sp.rotation.z = a - Math.PI / 2; head.add(sp); }
        const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.01, 16), M({ color: 0x2a4aa0, roughness: 0.4 })); badge.rotation.x = Math.PI / 2; badge.position.z = 0.012; head.add(badge);
        const blades = new THREE.Group(); blades.position.z = -0.02; head.add(blades);
        const mBlade = M({ color: 0xa8c8e0, roughness: 0.3, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
        for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.CircleGeometry(0.1, 10, -0.5, 1.0), mBlade); b.position.set(0, 0, 0); b.rotation.z = k * Math.PI * 2 / 3; b.scale.set(1.7, 1, 1); blades.add(b); }
        room.fanBlades = blades;
        const blur = new THREE.Mesh(new THREE.CircleGeometry(0.18, 32), B({ map: tGlow, color: 0xbcd4e4, transparent: true, opacity: 0.18, depthWrite: false })); blur.position.z = -0.018; head.add(blur);
        room.fanBlur = blur;
        const rg = new THREE.PlaneGeometry(0.016, 0.26, 1, 8); rg.translate(0, -0.13, 0); rg.rotateX(-Math.PI / 2);
        const rb = new THREE.Mesh(rg, M({ color: 0xd01820, roughness: 0.6, side: THREE.DoubleSide })); rb.position.set(0.17, 0.08, 0.01); head.add(rb);
        room.fanRibbon = { m: rb, base: new Float32Array(rg.attributes.position.array) };
        /* its flex down the wall to a socket, in a conduit as old houses here run them */
        bx(0.018, 2.28 - 1.2, 0.012, mConduit, -1.6, (2.28 + 1.2) / 2, z0 + 0.008);
        bx(0.07, 0.11, 0.02, mWhiteP, -1.6, 1.15, z0 + 0.01);
      }

      /* ---- the fluorescent tube on its batten over the space between them, and its painted light; the ceiling fan that
         does not turn; the switch by the curtained door and the conduit up to both */
      {
        const ty = H, tz = -0.62;
        bx(1.26, 0.045, 0.075, mWhiteP, 0, ty - 0.0225, tz);
        const tubeM = B({ color: 0xeafff4 }); room.tubeMat = tubeM;
        cyl(0.013, 0.013, 1.18, tubeM, 0, ty - 0.062, tz, 10).rotation.z = Math.PI / 2;
        for (const e of [-0.6, 0.6]) cyl(0.018, 0.018, 0.03, M({ color: 0x8a8a84, roughness: 0.5 }), e, ty - 0.062, tz, 8).rotation.z = Math.PI / 2;
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: 0xd8ffea, transparent: true, depthWrite: false, opacity: 0.42, blending: THREE.AdditiveBlending }));
        halo.scale.set(1.9, 0.42, 1); halo.position.set(0, ty - 0.07, tz); R.add(halo); room.tubeHalo = halo;
        const cg = flat(2.6, 1.4, B({ map: tGlow, color: 0xcff6e2, transparent: true, depthWrite: false, opacity: 0.3, blending: THREE.AdditiveBlending }));
        cg.rotation.x = Math.PI / 2; cg.position.set(0, ty - 0.004, tz); room.tubeCeil = cg;
        const fz = 0.55, mFan = M({ color: 0xd6c8b2, roughness: 0.55 });
        cyl(0.012, 0.012, 0.32, mWhiteP, 0, ty - 0.16, fz, 8);
        cyl(0.06, 0.06, 0.03, mWhiteP, 0, ty - 0.012, fz, 16);
        cyl(0.1, 0.085, 0.09, mFan, 0, ty - 0.36, fz, 18);
        for (let k = 0; k < 3; k++) {
          const a = k / 3 * Math.PI * 2 + 0.4, bl = bx(0.56, 0.008, 0.115, mFan, Math.cos(a) * 0.38, ty - 0.385, fz + Math.sin(a) * 0.38);
          bl.rotation.y = -a; bl.rotation.x = 0.1;
          bx(0.16, 0.01, 0.03, mSilver, Math.cos(a) * 0.12, ty - 0.38, fz + Math.sin(a) * 0.12).rotation.y = -a;
        }
        bx(0.08, 0.12, 0.022, mWhiteP, 1.5, 1.3, z0 + 0.011);
        for (const sx2 of [-0.016, 0.016]) bx(0.014, 0.024, 0.008, M({ color: 0x3a3a38, roughness: 0.5 }), 1.5 + sx2, 1.31, z0 + 0.025);
        bx(0.018, H - 1.36, 0.012, mConduit, 1.5, (H + 1.36) / 2, z0 + 0.008);
        bx(0.018, 0.012, Math.abs(tz - z0), mConduit, 1.5, H - 0.008, (tz + z0) / 2);
        bx(1.5 - 0.62, 0.012, 0.018, mConduit, (1.5 + 0.62) / 2, H - 0.008, tz);
      }

      /* ---- the glass cabinets of amulets on the side walls: teak carcass, a cupboard below, three glass shelves, red
         velvet boards of amulets behind them, and on the shelves takrut, bottles of oil, small wrapped bundles */
      const cabs = [];
      /* (v24.36) the carcass in teak with its grain (the reviewer: "a dark box with no grain, next to a bench that has grain"),
         and the glass shelves' green front edges */
      const tCab = tex(makePlanks(THREE, cnv, 4519, [70, 44, 25])), tCabD = tex(makePlanks(THREE, cnv, 4521, [46, 28, 16]));
      const mCab = M({ map: tCab, roughness: 0.68 }), mCabD = M({ map: tCabD, roughness: 0.72 });
      const mGlassEdge = M({ color: 0x86ae9c, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.6 });
      const cabinet = (side, zA, zB, seed) => {
        const xw = side < 0 ? x0 : x1, dep = 0.42, xc = xw - side * dep / 2, zl = zB - zA, zc = (zA + zB) / 2, Hc = 1.95;
        const G = new THREE.Group(); R.add(G); const C9 = new THREE.Group(); was.add(C9);      // (C9: its wood)
        bx(dep, 0.06, zl, mCabD, xc, 0.03, zc, C9);
        bx(dep, 0.04, zl, mCab, xc, Hc - 0.02, zc, C9);
        bx(dep + 0.03, 0.035, zl + 0.04, mCabD, xc - side * 0.015, Hc + 0.017, zc, C9);
        for (const zz of [zA, zB]) bx(dep, Hc, 0.03, mCab, xc, Hc / 2, zz + (zz === zA ? 0.015 : -0.015), C9);
        bx(0.03, 0.7, zl - 0.06, mCab, xc - side * (dep / 2 - 0.015), 0.38, zc, C9);                         // the cupboard's doors
        bx(0.006, 0.6, 0.004, mTeakD, xc - side * (dep / 2 - 0.0), 0.38, zc, C9);
        for (const zz of [zc - 0.06, zc + 0.06]) bx(0.02, 0.06, 0.012, mBrass, xc - side * (dep / 2 + 0.005), 0.45, zz, C9);
        /* (v24.36) the velvet from the cupboard's top to the carcass's (0.735-1.91): an independent reviewer saw the green
           wall in a band over the old board (0.75-1.86) and a line under it */
        const board = flat(zl - 0.03, 1.175, M({ map: tex(makeAmuletBoard(THREE, cnv, seed)), roughness: 0.85 }), G);
        board.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; board.position.set(xw - side * 0.02, 0.735 + 1.175 / 2, zc);
        for (const yy of [0.74, 1.14, 1.54]) {
          bx(dep - 0.06, 0.008, zl - 0.06, mGlass, xc + side * 0.01, yy, zc, G);
          bx(0.006, 0.0085, zl - 0.06, mGlassEdge, xc - side * 0.17, yy, zc, G);   // (v24.36) its front edge, green as thick glass is: the shelf a piece stands on is seen
        }
        bx(dep - 0.01, 0.02, zl - 0.04, mCabD, xc, 0.725, zc, C9);          // (v24.36) the cupboard's top under the lowest glass: the wall no longer shows through it
        const gf = flat(zl - 0.06, Hc - 0.8, mGlass, G); gf.rotation.y = board.rotation.y; gf.position.set(xc - side * (dep / 2 - 0.01), 0.72 + (Hc - 0.8) / 2, zc);
        bx(0.025, Hc - 0.8, 0.025, mTeak, xc - side * (dep / 2 - 0.012), 0.72 + (Hc - 0.8) / 2, zc, C9);
        cabs.push({ side, xw, xc, dep, zA, zB, zc, zl, G, board, seed });
        const body = hidBox(dep, Hc, zl, xc, Hc / 2, zc, R); solids.push(body);
      };
      cabinet(-1, -2.5, -1.15, 4511); cabinet(1, -1.6, -0.45, 4513);
      {
        const bottles = new THREE.InstancedMesh(new THREE.LatheGeometry([[0, 0], [0.016, 0], [0.017, 0.045], [0.008, 0.06], [0.007, 0.075], [0.009, 0.078]].map(q => new THREE.Vector2(q[0], q[1])), 10),
                                                M({ color: 0x9a5a18, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.86 }), 24);
        const tak = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 8), M({ color: 0xb88a4a, roughness: 0.3, metalness: 0.8 }), 40);
        const bun = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.035, 0.04), M({ color: 0xd8c08a, roughness: 0.9 }), 12);
        const r = rng(4521); let nb = 0, nt = 0, nu = 0; const q = new THREE.Quaternion(), e = new THREE.Euler(), s1 = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
        for (const cb of cabs) for (const yy of [0.748, 1.148, 1.548]) {
          let z = cb.zA + 0.07;
          while (z < cb.zB - 0.07) {
            const x = cb.xc + cb.side * 0.02 + (r() - 0.5) * 0.12, k = r();
            if (k < 0.34 && nb < 24) { m4.makeTranslation(x, yy, z); bottles.setMatrixAt(nb++, m4); z += 0.06; }
            else if (k < 0.82 && nt < 40) { e.set(0, r() * 0.6, Math.PI / 2); q.setFromEuler(e); m4.compose(v.set(x, yy + 0.006, z), q, s1); tak.setMatrixAt(nt++, m4); z += 0.03; }
            else if (nu < 12) { e.set(0, r(), 0); q.setFromEuler(e); m4.compose(v.set(x, yy + 0.018, z), q, s1); bun.setMatrixAt(nu++, m4); z += 0.08; }
            else z += 0.05;
          }
        }
        bottles.count = nb; tak.count = nt; bun.count = nu; R.add(bottles); R.add(tak); R.add(bun);
        shake(bottles, 0.5); shake(tak, 0.4); shake(bun, 0.3);   // (v24.24: the cabinets' glass and brass rattle with it)
        /* (v24.36, Chad, 2 Nov 2026: "in the ajahn samnak, the amulet display shelf can have real amulets instead of
           generated ones, but it should look more like the yin, barang, ghost based kind of amulets. But base the model
           generation off real yin amulets when you generate more models.") THE CABINETS' STOCK, MODELLED — each kind
           made from photographs of real pieces (docs/research/V24.36-YIN-STOCK.md: every name, its sources, its
           photographs; masters/v24.36/make.sh: the pictures, the Meshy jobs, the prep). On each glass shelf the figures
           stand facing the room (a Kuman Thong, a Phra Ngang Ta Daeng, a Nang Tani), dealt in turn, with a bottle of nam man phrai or a pair of Chad's takrut lying between
           them; on the velvet behind, a row of phrai tablets to a bay, clear of the figures in front. Near and far levels
           as the shop's stock (manyOf, stockLod — the room's frame asks too), each kind shaking with the room as the
           stand-ins did, near and far in one phase. A stand-in above goes only once its model has landed (v4.7): the
           bundles with the figures, the bottles with the oil, the brass tubes with the takrut, the board's painted
           amulets with the tablets */
        const YIN = { figs: ['e4kuman', 'e4ngang', 'e4tani'], oil: 'e4phraioil', tabs: ['e4phraitab', 'e4praicase', 'e4tanitab'], tak: 'e4takrutsm' };   // (v24.36, Chad: "Why so many rounded amulets?" — three shapes on the velvet: the brown oval, the black bell in its case, the green standing figure)
        const YH = { e4kuman: 0.085, e4ngang: 0.08, e4tani: 0.085, e4phraioil: 0.05, e4phraitab: 0.045, e4praicase: 0.045, e4tanitab: 0.055, e4takrutsm: 1.0 };   // (the takrut's file is 1 m, stood at s 0.07: the shop's KIND_H)
        const yr = rng(4529), SH3 = [0.748, 1.148, 1.548], slots = { fig: [], oil: [], tak: [], tab: [] };
        for (const cb of cabs) {
          const ry0 = -cb.side * Math.PI / 2, xs = cb.xc - cb.side * 0.03, xb = cb.xw - cb.side * 0.03;
          SH3.forEach((yy, si) => {
            /* (v24.36, the reviewer: "the same five pieces repeat in nearly the same order on every shelf") each shelf deals
               its own seeded order — a figure half the time, never the same kind twice running, a phial or a takrut between —
               each piece a little larger or smaller than the last (no two real pieces are one size), and nothing stands
               behind the doors' middle post */
            let z = cb.zA + 0.08, lastF = -1, lastW = '';
            const clearOfPost = (zz, w) => Math.abs(zz - cb.zc) > 0.045 + w / 2;
            while (z < cb.zB - 0.08) {
              const u = yr(); let what = lastW !== 'fig' && u < 0.55 ? 'fig' : u < 0.78 ? 'oil' : 'tak';
              if (what === lastW) what = what === 'oil' ? 'tak' : 'oil';      // (v24.37, the reviewer: "three identical bottles at even spacing") never one thing twice running
              if (what === 'fig') { if (z + 0.12 > cb.zB - 0.04) break;
                if (!clearOfPost(z + 0.05, 0.05)) { z += 0.04; continue; }
                let kf = Math.floor(yr() * YIN.figs.length); if (kf === lastF) kf = (kf + 1) % YIN.figs.length; lastF = kf;
                slots.fig.push({ c: cb, kind: kf, x: xs + (yr() - 0.5) * 0.05, y: yy, z: z + 0.05, ry: ry0 + (yr() - 0.5) * 0.4, s: 0.86 + yr() * 0.26 }); z += 0.095 + yr() * 0.06; }
              else if (what === 'oil') { if (!clearOfPost(z + 0.03, 0.03)) { z += 0.04; continue; }
                slots.oil.push({ c: cb, x: xs + (yr() - 0.5) * 0.08, y: yy, z: z + 0.03, ry: ry0 + (yr() - 0.5) * 0.5, s: 0.8 + yr() * 0.35 }); z += 0.05 + yr() * 0.045; }   // (its front to the room: Meshy's glass is opaque, its takrut and figure lie on the phial's face)
              else { if (!clearOfPost(z + 0.04, 0.08)) { z += 0.04; continue; }
                slots.tak.push({ c: cb, x: xs + (yr() - 0.5) * 0.06, y: yy + 0.0185, z: z + 0.04, ry: ry0 + (yr() - 0.5) * 0.7, rz: Math.PI / 2, s: 0.065 + yr() * 0.012 }); z += 0.08 + yr() * 0.03; }   // (one at a slant: a pair one behind the other read as stacked)
              lastW = what;
            }
            /* the bay's tablets in two rows, as pieces are pinned on a dealer's velvet, the lower row's foot over the figures'
               heads — (v24.37, the reviewer: "the same three amulets repeat in a perfect grid, in strict order, on every row",
               and "the gold seated figure looks like it is standing on a round medallion") each row dealt by the seeded stream
               (never one kind twice running, a gap where a piece has gone, each pinned a little off its neighbours' line), and
               the rows held low in their bay: a row high under the next shelf showed THROUGH that glass shelf, from the glass,
               at the feet of the figures standing on it */
            for (const [r2, yT] of (si < 2 ? [[0, yy + 0.11], [1, yy + 0.168]] : [[0, yy + 0.12], [1, yy + 0.205]]))
              { let lastK = -1;
                for (let zt = cb.zA + 0.07 + r2 * 0.05 + yr() * 0.03; zt < cb.zB - 0.06; zt += 0.085 + yr() * 0.035) {
                  if (Math.abs(zt - cb.zc) <= 0.035 || yr() < 0.14) continue;
                  let kk = Math.floor(yr() * YIN.tabs.length); if (kk === lastK) kk = (kk + 1 + Math.floor(yr() * 2)) % YIN.tabs.length; lastK = kk;
                  slots.tab.push({ c: cb, kind: kk, x: xb, y: yT + (yr() - 0.5) * 0.008, z: zt, ry: ry0 + (yr() - 0.5) * 0.06 }); } }
          });
        }
        /* (v24.36, the reviewer: "Nothing has a shelf lip, glass edge or contact shadow under it") a soft dark patch on the
           glass under each piece, painted (v9.3: a phone casts no shadows), one InstancedMesh a cabinet; it stays where the
           piece rests while the piece rattles */
        { const gs = new THREE.PlaneGeometry(1, 1); gs.rotateX(-Math.PI / 2);
          const msh = new THREE.MeshBasicMaterial({ map: tGlow, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false });
          const dq = new THREE.Quaternion(), de = new THREE.Euler(), dv = new THREE.Vector3(), ds = new THREE.Vector3(), dm = new THREE.Matrix4();
          for (const cb of cabs) {
            const all = [...slots.fig.map(sl => [sl, 0.06 * (sl.s || 1), 0.05 * (sl.s || 1)]), ...slots.oil.map(sl => [sl, 0.032 * (sl.s || 1), 0.032 * (sl.s || 1)]),
                         ...slots.tak.map(sl => [sl, 0.085, 0.03])].filter(([sl]) => sl.c === cb);
            if (!all.length) continue;
            const im = new THREE.InstancedMesh(gs, msh, all.length);
            all.forEach(([sl, w, d], i) => { de.set(0, sl.ry || 0, 0); dq.setFromEuler(de);
              dm.compose(dv.set(sl.x, sl.y - (sl.rz ? 0.0185 : 0) + 0.0015, sl.z), dq, ds.set(w, 1, d)); im.setMatrixAt(i, dm); });
            im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.userData.dyn = true; R.add(im);
          }
        }
        /* (v24.37, the reviewer: "the hanging amulets ... no hooks, pins or cords and no shadows, so they look like they
           hover") each tablet pinned to the velvet — a brass pin at its top — with its soft shadow on the velvet behind it,
           painted (v9.3), one InstancedMesh of each a cabinet */
        { const gv = new THREE.PlaneGeometry(1, 1), gp = new THREE.BoxGeometry(1, 1, 1);
          const msv = new THREE.MeshBasicMaterial({ map: tGlow, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false });
          const mpin = M({ color: 0xc8a050, roughness: 0.35, metalness: 0.8 });
          const pq = new THREE.Quaternion(), pe = new THREE.Euler(), pv = new THREE.Vector3(), ps = new THREE.Vector3(), pm = new THREE.Matrix4();
          for (const cb of cabs) {
            const mine = slots.tab.filter(sl => sl.c === cb); if (!mine.length) continue;
            const sh = new THREE.InstancedMesh(gv, msv, mine.length), pn = new THREE.InstancedMesh(gp, mpin, mine.length);
            mine.forEach((sl, i) => {
              const h = YH[YIN.tabs[sl.kind]];
              pe.set(0, sl.ry, 0); pq.setFromEuler(pe);
              pm.compose(pv.set(cb.xw - cb.side * 0.0222, sl.y + h * 0.5 - 0.006, sl.z + 0.003), pq, ps.set(0.052, h + 0.018, 1)); sh.setMatrixAt(i, pm);
              pm.compose(pv.set(sl.x + cb.side * 0.003, sl.y + h + 0.004, sl.z), pq, ps.set(0.005, 0.006, 0.005)); pn.setMatrixAt(i, pm);
            });
            for (const im of [sh, pn]) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.userData.dyn = true; R.add(im); }
          }
        }
        const stood = (amp, then) => (ims) => { const ph = 0.7 + room.shakers.length * 1.913; for (const im of ims) shake(im, amp, ph); then(); };
        for (const cb of cabs) {
          const mine = (list) => list.filter(sl => sl.c === cb);
          YIN.figs.forEach((key, ki) => manyOf(key, mine(slots.fig).filter(sl => sl.kind === ki), R, YH[key], stood(0.3, () => { bun.visible = false; })));
          manyOf(YIN.oil, mine(slots.oil), R, YH[YIN.oil], stood(0.5, () => { bottles.visible = false; }));
          manyOf(YIN.tak, mine(slots.tak), R, YH[YIN.tak], stood(0.4, () => { tak.visible = false; }));
          YIN.tabs.forEach((key, ti) => manyOf(key, mine(slots.tab).filter(sl => sl.kind === ti), R, YH[key], stood(0.12, () => {
            if (cb.plain) return; cb.plain = true;                          // (the first kind to hang takes the painted ones down)
            cb.board.material.map = tex(makeAmuletBoard(THREE, cnv, cb.seed, true)); cb.board.material.needsUpdate = true; })));
        }
      }

      /* ---- the yant cloths on the wall either side of the altar, and the gold shop's calendar */
      {
        const hang = (kind, x, y) => {
          /* (v24.24) hung on a pivot at its rod, so the chant can swing it out from the wall (roomFrame) */
          const pv = new THREE.Group(); pv.position.set(x, y + 0.245, z0 + 0.012); pv.userData.dyn = true; R.add(pv);
          const c2 = flat(0.36, 0.48, M({ map: tex(makeYantCloth(THREE, cnv, kind)), roughness: 0.9, side: THREE.DoubleSide }), pv); c2.position.set(0, -0.245, -0.004);
          room.hangs.push({ g: pv, ph: 0.4 + room.hangs.length * 2.3 });
          cyl(0.005, 0.005, 0.42, M({ color: 0x9a8a5a, roughness: 0.7 }), x, y + 0.245, z0 + 0.012, 6).rotation.z = Math.PI / 2;
          bx(0.002, 0.07, 0.002, M({ color: 0xd8d0b8, roughness: 0.8 }), x - 0.12, y + 0.28, z0 + 0.012).rotation.z = 0.8;
          bx(0.002, 0.07, 0.002, M({ color: 0xd8d0b8, roughness: 0.8 }), x + 0.12, y + 0.28, z0 + 0.012).rotation.z = -0.8;
        };
        hang('grid', -1.12, 1.62); hang('wheel', 1.22, 1.62);
        const cal = flat(0.36, 0.59, M({ map: tex(makeGoldCalendar(THREE, cnv)), roughness: 0.75 })); cal.position.set(-2.2, 1.5, z0 + 0.006);
      }

      /* ---- along the walls: the fridge by the door with a kettle on it; a bench under the left window; red plastic
         stools stacked in the corner; a bucket under the leak (it drips in the storm); the client's mat and the one the
         translator kneels on */
      {
        const F = { x: 1.62, z: 1.7 };
        const fr = bx(0.56, 0.86, 0.56, mCream, F.x, 0.43, F.z); solids.push(fr);
        bx(0.004, 0.8, 0.5, M({ color: 0x8a8678, roughness: 0.5 }), F.x - 0.282, 0.43, F.z - 0.0);
        bx(0.02, 0.22, 0.03, mSilver, F.x - 0.29, 0.6, F.z - 0.2);
        bx(0.2, 0.04, 0.004, mSilver, F.x - 0.283, 0.8, F.z + 0.1).rotation.y = Math.PI / 2;
        lathe([[0, 0], [0.075, 0], [0.085, 0.13], [0.07, 0.17], [0.04, 0.19], [0.04, 0.2]], mSilver, F.x + 0.06, 0.86, F.z - 0.02, 18);
        bx(0.012, 0.08, 0.012, mSilver, F.x - 0.04, 0.98, F.z - 0.02).rotation.z = 0.7;
        for (const ox of [-0.16, -0.08]) lathe([[0, 0], [0.026, 0], [0.03, 0.09], [0.031, 0.092]], mGlass, F.x + ox, 0.86, F.z + 0.12, 12);
        cyl(0.07, 0.07, 0.1, M({ color: 0xa81a1a, roughness: 0.35, metalness: 0.4 }), F.x + 0.12, 0.91, F.z + 0.15, 18);
        at9 = was;
        const bench = bx(0.36, 0.045, 1.2, M({ map: tex(makePlanks(THREE, cnv, 4531)), roughness: 0.62 }), x0 + 0.24, 0.42, 0.2); solids.push(bench);
        for (const [lx, lz] of [[x0 + 0.1, -0.35], [x0 + 0.38, -0.35], [x0 + 0.1, 0.75], [x0 + 0.38, 0.75]]) bx(0.04, 0.4, 0.04, mTeakD, lx, 0.2, lz);
        at9 = R;
        bx(0.3, 0.12, 0.22, M({ color: 0x3a5a7a, roughness: 0.9 }), x0 + 0.24, 0.5, 0.45).rotation.y = 0.2;
        const mRed = M({ color: 0xc41c1c, roughness: 0.48 });
        const stool = lathe([[0, 0], [0.17, 0], [0.165, 0.005], [0.145, 0.29], [0.155, 0.3], [0.15, 0.31], [0, 0.31]], mRed, -2.28, 0, 1.62, 22);
        for (let k = 1; k < 4; k++) lathe([[0, 0], [0.17, 0], [0.165, 0.005], [0.145, 0.29], [0.155, 0.3], [0.15, 0.31], [0, 0.31]], mRed, -2.28, k * 0.055, 1.62, 22);
        solids.push(hidBox(0.36, 0.5, 0.36, -2.28, 0.25, 1.62, R));
        const bk = lathe([[0, 0], [0.13, 0], [0.155, 0.3], [0.16, 0.31], [0.15, 0.31], [0.125, 0.012]], M({ color: 0x2a6ab4, roughness: 0.4, side: THREE.DoubleSide }), 2.22, 0, 1.58, 22);
        void bk;
        const wtr = new THREE.Mesh(new THREE.CircleGeometry(0.14, 22), M({ color: 0x4a5a6a, roughness: 0.04, metalness: 0.3 })); wtr.rotation.x = -Math.PI / 2; wtr.position.set(2.22, 0.18, 1.58); R.add(wtr);
        solids.push(hidBox(0.34, 0.4, 0.34, 2.22, 0.2, 1.58, R));
        const drip = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 5), M({ color: 0xbcd0e0, roughness: 0.05, transparent: true, opacity: 0.8 }));
        drip.position.set(2.22, H - 0.01, 1.58); drip.visible = false; R.add(drip); room.drip = drip;
        const rip = new THREE.Mesh(new THREE.RingGeometry(0.01, 0.014, 20), B({ color: 0xd8e4f0, transparent: true, opacity: 0, depthWrite: false })); rip.rotation.x = -Math.PI / 2; rip.position.set(2.22, 0.182, 1.58); R.add(rip); room.ripple = rip;
        const mat = flat(0.9, 1.3, M({ map: tMat, roughness: 0.9 })); mat.rotation.x = -Math.PI / 2; mat.position.set(CMAT.x, 0.004, CMAT.z); mat.receiveShadow = true;
        const mat2 = flat(0.72, 1.12, M({ map: tMat2, roughness: 0.9 })); mat2.rotation.set(-Math.PI / 2, 0, 0.12); mat2.position.set(-0.98, 0.004, -0.2); mat2.receiveShadow = true;
      }

      /* ---- the painted candlelight: a pool on the table, a wash on the wall behind him (where his shadow will be, §7.4) */
      {
        const pool = flat(1.1, 0.6, B({ map: tGlow, color: 0xffa250, transparent: true, depthWrite: false, opacity: 0.2, blending: THREE.AdditiveBlending }));
        pool.rotation.x = -Math.PI / 2; pool.position.set(0, LOWT.top + 0.002, -1.18); room.pools.push(pool);
        const wash = flat(2.4, 1.7, B({ map: tGlow, color: 0xff9a48, transparent: true, depthWrite: false, opacity: 0.1, blending: THREE.AdditiveBlending }));
        wash.position.set(0, 1.35, z0 + 0.01); room.wash = wash;
      }
      /* THE MODELLED ROOM: two lights worked out by themselves, the tube's (the day's picture) and the candles' (the night's); roomFrame says how much of each there is, at every moment of the storm */
      if (ctx.props && ctx.props.place) ctx.props.place(R, 'ph_sam', { back: 0.5, paints: { tabd: [0.92, 0.72, 0.42], tabb: [0.92, 0.72, 0.42], teaka: [0.60, 0.44, 0.34], teakb: [0.55, 0.48, 0.24], teakc: [0.52, 0.35, 0.24], teakd: [0.60, 0.44, 0.32], tile9: [1.85, 1.70, 1.60], dado: [1.35, 1.46, 1.56], mint: [0.58, 0.75, 0.70] }      /* (by his own pictures of 26 December, paint by paint: dark brown wood with an orange grain, never pink; his tiles nearly white, 2 Jan 2027: R360) */, light: ['ph_sama'], night: ['ph_saman'], top: 2.2, nightTop: 2.2, nightTint: [0.76, 1, 1.1], shade: 'ph_sams', env: 'ph_samenv', sun: [0, 1, 0], power: 0.0001, gain: 1, film: 1.25, lamp: 1, fog: false, who: 0.62, boxes: [[[x0, 0, z0], [x1, H, z1], [0, 1.3, 0.2]]], with: () => [was], then: (g, U) => { room.u9 = U; U.follow = roomHour9; } });
    }

    /* ITS HOUR, asked once his lamps stand for this picture (the engine's U.follow): the tube's light follows the chapter's own sky light, in its colour and its strength (the room, the power cut, the lightning, the hush: look.js), and flickers and dies with the tube; the candles' burns with the candles, and alone when the tube is out */
    const LEVEL9 = [[0.26, 3.0], [0.52, 1.0], [0.78, 1.25], [1.0, 1.28]], level9 = (h) => { let i = 0; while (i < 2 && LEVEL9[i + 1][0] < h) i++; const [a, u] = LEVEL9[i], [b, v] = LEVEL9[i + 1]; return u + (v - u) * Math.max(0, Math.min(1, (h - a) / (b - a))); };      // (how bright his own picture of the room is in each of them: the power cut, the hush, the tube, the lightning; read beside his)
    function roomHour9() {
      const U = room.u9, n = room.now9; if (!U || !n) return; let h = room.hemi9; if (!h || !h.parent) { let r = worldR; while (r.parent) r = r.parent; h = null; r.traverse(q => { if (q.isHemisphereLight && !h) h = q; }); room.hemi9 = h; } if (!h) return;
      /* (f: the tube's own flicker, in the tube's own light alone, which is green-white: the lightning's is blue, and with the tube dead the flash had been cut to a third) */ const { tk, ck, dark, t } = n, fl = kit && kit.flashNow ? kit.flashNow() : n.fl, lv = h.intensity / 0.325 * level9(h.intensity), C = h.color, f = (tk < 0.99 && h.intensity > 0.6 && C.g > C.b && fl < 0.01 ? 0.35 + 0.65 * tk : 1), g = fl * 0.9, flick = 0.94 + 0.06 * Math.sin(t * 21) * Math.sin(t * 8.1);
      const A9 = [C.r / 0.686 * lv * f + g * 0.66, C.g / 0.871 * lv * f + g * 0.78, C.b / 0.775 * lv * f + g], n9 = ck * (0.12 + 0.88 * dark) * flick, key = A9.map(v => v.toFixed(3)).join() + n9.toFixed(3);
      if (key !== room.key9) { room.key9 = key; U.hour({ amb: A9, sun: 0, night: n9 }); }
    }

    /* a candle: wax, wick, a flame (a sprite pivoting on the wick, leaned by the fan's air in the frame) and its glow */
    function candle(x, y, z, h) {
      const R = worldR;
      const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, h, 12), room._wax || (room._wax = M({ color: 0xf2eee2, roughness: 0.6, emissive: 0x3a240e, emissiveIntensity: 0.35 })));
      wax.position.set(x, y + h / 2, z); R.add(wax);
      const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: room._flameT || (room._flameT = tex(makeFlame(THREE, cnv))), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      fl.center.set(0.5, 0.06); fl.scale.set(0.024, 0.05, 1); fl.position.set(x, y + h + 0.004, z); R.add(fl);
      const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: room._glowT || (room._glowT = tex(makeGlow(THREE, cnv))), color: 0xffa456, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      gl.scale.set(0.3, 0.3, 1); gl.position.set(x, y + h + 0.025, z); R.add(gl);
      return { x, y: y + h, z, fl, gl, ph: Math.random() * 10 };
    }
    /* a smoke column: puffs carried along a path, growing and thinning, each on its own phase — ONE draw a column (a
       point each, sized in metres by the lens; a sprite a puff was fifty draws for two thin columns) */
    function smokePath(pts, n, secs, op) {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
      const puffT = room._puffT || (room._puffT = tex(makePuff(THREE, cnv)));
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('aA', new THREE.BufferAttribute(new Float32Array(n), 1));
      g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(n), 1));
      g.setAttribute('aR', new THREE.BufferAttribute(new Float32Array(n), 1));
      const mat = new THREE.ShaderMaterial({
        uniforms: { map: { value: puffT }, uScale: { value: 500 }, uColor: { value: new THREE.Color(0xd8d8d4) } },
        vertexShader: 'attribute float aA; attribute float aS; attribute float aR; varying float vA; varying float vR; uniform float uScale;\n' +
          'void main() { vA = aA; vR = aR; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aS * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'uniform sampler2D map; uniform vec3 uColor; varying float vA; varying float vR;\n' +
          'void main() { vec2 p = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + 0.5;\n' +
          '  vec4 t = texture2D(map, q); gl_FragColor = vec4(uColor * t.rgb, t.a * vA);\n#include <colorspace_fragment>\n}',
        transparent: true, depthWrite: false
      });
      mats.push(mat);
      const pp = new THREE.Points(g, mat); pp.frustumCulled = false; pp.userData.dyn = true; worldR.add(pp);
      const list = [];
      for (let i = 0; i < n; i++) list.push({ ph: i / n + Math.random() * 0.4 / n, rot: Math.random() * 6 });
      return { curve, list, secs, op, g, mat };
    }
    buildRoom();
    /* what moves in the room is never merged (the cup, the clock's pendulum and hands, the fan's blades and ribbons,
       the curtain, the cloth, the storm's planes, the drip) */
    for (const o of [room.cup, room.pendulum, room.hands.hh, room.hands.mh, room.fanBlades, room.fanRibbon.m, room.curtain, room.cloth,
                     room.drip, room.ripple, ...room.ribbons.map(r => r.m), ...room.views, ...room.rains, ...room.floorBands]) if (o) o.userData.dyn = true;
    if (room.was) mergeStatic(room.was, new Set([...walls, ...solids]));      // (v35.0: what the modelled room stands for, by itself, so that it can step aside whole)
    mergeStatic(worldR, new Set([...walls, ...solids]));

    /* ONE DRAW A MATERIAL (CP4): a room built of a few hundred small boxes and lathes asks the GPU for a few hundred
       draws, and a phone pays for each one. Every mesh that never moves is baked, by its own matrix, into one geometry
       per material it shares (the room's 31 materials), so the measured 250–380 draws a frame become a few dozen. The
       light, the maps and every vertex are the same; what moves (`userData.dyn`, or under a parent that does), what is
       a blocker (its box is read from the mesh), a skinned or instanced mesh and a mesh of several materials are left
       as they are. */
    function mergeStatic(root, skip) {
      root.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
      const byMat = new Map();
      root.traverse(o => {
        if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.visible || skip.has(o) || Array.isArray(o.material)) return;
        for (let q = o; q && q !== root; q = q.parent) if (q.userData.dyn) return;
        const g = o.geometry;
        if (!g.attributes.position || !g.attributes.normal || !g.attributes.uv) return;
        if (!byMat.has(o.material)) byMat.set(o.material, []);
        byMat.get(o.material).push(o);
      });
      const m = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
      let merged = 0, made = 0;
      for (const [mat, list] of byMat) {
        if (list.length < 2) continue;
        let nv = 0, ni = 0;
        for (const o of list) { const g = o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
        const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
        let vo = 0, io = 0, cast = false, recv = false;
        for (const o of list) {
          const g = o.geometry, pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
          m.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(m);
          for (let i = 0; i < pa.count; i++) {
            v.fromBufferAttribute(pa, i).applyMatrix4(m); P[(vo + i) * 3] = v.x; P[(vo + i) * 3 + 1] = v.y; P[(vo + i) * 3 + 2] = v.z;
            v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); N[(vo + i) * 3] = v.x; N[(vo + i) * 3 + 1] = v.y; N[(vo + i) * 3 + 2] = v.z;
            U[(vo + i) * 2] = ua.getX(i); U[(vo + i) * 2 + 1] = ua.getY(i);
          }
          if (g.index) for (let i = 0; i < g.index.count; i++) I[io++] = g.index.getX(i) + vo;
          else for (let i = 0; i < pa.count; i++) I[io++] = i + vo;
          vo += pa.count; cast = cast || o.castShadow; recv = recv || o.receiveShadow;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(U, 2)); geo.setIndex(new THREE.BufferAttribute(I, 1)); geo.computeBoundingSphere();
        const mm = new THREE.Mesh(geo, mat); mm.castShadow = cast; mm.receiveShadow = recv; mm.name = 'merged'; root.add(mm);
        for (const o of list) { o.parent.remove(o); o.geometry.dispose(); }
        merged += list.length; made++;
      }
      return { merged, made };
    }

    /* ============================================== WORLD C · THE COMPOUND (CP5, §4.1)
       One small dense place in the central plains' rice country, about 34 × 23 m on a low mound above the flooded
       paddies: the red-earth yard inside a concrete-post fence, the old teak house on stilts (left), the open waiting
       sala (centre), the master's newer concrete receiving room (right), the takhian tree with its dresses behind,
       cars under a rain tree, the compound's own spirit house by the gate; outside, the lane to the road on its dyke,
       sugar palms on the bunds to the horizon, concrete poles and sagging wires, a roadside shelter. Everything is
       built here in code (CSP-safe): the vegetation through the engine's own stand machinery with this chapter's kits
       (S46), the paddies as water that mirrors the generated storm sky. */
    const CMP = {
      FENCE: { x0: -16, x1: 14, z0: -13, z1: 8 },
      HOUSE: { x0: -13.4, x1: -8.6, z0: -10.9, z1: -4.3, floor: 2.5, eave: 5.1, ridge: 7.5, verX: -6.6 },
      SALA: { x0: -3, x1: 3, z0: -4, z1: 0, floor: 0.32 },
      ROOMX: { x0: 5.6, x1: 11.4, z0: -11.4, z1: -6.4, base: 0.5, top: 3.4 },
      TAKHIAN: { x: 2.4, z: -10.4 }, RAINTREE: { x: 10.6, z: -0.7 }, MANGO: { x: -9.2, z: 2.6 },   // (v24.19: the rain tree stood at z 2.2, inside the middle car)
      SPIRIT: { x: -5.4, z: 5.4 }, SHELTER: { x: 6.0, z: 15.4 }, PICKUP: { x: 2.0, z: 13.15 },
      BOARD: { x: 2.75, z: 0.75 }, WATER_Y: -0.32
    };
    const yard = { board: null, boardN: 14, water: null, waterMats: [], tvMat: null, standFan: null, stands: [], dresses: [], kitGeos: [], kitMats: [] };
    function buildCompound() {
      const C = worldC, LOWQ = LOW, stay = new Set(), hisOwn = (o) => { stay.add(o); return o; };      /* (1 Jan 2027: what stays as he gave it when the yard is laid in modelled whole, at the end of this function) */
      const m4 = new THREE.Matrix4();
      const mesh = (g, m, x, y, z, p = C) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !LOW; o.receiveShadow = true; p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = C) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      const cyl = (rt, rb, h, m, x, y, z, seg = 12, p = C) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);
      const lathe = (pts, m, x, y, z, seg = 18, p = C) => mesh(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), seg), m, x, y, z, p);
      const flat = (w, h, m, p = C) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.add(o); return o; };
      /* a sloped quad between four corners (roofs, banks): two triangles, UVs in metres along its two edges */
      const quad = (a, b, c, d, m, p = C, uvs = 1) => {
        const g = new THREE.BufferGeometry();
        const P = new Float32Array([...a, ...b, ...c, ...d]);
        const lu = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / uvs, lv = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / uvs;
        g.setAttribute('position', new THREE.BufferAttribute(P, 3));
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, lu, 0, lu, lv, 0, lv]), 2));
        g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
        const o = new THREE.Mesh(g, m); o.castShadow = !LOW; o.receiveShadow = true; p.add(o); return o;
      };

      /* ---- the sheets */
      const tEarth = tex(makeRedEarth(THREE, cnv)); tEarth.repeat.set(7, 5);
      const tLane = tex(makeRedEarth(THREE, cnv)); tLane.repeat.set(1.4, 2.4);
      const tGrass = tex(makeGrassT(THREE, cnv, 4641)); tGrass.repeat.set(30, 1.5);
      const tBank = tex(makeGrassT(THREE, cnv, 4643)); tBank.repeat.set(10, 1);
      const tAsph = tex(makeAsphalt(THREE, cnv)); tAsph.repeat.set(60, 1.2);
      const tTiles = tex(makeRoofTiles(THREE, cnv));
      const tZinc = tex(makeZinc(THREE, cnv, 4645)), tZincRed = tex(makeZinc(THREE, cnv, 4647, [150, 52, 40]));
      const tConc = tex(makeConcreteT(THREE, cnv, 4649)), tConcW = tex(makeConcreteT(THREE, cnv, 4651, '#d8dcd0'));
      const tBoards = tex(makeHouseBoards(THREE, cnv));
      const tGlowY = tex(makeGlow(THREE, cnv));
      const mEarthY = M({ map: tEarth, roughness: 0.95 });
      const mLane = M({ map: tLane, roughness: 0.95, side: THREE.DoubleSide });
      const mBank = M({ map: tBank, roughness: 1, side: THREE.DoubleSide });
      const mGrassD = M({ map: tGrass, roughness: 1, side: THREE.DoubleSide });
      const mAsph = M({ map: tAsph, roughness: 0.9 });
      const mLine = M({ color: 0xe8e6dc, roughness: 0.7 });
      const mYel = M({ color: 0xd8a830, roughness: 0.7 });
      const mTiles = M({ map: tTiles, roughness: 0.85, side: THREE.DoubleSide });
      const mZinc = M({ map: tZinc, roughness: 0.55, metalness: 0.35, side: THREE.DoubleSide });
      const mZincR = M({ map: tZincRed, roughness: 0.6, metalness: 0.25, side: THREE.DoubleSide });
      const mConc = M({ map: tConc, roughness: 0.92 });
      const mConcW = M({ map: tConcW, roughness: 0.9 });
      const mBoards = M({ map: tBoards, roughness: 0.85 });
      const mTeakY = M({ color: 0x5a3a24, roughness: 0.75 });
      const mTeakO = M({ color: 0x6e5440, roughness: 0.85, side: THREE.DoubleSide });   // weathered, grey-brown
      const mWhite = M({ color: 0xece8de, roughness: 0.7 });
      const mGreenP = M({ color: 0x2e5a44, roughness: 0.55 });
      const mDark = M({ color: 0x141210, roughness: 0.9 });
      const mSteel = M({ color: 0x8a9096, roughness: 0.35, metalness: 0.8 });
      const mRust = M({ color: 0x6a4630, roughness: 0.8, metalness: 0.3 });
      const mGlassD = M({ color: 0x1a2028, roughness: 0.08, metalness: 0.4 });
      const mWire = M({ color: 0x1a1a1a, roughness: 0.6 });

      /* ---- THE PADDIES: water to the horizon, mirroring the storm sky (the same panorama, reflected), the rice in rows
         on it, a fresnel to the grey of the water when you look down into it */
      const tRice = tex(makeRiceRows(THREE, cnv));
      const RICE = yard.rice = [[-126, 26.7, 101, 38.2], [-126, -16.6, -25.6, 15.3], [23.6, -16.6, 101, 15.3]];      // (v35.0: x0, z0, x1, z1: where rice stands in rows, buildVegetation: its picture on the water is left out there, near by)
      const waterMat = (pud) => new THREE.ShaderMaterial({
        uniforms: { uSky: { value: null }, uHas: { value: 0 }, uTheta: { value: DOME_THETA }, uTint: { value: new THREE.Color(pud ? 0x2a1812 : 0x3a4246) },
                    uSkyK: { value: new THREE.Color(1, 1, 1) }, uTime: { value: 0 }, uRice: { value: tRice }, uRiceK: { value: 0.85 }, uFlash: { value: 0 },
                    uRiceOn: { value: 1 }, uRows: { value: RICE.map(f => new THREE.Vector4(...f)) }, uRowsOn: { value: 0 },
                    fogColor: { value: new THREE.Color() }, fogDensity: { value: 0 }, fogNear: { value: 1 }, fogFar: { value: 2 } },
        defines: pud ? { PUD: '' } : {},
        vertexShader: 'varying vec3 vW; varying vec2 vUv;\n#include <fog_pars_vertex>\nvoid main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
        fragmentShader: [
          'uniform sampler2D uSky; uniform float uHas; uniform float uTheta; uniform vec3 uTint; uniform vec3 uSkyK; uniform float uTime;',
          'uniform sampler2D uRice; uniform float uRiceK; uniform float uFlash; uniform float uRiceOn; uniform vec4 uRows[3]; uniform float uRowsOn; varying vec3 vW; varying vec2 vUv;',
          '#include <fog_pars_fragment>',
          'void main() {',
          '  vec3 v = normalize(vW - cameraPosition);',
          '  vec2 q = vW.xz;',
          '  float n1 = sin(q.x * 2.3 + uTime * 1.1) * sin(q.y * 1.9 - uTime * 0.9) + 0.5 * sin(q.x * 5.1 - q.y * 4.3 + uTime * 2.0);',
          '  vec3 n = normalize(vec3(n1 * 0.012, 1.0, n1 * 0.01));',
          '  vec3 r = reflect(v, n); r.y = abs(r.y);',
          '  float u = atan(r.z, -r.x) / 6.2831853; u = fract(u);',
          '  float th = acos(clamp(r.y, -1.0, 1.0));',
          '  vec3 sky = uHas > 0.5 ? texture2D(uSky, vec2(u, clamp(th / uTheta, 0.0, 0.999))).rgb : uTint * 1.6;',
          '  float f = 0.18 + 0.82 * pow(1.0 - clamp(-v.y, 0.0, 1.0), 5.0);',
          '  vec3 col = mix(uTint, sky * uSkyK, f);',
          '#ifndef PUD',
          '  vec4 rice = texture2D(uRice, vW.xz / 3.2);',
          '  float far = smoothstep(18.0, 90.0, length(vW.xz - cameraPosition.xz));',
          '  if (uRowsOn > 0.5) for (int i = 0; i < 3; i++) { vec4 f9 = uRows[i]; if (vW.x > f9.x && vW.x < f9.z && vW.z > f9.y && vW.z < f9.w) rice.a *= 0.12 + 0.88 * far; }',
          '  col = mix(col, rice.rgb * uRiceK, rice.a * uRiceOn * mix(0.75, 0.55, far));',
          '#endif',
          '  col *= 1.0 + uFlash * 1.6;',
          '#ifdef PUD',
          '  float rr = length(vUv - 0.5) * 2.0;',            // a rut's water has no edge: it thins into the mud
          '  gl_FragColor = vec4(col, 0.92 * (1.0 - smoothstep(0.5, 1.0, rr)));',
          '#else',
          '  gl_FragColor = vec4(col, 1.0);',
          '#endif',
          '#include <fog_fragment>',
          '#include <colorspace_fragment>',
          '}'].join('\n'),
        fog: true, toneMapped: false, transparent: !!pud, depthWrite: !pud
      });
      const water = waterMat(false), puddle = waterMat(true);
      mats.push(water, puddle); yard.waterMats.push(water, puddle);
      { const wg = new THREE.CircleGeometry(136, 64); wg.rotateX(-Math.PI / 2);
        const w = new THREE.Mesh(wg, water); w.position.set(0, CMP.WATER_Y, 6); w.receiveShadow = false; w.userData.dyn = true; C.add(w); yard.water = w; }
      /* the horizon's tree lines: a band just inside the water's edge, riding with nothing (the paddies are where they are) */
      { const tl = tex(makeTreeLine(THREE, cnv)); tl.repeat.set(7, 1);
        const g = new THREE.CylinderGeometry(132, 132, 7, 96, 1, true);
        const band = new THREE.Mesh(g, B({ map: tl, transparent: true, alphaTest: 0.35, side: THREE.BackSide, fog: false, toneMapped: false, color: 0x9aa4a8, depthWrite: false }));
        band.position.set(0, CMP.WATER_Y + 3.2, 6); band.renderOrder = -850; band.userData.dyn = true; C.add(band); yard.treeline = band; }

      /* ---- the mound the compound stands on, its banks into the water, the lane, the road on its dyke */
      const F = CMP.FENCE, M0 = { x0: F.x0 - 2.2, x1: F.x1 + 2.2, z0: F.z0 - 2.2, z1: F.z1 + 1.4 };
      { const g = flat(M0.x1 - M0.x0, M0.z1 - M0.z0, mEarthY); g.rotation.x = -Math.PI / 2; g.position.set((M0.x0 + M0.x1) / 2, 0, (M0.z0 + M0.z1) / 2); g.receiveShadow = true; }
      const W = CMP.WATER_Y - 0.08, BK = 2.4;
      quad([M0.x0, 0, M0.z0], [M0.x1, 0, M0.z0], [M0.x1 + BK, W, M0.z0 - BK], [M0.x0 - BK, W, M0.z0 - BK], mBank);
      quad([M0.x0 - BK, W, M0.z1 + BK], [M0.x0, 0, M0.z1], [M0.x0, 0, M0.z0], [M0.x0 - BK, W, M0.z0 - BK], mBank);
      quad([M0.x1, 0, M0.z0], [M0.x1, 0, M0.z1], [M0.x1 + BK, W, M0.z1 + BK], [M0.x1 + BK, W, M0.z0 - BK], mBank);
      quad([M0.x0, 0, M0.z1], [M0.x0 - BK, W, M0.z1 + BK], [-3.6 - BK, W, M0.z1 + BK], [-3.6, 0, M0.z1], mBank);
      quad([3.6, 0, M0.z1], [3.6 + BK, W, M0.z1 + BK], [M0.x1 + BK, W, M0.z1 + BK], [M0.x1, 0, M0.z1], mBank);
      /* the lane: flat to 13.5, then up onto the road's dyke */
      const ROADY = 0.8, RZ0 = 17.6, RZ1 = 24.4;
      { const L = flat(7.2, 13.5 - M0.z1, mLane); L.rotation.x = -Math.PI / 2; L.position.set(0, 0.003, (M0.z1 + 13.5) / 2); L.receiveShadow = true; }
      quad([-3.6, 0, 13.5], [3.6, 0, 13.5], [3.6, ROADY, RZ0], [-3.6, ROADY, RZ0], mLane);
      quad([-3.6, 0, M0.z1], [-3.6, 0, 13.5], [-3.6 - 1.6, W, 13.5], [-3.6 - BK, W, M0.z1 + BK], mBank);
      quad([3.6, 0, 13.5], [3.6, 0, M0.z1], [3.6 + BK, W, M0.z1 + BK], [3.6 + 1.6, W, 13.5], mBank);
      quad([-3.6, ROADY, RZ0], [-3.6, 0, 13.5], [-5.2, W, 13.5], [-5.2, W, RZ0 - 1.6], mBank);
      quad([3.6, 0, 13.5], [3.6, ROADY, RZ0], [5.2, W, RZ0 - 1.6], [5.2, W, 13.5], mBank);
      /* the road on its dyke, x −150…150 */
      const RL = 300;
      { const top = flat(RL, RZ1 - RZ0, mAsph); top.rotation.x = -Math.PI / 2; top.position.set(0, ROADY, (RZ0 + RZ1) / 2); top.receiveShadow = true;
        tAsph.repeat.set(RL / 5, (RZ1 - RZ0) / 5); }
      quad([-RL / 2, ROADY, RZ0], [-RL / 2, W, RZ0 - 1.9], [RL / 2, W, RZ0 - 1.9], [RL / 2, ROADY, RZ0], mGrassD);
      quad([RL / 2, ROADY, RZ1], [RL / 2, W, RZ1 + 1.9], [-RL / 2, W, RZ1 + 1.9], [-RL / 2, ROADY, RZ1], mGrassD);
      for (const zz of [RZ0 + 0.35, RZ1 - 0.35]) { const l = flat(RL, 0.12, mLine); l.rotation.x = -Math.PI / 2; l.position.set(0, ROADY + 0.004, zz); }
      for (let x = -RL / 2; x < RL / 2; x += 6) { const l = flat(3.0, 0.1, mYel); l.rotation.x = -Math.PI / 2; l.position.set(x + 1.5, ROADY + 0.004, (RZ0 + RZ1) / 2); }
      /* the bunds between the paddies: a grid of low grassy dykes, the compound and the road left clear */
      { const r = rng(4661), bund = (x0, z0, x1, z1) => { (yard.bunds = yard.bunds || []).push([x0, z0, x1, z1]); const L = Math.hypot(x1 - x0, z1 - z0), b = hisOwn(bx(L, 0.36, 0.7, mGrassD, (x0 + x1) / 2, CMP.WATER_Y + 0.1, (z0 + z1) / 2)); b.rotation.y = -Math.atan2(z1 - z0, x1 - x0); b.castShadow = false; };
        for (const zz of [-32, -55, -80, 40, 62, 86]) bund(-120, zz + (r() - 0.5) * 3, 120, zz + (r() - 0.5) * 3);
        for (const zz of [-18.5]) bund(-60, zz, 60, zz);
        for (const xx of [-24, -48, -74, -100, 22, 46, 70, 96]) { bund(xx, -110, xx + (r() - 0.5) * 4, -17); bund(xx + (r() - 0.5) * 3, 27, xx + (r() - 0.5) * 3, 110); }
        tGrass.repeat.set(1, 1); }

      /* ---- THE OLD HOUSE ON STILTS (left): sixteen posts, the floor at 2.5 m, silvered teak walls, a steep tiled gable,
         the open veranda (chan) toward the yard and its stair; underneath, where the family lives in the day */
      const H = CMP.HOUSE;
      { const xs = [-13.25, -11.65, -10.05, -8.75], zs = [-10.75, -8.55, -6.45, -4.45];
        for (const x of xs) for (const z of zs) { const p = bx(0.22, H.floor, 0.22, mTeakO, x, H.floor / 2, z); solids.push(p); }
        for (const x of [-7.6, -6.7]) for (const z of [-6.45, -4.45]) { const p = bx(0.2, H.floor, 0.2, mTeakO, x, H.floor / 2, z); solids.push(p); }
        /* the floor and its joists */
        bx(H.x1 - H.x0 + 0.4, 0.14, H.z1 - H.z0 + 0.4, mTeakY, (H.x0 + H.x1) / 2, H.floor + 0.07, (H.z0 + H.z1) / 2);
        for (const z of zs) bx(H.verX - H.x0 + 0.5, 0.2, 0.16, mTeakO, (H.x0 + H.verX) / 2 + 0.1, H.floor - 0.1, z);
        for (let x = H.x0; x <= H.x1; x += 0.6) bx(0.08, 0.12, H.z1 - H.z0, mTeakO, x, H.floor - 0.26, (H.z0 + H.z1) / 2);
        /* the veranda's deck, its rail, the stair down to the yard */
        bx(H.verX - H.x1, 0.12, 2.6, mTeakY, (H.x1 + H.verX) / 2, H.floor + 0.06, -5.45);
        for (let x = H.x1 + 0.2; x <= H.verX; x += 0.42) bx(0.05, 0.8, 0.05, mTeakO, x, H.floor + 0.5, -4.18);
        bx(H.verX - H.x1, 0.06, 0.08, mTeakO, (H.x1 + H.verX) / 2, H.floor + 0.92, -4.18);
        for (let z = -6.65; z <= -4.2; z += 0.42) bx(0.05, 0.8, 0.05, mTeakO, H.verX - 0.03, H.floor + 0.5, z);
        const SN = 9, SR = H.floor / SN;
        for (let k = 0; k < SN; k++) bx(0.32, 0.04, 1.0, mTeakY, H.verX + 0.25 + k * 0.28, H.floor - (k + 1) * SR + 0.02, -6.0);
        for (const zz of [-6.52, -5.48]) { const st = bx(Math.hypot(2.6, H.floor), 0.16, 0.06, mTeakO, H.verX + 1.3, H.floor / 2, zz); st.rotation.z = -Math.atan2(H.floor, 2.6); }
        solids.push(hidBox(2.8, 1.4, 1.2, H.verX + 1.3, 0.7, -6.0, C));
        /* the walls: boards standing on end, two windows with their shutters open, a door onto the veranda */
        const wy = H.floor + 0.14, wh = H.eave - wy, wxs = H.x1 - H.x0, wzs = H.z1 - H.z0;
        const wall = (len, x, z, ry, holes, notch) => {
          const s = new THREE.Shape(); s.moveTo(-len / 2, 0);
          if (notch) { s.lineTo(notch[0], 0); s.lineTo(notch[0], notch[1]); s.lineTo(notch[2], notch[1]); s.lineTo(notch[2], 0); }
          s.lineTo(len / 2, 0); s.lineTo(len / 2, wh); s.lineTo(-len / 2, wh); s.lineTo(-len / 2, 0);
          for (const h of holes) { const p = new THREE.Path(); p.moveTo(h[0], h[1]); p.lineTo(h[2], h[1]); p.lineTo(h[2], h[3]); p.lineTo(h[0], h[3]); p.lineTo(h[0], h[1]); s.holes.push(p); }
          const g = new THREE.ShapeGeometry(s); tBoards.repeat.set(1, 1);
          const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.2, uv.getY(i) / 2.4);
          const m = mesh(g, mBoards, x, wy, z); m.rotation.y = ry; m.material = mBoards; return m;
        };
        wall(wzs, H.x0, (H.z0 + H.z1) / 2, -Math.PI / 2, [[-1.6, 0.9, -0.6, 2.0], [0.8, 0.9, 1.8, 2.0]]);
        wall(wzs, H.x1, (H.z0 + H.z1) / 2, Math.PI / 2, [[0.8, 0.9, 1.8, 2.0]], [-2.6, 2.0, -1.7]);   // the door onto the veranda, a window
        wall(wxs, (H.x0 + H.x1) / 2, H.z1, 0, [[-1.6, 0.9, -0.6, 2.0], [0.6, 0.9, 1.6, 2.0]]);
        wall(wxs, (H.x0 + H.x1) / 2, H.z0, Math.PI, []);
        /* behind each hole, the house's dark inside; the open shutters folded back on the boards */
        const inside = (x, y, z, w, h, ry) => { const o = flat(w, h, mDark); o.position.set(x, y, z); o.rotation.y = ry; };
        const zcH = (H.z0 + H.z1) / 2;
        inside(-12.1, wy + 1.45, H.z1 - 0.12, 1.0, 1.1, 0); inside(-9.9, wy + 1.45, H.z1 - 0.12, 1.0, 1.1, 0);
        inside(H.x1 - 0.12, wy + 1.0, zcH + 2.15, 0.9, 2.0, Math.PI / 2); inside(H.x1 - 0.12, wy + 1.45, zcH - 1.3, 1.0, 1.1, Math.PI / 2);
        for (const [x, side] of [[-12.6, -1], [-11.6, 1], [-10.4, -1], [-9.4, 1]]) { const sh = bx(0.5, 1.1, 0.04, mTeakY, x + side * 0.27, wy + 1.45, H.z1 + 0.03); sh.rotation.y = side * 0.2; }
        { const dl = bx(0.9, 2.0, 0.05, mTeakY, H.x1 + 0.47, wy + 1.0, zcH + 2.6 + 0.04); dl.rotation.y = 0.12; }   // the door, open onto the veranda
        /* the roof: a steep gable of old tiles, ridge along z, the gable ends boarded, dark bargeboards */
        const ox = 0.7, oz = 0.5, xc = (H.x0 + H.x1) / 2;
        tTiles.repeat.set(1, 1);
        const rf = (x0r, x1r) => quad([x0r, H.eave - 0.25, H.z1 + oz], [xc, H.ridge, H.z1 + oz], [xc, H.ridge, H.z0 - oz], [x0r, H.eave - 0.25, H.z0 - oz], mTiles, C, 1.6);
        rf(H.x0 - ox, xc); quad([xc, H.ridge, H.z1 + oz], [H.x1 + ox, H.eave - 0.25, H.z1 + oz], [H.x1 + ox, H.eave - 0.25, H.z0 - oz], [xc, H.ridge, H.z0 - oz], mTiles, C, 1.6);
        for (const zg of [H.z1, H.z0]) {
          const tri = new THREE.Shape(); tri.moveTo(H.x0, 0); tri.lineTo(H.x1, 0); tri.lineTo(xc, H.ridge - H.eave); tri.lineTo(H.x0, 0);
          const g = new THREE.ShapeGeometry(tri); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.2, uv.getY(i) / 2.4);
          const m = mesh(g, mBoards, zg === H.z0 ? 2 * xc : 0, H.eave, zg);
          if (zg === H.z0) m.rotation.y = Math.PI;                                     // (the back gable faces back: its x is mirrored about the ridge)
        }
        for (const zg of [H.z1 + oz + 0.02, H.z0 - oz - 0.02]) for (const s2 of [-1, 1]) {
          const L = Math.hypot(xc - (s2 < 0 ? H.x0 - ox : H.x1 + ox), H.ridge - (H.eave - 0.25));
          const b = bx(L + 0.2, 0.22, 0.05, mTeakY, (xc + (s2 < 0 ? H.x0 - ox : H.x1 + ox)) / 2, (H.ridge + H.eave - 0.25) / 2, zg);
          b.rotation.z = -s2 * Math.atan2(H.ridge - H.eave + 0.25, xc - (H.x0 - ox));
        }
        bx(0.2, 0.16, H.z1 - H.z0 + 2 * oz + 0.1, mRust, xc, H.ridge + 0.06, (H.z0 + H.z1) / 2);
        /* under the house: a bamboo bench, a hammock, water jars, a motorbike, an old fridge, the TV (heard), sacks of
           rice, chillies drying on a mat; the laundry on a line along the back, over no path */
        const mBamboo = M({ color: 0xb89a5a, roughness: 0.7 });
        bx(1.9, 0.06, 0.95, mBamboo, -11.0, 0.46, -7.6); for (const [lx, lz] of [[-11.9, -7.2], [-10.1, -7.2], [-11.9, -8.0], [-10.1, -8.0]]) bx(0.07, 0.44, 0.07, mBamboo, lx, 0.22, lz);
        for (let k = 0; k < 12; k++) bx(1.9, 0.012, 0.012, M({ color: 0x8a7240, roughness: 0.8 }), -11.0, 0.495, -7.98 + k * 0.07);
        solids.push(hidBox(1.9, 0.6, 0.95, -11.0, 0.3, -7.6, C));
        { const hg = new THREE.PlaneGeometry(0.8, 1.9, 4, 16); hg.rotateX(-Math.PI / 2); const P = hg.attributes.position;
          for (let i = 0; i < P.count; i++) { const zz = P.getZ(i) / 0.95, xx = P.getX(i) / 0.4; P.setY(i, -0.48 * (1 - zz * zz) + 0.1 * xx * xx); }
          hg.computeVertexNormals();
          const hm = new THREE.Mesh(hg, M({ map: tex(makeDressCloth(THREE, cnv, 4671, '#2a5a8a', 'rgba(230,200,80,0.8)')), roughness: 0.9, side: THREE.DoubleSide }));
          hm.position.set(-10.05, 1.55, -9.65); C.add(hisOwn(hm));
          for (const zz of [-8.7, -10.6]) { const rp = hisOwn(cyl(0.008, 0.008, 0.2, M({ color: 0xd8c8a0, roughness: 0.8 }), -10.05, 1.6, zz, 4)); rp.rotation.x = Math.PI / 2; } }
        /* THE TAKHIAN'S DRESSES (v24.5, L5-8: the hotspot says "The dresses on the tree" and both lines speak of them — the
           tree stood bare; yard.dresses was declared and never filled). The folk custom for the female spirit believed to
           live in a takhian (plan §4.1), shown respectfully and never explained: three coloured cloths wound round the trunk,
           women's dresses hung on it on the yard's side, a small offering shelf at its foot — no figure. The tree stands at
           the height plantTrees deals it from its stand's seed (27) and spot (0): 19 m × (0.88 + 0.30·rnd), turned 0.4 */
        { const TX = CMP.TAKHIAN.x, TZ = CMP.TAKHIAN.z, TRY = 0.4;
          const dealt = (i, salt) => { const v = Math.sin((i + 1) * 12.9898 + 27 * 78.233 + salt * 43.758) * 43758.5453; return v - Math.floor(v); };
          const TH = 19 * (0.88 + dealt(0, 1) * 0.30);
          /* (v24.19) THE TRUNK IS WHICHEVER LANDED — the generated takhian (assets/e4takhian.glb: a buttressed bole whose
             roots spread ~1.6 m at the ground and round into a 0.8 m trunk by 1.8 m) or, if that file never lands, the
             code-built broadleaf the stand falls back to. The cloths, the dresses and their nails are fitted to IT: once the
             stand's kit lands (yard.dressTakhian, called from buildVegetation), its trunk is sliced where it stands — the
             same dealing plantTrees gives spot 0 of seed 27: TH tall, turned TRY, its small lean — every 10 cm from 1.3 m
             to 3.0 m, into a perimeter's centre and the bark's radius in 24 directions, and every ring and hem follows the
             bark in its own direction. The cloths moved up from 0.95 m to 1.42 m: below that the trunk is buttress fins, and
             a cloth is wound round the bole above them; the dresses moved up with them. */
          const TM = new THREE.Matrix4().compose(new THREE.Vector3(TX, 0, TZ),
            new THREE.Quaternion().setFromEuler(new THREE.Euler((dealt(0, 4) - 0.5) * 0.06, TRY, (dealt(0, 5) - 0.5) * 0.06)), new THREE.Vector3(TH, TH, TH));
          const NA = 24, Y0 = 1.3, DY = 0.1, NY = 17, DA = 2 * Math.PI / NA;
          const sliceTrunk = (parts) => {
            const tri = [], W = new THREE.Matrix4(), v = new THREE.Vector3(), prof = [];
            for (const pt of parts) {
              W.multiplyMatrices(TM, pt.m);
              const pos = pt.geo.attributes.position, ix = pt.geo.index, P = new Float32Array(pos.count * 3);
              for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(W); P[3 * i] = v.x; P[3 * i + 1] = v.y; P[3 * i + 2] = v.z; }
              const n = ix ? ix.count : pos.count;
              for (let t = 0; t < n; t += 3) {
                const a = 3 * (ix ? ix.getX(t) : t), b = 3 * (ix ? ix.getX(t + 1) : t + 1), c = 3 * (ix ? ix.getX(t + 2) : t + 2);
                if (Math.max(P[a + 1], P[b + 1], P[c + 1]) < Y0 - 0.05 || Math.min(P[a + 1], P[b + 1], P[c + 1]) > Y0 + DY * NY + 0.05) continue;
                tri.push(P[a], P[a + 1], P[a + 2], P[b], P[b + 1], P[b + 2], P[c], P[c + 1], P[c + 2]);
              }
            }
            for (let j = 0; j <= NY; j++) {
              const y = Y0 + j * DY, seg = [];
              for (let t = 0; t < tri.length; t += 9) {
                const q = [];
                for (let e = 0; e < 3; e++) { const A = t + 3 * e, B = t + 3 * ((e + 1) % 3), da = tri[A + 1] - y, db = tri[B + 1] - y;
                  if ((da < 0) !== (db < 0)) { const u = da / (da - db); q.push(tri[A] + u * (tri[B] - tri[A]), tri[A + 2] + u * (tri[B + 2] - tri[A + 2])); } }
                if (q.length === 4) seg.push(q);
              }
              let sx = 0, sz = 0, sw = 0;
              for (const q of seg) { const L = Math.hypot(q[2] - q[0], q[3] - q[1]); sx += (q[0] + q[2]) / 2 * L; sz += (q[1] + q[3]) / 2 * L; sw += L; }
              const cx = sw ? sx / sw : TX, cz = sw ? sz / sw : TZ, r = new Array(NA).fill(0);
              for (const q of seg) for (let e = 0; e < 4; e += 2) {
                const d = Math.hypot(q[e] - cx, q[e + 1] - cz); if (d > 2.5) continue;
                const k = Math.floor((Math.atan2(q[e] - cx, q[e + 1] - cz) / (2 * Math.PI) + 1) * NA) % NA; r[k] = Math.max(r[k], d);
              }
              /* a direction no cut reached takes the nearest that did, either side */
              const got = r.filter(x => x > 0);
              for (let k = 0; k < NA; k++) if (!(r[k] > 0)) { let a = 0, b = 0; for (let s = 1; s < NA && !(a && b); s++) { if (!a && r[(k + s) % NA] > 0) a = r[(k + s) % NA]; if (!b && r[(k - s + NA) % NA] > 0) b = r[(k - s + NA) % NA]; }
                r[k] = got.length ? ((a || b) + (b || a)) / 2 : 0.4; }
              prof.push({ cx, cz, r });
            }
            return prof;
          };
          /* the bark at a height and a direction (th: from +z toward +x), and the bole's centre at that height */
          const barkAt = (prof, y, th) => {
            const f = Math.min(NY, Math.max(0, (y - Y0) / DY)), j0 = Math.min(NY - 1, Math.floor(f)), fj = f - j0;
            const u = ((th / DA - 0.5) % NA + NA) % NA, k0 = Math.floor(u), fk = u - k0, k1 = (k0 + 1) % NA;
            const ring = (p) => p.r[k0] * (1 - fk) + p.r[k1] * fk, A = prof[j0], B = prof[j0 + 1];
            return { r: ring(A) * (1 - fj) + ring(B) * fj, cx: A.cx * (1 - fj) + B.cx * fj, cz: A.cz * (1 - fj) + B.cz * fj };
          };
          yard.dressTakhian = (parts) => {
            if (!alive || !parts || yard.dressed) return;
            yard.dressed = true;
            const prof = sliceTrunk(parts);
            /* the three cloths, each a band round the bark, 2.5 cm proud of it in every direction */
            [[0xb81e24, 1.42], [0xe8b020, 1.54], [0x2e8a3e, 1.66]].forEach(([col, y0]) => {
              const y1 = y0 + 0.115, P = [], U = [], I = [];
              for (let k = 0; k <= NA; k++) for (const [y, vv] of [[y0, 0], [y1, 1]]) { const th = (k + 0.5) * DA, s = barkAt(prof, y, th);
                P.push(s.cx + (s.r + 0.025) * Math.sin(th), y, s.cz + (s.r + 0.025) * Math.cos(th)); U.push(k / NA, vv); }
              for (let k = 0; k < NA; k++) { const q = 2 * k; I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
              const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
              const b = new THREE.Mesh(g, M({ color: col, roughness: 0.85, side: THREE.DoubleSide })); b.castShadow = false; C.add(b);
            });
            /* the dresses: cloth hung from a nail, the shoulders against the bark, the hem standing a little off it */
            const dress = (th0, top, len, seed, a, b2) => {
              const cols = 8, rows = 12, P = [], U = [], I = [];
              for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
                const v = j / rows, u = i / cols * 2 - 1;
                const hw = 0.15 + 0.11 * v - 0.035 * Math.exp(-(((v - 0.32) / 0.12) ** 2));
                const y = top - v * len - (j === 0 ? 0.05 * Math.cos(u * Math.PI / 2) : 0);
                const th = th0 + u * hw / (barkAt(prof, y, th0).r + 0.03 + 0.05 * v), s = barkAt(prof, y, th), R = s.r + 0.03 + 0.05 * v;
                P.push(s.cx + R * Math.sin(th), y, s.cz + R * Math.cos(th)); U.push(i / cols, 1 - v);
              }
              for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const q = j * (cols + 1) + i; I.push(q, q + cols + 1, q + 1, q + 1, q + cols + 1, q + cols + 2); }
              const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
              const m = new THREE.Mesh(g, M({ map: tex(makeDressCloth(THREE, cnv, seed, a, b2)), roughness: 0.9, side: THREE.DoubleSide })); m.receiveShadow = true; C.add(m); yard.dresses.push(m);
              const s = barkAt(prof, top, th0), Rn = s.r + 0.012; bx(0.012, 0.012, 0.03, M({ color: 0x2a2420, roughness: 0.6 }), s.cx + Rn * Math.sin(th0), top + 0.01, s.cz + Rn * Math.cos(th0));   // its nail
            };
            dress(-0.62, 2.70, 0.86, 4811, '#c8285a', 'rgba(250,220,120,0.85)');    // pink, with gold flowers
            dress(-0.02, 2.76, 0.92, 4813, '#e8d24a', 'rgba(200,60,40,0.8)');     // yellow
            dress(0.58, 2.68, 0.84, 4815, '#3a6ab8', 'rgba(240,240,250,0.85)');     // blue, white flowers
            dress(1.18, 2.72, 0.88, 4817, '#7a2a8a', 'rgba(250,190,210,0.8)');     // purple
          };
          /* (v24.19) the yard's three trees are solid: the player walked through every trunk (no blocker since v23.6) —
             each a column round the bole's root, sized from the trees as planted (the takhian's buttress 0.9 m round at 1 m) */
          solids.push(hidBox(1.7, 2.6, 1.7, TX, 1.3, TZ, C), hidBox(1.6, 2.6, 1.6, CMP.RAINTREE.x, 1.3, CMP.RAINTREE.z, C), hidBox(0.8, 2.4, 0.8, CMP.MANGO.x, 1.2, CMP.MANGO.z, C));
          /* the small offering shelf at its foot, on the yard's side: a red cloth, flowers, a glass of red drink, a pot of
             incense with three sticks, a jasmine garland — 1.95 m out, clear of the buttress fins in that direction (they
             reach 1.4–1.8 m at the ground) */
          const SX = TX + 0.05, SZ = TZ + 1.95, mW = M({ color: 0x7a5232, roughness: 0.8 });
          const nSh = C.children.length; bx(0.52, 0.035, 0.34, mW, SX, 0.56, SZ); for (const [dx, dz] of [[-0.23, -0.14], [0.23, -0.14], [-0.23, 0.14], [0.23, 0.14]]) bx(0.035, 0.54, 0.035, mW, SX + dx, 0.27, SZ + dz);
          bx(0.5, 0.004, 0.36, M({ color: 0xa8141c, roughness: 0.9 }), SX, 0.58, SZ);
          cyl(0.03, 0.025, 0.12, M({ color: 0xd8d0c0, roughness: 0.4 }), SX - 0.15, 0.64, SZ - 0.04, 12);
          for (let k = 0; k < 5; k++) mesh(new THREE.SphereGeometry(0.028, 10, 8), M({ color: k % 2 ? 0xf0a020 : 0xe86818, roughness: 0.8 }), SX - 0.15 + Math.cos(k * 1.26) * 0.03, 0.73 + (k % 2) * 0.02, SZ - 0.04 + Math.sin(k * 1.26) * 0.03);
          cyl(0.026, 0.022, 0.09, M({ color: 0xc81e28, roughness: 0.15, transparent: true, opacity: 0.85 }), SX + 0.02, 0.623, SZ + 0.05, 12);
          cyl(0.05, 0.045, 0.07, M({ color: 0x8a6a3a, roughness: 0.7 }), SX + 0.16, 0.613, SZ - 0.02, 14);
          for (let k = 0; k < 3; k++) { const st = cyl(0.0025, 0.0025, 0.2, M({ color: 0xa83a28, roughness: 0.7 }), SX + 0.14 + k * 0.02, 0.74, SZ - 0.02, 4); st.rotation.z = (k - 1) * 0.08; }
          const gar = mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 18), M({ color: 0xf4f0e2, roughness: 0.7 }), SX + 0.02, 0.585, SZ + 0.12); gar.rotation.x = Math.PI / 2; C.children.slice(nSh).forEach(hisOwn);
          solids.push(hidBox(0.56, 0.9, 0.4, SX, 0.45, SZ, C)); }
        const mJar = M({ color: 0x4a2a18, roughness: 0.25, metalness: 0.05 });
        for (const [jx, jz, s3] of [[-13.0, -5.0, 1], [-12.4, -4.7, 0.85], [-6.2, -9.6, 0.9]]) {
          const j = lathe([[0, 0], [0.22, 0], [0.34, 0.25], [0.36, 0.42], [0.3, 0.6], [0.2, 0.68], [0.21, 0.72]], mJar, jx, 0, jz, 20); j.scale.setScalar(s3);
          cyl(0.24 * s3, 0.24 * s3, 0.02, mSteel, jx, 0.73 * s3, jz, 18); solids.push(hidBox(0.7 * s3, 0.8, 0.7 * s3, jx, 0.4, jz, C));
        }
        /* (v24.20) the motorbike is a real model — a red-and-black underbone with its front basket, the country's workhorse,
           generated from a checked reference picture (masters/v24.20/make.sh), 1.92 m, its front at +z as the drawn one's
           was; the drawn one stands in only if the file never lands (hidden from the first frame, out of the merge) */
        { const mb = buildMotorbike(-12.2, -9.9, 0.4); mb.visible = false; mb.userData.dyn = true;
          parseOnce('e4moto').then(({ scene: ms }) => {
            if (!alive) return;
            const m = ms.clone(true); m.position.set(-12.2, 0, -9.9); m.rotation.y = 0.4;
            m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; bronzeLift(o, 2); carSharp(o); } });
            worldC.add(m);
          }).catch(err => { mb.visible = true; console.warn('e4moto failed to load', err); if (ctx.loadFail) ctx.loadFail('e4moto', err); }); }
        const fr = bx(0.62, 1.5, 0.62, M({ color: 0xd4ccb4, roughness: 0.4 }), -13.0, 0.75, -10.4); solids.push(fr);
        bx(0.6, 0.004, 0.02, M({ color: 0x8a8678, roughness: 0.5 }), -13.0, 1.05, -10.08);
        bx(0.9, 0.55, 0.45, mTeakY, -8.95, 0.27, -10.45); solids.push(hidBox(0.9, 0.6, 0.45, -8.95, 0.3, -10.45, C));
        bx(0.62, 0.42, 0.36, mDark, -8.95, 0.78, -10.45);
        const tvM = B({ color: 0x5a7aa0 }); yard.tvMat = tvM;
        { const scr = hisOwn(flat(0.52, 0.32, tvM)); scr.position.set(-8.95, 0.79, -10.265); }
        for (let k = 0; k < 3; k++) { const sk = mesh(new THREE.CapsuleGeometry(0.2, 0.3, 4, 8), M({ color: 0xe8e2d0, roughness: 0.95 }), -6.95, 0.22 + (k === 2 ? 0.36 : 0), -10.2 + k * 0.42 - (k === 2 ? 0.63 : 0)); sk.rotation.z = Math.PI / 2; sk.scale.set(1, 1, 0.8); }
        { const cm = hisOwn(flat(1.6, 1.0, M({ map: tex(makeChilliMat(THREE, cnv)), roughness: 0.9 }))); cm.rotation.set(-Math.PI / 2, 0, 0.1); cm.position.set(-7.0, 0.012, -1.6); }
        /* the laundry line, between the two back posts and a pole, over the back of the plot where nobody walks */
        { const ly = 2.05, lz = -11.9, x0l = -13.6, x1l = -8.4;
          cyl(0.04, 0.05, 2.1, mTeakO, x0l, 1.05, lz); cyl(0.04, 0.05, 2.1, mTeakO, x1l, 1.05, lz);
          hisOwn(bx(x1l - x0l, 0.008, 0.008, M({ color: 0x3a3a3a, roughness: 0.6 }), (x0l + x1l) / 2, ly, lz));
          const cl = [['#d8d4c8', 0.55, 0.7], ['#b4282c', 0.5, 0.9], ['#2a6a9a', 0.62, 0.55], ['#e8c040', 0.48, 0.62], ['#5a8a4a', 0.9, 0.75], ['#ece8e0', 0.5, 0.5]];
          let px = x0l + 0.5;
          cl.forEach(([col, w, h], k) => { const pc = hisOwn(flat(w, h, M({ color: new THREE.Color(col), roughness: 0.9, side: THREE.DoubleSide }))); pc.position.set(px + w / 2, ly - h / 2, lz); pc.rotation.y = (k % 2 ? 0.05 : -0.04); px += w + 0.18; });
        }
      }

      /* ---- THE WAITING SALA (centre): a raised concrete floor and its steps, six white posts, a hipped roof of red
         zinc, two benches toward the master's door, a water dispenser, a standing fan (the queue's whiteboard went at v24.19) */
      const SL = CMP.SALA;
      { const sxc = (SL.x0 + SL.x1) / 2, szc = (SL.z0 + SL.z1) / 2;
        const fl = bx(SL.x1 - SL.x0, SL.floor, SL.z1 - SL.z0, mConcW, sxc, SL.floor / 2, szc);
        for (const [k, sy] of [[0, 0.22], [1, 0.11]]) bx(2.2, sy, 0.3, mConcW, sxc, sy / 2, SL.z1 + 0.15 + k * 0.3);
        for (const x of [SL.x0 + 0.15, sxc, SL.x1 - 0.15]) for (const z of [SL.z0 + 0.15, SL.z1 - 0.15]) { const p = bx(0.18, 2.6, 0.18, mWhite, x, SL.floor + 1.3, z); solids.push(p); }
        bx(SL.x1 - SL.x0 + 0.2, 0.16, 0.12, mWhite, sxc, SL.floor + 2.6, SL.z0 + 0.15); bx(SL.x1 - SL.x0 + 0.2, 0.16, 0.12, mWhite, sxc, SL.floor + 2.6, SL.z1 - 0.15);
        bx(0.12, 0.16, SL.z1 - SL.z0, mWhite, SL.x0 + 0.15, SL.floor + 2.6, szc); bx(0.12, 0.16, SL.z1 - SL.z0, mWhite, SL.x1 - 0.15, SL.floor + 2.6, szc);
        const ey = SL.floor + 2.68, ry = ey + 1.1, ex0 = SL.x0 - 0.6, ex1 = SL.x1 + 0.6, ez0 = SL.z0 - 0.6, ez1 = SL.z1 + 0.6, rx0 = sxc - 1.6, rx1 = sxc + 1.6;
        tZincRed.repeat.set(1, 1);
        quad([ex0, ey, ez1], [ex1, ey, ez1], [rx1, ry, szc], [rx0, ry, szc], mZincR, C, 1.2);
        quad([ex1, ey, ez0], [ex0, ey, ez0], [rx0, ry, szc], [rx1, ry, szc], mZincR, C, 1.2);
        quad([ex0, ey, ez0], [ex0, ey, ez1], [rx0, ry, szc], [rx0, ry, szc], mZincR, C, 1.2);
        quad([ex1, ey, ez1], [ex1, ey, ez0], [rx1, ry, szc], [rx1, ry, szc], mZincR, C, 1.2);
        /* the roof's underside, seen from the benches: a dark plane under each slope */
        quad([rx0, ry - 0.03, szc], [rx1, ry - 0.03, szc], [ex1, ey - 0.03, ez1], [ex0, ey - 0.03, ez1], mTeakO, C, 1.2);
        quad([rx1, ry - 0.03, szc], [rx0, ry - 0.03, szc], [ex0, ey - 0.03, ez0], [ex1, ey - 0.03, ez0], mTeakO, C, 1.2);
        for (const zz of [ez0, ez1]) bx(ex1 - ex0, 0.14, 0.03, mWhite, sxc, ey - 0.05, zz);
        for (const xx of [ex0, ex1]) bx(0.03, 0.14, ez1 - ez0, mWhite, xx, ey - 0.05, szc);
        cyl(0.012, 0.012, 0.5, mWhite, sxc, ey + 0.55, szc, 6); cyl(0.08, 0.08, 0.08, mWhite, sxc, ey + 0.28, szc, 14);
        for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2, bl = bx(0.55, 0.008, 0.11, mWhite, sxc + Math.cos(a) * 0.36, ey + 0.25, szc + Math.sin(a) * 0.36); bl.rotation.y = -a; }
        /* the benches, along z, the waiting facing +x (the master's door) */
        for (const bxp of [-1.6, 0.4]) {
          bx(0.42, 0.05, 2.6, mTeakY, bxp, SL.floor + 0.42, szc - 0.2);
          for (const bz of [szc - 1.35, szc + 0.95]) { bx(0.06, 0.4, 0.06, mTeakY, bxp - 0.16, SL.floor + 0.2, bz); bx(0.06, 0.4, 0.06, mTeakY, bxp + 0.16, SL.floor + 0.2, bz); }
          solids.push(hidBox(0.42, 0.5, 2.6, bxp, SL.floor + 0.25, szc - 0.2, C));
        }
        /* the water dispenser and its cups, the standing fan */
        bx(0.32, 0.95, 0.32, mWhite, SL.x0 + 0.4, SL.floor + 0.475, SL.z0 + 0.4);
        hisOwn(lathe([[0, 0], [0.13, 0], [0.135, 0.3], [0.08, 0.38], [0.04, 0.4], [0.04, 0.43]], M({ color: 0x5aa0d8, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.75 }), SL.x0 + 0.4, SL.floor + 0.95, SL.z0 + 0.4, 18));
        hisOwn(cyl(0.032, 0.026, 0.3, mWhite, SL.x0 + 0.62, SL.floor + 0.8, SL.z0 + 0.4, 10));
        solids.push(hidBox(0.4, 1.4, 0.4, SL.x0 + 0.45, 0.7, SL.z0 + 0.4, C));
        { const fx = SL.x1 - 0.55, fz = SL.z0 + 0.55;
          hisOwn(cyl(0.2, 0.22, 0.04, M({ color: 0x3a4a6a, roughness: 0.5 }), fx, SL.floor + 0.02, fz, 18));
          hisOwn(cyl(0.016, 0.016, 1.15, mSteel, fx, SL.floor + 0.6, fz, 8));
          const head = new THREE.Group(); head.position.set(fx, SL.floor + 1.22, fz); C.add(head); head.userData.dyn = true;
          const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.14, 12), M({ color: 0x3a4a6a, roughness: 0.5 })); mot.rotation.x = Math.PI / 2; mot.position.z = -0.08; head.add(mot);
          head.add(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.006, 6, 32), mSteel));
          const blades = new THREE.Group(); head.add(blades);
          for (let k = 0; k < 3; k++) { const b2 = new THREE.Mesh(new THREE.CircleGeometry(0.09, 8, -0.5, 1.0), M({ color: 0x8ab0d0, roughness: 0.3, transparent: true, opacity: 0.85, side: THREE.DoubleSide })); b2.rotation.z = k * Math.PI * 2 / 3; b2.scale.set(1.8, 1, 1); blades.add(b2); }
          yard.standFan = { head, blades, base: -0.8 };
          solids.push(hidBox(0.44, 1.4, 0.44, fx, 0.7, fz, C)); }
        /* (v24.19) the queue's whiteboard is gone (Chad: "there is no need for queue number board, remove that" — since v24.9
           there has been no queue to number); yard.board stays null, so boardSet() draws nothing. Pa Noi keeps the spot she
           stood at beside it (CMP.BOARD), and her blocker (v24.5, L5-14: no person was a blocker, so walking into her put the
           lens inside her) */
        { const B0 = CMP.BOARD;
          solids.push(hidBox(0.5, 1.4, 0.5, B0.x + 0.62, 0.7, B0.z + 0.42, C)); }
        void fl;
      }

      /* ---- THE MASTER'S RECEIVING ROOM, outside (right): a newer concrete room on a plinth, pale paint, a low zinc
         roof, louvred windows, the open door at the top of three steps under a small awning, a jar of water by them to
         wash the feet. (Its inside is World R.) */
      const RX0 = CMP.ROOMX;
      const nShell = C.children.length;                   // (v24.26: where the room's own parts begin — the shell, below)
      { const xc = (RX0.x0 + RX0.x1) / 2, zc = (RX0.z0 + RX0.z1) / 2, w = RX0.x1 - RX0.x0, d = RX0.z1 - RX0.z0;
        bx(w + 0.1, RX0.base, d + 0.1, mConc, xc, RX0.base / 2, zc);
        const mRoomW = M({ map: tex(makeConcreteT(THREE, cnv, 4681, '#bcd6c8')), roughness: 0.9 });
        const body = bx(w, RX0.top - RX0.base, d, mRoomW, xc, (RX0.top + RX0.base) / 2, zc); walls.push(hidBox(w + 0.2, 3, d + 0.2, xc, 1.5, zc, C)); void body;
        const DX = 7.9, dw = 0.9, dh = 2.05;
        { const o = hisOwn(flat(dw, dh, mDark)); o.position.set(DX, RX0.base + dh / 2, RX0.z1 + 0.012); }
        { const gl = hisOwn(flat(dw * 0.9, dh * 0.6, B({ map: tGlowY, color: 0x9ad8b8, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }))); gl.position.set(DX, RX0.base + dh * 0.62, RX0.z1 + 0.016); }
        bx(0.07, dh + 0.07, 0.06, mTeakY, DX - dw / 2 - 0.035, RX0.base + (dh + 0.07) / 2, RX0.z1 + 0.03);
        bx(0.07, dh + 0.07, 0.06, mTeakY, DX + dw / 2 + 0.035, RX0.base + (dh + 0.07) / 2, RX0.z1 + 0.03);
        bx(dw + 0.14, 0.07, 0.06, mTeakY, DX, RX0.base + dh + 0.035, RX0.z1 + 0.03);
        /* the doorway dressed as a Thai room's is: a printed cotton curtain on a rod, a pelmet across the top and the two
           panels hitched to the jambs, so the dark between them is a room and not a hole (CP8, by photograph: from the
           steps the bare doorway was a black slab with a mark floating in it). The room's own print. */
        { const tC = tex(makeCurtainPrint(THREE, cnv)); tC.repeat.set(1.0, 2.2);
          const mC = M({ map: tC, roughness: 0.92, side: THREE.DoubleSide }), zc2 = RX0.z1 + 0.045;
          const wave = (w2, h2, n, a) => { const g = new THREE.PlaneGeometry(w2, h2, 14, 1), ps = g.attributes.position;
            for (let i = 0; i < ps.count; i++) { const u = (ps.getX(i) + w2 / 2) / w2; ps.setZ(i, a * Math.sin(u * Math.PI * 2 * n)); }
            ps.needsUpdate = true; g.computeVertexNormals(); return g; };
          hisOwn(mesh(wave(dw + 0.04, 0.3, 6, 0.012), mC, DX, RX0.base + dh - 0.15, zc2 + 0.006));
          for (const s2 of [-1, 1]) hisOwn(mesh(wave(0.24, dh - 0.36, 2.5, 0.016), mC, DX + s2 * (dw / 2 - 0.12), RX0.base + (dh - 0.3) / 2 + 0.02, zc2));
          hisOwn(cyl(0.009, 0.009, dw + 0.12, mSteel, DX, RX0.base + dh - 0.01, zc2 + 0.012, 8)).rotation.z = Math.PI / 2; }
        for (let k = 0; k < 3; k++) bx(1.5, RX0.base * (3 - k) / 3, 0.3, mConc, DX, RX0.base * (3 - k) / 6, RX0.z1 + 0.15 + k * 0.3);
        solids.push(hidBox(1.5, 0.5, 0.9, DX, 0.25, RX0.z1 + 0.45, C));
        quad([DX - 1.0, 2.95, RX0.z1], [DX + 1.0, 2.95, RX0.z1], [DX + 1.0, 2.7, RX0.z1 + 1.1], [DX - 1.0, 2.7, RX0.z1 + 1.1], mZinc, C, 1.2);
        for (const s2 of [-1, 1]) { const br = bx(0.04, 0.04, 1.0, mSteel, DX + s2 * 0.85, 2.72, RX0.z1 + 0.5); br.rotation.x = -0.3; }
        const jar = lathe([[0, 0], [0.2, 0], [0.3, 0.22], [0.31, 0.38], [0.24, 0.52], [0.25, 0.55]], M({ color: 0x5a3a24, roughness: 0.3 }), DX + 1.25, 0, RX0.z1 + 0.5, 18); void jar;
        cyl(0.27, 0.27, 0.01, M({ color: 0x5a6a72, roughness: 0.05, metalness: 0.4 }), DX + 1.25, 0.5, RX0.z1 + 0.5, 18);
        solids.push(hidBox(0.6, 0.6, 0.6, DX + 1.25, 0.3, RX0.z1 + 0.5, C));
        /* (v24.19) two pairs of sandals left at the foot of the steps, as everyone going in leaves them — black rubber
           flip-flops and brown plastic slides, generated (a GPT Image reference on white, then Meshy's image-to-3D) */
        for (const [key, x, z, ry] of [['e4sandalsa', DX - 0.42, RX0.z1 + 1.2, 0.25], ['e4sandalsb', DX + 0.4, RX0.z1 + 1.16, -0.35]])
          parseOnce(key).then(({ scene: ss }) => {
            if (!alive) return;
            const s3 = ss.clone(true); s3.position.set(x, 0.002, z); s3.rotation.y = ry;
            s3.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
            C.add(s3);
          }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
        /* windows: dark louvres in green frames, a sill under each */
        const tLouv = (() => { const [c2, x2] = sized(cnv, 64, 128); x2.fillStyle = '#20262c'; x2.fillRect(0, 0, 64, 128); for (let y = 0; y < 128; y += 14) { x2.fillStyle = '#7a8a94'; x2.fillRect(0, y, 64, 3); x2.fillStyle = '#3a444c'; x2.fillRect(0, y + 3, 64, 5); } return tex(done(THREE, c2, true)); })();
        const mLouv = M({ map: tLouv, roughness: 0.3, metalness: 0.2 });
        const win = (x, z, ry, wd) => {
          const g = flat(wd, 1.2, mLouv); g.position.set(x, RX0.base + 1.55, z); g.rotation.y = ry;
          const fr2 = (fw, fh, dx2, dy2) => { const b = bx(fw, fh, 0.05, mGreenP, 0, 0, 0); b.position.set(x + Math.cos(ry) * dx2 + Math.sin(ry) * 0.025, RX0.base + 1.55 + dy2, z - Math.sin(ry) * dx2 + Math.cos(ry) * 0.025); b.rotation.y = ry; };
          fr2(wd + 0.1, 0.06, 0, 0.62); fr2(wd + 0.1, 0.06, 0, -0.62); fr2(0.06, 1.3, -wd / 2, 0); fr2(0.06, 1.3, wd / 2, 0); fr2(0.05, 1.2, 0, 0);
          const sl = bx(wd + 0.2, 0.05, 0.12, mConc, 0, 0, 0); sl.position.set(x + Math.sin(ry) * 0.06, RX0.base + 0.92, z + Math.cos(ry) * 0.06); sl.rotation.y = ry;
        };
        win(RX0.x0 - 0.012, -8.2, -Math.PI / 2, 1.5); win(RX0.x1 + 0.012, -8.0, Math.PI / 2, 1.5);
        win(RX0.x0 + 2.8, RX0.z0 - 0.012, Math.PI, 1.2);
        /* the roof: a low gable of zinc, ridge along x */
        tZinc.repeat.set(1, 1);
        const oy = RX0.top, ory = oy + 0.8, ozz = 0.55, oxx = 0.45;
        quad([RX0.x0 - oxx, oy - 0.05, RX0.z1 + ozz], [RX0.x1 + oxx, oy - 0.05, RX0.z1 + ozz], [RX0.x1 + oxx, ory, zc], [RX0.x0 - oxx, ory, zc], mZinc, C, 1.2);
        quad([RX0.x1 + oxx, oy - 0.05, RX0.z0 - ozz], [RX0.x0 - oxx, oy - 0.05, RX0.z0 - ozz], [RX0.x0 - oxx, ory, zc], [RX0.x1 + oxx, ory, zc], mZinc, C, 1.2);
        for (const xg of [RX0.x0, RX0.x1]) {
          const tri = new THREE.Shape(); tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, ory - oy); tri.lineTo(-d / 2, 0);
          const m = mesh(new THREE.ShapeGeometry(tri), mRoomW, xg, oy, zc); m.rotation.y = xg === RX0.x0 ? -Math.PI / 2 : Math.PI / 2;
        }
        bx(w + 2 * oxx + 0.05, 0.08, 0.1, mSteel, xc, ory + 0.02, zc);
      }
      /* (v24.26) THE ROOM'S OUTSIDE, KEPT APART. From inside World R the door shows this yard itself (doorView), the
         yard drawn round the room by the room's own mapping, so the parts of this building that stand where World R's
         floor, walls and roof are drawn — its plinth, its walls, its doorway's dark and curtain, its windows, its roof —
         are one group, set aside while he is inside, and baked on their own (the yard's merge would have mixed them into
         its concrete, its teak and its zinc). Its steps, its awning, its water jar and the sandals are outside the door
         and stay the yard's: they are what the door looks out on. */
      { const shell = new THREE.Group(); shell.userData.dyn = true; shell.name = 'roomShell';
        const bb = new THREE.Box3(), c3 = new THREE.Vector3();
        for (const o of C.children.slice(nShell)) {
          bb.setFromObject(o); bb.getCenter(c3);
          if (c3.x > RX0.x0 - 0.1 && c3.x < RX0.x1 + 0.1 && c3.z > RX0.z0 - 0.1 && c3.z < RX0.z1 + 0.07 && c3.y > -0.05 && c3.y < RX0.top + 1.2) shell.add(o);
        }
        C.add(shell); yard.roomShell = shell; }

      /* ---- THE GATE: two white concrete posts with red caps, the hand-painted sign over the way in, the steel gates
         folded back against the fence; the fence itself — concrete posts and four strands of wire round the plot,
         a low wall either side of the gate */
      { const GX = GATE.w / 2;
        for (const s2 of [-1, 1]) {
          bx(0.42, 2.5, 0.42, mConcW, s2 * GX, 1.25, GATE.z); bx(0.5, 0.12, 0.5, M({ color: 0xa8241c, roughness: 0.6 }), s2 * GX, 2.56, GATE.z);
          lathe([[0, 0], [0.12, 0], [0.1, 0.1], [0.04, 0.22], [0, 0.26]], M({ color: 0xa8241c, roughness: 0.6 }), s2 * GX, 2.62, GATE.z, 12);
          const gt = new THREE.Group(); gt.position.set(s2 * (GX - 0.22), 0, GATE.z - 0.1); gt.rotation.y = Math.PI + s2 * 0.15; C.add(gt);
          bx(1.8, 0.05, 0.04, mGreenP, -s2 * 0.9, 1.5, 0, gt); bx(1.8, 0.05, 0.04, mGreenP, -s2 * 0.9, 0.2, 0, gt);
          for (let k = 0; k <= 9; k++) bx(0.025, 1.3, 0.025, mGreenP, -s2 * (0.05 + k * 0.19), 0.85, 0, gt);
        }
        bx(GATE.w + 0.6, 0.12, 0.16, mConcW, 0, 3.08, GATE.z);
        { const sg = hisOwn(flat(2.6, 0.81, M({ map: tex(makeGateSign(THREE, cnv)), roughness: 0.7 }))); sg.position.set(0, 2.62, GATE.z + 0.09); }
        bx(2.7, 0.88, 0.05, mSteel, 0, 2.62, GATE.z + 0.06);
        for (const s2 of [-1, 1]) { bx(0.06, 0.5, 0.06, mSteel, s2 * 1.1, 3.05, GATE.z + 0.06); }
        /* the low wall either side, then posts and wire round the rest */
        bx(F.x1 - GX - 0.2, 0.7, 0.18, mConcW, (GX + 0.2 + F.x1) / 2, 0.35, F.z1); bx(-GX - 0.2 - F.x0, 0.7, 0.18, mConcW, (F.x0 - GX - 0.2) / 2, 0.35, F.z1);
        const posts = [], run = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 2.5)); for (let k = 0; k <= n; k++) posts.push([x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n]); };
        run(F.x0, F.z1, F.x0, F.z0); run(F.x0, F.z0, F.x1, F.z0); run(F.x1, F.z0, F.x1, F.z1);
        for (const [px, pz] of posts) bx(0.12, 1.5, 0.12, mConc, px, 0.75, pz);
        for (let x = F.x0; x <= F.x1; x += 2.5) if (Math.abs(x) > GX + 0.3) bx(0.12, 1.5, 0.12, mConc, x, 0.75, F.z1);
        const strand = (x0, z0, x1, z1, y) => { const L = Math.hypot(x1 - x0, z1 - z0); const s3 = cyl(0.006, 0.006, L, mWire, (x0 + x1) / 2, y, (z0 + z1) / 2, 3); s3.rotation.set(0, -Math.atan2(z1 - z0, x1 - x0), Math.PI / 2); s3.castShadow = false; };
        for (const y of [0.45, 0.8, 1.15, 1.45]) { strand(F.x0, F.z1, F.x0, F.z0, y); strand(F.x0, F.z0, F.x1, F.z0, y); strand(F.x1, F.z0, F.x1, F.z1, y); }
        walls.push(hidBox(0.3, 2, F.z1 - F.z0, F.x0, 1, (F.z0 + F.z1) / 2, C), hidBox(F.x1 - F.x0, 2, 0.3, (F.x0 + F.x1) / 2, 1, F.z0, C),
                   hidBox(0.3, 2, F.z1 - F.z0, F.x1, 1, (F.z0 + F.z1) / 2, C),
                   hidBox(F.x1 - GX, 2, 0.3, (GX + F.x1) / 2, 1, F.z1, C), hidBox(-GX - F.x0, 2, 0.3, (F.x0 - GX) / 2, 1, F.z1, C));
        /* the lane's sides and its far end (the road beyond is the films') */
        walls.push(hidBox(0.3, 2, 7, -3.4, 1, F.z1 + 3.5, C), hidBox(0.3, 2, 7, 3.4, 1, F.z1 + 3.5, C), hidBox(7.2, 2, 0.3, 0, 1, 14.4, C));
      }

      /* ---- the compound's spirit house: weathered concrete on its pillar by the gate, faded red and gold, its
         offerings — a red soda with a straw, water, rice, incense, a garland (no figurines: E4-MODELS) */
      { const S0 = CMP.SPIRIT, mSp = M({ map: tex(makeConcreteT(THREE, cnv, 4691, '#c4bcae')), roughness: 0.9 }), mRedF = M({ color: 0x9a3a2c, roughness: 0.8, side: THREE.DoubleSide }), mGoldF = M({ color: 0xb08a3a, roughness: 0.5, metalness: 0.5 });
        bx(0.26, 1.35, 0.26, mSp, S0.x, 0.675, S0.z); bx(0.9, 0.07, 0.9, mSp, S0.x, 1.38, S0.z);
        for (const [dx, dz] of [[-0.42, 0], [0.42, 0], [0, -0.42]]) bx(dz ? 0.86 : 0.04, 0.12, dz ? 0.04 : 0.86, mSp, S0.x + dx, 1.47, S0.z + dz);
        bx(0.46, 0.4, 0.4, mSp, S0.x, 1.62, S0.z - 0.12); bx(0.16, 0.26, 0.02, mRedF, S0.x, 1.58, S0.z + 0.085);
        const ry2 = 1.82, rp = 2.12;
        quad([S0.x - 0.3, ry2, S0.z + 0.14], [S0.x + 0.3, ry2, S0.z + 0.14], [S0.x + 0.3, rp, S0.z - 0.12], [S0.x - 0.3, rp, S0.z - 0.12], mRedF);
        quad([S0.x + 0.3, ry2, S0.z - 0.38], [S0.x - 0.3, ry2, S0.z - 0.38], [S0.x - 0.3, rp, S0.z - 0.12], [S0.x + 0.3, rp, S0.z - 0.12], mRedF);
        for (const sx2 of [-0.3, 0.3]) { const ch = bx(0.02, 0.16, 0.02, mGoldF, S0.x + sx2, rp + 0.04, S0.z - 0.12); ch.rotation.z = sx2 > 0 ? -0.5 : 0.5; }
        cyl(0.018, 0.018, 0.13, M({ color: 0xc8141c, roughness: 0.15, transparent: true, opacity: 0.9 }), S0.x + 0.22, 1.48, S0.z + 0.25, 10);
        cyl(0.0025, 0.0025, 0.12, M({ color: 0xf2f2f2, roughness: 0.5 }), S0.x + 0.225, 1.58, S0.z + 0.25, 4).rotation.z = 0.2;
        cyl(0.025, 0.02, 0.06, M({ color: 0xcfe2e8, roughness: 0.05, transparent: true, opacity: 0.5 }), S0.x - 0.2, 1.45, S0.z + 0.26, 10);
        lathe([[0, 0], [0.05, 0], [0.06, 0.03]], mGoldF, S0.x, 1.415, S0.z + 0.26, 14);
        for (let k = 0; k < 4; k++) { const s3 = cyl(0.002, 0.002, 0.18, M({ color: 0xa82a1c, roughness: 0.8 }), S0.x + (k - 1.5) * 0.012, 1.5, S0.z + 0.3, 4); s3.rotation.z = (k - 1.5) * 0.06; }
        const jas = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 5, 4), M({ color: 0xf2eedc, roughness: 0.7 }), 30);
        for (let k = 0; k < 30; k++) { const u = k / 29; m4.makeTranslation(S0.x - 0.22 + u * 0.44, 1.78 - Math.sin(u * Math.PI) * 0.06, S0.z + 0.09); jas.setMatrixAt(k, m4); }
        C.add(jas);
        solids.push(hidBox(0.9, 1.6, 0.9, S0.x, 0.8, S0.z, C));
      }

      /* ---- the roadside shelter across the lane, by the road (ending D waits out the rain in it) */
      { const S1 = CMP.SHELTER;
        bx(2.6, 0.12, 1.6, mConc, S1.x, 0.06, S1.z);
        bx(2.2, 0.06, 0.4, mConcW, S1.x, 0.45, S1.z + 0.4); for (const dx of [-0.9, 0.9]) bx(0.1, 0.39, 0.3, mConcW, S1.x + dx, 0.25, S1.z + 0.4);
        for (const dx of [-1.15, 1.15]) for (const dz of [-0.65, 0.65]) bx(0.1, 2.3, 0.1, mWhite, S1.x + dx, 1.27, S1.z + dz);
        quad([S1.x - 1.4, 2.4, S1.z + 0.95], [S1.x + 1.4, 2.4, S1.z + 0.95], [S1.x + 1.4, 2.85, S1.z], [S1.x - 1.4, 2.85, S1.z], mZincR, C, 1.2);
        quad([S1.x + 1.4, 2.4, S1.z - 0.95], [S1.x - 1.4, 2.4, S1.z - 0.95], [S1.x - 1.4, 2.85, S1.z], [S1.x + 1.4, 2.85, S1.z], mZincR, C, 1.2);
      }

      /* ---- the poles and the wires: concrete poles along the road's far side, three conductors and a lower line,
         and a service drop from the pole by the lane to the house and the room */
      { const PZ = RZ1 + 0.6, PH = 8.6, poles = [];
        for (let x = -114; x <= 114; x += 38) poles.push(x);
        for (const x of poles) {
          const p = bx(0.22, PH, 0.22, mConc, x, ROADY + PH / 2 - 0.3, PZ); p.castShadow = false;
          bx(1.7, 0.1, 0.12, mConc, x, ROADY + PH - 0.6, PZ);
          for (const dx of [-0.75, 0, 0.75]) cyl(0.03, 0.03, 0.12, M({ color: 0xc8c8c0, roughness: 0.3 }), x + dx, ROADY + PH - 0.48, PZ, 6);
        }
        const sag = (a, b, s3, rad = 0.012) => {
          const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - s3 * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u)); }
          const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, rad, 3), mWire); m.castShadow = false; C.add(hisOwn(m));
        };
        for (let i = 0; i < poles.length - 1; i++) for (const dx of [-0.75, 0, 0.75]) sag([poles[i] + dx, ROADY + PH - 0.42, PZ], [poles[i + 1] + dx, ROADY + PH - 0.42, PZ], 1.1);
        for (let i = 0; i < poles.length - 1; i++) sag([poles[i], ROADY + PH - 1.6, PZ - 0.12], [poles[i + 1], ROADY + PH - 1.6, PZ - 0.12], 1.3);
        const LP = [4.4, 0, 15.8], lh = 7.2;
        bx(0.2, lh, 0.2, mConc, LP[0], lh / 2, LP[2]).castShadow = false;
        bx(0.8, 0.08, 0.1, mConc, LP[0], lh - 0.4, LP[2]);
        bx(0.4, 0.55, 0.3, M({ color: 0x8a8a84, roughness: 0.5 }), LP[0] + 0.3, lh - 1.4, LP[2]);
        sag([LP[0], lh - 0.35, LP[2]], [0, ROADY + PH - 1.6, PZ], 0.6);
        sag([LP[0], lh - 0.5, LP[2]], [-8.6, CMP.HOUSE.eave - 0.2, -4.4], 0.9, 0.009);
        sag([LP[0], lh - 0.6, LP[2]], [9.4, CMP.ROOMX.top + 0.3, -6.4], 0.7, 0.009);
      }

      /* ---- the cars under the rain tree (four, built in code like the buses at v21.14 — generic, no makers' marks) and
         Pong's white double-cab at the gate */
      /* (v24.20) THE CARS ARE REAL MODELS (Chad: "Why are there still ugly generated trucks, replace all of them with real
         truck models"): a silver sedan, a white double-cab pickup dusted red to its sills, a dark grey SUV — what a
         village yard in the north-east parks under its tree — each a reference picture on white (GPT Image), checked,
         then Meshy and its remesh (masters/v24.20/make.sh), its nose at −z, its length and its footprint measured into
         the file (tools/prepmeshy.mjs): 4.4 / 5.3 / 4.8 m. Generic, no maker's marks. The code-built car stands in ONLY
         if a file never lands — hidden from the first frame, shown by the failure (v21.16's placeholder rule, for a car). (v25.5) AND REMADE (Chad, for the third time: "the 3 cars parked in the ajahn house, is still very low res and looks bad, it needs to look much better"): v24.26's bigger sheets were the wrong measure, the geometry and the painting were the generator's. The same three reference pictures through Hunyuan3D, asked for 100,000 triangles so nothing is thinned here (thinning its 500,000 crumpled every panel along the sheet's seams), their paint read as paint, the invented roundels off the sedan's boot and the SUV's tailgate (masters/v25.5/make.sh); each at a real car's size by its HEIGHT where the generator made it chunky (the sedan 4.40 m long, the pickup 4.89 and 1.85 tall, the SUV 4.48 and 1.82 tall), its blocker its own footprint. The taxi's street keeps v24.20's three (`e4sedanfar`...) */
      [['e4sedan', 8.3, 3.6, 0xb8bcc0, 'sedan', [1.8, 1.5, 4.4]], ['e4truck', 10.6, 3.4, 0xe8e8e4, 'suv', [1.9, 1.85, 4.9]], ['e4suv', 12.9, 3.7, 0x3a3e44, 'suv', [1.95, 1.8, 4.5]]]
        .forEach(([key, x, z, col, kind, [w, h, d]]) => {
          /* (kept out of the compound's merge — it bakes every still mesh whose OWN flag is visible, so a hidden group's
             meshes would be baked in and shown: the v24.14 chedi) */
          const c2 = buildCar(kind, col); c2.position.set(x, 0, z); c2.rotation.y = 0.04; c2.visible = false; c2.userData.dyn = true; C.add(c2);
          solids.push(hidBox(w, h, d, x, h / 2, z, C));
          parseOnce(key).then(({ scene: cs }) => {
            if (!alive) return;
            const m = cs.clone(true); m.position.set(x, 0, z); m.rotation.y = 0.04;
            /* the paint and the chrome take the room environment's lift (it is 0.05 here, main.js), as the Rivian's do */
            m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; bronzeLift(o, 2); carSharp(o); } });
            C.add(m);
          }).catch(err => { c2.visible = true; console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
        });
      /* (v24.16) Pong's pickup is Chad's — "Rivian R1T (2022)" by geyges (Sketchfab, Free Standard; tools/preppickup.mjs):
         its nose at −z and its axles on the drawn pickup's (the same 3.45 m wheelbase), so it stands exactly where the
         drawn one stood and every route drives it unchanged.
         (v24.18) AND ITS CAB IS THE MODEL'S (Chad: "the truck model already have a well designed interior and you are
         supposed to use it"). v24.16 painted its windows solid and stripped its seats, wheel and trim, and filmed every
         inside shot in a cabin built from boxes. The file's whole interior ships now — the leather seats and their belts,
         the wheel, the wood-trimmed dash, the cluster and the touchscreen, the console, the door cards, the mirror —
         reflected so the wheel is on the right as Thailand drives (MIRROR=1), and its windows are the file's own dark
         translucent glass, so the cab reads from outside too. From INSIDE (cabSync, the cabin's show) the glass clears
         and the chapter adds only what is the story's: the rain on the windscreen and the garland on the mirror; Pong
         sits in its driver's seat. The drawn body and cabin stand in only if the file never lands (v4.7).
         (v24.28) AND THE WHOLE TRUCK AS HE DELIVERED IT (Chad: "Do the pickup truck" — v14.14): every triangle (394k,
         where v24.16–v24.27 drew a 108k cut) and every map, on the sheets' own UV sets with the file's clearcoat, sheen and
         specular (tools/preppickup.mjs FULL). One level: a distance cut on the same maps showed its facets through the
         clear-coated paint as dark creases across the doors at 13 m (photographed on a phone; LEARNINGS) */
      { const pk = buildCar('pickup', 0xd09a2e); pk.position.set(CMP.PICKUP.x, 0, CMP.PICKUP.z); C.add(pk); yard.pickup = pk;
        solids.push(hidBox(2.05, 1.9, 5.55, CMP.PICKUP.x, 0.95, CMP.PICKUP.z + 0.135, C));
        parseOnce('e4pickup').then(({ scene: sc }) => {
          if (!alive) return;
          const m = sc.clone(true);
          /* metal reflects the room environment, which the scene keeps at 0.05 (main.js); the paint and the chrome are
             given enough of it to read as paint and chrome, never as black. The glass is its own (it casts no shadow: the
             sun comes through it into the cab) */
          yard.pickupGlass = [];
          m.traverse(o => { if (!o.isMesh) return; o.receiveShadow = true;
            const glass = [].concat(o.material).some(mt => mt && /^window_glass/.test(mt.name));
            o.castShadow = !LOW && !glass; if (glass) yard.pickupGlass.push(o);
            /* (v24.29: the lift is drawn now — tools/patchthree.mjs) by how metal a material REALLY is: the prep's meanMetal, its
               sheet's average; the factor is 1 wherever a sheet carries the metal, and would lift the tyres as the chrome. The
               paint and the chrome take the yard's vehicle lift, 2 (0.1 of the room: photographed on a phone, 0.7 — the 14
               written blind — washed the orange to pale yellow, 0.18 up paled it); the rest stays at the scene's own 0.05 */
            for (const mt of [].concat(o.material)) if (mt && 'envMapIntensity' in mt)
              mt.envMapIntensity = (mt.userData && mt.userData.meanMetal != null ? mt.userData.meanMetal : mt.metalness) > 0.3 ? 2 : 1;
            /* (v24.28) its own maps now: filtered at a slant as the yard's cars are (v24.26) */
            carSharp(o); });
          pk.add(m); yard.pickupModel = m; if (ctx.props) ctx.props.roll(m, 'e4pickup');      /* (31 Dec 2026, Chad's R387, this pickup ringed: "Do you know the wheels dont move when the car is moving") */
          /* THE SKY IN THE GLASS ROOF (v35.0, R240). Chad's truck has a roof of dark glass from the sun visors to the back seats; its file gives it as a black shell with a thin clear pane 3 cm under it, so in every shot of Pong at the wheel (the opening, endings A, B and C) nearly half of a phone's picture was a pure
             black hole over a golden evening. His file is not touched: a pane of our own is laid 4 mm under that clear one, on its own curve (read off the file, point by point), and shows what such a glass shows from inside: the yard's own sky where the eye looks through it, the same photograph and the
             same tint as the dome's, taken down as tinted glass takes it, a little of the cab's light on it where it is seen aslant, and the black band baked round its edge, breaking into dots. Shown from inside alone (cabSync); no light is added */
          { const nx = 12, nz = 14, x0 = -0.565, x1 = 0.565, z0 = -0.375, z1 = 0.885, g = new THREE.PlaneGeometry(1, 1, nx, nz), p = g.attributes.position;
            for (let i = 0; i <= nz; i++) for (let j = 0; j <= nx; j++) { const x = x0 + (x1 - x0) * j / nx, z = z0 + (z1 - z0) * i / nz; p.setXYZ(i * (nx + 1) + j, x, Math.max(1.830, 1.8445 - 0.0173 * z - 0.030 * Math.abs(x)) - 0.004, z); }
            const rm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, toneMapped: false, uniforms: { tS: { value: null }, uT: { value: domeLive.tint }, uR: { value: new THREE.Vector4(x0, x1, z0, z1) } },
              vertexShader: 'varying vec3 vP; varying vec3 vD;\nvoid main() { vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vD = w.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * w; }',
              fragmentShader: ['uniform sampler2D tS; uniform vec3 uT; uniform vec4 uR; varying vec3 vP; varying vec3 vD;',
                'void main() {',
                '  vec3 d = normalize(vD); float th = acos(clamp(d.y, -1.0, 1.0)) / ' + DOME_THETA.toFixed(6) + ';',
                '  vec3 sky = textureLod(tS, vec2(fract(atan(d.z, -d.x) / 6.2831853 + 1.0), clamp(th, 0.0, 1.0)), 1.0).rgb * uT;',
                '  float f = pow(1.0 - clamp(d.y, 0.0, 1.0), 4.0);',
                '  vec3 c = sky * vec3(0.40, 0.44, 0.47) * (1.0 - 0.55 * f) + vec3(0.040, 0.037, 0.034) * f;',
                '  vec2 q = min(vP.xz - uR.xz, uR.yw - vP.xz) - vec2(0.045, 0.035); float e = min(q.x, q.y);',      // (metres in from the black band's edge)
                '  vec2 h = fract(vP.xz * 90.0) - 0.5; float dot_ = smoothstep(0.0, 0.10, length(h) - 0.42 * clamp(1.0 - (e - 0.012) / 0.045, 0.0, 1.0));',
                '  c *= smoothstep(0.004, 0.014, e) * mix(1.0, 0.25 + 0.75 * dot_, step(e, 0.057));',
                '  gl_FragColor = vec4(c + vec3(0.0035), 1.0);',
                '  #include <colorspace_fragment>',
                '}'].join('\n') });
            mats.push(rm); const rp = yard.roofPane = new THREE.Mesh(g, rm); rp.visible = false; rp.castShadow = rp.receiveShadow = false; rp.onBeforeRender = () => { rm.uniforms.tS.value = domeLive.mat && domeLive.mat.map; }; m.add(rp); }
          /* the story's two things in the model's cab: the garland under ITS mirror (measured off the file: the mirror's
             middle at x 0.06, y 1.66, z −0.61, angled to the driver), the rain on ITS windscreen (the glass from y 1.25 at
             z −1.38 to y 1.78 at z −0.55: 57° back, its middle 1 cm inside the glass) */
          if (cab.garland) cab.garland.position.set(0.05, 1.62, -0.6);
          if (cab.ws) { const th = Math.atan2(0.83, 0.53); cab.ws.geometry.dispose(); cab.ws.geometry = new THREE.PlaneGeometry(1.42, 0.92);
            cab.ws.rotation.set(th, 0, 0); cab.ws.position.set(0, 1.515 - 0.012 * Math.sin(th), -0.965 + 0.012 * Math.cos(th)); }
          cabSync();
        }).catch(err => { console.warn('e4pickup failed to load', err); if (ctx.loadFail) ctx.loadFail('e4pickup', err); }); }

      /* ---- puddles: the storm's sky again, in the ruts of the yard and the lane */
      { const r = rng(4701);
        const pud = [[-1.2, 4.2, 1.3, 0.6], [1.6, 6.4, 0.9, 0.45], [-0.4, 11.5, 1.5, 0.7], [5.6, 2.4, 1.1, 0.5], [-4.2, -0.6, 0.8, 0.4], [3.6, -5.2, 1.0, 0.5], [-2.0, 9.4, 0.7, 0.35], [1.2, 12.6, 1.2, 0.55]];
        const wet = B({ map: tGlowY, color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false });
        for (const [px, pz, rx, rz] of pud) {
          const d = flat(rx * 3.0, rz * 3.0, wet); d.rotation.x = -Math.PI / 2; d.position.set(px, 0.006, pz);
          const g = new THREE.CircleGeometry(1, 20); g.rotateX(-Math.PI / 2);
          const P = g.attributes.position; for (let i = 1; i < P.count; i++) { const k = 0.8 + r() * 0.35; P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k); }
          const pm = new THREE.Mesh(g, puddle); pm.scale.set(rx, 1, rz); pm.position.set(px, 0.012, pz); pm.rotation.y = r() * 3; pm.userData.dyn = true; C.add(pm);
        }
      }
      /* ---- the worn ways: darker, packed earth where the feet and the tyres go — gate to sala, sala to the room's door,
         the house's stair to the sala, the gate to the cars (a yard's one flat red is what made it read as a carpet) */
      { const worn = B({ map: tGlowY, color: 0x000000, transparent: true, opacity: 0.2, depthWrite: false });
        const way = (x0, z0, x1, z1, w) => { const L = Math.hypot(x1 - x0, z1 - z0); const d = flat(w, L + w, worn); d.rotation.set(-Math.PI / 2, 0, Math.atan2(-(x1 - x0), -(z1 - z0))); d.position.set((x0 + x1) / 2, 0.004, (z0 + z1) / 2); };
        way(0, 9.4, 0, 1.0, 2.8); way(1.8, -1.6, RDOOR.x - 0.4, RDOOR.z + 1.4, 1.7); way(-2.2, -1.4, CMP.HOUSE.verX + 2.4, -6.0, 1.5);
        way(0.6, 7.8, 8.6, 5.0, 2.4); way(-1.6, 1.0, CMP.SPIRIT.x + 0.6, CMP.SPIRIT.z - 0.4, 1.1); }
      /* LERSI CHIN'S YARD AS SUCH A COUNTRY COMPOUND REALLY IS (1 Jan 2027, Chad's R391 and R392: "I still dont see a big enough visual upgrade you promised"; "Many chapters still look bad"; R363). Modelled whole from photographs (masters/up/e4c1/yard/yard.py): the red earth with its trodden ways, ruts and wet, the teak house of framed boards
         under its hollowed tiled gable, the sala with its rafters and slatted benches under red iron, the concrete room with its barred louvres, the gate and the folded iron leaves, the wall and the wire, the spirit house, the shelter, the road with its slotted poles. Every one stands where his stood; his sign, water, rice, trees, the tree's dresses and its shelf,
         the cars, the washing, the hammock, the mat, the screen, the fan, the curtain and the wires stay as he gave them (hisOwn); what stood for the rest is laid aside, never taken out, and comes back if the file never lands. The room's outside is a place of its own, under his roomShell: it is set aside with it while he is inside.
         Its sun and its sky are the chapter's own as they burn on that frame (yardHour), against the arrival's */
      { const keep = (o) => o.userData.dyn || !o.visible || stay.has(o) || !(o.isMesh || o.isInstancedMesh), shell = yard.roomShell, was = yard.was = new THREE.Group(), wasR = yard.wasR = new THREE.Group(); was.name = 'yardWas'; wasR.name = 'roomWas'; was.userData.dyn = wasR.userData.dyn = true;
        for (const o of C.children.slice()) if (!keep(o)) was.add(o);
        for (const o of shell.children.slice()) if (!keep(o)) wasR.add(o);
        C.add(was); shell.add(wasR);
        if (ctx.props && ctx.props.place) { const how = { hours: true, sun: [-30, 9, 14], warm: YARDLIT.warm, gain: 1, power: YARDLIT.power, top: 1.9, who: 0.6, film: YARDLIT.film };
          ctx.props.place(C, 'ph_yard', { ...how, paints: { earth: [1, 0.66, 0.47], track: [1, 0.54, 0.31], verge: [0.58, 0.60, 0.25], asphalt: [0.30, 0.27, 0.20], grass: [0.82, 1.02, 0.35] },      /* (HIS RED EARTH, 2 Jan 2027, R360: under a blue sky the modelled ground had gone mauve: brought to his own, 77 44 34 near the lens after the rain, by measure on his pictures) */ light: ['ph_yarda', 'ph_yardb'], shade: 'ph_yards', env: 'ph_yardenv', with: () => [was], then: (g, U) => { yardU.push(U); yardHour(true); U.follow = () => yardHour(); } });
          ctx.props.place(shell, 'ph_yroom', { ...how, light: ['ph_yrooma'], shade: 'ph_yrooms', env: 'ph_yroomenv', with: () => [wasR], then: (g, U) => { yardU.push(U); yardHour(true); } }); } }
    }
    /* the modelled yard's hour: how much of each colour of the sky's light and of the sun stands now against the arrival (YARD0, the hour it was lit at), read off the chapter's own two lamps */
    const yardU = [], YARDLIT = { warm: [1, 0.74, 0.46], power: 1.46, film: 1.25, sun: 0.9 }, YARDHOURS = [[0.95, 0.50, [0.95, 0.90, 0.85]], [0.82, 0.68, [0.95, 0.92, 0.88]], [0.58, 1.32, [0.62, 0.68, 0.76]], [0.86, 1.22, [0.80, 0.92, 0.88]], [1.0, 0.53, [0.95, 0.90, 0.85]]];      // (how strong his sky burns, how blue it is: the level of each colour)
    let yardWas = '', yardSky = null, yardKey = null;
    function yardHour(force) {
      if (!yardU.length) return;
      if (!yardSky) { let r = worldC; while (r.parent) r = r.parent; r.traverse(q => { if (q.isHemisphereLight && !yardSky) yardSky = q; if (q.isDirectionalLight && !yardKey) yardKey = q; }); if (!yardSky || !yardKey) return; }
      const h = yardSky, k = yardKey, sig = [h.color.r, h.color.g, h.color.b, h.intensity, k.color.r, k.color.g, k.color.b, k.intensity].map(v => v.toFixed(3)).join(); if (sig === yardWas && !force) return; yardWas = sig;
      const s = [k.color.r * k.intensity / 1.25, k.color.g * k.intensity / 0.674, k.color.b * k.intensity / 0.2435], q = h.color.b / Math.max(0.01, h.color.r);
      /* (each of his hours has its level and its colour here, read off his own pictures of 26 December beside these, and eases into the next as his sky does: YARDHOURS) */
      const amb = [0, 0, 0]; let W = 0; for (const [i9, q9, c] of YARDHOURS) { const d = (h.intensity - i9) * (h.intensity - i9) * 4 + (q - q9) * (q - q9) + 1e-5, w = 1 / (d * d); W += w; c.forEach((v, n) => { amb[n] += v * w; }); } const low = Math.min(1, h.intensity / 0.5);
      for (const U of yardU) { U.hour({ amb: amb.map(v => v / W * low), sun: 1, night: 0, lamps: 1 }); U.sc.value.x *= s[0] * YARDLIT.sun; U.sc.value.y *= s[1] * YARDLIT.sun; U.sc.value.z *= s[2] * YARDLIT.sun; }
    }

    /* a motorbike (an underbone, the country's workhorse): two wheels, the frame, a seat, the bars, a basket */
    function buildMotorbike(x, z, ry) {
      const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; worldC.add(G);
      const mT = M({ color: 0x1a1a1a, roughness: 0.8 }), mB = M({ color: 0xa81c20, roughness: 0.35, metalness: 0.2 }), mC = M({ color: 0x9a9ea2, roughness: 0.3, metalness: 0.8 });
      for (const zz of [-0.62, 0.62]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 8, 20), mT); w.position.set(0, 0.3, zz); w.rotation.y = Math.PI / 2; G.add(w);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 12), mC); hub.rotation.z = Math.PI / 2; hub.position.set(0, 0.3, zz); G.add(hub); }
      const add = (g, m, px, py, pz, rx = 0) => { const o = new THREE.Mesh(g, m); o.position.set(px, py, pz); o.rotation.x = rx; o.castShadow = !LOW; G.add(o); return o; };
      add(new THREE.BoxGeometry(0.22, 0.32, 0.7), mB, 0, 0.5, -0.05);
      add(new THREE.BoxGeometry(0.26, 0.09, 0.6), M({ color: 0x1a1a1a, roughness: 0.7 }), 0, 0.78, -0.22);
      add(new THREE.BoxGeometry(0.24, 0.42, 0.18), mB, 0, 0.68, 0.42, -0.35);
      add(new THREE.CylinderGeometry(0.014, 0.014, 0.62, 6), mC, 0, 1.0, 0.5).rotation.z = Math.PI / 2;
      add(new THREE.BoxGeometry(0.06, 0.6, 0.06), mC, 0, 0.62, 0.58, -0.35);
      add(new THREE.BoxGeometry(0.34, 0.2, 0.26), M({ color: 0x2a2a2a, roughness: 0.6 }), 0, 0.98, 0.72);
      solids.push(hidBox(0.6, 1.0, 1.7, x, 0.5, z, worldC));
      return G;
    }

    /* a car, built in code: a body extruded from its side profile, the glass inset in it (side windows, windscreen, rear
       glass), four wheels, lamps, a grille; a sedan, an SUV, or Pong's white double-cab pickup with its open tray.
       Generic, no maker's mark. It faces −z (its profile's +x is the nose). */
    function buildCar(kind, color) {
      const G = new THREE.Group();
      const mBody = M({ color, roughness: 0.3, metalness: 0.55 }), mGl = M({ color: 0x0c1014, roughness: 0.18, metalness: 0.0, emissive: 0xffffff, emissiveIntensity: 0.5, emissiveMap: carGlassSky() }),
            mT = M({ color: 0x161616, roughness: 0.85 }), mRim = M({ color: 0xa8acb0, roughness: 0.3, metalness: 0.8 }),
            mL = B({ color: 0xf0ead0 }), mR = B({ color: 0x8a1410 }), mBlk = M({ color: 0x1c1c1e, roughness: 0.6 });
      /* the side profile, x along the car (nose at +x), y up; the cabin's glass by its own corners */
      const PR = {
        pickup: { body: [[-2.62, 0.42], [-2.62, 1.0], [-0.95, 1.0], [-0.95, 1.8], [0.74, 1.82], [1.42, 1.13], [2.52, 1.0], [2.62, 0.45]],
                  side: [-0.86, 0.7, 1.14, 1.72], ws: [[0.78, 1.78], [1.38, 1.16]], rear: [[-0.93, 1.16], [-0.93, 1.74]], W: 1.82, wz: 1.72 },
        suv:    { body: [[-2.3, 0.42], [-2.32, 1.6], [-1.6, 1.72], [1.1, 1.72], [1.6, 1.1], [2.3, 0.98], [2.32, 0.45]],
                  side: [-1.5, 1.02, 1.12, 1.62], ws: [[1.14, 1.68], [1.56, 1.14]], rear: [[-2.3, 1.12], [-2.3, 1.58]], W: 1.8, wz: 1.42 },
        sedan:  { body: [[-2.25, 0.4], [-2.28, 0.88], [-1.6, 1.0], [-1.05, 1.42], [0.8, 1.44], [1.35, 0.98], [2.22, 0.86], [2.25, 0.42]],
                  side: [-1.0, 0.74, 0.98, 1.36], ws: [[0.84, 1.4], [1.3, 1.0]], rear: [[-1.56, 1.02], [-1.08, 1.38]], W: 1.76, wz: 1.42 }
      }[kind] || null;
      const P = PR.body, W = PR.W;
      const s = new THREE.Shape(); s.moveTo(P[0][0], P[0][1]); for (const q of P.slice(1)) s.lineTo(q[0], q[1]); s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
      g.translate(0, 0, -W / 2); g.rotateY(Math.PI / 2);
      const b = new THREE.Mesh(g, mBody); b.castShadow = !LOW; b.receiveShadow = true; G.add(b);
      const at = (px) => -px;                                                  // the profile's x → the car's z
      const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); G.add(o); return o; };
      /* the side glass: one block a hair wider than the body, so it shows as a window on both flanks */
      const glass = [];                              // (the cabin hides these: from inside, a slab of tinted glass is a wall)
      { const [x0, x1, y0, y1] = PR.side; glass.push(add(new THREE.BoxGeometry(W + 0.12, y1 - y0, x1 - x0), mGl, 0, (y0 + y1) / 2, at((x0 + x1) / 2))); }
      /* the windscreen and the rear glass: thin slabs laid on their slopes */
      const slab = (pa, pb) => { const L = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]); const o = add(new THREE.BoxGeometry(W - 0.12, 0.02, L), mGl, 0, (pa[1] + pb[1]) / 2 + 0.03, at((pa[0] + pb[0]) / 2)); o.rotation.x = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]); return o; };
      glass.push(slab(PR.ws[0], PR.ws[1]));
      if (kind === 'pickup') glass.push(add(new THREE.BoxGeometry(W - 0.3, PR.rear[1][1] - PR.rear[0][1], 0.02), mGl, 0, (PR.rear[0][1] + PR.rear[1][1]) / 2, at(PR.rear[0][0]) + 0.012));
      else glass.push(slab(PR.rear[0], PR.rear[1]));
      if (kind === 'pickup') {                       // the open tray: its floor, dark, under the sides of the body
        add(new THREE.BoxGeometry(W - 0.14, 0.04, 1.6), mBlk, 0, 0.98, at(-1.78));
        add(new THREE.BoxGeometry(W - 0.14, 0.4, 0.04), mBlk, 0, 0.82, at(-2.58));
      }
      for (const px of [PR.wz, -PR.wz]) for (const x of [-W / 2 + 0.06, W / 2 - 0.06]) {
        const w = add(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 18), mT, x, 0.36, at(px)); w.rotation.z = Math.PI / 2;
        const r = add(new THREE.CylinderGeometry(0.21, 0.21, 0.27, 12), mRim, x, 0.36, at(px)); r.rotation.z = Math.PI / 2;
      }
      const nose = P[P.length - 1][0] + 0.03, tail = P[0][0] - 0.03;
      for (const x of [-0.62, 0.62]) {
        add(new THREE.BoxGeometry(0.36, 0.12, 0.04), mL, x, kind === 'sedan' ? 0.76 : 0.88, at(nose));
        add(new THREE.BoxGeometry(0.2, 0.18, 0.04), mR, x * 1.14, kind === 'pickup' ? 0.86 : 0.86, at(tail));
      }
      add(new THREE.BoxGeometry(0.9, 0.24, 0.04), M({ color: 0x2a2a2a, roughness: 0.4, metalness: 0.6 }), 0, kind === 'sedan' ? 0.62 : 0.72, at(nose + 0.01));
      for (const x of [-W / 2 - 0.04, W / 2 + 0.04]) add(new THREE.BoxGeometry(0.1, 0.08, 0.14), mBlk, x, PR.side[2] + 0.02, at(PR.side[1] + 0.12));   // the mirrors
      /* what a car is read by up close (the first photograph of the pickup beside the spawn was a white box): bumpers,
         black arches over the wheels, the doors' lines and handles, the plates — a Thai plate, black on white, its
         province under the number (generic numbers) */
      const mBump = kind === 'pickup' ? M({ color: 0x4a4c50, roughness: 0.45, metalness: 0.5 }) : mBody;
      add(new THREE.BoxGeometry(W + 0.08, 0.2, 0.18), mBump, 0, 0.52, at(nose) - 0.03);
      add(new THREE.BoxGeometry(W + 0.08, 0.2, 0.16), mBump, 0, 0.52, at(tail) + 0.03);
      const arch = new THREE.RingGeometry(0.37, kind === 'pickup' ? 0.47 : 0.42, 18, 1, 0, Math.PI);
      for (const px of [PR.wz, -PR.wz]) for (const sx of [-1, 1]) { const a = add(arch, mBlk, sx * (W / 2 + 0.054), 0.36, at(px)); a.rotation.y = sx * Math.PI / 2; }
      const seams = { pickup: [0.74, -0.12, -0.93], suv: [1.05, -0.1, -1.35], sedan: [0.75, -0.25, -1.05] }[kind], sh = PR.side[2] - 0.5;
      for (const px of seams) for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.006, sh, 0.012), mBlk, sx * (W / 2 + 0.052), 0.5 + sh / 2, at(px));
      for (let i = 1; i < seams.length; i++) for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.02, 0.03, 0.14), mRim, sx * (W / 2 + 0.06), PR.side[2] - 0.1, at(seams[i] + 0.16));
      if (kind === 'pickup') { for (const y of [0.66, 0.76]) add(new THREE.BoxGeometry(0.86, 0.025, 0.02), mRim, 0, y, at(nose + 0.035)); }
      { const pm = M({ map: tex(makePlate(THREE, cnv, kind === 'pickup' ? 'บข 4821' : kind === 'suv' ? 'กค 7316' : '2กษ 590', kind === 'pickup' ? 'กรุงเทพมหานคร' : 'ขอนแก่น')), roughness: 0.5 });
        const fp = add(new THREE.PlaneGeometry(0.34, 0.11), pm, 0, 0.52, at(nose) - 0.125); fp.rotation.y = Math.PI;
        add(new THREE.PlaneGeometry(0.34, 0.11), pm, 0, 0.52, at(tail) + 0.115); }
      G.userData.glass = glass;
      return G;
    }

    /* ============================================== THE RICE COUNTRY'S GREEN (CP5, S46)
       This chapter's own kits, each kind one metre tall at scale 1, planted by the engine's stand machinery (the same
       dealing, instancing, per-tree culling, `lowKeep` and `planted` record as Chad's four trees): the sugar palm in two
       ages, the banana, the bamboo clump, three broadleaf crowns (the takhian, the rain tree, a mango), a clump of young
       rice. Built here in code until Chad's models land (E4-MODELS). Foliage cards carry normals that point out of the
       crown, so a crown is lit as a volume, not as a pile of planes. */
    /* (v24.14) A KIT FROM CHAD'S MODELS: each file is one kind, already baked to the one-metre contract (tools/preptree.mjs),
       turned into the engine's parts the way its own treeKit turns Chad's first trees (v6.15): every mesh a part at its
       place in the file, foliage known by its material's cut-out (v6.16). If any file fails, the stand takes the code-built
       kit instead, whole — never half of one and half of the other */
    function modelKit(keys, fallback, o2 = {}) {
      return Promise.all(keys.map(k => parseOnce(k).then(({ scene: sc }) => {
        const parts = []; sc.updateMatrixWorld(true);
        sc.traverse(o => { if (!o.isMesh) return; const mt = o.material;
          /* (v24.26, Chad: "The tree leaves look off too", and "looks like it has missing textures") a generated tree's
             crown is a closed shell of shards: made one-sided at prep, the share of it whose back faces the lens was culled
             and read as holes (mango 18.8 %, rain tree 3.0 %, bamboo 2.2 %), and its roughness sheet (0.46 on average)
             shone like plastic. Both faces drawn, and the sheet lifted to about 0.8 — until a real tree replaces each */
          if (o2.twoSided && mt && !mt.__twoSided) { mt.side = THREE.DoubleSide; mt.__twoSided = true; }
          if (o2.rough && mt && !mt.__rough && 'roughness' in mt) { mt.roughness = Math.min(2.5, mt.roughness * o2.rough); mt.__rough = true; }
          /* (v24.36) `level`: of a two-level file (tools/lodpair.mjs, tools/planarfar.mjs: nodes <name>_near and
           <name>_far), only that level's meshes; a one-level file gives all of its meshes, as before */
        if (o2.level) { let lv = null; for (let a = o; a && !lv; a = a.parent) { const mm = /_(near|far)$/.exec(a.name || ''); if (mm) lv = mm[1]; }
          if (lv && lv !== o2.level) return; }
        parts.push({ geo: o.geometry, mat: mt, m: o.matrixWorld.clone(), leaf: !!(mt && (mt.alphaTest > 0 || mt.transparent)) }); });
        return parts.length ? parts : null;
      }).catch(err => { console.warn(k + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(k, err); return null; })))
        .then(kinds => kinds.every(Boolean) ? kinds : fallback);
    }
    function buildVegetation() {
      const I = new THREE.Matrix4();
      const kgeo = (g) => { yard.kitGeos.push(g); return g; };
      const kmat = (o) => { const m = new THREE.MeshStandardMaterial(o); yard.kitMats.push(m); return m; };
      const tFan = tex(makePalmFan(THREE, cnv)), tBark = tex(makePalmBark(THREE, cnv)); tBark.repeat.set(1, 7);
      const tBan = tex(makeBananaLeaf(THREE, cnv)), tBam = tex(makeBambooSpray(THREE, cnv)), tTB = tex(makeTreeBark(THREE, cnv)); tTB.repeat.set(2, 4);
      const tLeafA = tex(makeLeafCluster(THREE, cnv, 4711)), tLeafB = tex(makeLeafCluster(THREE, cnv, 4713, [58, 98, 34])), tLeafC = tex(makeLeafCluster(THREE, cnv, 4715, [40, 78, 34]));
      const tRiceC = tex(makeRiceClump(THREE, cnv));
      const mBark = kmat({ map: tBark, roughness: 0.95 }), mFan = kmat({ map: tFan, roughness: 0.8, alphaTest: 0.4, side: THREE.DoubleSide });
      const mStem = kmat({ color: 0x6a7a3a, roughness: 0.8 }), mBan = kmat({ map: tBan, roughness: 0.65, alphaTest: 0.4, side: THREE.DoubleSide });
      const mCulm = kmat({ color: 0x8a943e, roughness: 0.6 }), mSpray = kmat({ map: tBam, roughness: 0.8, alphaTest: 0.4, side: THREE.DoubleSide });
      const mTrunk = kmat({ map: tTB, roughness: 0.95 });
      const mLeafA = kmat({ map: tLeafA, roughness: 0.85, alphaTest: 0.42, side: THREE.DoubleSide }), mLeafB = kmat({ map: tLeafB, roughness: 0.85, alphaTest: 0.42, side: THREE.DoubleSide }),
            mLeafC = kmat({ map: tLeafC, roughness: 0.85, alphaTest: 0.42, side: THREE.DoubleSide });
      const mRiceC = kmat({ map: tRiceC, roughness: 0.9, alphaTest: 0.38, side: THREE.DoubleSide });
      const V = THREE.Vector3, Y = new V(0, 1, 0);
      /* a buffer from flat arrays */
      const geoOf = (P, N, U, IDX) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); g.setIndex(IDX); g.computeBoundingSphere(); return kgeo(g); };
      /* a foliage card: four corners, normals out of `ctr` */
      const card = (B, a, b, c, d, ua, ub, ctr) => {
        const o = B.P.length / 3;
        for (const [p, uv] of [[a, [ua[0], ua[1]]], [b, [ub[0], ua[1]]], [c, [ub[0], ub[1]]], [d, [ua[0], ub[1]]]]) {
          B.P.push(p.x, p.y, p.z); const n = p.clone().sub(ctr).normalize(); n.y = n.y * 0.6 + 0.4; n.normalize(); B.N.push(n.x, n.y, n.z); B.U.push(uv[0], uv[1]);
        }
        B.I.push(o, o + 1, o + 2, o, o + 2, o + 3);
      };
      /* ---- the sugar palm: a tall dark ringed trunk, a ball of stiff fans, the dead ones hanging under them */
      const palm = (seed, o) => {
        const r = rng(seed);
        const tg = kgeo(new THREE.CylinderGeometry(o.rTop, o.rBot, o.trunk, 7, 8, true)); tg.translate(0, o.trunk / 2, 0);
        const P = tg.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = y / o.trunk; P.setX(i, P.getX(i) * (1 + 0.18 * Math.exp(-((k - 0.08) ** 2) / 0.004)) + o.bend * k * k); P.setZ(i, P.getZ(i) * (1 + 0.18 * Math.exp(-((k - 0.08) ** 2) / 0.004))); }
        tg.computeVertexNormals();
        const B = { P: [], N: [], U: [], I: [] }, ctr = new V(o.bend, o.trunk + 0.012, 0);
        const fan = (d, len, dead) => {
          let t1 = new V().crossVectors(d, Y); if (t1.lengthSq() < 1e-4) t1.set(1, 0, 0); t1.normalize();
          const roll = (r() - 0.5) * 1.0, t2 = new V().crossVectors(d, t1).normalize();
          t1.multiplyScalar(Math.cos(roll)).addScaledVector(t2, Math.sin(roll)).normalize();
          const nrm = new V().crossVectors(t1, d).normalize();
          const base = ctr.clone().addScaledVector(d, o.pet * (0.8 + r() * 0.4));
          const tip = base.clone().addScaledVector(d, len), fold = nrm.clone().multiplyScalar(len * 0.12);
          const A = base.clone().addScaledVector(t1, -len), Bq = base.clone().addScaledVector(t1, len), Cq = tip.clone().addScaledVector(t1, len), D = tip.clone().addScaledVector(t1, -len);
          const M0 = base.clone(), M1 = tip.clone().add(fold);
          A.addScaledVector(d, -len * 0.0); Cq.addScaledVector(nrm, -len * 0.08); D.addScaledVector(nrm, -len * 0.08);
          const u0 = dead ? 0.5 : 0, u1 = dead ? 1 : 0.5, um = (u0 + u1) / 2;
          card(B, A, M0, M1, D, [u0, 0.02], [um, 1], ctr); card(B, M0, Bq, Cq, M1, [um, 0.02], [u1, 1], ctr);
        };
        for (let i = 0; i < o.n; i++) {
          const el = Math.asin(Math.sin(o.elMin) + (Math.sin(o.elMax) - Math.sin(o.elMin)) * r()), az = i * 2.39996 + r() * 0.5;   // even over the sphere's band
          fan(new V(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)), o.len * (0.85 + r() * 0.3), false);
        }
        for (let i = 0; i < o.dead; i++) { const el = -1.05 - r() * 0.35, az = r() * Math.PI * 2; fan(new V(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)), o.len * 0.75, true); }
        return [{ geo: tg, mat: mBark, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mFan, m: I, leaf: true }];
      };
      const palmKit = [palm(4721, { trunk: 0.9, rTop: 0.015, rBot: 0.021, bend: 0.03, n: 40, dead: 7, len: 0.088, pet: 0.06, elMin: -0.7, elMax: 1.5 }),
                       palm(4723, { trunk: 0.86, rTop: 0.017, rBot: 0.024, bend: -0.04, n: 34, dead: 5, len: 0.094, pet: 0.06, elMin: -0.6, elMax: 1.5 }),
                       palm(4725, { trunk: 0.66, rTop: 0.026, rBot: 0.034, bend: 0.02, n: 30, dead: 4, len: 0.13, pet: 0.075, elMin: -0.45, elMax: 1.5 })];
      /* ---- the banana: a short trunk and broad torn leaves arching out and drooping */
      const banana = (seed) => {
        const r = rng(seed);
        const sg = kgeo(new THREE.CylinderGeometry(0.04, 0.055, 0.44, 7, 1, true)); sg.translate(0, 0.22, 0);
        const B = { P: [], N: [], U: [], I: [] }, ctr = new V(0, 0.55, 0);
        for (let k = 0; k < 8; k++) {
          const az = k * 2.39996 + r() * 0.4, dir = new V(Math.cos(az), 0, Math.sin(az)), side = new V(-dir.z, 0, dir.x);
          const L = 0.5 + r() * 0.22, rise = 0.32 + r() * 0.18, droop = 0.42 + r() * 0.2, y0 = 0.4 + r() * 0.06, segs = 8, o0 = B.P.length / 3;
          for (let s = 0; s <= segs; s++) {
            const t = s / segs, c = new V(0, y0, 0).addScaledVector(dir, 0.03 + t * L); c.y += rise * t - droop * t * t;
            const w = 0.11 * Math.pow(Math.sin(Math.min(1, t * 1.12 + 0.04) * Math.PI), 0.55);
            for (const sd of [-1, 1]) {
              const p = c.clone().addScaledVector(side, sd * w); p.y -= w * 0.28;
              B.P.push(p.x, p.y, p.z); const n = new V(0, 1, 0).addScaledVector(side, -sd * 0.3).normalize(); B.N.push(n.x, n.y, n.z); B.U.push(sd < 0 ? 0 : 1, t);
            }
            if (s) { const a = o0 + (s - 1) * 2; B.I.push(a, a + 1, a + 3, a, a + 3, a + 2); }
          }
        }
        return [{ geo: sg, mat: mStem, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mBan, m: I, leaf: true }];
      };
      const bananaKit = [banana(4731), banana(4733)];
      /* ---- the bamboo clump: culms leaning out of one root, sprays of narrow leaves along their tops */
      const bamboo = (seed) => {
        const r = rng(seed), culmGeos = [], B = { P: [], N: [], U: [], I: [] }, ctr = new V(0, 0.62, 0);
        for (let k = 0; k < 12; k++) {
          const az = r() * Math.PI * 2, lean = 0.05 + r() * 0.24, h = 0.72 + r() * 0.28, base = new V(Math.cos(az) * 0.03, 0, Math.sin(az) * 0.03);
          const out = new V(Math.cos(az), 0, Math.sin(az)), top = base.clone().addScaledVector(out, Math.sin(lean) * h + 0.08 * h).setY(h * Math.cos(lean));
          const mid = base.clone().addScaledVector(out, Math.sin(lean) * h * 0.35).setY(h * 0.55);
          const curve = new THREE.QuadraticBezierCurve3(base, mid, top);
          culmGeos.push(new THREE.TubeGeometry(curve, 6, 0.0055, 5, false));
          for (let j = 0; j < 6; j++) {
            const t = 0.42 + j * 0.1, p = curve.getPoint(Math.min(1, t)), s = 0.08 + r() * 0.06;
            const a1 = r() * Math.PI, t1 = new V(Math.cos(a1), 0, Math.sin(a1)), up = new V(0, 1, 0);
            const c0 = p.clone().addScaledVector(t1, -s).addScaledVector(up, -s * 0.5), c1 = p.clone().addScaledVector(t1, s).addScaledVector(up, -s * 0.5);
            card(B, c0, c1, c1.clone().addScaledVector(up, s * 1.4), c0.clone().addScaledVector(up, s * 1.4), [0, 0], [1, 1], ctr);
            const t2 = new V(-t1.z, 0, t1.x), d0 = p.clone().addScaledVector(t2, -s).addScaledVector(up, -s * 0.5), d1 = p.clone().addScaledVector(t2, s).addScaledVector(up, -s * 0.5);
            card(B, d0, d1, d1.clone().addScaledVector(up, s * 1.4), d0.clone().addScaledVector(up, s * 1.4), [0, 0], [1, 1], ctr);
          }
        }
        /* the culms into one geometry */
        let nv = 0, ni = 0; for (const g of culmGeos) { nv += g.attributes.position.count; ni += g.index.count; }
        const CP = [], CN = [], CU = [], CI = []; let off = 0;
        for (const g of culmGeos) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { CP.push(p.getX(i), p.getY(i), p.getZ(i)); CN.push(n.getX(i), n.getY(i), n.getZ(i)); CU.push(u.getX(i), u.getY(i)); } for (let i = 0; i < g.index.count; i++) CI.push(g.index.getX(i) + off); off += p.count; g.dispose(); }
        void nv; void ni;
        return [{ geo: geoOf(CP, CN, CU, CI), mat: mCulm, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mSpray, m: I, leaf: true }];
      };
      const bambooKit = [bamboo(4741), bamboo(4743)];
      /* ---- the broadleaf: a trunk (buttressed, for the takhian), limbs, and a crown of leaf clusters in its own shape */
      const broadleaf = (seed, o, mLeaf) => {
        const r = rng(seed);
        const tg = kgeo(new THREE.CylinderGeometry(o.rTop, o.rBot, o.trunk, 9, 6, true)); tg.translate(0, o.trunk / 2, 0);
        const P = tg.attributes.position; for (let i = 0; i < P.count; i++) { const k = P.getY(i) / o.trunk, fl = 1 + (o.flare || 0) * Math.exp(-k * 9); P.setX(i, P.getX(i) * fl + o.lean * k * k); P.setZ(i, P.getZ(i) * fl); }
        tg.computeVertexNormals();
        const parts = [tg];
        for (let k = 0; k < o.limbs; k++) {
          const az = k / o.limbs * Math.PI * 2 + r() * 0.5, y0 = o.trunk * (0.7 + r() * 0.25), out = new V(Math.cos(az), 0, Math.sin(az));
          const a = new V(o.lean * 0.6, y0, 0), b = a.clone().addScaledVector(out, o.cr * (0.45 + r() * 0.3)).setY(o.cy + (r() - 0.3) * o.ch * 0.6);
          parts.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).setY(y0 + (b.y - y0) * 0.8), b), 4, o.rTop * 0.55, 5, false));
        }
        const LP = [], LN = [], LU = [], LI = []; let off = 0;
        for (const g of parts) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { LP.push(p.getX(i), p.getY(i), p.getZ(i)); LN.push(n.getX(i), n.getY(i), n.getZ(i)); LU.push(u.getX(i), u.getY(i)); } for (let i = 0; i < g.index.count; i++) LI.push(g.index.getX(i) + off); off += p.count; if (g !== tg) g.dispose(); }
        const B = { P: [], N: [], U: [], I: [] }, ctr = new V(o.lean, o.cy, 0);
        for (let k = 0; k < o.cards; k++) {
          const u1 = r() * 2 - 1, th = r() * Math.PI * 2, rr = Math.cbrt(r()) * 0.92, s1 = Math.sqrt(1 - u1 * u1);
          const p = new V(o.lean + Math.cos(th) * s1 * o.cr * rr, o.cy + u1 * o.ch * rr, Math.sin(th) * s1 * o.cr * rr);
          const s = o.card * (0.75 + r() * 0.5), a1 = r() * Math.PI, t1 = new V(Math.cos(a1), 0, Math.sin(a1)), t2 = new V(-t1.z, 0, t1.x), tilt = (r() - 0.5) * 0.8;
          const up = new V(0, Math.cos(tilt), Math.sin(tilt));
          for (const tt of [t1, t2]) {
            const c0 = p.clone().addScaledVector(tt, -s).addScaledVector(up, -s), c1 = p.clone().addScaledVector(tt, s).addScaledVector(up, -s);
            card(B, c0, c1, c1.clone().addScaledVector(up, 2 * s), c0.clone().addScaledVector(up, 2 * s), [0, 0], [1, 1], ctr);
          }
        }
        return [{ geo: geoOf(LP, LN, LU, LI), mat: mTrunk, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mLeaf, m: I, leaf: true }];
      };
      const broadKit = [broadleaf(4751, { trunk: 0.62, rTop: 0.016, rBot: 0.03, flare: 1.4, lean: 0.02, limbs: 6, cy: 0.74, cr: 0.21, ch: 0.24, cards: 120, card: 0.07 }, mLeafA),   // the takhian: tall, a high narrow crown
                        broadleaf(4753, { trunk: 0.38, rTop: 0.03, rBot: 0.05, flare: 0.5, lean: -0.03, limbs: 7, cy: 0.66, cr: 0.62, ch: 0.2, cards: 150, card: 0.11 }, mLeafB), // the rain tree: a wide low umbrella
                        broadleaf(4755, { trunk: 0.32, rTop: 0.035, rBot: 0.05, flare: 0.4, lean: 0.02, limbs: 5, cy: 0.62, cr: 0.42, ch: 0.34, cards: 120, card: 0.12 }, mLeafC)]; // the mango: round and dense
      /* ---- young rice: two cards crossed, the blades fanning out of the water */
      const riceG = (() => { const B = { P: [], N: [], U: [], I: [] }, ctr = new V(0, -2, 0);
        for (const a of [0, Math.PI / 2]) { const t = new V(Math.cos(a), 0, Math.sin(a)); const c0 = new V().addScaledVector(t, -0.45), c1 = new V().addScaledVector(t, 0.45); card(B, c0, c1, c1.clone().setY(1), c0.clone().setY(1), [0, 0], [1, 1], ctr); }
        return geoOf(B.P, B.N, B.U, B.I); })();
      const riceKit = [[{ geo: riceG, mat: mRiceC, m: I, leaf: true }]];

      /* ---- WHERE THEY STAND */
      const r = rng(4761), WY = CMP.WATER_Y;
      const inCompound = (x, z) => x > -22 && x < 20 && z > -19 && z < 13.6;
      const onRoad = (z) => z > 14.2 && z < 27.6;
      /* palms: along the bunds and scattered on them, out to the edge of the water; and the compound's own */
      const palms = [
        { x: -18.2, z: -14.6, h: 15, kind: 0, always: true }, { x: 16.4, z: -14.2, h: 13.5, kind: 1, always: true },
        { x: -18.6, z: 6.6, h: 12, kind: 0, always: true }, { x: 16.8, z: 9.2, h: 16, kind: 0, always: true },
        { x: -5.8, z: 13.8, h: 9, kind: 2, always: true }, { x: 6.2, z: 12.8, h: 14, kind: 1, always: true },
        { x: -19.8, z: -4.0, h: 11, kind: 2 }, { x: 18.6, z: -5.6, h: 7.5, kind: 2 }
      ];
      const bunds = [];
      for (const zz of [-32, -55, -80, 40, 62, 86]) bunds.push([-120, zz, 120, zz]);
      bunds.push([-60, -18.5, 60, -18.5]);
      for (const xx of [-24, -48, -74, -100, 22, 46, 70, 96]) { bunds.push([xx, -110, xx, -17]); bunds.push([xx, 27, xx, 110]); }
      for (const [x0, z0, x1, z1] of bunds) {
        const L = Math.hypot(x1 - x0, z1 - z0);
        for (let s = r() * 10; s < L; s += 13 + r() * 24) {
          const x = x0 + (x1 - x0) * s / L + (r() - 0.5) * 0.6, z = z0 + (z1 - z0) * s / L + (r() - 0.5) * 0.6;
          if (Math.hypot(x, z - 6) > 126 || inCompound(x, z) || onRoad(z)) continue;
          if (r() < 0.45) continue;
          palms.push({ x, z, y: WY + 0.1, h: 9 + r() * 10, kind: r() < 0.72 ? (r() < 0.5 ? 0 : 1) : 2 });
        }
      }
      for (const zz of [15.3, 26.7]) for (let x = -140; x < 140; x += 11 + r() * 16) {       // along the road's feet, for the drive in
        if (Math.abs(x) < 9 || Math.abs(x + 48) < 4 || Math.abs(x - 44.5) < 4) continue;
        palms.push({ x: x + (r() - 0.5) * 2, z: zz + (r() - 0.5) * 0.8, y: WY + 0.05, h: 10 + r() * 8, kind: r() < 0.75 ? (r() < 0.5 ? 0 : 1) : 2 });
      }
      for (let k = 0; k < 14; k++) {                         // the small groups out in the open paddies, two or three together
        const a = r() * Math.PI * 2, d = 30 + r() * 90, cx = Math.cos(a) * d, cz = 6 + Math.sin(a) * d;
        if (inCompound(cx, cz) || onRoad(cz)) continue;
        for (let j = 0; j < 1 + (r() * 3 | 0); j++) palms.push({ x: cx + (r() - 0.5) * 7, z: cz + (r() - 0.5) * 7, y: WY, h: 8 + r() * 11, kind: r() < 0.7 ? 0 : 2 });
      }
      /* (v24.14) CHAD'S PALMS — "Palm Trees" by ElectroNick (Sketchfab, CC BY 4.0): its two palms, each baked to the
         one-metre contract (tools/preptree.mjs), stand in all 117 of the places the code-built sugar palms stood. The near
         ones — the compound's own, everything within 40 m of the yard, and the road's where the drive in passes them — are
         every triangle (15,207 and 8,912); the fields' are the same two palms cut for their distance (about 5,000 each: a
         frond is a strip of cards, which a simplifier cannot take under two triangles). The spot's kind 0 and 1 are the
         two palms and the young kind 2 is the first again. The code-built kit is the fallback, used only if a file never
         lands (v4.7: a failed download costs a nicer tree, never the landscape) */
      const palmNear = (p) => p.always || Math.hypot(p.x, p.z) < 40 || (Math.abs(p.z - 21) < 7 && Math.abs(p.x) < 60);
      yard.stands.push(plantTrees(worldC, palms.filter(palmNear), { kit: modelKit(['e4palm1', 'e4palm2'], palmKit), seed: 21, lowKeep: 0.6, shadow: false }));
      yard.stands.push(plantTrees(worldC, palms.filter(p => !palmNear(p)), { kit: modelKit(['e4palm1far', 'e4palm2far'], palmKit), seed: 22, lowKeep: 0.5, shadow: false }));
      /* bananas: behind and beside the house, by the spirit house, behind the room */
      const bananas = [];
      const clump = (cx, cz, n, y = 0) => { for (let j = 0; j < n; j++) bananas.push({ x: cx + (r() - 0.5) * 2.2, z: cz + (r() - 0.5) * 2.0, y, h: 2.4 + r() * 1.5, kind: j % 2 }); };
      clump(-14.5, -12.3, 4); clump(-10.5, -12.4, 3); clump(-15.2, -2.0, 3); clump(-7.2, 6.6, 3); clump(12.8, -12.4, 3); clump(-15.0, 3.5, 2); clump(13.2, -1.0, 2);
      /* (v24.14) Chad's banana tree — "Banana Tree" by Garecra (Sketchfab, CC BY 4.0), baked to the contract with its own
         leaf cut-offs (preptree KEEPCUT); the code-built banana the fallback */
      yard.stands.push(plantTrees(worldC, bananas, { kit: modelKit(['e4banana'], bananaKit), seed: 23, lowKeep: 0.7, shadow: true }));
      /* bamboo at the back corners and the sides, outside the fence. (v24.19) The bamboo and the three broadleaves are
         generated models — a reference image of each on white (GPT Image, Higgsfield), checked, then Meshy's image-to-3D
         at its best settings and its remesh (Chad's workflow, 30 Oct 2026), prepared by tools/prepmeshy.mjs to the stand's
         one-metre contract with the trunk on the origin (masters/v24.19/make.sh); the code-built kits are the fallback,
         used only if a file never lands (v4.7) */
      yard.stands.push(plantTrees(worldC, [{ x: -17.6, z: -14.2, y: -0.15, h: 8.5, always: true }, { x: 15.8, z: -15.0, y: -0.15, h: 9.5, always: true },
                                            { x: 17.6, z: -2.4, y: -0.15, h: 7.5 }, { x: -18.4, z: 1.8, y: -0.15, h: 8 }], { kit: modelKit(['e4bamboo'], bambooKit, { twoSided: true, rough: 1.74 }), seed: 25, lowKeep: 0.6, shadow: false }));
      /* the takhian behind the sala, the rain tree over the cars, a mango by the house; rain trees along the road. The
         takhian's cloths and dresses are fitted to whichever trunk landed (yard.dressTakhian, the compound's) */
      const broadModel = modelKit(['e4takhian', 'e4raintree', 'e4mango'], broadKit, { twoSided: true, rough: 1.74 });
      broadModel.then(kinds => yard.dressTakhian && yard.dressTakhian(kinds && kinds[0]));
      /* (v24.27, Chad: "one of the trees have very blocky looking leaves") the yard's own rain tree and mango — the two he
         stands under — are Meshy's remesh of the same trees at 120k (masters/v24.19/make.sh): at 30k the remesher turned
         their crowns into big flat shards; at 120k they are leaves again. Kinds 3 and 4 of the same stand, so every tree's
         dealing (turn, lean, size) is the one it always had; the fields' six keep the 30k files (six of them at 120k would
         add 0.45 M triangles for trees 30-100 m away), and a spot whose file never lands keeps its 30k tree */
      const nearModel = Promise.all([broadModel, modelKit(['e4raintreehd', 'e4mangohd'], null, { twoSided: true, rough: 1.74 })])
        .then(([b, hd]) => b ? [...b, (hd && hd[0]) || b[1], (hd && hd[1]) || b[2]] : b);
      yard.stands.push(plantTrees(worldC, [{ x: CMP.TAKHIAN.x, z: CMP.TAKHIAN.z, h: 19, kind: 0, ry: 0.4, always: true },
                                            { x: CMP.RAINTREE.x, z: CMP.RAINTREE.z, h: 10.5, kind: 3, ry: 1.2, always: true },
                                            { x: CMP.MANGO.x, z: CMP.MANGO.z, h: 8, kind: 4, ry: 2.1, always: true },
                                            { x: -58, z: 29, y: WY, h: 11, kind: 3 }, { x: 31, z: 30, y: WY, h: 9, kind: 2 }, { x: 84, z: 29.5, y: WY, h: 12, kind: 1 },
                                            { x: -96, z: 30, y: WY, h: 10, kind: 2 }, { x: -30, z: -40, y: WY, h: 9, kind: 2 }, { x: 52, z: -46, y: WY, h: 10, kind: 1 }],
                                          { kit: nearModel, seed: 27, shadow: true }));
      /* (v24.19) two water buffalo standing in the paddy beside the road, for the opening film's huge wide (O5): its lens
         looks east along the dyke and holds them in the water on its left, on a phone's narrow frame too (about 7° off its
         axis, 43 m out); generated (a GPT Image reference on white, then Meshy's image-to-3D), standing still as a buffalo
         in a field does, the water to the hock */
      for (const [x, z, ry, sc] of [[-88, 12.4, 0.2, 1], [-83.6, 10.6, 2.75, 0.9]])
        parseOnce('e4buffalo').then(({ scene: bs }) => {
          if (!alive) return;
          const b = bs.clone(true); b.position.set(x, WY - 0.12, z); b.rotation.y = ry; b.scale.setScalar(sc);
          b.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
          worldC.add(b);
        }).catch(err => { console.warn('e4buffalo failed to load', err); if (ctx.loadFail) ctx.loadFail('e4buffalo', err); });
      /* young rice in rows on the near paddies, round the mound (the far paddies carry it in the water's own sheet) */
      const rice = [];
      const band = (x0, x1, z0, z1) => { for (let z = z0; z < z1; z += 0.62) for (let x = x0; x < x1; x += 0.55) { if (r() < 0.12) continue; rice.push({ x: x + (r() - 0.5) * 0.12, z: z + (r() - 0.5) * 0.1, y: WY - 0.02, h: 0.48 + r() * 0.12 }); } };
      band(-23, 21, -21.8, -16.6); band(-25, -19.6, -16.6, 12.6); band(17.6, 23, -16.6, 12.6); band(-23, -6.4, 12.4, 15.6); band(6.4, 23, 12.4, 15.6);
      yard.stands.push(plantTrees(worldC, rice, { kit: riceKit, seed: 29, lowKeep: 0.45, shadow: false }));
      /* v35.0 (31 Dec 2026, Chad's R363) · THE FIELDS THE ROAD GOES THROUGH. Their rice was a picture of green marks laid flat on the water, out to the horizon, and the road's bank a ramp with a
         blurred green on it: from the car, and from the lens that lies in the field as the pickup goes by, a patterned floor. Young rice stands in its rows now with the sky's water between them,
         whole plants where that lens passes, grass on the banks and on the dykes between the fields (src/props/rice.mjs); and the rain tree the lens goes behind is the yard's own full one. */
      if (ctx.props && ctx.props.rice) {
        const y9 = WY - 0.02, F9 = yard.rice, not = [[-58, 29, 2.7], [31, 30, 1.6], [84, 29.5, 2.4], [-96, 30, 1.6], [-88, 12.4, 1.1], [-83.6, 10.6, 1.1]].map(([x, z, q]) => [x - q, z - q, x + q, z + q]);
        for (const [x0, z0, x1, z1] of yard.bunds) if (Math.abs(x1 - x0) < Math.abs(z1 - z0)) { const at = (z) => x0 + (x1 - x0) * Math.min(1, Math.max(0, (z - z0) / (z1 - z0))); for (let z = 26; z < 39; z += 3) if (z0 < z + 3 && z1 > z) not.push([Math.min(at(z), at(z + 3)) - 0.42, z, Math.max(at(z), at(z + 3)) + 0.42, z + 3]); }
        const G9 = ctx.props.rice(worldC, { y: y9, h: 0.36, not, plants: [{ x: [-80, -34], z: [29.75, 32.9], gap: 0.33 }], fields: [
          { x: [F9[0][0], F9[0][2]], z: [F9[0][1] + 0.2, 29.5], gap: 0.36, across: 1.2 }, { x: [F9[0][0], F9[0][2]], z: [33.2, 38], gap: 0.6, across: 1.2 },
          ...[1, 2].flatMap(i => [{ x: [F9[i][0], F9[i][2]], z: [5, 15.1], gap: 0.36, across: 1.2 }, { x: [F9[i][0], F9[i][2]], z: [-16.4, 4.6], gap: 0.75, across: 1.6 }])] });
        const RD9 = 0.8, FT9 = WY - 0.08, on9 = (z, s) => [0.15, 0.26, 0.37, 0.48, 0.59, 0.7, 0.81, 0.92].map(k => [z + s * 1.9 * k, RD9 + (FT9 - RD9) * k]);
        ctx.props.bank(worldC, { x: [-150, 150], lines: on9(24.4, 1), h: 0.17 });
        ctx.props.bank(worldC, { x: [-150, 150], lines: on9(17.6, -1), h: 0.17, seed: 4, not: [[-34, 15, 40, 18]] });
        if (G9) for (const m of yard.waterMats) m.uniforms.uRowsOn.value = 1;
      }
      /* grass where nobody walks: tufts along the inside of the fence, round the trees' feet (the rice's cards, dried) */
      const mGrassT = kmat({ map: tRiceC, color: 0xb0a878, roughness: 0.95, alphaTest: 0.38, side: THREE.DoubleSide });
      const grassKit = [[{ geo: riceG, mat: mGrassT, m: I, leaf: true }]];
      const tufts = [], FN = CMP.FENCE, GH = GATE.w / 2;
      const strip = (x0, z0, x1, z1, n, spread) => { for (let k = 0; k < n; k++) { const u = r(); tufts.push({ x: x0 + (x1 - x0) * u + (r() - 0.5) * spread, z: z0 + (z1 - z0) * u + (r() - 0.5) * spread, h: 0.22 + r() * 0.22 }); } };
      strip(FN.x0 + 0.5, FN.z0 + 0.5, FN.x0 + 0.5, FN.z1 - 0.5, 40, 0.9); strip(FN.x1 - 0.5, FN.z0 + 0.5, FN.x1 - 0.5, FN.z1 - 0.5, 40, 0.9);
      strip(FN.x0 + 0.5, FN.z0 + 0.5, FN.x1 - 0.5, FN.z0 + 0.5, 60, 0.9);
      strip(FN.x0 + 0.5, FN.z1 - 0.6, -GH - 0.6, FN.z1 - 0.6, 26, 0.6); strip(GH + 0.6, FN.z1 - 0.6, FN.x1 - 0.5, FN.z1 - 0.6, 22, 0.6);
      strip(-3.3, 9.7, -3.3, 13.4, 14, 0.5); strip(3.3, 9.7, 3.3, 13.4, 12, 0.5);           // the lane's shoulders, where its edge met the bank
      for (const T of [CMP.TAKHIAN, CMP.RAINTREE, CMP.MANGO]) for (let k = 0; k < 14; k++) { const a = r() * Math.PI * 2, d = 0.9 + r() * 1.7; tufts.push({ x: T.x + Math.cos(a) * d, z: T.z + Math.sin(a) * d, h: 0.2 + r() * 0.22 }); }
      yard.stands.push(plantTrees(worldC, tufts, { kit: grassKit, seed: 31, lowKeep: 0.5, shadow: false }));
    }

    /* ============================================== THE FILM SETS (CP6, §4.0, §4.7, §4.8, §6.2)
       Places seen only in films: his shop at dawn in a Singapore neighbourhood mall (World S, x −250: the opening's
       shutter, ledger and message, and the coda's grey morning), the taxi home in the rain (World T, x −500: the coda's
       rear seat), and Pong's pickup from the inside (a cabin carried by the pickup in World C, for the drive in and the
       endings' drives). Built in code, every surface this chapter's own; lit by the presets and painted glows (v15.1). */
    const SHOP = { x0: -2.4, x1: 2.4, z0: -3.2, z1: 3.0, H: 3.0 };          // the unit, local to World S (its shutter at z1)
    const COR = { x0: -12, x1: 12, z0: 3.0, z1: 8.2, H: 3.6 };          // the mall's corridor outside it
    const COUNTER = { x0: -1.5, x1: 1.5, z: -1.55, h: 1.0, d: 0.6 };        // his counter (its customer face at z + d/2)
    /* (v24.22) the shop as a shop: the display inside the counter (its tray's floor, its compartments), the altar on the
       back wall behind him (its cabinet and three tiers stepping up and back, the Buddha on the top one), the statue
       shelves either side of it; on the counter's glass his laptop (its screen's UV island measured off the file: u
       −0.0033…1.0044, v −0.3276…1.3144, so repeat and offset put the whole canvas on the glass), his notebook, his pen */
    const DISPLAY = { floor: 0.52, rows: 5, cols: 28 };       // (v24.22: a dealer's compartments, 10.5 × 10.8 cm — 3 × 16 read as a tray of empty boxes)
    const SHRINE = { w: 1.2, h: 0.95, d: 0.5, tiers: [{ w: 1.2, h: 0.16, d: 0.48, y: 0.95 }, { w: 0.9, h: 0.2, d: 0.32, y: 1.11 }, { w: 0.56, h: 0.2, d: 0.2, y: 1.31 }] };
    const BU = { x0: 0.8, x1: 2.36, d: 0.34, H: 2.06, base: 0.9, ys: [1.30, 1.68] };   // (v24.22) the back wall's two display units: their inner and outer x, depth, height, the cupboard's top, the shelves
    const LAP = { x: -0.15, z: COUNTER.z - 0.06, ry: -Math.PI / 2 + 0.1, uv: [0.99236, 0.60901, 0.003275, 0.19951] };
    const BOOK_AT = { x: 0.98, z: COUNTER.z - 0.05 }, PEN_AT = { x: 1.3, z: COUNTER.z - 0.02 };
    const shop = { u: 0, uFrom: 0, uTo: 0, t0: 0, t1: 0, curtain: null, curTex: null, bar: null, spill: null, spillMat: null,
                   leds: [], ledK: 1, ledFrom: 1, ledTo: 1, l0: 0, l1: 0, phone: null, phoneOn: 0, ledger: null, pen: null,
                   lap: null, lapOn: 0, lapWed: 1, lapBar: 1, stockCount: 0 };      // (v24.22: his laptop's sales, the stock stood)
    /* (v24.33: d, the street driven — buildTaxiStreet) */
    const taxi = { wipers: [], wipe: true, glass: [], sweep: [], sweepU: { value: 9 }, meter: null, last: 0, d: 0 };
    const cab = { root: null, glass: [], garland: null, show: false, drops: 0, last: 0, swing: 0 };
    /* (v24.18) the model's cab (Chad's Rivian, its wheel on the right): the driver's seat pan, measured off the file along
       the seat's centre line, and the passenger's eye a seated man's 0.74 m over his own seat pan, his head back with the
       backrest — the drawn cab's numbers were 0.42 / 0.76 / an eye at (−0.42, 1.50, 0.08) */
    const CAB_SEAT = { x: 0.385, z: -0.17, top: 0.81 }, CAB_EYE = [-0.385, 1.55, 0.0];

    /* rain on glass: beads born at random, swelling, sliding a little and gone — each one a small lens, dark at its rim
       and lit at its top where it catches the light. Unlit and transparent, over whatever is behind the glass. */
    /* CP6, from the photographs: one grid of tiny beads read as a starfield, not water. Two layers on two different
       grids (no lattice shows), bigger beads, and each one drawn as the small lens it is — a darker body, the light
       gathered in a crescent at its foot (what lies behind it, upside down) and a point of light at its top — sliding
       along `dir` (the wind and the weight: back and down on a side window) and leaving its wet path behind it. */
    function rainGlassMat(o = {}) {
      const m = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uK: { value: o.k == null ? 1 : o.k }, uCells: { value: new THREE.Vector2(o.cx || 24, o.cy || 14) },
                    uHi: { value: new THREE.Color(o.hi == null ? 0xd8e4f0 : o.hi) }, uSlide: { value: o.slide == null ? 0.18 : o.slide },
                    uRate: { value: o.rate == null ? 0.07 : o.rate }, uDark: { value: o.dark == null ? 0.35 : o.dark },
                    uDir: { value: new THREE.Vector2(...(o.dir || [0, -1])).normalize() } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: [
          'uniform float uTime, uK, uSlide, uRate, uDark; uniform vec2 uCells, uDir; uniform vec3 uHi; varying vec2 vUv;',
          'float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
          'float seg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }',
          'void main() {',
          '  vec4 acc = vec4(0.0);',
          '  for (int k = 0; k < 2; k++) {',                                    // two layers, each on its own grid
          '    float fk = float(k);',
          '    vec2 g = vUv * uCells * (1.0 - 0.27 * fk) + fk * vec2(0.5, 0.37);',
          '    vec2 cid = floor(g) + fk * 17.0; vec2 f = fract(g);',
          '    float r0 = h1(cid), r1 = h1(cid + 3.1), r2 = h1(cid + 7.7), r3 = h1(cid + 11.3);',
          '    if (r3 > uK) continue;',
          '    float life = fract(uTime * uRate * (0.6 + r2) + r0);',
          '    float run = uSlide * life * life;',
          '    vec2 c0 = vec2(0.5) - uDir * uSlide * 0.5 + (vec2(r1, r2) - 0.5) * 0.18;',   // its whole path stays inside the cell
          '    vec2 c = c0 + uDir * run;',
          '    float rad = (0.08 + 0.12 * r0 + 0.1 * r0 * r0 * r0) * smoothstep(0.0, 0.08, life);',
          '    vec2 d = (f - c) / max(rad, 0.001);',
          '    float dist = length(d);',
          '    float body = 1.0 - smoothstep(0.78, 1.0, dist);',
          /* a drop is a small lens: the light behind it comes through INVERTED, so its lower part is lit — a soft fill,
             never a line — and a thin glint runs along its upper rim. CP9, by photograph: a round highlight dot over a
             thin bright crescent drew a smiling face in every drop on the taxi's window */
          '    float fill = smoothstep(-0.25, 0.95, -d.y) * (1.0 - smoothstep(0.5, 0.95, dist)) * body;',
          '    float rim = smoothstep(0.58, 0.8, dist) * (1.0 - smoothstep(0.82, 0.97, dist));',
          '    float glint = rim * smoothstep(0.3, 0.95, dot(d / max(dist, 1e-3), vec2(-0.6, 0.8)));',
          '    float fade = 1.0 - smoothstep(0.8, 1.0, life);',
          '    float tr = (1.0 - smoothstep(0.012, 0.03, seg(f, c0, c))) * smoothstep(0.03, 0.15, run);',
          '    vec3 col = mix(uHi * 0.3, uHi * clamp(fill * 0.8 + glint * 1.15, 0.0, 1.0), body);',
          '    float a = body * clamp(fill * 0.45 + glint * 0.85 + uDark * (0.45 + 0.55 * smoothstep(0.55, 1.0, dist)), 0.0, 1.0);',
          '    a = max(a, tr * 0.28) * fade;',
          '    acc.rgb = mix(acc.rgb, col, a); acc.a = max(acc.a, a);',
          '  }',
          '  if (acc.a < 0.01) discard;',
          '  gl_FragColor = acc;',
          '}'].join('\n'),
        transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false
      });
      mats.push(m); return m;
    }

    /* HIS SHOP AS SUCH A SHOP REALLY IS, AND THE MALL ROUND IT (1 Jan 2027, Chad's R391 and R392: "I still dont see a big enough visual upgrade you promised"; "Many chapters still look bad"; R363). Modelled from photographs of the amulet and Buddhist shops of Fu Lu Shou Complex (masters/up/e4c2/shop/shop.py): polished tiles, lit
       cases behind sliding glass, the glass counter of red compartments on its white fluted front, the gilt altar with its garlands, his cloths, frames and prints, the corridor between its stone piers under its long light, and the clock shop, the provision shop, the goldsmith, the tailor and the prayer goods behind their fronts. Every wall, shelf,
       tier, frame, stool, sign and shutter stands where his stood; what stood for each is laid aside, never taken out, and comes back if the file never lands. His amulets, his laptop, book and phone, the carton, the flowers and everybody in it stay his.
       Its light was followed once for each of its lamps apart (the cases, the ceiling, the mall by day, the corridor at night): `hour()` turns each as the chapter's own numbers stand on that frame: the cases' and the ceiling's switch, how far the shutter is up, day or night, and how strong the chapter's own sky burns (its seven hours, each with
       its level here, so that a change of hour eases as his does) */
    let ownHour = null;
    function ownShop(S0, o) {
      const P = ctx.props; if (!P || !P.place) return;
      const K = o.key, X = o.levels, sky9 = (() => { let r = S0; while (r.parent) r = r.parent; let h = null; r.traverse(q => { if (q.isHemisphereLight && !h) h = q; }); return h; }), curtain = [];
      /* the shutter itself: slats, each with its belly and its shade, one over another from the bar up; those that have gone up into the housing are not drawn */
      const PITCH = 0.0745, slats = (face) => { const Q = [[0, 0], [0.005, 0.004], [0.018, 0.0095], [0.037, 0.0125], [0.056, 0.0095], [0.069, 0.004], [0.0745, 0]], p = [], n = [], uv = [], ix = [], W2 = 2.19;
        Q.forEach(([y, z], i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], dy = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dy, dz); for (const s of [-1, 1]) { p.push(s * W2, y, z * (face > 0 ? 1 : -0.72)); n.push(0, -dz / l * (face > 0 ? 1 : 0.72), face * dy / l); uv.push(s * 5, y / PITCH); } });
        for (let i = 0; i < Q.length - 1; i++) { const a = i * 2; face > 0 ? ix.push(a, a + 1, a + 3, a, a + 3, a + 2) : ix.push(a, a + 3, a + 1, a, a + 2, a + 3); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g; };
      const shade = (() => { const [c, x] = cnv(16); c.height = 128; const gr = x.createLinearGradient(0, 128, 0, 0); for (const [k, v] of [[0, 92], [0.05, 120], [0.14, 176], [0.42, 196], [0.66, 214], [0.84, 196], [0.95, 138], [1, 88]]) gr.addColorStop(k, `rgb(${v - 4},${v},${v + 3})`); x.fillStyle = gr; x.fillRect(0, 0, 16, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; })();
      P.place(S0, K, { light: [K + 'a', K + 'b', K + 'c'], mix: [K + 'am', K + 'bm', K + 'cm'], shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: X.top, film: X.film, paints: X.paints, hush: X.hush || null, who: 0.62, shine: X.shine, lamp: 1,
        boxes: [[[SHOP.x0, -0.01, SHOP.z0], [SHOP.x1, SHOP.H, SHOP.z1 - 0.01], [0, 1.45, 0.4]], [[COR.x0, -0.01, COR.z0 - 0.01], [COR.x1, COR.H, COR.z1 + 0.02], [0, 1.55, 5.6]]], with: () => o.old, then: (g, U) => {
        const shut = []; g.traverse(q => { if (q.isMesh && /^place:nshut/.test(q.name)) shut.push(q); }); const hemi = sky9();
        for (const f of [1, -1]) { const m = new THREE.MeshStandardMaterial({ map: shade, color: new THREE.Color(0.70, 0.74, 0.80), roughness: 0.5, metalness: 0.1 });      /* (his shutter is a cool grey: mine stood lighter and cream) */ const I = new THREE.InstancedMesh(slats(f), m, 39); I.name = 'place:slats'; I.frustumCulled = false; I.position.z = SHOP.z1; S0.add(I); const V = P.stood(I, { film: X.film, sun: [0, 1, 0], power: 0.0001, env: K + 'env', vis: 0, back: 0.25 });      /* (painted slats: what the room gives back in them stood twice as bright as his shutter) */ curtain.push([I, V, f]); mats.push(m); }
        const barU = shop.bar ? P.stood(shop.bar, { film: X.film, sun: [0, 1, 0], power: 0.0001, env: K + 'env', vis: 0 }) : null; if (shop.curtain) P.aside(shop.curtain);
        let was = ''; const mm = new THREE.Matrix4(), at = (T, h) => { let i = 0; while (i < T.length - 1 && T[i + 1][0] <= h) i++; const a = T[i], b = T[Math.min(i + 1, T.length - 1)], k = b === a ? 0 : Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0]))); return a.slice(1).map((v, j) => v + (b[1 + j] - v) * k); };
        const hour = () => { const s = o.state(), h = hemi ? hemi.intensity : 1, sig = [s.led, s.ceil, s.night ? 1 : 0, s.u, h].map(v => (+v).toFixed(3)).join(); if (sig === was) return; was = sig;
          const [e, r, gg, b, ml, nt, ld, cu] = at(X.hours, h), tone = [r * e, gg * e, b * e], c = (k, t) => [tone[0] * k * (t ? t[0] : 1), tone[1] * k * (t ? t[1] : 1), tone[2] * k * (t ? t[2] : 1)], N = [0.72, 0.86, 1.18], u9 = Math.max(0, Math.min(1, s.u)), q9 = Math.min(1, u9 / 0.18), up = 0.33 * q9 * q9 * (3 - 2 * q9) + 0.67 * Math.pow(u9, 1.1),      /* (his shop stood bright and its floor white with the shutter a third of the way up: mine lay at a third of it, 2 Jan 2027) */ day = s.night ? 0 : 1, led = (0.02 + 0.98 * s.led) * ld, cl = 0.01 + 0.99 * Math.max(s.ceil, day * 0.95 * up * (1 - s.led));      // (the morning that comes in under his shutter fills the shop before he has found the switch, as in his own picture of it)
         
          const mIn = c((day ? ml * X.w[2] : nt * X.w[2]) * up, day ? null : N), L = c(led * X.w[0]), C = c(cl * X.w[1]), B = X.pageB, out = c((0.5 * led * X.w[0] + 0.5 * cl * X.w[1]) * B * (0.15 + 0.85 * up)), md = c(day * ml * X.w[2] * B), nn = c((s.night ? nt : 0) * X.w[3] * B, N);
          const avg = (led * X.w[0] * 0.45 + cl * X.w[1] * 0.35 + (day ? ml * X.w[2] : 0) * up * 0.2), zero = [0, 0, 0];
          U.lamps({ pages: [[L, C, mIn], [out, md, nn], [zero, zero, c((s.night ? nt : 0) * X.w[3] * X.pageC, N)]], back: [c(avg), c(day * ml * X.w[2] * 0.8 + (s.night ? nt * 0.12 : 0) + 0.06 * led * up, s.night ? N : null)],
            lit: { led: c(Math.max(0.03, s.led * ld)), ceil: c(Math.max(0.05, s.ceil)), mall: c(day ? ml : 0.015), both: c(day ? ml : 0.55 * nt), sign: c(day ? ml : 0.20), nite: zero } });
          if (U.hush) U.hush.value.z = 0.08 + 0.92 * cl;      /* (his ceiling goes dark with its lamps: 2 Jan 2027, R360) */
          for (const q of shut) q.visible = !!s.night;
          const hC = Math.max(0.02, 2.8 * (1 - s.u)), n = Math.min(39, Math.ceil(hC / PITCH)); for (const [I, V, f] of curtain) { I.count = n; for (let i = 0; i < n; i++) I.setMatrixAt(i, mm.makeTranslation(0, 2.8 - hC + 0.05 + i * PITCH, 0)); I.instanceMatrix.needsUpdate = true; I.visible = s.u < 0.995;
            const q = f > 0 ? c(day ? 0.52 * ml : 0.5 * cu, day ? null : N) : c(cu + 0.30 * cl); V.up.value.set(q[0], q[1], q[2]); V.low.value.set(q[0] * 0.8, q[1] * 0.8, q[2] * 0.8); }
          if (barU) { const q = c(0.10 + 0.2 * cl + (day ? 0.25 * ml : 0.02)); barU.up.value.set(...q); barU.low.value.set(q[0] * 0.6, q[1] * 0.6, q[2] * 0.6); } };
        ownHour = hour; U.follow = hour; U.levels = X; U.again = () => { was = ''; hour(); }; U.now = () => ({ ...o.state(), h: hemi ? +hemi.intensity.toFixed(3) : 1 }); hour(); } });
    }
    /* ---------------------------------------------------- WORLD S · HIS SHOP AT DAWN (O1–O4, K2–K3) */
    function buildShop() {
      const S0 = worldS;
      const mesh = (g, m, x, y, z, p = S0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.receiveShadow = true; p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = S0) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      const pl = (w, h, m, x, y, z, rx = 0, ry = 0, p = S0) => { const o = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z, p); o.rotation.set(rx, ry, 0); return o; };
      const tTer = tex(makeTerrazzo(THREE, cnv)); tTer.repeat.set((COR.x1 - COR.x0) / 1.2, (COR.z1 - COR.z0) / 1.2);
      const tTile = tex(makeShopTiles(THREE, cnv)); tTile.repeat.set((SHOP.x1 - SHOP.x0) / 0.6, (SHOP.z1 - SHOP.z0) / 0.6);
      const tSlat = tex(makeShutterSlats(THREE, cnv));
      const tVel = tex(makeVelvet(THREE, cnv)); tVel.repeat.set(2, 1);
      const tCards = tex(makePriceCards(THREE, cnv));
      const tBub = tex(makeBubbleWrap(THREE, cnv)), tCart = tex(makeCarton(THREE, cnv));
      const tGl = tex(makeGlow(THREE, cnv));
      const mFloor = M({ map: tTile, roughness: 0.32, metalness: 0.0 });
      const mTer = M({ map: tTer, roughness: 0.4 });
      const mWall = M({ color: 0xebe5da, roughness: 0.85 });
      const mCeil = M({ color: 0xf2f0ea, roughness: 0.9, emissive: 0x4a4844 });
      const mGloss = M({ color: 0xf4f4f0, roughness: 0.25 });
      const mOak = M({ color: 0xdcc6a0, roughness: 0.55 });
      const mAlu = M({ color: 0xc8ccd0, roughness: 0.3, metalness: 0.85 });
      const mGlass = M({ color: 0xe4eef2, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.14, depthWrite: false });
      const mVel = M({ map: tVel, roughness: 0.95 });
      const mBlack = M({ color: 0x141416, roughness: 0.4 });
      const mLed = B({ color: 0xf6fbff });
      const mSlat = M({ map: tSlat, roughness: 0.5, metalness: 0.55, side: THREE.DoubleSide });
      const mShutPaint = M({ color: 0x8c949a, roughness: 0.5, metalness: 0.5 });
      shop.leds.push(mLed);

      /* the unit: floor, walls, ceiling — the front open to the corridor above the shutter's line */
      pl(SHOP.x1 - SHOP.x0, SHOP.z1 - SHOP.z0, mFloor, 0, 0, (SHOP.z0 + SHOP.z1) / 2, -Math.PI / 2);
      pl(SHOP.x1 - SHOP.x0, SHOP.z1 - SHOP.z0, mCeil, 0, SHOP.H, (SHOP.z0 + SHOP.z1) / 2, Math.PI / 2);
      pl(SHOP.x1 - SHOP.x0, SHOP.H, mWall, 0, SHOP.H / 2, SHOP.z0, 0, 0);
      pl(SHOP.z1 - SHOP.z0, SHOP.H, mWall, SHOP.x0, SHOP.H / 2, (SHOP.z0 + SHOP.z1) / 2, 0, Math.PI / 2);
      pl(SHOP.z1 - SHOP.z0, SHOP.H, mWall, SHOP.x1, SHOP.H / 2, (SHOP.z0 + SHOP.z1) / 2, 0, -Math.PI / 2);
      bx(SHOP.x1 - SHOP.x0, 0.12, 0.02, mGloss, 0, 0.06, SHOP.z0 + 0.01);                   // the skirting
      /* the ceiling's light: four downlights and a cove of LED along the sides */
      const dl = new THREE.CircleGeometry(0.075, 20);
      for (const [x, z] of [[-1.1, -1.6], [1.1, -1.6], [-1.1, 1.0], [1.1, 1.0]]) { const d = mesh(dl, mLed, x, SHOP.H - 0.004, z); d.rotation.x = Math.PI / 2; }
      for (const sx of [-1, 1]) bx(0.03, 0.012, SHOP.z1 - SHOP.z0 - 0.2, mLed, sx * (SHOP.x1 - 0.12), SHOP.H - 0.02, (SHOP.z0 + SHOP.z1) / 2);

      /* (v24.22) THE SHOP IS AN AMULET SHOP (Chad, 30 Oct: "Look at the amulet shop, it doesn't even look like one. No
         real amulet models, no deco, nothing ... The shop need to be improved significantly, have real amulets, look like
         a real shop. Have general amulets like somdej, khun paen, takruts, mitmor, buddha statues, rian amulets, and
         more"). Laid out the way the real ones are (photographs of a Golden Mile Complex shop, a Fu Lu Shou Complex
         counter and Bangkok's stalls): a lit glass counter of red compartment trays across the front of the counter
         area, glass cabinets of stock down both walls, the shop's own altar behind the counter with Buddha images on
         stepped tiers, garlands, candles and an incense pot, shelves of statues either side, framed yantra and pha yant
         cloths hung from the ceiling. Every piece of stock is a real model (the PIECES below), instanced by kind */
      /* THE BACK WALL: a red-and-gold panel behind the altar, the altar on its cabinet, shelves of statues either side */
      const mRed = M({ color: 0x8e1418, roughness: 0.42 }), mRedDk = M({ color: 0x5a0c10, roughness: 0.5 });
      const mGoldTrim = M({ color: 0xd4aa4c, roughness: 0.3, metalness: 0.9, envMapIntensity: 6 });
      pl(1.5, 1.95, M({ map: tex(makeAltarPanel(THREE, cnv)), roughness: 0.55 }), 0, 1.92, SHOP.z0 + 0.012, 0, 0);
      { const A = SHRINE;                                                            // the altar cabinet and its three tiers
        bx(A.w, A.h, A.d, mRed, 0, A.h / 2, SHOP.z0 + A.d / 2);
        bx(A.w + 0.02, 0.025, A.d + 0.02, mGoldTrim, 0, A.h - 0.011, SHOP.z0 + A.d / 2);   /* (v25.5) its top 1.5 mm over the cabinet's own: the two shared a plane before the lowest tier */
        bx(A.w - 0.04, 0.08, 0.01, mRedDk, 0, 0.04, SHOP.z0 + A.d + 0.006);              // its plinth, in shadow
        for (const sx of [-1, 1]) { bx(A.w / 2 - 0.06, A.h - 0.22, 0.008, mRedDk, sx * A.w / 4, A.h / 2 + 0.03, SHOP.z0 + A.d + 0.004);   // two doors
          bx(0.012, 0.09, 0.012, mGoldTrim, sx * 0.04, A.h / 2 + 0.05, SHOP.z0 + A.d + 0.012); }                                 // their handles
        for (const T of A.tiers) {
          bx(T.w, T.h, T.d, mRed, 0, T.y + T.h / 2, SHOP.z0 + T.d / 2);
          bx(T.w + 0.01, 0.018, 0.012, mGoldTrim, 0, T.y + T.h - 0.009, SHOP.z0 + T.d + 0.006);    // the gold band along its edge
        }
        /* two electric candles on the middle tier, their flames a painted glow */
        const mCandle = M({ color: 0xc81a1a, roughness: 0.35 }), mTip = B({ color: 0xffb070 });
        const T1 = A.tiers[1];
        const cz = SHOP.z0 + (T1.d + A.tiers[2].d) / 2;                                   // the strip tier 1 leaves in front of tier 2
        for (const x of [-0.37, 0.37]) { mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.2, 12), mCandle, x, T1.y + T1.h + 0.1, cz);
          mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 14), mGoldTrim, x, T1.y + T1.h + 0.006, cz);
          const tip = mesh(new THREE.SphereGeometry(0.012, 8, 6), mTip, x, T1.y + T1.h + 0.215, cz); tip.scale.y = 1.6; }
        /* the incense pot of sand at the front of the lowest tier, three sticks in it, their tips alight */
        const T0 = A.tiers[0], pz = SHOP.z0 + (T0.d + A.tiers[1].d) / 2;
        mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.07, 18), mGoldTrim, 0, T0.y + T0.h + 0.035, pz);
        mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.004, 18), M({ color: 0x8a7e6a, roughness: 0.95 }), 0, T0.y + T0.h + 0.066, pz);
        const mStick = M({ color: 0x9a2a1a, roughness: 0.7 });
        for (const [dx, lean] of [[-0.018, 0], [0, 0], [0.018, 0]]) {   /* (v25.5) upright */ const st = mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.2, 5), mStick, dx + lean * 0.1, T0.y + T0.h + 0.17, pz); st.rotation.z = -lean;
          const ember = mesh(new THREE.SphereGeometry(0.0035, 6, 4), mTip, dx + lean * 0.2, T0.y + T0.h + 0.27, pz); void ember; }
        /* three glasses of water, a plate of oranges, flowers in two brass vases */
        const mWater = M({ color: 0xdfeaf0, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false });
        const tz = SHOP.z0 + (T0.d + A.tiers[1].d) / 2;                                   // the middle of the strip tier 0 leaves in front
        for (const x of [-0.26, -0.2, -0.14]) mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.06, 12), mWater, x, T0.y + T0.h + 0.03, tz).renderOrder = 2;
        mesh(new THREE.CylinderGeometry(0.068, 0.055, 0.012, 20), mGoldTrim, 0.22, T0.y + T0.h + 0.006, tz);
        const mOrange = M({ color: 0xe8781a, roughness: 0.55 });
        for (const [dx, dz, dy] of [[-0.03, -0.02, 0], [0.03, -0.02, 0], [0, 0.03, 0], [0, -0.005, 0.04]]) mesh(new THREE.SphereGeometry(0.03, 12, 9), mOrange, 0.22 + dx, T0.y + T0.h + 0.04 + dy, tz + dz);
        const mFlY = M({ color: 0xf2c030, roughness: 0.7 }), mFlW = M({ color: 0xf2eee6, roughness: 0.7 }), mLeaf = M({ color: 0x3a6a2a, roughness: 0.8, side: THREE.DoubleSide });
        for (const cx of [-0.48, 0.48]) {
          mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.13, 14), mGoldTrim, cx, T0.y + T0.h + 0.065, tz);
          const r = rng(4900 + Math.round(cx * 100));
          for (let k = 0; k < 9; k++) { const a = r() * 6.28, d = 0.02 + r() * 0.045;
            mesh(new THREE.SphereGeometry(0.022 + r() * 0.008, 8, 6), k % 3 ? mFlY : mFlW, cx + Math.cos(a) * d, T0.y + T0.h + 0.17 + r() * 0.07, tz + Math.sin(a) * d * 0.7); }
          for (let k = 0; k < 4; k++) { const lf = mesh(new THREE.PlaneGeometry(0.03, 0.09), mLeaf, cx + (k - 1.5) * 0.025, T0.y + T0.h + 0.15, tz + 0.01); lf.rotation.set(0.3, k, (k - 1.5) * 0.4); }
        }
        /* two jasmine garlands (phuang malai) draped along the middle tier's edge, their marigold tassels hanging */
        const mJas = M({ color: 0xf6f2e6, roughness: 0.75 }), mMari = M({ color: 0xf0901a, roughness: 0.7 }), mRose = M({ color: 0xb01828, roughness: 0.6 });
        const beadG = new THREE.SphereGeometry(0.009, 6, 5);
        for (const sx of [-1, 1]) {
          const n = 26, x0 = sx * 0.06, x1 = sx * (T1.w / 2 - 0.03), y0 = T1.y + T1.h - 0.01, zf = SHOP.z0 + T1.d + 0.012;
          const im = new THREE.InstancedMesh(beadG, mJas, n), m4 = new THREE.Matrix4();
          for (let i = 0; i < n; i++) { const u = i / (n - 1); m4.makeTranslation(x0 + (x1 - x0) * u, y0 - Math.sin(u * Math.PI) * 0.07, zf + Math.sin(u * Math.PI) * 0.012); im.setMatrixAt(i, m4); }
          im.computeBoundingSphere(); S0.add(im); owned.push(im);
          for (const [u, col] of [[0, mRose], [1, mMari]]) { const tx = x0 + (x1 - x0) * u;
            mesh(new THREE.SphereGeometry(0.016, 10, 8), col, tx, y0 - 0.02, zf + 0.004);
            const ts = mesh(new THREE.CylinderGeometry(0.004, 0.012, 0.09, 8), mMari, tx, y0 - 0.075, zf + 0.004); void ts; }
        }
      }
      /* THE BACK WALL'S DISPLAY UNITS either side of the altar (v24.22 — two floating shelves of four small images each read
         as a bare wall, and a phone's look into the shop from the corridor holds the whole back wall): as a dealer's back
         wall is, a white carcass on a cupboard, a red velvet back, two oak shelves and an LED under each, full of stock (the
         PIECES); over each, a framed yantra; the clock on the left wall */
      for (const sx of [-1, 1]) {
        const W2 = BU.x1 - BU.x0, cx = sx * (BU.x0 + BU.x1) / 2, zc = SHOP.z0 + BU.d / 2, zf = SHOP.z0 + BU.d;
        bx(W2, BU.base, BU.d, mGloss, cx, BU.base / 2, zc);                                              // the cupboard
        for (const k of [-1, 1]) { bx(W2 / 2 - 0.025, BU.base - 0.14, 0.01, mGloss, cx + k * W2 / 4, BU.base / 2 + 0.03, zf + 0.004);   // its doors
          bx(0.012, 0.1, 0.012, mGoldTrim, cx + k * 0.05, BU.base / 2 + 0.05, zf + 0.014); }                                         // their handles
        bx(W2 - 0.04, BU.H - BU.base, 0.012, mVel, cx, (BU.base + BU.H) / 2, SHOP.z0 + 0.008);           // the velvet back
        for (const xe of [BU.x0, BU.x1]) bx(0.025, BU.H, BU.d, mGloss, sx * xe, BU.H / 2, zc);          // its ends
        bx(W2 + 0.02, 0.035, BU.d + 0.01, mGloss, cx, BU.H - 0.0175, zc);                                // its top
        for (const y of BU.ys) bx(W2 - 0.03, 0.025, BU.d - 0.02, mOak, cx, y - 0.0125, zc + 0.005);     // the shelves, their tops at y
        for (const y of [BU.ys[0] - 0.034, BU.ys[1] - 0.034, BU.H - 0.044]) bx(W2 - 0.12, 0.008, 0.01, mLed, cx, y, zf - 0.03);   // an LED under each
        bx(0.46, 0.6, 0.025, mBlack, cx, 2.42, SHOP.z0 + 0.03);
        pl(0.4, 0.54, M({ map: tex(makeYantPrint(THREE, cnv, sx < 0 ? 0 : 1)), roughness: 0.75 }), cx, 2.42, SHOP.z0 + 0.045);
      }
      { const ck = new THREE.Group(); ck.position.set(SHOP.x0 + 0.004, 2.45, SHOP.z0 + 0.62); ck.rotation.y = Math.PI / 2; S0.add(ck);   // the clock on the left wall
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), M({ map: tex(makeShopClock(THREE, cnv)), roughness: 0.5 })); face.position.z = 0.012; ck.add(face);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.012, 8, 32), mBlack); rim.position.z = 0.012; ck.add(rim); }
      /* the pha yant cloths hung from the ceiling over the counter's back, as the real shops hang them (green, purple,
         red and white, a yantra printed on each) */
      { const cols = [['#2e7a4e', '#f2e6b8'], ['#5a2e7a', '#f2e0a8'], ['#9a1a1e', '#f6e2a6'], ['#efe8d6', '#8a1a1a']];
        [-2.05, -1.05, 1.05, 2.05].forEach((x, i) => {                               // clear of the framed yantras between them
          const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.66), M({ map: tex(makePhaYantCloth(THREE, cnv, cols[i][0], cols[i][1], i)), roughness: 0.9, side: THREE.DoubleSide }));
          cl.position.set(x, SHOP.H - 0.36, SHOP.z0 + 0.62); cl.rotation.y = (i % 2 ? 0.08 : -0.08); S0.add(cl);
          bx(0.46, 0.012, 0.012, mGoldTrim, x, SHOP.H - 0.025, SHOP.z0 + 0.62);
        }); }

      /* (v24.22) on each side wall over its cabinet, three more pha yant on gold rods, hung in a row as the shops hang them */
      { const cols2 = [['#9a1a1e', '#f6e2a6'], ['#efe8d6', '#8a1a1a'], ['#2e7a4e', '#f2e6b8'], ['#5a2e7a', '#f2e0a8'], ['#c89a34', '#5a1010'], ['#1e3a6a', '#f2e0a8']];
        let k = 0;
        for (const sx of [-1, 1]) for (const z of [-0.25, 0.7, 1.65]) {
          const c3 = cols2[k % cols2.length];
          const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.62), M({ map: tex(makePhaYantCloth(THREE, cnv, c3[0], c3[1], 4 + k)), roughness: 0.9, side: THREE.DoubleSide }));
          cl.position.set(sx * (SHOP.x1 - 0.012), 2.5, z); cl.rotation.y = -sx * Math.PI / 2; S0.add(cl);
          bx(0.012, 0.012, 0.44, mGoldTrim, sx * (SHOP.x1 - 0.016), 2.82, z);
          k++;
        } }
      /* (v24.22) on the side walls behind the counter, framed certificates of authenticity, three a side, as dealers hang
         them where the customer stands */
      { const mFr = M({ color: 0x2a1e14, roughness: 0.5 }); let k = 0;
        for (const sx of [-1, 1]) for (const z of [-1.15, -1.65, -2.15]) {
          bx(0.02, 0.4, 0.3, mFr, sx * (SHOP.x1 - 0.012), 1.72, z);
          for (const dz of [-0.15, 0.15]) bx(0.004, 0.412, 0.012, mGoldTrim, sx * (SHOP.x1 - 0.022), 1.72, z + dz);   // its gold rule, all four sides
          for (const dy of [-0.2, 0.2]) bx(0.004, 0.012, 0.312, mGoldTrim, sx * (SHOP.x1 - 0.022), 1.72 + dy, z);
          pl(0.26, 0.35, M({ map: tex(makeCertificate(THREE, cnv, k++)), roughness: 0.8 }), sx * (SHOP.x1 - 0.0235), 1.72, z, 0, -sx * Math.PI / 2);
        } }
      /* (v24.22) a track of spotlights over the counter, as a dealer's counter has — their faces lit with the LEDs, painted
         (v15.1: no lamp) */
      { const tz = COUNTER.z + 0.1;
        bx(2.6, 0.03, 0.04, mBlack, 0, SHOP.H - 0.015, tz);
        for (let i = 0; i < 5; i++) { const g = new THREE.Group(); g.position.set(-1.1 + i * 0.55, SHOP.H - 0.035, tz); g.rotation.x = -0.35; S0.add(g);
          const can = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.09, 14), mBlack); can.position.y = -0.045; g.add(can);
          const lf = new THREE.Mesh(new THREE.CircleGeometry(0.026, 14), mLed); lf.rotation.x = Math.PI / 2; lf.position.y = -0.0905; g.add(lf); } }
      /* (v24.22) two stools on the customers' side of the counter */
      { const mSeat = M({ color: 0x8e1418, roughness: 0.5 });
        for (const x of [-1.15, 1.15]) { const st = new THREE.Group(); st.position.set(x, 0, COUNTER.z + COUNTER.d / 2 + 0.42); S0.add(st);
          const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.06, 20), mSeat); seat.position.y = 0.68; st.add(seat);
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.64, 8), mAlu); leg.position.y = 0.33; st.add(leg);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.01, 6, 20), mAlu); ring.rotation.x = Math.PI / 2; ring.position.y = 0.26; st.add(ring);
          const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.025, 20), mAlu); ft.position.y = 0.0125; st.add(ft); } }
      /* (v24.22) THE STOCK: every piece a real model (the PIECES), collected here by kind and by where it stands, then
         stood all at once as InstancedMeshes (manyOf) — one draw a kind a place, each place culled on its own */
      const stock = new Map();                                     // `${key}|${place}` → [{ x, y, z, ry, rx, rz, s }]
      const put = (key, place, x, y, z, ry = 0, rx = 0, s = 1, rz = 0) => {
        const k = key + '|' + place; if (!stock.has(k)) stock.set(k, []); stock.get(k).push({ x, y, z, ry, rx, rz, s }); };
      const CASED = ['e4somdej', 'e4khunpaen', 'e4rian', 'e4jatukham'];   // the four cased kinds, dealt in turn along a row
      const CASED_S = { e4somdej: 1.15, e4khunpaen: 1, e4rian: 1, e4jatukham: 0.92 };   // the Somdej to a cased one's real 6 cm
      const cardMats = [0, 1, 2, 3].map(k => { const t = tCards.clone(); t.repeat.set(0.25, 1); t.offset.set(k * 0.25, 0); t.needsUpdate = true; madeTex.push(t); return M({ map: t, roughness: 0.8 }); });
      const priceCard = (x, y, z, ry, rx, k, sc = 1) => { const c2 = mesh(new THREE.PlaneGeometry(0.036 * sc, 0.024 * sc), cardMats[k % 4], x, y, z); c2.rotation.set(rx, ry, 0, 'YXZ'); return c2; };
      const mStand = M({ color: 0x7a1016, roughness: 0.5 });
      /* the two wall cabinets: white carcass, pale oak shelves, glass fronts, an LED strip under each shelf — full now:
         statues on the top shelf, a row of cased amulets on a sloped velvet board, takruts, Pidta, a meed mor and small
         Kring on the next, temple boxes at the bottom */
      const cabinet = (sx) => {
        const X = sx * 2.17, Z0 = -0.7, Z1 = 2.1, L = Z1 - Z0, ZC = (Z0 + Z1) / 2, D = 0.44, FX = sx * (2.17 - D / 2);   // FX: its glass front
        bx(0.02, 2.05, L, mVel, X + sx * (D / 2 - 0.01), 1.085, ZC);                         // the carcass: its back (v24.22: red velvet — white, it was the brightest thing in every close shot of the stock),
        for (const zz of [Z0, Z1]) bx(D, 2.05, 0.02, mGloss, X, 1.085, zz);                  // its ends,
        for (const y of [0.11, 2.1]) bx(D, 0.02, L, mGloss, X, y, ZC);                       // its floor and top (the inside shows through the glass)
        bx(D - 0.06, 0.1, L - 0.02, mBlack, X, 0.05, ZC);                     // the plinth, set back
        for (const y of [0.42, 0.86, 1.3, 1.74]) {
          bx(D - 0.04, 0.03, L - 0.06, mOak, X - sx * 0.01, y, ZC);
          bx(0.012, 0.006, L - 0.12, mLed, FX - sx * 0.03, y - 0.02, ZC);
        }
        for (const zz of [Z0 + 0.02, ZC, Z1 - 0.02]) bx(0.025, 2.0, 0.025, mAlu, FX, 1.08, zz);
        for (const y of [0.1, 2.08]) bx(0.025, 0.025, L, mAlu, FX, y, ZC);
        const gl = pl(L - 0.06, 1.96, mGlass, FX, 1.09, ZC, 0, -sx * Math.PI / 2); gl.renderOrder = 2;
        const face = -sx * Math.PI / 2, side = sx < 0 ? 'L' : 'R', top = (y) => y + 0.015;
        /* the top shelf: a Buddha in the middle, Kring and Pidta images either side of him, each on a round red stand,
           their faces to the shop (v24.22: nine where five stood a metre apart) */
        for (const [dz, key, s] of [[-1.2, 'e4pidta', 2.4], [-0.9, 'e4kring', 3.0], [-0.6, 'e4pidta', 2.8], [-0.3, 'e4kring', 3.4], [0, 'e4bucha', 0.72],
                                    [0.3, 'e4kring', 3.4], [0.6, 'e4pidta', 2.8], [0.9, 'e4kring', 3.0], [1.2, 'e4pidta', 2.4]]) {
          const z = ZC + dz, x = X - sx * 0.04, rs = key === 'e4bucha' ? 0.09 : key === 'e4kring' ? 0.05 : 0.045;
          mesh(new THREE.CylinderGeometry(rs, rs + 0.005, 0.03, 20), mStand, x, top(1.74) + 0.015, z);
          put(key, 'cab' + side + 'top', x, top(1.74) + 0.03, z, face, 0, s);
        }
        /* the middle shelf: a velvet board leaning back 20° toward the wall, two rows of cased amulets leaning on it the
           way a dealer pins them, faces to the aisle, a price card in front of some */
        /* (v24.22: three rows of twenty-two, a piece every 11 cm the way a dealer's board is pinned — two rows of eight a
           third of a metre apart read as a board with a few things left on it; in two places, each near or far on its own) */
        { const lean = 0.35, bh = 0.37, n = 22, y0 = top(1.3), x0 = X - sx * 0.12;          // x0: the board's foot, toward the aisle
          const board = mesh(new THREE.BoxGeometry(0.012, bh, L - 0.16), mVel, x0 + sx * (0.006 + Math.sin(lean) * bh / 2), y0 + Math.cos(lean) * bh / 2, ZC);
          board.rotation.z = -sx * lean;
          for (const [row, dy] of [[0, 0.004], [1, 0.118], [2, 0.232]]) for (let i = 0; i < n; i++) {
            const z = Z0 + 0.16 + (i + 0.5 + (row % 2) * 0.5) * (L - 0.4) / n, key = CASED[(i + row * 2) % 4];
            put(key, 'cab' + side + 'mid' + (i < n / 2 ? 0 : 1), x0 - sx * 0.008 + sx * Math.tan(lean) * dy, y0 + dy, z, face, -lean, CASED_S[key]);
            if (row === 0 && i % 4 === 1) priceCard(x0 - sx * 0.06, y0 + 0.002, z, face, -Math.PI / 2 + 0.3, i);
          }
        }
        /* the lower shelf: a takrut set on its pad, Pidta and small Kring on stands, a meed mor on its rest */
        { const y = top(0.86), x = X - sx * 0.06;
          for (const pz of [0.4, 1.95]) {                                                 // (v24.22) two takrut sets on their pads
            mesh(new THREE.BoxGeometry(0.22, 0.012, 0.42), mVel, x, y + 0.006, Z0 + pz);
            for (let k = 0; k < 3; k++) put('e4takrutsm', 'cab' + side + 'low', x - sx * 0.02, y + 0.0185, Z0 + pz - 0.13 + k * 0.13, face, 0, 0.07, Math.PI / 2);
          }
          for (const [dz, key, s] of [[0.78, 'e4pidta', 1.6], [0.95, 'e4kring', 1.8], [1.12, 'e4pidta', 1.6], [1.29, 'e4kring', 2.0], [1.46, 'e4pidta', 1.6], [1.63, 'e4kring', 1.8]]) {
            mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.02, 14), mStand, x, y + 0.01, Z0 + dz);
            put(key, 'cab' + side + 'low', x, y + 0.02, Z0 + dz, face, 0, s);
          }
          const rest = mesh(new THREE.BoxGeometry(0.06, 0.03, 0.24), mVel, x, y + 0.015, Z0 + 2.5); void rest;      // (v24.22: past the second takrut set)
          put('e4meedmor', 'cab' + side + 'low', x, y + 0.031, Z0 + 2.5, face, 0, 1);   // along the shelf, its carved side to the aisle
        }
        /* the bottom shelf: the temples' own boxes, red and gold, stacked */
        { const y = top(0.42), r = rng(sx < 0 ? 4921 : 4923);
          for (let k = 0; k < 7; k++) { const w = 0.07 + r() * 0.05, h = 0.04 + r() * 0.03, z = Z0 + 0.25 + k * 0.36 + r() * 0.08;
            const bxm = bx(0.1 + r() * 0.06, h, w, k % 3 === 2 ? mGoldTrim : mRed, X - sx * (0.02 + r() * 0.06), y + h / 2, z);
            bxm.rotation.y = (r() - 0.5) * 0.4;
            if (k % 2 === 0) { const h2 = 0.03 + r() * 0.02; bx(0.09, h2, w * 0.9, k % 4 ? mRed : mGoldTrim, X - sx * 0.05, y + h + h2 / 2, z + 0.01).rotation.y = (r() - 0.5) * 0.5; } }
        }
        return { X, ZC, L, Z0 };
      };
      cabinet(-1); cabinet(1);
      /* the back wall's units (BU, built above): on the cupboard's top a velvet board of cased amulets, two rows of thirteen
         leaning back to the wall; Kring, Pidta and a Buddha on each shelf, each on its red stand, faces to the shop */
      for (const sx of [-1, 1]) {
        const side = sx < 0 ? 'L' : 'R', W2 = BU.x1 - BU.x0, cx = sx * (BU.x0 + BU.x1) / 2, zf = SHOP.z0 + BU.d, zs = SHOP.z0 + BU.d / 2 + 0.02;
        { const lean = 0.35, bh = 0.26, n = 13, BW = W2 - 0.12, zfoot = zf - 0.1, y0 = BU.base, pitch = (BW - 0.06) / n;
          const board = mesh(new THREE.BoxGeometry(BW, bh, 0.012), mVel, cx, y0 + Math.cos(lean) * bh / 2, zfoot - (0.006 + Math.sin(lean) * bh / 2));
          board.rotation.x = -lean;
          for (const [row, dy] of [[0, 0.004], [1, 0.118]]) for (let i = 0; i < n; i++) {
            const x = cx - BW / 2 + 0.03 + (i + 0.5 + (row % 2) * 0.5) * pitch, key = CASED[(i + row * 2 + (sx < 0 ? 1 : 3)) % 4];
            if (row === 1 && i === n - 1) continue;                                     // the staggered row is one short
            put(key, 'bu' + side + 'b' + (i < 7 ? 0 : 1), x, y0 + dy, zfoot + 0.008 - Math.tan(lean) * dy, 0, -lean, CASED_S[key]);
            if (row === 0 && i % 4 === 2) priceCard(x, y0 + 0.002, zfoot + 0.05, 0, -Math.PI / 2 + 0.3, i);
          }
        }
        for (const [y, place, row] of [[BU.ys[0], 's1', [['e4kring', 3.0], ['e4pidta', 2.6], ['e4kring', 3.4], ['e4bucha', 0.5], ['e4kring', 3.4], ['e4pidta', 2.6], ['e4kring', 3.0]]],
                                       [BU.ys[1], 's2', [['e4pidta', 2.8], ['e4kring', 3.6], ['e4bucha', 0.62], ['e4kring', 3.6], ['e4pidta', 2.8]]]]) {
          const step = (W2 - 0.1) / row.length;
          row.forEach(([key, sc], k) => { const x = cx - (W2 - 0.1) / 2 + (k + 0.5) * step, rs = key === 'e4bucha' ? 0.065 : key === 'e4kring' ? 0.05 : 0.045;
            mesh(new THREE.CylinderGeometry(rs, rs + 0.005, 0.03, 18), mStand, x, y + 0.015, zs);
            put(key, 'bu' + side + place, x, y + 0.03, zs, 0, 0, sc); });
        }
      }
      /* the altar's own images: the Buddha on the top tier, a Kring either side of him on the middle tier */
      { const A = SHRINE, T2 = A.tiers[2], T1 = A.tiers[1];
        mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.05, 24), mGoldTrim, 0, T2.y + T2.h + 0.025, SHOP.z0 + T2.d / 2);
        put('e4bucha', 'altar', 0, T2.y + T2.h + 0.05, SHOP.z0 + T2.d / 2, 0, 0, 1);
        for (const sx of [-1, 1]) { const z = SHOP.z0 + (T1.d + T2.d) / 2;
          mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.025, 18), mGoldTrim, sx * 0.2, T1.y + T1.h + 0.0125, z);
          put('e4kring', 'altar', sx * 0.2, T1.y + T1.h + 0.025, z, 0, 0, 3.6); } }

      /* his counter (v24.22): a lit glass display counter, as the real shops have — an aluminium frame, a glass front,
         sides and top, and inside a red tray of compartments, each holding a piece of his stock (the PIECES) with its
         price card; on the glass his laptop with the shop's sales on it (Chad: "why he is recording sales on paper? It
         makes no sense. It should be on laptop"), his notebook and pen, his phone, a loupe, the PayNow stand, a
         calculator, a stand of his new cards. The top's upper face stays at C.h + 0.046, where everything on it has
         always stood */
      { const C = COUNTER, W = C.x1 - C.x0, FZ = C.z + C.d / 2, BZ = C.z - C.d / 2, top = C.h + 0.046;
        bx(W, 0.5, C.d, mGloss, 0, 0.25, C.z);                                           // the white cupboard under it
        pl(W - 0.1, 0.16, M({ map: tex(makeCounterFascia(THREE, cnv)), roughness: 0.5 }), 0, 0.3, FZ + 0.002);   // (v24.22) its fascia: what the shop sells
        const TY = DISPLAY.floor, TH = top - 0.012 - 0.5;                                 // the tray's floor; the glass's height
        bx(W - 0.03, 0.02, C.d - 0.03, mVel, 0, TY - 0.01, C.z);                        // the tray's red velvet floor
        { const dz = (C.d - 0.06) / DISPLAY.rows, dx = (W - 0.06) / DISPLAY.cols, mPart = mStand;   // its partitions
          for (let i = 0; i <= DISPLAY.rows; i++) bx(W - 0.06, 0.026, 0.006, mPart, 0, TY + 0.013, BZ + 0.03 + i * dz);
          for (let j = 0; j <= DISPLAY.cols; j++) bx(0.006, 0.026, C.d - 0.06, mPart, C.x0 + 0.03 + j * dx, TY + 0.013, C.z); }
        for (const [w, x, z, ry] of [[W - 0.02, 0, FZ, 0], [W - 0.02, 0, BZ, Math.PI], [C.d - 0.02, C.x0 + 0.005, C.z, -Math.PI / 2], [C.d - 0.02, C.x1 - 0.005, C.z, Math.PI / 2]]) {
          const gp = pl(w, TH, mGlass, x, 0.5 + TH / 2, z, 0, ry); gp.renderOrder = 2; }  // the glass front, his sliding doors at the back, the ends
        const gt = pl(W - 0.03, C.d - 0.03, mGlass, 0, top - 0.006, C.z, -Math.PI / 2); gt.renderOrder = 2;   // the glass top
        for (const x of [C.x0 + 0.01, C.x1 - 0.01]) for (const z of [FZ, BZ]) bx(0.02, TH + 0.012, 0.02, mAlu, x, 0.5 + (TH + 0.012) / 2, z);
        for (const z of [FZ, BZ]) { bx(W, 0.014, 0.022, mAlu, 0, top - 0.007, z); bx(W, 0.02, 0.022, mAlu, 0, 0.51, z); }
        for (const x of [C.x0 + 0.01, C.x1 - 0.01]) bx(0.022, 0.014, C.d, mAlu, x, top - 0.007, C.z);
        bx(0.012, TH, 0.012, mAlu, 0, 0.5 + TH / 2, FZ);                                   // the front's middle mullion
        bx(W - 0.08, 0.008, 0.01, mLed, 0, top - 0.026, FZ - 0.03);                        // the LEDs under the top's front edge
        bx(W - 0.08, 0.008, 0.01, mLed, 0, top - 0.026, BZ + 0.03);
        /* the compartments' stock, dealt from a fixed seed: cased amulets lying face up (their tops to the back, so they
           read upright from the customer's side), Pidta and Kring standing, a takrut lying, a card beside some */
        { const r = rng(4931), dz = (C.d - 0.06) / DISPLAY.rows, dx = (W - 0.06) / DISPLAY.cols;
          for (let i = 0; i < DISPLAY.rows; i++) for (let j = 0; j < DISPLAY.cols; j++) {
            const cx = C.x0 + 0.03 + (j + 0.5) * dx + (r() - 0.5) * 0.016, cz = BZ + 0.03 + (i + 0.5) * dz + (r() - 0.5) * 0.012, ry = (r() - 0.5) * 0.14;
            const place = 'counter' + Math.floor(j / 7), q = r();                            // four places along it (each culled, and near or far, on its own)
            if (q < 0.06) continue;                                                       // an empty one or two: sold
            if (q < 0.70) { const key = CASED[(i * 7 + j * 3) % 4], s = CASED_S[key], h = { e4somdej: 0.052, e4khunpaen: 0.056, e4rian: 0.05, e4jatukham: 0.064 }[key] * s;
              put(key, place, cx, TY + 0.0055 * s, cz + h / 2, ry, -Math.PI / 2, s); }
            else if (q < 0.80) put('e4pidta', place, cx, TY, cz, ry, 0, 1);
            else if (q < 0.90) put('e4kring', place, cx, TY, cz, ry, 0, 1);
            else put('e4takrutsm', place, cx, TY + 0.0062, cz, ry, 0, 0.07, Math.PI / 2);
            if (r() < 0.32) priceCard(cx + dx * 0.27, TY + 0.0015, cz + dz * 0.37, ry, -Math.PI / 2, i + j, 0.78);   // in the cell's front corner, clear of the piece
          }
        }
        /* the notebook he keeps: what he studies, and (the endings) what he saw — never his sales */
        const bk = new THREE.Group(); bk.position.set(BOOK_AT.x, top, BOOK_AT.z); bk.rotation.y = 0.06; S0.add(bk); bk.userData.dyn = true; shop.ledger = bk;
        const cover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.31), M({ color: 0x2a3a5a, roughness: 0.6 })); cover.position.y = 0.006; bk.add(cover);
        const pen = new THREE.Group(); pen.position.set(PEN_AT.x, top + 0.0048, PEN_AT.z); pen.rotation.set(0, -0.5, Math.PI / 2); S0.add(pen); pen.userData.dyn = true; shop.pen = pen;
        { const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.14, 8), M({ color: 0x1a2a6a, roughness: 0.3 })); pen.add(b2);
          const tip = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.014, 8), mAlu); tip.position.y = -0.077; tip.rotation.x = Math.PI; pen.add(tip); }
        /* his phone: face up, its screen dark until a message comes (shop.phoneOn), then its lock screen with the message
           on it (shop.phoneWho: Pong's in the opening, the Ajahn's in ending B's coda). The screen is ALWAYS mapped and
           only its colour lights it, so waking it never asks for a new program on screen (v15.1). It reads the right
           way up from his side of the counter, where both shots of it stand. */
        const ph = new THREE.Group(); ph.position.set(0.48, top, C.z + 0.04); ph.rotation.y = -0.3; S0.add(ph); ph.userData.dyn = true;
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.009, 0.158), M({ color: 0x18181c, roughness: 0.25, metalness: 0.4 })); body.position.y = 0.0045; ph.add(body);
        const [pc, px] = sized(cnv, 256, 557); px.fillStyle = '#000'; px.fillRect(0, 0, 256, 557);
        const scr = B({ color: 0x050608, map: tex(done(THREE, pc, false)) });
        const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.148), scr); sc.rotation.set(-Math.PI / 2, 0, Math.PI); sc.position.y = 0.0095; ph.add(sc);
        shop.phone = { g: ph, scr, base: ph.position.clone(), x: px, drawn: '' };
        bx(0.09, 0.016, 0.13, M({ color: 0x2a2a2e, roughness: 0.6 }), 0.24, top + 0.008, C.z - 0.12).rotation.y = 0.2;   // the calculator
        { const cs = bx(0.1, 0.05, 0.04, mAlu, -1.02, top + 0.025, C.z + 0.12); cs.rotation.x = -0.2;
          bx(0.09, 0.055, 0.003, M({ color: 0xf6f4ee, roughness: 0.7 }), -1.02, top + 0.05, C.z + 0.11).rotation.x = -0.35; }
        /* the PayNow stand at the customer's corner of the counter, as every shop in Singapore has one */
        { const g = new THREE.Group(); g.position.set(-1.32, top, C.z + 0.2); g.rotation.y = 0.15; S0.add(g);
          const card2 = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.12), M({ map: tex(makePayNow(THREE, cnv)), roughness: 0.6 })); card2.position.set(0, 0.068, 0); card2.rotation.x = -0.18; g.add(card2);
          const acr = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.006, 0.05), mGlass); acr.position.y = 0.003; g.add(acr);
          const back = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.12), M({ color: 0xf0f0f0, roughness: 0.6 })); back.position.set(0, 0.068, -0.002); back.rotation.set(-0.18, Math.PI, 0); g.add(back); }
        /* his loupe beside the laptop: a jeweller's glass, a dealer's first tool */
        { const lg = new THREE.Group(); lg.position.set(-0.52, top, C.z - 0.02); lg.rotation.set(0, 0.6, 0); S0.add(lg);
          const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.022, 16), mBlack); barrel.rotation.z = Math.PI / 2; barrel.position.y = 0.016; lg.add(barrel);
          const lens = new THREE.Mesh(new THREE.CircleGeometry(0.012, 16), M({ color: 0xcfe0ec, roughness: 0.02, metalness: 0.2, envMapIntensity: 4 })); lens.rotation.y = Math.PI / 2; lens.position.set(0.0115, 0.016, 0); lg.add(lens); }
        /* HIS LAPTOP, on the glass in front of his place, its screen the shop's sales (shop.lap: drawn when it changes,
           lit only when he wakes it). His own laptop — the one his dashcam orders climbed on in episode 3 chapter 1's film
           (`reuse`); its screen faces the model's own −x, so a quarter turn faces it at him. A drawn one stands in until
           the file lands (kept out of the merge — the v24.14 law) */
        { const [lc, lx] = sized(cnv, 1024, 720); lx.fillStyle = '#000'; lx.fillRect(0, 0, 1024, 720);
          const lt = tex(done(THREE, lc, false));
          lt.repeat.set(LAP.uv[0], LAP.uv[1]); lt.offset.set(LAP.uv[2], LAP.uv[3]);       // the screen's UV island onto the whole canvas (measured)
          const scrM = B({ color: 0x050608, map: lt });
          shop.lap = { x: lx, t: lt, m: scrM, sig: '', on: 0 };
          const old = new THREE.Group(); old.position.set(LAP.x, top, LAP.z); old.rotation.y = LAP.ry; old.userData.dyn = true; S0.add(old);
          const base = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.016, 0.24), mBlack); base.position.y = 0.008; old.add(base);
          const lid = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.23), scrM); lid.position.set(0.09, 0.12, 0); lid.rotation.set(0, -Math.PI / 2, 0); lid.rotateX(-0.41); old.add(lid);
          parseOnce('filmlaptop').then(({ scene: src }) => {
            if (!alive) return;
            const g = src.clone(true); g.position.set(LAP.x, top, LAP.z); g.rotation.y = LAP.ry;
            g.traverse(o => { if (!o.isMesh) return; o.castShadow = false; o.receiveShadow = true;
              const m = o.material; o.material = (m && m.name === 'screen') ? scrM : m.clone(); if (o.material !== scrM) mats.push(o.material); });
            S0.add(g); old.visible = false;
          }).catch(err => { console.warn('filmlaptop failed to load', err); if (ctx.loadFail) ctx.loadFail('filmlaptop', err); }); }
        /* his stool behind it */
        { const st = new THREE.Group(); st.position.set(0.55, 0, C.z - 0.85); S0.add(st);
          const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18), M({ color: 0x2a2a2e, roughness: 0.6 })); seat.position.y = 0.66; st.add(seat);
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.64, 8), mAlu); leg.position.y = 0.32; st.add(leg);
          const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 18), mAlu); ft.position.y = 0.01; st.add(ft); }
        solids.push(hidBox(W, 1.0, C.d, 0, 0.5, C.z, S0));
      }

      /* the carton half unpacked by the right cabinet, its flaps out, bubble wrap spilling */
      { const g = new THREE.Group(); g.position.set(1.35, 0, 0.9); g.rotation.y = -0.35; S0.add(g);
        const mC = M({ map: tCart, roughness: 0.9 }), mCin = M({ color: 0x8a6a42, roughness: 0.95, side: THREE.DoubleSide });
        const W2 = 0.5, H2 = 0.36, D2 = 0.4;
        for (const [w, x, z, ry] of [[W2, 0, D2 / 2, 0], [W2, 0, -D2 / 2, Math.PI], [D2, W2 / 2, 0, Math.PI / 2], [D2, -W2 / 2, 0, -Math.PI / 2]]) {
          const f = new THREE.Mesh(new THREE.PlaneGeometry(w, H2), mC); f.position.set(x, H2 / 2, z); f.rotation.y = ry; g.add(f);
          const fi = new THREE.Mesh(new THREE.PlaneGeometry(w, H2), mCin); fi.position.set(x * 0.98, H2 / 2, z * 0.98); fi.rotation.y = ry + Math.PI; g.add(fi);
          const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, D2 * 0.48), mCin); fl.position.set(x, H2, z); fl.rotation.set(0, ry, 0);
          fl.rotateX(-Math.PI / 2 - 0.55); fl.translateY(D2 * 0.24); g.add(fl);
        }
        const mBub = M({ map: tBub, roughness: 0.15, transparent: true, depthWrite: false, side: THREE.DoubleSide });
        const bw = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mBub); bw.scale.set(1.1, 0.55, 0.9); bw.position.set(0.02, H2 + 0.02, 0); g.add(bw);
        const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), mBub); sp.rotation.set(-Math.PI / 2 + 0.08, 0, 0.3); sp.position.set(-0.42, 0.012, 0.12); g.add(sp);
        solids.push(hidBox(0.56, 0.4, 0.46, 1.35, 0.2, 0.9, S0));
      }

      /* the congratulations stand by the door: a tripod, a round of flowers, two red ribbons — 开张大吉, GRAND OPENING */
      const flowerStand = (px, pz, pry, words, seed, cols = [0xd8202a, 0xf2c030, 0xf27aa0, 0xf6f0e0, 0xe8642a]) => {
        const g = new THREE.Group(); g.position.set(px, 0, pz); g.rotation.y = pry; S0.add(g); g.userData.flowers9 = 1;
        const mLeg = M({ color: 0xc8a050, roughness: 0.4, metalness: 0.6 });
        for (const a of [0, 2.1, 4.2]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.45, 6), mLeg); l.position.set(Math.cos(a) * 0.14, 0.7, Math.sin(a) * 0.14 - 0.05); l.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); g.add(l); }
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 28), M({ color: 0x2e5a2e, roughness: 0.8 })); disc.rotation.x = Math.PI / 2; disc.position.set(0, 1.5, 0); g.add(disc);
        const n = 120, fm = cols.map(c2 => M({ color: c2, roughness: 0.7 }));
        const fg = new THREE.SphereGeometry(0.034, 8, 6), ins = fm.map(m2 => new THREE.InstancedMesh(fg, m2, n));
        const cnt = fm.map(() => 0), mm = new THREE.Matrix4(), rr = rng(seed);
        for (let k = 0; k < n * 2; k++) { const a = rr() * Math.PI * 2, d = Math.sqrt(rr()) * 0.34, ci = rr() * cols.length | 0; if (cnt[ci] >= n) continue;
          mm.makeTranslation(Math.cos(a) * d, 1.5 + Math.sin(a) * d, 0.04 + (0.34 - d) * 0.18 + rr() * 0.02); ins[ci].setMatrixAt(cnt[ci]++, mm); }
        ins.forEach((im, i) => { im.count = cnt[i]; g.add(im); });
        words.forEach(([t, lat, x]) => {
          const rb = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 1.05), M({ map: tex(makeRibbon(THREE, cnv, t, lat)), roughness: 0.4, side: THREE.DoubleSide }));
          rb.position.set(x, 0.92, 0.07); rb.rotation.z = -Math.sign(x) * 0.05; g.add(rb); });
        solids.push(hidBox(0.6, 1.6, 0.5, px, 0.8, pz, S0));
      };
      /* (v24.37) by the door's other side now, its flowers to the corridor as a well-wisher's stand faces: on the left it
         stood in the middle of a phone's look out from behind the counter, over the corridor and the shops across it where
         the people now pass, and it showed the corridor its bare back */
      flowerStand(1.62, 2.45, -0.35, [['开张大吉', false, -0.29], ['GRAND OPENING', true, 0.29]], 4851);   // (v24.5, L6-5: it read GRANDOPENING)
      /* (v24.37) and outside it in the corridor, two more from well-wishers, as a shop that has just opened has them lined up
         at its front: 生意兴隆 and 财源广进 (may business thrive, may wealth come in), 大展鸿图 and 开张志喜 (great plans
         unfolding, joy at the opening) */
      flowerStand(1.8, 3.45, -0.12, [['生意兴隆', false, -0.29], ['财源广进', false, 0.29]], 4853, [0xf27aa0, 0xf6f0e0, 0xd8202a, 0xf2b8d0, 0xfaf6ee]);
      flowerStand(2.65, 3.6, -0.3, [['大展鸿图', false, -0.29], ['开张志喜', false, 0.29]], 4857, [0xf2c030, 0xe8642a, 0xf6f0e0, 0xd8202a, 0xf2d870]);
      /* (v24.37) the ceiling's air-conditioner, as every unit has one: a white cassette, its grille and its four vents */
      { const yC = SHOP.H - 0.022, zC = 0.35;
        bx(0.84, 0.04, 0.84, mGloss, 0, yC, zC);
        bx(0.46, 0.006, 0.46, M({ color: 0xc8ccd0, roughness: 0.6 }), 0, yC - 0.022, zC);
        for (const [dx, dz, w, d] of [[0, -0.33, 0.6, 0.06], [0, 0.33, 0.6, 0.06], [-0.33, 0, 0.06, 0.6], [0.33, 0, 0.06, 0.6]]) bx(w, 0.006, d, M({ color: 0x5a5e64, roughness: 0.7 }), dx, yC - 0.021, zC + dz); }
      /* (v24.37) his door mat inside the shutter's line, and on his counter's end the casing he does, on an acrylic stand */
      { const mat = pl(1.1, 0.55, M({ map: tex(makeDoorMat(THREE, cnv)), roughness: 0.95 }), -0.35, 0.004, 2.55, -Math.PI / 2); void mat;
        const sg = pl(0.15, 0.21, M({ map: tex(makeCasingSign(THREE, cnv)), roughness: 0.35 }), -1.25, COUNTER.h + 0.046 + 0.112, COUNTER.z + 0.08, -0.18, 0); void sg;
        bx(0.17, 0.012, 0.07, M({ color: 0xe8f0f2, roughness: 0.1, transparent: true, opacity: 0.5 }), -1.25, COUNTER.h + 0.046 + 0.006, COUNTER.z + 0.09); }

      /* THE SHUTTER: the curtain hangs from its drum (y 2.8) and rises into it; the light comes in under its edge */
      { const SW = SHOP.x1 - SHOP.x0 - 0.1, TOP = 2.8;
        bx(SW + 0.2, 0.34, 0.34, mShutPaint, 0, TOP + 0.17, SHOP.z1 + 0.12);                     // the drum's housing
        for (const sx of [-1, 1]) bx(0.07, TOP, 0.09, mShutPaint, sx * (SW / 2 + 0.04), TOP / 2, SHOP.z1);   // the guide rails
        const g = new THREE.PlaneGeometry(SW, 1); g.translate(0, -0.5, 0);
        const ct = tSlat.clone(); ct.needsUpdate = true; madeTex.push(ct);
        const cm = M({ map: ct, roughness: 0.5, metalness: 0.55, side: THREE.DoubleSide });
        const cur = new THREE.Mesh(g, cm); cur.position.set(0, TOP, SHOP.z1); cur.userData.dyn = true; S0.add(cur);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(SW, 0.06, 0.05), mShutPaint); bar.userData.dyn = true; S0.add(bar);
        for (const sx of [-0.6, 0.6]) { const hd = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.04), mAlu); hd.position.set(sx, 0, -0.04); bar.add(hd); }
        shop.curtain = cur; shop.curTex = ct; shop.bar = bar; shop.top = TOP;
        /* the light it lets in: a warm-grey bar on the floor that grows inward as it rises */
        const sm = B({ map: tGl, color: 0xffe2c0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
        const sp = new THREE.Mesh(new THREE.PlaneGeometry(SW + 1.2, 1), sm); sp.rotation.x = -Math.PI / 2; sp.position.set(0, 0.006, SHOP.z1); sp.userData.dyn = true; S0.add(sp);
        shop.spill = sp; shop.spillMat = sm;
      }

      /* (v24.37) THE MALL OPEN ROUND HIM (Chad, 2 Nov 2026: "Also i think the players amulet shop can still be improved more.
         And also the outside of the amulet shop too. Why are other stores also closed. Why not show real people walking past
         the shop etc."). The units the films can see are open for the morning's trade, each a room behind its rolled-up
         shutter, stocked as its kind of shop is and lit by its own ceiling (painted light: unlit, every face as bright as the
         light on it, v15.1): across the corridor the goldsmith (a phone's look out of his shop holds its counter and its
         man), the clock shop and the provision shop (a desktop's), and either side of his own the tailor and the
         prayer-goods shop (a desktop's edges as his shutter goes up). The units no shot sees keep their shutters down.
         Each unit draws in three meshes — its colours, its pictures (makeMallAtlas), its glass. Local to the unit: its
         front on z 0 facing +z, its room to −z, x across its front */
      const MAT_A = makeMallAtlas(THREE, cnv), MC = MAT_A.cells;
      const mMallC = B({ vertexColors: true, side: THREE.DoubleSide }), mMallT = B({ map: tex(MAT_A.tex), vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.5 });
      const mMallG = B({ color: 0xe8f4f8, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
      const _mc = new THREE.Color();
      function mallRoom(kind, cx, zf, face) {
        const W2 = 2.17, D = 5.6, HC = 2.95, V = { p: [], c: [] }, A = { p: [], c: [], u: [] }, GL = { p: [], c: [] };
        const lc = (hex, k = 1) => { _mc.set(hex); return [_mc.r * k, _mc.g * k, _mc.b * k]; };
        const q = (T, a, b, c2, d, ca) => { T.p.push(...a, ...b, ...c2, ...a, ...c2, ...d); for (let i = 0; i < 6; i++) T.c.push(...ca); };
        const pic = (a, b, c2, d, cell, k = 1) => { q(A, a, b, c2, d, lc(0xffffff, k)); const [u0, v0, u1, v1] = cell; A.u.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1); };
        /* a box, each face as bright as the light on it: [top, bottom, +x, −x, +z (the front), −z] */
        const KB = [0.95, 0.42, 0.72, 0.72, 0.84, 0.6];
        const box = (x0, x1, y0, y1, z0, z1, hex, K = KB, T = V) => {
          const f = (i) => lc(hex, K[i]);
          q(T, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], f(0)); q(T, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], f(1));
          q(T, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], f(2)); q(T, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], f(3));
          q(T, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], f(4)); q(T, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], f(5));
        };
        /* pictures on the room's three walls, each read from inside: the back from −x to +x; the −x wall from the front
           back; the +x wall from the back to the front */
        const onBack = (x0, x1, y0, y1, cell, k) => pic([x0, y0, -D + 0.012], [x1, y0, -D + 0.012], [x1, y1, -D + 0.012], [x0, y1, -D + 0.012], cell, k);
        const onLeft = (z0, z1, y0, y1, cell, k) => pic([-W2 + 0.012, y0, z0], [-W2 + 0.012, y0, z1], [-W2 + 0.012, y1, z1], [-W2 + 0.012, y1, z0], cell, k);
        const onRight = (z0, z1, y0, y1, cell, k) => pic([W2 - 0.012, y0, z1], [W2 - 0.012, y0, z0], [W2 - 0.012, y1, z0], [W2 - 0.012, y1, z1], cell, k);
        const RM = { gold: [0xf2f0e8, 0xe6e2d8, 0x7a1214], clock: [0xe8dcc4, 0xcfc4ae], prov: [0xd8ccb0, 0xc4b89e], tailor: [0xece4dc, 0xd2c8be], prayer: [0xd8b896, 0xc8b49a, 0x7a1416] }[kind];   // [walls, floor, back wall]
        /* the room: its floor, ceiling, walls, the light panels in its ceiling */
        q(V, [-W2, 0.003, 0], [W2, 0.003, 0], [W2, 0.003, -D], [-W2, 0.003, -D], lc(RM[1], 0.74));
        q(V, [-W2, HC, 0], [W2, HC, 0], [W2, HC, -D], [-W2, HC, -D], lc(0xf4f2ec, 0.9));
        q(V, [-W2, 0, -D], [W2, 0, -D], [W2, HC, -D], [-W2, HC, -D], lc(RM[2] || RM[0], 0.8));
        for (const sx of [-1, 1]) q(V, [sx * W2, 0, -0.35], [sx * W2, 0, -D], [sx * W2, HC, -D], [sx * W2, HC, -0.35], lc(RM[0], 0.86));   /* (v25.5) from behind the unit's pillar, whose inner face is this plane */
        for (const [px, pz] of [[-1.1, -1.2], [1.1, -1.2], [-1.1, -3.4], [1.1, -3.4]]) box(px - 0.3, px + 0.3, HC - 0.02, HC - 0.005, pz - 0.3, pz + 0.3, 0xffffff, [1, 1, 1, 1, 1, 1]);
        box(-W2, W2, 0, 0.1, -D, -D + 0.02, 0x8a8478);                                     // the skirting
        /* a glass counter: its base, a coloured band, the tray under the glass, the glass box over it */
        const glassCounter = (x0, x1, z0, z1, h, base, band, tray) => {
          box(x0, x1, 0, h - 0.22, z0, z1, base);
          box(x0 - 0.005, x1 + 0.005, h - 0.24, h - 0.22, z0 - 0.005, z1 + 0.005, band, [1, 0.6, 0.9, 0.9, 0.95, 0.8]);
          if (tray) { const along = Math.abs(x1 - x0) >= Math.abs(z1 - z0);
            if (along) pic([x0 + 0.03, h - 0.215, z1 - 0.03], [x1 - 0.03, h - 0.215, z1 - 0.03], [x1 - 0.03, h - 0.215, z0 + 0.03], [x0 + 0.03, h - 0.215, z0 + 0.03], tray, 1);
            else pic([x1 - 0.03, h - 0.215, z1 - 0.03], [x1 - 0.03, h - 0.215, z0 + 0.03], [x0 + 0.03, h - 0.215, z0 + 0.03], [x0 + 0.03, h - 0.215, z1 - 0.03], tray, 1); }
          box(x0, x1, h - 0.22, h, z0, z1, 0xffffff, [1, 1, 1, 1, 1, 1], GL);
          for (const xx of [x0, x1]) for (const zz of [z0, z1]) box(xx - 0.008, xx + 0.008, h - 0.22, h, zz - 0.008, zz + 0.008, 0xc8ccd0, [0.95, 0.5, 0.8, 0.8, 0.85, 0.7]);
        };
        const cyl = (x, z, y0, y1, rad, n, hex) => { for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
          q(V, [x + Math.cos(a0) * rad, y0, z + Math.sin(a0) * rad], [x + Math.cos(a1) * rad, y0, z + Math.sin(a1) * rad], [x + Math.cos(a1) * rad, y1, z + Math.sin(a1) * rad], [x + Math.cos(a0) * rad, y1, z + Math.sin(a0) * rad], lc(hex, 0.7 + 0.25 * Math.cos((a0 + a1) / 2 - 0.6)));
          V.p.push(x, y1, z, x + Math.cos(a0) * rad, y1, z + Math.sin(a0) * rad, x + Math.cos(a1) * rad, y1, z + Math.sin(a1) * rad); const t = lc(hex, 0.95); V.c.push(...t, ...t, ...t); } };
        const rr = rng(6200 + Math.round(cx * 10) + (face > 0 ? 0 : 500));
        if (kind === 'gold') {
          /* the goldsmith: white and bright, a red back wall of chains, mirrors down both sides, an L of glass counters lit
             from inside with the trays under the glass */
          onBack(-1.95, 1.95, 0.95, 2.55, MC.goldWall, 0.95);
          box(-1.98, 1.98, 0.9, 0.95, -D + 0.04, -D + 0.08, 0xc8a040); box(-1.98, 1.98, 2.55, 2.6, -D + 0.04, -D + 0.08, 0xc8a040);
          for (const sx of [-1, 1]) { const xw = sx * (W2 - 0.015);
            q(V, [xw, 1.05, -1.6], [xw, 1.05, -4.9], [xw, 2.45, -4.9], [xw, 2.45, -1.6], lc(0xb8c8d0, 0.95));
            box(xw - 0.012, xw + 0.012, 1.02, 1.05, -4.92, -1.58, 0xc8a040); box(xw - 0.012, xw + 0.012, 2.45, 2.48, -4.92, -1.58, 0xc8a040); }
          glassCounter(-2.0, 0.9, -1.35, -0.75, 1.05, 0xf4f2ec, 0xc8a040, MC.goldTray);
          glassCounter(-W2 + 0.02, -1.55, -4.6, -1.5, 1.05, 0xf4f2ec, 0xc8a040, MC.goldTray);
          glassCounter(1.45, W2 - 0.02, -4.6, -2.2, 1.05, 0xf4f2ec, 0xc8a040, MC.goldTray);
          box(-1.9, 0.8, 0, 0.62, -2.2, -1.75, 0xe8e4dc);                                   // the counter behind the man: drawers, a till
          box(-0.6, -0.25, 0.62, 0.74, -2.1, -1.85, 0x2a2a2e);
          for (const x of [-1.6, 0.4]) { cyl(x, -0.42, 0, 0.62, 0.17, 10, 0xc8a040); cyl(x, -0.42, 0.62, 0.68, 0.19, 12, 0x8a1418); }   // two stools for its customers
        } else if (kind === 'clock') {
          /* the clock and watch repairer: clocks covering the walls, a glass counter of watches, his bench and lamp at the
             side, a tall clock in the corner */
          onBack(-2.1, 2.1, 0.75, 2.75, MC.clockWall, 0.92);
          onLeft(-0.6, -4.9, 1.2, 2.7, MC.clockWall, 0.88); onRight(-0.6, -4.9, 1.2, 2.7, MC.clockWall, 0.88);
          glassCounter(-1.7, 1.2, -1.45, -0.9, 1.0, 0x6a4a2c, 0x2a2a2e, MC.watchTray);
          box(1.35, 2.1, 0, 0.74, -2.6, -1.5, 0x5a3c22); box(1.35, 2.1, 0.74, 0.77, -2.6, -1.5, 0x7a5a3a);   // the bench
          box(1.9, 1.94, 0.77, 1.25, -2.2, -2.16, 0x2a2a2e); box(1.62, 1.94, 1.23, 1.27, -2.2, -2.16, 0x2a2a2e); box(1.56, 1.68, 1.14, 1.24, -2.22, -2.12, 0x3a3a40);
          box(1.5, 1.74, 0.77, 0.8, -1.95, -1.7, 0xd8d8dc);
          box(-2.05, -1.6, 0, 1.95, -5.4, -5.1, 0x4a2c18); box(-1.95, -1.7, 1.45, 1.75, -5.11, -5.09, 0xf2ecd8);   // the tall clock, its face
          cyl(1.2, -2.9, 0, 0.5, 0.16, 10, 0x2a2a2e);
        } else if (kind === 'prov') {
          /* the provision shop: shelved to the ceiling, packets hung in strips across its front, crates out at its foot */
          onLeft(-0.5, -5.0, 0.1, 2.5, MC.goods, 0.9); onRight(-0.5, -5.0, 0.1, 2.5, MC.goods, 0.9);
          onBack(-1.8, 1.8, 0.1, 2.5, MC.goods, 0.85);
          for (const hx of [-1.6, -0.9, 0.9, 1.6]) pic([hx - 0.25, 1.35, -0.12], [hx + 0.25, 1.35, -0.12], [hx + 0.25, 2.6, -0.12], [hx - 0.25, 2.6, -0.12], MC.hang, 0.92);
          for (let k = 0; k < 5; k++) { const x0 = -1.9 + k * 0.42 + rr() * 0.05, col = [0xc82a2a, 0x2a5ab8, 0x2a8a4a][k % 3];
            box(x0, x0 + 0.38, 0, 0.3, -0.75, -0.35, col); box(x0 + 0.02, x0 + 0.36, 0.3, 0.33, -0.73, -0.37, [0xe8a020, 0xe86a2a, 0x8ac83a, 0xf2e2b0][(rr() * 4) | 0]); }
          box(1.0, 2.0, 0, 0.95, -1.9, -1.4, 0xd8d4cc); box(1.3, 1.6, 0.95, 1.15, -1.85, -1.6, 0x2a2a2e);   // the till
        } else if (kind === 'tailor') {
          /* the tailor: rails of finished clothes down the right, bolts of cloth on the back wall, the cutting table and the
             machine, a long mirror */
          onBack(-1.9, 1.9, 0.5, 2.6, MC.fabric, 0.9);
          for (const z0 of [-0.6, -2.4]) { box(W2 - 0.55, W2 - 0.52, 1.75, 1.78, z0 - 1.6, z0, 0xc8ccd0);
            for (let k = 0; k < 13; k++) { const zz = z0 - 0.08 - k * 0.115, col = [0xe8e8e4, 0x3a5a9a, 0xc8443a, 0x2a2a2e, 0x8a7a5a, 0x4a8a5a, 0xd888a8][(rr() * 7) | 0], len = 0.65 + rr() * 0.45;
              box(W2 - 0.78, W2 - 0.3, 1.74 - len, 1.72, zz - 0.035, zz + 0.035, col, [0.9, 0.5, 0.75, 0.75, 0.82, 0.62]); } }
          box(-1.6, 0.4, 0, 0.88, -2.9, -2.1, 0x8a6a4a); box(-1.62, 0.42, 0.88, 0.91, -2.92, -2.08, 0xd8c8a8);   // the cutting table
          box(-1.4, -0.95, 0.91, 1.15, -2.7, -2.45, 0x2a2a2e); box(-1.38, -1.0, 1.15, 1.22, -2.68, -2.6, 0x2a2a2e);  // the machine
          q(V, [-W2 + 0.012, 0.3, -1.2], [-W2 + 0.012, 0.3, -1.9], [-W2 + 0.012, 2.1, -1.9], [-W2 + 0.012, 2.1, -1.2], lc(0xb8c8d0, 0.95));   // the mirror
          box(0.6, 1.8, 0, 0.95, -1.5, -1.0, 0xe8e0d4);
        } else if (kind === 'prayer') {
          /* the prayer-goods shop: red and gold to the ceiling, joss sticks in buckets at its front, gold paper in stacks,
             red lanterns hung */
          onBack(-2.0, 2.0, 0.2, 2.6, MC.prayer, 0.9); onLeft(-0.4, -5.0, 0.2, 2.6, MC.prayer, 0.88); onRight(-0.4, -5.0, 0.2, 2.6, MC.prayer, 0.88);
          for (let k = 0; k < 4; k++) { const x = -1.8 + k * 0.3; cyl(x, -0.45, 0, 0.32, 0.12, 10, 0xc8a040);
            for (let j = 0; j < 9; j++) { const a = j * 0.7, d = 0.02 + (j % 3) * 0.03; box(x + Math.cos(a) * d - 0.004, x + Math.cos(a) * d + 0.004, 0.32, 0.95 + rr() * 0.2, -0.45 + Math.sin(a) * d - 0.004, -0.45 + Math.sin(a) * d + 0.004, j % 2 ? 0xd83a2a : 0xe8b82a); } }
          for (let k = 0; k < 4; k++) box(0.2 + k * 0.42, 0.56 + k * 0.42, 0, 0.18 + rr() * 0.3, -0.85, -0.45, 0xf2d04a);
          for (const lx of [-1.2, 0, 1.2]) { cyl(lx, -0.6, 2.35, 2.62, 0.2, 10, 0xc81a1a); box(lx - 0.006, lx + 0.006, 2.62, HC, -0.606, -0.594, 0xc8a040); cyl(lx, -0.6, 2.3, 2.35, 0.05, 6, 0xe8b82a); }
          box(-0.9, 0.9, 0, 0.95, -2.4, -1.9, 0x7a1416);
        }
        const G2 = new THREE.Group(); G2.position.set(cx, 0, zf); G2.rotation.y = face > 0 ? 0 : Math.PI; S0.add(G2);
        const mk = (T, mat, uv) => { if (!T.p.length) return null; const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(T.p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(T.c, 3));
          if (uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(T.u, 2));
          geo.computeBoundingSphere(); const m = new THREE.Mesh(geo, mat); G2.add(m); return m; };
        mk(V, mMallC); mk(A, mMallT, true); const gm = mk(GL, mMallG); if (gm) gm.renderOrder = 2;
        return G2;
      }
      /* THE CORRIDOR: terrazzo, a skylight's soft grey down its middle, the other units' fronts and their signs (v24.37: the ones a shot can see open for the day, mallRoom) */
      { pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mTer, 0, 0, (COR.z0 + COR.z1) / 2, -Math.PI / 2);
        pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mCeil, 0, COR.H, (COR.z0 + COR.z1) / 2, Math.PI / 2);
        const sky = B({ color: 0xdfe6ec });
        pl(COR.x1 - COR.x0 - 0.6, 1.4, sky, 0, COR.H - 0.01, (COR.z0 + COR.z1) / 2, Math.PI / 2);
        for (const dz of [-0.76, 0.76]) bx(COR.x1 - COR.x0, 0.12, 0.12, mGloss, 0, COR.H - 0.06, (COR.z0 + COR.z1) / 2 + dz);
        const signs = [['JIN FU PROVISION', '金福', '#b81e24', '#fff4d8'], ['MEI LING TAILOR', '美玲', '#1e4a8a', '#ffffff'], ['TIONG HOE CLOCKS', '中和', '#2a2a2a', '#f2c84a'],
                       ['SIN HUAT PHARMACY', '新发', '#2a7a4a', '#ffffff'], ['GOOD LUCK GOLDSMITH', '好运', '#7a1a1a', '#f6d870'], ['KIM LEE MOBILE', '金利', '#e86a1a', '#ffffff']];
        const unitW = 4.8;
        const unit = (cx, z, face, sg, open) => {                 // face: +1 looks toward +z, −1 toward −z; (v24.37) open: its kind, its shutter rolled up
          const pz = z;
          if (open) mallRoom(open, cx, pz, face);
          else { const cur = new THREE.Mesh(new THREE.PlaneGeometry(unitW - 0.5, 2.8), mSlat); cur.position.set(cx, 1.4, pz); cur.rotation.y = face > 0 ? 0 : Math.PI; S0.add(cur);
            const ct2 = cur.material; void ct2; }
          bx(unitW - 0.3, 0.34, 0.3, mShutPaint, cx, 2.97, pz - face * 0.1);
          bx(unitW, COR.H - 3.14, 0.2, mWall, cx, 3.14 + (COR.H - 3.14) / 2, pz - face * 0.1);
          if (sg) { const s2 = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.46), B({ map: tex(makeShopSign(THREE, cnv, sg[0], sg[1], sg[2], sg[3])) })); s2.position.set(cx, 3.36, pz + face * 0.012); s2.rotation.y = face > 0 ? 0 : Math.PI; S0.add(s2); }
          bx(0.46, COR.H, 0.46, M({ color: 0xc8c4bc, roughness: 0.5 }), cx + unitW / 2, COR.H / 2, pz - face * 0.12);
        };
        /* (v24.37) who is where, each sign once (they were dealt in turn, and MEI LING's hung over two fronts): across the
           corridor the goldsmith, the clock shop and the provision shop open, a phone's and a desktop's look out of his shop
           holding them; either side of his own the tailor and the prayer-goods shop open, at a desktop's edges as his
           shutter goes up; the four no shot sees shut */
        signs.push(['HOCK SENG PRAYER ITEMS', '福成', '#9a1414', '#f6d870'], ['WAH LEE TRAVEL', '华利', '#1e5a8a', '#ffffff'], ['HAPPY OPTICAL', '眼镜', '#2a7a8a', '#ffffff']);
        for (const [cx, k, open] of [[-9.6, 7, null], [-4.8, 4, 'gold'], [0, 2, 'clock'], [4.8, 0, 'prov'], [9.6, 3, null]]) unit(cx, COR.z1, -1, signs[k], open);   // across the corridor
        for (const [cx, k, open] of [[-9.6, 5, null], [-4.8, 1, 'tailor'], [4.8, 6, 'prayer'], [9.6, 8, null]]) unit(cx, SHOP.z1, 1, signs[k], open);              // his neighbours
        /* (v24.37) the pillar at his shop's right: each unit stands one at its +x end, so his own end had none, and a 0.2 m
           slot beside his shutter opened onto nothing (a ray-cast and a desktop photograph found it) */
        bx(0.46, COR.H, 0.46, M({ color: 0xc8c4bc, roughness: 0.5 }), SHOP.x1, COR.H / 2, SHOP.z1 - 0.12);
        /* his own fascia over his shutter: a red GRAND OPENING banner (the sign proper is still on order) */
        bx(SHOP.x1 - SHOP.x0, COR.H - 3.14, 0.2, mWall, 0, 3.14 + (COR.H - 3.14) / 2, SHOP.z1 + 0.1);
        { const bn = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.4), M({ map: tex(makeShopBanner(THREE, cnv)), roughness: 0.6 })); bn.position.set(0, 3.36, SHOP.z1 + 0.21); S0.add(bn); }   // (v24.22: its words — the amulets, GRAND OPENING)
        /* the corridor's ends and an EXIT sign */
        for (const sx of [-1, 1]) pl(COR.z1 - COR.z0, COR.H, mWall, sx * COR.x1, COR.H / 2, (COR.z0 + COR.z1) / 2, 0, -sx * Math.PI / 2);
        { const ex = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.15), B({ map: tex(makeExitSign(THREE, cnv)) })); ex.position.set(COR.x1 - 0.02, 2.7, (COR.z0 + COR.z1) / 2); ex.rotation.y = -Math.PI / 2; S0.add(ex); }
        /* a mop bucket against a pillar, left by the cleaner whose broom we only hear */
        { const bk2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.3, 14), M({ color: 0xf2c218, roughness: 0.5 })); bk2.position.set(-4.2, 0.15, COR.z1 - 0.5); S0.add(bk2);
          const mop = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6), M({ color: 0x8a6a4a, roughness: 0.7 })); mop.position.set(-4.12, 0.7, COR.z1 - 0.45); mop.rotation.z = 0.2; S0.add(mop); }
      }
      /* (v24.22) and the stock stood, kind by kind, place by place */
      const KIND_H = { e4somdej: 0.052, e4khunpaen: 0.056, e4rian: 0.05, e4jatukham: 0.064, e4pidta: 0.03, e4kring: 0.04, e4meedmor: 0.17, e4bucha: 0.3, e4takrutsm: 1.0 };
      for (const [k, list] of stock) { const key = k.split('|')[0]; manyOf(key, list, S0, KIND_H[key] || 0.06); }
      shop.stockCount = [...stock.values()].reduce((a, l) => a + l.length, 0);
      /* (1 Jan 2027) what the modelled shop stands for: all that was built here but his amulets and their price cards, what lies on his counter, the carton, the flowers, the cleaner's bucket, the shutter's own moving parts */
      { const keep9 = new Set([shop.ledger, shop.pen, shop.phone && shop.phone.g, shop.curtain, shop.bar, shop.spill, shop.lapOld]), on9 = (q) => q.position.y > 1.0455 && q.position.y < 1.4 && Math.abs(q.position.x) <= 1.5 && q.position.z > -1.9 && q.position.z < -1.2, small9 = (q) => { const g = q.geometry.parameters || {}; return q.geometry.type === 'PlaneGeometry' && g.width < 0.05 && g.height < 0.05; };
        const stay9 = (q) => keep9.has(q) || on9(q) || (q.material && q.material.visible === false) || (q.isInstancedMesh ? !((q.geometry.parameters || {}).radius < 0.01) : q.isMesh && small9(q)) || (q.isGroup && (q.position.x === 1.35 && q.position.z === 0.9 || q.userData.flowers9)) || (q.isMesh && q.position.x < -4.1 && q.position.x > -4.21 && q.position.z > 7.6 && q.position.z < 7.8);
        /* (2 Jan 2027, found in a picture: the still pieces of this world are joined after this (mergeStatic), and what had been named here to step aside was by then part of something else: his old shop stood inside the new one, its frames before the new frames, its walls flickering through. So what steps aside is gathered first and joined by itself, as the yard's is) */
        const was9 = shop.was = new THREE.Group(); was9.name = 'shopWas'; was9.userData.dyn = true; for (const q of S0.children.filter(q => !stay9(q))) was9.add(q); S0.add(was9);
        ownShop(S0, { key: 'ph_own1', old: [was9], state: () => ({ led: shop.ledK, ceil: shop.ledK, night: false, u: shop.u }), levels: { top: 2.4, film: 1.25, paints: { tile: [1.50, 1.58, 1.70], terr: [0.80, 0.82, 0.84], oak: [1.50, 1.75, 1.85], rooms: [1.7, 1.6, 1.5], nshut: 1.6, alu: 2.2, prt: [1.2, 1.02, 1.0] }, shine: 16, w: [1.3, 1.06, 1, 1], pageB: 1, pageC: 1, hours: [[0.22, 1.25, 1, 1, 1, 1, 1, 1, 0.09], [0.51, 1.3, 1, 1, 1, 1, 1, 1, 0.14], [0.92, 1.2, 1, 1, 1, 1, 1, 1, 0.17], [0.96, 1.0, 1, 1, 1, 1, 1, 1, 0.2], [1.10, 1.42, 1, 1, 1, 1, 1, 1, 0.17]] } }); }
    }

    /* ---------------------------------------------------- WORLD T · THE TAXI HOME (K1)
       The rear-left seat of a Singapore taxi at night in the rain (the car faces −z; the uncle drives on the right): the
       front seats' backs, the dashboard and its red meter far off, the windscreen with its wipers, his window beside
       him beaded with rain and the city sliding past behind it, out of focus. The streetlights passing are painted on
       the cabin's own surfaces (an emissive sweep), never a light (v15.1). */
    /* (v24.21) the taxi's driver's side: the front seats' place, the wheel (centre, radius, its top tilted away from him)
       and where his hips sit on the seat's cushion (measured off e4seat: the cushion's middle 0.25–0.30 m over the
       floor, its backrest's front face 0.19 m behind the seat's centre) */
    const TSEAT = { z: -0.51 }, TWHEEL = { x: 0.38, y: 0.95, z: -0.95, r: 0.19, tilt: -0.44 };
    function buildTaxi() {
      const T0 = worldT;
      const mesh = (g, m, x, y, z, p = T0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = T0) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      /* a streetlight passing is a BAND of warm light sliding from the front of the cabin to the back (the car drives
         toward −z), painted on the surfaces' own emissive. One function for all four materials, so they share one
         program (three keys a program on onBeforeCompile's source). CP6: the first cut lit the whole cabin at once and
         at its peak it read as a beige box. (`sw * sw`, never pow(sw, 2.0): pow of a negative base is undefined.) */
      /* (v24.23) and under it the city's own glow, painted the same way (a light the room never adds — v15.1): each
         material's `userData.glow`, a little more on a face turned up or to a window, so the seats, the doors and the roof
         show their shape in the dark (Chad: "do as you suggested"). A lit black seat stays black under any light the
         world can afford, which is why turning TAXI's lights up alone left them black (photographed). The lamp's band is
         shaped the same way, mostly onto what faces up — a light from above coming in through the windows — because the
         band laid flat lit the seats' backs a flat beige at its peak (photographed, CP6's "beige box" again). A
         `function` so `this` is the material; every material shares the one program (its text is the cache key) and
         keeps its own `uGlow` */
      const sweepBand = function (sh) {
        sh.uniforms.uSweep = taxi.sweepU;
        sh.uniforms.uGlow = { value: (this.userData && this.userData.glow) || new THREE.Color(0, 0, 0) };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vSwZ;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nvSwZ = (modelMatrix * vec4(transformed, 1.0)).z;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSwZ;\nuniform float uSweep;\nuniform vec3 uGlow;')
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nW = inverseTransformDirection(normal, viewMatrix); float sw = (vSwZ - uSweep) / 0.6;\n'
            + '  totalEmissiveRadiance *= exp(-sw * sw) * (0.15 + 0.85 * max(nW.y, 0.0) + 0.35 * abs(nW.x));\n'
            + '  totalEmissiveRadiance += uGlow * (0.55 + 0.45 * abs(nW.x) + 0.6 * max(nW.y, 0.0)); }');
      };
      const glowOf = (m, r, g, b) => { m.userData.glow = new THREE.Color(r, g, b); return m; };
      const sweepM = (o, gl) => { const m = glowOf(M(o), ...gl); m.onBeforeCompile = sweepBand; taxi.sweep.push(m); return m; };
      /* (v24.23) the roof's lining the pale grey fabric a taxi's is, and the doors a dark grey rather than black — under
         TAXI's lifted light the car's inside reads as a car's inside, not a black box round its windows (Chad: "do as you
         suggested"; photographed: two thirds of a phone's frame had been black roof and black seat backs) */
      /* the glows, linear: what each needs to sit 30–45 of 255 on screen in the dark (the roof the palest, the dash the
         darkest), worked through the exposure and the tone curve and then photographed */
      const mSeat = sweepM({ color: 0x23262e, roughness: 0.9 }, [0.008, 0.007, 0.0075]), mPanel = sweepM({ color: 0x27282e, roughness: 0.7 }, [0.009, 0.008, 0.0085]);
      const mLiner = sweepM({ color: 0x77757c, roughness: 0.95 }, [0.022, 0.019, 0.02]);
      const mDash = sweepM({ color: 0x141518, roughness: 0.6 }, [0.006, 0.005, 0.0055]), mChrome = M({ color: 0x9aa0a6, roughness: 0.25, metalness: 0.9 });
      const W = 0.76, FLOOR = 0.32, ROOF = 1.5;
      /* the shell: floor, roof liner, the door panels to the belt line, pillars */
      bx(2 * W, 0.02, 3.2, mPanel, 0, FLOOR, -0.4);
      bx(2 * W, 0.02, 2.31, mLiner, 0, ROOF, -0.055); bx(2 * W, 0.06, 0.06, mPanel, 0, 1.475, -1.2);
      for (const sx of [-1, 1]) {
        bx(0.05, 0.66, 2.6, mPanel, sx * W, FLOOR + 0.33, -0.3);                  // the doors below the windows
        bx(0.06, 0.06, 2.6, mPanel, sx * (W - 0.03), 0.98, -0.3);                  // the belt line's sill
        bx(0.06, 0.5, 0.1, mPanel, sx * W, 1.24, -0.1);                            // the B-pillar
        bx(0.06, 0.5, 0.16, mPanel, sx * W, 1.24, 0.85);                           // the C-pillar
        const ap = bx(0.06, 0.72, 0.06, mPanel, sx * (W - 0.04), 1.24, -1.46); ap.rotation.x = 0.86;   // the A-pillar along the screen
        bx(0.08, 0.04, 0.5, mPanel, sx * (W - 0.06), 0.86, 0.35);                  // the arm rest
      }
      /* the seats: the bench he sits on, the two front seats' backs with their headrests */
      bx(1.4, 0.16, 0.56, mSeat, 0, 0.6, 0.62); const rb = bx(1.4, 0.64, 0.14, mSeat, 0, 0.98, 0.95); rb.rotation.x = -0.18;
      const backs = [];
      for (const sx of [-1, 1]) {                    // CP6: a rounded shoulder, bolsters and a headrest, not a slab
        const sb = new THREE.Group(); sb.position.set(sx * 0.38, 0.92, -0.18); sb.rotation.x = -0.12; T0.add(sb);
        sb.userData.dyn = true; backs.push(sb);      // (v24.21: the fallback, kept out of the merge — mergeStatic)
        bx(0.5, 0.56, 0.14, mSeat, 0, -0.05, 0, sb);
        const top = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 14), mSeat, 0, 0.23, 0, sb); top.rotation.z = Math.PI / 2;
        for (const bs of [-1, 1]) mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.56, 10), mSeat, bs * 0.25, -0.05, 0.01, sb);
        const hr = mesh(new THREE.SphereGeometry(0.1, 16, 10), mSeat, 0, 0.44, -0.05, sb); hr.scale.set(1.3, 0.85, 0.55);
        bx(0.02, 0.1, 0.02, mChrome, -0.06, 0.32, -0.05, sb); bx(0.02, 0.1, 0.02, mChrome, 0.06, 0.32, -0.05, sb); }
      /* (v24.21) THE FRONT SEATS ARE A REAL MODEL (Chad, 30 Oct: "Why are there still ugly generated trucks, replace all of
         them with real truck models"): a reference picture of a car's front seat on white, checked, then Meshy's
         image-to-3D and its remesh (masters/v24.20/make.sh), 9,061 triangles at 1.08 m, turned to face the road. Each
         stands on the floor with its backrest's rear where the drawn back's was (TSEAT.z, measured off the file: the rear
         at +0.40 of its own depth), and the passing streetlight's band rides its leather too; the drawn backs only if the
         file never lands */
      parseOnce('e4seat').then(({ scene: ss }) => {
        if (!alive) return;
        for (const sx of [-1, 1]) {
          const m = ss.clone(true); m.position.set(sx * 0.38, FLOOR, TSEAT.z); T0.add(m);
          m.traverse(o => { if (!o.isMesh) return; o.castShadow = false; o.receiveShadow = true;
            const mm = o.material = glowOf(o.material.clone(), 0.0075, 0.0065, 0.0065); mats.push(mm); mm.onBeforeCompile = sweepBand; taxi.sweep.push(mm); });   // (v24.23) black leather: its shoulders catch the most
        }
        for (const b of backs) b.visible = false;
      }).catch(err => { console.warn('e4seat failed to load', err); if (ctx.loadFail) ctx.loadFail('e4seat', err); });
      /* (v24.21) the driver's wheel and its column, on the right as Singapore drives — the taxi uncle's hands on it */
      { const wg = new THREE.Group(); wg.position.set(TWHEEL.x, TWHEEL.y, TWHEEL.z); wg.rotation.x = TWHEEL.tilt; T0.add(wg);
        wg.add(new THREE.Mesh(new THREE.TorusGeometry(TWHEEL.r, 0.018, 8, 36), mDash));
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 14), mDash); hub.rotation.x = Math.PI / 2; wg.add(hub);
        for (const a of [0, Math.PI, -Math.PI / 2]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.022, 0.014), mDash); sp.position.set(Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0); sp.rotation.z = a; wg.add(sp); }
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.42, 10), mDash); col.rotation.x = Math.PI / 2; col.position.z = -0.21; wg.add(col); }
      /* the dashboard, far off: its top, the meter's red figures, a phone in its holder glowing with a map. (v24.23, by
         photograph: at x 0.24 the phone stood right behind the uncle's left hand on the wheel from the back seat, so he
         read as a man on his phone while he drove — it stands on a stalk on the dash's top just right of the meter now,
         clear of his hands from both seats' views: 9° from his hand on a phone, 9° on a desktop) */
      bx(2 * W, 0.08, 0.5, mDash, 0, 0.96, -1.42); bx(2 * W, 0.34, 0.06, mDash, 0, 0.78, -1.18);
      { const mt = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.05), B({ map: tex(makeMeter(THREE, cnv)) })); mt.position.set(0.0, 1.03, -1.2); mt.rotation.x = -0.25; T0.add(mt); taxi.meter = mt;
        const PH = { x: 0.06, y: 1.17, z: -1.34 }, mHold = M({ color: 0x0c0c10, roughness: 0.3 });
        const ph2 = bx(0.08, 0.15, 0.012, mHold, PH.x, PH.y, PH.z); ph2.rotation.x = -0.2;
        bx(0.014, 0.1, 0.014, mHold, PH.x, 1.045, PH.z - 0.01);                       // its stalk, down to the dash's top
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.135), B({ map: tex(makeNavMap(THREE, cnv)) })); scr.position.set(PH.x, PH.y, PH.z + 0.008); scr.rotation.x = -0.2; T0.add(scr); }
      /* the city outside (v24.33): a street built at its distances, run past on the coda's clock — buildTaxiStreet, where
         v24.23's painted strips slid past the windows (makeCityNight, retired with them) */
      buildTaxiStreet();
      /* his window and the windscreen: rain on them */
      { const side = rainGlassMat({ cx: 22, cy: 12, hi: 0xffd8b4, slide: 0.4, rate: 0.08, k: 0.55, dark: 0.24, dir: [-0.85, -0.5] });   // back and down
        const g1 = mesh(new THREE.PlaneGeometry(0.86, 0.46), side, -W + 0.012, 1.22, 0.38); g1.rotation.y = Math.PI / 2; g1.userData.dyn = true; g1.renderOrder = 3;
        const g2 = mesh(new THREE.PlaneGeometry(0.78, 0.46), side, -W + 0.012, 1.22, -0.58); g2.rotation.y = Math.PI / 2; g2.userData.dyn = true; g2.renderOrder = 3;
        const front = rainGlassMat({ cx: 40, cy: 17, hi: 0xffcc98, slide: 0.18, rate: 0.16, k: 0.5, dark: 0.24, dir: [0, 1] });   // the wind pushes them up
        const ws = mesh(new THREE.PlaneGeometry(2 * W, 0.66), front, 0, 1.24, -1.46); ws.rotation.x = 0.86; ws.userData.dyn = true; ws.renderOrder = 3;
        taxi.glass.push(side, front);
        /* the wipers, pivoting at the screen's foot in its own plane */
        const wp = new THREE.Group(); wp.position.set(0, 1.035, -1.7); wp.rotation.x = 0.86; T0.add(wp); wp.userData.dyn = true;
        for (const px of [-0.42, 0.16]) { const piv = new THREE.Group(); piv.position.set(px, 0, 0.01); wp.add(piv);
          const arm = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.012, 0.012), M({ color: 0x0a0a0a, roughness: 0.6 })); arm.position.x = 0.3; piv.add(arm);
          taxi.wipers.push(piv); } }
    }
    /* (v24.33) THE STREET BEHIND THE RAIN, BUILT (Chad, 2 Nov 2026: "i think the view out the taxi window can be improved
       further"). v24.23 painted the city on two sheets sliding past his window, and through the wet glass it read as
       smears with no depth (photographed). Now a Singapore road at night stands in World T and runs past the cabin on the
       coda's own clock (TST.V metres a second; taxi.d, set by codaFrame, so a seek lands the same street): beside his
       window the kerb, the footpath, the lamp posts and the palms race past, the void-deck shops of the HDB blocks go by
       lit along the next road back, a second row of blocks drifts behind them, and through the windscreen the road runs
       on — its lanes, the median's palms and double lamps, a car ahead, oncoming lights. Two segments of TST.SEG metres
       leapfrog; the far end is in TAXI's fog. Everything is painted light — unlit sheets, glows, pools on the ground, the
       lights again in the wet road — and no light is added (v15.1); the palms and the cars are the chapter's own real
       models (v24.13, v24.20), the cars' glass painted, so no empty seat shows. The cabin's sweep band is the lamps
       passing overhead now, read off the same street */
    const TST = { V: 13.5, SEG: 120, LAMPS: [-8, -38, -68, -98], MLAMPS: [-23, -53, -83, -113] };
    const street = { segs: [], lights: [], refl: null, reflPos: null, cars: [], people: [], eye: new THREE.Vector3() };
    function buildTaxiStreet() {
      const T0 = worldT, SG = TST.SEG;
      const tGlow = tex(makeGlow(THREE, cnv)), tStreak = tex(makeStreak(THREE, cnv));
      const mRoad = B({ color: 0x0a0a0e }), mGround = B({ color: 0x0c0d11 }), mFoot = B({ color: 0x18181d }), mKerb = B({ color: 0x34343a });
      const mVerge = B({ color: 0x0b100b }), mMark = B({ color: 0xa8a8a4 }), mPole = B({ color: 0x24262a }), mHead = B({ color: 0xfff1dc });
      const mEnd = B({ color: 0x131419 });
      const mPool = B({ map: tGlow, color: 0xffd2a0, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
      /* the shops' light out over the walk in front of them, brightest at their fronts (photographed: without it the lower
         half of his window was black ground) */
      const tSpill = (() => { const [c, x] = sized(cnv, 64, 8), g = x.createLinearGradient(0, 0, 64, 0);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.fillRect(0, 0, 64, 8); return tex(done(THREE, c, false)); })();
      const mSpill = B({ map: tSpill, color: 0xffe6c4, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
      /* (v24.35) THE SHOPS UNDER THE BLOCKS, BUILT (Chad, 2 Nov 2026: "Those storefronts the taxi pass by are not real, at
         least put more effort into it"). v24.33 painted them on a sheet at each block's foot. Now each block stands on its
         covered walkway — the columns along its front, the tubes in its ceiling, the beam over it with each shop's lightbox
         — and behind the walkway a row of real rooms with their fronts open: a minimart (aisles, a wall of fridges, its
         till by the door, the ice-cream chest out front), a provision shop (shelved to the ceiling, its crates, a table of
         snacks and its rice out on the walk, snacks hanging in strips), a clinic behind its frosted front, a bakery's
         counter of trays, a hair salon (mirrors, chairs, its pole by the door), a medical hall (its wall of drawers, its
         jars), a laundromat, a hardware shop shuttered for the night, and the lift lobby with the block's number and its
         recycling bins; on about half the blocks a coffee shop on the near corner, two units wide and open on its side: its
         stalls along the back (drinks, noodles, economy rice, one shut), their signs and the drinks menu, round tables with
         their stools inside and out on the walk, its fans, its fridge, a TV high on the wall; a bicycle at a column. All
         painted light (v15.1): unlit, each face as bright as the light on it (baked into its vertex colours), the pictures
         from makeStoreAtlas. Two meshes a segment and a Points of the lightboxes' and tubes' glows; the shops have their
         own seeded stream, so the blocks stand exactly where v24.33 put them. */
      const ATL = makeStoreAtlas(THREE, cnv), CELL = ATL.cells;
      const mShopC = B({ vertexColors: true, side: THREE.DoubleSide });
      const mShopT = B({ map: tex(ATL.tex), vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.5 });
      const mShopGlow = new THREE.PointsMaterial({ map: tGlow, size: 2.6, sizeAttenuation: true, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(mShopGlow);
      const SH = { XF: -11.6, XB: -17.4, XW: -8.95, XC: -9.25, YF: 0.18, YS: 3.72, YC: 3.4 };
      const _sc = new THREE.Color();
      const lc = (hex, k = 1) => { _sc.set(hex); return [_sc.r * k, _sc.g * k, _sc.b * k]; };
      /* a quad of four corners in colours (one, or one a corner), or in a cell of the atlas: the shops are drawn from both
         sides, so its winding does not matter; a cell's u runs from its first corner to its second, v from the second to
         the third */
      const qC = (V, a, b, c, d, ca, cb = ca, cc = ca, cd = ca) => { V.p.push(...a, ...b, ...c, ...a, ...c, ...d); V.c.push(...ca, ...cb, ...cc, ...ca, ...cc, ...cd); };
      const qT = (A, a, b, c, d, cell, k = 1) => {
        const [u0, v0, u1, v1] = cell, t = lc(0xffffff, k);
        A.p.push(...a, ...b, ...c, ...a, ...c, ...d); for (let i = 0; i < 6; i++) A.c.push(...t);
        A.u.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
      };
      /* a face toward the road (+x), its bottom-left the higher z as the road sees it; a side wall's face from the front
         (xF) to the back (xB); a floor or a ceiling */
      const fX = (x, y0, y1, zHi, zLo) => [[x, y0, zHi], [x, y0, zLo], [x, y1, zLo], [x, y1, zHi]];
      const fZ = (z, y0, y1, xF, xB) => [[xF, y0, z], [xB, y0, z], [xB, y1, z], [xF, y1, z]];
      const fY = (y, x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
      /* a box, each face as bright as the light on it, K = [top, bottom, +x, −x, +z, −z]: out on the walk lit from the
         shops behind it and the tubes over it (KO), inside a shop from its ceiling (KI); `skip` names faces never seen */
      const KO = [0.9, 0.35, 0.42, 0.85, 0.62, 0.62], KI = [0.78, 0.42, 0.68, 0.55, 0.6, 0.6];   // (photographed: a shop at full white read as a glare)
      const bC = (V, x0, x1, y0, y1, z0, z1, hex, K = KI, skip = '') => {
        const c = (i) => lc(hex, K[i]);
        if (!skip.includes('t')) qC(V, ...fY(y1, x0, x1, z0, z1), c(0));
        if (!skip.includes('b')) qC(V, ...fY(y0, x0, x1, z0, z1), c(1));
        if (!skip.includes('p')) qC(V, ...fX(x1, y0, y1, z1, z0), c(2));
        if (!skip.includes('n')) qC(V, ...fX(x0, y0, y1, z1, z0), c(3));
        if (!skip.includes('z')) qC(V, ...fZ(z1, y0, y1, x1, x0), c(4));
        if (!skip.includes('w')) qC(V, ...fZ(z0, y0, y1, x1, x0), c(5));
      };
      /* an upright cylinder (a table's top, a stool, a fan's hub), its side and its top; and one in a cell (the salon's pole) */
      const cyC = (V, x, z, y0, y1, rad, n, hex, kTop = 1, kSide = 0.72) => {
        const top = lc(hex, kTop);
        for (let i = 0; i < n; i++) {
          const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
          qC(V, [x + c0 * rad, y0, z + s0 * rad], [x + c1 * rad, y0, z + s1 * rad], [x + c1 * rad, y1, z + s1 * rad], [x + c0 * rad, y1, z + s0 * rad], lc(hex, kSide * (0.8 + 0.2 * (c0 + c1) / 2)));
          V.p.push(x, y1, z, x + c0 * rad, y1, z + s0 * rad, x + c1 * rad, y1, z + s1 * rad); V.c.push(...top, ...top, ...top);
        }
      };
      const cyT = (A, x, z, y0, y1, rad, n, cell, k = 1) => {
        const [u0, v0, u1, v1] = cell, t = lc(0xffffff, k);
        for (let i = 0; i < n; i++) {
          const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, uA = u0 + (u1 - u0) * i / n, uB = u0 + (u1 - u0) * (i + 1) / n;
          const p0 = [x + Math.cos(a0) * rad, 0, z + Math.sin(a0) * rad], p1 = [x + Math.cos(a1) * rad, 0, z + Math.sin(a1) * rad];
          A.p.push(p0[0], y0, p0[2], p1[0], y0, p1[2], p1[0], y1, p1[2], p0[0], y0, p0[2], p1[0], y1, p1[2], p0[0], y1, p0[2]);
          A.u.push(uA, v0, uB, v0, uB, v1, uA, v0, uB, v1, uA, v1); for (let j = 0; j < 6; j++) A.c.push(...t);
        }
      };
      /* floor tiles, 1.45 m of the cell a quad, the last of a row cut to fit (and its cell with it); k0 at x0, k1 at x1 */
      const tileQ = (A, x0, x1, zHi, zLo, y, k0, k1) => {
        const TS = 1.45, [u0, v0, u1, v1] = CELL.tiles;
        for (let xa = x0; xa > x1 + 1e-6; xa -= TS) {
          const xb = Math.max(x1, xa - TS), fx = (xa - xb) / TS, k = k0 + (k1 - k0) * ((x0 - (xa + xb) / 2) / Math.max(1e-6, x0 - x1));
          for (let za = zHi; za > zLo + 1e-6; za -= TS) {
            const zb = Math.max(zLo, za - TS), fz = (za - zb) / TS;
            qT(A, [xa, y, za], [xa, y, zb], [xb, y, zb], [xb, y, za], [u0, v0, u0 + (u1 - u0) * fz, v0 + (v1 - v0) * fx], k);
          }
        }
      };
      const SROOM = {
        mart: { wall: 0xe4e8ea, floor: 0xd2d6d4, light: 0xffffff }, prov: { wall: 0xd4c4a4, floor: 0xbcb098, light: 0xfff0d4 },
        clinic: { wall: 0xf0f2f0, floor: 0xd6dad6, light: 0xffffff }, bakery: { wall: 0xf0dabe, floor: 0xd4c0a2, light: 0xfff0c8 },
        salon: { wall: 0xf0e4ec, floor: 0xd6ced2, light: 0xffffff }, med: { wall: 0xc6a676, floor: 0xa6885e, light: 0xffe2b0 },
        laundry: { wall: 0xe6eef2, floor: 0xced6da, light: 0xffffff }, kopi: { wall: 0xdedacd, floor: 0xd0c8b8, light: 0xf4fbff },
        lift: { wall: 0xd6d2c6, floor: 0xc8c0b0, light: 0xf4fbff }
      };
      const KINDS = ['mart', 'prov', 'clinic', 'bakery', 'salon', 'med', 'laundry', 'hard'];
      const SIGNS = { kopi: 'sKopi', mart: 'sMart', prov: 'sProv', clinic: 'sClinic', bakery: 'sBakery', salon: 'sSalon', med: 'sMed', laundry: 'sLaundry', hard: 'sHard' };
      const GLOWC = { kopi: 0x3aa860, mart: 0x4a80d8, prov: 0xe04a3a, clinic: 0xd8f0ec, bakery: 0xe08a3a, salon: 0xb050a0, med: 0xc03a2a, laundry: 0x3ab0d0, lift: 0x6a7ad0 };
      const PAL3 = [0xc8302a, 0xe8b82a, 0x2a6ac8, 0x2a9a4a, 0xe86a1a], STOOL = [0x2a5ab0, 0xc03030, 0x2a8a4a, 0x8a5a2a];
      /* one block's walk and its shops, from z0 along L toward −z, into the segment's V (colours), A (pictures), GP (glows);
         answers whether its near corner is the coffee shop (its end wall then stands only behind the shop) */
      function shopRow(L, z0, rs, nBlk, V, A, GP, SE, plan) {
        const { XF, XB, XW, XC, YF, YS, YC } = SH, NU = Math.max(4, Math.round(L / 6.2)), UW = L / NU;
        /* who stands where: the coffee shop on the near corner of about half the blocks (two units), the lift lobby in the
           middle, the rest dealt from the kinds — no kind twice in a block, so at most one shut. A `plan` (by unit; 'kopi'
           takes two) puts chosen kinds where his window looks, and the deal fills the rest without them */
        const deck = KINDS.filter(k => !(plan || []).includes(k));
        for (let q = deck.length - 1; q > 0; q--) { const j = (rs() * (q + 1)) | 0; [deck[q], deck[j]] = [deck[j], deck[q]]; }
        const units = []; let i = 0;
        if (plan) {
          for (let d = 0; i < NU;) {
            const want = plan[i];
            if (want === 'kopi' && i + 1 < NU) { units.push({ kind: 'kopi', i0: i, n: 2 }); i += 2; }
            else { units.push({ kind: want && want !== 'kopi' ? want : deck[d++ % deck.length], i0: i, n: 1 }); i++; }
          }
        } else {
          if (rs() < 0.55) { units.push({ kind: 'kopi', i0: 0, n: 2 }); i = 2; }
          const lobby = Math.min(NU - 1, Math.max(i, (NU / 2) | 0));
          for (let d = 0; i < NU; i++) units.push(i === lobby ? { kind: 'lift', i0: i, n: 1 } : { kind: deck[d++ % deck.length], i0: i, n: 1 });
        }
        /* the walk's edge stepping down to the path, its ceiling, the beam over it */
        qC(V, ...fX(XW, 0.12, YF, z0, z0 - L), lc(0x8a8478, 0.35));
        qC(V, ...fY(YS, XF, -8.79, z0, z0 - L), lc(0xb8b2a6, 0.5), lc(0xb8b2a6, 0.34), lc(0xb8b2a6, 0.34), lc(0xb8b2a6, 0.5));
        qC(V, ...fX(-8.79, YS, 4.1, z0, z0 - L), lc(0xd6cebe, 0.3));
        /* the columns along its front, one at each party wall and at both ends, their skirting dark; the tubes, one a unit */
        for (let k = 0; k <= NU; k++) {
          const zc = z0 - k * UW;
          bC(V, XC - 0.25, XC + 0.25, 0.42, YS, zc - 0.25, zc + 0.25, 0xd6cebe, KO, 'tb');
          bC(V, XC - 0.26, XC + 0.26, YF, 0.42, zc - 0.26, zc + 0.26, 0x5a5650, KO, 'b');
        }
        for (let k = 0; k < NU; k++) {
          const zc = z0 - (k + 0.5) * UW;
          bC(V, -10.66, -10.54, YS - 0.06, YS - 0.01, zc - 0.62, zc + 0.62, 0xf4fbff, [1, 1, 1, 1, 1, 1], 't');
          GP.p.push(-10.6, YS - 0.18, zc); GP.c.push(...lc(0xd8f0ff, 0.3));
        }
        /* a bicycle at a column, side-on to the road */
        const bike = (bz, hex) => {
          const bx = XW - 0.32, yW = YF + 0.34;
          const ring = (cz) => { for (let k = 0; k < 12; k++) { const a0 = k / 12 * Math.PI * 2, a1 = (k + 1) / 12 * Math.PI * 2;
            qC(V, [bx, yW + Math.sin(a0) * 0.29, cz + Math.cos(a0) * 0.29], [bx, yW + Math.sin(a0) * 0.34, cz + Math.cos(a0) * 0.34],
                  [bx, yW + Math.sin(a1) * 0.34, cz + Math.cos(a1) * 0.34], [bx, yW + Math.sin(a1) * 0.29, cz + Math.cos(a1) * 0.29], lc(0x18181a, 0.7)); } };
          const bar = (y0, za, y1, zb, w = 0.035, h2 = hex) => { const dy = y1 - y0, dz = zb - za, l = Math.hypot(dy, dz) || 1, ny = -dz / l * w / 2, nz = dy / l * w / 2;
            qC(V, [bx, y0 + ny, za + nz], [bx, y1 + ny, zb + nz], [bx, y1 - ny, zb - nz], [bx, y0 - ny, za - nz], lc(h2, 0.6)); };
          ring(bz + 0.52); ring(bz - 0.52);
          bar(yW, bz + 0.52, yW + 0.45, bz + 0.02); bar(yW + 0.45, bz + 0.02, yW + 0.5, bz - 0.42); bar(yW, bz - 0.52, yW + 0.5, bz - 0.42);
          bar(yW, bz + 0.52, yW, bz + 0.02); bar(yW + 0.5, bz - 0.42, yW + 0.62, bz - 0.48); bar(yW + 0.45, bz + 0.02, yW + 0.6, bz + 0.08);
          bar(yW + 0.62, bz + 0.0, yW + 0.62, bz + 0.18, 0.06, 0x111111); bar(yW + 0.62, bz - 0.4, yW + 0.66, bz - 0.56, 0.04, 0x222222);
        };
        if (rs() < 0.8) bike(z0 - UW * (1 + ((rs() * (NU - 1)) | 0)) + 0.9, PAL3[(rs() * PAL3.length) | 0]);
        let corner = false;
        for (const u of units) unit(u);
        return { corner };
        function unit({ kind, i0, n }) {
          const zA = z0 - i0 * UW, zB = zA - n * UW, Wu = n * UW, zc = (zA + zB) / 2, a = zA - 0.14, b = zB + 0.14;
          const Z = (s) => zA - s, X = (d) => XF - d, shut = kind === 'hard', kopi = kind === 'kopi', side = kopi && i0 === 0;
          if (side) corner = true;
          /* the walk before it, lit by it */
          const kw = shut ? 0.36 : 0.5;
          qC(V, ...fY(YF, XF, XW, zA, zB), lc(0xc8bfae, kw), lc(0xc8bfae, 0.3), lc(0xc8bfae, 0.3), lc(0xc8bfae, kw));
          /* its sign, over its own front under the walk's ceiling (the lift lobby's: the block's number) — (Chad, 2 Nov 2026,
             of a first build that had a lightbox on the beam over the walk as well: "Why are there 2 layers of signboard" ...
             "You should remove the top one not the lower one") — and its glow just before it */
          const sc = kind === 'lift' ? CELL['blk' + (nBlk % 4)] : CELL[SIGNS[kind]], sw = kind === 'lift' ? Math.min(2.6, Wu - 1.2) : (Wu - 1.0) * 0.9;
          qT(A, ...fX(XF + 0.05, 3.03, YS - 0.06, zc + sw / 2, zc - sw / 2), sc, shut ? 0.25 : 0.85);
          if (!shut) { GP.p.push(XF + 0.35, 3.35, zc); GP.c.push(...lc(GLOWC[kind] || 0xffffff, 0.3)); }
          /* its front: a pier at each party wall (none on the coffee shop's open side), the band over the opening, the
             shutter's box (or the shutter itself, down) */
          if (!side) bC(V, XF - 0.12, XF + 0.04, YF, YS, zA - 0.26, zA, 0xcfc8ba, KO, 'tb');
          bC(V, XF - 0.12, XF + 0.04, YF, YS, zB, zB + 0.26, 0xcfc8ba, KO, 'tb');
          qC(V, ...fX(XF + 0.03, 3.0, YS, zA, zB), lc(0xbdb6a8, 0.5));
          bC(V, XF - 0.06, XF + 0.16, 2.84, 3.0, b, a, 0x6a6e72, KO, 'n');
          if (shut) {
            qT(A, ...fX(XF + 0.05, YF, 2.86, a, (a + b) / 2), CELL.shutter, 0.6); qT(A, ...fX(XF + 0.05, YF, 2.86, (a + b) / 2, b), CELL.shutter, 0.6);
            return;
          }
          /* the room: its floor, its back wall, its side walls (not the open side), its ceiling and its lights */
          const P = SROOM[kind], tiled = kopi || kind === 'lift';
          if (tiled) tileQ(A, XF, XB, side ? zA : a, b, YF + 0.004, 0.66, 0.54);
          else qC(V, ...fY(YF + 0.004, XF, XB, a, b), lc(P.floor, 0.7), lc(P.floor, 0.55), lc(P.floor, 0.55), lc(P.floor, 0.7));
          qC(V, ...fX(XB, YF, YC, side ? zA : a, b), lc(P.wall, 0.58), lc(P.wall, 0.58), lc(P.wall, 0.7), lc(P.wall, 0.7));
          if (!side) qC(V, ...fZ(a, YF, YC, XF, XB), lc(P.wall, 0.6), lc(P.wall, 0.52), lc(P.wall, 0.64), lc(P.wall, 0.7));
          qC(V, ...fZ(b, YF, YC, XF, XB), lc(P.wall, 0.6), lc(P.wall, 0.52), lc(P.wall, 0.64), lc(P.wall, 0.7));
          qC(V, ...fY(YC, XF, XB, side ? zA : a, b), lc(P.wall, 0.45));
          const nL = Math.max(1, Math.round(Wu / 2.6));
          for (const d of [1.3, 3.8]) for (let k = 0; k < nL; k++) { const s = (k + 0.5) * Wu / nL; qC(V, ...fY(YC - 0.01, X(d - 0.3), X(d + 0.3), Z(s - 0.6), Z(s + 0.6)), lc(P.light, 1)); }
          if (side) {
            /* the coffee shop's open side: the band between its ceiling and the slab, a column at its corner */
            qC(V, ...fZ(zA, YC, 4.1, XF, XB), lc(0xd6cebe, 0.32));
            bC(V, XF - 0.42, XF - 0.02, YF, YC, zA - 0.4, zA, 0xd6cebe, KO, 'tb');
          }
          switch (kind) {
            case 'mart': {
              const nf = Math.max(2, Math.floor((Wu - 0.6) / 1.3)), fw = (Wu - 0.6) / nf;
              for (let k = 0; k < nf; k++) qT(A, ...fX(XB + 0.03, YF + 0.05, 2.15, Z(0.3 + k * fw), Z(0.3 + (k + 1) * fw - 0.05)), CELL.fridge, 0.86);
              bC(V, XB, XB + 0.75, 2.15, 2.4, b, a, 0x30343a, KI, 'nb');
              for (const sf of [0.34, 0.66]) {
                const zc2 = Z(Wu * sf), x0 = X(4.6), x1 = X(1.5);
                bC(V, x0, x1, 1.55, 1.6, zc2 - 0.32, zc2 + 0.32, 0xc8ccd0, KI, 'b');
                for (const [zz, cl] of [[zc2 + 0.32, CELL.goodsA], [zc2 - 0.32, CELL.goodsC]]) for (let q = 0; q < 2; q++) {
                  const xa = x1 - q * 1.55, xb = xa - 1.55; qT(A, [xa, YF, zz], [xb, YF, zz], [xb, 1.55, zz], [xa, 1.55, zz], cl, 0.92);
                }
                qT(A, ...fX(x1 + 0.01, YF, 1.55, zc2 + 0.32, zc2 - 0.32), CELL.goodsB, 0.76);
              }
              bC(V, X(1.6), X(0.4), YF, 1.0, Z(Wu - 0.35), Z(Wu - 1.25), 0x46566a, KI, 'b');
              bC(V, X(1.4), X(0.6), 1.0, 1.04, Z(Wu - 0.3), Z(Wu - 1.3), 0xd8d8d0, KI, 'b');
              bC(V, X(1.2), X(0.9), 1.04, 1.3, Z(Wu - 0.6), Z(Wu - 0.95), 0x22262c, KI, 'b');
              qT(A, ...fZ(b + 0.01, 1.1, 2.3, X(0.3), X(1.9)), CELL.goodsA, 0.76);
              for (let q = 0; q < 3; q++) qT(A, ...fZ(a - 0.01, YF, 2.0, X(1.6 + q * 1.35), X(2.95 + q * 1.35)), CELL.goodsB, 0.76);
              for (let q = 0; q < 2; q++) qT(A, ...fZ(b + 0.01, YF, 2.0, X(2.2 + q * 1.6), X(3.8 + q * 1.6)), CELL.goodsA, 0.76);
              bC(V, XF + 0.25, XF + 0.95, YF, 0.86, Z(1.45), Z(0.55), 0xe8ecee, KO, 'b');           // the ice-cream chest out on the walk
              bC(V, XF + 0.27, XF + 0.93, 0.86, 0.9, Z(1.43), Z(0.57), 0x9ab8d0, KO, 'b');
              break;
            }
            case 'prov': {
              for (let q = 0; q < 4; q++) {
                qT(A, ...fZ(a - 0.01, YF, 2.9, X(0.25 + q * 1.38), X(1.63 + q * 1.38)), q % 2 ? CELL.goodsC : CELL.goodsA, 0.76);
                qT(A, ...fZ(b + 0.01, YF, 2.9, X(0.25 + q * 1.38), X(1.63 + q * 1.38)), q % 2 ? CELL.goodsA : CELL.goodsB, 0.76);
              }
              const nb = Math.max(2, Math.round((Wu - 0.3) / 1.5)), bw = (Wu - 0.3) / nb;
              for (let k = 0; k < nb; k++) qT(A, ...fX(XB + 0.02, YF, 2.9, Z(0.15 + k * bw), Z(0.15 + (k + 1) * bw)), CELL.goodsB, 0.74);
              bC(V, X(1.5), X(0.4), YF, 0.95, Z(1.2), Z(0.3), 0x7a5a3a, KI, 'b');
              for (const [s, h0] of [[0.5, 0], [0.5, 0.3], [0.5, 0.6], [1.0, 0], [1.0, 0.3]]) {           // the crates out on the walk
                bC(V, XF + 0.2, XF + 0.55, YF + h0, YF + h0 + 0.3, Z(s + 0.42), Z(s), 0x76100a, KO, 'b');
                qT(A, ...fX(XF + 0.56, YF + h0, YF + h0 + 0.3, Z(s), Z(s + 0.42)), CELL.crate, 0.8);
              }
              const tz = Wu * 0.5;                                                                   // a folding table of snacks
              bC(V, XF + 0.25, XF + 0.85, 0.72, 0.75, Z(tz + 0.6), Z(tz - 0.6), 0x8a8a84, KO, 'b');
              for (const lx of [-0.55, 0.55]) bC(V, XF + 0.3, XF + 0.34, YF, 0.72, Z(tz + lx) - 0.02, Z(tz + lx) + 0.02, 0x4a4a48, KO, 'tb');
              for (let k = 0; k < 6; k++) { const s0 = tz - 0.55 + k * 0.19; bC(V, XF + 0.3, XF + 0.8, 0.75, 0.85 + rs() * 0.12, Z(s0 + 0.17), Z(s0), PAL3[(rs() * PAL3.length) | 0], KO, 'b'); }
              for (let k = 0; k < 3; k++) bC(V, XF + 0.2, XF + 0.7, YF + k * 0.22, YF + k * 0.22 + 0.22, Z(Wu - 0.3), Z(Wu - 0.95), 0xd6c8a8, KO, 'b');   // its rice
              for (const s of [1.7, Wu - 1.5]) qT(A, ...fX(XF + 0.15, 2.0, 2.95, Z(s), Z(s + 0.5)), CELL.hang, 1);
              break;
            }
            case 'clinic': {
              const dw = 1.0, ds = Wu - 0.25 - dw;                                                   // its door at the far side
              qT(A, ...fX(XF + 0.06, YF, 2.86, a, Z(ds / 2 + 0.12)), CELL.frosted, 0.82);
              qT(A, ...fX(XF + 0.06, YF, 2.86, Z(ds / 2 + 0.12), Z(ds + 0.14)), CELL.frosted, 0.82);
              for (const s of [ds + 0.14, ds + 0.14 + dw]) bC(V, XF, XF + 0.08, YF, 2.86, Z(s) - 0.03, Z(s) + 0.03, 0x3a3e44, KO, 'tb');
              bC(V, X(2.6), X(2.0), YF, 1.05, Z(Wu - 0.4), Z(Wu - 2.6), 0xe6e8e6, KI, 'b');
              bC(V, X(2.0), X(2.0) + 0.02, 0.6, 0.8, Z(Wu - 0.45), Z(Wu - 2.55), 0x16867a, KI, '');
              for (let k = 0; k < 4; k++) bC(V, X(1.0), X(0.5), YF, 0.47, Z(0.9 + k * 0.6), Z(0.4 + k * 0.6), 0x2a5a9a, KI, 'b');
              qT(A, ...fX(XB + 0.02, 1.0, 1.9, Z(Wu * 0.5 - 0.3), Z(Wu * 0.5 + 0.3)), CELL.poster1, 0.95);
              break;
            }
            case 'bakery': {
              const x0 = X(1.3), x1 = X(0.5), n2 = Math.max(2, Math.round((Wu - 0.8) / 1.2)), w2 = (Wu - 0.8) / n2;
              bC(V, x0, x1, YF, 1.15, Z(Wu - 0.4), Z(0.4), 0x9a9a92, KI, 'b');
              for (let k = 0; k < n2; k++) qT(A, ...fX(x1 + 0.01, YF + 0.05, 1.15, Z(0.4 + k * w2), Z(0.4 + (k + 1) * w2)), CELL.bread, 0.86);
              bC(V, x0, x1, 1.15, 1.18, Z(Wu - 0.4), Z(0.4), 0xe8eef0, KI, 'b');
              const nb = Math.max(2, Math.round((Wu - 0.4) / 1.3)), bw = (Wu - 0.4) / nb;
              for (const [y0, y1] of [[0.9, 1.7], [1.8, 2.6]]) for (let k = 0; k < nb; k++) qT(A, ...fX(XB + 0.02, y0, y1, Z(0.2 + k * bw), Z(0.2 + (k + 1) * bw)), CELL.bread, 0.78);
              break;
            }
            case 'salon': {
              for (let k = 0; k < 3; k++) {
                const d0 = 1.0 + k * 1.4, zc2 = Z(0.95), xc2 = X(d0 + 0.5);
                qT(A, ...fZ(a - 0.01, 0.95, 2.15, X(d0), X(d0 + 1.0)), CELL.mirror, 0.8);
                bC(V, xc2 - 0.24, xc2 + 0.24, 0.42, 0.55, zc2 - 0.24, zc2 + 0.24, 0x3a1818, KI, 'b');
                bC(V, xc2 - 0.24, xc2 + 0.24, 0.55, 1.15, zc2 - 0.3, zc2 - 0.22, 0x3a1818, KI, 'b');
                bC(V, xc2 - 0.08, xc2 + 0.08, YF, 0.42, zc2 - 0.08, zc2 + 0.08, 0x8a8a8a, KI, 'tb');
              }
              bC(V, X(4.4), X(1.0), 0.8, 0.88, a - 0.3, a, 0xf0f0ee, KI, 'b');
              bC(V, X(3.6), X(1.2), YF, 0.46, b, b + 0.45, 0x5a5a5c, KI, 'b');
              qT(A, ...fX(XB + 0.02, 1.1, 2.0, Z(Wu * 0.5 - 0.3), Z(Wu * 0.5 + 0.3)), CELL.poster2, 0.9);
              cyT(A, XF + 0.14, Z(0.42), 1.55, 2.3, 0.08, 8, CELL.pole, 1);
              cyC(V, XF + 0.14, Z(0.42), 2.3, 2.38, 0.1, 8, 0xe8e8e8, 1, 0.8); cyC(V, XF + 0.14, Z(0.42), 1.47, 1.55, 0.1, 8, 0xe8e8e8, 1, 0.8);
              break;
            }
            case 'med': {
              const nd = Math.max(2, Math.round((Wu - 0.3) / 1.6)), dw = (Wu - 0.3) / nd;
              for (let k = 0; k < nd; k++) qT(A, ...fX(XB + 0.02, 0.3, 3.0, Z(0.15 + k * dw), Z(0.15 + (k + 1) * dw)), CELL.drawers, 0.78);
              const nj = Math.max(2, Math.round((Wu - 1.2) / 1.2)), jw = (Wu - 1.2) / nj;
              bC(V, X(2.0), X(1.4), YF, 1.08, Z(Wu - 0.8), Z(0.4), 0x6a4a2a, KI, 'b');
              for (let k = 0; k < nj; k++) qT(A, ...fX(X(1.4) + 0.01, YF + 0.1, 1.05, Z(0.4 + k * jw), Z(0.4 + (k + 1) * jw)), CELL.jars, 0.8);
              for (let k = 0; k < 3; k++) qT(A, ...fZ(a - 0.01, 1.0, 1.75, X(2.4 + k * 1.1), X(3.5 + k * 1.1)), CELL.jars, 0.76);
              break;
            }
            case 'laundry': {
              for (let k = 0; k < 4; k++) qT(A, ...fZ(a - 0.01, YF, 1.88, X(0.6 + k * 1.2), X(1.8 + k * 1.2)), CELL.washers, 0.8);
              for (let k = 0; k < 3; k++) qT(A, ...fZ(b + 0.01, YF, 1.88, X(1.0 + k * 1.2), X(2.2 + k * 1.2)), CELL.washers, 0.76);
              bC(V, X(4.0), X(1.6), YF, 0.45, Z(Wu * 0.5 + 0.25), Z(Wu * 0.5 - 0.25), 0x6a7a8a, KI, 'b');
              break;
            }
            case 'lift': {
              qT(A, ...fX(XB + 0.02, YF, 2.5, Z(Wu * 0.5 - 1.25), Z(Wu * 0.5 + 1.25)), CELL.lift, 0.9);
              qT(A, ...fZ(a - 0.01, 0.4, 2.2, X(1.2), X(3.6)), CELL.letters, 0.88);
              qT(A, ...fZ(b + 0.01, 1.0, 1.9, X(2.0), X(2.6)), CELL.poster1, 0.85);
              for (const s of [0.5, 1.25]) { bC(V, XW - 0.7, XW - 0.1, YF, 1.0, Z(s + 0.6), Z(s), 0x1a56a4, KO, 'b'); bC(V, XW - 0.72, XW - 0.08, 1.0, 1.06, Z(s + 0.62), Z(s - 0.02), 0x2a6ac0, KO, 'b'); }
              break;
            }
            case 'kopi': {
              tileQ(A, XW - 0.02, XF, zA, zB, YF + 0.003, 0.5, 0.66);                                 // its tiles out on the walk
              const ns = 3, sw2 = (Wu - 0.6) / ns;
              for (let k = 0; k < ns; k++) {                                                         // its stalls along the back
                const s0 = 0.3 + k * sw2 + 0.1, s1 = 0.3 + (k + 1) * sw2 - 0.1, closed = k === 2 && rs() < 0.5;
                bC(V, XB, X(4.95), YF, 1.0, Z(s1), Z(s0), 0x9aa0a6, KI, 'b');
                qT(A, ...fX(X(4.95) + 0.01, YF + 0.02, 1.0, Z(s0), Z(s1)), closed ? CELL.shutter : k === 0 ? CELL.stallDrink : CELL.stallFood, closed ? 0.55 : 1);
                qT(A, ...fX(XB + 0.03, 2.1, 2.5, Z(s0 + 0.2), Z(s1 - 0.2)), CELL[['sDrinks', 'sNoodle', 'sRice'][k]], closed ? 0.35 : 1);
                if (k === 0) qT(A, ...fX(XB + 0.03, 2.56, 3.22, Z(s0 + 0.1), Z(s1 - 0.1)), CELL.menu, 0.95);
              }
              bC(V, X(4.6), X(3.9), YF, 2.0, b, b + 0.8, 0x30343a, KI, 'b');                          // its fridge
              qT(A, ...fX(X(3.9) + 0.01, YF + 0.05, 1.95, b + 0.78, b + 0.02), CELL.fridge, 0.86);
              bC(V, X(2.6), X(1.7), 2.45, 3.0, b, b + 0.08, 0x111111, KI, '');                       // the TV, high on the wall
              qT(A, [X(1.75), 2.5, b + 0.09], [X(2.55), 2.5, b + 0.09], [X(2.55), 2.95, b + 0.09], [X(1.75), 2.95, b + 0.09], CELL.tv, 1);
              for (const [d, s] of [[1.6, Wu * 0.25], [1.6, Wu * 0.75], [3.6, Wu * 0.5]]) {          // its fans
                const fx = X(d), fz = Z(s), fy = YC - 0.28;
                cyC(V, fx, fz, fy, YC, 0.035, 6, 0x8a8a8a);
                for (let k = 0; k < 3; k++) { const an = k * 2.094 + d * 1.7;
                  qC(V, [fx + Math.cos(an - 0.14) * 0.1, fy, fz + Math.sin(an - 0.14) * 0.1], [fx + Math.cos(an - 0.07) * 0.68, fy, fz + Math.sin(an - 0.07) * 0.68],
                        [fx + Math.cos(an + 0.07) * 0.68, fy, fz + Math.sin(an + 0.07) * 0.68], [fx + Math.cos(an + 0.14) * 0.1, fy, fz + Math.sin(an + 0.14) * 0.1], lc(0xd8d8d4, 0.55)); }
              }
              const TB = [];                                                                         // its tables and stools, inside and out on the walk
              for (const d of [1.5, 3.2]) for (let k = 0; k < 3; k++) TB.push([X(d), Z((k + 0.5) * Wu / 3)]);
              for (let k = 0; k < 3; k++) TB.push([XF + 1.35, Z((k + 0.5) * Wu / 3 + 0.4)]);
              let ti = 0;
              for (const [tx, tz] of TB) {
                const tNo = ti++;
                cyC(V, tx, tz, 0.72, 0.76, 0.42, 10, 0xe6e2da, 0.95, 0.7);
                bC(V, tx - 0.04, tx + 0.04, YF, 0.72, tz - 0.04, tz + 0.04, 0x3a3a3a, KI, 'tb');
                const sc2 = STOOL[(rs() * STOOL.length) | 0];
                let deep = null;
                for (let q = 0; q < 4; q++) { const an = q * Math.PI / 2 + 0.4 + rs() * 0.3, sx = tx + Math.cos(an) * 0.62, sz = tz + Math.sin(an) * 0.62;
                  cyC(V, sx, sz, 0.4, 0.45, 0.16, 10, sc2, 0.9, 0.7); cyC(V, sx, sz, YF, 0.4, 0.13, 8, sc2, 0.6, 0.5);   // (10 sides: at 6 they read as cubes)
                  if (!deep || sx < deep.x) deep = { x: sx, z: sz }; }
                /* someone on the stool at its far side, facing the road across the table (seatSitters) */
                /* (the coffee shop his window passes always has its people: four tables of the nine) */
                if (plan ? [0, 2, 4, 7].includes(tNo) : rs() < 0.55) SE.push({ x: deep.x, y: 0.45, z: deep.z, ry: Math.atan2(tx - deep.x, tz - deep.z) });
              }
              break;
            }
          }
        }
      }
      /* the road and the ground either side stand still (they have nothing on them to see go by); the lanes' paint does not */
      const flatQ = (w, d, m, x, y, z, p = T0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); p.add(o); return o; };
      flatQ(16.0, 300, mRoad, 6.1, 0, -110);
      flatQ(60, 300, mGround, -39, 0.01, -110); flatQ(60, 300, mGround, 44.1, 0.01, -110);
      /* a sheet of a building's face: w by h, its tile `tw` by `th` metres, facing +x (ry 0) or −x (ry π) */
      const face = (w, h, m, tw, th, x, y, z, ry, p, u0 = 0) => {
        const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * w / tw, uv.getY(i) * h / th);
        const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.y = ry + Math.PI / 2; p.add(o); return o;
      };
      const box = (w, h, d, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
      const cylY = (r0, r1, h, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 8), m); o.position.set(x, y, z); p.add(o); return o; };
      const glowPts = [];
      /* (v24.35) the block's first two storeys over its shops, BUILT — they are the top half of a phone's frame through his
         window, where the painted face's flat windows sat right over the built shops: each flat's window set back in the
         wall, in its white frame, lit behind a curtain (warm or cool) or dark; the slab's edge at each floor; an
         air-conditioner's compressor on its ledge under some, and out of others the laundry poles an HDB block's windows
         carry, washing on them. The wall as dark as the painted face's, a little lighter at the first floor where the
         shops and the lamps reach. The painted face goes on from the third storey (shopRow's caller) */
      function floorsAbove(L, z0, rs, V, A) {
        const XW0 = -8.8, XG = XW0 - 0.12, FH = 2.8, nb = Math.max(1, Math.round(L / 3.0)), bw = L / nb;
        for (let f = 0; f < 2; f++) {
          const y0 = 4.1 + f * FH, sill = y0 + 0.95, top = sill + 1.3, y1 = y0 + FH, wall = f ? 0x23252b : 0x2e3036;
          bC(V, XW0, XW0 + 0.2, y0, y0 + 0.24, z0 - L, z0, 0x3a3c42, [0.9, 1, 0.8, 0.8, 0.8, 0.8], 'n');   // the slab's edge
          for (let k = 0; k < nb; k++) {
            const zA = z0 - k * bw, zB = zA - bw, zc = (zA + zB) / 2, wA = zc + 0.75, wB = zc - 0.75;
            qC(V, ...fX(XW0, y0 + 0.24, sill, zA, zB), lc(wall)); qC(V, ...fX(XW0, top, y1, zA, zB), lc(wall));
            qC(V, ...fX(XW0, sill, top, zA, wA), lc(wall)); qC(V, ...fX(XW0, sill, top, wB, zB), lc(wall));
            qC(V, ...fY(top, XG, XW0, wA, wB), lc(wall, 0.7)); qC(V, ...fY(sill, XG, XW0 + 0.06, wA, wB), lc(0x4a4c52));
            qC(V, ...fZ(wA, sill, top, XW0, XG), lc(wall, 0.8)); qC(V, ...fZ(wB, sill, top, XW0, XG), lc(wall, 0.8));
            const v = rs(), lit = v < 0.46;
            qT(A, ...fX(XG, sill, top, wA, wB), lit ? (v < 0.28 ? CELL.curtWarm : CELL.curtCool) : CELL.glassDark, lit ? 0.82 : 1);
            for (const [ya, yb, za, zb] of [[sill, sill + 0.05, wA, wB], [top - 0.05, top, wA, wB], [sill, top, wA, wA - 0.05], [sill, top, wB + 0.05, wB], [sill, top, zc + 0.025, zc - 0.025]])
              qC(V, ...fX(XG + 0.02, ya, yb, za, zb), lc(0xd8d8d2, lit ? 0.42 : 0.2));
            const w2 = rs();
            if (w2 < 0.35) {                                                       // an air-conditioner on its ledge
              const zA2 = zA - 0.15, zB2 = zA2 - 0.8;
              bC(V, XW0, XW0 + 0.32, y0 + 0.3, y0 + 0.85, zB2, zA2, 0x7a7e84, [0.5, 0.3, 0.4, 0.3, 0.36, 0.36], 'n');
              qT(A, ...fX(XW0 + 0.33, y0 + 0.3, y0 + 0.85, zA2, zB2), CELL.aircon, f ? 0.22 : 0.3);
              bC(V, XW0, XW0 + 0.4, y0 + 0.26, y0 + 0.3, zB2 - 0.05, zA2 + 0.05, 0x4a4a4a, [0.4, 0.3, 0.35, 0.3, 0.32, 0.32], 'n');
            } else if (w2 < 0.6) {                                                 // laundry poles, and washing on two of them
              const yP = top + 0.2;
              for (const dz of [-0.45, 0, 0.45]) bC(V, XW0, XW0 + 1.35, yP - 0.02, yP + 0.02, zc + dz - 0.02, zc + dz + 0.02, 0x8a7a5a, [0.5, 0.3, 0.42, 0.3, 0.36, 0.36], 'n');
              for (const dz of [-0.45, 0.45]) if (rs() < 0.8) qT(A, ...fZ(zc + dz, yP - 0.78, yP, XW0 + 0.06, XW0 + 1.3), CELL.clothes, f ? 0.26 : 0.34);
            }
          }
        }
      }
      /* (v24.35) THE COFFEE SHOPS' PEOPLE — no shop at night is empty, and no person is a block (v21.16): episode 1's
         seated people from the tentage (three of them, each reuse declared in DATA.reuse), posed ONCE on the frame their
         hands rest on and their skin BAKED to plain geometry (e3c3's passengers' way, v21.16: every vertex and its normal
         through the skin, the hips at the origin) — a still, no skeleton, no mixer, nothing to tick — unlit like the shop
         round them (their own pictures, the tubes' cool white over them). One or two at a table, on the stool at its far
         side so they face the road; until a file lands the stool is empty. A person further than the shops a window sees
         is not drawn (streetFrame): the windscreen would otherwise draw every coffee shop's people down the road */
      const SITTERS = [
        { key: 'sitman', height: 1.25, take: 'Armature|Sitting_Clap|baselayer', at: 0.0 },
        { key: 'sitclap', height: 1.22, take: 'mixamo.com', at: 0.0, sizeAt: 0.15 },
        { key: 'sitshout', height: 1.27, take: 'Armature|Sit_Shout_Hands_on_Mouth|baselayer', at: 0.0 }];
      const _sp = new THREE.Vector3(), _sq = new THREE.Vector3(), _sN = new THREE.Matrix3(), stills = new Map();
      const GETC = ['getX', 'getY', 'getZ', 'getW'];
      const copyAttr = (at) => {                       // (component by component: an interleaved or a quantized one reads right)
        const out = new Float32Array(at.count * at.itemSize);
        for (let i = 0; i < at.count; i++) for (let k = 0; k < at.itemSize; k++) out[i * at.itemSize + k] = at[GETC[k]](i);
        return new THREE.BufferAttribute(out, at.itemSize);
      };
      function sitterStill(spec) {
        if (stills.has(spec.key)) return stills.get(spec.key);
        const pr = parseOnce(spec.key).then((gltf) => {
          if (!alive) return null;
          const g = cloneSkinned(gltf.scene), holder = new THREE.Group(); holder.add(g);
          const mixer = (gltf.animations || []).length ? new THREE.AnimationMixer(g) : null;
          const pose = (name, at) => {
            const clip = mixer && gltf.animations.find(c => c.name === name); if (!clip) return;
            mixer.stopAllAction(); const a = mixer.clipAction(clip); a.play(); a.time = clip.duration * at; a.paused = true; mixer.update(0);
          };
          /* sized as a seated person is (the bone span to the crown, on his own take), then posed on the frame he sits in */
          pose(spec.take, spec.sizeAt ?? spec.at);
          holder.updateMatrixWorld(true);
          let lo = Infinity, hi = -Infinity, crown = false, hips = null;
          g.traverse(o => {
            if (!o.isBone) return;
            o.getWorldPosition(_sp); lo = Math.min(lo, _sp.y); hi = Math.max(hi, _sp.y);
            if (/HeadTop_End|head_end/.test(o.name)) crown = true;
            if (!hips && /Hips(_\d+)?$/.test(o.name)) hips = o;
          });
          if (isFinite(lo) && hi > lo) g.scale.multiplyScalar(spec.height / ((hi - lo) / (crown ? 1 : 0.935)));
          pose(spec.take, spec.at);
          holder.updateMatrixWorld(true);
          const hp = hips ? hips.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3();
          const parts = []; let seat = Infinity;
          g.traverse(o => {
            if (!o.isMesh || !o.geometry.attributes.position) return;
            const src = o.geometry, pos = src.attributes.position, nrm = src.attributes.normal, n = pos.count;
            const P = new Float32Array(n * 3), N = new Float32Array(n * 3);
            _sN.getNormalMatrix(o.matrixWorld);
            for (let i = 0; i < n; i++) {
              _sp.fromBufferAttribute(pos, i);
              if (nrm) _sq.fromBufferAttribute(nrm, i).add(_sp);
              if (o.isSkinnedMesh) { o.applyBoneTransform(i, _sp); if (nrm) o.applyBoneTransform(i, _sq); }
              if (nrm) { _sq.sub(_sp).applyMatrix3(_sN).normalize(); N[i * 3] = _sq.x; N[i * 3 + 1] = _sq.y; N[i * 3 + 2] = _sq.z; }
              _sp.applyMatrix4(o.matrixWorld).sub(hp);
              P[i * 3] = _sp.x; P[i * 3 + 1] = _sp.y; P[i * 3 + 2] = _sp.z;
              if (Math.abs(_sp.x) < 0.14 && Math.abs(_sp.z) < 0.14 && _sp.y < seat) seat = _sp.y;     // what sits on the stool: the skin under the hips
            }
            const geo = new THREE.BufferGeometry();
            geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
            if (nrm) geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
            for (const k of ['uv', 'uv1', 'color']) if (src.attributes[k]) geo.setAttribute(k, copyAttr(src.attributes[k]));
            if (src.index) geo.setIndex(new THREE.BufferAttribute(src.index.array.slice(), 1));
            for (const gr of src.groups) geo.addGroup(gr.start, gr.count, gr.materialIndex);
            if (!nrm) geo.computeVertexNormals();
            geo.computeBoundingSphere();
            const night = (m) => B({ map: m.map || null, color: 0xb8bcb8, fog: true, side: m.side, transparent: m.transparent, alphaTest: m.alphaTest || 0 });
            const ms = Array.isArray(o.material) ? o.material : [o.material];
            parts.push({ geo, mat: ms.length > 1 ? ms.map(night) : night(ms[0]) });
          });
          if (mixer) { mixer.stopAllAction(); mixer.uncacheRoot(g); }
          return parts.length ? { parts, seatDy: isFinite(seat) ? seat : -0.1 } : null;
        }).catch(err => { console.warn('e4c1: a coffee shop sitter (' + spec.key + ') failed', err); if (ctx.loadFail) ctx.loadFail(spec.key, err); return null; });
        stills.set(spec.key, pr);
        return pr;
      }
      /* a segment's seats taken, dealt round the three */
      function seatSitters(g, s, seats) {
        seats.forEach((st0, i) => {
          sitterStill(SITTERS[(i + s) % SITTERS.length]).then(st => {
            if (!alive || !st) return;
            const p = new THREE.Group(); p.position.set(st0.x, st0.y - st.seatDy - 0.012, st0.z); p.rotation.y = st0.ry;
            for (const part of st.parts) { const m = new THREE.Mesh(part.geo, part.mat); m.castShadow = false; m.receiveShadow = false; p.add(m); }
            g.add(p);
            street.people.push({ o: p, s, z: st0.z });
          });
        });
      }
      for (let s = 0; s < 2; s++) {
        const g = new THREE.Group(); g.userData.dyn = true; g.name = 'taxiStreet' + s; T0.add(g);
        const r = rng(4911 + s * 17);
        const mW = B({ map: tex(makeHdbFace(THREE, cnv, 4901 + s * 10, false)) }), mC = B({ map: tex(makeHdbFace(THREE, cnv, 4903 + s * 10, true)) });
        /* (v24.35) the segment's shops: their colours, their pictures and their glows, built block by block (shopRow) */
        const SV = { p: [], c: [] }, SA = { p: [], c: [], u: [] }, SGL = { p: [], c: [] }, SEATS = [], rs = rng(6113 + s * 29);
        let nBlk = s * 7;
        /* the kerb, the footpath, the verge (left); the median; the far kerb and its footpath */
        box(0.18, 0.15, SG, mKerb, -1.95, 0.075, -SG / 2, g);
        box(2.7, 0.13, SG, mFoot, -3.4, 0.065, -SG / 2, g);
        box(1.6, 0.12, SG, mVerge, -5.55, 0.06, -SG / 2, g);
        box(2.6, 0.12, SG, mFoot, -7.65, 0.06, -SG / 2, g);
        box(2.2, 0.2, SG, mVerge, 6.2, 0.1, -SG / 2, g); box(0.12, 0.2, SG, mKerb, 5.06, 0.1, -SG / 2, g); box(0.12, 0.2, SG, mKerb, 7.34, 0.1, -SG / 2, g);
        box(0.18, 0.15, SG, mKerb, 14.15, 0.075, -SG / 2, g); box(3.0, 0.13, SG, mFoot, 15.7, 0.065, -SG / 2, g);
        /* the lanes' paint: the edges solid, the lane lines dashed 3 m in 12 */
        for (const lx of [-1.72, 4.96, 7.44, 13.98]) flatQ(0.12, SG, mMark, lx, 0.012, -SG / 2, g);
        for (const lx of [1.66, 10.7]) for (let z = -2; z > -SG; z -= 12) flatQ(0.12, 3, mMark, lx, 0.012, z - 1.5, g);
        /* the lamps: the kerb's, every 30 m, an arm reaching over the lane; the median's, two arms; a pool of light under each */
        for (const z of TST.LAMPS) {
          cylY(0.08, 0.12, 8.6, mPole, -2.3, 4.3, z, g);
          const arm = box(1.7, 0.08, 0.08, mPole, -1.48, 8.56, z, g); arm.rotation.z = 0.1;
          box(0.56, 0.1, 0.24, mHead, -0.66, 8.6, z, g);
          glowPts.push([s, -0.66, 8.5, z]);
          flatQ(10, 10, mPool, -0.9, 0.02, z, g); flatQ(8, 8, mPool, -3.2, 0.16, z, g);
        }
        for (const z of TST.MLAMPS) {
          cylY(0.09, 0.13, 9.4, mPole, 6.2, 4.7, z, g);
          for (const sx of [-1, 1]) { const arm = box(1.5, 0.08, 0.08, mPole, 6.2 + sx * 0.75, 9.35, z, g); arm.rotation.z = -sx * 0.1;
            box(0.56, 0.1, 0.24, mHead, 6.2 + sx * 1.42, 9.38, z, g); glowPts.push([s, 6.2 + sx * 1.42, 9.28, z]); flatQ(8, 8, mPool, 6.2 + sx * 2.2, 0.02, z, g); }
        }
        /* a bus stop on the footpath: its shelter, its bench, its lit panel — (v24.36) a framed advert lit from inside,
           the same poster on its two faces (the road's and the walk's), where v24.33 left it a blank white board */
        { const z = -48 - r() * 6, zp = z + 2.3, zr = z - 2.15;
          /* (v24.37, the reviewer: "a big flat dark-grey slanted slab ... nothing holds up the roof's near corner", "the thin
             pole ... goes up past it and ends in mid-air") its roof was laid ACROSS the walk, 3.6 m deep and 1.7 long, so
             its posts stood past both its ends: now along the kerb over them, its edge boards, its underside lit by its tube
             (painted, v15.1), its bench and posts in that light, and at its far end the route board a stop has */
          const mShel = B({ color: 0x8a8e96 }), mShelP = B({ color: 0x6a6e74 }), mShelB = B({ color: 0x7a7e84 });
          box(1.7, 0.08, 3.6, mShel, -3.7, 2.55, z, g);
          for (const ez of [-1.8, 1.8]) box(1.7, 0.12, 0.05, mPole, -3.7, 2.53, z + ez, g);
          box(0.05, 0.12, 3.6, mPole, -2.85, 2.53, z, g);
          for (const dz of [-1.6, 1.6]) box(0.08, 2.5, 0.08, mShelP, -4.4, 1.27, z + dz, g);
          box(0.06, 0.035, 3.1, mHead, -3.3, 2.49, z, g);
          /* (v24.37, the reviewer: "the shelter's bench is a plain pale-grey block with no legs") a seat on three legs and its
             back rail, as a stop's steel bench */
          box(0.42, 0.05, 2.6, mShelB, -4.25, 0.46, z, g); box(0.04, 0.3, 2.6, mShelB, -4.43, 0.7, z, g);
          for (const dz of [-1.1, 0, 1.1]) box(0.05, 0.44, 0.36, mShelP, -4.25, 0.22, z + dz, g);
          box(0.08, 1.84, 1.27, mPole, -4.45, 1.05, zp, g);
          qT(SA, ...fX(-4.45 + 0.042, 0.21, 1.89, zp + 0.55, zp - 0.55), CELL.advert, 0.88);
          qT(SA, ...fX(-4.45 - 0.042, 0.21, 1.89, zp - 0.55, zp + 0.55), CELL.advert, 0.88);
          box(0.06, 1.62, 0.5, mPole, -4.45, 1.35, zr, g); box(0.07, 0.56, 0.07, mShelP, -4.45, 0.28, zr, g);   // (v24.37, the reviewer: it floated) its pole to the walk
          qT(SA, ...fX(-4.45 + 0.032, 0.62, 2.12, zr + 0.22, zr - 0.22), CELL.routes, 0.8);
          qT(SA, ...fX(-4.45 - 0.032, 0.62, 2.12, zr - 0.22, zr + 0.22), CELL.routes, 0.8); }
        /* the HDB blocks along the next road back: their void-deck shops lit under them, twelve storeys over the shops */
        let z = -2 - r() * 6;
        while (z > -SG + 20) {
          const L = 36 + Math.floor(r() * 4) * 6, fl = 10 + Math.floor(r() * 4), H = fl * 2.8, zc = z - L / 2, u0 = r();
          /* (v24.35) the shops under the block, built (shopRow): its walk, its columns, its lit rooms; the block's face over them */
          /* (his window, measured: in every ending it looks out at two stretches only — the coda's first second, the
             first segment's first block 25-49 m in; and its last second and a half, the other's first block 26-58 m
             in, units 3 to 8 of each — so what stands there is chosen: the coffee shop and its people, the minimart,
             the lift lobby and the provision shop; then the medical hall, the salon, the clinic, the bakery, the
             laundromat and the hardware shop, shut. The rest of the street is dealt) */
          const plan = nBlk !== s * 7 ? null : s === 1 ? [null, null, null, 'kopi', null, 'mart', 'lift', 'prov', null]
                                                   : [null, null, null, 'med', 'salon', 'clinic', 'bakery', 'laundry', 'hard'];
          const shopsAt = shopRow(L, z, rs, nBlk++, SV, SA, SGL, SEATS, plan);
          flatQ(3.6, L, mSpill, -7.15, 0.14, zc, g);                                  // their light on the path before the walk
          /* its first two storeys built (floorsAbove), the painted face from the third — its windows' side always (the
             corridor's sheet would sit over built windows), the draw that chose between them kept so the street after it
             is the street v24.33 laid */
          floorsAbove(L, z, rs, SV, SA);
          r();
          face(L, H - 5.6, mW, 36, 33.6, -8.8, 9.7 + (H - 5.6) / 2, zc, 0, g, u0);
          /* its end walls: whole over the shops, and at the ground only behind the walk (it is open at its ends) — or, over a
             coffee shop on the corner, only behind the shop's back wall (it is open on that side) */
          const endW = (zz, open) => { box(12, H, 0.1, mEnd, -14.8, 4.1 + H / 2, zz, g); const xo = open ? -17.4 : -11.6; box(xo + 20.8, 4.1, 0.1, mEnd, (xo - 20.8) / 2, 2.05, zz, g); };
          endW(z - 0.05, shopsAt.corner); endW(z - L + 0.05, false);
          box(12.2, 0.4, L, mEnd, -14.8, H + 4.3, zc, g);                              // its roof's edge
          z -= L + 10 + r() * 8;
        }
        /* a second row behind them, and blocks across the far side of the road */
        for (let k = 0, z2 = -6 - r() * 10; k < 2; k++, z2 -= 60) { const L = 48, fl = 12 + (k + s) % 3, H = fl * 2.8;
          face(L, H, (k + s) % 2 ? mW : mC, 36, 33.6, -34, H / 2, z2 - L / 2, 0, g, r()); }
        for (let k = 0, z2 = -10 - r() * 10; k < 2; k++, z2 -= 58) { const L = 46, fl = 11 + (k + 2 * s) % 4, H = fl * 2.8;
          face(L, H, (k + s) % 2 ? mC : mW, 36, 33.6, 21, H / 2, z2 - L / 2, Math.PI, g, r()); }
        mergeStatic(g, new Set());
        /* (v24.35) the shops' two meshes and their glows, after the merge (which keeps no colours) */
        const mkShops = (buf, m, uv) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(buf.p, 3));
          geo.setAttribute('color', new THREE.Float32BufferAttribute(buf.c, 3)); if (uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(buf.u, 2));
          geo.computeBoundingSphere(); const o = new THREE.Mesh(geo, m); o.name = 'shops'; g.add(o); return o; };
        mkShops(SV, mShopC, false); mkShops(SA, mShopT, true);
        seatSitters(g, s, SEATS);
        { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(SGL.p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(SGL.c, 3));
          geo.computeBoundingSphere(); const pts = new THREE.Points(geo, mShopGlow); pts.name = 'shopGlows'; g.add(pts); }
        street.segs.push(g);
      }
      /* the lamps' glows (one Points of all of them, moved with their segments each frame), and their streaks in the wet road */
      street.lights = glowPts;
      const gp = new THREE.BufferGeometry(); gp.setAttribute('position', new THREE.BufferAttribute(new Float32Array(glowPts.length * 3), 3));
      const glow = new THREE.Points(gp, new THREE.PointsMaterial({ map: tGlow, color: 0xffe4bc, size: 2.6, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      mats.push(glow.material); glow.frustumCulled = false; glow.userData.dyn = true; T0.add(glow); street.glow = glow;
      const gr = new THREE.BufferGeometry(); gr.setAttribute('position', new THREE.BufferAttribute(new Float32Array(glowPts.length * 3), 3));
      const refl = new THREE.Points(gr, new THREE.PointsMaterial({ map: tStreak, color: 0xb89a78, size: 3.4, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      mats.push(refl.material); refl.frustumCulled = false; refl.userData.dyn = true; T0.add(refl); street.refl = refl;
      /* the palms: the verge's between the kerb's lamps, the median's between its own — Chad's palms (v24.13), far cut */
      /* (v24.35, Chad: "Why are there no trees at the roadside" — there was one palm on the verge every 30 m, so the two
         stretches his window looks at came out bare) the verge lined with his two palms, one every 11-13 m, alternating;
         the full cut where his window passes them (shopRow's two stretches), the far cut down the rest of the road; the
         median's at its lamps, as before */
      Promise.all([modelKit(['e4palm1far', 'e4palm2far'], null), modelKit(['e4palm1', 'e4palm2'], null)]).then(([kinds, nearK]) => {
        if (!alive || !kinds) return;
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
        street.segs.forEach((g, s) => {
          const r = rng(4931 + s * 7), spots = [], near = [], win = s === 1 ? [-20, -54] : [-21, -63];
          for (let z = -4 - r() * 3; z > -SG + 2; z -= 11 + r() * 2) (nearK && z < win[0] && z > win[1] ? near : spots).push([-5.5 + (r() - 0.5) * 0.4, z]);
          /* (v24.36) the median's at every other lamp: priced on a phone, the windscreen drew 427,631 triangles with every
             palm in, over the chapter's ~400k */
          TST.LAMPS.forEach((z, i) => { const zz = z + (r() - 0.5) * 2; if ((i + s) % 2 === 0) spots.push([6.2, zz]); });
          const plant = (kindsX, list) => kindsX.flatMap((parts, ki) => {
            const mine = list.filter((_, i) => (i + s + ki) % 2 === 0);
            if (!mine.length) return [];
            const hs = mine.map(() => [7 + r() * 3.5, r() * Math.PI * 2]), made = [];
            for (const pt of parts) {
              const im = new THREE.InstancedMesh(pt.geo, pt.mat, mine.length);
              mine.forEach(([x, z], i) => { q.setFromAxisAngle(Y, hs[i][1]); sc.setScalar(hs[i][0]);
                m4.compose(new THREE.Vector3(x, 0.1, z), q, sc).multiply(pt.m); im.setMatrixAt(i, m4); });
              im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.userData.dyn = true; g.add(im); owned.push(im); made.push(im);
            }
            return made;
          });
          plant(kinds, spots); if (nearK) plant(nearK, near);
        });
      });
      /* the traffic: a car ahead in his lane, one pulling away in the next, two coming the other way (the chapter's own
         models, v24.20: the nose at −z, its length measured into the file), each with its lights. (v25.5) v24.20's three cars still, under keys of their own now that the yard's are remade: the same geometry, their sheets at 1024 (512 the metal's), for cars that pass at night in the rain; both sets at 2048 would have been 150 MB of sheets */
      const carLights = (o, front, red) => {
        const gl = new THREE.BufferGeometry(), z = front ? -2.12 : 2.12;
        gl.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.62, 0.72, z, 0.62, 0.72, z]), 3));
        const p = new THREE.Points(gl, new THREE.PointsMaterial({ map: tGlow, color: red ? 0xff3a28 : 0xfff6e8, size: red ? 0.9 : 1.6, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        mats.push(p.material); p.frustumCulled = false; o.add(p); return p;
      };
      for (const [key, x, oncoming, phase] of [['e4sedanfar', 0, false, 0], ['e4suvfar', 3.4, false, 0], ['e4sedanfar', 9.0, true, 0], ['e4truckfar', 12.4, true, 105]]) {
        const car = { o: new THREE.Group(), x, oncoming, phase }; car.o.userData.dyn = true; car.o.visible = false; T0.add(car.o);
        carLights(car.o, oncoming, !oncoming);
        street.cars.push(car);
        parseOnce(key).then(({ scene: cs }) => {
          if (!alive) return;
          const m = cs.clone(true);
          m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; bronzeLift(o, 2); carSharp(o); } });
          car.o.add(m); car.ready = true;
          /* (Chad's R387) here the road is moved and not the cars: what each has covered is the taxi's way and its own place before it */
          if (ctx.props) ctx.props.roll(m, key, { way: () => (oncoming ? 1 : -1) * (car.o.position.z - (taxi.d || 0)) });
        }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      }
    }
    /* the street on the coda's clock: each segment where the distance driven puts it; each car at its place on its own
       line; the glows with their lamps and their streaks where the wet road would show them to the eye */
    function streetFrame() {
      const d = taxi.d || 0, SG = TST.SEG;
      street.segs.forEach((g, s) => { g.position.z = -90 + ((d + SG * s) % (2 * SG)); });
      const t = d / TST.V;
      for (const c of street.cars) {
        const z = c.oncoming ? -170 + ((27 * t + c.phase) % 220) : c.x === 0 ? -19 - 2.5 * Math.sin(t * 0.35) : -36 - 1.1 * t;
        c.o.position.set(c.x, 0, z); c.o.rotation.y = c.oncoming ? Math.PI : 0;
        /* an oncoming car is drawn only between the fog (past 115 m it is gone in it) and the cabin it has passed */
        c.o.visible = !!c.ready && (!c.oncoming || (z > -115 && z < 14));
      }
      for (const pp of street.people) { const wz = pp.z + street.segs[pp.s].position.z; pp.o.visible = wz > -42 && wz < 10; }   // (v24.35: the coffee shops' people near, not down the road)
      if (!street.glow) return;
      const P = street.glow.geometry.attributes.position, R = street.refl.geometry.attributes.position;
      const E = street.eye.set(yaw.position.x - TX, yaw.position.y, yaw.position.z);
      street.lights.forEach(([s, x, y, z], i) => {
        const wz = z + street.segs[s].position.z; P.setXYZ(i, x, y, wz);
        /* its reflection: where the line from the eye to the light's mirror image under the road meets the road */
        const k = E.y / (E.y + y);
        R.setXYZ(i, E.x + (x - E.x) * k, 0.03, E.z + (wz - E.z) * k);
      });
      P.needsUpdate = true; R.needsUpdate = true;
      /* the lamp passing overhead (its band across the cabin): the nearest lamp within the cabin's length */
      let best = 9, bi = -1;
      street.lights.forEach(([s, x, y, z], i) => { const wz = z + street.segs[s].position.z; if (Math.abs(wz) < Math.abs(best) && wz > -3.2 && wz < 2.6) { best = wz; bi = i; } });
      taxi.sweepU.value = best;
      const sw = bi < 0 ? 0 : (street.lights[bi][1] < 0 ? 1 : 0.6) * (0.65 + 0.35 * Math.abs(Math.sin(bi * 12.9898)));
      for (const m of taxi.sweep) m.emissive.setRGB(0.1 * sw, 0.068 * sw, 0.028 * sw);
    }

    /* ---------------------------------------------------- THE PICKUP'S CABIN (O6, O7, the endings' drives)
       Pong's white double-cab from the passenger seat (Thailand drives on the left: Pong is on the right, +x, the car
       facing −z): the dash and its cluster, the wheel, the console and the radio, the mirror and the jasmine garland
       swinging from it, the pillars, the liner, the door panels, the seats; the windscreen beaded with the first fat
       drops. Carried by the pickup, hidden until a film sits in it; while it shows, the exterior's own glass is hidden
       (from inside, a solid slab of tinted glass is a wall). */
    function buildCabin(pk) {
      const R0 = new THREE.Group(); R0.visible = false; R0.userData.dyn = true; pk.add(R0); cab.root = R0;
      const mesh = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); R0.add(o); return o; };
      const bx = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
      const mDash = M({ color: 0x2a2a2c, roughness: 0.75 }), mTrim = M({ color: 0x3a3a3c, roughness: 0.8 }), mSeat = M({ color: 0x3a3632, roughness: 0.92 });
      const mLiner = M({ color: 0x8a8680, roughness: 0.95, side: THREE.DoubleSide }), mChrome = M({ color: 0xa8acb0, roughness: 0.25, metalness: 0.9 });
      const W = 0.86;
      bx(2 * W, 0.03, 1.9, mDash, 0, 0.56, -0.1);                                  // the floor
      const ln = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 1.75), mLiner); ln.rotation.x = Math.PI / 2; ln.position.set(0, 1.76, 0.08); R0.add(ln);
      /* the dash: its top under the windscreen's foot, its face, the cluster's hood on Pong's side, the vents, the radio */
      { const top = bx(2 * W, 0.05, 0.46, mDash, 0, 1.13, -1.16); top.rotation.x = 0.08;
        bx(2 * W, 0.4, 0.08, mDash, 0, 0.92, -0.93);
        bx(0.42, 0.1, 0.22, mTrim, 0.42, 1.2, -0.98);
        for (const [x, c2] of [[0.34, 0xe8f0ff], [0.5, 0xffd8a0]]) { const d2 = new THREE.Mesh(new THREE.CircleGeometry(0.05, 18), B({ color: c2, transparent: true, opacity: 0.55 })); d2.position.set(x, 1.15, -0.865); R0.add(d2); }
        for (const x of [-0.62, -0.18, 0.18, 0.66]) bx(0.12, 0.05, 0.02, M({ color: 0x0c0c0e, roughness: 0.8 }), x, 1.04, -0.885);
        const rd = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.06), B({ color: 0xff9a3a })); rd.position.set(0, 0.96, -0.883); R0.add(rd);
        bx(0.24, 0.32, 0.02, mTrim, 0, 0.94, -0.89); }
      /* the wheel and its column on Pong's side */
      { const wg = new THREE.Group(); wg.position.set(0.42, 1.22, -0.72); wg.rotation.x = -0.44; R0.add(wg);
        wg.add(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.017, 8, 32), mTrim));
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 14), mTrim); hub.rotation.x = Math.PI / 2; wg.add(hub);
        for (const a of [0.0, 2.3, 3.98]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.012), mTrim); sp.position.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0); sp.rotation.z = a; wg.add(sp); }
        const col = bx(0.06, 0.06, 0.3, mTrim, 0.42, 1.12, -0.86); col.rotation.x = -0.44; }
      /* the console between the seats, the gear lever */
      bx(0.26, 0.32, 1.1, mTrim, 0, 0.72, -0.35);
      { const lv = bx(0.02, 0.18, 0.02, mChrome, 0, 0.97, -0.55); lv.rotation.x = 0.2; mesh(new THREE.SphereGeometry(0.032, 10, 8), mDash, 0, 1.06, -0.57); }
      /* the A-pillars along the windscreen's sides, the B-pillars, the door panels to the belt line */
      for (const sx of [-1, 1]) {
        const ap = bx(0.07, 0.86, 0.08, mDash, sx * (W - 0.05), 1.47, -1.08); ap.rotation.x = 0.77;
        bx(0.08, 0.62, 0.12, mDash, sx * (W - 0.03), 1.45, 0.86);
        bx(0.05, 0.58, 1.72, mTrim, sx * (W - 0.01), 0.86, -0.06);
        bx(0.08, 0.05, 0.6, mTrim, sx * (W - 0.06), 0.92, 0.02);                  // the arm rest
        bx(0.02, 0.025, 0.1, mChrome, sx * (W - 0.04), 1.02, -0.32);              // the handle
      }
      /* the cab's back wall, its small rear window over the tray */
      bx(2 * W, 0.64, 0.04, mTrim, 0, 0.88, 0.93);
      { const rw = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.5), M({ color: 0x0c1014, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false })); rw.position.set(0, 1.46, 0.945); R0.add(rw);
        for (const sx of [-1, 1]) bx((2 * W - 1.3) / 2, 0.56, 0.04, mTrim, sx * (W - (2 * W - 1.3) / 4), 1.46, 0.95); bx(2 * W, 0.08, 0.04, mTrim, 0, 1.73, 0.95); }
      /* the seats: his and Pong's, their backs and headrests — the cushion's top at 0.76, where a 1.70 m man's crown sits
         under the liner (1.76) with a hand to spare and his eye lands at the lens's 1.50 (CP9, by photograph: on a seat at
         0.99 Pong's head went up through the roof, and the turn to him found his chin under the liner; and, MEASURED in the
         cabin's frame, on a 0.80 cushion with his soles held on the floor his chair take lifted him 0.19 m off it, crown at
         1.91 — so his soles go under the floor, where nothing in the cabin can see them, and the crown is 1.68) */
      for (const sx of [-1, 1]) { bx(0.5, 0.14, 0.52, mSeat, sx * 0.42, 0.69, 0.02); const bk = bx(0.5, 0.66, 0.12, mSeat, sx * 0.42, 1.06, 0.34); bk.rotation.x = -0.16;
        bx(0.27, 0.18, 0.12, mSeat, sx * 0.42, 1.46, 0.4); }
      /* the mirror and the garland swinging from its stem */
      { bx(0.025, 0.08, 0.025, mDash, 0, 1.72, -0.8); bx(0.26, 0.07, 0.03, mDash, 0, 1.66, -0.79);
        cab.drawn = [...R0.children];               // (v24.18) the drawn cab: hidden once the model's own is there (cabSync)
        const gl = new THREE.Group(); gl.position.set(0.03, 1.63, -0.775); R0.add(gl); cab.garland = gl;
        const gm = M({ map: tex(makeGarland(THREE, cnv)), roughness: 0.7, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide });
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.24), gm); p2.position.y = -0.12; gl.add(p2);
        const p3 = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.24), gm); p3.position.y = -0.12; p3.rotation.y = Math.PI / 2; gl.add(p3); }
      /* the windscreen: its glass with the first drops on it (cab.drops), in the opening the exterior's slab filled */
      { const rg = rainGlassMat({ cx: 40, cy: 22, hi: 0xf0e2c8, slide: 0.06, rate: 0.05, k: 0, dark: 0.16 });
        const L = Math.hypot(0.6, 0.62), ws = new THREE.Mesh(new THREE.PlaneGeometry(2 * W - 0.14, L), rg);
        ws.position.set(0, (1.16 + 1.78) / 2, -(0.78 + 1.38) / 2); ws.rotation.x = Math.atan2(0.6, 0.62); ws.renderOrder = 3; R0.add(ws);
        cab.glass.push(rg); cab.ws = ws; }
    }

    /* ---------------------------------------------------- the road's own (O5–O7, ending C): a roadside spirit house at
       the crossroads where the farm track crosses the road, and the stall across from the lane where a woman turns round */
    function buildRoadside() {
      const C = worldC, ROADY = 0.8;
      const mesh = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !LOW; o.receiveShadow = true; C.add(o); return o; };
      const bx = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
      /* the crossroads at x −48: the farm track up the bund onto the road, both sides */
      const mTrack = M({ map: tex(makeRedEarth(THREE, cnv)), roughness: 0.95, side: THREE.DoubleSide });
      for (const [z0, z1, y0, y1] of [[13.0, 17.6, -0.22, ROADY], [24.4, 29.0, ROADY, -0.22]]) {
        const g = new THREE.BufferGeometry(), x0 = -49.4, x1 = -46.6;
        g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([x0, y0, z0, x1, y0, z0, x1, y1, z1, x0, y1, z1]), 3));
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 2, 0, 2]), 2)); g.setIndex([0, 2, 1, 0, 3, 2]); g.computeVertexNormals();
        const o = new THREE.Mesh(g, mTrack); o.receiveShadow = true; C.add(o);
      }
      /* the spirit house at its corner: newer and gilded, on a white pillar on a pad, its soda bottles and garlands */
      { const X = -44.6, Z = 16.4, Y = ROADY - 0.22, mW = M({ color: 0xece6da, roughness: 0.6 }), mG = M({ color: 0xc89a3a, roughness: 0.35, metalness: 0.7 }),
              mR = M({ color: 0xa8201c, roughness: 0.5 }), mSoda = M({ color: 0xd8141c, roughness: 0.15, transparent: true, opacity: 0.85 });
        bx(1.1, 0.9, 1.1, M({ color: 0xa8a29a, roughness: 0.9 }), X, Y - 0.45, Z);
        bx(0.22, 1.33, 0.22, mW, X, Y + 0.665, Z);
        bx(0.9, 0.06, 0.9, mW, X, Y + 1.36, Z);
        bx(0.5, 0.42, 0.42, mG, X, Y + 1.6, Z - 0.12); bx(0.18, 0.28, 0.02, mR, X, Y + 1.56, Z + 0.1);
        for (const [dx, dz] of [[-0.24, 0.12], [0.24, 0.12], [-0.24, -0.34], [0.24, -0.34]]) bx(0.04, 0.42, 0.04, mG, X + dx, Y + 1.6, Z + dz);
        const roof = (y, w, d, h) => { const g = new THREE.ConeGeometry(Math.hypot(w, d) * 0.5, h, 4); g.rotateY(Math.PI / 4); const o = mesh(g, mR, X, y, Z - 0.12); o.scale.set(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414); return o; };
        roof(Y + 1.94, 0.7, 0.62, 0.26); roof(Y + 2.12, 0.46, 0.4, 0.22);
        mesh(new THREE.ConeGeometry(0.03, 0.22, 6), mG, X, Y + 2.33, Z - 0.12);
        for (let k = 0; k < 6; k++) { const b2 = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), mSoda, X - 0.3 + k * 0.12, Y + 1.46, Z + 0.32); void b2; }
        const jas = M({ color: 0xf4f0e2, roughness: 0.7 });
        for (let k = 0; k < 3; k++) { const t2 = mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 14), jas, X - 0.15 + k * 0.15, Y + 1.45, Z + 0.22); t2.rotation.x = Math.PI / 2; }
        solids.push(hidBox(1.1, 2.4, 1.1, X, Y + 1.0, Z, C)); }
      /* the stall across the road: a lean-to of zinc on four posts, its table of fruit and bottled drinks, a bare bulb */
      { const X = 44.5, Z = 26.0, Y = ROADY, mPost = M({ color: 0x6a5a48, roughness: 0.85 }), mZ = M({ color: 0x8a7a68, roughness: 0.6, metalness: 0.3, side: THREE.DoubleSide }),
              mTab = M({ color: 0x8a6a4a, roughness: 0.8 }), mBulb = B({ color: 0xffe2a0 });
        bx(3.4, 1.3, 2.4, mTrack, X, Y - 0.65, Z);                                    // its pad, built up to the road's level
        for (const [dx, dz] of [[-1.3, -0.9], [1.3, -0.9], [-1.3, 0.9], [1.3, 0.9]]) bx(0.08, dz < 0 ? 2.3 : 2.0, 0.08, mPost, X + dx, Y + (dz < 0 ? 1.15 : 1.0), Z + dz);
        const rf = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.2), mZ); rf.position.set(X, Y + 2.18, Z); rf.rotation.x = -Math.PI / 2 - 0.14; C.add(rf);
        bx(2.2, 0.05, 0.9, mTab, X, Y + 0.78, Z - 0.3); for (const dx of [-1.0, 1.0]) for (const dz of [-0.7, 0.1]) bx(0.05, 0.76, 0.05, mTab, X + dx, Y + 0.38, Z + dz);
        const cols = [0xe8a020, 0xd84a1a, 0x9ab830, 0xf2d040], r2 = rng(4871);
        for (let k = 0; k < 4; k++) { const bas = mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.1, 14, 1, true), M({ color: 0x9a7a4a, roughness: 0.9, side: THREE.DoubleSide }), X - 0.8 + k * 0.5, Y + 0.86, Z - 0.35); void bas;
          for (let j = 0; j < 7; j++) mesh(new THREE.SphereGeometry(0.06, 10, 8), M({ color: cols[k], roughness: 0.6 }), X - 0.8 + k * 0.5 + (r2() - 0.5) * 0.2, Y + 0.92 + r2() * 0.05, Z - 0.35 + (r2() - 0.5) * 0.2); }
        for (let k = 0; k < 8; k++) mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), M({ color: [0xe02a20, 0x2a8a3a, 0xf2a020][k % 3], roughness: 0.2, transparent: true, opacity: 0.85 }), X + 0.9 - (k % 4) * 0.08, Y + 0.91, Z - 0.05 - (k / 4 | 0) * 0.08);
        mesh(new THREE.SphereGeometry(0.05, 10, 8), mBulb, X, Y + 1.88, Z - 0.2);
        solids.push(hidBox(2.8, 2.2, 2.0, X, Y + 1.1, Z, C)); }
    }

    /* ---------------------------------------------------- the sets alive: the shutter, the LEDs, his phone; the taxi's
       city, wipers and streetlights; the cabin's garland and drops */
    /* his phone's lock screen: the time, and one message on it — who sent it and its first words (the sheet's) */
    function phoneDraw(who) {
      const P = shop.phone; if (!P || P.drawn === who) return; P.drawn = who;
      const x = P.x, Wd = DATA.words, ajahn = who === 'ajahn';
      const g = x.createLinearGradient(0, 0, 0, 557); g.addColorStop(0, ajahn ? '#3a3a44' : '#1c2a44'); g.addColorStop(1, ajahn ? '#121216' : '#0a0e18');
      x.fillStyle = g; x.fillRect(0, 0, 256, 557);
      x.fillStyle = 'rgba(255,255,255,0.92)'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.font = '300 64px "Helvetica Neue", Arial, sans-serif'; x.fillText(ajahn ? '9:12' : '9:48', 128, 120);
      /* the notification card */
      const cx = 14, cy = 176, cw = 228, ch = 112, r = 16;
      x.fillStyle = 'rgba(245,245,248,0.88)';
      x.beginPath(); x.moveTo(cx + r, cy); x.arcTo(cx + cw, cy, cx + cw, cy + ch, r); x.arcTo(cx + cw, cy + ch, cx, cy + ch, r);
      x.arcTo(cx, cy + ch, cx, cy, r); x.arcTo(cx, cy, cx + cw, cy, r); x.closePath(); x.fill();
      x.fillStyle = '#2fae5a'; x.beginPath(); x.arc(cx + 26, cy + 26, 13, 0, Math.PI * 2); x.fill();          // the chat app's mark
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx + 26, cy + 25, 7, 5.5, 0, 0, Math.PI * 2); x.fill();
      x.textAlign = 'left'; x.fillStyle = '#16161a';
      x.font = 'bold 19px "Helvetica Neue", Arial, sans-serif'; x.fillText(ajahn ? (Wd.phoneAjahn || 'Ajahn') : (Wd.phonePong || 'Pong'), cx + 48, cy + 32);
      x.fillStyle = '#6a6a72'; x.font = '15px "Helvetica Neue", Arial, sans-serif'; x.textAlign = 'right'; x.fillText(Wd.phoneNow || 'now', cx + cw - 12, cy + 31);
      x.textAlign = 'left'; x.fillStyle = '#26262c'; x.font = '18px "Helvetica Neue", Arial, sans-serif';
      if (ajahn) {
        /* his greeting, a lotus after it, and a wish for the shop under them (CP13: alone, a greeting landing a second
           after "...I stopped feeling like myself" read as the cause of it) */
        const msg = Wd.phoneAjahnMsg || 'Sawasdee krap';
        x.fillText(msg, cx + 16, cy + 64);
        if (Wd.phoneAjahnMsg2) x.fillText(Wd.phoneAjahnMsg2, cx + 16, cy + 88);
        /* a lotus after his words, drawn (an emoji is not on every phone's canvas) */
        const lx = cx + 24 + x.measureText(msg).width + 16, ly = cy + 58;
        for (let k = 0; k < 5; k++) { x.save(); x.translate(lx, ly + 6); x.rotate((k - 2) * 0.42); x.fillStyle = k % 2 ? '#e88aa8' : '#d8658a';
          x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(7, -9, 0, -18); x.quadraticCurveTo(-7, -9, 0, 0); x.fill(); x.restore(); }
        x.fillStyle = '#3a9a5a'; x.fillRect(lx - 9, ly + 7, 18, 2.5);
      } else {
        /* Pong's first message, wrapped to two lines */
        const words = String(Wd.chat1 || 'Brother!! Come Thailand. I bring you see one Ajahn.').split(/\s+/); let line = '', y = cy + 64, n = 0;
        for (const w of words) { const tl = line ? line + ' ' + w : w;
          if (x.measureText(tl).width > cw - 32 && line) { if (n === 1) { x.fillText(line + '…', cx + 16, y); line = ''; n++; break; } x.fillText(line, cx + 16, y); y += 24; n++; line = w; } else line = tl; }
        if (line && n < 2) x.fillText(line, cx + 16, y);
      }
      P.scr.map.needsUpdate = true;
    }
    const shopCtl = {
      shutter(u, secs = 0) { shop.uFrom = shop.u; shop.uTo = Math.max(0, Math.min(1, u)); shop.t0 = wallNow(); shop.t1 = shop.t0 + Math.max(0.001, secs); if (!secs) shop.u = shop.uTo; },
      lights(k, secs = 0) { shop.ledFrom = shop.ledK; shop.ledTo = k; shop.l0 = wallNow(); shop.l1 = shop.l0 + Math.max(0.001, secs); if (!secs) shop.ledK = k; },
      phone(on) { shop.phoneOn = on ? wallNow() : 0; }
    };
    /* (v24.16) which pickup is drawn: from outside, Chad's model; with the cabin shown (every such shot is from inside it,
       by the films' own cameras) the drawn body under it, its glass hidden (from inside, a slab of tinted glass is a
       wall). Until the model lands — or if it never does — the drawn pickup is the pickup, as it always was */
    /* (v24.21) Pong at the wheel whenever the pickup is driven or sat in — from outside as from inside */
    function driverSync() {
      const P = cast.pongCab, on = !!(yard.driving || cab.show); if (P && P.group) P.group.visible = on;
      /* one Pong: while he is at the wheel the yard's own is away (films.end puts him back), as cabCtl.show has done */
      if (on && cast.pong && cast.pong.group && cast.pong.group.visible) { cast.pong.group.visible = false; FL.hidPong = true; }
    }
    function cabSync() {
      const pk = yard.pickup, M = yard.pickupModel; if (!pk) return;
      const on = cab.show, gl = pk.userData.glass || [];
      /* (v24.18) the model is the pickup outside AND in: from inside its own tinted glass clears (the rain glass is the
         windscreen) and the drawn cab never shows; the drawn body and cab stand in only without the model */
      if (M) { M.visible = true; for (const o of pk.children) if (o !== M && o !== cab.root && !o.userData.rider) o.visible = false;
        for (const g of yard.pickupGlass || []) g.visible = !on; if (yard.roofPane) yard.roofPane.visible = on && !!(domeLive.mat && domeLive.mat.map);
        for (const o of cab.drawn || []) o.visible = false; }
      else { for (const g of gl) g.visible = !on; for (const o of cab.drawn || []) o.visible = true; }
    }
    const cabCtl = {
      show(on) { cab.show = !!on; if (cab.root) cab.root.visible = !!on; cabSync(); driverSync();
                 /* (v24.5: Pong is at the wheel — the yard's own Pong is away while the cab is shown, in every film as in the
                    opening (CP9); films.end puts him back) */
                 if (on && cast.pong && cast.pong.group && cast.pong.group.visible) { cast.pong.group.visible = false; FL.hidPong = true; } },
      drops(k) { cab.drops = k; for (const m of cab.glass) m.uniforms.uK.value = k; }
    };
    function shopFrame(now) {
      if (!worldS.visible) return;
      stockLod();                                                                       // (v24.22) near or far, place by place
      const k = Math.min(1, Math.max(0, (now - shop.t0) / Math.max(0.001, shop.t1 - shop.t0)));
      if (shop.t1 > 0 && k < 1) shop.u = shop.uFrom + (shop.uTo - shop.uFrom) * k * k * (3 - 2 * k); else if (shop.t1 > 0) shop.u = shop.uTo;
      if (shop.curtain) {
        const h = Math.max(0.02, shop.top * (1 - shop.u));
        shop.curtain.scale.y = h; shop.curTex.repeat.set(1, h / 0.6);
        shop.bar.position.set(0, shop.top - h, SHOP.z1); shop.bar.visible = shop.u < 0.995;
        const dep = 0.3 + 2.8 * shop.u; shop.spill.scale.y = dep; shop.spill.position.z = SHOP.z1 - dep / 2 + 0.2;
        /* (CP9, by photograph: at 0.34 additive on the pale terrazzo it blew out to a white oval in the middle of a phone's
           frame — warmer and two thirds as strong, it reads as morning light on a floor) */
        shop.spillMat.opacity = 0.2 * Math.min(1, shop.u * 2.5);
      }
      const kl = Math.min(1, Math.max(0, (now - shop.l0) / Math.max(0.001, shop.l1 - shop.l0)));
      if (shop.l1 > 0) shop.ledK = kl < 1 ? shop.ledFrom + (shop.ledTo - shop.ledFrom) * kl : shop.ledTo;
      for (const m of shop.leds) if (m) m.color.setRGB(0.12 + 0.88 * shop.ledK, 0.12 + 0.88 * shop.ledK, 0.13 + 0.87 * shop.ledK);
      if (ownHour) ownHour();      // (1 Jan 2027: the modelled shop's lamps follow these same numbers)
      /* (v24.22) his laptop: the sales page drawn only when what it shows changes (the caret blinks while he types), lit
         only while awake — the screen is always mapped and only its colour lights it (v15.1) */
      if (shop.lap) {
        const L = shop.lap, on = !!shop.lapOn, wk = shop.lapWed == null ? 1 : shop.lapWed, typing = on && wk > 0 && wk < 1;
        const sig = on ? [Math.round(wk * 40), Math.round((shop.lapBar == null ? 1 : shop.lapBar) * 20), typing ? Math.floor(now * 2.4) % 2 : 1].join(',') : 'off';
        if (sig !== L.sig) { L.sig = sig; if (on) { drawSalesApp(L.x, { wed: wk, bar: shop.lapBar, blink: !typing || Math.floor(now * 2.4) % 2 === 0, stock: shop.stockCount }); L.t.needsUpdate = true; }
          L.m.color.setRGB(on ? 0.56 : 0.02, on ? 0.56 : 0.024, on ? 0.56 : 0.03); }      /* (1 Jan 2027, R392: at its full white the page's words and figures burnt away) */
      }
      if (shop.phone) {
        const on = shop.phoneOn ? now - shop.phoneOn : -1, P = shop.phone;
        if (on >= 0) { phoneDraw(shop.phoneWho || 'pong'); P.scr.color.setRGB(1, 1, 1); const buzz = on < 1.6 ? Math.sin(on * 90) * 0.0012 * (1 - on / 1.6) : 0; P.g.position.x = P.base.x + buzz; }
        else { P.scr.color.setRGB(0.02, 0.024, 0.03); P.g.position.x = P.base.x; }
      }
    }
    function taxiFrame(now) {
      if (!worldT.visible) { taxi.last = 0; return; }
      taxi.last = now;
      for (const m of taxi.glass) m.uniforms.uTime.value = now % 1000;
      if (taxi.wipe) { const ph = (now % 1.7) / 1.7, a = ph < 0.5 ? Math.sin(ph * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5 : Math.sin((1 - ph) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;
        taxi.wipers.forEach((w, i) => { w.rotation.z = 0.08 + a * (i ? 1.25 : 1.1); }); }
      /* (v24.33) the street outside, on the coda's clock, and a streetlight passing overhead as the warm band sliding front to
         back across the cabin (twice v24.23's first, shaped onto what faces up — sweepBand) when a lamp of that street is
         over the cabin, where it had come every 1.8 s of wall time from no lamp at all */
      streetFrame();
    }
    function cabFrame(now) {
      if (!cab.show) { cab.last = 0; return; }
      const dt = cab.last ? Math.min(0.1, now - cab.last) : 0; cab.last = now;
      for (const m of cab.glass) m.uniforms.uTime.value = now % 1000;
      if (cab.garland) { cab.swing += dt; cab.garland.rotation.z = Math.sin(cab.swing * 2.3) * 0.12 + Math.sin(cab.swing * 5.1) * 0.03; cab.garland.rotation.x = Math.sin(cab.swing * 1.7) * 0.06; }
    }

    buildCompound();
    buildVegetation();
    buildRoadside();
    yard.pickup.userData.dyn = true;                     // it drives in the films: never baked into the yard
    buildCabin(yard.pickup);
    if (yard.was) { mergeStatic(yard.was, new Set([...walls, ...solids])); mergeStatic(yard.wasR, new Set([...walls, ...solids])); }      // (v35.0: what the modelled yard stands for, each on its own, so that it can step aside whole)
    mergeStatic(yard.roomShell, new Set([...walls, ...solids]));   // (v24.26: the room's outside, baked on its own — buildCompound)
    mergeStatic(worldC, new Set([...walls, ...solids]));
    buildShop();
    buildTaxi();
    if (shop.was) mergeStatic(shop.was, new Set([...walls, ...solids]));
    mergeStatic(worldS, new Set([...walls, ...solids]));
    mergeStatic(worldT, new Set([...walls, ...solids]));

    /* ============================================== THE CAST (CP7, §3.5)
       Every person is a real character model (v21.16): the first master is his own; everyone else wears a placeholder
       until Chad's model lands (docs/E4-MODELS.md). One routine places them all — e3c5's mkPerson, by its own laws:
       sized from POSED BONES in a STANDING take (v3.8/v4.7; a seated take's bones measure a seated body), grounded on
       the lowest of them, or SEATED BY THE SKIN: the underside of the hips and thighs in the sitting take, measured on
       the posed skin, set on the seat's top (v17.1 — a robe's drape between the knees is not where a man sits); culled by
       a sphere round the posed skin (v18.5); the head's look laid on after the mixer and put back before it runs again
       (v11.5); a seated talker's talking take ridden on the upper body only, so his crossed legs stay where they are
       (v21.1). A failed download leaves the place empty, never a block of a person. */
    /* (the seated three in the sala cast no shadow: under its roof they stand in its shade, and on a desktop their shadow
       pass was another 130k triangles in the yard's widest view — CP7 measured 381k against the 297,872 budget) */
    const people = [];
    const _pv = new THREE.Vector3(), _pq = new THREE.Quaternion(), _pe = new THREE.Euler(), _hp = new THREE.Vector3(), _cp = new THREE.Vector3();
    const _hq = new THREE.Quaternion(), _pq2 = new THREE.Quaternion(), _dq = new THREE.Quaternion(), _iq = new THREE.Quaternion(), _fv = new THREE.Vector3();
    const _qlk = new THREE.Quaternion();     // the look's turn at its weight (never blended INTO _dq: see below)
    const _spq = new THREE.Quaternion(), _qy = new THREE.Quaternion(), _ax = new THREE.Vector3(), _UPV = new THREE.Vector3(0, 1, 0);
    const _lvU = new THREE.Vector3(), _lvH = new THREE.Vector3(), _lvX = new THREE.Vector3();   // the head kept level (peopleTick)
    const ROLL_FREE = 0.087;                 // 5°: a head's own tilt left alone; past it, three quarters of the roll is taken out
    const UPPER_RE = /Spine|Neck|Head|Shoulder|Arm|Hand|neck/;
    const LOWER_RE = /Hips|UpLeg|Leg|Foot|Toe/;
    function upperOnly(clip) {
      const c = clip.clone();
      c.tracks = c.tracks.filter(tr => { const node = tr.name.split('.')[0]; return UPPER_RE.test(node) && !LOWER_RE.test(node); });
      c.name = clip.name + '_upper';
      return c;
    }
    function lowerOnly(clip) {
      const c = clip.clone();
      c.tracks = c.tracks.filter(tr => LOWER_RE.test(tr.name.split('.')[0]));
      c.name = clip.name + '_lower';
      return c;
    }
    /* the skin's seat: the vertices the hips and thighs carry (each vertex's heaviest bone), their lowest band's centre,
       in the group's frame — where a sitting body meets what it sits on */
    function seatContact(P) {
      P.group.updateMatrixWorld(true);
      let lo = Infinity; const pts = [];
      P.model.traverse(m => {
        if (!m.isSkinnedMesh) return;
        m.skeleton.update();
        const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, n = m.geometry.attributes.position.count;
        if (!si || !sw) return;
        const st = Math.max(1, Math.floor(n / 6000));
        for (let i = 0; i < n; i += st) {
          let bi = 0, bw = -1;
          for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; bi = si.getComponent(i, k); } }
          const b = m.skeleton.bones[bi]; if (!b || !/Hips|UpLeg/.test(b.name)) continue;
          m.getVertexPosition(i, _pv); _pv.applyMatrix4(m.matrixWorld); P.group.worldToLocal(_pv);
          pts.push(_pv.x, _pv.y, _pv.z); if (_pv.y < lo) lo = _pv.y;
        }
      });
      if (!pts.length) return null;
      let sx = 0, sz = 0, n = 0;
      for (let i = 0; i < pts.length; i += 3) if (pts[i + 1] < lo + 0.03) { sx += pts[i]; sz += pts[i + 2]; n++; }
      return new THREE.Vector3(sx / n, lo, sz / n);
    }
    /* the skin's lowest point, every vertex (a sitter's heels on the floor; a stander's soles), in the group's frame */
    function skinLow(P) {
      P.group.updateMatrixWorld(true);
      let lo = Infinity;
      P.model.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 4000));
        for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _pv); _pv.applyMatrix4(m.matrixWorld); P.group.worldToLocal(_pv); if (_pv.y < lo) lo = _pv.y; } });
      return lo;
    }
    /* A PERSON'S TAKES ARE LAYERS, their weights eased every frame from what he is doing — never three's own fades, which
       a weight set on the next frame silently cancels (setEffectiveWeight stops a fade): standing or sitting (each rest
       split into legs and body, so a seated talker's crossed legs stay crossed), walking, talking (the body only) and a
       one-off gesture (the pao). Standing up and sitting down blend the pose AND the body's offset onto the seat together,
       so a man rises off a bench rather than jumping out of it. */
    /* (v24.32) A WRIST THAT ROLLS PAST WHAT THE SKIN CAN FOLLOW (Chad: "when the wife gives the guava, one of her hands is
       twisted"). Pa Noi's giving gesture (Checkout_Gesture) is retargeted from the v24.0 stand-in (masters/v24.15/make.sh),
       and measured against her rest, its LEFT hand ROLLS up to 125° about its own bone — the forearm, with no twist bone in
       this rig, does not follow, and the skin wrings at the wrist (photographed). Its bend is 28°, her own takes' kind; her
       own takes roll it at most 92° (Talk_with_Hands_Open), her right hand in the same gesture 14°. So the roll of each key
       is cut to `keep` of itself and the bend kept: rest⁻¹·key = swing·twist, the twist about the bone's own axis (+y, to its
       fingers: measured, the child's offset), and key' = rest·swing·slerp(1, twist, keep). Once, on the shared clip (its
       userData marks it), from the original parse's rest — the file is never touched */
    /* (v35.0) A RESTING TAKE GOES ROUND WITHOUT A LEAP: its last picture is not its first (Pong's seat and the taxi uncle's: the head 2 cm aside in one
       picture, every 5.3 seconds, the lens on it with it), or somewhere in its middle two pieces of it were set together (Pong's seat at 2.67 s, and the taxi uncle's,
       which is the same take). The last half second of such a take goes over to its first picture, and over a join the way from four pictures before it to four after
       is gone in even steps; the file is never touched */
    const SEAMED = new WeakSet(), _smA = new THREE.Quaternion(), _smB = new THREE.Quaternion();
    function softSeam(clip, secs = 0.5) {
      if (!clip || SEAMED.has(clip) || !(clip.duration > secs * 3)) return; SEAMED.add(clip);
      const d = clip.duration, from = d - secs;
      const J = new Map(); let most = [];      // (where a join is: a picture that lies far off the middle of the two beside it, in any joint)
      for (const tr of clip.tracks) { const T = tr.times, v = tr.values; if (!/\.quaternion$/.test(tr.name) || T.length < 40) continue; for (let i = 1; i < T.length - 1; i++) { _smA.set(v[i * 4 - 4], v[i * 4 - 3], v[i * 4 - 2], v[i * 4 - 1]); _smB.set(v[i * 4 + 4], v[i * 4 + 5], v[i * 4 + 6], v[i * 4 + 7]); _smA.slerp(_smB, 0.5); _smB.set(v[i * 4], v[i * 4 + 1], v[i * 4 + 2], v[i * 4 + 3]); const e = _smA.angleTo(_smB); if (e > (J.get(i) || 0)) J.set(i, e); } }
      const E = [...J.values()].sort((a, b) => a - b), mid = E[E.length >> 1] || 0; for (const [i, e] of J) if (e > 0.012 && e > 6 * mid) most.push(i);
      for (const i of most) for (const tr of clip.tracks) { const q = /\.quaternion$/.test(tr.name), n = q ? 4 : /\.position$/.test(tr.name) ? 3 : 0, T = tr.times, v = tr.values, a = i - 4, b = i + 4; if (!n || T.length < 40 || a < 0 || b >= T.length) continue;
        for (let j = a + 1; j < b; j++) { const k = (j - a) / (b - a), o = j * n; if (q) { _smA.set(v[a * 4], v[a * 4 + 1], v[a * 4 + 2], v[a * 4 + 3]); _smB.set(v[b * 4], v[b * 4 + 1], v[b * 4 + 2], v[b * 4 + 3]); _smA.slerp(_smB, k); v[o] = _smA.x; v[o + 1] = _smA.y; v[o + 2] = _smA.z; v[o + 3] = _smA.w; } else for (let c = 0; c < 3; c++) v[o + c] = v[a * 3 + c] + (v[b * 3 + c] - v[a * 3 + c]) * k; } }
      for (const tr of clip.tracks) { const q = /\.quaternion$/.test(tr.name), n = q ? 4 : /\.position$/.test(tr.name) ? 3 : 0, T = tr.times, v = tr.values; if (!n || T.length < 4) continue;
        const kOf = (t) => { const u = Math.min(1, Math.max(0, (t - from) / secs)); return u * u * (3 - 2 * u); };
        for (let i = 0; i < T.length; i++) { if (T[i] <= from) continue; const k = kOf(T[i]), o = i * n;
          if (q) { _smA.set(v[o], v[o + 1], v[o + 2], v[o + 3]); _smB.set(v[0], v[1], v[2], v[3]); _smA.slerp(_smB, k); v[o] = _smA.x; v[o + 1] = _smA.y; v[o + 2] = _smA.z; v[o + 3] = _smA.w; }
          else for (let j = 0; j < 3; j++) v[o + j] += (v[j] - v[o + j]) * k; } }
    }
    const TWIST_FIX = { e4noi: [['Checkout_Gesture', 'LeftHand', 0.35]] };
    function softenTwist(clip, rest, bone, keep) {
      const done = clip.userData || (clip.userData = {});
      if (done['twist:' + bone]) return;
      let b = null; const re = new RegExp(bone + '(_\\d+)?$');
      rest.traverse(o => { if (!b && o.isBone && re.test(o.name)) b = o; });
      const tr = b && clip.tracks.find(t => t.name === b.name + '.quaternion'); if (!tr) return;
      const ri = b.quaternion.clone().invert(), q = new THREE.Quaternion(), tw = new THREE.Quaternion(), sw = new THREE.Quaternion(), tk = new THREE.Quaternion(), I = new THREE.Quaternion();
      const v = tr.values;
      for (let i = 0; i < v.length; i += 4) {
        q.set(v[i], v[i + 1], v[i + 2], v[i + 3]).premultiply(ri);
        tw.set(0, q.y, 0, q.w).normalize();
        sw.copy(q).multiply(tk.copy(tw).invert());
        tk.slerpQuaternions(I, tw, keep);                 // (into its own target: slerpQuaternions copies its first argument in)
        q.copy(b.quaternion).multiply(sw).multiply(tk);
        v[i] = q.x; v[i + 1] = q.y; v[i + 2] = q.z; v[i + 3] = q.w;
      }
      done['twist:' + bone] = true;
    }
    function mkPerson(key, o) {
      const parent = o.parent;
      const group = new THREE.Group(); group.position.set(o.x, o.y != null ? o.y : (o.ground ? o.ground(o.x, o.z) : 0), o.z); group.rotation.y = o.ry || 0; parent.add(group);
      if (o.hidden) group.visible = false;
      const P = { key, group, model: null, mixer: null, L: {}, head: null, headWrote: null, ready: false, o,
                  seated: o.posture === 'sit', sitW: o.posture === 'sit' ? 1 : 0, walkW: 0, oneW: 0, talkW: 0, talkUntil: 0,
                  one: null, walk: null, turnTo: null, lookW: 0, lookDir: new THREE.Vector3(0, 0, 1), faceLocal: null, look: o.look || 0, lookAt: null, lookFilm: false,
                  bow: o.bow || 0, bowNow: o.bow || 0, inner: null, standInner: new THREE.Vector3(), sitInner: new THREE.Vector3(), onReady: [], onFail: [] };
      const loads = [parseOnce(key)].concat(o.anims ? [parseOnce(o.anims)] : []);
      Promise.all(loads).then(([gltf, extra]) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        const clips = gltf.animations.concat(extra ? extra.animations : []);
        for (const [cn, bn, keep] of TWIST_FIX[key] || []) { const c = clips.find(x => x.name === cn); if (c) softenTwist(c, gltf.scene, bn, keep); }
        if (o.sit) softSeam(clips.find(x => x.name === o.sit));
        g.traverse(m => { if (m.isMesh) { m.castShadow = !LOW && !o.noShadow; m.receiveShadow = false;
          if (o.noMip) for (const mm of [].concat(m.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } } } });
        g.traverse(b => { if (b.isBone && HEAD_RE.test(b.name) && !P.head) P.head = b; });
        g.traverse(b => { if (b.isBone && /Hips(_\d+)?$/.test(b.name) && !P.hips) P.hips = b; });
        g.traverse(b => { if (b.isBone && /Spine2(_\d+)?$/.test(b.name) && !P.spine) P.spine = b; });
        /* (v24.21) a DRIVER's arms (`grip`): the shoulder, the elbow and the wrist of each, which gripTick bends onto the
           wheel after the takes have posed him (a Mixamo hand bone is the wrist, v17.1; 'LeftArm' never matches
           'LeftForeArm') */
        if (o.grip) {
          P.arms = {};
          for (const sd of ['Left', 'Right']) {
            const f = (re) => { let r = null; g.traverse(b => { if (!r && b.isBone && re.test(b.name)) r = b; }); return r; };
            const up = f(new RegExp(sd + 'Arm(_\\d+)?$')), fore = f(new RegExp(sd + 'ForeArm(_\\d+)?$')), hand = f(new RegExp(sd + 'Hand(_\\d+)?$'));
            if (up && fore && hand) P.arms[sd] = { up, fore, hand, wUp: new THREE.Quaternion(), wFore: new THREE.Quaternion(), wrote: false };
          }
        }
        const mx = new THREE.AnimationMixer(g);
        const clip = (n) => clips.find(a => a.name === n);
        const acts = new Map();
        const act = (name, part) => {
          const c = clip(name); if (!c) return null;
          const k = name + '|' + (part || 'full');
          if (!acts.has(k)) acts.set(k, mx.clipAction(part === 'upper' ? upperOnly(c) : part === 'lower' ? lowerOnly(c) : c));
          return acts.get(k);
        };
        P.act = act;
        /* the size: a STANDING take's posed bones (a seated take measures a seated body); a rig with neither a standing
           take nor a standing bind pose is sized SITTING, floor to crown (chapter 3's crowd, 1.30) */
        const sizeC = o.sizeTake === '@bind' ? null : clip(o.seatedHeight ? o.sit : (o.sizeTake || o.stand || o.sit)) || clips[0];
        let lo = Infinity, hi = -Infinity;
        if (!sizeC) {
          g.updateMatrixWorld(true);
          g.traverse(b => { if (!b.isBone) return; b.getWorldPosition(_pv); lo = Math.min(lo, _pv.y); hi = Math.max(hi, _pv.y); });
        } else {
          const a = mx.clipAction(sizeC); a.reset().setEffectiveWeight(1).play();
          for (let k = 0; k < 6; k++) { mx.setTime(sizeC.duration * k / 6); g.updateMatrixWorld(true);
            g.traverse(b => { if (!b.isBone) return; b.getWorldPosition(_pv); lo = Math.min(lo, _pv.y); hi = Math.max(hi, _pv.y); }); }
          a.stop(); mx.uncacheAction(sizeC);
        }
        if (!(hi > lo)) { console.warn(key + ': no bones to size by'); return; }
        const crown = (() => { let c = false; g.traverse(b => { if (b.isBone && /HeadTop_End|head_end|headtop/i.test(b.name)) c = true; }); return c; })();
        const s = o.seatedHeight ? o.seatedHeight / (hi - lo) : o.height / ((hi - lo) / (crown ? 1 : 0.935));
        const inner = new THREE.Group(); inner.scale.setScalar(s); inner.add(g); group.add(inner);
        P.inner = inner; P.model = g; P.mixer = mx; P.scale = s;
        /* the layers */
        const L = P.L;
        if (o.stand) { L.standLo = act(o.stand, 'lower'); L.standUp = act(o.stand, 'upper'); }
        if (o.sit) { L.sitLo = act(o.sit, 'lower'); L.sitUp = act(o.sit, 'upper'); }
        L.walk = o.walk === false ? null : act(o.walk || 'Walking');
        /* (v24.5, Chad on Pong's head and neck — measured with his look let go: his answering take, the first master's
           retargeted onto this rig, tips his head up to 44° onto either shoulder and swings it 52° aside, a nod become a
           roll. `talkHead: false` rides the talk take's chest, arms and hands only and keeps the sitting take's own neck
           and head under it (cut to the talk take's length, so the gestures never hold still at a loop's end); the head
           is his look's, and a small nod carries the line) */
        if (o.talk && o.talkHead === false && o.sit && clip(o.talk) && clip(o.sit)) {
          const tc = clip(o.talk).clone(), HN = /Neck|Head/;
          tc.tracks = tc.tracks.filter(tr => !HN.test(tr.name.split('.')[0]))
            .concat(clip(o.sit).tracks.filter(tr => HN.test(tr.name.split('.')[0])).map(tr => tr.clone()));
          tc.name = o.talk + '_nohead';
          L.talk = mx.clipAction(upperOnly(tc));
        } else L.talk = o.talk ? act(o.talk, 'upper') : null;
        for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp', 'walk', 'talk']) if (L[k]) L[k].reset().setEffectiveWeight(0).play();
        const pose = (sitW) => {                            // the rest alone, at this blend, for measuring
          for (const k of ['standLo', 'standUp']) if (L[k]) L[k].setEffectiveWeight(1 - sitW);
          for (const k of ['sitLo', 'sitUp']) if (L[k]) L[k].setEffectiveWeight(sitW);
          if (L.walk) L.walk.setEffectiveWeight(0); if (L.talk) L.talk.setEffectiveWeight(0);
          mx.update(0); g.updateMatrixWorld(true);
        };
        /* standing: the soles a hair over the floor (the stand take's lowest bone, measured in its own clock) */
        if (o.stand) {
          inner.position.set(0, 0, 0); pose(0);
          let sl = Infinity; const sa = clip(o.stand);
          /* (v24.5, L5-1: in the GROUP's frame — the world height, with the group already at its floor and `inner` scaled,
             was scaled by s again: every standing and walking person stood sunk, Joy and Lim 0.4 m into the sala's floor,
             the stall woman 0.84 m into the road's pad) */
          group.updateMatrixWorld(true);
          for (let k = 0; k < 4; k++) { mx.setTime(sa.duration * k / 4); g.updateMatrixWorld(true);
            g.traverse(b => { if (b.isBone && /Foot|Toe/.test(b.name)) { b.getWorldPosition(_pv); group.worldToLocal(_pv); sl = Math.min(sl, _pv.y); } }); }
          if (!isFinite(sl)) { group.updateMatrixWorld(true); sl = skinLow(P); }
          P.standInner.set(0, -sl + 0.005, 0);
          /* then the SKIN's own sole on the floor, at the take's first frame — a rig's lowest foot bone may be its toe base or
             its ankle, centimetres over the sole (the bones put the body near; the skin puts it exactly) */
          mx.setTime(0); inner.position.copy(P.standInner); P.standInner.y -= skinLow(P) - 0.004;
        }
        /* seated: the skin's seat set on the seat's top, at the group's origin; never through the floor under the seat; and
           on a bench, feet that would hang are let down onto the floor, the seat taking up to 5 cm of it (cloth gives) */
        if (o.sit) {
          inner.position.set(0, 0, 0); pose(1);
          const c = seatContact(P);
          if (c) P.sitInner.set(-c.x, (o.seatH || 0) - c.y, -c.z);
          if (o.seatFloor != null) {
            inner.position.copy(P.sitInner); const lw = skinLow(P);
            if (lw < o.seatFloor + 0.004) P.sitInner.y += o.seatFloor + 0.004 - lw;
            else if (o.feet && lw > o.seatFloor + 0.01) P.sitInner.y -= Math.min(lw - o.seatFloor - 0.01, 0.05);
          }
          inner.position.copy(P.sitInner);
          P.diag = { scale: +s.toFixed(4), seat: c && [+c.x.toFixed(3), +c.y.toFixed(3), +c.z.toFixed(3)], low: +(skinLow(P) + (o.y || 0)).toFixed(3) };
        }
        /* (a parked rest — her one still frame — and a slower breath are set after the measuring, which runs the clocks) */
        if (o.idleAt != null) for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp']) if (L[k]) { L[k].time = o.idleAt; L[k].setEffectiveTimeScale(0); }
        if (o.restRate) for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp']) if (L[k]) L[k].setEffectiveTimeScale(o.restRate);
        pose(P.sitW);
        inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW);
        /* v24.5 (L5-3): a body CENTRED on its group — her take (Stand_and_Chat, parked) stands her hips 0.6 m off the group's
           origin, so every place that aimed at her spot (the storm's fourth flash, the doorway's sign, ending B's glance)
           aimed beside her, and at the door she stood against the wall beside the curtain, not in it */
        if (o.centre && P.hips && P.sitW < 0.5) {
          group.updateMatrixWorld(true); P.hips.getWorldPosition(_pv); group.worldToLocal(_pv);
          P.standInner.x -= _pv.x; P.standInner.z -= _pv.z;
          inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW);
        }
        /* his face's direction, in the head bone's own frame, measured at the FILE's own rest — every layer at weight 0,
           so the mixer gives back the pose the file was bound in, head level and along the body's forward. A take's rest
           may hold the head anywhere (CP9, by photograph: Pong's cross-legged take holds his chin up and his head turned,
           and a face measured there looked past the lens by that turn whenever he was asked to look at it). The turn
           the take's own rest holds the head at is kept as a diagnostic (`diag.faceTurn`, degrees). */
        if (P.head) {
          for (const k of ['standLo', 'standUp', 'sitLo', 'sitUp', 'walk', 'talk']) if (L[k]) L[k].setEffectiveWeight(0);
          mx.update(0); group.updateMatrixWorld(true);
          P.head.getWorldQuaternion(_hq);
          group.getWorldQuaternion(_pq);
          P.faceLocal = new THREE.Vector3(0, 0, 1).applyQuaternion(_pq).applyQuaternion(_hq.invert()).normalize();
          P.upLocal = new THREE.Vector3(0, 1, 0).applyQuaternion(_pq).applyQuaternion(_hq).normalize();   // (_hq is the inverse here)
          pose(P.sitW); group.updateMatrixWorld(true);
          P.head.getWorldQuaternion(_hq);
          const fw = P.faceLocal.clone().applyQuaternion(_hq), bw = new THREE.Vector3(0, 0, 1).applyQuaternion(_pq);
          P.diag = Object.assign(P.diag || {}, { faceTurn: +THREE.MathUtils.radToDeg(fw.angleTo(bw)).toFixed(1) });
        }
        P.ready = true;
        /* the culling sphere round the posed skin, in world space, generous (v18.5's law) — a walker's is wider */
        group.updateMatrixWorld(true);
        const bb = new THREE.Box3();
        g.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 3000));
          for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _pv); _pv.applyMatrix4(m.matrixWorld); bb.expandByPoint(_pv); } });
        if (!bb.isEmpty()) {
          const sph = bb.getBoundingSphere(new THREE.Sphere()); sph.radius = Math.max(sph.radius * 1.5, 1.3);
          g.traverse(m => { if (!m.isSkinnedMesh) return; m.frustumCulled = true; const inv = m.matrixWorld.clone().invert(), k = m.matrixWorld.getMaxScaleOnAxis() || 1;
            m.boundingSphere = new THREE.Sphere(sph.center.clone().applyMatrix4(inv), sph.radius / k); });
        }
        owned.push({ dispose: () => mx.stopAllAction() });
        if (o.then) o.then(P);
        for (const f of P.onReady.splice(0)) f(P);
      }).catch(err => {
        console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err);
        /* (CP13: a beat that waits on a person never came when the download failed — the tray, the fourth sign) */
        P.failed = true; for (const f of P.onFail.splice(0)) f(P);
      });
      people.push(P);
      return P;
    }
    /* (v24.15) A STILL PERSON — a scan with no rig (Chad's old woman, the presence): stood on her group's floor, her
       footprint centred on its spot, scaled to `height` by her own box (a still mesh's box is its pose, which a skinned
       one's is not), and `head` an anchor where a rig's head bone would be, so herPoint reads her as it read the rig.
       Never in `people`: nothing in her moves, and peopleTick drives mixers and looks */
    function mkStill(key, o) {
      const group = new THREE.Group(); group.position.set(o.x, o.y || 0, o.z); group.rotation.y = o.ry || 0; o.parent.add(group);
      if (o.hidden) group.visible = false;
      const P = { key, group, model: null, head: null, ready: false, failed: false, o, onReady: [], onFail: [] };
      parseOnce(key).then(({ scene: sc }) => {
        if (!alive) return;
        const g = sc.clone(true);
        g.traverse(m => { if (!m.isMesh) return; m.castShadow = !LOW && !o.noShadow; m.receiveShadow = false;
          if (o.noMip) for (const mm of [].concat(m.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } } });
        g.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(g), s = o.height / Math.max(1e-3, bb.max.y - bb.min.y);
        g.scale.setScalar(s);
        g.position.set(-(bb.min.x + bb.max.x) / 2 * s, -bb.min.y * s, -(bb.min.z + bb.max.z) / 2 * s);
        group.add(g);
        const head = new THREE.Object3D(); head.position.set(0, o.height * 0.9, 0); group.add(head);
        P.model = g; P.head = head; P.scale = s; P.ready = true;
        if (o.then) o.then(P);
        for (const f of P.onReady.splice(0)) f(P);
      }).catch(err => {
        console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err);
        P.failed = true; for (const f of P.onFail.splice(0)) f(P);
      });
      return P;
    }
    const whenReady = (P, f) => { if (!P) return; if (P.ready) f(P); else P.onReady.push(f); };
    /* the same, with what to do if his model never comes (the v4.7 rule: a failed download costs a person, never the
       chapter) */
    const whenReadyOr = (P, f, fail) => { if (!P || P.failed) { fail(); return; } if (P.ready) { f(P); return; } P.onReady.push(f); P.onFail.push(fail); };
    /* he speaks: the talking take eased in over his rest for the line's length, on WALL time */
    function personTalk(P, secs) { if (P) P.talkUntil = wallNow() + secs; }
    /* a take played once over the rest (a gesture, the pao), on the body only unless asked; `hold` keeps its last frame */
    function personDo(P, name, o = {}) {
      whenReady(P, () => {
        const a = P.act(name, o.full ? null : 'upper'); if (!a) return;
        if (P.one && P.one.a !== a) P.one.a.setEffectiveWeight(0);
        a.reset().setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1); a.clampWhenFinished = true;
        a.setEffectiveTimeScale(o.rate || 1).setEffectiveWeight(0).play();
        P.one = { a, until: o.loop || o.hold ? Infinity : wallNow() + a.getClip().duration / (o.rate || 1) - 0.3 };
      });
    }
    function personRest(P) { if (P) P.one && (P.one.until = 0); }
    /* sitting down and getting up: the blend of pose and offset eases on the frame (sitW); a walk waits for the standing.
       `seat` ({x, z}, the parent's frame) sits him onto a seat from where he stands in front of it: the group moves onto
       the seat at once and the body is carried back to it with the blend (P.sitOff, the parent's frame, shrinking with
       1 − sitW), so he lowers himself backwards onto the bench rather than sinking into it where he stood. Getting up
       carries him forward again by the same step (`seatFwd`, 0.42 m when he began seated), and the group follows the
       body once he is up. */
    function personSit(P, on = true, seat) {
      if (!P) return;
      P.seated = !!on;
      if (on) {
        P.walk = null;
        if (seat && P.ready) {
          const g = P.group, ox = g.position.x - seat.x, oz = g.position.z - seat.z;
          P.sitOff = new THREE.Vector3(ox, 0, oz); P.seatFwd = Math.hypot(ox, oz);
          g.position.x = seat.x; g.position.z = seat.z;
          if (P.o.ground) g.position.y = P.o.ground(seat.x, seat.z);
          P.sitOffK = 1 - P.sitW;                               // what of the step the blend still has to carry
        }
      } else if (P.ready && P.sitOff && P.sitOffK >= 0) {
        P.sitOffK = -1;                                       // told to stand mid-sit: the same step, now carried forward
      } else if (P.ready && !P.sitOff && P.sitW > 0.002) {
        const f = P.seatFwd != null ? P.seatFwd : (P.o.seatFwd != null ? P.o.seatFwd : 0.42);
        const ry = P.group.rotation.y;
        P.sitOff = new THREE.Vector3(Math.sin(ry) * f, 0, Math.cos(ry) * f); P.sitOffK = -1;   // rising: grows with 1 − sitW
      }
    }
    /* the step, on the frame: the body's place relative to the group, in the group's own frame */
    const _so = new THREE.Vector3();
    function sitStep(P) {
      if (!P.sitOff) return;
      const g = P.group, rising = P.sitOffK < 0;
      const k = rising ? (1 - P.sitW) : (P.sitOffK > 0 ? (1 - P.sitW) / P.sitOffK : 0);
      _so.copy(P.sitOff).multiplyScalar(Math.min(1, k));
      const c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y);   // the parent's frame into the group's (a turn about y)
      P.inner.position.x += _so.x * c - _so.z * s; P.inner.position.z += _so.x * s + _so.z * c;
      if (!rising && P.sitW > 0.999) P.sitOff = null;
      if (rising && P.sitW < 0.001) sitRebase(P);
    }
    /* up: the group stands where the body does, and the offset is gone */
    function sitRebase(P) {
      if (!P.sitOff || P.sitOffK >= 0) return;
      const g = P.group; g.position.x += P.sitOff.x; g.position.z += P.sitOff.z;
      if (P.o.ground) g.position.y = P.o.ground(g.position.x, g.position.z);
      P.sitOff = null;
      P.inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW);
    }
    /* a person moved to a mark (a cut, never seen moving) */
    function personPut(P, x, z, ry, y) { if (!P) return; P.walk = null; P.sitOff = null;
      P.group.position.set(x, y != null ? y : (P.o.ground ? P.o.ground(x, z) : P.group.position.y), z); if (ry != null) { P.group.rotation.y = ry; P.turnTo = null; } }
    /* a walk along points on the group's own floor (`o.ground` lifts him up steps): the walking take tied to the ground
       covered, the body turned to its heading on the way (a corner is walked, not snapped), the rest back at the end and
       the last heading eased. A seated man stands first. */
    function personWalk(P, pts, o = {}) {
      whenReady(P, () => {
        if (P.seated || P.sitW > 0.05) personSit(P, false);
        P.seated = false;
        P.walk = { pts: pts.slice(), i: 0, speed: o.speed || 1.1, ry: o.ry, then: o.then, wait: P.sitW > 0.05, tag: o.tag || '' };
      });
    }
    const angTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
    const ease = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-dt * rate));
    /* (v35.0) GONE OVER TO, NOT JUMPED AT. `ease` sets off at its greatest pace, a tenth of the way in its first picture: as each line began and ended the speaker's
       head was thrown 2 to 3 cm and his hands 5 or 6, and whoever was asked to turn went round at 290 degrees a second from the first picture. A weight goes on a
       spring that never passes its mark, from the pace it had; a turn gathers its pace and is never faster than 180 degrees a second */
    const glideW = (P, k, to, rate, dt) => { const G = P.glW || (P.glW = {}), g = G[k] || (G[k] = { v: 0, x: null }); if (g.x !== P[k]) g.v = 0; if (!(dt > 0)) return (g.x = P[k]);
      const w = 2 * rate, e = Math.exp(-w * dt), d = P[k] - to, q = (g.v + w * d) * dt; g.v = (g.v - w * q) * e; return (g.x = to + (d + q) * e); };
    /* (v35.0) A LOOK GOES FROM ONE THING TO THE NEXT. A film's look was laid whole on the picture it was asked for in (so that a seek lands on it): his head was thrown
       round by 10 to 42 degrees in one picture as he turned to speak to the lens. It is laid whole only where the lens itself has just gone somewhere else (a cut, a seek,
       a film's first picture) or where a film turns the head itself by its own clock (`lookK`); else his head goes there, eased at both ends, over the time its angle wants */
    const LENSW = { p: new THREE.Vector3(1e9, 0, 0), q: new THREE.Quaternion(), cut: true }, _lwp = new THREE.Vector3(), _lwq = new THREE.Quaternion(), _lkd = new THREE.Vector3(), _lka = new THREE.Quaternion(), _lkb = new THREE.Quaternion();
    function lensFar() { camera.getWorldPosition(_lwp); camera.getWorldQuaternion(_lwq); return _lwp.distanceTo(LENSW.p) > 0.35 || (getState() !== 'play' && _lwq.angleTo(LENSW.q) > 0.25); }
    function lensWent() { LENSW.cut = lensFar(); LENSW.p.copy(_lwp); LENSW.q.copy(_lwq); }
    function lookTo(P, x, y, z, dt) {
      _lkd.set(x, y, z); const G = P.lookGo || (P.lookGo = { on: false, u: 0, secs: 1, from: new THREE.Vector3(), to: new THREE.Vector3() });
      if (LENSW.cut || P.lookK != null || !(P.lookW > 0.03)) { G.on = false; G.to.copy(_lkd); P.lookDir.copy(_lkd); return; }
      if (G.to.lengthSq() > 0.5 && G.to.angleTo(_lkd) > Math.max(0.07, 3.2 * dt)) { G.from.copy(P.lookDir); G.on = true; G.u = 0; G.secs = 0.3 + 0.5 * P.lookDir.angleTo(_lkd); }
      G.to.copy(_lkd); if (!G.on) { P.lookDir.copy(_lkd); return; }
      G.u = Math.min(1, G.u + dt / G.secs); _lka.setFromUnitVectors(G.from, _lkd); P.lookDir.copy(G.from).applyQuaternion(_lkb.identity().slerp(_lka, G.u * G.u * (3 - 2 * G.u))); if (G.u >= 1) G.on = false;
    }
    const turnGlide = (P, dt) => { if (P.turnTo == null) { P.turnV = 0; return; }
      const d = angTo(P.group.rotation.y, P.turnTo); P.turnV = (P.turnV || 0) + (Math.max(-3.14, Math.min(3.14, d * 3.2)) - (P.turnV || 0)) * (1 - Math.exp(-dt * 9));
      const s = P.turnV * dt; P.group.rotation.y += s * d > 0 && Math.abs(s) > Math.abs(d) ? d : s; if (Math.abs(d) < 0.01 && Math.abs(P.turnV) < 0.1) { P.turnTo = null; P.turnV = 0; } };
    function walkTick(P, dt) {
      const W = P.walk; if (!W) return;
      if (W.wait) { if (P.sitW > 0.05) return; W.wait = false; sitRebase(P); }
      const g = P.group, tgt = W.pts[W.i];
      const dx = tgt[0] - g.position.x, dz = tgt[1] - g.position.z, d = Math.hypot(dx, dz);
      if (d < 0.04) {
        W.i++;
        if (W.i >= W.pts.length) { P.walk = null; if (W.ry != null) P.turnTo = W.ry; if (W.then) W.then(); }
        return;
      }
      const step = Math.min(d, W.speed * dt * Math.min(1, P.walkW * 1.6 + 0.15));
      g.position.x += dx / d * step; g.position.z += dz / d * step;
      if (P.o.ground) g.position.y = P.o.ground(g.position.x, g.position.z);
      g.rotation.y += angTo(g.rotation.y, Math.atan2(dx, dz)) * Math.min(1, dt * 6);
      if (P.L.walk) P.L.walk.setEffectiveTimeScale(W.speed / 1.3);
    }
    function peopleTick(now, wdt) {
      lensWent();
      const live = getState() === 'play';
      for (const P of people) {
        if (!P.ready) continue;
        let vis = P.group.visible; for (let q = P.group.parent; vis && q && q !== world; q = q.parent) vis = q.visible;
        if (!vis) continue;
        if (P.head && P.headWrote) P.head.quaternion.copy(P.headWrote);
        if (P.spine && P.spineWrote) P.spine.quaternion.copy(P.spineWrote);
        if (P.arms) for (const sd in P.arms) { const a = P.arms[sd]; if (a.wrote) { a.up.quaternion.copy(a.wUp); a.fore.quaternion.copy(a.wFore); } }
        if (P.drive && P.drive.on) P.drive.b.forEach((b, i) => b.quaternion.copy(P.drive.q[i]));
        walkTick(P, wdt);
        turnGlide(P, wdt);
        /* the layers' weights, eased */
        const L = P.L;
        P.sitW = glideW(P, 'sitW', P.seated && (L.sitLo || !L.standLo) ? 1 : 0, 2.4, wdt);
        if (Math.abs(P.sitW - (P.seated ? 1 : 0)) < 0.002) P.sitW = P.seated ? 1 : 0;
        P.walkW = glideW(P, 'walkW', (P.walk && !P.walk.wait) || P.filmWalk ? 1 : 0, 4.5, wdt);
        if (P.filmWalk && P.L.walk) P.L.walk.setEffectiveTimeScale(P.filmWalk / 1.3);   // a film walks him by its clock (CP9: fWalk)
        P.talkW = glideW(P, 'talkW', now < P.talkUntil ? (P.o.talkWeight || 1) : 0, 3.2, wdt);
        if (P.one && now > P.one.until) { P.oneW = glideW(P, 'oneW', 0, 3.0, wdt); if (P.oneW < 0.01) { P.one.a.setEffectiveWeight(0); P.one = null; P.oneW = 0; } }
        else if (P.one) P.oneW = glideW(P, 'oneW', 1, 4.0, wdt);
        const st = L.standLo ? 1 - P.sitW : 0, sw = L.standLo ? P.sitW : 1, wk = L.walk ? P.walkW : 0;
        const tk = L.talk ? P.talkW * (1 - P.oneW) * (1 - wk) : 0, up = (1 - 0.9 * tk) * (1 - P.oneW);
        if (L.standLo) { L.standLo.setEffectiveWeight(st * (1 - wk)); L.standUp.setEffectiveWeight(st * (1 - wk) * up); }
        if (L.sitLo) { L.sitLo.setEffectiveWeight(sw); L.sitUp.setEffectiveWeight(sw * up); }
        if (L.walk) L.walk.setEffectiveWeight(st * wk);
        if (L.talk) L.talk.setEffectiveWeight(tk);
        if (P.one) P.one.a.setEffectiveWeight(P.oneW);
        if (L.standLo && L.sitLo) { P.inner.position.lerpVectors(P.standInner, P.sitInner, P.sitW); sitStep(P); }
        P.mixer.update(wdt);
        if (P.drive) driveSit(P);
        if (P.head) {
          if (!P.headWrote) P.headWrote = new THREE.Quaternion();
          P.headWrote.copy(P.head.quaternion);
          if (P.spine) { if (!P.spineWrote) P.spineWrote = new THREE.Quaternion(); P.spineWrote.copy(P.spine.quaternion); }
          /* THE LOOK IS ABSOLUTE (v5.04's law, in full): the face is turned onto what he looks at from wherever the take
             has put it, never added to it — a talking take that leans him back with his chin up (the master's
             answering take) would otherwise carry the look over the client's head. His face's own direction is
             measured once at rest (`faceLocal`, the head bone's frame); each frame the head is turned, in the world,
             by the part of the arc from where the face points to the target that this look's weight asks for, the
             target held to a neck's reach of the BODY's forward (yaw ±0.85, pitch −0.35…+0.30). */
          const tgt = P.lookAt || ((P.look > 0 && (live || P.lookFilm)) ? camera : null);
          let want = 0;
          if (tgt && P.faceLocal) {
            P.head.updateWorldMatrix(true, false);
            P.head.getWorldPosition(_hp); (tgt.isObject3D ? tgt.getWorldPosition(_cp) : _cp.copy(tgt));
            P.group.getWorldQuaternion(_pq); _pe.setFromQuaternion(_pq, 'YXZ');
            const dx = _cp.x - _hp.x, dz = _cp.z - _hp.z, dy = _cp.y - _hp.y, hd = Math.hypot(dx, dz);
            const a = Math.atan2(dx, dz) - _pe.y, yawTo = Math.atan2(Math.sin(a), Math.cos(a));
            if (Math.abs(yawTo) < 1.7 && hd < 9) {
              want = P.lookAt ? 1 : P.look;
              const nk = P.neck || 0.85;
              const yy = _pe.y + THREE.MathUtils.clamp(yawTo, -nk, nk), pp = THREE.MathUtils.clamp(Math.atan2(dy, hd), -0.35, 0.3);
              lookTo(P, Math.sin(yy) * Math.cos(pp), Math.sin(pp), Math.cos(yy) * Math.cos(pp), wdt);
            }
          }
          { if (P.lookHold && want > 0 && LENSW.cut) P.lookW = 1; else P.lookW = glideW(P, 'lookW', want, P.lookHold ? 5 : 2.4, wdt); }
          P.lookHold = false;
          if (P.lookW > 0.002 && P.faceLocal) {
            P.head.updateWorldMatrix(true, false);
            P.head.getWorldQuaternion(_hq);
            _fv.copy(P.faceLocal).applyQuaternion(_hq);
            /* a wide turn is shared with the chest, as a person turns: past 26° the upper spine takes 55 % of the rest,
               about the world's up (CP9, by photograph: Pong, seated beside the client, turned his head alone 72° to
               answer him and it read as a man craning at the ceiling) */
            if (P.spine) {
              const dyw = angTo(Math.atan2(_fv.x, _fv.z), Math.atan2(P.lookDir.x, P.lookDir.z));
              const sh = Math.sign(dyw) * Math.max(0, Math.abs(dyw) - 0.45) * (P.drive ? 0.25 : 0.55) * Math.min(1, P.lookW);      // (v35.0: a driver's chest stays with his hands)
              if (Math.abs(sh) > 1e-4) {
                P.spine.updateWorldMatrix(true, false); P.spine.getWorldQuaternion(_spq);
                _dq.setFromAxisAngle(_UPV, sh); P.spine.parent.getWorldQuaternion(_pq2);
                P.spine.quaternion.copy(_pq2.invert().multiply(_dq.multiply(_spq)));
                P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(_hq);
                _fv.copy(P.faceLocal).applyQuaternion(_hq);
              }
            }
            /* a TURN about the world's up, then a NOD about the face's own horizontal — never the shortest arc between
               the two directions, whose roll tipped a head turned far to one side onto its shoulder with the chin up
               (CP9: Pong translating to the client looked at the ceiling over his head) */
            const fy = Math.atan2(_fv.x, _fv.z), fp = Math.asin(THREE.MathUtils.clamp(_fv.y, -1, 1));
            const ly = Math.atan2(P.lookDir.x, P.lookDir.z), lpch = Math.asin(THREE.MathUtils.clamp(P.lookDir.y, -1, 1));
            _qy.setFromAxisAngle(_UPV, angTo(fy, ly));
            _ax.set(-Math.cos(ly), 0, Math.sin(ly));
            _dq.setFromAxisAngle(_ax, lpch - fp).multiply(_qy);
            /* (CP11, measured: `_dq.slerpQuaternions(_iq, _dq, w)` COPIES _iq into _dq before it blends toward _dq, which is
               then the identity too — the turn was always nothing, and from CP7 no head in this chapter ever turned to
               look at anything; only the takes' own poses and the chest's share moved. The blend goes into its own.) */
            _qlk.copy(_iq).slerp(_dq, Math.min(1, P.lookW));
            P.head.parent.getWorldQuaternion(_pq2);
            P.head.quaternion.copy(_pq2.invert().multiply(_qlk.multiply(_hq)));
          }
          /* A HEAD STAYS LEVEL (v24.5, Chad: "Are you telling me you dont see any problems with how pong head and neck
             turns?" — measured: a talking take that sways the chest to one side carried Pong's head with it, up to 18° onto
             his shoulder, look or no look). A person's eyes keep near the horizontal whatever the chest does under them:
             the roll about the face's own line, against the BODY's up (a man riding a pickup leans with its cab), is left
             alone up to 5° and three quarters taken out past it; nothing is done while the face points near straight up or
             down, where level means nothing */
          if (P.upLocal && P.faceLocal) {
            P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(_hq);
            _fv.copy(P.faceLocal).applyQuaternion(_hq);
            P.group.getWorldQuaternion(_pq2); _lvU.set(0, 1, 0).applyQuaternion(_pq2);
            const fu = _fv.dot(_lvU), wl = THREE.MathUtils.clamp((0.85 - Math.abs(fu)) / 0.3, 0, 1);
            if (wl > 0) {
              _lvH.copy(P.upLocal).applyQuaternion(_hq); _lvH.addScaledVector(_fv, -_lvH.dot(_fv)).normalize();
              _lvU.addScaledVector(_fv, -fu).normalize();
              const ro = Math.atan2(_lvX.crossVectors(_lvU, _lvH).dot(_fv), _lvU.dot(_lvH)), ar = Math.abs(ro);
              if (ar > ROLL_FREE) {
                _dq.setFromAxisAngle(_fv, (Math.sign(ro) * (ROLL_FREE + (ar - ROLL_FREE) * 0.25) - ro) * wl);
                P.head.parent.getWorldQuaternion(_pq2);
                P.head.quaternion.copy(_pq2.invert().multiply(_dq.multiply(_hq)));
              }
            }
          }
          P.bowNow += ((P.bow || 0) - P.bowNow) * Math.min(1, wdt * 2.5);
          /* a man with no talking take of his own nods his way through his line (Ta Sombat) */
          const nod = (!L.talk || P.o.talkHead === false) && P.talkW > 0.02 ? 0.07 * Math.sin(now * 5.2) * P.talkW : 0;
          const pit = P.bowNow + nod;
          if (Math.abs(pit) > 1e-4) { _pe.set(pit, 0, 0, 'YXZ'); _pq.setFromEuler(_pe); P.head.quaternion.multiply(_pq); }
        }
        if (P.arms) gripTick(P);
        if (P.after) P.after(P, now, wdt);
      }
    }
    /* (v24.21) HANDS ON THE WHEEL (Chad, 30 Oct: "The taxi scene has no driver in front. Also the intro scene also has no
       driver in the moving truck"): a driver's two arms bent, every frame after his takes have posed him, so each wrist
       lands on its point on the rim (`P.grip.Left/Right`, objects riding the vehicle) — the elbow kept down and out
       (`pole`, in the body's own frame). Two bones, solved exactly: the shoulder turned so the elbow is where the arm's
       two lengths meet over the target, then the elbow turned onto the target. ABSOLUTE and undone before the mixer
       runs again (the v11.5 law: the mixer writes a bone only when its take's value changes, so a turn left in a bone
       would be bent again from itself) */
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
    /* A DRIVER IN HIS SEAT (v35.0): his sitting take turns his chest a sixth of a circle aside and holds one shoulder back; a man driving sits square to the road, and reaches for the wheel from his shoulder blades. Laid on the take each frame, before his look and his arms: the chest turned square to the car (`turn`, how much of it: a little of the take's own
       sway stays), each collar bone laid forward (`fwd`, radians from straight aside: some six centimetres at the shoulder). ABSOLUTE and undone before the mixer runs again, as the arms are; no wrist and no hand touched */
    const DRIVE5 = { back: 0.18, up: 0.056, out: 0.338, turn: 0.9, fwd: 0.6 };
    function driveSit(P) {
      const D = P.drive, A = P.arms; if (!A || !A.Left || !A.Right) return;
      if (!D.b) { const f = (re) => { let o = null; P.group.traverse(b => { if (!o && b.isBone && re.test(b.name)) o = b; }); return o; }; D.b = [f(/Spine1(_\d+)?$/), f(/LeftShoulder(_\d+)?$/), f(/RightShoulder(_\d+)?$/)]; D.q = D.b.map(() => new THREE.Quaternion()); if (D.b.some(b => !b)) { console.warn('e4c1: a driver without his chest or his collar bones', P.o); P.drive = null; return; } }
      D.b.forEach((b, i) => D.q[i].copy(b.quaternion)); D.on = true;
      const turn = (b, ax, a) => { b.updateWorldMatrix(true, false); b.getWorldQuaternion(_iqa); b.parent.getWorldQuaternion(_iqb); b.quaternion.copy(_iqb.invert().multiply(_iqp.setFromAxisAngle(ax, a).multiply(_iqa))); };
      P.spine.getWorldQuaternion(_iqp); _iu.set(0, 1, 0).applyQuaternion(_iqp); _iv.set(1, 0, 0).applyQuaternion(_iqp); _ig.set(0, 0, 1).applyQuaternion(_iqp);      // (his chest's up, his left, his front)
      for (const [b, a, k] of [[D.b[1], A.Left, 1], [D.b[2], A.Right, -1]]) { a.up.getWorldPosition(_ia); b.getWorldPosition(_ib); _ia.sub(_ib); turn(b, _iu, k * (Math.atan2(_ia.dot(_ig), k * _ia.dot(_iv)) - DRIVE5.fwd)); }
      D.car.getWorldQuaternion(_iqp); _iu.set(0, 1, 0).applyQuaternion(_iqp); _iv.set(1, 0, 0).applyQuaternion(_iqp); _ig.set(0, 0, 1).applyQuaternion(_iqp);
      A.Left.up.getWorldPosition(_ia); A.Right.up.getWorldPosition(_ib); _ia.sub(_ib); turn(D.b[0], _iu, DRIVE5.turn * Math.atan(_ia.dot(_ig) / _ia.dot(_iv)));
    }
    function gripTick(P) {
      for (const sd in P.arms) {
        const a = P.arms[sd]; a.wUp.copy(a.up.quaternion); a.wFore.copy(a.fore.quaternion); a.wrote = true;
        const t = P.grip && P.grip[sd]; if (!t) continue;
        t.getWorldPosition(_ig);
        /* the elbow's side: down, out to his own side and a little back, in the body's frame (his left is +x in a Mixamo
           rig's own frame) */
        const pl = (P.o.grip.pole || [0.35, -0.6, -0.15]);
        a.up.getWorldPosition(_ib); P.group.getWorldQuaternion(_iqp);
        _ic.set(pl[0] * (sd === 'Left' ? 1 : -1), pl[1], pl[2]).applyQuaternion(_iqp).add(_ib);
        armTo(a, _ig, _ic);
      }
    }

    /* ---- THE FIRST MASTER (§3.5): on his cushion at the back of the receiving room, facing the client's mat. He rests
       cross-legged; he talks on his answering take ridden on the upper body; the pao (the blessing blown three times
       onto the crown) is his head bowed over the one in front of him (v24.5: his hands-to-mouth take, photographed,
       throws both arms up over his head and reads as a shout, so it is not used). He looks at the one in front of him
       (v5.03), and closes his eyes to chant (no look). */
    /* (v24.21) a wheel's two grips, at ten and two on its rim, as objects riding the vehicle — the wrists a few
       centimetres back from the rim toward the driver and a little down (a Mixamo hand bone is the wrist; the palm wraps
       the rim in front of it). PK_WHEEL is the Rivian's own wheel, found in its file: the rim's ring of vertices in
       front of the driver's seat, its top 12 cm further forward than its foot */
    const PK_WHEEL = { x: 0.385, y: 1.275, z: -0.66, r: 0.18, tilt: -0.37, at: -0.5 };      // (v35.0: `at`: how high on the rim, 1 its top: at eight and four, where a man's hands lie on a long road)
    function wheelGrip(parent, Wh) {
      const out = {};
      for (const [sd, sx] of [['Left', -1], ['Right', 1]]) {
        const o3 = new THREE.Object3D(), ux = sx * Wh.r * (Wh.at != null ? Math.sqrt(1 - Wh.at * Wh.at) : 0.87), uy = Wh.r * (Wh.at != null ? Wh.at : 0.5);
        o3.position.set(Wh.x + ux + sx * 0.02, Wh.y + uy * Math.cos(Wh.tilt) - 0.025, Wh.z + uy * Math.sin(Wh.tilt) + 0.06);
        o3.userData.rider = true; parent.add(o3); out[sd] = o3;
      }
      return out;
    }
    const CUSH_TOP = RMC.PLAT.top + 0.0925;               // the red cushion's top on the platform (buildRoom)
    const cast = {};
    /* ---- THE LAGGING SHADOW (§7.4): his own silhouette, flattened onto the back wall by the two candles on the table —
       one shadow a candle — and posed by what HE did 0.7 s ago (every bone's local turn written into a short history
       each frame, the shadow reading it back late). Unlit, dark, see-through; drawn exactly once a pixel however its
       body overlaps itself (each fragment's depth is the wall plane's, worked out from the pixel alone, so a second
       layer at the same pixel always fails the depth test), and gone in a lightning flash. */
    const SHADOW_LAG = 0.7, WALL_Z = RM.z0 + 0.04;
    const shadow = { list: [], hist: [], bones: null, srcBones: null, k: 0, lag: SHADOW_LAG };
    const _vp = new THREE.Vector4(), _nv = new THREE.Vector3(), _p0 = new THREE.Vector3(), _nm = new THREE.Matrix3();
    function shadowMat(light, wz) {
      const U = { uLight: { value: light.clone() }, uWallZ: { value: wz }, uProjK: { value: new THREE.Vector4() }, uProjZ: { value: new THREE.Vector2() },
                  uPlane: { value: new THREE.Vector4() }, uVP: { value: new THREE.Vector4(0, 0, 1, 1) } };
      /* LESS, never three's default LESS-OR-EQUAL: a second layer of the same body at the same pixel has the same depth and
         must fail (CP7: at LEQUAL every fold of his legs added another layer, and they drew as black scribbles) */
      const m = new THREE.MeshBasicMaterial({ color: 0x140a04, transparent: true, opacity: 0, depthWrite: true, depthFunc: THREE.LessDepth, fog: false });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, U);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uLight;\nuniform float uWallZ;')
          .replace('#include <project_vertex>', [
            'vec4 wpS = modelMatrix * vec4(transformed, 1.0);',
            'float dzS = min(wpS.z - uLight.z, -0.45);',           // (a knee within a hand of the flame would stretch the whole wall)
            'vec3 pS = uLight + (wpS.xyz - uLight) * ((uWallZ - uLight.z) / dzS);',
            'pS.z = uWallZ;',
            'vec4 mvPosition = viewMatrix * vec4(pS, 1.0);',
            'gl_Position = projectionMatrix * mvPosition;'].join('\n'));
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uProjK; uniform vec2 uProjZ; uniform vec4 uPlane; uniform vec4 uVP;')
          .replace(/}\s*$/, [
            '  vec2 nd = (gl_FragCoord.xy - uVP.xy) / uVP.zw * 2.0 - 1.0;',
            '  vec3 rv = vec3((nd.x + uProjK.z) / uProjK.x, (nd.y + uProjK.w) / uProjK.y, -1.0);',
            '  float sd = uPlane.w / dot(uPlane.xyz, rv);',
            '  gl_FragDepth = clamp(0.5 * (-uProjZ.x + uProjZ.y / sd) + 0.5, 0.0, 1.0);',
            '}'].join('\n'));
      };
      m.userData.U = U;
      mats.push(m);
      return m;
    }
    /* the wall plane, in the lens's view space, and the projection's numbers — set on the frame it is drawn */
    function shadowUniforms(U, renderer, cam) {
      renderer.getCurrentViewport(_vp); U.uVP.value.copy(_vp);
      const e = cam.projectionMatrix.elements; U.uProjK.value.set(e[0], e[5], e[8], e[9]); U.uProjZ.value.set(e[10], e[14]);
      _nm.getNormalMatrix(cam.matrixWorldInverse); _nv.set(0, 0, 1).applyMatrix3(_nm).normalize();
      _p0.set(RX, 1, U.uWallZ.value).applyMatrix4(cam.matrixWorldInverse);
      U.uPlane.value.set(_nv.x, _nv.y, _nv.z, _nv.dot(_p0));
    }

    function buildCast() {
      const SL = CMP.SALA, BENCH = 0.445;                 // a sala bench's top above its floor
      /* the room: the master; Pong cross-legged on the second mat, turned to him; Pa Noi (the tray); her, by the curtained
         door, never looked at */
      cast.master = mkPerson('firstmaster', { parent: worldR, x: MASTER.x, z: MASTER.z, ry: 0, height: 1.68, sizeTake: 'Walking', walk: false,
        posture: 'sit', sit: 'Sit_Cross_Legged_on_Floor', talk: 'Sitting_Answering_Questions', seatH: CUSH_TOP, seatFloor: RMC.PLAT.top, look: 1, noMip: true,
        then: (P) => {
          /* the shadow's two silhouettes, in his own inner frame so a pose lands where his does */
          parseOnce('fmshadow').then((sg) => {
            if (!alive || !P.inner) return;
            const byName = new Map(); P.model.traverse(b => { if (b.isBone) byName.set(b.name, b); });
            room.candles.slice(0, 2).forEach((c, ci) => {
              const s2 = cloneSkinned(sg.scene);
              const L = new THREE.Vector3(c.x + RX, c.y + 0.03, c.z);
              const mat = shadowMat(L, WALL_Z + 0.002 * ci);      // the second a hair nearer, so where the two cross it darkens once more
              s2.traverse(m => { if (m.isMesh) { m.material = mat; m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; m.renderOrder = -1;
                m.onBeforeRender = (r, sc, cam) => shadowUniforms(mat.userData.U, r, cam); } });
              P.inner.add(s2);
              const bones = []; s2.traverse(b => { if (b.isBone) bones.push(b); });
              shadow.list.push({ root: s2, mat, bones });
            });
            shadow.srcBones = shadow.list[0].bones.map(b => byName.get(b.name) || null);
          }).catch(err => { console.warn('fmshadow failed to load', err); if (ctx.loadFail) ctx.loadFail('fmshadow', err); });
        } });
      /* (v24.5, Chad: "Are you telling me you dont see any problems with how pong head and neck turns?" — measured: sat
         square to the master, the client on his mat was 77° to his side, and every look at him was his chest turned 25°
         and his head 43.5° more on top, chin up, his hips still, held through whole lines: a man craning over his
         shoulder. He sits as an interpreter does, angled between the two he talks to — half way between the master and
         the client's eye — so a look at either is about 37°) */
      cast.pongR = mkPerson('e4pong', { parent: worldR, x: -0.95, z: -0.2, ry: (Math.atan2(0.95, -1.75) + Math.atan2(0.95, 0.2)) / 2, height: 1.7, sizeTake: 'Idle_4', walk: false,
        posture: 'sit', sit: 'Sit_Cross_Legged_on_Floor', talk: 'Sitting_Answering_Questions', talkHead: false, seatH: 0.012, seatFloor: 0.004, look: 0.8, noMip: true });
      cast.noiR = mkPerson('e4noi', { parent: worldR, x: 1.55, z: -1.0, ry: -2.2, height: 1.56, posture: 'stand', stand: 'Idle_4',
        talk: 'Talk_with_Hands_Open', hidden: true, noMip: true });
      /* (v24.15) the presence is Chad's old woman — a still scan (no rig), her head already bowed in it: stood on her spot
         by mkStill, dressed by herDress as the stand-in was */
      cast.her = mkStill('e4ghost', { parent: worldR, x: RMC.HER.door.x, z: RMC.HER.door.z, ry: -0.45, height: 1.5,
        noMip: true, noShadow: true, hidden: true, then: herDress });
      /* the yard: Pa Noi at the board; Pong, standing by his pickup at the gate (he leads him in to her, and on to the
         master's door). (v24.9, Chad's call: no queue — Khun Joy, Uncle Lim and Ta Sombat left the sala with it) */
      cast.noi = mkPerson('e4noi', { parent: worldC, x: CMP.BOARD.x + 0.62, z: CMP.BOARD.z + 0.42, ry: -0.46, height: 1.56, posture: 'stand', stand: 'Idle_4',
        talk: 'Talk_with_Hands_Open', look: 1, noMip: true, ground: groundAt });
      cast.pong = mkPerson('e4pong', { parent: worldC, x: 3.45, z: 11.6, ry: Math.PI, height: 1.7, sizeTake: 'Idle_4',
        posture: 'stand', stand: 'Idle_4', sit: 'Sit_Upright', talk: 'Talk_with_Right_Hand_Open', seatH: BENCH, seatFloor: 0, feet: true, look: 0.9, ground: groundAt, noMip: true });
      /* the pickup: Pong at the wheel (Thailand drives on the left: the driver sits on the right, +x, facing −z), riding
         the pickup's own frame — hidden until a film sits in the cabin */
      /* (v24.18) in the model's driver's seat: its pan lowest at y 0.81, 0.17 m ahead of the cab's middle, on the wheel's
         line x 0.385 (measured off the file along the seat's centre line) */
      /* (v24.21) he rides the PICKUP, not the cabin's root: the root is shown only for the shots from inside, so every shot
         of the moving pickup from outside had an empty driver's seat (Chad: "the intro scene also has no driver in the
         moving truck"). Shown whenever a film drives the pickup or sits in its cab (driverSync), hidden while it is parked
         for play — when the yard's own Pong is the one walking about */
      cast.pongCab = mkPerson('e4pong', { parent: yard.pickup, x: CAB_SEAT.x, z: CAB_SEAT.z, y: 0, ry: Math.PI, height: 1.7, sizeTake: 'Idle_4', walk: false,
        posture: 'sit', sit: 'Sit_Upright', talk: 'Talk_with_Right_Hand_Open', seatH: CAB_SEAT.top, noShadow: true, noMip: true, hidden: true,
        /* his eyes on the road: a point three metres ahead of the windscreen, riding the pickup (the chair take's upright
           stretch still lifts his chin; the absolute look holds his face level on the road) */
        grip: { pole: [0.35, -0.6, -0.15] },
        then: (P) => { const ahead = new THREE.Object3D(); ahead.position.set(CAB_SEAT.x, 1.6, -3.2); ahead.userData.rider = true; yard.pickup.add(ahead); P.lookAt = ahead; P.lookHome = ahead;
          /* (v35.0: his seat's back leans fourteen degrees and he sat upright a hand's length inside it, from where the rim lay beyond his arms' reach. Laid back with it and brought forward out of it, his hips at the height they had; what is left between his shoulders and the wheel is DRIVE5's) */
          P.group.rotation.x = DRIVE5.back; P.group.position.set(CAB_SEAT.x, DRIVE5.up, CAB_SEAT.z - DRIVE5.out); P.drive = { car: yard.pickup };
          P.grip = wheelGrip(yard.pickup, PK_WHEEL); driverSync(); } });
      cast.pongCab.group.userData.rider = true;
      /* (v24.21) THE TAXI UNCLE at the wheel (Chad, 30 Oct: "The taxi scene has no driver in front"): front right, as
         Singapore drives, on the taxi's own seat, his hands on the wheel, his eyes on the road. A PLACEHOLDER until Chad's
         model (docs/E4-MODELS.md, declared in `reuse`): chapter 3's amulet-shop owner, an older Chinese man, on his own
         upright seated take ('mixamo.com', the stretch of his chair sit that never folds — masters/v22.0/owners) */
      /* (placed by measuring his bones on the seat: the group 0.08 m ahead of the seat's centre puts his hips 0.12 m in
         front of its backrest, a seat height of 0.50 his crown 0.1 m under the roof, and the wheel 0.45 m from his
         shoulders) */
      cast.uncle = mkPerson('owner', { parent: worldT, x: TWHEEL.x, z: TSEAT.z - 0.08, y: 0, ry: Math.PI, height: 1.66, sizeTake: 'Idle_9', walk: false,
        /* (no seatFloor, as Pong in the cab — by measure: held on the taxi's floor, his chair take's soles lifted him
           0.29 m off the seat, hips at 0.96 and his shoulders over the seat's back; his feet go under the floor, where
           nothing in the car can see them) */
        posture: 'sit', sit: 'mixamo.com', seatH: 0.5, noShadow: true, noMip: true,
        grip: { pole: [0.35, -0.6, -0.15] },
        then: (P) => { const ahead = new THREE.Object3D(); ahead.position.set(TWHEEL.x, 1.3, -4.0); worldT.add(ahead); P.lookAt = ahead; P.lookHome = ahead;
          P.grip = wheelGrip(worldT, TWHEEL); } });
      /* (v24.37) THE MALL'S PEOPLE (Chad: "Why not show real people walking past the shop etc."): a woman passing as his
         shutter goes up, and she and a man crossing his look out from behind the counter while nothing sells, the man
         passing again as he opens it in the coda; the goldsmith's man across the corridor at his counter. Each a real model
         the game already has (declared in `reuse`), on its own walk, shown only while a shot holds them (mallPass). Not
         episode 2's recruits (Chad, of the first build's young man in his admin tee: "I dont want the admin green tshirt
         guy, he is overused" — he was barefoot, too), nor the customer or the towkay (photographed: one shirtless and
         barefoot, the other in a white suit that in this episode reads as a teacher's) */
      cast.mallA = mkPerson('sitwoman', { parent: worldS, x: 3.4, z: 4.15, ry: -Math.PI / 2, height: 1.56, anims: 'wifewalk', sizeTake: 'Walking', posture: 'stand', stand: 'Walking', look: 0, noShadow: true, hidden: true });
      cast.mallB = mkPerson('sitangry', { parent: worldS, x: 4.0, z: 6.9, ry: -Math.PI / 2, height: 1.7, anims: 'fatherwalk', sizeTake: 'Walking', posture: 'stand', stand: 'Walking', look: 0, noShadow: true, hidden: true });
      cast.goldman = mkPerson('staffman', { parent: worldS, x: -3.2, z: 9.95, ry: Math.PI, height: 1.66, sizeTake: 'Idle_9', posture: 'stand', stand: 'Idle_9', walk: false, look: 0, noShadow: true });
    }
    /* her look: the colour drained to the grey of an old photograph, faded by DITHERED alpha (alphaHash — the opaque
       pass, never the transparent one: v12.4) */
    function herDress(P) {
      P.model.traverse(m => {
        if (!m.isMesh) return;
        const mm = m.material = m.material.clone(); mats.push(mm);
        mm.alphaHash = true; mm.opacity = 0;
        mm.onBeforeCompile = (sh) => {
          sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>',
            '#include <map_fragment>\n{ float lu = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lu) * vec3(0.92, 0.95, 1.0), 0.82) * 0.82; }');
        };
      });
      her.P = P;
    }
    /* SHE IS SEEN ONLY AT THE EDGE OF SIGHT (§7.3): her fade is keyed to where she is ON THE SCREEN, not to an angle —
       full in the frame's outer quarter, gone inside its middle 30 % — the only rule that holds on a phone's narrow
       crop and a desktop's wide frame alike. Turning to her takes her away. */
    const her = { P: null, on: false, k: 0, spot: 'door', mats: null };
    const HER_SPOT = () => {
      const S2 = RMC.HER; if (her.spot === 'door') return S2.door;
      return (camera.aspect < 1 ? S2.phoneStep : S2.deskStep);
    };
    /* (v24.5, L5-3d: a spot on the master's teak platform — the phone's step, behind his left shoulder — stands her ON it;
       at the floor's height her shins were in the dais) */
    const onPlat = (p) => p.x > RMC.PLAT.x0 && p.x < RMC.PLAT.x1 && p.z > RMC.PLAT.z0 && p.z < RMC.PLAT.z1;
    function herPlace(G, p) { G.position.x = p.x; G.position.z = p.z; G.position.y = onPlat(p) ? RMC.PLAT.top : 0; }
    const herCtl = {
      show(on) { her.on = !!on; },
      at(spot) { her.spot = spot; const p = HER_SPOT(); if (cast.her) herPlace(cast.her.group, p); }
    };
    /* where she IS: a little under her head. Her take stands her body 0.6 m off her group's spot (v24.4, #352, measured
       in ending C: hips and head at x 2.57–2.61 against the spot's 1.98), so a fade that looked at the spot looked at the
       curtain beside her — on a phone she stayed in full when he turned to her, and the ending's shot framed the curtain
       and left her outside the picture */
    function herPoint(v) {
      const P = her.P; if (!P) return null;
      if (P.head) { P.head.getWorldPosition(v); v.y -= 0.15; } else { P.group.getWorldPosition(v); v.y += 1.15; }
      return v;
    }
    function herFrame(now, wdt) {
      const P = her.P; if (!P) return;
      const inR = worldOf(yaw.position.x) === 'R';
      let want = 0;
      if (her.on && inR) {
        if (her.spot !== 'door') herPlace(P.group, HER_SPOT());
        herPoint(_hp);
        camera.updateMatrixWorld(); _hp.project(camera);
        if (_hp.z < 1 && Math.abs(_hp.y) < 1.2) { const ax = Math.abs(_hp.x); want = THREE.MathUtils.smoothstep(ax, 0.3, 0.55) * (ax < 1.25 ? 1 : 0); }
      }
      her.k += (want - her.k) * Math.min(1, wdt * (want > her.k ? 2.2 : 6.0));
      P.group.visible = her.k > 0.05;                // (CP8: under this the dither left a few stray specks where she had been)
      if (P.group.visible) P.model.traverse(m => { if (m.isMesh) m.material.opacity = her.k * 0.72; });   // never quite solid: the dither always shows
    }
    /* the shadow, each frame: his pose written into the history, the late pose read back into both silhouettes, and how
       dark they are — the candles lit, darker in the power cut, gone in a flash */
    const _sq = [];
    function shadowFrame(now) {
      if (!shadow.list.length || !shadow.srcBones || worldOf(yaw.position.x) !== 'R') return;
      const src = shadow.srcBones, nb = src.length;
      const rec = { t: now, q: new Float32Array(nb * 4), hp: new THREE.Vector3() };
      for (let i = 0; i < nb; i++) { const b = src[i]; if (!b) continue; rec.q[i * 4] = b.quaternion.x; rec.q[i * 4 + 1] = b.quaternion.y; rec.q[i * 4 + 2] = b.quaternion.z; rec.q[i * 4 + 3] = b.quaternion.w; }
      const hip = src.find(b => b && /Hips$/.test(b.name)); if (hip) rec.hp.copy(hip.position);
      shadow.hist.push(rec);
      while (shadow.hist.length > 2 && shadow.hist[1].t < now - shadow.lag - 0.2) shadow.hist.shift();
      const want = now - shadow.lag;
      let r = shadow.hist[0]; for (const h of shadow.hist) { if (h.t <= want) r = h; else break; }
      for (const S2 of shadow.list) {
        for (let i = 0; i < nb; i++) { const b = S2.bones[i]; if (!b || !src[i]) continue; b.quaternion.set(r.q[i * 4], r.q[i * 4 + 1], r.q[i * 4 + 2], r.q[i * 4 + 3]); if (/Hips$/.test(b.name)) b.position.copy(r.hp); }
        if (cast.master && cast.master.model) S2.root.position.copy(cast.master.model.position);
      }
      const fl = kit && kit.flashNow ? kit.flashNow() : 0;
      const k = room.candleK * (0.34 + 0.32 * (1 - room.tubeK)) * (1 - Math.min(1, fl * 1.6));
      for (const S2 of shadow.list) { S2.mat.opacity = k; S2.root.visible = k > 0.005; }
    }
    buildCast();
    if (room.wash) room.wash.renderOrder = -2;          // the candles' wash under the lagging shadow (renderOrder −1), never over it

    /* ================================================================ THE SOI DOG (v24.13 — Chad's model)
       "Animated Dog, Shiba Inu" by quander (Sketchfab, CC-BY-4.0; tools/prepdog.mjs): two takes, `lie` (lying with its head
       up) and `stand` (a standing idle, panting), on a rig whose face is rigged — the neck, the head and the jaw are what
       this chapter moves. §4.1's dog, where a dog would be: lying in the dirt at the front of the sala's left half, under
       its eave (out of everyone's way, dry when the rain comes, and where the film's last look through the gate falls). O7
       is its plan line, "a dog lifting its head": asleep, chin down, it lifts its head as the pickup stops. In play it
       watches him (its head turned to him within a neck's reach), barks at the arrival — its mouth opened by the bark's
       own loudness, measured off w4dog (DOG_BARK) — and dozes when nobody is near. It never goes near the room's door. In
       ending C it is on its feet under the eave as he runs out, and barks after him. Its pose is laid on after its mixer
       and taken off before the mixer runs again (v11.5); a film or an ending drives it from its own clock (dogScene), so a
       seek and a skip land on the same dog; play drives it from the yard. */
    const DOG = { x: -2.05, z: 0.3, ry: 0.35, head: 0.55 };   // its spot, its turn (toward the gate), its head's height standing (m)
    /* the bark's loudness, 0–1, every 0.05 s from the sound's start (w4dog: five barks in its first 1.6 s, then quiet) */
    const DOG_BARK = [0, 0, 0, 0, 0.94, 1, 0.77, 0.08, 0, 0, 0.54, 0.73, 0.9, 0.33, 0, 0, 0, 0, 0, 0.45, 0.93, 0.56, 0, 0,
                      0.64, 0.82, 0.76, 0.17, 0, 0.69, 0.91, 0.71, 0.26, 0, 0];
    const dog = { group: null, inner: null, model: null, mixer: null, lie: null, stand: null, ready: false, b: {}, wrote: [],
                  standW: 0, up: 0, lookW: 0, barkT0: 0, cue: null, cueAt: 0, lieY: 0, standY: 0, lastNear: -1e9, scale: 0 };
    const DOG_DOWN = [0.65, 0.2, -0.4];                     // asleep, chin on its paws: the neck's base bowed, its middle, the head lifted back level (rad; chosen of five by photograph)
    const dogBark = (u) => { if (!(u >= 0)) return 0; const i = u / 0.05, a = Math.floor(i); if (a >= DOG_BARK.length - 1) return 0; return DOG_BARK[a] + (DOG_BARK[a + 1] - DOG_BARK[a]) * (i - a); };
    /* a film or an ending says what the dog does this frame, from its own clock: { stand, up, look, bark (s into w4dog) } */
    function dogScene(o) { dog.cue = o; dog.cueAt = wallNow(); }
    const _dq1 = new THREE.Quaternion(), _dq2 = new THREE.Quaternion(), _dq3 = new THREE.Quaternion();
    const _dv1 = new THREE.Vector3(), _dv2 = new THREE.Vector3(), _dax = new THREE.Vector3();
    /* a bone turned by `ang` about a WORLD axis, from wherever its take has put it */
    function dogTurn(b, axis, ang) {
      if (!b || Math.abs(ang) < 1e-5) return;
      b.updateWorldMatrix(true, false); b.getWorldQuaternion(_dq1); b.parent.getWorldQuaternion(_dq2);
      _dq3.setFromAxisAngle(axis, ang);
      b.quaternion.copy(_dq2.invert().multiply(_dq3.multiply(_dq1)));
    }
    function buildDog() {
      const group = new THREE.Group(); group.position.set(DOG.x, groundAt(DOG.x, DOG.z), DOG.z); group.rotation.y = DOG.ry; worldC.add(group);
      dog.group = group;
      /* a dog is walked round, not through: a column round the lying body */
      solids.push(hidBox(0.5, 1.4, 0.75, DOG.x + 0.02, 0.7, DOG.z + 0.05, worldC));
      /* its shadow, painted (no light: v15.1) — under the eave a lying dog's contact shadow is most of what sets it down */
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.9), new THREE.MeshBasicMaterial({ map: tex(makeGlow(THREE, cnv)), color: 0x000000,
        transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      mats.push(sh.material);
      sh.rotation.x = -Math.PI / 2; sh.position.set(0, 0.006, 0.04); group.add(sh);
      parseOnce('e4dog').then(gltf => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(m => { if (m.isMesh) { m.castShadow = !LOW; m.receiveShadow = false; } });
        const BONES = [['neckB', /^neck_base_jnt/], ['neckM', /^neck_mid_jnt/], ['head', /^head_jnt/], ['jaw', /^jaw_jnt/], ['nose', /^nose_jnt/]];
        g.traverse(b => { if (b.isBone) for (const [k, re] of BONES) if (!dog.b[k] && re.test(b.name)) dog.b[k] = b; });
        const clip = (n) => gltf.animations.find(a => a.name === n);
        if (!clip('lie') || !clip('stand') || !dog.b.head) { console.warn('e4dog: its takes or bones are missing'); return; }
        const inner = new THREE.Group(); inner.add(g); group.add(inner);
        const mx = new THREE.AnimationMixer(g), lie = mx.clipAction(clip('lie')), stand = mx.clipAction(clip('stand'));
        lie.play(); stand.play();
        const pose = (w) => { lie.setEffectiveWeight(1 - w); stand.setEffectiveWeight(w); mx.update(0); group.updateMatrixWorld(true); };
        /* sized by its head's height standing and grounded on its posed skin, each take on its own (v3.8: bones and skin,
           never a box) */
        const low = () => { let lo = Infinity; g.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 4000));
          for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _dv1); _dv1.applyMatrix4(m.matrixWorld); group.worldToLocal(_dv1); if (_dv1.y < lo) lo = _dv1.y; } }); return lo; };
        pose(1);
        const lo1 = low(); dog.b.head.getWorldPosition(_dv1); group.worldToLocal(_dv1);
        const s = DOG.head / Math.max(1e-6, _dv1.y - lo1);
        inner.scale.setScalar(s);
        pose(1); dog.standY = -low() + 0.004;
        pose(0); dog.lieY = -low() + 0.004;
        /* culled by a sphere round both takes' posed skin, generous (v18.5) */
        const bb = new THREE.Box3();
        for (const w of [0, 1]) {
          inner.position.y = w ? dog.standY : dog.lieY; pose(w);
          g.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 3000));
            for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _dv1); _dv1.applyMatrix4(m.matrixWorld); bb.expandByPoint(_dv1); } });
        }
        if (!bb.isEmpty()) {
          const sph = bb.getBoundingSphere(new THREE.Sphere()); sph.radius *= 1.4;
          g.traverse(m => { if (!m.isSkinnedMesh) return; m.frustumCulled = true; const inv = m.matrixWorld.clone().invert(), k = m.matrixWorld.getMaxScaleOnAxis() || 1;
            m.boundingSphere = new THREE.Sphere(sph.center.clone().applyMatrix4(inv), sph.radius / k); });
        }
        inner.position.y = dog.lieY; pose(0);
        Object.assign(dog, { inner, model: g, mixer: mx, lie, stand, scale: s, ready: true });
        dog.wrote = ['neckB', 'neckM', 'head', 'jaw'].filter(k => dog.b[k]).map(k => ({ b: dog.b[k], q: new THREE.Quaternion() }));
        owned.push({ dispose: () => mx.stopAllAction() });
      }).catch(err => { console.warn('e4dog failed to load', err); if (ctx.loadFail) ctx.loadFail('e4dog', err); });
    }
    buildDog();
    /* the dog, each frame — in films as in play, while the lens is in the compound */
    function dogTick(now, wdt) {
      if (!dog.ready || worldOf(yaw.position.x) !== 'C') return;
      for (const w of dog.wrote) w.b.quaternion.copy(w.q);              // what its mixer last wrote, before it runs again (v11.5)
      const cue = dog.cue && now - dog.cueAt < 0.3 ? dog.cue : null;
      let bark = 0;
      if (cue) {
        dog.standW = cue.stand || 0; dog.up = cue.up == null ? 1 : cue.up; dog.lookW = cue.look == null ? dog.up : cue.look;
        bark = cue.bark == null ? 0 : dogBark(cue.bark);
      } else {
        const d = Math.hypot(yaw.position.x - DOG.x, yaw.position.z - DOG.z);
        if (getState() === 'play' && d < 9) dog.lastNear = now;
        const barking = dog.barkT0 > 0 && now - dog.barkT0 < 4, awake = barking || now - dog.lastNear < 14;
        dog.standW = ease(dog.standW, 0, 2.0, wdt);
        dog.up = ease(dog.up, awake ? 1 : 0, awake ? 2.2 : 0.7, wdt);
        dog.lookW = ease(dog.lookW, awake && d < 11 ? 1 : 0, 1.8, wdt);
        if (barking) bark = dogBark(now - dog.barkT0);
      }
      dog.lie.setEffectiveWeight(1 - dog.standW); dog.stand.setEffectiveWeight(dog.standW);
      dog.inner.position.y = dog.lieY + (dog.standY - dog.lieY) * dog.standW;
      dog.mixer.update(wdt);
      for (const w of dog.wrote) w.q.copy(w.b.quaternion);
      /* asleep, chin down: the neck and the head bowed about the dog's own side-to-side axis (its +x); a bark lifts it */
      dog.group.getWorldQuaternion(_dq1); _dax.set(1, 0, 0).applyQuaternion(_dq1);
      const down = (1 - dog.up) * (1 - dog.standW);
      const DW = (cue && cue.dw) || DOG_DOWN;
      dogTurn(dog.b.neckB, _dax, DW[0] * down); dogTurn(dog.b.neckM, _dax, DW[1] * down); dogTurn(dog.b.head, _dax, DW[2] * down - 0.10 * bark);
      /* its eyes on him: the head turned about the world's up toward the lens, within a neck's reach of its body */
      if (dog.lookW > 0.01 && dog.b.nose) {
        dog.b.head.updateWorldMatrix(true, true);
        dog.b.head.getWorldPosition(_dv1); dog.b.nose.getWorldPosition(_dv2);
        const face = Math.atan2(_dv2.x - _dv1.x, _dv2.z - _dv1.z);
        camera.getWorldPosition(_dv2);
        const want = DOG.ry + THREE.MathUtils.clamp(angTo(DOG.ry, Math.atan2(_dv2.x - _dv1.x, _dv2.z - _dv1.z)), -1.0, 1.0);
        const turn = angTo(face, want) * Math.min(1, dog.lookW);
        _dax.set(0, 1, 0);
        dogTurn(dog.b.neckB, _dax, turn * 0.3); dogTurn(dog.b.neckM, _dax, turn * 0.3); dogTurn(dog.b.head, _dax, turn * 0.4);
      }
      /* the bark: its jaw opened by the sound's own loudness */
      if (bark > 0.001 && dog.b.jaw) { dog.group.getWorldQuaternion(_dq1); _dax.set(1, 0, 0).applyQuaternion(_dq1); dogTurn(dog.b.jaw, _dax, 0.5 * bark); }
    }

    /* ------------------------------------------------- the compound, alive (CP5): the water's ripples and its sky, the
       lightning in it, the standing fan, the TV under the house */
    function yardFrame(now) {
      if (worldOf(yaw.position.x) !== 'C') { yard.last = 0; return; }
      const dt = yard.last ? Math.min(0.1, Math.max(0, now - yard.last)) : 0; yard.last = now;
      yardHour();
      const fl = kit && kit.flashNow ? kit.flashNow() : 0;
      for (const wm of yard.waterMats) {
        const U = wm.uniforms; U.uTime.value = now % 1000; U.uFlash.value = fl; U.uSkyK.value.copy(domeLive.tint);
        if (!U.uHas.value && domeLive.mat && domeLive.mat.map) { U.uSky.value = domeLive.mat.map; U.uHas.value = 1; }
      }
      if (yard.standFan) { const f = yard.standFan; f.blades.rotation.z += dt * 24; f.head.rotation.y = f.base + Math.sin(now * 0.45) * 0.7; }
      if (yard.tvMat) { const k = 0.55 + 0.25 * Math.sin(now * 3.1) * Math.sin(now * 1.7) + (Math.sin(now * 13) > 0.92 ? 0.3 : 0); yard.tvMat.color.setRGB(0.35 * k, 0.45 * k, 0.6 * k); }
      /* (v24.9) the door waits for Pong at the steps; if his walk has not ended 20 s after the order (a walk that never
         ticks), he is put there and the door opens — a safety net, never the normal path (he arrives in about 7 s) */
      /* (v24.24, L3-5: on the chapter clock — a tab hidden through his walk counted as twenty seconds of it) */
      if (phase === 'called' && !play.pongAtDoor && play.calledAt && dayClock.t - play.calledAt > 20) {
        const P = cast.pong;
        if (P && P.walk) personPut(P, PONG_DOOR.x, PONG_DOOR.z, PONG_DOOR.ry);
        pongAtSteps();
      }
    }
    /* the ground's height where the compound is not flat: the sala's floor and its two steps (v16.4's seam) */
    function groundAt(x, z) {
      if (x > 125 || x < -125) return 0;
      const SL = CMP.SALA;
      if (x > SL.x0 && x < SL.x1 && z > SL.z0 && z < SL.z1) return SL.floor;
      if (x > -1.1 && x < 1.1 && z >= SL.z1 && z < SL.z1 + 0.3) return 0.22;
      if (x > -1.1 && x < 1.1 && z >= SL.z1 + 0.3 && z < SL.z1 + 0.6) return 0.11;
      /* the receiving room's three steps and its floor (the cast walk up them and in; the player is kept off by the
         steps' own blocker and the room's walls, and goes in by the door's press) */
      const RX0 = CMP.ROOMX;
      if (x > 7.15 && x < 8.65 && z >= RX0.z1 && z < RX0.z1 + 0.9) return z < RX0.z1 + 0.3 ? RX0.base : z < RX0.z1 + 0.6 ? RX0.base * 2 / 3 : RX0.base / 3;
      if (x > RX0.x0 && x < RX0.x1 && z > RX0.z0 && z < RX0.z1) return RX0.base;
      return 0;
    }

    /* ------------------------------------------------- the room, alive (CP4) — it runs in the films as well as in play
       (updateNotes calls it before its play-only gate), and only while the lens is in World R */
    const _rv = new THREE.Vector3(), _rv2 = new THREE.Vector3();
    const roomCtl = {
      /* the tube: on, or dying — a tick, a buzz, three stutters, out (§4.5's lead-in) */
      tube(on, die) { room.tubeTo = on ? 1 : 0; room.tubeDie = !on && die ? wallNow() : 0; if (on) room.tubeDie = 0; },
      candles(on, secs = 0.8) { room.candleTo = on ? 1 : 0; room.candleSecs = Math.max(0.01, secs); },
      rain(k, secs = 2) { room.rainFrom = room.rainK; room.rainTo = Math.max(0, Math.min(1, k)); room.rainT0 = wallNow(); room.rainSecs = Math.max(0.01, secs); },
      breathe() { room.breathT = wallNow(); },
      gust() { room.gustT = wallNow(); },                      // (v24.5, L1-2: the curtain in the doorway, stirred)
      cup(i) { room.cupAt = i ? 1 : 0; const c = RMC.CUP[room.cupAt]; room.cup.position.set(c.x, RMC.LOWT.top, c.z); if (room.cupRing) room.cupRing.visible = !!room.cupAt; },
      /* the cloth lies differently (flash 3): turned half a fold and slid off the bowl's centre, so the brass rim shows
         on one side and the hem hangs lower on the other */
      clothShift(on) {
        /* (v24.39) the ghost jar lies turned the same way (its cloth's hanging corners where they were not); the state is
           kept, so a jar that lands after a resume into the storm's end lies as the room says */
        room.clothShifted = !!on;
        if (room.jar) { room.jar.rotation.y = on ? 0.45 : 0; room.jar.position.x = RMC.BOWL.x + (on ? 0.028 : 0); room.jar.position.z = RMC.BOWL.z + (on ? -0.012 : 0); }
        if (!room.cloth) return; room.cloth.rotation.y = on ? 0.45 : 0; room.cloth.position.x = RMC.BOWL.x + (on ? 0.028 : 0); room.cloth.position.z = RMC.BOWL.z + (on ? -0.012 : 0); },
      clock(run) { room.clockRun = !!run; },
      smoke(which, on) { const sp = room.smoke[which === 'altar' ? 0 : 1]; if (sp) sp.on = !!on; },
      /* the table's smoke turned to the bowl (the sign), or straight up with the fan's air (the storm has passed) */
      smokeStraight(on) { if (room.smoke[1]) room.smoke[1].on = !on; if (room.smoke[2]) room.smoke[2].on = !!on; },
      fan(on) { room.fanOn = !!on; }
    };
    room.smoke.forEach(sp => { sp.on = true; });
    if (room.smoke[2]) room.smoke[2].on = false;
    room.candleK = 0; room.candleTo = 0; room.candleSecs = 0.8; room.rainFrom = 0; room.rainT0 = 0; room.rainSecs = 1; room.fanSpeed = 1;
    /* (v24.31) THE RATTLE'S SIZE (Chad: "i think the movements move too much, you can lessen it a little"): each term at 0.6
       of v24.24's — a slide of 2.4 mm, a hop of 1.5, a tip of 0.03 rad and a twist of 0.024 at full tremor, times the
       thing's own amp. Measured at v24.30 under the storm's full tremor (tools/probes/shake.mjs), the vases' rims travelled
       17 mm and tipped 4.5 degrees, the glasses 5, the cup 6. */
    const RATTLE = { slide: 0.0024, hop: 0.0015, tilt: 0.03, twist: 0.024 };
    const _shE = new THREE.Euler(), _shQ = new THREE.Quaternion(), _shP = new THREE.Vector3(), _shM = new THREE.Matrix4();
    /* one rattle at wall time `now`, size `a`, phase `ph`: its slide and hop into `pos` (an offset from where it rests), its
       tip and twist into _shE; a thing standing on its foot (`base`, the foot's radius) is lifted by that radius times its
       tip, so its low edge stays on the shelf instead of sinking into it */
    function rattle(now, a, ph, base, pos) {
      const rx = a * RATTLE.tilt * Math.sin(now * 29 + ph), ry = a * RATTLE.twist * Math.sin(now * 23 + ph * 2), rz = a * RATTLE.tilt * Math.sin(now * 31 + ph * 1.7);
      _shE.set(rx, ry, rz);
      return pos.set(a * RATTLE.slide * Math.sin(now * 41 + ph) * Math.sin(now * 7 + ph),
                     a * RATTLE.hop * Math.abs(Math.sin(now * 37 + ph * 1.3)) + base * Math.hypot(rx, rz),
                     a * RATTLE.slide * Math.sin(now * 43 + ph * 0.7) * Math.sin(now * 5 + ph));
    }
    function roomFrame(now) {
      if (worldOf(yaw.position.x) !== 'R') { room.last = 0; return; }
      stockLod();                                                       // (v24.36) the cabinets' pieces, near or far
      const dt = room.last ? Math.min(0.1, Math.max(0, now - room.last)) : 0; room.last = now;
      const fl = kit && kit.flashNow ? kit.flashNow() : 0;
      /* (v24.24, Chad: "Why not make things move or vibrate or shake as he chants or in the cutscenes. Right now those
         things dont really move much") THE ROOM UNDER THE CHANT: while it goes on — the work, the storm and its film — the
         offerings on the altar, the cabinets' glass and the cup on the table rattle in bursts with its phrases, the yant
         cloths swing out from the wall, the ribbons and the curtain stir with no fan to move them, and the flames lean and
         gutter. Each a function of the wall clock and its own phase, laid on its place and taken off again (nothing
         drifts); it eases in with the chant and is gone the moment the chant stops (stormEnd and reset zero chantNext) */
      if (play.slateAt > 0) {                     // (v24.24, L6-5: his chalk going on — slateBegin)
        const k = Math.min(1, (now - play.slateAt) / 1.6);
        slateWrite(true, k);
        if (k >= 1) { play.slateAt = 0; if (cast.master) cast.master.bow = 0; }
      }
      const chanting = play.chantNext > 0 && (phase === 'work' || phase === 'storm');
      room.tremor += ((chanting ? (phase === 'storm' ? 1 : 0.75) : 0) - room.tremor) * Math.min(1, dt * (chanting ? 0.9 : 3));
      const tr = room.tremor < 1e-3 ? 0 : room.tremor;
      const burst = tr * (0.3 + 0.7 * Math.pow(Math.max(0, Math.sin(now * 1.73) * Math.sin(now * 0.61 + 1.1)), 0.6));
      if (tr > 0 || room.shook) {
        room.shook = tr > 0;
        for (const s2 of room.shakers) {
          const a = burst * s2.amp;
          if (s2.inst) {                                  // (v24.31) an instanced group: each one about its own origin
            for (let i = 0; i < s2.inst.length; i++) {
              const I = s2.inst[i]; rattle(now, a, I.ph, s2.base, _shP).add(I.p);
              _shQ.setFromEuler(_shE).multiply(I.q); s2.o.setMatrixAt(i, _shM.compose(_shP, _shQ, I.sc));
            }
            s2.o.instanceMatrix.needsUpdate = true;
            continue;
          }
          rattle(now, a, s2.ph, s2.base, _shP);
          s2.o.position.copy(s2.p).add(_shP);
          s2.o.rotation.set(s2.r.x + _shE.x, s2.r.y + _shE.y, s2.r.z + _shE.z);
        }
        for (const h of room.hangs) {
          /* (v24.31) at half v24.24's swing (12 degrees out from the wall with no air to move them); a garland at 0.35 of
             that, and never sideways — it hangs from both ends */
          const k = h.amp == null ? 1 : h.amp;
          h.g.rotation.x = -k * (tr * (0.025 + 0.065 * (0.5 + 0.5 * Math.sin(now * 1.9 + h.ph))) + burst * 0.015 * Math.abs(Math.sin(now * 17 + h.ph)));   // out from the wall, never into it
          h.g.rotation.z = h.sway === false ? 0 : k * tr * 0.025 * Math.sin(now * 1.3 + h.ph);
        }
        /* the cup on the table rattles where it stands (its own z is ending C's, never touched here) — (v24.31) at 0.6 of
           v24.24's, its twist at a quarter (it turned six degrees each way four times a second), lifted on its foot as it
           tips */
        if (room.cup) {
          const c = RMC.CUP[room.cupAt], a = burst * 1.3, rx = a * 0.024 * Math.sin(now * 33);
          room.cup.position.set(c.x + a * 0.0018 * Math.sin(now * 47) * Math.sin(now * 9), RMC.LOWT.top + a * 0.0012 * Math.abs(Math.sin(now * 39)) + room.cupFoot * Math.abs(rx), c.z + a * 0.0018 * Math.sin(now * 53 + 1));
          room.cup.rotation.x = rx; room.cup.rotation.y = a * 0.02 * Math.sin(now * 27);
        }
      }
      /* the tube */
      let tk = room.tubeTo;
      if (room.tubeDie) {
        const e = now - room.tubeDie;
        tk = e > 1.7 ? 0 : (e < 0.12 || (e > 0.3 && e < 0.42) || (e > 0.66 && e < 0.74) || (e > 1.02 && e < 1.06)) ? 0.15 : e > 1.3 ? 0.45 * (1 - (e - 1.3) / 0.4) : 1;
      }
      room.tubeK = tk;
      if (room.tubeMat) room.tubeMat.color.setRGB(0.12 + 0.8 * tk, 0.13 + 0.87 * tk, 0.13 + 0.83 * tk);
      if (room.tubeHalo) room.tubeHalo.material.opacity = 0.42 * tk;
      if (room.tubeCeil) room.tubeCeil.material.opacity = 0.3 * tk;
      /* the wall fan runs on the same power: it spins down when the tube dies */
      const want = room.fanOn && tk > 0.3 ? 1 : room.fanOn && room.tubeTo > 0 ? 1 : 0;
      room.fanSpeed += (want - room.fanSpeed) * Math.min(1, dt * (want ? 2.5 : 0.6));
      const fs = room.fanSpeed;
      if (room.fanBlades) { room.fanBlades.rotation.z += dt * 26 * fs; room.fanBlur.material.opacity = 0.2 * fs; }
      const t = now;
      if (room.fanRibbon) {
        const g = room.fanRibbon.m.geometry, P = g.attributes.position, b = room.fanRibbon.base;
        for (let i = 0; i < P.count; i++) {
          const z = b[i * 3 + 2], s = Math.max(0, z) / 0.26;
          P.setXYZ(i, b[i * 3] + fs * 0.02 * s * Math.sin(t * 17 + s * 9), b[i * 3 + 1] - (1 - fs) * 0.26 * s + fs * 0.016 * s * Math.sin(t * 13 + s * 7), z * (fs * 0.92 + (1 - fs) * 0.15));
        }
        P.needsUpdate = true;
      }
      /* the altar's ribbons: hung straight when the fan is still, taken right (+x) when it runs */
      for (const rb of room.ribbons) {
        const P = rb.m.geometry.attributes.position, b = rb.base;
        for (let i = 0; i < P.count; i++) {
          const y = b[i * 3 + 1], s = -y / 0.3;
          P.setXYZ(i, b[i * 3] + fs * (0.07 * s * s + 0.018 * s * Math.sin(t * 9 + rb.ph + s * 8)) + tr * 0.045 * s * Math.sin(t * 5.3 + rb.ph + s * 3),
                   y + fs * 0.025 * s * s, b[i * 3 + 2] + fs * 0.012 * s * Math.sin(t * 7 + rb.ph) + tr * 0.03 * s * Math.sin(t * 4.1 + rb.ph * 1.3));   // (v24.24: and under the chant)
        }
        P.needsUpdate = true;
      }
      /* the curtain stirs in the same air — and (v24.5, L1-2) billows into the room in a draught, 2.6 s, when it is sent */
      if (room.curtain) {
        const P = room.curtain.geometry.attributes.position, b = room.curtainBase, hh = (RMC.CURT.h - 0.06) / 2;
        const gu = room.gustT ? wallNow() - room.gustT : 99, gk = gu < 2.6 ? Math.sin(Math.PI * gu / 2.6) : 0;
        for (let i = 0; i < P.count; i++) { const lo = (hh - b[i * 3 + 1]) / (2 * hh);
          P.setZ(i, b[i * 3 + 2] + fs * 0.018 * lo * Math.sin(t * 2.1 + b[i * 3] * 9) + gk * 0.12 * lo * (0.7 + 0.3 * Math.sin(t * 3.3 + b[i * 3] * 6))
                    + tr * 0.06 * lo * (0.5 + 0.5 * Math.sin(t * 1.4 + b[i * 3] * 5)) * (0.6 + 0.4 * Math.sin(t * 2.7)) ); }   // (v24.24: it stirs under the chant)
        P.needsUpdate = true;
      }
      /* the candles: lit by the master (CP8), flames leaned by the fan in screen space, glows stronger when the tube is out */
      room.candleK += (room.candleTo - room.candleK) * Math.min(1, dt / room.candleSecs * 3);
      const ck = room.candleK, dark = 1 - tk;
      camera.updateMatrixWorld();
      for (const c of room.candles) {
        const fk = ck * (0.86 + 0.14 * Math.sin(t * 23 + c.ph) * Math.sin(t * 7.3 + c.ph * 2)) * (1 - 0.4 * burst * Math.max(0, Math.sin(t * 13 + c.ph * 3)));   // (v24.24: guttering under the chant)
        c.fl.material.opacity = fk; c.gl.material.opacity = ck * (0.22 + 0.5 * dark) * (0.9 + 0.1 * Math.sin(t * 11 + c.ph));
        c.gl.scale.setScalar(0.26 + 0.24 * dark);
        c.fl.scale.set(0.022 + 0.004 * Math.sin(t * 17 + c.ph), (0.048 + 0.008 * Math.sin(t * 13 + c.ph)) * (1 + 0.35 * burst * Math.abs(Math.sin(t * 9 + c.ph))), 1);
        const lean = fs * (0.32 + 0.14 * Math.sin(t * 6 + c.ph)) + 0.04 * Math.sin(t * 19 + c.ph) + tr * 0.55 * Math.sin(t * 2.3 + c.ph) * (0.5 + 0.5 * Math.sin(t * 11 + c.ph));
        _rv.set(c.x + RX, c.y, c.z).project(camera); _rv2.set(c.x + RX + lean * 0.05, c.y + 0.05, c.z).project(camera);
        const ax = (_rv2.x - _rv.x) * innerWidth, ay = (_rv2.y - _rv.y) * innerHeight;
        c.fl.material.rotation = -Math.atan2(ax, ay);
      }
      for (const pl of room.pools) pl.material.opacity = ck * (0.12 + 0.35 * dark);
      /* (v35.0, 2 Jan 2027) THE MODELLED ROOM'S TWO LIGHTS, as his own go: the tube's follows the chapter's own sky light, in its colour and its strength (the room, the power cut, the lightning, the hush: look.js), and flickers and dies with the tube; the candles' burns with the candles, and alone when the tube is out */
      room.now9 = { tk, ck, dark, fl, t };      // (read by the room's own hour, once his lamps stand for this picture: world_room.js, U.follow)
      if (room.wash) room.wash.material.opacity = ck * (0.05 + 0.4 * dark) + fl * 0.0;
      /* the clock (the pendulum stops at flash 3, §4.5) */
      if (room.clockRun) room.clockT += dt;
      if (room.pendulum) room.pendulum.rotation.z = room.clockRun ? 0.16 * Math.sin(room.clockT * Math.PI * 2 / 1.5) : room.pendulum.rotation.z * Math.max(0, 1 - dt * 3);
      if (room.hands) { const m = 40 + room.clockT / 60; room.hands.mh.rotation.z = -(m / 60) * Math.PI * 2; room.hands.hh.rotation.z = -((4 + m / 60) / 12) * Math.PI * 2; }
      /* the cloth's one breath: up over 0.9 s, down over 1.4 s — (v24.39) the ghost jar's cloth dome once it has landed,
         the bowl's cloth (the fallback) otherwise */
      if (room.breathT > 0 && room.jarB) {
        const e = now - room.breathT, k = e < 0.9 ? Math.sin(e / 0.9 * Math.PI / 2) : e < 2.3 ? Math.cos((e - 0.9) / 1.4 * Math.PI / 2) : 0;
        const J = room.jarB, P = J.attr;
        for (let n = 0; n < J.idx.length; n++) { const i = J.idx[n]; P.setY(i, J.base[i] + (e >= 2.3 ? 0 : k * J.lift * J.w[n])); }
        P.needsUpdate = true;
        if (e >= 2.3) room.breathT = -1;
      } else if (room.breathT > 0 && room.cloth) {
        const e = now - room.breathT, k = e < 0.9 ? Math.sin(e / 0.9 * Math.PI / 2) : e < 2.3 ? Math.cos((e - 0.9) / 1.4 * Math.PI / 2) : 0;
        const P = room.cloth.geometry.attributes.position, b = room.clothBase, w = room.clothW;
        for (let i = 0; i < P.count; i++) P.setY(i, b[i * 3 + 1] + k * (0.022 * w[i] + (w[i] === 0 ? 0.004 * Math.max(0, 1 - (Math.hypot(b[i * 3], b[i * 3 + 2]) - 0.118) / 0.06) : 0)));
        P.needsUpdate = true;
        if (e >= 2.3) { room.breathT = -1; P.array.set(b); P.needsUpdate = true; }
        room.cloth.geometry.computeVertexNormals();
      }
      /* the smoke: puffs along their paths, growing and thinning */
      const pxScale = Math.min(devicePixelRatio || 1, LOW ? 1.6 : 2) * innerHeight / (2 * Math.tan(camera.fov * Math.PI / 360));
      for (const sp of room.smoke) {
        const P = sp.g.attributes.position, A = sp.g.attributes.aA, Sz = sp.g.attributes.aS, Ro = sp.g.attributes.aR;
        sp.mat.uniforms.uScale.value = pxScale;
        sp.list.forEach((p, i) => {
          if (!sp.on) { A.setX(i, 0); return; }
          const u = ((t / sp.secs) + p.ph) % 1;
          sp.curve.getPointAt(u, _rv);
          P.setXYZ(i, _rv.x + 0.008 * Math.sin(t * 1.7 + p.ph * 20) * u, _rv.y, _rv.z);
          Sz.setX(i, 0.025 + u * 0.1);
          A.setX(i, sp.op * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 0.9) * (1 - u * 0.5));
          Ro.setX(i, p.rot + t * 0.2 * (p.ph - 0.5));
        });
        P.needsUpdate = A.needsUpdate = Sz.needsUpdate = Ro.needsUpdate = true;
      }
      /* the storm outside: the rain on its scroll, the painted sky lit by the lightning, its light on the floor */
      if (room.rainT0) { const u = Math.min(1, (now - room.rainT0) / room.rainSecs); room.rainK = room.rainFrom + (room.rainTo - room.rainFrom) * u * u * (3 - 2 * u); }
      for (const rn of room.rains) { rn.material.opacity = room.rainK * 0.55; if (rn.material.map) rn.material.map.offset.y += dt * (1.6 + 1.4 * room.rainK); }
      const vb = 0.27 + 1.9 * fl;
      for (const v of room.views) v.material.color.setRGB(vb, vb, vb * 1.08);
      for (const bd of room.floorBands) bd.material.opacity = Math.min(0.7, fl * 0.55);
      /* the leak over the bucket, in the storm */
      if (room.drip) {
        if (room.rainK > 0.4) {
          room.dripT += dt;
          const per = 1.35, e = room.dripT % per, fall = 0.74;
          room.drip.visible = e < fall;
          if (e < fall) room.drip.position.y = RM.H - 0.01 - 0.5 * 9.8 * e * e * ((RM.H - 0.19) / (0.5 * 9.8 * fall * fall));
          const re = e - fall;
          room.ripple.material.opacity = re > 0 && re < 0.55 ? 0.6 * (1 - re / 0.55) : 0;
          room.ripple.scale.setScalar(1 + (re > 0 ? re * 9 : 0));
        } else { room.drip.visible = false; room.ripple.material.opacity = 0; }
      }
    }

    /* ------------------------------------------------- the chapter clock */
    const PHASES = ['arrive', 'called', 'consult', 'items', 'work', 'storm', 'decide'];   // (v24.9: no 'wait' — the queue went)
    let phase = 'arrive';
    let booted = false, preplaced = '';
    const dayClock = { t: 0 };
    let lastWall = 0, pausedAt = 0;                       // (v24.5: pausedAt, when a panel stopped the clock — L3-4)
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();

    const speak = { until: 0, pending: null, voiceTo: 0 };      // (v24.5: voiceTo, where the voice itself ends — L3-4)
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length, a line whose
       bytes have not landed is held a moment (v8.0) and then spoken silently — so a beat chained on a line's start never
       stops the chapter */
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
    /* one voice at a time, in order, never dropped (the v9.5 queue) */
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

    /* ------------------------------------------------------------ the phases */
    const W = DATA.words;
    /* the boundaries sit 60 m off each set (the shop and its corridor span ±12 m, the room ±3 m): O5's wide stands at
       x −130 on the dyke road and was counted the shop's, so on a phone the paddies and the storm dome were never drawn
       and the shot was six seconds of flat purple (CP9, by photograph) */
    function worldOf(x) { return x > 190 ? 'R' : x < -375 ? 'T' : x < -190 ? 'S' : 'C'; }
    let worldRun = 0;
    let wDark = false;
    let decOpen = false;
    function setPhase(p, tag, opts) {
      phase = p;
      /* from the door on, whether he asked Pong rides every bookmark (~ask), so a Continue in the room banks the right
         note at the decision and the endings' book says what he learned (v24.9: it lived in the stock book's pages) */
      if (p !== 'arrive' && play.asked.has('pong')) tag = (tag || '') + '~ask';
      if (kit) kit.setPhase(tag ? p + ':' + tag : p);
      objectiveFor(p, opts);
    }
    /* the orders (§4.2–§4.4). `opts.complete === false` where the change is not his doing, so the HUD never
       congratulates him for something he did not do (the v8.7 lie) */
    function objectiveFor(p, opts) {
      if (!kit) return;
      if (wDark) { kit.objective(null, { complete: false }); kit.waypoint(null); return; }
      let o = null, wp = null;
      if (p === 'arrive') o = play.greeted ? null : W.objFollow;
      /* (v24.24, L3-1: "Go in" and its marks wait for Pong at the steps — the door is offered only once he is there (v24.9),
         and the order, up with his "Come, come", had nothing marking the door for the six seconds of his walk) */
      else if (p === 'called') { if (play.pongAtDoor) { o = W.objGoIn; wp = { x: RDOOR.x, y: 1.9, z: RDOOR.z - 0.5 }; play.doorWp = true; } }   // (the frame takes it off while the door's own mark shows — L5-13)
      else if (p === 'consult') o = play.kneeling ? null : W.objKneel;
      else if (p === 'items') o = play.offerOn && !play.offered ? W.objOffer : null;
      else if (p === 'work') o = play.signsOn ? W.objWatch.replace('{n}', String(play.signs.size)) : null;   // (v24.24, L3-3: not over the lines it waits on)
      kit.objective(o, opts);
      if (p !== 'arrive') kit.waypoint(wp);
    }
    let lookName = 'YARD0', hushAt = -1;                 // the light's preset now, and when the storm's hush began (the beds')
    function look(name, secs = 0) {
      if (kit) kit.daylight(PRESETS[name] || null, secs);
      domeTint(name, secs);
      lookName = name;
    }

    /* ------------------------------------------------------- between worlds (e3c5's toWorld) */
    function placeIn(w) {
      if (w === 'R') { yaw.position.x = R_ARRIVE.x; yaw.position.z = R_ARRIVE.z; yaw.rotation.y = R_ARRIVE.ry; pitch.rotation.x = -0.12; }
      else { yaw.position.x = DATA.spawn.x; yaw.position.z = DATA.spawn.z; yaw.rotation.y = DATA.spawn.rot; pitch.rotation.x = 0; }
      if (kit) { look(w === 'R' ? 'ROOM' : 'YARD0', 0); kit.pose('standing', { secs: 0.05 }); }
    }
    function toWorld(w, resumed, at, tag) {
      const run = ++worldRun;
      const cold = resumed && preplaced === w;
      if (kit) { kit.root(false); kit.presence(0); if (!cold) kit.fade(1, 0.01); }
      if (!cold) placeIn(w);
      wDark = !cold;
      setPhase(at || (w === 'R' ? 'consult' : 'arrive'), tag);
      const warmed = !cold && kit && kit.warm ? kit.warm() : Promise.resolve(0);
      warmed.then(() => {
        if (run !== worldRun || !alive) return;
        wDark = false;
        if (kit && !cold) kit.fade(0, 0.8);
        objectiveFor(phase);
      });
    }
    function openDecision() {
      decOpen = true;
      if (getState() === 'play') startDecision();
    }

    /* ------------------------------------------------------- the decision: the master, in the room */
    const _ndc = new THREE.Vector3();
    const INTERACT_R = 3.2;
    const PILE_POS = new THREE.Vector3(RX + MASTER.x, 0, MASTER.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileLive = () => decOpen && phase === 'decide' && worldOf(yaw.position.x) === 'R';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, 1.0, PILE_POS.z).project(camera); }
    function pileInView() {
      if (!pileLive()) return false;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1;
    }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() {
      if (!pileLive()) return false;
      startDecision();
      return true;
    }

    /* ================================================================ THE PLAY (CP8, §4.2–§4.6)
       P1 arrive → P2 wait (ASK: the three in the sala, then Pong; THE QUEUE IS TIME) → P3 called → P4 consult (the mat,
       the wai, the day he was born, the reading) → P5 items (the tray, the teacher's offering) → P6 work (the chant; the
       four signs, each written in the ledger) → P7 storm (WHAT CHANGED?) → decide. Every beat on the chapter clock (wall
       time, v7.1); every line through the queue, one voice at a time; each beat's receipt in the phase string, so a
       Continue lands where a reload would (§10.1). */
    const play = {
      run: 0,                         // a token: a callback from before a reset finds it changed and does nothing
      asked: new Set(), busy: false,                // (v24.9: the one question, to Pong at the door — no queue, no number)
      greeted: false, tree: false, pongAtDoor: false, calledAt: 0, slateAt: 0,   // (calledAt: the chapter clock when the door was ordered; slateAt: his chalk going on, v24.24)
      item: '', offerOn: false, offered: false,         // (v24.9: no birthday pick — the slate is written without one)
      signs: new Set(), signsOn: false, herSeen: false, breathNext: 0, gestNext: 0, chantNext: 0,
      clothSeen: false, gestSeen: false, gustNext: 0,          // (v24.5: the cloth has breathed, his hands have moved — L1-5; the draught — L1-2)
      kneeling: false, turning: null, called: false,
      drone: null,                    // the storm's drone while it sounds (its source, to be ramped down)
      chants: []                      // the master's chant as it sounds (CP13: never stopped, it ran on through the hush)
    };
    /* THE SOUNDS PLAY ASKS FOR, warmed so the first of each is heard (CP13: nothing here was ever warmed — the first
       chant, the drone, the match and the tube were silent, and a cold line was spoken without its voice after 1.6 s).
       The yard's and the room's from the start (short lines, about 25 MB decoded); the work's and the storm's — the
       24 s chant, the 43 s drone — once he is called in, and on any Continue into the room */
    /* (v24.9: the yard straight in — the queue's calls, the three in the sala, the board's marker and the stock book's
       pages are gone from play; the birthday pick from the room) */
    const WARM_YARD = ['pg1come', 'pn1ready', 'pn1water', 'q1water', 'w4water', 'q1pg1', 'pg1me', 'q1nobody', 'pg1go', 'q1tree',
      'pg1tree', 'w4dog', 'w4sandals'];
    const WARM_ROOM = ['w4kneel', 'fm1hello', 'q1wai', 'fm1shop', 'pg1shop', 'q1shop', 'pg1th1', 'fm1good', 'pg1good',
      'fm1hm', 'fm1read', 'pg1read', 'q1short', 'w4tray', 'pn1tray', 'pg1items', 'fm1items', 'pg1nk', 'pg1tk', 'pg1py',
      'pg1offer', 'w4envelope', 'fm1anu', 'fm1eyes', 'pg1eyes', 'w4match', 'w4barestep'];
    const WARM_WORK = ['fm1chant', 'fm1chant2', 'w4cloth', 'w4mala', 'q1smoke', 'q1cloth', 'q1shadow', 'q1her', 'w4tube',
      'pg1power', 'w4storm', 'w4thunder', 'w4crack', 'w4rainstop'];
    if (warmSounds) warmSounds(WARM_YARD.concat(WARM_ROOM));
    /* the rain built now too, hidden, so the loading curtain compiles its shader and uploads its buffers (v24.5, L4-3: built
       by its first call — on screen when he was sent to the door, or on a Continue's first frame there) */
    if (kit && kit.rain) kit.rain(0);
    const warmWork = () => { if (warmSounds) warmSounds(WARM_WORK); };
    /* the four endings' sounds, asked for as the storm begins (v24.5, L3 P3: the engine warms every scene at the decision,
       A's and B's ~330 s of audio first, so a quick pick of C on a slow phone could open on silence — the storm is half a
       minute of head start). Their names are read off the scenes themselves, run once against a recording stub (as
       chaptertest walks them), with each piece Pong may name in A */
    const warmEndings = () => {
      if (!warmSounds) return;
      const names = new Set(), noop = () => {};
      for (const item of ['nangkwak', 'phayant', 'takrut']) for (const sc of [scStill, scQuestion, scCertain, scEnough]) {
        const api = { sfx: (t, k) => names.add(k), sfxFade: noop, fade: noop, tr: noop, step: noop, rawK: (k) => k, phone: noop,
                      stage: { films: { begin: noop, frame: noop, end: noop }, play: { state: { item } } } };
        try { sc({ tracks: [], stings: [], keep: {} }, null, api); } catch (e) { /* a stub the scene outgrew: the engine's own warm still runs */ }
      }
      warmSounds([...names]);
    };
    /* a one-shot that waits for its bytes (a long sound decoded late is still the sound): tried now, then every tenth of a
       second of wall time for `wait` seconds; muted, it is not waited for */
    function sfxReady(name, vol, keep, wait = 3) {
      const run = play.run, t0 = wallNow();
      const go = () => {
        if (!live(run) || (soundOff && soundOff())) return;
        const s2 = worldSfx ? worldSfx(name, vol) : null;
        if (s2) { if (keep) keep(s2); return; }
        if (wallNow() - t0 < wait) setTimeout(go, 100);
      };
      go();
    }
    function chantStop(tau = 0.25) {
      for (const d of play.chants.splice(0)) {
        try { const t = d.context.currentTime; if (d.__g && tau > 0) { d.__g.gain.setTargetAtTime(0, t, tau); d.stop(t + tau * 6); } else d.stop(); } catch (e) {}
      }
    }
    const live = (run) => alive && run === play.run;
    const KNEEL_Y = RMC.EYE.y;                                       // his eye on the mat (§4.3)
    const faceMaster = () => Math.atan2(-(MASTER.x - CMAT.x), -(MASTER.z - CMAT.z));
    /* one line, its speaker on his talking take for the line's own length */
    function line(name, P, vol = 1) {
      queueLine(name, () => { if (P) personTalk(P, (SECS[name] || 2.5) * 0.92); subtitle(kit, name); }, vol);
    }
    function lines(list) { for (const [n, P] of list) line(n, P); }
    /* the receipt is the note (v7.3): a note that is banked is banked once, whatever a Continue replays */
    function bank(note) {
      if (!kit || !note) return;
      const got = kit.getConduct ? kit.getConduct().notes : [];
      if (!got.includes(note)) kit.conduct({ note, s: 0, a: 0 });
    }
    /* THE STOCK BOOK as the endings show it (v24.9: no page is written in play — Chad, of the nine note pages: "gather
       notes that are inconsequential?"): his own hand, built from what he did — under "Who is he?" Pong's answer if he
       asked for it, nothing if he never did; under "What I saw" the signs he noticed, as what they were */
    function bookEntries() {
      const out = [];
      if (play.asked.has('pong')) out.push({ page: 'who', text: W.ledPongF });
      for (const k of play.signs) if (SIGN[k]) out.push({ page: 'saw', text: W[SIGN[k][1]] });
      return out;
    }

    /* ---------------------------------------------------------------- the yard's props: the board */
    function boardSet(n) {
      if (yard.board) { drawQueueBoard(yard.board.canvas.getContext('2d'), 512, 224, n); yard.board.tex.needsUpdate = true; }
    }
    /* a person who goes in or out of sight does it where he cannot be watched doing it: hidden on the first frame his
       head is off the screen (or when he is in another world) */
    const _hv = new THREE.Vector3();
    function hideUnseen(P) { if (P) P.hideUnseen = true; }
    function unseenTick() {
      for (const P of people) {
        if (!P.hideUnseen || !P.group.visible) continue;
        P.group.getWorldPosition(_hv); _hv.y += 1.5;
        camera.updateMatrixWorld(); _hv.project(camera);
        const off = _hv.z > 1 || Math.abs(_hv.x) > 1.08 || Math.abs(_hv.y) > 1.08 || worldOf(yaw.position.x) !== 'C';
        if (off) { P.group.visible = false; P.hideUnseen = false; }
      }
    }

    /* ---------------------------------------------------------------- the routes (World C, metres; §4.1)
       The sala is a raised floor (0.32) with its steps at the front between x ±1.1 (a post stands at their top, x 0);
       the receiving room's door is at the top of its own three steps (RDOOR) and its dark doorway takes whoever walks in
       (the room's box hides them behind its front face). Everyone goes round the board and Pa Noi. */
    const ROUTE_OUT = [[7.9, -6.15], [7.9, -5.0], [6.4, -2.0], [4.6, 2.6], [1.9, 6.4], [0.7, 9.4], [0.4, 12.6]];

    /* ================================================================ P1 · ARRIVE (v24.9: STRAIGHT IN — Chad's call)
       Chad, 29 Oct: "is it really necessary to have the other customers there, to wait one by one for your turn, to
       gather notes that are inconsequential?" It was not: the queue took about three of the chapter's nine and a half
       minutes whichever way it was played, and the notes changed nothing later. Pong walks him in to Pa Noi; she greets
       them, gives water, and they go straight to the master's door, where ONE question can be put to Pong — the case
       file's lesson (who can vouch for him?) as a single act (docs/V24.9-E4C1-TIGHTER.md). */
    /* a fresh start of the chapter owns no piece and no page (CP13: the bag and the ledger outlive a replay — the bag adds
       a second piece and a Continue then picked the first): the three pieces are taken back, and the pages a v24.0–v24.8
       run of this chapter wrote go, the episode's others stay */
    const PIECES = ['nangkwak', 'takrut', 'phayant'];
    const OLD_PAGES = new Set(['who:joy', 'who:lim', 'who:sb', 'who:pong', 'who:read', 'saw:smoke', 'saw:cloth', 'saw:shadow', 'saw:her']);
    function freshRun() {
      if (!kit) return;
      if (kit.has && kit.take) for (const id of PIECES) { let n = 0; while (kit.has(id) && n++ < 8) kit.take(id); }
      if (kit.ledger && kit.ledger.set) {
        /* (v24.5, L2-5: only THIS chapter's pages — the book belongs to the episode) */
        const keep = kit.ledger.entries().filter(e => !OLD_PAGES.has(e.id));
        if (keep.length !== kit.ledger.entries().length) kit.ledger.set(keep);
      }
    }
    function arriveBegin() {
      setPhase('arrive');
      freshRun();
      look('YARD0', 0);
      boardSet(14);
      /* (v24.13) the yard's dog, seen now: it lifted its head as the pickup stopped (O7) and barks at the newcomers — the
         sound from where it lies, its mouth opened by the bark (dog.barkT0); awake while they come in */
      dog.lastNear = wallNow();
      after(3.4, () => {
        if (phase !== 'arrive' || !worldSfx) return;
        const rel = angTo(yaw.rotation.y, Math.atan2(-(DOG.x - yaw.position.x), -(DOG.z - yaw.position.z)));
        if (worldSfx('w4dog', 0.3, 1, Math.max(-0.9, Math.min(0.9, -Math.sin(rel) * 0.9)))) dog.barkT0 = wallNow();
      });
      after(0.9, () => {
        if (play.greeted) return;                  // (CP13: a Continue beside Pa Noi greets on the first frame; greet() walks him in)
        line('pg1come', cast.pong);
        queueFn(() => { if (!play.greeted || !cast.pong.walk) personWalk(cast.pong, ARRIVE_IN, { speed: 1.1, ry: 2.3, tag: 'in' }); });
      });
    }
    const ARRIVE_IN = [[3.3, 10.2], [2.4, 9.8], [0.9, 7.2], [1.6, 4.0], [2.25, 2.35]];   // (v24.5, L5-10: round the pickup's nose, not through it)
    /* Pa Noi greets them when he comes up to her (the waypoint is on Pong, then on her): the master is waiting; water
       first (hospitality, the first and the last); and Pong takes him on to the door */
    function greet() {
      if (play.greeted) return;
      play.greeted = true;
      if (kit) kit.objective(null);                // he followed Pong in: COMPLETE, and the next order comes with Pong's
      look('YARD1', 8);                            // the storm deck crosses the sun while she speaks
      line('pn1ready', cast.noi);
      queueFn(() => { if (worldSfx) worldSfx('w4water', 0.5); });    // the dispenser's tap into a paper cup (CP13)
      queueGap(0.5);                                                    // (v24.5, L3-8: a beat before she speaks again)
      line('pn1water', cast.noi);
      line('q1water', null);
      queueFn(() => calledBegin(false));
      /* Pong comes up beside them: on from his walk in if he is still on it, in from the gate if he never came (a
         Continue beside Pa Noi, CP13) */
      whenReady(cast.pong, (P) => { if (!(P.walk && P.walk.tag === 'in') && P.group.position.z > 4.2) personWalk(P, ARRIVE_IN, { speed: 1.1, ry: 2.3, tag: 'in' }); });
    }

    /* ================================================================ P2 · CALLED: to the door, and the one question */
    /* Pong waits BESIDE the steps, left of them and clear of the awning, turned to the yard: so the door and he are two
       things to look at — from the sala's corner they stand 9° apart on the screen, and his narrow cone (ask) lets the
       door have the badge whenever the reticle is on the door (the aimed spot wins a press, v21.9) */
    const PONG_DOOR = { x: 6.45, z: -5.05, ry: -0.34 };
    const PONG_TO_DOOR = [[4.4, 1.9], [6.0, -2.0], [PONG_DOOR.x, PONG_DOOR.z]];
    function calledBegin(resumed) {
      play.called = true;
      warmWork();
      setPhase('called', undefined, resumed ? { complete: false } : undefined);
      if (!resumed) {
        look('YARD2', 6);                          // the storm closing in as they go to the door
        line('pg1go', cast.pong);
      }
      /* Pong goes to the room's steps to take his sandals off, and waits there for him; the first drops.
         (v24.9, the play-through: the door waits for him. He has 9.5 m to walk and the player 8.6 m at 2.55 m/s, so at
         1.1 m/s anyone who followed "Go in" was through the door about five seconds before Pong reached the steps — and
         the one question, offered only while he stands there, was never seen. He walks brisker now (1.5, his take at
         1.15×), the door is offered once he is there, and his "!" and the door's appear together; yardFrame finishes
         his walk if it has not ended 20 s after the order, so the door can never stay shut) */
      play.calledAt = Math.max(dayClock.t, 0.001);
      whenReadyOr(cast.pong, (P) => {
        if (resumed) { personPut(P, PONG_DOOR.x, PONG_DOOR.z, PONG_DOOR.ry); P.seated = false; P.sitW = 0; pongAtSteps(); return; }
        personWalk(P, PONG_TO_DOOR, { speed: 1.5, ry: PONG_DOOR.ry, then: () => pongAtSteps() });
      }, () => pongAtSteps());        // (his model never came: his place is the door's, and he can still be asked)
      if (kit && kit.rain) kit.rain(0.12, { secs: resumed ? 0 : 4, len: 0.5 });   // (CP13: the engine's shape is (k, opts) — the ease and the length were dropped)
    }
    /* Pong is at the steps: the door is offered, and the order to go in goes up with its marks (v24.24, L3-1) */
    function pongAtSteps() { play.pongAtDoor = true; if (phase === 'called') objectiveFor('called'); }
    const doorLive = () => worldOf(yaw.position.x) === 'C' && phase === 'called' && !play.busy && play.pongAtDoor;
    /* ASK (§4.2, now one question): "who can genuinely vouch for him?" — the man who brought him has never been here
       either. Optional; asking pays two awareness once, its receipt in the bookmark of the same tick (~ask), before his
       own line, so a Continue never asks again (v24.5, L2-4) */
    const askOpen = () => phase === 'called' && play.pongAtDoor && !play.busy && !play.asked.has('pong') && worldOf(yaw.position.x) === 'C';
    function askPong() {
      if (!askOpen()) return false;
      play.busy = true;
      const run = play.run;
      /* (v24.5, Chad: "Are you telling me you dont see any problems with how pong head and neck turns?" — he turns his
         body to the one asking him, and his head looks the rest of the way) */
      queueFn(() => pongTurnTo(yaw.position));
      lines([['q1pg1', null], ['pg1me', cast.pong]]);
      queueFn(() => {
        if (!live(run)) return;
        play.asked.add('pong');
        if (kit) kit.award('awareness', 2);
        setPhase('called', undefined, { complete: false });
      });
      line('q1nobody', null);
      queueFn(() => { play.busy = false; });
      return true;
    }
    /* Pong, standing, turned toward a point in the world (his head looks the rest of the way) */
    function pongTurnTo(at) {
      const P = cast.pong; if (!P || !P.group || !P.group.parent) return;
      const p = P.group.parent.worldToLocal(_ptv.copy(at));
      P.turnTo = Math.atan2(p.x - P.group.position.x, p.z - P.group.position.z);
    }
    const _ptv = new THREE.Vector3();
    /* the takhian tree with its dresses (a folk custom, shown respectfully, never explained further) */
    function treeLook() {
      if (play.tree || play.busy) return false;
      play.tree = true;
      play.busy = true;                            // (v24.24, L3-2: the door, live inside his question, cut Pong's answer)
      line('q1tree', null);
      line('pg1tree', cast.pong);
      queueFn(() => { play.busy = false; });
      return true;
    }
    function enterRoom() {
      if (phase !== 'called' || play.busy) return false;
      lineQ.length = 0;                            // (CP13: Pong's yard line was carried into the room)
      /* (v24.5, L5-6: the yard's walks are finished as he goes in — a walk stops while its world is hidden, and Pong's to the
         steps came back, mid-yard, in the endings' yard shots) */
      for (const P of [cast.pong]) if (P && P.walk) {
        const W = P.walk, e = W.pts[W.pts.length - 1]; personPut(P, e[0], e[1], W.ry); if (W.then) W.then(); }
      if (kit && kit.rain) kit.rain(0);
      if (worldSfx) worldSfx('w4sandals', 0.7);
      toWorld('R', false, 'consult');
      consultBegin(false);
      return true;
    }

    /* ================================================================ P4 · THE READING (World R) */
    /* the client's mat: a glow on the floor, the engine's "!" over it; step into it, or press it, and he kneels (legs
       folded to one side, as a client does) facing the master */
    const matZone = (() => {
      const g = new THREE.Group(); g.position.set(CMAT.x, 0.03, CMAT.z); g.visible = false; g.userData.dyn = true; worldR.add(g);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), B({ color: 0xf2c46a, transparent: true, opacity: 0.2, depthWrite: false, fog: false }));
      disc.rotation.x = -Math.PI / 2; g.add(disc);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.38, 0.45, 40), B({ color: 0xffd98a, transparent: true, opacity: 0.8, depthWrite: false, fog: false,
                                                                                 blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.003; g.add(ring);
      const wave = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.45, 40), B({ color: 0xffd98a, transparent: true, opacity: 0.7, depthWrite: false, fog: false,
                                                                                blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      wave.rotation.x = -Math.PI / 2; wave.position.y = 0.005; wave.userData.moves = true; g.add(wave);
      g.userData.parts = { disc, ring, wave };
      return g;
    })();
    function zoneTick(now) {
      if (!matZone.visible) return;
      const { disc, ring, wave } = matZone.userData.parts, k = (now % 2) / 2;
      wave.scale.setScalar(1 + k * 0.9); wave.material.opacity = 0.7 * (1 - k);
      ring.material.opacity = 0.6 + 0.3 * Math.sin(now * 3.1); disc.material.opacity = 0.16 + 0.08 * Math.sin(now * 3.1);
    }
    /* a glide and a turn to a heading, the eye easing to its height (e3c2's) */
    const smooth = (u) => u * u * (3 - 2 * u);
    function turnTo(to, secs, o, done) {
      play.turning = { t: 0, from: yaw.rotation.y, to, secs, y: o.y, span: o.span, lo: o.lo, hi: o.hi, done,
                       pos: o.pos || null, p0: { x: yaw.position.x, z: yaw.position.z }, pitch: o.pitch, pt0: pitch.rotation.x };
    }
    function turnTick(wdt) {
      const T2 = play.turning; if (!T2) return;
      T2.t += wdt / T2.secs;
      const k = smooth(Math.min(1, T2.t));
      let d = T2.to - T2.from; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      yaw.rotation.y = T2.from + d * k;
      if (T2.pos) { yaw.position.x = T2.p0.x + (T2.pos.x - T2.p0.x) * k; yaw.position.z = T2.p0.z + (T2.pos.z - T2.p0.z) * k; }
      if (T2.pitch != null) pitch.rotation.x = T2.pt0 + (T2.pitch - T2.pt0) * k;
      if (kit) kit.pose('lying', { y: T2.y, yaw: yaw.rotation.y, span: 0.02, pitchLo: Math.min(T2.lo, pitch.rotation.x - 0.01), pitchHi: Math.max(T2.hi, pitch.rotation.x + 0.01), secs: 0.9 });
      if (T2.t >= 1) {
        play.turning = null;
        if (kit) kit.pose('lying', { y: T2.y, yaw: T2.to, span: T2.span, pitchLo: T2.lo, pitchHi: T2.hi, secs: 0.05 });
        if (T2.done) T2.done();
      }
    }
    const KNEEL = { y: KNEEL_Y, span: 1.2, lo: -0.85, hi: 0.5 };
    function consultBegin(resumed) {
      play.kneeling = false;
      matZone.visible = true;
      herCtl.show(false);
      setPhase('consult');
    }
    function kneel(instant) {
      if (play.kneeling) return false;
      play.kneeling = true; matZone.visible = false;
      if (kit) kit.root(true);
      /* the order is done the moment he kneels (CP8, by photograph: "Kneel on the mat" stood over him kneeling through the
         whole greeting); a resume that kneels him puts it away without a COMPLETE */
      if (phase === 'consult') objectiveFor('consult', instant ? { complete: false } : undefined);
      if (!instant && worldSfx) worldSfx('w4kneel', 0.6);         // (CP13: a Continue kneels him without a sound)
      if (instant) {
        yaw.position.x = RX + CMAT.x; yaw.position.z = CMAT.z; yaw.rotation.y = faceMaster(); pitch.rotation.x = -0.06;
        if (kit) kit.pose('lying', { y: KNEEL.y, yaw: faceMaster(), span: KNEEL.span, pitchLo: KNEEL.lo, pitchHi: KNEEL.hi, secs: 0.05 });
        return true;
      }
      turnTo(faceMaster(), 1.0, Object.assign({ pos: { x: RX + CMAT.x, z: CMAT.z }, pitch: -0.06 }, KNEEL), () => greeting());
      return true;
    }
    function greeting() {
      const M2 = cast.master, PR = cast.pongR;
      if (kit && kit.pray) kit.pray(true, { secs: 0.8, y: -0.33 });         // the wai on arrival
      lines([['q1wai', null], ['fm1hello', M2]]);                         // the junior greets first; the senior returns it (research §1.4)
      queueFn(() => { if (kit && kit.pray) kit.pray(false, { secs: 0.9 }); });
      lines([['fm1shop', M2], ['pg1shop', PR], ['q1shop', null]]);
      queueFn(() => { if (PR.head && M2.head) PR.lookAt = M2.head; });       // Pong says it to the master in Thai
      line('pg1th1', PR);
      queueFn(() => { PR.lookAt = null; });
      lines([['fm1good', M2], ['pg1good', PR]]);
      /* (v24.9, Chad's call: no birthday pick — it changed nothing but the chalk on the slate) */
      queueFn(() => { slateBegin(); reading(); });
    }
    /* the master writes the matter on his slate in chalk — the amulet shop, ร้านพระ — with the small square of a
       reckoning under it */
    /* (v24.24, L6-5: since v24.9 — no birthday pick, whose panel hid the change — the chalk appeared whole in one frame, on a
       desktop in plain sight: now it goes on over 1.6 s as he says "Mm...", his head bowed to the slate — the matter's
       word, then the reckoning's grid, then its numbers (roomFrame draws it as `play.slateAt` runs) */
    function slateBegin() { play.slateAt = wallNow(); if (cast.master) cast.master.bow = 0.22; }
    function slateWrite(id, k = 1) {
      const S2 = room.slate; if (!S2) return;
      const x = S2.ctx, Wd = 256, Hd = 180;
      let sd = 4567; const rnd = () => (sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0) / 4294967296;   // (the same dust every time it is drawn)
      x.fillStyle = '#20262a'; x.fillRect(0, 0, Wd, Hd);
      for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(200,210,214,${(rnd() * 0.05).toFixed(3)})`; x.fillRect(rnd() * Wd, rnd() * Hd, 2, 1); }
      x.strokeStyle = 'rgba(232,236,236,0.85)'; x.fillStyle = 'rgba(236,240,240,0.92)';
      x.font = `bold 34px ${THAI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (!id) { S2.tex.needsUpdate = true; return; }
      const kt = Math.min(1, k / 0.45), kg = Math.max(0, Math.min(1, (k - 0.45) / 0.35)), kd = Math.max(0, Math.min(1, (k - 0.8) / 0.2));
      if (kt > 0) { x.save(); x.beginPath(); x.rect(0, 0, Wd / 2 - 72 + 144 * kt, Hd); x.clip(); x.translate(Wd / 2, 40); x.rotate(-0.03); x.fillText('ร้านพระ', 0, 0); x.restore(); }
      x.lineWidth = 2.2;
      const gx = 78, gy = 72, gs = 33, nl = Math.round(8 * kg);
      for (let i = 0, li = 0; i <= 3; i++) {
        if (li++ < nl) { x.beginPath(); x.moveTo(gx + i * gs, gy); x.lineTo(gx + i * gs + (i % 2) * 1.5, gy + 3 * gs); x.stroke(); }
        if (li++ < nl) { x.beginPath(); x.moveTo(gx, gy + i * gs); x.lineTo(gx + 3 * gs, gy + i * gs + (i % 2) * 1.5); x.stroke(); }
      }
      x.font = `22px ${THAI_FONT}`;
      const digits = ['๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'];
      const start = 3, nd = Math.ceil(9 * kd - 1e-9);
      for (let n = 0; n < nd; n++) x.fillText(digits[(n + start) % 9], gx + (n % 3) * gs + gs / 2, gy + Math.floor(n / 3) * gs + gs / 2 + 1);
      S2.tex.needsUpdate = true;
    }
    function reading() {
      const M2 = cast.master, PR = cast.pongR, run = play.run;
      lines([['fm1hm', M2], ['fm1read', M2], ['pg1read', PR], ['q1short', null]]);
      queueFn(() => { if (live(run)) itemsBegin(false); });   // (v24.9: no page is written after it)
    }

    /* ================================================================ P5 · THE ITEMS */
    /* the tray Pa Noi brings: red lacquer on a short pedestal, set on the floor beside his mat — a small Phra Ngan (v29.1,
       R112: a Nang Kwak until then), a takrut on its cord, a pha yant folded — and, once he has given it, his envelope */
    const tray = (() => {
      const g = new THREE.Group(); g.position.set(0.5, 0, -0.42); g.rotation.y = -0.35; g.visible = false; g.userData.dyn = true; worldR.add(g);
      const mk = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); g.add(o); return o; };
      const lacq = M({ color: 0x7a1414, roughness: 0.32 }), gold = M({ color: 0xc89a3a, roughness: 0.35, metalness: 0.7 });
      mk(new THREE.CylinderGeometry(0.06, 0.09, 0.07, 18), lacq, 0, 0.035, 0);
      mk(new THREE.CylinderGeometry(0.2, 0.19, 0.022, 32), lacq, 0, 0.081, 0);
      mk(new THREE.TorusGeometry(0.2, 0.008, 6, 40), gold, 0, 0.094, 0).rotation.x = Math.PI / 2;
      const T = 0.093;
      /* the Phra Ngan's stand-in until its model lands (v4.7; v29.1, R112: it was a gilt Nang Kwak medallion): a dark cast
         medallion of him seated, his topknot bent over, on a red card */
      /* (v29.1, R115: Chad, "Do all of it", of "your own hand covers most of the Phra Ngan. Should I move it a few cm on the
         tray?") across to the tray's right edge, where the player's resting hand never comes over it as he looks down from
         his mat (tools/probes/traygrid.mjs: the near-left quarter, where it sat, is the one the hand covers); 1 cm clear of
         the takrut's cord and of the pha yant, inside the rim. It was at (-0.1, 0.03) */
      const nk = new THREE.Group(); nk.position.set(0.14, T, -0.02); g.add(nk);
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.004, 0.1), M({ color: 0xa81e22, roughness: 0.7 })); card.position.y = 0.002; nk.add(card);
      const med = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.005, 24), M({ color: 0x2a221e, roughness: 0.45, metalness: 0.7 })); med.position.set(0, 0.0065, 0.01); nk.add(med);
      const medT = (() => { const [c, x] = cnv(64); x.fillStyle = '#2a221e'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#a8673c'; x.lineWidth = 3;
        x.beginPath(); x.arc(32, 32, 28, 0, Math.PI * 2); x.stroke();
        x.beginPath(); x.arc(32, 24, 5, 0, Math.PI * 2); x.stroke();
        x.beginPath(); x.moveTo(30, 19); x.quadraticCurveTo(28, 9, 36, 8); x.stroke();
        x.beginPath(); x.moveTo(25, 46); x.quadraticCurveTo(25, 31, 32, 31); x.quadraticCurveTo(39, 31, 39, 46); x.stroke();
        x.beginPath(); x.moveTo(18, 50); x.quadraticCurveTo(32, 42, 46, 50); x.quadraticCurveTo(32, 56, 18, 50); x.stroke();
        return tex(done(THREE, c, false)); })();
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.023, 24), M({ map: medT, roughness: 0.45, metalness: 0.6 })); face.rotation.x = -Math.PI / 2; face.position.set(0, 0.0095, 0.01); nk.add(face);
      /* the takrut: a small dark metal roll on its cord */
      const tk = new THREE.Group(); tk.position.set(0.06, T, -0.07); g.add(tk);
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.06, 10), M({ color: 0x3a3430, roughness: 0.4, metalness: 0.8 })); roll.rotation.z = Math.PI / 2; roll.position.y = 0.008; tk.add(roll);
      const cord = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.0018, 4, 32), M({ color: 0x1a1a1a, roughness: 0.8 })); cord.rotation.x = Math.PI / 2; cord.position.set(0, 0.003, 0.02); cord.scale.set(1, 0.7, 1); tk.add(cord);
      /* the pha yant: a white cloth folded in four, the yant's red lines showing */
      const py = new THREE.Group(); py.position.set(0.07, T, 0.08); g.add(py);
      const yt = (() => { const [c, x] = cnv(64); x.fillStyle = '#f2ece0'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#a81e22'; x.lineWidth = 2;
        x.strokeRect(6, 6, 52, 52); x.beginPath(); x.moveTo(32, 10); x.lineTo(54, 50); x.lineTo(10, 50); x.closePath(); x.stroke();
        for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(14, 16 + i * 9); x.lineTo(28, 16 + i * 9); x.stroke(); }
        return tex(done(THREE, c, false)); })();
      const cloth2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.006, 0.08), [M({ color: 0xece4d4, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 }),
        M({ map: yt, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 })]);
      cloth2.position.y = 0.003; cloth2.rotation.y = 0.3; py.add(cloth2);
      /* his envelope, white, set across the tray's front */
      const env = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.003, 0.06), M({ color: 0xf6f4ee, roughness: 0.85 })); env.position.set(-0.04, T + 0.006, -0.1); env.rotation.y = 0.25; env.visible = false; g.add(env);
      g.userData.pieces = { nangkwak: nk, takrut: tk, phayant: py }; g.userData.env = env;
      /* (v24.17) the three pieces are Chad's own scans (masters/v24.15/make.sh; since v29.1 the first is the Phra Ngan made
         from real photographs, masters/v29.1/make.sh): a bronze Nang Kwak seated on her stepped
         base, a takrut with its metal caps and rings, a pha yant rolled with its yant showing — each the LIGHT cut here (a
         few centimetres on a tray: a phone draws nothing finer at this size), the full scan in the bag's own views
         (ITEM_DEFS, the amulet rule). Each is sized by its own box and set on the tray's top; the drawn piece stands until
         its scan lands (v4.7) */
      const real = (key, grp, size, axis, ry, rz) => parseOnce(key).then(({ scene: sc }) => {
        if (!alive) return;
        const m = sc.clone(true); m.rotation.set(0, ry, rz);
        m.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3());
        m.scale.setScalar(size / sz[axis]); m.updateMatrixWorld(true); bb.setFromObject(m);
        m.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
        m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; if (key === 'e4nangkwak' || key === 'e4phrangan') bronzeLift(o); } });
        for (const c of [...grp.children]) c.visible = false;
        grp.add(m);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      /* (v29.1, R112) the Phra Ngan, 10 cm to the tip of his topknot (the Nang Kwak was 7.5 cm, and a third of his height is
         topknot): his face to the client on his mat, as hers was (atan2(-0.5, 0.42) less the tray's own -0.35) */
      /* (v29.1, R115) still facing the client on his mat, from where it now stands: atan2(-0.638, 0.391) less the tray's -0.35 */
      real('e4phrangan', nk, 0.1, 'y', -0.67, 0);
      real('e4takrut', tk, 0.066, 'x', 0, Math.PI / 2);          // lying along the tray, 6.6 cm
      real('e4phayant', py, 0.085, 'x', 0.3, 0);                 // the rolled cloth, 8.5 cm
      return g;
    })();
    const TRAY_W = () => new THREE.Vector3(RX + tray.position.x, 0.12, tray.position.z);
    function trayShow(on) { tray.visible = !!on; for (const k in tray.userData.pieces) tray.userData.pieces[k].visible = k !== play.item; tray.userData.env.visible = play.offered; }
    /* the view down onto the tray beside him, and back up to the master */
    const yawToTray = () => { const t = TRAY_W(); return Math.atan2(-(t.x - yaw.position.x), -(t.z - yaw.position.z)); };
    function lookTray(on, done2) {
      const KN = Object.assign({}, KNEEL);
      turnTo(on ? yawToTray() : faceMaster(), 0.8, Object.assign(KN, { pitch: on ? -0.62 : -0.06, lo: on ? -0.9 : KNEEL.lo }), done2);
    }
    function itemsBegin(resumed) {
      setPhase('items', play.item);
      if (resumed) {
        trayShow(true);
        if (play.item) { offerBegin(); return; }
        after(0.8, () => lookTray(true, () => chooseItem()));
        return;
      }
      /* Pa Noi comes through the curtained doorway with the tray */
      const NR = cast.noiR, run = play.run;
      const trayDown = (P) => {
        if (!live(run)) return;
        trayShow(true);
        if (worldSfx) worldSfx('w4tray', 0.6);
        queueGap(0.5);                                 // (v24.24, L2-2: the tray set down, heard before her "Please", not under it)
        line('pn1tray', P);
        if (P) queueFn(() => personWalk(P, [[1.75, -1.1], [2.07, -2.45]], { speed: 0.9, then: () => { P.group.visible = false; } }));
        lines([['pg1items', cast.pongR], ['fm1items', cast.master]]);
        queueFn(() => lookTray(true, () => chooseItem()));
      };
      whenReadyOr(NR, () => {
        if (!live(run)) return;
        NR.group.visible = true;
        personPut(NR, 2.07, -2.3, 0);
        personWalk(NR, [[1.75, -1.1], [0.92, -0.62]], { speed: 0.9, ry: -2.3, then: () => trayDown(NR) });
      }, () => after(1.2, () => trayDown(null)));   // her model never came: the tray is simply there, her voice from the doorway
    }
    function chooseItem() {
      const run = play.run;
      if (!kit || !kit.choose) return;
      kit.choose(['nangkwak', 'takrut', 'phayant'], { label: W.chooseLabel, title: W.chooseTitle }).then(id => {
        if (!live(run)) return;
        if (!id) { after(0.8, chooseItem); return; }
        play.item = id;
        if (kit.give) { kit.give(id); if (kit.urge) kit.urge(null); }
        if (kit.itemWarm) kit.itemWarm(id);                      // (v24.17) its full scan for the bag's views, fetched now in the background
        trayShow(true);
        bank(W['note_' + id]);
        setPhase('items', id);
        line({ nangkwak: 'pg1nk', takrut: 'pg1tk', phayant: 'pg1py' }[id], cast.pongR);
        offerBegin();
      });
    }
    function offerBegin() {
      line('pg1offer', cast.pongR);
      queueFn(() => { play.offerOn = true; objectiveFor('items'); });
    }
    function offer() {
      if (!play.offerOn || play.offered) return false;
      play.offerOn = false; play.offered = true;
      trayShow(true);
      if (worldSfx) worldSfx('w4envelope', 0.6);
      objectiveFor('items');
      queueGap(0.5);                                   // (v24.5, L3-8: the envelope heard before his blessing, not under it)
      line('fm1anu', cast.master);
      queueFn(() => lookTray(false, () => workBegin(false)));
      return true;
    }

    /* ================================================================ P6 · THE WORK: the chant and the four signs */
    /* the chant. Until v24.23 the homage and the Nang Kwak trade formula, chanted and captioned (§4.4); at v24.24 WHISPERED,
       with no words on screen (Chad, 1 Nov 2026: "change all of his chanting to something that cannot really hear and
       intelligible. So that he seem more yin and creepy. Like a whispering voice. But still in the same thai voice" —
       "Except for his creepy chanting, that part will not have any subtitles"); since v24.25 WORDLESS and no Buddhist
       chant at all ("The ajahn is supposed to be evil so he should not even chant proper buddhist chants and should be
       chanting something else"): meaningless syllables in his own whispered voice, laid three deep so no word can be made
       out (masters/v24.24/make.sh, layer.py). The room trembles under it (roomFrame). */
    function chantStart() {
      /* when it is heard to begin (v24.5, L3 P2: a Continue asks for the work's sounds on its first frame, and the chant can
         still be decoding) — muted, or not decoded within sfxReady's wait, it is counted from 3.1 s on */
      const run = play.run; let begun = false;
      const begin = () => { if (begun || !live(run) || phase !== 'work') return; begun = true; play.chantAt = wallNow(); };
      sfxReady('fm1chant', 0.8, d => { play.chants.push(d); begin(); });
      if (soundOff && soundOff()) begin(); else setTimeout(begin, 3100);
      play.chantNext = wallNow() + (SECS.fm1chant || 28);          // on WALL time (CP13: the chapter clock stops under a ledger page)
    }
    /* (v24.5: he holds a wai while the master chants over him, and through the storm — as he did when he came in, and as
       episode 3 chapter 1's blessing and Sak Yant hold it (Chad's rule there). The walking hand, out over the low table,
       covered the table's middle on a phone: the cup's second place, the change WHAT CHANGED? asks him to find first, was
       under it (photographed, v24.5's storm probe). Held low — the fingertips at the foot of the frame, e3c1's −0.37 —
       so the table is clear on both screens; let go as the chant ends) */
    function prayOn(now) { if (kit && kit.pray) kit.pray(true, { secs: now ? 0 : 1.2, y: -0.37 }); }
    /* (v24.5, L5-7: the covered bowl breathes only once the blessing has been chanted through — then so the captions'
       panel, up for 84 % of the chant, never stood over the bowl's dome on a phone. The chant has no captions since
       v24.24 and the bowl still waits for its end, so the first sign keeps its place in the work) */
    const chantOver = () => play.chantAt > 0 && wallNow() >= play.chantAt + (SECS.fm1chant || 28) + 0.4;
    function workBegin(resumed) {
      setPhase('work', [...play.signs].join(','));
      const go = () => {
        roomCtl.candles(true, resumed ? 0.01 : 1.6);
        if (!resumed && worldSfx) worldSfx('w4match', 0.6);
        cast.master.look = 0;                     // his eyes close for the chant
        chantStart();
        prayOn(resumed);
        roomCtl.rain(resumed ? 0.7 : 0.35, resumed ? 0.01 : 6);
        if (!resumed) after(12, () => { if (phase === 'work') roomCtl.rain(0.7, 18); });
        herCtl.at('door'); herCtl.show(true);
        play.signsOn = true; play.breathNext = dayClock.t + 8; play.gestNext = dayClock.t + 4;
        objectiveFor('work');
      };
      if (resumed) { go(); return; }
      lines([['fm1eyes', cast.master], ['pg1eyes', cast.pongR]]);
      queueFn(go);
    }
    /* each sign: what he says as he notices it, and what the endings' book says he saw (v24.9: no page in play) */
    const SIGN = { smoke: ['q1smoke', 'ledSmokeF'], cloth: ['q1cloth', 'ledClothF'], shadow: ['q1shadow', 'ledShadowF'], her: ['q1her', 'ledHerF'] };
    /* (v24.5, L1-5: the cloth's sign only once it has breathed, the shadow's once his hands have moved — offered from the
       work's first frame, "The cloth over the bowl moved" could be said before anything had) */
    const signOpen = (k) => phase === 'work' && play.signsOn && !play.busy && !play.signs.has(k) && worldOf(yaw.position.x) === 'R'
                            && (k !== 'her' || play.herSeen) && (k !== 'cloth' || play.clothSeen) && (k !== 'shadow' || play.gestSeen);
    function sign(key) {
      if (!signOpen(key)) return false;
      play.busy = true;
      const S2 = SIGN[key], run = play.run;
      /* she is gone as he turns to her (CP13: the doorway's cone is wider than her fade on a phone, so she could stand there
         through "No. There's no one.") — and back at the edge of sight after his line, while the work goes on */
      if (key === 'her') herCtl.show(false);
      line(S2[0], null);
      /* noticing it is the act (v24.9, Chad: no page to write — "gather notes that are inconsequential?"): two awareness,
         paid once, its receipt in the bookmark of the same tick */
      queueFn(() => {
        if (!live(run)) return;
        play.signs.add(key); play.busy = false;
        if (kit) kit.award('awareness', 2);
        /* (v24.5, L1-6: the fourth goes straight into the storm — its "4/4" order between two OBJECTIVE COMPLETEs was an
           empty beat) */
        if (play.signs.size >= 4) { stormBegin(false); return; }
        setPhase('work', [...play.signs].join(','));
        if (key === 'her' && phase === 'work') herCtl.show(true);
      });
      return true;
    }
    /* her place on the screen, for the sign's look-spot and the storm's fourth flash: wherever she stands now */
    const herPos = { x: RX + RMC.HER.door.x, y: 1.32, z: RMC.HER.door.z };
    function herPosSync() { const p = HER_SPOT(); herPos.x = RX + p.x; herPos.z = p.z; herPos.y = 1.32 + (onPlat(p) ? RMC.PLAT.top : 0); }

    /* ================================================================ P7 · THE STORM: WHAT CHANGED? */
    const chg = {
      cup: { id: 'cup', pos: { x: RX + RMC.CUP[0].x, y: RMC.LOWT.top + 0.06, z: RMC.CUP[0].z } },
      cloth: { id: 'cloth', pos: { x: RX + RMC.BOWL.x, y: RMC.LOWT.top + 0.13, z: RMC.BOWL.z } },
      /* (v24.5, L1-3: what visibly stops is the PENDULUM, ~100 px under the dial it was scored at — a tap on the stopped
         pendulum was a false tap. The whole clock counts now: anywhere along its dial-to-bob line, the miss ring on its case) */
      clock: { id: 'clock', pos: { x: RX + RMC.CLOCK.x, y: RMC.CLOCK.y1 - 0.34, z: RM.z0 + 0.1 },
               hits: (x, y) => segHit(x, y, [RX + RMC.CLOCK.x, RMC.CLOCK.y1 - 0.13, RM.z0 + 0.1], [RX + RMC.CLOCK.x, RMC.CLOCK.y1 - 0.56, RM.z0 + 0.1], 0.09) },
      her: { id: 'her', pos: herPos }
    };
    /* a screen point within `frac` of the screen's short side of the segment a→b, as projected now */
    const _sa = new THREE.Vector3(), _sb = new THREE.Vector3();
    function segHit(x, y, a, b, frac) {
      camera.updateMatrixWorld();
      _sa.set(a[0], a[1], a[2]).project(camera); _sb.set(b[0], b[1], b[2]).project(camera);
      if (_sa.z > 1 || _sb.z > 1) return false;
      const ax = (_sa.x + 1) / 2 * innerWidth, ay = (1 - _sa.y) / 2 * innerHeight, bx2 = (_sb.x + 1) / 2 * innerWidth, by = (1 - _sb.y) / 2 * innerHeight;
      const dx = bx2 - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2));
      return Math.hypot(x - (ax + dx * u), y - (ay + dy * u)) < frac * Math.min(innerWidth, innerHeight);
    }
    function stormBegin(resumed) {
      setPhase('storm');
      warmEndings();
      play.signsOn = false;
      roomCtl.rain(1, resumed ? 0.01 : 2.5);
      roomCtl.tube(false, !resumed);
      if (!resumed) sfxReady('w4tube', 0.55, null, 1);              // the tube flickers and dies with the power
      droneStop(0);
      after(resumed ? 0.05 : 1.7, () => look('DARK', resumed ? 0.01 : 0.5));
      /* (v24.24, L1-1: not on a Continue — the film follows at once with its own first flash and thunder, and the two doubled) */
      if (!resumed && kit && kit.lightning) kit.lightning({ power: 0.7, near: 0.25, thunder: 'w4thunder', vol: 0.8 });
      herCtl.at('door'); herCtl.show(true); herPosSync();
      if (resumed) prayOn(true);                    // (v24.5: a Continue into the storm kneels him in the wai the chant began)
      /* (v24.24, L2-2: he says it once the tube has died and the room is dark — said with the flicker, the reaction came
         before its cause, and the tube's own sound was lost under his voice) */
      if (!resumed) { queueGap(2.0); line('pg1power', cast.pongR); }
      /* he faces the master before the storm is shown to him (CP13: WHAT CHANGED? was played from wherever the fourth sign
         left his eyes); the film begins on exactly that view, so it is his eyes going on (v24.12) */
      queueFn(() => faceRoom(() => stormWatch()));
    }
    function faceRoom(done) {
      const d = Math.abs(angTo(yaw.rotation.y, faceMaster())) + Math.abs(pitch.rotation.x + 0.06);
      if (d < 0.02) { done(); return; }
      turnTo(faceMaster(), Math.min(1.0, 0.35 + d * 0.6), Object.assign({ pitch: -0.06 }, KNEEL), done);
    }
    /* THE STORM, WATCHED (v24.12, Chad: "the lightning game is way too hard" — and his pick of three replacements, "No
       game, just watch"). WHAT CHANGED? was a spot-the-difference memory test in 2.6 s flashes on a phone's screen: hard
       for eyesight and memory, not for the lesson, and the four signs had taught that lesson a minute before. The storm is
       a film now (films.frame 'storm', the stage draws it), and the hush and the decision come after it in play, as
       before. Refused while play is not running (the menu up on the frame it began), it waits for play */
    function stormWatch() {
      const run = play.run;
      const go = () => { if (live(run) && phase === 'storm') stormEnd(); };
      /* not over a black still lifting: a film begins on the black its caller has up and this one never lifts it — a
         Continue into the storm started it under the arrival's fade and played all of it black (photographed, phone) */
      if (kit && kit.getFade && kit.getFade() > 0.02) { after(0.2, stormWatch); return; }
      if (kit && kit.film && kit.film('storm', { onDone: go })) return;
      if (kit && kit.film && getState() !== 'play') { after(0.3, stormWatch); return; }
      go();                                        // (no film to play: the hush, the room as the storm leaves it — stormEnd)
    }
    /* the one low drone under the storm, from the film's first frame (CP13's from START); stopped with the rain (stormEnd) */
    function stormDrone() { droneStop(0); sfxReady('w4storm', 0.42, d => { if (phase === 'storm') play.drone = d; else try { d.stop(); } catch (e) {} }); }
    function droneStop(tau) {
      const d = play.drone; play.drone = null;
      if (!d) return;
      try { const t = d.context.currentTime; if (d.__g && tau > 0) { d.__g.gain.setTargetAtTime(0, t, tau); d.stop(t + tau * 6); } else d.stop(); } catch (e) {}
    }
    function stormEnd() {
      setPhase('storm', 'done');                   // the storm is over: a Continue from here lands on the decision (CP13)
      /* (v24.12: no note on the card — there is no game to have played; the room as the storm leaves it, whether the film ran
         to its end, was skipped or never played) */
      roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); herCtl.at('step'); herPosSync();
      roomCtl.rain(0, 0.25);                       // all at once
      droneStop(0.08);                             // and the drone with it
      chantStop(0.08); play.chantNext = 0;         // and the chant: he has stopped (CP13: it ran on under the decision)
      roomCtl.smokeStraight(true);                 // and every sign settles: the table's smoke goes straight up with the fan's air
      herCtl.show(false);
      if (worldSfx) worldSfx('w4rainstop', 0.7);
      after(0.5, () => look('HUSH', 2.8));
      cast.master.look = 1;                        // his eyes open: the kind face he had at the start
      if (kit && kit.pray) kit.pray(false, { secs: 1.4 });   // and his hands come down from the wai (v24.5)
      after(3.4, () => decideBegin(false));
    }

    /* ================================================================ DECIDE */
    function decideBegin(resumed) {
      /* whether he asked Pong: the bookmark carries it (~ask, v24.9); a save from v24.0–v24.8 carried it only in the stock
         book's pages, read here for it (only the yard's asks — who:read was written for everyone) */
      const askedAny = play.asked.size || (kit && kit.ledger && kit.ledger.entries().some(e => /^who:/.test(e.id) && e.id !== 'who:read'));
      bank(askedAny ? W.noteAsked : W.noteNeverAsked);
      setPhase('decide');
      if (resumed) after(0.6, openDecision); else openDecision();
    }

    /* ---------------------------------------------------------------- the frame's share */
    function playTick(now, wdt) {
      unseenTick();
      zoneTick(now);
      if (getState() !== 'play') return;
      turnTick(wdt);
      const inC = worldOf(yaw.position.x) === 'C', inR = worldOf(yaw.position.x) === 'R';
      if (phase === 'arrive' && inC && !play.greeted) {   // (CP13: after the greeting it came back over her for ten seconds)
        const P = cast.pong;
        if (P && P.ready && P.walk) kit.waypoint({ x: P.group.position.x, y: 2.0, z: P.group.position.z });
        else kit.waypoint({ x: cast.noi.group.position.x, y: 2.0, z: cast.noi.group.position.z });
        if (Math.hypot(yaw.position.x - cast.noi.group.position.x, yaw.position.z - cast.noi.group.position.z) < 3.4 && !play.greeted) { kit.waypoint(null); greet(); }
      }
      /* (v24.5, L5-13: the door's own "!" and the called waypoint stood ~48 px apart on a phone — one mark: the waypoint
         only while the door's mark is not drawn on the screen, which the engine does within 16 m) */
      if (phase === 'called' && inC && !wDark && kit && kit.waypoint) {
        const dp = _hv.set(RDOOR.x, 1.6, RDOOR.z - 0.5); camera.updateMatrixWorld(); dp.project(camera);
        const near = Math.hypot(yaw.position.x - RDOOR.x, yaw.position.z - (RDOOR.z - 0.5)) < 15.5;
        /* (v24.24, L3-1: the door's own mark is drawn only while the door is live — the same function decides both) */
        const wp = doorLive() && !(near && dp.z < 1 && Math.abs(dp.x) < 0.95 && Math.abs(dp.y) < 0.95);
        if (wp !== play.doorWp) { play.doorWp = wp; kit.waypoint(wp ? { x: RDOOR.x, y: 1.9, z: RDOOR.z - 0.5 } : null); }
      }
      if (phase === 'consult' && inR && !play.kneeling && matZone.visible && !wDark
          && Math.hypot(yaw.position.x - (RX + CMAT.x), yaw.position.z - CMAT.z) < 0.42) kneel(false);
      if ((phase === 'work' || phase === 'storm') && inR) {
        if (phase === 'work') {
          /* the cloth breathes now and then; his hands move over the mala, so his shadow can be seen to follow late */
          if (dayClock.t >= play.breathNext && chantOver()) { roomCtl.breathe(); if (worldSfx) worldSfx('w4cloth', 0.35); play.breathNext = dayClock.t + 9 + 5 * ((dayClock.t * 7.13) % 1);
                                              after(1.2, () => { play.clothSeen = true; }); }   // (v24.5, L1-5)
          /* (v24.5, L3-8: his hands move over the mala between lines — under one its beads were ducked to nothing) */
          if (dayClock.t >= play.gestNext && dayClock.t >= speak.until && !speak.pending) { personTalk(cast.master, 2.6); if (worldSfx) worldSfx('w4mala', 0.36); play.gestNext = dayClock.t + 7 + 4 * ((dayClock.t * 3.71) % 1);
                                              after(1.0, () => { play.gestSeen = true; }); }   // (v24.5, L1-5)
          /* (v24.5, L1-2: three signs written and she has not been seen — on a phone, whose frame is a third as wide, the
             doorway is 40° off the view the work gives and nothing else changes: the curtain in it stirs in a draught,
             heard from its side, every 11–15 s until he looks that way) */
          if (play.signs.size === 3 && !play.signs.has('her') && !play.herSeen && play.signsOn && !play.busy) {
            if (!play.gustNext) play.gustNext = dayClock.t + 5;
            else if (dayClock.t >= play.gustNext) {
              roomCtl.gust();
              const rel = angTo(yaw.rotation.y, Math.atan2(-(RX + RMC.CURT.x0 + 0.37 - yaw.position.x), -(RM.z0 - yaw.position.z)));
              if (worldSfx) worldSfx('w4cloth', 0.55, 0.85, Math.max(-0.9, Math.min(0.9, -Math.sin(rel) * 0.9)));
              play.gustNext = dayClock.t + 11 + 4 * ((dayClock.t * 5.17) % 1);
            }
          }
          if (!play.herSeen && (her.k > 0.45 || (cast.her && cast.her.failed))) play.herSeen = true;   // (CP13: her model failed — the doorway is still the sign)
          herPosSync();
        }
      }
    }

    /* ---------------------------------------------------------------- the hotspots */
    const near = (P, dy = 1.1) => ({ x: P ? P.group.position.x : 0, y: (P ? P.group.position.y : 0) + dy, z: P ? P.group.position.z : 0 });
    /* does the ground segment (ax, az)→(bx, bz) pass through the box { x0, x1, z0, z1 }? (a slab test) */
    function segBox(ax, az, bx, bz, B2) {
      let t0 = 0, t1 = 1;
      for (const [p, d, lo, hi] of [[ax, bx - ax, B2.x0, B2.x1], [az, bz - az, B2.z0, B2.z1]]) {
        if (Math.abs(d) < 1e-9) { if (p < lo || p > hi) return false; continue; }
        let u0 = (lo - p) / d, u1 = (hi - p) / d; if (u0 > u1) [u0, u1] = [u1, u0];
        t0 = Math.max(t0, u0); t1 = Math.min(t1, u1); if (t0 > t1) return false;
      }
      return true;
    }
    /* the one question, on Pong where he waits by the steps: a press on what is looked at (v21.9), in a cone narrow
       enough that the door beside him keeps the badge when the reticle is on the door (v24.9) */
    const askSpot = (Pf, prompt) => {
      const pos = { x: 0, y: 0, z: 0 };
      return { id: 'ask-pong', get pos() { const P = Pf(); const p = near(P, 1.15); pos.x = p.x; pos.y = p.y; pos.z = p.z; return pos; },
               radius: 4.2, aim: 0.16, pressAim: true, markY: 0.8, prompt, enabled: askOpen,   // (his "!" over his head: standing, 0.42 put it on his face)
               onInteract() { return askPong(); } };
    };
    /* (v24.24, Chad: "the four objectives are very hard to find, the trigger area is too small") a tap within 16 % of the
       screen's short side of a sign presses it — twice the old reach, a thumb's width on his phone — and it is the open sign
       NEAREST the finger that answers, so two wider circles never hand a tap to the wrong one (the engine takes the first
       spot that says yes) */
    const SIGN_TAP = 0.16;
    const signAt = (p) => { camera.updateMatrixWorld(); _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 ? [(_hv.x * 0.5 + 0.5) * innerWidth, (-_hv.y * 0.5 + 0.5) * innerHeight] : null; };
    const signHit = (key) => (x, y) => {
      let best = null, bd = Math.min(innerWidth, innerHeight) * SIGN_TAP;
      for (const k of Object.keys(SIGN_POS)) {
        if (!signOpen(k)) continue;
        const q = signAt(SIGN_POS[k]()); if (!q) continue;
        const d = Math.hypot(x - q[0], y - q[1]); if (d < bd) { bd = d; best = k; }
      }
      return best === key;
    };
    /* a tap on a spot's own "!" (or on the thing under it) presses it: the door and the tray answer a finger as the people
       do (CP8, the phone probe: the mark over the door took no tap — only the badge at the foot of the screen did) */
    const markHit = (posF, markY, frac = 0.09) => (x, y) => { const p = posF(); camera.updateMatrixWorld();
      return [p.y, p.y + markY].some((py) => { _hv.set(p.x, py, p.z).project(camera);
        return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < Math.min(innerWidth, innerHeight) * frac; }); };
    const smokePos = { x: RX + RMC.INC.x - 0.09, y: RMC.LOWT.top + 0.3, z: RMC.INC.z + 0.06 };
    const clothPos = { x: RX + RMC.BOWL.x, y: RMC.LOWT.top + 0.15, z: RMC.BOWL.z };
    const shadowPos = { x: RX + 0, y: 1.62, z: WALL_Z };
    const SIGN_POS = { smoke: () => smokePos, cloth: () => clothPos, shadow: () => shadowPos, her: () => herPos };
    const hotspots = [
      askSpot(() => cast.pong, W.hotPong),
      { id: 'tree', pos: { x: CMP.TAKHIAN.x, y: 1.5, z: CMP.TAKHIAN.z + 0.9 }, radius: 12, aim: 0.22, pressAim: true, mark: false, prompt: W.hotTree,
        enabled: () => !play.tree && !play.busy && phase === 'called' && worldOf(yaw.position.x) === 'C'
                       && !segBox(yaw.position.x, yaw.position.z, CMP.TAKHIAN.x, CMP.TAKHIAN.z + 0.9, CMP.ROOMX),   // (CP13: offered through the room's walls)
        onInteract() { return treeLook(); } },
      { id: 'door', pos: { x: RDOOR.x, y: 1.6, z: RDOOR.z - 0.5 }, radius: 3.2, prompt: W.hotDoor,
        hits: markHit(() => ({ x: RDOOR.x, y: 1.6, z: RDOOR.z - 0.5 }), 0.55),
        enabled: () => doorLive(),   // (v24.9: not while Pong is being asked; offered once he stands at the steps — calledBegin)
        onInteract() { return enterRoom(); } },
      /* the glowing place on the floor IS the mat's mark (CP8, by photograph: the engine's "!" floated at chest height over
         it and read as a mark on the far wall; the anchor stays at 1.0 so the badge is offered from the door) */
      { id: 'mat', pos: { x: RX + CMAT.x, y: 1.0, z: CMAT.z }, radius: 2.2, prompt: W.hotMat, mark: false,
        enabled: () => worldOf(yaw.position.x) === 'R' && phase === 'consult' && !play.kneeling && !wDark,   // (v24.24, L3-4: not in the arrival's black)
        onInteract() { return kneel(false); } },
      { id: 'offer', get pos() { const t = TRAY_W(); return { x: t.x, y: 0.2, z: t.z }; }, radius: 2.2, prompt: W.hotOffer, markY: 0.22, anyView: true,
        hits: markHit(() => { const t = TRAY_W(); return { x: t.x, y: 0.2, z: t.z }; }, 0.22),
        enabled: () => worldOf(yaw.position.x) === 'R' && phase === 'items' && play.offerOn && !play.offered,
        onInteract() { return offer(); } },
      /* (v24.24: the aim cones wider — 0.17/0.15/0.30/0.24 rad, hard to find, Chad — where two now overlap the engine gives
         the press to the one the reticle is nearer, by fraction of its cone) */
      { id: 'sign-smoke', pos: smokePos, radius: 4, aim: 0.3, pressAim: true, mark: false, prompt: W.lookSmoke,
        hits: signHit('smoke'), enabled: () => signOpen('smoke'), onInteract() { return sign('smoke'); } },
      { id: 'sign-cloth', pos: clothPos, radius: 4, aim: 0.28, pressAim: true, mark: false, prompt: W.lookCloth,
        hits: signHit('cloth'), enabled: () => signOpen('cloth'), onInteract() { return sign('cloth'); } },
      { id: 'sign-shadow', pos: shadowPos, radius: 4, aim: 0.42, pressAim: true, mark: false, prompt: W.lookShadow,
        hits: signHit('shadow'), enabled: () => signOpen('shadow'), onInteract() { return sign('shadow'); } },
      { id: 'sign-her', pos: herPos, radius: 5, aim: 0.36, pressAim: true, mark: false, prompt: W.lookHer,
        hits: signHit('her'), enabled: () => signOpen('her'), onInteract() { return sign('her'); } }
    ];

    /* ------------------------------------------------------------- the frame */
    let castLast = 0;
    function updateNotes(dt, t) {
      const now = wallNow();
      /* (v24.5, L1-7: the cast's walks and turns and his own auto-turns on the chapter clock's cap, half a second a frame —
         clamped to a tenth, below ten frames a second everyone walked and turned slow, and a hot phone's storm waited on a
         turn three times its length; every ease here is stable at any step) */
      const raw = castLast ? Math.max(0, now - castLast) : 0, wdt = Math.min(0.5, raw); castLast = now;
      domeFrame(now);
      glowFrame(now);                                     // (v24.27) the palm fronds' own glow, held to the light
      roomFrame(now);
      peopleTick(now, wdt);                               // the cast's clocks run in films too (v5.19): only their looks wait for play
      dogTick(now, wdt);                                  // (v24.13) the dog's, likewise
      herFrame(now, wdt);
      shadowFrame(now);
      yardFrame(now);
      shopFrame(now);
      taxiFrame(now);
      cabFrame(now);
      const st = getState();
      mixBeds(Math.min(1, raw), st);                   // the beds' ease on the unclamped wall step (CP13: at 2 fps "all at once" took 5 s)
      const live = st === 'play' || st === 'unlock' || st === 'choose';
      if (!booted && !preplaced && kit) {
        const w0 = preStage(kit.getPhase());
        if (w0) preplaced = w0;
      }
      /* the chant goes on, murmured, under the signs and the storm — and under the stock book and the pause menu, which
         stop the chapter's clock and not its sounds (v24.5, L3-5: re-cued in play only, a take that ended under a ledger
         page left the room without its chant until the book closed) */
      if (booted && (phase === 'work' || phase === 'storm') && worldOf(yaw.position.x) === 'R' && play.chantNext && now >= play.chantNext
          && (live || st === 'ledger' || st === 'menu' || st === 'inventory' || (st === 'cine' && FL.key === 'storm'))) {   // (v24.24, L2-3: and under the storm film — he chants in its close shot)
        sfxReady('fm1chant2', 0.5, d => play.chants.push(d)); play.chantNext = now + (SECS.fm1chant2 || 40);
      }
      if (!live) { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
      /* (v24.5, L3-4: a voice plays on under a panel — the book, the menu, the bag — while the chapter's clock stands still,
         so a line booked as the panel opened was "still being said" for its whole length after it closed: a dead gap before
         the next beat. Its booking comes forward by the time the panel was up, as far as the voice's own end and never a
         gap's — e3c3's v21.21 law) */
      if (pausedAt) {
        const away = Math.max(0, now - pausedAt); pausedAt = 0;
        if (speak.voiceTo > dayClock.t) { const cut = Math.min(away, speak.voiceTo - dayClock.t); speak.until -= cut; speak.voiceTo -= cut; }
      }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) {
        booted = true;
        applyPhase(kit ? kit.getPhase() : null);
      }
      runTodo(); runSpeak(); runQueue();
      playTick(now, wdt);
    }
    /* ---- THE BEDS (CP11, §9.3): each set by the world he is in, the hour and the storm, and eased — a world's sound
       comes and goes over about a second, the after-rain over a few. The YARD by the hour (the light's preset: the
       insects thin as the storm comes; the paddies grow toward dusk) and, until v29.1, the luk thung RADIO in the stilt
       house, louder as he nears it (the lamps' falloff, v21.17: gone at R112); the ROOM's fan and tube on the room's own power, the RAIN on its zinc
       as the room's rain (light, then the downpour), and after the storm THE HUSH: nothing, then the after-rain's frogs
       and drips. In a film the beds go down: every film cues its own sound, written to its pictures. The order is
       DATA.ambience.beds'. */
    /* (v24.34) THE MUSIC IN PLAY, two beds of it: the yard's under the arrival and the call (until v29.1 it gave way to
       the stilt house's radio as he neared it; since R112 a dark one, steady over the whole yard, the radio gone), the room's under the consultation and the offering — and
       never under the chant or the storm, whose own sounds are the music then (the chant; the drone) — then low under the
       decision, coming in with the after-rain. Each eases over 2.5 s, as the after-rain does: music that cuts in or out
       with a step is heard as a mistake. MUS is each bed's level, priced against the voices (masters/v24.34/make.sh). */
    /* (v29.1, R112) the yard's dark bed is -21.5 LUFS as built (the khaen's was -17.7): 0.59 plays it where the khaen
       played, -26.1 LUFS, ~10 dB under the cast's speech before the duck (masters/v29.1/make.sh) */
    const MUS = { yard: 0.59, room: 0.23, decide: 0.5 };
    const bedMix = { yard: 0, paddy: 0, room: 0, rainl: 0, rainh: 0, after: 0, yardmus: 0, roommus: 0 };
    const bedStep = (v, a, b) => { const u = v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); return u * u * (3 - 2 * u); };
    function mixBeds(wdt, st) {
      if (!(wdt > 0)) return;
      const want = { yard: 0, paddy: 0, room: 0, rainl: 0, rainh: 0, after: 0, yardmus: 0, roommus: 0 };
      const w = worldOf(yaw.position.x);
      /* (v24.12: the storm film keeps the room's beds — it is the storm itself, the rain on the zinc at its loudest; every
         other film cues its own sound) */
      if (st !== 'cine' || FL.key === 'storm') {
        if (w === 'C') {
          const late = lookName === 'YARD2' ? 2 : lookName === 'YARD1' ? 1 : 0;
          want.yard = [0.3, 0.26, 0.2][late];
          want.paddy = [0.08, 0.13, 0.18][late];
          /* (v29.1, R112: the dark music the whole yard over, the radio gone from the stilt house) */
          want.yardmus = MUS.yard;
          if (play.called) want.rainl = 0.2;          // the first drops on the sala's roof as his number comes (CP13: silent)
        } else if (w === 'R') {
          const rk = room.rainK || 0;
          want.room = 0.22 * Math.max(room.fanSpeed || 0, room.tubeK || 0);
          want.rainl = 0.5 * Math.min(1, rk / 0.3) * (1 - 0.8 * bedStep(rk, 0.6, 1));
          /* (CP12, priced against the voices: at 0.55 the downpour, the room and the drone summed to −20 dBFS in the band
             a voice lives in, and Pong's whisper had 5 dB over it through the duck; at 0.40 it has 8, the cast's speech 12) */
          want.rainh = 0.40 * bedStep(rk, 0.55, 1);
          /* on WALL time (CP13: the chapter clock stands still under the decision, so the after-rain never came) */
          if (phase === 'decide' && rk < 0.02) { if (hushAt < 0) hushAt = wallNow(); } else hushAt = -1;
          want.after = hushAt >= 0 && wallNow() - hushAt > 2.5 ? 0.3 : 0;
          want.roommus = phase === 'consult' || phase === 'items' ? MUS.room : phase === 'decide' && want.after > 0 ? MUS.room * MUS.decide : 0;
        }
      }
      for (const k in bedMix) bedMix[k] += (want[k] - bedMix[k]) * (1 - Math.exp(-wdt / (k === 'after' || k === 'yardmus' || k === 'roommus' ? 2.5 : 0.9)));
      const B = DATA.ambience.beds;
      B[0][1] = bedMix.yard; B[1][1] = bedMix.paddy; B[2][1] = bedMix.room; B[3][1] = bedMix.rainl;
      B[4][1] = bedMix.rainh; B[5][1] = bedMix.after; B[6][1] = bedMix.yardmus; B[7][1] = bedMix.roommus;
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* ------------------------------------------------------------ a resume (§10.1) */
    /* A CONTINUE IS PLACED BEFORE THE CARD (the v4.8 contract): under the chapter card the saved moment's picture is set —
       where he is, the light, the board, who sits where, his kneel and the room's state — so the card's dissolve shows the
       moment and nothing jumps when play begins (CP13: only the room's door was placed, so a wait showed the yard at noon
       with Pong at the gate, and a storm showed the room lit from the door, then everything moved). applyPhase does it all
       again on the first live frame, and every part of it is idempotent. */
    /* a bookmark read once (v24.9): its phase, its own tag, and whether he asked Pong (~ask). A save from v24.0–v24.8 in
       the queue ('wait:joy,pong;n12;mlim') lands at the door, with Pong asked if its list says so; an old day mark
       ('~fri', the birthday pick that went) is read and let go */
    function readMark(p0) {
      const t = String(p0 || '').split(':'), old = t[0] === 'wait';
      let p = old ? 'called' : t[0];
      if (!PHASES.includes(p)) p = 'arrive';
      let tag = t.slice(1).join(':'), asked = false;
      const di = tag.indexOf('~');
      if (di >= 0) { asked = tag.slice(di + 1) === 'ask'; tag = tag.slice(0, di); }
      if (old) { asked = tag.split(';').some(part => !/^[nm]/.test(part) && part.split(',').includes('pong')); tag = ''; }
      return { p, tag, asked };
    }
    /* he stands by the sala's front, turned to the master's door with Pong beside its steps */
    const YARD_AT = { x: 3.1, z: 3.8, yaw: -0.45, pitch: -0.05 };
    function preStage(p0) {
      const { p, tag } = readMark(p0);
      if (p === 'called') {
        yaw.position.x = YARD_AT.x; yaw.position.z = YARD_AT.z; yaw.rotation.y = YARD_AT.yaw; pitch.rotation.x = YARD_AT.pitch;
        look('YARD2', 0); boardSet(14);
        if (kit && kit.rain) kit.rain(0.12, { secs: 0, len: 0.5 });   // (v24.24, L1-4: the drizzle already falling under the card)
        whenReady(cast.pong, (P) => { if (!booted) { personPut(P, PONG_DOOR.x, PONG_DOOR.z, PONG_DOOR.ry); seatNow(P, false); } });
        return 'C';
      }
      const RA = resumeAt(p0);
      if (!RA) return '';
      if (p === 'work' || p === 'storm') warmWork();   // (v24.5, L3 P2: under the card — the storm's first thunder was asked for on the first live frame)
      if (p === 'storm' || p === 'decide') warmEndings();   // (v24.24, L1-2: an ending picked at once after a Continue had its first cues still decoding)
      placeIn('R');
      if (p === 'consult') return 'R';
      slateWrite(true);                            // (v24.24, L1-4: his chalk there under the card, not after it)
      yaw.position.x = RX + CMAT.x; yaw.position.z = CMAT.z; yaw.rotation.y = faceMaster(); pitch.rotation.x = -0.06;
      if (kit) kit.pose('lying', { y: KNEEL.y, yaw: faceMaster(), span: KNEEL.span, pitchLo: KNEEL.lo, pitchHi: KNEEL.hi, secs: 0.05 });
      const bagged = PIECES.find(k => kit && kit.has && kit.has(k)) || '';
      play.item = p === 'items' && PIECES.includes(tag) ? tag : bagged;     // the piece he took is not on the tray
      if (p !== 'items') play.offered = true;
      trayShow(true);
      if (p === 'items') return 'R';
      roomCtl.candles(true, 0.01);
      if (p === 'work') { roomCtl.rain(0.7, 0.01); prayOn(true); return 'R'; }   // (v24.24, L1-4: and his wai)
      if (p === 'storm' && tag !== 'done') { roomCtl.rain(1, 0.01); roomCtl.tube(false); look('DARK', 0); return 'R'; }
      roomCtl.tube(false); roomCtl.rain(0, 0.01); roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); roomCtl.smokeStraight(true);
      room.fanSpeed = 0;                           // (v24.24, L1-4: the power is out — the fan was seen turning down after the card)
      look('HUSH', 0);
      return 'R';
    }
    function resumeAt(p0) {
      const { p, tag } = readMark(p0);
      if (PHASES.indexOf(p) >= PHASES.indexOf('consult')) return { w: 'R', at: p, tag };
      return null;
    }
    /* A CONTINUE LANDS WHERE A RELOAD WOULD (§10.1): each phase's receipt is in its string — whether he asked Pong (~ask),
       the piece he took (items:takrut), the signs he has noticed (work:smoke,her) — and the world, the people and the room
       are put as that moment had them */
    const seatNow = (P, on) => { if (!P) return; P.seated = !!on; P.sitW = on ? 1 : 0; P.sitOff = null; P.walk = null; };
    function yardResume() {
      yaw.position.x = YARD_AT.x; yaw.position.z = YARD_AT.z; yaw.rotation.y = YARD_AT.yaw; pitch.rotation.x = YARD_AT.pitch;
      if (kit) kit.pose('standing', { secs: 0.05 });
      look('YARD2', 0); boardSet(14);
      play.greeted = true;
      calledBegin(true);
    }
    function applyPhase(p0) {
      const { p, tag, asked } = readMark(p0);
      /* (v24.24, L1-3: a v24.0–v24.8 save at the door asked Pong in the stock book's page, never in the mark) */
      if (asked || (kit && kit.ledger && kit.ledger.entries().some(e => e.id === 'who:pong'))) play.asked.add('pong');   // (before any bookmark is written again: setPhase carries it on)
      if (p === 'arrive') { arriveBegin(); return; }
      if (p === 'called') { play.called = true; yardResume(); return; }
      /* the room */
      if (!(p === 'decide' || (p === 'storm' && tag === 'done'))) warmWork();   // (v24.24, L1-2: not once the work is over)
      const bagged = ['nangkwak', 'takrut', 'phayant'].find(k => kit && kit.has && kit.has(k));
      if (p === 'items') { if (['nangkwak', 'takrut', 'phayant'].includes(tag)) play.item = tag; else if (bagged) play.item = bagged; }
      if (p === 'work' || p === 'storm' || p === 'decide') { play.item = bagged || ''; play.offered = true; }
      if (p === 'work') for (const k of tag.split(',')) if (SIGN[k]) play.signs.add(k);
      if (p === 'storm' || p === 'decide') for (const k of Object.keys(SIGN)) play.signs.add(k);
      toWorld('R', true, p, tag);
      if (p === 'consult') { consultBegin(true); return; }
      slateWrite(true);                            // the reading was given: his slate has its chalk (v24.9: no birthday pick)
      kneel(true);
      if (p === 'items') { itemsBegin(true); return; }
      trayShow(true);
      if (p === 'work') { workBegin(true); return; }
      roomCtl.candles(true, 0.01);
      if (p === 'storm' && tag !== 'done') { cast.master.look = 0; play.chantNext = wallNow() + 0.5; stormBegin(true); return; }   // (CP13: his eyes shut for the chant, and the chant under it)
      /* decide: the room as the storm left it */
      roomCtl.tube(false); roomCtl.rain(0, 0.01); roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); roomCtl.smokeStraight(true);
      room.fanSpeed = 0;
      look('HUSH', 0);
      decideBegin(true);
    }

    /* ====================================================== THE FILMS (CP9 · §4.0, §4.7, §4.8)
       The opening film, the four endings and the coda they share. Every picture is a function of the film's clock (v19.5's
       law; e3c5's shape): each film below the build holds only its cues and its fades, and one track calls
       films.frame(key, t) here — so a seek, a skip and a slow phone land on the same frame. A person's PLACE is the
       clock's (fPut, fWalk); only his gait and his talk ease on wall time, and he talks while a line of his plays (read off
       the film's own cues). The light follows the shot and is set when it changes. Every person is the cast, never a block
       figure (v21.16); every prop is this chapter's own. */
    const FL = { key: '', lit: '', stings: [], api: null, hand: null, shopOn: false, once: new Set() };
    const DUSK_SKY = new THREE.Vector3();
    const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smo = (k) => k * k * (3 - 2 * k), sgk = (t, a, b) => c01((t - a) / (b - a));
    const lp = (a, b, k) => a + (b - a) * k, lp3 = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)];
    const isNarrow = () => camera.aspect < 1;
    const _ffv = new THREE.Vector3(), _ffv2 = new THREE.Vector3();
    function fLook(name, secs = 0) { if (FL.lit !== name) { FL.lit = name; look(name, secs); } }
    /* a take played ONCE at a moment of the film's clock (v24.5): it was a window of a tenth of a second, and the film's
       clock steps up to half a second a frame — on a slow phone the window was stepped over and the gesture never played
       (Pa Noi's guavas in A, her card in B, her wave in C). Fired on the first frame at or past the moment, once a run,
       and not when a seek lands well past it */
    function onceAt(id, t, at, fn, span = 1.5) { if (t >= at && t < at + span && !FL.once.has(id)) { FL.once.add(id); fn(); } }
    function fLens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    function camAt(p, q, roll = 0) {
      yaw.position.set(p[0], p[1], p[2]);
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
      camera.rotation.z = roll;
      if (worldOf(p[0]) === 'S' || worldOf(p[0]) === 'R') stockLod();   // (v24.22) the stock's levels for THIS frame's lens, never the last one's (v24.36: the samnak's cabinets too)
    }
    /* where his FACE is, for a lens to frame: the head bone is the skull's base, 9 cm under the eyes, and a shot aimed
       at it put the eyes at the top of a phone's frame and cut them in the cab (CP9, by photograph) */
    function faceOf(P, fb) { const h = headOf(P, null); return h ? [h[0], h[1] + 0.08, h[2]] : fb; }
    /* where a person's head is (his look's target), or a fallback point */
    function headOf(P, fb) { if (P && P.ready && P.head && P.group.visible) { P.head.getWorldPosition(_ffv); return [_ffv.x, _ffv.y, _ffv.z]; } return fb; }
    function handOf(P, re) {
      if (!P || !P.ready || !P.model) return null;
      /* (v24.32: kept per hand — one cached bone answered every hand asked for after the first) */
      const hb = P.handBones || (P.handBones = {});
      if (!hb[re.source]) P.model.traverse(b => { if (b.isBone && re.test(b.name) && !hb[re.source]) hb[re.source] = b; });
      return hb[re.source] ? hb[re.source].getWorldPosition(new THREE.Vector3()) : null;
    }
    /* a person at a mark (a cut), standing or seated */
    function fPut(P, x, z, ry, o = {}) {
      if (!P || !P.ready) return;
      P.walk = null; P.filmWalk = 0; P.sitOff = null; P.group.visible = true;
      P.group.position.set(x, o.y != null ? o.y : (P.o.ground ? P.o.ground(x, z) : P.group.position.y), z);
      if (ry != null) { P.group.rotation.y = ry; P.turnTo = null; }
      if (o.seated != null && P.seated !== !!o.seated) seatNow(P, o.seated);
    }
    const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
    function pathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
    function pathAt(pts, s) {
      for (let i = 1; i < pts.length; i++) {
        const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        if (s <= d || i === pts.length - 1) { const f = d > 1e-6 ? c01(s / d) : 1; return [lp(pts[i - 1][0], pts[i][0], f), lp(pts[i - 1][1], pts[i][1], f)]; }
        s -= d;
      }
      return pts[0].slice();
    }
    /* a point `d` metres on from arc length `s`, carried straight on past the path's end (v24.5, L5-12: a walk looking 3 m
       ahead along its own path met its look at the path's end, and the view dived 45–84° in the last moments before the cut) */
    function pathAhead(pts, s, d) {
      const L = pathLen(pts); if (s + d <= L) return pathAt(pts, s + d);
      const a = pts[pts.length - 2], b = pts[pts.length - 1], dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz) || 1, over = s + d - L;
      return [b[0] + dx / n * over, b[1] + dz / n * over];
    }
    /* (v24.32) A WALK THE EYE CAN BEAR (Chad, of ending A: "when the camera tracks pong walking out, it is extremely jerky
       and awkward"). Measured on a phone (tools/probes/camtrack.mjs): the eye ran 15 m in six seconds round a path of
       straight legs — 3.8 m/s at its peak, a jog — so close behind Pong that his back filled a phone's frame, its view on
       his head (which bobs with his gait): it turned up to 168° a second, and 74 of its 180 frames changed their turn faster
       than 400°/s². A walk now is a smooth curve through its points (centripetal Catmull-Rom, sampled once at even
       spacing), walked at a man's pace from a standstill (walkS: 1.35 m/s, reached over its first second), with a step's
       bob counted from the ground covered (a step of 0.72 m) and a view on a point that does not bob. Every value a pure
       function of the film's clock (v6.4). */
    function walkCurve(pts, n = 64) {
      const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
      return c.getSpacedPoints(n).map(v => [v.x, v.z]);
    }
    const walkS = (t, t0, v = 1.35, acc = 1.0) => { const u = Math.max(0, t - t0); return u < acc ? v * u * u / (2 * acc) : v * (u - acc / 2); };
    const walkV = (t, t0, v = 1.35, acc = 1.0) => { const u = Math.max(0, t - t0); return u < acc ? v * u / acc : v; };
    /* a person carried along a curve to arc length s at speed v (his heading the curve's, his gait at its speed) */
    function walkOn(P, pts, s, v) {
      if (!P || !P.ready) return;
      const L = pathLen(pts), a = pathAt(pts, Math.min(L, s)), f = pathAhead(pts, s, 0.5), b = pathAt(pts, Math.max(0, s - 0.5));
      P.walk = null; P.sitOff = null; P.group.visible = true;
      if (P.seated || P.sitW > 0) seatNow(P, false);
      P.group.position.set(a[0], P.o.ground ? P.o.ground(a[0], a[1]) : P.group.position.y, a[1]);
      if (v > 0.02 || s > 0.001) { const dx = f[0] - b[0], dz = f[1] - b[1];      // (v35.0: `s`: on the cut's own picture he stood facing the way he had come)
        if (dx * dx + dz * dz > 1e-6) { P.group.rotation.y = Math.atan2(dx, dz); P.turnTo = null; } }
      P.filmWalk = v;
    }
    /* (v24.32) an aim eased from one target to another by its DIRECTION, never by sliding the point: a point slid from a
       near target to a far one turns the view fastest at its near end — ending B's turn from Pa Noi 1.7 m off to the gate
       17 m off peaked at 101°/s and jerked at its start (camtrack). The two directions from the eye, slerped, turn at the
       ease's own rate. Answers a point 10 m out along the eased direction, for camAt */
    const _aeA = new THREE.Vector3(), _aeB = new THREE.Vector3(), _aeQ = new THREE.Quaternion(), _aeK = new THREE.Quaternion();
    function aimEase(eye, a, b, k) {
      _aeA.set(a[0] - eye[0], a[1] - eye[1], a[2] - eye[2]).normalize();
      _aeB.set(b[0] - eye[0], b[1] - eye[1], b[2] - eye[2]).normalize();
      _aeQ.setFromUnitVectors(_aeA, _aeB);
      _aeK.identity().slerp(_aeQ, c01(k));
      _aeA.applyQuaternion(_aeK);
      return [eye[0] + _aeA.x * 10, eye[1] + _aeA.y * 10, eye[2] + _aeA.z * 10];
    }
    /* (v24.32) a turn of the look by its own two angles — the bearing turned the way `side` says (+1 the way the bearing
       grows, −1 the other, 0 the shorter way) and the pitch between — for a turn of about a half circle (a look back
       over the shoulder, a turn round to walk on), where the shorter way round flips as the eye walks and a slerp may go
       over the top. Answers a point 10 m out, for camAt */
    function aimTurn(eye, a, b, k, side = 0) {
      const bA = Math.atan2(a[0] - eye[0], a[2] - eye[2]), bB = Math.atan2(b[0] - eye[0], b[2] - eye[2]);
      const pA = Math.atan2(a[1] - eye[1], Math.hypot(a[0] - eye[0], a[2] - eye[2]));
      const pB = Math.atan2(b[1] - eye[1], Math.hypot(b[0] - eye[0], b[2] - eye[2]));
      let d = angTo(bA, bB);
      if (side > 0 && d < 0) d += Math.PI * 2; else if (side < 0 && d > 0) d -= Math.PI * 2;
      const kk = c01(k), br = bA + d * kk, pt = lp(pA, pB, kk);
      return [eye[0] + Math.sin(br) * Math.cos(pt) * 10, eye[1] + Math.sin(pt) * 10, eye[2] + Math.cos(br) * Math.cos(pt) * 10];
    }
    /* the eye walking a curve: its place at arc length s, the step's bob (once a step, from the ground covered) and the
       stride's sway (once a stride, across the way), both in proportion to the pace; `ground` its floor */
    function walkEye(pts, s, v, ground) {
      const L = pathLen(pts), a = pathAt(pts, Math.min(L, s)), f = pathAhead(pts, s, 0.6);
      const k = Math.min(1, v / 1.35), ph = s / 0.72 * Math.PI * 2;
      const dx = f[0] - a[0], dz = f[1] - a[1], n = Math.hypot(dx, dz) || 1, sway = 0.006 * k * Math.sin(ph / 2);
      return [a[0] - dz / n * sway, ground(a[0], a[1]) + 1.62 + 0.012 * k * (1 - Math.cos(ph)) / 2, a[1] + dx / n * sway];
    }
    /* a person walked along points by the film's clock: his place at t, his heading the path's (eased over half a metre
       either side, so a corner is walked); the gait plays while he moves (peopleTick reads P.filmWalk, his speed) */
    function fWalk(P, pts, t0, t1, t, o = {}) {
      if (!P || !P.ready) return;
      const L = pathLen(pts), k = sgk(t, t0, t1), s = (o.linear ? k : smo(k)) * L;
      const a = pathAt(pts, s), f = pathAt(pts, Math.min(L, s + 0.5)), b = pathAt(pts, Math.max(0, s - 0.5));
      P.walk = null; P.sitOff = null; P.group.visible = true;
      if (P.seated || P.sitW > 0) seatNow(P, false);
      P.group.position.set(a[0], o.y != null ? o.y : (P.o.ground ? P.o.ground(a[0], a[1]) : P.group.position.y), a[1]);
      const moving = t > t0 && t < t1;
      P.filmWalk = moving ? (L / Math.max(0.2, t1 - t0)) * (o.linear ? 1 : 1.3) : 0;
      if (moving) { const dx = f[0] - b[0], dz = f[1] - b[1]; if (dx * dx + dz * dz > 1e-6) { P.group.rotation.y = Math.atan2(dx, dz); P.turnTo = null; } }
      else if (t >= t1 && o.ry != null) P.group.rotation.y = o.ry;
      else if (t <= t0 && o.ry0 != null) P.group.rotation.y = o.ry0;
    }
    /* (v24.37) the mall's passers-by on a film's clock: each walks its line through its shot and is hidden either side of it
       (and in every shot that is not theirs), so a skip, a seek or a replay lands the same corridor */
    const MALL = { open: [['mallA', [[3.4, 4.15], [-3.4, 4.15]], 2.2, 7.4], ['mallB', [[4.0, 6.9], [-6.0, 6.9]], 25.0, 32.6],
                          ['mallA', [[-6.0, 5.6], [4.0, 5.6]], 25.4, 33.0]],
                   coda: [['mallB', [[-3.4, 4.2], [3.4, 4.2]], CODA.k2 + 0.2, CODA.k2 + 4.6]] };
    function mallPass(scene, t) {
      for (const k of ['mallA', 'mallB']) {
        const P = cast[k]; if (!P) continue;
        const row = (MALL[scene] || []).find(rw => rw[0] === k && t >= rw[2] && t <= rw[3]);
        if (!row || !P.ready) { P.group.visible = false; P.filmWalk = 0; continue; }
        fWalk(P, row[1], row[2], row[3], t, { linear: true });
      }
    }
    /* who is speaking a line of the film's at t: his talking take, read off the film's own cues */
    const SPEAKS = { pg: 'pong', fm: 'master', pn: 'noi' };
    function speakerNow(who) {
      const cand = who === 'pong' ? [cast.pongCab, cast.pongR, cast.pong] : who === 'noi' ? [cast.noi, cast.noiR] : [cast[who]];
      for (const P of cand) {
        if (!P || !P.ready) continue;
        let vis = P.group.visible; for (let q = P.group.parent; vis && q && q !== world; q = q.parent) vis = q.visible;
        if (vis) return P;
      }
      return null;
    }
    function fTalk(t) {
      for (const s of FL.stings) {
        const sp = SPEAKS[String(s.kind).slice(0, 2)]; if (!sp || /chant/.test(s.kind)) continue;
        const d = SECS[s.kind]; if (!d || t < s.at || t > s.at + d) continue;
        const P = speakerNow(sp); if (P) P.talkUntil = wallNow() + 0.25;
      }
    }

    /* ---- the films' props: a stock book he carries (the endings' notes), a pen, the guava bag, the master's card, his
       keys; the shop's own book and pen stand on its counter (World S) */
    function mkBook(parent) {
      const g = new THREE.Group(); g.visible = false; g.userData.dyn = true; parent.add(g);
      const cover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.31), M({ color: 0x2a3a5a, roughness: 0.6 })); cover.position.y = 0.006; g.add(cover);
      const [c, x] = sized(cnv, 1024, 640);
      const t = tex(done(THREE, c, false));
      const pages = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.29), M({ map: t, roughness: 0.85 })); pages.rotation.x = -Math.PI / 2; pages.position.y = 0.0135; g.add(pages);
      return { g, pages, x, t, sig: '', pen: null };
    }
    /* draw a book only when what it shows changes */
    function bookDraw(B, o) {
      const sig = JSON.stringify([o.mode, o.wed == null ? -1 : Math.round(o.wed * 60), o.last || '', o.lastK == null ? -1 : Math.round(o.lastK * 60), o.n || 0]);
      if (sig === B.sig) return B.pen;
      B.sig = sig; B.pen = drawStockPages(B.x, o); B.t.needsUpdate = true;
      return B.pen;
    }
    /* a canvas pixel of a book's pages, in the world */
    function bookPoint(B, px, py) { _ffv2.set((px / 1024 - 0.5) * 0.44, (0.5 - py / 640) * 0.29, 0); B.pages.updateWorldMatrix(true, false); return B.pages.localToWorld(_ffv2.clone()); }
    function mkPen(parent) {
      const pen = new THREE.Group(); pen.visible = false; pen.userData.dyn = true; parent.add(pen);
      const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.14, 8), M({ color: 0x1a2a6a, roughness: 0.3 })); pen.add(b2);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.014, 8), M({ color: 0xc8ccd0, roughness: 0.3, metalness: 0.85 })); tip.position.y = -0.077; tip.rotation.x = Math.PI; pen.add(tip);
      return pen;
    }
    /* the pen held to the page: its nib on `at` (a world point), its body running up and away along `dir` — out of a
       macro's frame toward the hand that holds it, which the frame never shows */
    const _fpu = new THREE.Vector3(0, 1, 0), _fpq = new THREE.Quaternion();
    function penAt(pen, at, dir, lift = 0) {
      const d = _ffv2.set(dir[0], dir[1], dir[2]).normalize();
      _fpq.setFromUnitVectors(_fpu, d); pen.quaternion.copy(_fpq);
      pen.parent.updateWorldMatrix(true, false);
      const w = at.clone().addScaledVector(d, 0.084 + lift);
      pen.position.copy(pen.parent.worldToLocal(w));
      pen.visible = true;
    }
    const fBook = mkBook(world), fPen = mkPen(world);
    /* the shop's book on its counter becomes a drawn one too (the opening's Wednesday, the coda's last line) */
    const sBook = (() => { if (!shop.ledger) return null; const B = mkBook(shop.ledger); B.g.visible = true; B.g.position.y = 0.0005;
      /* turned to read from HIS side of the counter (the film looks down at it over his shoulder; the drawn page's top is
         the book's −z, which faced him), and the first cover and page hidden under the drawn ones (two covers 0.5 mm apart
         fight for the rim) */
      shop.ledger.rotation.y = Math.PI + 0.06;
      for (const ch of shop.ledger.children.slice()) if (ch !== B.g && ch.isMesh) ch.visible = false;
      bookDraw(B, { mode: 'front' }); return B; })();
    /* the guava bag: a white plastic carrier, its handles knotted, green guavas showing through */
    const guava = (() => {
      const g = new THREE.Group(); g.visible = false; g.userData.dyn = true; world.add(g);
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), M({ color: 0xf2f2ee, roughness: 0.35, transparent: true, opacity: 0.62, depthWrite: false }));
      bag.scale.set(1, 1.15, 0.8); bag.position.y = -0.17; g.add(bag);
      const mG = M({ color: 0x8ab048, roughness: 0.55 });
      for (const [x, y, z] of [[-0.05, -0.22, 0.02], [0.05, -0.21, -0.02], [0.0, -0.13, 0.03], [-0.04, -0.1, -0.03], [0.05, -0.12, 0.02]]) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 9), mG); s.position.set(x, y, z); s.scale.set(1, 1.12, 1); g.add(s); }
      for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 12, Math.PI), M({ color: 0xf2f2ee, roughness: 0.4 })); h.position.set(sx * 0.02, -0.03, 0); h.rotation.y = sx * 0.4; g.add(h); }
      return g;
    })();
    /* (v24.32: the master's card — ending B's, given at the door and turned over in the cab — left with them: Chad, "no
       need for the wife to give any business card, and no need to show the card") */
    /* his keys (the coda): a steel ring, three keys, a plain brass fob */
    const keys = (() => {
      const g = new THREE.Group(); g.visible = false; g.userData.dyn = true;
      const mS = M({ color: 0xc8ccd0, roughness: 0.25, metalness: 0.9 }), mB = M({ color: 0xc8a048, roughness: 0.3, metalness: 0.85 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0018, 6, 18), mS); g.add(ring);
      [[0.02, -0.03, 0.3], [-0.006, -0.036, -0.1], [-0.026, -0.028, -0.5]].forEach(([x, y, r]) => {
        const k = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.046, 0.002), mS); k.position.set(x, y, 0); k.rotation.z = r; g.add(k); });
      const fob = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.018, 10), mB); fob.position.set(0.002, -0.022, 0.006); g.add(fob);
      return g;
    })();
    /* (v24.32: ending C's reflection in the glass case — his own dark shape in the coda, a clone of Pong's rig drawn as one
       layer — is gone with the shock it was for: Chad, "No need to have that shadow and no need to have a shocked effect") */
    /* ending C's road: a woman at her stall across from the lane, facing the road (v24.32: no longer turned round as the
       pickup passes, nor looked at — see endC) */
    cast.stall = mkPerson('e4stall', { parent: worldC, x: 44.5, z: 26.55, y: 0.8, ry: 0.12, height: 1.58, sizeTake: 'Idle_7', walk: false,
      posture: 'stand', stand: 'Idle_7', hidden: true, noShadow: true, noMip: true });

    /* a person looking at the lens in a film: the look is the FILM's, so it is on at once (a seek or a skip lands on it —
       CP9, by photograph: a seek arrived before Pong's eased look had turned his head, and he talked to the ceiling) and
       the neck may turn as far as a seated man turns to the person beside him; off, he goes back to what he watched */
    function gaze(P, on, neck = 1.25) {
      if (!P) return;
      if (on) { P.lookAt = camera; P.neck = neck; P.lookHold = true; }
      else if (P.lookAt === camera) { P.lookAt = P.lookHome || null; P.neck = null; }
    }
    /* (v24.5: at the wheel the client sits 91° to Pong's side, past the 72° a gaze may turn — so every look across was
       his neck at its limit, chin up, still 19° short of the lens. A driver glances: 54°, his chest a little, his eyes on
       the road's side of the passenger) */
    const CAB_GLANCE = 0.95;
    const SHELTER_RY = Math.PI + 0.75;                    // Pong on the shelter's bench in ending D, turned 43° toward the client
    /* a thing held in his right hand, in the hands' own pass (kit.hold's place: the palm, noteProp's frame) */
    const PALM = [0.012, -0.052, -0.148], _hhv = new THREE.Vector3();
    function handHold(obj, o = {}) {
      const A = FL.api; if (!A || !A.armR) return;
      if (FL.hand && FL.hand !== obj) { A.armR.remove(FL.hand); FL.hand.visible = false; }
      if (!obj) { FL.hand = null; return; }
      if (obj.parent !== A.armR) { if (obj.parent) obj.parent.remove(obj); A.armR.add(obj); }
      obj.position.set(PALM[0] + (o.dx || 0), PALM[1] + (o.dy || 0), PALM[2] + (o.dz || 0));
      obj.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
      /* a thing he LOOKS AT in his hand faces the lens (the card): its front turned onto the hands' camera, then tipped
         back by `tilt` and turned over by `flip` about its own upright (CP9, measured: held at a fixed turn in the arm's
         frame the card stood EDGE-ON to the lens — its face 87° off the line of sight — in every grip, and no photograph
         of either card shot ever showed it) */
      /* `lens`: placed from the PALM in the lens's own frame (metres: +x right, +y up, −z ahead), so a thing held up out
         of a closed hand stands where the screen needs it whichever grip and depth the hand is at */
      if (o.lens && A.vmCam) {
        A.armR.updateWorldMatrix(true, false); A.vmCam.updateMatrixWorld();
        const pw = A.vmCam.worldToLocal(A.armR.localToWorld(_hhv.set(PALM[0], PALM[1], PALM[2])));
        pw.x += o.lens[0]; pw.y += o.lens[1]; pw.z += o.lens[2];
        obj.position.copy(A.armR.worldToLocal(A.vmCam.localToWorld(pw)));
      }
      /* `screen`: [x, y, depth] — at that point of THIS screen (−1…1 across and up) that many metres from the lens: a
         thing he holds up to read stands where every screen shape sees it, just above the hand that holds it */
      if (o.screen && A.vmCam) {
        A.armR.updateWorldMatrix(true, false); A.vmCam.updateMatrixWorld();
        const [nx, ny, d] = o.screen, th = Math.tan(A.vmCam.fov * Math.PI / 360);
        _hhv.set(nx * d * th * A.vmCam.aspect, ny * d * th, -d);
        obj.position.copy(A.armR.worldToLocal(A.vmCam.localToWorld(_hhv)));
      }
      if (o.face && A.vmCam) {
        A.vmCam.updateMatrixWorld(); obj.lookAt(_hhv.setFromMatrixPosition(A.vmCam.matrixWorld));
        if (o.tilt) obj.rotateX(o.tilt);
        if (o.flip) obj.rotateY(o.flip);
      }
      obj.visible = true; FL.hand = obj;
      if (A.handsRoot) A.handsRoot.visible = true;
      A.armR.visible = true;
    }
    /* a thing held IN A GRIP (the coda's keys; the card's until v24.32): the hand-pose library's closed grip, drawn at exactly k each frame it is wanted
       (a scene's own pose, api.handPose) — the walking hand has its index out, and a card held there read as a pointing
       hand beside a card (CP9, by photograph); `gripOff` writes the walking rest back once */
    function gripOn(p) { const A = FL.api; if (A && A.handPose) { A.handPose('place', 1, { p: p || 0 }); FL.grip = true; } }
    /* (v24.32: the card's grip, CARD_N, left with the card. The keys keep the same grip and its lessons: on a phone the
       place-grip's forearm was a wall of skin across the frame (CP9, by photograph), so the grip goes lower and deeper by
       the pose's own variable and a thing is held up out of the fist at a point of the screen, handHold's `screen`) */
    /* the keys in the same grip (the coda's K2): the ring just over the fist, the keys across the knuckles — chosen of
       four placements photographed on a phone and a desktop (v24.4, #352: higher, they floated clear of the hand; nearer,
       they hid it) */
    const KEYS_N = { p: 1.6, phone: [0.16, -0.54, 0.38], desk: [0.2, -0.44, 0.40], tilt: -0.3 };
    function gripKeys() {
      gripOn(KEYS_N.p);
      return isNarrow() ? KEYS_N.phone : KEYS_N.desk;
    }
    function gripOff() { const A = FL.api; if (FL.grip && A && A.handPose) A.handPose(null, 0); FL.grip = false; }
    function handFree() {
      const A = FL.api;
      gripOff();
      if (FL.hand && A && A.armR) { A.armR.remove(FL.hand); FL.hand.visible = false; world.add(FL.hand); }
      FL.hand = null;
      /* a film shows his hands only while they hold something or make the wai */
      if (A && A.handsRoot && FL.key && !FL.wai) A.handsRoot.visible = false;
    }
    /* THE WAI in a film (A after the pao, D before he speaks and when the master returns it): the clasp risen from under
       the frame to play's own height (k 0 → 1). The arm's pose is kept and given back when it goes down, and the left
       hand put away, so the next thing he holds is held as before. */
    function waiAt(k) {
      const A = FL.api; if (!A || !A.handsPose || !A.armR) return;
      if (k <= 0.001) {
        if (FL.wai) {
          FL.wai = false;
          A.armR.position.copy(FL.waiPos); A.armR.quaternion.copy(FL.waiQ);
          const L = A.prayerArm && A.prayerArm(); if (L) L.visible = false;
          if (A.handsRoot && !FL.hand && FL.key) A.handsRoot.visible = false;
        }
        return;
      }
      if (!FL.wai) { FL.wai = true; FL.waiPos = A.armR.position.clone(); FL.waiQ = A.armR.quaternion.clone(); }
      if (A.handsRoot) A.handsRoot.visible = true;
      A.handsPose(0, 0, { y: lp(-0.72, -0.33, smo(k)) });
    }

    /* ---- the pickup on the road, by the film's clock: at (x, z), heading `ry`, on the road's dyke or the lane's slope */
    const PICK_Y = (x, z) => (z >= 17.6 && z <= 24.4) ? 0.8 : (z > 13.5 && z < 17.6 && Math.abs(x) < 3.8) ? (z - 13.5) / 4.1 * 0.8 : 0;
    function pickupAt(x, z, ry) {
      const pk = yard.pickup; if (!pk) return;
      const y = PICK_Y(x, z), fx = -Math.sin(ry), fz = -Math.cos(ry);
      const yF = PICK_Y(x + fx * 1.4, z + fz * 1.4), yB = PICK_Y(x - fx * 1.4, z - fz * 1.4);
      pk.position.set(x, y, z); pk.rotation.set(Math.atan2(yF - yB, 2.8), ry, 0, 'YXZ');
      yard.driving = true; driverSync();
    }
    function pickupHome() { const pk = yard.pickup; if (pk) { pk.position.set(CMP.PICKUP.x, 0, CMP.PICKUP.z); pk.rotation.set(0, 0, 0); } yard.driving = false; driverSync(); }
    /* a drive along a path of (x, z) points, eased in and out between t0 and t1 */
    function driveAt(pts, t0, t1, t, o = {}) {
      const L = pathLen(pts), k = sgk(t, t0, t1), s = (o.linear ? k : o.easeOut ? 1 - (1 - k) * (1 - k) : o.easeIn ? k * k : smo(k)) * L;
      const a = pathAt(pts, s), f = pathAt(pts, Math.min(L, s + 1.2)), b = pathAt(pts, Math.max(0, s - 1.2));
      const ry = Math.atan2(-(f[0] - b[0]), -(f[1] - b[1]));
      pickupAt(a[0], a[1], ry);
      return { x: a[0], z: a[1], ry };
    }
    /* the eye of whoever sits in the passenger seat, and a point ahead of it, in the pickup's own frame */
    function cabEye(lx, ly, lz) {
      /* (v24.32) the pickup is always in WORLD C: while the room's door view holds the yard at DOOR_OFF (the last frame's
         lens was in the room), its eye came out 241 m off, inside the room's world, and the world chosen from it kept the
         yard there — a seek from the room straight into a cab shot held a purple void for the rest of the shot
         (photographed: ending C's road). The yard is handed back first, so a cab shot is a function of the clock alone */
      if (doorView.on) doorWorld(false);
      const pk = yard.pickup; pk.updateWorldMatrix(true, false); return pk.localToWorld(_ffv.set(lx, ly, lz)).toArray();
    }

    /* (v24.21) THE LENS INSIDE A VEHICLE — the pickup's cab and the taxi (Chad: "the field of view of inside the truck and
       taxi both are too small and cannot see much or anything at all, especially on phone"): a portrait phone sees a third
       of a desktop's width at the same vertical lens, so its 60–66° held a slice of windscreen and nothing else; 88° on a
       phone (about 48° across) and 66° on a desktop (about 92° across) hold the windscreen, the road and the man at the
       wheel together */
    const cabLens = () => (isNarrow() ? 88 : 66);
    /* ================================================================= THE OPENING FILM ("The Shutter", §4.0) */
    function openFrame(t) {
      const O = OPEN, S0 = SX;
      const shopAt = (x, y, z) => [S0 + x, y, z];
      if (t < O.o5) {
        /* ---- his shop, World S (v24.22): the shutter going up seen from the corridor INTO the shop, the stock in its
           cases, the counter's display and the altar, his week's sales on the laptop, the message. Chad: "why the view is
           looking outwards at other shops? On phone the field of view sees nothing" — every shot here looks IN, and each
           was framed on a phone's third of a desktop's width */
        cabCtl.show(false);
        mallPass('open', t);                                                           // (v24.37) the mall's people
        const lit = t < 1.6 ? 'SHOPDARK' : 'SHOP';
        fLook(lit, lit === 'SHOP' && t < 6.6 ? 5.0 : 0);
        shop.t1 = 0; shop.u = smo(sgk(t, 1.0, 7.6));                                  // the shutter: going up on its motor
        shop.l1 = 0; shop.ledK = t < 6.3 ? 0.02 : smo(sgk(t, 6.3, 6.8));               // the LEDs: his hand on the switch inside the door
        /* his phone: dark until the message, then lit and buzzing (the buzz read off the film's clock) */
        shop.phoneOn = t >= O.buzz ? wallNow() - (t - O.buzz) : 0; shop.phoneWho = 'pong';
        /* his laptop: asleep until he sits to it, then the week's sales — Wednesday's one sale typed in as the keys go,
           then its day's bar and the week's total take it */
        shop.lapOn = t >= O.o3 - 0.6 ? 1 : 0;
        shop.lapWed = t < O.o3 + 0.6 ? 0 : sgk(t, O.o3 + 0.6, O.o3 + 3.0);
        shop.lapBar = smo(sgk(t, O.o3 + 3.1, O.o3 + 3.8));
        if (sBook) bookDraw(sBook, { mode: 'front' });
        if (t < O.o2) {                                                                  // O1 · THE SHUTTER, from the corridor
          /* in the mall's corridor, facing his unit: the shutter goes up on the dark shop, its banner over it — พระเครื่อง,
             GRAND OPENING — the morning running in under its edge; the lens goes in under it as the lights come on, onto
             the counter, the cases and the altar (a phone holds the shopfront's middle: the shutter and the banner at the
             start, the counter and the altar at the end) */
          const k = smo(sgk(t, 2.0, O.o2)), ka = smo(sgk(t, 4.4, O.o2 - 0.2));
          fLens(isNarrow() ? 64 : 56);
          camAt(lp3(shopAt(0.25, 1.2, 6.4), shopAt(0.1, 1.48, 4.2), k), lp3(shopAt(0.0, 1.55, 3.0), shopAt(0.0, 1.25, -2.0), ka));
        } else if (t < O.o2b) {                                                          // O2 · along the cases, full of stock
          /* along the right-hand case, its glass at x 1.95 from z −0.7 to 2.1, the lens at the height of the board of
             cased amulets with the statues over it and the takruts, Pidta and the meed mor under it (CP9: the aim stays on
             the case the whole way — past its end a phone's frame filled with the bare wall) */
          const k = smo(sgk(t, O.o2, O.o2b)), pz = lp(2.25, 0.35, k);
          fLens(isNarrow() ? 54 : 46);
          camAt(shopAt(lp(1.0, 1.12, k), lp(1.44, 1.38, k), pz), shopAt(1.95, lp(1.36, 1.26, k), pz - 0.7));
        } else if (t < O.o3) {                                                           // the counter's display, then up to the altar
          /* from the customer's side, down through the counter's glass into its red trays of amulets, sliding along them;
             then up past the laptop to the altar behind, the Buddha among his candles and garlands */
          const k = smo(sgk(t, O.o2b, O.o3 - 1.5)), ku = smo(sgk(t, O.o3 - 1.9, O.o3));
          fLens(isNarrow() ? 50 : 42);
          const px = lp(0.95, 0.15, k);
          camAt(lp3(shopAt(px, 1.45, -0.72), shopAt(px - 0.05, 1.62, -0.55), ku), lp3(shopAt(px - 0.04, 0.52, -1.48), shopAt(0.0, 1.68, -3.08), ku));
        } else if (t < O.o3b) {                                                          // O3 · the laptop: the week's sales
          /* over his shoulder from his side of the counter, the screen filling a phone's frame: Monday nothing, Tuesday
             nothing, Wednesday typed in — one takrut set, S$ 95 */
          const k = smo(sgk(t, O.o3, O.o3b));
          fLens(isNarrow() ? 40 : 32);
          camAt(lp3(shopAt(LAP.x + 0.06, 1.44, LAP.z - 0.52), shopAt(LAP.x + 0.03, 1.38, LAP.z - 0.44), k), shopAt(LAP.x - 0.01, 1.14, LAP.z + 0.04));
        } else if (t < O.o4b) {                                                          // the lens lifts off the screen to the empty shop; the phone buzzes
          /* up from the screen to the shop in front of him — the stock lit, the floor empty, nobody — then down to the
             phone on the glass as it buzzes */
          const k = smo(sgk(t, O.o3b, O.o3b + 2.4)), kd = smo(sgk(t, O.buzz + 0.15, O.o4b));
          fLens(lp(isNarrow() ? 40 : 32, isNarrow() ? 62 : 54, k));
          const p0 = shopAt(LAP.x + 0.03, 1.38, LAP.z - 0.44), p1 = shopAt(0.3, 1.56, -2.25);
          const q0 = shopAt(LAP.x - 0.01, 1.14, LAP.z + 0.04), q1 = shopAt(-1.2, 1.0, 1.2), q2 = shopAt(0.48, 1.06, -1.51);   // the left case and the empty floor by the flowers
          camAt(lp3(lp3(p0, p1, k), shopAt(0.4, 1.5, -2.04), kd), lp3(lp3(q0, q1, k), q2, kd));
        } else {                                                                         // O4 · the message
          const k = smo(sgk(t, O.o4b, O.o5));
          fLens(isNarrow() ? 50 : 42);
          camAt(lp3(shopAt(0.4, 1.5, -2.04), shopAt(0.42, 1.42, -1.92), k), shopAt(0.48, 1.06, -1.51));
        }
        return;
      }
      /* ---- the rice country, World C */
      shop.phoneOn = 0; mallPass('', t);
      if (t < O.o6) {
        fLook('ROAD');
        cabCtl.show(false);
        if (t < O.o5b) {
          /* O5 · the huge wide: from behind, the pickup small on the dyke road driving away into the storm wall — which
             stands toward +x in the panorama (its heart at u ≈ 0.5), 27° up at its base. The lens tilts up 9° so the
             paddies are the lower third and the storm the rest (CP9: the first cut looked south on a 15° lens at the
             horizon's sunset band, and no storm was in it) */
          const x = -110 + 6.2 * (t - O.o5), k = sgk(t, O.o5, O.o5b), cx = -130 + 3 * k;
          pickupAt(x, 19.6, -Math.PI / 2);
          fLens(isNarrow() ? 50 : 38);
          const dd = Math.hypot(x + 8 - cx, 6.9);
          camAt([cx, 1.9, 26.5], [x + 8, 1.9 + 0.16 * dd, 19.6]);
        } else {
          /* a tracking shot alongside it from beyond the far row of palms, low: the trunks cross close in front of the
             lens as it keeps pace (CP9: from 9 m without them the pickup filled a phone's frame side-on) */
          const x = -77 + 6.2 * (t - O.o5b);
          pickupAt(x, 19.6, -Math.PI / 2);
          /* a phone sees a third of the width: from 9 m on a 40° lens it held the pickup's tail wheel at its left edge and
             nothing else (CP9, by photograph) — so it stands back to 15 m, on the pickup's middle, and the palms of the far
             row cross between */
          if (isNarrow()) { fLens(54); camAt([x - 0.6, 1.3, 34.4], [x + 0.6, 1.5, 19.6]); }
          else { fLens(32); camAt([x - 1.5, 1.2, 28.6], [x + 3.0, 1.55, 19.6]); }
        }
        return;
      }
      /* ---- O6, O7 · in the pickup: Pong at the wheel; the spirit house; the turn onto the lane; the gate */
      fLook(t < O.o7 ? 'ROAD' : 'YARD0', t < O.o7 ? 0 : 3.0);
      cabCtl.show(true);
      /* Pong is at the wheel (pongCab): the yard's own Pong stands at the pickup's place for play, and would be waiting
         at the gate for himself (CP9, by photograph) — away until the film ends */
      if (cast.pong && cast.pong.group && cast.pong.group.visible) { cast.pong.group.visible = false; FL.hidPong = true; }
      cabCtl.drops(t < O.o6 + 1.0 ? 0 : 0.18 + 0.5 * sgk(t, O.o6 + 1.0, O.stop));
      let P;
      if (t < O.o7) P = driveAt([[-52, 19.6], [-1.2, 19.6]], O.o6, O.o7 + 9.0, t, { linear: true });
      else P = driveAt([[-1.2 + 4.86 * 0, 19.6], [-1.2, 19.6], [0.6, 18.6], [1.7, 17.0], [2.0, 15.4], [CMP.PICKUP.x, CMP.PICKUP.z]], O.o7, O.stop, t, { easeOut: true });
      if (t < O.o7) {
        /* along the road: the windscreen; Pong talking; the spirit house sliding past on his side */
        const tk = (t >= O.o6 + 3.4 && t < O.o6 + 7.4) ? smo(sgk(t, O.o6 + 3.4, O.o6 + 4.4)) * (1 - smo(sgk(t, O.o6 + 6.4, O.o6 + 7.4))) : 0;
        fLens(cabLens());
        /* the turn to Pong lands on his face (his head beside the lens, not the windscreen's corner ahead of it — CP9) */
        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);                                     // (a glance across at him on "brother")
        const road = cabEye(-0.36, 1.45, -3.0), face = tk > 0 ? faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)) : road;
        camAt(cabEye(...CAB_EYE), lp3(road, face, tk));
      } else {
        /* up the lane and stopped: the look goes through the gate's opening to the yard (CP9: straight ahead, the
           right-hand post stood in the middle of a phone's frame for the last five seconds) */
        fLens(cabLens());
        /* and he LEANS IN to look (CP9, by photograph: turned 11° to the gate from his seat, the A-pillar beside him stood
           7° left of a phone's centre, a black bar across the gate for five seconds; leaned 0.38 m forward and 0.12 m in,
           it is 23° off his line — out of a phone's ±16.7° and at a desktop's edge, where a pillar belongs) */
        const lk = smo(sgk(t, O.o7 + 2.0, O.o7 + 5.0));
        camAt(lp3(cabEye(...CAB_EYE), cabEye(-0.30, 1.51, -0.36), lk), lp3(cabEye(-0.28, 1.43, -3.0), cabEye(-1.25, 1.43, -4.0), lk));
      }
      /* (v24.13) the yard's dog: asleep under the sala's eave until the pickup is pulling up, then its head comes up, toward
         the pickup — the plan's O7, "a dog lifting its head", in the look through the gate */
      { const up = t < O.o7 ? 0 : smo(sgk(t, O.o7 + 4.6, O.o7 + 6.0)); dogScene({ up, look: up }); }
      void P;
    }

    /* ================================================================= THE ENDINGS (§4.7) and THE CODA (§4.8) */
    const ROOM_EYE = () => [RX + CMAT.x, RMC.EYE.y, CMAT.z];
    const MASTER_HEAD = () => headOf(cast.master, [RX + MASTER.x, 1.22, MASTER.z]);
    const PONG_HEAD = () => headOf(cast.pongR, [RX - 0.95, 0.88, -0.2]);
    const DOOR_STEP = [RDOOR.x, 0.5 + 1.62, RDOOR.z - 0.45];
    /* the room as the storm left it, and the people in it (a scene begins from the decision) */
    /* THE STORM, WATCHED (v24.12): every picture by the film's clock (STORM), so a seek, a skip and a slow phone land on the
       same room. Each change is made in a shot that cannot see it; the lit beats are the FLASH light and the rest the
       candles' DARK; each flash's flicker fires once a run as its moment passes (onceAt). The first and the last shots are
       his own eyes on the master at play's kneeling look (a little down: −0.06), so the film begins on the frame play has
       and hands back on it. Her figure fades by where she falls on the screen (herFrame) — in the frame's outer quarter
       only — so she is at the door's edge in the first flash on a desktop, and a step closer at the edge on every screen in
       the fourth */
    function stormFrame(t) {
      const S = STORM, nw = isNarrow(), eye = ROOM_EYE();
      roomCtl.cup(t >= S.cupMv ? 1 : 0);
      roomCtl.clothShift(t >= S.clothMv); roomCtl.clock(t < S.clothMv);
      herCtl.show(true); herCtl.at(t >= S.herMv ? 'step' : 'door');
      const F = [S.f1, S.f2, S.f3, S.f4, S.f5];
      const lit = F.some((f, i) => t >= f && t < f + (i === 2 ? S.lit3 : S.lit));
      fLook(lit ? 'FLASH' : 'DARK', lit ? 0.05 : 0.25);
      F.forEach((f, i) => onceAt('storm' + i, t, f, () => { if (kit && kit.lightning) kit.lightning({ power: i === 4 ? 1.4 : 1.0, near: 0.95 }); }, 0.7));
      const pov = [RX + CMAT.x, eye[1] - 0.12, MASTER.z - 0.05];             // his kneeling look: the master, a little down
      if (t < S.s2) { fLens(72); camAt(eye, pov); }                          // flash 1: the room, as play left his eyes
      else if (t < S.s3) {                                                   // flash 2: the cup moved — the wet ring where it stood
        const k = smo(sgk(t, S.s2, S.s3));
        fLens(nw ? 56 : 40);
        camAt([RX + 0.34 - 0.03 * k, 0.80 - 0.03 * k, -0.50 - 0.04 * k], [RX + 0.16, RMC.LOWT.top + 0.04, RMC.CUP[0].z]);
      } else if (t < S.s3b) {                                                // flash 3: the cloth over the bowl, lying differently
        fLens(nw ? 52 : 38);
        camAt([RX - 0.10, 0.76, -0.52], [RX + RMC.BOWL.x, RMC.LOWT.top + 0.06, RMC.BOWL.z]);
      } else if (t < S.s4) {                                                 // and in the same flash, the clock: its pendulum still
        fLens(nw ? 52 : 40);
        camAt([RX + 0.40, 1.48, -1.42], [RX + RMC.CLOCK.x, (RMC.CLOCK.y0 + RMC.CLOCK.y1) / 2 + 0.02, RM.z0 + 0.1]);
      } else if (t < S.s5) {                                                 // flash 4: his eyes on the master, and her at their edge
        const k = smo(sgk(t, S.s4, S.s5));
        fLens(72);
        camAt([eye[0], eye[1], eye[2] - 0.12 * k], pov);
      } else if (t < S.back) {                                               // flash 5, the loudest: and nothing has changed
        const k = smo(sgk(t, S.s5, S.back));
        fLens(nw ? 50 : 40);
        camAt([RX, 1.06 - 0.02 * k, -0.92 - 0.06 * k], MASTER_HEAD());
      } else { fLens(72); camAt(eye, pov); }                                 // back to his eyes: play takes over on this frame
    }
    function roomAfter() {
      fLook('HUSH');
      roomCtl.tube(false); roomCtl.rain(0, 0.01); roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); roomCtl.smokeStraight(true);
    }
    /* a slow look round the room: the table's smoke (straight now), the cloth (still), the doorway (empty) */
    function lookRound(t, t0, eye) {
      const k = sgk(t, t0, t0 + 6.4), qs = [[RX + 0.0, 0.92, -1.22], [RX - 0.28, 0.46, -1.08], [RX + 2.06, 1.18, -2.5]];
      const q = k < 0.36 ? lp3(MASTER_HEAD(), qs[0], smo(k / 0.36)) : k < 0.66 ? lp3(qs[0], qs[1], smo((k - 0.36) / 0.3)) : lp3(qs[1], qs[2], smo((k - 0.66) / 0.34));
      camAt(eye, q);
    }
    /* the book in his hands for the ending's own line (A, D): a macro on the page, the pen writing it */
    function bookShot(t, t0, t1, at, line) {
      const B = fBook;
      B.g.visible = true; B.g.position.set(at[0], at[1], at[2]); B.g.rotation.set(0, at[3] || 0, 0);
      const ents = bookEntries();             // (v24.9: what he did, never a page written in play)
      const k = sgk(t, t0 + 0.5, t1 - 1.1);
      const pen = bookDraw(B, { mode: 'back', entries: ents, n: ents.length, last: line, lastK: k, titleL: W.ledWho || 'Who is he?', titleR: W.ledSaw || 'What I saw' });
      if (!pen) return;
      const n = bookPoint(B, pen[0], pen[1]);
      fLens(isNarrow() ? 36 : 30);
      const ry = at[3] || 0, bx = Math.sin(ry), bz = Math.cos(ry);           // the book's own "toward him" (+z when it lies square to him)
      camAt([n.x + bx * 0.17 + bz * 0.02, n.y + 0.25, n.z + bz * 0.17 - bx * 0.02], [n.x - bx * 0.02, n.y, n.z - bz * 0.02]);
      penAt(fPen, n, [0.4 * bz + 0.46 * bx, 0.8, 0.46 * bz - 0.4 * bx], t > t1 - 1.1 ? 0.012 * smo(sgk(t, t1 - 1.1, t1 - 0.6)) : 0);
    }
    function bookAway() { fBook.g.visible = false; fPen.visible = false; }

    /* (v24.32) the walk out of the yard through the gateway (v24.5's line, L5-5 and L5-12), as one smooth curve from below
       the room's steps to past the gate — ending A's eye and Pong walk it, and ending B's walk to the pickup joins it */
    const WALK_A = walkCurve([[8.3, -4.35], [7.5, -2.9], [6.4, -1.0], [5.2, 1.2], [3.9, 3.5], [2.6, 5.7], [1.5, 7.8], [0.9, 9.8], [0.7, 11.6]]);
    /* (v24.32) ending B's way out: from the step at the door, down the room's three steps on their right (Pa Noi stands
       off their left foot), then round toward the gate */
    const WALK_B = walkCurve([[7.9, -6.05], [8.15, -5.45], [8.4, -4.55], [8.1, -3.4], [7.2, -1.9], [6.4, -1.0], [5.2, 1.2]]);
    /* (v24.32) ending C's way out, from the foot of the steps through the gateway's middle to short of the pickup; and
       ending D's, from the foot of the steps (where he turned back to Pong: the eye from its second point, Pong walking it
       from the first, behind him) toward the gateway and the shelter past it */
    const WALK_C = walkCurve([[RDOOR.x, RDOOR.z + 1.3], [6.0, -1.0], [3.6, 3.2], [1.6, 6.6], [0.7, 8.6], [1.2, 10.2]]);
    const D_C0 = [RDOOR.x - 1.0, RDOOR.z + 3.4];
    const WALK_DP = walkCurve([[RDOOR.x - 0.5, RDOOR.z + 2.1], D_C0, [5.7, 0.2], [4.3, 2.8], [2.8, 5.4], [1.3, 7.6], [0.6, 9.4], [1.6, 11.0], [3.6, 12.6]]);
    const WALK_D = walkCurve([D_C0, [5.7, 0.2], [4.3, 2.8], [2.8, 5.4], [1.3, 7.6], [0.6, 9.4], [1.6, 11.0], [3.6, 12.6]]);
    /* the eye's floor down the room's steps as one slope (groundAt's three treads would drop the eye 17 cm at a time),
       from the step at the door to where his feet are past the last tread — 0.85 m, so the half metre down is three
       steps' worth (camtrack: on 0.6 m the eye dropped it in half a second) */
    function stepGround(x, z) {
      const RX0 = CMP.ROOMX;
      if (x > 7.15 && x < 8.65 && z > RX0.z1 - 0.4 && z < RX0.z1 + 1.2) return RX0.base * smo(c01((RX0.z1 + 1.2 - z) / 0.85));
      return groundAt(x, z);
    }
    /* ---- A · STILL: he observes and decides nothing */
    function endA(t) {
      const T = END.A, it = play.item || 'takrut';
      dogScene({ up: 1, look: 1 });                       // (v24.13) the dog under the sala's eave, awake, watching him go
      waiAt(t < T.out ? smo(sgk(t, T.pao + 4.4, T.pao + 5.4)) * (1 - smo(sgk(t, T.bless + 2.6, T.bless + 3.4))) : 0);   // his wai after the pao, through the blessing
      if (t < T.out) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE();
        if (t < T.pao) {                                                                   // his eyes down: his breath, the drips
          const k = smo(sgk(t, 0.3, 3.0)) * (1 - smo(sgk(t, 4.6, T.pao)));
          fLens(isNarrow() ? 64 : 58);
          camAt(eye, lp3(MASTER_HEAD(), [RX + 0.12, 0.08, -0.62], k));
        } else if (t < T.bless) {                                                          // the pao: three breaths onto his crown
          const k = smo(sgk(t, T.pao, T.bless));
          fLens(lp(isNarrow() ? 64 : 58, isNarrow() ? 50 : 42, k));     // (v24.24, L6-1: from the lens it inherits — it jumped 13–19 %)
          camAt(lp3(eye, [RX + 0.02, 1.0, -0.22], k), MASTER_HEAD());
          /* he bows his head over him for the three breaths (8.6, 9.4, 10.2), and returns the wai with a nod (v24.5, L3-3:
             the bow came at 11.5, after the breaths, which were heard over a man sitting upright) */
          cast.master.bow = t > T.pao + 1.4 && t < T.pao + 4.3 ? 0.42 : t > T.pao + 5.6 && t < T.bless - 0.4 ? 0.2 : 0;
        } else if (t < T.look) {                                                           // the blessing, and Pong's word for the piece
          cast.master.bow = 0;
          const onPong = t > T.bless + 3.2 && t < T.bless + 12.0;
          /* (v24.24, L6-1: eased back out of the pao's push-in over its first 1.2 s — undone in one frame, it jumped 22 %) */
          const b = smo(sgk(t, T.bless, T.bless + 1.2));
          fLens(lp(isNarrow() ? 50 : 42, isNarrow() ? 56 : 48, b));
          camAt(lp3([RX + 0.02, 1.0, -0.22], eye, b), onPong ? PONG_HEAD() : MASTER_HEAD());
          gaze(cast.pongR, onPong);
        } else if (t < T.book) {
          fLens(lp(isNarrow() ? 56 : 48, isNarrow() ? 60 : 54, smo(sgk(t, T.look, T.look + 1.2))));   // (v24.24, L6-1: eased, under "Go well")
          lookRound(t, T.look, eye);
        } else {
          bookShot(t, T.book, T.out, [RX + 0.04, 0.012, -0.34, 0], W.endAline || "I don't know what I saw.");
        }
        return;
      }
      bookAway();
      if (t < T.walk) {                                                                    // outside: the washed yard; Pa Noi and her guavas
        fLook('AFTER');
        cabCtl.show(false);
        const P = cast.noi, nx = RDOOR.x - 0.35, nz = RDOOR.z + 1.15;
        fPut(P, nx, nz, faceTo(nx, nz, DOOR_STEP[0], DOOR_STEP[2]));
        /* (v24.5, L5-6: Pong out with him, where his walk will begin — a walk stops while its world is hidden, and his walk
           to the steps came back in this shot, beside Pa Noi and facing the lens, then jumped 1.9 m at T.walk) */
        fPut(cast.pong, RDOOR.x - 0.2, RDOOR.z + 2.6, faceTo(RDOOR.x - 0.2, RDOOR.z + 2.6, DOOR_STEP[0], DOOR_STEP[2]));
        gaze(P, t > T.out + 1.2);                                                        // she looks at him to give them (CP9: her eyes were on her hands)
        const k = smo(sgk(t, T.out + 0.2, T.out + 2.4));                               // the washed yard, then her (before she speaks)
        fLens(isNarrow() ? 58 : 50);
        camAt(DOOR_STEP, lp3([2.0, 1.1, 5.0], headOf(P, [nx, 1.5, nz]), k));
        /* the bag: in her hand; held out to him; taken below the frame (a man carrying a bag at his side does not see it —
           CP9, by photograph: held up in the viewmodel it floated beside a pointing hand). (v24.32) In her LEFT hand, the
           one her gesture holds out to him — in the right it hung at her side while the left reached out empty (photographed) */
        const give = T.out + 8.8;
        handFree();
        const h = handOf(P, /LeftHand(_\d+)?$/);
        if (t < give && h) { guava.visible = true; guava.position.copy(h); guava.rotation.set(0, 0, 0); }
        else if (t < give + 0.9 && h) {
          const g = smo(sgk(t, give, give + 0.9));
          guava.visible = true; guava.rotation.set(0, 0, 0);
          guava.position.set(lp(h.x, DOOR_STEP[0] + 0.18, g), lp(h.y, DOOR_STEP[1] - 1.05, g), lp(h.z, DOOR_STEP[2] + 0.28, g));
        } else guava.visible = false;
        onceAt('A.give', t, T.out + 7.6, () => { if (!P.one) personDo(P, 'Checkout_Gesture'); });
        return;
      }
      if (t < T.cab) {                                                                     // across the yard to the gate, Pong ahead
        fLook('AFTER');
        handFree(); guava.visible = false;
        /* (v24.5: the walk goes out through the GATEWAY — ROUTE_OUT's line — where it went over the low wall beside it, 0.1 m
           over the folded leaf's top rail, with Pong's legs through the leaf in front of the lens (L5-5); it begins clear of
           Pa Noi, whose head it opened 0.45 m from (L5-11), and it looks on past its end (L5-12)) */
        /* (v24.32) the same line walked (WALK_A, a smooth curve through it): Pong sets off from where he stood at 1.4 m/s,
           and the eye follows 0.9 s later at 1.35 — he stays 2.7 to 3 m ahead, where his back was a phone's whole frame —
           the view on his walking body at his shoulders' height, never his head (CP9: on the path's own line he walked at a
           phone's left edge; on the curve he walks its middle) */
        const sP = 1.4 + walkS(t, T.walk, 1.4), vP = walkV(t, T.walk, 1.4), sC = walkS(t, T.walk + 0.9), vC = walkV(t, T.walk + 0.9);
        walkOn(cast.pong, WALK_A, sP, vP);
        if (cast.pong) cast.pong.lookAt = null;
        const pp = pathAt(WALK_A, Math.min(pathLen(WALK_A), sP)), f = pathAhead(WALK_A, sC, 3.0);
        fLens(isNarrow() ? 62 : 56);
        camAt(walkEye(WALK_A, sC, vC, groundAt), cast.pong && cast.pong.ready ? [pp[0], 1.36, pp[1]] : [f[0], 1.45, f[1]]);
        return;
      }
      handFree();
      if (t < T.wide) {                                                                    // in the pickup, up the lane: "Strong, right?" / "...Maybe."
        fLook('AFTER');
        cabCtl.show(true); cabCtl.drops(0.22);
        driveAt([[2.0, 13.4], [1.8, 16.0], [0.4, 18.6], [-2.6, 20.2], [-12, 22.4]], T.cab, T.wide + 1.4, t, { easeIn: true });
        const tk = (t > T.cab + 0.4 && t < T.cab + 4.6) ? smo(sgk(t, T.cab + 0.4, T.cab + 1.1)) * (1 - smo(sgk(t, T.cab + 3.9, T.cab + 4.6))) : 0;
        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);
        fLens(cabLens());
        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), tk));
        return;
      }
      if (t < T.coda) {                                                                    // the wide: the dyke road into the gold seam
        fLook('AFTER');
        cabCtl.show(false);
        /* from the road's edge behind it, the pickup away down the dyke road into the gold seam at the horizon (the
           panorama's −x is where the low sun is); the palms line the right of the frame (CP9: from the yard on a long
           lens its side filled a phone's frame) */
        const x = -14 - 6.0 * (t - T.wide);
        pickupAt(x, 22.4, Math.PI / 2);
        fLens(isNarrow() ? 40 : 32);
        camAt([-7.0, 2.1, 25.6], [x - 24, 2.0, 22.0]);
        return;
      }
      codaFrame(t - T.coda, 'A');
    }

    /* ---- B · THE QUESTION: he asks, and is seen */
    function endB(t) {
      const T = END.B;
      dogScene({ up: 1, look: 1 });                       // (v24.13) the dog under the sala's eave, awake, watching him go
      if (t < T.door) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE();
        herCtl.at('door'); herCtl.show(t > T.look && t < T.pong + 2.0);
        const toMaster = (t > T.ask + 3.4 && t < T.look) || (t > T.pong + 9.0 && t < T.come + 3.8);
        const toHim = t < T.ask + 3.4 || (t >= T.pong && t <= T.pong + 9.0) || (t >= T.come + 3.8 && t < T.come + 10.0);
        if (cast.pongR) { if (toMaster) { cast.pongR.lookAt = cast.master.head || null; cast.pongR.neck = null; } else if (toHim) gaze(cast.pongR, true); else { gaze(cast.pongR, false); cast.pongR.lookAt = null; } }
        if (t < T.ask) {                                                                   // to Pong, low
          fLens(isNarrow() ? 56 : 48);
          camAt(eye, PONG_HEAD());
        } else if (t < T.look) {                                                           // Pong startled; then he asks the master in Thai
          const k = smo(sgk(t, T.ask + 3.0, T.ask + 4.2));
          fLens(isNarrow() ? 56 : 48);                               // (v24.24, L6-1: the lens it inherits, on Pong both sides)
          camAt(eye, lp3(PONG_HEAD(), MASTER_HEAD(), k));
        } else if (t < T.pong) {                                                           // the master does not turn round: a long look, then his answer
          const k = smo(sgk(t, T.look, T.look + 6.0)), fov = lp(isNarrow() ? 56 : 48, isNarrow() ? 44 : 34, k);   // (v24.24, L6-1: from the lens it inherits)
          fLens(fov);
          /* he looks at the client a long time; the client's eyes go past him to the doorway and come back. The glance
             puts the doorway three quarters of the way to the frame's edge on THIS screen — where she is seen and only
             there (her look) — so on a phone, whose frame is a third as wide, the master leaves it for the glance (CP9,
             by photograph: on a phone the doorway never came into the frame and she was never seen) */
          const mh = MASTER_HEAD(), e0 = lp3(eye, [RX + 0.0, 1.0, -0.3], k);
          const dr = [RX + RMC.HER.door.x, 1.42, RMC.HER.door.z];
          const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * innerWidth / Math.max(1, innerHeight));
          const bm = Math.atan2(mh[0] - e0[0], mh[2] - e0[2]), bd = Math.atan2(dr[0] - e0[0], dr[2] - e0[2]);
          const ba = bd - Math.sign(angTo(bm, bd)) * 0.75 * half, rr = Math.hypot(dr[0] - e0[0], dr[2] - e0[2]);
          const toDoor = [e0[0] + Math.sin(ba) * rr, lp(mh[1], dr[1], 0.5), e0[2] + Math.cos(ba) * rr];
          const g = smo(sgk(t, T.look + 6.2, T.look + 7.6)) * (1 - smo(sgk(t, T.look + 9.4, T.look + 10.6)));
          camAt(e0, lp3([mh[0], mh[1] - 0.02, mh[2]], toDoor, g));
        } else if (t < T.who) {                                                            // Pong, uneasy
          fLens(isNarrow() ? 56 : 48);
          camAt(eye, PONG_HEAD());
        } else {                                                                           // who taught him? "...Nobody." Come back. "Maybe another time."
          const onPong = (t > T.who + 2.3 && t < T.who + 5.2) || (t > T.come + 3.8 && t < T.come + 10.0);   // (v24.24, L6-3: on Pong's first word — the master's words stood over his face)
          fLens(isNarrow() ? 52 : 44);
          camAt(eye, onPong ? PONG_HEAD() : MASTER_HEAD());
        }
        return;
      }
      herCtl.show(false);
      if (cast.pongR) cast.pongR.lookAt = null;
      if (t < T.cab) {                                                                     // out of the samnak: Pa Noi's goodbye; down the steps to the pickup
        fLook('AFTER');
        cabCtl.show(false);
        handFree();
        /* (v24.32) she stands BESIDE the foot of the steps, not in front of them: there, his way down passed 0.7 m from her
           and her head rose through the bottom of the frame as he went (photographed on a phone) */
        const P = cast.noi, nx = RDOOR.x - 1.15, nz = RDOOR.z + 0.75;
        fPut(P, nx, nz, faceTo(nx, nz, DOOR_STEP[0], DOOR_STEP[2]));
        /* (v24.5, L5-6: Pong has gone ahead to the pickup — his stopped walk to the steps came back here, beside Pa Noi) */
        fPut(cast.pong, 3.35, 11.8, Math.PI);
        /* (v24.32, Chad: "no need for the wife to give any business card, and no need to show the card. Just have the player
           exit the samnak normally, and the wife just say goodbye to him and he gets into the car with pong") on the step
           outside the door, his sandals on: her goodbye to him ("Get home safely... go home safe, na kha. Bye bye!", pn1bye),
           her right hand up to wave on "Bye bye" (4.1 s into her line; the take's hand is up 0.5 s in) and waving on as he
           goes; her line done, the eyes turn to the yard, where Pong waits by the pickup and watches him come, and he goes
           down the steps (on their far side from her) toward the gate; the car's door on the cut into the cab */
        const walk0 = T.door + 6.1;
        gaze(P, true);
        onceAt('B.wave', t, T.door + 4.6, () => { if (!P.one) personDo(P, 'Wave_One_Hand'); });
        if (t < walk0) {
          fLens(isNarrow() ? 56 : 48);
          camAt(DOOR_STEP, headOf(P, [nx, 1.5, nz]));
        } else {
          gaze(cast.pong, true);
          /* (down the steps: a slower start, 1.6 s to his pace) */
          const s = walkS(t, walk0 + 0.4, 1.35, 1.6), v = walkV(t, walk0 + 0.4, 1.35, 1.6), aim = smo(sgk(t, walk0, walk0 + 1.6));
          fLens(lp(isNarrow() ? 56 : 48, isNarrow() ? 60 : 54, aim));
          const eyeW = walkEye(WALK_B, s, v, stepGround);
          camAt(eyeW, aimEase(eyeW, headOf(P, [nx, 1.5, nz]), [3.35, 1.45, 11.8], aim));
        }
        return;
      }
      if (t < T.wide) {                                                                    // in the pickup: Pong thrilled
        fLook('AFTER');
        cabCtl.show(true); cabCtl.drops(0.18);
        handFree();
        driveAt([[2.0, 13.4], [1.8, 16.0], [0.6, 18.4], [3.0, 19.8], [30, 19.6]], T.cab, T.wide + 3.0, t, { easeIn: true });
        /* (v24.32: no card in his hand — the eyes on Pong through both his lines, eased on and off as A's are, then the road) */
        const tk = smo(sgk(t, T.cab + 0.4, T.cab + 1.1)) * (1 - smo(sgk(t, T.cab + 9.4, T.cab + 10.2)));
        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);
        fLens(cabLens());
        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), lp3(cabEye(0.447, 1.672, 0.015), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), 0.6), tk));      // (v35.0: where his face rests, and three fifths of what it does: v25.5, a picture never hangs on a living head)
        return;
      }
      handFree();
      if (t < T.coda) {                                                                    // the wide: the pickup away along the dyke
        fLook('AFTER');
        cabCtl.show(false);
        /* from the crown of the road behind it, the pickup going away east between the two rows of palms toward what is
           left of the storm (CP9, by photograph: from the verge by the shelter its posts and a palm trunk stood in the
           middle of a phone's frame and the pickup went behind them) */
        const x = 4 + 6.0 * (t - T.wide), k = sgk(t, T.wide, T.coda);
        pickupAt(x, 19.6, -Math.PI / 2);
        fLens(isNarrow() ? 40 : 28);
        camAt([lp(-4.0, -2.5, k), 1.75, 20.9], [x + 10, 1.6, 19.9]);
        return;
      }
      codaFrame(t - T.coda, 'B');
    }

    /* ---- C · CERTAIN: fear decides first */
    function endC(t) {
      const T = END.C;
      /* (v24.13) the dog: up on its feet under the sala's eave by the time he bursts out (it rose in the room's shots, unseen),
         barking after him across the yard — its mouth on the bark's own sound (w4dog at T.out + 1.0) */
      dogScene({ stand: smo(sgk(t, T.out - 2.4, T.out - 0.8)), up: 1, look: 1, bark: t - (T.out + 1.0) });
      if (kit && kit.chill) kit.chill(t < T.car ? 0.45 * (1 - sgk(t, T.calm, T.pong)) + 0.25 : t < T.coda ? 0.18 : 0, { secs: 0.01, cine: true });
      if (t < T.out) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE(), roll = t < T.up ? 0.018 * Math.sin(t * 0.9) : 0;
        herCtl.at('door'); herCtl.show(t > 2.6 && t < 5.5);
        /* (v24.39) the jar's shot ends at 1.6, on "the shadow" (1.64 in the re-said take, which says "jar"; it was 2.2) */
        if (t < 1.6) {                                                                     // the jar
          fLens(isNarrow() ? 36 : 30);
          const k = smo(sgk(t, 0, 1.6));
          camAt(lp3(eye, [RX - 0.2, 0.86, -0.62], k), [RX - 0.28, 0.44, -1.08], roll);
        } else if (t < 3.6) {                                                              // the shadow on the wall
          fLens(isNarrow() ? 44 : 36);
          const side = isNarrow() ? 0.9 : 1.15;
          camAt(eye, [RX - side + 0.5, 1.62, RM.z0], roll);
        } else if (t < 5.3) {                                                              // and her, at the edge of the doorway
          /* she, at the doorway, half way to the frame's edge on THIS screen, where she is seen (her look) —
             on a phone the shadow and the door are never in one frame, so they are two cuts (CP9, by photograph).
             (v24.4, #352, measured and photographed on a phone: the shot was aimed at her group's spot, three quarters
             of the way out — but her body stands 0.6 m to its right (herPoint), so on a phone she was drawn outside the
             picture and the doorway read empty. Aimed at HER now, and half way out: her look still brings her in (it
             fades her from 0.3 of the way) and this ending's cold, which blurs and darkens the picture's edges (its
             sharp middle is 45 % of the way to a corner at k 0.7), leaves her face sharp) */
          const fov = isNarrow() ? 44 : 36; fLens(fov);
          const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * innerWidth / Math.max(1, innerHeight));
          const hv = herPoint(_ffv), dr = hv ? [hv.x, 1.42, hv.z] : [RX + RMC.HER.door.x, 1.42, RMC.HER.door.z];
          const bd = Math.atan2(dr[0] - eye[0], dr[2] - eye[2]);
          const bm = Math.atan2(-eye[0] + RX, RM.z0 - eye[2]), ba = bd - Math.sign(angTo(bm, bd)) * 0.52 * half, rr = Math.hypot(dr[0] - eye[0], dr[2] - eye[2]);
          camAt(eye, [eye[0] + Math.sin(ba) * rr, 1.42, eye[2] + Math.cos(ba) * rr], roll);
        } else if (t < T.up) {                                                             // the master — "He's doing something to me."
          fLens(lp(isNarrow() ? 40 : 34, isNarrow() ? 34 : 28, sgk(t, 5.3, T.up)));
          camAt(eye, MASTER_HEAD(), roll);
        } else if (t < T.calm) {                                                           // up too fast; the cup goes over
          const k = smo(sgk(t, T.up, T.up + 0.9));
          fLens(isNarrow() ? 64 : 58);
          camAt([RX + 0.0, lp(1.0, 1.62, k), lp(0.0, 0.25, k)], lp3(MASTER_HEAD(), [RX + 0.06, 0.4, -1.03], smo(sgk(t, T.up + 0.6, T.up + 1.4))), 0.03 * Math.sin(k * Math.PI));
          if (room.cup) room.cup.rotation.z = -1.45 * smo(sgk(t, T.up + 0.6, T.up + 1.0));
        } else if (t < T.pong) {                                                           // the master stops, surprised, calm
          fLens(isNarrow() ? 56 : 48);
          camAt([RX + 0.0, 1.62, 0.25], MASTER_HEAD());
        } else {                                                                           // Pong, awkward; he backs to the door
          const k = smo(sgk(t, T.pong + 2.8, T.out));
          gaze(cast.pongR, k < 0.5);
          fLens(isNarrow() ? 60 : 54);
          camAt([RX + lp(0.0, R_ARRIVE.x - RX, k), 1.62, lp(0.25, R_ARRIVE.z, k)], k < 0.5 ? PONG_HEAD() : MASTER_HEAD());
        }
        return;
      }
      herCtl.show(false);
      if (room.cup) room.cup.rotation.z = 0;
      if (t < T.road) {                                                                    // across the yard in the last of the rain; Pa Noi calls after him
        fLook('YARD2');
        if (kit && kit.rain) kit.rain(0.25);
        if (t < T.car) {
          cabCtl.show(false);
          const P = cast.noi; fPut(P, RDOOR.x - 0.2, RDOOR.z + 0.6, faceTo(RDOOR.x, RDOOR.z, 3, 6));
          gaze(P, true);                                                                 // she watches him go, and calls after him
          onceAt('C.wave', t, T.out + 3.2, () => { if (!P.one) personDo(P, 'Wave_One_Hand'); });
          /* (v24.5: out through the gateway, not the fence beside it (L5-5); past Pong, who stood ON its last leg — the lens went
             through his head at his own height, 0.125 m from his spot (L5-2); ending short of the pickup, whose bumper it
             crossed 0.13 s before the cut; looking on past its end (L5-12)) */
          /* (v24.32) walked as A's walk is now (Chad, of A's: "extremely jerky and awkward"; measured here the same way, the
             look snapped to Pa Noi behind him and back in one frame each way — 5,206°/s): the line as a smooth curve, through
             the gateway's middle now (it passed 0.6 m from a post), walked at a hurried 1.75 m/s from a standstill; and as
             she calls after him he looks back over his right shoulder — she is almost straight behind him — a turn of 1.7 s
             each way (at 1.4 the ease's own pull passed 400°/s² for 19 frames), held on her 0.8 s, and walks on */
          const sC = walkS(t, T.out, 1.75), vC = walkV(t, T.out, 1.75), a = walkEye(WALK_C, sC, vC, groundAt);
          const fC = pathAhead(WALK_C, sC, 3.0), her = headOf(P, [RDOOR.x - 0.2, 1.5, RDOOR.z + 0.6]);
          const kb = smo(sgk(t, T.out + 3.4, T.out + 5.1)) * (1 - smo(sgk(t, T.out + 5.9, T.out + 7.6)));
          fLens(isNarrow() ? 64 : 58);
          camAt(a, aimTurn(a, [fC[0], 1.45, fC[1]], her, kb, -1));
          fPut(cast.pong, 2.75, 9.6, faceTo(2.75, 9.6, a[0], a[2]));               // (beside the pickup's nose, off the lens's line)
        } else {                                                                           // at the pickup: Pong catches up — "Just drive."
          cabCtl.show(true); cabCtl.drops(0.5);
          pickupAt(CMP.PICKUP.x, CMP.PICKUP.z + 0.4, Math.PI);
          fLens(cabLens());
          gaze(cast.pongCab, t < T.car + 4.4, CAB_GLANCE);
          camAt(cabEye(...CAB_EYE), t < T.car + 4.4 ? faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)) : cabEye(-0.3, 1.42, -3.0));
        }
        return;
      }
      if (t < T.coda) {                                                                    // the road home, in the rain
        fLook('YARD2');
        if (kit && kit.rain) kit.rain(0.18);
        cabCtl.show(true); cabCtl.drops(0.55);
        driveAt([[2.0, 13.6], [1.8, 16.2], [0.8, 18.5], [3.2, 19.8], [70, 19.6]], T.road, T.coda + 2.0, t, { easeIn: true });
        /* (v24.32, Chad: "when there is the brief stall lady appearance, it is way too abrupt and awkward and i dont know
           what it was trying to show or represent") the look that swung off the road to a woman at her stall — her back
           to the road, a dark shape he took for HER, turning round to be only a woman at a stall — is gone: it lasted
           three seconds on a narrowing lens, and read as nothing. She stays at her stall across the lane, facing the road,
           as the pickup passes; the eyes stay on the road (the stall is on the driver's side: from the passenger's seat she
           is seen ahead, past Pong, as a passer-by) */
        const S = cast.stall; if (S && S.ready) fPut(S, 44.5, 26.55, -2.3, { y: 0.8 });
        /* level on the road, a little long: the dash is a band at the foot of the frame, not half of it (CP9, by
           photograph: aimed down on a wide lens, a phone's frame was 45 % black dashboard) */
        fLens(cabLens());
        camAt(cabEye(...CAB_EYE), cabEye(-0.3, 1.5, -3.0));
        return;
      }
      if (kit && kit.rain) kit.rain(0);
      codaFrame(t - T.coda, 'C');
    }

    /* ---- D · ENOUGH: he knows when to go */
    function endD(t) {
      const T = END.D;
      dogScene({ up: 1, look: 1 });                       // (v24.13) the dog under the sala's eave, awake, watching him go
      const w1 = smo(sgk(t, T.ask - 0.6, T.ask + 0.3)) * (1 - smo(sgk(t, T.ask + 5.6, T.ask + 6.4)));
      const w2 = smo(sgk(t, T.nod + 2.2, T.nod + 3.0)) * (1 - smo(sgk(t, T.out - 0.5, T.out)));   // (v24.24, L6-4: held into the fade — under the subtitle, it was clear for half a second)
      waiAt(t < T.out ? Math.max(w1, w2) : 0);                                               // his wai, and his answer to the master's
      if (t < T.out) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE();
        cast.master.look = t < T.ask ? 0 : 1;                                              // his eyes shut while he finishes the chant
        cast.master.bow = t < T.ask - 0.8 ? 0.26 : t < T.nod + 2.8 ? 0 : cast.master.bow; // (the scan's eyes cannot close: his head is bowed over it)
        if (t < T.ask) {
          fLens(lp(isNarrow() ? 50 : 42, isNarrow() ? 46 : 38, sgk(t, 0, T.ask)));
          camAt(eye, MASTER_HEAD());
        } else if (t < T.nod) {                                                            // to Pong, then Pong to the master
          const onPong = t < T.ask + 7.2;
          if (cast.pongR) { if (onPong) gaze(cast.pongR, true); else { cast.pongR.neck = null; cast.pongR.lookAt = cast.master.head || null; } }
          fLens(isNarrow() ? 56 : 48);
          camAt(eye, onPong ? PONG_HEAD() : MASTER_HEAD());
        } else {                                                                           // the master, unoffended, returns the wai
          if (cast.pongR) cast.pongR.lookAt = null;
          fLens(lp(isNarrow() ? 56 : 48, isNarrow() ? 52 : 44, smo(sgk(t, T.nod, T.nod + 1.2))));   // (v24.24, L6-1: eased — it jumped 9 % before "Of course")
          camAt(eye, MASTER_HEAD());
          cast.master.bow = t > T.nod + 2.8 && t < T.out - 0.4 ? 0.45 : 0;
        }
        return;
      }
      cast.master.bow = 0;
      if (t < T.shelter) {                                                                 // outside: "Finish already?" — "Let's sit for a bit."
        fLook('AFTER');
        cabCtl.show(false);
        const C0 = D_C0, t1 = T.out + 6.0;
        if (t < t1) {
          /* at the foot of the steps he turns back to the door: Pong comes out after him and stops on the bottom step */
          fWalk(cast.pong, [[RDOOR.x, RDOOR.z + 0.6], [RDOOR.x - 0.3, RDOOR.z + 1.5], [RDOOR.x - 0.5, RDOOR.z + 2.1]], T.out + 0.3, T.out + 2.4, t, { ry0: faceTo(RDOOR.x, RDOOR.z + 0.6, RDOOR.x - 0.3, RDOOR.z + 1.5), ry: faceTo(RDOOR.x - 0.5, RDOOR.z + 2.1, C0[0], C0[1]) });
          gaze(cast.pong, t > T.out + 2.0);
          fLens(isNarrow() ? 58 : 52);
          camAt([C0[0], groundAt(C0[0], C0[1]) + 1.62, C0[1]], headOf(cast.pong, [RDOOR.x - 0.5, 1.6, RDOOR.z + 2.1]));
          return;
        }
        gaze(cast.pong, false);
        /* (v24.5: out through the gateway and round the pickup's nose toward the shelter, where it went over the low wall and
           the folded leaf beside the gate and ended on the bank, off the lane (L5-5); looking on past its end (L5-12)) */
        /* (v24.32) walked as A's walk is now (Chad, of A's: "extremely jerky and awkward"; measured here the same way: the eye
           ran this line at up to 4.0 m/s, a run, its look turning 158°/s, and it passed 0.4 m from the gate's post, which
           filled the middle of a phone's frame — Pong ran past it the same way): he turns from Pong round to the gateway as
           he says "It's okay. Let's sit for a bit." (a turn of 2.0 s, the way the sala is), and walks on at a man's pace
           with Pong two metres behind him; his eyes go to the shelter on "sit", and the cut finds the two of them there.
           (v24.5's view on the shelter, kept: 3 m ahead along the path, the look met the sugar palm beside it as the path
           turned, and its trunk filled the middle of a phone's frame for a second) */
        const sE = walkS(t, t1 + 1.0, 1.4, 1.2), vE = walkV(t, t1 + 1.0, 1.4, 1.2), a = walkEye(WALK_D, sE, vE, groundAt);
        walkOn(cast.pong, WALK_DP, walkS(t, t1 + 1.6, 1.4), walkV(t, t1 + 1.6, 1.4));
        fLens(isNarrow() ? 62 : 56);
        const f = pathAhead(WALK_D, sE, 3.0), fwd = [f[0], 1.45, f[1]], SH = CMP.SHELTER;
        const kt = smo(sgk(t, t1, t1 + 2.0)), ks = smo(sgk(t, t1 + 3.2, t1 + 4.4));
        camAt(a, kt < 1 ? aimTurn(a, headOf(cast.pong, [RDOOR.x - 0.5, 1.6, RDOOR.z + 2.1]), fwd, kt, 1) : aimEase(a, fwd, [SH.x, 1.25, SH.z], ks));
        return;
      }
      if (t < T.dusk) {                                                                    // the roadside shelter: the compound's lights across the wet paddy
        fLook(t < T.shelter + 9.0 ? 'AFTER' : 'YARD0', 6.0);
        cabCtl.show(false);
        const S1 = CMP.SHELTER;
        /* (v24.5: sat square to the paddy, the client beside him on the bench was 94° to his side — past the 72° a gaze
           may turn, so Pong craned his head round, chin up, and still looked past him; side by side on a bench two men
           who talk sit turned to each other: 43° toward the client, a look at him is 51° and one at the sky ahead 38°) */
        fPut(cast.pong, S1.x + 0.5, S1.z + 0.3, SHELTER_RY, { y: 0.04, seated: true });
        const eye = [S1.x - 0.42, 0.48 + 0.78, S1.z + 0.36];
        if (t < T.shelter + 11.4) {
          const onPong = (t > T.shelter + 1.4 && t < T.shelter + 7.2);
          gaze(cast.pong, onPong);
          fLens(isNarrow() ? 60 : 52);
          camAt(eye, onPong ? headOf(cast.pong, [S1.x + 0.5, 1.2, S1.z + 0.3]) : [S1.x - 2.0, 1.4, -6.0]);
        } else {
          bookShot(t, T.shelter + 11.4, T.dusk, [S1.x - 0.4, 0.86, S1.z + 0.08, 0], W.endDline || "Some things I don't need to understand today.");
        }
        return;
      }
      bookAway();
      if (t < T.coda) {                                                                    // the dusk: Pong beside him watching the sky clear; the lens goes up into it
        /* from his seat, never from outside (a shot of the shelter from the road showed Pong alone under it — there is
           no body of his to put beside him — CP9): Pong first, his face up to the clearing sky while the line is said,
           then the compound and the lens rising into the gold over its roofs.
           (v24.5: the turn from his face out to the compound swept across the compound's own sugar palm, three metres in
           front of the seat — photographed at 56 s on a phone its ringed trunk filled the middle of the frame for about a
           second of the closing beat. Any turn from his face, on the right, to the compound, ahead, crosses it, so the turn
           is a CUT on his look, a beat after the line ends, to what he is looking at; and the view rises a little left of
           where it used to, so on a phone the trunk stays outside the frame's right edge) */
        fLook('YARD0', 4.0);
        cabCtl.show(false);
        const S1 = CMP.SHELTER, eye = [S1.x - 0.42, 0.48 + 0.78, S1.z + 0.36];
        fPut(cast.pong, S1.x + 0.5, S1.z + 0.3, SHELTER_RY, { y: 0.04, seated: true });
        cast.pong.lookAt = DUSK_SKY.set(S1.x - 1.5, 7.0, S1.z - 22); cast.pong.neck = null; cast.pong.lookHold = true;
        const CUT = T.dusk + 4.0;                                                          // "…it was time to go." ends at ~55.9
        if (t < CUT) {
          fLens(isNarrow() ? 54 : 46);
          camAt(eye, headOf(cast.pong, [S1.x + 0.5, 1.2, S1.z + 0.3]));
        } else {
          const k = smo(sgk(t, CUT, T.coda - 0.4));
          fLens(lp(isNarrow() ? 54 : 46, isNarrow() ? 48 : 40, k));
          camAt(eye, lp3([S1.x - 2.28, 1.7, S1.z - 8.81], [S1.x - 2.28, 4.6, S1.z - 8.81], k));
        }
        return;
      }
      codaFrame(t - T.coda, 'D');
    }

    /* ---- THE CODA: the taxi home, the shutter again, and the ending's own last image */
    function codaFrame(t, k) {
      bookAway();
      cabCtl.show(false);
      herCtl.show(false);
      if (kit && kit.chill && k === 'C') kit.chill(t < CODA.k3 ? 0.12 : 0, { secs: 0.01, cine: true });
      if (t < CODA.k2) {                                                                   // K1 · the taxi in the rain
        fLook('TAXI');
        /* (v24.33) the street driven, on the coda's clock */
        taxi.d = TST.V * t;
        /* the rain on his window and the city in it; then through the gap between the front seats to the windscreen, the
           wipers and the meter while he cannot find the unit's number; then the window again for "When I got back..."
           (CP9, by photograph: the turn ended on the back of the driver's seat and held it) */
        const T0 = TX, kk = smo(sgk(t, 1.0, 3.2)) * (1 - smo(sgk(t, 7.2, 9.0)));
        fLens(cabLens());
        /* a phone's third of the frame, turned to the front, held the back of the driver's seat and a headrest in the dark
           (CP9, by photograph): it leans a little to the middle and looks higher, over the seats onto the windscreen.
           (v24.21, with the taxi uncle at the wheel, by photograph: aimed there his head was off the frame's right edge —
           the windscreen's middle is 6° right of the lens, his head 32°, a phone holds ±24° — so it aims 19° right,
           between them: the windscreen, the meter, his head, his hand on the wheel) */
        /* (v24.23, Chad: "do as you suggested") a little lower on a phone, 5° under level where it was 2° over: a phone's
           88° is tall, and looking level the black roof took the top two fifths of its frame — now the seat backs, lit,
           take some of it and the windscreen and the uncle stand nearer the middle */
        if (isNarrow()) camAt(lp3([T0 - 0.36, 1.14, 0.5], [T0 - 0.2, 1.18, 0.42], kk), lp3([T0 - 1.2, 1.12, 0.3], [T0 + 0.78, 0.9, -2.42], kk));
        else camAt([T0 - 0.36, 1.14, 0.5], lp3([T0 - 1.2, 1.12, 0.3], [T0 + 0.22, 1.3, -2.6], kk));
        return;
      }
      /* K2 · the shutter again, in grey light; his keys in his hand while the other pats his pocket */
      const S0 = SX;
      mallPass('coda', t);                                                             // (v24.37) a man passing as he opens again
      if (t < CODA.k3) {
        fLook('GREY');
        shop.t1 = 0; shop.u = smo(sgk(t, CODA.k2 + 0.4, CODA.k2 + 4.8)); shop.l1 = 0; shop.ledK = t < CODA.k2 + 3.0 ? 0.02 : 0.7;
        shop.phoneOn = 0; shop.lapOn = 0;                                               // (v24.22: his laptop asleep — nothing has sold)
        if (sBook) bookDraw(sBook, { mode: 'front' });
        /* the bookend of O1 (v24.22: from the corridor, looking in, as O1 now does): the same shutter going up on the same
           shop, in grey light now; then a cut to him at his counter, the keys in his hand, looking down at the laptop
           asleep on the glass while the other hand pats a pocket */
        if (t < CODA.k2 + 4.2) {
          const kk = smo(sgk(t, CODA.k2, CODA.k2 + 4.2));
          fLens(isNarrow() ? 64 : 56);
          camAt(lp3([S0 + 0.25, 1.2, 6.4], [S0 + 0.18, 1.32, 5.5], kk), lp3([S0, 1.55, 3.0], [S0, 1.4, 0.4], kk));
          handFree();
        } else {
          fLens(isNarrow() ? 58 : 50);
          camAt([S0 + 0.3, 1.55, -2.25], [S0 + LAP.x + 0.08, 1.06, LAP.z + 0.12]);
          /* (v24.4, #352, photographed on a phone: held at the palm in the arm's frame the keys were never in the
             picture — the walking hand lies palm-down with its index out, and the ring sat under it. Like the card:
             the grip closes, and the keys hang from it at a point of THIS screen, their ring turned to the lens) */
          handHold(keys, { screen: gripKeys(), face: true, tilt: KEYS_N.tilt });
        }
        return;
      }
      handFree();
      fLook('GREY');
      shop.t1 = 0; shop.u = 1; shop.l1 = 0; shop.ledK = 0.7; shop.lapOn = 0;
      if (k === 'A' || k === 'D') {                                                        // the book on the counter, open at his line
        const line = k === 'A' ? (W.endAline || "I don't know what I saw.") : (W.endDline || "Some things I don't need to understand today.");
        const ents = bookEntries();             // (v24.9: what he did, never a page written in play)
        const pen = sBook ? bookDraw(sBook, { mode: 'back', entries: ents, n: ents.length, last: line, lastK: 1, titleL: W.ledWho || 'Who is he?', titleR: W.ledSaw || 'What I saw' }) : null;
        if (pen) {
          const kk = smo(sgk(t, CODA.k3, CODA.black));
          if (isNarrow()) {
            /* a phone holds the WHOLE line: aimed at its middle (the hand writes ~7.7 page pixels a letter) and drawn back
               until it fits a third of a desktop's width — CP9, by photograph: the push-in cut "I don't know what I saw."
               to "I don't know what I s" at the last image of the chapter, and D's longer line never fitted at all */
            const n = bookPoint(sBook, pen[0] - line.length * 3.9, pen[1]);
            const f = Math.max(1, 0.0262 * line.length / 0.405 * (0.462 / Math.max(0.3, camera.aspect)));
            fLens(40);
            camAt([n.x, n.y + (0.34 - 0.02 * kk) * f, n.z + (-0.22 + 0.015 * kk) * f], [n.x, n.y, n.z + 0.02]);
          } else {
            const n = bookPoint(sBook, pen[0] - 140, pen[1]);
            fLens(lp(34, 28, kk));
            camAt([n.x + 0.0, n.y + 0.34 - 0.06 * kk, n.z - 0.22 + 0.04 * kk], [n.x, n.y, n.z + 0.02]);
          }
        }
      } else if (k === 'B') {                                                              // his phone lights: the Ajahn
        shop.phoneOn = wallNow() - (t - CODA.k3 - 0.6); shop.phoneWho = 'ajahn';
        fLens(isNarrow() ? 50 : 42);
        camAt([S0 + 0.42, 1.42, -1.92], [S0 + 0.48, 1.06, -1.51]);
      } else {                                                                             // C · the glass case, quiet
        /* (v24.32, Chad: "when he is back to his shop, why does a shadow suddenly appear and the player gets shocked? No need
           for that. No need to have that shadow and no need to have a shocked effect.") his own dark shape in the glass, his
           flinch and its gasp are gone: he stands at his case and looks into it, the same frame without them (aimed, since
           v24.4's #352, so the reflection's place sat 45 % of the way to the frame's left edge on THIS screen) */
        const gx = 1.95, ez = 0.6, ex = 0.95, rx = gx + (gx - ex) + 0.02, rz = ez - 0.05;
        const fov = isNarrow() ? 54 : 46; fLens(fov);
        const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * innerWidth / Math.max(1, innerHeight));
        const b = Math.atan2(rz - ez, rx - ex) + Math.atan(0.45 * Math.tan(half));
        camAt([S0 + ex, 1.6, ez], [S0 + gx, 1.45, ez + Math.tan(b) * (gx - ex)]);
      }
    }

    const films = {
      begin(key, c, api) {
        FL.key = key; FL.lit = ''; FL.api = api; FL.stings = (c && c.stings) || []; FL.once = new Set();
        /* his hands are not in the films (but for what he holds and his wai) — and nothing else gives them back after one
           (chapter 4's law), so end() does */
        if (api && api.handsRoot) { FL.hands = api.handsRoot; api.handsRoot.visible = false; }
        if (key !== 'open') { play.signsOn = false; matZone.visible = false; }
        /* the master looks at the one in front of him in the endings as he does in play (his `look`: 0 while his eyes
           are shut) — a look outside play is opt-in (CP9, by photograph: in every ending he talked over the lens to the
           ceiling, because his answering take tips his chin up and nothing held his face on the client) */
        if (cast.master) cast.master.lookFilm = key !== 'open';
        if (key === 'storm') stormDrone();             // (v24.12: the storm film's drone, stopped with the rain by stormEnd)
      },
      /* (v35.0) ON A CUT'S OWN PICTURE THE HEADS ARE LAID BEFORE THE LENS READS THEM: it read them as the picture before had left them, and after every cut to a face
         it stood a degree or two aside for one picture and sprang */
      frame(key, t, api) { films.draw(key, t, api); if (lensFar()) { peopleTick(wallNow(), 0); films.draw(key, t, api); } },
      draw(key, t, api) {
        if (FL.key !== key) films.begin(key, null, api);
        fTalk(t);
        if (key === 'storm') stormFrame(t);
        else if (key === 'open') openFrame(t);
        else if (key === 'A') endA(t);
        else if (key === 'B') endB(t);
        else if (key === 'C') endC(t);
        else if (key === 'D') endD(t);
      },
      /* the films leave nothing behind them: the pickup home, the cabin shut, the books and props away, the people back
         to their places, the light and the lens the play's (a scene's own end, a skip, a Retry) */
      end() {
        waiAt(0);
        handFree();
        bookAway(); guava.visible = false; keys.visible = false;
        if (shop.pen) { shop.pen.position.set(PEN_AT.x, COUNTER.h + 0.046 + 0.0048, PEN_AT.z); shop.pen.rotation.set(0, -0.5, Math.PI / 2); shop.pen.visible = true; }
        if (sBook) bookDraw(sBook, { mode: 'front' });
        pickupHome(); cabCtl.show(false); cabCtl.drops(0);
        shop.phoneOn = 0; shop.lapOn = 0;
        for (const P of people) P.filmWalk = 0;
        if (cast.stall) cast.stall.group.visible = false;
        if (FL.hidPong && cast.pong && cast.pong.group) cast.pong.group.visible = true;
        FL.hidPong = false;
        if (cast.master) { cast.master.bow = 0; cast.master.look = 1; cast.master.lookFilm = false; }
        for (const P of [cast.pongR, cast.pongCab, cast.pong, cast.noi]) if (P) { P.lookAt = P.lookHome || null; P.neck = null; }
        if (room.cup) room.cup.rotation.z = 0;
        if (kit && kit.chill) kit.chill(0, { secs: 0.01, cine: false });
        camera.rotation.z = 0;
        if (FL.hands) { FL.hands.visible = true; FL.hands = null; }
        FL.key = ''; FL.lit = ''; FL.stings = []; FL.api = null;
      }
    };

    /* ---------------------------------------------------------- lifecycle */
    function snap() { return { phase }; }
    function restore() {}
    function reset() {
      films.end();                                       // a film's props, people and pickup back where play keeps them (CP9)
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      booted = false; preplaced = ''; dayClock.t = 0; lastWall = 0; pausedAt = 0;
      worldRun++; wDark = false; decOpen = false;
      worldS.visible = false; worldT.visible = false;
      cabCtl.show(false); cabCtl.drops(0);
      for (const h of hotspots) { h.done = false; h.dwellT = 0; }
      if (kit) {
        /* a minigame or an order left from the run before goes with it, whoever calls this (the engine's kitReset does
           both too; a reset is never trusted to come after it — CP8: the storm's brief stood over a resumed decision) */
        if (kit.abortEvent) kit.abortEvent();
        kit.objective(null, { complete: false });
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.pray) kit.pray(false, { secs: 0 });
        kit.presence(0);
        kit.daylight(null, 0);
        kit.setPhase('arrive');
        if (kit.captions) kit.captions(null);
        if (kit.rain) kit.rain(0);
        kit.waypoint(null);
      }
      domeTint('YARD0', 0);
      lookName = 'YARD0'; hushAt = -1;
      for (const k in bedMix) bedMix[k] = 0;
      phase = 'arrive';
      /* THE PLAY, BACK TO ITS FIRST FRAME (the v8.1 law: whatever a beat stated is cleared by whatever resets it) */
      play.run++;
      play.asked.clear(); play.busy = false;
      play.greeted = false; play.tree = false; play.pongAtDoor = false; play.calledAt = 0; play.called = false;
      play.item = ''; play.offerOn = false; play.offered = false;
      play.signs.clear(); play.signsOn = false; play.herSeen = false; play.kneeling = false; play.turning = null;
      play.breathNext = 0; play.gestNext = 0; play.chantNext = 0;
      play.clothSeen = false; play.gestSeen = false; play.gustNext = 0; room.gustT = 0; play.doorWp = undefined; play.chantAt = 0; play.slateAt = 0;   // (v24.5: L1-5, L1-2, L5-13, L5-7; v24.24: the slate)
      droneStop(0); chantStop(0);
      boardSet(14); slateWrite(null);
      matZone.visible = false; tray.visible = false;
      /* the dog asleep again, as the day began (it wakes in the film's O7) */
      dog.up = 0; dog.standW = 0; dog.lookW = 0; dog.barkT0 = 0; dog.cue = null; dog.lastNear = -1e9;
      /* the people where the day began */
      for (const P of people) { P.walk = null; P.lookAt = P.lookHome || null; P.hideUnseen = false; P.pendingOut = false; P.talkUntil = 0; P.turnTo = null; if (P.one) P.one.until = 0; }
      const at = (P, x, z, ry, y, seated) => whenReady(P, () => { P.group.visible = true; personPut(P, x, z, ry, y); seatNow(P, seated); });
      at(cast.pong, 3.45, 11.6, Math.PI, undefined, false);
      at(cast.noi, CMP.BOARD.x + 0.62, CMP.BOARD.z + 0.42, -0.46, undefined, false);
      whenReady(cast.noiR, (P) => { P.group.visible = false; personPut(P, 1.55, -1.0, -2.2); });
      if (cast.master) cast.master.look = 1;
      herCtl.show(false); herCtl.at('door');
      /* the room as he will find it */
      roomCtl.tube(true); roomCtl.candles(false, 0.01); roomCtl.rain(0, 0.01);
      roomCtl.cup(0); roomCtl.clothShift(false); roomCtl.clock(true); roomCtl.smokeStraight(false);
      chg.cup.pos.x = RX + RMC.CUP[0].x; chg.cup.pos.z = RMC.CUP[0].z;
    }
    function blockers() {
      const out = [];
      const b = (o, pad = 0.20) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); out.push(bb); };
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const w of walls) b(w);
      for (const s of solids) solid(s);
      return out;
    }
    function dispose() {
      alive = false;
      for (const st of yard.stands) st.userData.disposeTrees?.();
      for (const g of yard.kitGeos) g.dispose();
      for (const m of yard.kitMats) m.dispose();
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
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
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    return (S = {
      world, noteTex, blockers: blockers(), groundAt,
      /* PONG'S FACE MOVES (31 Dec 2026; Chad's R170, R307, R377): his own model untouched, his face laid on whichever of his three bodies is drawn: in the car, in the yard, in the room (src/faces/plain.mjs); what he feels on a line: masters/v34.0/faces/notes/e4c1.txt */
      faced: { load: 'e4c1faces', secs: SECS, people: { pong: { person: () => { for (const P of [cast.pongCab, cast.pongR, cast.pong]) { if (!P || !P.ready || !P.group) continue; let on = true; for (let q = P.group; q; q = q.parent) if (!q.visible) { on = false; break; } if (on) return P; } return cast.pong; }, file: 'ponghf', code: 'pg1', body: /BakedMaterial/, self: { seed: 73, lead: 'right', shows: 0.8, hold: 0.5, smile: 0.45, frown: 0.45, knit: 0.4, lift: 0.75, blink: 4.1, apart: 1.8, low: 0.2 }, mood: ['polite', 0.2] } } },
      ready: () => true,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      /* the engine's sky rides with him in the rice country (its dome is behind ours); the room, the shop and the taxi
         carry theirs with them (chapter 4's L4-2: away from the origin the engine's sky stood out of reach) */
      skyAt: () => ({ x: yaw.position.x, z: yaw.position.z }),
      /* his footfall: bare on the room's tiles (his sandals stay at its door — CP13, L2-16: the shod four walked the room);
         the engine's own everywhere else */
      stepSound: () => (worldOf(yaw.position.x) === 'R' ? 'w4barestep' : null),
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      film: { RX, SX, TX, YARD, GATE, ROAD_Z, RM, RDOOR, R_ARRIVE, MASTER, CMAT, SHOP, COR, COUNTER, worldC, worldR, worldS, worldT },
      pileVia: { what: 'the receiving room\'s door (pressing it carries him inside)', x: RDOOR.x, z: RDOOR.z + 0.9 },
      arrivals: [{ what: 'the receiving room (just inside its door)', x: R_ARRIVE.x, z: R_ARRIVE.z }],
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine, queueLine, queueFn, queueGap,
      look, presets: PRESETS, dome: domeLive, worldOf, room: roomCtl, rmc: RMC, roomState: room, yard, cmp: CMP, doorView,
      shop: shopCtl, shopState: shop, cab: cabCtl, cabState: cab, taxi, films,
      cast, her: herCtl, herState: her, shadow, mends: twinMends,
      person: { talk: personTalk, do: personDo, rest: personRest, walk: personWalk, put: personPut, sit: personSit, ready: whenReady },
      play: { state: play, ask: askPong, askOpen, sign, kneel, offer, enterRoom, greet, treeLook, chooseItem, matZone, tray, herPos, chg, pongDoor: PONG_DOOR, bookEntries,
              spots: { smoke: smokePos, cloth: clothPos, shadow: shadowPos } },
      castInfo: () => Object.fromEntries(Object.entries(cast).map(([k, P]) => [k, P && { ready: P.ready, diag: P.diag || null,
        pos: [+P.group.position.x.toFixed(2), +P.group.position.y.toFixed(2), +P.group.position.z.toFixed(2)], vis: P.group.visible,
        /* where his face points against the lens, in degrees (what a look at the lens is graded on) */
        faceToLens: (() => { if (!P.ready || !P.head || !P.faceLocal) return null;
          const hq = new THREE.Quaternion(), hp = new THREE.Vector3(), cp = new THREE.Vector3();
          P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(hq); P.head.getWorldPosition(hp); camera.getWorldPosition(cp);
          return +THREE.MathUtils.radToDeg(P.faceLocal.clone().applyQuaternion(hq).angleTo(cp.sub(hp).normalize())).toFixed(1); })(),
        looking: P.lookAt === camera ? 'lens' : P.lookAt ? 'thing' : (P.look > 0 ? 'play' : null), lookW: +P.lookW.toFixed(2) }])),
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], world: worldOf(yaw.position.x),
                     until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null, decOpen,
                     dog: dog.ready ? { up: +dog.up.toFixed(2), stand: +dog.standW.toFixed(2), look: +dog.lookW.toFixed(2), scale: +dog.scale.toFixed(5), lieY: +dog.lieY.toFixed(3) } : null }),
      dogCue: (o) => dogScene(o),                        // (probes: the dog posed from outside, as a scene poses it)
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

  /* ====================================================== THE ROOM'S DRAWN SURFACES (CP4)
     Every sheet here is drawn on a canvas (CSP-safe, no download), and each is this chapter's own (FRESH, §3.2): an old
     receiving room in the rice country, nothing of a flat in Singapore or a shop in Golden Mile. The words on them are
     world art (the jetty sign's precedent, v14.5): a calendar says what is printed on it. */
  const THAI_FONT = 'Loma, "Noto Sans Thai", "Sarabun", Tahoma, "Leelawadee UI", sans-serif';
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function sized(cnv, W, H) { const [c, x] = cnv(W); c.height = H; return [c, x]; }
  function speckle(x, W, H, r, n, rgb, a0, a1, s0 = 1, s1 = 2) {
    for (let i = 0; i < n; i++) {
      const s = s0 + r() * (s1 - s0);
      x.fillStyle = `rgba(${rgb},${(a0 + r() * (a1 - a0)).toFixed(3)})`; x.fillRect(r() * W, r() * H, s, s);
    }
  }
  /* a soft blob drawn three times across the sheet's width, so a sheet that repeats along u never shows a seam */
  function blobWrapped(x, W, px, py, rr, inner, outer = 'rgba(0,0,0,0)') {
    for (const ox of [-W, 0, W]) {
      const g = x.createRadialGradient(px + ox, py, 0, px + ox, py, rr); g.addColorStop(0, inner); g.addColorStop(1, outer);
      x.fillStyle = g; x.fillRect(px + ox - rr, py - rr, rr * 2, rr * 2);
    }
  }

  /* the floor: old encaustic cement tiles, 20 cm — cream, a brick-red flower in each, slate-green quarter-rounds that
     meet as rings across four tiles, ochre lozenges on the joints; faded by forty years of feet, the grout dark */
  function makeCementTiles(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4407), T = S / 2;
    const GROUND = '#e0d2b4', GREEN = '#5b7a69', RED = '#9e4733', OCHRE = '#c2964e';
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      x.save(); x.translate(i * T, j * T);
      x.beginPath(); x.rect(0, 0, T, T); x.clip();
      x.fillStyle = GROUND; x.fillRect(0, 0, T, T);
      for (const [cx, cy] of [[0, 0], [T, 0], [0, T], [T, T]]) {
        x.fillStyle = GREEN; x.beginPath(); x.arc(cx, cy, T * 0.34, 0, Math.PI * 2); x.fill();
        x.fillStyle = GROUND; x.beginPath(); x.arc(cx, cy, T * 0.255, 0, Math.PI * 2); x.fill();
        x.fillStyle = RED; x.beginPath(); x.arc(cx, cy, T * 0.13, 0, Math.PI * 2); x.fill();
        x.fillStyle = GROUND; x.beginPath(); x.arc(cx, cy, T * 0.05, 0, Math.PI * 2); x.fill();
      }
      x.fillStyle = OCHRE;
      for (const [cx, cy] of [[T / 2, 0], [T / 2, T], [0, T / 2], [T, T / 2]]) {
        x.beginPath(); x.moveTo(cx, cy - T * 0.075); x.lineTo(cx + T * 0.075, cy); x.lineTo(cx, cy + T * 0.075); x.lineTo(cx - T * 0.075, cy); x.closePath(); x.fill();
      }
      x.save(); x.translate(T / 2, T / 2);
      x.strokeStyle = GREEN; x.lineWidth = T * 0.02; x.beginPath(); x.arc(0, 0, T * 0.29, 0, Math.PI * 2); x.stroke();
      for (let k = 0; k < 4; k++) {
        x.save(); x.rotate(Math.PI / 4 + k * Math.PI / 2);
        x.fillStyle = RED; x.beginPath(); x.ellipse(0, -T * 0.135, T * 0.058, T * 0.125, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = GROUND; x.beginPath(); x.ellipse(0, -T * 0.14, T * 0.02, T * 0.075, 0, 0, Math.PI * 2); x.fill();
        x.restore();
        x.save(); x.rotate(k * Math.PI / 2);
        x.fillStyle = GREEN; x.beginPath(); x.ellipse(0, -T * 0.205, T * 0.025, T * 0.05, 0, 0, Math.PI * 2); x.fill();
        x.restore();
      }
      x.fillStyle = OCHRE; x.beginPath(); x.arc(0, 0, T * 0.05, 0, Math.PI * 2); x.fill();
      x.fillStyle = RED; x.beginPath(); x.arc(0, 0, T * 0.02, 0, Math.PI * 2); x.fill();
      x.restore();
      /* each tile its own wear: a tile is never quite the next one's colour */
      x.fillStyle = `rgba(${r() < 0.5 ? '238,228,206' : '120,100,80'},${(0.05 + r() * 0.1).toFixed(3)})`; x.fillRect(0, 0, T, T);
      x.strokeStyle = 'rgba(64,56,46,0.9)'; x.lineWidth = 4; x.strokeRect(0, 0, T, T);
      x.restore();
    }
    x.fillStyle = 'rgba(236,224,200,0.16)'; x.fillRect(0, 0, S, S);           // forty years of feet
    speckle(x, S, S, r, 2600, '60,48,36', 0.05, 0.18, 1, 2.5);
    speckle(x, S, S, r, 900, '250,244,228', 0.08, 0.2, 1, 3);
    x.lineCap = 'round';
    for (let i = 0; i < 40; i++) {                                           // scratches, pale
      const px = r() * S, py = r() * S, a = r() * Math.PI * 2, l = 10 + r() * 40;
      x.strokeStyle = `rgba(250,244,230,${(0.08 + r() * 0.12).toFixed(3)})`; x.lineWidth = 0.6 + r();
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    }
    for (let i = 0; i < 14; i++) {                                           // chips at the tile corners
      const k = r() < 0.5 ? 0 : T, m = r() < 0.5 ? 0 : T, px = k + (r() - 0.5) * 10, py = m + (r() - 0.5) * 10;
      x.fillStyle = 'rgba(92,80,66,0.55)'; x.beginPath(); x.arc(px, py, 2 + r() * 4, 0, Math.PI * 2); x.fill();
    }
    return done(THREE, c, true);
  }

  /* the room's walls: an old mint distemper, mottled where the damp came and went, a darker dado to a metre under a
     painted line, a dark plinth; the sheet maps 2.0 m across and the room's whole height up (row 0 the ceiling) */
  function makeMintWall(THREE, cnv, H) {
    const Wd = 512, Hd = 768, [c, x] = sized(cnv, Wd, Hd), r = rng(4409);
    const row = (m) => Hd * (1 - m / H);
    x.fillStyle = '#a9d2bf'; x.fillRect(0, 0, Wd, Hd);
    for (let i = 0; i < 60; i++) {
      const lt = r() < 0.6;
      blobWrapped(x, Wd, r() * Wd, r() * row(1.0), 40 + r() * 110, lt ? 'rgba(214,238,226,0.09)' : 'rgba(120,158,138,0.07)');
    }
    /* the soot of years under the ceiling, and the tide-marks where the roof has leaked before */
    const g = x.createLinearGradient(0, 0, 0, row(H - 0.5)); g.addColorStop(0, 'rgba(70,74,60,0.32)'); g.addColorStop(1, 'rgba(70,74,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, Wd, row(H - 0.5));
    for (let k = 0; k < 3; k++) {
      x.strokeStyle = `rgba(140,118,78,${(0.1 + r() * 0.08).toFixed(3)})`; x.lineWidth = 2 + r() * 2;
      x.beginPath(); const y0 = row(H - 0.12 - r() * 0.25);
      for (let px = -8; px <= Wd + 8; px += 16) x.lineTo(px, y0 + Math.sin(px * 0.03 + k * 2) * 6 + (r() - 0.5) * 4);
      x.stroke();
    }
    /* hairline cracks in the plaster */
    x.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      let px = r() * Wd, py = r() * row(1.2);
      x.strokeStyle = `rgba(70,96,84,${(0.25 + r() * 0.2).toFixed(3)})`; x.lineWidth = 0.8;
      x.beginPath(); x.moveTo(px, py);
      for (let s = 0; s < 6 + r() * 6; s++) { px += (r() - 0.5) * 22; py += 6 + r() * 16; x.lineTo(px, py); }
      x.stroke();
    }
    speckle(x, Wd, row(1.0), r, 2400, '255,255,255', 0.03, 0.08, 1, 2.5);
    speckle(x, Wd, row(1.0), r, 1800, '60,90,76', 0.03, 0.08, 1, 2.5);
    /* the dado: the same green, a shade deeper, scuffed low where chairs and feet have been */
    const yD = row(1.0), yP = row(0.1);
    x.fillStyle = '#7fab96'; x.fillRect(0, yD, Wd, yP - yD);
    for (let i = 0; i < 40; i++) blobWrapped(x, Wd, r() * Wd, yD + r() * (yP - yD), 20 + r() * 50, r() < 0.5 ? 'rgba(170,206,186,0.08)' : 'rgba(60,92,78,0.08)');
    for (let i = 0; i < 26; i++) blobWrapped(x, Wd, r() * Wd, yP - 6 - r() * 50, 8 + r() * 26, 'rgba(48,52,44,0.16)');
    speckle(x, Wd, yP - yD, r, 1400, '40,64,54', 0.04, 0.12, 1, 2);
    x.fillStyle = '#466e5c'; x.fillRect(0, yD - 3, Wd, 5);                  // the painted line
    x.fillStyle = 'rgba(220,240,230,0.35)'; x.fillRect(0, yD - 4, Wd, 1);
    x.fillStyle = '#34483f'; x.fillRect(0, yP, Wd, Hd - yP);                // the plinth
    speckle(x, Wd, Hd - yP, r, 600, '20,26,22', 0.1, 0.3, 1, 2);
    for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(20,26,22,${(0.1 + r() * 0.2).toFixed(3)})`; x.fillRect(r() * Wd, yP + r() * (Hd - yP), 2, 2); }
    const t = done(THREE, c, true); t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  }

  /* the ceiling: painted fibre-cement boards on battens, 60 cm square, yellowed; the sheet is 1.2 m */
  function makeCeilBoards(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4421);
    x.fillStyle = '#e2dac4'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 24; i++) blobWrapped(x, S, r() * S, r() * S, 10 + r() * 40, r() < 0.5 ? 'rgba(200,186,150,0.16)' : 'rgba(246,242,230,0.2)');
    speckle(x, S, S, r, 900, '120,104,70', 0.04, 0.1);
    x.fillStyle = '#b9ad8c';
    for (const p of [0, S / 2, S]) { x.fillRect(p - 5, 0, 10, S); x.fillRect(0, p - 5, S, 10); }
    x.fillStyle = 'rgba(255,250,236,0.4)';
    for (const p of [0, S / 2, S]) { x.fillRect(p - 5, 0, 2, S); x.fillRect(0, p - 5, S, 2); }
    x.fillStyle = 'rgba(70,60,40,0.55)';
    for (const p of [0, S / 2]) for (let k = 16; k < S; k += 32) { x.fillRect(p - 1, k, 2, 2); x.fillRect(k, p - 1, 2, 2); }
    return done(THREE, c, true);
  }

  /* oiled teak boards, old and dark, the planks running along u; for the platform, the table, the door */
  function makePlanks(THREE, cnv, seed, base = [92, 58, 34]) {
    const S = 256, [c, x] = cnv(S), r = rng(seed), N = 4, Ph = S / N;
    for (let k = 0; k < N; k++) {
      const d = (r() - 0.5) * 22, col = base.map(v => Math.max(0, Math.min(255, Math.round(v + d))));
      x.fillStyle = `rgb(${col.join(',')})`; x.fillRect(0, k * Ph, S, Ph);
      for (let i = 0; i < 34; i++) {
        const y0 = k * Ph + 3 + r() * (Ph - 6), dark = r() < 0.6;
        x.strokeStyle = dark ? `rgba(30,16,6,${(0.12 + r() * 0.22).toFixed(3)})` : `rgba(170,120,80,${(0.08 + r() * 0.14).toFixed(3)})`;
        x.lineWidth = 0.7 + r() * 1.6; x.beginPath(); x.moveTo(-4, y0);
        for (let px = 0; px <= S + 8; px += 32) x.lineTo(px, y0 + Math.sin(px * 0.021 + i) * 2.2 + (r() - 0.5) * 1.4);
        x.stroke();
      }
      if (r() < 0.6) {                                                         // a knot
        const kx = r() * S, ky = k * Ph + Ph * (0.3 + r() * 0.4);
        for (let q = 5; q > 0; q--) { x.strokeStyle = `rgba(36,18,8,${0.1 + q * 0.05})`; x.lineWidth = 1; x.beginPath(); x.ellipse(kx, ky, q * 3.4, q * 1.4, 0, 0, Math.PI * 2); x.stroke(); }
      }
      x.fillStyle = 'rgba(16,8,2,0.85)'; x.fillRect(0, k * Ph, S, 2);            // the joint
      x.fillStyle = 'rgba(190,140,96,0.18)'; x.fillRect(0, k * Ph + 2, S, 1);
    }
    speckle(x, S, S, r, 700, '20,10,4', 0.08, 0.2, 1, 2);
    return done(THREE, c, true);
  }

  /* the client's mat: a sueah of woven reed, natural with dyed bands — a red border, green stripes, a red lozenge */
  function makeReedMat(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    const col = (i, j) => {
      const b = Math.min(i, j, S / 4 - 1 - i, S / 4 - 1 - j);                 // distance from the edge, in strands
      const ci = Math.abs(i - S / 8 + 0.5), cj = Math.abs(j - S / 8 + 0.5);
      if (b < 3) return [150, 44, 34];
      if (b >= 5 && b < 7) return [62, 98, 70];
      if (ci + cj < 8 && ci + cj > 5) return [150, 44, 34];
      return [200, 178, 120];
    };
    for (let j = 0; j < S / 4; j++) for (let i = 0; i < S / 4; i++) {
      const base = col(i, j), over = ((i >> 1) + j) % 2 === 0, d = over ? 14 : -18;
      x.fillStyle = `rgb(${base.map(v => Math.max(0, Math.min(255, v + d + (r() - 0.5) * 10))).join(',')})`;
      x.fillRect(i * 4, j * 4, 4, 4);
      x.fillStyle = over ? 'rgba(255,240,200,0.18)' : 'rgba(40,24,8,0.22)';
      if (over) x.fillRect(i * 4, j * 4, 4, 1); else x.fillRect(i * 4, j * 4 + 3, 4, 1);
    }
    speckle(x, S, S, r, 500, '60,40,20', 0.06, 0.16);
    return done(THREE, c, false);
  }

  /* a pseudo-Khom letter for a yant — a loop, a hook and a tail, varied by the stream; the look of the script, not words */
  function yantGlyph(x, cx, cy, s, r) {
    x.beginPath(); x.arc(cx - s * 0.22, cy + s * 0.16, s * 0.15, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.moveTo(cx - s * 0.08, cy + s * 0.16);
    x.bezierCurveTo(cx - s * 0.02, cy - s * (0.3 + r() * 0.2), cx + s * 0.3, cy - s * 0.3, cx + s * 0.26, cy + s * (0.1 + r() * 0.2));
    x.stroke();
    if (r() < 0.6) { x.beginPath(); x.moveTo(cx + s * 0.26, cy + s * 0.2); x.quadraticCurveTo(cx + s * 0.36, cy + s * 0.42, cx + s * 0.12, cy + s * 0.38); x.stroke(); }
    if (r() < 0.5) { x.beginPath(); x.arc(cx + s * 0.1, cy - s * 0.36, s * 0.07, 0, Math.PI * 2); x.stroke(); }
  }
  function unalome(x, cx, top, bottom, s) {
    x.beginPath();
    for (let a = 0; a < Math.PI * 4.2; a += 0.2) { const rr = s * 0.04 + a * s * 0.025; x.lineTo(cx + Math.cos(a) * rr, bottom - s * 0.25 + Math.sin(a) * rr * 0.8); }
    x.stroke();
    x.beginPath(); x.moveTo(cx, bottom - s * 0.25);
    let y = bottom - s * 0.45, side = 1;
    while (y > top + s * 0.25) { x.lineTo(cx + side * s * 0.12, y); y -= s * 0.16; side = -side; }
    x.lineTo(cx, top + s * 0.12); x.stroke();
    x.beginPath(); x.arc(cx, top + s * 0.05, s * 0.035, 0, Math.PI * 2); x.fill();
  }
  /* the yant cloths on the master's wall (pha yant): red ink on yellowed cotton, a frame, a grid or a wheel of letters,
     the unalome over them — two of this room's own designs */
  function makeYantCloth(THREE, cnv, kind) {
    const W = 256, Hh = 340, [c, x] = sized(cnv, W, Hh), r = rng(kind === 'wheel' ? 4433 : 4431);
    x.fillStyle = '#eee3cb'; x.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 26; i++) { const px = r() * W, py = r() * Hh, rr = 10 + r() * 50, g = x.createRadialGradient(px, py, 0, px, py, rr); g.addColorStop(0, 'rgba(196,164,108,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
    speckle(x, W, Hh, r, 900, '150,120,70', 0.05, 0.12);
    const ink = 'rgba(158,22,26,0.92)';
    x.strokeStyle = ink; x.fillStyle = ink; x.lineCap = 'round'; x.lineJoin = 'round';
    x.lineWidth = 3; x.strokeRect(12, 12, W - 24, Hh - 24); x.lineWidth = 1.2; x.strokeRect(18, 18, W - 36, Hh - 36);
    x.lineWidth = 1.6;
    if (kind === 'wheel') {
      const cx = W / 2, cy = 188;
      unalome(x, cx, 26, 96, 70);
      for (const rr of [92, 70, 30]) { x.beginPath(); x.arc(cx, cy, rr, 0, Math.PI * 2); x.stroke(); }
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * Math.PI * 2;
        x.beginPath(); x.moveTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30); x.lineTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70); x.stroke();
        const am = a + Math.PI / 8;
        yantGlyph(x, cx + Math.cos(am) * 50, cy + Math.sin(am) * 50, 15, r);
        yantGlyph(x, cx + Math.cos(am) * 81, cy + Math.sin(am) * 81, 12, r);
      }
      yantGlyph(x, cx, cy, 22, r);
      for (let k = 0; k < 6; k++) yantGlyph(x, 40 + k * 35, 304, 14, r);
    } else {
      unalome(x, W / 2, 24, 92, 66);
      const gx = 40, gy = 106, cs = 58;
      for (let k = 0; k <= 3; k++) { x.beginPath(); x.moveTo(gx + k * cs, gy); x.lineTo(gx + k * cs, gy + 3 * cs); x.stroke(); x.beginPath(); x.moveTo(gx, gy + k * cs); x.lineTo(gx + 3 * cs, gy + k * cs); x.stroke(); }
      x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + 3 * cs, gy + 3 * cs); x.moveTo(gx + 3 * cs, gy); x.lineTo(gx, gy + 3 * cs); x.stroke();
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) yantGlyph(x, gx + cs * (i + 0.5), gy + cs * (j + 0.5) + (i === j || i + j === 2 ? 10 : 0), 17, r);
      for (let k = 0; k < 6; k++) yantGlyph(x, 40 + k * 35, 300, 14, r);
    }
    return done(THREE, c, false);
  }

  /* a provincial gold shop's calendar — the shop's name and 金 on red and gold, a golden chedi at sunset, the month:
     the kind of calendar every shop in the town gives away in December */
  function makeGoldCalendar(THREE, cnv) {
    const W = 256, Hh = 420, [c, x] = sized(cnv, W, Hh), r = rng(4437);
    x.fillStyle = '#f2ecdc'; x.fillRect(0, 0, W, Hh);
    x.fillStyle = '#b0161c'; x.fillRect(0, 0, W, 128);
    x.strokeStyle = '#e4bd56'; x.lineWidth = 3; x.strokeRect(6, 6, W - 12, 116);
    x.fillStyle = '#e4bd56'; x.beginPath(); x.arc(44, 50, 28, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#b0161c'; x.font = 'bold 34px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('金', 44, 52);
    x.fillStyle = '#f4d670'; x.textAlign = 'left';
    x.font = `bold 21px ${THAI_FONT}`; x.fillText('ห้างทอง', 84, 36);
    x.font = `bold 25px ${THAI_FONT}`; x.fillText('สุขใจ', 84, 68);
    x.font = `13px ${THAI_FONT}`; x.fillText('ทองรูปพรรณ  ทองคำแท่ง', 16, 106);
    const g = x.createLinearGradient(0, 132, 0, 262); g.addColorStop(0, '#e98a3c'); g.addColorStop(0.6, '#f4c26a'); g.addColorStop(1, '#7a4a2a');
    x.fillStyle = g; x.fillRect(10, 132, W - 20, 130);
    x.fillStyle = '#5a3418'; x.fillRect(10, 238, W - 20, 24);
    x.fillStyle = '#c99a2e';                                                     // a chedi: a bell on a stepped base, rings, a spire
    x.fillRect(98, 228, 60, 10); x.fillRect(106, 220, 44, 8);
    x.beginPath(); x.moveTo(108, 220); x.quadraticCurveTo(108, 184, 128, 178); x.quadraticCurveTo(148, 184, 148, 220); x.closePath(); x.fill();
    for (let k = 0; k < 5; k++) x.fillRect(122 - k * 0.6 + k * 0.6, 170 - k * 6, 12 - k * 1.6, 4);
    x.beginPath(); x.moveTo(124, 142); x.lineTo(128, 112 + 30); x.lineTo(132, 148); x.lineTo(124, 148); x.fill();
    x.fillRect(127, 132, 2, 18);
    x.fillStyle = '#3a2a2a'; x.font = `bold 20px ${THAI_FONT}`; x.textAlign = 'center'; x.fillText('ตุลาคม', W / 2, 286);
    const days = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    x.font = `11px ${THAI_FONT}`;
    for (let k = 0; k < 7; k++) { x.fillStyle = k === 0 ? '#b0161c' : '#3a2a2a'; x.fillText(days[k], 26 + k * 34, 308); }
    x.font = 'bold 13px sans-serif';
    let d = 1;
    for (let row = 0; row < 5; row++) for (let k = 0; k < 7; k++) {
      if (row === 0 && k < 3) continue;
      if (d > 31) break;
      x.fillStyle = k === 0 ? '#b0161c' : '#2a2a2a'; x.fillText(String(d++), 26 + k * 34, 328 + row * 20);
    }
    speckle(x, W, Hh, r, 400, '120,100,70', 0.04, 0.1);
    return done(THREE, c, false);
  }

  /* the pendulum clock's dial: cream, Roman hours, a brass ring printed round it */
  function makeClockDial(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#efe6cc'; x.beginPath(); x.arc(64, 64, 62, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#b08a3a'; x.lineWidth = 4; x.beginPath(); x.arc(64, 64, 60, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#2a241c'; x.font = 'bold 12px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const RN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let h = 0; h < 12; h++) { const a = h / 12 * Math.PI * 2; x.fillText(RN[h], 64 + Math.sin(a) * 46, 64 - Math.cos(a) * 46); }
    x.strokeStyle = '#2a241c'; x.lineWidth = 1;
    for (let m = 0; m < 60; m++) { const a = m / 60 * Math.PI * 2, r0 = m % 5 ? 55 : 52; x.beginPath(); x.moveTo(64 + Math.sin(a) * r0, 64 - Math.cos(a) * r0); x.lineTo(64 + Math.sin(a) * 57, 64 - Math.cos(a) * 57); x.stroke(); }
    return done(THREE, c, false);
  }

  /* the storm through the louvres and the door: a dark violet sky in rolls, the paddies' tree line, two sugar palms and
     the compound's fence. Painted at half the brightness wanted, because the renderer's exposure lifts it (v8.9) */
  function makeStormView(THREE, cnv, seed, yard) {
    const W = 512, Hh = 320, [c, x] = sized(cnv, W, Hh), r = rng(seed);
    const g = x.createLinearGradient(0, 0, 0, Hh);
    g.addColorStop(0, '#1e2036'); g.addColorStop(0.5, '#3a3c56'); g.addColorStop(0.68, '#4c4e64'); g.addColorStop(0.7, '#2a2c34'); g.addColorStop(1, '#1a1a20');
    x.fillStyle = g; x.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 40; i++) {                                              // the storm's rolls
      const px = r() * W, py = 20 + r() * 150, rw = 60 + r() * 140, rh = 14 + r() * 30;
      const gg = x.createRadialGradient(px, py, 0, px, py, rw); gg.addColorStop(0, r() < 0.5 ? 'rgba(14,14,28,0.35)' : 'rgba(90,92,120,0.22)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
      x.save(); x.translate(px, py); x.scale(1, rh / rw); x.translate(-px, -py); x.fillStyle = gg; x.fillRect(px - rw, py - rw, rw * 2, rw * 2); x.restore();
    }
    x.fillStyle = '#16181c';                                                    // the tree line over the paddies
    x.beginPath(); x.moveTo(0, Hh);
    for (let px = 0; px <= W; px += 6) x.lineTo(px, 214 - Math.abs(Math.sin(px * 0.05 + seed)) * 10 - r() * 8 - (px % 90 < 30 ? 10 : 0));
    x.lineTo(W, Hh); x.closePath(); x.fill();
    const palm = (px, base, h) => {
      x.strokeStyle = '#121418'; x.lineWidth = 3; x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + 3, base - h * 0.5, px + 1, base - h); x.stroke();
      x.fillStyle = '#121418';
      for (let k = 0; k < 22; k++) { const a = -Math.PI * (0.05 + 0.9 * k / 21), rr = 14 + r() * 6; x.beginPath(); x.moveTo(px + 1, base - h); x.lineTo(px + 1 + Math.cos(a) * rr, base - h + Math.sin(a) * rr * 0.8); x.lineTo(px + 1 + Math.cos(a + 0.08) * rr * 0.9, base - h + Math.sin(a + 0.08) * rr * 0.7); x.fill(); }
      x.beginPath(); x.arc(px + 1, base - h, 6, 0, Math.PI * 2); x.fill();
    };
    palm(118 + r() * 30, 222, 92 + r() * 20); palm(380 + r() * 40, 218, 70 + r() * 20);
    if (yard) {                                                                 // the yard from the room's door: wet red earth, the sala's eave
      x.fillStyle = '#3a2620'; x.fillRect(0, 236, W, Hh - 236);
      for (let i = 0; i < 9; i++) { const px = r() * W, py = 250 + r() * 60, rw = 30 + r() * 70; x.fillStyle = 'rgba(70,74,96,0.55)'; x.beginPath(); x.ellipse(px, py, rw, rw * 0.12, 0, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#1a1412'; x.beginPath(); x.moveTo(300, 170); x.lineTo(W, 130); x.lineTo(W, 152); x.lineTo(320, 186); x.closePath(); x.fill();
      x.fillRect(338, 182, 7, 70); x.fillRect(470, 150, 7, 100);
    } else {
      x.strokeStyle = 'rgba(20,22,26,0.9)'; x.lineWidth = 1.2;                  // the fence: posts and two wires
      for (const yy of [246, 258]) { x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy + 4); x.stroke(); }
      x.fillStyle = '#16181c'; for (let px = 20; px < W; px += 64) x.fillRect(px, 236, 5, 40);
    }
    return done(THREE, c, false);
  }

  /* the curtain over the doorway into the house: an old maroon cotton printed with small white flowers */
  function makeCurtainPrint(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4443);
    x.fillStyle = '#6a1e24'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 30; i++) blobWrapped(x, S, r() * S, r() * S, 16 + r() * 40, r() < 0.5 ? 'rgba(140,60,60,0.18)' : 'rgba(30,8,10,0.2)');
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      const px = (i + (j % 2) * 0.5) * S / 6 + (r() - 0.5) * 8, py = (j + 0.5) * S / 6 + (r() - 0.5) * 8;
      for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
        x.fillStyle = 'rgba(232,220,206,0.8)';
        for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; x.beginPath(); x.ellipse(px + ox + Math.cos(a) * 4, py + oy + Math.sin(a) * 4, 3.2, 1.8, a, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = 'rgba(214,170,70,0.9)'; x.beginPath(); x.arc(px + ox, py + oy, 1.6, 0, Math.PI * 2); x.fill();
      }
    }
    speckle(x, S, S, r, 700, '30,6,8', 0.06, 0.16);
    return done(THREE, c, true);
  }

  /* the back of an amulet cabinet: red velvet, rows of amulets in gold frames (a niche, a coin, a leaf, a tablet), each
     with its small white tag — the shapes of amulets at a glance, not any one amulet */
  function makeAmuletBoard(THREE, cnv, seed, plain) {
    const S = 512, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = '#6e1016'; x.fillRect(0, 0, S, S);
    speckle(x, S, S, r, 5000, '40,0,4', 0.08, 0.2, 1, 2);
    speckle(x, S, S, r, 2000, '160,40,48', 0.06, 0.14, 1, 2);
    /* (v24.36) PLAIN: the velvet alone, for the board whose amulets are the modelled phrai tablets pinned in front of it
       (its first cut had faint worn bands: the reviewer read them as a stripe behind the pieces) */
    if (plain) {
      return done(THREE, c, false);
    }
    const fills = ['#8a6a48', '#c9b896', '#5c4430', '#a08a62', '#7c5228', '#d8ccb0', '#4a3a2a'];
    const rows = 5, cols = 7, cw = S / cols, rh = S / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const cx = (i + 0.5) * cw, cy = (j + 0.45) * rh, kind = Math.floor(r() * 4), fill = fills[Math.floor(r() * fills.length)];
      const w = cw * 0.52, h = rh * 0.62;
      const shape = () => {
        x.beginPath();
        if (kind === 0) { x.moveTo(cx - w / 2, cy + h / 2); x.lineTo(cx - w / 2, cy - h * 0.15); x.quadraticCurveTo(cx - w / 2, cy - h / 2, cx, cy - h / 2); x.quadraticCurveTo(cx + w / 2, cy - h / 2, cx + w / 2, cy - h * 0.15); x.lineTo(cx + w / 2, cy + h / 2); x.closePath(); }
        else if (kind === 1) x.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        else if (kind === 2) { x.moveTo(cx, cy - h / 2); x.quadraticCurveTo(cx + w * 0.55, cy, cx, cy + h / 2); x.quadraticCurveTo(cx - w * 0.55, cy, cx, cy - h / 2); }
        else x.rect(cx - w * 0.42, cy - h * 0.42, w * 0.84, h * 0.84);
      };
      x.fillStyle = 'rgba(0,0,0,0.35)'; x.save(); x.translate(2, 3); shape(); x.fill(); x.restore();
      shape(); x.fillStyle = fill; x.fill();
      x.lineWidth = 4; x.strokeStyle = '#d4ac48'; x.stroke();
      x.lineWidth = 1; x.strokeStyle = 'rgba(255,236,170,0.8)'; x.stroke();
      x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 1.2;                   // the relief: a niche and a small dark heart
      x.beginPath(); x.arc(cx, cy - h * 0.02, w * 0.2, Math.PI, 0); x.lineTo(cx + w * 0.2, cy + h * 0.22); x.lineTo(cx - w * 0.2, cy + h * 0.22); x.closePath(); x.stroke();
      x.fillStyle = 'rgba(0,0,0,0.28)'; x.beginPath(); x.ellipse(cx, cy + h * 0.06, w * 0.08, h * 0.12, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#f2eee2'; x.fillRect(cx - 9, cy + h * 0.52, 18, 7);
      x.fillStyle = 'rgba(80,60,40,0.7)'; x.fillRect(cx - 6, cy + h * 0.52 + 3, 12, 1);
    }
    return done(THREE, c, false);
  }

  /* a wooden plaque over the doorway: red lacquer, a gold frame, gold letters — a shopkeeper's blessing, "money and gold
     pour in", which is what the people who come here come for */
  function makePlaque(THREE, cnv) {
    const W = 512, Hh = 128, [c, x] = sized(cnv, W, Hh), r = rng(4447);
    x.fillStyle = '#7c1414'; x.fillRect(0, 0, W, Hh);
    speckle(x, W, Hh, r, 1600, '30,0,0', 0.08, 0.2);
    x.strokeStyle = '#d6ae4a'; x.lineWidth = 6; x.strokeRect(8, 8, W - 16, Hh - 16);
    x.lineWidth = 2; x.strokeRect(18, 18, W - 36, Hh - 36);
    x.fillStyle = '#e8c45e'; x.font = `bold 50px ${THAI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('เงินทองไหลมาเทมา', W / 2, Hh / 2 + 4);
    return done(THREE, c, false);
  }

  /* painted light and air: a soft glow (tinted by its material, additive — never a lamp, v15.1), a flame, a puff of
     incense smoke, the rain running down outside glass, a damp stain */
  function makeGlow(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(0.6, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeFlame(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 128);
    const g = x.createRadialGradient(32, 92, 2, 32, 80, 52);
    g.addColorStop(0, 'rgba(255,252,236,1)'); g.addColorStop(0.25, 'rgba(255,214,120,0.95)'); g.addColorStop(0.55, 'rgba(255,140,40,0.55)'); g.addColorStop(1, 'rgba(255,90,20,0)');
    x.fillStyle = g;
    x.beginPath(); x.moveTo(32, 6); x.bezierCurveTo(46, 50, 50, 84, 32, 118); x.bezierCurveTo(14, 84, 18, 50, 32, 6); x.fill();
    x.fillStyle = 'rgba(80,120,255,0.35)'; x.beginPath(); x.ellipse(32, 112, 7, 9, 0, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  function makePuff(THREE, cnv) {
    const S = 64, [c, x] = cnv(S), r = rng(4451);
    for (let i = 0; i < 9; i++) {
      const px = 22 + r() * 20, py = 22 + r() * 20, rr = 10 + r() * 14, g = x.createRadialGradient(px, py, 0, px, py, rr);
      g.addColorStop(0, 'rgba(255,255,255,0.38)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    }
    return done(THREE, c, false);
  }
  function makeRainSheet(THREE, cnv, seed) {
    const [c, x] = sized(cnv, 128, 256), r = rng(seed);
    x.clearRect(0, 0, 128, 256); x.lineCap = 'round';
    for (let i = 0; i < 140; i++) {
      const px = r() * 128, py = r() * 256, l = 14 + r() * 30;
      x.strokeStyle = `rgba(210,220,240,${(0.12 + r() * 0.35).toFixed(3)})`; x.lineWidth = 0.6 + r() * 0.9;
      for (const oy of [-256, 0, 256]) { x.beginPath(); x.moveTo(px, py + oy); x.lineTo(px - l * 0.08, py + oy + l); x.stroke(); }
    }
    return done(THREE, c, true);
  }
  function makeStain(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    for (let k = 0; k < 5; k++) {
      x.strokeStyle = `rgba(120,90,50,${(0.12 + r() * 0.16).toFixed(3)})`; x.lineWidth = 2 + r() * 4;
      x.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.15) { const rr = (40 + k * 16) * (0.8 + r() * 0.3); x.lineTo(128 + Math.cos(a) * rr, 128 + Math.sin(a) * rr * 0.9); }
      x.stroke();
    }
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 120); g.addColorStop(0, 'rgba(110,84,50,0.24)'); g.addColorStop(1, 'rgba(110,84,50,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  /* the altar shelf's valance: red cloth with a scalloped gold hem */
  function makeValance(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 48);
    x.fillStyle = '#9a1a1e'; x.fillRect(0, 0, 256, 48);
    x.fillStyle = '#d8b04c'; x.fillRect(0, 0, 256, 6);
    for (let k = 0; k < 8; k++) { x.beginPath(); x.arc(16 + k * 32, 30, 16, 0, Math.PI); x.fillStyle = '#d8b04c'; x.fill(); x.beginPath(); x.arc(16 + k * 32, 30, 11, 0, Math.PI); x.fillStyle = '#9a1a1e'; x.fill(); }
    x.clearRect(0, 46, 256, 2);
    return done(THREE, c, false);
  }

  /* ====================================================== THE COMPOUND'S DRAWN SURFACES (CP5)
     The rice country's own sheets: red earth, flooded paddies, the sugar palm's fan and bark, a banana's torn leaf,
     bamboo, a broadleaf crown, old tiles, zinc, concrete, the gate's hand-painted sign and the queue's whiteboard. */
  function blobWrap2(x, S, px, py, rr, inner) {
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, rr); g.addColorStop(0, inner); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(px + ox - rr, py + oy - rr, rr * 2, rr * 2);
    }
  }
  /* the yard: red laterite earth, packed by tyres and feet, gravel in it, darker where it holds the wet */
  function makeRedEarth(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4601);
    x.fillStyle = '#86503a'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 70; i++) blobWrap2(x, S, r() * S, r() * S, 30 + r() * 90, r() < 0.5 ? 'rgba(160,104,76,0.18)' : 'rgba(70,38,26,0.2)');
    speckle(x, S, S, r, 5000, '210,176,140', 0.12, 0.35, 1, 3);
    speckle(x, S, S, r, 4000, '50,24,14', 0.12, 0.3, 1, 3);
    for (let i = 0; i < 260; i++) { const px = r() * S, py = r() * S, rr = 1.5 + r() * 3; x.fillStyle = `rgba(${r() < 0.5 ? '190,170,150' : '120,110,100'},0.7)`; x.beginPath(); x.ellipse(px, py, rr, rr * 0.7, r() * 3, 0, Math.PI * 2); x.fill(); }
    return done(THREE, c, true);
  }
  /* the paddies seen from above: rows of young rice in green clumps over the water, the gaps clear (alpha) */
  function makeRiceRows(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4603);
    x.clearRect(0, 0, S, S); x.lineCap = 'round';
    for (let row = 0; row < 16; row++) for (let k = 0; k < 20; k++) {
      const cx = (k + 0.5) * S / 20 + (r() - 0.5) * 3, cy = (row + 0.5) * S / 16 + (r() - 0.5) * 3;
      for (let b = 0; b < 7; b++) {
        const a = r() * Math.PI * 2, l = 2 + r() * 4.5;
        x.strokeStyle = `rgba(${90 + r() * 40 | 0},${150 + r() * 50 | 0},${50 + r() * 30 | 0},${(0.6 + r() * 0.35).toFixed(2)})`; x.lineWidth = 1 + r() * 0.8;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l); x.stroke();
      }
    }
    return done(THREE, c, true);
  }
  /* a clump of young rice for the near paddies: blades fanning up from the water, a card crossed with itself */
  function makeRiceClump(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(4605);
    x.clearRect(0, 0, S, S); x.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const b0 = 64 + (r() - 0.5) * 14, a = (r() - 0.5) * 1.3, l = 70 + r() * 54, bend = (r() - 0.5) * 30;
      x.strokeStyle = `rgb(${70 + r() * 50 | 0},${130 + r() * 60 | 0},${40 + r() * 30 | 0})`; x.lineWidth = 1.4 + r() * 1.4;
      x.beginPath(); x.moveTo(b0, S); x.quadraticCurveTo(b0 + Math.sin(a) * l * 0.5, S - l * 0.55, b0 + Math.sin(a) * l + bend * 0.3, S - l); x.stroke();
    }
    return done(THREE, c, false);
  }
  /* the sugar palm's fan (left half) and its dead, browned fan (right half): stiff leaflets from the petiole's tip,
     split at their ends — the leaf the whole rice country is drawn with */
  function makePalmFan(THREE, cnv) {
    const W = 512, Hh = 128, [c, x] = sized(cnv, W, Hh), r = rng(4607);
    x.clearRect(0, 0, W, Hh); x.lineCap = 'round';
    const fan = (ox, dead) => {
      const cx = ox + 128, cy = 124;
      for (let i = 0; i < 52; i++) {
        const a = Math.PI * (0.05 + 0.9 * i / 51) + (r() - 0.5) * 0.025, len = (dead ? 92 : 118) * (0.8 + 0.2 * Math.sin(i / 51 * Math.PI)) * (0.94 + r() * 0.07);
        const sag = dead ? 26 : 0, ex = cx - Math.cos(a) * len, ey = cy - Math.sin(a) * len * (dead ? 0.7 : 1) + sag * Math.abs(Math.cos(a));
        const g0 = dead ? [96 + r() * 26, 84 + r() * 18, 70 + r() * 12] : [50 + r() * 24, 94 + r() * 32, 58 + r() * 18];
        x.strokeStyle = `rgb(${g0.map(v => v | 0).join(',')})`; x.lineWidth = dead ? 3 : 4.2;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke();
        x.strokeStyle = dead ? 'rgba(168,156,134,0.5)' : 'rgba(170,206,150,0.38)'; x.lineWidth = 1;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke();
        if (r() < 0.75) { x.strokeStyle = `rgb(${g0.map(v => v | 0).join(',')})`; x.lineWidth = 1.6; const b = (r() - 0.5) * 0.5; x.beginPath(); x.moveTo(ex, ey); x.lineTo(ex - Math.cos(a + b) * 10, ey - Math.sin(a + b) * 10); x.stroke(); }
      }
      x.fillStyle = dead ? '#584a3c' : '#3e5a34'; x.beginPath(); x.arc(cx, cy, 8, 0, Math.PI * 2); x.fill();
    };
    fan(0, false); fan(256, true);
    return done(THREE, c, false);
  }
  /* the sugar palm's trunk: near black, ringed by old leaf scars, fibrous */
  function makePalmBark(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 256), r = rng(4609);
    x.fillStyle = '#3a3634'; x.fillRect(0, 0, 64, 256);
    for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '90,84,80' : '20,18,16'},${(0.2 + r() * 0.3).toFixed(2)})`; x.fillRect(r() * 64, r() * 256, 1 + r() * 2, 4 + r() * 12); }
    for (let y = 4; y < 256; y += 9 + r() * 6) { x.fillStyle = 'rgba(16,14,12,0.6)'; x.fillRect(0, y, 64, 2); x.fillStyle = 'rgba(110,104,96,0.3)'; x.fillRect(0, y + 2, 64, 1); }
    return done(THREE, c, true);
  }
  /* a banana leaf: the midrib, the parallel veins, the edge torn into strips by the wind, browning at the tears */
  function makeBananaLeaf(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 256), r = rng(4611);
    x.clearRect(0, 0, 64, 256);
    for (let y = 0; y < 256; y++) {
      const t = y / 255, w = 30 * Math.min(1, Math.sin(Math.min(1, t * 1.08) * Math.PI) * 1.6);
      for (const side of [-1, 1]) {
        const tear = r() < 0.06;
        x.fillStyle = tear ? 'rgba(0,0,0,0)' : `rgb(${70 + r() * 20 | 0},${140 + r() * 30 | 0},${50 + r() * 15 | 0})`;
        if (side < 0) x.fillRect(32 - w, y, w, 1); else x.fillRect(32, y, w, 1);
      }
    }
    for (let k = 0; k < 40; k++) { const y = r() * 256, side = r() < 0.5 ? -1 : 1; x.clearRect(side < 0 ? 0 : 34, y, 30, 1 + r() * 1.5); }
    x.strokeStyle = 'rgba(40,90,30,0.35)'; x.lineWidth = 0.8;
    for (let y = 6; y < 256; y += 5) { x.beginPath(); x.moveTo(32, y); x.lineTo(2, y - 7); x.moveTo(32, y); x.lineTo(62, y - 7); x.stroke(); }
    x.fillStyle = '#c8d890'; x.fillRect(30, 0, 4, 256);
    for (let i = 0; i < 8; i++) blobWrap2(x, 64, r() * 64, r() * 256, 6 + r() * 10, 'rgba(150,120,60,0.45)');
    return done(THREE, c, false);
  }
  /* a spray of bamboo leaves on its twigs */
  function makeBambooSpray(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(4613);
    x.clearRect(0, 0, S, S);
    for (let t = 0; t < 7; t++) {
      const bx0 = 20 + r() * 88, by0 = 20 + r() * 88, a0 = r() * Math.PI * 2;
      x.strokeStyle = 'rgba(80,90,40,0.8)'; x.lineWidth = 1; x.beginPath(); x.moveTo(bx0, by0); x.lineTo(bx0 + Math.cos(a0) * 26, by0 + Math.sin(a0) * 26); x.stroke();
      for (let i = 0; i < 6; i++) {
        const u = i / 6, px = bx0 + Math.cos(a0) * 26 * u, py = by0 + Math.sin(a0) * 26 * u, a = a0 + (i % 2 ? 0.9 : -0.9) + (r() - 0.5) * 0.4, l = 14 + r() * 10;
        x.fillStyle = `rgb(${60 + r() * 40 | 0},${120 + r() * 50 | 0},${40 + r() * 20 | 0})`;
        x.beginPath(); x.ellipse(px + Math.cos(a) * l / 2, py + Math.sin(a) * l / 2, l / 2, 2.4, a, 0, Math.PI * 2); x.fill();
      }
    }
    return done(THREE, c, false);
  }
  /* a broadleaf crown's cluster: small leathery leaves crowding, dark and light, an uneven edge */
  function makeLeafCluster(THREE, cnv, seed, tint) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    x.clearRect(0, 0, S, S);
    for (let i = 0; i < 520; i++) {
      const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 112, px = 128 + Math.cos(a) * rr, py = 128 + Math.sin(a) * rr * 0.86;
      const l = 9 + r() * 9, la = r() * Math.PI, lt = r();
      const base = tint || [52, 92, 40];
      x.fillStyle = `rgb(${base[0] + lt * 40 | 0},${base[1] + lt * 50 | 0},${base[2] + lt * 26 | 0})`;
      x.beginPath(); x.ellipse(px, py, l, l * 0.42, la, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(20,40,14,0.35)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(px - Math.cos(la) * l, py - Math.sin(la) * l); x.lineTo(px + Math.cos(la) * l, py + Math.sin(la) * l); x.stroke();
    }
    return done(THREE, c, false);
  }
  function makeTreeBark(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 256), r = rng(4617);
    x.fillStyle = '#5a5046'; x.fillRect(0, 0, 128, 256);
    for (let i = 0; i < 70; i++) { const px = r() * 128; x.strokeStyle = `rgba(${r() < 0.5 ? '30,26,22' : '120,110,98'},${(0.3 + r() * 0.4).toFixed(2)})`; x.lineWidth = 1 + r() * 3; x.beginPath(); x.moveTo(px, 0); for (let y = 0; y <= 256; y += 16) x.lineTo(px + (r() - 0.5) * 6, y); x.stroke(); }
    speckle(x, 128, 256, r, 800, '40,60,30', 0.06, 0.18, 1, 3);
    return done(THREE, c, true);
  }
  /* the old house's roof: terracotta tiles in courses, weathered dark, moss and lichen on the north side */
  function makeRoofTiles(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4619);
    x.fillStyle = '#5a2e1e'; x.fillRect(0, 0, S, S);
    const rows = 8, cols = 8;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const w = S / cols, h = S / rows, px = i * w + (j % 2) * w / 2, py = j * h;
      const v = r(), col = [140 + v * 50, 70 + v * 30, 44 + v * 20].map(q => q | 0);
      for (const ox of [0, -S]) {
        x.fillStyle = `rgb(${col.join(',')})`; x.beginPath(); x.moveTo(px + ox + 2, py); x.lineTo(px + ox + w - 2, py); x.lineTo(px + ox + w - 2, py + h * 0.78); x.quadraticCurveTo(px + ox + w / 2, py + h * 1.02, px + ox + 2, py + h * 0.78); x.closePath(); x.fill();
        x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(px + ox + 2, py + h * 0.72, w - 4, 3);
      }
    }
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 10 + r() * 28, r() < 0.6 ? 'rgba(40,60,30,0.32)' : 'rgba(20,16,14,0.35)');
    speckle(x, S, S, r, 1600, '200,190,170', 0.06, 0.16);
    return done(THREE, c, true);
  }
  /* corrugated zinc: the ribs' light and shade, rust running down from the nail lines */
  function makeZinc(THREE, cnv, seed, paint) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    const base = paint || [150, 154, 156];
    for (let px = 0; px < S; px++) { const k = 0.82 + 0.18 * Math.sin(px / S * Math.PI * 2 * 12); x.fillStyle = `rgb(${base.map(v => v * k | 0).join(',')})`; x.fillRect(px, 0, 1, S); }
    for (let i = 0; i < 26; i++) { const px = r() * S, py = r() * S * 0.4, l = 30 + r() * 140, g = x.createLinearGradient(0, py, 0, py + l); g.addColorStop(0, 'rgba(150,70,30,0.5)'); g.addColorStop(1, 'rgba(150,70,30,0)'); x.fillStyle = g; x.fillRect(px, py, 3 + r() * 6, l); }
    for (const yy of [6, S / 2 + 6]) for (let px = 8; px < S; px += 21) { x.fillStyle = 'rgba(60,40,30,0.8)'; x.fillRect(px, yy, 2, 2); }
    speckle(x, S, S, r, 900, '90,60,40', 0.08, 0.2);
    return done(THREE, c, true);
  }
  /* rough concrete, rendered and painted once: pores, a tide of black mildew up from the ground */
  function makeConcreteT(THREE, cnv, seed, paint) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = paint || '#c8c2b4'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 12 + r() * 40, r() < 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(80,76,66,0.12)');
    speckle(x, S, S, r, 3000, '60,56,50', 0.08, 0.22, 1, 2);
    const g = x.createLinearGradient(0, S * 0.6, 0, S); g.addColorStop(0, 'rgba(30,34,26,0)'); g.addColorStop(1, 'rgba(30,34,26,0.45)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  /* the gate's sign, hand-painted on a white board in red and blue: "the Ajahn's house · welcome, everyone" — never
     สำนักสงฆ์, which is a monks' place (the research's correction) */
  function makeGateSign(THREE, cnv) {
    const W = 512, Hh = 160, [c, x] = sized(cnv, W, Hh), r = rng(4621);
    x.fillStyle = '#f0ece2'; x.fillRect(0, 0, W, Hh);
    speckle(x, W, Hh, r, 1500, '120,110,90', 0.05, 0.14);
    x.strokeStyle = '#2a4a9a'; x.lineWidth = 8; x.strokeRect(8, 8, W - 16, Hh - 16);
    x.fillStyle = '#b4161c'; x.font = `bold 66px ${THAI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('บ้านอาจารย์', W / 2, 66);
    x.fillStyle = '#2a4a9a'; x.font = `bold 30px ${THAI_FONT}`; x.fillText('ยินดีต้อนรับทุกท่าน', W / 2, 124);
    for (let i = 0; i < 9; i++) { const px = r() * W, l = 10 + r() * 30; x.fillStyle = 'rgba(120,80,40,0.25)'; x.fillRect(px, Hh - 16, 2, l); }
    return done(THREE, c, false);
  }
  /* the horizon: the tree lines between the paddies and the sky — palms, bamboo, mango, all one hazy blue-green */
  function makeTreeLine(THREE, cnv) {
    const W = 1024, Hh = 128, [c, x] = sized(cnv, W, Hh), r = rng(4623);
    x.clearRect(0, 0, W, Hh);
    const col = 'rgb(58,70,72)';
    x.fillStyle = col; x.beginPath(); x.moveTo(0, Hh);
    for (let px = 0; px <= W; px += 8) x.lineTo(px, 92 - Math.abs(Math.sin(px * 0.013 + 1)) * 10 - r() * 7);
    x.lineTo(W, Hh); x.closePath(); x.fill();
    for (let i = 0; i < 70; i++) {
      const px = r() * W, h = 30 + r() * 46;
      if (r() < 0.55) {                         // a palm: a stem and a round fan crown
        x.strokeStyle = col; x.lineWidth = 1.6; x.beginPath(); x.moveTo(px, 96); x.lineTo(px + (r() - 0.5) * 3, 96 - h); x.stroke();
        for (const ox of [-W, 0, W]) { x.fillStyle = col; x.beginPath(); x.arc(px + ox, 96 - h, 5 + r() * 3, 0, Math.PI * 2); x.fill(); }
      } else {                                  // a rounded tree
        for (const ox of [-W, 0, W]) { x.fillStyle = col; x.beginPath(); x.ellipse(px + ox, 96 - h * 0.45, 10 + r() * 16, h * 0.4, 0, 0, Math.PI * 2); x.fill(); }
      }
    }
    return done(THREE, c, true);
  }
  function makeAsphalt(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4625);
    x.fillStyle = '#3e3c3a'; x.fillRect(0, 0, S, S);
    speckle(x, S, S, r, 6000, '120,116,108', 0.1, 0.3, 1, 2);
    speckle(x, S, S, r, 3000, '20,20,20', 0.1, 0.3, 1, 2);
    for (let i = 0; i < 18; i++) blobWrap2(x, S, r() * S, r() * S, 10 + r() * 40, 'rgba(20,20,22,0.18)');
    return done(THREE, c, true);
  }
  function makeGrassT(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = '#5a7a34'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 20 + r() * 50, r() < 0.5 ? 'rgba(140,150,70,0.2)' : 'rgba(40,60,26,0.22)');
    x.lineCap = 'round';
    for (let i = 0; i < 2600; i++) { const px = r() * S, py = r() * S; x.strokeStyle = `rgba(${60 + r() * 80 | 0},${100 + r() * 70 | 0},${30 + r() * 30 | 0},0.7)`; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 3, py - 3 - r() * 4); x.stroke(); }
    return done(THREE, c, true);
  }
  /* weathered teak boards standing on end (the old house's walls): silvered brown, a dark gap at each joint */
  function makeHouseBoards(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4627), N = 8, w = S / N;
    for (let k = 0; k < N; k++) {
      const v = r(), col = [110 + v * 26, 88 + v * 18, 70 + v * 14].map(q => q | 0);
      x.fillStyle = `rgb(${col.join(',')})`; x.fillRect(k * w, 0, w, S);
      for (let i = 0; i < 16; i++) { const px = k * w + 2 + r() * (w - 4); x.strokeStyle = `rgba(${r() < 0.5 ? '60,46,36' : '170,150,128'},${(0.15 + r() * 0.25).toFixed(2)})`; x.lineWidth = 0.6 + r(); x.beginPath(); x.moveTo(px, 0); for (let y = 0; y <= S; y += 32) x.lineTo(px + (r() - 0.5) * 1.6, y); x.stroke(); }
      x.fillStyle = 'rgba(24,16,10,0.85)'; x.fillRect(k * w, 0, 2, S);
    }
    const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, 'rgba(30,24,18,0)'); g.addColorStop(1, 'rgba(30,24,18,0.25)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  /* the queue's whiteboard, written in red marker: the number being seen now, the numbers taken, the date */
  function drawQueueBoard(x, W, Hh, now) {
    x.fillStyle = '#f6f6f2'; x.fillRect(0, 0, W, Hh);
    x.strokeStyle = '#a8aaae'; x.lineWidth = 10; x.strokeRect(5, 5, W - 10, Hh - 10);
    x.fillStyle = '#1a3a8a'; x.font = `bold 34px ${THAI_FONT}`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('คิว', 28, 42);
    x.font = 'bold 26px sans-serif'; x.fillText('QUEUE', 96, 44);
    x.fillStyle = '#c0141c'; x.font = 'bold 30px sans-serif'; x.fillText('NOW', 28, 112);
    x.font = 'bold 96px sans-serif'; x.fillText(String(now), 120, 118);
    x.fillStyle = '#2a2a2a'; x.font = '22px sans-serif';
    /* (v24.9: no queue — he is the last of the day, NOW 14 and nothing after it) */
    for (let k = 0; k < 6 && now < 14; k++) { const n = now + 1 + k; x.fillText(String(n), 300 + (k % 2) * 90, 76 + Math.floor(k / 2) * 40); }
    x.fillStyle = '#5a5a5a'; x.font = `20px ${THAI_FONT}`; x.fillText('รอเรียกคิวค่ะ', 28, 196);
  }
  function makeDressCloth(THREE, cnv, seed, a, b) {
    const S = 128, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = a; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 30; i++) { const px = r() * S, py = r() * S; x.fillStyle = b; for (let k = 0; k < 5; k++) { const aa = k / 5 * Math.PI * 2; x.beginPath(); x.ellipse(px + Math.cos(aa) * 4, py + Math.sin(aa) * 4, 3, 1.6, aa, 0, Math.PI * 2); x.fill(); } }
    return done(THREE, c, true);
  }
  function makeChilliMat(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4631);
    x.fillStyle = '#b89a62'; x.fillRect(0, 0, S, S);
    for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) { x.fillStyle = ((i >> 1) + j) % 2 ? 'rgba(90,60,30,0.2)' : 'rgba(230,200,140,0.2)'; x.fillRect(i * 4, j * 4, 4, 4); }
    for (let i = 0; i < 900; i++) { const px = 10 + r() * (S - 20), py = 10 + r() * (S - 20), a = r() * Math.PI; x.fillStyle = `rgb(${170 + r() * 60 | 0},${20 + r() * 30 | 0},${16 + r() * 20 | 0})`; x.beginPath(); x.ellipse(px, py, 5 + r() * 3, 1.6, a, 0, Math.PI * 2); x.fill(); }
    return done(THREE, c, false);
  }


  /* ====================================================== THE FILM SETS' DRAWN SURFACES (CP6)
     His shop at dawn in a Singapore neighbourhood mall, the taxi home in the rain, Pong's pickup from the inside. Every
     sheet drawn on a canvas, every one this chapter's own (FRESH). The words on them are world art: a carton says what is
     printed on it, a corridor's shops say their own names (generic: no real brand). */
  /* terrazzo: a pale cement ground, chips of grey, black, white and a little terracotta, brass divider lines every tile */
  function makeTerrazzo(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4801);
    x.fillStyle = '#d6d2ca'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 40 + r() * 80, r() < 0.5 ? 'rgba(240,236,228,0.18)' : 'rgba(150,144,134,0.12)');
    const chip = (col, n, s0, s1) => {
      for (let i = 0; i < n; i++) {
        const px = r() * S, py = r() * S, s = s0 + r() * (s1 - s0), k = 4 + (r() * 3 | 0);
        x.fillStyle = col; x.beginPath();
        for (let j = 0; j < k; j++) { const a = j / k * Math.PI * 2 + r() * 0.6, rr = s * (0.6 + r() * 0.5); const fx = px + Math.cos(a) * rr, fy = py + Math.sin(a) * rr; if (j) x.lineTo(fx, fy); else x.moveTo(fx, fy); }
        x.closePath(); x.fill();
      }
    };
    chip('rgba(120,116,110,0.85)', 900, 1.5, 4); chip('rgba(40,38,36,0.85)', 600, 1.2, 3.5); chip('rgba(250,248,244,0.9)', 700, 1.2, 3.5);
    chip('rgba(168,104,80,0.75)', 120, 1.2, 3); chip('rgba(92,122,106,0.6)', 50, 1, 2.5);
    x.fillStyle = 'rgba(176,146,92,0.85)'; x.fillRect(0, 0, S, 2); x.fillRect(0, 0, 2, S);    // the brass strip at the tile's edge
    return done(THREE, c, true);
  }
  /* the shop's floor: 600 mm porcelain, a soft grey-white, thin pale grout */
  function makeShopTiles(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4803);
    x.fillStyle = '#e2e0dc'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 18; i++) blobWrap2(x, S, r() * S, r() * S, 30 + r() * 60, 'rgba(200,198,194,0.16)');
    speckle(x, S, S, r, 1400, '170,168,164', 0.05, 0.16, 1, 2);
    x.fillStyle = 'rgba(182,178,170,0.9)'; x.fillRect(0, 0, S, 2); x.fillRect(0, 0, 2, S);
    return done(THREE, c, true);
  }
  /* (v24.22) THE SHOP'S DRAWN THINGS — the panel behind its altar, its framed yantras, the yantra cloths hung from its
     ceiling, its clock, its PayNow stand, its banner and his laptop's sales. A yantra's script is drawn as Khom-like
     letters (a loop, a stem, a hook — no font carries Khom), which reads as script at the size a shop's print is seen */
  function khomGlyph(x, cx, cy, s, r) {
    x.beginPath(); x.arc(cx - s * 0.18, cy - s * 0.3, s * 0.13, 0, Math.PI * 2);                 // the head loop
    x.moveTo(cx - s * 0.05, cy - s * 0.3); x.lineTo(cx - s * 0.05, cy + s * 0.32);                 // the stem
    const t = r();
    if (t < 0.4) { x.moveTo(cx - s * 0.05, cy + s * 0.32); x.quadraticCurveTo(cx + s * 0.3, cy + s * 0.38, cx + s * 0.28, cy); }
    else if (t < 0.75) { x.moveTo(cx - s * 0.05, cy - s * 0.05); x.quadraticCurveTo(cx + s * 0.36, cy - s * 0.25, cx + s * 0.22, cy + s * 0.3); }
    else { x.moveTo(cx + s * 0.25, cy - s * 0.32); x.lineTo(cx + s * 0.25, cy + s * 0.32); x.moveTo(cx - s * 0.05, cy + s * 0.02); x.lineTo(cx + s * 0.25, cy + s * 0.02); }
    x.stroke();
  }
  /* the panel behind the shop's altar: red lacquer, a gold double border with a band of kanok flames, and behind where
     the Buddha sits a gold flame-arch with rays (the halo the Chinnarat images carry), gold rosettes on a lattice */
  function makeAltarPanel(THREE, cnv) {
    const W = 512, H = 666, [c, x] = sized(cnv, W, H), r = rng(4941);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a0a0e'); g.addColorStop(0.5, '#8a1216'); g.addColorStop(1, '#4e080c');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(214,170,76,0.22)'; x.lineWidth = 1.5;                                     // the lattice
    for (let k = -H; k < W + H; k += 46) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + H, H); x.stroke(); x.beginPath(); x.moveTo(k, H); x.lineTo(k + H, 0); x.stroke(); }
    x.fillStyle = 'rgba(226,182,84,0.55)';
    for (let yy = 23; yy < H; yy += 46) for (let xx = (yy / 46 | 0) % 2 ? 23 : 0; xx < W; xx += 46) { x.beginPath(); for (let p = 0; p < 8; p++) { const a = p * Math.PI / 4; x.lineTo(xx + Math.cos(a) * (p % 2 ? 2.5 : 6), yy + Math.sin(a) * (p % 2 ? 2.5 : 6)); } x.fill(); }
    x.strokeStyle = '#d8ae50'; x.lineWidth = 6; x.strokeRect(14, 14, W - 28, H - 28); x.lineWidth = 2; x.strokeRect(30, 30, W - 60, H - 60);
    x.fillStyle = '#d8ae50';                                                                       // the kanok flames along the border
    const flame = (fx, fy, a) => { x.save(); x.translate(fx, fy); x.rotate(a); x.beginPath(); x.moveTo(-6, 4); x.quadraticCurveTo(-7, -6, 0, -12); x.quadraticCurveTo(2, -4, 6, 4); x.closePath(); x.fill(); x.restore(); };
    for (let xx = 40; xx < W - 30; xx += 18) { flame(xx, 25, 0); flame(xx, H - 25, Math.PI); }
    for (let yy = 40; yy < H - 30; yy += 18) { flame(25, yy, -Math.PI / 2); flame(W - 25, yy, Math.PI / 2); }
    const hx = W / 2, hy = H * 0.44, rw = 150, rh = 250;                                             // the halo behind the Buddha
    const rays = x.createRadialGradient(hx, hy - 20, 10, hx, hy - 20, 260); rays.addColorStop(0, 'rgba(255,214,120,0.55)'); rays.addColorStop(1, 'rgba(255,214,120,0)');
    x.fillStyle = rays; x.beginPath(); x.moveTo(hx - rw, hy + rh * 0.55); x.quadraticCurveTo(hx - rw, hy - rh * 0.2, hx, hy - rh * 0.62); x.quadraticCurveTo(hx + rw, hy - rh * 0.2, hx + rw, hy + rh * 0.55); x.closePath(); x.fill();
    x.strokeStyle = '#e4bc5c'; x.lineWidth = 7;
    x.beginPath(); x.moveTo(hx - rw, hy + rh * 0.55); x.quadraticCurveTo(hx - rw, hy - rh * 0.2, hx, hy - rh * 0.62); x.quadraticCurveTo(hx + rw, hy - rh * 0.2, hx + rw, hy + rh * 0.55); x.stroke();
    x.fillStyle = '#e4bc5c';
    for (const side of [-1, 1]) for (let k = 0; k <= 10; k++) {                                    // flames along the arch's rim, pointing out
      const t = k / 10, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t;
      const px = a * (hx + side * rw) + b * (hx + side * rw) + d * hx, py = a * (hy + rh * 0.55) + b * (hy - rh * 0.2) + d * (hy - rh * 0.62);
      const tx = 2 * (1 - t) * 0 + 2 * t * (hx - (hx + side * rw)), ty = 2 * (1 - t) * (-rh * 0.75) + 2 * t * (-rh * 0.42);   // the curve's direction
      flame(px, py, Math.atan2(ty, tx) + (side < 0 ? 0 : Math.PI));                              // the tip along the outward normal
    }
    x.strokeStyle = 'rgba(228,188,92,0.5)'; x.lineWidth = 2;
    for (let k = 0; k < 24; k++) { const a = -Math.PI * (0.08 + 0.84 * k / 23); x.beginPath(); x.moveTo(hx + Math.cos(a) * 40, hy - 40 + Math.sin(a) * 40); x.lineTo(hx + Math.cos(a) * 125, hy - 40 + Math.sin(a) * 140); x.stroke(); }
    speckle(x, W, H, r, 900, '255,220,150', 0.02, 0.06, 1, 2);
    return done(THREE, c, false);
  }
  /* a framed yantra on cream paper in red and black ink: 0 the nine spires (Gao Yord), 1 the five rows (Ha Taew) */
  function makeYantPrint(THREE, cnv, k) {
    const W = 256, H = 346, [c, x] = sized(cnv, W, H), r = rng(4943 + k);
    x.fillStyle = '#efe4c8'; x.fillRect(0, 0, W, H);
    speckle(x, W, H, r, 500, '150,120,80', 0.03, 0.08, 1, 2);
    x.strokeStyle = '#8a1414'; x.lineWidth = 3; x.strokeRect(12, 12, W - 24, H - 24); x.lineWidth = 1; x.strokeRect(18, 18, W - 36, H - 36);
    x.strokeStyle = '#1a1414'; x.lineWidth = 2;
    if (k === 0) {                                                                                 // nine spires over a grid
      for (let s = 0; s < 9; s++) { const bx0 = 40 + s * 20; x.beginPath(); x.moveTo(bx0, 210); x.lineTo(bx0 + 10, 70 + Math.abs(s - 4) * 22); x.lineTo(bx0 + 20, 210); x.stroke(); }
      for (let s = 0; s < 3; s++) { x.beginPath(); x.arc(128, 70 - s * 14, 6 + s * 2, 0, Math.PI * 2); x.stroke(); }
      x.strokeRect(36, 214, W - 72, 70);
      for (let row = 0; row < 2; row++) for (let col = 0; col < 7; col++) khomGlyph(x, 52 + col * 25, 236 + row * 30, 16, r);
    } else {                                                                                       // five rows of script under an unalome
      x.beginPath(); for (let a = 0; a < Math.PI * 5; a += 0.2) { const rr = 3 + a * 2.6; x.lineTo(128 + Math.cos(a) * rr * 0.5, 72 - a * 2.2 + Math.sin(a) * rr * 0.3); } x.stroke();
      x.beginPath(); x.moveTo(128, 72); x.lineTo(128, 96); x.stroke();
      for (let row = 0; row < 5; row++) { x.beginPath(); x.moveTo(30, 108 + row * 42); x.lineTo(W - 30, 108 + row * 42); x.stroke();
        for (let col = 0; col < 8; col++) khomGlyph(x, 44 + col * 24, 128 + row * 42, 17, r); }
    }
    x.fillStyle = '#8a1414'; x.beginPath(); x.arc(W - 48, H - 46, 14, 0, Math.PI * 2); x.fill();     // the temple's seal
    return done(THREE, c, false);
  }
  /* (v24.22) a certificate of a piece's authenticity, as the dealers frame them: cream paper inside a gold rule and a red
     one, its heading in Thai and in English, the piece it names, its checked lines, a gold seal on two ribbons, a signature */
  function makeCertificate(THREE, cnv, k) {
    const W = 256, H = 340, [c, x] = sized(cnv, W, H), r = rng(4961 + k);
    x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, W, H);
    speckle(x, W, H, r, 300, '150,120,80', 0.02, 0.06, 1, 2);
    x.strokeStyle = '#b08a2a'; x.lineWidth = 6; x.strokeRect(10, 10, W - 20, H - 20);
    x.strokeStyle = '#8a1414'; x.lineWidth = 1.5; x.strokeRect(20, 20, W - 40, H - 40);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#8a1414'; x.font = `bold 24px ${THAI_FONT}`; x.fillText('ใบรับรองพระแท้', W / 2, 50);
    x.fillStyle = '#5a4a2a'; x.font = 'bold 12px Georgia, "Times New Roman", serif'; x.fillText('CERTIFICATE OF AUTHENTICITY', W / 2, 74);
    x.fillStyle = '#2a2014'; x.font = `bold 17px ${THAI_FONT}`;
    x.fillText(['พระสมเด็จ วัดระฆัง', 'พระขุนแผน วัดบ้านกร่าง', 'เหรียญหลวงพ่อ', 'จตุคามรามเทพ', 'พระปิดตา', 'ตะกรุด'][k % 6], W / 2, 106);
    x.font = `13px ${THAI_FONT}`; x.fillStyle = '#3a3020';
    ['ได้ตรวจสอบแล้วเป็นพระแท้', 'เนื้อและพิมพ์ถูกต้อง', 'สภาพสวยเดิม'].forEach((t, i) => x.fillText(t, W / 2, 138 + i * 22));
    const sx0 = 70, sy0 = 250;                                                                     // the seal
    x.fillStyle = '#a8141a'; x.beginPath(); x.moveTo(sx0 - 12, sy0); x.lineTo(sx0 - 22, sy0 + 46); x.lineTo(sx0 - 10, sy0 + 38); x.lineTo(sx0 - 2, sy0 + 50); x.lineTo(sx0 + 2, sy0); x.fill();
    x.beginPath(); x.moveTo(sx0 + 12, sy0); x.lineTo(sx0 + 22, sy0 + 46); x.lineTo(sx0 + 10, sy0 + 38); x.lineTo(sx0 + 2, sy0 + 50); x.lineTo(sx0 - 2, sy0); x.fill();
    const g = x.createRadialGradient(sx0 - 6, sy0 - 6, 2, sx0, sy0, 26); g.addColorStop(0, '#f6dc7a'); g.addColorStop(1, '#a8801e');
    x.fillStyle = g; x.beginPath(); for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, rr = i % 2 ? 22 : 26; x.lineTo(sx0 + Math.cos(a) * rr, sy0 + Math.sin(a) * rr); } x.fill();
    x.strokeStyle = '#7a5a10'; x.lineWidth = 1; x.beginPath(); x.arc(sx0, sy0, 15, 0, Math.PI * 2); x.stroke();
    x.strokeStyle = '#3a3020'; x.lineWidth = 1; x.beginPath(); x.moveTo(140, 282); x.lineTo(226, 282); x.stroke();   // the signature's line,
    x.strokeStyle = '#1a2a6a'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(146, 276);                                 // and the signature
    for (let i = 0; i < 9; i++) x.quadraticCurveTo(152 + i * 8, 262 + r() * 14, 158 + i * 8, 274 + r() * 4); x.stroke();
    x.fillStyle = '#5a4a2a'; x.font = `11px ${THAI_FONT}`; x.fillText('ผู้ตรวจสอบ', 183, 296);
    return done(THREE, c, false);
  }
  /* a printed pha yant cloth: the cloth's colour, an ink border, a yantra of squares and script under an unalome, a
     fringe of threads at its foot */
  function makePhaYantCloth(THREE, cnv, bg, ink, k) {   // (its own name: the master's room has its makeYantCloth, and a second declaration of one name silently replaces the first)
    const W = 256, H = 402, [c, x] = sized(cnv, W, H), r = rng(4951 + k);
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${(r() * 0.05).toFixed(3)})`; x.fillRect(r() * W, r() * H, 1, 2 + r() * 6); }
    x.strokeStyle = ink; x.fillStyle = ink; x.lineWidth = 3; x.strokeRect(14, 14, W - 28, H - 46); x.lineWidth = 1.5; x.strokeRect(22, 22, W - 44, H - 62);
    x.beginPath(); for (let a = 0; a < Math.PI * 4; a += 0.2) { const rr = 2 + a * 2.2; x.lineTo(128 + Math.cos(a) * rr * 0.5, 64 - a * 1.8 + Math.sin(a) * rr * 0.3); } x.stroke();
    const n = 3 + (k % 2), cs = 150 / n, ox = 128 - 75, oy = 92;
    for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(ox, oy + i * cs); x.lineTo(ox + 150, oy + i * cs); x.moveTo(ox + i * cs, oy); x.lineTo(ox + i * cs, oy + 150); x.stroke(); }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) khomGlyph(x, ox + (j + 0.5) * cs, oy + (i + 0.5) * cs, cs * 0.6, r);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 7; col++) khomGlyph(x, 44 + col * 28, 272 + row * 26, 15, r);
    x.fillStyle = bg; x.fillRect(0, H - 30, W, 30);
    x.strokeStyle = bg; x.lineWidth = 2; for (let xx = 4; xx < W; xx += 5) { x.beginPath(); x.moveTo(xx, H - 32); x.lineTo(xx + (r() - 0.5) * 3, H - 4 - r() * 10); x.stroke(); }
    return done(THREE, c, false);
  }
  /* the shop's wall clock: ten past seven in the morning, when he opens */
  function makeShopClock(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#f6f4ee'; x.beginPath(); x.arc(128, 128, 126, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#1a1a1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 30px Arial, Helvetica, sans-serif';
    for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6 - Math.PI / 2; x.fillText(String(h), 128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); }
    for (let m = 0; m < 60; m++) { const a = m * Math.PI / 30; x.fillRect(128 + Math.cos(a) * 116 - 1, 128 + Math.sin(a) * 116 - 1, m % 5 ? 2 : 4, m % 5 ? 2 : 4); }
    const hand = (a, len, w) => { x.save(); x.translate(128, 128); x.rotate(a); x.fillRect(-w / 2, -len, w, len + 12); x.restore(); };
    hand((7 + 10 / 60) * Math.PI / 6, 58, 8); hand(10 * Math.PI / 30, 88, 5);
    x.fillStyle = '#b01818'; hand(38 * Math.PI / 30, 100, 2); x.beginPath(); x.arc(128, 128, 7, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  /* the PayNow stand on the counter: a card with a QR code to scan (a pattern, no account) */
  function makePayNow(THREE, cnv) {
    const W = 170, H = 240, [c, x] = sized(cnv, W, H), r = rng(4957);
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#7a1e78'; x.fillRect(0, 0, W, 46);
    x.fillStyle = '#ffffff'; x.font = 'bold 28px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PayNow', W / 2, 24);
    const q = 21, cs = 6, ox = (W - q * cs) / 2, oy = 58;
    x.fillStyle = '#111';
    for (let i = 0; i < q; i++) for (let j = 0; j < q; j++) if (r() < 0.48) x.fillRect(ox + j * cs, oy + i * cs, cs, cs);
    for (const [fi, fj] of [[0, 0], [0, q - 7], [q - 7, 0]]) { x.fillStyle = '#fff'; x.fillRect(ox + fj * cs - cs, oy + fi * cs - cs, 9 * cs, 9 * cs);
      x.fillStyle = '#111'; x.fillRect(ox + fj * cs, oy + fi * cs, 7 * cs, 7 * cs); x.fillStyle = '#fff'; x.fillRect(ox + (fj + 1) * cs, oy + (fi + 1) * cs, 5 * cs, 5 * cs); x.fillStyle = '#111'; x.fillRect(ox + (fj + 2) * cs, oy + (fi + 2) * cs, 3 * cs, 3 * cs); }
    x.fillStyle = '#333'; x.font = 'bold 17px Arial, Helvetica, sans-serif'; x.fillText('SCAN TO PAY', W / 2, H - 28);
    return done(THREE, c, false);
  }
  /* the shop's banner over its shutter, until the sign proper comes: red, gold words — GRAND OPENING, the amulets */
  function makeShopBanner(THREE, cnv) {
    const W = 1024, H = 120, [c, x] = sized(cnv, W, H);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#b0141a'); g.addColorStop(0.5, '#d01c22'); g.addColorStop(1, '#a01218');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#f2cc5a'; x.lineWidth = 3; x.strokeRect(8, 8, W - 16, H - 16);
    x.fillStyle = '#f6d468'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 52px ${THAI_FONT}`; x.fillText('พระเครื่อง', 190, 62);
    x.font = 'bold 50px Georgia, "Times New Roman", serif'; x.fillText('GRAND OPENING', 560, 64);
    x.font = 'bold 48px "Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", sans-serif'; x.fillText('开张大吉', 880, 62);
    return done(THREE, c, false);
  }
  /* (v24.22) the counter's fascia: red lacquer and a gold rule, what the shop sells in Thai and in English */
  function makeCounterFascia(THREE, cnv) {
    const W = 2048, H = 112, [c, x] = sized(cnv, W, H);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8e1418'); g.addColorStop(0.5, '#a8161c'); g.addColorStop(1, '#7a1014');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#e2b850'; x.lineWidth = 4; x.strokeRect(10, 10, W - 20, H - 20); x.lineWidth = 1.5; x.strokeRect(20, 20, W - 40, H - 40);
    x.fillStyle = '#f2cc5a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 50px ${THAI_FONT}`; x.fillText('พระเครื่อง · พระบูชา · เครื่องรางของขลัง', 640, 58);
    x.font = 'bold 40px Georgia, "Times New Roman", serif'; x.fillText('AMULETS · BUDDHA IMAGES · CHARMS', 1560, 60);
    return done(THREE, c, false);
  }
  /* (v24.22) HIS SALES ON HIS LAPTOP (Chad: "why he is recording sales on paper? It makes no sense. It should be on
     laptop"): a small shop's sales page for the week, drawn on demand onto the laptop's 1024 × 720 screen. The opening
     watches Wednesday's one sale typed in (`wed`, 0…1: the row's words appear as he types, then the day's bar and the
     week's total take it); the coda's grey morning finds the screen asleep. Its stock count is the pieces actually standing
     in the shop (`o.stock`, shop.stockCount). */
  function drawSalesApp(x, o = {}) {
    const W = 1024, H = 720, wk = o.wed == null ? 1 : Math.max(0, Math.min(1, o.wed));
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.fillStyle = '#f4f6f9'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#1e2a3a'; x.fillRect(0, 0, 210, H);                                          // the sidebar
    x.fillStyle = '#d8b04a'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('ShopDesk', 28, 48);
    x.font = '22px Arial, Helvetica, sans-serif';
    ['Dashboard', 'Sales', 'Stock', 'Orders', 'Customers'].forEach((t, i) => { const y = 130 + i * 56;
      if (i === 1) { x.fillStyle = '#2f4058'; x.fillRect(0, y - 24, 210, 48); x.fillStyle = '#d8b04a'; x.fillRect(0, y - 24, 5, 48); }
      x.fillStyle = i === 1 ? '#ffffff' : '#9aa8bc'; x.fillText(t, 32, y); });
    x.fillStyle = '#1e2a3a'; x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText('Sales · this week', 248, 52);
    x.fillStyle = '#7a8698'; x.font = '20px Arial, Helvetica, sans-serif'; x.fillText('Mon – Sun', 252, 88);
    const total = wk >= 1 ? 95 : 0, orders = wk >= 1 ? 1 : 0;
    [['Revenue', 'S$ ' + total.toFixed(2)], ['Orders', String(orders)], ['In stock', (o.stock || 214) + ' pcs']].forEach(([lab, val], i) => {
      const cx = 248 + i * 252; x.fillStyle = '#ffffff'; x.fillRect(cx, 116, 232, 104); x.strokeStyle = '#dde2ea'; x.lineWidth = 2; x.strokeRect(cx, 116, 232, 104);
      x.fillStyle = '#7a8698'; x.font = '20px Arial, Helvetica, sans-serif'; x.fillText(lab, cx + 18, 146);
      x.fillStyle = i === 0 && total === 0 ? '#9aa4b2' : '#1e2a3a'; x.font = 'bold 38px Arial, Helvetica, sans-serif'; x.fillText(val, cx + 18, 192); });
    /* the week's bars: Monday and Tuesday nothing, Wednesday the one sale, the rest still to come */
    const cx0 = 248, cy0 = 252, cw = 736, ch = 210;
    x.fillStyle = '#ffffff'; x.fillRect(cx0, cy0, cw, ch); x.strokeStyle = '#dde2ea'; x.strokeRect(cx0, cy0, cw, ch);
    x.strokeStyle = '#eef0f4'; x.lineWidth = 1; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(cx0 + 40, cy0 + ch - 34 - k * 40); x.lineTo(cx0 + cw - 16, cy0 + ch - 34 - k * 40); x.stroke(); }
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => { const bx = cx0 + 64 + i * 96;
      x.fillStyle = i < 3 ? '#4a5668' : '#b8c0cc'; x.font = '19px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.fillText(d, bx + 20, cy0 + ch - 16);
      if (i === 2 && wk >= 1) { const bh = 38 * Math.min(1, (o.bar == null ? 1 : o.bar)); x.fillStyle = '#d8a83a'; x.fillRect(bx, cy0 + ch - 34 - bh, 40, bh); }
      else if (i < 3) { x.fillStyle = '#dfe3ea'; x.fillRect(bx, cy0 + ch - 36, 40, 2); } });
    x.textAlign = 'left';
    /* the week's sales, one row a sale: Wednesday's typed in as far as he has gone */
    x.fillStyle = '#ffffff'; x.fillRect(cx0, 484, cw, 210); x.strokeStyle = '#dde2ea'; x.lineWidth = 2; x.strokeRect(cx0, 484, cw, 210);
    x.fillStyle = '#7a8698'; x.font = 'bold 19px Arial, Helvetica, sans-serif';
    [['Day', 0], ['Item', 110], ['Qty', 470], ['Amount', 580]].forEach(([t, dx]) => x.fillText(t, cx0 + 22 + dx, 514));
    x.fillStyle = '#e4e8ee'; x.fillRect(cx0 + 12, 530, cw - 24, 2);
    const row = ['Wed', 'Takrut (set of 5)', '1', 'S$ 95.00'], cols = [0, 110, 470, 580];
    const typed = Math.floor(wk * 40), chars = [row[0].length, row[1].length, row[2].length, row[3].length];
    let left = typed, caret = null;
    x.fillStyle = '#1e2a3a'; x.font = '24px Arial, Helvetica, sans-serif';
    for (let k = 0; k < 4; k++) { if (left <= 0) break; const s = row[k].slice(0, Math.min(chars[k], left)); x.fillText(s, cx0 + 22 + cols[k], 564);
      caret = cx0 + 22 + cols[k] + x.measureText(s).width; left -= chars[k]; }
    if (wk < 1 && (o.blink == null || o.blink)) { x.fillStyle = '#2a6fd8'; x.fillRect(caret == null ? cx0 + 22 : caret + 2, 548, 2.5, 30); }
    if (wk <= 0) { x.fillStyle = '#9aa4b2'; x.font = 'italic 21px Arial, Helvetica, sans-serif'; x.fillText('No sales yet this week.', cx0 + 22, 610); }
    return [caret == null ? cx0 + 22 : caret, 564];
  }
  /* a roller shutter's curtain: galvanised slats in horizontal ridges, grey, a little grime low down */
  function makeShutterSlats(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 256), r = rng(4807);
    for (let y = 0; y < 256; y += 32) {
      const g = x.createLinearGradient(0, y, 0, y + 32);
      g.addColorStop(0, '#6a7074'); g.addColorStop(0.18, '#b4babe'); g.addColorStop(0.5, '#9ca2a6'); g.addColorStop(0.82, '#7e8488'); g.addColorStop(1, '#4a4e52');
      x.fillStyle = g; x.fillRect(0, y, 128, 32);
    }
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '60,56,50' : '200,204,206'},${(0.06 + r() * 0.1).toFixed(2)})`; x.fillRect(r() * 128, r() * 256, 2 + r() * 12, 1 + r() * 3); }
    return done(THREE, c, true);
  }
  /* the cases' bed: dark red velvet, its nap catching the light in soft patches */
  function makeVelvet(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(4809);
    x.fillStyle = '#4a1016'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 30; i++) blobWrap2(x, S, r() * S, r() * S, 10 + r() * 30, r() < 0.5 ? 'rgba(110,30,38,0.25)' : 'rgba(20,4,8,0.25)');
    speckle(x, S, S, r, 900, '120,40,48', 0.1, 0.25, 1, 1);
    return done(THREE, c, true);
  }
  /* a price card, handwritten: four of them on one sheet */
  function makePriceCards(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 64);
    const HAND = '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive';
    ['$380', '$1,200', '$95', '$560'].forEach((p, k) => {
      x.fillStyle = '#f6f2e8'; x.fillRect(k * 64 + 3, 6, 58, 52);
      x.fillStyle = '#c02a20'; x.fillRect(k * 64 + 3, 6, 58, 4);
      x.fillStyle = '#1c2a6a'; x.font = `bold ${p.length > 4 ? 17 : 21}px ${HAND}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p, k * 64 + 32, 36);
    });
    return done(THREE, c, false);
  }
  /* his notebook's two open pages, drawn on demand onto one 1024 × 640 canvas (CP9). The FRONT is what he studies — a
     student of this world, as the case file says, his notes on the pieces he sells (v24.22: it was his stock and his
     week's sales, and Chad's "why he is recording sales on paper? It makes no sense. It should be on laptop" moved
     those to the laptop, drawSalesApp). The BACK is the day at the samnak: every line he wrote there in his own words
     (`entries`, what he did, the people he asked on the left page and what he saw on the right), and the line an ending
     adds (`last`, written to `lastK`). Answers where the pen is, in the canvas's pixels (the back's last line). */
  const BOOK_HAND = '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive';
  const BOOK_NOTE = 'italic 500 23px "Cormorant Garamond", Georgia, serif';
  function drawStockPages(x, o = {}) {
    const r = rng(4813);
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1024, 640);
    for (const ox of [0, 512]) {
      const g = x.createLinearGradient(ox, 0, ox + 512, 0);
      g.addColorStop(0, ox ? '#d8d2c2' : '#f2eee2'); g.addColorStop(ox ? 0.1 : 0.9, '#f4f0e4'); g.addColorStop(1, ox ? '#f2eee2' : '#d8d2c2');
      x.fillStyle = g; x.fillRect(ox, 0, 512, 640);
      x.strokeStyle = 'rgba(80,120,190,0.45)'; x.lineWidth = 1.2;
      for (let y = 92; y < 620; y += 38) { x.beginPath(); x.moveTo(ox + 18, y); x.lineTo(ox + 494, y); x.stroke(); }
      x.strokeStyle = 'rgba(200,40,40,0.6)'; x.beginPath(); x.moveTo(ox + 70, 20); x.lineTo(ox + 70, 620); x.stroke();
    }
    x.fillStyle = '#1e2c78'; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    let pen = null;
    if (o.mode !== 'back') {
      /* what a dealer learns first: how each kind is made and what to look at (the research's own facts, v24.22) */
      const L = [['Phra Somdej', true], ['arch, Buddha, 3-tier base', false], ['old powder: fine cracks, a dusty crust', false], ['the back flat', false],
                 ['Rian', true], ['a monk\'s coin: his name, the BE year', false], ['the back: yantra, the temple', false]];
      const R = [['Khun Paen', true], ['5 sides, Buddha under an arch', false], ['Wat Ban Krang: baked clay', false],
                 ['Pidta', true], ['hands over his face', false], ['Takrut', true], ['a rolled yantra in its tube', false], ['Ask: who made it? which temple?', false]];
      for (const [list, ox] of [[L, 84], [R, 596]]) list.forEach(([t, head], i) => {
        x.font = head ? `bold 25px ${BOOK_HAND}` : `22px ${BOOK_HAND}`; x.fillText(head ? t : '– ' + t, ox + (head ? 0 : 8), 86 + i * 38); });
    } else {
      /* the back of the book: the day at the samnak, in his own hand */
      const E = Array.isArray(o.entries) ? o.entries : [];
      x.font = `bold 24px ${BOOK_HAND}`; x.fillText(o.titleL || 'Who is he?', 84, 62); x.fillText(o.titleR || 'What I saw', 596, 62);
      x.font = BOOK_NOTE;
      const wrapAt = (txt, ox, y0, maxW) => {
        const words = String(txt).split(/\s+/); let line = '', y = y0;
        for (const w of words) { const tl = line ? line + ' ' + w : w; if (x.measureText(tl).width > maxW && line) { x.fillText(line, ox, y); y += 38; line = w; } else line = tl; }
        if (line) { x.fillText(line, ox, y); y += 38; }
        return y;
      };
      let yL = 124, yR = 124;
      for (const e of E) {
        const left = e.page === 'who';
        if (left) { if (yL > 580) continue; x.fillText('–', 80, yL); yL = wrapAt(e.text, 98, yL, 392); }
        else { if (yR > 540) continue; x.fillText('–', 592, yR); yR = wrapAt(e.text, 610, yR, 392); }
      }
      /* the ending's own line, at the foot of what he saw, written as far as the pen has gone */
      if (o.last) {
        const yl = Math.min(582, Math.max(yR + 6, 352)), lk = o.lastK == null ? 1 : Math.max(0, Math.min(1, o.lastK));
        x.font = 'italic 600 25px "Cormorant Garamond", Georgia, serif';
        const w = x.measureText(o.last).width;
        if (lk > 0) { x.save(); x.beginPath(); x.rect(604, yl - 30, w * lk + 6, 42); x.clip(); x.fillText(o.last, 610, yl); x.restore(); }
        pen = [610 + w * lk, yl - 2];
      }
    }
    for (let i = 0; i < 200; i++) { x.fillStyle = `rgba(120,100,70,${(r() * 0.05).toFixed(3)})`; x.fillRect(r() * 1024, r() * 640, 2, 2); }
    x.fillStyle = 'rgba(60,50,40,0.25)'; x.fillRect(506, 0, 12, 640);
    return pen;
  }
  /* a congratulations ribbon on a flower stand: red satin, gold characters down it */
  function makeRibbon(THREE, cnv, text, latin) {
    const [c, x] = sized(cnv, 64, 512), r = rng(4815);
    const g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, '#8a0e12'); g.addColorStop(0.5, '#d01c22'); g.addColorStop(1, '#8a0e12');
    x.fillStyle = g; x.fillRect(0, 0, 64, 512);
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,${120 + r() * 60 | 0},${100 + r() * 40 | 0},${(r() * 0.08).toFixed(2)})`; x.fillRect(0, r() * 512, 64, 1 + r() * 3); }
    x.fillStyle = '#f2cc5a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (latin) { x.font = 'bold 28px Georgia, "Times New Roman", serif'; const ch = text.split(''); ch.forEach((t, i) => x.fillText(t, 32, 132 + i * (366 / ch.length))); }
    else { x.font = `bold 46px "Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`; [...text].forEach((t, i) => x.fillText(t, 32, 160 + i * 92)); }
    return done(THREE, c, false);
  }
  /* bubble wrap: clear plastic, a grid of bubbles catching the light (alpha) */
  function makeBubbleWrap(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.clearRect(0, 0, S, S); x.fillStyle = 'rgba(230,236,240,0.22)'; x.fillRect(0, 0, S, S);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      const cx = i * 16 + (j % 2) * 8 + 8, cy = j * 16 + 8;
      const g = x.createRadialGradient(cx - 2, cy - 2, 0, cx, cy, 6); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.5, 'rgba(220,230,238,0.45)'); g.addColorStop(1, 'rgba(180,196,210,0.3)');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 6, 0, Math.PI * 2); x.fill();
    }
    return done(THREE, c, true);
  }
  /* a carton: corrugated brown, FRAGILE in red, the up arrows, a strip of tape */
  function makeCarton(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4817);
    x.fillStyle = '#b08a5a'; x.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 3) { x.fillStyle = `rgba(90,64,36,${(0.05 + r() * 0.05).toFixed(2)})`; x.fillRect(0, y, S, 1); }
    x.fillStyle = 'rgba(196,170,120,0.8)'; x.fillRect(0, 118, S, 20);
    x.fillStyle = '#b01e1a'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.fillText('FRAGILE', 128, 74);
    x.font = 'bold 18px Arial, Helvetica, sans-serif'; x.fillText('易碎品 · HANDLE WITH CARE', 128, 100);
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 4; for (const ax of [70, 186]) { x.beginPath(); x.moveTo(ax, 220); x.lineTo(ax, 170); x.moveTo(ax - 12, 184); x.lineTo(ax, 170); x.lineTo(ax + 12, 184); x.stroke(); }
    return done(THREE, c, false);
  }
  /* a shop sign on the corridor: a lightbox with the shop's name (generic) in two scripts */
  function makeShopSign(THREE, cnv, en, cn, bg, fg) {
    const [c, x] = sized(cnv, 512, 96);
    x.fillStyle = bg; x.fillRect(0, 0, 512, 96);
    x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(0, 0, 512, 10);
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 40px "Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", sans-serif`; x.fillText(cn, 106, 48);
    x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.fillText(en, 330, 50);
    return done(THREE, c, false);
  }
  /* a green EXIT sign, the running man left out (a sign says EXIT; that is enough) */
  function makeExitSign(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 48);
    x.fillStyle = '#0e8a3a'; x.fillRect(0, 0, 128, 48); x.fillStyle = '#eafff0'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('EXIT', 64, 26);
    return done(THREE, c, false);
  }
  /* (v24.33) THE TAXI'S STREET, its sheets (buildTaxiStreet). An HDB block's face at night as a tile that repeats along a
     block: 12 bays of 3 m by 12 storeys of 2.8 m — its window side (each window its own: warm, cool, a television's
     blue, or dark) or its corridor side (the parapet, the corridor's tubes, each flat's window and door behind them).
     Painted at half the brightness wanted on screen (v8.9) */
  function makeHdbFace(THREE, cnv, seed, corridor) {
    const [c, x] = sized(cnv, 1024, 1024), r = rng(seed), BW = 1024 / 12, FH = 1024 / 12;
    x.fillStyle = corridor ? '#1b1d24' : '#181a21'; x.fillRect(0, 0, 1024, 1024);
    for (let f = 0; f < 12; f++) {
      const y0 = f * FH, late = r() < 0.25;                                         // a floor gone to bed
      x.fillStyle = '#0e0f14'; x.fillRect(0, y0 + FH - 6, 1024, 6);                 // the slab's edge
      if (corridor) {
        const g = x.createLinearGradient(0, y0, 0, y0 + FH - 34);
        g.addColorStop(0, 'rgba(170,205,182,0.26)'); g.addColorStop(1, 'rgba(90,104,98,0.12)');
        x.fillStyle = g; x.fillRect(0, y0 + 6, 1024, FH - 40);                       // the corridor, lit by its tubes
        for (let b = 0; b < 12; b++) {
          const X = b * BW, v = r();
          x.fillStyle = v < (late ? 0.12 : 0.38) ? `rgba(255,214,160,${(0.4 + r() * 0.35).toFixed(2)})` : 'rgba(20,22,28,0.92)';
          x.fillRect(X + 12, y0 + 16, 22, FH - 54);                                  // a flat's window
          x.fillStyle = 'rgba(46,40,36,0.95)'; x.fillRect(X + 44, y0 + 14, 18, FH - 50);   // its door
          if (b % 2 === 0) { x.fillStyle = `rgba(228,255,240,${(0.75 + r() * 0.25).toFixed(2)})`; x.fillRect(X + 28, y0 + 8, 30, 3); }   // a tube
        }
        x.fillStyle = '#2c2f38'; x.fillRect(0, y0 + FH - 34, 1024, 28);              // the parapet
        x.fillStyle = 'rgba(70,74,86,0.7)'; x.fillRect(0, y0 + FH - 34, 1024, 2);
      } else {
        for (let b = 0; b < 12; b++) {
          const X = b * BW;
          for (const wx of [10, 48]) {
            const v = r(), a = (0.45 + r() * 0.5).toFixed(2), k = late ? 0.3 : 1;
            x.fillStyle = v < 0.3 * k ? `rgba(255,206,140,${a})` : v < 0.42 * k ? `rgba(206,222,255,${a})` : v < 0.45 * k ? `rgba(120,160,255,${a})` : '#0c0d12';
            x.fillRect(X + wx, y0 + 22, 26, 36);
            x.fillStyle = 'rgba(8,8,10,0.85)'; x.fillRect(X + wx + 12, y0 + 22, 2, 36);   // its mullion
          }
          x.fillStyle = '#25272e'; x.fillRect(X + 34, y0 + 63, 14, 9);               // an air-con unit on its ledge
        }
      }
    }
    return done(THREE, c, true);
  }
  /* (v24.35, Chad: "Those storefronts the taxi pass by are not real, at least put more effort into it") THE SHOPS'
     PICTURES, on one sheet, for the shops built under the blocks (buildTaxiStreet's shopRow): each kind's lightbox sign,
     Chinese beside English — a kind of shop, never a real one's name (v9.3); the stock on the shelves (packets, bottles,
     the household shelf), a drinks fridge's doors, a bakery's trays, a medical hall's drawers and jars, a laundromat's
     machines, a salon's mirror and its pole, a shutter down, the lift lobby's doors and letterboxes and its block's
     number, a coffee shop's floor tiles, its stalls' fronts and signs and the drinks stall's menu (the drinks' names, no
     prices, no brand), a TV, two posters, a drinks crate, snacks hanging in strips. Each cell is drawn in a gutter of its
     own edge pixels, so no mipmap mixes two cells (v5.11); cells[name] is [u0, v0, u1, v1], a pixel in from its edge.
     (v24.33's painted strip, makeShopRow, is retired with this: git keeps it.) */
  function makeStoreAtlas(THREE, cnv) {
    const S = 2048, G = 10, [c, x] = sized(cnv, S, S), r = rng(5351), cells = {}, E = [];
    const EN = (px) => `bold ${px}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
    const ZH = (px) => `bold ${px}px "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", "WenQuanYi Zen Hei", sans-serif`;
    x.fillStyle = '#26262a'; x.fillRect(0, 0, S, S);
    let cx = 0, cy = 0, rowH = 0;
    const fit = (str, font, px, maxW) => { let p = Math.round(px); x.font = font(p); while (p > 8 && x.measureText(str).width > maxW) { p -= 2; x.font = font(p); } return p; };
    const cell = (name, w, h, draw) => {
      if (cx + w + 2 * G > S) { cx = 0; cy += rowH; rowH = 0; }
      const X = cx + G, Y = cy + G;
      x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y); draw(w, h); x.restore();
      /* the gutter: the cell's own edges stretched out into it */
      E.push([X, Y, w, h]);
      cells[name] = [(X + 1) / S, 1 - (Y + h - 1) / S, (X + w - 1) / S, 1 - (Y + 1) / S];
      cx += w + 2 * G; rowH = Math.max(rowH, h + 2 * G);
    };
    /* a lightbox's face: its colour brightest at the top where the tubes behind it are, its frame, the Chinese and the English */
    const sign = (bg, top, fg, zh, en, small, rim) => (w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bg);
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.strokeStyle = rim || 'rgba(18,18,22,0.6)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
      x.fillStyle = fg; x.textBaseline = 'middle'; x.textAlign = 'center';
      if (zh && en) {
        x.font = ZH(fit(zh, ZH, h * 0.6, w * 0.4)); x.fillText(zh, w * 0.24, h * 0.53);
        x.font = EN(fit(en, EN, h * (small ? 0.3 : 0.36), w * 0.5)); x.fillText(en, w * 0.72, h * (small ? 0.42 : 0.53));
        if (small) { x.font = EN(fit(small, EN, h * 0.18, w * 0.46)); x.fillText(small, w * 0.72, h * 0.76); }
      } else { const s = zh || en, f = zh ? ZH : EN; x.font = f(fit(s, f, h * 0.58, w * 0.86)); x.fillText(s, w / 2, h * 0.53); }
    };
    cell('sKopi', 512, 96, sign('#1a6436', '#2e8a50', '#ffffff', '咖啡店', 'COFFEE SHOP'));
    cell('sMart', 512, 96, sign('#1c4a94', '#386cc0', '#ffffff', '迷你超市', 'MINIMART', 'OPEN 24 HOURS'));
    cell('sProv', 512, 96, sign('#a82222', '#cc3c34', '#fff2cc', '杂货店', 'PROVISION SHOP'));
    cell('sClinic', 512, 96, sign('#eef0ee', '#ffffff', '#12706a', '家庭诊所', 'FAMILY CLINIC', null, '#12706a'));
    cell('sBakery', 512, 96, sign('#a0561a', '#c4762a', '#fff0d6', '面包店', 'BAKERY'));
    cell('sSalon', 512, 96, sign('#742866', '#963e84', '#ffffff', '发廊', 'HAIR SALON'));
    cell('sMed', 512, 96, sign('#641212', '#861e1e', '#f0c84c', '药材行', 'MEDICAL HALL'));
    cell('sLaundry', 512, 96, sign('#0c7490', '#2694b0', '#ffffff', '自助洗衣', 'LAUNDROMAT', '24 HOURS'));
    cell('sHard', 512, 96, sign('#d4ac1e', '#ecc834', '#1a1a1a', '五金', 'HARDWARE'));
    cell('sDrinks', 256, 64, sign('#bc261a', '#d63e2e', '#fff6de', '饮料', 'DRINKS'));
    cell('sNoodle', 256, 64, sign('#cc860e', '#e4a426', '#361206', '面食', 'NOODLES'));
    cell('sRice', 256, 64, sign('#285696', '#3870b4', '#ffffff', '经济饭', 'ECONOMY RICE'));
    ['412', '415', '418', '421'].forEach((n, i) => cell('blk' + i, 256, 96, (w, h) => {
      x.fillStyle = '#1a2654'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2f2f2'; x.lineWidth = 5; x.strokeRect(6, 6, w - 12, h - 12);
      x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = EN(fit('BLK ' + n, EN, h * 0.56, w * 0.8)); x.fillText('BLK ' + n, w / 2, h * 0.53);
    }));
    /* the shelves' stock: a, packets and boxes; b, bottles; c, the household shelf — four shelves to a cell, each product
       faced two or three times side by side as a shop stacks it, a label on each, price tickets on the boards' edges */
    const PAL = ['#c8302a', '#e8b82a', '#2a6ac8', '#2a9a4a', '#e86a1a', '#f2f2ee', '#7a3aa0', '#d84a7a', '#3aaab8', '#8a5a2a'];
    const goods = (kind) => (w, h) => {
      x.fillStyle = kind === 'b' ? '#cfd5d6' : '#d6d0c2'; x.fillRect(0, 0, w, h);
      const rh = h / 4;
      for (let k = 0; k < 4; k++) {
        const y1 = (k + 1) * rh - 6; let X = 3;
        while (X < w - 8) {
          const pw = kind === 'b' ? 9 + r() * 6 : kind === 'c' ? 20 + r() * 22 : 13 + r() * 16;
          const ph = rh * (kind === 'b' ? 0.6 + r() * 0.26 : kind === 'c' ? 0.48 + r() * 0.4 : 0.42 + r() * 0.36);
          const col = PAL[(r() * PAL.length) | 0], n = kind === 'c' ? 1 : 1 + ((r() * 3) | 0);
          for (let q = 0; q < n && X < w - 8; q++) {
            if (kind === 'b') {
              x.fillStyle = col; x.fillRect(X, y1 - ph * 0.72, pw, ph * 0.72); x.fillRect(X + pw * 0.3, y1 - ph, pw * 0.4, ph * 0.3);
              x.fillStyle = '#f0f0ec'; x.fillRect(X, y1 - ph * 0.5, pw, ph * 0.18);
              x.fillStyle = '#1e1e1e'; x.fillRect(X + pw * 0.3, y1 - ph - 2, pw * 0.4, 3);
            } else {
              x.fillStyle = col; x.fillRect(X, y1 - ph, pw, ph);
              x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(X + 2, y1 - ph * 0.7, pw - 4, ph * 0.22);
              x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(X + pw - 2, y1 - ph, 2, ph);
            }
            X += pw + 1;
          }
          X += 2;
        }
        x.fillStyle = '#787066'; x.fillRect(0, y1, w, 6);
        for (let tX = 8; tX < w; tX += 26 + r() * 20) { x.fillStyle = '#f4f0dc'; x.fillRect(tX, y1 + 1, 10, 4); }
      }
    };
    cell('goodsA', 256, 256, goods('a')); cell('goodsB', 256, 256, goods('b')); cell('goodsC', 256, 256, goods('c'));
    /* a drinks fridge's two glass doors: its shelves of cans and bottles, its light along the top, its handles, the glass's sheen */
    cell('fridge', 256, 256, (w, h) => {
      x.fillStyle = '#e6eef2'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 5; k++) {
        const y1 = 18 + (k + 1) * (h - 30) / 5; let X = 12;
        while (X < w - 12) {
          if (Math.abs(X - w / 2) < 8) { X += 14; continue; }
          const can = r() < 0.5, pw = can ? 11 : 9, ph = can ? 22 : 34, col = ['#c8302a', '#2a9a4a', '#e8b82a', '#2a6ac8', '#f08a1a', '#7a3aa0', '#d8d8d8'][(r() * 7) | 0];
          x.fillStyle = col; x.fillRect(X, y1 - ph, pw, ph); x.fillStyle = 'rgba(255,255,255,0.4)'; x.fillRect(X + 1, y1 - ph * 0.6, pw - 2, ph * 0.2);
          X += pw + 2;
        }
        x.fillStyle = '#a6b2ba'; x.fillRect(0, y1, w, 3);
      }
      x.fillStyle = 'rgba(255,255,255,0.95)'; x.fillRect(0, 0, w, 12);
      x.strokeStyle = '#363a40'; x.lineWidth = 10; x.strokeRect(5, 5, w / 2 - 5, h - 10); x.strokeRect(w / 2, 5, w / 2 - 5, h - 10);
      x.fillStyle = '#98a0a8'; x.fillRect(w / 2 - 16, h * 0.35, 5, h * 0.3); x.fillRect(w / 2 + 11, h * 0.35, 5, h * 0.3);
      x.fillStyle = 'rgba(255,255,255,0.14)'; for (const o of [24, 150]) { x.beginPath(); x.moveTo(o, h); x.lineTo(o + 60, 0); x.lineTo(o + 88, 0); x.lineTo(o + 28, h); x.fill(); }
    });
    /* a bakery's glass counter: three tiers of trays, buns and loaves */
    cell('bread', 256, 128, (w, h) => {
      x.fillStyle = '#f4e8d0'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 3; k++) {
        const y1 = 36 + k * 34;
        x.fillStyle = '#b4b4ac'; x.fillRect(4, y1, w - 8, 4);
        for (let X = 8; X < w - 22; X += 17 + r() * 8) {
          const bw = 14 + r() * 8, bh = 9 + r() * 8;
          x.fillStyle = ['#c8843c', '#d89a4a', '#b06a2a', '#e8c070'][(r() * 4) | 0];
          x.beginPath(); x.ellipse(X + bw / 2, y1 - bh / 2, bw / 2, bh / 2, 0, 0, Math.PI * 2); x.fill();
          x.fillStyle = 'rgba(255,240,200,0.55)'; x.beginPath(); x.ellipse(X + bw / 2, y1 - bh * 0.7, bw * 0.3, bh * 0.18, 0, 0, Math.PI * 2); x.fill();
        }
      }
      x.fillStyle = '#86867f'; x.fillRect(0, h - 12, w, 12); x.fillStyle = 'rgba(255,255,255,0.2)'; x.fillRect(0, 0, w, 6);
    });
    /* a medical hall's wall of drawers: each its label and its brass pull; and its jars of herbs on a shelf */
    cell('drawers', 256, 256, (w, h) => {
      x.fillStyle = '#4a2a14'; x.fillRect(0, 0, w, h);
      const nx = 8, ny = 9, dw = w / nx, dh = h / ny;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const v = 0.85 + r() * 0.3;
        x.fillStyle = `rgb(${(122 * v) | 0},${(74 * v) | 0},${(38 * v) | 0})`; x.fillRect(i * dw + 2, j * dh + 2, dw - 4, dh - 4);
        x.fillStyle = '#efe6cf'; x.fillRect(i * dw + dw * 0.3, j * dh + dh * 0.18, dw * 0.4, dh * 0.22);
        x.fillStyle = '#d0a848'; x.beginPath(); x.arc(i * dw + dw / 2, j * dh + dh * 0.66, 2.4, 0, Math.PI * 2); x.fill();
      }
    });
    cell('jars', 256, 128, (w, h) => {
      x.fillStyle = '#d6c6a4'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 2; k++) {
        const y1 = 58 + k * 62;
        for (let X = 6; X < w - 24; X += 26) {
          x.fillStyle = 'rgba(220,230,232,0.92)'; x.fillRect(X, y1 - 44, 22, 44);
          x.fillStyle = ['#7a4a22', '#a8742a', '#5a3a1a', '#c89a4a', '#8a2a1a'][(r() * 5) | 0]; const f = 26 + r() * 10; x.fillRect(X + 2, y1 - f, 18, f);
          x.fillStyle = '#c03020'; x.fillRect(X - 1, y1 - 48, 24, 5);
          x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(X + 3, y1 - 42, 3, 36);
        }
        x.fillStyle = '#6a4a2a'; x.fillRect(0, y1, w, 4);
      }
    });
    /* a laundromat's machines, a washer under a dryer, two pairs to a cell, their displays lit */
    cell('washers', 256, 256, (w, h) => {
      x.fillStyle = '#c6cacf'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const X = i * 128 + 6, Y = j * 128 + 6;
        x.fillStyle = '#eceef0'; x.fillRect(X, Y, 116, 116);
        x.fillStyle = '#3a4048'; x.fillRect(X + 8, Y + 6, 100, 14); x.fillStyle = '#58e070'; x.fillRect(X + 80, Y + 10, 16, 6);
        x.fillStyle = '#9aa4ac'; x.beginPath(); x.arc(X + 58, Y + 68, 38, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#28303a'; x.beginPath(); x.arc(X + 58, Y + 68, 30, 0, Math.PI * 2); x.fill();
        x.fillStyle = 'rgba(200,220,255,0.28)'; x.beginPath(); x.arc(X + 50, Y + 60, 14, 0, Math.PI * 2); x.fill();
      }
    });
    /* a salon's mirror: the room behind him in it, the lights along its top; and the pole by its door */
    cell('mirror', 256, 256, (w, h) => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#5c6672'); g.addColorStop(1, '#2a3038'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 3; k++) { x.fillStyle = 'rgba(255,250,235,0.6)'; x.fillRect(30 + k * 80, 10, 30, 8); }
      x.fillStyle = 'rgba(206,194,184,0.35)'; x.fillRect(40, 112, 40, 118); x.fillRect(150, 122, 46, 108);
      x.fillStyle = 'rgba(255,255,255,0.16)'; x.beginPath(); x.moveTo(60, h); x.lineTo(150, 0); x.lineTo(190, 0); x.lineTo(100, h); x.fill();
      x.strokeStyle = '#d8d8d4'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
    });
    cell('pole', 64, 256, (w, h) => {
      x.fillStyle = '#f4f4f2'; x.fillRect(0, 0, w, h);
      for (let k = -4; k < 12; k++) { x.fillStyle = k % 2 ? '#c41e28' : '#2a46a4'; x.beginPath(); x.moveTo(0, k * 32); x.lineTo(w, k * 32 - 40); x.lineTo(w, k * 32 - 26); x.lineTo(0, k * 32 + 14); x.fill(); }
    });
    /* a shutter down for the night: its slats, its grime, its bottom bar and its padlock */
    cell('shutter', 256, 256, (w, h) => {
      for (let y = 0; y < h; y += 8) { x.fillStyle = (y / 8) % 2 ? '#6a6e72' : '#5c6064'; x.fillRect(0, y, w, 8); x.fillStyle = 'rgba(20,20,24,0.5)'; x.fillRect(0, y + 7, w, 1); }
      speckle(x, w, h, r, 300, '30,30,30', 0.05, 0.2, 1, 3);
      x.fillStyle = '#3a3c40'; x.fillRect(0, h - 14, w, 14); x.fillStyle = '#b4983a'; x.fillRect(w / 2 - 6, h - 26, 12, 14);
    });
    /* the void deck's lift lobby: two lifts' brushed doors, each its floor lit red over it; the letterboxes' wall */
    cell('lift', 256, 256, (w, h) => {
      x.fillStyle = '#8a8e94'; x.fillRect(0, 0, w, h);
      for (const X0 of [14, 134]) {
        for (let X = 0; X < 108; X++) { const v = 168 + ((r() * 30) | 0); x.fillStyle = `rgb(${v},${v + 2},${v + 6})`; x.fillRect(X0 + X, 40, 1, h - 40); }
        x.fillStyle = '#4a4e54'; x.fillRect(X0 + 53, 40, 2, h - 40);
        x.fillStyle = '#0e1012'; x.fillRect(X0 + 34, 10, 40, 22);
        x.fillStyle = '#ff4030'; x.font = EN(18); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(1 + ((r() * 9) | 0)), X0 + 54, 21);
      }
    });
    cell('letters', 256, 256, (w, h) => {
      x.fillStyle = '#5a6066'; x.fillRect(0, 0, w, h);
      const nx = 8, ny = 10, dw = w / nx, dh = h / ny;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        x.fillStyle = '#a8aeb4'; x.fillRect(i * dw + 2, j * dh + 2, dw - 4, dh - 4);
        x.fillStyle = '#2a2e32'; x.fillRect(i * dw + dw / 2 - 1, j * dh + dh * 0.5, 3, 5);
        x.fillStyle = '#f0f0e8'; x.fillRect(i * dw + 5, j * dh + 5, dw * 0.4, 4);
      }
    });
    /* the coffee shop's floor: four tiles by four, a little different each, the grout between */
    cell('tiles', 256, 256, (w, h) => {
      x.fillStyle = '#968e80'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 0.9 + r() * 0.12; x.fillStyle = `rgb(${(214 * v) | 0},${(206 * v) | 0},${(190 * v) | 0})`; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
    });
    /* a clinic's frosted front, a band across it */
    cell('frosted', 256, 256, (w, h) => {
      x.fillStyle = '#e2eaec'; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.55)'; for (let k = 0; k < 6; k++) x.fillRect(0, k * 44 + 6, w, 2);
      x.fillStyle = '#16867a'; x.fillRect(0, h * 0.38, w, 30);
      x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = EN(fit('GENERAL PRACTICE', EN, 16, w * 0.9)); x.fillText('GENERAL PRACTICE', w / 2, h * 0.38 + 15);
    });
    /* the coffee shop's stalls: one of cooked food in trays, one of drinks (cups, tins, the urn); the drinks' menu */
    cell('stallFood', 256, 128, (w, h) => {
      x.fillStyle = '#f2f2ea'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 6; k++) { const X = 8 + k * 41;
        x.fillStyle = '#c6cacf'; x.fillRect(X, 60, 36, 26);
        x.fillStyle = ['#2a8a3a', '#e07a1a', '#8a4a1a', '#f4f0e0', '#c8302a', '#e8c040'][k]; x.beginPath(); x.ellipse(X + 18, 66, 15, 8, 0, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = 'rgba(255,255,255,0.28)'; x.fillRect(0, 0, w, 40); x.fillStyle = '#989ca2'; x.fillRect(0, h - 30, w, 30);
    });
    cell('stallDrink', 256, 128, (w, h) => {
      x.fillStyle = '#ecece6'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 9; k++) { x.fillStyle = '#fafaf6'; x.fillRect(10 + k * 14, 70, 11, 14); x.fillStyle = '#7a4a22'; x.fillRect(10 + k * 14, 70, 11, 3); }
      for (let k = 0; k < 5; k++) { x.fillStyle = ['#c8302a', '#2a9a4a', '#e8b82a', '#2a6ac8', '#e86a1a'][k]; x.fillRect(150 + k * 18, 56, 14, 28); }
      x.fillStyle = '#b8bcc2'; x.fillRect(20, 20, 40, 44); x.fillStyle = '#d8dce2'; x.fillRect(24, 24, 10, 36);
      x.fillStyle = '#989ca2'; x.fillRect(0, h - 30, w, 30);
    });
    cell('menu', 512, 160, (w, h) => {
      x.fillStyle = '#123826'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d6b648'; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8);
      [['咖啡', 'KOPI'], ['咖啡乌', 'KOPI-O'], ['茶', 'TEH'], ['茶乌', 'TEH-O'], ['薏米水', 'BARLEY'], ['柠檬茶', 'LEMON TEA'], ['豆奶', 'SOYA MILK'], ['椰水', 'COCONUT']].forEach(([zh, en], i) => {
        const X = 22 + (i % 2) * 250, Y = 28 + Math.floor(i / 2) * 34;
        x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = '#f4f0e0'; x.font = ZH(22); x.fillText(zh, X, Y);
        x.fillStyle = '#f0d060'; x.font = EN(17); x.fillText(en, X + 96, Y);
      });
    });
    /* a TV high on the coffee shop's wall; two posters; a drinks crate's side; snacks hanging in strips (its own alpha) */
    cell('tv', 128, 80, (w, h) => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2a5aa8'); g.addColorStop(1, '#e8884a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(16, 12, 60, 40); x.fillStyle = '#b02020'; x.fillRect(0, h - 14, w, 14); x.fillStyle = '#ffffff'; x.fillRect(6, h - 10, 70, 5);
      x.strokeStyle = '#101010'; x.lineWidth = 6; x.strokeRect(0, 0, w, h);
    });
    cell('poster1', 128, 192, (w, h) => {
      x.fillStyle = '#2a7ab8'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(10, 40, w - 20, h - 60);
      x.fillStyle = '#d83a3a'; x.beginPath(); x.arc(w / 2 - 10, 80, 14, 0, Math.PI * 2); x.arc(w / 2 + 10, 80, 14, 0, Math.PI * 2); x.fill(); x.beginPath(); x.moveTo(w / 2 - 24, 86); x.lineTo(w / 2 + 24, 86); x.lineTo(w / 2, 112); x.fill();
      x.fillStyle = '#9aa0a6'; for (let k = 0; k < 5; k++) x.fillRect(20, 124 + k * 10, w - 40 - r() * 30, 4);
      x.fillStyle = '#ffffff'; x.font = EN(16); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('HEALTH', w / 2, 20);
    });
    cell('poster2', 128, 192, (w, h) => {
      x.fillStyle = '#f2c230'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8241c';
      x.beginPath(); for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, rr = k % 2 ? 30 : 50; x.lineTo(w / 2 + Math.cos(a) * rr, 76 + Math.sin(a) * rr); } x.fill();
      x.fillStyle = '#ffffff'; x.font = EN(22); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NEW', w / 2, 78);
      x.fillStyle = '#4a3a1a'; for (let k = 0; k < 4; k++) x.fillRect(16, 140 + k * 11, w - 32 - r() * 20, 5);
    });
    /* (v24.36) the bus stop's lit advert (Chad: "Why is there a white block in front of the bakery" — v24.33 left the
       panel lit and blank): a drink, generic, no brand (v9.3) — a sky to an aqua sea, the headline, a bottle of iced
       lemon tea beaded with cold, ice and a lemon slice, the line along the foot */
    cell('advert', 256, 384, (w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b4f86'); g.addColorStop(0.55, '#26a6c4'); g.addColorStop(1, '#c4ecf0');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.08)';                                       // light rays from the top
      for (let k = 0; k < 7; k++) { x.beginPath(); x.moveTo(w / 2, -20); x.lineTo(k * 44 - 20, h); x.lineTo(k * 44 + 2, h); x.closePath(); x.fill(); }
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = '#ffffff'; x.font = EN(fit('STAY COOL', EN, 46, w - 30)); x.fillText('STAY COOL', w / 2, 40);
      x.fillStyle = '#ffe14a'; x.font = ZH(fit('清凉一夏', ZH, 30, w - 60)); x.fillText('清凉一夏', w / 2, 84);
      const bx0 = w / 2 - 34, by0 = 120, bw = 68, bh = 196;                         // the bottle: its neck, cap, shoulders, body
      x.fillStyle = '#e8eef0'; x.fillRect(w / 2 - 14, by0 - 4, 28, 14);
      const bg = x.createLinearGradient(bx0, 0, bx0 + bw, 0); bg.addColorStop(0, '#8a4a10'); bg.addColorStop(0.35, '#e0962e'); bg.addColorStop(0.6, '#c87a1e'); bg.addColorStop(1, '#6a3408');
      x.fillStyle = bg; x.beginPath(); x.moveTo(w / 2 - 12, by0 + 10); x.lineTo(w / 2 + 12, by0 + 10); x.lineTo(w / 2 + 12, by0 + 34);
      x.quadraticCurveTo(bx0 + bw, by0 + 44, bx0 + bw, by0 + 70); x.lineTo(bx0 + bw, by0 + bh - 8); x.quadraticCurveTo(bx0 + bw, by0 + bh, bx0 + bw - 8, by0 + bh);
      x.lineTo(bx0 + 8, by0 + bh); x.quadraticCurveTo(bx0, by0 + bh, bx0, by0 + bh - 8); x.lineTo(bx0, by0 + 70); x.quadraticCurveTo(bx0, by0 + 44, w / 2 - 12, by0 + 34); x.closePath(); x.fill();
      x.fillStyle = '#fbf6e4'; x.fillRect(bx0, by0 + 96, bw, 58);                  // its label: a lemon slice and the words
      x.fillStyle = '#f4c81c'; x.beginPath(); x.arc(w / 2, by0 + 116, 13, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#fff6c0'; x.lineWidth = 1.5; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; x.beginPath(); x.moveTo(w / 2, by0 + 116); x.lineTo(w / 2 + Math.cos(a) * 11, by0 + 116 + Math.sin(a) * 11); x.stroke(); }
      x.fillStyle = '#1a5a2a'; x.font = EN(11); x.fillText('LEMON TEA', w / 2, by0 + 142);
      x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(bx0 + 10, by0 + 60, 6, bh - 76);   // the shine down its side
      for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(255,255,255,${0.35 + r() * 0.4})`; x.beginPath(); x.arc(bx0 + 4 + r() * (bw - 8), by0 + 48 + r() * (bh - 56), 1 + r() * 1.6, 0, Math.PI * 2); x.fill(); }
      for (const [ix, iy, s2] of [[44, 286, 30], [66, 304, 24], [196, 290, 28], [214, 312, 22]]) {      // ice
        x.fillStyle = 'rgba(235,250,255,0.75)'; x.fillRect(ix - s2 / 2, iy - s2 / 2, s2, s2); x.strokeStyle = 'rgba(255,255,255,0.95)'; x.lineWidth = 2; x.strokeRect(ix - s2 / 2, iy - s2 / 2, s2, s2); }
      x.fillStyle = '#f4c81c'; x.beginPath(); x.arc(188, 210, 26, 0, Math.PI * 2); x.fill();                 // a lemon slice
      x.fillStyle = '#fff3a8'; x.beginPath(); x.arc(188, 210, 21, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#f0c418'; x.lineWidth = 2; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; x.beginPath(); x.moveTo(188, 210); x.lineTo(188 + Math.cos(a) * 20, 210 + Math.sin(a) * 20); x.stroke(); }
      x.fillStyle = '#0b3e6e'; x.fillRect(0, h - 46, w, 46);                       // the line along the foot
      x.fillStyle = '#ffffff'; x.font = EN(fit('ICED LEMON TEA', EN, 22, w - 40)); x.fillText('ICED LEMON TEA', w / 2, h - 30);
      x.fillStyle = 'rgba(255,255,255,0.6)'; x.font = EN(10); x.fillText('NEW · ICE COLD · 冰镇', w / 2, h - 11);
    });
    cell('crate', 128, 96, (w, h) => {
      x.fillStyle = '#b4221a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { x.fillStyle = '#76100a'; x.fillRect(8 + i * 20, 30, 12, 40); }
      x.fillStyle = '#2a7a3a'; for (let i = 0; i < 8; i++) x.fillRect(4 + i * 15, 0, 10, 9);
    });
    cell('hang', 96, 256, (w, h) => {
      x.clearRect(0, 0, w, h); x.fillStyle = '#3a3a3a'; x.fillRect(0, 0, w, 6);
      for (let i = 0; i < 3; i++) { const X = 6 + i * 31; x.fillStyle = '#d6d6d6'; x.fillRect(X + 11, 6, 3, h - 12);
        for (let Y = 14; Y < h - 34; Y += 32) { x.fillStyle = ['#e8b82a', '#c8302a', '#2a6ac8', '#e86a1a', '#2a9a4a'][(r() * 5) | 0]; x.fillRect(X, Y, 25, 28); x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(X + 3, Y + 8, 19, 8); } }
    });
    /* (v24.35) the flats over the shops: a window lit behind its curtain (warm, or cool), a dark one, an
       air-conditioner's compressor, washing on a laundry pole (its own alpha) */
    const curtain = (top, bot, fold) => (w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let X = 0; X < w; X += 8) { x.fillStyle = `rgba(${fold},${(0.08 + r() * 0.14).toFixed(2)})`; x.fillRect(X, 0, 3, h); }
      x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 0, w, 6);
    };
    cell('curtWarm', 128, 96, curtain('#ffe0ae', '#e2b274', '110,64,26'));
    cell('curtCool', 128, 96, curtain('#e2ecff', '#b4c4e4', '60,70,100'));
    cell('glassDark', 64, 64, (w, h) => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#222b3a'); g.addColorStop(1, '#0c1016'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(160,180,210,0.12)'; x.beginPath(); x.moveTo(10, h); x.lineTo(40, 0); x.lineTo(52, 0); x.lineTo(22, h); x.fill();
    });
    cell('aircon', 128, 80, (w, h) => {
      x.fillStyle = '#b6babe'; x.fillRect(0, 0, w, h); x.fillStyle = '#54585e'; x.beginPath(); x.arc(w * 0.36, h / 2, h * 0.38, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#8a8e94'; x.lineWidth = 2; for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(w * 0.36, h / 2, h * (0.06 + k * 0.055), 0, Math.PI * 2); x.stroke(); }
      x.fillStyle = '#9a9ea4'; for (let k = 0; k < 6; k++) x.fillRect(w * 0.72, 10 + k * 10, w * 0.22, 4);
    });
    cell('clothes', 256, 128, (w, h) => {
      x.clearRect(0, 0, w, h);
      let X = 4;
      while (X < w - 30) {
        const col = ['#e8e8e4', '#3a5a9a', '#c8443a', '#e8c84a', '#4a8a5a', '#2a2a2e', '#d888a8'][(r() * 7) | 0], kind = r();
        x.fillStyle = col;
        if (kind < 0.4) { x.fillRect(X, 4, 40, 18); x.fillRect(X + 8, 4, 24, 56); X += 46; }                       // a shirt
        else if (kind < 0.7) { x.fillRect(X, 4, 30, 70 + r() * 30); X += 36; }                                    // a towel
        else { x.fillRect(X, 4, 26, 14); x.fillRect(X, 4, 11, 80); x.fillRect(X + 15, 4, 11, 80); X += 32; }      // trousers
        x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(X - 6, 4, 2, 60);
      }
      x.fillStyle = '#6a5a3a'; x.fillRect(0, 0, w, 4);
    });
    /* (v24.37) the bus stop's route board: the stop's sign and code, then its services, each number in its box (generic:
       no operator's mark, v9.3) */
    cell('routes', 128, 300, (w, h) => {
      x.fillStyle = '#f4f4f0'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#1e3c78'; x.fillRect(0, 0, w, 62);
      x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillRect(w / 2 - 22, 8, 44, 24); x.fillStyle = '#1e3c78'; x.fillRect(w / 2 - 18, 12, 36, 12); x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(w / 2 - 12, 32, 4, 0, Math.PI * 2); x.arc(w / 2 + 12, 32, 4, 0, Math.PI * 2); x.fill();
      x.font = EN(13); x.fillText('BUS STOP  43129', w / 2, 50);
      const svc = ['21', '51', '133', '857', '961'];
      svc.forEach((n, k) => { const y = 78 + k * 42;
        x.fillStyle = '#2a2a2e'; x.fillRect(12, y, 46, 30); x.fillStyle = '#ffffff'; x.font = EN(fit(n, EN, 20, 40)); x.fillText(n, 35, y + 16);
        x.fillStyle = '#5a5a60'; for (let j = 0; j < 3; j++) x.fillRect(66, y + 4 + j * 9, 50 - j * 12 - r() * 8, 4); });
      x.strokeStyle = '#1e3c78'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4);
    });
    /* every cell's own edges stretched out into its gutter, for all of them at once when the last is drawn: the tops and the bottoms from one copy of the sheet, then the sides and the corners from a second. (Cell by cell, the canvas drawn onto itself, the browser copied the whole sheet
       first, four times a cell: 0.9 s before the chapter's first picture on a quick chip. The same points to the last: 25 Dec 2026, tools/probes/canvasprint.mjs) */
    { const [d, z] = sized(cnv, S, S); z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y, w, 1, X, Y - G, w, G); x.drawImage(d, X, Y + h - 1, w, 1, X, Y + h, w, G); }
      z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(d, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G); } d.width = d.height = 0; }
    return { tex: done(THREE, c, false), cells };
  }
  /* (v24.37) THE MALL'S OWN PICTURES (Chad: "Why are other stores also closed"): what the open shops round his are stocked
     with, seen through their fronts across the corridor and at the edges of his own — the goldsmith's chains on red
     velvet and his trays, the clock shop's walls of clocks and its watches, the provision shop's shelves and its hanging
     packets, the tailor's bolts of cloth, the prayer-goods shop's red and gold. One sheet with gutters (the street's way,
     makeStoreAtlas), its own seeded stream; generic, no brand (v9.3) */
  function makeMallAtlas(THREE, cnv) {
    const S = 1024, G = 8, [c, x] = sized(cnv, S, S), r = rng(6151), cells = {}, E = [];
    x.fillStyle = '#2a2a2e'; x.fillRect(0, 0, S, S);
    let cx = 0, cy = 0, rowH = 0;
    const cell = (name, w, h, draw) => {
      if (cx + w + 2 * G > S) { cx = 0; cy += rowH; rowH = 0; }
      const X = cx + G, Y = cy + G;
      x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y); draw(w, h); x.restore();
      E.push([X, Y, w, h]);
      cells[name] = [(X + 1) / S, 1 - (Y + h - 1) / S, (X + w - 1) / S, 1 - (Y + 1) / S];
      cx += w + 2 * G; rowH = Math.max(rowH, h + 2 * G);
    };
    const gold = (x0, y0, x1, y1) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#8a5a10'); g.addColorStop(0.35, '#ffe08a'); g.addColorStop(0.55, '#e8b02e'); g.addColorStop(1, '#9a6a14'); return g; };
    const velvet = (w, h, top, bot) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(0,0,0,${r() * 0.08})`; x.fillRect(r() * w, r() * h, 2, 2); } };
    /* the goldsmith's back wall: red velvet panels in gold frames, chains hung in rows, pendants on them, a row of bangles */
    cell('goldWall', 512, 192, (w, h) => {
      velvet(w, h, '#8a1418', '#5a0a0e');
      for (let p = 0; p < 4; p++) { const px = 6 + p * 126, pw = 118;
        x.strokeStyle = gold(px, 0, px + pw, 0); x.lineWidth = 4; x.strokeRect(px, 6, pw, h - 12);
        for (let row = 0; row < 2; row++) { const y0 = 16 + row * 84;
          for (let k = 0; k < 7; k++) { const ax = px + 10 + k * 15, len = 36 + r() * 30;
            x.strokeStyle = gold(ax - 4, y0, ax + 4, y0 + len); x.lineWidth = 1.6 + r() * 1.4;
            x.beginPath(); x.moveTo(ax - 5, y0); x.quadraticCurveTo(ax, y0 + len * 1.25, ax + 5, y0); x.stroke();
            if (r() < 0.6) { x.fillStyle = gold(ax - 4, y0 + len, ax + 4, y0 + len + 8); x.beginPath(); x.ellipse(ax, y0 + len * 0.66 + 4, 3 + r() * 2, 4 + r() * 3, 0, 0, Math.PI * 2); x.fill(); } } }
        x.fillStyle = 'rgba(255,255,255,0.85)'; for (let k = 0; k < 30; k++) x.fillRect(px + r() * pw, 12 + r() * (h - 24), 1.5, 1.5);   // glints
      }
    });
    /* the goldsmith's trays under the glass: bangles, chains coiled, rings in slots, on red velvet in rows */
    cell('goldTray', 256, 64, (w, h) => {
      velvet(w, h, '#7a1014', '#600c10');
      for (let k = 0; k < 10; k++) { const bx = 10 + k * 24, kind = k % 3;
        x.strokeStyle = gold(bx - 9, 0, bx + 9, 0); x.lineWidth = 2.4;
        if (kind === 0) { x.beginPath(); x.ellipse(bx + 2, h * 0.35, 9, 6, 0, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.ellipse(bx + 2, h * 0.72, 9, 6, 0, 0, Math.PI * 2); x.stroke(); }
        else if (kind === 1) { x.beginPath(); for (let a = 0; a < 18; a += 0.5) x.lineTo(bx + 2 + Math.cos(a) * (2 + a * 0.45), h / 2 + Math.sin(a) * (2 + a * 0.45) * 0.8); x.stroke(); }
        else for (let j = 0; j < 4; j++) { x.lineWidth = 1.6; x.beginPath(); x.arc(bx + 2, 9 + j * 14, 3.4, 0, Math.PI * 2); x.stroke(); } }
      x.fillStyle = 'rgba(255,255,255,0.9)'; for (let k = 0; k < 24; k++) x.fillRect(r() * w, r() * h, 1.5, 1.5);
    });
    /* the clock shop's wall: clocks of every kind hung close, each its own face, frame and time */
    cell('clockWall', 512, 192, (w, h) => {
      x.fillStyle = '#d8ccb2'; x.fillRect(0, 0, w, h);
      const frames = ['#4a2c18', '#2a2a2e', '#c8a040', '#7a5a3a', '#e8e4dc', '#8a1a1a', '#1e3a6a'];
      for (let k = 0; k < 46; k++) {
        const rad = 9 + r() * 15, X = 10 + r() * (w - 20), Y = 10 + r() * (h - 20), sq = r() < 0.3, fr = frames[(r() * frames.length) | 0];
        x.fillStyle = 'rgba(0,0,0,0.25)'; if (sq) x.fillRect(X - rad + 2, Y - rad + 3, rad * 2, rad * 2); else { x.beginPath(); x.arc(X + 2, Y + 3, rad, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = fr; if (sq) x.fillRect(X - rad, Y - rad, rad * 2, rad * 2); else { x.beginPath(); x.arc(X, Y, rad, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = r() < 0.15 ? '#1a1a1e' : '#f6f2e6'; x.beginPath(); x.arc(X, Y, rad * 0.78, 0, Math.PI * 2); x.fill();
        const ink = x.fillStyle === '#1a1a1e' ? '#f0e8d0' : '#1a1a1e';
        x.fillStyle = ink; for (let q = 0; q < 12; q++) { const a = q * Math.PI / 6; x.fillRect(X + Math.cos(a) * rad * 0.66 - 0.8, Y + Math.sin(a) * rad * 0.66 - 0.8, 1.6, 1.6); }
        x.strokeStyle = ink; x.lineCap = 'round';
        const ah = r() * Math.PI * 2, am = r() * Math.PI * 2;
        x.lineWidth = 2; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(ah) * rad * 0.4, Y + Math.sin(ah) * rad * 0.4); x.stroke();
        x.lineWidth = 1.2; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(am) * rad * 0.62, Y + Math.sin(am) * rad * 0.62); x.stroke();
      }
    });
    /* the clock shop's counter: watches in rows on dark velvet, faces and straps */
    cell('watchTray', 256, 64, (w, h) => {
      velvet(w, h, '#1e2230', '#141822');
      for (let row = 0; row < 2; row++) for (let k = 0; k < 9; k++) { const X = 16 + k * 27, Y = 17 + row * 30;
        x.fillStyle = ['#2a2a2e', '#7a4a2a', '#c8c8cc', '#c8a040'][(r() * 4) | 0]; x.fillRect(X - 3, Y - 13, 6, 26);
        x.fillStyle = r() < 0.5 ? '#d8d8dc' : '#c8a040'; x.beginPath(); x.arc(X, Y, 7, 0, Math.PI * 2); x.fill();
        x.fillStyle = r() < 0.3 ? '#1a2a4a' : '#f6f4ee'; x.beginPath(); x.arc(X, Y, 5.2, 0, Math.PI * 2); x.fill(); }
    });
    /* the provision shop's shelves: tins, bottles, packets and boxes, three shelves to a cell */
    cell('goods', 384, 192, (w, h) => {
      x.fillStyle = '#b8b4aa'; x.fillRect(0, 0, w, h);
      for (let s2 = 0; s2 < 3; s2++) { const y1 = 60 + s2 * 64; x.fillStyle = '#8a8478'; x.fillRect(0, y1 - 4, w, 6);
        let X = 2; while (X < w - 6) { const kind = r(), col = ['#c8302a', '#e8b82a', '#2a6ac8', '#2a9a4a', '#e86a1a', '#f2f2ee', '#7a3a8a', '#a8642a'][(r() * 8) | 0];
          if (kind < 0.35) { const ww = 10 + r() * 6, hh = 18 + r() * 14; x.fillStyle = col; x.fillRect(X, y1 - 4 - hh, ww, hh); x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(X + 1, y1 - 4 - hh * 0.6, ww - 2, 5); X += ww + 1; }
          else if (kind < 0.6) { const ww = 7 + r() * 4, hh = 28 + r() * 16; x.fillStyle = col; x.fillRect(X + 2, y1 - 4 - hh, ww - 4, 8); x.fillRect(X, y1 - 4 - hh + 8, ww, hh - 8); X += ww + 1; }
          else { const ww = 18 + r() * 14, hh = 22 + r() * 22; x.fillStyle = col; x.fillRect(X, y1 - 4 - hh, ww, hh); x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(X + ww - 3, y1 - 4 - hh, 3, hh); x.fillStyle = 'rgba(255,255,255,0.6)'; x.fillRect(X + 3, y1 - hh + 4, ww - 8, 4); X += ww + 2; } } }
    });
    /* packets hung in strips from the provision shop's front */
    cell('hang', 128, 192, (w, h) => {
      x.clearRect(0, 0, w, h);
      for (let k = 0; k < 6; k++) { const X = 4 + k * 21, col = ['#e8302a', '#f2c030', '#2a8ad8', '#e86aa0', '#3aa84a', '#f27a1a'][k];
        x.fillStyle = '#d8d8d4'; x.fillRect(X + 8, 0, 2, h);
        for (let j = 0; j < 7; j++) { x.fillStyle = col; x.fillRect(X, 6 + j * 26, 18, 22); x.fillStyle = 'rgba(255,255,255,0.75)'; x.fillRect(X + 3, 12 + j * 26, 12, 5); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(X + 15, 6 + j * 26, 3, 22); } }
    });
    /* the tailor's wall of cloth: bolts end-on and folded lengths on shelves */
    cell('fabric', 384, 192, (w, h) => {
      x.fillStyle = '#c8b89c'; x.fillRect(0, 0, w, h);
      for (let s2 = 0; s2 < 4; s2++) { const y1 = 46 + s2 * 48; x.fillStyle = '#7a5a3a'; x.fillRect(0, y1 - 3, w, 5);
        let X = 3; while (X < w - 10) { const col = ['#2a3a6a', '#8a2a2a', '#e8e0d0', '#3a6a4a', '#c8a050', '#5a5a60', '#d87a8a', '#1a1a1e', '#6a8ab8'][(r() * 9) | 0], ww = 16 + r() * 12, hh = 30 + r() * 10;
          x.fillStyle = col; x.fillRect(X, y1 - 3 - hh, ww, hh); x.fillStyle = 'rgba(255,255,255,0.18)'; for (let q = 0; q < 4; q++) x.fillRect(X, y1 - 3 - hh + 4 + q * 8, ww, 2);
          x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(X + ww - 2, y1 - 3 - hh, 2, hh); X += ww + 1; } }
    });
    /* the prayer-goods shop's shelves: red candles, boxes of joss sticks, gold paper, red packets and lanterns folded */
    cell('prayer', 384, 192, (w, h) => {
      x.fillStyle = '#7a1416'; x.fillRect(0, 0, w, h);
      for (let s2 = 0; s2 < 3; s2++) { const y1 = 62 + s2 * 64; x.fillStyle = '#4a0a0c'; x.fillRect(0, y1 - 4, w, 6);
        let X = 3; while (X < w - 8) { const kind = r();
          if (kind < 0.3) { for (let q = 0; q < 3; q++) { x.fillStyle = '#c81a1a'; x.fillRect(X + q * 7, y1 - 4 - 34, 5, 34); x.fillStyle = '#f2c030'; x.fillRect(X + q * 7, y1 - 4 - 30, 5, 6); } X += 24; }
          else if (kind < 0.55) { const ww = 20 + r() * 8; x.fillStyle = '#e8b82a'; x.fillRect(X, y1 - 4 - 30, ww, 30); x.fillStyle = '#c81a1a'; x.fillRect(X + 3, y1 - 4 - 24, ww - 6, 10); X += ww + 2; }
          else if (kind < 0.8) { const ww = 22 + r() * 10, hh = 10 + r() * 14; x.fillStyle = '#f2d04a'; x.fillRect(X, y1 - 4 - hh, ww, hh); x.fillStyle = '#c89a1a'; for (let q = 0; q < hh; q += 3) x.fillRect(X, y1 - 4 - hh + q, ww, 1); X += ww + 2; }
          else { x.fillStyle = '#e8302a'; x.fillRect(X, y1 - 4 - 22, 16, 22); x.fillStyle = '#f2c030'; x.fillRect(X + 4, y1 - 4 - 16, 8, 8); X += 18; } } }
    });
    /* every cell's own edges stretched out into its gutter, for all of them at once when the last is drawn: the tops and the bottoms from one copy of the sheet, then the sides and the corners from a second. (Cell by cell, the canvas drawn onto itself, the browser copied the whole sheet
       first, four times a cell: 0.9 s before the chapter's first picture on a quick chip. The same points to the last: 25 Dec 2026, tools/probes/canvasprint.mjs) */
    { const [d, z] = sized(cnv, S, S); z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y, w, 1, X, Y - G, w, G); x.drawImage(d, X, Y + h - 1, w, 1, X, Y + h, w, G); }
      z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(d, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G); } d.width = d.height = 0; }
    return { tex: done(THREE, c, false), cells };
  }
  /* (v24.37) his door mat, inside the shutter's line: red, a gold border, 出入平安 (safe going out and coming in), as a
     Chinese shop lays one */
  function makeDoorMat(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 256), r = rng(6301);
    x.fillStyle = '#8a1416'; x.fillRect(0, 0, 512, 256);
    for (let k = 0; k < 2600; k++) { x.fillStyle = `rgba(0,0,0,${r() * 0.12})`; x.fillRect(r() * 512, r() * 256, 2, 2); }
    x.strokeStyle = '#d8a83a'; x.lineWidth = 10; x.strokeRect(18, 18, 476, 220); x.lineWidth = 3; x.strokeRect(34, 34, 444, 188);
    x.fillStyle = '#e8b84a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 92px "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Microsoft YaHei", "WenQuanYi Zen Hei", sans-serif';
    x.fillText('出入平安', 256, 132);
    return done(THREE, c, false);
  }
  /* (v24.37) the acrylic stand on his counter: the casing he does, in English and in Thai (รับเลี่ยมพระ: amulets cased),
     waterproof, gold, silver */
  function makeCasingSign(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 360);
    x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, 256, 360);
    x.fillStyle = '#8e1418'; x.fillRect(0, 0, 256, 96);
    x.fillStyle = '#f6d870'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 40px "Helvetica Neue", Helvetica, Arial, sans-serif'; x.fillText('CASING', 128, 34); x.font = 'bold 26px "Helvetica Neue", Helvetica, Arial, sans-serif'; x.fillText('SERVICE', 128, 70);
    x.fillStyle = '#8e1418'; x.font = 'bold 34px "Noto Sans Thai", "Thonburi", "Leelawadee UI", "Tahoma", sans-serif'; x.fillText('รับเลี่ยมพระ', 128, 140);
    x.fillStyle = '#2a2a2e'; x.font = '22px "Helvetica Neue", Helvetica, Arial, sans-serif';
    ['WATERPROOF', 'GOLD · SILVER', 'MICRON'].forEach((t, k) => x.fillText(t, 128, 196 + k * 34));
    x.strokeStyle = '#c8a040'; x.lineWidth = 6; x.strokeRect(6, 6, 244, 348);
    x.fillStyle = '#8e1418'; x.font = 'bold 18px "Helvetica Neue", Helvetica, Arial, sans-serif'; x.fillText('ASK AT THE COUNTER', 128, 322);
    return done(THREE, c, false);
  }
  /* (v24.33) a light's reflection in the wet road, as the eye sees it: a soft upright streak */
  function makeStreak(THREE, cnv) {
    const [c, x] = cnv(128);
    x.save(); x.translate(64, 64); x.scale(0.22, 1);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 64);
    g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.35, 'rgba(255,255,255,0.32)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(-64, -64, 128, 128); x.restore();
    return done(THREE, c, false);
  }
  /* (v24.33: v24.23's painted city — makeCityNight, the strips beside and ahead of the taxi, and its blurWrap and
     bokehDiscs — retired with the strips: the street outside the taxi is built now, buildTaxiStreet; git keeps them) */
  /* the uncle's phone in its holder: a navigation map at night — dark blocks, grey roads, the blue route, his arrow */
  function makeNavMap(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 248), r = rng(5101);
    x.fillStyle = '#1a1d24'; x.fillRect(0, 0, 128, 248);
    x.fillStyle = '#21252e'; for (let i = 0; i < 14; i++) x.fillRect(r() * 128, r() * 248, 14 + r() * 30, 10 + r() * 26);
    x.strokeStyle = '#3c424e'; x.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      x.lineWidth = 2 + r() * 3; x.beginPath(); const vert = r() < 0.5, p0 = r() * (vert ? 128 : 248), sk = (r() - 0.5) * 40;
      if (vert) { x.moveTo(p0, 0); x.lineTo(p0 + sk, 248); } else { x.moveTo(0, p0); x.lineTo(128, p0 + sk); }
      x.stroke();
    }
    x.strokeStyle = '#2f8cff'; x.lineWidth = 6; x.lineJoin = 'round'; x.beginPath(); x.moveTo(64, 248); x.lineTo(64, 150); x.lineTo(96, 118); x.lineTo(96, 40); x.lineTo(70, 10); x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(64, 176); x.lineTo(54, 198); x.lineTo(64, 192); x.lineTo(74, 198); x.closePath(); x.fill();
    x.fillStyle = '#0e1016'; x.fillRect(0, 0, 128, 34); x.fillStyle = '#e8ecf2'; x.font = 'bold 15px Arial, sans-serif'; x.textBaseline = 'alphabetic'; x.fillText('300 m', 10, 23);
    return done(THREE, c, false);
  }
  /* the taxi's meter: a red LED readout in its little black box — (v24.32, Chad: "in the taxi for all cutscenes, the time is
     1860 which makes 0 sense") a FARE no phone can read as a clock: drawn at 128 x 48 its decimal point and its dim little
     "S$" were gone by the time a phone drew the 14 cm box, and what was left read 1860. Now twice the sheet, the dollar
     sign as large and as bright as the digits, a decimal point drawn as a square, and FARE over it */
  function makeMeter(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 96);
    x.fillStyle = '#0a0a0c'; x.fillRect(0, 0, 256, 96);
    x.strokeStyle = '#2a1614'; x.lineWidth = 3; x.strokeRect(2, 2, 252, 92);
    x.fillStyle = 'rgba(255,72,52,0.78)'; x.font = 'bold 17px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'top'; x.fillText('FARE', 14, 9);
    x.fillStyle = '#ff3a2a'; x.font = 'bold 54px "Courier New", monospace'; x.textBaseline = 'alphabetic';
    x.textAlign = 'left'; x.fillText('$', 12, 84);
    x.textAlign = 'right'; x.fillText('18', 150, 84); x.fillText('60', 244, 84);
    x.fillRect(158, 74, 10, 10);                         // the decimal point, square and bold
    return done(THREE, c, false);
  }
  /* a jasmine garland's string (phuang malai): white buds, a red rose at the knot, ribbons */
  function makeGarland(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 256), r = rng(4819);
    x.clearRect(0, 0, 64, 256);
    for (let y = 8; y < 150; y += 7) for (let k = 0; k < 3; k++) { x.fillStyle = `rgb(${236 + r() * 18 | 0},${236 + r() * 16 | 0},${214 + r() * 20 | 0})`; x.beginPath(); x.ellipse(24 + k * 8 + (r() - 0.5) * 3, y + r() * 3, 3.6, 4.4, 0, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#b0141c'; x.beginPath(); x.arc(32, 162, 13, 0, Math.PI * 2); x.fill(); x.fillStyle = '#e8b030'; x.beginPath(); x.arc(32, 162, 5, 0, Math.PI * 2); x.fill();
    for (const [x0, col] of [[24, '#e83a8a'], [36, '#f0c040']]) { x.fillStyle = col; x.fillRect(x0, 176, 5, 76); }
    return done(THREE, c, false);
  }
  /* a Thai number plate: black on white, the number over the province (generic numbers) */
  function makePlate(THREE, cnv, num, prov) {
    const [c, x] = sized(cnv, 256, 84);
    x.fillStyle = '#f6f6f2'; x.fillRect(0, 0, 256, 84); x.strokeStyle = '#1a1a1a'; x.lineWidth = 4; x.strokeRect(3, 3, 250, 78);
    x.fillStyle = '#141414'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 40px ${THAI_FONT}`; x.fillText(num, 128, 32); x.font = `22px ${THAI_FONT}`; x.fillText(prov, 128, 66);
    return done(THREE, c, false);
  }

  /* ====================================================== THE FILMS (CP9 · §4.0, §4.7, §4.8)
     Each film holds only its cues and its fades; one track hands its clock to the stage (films.frame), which draws every
     picture from it — so a seek, a skip and a slow phone land on the same frame (v19.5's law). A line is cued after the one
     before has ended (their SECS are estimates until CP11 records them; CP12 re-times by the takes); every stretch between
     lines is held by a sound with a reason (v21.30). The coda's cues are written out in each ending, because the engine
     warms what a scene's own source cues. */
  function introFilm(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage, phone } = api;
    const O = OPEN;
    c.keepFade = true;                         // it ends on black: the chapter card comes up over it (v14.1's law)
    /* (v24.21) AND SAYS SO: the engine's cineEnd sets the black to `endFade` on the film's last frame before it looks at
       keepFade — left at its 0, the black went off the instant the film ended and the yard showed through, already snapped
       to where play begins, until the card's 0.9 s fade covered it (Chad: "the intro cutscene when transition to the
       chapter title is not smooth and very abrupt and glitchy"). Every other film that hands to a card says both */
    c.endFade = 1;
    step(0, () => stage.films.begin('open', c, api));
    tr(0, O.end, (k, t) => stage.films.frame('open', t, api), rawK);
    /* O1 · THE SHUTTER: black, then the morning coming in under the shutter */
    fade(0, 1.2, 1, 1); fade(1.2, 2.8, 1, 0);
    sfx(0.2, 'w4mallair', 0.5);                // the mall's air, a far broom
    sfx(0.3, 'w4mallpeople', 0.7);             // (v24.37) and the mall open: people passing on the terrazzo, talk at a counter
    sfxFade(O.o5 - 0.45, O.o5 + 0.05, 'w4mallpeople');   // gone with the shop at the cut to the rice country
    sfx(0.9, 'w4shutter', 0.9);                // the roller shutter hauled up from outside the frame
    sfx(2.5, 'q1pro1', 1);                     // "Not long after, my interest in amulets became more than curiosity..."  (→ ~9.7)
    sfx(6.25, 'w4switch', 0.6);                // the lights
    sfx(6.4, 'w4ledhum', 0.35);
    sfx(0.4, 'w4open', 0.8);                   // the opening's own music, under the whole film
    /* O2 · THE SHOP */
    sfx(10.3, 'q1pro2', 1);                    // "Eventually I opened an amulet shop of my own..."  (→ ~19.1)
    sfx(8.4, 'w4carton', 0.4);                 // a carton's flap settling as he comes in (v24.22: the stock still being unpacked)
    /* O3 · THE LAPTOP (v24.22: his sales typed in — Chad, "It should be on laptop") */
    sfx(O.o3 + 0.55, 'w4keys', 0.55);          // the keys: Wednesday's one sale
    sfx(20.4, 'q1pro3', 1);                    // "Business was slow. I wanted guidance about the fortune... and the future of my shop."  (→ ~27.5)
    /* O4 · THE MESSAGE */
    sfx(O.buzz, 'w4buzz', 0.7); sfx(O.buzz + 0.9, 'w4buzz', 0.6);
    sfx(30.2, 'q1pro4', 1);                    // "A dealer I bought from said he knew a very strong master in Thailand."  (→ ~36.0)
    /* his reply typed — as the bar fills (2.2–3.2 s: the phone's 'me' message is typed over its `typing` before it is
       sent) and stopped as it sends (v24.5, L3-7: begun 0.4 s into the typing, its 2.2 s ran on 1.6 s past "Who is he?") */
    sfx(O.o4b + 2.2, 'w4type', 0.45);
    sfxFade(O.o4b + 3.05, O.o4b + 3.25, 'w4type');
    const Wd = DATA.words;                     // (the chat's words are the sheet's)
    phone(O.o4b, O.o5, { name: Wd.phonePong, sub: Wd.phonePongSub, ava: { text: String(Wd.phonePong || 'P').charAt(0), color: '#2f7a5a' }, typingWord: Wd.phoneTyping,
      msgs: [{ at: 1.0, who: 'them', typing: 0.8, text: Wd.chat1 },
             { at: 3.2, who: 'me', typing: 1.0, text: Wd.chat2 },
             { at: 4.8, who: 'them', typing: 0.8, text: Wd.chat3 }] });
    /* O5 · THE RICE COUNTRY: a hard cut; the picture breathes; the wind */
    sfx(O.o5, 'w4wind', 0.6);
    sfx(O.o5b, 'w4drivepass', 0.55);           // the pickup going by the lens, the palms
    /* O6 · THE PICKUP */
    sfx(O.o6, 'w4diesel', 0.5);                // the diesel, from inside
    sfx(O.o6 + 9.2, 'w4diesel', 0.5);          // and on under the first's tail to the stop (CP13: the cab drove six seconds with no engine)
    sfxFade(O.stop - 0.5, O.stop + 0.1, 'w4diesel');
    sfx(O.o6 + 0.6, 'w4radio', 0.22);          // the radio low (luk thung)
    /* (v24.24, L2-1 and Chad: "the music still cuts off too abruptly when going from the intro cutscene to the title" — the
       radio's song played on alone under the black, the loudest thing left, and the film's end cut it in 0.3 s: it goes
       off with the ignition) */
    /* (v29.1, R113: "From the outside the creepy music should already start") it goes down as the pickup turns off the
       road onto the samnak's lane, with the gravel: no Thai music from where the samnak is first seen. It had gone off with
       the ignition, at the stop (v24.24) */
    sfxFade(O.o7 + 1.0, O.o7 + 3.6, 'w4radio');
    sfx(51.6, 'pg1car', 1);                    // "This Ajahn very strong one, brother. Business, family, everything... you will see!"  (→ ~57.6)
    sfx(O.o6 + 1.1, 'w4drops', 0.4);           // the first fat drops on the windscreen
    sfx(58.2, 'q1pro5', 1);                    // "A Thai master... I did not know very well."  (→ ~62.8)
    /* O7 · THE TURN */
    sfx(O.o7 + 1.0, 'w4gravel', 0.55);         // off the road onto the red earth
    sfx(66.0, 'w4thunder', 0.8);
    sfx(O.stop - 0.3, 'w4engoff', 0.16);       // the engine dying, from the idle's own level (CP13: at 0.5 it came back 10 dB louder to die)
    sfx(68.6, 'pg1here', 1);                   // "Here, here! This is Ajahn's samnak."  (→ ~71.6)
    fade(O.black, O.end, 0, 1);
    /* (v24.21) the opening's music (75 s, from 0.4) goes down WITH the picture — at the film's end the engine stops every
       cue but speech in 0.3 s, which cut it off at full under the black, the abrupt half of the hand-over */
    /* (v24.24: over four seconds from the engine's stop, not the last 1.85 — and the thunder's tail and the engine's dying,
       still sounding at the film's last frame, go down with the picture too, so nothing is left for the end to cut) */
    /* (v29.1, R113) the score's khaen goes down on the samnak's lane (63.4 to 66.4), as the dark music the yard keeps in
       play comes up under it: `w4arrive`, ten seconds of the yard's own take (masters/v29.1/make.sh), its swell on the
       thunder at 66.0, its tail under "Here, here! This is Ajahn's samnak.", down with the picture. Until then the score
       ran on to the black (v24.21, faded from the stop) */
    sfxFade(O.o7 + 2.0, O.o7 + 5.0, 'w4open');
    sfx(63.0, 'w4arrive', 0.7);
    sfxFade(O.black - 0.6, O.end - 0.05, 'w4arrive');
    sfxFade(O.black - 0.6, O.end - 0.05, 'w4thunder');
    sfxFade(O.black - 0.6, O.end - 0.05, 'w4engoff');
    step(O.end, () => stage.films.end());
  }

  /* THE STORM, WATCHED (v24.12, kit.film from play): the stage draws it (films 'storm'); here only its thunder, one clap a
     flash over the rain and the drone the stage keeps — a far roll on the first, cracks after, the loudest on the fifth */
  function stormFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, rawK, stage } = api;
    const S = STORM;
    step(0, () => stage.films.begin('storm', c, api));
    tr(0, S.end, (k, t) => stage.films.frame('storm', t, api), rawK);
    /* (v24.34) its music: strings rising under the five flashes, thinned as his eyes come back to the master (the storm's
       drone takes over in play) */
    sfx(0.2, 'w4stormmus', 0.85);
    sfxFade(S.back, S.end - 0.05, 'w4stormmus');
    sfx(S.f1 + 0.15, 'w4thunder', 0.75);       // flash 1: the room, a long roll
    sfx(S.f2 + 0.1, 'w4crack', 0.7);           // flash 2: the cup
    sfx(S.f3 + 0.1, 'w4crack', 0.8);           // flash 3: the cloth, the clock
    sfx(S.f4 + 0.1, 'w4crack', 0.9);           // flash 4: her
    sfx(S.f5 + 0.05, 'w4crack', 1);            // flash 5: the loudest, and nothing
    sfx(S.f5 + 0.6, 'w4thunder', 0.9);         // and its roll on under the dark
    step(S.end, () => stage.films.end());
  }

  /* the ending's own frame and its end: the stage draws it; the card lies over the coda's last black */
  function endingScene(c, api, k, cues) {
    const { tr, step, rawK, stage } = api;
    const T = END[k], total = T.coda + CODA.end;
    step(0, () => stage.films.begin(k, c, api));
    tr(0, total, (kk, t) => stage.films.frame(k, t, api), rawK);
    cues(T);
    step(total, () => stage.films.end());
    c.endFade = 1;
    c.keep.view = true;
  }

  /* A · STILL (good): he observes, and decides nothing */
  function scStill(c, s, api) {
    const { sfxFade, fade } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'A', (T) => {
      sfx(0.4, 'w4drips', 0.5);                              // the eaves dripping after the storm (the room's only sound)
      sfx(0.8, 'w4breath', 0.35);                            // his breath, slowed
      sfx(T.pao + 2.1, 'w4pao', 0.6); sfx(T.pao + 2.9, 'w4pao', 0.6); sfx(T.pao + 3.7, 'w4pao', 0.6);   // three breaths onto his crown
      sfx(10.2, 'w4drips', 0.45);                            // the eaves still dripping, under the blessing's wait (CP13: 2.8 s of silence)
      sfx(T.bless + 0.3, 'fm1blessA', 1);                    // "May your trade go well..."  (→ ~16.4)
      /* Pong's word for the piece he took (all three written out, so the engine warms each) */
      const it = api.stage && api.stage.play ? api.stage.play.state.item : '';
      if (it === 'nangkwak') sfx(T.bless + 3.5, 'pg1Ank', 1);         // "...And the Phra Ngan, ah — keep him low, away from your Buddha." (v29.1, R112: the piece is a Phra Ngan; 7.08 s, ends T.bless + 10.6, the frogs from + 9.5 hold the wait to the master's)
      else if (it === 'phayant') sfx(T.bless + 3.5, 'pg1Apy', 1);     // "...The pha yant — facing your door, under the Buddha."
      else sfx(T.bless + 3.5, 'pg1Atk', 1);                           // "...Wear the takrut every day, on its cord."
      sfx(T.bless + 12.55, 'fm1Abye', 1);                    // "Go well, come back well."  (→ ~27.9) (v24.5, L3 P1: 0.15 s after the pha yant's line — a frame late on a slow phone and they touched)
      sfx(T.bless + 9.5, 'w4frogs', 0.35);                   // the frogs starting outside now the rain has stopped (they hold the
                                                             // breath between Pong's last word and the master's, whichever piece)
      sfx(T.book + 0.6, 'w4page', 0.5);                      // the book opened on his knee
      sfx(T.book - 0.2, 'w4frogs', 0.3);                     // and the frogs go on outside (CP13: 3.4 s of silence after his line)
      sfx(T.book + 1.0, 'q1A1', 1);                          // "I don't know what I saw."  (→ ~37.8)
      sfx(T.book + 1.0, 'w4pen', 0.4);
      sfx(T.book + 2.7, 'w4pen', 0.4);                       // (v24.5, L3-6: the pen writes on to 38.9 — the scratch is 1.77 s, so a second)
      fade(T.out - 0.6, T.out, 0, 1); fade(T.out, T.out + 0.8, 1, 0);
      sfx(T.out + 0.2, 'w4after', 0.6);                      // the washed yard: drips, frogs, a far motorbike
      sfx(T.out + 0.5, 'w4sandon', 0.55);                    // his sandals, on again at the step
      sfx(T.out + 1.8, 'pn1guava', 1);                       // "Take some guavas with you... from our tree."  (→ ~48.8)
      sfx(T.out + 9.4, 'q1A2', 1);                           // "Khop khun krap."  (→ ~51.0)
      sfx(T.walk + 0.4, 'pg1A1', 1);                         // "See? I tell you. Very good one. My cousin never lie."  (→ ~56.7)
      sfx(T.walk + 0.6, 'w4steps', 0.35);
      sfx(T.cab - 0.3, 'w4door', 0.5);                       // the pickup's door
      sfx(T.cab + 0.2, 'w4diesel', 0.45);
      sfx(T.cab + 0.6, 'pg1A2', 1);                          // "Strong, right?"  (→ ~58.8)
      sfx(T.cab + 2.4, 'q1A3', 1);                           // "...Maybe."  (→ ~60.7)
      sfx(T.cab + 0.1, 'w4endA', 0.58);                      // (v29.1, R115) a lone viola, dark: the khaen let go; 0.58 plays it where the khaen played (-21.4 LUFS)
      /* (v24.34) and the music before it: from the blessing to the cab (the khaen and low strings; it thins as he climbs in,
         and the khaen alone takes over) */
      sfx(4.5, 'w4endA0', 0.78);                             // (v29.1, R115) dark strings, a false calm (-22.6 LUFS, where the khaen's lead-in was)
      sfxFade(T.cab - 0.5, T.cab + 1.5, 'w4endA0');
      sfx(T.wide + 0.4, 'q1A4', 1);                          // "I didn't know what I'd seen in that room. So I let it stay unknown."  (→ ~69.4)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endA');
      /* THE CODA (the same in every ending; the last image is the ending's own) */
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);                      // a Singapore taxi in the rain: the wipers, the indicator
      sfx(T.coda + 0.8, 'tx1where', 1);                      // "Where to, boss?"  (→ ~2.4)
      sfx(T.coda + 2.6, 'q1K1', 1);                          // "It's... the shop's at... sorry, uncle. Give me a second."  (→ 8.85)
      sfx(T.coda + 9.2, 'q1K2', 1);                          // "When I got back to Singapore..."  (→ ~12.5)
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);         // the shutter again, in grey light
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);                         // "...I stopped feeling like myself."  (→ ~16.3)
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);             // his free hand patting his pocket for the keys in the other
      /* (v24.34) the coda's own music, under the taxi and the shop at dawn — a night piano, thinning into the chord */
      sfx(T.coda + 0.2, 'w4codamus', 0.8);
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);                  // the coda's chord
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
    });
  }

  /* B · THE QUESTION (bad): he asks, and is seen */
  function scQuestion(c, s, api) {
    const { sfxFade, fade } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'B', (T) => {
      sfx(0.3, 'w4drips', 0.5);
      sfx(10.0, 'w4drips', 0.45);                            // the eaves, on into the master's long look (CP13: 1.8 s of silence)
      sfx(0.6, 'q1B1', 1);                                   // "Pong... ask him who's standing behind him."  (→ ~4.4)
      sfx(T.ask + 0.1, 'pg1B1', 1);                          // "Behind? ...Okay. I ask."  (→ ~7.9)
      sfx(T.ask + 4.25, 'pg1B2', 1);                         // (Pong asks the master, in Thai)  (→ ~13.5) (v24.5, L3 P1: 0.17 s after his own line)
      sfx(T.look + 0.6, 'w4frogs', 0.35);
      sfx(T.look + 1.2, 'w4endB', 0.88);                     // (v29.1, R115) the questioning motif, dark: low harp and muted piano over strings, the phin let go (-20.5 LUFS)
      /* (v24.34) and before it, under his question and Pong's: a low phin over a hush, settling as the master looks */
      sfx(0.6, 'w4endB0', 0.42);                             // (v29.1, R115) a muted piano note over a dissonant drone (-21.3 LUFS)
      sfxFade(T.look + 0.6, T.look + 2.2, 'w4endB0');
      sfx(T.look + 5.2, 'fm1B1', 1);                         // "That one has been in this house longer than me..."  (→ ~25.4)
      sfx(T.pong + 0.2, 'pg1B3', 1);                         // "He say... that one stay in this house longer than him..."  (→ ~34.1)
      sfx(T.who + 0.2, 'fm1B2', 1);                          // "Who taught him?"  (→ ~36.0)
      sfx(T.who + 2.3, 'pg1B4', 1);                          // "He ask... who teach you?"  (→ ~38.4) (v24.5, L3 P1: 0.11 s after the master's)
      sfx(T.who + 5.9, 'q1B2', 1);                           // "...Nobody."  (→ ~41.6)
      sfx(T.come + 0.2, 'fm1B3', 1);                         // "If he wants to learn, come back. I can teach him."  (→ ~45.7)
      sfx(T.come + 4.0, 'pg1B5', 1);                         // "He say you should come back..."  (→ ~52.0)
      sfx(T.come + 10.6, 'q1B3', 1);                         // "Thank you, Ajahn. Maybe another time."  (→ ~55.6)
      fade(T.door - 0.6, T.door, 0, 1); fade(T.door, T.door + 0.8, 1, 0);
      sfx(T.door + 0.2, 'w4after', 0.6);
      sfx(T.door + 0.4, 'w4sandon', 0.55);
      sfx(T.door + 1.2, 'pn1bye', 1);                        // (v24.32, no card) "Get home safely... go home safe, na kha. Bye bye!"  (→ ~62.0)
      sfx(T.door + 6.6, 'w4steps', 0.35);                    // down the steps, across the yard
      sfx(T.cab - 0.3, 'w4door', 0.5);
      sfx(T.cab + 0.2, 'w4diesel', 0.45);
      sfx(T.cab + 0.4, 'pg1B6', 1);                          // "Brother! You can SEE? Why you never tell me!"  (→ ~67.9)
      sfx(T.cab + 5.2, 'pg1B7', 1);                          // "Next time you bring me, okay? I also want to know my future!"  (→ ~73.7)
      sfx(T.wide + 0.6, 'q1B4', 1);                          // "I'd asked to understand... and shown a man I didn't know what I could see."  (→ ~82.3)
      sfxFade(T.coda - 1.0, T.coda + 0.3, 'w4after');        // (CP13: it ran 2.3 s into the Singapore taxi)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endB');
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);
      sfx(T.coda + 0.8, 'tx1where', 1);
      sfx(T.coda + 2.6, 'q1K1', 1);
      sfx(T.coda + 9.2, 'q1K2', 1);
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);
      sfx(T.coda + CODA.k3 + 0.6, 'w4buzz', 0.7);            // his phone lights: the Ajahn
      sfx(T.coda + 0.2, 'w4codamus', 0.8);                   // (v24.34) the coda's own music, as in A
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
    });
  }

  /* C · CERTAIN (worst): fear decides first */
  function scCertain(c, s, api) {
    const { sfxFade, fade, phone } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'C', (T) => {
      sfx(0.0, 'w4heart', 0.75);                             // his heart taking over
      sfx(0.4, 'q1C0', 1);                                   // "The jar... the shadow... her. It's all him."  (v24.39 → 6.65: "the shadow" 1.64, on the shadow; "her" 3.94, on her; "It's all him" 5.52, on him)
      sfx(0.2, 'w4endC', 0.6);                               // the tight pulse
      sfx(T.said, 'q1C1', 1);                                // "He's doing something to me."  (→ 9.17)
      sfx(T.up + 0.2, 'w4rise', 0.6);                        // up too fast
      sfx(T.up + 0.8, 'w4cup', 0.7);                         // the cup goes over
      sfx(T.calm + 0.2, 'fm1C1', 1);                         // "Oh... it's all right, it's all right."  (→ ~15.5)
      sfx(T.calm + 3.9, 'fm1C2', 1);                         // "It's still slippery outside. Go carefully."  (→ ~18.4)
      sfx(T.pong + 0.2, 'pg1C1', 1);                         // "He say... go carefully. Outside still slippery."  (→ ~23.2)
      sfx(T.out - 1.2, 'w4sandals', 0.6);                    // his feet into his shoes, wrong
      fade(T.out - 0.4, T.out, 0, 1); fade(T.out, T.out + 0.5, 1, 0);
      sfx(T.out + 0.1, 'w4rainl', 0.55);                     // the last of the rain
      sfx(T.out + 0.4, 'w4sandon', 0.55);
      sfx(T.out + 1.0, 'w4dog', 0.6);                        // the dog barks
      sfx(T.out + 3.4, 'pn1C1', 1);                          // "Wait, wait, an umbrella! ... Rain coming again, ka!"  (→ ~28.8)
      sfx(T.out + 0.6, 'w4steps', 0.45);
      sfx(T.car - 0.2, 'w4door', 0.6);
      sfx(T.car + 0.65, 'pg1C2', 1);                         // "Brother, what happen? He is a good man!"  (→ ~36.3) (v24.5, L3 P1: 0.17 s after Pa Noi's)
      sfx(T.car + 4.6, 'q1C2', 1);                           // "Just drive."  (→ ~38.2)
      sfx(T.road, 'w4diesel', 0.45);
      sfx(T.road + 0.4, 'w4drops', 0.4);
      sfx(T.road + 5.6, 'q1C3', 1);                          // "I was certain before I knew anything. And the certainty came home with me."  (→ ~50.0)
      sfxFade(T.coda - 1.0, T.coda + 0.3, 'w4rainl');        // (CP13: it ran a second into the Singapore taxi)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endC');
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);
      sfx(T.coda + 0.8, 'tx1where', 1);
      sfx(T.coda + 2.6, 'q1K1', 1);
      sfx(T.coda + 9.2, 'q1K2', 1);
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);
      sfx(T.coda + 0.2, 'w4codamus', 0.8);                   // (v24.34) the coda's own music, as in A
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
      void phone;
    });
  }

  /* D · ENOUGH (best): he knows when to go */
  function scEnough(c, s, api) {
    const { sfxFade, fade } = api; const sfx = subbedSfx(api);   // (v24.24: his lines subtitled)
    endingScene(c, api, 'D', (T) => {
      /* the chant he began, let FINISH (v24.5, L3-1: the whole take was cued from its top and faded in the middle of its
         second phrase, under the bell that says it has ended — fm1chant2D is the take's own end, ringing out before the
         bell; whispered since v24.24, wordless since v24.25, 6.31 s — masters/v24.24/make.sh) */
      sfx(0.0, 'fm1chant2D', 0.45);
      sfx(0.3, 'w4drips', 0.45); sfx(10.2, 'w4drips', 0.45);  // the eaves after the storm (CP13: D's room had none — two silences)
      sfx(19.6, 'w4frogs', 0.3);                             // the frogs starting outside as he wais
      sfx(T.ask - 0.2, 'w4bell', 0.4);                       // a small bell: the chant's end
      sfx(T.ask + 0.4, 'q1D1', 1);                           // "Pong... please tell him thank you. This is enough for me today."  (→ ~13.4)
      sfx(T.ask + 6.8, 'pg1D1', 1);                          // (Pong, to the master, in Thai)  (→ ~18.7)
      sfx(T.nod + 0.2, 'fm1D1', 1);                          // "Of course, of course; no matter, as you like."  (→ ~21.8)
      fade(T.out - 0.6, T.out, 0, 1); fade(T.out, T.out + 0.8, 1, 0);
      sfx(T.out + 0.2, 'w4after', 0.6);
      sfx(T.out + 0.5, 'w4sandon', 0.55);
      sfx(T.out + 1.0, 'pg1D2', 1);                          // "Finish already? He haven't even done the full one!"  (→ ~29.1)
      sfx(T.out + 5.6, 'q1D2', 1);                           // "It's okay. Let's sit for a bit. The road's still flooded."  (→ ~34.7)
      sfx(T.out + 0.8, 'w4steps', 0.35);
      sfx(T.shelter + 0.4, 'w4frogs', 0.45);                 // the frogs beginning across the wet paddy
      sfx(T.shelter + 1.6, 'pg1D3', 1);                      // "You know... I also never actually ask who is his teacher."  (→ ~43.0)
      sfx(T.shelter + 7.6, 'q1D3', 1);                       // "Next time... we ask first."  (→ ~46.7)
      sfx(T.shelter + 11.2, 'w4page', 0.5);
      sfx(T.shelter + 11.6, 'q1D4', 1);                      // "Some things I don't need to understand today."  (→ ~51.1)
      sfx(T.shelter + 11.6, 'w4pen', 0.4);
      sfx(T.shelter + 13.2, 'w4pen', 0.4);                   // (v24.5, L3-6: and here, writing on to 50.9)
      sfx(T.shelter + 10.0, 'w4endD', 0.62);                 // (v29.1, R115) a solo viola, grave and calm: the phin let go (-19.1 LUFS)
      /* (v24.34) and the music before it: from his "This is enough for me today", after the bell, through the yard and the
         shelter — warm and unhurried, thinning as the phin comes in */
      sfx(T.ask + 0.6, 'w4endD0', 0.5);                      // (v29.1, R115) low strings, calm and grave (-22.2 LUFS, where the Thai folk was)
      sfxFade(T.shelter + 9.5, T.shelter + 11.0, 'w4endD0');
      sfx(T.dusk + 0.6, 'q1D5', 1);                          // "I didn't need to understand it to know it was time to go."  (→ ~58.1)
      sfxFade(T.coda - 1.2, T.coda + 0.2, 'w4endD');
      fade(T.coda - 0.5, T.coda, 0, 1); fade(T.coda, T.coda + 0.8, 1, 0);
      sfx(T.coda + 0.1, 'w4taxi', 0.6);
      sfx(T.coda + 0.8, 'tx1where', 1);
      sfx(T.coda + 2.6, 'q1K1', 1);
      sfx(T.coda + 9.2, 'q1K2', 1);
      fade(T.coda + CODA.k2 - 0.3, T.coda + CODA.k2, 0, 1); fade(T.coda + CODA.k2, T.coda + CODA.k2 + 0.6, 1, 0);
      sfx(T.coda + CODA.k2 + 0.3, 'w4shutter', 0.7);
      sfx(T.coda + CODA.k2 + 0.1, 'w4mallpeople', 0.6);      // (v24.37) the mall open round it as he opens again
      sfxFade(T.coda + CODA.black - 0.2, T.coda + CODA.end, 'w4mallpeople');
      sfxFade(T.coda + CODA.k2 - 0.5, T.coda + CODA.k2 + 0.1, 'w4taxi');   // the taxi gone with its picture (CP13: it ran on under the shop)
      sfx(T.coda + 13.4, 'q1K3', 1);
      sfx(T.coda + CODA.k2 + 4.4, 'w4pat', 0.5);
      sfx(T.coda + 0.2, 'w4codamus', 0.8);                   // (v24.34) the coda's own music, as in A
      sfxFade(T.coda + CODA.k3 - 0.2, T.coda + CODA.k3 + 1.2, 'w4codamus');
      sfx(T.coda + CODA.k3, 'w4coda', 0.7);
      fade(T.coda + CODA.black, T.coda + CODA.end, 0, 1);
    });
  }

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c1 = Object.assign(DATA, {
    build,
    scenes: [scStill, scQuestion, scCertain, scEnough],
    intro: introFilm,
    films: { storm: stormFilm }                  // (v24.12: the storm, watched — kit.film from play)
  });
})();
