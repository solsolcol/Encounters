# s12: Grandmaster Pho's bow goes as smoothly as her head does: it was worked out in half degrees, and his head went by half a centimetre at a time
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
S='c_story.js'
rep(S, "      for (let d = 0; d <= B.max; d += 0.5) { const th = d * Math.PI / 180;\n", "      let was = 0;      // (v35.0: the bow between two of these half degrees, by how far short each falls: it went from one to the next, and as she bent forward his head went after her half a centimetre at a time, a tremble)\n      for (let d = 0; d <= B.max; d += 0.5) { const th = d * Math.PI / 180;\n")
rep(S, "        if (_bws.distanceTo(_bwp) <= B.reach * 0.9) return d; }\n", "        const far = _bws.distanceTo(_bwp) - B.reach * 0.9; if (far <= 0) return d > 0 ? d - 0.5 + 0.5 * was / (was - far) : 0; was = far; }\n")
