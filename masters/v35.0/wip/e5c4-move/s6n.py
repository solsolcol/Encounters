# s6n: the nine are named to the people's library by PLAN-A's own declaration (S/ag/plan-a/people/declare.nine.js, 25 Dec 2026 01:4x), in place of s6's two (kept: s6.py)
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move')
from lib import rep
N=open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people/declare.nine.js',encoding='utf-8').read().rstrip('\n')+'\n'
rep('c_cast.js', "    for (const n of NINE) cast[n] = castOne(n);\n", "    for (const n of NINE) cast[n] = castOne(n);\n"+N)
