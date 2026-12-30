/* Chapter 2 · The Presence
   ---------------------------------------------------------------------------
   Days after the void deck. The note came home — one way or another — and so
   did something else. A bedroom in an HDB flat, late eighties, and the whole
   chapter happens inside four walls you can cross in four steps.

   That smallness is the design. Chapter 1 was a deck you could run across and
   its terror was distance: she was over there, and then she was closer. Here
   there is nowhere to go. The terror is that the room is small, the door is
   ajar, and the gap between the bed and the wall is exactly wide enough.

   Written against the same contract as chapter 1 and the fixture:
     build(ctx) -> stage        this chapter's world, and the handle the
                                engine drives it through
     intro(c, s, api)           NEW: the opening film, run before the chapter
                                card. The engine plays it whenever a chapter
                                is entered at its start.
     scenes[i](c, s, api)       the cutscene for choice i

   The source is Master Z's own: docs/source/trial-game-chapters.md, episode
   one, chapter two. The four choices, their ranking and their teachings are
   his, verbatim. Only the delta MAGNITUDES are rescaled — the trial scores on
   a plus-or-minus twelve scale and this game runs at thirty — and the shape
   is untouched, which matters, because the shape is the lesson: the bravest
   option is the worst one.                                                  */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 2,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Presence',

    cardLabel: 'Chapter 2',
    cardTitle: 'The Presence<br>In My Own Room',

    brief: 'Days later. Your own bedroom, the fan turning, the streetlight coming through the window. Someone has been crying in this flat and it is not your mother. Tonight the room is not empty.',
    prompt: 'Something is in the gap between the bed and the wall. What do you do?',

    choices: [
      {
        k: 'A', text: 'Look around the bed.',
        d: { sanity: -25, awareness: 25, wisdom: 5 },
        verdict: 'worst',
        say: 'You lean over the edge and look down into the dark. It is looking back, and it has been for a while.',
        teach: 'Awareness can reveal more, but investigation without preparation has a cost.'
      },
      {
        k: 'B', text: 'Call for your mother.',
        d: { sanity: 15, awareness: 12, wisdom: 25 },
        verdict: 'best',
        say: 'You shout. Nothing. Then a door, and slippers shuffles in, and the light.',
        teach: 'Seeking help is not weakness. Knowing your limits is part of wisdom.'
      },
      {
        k: 'C', text: 'Get out of the room.',
        d: { sanity: -8, awareness: 20, wisdom: 18 },
        verdict: 'good',
        say: 'You decide to head out. At the door you look back, and the room looks ordinary.',
        teach: 'Creating distance can reduce exposure even if it does not solve the cause.'
      },
      {
        k: 'D', text: 'Stay silent and do not move.',
        d: { sanity: -12, awareness: 14, wisdom: 12 },
        verdict: 'bad',
        say: 'You lie still and count the fan going round. Beside your head, the mattress takes someone’s weight.',
        teach: 'Stillness may prevent escalation, but enduring fear is not the same as solving the problem.'
      }
    ],
    core: 'Know the edge of what you can handle. You do not have to suffer in silence.',

    /* --- the stage ------------------------------------------------------
       The room's interior is x from -1.9 to 1.9 and z from -2.2 to 2.2, with
       the ceiling at 2.6. Everything below is inside that.

       `bounds` is wider than the walls on purpose. The walls are what
       actually stop the player — they are blockers — and bounds is the
       backstop behind them, so it has to contain every point the chapter
       names, including the gap behind the bed, which is a place she stands
       and you never do.                                                    */
    spawn:     { x: 0.55, y: 1.62, z: 0.75 },   // standing, facing the window
    /* `shrine` is the engine's word for the thing SHE is attached to — the
       burner, in chapter 1. Here it is the gap, not the altar: her territory
       is measured from it, and anchoring it on the altar would have made the
       safest object in the room the source of the haunting, and the whole
       four metre room permanently inside it. */
    shrine:    { x: -1.62, z: -0.10 },          // the gap between bed and wall
    ghostHome: { x: -1.80, z: -1.15 },          // the gap, at the head end
    bounds:    { minX: -1.85, maxX: 1.72, minZ: -2.00, maxZ: 2.00 },

    /* Her reach, in a room four metres across. Every one of these was a
       void-deck number written into the engine until this chapter needed
       them: at the old minimum of 3.4 m she could not have come near you in
       here at all, and a flee would have clamped her eighteen metres away,
       through the wall.                                                    */
    ghost: {
      minDist: 1.15,          // close enough to be in the room with you
      /* Measured from the gap. Small enough that the far corner by the door
         is genuinely relief — in a room this size a generous radius means
         the haunt never lets up, and a sanity drain that never stops is not
         tension, it is a countdown. */
      appearAt: 2.0,
      near: 1.5, far: 3.0,    // where a spawn ahead of you can land
      cross: [1.7, 2.5],      // a crossing goes wall to wall, not deck to deck
      away: [1.3, 2.3],
      behind: 0.9,
      roam: { minX: -1.85, maxX: 1.70, minZ: -2.05, maxZ: 2.00 }
    },

    /* hdb is the block across the way, seen through the window — reused, not
       new, and the most Singaporean thing in the shot. hellnote is the note
       itself, sitting on the desk where he left it: the thread out of chapter
       one, and also what the engine's in-hand note prop is textured from. */
    assets: ['hdb', 'hellnote', 'e1mum', 'e1mumn', 'e1mumhf', 'ch2faces', 'mother', 'motheranim', 'altar',
             'bed', 'wardrobe', 'table', 'chair', 'curtain'],   // v14.16: the v5.17 bedroom, declared so the download ahead fetches it
    standby: ['mother', 'motheranim'],            // v35.0 (R356): what the new mother stands in the place of: not fetched ahead, only if she does not come
    noteArt: 'hellnote',

    /* No `voiceLine`. Chapter 1 opens on silence and gives him a line three
       seconds in; this one opens on a film in which he says three, and a
       fourth the moment the black lifts would be crowding.

       `lines` are the two he says about the gap — on the first approach and
       at the first clear look at it — and `sayPrefix` picks the four that
       run under the outcome cards: v2A, v2B, v2C, v2D.                    */
    /* The room's own sound: the traffic four floors down, the fan, and a
       clock somewhere. No `atShrine` — the altar's candle is electric, and
       a crackling fire on a shelf beside a boy's bed would be nonsense. */
    ambience: { beds: [['amb', 0.20], ['fan', 0.30], ['clock', 0.10]],
                atShrine: null },
    /* The words that name the thing you can act on. Chapter 1's are about a
       heap of hell notes on a void deck; these are about a slot of dark
       beside a bed. */
    words: {
      approach: 'Something is not right in here...',
      act: 'E at the gap beside the bed',
      actTouch: 'tap the gap beside the bed',
      interact: 'Look into the gap beside the bed',
      interactTouch: 'the gap beside the bed'
    },
    lines: { near: 'v2near', close: 'v2gap', nearAt: 2.6 },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v2'
  };

