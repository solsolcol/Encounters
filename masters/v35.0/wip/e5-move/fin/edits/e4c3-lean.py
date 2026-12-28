KEY = 'e4c3'
S = 'y_stage.js'
E = [
(S, "      /* THE LENS */\n      /* (what this stretch must hold is TALL, not wide: his face over his two hands on the bowl, from 1.3 m. So a desktop is",
"""      /* HIS TEACHER'S FACE BESIDE THE FLOWERS, NEVER BEHIND THEM (v35.0, R240). From the moment he holds the bai sri out until he draws it in again, twenty seconds in every ending, its joss sticks and its candle stood across the old man's chin and mouth while he said "It is not the flowers you give a
         teacher. It is your trust." He leans a hand's breadth to one side to see him, as anybody would: the lens alone (his arms, the bowl and his teacher's hands on it are where they were), eased over a second and a half and back, and the face a little to the side the flowers are not on */
      const kL = bump(tc, T.take + 2.0, T.glow - 0.2, 1.6, 1.5), eL = [eye[0] - fz * LEANC.by * kL, eye[1], eye[2] + fx * LEANC.by * kL];
      /* THE LENS */
      /* (what this stretch must hold is TALL, not wide: his face over his two hands on the bowl, from 1.3 m. So a desktop is"""),
(S, "      eyes(eye, yawMix(ya, yPm, kPalm), lp(pi, pPm, kPalm), fP, fD);\n", "      eyes(eL, yawMix(ya, yPm, kPalm) + (kL > 0 ? kL * (angTo(yF, aimOf(eL, F)[0]) + LEANC.off) : 0), lp(pi, pPm, kPalm), fP, fD);\n"),
(S, "    function closeFrame(tc, k, api) {\n", "    const LEANC = { by: 0.17, off: 0.08 };      // (how far he leans to see past the flowers, metres; how far his teacher's face then stands to the other side, radians)\n    function closeFrame(tc, k, api) {\n"),
]
T = [(S, "    const LEANC = { by: 0.17, off: 0.08 };", "    const LEANC = window.__LEANC = { by: 0.17, off: 0.08 };")]
