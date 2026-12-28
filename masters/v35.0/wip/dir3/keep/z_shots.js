  /* ================================================================ THE FILMS SHOT AGAIN (masters/v31.0/parts/z_shots.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style that was done in ep 5 chp 5, the cinematic framing, cinematography, finding angles, zoomed out, zoomed in, over the shoulder"; R295: "The shots
     must all make cinematic and storytelling sense ... trying to bring the story to life"). Each film as a cut list over the film itself, which runs on underneath untouched (src/films/shots.mjs has the language). THE STORY COMES FIRST: docs/V35.0-E5C3.md 7 has the chapter's grammar, each film's page and every picture's reason; `why` is that reason in a line.
     THE CHAPTER'S WORD IS HIS OWN, "welcome": a house lets one in or it does not. ONE PICTURE COMES BACK ALL THROUGH IT, the same to the centimetre (DOORIN): from inside a room, square to its door, dead still, the door opens and somebody stands in it. And she at the desk has one picture, the same in all four answers (HER).
     Two kinds of lens: with people it breathes as they do; the house's own does not (`hand: 0`). Beside the language's words a shot may say `light` (LIGHT53, below: this chapter carries no lamp to stand as a key, so a near picture turns the place's own three lights). */
  const SHOTS53 = (() => {
    const X = 0, LZ = 60, Z5 = -60, H0 = { hand: 0, float: 0 };
    /* THE PICTURE OF A WELCOME: room 304's corner (z0 0), 508's the same 68 metres on; `at` its door */
    const DOORIN = (z0) => Object.assign({ wide: [5.2, 1.3, -4.7 + z0], at: [1.0, 1.15, -5.5 + z0], fov: [62, 46], focus: null }, H0);
    /* and the house's own door, the hall's, seen the same way from where its lift is: square to it, dead still, so far off that the little house outside stands in the picture beside him (a phone's too) */
    const HALLIN = Object.assign({ wide: [X - 0.6, 1.3, 51.6], at: [[X + 1.42, 1.24, LZ + 2.5], [X + 0.93, 1.3, LZ + 2.5]], fov: [46, 28], focus: null }, H0);
    /* HER PICTURE: she at her desk and, by her head, the board where the keys hang; one key's hook is empty. The same in all four answers, and she never asks why. (She stands a step nearer the board for it: from where he stands the two cannot be seen together on a phone) */
    const HER = (t, why) => ({ t, wide: [X - 2.4, 1.6, LZ - 2.5], at: [[X - 4.4, 1.2, LZ - 4.6], [X - 4.42, 1.25, LZ - 4.59]], fov: [40, 30], focus: 'pim', out: ['zavier', 'desmond'], stand: { pim: [0, -0.9, -25] }, why });
    /* FROM ACROSS THE ROAD: the lit hall behind its glass */
    const ACROSS = Object.assign({ wide: [X - 0.9, 1.55, LZ + 13.2], at: [[X - 0.2, 2.15, LZ - 2.0], [X - 0.9, 1.75, LZ - 2.0]], fov: [70, 44], focus: null }, H0);

    const SHOTS = {
      /* ---------------------------------------------------------------- EVERYBODY IS LET IN. A tired man at the end of a long day, door after door, in a house that asks nothing of him */
      open: (O) => [
        { t: 0, wide: [X - 11.0, 5.2, LZ + 9.8], at: [[X + 1.6, 5.8, LZ + 5.6], [X + 1.0, 5.8, LZ + 2.8]], fov: [66, 50], to: { eye: [X + 0.6, 0.5, LZ + 9.3], at: [[X + 3.14, 1.98, LZ + 4.09], [X + 2.79, 1.78, LZ + 3.88]], fov: [62, 56] }, starts: -1.0, ends: 6.9, stand: { zavier: [0.2, 0.1, 0] }, focus: null, hand: 0.5,
          why: 'one take: the sleeping street from high up (his crane, R10); a man walks out of the dark through a lamp\'s light, all that moves; and the lens comes down after him until it stands low behind him. He does not go in yet: he has stopped before a small lit house, and behind it is the big one, dark over its lit door. He greets whoever lives here first' },
        { t: 7.9, wide: [X + 3.0, 1.5, LZ + 5.55], at: [X + 3.41, 1.47, LZ + 3.95], fov: [48, 41], push: 1.07, out: ['zavier'], focus: [X + 3.42, 1.55, LZ + 3.95], why: 'what he sees: a house of its own for what cannot be seen, with food and a light in it' },
        { t: 10.6, wide: [[X - 2.0, 1.5, LZ + 4.7], [X - 1.2, 1.5, LZ + 4.6]], at: [[X + 3.3, 1.35, LZ + 4.38], [X + 3.3, 1.5, LZ + 4.36]], fov: [42, 30], push: 1.04, focus: 'zavier', light: 'BULBS', why: 'guest and host, the two of them whole, from the side: his face for the first time, warm in its lights; his head goes down before it, stays down for a breath, and comes up' },
        { t: 13.1, wide: ACROSS.wide, at: [[X + 0.7, 11.6, LZ + 2.6], [X + 0.6, 11.3, LZ + 2.6]], fov: [58, 44], to: { at: ACROSS.at, fov: ACROSS.fov }, starts: 1.5, ends: 3.9, light: 'LOBBY', focus: null, hand: 0, float: 0,
          why: 'he has looked up: from over the road, dead still, a tall cheap house full of strangers. Behind a curtain on the fifth floor the light sinks. Then all the way down its face, floor by floor, to the lit hall and one woman at a counter, right under it; and he goes along the pavement to its door' },
        Object.assign({ t: 17.2, light: 'HALLDOOR', why: 'THE PICTURE OF A WELCOME, the first of them: from inside, before the house\'s own door, dead still: the dark street, the little house\'s gold in it; he pushes the door and comes in, and nods to her at her desk. The house has let him in' }, HALLIN),
        { t: O.lift + 0.66, only: 'phone', wide: [X + 0.66, 2.0, 4.82], at: [X - 0.2, 1.64, 3.5], fov: 77, push: 1.03, focus: null, light: 'CAR', stand: { zavier: [-0.3, -0.32, 0] }, why: 'a steel box with a man in it, from its top corner; over its doors the number: how one is told here where one is' },
        { t: O.lift + 0.66, only: 'desktop', wide: [X + 0.66, 1.98, 4.82], at: [X - 0.36, 1.66, 3.55], fov: 64, push: 1.03, focus: null, light: 'CAR', stand: { zavier: [-0.42, -0.2, 0] }, why: 'a steel box with a man in it, from its top corner; over its doors the number: how one is told here where one is' },
        Object.assign({ t: O.lift + 2.8, wide: [X, 1.35, -15.8], at: [X, 1.45, 3.2], fov: [40, 30], focus: null, why: 'from the far end, dead still: black; a blade of light; a man in it; then tube after tube wakes, toward him' }, H0),
        Object.assign({ t: O.room - 0.54, light: 'WELCOME', why: 'THE PICTURE OF A WELCOME, the second: the lamp is on; the door opens; he stands in it, his shoulders come down; he comes in, past us; it closes behind him. This is how a room takes a man in' }, DOORIN(0)),
        { t: O.window - 0.8, wide: [7.15, 1.58, -3.6], at: [[5.1, 1.60, -4.155], [5.1, 1.58, -4.30]], fov: [34, 26], push: 1.05, focus: 'zavier', light: 'ATGLASS', hand: 0.35, why: 'his face, from outside the glass, as he sees it: tomorrow\'s temple, lit, and it stands on the pane beside him' },
        { t: O.window + 1.1, eyes: true, why: 'and what he sees: the temple on its hill: what he came for' }
      ],

      /* ---------------------------------------------------------------- "IT DID NOT WELCOME ME." He opens a door as he has opened doors all night; it does not let him in; and what answers it is not he either */
      door: (T) => [
        { t: 0, eyes: true, why: 'the card, the beep, the green lamp: the player has pressed it (R20). The door says yes' },
        Object.assign({ t: T.open - 0.25, light: 'DARK508', stand: { desmond: [-0.12, -3.22, -79] }, why: 'THE PICTURE OF A WELCOME, 304\'s to the centimetre, and no lamp in it: black; a line of light; it widens over the tiles to a bed. He stands in the door; a good step behind him his friend, who will come no nearer. We know what comes next in this picture. It does not come' }, DOORIN(-68)),
        { t: T.force - 0.25, eyes: true, why: 'it comes out at him: his own sight, forced open, and the blow (R18, R24)' },
        Object.assign({ t: T.hit + 1.18, wide: [X - 0.45, 1.55, Z5 - 16.75], at: [[X + 0.94, 1.45, Z5 - 8.87], [X + 0.1, 1.45, Z5 - 6.0]], fov: [72, 46], push: 1.10, focus: null, light: 'DEEP5', why: 'from the corridor\'s dead end, slowly nearer: a door open on nothing; two men a long way back from it, dark against the one tube left, by the lift: how far it is to the way out' }, H0),
        Object.assign({ t: T.zv53d1 - 0.19, light: 'DARK508', out: ['desmond'], stand: { zavier: [-0.63, -2.62, -42] }, why: '"It did not welcome me": THE PICTURE OF A WELCOME a third time in the same night, and he is outside it: backed up against the far wall, as far from the sill as a corridor lets him' }, DOORIN(-68)),
        { t: T.chant - 0.18, wide: [X + 0.40, 1.60, Z5 - 12.62], at: [X - 0.1, 1.59, Z5 - 11.33], fov: [34, 26], push: 1.08, focus: 'zavier', light: 'LIPS', why: 'the nearest face of the chapter: his lips begin without him. He hears them. Behind him, soft, his friend looks at him and not at the door' },
        Object.assign({ t: T.blow - 0.15, wide: [X - 0.45, 1.55, Z5 - 16.75], at: [[X + 0.94, 1.45, Z5 - 8.87], [X + 0.1, 1.45, Z5 - 6.0]], fov: [70, 43], push: 1.05, focus: null, light: 'DEEP5', why: 'the deep picture again: gold goes from his mouth into the black door, and behind him tube after tube lights, all the long way to the lift' }, H0),
        { t: T.ds53d1 - 0.2, wide: [X + 0.5, 1.56, Z5 - 12.35], at: [X - 0.36, 1.5, Z5 - 10.3], fov: [38, 28], focus: 'desmond', light: 'LIPS', why: '"Brother...!": he has seen those lips. He is afraid of his friend too' },
        { t: T.gather - 0.1, eyes: true, why: 'it gathers in the doorway again: the player\'s own eyes, and into play' }
      ],

      /* ---------------------------------------------------------------- THE SMALLEST ROOM IN THE HOUSE. The only one nobody can be chased out of; and one of the two has to say that he does not know */
      lift: (T) => [
        Object.assign({ t: 0, wide: [X - 0.35, 1.1, Z5 - 15.6], at: [X, 1.35, Z5 + 3.2], fov: [34, 24], focus: null, light: 'OUT', why: 'from beside 508\'s door, dead still: the whole dark corridor, and at its far end a small bright box with two men in it. It closes to a line; the line goes. Then the tubes come on again, one by one, quietly. It does not come after them: it has what it wanted' }, H0),
        { t: 2.9, only: 'desktop', wide: [X + 0.08, 1.54, Z5 + 3.40], at: [X + 0.05, 1.5, Z5 + 4.6], fov: 58, push: 1.03, focus: null, light: 'CAR', why: 'two men side by side with their eyes on the doors, as people stand in any lift. Nobody moves. It is quiet' },
        { t: 2.9, only: 'phone', wide: [X + 0.73, 1.56, Z5 + 3.40], at: [X + 0.09, 1.5, Z5 + 4.42], fov: 68, push: 1.03, focus: null, light: 'CAR', why: 'two men one behind the other with their eyes on the doors, as people stand in any lift. Nobody moves. It is quiet' },
        { t: T.ds53l1 - 0.2, only: 'desktop', wide: [X - 0.62, 1.66, Z5 + 4.65], at: [X + 0.42, 1.47, Z5 + 3.95], fov: 40, focus: 'desmond', light: 'CARD', why: 'past his shoulder: his friend turns his head to him. Only now does the fear come' },
        { t: T.ds53l1 - 0.2, only: 'phone', wide: [X - 0.60, 1.62, Z5 + 4.63], at: [X + 0.40, 1.44, Z5 + 3.95], fov: 50, out: ['zavier'], focus: 'desmond', light: 'CARD', why: 'his friend has turned his head to him. Only now does the fear come' },
        { t: T.zv53l2 - 0.2, only: 'desktop', wide: [X + 0.2, 1.60, Z5 + 3.40], at: [X + 0.02, 1.55, Z5 + 4.69], fov: 36, focus: 'zavier', light: 'CAR', why: 'past his friend\'s shoulder: he is asked, and does not know, and says so' },
        { t: T.zv53l2 - 0.2, only: 'phone', wide: [X + 0.2, 1.60, Z5 + 3.40], at: [X - 0.23, 1.52, Z5 + 4.64], fov: 42, out: ['desmond'], focus: 'zavier', light: 'CAR', why: 'he is asked, and does not know, and says so' },
        { t: T.zv53l2 + 1.5, wide: [X - 0.47, 1.60, Z5 + 4.60], at: [[X + 0.36, 1.46, Z5 + 3.91], [X + 0.40, 1.48, Z5 + 3.95]], fov: [42, 30], push: 1.1, out: ['zavier'], focus: 'desmond', light: 'CARD', why: '"...it doesn\'t want us there": as it reaches him; his bag is in there. Slowly nearer' },
        { t: T.down - 0.05, wide: [X - 0.02, 1.70, Z5 + 4.84], at: [X + 0.0, 1.86, Z5 + 3.2], fov: [62, 50], stand: { zavier: [-0.03, -0.5, 0] }, focus: [X, 2.2, Z5 + 3.36], light: 'CAR', why: 'from behind them: two heads, their two shapes in the steel, and over them the number coming down: with each one farther from it one may breathe' },
        { t: T.lobby, eyes: true, why: 'the doors open; she looks up; and the player is asked' }
      ],

      /* ---------------------------------------------------------------- A · ANOTHER KEY. The bravest thing he does all night is to ask at a desk for another room; and it is given to him without a word */
      endA: (T) => [
        { t: 0, wide: [[X - 0.1, 1.55, LZ - 0.3], [X - 1.2, 1.55, LZ - 1.4]], at: [[X - 2.95, 1.3, LZ - 3.2], [X - 3.9, 1.35, LZ - 4.1]], fov: [56, 46], push: 1.04, focus: null, why: 'three people and a counter: two backs, his friend half a step behind him like a boy who has brought his father; over it her head, her keys, a small lit Buddha' },
        HER(T.zv53A1 + 1.7, 'at the number her eyes stop; they go to the board by her head, to the one empty hook, and come back. She knows the room. Not cut'),
        { t: T.pm53A2 + 2.6, wide: [X + 5.4, 0.45, Z5 - 11.6], at: [X + 3.4, 0.35, Z5 - 13.4], fov: [54, 40], focus: null, hand: 0, float: 0, light: 'DARK508', why: '508, from low by its window: its door shut, his bag on the floor between the beds, the town\'s light on it, the curtain hanging still. Nothing. Left alone it is a room' },
        HER(T.pm53A2 + 6.6, 'she has said it. She is a woman at a desk again'),
        { t: T.ds53A1 - 0.25, wide: [X - 2.7, 1.62, LZ - 2.8], at: [X - 3.0, 1.46, LZ - 4.32], fov: [40, 30], focus: 'desmond', light: 'DESK', why: 'nearer than anybody so far: he is frightened for his friend now' },
        { t: T.zv53A2 - 0.24, wide: [X - 3.95, 1.60, LZ - 4.05], at: [X - 3.12, 1.55, LZ - 3.48], fov: [40, 30], focus: 'zavier', light: 'DESKZ', why: '"No. No need.": the bravest word of the night, said lightly' },
        Object.assign({ t: T.r214, light: 'ROOM214', why: 'THE PICTURE OF A WELCOME, another number on the door: the light is on, his friend stands in it by a bed; he himself comes no further than the sill, and the door is shut softly from outside. Somebody has been let in' }, DOORIN(0)),
        { t: T.window, wide: [X + 3.6, 1.72, -3.7], at: [X + 6, 1.7, -4.6], fov: [56, 42], to: { eye: [X + 4.75, 1.68, -3.78], at: [X + 30, 3.0, -13.5], fov: [50, 38] }, starts: 0.6, ends: 8.8, focus: null, why: 'his back at his own window, the town and the lit chedi before him; not cut: so slowly past his shoulder, until only the town is left. He lets it be' },
        { t: T.dawn, wide: [X + 5.6, 1.5, LZ + 5.5], at: [X + 3.0, 1.35, LZ + 4.72], fov: [60, 40], push: 1.04, focus: null, stand: { zavier: [0.65, 0.5, 0], desmond: [0.27, 0.62, 42] }, why: 'first light. She at the little house, her back to us, as he stood there last night; a little way off two men wait until she is done' },
        { t: T.ds53A4 - 0.1, wide: [X + 2.3, 1.6, LZ + 5.42], at: [[X + 1.35, 1.44, LZ + 4.13], [X + 1.47, 1.46, LZ + 4.05]], fov: [38, 28], focus: 'desmond', why: 'past his shoulder: he has lain awake with it, and asks by daylight' },
        { t: T.zv53A5 - 0.22, wide: [X + 1.15, 1.58, LZ + 3.75], at: [X + 2.05, 1.57, LZ + 4.75], fov: [34, 26], push: 1.05, out: ['desmond'], focus: 'zavier', why: 'the nearest face again, as in the night: his mouth is his own now, and shut. It hears the question. It chooses its words' },
        { t: T.walk - 0.26, wide: [X - 1.0, 1.6, LZ + 6.6], at: [X + 14, 2.0, LZ + 5.6], fov: [56, 44], to: { eye: [X - 1.2, 3.6, LZ + 6.8], at: [X + 32, 5.4, LZ + 8.0] }, focus: null, why: 'the street in the first light (R27): two backs going away down it, the lens rising behind them. The house stays where it is' }
      ],

      /* ---------------------------------------------------------------- B · COMPANY. The right warning at the wrong hour frightens more people than the room did; and so he opens his own door to them */
      endB: (T) => [
        HER(0, 'she at her desk: the same picture, the same answer without a word'),
        { t: T.phone, eyes: true, why: 'he types; it is read at once (R31): the player\'s own thumb' },
        { t: T.ly53B1 - 0.1, wide: [X + 3.72, 1.22, -4.38], at: [X + 3.32, 1.50, -3.3], fov: [40, 30], push: 1.05, focus: 'zavier', light: 'SCREEN', why: 'his face, lit from below by what he has sent: he hears what he has done' },
        { t: T.vn53B1 - 0.16, eyes: true, why: 'and they go on coming' },
        Object.assign({ t: T.ly53B2 - 0.3, stand: { zavier: [-0.1, -0.27, 0] }, why: 'THE PICTURE OF A WELCOME, and this time he is the one who opens: his back, the door, and in it, small, in her flip-flops, Auntie Lily' }, DOORIN(0)),
        { t: T.ly53B2 + 3.1, wide: [X + 1.5, 1.32, -5.1], at: [X + 0.12, 1.24, -5.5], fov: [36, 27], focus: 'lily', out: ['zavier'], light: 'HALL', why: 'she, at her own height: she says it to him as one says it to a son' },
        { t: T.lobby, wide: [X + 5.0, 1.7, LZ + 0.6], at: [X + 1.9, 0.85, LZ - 4.2], fov: [62, 46], push: 1.04, focus: null, light: 'ONEAM', why: 'the hall at one in the morning: one corner of it lit, three sitting close; and she, on this side of her counter for once, makes Milo for the aunties' },
        { t: T.whisper - 0.13, wide: [X + 2.35, 1.22, LZ - 4.65], at: [X + 3.55, 1.12, LZ - 4.0], fov: [38, 28], focus: 'zavier', light: 'ONEAMZ', why: 'his face bowed, his lips. In the night the words were for nobody; now they are for somebody' },
        { t: T.blow - 0.13, eyes: true, why: 'his breath, gold, over the one and the other (R29, R64); she thanks him' },
        Object.assign({ t: T.ds53B1 - 0.09, light: 'LOBBY', why: 'from across the road, the opening\'s picture to the centimetre: a lit hall in a dark street. There was one woman in it. There are four people now' }, ACROSS),
        { t: T.dawn, wide: [X + 2.55, 1.5, LZ + 5.75], at: [[X + 1.26, 1.36, LZ + 4.22], [X + 1.16, 1.38, LZ + 4.31]], fov: [46, 34], focus: 'lily', why: 'morning: she is not frightened any more, so she is bossy again: past his shoulder, she looks up at him' },
        { t: T.ly53B3 + 2.8, wide: [X + 0.8, 1.52, LZ + 4.85], at: [X + 2.05, 1.55, LZ + 4.72], fov: [38, 28], focus: 'zavier', out: ['lily', 'desmond'], why: 'he is told off, and she is right, and he knows it' },
        { t: T.zv53B2 - 0.44, wide: [X + 2.6, 1.6, LZ + 8.2], at: [X - 12, 1.7, LZ + 6.5], fov: [56, 44], focus: null, why: 'the street, and they in it, going to the van: he behind the others' }
      ],

      /* ---------------------------------------------------------------- C · HE ASKS (Chad's own: R45, R46, R53, R55, R59; and not a second longer, R35). "camera just keeps cutting so quickly" is the rule here. He goes back to a door that has thrown him out, and speaks to it politely */
      endC: (T) => [
        { t: 0, wide: [X + 0.2, 1.66, 49.45], at: [[X + 0.25, 1.46, 51.95], [X - 0.02, 1.48, 51.95]], fov: [56, 42], focus: 'desmond', stand: { zavier: [0.22, 0.16, -102], desmond: [-0.05, 2.0, -98] }, why: '"Wait for me here": past his shoulder out of the lift: his friend stands in the light of the hall, and the doors draw together between the two' },
        { t: T.up, with: 'zavier', from: 'behind', far: 1.55, up: 0.08, aside: [0.24, 0.42], fov: [64, 50], hand: 1.6, focus: null, light: 'DIM5', why: 'along behind him, by somebody who does not want to come: out of the car and all the way down that corridor at his pace, one take (R45: "show him walking out of the lift with camera bobbing naturally")' },
        Object.assign({ t: T.door - 2.03, why: 'THE PICTURE OF A WELCOME, 508, the same: nothing; then he, in the door; and he stops there, and asks' }, DOORIN(-68)),
        { t: T.zv53C2 + 3.27, eyes: true, why: 'the player\'s own eyes, one take, as Chad has it: the bed, the whisper, the wail, the blow, the wall, the door' },
        HER(T.lobby, '"Your room also want to change?": the same picture; she has asked nothing else'),
        { t: T.zv53C3 - 0.25, wide: [X - 3.95, 1.60, LZ - 4.05], at: [X - 3.24, 1.55, LZ - 3.48], fov: [40, 30], focus: 'zavier', light: 'DESKZ', why: '"No. I\'m okay." He is not' },
        { t: T.after, wide: [X + 0.35, 1.55, LZ - 1.6], at: [X, 1.9, 51.0], fov: [54, 40], to: { eye: [X + 0.1, 1.62, LZ - 4.85], at: [X, 2.12, 51.1], fov: [46, 33] }, starts: 1.5, ends: 17.4, focus: null, why: 'from behind him: he stands alone before the shut lift; it goes up by itself: 1, 2, 3, 4, 5; so slowly nearer, until there is only the number' }
      ],

      /* ---------------------------------------------------------------- D · HE DOES NOT ASK (Chad's own: R36, R44, R52, R54, R60). The picture of a welcome, and he walks straight through it */
      endD: (T) => [
        { t: 0, wide: [X + 0.2, 1.66, 49.45], at: [[X + 0.25, 1.46, 51.95], [X - 0.02, 1.48, 51.95]], fov: [56, 42], focus: 'desmond', stand: { zavier: [0.22, 0.16, -102], desmond: [-0.05, 2.0, -98] }, why: '"Brother, please, don\'t...": past his shoulder out of the lift' },
        { t: T.zv53D1 - 0.26, wide: [X + 0.28, 1.5, 52.15], at: [X - 0.03, 1.52, 50.3], fov: [40, 30], out: ['desmond'], stand: { zavier: [0.22, 0.10, -104] }, focus: 'zavier', light: 'CARL', why: 'what his friend sees: he is not looking at him; he is looking up at the number; and the doors shut on a face that is quite sure' },
        { t: T.up, with: 'zavier', from: 'before', far: 1.9, up: -0.02, aside: [0.1, 0.35], fov: [52, 38], hand: 1.2, focus: 'zavier', light: 'DIM5', why: 'before him, going backwards from him all the way: his face; and behind him the tubes go out one after the other, and he does not see it. (In C somebody went with him. Here he drives us before him)' },
        Object.assign({ t: T.room - 1.85, why: 'THE PICTURE OF A WELCOME, the same: he does not stop in the door. He comes straight through it, blowing' }, DOORIN(-68)),
        { t: T.room + 1.75, eyes: true, why: 'the player\'s own eyes in the room' },
        { t: T.zv53D2 - 0.28, wide: [X + 3.62, 1.52, Z5 - 13.05], at: [X + 2.5, 1.55, Z5 - 12.6], fov: [42, 32], focus: 'zavier', light: 'DARKFACE', why: '"It\'s quiet." Then something cold begins to flicker on the side of his face, and he turns his head: the room answers' },
        { t: T.tv + 0.75, eyes: true, why: 'the television, on by itself; it dies' },
        Object.assign({ wide: [X + 5.35, 1.4, Z5 - 13.2], at: [X + 1.6, 1.25, Z5 - 12.9], fov: [62, 46], focus: null, t: T.tvoff + 0.71, light: 'DARKROOM', why: 'from the window, where IT is, dead still: he stands in the middle of the dark, the door behind him, and shouts. Something breathes behind him: he turns round, and has his back to us' }, H0),
        { t: T.strike + 0.05, eyes: true, why: 'it strikes; the wall; the floor; the door (R52)' },
        { t: T.lobby, wide: [X - 2.95, 1.50, LZ - 4.66], at: [X - 3.13, 1.55, LZ - 3.5], fov: [40, 30], out: ['desmond'], focus: 'zavier', light: 'DESKZ', why: 'what his friend sees: a face that was so sure' },
        { t: T.zv53D4 - 0.16, wide: [X - 2.7, 1.62, LZ - 2.8], at: [X - 3.0, 1.46, LZ - 4.32], fov: [40, 30], focus: 'desmond', light: 'DESK', why: '"Straight into the wall": as he hears it' },
        HER(T.pm53D1 - 0.2, '"Five oh eight I lock already": the same picture: she had done it before he came down'),
        { t: T.morning, wide: [X - 0.1, 1.5, LZ + 6.9], at: [[X + 1.55, 1.34, LZ + 4.42], [X + 1.66, 1.36, LZ + 4.45]], fov: [54, 34], push: 1.05, focus: null, why: 'the two of them before the house in the grey light' },
        { t: T.street, wide: [X - 0.9, 0.35, LZ + 13.9], at: [[X + 0.3, 5.6, LZ + 2.6], [X + 0.3, 3.8, LZ + 2.6]], fov: [73, 55], push: 1.03, stand: { zavier: [0, -1.0, 0] }, focus: null, why: 'from the road, low, behind him: he looks up at it, and it is very large' },
        Object.assign({ t: T.street + 9.4, wide: [X + 1.4, 13.7, LZ + 3.1], at: [X - 0.6, 0.6, LZ + 8.6], fov: [40, 30], focus: null, stand: { zavier: [0, -1.0, 0] }, why: 'FROM THE FIFTH FLOOR, down on him, dead still: a small man in a road, looking up. It is he who looks away; he goes' }, H0),
        Object.assign({ t: T.zv53D8 - 0.22, wide: [X + 0.6, 5.4, LZ + 9.6], at: [X + 1.4, 13.7, LZ + 2.6], fov: [30, 22], focus: null, why: 'the window: on "the hard way" its light goes out' }, H0)
      ]
    };

    /* a film's list as this screen shows it, and which picture stands at t (the chapter's own films ask, c_yfilm.js: what presses on his sight belongs to his own eyes alone) */
    const CLOCK = () => ({ open: OP53, door: DR53, lift: LF53, endA: END53.A, endB: END53.B, endC: END53.C, endD: END53.D }), kept = {};
    const listOf = (name) => { const T = CLOCK()[name]; return SHOTS[name] && T ? SHOTS[name](T) : null; };
    function at(name, t, narrow) { const k = name + (narrow ? ':p' : ':d'); let L = kept[k]; if (L === undefined) { L = listOf(name); L = kept[k] = L ? L.filter(q => !q.only || (q.only === 'phone') === !!narrow).sort((a, b) => a.t - b.t) : null; } if (!L) return null; let c = null; for (const q of L) { if (q.t > t + 1e-6) break; c = q; } return c; }
    return { of: listOf, at, eyes: (name, t, narrow) => { const q = at(name, t, narrow); return !q || !!q.eyes; } };
  })();

  /* THE LIGHT OF A NEAR PICTURE: the place's own preset with its three lights turned (nothing added: v15.1), so a face is lit by where it is going. Its background's colour stays the place's own, by which the world knows where the lens is (b_world.js worldTick) */
  const LIGHT53 = (() => { const of = (base, o) => Object.assign({}, PRESETS[base], o), mix = (a, b, k) => Object.assign({}, k < 0.5 ? a : b, { hemi: [b.hemi[0], b.hemi[1], a.hemi[2] + (b.hemi[2] - a.hemi[2]) * k], key: [b.key[0], a.key[1] + (b.key[1] - a.key[1]) * k, b.key[2], b.key[3], b.key[4]], fill: [b.fill[0], a.fill[1] + (b.fill[1] - a.fill[1]) * k] });
    const OUT = of('HALLOUT', { hemi: [0xc8d4e8, 0x1c1c1e, 0.055], key: [0xf0f6ff, 0.03, 0.2, 3.0, 0.1], fill: [0x6a7884, 0.02] });
    const L = {
      /* the small bulbs under the little house's eaves and along its rail, before him and a little below his eyes; the street round him left dark */
      BULBS: of('STREET', { hemi: [0xe8b480, 0x5a3e20, 0.34], key: [0xffc27a, 1.15, -0.55, 0.05, -1.0], fill: [0x5a6aa0, 0.26] }),
      /* the lift's own ceiling, a hand's breadth over their heads and a little before them */
      CAR: of('HALL', { hemi: [0xe6ecf4, 0x4a4a4c, 0.5], key: [0xf4f6f4, 0.95, 0.25, 2.2, -0.9], fill: [0x90a0a8, 0.2] }),
      /* the lamp between the beds, from the right of whoever stands in the door and low */
      /* the same lamp, for a face turned away from the doors */
      CARD: of('HALL', { hemi: [0xe6ecf4, 0x4a4a4c, 0.5], key: [0xf4f6f4, 0.9, -0.9, 1.5, 0.9], fill: [0x90a0a8, 0.2] }),
      /* the fifth floor with one tube left, the one by the lift: from behind whoever looks at 508 */
      DEEP5: of('HALLOUT', { hemi: [0xc8d4e8, 0x1c1c1e, 0.085], key: [0xe6efff, 0.42, 0.0, 0.9, 1.6], fill: [0x6a7884, 0.03] }),
      /* so near a face in that dark: what little there is comes from beside the lens */
      LIPS: of('HALLOUT', { hemi: [0xc8d4e8, 0x202022, 0.13], key: [0xe4ecfa, 0.92, 1.7, 0.8, -0.7], fill: [0x6a7884, 0.05] }),
      OUT,
      /* the same corridor with its people in it: half its light, the rest the tubes' own */
      DIM5: mix(OUT, PRESETS.HALL, 0.42),
      /* at her desk by night: the lamp on it, low, from her side; and from the hall's, for whoever has his back to it */
      DESK: of('LOBBY', { hemi: [0xffe6c8, 0x4a3e34, 0.52], key: [0xffe0b8, 0.8, 0.5, 1.2, 1.2], fill: [0x7a88b0, 0.16] }),
      DESKZ: of('LOBBY', { hemi: [0xffe6c8, 0x4a3e34, 0.5], key: [0xffdcb0, 0.95, -1.4, 0.9, -1.0], fill: [0x7a88b0, 0.16] }),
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
      DARKROOM: of('DARK508', { hemi: [0x98a4c4, 0x14141a, 0.10], key: [0xb8c6e8, 0.2, 1.8, 1.2, 0.1], fill: [0x4a5468, 0.04] }),
      TVFACE: of('TV508', { hemi: [0xb8c8ff, 0x141822, 0.16], key: [0xc8d8ff, 0.85, 0.7, 0.2, 1.1], fill: [0x5a6a88, 0.05] }),
      /* the hall's lights over its door, from the hall's side, on whoever comes in out of the dark */
      HALLDOOR: of('LOBBY', { hemi: [0xffe6c8, 0x4a3e34, 0.55], key: [0xffe0b8, 0.85, -0.15, 1.5, -1.0], fill: [0x7a88b0, 0.14] }),
      /* at his window by night, the lamp of his room behind him and to the picture's right, the lit temple's light on his face, faint */
      ATGLASS: of('ROOM', { hemi: [0xffd8b0, 0x3a2c24, 0.30], key: [0xffc484, 0.8, -0.2, 0.2, -1.5], fill: [0xffe6c0, 0.3] }),
      WELCOME: of('ROOM', { hemi: [0xffd0a0, 0x4a3426, 0.42], key: [0xffc082, 1.05, 2.4, 0.75, -0.7], fill: [0x8088a8, 0.1] })
    };
    /* (a corridor whose tubes wake one by one: from none of eight to all) */
    for (let i = 0; i <= 8; i++) L['WAKE' + i] = i < 8 ? mix(OUT, PRESETS.HALL, 0.75 * i / 8) : PRESETS.HALL;
    return L; })();
