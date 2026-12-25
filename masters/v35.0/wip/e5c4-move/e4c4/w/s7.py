# s7: her daughter begins an ending as the question left her, facing her mother
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, "    const MALA_TO_HER = faceTo(MALA_LAMP.x, MALA_LAMP.z, CHAIR.x, CHAIR.z);", "    const MALA_RY = faceTo(MALA_T.x, MALA_T.z, CHAIR.x, CHAIR.z);             // (v35.0: and how she stands there, as the trance and the question have her: endings A and B began with her turned to the wall, in one picture)\n    const MALA_TO_HER = faceTo(MALA_LAMP.x, MALA_LAMP.z, CHAIR.x, CHAIR.z);")
rep(U, "P.group.rotation.y = lpA(lpA(0, faceTo(MALA_T.x, MALA_T.z, RG.x, RG.z), turn), MALA_TO_HER, back);", "P.group.rotation.y = lpA(lpA(MALA_RY, faceTo(MALA_T.x, MALA_T.z, RG.x, RG.z), turn), MALA_TO_HER, back);")
rep(U, "P.group.rotation.y = lpA(0, MALA_TO_HER, smo(", "P.group.rotation.y = lpA(MALA_RY, MALA_TO_HER, smo(")
