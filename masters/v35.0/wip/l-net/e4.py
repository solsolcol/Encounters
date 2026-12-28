import sys
D=sys.argv[1]
p=D+'step.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("const out = { key, files:","const out = { key, build: (document.body.textContent.match(/build (\\d+)/) || [])[1] || '', files:")
open(p,'w',encoding='utf-8').write(s)
p=D+'net.mjs'; s=open(p,encoding='utf-8').read()
rep("untouched = (K) => K.files && K.assets && K.files.every(q => { const [f, h] = q.split(' '); return shaOf(f) === h; }) && K.assets.every(f => have.has(f) || !/\\.[0-9a-f]{10}\\./.test(f));","untouched = (K) => [K, ...(K.parts || [])].every(Q => Q.files && Q.assets && Q.files.every(q => { const [f, h] = q.split(' '); return shaOf(f) === h; }) && Q.assets.every(f => have.has(f) || !/\\.[0-9a-f]{10}\\./.test(f)));")
rep(" K.build = (html.match(/build (\\d+)/) || [])[1] || '';","")
rep("`${key}: ${count(K)} segments, ${Math.round(minutes(K))} minutes of it, kept in","`${key}: build ${K.build}, ${count(K)} segments, ${Math.round(minutes(K))} minutes of it, kept in")
open(p,'w',encoding='utf-8').write(s); print('ok')
