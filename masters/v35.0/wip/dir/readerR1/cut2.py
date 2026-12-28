import cv2
b='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/OUT/silent-opening/'
k=1
rows=[(0,727),(739,1467),(1480,2207),(2220,2946)]
for n in ['phone-1','phone-2']:
    im=cv2.imread(b+n+'.jpg')
    for (y0,y1) in rows:
        for (x0,x1) in [(0,1299),(1331,2630)]:
            c=im[y0:y1,x0:x1]
            cv2.imwrite(f'p{k:02d}.png', cv2.resize(c,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_LANCZOS4)); 
            cv2.imwrite(f'raw_p{k:02d}.png', c); k+=1
im=cv2.imread(b+'phone-3.jpg')
c=im[:,0:1299]; cv2.imwrite('p17.png', cv2.resize(c,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_LANCZOS4)); cv2.imwrite('raw_p17.png',c)
c=im[:,1332:2631]; cv2.imwrite('p18a.png', cv2.resize(c,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_LANCZOS4)); cv2.imwrite('raw_p18a.png',c)
c=im[:,2634:]; cv2.imwrite('p18b.png', cv2.resize(c,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_LANCZOS4)); cv2.imwrite('raw_p18b.png',c)
k=1
rows=[(0,334),(346,681),(694,1028),(1041,1375),(1388,1722),(1735,2068)]
for n in ['desktop-1','desktop-2']:
    im=cv2.imread(b+n+'.jpg')
    for (y0,y1) in rows:
        c=im[y0:y1,:]
        for i,(x0,x1) in enumerate([(0,761),(763,1525),(1528,2288)]):
            f=im[y0:y1,x0:x1]
            cv2.imwrite(f'raw_d{k:02d}{"abc"[i]}.png', f)
            cv2.imwrite(f'd{k:02d}{"abc"[i]}.png', cv2.resize(f,None,fx=2.5,fy=2.5,interpolation=cv2.INTER_LANCZOS4))
        cv2.imwrite(f'raw_d{k:02d}.png', c); k+=1
