import sys
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
d=sys.argv[1]
ed(d+'/still.mjs',[
 ("line = []; let at = 0;","line = []; let at = 0, sky = 0; window.__sky = () => sky;"),
 ("const e = line.shift(); at = now; s = e.seed; e.go(); }","const e = line.shift(); at = now; s = e.seed; sky--; e.go(); }"),
 ("const e = { seed: h | 0, go: null }; line.push(e);","const e = { seed: h | 0, go: null }; line.push(e); sky++;"),
 ("for (let i = 1; i < 6000 && E.loads && E.loads().pending; i++)","for (let i = 1; i < 6000 && ((E.loads && E.loads().pending) || window.__sky()); i++)"),
 ("  const ch = new MessageChannel(), q = [];","""  /* (SORT=1: what stands at one depth is drawn by its place and its shape, not by the number it was given when it was made) */
  const byPlace = () => { const R = window.__enc && window.__enc.renderer; if (!window.__sort || !R || R.__placed) return; R.__placed = true; const sig = (x) => { const e = x.object.matrixWorld.elements, g = x.geometry; return [e[12], e[13], e[14], g.attributes.position ? g.attributes.position.count : 0, g.index ? g.index.count : 0, x.group ? x.group.start : 0]; }, tie = (a, b) => { const p = sig(a), q = sig(b); for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) return p[i] - q[i]; return a.id - b.id; };
    R.setOpaqueSort((a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.z - b.z || tie(a, b)); R.setTransparentSort((a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || b.z - a.z || tie(a, b)); };
  const ch = new MessageChannel(), q = [];"""),
 ("const frame = (dt) => { vt += dt;","const frame = (dt) => { byPlace(); vt += dt;"),
 ("await p.addInitScript(INIT);","if (process.env.SORT) await p.addInitScript(() => { window.__sort = true; }); await p.addInitScript(INIT);"),
 ("   [CHFILE=<a chapter's file in its place>] [SWAP=<asset>=<file>,...] [OPTQ=<?opt=...>] */","""   [CHFILE=<a chapter's file in its place>] [SWAP=<asset>=<file>,...] [OPTQ=<?opt=...>]
   A FEW PIXELS DIFFER, AND NOTHING WAS CHANGED THERE? Draw both builds again with SORT=1: things at one depth are then drawn by their place, not by the number each was given when it was made. The same now: only the order in which things are made has changed (a file asked for sooner), and that is nobody's fault. */"""),
])
print('ok')
