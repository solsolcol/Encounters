# mend44.py <folder>/ : hsame.mjs says something to the page first and asks it something last
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/gpu/hsame.mjs',[
("[EVAL=<file>: said instead of photographed] [OPTQ=<?opt=...>]\n","[EVAL=<file>: said instead of photographed] [OPTQ=<?opt=...>] [FIRST=<file>: said to the page once the chapter is open] [LAST=<file>: asked of it at the end, its answer written down]\n"),
("log(CH, 'open:', await p.evaluate(() => window.__enc.getState()));\n","log(CH, 'open:', await p.evaluate(() => window.__enc.getState())); if (process.env.FIRST) log('FIRST', await p.evaluate(js => String((0, eval)(js)), fs.readFileSync(process.env.FIRST, 'utf8')));\n"),
("log('DONE', n, 'pictures of', CH + ', page errors', errs);","if (process.env.LAST) log('LAST', await p.evaluate(js => String((0, eval)(js)), fs.readFileSync(process.env.LAST, 'utf8'))); log('DONE', n, 'pictures of', CH + ', page errors', errs);"),
])
