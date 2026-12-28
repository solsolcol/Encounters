# s1: her son and her daughter named to the people's library (seam 112)
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
rep('c_scast.js', "    }\n    buildCast();\n", """    }
    buildCast();
    /* HER SON AND HER DAUGHTER, IN THE FILMS, MOVE AS PEOPLE DO (v35.0, R238 to R242; src/people/index.mjs): one take, one turn, one place is gone into the next, never snapped to; they come round no faster than a body does, the head first; a foot that is down stays down. Laid over the takes and the ways of c_ufilm.js for the
       one picture and taken off again, and never in play */
    if (ctx.lib) { const OWN = { not: ['play'], pace: false, soft: false, ease: false }; ctx.lib.people(THREE, { who: { ravi: { ...OWN, P: () => cast.ravi }, mala: { ...OWN, P: () => cast.mala } } }); }
""")
