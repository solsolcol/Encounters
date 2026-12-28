# sum.py <log> [film|who|-] : the check's list in short, one line a film and a body and a kind, each time once (the log says each twice)
import re,sys,collections
seen=set(); T=collections.OrderedDict()
for l in open(sys.argv[1],encoding='utf-8'):
    m=re.match(r'\s+(\w+)\s+NEW\s+(\w+)\s+(.+?)\s+([\d.]+) to ([\d.]+)\s+x(\d+)\s+worst ([\d.]+)\s*(.*)$',l)
    if not m or l in seen: continue
    seen.add(l); f,k,w,a,b,n,v,x=m.groups(); T.setdefault((f,w,k),[]).append((float(a),float(b),int(n),float(v),x[:46]))
want=sys.argv[2:] 
for (f,w,k),L in T.items():
    if want and not any(q in (f,w,k) for q in want): continue
    print('%-7s %-16s %-6s %2d  '%(f,w,k,len(L))+' | '.join('%s%s %s'%(('%.1f'%a) if b-a<0.15 else '%.1f-%.1f'%(a,b),' '+x.split(' ')[0] if k in('snap',) else (' @'+re.sub(r'.*at ','',x) if k in ('skin','wall') else ''),('%.0f'%v) if v>=3 else '%.1f'%v) for a,b,n,v,x in L[:9])+(' ...' if len(L)>9 else ''))
print(sum(len(L) for L in T.values()),'faults')
