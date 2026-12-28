import sys,subprocess,numpy as np; from faster_whisper import WhisperModel
m=WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=2)
for n in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',n,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
    s,i=m.transcribe(a,beam_size=5,vad_filter=False,condition_on_previous_text=False); s=list(s); print(n.split('/')[-1],'|',' / '.join('%s (no speech %.2f, sure %.2f)'%(q.text.strip(),q.no_speech_prob,q.avg_logprob) for q in s) or '(nothing)',flush=True)
