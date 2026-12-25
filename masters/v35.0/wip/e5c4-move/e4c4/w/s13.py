# s13: as he gets up off his knee her son steps a hand's breadth clear of the wheel, so he does not stand in his mother's chair
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, "          else if (t > E.rise + 3.6) { put(P, KR.x, KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));        // (R68: stood again, alive)\n",
"          else if (t > E.rise + 3.6) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - 3.6) / 0.9)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));        // (R68: stood again, alive; v35.0: a hand's breadth clear of the wheel he knelt at)\n")
rep(U, "          if (t > E.rise + 3.6) { put(P, KR.x, KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));\n",
"          if (t > E.rise + 3.6) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - 3.6) / 0.9)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));\n")
rep(U, "const KNEEL_R = { x: CHAIR.x + 0.49, z: CHAIR.z - 0.05 }", "const KNEEL_R = { x: CHAIR.x + 0.49, z: CHAIR.z - 0.05 }, CLEAR_R = 0.08")
