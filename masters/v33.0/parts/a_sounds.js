  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v33.0)
     Every one of the chapter's effects, beds and music cues (masters/v33.0/sound) named here once, so build.py gives each to
     this chapter's own pack: a sound no chapter names falls into the SHARED pack, every player's boot download. The films and
     the play cue each by its literal name. A sound not made yet is not in this list, and the play's own cue of it plays
     nothing (c_play.js sfx55: SND55), so a beat never waits on a sound that is not there. (M8, 18 Dec 2026: all 66 made,
     masters/v33.0/sound/picks.json: 47 effects and beds, the banging's three voices, 13 pieces of music, Spirit Vision's 5) */
  const U55_SOUNDS = [
    'u55bac', 'u55bang', 'u55bang2', 'u55bang3', 'u55bangstop', 'u55bcity', 'u55bcor', 'u55blackout', 'u55blobby',
    'u55break', 'u55bstreet', 'u55btaxi', 'u55bulge', 'u55card', 'u55catch', 'u55change', 'u55crack', 'u55creak',
    'u55curtain', 'u55deskbell', 'u55ding', 'u55door', 'u55doorfar', 'u55doorshut', 'u55exhale', 'u55gasp', 'u55heart',
    'u55ice', 'u55inhale', 'u55knock', 'u55liftdoor', 'u55marrive', 'u55mcard', 'u55mclose', 'u55mendA', 'u55mendB',
    'u55mendC', 'u55mendD', 'u55minibar', 'u55mknock', 'u55mmirror', 'u55moth', 'u55moto', 'u55mroom', 'u55mxheld',
    'u55mxhigh', 'u55mxlow', 'u55phone', 'u55plane', 'u55quick', 'u55rack', 'u55scream', 'u55shard', 'u55siren',
    'u55slide', 'u55switch', 'u55taxidoor', 'u55tone', 'u55trainfar', 'u55trainnear', 'u55tray', 'u55visbed',
    'u55visheart', 'u55vismus', 'u55visoff', 'u55vison'
  ];
  const SND55 = new Set(U55_SOUNDS);
