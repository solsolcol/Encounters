# lipmarks.py : e5c3-lipmarks.json: Zavier's as HIM left it, Desmond's and Lily's the next chapter's own (the same heads), Pim's from meas/pim.json (marks.mjs)
import json
D='masters/v34.0/faces/data/'; H=json.load(open(D+'e5c3-lipmarks.json')); E=json.load(open(D+'e5c4-lipmarks.json')); o={'zavier':H['zavier'],'desmond':E['desmond'],'lily':E['lily']}
d=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/meas/pim.json')); o['pim']={n:[d['move'][i][13][1],d['move'][i][14][1]] for i,n in enumerate(d['names'])}
open(D+'e5c3-lipmarks.json','w').write('{\n'+',\n'.join(json.dumps(w)+': '+json.dumps(o[w],separators=(',',':')) for w in o)+'\n}\n'); print({w:len(o[w]) for w in o})
