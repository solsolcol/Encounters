#!/usr/bin/env python3
# row.py <out> <height> <crop 0|1> <file> ...   pictures side by side (crop 1: a phone page without its bars)
import sys; from PIL import Image
o,h,c,*f=sys.argv[1:]; I=[Image.open(x).convert('RGB') for x in f]
if c=='1': I=[i.crop((0,int(i.height*180/1688),i.width,int(i.height*1510/1688))) for i in I]
h=int(h) or I[0].height; I=[i if i.height==h else i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in I]; S=Image.new('RGB',(sum(i.width for i in I)+6*(len(I)-1),h),(40,40,40)); x=0
for i in I: S.paste(i,(x,0)); x+=i.width+6
S.save(o,quality=88); print(S.size)
