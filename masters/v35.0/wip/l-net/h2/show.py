import json,sys
d=json.load(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/hunt2/hunt-old.json'))
a,b=int(sys.argv[1]),int(sys.argv[2]); cut=int(sys.argv[3]) if len(sys.argv)>3 else 100000
for r in d:
    if a<=r['n']<=b:
        print('=== #%d %s:%s (-%s +%s)'%(r['n'],r['file'],r['at'],r['out'],r['into']))
        t=r['text']; print(t[:cut]+(' …[+%d]'%(len(t)-cut) if len(t)>cut else ''))
