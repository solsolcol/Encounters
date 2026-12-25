import subprocess, numpy as np, sys, json
from faster_whisper import WhisperModel
V='/home/user/Encounters/masters/v33.0/voices/raw/'; m=WhisperModel('small.en',device='cpu',compute_type='int8',local_files_only=True)
def pcm(p,sr): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
for t in 'de':
    x=pcm(V+f'ch55b7_{t}.mp3',16000); s,_=m.transcribe(x,language='en',word_timestamps=True,beam_size=5,condition_on_previous_text=False,initial_prompt=None)
    W=[(w.word.strip(),round(float(w.start),2),round(float(w.end),2)) for g in s for w in g.words]; print(t,len(x)/16000,W)
