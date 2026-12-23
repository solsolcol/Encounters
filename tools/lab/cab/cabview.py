# cabview.py <out.jpg> <eye in the cab's frame x,y,z> <look x,y,z> <fov> [film second]: one picture of the cab's inside from a place given in the cab's own frame
import sys,json,re,subprocess
S=__import__('os').environ['LABHOME'].rstrip('/')+'/'
out,eye,look,fov=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4]; t=sys.argv[5] if len(sys.argv)>5 else '30.0'
js="(()=>{ const P=cast.driver; if(P) P.eb=null; const w=(p)=>{ const q=WORLD.cabWorld(p); return [q.x,q.y,q.z].map(v=>+v.toFixed(4)).join(','); }; return { e:w([%s]), l:w([%s]) }; })()"%(eye,look)
r=subprocess.run(['python3',S+'q.py','n',js],capture_output=True,text=True,cwd=S).stdout
m=re.search(r'"(.*)"\s*$',r,flags=re.S); d=json.loads(json.loads('"'+m.group(1)+'"'))
p=subprocess.run(['python3','/home/user/Encounters/tools/lab/view.py','n',t,d['e'],d['l'],fov,out],capture_output=True,text=True,cwd=S,env=dict(__import__('os').environ,LABHOME=S)); print(out.split('/')[-1], p.stdout.strip()[-80:], p.stderr.strip()[-200:])
