import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("Array.from({ length: N }, (_, i) => +(d * (0.06 + 0.88 * i / Math.max(1, N - 1))).toFixed(2))","Array.from({ length: N }, (_, i) => +(d * (N < 2 ? 0.5 : 0.06 + 0.88 * i / (N - 1))).toFixed(2))")
rep("N moments spread over the film, or","N moments spread over the film (N=1: its middle), or")
open(p,'w',encoding='utf-8').write(s); print('ok')
