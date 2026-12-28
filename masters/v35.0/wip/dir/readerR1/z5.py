import cv2
L=[
('x_wrist5','raw_p05.png',190,610,260,727,12),
('x_wrist14','raw_p14.png',1010,560,1090,680,12),
('x_wrist14r','raw_p14.png',1200,530,1270,650,12),
('x_wrist4','raw_p04.png',600,480,760,600,8),
('x_hand4c','raw_p04.png',1040,590,1120,727,10),
('x_p13_group','raw_p13.png',590,220,866,560,5),
('x_p14_hem','raw_p14.png',500,400,680,620,7),
('x_p16_hands','raw_p16.png',940,400,1290,620,4),
('x_p07_boy','raw_p07.png',0,250,220,727,4),
('x_p12_shirt','raw_p12.png',40,320,433,600,4),
]
for n,s,x0,y0,x1,y1,k in L:
    im=cv2.imread(s)[y0:y1,x0:x1]
    cv2.imwrite(n+'.png', cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4))
