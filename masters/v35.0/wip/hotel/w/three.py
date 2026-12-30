# three.py <new folder> <out> <p|d> <width> names...: live, build 276 as it is (t9), and new
import sys
from PIL import Image, ImageDraw
W='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/'; D,out,k,w=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]); C=[]
for n in sys.argv[5:]:
    r=[]
    for f,t in ((W+f'th/lab0/th/{n}-{k}.jpg','LIVE'),(W+f't9/lab6/t9/{n}-{k}.jpg','276'),(W+f'{D}/{n}-{k}.jpg','NEW')):
        try: a=Image.open(f).convert('RGB')
        except FileNotFoundError: a=Image.new('RGB',(780,1688) if k=='p' else (1280,720))
        a=a.crop((0,184,780,1500)) if k=='p' else a.crop((0,78,1280,642)); a=a.resize((w,int(a.height*w/a.width)),Image.LANCZOS) if a.width!=w else a; ImageDraw.Draw(a).text((4,4),n+' '+t,fill=(255,255,0)); r.append(a)
    C.append(r)
h=C[0][0].height; o=Image.new('RGB',(len(C)*(w+4),3*(h+4)),(60,60,60))
for i,r in enumerate(C):
    for j,a in enumerate(r): o.paste(a,(i*(w+4),j*(h+4)))
o.save(W+out,quality=92); print(out,o.size)
