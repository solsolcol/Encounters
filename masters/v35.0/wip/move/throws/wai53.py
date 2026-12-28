#!/usr/bin/env python3
"""wai53.py <a copy of the project> : HE GREETS THE LITTLE HOUSE WITH A TRUE WAI, in the hotel's opening (MOVE, 28 Dec 2026). Lays: the part c_zzbhands.js (his ways are left as they are); the three pictures of it opened so that his hands are in them, phone and desktop (z_shots.js: 5.91 his face from beside the table; 9.0 the side, on both pages); and his near body with its hands mended (assets/p55zavn.glb: 686 triangles of his hands
lay across two pieces of the paint and wore black specks, seen as he holds them up to a phone's near lens; tools/bodynear.mjs does not make them any more, masters/v35.0/him/near.sh makes the file). Run again it lays only what is missing"""
import sys,os,shutil
R=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__)); say=[]
D=os.path.join(R,'masters/v31.0/parts'); n=os.path.join(D,'c_zzbhands.js'); shutil.copy(os.path.join(H,'c_zzbhands.js'),n+'.new'); os.replace(n+'.new',n); say.append('his hands: laid'); p=os.path.join(D,'z_shots.js'); s=open(p,encoding='utf-8').read()
def rep(old,new,w):
    global s
    if new in s: say.append(w+': there'); return
    if s.count(old)!=1: raise SystemExit(f'{w}: that picture is another one now ({s.count(old)})')
    s=s.replace(old,new); say.append(w+': laid')
rep("at: [[X + 3.348, 1.53, LZ + 4.75], [X + 3.375, 1.565, LZ + 4.705]], fov: [40, 30],","at: [[X + 3.384, 1.505, LZ + 4.692], [X + 3.375, 1.505, LZ + 4.705]], fov: [42, 31],",'5.91, his face')
rep("wide: [X + 0.90, 1.60, LZ + 5.05], at: [X + 3.35, 1.774, LZ + 4.575], to: { at: [X + 3.35, 1.774, LZ + 4.745] }, starts: 2.05, ends: 3.0, fov: 30,","wide: [X + 0.90, 1.46, LZ + 5.05], at: [X + 3.35, 1.49, LZ + 4.61], to: { at: [X + 3.35, 1.55, LZ + 4.69] }, starts: 2.05, ends: 3.0, fov: 34,",'9.0, the phone')
rep("wide: [X + 1.10, 1.60, LZ + 5.05], at: [X + 3.35, 1.65, LZ + 4.62], fov: 24.5,","wide: [X + 1.10, 1.50, LZ + 5.05], at: [X + 3.35, 1.47, LZ + 4.52], fov: 25,",'9.0, the desktop')
a="/* (HIS HANDS ARE UNDER THE PICTURE ON BOTH PAGES: before his chest and forward they tell nobody a wai (R17; MAIN, 28 Dec 2026). An upright page ends at 0.89 of the canvas, not at the words. It stands nearer there, his bowed head beside the marigolds; and as he lifts it the lens goes with him) */"
b="/* (HIS WAI IS IN THE PICTURE ON BOTH PAGES since it is a true one (c_zzbhands.js; MAIN, 28 Dec 2026): from the side, palms together, the thumbs at the tip of his nose, his head bowed to them, the garlands before him. An upright page ends at 0.89 of the canvas. As he lifts his head his hands go down, and the lens goes with his eyes) */"
if a in s: s=s.replace(a,b)
s=s.replace("his head is down before it for a breath, his hands before his chest under the picture, the smoke of its incense goes up between them;","his palms together, his head bowed to them for a breath, the smoke of its incense goes up between them;")
open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p)
g=os.path.join(R,'assets/p55zavn.glb'); shutil.copy(os.path.join(H,'../nearhands/p55zavn.glb'),g+'.new'); os.replace(g+'.new',g); t=os.path.join(R,'tools/bodynear.mjs')
if os.path.exists(t): shutil.copy(os.path.join(H,'../nearhands/bodynear.mjs'),t+'.new'); os.replace(t+'.new',t)
shutil.copy(os.path.join(H,'../kit/wai.mjs'),os.path.join(R,'tools/wai.mjs')); print('; '.join(say)+'; his near body: laid')
