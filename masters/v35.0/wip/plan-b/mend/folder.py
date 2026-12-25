#!/usr/bin/env python3
"""folder.py : the seven mended chapters' pairs in one folder for a judge who has seen nothing: full size, phone and desktop, X and Y by lot; what is going on in each moment in one plain line (never what was changed); the key beside the folder, not in it"""
import os,json,random,sys
from PIL import Image,ImageDraw,ImageFont
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/'; S=P+'st3/st/'; OUT=P+'PAIRS1'; SEED=int(sys.argv[1]) if len(sys.argv)>1 else 4127
B='phone desk'
L=[ # chapter, film, second, the mended tag, mend, screens, what is going on
('e5c3','lift',3.0,'final','e5c3-lift',B,"The night lift of an old block, going down from the fifth floor to the ground. We are the man inside; his friend Desmond stands beside us. They have just left a room where something knocked. Nobody speaks yet."),
('e5c3','lift',7.6,'final','e5c3-lift',B,"The night lift of an old block, going down from the fifth floor to the ground. We are the man inside; his friend Desmond stands beside us. They have just left a room where something knocked. Desmond has just asked: \"Brother... what was that?\" and is being answered."),
('e5c3','lift',16.0,'final','e5c3-lift',B,"The night lift of an old block, going down from the fifth floor to the ground. We are the man inside; his friend Desmond stands beside us. They have just left a room where something knocked. It is a second from the ground. Nobody speaks."),
('e5c3','endC',62.0,'final','e5c3-number',B,"The last picture of an ending: the lift goes back up by itself and stops at the fifth floor, where nobody lives."),
('e5c3','endB',49.0,'final','e5c3-two',B,"Morning, the lobby of an old block. The young man and his friend Desmond talk about the night behind them."),
('e5c2','endA',10.0,'face','e5c2-face',B,"Darren, whom the player has helped, listens and talks across a cafe table, in the evening, about what followed him home. The hand and the phone nearest us are the young man's (the player's)."),
('e5c2','endA',28.0,'face','e5c2-face',B,"A cafe table, evening. Darren, whom the player has helped, talks about what followed him home."),
('e5c2','endB',21.0,'face','e5c2-face',B,"A cafe table, evening. Darren, whom the player has helped, listens as the player's teacher is called."),
('e5c1','keepsake',6.0,'final','e5c1-packet',B,"A plate on a cloth with two candles. On it lies the packet that was hidden in a woman's bag: old cloth tied with red cord."),
('e5c1','keepsake',8.0,'final','e5c1-packet',B,"A plate on a cloth with two candles. On it lies the packet that was hidden in a woman's bag: old cloth tied with red cord. The teacher says he will keep it \"only for a while\"."),
('e4c5','bagtied',46.8,'final','e4c5-bag',B,"Night, the walkway of a public housing block. The teacher in white has just freed a man called Mr Koh from something, and Mr Koh asks him about it."),
('e4c5','bagtied',62.0,'final','e4c5-bag',B,"Night, the walkway of a public housing block. The teacher in white tells Mr Koh, whom he has just helped, to see a doctor and an electrician as well."),
('e4c5','bagtied',77.0,'final','e4c5-bag',B,"Night, the walkway of a public housing block. The work is done; at the lift the teacher in white says to the young man he teaches: \"An open door is not a skill.\""),
('e4c5','collector',1.0,'final','e4c5-shop',B,"\"The next afternoon.\" A room where the teacher in white receives people: a man has come with a case of amulets."),
('e4c5','collector',5.2,'final','e4c5-shop',B,"A man has brought a case of amulets to the teacher in white; he is about to open it. Seen from where the young man (the player) sits."),
('e4c5','collector',6.2,'final','e4c5-shop',B,"A man has brought a case of amulets to the teacher in white; the player's look goes down to it as it is opened."),
('e4c5','collector',10.4,'final','e4c5-room',B,"The twenty amulets a man has brought to the teacher in white, laid out on the cloth."),
('e4c5','collector',17.0,'final','e4c5-shop',B,"A man who has brought his twenty amulets to the teacher in white says why he has come."),
('e4c5','endA',30.0,'final','e4c5-room',B,"A man has brought his twenty amulets to the teacher in white. The end of that visit."),
('e4c4','trance',5.0,'final','e4c4-light',B,"A flat at night. The ceiling light has died; only the lamps of the family's altar, off to one side, are still burning. Mala watches her mother-in-law."),
('e4c4','endA',17.0,'final','e4c4-light',B,"A flat at night. The ceiling light has died; only the lamps of the family's altar, off to one side, are still burning. The old mother, who could not walk, stands."),
('e4c4','endC',24.0,'final','e4c4-light',B,"A flat at night. The ceiling light has died; only the lamps of the family's altar, off to one side, are still burning. The old mother stands, her daughter-in-law behind her, her son before her, the teacher in white beyond him."),
('e4c4','endD',24.0,'final','e4c4-light',B,"A flat at night. The ceiling light has died; only the lamps of the family's altar, off to one side, are still burning. Mother and son look at each other."),
('e4c3','endA',66.0,'final','e4c3-lean',B,"A temple ground, a ceremony. The teacher in white holds a tower of flowers and leaves together with the young man (the player), whose hands are the nearest ones."),
('e4c3','endB',120.0,'final','e4c3-hand',B,"The last picture of the chapter: a flower's petal has come down on the young man's own open hand."),
('e4c3','endD',44.0,'final','e4c3-hand',B,"A temple hall, a chant going on. The young man's own hand, seen by him, as he sits still and waits."),
('e4c1','intro',55.0,'final','e4c1-roof',B,"Late afternoon, a drive through the country: Pong at the wheel of his pickup."),
('e4c1','endC',36.0,'final','e4c1-roof',B,"A drive through the country, the sky darkening for a storm: Pong at the wheel of his pickup."),
]
T=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',30); R=random.Random(SEED); rows=[]
for ch,film,sec,tag,mend,scr,say in L:
    for x in scr.split():
        a=f'{S}{ch}/{ch}-{film}-{x}-{sec:06.2f}-head.jpg'; b=f'{S}{ch}/{ch}-{film}-{x}-{sec:06.2f}-{tag}.jpg'
        miss=[q for q in (a,b) if not os.path.exists(q)]
        if miss: print('MISSING',*[os.path.basename(q) for q in miss]); continue
        rows.append((mend,ch,film,sec,x,a,b,say))
R.shuffle(rows); os.makedirs(OUT,exist_ok=True)
for f in os.listdir(OUT): os.unlink(OUT+'/'+f)
K={}; W_=['# What to do, and what is going on in each pair','',
'You have not seen this game being made and are told nothing about what differs. Open every picture at its full size, one at a time. X and Y are the same second of the same scene, twice. Which side is which was dealt by lot.','',
'For EVERY pair, in this order:','',
'1. Does anybody here stand, sit, walk, hold a hand or look as a real person would not? Say in which (X, Y, both, neither) and what.',
'2. Is there anything in one of the two that is MISSING in the other (a person, a thing, a sign, a light, a shadow, words)? Name it, and in which it is missing.',
'3. Which is the better picture for a player who has it on his screen for some seconds: X, Y, or no difference that matters? How sure, 1 (a guess) to 5 (plain to anyone)? One line why.',
'4. What still looks wrong in the better one?','',
'That one is only a little darker, nearer or wider is not a reason by itself; what can be seen, felt or believed is. The faces are the game\'s own painted ones (nobody\'s lips move in these pictures): judge how they are shown, not how they are made.','','| pair | screen | what is going on |','|---|---|---|']
for n,(mend,ch,film,sec,x,a,b,say) in enumerate(rows,1):
    A,Bm=Image.open(a).convert('RGB'),Image.open(b).convert('RGB'); w,h=A.size; ph=h>w; A,Bm=[q.crop((0,int(h*.10),w,int(h*.90))) for q in (A,Bm)]
    w,h=A.size; f=R.random()<.5; X,Y=(Bm,A) if f else (A,Bm); W=Image.new('RGB',(2*w+12,h+44) if ph else (w,2*h+96),(28,28,28)); d=ImageDraw.Draw(W)
    W.paste(X,(0,44)); d.text((10,5),f'pair {n:02d}   X',font=T,fill=(255,255,255))
    if ph: W.paste(Y,(w+12,44)); d.text((w+22,5),'Y',font=T,fill=(255,255,255))
    else: W.paste(Y,(0,h+92)); d.text((10,h+53),'Y',font=T,fill=(255,255,255))
    W.save(f'{OUT}/pair{n:02d}.jpg',quality=93); K[f'pair{n:02d}']={'mend':mend,'chapter':ch,'film':film,'second':sec,'screen':x,'X':'after' if f else 'before','Y':'before' if f else 'after'}
    W_.append(f"| {n:02d} | {'a phone' if x=='phone' else 'a desktop'} | {say} |")
open(OUT+'/READ-FIRST.md','w').write('\n'.join(W_)+'\n'); json.dump(K,open(P+'PAIRS1.key.json','w'),indent=1); print(len(rows),'pairs in',OUT)
