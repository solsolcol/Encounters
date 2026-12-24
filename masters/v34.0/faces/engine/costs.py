# costs.py: graphics memory and reads a point for each way of keeping the shapes, for our three faces. `use` = the share of the face an average shape moves, from a real 52-shape set (16.1 %, facecap.glb) and today's own 11
F={'Zavier':(27467,1712,2488),'Cheryl':(21856,1802,2152),'clerk':(22279,1681,2488)}
import math
def tex(n,stride,bpt,mx=8192):
    w=n*stride;h=1
    if w>mx: h=math.ceil(w/mx); w=mx
    return w*h*bpt
MB=1048576
print('GRAPHICS MEMORY, MB, for one person (face + mouth + lashes), 4,096 to 8,192 texture size')
for M in (11,52,120):
    ent=1.0*M*0.161 if M<=52 else 52*0.161+(M-52)*0.10     # (correctives are smaller: a tenth of the face each, taken as an assumption)
    for k,(f,m,l) in F.items():
        stock=M*(tex(f,2,16)+tex(m,1,16)+tex(l,1,16)); half=stock/2; i16=M*(f*2+m+l)*8; i16p=M*(f+m+l)*8
        lst=(f+m+l)*ent*8
        blend=lst+ (f+m+l)*16
        cpu=(f+m+l)*(8+4)
        print(f'{M:4d} shapes {k:7s} three.js as it is {stock/MB:6.1f} | half floats {half/MB:5.1f} | 16-bit whole {i16/MB:5.1f} | 16-bit, places only {i16p/MB:5.1f} | OWN LIST a point {lst/MB:4.2f} ({ent:.1f} entries a point) | blended on the processor {cpu/MB:4.2f}')
print('and the page keeps a second copy of the first three in its own memory')
