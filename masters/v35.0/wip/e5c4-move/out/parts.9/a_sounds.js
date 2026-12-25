  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v32.0)
     Every one of the chapter's effects, beds and music cues (masters/v32.0/sound) named here once, so build.py gives each to
     this chapter's own pack: a sound no chapter names falls into the SHARED pack, every player's boot download. The films and
     the play cue each by its literal name. A sound not made yet is not in this list, and the play's own cue of it plays
     nothing (c_play.js sfx54: SND54), so a beat never waits on a sound that is not there */
  /* (15 Dec 2026: the game's first batch, masters/v32.0/sound/picks.json: 36 effects, the four places' beds, the three ghosts' looping figures, and THE GAME'S MUSIC (the score's four layers, the held note, the
     pontianak's note, the tree's two pieces, the choice, six stings). The films' music and the voices are not made yet: their names are not
     here, and their cues play nothing until they are) */
  const U54_SOUNDS = [
    'u54blow', 'u54blowb', 'u54breath', 'u54clear', 'u54refill', 'u54eyesdn', 'u54eyesup', 'u54scare', 'u54cold',
    'u54seen', 'u54far', 'u54cleared', 'u54broke', 'u54cry', 'u54chantall', 'u54lampdie', 'u54creak', 'u54rustle',
    'u54splash', 'u54pour', 'u54knock', 'u54pochop', 'u54pocland', 'u54poctell', 'u54snap', 'u54march', 'u54whistle', 'u54pcry',
    'u54swoop', 'u54plaugh', 'u54lady', 'u54look', 'u54lookoff', 'u54tight', 'u54down', 'u54hair', 'u54burn',
    'u54broad', 'u54btree', 'u54bhill', 'u54bvillage', 'u54chant', 'u54mfpoc', 'u54mfsol', 'u54mflady', 'u54mlow', 'u54mstr',
    'u54mdrum', 'u54mchoir', 'u54mheld', 'u54mfpon', 'u54mtree1', 'u54mtree2', 'u54mchoice', 'u54mswell',
    'u54msting', 'u54mlift', 'u54mfall', 'u54mrank', 'u54mchantup',
    'u54dpoc', 'u54dsol', 'u54dpon', 'u54dlady',
    /* (R91, 16 Dec 2026, Chad: "for the long walk to the hospital, the entire part is silent with no background music": the walk in's
       bed was made on 15 Dec and its name never written here, so the play's beds (c_play.js bedsTick, want.min) held it at 0) */
    'u54min',
    /* (R79: Spirit Vision's own, the engine's to play from the declaration: episode 4 chapter 4's under this chapter's names) */
    'u54vison', 'u54visoff', 'u54heart', 'u54visbed', 'u54vismus',
  ];
  const SND54 = new Set(U54_SOUNDS);
