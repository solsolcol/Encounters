# cutQ.py <tree> : THE TWO FULL BODIES ASKED FOR WITH EVERYTHING ELSE, not after their lighter ones have landed
from cutlib import *
import os
for p in [q for q in ('masters/v33.0/parts/c_cast.js','src/chapters/e5/e5c5.js') if os.path.exists(R+q)]:
    s=get(p)
    s=rep(s,"""      if (have(key)) parseOnce(key).catch(() => { P.lost = true; });""","""      if (T.full && have(T.full)) parseOnce(T.full).catch(() => {});      // (24 Dec 2026, the wait before the opening measured: the two heaviest files of the chapter, 8 and 7 MB, were asked for only once their lighter bodies stood, the last two to come, everything else waiting. Asked for with the rest; laid on the bones when those are there, as ever: addLevel, which says so if one never comes)
      if (have(key)) parseOnce(key).catch(() => { P.lost = true; });""")
    put(p,s)
print('Q laid')
