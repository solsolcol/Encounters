"""lots2.py <rows.json> <out folder> <seed | look [first-last]> : the judge's pairs from films brought home small. rows: [what, film, screen, first second, step, shift of the new], the film's own seconds (the .json beside each says which picture that is; ending A waits on his hand); a phone's film is 540 wide (10 pictures, 5 across), a desktop's 960 (12, 3 across); the bars cut away, and of a picture from outside the ground's own underside"""
import json, os, random, subprocess, sys, io
from PIL import Image
F='/tmp/claude-0/s/917798009212/scratchpad/ag/move/films/'; D=json.load(open(sys.argv[1])); OUT=sys.argv[2].rstrip('/'); LOOK=sys.argv[3]=='look'; os.makedirs(OUT,exist_ok=True); rnd=random.Random(None if LOOK else int(sys.argv[3])); R=D['rows']; order=list(range(len(R)))
if LOOK and len(sys.argv)>4: a,b=map(int,sys.argv[4].split('-')); order=order[a-1:b]
if not LOOK: rnd.shuffle(order)
def strip(f,a,st):
    T=json.load(open(F+f[:-4]+'.json'))['at']
    w=int(subprocess.run(['ffprobe','-v','error','-show_entries','stream=width','-of','csv=p=0',F+f],capture_output=True,text=True).stdout.strip()); ph=w<700; n,c,W,crop=(10,5,400,'crop=540:690:0:128,eq=gamma=1.45') if ph else (12,3,640,'crop=960:400:0:60,eq=gamma=1.45'); L=[min(range(len(T)),key=lambda q:abs(T[q]-(a+i*st))) for i in range(n)]
    k0=min(L); sel='+'.join(f'eq(n\\,{k-k0})' for k in sorted(set(L))); B=subprocess.run(['ffmpeg','-v','error','-ss',f'{max(0,(k0-0.5)/30):.4f}','-i',F+f,'-vf',f"select='{sel}',{crop},scale={W}:-2:flags=lanczos",'-vsync','0','-frames:v',str(len(set(L))),'-f','image2pipe','-c:v','png','-'],capture_output=True).stdout; im=[]; i=0
    while True:
        j=B.find(b'\x89PNG\r\n\x1a\n',i)
        if j<0: break
        k=B.find(b'IEND\xaeB`\x82',j); im.append(Image.open(io.BytesIO(B[j:k+8])).convert('RGB')); i=k+8
    by=dict(zip(sorted(set(L)),im)); im=[by[k] for k in L if k in by]
    if len(im)!=n: print('NOT',n,f,len(im))
    h=im[0].size[1]; S=Image.new('RGB',(c*W+(c-1)*6,-(-n//c)*(h+6)-6),(255,255,255))
    for k,m in enumerate(im): S.paste(m,((k%c)*(W+6),(k//c)*(h+6)))
    return S,ph
K={}
for n,i in enumerate(order,1):
    what,fl,sc,a,st=R[i][:5]; o,w=[f'jps-2/{q}-{fl}-{sc}.mp4' for q in 'on']; sh=R[i][5] if len(R[i])>5 else 0; lot=['old','new']
    if LOOK:
        (so,ph),(sn,_)=strip(o,a,st),strip(w,a+sh,st); im=Image.new('RGB',(max(so.width,sn.width),so.height+sn.height+16),(255,0,0)); im.paste(so,(0,0)); im.paste(sn,(0,so.height+16)); im.save(f"{OUT}/{i+1:02d}-{what.replace(' ','-')}.jpg",quality=88); print(i+1,what,im.size); continue
    rnd.shuffle(lot)
    for L,s in zip('XY',lot):
        S,ph=strip(o if s=='old' else w,a+(sh if s=='new' else 0),st); S.save(f'{OUT}/pair{n:02d}{L}.jpg',quality=90)
    K[f'{n:02d}']={'what':what,'screen':'phone' if ph else 'desk','film':w,'t0':a,'step':st,'X':lot[0],'Y':lot[1]}; print(n,what,S.size,flush=True)
if not LOOK: json.dump(K,open(OUT+'-key.json','w'),indent=1)
