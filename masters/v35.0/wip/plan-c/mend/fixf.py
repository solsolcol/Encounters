import os
M=os.path.dirname(os.path.abspath(__file__))+'/finds.py'
s=open(M,encoding='utf-8').read()
s=s.replace(" (EYE5,NARROW+EYE5),\n","")
i=s.index("find('ch5-B-head'")
s=s[:i]+"find('ch5-0-phone','ch5','(the little helper the two phone shots of this chapter ask: by itself it changes nothing)',(EYE5,NARROW+EYE5))\nfind('ch4-0-phone','ch4','(the little helper the three phone shots of this chapter ask: by itself it changes nothing)',(EYE5,NARROW+EYE5))\nfor q,w in (('ch5-D-phone','ch5'),('ch5-A-phone','ch5'),('ch4-D-phone','ch4'),('ch4-B-phone','ch4'),('ch4-C-phone','ch4')): LATER[q]=w+'-0-phone'\n"+s[i:]
open(M,'w',encoding='utf-8').write(s)
m=os.path.dirname(M)+'/mk.py'; t=open(m,encoding='utf-8').read()
t=t.replace("F={}; NEED={}","F={}; NEED={}; LATER={}").replace("def lay(s,i):","NEED.update(LATER)\ndef lay(s,i):",1)
open(m,'w',encoding='utf-8').write(t)
