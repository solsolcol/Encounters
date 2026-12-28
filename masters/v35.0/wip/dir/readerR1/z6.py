import cv2, numpy as np
L=[
('w_p01_hands','raw_p01.png',433,420,866,727,4),
('w_p07_hands','raw_p07.png',0,480,433,727,4),
('w_taxi11','raw_p11.png',240,220,433,430,8),
('w_taxi8','raw_p08.png',0,230,200,350,8),
('w_p14_feet','raw_p14.png',500,500,700,640,7),
('w_p18_last','raw_p18b.png',866,0,1298,726,2.2),
('w_p02_cuff','raw_p02.png',1080,520,1200,600,14),
('w_p12_shirt_vs','raw_p12.png',60,330,433,560,4),
]
for n,s,x0,y0,x1,y1,k in L:
    im=cv2.imread(s)[y0:y1,x0:x1]
    cv2.imwrite(n+'.png', cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4))
