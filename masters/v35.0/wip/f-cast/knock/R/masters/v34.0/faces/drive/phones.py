# phones.py <out.json> <key or file>... : each take's sounds and their times (wav2vec2, espeak's symbols, 20 ms a frame), the way tools/face/liptrack.py reads them, plus the frame-by-frame chance of a lips-shut sound (p b m)
import sys,os,json,subprocess,numpy as np,onnxruntime as ort
md='/home/user/phmodel'; so=ort.SessionOptions(); so.intra_op_num_threads=2; S=ort.InferenceSession(md+'/model_quantized.onnx',so,providers=['CPUExecutionProvider']); V={v:k for k,v in json.load(open(md+'/vocab.json')).items()}
def find(a): return a if os.path.exists(a) else next((x for x in (f'/home/user/Encounters/assets/audio-opus/{a}.ogg',f'/home/user/Encounters/assets/audio/{a}.mp3') if os.path.exists(x)),None)
BIL={'p','b','m','pʰ','ph','bʲ','mʲ','pʲ','m̩','mː','pː','bː'}; LAB={'f','v','fʲ','vʲ','ʋ','pf'}
out=sys.argv[1]; D=json.load(open(out)) if os.path.exists(out) else {}
for a in sys.argv[2:]:
    f=find(a); key=os.path.basename(a).split('.')[0]; x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    y=np.concatenate([np.zeros(3200,np.float32),x,np.zeros(3200,np.float32)]); z=(y-y.mean())/np.sqrt(y.var()+1e-7); lg=S.run(None,{S.get_inputs()[0].name:z[None].astype(np.float32)})[0][0]
    pr=np.exp(lg-lg.max(1,keepdims=True)); pr/=pr.sum(1,keepdims=True); hop=len(y)/len(lg)/16000; ids=lg.argmax(1); P=[]; prev=-1
    for i,k in enumerate(ids):
        if k!=prev and k>3 and V[int(k)]!='|': P.append([V[int(k)],i,float(pr[i,k]),i])
        elif k==prev and k>3 and P and pr[i,k]>P[-1][2]: P[-1][2]=float(pr[i,k]); P[-1][3]=i
        prev=k
    P=[(p,round((j+0.5)*hop-0.2,3),round(c,3)) for p,_,c,j in P]; D[key]={'dur':len(x)/16000,'p':P}
    print(key,f'{len(x)/16000:.2f}s',' '.join(f'{p}@{t:.2f}' for p,t,c in P))
json.dump(D,open(out,'w'),ensure_ascii=False)
