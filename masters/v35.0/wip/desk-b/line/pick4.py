import importlib.util, sys, json
R='/home/user/Encounters/masters/v33.0/voices/'; sys.argv=['pick.py']; p=importlib.util.spec_from_file_location('pick',R+'pick.py'); P=importlib.util.module_from_spec(p); sys.dont_write_bytecode=True; p.loader.exec_module(P)
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8',local_files_only=True); T="[tired] Can we just stay down here for a while? I don't want to go back up to any room until it's bright."; O={}
for k in 'fgh': O[k]=P.measure(m,sys.path[0]+'/x' if 0 else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/line/raw/ch55c4_%s.mp3'%k,T); print(k,json.dumps(O[k]),flush=True)
json.dump(O,open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/line/pick4.json','w')); print('PICK_DONE')
