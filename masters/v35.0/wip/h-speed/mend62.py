# mend62.py <folder>/ : the dark under the street's people is laid for the picture's own eye alone (219 let the wet road's lay it)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_worldx_life.js',[
("cam.getWorldDirection(f); const sh = PPL55.shade; let n = 0;\n",
 "cam.getWorldDirection(f); const sh = MIR.busy ? null : PPL55.shade; let n = 0;      // (25 Dec 2026, H-SPEED: the dark under them is laid for the picture's own eye alone. The card is handed a crowd's places as a drawing begins; from build 219 the wet road's picture is made inside the frame's, after that, and it laid the places of whoever ITS eye saw: for the first eight seconds of the opening one had none under their feet, and one lay where nobody stood. From under the road it is never seen)\n"),
])
