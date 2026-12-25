# rows.py <json> <film> <who> <from> <to>: every frame, for a jump
import json,sys
J=json.load(open(sys.argv[1]))['bodies'][sys.argv[2]]['who'][sys.argv[3]]; a,b=map(float,sys.argv[4:6])
for r in J:
    if a<=r[0]<=b: print(r[0],'s',r[1],r[2],r[3] or '-','at',r[4],'hips',r[5][0],'chest',r[6],'head',r[8],'elbow',r[11][0],r[12][0],'hands',r[11][1:4],r[12][1:4],'k',r[18])
