"""soft.py <key> <shots.js> <out folder> [cols] : pictures of a film's people from anywhere, drawn in plain Node (q/soft.js); shots.js says `const SHOTS = [...]`. One strip a shot: <out>/<name>.jpg.  BUILD=<a build> CHFILE=<chapter> TREE=<where the tools are>"""
import sys,os,subprocess,json,base64,time
from PIL import Image, ImageDraw
K,SH,OUT=sys.argv[1:4]; COLS=int(sys.argv[4]) if len(sys.argv)>4 else 4; S='/tmp/claude-0/s/917798009212/scratchpad/ag/move/'; os.makedirs(OUT,exist_ok=True); q='/tmp/soft-%d.js'%os.getpid(); open(q,'w').write(open(SH).read()+'\n'+open(S+'q/soft.js').read())
env=dict(os.environ,CH=K,ENC_DIST=os.environ.get('BUILD','/home/user/e55-s262a')); t0=time.time(); of=q+'.out'; r=subprocess.run(['node','tools/filmcheck/ask.mjs',q],cwd=os.environ.get('TREE',S+'t2'),env=env,stdout=open(of,'w'),stderr=subprocess.PIPE,text=True); r.stdout=open(of).read(); os.remove(of); o=[l for l in r.stdout.split('\n') if l.startswith('{"shots"')]
if not o: print(r.stdout[-1500:],r.stderr[-800:]); sys.exit(1)
d=json.loads(o[0]); i=0
src=open(SH).read()
for s in d['shots']:
    n,w,h=s['n'],s['w'],s['h']; c=min(COLS,n); rows=-(-n//c); im=Image.new('RGB',(c*(w+4)-4,rows*(h+4)-4),(255,255,255))
    for k in range(n): im.paste(Image.frombytes('RGB',(w,h),base64.b64decode(d['pics'][i])),((k%c)*(w+4),(k//c)*(h+4))); i+=1
    im.save(f"{OUT}/{s['name']}.jpg",quality=90)
print(f"{len(d['pics'])} pictures in {time.time()-t0:.1f} s -> {OUT}", [s['name'] for s in d['shots']])
