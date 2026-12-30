import sys
p=sys.argv[1]; t=open(p,encoding='utf-8').read()
a="edit('masters/v32.0/sound/encode.py', ["
b="if os.path.isfile(os.path.join(T, 'masters/v32.0/sound/encode.py')): edit('masters/v32.0/sound/encode.py', ["
c="K = json.load(open(os.path.join(T, 'masters/v32.0/sound/picks.json')));"
d="KP = os.path.join(T, 'masters/v32.0/sound/picks.json'); K = json.load(open(KP)) if os.path.isfile(KP) else {};      # (a rented machine's lean copy has not the older recipe)\n"
if b not in t:
    assert t.count(a)==1 and t.count(c)==1; t=t.replace(a,b).replace(c+' ',d); open(p,'w',encoding='utf-8').write(t)
print('ok')
