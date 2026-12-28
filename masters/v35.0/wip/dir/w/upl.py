# upl.py <media id> <file>: the upload address of that id taken from this session's own record (never typed by hand), the file sent there
import sys,re,json,subprocess,glob
i,f=sys.argv[1:3]; url=None
for p in subprocess.run(['grep','-rl',i,'/root/.claude/projects'],capture_output=True,text=True).stdout.split():
    t=open(p,encoding='utf-8',errors='ignore').read()
    for m in re.finditer(r'https://upload\.higgsfield\.ai/[^"\\\s\']*'+re.escape(i)+r'[^"\\\s\']*',t): url=m.group(0); break
    if url: break
if not url: print('no address'); sys.exit(1)
r=subprocess.run(['curl','-sS','-X','PUT','-H','Content-Type: application/octet-stream','-H','If-None-Match: *','--data-binary','@'+f,url,'-w','%{http_code}'],capture_output=True,text=True); print(r.stdout[-200:],r.stderr[-200:]); print(re.sub(r'\?.*','',url).replace('upload.higgsfield.ai','d2ol7oe51mr4n9.cloudfront.net'))
