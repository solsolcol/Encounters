# p3: she kneels 6 cm further out along the wall and 2 cm nearer her mother (standing for a moment as she comes in, nothing of her touches the wheel); a phone's lens does not stand still as her daughter speaks
F='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/c_ufilm.js'
s=open(F,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: raise SystemExit('%d of %r'%(c,a[:140]))
    s=s.replace(a,b)
rep("KM = { x: CHAIR.x - 0.48, z: CHAIR.z + 0.2 }; stoolTo(","KM = { x: CHAIR.x - 0.46, z: CHAIR.z + 0.26 }; stoolTo(")
rep("{ t: E.Rm + 0.9, name: 'stand', eye: CK_EYE, at: [-0.283, 1.27, 4.337], fp: 64, fd: 52 }","{ t: E.Rm + 0.9, name: 'stand', eye: CK_EYE, at: [-0.283, 1.25, 4.334], fp: 64, fd: 52 }")
rep("(isNarrow() ? [-0.283, 1.27, 4.337] : [CHAIR.x, 1.28, CHAIR.z + 0.34]), fp: isNarrow() ? 64 : 58, fd: 52 }","(isNarrow() ? [-0.283, 1.29, 4.346] : [CHAIR.x, 1.28, CHAIR.z + 0.34]), fp: isNarrow() ? 64 : 58, fd: 52 }")
open(F,'w',encoding='utf-8').write(s); print('laid')
