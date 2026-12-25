import re,glob
C='e5c5 e4c3 e5c4 e4c5 ch1 e3c3 e2c1 e5c2 e5c3 e4c4 e3c1 e5c1'.split(); T={}
for c in C:
    try: s=[l for l in open(f'/tmp/rul-{c}.txt') if 'RULES' in l]
    except Exception: continue
    if not s: print(c,'nothing', [l[:160] for l in open(f'/tmp/rul-{c}.txt') if 'rror' in l][:1]); continue
    for part in s[-1].split('RULES ')[1].split(' END')[0].split(' | '):
        m=re.match(r'(.*) ([\d.]+) \(worst ×([\d.]+), (\d+) switches(?:, (\d+) programs)?\)',part)
        if m: T.setdefault(m[1],{})[c]=(float(m[2]),float(m[3]),int(m[4]),int(m[5] or 0))
cs=[c for c in C if c in T.get('as it is',{})]
print('%-12s'%'rule',' '.join('%6s'%c for c in cs),'  mean  switches')
for r,v in sorted(T.items(),key=lambda x:sum(x[1][c][0] for c in cs)/len(cs)): print('%-12s'%r,' '.join('%6.2f'%v[c][0] for c in cs),' %5.3f %4.0f'%(sum(v[c][0] for c in cs)/len(cs),sum(v[c][2] for c in cs)/len(cs)),' programs %3.0f'%(sum(v[c][3] for c in cs)/len(cs)),' worst ×%.2f'%max(v[c][1] for c in cs))
