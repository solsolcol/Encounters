import os,hashlib,sys,re
def tree(r):
    o={}
    for d,_,fs in os.walk(r):
        for f in fs:
            p=os.path.join(d,f); o[os.path.relpath(p,r)]=hashlib.sha1(open(p,'rb').read()).hexdigest()
    return o
a=tree(sys.argv[1]); b=tree(sys.argv[2])
print(f'{len(a)} files live, {len(b)} files new; the same byte for byte: {sum(1 for k in a if b.get(k)==a[k])}')
print('gone  :', [k for k in a if k not in b]); print('new   :', [k for k in b if k not in a]); print('differ:', [k for k in a if k in b and a[k]!=b[k]])
