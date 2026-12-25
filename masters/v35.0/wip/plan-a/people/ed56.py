# ed56.py: somebody who stands though a chapter's walk is still playing (their walk let go of as they slowed) goes on and closes like anybody who stands
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("const walks = kindOf(X.cur || '') === 'walk' || X.how.walk > 0.02, leapt","const rests = X.o.pace !== false && !!X.pc && X.pc.m < 0.25, walk1 = kindOf(X.cur || '') === 'walk', walks = !rests && (walk1 || X.how.walk > 0.02), leapt")
rep("const C = (leapt || put) && X.cur ? clipOf(THREE, X, X.cur) : null,","const once = leapt || put, C = once && X.cur && !walk1 ? clipOf(THREE, X, X.cur) : null,      /* (a walk still playing under somebody who has come to rest is not what they do) */\n        ")
rep("_w1).divideScalar(f)); } } else w.sub(turnFrom(V.p1[i], b.quaternion, _w1).divideScalar(d));","_w1).divideScalar(f)); } } else if (!once) w.sub(turnFrom(V.p1[i], b.quaternion, _w1).divideScalar(d));")
rep("} else if (!C) V.hw.sub(_w1.subVectors(_h0, V.g1).divideScalar(d));","} else if (!once) V.hw.sub(_w1.subVectors(_h0, V.g1).divideScalar(d));")
open(p,'w',encoding='utf-8').write(s); print('ed56')
