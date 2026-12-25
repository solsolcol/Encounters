# meant.py: tools/filmcheck/e4c4/allow.json: what is NEW with the movement of 25 Dec 2026 and meant, a row a moment, each with what was looked at
import json,os
W=os.path.dirname(os.path.abspath(__file__))+'/'
SK='points of the body inside the solid at x -0.2, z 3.8'; WL='points of the body inside the solid at x -0.9, z 4.0'
IN="Measured on 25 Dec 2026 inside the closed shape of what is drawn: "
R=[
 ('endC','skin','ravi',SK,6.67,6.73,67,"her son comes to his mother's side and goes down by the wheel to take her hand, his front knee past its rim as a man's is who kneels at a chair. "+IN+"5 points 8 mm in at this moment, 58 points 4 cm in as the knee is down, under her sari's fall; looked at full size on a phone (7.0, 7.6 s): nothing of it is seen. He kneels 4 cm further out than he did (85 points then)"),
 ('endD','skin','ravi',SK,5.77,5.83,39,"the same way down to his mother's side as in ending C: his front knee past the rim of her wheel. "+IN+"nobody but his mother in the chair at this moment"),
 ('endC','skin','ravi',SK,23.77,23.87,4,"he stands a hand's breadth clear of the wheel he knelt at, and as he shifts his weight his trouser leg comes within 3 cm of it, not into it"),
 ('endD','skin','ravi',SK,21.97,22.07,4,"he stands a hand's breadth clear of the wheel he knelt at, and as he shifts his weight his trouser leg comes within 3 cm of it, not into it"),
 ('endC','skin','mala',SK,7.5,7.57,10,"her daughter goes past the arm of her mother's chair to kneel at her other side, between the chair and the wall, 42 cm. "+IN+"11 points, 2.4 cm: her sleeve"),
 ('endC','skin','mala',SK,19.87,26.27,27,"stood up again where she knelt, between her mother's chair and the wall, her hip at the arm of the chair. "+IN+"3 to 12 points, 1.4 to 1.9 cm; it was so before (24 points)"),
 ('endC','skin','mala',SK,28.67,38.57,23,"stood where she knelt, between her mother's chair and the wall, her hip at the arm of the chair. "+IN+"6 points, 1.4 cm; it was so before (22 points)"),
 ('endA','skin','mala',SK,17.17,17.37,5,"her daughter stands a hand's breadth from her mother and from the chair, her kurta within 3 cm of its arm, not in it: 2 cm nearer than before, off the end of the altar's shelf she stood in"),
 ('endA','skin','mala',SK,28.57,34.27,3,"her daughter stands a hand's breadth from her mother and from the chair, her kurta within 3 cm of its arm, not in it: 2 cm nearer than before, off the end of the altar's shelf she stood in"),
 ('endB','skin','phoB',SK,6.17,6.23,10,"his teacher's arm comes back to her head from the push, past the handle of her chair he stands behind: one picture"),
 ('endB','skin','mala',WL,13.33,14.03,30,"she opens her hand as she speaks (Meshy's own take), her sleeve within 3 cm of the corner of the wall she stands beside. "+IN+"nothing of her in it at 13.7 s"),
 ('endA','stoop','ravi','degrees of a bent knee, standing',19.77,20.47,53,"he comes to a stand before his mother: his last step is a long one round the corner of the chair, and his weight goes onto the bent leg and up off it in seven tenths of a second. Looked at full size at 19.9 and 20.4 s: he is seen from behind, from the waist up"),
]
rows=[dict(film=f,kind=k,who=w,note=n,t0=a,t1=b,worst=x,why=y) for f,k,w,n,a,b,x,y in R]
open(W+'new/tools/filmcheck/e4c4/allow.json','w',encoding='utf-8').write('[\n'+',\n'.join('    '+json.dumps(r,ensure_ascii=False) for r in rows)+'\n]\n'); print(len(rows),'rows')
