import sys
R=sys.argv[1]
p=R+'tools/filmcheck/plant.js'; s=open(p,encoding='utf-8').read(); a="(!C.from || window.__play.shows(p)), tall ="; assert s.count(a)==1
s=s.replace(a,"(!C.from || (window.__play.shows(p) && nigh(p.group.position.x, p.group.position.z))), tall ="); open(p,'w',encoding='utf-8').write(s); print('plant.js ok')
