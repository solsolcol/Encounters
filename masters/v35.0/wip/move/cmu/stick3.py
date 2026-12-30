"""stick3.py <src> <out> <t0> <step> <n> <cols> [yaw] [h=1]: sticks from the side, bigger, the hips in the middle of each tile (a body that leaves the ground stays in it); a small line says how high the hips are"""
import sys,json,subprocess,math
from PIL import Image,ImageDraw
F,OUT,a,st,n,cols=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6]); yaw=float(sys.argv[7]) if len(sys.argv)>7 else 0.0; T=[a+i*st for i in range(n)]
cmd=(['node','stickglb.mjs']+F.split('@')) if '@' in F else ['node','stick.mjs',F]
d=json.loads(subprocess.run(cmd+[f'{t:.3f}' for t in T],cwd='/tmp/claude-0/s/917798009212/scratchpad/ag/move/kit',capture_output=True,text=True).stdout); k=0.86/d['leg']*105; W,H=230,260; im=Image.new('RGB',(W*cols,H*(-(-n//cols))),(28,29,34)); dr=ImageDraw.Draw(im)
for i,S in enumerate(d['fr']):
    ox,oy=(i%cols)*W+W/2,(i//cols)*H+H*0.52; root=S[0][0]
    fy=oy+root[1]*k
    if fy<(i//cols)*H+H: dr.line([(ox-W/2+4,fy),(ox+W/2-4,fy)],fill=(90,90,96))
    for A,B,nm in S:
        c=(120,190,255) if 'Left' in nm else (255,170,90) if 'Right' in nm else (230,230,230)
        def pr(p):
            x,z=p[0]-root[0],p[2]-root[2]; u=x*math.cos(yaw)+z*math.sin(yaw); return (ox+u*k,oy-(p[1]-root[1])*k)
        dr.line([pr(A),pr(B)],fill=c,width=4)
    dr.text((ox-W/2+6,(i//cols)*H+6),f'{T[i]:.2f}  h {root[1]*0.86/d["leg"]*100:.0f}',fill=(200,200,200))
im.save(OUT); print('secs',d['secs'])
