import re,glob,sys,collections
F=sys.argv[1]; T=collections.OrderedDict(); cur=None
for f in sorted(glob.glob(F+'/ways_*.txt')):
    if f.endswith('machine.txt'): continue
    for l in open(f,encoding='utf-8'):
        l=l.rstrip('\n'); m=re.match(r'\s*\d+s (NOT|ok ) (\S+) (\S+) by (\w+)(?::| \()? ?(.*)$',l)
        if m: cur=(m[2],m[3].split('-')[0],m[4]); T.setdefault(cur,[]); rest=m[5]; 
        elif l.startswith('        ') and cur: rest=l.strip()
        else:
            if re.match(r'\s*\d+s ',l): print('   ',l.strip()[:200])
            cur=None if not l.startswith('  ') else cur; continue
        if rest: T[cur].append(rest)
SKIP=re.compile(r'ff7a26|vision\.mats|^style of #(bSan|bAwa|bWis|stats|waypoint|wxflash)|the page.s own style|press\.built|^info|^loop |vision\.|people\.frames')
def lamps(L):
    g,m=collections.Counter(),collections.Counter(); out=[]
    for r in L:
        a=re.match(r'(gone|MORE): lamp: (burning|dark) (\S+ \w+) ([\d.]+)(.*)$',r)
        if a: (g if a[1]=='gone' else m)[(a[3],re.sub(r' \(there\)$','',a[5]))]=(a[2],float(a[4]))
        else: out.append(r)
    for k in set(g)|set(m):
        x,y=g.get(k),m.get(k)
        if x and y and x[0]==y[0] and abs(x[1]-y[1])<=0.4*max(x[1],y[1])+0.3: continue
        out.append(f'lamp {k[0]}{k[1]}: {x} -> {y}')
    return out
for k,L in T.items():
    L=[r for r in lamps(L) if not SKIP.search(r)]
    if L: print(*k,'|',' || '.join(r[:170] for r in L[:9]), '' if len(L)<10 else f'... {len(L)}')
