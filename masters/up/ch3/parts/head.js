/* Chapter 3 · The Gathering
   ---------------------------------------------------------------------------
   The night after the bedroom. Down in the car park at the foot of his own
   block, where the seventh-month tentage has been up since Monday: red and
   white canvas on a scaffold frame, fluorescent tubes wired to the poles,
   six rows of red plastic chairs, an altar at the front, and a man on a
   stool who has stopped being himself.

   THE DESIGN, IN ONE LINE. Chapter 1's terror was DISTANCE — she was over
   there, and then she was closer. Chapter 2's was SMALLNESS — a room you
   could cross in four steps and nowhere in it to go. This one's is COMPANY:
   you are standing in a crowd of forty people, she is sitting in row four
   facing the wrong way, and not one of them turns round.

   Everything below serves that. The crowd all faces front. The medium at
   the altar is not the threat and the staging never once says he is — he is
   a competent man doing a job he has done for thirty years, and the whole
   teaching of the best answer is that the frightening thing in this tent is
   not the unfamiliar one.

   Written against the same contract as chapters 1 and 2 and the fixture:
     build(ctx) -> stage        this chapter's world, and the handle the
                                engine drives it through
     intro(c, s, api)           the opening film, run before the chapter card
     scenes[i](c, s, api)       the cutscene for choice i

   The source is Master Z's own: docs/source/trial-game-chapters.md, episode
   one, chapter three. The four choices, their ranking and their teachings are
   his, verbatim. Only the delta MAGNITUDES are rescaled, by the same factor
   chapter 2 used, so one rank formula serves all three.

   docs/V4.1-CHAPTER3-PLAN.md is this build's memory — read it first.       */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    /* v14.15: the items this chapter can hand out (kit.give), so the engine prepares
       their models behind the entry curtain rather than in play. chaptertest checks it. */
    items: ['amulet'],
    id: 3,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Gathering',

    cardLabel: 'Chapter 3',
    cardTitle: 'The Gathering<br>Nobody Else Turned Round',

    brief: 'The tentage has been up all week in the car park under his block. This morning there is a drum, a crowd on red plastic chairs, and a man at the altar who has stopped being himself. Everyone is watching the front. Nobody is watching row four.',
    prompt: 'The medium has gone into trance at the altar. What do you do?',

    /* Source order — OBSERVE, JOIN, QUESTION, LEAVE — kept as Master Z wrote
       it. Ranked by wisdom that is C best, A good, D bad, B worst; A and D
       are one point apart in the trial and stay close here, because that is
       his judgement and not ours to widen. */
    choices: [
      {
        k: 'A', text: 'Stay at the back and watch.',
        d: { sanity: 4, awareness: 28, wisdom: 22 },
        verdict: 'good',
        say: 'You stay at the back and watch it unfold. You\'ve never seen anything like this before.',
        teach: 'Observation before interpretation strengthens awareness.'
      },
      {
        k: 'B', text: 'Join the trance.',
        d: { sanity: -22, awareness: 8, wisdom: -16 },
        verdict: 'worst',
        say: 'You go up with the others. The drum is inside your chest, the air goes thin, and someone takes your arm and walks you out of it.',
        teach: 'Participation increases exposure. Do not enter practices you do not yet understand.'
      },
      {
        k: 'C', text: 'Ask the auntie what is happening.',
        d: { sanity: 6, awareness: 22, wisdom: 30 },
        verdict: 'best',
        say: 'She does not laugh at you. She tells you what the man is doing, and what he is not. Then she tells you where not to sit.',
        teach: 'Questioning respectfully is part of discernment.'
      },
      {
        k: 'D', text: 'Leave while you still can.',
        d: { sanity: 10, awareness: 12, wisdom: 19 },
        verdict: 'bad',
        say: 'You are out before the drum stops. It is quieter out here, and that turns out to be worse.',
        teach: 'Leaving can be appropriate when you lack the knowledge to engage safely.'
      }
    ],
    core: 'Some things lie beyond understanding. Keep an open mind, and observe before you judge.',

    /* --- the stage ------------------------------------------------------
       The tent runs along z, altar at -z, entrance at +z, and the player
       walks in out of the dark car park exactly as chapter 1 walks in off
       the grass. Interior is x -6..6, z -9..9; eave at 2.9, ridge at 4.3.

       `bounds` is the backstop, wider than anywhere the player should get:
       the chairs and the tables are what actually stop them. It has to
       contain every point this chapter names, which is why maxZ is out in
       the car park where the film starts.                                 */
    spawn:     { x: 0.8, y: 1.62, z: 12.4 },    // out in the dark, facing the tent
    /* `shrine` is the engine's anchor for HER — chapter 1's burner, chapter
       2's gap, and here the MIDDLE OF THE SEATING. Not the altar: putting
       it there would say the ritual is the haunting, which is the exact
       opposite of this chapter's teaching, and would leave the entrance as
       the only ground she could not reach. In the crowd, her radius makes
       the altar pressure and the car park relief — so walking out is real
       relief and walking up to look is a real cost. */
    shrine:    { x: 0.0,  z: -0.9 },            // the middle of the seating
    ghostHome: { x: 2.7,  z: 2.6 },             // the back row, far side
    bounds:    { minX: -8.4, maxX: 8.4, minZ: -8.6, maxZ: 14.0 },

    /* NO HAUNTING. Chad's call at v4.3, and the chapter's thesis now: "it
       should not have the ghost at all, the focus is on the medium event."
       She appears exactly once, in the opening film, far out on the open
       tarmac in full sun, facing the tent — and she does not come in. The
       engine's play machinery (appearances, drain, the banner, her loops,
       the scare reactions) is off wholesale; the film drives her mesh
       directly, which the seam deliberately leaves alone. */
    ghost: null,

    /* MORNING. Chad's call, 31 Aug 2026: "the medium event should be in the
       morning instead of a night scene" — and he is right about the practice
       as well as the shot. A seventh-month tentage ceremony is a daytime
       event; the tang-ki goes into trance under a tent in the sun, with the
       traffic going past and half the block watching in slippers.

       It is also the better horror, which is the part worth writing down.
       Chapters 1 and 2 hide her in the dark because that is what the dark is
       for. There is nowhere to hide at ten in the morning: she is simply
       sitting in row four in broad daylight, in front of forty people, and
       not one of them turns round. Take the darkness away and the thing that
       is wrong has to be wrong in the open.

       Declared, not hard-coded, because the sky is the engine's — the tenth
       leak, fixed the same way as the other nine. Chapters 1 and 2 declare
       nothing and stay at midnight. */
    daylight: {
      // a hazy tropical morning: white at the horizon, thin blue overhead
      stops: [[0.00, '#d8dcd6'], [0.18, '#c3cfd4'], [0.45, '#a2bcd2'],
              [0.74, '#7fa5c9'], [1.00, '#6b95c4']],
      bg: 0xb9c6cc,
      fog: [0xc2cdd0, 0.0085],       // thinner than the night's, and pale
      hemi: [0xcfe0f2, 0x8a8272, 1.15],
      key: [0xfff2df, 1.85, 16, 26, 12],   // the sun, and it is already up
      fill: [0xa8bed8, 0.34],
      stars: 0, moon: 0,
      sun: 1, clouds: 0.6,
      /* the hands live under their own little rig, and until v4.3 it was
         hard-coded to midnight — which is why they read near-black against
         this chapter's bright sky. Neutral warm daylight, roughly doubled. */
      vmHemi: [0xdfe9f5, 0x8f8878, 1.10],
      vmKey: [0xfff2df, 0.85]
    },

    /* hdb is the block itself, standing over the car park — the third use of
       one already-downloaded file, and the thing that makes chapter 1's void
       deck, chapter 2's bedroom and this car park one place. hellnote is the
       note, which is on the altar table tonight where it should have been
       all along. */
    assets: ['hdb', 'hellnote', 'seat', 'cars', 'guangong', 'encik', 'tree1', 'tree2', 'tree3', 'tree4',
             'tangki', 'tangkianim', 'boy', 'shrine', 'sitclap', 'sitangry',
             'standman', 'granny',
             /* v5.29 — the three new seated kinds and the scolding granny */
             'sitman', 'sitwoman', 'sitshout', 'scold',
             /* v14.7 — Chad's LP Phiboon amulet, on the auntie's table
                (v14.14: and its full-detail self, for close up) */
             'phiboon', 'phiboonhd'],
    noteArt: 'hellnote',

    /* The tent's own sound, in FOUR beds since v4.3 — and the loudest is
       the point. Chad asked for "a constant tangki/medium taoist ceremonial
       music ongoing throughout the event", and `ceremony` is that: a
       thirty-second ensemble loop — dagu drum, gong cycle, cymbals, suona —
       under the whole chapter. `tentamb` stays the place (canvas, traffic),
       `crowdmur` is the forty people in it, `ritual` the priest's chant
       keeping time underneath. Scenes duck them as one band.

       No `atShrine` — the warm light in this chapter is the altar's. */
    ambience: { beds: [['tentamb', 0.30], ['crowdmur', 0.26],
                       ['ritual', 0.26], ['ceremony', 0.78],
                       /* v4.5, all Chad's asks: the ritual horns and the
                          qiang-qiang cymbals as their own looping layers,
                          and an audience that gasps, wows and softly
                          cheers at the performance */
                       ['hornloop', 0.30], ['cymloop', 0.26],
                       ['crowdreact', 0.30]],
                atShrine: null },
    /* the engine's explore music is the void deck's dark wash — someone
       else's soundtrack here. OFF for this chapter: the tang-ki band above
       IS the chapter's music (Chad: "That music should be the focus"). */
    musicVol: 0,
    voiceLine: 'v3play',   // "I feel better here... but why?" — a few seconds in

    /* The words that name the thing you can act on. Chapter 1's are about a
       heap of hell notes, chapter 2's about a slot of dark; these are about
       the front of a tent you have to walk up an aisle to see properly. */
    words: {
      approach: 'The whole tent is watching the front...',
      /* v14.7: the boot hint along the bottom names no place any more — the
         altar is LOCKED until the amulet is worn, and a hint that points at
         a locked thing lies (v14.2's law). Episode 2's neutral words. */
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'Watch the ritual at the altar',
      interactTouch: 'the altar',
      /* v14.7 — THE AMULET (Chad): the auntie's table first, then the altar.
         The press over it, and the two orders the HUD gives. */
      hotAmulet: 'E to take the amulet',
      hotAmuletTouch: 'Tap to take the amulet',
      objAmulet: 'Take the amulet on the auntie\'s table',
      objEquip: 'Open your bag and equip the amulet'
    },
    lines: { close: 'v3altar' },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v3'
    /* No `voiceLine`: the opening film gives him four lines, and a fifth the
       moment the black lifts would be crowding them — chapter 2's reasoning,
       and it holds twice as hard for a film this long. */
  };

