# the engine's part of H-OWED's patch 8 (the sound asked for and in no pack) goes with parcel 1, the rest with parcel 2
import re,sys
s=open(sys.argv[1],encoding='utf-8').read(); H=re.split(r'(?m)^(?=diff --git )',s); A=[h for h in H if h.startswith('diff --git a/src/main.js')]; B=[h for h in H if h.startswith('diff --git') and h not in A]
open(sys.argv[2],'w',encoding='utf-8').write(''.join(A)); open(sys.argv[3],'w',encoding='utf-8').write(''.join(B))
