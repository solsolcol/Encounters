KEY = 'e4c4'
E = [('c_ufilm.js',
"      stockLod();                                  // (the levels of detail for THIS frame's lens, never the last one's: v24.22)\n",
"""      stockLod();                                  // (the levels of detail for THIS frame's lens, never the last one's: v24.22)
      /* THE PEOPLE'S LEVELS TOO (v35.0): until then every film drew Amma, Mala and Ravi from their lighter bodies, however near the lens came (0.67 m), their full ones loaded and hidden, against Chad's v26.5 ("30k triangles up close should never have been allowed"). Where Spirit Vision's wave has reached them they are the lighter ones as they were:
         the negative is drawn from a body's own folds, and the full one's break it into patches. An ending is entered from play, where he stands beside them, and kept their full bodies to its last picture: so it does still (FM.whole) */
      { const v = kit && kit.vision ? kit.vision() : null, r = v ? v.r : 0, keep = []; camera.getWorldPosition(_ffv);
        for (const P of [cast.amma, cast.mala, cast.ravi]) if (P) { keep.push([P, P.force]); if (FM.whole) P.force = P.lv[0] ? 0 : 1; else if (r > 0.01 && r > Math.hypot(P.group.position.x - _ffv.x, P.group.position.z - _ffv.z) - 0.35) P.force = 1; }
        peopleLevels(); for (const [P, f] of keep) P.force = f; }
"""),
('c_ufilm.js', "        FM.once = new Set(); FM.key = k;\n", "        FM.once = new Set(); FM.key = k; FM.whole = true;\n"),
('c_ufilm.js', "    FILMS.trance = {\n      begin(api) {\n", "    FILMS.trance = {\n      begin(api) {\n        FM.whole = false;\n"),
('c_ufilm.js', "    FILMS.lost = {\n      begin(api) {\n", "    FILMS.lost = {\n      begin(api) {\n        FM.whole = false;\n"),
('c_ufilm.js', "    FILMS.open = {\n      begin(api) {\n", "    FILMS.open = {\n      begin(api) {\n        FM.whole = false;\n"),
]
