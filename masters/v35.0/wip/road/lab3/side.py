"""side.py <folder> <set ..> : DIR3's own picture (no light of mine) beside each set, the opening's shots, phone and desktop: pic/<folder>-sp.jpg, -sd.jpg"""
import sys,os
from PIL import Image, ImageDraw
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/'; N=sys.argv[1]; S=sys.argv[2:]; B='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/OUT/silent-opening/'
T=[0.15,2.0,2.96,4.2,5.77,6.06,6.40,6.91,7.77,8.06,8.84,9.62,9.91,11.06,12.22,12.51,13.0,13.4,14.6,16.27,16.56,17.31,18.07,18.36,19.16,19.97,20.26,21.17,22.10,22.39,23.57,24.77,25.06,26.20,27.0,27.7,28.6,29.2,29.82,30.11,31.09,32.07,32.36,33.58,34.81]
def was(t,k):
    i=min(range(len(T)),key=lambda j:abs(T[j]-t)); f=B+('phone' if k=='p' else 'desk')+'/%02d.jpg'%(i+1); return Image.open(f).convert('RGB') if os.path.exists(f) else None
ONLY=os.environ.get('ONLY','pd')
for k,M,w,C in [('p',[('o06',6.91),('o07',7.77),('o11',11.06),('o12',12.22),('o17',17.31),('o18',18.07),('o22',22.10),('o24',24.77),('o26',26.2),('o27',27.0),('o31',31.09),('o19',19.16)],300,2),('d',[('o06',6.91),('o12',12.22),('o18',18.07),('o22',22.10),('o26',26.2),('o31',31.09)],760,1)]:
    if k not in ONLY: continue
    cells=[]
    for n,t in M:
        row=[('was '+n,was(t,k))]+[(s+' '+n,Image.open(D+N+'/%s@%s.%s.jpg'%(n,s,k)).convert('RGB')) for s in S]; W,H=row[-1][1].size; box=(0,int(H*.107),W,int(H*.893)) if k=='p' else (0,int(H*.055),W,int(H*.945)); h=int(w*(box[3]-box[1])/W)
        cells.append([(a,(im.crop(box) if i else im).resize((w,h),Image.LANCZOS) if im else None) for i,(a,im) in enumerate(row)])
    per=len(cells[0]); rows=-(-len(cells)//C); o=Image.new('RGB',(C*per*(w+4)+(C-1)*12,rows*(h+4)),(60,60,60)); d=ImageDraw.Draw(o)
    for i,row in enumerate(cells):
        for j,(a,im) in enumerate(row):
            x=(i%C)*(per*(w+4)+12)+j*(w+4); y=(i//C)*(h+4)
            if im: o.paste(im,(x,y))
            d.text((x+5,y+4),a,fill=(255,255,0))
    q=D+N+'-s'+k+'.jpg'; o.save(q,quality=92); print(q,o.size)
