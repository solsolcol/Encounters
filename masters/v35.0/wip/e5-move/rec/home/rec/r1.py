# r1.py : e4c1: people1's pairs in its own part (masters/up/e4c1/parts/cast.js)
import sys, os; W=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,W); from people1 import PAIRS
p='/root/e5n/tree/masters/up/e4c1/parts/cast.js'; s=open(p,encoding='utf-8').read()
for a,b in PAIRS: assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('r1 laid')
