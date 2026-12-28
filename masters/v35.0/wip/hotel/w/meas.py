from PIL import Image, ImageDraw
import numpy as np, sys
W='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/'; F=W+'u1/lab6/u1/'
C={}
def px(f,x,y,r=8):
    if f not in C: C[f]=np.asarray(Image.open(f).convert('RGB')).astype(float)
    a=C[f]; return tuple(int(v) for v in a[y-r:y+r,x-r:x+r].reshape(-1,3).mean(0))
P={'forehead':(390,480),'hairline R':(500,440),'lips':(390,760),'cheek L':(300,720),'cheek R':(470,720),'neck':(390,890),'wall by head':(60,520),'counter':(60,760),'counter R':(720,760)}
for t in ('37.50','37.80'):
    for n,(x,y) in P.items(): print('D',t,'%-13s'%n,*('%s %-16s'%(k,str(px(F+f'{k}_{t}-p.jpg',x,y)).replace(' ','')) for k in ('base','o278','Da','Db','Dc','Dd')))
Q={'cheek R':(470,760),'cheek L':(240,760),'forehead':(330,560),'jaw R':(480,880),'neck R':(500,970),'shoulder':(570,1000),'chest':(390,1080),'collar R':(620,1080),'shirt R':(620,1150),'wood R':(690,760),'hair R':(540,560),'wall':(640,460)}
for t in ('38.10','38.40'):
    for n,(x,y) in Q.items(): print('L',t,'%-9s'%n,*('%s %-16s'%(k,str(px(F+f'{k}_{t}-p.jpg',x,y)).replace(' ','')) for k in ('base','o278','La','Lb','Lc')))
def sheet(rows,out,h=776):
    o=Image.new('RGB',(len(rows[0])*464,len(rows)*(h+4)),(60,60,60))
    for j,r in enumerate(rows):
        for i,n in enumerate(r):
            a=Image.open(F+n+'-p.jpg').convert('RGB').crop((0,184,780,1500)).resize((460,h),Image.LANCZOS); ImageDraw.Draw(a).text((4,4),n,fill=(255,255,0)); o.paste(a,(i*464,j*(h+4)))
    o.save(W+out,quality=92); print(out,o.size)
sheet([[k+'_37.50' for k in ('base','o278','Da','Db','Dc','Dd')]],'u1-D.jpg')
sheet([[k+'_38.10' for k in ('base','o278','La','Lb','Lc')]],'u1-L.jpg')
