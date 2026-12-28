  /* ================================================================ WHAT EACH PICTURE IS HEARD AS (masters/v32.0/parts/z_sound.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style ... finding angles, zoomed out, zoomed in, over the shoulder"). The films' pictures are z_shots.js's; their words, their music and every cue they had are
     as they were. Until now not one of them had a place under it: this chapter's beds are its play's (c_play.js bedsTick), and as a film began the stalls, the road and the tree went to nothing; nobody had feet; and a hand's breadth sounded like forty metres. The engine's hundred-and-twenty-fourth seam (src/films/hear.mjs has every word of it).
     THE CHAPTER'S RULES FOR THE EAR. One hears from where the lens stands. THE INSECTS ARE THE LIVING NIGHT: the road's; where the tree is they stop, and as the ten walk away from it they come back. THE BOY'S PICTURES ARE HEARD FROM INSIDE HIM: with him the evening goes dull and far and the road comes near; nobody else hears it, and nobody says so. FROM ABOVE nearly
     nothing, and close: on the branch and at the hospital's window, and nowhere else. Feet say what the group does. Near a face, a breath: few, and never over a word. The morning is the first real air. No sting: what frightens is what STOPS.
     Every moment is a clock's own (a line said again takes its sounds with it); a word lies on the picture that stands at its moment, on a phone's list and on a desktop's. How loud: a loop at 1 is as loud as it is where one stands in it, about 8 to 11 dB under the music with nobody speaking (tools/films/heard.mjs) */
  const SOUND54 = (O) => {
    const end = (C, n) => C[n] + (SECS[n] || 2.5);      // (where a line ends)
    /* a stall's shutter, far off: it rolls down for two seconds and lands on `t`, as the last word of the evening has been said */
    const shutter = (t, vol, side, quick = 1) => [t - 2.2 / quick, 'u54shut', vol, side, quick];
    return {
      /* (1.3 to 1.5: play's four beds were made 12 dB under full scale, to stand at half of themselves under it; so they stand 8 to 10 dB under a film's music, and 7 under full scale at their loudest) */
      beds: { stalls: ['u54bvillage', 1.5], road: ['u54broad', 1.3], ins: ['u54bins', 0.8] },
      place: 0.45,
      steps: STEPS54,
      films: {
        /* A GOOD EVENING. THE DARK LOOKS AT THEM: till the word is said the lens stands out there, where the boy is looking, and what stands round it is the road's night; the evening is before us, the stalls a little to the right. At their table, and once the word has turned the picture round, one is inside it */
        intro: {
          under: [[0, { stalls: [1, 0, 0.1], ins: 0.12, road: 0.3 }, 1.4], [O.js54o1 + 3.0, { stalls: [0.88, 0, 0.1], ins: 0.12, road: 0.3 }, 0.3], [O.js54o2 - 0.12, { stalls: 0.84, ins: 0.14, road: 0.3 }, 0.1], [O.js54o4 - 0.3, { stalls: 0.78, ins: 0.18, road: 0.35 }, 0.3], [O.ds54o2, { stalls: 0.66, ins: 0.25, road: 0.45 }, 3], [O.road + 1.6, { stalls: [0.25, 0.8], ins: 0.3, road: 0.8 }, 1.2], [O.black - 0.45, { stalls: [0.2, 0.9], ins: 0, road: 0.7 }, 0.12]],
          on: [
            [0.5, { stalls: [0.4, 0.8], ins: 1, road: 0.9 }],                                                                         // THE EMPTY ROAD: the insects round the lens, the stalls a small dull sound behind it
            [O.zv54o1 + 3, { stalls: [0.6, 0.5, 0.1], ins: 0.7, road: 0.75 }],                                                        // and who listens to it: the boy, his supper behind him
            /* the boy, the first time: after his polite answer the evening goes dull behind him. Then "Brother, this one my nephew": Master Zavier leaves the table and comes to them, and it comes back with him: somebody has looked at him. (On a desktop all of this is one picture, and of two words on one picture the one written first is its own: so his coming stands first here) */
            [O.ly54o2 + 1, { stalls: [0.6, 0.45, 0.1], ins: 0.55, road: 0.7, to: { stalls: [0.95, 0.1, 0.1], ins: 0.2, road: 0.45 } }],
            [O.ry54o1 + 0.5, { stalls: [0.85, 0.15, 0.1], ins: 0.3, road: 0.5, to: { stalls: [0.5, 0.6, 0.1], ins: 0.7, road: 0.7 } }],
            [O.zv54o2 + 0.2, { stalls: [0.95, 0.1, 0.1], ins: 0.2, road: 0.45 }],                                                     // "Welcome, Ryan."
            [O.js54o2 + 0.5, { stalls: [0.5, 0.5], ins: 0.85, road: 1 }],                                                             // the word turns the picture round: the road, over all their backs
            [O.js54o3 + 1, { stalls: [0.7, 0.2, 0.1], ins: 0.3, road: 0.45 }],                                                        // the one who does not laugh, and looks at the boy
            [O.js54o4 + 1, { stalls: [0.7, 0.3, 0.1], ins: 0.45, road: 0.55, to: { stalls: [0.3, 0.75, 0.1], ins: 0.75, road: 0.85 } }],  // PAST MASTER ZAVIER'S CHEEK, one picture from "Don't anyhow point" on: said behind him; and as one head after another comes round (THE TURN OF THE FILM), the evening goes from him too: now he hears what the boy hears
            [O.zv54o3 + 1, { stalls: [0.4, 0.65, 0.1], ins: 0.7, road: 0.8 }],                                                        // he makes up his mind and comes out of the light to where we stand: his steps, nearer; and it is the road's night he stands in
            [O.turn + 1, { stalls: [0.3, 0.85], ins: 0.8, road: 0.8, to: { stalls: [0.1, 1], ins: 1, road: 0.9 } }],                  // the nearest of him: as if a door had been shut on the evening
            [O.road + 0.6, { stalls: [0.25, 0.8], ins: 0.9, road: 1, to: { stalls: [0.15, 0.9], ins: 0.12, road: 0.8 } }]             // his own eyes on it: and there the insects go
          ],
          sfx: [
            [O.bn54o1 - 0.3, 'u54plate', 0.7], [O.ly54o2 + 0.42, 'u54stool', 0.6, 0.35], [O.js54o1 - 0.2, 'u54plate', 0.5, 0.45, 1.12],      // the table: a spoon put down; his stool pushed back as he is called (he is up with the cut)
            /* THE PLACE CLOSES, as one sees it close (b_worldv_village.js stalls54v): the fishball stall's shutter goes the rest of the way behind Jason, "So early go home ah?"; its tube as the laugh ends (its board is lit over his head, and goes), the nasi padang's a moment after; and that one's shutter lands as Auntie Lily has said her rule */
            shutter(O.js54o1 + 3.0, 0.62, 0.2), [O.ml54o1 - 0.42, 'u54tube', 1, 0.15], [O.ml54o1 + 0.75, 'u54tube', 0.5, 0.5, 1.06], shutter(O.js54o4 - 0.3, 0.6, 0.5, 0.95),
            [O.js54o2 + 0.9, 'u54car', 0.65, 0.25],                                                                                    // one car a long way down, going; then nothing on it
            [O.js54o4 + 0.35, 'u54cloth2', 0.7, 0.1],                                                                                 // their heads come round to him
            [O.zv54o4 - 0.58, 'u54zin', 0.6],                                                                                         // his breath before he says it
            [O.turn - 0.75, 'u54ryin1', 0.7], [end(O, 'ly54o4') + 0.02, 'u54stir', 0.4, 0.45], [end(O, 'ry54o2') + 0.15, 'u54ryout2', 0.34],      // the boy's breath, before one sees him; a branch with no wind in it; let go, when she has turned away
            shutter(O.black - 0.75, 0.4, 0.3, 1.06), [O.black + 0.27, 'u54tube', 0.4, 0.1, 0.8]                                                  // the last shutter behind him; then the far lamp goes, and with it the insects; and the one before him, which one hears
          ] }
      }
    };
  };
  /* ONE FOOT AT A TIME, as it lands (src/people/steps.mjs): whoever walks near the lens, in slippers on the footway, barefoot on his tiles (his flat stands past x 150); each a little heavier or lighter than the next */
  const STEPS54 = { sounds: { path: ['u54st1', 'u54st2', 'u54st3', 'u54st4', 'u54st5'] }, on: () => 'path', vol: { path: 1.1 },
    pitch: { ryan: 1.05, lily: 1.1, rose: 1.12, meiling: 1.14, mala: 1.1, jason: 0.98, desmond: 0.95, benny: 0.9, ravi: 0.94, zavier: 0.9 } };
