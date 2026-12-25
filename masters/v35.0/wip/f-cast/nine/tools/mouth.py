# mouth.py <in.jpg ...> <x0,y0,x1,y1> <zoom> <out> : the same box of each picture, side by side
import sys
from PIL import Image
*F,box,z,out=sys.argv[1:]; b=tuple(int(v) for v in box.split(',')); z=float(z); L=[]
for f in F:
    f,_,dx=f.partition(':'); d=int(dx or 0); m=Image.open(f).convert('RGB').crop((b[0]+d,b[1],b[2]+d,b[3])); L.append(m.resize((int(m.width*z),int(m.height*z)),Image.LANCZOS))
W=sum(m.width for m in L); o=Image.new('RGB',(W,L[0].height)); x=0
for m in L: o.paste(m,(x,0)); x+=m.width
o.save(out,quality=93); print(o.size)
