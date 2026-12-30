"""three.py <folder of the lab's sets> [set ..] : the live light (pic/j41 @t) beside each set of numbers, the twelve moments; writes pic/<folder>-p.jpg, -d.jpg and the feet"""
import sys,os
from PIL import Image, ImageDraw
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/'; N=sys.argv[1]; S=sys.argv[2:] or ['n','m']
def G(m,s,k): return Image.open(R+('j41/' if s=='t' else N+'/')+'%s@%s.%s.jpg'%(m,s,k)).convert('RGB')
P=['A011','A041','B014','C014','D020','f035']; w=400; W,H=780,1688; box=(0,int(H*.107),W,int(H*.893)); h=int(w*(box[3]-box[1])/W); L=['t']+S; C=len(L)
o=Image.new('RGB',(2*C*(w+5),3*(h+5)),(60,60,60)); d=ImageDraw.Draw(o)
for i,m in enumerate(P):
    for k,s in enumerate(L):
        x=((i%2)*C+k)*(w+5); y=(i//2)*(h+5); o.paste(G(m,s,'p').crop(box).resize((w,h),Image.LANCZOS),(x,y)); d.text((x+6,y+4),m+(' LIVE' if s=='t' else ' '+s),fill=(255,255,0))
o.save(R+N+'-p.jpg',quality=91); print(o.size)
P=['A017','A029','B044','f020']; w=820; W,H=1280,720; box=(0,int(H*.055),W,int(H*.945)); h=int(w*(box[3]-box[1])/W)
o=Image.new('RGB',(C*(w+5),4*(h+5)),(60,60,60)); d=ImageDraw.Draw(o)
for i,m in enumerate(P):
    for k,s in enumerate(L):
        x=k*(w+5); y=i*(h+5); o.paste(G(m,s,'d').crop(box).resize((w,h),Image.LANCZOS),(x,y)); d.text((x+6,y+4),m+(' LIVE' if s=='t' else ' '+s),fill=(255,255,0))
o.save(R+N+'-d.jpg',quality=91); print(o.size)
w=900; o=Image.new('RGB',(C*(w+5),1130),(60,60,60))
for k,s in enumerate(L):
    o.paste(G('A041',s,'p').crop((140,1100,740,1340)).resize((w,360),Image.LANCZOS),(k*(w+5),0)); o.paste(G('B044',s,'d').crop((400,450,900,640)).resize((w,342),Image.LANCZOS),(k*(w+5),365)); o.paste(G('A029',s,'d').crop((300,440,1000,690)).resize((w,321),Image.LANCZOS),(k*(w+5),712))
o.save(R+N+'-feet.jpg',quality=92)
