import sys
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
d=sys.argv[1]
ed(d+'/still.mjs',[
 ("line = []; let at = 0;","line = []; let at = 0, sky = 0; window.__sky = () => sky;"),
 ("turn = () => { const now = Date.now(); if (line.length && line[0].go && now - at > 6 && !flying()) { const e = line.shift(); at = now; s = e.seed; e.go(); }","turn = () => { const now = Date.now(); let k = line.findIndex(e => !e.late); if (k < 0 && now - at > 1500) k = 0; if (line.length && k >= 0 && line[k].go && now - at > 6 && !flying()) { const e = line.splice(k, 1)[0]; at = now; s = e.seed; sky--; e.go(); }"),
 ("const e = { seed: h | 0, go: null }; line.push(e);","const e = { seed: h | 0, go: null, late: !!(window.__late && new RegExp(window.__late).test(n)) }; line.push(e); sky++; if (line.length === 1) at = Date.now();"),
 ("for (let i = 1; i < 6000 && E.loads && E.loads().pending; i++)","for (let i = 1; i < 6000 && ((E.loads && E.loads().pending) || window.__sky()); i++)"),
 ("await p.addInitScript(INIT);","if (process.env.LATE) await p.addInitScript(l => { window.__late = l; }, process.env.LATE); await p.addInitScript(INIT);"),
 ("   [CHFILE=<a chapter's file in its place>] [SWAP=<asset>=<file>,...] [OPTQ=<?opt=...>] */","""   [CHFILE=<a chapter's file in its place>] [SWAP=<asset>=<file>,...] [OPTQ=<?opt=...>]
   IS IT ONLY THE ORDER IN WHICH THE FILES LAND? A build that asks for its files in another order gives its paints other numbers, and two leaves at one depth are then drawn the other way about: a few pixels, nobody's fault (H-LOAD, 25 Dec 2026). LATE='tree2' (words of a file's name, | between several) lets those files land last: when
   the OLD build so drawn gives the new one's picture to the bit, that is all it was. */"""),
])
print('ok')
