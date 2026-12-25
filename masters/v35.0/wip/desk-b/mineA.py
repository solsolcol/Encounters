import os
import sys,os
R=sys.argv[1]
def ed(p,prs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in prs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    t=R+p+'.n'; open(t,'w',encoding='utf-8').write(s); os.chmod(t,os.stat(R+p).st_mode); os.replace(t,R+p)
ed('src/main.js',[
 ("shared pack and the playing chapter's own are both here: until then a sound is late, not missing */\nconst sndGone","shared pack and the playing chapter's own are both here: until then a sound is late, not missing. (Chapter 1's opening line is a file of its own, in no pack by design: asked for here only while that file is on its way. And a page whose shared pack came EMPTY has been made deaf on purpose, the motion check's: nothing is missing there) */\nconst sndGone"),
 ("if (!sndGone.has(name) && packNames[''] && packNames[CH_KEY]) {","if (!sndGone.has(name) && packNames[''] && packNames[''].length && packNames[CH_KEY] && !(HOSTED ? ASSET_MAP[name] : EMBED[name])) {"),
])

# MAIN's question on the hidden bones: what is hung on one of them later shows them again by itself
ed('masters/v33.0/parts/b_worldx_life.js',[
 ("if (!hung) q.visible = false; } });      // (v34.0: bones draw nothing, and the drawing went through all of them looking for something to draw: 66 a person, every pass)",
  "if (!hung) { q.visible = false; q.traverse(c => { if (c.isBone) c.add = hangOn; }); } } });      // (v34.0: bones draw nothing, and the drawing went through all of them looking for something to draw: 66 a person, every pass. A hidden bone hides whatever hangs on it, and nothing does today; whatever is hung there later shows them again by itself: hangOn)"),
 ("    function lifeFar(m, src) {","    const hangOn = function (...o) { if (o.some(q => q && !q.isBone)) { let r = this; while (r.parent && r.parent.isBone) r = r.parent; r.visible = true; } return THREE.Object3D.prototype.add.apply(this, o); };      // (a bone's own `add`, attach goes through it too)\n    function lifeFar(m, src) {"),
])

# the morning street's paints, read wherever the street hangs (24 Dec 2026, DESK B)
_p=sys.argv[1]+'masters/v33.0/parts/b_world.js'; _s=open(_p,encoding='utf-8').read()
def _one(a,b):
    global _s; assert _s.count(a)==1,(a[:80],_s.count(a)); _s=_s.replace(a,b)
_one("    function nightLit() { const inS = new Set(), out = new Set(); gL.traverse(o => { if (!o.material","    /* (24 Dec 2026, DESK B, found by every film held against the build before, second by second: ending C's morning street up to 40 levels darker, its signs lit for the night, whenever the first morning of the sitting came while the lens was in a room. The street hangs under that\n       room then, not in the lobby's world, and of its 181 paints 8 were found, once and for good: it is read wherever it hangs) */\n    function nightLit() { const inS = new Set(), out = new Set(), read = (o) => { if (!o.material")
_one("m.color) (st ? inS : out).add(m); });\n","m.color) (st ? inS : out).add(m); }; gL.traverse(read); if (gLs.parent !== gL) gLs.traverse(read);\n")
open(_p+'.n','w',encoding='utf-8').write(_s); os.replace(_p+'.n',_p); print('the morning street in')
