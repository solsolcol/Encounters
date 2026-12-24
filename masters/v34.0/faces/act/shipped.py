# shipped.py: the three heads the game ships, in millimetres: what each movement carries each mark (marks.mjs), through the engine's own drive
import json,re,subprocess,numpy as np,os
SC='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'; HERE=SC+'/ag/h-act'; HD=json.load(open(HERE+'/heads.json'))
class Head:
    def __init__(s,who): M=json.load(open(SC+'/ag/mesh/marks-%s.json'%who)); s.names=M['names']; s.rest=np.array(M['rest'])[:468]; s.D=np.array(M['move'])[:,:468]; s.who=who; assert s.names==HD[who]['names']
    def go(s,W): return np.einsum('ti,ikc->tkc',np.asarray(W,float),s.D)          # (time, marks, xyz) mm from the file's own rest
R={'brows':[9,107,336,105,334,70,300,66,296,69,299,108,337],'lower lids':[145,374,153,380,144,373,110,339],'cheeks':[205,425,50,280,118,347,101,330],'wings':[129,358,49,279,48,278],'upper lip':[0,37,267,39,269,164],'lower lip':[17,84,314,152],'corners':[61,291]}
if __name__=='__main__':
    ONE=['browInnerUp','browDown','browOuterUp','eyeSquint','eyeWide','cheekSquint','noseSneer','mouthSmile','mouthFrown','mouthUpperUp','mouthLowerDown','mouthStretch','mouthPucker','mouthFunnel','jawOpen','mouthPress','mouthShrugLower','mouthDimple','mouthRollLower']; Q={w:{**{n:{n:1.0} for n in ONE},'fear .5':{'browInnerUp':.5,'browDown':.38,'eyeWide':.41,'mouthFrown':.25},'fear 1':{'browInnerUp':.99,'browDown':.77,'eyeWide':.82,'mouthFrown':.35}} for w in HD}
    json.dump(Q,open('raw/one.json','w')); subprocess.run(['node','drive.mjs','raw/one.json','raw/one-out.json'],check=True); O=json.load(open('raw/one-out.json'))
    for w in ('cheryl','zavier','clerk'):
        h=Head(w); print(w,'eye opening %.1f mm'%(.5*(h.rest[159,1]-h.rest[145,1]+h.rest[386,1]-h.rest[374,1])))
        for n in list(Q[w]):
            X=h.go([O[w][n]])[0]; print('  %-15s inner %+.1f mid %+.1f outer %+.1f | lid lower %+.1f upper %+.1f | cheek %+.1f wing %+.1f | upper lip %+.1f lower %+.1f | corner up %+.1f out %+.1f | lips apart %+.1f'%(n,.5*(X[107,1]+X[336,1]),.5*(X[105,1]+X[334,1]),.5*(X[70,1]+X[300,1]),.5*(X[145,1]+X[374,1]),.5*(X[159,1]+X[386,1]),.5*(X[205,1]+X[425,1]),.5*(X[129,1]+X[358,1]),X[0,1],X[17,1],.5*(X[61,1]+X[291,1]),.5*(X[291,0]-X[61,0]),X[13,1]-X[14,1]))
