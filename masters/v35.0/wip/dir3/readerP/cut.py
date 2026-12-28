import cv2,sys
base='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/OUT/silent-%s/sheet-phone.jpg'
out='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/readerP/'
for f in ['opening','door','lift','A','B','C','D']:
    i=cv2.imread(base%f); h=i.shape[0]; n=round(h/505)
    for r in range(n):
        s=i[r*505:(r+1)*505]
        # two halves so that nothing is shrunk
        cv2.imwrite(f'{out}{f}-r{r+1}a.jpg', cv2.resize(s[:, :1500],None,fx=1.3,fy=1.3,interpolation=cv2.INTER_CUBIC),[cv2.IMWRITE_JPEG_QUALITY,93])
        cv2.imwrite(f'{out}{f}-r{r+1}b.jpg', cv2.resize(s[:, 1500:],None,fx=1.3,fy=1.3,interpolation=cv2.INTER_CUBIC),[cv2.IMWRITE_JPEG_QUALITY,93])
    print(f,n)
