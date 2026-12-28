"""two54.py <their parts> <out>: the two lines of mine in files that others hold: the slipper among the chapter's files (a_head.js), the second of his fall in the sounds (y_endings.js)"""
import sys,re
d,o=sys.argv[1:3]
a=open(d+'/a_head.js',encoding='utf-8').read()
if "'slipper'," not in a:
    k="\n    assets: [\n"; assert a.count(k)==1; a=a.replace(k,k+"      'slipper',      // (episode 3's flip-flop, Chad's own model: the one Uncle Benny loses in ending D: c_yfilm.js SLIP54)\n")
k='    reuse: {\n'
if 'slipper: "the rubber slipper' not in a: assert a.count(k)==1; a=a.replace(k,k+'      slipper: "the rubber slipper that comes off Uncle Benny\'s foot as he falls (ending D): Chad\'s own flip-flops, met by the dozen at the temples\' doors of episode 3 (chapters 1, 2 and 5), here one, in his dark blue; a thing, not a place or a person, and the one real model of a slipper the game has",\n')
open(o+'/a_head.js','w',encoding='utf-8').write(a)
y=open(d+'/y_endings.js',encoding='utf-8').read(); k="api.sfx(T.js54D2 - 0.9, 'u54pocland', 0.7);"
if y.count(k)==1: y=y.replace(k,"api.sfx(T.js54D2 - 2.25, 'u54pocland', 0.7);")
elif "T.js54D2 - 2.25" not in y: sys.exit('two54: the fall has no sound where it had')
open(o+'/y_endings.js','w',encoding='utf-8').write(y); print('two54 laid')
