# nearer.py: the singles of parcel 2 a step nearer (24 Dec 2026, the blind judge of 199: "half of each close picture is shirt or wool"): sizes only, [a phone, a desktop]; run on my tree's c_yfilm.js
p='tree/masters/v33.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read(); n=0
def r(a,b):
    global s,n
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b); n+=1
# the opening's lobby and the ninth floor
r("'atHim', 'clerk', [LOB.x - 3.32, 1.62, LOB.z - 1.62], [0.13, 0.17]","'atHim', 'clerk', [LOB.x - 3.32, 1.62, LOB.z - 1.62], [0.18, 0.20]")
r("'her', 'cheryl', [DESK.x0 + 0.49, 1.55, LOB.z - 3.70], [0.21, 0.32]","'her', 'cheryl', [DESK.x0 + 0.49, 1.55, LOB.z - 3.70], [0.25, 0.33]")
r("'atHim2', 'clerk', [LOB.x - 3.22, 1.60, LOB.z - 5.32], [0.135, 0.18]","'atHim2', 'clerk', [LOB.x - 3.22, 1.60, LOB.z - 5.32], [0.19, 0.21]")
r("'her', 'cheryl', [DESK.x0 + 0.57, 1.545, LOB.z - 3.75], [0.24, 0.37]","'her', 'cheryl', [DESK.x0 + 0.57, 1.545, LOB.z - 3.75], [0.28, 0.37]")
r("'atHim2', 'clerk', [LOB.x - 3.26, 1.60, LOB.z - 5.28], [0.14, 0.175]","'atHim2', 'clerk', [LOB.x - 3.26, 1.60, LOB.z - 5.28], [0.20, 0.21]")
r("'her', 'cheryl', [FL9.x - 0.42, 1.50, dz6 + 2.35], [0.21, 0.30]","'her', 'cheryl', [FL9.x - 0.42, 1.50, dz6 + 2.35], [0.26, 0.32]")
r("'him', 'zavier', [FL9.x - 0.46, 1.55, dz - 2.25], [0.24, 0.34]","'him', 'zavier', [FL9.x - 0.46, 1.55, dz - 2.25], [0.28, 0.35]")
# the knock: each picture a step nearer than the last
r("'toHer', 'cheryl', BH, [0.18, 0.28]","'toHer', 'cheryl', BH, [0.23, 0.30]")
r("'toHim', 'zavier', BC, [0.18, 0.26]","'toHim', 'zavier', BC, [0.24, 0.29]")
r("'toHer', 'cheryl', BH, [0.21, 0.31]","'toHer', 'cheryl', BH, [0.27, 0.33]")
r("'toHim', 'zavier', BZ, [0.24, 0.35]","'toHim', 'zavier', BZ, [0.30, 0.37]")
# the exchange
r("'him', 'zavier', E6(5.50, 1.45, 2.12), [0.22, 0.33]","'him', 'zavier', E6(5.50, 1.45, 2.12), [0.28, 0.35]")
r("'her', 'cheryl', E6(4.78, 1.55, 0.85), [0.26, 0.38]","'her', 'cheryl', E6(4.78, 1.55, 0.85), [0.30, 0.39]")
r("'her', 'cheryl', E6(4.18, 1.61, 1.81), [0.27, 0.39], { on: [T.ch55m4 + 0.9, T.ch55m4 + 3.7], s: [0.33, 0.49]","'her', 'cheryl', E6(4.18, 1.61, 1.81), [0.30, 0.40], { on: [T.ch55m4 + 0.9, T.ch55m4 + 3.7], s: [0.39, 0.52]")
open(p+'.t','w',encoding='utf-8').write(s); import os; os.replace(p+'.t',p); print(n,'sizes')
