# onto.py <patch> <commit it was cut on> [keep:<file> ...] : a patch cut on an older tip, joined onto HEAD file by file; leaves the joined files in mg/M for mgput.py. Every meeting place is shown. keep: a file HEAD has of its own since (the patch would bring it new)
import subprocess,sys,os,re,shutil
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad'; D=S+'/ag/desk-b'; R='/home/user/Encounters'; P,C=sys.argv[1:3]; keep={k[5:] for k in sys.argv[3:]}
F=re.findall(r'^diff --git a/(\S+) b/',open(P,encoding='utf-8',errors='replace').read(),re.M); W=D+'/mg'; shutil.rmtree(W,ignore_errors=True)
for t,c in (('base',C),('head','HEAD')):
    for f in F:
        q=W+'/'+t+'/'+f; os.makedirs(os.path.dirname(q),exist_ok=True); r=subprocess.run(['git','-C',R,'show',c+':'+f],capture_output=True)
        if r.returncode==0: open(q,'wb').write(r.stdout)
shutil.copytree(W+'/base',W+'/new'); subprocess.run(['git','init','-q','.'],cwd=W+'/new'); r=subprocess.run(['git','apply','--whitespace=nowarn',P],cwd=W+'/new',capture_output=True,text=True); shutil.rmtree(W+'/new/.git')
if r.returncode: print('DOES NOT LAY ON',C,r.stderr[:500]); sys.exit(1)
bad=0; os.makedirs(W+'/M')
for f in F:
    if f=='src/chapters/e5/e5c5.js': continue
    h,b,n,m=(W+'/'+t+'/'+f for t in ('head','base','new','M')); os.makedirs(os.path.dirname(m),exist_ok=True); H,B=os.path.exists(h),os.path.exists(b)
    if f in keep: print('HEAD\'s own kept:',f); continue
    if not B and H: print('NEW IN THE PATCH AND IN HEAD ALREADY:',f); bad=1; continue
    if not H or open(h,'rb').read()==open(b,'rb').read(): shutil.copy(n,m); continue
    r=subprocess.run(['git','merge-file','-p','--diff3','-L','HEAD','-L','before','-L','patch',h,b,n],capture_output=True); t=r.stdout; open(m,'wb').write(t); s=t.decode('utf-8','replace')
    def both(q):
        x,o,y=q.group(1),q.group(2),q.group(3)
        if not o.strip() and x.strip() and y.strip(): return x+y
        if 'render: {' in o and 'noLight: true' in x and 'frontFirst: true, ' in y and x.count('\n')==o.count('\n')==y.count('\n')==1: return x.replace('freePictures: true, ','freePictures: true, frontFirst: true, ')      # (one line, a word put in by each: both words)
        return q.group(0)
    s2=re.sub(r'<<<<<<< HEAD\n(.*?)\|\|\|\|\|\|\| before\n(.*?)=======\n(.*?)>>>>>>> patch\n',both,s,flags=re.S)
    k=s.count('<<<<<<< '); l=s2.count('<<<<<<< '); print('joined:' if not l else 'MEETS:',f,'%d places meet, %d left'%(k,l))
    if k:
        for q in re.finditer(r'<<<<<<< HEAD\n.*?>>>>>>> patch\n',s,re.S): print('\n'.join('   '+x[:330] for x in q.group(0).split('\n')[:16]))
    if l: bad=1
    open(m,'w',encoding='utf-8').write(s2)
sys.exit(2 if bad else 0)
