import sys
p,c,n=sys.argv[1:4]
def put(f,a,b):
    s=open(f,encoding='utf-8').read(); assert s.count(a)==1,(f,s.count(a),a[:120]); open(f,'w',encoding='utf-8').write(s.replace(a,b))
put(p,"rg_ = outgoingLight.g * uPlRk.x;","rg_ = outgoingLight.g * uPlRk.x * max(1.0, 0.5 * diffuseColor.r / max(diffuseColor.g, 1e-3));")
put(p,"The pavement's own there: 1.9","The pavement's own there: 1.9. (Of a paint twice as red as green, which skin is; lips, redder in the paint, stay as much redder than the skin about them)")
put(c,"lips: [0.98, 1.10, 0.74] } })","lips: [0.98, 1.10, 0.74], red: [2.12, 0.72] } })")
if '0xc4cde4' in open(c,encoding='utf-8').read(): put(c,'0xc4cde4','0xa9b6d2')
import json
d=json.load(open(n)); d['road'].update(dict(read=[0.66,0.50])); d['hill'].update(dict(lit=2.6,low=0.34,round=0.5,read=[0.55,0.85])); d['village'].pop('red',None)
open(n,'w').write('{\n '+',\n '.join('%s: %s'%(json.dumps(k),json.dumps(v)) for k,v in d.items())+'\n}\n'); print('p2 laid')
