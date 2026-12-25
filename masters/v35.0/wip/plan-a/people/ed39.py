import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
# a take with steps of its own, whatever it is called, is the chapter's walking: nothing is walked over it
s=ed(s,"if (!n || ww < 0.04) { n = S.n && S.m > 0.01 ? S.n :","if (!n || ww < 0.04) { const own = X.cur && v > 0.25 && (X.w[X.cur] || 0) > 0.5 ? gaitOf(THREE, X, X.cur) : null; n = own && own.pace > 0.3 && own.steps > 1 ? null : S.n && S.m > 0.01 ? S.n :")
if 'turns [170]' in s:
    s=ed(s,"     turns [170]     degrees a second a body comes round at the most; what is left of a faster turn is made as the walk begins\n","     turns [165]     degrees a second a body comes round at the most, gathered and spent as people do; what is left of a faster turn is made as the walk begins\n")
    a=s.index("     pace  [true]    a walk's take goes round"); b=s.index("     lead  [true]",a)
    s=s[:a]+"""     pace  [true]    the chapter's own walk, on the chapter's own clock, its steps as long as they are today and as many a second; let in and let go by the body's own speed as it sets off and stops. A turn on the spot is made on the walk's own legs: half of the walk, two steps a second, the foot the turn opens first (never a man swung round on his standing take). Where a
                     chapter crosses the ground slower than its steps do the steps come as much slower, up to a fifth; where it crosses it faster they are longer, up to a third, and only past that quicker. A chapter whose ways are eased already says `pace: false`
"""+s[b:]
    s=ed(s,"     open  [none]    { back, up }:","     arms  [none]    true, or { palm, elbow, gap, swing }: an arm that hangs, hangs: in at the ribs, the palm at the thigh, by the shoulder and the elbow alone; let go by degrees as it lifts (arms.mjs). For a body whose file is somebody else's; ours are mended in their takes\n     open  [none]    { back, up }:")
save('index.mjs',s); print('thirtynine')
