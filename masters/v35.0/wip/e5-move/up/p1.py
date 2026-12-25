# p1.py : e4c2: people1's pairs into the EDITS of masters/v25.0/assemble.py (the people's code is copied from chapter 1), and its own films' mends
import sys, os; W=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,W); from people1 import PAIRS
R=(sys.argv[1] if len(sys.argv)>1 else W+'/t2')+'/masters/v25.0/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
A='assemble.py'; B='parts/b_build4.js'
s=open(R+A,encoding='utf-8').read(); i=s.index('\n]\n', s.index('EDITS = [')); q=lambda t: "r'''"+t+"'''" if "'''" not in t and not t.endswith("'") else repr(t)
F[A]=s[:i]+"\n    # (v35.0) HER PEOPLE'S WEIGHTS AND TURNS GO ON A SPRING, as chapter 1's now do\n"+''.join("    (%s,\n     %s),\n"%(q(a),q(b)) for a,b in PAIRS).rstrip('\n')+s[i:]
rep(B,"""    function womanGoes(t, t0, secs = 0.9, v = 1.15) {
      const P = cast.woman; if (!P || !P.ready) return;
      const A = walkPace(P, W_OUT, t, t0 + secs * 0.7, v);
      if (A[0] <= 0 && A[1] <= 0.02) P.group.rotation.y = Math.PI + angTo(Math.PI, headAt(W_OUT, 0)) * ezk(t, t0, t0 + secs);
    }
""","""    /* (v35.0: she turned 170 degrees in nine tenths of a second, and had the last of it to go when her first step set her straight, in one picture.
       She takes the time a woman takes, and what is left of the turn goes with her first step) */
    function womanGoes(t, t0, secs = 1.4, v = 1.15) {
      const P = cast.woman; if (!P || !P.ready) return;
      const A = walkPace(P, W_OUT, t, t0 + secs * 0.62, v);
      if (t < t0 + secs) P.group.rotation.y = headAt(W_OUT, A[0]) - angTo(Math.PI, headAt(W_OUT, 0)) * (1 - ezk(t, t0, t0 + secs));
    }
""")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('p1 laid')
