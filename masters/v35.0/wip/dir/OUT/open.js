/* e5c4 · THE OPENING, SHOT AGAIN (DIR, 28 Dec 2026, Chad's R291). `O` is its clock (OP54: 87 s). Zavier stands at x 0.2, z 94.1 facing the nine (+z), they stand in a half ring round (0, 97) before the lit hall; the dark is behind HIM: the road goes from him toward -z, the car park and the line of trees lie to +x.
   What the film says with its pictures: warm and loud at the table's end, each a face of their own; the one boy who is not in it; the word "Changi" and for the first time we look the other way, at the dark behind Zavier; everybody turns to him; his face alone; they fall in; and the boy's eyes are still out there.
   THE LINE: between Zavier and the ring. The lens stays on the road's side of it (+x) for every single of his and of theirs, so he looks to the picture's right and they to its left; crossed once, on purpose, at "Down the road only": from behind their backs, the dark road before us.
   Kinds used, and what I mean by them:
     wide   [x, y, z], at [x, y, z], fov [phone, desktop]; to: the same three at the shot's end, eased (a crane, a push, a draw back)
     two    several people whole from `from` ('waist' | 'chest' | 'knees' | 'full') up, side in degrees round from straight before them (their middle)
     over   somebody's shoulder and ear at the picture's edge, soft; `on` is who is seen; size = brow to chin, a share of the picture's height [phone, desktop]
     face   one face; push 1.3: a third larger at the end of the shot than at its beginning, evenly; from below / above by `up` (metres over their eyes)
     eyes   the film's own picture, his eyes */
const O = OP54;
[
  /* 1  Where: the whole lit front of the hawker centre across the wet road, ten people small on its forecourt; the lens comes over the parked taxi's roof and down toward them. Zavier's thought. */
  { t: 0, wide: [15.5, 2.6, 88.5], at: [-1.5, 2.2, 101.5], fov: [58, 44], to: { eye: [11.2, 1.7, 91.2], at: [-0.8, 1.7, 99.0], fov: [44, 34] } },
  /* 2  Uncle Benny, full and happy, and Auntie Rose who will answer him: the two of them, the stalls bright behind */
  { t: O.bn54o1 - 0.25, two: ['benny', 'rose'], from: 'chest', side: 24, push: 1.06 },
  /* 3  Her answer past his shoulder: "You ate two plates." */
  { t: O.rs54o1 - 0.15, over: 'benny', on: 'rose', size: [0.22, 0.26] },
  /* 4  Auntie Lily looks for the boy */
  { t: O.ly54o1 - 0.2, face: 'lily', size: [0.22, 0.25], side: -30 },
  /* 5  and finds him: past her shoulder, a step behind everybody, looking away */
  { t: O.ly54o1 + 2.5, over: 'lily', on: 'ryan', size: [0.17, 0.2] },
  /* 6  The first we see of him near: polite, and not here */
  { t: O.ry54o1 - 0.1, face: 'ryan', size: [0.26, 0.31], side: 26, push: 1.08 },
  /* 7  The first of Zavier: his back, and the two of them before him, she presenting the boy */
  { t: O.ly54o2 - 0.15, over: 'zavier', on: 'lily', with: ['ryan'], size: [0.13, 0.17] },
  /* 8  His face: the hall's light on it, the dark road behind him */
  { t: O.zv54o2 - 0.25, face: 'zavier', size: [0.24, 0.29], side: 24 },
  /* 9  Jason, phone out, the night too short for him: from a little below */
  { t: O.js54o1 - 0.3, two: ['jason', 'meiling'], from: 'chest', side: 14, up: -0.18 },
  /* 10 Mei Ling asks for it */
  { t: O.ml54o1 - 0.15, over: 'jason', on: 'meiling', size: [0.22, 0.26] },
  /* 11 "Old Changi Hospital." On his face, larger than anybody's yet */
  { t: O.js54o2 - 0.15, face: 'jason', size: [0.29, 0.34], side: -18, up: -0.12 },
  /* 12 "Down the road only." THE FIRST TIME WE LOOK THE OTHER WAY: from behind their backs, all of them dark against it, Zavier facing us, and behind him the footway going down to the trees, a lamp every forty metres. It draws back and up, slowly */
  { t: O.js54o2 + 1.75, wide: [-1.1, 1.75, 101.4], at: [0.9, 1.35, 88.0], fov: [62, 48], to: { eye: [-1.4, 2.25, 103.0], at: [1.0, 1.3, 86.0], fov: [62, 48] } },
  /* 13 Desmond has been in one hotel too many */
  { t: O.ds54o1 - 0.1, face: 'desmond', size: [0.27, 0.32], side: 12, push: 1.1 },
  /* 14 Jason, past him, all teeth */
  { t: O.js54o3 - 0.15, over: 'desmond', on: 'jason', size: [0.2, 0.24] },
  /* 15 THE WARNING. Auntie Lily, and the lens goes in on her as she says it, so slowly that it is there before one sees it */
  { t: O.ly54o3 - 0.15, face: 'lily', size: [0.2, 0.23], side: 14, push: 1.55 },
  /* 16 "...don't anyhow point, don't anyhow say": and the one who will, not listening. In profile, the dark before his face */
  { t: O.ly54o3 + 4.55, face: 'ryan', size: [0.24, 0.29], side: 62, at: 'left' },
  /* 17 "Auntie, Brother is here what.": everybody turns to him. Over his shoulder, from low, all of them */
  { t: O.js54o4 - 0.15, over: 'zavier', on: 'jason', with: ['lily', 'meiling', 'desmond'], size: [0.08, 0.1], up: -0.1 },
  /* 18 His thought, on him alone, slowly nearer; the lamps of the road soft behind his ear */
  { t: O.zv54o3 - 0.35, face: 'zavier', size: [0.24, 0.28], side: -22, push: 1.35 },
  /* 19 "Okay. Outside only.": from among them, between two shoulders, as they see him */
  { t: O.zv54o4 - 0.1, over: 'meiling', on: 'zavier', size: [0.17, 0.21] },
  /* 20 "Nobody goes past any fence.": who has to hear it, and is grinning */
  { t: O.zv54o4 + 2.95, two: ['jason', 'meiling'], from: 'chest', side: -20 },
  /* 21 "And all of you walk behind me.": him, a little from below: they will */
  { t: O.zv54o4 + 5.0, face: 'zavier', size: [0.26, 0.31], side: 16, up: -0.14 },
  /* 22 "...I walk in the middle." Desmond between the couple, already in the middle */
  { t: O.ds54o2 - 0.35, two: ['desmond', 'ravi', 'mala'], from: 'waist', side: 10 },
  /* 23 From out there, where he looks: the lit hall far off at the end of the dark road, ten people in it the size of a finger; her question near in our ears */
  { t: O.turn - 0.15, wide: [2.2, 2.3, 40.0], at: [-0.6, 1.9, 98.0], fov: [16, 11], to: { eye: [2.2, 2.3, 40.8], at: [-0.6, 1.9, 98.0], fov: [14, 9.5] } },
  /* 24 THE NEAREST OF THE FILM: his face as he says "Nothing, Auntie.": his eyes come back from it, and go again */
  { t: O.ry54o2 - 0.35, face: 'ryan', size: [0.36, 0.43], side: 30, push: 1.06 },
  /* 25 Zavier's own eyes: the road */
  { t: O.road, eyes: true }
]
