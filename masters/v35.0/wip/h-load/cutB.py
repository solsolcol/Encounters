# cutB.py <tree> : A BODY LANDS IN TWO BREATHS ON THE TITLE (25 Dec 2026, after M): its takes set up in one, set on the ground in the next: together they held a slow phone's page a quarter of a second. The text is a copied one (pinned/e5c1.js): turned round by the assembler's EDITS, as every such change is
from cutlib import *
A="const m = cloneSkinned(src), skins = [];"
a="Promise.all([parseOnce(key), parseOnce(o.cross.lap)]).then(([body, lap]) => { P.lapSrc = lap; return body; }) : parseOnce(key)).then(({ scene: src, animations }) => {"
a2=a.replace(".then(({ scene: src, animations }) => {",".then(async ({ scene: src, animations }) => {")
b="        if (P.hips && o.seat && o.seat.rise && skins[0] && skins[0].skeleton) riseCurve(P, o.seat.rise, skins);"
b2="        if (getState() === 'title') { await new Promise(r => setTimeout(r, 0)); if (!alive) return; }      /* (v34.0: on the title the page is given back here: set up and set on the ground in one breath, a body held a slow phone's page a quarter of a second. Anywhere else it is one breath, as ever) */\n"+b
f='src/chapters/e5/e5c5.js'; s=get(f); s=rep(s,a,a2); s=rep(s,b+"\n",b2+"\n"); put(f,s)
if os.path.exists(R+'masters/v33.0/assemble.py'):
    p=get('masters/v33.0/assemble.py'); i=p.index("\n]\n",p.index("EDITS = ["))
    q=lambda t: '"""'+t.replace("\\","\\\\")+'"""'
    p=p[:i]+"\n    # (v34.0, 25 Dec 2026) a body lands in two breaths on the title: the page is given back before its takes are set on the ground\n    ("+q(a)+",\n     "+q(a2)+"),\n    ("+q(b)+",\n     "+q(b2)+"),"+p[i:]
    put('masters/v33.0/assemble.py',p)
print('B laid')
