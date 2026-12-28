# where.py <film> <shot> : where everybody's eyes are in the world, worked back from the plan's own rows (lens, look, fov, place in the picture, metres)
import sys,re,math
S='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/plan/'
t=open(S+sys.argv[1]+'.txt').read(); n=int(sys.argv[2])
b=t.split('\n%d. '%n)[1] if n>1 else t.split('1. ',1)[1]
b=re.split(r'\n\d+\. ',b)[0]; lines=b.split('\n'); print(lines[0][:120]); cur=None
for l in lines[1:]:
    m=re.match(r'\s+(phone end|phone|desk\s+end|desk)\s+lens ([-\d.]+) ([-\d.]+) ([-\d.]+) looks ([-\d]+)/([-\d]+) fov ([\d.]+)',l)
    if m: cur=(m.group(1).replace('  ',' '),[float(m.group(i)) for i in (2,3,4)],math.radians(float(m.group(5))),math.radians(float(m.group(6))),math.radians(float(m.group(7)))); continue
    if cur and ' at ' in l and ' m turned' in l:
        k,e,h,p,f=cur; asp=(16/9*0.0+1.0)*(2.2873 if k.startswith('desk') else 0.5846); T=math.tan(f/2); out=[]
        for q in l.split(' · '):
            m=re.match(r'\s*(\w+) ([\d.]+) at ([-\d.]+),([-\d.]+) ([\d.]+) m turned ([\d]+)',q)
            if not m: continue
            nx,ny,d=float(m.group(3)),float(m.group(4)),float(m.group(5))
            # camera axes: forward (sin h cos p, sin p, cos h cos p); right = (-cos h,0,sin h); up = right x forward...
            F=(math.sin(h)*math.cos(p),math.sin(p),math.cos(h)*math.cos(p)); R=(-math.cos(h),0,math.sin(h)); U=(-math.sin(h)*math.sin(p),math.cos(p),-math.cos(h)*math.sin(p))
            v=[F[i]+R[i]*nx*T*asp+U[i]*ny*T for i in range(3)]; L=math.sqrt(sum(a*a for a in v)); w=[e[i]+v[i]/L*d for i in range(3)]
            out.append('%s (%.2f %.2f %.2f)'%(m.group(1),*w))
        print(' ',k,' · '.join(out))
