# show.py <json> <film> <who> <from> <to> [step]: a body's turns through a stretch: t, take, speaking, hips turn, chest [turn bow lean], head [turn nod tilt], shoulders' heights over the hips, elbows, eye
import json,sys
J=json.load(open(sys.argv[1])); f,w,a,b=sys.argv[2],sys.argv[3],float(sys.argv[4]),float(sys.argv[5]); st=float(sys.argv[6]) if len(sys.argv)>6 else 0.2
R=J['bodies'][f]['who'][w]; last=-9
for r in R:
    if r[0]<a-1e-6 or r[0]>b or r[0]-last<st-1e-3: continue
    last=r[0]; hi,ch,ne,he=r[5],r[6],r[7],r[8]
    print('%7.2f s%-3d %-18s %-7s grp %5.0f  hips %5.1f  chest %5.1f %5.1f %5.1f  head %5.1f %5.1f %5.1f  | sh %5.1f %5.1f  elbow %5.0f %5.0f  eye %s'%(r[0],r[1],(r[2] or '')[:18],r[3] or '-',r[4][3],hi[0],*ch,*he,r[9][1],r[10][1],r[11][0],r[12][0],r[17][:2] if r[17] else '-'))
