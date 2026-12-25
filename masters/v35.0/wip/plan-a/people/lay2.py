# lay2.py <key> <cast.js> <declaration>: the declaration laid after its line, once
import sys,os
A={'e2c5':"    const ENC_TALK = ['Talk_with_Left_Hand_on_Hip', 'Talk_with_Left_Hand_Raised'];\n",'e3c5':"      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 1, armFix: { sh: 6, arm: 7 } });\n"}[sys.argv[1]]
s=open(sys.argv[2],encoding='utf-8').read(); d=open(sys.argv[3],encoding='utf-8').read(); assert s.count(A)==1,(sys.argv[1],s.count(A)); assert d.endswith('\n'); s=s.replace(A,A+d); open(sys.argv[2]+'.new','w',encoding='utf-8').write(s); os.replace(sys.argv[2]+'.new',sys.argv[2])
