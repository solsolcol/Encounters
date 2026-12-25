# lam.py <out dir> <style 0..11> <key>... : LAM Audio2Expression (Apache-2.0) in plain numpy: wav2vec2-base, three convolutions round a speaking style, fifty-two sigmoids, 30 a second
import sys,os,re,time,math,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from tz import load; from lib import wav,find,F
from scipy.special import erf
def gelu(x): return (x*0.5*(1+erf(x/np.float32(math.sqrt(2))))).astype(np.float32)
def ln(x,w,b): m=x.mean(-1,keepdims=True); s=x.var(-1,keepdims=True); return (x-m)/np.sqrt(s+1e-5)*w+b
def conv(x,w,b=None,stride=1,pad=0):            # x (T,C) -> (T',O); w (O,C,k)
    if pad: x=np.concatenate([np.zeros((pad,x.shape[1]),x.dtype),x,np.zeros((pad,x.shape[1]),x.dtype)])
    k=w.shape[2]; n=(len(x)-k)//stride+1; o=np.zeros((n,w.shape[0]),np.float32)
    for j in range(k): o+=x[j:j+n*stride:stride][:n]@w[:,:,j].T
    return o if b is None else o+b
class Lam:
    def __init__(s,p):
        d=load(p)['state_dict']; s.d={k.replace('backbone.','',1):v.astype(np.float32) for k,v in d.items()}
        g=s.d['audio_encoder.encoder.pos_conv_embed.conv.weight_g']; v=s.d['audio_encoder.encoder.pos_conv_embed.conv.weight_v']; s.pw=g*v/np.sqrt((v**2).sum((0,1),keepdims=True))
    def __call__(s,x,style,frames):
        D=s.d; e='audio_encoder.'; h=conv(x[:,None],D[e+'feature_extractor.conv_layers.0.conv.weight'],stride=5); m=h.mean(0); v=h.var(0); h=gelu((h-m)/np.sqrt(v+1e-5)*D[e+'feature_extractor.conv_layers.0.layer_norm.weight']+D[e+'feature_extractor.conv_layers.0.layer_norm.bias'])
        for i in range(1,7): h=gelu(conv(h,D[e+f'feature_extractor.conv_layers.{i}.conv.weight'],stride=2))
        q=np.linspace(0,len(h)-1,frames); a=np.floor(q).astype(int); b=np.minimum(a+1,len(h)-1); f=(q-a)[:,None].astype(np.float32); h=h[a]*(1-f)+h[b]*f
        h=ln(h,D[e+'feature_projection.layer_norm.weight'],D[e+'feature_projection.layer_norm.bias'])@D[e+'feature_projection.projection.weight'].T+D[e+'feature_projection.projection.bias']
        P=np.concatenate([conv(h[:,g*48:(g+1)*48],s.pw[g*48:(g+1)*48],pad=64)[:-1] for g in range(16)],1)+D[e+'encoder.pos_conv_embed.conv.bias']; h=ln(h+gelu(P),D[e+'encoder.layer_norm.weight'],D[e+'encoder.layer_norm.bias'])
        for i in range(12):
            L=e+f'encoder.layers.{i}.'; p=lambda n: (h@D[L+f'attention.{n}.weight'].T+D[L+f'attention.{n}.bias']).reshape(len(h),12,64).transpose(1,0,2); q_,k_,v_=p('q_proj'),p('k_proj'),p('v_proj'); A=q_@k_.transpose(0,2,1)/8; A-=A.max(-1,keepdims=True); A=np.exp(A); A/=A.sum(-1,keepdims=True); o=(A@v_).transpose(1,0,2).reshape(len(h),768)@D[L+'attention.out_proj.weight'].T+D[L+'attention.out_proj.bias']
            h=ln(h+o,D[L+'layer_norm.weight'],D[L+'layer_norm.bias']); g=gelu(h@D[L+'feed_forward.intermediate_dense.weight'].T+D[L+'feed_forward.intermediate_dense.bias'])@D[L+'feed_forward.output_dense.weight'].T+D[L+'feed_forward.output_dense.bias']; h=ln(h+g,D[L+'final_layer_norm.weight'],D[L+'final_layer_norm.bias'])
        h=h@D['feature_projection.weight'].T+D['feature_projection.bias']; sv=D['identity_encoder.id_mlp.weight'][:,style,0]+D['identity_encoder.id_mlp.bias']; h=np.concatenate([h,np.repeat(sv[None],len(h),0)],1)
        for i in range(3):
            n=f'identity_encoder.first_net.conv_layers.{i}.'; r=conv(h,D[n+'residual_layer.0.weight'],D[n+'residual_layer.0.bias'],pad=1) if i==0 else h; h=np.maximum(ln(conv(h,D[n+'conv.weight'],D[n+'conv.bias'],pad=1),D[n+'norm.weight'],D[n+'norm.bias'])+r,0)
        for i in range(3): n=f'decoder.0.{i}.'; h=np.maximum(ln(conv(h,D[n+'conv.weight'],D[n+'conv.bias'],pad=1),D[n+'norm.weight'],D[n+'norm.bias']),0)
        return 1/(1+np.exp(-(h@D['output_proj.weight'].T+D['output_proj.bias'])))
def names():
    s=open(F+'/repo/lam/models/utils.py').read(); i=s.index('ARKitBlendShape'); return re.findall(r'"([A-Za-z]+)"',s[i:s.index(']',i)])
if __name__=='__main__':
    od,st=sys.argv[1],[int(q) for q in sys.argv[2].split(',')]; os.makedirs(F+'/'+od,exist_ok=True); M=Lam(F+'/src/hf/lam/pretrained_models/lam_audio2exp_streaming.tar'); N=names(); print(len(N),N[:8])
    for k in sys.argv[3:]:
        x=wav(k).astype(np.float32); n=math.ceil(len(x)/16000*30)
        for q in st:
            t=time.time(); W=M(x,q,n); u=(np.arange(int(np.ceil(len(x)/16000*60)))/60)*30; U=np.stack([np.interp(u,np.arange(n)+0.5,W[:,c]) for c in range(52)],1); np.savez_compressed(f'{F}/{od}/{k}'+(f'-s{q}' if len(st)>1 else '')+'.npz',w=U.astype(np.float32),raw=W.astype(np.float32),names=np.array(N),fps=60); print(k,'style',q,f'{len(x)/16000:.1f}s in {time.time()-t:.1f}s  jaw to {W[:,N.index("jawOpen")].max():.2f}  brow {np.ptp(W[:,N.index("browInnerUp")]):.2f} blink max {W[:,N.index("eyeBlinkLeft")].max():.2f}',flush=True)
