/* Chapter 1 · The Hell Note
   ---------------------------------------------------------------------------
   A chapter carries everything that is THIS chapter rather than the game: the
   words, the choices and their costs, the world it happens in, and the scenes
   that play out each decision. The engine owns what every chapter shares —
   the renderer, the player, the ghost, the hands, sound, UI — and calls in
   here through two entry points:

     build(ctx) -> stage    construct this chapter's world; returns the handle
                            the engine drives it through
     scenes[i](c, s, api)   the cutscene for choice i, written in the engine's
                            cutscene language (api), animating this chapter's
                            own props

   The whole file is one closure so that build() and the scenes can share the
   props between them (S) instead of passing a twenty-field bag back and forth.
   It is still a plain script, not a module: the same file has to work when it
   is fetched on the hosted site, concatenated into the single-file build, and
   opened over file:// by the harnesses, none of which agree about imports.

   Chapter 2 starts by copying this file.                                     */

(() => {
  'use strict';

  /* Filled by build(); the scenes below read their props off it. Null until
     the world exists, which is also the guard a scene needs if it is ever
     reached before build (it cannot be today — playCine only runs in play). */
  let S = null;

  const DATA = {
    id: 1,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Hell Note',

    // the black card shown between Start and the playable night
    cardLabel: 'Chapter 1',
    cardTitle: 'The Hell Note<br>I Should Never Have Taken',

    brief: 'Late. A void deck you have walked a hundred times. Tonight someone has been burning for the dead, and a single note has drifted away from the pile, right into your path.',
    prompt: 'The hell note is right at your feet. What do you do?',
    choices: [
      {
        k: 'A', text: 'Pick it up. It is only paper.',
        d: { sanity: -20, awareness: -10, wisdom: -15 },
        verdict: 'bad',
        say: 'You bend down and take it. The warmth on your face is suddenly gone.',
        teach: 'What is burned is already given. Take it away, and the debt returns in another form.'
      },
      {
        k: 'B', text: 'Kick it and laugh. Superstition is for other people.',
        d: { sanity: -30, awareness: -15, wisdom: -25 },
        verdict: 'worst',
        say: 'Your foot scuffs across the concrete. Behind you, something is on the chase.',
        teach: 'You do not have to believe in something to respect it. Disrespect may invite what belief never could.'
      },
      {
        k: 'C', text: 'Stop and look around before walking away.',
        d: { sanity: 5, awareness: 25, wisdom: 15 },
        verdict: 'good',
        say: 'Your intuition was right. This is not a place for you to be standing.',
        teach: 'Observation costs nothing and prevents the unintended. Awareness is the cheapest protection there is.'
      },
      {
        k: 'D', text: 'Recite a chant, then respectfully excuse yourself.',
        d: { sanity: 15, awareness: 15, wisdom: 25 },
        verdict: 'best',
        say: 'The lamp buzzes. A sense of peacefulness arise.',
        teach: 'Act wisely. Respect what you cannot see. It may matter more than you think.'
      }
    ],
    core: 'Never take what is not given.<br><i>Adinnādānā veramaṇī sikkhāpadaṃ samādiyāmi.</i>',

    // --- the stage ---------------------------------------------------------
    // Every world position build() and the engine parameterise on.
    spawn:     { x: 0,    y: 1.62, z: 17 },      // out on the grass, facing the block
    shrine:    { x: -1.0, z: -7.5 },             // the burner, inside the void deck
    ghostHome: { x: -2.5, z: -12.0 },            // where she waits
    bounds:    { minX: -21, maxX: 21, minZ: -18.6, maxZ: 26 },

    // --- what this chapter needs from the server ---------------------------
    // Keys into the engine's asset table. Anything every chapter uses (hands,
    // ghost, logo, music, the sound pack) is the engine's own; these are the
    // files that exist only because this chapter does.
    assets: ['hdb', 'voice', 'hellnote', 'tree1', 'tree2', 'tree3', 'tree4',
             /* v6.4 — THE PROLOGUE's actor and props: the rigged young master
                (preloaded; he is the first shot), the bear, the leaf, and the
                photograph of the five-dollar note (docs/V6.4-PROLOGUE.md) */
             'young', 'teddy', 'leaf', 'note5'],
    // the line he says a few seconds in; this one is about a void deck, so
    // it is this chapter's rather than the engine's
    voiceLine: 'voice',
    // his two lines about the heap, and the prefix of the four under the
    // outcome cards (vA..vD). Both are about hell notes, so both are this
    // chapter's rather than the engine's.
    lines: { near: 'vpile', close: 'vnote', nearAt: 8 },
    // the deck's night, and the burner's fire getting louder as you near it
    ambience: { beds: [['amb', 0.33]], atShrine: ['fire', 0.6, 16] },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v',
    // the asset key holding this chapter's note art; the engine loads it and
    // hands it back through setNoteTexture() once it lands
    noteArt: 'hellnote'
  };

