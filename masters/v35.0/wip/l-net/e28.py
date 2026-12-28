import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("if (i % 8 === 0) frame(i % 200 === 0 ? 1000 / 60 : 0); } };","if (i % 8 === 0) { const h = held0; held0 = true; frame(i % 200 === 0 ? 1000 / 60 : 0); held0 = h; } } };")
open(p,'w',encoding='utf-8').write(s); print('ok')
