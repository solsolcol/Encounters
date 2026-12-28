import os,sys
D=sys.argv[1]+'/'
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
f=D+'rock.mjs'; s=open(f,encoding='utf-8').read()
s=ed(s,"""the slow turning of the
   chest and the arms that swing to it come down to two fifths with it: an arm that swung to a rocking which is no longer there waves by itself. The breath,""","""the slow turning of the
   chest comes down to two fifths with it. THE ARMS ARE THE TAKE'S OWN, to the last bit (Chad's rule of 30 Nov 2026: no arm of a body is turned by code without his word): beside the still hips the hands then go about no further than they do today, and lower; whoever asks for `arms` as well has their slow swing taken down with the chest's, never a hand's. The breath,""")
s=ed(s,"S.arms = X.arm ? X.arm.flatMap(A => [A.col, A.up, A.fore, A.hand])","S.arms = X.arm && X.o.arms ? X.arm.flatMap(A => [A.col, A.up, A.fore])")
open(f+'.new','w',encoding='utf-8').write(s); os.replace(f+'.new',f); print('forty-nine')
