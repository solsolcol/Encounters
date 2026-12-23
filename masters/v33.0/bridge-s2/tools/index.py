import sys, glob, os
from PIL import Image, ImageDraw
B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/shots/'
ks=sys.argv[2:]; W,H=360,203; out=Image.new('RGB',(8*W,len(ks)*H))
for r,k in enumerate(ks):
    for c,f in enumerate([q for q in sorted(glob.glob(B+k+'-[fp]*.png')) if os.path.getsize(q)>9000][:8]):
        im=Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS); ImageDraw.Draw(im).text((6,H-16),k+' '+os.path.basename(f)[len(k)+1:-4],fill=(255,255,0)); out.paste(im,(c*W,r*H))
out.save(sys.argv[1],quality=88)
