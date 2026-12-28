import cv2
L=[
('y_d02b_faces','raw_d02b.png',120,30,300,150,9),
('y_d07a_boy','raw_d07a.png',400,140,700,330,6),
('y_d07c_taxi','raw_d07c.png',540,140,761,334,8),
('y_d07_left','raw_d07a.png',0,190,330,334,6),
('y_d09c_mid','raw_d09c.png',210,130,400,280,8),
('y_d09a_boy','raw_d09a.png',40,20,260,200,8),
('y_d09b_man','raw_d09b.png',540,40,700,220,9),
('y_d10b_man','raw_d10b.png',180,70,350,334,7),
('y_d05c_man','raw_d05c.png',420,30,540,170,11),
('y_d12b','raw_d12b.png',400,100,762,333,5),
('y_d12b_man','raw_d12b.png',220,40,350,190,11),
('y_d12b_boy','raw_d12b.png',0,70,130,220,11),
('y_d03b','raw_d03b.png',170,100,400,334,7),
('y_d04a','raw_d04a.png',340,70,580,334,7),
('y_pole_p07','raw_p07.png',230,200,290,480,5),
('y_pole_p15','raw_p15.png',290,150,350,430,5),
('y_d08a','raw_d08a.png',60,30,350,334,6),
('y_d08b','raw_d08b.png',90,40,380,334,6),
]
for n,s,x0,y0,x1,y1,k in L:
    im=cv2.imread(s)[y0:y1,x0:x1]
    cv2.imwrite(n+'.png', cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4))
