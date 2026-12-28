# spark.py <main.js in> <out>: the strip beside an outline gathered from thirty-two places, laid the same for every point of it (a judge, 25 Dec 2026: "there the soft background turns sharp and sandy in a thin strip beside him")
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("bool beyond = f0.r >= f0.g;\n      vec3 pic = col, acc = textureLod(map, uv, L).rgb * own; float wsum = own;\n      for (int i = 0; i < 12; i++) {\n        float fi = float(i), rr = rm * sqrt((fi + 0.5) / 12.0), aa = fi * 2.39996323 + sp;",
"bool beyond = f0.r >= f0.g;\n      /* (in the hair's breadth beside an outline most of the twelve places lie on the sharp thing and count for nothing, and each point laid its own few another way: sand, and a spark where a lit window stood. There it is thirty-two, laid the same for every point) */\n      float ns = lone > 0.0 ? 32.0 : 12.0; sp *= own; vec3 pic = col, acc = textureLod(map, uv, L).rgb * own; float wsum = own;\n      for (int i = 0; i < 32; i++) {\n        if (float(i) >= ns) break; float fi = float(i), rr = rm * sqrt((fi + 0.5) / ns), aa = fi * 2.39996323 + sp;")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('spark laid')
