# ed59.py: a foot still in the air is not taken for one that stands (its heel up, its ball a hand's breadth off the floor), and the way a foot is to be set down comes round as a body does, never in one picture
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("f.down = m.ty - fl < low.t + (how.walk > 0.3 ? 0.012 : 0.03);","f.down = m.ty - fl < low.t + (how.walk > 0.3 ? 0.012 : 0.03) && (FIRST || m.ay - fl < low.a + 0.035);")
rep("F.hip = F.side = F.turn = F.tall = 0;","F.hip = F.side = F.turn = F.tv = F.tall = 0;")
rep("F.turn = (F.turn || 0) + (w - (F.turn || 0)) * (1 - Math.exp(-d / 0.07));","if (FIRST) F.turn = (F.turn || 0) + (w - (F.turn || 0)) * (1 - Math.exp(-d / 0.07)); else { lead(F.turn || 0, F.tv || 0, w, 16, d); F.turn = O[0]; F.tv = O[1]; }")
rep("if (Math.abs(F.turn) < 1e-3) F.turn = 0; }","if (Math.abs(F.turn) < 1e-3 && (FIRST || Math.abs(F.tv) < 1e-2)) F.turn = 0; }")
open(p,'w',encoding='utf-8').write(s); print('ed59')
