import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=2)
for p in sys.argv[1:]:
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout; x=np.frombuffer(r,np.float32).copy(); x=x/max(1e-6,np.abs(x).max())*0.8
    seg,_=m.transcribe(x,beam_size=5,vad_filter=False,no_speech_threshold=0.6); t=[(round(s.start,1),round(s.end,1),s.text.strip(),'no-speech %.2f'%s.no_speech_prob,'logprob %.2f'%s.avg_logprob) for s in seg]
    print(p.split('/')[-1], t)
