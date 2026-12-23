# swap.py <lab>: the picture's newest code laid into the open lab, in place of what it booted with (the film's clock and frame go on calling the same object)
import sys, subprocess
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
s=open(S+'ag/bridge/parts/c_zzbridge.js',encoding='utf-8').read(); s=s[:s.index('    /* what the film asks for: begin, a frame at any second, end')]
js='(() => { const B = BRG.made; if (!B) return "no film open"; const T = B.T; B.free(); const mk = (() => { '+s+'\nreturn brMake; })(); const N = mk(T); for (const k of Object.keys(N)) B[k] = N[k]; return "swapped " + Object.keys(N).length; })()'
sys.path.insert(0,S); from ask import ask
import json; print(ask(sys.argv[1],'q',{'js':js},100)[:400]) if False else print(subprocess.run(['python3',S+'q.py',sys.argv[1],js],capture_output=True,text=True,env=dict(__import__('os').environ,LABHOME=S.rstrip('/'))).stdout[:500])
