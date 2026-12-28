from PIL import Image
import sys
M='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/'
def row(out,names,H=1100,d='st/'):
    ims=[Image.open(M+d+n+'.jpg').convert('RGB') for n in names]; r=[im.resize((round(im.width*H/im.height),H),Image.LANCZOS) for im in ims]; W=sum(a.width for a in r)+8*(len(r)-1); o=Image.new('RGB',(W,H),(90,90,90)); x=0
    for a in r: o.paste(a,(x,0)); x+=a.width+8
    o.save(M+'ix/'+out+'.jpg',quality=90); print(out,o.size)
def col(out,names,W=960,d='st/'):
    ims=[Image.open(M+d+n+'.jpg').convert('RGB') for n in names]; r=[im.resize((W,round(im.height*W/im.width)),Image.LANCZOS) for im in ims]
    rows=(len(r)+1)//2; h=r[0].height; o=Image.new('RGB',(W*2+8,(h+8)*rows),(90,90,90))
    for i,a in enumerate(r): o.paste(a,((i%2)*(W+8),(i//2)*(h+8)))
    o.save(M+'ix/'+out+'.jpg',quality=90); print(out,o.size)
if __name__=='__main__':
    k,out,*n=sys.argv[1:]; (row if k=='row' else col)(out,n)
