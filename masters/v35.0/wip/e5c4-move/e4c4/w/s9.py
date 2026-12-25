# s9: nobody's face goes from one thing to another in one picture
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, "    const RAVI_RY = RS.ry;\n", """    const RAVI_RY = RS.ry;
    /* (v35.0) her face to whoever looks at her: where she sits, and from the moment she rises her live head, the look going from the one to the other as a look does (it was on the other in one picture, 9 degrees) */
    const herFace = (t, rise) => { const k = smo(c01((t - rise) / 0.8)); return k <= 0 ? AMMA_FACE : k >= 1 ? HER_HEAD() : lp3(AMMA_FACE, HER_HEAD(), k); };
""")
rep(U, "lookNow(P, inside && t > T.inside ? 'lens' : AMMA_FACE, inside && t > T.inside ? smo(c01((t - T.inside) / 1.2)) * 0.6 : 1, 0.8); });",
"const k = inside ? smo(c01((t - T.inside) / 1.2)) : 0; lookNow(P, k > 0 ? lp3(AMMA_FACE, [yaw.position.x, yaw.position.y, yaw.position.z], k) : AMMA_FACE, 1 - 0.4 * k, 0.8); });      // (v35.0: from her mother to him, gone over: her look had fallen away and come up again from nothing)")
rep(U, "          lookNow(P, t < s1 ? [RG.x, 1.5, RG.z] : (t < E.rise ? AMMA_FACE : HER_HEAD()), t < s1 ? 0.8 : 0.9, 0.9); });",
"          { const k = smo(c01((t - s1) / 1.0)), men = [RG.x, 1.5, RG.z]; lookNow(P, k <= 0 ? men : lp3(men, herFace(t, E.rise), k), 0.8 + 0.1 * k, 0.9); } });")
rep(U, "rushHeld(P, t); lookNow(P, t < E.rise ? AMMA_FACE : HER_HEAD(), 1, 0.9); });", "rushHeld(P, t); lookNow(P, herFace(t, E.rise), 1, 0.9); });")
rep(U, "lookNow(P, lp3(t < E.rise ? AMMA_FACE : HER_HEAD(), B_FLOOR,", "lookNow(P, lp3(herFace(t, E.rise), B_FLOOR,")
rep(U, "lookNow(P, lp3(CR_EYE, AMMA_FACE, smo(c01((t - E.kneel) / 0.5))), 1, 0.9); } });", "{ const k = smo(c01((t - E.kneel) / 0.7)); lookNow(P, lp3(CR_EYE, AMMA_FACE, k), 1, 0.8 + 0.1 * k); } } });")
rep(U, "          lookNow(P, t < E.rise ? AMMA_FACE : HER_HEAD(), 1, 0.9); });", "          lookNow(P, herFace(t, E.rise), 1, 0.9); });")
rep(U, "const h = HER_HEAD(); lookNow(P, c > CL.z1 - 1 ? headOf(cast.ravi, [RAVI_C.x, 1.6, RAVI_C.z]) : [h[0], h[1] - 0.25, h[2]], 0.8, 0.8); });",
"const h = HER_HEAD(), k = smo(c01((c - CL.z1 + 1.4) / 1.2)); lookNow(P, lp3([h[0], h[1] - 0.25, h[2]], headOf(cast.ravi, [RAVI_C.x, 1.6, RAVI_C.z]), k), 0.8, 0.8); });")
rep(U, "RAVI_IN = { x: 1.55, z: 1.22 };", "RAVI_IN = { x: AT.ravi.x, z: AT.ravi.z };      // (v35.0: by the fan, where play has him; it was between the sofa and the low table, with no room there for a man's legs)")

# (cut 12) the two who kneel by her look up with her as she rises: their eyes had stayed on the empty chair and were on her face in one picture, 3.6 s later
rep(U, "{ const k = smo(c01((t - E.kneel) / 0.7)); lookNow(P, lp3(CR_EYE, AMMA_FACE, k), 1, 0.8 + 0.1 * k); } } });", "{ const k = smo(c01((t - E.kneel) / 0.7)); lookNow(P, lp3(CR_EYE, herFace(t, E.rise), k), 1, 0.8 + 0.1 * k); } } });      // (v35.0: and he looks up with her as she rises: his eyes had stayed on the empty chair, and were on her face in one picture)")
rep(U, """4.2, 0.2)) });
            lookNow(P, AMMA_FACE, 1, 0.9); } });""", """4.2, 0.2)) });
            lookNow(P, herFace(t, E.rise), 1, 0.9); } });""")
rep(U, """4.2, 0.2)) });
          lookNow(P, AMMA_FACE, 1, 0.9); });""", """4.2, 0.2)) });
          lookNow(P, herFace(t, E.rise), 1, 0.9); });""")
