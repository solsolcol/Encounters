# words3.py <tree root> : the third piece's words in index.mjs's head (comments alone)
import os,sys
f=sys.argv[1]+'/src/people/index.mjs'; s=open(f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:100],s.count(a)); s=s.replace(a,b)
ed("a walk's take goes round as fast as the ground asks of it, by the pace read off the body itself (gait.mjs)\n","a walk's take goes round as fast as the ground asks of it, by the pace read off the body itself (gait.mjs), its arms swinging as far as its steps are long. A chapter whose walks already turn by the ground they cover keeps its own clock\n")
ed("src/faces/stand.mjs (H-BODY's), asked for by giving a `seed`\n","src/faces/stand.mjs (H-BODY's), asked for by giving a `seed`; on the three largest in the picture (`breathe`), one of them worked out a picture and the others carried on\n")
ed("   SOMEBODY FAR OFF (a head","   WHERE A CHAPTER'S OWN WAYS ARE EASED ALREADY (its walks on their own clock, its starts, stops and turns gathered, its takes gone into) say so: `pace: false, soft: false, ease: false`: the feet, the head and the breath are what is left to lay (e5c4's nine).\n   SOMEBODY OUT OF THE PICTURE is let be, and SOMEBODY FAR OFF (a head")
ed("gets nothing and costs nothing, let go of in a third of a second as they go.","gets nothing and costs next to nothing, let go of in a third of a second as they go and gone back to so as they come.")
open(f+'.new','w',encoding='utf-8').write(s); os.replace(f+'.new',f); print('words in')
