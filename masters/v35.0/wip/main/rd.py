import sys
s=open(sys.argv[1],encoding='utf-8',errors='replace').read(); cap=int(sys.argv[2]) if len(sys.argv)>2 else 1700
for p in s.split('diff --git ')[1:]:
    n=p.split('\n',1)[0].split(' b/')[-1]; L=[l for l in p.split('\n') if l[:1] in '+-' and not l.startswith(('+++','---'))]
    if n.startswith('src/chapters') or n.endswith('.glb'): print('####',n,'assembled or a file',len(L)); continue
    print('####',n,len(L)); print('\n'.join(l[:cap] for l in L))
