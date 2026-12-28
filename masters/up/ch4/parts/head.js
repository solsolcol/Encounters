/* Chapter 4 · Back Home
   ---------------------------------------------------------------------------
   The evening after the tentage. He walked around outside until the sun went
   down, because the flat was the one place he did not want to be — and then
   there was nowhere else left to go. A living room at dusk: dining table,
   sofa, a CRT that is off, a 90s house phone, and a corridor with two doors
   deeper into the flat. Ma is working late. The flat is empty. The chapter
   is him at the dining table with three nights laid out in front of him.

   THE AXIS (the escalation contract): ch1 was DISTANCE, ch2 SMALLNESS, ch3
   INVERSION — she would not come into the tent. This is INTRUSION: he walked
   past her to get home, and home is no longer neutral ground. The haunting
   is ON again, gentle interior numbers, her ground the kitchen doorway and
   the corridor mouth — the dark parts of his own flat.

   Chad's direction, verbatim constraints: evening; 'connect the patterns'
   is a FLASHBACK montage; 'ask for help' is a call to Ma on the old house
   phone and she promises the tang-ki will come TOMORROW (chapter 5's
   setup); the interactable is a dining chair — sit down and think; and the
   hell note is NOWHERE in this chapter. The tang-ki finds it in chapter 5.

   Same contract as every chapter: build(ctx) -> stage, intro(c,s,api),
   scenes[i](c,s,api). Source: docs/source/trial-game-chapters.md, episode
   one, chapter four — choices and teachings verbatim, deltas rescaled to
   the game's thirty-scale like chapters 2 and 3 before it.               */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 4,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'Back Home',

    cardLabel: 'Chapter 4',
    cardTitle: 'Back Home<br>It Knows Where I Live',

    brief: 'The evening after the tentage. You stayed out all day, and now the sun is down and there is nowhere left to go but home. Ma is working late. The flat is empty, the lights are on, and none of that helps.',
    prompt: 'You know something is following you. What do you do about it, tonight?',

    choices: [
      {
        k: 'A', text: 'Connect the dots.',
        d: { sanity: 3, awareness: 30, wisdom: 27 },
        verdict: 'good',
        say: 'You review the sequence. A pattern begins to emerge. The events no longer feel random.',
        teach: 'Look for patterns before jumping to conclusions. Context matters.'
      },
      {
        k: 'B', text: 'Ignore it and sleep.',
        d: { sanity: -20, awareness: -6, wisdom: -11 },
        verdict: 'bad',
        say: 'You convince yourself nothing is wrong and try to sleep. You wake later to the same unsettling atmosphere.',
        teach: 'Dismissal is not discernment. Repeated warning signs deserve careful assessment.'
      },
      {
        k: 'C', text: 'Provoke the presence.',
        d: { sanity: -30, awareness: 3, wisdom: -30 },
        verdict: 'worst',
        say: 'The environment reacts violently. Provocation added danger without giving understanding.',
        teach: 'Never provoke what you do not understand merely to prove that it exists.'
      },
      {
        k: 'D', text: 'Ask for help again.',
        d: { sanity: 16, awareness: 16, wisdom: 30 },
        verdict: 'best',
        say: 'You stop trying to handle this alone. Help is coming tomorrow. Tonight, mom\'s voice is enough.',
        teach: 'Knowing when to seek qualified guidance is a form of wisdom.'
      }
    ],
    core: 'A pattern seen clearly is half the answer.<br><i>Yoniso manasikāra — wise attention to how things arise.</i>',

    /* --- the stage ------------------------------------------------------
       The living/dining room is x -3.2..3.2, z -2.6 (the window wall) to
       +2.8 (the corridor wall), ceiling 2.6. The corridor stub runs on
       past +z, and the flashback sets live forty metres off at -x where
       the fog and the dark keep them until scene A raises their lights. */
    spawn:     { x: -1.1, y: 1.62, z: 1.6 },     // just in from the front door
    /* `shrine` is the engine's anchor for HER territory. Here it is the
       dining chair — the place the chapter asks you to sit, which is also
       the middle of her ground: thinking it through means staying inside
       the flat with her. */
    shrine:    { x: 1.3, z: 0.25 },              // the chair he thinks on
    ghostHome: { x: -2.7, z: -1.4 },             // the dark kitchen doorway
    bounds:    { minX: -3.05, maxX: 3.05, minZ: -2.45, maxZ: 3.55 },

    /* v4.91, Chad's call: she is NEVER SEEN in this chapter — not in play,
       not in a scene, and her string leitmotif is never cued. The haunting
       is the flat itself: footsteps in the kitchen, a light that dips, a
       chair dragged in an empty room (the poltergeist timer in build()).
       That is creepier, and it loads chapter 5: whatever followed him home
       does not need to be visible to be HERE. */
    ghost: null,

    /* dusk: amber dying at the horizon, violet over it, the first stars.
       The sun is below the roofline, so the key is a last low ember and
       the room's own lights carry the interior. */
    daylight: {
      stops: [[0.00, '#e08a4e'], [0.16, '#b45f4c'], [0.34, '#7e4a5e'],
              [0.58, '#453360'], [0.80, '#2a2547'], [1.00, '#191c33']],
      bg: 0x2a2547,
      fog: [0x372f4e, 0.010],
      hemi: [0x8a7bb0, 0x3a3226, 0.50],
      key: [0xff9a5e, 0.50, -20, 3, -8],   // the west, going out
      fill: [0x5a6a9c, 0.20],
      stars: 0.35, moon: 0,
      sun: 0, clouds: 0.35,
      vmHemi: [0xc9b8d8, 0x4a4034, 0.60],
      vmKey: [0xffd9a8, 0.55]              // the hands live in lamp light
    },

    /* hdb is the block opposite, out the living room window — the fourth
       chapter to reuse it, which is the point: all of this happens at one
       block. seat is chapter 3's red plastic chair, back for one shot in
       the flashback. hellnote and bed are for the FLASHBACK only — the
       chapter's own present has neither (the note is not seen in this
       chapter; chapter 5's tang-ki finds it), but scene A's memories are
       chapter 1's void deck and chapter 2's bedroom, and since v5.25 they
       are those rooms' real note art and real bed rather than a drawn
       placeholder and five boxes.                                        */
    assets: ['hdb', 'seat', 'altar', 'sofa', 'hellnote', 'bed'],

    /* The room's own sound: an evening, not a night — crickets and traffic
       far down, the clock, the fan. The explore music sits a little lower
       than midnight's; the room is meant to feel almost safe.            */
    musicVol: 0.8,
    ambience: { beds: [['v4room', 0.22], ['clock', 0.10], ['fan', 0.16]],
                atShrine: null },
    words: {
      approach: 'The flat is too quiet tonight...',
      act: 'E at the dining chair',
      actTouch: 'tap the dining chair',
      interact: 'Sit down and think it through',
      interactTouch: 'the dining chair'
    },
    /* v5.30: 'Start from the beginning' is the ACT line — said when the
       decision opens on the chair — not the close line, which fired on
       merely walking up to it (Chad: "that line should only be played
       when interacting with the chair"). */
    lines: { near: 'v4near', act: 'v4sit', nearAt: 3.2 },
    voiceLine: 'v4voice',
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v4'
  };

