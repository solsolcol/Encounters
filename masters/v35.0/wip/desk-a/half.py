import cv2
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/pk5/'
m=cv2.imread(P+'dp.jpg'); print(m.shape); h,w=m.shape[:2]
cv2.imwrite(P+'dp1.jpg',m[:h//2,:w//2],[1,92]); cv2.imwrite(P+'dp2.jpg',m[:h//2,w//2:],[1,92]); cv2.imwrite(P+'dp3.jpg',m[h//2:,:w//2],[1,92]); cv2.imwrite(P+'dp4.jpg',m[h//2:,w//2:],[1,92])
m=cv2.imread(P+'kp.jpg'); h,w=m.shape[:2]; cv2.imwrite(P+'kp1.jpg',m[:,:w//2],[1,92]); cv2.imwrite(P+'kp2.jpg',m[:,w//2:],[1,92])
