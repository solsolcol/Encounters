# s14: read in the strips: his run is seen again (he shouts, then runs, a quarter of a second later; the lens is on him by then and comes back with him); the stool stands at the wall, in nobody's picture; her daughter's face as far from her mother's as it was
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep('z_tail.js', "cry: 10.6, rush: 12.7, rv: 13.05, back: 15.2, end: 17.6 };", "cry: 10.6, rush: 12.95, rv: 12.8, back: 15.4, end: 17.8 };      // (v35.0: he shouts and then he runs, so the turn of the head to him has a reason and is there before he is half way)")
rep(U, "kL = smo(c01((t - TR.rv + 0.15) / 0.35))", "kL = smo(c01((t - TR.rush - 0.2) / 0.35))")
rep(U, "      const u = smo(c01((t - A.t) / Math.max(1e-3, B.t - A.t)));\n", "      const v = c01((t - A.t) / Math.max(1e-3, B.t - A.t)), u = B.turn === 'quick' ? (v < 0.5 ? 2 * v * v : 1 - 2 * (1 - v) * (1 - v)) : smo(v);      // (v35.0: 'quick': a head thrown round, gathering as evenly as it is spent: the most of a turn that a head makes in the time)\n")
rep(U, """          { t: TR.rush - 0.2, name: 'cry', eye: S_EYE, at: [CHAIR.x - 0.13, 1.32, CHAIR.z - 0.1], fp: 66, fd: 56 },
          { t: TR.rush + 1.5, name: 'ravi', eye: S_EYE, at: RV(1.57, 1.27), fp: 60, fd: 54, turn: true },
          { t: TR.back + 0.1, name: 'ravi', eye: S_EYE, at: [R1.x, 1.32, R1.z], fp: 60, fd: 56, turn: true },
""", """          { t: TR.cry + 1.78, name: 'cry', eye: S_EYE, at: [CHAIR.x - 0.13, 1.32, CHAIR.z - 0.1], fp: 66, fd: 56 },
          { t: TR.rush + 0.85, name: 'ravi', eye: S_EYE, at: RV(0.8, 1.3), fp: 60, fd: 54, turn: 'quick' },
          { t: TR.rush + 1.95, name: 'ravi', eye: S_EYE, at: RV(2.05, 1.27), fp: 60, fd: 54, turn: true },
          { t: TR.back + 0.1, name: 'ravi', eye: S_EYE, at: [R1.x, 1.32, R1.z], fp: 60, fd: 56 },
""")
rep(U, "To Ravi it was 126 degrees in 0.65 s, a smear: his eyes leave her now as the boy breaks from the sofa, and meet him on his way)", "To Ravi it was 126 degrees in half a second, a smear: his eyes leave her now as the shout begins, are on him while he runs, and come back with him)")
rep(U, "const STOOL_ASIDE = { x: 0.66, z: 2.72 };", "const STOOL_ASIDE = { x: 1.45, z: 4.85 };")
rep(U, "It stands a step back now, between him and his teacher, whole and clear of them both: moved while the trance has the lens on her daughter (neither place is in the picture from 2.6 to 7.4 s), there already as an ending begins,", "It stands at the wall now, on his own right hand, where no picture of the trance or of an ending looks: moved while the trance has the lens on her daughter (neither place is in the picture from 2.6 to 7.4 s), there already as an ending begins,")
rep(U, "P.group.position.x = MALA_T.x + 0.08 * w; P.group.position.z = MALA_T.z + 0.08 * w; }", "P.group.position.x = MALA_T.x + 0.167 * w; P.group.position.z = MALA_T.z + 0.143 * w; }")
rep(U, "a hand's breadth aside, taken while the light has everything white; and 10 cm less far back than at first, where her shoulder and her hair went 5 cm into the end of her mother's altar)", "a hand's breadth aside, taken while the light has everything white; and 6 cm nearer the lens along its own line, the same picture: her shoulder and her hair stood 5 cm in the end of her mother's altar)")
