import cv2,glob
P='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/w/h10/pairs/'
for t in ('28.80','29.20','36.00','39.00'):
    f=glob.glob(P+'open-%s-p.jpg'%t) or glob.glob(P+'*open*%s*'%t); print(t,f[:2])
print(sorted(glob.glob(P+'*'))[:5], len(glob.glob(P+'*')))
