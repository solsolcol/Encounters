# set12.py: the variants of the endings (what the night's choices change), and the two shots that must hold on any page
import sys,os,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from set11 import *
def page(w,h,pr): return ev("const renderer=window.__enc.renderer; if(!window.PR0) window.PR0=renderer.getPixelRatio(); renderer.setPixelRatio(%s); renderer.setSize(%d,%d,false); camera.aspect=%d/%d; camera.updateProjectionMatrix(); return 'page '+renderer.domElement.width+'x'+renderer.domElement.height;"%(pr,w,h,w,h))
base()
def mids(f,lo=None,hi=None,names=None):
    L=[]
    for c in SH[f]:
        n=c['s'].split('>')[-1]
        if L and L[-1][0]==n and c['t'][0]-L[-1][2]<0.45: L[-1][2]=c['t'][1]
        else: L.append([n,c['t'][0],c['t'][1]])
    return [x for x in L if (names is None or x[0] in names) and (lo is None or x[1]>=lo) and (hi is None or x[1]<hi)]
lk=lambda f: float(re.search(r'(-?[\d.]+)',put(LAB,"String(endClock('%s',new Set(%s)).link)"%(f[0],json.dumps(f[2:].split('+'))),30).split('s ',1)[1]).group(1))
n=0
for f,names,hi in (('A:P',None,'link'),('D:P',None,'link'),('A:X',('atThem','lift'),None),('B:X',('atThem','lift'),None)):
    for x in mids(f,hi=lk(f) if hi else None,names=names):
        n+=1; pic(f,round((x[1]+x[2])/2,2),'%s_%02d_%s'%(f.replace(':',''),n,x[0]))
print(page(384,650,2)); pic('M',1.0,'M1_384x650')
print(page(740,340,2)); pic('M',1.0,'M1_740x340')
print(page(390,844,2))
print('done',flush=True)
