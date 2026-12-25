# firsts.py <folder>: what each picture of these films changes from the one before it, in numbers (no pictures sent home)
import subprocess,glob,sys,struct
for f in sorted(glob.glob(sys.argv[1]+'/**/*.mp4',recursive=True)):
    q=subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,r_frame_rate','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(','); w,h=int(q[0])//4,int(q[1])//4; n,d=q[2].split('/'); fps=int(n)/int(d)
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=%d:%d:flags=area'%(w,h),'-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout; k=w*h; P=[b[i:i+k] for i in range(0,len(b)-k+1,k)]; o=[]
    for x,y in zip(P,P[1:]): o.append(sum(abs(a-c) for a,c in zip(x,y))/k)
    print(f.split('/')[-1],len(P),'pictures at',fps,'a second:',' '.join('%.1f'%v for v in o))
