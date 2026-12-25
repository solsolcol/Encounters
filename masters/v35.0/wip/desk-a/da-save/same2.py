import cv2,os,numpy as np
def seq(p):
    c=cv2.VideoCapture(p); L=[]
    while True:
        o,x=c.read()
        if not o: return L
        L.append(x.astype(np.float32))
P=[]
for f in sorted(os.listdir('z/O')):
    if not f.endswith('.mp4'): continue
    A,B,C=seq('z/O/'+f),seq('z/O2/'+f),seq('z/N/'+f); n=min(len(A),len(B),len(C)); g=lambda x: cv2.GaussianBlur(x,(0,0),5)
    u=[max(float(np.abs(g(a)-g(b)).max()) for a,b in zip(A[:n],X[:n])) for X in (B,C)]; m=[float(np.mean([np.abs(a-b).mean() for a,b in zip(A[:n],X[:n])])) for X in (B,C)]
    print(f,'| the same build filmed twice: mean %.3f, grain taken off, worst %.2f | live against changed: mean %.3f, worst %.2f (of 255)'%(m[0],u[0],m[1],u[1]))
    # the picture in which his eyes are darkest shut: the middle of the blink
    k={'open':4,'knock':6,'mirrorB':6,'endA':6,'endC':6}[f.split('-')[0]]; H=A[k].shape[0]; P.append(np.hstack([A[k][int(.12*H):int(.62*H)],C[k][int(.12*H):int(.62*H)]]))
cv2.imwrite('shutz.jpg',np.vstack([P[1],P[2],P[4]]),[1,88]); cv2.imwrite('shutz2.jpg',np.vstack([P[0],P[3]]),[1,88])
