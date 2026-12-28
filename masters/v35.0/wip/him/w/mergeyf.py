# mergeyf.py: c_yfilm.js, the director's over the movement's, where git leaves two places: read from the index's three stages, written back into it
import subprocess,re,os
W='/tmp/claude-0/s/917798009212/scratchpad/ag/him/w/mg/'; f='masters/v32.0/parts/c_yfilm.js'; g=lambda *a,**k: subprocess.run(['git',*a],capture_output=True,**k).stdout
u=g('ls-files','-u',f).decode().split('\n')
if len(u)<3: raise SystemExit(0)
for l in u:
    if l.strip(): m,b,s=l.split('\t')[0].split(' '); open(W+{'1':'base','2':'ours','3':'theirs'}[s]+'.js','wb').write(g('cat-file','blob',b))
s=g('merge-file','-p',W+'ours.js',W+'base.js',W+'theirs.js').decode(); H=list(re.finditer(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',s,re.S)); out='';p=0
for h in H:
    t=h.group(2); 
    if 'journey(n, { at: [q.x, q.z]' in t and t.rstrip('\n').endswith('}] }); })'): t=t.rstrip('\n')+", 0.7, cut, 'the fence, going');\n"
    out+=s[p:h.start()]+t; p=h.end()
out+=s[p:]; open(W+'c_yfilm.js','w').write(out); b=g('hash-object','-w',W+'c_yfilm.js').decode().strip(); subprocess.run(['git','update-index','--force-remove',f]); subprocess.run(['git','update-index','--add','--cacheinfo','100644,'+b+','+f],check=True); print('c_yfilm.js joined at',len(H),'places')
