# the lab's chapter with only the street's own models asked for: a test window at a third of the memory (nothing else of the chapter is changed)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); a="\n  function build(ctx) {\n"; assert s.count(a)==1,s.count(a)
s=s.replace(a,"\n  DATA.assets = DATA.assets.filter(k => /^(p55st[a-g]|e4dev[a-g][mf]|e4moto|e4sedanfar|e4suvfar|w55(foodcart|grill|fruit|mstand|tuk|bus|wires|trash|neon|shopsigns|shopfronts|shrine|taxi|plate|plant)|w54rainfar|w52busstop)$/.test(k));"+a)
open(p,'w',encoding='utf-8').write(s); print('light')
