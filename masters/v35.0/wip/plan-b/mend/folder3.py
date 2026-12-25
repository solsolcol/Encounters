#!/usr/bin/env python3
"""folder2.py [seed] : round two for a judge who has seen nothing: today's picture against the mended one, full size, phone and desktop, X and Y by lot; one plain line a moment (never what was changed); the key beside the folder, not in it"""
import os,json,random,sys
from PIL import Image,ImageDraw,ImageFont
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/'; S=P+'st8/'; OUT=P+'PAIRS3'; SEED=int(sys.argv[1]) if len(sys.argv)>1 else 5512
LIFT="The lift of a simple two-star hotel in a small Thai town, at night, going down from the fifth floor. We are the young man inside; his friend Desmond stands beside us. They have just left a room where something knocked. "
ROOM="Afternoon, the room where the teacher in white receives people. A man, a collector, has brought him a case of amulets. "
FLAT="A flat at night. The ceiling light has died; only the lamps of the family's altar, off to one side, are still burning. The old mother, who could not walk, has just stood up from her wheelchair. "
CALL="Three in the morning. The young man has woken and called his teacher; the phone is in his hand and he looks at the glass doors of his flat, high up in a housing estate. "
TBL="Evening, a woman's flat. A teacher in white works at her low table: a plate on a cloth, two candles, and on the plate the packet that had been hidden in her bag, old cloth tied with red cord. "
# round three (25 Dec 2026): what was mended after the judge of round two: lead, chapter, film, second, tag of the mended picture (phone, desktop), its second when a tenth beside, what is going on
LOBBY="The lobby of a simple two-star hotel in a small Thai town, late at night. Auntie Lily, a guest who is afraid to sleep alone, has come down to sit with them; the teacher in white has just breathed his blessing over the two on the sofa, and its gold light lies on them for a moment."
DRIVE="A drive home through the Thai countryside at the end of the day: Pong, the young man's friend, at the wheel of his pickup, seen from the seat beside him."
L=[('w','e5c1','endA',23.6,('n3','n3'),CALL+"His teacher has just told him that somebody is in the flat with him."),
('w','e5c1','endB',45.0,('n3','n3'),CALL+"His teacher has just told him that somebody is in the flat with him."),
('w','e5c1','endC',39.6,('n3','n3'),CALL+"His teacher has just told him that somebody is in the flat with him."),
('f','e5c3','endB',38.0,('n2','n2'),LOBBY),
('a','e4c5','collector',0.9,('n2','n2'),ROOM+"The first picture of the scene: the words \"The next afternoon\"."),
('a','e4c5','collector',5.6,('n2','n2'),ROOM+"He is about to open it. Seen by the young man (the player), who sits there too."),
('a','e4c5','bagtied',50.6,(None,'n2'),"Night, in Mr Koh's flat; the teacher in white has just helped him. He is saying to Mr Koh: \"And if you still do not sleep, see a doctor.\""),
('b','e4c4','endA',14.6,('n2',None),FLAT+"Her daughter Mala is crying out: \"Unbelievable... Amma, you're on your feet!\""),
('b','e4c4','endA',21.0,('n2',None),FLAT+"Her son Ravi has come over: \"Amma... you're standing. After all these years!\""),
('d','e4c1','endA',60.0,('n2',None),DRIVE),('d','e4c1','endB',66.0,('n2',None),DRIVE),
('d','e4c1','endC',36.0,('n2',None),"A drive through the Thai countryside, a storm coming: Pong, the young man's friend, at the wheel of his pickup, seen from the seat beside him.")]
T=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',30); R=random.Random(SEED); rows=[]; miss=[]
ONLY=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
for lead,ch,film,sec,tags,say in L:
    if ONLY and lead not in ONLY: continue
    for x,tag in zip(('phone','desk'),tags):
        if not tag: continue
        a=f'{S}{ch}/{ch}-{film}-{x}-{sec:06.2f}-head.jpg'; alt=[tag]+[t for t in ('r10','r9','r8','f8','f7','f6','q2','q1','p2','p1') if t!=tag]; b=f'{S}{ch}/{ch}-{film}-{x}-{sec:06.2f}-{tag}.jpg'; b=b if os.path.exists(b) else f'{S}{ch}/{ch}-{film}-{x}-{sec+0.1:06.2f}-{tag}.jpg'
        m=[q for q in (a,b) if not os.path.exists(q)]
        if m: miss+= [os.path.basename(q) for q in m]; continue
        rows.append((lead,ch,film,sec,x,a,b,say))
print('pairs',len(rows),'missing',miss)
if miss and '--go' not in sys.argv: sys.exit(1)
R.shuffle(rows); os.makedirs(OUT,exist_ok=True)
for f in os.listdir(OUT): os.unlink(OUT+'/'+f)
K={}; W_=['# What to do, and what is going on in each pair','','You have not seen this game being made and are told nothing about what differs. Open every picture at its full size, one at a time. X and Y are the same second of the same scene, twice. Which side is which was dealt by lot.','','For EVERY pair, in this order:','',
'1. Does anybody here stand, sit, walk, hold a hand or look as a real person would not? Say in which (X, Y, both, neither) and what.',
'2. Is there anything in one of the two that is MISSING in the other (a person, a thing, a sign, a light, a shadow, words)? Name it, and in which it is missing.',
'3. Which is the better picture for a player who has it on his screen for some seconds: X, Y, or no difference that matters? How sure, 1 (a guess) to 5 (plain to anyone)? One line why.',
'4. What still looks wrong in the better one?','','That one is only a little darker, nearer or wider is not a reason by itself; what can be seen, felt or believed is. The faces are the game\'s own painted ones (nobody\'s lips move in these pictures): judge how they are shown, not how they are made. The black above and below is the film\'s own bars.','','| pair | screen | what is going on |','|---|---|---|']
for n,(mend,ch,film,sec,x,a,b,say) in enumerate(rows,1):
    A,Bm=Image.open(a).convert('RGB'),Image.open(b).convert('RGB'); w,h=A.size; ph=h>w; A,Bm=[q.crop((0,int(h*.10),w,int(h*.90))) for q in (A,Bm)]
    w,h=A.size; f=R.random()<.5; X,Y=(Bm,A) if f else (A,Bm); W=Image.new('RGB',(2*w+12,h+44) if ph else (w,2*h+96),(28,28,28)); d=ImageDraw.Draw(W); W.paste(X,(0,44)); d.text((10,5),f'pair {n:02d}   X',font=T,fill=(255,255,255))
    if ph: W.paste(Y,(w+12,44)); d.text((w+22,5),'Y',font=T,fill=(255,255,255))
    else: W.paste(Y,(0,h+92)); d.text((10,h+53),'Y',font=T,fill=(255,255,255))
    W.save(f'{OUT}/pair{n:02d}.jpg',quality=93); K[f'pair{n:02d}']={'mend':mend,'chapter':ch,'film':film,'second':sec,'screen':x,'X':'after' if f else 'before','Y':'before' if f else 'after'}; W_.append(f"| {n:02d} | {'a phone' if ph else 'a desktop'} | {say} |")
open(OUT+'/READ-FIRST.md','w',encoding='utf-8').write('\n'.join(W_)+'\n'); json.dump(K,open(P+'PAIRS3-key.json','w'),indent=0); print('made',len(K),'pairs',sum(os.path.getsize(OUT+'/'+f) for f in os.listdir(OUT))//1048576,'MB')
