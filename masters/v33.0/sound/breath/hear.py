import sys,glob,os,json,subprocess
import numpy as np
from faster_whisper import WhisperModel
W=os.path.dirname(os.path.abspath(__file__)); m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=2); R={}
for p in sorted(glob.glob(os.path.join(W,'fin','*.mp3'))):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout; x=np.frombuffer(raw,np.float32); x=np.concatenate([np.zeros(6400,np.float32),x,np.zeros(8000,np.float32)])
    segs,_=m.transcribe(x,language='en',beam_size=1,vad_filter=False,condition_on_previous_text=False); t=[(s.text.strip(),round(s.no_speech_prob,2),round(s.avg_logprob,2)) for s in segs]; n=os.path.basename(p)[:-4]; R[n]=t; print(n,t,flush=True)
json.dump(R,open(os.path.join(W,'heard-fin.json'),'w'),indent=1); print('HEAR_END')
