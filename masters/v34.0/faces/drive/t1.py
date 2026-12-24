import onnxruntime as ort, numpy as np, time, sys, subprocess
H='src/hf/v3/'
def wav(f):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
x=wav('/home/user/Encounters/assets/audio-opus/ch55b4.ogg'); print('secs',len(x)/16000,'peak',abs(x).max(),'rms',np.sqrt((x**2).mean()))
so=ort.SessionOptions(); so.intra_op_num_threads=2; so.log_severity_level=3
S=ort.InferenceSession(H+'network.onnx',so,providers=['CPUExecutionProvider'])
rng=np.random.default_rng(1); lat=np.zeros((2,2,1,256),np.float32)
pad=np.concatenate([np.zeros(16000,np.float32),x,np.zeros(24000,np.float32)])
ident=np.zeros((1,3),np.float32); ident[0,0]=1; emo=np.zeros((1,30,10),np.float32)
for k in range(3):
    t=time.time(); noise=rng.standard_normal((1,3,60,88831),dtype=np.float32); tn=time.time()-t
    t=time.time(); P,lat=S.run(['prediction','output_latents'],{'window':pad[None,k*8000:k*8000+16000],'identity':ident,'emotion':emo,'input_latents':lat,'noise':noise}); print(k,'noise %.2fs run %.2fs'%(tn,time.time()-t),P.shape,float(np.abs(P[0,20,:72006]).max()),float(np.abs(P[0,20,72006:72006+16806]).max()),P[0,20,-19:-4].round(3)[:6],P[0,20,-4:].round(3))
B=np.load(H+'bs_skin_Claire.npz'); n=B['neutral']; print('neutral range',n.min(0),n.max(0)); j=B['jawOpen']; print('jawOpen raw range',j.min(0),j.max(0)); print('names',[s.decode() for s in B['poseNames']][:6],len(B['poseNames'])); m=B['frontalMask']; print('mask',m.min(),m.max(),len(m))
D=np.load(H+'model_data_Claire.npz'); print('neutral_skin == bs neutral',np.abs(D['neutral_skin']-n).max())
