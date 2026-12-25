# s16: the stool and its silver bowl stay in the pictures they were in, and nobody stands in them
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
P=open(os.path.dirname(os.path.abspath(__file__))+'/tree/masters/v27.0/parts/c_ufilm.js',encoding='utf-8').read() if os.path.isdir(os.path.dirname(os.path.abspath(__file__))+'/tree/masters') else open('/root/e44/tree/parts/c_ufilm.js',encoding='utf-8').read()
a=P.index("    /* THE STOOL SET ASIDE FOR HIM (v35.0"); b=P.index("    /* ENDING C'S LENSES")
rep(U, P[a:b], """    /* THE STOOL SET ASIDE FOR HIM (v35.0, read in the pictures and measured on his skin): his rush ends where his teacher's stool stands, with the blessed bowl on it since the blessing (R53): he stood through its seat with his hand in the bowl all the time the question waited and all through ending B, and walked
       through both to his mother in C and D. It has stood back between him and his teacher since the trance (moved while the lens is on her daughter: neither place is in the picture from 2.6 to 7.4 s), and each ending begins with it there and sets it, while no lens sees it go or come, where nobody's skin comes over it for the rest of that ending (every body's, five pictures a second, 4 cm of floor by 4 cm):
       A at the wall (its bowl is in no picture of A after the first second); B before her son's knees, where he sees its bowl from the floor at the picture's right as ever; D, once her son is down beside her, a hand to the altar's side of its own place; C the same, and at the wall till then: that lens goes round by it after him while his sight is open, and holy things shine through a body in it. Back at her left with the history (storyReset) */
    const STOOL_AT = [STOOL, { x: 0.46, z: 3.12 }, { x: 1.45, z: 4.85 }, { x: 0.62, z: 3.80 }, { x: 0.80, z: 3.28 }];
    function stoolTo(k) { const g = (things.w4stool || [])[0], b = (things.w4bigbowl || [])[0], q = STOOL_AT[k]; if (!g || g.position.x === q.x) return; g.position.x = q.x; g.position.z = q.z;
      if (b && b.position.y > 0.2) { b.position.x = q.x; b.position.z = q.z; bowlOnFloor.position.x = q.x + BOWLS_UP.small.dx; bowlOnFloor.position.z = q.z + BOWLS_UP.small.dz; } }
""")
rep(U, "fLook('DARK'); stoolAside(t > 4.5);", "fLook('DARK'); stoolTo(t > 4.5 ? 1 : 0);")
rep(U, "goHide(); stoolAside(true);", "goHide(); stoolTo(1);")
rep('c_story.js', "chantNow = null; stoolAside(false); bowlsOnStool(false);", "chantNow = null; stoolTo(0); bowlsOnStool(false);")
rep(U, "        const KR = KNEEL_R, KM = { x: CHAIR.x - 0.48, z: CHAIR.z + 0.2 };\n", "        const KR = KNEEL_R, KM = { x: CHAIR.x - 0.48, z: CHAIR.z + 0.2 }; stoolTo(t < 2 ? 1 : t < E.kneel + 1.0 ? 2 : 4);\n")

rep(U, "        /* where it is when it is struck (over him on the floor)", "        stoolTo(t < 1.6 ? 1 : 3);\n        /* where it is when it is struck (over him on the floor)")

rep(U, "        const RG = { x: R1.x + 0.05, z: R1.z - 0.05 };                       // Ravi, held\n", "        const RG = { x: R1.x + 0.05, z: R1.z - 0.05 };                       // Ravi, held\n        stoolTo(t < 1.4 ? 1 : 2);\n")
rep(U, "        const KR = KNEEL_R;\n        if (t < E.rise) ammaTrance(t);", "        const KR = KNEEL_R; stoolTo(t < 5.4 ? 1 : 4);\n        if (t < E.rise) ammaTrance(t);")
