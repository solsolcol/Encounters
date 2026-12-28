import sys,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head; from draw import raster,shade
h=Head(); q=h.P['face']; V,N,U,T=q['pos'],q['nor'],q['uv'],q['ix'].astype(int); K=34
for nm,(x0,x1) in (('R',(-56,-14)),('L',(14,56))):
    y0,y1=715,735; k=(V[T][:,:,2].max(1)>40)&(V[T][:,:,1].max(1)>712)&(V[T][:,:,1].min(1)<738); t=T[k]; Z,I,B=raster(V,t,K,x0,x1,y0,y1); a=shade(N,t,I,B,S=h.sheet,U=U); b=shade(N,t,I,B)
    for im in (a,b):
        for x in range(x0,x1): cv2.line(im,(int((x-x0)*K),0),(int((x-x0)*K),im.shape[0]),(0,160,0) if x%5 else (0,255,255),1); 
        for y in range(y0,y1): cv2.line(im,(0,int((y1-y)*K)),(im.shape[1],int((y1-y)*K)),(0,160,0) if y%5 else (0,255,255),1)
        for x in range(x0,x1,2): cv2.putText(im,str(x),(int((x-x0)*K)+2,12),0,0.42,(255,255,255),1)
        for y in range(y0,y1): cv2.putText(im,str(y),(2,int((y1-y)*K)-2),0,0.42,(255,255,255),1)
    cv2.imwrite('pic/ey%s.png'%nm,np.vstack([a,b])); print(np.vstack([a,b]).shape)
