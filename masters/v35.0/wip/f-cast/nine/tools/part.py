import sys; from PIL import Image
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/lids/'; n,h=sys.argv[1],int(sys.argv[2]); m=Image.open(D+n+'.jpg'); print(m.size); m.crop((0,0,m.width,h)).save(D+n+'a.jpg',quality=92); m.crop((0,h,m.width,m.height)).save(D+n+'b.jpg',quality=92)
