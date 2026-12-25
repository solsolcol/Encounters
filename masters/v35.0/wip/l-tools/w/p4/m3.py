import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a="""m = h and re.match(r'(parts|pinned|script|sound/breath)/', f[len(h):])
"""
assert s.count(a)==1
s=s.replace(a,"""m = h and re.match(r'(parts|pinned|script)/|(sound/breath)/MADE\\.json$', f[len(h):])
""")
b="        elif m: need.add(h + m[1])\n"
assert s.count(b)==1
s=s.replace(b,"        elif m: need.add(h + (m[1] or m[2]))\n")
open(p,'w',encoding='utf-8').write(s); print('mended')
