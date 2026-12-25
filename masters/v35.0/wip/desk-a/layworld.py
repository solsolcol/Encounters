# layworld.py <b_world.js> : the mirror's picture at full sharpness where a head is large in it, laid by its own words on the file as pushed
import sys,json,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); G=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'glass.json')))
for a,b in (("      const K = 0.62;\n",G['block']),("        const w = Math.max(64, Math.round(MIR.sz.x * K)), h = Math.max(64, Math.round(MIR.sz.y * K));\n        if (rt.width !== w || rt.height !== h) rt.setSize(w, h);",G['line'])):
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
open(p+'.t','w',encoding='utf-8').write(s); os.replace(p+'.t',p); print('glass laid')
