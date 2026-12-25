# v.py <list> <range> <verdict> <why>: a line in that list's verdict file, one a change, the newest word standing
import sys,os
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/hunt2/'
name,rng,verd,why=sys.argv[1:5]; p=S+name+'.verdicts.tsv'
rows={}
if os.path.exists(p):
    for l in open(p,encoding='utf-8'):
        l=l.rstrip('\n')
        if not l: continue
        a=l.split('\t'); rows[a[0]]=l
def nums(r):
    o=[]
    for part in r.split(','):
        if '-' in part: a,b=part.split('-'); o+=list(range(int(a),int(b)+1))
        else: o.append(int(part))
    return o
for n in nums(rng): rows[str(n)]='%d\t%s\t%s'%(n,verd,why)
open(p,'w',encoding='utf-8').write('\n'.join(rows[k] for k in sorted(rows,key=lambda s:int(s)))+'\n'); print(name,len(rows),'verdicts')
