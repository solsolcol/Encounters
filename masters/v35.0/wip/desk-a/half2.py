import cv2
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/pk5/'
for n in ('tpn','tpo'):
    m=cv2.imread(P+n+'.jpg'); h,w=m.shape[:2]
    for q,(y,x) in enumerate(((0,0),(0,1),(1,0),(1,1))): cv2.imwrite(P+f'{n}{q+1}.jpg',m[y*h//2:(y+1)*h//2,x*w//2:(x+1)*w//2],[1,92])
