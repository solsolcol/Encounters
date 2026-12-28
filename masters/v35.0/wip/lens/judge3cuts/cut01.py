import cv2
B='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/OUT/judge3/'
O='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/judge3cuts/'
im=cv2.imread(B+'01-phone.jpg')
# X only, one cut (the sixth and last): the lit shop, the road and the crossing's stripes together
c=im[830:1370,250:670]
c=cv2.resize(c,None,fx=2.4,fy=2.4,interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite(O+'01-X-shop.png',c)
print(c.shape)
