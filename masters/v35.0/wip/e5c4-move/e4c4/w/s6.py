# s6: his eyes turn at a head's pace: the same pictures, come to a little sooner or a little later
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, """      const f = Math.max(0, Math.min(RISE_HEAD.length - 1.001, tau / 0.25)), i = Math.floor(f), u = f - i, A = RISE_HEAD[i], B = RISE_HEAD[i + 1];
      return [CHAIR.x + lp(A[0], B[0], u) + off[0], lp(A[1], B[1], u) + off[1], CHAIR.z + lp(A[2], B[2], u) + off[2]];
""", """      const n = RISE_HEAD.length - 1, f = Math.max(0, Math.min(n - 0.001, tau / 0.25)), i = Math.floor(f), u = f - i, A = RISE_HEAD[i], B = RISE_HEAD[i + 1], A0 = RISE_HEAD[Math.max(0, i - 1)], B1 = RISE_HEAD[Math.min(n, i + 2)];
      /* (v35.0: a curve through her head's measured places: straight lines from one to the next turned the lens at each of them, four times a second) */
      const go = (k) => A[k] + 0.5 * u * (B[k] - A0[k] + u * (2 * A0[k] - 5 * A[k] + 4 * B[k] - B1[k] + u * (3 * (A[k] - B[k]) + B1[k] - A0[k])));
      return [CHAIR.x + go(0) + off[0], go(1) + off[1], CHAIR.z + go(2) + off[2]];
""")
rep(U, "          { t: TR.ml1 - 0.5, name: 'her', eye: S_EYE, at: [CHAIR.x - 0.015, 0.99, CHAIR.z], fp: 46, fd: 40 },\n          { t: TR.ml1 + 0.3, name: 'mala',",
"""          /* (v35.0: his head goes round no faster than a head does: each turn is given the time its angle asks, begun a little sooner and ended a little later. To Ravi it was 126 degrees in 0.65 s, a smear: his eyes leave her now as the boy breaks from the sofa, and meet him on his way) */
          { t: TR.ml1 - 0.7, name: 'her', eye: S_EYE, at: [CHAIR.x - 0.015, 0.99, CHAIR.z], fp: 46, fd: 40 },
          { t: TR.ml1 + 0.5, name: 'mala',""")
rep(U, "          { t: TR.ml2 + 1.6, name: 'mala',", "          { t: TR.ml2 + 1.25, name: 'mala',")
rep(U, "          { t: TR.open + 0.3, name: 'vision',", "          { t: TR.open + 0.55, name: 'vision',")
rep(U, "          { t: TR.cry + 1.8, name: 'cry', eye: S_EYE,", "          { t: TR.cry + 1.7, name: 'cry', eye: S_EYE,")
rep(U, """          { t: TR.rv - 0.1, name: 'cry', eye: S_EYE, at: [CHAIR.x - 0.13, 1.34, CHAIR.z - 0.13], fp: 66, fd: 56 },
          { t: TR.rv + 0.55, name: 'ravi', eye: S_EYE, at: RV(0.95, 1.32), fp: 60, fd: 54 },
          { t: TR.rush + 1.6, name: 'ravi', eye: S_EYE, at: RV(1.68, 1.25), fp: 60, fd: 54 },
          { t: TR.back, name: 'ravi', eye: S_EYE, at: [R1.x, 1.32, R1.z], fp: 60, fd: 56 },
          { t: TR.back + 1.0, name: 'end',""", """          { t: TR.rush - 0.2, name: 'cry', eye: S_EYE, at: [CHAIR.x - 0.13, 1.32, CHAIR.z - 0.1], fp: 66, fd: 56 },
          { t: TR.rush + 1.5, name: 'ravi', eye: S_EYE, at: RV(1.57, 1.27), fp: 60, fd: 54 },
          { t: TR.back + 0.1, name: 'ravi', eye: S_EYE, at: [R1.x, 1.32, R1.z], fp: 60, fd: 56, turn: true },
          { t: TR.back + 1.45, name: 'end',""")
rep(U, "          { t: 0.55, name: 'held', eye: A_EYE[0], at: [CHAIR.x + 0.1, 1.15, CHAIR.z - 0.05], fp: 64, fd: 56 },", "          { t: 1.5, name: 'held', eye: A_EYE[0], at: [CHAIR.x + 0.1, 1.15, CHAIR.z - 0.05], fp: 64, fd: 56, turn: true },")
rep(U, "          { t: E.throw + 0.2, name: 'throw', eye: B_LURCH, at: [B_SPC[0] - 0.05, 1.62, B_SPC[2]], fp: 60, fd: 54 },", "          { t: E.splash + 0.4, name: 'throw', eye: B_LURCH, at: [B_SPC[0] - 0.05, 1.62, B_SPC[2]], fp: 60, fd: 54, turn: true },")
rep(U, "          { t: E.splash + 0.2, name: 'burn', eye: B_LURCH,", "          { t: E.splash + 0.95, name: 'burn', eye: B_LURCH,")
rep(U, "          { t: E.floor + 0.4, name: 'floor', eye: B_FLOOR, at: B_AB, fp: 66, fd: 58, roll: 0.12 },", "          { t: E.floor + 0.65, name: 'floor', eye: B_FLOOR, at: B_AB, fp: 66, fd: 58, roll: 0.12, turn: true },")
rep(U, "          { t: E.back + 0.6, name: 'floor', eye: B_FLOOR, at: [CHAIR.x + 0.2, 0.95, CHAIR.z], fp: 66, fd: 58, roll: 0.1 },", "          { t: E.back + 1.1, name: 'floor', eye: B_FLOOR, at: [CHAIR.x + 0.2, 0.95, CHAIR.z], fp: 66, fd: 58, roll: 0.1, turn: true },")
rep(U, "          { t: 0.65, name: 'ravi', eye: CR_EYE, at: CR_HEAD, fp: 58, fd: 50 },", "          { t: 1.3, name: 'ravi', eye: CR_EYE, at: CR_HEAD, fp: 58, fd: 50, turn: true },")
rep(U, "          { t: T.turn, name: 'estate', eye: [-6.0, 1.5, -1.3], at: [-2, 3.5, -42], fp: 52, fd: 46 },\n          { t: T.walk, name: 'corridor', eye: [-6.0, 1.5, -1.05], at: [2, 1.35, -0.85], fp: 60, fd: 54 },",
"          { t: T.turn - 0.3, name: 'estate', eye: [-6.0, 1.5, -1.3], at: [-2, 3.5, -42], fp: 52, fd: 46 },\n          { t: T.walk + 0.5, name: 'corridor', eye: [-6.0, 1.5, -1.05], at: [2, 1.35, -0.85], fp: 60, fd: 54, turn: true },")
