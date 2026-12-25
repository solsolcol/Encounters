import json,sys
d,scr=sys.argv[1:3]; J='/root/city/%s/in/'%d
json.dump(dict(shots=[dict(film='open',t=5,out='open-5')]),open(J+'1.json','w'))
js=open('/root/city/four/lab/hand.js').read()
json.dump(dict(js=js),open(J+'2.json','w'))
crop='300:420:300:600' if scr=='P' else '260:180:960:560'
json.dump(dict(shots=[dict(film='open',t=4.3,out='run',n=66,crop=crop)]),open(J+'3.json','w'))
