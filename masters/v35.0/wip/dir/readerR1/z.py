import cv2, sys
# name src x0 y0 x1 y1 scale  (coords in the raw crop's own pixels)
L=[
('z_p02_hands','raw_p02.png',0,330,433,600,4),
('z_p02_hands_b','raw_p02.png',866,330,1299,600,4),
('z_p02_seat','raw_p02.png',433,180,866,560,4),
('z_p04_a','raw_p04.png',180,220,430,480,6),
('z_p04_ahands','raw_p04.png',200,440,430,640,6),
('z_p04_c','raw_p04.png',966,130,1299,480,5),
('z_p05_face1','raw_p05.png',280,180,430,360,9),
('z_p05_face3','raw_p05.png',1140,180,1299,380,9),
('z_p06_hands','raw_p06.png',0,380,433,560,4),
('z_p06_heads','raw_p06.png',433,210,866,400,4),
('z_p08_text','raw_p08.png',0,400,300,500,6),
('z_p08_hands','raw_p08.png',866,450,1299,727,4),
]
for n,s,x0,y0,x1,y1,k in L:
    im=cv2.imread(s)[y0:y1,x0:x1]
    cv2.imwrite(n+'.png', cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4))
    print(n,im.shape)
