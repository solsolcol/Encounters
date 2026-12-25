import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("const b = await go(key, K ? K.alone || [] : [], 'b'); if (typeof b === 'string') { told_(b); continue; } let a = K; if (!a) { a = await go(key, [], 'a', OTHER); if (typeof a === 'string') { told_(a); continue; } }","const [b, a] = await Promise.all([go(key, K ? K.alone || [] : [], 'b'), K || go(key, [], 'a', OTHER)]); if (typeof b === 'string' || typeof a === 'string') { told_(typeof b === 'string' ? b : 'of the other build: ' + a); continue; }")
open(p,'w',encoding='utf-8').write(s); print('ok')
