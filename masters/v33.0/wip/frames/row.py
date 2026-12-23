# row.py <out.jpg> <picture> ...: pictures side by side at their own pixels, each cut to the film's window (the bars, 11 % top and bottom, are the page's). a name with a slash is a folder of mine (a/O2.9), q:NAME the old phone sweep's, n:NAME the desktop's
import sys; from PIL import Image
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'; ims=[]
for n in sys.argv[2:]:
    p=S+('lab/%s/pic/%s.jpg'%(n[0],n[2:]) if n[1:2]==':' else 'ag/frames/%s.jpg'%n); im=Image.open(p).convert('RGB'); w,h=im.size; ims.append(im.crop((0,int(h*.11),w,int(h*.89))))
H=max(i.height for i in ims); W=sum(i.width for i in ims)+8*(len(ims)-1); o=Image.new('RGB',(W,H),(80,80,80)); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width+8
o.save(S+'ag/frames/'+sys.argv[1],quality=88); print(sys.argv[1],o.size)
