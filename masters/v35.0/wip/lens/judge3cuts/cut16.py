import cv2
B='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/OUT/judge3/'
O='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/judge3cuts/'
im=cv2.imread(B+'16-phone.jpg')
print(im.shape)
# X only: the pillar with its hose reel, and the white cylinder on the yellow bar, in one cut
c=im[300:970,130:480]
c=cv2.resize(c,None,fx=2.4,fy=2.4,interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite(O+'16-X-reel.png',c)
print(c.shape)
