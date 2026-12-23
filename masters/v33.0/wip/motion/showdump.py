# showdump.py <film> [index]: the frames round each fault of a film, as my copy of the check wrote them
import json,sys
D=json.load(open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/tools/filmcheck/dump/%s.json'%sys.argv[1]))
only=[int(a) for a in sys.argv[2:]]
for i,f in enumerate(D):
    if only and i not in only: continue
    print('##',i,f['kind'],f['who'],f['note'][:40],f['t0'],f['t1'])
    for r in f['rows']:
        print(' %.3f %s %s eye %s v %.2f yaw %.2f pit %.2f w %.1f fov %.2f %s'%(r[0],'CUT' if r[2] else '   ',r[1][:22].ljust(22),r[3:6],r[6],r[7],r[8],r[9],r[10],r[11] if r[11] else ''))
