# the walk: the finale's own way in on a machine that draws in software
import sys
p=sys.argv[1]+'walktest.mjs'; s=open(p,encoding='utf-8').read(); a="  await toPlay(p, 180000);\n"; assert s.count(a)==1
s=s.replace(a,"  await toPlay(p, 420000);                          // (24 Dec 2026: 180 s until then; the finale's street and rooms take longer than that to come on GitHub's machines, which draw in software: its walk was red there on every build, with nothing wrong in it)\n"); open(p,'w',encoding='utf-8').write(s); print('walktest waits')
