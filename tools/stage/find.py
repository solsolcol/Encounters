"""find.py <a name for the search> "<words>" ...: FREE REAL MODELS FIRST (Chad, R325): Sketchfab's own search, and of those the ones the open library (Objaverse: allenai, on Hugging Face) holds as a file anyone may fetch; only what any use is allowed of (CC BY, CC0), 1,500 to 700,000 faces, by likes. Written to <OBJA>/<name>.json, where get.py finds each one's credit; thumbs.py <name> lays their thumbnails on one sheet; get.py <first 8 letters> fetches; look.py photographs them"""
import sys,json,gzip,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor as T
import os,subprocess
D=os.environ.get('OBJA','/home/user/obja/'); os.makedirs(D+'glb',exist_ok=True)      # (the library's index, the searches, the files fetched and their credits: a working folder, never the project)
if not os.path.exists(D+'object-paths.json.gz'): subprocess.run(['curl','-sSfL','-m','300','-o',D+'object-paths.json.gz','https://huggingface.co/datasets/allenai/objaverse/resolve/main/object-paths.json.gz'],check=True)
P=json.load(gzip.open(D+'object-paths.json.gz')); OK=('CC Attribution','CC0 Public Domain')
def one(q):
    got={}; url='https://api.sketchfab.com/v3/search?type=models&downloadable=true&count=24&sort_by=-likeCount&q='+urllib.parse.quote(q)
    for page in range(4):
        try: d=json.load(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'model-search/1.0'}),timeout=30))
        except Exception as e: break
        for m in d.get('results',[]):
            if m['uid'] in P and (m.get('license') or {}).get('label') in OK and 1500<=m.get('faceCount',0)<=700000:
                th=sorted(m['thumbnails']['images'],key=lambda i:abs(i['width']-448))[0]['url']; got[m['uid']]=dict(q=q,uid=m['uid'],name=m['name'],faces=m['faceCount'],lic=m['license']['label'],by=m['user']['displayName'],user=m['user']['username'],url=m['viewerUrl'],likes=m['likeCount'],thumb=th)
        url=d.get('next')
        if not url: break
    return q,sorted(got.values(),key=lambda m:-m['likes'])[:7]
R=list(T(6).map(one,sys.argv[2:])); json.dump({q:v for q,v in R},open(D+os.path.basename(sys.argv[1]).replace('.json','')+'.json','w'))
for q,v in R: print('==',q,len(v)); [print('  ',m['uid'][:8],m['name'][:46],m['faces'],m['by'][:18],m['likes']) for m in v[:5]]
