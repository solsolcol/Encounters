import json
p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam/p2/tools/net/allow/e3c1-voices.json'
w='one voice at a time (v5.30): his own first line of the morning ("Five in the morning, and the temple was already awake.") is said by the engine two seconds into play, and the auntie, pressed at once, began over it; she waits for him now, 2.5 s at the most, once, at the start of a fresh run'
open(p,'w',encoding='utf-8').write('[\n  '+json.dumps({"chapter":"e3c1","seg":"*","kind":"sound|line","who":"au1sell|au1hi","why":w},ensure_ascii=False)+'\n]\n'); print('row')
