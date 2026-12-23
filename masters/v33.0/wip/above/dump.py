import sys,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad')
from hot import put
r=put('above',"JSON.stringify([].concat(...ABOVE55.standing).filter(b=>(b.y||0)<=GY_DRIVE+0.5&&Math.abs(b.x-LOB.x)<215&&Math.abs(b.z-ST.rail)<270).map(b=>[+b.x.toFixed(2),+b.z.toFixed(2),+b.w.toFixed(2),+b.d.toFixed(2),+b.h.toFixed(1),+(b.ry||0).toFixed(3),b.crown||0]))",120)
i=r.index('['); j=r.rindex(']'); d=json.loads(r[i:j+1].replace('\\"','"')); json.dump(d,open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/taken.json','w')); print(len(d),d[:3])
