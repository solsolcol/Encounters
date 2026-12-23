import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'
src=open(S+'unroll.py').read(); src=src.replace("Kt,Ky=10,8; W,H=int(150*Kt),int((y1-y0)*1000*Ky)","Kt,Ky=20,20; W,H=int(150*Kt),int((y1-y0)*1000*Ky)")
exec(compile(src,'u','exec'))
