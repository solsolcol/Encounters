# sheetv.py <out> <crop p|d> <folder>... : the four moments, a row a folder, and the points measured
import sys,os
from PIL import Image, ImageDraw
import numpy as np
out,k=sys.argv[1:3]; W='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/'; R=[]
T=['037.50','037.80','038.10','038.40']
P={'037':{'forehead':(390,480),'hairline R':(500,440),'lips':(390,760),'cheek L':(300,720),'cheek R':(470,720),'neck':(390,890),'wall by head':(60,520),'counter':(60,760),'counter R':(720,760)},
   '038':{'cheek R':(470,760),'cheek L':(240,760),'forehead':(330,560),'jaw R':(480,880),'neck R':(500,970),'shoulder':(570,1000),'chest':(390,1080),'collar R':(620,1080),'wood R':(690,760),'hair R':(540,560),'wall':(640,460)}}
for f in sys.argv[3:]:
    row=[]
    for t in T:
        p=f'{f}/ending_B-{t}.png'
        if not os.path.exists(p): row.append(Image.new('RGB',(780,1316))); continue
        a=Image.open(p).convert('RGB'); 
        if k=='p':
            A=np.asarray(a).astype(float)
            print(os.path.basename(f),t,' '.join('%s%s'%(n,tuple(int(v) for v in A[y-8:y+8,x-8:x+8].reshape(-1,3).mean(0))) for n,(x,y) in P[t[:3]].items()).replace(', ',','))
            a=a.crop((0,184,780,1500))
        row.append(a)
    R.append((os.path.basename(f),row))
w=460 if k=='p' else 640; h=int(w*R[0][1][0].size[1]/R[0][1][0].size[0]); o=Image.new('RGB',(4*(w+4),len(R)*(h+4)),(60,60,60))
for j,(n,r) in enumerate(R):
    for i,a in enumerate(r):
        b=a.resize((w,h),Image.LANCZOS); ImageDraw.Draw(b).text((4,4),n+' '+T[i],fill=(255,255,0)); o.paste(b,(i*(w+4),j*(h+4)))
o.save(W+out,quality=93); print(o.size)
