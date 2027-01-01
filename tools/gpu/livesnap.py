# livesnap.py <a local build> <out>: the LIVE site laid beside it, only what differs fetched (by the hashed names its own page asks for)
import sys,os,re,subprocess,base64,json,hashlib
from concurrent.futures import ThreadPoolExecutor
L,O=sys.argv[1:3]; U=os.environ.get('SITE','https://masterz-encounters-game.netlify.app/')      # (SITE=https://<deploy>--masterz-encounters-game.netlify.app/ : an older build, from its own address)
def get(p):
    r=subprocess.run(['curl','-sSf','-m','90','--compressed',U+p],capture_output=True); return r.stdout if r.returncode==0 else None
ix=get('index.html') or get(''); assert ix and len(ix)>1000; s=ix.decode('utf-8','replace')
NM=r'assets/[A-Za-z0-9_\-./]+\.[a-z0-9]{2,5}'
def named(t):      # every file a page or a script names, also inside the lists it carries packed
    n=set(re.findall(NM,t))
    for m in re.findall(r'[A-Za-z0-9+/]{300,}={0,2}',t):
        try: n|=set(re.findall(NM,base64.b64decode(m+'='*(-len(m)%4)).decode('utf-8','ignore')))
        except Exception: pass
    return n
names=named(s)
for q in [n for n in names if re.search(r'(game|e\dc\d|ch\d)\.[0-9a-f]+\.js$',n)]: names|=named((get(q) or b'').decode('utf-8','ignore'))      # (the game's own list of its bodies and sounds is in its script)
have={os.path.relpath(os.path.join(d,f),L) for d,_,fs in os.walk(L) for f in fs}; need=sorted(n for n in names if n not in have); print('the live page names',len(names),'files;',len(need),'are not in the local build')
subprocess.run(['cp','-al',L,O],check=True); os.remove(O+'/index.html'); open(O+'/index.html','wb').write(ix); tot=0
def one(n):
    b=get(n); 
    if b is None: return n,None
    os.makedirs(os.path.dirname(O+'/'+n),exist_ok=True); open(O+'/'+n,'wb').write(b); return n,len(b)
with ThreadPoolExecutor(6) as ex:
    for n,k in ex.map(one,need): tot+=k or 0; print('  ',n,k)
print('fetched %.1f MB'%(tot/1e6))
