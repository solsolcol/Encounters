# a2f23.py: NVIDIA's smaller model (v2.3.1 James, one frame a step): the same chain after the network
import sys,os,json,time; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from a2f3 import *
HJ=os.path.join(HERE,'..','src','hf','james')+'/'
if __name__=='__main__':
    od,spec=sys.argv[1:3]; os.makedirs(od,exist_ok=True); so=ort.SessionOptions(); so.intra_op_num_threads=2; so.log_severity_level=3; S=ort.InferenceSession(HJ+'network.onnx',so,providers=['CPUExecutionProvider'])
    mc=json.load(open(HJ+'model_config.json'))['config']; Z=np.load(HJ+'model_data.npz'); md={k:Z[k] for k in Z.files}; md['neutral_skin']=md['shapes_mean_skin']; E=np.load(HJ+'implicit_emo_db.npz'); nm=[n.decode() for n in E['emo_spec_names']]; im=E['emo_db'][E['emo_spec_start'][nm.index(mc['source_shot'])]+mc['source_frame']]
    e=np.zeros(10); [e.__setitem__(EMO.index(k.split('=')[0]),float(k.split('=')[1])) for k in spec.split(',') if '=' in k]; em=np.concatenate([im,e]).astype(np.float32); SM=md['shapes_matrix_skin'].reshape(140,-1); bs=np.load(HJ+'bs_skin.npz'); up,lo=lips(md,bs)
    for a in sys.argv[3:]:
        x=wav(find(a))*mc['input_strength']; key=os.path.basename(a).split('.')[0]; t=time.time(); n=int(np.ceil(len(x)/16000*60)); pad=np.concatenate([np.zeros(4160,np.float32),x,np.zeros(8320,np.float32)]); C=[]
        for i in range(0,n,16):
            k=[int(round(j*16000/60)) for j in range(i,min(n,i+16))]; w=np.stack([pad[q:q+8320] for q in k])[:,None]; C.append(S.run(None,{'input':w,'emotion':np.repeat(em[None,None],len(k),0)})[0][:,0])
        C=np.concatenate(C); t1=time.time()-t; pose=post((C[:,:140]@SM).astype(np.float32),1/60,mc,md); sv=Solve(HJ+'bs_skin.npz',HJ+'bs_skin_config.json'); ref=md['neutral_skin'].reshape(-1).astype(np.float64); B=np.array([sv.rhs(p,ref) for p in pose]); W=np.array([sv(b) for b in B]); gap=np.array([p.reshape(-1,3)[up,1].min()-p.reshape(-1,3)[lo,1].max() for p in pose]); g0=float(md['neutral_skin'][up,1].min()-md['neutral_skin'][lo,1].max())
        np.savez_compressed(f'{od}/{key}.npz',w=W.astype(np.float32),names=np.array(sv.names),eyes=C[:,-4:],lip=gap,lip0=g0,fps=60,b=B.astype(np.float32)); print(f'{key} {len(x)/16000:.2f}s net {t1:.1f}s all {time.time()-t:.1f}s gap max {gap.max()*10:.1f} mm min {gap.min()*10:.1f}',flush=True)
