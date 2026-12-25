# sum.py · of every walk: the worst jolt the layer adds (drawn against the film's own), how far it goes aside, whose eyes stand near an edge
import re,glob,os
for f in sorted(glob.glob('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam/wk/*.read')):
    s=open(f,encoding='utf-8').read(); k=os.path.basename(f)[:-5]; out=[]
    if 'exit 0' not in s.split('\n')[0]: print(k,s.split('\n')[0]); continue
    for b in re.split(r'\n(?=== )',s):
        m=re.match(r'== (\S+) (\S+) (\d+) frames; beside at most ([\d.]+) m, ([\d.]+) deg',b)
        if not m: continue
        P=re.findall(r'(film |drawn) pace m/s a frame \[\(([\d.]+), ([\d.]+)\).*?turning deg/s a frame \[\(([\d.]+), ([\d.]+)\)',b)
        if len(P)==2: a,d=P; out.append('%s %.0fcm %.1f° pace %s>%s turn %s>%s'%(m[2],float(m[4])*100,float(m[5]),a[1],d[1],a[3],d[3]))
    print(k,'|',' · '.join(out))
