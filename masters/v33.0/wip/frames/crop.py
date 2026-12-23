# crop.py <out> <name:x0,y0,x1,y1[:scale]> ...: pieces of the phone pictures at their own pixels (or enlarged, for reading a detail), side by side
import sys
from PIL import Image
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
ims=[]
for a in sys.argv[2:]:
    q=a.split(':'); lab,n=q[0].split('/') if '/' in q[0] else ('q',q[0]); x0,y0,x1,y1=map(int,q[1].split(',')); k=float(q[2]) if len(q)>2 else 1
    im=Image.open(S+f'lab/{lab}/pic/{n}.jpg').convert('RGB').crop((x0,y0,x1,y1)); ims.append(im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS))
W=sum(i.width for i in ims)+10*(len(ims)-1); H=max(i.height for i in ims); o=Image.new('RGB',(W,H),(70,70,70)); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width+10
o.save(S+'ag/frames/'+sys.argv[1],quality=93); print(o.size)
