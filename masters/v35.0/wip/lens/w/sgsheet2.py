import glob,os,sys
from PIL import Image
W='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/sg2/'
def row(film,side,names,out,h,vs=('was','now')):
    I=[]
    for w in vs:
        for n in names:
            f=glob.glob(W+'%s/%s@eyes53/%s/%s*.jpg'%(w,film,side,n))
            if not f: print('none',w,film,side,n); continue
            I.append(Image.open(f[0]).convert('RGB'))
    k=len(names); a=I[0]; s=h/a.height; ww=int(a.width*s); S=Image.new('RGB',(k*(ww+6),len(vs)*(h+6)))
    for i,x in enumerate(I): S.paste(x.resize((ww,h),Image.LANCZOS),((i%k)*(ww+6),(i//k)*(h+6)))
    S.save(W+out,quality=93); print(out,S.size)
row('C','phone',['03-eyes--1','04-eyes--1','05-eyes--1','06-eyes--1'],'C-phone.jpg',1000)
row('D','phone',['03-eyes--1','04-eyes--1','05-eyes--1','06-eyes--1'],'D-phone.jpg',1000)
row('C','desk',['04-eyes--1','05-eyes--1'],'C-desk.jpg',720)
row('D','desk',['04-eyes--1','05-eyes--1'],'D-desk.jpg',720)
row('C','phone',['05-eyes--2','06-eyes--1','06-eyes--3','07-eyes--1'],'C2-phone.jpg',1000)
row('D','desk',['03-eyes--1','06-eyes--1'],'D2-desk.jpg',720)
