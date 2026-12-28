import os
P=os.path.dirname(os.path.abspath(__file__))+'/txt/'
def ed(f,pairs):
    s=open(P+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(P+f,'w',encoding='utf-8').write(s)
ed('00-head.md',[('the levels of a body by its distance (every chapter from e4c3 on; in films from e4c5 on)','the levels of a body by its distance (every chapter from e4c3 on, in films too but for e4c4\'s: 0.6)')])
ed('e4c5.md',[('372,000 to 731,000 triangles in the fight and the hunt after its lightening (tracker line 447), 1.35 million with the whole cast in the court before it (line 346)','372,000 to 731,000 triangles in the hunt, 804,000 in the fight with 125 draws, against his aim of 900,000 (tracker line 447)')])
print('ok')
