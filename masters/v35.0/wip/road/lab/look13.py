# look13.py <folder> <out> : before (above) and after (below), six moments a sheet on a phone; before left, after right on a desktop
import sys,os,re
from PIL import Image, ImageDraw, ImageFont
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/'; D=R+'pic/'+sys.argv[1]+'/'; O=R+'pic/'+sys.argv[2]+'/'; os.makedirs(O,exist_ok=True); F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',16)
M=re.findall(r"n: '([^']+)'",open(R+'lab/moments.js').read())
def g(m,s,k):
    p=D+m+'@'+s+'.'+k+'.jpg'
    if not os.path.exists(p): return None
    q=Image.open(p).convert('RGB'); w,h=q.size
    if not m.startswith('p'): a,b=(.107,.893) if k=='p' else (.055,.945); q=q.crop((0,int(h*a),w,int(h*b)))
    return q
def fit(q,w,H,t):
    q=q.resize((w,int(q.size[1]*w/q.size[0])),Image.LANCZOS); c=Image.new('RGB',(w+4,H)); c.paste(q,(0,0)); ImageDraw.Draw(c).text((8,6),t,font=F,fill=(255,255,255),stroke_width=2,stroke_fill=(0,0,0)); return c
for k,w,H,n in (('p',390,700,6),('d',980,494,4)):
    L=[m for m in M if g(m,'t',k)]
    for i in range(0,len(L),n):
        G=L[i:i+n]
        if k=='p': S=Image.new('RGB',((w+4)*n,H*2)); [S.paste(fit(g(m,s,k),w,H,m+' '+s),((w+4)*j,H*y)) for y,s in enumerate('tn') for j,m in enumerate(G)]
        else: S=Image.new('RGB',((w+4)*2,H*len(G))); [S.paste(fit(g(m,s,k),w,H,m+' '+s),((w+4)*x,H*j)) for x,s in enumerate('tn') for j,m in enumerate(G)]
        S.save(O+'%s%d.jpg'%(k,i//n+1),quality=90)
print(len(M))
