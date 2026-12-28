# shots.py <walk.json> [film ...]: every shot of every film: from, to, the lens's angle, how far it goes
import json,sys,math
A=json.load(open(sys.argv[1])); F=sys.argv[2:]
for k,f in A['films'].items():
    if F and k not in F: continue
    R=f['rows']; out=[]; s=None; p=None
    for r in R:
        m=r[3] or r[2]; e=(m[12],m[13],m[14]); z=(m[8],m[9],m[10])
        if p and (math.dist(e,p[0])>0.25 or math.degrees(math.acos(max(-1,min(1,sum(a*b for a,b in zip(z,p[1]))))))>9 or abs(r[1]-p[2])>4): out.append((s,p)); s=None
        if s is None: s=(e,z,r[1],r[0])
        p=(e,z,r[1],r[0])
    out.append((s,p)); print('==',k,'%.1f s'%R[-1][0],len(out),'shots')
    print('  '+'\n  '.join('%.2f-%.2f fov %.0f>%.0f goes %.2f m turns %.0f'%(a[3],b[3],a[2],b[2],math.dist(a[0],b[0]),math.degrees(math.acos(max(-1,min(1,sum(x*y for x,y in zip(a[1],b[1]))))))) for a,b in out if b[3]-a[3]>0.3))
