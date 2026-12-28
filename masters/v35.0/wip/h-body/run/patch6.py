# patch6.py <tree> : the older chapters' call: src/faces/stand.mjs, handed out as ctx.faces.stand
import sys,shutil,os
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/stand'; T=sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc'
def edit(p,pairs):
    s=open(T+'/'+p,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a); assert n==1,(p,n,a[:90]); s=s.replace(a,b)
    open(T+'/'+p,'w',encoding='utf-8').write(s)
shutil.copy(H+'/stand.mjs',T+'/src/faces/stand.mjs')
edit('src/faces/body.mjs',[("/* the trunk of a body, found once by the head it carries and the names every one of our rigs has */","export const restFor = (THREE, P, b) => { tools(THREE); return restOf(P, b); };      // (for a chapter that never kept its people's heads at rest: stand.mjs)\n/* the trunk of a body, found once by the head it carries and the names every one of our rigs has */")])
edit('src/faces/index.mjs',[("import { castOf } from './cast.mjs';","import { castOf } from './cast.mjs';\nimport { standOf } from './stand.mjs';"),("book, cast: castOf };","book, cast: castOf, stand: standOf };"),("     cast.mjs   a chapter's people and their faces:","     stand.mjs  the same body for a chapter whose people have no recorded face: weight on a leg, a breath before a line, a chest that goes with the head, a listener who nods (`ctx.faces.stand`)\n     cast.mjs   a chapter's people and their faces:")])
