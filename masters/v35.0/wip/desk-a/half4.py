import cv2
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/pk5/'
m=cv2.imread(P+'b9p.jpg'); h,w=m.shape[:2]; c=w//11
cv2.imwrite(P+'b9p1.jpg',m[:,:c*6],[1,92]); cv2.imwrite(P+'b9p2.jpg',m[:,c*6:],[1,92]); print(m.shape)
