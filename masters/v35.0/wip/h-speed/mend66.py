# mend66.py <folder>/ : the timing probe on a desktop's page
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/gpu/hsprof.mjs',[
("ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })",
 "ctx = await b.newContext(process.env.DESK ? { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })"),
("[SLOW=4] [DRAW=1] [PROF=1]","[SLOW=4] [DESK=1: a desktop's page, not a phone's] [DRAW=1] [PROF=1]"),
])
