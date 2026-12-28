  /* ================================================================ THE FILMS SHOT AGAIN (masters/v31.0/parts/z_shots.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style that was done in ep 5 chp 5, the cinematic framing, cinematography, finding angles, zoomed out, zoomed in, over the shoulder"; R295: "The shots
     must all make cinematic and storytelling sense ... trying to bring the story to life"). Each film as a cut list over the film itself, which runs on underneath untouched (src/films/shots.mjs has the language). THE STORY COMES FIRST: docs/V35.0-E5C3.md 7 has the chapter's grammar, each film's page and every picture's reason; `why` is that reason in a line.
     THE CHAPTER'S WORD IS HIS OWN, "welcome": a house lets one in or it does not. ONE PICTURE COMES BACK ALL THROUGH IT, the same to the centimetre (DOORIN): from inside a room, square to its door, dead still, the door opens and somebody stands in it. And she at the desk has one picture, the same in all four answers (HER).
     Two kinds of lens: with people it breathes as they do; the house's own does not (`hand: 0`). Beside the language's words a shot may say `light` (LIGHT53, below: this chapter carries no lamp to stand as a key, so a near picture turns the place's own three lights). */
  /* (28 Dec 2026: THE OPENING GOES LIVE FIRST, by itself: a film whose name is not in here is as it was, out of his own eyes; the others are switched on as each of them beats what is live) */
  const ON53 = ['open'];
  const SHOTS53 = (() => {
    const X = 0, LZ = 60, Z5 = -60, H0 = { hand: 0, float: 0 };
    /* THE PICTURE OF A WELCOME: room 304's corner (z0 0), 508's the same 68 metres on; `at` its door */
    const DOORIN = (z0) => Object.assign({ wide: [5.2, 1.3, -4.7 + z0], at: [1.0, 1.15, -5.5 + z0], fov: [62, 46], focus: null }, H0);
    /* and the house's own door, the hall's, seen the same way from where its lift is: square to it, dead still, so far off that the little house outside stands in the picture beside him (a phone's too); on a wide page along her counter, she at its end */
    const HALLIN = Object.assign({ wide: [[X - 0.6, 1.3, 51.6], [X - 2.0, 1.74, 51.6]], at: [[X + 1.42, 1.24, LZ + 2.5], [X - 1.72, 1.42, LZ + 2.5]], fov: [40, 32], focus: null }, H0);
    /* HER PICTURE, taken anew (a reader: "a head on a shelf"): from the end of her counter toward the door, along it, over its ledge: she from the hip up, and right by her head the end of the board where 508's hook is empty, its number over it. The same in the opening and in all four answers. (She stands a step nearer the board for it) */
    const HER = (t, why, turn = -28, o) => Object.assign({ t, wide: [X - 3.1, 1.74, LZ - 1.4], at: [[X - 4.585, 1.45, LZ - 4.56], [X - 4.585, 1.47, LZ - 4.56]], fov: [30, 22], focus: 'pim', out: ['zavier', 'desmond'], stand: { pim: [0, -1.05, turn] }, why }, o);
    /* ANOTHER KEY: 214, on her counter, under her lamp. Nothing else */
    const KEY = (t, why) => Object.assign({ t, wide: [X - 3.06, 1.80, LZ - 4.18], at: [X - 3.545, 1.386, LZ - 4.30], fov: [17, 13], focus: [X - 3.545, 1.386, LZ - 4.30], light: 'DESK', out: ['zavier', 'desmond', 'pim'], why }, H0);
    /* FROM ACROSS THE ROAD: the lit hall behind its glass */
    /* and the same place looking up first: THE WINDOW ON THE FIFTH FLOOR, a third of the picture wide, and from it all the way down the front of the house to the lit hall: the opening, and again in B */
    const FRONT = (t, starts, ends, why, o) => Object.assign({ t, wide: ACROSS.wide, at: [X + 1.40, 13.7, LZ + 2.6], fov: [36, 11.5], to: { at: ACROSS.at, fov: ACROSS.fov }, starts, ends, light: 'LOBBY', focus: null, hand: 0, float: 0, why }, o);
    /* HIS BACK, AT THE COUNTER, as he comes down again (C, D): the wall's white on his shoulders, his friend beside him seeing it, and she between the two */
    const BACK = (t, why) => ({ t, wide: [[X - 0.62, 1.88, LZ - 4.2], [X - 1.4, 1.80, LZ - 4.2]], at: [[X - 2.95, 1.20, LZ - 4.06], [X - 2.95, 1.26, LZ - 4.1]], fov: [66, 50], push: 1.03, focus: 'desmond', stand: { pim: [0, -0.5, 0] }, light: 'DESK', why });
    /* HIS FRIEND, PAST HIS SHOULDER, at the counter: from the hall's side, so far out that his own head never stands before that face */
    const PAST = (t, why) => ({ t, wide: [X - 2.15, 1.62, LZ - 2.8], at: [[X - 3.08, 1.46, LZ - 4.23], [X - 3.15, 1.46, LZ - 4.175]], fov: [44, 30], focus: 'desmond', light: 'DESK', why });
    /* THE CORRIDOR'S DEAD END, the house's own place: what it does to people is seen from here, dead still; and THE TWO OF THEM, from beside the black door: one a step behind the other */
    const DEAD = (t, o) => Object.assign({ t, wide: [X - 0.45, 1.55, Z5 - 16.75], at: [[X + 0.30, 1.32, Z5 - 11.0], [X + 0.1, 1.40, Z5 - 6.0]], fov: [72, 46], focus: null }, H0, o);
    const TWO = (t, o) => Object.assign({ t, wide: [X + 0.05, 1.60, Z5 - 14.8], at: [[X - 0.135, 1.55, Z5 - 13.6], [X - 0.15, 1.55, Z5 - 13.6]], fov: [56, 31], focus: 'zavier' }, o);
    const ACROSS = Object.assign({ wide: [X - 0.9, 1.55, LZ + 13.2], at: [[X - 0.2, 2.15, LZ - 2.0], [X - 0.9, 1.75, LZ - 2.0]], fov: [70, 44], focus: null }, H0);

    const SHOTS = {
      /* ---------------------------------------------------------------- EVERYBODY IS LET IN. A tired man at the end of a long day, door after door, in a house that asks nothing of him */
      open: (O) => [
        { t: 0, wide: [X - 11.0, 5.4, LZ + 9.8], at: [[X + 1.6, 4.4, LZ + 5.8], [X + 1.0, 5.0, LZ + 3.4]], fov: [64, 50], to: { eye: [X + 0.6, 0.5, LZ + 9.3], at: [[X + 3.14, 1.98, LZ + 4.09], [X + 2.79, 1.78, LZ + 3.88]], fov: [62, 56] }, starts: -0.6, ends: 6.3, focus: null, hand: 0.5,
          why: 'one take: the sleeping street from high up (his crane, R10); a man comes along it out of the dark, small and whole under its lamps, all that moves; and the lens comes down to him until it stands low behind him. He does not go in yet: he has stopped before a small lit house, and behind it is the big one, dark over its lit door. He greets whoever lives here first' },
        /* (WHAT THE PICTURES TELL UNDER HIS THREE LINES, and the words do not: one window is lit on the fifth floor, and it goes out as he looks up at it; on the board behind her every key of the fifth floor hangs but one, 508; in the lift the lamp of the fifth floor comes on by itself; and from the lift's side two feet come and pass under his shut door) */
        Object.assign({ t: 5.91, wide: [X + 2.50, 1.60, LZ + 4.22], at: [[X + 3.348, 1.53, LZ + 4.75], [X + 3.375, 1.565, LZ + 4.705]], fov: [40, 30], focus: 'zavier', light: 'BULBS', why: 'WHO SEES HIM FIRST: the little house. From beside its table, off his line, dead still: he has come up out of the dark to this lit door; his eyes go down to it before his head does; and his head goes down' }, H0),
        { t: 7.75, wide: [X + 3.0, 1.5, LZ + 5.55], at: [X + 3.41, 1.47, LZ + 3.95], fov: [48, 41], push: 1.05, out: ['zavier'], focus: [X + 3.42, 1.55, LZ + 3.95], why: 'before whom: a house of its own for what cannot be seen, with food and a light in it' },
        /* (HIS HANDS ARE UNDER THE PICTURE ON BOTH PAGES: before his chest and forward they tell nobody a wai (R17; MAIN, 28 Dec 2026). An upright page ends at 0.89 of the canvas, not at the words. It stands nearer there, his bowed head beside the marigolds; and as he lifts it the lens goes with him) */
        { t: 9.0, only: 'phone', wide: [X + 0.90, 1.60, LZ + 5.05], at: [X + 3.35, 1.774, LZ + 4.575], to: { at: [X + 3.35, 1.774, LZ + 4.745] }, starts: 2.05, ends: 3.0, fov: 30, focus: 'zavier', light: 'BULBS', why: 'guest and host, from the side, near: his head is down before it for a breath, his hands before his chest under the picture, the smoke of its incense goes up between them; its light swells a little; and he looks up. He is answered (the light: c_yfilm.js picOpen)' },
        { t: 9.0, only: 'desktop', wide: [X + 1.10, 1.60, LZ + 5.05], at: [X + 3.35, 1.65, LZ + 4.62], fov: 24.5, push: 1.04, focus: 'zavier', light: 'BULBS', why: 'guest and host, from the side, near: his head is down before it for a breath, his hands before his chest under the picture, the smoke of its incense goes up between them; its light swells a little; and he looks up. He is answered (the light: c_yfilm.js picOpen)' },
        Object.assign({ t: 12.05, wide: [[X + 0.55, 6.8, LZ + 19.5], [X - 2.3, 6.5, LZ + 18.0]], at: [[X + 0.55, 5.85, LZ + 2.5], [X - 2.3, 6.83, LZ + 2.5]], fov: [77, 67], focus: null, why: 'WHOSE WINDOW: the whole house from over the road, dead still, asleep; one window alight in all of it, on the fifth floor; he, small, at its foot, his head back, looking up at it. And it goes out' }, H0),
        { t: 13.75, wide: [X + 2.12, 1.70, LZ + 4.12], at: [[X + 3.24, 1.60, LZ + 4.78], [X + 3.289, 1.63, LZ + 4.69]], fov: [34, 26], push: 1.04, focus: 'zavier', light: 'BULBS', why: 'his face as it does: he has seen it. He waits for it to come on again. It does not; his eyes come down to the door' },
        Object.assign({ t: 14.98, wide: [[X - 4.90, 1.60, 55.5], [X - 4.88, 1.64, 54.9]], at: [[X - 2.213, 1.02, 59.717], [X - 2.53, 1.40, 59.3]], fov: [46, 36], focus: 'zavier', soft: 0.55, light: 'HALLDOOR', why: 'WHO LETS HIM IN: past her shoulder, dead still, she over her book: beyond the glass he comes out of the dark, pushes the house\'s own door, and is in; and her head comes up. The two of them in one picture' }, H0),
        { t: 18.0, wide: [[X - 2.6, 1.6, 56.9], [X - 2.5, 1.6, 56.95]], at: [[X - 4.5, 1.385, 56.36], [X - 4.5, 1.47, 55.98]], fov: [30, 23], focus: 'pim', out: ['zavier', 'desmond'], light: 'DESK', why: 'she knows him; she nods; and then her eyes leave him, and go to the board of keys' },
        Object.assign({ t: 19.35, wide: [X - 3.9, 2.0, LZ - 5.60], at: [[X - 4.94, 2.07, LZ - 5.615], [X - 4.94, 2.07, LZ - 5.53]], fov: [34, 22], focus: [X - 4.94, 2.15, LZ - 5.67], light: 'DESK', out: ['zavier', 'desmond', 'pim'], why: 'where they go: the fifth floor\'s row. Every key of it hangs there but one' }, H0),
        { t: O.lift + 0.67, wide: [[X - 0.40, 1.34, 3.50], [X - 0.46, 1.36, 3.50]], at: [[X + 0.08, 1.60, 4.62], [X + 0.02, 1.58, 4.62]], fov: [50, 40], push: 1.05, focus: 'zavier', light: 'CARD', why: 'a steel box, and nobody looking: he lets go. His back finds the wall, his head goes back against it, his eyes are up on the floors going by. How tired he is' },
        Object.assign({ t: O.lift + 1.61, wide: [X, 1.62, 4.86], at: [[X, 2.06, 3.34], [X, 2.12, 3.34]], fov: [50, 31], focus: [X, 2.24, 3.34], light: 'CARD', out: ['zavier'], why: 'what he sees over the doors: 2; his own floor, 3; and by itself the 5 lights up. Somebody up there wants the lift' }, H0),
        Object.assign({ t: O.lift + 2.8, wide: [X, 1.35, -15.8], at: [X, 1.45, 3.2], fov: [40, 26], focus: null, why: 'from the far end, dead still: black; a blade of light; a man in it; tube after tube wakes, from him toward us; and the last three, those over us, do not. He comes out of the light toward them' }, H0),
        /* (MAIN's reader, 28 Dec 2026: from further off it was two shoes and two arms. A longer lens on the same spot: the door is the frame of him, from his belt up: his arms hang, and are nothing to look at. He goes past; the lens does not go with him: it looks down, at the sill) */
        Object.assign({ t: O.room - 0.53, only: 'phone', light: 'WELCOME', why: 'THE PICTURE OF A WELCOME: the lamp is on; the door opens; he stands in it, his shoulders come down; he comes in, past us. This is how a room takes a man in. Behind him it falls shut by itself; and in the line of light under it two feet go by, and are gone' }, DOORIN(0), { at: [1.0, 1.60, -5.5], fov: 21, to: { at: [1.0, 0.44, -5.5], fov: 28 }, starts: 2.55, ends: 3.5 }),
        Object.assign({ t: O.room - 0.53, only: 'desktop', light: 'WELCOME', why: 'THE PICTURE OF A WELCOME: the lamp is on; the door opens; he stands in it, his shoulders come down; he comes in, past us. This is how a room takes a man in. Behind him it falls shut by itself; and in the line of light under it two feet go by, and are gone' }, DOORIN(0), { at: [1.0, 1.60, -5.5], fov: 20, to: { at: [1.0, 0.44, -5.5], fov: 27 }, starts: 2.85, ends: 3.75 }),
        { t: O.window - 0.29, wide: [7.15, 1.58, -3.6], at: [[5.1, 1.60, -4.155], [5.1, 1.58, -4.30]], fov: [34, 26], push: 1.05, focus: 'zavier', light: 'ATGLASS', hand: 0.35, why: 'he is at his window; he lifts his head, and sees it: tomorrow\'s temple, lit; it stands on the pane beside him' },
        { t: O.window + 1.96, eyes: true, why: 'and what he sees: the temple on its hill: what he came for' }
      ],

      /* ---------------------------------------------------------------- "IT DID NOT WELCOME ME." He opens a door as he has opened doors all night; it does not let him in; and what answers it is not he either */
      door: (T) => [
        { t: 0, eyes: true, why: '508. The card, the beep, the green lamp: the player has pressed it (R20). The door says yes' },
        Object.assign({ t: T.open - 0.24, light: 'DARK508', stand: { desmond: [-0.12, -3.22, -79] }, why: 'THE PICTURE OF A WELCOME, 304\'s to the centimetre, and no lamp in it: black; a line of light; it widens over the tiles to a bed. He stands in the door; a good step behind him his friend, who will come no nearer. We know what comes next in this picture. It does not come' }, DOORIN(-68)),
        { t: T.force - 0.24, eyes: true, why: 'it comes out at him: his own sight, forced open (R18, R24)' },
        { t: T.hit + 0.07, wide: [[X - 0.02, 0.34, Z5 - 16.5], [X - 0.22, 0.42, Z5 - 15.75]], at: [[X - 0.02, 1.24, Z5 - 13.4], [X + 0.02, 1.16, Z5 - 12.6]], fov: [72, 54], to: { eye: [[X - 0.04, 0.38, Z5 - 16.72], [X - 0.26, 0.46, Z5 - 15.98]] }, starts: 0.2, ends: 0.55, hand: 1.5, focus: null, why: 'THE BLOW, seen: from the corridor\'s floor, low and near: a man is thrown across it, his back meets the far wall and the breath goes out of him; his friend\'s arms are before his face; and over them the tubes die one after the other toward the lift: something has gone by. It has sent him back' },
        DEAD(T.hit + 1.35, { at: [[X + 0.30, 1.32, Z5 - 11.0], [X + 0.1, 0.92, Z5 - 9.0]], push: 1.08, light: 'DEEP5', why: 'from the dead end, dead still, slowly nearer: a door open on nothing; he bent against the far wall getting his breath; his friend comes back to him and stops short, and looks from him to the door; and behind them, how far it is to the one light left' }),
        Object.assign({ t: T.zv53d1 - 0.18, why: '"It did not welcome me": THE PICTURE OF A WELCOME a third time in the same night, and he is outside it: as far from the sill as a corridor lets him, under a tube that will not quite die, his friend at the picture\'s edge. He looks in. He is afraid, and ashamed to be' }, DOORIN(-68)),
        TWO(T.chant - 0.17, { push: 1.05, light: 'LIPS', why: 'the nearest face of the chapter: his lips begin without him, and he hears them. A step behind him, soft, his friend' }),
        { t: T.blow - 0.15, wide: [[X - 0.30, 1.54, Z5 - 14.95], [X - 0.15, 1.52, Z5 - 15.2]], at: [[X - 0.225, 1.50, Z5 - 13.6], [X + 0.16, 1.42, Z5 - 13.6]], fov: [48, 46], focus: 'zavier', light: 'GOLD0', why: 'from the side: his profile, and the breath that leaves it, gold, over to the black door; by its light one sees his face, and how black that is. The room swallows it' },
        DEAD(T.blow + 0.97, { push: 1.04, why: 'the dead end again: and tube after tube comes back, all the long way to the lift. Nobody has moved' }),
        TWO(T.zv53d2 + 2.2, { rack: [[1.15, 'desmond']], why: 'the two again, not cut: he has heard his own mouth ("they simply came out"); then what is sharp is the one behind him: "Brother...!" His friend is afraid of him too' }),
        { t: T.gather - 0.1, eyes: true, why: 'it gathers in the doorway again: the player\'s own eyes, and into play' }
      ],

      /* ---------------------------------------------------------------- THE SMALLEST ROOM IN THE HOUSE. The only one nobody can be chased out of; and one of the two has to say that he does not know */
      lift: (T) => [
        Object.assign({ t: 0, wide: [[X - 0.35, 1.1, Z5 - 15.6], [X - 0.30, 1.15, Z5 - 8.6]], at: [X, 1.35, Z5 + 3.2], fov: [34, 22], focus: null, light: 'OUT', why: 'from beside 508\'s door, dead still: the whole dark corridor, and at its far end a small bright box with two men in it. It closes to a line; the line goes. Then the tubes come on again, one by one, quietly. It does not come after them: it has what it wanted' }, H0),
        { t: 2.91, only: 'desktop', wide: [X + 0.02, 1.55, Z5 + 3.38], at: [X + 0.01, 1.48, Z5 + 4.6], fov: 58, push: 1.05, focus: null, light: 'CAR', why: 'two men side by side, a foot apart, their eyes on the doors, as people stand in any lift; and then one of them turns to the other. Only now does the fear come. He does not turn' },
        { t: 2.91, only: 'phone', wide: [X - 0.10, 1.52, Z5 + 2.42], at: [X + 0.005, 1.46, Z5 + 4.15], fov: 68, push: 1.0, focus: null, light: 'CAR', why: 'two men side by side, a foot apart, their eyes on the doors (the lens stands outside, where the doors are: nobody could stand so far off within), as people stand in any lift; and then one of them turns to the other. Only now does the fear come. He does not turn' },
        { t: T.zv53l2 - 0.2, wide: [[X + 0.74, 1.64, Z5 + 4.46], [X + 0.72, 1.62, Z5 + 3.50]], at: [[X - 0.308, 1.56, Z5 + 4.112], [X - 0.143, 1.555, Z5 + 4.334]], fov: [60, 34], push: 1.02, focus: 'zavier', light: 'CAR', why: 'past his friend\'s shoulder and ear: he is asked, and does not know, and says so; and at "it doesn\'t want us there" his eyes shut for a breath, and open' },
        { t: T.down, wide: [X + 0.0, 1.70, Z5 + 4.84], at: [X + 0.0, 1.86, Z5 + 3.2], fov: [72, 50], focus: [X, 2.2, Z5 + 3.36], light: 'CAR', why: 'from behind them: two heads, their two shapes in the steel, and over them the number coming down: with each one farther from it one may breathe' },
        { t: T.lobby, only: 'phone', wide: [X - 4.93, 1.62, LZ - 1.7], at: [X - 1.57, 1.25, LZ - 8.96], fov: 58, focus: null, hand: 0.4, light: 'LOBBY', stand: { pim: [0.2, -0.35, 0], desmond: [0.16, 0.15, 0] }, why: 'the first picture\'s other end: past her at her desk: the same bright box opens on an empty hall; she looks up from her book; and they come out of it' },
        { t: T.lobby, only: 'desktop', wide: [X - 4.95, 1.62, LZ - 2.0], at: [X - 0.9, 1.30, LZ - 9.0], fov: 36, focus: null, hand: 0.4, light: 'LOBBY', stand: { pim: [0, -0.35, 0], desmond: [0.16, 0.15, 0] }, why: 'the first picture\'s other end: past her at her desk: the same bright box opens on an empty hall; she looks up from her book; and they come out of it' }
      ],

      /* ---------------------------------------------------------------- A · ANOTHER KEY. The bravest thing he does all night is to ask at a desk for another room; and it is given to him without a word */
      endA: (T) => [
        { t: 0, wide: [[X - 0.1, 1.95, LZ - 0.3], [X - 1.1, 1.92, LZ - 1.3]], at: [[X - 2.95, 1.14, LZ - 3.2], [X - 3.9, 1.18, LZ - 4.1]], fov: [56, 46], push: 1.04, focus: null, why: 'three people and a counter: two backs, his friend half a step behind him like a boy who has brought his father; over it she, her keys, a small lit Buddha' },
        HER(T.zv53A1 + 1.71, 'at the number her eyes stop; they go to the board by her head, to the one empty hook under 508, and come back. She knows the room'),
        KEY(T.pm53A1 + 1.25, '"Two one four": ANOTHER KEY, on her counter, large and still. Nothing else: the whole ending is this'),
        { t: T.pm53A2 - 0.95, wide: [[X - 4.85, 1.94, LZ - 5.85], [X - 4.45, 1.76, LZ - 4.05]], at: [[X - 3.17, 1.42, LZ - 4.14], [X - 2.9, 1.48, LZ - 3.95]], fov: [44, 46], out: ['pim'], focus: null, light: 'DESKB', why: 'from her side of the counter, the key between: the two she says it to, side by side: "five oh eight I close tonight": one is glad, and one looks at the key' },
        { t: T.pm53A2 + 2.61, wide: [X + 4.30, 2.28, Z5 - 11.55], at: [[X + 4.22, 0.18, Z5 - 13.2], [X + 4.22, 0.22, Z5 - 13.25]], fov: [54, 40], focus: null, hand: 0, float: 0, light: 'DARK508', why: '508, from up under its ceiling, dead still: his bag on the tiles between the two beds, where he let it fall, the town\'s light round it. Nobody. Nothing moves. Something up there has his bag to look at, and that is all: left alone it is a room' },
        HER(T.pm53A2 + 6.61, 'she has said it. She is a woman at a desk again'),
        PAST(T.ds53A1 - 0.24, 'nearer than anybody so far, past his shoulder: he is frightened for his friend now'),
        { t: T.zv53A2 - 0.24, wide: [X - 2.32, 1.60, LZ - 4.62], at: [[X - 3.075, 1.55, LZ - 3.467], [X - 3.27, 1.55, LZ - 3.62]], fov: [40, 30], out: ['pim'], focus: 'zavier', light: 'DESKB', why: '"No. No need.": the bravest word of the night, said lightly' },
        Object.assign({ t: T.r214, wide: [[X - 0.62, 1.50, -4.50], [X - 0.55, 1.50, -4.62]], at: [X + 0.95, 1.40, -5.56], fov: [36, 27], focus: [X + 0.93, 1.65, -5.6], out: ['desmond'], light: 'HALL', why: 'past him: another number on a door; and it opens on a light' }, H0),
        Object.assign({ t: T.r214 + 1.15, light: 'ROOM214', why: 'THE PICTURE OF A WELCOME, 214: the light is on, his friend stands in it by a bed; he himself comes no further than the sill, and the door is shut softly from outside. Somebody has been let in' }, DOORIN(0)),
        { t: T.window, wide: [7.15, 1.58, -3.6], at: [[5.1, 1.60, -4.155], [5.1, 1.58, -4.30]], fov: [38, 29], to: { fov: [29, 22] }, starts: 0.4, ends: 9.2, focus: 'zavier', light: 'ATGLASS', hand: 0.35, why: 'the opening\'s picture again, his face at his window from outside the pane, the lit temple on the glass beside him; not cut: so slowly nearer. He has let it be, and may go to bed' },
        { t: T.dawn, wide: [X + 5.6, 1.5, LZ + 5.5], at: [[X + 3.0, 1.35, LZ + 4.80], [X + 3.0, 1.35, LZ + 4.72]], fov: [66, 40], push: 1.04, focus: null, stand: { zavier: [0.65, 0.42, 0], desmond: [-0.08, 0.40, 42] }, why: 'first light. She at the little house, her back to us, as he stood there last night; a little way off two men wait until she is done' },
        { t: T.ds53A4 - 0.1, wide: [X + 2.3, 1.6, LZ + 5.42], at: [[X + 1.30, 1.44, LZ + 4.168], [X + 1.47, 1.46, LZ + 4.05]], fov: [38, 28], focus: 'desmond', why: 'past his shoulder: he has lain awake with it, and asks by daylight' },
        { t: T.zv53A5 - 0.21, face: 'zavier', eye: [X + 1.15, 1.58, LZ + 3.75], x: [0.06, 0.2], key: null, fov: [34, 26], push: 1.05, out: ['desmond'], focus: 'zavier', light: 'DAWNFACE', why: 'the nearest face again, as in the night: his mouth is his own now, and shut. It hears the question. It chooses its words' },
        { t: T.walk - 0.25, wide: [X - 1.0, 1.6, LZ + 6.6], at: [[X + 14, 2.0, LZ + 4.3], [X + 14, 2.0, LZ + 5.6]], fov: [56, 44], to: { eye: [X - 1.2, 3.6, LZ + 6.8], at: [[X + 32, 5.4, LZ + 4.6], [X + 32, 5.4, LZ + 8.0]] }, focus: null, why: 'the street in the first light (R27): two backs going away down it, the lens rising behind them. The house stays where it is' }
      ],

      /* ---------------------------------------------------------------- B · COMPANY. The right warning at the wrong hour frightens more people than the room did; and so he opens his own door to them */
      endB: (T) => [
        { t: 0, wide: [[X - 0.1, 1.95, LZ - 0.3], [X - 1.1, 1.92, LZ - 1.3]], at: [[X - 2.95, 1.14, LZ - 3.2], [X - 3.9, 1.18, LZ - 4.1]], fov: [56, 46], push: 1.03, focus: null, why: 'three people and a counter' },
        HER(T.zv53A1 + 1.71, 'the number, her eyes, the empty hook: the same picture, the same answer without a word'),
        KEY(T.pm53A1 + 1.25, 'another key'),
        { t: T.phone, eyes: true, why: 'he types; it is read at once (R31): the player\'s own thumb' },
        { t: T.ly53B1 - 0.09, face: 'zavier', eye: [X + 3.72, 1.22, -4.38], x: [0.02, 0.08], key: null, fov: [40, 30], push: 1.05, focus: 'zavier', light: 'SCREEN', why: 'his face, lit from below by what he has sent: he hears what he has done' },
        { t: T.vn53B1 - 0.16, eyes: true, why: 'and they go on coming' },
        Object.assign({ t: T.ly53B2 - 0.29, light: 'WELCOME', why: 'THE PICTURE OF A WELCOME, and this time he is the one who opens: his back, a shut door, and in the line of light under it two small feet. He goes to it, draws it open, gives way with it; and in it, small, in her flip-flops, Auntie Lily' }, DOORIN(0)),
        { t: T.ly53B2 + 3.11, wide: [X + 1.5, 1.32, -5.42], at: [X + 0.12, 1.24, -5.5], fov: [36, 27], focus: 'lily', out: ['zavier'], light: 'HALL', why: 'she, at her own height: she says it to him as one says it to a son' },
        { t: T.lobby, wide: [X + 4.75, 1.9, LZ - 3.1], at: [[X + 2.56, 1.02, LZ - 3.81], [X + 2.5, 1.0, LZ - 4.1]], fov: [68, 48], push: 1.03, focus: null, light: 'ONEAM', why: 'the hall at one in the morning, from behind him: his back along the foot of it, the two on the sofa before him, and over them, standing, on this side of her counter for once, she: she makes Milo for the aunties' },
        { t: T.whisper - 0.12, face: 'zavier', eye: [X + 2.35, 1.22, LZ - 4.65], x: [-0.06, -0.14], key: null, fov: [38, 28], focus: 'zavier', light: 'ONEAMZ', why: 'his face bowed, his lips. In the night the words were for nobody; now they are for somebody' },
        { t: T.blow - 0.12, eyes: true, why: 'his breath, gold, over the one and the other (R29, R64); she thanks him' },
        FRONT(T.ds53B1 - 0.31, 1.0, 3.0, 'from across the road, the opening\'s take again, whole: the window on the fifth floor, dark; the hem of its curtain lifts, and falls. Then down the face of the house to the lit hall. There was one woman in it. There are four people now'),
        { t: T.dawn, wide: [[X + 2.40, 1.5, LZ + 5.88], [X + 2.30, 1.5, LZ + 6.0]], at: [[X + 1.28, 1.36, LZ + 4.24], [X + 1.30, 1.31, LZ + 4.2]], fov: [46, 38], focus: 'lily', why: 'morning: she is not frightened any more, so she is bossy again: past his shoulder, she looks up at him' },
        { t: T.ly53B3 + 2.8, wide: [X + 0.8, 1.52, LZ + 4.85], at: [X + 2.05, 1.55, LZ + 4.72], fov: [38, 28], focus: 'zavier', out: ['lily', 'desmond'], light: 'DAWNSIDE', why: 'he is told off, and she is right, and he knows it' },
        { t: T.zv53B2 - 0.43, wide: [X + 2.6, 1.6, LZ + 8.2], at: [X - 12, 1.7, LZ + 6.5], fov: [56, 44], focus: null, why: 'the street, and they in it, going to the van: he behind the others' }
      ],

      /* ---------------------------------------------------------------- C · HE ASKS (Chad's own: R45, R46, R53, R55, R59; and not a second longer, R35). "camera just keeps cutting so quickly" is the rule here. He goes back to a door that has thrown him out, and speaks to it politely */
      endC: (T) => [
        { t: 0, wide: [X + 0.2, 1.66, 49.45], at: [[X + 0.25, 1.46, 51.95], [X - 0.02, 1.48, 51.95]], fov: [56, 42], focus: 'desmond', stand: { zavier: [0.22, 0.16, -102], desmond: [-0.05, 2.0, -98] }, why: '"Brother, you\'re going back?": past his shoulder out of the lift: his friend stands in the light of the hall' },
        { t: T.zv53C1 - 0.26, wide: [X + 0.28, 1.5, 52.15], at: [X - 0.03, 1.52, 50.3], fov: [40, 30], out: ['desmond'], stand: { zavier: [0.22, 0.10, -104] }, focus: 'zavier', light: 'CARL', why: '"Wait for me here": what his friend sees, D\'s picture to the centimetre: here he looks at his friend for as long as there is anything to see. He is afraid, and he goes; and the doors draw together between the two' },
        { t: T.up, wide: [X + 0.32, 1.74, Z5 + 4.80], at: [[X - 0.36, 1.60, Z5 + 0.2], [X - 0.04, 1.82, Z5 + 0.2]], fov: [66, 52], hand: 1.2, focus: null, light: 'DIM5', stand: { zavier: [0.10, -0.42, 0] }, why: 'behind him in the car, by somebody who does not want to come: the doors open on that corridor; he goes; the lens stays where it is, breathing, and lets him get small (R45: "show him walking out of the lift")' },
        { t: T.out + 3.0, with: 'zavier', from: 'behind', as: 'said', far: 1.55, up: 0.08, y: [-0.42, 0], aside: [0.24, 0.42], fov: [64, 50], hand: 1.6, focus: null, light: 'DIM5', why: 'then along behind him after all, near, at his pace, not cut (R45: "with camera bobbing naturally")' },
        { t: T.near - 0.1, wide: [[X + 0.22, 1.52, Z5 - 14.9], [X + 0.10, 1.50, Z5 - 15.2]], at: [[X + 0.915, 1.52, Z5 - 10.96], [X + 0.42, 1.50, Z5 - 11.0]], fov: [62, 33], hand: 0.5, focus: 'zavier', light: 'DIM5F', why: '508, and the man who comes to it: from beyond that door: its number on the wall, the black beside it; he has stopped under the tube that is failing, looks up at it, and comes on' },
        Object.assign({ t: T.door - 1.3, why: 'THE PICTURE OF A WELCOME, 508, the same: nothing; then he, in the door; and he stops there, and asks' }, DOORIN(-68)),
        { t: T.zv53C2 + 3.28, eyes: true, why: 'the player\'s own eyes, one take, as Chad has it: the beds, the pane, the one that goes down as if somebody sat, the whisper, the wail; and it comes' },
        { t: T.hit + 0.07, wide: [[X - 0.45, 0.36, Z5 - 10.15], [X - 0.62, 0.42, Z5 - 11.35]], at: [[X + 0.05, 0.84, Z5 - 13.55], [X + 0.12, 0.90, Z5 - 13.6]], fov: [69, 54], hand: 1.3, focus: null, why: 'IT PUTS HIM OUT, seen: from the floor beside the far wall, looking at the black door: he comes out of it backwards, off his feet, into the wall by us, and sits down hard along it' },
        { t: T.sit + 0.35, eyes: true, why: 'his own eyes where he sits: the door goes to by itself, slowly, and falls shut' },
        { t: T.slam + 0.75, wide: [[X + 0.44, 0.55, Z5 - 10.0], [X + 0.45, 0.52, Z5 - 10.9]], at: [[X - 0.08, 0.80, Z5 - 13.5], [X - 0.15, 0.74, Z5 - 13.5]], fov: [68, 42], push: 1.04, focus: 'zavier', hand: 0.4, why: 'and he, on the floor of a corridor whose lights are going, before a shut door' },
        BACK(T.lobby, 'what becomes of him: his back, white with the wall\'s dust, at her counter; his friend beside him, seeing it; and she looks up'),
        HER(T.pm53C1 + 1.1, '"Your room also want to change?": her picture; she has asked nothing else'),
        { t: T.zv53C3 - 0.24, face: 'zavier', eye: [X - 3.95, 1.60, LZ - 4.05], x: [-0.04, -0.04], key: null, fov: [43, 33], focus: 'zavier', light: 'DESKZ', why: '"No. I\'m okay." He is not' },
        { t: T.after, wide: [X + 0.10, 1.52, 51.42], at: [[X, 1.55, 53.75], [X - 0.12, 1.55, 53.75]], fov: [37, 30], push: 1.12, hand: 0.4, focus: 'zavier', why: 'HIS FACE, from the lift\'s side: the empty hall by night; he comes to its shut doors and stands; and the number over them begins to climb by itself, its red on his face, his eyes going up with it: 2, 3, 4, 5' },
        { t: T.zv53C7 - 0.79, wide: [X + 0.1, 1.60, LZ - 4.6], at: [X, 2.05, 51.1], fov: [48, 34], push: 1.05, focus: null, why: '"I should have just walked away": from behind him: he, and the 5 over his head' }
      ],

      /* ---------------------------------------------------------------- D · HE DOES NOT ASK (Chad's own: R36, R44, R52, R54, R60). The picture of a welcome, and he walks straight through it */
      endD: (T) => [
        { t: 0, wide: [X + 0.2, 1.66, 49.45], at: [[X + 0.25, 1.46, 51.95], [X - 0.02, 1.48, 51.95]], fov: [56, 42], focus: 'desmond', stand: { zavier: [0.22, 0.16, -102], desmond: [-0.05, 2.0, -98] }, why: '"Brother, please, don\'t...": past his shoulder out of the lift' },
        { t: T.zv53D1 - 0.25, wide: [X + 0.28, 1.5, 52.15], at: [X - 0.03, 1.52, 50.3], fov: [40, 30], out: ['desmond'], stand: { zavier: [0.22, 0.10, -104] }, focus: 'zavier', light: 'CARL', why: 'what his friend sees: he is not looking at him; he is looking up at the number; and the doors shut on a face that is quite sure' },
        { t: T.up, with: 'zavier', from: 'before', as: 'said', far: [2.3, 1.9], up: -0.02, y: [-0.5, 0], aside: [0.1, 0.35], fov: [42, 38], hand: 1.2, focus: 'zavier', light: 'DIM5F', why: 'the doors that shut on that face open on it again, five floors up; and before him, going backwards from him all the way: his face, low in the picture; and over his head the tubes go out one after the other, and he does not see it. (In C somebody went with him. Here he drives us before him)' },
        { t: T.out + 5.98, with: 'zavier', from: 'behind', as: 'said', far: [1.55, 1.4], up: 0.10, y: [-0.36, -0.04], aside: [0.30, 0.42], fov: [54, 44], hand: 1.4, focus: null, light: 'DIM5', why: 'over his shoulder: 508 on the wall, the black door beside it. He does not slow' },
        Object.assign({ t: T.room - 1.0, why: 'THE PICTURE OF A WELCOME, the same: he does not stop in the door. He comes straight through it, blowing' }, DOORIN(-68)),
        { t: T.room + 1.75, eyes: true, why: 'the player\'s own eyes in the room' },
        { t: T.zv53D2 - 0.27, wide: [X + 3.62, 1.52, Z5 - 13.05], at: [X + 2.5, 1.55, Z5 - 12.6], fov: [42, 32], focus: 'zavier', light: 'DARKFACE', why: '"It\'s quiet." Then something cold begins to flicker on the side of his face, and he turns his head: the room answers' },
        { t: T.tv + 0.75, eyes: true, why: 'the television, on by itself; it dies' },
        Object.assign({ wide: [X + 5.35, 1.4, Z5 - 13.2], at: [X + 1.6, 1.25, Z5 - 12.9], fov: [62, 46], focus: null, t: T.tvoff + 0.72, light: 'DARKROOM', why: 'from the window, where IT is, dead still: he stands in the middle of the dark, the door behind him, and shouts. Something breathes behind him: he turns round, and has his back to us' }, H0),
        { t: T.strike + 0.05, eyes: true, why: 'it comes (R52)' },
        Object.assign({ t: T.thrown + 0.07, wide: [X - 0.42, 1.60, Z5 - 16.8], at: [[X + 0.26, 0.98, Z5 - 12.2], [X + 0.12, 0.52, Z5 - 11.0]], fov: [72, 48], focus: null, why: 'IT THROWS HIM, seen: from the dead end, dead still, as the house sees it: a man flies out of a door; the wall; the floor' }, H0),
        { t: T.floor + 0.55, eyes: true, why: 'his own eyes where he lies: the corridor on its side; the door slams (R52)' },
        Object.assign({ t: T.slam + 0.56, wide: [X - 0.42, 1.60, Z5 - 16.8], at: [[X + 0.26, 0.98, Z5 - 12.2], [X + 0.12, 0.52, Z5 - 11.0]], fov: [72, 48], focus: null, why: 'the same place, the same stillness: he lies there; the lights go, one after the other. Nothing else moves' }, H0),
        BACK(T.lobby, '"What happened up there?": his back, white with the wall\'s dust; his friend has seen it'),
        { t: T.zv53D4 - 0.25, face: 'zavier', eye: [X - 2.95, 1.50, LZ - 4.66], x: [-0.06, -0.24], y: [0.2, 0.3], key: null, fov: [38, 30], out: ['desmond'], focus: 'zavier', light: 'DESKZ', why: '"It threw me out": what his friend sees: a face that was so sure' },
        PAST(T.zv53D4 + 1.45, '"Straight into the wall": on the one who hears it'),
        HER(T.pm53D1 - 0.2, '"Five oh eight I lock already": the same picture: she had done it before he came down'),
        { t: T.morning, wide: [[X + 0.69, 1.62, LZ + 4.14], [X + 0.62, 1.62, LZ + 4.34]], at: [[X + 1.884, 1.53, LZ + 4.605], [X + 2.0, 1.55, LZ + 4.58]], fov: [46, 34], push: 1.06, focus: 'zavier', light: 'PALE', why: 'past his friend\'s shoulder, in the grey light: the face he is asked about: "You look very pale"; and he says that he is okay' },
        { t: T.street, wide: [X - 0.9, 0.35, LZ + 13.9], at: [[X + 0.3, 5.6, LZ + 2.6], [X + 0.3, 3.8, LZ + 2.6]], fov: [73, 55], push: 1.03, stand: { zavier: [0, -1.0, 0] }, focus: null, why: 'from the road, low, behind him: he looks up at it, and it is very large' },
        Object.assign({ t: T.street + 9.4, wide: [X + 1.4, 13.7, LZ + 3.1], at: [X - 0.6, 0.6, LZ + 8.6], fov: [40, 30], focus: null, stand: { zavier: [0, -1.0, 0] }, why: 'FROM THE FIFTH FLOOR, down on him, dead still: a small man in a road, looking up. It is he who looks away; he goes' }, H0),
        Object.assign({ t: T.zv53D8 - 0.21, wide: [X + 0.6, 5.4, LZ + 9.6], at: [X + 1.4, 13.7, LZ + 2.6], fov: [30, 22], focus: null, why: 'the window: on "the hard way" its light goes out' }, H0),
        { t: T.zv53D8 + 3.2, face: 'zavier', eye: [X - 0.6, 1.62, LZ + 7.4], x: [0, 0.1], y: [0.12, 0.12], key: null, fov: [17, 12], hand: 0.5, focus: 'zavier', light: 'PALE', why: 'and he, down the street: he had looked back. He has seen it. He goes' }
      ]
    };

    /* a film's list as this screen shows it, and which picture stands at t (the chapter's own films ask, c_yfilm.js: what presses on his sight belongs to his own eyes alone) */
    const CLOCK = () => ({ open: OP53, door: DR53, lift: LF53, endA: END53.A, endB: END53.B, endC: END53.C, endD: END53.D }), kept = {};
    const listOf = (name) => { const T = CLOCK()[name]; return ON53.includes(name) && SHOTS[name] && T ? SHOTS[name](T) : null; };
    function at(name, t, narrow) { const k = name + (narrow ? ':p' : ':d'); let L = kept[k]; if (L === undefined) { L = listOf(name); L = kept[k] = L ? L.filter(q => !q.only || (q.only === 'phone') === !!narrow).sort((a, b) => a.t - b.t) : null; } if (!L) return null; let c = null; for (const q of L) { if (q.t > t + 1e-6) break; c = q; } return c; }
    return { of: listOf, at, eyes: (name, t, narrow) => { const q = at(name, t, narrow); return !q || !!q.eyes; } };
  })();

  /* THE LIGHT OF A NEAR PICTURE: the place's own preset with its three lights turned (nothing added: v15.1), so a face is lit by where it is going. Its background's colour stays the place's own, by which the world knows where the lens is (b_world.js worldTick) */
  const LIGHT53 = (() => { const of = (base, o) => Object.assign({}, PRESETS[base], o), mix = (a, b, k) => Object.assign({}, k < 0.5 ? a : b, { hemi: [b.hemi[0], b.hemi[1], a.hemi[2] + (b.hemi[2] - a.hemi[2]) * k], key: [b.key[0], a.key[1] + (b.key[1] - a.key[1]) * k, b.key[2], b.key[3], b.key[4]], fill: [b.fill[0], a.fill[1] + (b.fill[1] - a.fill[1]) * k] });
    const OUT = of('HALLOUT', { hemi: [0xc8d4e8, 0x1c1c1e, 0.055], key: [0xf0f6ff, 0.03, 0.2, 3.0, 0.1], fill: [0x6a7884, 0.02] });
    const deep = (k) => of('HALLOUT', { hemi: [0xc8d4e8, 0x1c1c1e, 0.055 + 0.145 * k], key: [0xe6efff, 0.95 * k, 0.0, 0.9, 1.6], fill: [0x6a7884, 0.02 + 0.07 * k] });
    const L = {
      /* the small bulbs under the little house's eaves and along its rail, before him and a little below his eyes; the street round him left dark (and as it answers him, in six steps: BULBS1 to BULBS6, below) */
      BULBS: of('STREET', { hemi: [0xe8b480, 0x5a3e20, 0.34], key: [0xffc27a, 1.15, -0.55, 0.05, -1.0], fill: [0x5a6aa0, 0.26] }),
      /* the lift's own ceiling, a hand's breadth over their heads and a little before them */
      CAR: of('HALL', { hemi: [0xe6ecf4, 0x4a4a4c, 0.5], key: [0xf4f6f4, 0.95, 0.25, 2.2, -0.9], fill: [0x90a0a8, 0.2] }),
      /* the lamp between the beds, from the right of whoever stands in the door and low */
      /* the same lamp, for a face turned away from the doors */
      CARD: of('HALL', { hemi: [0xe6ecf4, 0x4a4a4c, 0.5], key: [0xf4f6f4, 0.9, -0.9, 1.5, 0.9], fill: [0x90a0a8, 0.2] }),
      /* the fifth floor with one tube left, the one by the lift: from behind whoever looks at 508 */
      DEEP5: deep(1), DEEP51: deep(0.2), DEEP52: deep(0.4), DEEP53: deep(0.6), DEEP54: deep(0.8),      /* (it comes as the eye gets used to it: five steps) */
      /* so near a face in that dark: what little there is comes from beside the lens */
      LIPS: of('HALLOUT', { hemi: [0xc8d4e8, 0x202022, 0.13], key: [0xe4ecfa, 0.92, 1.7, 0.8, -0.7], fill: [0x6a7884, 0.05] }),
      OUT,
      /* the same corridor with its people in it: half its light, the rest the tubes' own */
      DIM5: mix(OUT, PRESETS.HALL, 0.42),
      /* the same, on a face that comes toward us under it: the tubes before him are still on, and what he goes to is what lights him */
      DIM5F: Object.assign({}, mix(OUT, PRESETS.HALL, 0.42), { key: [0xe8f0ff, 0.72, 0.3, 1.5, -1.3] }),
      /* at her desk by night: the lamp on it, low, from her side; and from the hall's, for whoever has his back to it */
      DESK: of('LOBBY', { hemi: [0xffe6c8, 0x4a3e34, 0.52], key: [0xffe0b8, 0.8, 0.5, 1.2, 1.2], fill: [0x7a88b0, 0.16] }),
      DESKZ: of('LOBBY', { hemi: [0xffe6c8, 0x4a3e34, 0.5], key: [0xffdcb0, 0.95, -1.4, 0.9, -1.0], fill: [0x7a88b0, 0.16] }),
      /* the same desk's lamp, on somebody who stands with his back to the glass and is looked at from the hall's side */
      DESKB: of('LOBBY', { hemi: [0xffe6c8, 0x4a3e34, 0.5], key: [0xffdcb0, 0.95, -0.35, 0.9, -1.3], fill: [0x7a88b0, 0.16] }),
      /* the first light, low, down the street from behind the lens, on a face near it (A, B); and before the sun, on one who has not slept (D) */
      DAWNFACE: of('DAWN', { hemi: [0xb8c6e4, 0x4a4442, 0.62], key: [0xffd6a8, 0.85, -0.55, 0.45, -1.1], fill: [0x8a98b8, 0.2] }),
      DAWNSIDE: of('DAWN', { hemi: [0xb8c6e4, 0x4a4442, 0.62], key: [0xffd6a8, 0.9, -1.2, 0.5, 0.15], fill: [0x8a98b8, 0.2] }),
      PALE: of('DAWN', { hemi: [0xb4c4e4, 0x44484e, 0.72], key: [0xcfdcf4, 0.6, -1.1, 0.7, -0.3], fill: [0x7a88a8, 0.2] }),
      /* into the hall's lift from outside it */
      CARL: of('LOBBY', { hemi: [0xe6ecf4, 0x4a4a4c, 0.5], key: [0xf4f6f4, 0.9, 0.35, 1.7, 1.1], fill: [0x90a0a8, 0.2] }),
      /* 214: its ceiling light, plain and white */
      ROOM214: of('ROOM', { hemi: [0xfff4e4, 0x5a5048, 0.78], key: [0xfff2dc, 0.6, 0.5, 2.6, 0.2], fill: [0x90a0b8, 0.2] }),
      /* a telephone held low before a face in a room with its lamp on */
      SCREEN: of('ROOM', { hemi: [0xffd0a0, 0x3a3030, 0.26], key: [0xcfe0ff, 1.0, 0.35, -0.75, -1.0], fill: [0xffb070, 0.16] }),
      /* the hall after midnight: one corner of it lit */
      ONEAM: of('LOBBY', { hemi: [0xffdcb4, 0x3a302a, 0.36], key: [0xffd09a, 0.55, 0.9, 2.2, 0.5], fill: [0x5a6a98, 0.16] }),
      ONEAMZ: of('LOBBY', { hemi: [0xffdcb4, 0x4a3a30, 0.36], key: [0xffd09a, 0.85, -1.2, 1.1, -0.7], fill: [0x5a6a98, 0.14] }),
      /* 508 by night: what light there is comes in at its window */
      DARKFACE: of('DARK508', { hemi: [0x98a4c4, 0x181820, 0.12], key: [0xb8c6e8, 0.34, 1.6, 0.9, -0.5], fill: [0x4a5468, 0.04] }),
      DARKROOM: of('DARK508', { hemi: [0x98a4c4, 0x14141a, 0.13], key: [0xb8c6e8, 0.55, 1.8, 0.6, -0.35], fill: [0x4a5468, 0.05] }),
      TVFACE: of('TV508', { hemi: [0xb8c8ff, 0x141822, 0.16], key: [0xc8d8ff, 0.85, 0.7, 0.2, 1.1], fill: [0x5a6a88, 0.05] }),
      /* the hall's lights over its door, from the hall's side, on whoever comes in out of the dark */
      HALLDOOR: of('LOBBY', { hemi: [0xffe6c8, 0x4a3e34, 0.60], key: [0xffe0b8, 1.15, -0.45, 0.75, -1.3], fill: [0x7a88b0, 0.14] }),
      /* at his window by night, the lamp of his room behind him and to the picture's right, the lit temple's light on his face, faint */
      ATGLASS: of('ROOM', { hemi: [0xffd8b0, 0x3a2c24, 0.30], key: [0xffc484, 0.8, -0.2, 0.2, -1.5], fill: [0xffe6c0, 0.3] }),
      WELCOME: of('ROOM', { hemi: [0xffd0a0, 0x4a3426, 0.42], key: [0xffc082, 1.05, 2.4, 0.75, -0.7], fill: [0x8088a8, 0.1] })
    };
    /* the tube over 508's door that will not quite die, on whoever stands outside looking in: from over his brow, on the lift's side */
    for (const [n, k] of [['SILL', 1], ['SILLLOW', 0.34]]) L[n] = of('DARK508', { hemi: [0xa8b4d0, 0x181820, 0.10 + 0.08 * k], key: [0xdfe8ff, 0.95 * k, 0.75, 0.85, 0.9], fill: [0x4a5468, 0.04] });
    /* his own breath's light on his face, as it leaves it */
    for (let i = 0; i <= 4; i++) L['GOLD' + i] = of('HALLOUT', { hemi: [0xc8d4e8, 0x202022, 0.13 + 0.015 * i], key: [i ? 0xffbe5a : 0xe4ecfa, i ? 0.35 + 0.28 * i : 0.45, 1.5, -0.12, -0.35], fill: [0x6a7884, 0.05] });
    /* the hall by night on one who stands before its lift: the counter's lamp far to his side; and the red number over the doors, a little more of it with every floor */
    for (let i = 1; i <= 5; i++) L['NUM' + i] = of('LOBBY', { hemi: [0xffdcb4, 0x2c2622, 0.40], key: [0xff8060, 0.10 + 0.045 * i, 0.05, 0.75, -1.1], fill: [0xffc890, 0.36] });
    /* (his breath's sparks on the faces of the two on the sofa) */
    for (let i = 0; i <= 4; i++) L['ONEAMG' + i] = of('LOBBY', { hemi: [0xffdcb4, 0x3a302a, 0.36], key: [i ? 0xffc878 : 0xffd09a, 0.55 + 0.13 * i, 1.3, 0.35, 0.35], fill: [0x5a6a98, 0.16] });
    /* (a corridor whose tubes wake one by one: from none of eight to all) */
    for (let i = 0; i <= 8; i++) L['WAKE' + i] = i < 8 ? mix(OUT, PRESETS.HALL, 0.75 * i / 8) : PRESETS.HALL;
    /* (and the little house's light on him as it answers his bow) */
    for (let i = 1; i <= 6; i++) L['BULBS' + i] = Object.assign({}, L.BULBS, { hemi: [L.BULBS.hemi[0], L.BULBS.hemi[1], 0.34 + 0.012 * i], key: [L.BULBS.key[0], 1.15 + 0.06 * i, ...L.BULBS.key.slice(2)] });
    return L; })();
