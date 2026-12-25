# mend61.py <folder>/ : the manual's row says the whole question first
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('docs/WORKFLOW.md',[
("| is it the same picture | `tools/gpu/hsame.mjs` for each build, the SAME list of moments, the base twice, then `python3 tools/gpu/hsame.py <a> <b>`: every point, every bone. With `EVAL=tools/gpu/q/...` it asks instead:",
 "| IS IT ALL THE SAME? asked of every change to how things are drawn, in what order, or where they stand, before it goes anywhere | `BASE=<the build before> ENC_DIST=<the build> node tools/gpu/hsame.mjs <chapter>`: every film from first second to last, every ending, every phase of play with a look all round and at each of its marks, a phone AND a desktop, three pictures a second at full size (one point one level brighter is seen). It says THE SAME TO THE LAST POINT, or which seconds changed, how much and where (and what the build before moves by itself), or NOT PROVED where a page brought nothing back; its exit is 0, 1 or 3. Never chosen moments: build 219 went live on sixty that were the same to the point, and between two of them a corridor stood dark for two seconds on a desktop | about six minutes for the finale |\n"
 "| is anything set for one eye and read by another (a glass, the wet road, a second lens) | the same tool with `EVERY=1 FIRST=tools/gpu/q/eyes.js LAST=tools/gpu/q/eyes.last.js` (and `DESK=1` for the desktop): everything the picture is drawn with, held to what its own eye would have been given | five minutes a screen |\n"
 "| a few moments at full size, to be looked at | `tools/gpu/hsame.mjs <chapter> <film>=<seconds>` for each build, the SAME list of moments, the base twice, then `python3 tools/gpu/hsame.py <a> <b>`: every point, every bone. With `EVAL=tools/gpu/q/...` it asks instead:"),
])
