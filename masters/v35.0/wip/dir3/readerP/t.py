import cv2, numpy as np
base='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/OUT/silent-%s/sheet-phone.jpg'
def tiles(specs,out,s=1.9,gain=1.0):
    t=[]
    for f,n in specs:
        i=cv2.imread(base%f)
        r=(n-1)//9; c=(n-1)%9
        t.append(i[r*505:(r+1)*505, c*300:(c+1)*300])
    m=np.hstack(t)
    m=cv2.resize(m,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    if gain!=1: m=np.clip(m.astype('float32')*gain,0,255).astype('uint8')
    cv2.imwrite(out,m,[cv2.IMWRITE_JPEG_QUALITY,93])
import sys
if __name__=='__main__':
    tiles([('D',17),('D',19),('D',37),('D',38)],'D-pov.jpg')
    tiles([('D',17),('D',19),('D',37),('D',38)],'D-pov-lit.jpg',1.9,2.6)
    tiles([('D',20),('D',22),('D',26),('D',28)],'D-room.jpg')
    tiles([('D',31),('D',32),('D',34),('D',36)],'D-fall.jpg')
    tiles([('D',62),('D',64),('D',65),('D',68)],'D-road.jpg')
    tiles([('D',54),('D',56),('D',69),('D',70)],'D-dawn.jpg')
