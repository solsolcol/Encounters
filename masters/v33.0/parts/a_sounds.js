  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v33.0)
     Every one of the chapter's effects, beds and music cues (masters/v33.0/sound) named here once, so build.py gives each to
     this chapter's own pack: a sound no chapter names falls into the SHARED pack, every player's boot download. The films and
     the play cue each by its literal name. A sound not made yet is not in this list, and the play's own cue of it plays
     nothing (c_play.js sfx55: SND55), so a beat never waits on a sound that is not there. (M8, 18 Dec 2026: all 66 made,
     masters/v33.0/sound/picks.json: 47 effects and beds, the banging's three voices, 13 pieces of music, Spirit Vision's 5.
     R28 and R29, 20 Dec 2026: the exchange's low struck layer u55mxlow, heard as "a marching band", retired; his whispered
     chant u55chant in its place; ANSWER IT's twelve: the call's knocks u55rap1 to 3, the wall's language u55wall1 to 3, its
     recoil and its snarl, his whispered answer a syllable a tap u55tep1 to 4: masters/v33.0/sound/echo/make.py) */
  const U55_SOUNDS = [
    'u55bac', 'u55bang', 'u55bang2', 'u55bang3', 'u55bangstop', 'u55bcity', 'u55bcor', 'u55blackout', 'u55blobby',
    'u55break', 'u55bstreet', 'u55btaxi', 'u55bulge', 'u55card', 'u55catch', 'u55change', 'u55chant', 'u55crack', 'u55creak',
    'u55curtain', 'u55deskbell', 'u55ding', 'u55door', 'u55doorfar', 'u55doorshut', 'u55exhale', 'u55gasp', 'u55glim', 'u55glimhum', 'u55heart',
    'u55ice', 'u55inhale', 'u55knock', 'u55liftdoor', 'u55marrive', 'u55mcard', 'u55mclose', 'u55mendA', 'u55mendB',
    'u55mendC', 'u55mendD', 'u55minibar', 'u55mknock', 'u55mmirror', 'u55moth', 'u55moto', 'u55mroom', 'u55mxheld',
    'u55mxhigh', 'u55phone', 'u55plane', 'u55quick', 'u55rack', 'u55rap1', 'u55rap2', 'u55rap3', 'u55scream', 'u55shard', 'u55siren',
    'u55slide', 'u55switch', 'u55taxidoor', 'u55tep1', 'u55tep2', 'u55tep3', 'u55tep4', 'u55tone', 'u55trainfar', 'u55trainnear',
    'u55tray', 'u55visbed', 'u55visheart', 'u55vismus', 'u55visoff', 'u55vison', 'u55wall1', 'u55wall2', 'u55wall3', 'u55wallback',
    'u55wallsnarl',
    /* (R33, 21 Dec 2026: the AAA pass's sound and story: the finale's theme, the exchange's rising layer, the hotel at one in the
       morning (two guests passing his door, the lift far off), her breath, her steps and a swallowed sob, his held breath) */
    'u55theme', 'u55mrise', 'u55passby', 'u55dingfar', 'u55herbreath', 'u55case', 'u55sob', 'u55zbreath',
    /* (R207, 24 Dec 2026) one step each: a footfall of hers or his on the carpet, and on the porch's stone and the lobby's floor (c_yfilm.js footFall; in place of one recording of a hurried walk) */
    'u55carp1', 'u55carp2', 'u55carp3', 'u55carp4', 'u55carp5', 'u55tile1', 'u55tile2', 'u55tile3', 'u55tile4',
    /* (R48, R50, 21 Dec 2026) his mirror's glass and frame rattling on its hooks at each blow */
    'u55rattle',
    /* (R52, 21 Dec 2026) her landing on the carpet when her fall is not caught */
    'u55thud',
    /* (R72, 22 Dec 2026) the pink taxi going by the lens on the wet road, the film's first picture */
    'u55carby',
    /* (R153 and R159, 23 Dec 2026) the opening's street heard as it is now seen: a city bus and a tuk-tuk down the cab's right side, a car across behind the lens, a grill's sizzle and
       the noodle tables' low talk as the lens goes by them (masters/v33.0/sound/street/make.py) */
    'u55buspass', 'u55tukpass', 'u55carfar', 'u55grill', 'u55stall',
    /* (R198, 24 Dec 2026: "bring everything up to until dawn's standard") THEY BREATHE: Cheryl's and Zavier's own small sounds between their lines, made in their own voices (masters/v33.0/sound/breath/make.py), laid by
       masters/v33.0/script/breaths.json */
    'u55chcatch', 'u55chcatchb', 'u55chshaky', 'u55chstart', 'u55chstut', 'u55chhh', 'u55chrelief', 'u55chin', 'u55chsniff',
    'u55zwake', 'u55zstep', 'u55zfeel', 'u55zsettle', 'u55ztake', 'u55zlet', 'u55zrecover', 'u55ztired', 'u55zguilt', 'u55zend'
  ];
  const SND55 = new Set(U55_SOUNDS);
