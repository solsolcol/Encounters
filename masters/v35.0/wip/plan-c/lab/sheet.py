import sys
from PIL import Image, ImageDraw, ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26)
out,view,k=sys.argv[1],sys.argv[2],float(sys.argv[3]); L=[]
for n in sys.argv[4:]:
    im=Image.open(f'{n}-{view}.jpg').convert('RGB'); w,h=im.size; im=im.crop((0,int(h*.30),w,int(h*.88)) if view=='seat' else (0,int(h*.25),w,int(h*.75))); im=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS); d=ImageDraw.Draw(im); d.text((8,6),n,font=F,fill=(255,255,0),stroke_width=2,stroke_fill=(0,0,0)); L.append(im)
o=Image.new('RGB',(sum(i.width for i in L)+6*(len(L)-1),L[0].height),(90,90,90)); x=0
for i in L: o.paste(i,(x,0)); x+=i.width+6
o.save(out,quality=92); print(out,o.size)
