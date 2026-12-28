  /* ================================================================ THE FILMS SHOT AGAIN (masters/v32.0/parts/z_shots.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style that was done in ep 5 chp 5, the cinematic framing, cinematography, finding angles, zoomed out, zoomed in, over the shoulder"; R295: "The shots
     must all make cinematic and storytelling sense ... trying to bring the story to life"). Each film as a cut list over the film itself, which runs on underneath untouched (src/films/shots.mjs has the language). THE STORY COMES FIRST: docs/V35.0-E5C4.md 7 has the chapter's grammar, each film's page and every picture's reason; `why` is that reason in a line.
     The grammar in five words a rule: every look is answered, but Ryan's. Together, or alone: held. Nearer is less free. From above: what looks back. Near the tree the lens stands still.
     ONE LENS STANDS BEFORE THE BOY in the turn and in every answer (BOY54): in A a man comes and turns him round; in B he stands between; in C he comes and looks too; in D nobody comes, ten lights do. And one lens stands before his own door every morning (DOOR54): who is standing in it */
  const SHOTS54 = (() => {
    /* ONE LENS BEFORE THE BOY: beside him the lit poster on the shelter ("Eat together. Talk more."), behind him the path, the lamp, the others. BRANCH: where it sits. DOOR: his own door, every morning */
    const BOY = [[10.1, 1.45, -21.35], [9.8, 1.45, -21.3]], BRANCH = [6.97, 12.0, -27.6], DOOR = { wide: [297.3, 1.6, 2.1], at: [296.12, 1.2, -2.6], fov: [60, 46] };
    /* and in his flat: his face as they stand before him, the altar behind it; his face over the boy's wet head; the boy's face, from the rail */
    const ATDOOR = [297.5, 1.52, -1.85], OVERHIM = { over: 'ryan', on: 'zavier', eye: [299.12, 1.22, 3.88], fov: [46, 40] }, STOOL = [301.05, 1.02, 3.78], WATER = { face: 'ryan', size: [0.21, 0.24], y: 0.28, eye: STOOL };
    /* what he does because he was taught it: from beside his altar, along its front: the flame, the bowl, his teacher and the Buddha at one side of the picture, his face at the other */
    const ALTAR = { wide: [295.98, 1.36, 1.6], at: [[296.12, 1.3, 0.35], [296.26, 1.32, 0.35]], fov: [62, 40], focus: 'zavier' };
    /* THE LIGHT ON THEM: the place's own (src/light), and in the near pictures a lamp stood where the storyboard measured that a face needs it (keys=1; written down in z_found.js). Written here by hand only where a wide picture wants the sky's light on them from behind. What light he carries is out of every picture that is not his own eyes */
    const C2LONG = 1.98, C2HEAD = 3.15;      // ("Legs hanging down." 0.2 to 2.0; "Long." 2.1; "I don't know what." 3.4; "The head is like this." 5.0)
    const LAMP = 0xffe0b0, MOON = 0xc9d8ff, PHONE = 0xe2ebff, lit = (L) => L.map(q => q.eyes ? q : Object.assign({ torch: 0 }, q));
    const FN_ = (a, d, y) => { const [x, z] = roadPos(RS.stair + a, d); return [x, y, z]; };      // (at the hospital: metres along the road from the stair's foot, across it, up)
    /* THE LIGHT IS DIRECTED, never lit (28 Dec 2026): every face at the hospital and under the tree has the thing that lights it in the story: what their phones throw up off the path (cool, from below: people lit by what they hold); the road's own lamp (sodium, from the side it stands); the boy's torch where he dropped it (warm, from the ground beside his foot). Side and height only: how strong is the people's own light's (src/light) */
    const UPLIT = (side, up = -12) => ({ side, up, color: PHONE, wide: 70, far: 1.8 }), POST = (side, up = 22) => ({ side, up, color: LAMP, wide: 55, far: 3 }), FELL = (side, up = -16) => ({ side, up, color: 0xffe6b8, wide: 70, far: 2.4 });
    const SKY = { side: -115, up: 42, k: 2.2, color: MOON, wide: 60, far: 14 };
    const SHOTS = {
      /* ---------------------------------------------------------------- A GOOD EVENING. Ten people after supper talk themselves into a walk in the dark; and there is one among them nobody is watching.
         THE DARK LOOKS AT THEM. Till the word is said (37.6) the lens stands out in the dark, where the boy is looking, and looks at the light: he alone looks back at it. At the word it turns round, once, from behind all their backs: and what looked at them is a road with nobody on it. Then it goes back.
         MASTER ZAVIER IS ONE OF THEM: he stands with the two old ones at their table and laughs with them; is called ("Brother, this one my nephew"), comes to her, face to face, and is looked at by the boy; stands beside him; sees that he is afraid; and when it falls to him he goes out of the light, to where the boy has been looking, and turns round to them there, between them and it. (Six strangers have read these pictures without a word. Those who saw him alone before the dark, or silent at the boy's back, took him for a ghost, "nobody meets his eye"; those who had seen him among friends knew him for "an outsider called in to deal with it": whoever is new to the eye is met by somebody in the picture; one who goes is seen to arrive.)
         Two people keep their sides through a talk: from the dark the boy is at the left, his aunt beyond him, Master Zavier at the right */
      open: (O) => [
        { t: 0, wide: [[4.9, 1.5, 89.4], [4.5, 1.15, 89.9]], at: [[1.84, 1.01, 96.79], [0.05, 1.08, 97.9]], fov: [26, 20], to: { eye: [[4.1, 1.3, 91.9], [3.75, 1.12, 92.35]], at: [[2.04, 1.19, 96.46], [0.05, 1.12, 97.9]], fov: [28, 23] }, hand: 0.6, why: 'out of the dark, low, slowly nearer to a bright place full of people. All of them are with somebody; one, at the kerb, large and dark before the light, looks straight at us' },
        { t: O.bn54o1 - 0.25, wide: [[-1.5, 1.46, 94.55], [-1.3, 1.42, 94.9]], at: [[-1.58, 1.08, 99.0], [-1.55, 1.16, 99.0]], fov: [41, 20], to: { eye: [[-1.53, 1.44, 94.95], [-1.36, 1.4, 95.35]] }, focus: ['benny', 'zavier'], rack: [[O.rs54o1 - O.bn54o1 + 0.1, 'rose']], why: 'THE THREE AT THE TABLE: the two old ones side by side over their plates, and Master Zavier on his feet behind them, between them, laughing with them: this is a man with his friends. Everything that comes after needs this picture' },
        { t: O.ly54o1 - 0.2, only: 'desktop', wide: [1.9, 1.5, 93.3], at: [1.36, 1.34, 96.4], fov: 26, to: { eye: [3.35, 1.5, 93.85], at: [1.75, 1.4, 96.3], fov: 24.5 }, starts: 10.7, ends: 13.6, focus: 'lily', rack: [[O.ry54o1 - O.ly54o1 + 0.1, 'ryan'], [O.ly54o2 - O.ly54o1 + 0.15, 'zavier'], [O.zv54o2 - O.ly54o1 + 0.4, 'ryan']], why: 'ONE PICTURE, FIFTEEN SECONDS. They all face in, and he faces out: his aunt turns round to him, he answers her politely over his shoulder, and comes back to the dark. "Brother,": Master Zavier leaves the table and comes to her, face to face; "this one my nephew."; she turns with him; the lens goes round with them to the boy: "Welcome, Ryan.": and for a second the boy looks at him' },
        { t: O.ly54o1 - 0.2, only: 'phone', wide: [2.55, 1.5, 92.55], at: [1.93, 1.2, 96.65], fov: 42, to: { eye: [2.52, 1.5, 92.85] }, focus: 'lily', rack: [[O.ry54o1 - O.ly54o1 + 0.1, 'ryan']], out: ['desmond'], why: 'they all face in, and he faces out: his aunt turns round to him, he answers her politely over his shoulder, and comes back to the dark' },
        { t: O.ly54o2 - 0.15, only: 'phone', wide: [1.4, 1.5, 92.2], at: [0.9, 1.2, 96.7], fov: 45, focus: 'zavier', out: ['desmond'], why: '"Brother,": he comes to her from the table, out of the depth of the picture, and they are face to face: he nods to her' },
        { t: O.ly54o2 + 3.3, only: 'phone', wide: [4.1, 1.5, 92.8], at: [1.8, 1.24, 96.3], fov: 50, focus: 'zavier', rack: [[O.zv54o2 - O.ly54o2 - 3.0, 'ryan']], out: ['desmond'], why: 'THE GREETING: his aunt behind them, between them; "Welcome, Ryan.": he looks down at the boy, and for a second the boy looks at him' },
        { t: O.js54o1 - 0.25, only: 'desktop', wide: [0.29, 1.4, 98.27], at: [0.05, 1.36, 100.8], fov: 30, focus: ['jason', 'meiling'], why: 'the two in the light, and two more behind them: he laughs it away, and the others look past him, at the boy\'s back' },
        { t: O.js54o1 - 0.25, only: 'phone', wide: [0.28, 1.42, 96.9], at: [0.28, 1.2, 100.8], fov: 43, focus: ['jason', 'meiling'], out: ['ravi', 'mala'], why: 'the two in the light: he says it, she asks him: nobody means any harm' },
        { t: O.js54o2 - 0.1, only: 'desktop', wide: [0.3, 1.82, 103.4], at: [0.45, 1.36, 88.0], fov: 38, to: { eye: [0.32, 1.78, 102.7] }, why: 'the word turns the picture round: from behind all their backs, for the first time, the road, and nobody on it. One after another they look round at it. The boy at the kerb has been looking there all evening' },
        { t: O.js54o2 - 0.1, only: 'phone', wide: [2.9, 1.56, 100.2], at: [2.02, 1.36, 88.6], fov: 34, to: { eye: [2.82, 1.55, 99.6] }, why: 'the word turns the picture round, over the boy\'s back: the road, a lamp, and the next one a long way off. He has been looking there all evening' },
        { t: O.ds54o1 - 0.1, only: 'desktop', wide: [1.2, 1.5, 102.55], at: [1.56, 1.465, 98.9], fov: 13.6, focus: 'desmond', why: 'fear is allowed here, and it is funny. Behind him, soft, the three who have not laughed; and at that name the boy\'s head comes round a little: he has heard it' },
        { t: O.ds54o1 - 0.1, only: 'phone', over: 'jason', on: 'desmond', size: 0.16, out: ['lily', 'zavier'], why: 'fear is allowed here, and it is funny' },
        { t: O.js54o3 - 0.15, wide: [[5.6, 1.52, 94.4], [4.0, 1.5, 95.2]], at: [[1.85, 1.24, 96.3], [2.0, 1.44, 96.22]], fov: [44, 24], focus: 'zavier', rack: [[2.7, 'ryan']], out: ['desmond'], why: '"Just see see.": how the laugh lands. On the one who does not laugh: he looks down at the boy beside him, and sees that he is afraid' },
        { t: O.ly54o3 - 0.15, only: 'desktop', wide: [0.72, 1.18, 98.6], at: [1.42, 1.38, 96.7], fov: 27, focus: 'lily', out: ['desmond'], why: 'THE RULE, to Jason and to us: an old woman, stern now, with the dark behind her. Master Zavier has turned round to hear it; the boy has not' },
        { t: O.ly54o3 - 0.15, only: 'phone', face: 'lily', eye: [0.75, 1.3, 98.35], size: 0.26, out: ['desmond', 'zavier'], why: 'THE RULE, to Jason and to us: an old woman, stern now, with the dark behind her' },
        { t: O.ly54o3 + 3.85, wide: [[1.95, 1.5, 91.6], [1.9, 1.5, 93.6]], at: [[1.79, 1.24, 96.2], [1.75, 1.42, 96.3]], fov: [43, 23.5], focus: ['ryan', 'zavier'], soft: 2.5, out: ['ravi', 'mala', 'desmond'], why: '"Don\'t anyhow point, don\'t anyhow say.": the same, from the dark: now it is her back, and their two faces. The one who should hear it looks straight at us; and now there are two who do' },
        { t: O.js54o4 - 0.15, wide: [[1.05, 1.52, 93.9], [0.78, 1.5, 94.15]], at: [[1.12, 1.36, 96.0], [1.13, 1.47, 96.1]], fov: [47, 30], push: 1.12, focus: 'zavier', soft: 1.6, out: ['lily'], why: '"Brother is here what.": THE TURN OF THE FILM IS ON HIS FACE. He hears it said behind him; over his shoulder, small and soft, one head after another comes round to him; his eyes go to them; and he does not smile' },
        { t: O.zv54o3 - 0.15, wide: [[0.9, 1.5, 88.8], [0.9, 1.45, 89.9]], at: [[0.93, 1.05, 94.0], [0.55, 1.36, 94.9]], fov: [57, 27], focus: 'zavier', rack: [[O.zv54o4 - O.zv54o3 + 1.0, 'lily']], why: 'ONE PICTURE: he makes up his mind; and he comes, alone, out of the light, towards us, to where the boy has been looking; stops before us, and turns round to them: over his shoulder all their faces, and the boy\'s, who looks after him. "Okay. Outside only.": he stands between them and it' },
        { t: O.zv54o4 + 3.4, wide: [[0.28, 1.64, 104.5], [0.28, 1.6, 103.1]], at: [[0.3, 1.2, 92.6], [0.3, 1.32, 92.6]], fov: [37, 23], to: { eye: [[0.28, 1.62, 104.0], [0.28, 1.58, 102.6]] }, starts: 0.3, ends: 4.3, focus: 'zavier', rack: [[O.ds54o2 - O.zv54o4 - 3.4, 'desmond']], why: 'and the other way round: him, small under the lamp, between two dark heads, and the dark behind him: "All of you walk behind me." Then the gap is shut: "...I walk in the middle."' },
        { t: O.turn - 0.15, face: 'ryan', eye: [1.69, 1.47, 94.79], size: [0.34, 0.4], push: 1.06, why: 'the nearest of the film, still; her voice from outside it. His eyes come to her for as long as the lie takes, and go back' },
        { t: O.road + 0.35, eyes: true, why: 'his own eyes go where the boy\'s were: the road. Where the lens stood in the first picture there is nothing' }
      ],
      /* ---------------------------------------------------------------- NOTHING TO SEE. They came to see something, there is nothing to see, and that is when they stop being careful. Of the ten only two do not look at it: he, who stands with his back to it; and the boy, who looks back down the road */
      fence: (F) => [
        { t: 0, eyes: true, why: 'the place itself: his torch goes up the stair to the fence, the wall, the name' },
        { t: F.js54f1 - 0.2, wide: [FN_(-10.9, -0.3, 1.45), FN_(-11.2, -1.3, 1.45)], at: [FN_(-8.03, 0.58, 1.22), FN_(-7.55, 0.33, 1.3)], fov: [42, 29], key: UPLIT(-30), focus: ['jason', 'rose', 'benny', 'lily'], rack: [[3.3, 'ryan']], why: 'faces one behind another, turned up to it, let down; and before them all, nearest to us, one who does not look at it: he looks back down the road they came by. As at the supper: they all look one way, and he the other' },
        { t: F.bn54f1 - 0.25, wide: [FN_(-4.1, -1.45, 1.36), FN_(-5.7, -2.0, 1.34)], at: [FN_(-5.75, 0.5, 1.4), FN_(-5.72, 0.5, 1.42)], fov: [31, 21], key: UPLIT(-32), focus: 'benny', push: 1.18, out: ['desmond'], why: 'the one kind move of the film: he sees a hospital, where people were looked after; and she, who knows all his stories, listens to this one' },
        { t: F.ml54f1 - 0.2, wide: [-3.7, 1.6, -174.4], at: [[-23.6, 11.6, -158.4], [-22.7, 12.4, -157.4]], fov: [10, 7], torch: 1, why: 'her look, answered: the board, the line they do not cross' },
        { t: F.zv54f1 - 0.15, wide: [[2.6, 1.4, -178.4], [2.6, 1.4, -178.4]], at: [-6.3, 2.75, -171.0], fov: [60, 48], key: SKY, why: 'he stands between them and it, small under it' },
        { t: F.js54f2 - 0.15, wide: [-22.9, 13.7, -157.7], at: [-0.2, 0.4, -172.3], fov: [30, 20], hand: 0, key: Object.assign({}, SKY, { side: 150, far: 18 }), why: 'FROM UP THERE: small lights at the bottom of a dark slope, a thin voice. Dead still. Nobody answers' },
        { t: F.zv54f2 - 0.15, face: 'zavier', size: [0.2, 0.24], side: 18, push: 1.5, key: UPLIT(-38, -8), why: 'eleven seconds on one face: he feels it, and does not tell them' },
        { t: F.js54f3 - 0.15, only: 'desktop', wide: FN_(-2.95, -1.75, 1.36), at: FN_(-2.97, 0.7, 1.4), fov: 22, key: UPLIT(-28), focus: 'jason', why: 'one way to take it' },
        { t: F.js54f3 - 0.15, only: 'phone', over: 'meiling', on: 'jason', size: 0.18, key: UPLIT(-28), why: 'one way to take it' },
        { t: F.ds54f1 - 0.15, wide: FN_(-2.3, -2.95, 1.46), at: [FN_(-4.45, -1.6, 1.46), FN_(-4.75, -1.4, 1.42)], fov: [26, 21], key: UPLIT(-30), focus: 'desmond', why: 'the other way to take it; behind him, soft, the boy, who still looks down the road' },
        { t: F.zv54f4 - 0.15, wide: [4.5, 1.5, -180.8], at: [-1.7, 3.0, -172.9], fov: [62, 48], key: SKY, why: 'how small they are under it; and home is to the left' },
        { t: F.back + 0.05, face: 'zavier', size: [0.24, 0.29], eye: [-4.15, 1.6, -172.95], key: UPLIT(24, -6), out: ['jason', 'meiling'], why: 'something makes him look back: we see him see it before we see it' },
        { t: F.vision, eyes: true, why: 'his sight opens: red smoke from the ground to the roof; and he turns them home' }
      ],
      /* ---------------------------------------------------------------- THE BOY SAYS IT. His back; then from where it sits; then his face; then the face of the one who knows that look from the inside. Nothing moves in any of them */
      turn: (T) => [
        { t: 0, eyes: true, why: 'the boy\'s back on the path under the great limb: said without a face; then, the chapter\'s own cut, from above, through the leaves' },
        { t: T.back, face: 'ryan', size: [0.28, 0.32], x: [0.04, -0.26], eye: BOY, hand: 0, key: FELL(38), why: 'at last his face, from in front: lifted past us' },
        { t: T.zv54t1 + 2.3, face: 'zavier', size: [0.22, 0.27], side: 20, push: 1.35, key: POST(-40), why: 'he had that look himself once: so it falls on him' },
        { t: T.stop - 0.45, eyes: true, why: 'the question: the boy' }
      ],
      /* ---------------------------------------------------------------- A · DON'T LOOK. JUST WALK. Not knowing what it is, he knows what not to do; and he brings them home by keeping their eyes on the ground. Nobody in it looks back: we do, and see the tree behind them, and nothing happens */
      A: (T) => [
        { t: 0, eyes: true, why: 'he says it to the boy\'s back' },
        { t: T.ry54A1 - 0.1, wide: BOY, at: [[10.95, 1.42, -19.25], [10.61, 1.4, -19.2]], fov: [52, 38], hand: 0, key: FELL(38), focus: 'ryan', rack: [[6.0, 'zavier']], why: 'ONE PICTURE: the boy\'s face, held by it; behind him, small, the man who said it comes up the path, is there, and turns him round. The boy\'s back is to us, and to it' },
        { t: T.hold - 0.25, eyes: true, why: 'the walk is the player\'s: his eyes, on the ground' },
        { t: T.ds54A1 - 0.12, two: ['desmond', 'jason'], eye: [11.4, 1.6, -11.4], cut: 'waist', only: 'desktop', key: UPLIT(-55, -18), out: ['ryan', 'zavier'], why: 'two ways to be afraid: one will not look, one cannot help wanting to' },
        { t: T.ds54A1 - 0.12, only: 'phone', face: 'desmond', eye: [11.35, 1.55, -10.9], size: 0.2, key: UPLIT(-25), out: ['ryan', 'zavier'], why: 'one way to be afraid: he will not look' },
        { t: T.js54A1 - 0.15, only: 'phone', face: 'jason', eye: [11.55, 1.55, -10.9], size: 0.2, key: UPLIT(-25), out: ['ryan', 'zavier'], why: 'and the other: he cannot help wanting to' },
        { t: T.zv54A3 - 0.15, only: 'desktop', two: ['zavier', 'ryan'], eye: [11.25, 1.5, -8.3], cut: 'waist', key: POST(-35), out: ['desmond', 'jason'], why: '"Walk first." Behind them, for us to see and not for them, the tree' },
        { t: T.zv54A3 - 0.15, only: 'phone', face: 'zavier', eye: [11.2, 1.5, -7.9], size: 0.2, key: POST(-35), out: ['desmond', 'jason', 'ryan'], why: '"Walk first." Behind him, for us to see and not for him, the tree' },
        { t: T.walk, wide: [[11.35, 2.2, -1.2], [11.3, 2.15, -1.4]], at: [[11.6, 1.3, -9.0], [11.5, 1.35, -9.0]], fov: [44, 34], to: { eye: [[10.75, 1.6, 5.2], [10.7, 1.56, 4.9]], at: [[9.5, 1.3, -2.8], [10.6, 1.35, -3.0]], fov: [54, 34] }, starts: 2.2, ends: 9.2, focus: 'zavier', key: { side: -35, up: 22, color: LAMP, wide: 75, far: 6 }, out: ['desmond', 'jason'], why: 'from behind the backs of those who only looked: he comes out through them with the boy, and they fall in behind; and we go home before them, backwards, the tree behind them all the way: nobody looks round, and nothing comes' },
        { t: T.zv54A4 + 7.6, wide: [10.3, 1.2, -17.5], at: [9.7, 1.3, 8.0], fov: [24, 16], hand: 0, why: '"And most importantly, we left.": from where it stays. Ten backs going into the light' },
        { t: T.village, only: 'desktop', two: ['lily', 'ryan'], cut: 'chest', out: ['meiling', 'jason', 'desmond'], why: 'she asks him again; and this time he looks at her' },
        { t: T.village, only: 'phone', over: 'lily', on: 'ryan', size: 0.19, out: ['meiling', 'jason', 'desmond'], why: 'she asks him again; and this time he looks at her' },
        { t: T.zv54A5 - 0.15, wide: [[1.35, 1.72, 76.7], [-1.9, 1.7, 76.6]], at: [[-0.65, 1.3, 83.4], [-0.03, 1.3, 83.14]], fov: [50, 31], why: 'past him, who still stands between them and the dark: all of them look at him, the boy too' },
        Object.assign({ t: T.morning, why: 'the morning after, one is ill: the door, who stands in it' }, DOOR),
        { t: T.ly54A2 - 0.2, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'lily', rack: [[2.7, 'ryan'], [5.2, 'lily']], why: 'her worry before, his fever behind it' },
        { t: T.zv54A7 - 0.2, wide: [[296.85, 1.5, 0.6], [297.4, 1.5, 0.6]], at: [[296.4, 1.34, -2.3], [296.2, 1.36, -1.6]], fov: [44, 34], to: { at: [[296.72, 1.32, -2.0], [296.3, 1.35, -1.65]] }, starts: [1.1, 0.4], ends: [3.7, 3.0], focus: 'ryan', why: 'past his shoulder, they come in: the first thing he asks is a doctor' },
        { t: T.zv54A8 - 0.15, face: 'zavier', eye: ATDOOR, size: [0.19, 0.23], why: 'and he means it' },
        Object.assign({ t: T.altar, why: 'what he does because he was taught it: the bowl and the candle before him, his face over them' }, ALTAR),
        Object.assign({ t: T.balcony, out: ['lily', 'zavier'], why: 'the boy\'s face under the water; his eyes open on "I really saw something". Held through "I know.": he is believed' }, WATER),
        Object.assign({ t: T.zv54A11 - 0.15, why: 'his face over the boy\'s wet head: he does not know, and says so' }, OVERHIM),
        { t: T.ry54A6 - 0.15, wide: [299.22, 1.4, -0.9], at: [300.03, 1.2, 3.0], fov: [44, 28], out: ['lily'], push: 0.94, why: 'the two of them in one pane of the glass, and the morning behind them: where the night had put the dark. It asks nothing more' },
        Object.assign({ t: T.later, why: 'the same door: he stands in it upright, and looks back to say thank you' }, DOOR),
        { t: T.zv54A13 - 0.3, wide: [300.3, 1.5, -2.2], at: [[299.0, 1.2, 1.4], [299.1, 1.25, 1.4]], fov: [60, 36], focus: null, why: 'the picture of the two of them again, from behind him: the morning, the stool, and nobody on it' },
        { t: T.zv54A13 + 5.0, face: 'zavier', eye: [299.6, 1.55, 1.2], size: [0.2, 0.25], push: 1.12, why: 'what it left on him' },
        { t: T.zv54A14 - 0.25, eyes: true, why: 'what he looks at: trees, by daylight, and nothing in them' }
      ],
      /* ---------------------------------------------------------------- B · EVERYBODY STOP. He does the right thing for one of them, in the wrong place, and sees only that one. All that matters happens behind the boy's back, soft */
      B: (T) => [
        { t: 0, wide: [11.25, 1.8, -1.3], at: [11.3, 1.2, -12], fov: [50, 36], why: '"Stay where you are": from behind them all: he goes to the boy; and one after another they go after him' },
        { t: T.go + 4.75, over: 'zavier', on: 'ryan', eye: [[10.9, 1.62, -21.55], [11.25, 1.64, -21.35]], x: [-0.3, -0.18], size: [0.17, 0.22], key: FELL(30), focus: 'ryan', rack: [[7.0, 'ravi']], why: 'he stands between it and the boy, close, and sees only him: the breath, the gold, "...Brother?". It worked. And behind, soft, eight people come and stand; the focus goes to them as their faces tip up' },
        { t: T.ml54B1 - 0.2, only: 'desktop', wide: [10.4, 1.42, -23.3], at: [9.17, 1.46, -19.92], fov: 34, key: FELL(-38, -14), focus: ['rose', 'benny', 'jason', 'meiling'], out: ['zavier', 'mala', 'ravi', 'ryan'], why: 'the boy is himself again: the others are not. Faces one behind another, tipped up at something over us. "Got something ah?" "Where? Where?"' },
        { t: T.ml54B1 - 0.2, only: 'phone', face: 'meiling', size: 0.2, side: 20, key: FELL(-25, -20), out: ['mala'], why: '"Got something ah?"' },
        { t: T.js54B1 - 0.15, only: 'phone', two: ['jason', 'rose'], cut: 'waist', key: FELL(-25, -20), why: '"Where? Where?"' },
        { t: T.zv54B3 - 0.1, wide: BRANCH, at: [9.7, 0.2, -18.6], fov: [36, 27], hand: 0, why: 'FROM ABOVE, once: what he had not seen: eight faces turned up to it, and two that are not' },
        { t: T.zv54B4 - 0.15, over: 'ryan', on: 'zavier', size: [0.19, 0.24], key: FELL(-30), why: 'now he has: past the boy he brought back, his eyes on the eight he had not seen; behind him what they look at' },
        { t: T.walk, with: 'zavier', from: 'behind', far: [3.4, 3.0], aside: [0.35, 0.6], key: 0, why: 'home, fast; and one after another they look round, past him, past us, at what is behind us' },
        { t: T.village, only: 'desktop', two: ['rose', 'benny'], cut: 'chest', out: ['meiling', 'jason'], why: 'the two of the joke. Nobody laughs' },
        { t: T.village, only: 'phone', face: 'rose', size: 0.19, side: -18, far: 2, why: 'the one who counted plates' },
        { t: T.bn54B1 - 0.15, only: 'phone', face: 'benny', size: 0.19, side: 15, far: 2, why: 'and the one who laughed at it' },
        { t: T.zv54B5 - 0.2, face: 'zavier', size: [0.22, 0.27], side: -20, far: [1.8, 2.1], why: 'he has no answer for them' },
        { t: T.morning, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.4], cut: 'chest', focus: 'lily', out: ['rose'], why: 'the same door' },
        { t: T.rs54B3 - 0.12, face: 'rose', eye: [296.02, 1.4, -1.7], size: [0.19, 0.23], stand: { lily: [0.24, 0.15, 0] }, out: ['ryan'], why: 'and behind the two of them somebody else: "I also."' },
        { t: T.zv54B6 - 0.2, face: 'zavier', eye: ATDOOR, size: [0.18, 0.22], why: 'both; and a doctor for both' },
        Object.assign({ t: T.altar, why: 'the same bowl: now for two' }, ALTAR),
        Object.assign({ t: T.balcony, out: ['lily', 'rose', 'zavier'], why: 'the boy under the water, and her voice over him: why is he still ill?' }, WATER),
        { t: T.ly54B2 + 2.3, face: 'lily', eye: [300.95, 1.35, 4.2], size: [0.19, 0.24], out: ['ryan'], why: 'she has a right to ask it; and his answer begins on her face' },
        Object.assign({ t: T.balcony + 7.74, push: 1.1, why: 'he answers her, not himself: "I should have got all of you out first."' }, OVERHIM),
        { t: T.zv54B8 - 0.2, wide: [299.93, 1.62, 0.1], at: [300.02, 1.2, 3.4], fov: [48, 32], focus: 'zavier', push: 1.08, why: 'past the two women who wait: he sees to the one who is ill, by day, away from it: how it should have been done' },
        { t: T.zv54B8 + 8.0, face: 'zavier', eye: [299.3, 1.42, 4.1], size: [0.2, 0.25], out: ['ryan', 'lily', 'rose'], why: '"Next time we walk away first": he says it to himself, and means it' },
        Object.assign({ t: T.later, why: 'the same door; three go' }, DOOR),
        { t: T.zv54B10 - 0.2, eyes: true, why: 'the trees, by daylight' }
      ],
      /* ---------------------------------------------------------------- C · WHAT DO YOU SEE? A question is a pointing finger. Each word turns another face up, and the last is his own */
      C: (T) => [
        { t: 0, wide: BOY, at: [[10.95, 1.42, -19.25], [10.61, 1.4, -19.2]], fov: [52, 38], to: { at: [[11.22, 1.42, -19.45], [10.72, 1.4, -19.2]] }, starts: 2.6, ends: 5.2, hand: 0, key: FELL(38), focus: 'ryan', rack: [[4.2, 'zavier']], why: 'the same picture of the boy; the man comes up behind him, stands beside him, and looks where he looks' },
        { t: T.ry54C1 - 0.15, only: 'desktop', face: 'ryan', size: 0.31, x: -0.1, eye: [10.35, 1.42, -21.0], hand: 0, key: FELL(38), why: 'he is asked, so he tells: "Like somebody sitting."' },
        { t: T.ry54C1 - 0.15, only: 'phone', face: 'ryan', size: 0.26, eye: [10.35, 1.42, -21.0], hand: 0, key: FELL(38), out: ['zavier'], why: 'he is asked, so he tells: "Like somebody sitting."' },
        { t: T.js54C1 - 0.2, wide: [11.3, 1.5, -13.6], at: [[11.92, 1.4, -9.05], [11.75, 1.4, -9.0]], fov: [46, 32], key: POST(-35), focus: 'jason', rack: [[2.0, 'lily']], why: 'the first face goes up: Jason comes to see. Behind him she calls him back, and it is too late' },
        { t: T.zv54C2 - 0.15, face: 'zavier', size: [0.26, 0.31], side: 20, x: [0.12, 0.42], key: FELL(-30), why: 'he cannot leave it: "Sitting how?"' },
        { t: T.ry54C2 - 0.1, face: 'meiling', size: [0.21, 0.25], far: [1.9, 2.1], side: 12, key: UPLIT(-28), out: ['benny', 'ravi', 'mala', 'lily', 'desmond', 'rose'], why: '"Legs hanging down.": a word, and who hears it, and looks' },
        { t: T.ry54C2 + C2LONG, face: 'rose', size: [0.21, 0.25], far: [1.9, 2.1], side: -12, key: UPLIT(28), out: ['benny', 'ravi', 'mala', 'lily', 'desmond', 'meiling'], why: '"Long.": another word, another face' },
        { t: T.ry54C2 + C2HEAD, wide: [10.35, 1.4, -21.0], at: [11.05, 1.5, -19.6], fov: [34, 24], hand: 0, key: FELL(38), why: '"The head is like this.": he shows it' },
        { t: T.up - 0.12, eyes: true, why: 'and his own eyes go up' },
        { t: T.up + 1.36, wide: BRANCH, at: [11.0, 0.4, -16.2], fov: [48, 38], hand: 0, why: 'FROM ABOVE, once: "It\'s looking at me." All of them look into the lens' },
        { t: T.zv54C3 - 0.12, face: 'zavier', eye: [11.35, 1.5, -16.75], size: [0.26, 0.31], x: [0.08, 0.35], key: POST(-35), why: 'he hears himself; and he turns round to all of them: "Eyes down." Beside him the boy\'s back: he still looks' },
        { t: T.zv54C4 - 0.1, wide: [13.6, 0.22, -6.6], at: [11.2, 0.35, -6.2], fov: [52, 36], why: 'where eyes are safe: feet, going home' },
        { t: T.walk, with: 'zavier', from: 'before', key: POST(-35), far: [3.3, 2.5], fov: [50, 40], x: [0.4, 0.3], aside: -0.35, why: 'he does not look at any of them' },
        { t: T.village, face: 'jason', size: [0.15, 0.17], side: 14, far: [2.6, 2.9], out: ['meiling', 'desmond', 'ravi', 'mala', 'benny'], why: 'three who say what they saw, and with each of them it comes closer: he saw nothing' },
        { t: T.ml54C1 - 0.12, face: 'meiling', size: [0.21, 0.25], side: -16, far: 2, out: ['jason', 'ravi', 'mala'], why: 'she saw the legs' },
        { t: T.rs54C1 - 0.12, face: 'rose', size: [0.27, 0.34], side: -16, far: [1.8, 1.9], out: ['jason', 'meiling'], why: 'she saw the hair' },
        { t: T.zv54C5 - 0.15, two: ['rose', 'meiling'], eye: [0.1, 1.45, 79.8], fov: [36, 24], out: ['ryan', 'lily', 'jason', 'benny', 'ravi', 'mala', 'desmond'], push: 1.12, why: 'the two who only heard it. Now they are the ones who look back down the road; and nothing shows us what is there' },
        Object.assign({ t: T.morning, why: 'the same door' }, DOOR),
        { t: T.ly54C2 + 1.4, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'ryan', rack: [[2.6, 'lily']], why: 'he has gone on saying it all night; it has her now too' },
        { t: T.zv54C6 - 0.15, face: 'zavier', eye: ATDOOR, size: [0.19, 0.23], why: 'a doctor, today' },
        Object.assign({ t: T.altar, why: 'the bowl, the candle, his face over them' }, ALTAR),
        Object.assign({ t: T.balcony, out: ['lily', 'zavier'], why: 'the boy under the water; "Last night I asked you what you saw."' }, WATER),
        { t: T.zv54C7 + 5.4, over: 'ryan', on: 'zavier', eye: [298.98, 1.28, 3.78], fov: [42, 30], push: 1.1, out: ['lily'], why: '"I should not have asked.": he says it to the boy, at the boy\'s own height' },
        Object.assign({ t: T.zv54C7 + 11.2, out: ['lily', 'zavier'], why: 'and the boy takes it in: "Not even me. You walk." "Okay, Brother."' }, WATER),
        { t: T.later, wide: [299.95, 1.5, 4.9], at: [299.1, 1.3, -0.7], fov: [50, 38], to: { eye: [299.45, 1.52, 2.4], at: [299.02, 1.46, -0.7], fov: [44, 32] }, starts: 2.2, ends: 7.7, focus: 'zavier', why: 'alone, with what he had not known; and we come in to him' },
        { t: T.zv54C9 - 0.2, eyes: true, why: 'the trees, by daylight' }
      ],
      /* ---------------------------------------------------------------- D · IT'S A TREE. He calls it nothing, to make them brave, and ten lights go up. They find nothing. Then it is not sitting any more: the next picture is at their own height, behind their backs */
      D: (T) => [
        { t: 0, face: 'zavier', size: [0.17, 0.21], side: 8, far: [1.8, 2.0], key: POST(-38), why: 'the only one who has decided what it is; behind him one torch after another comes on' },
        { t: T.beams - 0.1, eyes: true, why: 'the tree under ten lights (Chad\'s own picture): nothing' },
        { t: T.bn54D1 - 0.1, wide: [8.0, 9.4, -25.2], at: [11.2, 0.6, -9.0], fov: [42, 30], hand: 0, why: 'FROM ABOVE, once: ten lights in its eyes. "Ya, nothing what."' },
        { t: T.ry54D1 - 0.1, wide: BOY, at: [[11.14, 1.45, -19.3], [11.0, 1.43, -19.2]], fov: [52, 38], hand: 0, key: FELL(38), why: 'the same picture of the boy: nobody comes to him. Ten lights go over his head' },
        { t: T.ry54D2 - 0.12, face: 'ryan', size: [0.3, 0.35], eye: [10.4, 1.45, -21.1], hand: 0, key: FELL(38), why: '"It\'s not sitting anymore."' },
        { t: T.rs54D1 - 0.35, wide: [10.95, 1.4, -1.5], at: [[10.85, 1.3, -8.0], [11.1, 1.3, -8.0]], fov: [54, 40], hand: 0, why: 'AND WE ARE DOWN HERE, at their own height, behind their backs. Auntie Rose turns round' },
        { t: T.zv54D2 - 0.1, wide: [10.1, 1.4, 4.4], at: [11.2, 1.3, -5.0], fov: [54, 40], key: { side: -30, up: -6, color: PHONE, wide: 75, far: 5 }, why: 'they run past us, and when they are past he is there, too far off, calling' },
        { t: T.walk + 0.26, with: 'jason', from: 'before', key: POST(60, 15), far: [2.1, 1.9], fov: [46, 34], out: ['benny'], why: 'a slipper on the road, a man\'s breath: he hears it, and he is the only one who stops' },
        { t: T.walk + 1.52, wide: [[10.6, 0.62, -2.2], [9.9, 0.6, -1.7]], at: [[11.05, 0.86, 0.35], [10.51, 0.82, 0.3]], fov: [54, 40], key: UPLIT(-35, 6), focus: 'jason', out: ['zavier'], why: 'past Uncle Benny, who is down: they have all run on, and look back from far; and the one who laughs at everything is the one who turns round' },
        { t: T.zv54D3 - 0.1, wide: [10.2, 0.78, 3.0], at: [[10.95, 0.98, 0.55], [10.29, 0.96, 0.4]], fov: [52, 37], key: UPLIT(-35, 6), focus: 'benny', rack: [[3.6, 'zavier']], out: ['mala', 'ravi', 'desmond', 'lily', 'rose', 'meiling'], why: 'the two on the ground; and over them, where he has stopped, the one who told them it was nothing' },
        { t: T.village, over: 'zavier', on: 'lily', with: ['ryan'], size: [0.17, 0.19], y: [0.3, 0.14], why: 'she calls him to account, before all of them' },
        { t: T.zv54D4 - 0.15, over: 'lily', on: 'zavier', size: [0.21, 0.26], aside: [-0.24, 0.72], why: 'he meant well' },
        { t: T.ly54D2 - 0.15, face: 'lily', size: [0.23, 0.28], side: -14, far: [1.8, 2.0], out: ['ryan'], why: '"Now all scared."' },
        Object.assign({ t: T.morning, stand: { rose: [-0.02, -0.25, 0], meiling: [0.12, 0.1, 0] }, why: 'the same door, and how many stand in it' }, DOOR),
        { t: T.zv54D6 - 0.15, wide: [299.6, 1.55, 1.9], at: [296.4, 1.15, -1.5], fov: [58, 44], why: 'the whole room full of what one word did' },
        Object.assign({ t: T.altar, why: 'the bowl, again, and again' }, ALTAR),
        Object.assign({ t: T.balcony, out: ['lily', 'benny', 'rose', 'meiling', 'zavier'], why: '"Is it my fault?" And "No." is on the boy\'s face too' }, WATER),
        Object.assign({ t: T.zv54D7 + 1.2, out: ['benny', 'rose', 'meiling'], why: 'he takes it off the boy and puts it on himself' }, OVERHIM),
        Object.assign({ t: T.zv54D7 + 5.0, out: ['lily', 'benny', 'rose', 'meiling', 'zavier'], why: 'and we see it leave the boy\'s face' }, WATER),
        { t: T.later, eyes: true, why: 'evening before they are all seen to: the stool, and nobody on it' },
        { t: T.zv54D9 - 0.2, face: 'zavier', eye: [300.32, 1.5, 2.2], size: [0.2, 0.25], push: 1.1, why: '"because I could not see it"' }
      ]
    };
    return { open: (O) => lit(SHOTS.open(O)), fence: (F) => lit(SHOTS.fence(F)), turn: (T) => lit(SHOTS.turn(T)), A: (T) => lit(SHOTS.A(T)), B: (T) => lit(SHOTS.B(T)), C: (T) => lit(SHOTS.C(T)), D: (T) => lit(SHOTS.D(T)) };
  })();
