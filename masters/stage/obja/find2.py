"""find2.py <out> "<words>" ...: as find.py, only what any use is allowed of (CC BY, CC0), 2,000 to 700,000 faces, by likes; a line each, and a thumbnail address"""
import sys,json,gzip,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor as T
P=json.load(gzip.open('/home/user/obja/object-paths.json.gz')); OK=('CC Attribution','CC0 Public Domain')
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
R=list(T(6).map(one,sys.argv[2:])); json.dump({q:v for q,v in R},open(sys.argv[1],'w'))
for q,v in R: print('==',q,len(v)); [print('  ',m['uid'][:8],m['name'][:46],m['faces'],m['by'][:18],m['likes']) for m in v[:5]]
