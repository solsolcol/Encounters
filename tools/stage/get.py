"""get.py <uid or its first 8 letters> ...: the file of a free model, from the open library, and its credit into credits.json (title, maker, address, licence as Sketchfab states it today)"""
import sys,json,gzip,os,subprocess,urllib.request
from concurrent.futures import ThreadPoolExecutor as T
import os,subprocess
D=os.environ.get('OBJA','/home/user/obja/'); os.makedirs(D+'glb',exist_ok=True)      # (the library's index, the searches, the files fetched and their credits: a working folder, never the project)
if not os.path.exists(D+'object-paths.json.gz'): subprocess.run(['curl','-sSfL','-m','300','-o',D+'object-paths.json.gz','https://huggingface.co/datasets/allenai/objaverse/resolve/main/object-paths.json.gz'],check=True)
P=json.load(gzip.open(D+'object-paths.json.gz')); C=D+'credits.json'; K=json.load(open(C)) if os.path.exists(C) else {}
import glob
F={}
for g in sorted(glob.glob(D+'*.json')):
    d=json.load(open(g))
    if g.endswith('credits.json') or not isinstance(d,dict): continue
    for v in d.values():
        for m in (v if isinstance(v,list) else []): F.setdefault(m['uid'],m)
def one(p):
    u=[p] if p in P else [k for k in P if k.startswith(p)]
    if len(u)!=1: return p,'found %d'%len(u)
    u=u[0]; f=D+'glb/%s.glb'%u[:8]
    if not os.path.exists(f):
        r=subprocess.run(['curl','-sSf','-m','300','-L','https://huggingface.co/datasets/allenai/objaverse/resolve/main/'+P[u],'-o',f+'.part'],capture_output=True,text=True)
        if r.returncode: return p,'NO '+r.stderr[:80]
        os.rename(f+'.part',f)
    m=F.get(u)
    if not m: return p,'fetched, %.1f MB; ITS CREDIT IS NOT KNOWN: search it with find.py first'%(os.path.getsize(f)/1e6)
    K[u[:8]]=dict(uid=u,title=m['name'],by=m['by'],who='https://sketchfab.com/'+m['user'],url=m['url'],licence=m['lic'],faces=m['faces']); return p,'%s %.1f MB %s'%(m['name'][:40],os.path.getsize(f)/1e6,m['lic'])
for p,r in T(8).map(one,sys.argv[1:]): print(p,r)
json.dump(K,open(C,'w'),indent=1,ensure_ascii=False)
