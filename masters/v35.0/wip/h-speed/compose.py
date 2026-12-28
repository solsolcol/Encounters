# compose.py <set folder> <mend.py ...> : a set made of my mends as they are (each edit by unique words), with the common lay.py beside it
import os,shutil,sys
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'; O=sys.argv[1]; os.makedirs(O,exist_ok=True); FL=sorted((os.path.relpath(os.path.join(d,f),O),os.path.relpath(os.path.join(d,f),O+'/files')) for d,_,fs in os.walk(O+'/files') for f in fs if '__pycache__' not in d); out=['# edits.py : read by lay.py. Each: the old words (found exactly once) and the new\nFILES = '+repr(FL)+'\n']
for m in sys.argv[2:]:
    t=open(S+m,encoding='utf-8').read(); i=t.index('\nedit('); out.append('# '+t.split('\n')[0].split(' : ',1)[-1]+t[i:])
open(O+'/edits.py','w',encoding='utf-8').write('\n'.join(out)); shutil.copyfile(S+'setBC/lay.py',O+'/lay.py'); print(O.split('/')[-1],'composed')
