import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("export function compare(a, b, part = false) {","""/* (a picture unpacked by another road shows its true size to the page's stand-in, or none, 4x4: where the two files have come by different roads the sizes are left out of both) */
const unknown = (f) => /pic 4x4/.test(JSON.stringify([f.ids, f.base])), sizeless = (f) => JSON.parse(JSON.stringify(f).replace(/pic \\d+x\\d+/g, 'pic'));
export function compare(a, b, part = false) { if (unknown(a) !== unknown(b)) { a = sizeless(a); b = sizeless(b); }""")
open(p,'w',encoding='utf-8').write(s); print('ok')
