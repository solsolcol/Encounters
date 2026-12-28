"""phone54.py <a c_castlight.js>: whoever holds a phone up (c_yphone.js) has its screen's light on the face and none on the path; and three phones held up do not put out the ones that hang"""
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,w):
    global s
    if s.count(a)!=1: sys.exit(f'{w}: found {s.count(a)} times')
    s=s.replace(a,b)
if 'phoneUp54' in s: sys.exit('laid already')
rep("      const H = PHN54.list[i]; if (!H) return; const b = P.bone;","      const H = PHN54.list[i]; if (!H) return; if (P.phoneUp54) { const U = P.phoneUp54, c = U.c; H.k = !morning && P.group.visible ? 0.42 * v * H.br * U.on : 0; H.at[1] = -999; H.g[0] = c.x; H.g[1] = c.y; H.g[2] = c.z; H.on = 0; return; }      // (held up, c_yphone.js: its screen's light on the face of who holds it, none on the path)\n      const b = P.bone;",'phoneAt54')
rep("up = !!(DBM.lens && DBM.lens.some(q => q.visible));","up = !!(DBM.lens && DBM.lens.some(q => q.visible)) && !NINE.some(n => cast[n] && cast[n].phoneUp54);",'nightLight54')
open(p,'w',encoding='utf-8').write(s); print('phone54 laid')
