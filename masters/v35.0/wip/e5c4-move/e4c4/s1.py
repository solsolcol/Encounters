# s1: her son and her daughter named to the people's library (seam 112): a take gone into, a turn no faster than a body's, the head first, feet that stay
import sys,os; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/e4c4')
from lib4 import rep
W=os.environ.get('WORDS1',"not: ['play'], pace: false")
rep('c_scast.js', "    }\n    buildCast();\n", """    }
    buildCast();
    /* HER SON AND HER DAUGHTER, IN THE FILMS, MOVE AS PEOPLE DO (v35.0): one take, one turn, one place is gone into the next, never snapped to; they come round no faster than a body does, the head first; a foot that is down stays down. Laid over the takes and the paths below by the people's own library, and never in play */
    if (ctx.lib) ctx.lib.people(THREE, { who: { ravi: { P: () => cast.ravi, %s }, mala: { P: () => cast.mala, %s } } });
""" % (W,W))
