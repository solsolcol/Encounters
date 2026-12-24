  const SECS = {
    /* the opening film, the counter, the home film */ 'z5pro1': 5.33, 'z5yinq': 11.31, 'z5children': 3.08, 'z5promise': 2.51,
      'z5pro2': 4.68, 'z5pro3': 8.83, 'z5pro4': 6.77,
      'ow5hello': 5.15, 'ow5yin': 17.63, 'ow5monk': 22.6, 'ow5red': 7.39, 'ow5shy': 9.72, 'ow5little': 7.24, 'ow5give': 13.17,
      'ow5never': 10.76, 'ow5wrong': 9.38, 'ow5promise': 17.03,   // (v24.7: the two cut — masters/v24.7/cut.py)
      'ow5careful': 3.71,
    /* the offerings */ 'z5water': 3.0, 'z5bag': 6.43, 'z5red': 3.08, 'z5shy': 2.19, 'z5little': 2.12, 'z5stiff': 3.24, 'z5incense': 1.07,
      'z5eat': 4.13, 'z5dedic': 8.2,
    /* the question and the openings */ 'z5wonder': 5.38, 'z5ask': 6.19, 'z5loose': 3.0,
    /* the red one */ 'z5b1': 2.69, 'z5b2': 2.93, 'z5b3': 2.35, 'z5b4': 2.19, 'z5back1': 3.24, 'z5back1b': 4.99, 'z5again1': 2.04,
    /* the shy one */ 'z5s1': 3.4, 'z5s2': 3.79, 'z5s3': 2.35, 'z5s4': 3.87, 'z5back2': 0.91, 'z5back2b': 5.72, 'z5again2': 2.43,
    /* the little one, and come back */ 'z5l1': 1.96, 'z5l2': 2.35, 'z5l3': 2.77, 'z5sob': 3.08, 'z5out': 7.63, 'z5come': 3.68,
      'z5gasp': 5.07, 'z5time': 3.4, 'z5felt': 8.99, 'z5fasc': 4.13,
    /* A */ 'z5A1': 4.99, 'z5A2': 3.32, 'z5A3': 1.8, 'z5Agig': 2.35, 'z5A4': 2.27, 'z5A5': 4.75, 'z5A6': 5.33, 'ma5vm': 5.51,
    /* B */ 'z5B1': 3.79, 'z5B2': 5.33, 'z5B3': 3.47, 'z5B4': 7.0, 'z5B5': 4.75, 'z5B6': 7.24,
    /* C */ 'z5C1': 3.47, 'z5C2': 3.97, 'z5C3': 9.25, 'z5C4': 8.75, 'z5Clotto': 6.48, 'z5Claugh': 3.87, 'z5C5': 4.05, 'z5C6': 4.68, 'z5C7': 6.27,
    /* D */ 'z5D1': 4.05, 'z5D2': 4.52, 'z5D3': 4.36, 'z5D4': 12.75, 'z5D5': 9.56, 'z5D6': 7.24, 'mk5teach': 10.37, 'mk5metta': 17.79,
    /* the epilogue */ 'z5epi0': 12.2, 'z5epi1': 8.15, 'z5epi2': 2.27, 'z5epi3': 3.87,
    /* the cards */ 'z5A': 5.41, 'z5B': 5.49, 'z5C': 4.16, 'z5D': 3.79
  };


  /* the first two possessions' clocks (CP7, §4.4): plain numbers at the chapter's top level, so each film reads its own
     times directly — and chaptertest, which walks a film against a stand-in stage whose every lookup is 0, sees the real
     ones and can hold each cue to its film's length (a table read through the stage there is all zeros) */
