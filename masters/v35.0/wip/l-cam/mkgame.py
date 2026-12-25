# mkgame.py <bundle.js> <a built dist> <out>: my engine as that build would serve it (its own asset map, version and build number)
import sys,re,json,base64,glob
b=open(sys.argv[1],encoding='utf-8').read(); g=open(glob.glob(sys.argv[2]+'/assets/game.*.js')[0],encoding='utf-8').read(); m=None
for q in re.findall(r'eyJ[A-Za-z0-9+/=]{2000,}',g):
    try:
        j=json.loads(base64.b64decode(q))
        if any(str(v).startswith('assets/') for v in j.values()): m=q
    except Exception: pass
assert m,'no asset map'; assert b.count('__ASSET_MAP_B64__')==1
b=b.replace('__ASSET_MAP_B64__',m).replace('__VERSION__','35.0').replace('__BUILD__','lcam'); b=re.sub(r'__[A-Z0-9_]+?_B64__','',b); open(sys.argv[3],'w',encoding='utf-8').write(b); print(len(b),len(g))
