# notes.py <the faces' folder> : her two lines at his door without the joke
import sys
F=sys.argv[1]; p=F+'/notes/e5c5.txt'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
one('''# ch55k1 | Cheryl | half laughing; she wants it to be a joke
Feels: amused, a little; puzzled, a little.
Then, from "were": puzzled, clearly.
Looks: at him; at the corridor from "knocking"; at him from "door".
On "pranking": half a smile.
On "me": one brow goes up.
On "were": the smile goes.
On "knocking": bows her brows.
On "door": lifts her brows.
''','''# ch55k1 | Cheryl | she hopes it was only him: frightened, and holding it (25 Dec 2026: "half laughing" till then, and two judges who knew nothing of it: "nobody who has just heard banging stands at a door like that")
Feels: frightened, a little; uneasy, clearly.
Then, from "were": uneasy, clearly; puzzled, a little.
Looks: at him.
On "pranking": bows her brows, a little.
On "knocking": bows her brows.
On "door": eyes widen, a little.
''')
one('''# ch55k2 | Cheryl | the joke runs out while she is still saying it
Feels: amused, a little; puzzled, a little.
''','''# ch55k2 | Cheryl | she works it out aloud, and does not like where it goes
Feels: puzzled, clearly; uneasy, a little.
''')
one('''On "unpacking": lifts her brows.
On "so": the smile goes.
On "if": bows her brows.
''','''On "unpacking": lifts her brows.
On "if": bows her brows.
''')
open(p,'w',encoding='utf-8').write(s)
p=F+'/act/act3.py'; s=open(p,encoding='utf-8').read()
one("() if ff&{'possessed','terrified'} else BP.looks(tk,m['dur'])","() if ff&{'possessed','terrified'} or k in HELD else BP.looks(tk,m['dur'])")
one("EASE={'ch55m2':.55}      # (","HELD={'ch55k1'}      # (the first one sees of her that night: her eyes are on him, and stay)\nEASE={'ch55m2':.55,'ch55k1':.5}      # (she stands at his door and holds herself; and ")
open(p,'w',encoding='utf-8').write(s)
