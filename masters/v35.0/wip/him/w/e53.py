import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("jawOpen: 0.30, mouthStretch: 0.30, mouthLowerDown: 0.18, nostrilWide: 0.70, ...m })", "jawOpen: 0.42, mouthStretch: 0.38, mouthLowerDown: 0.18, nostrilWide: 0.70, ...m })"),
 ("fear: (t, secs = 0.6, k = 1, m = {}) => [{ t, to: t + secs, a: 0.11, b: 0.16, wide: 1.1 * k,", "fear: (t, secs = 0.6, k = 1, { wide = 1.1, ...m } = {}) => [{ t, to: t + secs, a: 0.11, b: 0.16, wide: wide * k,"),
 ("browDown: 0.42, browInnerUp: 0.30, eyeSquint: 0.22, mouthPress: 0.22, nostrilWide: 0.30, ...m })", "browDown: 0.40, browInnerUp: 0.45, eyeSquint: 0.36, cheekSquint: 0.22, mouthStretch: 0.14, jawOpen: 0.07, nostrilWide: 0.35, ...m })"),
 ("`hurt`: what stays in his face after a blow, held: the brows together, the lids drawn, the lips shut on it */", "`hurt`: what stays in his face after a blow, held: the brows drawn up in the middle and together, the lids tight, the breath through the teeth */"),
 ("const awakeIn = (n, T) => [...((K.awake && K.awake[n] && K.awake[n](T)) || []),", "const awakeIn = (n, T) => [...((K.awake && K.awake[n] && K.awake[n](T)) || []), ...keepsOf(n, T).filter(q => q.wide).map(q => [q.t - 0.25, q.to + 0.35]) /* (nobody blinks at what he is afraid of) */,"),
])
