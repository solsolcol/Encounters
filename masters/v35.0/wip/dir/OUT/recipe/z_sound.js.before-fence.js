  /* ================================================================ WHAT EACH PICTURE IS HEARD AS (masters/v32.0/parts/z_sound.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style ... finding angles, zoomed out, zoomed in, over the shoulder"). The films' pictures are z_shots.js's; their words, their music and every cue they had are
     as they were. Until now not one of them had a place under it: this chapter's beds are its play's (c_play.js bedsTick), and as a film began the stalls, the road and the tree went to nothing; nobody had feet; and a hand's breadth sounded like forty metres. The engine's hundred-and-twenty-fourth seam (src/films/hear.mjs has every word of it).
     THE CHAPTER'S RULES FOR THE EAR. One hears from where the lens stands. THE INSECTS ARE THE LIVING NIGHT: the road's; where the tree is they stop, and as the ten walk away from it they come back. THE BOY'S PICTURES ARE HEARD FROM INSIDE HIM: with him the evening goes dull and far and the road comes near; nobody else hears it, and nobody says so. FROM ABOVE nearly
     nothing, and close: on the branch and at the hospital's window, and nowhere else. Feet say what the group does. Near a face, a breath: few, and never over a word. The morning is the first real air. No sting: what frightens is what STOPS.
     Every moment is a clock's own (a line said again takes its sounds with it); a word lies on the picture that stands at its moment, on a phone's list and on a desktop's. How loud: a loop at 1 is as loud as it is where one stands in it, about 8 to 11 dB under the music with nobody speaking (tools/films/heard.mjs) */
  const SOUND54 = (O, F, T, E) => {
    const end = (C, n) => C[n] + (SECS[n] || 2.5);      // (where a line ends)
    /* a stall's shutter, far off: it rolls down for two seconds and lands on `t`, as the last word of the evening has been said */
    const shutter = (t, vol, side, quick = 1) => [t - 2.2 / quick, 'u54shut', vol, side, quick];
    /* THE MORNING IN HIS FLAT, the same in every answer: birds and a town far below, held outside while they are in the room, open on the balcony; the water touched in the bowl; and when they have gone, the door, on the cut to him alone */
    const morning = (C, alone, trees) => ({
      under: [[C.morning - 0.55, { day: [0.6, 0.4] }, 1.0], [C.altar - 0.05, { day: [0.4, 0.6] }, 0.1], [C.balcony - 0.02, { day: 0.9 }, 0.1], [C.later - 0.02, { day: [0.6, 0.4] }, 0.1], ...(trees != null ? [[trees, { day: 1 }, 0.1]] : [])],
      sfx: [[C.altar + 0.4, 'u54wdip', 0.7, -0.15], ...(alone != null ? [[alone, 'u54dshut', 0.95, -0.25]] : [])] });
    const film = (C, night, day) => ({ under: [...night.under, ...day.under], on: night.on || [], sfx: [...(night.sfx || []), ...day.sfx] });
    const A = E.A, B = E.B, C = E.C, D = E.D;
    return {
      /* (1.3 to 1.5: play's four beds were made 12 dB under full scale, to stand at half of themselves under it; so they stand 8 to 10 dB under a film's music, and 7 under full scale at their loudest) */
      beds: { stalls: ['u54bvillage', 1.5], road: ['u54broad', 1.3], ins: ['u54bins', 0.8], tree: ['u54btree', 1.5], hill: ['u54bhill', 1.4], up: ['u54bup', 1], day: ['u54bday', 1] },
      place: 0.45,
      feet: { few: 'u54bfew', ten: 'u54bten', run: 'u54brun', own: ['u54st1', 'u54st2', 'u54st3', 'u54st4', 'u54st5'], k: 1.4, where: (x) => x < 150, who: ['ryan', 'jason', 'lily', 'desmond', 'benny', 'rose', 'meiling', 'ravi', 'mala', 'zavier'] }, steps: STEPS54,      // (1.4: a loop in one channel comes out of its panner 3 dB down. In his flat, past x 150, they are barefoot on tiles: one foot at a time, STEPS54)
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
          ] },
        /* NOTHING TO SEE: the hill, and a few insects in its grass; after the call they do not come back whole, and that is what he hears */
        fence: {
          under: [[0, { hill: 1, ins: 0.4 }, 0.8], [F.zv54f2, { hill: 0.8, ins: 0.1 }, 0.2], [F.zv54f4, { hill: 0.9, ins: 0.3 }, 0.5], [end(F, 'zv54f4') + 0.3, { hill: 0.35 }, 0.15], [F.home + 0.4, { hill: 0.8, ins: 0.35 }, 1.4]],      // (the fourth: "Something made me look back." It is the insects: they have stopped)
          on: [
            [F.js54f1 + 1, { hill: 0.85, ins: 0.65 }],                                                                                // their faces turned up to it, and nearest to us the boy, who looks back down the road: the insects are his
            [F.bn54f1 + 1, { hill: 0.5, ins: 0.3, to: { hill: 0.25, ins: 0.1 } }],                                                    // the hospital he remembers: the hill goes quiet round the two of them
            [F.zv54f1 + 1, { hill: 1, ins: 1 }],                                                                                      // from the grass on the other side
            [F.js54f2 + 0.5, { hill: 0, ins: 0, up: 1, feet: 0, voice: [1, 0.7] }],                                                   // FROM UP THERE: an empty room; a thin voice far below it, and what the walls make of it
            [F.js54f3 + 0.5, { hill: 0.4, ins: 0.05 }], [F.ds54f1 + 0.5, { hill: 0.5, ins: 0.05 }],
            [F.zv54f4 + 1, { hill: 1, ins: 0.9 }]                                                                        // the whole of it, from the road
          ],
          sfx: [[0.12, 'u54st1', 0.7, -0.5], [0.4, 'u54st3', 0.65, 0.45], [0.72, 'u54st5', 0.55, -0.25], [1.15, 'u54st2', 0.4, 0.55],      // behind him they come to a stop, one after another
            [F.js54f2 + 0.62, 'u54call', 0.7], [end(F, 'zv54f2') + 0.03, 'u54zout', 0.7]] },
        /* THE BOY SAYS IT: no insect anywhere. The last of their feet; the tree; from above, where it sits; and his breath, drawn and not let go */
        turn: {
          under: [[0, { tree: 1, feet: 0 }, 0.5], [T.above - 0.01, { up: 1, feet: 0 }, 0.04], [T.back - 0.1, { tree: 0.7, feet: 0 }, 0.04], [T.stop - 0.45, { tree: 0.3, feet: 0 }, 0.3]],
          sfx: [[0.1, 'u54st4', 0.9, 0.35], [0.52, 'u54st1', 0.7, -0.3], [1.1, 'u54st3', 0.5, 0.15], [T.above + 0.9, 'u54stir', 0.55, 0.4], [T.back + 0.04, 'u54ryin2', 0.8]] },
        /* A · DON'T LOOK, JUST WALK: feet at last, and with every step away from it more of the night comes back */
        endA: film(A, {
          under: [[0, { tree: 1 }, 0.3], [A.walk, { tree: 0.7, ins: 0.08 }, 1.5], [A.zv54A4 + 3, { tree: 0.3, ins: 0.7, road: 0.3 }, 5], [A.village - 0.02, { stalls: 0.75, road: 0.6, ins: 0.35 }, 0.1], [A.zv54A5 + 2, { stalls: 0.4, road: 0.7, ins: 0.45 }, 4]],
          on: [[A.ry54A1 + 1, { tree: 0.7 }], [A.ds54A1 + 1, { tree: 0.6 }], [A.walk + 1, { feet: 0.9 }], [A.zv54A4 + 8.6, { up: 1, tree: 0.6, ins: 0, road: 0 }]],      // (home, all of them before the lens: what he thinks is said over their feet. The last: from where it stays. The insects are where they are, not here)
          sfx: [[end(A, 'zv54A1') + 0.03, 'u54ryin2', 0.8], [A.zv54A2 + 0.75, 'u54cloth1', 0.6], [end(A, 'zv54A2') + 0.02, 'u54ryout1', 0.8], [end(A, 'ry54A2') + 0.03, 'u54stool', 0.65, -0.5], shutter(end(A, 'zv54A5') + 0.1, 0.38, 0.4), [end(A, 'zv54A12') + 0.1, 'u54koel', 0.4, 0.4]]
        }, morning(A, A.zv54A13 - 0.28, A.zv54A14 - 0.27)),
        /* B · EVERYBODY STOP: he said it, and one hears that they do not. All that matters is behind him */
        endB: film(B, {
          under: [[0, { tree: 1 }, 0.3], [B.walk, { tree: 0.7 }, 1.5], [B.village - 0.02, { stalls: 0.55, road: 0.6, ins: 0.3 }, 0.1]],
          on: [[B.go + 6, { tree: 0.45 }], [B.zv54B3 + 1, { up: 1, tree: 0, feet: 0 }], [B.zv54B4 + 0.5, { tree: 0.7 }]],
          sfx: [[B.ry54B1 - 0.7, 'u54ryin1', 0.8], [end(B, 'rs54B1') + 0.02, 'u54cloth2', 0.65, 0.3], [B.zv54B3 + 1.6, 'u54stir', 0.75, 0.4], [B.zv54B4 - 0.58, 'u54zin', 0.7], [end(B, 'rs54B2') + 0.03, 'u54stool', 0.85, 0.5], shutter(end(B, 'zv54B5') + 0.08, 0.4, 0.4), [end(B, 'zv54B8') + 0.1, 'u54mynah', 0.35, -0.4]]
        }, morning(B, B.zv54B10 - 0.19, B.zv54B10 - 0.22)),
        /* C · WHAT DO YOU SEE: with every word there is less to hear but the boy */
        endC: film(C, {
          under: [[0, { tree: 1 }, 0.3], [C.walk, { tree: 0.7, ins: 0.08 }, 1.5], [C.village - 0.02, { stalls: 0.6, road: 0.6, ins: 0.3 }, 0.1], [C.ml54C1, { stalls: 0.4, road: 0.65, ins: 0.25 }, 1.2], [C.rs54C1, { stalls: 0.2, road: 0.7, ins: 0.2 }, 1.2]],
          on: [[1, { tree: 0.8 }], [C.ry54C1 + 1, { tree: 0.5 }], [C.ry54C2 + 0.5, { tree: 0.6 }], [C.ry54C2 + 2.4, { tree: 0.42 }], [C.ry54C2 + 3.7, { tree: 0.25 }], [C.up + 2, { up: 1, tree: 0, feet: 0 }], [C.zv54C3 + 1, { tree: 0.8 }], [C.zv54C5 + 1, { stalls: [0.1, 1], road: 0.8, ins: 0.3 }]],
          sfx: [[0.35, 'u54ryin2', 0.5], [end(C, 'ry54C1') + 0.03, 'u54stir', 0.5, 0.4], [end(C, 'ry54C3') + 0.03, 'u54stir', 0.8, -0.45, 0.92], [end(C, 'zv54C3') + 0.03, 'u54zout', 0.7], shutter(end(C, 'zv54C5') + 0.1, 0.4, 0.4), [end(C, 'zv54C8') + 0.05, 'u54koel', 0.45, 0.4]]
        }, morning(C, C.later + 0.02, C.zv54C9 - 0.22)),
        /* D · IT'S A TREE: the torches click on, and nothing. Then, between two of the boy's sentences, the tree's own sound is gone: it is not there any more. Uncle Benny's fall is in no picture: on Jason's face one hears it, and the breath after it */
        endD: film(D, {
          under: [[0, { tree: 1 }, 0.3], [end(D, 'ry54D1') + 0.25, {}, 0.1], [D.zv54D2 - 0.1, { tree: 0.5 }, 0.1], [D.js54D2, { tree: 0.25, ins: 0.25 }, 3], [D.village - 0.02, { stalls: 0.4, road: 0.7, ins: 0.4 }, 0.1]],
          on: [[D.bn54D1 + 0.5, { up: 1, tree: 0, feet: 0, voice: [0.7, 0.15, 0.9] }], [D.rs54D1 + 0.3, { feet: 0.6 }], [D.zv54D2 + 1, { feet: 0.7, voice: [0.6, 0.12, 0.8] }]],
          sfx: [...[[-0.3, 0.8, -0.4], [-0.12, 0.7, 0.3], [0.06, 0.8, -0.1], [0.2, 0.7, 0.5], [0.41, 0.75, -0.5]].map(([a, v, p], i) => [D.beams + a, 'u54torch', v, p, 0.94 + 0.04 * i]), [D.beams + 0.8, 'u54stir', 0.55, -0.2],
            [D.ry54D1 - 0.55, 'u54ryin2', 0.8], [end(D, 'ry54D1') + 0.02, 'u54ryfast', 0.8], [D.rs54D1 + 0.35, 'u54phone', 1, 0.35], [D.walk + 0.6, 'u54pant', 0.9, -0.15], shutter(end(D, 'ly54D2') + 0.1, 0.45, 0.4), [D.later + 0.1, 'u54mynah', 0.45, 0.4]]
        }, (() => { const m = morning(D, null, null); return { under: [...m.under.slice(0, 3), [D.later - 0.02, { day: [0.55, 0.3] }, 0.1], [end(D, 'zv54D9') - 1.2, { day: [0.15, 0.5] }, 2.6]], sfx: m.sfx }; })())      // (evening: mynahs going home; and the town goes down under his last word)
      }
    };
  };
  /* ONE FOOT AT A TIME, as it lands (src/people/steps.mjs): whoever walks near the lens, in slippers on the footway, barefoot on his tiles (his flat stands past x 150); each a little heavier or lighter than the next */
  const STEPS54 = { sounds: { path: ['u54st1', 'u54st2', 'u54st3', 'u54st4', 'u54st5'], tile: ['u54tl1', 'u54tl2', 'u54tl3'] }, on: (s) => (s.at[0] > 150 ? 'tile' : 'path'), vol: { path: 1.1, tile: 0.9 },
    pitch: { ryan: 1.05, lily: 1.1, rose: 1.12, meiling: 1.14, mala: 1.1, jason: 0.98, desmond: 0.95, benny: 0.9, ravi: 0.94, zavier: 0.9 } };
