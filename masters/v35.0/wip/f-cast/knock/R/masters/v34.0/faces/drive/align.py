# align.py <out.json> <keys>: the script's own words laid on the take: the dictionary gives the sounds (CMUdict, free), the recogniser gives how likely each is in every 20 ms, and the best path gives each sound its time.
#   A sound a speaker leaves out (a dropped last t, an r after a vowel) may be passed over at a price; p b m f v never. What is not in the dictionary is told.
import sys,os,json,re,subprocess,numpy as np; F=os.path.dirname(os.path.abspath(__file__))+'/..'
DI={}
for l in open(F+'/src/dict/cmudict.dict',encoding='utf8'):
    w,*p=l.split('#')[0].split(); w=re.sub(r'\(\d+\)$','',w); DI.setdefault(w,p)
EXTRA={'khrap':'K HH R AA1 P','krap':'K R AA1 P','ka':'K AA1','khun':'K HH UH1 N','zavier':'Z EY1 V IY0 ER0','naga':'N AA1 G AH0','pho':'P HH OW1','thevada':'T EY0 V AH0 D AA1','lersi':'L ER1 S IY0','aaah':'AA1','ah':'AA1','namo':'N AH0 M OW1','tassa':'T AH1 S S AH0','bhagavato':'B AH0 G AH0 V AH1 T OW0','arahato':'AH0 R AH0 HH AH1 T OW0','sammasambuddhassa':'S AH0 M AA1 S AH0 M B UH1 D AH1 S AH0','samma':'S AH1 M AA0','sambuddhassa':'S AH0 M B UH1 D AH1 S AH0'}
A2E={'AA':'ɑː ɑ ɒ ɔ ɔː a','AE':'æ a ɐ','AH':'ə ɐ ʌ ɪ ᵻ','AO':'ɔː ɔ ɑː ɒ oː','AW':'aʊ','AY':'aɪ','EH':'ɛ e','ER':'ɚ ɜː ə ɜ','EY':'eɪ e','IH':'ɪ ᵻ i','IY':'iː i','OW':'oʊ əʊ ɔ o','OY':'ɔɪ','UH':'ʊ u','UW':'uː u ʊ','B':'b','CH':'tʃ','D':'d ɾ','DH':'ð d','F':'f','G':'ɡ','HH':'h ɦ','JH':'dʒ','K':'k','L':'l əl','M':'m m̩ mː','N':'n n̩','NG':'ŋ','P':'p pʰ','R':'ɹ ɚ r ɾ','S':'s','SH':'ʃ','T':'t ɾ ʔ','TH':'θ t','V':'v','W':'w','Y':'j','Z':'z s','ZH':'ʒ'}
RC={'AO':'ɔːɹ oːɹ','AA':'ɑːɹ','EH':'ɛɹ','IH':'ɪɹ','IY':'ɪɹ','UH':'ʊɹ'}
import unicodedata
def words(tx): tx=''.join(c for c in unicodedata.normalize('NFD',tx) if not unicodedata.combining(c)); return [w.strip("'") for w in re.findall(r"[a-z']+",re.sub(r'\[[^\]]*\]',' ',tx.lower().replace('’',"'"))) if w.strip("'")]
def script(tx):
    P=[]; miss=[]
    for w in words(tx):
        p=EXTRA[w].split() if w in EXTRA else DI.get(w) or DI.get(w.replace("'s",''))
        if not p: miss.append(w); continue
        P+=[(re.sub(r'\d','',q),q[-1]=='1',w) for q in p]
    return P,miss
def viterbi(lp,Ph,V):
    ids=[]; 
    for i,(p,st,w) in enumerate(Ph):
        c=A2E[p].split(); 
        if i+1<len(Ph) and Ph[i+1][0]=='R' and p in RC: c+=RC[p].split()
        ids.append([V[q] for q in c if q in V])
    E=np.stack([np.log(np.exp(lp[:,k]).sum(1)+1e-9) for k in ids],1); B=lp[:,0]; T,n=E.shape; NG=-1e9; pen=np.array([-40.0 if p in ('P','B','M','F','V') else -7.0 for p,_,_ in Ph])
    b=np.full(n+1,NG); b[0]=0; q=np.full(n,NG); bp=np.zeros((T,2*n+1),np.int32)      # b[i]: between i sounds done; q[i]: on sound i
    for i in range(n): b[i+1]=max(b[i+1],b[i]+pen[i])
    for t in range(T):
        nb=np.full(n+1,NG); nq=np.full(n,NG)
        for i in range(n+1):
            o=[(b[i],2*i)]+([(q[i-1],2*i-1)] if i>0 else []); s,f=max(o); nb[i]=s+B[t]; bp[t,2*i]=f
        for i in range(n):
            o=[(q[i],2*i+1),(b[i],2*i)]; 
            if i>0 and not set(ids[i])&set(ids[i-1]): o.append((q[i-1],2*i-1))
            s,f=max(o); nq[i]=s+E[t,i]; bp[t,2*i+1]=f
        for i in range(n):                                       # a sound left out
            if nb[i]+pen[i]>nb[i+1]: nb[i+1]=nb[i]+pen[i]; bp[t,2*i+2]=-(2*i)-1
        b,q=nb,nq
    s=2*n if b[n]>=q[n-1] else 2*n-1; hit={}; t=T-1
    while t>=0:
        while bp[t,s]<0: s=-(bp[t,s]+1)
        if s%2: hit.setdefault((s-1)//2,[]).append(t)
        s=bp[t,s]; t-=1
    return [(i,min(v),max(v),v[int(np.argmax([E[u,i] for u in v]))],float(np.exp(max(E[u,i] for u in v)))) for i,v in sorted(hit.items())]
if __name__=='__main__':
    import onnxruntime as ort; md='/home/user/phmodel'; so=ort.SessionOptions(); so.intra_op_num_threads=2; so.enable_cpu_mem_arena=False; S=ort.InferenceSession(md+'/model_quantized.onnx',so,providers=['CPUExecutionProvider']); V=json.load(open(md+'/vocab.json')); s=open('/home/user/Encounters/src/voicelines.js',encoding='utf8').read(); from lib import find; D={}
    for k in sys.argv[2:]:
        m=re.search(r'id:\s*"'+k+r'"(.*?)\n\s*\},?',s,re.S); tx=json.loads('"'+re.search(r'text:\s*"((?:[^"\\]|\\.)*)"',m.group(1)).group(1)+'"'); Ph,miss=script(tx); x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',find(k),'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32); y=np.concatenate([np.zeros(3200,np.float32),x,np.zeros(3200,np.float32)]); z=(y-y.mean())/np.sqrt(y.var()+1e-7); lg=S.run(None,{S.get_inputs()[0].name:z[None].astype(np.float32)})[0][0]; lp=lg-lg.max(1,keepdims=True); lp=lp-np.log(np.exp(lp).sum(1,keepdims=True)); hop=len(y)/len(lg)/16000
        R=viterbi(lp,Ph,V) if Ph else []; g=lambda j: round((j+0.5)*hop-0.2,3); P=[(Ph[i][0].lower(),g(c),round(pr,3),g(a),g(b),int(Ph[i][1]),Ph[i][2]) for i,a,b,c,pr in R]; D[k]={'dur':len(x)/16000,'p':P,'miss':miss}; print(k,'left out',len(Ph)-len(R),'of',len(Ph),'not in the dictionary',miss,'|',' '.join(f'{p[0]}@{p[1]:.2f}'+('?' if p[2]<0.2 else '') for p in P)[:700])
    json.dump(D,open(sys.argv[1],'w'),ensure_ascii=False)
