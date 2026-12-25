# ix.py <out> <file> [<file> ...] : sheets of one film laid under one another, 1180 wide, as an INDEX only (what looks wrong is opened full size)
import sys
from PIL import Image
out=sys.argv[1]; W=int(sys.argv[2]); ims=[Image.open(f).convert('RGB') for f in sys.argv[3:]]
r=[]
for im in ims:
    a=im.crop(im.convert('L').point(lambda v:255 if v>30 else 0).getbbox() or (0,0,*im.size)) if False else im
    r.append(a.resize((W,round(a.height*W/a.width)),Image.LANCZOS))
H=sum(a.height for a in r); o=Image.new('RGB',(W,H)); y=0
for a in r: o.paste(a,(0,y)); y+=a.height
o.save(out,quality=88); print(out,o.size)
