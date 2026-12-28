/* Episode 2 · Chapter 5 · "The Last Question"
   ---------------------------------------------------------------------------
   THE CHAPTER THAT CLOSES CASE FILE 2. Months after the outfield, days from
   ORD, at his infantry camp on the mainland — a different camp, a different
   unit, and no night in it anywhere. He is on clearance: hand the rifle back
   to the armskote, the torch back to the stores, sign the form at the company
   office. Every item the episode taught him to reach for when he was
   frightened, handed across a counter to a bored storeman. That is episode
   1's burning of the note, in uniform. (The beads from when he was twelve
   stay in the bag, and nothing in the chapter mentions it.)

   And then, across the apron, the Tekong encik — the man who shrugged at him
   in the cookhouse in chapter 2. He takes the chance to speak to him, and
   halfway through the small talk the encik brings the Hawk Company bunk up
   himself: "You remember the question you asked me?"

   THE ENCIK IS THE PILE, so the decision is the engine's own and this chapter
   costs no new seam. The four options are Chad's, verbatim, and the encik
   answers ALL FOUR in full — four different answers, not one speech four
   times: a story, a confirmation, a correction, a reason.

   ONE DELIBERATE ABSENCE: `e2dread`, the bed that has run under every frame
   of episode 2 since v10.4, is not declared here. The release, heard.

   Built against the same contract as chapters 1–5, the fixture and e2c1–c4:
   build(ctx) -> stage, scenes[i](c, s, api), intro(c, s, api).
   The plan is docs/V14.0-E2C5-PLAN.md.

   ENGINE SEAMS TOUCHED: none.                                              */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    /* v14.15: the items this chapter can hand out (kit.give), so the engine prepares
       their models behind the entry curtain rather than in play. chaptertest checks it. */
    items: ['torch'],
    id: 5,
    episode: 2,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Last Question',
    cardLabel: 'Chapter 5',
    cardTitle: 'The Last Question',
    brief: 'Days from ORD, at your infantry camp. Clear your kit — the armskote, the stores, the company office — and then walk over to the man across the apron you have not seen since Tekong.',
    prompt: 'He has brought the three o\'clock shower up himself, and he is waiting for an answer.',
    choices: [
      { k: 'A', text: '"Who was it, encik? What was his story?"',
        d: { sanity: 15, awareness: 21, wisdom: 24 }, verdict: 'good',
        say: 'I asked who he was. Encik told me, and then told me to leave it there.',
        teach: 'A story can be received as a teaching or collected as a lead. Take the lesson; leave the rest where it is.' },
      { k: 'B', text: '"I don\'t think about it anymore, encik."',
        d: { sanity: 21, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I had already let it go. He only confirmed I was right to.',
        teach: 'Attention is the connection. Stop giving a thing yours, and it stops giving you its.' },
      { k: 'C', text: '"I think I was just too stressed."',
        d: { sanity: -18, awareness: -12, wisdom: -30 }, verdict: 'worst', critical: true,
        say: 'I called it stress. He wouldn\'t let me.',
        teach: 'An ordinary explanation you do not believe is not scepticism. It is a lid.' },
      { k: 'D', text: '"Why didn\'t you tell me then, encik?"',
        d: { sanity: -6, awareness: 12, wisdom: -18 }, verdict: 'bad',
        say: 'I wanted a reason I was owed. He gave me one. It didn\'t help.',
        teach: 'Somebody else\'s account is not your experience, and being owed one is not the same as needing one.' }
    ],
    core: 'The departed stay where their attachments are. So do the living. He was held by a shower in a bunk; you were held by a question — and what let you go was that you stopped holding on.',

    /* units metres, y up. THE APRON runs along x, x −14…14. The COMPANY LINE
       stands along −z (its face at z −8.0); the STORES BLOCK along +z (its
       face at z 7.5) with the armskote, the stores and the company office
       counters in it. The encik stands out on the tarmac in front of the
       stores, where the film's last shot finds him. */
    spawn:     { x: -10.0, y: 1.62, z: 0.6, rot: -Math.PI / 2 },   // out of his own block, facing down the apron
    shrine:    { x: 7.0, z: 4.2 },                                 // the engine's anchor: where the encik stands
    ghostHome: { x: 7.0, z: 4.2 },                                 // unused (ghost: null)
    bounds:    { minX: -13.2, maxX: 13.2, minZ: -7.2, maxZ: 6.2 },

    /* the eleventh leak (v4.3): NO HAUNTING. There is nothing in this chapter
       to be afraid of, and nothing follows him round it. */
    ghost: null,

    /* A LATE AFTERNOON — the brightest, most ordinary light in the episode,
       and the first chapter of either episode with no darkness in it at all.
       The sun is low and off the −x end, so the blocks throw their length
       across the apron and the whole place reads as knocking-off time. */
    daylight: {
      stops: [[0.00, '#f6dcb4'], [0.12, '#e8caa0'], [0.34, '#c3bdaa'],
              [0.64, '#83a3c0'], [1.00, '#4d80b5']],
      bg: 0xcac2ac,
      fog: [0xd9cdb6, 0.0060],
      /* v14.1: MEASURED AGAINST ITS OWN PREMISE. The chapter says "the
         brightest, most ordinary light in the episode" and it photographed
         as dusk, for two reasons that compound. The key sat at (-18, 8, 5) —
         23 degrees of elevation, so the tarmac took cos(67) = 0.39 of an
         already-low 1.05, about a third of what chapter 3's ten-in-the-
         morning puts on its car park. And it came from +z, the STORES side,
         so the walkway roof at y 4.30 shaded every counter, the recesses and
         the encik, which is the half of the apron the chapter is played in.
         It comes over the company line now, at a low warm 24 degrees, so it
         lights the stores block's face and throws the long shadows the
         chapter was written for; hemi and fill lift the rest. */
      hemi: [0xffe6c4, 0x8a7f66, 1.25],
      key: [0xffd6a0, 1.55, -20, 11, -14],
      fill: [0xc9d6e6, 0.42],
      stars: 0, moon: 0,
      sun: 0.85, clouds: 0.35,
      vmHemi: [0xfff0dc, 0x9a8f78, 0.95],
      vmKey: [0xffe2b4, 0.80]
    },

    assets: ['encik2', 'admintee', 'botak', 'kamaz', 'tree1', 'tree2', 'tree3', 'tree4'],

    /* ONE BED, and it is e2c1's `campamb` rather than a new one. Both takes of
       the sound generated for this chapter came back with 73 % and 81 % of
       their energy under 120 Hz — rumble a phone speaker cannot play, which
       is the measure that disqualified exactly this at v9.2. `campamb` passed
       it and is the same camp. build.py COMPUTES the pack split, so a second
       chapter cueing a sound is the whole declaration: it moves into the
       SHARED pack, with no duplicate bytes.

       AND NO `e2dread`. It has been under every frame of this episode since
       v10.4. Its absence is the chapter.

       v14.5, Chad: "no music?" — and he was right that silence under a
       whole chapter reads as missing, not as meant. `e5march` is the
       episode's OWN opening march (the v10.4 master that plays under the
       ferry, the jetty and the square in chapter 1's film) cut into a
       seamless 32 s loop, beat-matched at the splice (masters/v14.5/). It
       is the episode's first music played again on its last afternoon,
       which is the bookend the chapter is. Chosen by what a PHONE can play:
       `e2day` puts 65 % of its energy under 120 Hz (the v10.4 lesson), the
       march 0.8 %. `e5theme` stays the endings' own. The level is not a
       constant — `mixBeds()` writes it every frame by phase: up while he
       clears his kit, down under the conversation, and out under the four
       endings so `e5theme` comes in over silence, not over a march. */
    musicVol: 0,
    ambience: { beds: [['campamb', 0.30], ['e5march', 0]] },

    words: {
      /* an EMPTY approach word means no floating label on a person (v13.0) */
      approach: '',
      /* v14.2: `act`/`actTouch` are the BOOT HINT along the bottom of the
         screen (`setHint`), not the badge — and they said "E to speak to
         the encik" from the chapter's first frame, while the HUD was
         ordering the player to the armskote and the encik would not answer
         until all three counters were done. e2c4 hit the same thing at
         v12.2 and settled it the same way: the hint stays neutral and the
         BADGE (`interact`) names the thing, because the badge only appears
         on something that is actually live. */
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to speak to the encik',
      interactTouch: 'Tap to speak to the encik',
      actLine: 'Press E to speak to the encik',          // v18.5: Step back's hint (the fallback named chapter 1's pile of notes)
      actLineTouch: 'Tap to speak to the encik',
      objClear: 'Clear your kit · {n}/3',
      objEncik: 'Speak to the encik',
      hotArms: 'Hand in your rifle',
      hotStores: 'Hand in your torch',
      hotOffice: 'Sign your clearance form'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'n5'
  };

  /* the measured length of every line said OUTSIDE a cutscene */
