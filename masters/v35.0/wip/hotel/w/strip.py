"""strip.py <out.jpg> <folder> <name> ... : phones in a row (844 high) and the desktops under them"""
import sys
from PIL import Image
o,W,*N=sys.argv[1:]; P=[Image.open(f'{W}/{n}-p.jpg').convert('RGB') for n in N]; D=[Image.open(f'{W}/{n}-d.jpg').convert('RGB') for n in N]
h=900; p=[i.resize((int(i.size[0]*h/i.size[1]),h),Image.LANCZOS) for i in P]; w=(sum(i.size[0]+6 for i in p)-6); cols=min(3,len(D)); dw=(w-6*(cols-1))//cols; d=[i.resize((dw,int(i.size[1]*dw/i.size[0])),Image.LANCZOS) for i in D]; rows=(len(d)+cols-1)//cols
q=Image.new('RGB',(w,h+6+rows*(d[0].size[1]+6)),(70,70,70)); x=0
for i in p: q.paste(i,(x,0)); x+=i.size[0]+6
for k,i in enumerate(d): q.paste(i,((k%cols)*(dw+6),h+6+(k//cols)*(d[0].size[1]+6)))
q.save(o,quality=90); print(q.size)
