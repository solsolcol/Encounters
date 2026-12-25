import sys
p=sys.argv[1]+'invtest.mjs'; s=open(p,encoding='utf-8').read()
a="await hit(gear('hand')); await p.waitForTimeout(400);\nout.equipped = "
assert s.count(a)==1,s.count(a)
s=s.replace(a,"await hit(gear('hand')); await p.waitForTimeout(700);      // (longer than a mouse's double click, 500 ms: the next press is on this very box, and two within the time are a double click now however the browser counts them; at 400 it was one or not by the machine's speed)\nout.equipped = "); open(p,'w',encoding='utf-8').write(s); print('the bag test waits out a double click')
