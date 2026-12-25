#!/usr/bin/env python3
# grid.py <out> <cols> <width> <files>   desktop pages without their bars, an index sheet
import sys; from PIL import Image
o,c,w,*fs=sys.argv[1:]; c=int(c); w=int(w); I=[Image.open(f).convert('RGB') for f in fs]; I=[m.crop((0,int(m.height*78/720),m.width,int(m.height*642/720))) for m in I]; h=round(w*I[0].height/I[0].width); R=-(-len(I)//c); S=Image.new('RGB',(c*w+(c-1)*6,R*h+(R-1)*6))
for i,m in enumerate(I): S.paste(m.resize((w,h),Image.LANCZOS),((i%c)*(w+6),(i//c)*(h+6)))
S.save(o,quality=88); print(S.size)
