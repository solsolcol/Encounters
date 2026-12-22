# prints NEW=... : every key of the finale's tables whose file exists here and is not in the snapshot's asset list
import json,re,os,base64,sys,glob
D=sys.argv[1]; R='/home/user/Encounters/'; m={}
for f in glob.glob(D+'/assets/game.*.js'):
    t=open(f,encoding='utf-8').read(); q=re.search(r'JSON\.parse\(atob\((["\'`])([A-Za-z0-9+/=]{200,})\1\)\)',t)
    if q: m=json.loads(base64.b64decode(q.group(2)))
o=[]
for p in ('props','people'):
    for k in json.load(open(R+'masters/v33.0/'+p+'/keys.json')):
        f='assets/'+k['file']
        if k['key'] not in m and os.path.exists(R+f): o.append(k['key']+'='+f)
print(';'.join(o))
