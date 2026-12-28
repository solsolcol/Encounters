# word timings of the long lines, heard: each piece's break against the recogniser's own words
import json,re,subprocess,difflib,sys
from faster_whisper import WhisperModel
T='/tmp/claude-0/s/917798009212/scratchpad/ag/words/tree/'
packs=json.loads(subprocess.run(['node',T+'tools/said.mjs','--packs'],capture_output=True,text=True,cwd=T).stdout)
M=WhisperModel(sys.argv[1] if len(sys.argv)>1 else 'base.en',device='cpu',compute_type='int8',cpu_threads=3)
norm=lambda w: re.sub(r"[^a-z0-9']","",w.lower())
out={}; bad=0; seen=set()
for k,d in packs.items():
    for i,q in d.items():
        if q==1 or len(q)<=4 or i in seen: continue
        seen.add(i)
        at=q[2::2]; ps=q[3::2]
        import os
        f=T+f'assets/audio/{i}.mp3'
        if not os.path.exists(f): f=T+f'assets/audio-opus/{i}.ogg'
        import numpy as np; pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,dtype=np.int16).astype(np.float32)/32768
        seg,_=M.transcribe(pcm,language='en',word_timestamps=True,initial_prompt=' '.join(ps)[:200],beam_size=3)
        W=[(norm(w.word),w.start,w.end) for s in seg for w in s.words if norm(w.word)]
        tok=[]; ends=[]
        for p in ps:
            for w in p.split():
                n=norm(w)
                if n: tok.append(n)
            ends.append(len(tok))
        sm=difflib.SequenceMatcher(None,tok,[w[0] for w in W],autojunk=False); mp={}
        for a,b,n in sm.get_matching_blocks():
            for x in range(n): mp[a+x]=b+x
        row=[]
        for c,e in zip(at[1:],ends[:-1]):
            nx=next((mp[j] for j in range(e,min(e+3,len(tok))) if j in mp),None); pv=next((mp[j] for j in range(e-1,max(e-4,-1),-1) if j in mp),None)
            t=None
            if nx is not None and (e in mp): t=W[mp[e]][1]
            elif pv is not None: t=W[pv][2]
            row.append((c,None if t is None else round(t,2), None if pv is None else round(W[pv][2],2)))
        out[i]=row
        for c,t,pe in row:
            if t is None or abs(c-t)>0.35: bad+=1; print(k,i,q[1],'break',c,'heard next word at',t,'last word ends',pe,'|',' | '.join(ps)[:150])
json.dump(out,open('asr.json','w')); print(len(out),'lines',sum(len(r) for r in out.values()),'breaks',bad,'off by more than 0.35 s')
