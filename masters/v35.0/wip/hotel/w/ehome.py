"""ehome.py <script>: the same edit script that runs on the card's one chapter file, run at home over my parts (all of them as one text, given back each to its own file)"""
import sys,os,glob,subprocess
D='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/tree/masters/v31.0/parts/'; F=sorted(glob.glob(D+'b_world*.js'))+[D+'c_play.js',D+'c_yfilm.js']
M='\n/*@@@@ %d @@@@*/\n'; t=''.join(M%i+open(f,encoding='utf-8').read() for i,f in enumerate(F)); open('/tmp/ehome.js','w',encoding='utf-8').write(t)
r=subprocess.run([sys.executable,'-I',sys.argv[1],'/tmp/ehome.js']); r.returncode and sys.exit(r.returncode)
n=open('/tmp/ehome.js',encoding='utf-8').read()
for i,f in enumerate(F):
    a=n.index(M%i)+len(M%i); b=n.index(M%(i+1)) if i+1<len(F) else len(n); x=n[a:b]
    if x!=open(f,encoding='utf-8').read(): os.remove(f); open(f,'w',encoding='utf-8').write(x); print('changed',os.path.basename(f))
