S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'
t=open(S+'exam/exam-tools.patch',encoding='utf-8').read(); t+='' if t.endswith('\n') else '\n'; d=open(S+'hand/20-three-small-things.diff',encoding='utf-8').read(); open(S+'exam/exam-and-20.patch','w',encoding='utf-8').write(t+d); print(len(t),len(d))
