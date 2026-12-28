# pshort.py <plan.txt> [from] [to] [desk]: each shot in short: who, how large (brow to chin, % of the picture), where, how far off, turned
import re,sys
a=int(sys.argv[2]) if len(sys.argv)>2 else 1; b=int(sys.argv[3]) if len(sys.argv)>3 else 99; want=['desk'] if 'desk' in sys.argv else ['phone','desk'] if 'both' in sys.argv else ['phone']
n=0; side=''; on=False
for l in open(sys.argv[1],encoding='utf-8'):
    l=l.rstrip('\n'); m=re.match(r'^(\d+)\. ([\d.]+) to ([\d.]+) s · (.*?) · (.*)',l)
    if m: n=int(m[1]); on=a<=n<=b; 
    if not on: continue
    if m: print('%d. %s-%s %s · %s'%(n,m[2],m[3],m[4][:26],m[5][:46])); continue
    q=re.match(r'^  (phone|desk) +(end )?(lens|eyes)?(.*)',l)
    if q: side=q[1]; tag=(q[1][0]+(' end' if q[2] else '    ')); 
    if side not in want: continue
    if q: print('  ',tag,re.sub(r' looks | fov ',' / ',q[4])[:60]); continue
    if '!' in l: print('      ',l.strip()[:120]); continue
    P=[p.strip() for p in l.split('·') if p.strip()]; o=[]
    for p in P:
        w=re.match(r'(\w+) ([\d.]+) at (-?[\d.]+),(-?[\d.]+) ([\d.]+) m turned (\d+)',p)
        if w and abs(float(w[3]))<1.15: o.append('%s %d%% (%s,%s) %sm t%s'%(w[1],round(float(w[2])*100),w[3],w[4],w[5],w[6]))
    if o: print('       ','; '.join(o[:6])[:230])
