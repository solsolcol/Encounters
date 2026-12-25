import sys
d=sys.argv[1]
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(d+'/V35.0-STANDARD.md',[
 ("- **K1** the net of all 25 chapters (tools/net, being made by L-NET: `node tools/net/net.mjs check <chapters>`, which runs K0 first): every film played on a fixed clock, ten times a second the lens, every body's joints, what moves, each light, each sound and caption; each phase, each thing pressed and what answers. Only the declared may differ.",
  "- **K1** the net of all 25 chapters (tools/net, its README: `node tools/net/net.mjs check <chapters>`; every build's own suite holds it by itself): every film played on a fixed clock, ten times a second the lens, every body's joints, what moves, each light, each sound and caption; each phase, each thing pressed and what answers. ONLY THE DECLARED MAY DIFFER: before its first line is changed a parcel lays its list, `tools/net/allow/<chapter>-<n>.json`: what it means to change, in which film or phase, who, in which seconds, by how much at the most, and WHY, a row each. Everything not on it is refused; what is GONE passes only by a row that names it (`\"sign\": \"gone\"`), beside the better thing that stands in its place. When it is live `write <chapter>` lays the lists by, with the build's number: the record of what was meant."),
 ("- **K5** the same picture to the pixel wherever nothing was declared: the other 24 chapters and this one's untouched films.",
  "- **K5** the same picture to the pixel wherever nothing was declared: the other 24 chapters and this one's untouched films (tools/net/README.md, \"The same picture\": `SMALL=3` hsame.mjs and changed.py say which seconds of which films a change touches, in 15 to 90 s a chapter; sweep.mjs the page itself)."),
])
ed(d+'/V35.0-ALL-CHAPTERS-PLAN.md',[
 ("6. **NOTHING BROKEN**: the inventory says nothing is missing;","6. **NOTHING BROKEN**: the inventory says nothing is missing; the net (tools/net) says that only what the parcel's own list declared has changed, a reason a row, everything else refused;"),
])
print('ok')
