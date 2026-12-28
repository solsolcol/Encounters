# cutv.py <in.jpg> <n> : a tall sheet cut into n pieces to be read
import cv2,sys
m=cv2.imread(sys.argv[1]); n=int(sys.argv[2]); h=m.shape[0]
for i in range(n): cv2.imwrite(sys.argv[1][:-4]+'_%d.jpg'%(i+1),m[h*i//n:h*(i+1)//n],[1,84])
print(m.shape)
