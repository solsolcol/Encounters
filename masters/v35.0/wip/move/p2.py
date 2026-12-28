# p2: nobody pops up off his knees (C: both her children, D: her son: 1.2 s instead of 0.8); a phone's lens goes on to her daughter as she speaks, her opened hand whole in the picture
F='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/c_ufilm.js'
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: raise SystemExit('%d of %r'%(c,a[:140]))
    s=s.replace(a,b)
# her son, C
rep("""          else if (t > E.rise + 3.6) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - 3.6) / 0.9)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));        // (R68: stood again, alive; v35.0: a hand's breadth clear of the wheel he knelt at)
            const it = 2 + (t - E.rise - 3.6) * 0.35;""","""          else if (t > E.rise + UP_AT) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - UP_AT) / 1.3)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));        // (R68: stood again, alive; v35.0: a hand's breadth clear of the wheel he knelt at)
            const it = 2 + (t - E.rise - 3.6) * 0.35;""")
rep("""              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - 3.6) / 0.8)), 0.2);
            lookNow(P, HER_HEAD(), 1, 0.9); }
          else { walkKneel(P, t, E.kneel,""","""              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - UP_AT) / 1.2)), runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2));
            lookNow(P, HER_HEAD(), 1, 0.9); }
          else { walkKneel(P, t, E.kneel,""")
# her son, D
rep("""          if (t > E.rise + 3.6) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - 3.6) / 0.9)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));""","""          if (t > E.rise + UP_AT) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - UP_AT) / 1.3)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));""")
rep("""              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - 3.6) / 0.8)), 0.2);
            lookNow(P, HER_HEAD(), 1, 0.9); return; }""","""              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - UP_AT) / 1.2)), runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2));
            lookNow(P, HER_HEAD(), 1, 0.9); return; }""")
rep("""CLEAR_R = 0.12, PHO_BOW =""","""CLEAR_R = 0.12, UP_AT = 3.2, PHO_BOW =""")
rep("""    /* (R80, Chad, 18 Nov: "in some outcome ending cutscenes, ravi's head blocks""","""    /* (v35.0: UP_AT: so long after she begins to rise he begins to get up off his knee, and takes 1.2 s over it: he was up in half a second, on his feet from one picture to the next as a strip shows it) */
    /* (R80, Chad, 18 Nov: "in some outcome ending cutscenes, ravi's head blocks""")
# her daughter, C
rep("""              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - 3.8) / 0.8)), 0.2);""","""              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - 3.8) / 1.2)), 0.2);""")
# a phone's lens
rep("""          { t: E.ph - 0.4, name: 'stand', eye: CK_EYE, at: () => (isNarrow() ? [-0.26, 1.27, 4.274] : [CHAIR.x, 1.28, CHAIR.z + 0.34]), fp: 58, fd: 52 },
          { t: E.ph + 0.5, name: 'pho', eye: C_PHO_EYE,""","""          ...(isNarrow() ? [{ t: E.Rm - 0.5, name: 'stand', eye: CK_EYE, at: [-0.26, 1.24, 4.274], fp: 58, fd: 52 }, { t: E.Rm + 0.9, name: 'stand', eye: CK_EYE, at: [-0.283, 1.27, 4.337], fp: 64, fd: 52 }] : []),      // (and goes on to her daughter as she speaks, a little back: her opened hand is in the picture whole, not a hand at its edge)
          { t: E.ph - 0.4, name: 'stand', eye: CK_EYE, at: () => (isNarrow() ? [-0.283, 1.27, 4.337] : [CHAIR.x, 1.28, CHAIR.z + 0.34]), fp: isNarrow() ? 64 : 58, fd: 52 },
          { t: E.ph + 0.5, name: 'pho', eye: C_PHO_EYE,""")
open(F,'w',encoding='utf-8').write(s); print('laid')
