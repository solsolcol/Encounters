# her phone and the steel napkin box keep their whole shapes: drawn from few triangles a shining thing bends its reflections (her phone in ending D, 175.7 to 183 s, looked at full size). Both rows had an old name since 23 Dec 2026 and so were drawn whole in the live build
import sys,json
p=sys.argv[1]+'masters/v33.0/props/cuts.json'; s=open(p,encoding='utf-8').read()
for a in (' {"key": "w55handset", "file": "assets/w55handset.glb", "shares": [0.12, 0.04], "min": 1000, "gloss": 2},\n',' {"key": "w55napkin", "file": "assets/w55napkin.glb", "shares": [0.12, 0.04], "min": 1000, "gloss": 2},\n'):
    assert s.count(a)==1; s=s.replace(a,'')
json.loads(s); open(p,'w',encoding='utf-8').write(s); print('her phone and the napkin box are drawn whole')
