#!/usr/bin/env python3
# sheet.py <out> <cols> <width each> <pics...>: an index of pictures, named
import sys
from PIL import Image, ImageDraw
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); P=sys.argv[4:]; I=[]
for p in P:
    im=Image.open(p).convert('RGB'); im=im.resize((w,int(im.size[1]*w/im.size[0])),Image.LANCZOS); d=ImageDraw.Draw(im); t='/'.join(p.split('/')[-2:]); d.rectangle([0,0,8+6.2*len(t),14],fill=(0,0,0)); d.text((3,2),t,fill=(255,255,120)); I.append(im)
rows=[I[i:i+cols] for i in range(0,len(I),cols)]; H=sum(max(i.size[1] for i in r)+4 for r in rows); o=Image.new('RGB',((w+4)*cols,H),(110,110,110)); y=0
for r in rows:
    for k,i in enumerate(r): o.paste(i,(k*(w+4),y))
    y+=max(i.size[1] for i in r)+4
o.save(out,quality=90); print(out,o.size)
