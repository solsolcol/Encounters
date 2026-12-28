import sys
R=sys.argv[1].rstrip('/')+'/'
p=R+'masters/v32.0/parts/c_zzahim.js'; s=open(p,encoding='utf-8').read()
a="[T.later + 2.7, { cut: false, go: [[T.later + 3.0, HX + 0.4, 1.7], [T.later + 4.95, HX - 1.0, -0.7]] }]"; b="[T.later + 2.3, { cut: false, go: [[T.later + 2.6, HX + 0.4, 1.7], [T.later + 4.6, HX - 0.75, -0.55]] }]"
assert s.count(a)==1; open(p,'w',encoding='utf-8').write(s.replace(a,b)); print('ok')
