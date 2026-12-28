import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a="that is `tools/gpu/hsame.mjs`, `changed.py` and the blind judge."
assert s.count(a)==1
s=s.replace(a,"that is the three tools below and the blind judge.")
b="## How a chapter's upgrade uses it, when things ARE MEANT to change\n"
assert s.count(b)==1
s=s.replace(b,"""## THE SAME PICTURE, of any chapter

On a machine with the graphics card (`source /root/env.sh; export REAL_GPU=1`; `DESK=1` for the desktop's page). One build drawn twice is the same to the last level there, so whatever is told is a change:

- **Which seconds of which films?** `SMALL=3 ENC_DIST=<before> OUT=a node tools/gpu/hsame.mjs e2c4`, the same for the new build into `b`, then `python3 tools/gpu/changed.py a b`. Every film and ending played through, a small picture kept of every third of a second: a whole chapter in 40 s. It ends with the very line that shows the strongest moments at full size.
- **Is this very picture the same?** `ENC_DIST=<build> OUT=<folder> N=6 node tools/gpu/hsame.mjs e2c4 [A=12.3,20.1] [phase:line]`, then `python3 tools/gpu/hsame.py <folder A> <folder B>`: full size, pixel by pixel, bone by bone; films, endings, play as it begins, every phase. Both folders must have been asked for the same things.
- **The page itself** (title, credits, chapter list, bag, menu, question, card, and play from places he can walk to): `KEYS=e2c4 VIEW=phone OUT=<folder> node tools/gpu/sweep.mjs`, then the same `hsame.py`.

Without a card: `python3 -I tools/farm/farm.py film e2c4 --patch f.diff` (stills of films and endings, before and after, on GitHub's machines).

"""+b)
open(p,'w',encoding='utf-8').write(s); print('ok')
