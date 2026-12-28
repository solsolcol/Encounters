"""facelum.py <picture> <x0 y0 x1 y1> ... : the mean colour and light (0 to 255) of each box of a picture; or `skin <picture> x0 y0 x1 y1`: of the skin in that box, its lit fifth, its middle and its shaded fifth"""
import sys; from PIL import Image
a=sys.argv[1:]
def lum(p): return .2126*p[0]+.7152*p[1]+.0722*p[2]
if a[0]=='skin':
    q=Image.open(a[1]).convert('RGB').crop(tuple(map(int,a[2:6]))); d=[p for p in q.getdata() if p[0]>p[2]*1.12 and p[0]>=p[1] and lum(p)>14 and p[0]-p[2]>8]; d.sort(key=lum); n=len(d)
    def m(s): return [round(sum(x[i] for x in s)/max(1,len(s))) for i in range(3)]
    k=max(1,n//5); print(a[1].split('/')[-1], 'skin points',n,'| lit fifth',round(lum(m(d[-k:]))),m(d[-k:]),'| middle',round(lum(m(d[2*k:3*k]))),m(d[2*k:3*k]),'| shaded fifth',round(lum(m(d[:k]))),m(d[:k]))
else:
    q=Image.open(a[0]).convert('RGB')
    for i in range(1,len(a),4):
        d=list(q.crop(tuple(map(int,a[i:i+4]))).getdata()); r=[sum(x[j] for x in d)/len(d) for j in range(3)]; print(a[i:i+4],[round(v) for v in r],round(lum(r)))
