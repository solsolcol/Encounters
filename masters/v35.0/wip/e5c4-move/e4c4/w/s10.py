# s10: a turn of his head is even from end to end (`turn`)
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, "      fLens(fl); camAt(e, lp3(v3(A.at), v3(B.at), u), lp(A.roll || 0, B.roll || 0, u));\n",
"      fLens(fl); camAt(e, B.turn ? turnAim(v3(A.eye), v3(A.at), v3(B.eye), v3(B.at), e, u) : lp3(v3(A.at), v3(B.at), u), lp(A.roll || 0, B.roll || 0, u));\n")
rep(U, "    /* a take run between two of its own moments over a stretch of the film's clock (eased at both ends) */\n",
"""    /* (v35.0) a key marked `turn` is come to by the ANGLE his eyes go round, even from end to end: between two keys the point looked at goes in a straight line, and where the two lie on either side of him it passes his face, and the picture was thrown round at the last (the opening's turn from the estate to her corridor, and to Ravi as he runs in) */
    function turnAim(ea, a, eb, b, e, u) {
      const ang = (p, q) => { const x = q[0] - p[0], y = q[1] - p[1], z = q[2] - p[2], h = Math.hypot(x, z); return [Math.atan2(x, z), Math.atan2(y, h), Math.hypot(h, y)]; }, A = ang(ea, a), B = ang(eb, b);
      const w = lpA(A[0], B[0], u), v = lp(A[1], B[1], u), r = lp(A[2], B[2], u), c = Math.cos(v) * r; return [e[0] + Math.sin(w) * c, e[1] + Math.sin(v) * r, e[2] + Math.cos(w) * c];
    }
    /* a take run between two of its own moments over a stretch of the film's clock (eased at both ends) */
""")
for a in ("{ t: TR.ml1 + 0.5, name: 'mala', eye: S_EYE, at: [MALA_T.x + 0.01, 1.36, MALA_T.z + 0.09], fp: 46, fd: 42 }",
          "{ t: TR.open + 0.55, name: 'vision', eye: S_EYE, at: [CHAIR.x - 0.1, 1.04, CHAIR.z + 0.13], fp: 56, fd: 48 }",
          "{ t: TR.rush + 1.5, name: 'ravi', eye: S_EYE, at: RV(1.57, 1.27), fp: 60, fd: 54 }",
          "{ t: TR.back + 1.45, name: 'end', eye: S_EYE, at: END_AIM, fp: 64, fd: 58 }"):
    rep(U, a, a[:-2] + ", turn: true }")
