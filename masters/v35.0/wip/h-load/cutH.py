# cutH.py <tree> : (last, after V) A MACHINE THAT DRAWS WITHOUT A CHIP DOES NONE OF THE TITLE'S WORK (25 Dec 2026: there one piece of it held the page 40 seconds); and the title's card is fitted once more in the task its logo lands in
from cutlib import *
s=get('src/main.js')
s=rep(s,"lost: false, battery: false };\n","lost: false, battery: false, soft: null };\n")
s=rep(s,"const titleMay = () => !(thrift.low || thrift.lost || thrift.battery);\n","""/* (and one whose graphics are drawn by its processor, no chip at all: every drawing there holds the page for seconds. `?opt=softWarm:1`: a test's word that it wants the work done there all the same) */
const chipSoft = () => { if (thrift.soft === null) { let n = ''; try { const gl = renderer.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); n = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''); } catch { /* a lost context: asked, and thrift.lost says no */ } thrift.soft = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n); } return thrift.soft; };
const titleMay = () => !(thrift.low || thrift.lost || thrift.battery || (!OPT.softWarm && chipSoft()));
""")
i=s.index('\nconst OPT = {')+1; j=s.index('\n',i); l=s[i:j]; assert l.endswith(' };') and 'softWarm' not in l; s=s[:i]+l[:-3]+', softWarm: false };'+s[j:]
s=rep(s,"      cv.getContext('2d').drawImage(bmp, 0, 0);\n      bmp.close?.();\n    }).catch(giveUp);\n","      cv.getContext('2d').drawImage(bmp, 0, 0);\n      bmp.close?.(); winFitAll();      // (25 Dec 2026: the title's card has another height with it: fitted in the same task, or it moved a second time at whatever next touched the page's body)\n    }).catch(giveUp);\n")
put('src/main.js',s); print('H laid')
