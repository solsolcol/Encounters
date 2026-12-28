  /* ================================================================ THE FILMS SHOT AGAIN (masters/v32.0/parts/z_shots.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style that was done in ep 5 chp 5, the cinematic framing, cinematography, finding angles, zoomed out, zoomed in, over the shoulder"; R295: "The shots
     must all make cinematic and storytelling sense ... trying to bring the story to life"). Each film as a cut list over the film itself, which runs on underneath untouched (src/films/shots.mjs has the language). THE STORY COMES FIRST: docs/V35.0-E5C4.md 7 has the chapter's grammar, each film's page and every picture's reason; `why` is that reason in a line.
     The grammar in five words a rule: every look is answered, but Ryan's. Together, or alone: held. Nearer is less free. From above: what looks back. Near the tree the lens stands still.
     ONE LENS STANDS BEFORE THE BOY in the turn and in every answer (BOY54): in A a man comes and turns him round; in B he stands between; in C he comes and looks too; in D nobody comes, ten lights do. And one lens stands before his own door every morning (DOOR54): who is standing in it */
  const SHOTS54 = (() => {
    const BOY = [[10.1, 1.45, -21.35], [9.8, 1.45, -21.3]], BRANCH = [6.97, 12.0, -27.6], DOOR = { wide: [297.3, 1.6, 2.1], at: [296.12, 1.2, -2.6], fov: [60, 46] };
    /* THE LIGHT ON THEM (`key`, shots.mjs): the lamp he carries, stood for each picture where the place would light them from: warm from the lamps and the hall, cold and little near the tree. The mornings have the day */
    const LAMP = 0xffe0b0, MOON = 0xc9d8ff, lit = (L, key, from = 1e9) => L.map(q => q.eyes ? q : q.t >= from - 0.01 ? Object.assign({ torch: 0, key: 0 }, q) : q.key !== undefined ? q : Object.assign({ key }, q));
    const SHOTS = {
      /* ---------------------------------------------------------------- A GOOD EVENING. Nine people having a good evening talk themselves into a walk in the dark, and the only one who already hears it is the one nobody is listening to. Everybody's look in it is met by somebody; his is not */
      open: (O) => [
        { t: 0, wide: [7.1, 1.5, 83.3], at: [-1.3, 1.95, 99.6], fov: [46, 29], to: { eye: [5.8, 1.5, 85.7], at: [-1.3, 1.8, 99.6] }, hand: 0.6, why: 'from the dark across the road, coming slowly nearer: ten people small and merry in the light, and one of them is looking at us' },
        { t: O.bn54o1 - 0.25, only: 'desktop', two: ['benny', 'rose'], eye: [-0.35, 1.36, 97.6], cut: 'waist', why: 'he has eaten too much and she has counted: one picture for the whole joke, he takes it on his own face' },
        { t: O.bn54o1 - 0.25, only: 'phone', over: 'rose', on: 'benny', size: 0.2, why: 'he has eaten too much' },
        { t: O.rs54o1 - 0.12, only: 'phone', over: 'benny', on: 'rose', size: 0.2, why: 'and she has counted' },
        { t: O.ly54o1 - 0.2, two: ['lily', 'ryan'], eye: [[-1.2, 1.38, 96.35], [-0.6, 1.36, 96.35]], cut: 'waist', focus: 'lily', rack: [[2.0, 'ryan']], out: ['benny', 'rose'], why: 'she turns round for him; he is a step behind everybody and looks past us. On "so quiet" the focus goes from her to him' },
        { t: O.ry54o1 - 0.1, face: 'ryan', size: [0.24, 0.3], side: 20, out: ['lily', 'jason'], why: 'the first person alone in the film. Polite; then his eyes go back out there, while she is already showing him to "Brother". Nothing shows us what is there' },
        { t: O.ly54o2 + 1.15, over: 'zavier', on: 'lily', with: ['ryan'], size: [0.1, 0.12], why: 'past the one they all look to: she is proud of the boy and wants him to belong' },
        { t: O.zv54o2 - 0.2, over: 'lily', on: 'zavier', size: [0.2, 0.25], why: 'the first of his face, the dark road behind it: kind; and he has seen where the boy looks' },
        { t: O.js54o1 - 0.25, two: ['meiling', 'jason'], cut: 'waist', why: 'the same easy picture as the old couple\'s: nobody means any harm' },
        { t: O.js54o2 - 0.1, wide: [-2.1, 1.8, 102.9], at: [[0.3, 1.3, 88], [0.75, 1.25, 88]], fov: [56, 44], to: { eye: [-1.95, 1.8, 102.2] }, why: 'the word opens the other side: from behind all their backs, for the first time, the way it lies: a lamp, and the next one a long way off' },
        { t: O.ds54o1 - 0.1, only: 'phone', two: ['desmond', 'ravi'], cut: 'chest', out: ['meiling', 'jason'], why: 'fear is allowed here, and it is funny' },
        { t: O.ds54o1 - 0.1, only: 'desktop', two: ['desmond', 'ravi'], eye: [-0.2, 1.42, 98.1], cut: 'chest', out: ['meiling', 'jason'], why: 'fear is allowed here, and it is funny: he has been in one hotel too many' },
        { t: O.js54o3 - 0.15, over: 'desmond', on: 'jason', size: [0.19, 0.24], out: ['ravi', 'mala'], why: 'all teeth: how such things begin' },
        { t: O.ly54o3 - 0.15, two: ['lily', 'ryan'], eye: [[-1.5, 1.34, 96.9], [-1.0, 1.33, 96.75]], cut: 'chest', stand: { lily: [0, 0, -28] }, focus: 'lily', rack: [[4.3, 'ryan']], out: ['benny', 'rose', 'jason'], why: 'THE RULE, said to Jason; behind her the one who should hear it. On "don\'t anyhow point" the focus leaves her and goes to him. He is not listening. No cut' },
        { t: O.js54o4 - 0.15, eyes: true, why: 'every face turns to us: it falls on him' },
        { t: O.zv54o3 - 0.15, face: 'zavier', size: [0.21, 0.26], side: -20, push: 1.4, why: 'he makes up his mind, and does not like it' },
        { t: O.zv54o4 - 0.1, wide: [0.25, 1.6, 100.7], at: [0.2, 1.42, 94.1], fov: [42, 32], to: { eye: [0.25, 1.56, 97.5], at: [0.2, 1.48, 94.1] }, starts: 0.6, ends: 7.4, why: 'we are one of those he says it to: from between their backs, forward, until at "behind me" nobody stands between us and him' },
        { t: O.ds54o2 - 0.4, only: 'phone', two: ['desmond', 'ravi'], cut: 'chest', out: ['mala', 'jason', 'meiling'], why: 'already in the middle' },
        { t: O.ds54o2 - 0.4, only: 'desktop', two: ['desmond', 'ravi', 'meiling'], eye: [0.15, 1.36, 96.0], cut: 'waist', stand: { ravi: [-0.3, 0.28, 0], meiling: [0.28, -0.28, 0] }, out: ['mala', 'jason'], why: 'already in the middle. The last laugh for a while' },
        { t: O.turn - 0.15, face: 'ryan', size: [0.36, 0.42], side: 20, out: ['lily', 'jason'], push: 1.06, why: 'the nearest of the film, still; her voice from outside it. His eyes come to her for as long as the lie takes, and go back' },
        { t: O.road + 0.35, eyes: true, why: 'his own eyes go where the boy\'s were: the road. Where the lens stood in the first picture there is nothing' }
      ],
      /* ---------------------------------------------------------------- NOTHING TO SEE. They came to see something, there is nothing to see, and that is when they stop being careful. Of the ten only two do not look at it: he, who stands with his back to it; and the boy, who looks back down the road */
      fence: (F) => [
        { t: 0, eyes: true, why: 'the place itself: his torch goes up the stair to the fence, the wall, the name' },
        { t: F.js54f1 - 0.2, wide: [-5.7, 2.0, -170.75], at: [[1.0, 1.25, -172.1], [0.6, 1.25, -172.2]], fov: [46, 38], why: 'a row of faces turned up at it, let down; the boy is not looking at it' },
        { t: F.bn54f1 - 0.25, face: 'benny', size: [0.19, 0.23], side: 10, push: 1.3, out: ['jason'], why: 'the one kind move of the film: he sees a hospital, where people were looked after' },
        { t: F.ml54f1 - 0.2, wide: [-3.7, 1.6, -174.4], at: [-22.7, 12.4, -157.4], fov: [10, 7], why: 'her look, answered: the board in his light, the line they do not cross' },
        { t: F.zv54f1 - 0.15, wide: [1.6, 1.35, -177.2], at: [-6.3, 2.75, -171.0], fov: [60, 50], why: 'he stands between them and it, small under it' },
        { t: F.js54f2 - 0.15, wide: [-22.9, 13.7, -157.7], at: [-0.2, 0.2, -172.4], fov: [34, 22], hand: 0, why: 'FROM UP THERE: small lights at the bottom of a dark slope, a thin voice. Dead still. Nobody answers' },
        { t: F.zv54f2 - 0.15, face: 'zavier', size: [0.2, 0.24], side: 18, push: 1.5, why: 'eleven seconds on one face: he feels it, and does not tell them' },
        { t: F.js54f3 - 0.15, two: ['jason', 'meiling'], cut: 'chest', out: ['benny'], why: 'one way to take it' },
        { t: F.ds54f1 - 0.15, two: ['desmond', 'ravi'], eye: [-1.0, 1.42, -170.4], cut: 'waist', out: ['ryan'], why: 'the other way to take it' },
        { t: F.zv54f4 - 0.15, wide: [4.5, 1.5, -180.8], at: [-1.7, 3.0, -172.9], fov: [62, 50], why: 'how small they are under it; and home is to the left' },
        { t: F.back + 0.05, face: 'zavier', size: [0.24, 0.29], eye: [-4.15, 1.6, -172.95], why: 'something makes him look back: we see him see it before we see it' },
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
        { t: T.ry54A1 - 0.1, wide: BOY, at: [[10.9, 1.4, -19.45], [10.75, 1.4, -19.1]], fov: [50, 36], hand: 0, focus: 'ryan', rack: [[6.0, 'zavier']], why: 'ONE PICTURE: the boy\'s face, held by it; behind him, small, the man who said it comes up the path, is there, and turns him round. The boy\'s back is to us, and to it' },
        { t: T.hold - 0.25, eyes: true, why: 'the walk is the player\'s: his eyes, on the ground' },
        { t: T.ds54A1 - 0.12, two: ['desmond', 'jason'], eye: [11.4, 1.6, -11.4], cut: 'waist', out: ['ryan'], why: 'two ways to be afraid: one will not look, one cannot help wanting to. The light goes from the one to the other' },
        { t: T.zv54A3 - 0.15, two: ['zavier', 'ryan'], eye: [11.25, 1.5, -8.3], cut: 'waist', out: ['desmond', 'jason'], why: '"Walk first." Behind them, for us to see and not for them, the tree' },
        { t: T.walk, with: 'zavier', from: 'before', far: [2.4, 2.1], aside: 0.1, out: ['desmond', 'jason'], why: 'we go home with them, backwards, the tree behind them all the way: nobody looks round, and nothing comes' },
        { t: T.zv54A4 + 7.6, wide: [10.3, 1.2, -17.5], at: [9.7, 1.3, 8.0], fov: [24, 16], hand: 0, why: '"And most importantly, we left.": from where it stays. Ten backs going into the light' },
        { t: T.village, two: ['lily', 'ryan'], cut: 'chest', out: ['meiling', 'jason'], why: 'she asks him again; and this time he looks at her' },
        { t: T.zv54A5 - 0.15, wide: [-0.55, 1.72, 77.4], at: [0.02, 1.32, 84.3], fov: [48, 34], why: 'past him, who still stands between them and the dark: all of them look at him, the boy too' },
        Object.assign({ t: T.morning, why: 'the morning after, one is ill: the door, who stands in it' }, DOOR),
        { t: T.ly54A2 - 0.2, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'lily', rack: [[2.7, 'ryan'], [5.2, 'lily']], why: 'her worry before, his fever behind it' },
        { t: T.zv54A7 - 0.2, over: 'zavier', on: 'ryan', size: [0.17, 0.2], why: 'the first thing he asks is a doctor' },
        { t: T.zv54A8 - 0.15, over: 'ryan', on: 'zavier', size: [0.19, 0.23], why: 'and he means it' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'what he does because he was taught it: the bowl and the candle before him, his face over them' },
        { t: T.balcony, face: 'ryan', size: [0.26, 0.3], eye: [301.1, 1.12, 3.8], out: ['lily'], why: 'the boy\'s face under the water; his eyes open on "I really saw something". Held through "I know.": he is believed' },
        { t: T.zv54A11 - 0.15, over: 'ryan', on: 'zavier', size: [0.22, 0.27], why: 'at one height, man and boy: he does not know, and says so' },
        { t: T.ry54A6 - 0.15, wide: [[300.2, 1.2, 0.5], [300.2, 1.2, 1.5]], at: [300.2, 1.08, 3.5], fov: [50, 40], out: ['lily'], push: 0.93, why: 'the two of them, and the morning between them: where the night had put the dark. It asks nothing more' },
        Object.assign({ t: T.later, why: 'the same door: he stands in it upright, and looks back to say thank you' }, DOOR),
        { t: T.zv54A13 - 0.3, wide: [300.0, 1.5, 4.95], at: [299.3, 1.2, 0.2], fov: [50, 38], push: 1.12, why: 'alone in the room with what it left on him; before him the stool where the boy sat' },
        { t: T.zv54A14 - 0.25, eyes: true, why: 'what he looks at: trees, by daylight, and nothing in them' }
      ],
      /* ---------------------------------------------------------------- B · EVERYBODY STOP. He does the right thing for one of them, in the wrong place, and sees only that one. All that matters happens behind the boy's back, soft */
      B: (T) => [
        { t: 0, wide: [11.25, 1.8, -1.3], at: [11.3, 1.2, -12], fov: [50, 36], why: '"Stay where you are": from behind them all: he goes to the boy; and one after another they go after him' },
        { t: T.go + 4.75, over: 'zavier', on: 'ryan', eye: [10.9, 1.66, -21.55], size: [0.17, 0.21], focus: 'ryan', rack: [[T.lily54 != null ? T.lily54 : 11.4, 'ravi']], why: 'he stands between it and the boy, close, and sees only him: the breath, the gold, "...Brother?". It worked. And behind, soft, eight people come and stand; the focus goes to them as their faces tip up' },
        { t: T.ml54B1 - 0.2, only: 'desktop', wide: [11.6, 1.5, -19.8], at: [8.0, 1.35, -19.9], fov: [56, 38], focus: 'rose', why: 'past the boy, who is himself again: the others are not. "Got something ah?" "Where? Where?"' },
        { t: T.ml54B1 - 0.2, only: 'phone', face: 'meiling', size: 0.2, side: 20, why: '"Got something ah?"' },
        { t: T.js54B1 - 0.15, only: 'phone', two: ['jason', 'rose'], cut: 'waist', why: '"Where? Where?"' },
        { t: T.zv54B3 - 0.1, wide: BRANCH, at: [9.7, 0.2, -18.6], fov: [36, 27], hand: 0, why: 'FROM ABOVE, once: what he had not seen: eight faces turned up to it, and two that are not' },
        { t: T.zv54B4 - 0.15, face: 'zavier', size: [0.24, 0.29], side: 25, why: 'now he has' },
        { t: T.walk, with: 'zavier', from: 'before', far: [2.6, 2.3], aside: 0.1, why: 'home, fast; and one after another they look round' },
        { t: T.village, face: 'rose', size: [0.2, 0.24], side: -18, why: 'the one who counted plates' },
        { t: T.bn54B1 - 0.15, face: 'benny', size: [0.2, 0.24], side: 18, why: 'and the one who laughed at it' },
        { t: T.zv54B5 - 0.2, face: 'zavier', size: [0.22, 0.27], side: -20, why: 'he has no answer for them' },
        { t: T.morning, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.4], cut: 'chest', stand: { rose: [0.31, -0.52, 0] }, focus: 'lily', rack: [[T.rs54B3 - T.morning - 0.1, 'rose']], why: 'the same door; and behind the two of them somebody else says "I also."' },
        { t: T.zv54B6 - 0.2, face: 'zavier', size: [0.2, 0.25], side: 20, why: 'both; and a doctor for both' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'the same bowl: now for two' },
        { t: T.balcony, face: 'ryan', size: [0.26, 0.3], eye: [301.1, 1.12, 3.8], out: ['lily', 'rose'], why: 'the boy under the water, and her voice over him: why is he still ill?' },
        { t: T.ly54B2 + 2.3, face: 'lily', size: [0.2, 0.25], why: 'she has a right to ask it' },
        { t: T.zv54B7 - 0.15, over: 'lily', on: 'zavier', size: [0.2, 0.25], push: 1.15, why: 'he answers her, not himself: "I should have got all of you out first."' },
        { t: T.zv54B8 - 0.2, wide: [300.0, 1.5, 4.95], at: [299.9, 1.15, 1.6], fov: [54, 42], why: 'all four of them, the day going on: what one good act in the wrong place costs' },
        Object.assign({ t: T.later, why: 'the same door; three go' }, DOOR),
        { t: T.zv54B10 - 0.2, eyes: true, why: 'the trees, by daylight' }
      ],
      /* ---------------------------------------------------------------- C · WHAT DO YOU SEE? A question is a pointing finger. Each word turns another face up, and the last is his own */
      C: (T) => [
        { t: 0, wide: BOY, at: [[11.25, 1.4, -19.5], [11.0, 1.4, -19.2]], fov: [54, 38], hand: 0, focus: 'ryan', rack: [[4.2, 'zavier']], why: 'the same picture of the boy; the man comes up behind him, stands beside him, and looks where he looks' },
        { t: T.ry54C1 - 0.15, face: 'ryan', size: [0.26, 0.31], eye: [[10.35, 1.42, -21.0], [10.35, 1.42, -21.0]], hand: 0, why: 'he is asked, so he tells: "Like somebody sitting."' },
        { t: T.js54C1 - 0.2, wide: [11.3, 1.5, -13.6], at: [[11.6, 1.4, -9.0], [11.75, 1.4, -9.0]], fov: [46, 32], focus: 'jason', rack: [[2.0, 'lily']], why: 'the first face goes up: Jason comes to see. Behind him she calls him back, and it is too late' },
        { t: T.zv54C2 - 0.15, face: 'zavier', size: [0.26, 0.31], side: 20, why: 'he cannot leave it: "Sitting how?"' },
        { t: T.ry54C2 - 0.1, two: ['meiling', 'rose'], cut: 'chest', out: ['benny', 'ravi', 'mala', 'lily', 'desmond'], why: '"Legs hanging down." "Long.": who hears it, and looks. Mei Ling the one word, Auntie Rose the other' },
        { t: T.ry54C2 + 1.75, wide: [10.35, 1.4, -21.0], at: [11.05, 1.5, -19.6], fov: [34, 24], hand: 0, why: '"The head is like this.": he shows it' },
        { t: T.up - 0.12, eyes: true, why: 'and his own eyes go up' },
        { t: T.up + 1.36, wide: BRANCH, at: [11.3, 0.4, -16.5], fov: [36, 27], hand: 0, why: 'FROM ABOVE, once: "It\'s looking at me." All of them look into the lens' },
        { t: T.zv54C3 - 0.12, face: 'zavier', size: [0.26, 0.31], side: 18, why: 'he hears himself: "Eyes down."' },
        { t: T.zv54C4 - 0.1, wide: [13.6, 0.22, -6.6], at: [11.2, 0.35, -6.2], fov: [52, 36], why: 'where eyes are safe: feet, going home' },
        { t: T.walk, with: 'zavier', from: 'before', far: [2.6, 2.3], aside: 0.1, why: 'he does not look at any of them' },
        { t: T.village, only: 'desktop', wide: [-1.7, 1.45, 82.6], at: [-0.6, 1.4, 84.95], fov: [42, 30], focus: 'jason', rack: [[T.ml54C1 - T.village - 0.1, 'meiling'], [T.rs54C1 - T.village - 0.1, 'rose']], out: ['lily', 'ryan'], why: 'one picture, three who say what they saw: he nothing, and behind him she the legs, and she the hair' },
        { t: T.village, only: 'phone', two: ['jason', 'desmond'], cut: 'waist', out: ['lily', 'ryan'], why: 'he saw nothing' },
        { t: T.ml54C1 - 0.12, only: 'phone', face: 'meiling', size: 0.24, side: -16, out: ['ryan', 'lily'], why: 'she saw the legs' },
        { t: T.rs54C1 - 0.12, only: 'phone', face: 'rose', size: 0.24, side: -16, out: ['ryan', 'meiling', 'lily'], why: 'she saw the hair' },
        { t: T.zv54C5 - 0.15, two: ['meiling', 'rose'], cut: 'chest', out: ['ryan', 'lily', 'jason'], push: 1.12, why: 'the two who only heard it. Now they are the ones who look back down the road; and nothing shows us what is there' },
        Object.assign({ t: T.morning, why: 'the same door' }, DOOR),
        { t: T.ly54C2 + 1.4, two: ['lily', 'ryan'], eye: [296.35, 1.42, -1.5], cut: 'chest', focus: 'ryan', rack: [[2.6, 'lily']], why: 'he has gone on saying it all night; it has her now too' },
        { t: T.zv54C6 - 0.15, face: 'zavier', size: [0.21, 0.26], side: 20, why: 'a doctor, today' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'the bowl, the candle, his face over them' },
        { t: T.balcony, face: 'ryan', size: [0.26, 0.3], eye: [301.1, 1.12, 3.8], out: ['lily'], why: 'the boy under the water; "Last night I asked you what you saw."' },
        { t: T.zv54C7 + 4.9, over: 'ryan', on: 'zavier', size: [0.24, 0.29], push: 1.15, why: '"I should not have asked.": he says it to the boy\'s face' },
        { t: T.zv54C7 + 11.2, over: 'zavier', on: 'ryan', size: [0.22, 0.26], why: 'and the boy takes it in: "Not even me. You walk." "Okay, Brother."' },
        { t: T.later, wide: [300.0, 1.5, 4.95], at: [299.3, 1.2, 0.2], fov: [50, 38], push: 1.12, why: 'alone, with what he had not known' },
        { t: T.zv54C9 - 0.2, eyes: true, why: 'the trees, by daylight' }
      ],
      /* ---------------------------------------------------------------- D · IT'S A TREE. He calls it nothing, to make them brave, and ten lights go up. They find nothing. Then it is not sitting any more: the next picture is at their own height, behind their backs */
      D: (T) => [
        { t: 0, face: 'zavier', size: [0.17, 0.21], side: 8, why: 'the only one who has decided what it is; behind him one torch after another comes on' },
        { t: T.beams - 0.1, eyes: true, why: 'the tree under ten lights (Chad\'s own picture): nothing' },
        { t: T.bn54D1 - 0.1, wide: [8.0, 9.4, -25.2], at: [11.2, 0.6, -9.0], fov: [42, 30], hand: 0, why: 'FROM ABOVE, once: ten lights in its eyes. "Ya, nothing what."' },
        { t: T.ry54D1 - 0.1, wide: BOY, at: [[11.0, 1.45, -19.4], [10.9, 1.45, -18.9]], fov: [48, 34], hand: 0, why: 'the same picture of the boy: nobody comes to him. Ten lights go over his head' },
        { t: T.ry54D2 - 0.12, face: 'ryan', size: [0.3, 0.35], eye: [10.4, 1.45, -21.1], hand: 0, why: '"It\'s not sitting anymore."' },
        { t: T.rs54D1 - 0.35, wide: [10.95, 1.4, -1.5], at: [[10.85, 1.3, -8.0], [11.1, 1.3, -8.0]], fov: [54, 40], hand: 0, why: 'AND WE ARE DOWN HERE, at their own height, behind their backs. Auntie Rose turns round' },
        { t: T.zv54D2 - 0.1, wide: [10.1, 1.4, 4.4], at: [11.2, 1.3, -5.0], fov: [54, 40], why: 'they run past us, and when they are past he is there, too far off, calling' },
        { t: T.walk + 0.4, wide: [8.5, 0.55, 3.4], at: [10.5, 0.75, 5.4], fov: [54, 42], why: 'Uncle Benny is down. The one who laughs at everything is the one who turns back' },
        { t: T.zv54D3 - 0.1, wide: [10.35, 0.62, 7.3], at: [10.5, 0.95, 3.2], fov: [52, 40], out: ['mala', 'ravi', 'desmond'], why: 'the two on the ground; and over them, where he has stopped, the one who told them it was nothing' },
        { t: T.village, over: 'zavier', on: 'lily', size: [0.17, 0.2], out: ['ryan'], why: 'she calls him to account, before all of them' },
        { t: T.zv54D4 - 0.15, over: 'lily', on: 'zavier', size: [0.21, 0.26], why: 'he meant well' },
        { t: T.ly54D2 - 0.15, face: 'lily', size: [0.24, 0.29], side: -14, out: ['ryan'], why: '"Now all scared."' },
        Object.assign({ t: T.morning, stand: { rose: [-0.02, -0.25, 0], meiling: [0.12, 0.1, 0] }, why: 'the same door, and how many stand in it' }, DOOR),
        { t: T.zv54D6 - 0.15, wide: [299.6, 1.55, 1.9], at: [296.4, 1.15, -1.5], fov: [58, 44], why: 'the whole room full of what one word did' },
        { t: T.altar, wide: [295.52, 1.2, 0.98], at: [297.1, 1.38, 0.45], fov: [48, 36], focus: null, why: 'the bowl, again, and again' },
        { t: T.balcony, face: 'ryan', size: [0.27, 0.31], eye: [301.1, 1.12, 3.8], out: ['lily', 'benny', 'rose', 'meiling'], why: '"Is it my fault?"' },
        { t: T.zv54D7 - 0.15, over: 'ryan', on: 'zavier', size: [0.23, 0.28], why: '"No."' },
        { t: T.zv54D7 + 2.6, over: 'zavier', on: 'ryan', size: [0.24, 0.28], why: 'he takes it off the boy and puts it on himself; and we see it leave the boy\'s face' },
        { t: T.later, wide: [300.0, 1.5, 4.95], at: [299.3, 1.2, 0.2], fov: [50, 38], push: 1.12, why: 'evening before they are all seen to; the stool is empty' },
        { t: T.zv54D9 - 0.2, face: 'zavier', size: [0.24, 0.3], side: 20, push: 1.1, why: '"because I could not see it"' }
      ]
    };
    const NIGHT = { side: 42, up: 26, k: 0.9, color: LAMP }, COLD = { side: 48, up: 38, k: 0.75, color: MOON };
    return { open: (O) => lit(SHOTS.open(O), { side: 38, up: 22, k: 0.8, color: LAMP }), fence: (F) => lit(SHOTS.fence(F), NIGHT), turn: (T) => lit(SHOTS.turn(T), COLD), A: (T) => lit(SHOTS.A(T), NIGHT, T.morning), B: (T) => lit(SHOTS.B(T), NIGHT, T.morning), C: (T) => lit(SHOTS.C(T), NIGHT, T.morning), D: (T) => lit(SHOTS.D(T), NIGHT, T.morning) };
  })();
