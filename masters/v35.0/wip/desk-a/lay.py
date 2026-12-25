# lay.py <c_yfilm.js> <layer ...> : my changes laid on a film file as it stands, each by its own words; one that is not found stops it. layers: line (the pictures that broke the line, the key cards), link (the white flash)
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); W=sys.argv[2:]
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]); s=s.replace(a,b)
if 'line' in W:
    r("BC = [HX - 0.60, 1.52, HZ - 0.62], BZ = [HX - 0.05, 1.54, dz + 0.42], in4","BC = [HX - 0.60, 1.52, HZ - 0.62], BZ = [HX + 0.14, 1.54, dz - 0.80], in4")
    r("const BZ = [HX - 0.05, 1.54, dz + 0.42], blow","/* (24 Dec 2026, a blind judge: \"he looks left and she looks left, so they do not face each other\") his singles stand on HER side of the line between them: she looks to the left of hers, he to the right of his (tools/lens/side.js reads it for every film) */\n      const BZ = [HX + 0.14, 1.54, dz - 0.80], blow")
    r("e: [BZ[0] + 0.14, BZ[1], BZ[2] - 0.05]","e: [BZ[0] + 0.14, BZ[1], BZ[2] + 0.10]")
    r("'her', 'cheryl', [DESK.x0 + 0.49, 1.55, LOB.z - 3.70], [0.25, 0.33]","'her', 'cheryl', [DESK.x0 + 0.45, 1.55, LOB.z - 4.45], [0.25, 0.33]")
    r("'her', 'cheryl', [DESK.x0 + 0.57, 1.545, LOB.z - 3.75], [0.28, 0.37]","'her', 'cheryl', [DESK.x0 + 0.53, 1.545, LOB.z - 4.47], [0.28, 0.37]")
    r("'him', 'zavier', E6(5.50, 1.45, 2.12), [0.28, 0.35], null, { pe: [E6(5.66, 1.45, 2.18)] }","'him', 'zavier', E6(5.74, 1.47, 1.10), [0.28, 0.35]")
    r("SH(0, c1, 'room', E6(3.98, 1.12, 3.64), E6(5.22, 1.12, 1.43), [63, 45], E6(4.04, 1.14, 3.50), E6(5.21, 1.13, 1.43), [60, 42], {","/* (24 Dec 2026, a blind judge: \"neither of them stands in the glass\": from here her face looks out of it, between the two of them) */ SH(0, c1, 'room', E6(5.00, 1.30, 3.84), E6(5.14, 1.22, 1.43), [67, 47], E6(4.97, 1.31, 3.66), E6(5.14, 1.23, 1.43), [66, 45], {")
    # (a phone's picture tips a little lower: his shoes stood on its edge, half of it was ceiling)
    r("[66, 45], { focus: false, on: [0.2, c1 - 0.05], eyes: ['cheryl', 'zavier'], lift: 0.5 })","[66, 45], { focus: false, on: [0.2, c1 - 0.05], eyes: ['cheryl', 'zavier'], lift: 0.5, p: [null, E6(5.14, 1.10, 1.43), null, E6(5.14, 1.02, 1.43)] })")
    r("WORLD.keyCardsOn(t >= T.ck55o1 + 0.9 && t < cutAfter(T.ck55o3 + 1.6), t >= T.ck55o3 + 0.5 && t < cutAfter(T.ch55o11 + 1.2))","WORLD.keyCardsOn(t >= T.ck55o1 + 1.45 && t < cutAfter(T.ck55o3 + 1.6), t >= T.ck55o3 - 0.1 && t < cutAfter(T.ch55o11 + 1.2))")
if 'act' in W:
    # the mirror acts before it strikes (a blind judge's idea, through main): the lamp falters and the frame ticks on its hooks for less than a second, then nothing moves, then the first blow
    r("        WORLD.mirrorAt('r916', Math.max(kk * 1.25, t >= T.b3 ? 0.45 : 0), t, -1, 0);","        const omen = c01((t - T.b1 + 1.6) / 0.25) * (1 - c01((t - T.b1 + 0.78) / 0.2));      // (24 Dec 2026: THE FIRST SIGN, a second and a half before the first blow: the frame ticks on its hooks and the lamp falters, and then nothing moves at all until it strikes)\n        WORLD.mirrorAt('r916', Math.max(kk * 1.25, 0.09 * omen, t >= T.b3 ? 0.45 : 0), t, -1, 0);")
    r("{ const d = t - T.b3, dip = d >= 0 && d < 1.6 ? 1 - 0.72 * Math.exp(-d * 2.6) * (0.6 + 0.4 * Math.sin(d * 46)) : 1;","{ const d = t - T.b3, d0 = t - T.b1 + 1.55, dip = d >= 0 && d < 1.6 ? 1 - 0.72 * Math.exp(-d * 2.6) * (0.6 + 0.4 * Math.sin(d * 46)) : d0 >= 0 && d0 < 0.9 ? 1 - 0.36 * Math.exp(-d0 * 3.4) * (0.55 + 0.45 * Math.sin(d0 * 41)) : 1;")
if 'link' in W:
    import subprocess,re
    d=open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/hand/11-link-white.patch',encoding='utf-8').read().split('\n'); i=0
    old=[];new=[]
    r("t < T.link - 0.2 || t > T.quiet + 2.2) { if (EXGR.on)","t < T.link - 0.05 || t > T.quiet + 2.2) { if (EXGR.on)")
    add='\n'.join(l[1:] for l in d if l.startswith('+') and not l.startswith('+++') and 'T.link - 0.05' not in l); ctx=None
    H=[k for k,l in enumerate(d) if l.startswith('+        /* (24 Dec 2026')][0]; prev=next(d[k][1:] for k in range(H-1,0,-1) if d[k].startswith(' ')); assert s.count(prev)==1,(s.count(prev),prev[:120]); s=s.replace(prev,prev+'\n'+add)
open(p+'.t','w',encoding='utf-8').write(s); os.replace(p+'.t',p); print('laid',' '.join(W))
