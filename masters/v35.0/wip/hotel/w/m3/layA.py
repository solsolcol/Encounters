import re,os,sys
W='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/m3/ourA/'; P='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/gate2/masters/v31.0/parts/'
rd=lambda f:open(W+f,encoding='utf-8').read()
def wr(f,s): os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f,len(s))
def put(s,a,b,n=1):
    if s.count(a)!=n: sys.exit('NOT %d: %d x %r'%(n,s.count(a),a[:150]))
    return s.replace(a,b)
o,t=rd('ours.b_world.js'),rd('theirs.b_world.js'); L=t.splitlines()
line=lambda k:[l for l in L if k in l][0]
s=put(o,[l for l in o.splitlines() if l.strip().startswith('e4mango:')][0],line('w54ang: "the angsana'))
s=put(s,"'mango', 'e4mango', xr + 11.5","'mango', 'w54ang', xr + 11.5"); s=put(s,[l for l in s.splitlines() if "place('mango', 'e4mango'" in l][0],line("place('mango', 'w54ang'")); s=put(s,"key: keyOn, doorGlass, plantAside,","key: keyOn, doorGlass, keyNear, plantAside,"); assert 'e4mango' not in s; wr('b_world.js',s)
h=rd('out.b_worldh_hall.js'); h=put(h," keyNearMake(); cupsMake(X, Z);"," keyNearMake();"); D=[l for l in h.splitlines(True) if 'function cupsMake(' in l or 'function cups(' in l or 'WORLD.cups(on)' in l]; print(len(D),'lines of the cups out')
for l in D: h=put(h,l,'')
assert 'cupsMake' not in h and 'function cups(' not in h; wr('b_worldh_hall.js',h)
l0,lt=rd('ours.b_worldl_light.js'),rd('theirs.b_worldl_light.js'); T=lt.splitlines(True); a=[i for i,x in enumerate(T) if 'uSit: {' in x][0]; ins=''.join(T[a-1:a+1]); assert 'goes down as if somebody' in ins
for anchor,f in ((T[a+1],lambda x:ins+x),(T[a-2],lambda x:x+ins)):
    if l0.count(anchor)==1: l1=l0.replace(anchor,f(anchor)); break
else: sys.exit('no place for uSit')
v0=[x for x in l0.splitlines(True) if x.lstrip().startswith("sh.vertexShader = sh.vertexShader.replace('#include <common>'")][0]; v1=[x for x in T if x.lstrip().startswith("sh.vertexShader = sh.vertexShader.replace('#include <common>'")][0]; l1=put(l1,v0,v1)
k0=[x for x in l0.splitlines(True) if 'function rlTick(at)' in x][0]; k1=[x for x in T if 'function rlTick(at)' in x][0]; l1=put(l1,k0,k1); wr('b_worldl_light.js',l1)
wr('b_worldr_rooms.js',rd('out.b_worldr_rooms.js'))
