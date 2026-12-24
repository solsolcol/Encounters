# sheet.py <who> · EVERY MOVEMENT ALONE, from the front and at 40 degrees, nine pixels a millimetre (a face about 1,350 pixels wide), three to a page; the neutral first
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from expr import *; from PIL import Image,ImageDraw,ImageFont
who=sys.argv[1]; r=Full(who); L=r.f.L; C=centre(r); U=np.array([L[1,0],(L[468,1]+L[473,1])/2+0.004,(L[468,2]+L[473,2])/2]); M=np.array([L[13,0],L[13,1]+0.005,L[13,2]-0.012]); fo=ImageFont.load_default(26)
one=lambda n,v=1.0:{n:v}
P=[('U','NEUTRAL, eyes and brows',{}),('M','NEUTRAL, mouth',{}),
 ('U','brow inner up (both)',B('browInnerUp')),('U','brow down, her/his left',one('browDown_L')),('U','brow down, right',one('browDown_R')),('U','brow outer up, left',one('browOuterUp_L')),('U','brow outer up, right',one('browOuterUp_R')),('U','eye squint (both)',B('eyeSquint')),('U','eye wide (both)',B('eyeWide')),('U','cheek raise (both)',B('cheekSquint')),('U','nose wrinkle (both)',B('noseSneer')),
 ('M','lip corner pull (smile), left',one('mouthSmile_L')),('M','lip corner pull (smile), right',one('mouthSmile_R')),('M','frown, left',one('mouthFrown_L')),('M','frown, right',one('mouthFrown_R')),('M','upper lip raise (both)',B('mouthUpperUp')),('M','lower lip down (both)',B('mouthLowerDown')),('M','lip press (both)',B('mouthPress')),('M','lip roll, upper',one('mouthRollUpper')),('M','lip roll, lower',one('mouthRollLower')),('M','stretch (both)',B('mouthStretch')),('M','pucker',one('mouthPucker')),('M','funnel',one('mouthFunnel')),('M','jaw open (0.6)',one('jawOpen',0.6)),('M','jaw forward',one('jawForward')),('M','jaw left',one('jawLeft')),('M','jaw right',one('jawRight')),('M','mouth left',one('mouthLeft')),('M','mouth right',one('mouthRight')),('M','dimple (both)',B('mouthDimple')),('M','chin raise',one('mouthShrugLower')),('M','cheek puff (both)',B('cheekPuff')),('M','nostrils wide (both): not in the 52',B('nostrilWide'))]
rows=[]; page=0
for z,name,k in P:
    c=U if z=='U' else M; a=np.concatenate([r.shot(k,y,hw=50,K=9,asp=0.60,C=c,ss=2) for y in (0,40)],1); im=Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)); d=ImageDraw.Draw(im); d.rectangle((0,0,430,34),fill=(16,18,26)); d.text((8,2),name,fill=(235,235,235),font=fo); rows.append(np.asarray(im))
    if len(rows)==3 or name==P[-1][1]: page+=1; Image.fromarray(np.concatenate(rows,0)).save(F+'/pic/s-%s-%02d.png'%(who,page)); rows=[]
print(who,'pages',page,Image.open(F+'/pic/s-%s-01.png'%who).size)
