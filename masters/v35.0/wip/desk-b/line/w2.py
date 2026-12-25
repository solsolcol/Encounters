import subprocess, numpy as np, sys
from faster_whisper import WhisperModel
V='/home/user/Encounters/masters/v33.0/voices/raw/'; m=WhisperModel('small.en',device='cpu',compute_type='int8',local_files_only=True)
for f in sys.argv[1:]:
    p=f if '/' in f else V+f; x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32); s,_=m.transcribe(x,language='en',word_timestamps=True,beam_size=5,condition_on_previous_text=False); W=[(w.word.strip(),round(float(w.start),2),round(float(w.end),2)) for g in s for w in g.words]; print(f.split('/')[-1],round(len(x)/16000,2),W)
