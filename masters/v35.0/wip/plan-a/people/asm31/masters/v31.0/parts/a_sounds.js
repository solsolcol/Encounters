  /* ================================================================ THE CHAPTER'S SOUNDS, CLAIMED (v31.0)
     Every one of the chapter's effects, beds and music cues (masters/v31.0/sound) named here once, so build.py gives each to
     this chapter's own pack: a sound no chapter names falls into the SHARED pack, every player's boot download. The films and
     the play cue each by its literal name. A sound not made yet is not in this list, and the play's own cue of it plays
     nothing (c_play.js sfx53: SND53), so a beat never waits on a sound that is not there */
  const U53_SOUNDS = ['u53amulet', 'u53appear', 'u53bang', 'u53bdawn', 'u53bell', 'u53bhall', 'u53blift', 'u53blobby', 'u53blow', 'u53breath', 'u53broom', 'u53bstreet', 'u53btn', 'u53card', 'u53cardput', 'u53chant', 'u53click', 'u53creak', 'u53ding', 'u53dog', 'u53dread', 'u53flick', 'u53gecko', 'u53heart', 'u53hit', 'u53horn', 'u53latch', 'u53lopen', 'u53lshut', 'u53m1open', 'u53mback', 'u53mdoor', 'u53mendA', 'u53mendB', 'u53mendC', 'u53mendD', 'u53mlift', 'u53moto', 'u53motor', 'u53mroom', 'u53mwalk', 'u53mynah', 'u53ping', 'u53push', 'u53ring', 'u53roar', 'u53rush', 'u53shriek', 'u53sknock', 'u53slam', 'u53slide', 'u53ssee', 'u53static', 'u53step', 'u53tap', 'u53tbell', 'u53thud', 'u53tube', 'u53visbed', 'u53vismus', 'u53visoff', 'u53vison', 'u53wail', 'u53whisp'];
  const SND53 = new Set(U53_SOUNDS);
