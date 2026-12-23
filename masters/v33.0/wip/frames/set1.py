# set1.py: the first sitting: every finding's own moment on a phone, from the film's own (new) lens
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
L=[l.split() for l in """
O 2.9 O2.9
O 4.0 O4.0
O 9.0 O9.0
O 12.5 O12.5
O 26.0 O26.0
O 30.5 O30.5
O 32.8 O32.8
O 47.0 O47.0
K 4.4 K4.4
M 1.0 M1.0
M 9.0 M9.0
M 13.0 M13.0
MB 13.0 MB13.0
A 42 A42
A 50 A50
A 34 A34
A 141 A141
A 146 A146
A 170 A170
A 183 A183
A 186 A186
B 10 B10
B 26 B26
B 42 B42
B 74 B74
B 114 B114
B 130 B130
B 154 B154
C 30 C30
C 128 C128
C 142 C142
C 149 C149
C 152 C152
C 156 C156
D 26 D26
D 122 D122
D 170 D170
D 178 D178
D 186 D186
""".strip().split('\n')]
want=set(sys.argv[1:]); print(base()[:40])
for k,t,n in L:
    if want and n not in want: continue
    pic(k,float(t),n)
