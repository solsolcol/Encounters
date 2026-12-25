import sys
R=sys.argv[1]
p=R+'tools/filmcheck/play.js'; s=open(p,encoding='utf-8').read(); a="move = (k, to) => { root.position[k] += to - at()[k]; root.updateWorldMatrix(true, true); };"; assert s.count(a)==1
s=s.replace(a,"move = (k, to) => { const d = to - at()[k], w = root.getWorldPosition(new TH.Vector3()); w[k] += d; if (root.parent) root.parent.worldToLocal(w); root.position.copy(w); root.updateWorldMatrix(true, true); };      // (only plant.js moves anybody: by the room's metres, whatever scale or turn they hang in)"); open(p,'w',encoding='utf-8').write(s); print('play.js ok')
