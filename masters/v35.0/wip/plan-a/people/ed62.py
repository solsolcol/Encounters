# ed62.py: `least`: how small in the picture somebody may be and still be laid (a stranger saw the sergeant come round in one picture fourteen metres off: his head an eighty-seventh of a phone's height, just under the library's own limit)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("near = far > (X.k > 0 ? LEAST : LEAST * 1.2) && far >= least","few = X.o.least || LEAST, near = far > (X.k > 0 ? few : few * 1.2) && far >= least")
rep("     in, not         the films it is for","     least [0.011]   how small in the picture they may be and still be laid: their head's share of its height (0.011: fourteen metres off, a phone held upright; for one man alone on a wide ground less)\n     in, not         the films it is for")
open(p,'w',encoding='utf-8').write(s); print('ed62')
