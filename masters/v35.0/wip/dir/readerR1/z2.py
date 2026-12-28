import cv2
L=[
('z_p02_feet1','raw_p02.png',120,480,433,610,6),
('z_p02_feet3','raw_p02.png',1080,480,1299,610,8),
('z_p02_heads2','raw_p02.png',433,150,700,300,7),
('z_p02_face3','raw_p02.png',1040,200,1140,300,14),
('z_p03_faces','raw_p03.png',260,270,433,470,8),
('z_p03_boy3','raw_p03.png',866,60,1110,360,6),
('z_p01_faces','raw_p01.png',500,160,640,300,10),
('z_p01_c','raw_p01.png',866,150,1080,420,6),
]
for n,s,x0,y0,x1,y1,k in L:
    im=cv2.imread(s)[y0:y1,x0:x1]
    cv2.imwrite(n+'.png', cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4))
