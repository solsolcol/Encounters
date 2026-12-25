# after.py <name> <first.diff> <second.diff> : the second parcel as it must be once the first is in: both made on HEAD, joined file by file (git merge-file); every place where they meet is shown, and a rule in JOIN joins the ones read by me
import subprocess,sys,os,re,shutil
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad'; D=S+'/ag/desk-b'; R='/home/user/Encounters'; name,a,b=sys.argv[1:4]
def files(p): return re.findall(r'^diff --git a/(\S+) b/',open(p,encoding='utf-8',errors='replace').read(),re.M)
W=D+'/mg'; shutil.rmtree(W,ignore_errors=True)
both=sorted(set(files(a))|set(files(b)))
for t in ('base','A','B'):
    for f in both:
        q=W+'/'+t+'/'+f; os.makedirs(os.path.dirname(q),exist_ok=True); r=subprocess.run(['git','-C',R,'show','HEAD:'+f],capture_output=True)
        if r.returncode==0: open(q,'wb').write(r.stdout)
for t,p in (('A',a),('B',b)):
    subprocess.run(['git','init','-q','.'],cwd=W+'/'+t); r=subprocess.run(['git','apply','--whitespace=nowarn',p],cwd=W+'/'+t,capture_output=True,text=True); shutil.rmtree(W+'/'+t+'/.git')
    if r.returncode: print('DOES NOT LAY:',p,r.stderr[:600]); sys.exit(1)
shutil.copytree(W+'/A',W+'/M'); bad=0
for f in files(b):
    if f=='src/chapters/e5/e5c5.js': continue      # (made again from the parts)
    A,B,O,M=(W+'/'+t+'/'+f for t in ('A','B','base','M'))
    if f not in files(a) or not os.path.exists(O): os.makedirs(os.path.dirname(M),exist_ok=True); shutil.copy(B,M); continue
    r=subprocess.run(['git','merge-file','-p','--diff3','-L','first','-L','before','-L','second',A,O,B],capture_output=True); t=r.stdout.decode('utf-8')
    def join(m):
        x,o,y=m.group(1),m.group(2),m.group(3)
        # one line that both changed by adding words to it: the words of both
        X,Od,Y=x.split('\n')[:-1],o.split('\n')[:-1],y.split('\n')[:-1]
        if len(X)==len(Od)==len(Y)==1 and 'render: {' in Od[0]:
            w=re.search(r'frontFirst: true, ',Y[0]); 
            if w and 'noLight: true' in X[0]: return X[0].replace('freePictures: true, ','freePictures: true, frontFirst: true, ')+'\n'
        if not o.strip() and x.strip() and y.strip(): return x+y      # (both put lines in at one place: both, the first's first)
        return m.group(0)
    t2=re.sub(r'<<<<<<< first\n(.*?)\|\|\|\|\|\|\| before\n(.*?)=======\n(.*?)>>>>>>> second\n',join,t,flags=re.S); n=t.count('<<<<<<< '); left=t2.count('<<<<<<< ')
    if n: print('MEET:',f,n,'places,',left,'left'); 
    if left:
        bad=1
        for m in re.finditer(r'<<<<<<< first\n.*?>>>>>>> second\n',t2,re.S): print('\n'.join(l[:420] for l in m.group(0).split('\n')[:40]))
    elif n:
        for m in re.finditer(r'<<<<<<< first\n.*?>>>>>>> second\n',t,re.S): print('  was:','\n       '.join(l[:300] for l in m.group(0).split('\n')[:24])); print('  is :','\n       '.join(l[:300] for l in join(re.match(r'<<<<<<< first\n(.*?)\|\|\|\|\|\|\| before\n(.*?)=======\n(.*?)>>>>>>> second\n',m.group(0),re.S)).split('\n')))
    open(M,'w',encoding='utf-8').write(t2)
if bad: sys.exit(2)
print('joined; lay it: partb.py',name,'+'+a,'py:'+D+'/mgput.py')
