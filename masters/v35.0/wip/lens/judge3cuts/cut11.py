import cv2
B='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/OUT/judge3/'
O='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/judge3cuts/'
im=cv2.imread(B+'11-phone.jpg')
print(im.shape)
# the slope with its shrubs, the same window in X and in Y (Y starts 792 px to the right)
x0,x1,y0,y1=0,470,560,900
for name,off in (('X',0),('Y',792)):
    c=im[y0:y1,x0+off:x1+off]
    c=cv2.resize(c,None,fx=3,fy=3,interpolation=cv2.INTER_LANCZOS4)
    cv2.imwrite(O+'11-%s-slope.png'%name,c)
    print(name,c.shape)
