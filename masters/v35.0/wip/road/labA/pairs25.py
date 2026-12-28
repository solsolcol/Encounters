# pairs14.py : before and after of the same moments, X and Y by lot, nothing that says which -> OUT/judge/NN.jpg, OUT/judge3-key.json
import os,json,random,shutil
from PIL import Image, ImageDraw, ImageFont
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/'; D=R+'pic/j25/'; O=R+'OUT/judge3/'; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26); rnd=random.SystemRandom()
L=[('t4group','p','the turn, 14.5 s, phone'),('f2row','d','the fence, 11.5 s, desktop'),('d5benny','d','ending D, 33 s, desktop'),('p5back20','p','play, the way back, looking round, phone'),('a3walk','d','ending A, 30 s, desktop'),('b2ring','d','ending B, on the hill, desktop')]
rnd.shuffle(L); shutil.rmtree(O,ignore_errors=True); os.makedirs(O); K={}
for i,(m,k,say) in enumerate(L,1):
    a,b=[Image.open(D+'%s@%s.%s.jpg'%(m,s,k)).convert('RGB') for s in ('t','n')]; w,h=a.size
    if not m.startswith('p'): c=(0,int(h*.107),w,int(h*.893)) if k=='p' else (0,int(h*.055),w,int(h*.945)); a=a.crop(c); b=b.crop(c)
    new=rnd.choice('XY'); q=(b,a) if new=='X' else (a,b); w,h=a.size; B=44
    if k=='p': S=Image.new('RGB',(w*2+16,h+B),(40,40,40)); at=[(0,B),(w+16,B)]; tx=[(12,8),(w+28,8)]
    else: S=Image.new('RGB',(w,h*2+B*2),(40,40,40)); at=[(0,B),(0,h+B*2)]; tx=[(12,8),(12,h+B+8)]
    d=ImageDraw.Draw(S)
    for p,t,x,l in zip(q,at,tx,'XY'): S.paste(p,t); d.text(x,l,font=F,fill=(255,255,255))
    S.save(O+'%02d.jpg'%i,quality=93); K['%02d'%i]=dict(moment=say,new=new)
json.dump(K,open(R+'OUT/judge3-key.json','w'),indent=1); print(len(K), 'pairs', sorted(os.listdir(O))[:3], Image.open(O+'01.jpg').size)
