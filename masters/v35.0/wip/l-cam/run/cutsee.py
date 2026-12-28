# cutsee.py <walk> <w/h> <film> : each added picture of a film: where its lens stands, how wide it is, and where everybody's head and body stand in it (shares of the half width and height; a body told by its shoulders and hips)
import sys,json,math
A=json.load(open(sys.argv[1]))['films']; asp=float(sys.argv[2]); R=A[sys.argv[3]]; R=R['rows'] if isinstance(R,dict) else R; last=None; BARS=0.78
for r in R:
    S=r[5][9] if r[5] and len(r[5])>9 else None
    if not isinstance(S,dict) or 'how' not in S: last=None; continue
    key=json.dumps(S.get('how'))
    if last and key==last[0] and r[0]-last[1]<1.4: continue
    last=(key,r[0]); m=r[3]; n=[q for q in r[5][10]]; sz=S['size'][0 if asp<1 else 1] if isinstance(S['size'],list) else S['size']
    # who it is of: the nearest head to straight before the lens
    P=[]; 
    for q in n:
        d=[q[1]-m[12],q[2]-m[13],q[3]-m[14]]; z=-(d[0]*m[8]+d[1]*m[9]+d[2]*m[10]); P.append((q,z,d))
    me=min([p for p in P if p[1]>0.3],key=lambda p:abs(p[1]-1.28)+0*p[1]); far=math.dist(me[0][1:4],m[12:15]); th=0.19*me[0][4]/(2*0.78*sz*far)  # (PLACE.FACE by eye)
    print('%s %.2f s lens %.2f %.2f %.2f how %s half height %.3f'%(sys.argv[3],r[0],m[12],m[13],m[14],S['how'],th))
    for q,z,d in sorted(P,key=lambda p:p[1]):
        if z<0.3: continue
        def at(dy,h=0): 
            e=[d[0],d[1]+dy*q[4],d[2]]; zz=-(e[0]*m[8]+e[1]*m[9]+e[2]*m[10]); return ((e[0]*m[0]+e[1]*m[1]+e[2]*m[2])/zz/(th*asp),(e[0]*m[4]+e[1]*m[5]+e[2]*m[6])/zz/th,zz)
        x,y,zz=at(0); s=at(-0.35); w=0.24*q[4]/(s[2]*th*asp); hw=0.105*q[4]/(zz*th*asp)
        print('    head %d  x %.2f±%.2f y %.2f  z %.2f   shoulders %.2f to %.2f at y %.2f'%(q[0],x,hw,y,z,s[0]-w,s[0]+w,s[1]))
