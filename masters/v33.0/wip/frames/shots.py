# shots.py [asp]: every film's shots with their times and who each holds, kept in shots.json (the clocks move as lines and walks change: a picture is asked for by film and shot, never by a second)
import sys,json,os; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); import cuts as C
from lp import *
F_='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames/'
base(); print(put(LAB,C.JS,200)[:60],flush=True); out={}
films=['O','K','KB','M','MB','A','B','C','D','A:P','A:X','B:X','D:P']
asp=float(sys.argv[1]) if len(sys.argv)>1 else 0.462
for k in films:
    out[k]=C.cuts(k,asp,0.2); json.dump(out,open(F_+'shots%s.json'%('' if asp<1 else '-desk'),'w'))
