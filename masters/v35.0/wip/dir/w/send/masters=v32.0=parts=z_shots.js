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
    const SKY = { side: -115, up: 42, k: 2.2, color: MOON, wide: 60, far: 14 };
    const SHOTS = {
      /* ---------------------------------------------------------------- A GOOD EVENING. Ten people after supper talk themselves into a walk in the dark; and there is one among them nobody is watching. He is at the edge of the picture before anybody has noticed him, soft, looking out of it.
         MASTER ZAVIER IS ONE OF THEM, and crosses over: in the light by the kerb, a step behind the boy, till he has made up his mind (62.9); then past them, out of the light, onto the path, and he stands between them and the road (two strangers who read these pictures without a word took him for a ghost, or for somebody they waited for, while he stood alone before the dark from the first second).
         THE DARK IS ON THE RIGHT of every picture until the word is said (37.6) and we see what is there: the lens stands on the road's side of them or looks at them from it. Two people keep their sides through a talk */
      open: (O) => [
        { t: 0, wide: [5.72, 1.5, 80.9], at: [[-0.1, 1.75, 98.6], [-0.1, 2.05, 98.6]], fov: [46, 27], to: { eye: [[4.95, 1.5, 84.2], [4.3, 1.5, 87.6]], at: [[-0.2, 1.62, 98.6], [-0.25, 1.62, 98.6]], fov: [45, 24] }, hand: 0.6, why: 'along a look, from its far end: out of the dark, slowly nearer to a bright place full of people. All of them are with somebody, Master Zavier too; one, at the kerb, looks straight at us' },
        { t: O.bn54o1 - 0.25, only: 'desktop', wide: [9.0, 1.4, 97.0], at: [-1.4, 1.24, 97.6], fov: 10, to: { at: [-1.4, 1.28, 97.42], fov: 9.6 }, starts: O.ly54o1 - O.bn54o1 - 0.6, ends: O.ly54o1 - O.bn54o1 + 1.8, focus: 'benny', rack: [[O.ly54o1 - O.bn54o1 - 0.2, 'lily'], [O.ly54o1 - O.bn54o1 + 2.6, 'ryan']], soft: 2.5, why: 'ONE PICTURE. The old couple over their plates, and Master Zavier at their table\'s end, who likes them. Then his aunt turns round, "Ryan, enough or not?", and the focus comes back with her to the one who has looked the other way all the time' },
        { t: O.bn54o1 - 0.25, only: 'phone', wide: [-0.62, 1.25, 100.35], at: [-1.33, 1.14, 97.5], fov: 30, focus: 'benny', why: 'the old couple over their plates: him, past her shoulder. She is waiting for him to finish' },
        { t: O.rs54o1 - 0.12, only: 'phone', wide: [-0.62, 1.22, 96.0], at: [-1.33, 1.1, 98.9], fov: 33, focus: 'rose', stand: { ravi: [-0.55, 0.1, 0], mala: [0.25, 0.05, 0] }, why: 'and she has counted; behind her, soft, two more of them, he with her bag' },
        { t: O.ly54o1 - 0.2, only: 'phone', wide: [5.0, 1.46, 97.35], at: [1.72, 1.37, 96.56], fov: 26, focus: 'lily', rack: [[2.6, 'ryan']], out: ['zavier', 'benny'], why: 'his aunt turns round to him; on "so quiet" the focus comes from her to him. She looks at him; he looks out of the picture' },
        { t: O.ry54o1 - 0.1, only: 'desktop', wide: [4.0, 1.5, 95.1], at: [1.72, 1.42, 96.98], fov: 20, to: { eye: [3.92, 1.5, 95.18] }, focus: 'ryan', rack: [[O.ly54o2 - O.ry54o1 - 0.05, 'lily'], [O.zv54o2 - O.ry54o1 - 0.1, 'zavier']], why: 'ONE PICTURE, TEN SECONDS: the boy in front, looking out past us, his aunt behind his shoulder. He answers her over his shoulder and comes back to the dark: his polite face is theirs, the other one is ours. "Brother, this one my nephew": the focus goes to her; and Master Zavier leaves the old couple\'s table and comes, behind the boy\'s other shoulder: "Welcome, Ryan.", kind; and he looks where the boy looks. The boy has heard neither' },
        { t: O.ry54o1 - 0.1, only: 'phone', wide: [4.0, 1.5, 95.1], at: [1.93, 1.42, 96.7], fov: 34, to: { eye: [3.96, 1.5, 95.14], at: [1.88, 1.41, 96.65] }, focus: 'ryan', rack: [[O.ly54o2 - O.ry54o1 - 0.05, 'lily']], why: 'the boy in front, looking out past us, his aunt behind his shoulder: he answers her and comes back to the dark; then she shows him to "Brother", proud, and he has not heard' },
        { t: O.zv54o2 - 0.2, only: 'phone', wide: [4.25, 1.5, 95.35], at: [1.7, 1.48, 97.45], fov: 30, focus: 'zavier', out: ['lily', 'benny', 'rose'], why: 'the first of his face, behind the boy\'s other shoulder: kind; and he looks where the boy looks' },
        { t: O.js54o1 - 0.25, only: 'desktop', wide: [0.29, 1.4, 98.27], at: [0.05, 1.36, 100.8], fov: 30, focus: ['jason', 'meiling'], why: 'the two in the light, and two more behind them: nobody means any harm' },
        { t: O.js54o1 - 0.25, only: 'phone', over: 'meiling', on: 'jason', eye: [-1.9, 1.5, 99.4], fov: 30, out: ['rose', 'benny'], why: 'the two in the light, he past her: nobody means any harm' },
        { t: O.ml54o1 - 0.12, only: 'phone', over: 'jason', on: 'meiling', size: 0.17, out: ['desmond'], why: 'and she asks him' },
        { t: O.js54o2 - 0.1, only: 'desktop', wide: [0.3, 1.82, 103.4], at: [0.45, 1.36, 88.0], fov: 38, to: { eye: [0.32, 1.78, 102.7] }, why: 'the word opens the other side: from behind all their backs, for the first time, the road, and nobody on it. One after another they look round at it. The boy at the kerb has been looking there all evening' },
        { t: O.js54o2 - 0.1, only: 'phone', wide: [2.9, 1.56, 100.2], at: [2.02, 1.36, 88.6], fov: 34, to: { eye: [2.82, 1.55, 99.6] }, out: ['zavier', 'desmond'], why: 'the word, over the boy\'s back: the road, a lamp, and the next one a long way off. He has been looking there all evening' },
        { t: O.ds54o1 - 0.1, only: 'desktop', wide: [1.2, 1.5, 102.55], at: [1.32, 1.32, 98.9], fov: 18, focus: 'desmond', why: 'fear is allowed here, and it is funny. Behind him, soft, the three who have not laughed: his aunt, Master Zavier, the boy\'s back' },
        { t: O.ds54o1 - 0.1, only: 'phone', over: 'jason', on: 'desmond', size: 0.16, out: ['lily', 'zavier'], why: 'fear is allowed here, and it is funny' },
        { t: O.js54o3 - 0.15, wide: [-0.36, 1.55, 98.75], at: [[1.72, 1.46, 97.5], [1.62, 1.46, 97.32]], fov: [32, 24], focus: 'zavier', out: ['desmond'], why: '"Just see see.": how the laugh lands. All teeth, off the picture; the one who does not laugh; and behind him, soft, the boy' },
        { t: O.ly54o3 - 0.15, face: 'lily', eye: [0.75, 1.4, 98.35], size: [0.26, 0.33], out: ['desmond', 'ryan', 'zavier'], why: 'THE RULE, to Jason and to us: an old woman, stern now, with the dark behind her' },
        { t: O.ly54o3 + 3.85, wide: [2.5, 1.5, 94.3], at: [[2.16, 1.44, 96.6], [2.02, 1.44, 96.6]], fov: [36, 22], focus: 'ryan', soft: 2.5, out: ['ravi', 'mala'], why: '"Don\'t anyhow point, don\'t anyhow say.": said behind his back. The one who should hear it looks straight at us, at the dark; and Master Zavier looks at him' },
        { t: O.js54o4 - 0.15, only: 'desktop', wide: [3.35, 1.7, 97.05], at: [0.55, 1.38, 99.15], fov: 38, focus: ['desmond', 'jason', 'meiling'], out: ['rose', 'benny', 'ryan', 'lily'], why: '"Brother is here what.": past his shoulder, their heads come round to him, one after another' },
        { t: O.js54o4 - 0.15, only: 'phone', wide: [2.6, 1.7, 96.5], at: [1.08, 1.44, 99.1], fov: 42, focus: ['desmond', 'jason'], out: ['rose', 'ryan', 'lily'], why: '"Brother is here what.": past his shoulder, their heads come round to him, one after another' },
        { t: O.js54o4 + 2.45, wide: [1.55, 1.62, 97.85], at: [2.42, 1.47, 96.3], fov: [44, 26], focus: 'ryan', out: ['zavier', 'lily'], why: 'and one that does not' },
        { t: O.zv54o3 - 0.15, wide: [0.36, 1.56, 98.25], at: [[1.62, 1.5, 97.5], [1.55, 1.5, 97.35]], fov: [40, 28], to: { at: [[2.12, 1.45, 96.78], [1.9, 1.46, 97.0]] }, starts: 1.7, ends: 3.8, focus: 'zavier', rack: [[2.7, 'ryan']], out: ['desmond'], why: 'he makes up his mind, and does not like it; and he goes, through them, close by us, out of the light. What he leaves in the picture is the boy' },
        { t: O.zv54o4 - 0.1, wide: [0.29, 1.6, 102.6], at: [0.2, 1.42, 94.1], fov: [40, 28], to: { eye: [0.25, 1.56, 97.6], at: [0.2, 1.46, 94.1] }, starts: 0.5, ends: 7.4, why: 'the road again, and now he stands before it: we are one of those he says it to, from between their backs, forward, until at "behind me" nobody stands between us and him' },
        { t: O.ds54o2 - 0.4, wide: [1.99, 1.42, 97.1], at: [[1.13, 1.46, 98.92], [1.02, 1.49, 98.9]], fov: [31, 20.5], focus: 'desmond', why: 'already in the middle, between the two who talked him into it. The last laugh for a while' },
        { t: O.turn - 0.15, face: 'ryan', eye: [1.69, 1.47, 94.79], size: [0.34, 0.4], push: 1.06, why: 'the nearest of the film, still, from where Master Zavier stands; her voice from outside it. His eyes come to her for as long as the lie takes, and go back' },
        { t: O.road + 0.35, eyes: true, why: 'his own eyes go where the boy\'s were: the road. Where the lens stood in the first picture there is nothing' }
      ],
      /* ---------------------------------------------------------------- NOTHING TO SEE. They came to see something, there is nothing to see, and that is when they stop being careful. Of the ten only two do not look at it: he, who stands with his back to it; and the boy, who looks back down the road */
      fence: (F) => [
        { t: 0, eyes: true, why: 'the place itself: his torch goes up the stair to the fence, the wall, the name' },
        { t: F.js54f1 - 0.2, only: 'phone', wide: [1.0, 1.42, -166.35], at: [0.42, 1.4, -170.4], fov: 50, focus: 'ryan', rack: [[2.4, ['lily', 'benny', 'rose']]], why: 'eight faces turned up to it, let down; and the ninth, nearest to us, who looks the other way: at the road home' },
        { t: F.js54f1 - 0.2, only: 'desktop', wide: FN_(-5.4, -5.9, 2.7), at: FN_(-5.55, 0.6, 1.05), fov: 33, key: { side: -40, up: 10, k: 2.6, color: PHONE, wide: 75, far: 7 }, why: 'from the stair: faces turned up at it by twos and threes, let down. The boy is not looking at it' },
        { t: F.bn54f1 - 0.25, wide: [FN_(-4.1, -1.45, 1.36), FN_(-5.7, -2.0, 1.34)], at: [FN_(-5.75, 0.5, 1.4), FN_(-5.72, 0.5, 1.42)], fov: [31, 21], focus: 'benny', push: 1.18, out: ['desmond'], why: 'the one kind move of the film: he sees a hospital, where people were looked after; and she, who knows all his stories, listens to this one' },
        { t: F.ml54f1 - 0.2, wide: [-3.7, 1.6, -174.4], at: [[-23.6, 11.6, -158.4], [-22.7, 12.4, -157.4]], fov: [10, 7], torch: 1, why: 'her look, answered: the board, the line they do not cross' },
        { t: F.zv54f1 - 0.15, wide: [[2.6, 1.4, -178.4], [2.6, 1.4, -178.4]], at: [-6.3, 2.75, -171.0], fov: [60, 48], key: SKY, why: 'he stands between them and it, small under it' },
        { t: F.js54f2 - 0.15, wide: [-22.9, 13.7, -157.7], at: [-0.2, 0.4, -172.3], fov: [30, 20], hand: 0, key: Object.assign({}, SKY, { side: 150, far: 18 }), why: 'FROM UP THERE: small lights at the bottom of a dark slope, a thin voice. Dead still. Nobody answers' },
        { t: F.zv54f2 - 0.15, face: 'zavier', size: [0.2, 0.24], side: 18, push: 1.5, why: 'eleven seconds on one face: he feels it, and does not tell them' },
        { t: F.js54f3 - 0.15, only: 'desktop', wide: FN_(-2.95, -1.75, 1.36), at: FN_(-2.97, 0.7, 1.4), fov: 22, focus: 'jason', why: 'one way to take it' },
        { t: F.js54f3 - 0.15, only: 'phone', over: 'meiling', on: 'jason', size: 0.18, why: 'one way to take it' },
        { t: F.ds54f1 - 0.15, wide: FN_(-2.3, -2.95, 1.46), at: [FN_(-4.45, -1.6, 1.46), FN_(-4.75, -1.4, 1.42)], fov: [26, 21], focus: 'desmond', why: 'the other way to take it; behind him, soft, the boy, who still looks down the road' },
        { t: F.zv54f4 - 0.15, wide: [4.5, 1.5, -180.8], at: [-1.7, 3.0, -172.9], fov: [62, 48], key: SKY, why: 'how small they are under it; and home is to the left' },
        { t: F.back + 0.05, face: 'zavier', size: [0.24, 0.29], eye: [-4.15, 1.6, -172.95], out: ['jason', 'meiling'], why: 'something makes him look back: we see him see it before we see it' },
        { t: F.vision, eyes: true, why: 'his sight opens: red smoke from the ground to the roof; and he turns them home' }
      ],
      /* ---------------------------------------------------------------- THE BOY SAYS IT. His back; then from where it sits; then his face; then the face of the one who knows that look from the inside. Nothing moves in any of them */
      turn: (T) => [
        { t: 0, eyes: true, why: 'the boy\'s back on the path under the great limb: said without a face; then, the chapter\'s own cut, from above, through the leaves' },
        { t: T.back, face: 'ryan', size: [0.28, 0.32], eye: BOY, hand: 0, why: 'at last his face, from in front: lifted past us' },
        { t: T.zv54t1 + 2.3, face: 'zavier', size: [0.22, 0.27], side: 20, push: 1.35, why: 'he had that look himself once: so it falls on him' },
        { t: T.stop - 0.45, eyes: true, why: 'the question: the boy' }
      ],
      /* ---------------------------------------------------------------- A · DON'T LOOK. JUST WALK. Not knowing what it is, he knows what not to do; and he brings them home by keeping their eyes on the ground. Nobody in it looks back: we do, and see the tree behind them, and nothing happens */
      A: (T) => [
        { t: 0, eyes: true, why: 'he says it to the boy\'s back' },
        { t: T.ry54A1 - 0.1, wide: BOY, at: [[10.95, 1.42, -19.25], [11.0, 1.4, -19.2]], fov: [52, 38], hand: 0, focus: 'ryan', rack: [[6.0, 'zavier']], why: 'ONE PICTURE: the boy\'s face, held by it; behind him, small, the man who said it comes up the path, is there, and turns him round. The boy\'s back is to us, and to it' },
        { t: T.hold - 0.25, eyes: true, why: 'the walk is the player\'s: his eyes, on the ground' },
        { t: T.ds54A1 - 0.12, two: ['desmond', 'jason'], eye: [11.4, 1.6, -11.4], cut: 'waist', only: 'desktop', out: ['ryan', 'zavier'], why: 'two ways to be afraid: one will not look, one cannot help wanting to' },
        { t: T.ds54A1 - 0.12, only: 'phone', face: 'desmond', eye: [11.35, 1.55, -10.9], size: 0.2, out: ['ryan', 'zavier'], why: 'one way to be afraid: he will not look' },
        { t: T.js54A1 - 0.15, only: 'phone', face: 'jason', eye: [11.55, 1.55, -10.9], size: 0.2, out: ['ryan', 'zavier'], why: 'and the other: he cannot help wanting to' },
        { t: T.zv54A3 - 0.15, only: 'desktop', two: ['zavier', 'ryan'], eye: [11.25, 1.5, -8.3], cut: 'waist', out: ['desmond', 'jason'], why: '"Walk first." Behind them, for us to see and not for them, the tree' },
        { t: T.zv54A3 - 0.15, only: 'phone', face: 'zavier', eye: [11.2, 1.5, -7.9], size: 0.2, out: ['desmond', 'jason', 'ryan'], why: '"Walk first." Behind him, for us to see and not for him, the tree' },
        { t: T.walk, with: 'zavier', from: 'before', far: [3.3, 2.5], fov: [50, 40], x: [0.4, 0.3], aside: -0.35, out: ['desmond', 'jason'], why: 'we go home with the two of them, backwards, the tree behind them all the way: nobody looks round, and nothing comes' },
        { t: T.zv54A4 + 7.6, wide: [10.3, 1.2, -17.5], at: [9.7, 1.3, 8.0], fov: [24, 16], hand: 0, why: '"And most importantly, we left.": from where it stays. Ten backs going into the light' },
        { t: T.village, only: 'desktop', two: ['lily', 'ryan'], cut: 'chest', out: ['meiling', 'jason', 'desmond'], why: 'she asks him again; and this time he looks at her' },
        { t: T.village, only: 'phone', over: 'lily', on: 'ryan', size: 0.19, out: ['meiling', 'jason', 'desmond'], why: 'she asks him again; and this time he looks at her' },
        { t: T.zv54A5 - 0.15, wide: [1.35, 1.72, 76.7], at: [[-0.65, 1.3, 83.4], [-0.35, 1.3, 83.4]], fov: [50, 34], why: 'past him, who still stands between them and the dark: all of them look at him, the boy too' },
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
        { t: T.go + 4.75, over: 'zavier', on: 'ryan', eye: [[10.9, 1.62, -21.55], [11.25, 1.64, -21.35]], x: [-0.3, -0.18], size: [0.17, 0.22], focus: 'ryan', rack: [[7.0, 'ravi']], why: 'he stands between it and the boy, close, and sees only him: the breath, the gold, "...Brother?". It worked. And behind, soft, eight people come and stand; the focus goes to them as their faces tip up' },
        { t: T.ml54B1 - 0.2, only: 'desktop', wide: [11.7, 1.5, -20.2], at: [8.67, 1.36, -19.56], fov: 36, focus: ['rose', 'benny', 'jason', 'meiling'], out: ['zavier', 'mala', 'ravi'], why: 'past the boy, who is himself again: the others are not. "Got something ah?" "Where? Where?"' },
        { t: T.ml54B1 - 0.2, only: 'phone', face: 'meiling', size: 0.2, side: 20, out: ['mala'], why: '"Got something ah?"' },
        { t: T.js54B1 - 0.15, only: 'phone', two: ['jason', 'rose'], cut: 'waist', why: '"Where? Where?"' },
        { t: T.zv54B3 - 0.1, wide: BRANCH, at: [9.7, 0.2, -18.6], fov: [36, 27], hand: 0, why: 'FROM ABOVE, once: what he had not seen: eight faces turned up to it, and two that are not' },
        { t: T.zv54B4 - 0.15, over: 'ryan', on: 'zavier', size: [0.19, 0.24], why: 'now he has: past the boy he brought back, his eyes on the eight he had not seen; behind him what they look at' },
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
        { t: 0, wide: BOY, at: [[10.95, 1.42, -19.25], [11.0, 1.4, -19.2]], fov: [52, 38], to: { at: [[11.22, 1.42, -19.45], [11.0, 1.4, -19.2]] }, starts: 2.6, ends: 5.2, hand: 0, focus: 'ryan', rack: [[4.2, 'zavier']], why: 'the same picture of the boy; the man comes up behind him, stands beside him, and looks where he looks' },
        { t: T.ry54C1 - 0.15, only: 'desktop', face: 'ryan', size: 0.31, eye: [10.35, 1.42, -21.0], hand: 0, why: 'he is asked, so he tells: "Like somebody sitting."' },
        { t: T.ry54C1 - 0.15, only: 'phone', face: 'ryan', size: 0.26, eye: [10.35, 1.42, -21.0], hand: 0, out: ['zavier'], why: 'he is asked, so he tells: "Like somebody sitting."' },
        { t: T.js54C1 - 0.2, wide: [11.3, 1.5, -13.6], at: [[11.92, 1.4, -9.05], [11.75, 1.4, -9.0]], fov: [46, 32], focus: 'jason', rack: [[2.0, 'lily']], why: 'the first face goes up: Jason comes to see. Behind him she calls him back, and it is too late' },
        { t: T.zv54C2 - 0.15, face: 'zavier', size: [0.26, 0.31], side: 20, why: 'he cannot leave it: "Sitting how?"' },
        { t: T.ry54C2 - 0.1, face: 'meiling', size: [0.21, 0.25], far: [1.9, 2.1], side: 12, out: ['benny', 'ravi', 'mala', 'lily', 'desmond', 'rose'], why: '"Legs hanging down.": a word, and who hears it, and looks' },
        { t: T.ry54C2 + C2LONG, face: 'rose', size: [0.21, 0.25], far: [1.9, 2.1], side: -12, out: ['benny', 'ravi', 'mala', 'lily', 'desmond', 'meiling'], why: '"Long.": another word, another face' },
        { t: T.ry54C2 + C2HEAD, wide: [10.35, 1.4, -21.0], at: [11.05, 1.5, -19.6], fov: [34, 24], hand: 0, why: '"The head is like this.": he shows it' },
        { t: T.up - 0.12, eyes: true, why: 'and his own eyes go up' },
        { t: T.up + 1.36, wide: BRANCH, at: [11.0, 0.4, -16.2], fov: [48, 38], hand: 0, why: 'FROM ABOVE, once: "It\'s looking at me." All of them look into the lens' },
        { t: T.zv54C3 - 0.12, face: 'zavier', size: [0.26, 0.31], side: 18, why: 'he hears himself: "Eyes down."' },
        { t: T.zv54C4 - 0.1, wide: [13.6, 0.22, -6.6], at: [11.2, 0.35, -6.2], fov: [52, 36], why: 'where eyes are safe: feet, going home' },
        { t: T.walk, with: 'zavier', from: 'before', far: [3.3, 2.5], fov: [50, 40], x: [0.4, 0.3], aside: -0.35, why: 'he does not look at any of them' },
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
        { t: 0, face: 'zavier', size: [0.17, 0.21], side: 8, far: [1.8, 2.0], why: 'the only one who has decided what it is; behind him one torch after another comes on' },
        { t: T.beams - 0.1, eyes: true, why: 'the tree under ten lights (Chad\'s own picture): nothing' },
        { t: T.bn54D1 - 0.1, wide: [8.0, 9.4, -25.2], at: [11.2, 0.6, -9.0], fov: [42, 30], hand: 0, why: 'FROM ABOVE, once: ten lights in its eyes. "Ya, nothing what."' },
        { t: T.ry54D1 - 0.1, wide: BOY, at: [[11.14, 1.45, -19.3], [11.0, 1.43, -19.2]], fov: [52, 38], hand: 0, why: 'the same picture of the boy: nobody comes to him. Ten lights go over his head' },
        { t: T.ry54D2 - 0.12, face: 'ryan', size: [0.3, 0.35], eye: [10.4, 1.45, -21.1], hand: 0, why: '"It\'s not sitting anymore."' },
        { t: T.rs54D1 - 0.35, wide: [10.95, 1.4, -1.5], at: [[10.85, 1.3, -8.0], [11.1, 1.3, -8.0]], fov: [54, 40], hand: 0, why: 'AND WE ARE DOWN HERE, at their own height, behind their backs. Auntie Rose turns round' },
        { t: T.zv54D2 - 0.1, wide: [10.1, 1.4, 4.4], at: [11.2, 1.3, -5.0], fov: [54, 40], why: 'they run past us, and when they are past he is there, too far off, calling' },
        { t: T.walk + 0.26, with: 'jason', from: 'before', far: [2.1, 1.9], fov: [46, 34], out: ['benny'], why: 'a slipper on the road, a man\'s breath: he hears it, and he is the only one who stops' },
        { t: T.walk + 1.52, wide: [8.5, 0.55, 3.4], at: [10.5, 0.75, 5.4], fov: [54, 42], why: 'Uncle Benny is down. The one who laughs at everything is the one who turns back' },
        { t: T.zv54D3 - 0.1, wide: [10.35, 0.62, 7.3], at: [10.5, 0.95, 3.2], fov: [52, 40], out: ['mala', 'ravi', 'desmond'], why: 'the two on the ground; and over them, where he has stopped, the one who told them it was nothing' },
        { t: T.village, over: 'zavier', on: 'lily', with: ['ryan'], size: [0.17, 0.2], why: 'she calls him to account, before all of them' },
        { t: T.zv54D4 - 0.15, over: 'lily', on: 'zavier', size: [0.21, 0.26], why: 'he meant well' },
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
