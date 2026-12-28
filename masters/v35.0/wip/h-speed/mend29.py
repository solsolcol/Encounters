# mend29.py <folder>/ : one picture serves every glass: asked for ahead by one glass a drawing, and a glass whose own is not in it draws its own
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_world.js',[
("    const MIR = { busy: false, n: 0, list: [], warmed: false, whole: false, part: null, sz: new THREE.Vector2(),\n",
 "    const MIR = { busy: false, n: 0, list: [], warmed: false, whole: false, part: null, sz: new THREE.Vector2(), asked: null, askedAt: -1, holds: null,\n"),
("        glass.visible = true; MIR.busy = false; MIR.n++;\n","        glass.visible = true; MIR.busy = false; MIR.n++; MIR.holds = glass;\n"),
("      glass.onBeforeRender = () => {}; askFirst(glass, draw);      // (its own hook stays, empty: whatever has one is left out of the soft focus's depth)\n",
 "      /* (H-SPEED: ONE PICTURE SERVES EVERY GLASS (MIR.rt), each made as its glass's turn came. Asked for before the frame, two glasses in one lens (a desktop's, at 21 s of the mirror's film) would both show the last one asked for. So one glass a drawing asks ahead; and a glass at its own turn makes its picture there and then, as it always did, unless the one in it is its own, made for this very drawing) */\n      askFirst(glass, (r, sc, cam) => { if (MIR.asked !== null && MIR.askedAt === r.info.render.frame) return; const n = MIR.n; draw(r, sc, cam); if (MIR.n !== n) { MIR.asked = glass; MIR.askedAt = r.info.render.frame; } });\n      glass.onBeforeRender = (r, sc, cam) => { if (MIR.busy) return; const mine = MIR.asked === glass && MIR.askedAt === r.info.render.frame && MIR.holds === glass; if (!mine) draw(r, sc, cam); else MIR.asked = null; };\n"),
])
