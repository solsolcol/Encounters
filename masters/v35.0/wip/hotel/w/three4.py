# three4.py <new folder> <out.jpg>: live, 278, new for the four moments on a phone, and the points measured
import sys
from PIL import Image, ImageDraw
import numpy as np
W='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/'; F,OUT=sys.argv[1],sys.argv[2]
def px(f,x,y,r=8):
    a=np.asarray(Image.open(W+f).convert('RGB')).astype(float); return tuple(int(v) for v in a[y-r:y+r,x-r:x+r].reshape(-1,3).mean(0))
P={'forehead':(390,480),'hairline R':(500,440),'lips':(390,760),'cheek L':(300,720),'cheek R':(470,720),'neck':(390,890),'wall by head':(60,520),'wall top L':(60,330),'counter':(60,760),'counter R':(720,760)}
for t in ('37.50','37.80'):
    for n,(x,y) in P.items(): print('D',t,'%-13s'%n,'base',px('th/lab0/th/endB_37.20-p.jpg',x,y),'live',px(f'th/lab0/th/endB_{t}-p.jpg',x,y),'278',px(f'g4/lab6/g4/endB_{t}-p.jpg',x,y),'new',px(f'{F}/endB_{t}-p.jpg',x,y))
Q={'cheek R':(470,760),'jaw R':(480,880),'neck R':(500,970),'shoulder R':(580,1010),'shoulder L':(220,1010),'chest':(390,1080),'ear side':(600,800),'counter R':(690,760),'hair R':(540,560),'wall':(640,460)}
for t in ('38.10','38.40'):
    for n,(x,y) in Q.items(): print('L',t,'%-10s'%n,'base',px('th/lab0/th/endB_39.00-p.jpg',x,y),'278',px(f'g4/lab6/g4/endB_{t}-p.jpg',x,y),'new',px(f'{F}/endB_{t}-p.jpg',x,y))
C=[]
for n in ('endB_37.50','endB_37.80','endB_38.10','endB_38.40'):
    r=[]
    for f,t in (('th/lab0/th','LIVE'),('g4/lab6/g4','278'),(F,'NEW')):
        a=Image.open(W+f+'/'+n+'-p.jpg').convert('RGB').crop((0,184,780,1500)).resize((460,776),Image.LANCZOS); ImageDraw.Draw(a).text((4,4),n+' '+t,fill=(255,255,0)); r.append(a)
    C.append(r)
o=Image.new('RGB',(4*464,3*780),(60,60,60))
for i,r in enumerate(C):
    for j,a in enumerate(r): o.paste(a,(i*464,j*780))
o.save(W+OUT,quality=92); print(o.size)
