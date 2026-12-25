import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move'); from lib import rep
rep('c_cast.js', "      if (R.meshy) { o.hdBones = ['Spine', 'neck', 'Head']; if (R.talk) o.headDamp = { [R.talk]: [0.5] }; }\n",
"""      if (R.meshy) { o.hdBones = ['Spine', 'neck', 'Head']; if (R.talk) o.headDamp = { [R.talk]: [0.5] }; }
      if (R.meshy) o.loops = LOOPS54;
""")
rep('c_cast.js', "    function castOne(name) {\n",
"""    /* TAKES THAT DO NOT CLOSE (v35.0, the motion check). THE STAND of Uncle Benny, Desmond and Mei Ling (`Hands_Pockets`) ends with the left hand 69 to 73 mm, the left foot 31 mm and the hips
       21 mm from where it begins: every eight seconds, in every film and all through play, the three of them jumped (266 of this chapter's 756 known faults). Its last 1.6 s are eased onto its
       first moment, as a person comes to rest; its length, and all of it before that, as it was. Every other take they stand, sit or listen in closes to a millimetre (measured in all nine files).
       THE WALK AND THE RUN of the seven bodies made here hold their first frame twice: once a cycle a walking body stood still for a thirtieth of a second and was thrown on (its hips 16 mm out of
       their way, where Ravi's and Mala's, made another day, go 8). The held frame is cut out; the ground a cycle covers is the same (c_play.js GAIT54) */
    const LOOPS54 = { Hands_Pockets: [0, 239 / 30, 1.6], Walking: [1 / 30, 32 / 30, 0], Running: [1 / 30, 20 / 30, 0] };
    function castOne(name) {
""")
rep('c_play.js', "    const GW = (pace) => ({ pace, cyc: 1.0667, str: 0.2333, dur: 1.0667 }), GR = (pace) => ({ pace, cyc: 0.6667, str: 0.1667, dur: 0.6667 });\n    const GW2 = (pace) => ({ pace, cyc: 1.0333, str: 0.2, dur: 1.0333 }), GR2 = (pace) => ({ pace, cyc: 0.6333, str: 0.1333, dur: 0.6333 });\n",
"""    const GW2 = (pace) => ({ pace, cyc: 1.0333, str: 0.2, dur: 1.0333 }), GR2 = (pace) => ({ pace, cyc: 0.6333, str: 0.1333, dur: 0.6333 });
    /* (v35.0: GW and GR are the seven bodies whose walk and run held their first frame twice (c_cast.js LOOPS54): the paces below were read with that frame in them, a cycle of 32 and 20 frames.
       It is 31 and 19 now, over the same ground, so a second of it covers that much more) */
    const GW = (pace) => GW2(pace * 32 / 31), GR = (pace) => GR2(pace * 20 / 19);
""")
