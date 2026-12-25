# s8: her son does not stand in his teacher's stool, nor her daughter in the altar
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, "    const RS = { x: 3.70, z: 4.00, ry: -1.621 }, R1 = { x: 0.82, z: 3.42 };\n", """    const RS = { x: 3.70, z: 4.00, ry: -1.621 }, R1 = { x: 0.82, z: 3.42 };
    /* THE STOOL SET ASIDE FOR HIM (v35.0, read in the pictures and measured on his skin): his rush ends where his teacher's stool stands, with the blessed bowl on it since the blessing (R53): he stood through its seat with his hand in the bowl all the time the question waited and all through ending B, and walked
       through both to his mother in C and D. It stands a step back now, between him and his teacher, whole and clear of them both: moved while the trance has the lens on her daughter (neither place is in the picture from 2.6 to 7.4 s), there already as an ending begins, and back at her left with the history (storyReset) */
    const STOOL_ASIDE = { x: 0.66, z: 2.72 };
    function stoolAside(on) { const g = (things.w4stool || [])[0], b = (things.w4bigbowl || [])[0], q = on ? STOOL_ASIDE : STOOL; if (!g || g.position.x === q.x) return; g.position.x = q.x; g.position.z = q.z;
      if (b && b.position.y > 0.2) { b.position.x = q.x; b.position.z = q.z; bowlOnFloor.position.x = q.x + BOWLS_UP.small.dx; bowlOnFloor.position.z = q.z + BOWLS_UP.small.dz; } }
""")
rep(U, """      frame(t) {
        fLook('DARK');
        /* her: the breath, the back straightening, the hands lifting; held trembling on the take's last stretch */
""", """      frame(t) {
        fLook('DARK'); stoolAside(t > 4.5);
        /* her: the breath, the back straightening, the hands lifting; held trembling on the take's last stretch */
""")
rep(U, "        spiritsHome(); castSolid(); goHide();\n", "        spiritsHome(); castSolid(); goHide(); stoolAside(true);\n")
rep('c_story.js', "chantNow = null; bowlsOnStool(false); waterLast = null;", "chantNow = null; stoolAside(false); bowlsOnStool(false); waterLast = null;")
rep(U, "const KNEEL_R = { x: CHAIR.x + 0.45, z: CHAIR.z - 0.05 }", "const KNEEL_R = { x: CHAIR.x + 0.49, z: CHAIR.z - 0.05 }")
rep(U, "P.group.position.z = MALA_T.z + 0.18 * w; }", "P.group.position.z = MALA_T.z + 0.10 * w; }")
rep(U, "P.group.position.x = MALA_T.x + 0.12 * w;", "P.group.position.x = MALA_T.x + 0.08 * w;")
rep(U, "a hand's breadth aside, taken while the light has everything white)", "a hand's breadth aside, taken while the light has everything white; and 8 cm less far back than at first, where her shoulder and her hair went 5 cm into the end of her mother's altar)")
