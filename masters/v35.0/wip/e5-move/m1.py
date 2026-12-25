# m1.py: e5c1's motion mends laid on the commit's parts (run again as often as wanted: the parts are taken from git first)
import subprocess, sys
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/'
P='masters/v29.0/parts/'
src={}
def rd(f): src[f]=subprocess.run(['git','-C',W,'show','de83424:'+P+f],capture_output=True,text=True,check=True).stdout; return src[f]
def rep(f,a,b,n=1):
    c=src[f].count(a)
    if c!=n: sys.exit('%s: found %d times (wanted %d): %s'%(f,c,n,a[:150]))
    src[f]=src[f].replace(a,b)
for f in ('c_cast.js','c_yfilm.js','c_yfilm2.js'): rd(f)
Y='c_yfilm.js'
# ---- the people's walks
rep('c_cast.js', "cast.grace = mkPerson('p51grace', S0.x, S0.z, S0.ry, { y: 0, take: 'gsofa', centre: true, win: { gsofa: GSOFA_WIN.slice(), Idle: IDLE_WIN.slice() },",
 "/* (v35.0, docs/V35.0-MOTION-FIRST.md) Meshy's Walking begins with the same picture twice, hers and Marcus's: once a cycle the whole body stood dead still for a thirtieth of a second. The cycle is cut from its second picture to its last, which is its first again */\n      const WALK_CUT = { Walking: [1 / 30, 32 / 30, 0] };\n      cast.grace = mkPerson('p51grace', S0.x, S0.z, S0.ry, { y: 0, take: 'gsofa', centre: true, win: { gsofa: GSOFA_WIN.slice(), Idle: IDLE_WIN.slice() }, loops: WALK_CUT,")
rep('c_cast.js', "cast.marcus = mkPerson('p51marcus', S0.x, S0.z, S0.ry, { y: 0, take: 'Sit_Rest', centre: true, win: { Idle: IDLE_WIN.slice() },",
 "cast.marcus = mkPerson('p51marcus', S0.x, S0.z, S0.ry, { y: 0, take: 'Sit_Rest', centre: true, win: { Idle: IDLE_WIN.slice() }, loops: { Walking: [1 / 30, 32 / 30, 0] },")
rep(Y, "      const into = smo(c01(tw / 0.35)), outOf = smo(c01((tw - T + 0.35) / 0.35));\n",
 "      const into = smo(c01(tw / 0.35)), outOf = smo(c01((tw - T + 0.35) / 0.35));\n      const wA = P.acts.Walking, wt = wA ? (sc / pace) % wA.getClip().duration : 0;      // (v35.0: the walk's own moment in its cycle. As the second take of a mix it was held at the cycle's END on every walk longer than one: the legs jumped there in one picture as each walk began to stop, 8 to 21 cm)\n")
rep(Y, "      else pose(P, rest[0], restT(), !!rest[3], 'Walking', 1 - outOf, sc / pace);\n", "      else pose(P, rest[0], restT(), !!rest[3], 'Walking', 1 - outOf, wt);\n")
open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/m1.part','w').write('ok')
exec(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/m1b.py').read())
for f in src: open(W+P+f,'w',encoding='utf-8').write(src[f])
print('laid')
