import json,sys
J=json.load(open(sys.argv[1])); n,F=sys.argv[2],sys.argv[3]; a,b,s=float(sys.argv[4]),float(sys.argv[5]),int(sys.argv[6]); D=57.2958
A=[q['lib']['who'][n]['arms'] for q in J['films'][F]['R'] if q['lib']['who'].get(n) and q['lib']['who'][n].get('arms')][-1]
for r in A: print('ribs %.3f thigh %.3f shoulder %.3f elbow r %.3f hand r %.3f outT %.0f'%tuple(r[13:18]+[r[6]*D]))
for q in J['films'][F]['R']:
    if not a<=q['t']<=b or round(q['t']*30)%s: continue
    w=q['lib']['who'].get(n)
    if not w or not w.get('arms') or not w['arms'][0]: continue
    print('%.2f %-10s'%(q['t'],w['cur'][:10]),' | '.join('out %3.0f>%3.0f fwd %3.0f bend %3.0f palm %3.0f k %.2f t1 %4.0f t2 %4.0f hand %.3f'%(r[0]*D,r[9]*D,r[1]*D,r[2]*D,r[4]*D,r[5],r[11]*D,r[12]*D,r[10]) for r in w['arms']))
