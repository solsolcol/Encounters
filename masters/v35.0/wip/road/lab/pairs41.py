# pairs41.py : before and after of the same moments, X and Y by lot, nothing that says which -> OUT/judge/NN.jpg, OUT/judge4-key.json
import os,json,random,shutil
from PIL import Image, ImageDraw, ImageFont
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/'; D=R+'pic/j41/'; O=R+'OUT/judge4/'; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26); rnd=random.SystemRandom()
L=[('A011','p','ending A, 11 s, the road by night, phone'),('A041','p','ending A, 41 s, the edge of the village, phone'),('A092','p','ending A, 92 s, his flat, phone'),('B014','p','ending B, 14 s, the bus stop, phone'),('C014','p','ending C, 14 s, two far figures, phone'),('D020','p','ending D, 20 s, under the tree, phone'),('f035','p','the fence, 35 s, at the foot of the hill, phone'),('A017','d','ending A, 17 s, the road by night, desktop'),('A029','d','ending A, 29 s, walking away, desktop'),('B044','d','ending B, 44 s, the edge of the village, desktop'),('D059','d','ending D, 59 s, his flat, desktop'),('f020','d','the fence, 20 s, at the foot of the hill, desktop')]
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
json.dump(K,open(R+'OUT/judge4-key.json','w'),indent=1); print(len(K), 'pairs', sorted(os.listdir(O))[:3], Image.open(O+'01.jpg').size)
