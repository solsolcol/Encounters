# a parcel that carries a model's file too: python3 -I partb.py <name> <what...> (as part.sh; the binary files a patch names are real copies, every other asset a link)
import subprocess,sys,os,re,shutil
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad'; D=S+'/ag/desk-b'; R='/home/user/Encounters'; os.chdir(D)
name,what=sys.argv[1],sys.argv[2:]; run=lambda *a,**k: subprocess.run(a,capture_output=True,text=True,**k)
def need(r,say):
    if r.returncode: print(say,(r.stdout+r.stderr)[-900:]); sys.exit(1)
bins=sorted({w[4:] for w in what if w.startswith('bin:')}|{m for w in what if not w.startswith(('py:','bin:','old:')) for m in re.findall(r'^diff --git a/(assets/\S+) b/',open(w.lstrip('+'),encoding='utf-8',errors='replace').read(),re.M)})
for h in ('h0','h1'): shutil.rmtree(h,ignore_errors=True)
need(run('bash','tree.sh','h0'),'tree'); os.remove('h0/assets'); os.makedirs('h0/assets')
for b in bins:
    if os.path.exists(R+'/'+b): os.makedirs(os.path.dirname('h0/'+b),exist_ok=True); shutil.copy(R+'/'+b,'h0/'+b)
for w in what:      # (old:<path>, a kept file of the project that the tree leaves out and this parcel changes: as it is committed)
    if w.startswith('old:'): f='h0/'+w[4:]; os.makedirs(os.path.dirname(f),exist_ok=True); r=subprocess.run(['git','-C',R,'show','HEAD:'+w[4:]],capture_output=True); assert r.returncode==0,w; open(f,'wb').write(r.stdout); m=run('git','-C',R,'ls-files','-s',w[4:]).stdout[:6]; os.chmod(f,0o755 if m=='100755' else 0o644)
def lay(h,w):
    need(run('git','init','-q','.',cwd=h),'init'); r=run('git','apply','--whitespace=nowarn',w,cwd=h); shutil.rmtree(h+'/.git'); need(r,'DOES NOT LAY: '+w)
for w in what:
    if w.startswith('+'): lay('h0',w[1:])
shutil.copytree('h0','h1',symlinks=True)
for w in what:
    if w.startswith(('+','bin:','old:')): continue
    if w.startswith('py:'): r=run('python3','-I',w[3:],D+'/h1/'); print(r.stdout.strip()); need(r,w)
    else: lay('h1',w)
links=[]
for d,_,fs in os.walk(R+'/assets'):
    q='h1/assets'+d[len(R+'/assets'):]; os.makedirs(q,exist_ok=True)
    for f in fs:
        if not os.path.lexists(q+'/'+f): os.symlink(d+'/'+f,q+'/'+f); links.append(q+'/'+f)
# (the committed models, never what lies uncommitted on the main desk's table this minute)
dirty=[l for l in run('git','-C',R,'diff','--name-only','HEAD','--','assets').stdout.split('\n') if l]
for f in dirty:
    if f in bins: continue
    b=subprocess.run(['git','-C',R,'show','HEAD:'+f],capture_output=True)
    if os.path.lexists('h1/'+f): os.remove('h1/'+f)
    if b.returncode==0: open('h1/'+f,'wb').write(b.stdout); links.append('h1/'+f)
if dirty: print('taken as committed:',' '.join(dirty))
os.symlink(R+'/node_modules','h1/node_modules'); r=run('python3','-I','masters/v33.0/assemble.py',cwd='h1'); print('\n'.join(l for l in (r.stdout+r.stderr).split('\n') if 'sha1' in l or 'assemble:' in l or 'table' in l or 'cut' in l)[-900:]); need(r,'NOT PUT TOGETHER')
# (every other chapter whose parts were touched, put together again)
import json,glob
for c in sorted(glob.glob('h1/masters/**/chapter.json',recursive=True)):
    J=json.load(open(c)); d=os.path.dirname(c); 
    if 'key' not in J: continue      # (another chapter.json, of a helper's kept work)
    if J['key']=='e5c5' or (J.get('ahead') and not os.environ.get('HELD')): continue
    if subprocess.run(['diff','-rq',d,'h0'+d[2:]],capture_output=True).returncode:
        # (a held chapter reads the project's own history, which it only reads: its file is written in h1)
        r=run('python3','-I','tools/assemble.py','--chapter',J['key'],cwd='h1',env={**os.environ,'GIT_DIR':R+'/.git','GIT_WORK_TREE':os.path.abspath('h1')}) if J.get('ahead') else run('python3','-I','tools/assemble.py','--chapter',J['key'],'--over',cwd='h1'); print((r.stdout+r.stderr).strip()[-260:]); need(r,'NOT PUT TOGETHER: '+J['key'])
os.remove('h1/node_modules'); [os.remove(l) for l in links]
for h in ('h0','h1'):
    for d,ds,fs in os.walk(h,topdown=False):
        if d!=h and not os.listdir(d): os.rmdir(d)
open(D+'/t/attr','w').write('faces-*.json -diff\n'); r=subprocess.run(['git','-c','core.attributesFile='+D+'/t/attr','diff','--no-index','--no-color','--binary','--src-prefix=a/','--dst-prefix=b/','h0','h1'],capture_output=True).stdout
r=re.sub(rb'^(diff --git a/)\S*?(?:h0|h1)/(\S+) b/\S*?(?:h0|h1)/(\S+)',rb'\1\2 b/\3',r,flags=re.M); r=re.sub(rb'^(---|\+\+\+) (a|b)/(?:h0|h1)/',rb'\1 \2/',r,flags=re.M)
open('out/'+name+'.diff.new','wb').write(r); os.replace('out/'+name+'.diff.new',D+'/hold-'+name+'.diff'); shutil.rmtree('h0'); shutil.rmtree('h1')
F=re.findall(rb'^diff --git a/(\S+)',r,re.M); print(name+':',' '.join(f.decode() for f in F),'+%d -%d'%(len(re.findall(rb'^\+(?!\+\+)',r,re.M)),len(re.findall(rb'^-(?!--)',r,re.M))),'→ hold-'+name+'.diff')
