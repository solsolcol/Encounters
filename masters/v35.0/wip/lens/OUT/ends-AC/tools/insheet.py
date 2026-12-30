import glob,sys
from PIL import Image
D=sys.argv[1]
def sheet(side,n,out,h,cols):
    F=sorted(glob.glob(D+'/opening@into54/%s/%s-into*.jpg'%(side,n))); I=[Image.open(f).convert('RGB') for f in F]
    if not I: print('none',side,n); return
    w=int(I[0].width*h/I[0].height); rows=(len(I)+cols-1)//cols; S=Image.new('RGB',(cols*(w+6),rows*(h+6)))
    for i,x in enumerate(I): S.paste(x.resize((w,h),Image.LANCZOS),((i%cols)*(w+6),(i//cols)*(h+6)))
    S.save(D+'/'+out,quality=93); print(out,S.size)
sheet('phone','07','p7.jpg',1000,6); sheet('desk','07','d7.jpg',540,2); sheet('phone','02','p2.jpg',1000,6); sheet('desk','05','d5.jpg',540,2); sheet('phone','03','p3.jpg',1000,6)
