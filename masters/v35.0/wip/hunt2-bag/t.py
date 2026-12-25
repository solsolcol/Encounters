# t.py <n> [<n> ...] | <a>-<b> : the whole text of these changes, as the list has them
import json,sys
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/hunt2/'; D={}
for f in ('hunt-world','hunt-faces'):
    for r in json.load(open(S+f+'.json')): D[int(r['n'])]=r
for a in sys.argv[1:]:
    lo,hi=(a.split('-')+[a])[:2] if '-' in a else (a,a)
    for n in range(int(lo),int(hi)+1):
        if n in D: r=D[n]; print('=== #%d %s:%s (-%s +%s)'%(n,r['file'].split('/')[-1],r['at'],r['out'],r['into'])); print(r['text'])
