# p1: ending C: Mala gets up and comes out from between her mother's chair and the wall to stand beside her, in the open, her face seen as she speaks; a phone's lens holds the two women
import sys
F='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/c_ufilm.js'
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: raise SystemExit('%d of %r'%(c,a[:140]))
    s=s.replace(a,b)
rep("""    function malaCall(P, t, at, L, take, under, underT) {
""","""    function malaCall(P, t, at, L, take, under, underT, rate = 1.05) {
""")
rep("      pose(P, take, Math.max(0, t - at + 0.15) * 1.05, true, under, 1 - k,","      pose(P, take, Math.max(0, t - at + 0.15) * rate, true, under, 1 - k,")
rep("""          else if (t > E.rise + 3.8) { put(P, KM.x, KM.z, faceTo(KM.x, KM.z, CHAIR.x, CHAIR.z + 0.2));        // (R68: stood again, alive)
            const it = 2 + (t - E.rise - 3.8) * 0.35;
            if (!malaCall(P, t, E.Rm, SECS.ml4R1 || 3.5, 'Stand_and_Chat', 'Idle_3', it))
""","""          else if (t > E.rise + 3.8) {        // (R68: stood again, alive)
            /* (v35.0, measured on her skin and read in the pictures: between the chair and the wall there are 35 cm. Kneeling she has room; stood up there she was up to 12 cm in the wall for nineteen seconds, her face behind her mother's head as she spoke. She gets up and comes round to her mother's side, MALA_STOOD, where nothing of her touches anything, standing or speaking (her own taking of words with an open hand: the other one steps and reaches half a metre, into her mother and the altar)) */
            const k = smo(c01((t - E.rise - 3.8) / 1.3)); put(P, lp(KM.x, MALA_STOOD.x, k), lp(KM.z, MALA_STOOD.z, k), lpA(faceTo(KM.x, KM.z, CHAIR.x, CHAIR.z + 0.2), MALA_STOOD.ry, k));
            const it = 0.2 + (t - E.rise - 3.8) * 0.35;        // (the take's first two seconds, her weight to her mother's side)
            if (!malaCall(P, t, E.Rm, SECS.ml4R1 || 3.5, 'Talk_with_Right_Hand_Open', 'Idle_3', it, 0.79))
""")
rep("""    const MALA_TO_HER = faceTo(""","""    const MALA_STOOD = { x: -0.53, z: 4.40, ry: 1.75 };                          // (v35.0: and beside her as she stands, in ending C: past the end of the wall, a hand's breadth clear of her, of the chair, of the altar and of the tray before it)
    const MALA_TO_HER = faceTo(""")
rep("""          { t: E.rise + 4.5, name: 'stand', eye: CK_EYE, at: [CHAIR.x, 1.22, CHAIR.z + 0.30], fp: 58, fd: 52 },
          { t: E.ph - 0.4, name: 'stand', eye: CK_EYE, at: [CHAIR.x, 1.28, CHAIR.z + 0.34], fp: 58, fd: 52 },
          { t: E.ph + 0.5, name: 'pho', eye: C_PHO_EYE,""","""          /* (v35.0: a phone has the two women, side by side: her daughter comes to stand beside her as the lens comes to rest) */
          { t: E.rise + 4.5, name: 'stand', eye: CK_EYE, at: () => (isNarrow() ? [-0.26, 1.21, 4.274] : [CHAIR.x, 1.22, CHAIR.z + 0.30]), fp: 58, fd: 52 },
          { t: E.ph - 0.4, name: 'stand', eye: CK_EYE, at: () => (isNarrow() ? [-0.26, 1.27, 4.274] : [CHAIR.x, 1.28, CHAIR.z + 0.34]), fp: 58, fd: 52 },
          { t: E.ph + 0.5, name: 'pho', eye: C_PHO_EYE,""")
open(F,'w',encoding='utf-8').write(s); print('laid')
