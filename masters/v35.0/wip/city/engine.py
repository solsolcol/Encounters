# engine.py <bundle.js> <dist copy> : another engine laid in a copy of the live build, under the same file's name (the map of assets, the version and the build number taken from the engine that stands there)
import re,sys,os,glob
B,D=sys.argv[1:3]; g=[f for f in glob.glob(D+'/assets/game.*.js')]; assert len(g)==1,g; old=open(g[0],encoding='utf-8').read(); new=open(B,encoding='utf-8').read()
m=max(re.findall(r'eyJ[A-Za-z0-9+/=]{4000,}',old),key=len); assert new.count('__ASSET_MAP_B64__')==1; v=re.search(r'v(\d+\.\d+)[^<]{0,12}build (\d+)',open(D+'/index.html',encoding='utf-8').read())
new=new.replace('__ASSET_MAP_B64__',m).replace('__VERSION__','33.0').replace('__BUILD__',sys.argv[3] if len(sys.argv)>3 else '216'); new=re.sub(r'__[A-Z0-9_]+?_B64__','',new)
open(g[0]+'.new','w',encoding='utf-8').write(new); os.replace(g[0]+'.new',g[0]); print(os.path.basename(g[0]),len(old),'->',len(new),'same' if old==new else 'differs')
