import os
H=os.path.dirname(os.path.abspath(__file__))+'/edits/'
def ed(f,prs):
    s=open(H+f,encoding='utf-8').read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(H+f,'w',encoding='utf-8').write(s)
ed('e4c4-four.py',[
("fp: 56, fd: 52 },\\n          { t: E.ph + 0.4, name: 'pho', eye: A_EYE[1], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 46, fd: 42 },\\n          { t: E.close, name: 'pho', eye: A_EYE[1], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 46, fd: 42 }\\n\",","fp: 56, fd: 52 },\\n\","),
("          { t: E.ph + 0.4, name: 'pho', eye: A_BACK, at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 43, fd: 39 },\n          { t: E.close, name: 'pho', eye: A_BACK, at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 43, fd: 39 }\n",""),
("          { t: E.rise + 3.5, name: 'her', eye: A_BACK, at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 55, fd: 50 },","          { t: E.rise + 3.5, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 56, fd: 50 },"),
("          { t: E.ph - 0.6, name: 'her', eye: A_BACK, at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 55, fd: 50 },","          { t: E.ph - 0.6, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 56, fd: 50 },"),
])
