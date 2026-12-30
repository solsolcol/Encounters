"""credit.py ph_name=uid8 ..: a free model used by the fill gets its row on the credits page (R326: the build refuses a file with none). The makers: /home/user/obja/credits.json (tools/stage/find, fetch)."""
import json, sys; R = __file__.rsplit('/masters/', 1)[0] + '/'; C = json.load(open('/home/user/obja/credits.json')); p = R + 'src/props/credits.json'; J = json.load(open(p)); have = {f for m in J['models'] for f in m['files']}
for a in sys.argv[1:]:
    f, u = a.split('='); c = C[u]
    if f in have: continue
    assert 'Non' not in c['licence'] and 'NoDeriv' not in c['licence'], c
    J['models'].append({'title': c['title'].strip(), 'by': c['by'], 'url': 'https://sketchfab.com/3d-models/model-' + c['uid'], 'licence': 'CC BY 4.0' if c['licence'] == 'CC Attribution' else c['licence'], 'files': [f]}); print('credited', f, c['title'], 'by', c['by'])
s = open(p, encoding='utf-8').read(); ind = 1 if '\n "' in s else 2 if '\n  "' in s else None
json.dump(J, open(p, 'w', encoding='utf-8'), indent=ind, ensure_ascii=False)
