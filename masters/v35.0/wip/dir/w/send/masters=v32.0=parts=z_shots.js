  /* ================================================================ THE FILMS SHOT AGAIN (masters/v32.0/parts/z_shots.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style that was done in ep 5 chp 5, the cinematic framing, cinematography, finding angles, zoomed out, zoomed in, over the shoulder"; R295: "The shots
     must all make cinematic and storytelling sense ... trying to bring the story to life"). Each film as a cut list over the film itself, which runs on underneath untouched (src/films/shots.mjs has the language). THE STORY COMES FIRST: docs/V35.0-E5C4.md 7 has the chapter's grammar, each film's page and every picture's reason; `why` is that reason in a line.
     The grammar in five words a rule: every look is answered, but Ryan's. Together, or alone: held. Nearer is less free. From above: what looks back. Near the tree the lens stands still.
     ONE LENS STANDS BEFORE THE BOY in the turn and in every answer (BOY54): in A a man comes and turns him round; in B he stands between; in C he comes and looks too; in D nobody comes, ten lights do. And one lens stands before his own door every morning (DOOR54): who is standing in it */
  const SHOTS54 = (() => {
    /* ONE LENS BEFORE THE BOY: beside him the lit poster on the shelter ("Eat together. Talk more."), behind him the path, the lamp, the others. BRANCH: where it sits. DOOR: his own door, every morning */
    const BOY = [[10.1, 1.45, -21.35], [9.8, 1.45, -21.3]], BRANCH = [6.97, 12.0, -27.6], DOOR = { wide: [297.3, 1.6, 2.1], at: [296.12, 1.2, -2.6], fov: [60, 46] };
    /* and in his flat: his face as they stand before him, the altar behind it; his face over the boy's wet head, from outside the rail; the boy's face, from the rail */
    const ATDOOR = [297.5, 1.52, -1.85], RAIL = { wide: [299.0, 1.45, 4.3], at: [300.68, 1.42, 2.5], fov: [36, 26] }, STOOL = [301.1, 1.12, 3.8];
    /* THE LIGHT ON THEM (`key`, shots.mjs) in the near pictures, from where the place would light them: the stalls and the last lamp, warm; near the tree cold, and little; at the hospital their own phones, held low. A wide picture has the place's own light, and the mornings the day */
    const LAMP = 0xffe0b0, MOON = 0xc9d8ff, PHONE = 0xe2ebff, lit = (L, key, from = 1e9) => L.map(q => q.eyes ? q : Object.assign({ torch: 0, key: q.t >= from - 0.01 || q.wide ? 0 : key }, q));
    const FN_ = (a, d, y) => { const [x, z] = roadPos(RS.stair + a, d); return [x, y, z]; };      // (at the hospital: metres along the road from the stair's foot, across it, up)
    const STALLS = { side: 58, up: 20, k: 0.95, color: LAMP, wide: 40, far: 3 }, LAST = { side: 50, up: 40, k: 1.05, color: LAMP, wide: 40, far: 3 }, COLD = { side: 52, up: 36, k: 0.8, color: MOON, wide: 36, far: 3 }, PHONES = { side: -34, up: 4, k: 2.4, color: PHONE, wide: 60, far: 2.2 }, SKY = { side: -115, up: 42, k: 2.2, color: MOON, wide: 60, far: 14 };
    const SHOTS = {
      /* ---------------------------------------------------------------- A GOOD EVENING. Ten people after supper talk themselves into a walk in the dark; and there is one among them nobody is watching. He is at the edge of the picture before anybody has noticed him, soft, looking out of it */
      open: (O) => [
        { t: 0, wide: [5.72, 1.5, 80.9], at: [[0.1, 1.7, 98.0], [-0.3, 2.1, 98.0]], fov: [46, 27], to: { eye: [4.75, 1.5, 85.3], at: [[0.1, 1.55, 98.0], [-0.2, 1.75, 98.0]], fov: [42, 24] }, hand: 0.6, key: { side: 14, up: 26, k: 1.3, color: LAMP, wide: 50, far: 12 }, why: 'along a look, from its far end: out of the dark, slowly nearer to a bright place full of people. All of them are with somebody; one, at the kerb, looks straight at us' },
        { t: O.bn54o1 - 0.25, only: 'desktop', wide: [9.0, 1.5, 97.45], at: [-2.0, 1.22, 96.93], fov: 8.2, to: { at: [-2.0, 1.27, 96.72], fov: 7.8 }, starts: O.ly54o1 - O.bn54o1 - 0.6, ends: O.ly54o1 - O.bn54o1 + 1.8, focus: 'benny', rack: [[O.ly54o1 - O.bn54o1 - 0.2, 'lily'], [O.ly54o1 - O.bn54o1 + 2.6, 'ryan']], blur: 3, key: { side: -52, up: 16, k: 1.15, color: LAMP, wide: 60, far: 7 }, why: 'ONE PICTURE. The old couple\'s joke, seen past somebody\'s shoulder. Then his aunt turns round, "Ryan, enough or not?", and the focus comes back with her: the shoulder is his. He was in the picture all the time' },
        { t: O.bn54o1 - 0.25, only: 'phone', wide: [5.36, 1.5, 96.86], at: [-2.11, 1.3, 96.9], fov: 10, focus: 'benny', blur: 3, key: STALLS, out: ['lily'], why: 'the old couple\'s joke, seen past somebody\'s shoulder' },
        { t: O.rs54o1 - 0.12, only: 'phone', wide: [-1.63, 1.42, 95.13], at: [-1.95, 1.34, 97.72], fov: 17, focus: 'rose', blur: 3, key: STALLS, why: 'and she has counted' },
        { t: O.ly54o1 - 0.2, only: 'phone', key: STALLS, wide: [5.0, 1.46, 97.35], at: [1.8, 1.36, 96.68], fov: 21, to: { at: [1.8, 1.4, 96.6] }, starts: 2.0, ends: 4.0, focus: 'lily', rack: [[2.6, 'ryan']], why: 'his aunt turns round to him; on "so quiet" the focus comes from her to him: the shoulder was his' },
        { t: O.ry54o1 - 0.1, wide: [1.24, 1.5, 94.67], at: [[2.34, 1.45, 96.58], [2.34, 1.465, 96.58]], fov: [17, 12], focus: 'ryan', blur: 2.6, key: STALLS, why: 'the first person alone in the film, from out there, where he looks. Polite; then his eyes go back past us, while she is already showing him to "Brother"' },
        { t: O.ly54o2 + 1.0, wide: [-0.2, 1.4, 96.3], at: [[1.6, 1.33, 96.63], [1.6, 1.37, 96.64]], fov: [36, 23], focus: 'lily', rack: [[1.6, 'ryan']], blur: 2.4, key: { side: -52, up: 18, k: 1.05, color: LAMP, wide: 44, far: 3 }, why: 'her moment: she is proud of him and wants him to belong. Over her shoulder he is looking the other way' },
        { t: O.zv54o2 - 0.2, only: 'phone', wide: [3.58, 1.55, 98.68], at: [0.2, 1.42, 94.1], fov: 8.6, focus: 'zavier', blur: 2.6, key: { side: 30, up: 14, k: 1.2, color: LAMP, wide: 40, far: 3 }, why: 'the first of his face: kind; and he has seen where the boy looks' },
        { t: O.zv54o2 - 0.2, only: 'desktop', over: 'ryan', on: 'zavier', size: 0.2, far: 1.9, key: { side: 30, up: 14, k: 1.25, color: LAMP, wide: 40, far: 3 }, why: 'the first of his face: kind; and he has seen where the boy looks' },
        { t: O.js54o1 - 0.25, only: 'desktop', two: ['meiling', 'jason'], cut: 'waist', why: 'the two in the light: nobody means any harm' },
        { t: O.js54o1 - 0.25, only: 'phone', over: 'meiling', on: 'jason', size: 0.17, why: 'the one in the light: he means no harm' },
        { t: O.ml54o1 - 0.12, only: 'phone', over: 'jason', on: 'meiling', size: 0.17, why: 'and she asks him' },
        { t: O.js54o2 - 0.1, only: 'desktop', wide: [0.3, 1.82, 103.4], at: [0.45, 1.36, 88.0], fov: 38, to: { eye: [0.32, 1.78, 102.7] }, why: 'the word opens the other side: from behind all their backs, for the first time, the road. One after another they look round at it. The boy at the kerb has been looking there all evening' },
        { t: O.js54o2 - 0.1, only: 'phone', wide: [2.9, 1.56, 100.2], at: [2.02, 1.36, 88.6], fov: 34, to: { eye: [2.82, 1.55, 99.6] }, why: 'the word, over the boy\'s back: the road, a lamp, and the next one a long way off. He has been looking there all evening' },
        { t: O.ds54o1 - 0.1, only: 'desktop', wide: [1.2, 1.5, 102.55], at: [1.05, 1.32, 98.9], fov: 18, focus: 'desmond', key: STALLS, why: 'fear is allowed here, and it is funny. Behind him, soft, where nobody looks, his aunt and the boy' },
        { t: O.ds54o1 - 0.1, only: 'phone', over: 'jason', on: 'desmond', size: 0.16, out: ['lily'], why: 'fear is allowed here, and it is funny' },
        { t: O.js54o3 - 0.15, over: 'desmond', on: 'jason', with: ['meiling'], size: [0.17, 0.19], why: 'all teeth: how such things begin' },
        { t: O.ly54o3 - 0.15, wide: [[-0.5, 1.42, 97.64], [0.2, 1.42, 98.24]], at: [[1.7, 1.31, 96.67], [1.86, 1.38, 96.64]], fov: [28, 23], focus: 'lily', rack: [[4.3, 'ryan']], key: STALLS, why: 'THE RULE, said to Jason, no cut. Behind her, his back to all of it, the one who should hear it: on "don\'t anyhow point" the focus leaves her and goes to him. He is looking down the road' },
        { t: O.js54o4 - 0.15, eyes: true, why: 'every face turns to us, one after another: it falls on him. One does not turn' },
        { t: O.zv54o3 - 0.15, face: 'zavier', size: [0.21, 0.26], side: -22, push: 1.35, blur: 2.4, why: 'he makes up his mind, and does not like it' },
        { t: O.zv54o4 - 0.1, wide: [0.29, 1.6, 102.6], at: [0.2, 1.42, 94.1], fov: [40, 28], to: { eye: [0.25, 1.56, 97.6], at: [0.2, 1.46, 94.1] }, starts: 0.5, ends: 7.4, key: { side: 48, up: 30, k: 0.9, color: LAMP, wide: 30, far: 5 }, why: 'we are one of those he says it to: from between their backs, forward, until at "behind me" nobody stands between us and him' },
        { t: O.ds54o2 - 0.4, wide: [1.99, 1.42, 97.1], at: [[1.06, 1.46, 98.9], [1.02, 1.49, 98.9]], fov: [28, 20.5], focus: 'desmond', blur: 1.6, key: STALLS, why: 'already in the middle, between the two who talked him into it. The last laugh for a while' },
        { t: O.turn - 0.15, face: 'ryan', eye: [1.69, 1.47, 94.79], size: [0.34, 0.4], push: 1.06, blur: 2.6, why: 'the nearest of the film, still; her voice from outside it. His eyes come to her for as long as the lie takes, and go back' },
        { t: O.road + 0.35, eyes: true, why: 'his own eyes go where the boy\'s were: the road. Where the lens stood in the first picture there is nothing' }
      ],
      /* ---------------------------------------------------------------- NOTHING TO SEE. They came to see something, there is nothing to see, and that is when they stop being careful. Of the ten only two do not look at it: he, who stands with his back to it; and the boy, who looks back down the road */
      fence: (F) => [
        { t: 0, eyes: true, why: 'the place itself: his torch goes up the stair to the fence, the wall, the name' },
        { t: F.js54f1 - 0.2, wide: [FN_(-5.4, -7.6, 3.0), FN_(-5.4, -5.9, 2.7)], at: [FN_(-6.0, 0.6, 1.1), FN_(-5.55, 0.6, 1.05)], fov: [50, 33], key: { side: -40, up: 10, k: 2.6, color: PHONE, wide: 75, far: 7 }, why: 'from the stair: faces turned up at it by twos and threes, let down. The boy is not looking at it' },
        { t: F.bn54f1 - 0.25, wide: [FN_(-4.1, -1.45, 1.36), FN_(-5.7, -2.0, 1.34)], at: [FN_(-5.75, 0.5, 1.4), FN_(-5.72, 0.5, 1.42)], fov: [31, 21], focus: 'benny', push: 1.18, key: PHONES, out: ['desmond'], why: 'the one kind move of the film: he sees a hospital, where people were looked after; and she, who knows all his stories, listens to this one' },
        { t: F.ml54f1 - 0.2, wide: [-3.7, 1.6, -174.4], at: [-22.7, 12.4, -157.4], fov: [10, 7], torch: 1, why: 'her look, answered: the board, the line they do not cross' },
        { t: F.zv54f1 - 0.15, wide: [[2.6, 1.4, -178.4], [2.6, 1.4, -178.4]], at: [-6.3, 2.75, -171.0], fov: [60, 48], key: SKY, why: 'he stands between them and it, small under it' },
        { t: F.js54f2 - 0.15, wide: [-22.9, 13.7, -157.7], at: [-0.2, 0.4, -172.3], fov: [30, 20], hand: 0, key: Object.assign({}, SKY, { side: 150, far: 18 }), why: 'FROM UP THERE: small lights at the bottom of a dark slope, a thin voice. Dead still. Nobody answers' },
        { t: F.zv54f2 - 0.15, face: 'zavier', size: [0.2, 0.24], side: 18, push: 1.5, why: 'eleven seconds on one face: he feels it, and does not tell them' },
        { t: F.js54f3 - 0.15, only: 'desktop', wide: FN_(-2.95, -1.75, 1.36), at: FN_(-2.97, 0.7, 1.4), fov: 22, focus: 'jason', key: PHONES, why: 'one way to take it' },
        { t: F.js54f3 - 0.15, only: 'phone', over: 'meiling', on: 'jason', size: 0.18, why: 'one way to take it' },
        { t: F.ds54f1 - 0.15, wide: FN_(-2.3, -2.95, 1.46), at: [FN_(-4.45, -1.6, 1.46), FN_(-4.75, -1.4, 1.42)], fov: [26, 21], focus: 'desmond', key: PHONES, why: 'the other way to take it; behind him, soft, the boy, who still looks down the road' },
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
        { t: T.ry54A1 - 0.1, wide: BOY, at: [[10.95, 1.42, -19.25], [11.0, 1.4, -19.2]], fov: [52, 38], hand: 0, focus: 'ryan', rack: [[6.0, 'zavier']], key: COLD, why: 'ONE PICTURE: the boy\'s face, held by it; behind him, small, the man who said it comes up the path, is there, and turns him round. The boy\'s back is to us, and to it' },
        { t: T.hold - 0.25, eyes: true, why: 'the walk is the player\'s: his eyes, on the ground' },
        { t: T.ds54A1 - 0.12, two: ['desmond', 'jason'], eye: [11.4, 1.6, -11.4], cut: 'waist', out: ['ryan'], why: 'two ways to be afraid: one will not look, one cannot help wanting to' },
        { t: T.zv54A3 - 0.15, two: ['zavier', 'ryan'], eye: [11.25, 1.5, -8.3], cut: 'waist', out: ['desmond', 'jason'], why: '"Walk first." Behind them, for us to see and not for them, the tree' },
        { t: T.walk, with: 'zavier', from: 'before', far: [2.5, 2.3], aside: -0.35, out: ['desmond', 'jason'], why: 'we go home with the two of them, backwards, the tree behind them all the way: nobody looks round, and nothing comes' },
        { t: T.zv54A4 + 7.6, wide: [10.3, 1.2, -17.5], at: [9.7, 1.3, 8.0], fov: [24, 16], hand: 0, why: '"And most importantly, we left.": from where it stays. Ten backs going into the light' },
        { t: T.village, two: ['lily', 'ryan'], cut: 'chest', out: ['meiling', 'jason', 'desmond'], why: 'she asks him again; and this time he looks at her' },
        { t: T.zv54A5 - 0.15, wide: [1.35, 1.72, 76.7], at: [[-0.1, 1.3, 83.4], [-0.35, 1.3, 83.4]], fov: [50, 34], key: { side: 30, up: 40, k: 0.7, color: LAMP, wide: 60, far: 6 }, why: 'past him, who still stands between them and the dark: all of them look at him, the boy too' },
        Object.assign({ t: T.morning, why: 'the morning after, one is ill: the door, who stands in it' }, DOOR),
        { t: T.ly54A2 - 0.2, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'lily', rack: [[2.7, 'ryan'], [5.2, 'lily']], why: 'her worry before, his fever behind it' },
        { t: T.zv54A7 - 0.2, wide: [[296.6, 1.55, 1.1], [296.95, 1.55, 1.0]], at: [[296.62, 1.3, -2.2], [296.5, 1.3, -2.2]], fov: [36, 24], focus: 'ryan', why: 'past his shoulder, they come in: the first thing he asks is a doctor' },
        { t: T.zv54A8 - 0.15, face: 'zavier', eye: ATDOOR, size: [0.19, 0.23], why: 'and he means it' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'what he does because he was taught it: the bowl and the candle before him, his face over them' },
        { t: T.balcony, face: 'ryan', size: [0.24, 0.28], eye: STOOL, out: ['lily'], why: 'the boy\'s face under the water; his eyes open on "I really saw something". Held through "I know.": he is believed' },
        Object.assign({ t: T.zv54A11 - 0.15, focus: 'zavier', why: 'his face over the boy\'s wet head: he does not know, and says so' }, RAIL),
        { t: T.ry54A6 - 0.15, wide: [300.2, 1.4, -0.9], at: [[300.25, 1.2, 3.0], [300.3, 1.22, 3.0]], fov: [44, 28], out: ['lily'], push: 0.94, why: 'the two of them, and the morning between them: where the night had put the dark. It asks nothing more' },
        Object.assign({ t: T.later, why: 'the same door: he stands in it upright, and looks back to say thank you' }, DOOR),
        { t: T.zv54A13 - 0.3, wide: [300.0, 1.5, 4.95], at: [299.3, 1.2, 0.2], fov: [50, 38], push: 1.12, why: 'alone in the room with what it left on him; before him the stool where the boy sat' },
        { t: T.zv54A14 - 0.25, eyes: true, why: 'what he looks at: trees, by daylight, and nothing in them' }
      ],
      /* ---------------------------------------------------------------- B · EVERYBODY STOP. He does the right thing for one of them, in the wrong place, and sees only that one. All that matters happens behind the boy's back, soft */
      B: (T) => [
        { t: 0, wide: [11.25, 1.8, -1.3], at: [11.3, 1.2, -12], fov: [50, 36], why: '"Stay where you are": from behind them all: he goes to the boy; and one after another they go after him' },
        { t: T.go + 4.75, over: 'zavier', on: 'ryan', eye: [10.9, 1.66, -21.55], size: [0.17, 0.21], focus: 'ryan', rack: [[7.0, 'ravi']], why: 'he stands between it and the boy, close, and sees only him: the breath, the gold, "...Brother?". It worked. And behind, soft, eight people come and stand; the focus goes to them as their faces tip up' },
        { t: T.ml54B1 - 0.2, only: 'desktop', wide: [11.6, 1.5, -19.8], at: [8.0, 1.35, -19.9], fov: [56, 38], focus: 'rose', key: COLD, why: 'past the boy, who is himself again: the others are not. "Got something ah?" "Where? Where?"' },
        { t: T.ml54B1 - 0.2, only: 'phone', face: 'meiling', size: 0.2, side: 20, why: '"Got something ah?"' },
        { t: T.js54B1 - 0.15, only: 'phone', two: ['jason', 'rose'], cut: 'waist', why: '"Where? Where?"' },
        { t: T.zv54B3 - 0.1, wide: BRANCH, at: [9.7, 0.2, -18.6], fov: [36, 27], hand: 0, why: 'FROM ABOVE, once: what he had not seen: eight faces turned up to it, and two that are not' },
        { t: T.zv54B4 - 0.15, face: 'zavier', size: [0.24, 0.29], side: 25, why: 'now he has' },
        { t: T.walk, with: 'zavier', from: 'behind', far: [3.4, 3.0], aside: [0.35, 0.6], key: 0, why: 'home, fast; and one after another they look round, past him, past us, at what is behind us' },
        { t: T.village, only: 'desktop', two: ['rose', 'benny'], cut: 'chest', out: ['meiling', 'jason'], why: 'the two of the joke. Nobody laughs' },
        { t: T.village, only: 'phone', face: 'rose', size: 0.2, side: -18, why: 'the one who counted plates' },
        { t: T.bn54B1 - 0.15, only: 'phone', over: 'rose', on: 'benny', size: 0.18, why: 'and the one who laughed at it' },
        { t: T.zv54B5 - 0.2, face: 'zavier', size: [0.22, 0.27], side: -20, why: 'he has no answer for them' },
        { t: T.morning, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.4], cut: 'chest', stand: { rose: [0.31, -0.52, 0] }, focus: 'lily', rack: [[T.rs54B3 - T.morning - 0.1, 'rose']], why: 'the same door; and behind the two of them somebody else says "I also."' },
        { t: T.zv54B6 - 0.2, face: 'zavier', eye: ATDOOR, size: [0.18, 0.22], why: 'both; and a doctor for both' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'the same bowl: now for two' },
        { t: T.balcony, face: 'ryan', size: [0.24, 0.28], eye: STOOL, out: ['lily', 'rose'], why: 'the boy under the water, and her voice over him: why is he still ill?' },
        { t: T.ly54B2 + 2.3, face: 'lily', eye: [300.95, 1.35, 4.2], size: [0.19, 0.24], out: ['ryan'], why: 'she has a right to ask it; and his answer begins on her face' },
        Object.assign({ t: T.balcony + 7.85, focus: 'zavier', push: 1.12, why: 'he answers her, not himself: "I should have got all of you out first."' }, RAIL),
        { t: T.zv54B8 - 0.2, wide: [300.0, 1.5, 4.95], at: [299.9, 1.15, 1.6], fov: [54, 42], why: 'all four of them, the day going on: what one good act in the wrong place costs' },
        Object.assign({ t: T.later, why: 'the same door; three go' }, DOOR),
        { t: T.zv54B10 - 0.2, eyes: true, why: 'the trees, by daylight' }
      ],
      /* ---------------------------------------------------------------- C · WHAT DO YOU SEE? A question is a pointing finger. Each word turns another face up, and the last is his own */
      C: (T) => [
        { t: 0, wide: BOY, at: [[10.95, 1.42, -19.25], [11.0, 1.4, -19.2]], fov: [52, 38], hand: 0, focus: 'ryan', rack: [[4.2, 'zavier']], key: COLD, why: 'the same picture of the boy; the man comes up behind him, stands beside him, and looks where he looks' },
        { t: T.ry54C1 - 0.15, face: 'ryan', size: [0.26, 0.31], eye: [10.35, 1.42, -21.0], hand: 0, why: 'he is asked, so he tells: "Like somebody sitting."' },
        { t: T.js54C1 - 0.2, wide: [11.3, 1.5, -13.6], at: [[11.6, 1.4, -9.0], [11.75, 1.4, -9.0]], fov: [46, 32], focus: 'jason', rack: [[2.0, 'lily']], key: COLD, why: 'the first face goes up: Jason comes to see. Behind him she calls him back, and it is too late' },
        { t: T.zv54C2 - 0.15, face: 'zavier', size: [0.26, 0.31], side: 20, why: 'he cannot leave it: "Sitting how?"' },
        { t: T.ry54C2 - 0.1, two: ['meiling', 'rose'], cut: 'chest', out: ['benny', 'ravi', 'mala', 'lily', 'desmond'], why: '"Legs hanging down." "Long.": who hears it, and looks. Mei Ling the one word, Auntie Rose the other' },
        { t: T.ry54C2 + 1.75, wide: [10.35, 1.4, -21.0], at: [11.05, 1.5, -19.6], fov: [34, 24], hand: 0, key: COLD, why: '"The head is like this.": he shows it' },
        { t: T.up - 0.12, eyes: true, why: 'and his own eyes go up' },
        { t: T.up + 1.36, wide: BRANCH, at: [11.3, 0.4, -16.5], fov: [36, 27], hand: 0, why: 'FROM ABOVE, once: "It\'s looking at me." All of them look into the lens' },
        { t: T.zv54C3 - 0.12, face: 'zavier', size: [0.26, 0.31], side: 18, why: 'he hears himself: "Eyes down."' },
        { t: T.zv54C4 - 0.1, wide: [13.6, 0.22, -6.6], at: [11.2, 0.35, -6.2], fov: [52, 36], why: 'where eyes are safe: feet, going home' },
        { t: T.walk, with: 'zavier', from: 'before', far: [2.5, 2.3], aside: -0.35, why: 'he does not look at any of them' },
        { t: T.village, only: 'desktop', wide: [1.95, 1.45, 80.4], at: [0.12, 1.4, 84.0], fov: 24, focus: 'jason', rack: [[T.ml54C1 - T.village - 0.1, 'meiling'], [T.rs54C1 - T.village - 0.1, 'rose']], out: ['benny', 'ravi', 'mala'], key: LAST, why: 'ONE PICTURE, three who say what they saw: he nothing, she the legs, and then the nearest of them, the hair. It comes closer with each of them' },
        { t: T.village, only: 'phone', over: 'meiling', on: 'jason', size: 0.18, why: 'he saw nothing' },
        { t: T.ml54C1 - 0.12, only: 'phone', face: 'meiling', size: 0.22, side: -16, why: 'she saw the legs' },
        { t: T.rs54C1 - 0.12, only: 'phone', face: 'rose', size: 0.26, side: -16, why: 'she saw the hair' },
        { t: T.zv54C5 - 0.15, two: ['meiling', 'rose'], cut: 'chest', out: ['ryan', 'lily', 'jason', 'benny'], push: 1.12, why: 'the two who only heard it. Now they are the ones who look back down the road; and nothing shows us what is there' },
        Object.assign({ t: T.morning, why: 'the same door' }, DOOR),
        { t: T.ly54C2 + 1.4, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'ryan', rack: [[2.6, 'lily']], why: 'he has gone on saying it all night; it has her now too' },
        { t: T.zv54C6 - 0.15, face: 'zavier', eye: ATDOOR, size: [0.19, 0.23], why: 'a doctor, today' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'the bowl, the candle, his face over them' },
        { t: T.balcony, face: 'ryan', size: [0.24, 0.28], eye: STOOL, out: ['lily'], why: 'the boy under the water; "Last night I asked you what you saw."' },
        { t: T.zv54C7 + 5.4, face: 'zavier', eye: [299.15, 1.22, 3.05], size: [0.24, 0.29], push: 1.15, why: '"I should not have asked.": he says it to the boy, at the boy\'s own height' },
        { t: T.zv54C7 + 11.2, face: 'ryan', size: [0.26, 0.3], eye: STOOL, out: ['lily'], why: 'and the boy takes it in: "Not even me. You walk." "Okay, Brother."' },
        { t: T.later, wide: [300.0, 1.5, 4.95], at: [299.3, 1.2, 0.2], fov: [50, 38], push: 1.12, why: 'alone, with what he had not known' },
        { t: T.zv54C9 - 0.2, eyes: true, why: 'the trees, by daylight' }
      ],
      /* ---------------------------------------------------------------- D · IT'S A TREE. He calls it nothing, to make them brave, and ten lights go up. They find nothing. Then it is not sitting any more: the next picture is at their own height, behind their backs */
      D: (T) => [
        { t: 0, face: 'zavier', size: [0.17, 0.21], side: 8, why: 'the only one who has decided what it is; behind him one torch after another comes on' },
        { t: T.beams - 0.1, eyes: true, why: 'the tree under ten lights (Chad\'s own picture): nothing' },
        { t: T.bn54D1 - 0.1, wide: [8.0, 9.4, -25.2], at: [11.2, 0.6, -9.0], fov: [42, 30], hand: 0, why: 'FROM ABOVE, once: ten lights in its eyes. "Ya, nothing what."' },
        { t: T.ry54D1 - 0.1, wide: BOY, at: [[10.95, 1.45, -19.25], [11.0, 1.43, -19.2]], fov: [52, 38], hand: 0, key: COLD, why: 'the same picture of the boy: nobody comes to him. Ten lights go over his head' },
        { t: T.ry54D2 - 0.12, face: 'ryan', size: [0.3, 0.35], eye: [10.4, 1.45, -21.1], hand: 0, why: '"It\'s not sitting anymore."' },
        { t: T.rs54D1 - 0.35, wide: [10.95, 1.4, -1.5], at: [[10.85, 1.3, -8.0], [11.1, 1.3, -8.0]], fov: [54, 40], hand: 0, why: 'AND WE ARE DOWN HERE, at their own height, behind their backs. Auntie Rose turns round' },
        { t: T.zv54D2 - 0.1, wide: [10.1, 1.4, 4.4], at: [11.2, 1.3, -5.0], fov: [54, 40], why: 'they run past us, and when they are past he is there, too far off, calling' },
        { t: T.walk + 0.4, wide: [8.5, 0.55, 3.4], at: [10.5, 0.75, 5.4], fov: [54, 42], why: 'Uncle Benny is down. The one who laughs at everything is the one who turns back' },
        { t: T.zv54D3 - 0.1, wide: [10.35, 0.62, 7.3], at: [10.5, 0.95, 3.2], fov: [52, 40], out: ['mala', 'ravi', 'desmond'], why: 'the two on the ground; and over them, where he has stopped, the one who told them it was nothing' },
        { t: T.village, over: 'zavier', on: 'lily', with: ['ryan'], size: [0.17, 0.2], why: 'she calls him to account, before all of them' },
        { t: T.zv54D4 - 0.15, over: 'lily', on: 'zavier', size: [0.21, 0.26], why: 'he meant well' },
        { t: T.ly54D2 - 0.15, face: 'lily', size: [0.24, 0.29], side: -14, out: ['ryan'], why: '"Now all scared."' },
        Object.assign({ t: T.morning, stand: { rose: [-0.02, -0.25, 0], meiling: [0.12, 0.1, 0] }, why: 'the same door, and how many stand in it' }, DOOR),
        { t: T.zv54D6 - 0.15, wide: [299.6, 1.55, 1.9], at: [296.4, 1.15, -1.5], fov: [58, 44], why: 'the whole room full of what one word did' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'the bowl, again, and again' },
        { t: T.balcony, face: 'ryan', size: [0.25, 0.29], eye: STOOL, out: ['lily', 'benny', 'rose', 'meiling'], why: '"Is it my fault?" And "No." is on the boy\'s face too' },
        Object.assign({ t: T.zv54D7 + 1.2, focus: 'zavier', out: ['benny', 'rose', 'meiling'], why: 'he takes it off the boy and puts it on himself' }, RAIL),
        { t: T.zv54D7 + 5.0, face: 'ryan', size: [0.27, 0.31], eye: STOOL, out: ['lily', 'benny', 'rose', 'meiling'], why: 'and we see it leave the boy\'s face' },
        { t: T.later, wide: [300.0, 1.5, 4.95], at: [299.3, 1.2, 0.2], fov: [50, 38], push: 1.12, why: 'evening before they are all seen to; the stool is empty' },
        { t: T.zv54D9 - 0.2, face: 'zavier', size: [0.24, 0.3], side: 20, push: 1.1, why: '"because I could not see it"' }
      ]
    };
    /* (by the tree the light is little and cold; back under the village's last lamp it is warm again; the mornings have the day) */
    const night = (T) => (L) => L.map(q => q.eyes ? q : Object.assign({ torch: 0, key: q.t >= T.morning - 0.01 ? 0 : q.wide ? 0 : T.village != null && q.t >= T.village - 0.01 ? LAST : q.with ? LAST : COLD }, q));
    return { open: (O) => lit(SHOTS.open(O), STALLS), fence: (F) => lit(SHOTS.fence(F), PHONES), turn: (T) => lit(SHOTS.turn(T), COLD), A: (T) => night(T)(SHOTS.A(T)), B: (T) => night(T)(SHOTS.B(T)), C: (T) => night(T)(SHOTS.C(T)), D: (T) => night(T)(SHOTS.D(T)) };
  })();
