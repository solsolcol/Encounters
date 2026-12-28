import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# the doorway's dark stands only in a picture that lays it: left up by the door's film, it filled the lens in ending C, where he stands inside that very doorway
put("      smokeLay(SV.dark, shut ? 2 : 1,","      SV.darkT = t; smokeLay(SV.dark, shut ? 2 : 1,")
put("      if (!on || !SV.thing) { for (const q of [SV.thing, SV.fly]) if (q) q.q.visible = false; return; }","      if (SV.dark && SV.darkT !== t) SV.dark.q.visible = false;      // (the dark in the doorway stands only in a picture that lays it: left up by the door's film it filled the lens in ending C, where he stands in that very doorway)\n      if (!on || !SV.thing) { for (const q of [SV.thing, SV.fly]) if (q) q.q.visible = false; return; }")
put("float e = min(l, uV.y * 0.09) * 0.5 / px;","float e = min(min(l, uV.y * 0.09) * 0.5 / px, uE.w > 0.5 ? 9.0 : 2.4);")
put("k *= 0.060; }","k *= 0.075; }")
put("n = a * 0.48 + b * 0.32 + c * 0.20;","n = a * 0.44 + b * 0.32 + c * 0.24;")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
