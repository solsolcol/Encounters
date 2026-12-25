# ed58.py: what holds the feet and stills the sway of somebody who stands is let go of in a third of a second, however quickly a take with steps of its own is put on them (a foot went a hand's length in one picture)
import sys
d=sys.argv[1]
def ed(f,pairs):
    s=open(d+'/'+f,encoding='utf-8').read()
    for a,b in pairs: assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(d+'/'+f,'w',encoding='utf-8').write(s)
ed('feet.mjs',[("how = X.how, stands = how.stand + how.walk, run","how = X.how, stand0 = how.stand + how.walk, stands = F.sv = FIRST || cut || !(d > 0) || F.sv == null ? stand0 : F.sv + Math.max(-d / 0.85, Math.min(d / 0.3, stand0 - F.sv)), run")])
ed('rock.mjs',[("const K = smo(c01((X.how.stand - 0.05) / 0.95)) * smo(S.q);","S.hs = cut || S.hs == null ? X.how.stand : S.hs + Math.max(-d / 0.3, Math.min(d / 0.3, X.how.stand - S.hs)); const K = smo(c01((S.hs - 0.05) / 0.95)) * smo(S.q);"),
 ("if (!(ww > 0.01) || kindOf(n) !== 'stand') continue;","if (!(ww > 0.01) || kindOf(n) !== 'stand' || (X.steps && X.steps(n))) continue;")])
print('ed58')
