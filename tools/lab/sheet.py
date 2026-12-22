# sheet.py <out> <cols> <files...>: pictures side by side at their full size (or W=<px> each), named
import sys,os; from PIL import Image, ImageDraw
o,c=sys.argv[1],int(sys.argv[2]); fs=[f for f in sys.argv[3:] if os.path.exists(f)]; W=int(os.environ.get('W','0'))
im=[Image.open(f).convert('RGB') for f in fs]; im=[m.resize((W,int(m.size[1]*W/m.size[0])),Image.LANCZOS) if W else m for m in im]
w=max(m.size[0] for m in im); h=max(m.size[1] for m in im); r=(len(im)+c-1)//c; S=Image.new('RGB',(w*c,(h+18)*r),(20,20,20)); d=ImageDraw.Draw(S)
for i,m in enumerate(im): x,y=(i%c)*w,(i//c)*(h+18); S.paste(m,(x,y+18)); d.text((x+4,y+3),os.path.basename(fs[i]),fill=(255,220,120))
S.save(o,quality=90); print(S.size)
