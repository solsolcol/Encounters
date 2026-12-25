import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("CELLS=int(os.environ.get('CELLS','1'))","CELLS=int(os.environ.get('CELLS','1')); BONE=float(os.environ.get('BONE','1e-6'))")
rep("bones=m!=0\n","bones=m<0 or m>BONE      # (a millionth of a metre: under it is how a sum was rounded)\n")
rep("bones=bones or c>0\n        if c: w+=","bones=bones or c>BONE\n        if c>BONE: w+=")
open(p,'w',encoding='utf-8').write(s); print('ok')
