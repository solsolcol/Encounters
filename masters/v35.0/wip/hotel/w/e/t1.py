import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1,must=True):
    global s
    c=s.count(a)
    if c!=n:
        if not must and c==0: return
        sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# its shape is asked first, and the smoke's grain only where there is some of it
put("  float a = n3(s * 0.42 + v * 0.42), b =","  /*SHAPE*/\\n  float a = n3(s * 0.42 + v * 0.42), b =")
i=s.index("      + '  if (uK.y > 1.5) f = min(min("); j=s.index("      + '  float d = smoothstep(0.06, 0.52, f +",i); shape=s[i:j]; s=s[:i]+s[j:]
k=s.index("      + '  /*SHAPE*/\\n"); s=s[:k]+shape+"      + '  if (f < -0.95) { hot = 0.0; return 0.0; }\\n"+s[k+len("      + '  /*SHAPE*/\\n"):]
# in play it only stands; but the nearer it stands the more there is something like a face in it
put("getState() === 'cine' ? 0.45 + 0.55 * Math.min(1, r * 2.5) : 0);      // (in a film it comes at him with something like a face; in play it only stands)","getState() === 'cine' ? 0.45 + 0.55 * Math.min(1, r * 2.5) : 0.8 * c01((3.6 - d) / 1.8));      // (it comes at him with something like a face; where it only stands, in play, the face is there as soon as it is near)")
# the breath: a soft gold plume from his lips with the sparks in it, a little downward, over the dark of the shirt behind it and in at the door
put("k *= 0.075; }","k *= 0.21; }")
put("float r = mist ? mix(0.022, 0.075, aR.x) * (0.4 + 1.6 * min(1.0, t / 0.6)) : mix(0.0011, 0.0034, aR.x * aR.x * aR.x), px = max(0.95,","float r = mist ? mix(0.016, 0.052, aR.x) * (0.5 + 2.3 * min(1.0, t / 0.6)) : mix(0.0010, 0.0030, aR.x * aR.x * aR.x), px = max(0.85,")
put("dir = [SV.bd.x, his ? 0.03 : -0.17, SV.bd.z];","dir = [SV.bd.x, his ? 0.03 : -0.26, SV.bd.z];")
# the lens on what comes at him (a phone had half of it past its left edge)
put("[D.x + 1.2, 1.25, D.z - 0.3], { fp: 64, fd: 54 }),","[D.x + 0.25, 1.30, D.z - 0.35], { fp: 64, fd: 54 }),")
put("[D.x + 0.5, 1.35, D.z - 0.1], { fp: 66, fd: 56 }),","[D.x + 0.05, 1.32, D.z + 0.02], { fp: 66, fd: 56 }),")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
