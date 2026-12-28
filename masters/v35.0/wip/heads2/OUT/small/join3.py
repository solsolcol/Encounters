#!/usr/bin/env python3
# join3.py <base dir> <ours dir> <theirs dir> <out folder> <file>... : three versions of a file joined word by word; what still disagrees is said, and the file is written with git's marks into <out folder>
import re,subprocess,sys,tempfile,os
B,O,H,OUT=sys.argv[1:5]; TOK=re.compile(r"\w+|\n|[ \t]+|[^\w\s]",re.U)
for f in sys.argv[5:]:
    n=f.replace('/','_'); V=[open(os.path.join(d,n),encoding='utf-8').read() for d in (O,B,H)]; q=os.path.join(OUT,f); 
    if V[0]==V[1]: r=V[2]; how='theirs whole'
    elif V[2]==V[1] or V[0]==V[2]: r=V[0]; how='ours whole'
    else:
        d=tempfile.mkdtemp(); P=[]
        for k,v in zip('oba',V):
            p=os.path.join(d,k); open(p,'w',encoding='utf-8',newline='').write('\n'.join(t.replace('\n','\u240a') for t in TOK.findall(v))+'\n'); P.append(p); assert ''.join(TOK.findall(v))==v,f
        r0=subprocess.run(['git','merge-file','-p','--diff3','-L','ours','-L','base','-L','theirs',P[0],P[1],P[2]],capture_output=True); out=r0.stdout.decode('utf-8'); c=r0.returncode; how='joined'
        if c:
            print(f,':',c,'places disagree'); J=lambda x:''.join(x.split('\n')).replace('\u240a','\n'); i=0
            for m in re.finditer(r'<<<<<<< ours\n(.*?)\|\|\|\|\|\|\| base\n(.*?)=======\n(.*?)>>>>>>> theirs',out,re.S):
                i+=1; pre=J(out[max(0,m.start()-600):m.start()])[-160:]; print('  #%d after ...%r\n    OURS   %r\n    BASE   %r\n    THEIRS %r'%(i,pre,J(m[1])[:900],J(m[2])[:900],J(m[3])[:900]))
                if i>=20: break
            open(os.path.join(d,'out'),'w').write(out); print('  (whole in',d+'/out)'); continue
        r=''.join(out.split('\n')).replace('\u240a','\n')
    open(q,'w',encoding='utf-8').write(r); print('%-28s %s'%(f,how))
