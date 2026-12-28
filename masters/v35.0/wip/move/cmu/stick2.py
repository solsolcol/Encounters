import sys,json,subprocess,math
from PIL import Image,ImageDraw
F,OUT,a,st,n,cols=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6]); T=[a+i*st for i in range(n)]
d=json.loads(subprocess.run((['node','stickglb.mjs']+F.split('@') if '@' in F else ['node','stick.mjs',F])+[f'{t:.3f}' for t in T],cwd='/tmp/claude-0/s/917798009212/scratchpad/ag/move/kit',capture_output=True,text=True).stdout); k=0.86/d['leg']*100; W,H=230,240; rows=-(-n//cols); im=Image.new('RGB',(cols*W,rows*H),(30,32,38)); dr=ImageDraw.Draw(im)
yaw=float(sys.argv[7]) if len(sys.argv)>7 else 0.0
for i,S in enumerate(d['fr']):
    ox,oy=(i%cols)*W+W/2,(i//cols)*H+H-24; hx=[p for s in S for p in (s[0],s[1])]; root=S[0][0]; 
    dr.line([(ox-W/2+4,oy),(ox+W/2-4,oy)],fill=(90,90,96))
    fl=min(p[1] for p in hx)
    for A,B,nm in S:
        c=(120,190,255) if 'Left' in nm else (255,170,90) if 'Right' in nm else (230,230,230)
        def pr(p):
            x,z=p[0]-root[0],p[2]-root[2]; u=x*math.cos(yaw)+z*math.sin(yaw); return (ox+u*k*1.0,oy-(p[1])*k*1.0)
        dr.line([pr(A),pr(B)],fill=c,width=3)
    dr.text((ox-W/2+6,oy-H+30),f'{T[i]:.2f}',fill=(200,200,200))
im.save(OUT); print('secs',d['secs'])
