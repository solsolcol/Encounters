# overlay.py <from> <to>: every file changed or added in <from> (against its own commit) laid into <to>: text copied, heavy files linked; what is deleted there is told, never deleted here
import os,subprocess,sys,shutil
A,B=sys.argv[1:3]; only=sys.argv[3:]
HEAVY={'.glb','.webp','.png','.jpg','.jpeg','.mp3','.opus','.ogg','.wav','.gz','.npz','.npy','.bin','.csv'}
out=subprocess.run(['git','status','--porcelain','-z'],cwd=A,capture_output=True,text=True).stdout.split('\0'); n=[0,0]; gone=[]
for r in filter(None,out):
    st,f=r[:2],r[3:]
    if only and not any(f.startswith(o) for o in only): continue
    a,b=os.path.join(A,f),os.path.join(B,f)
    if 'D' in st or not os.path.isfile(a):
        if os.path.isdir(a): print('dir',f)
        else: gone.append(f)
        continue
    os.makedirs(os.path.dirname(b),exist_ok=True)
    if os.path.lexists(b): os.remove(b)
    if os.path.splitext(f)[1].lower() in HEAVY: os.link(a,b); n[0]+=1
    else: shutil.copy2(a,b); n[1]+=1
print('linked',n[0],'copied',n[1],'gone there',gone[:10])
