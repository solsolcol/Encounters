# readends.py <ask folder> [chapter ...] : the endings' lists without chapter 1's burner (mended by hand/21), each kind of difference once, with the moments it was met in
import sys,re,glob,collections
F=sys.argv[1]; want=set(sys.argv[2:])
for f in sorted(glob.glob(F+'/ends*.txt')):
    if 'machine' in f: continue
    W=collections.OrderedDict(); cur=None; n=collections.Counter()
    for l in open(f,encoding='utf-8',errors='replace'):
        m=re.match(r'\s*\d+s (NOT|ok )\s+(\S+) ([A-D])-([\d.]+) (by Continue|with the opening skipped)[^:]*:?\s?(.*)$',l)
        if m: cur=(m[2],m[3],m[4],'C' if m[5][0]=='b' else 'S'); n[(m[2],m[1].strip())]+=1; rest=m[6]
        elif re.match(r'\s{8}\S',l) and cur: rest=l.strip()
        elif re.match(r'\s*\d+s ',l):
            if 'whole sitting' not in l and 'same' not in l: print('   ',l.strip()[:200])
            continue
        else: continue
        if not rest or 'ff7a26' in rest or rest.startswith('and '): continue
        k=re.sub(r'-?\d+(\.\d+)?','#',rest); k=re.sub(r'Mesh#+ of #','MeshN of #',k)
        W.setdefault((cur[0],k),[rest,[]])[1].append(f'{cur[1]}{cur[2]}{cur[3]}')
    for c in dict.fromkeys([a for a,_ in n]):
        if want and c not in want: continue
        L=[(k,v) for k,v in W.items() if k[0]==c]; print(f'== {c}: {sum(v for (a,_),v in n.items() if a==c)} moments, {len(L)} kinds of difference besides the burner')
        for (_,k),(r,at) in L[:14]: print('   ',len(at),'x',' '.join(at[:6])+(' …' if len(at)>6 else ''),'|',r[:230])
