#!/usr/bin/env python3
# merge3.py <file>... : a file two pieces changed on the same long lines, joined word by word (git's own three versions out of the index); says every place that still disagrees and leaves that file as it was
import re,subprocess,sys,tempfile,os
def show(n,f): return subprocess.run(['git','show',':%d:%s'%(n,f)],capture_output=True,check=True).stdout.decode('utf-8')
TOK=re.compile(r"\w+|\n|[ \t]+|[^\w\s]",re.U)
for f in sys.argv[1:]:
    try: V=[show(n,f) for n in (2,1,3)]
    except subprocess.CalledProcessError: print(f,': not three versions'); continue
    d=tempfile.mkdtemp(); P=[]
    for k,v in zip('oba',V):
        p=os.path.join(d,k); open(p,'w',encoding='utf-8',newline='').write('\n'.join(t.replace('\n','\u240a') for t in TOK.findall(v))+'\n'); P.append(p); assert ''.join(TOK.findall(v))==v,f
    r=subprocess.run(['git','merge-file','-p','--diff3','-L','ours','-L','base','-L','theirs',P[0],P[1],P[2]],capture_output=True); out=r.stdout.decode('utf-8'); n=r.returncode
    if n==0:
        t=''.join(out.split('\n')).replace('\u240a','\n'); open(f,'w',encoding='utf-8').write(t); print(f,': joined'); continue
    print(f,':',n,'places disagree'); i=0
    for m in re.finditer(r'<<<<<<< ours\n(.*?)\|\|\|\|\|\|\| base\n(.*?)=======\n(.*?)>>>>>>> theirs',out,re.S):
        i+=1; J=lambda x:''.join(x.split('\n')).replace('\u240a','\n'); pre=J(out[max(0,m.start()-600):m.start()])[-160:]
        print('  #%d after ...%r\n    OURS   %r\n    BASE   %r\n    THEIRS %r'%(i,pre,J(m[1])[:700],J(m[2])[:500],J(m[3])[:700]))
        if i>=12: break
    open(os.path.join(d,'out'),'w').write(out); print('  (whole in',d+'/out)')
