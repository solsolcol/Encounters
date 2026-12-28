# mouthhole.py <out.png> <head.glb> ... : facecheck's own measure of what is seen behind open lips, for heads alone, and a picture of the worst
import sys,os,subprocess,tempfile,json,numpy as np; TD='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/tools/face'; sys.path.insert(0,TD); sys.argv=[sys.argv[0],'x',TD+'/standard.json']+sys.argv[1:]
import facecheck as C, facedraw as F; from PIL import Image
out,files=sys.argv[3],[os.path.abspath(q) for q in sys.argv[4:]]; rows=[]; ND='/home/user/deps'
for g in files:
    D=tempfile.mkdtemp(dir='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); 
    if b'"name":"fxd"' in open(g,'rb').read(3000000): subprocess.run(['node',TD+'/listpack.mjs',g,D+'/open.glb','--open'],env={**os.environ,'ENC_DEPS':ND},stdout=subprocess.DEVNULL,check=True); g2=D+'/open.glb'
    else: g2=g
    subprocess.run(['node','facedump.mjs',g2,D],cwd=ND,stdout=subprocess.DEVNULL,check=True); sc=json.load(open(D+'/index.json')).get('scale') or .876; subprocess.run(['node',TD+'/faceraw.mjs',g2,D],env={**os.environ,'SCALE':str(sc)},stdout=subprocess.DEVNULL)
    h=F.Head(D); G=C.G; G['h']=h; G['E']=C.eyes(h); f=h.P['face']; SC=h.SC; mx=(G['E'][0]['C'][0]+G['E'][1]['C'][0])/2; mp=h.P['mouth']['pos']*SC; G['M']=np.array([mx,np.percentile(mp[:,1],50),np.percentile(mp[:,2],95)])
    jobs=[(j,s,y,p) for j,s in C.SPOKEN for y in (-50,0,50) for p in (-18,0)]; r=[C.mouth(a) for a in jobs]; o=sorted(zip([q[0] for q in r],range(len(jobs))),reverse=True); print(os.path.basename(g),'worst',['%.1f jaw %.2f %s %d %d'%(v,*[str(x) if isinstance(x,dict) else x for x in jobs[i]]) for v,i in o[:4]]); shut=[(q[1],k_) for k_,(q,a) in enumerate(zip(r,jobs)) if a[0]==0 and not a[1]]; shut.sort(reverse=True); print('   shut at rest: %.1f sq mm'%shut[0][0],jobs[shut[0][1]][2:]); im=[]
    for _,i in ([shut[0],o[0]] if os.environ.get('SHUT') else [o[0],o[1]]):
        jaw,sh,yaw,pitch=jobs[i]; k=dict(sh,jaw=jaw); a,inf=h.draw(k,yaw,G['M'],30,14,pitch=pitch,asp=.73,mode='light',ss=1,lash=False); a=np.clip(a,0,1) if a.max()<=1.01 else a/255; b=a.copy(); m=inf['back']&(inf['ident']!=3)&(inf['ident']>0); b[m]=[1,0,0]; m2=inf['ident']==0; b[m2]=[0,0,1]
        if os.environ.get('SHUT'): b[inf['ident']==3]=[1,0,1]; im+= [a,b]
    rows.append(np.hstack(im)); subprocess.run(['rm','-rf',D])
Image.fromarray((np.vstack(rows)*255).astype(np.uint8)).save(out)
