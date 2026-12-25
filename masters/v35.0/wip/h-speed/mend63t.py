# mend63t.py <folder>/ : FOR A MEASURE ALONE, never handed over: the width turned on and off by a switch (OPT.mirWide)
import sys
p=sys.argv[1]+'masters/v33.0/parts/b_world.js'; s=open(p,encoding='utf-8').read(); a="cam.fov = camera.aspect > 1 ? camera.fov : 50; cam.aspect = Math.max(1, camera.aspect);"; assert s.count(a)==2
s=s.replace(a,"{ const W = camera.aspect > 1 && !(window.__enc && window.__enc.opt && window.__enc.opt.mirWide === false); cam.fov = W ? camera.fov : 50; cam.aspect = W ? camera.aspect : 1; }"); open(p,'w',encoding='utf-8').write(s); print('switch laid')
