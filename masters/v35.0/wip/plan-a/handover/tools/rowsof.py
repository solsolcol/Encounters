# rowsof.py <rows.json> <who regex> : what a player sees of them, a line a row
import json,sys,re
d=json.load(open(sys.argv[1])); W=re.compile(sys.argv[2]); n=0
for f,v in d['films'].items():
    for r in v['faults']:
        if W.search(r['who']) and (r.get('seen') or 0)>0: n+=1; print(f,r['who'],r['kind'],r['t0'],r['t1'],'x%d'%r['n'],r['worst'],r['note'][:44],'seen',r['seen'],r.get('take'),r['state'])
print(n,'rows')
