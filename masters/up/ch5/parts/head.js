/* Chapter 5 · The Lesson
   ---------------------------------------------------------------------------
   The morning after the phone call. The SAME flat as chapter 4 — its room
   recipe copied here whole, because a chapter owns its world — but in full
   morning sun: Ma is home, the tea is poured, and the tang-ki from the
   tentage is standing in the living room reading the flat like a letter.
   In the opening film he finds what four chapters were built around: the
   hell note, taped under the seat of the dining chair.

   THE AXIS (the escalation contract): ch1 DISTANCE, ch2 SMALLNESS, ch3
   INVERSION, ch4 INTRUSION — and this is RELEASE. The debt is finally
   named, faced and paid; the episode ends with the note burned at the
   home altar and the daylight swelling. She is NEVER SEEN (the v4.91
   law), and `strings` is never cued: the tang-ki shows where she is by
   where HE looks. With him in the room, the flat HOLDS ITS BREATH — no
   poltergeist clock; the stillness after four chapters of wrongness is
   itself the tell.

   Same contract as every chapter: build(ctx) -> stage, intro(c,s,api),
   scenes[i](c,s,api). Source: docs/source/trial-game-chapters.md, episode
   one, chapter five (THE LESSON) — choices and teachings verbatim, deltas
   rescaled by the same ×2.73 as chapters 2-4.                            */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 5,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Lesson',

    cardLabel: 'Chapter 5',
    cardTitle: 'The Lesson<br>What It Was All For',

    brief: 'Morning. Ma is home, the tea is poured, and the tang-ki from the tentage is standing in the living room reading the flat like a letter. On the table: the hell note. It was here all along.',
    prompt: 'The tang-ki has read every room, and the hellnote lies on the table. What do you ask of him?',

    choices: [
      {
        k: 'A', text: 'Seek his guidance.',
        d: { sanity: 16, awareness: 22, wisdom: 30 },
        verdict: 'good',
        say: 'You sit down with him and ask what you should learn from everything that happened. Fear has given way to wisdom.',
        teach: 'Do not assume. Do not provoke. Observe, understand the situation and seek guidance before acting.'
      },
      {
        k: 'B', text: 'Ignore him and trust your fear alone.',
        d: { sanity: -16, awareness: -14, wisdom: -22 },
        verdict: 'bad',
        say: 'Fear begins filling in the missing information before you verify what is actually there.',
        teach: 'Always verify before deciding what something means.'
      },
      {
        k: 'C', text: 'Dismiss everything.',
        d: { sanity: 5, awareness: -19, wisdom: -19 },
        verdict: 'worst',
        say: 'You decide it must have been imagination and refuse to examine further. You lose what it was trying to teach.',
        teach: 'Blind disbelief can be as unhelpful as blind belief. Discernment requires real observation and an open mind.'
      },
      {
        k: 'D', text: 'Ask him to settle the presence.',
        d: { sanity: 19, awareness: 27, wisdom: 30 },
        verdict: 'best',
        say: 'You accept that you do not understand everything yet, and commit to learning without recklessness. The note is returned to the fire. The case becomes your first lesson.',
        teach: 'Wisdom grows when experience is combined with humility, observation and proper guidance.'
      }
    ],
    core: 'Do not dismiss. Do not provoke. Observe, and seek knowledge before acting.<br><i>The first case is closed. The lesson is yours to keep.</i>',

    /* --- the stage ------------------------------------------------------
       The same room as chapter 4: x -3.2..3.2, z -2.6 (the window wall)
       to +2.8 (the corridor wall), ceiling 2.6 — in MORNING sun. */
    spawn:     { x: -1.8, y: 1.62, z: 2.0 },     // in from the front door
    /* `shrine` is the engine's interactable anchor. Here it is THE
       TANG-KI's stand, at the HEAD of the dining table: the chapter's one
       act is to go to him and ask. (0.9,-0.4) was inside the table's own
       footprint — the 1.5 x 0.9 top is centred at (1.3,-0.6) — so he
       stood in the furniture and his robe hid the note from every scene
       camera. The head of the table is his, and it is clear floor.      */
    shrine:    { x: 0.35, z: -0.55 },
    ghostHome: { x: -2.7, z: -1.4 },             // unused: ghost is null
    bounds:    { minX: -3.05, maxX: 3.05, minZ: -2.45, maxZ: 3.55 },

    /* The v4.91 law holds: she is never seen and `strings` never plays.
       With the tang-ki in the room there is no poltergeist clock either —
       the flat HOLDS ITS BREATH, and the stillness is the tell. */
    ghost: null,

    /* Morning: high white-gold sky, the sun well up, thin haze. The room
       needs no lamps — the first daytime interior of the whole game.    */
    daylight: {
      stops: [[0.00, '#f6e7c8'], [0.20, '#dcebf2'], [0.45, '#a8cfe8'],
              [0.75, '#7fb6de'], [1.00, '#6aa8d8']],
      bg: 0xa8cfe8,
      fog: [0xd8e4ea, 0.008],
      hemi: [0xeaf2f8, 0x8a8272, 0.85],
      key: [0xfff2d8, 0.95, 14, 20, -6],   // the morning sun, high east
      fill: [0xbcd4e6, 0.30],
      stars: 0, moon: 0,
      sun: 1, clouds: 0.5,
      vmHemi: [0xf2f6fa, 0x9a9284, 0.85],
      vmKey: [0xfff4dc, 0.7]               // the hands live in daylight
    },

    /* hdb is the block opposite — the fifth chapter at the same block,
       which is the point. seat is the red chair (a hall prop continuity).
       tangki is the tang-ki (+ his clips), mother is Ma, hellnote is the note art
       the engine hands back through setNoteTexture: the found note on the
       table carries the photograph, not the drawn card.                 */
    assets: ['hdb', 'seat', 'tangki', 'tangkianim', 'e1mum', 'e1mumn', 'e1mumhf', 'ch5faces', 'mother', 'motheranim', 'hellnote', 'altar', 'sofa'],
    standby: ['mother', 'motheranim'],            // v35.0 (R356): what the new mother stands in the place of: not fetched ahead, only if she does not come
    noteArt: 'hellnote',

    /* Morning sound: the estate awake, far off. The dread bed is all but
       silent — this chapter is the exhale.                              */
    musicVol: 0.15,
    ambience: { beds: [['v5room', 0.3], ['clock', 0.08]], atShrine: null },
    words: {
      approach: 'He walks the flat like he is reading it...',
      act: 'E — speak to the tang-ki',
      actTouch: 'tap the tang-ki',
      interact: 'Ask him what he saw',
      interactTouch: 'the tang-ki'
    },
    lines: { near: 'v5near', close: 'v5sit', nearAt: 2.6 },
    voiceLine: 'v5voice',
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v5'
  };

