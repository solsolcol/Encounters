# meant.py: tools/filmcheck/e4c4/allow.json: what is NEW with the movement of 25 Dec 2026 and meant, a row a moment, each with what was looked at
import json,os
W=os.path.dirname(os.path.abspath(__file__))+'/'
SK='points of the body inside the solid at x -0.2, z 3.8'; WL='points of the body inside the solid at x -0.9, z 4.0'
IN="Measured on 25 Dec 2026 inside the closed shape of what is drawn: "
ST='points of the body inside the solid at x 0.3, z 3.0'
OLD="nobody is in anything here: the check keeps what was drawn in a box from the first time it asks (tools/filmcheck/play.js, trisIn), and the stool with the bowl, which stood there as the ending began, has gone to its own place since (A: 1.4 s, C: 2 s, D: 5.4 s). "+IN+"nothing of him in the stool"
TORN="torn from her back: it was so before at 6.1 s in one single picture, three times as hard and more (hands 899 and 1031, head 706, hips 84): it takes a second now"
R=[
 # (ending C's three rows of mala's skin at her mother's chair are NOT here: she stands in the wall there and is to be moved first: HANDOVER.md, "what is left", 1)
 ('endC','skin','ravi',SK,23.77,23.87,4,"he stands a hand's breadth clear of the wheel he knelt at, and as he shifts his weight his trouser leg comes within 3 cm of it, not into it"),
 ('endD','skin','ravi',SK,21.97,22.07,4,"he stands a hand's breadth clear of the wheel he knelt at, and as he shifts his weight his trouser leg comes within 3 cm of it, not into it"),
 ('endB','skin','phoB',SK,6.17,6.33,10,"his teacher's arm comes back to her head from the push, past the handle of her chair he stands behind: two pictures"),
 ('endB','skin','mala',WL,13.33,14.03,30,"she opens her hand as she speaks (Meshy's own take), her sleeve within 3 cm of the corner of the wall she stands beside. "+IN+"nothing of her in it at 13.7 s"),
 ('endA','stoop','ravi','degrees of a bent knee, standing',19.77,20.5,53,"he comes to a stand before his mother: his last step is a long one round the corner of the chair, and his weight goes onto the bent leg and up off it in seven tenths of a second. Looked at full size at 19.9 and 20.4 s: he is seen from behind, from the waist up"),
 ('endA','skin','phoB',ST,23.17,30.17,32,OLD),('endC','skin','phoB',ST,29.27,29.37,12,OLD),('endD','skin','phoB',ST,27.47,27.57,12,OLD),
 ('endB','snap','p4oppress 1','footL',1.07,2.5,338,"the thing on her back is struck by the blessed water and flung off her: Meshy's own cry, its foot kicked out; it was so before at 0.67 to 2.5 s (303), two tenths sooner"),
 ('endA','snap','p4oppress 1','head',5.4,6.43,117,TORN),('endA','snap','p4oppress 1','hips',5.4,6.43,27,TORN),('endA','snap','p4oppress 1','handL',5.4,6.43,140,TORN),('endA','snap','p4oppress 1','handR',5.4,6.43,293,TORN),
 ('endD','snap','p4oppress 1','hips',7.47,8.5,22,"torn from her back: it was so before at 7.63 to 8.5 s, seven times as hard (140)"),
]
rows=[dict(film=f,kind=k,who=w,note=n,t0=a,t1=b,worst=x,why=y) for f,k,w,n,a,b,x,y in R]
open(W+'new/tools/filmcheck/e4c4/allow.json','w',encoding='utf-8').write('[\n'+',\n'.join('    '+json.dumps(r,ensure_ascii=False) for r in rows)+'\n]\n'); print(len(rows),'rows')
