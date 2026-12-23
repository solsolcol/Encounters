import sys; from PIL import Image
out=sys.argv[1]; ims=[Image.open(f).convert('RGB') for f in sys.argv[3:]]; n=int(sys.argv[2]); w,h=ims[0].size
o=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)),(90,96,104))
for i,im in enumerate(ims): o.paste(im.resize((w,h)) if im.size!=(w,h) else im,((i%n)*w,(i//n)*h))
o.save(out,quality=88); print(out,o.size)
