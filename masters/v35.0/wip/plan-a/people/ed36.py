import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('arms.mjs')
s=ed(s,"(what is laid is let in and let go in a third of a second,","(what is laid is let in in a third of a second and let go in a fifth,")
s=ed(s,"lead(s[10], s[11], k, 9, d);","lead(s[10], s[11], k, k < s[10] ? 15 : 9, d);")
# an arm on its way up is not held down: what brings it in goes as it goes out
s=ed(s,"const a1 = out + go(6, o1 - out, quick),","const a1 = out + go(6, (o1 - out) * (X.how.walk > 0.5 ? 1 : 1 - smo(c01((out - 0.35) / 0.25))), quick),")
save('arms.mjs',s); print('thirtysix')
