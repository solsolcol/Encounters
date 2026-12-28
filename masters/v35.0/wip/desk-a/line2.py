# line2.py <c_yfilm.js> : THE OTHER WAY TO MAKE THE TWO OF THEM FACE EACH OTHER AT THE DOORS (his pictures as they are live, his room and its window behind him; HER nearest picture taken from the other side of the line)
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:120]); s=s.replace(a,b)
r("BZ = [HX + 0.14, 1.54, dz - 0.80], in4","BZ = [HX - 0.05, 1.54, dz + 0.42], in4")
i=s.index("      /* (24 Dec 2026, a blind judge: \"he looks left and she looks left, so they do not face each other\")"); j=s.index("      const BZ = [HX + 0.14, 1.54, dz - 0.80], blow",i); s=s[:i]+s[j:]
r("const BZ = [HX + 0.14, 1.54, dz - 0.80], blow","const BZ = [HX - 0.05, 1.54, dz + 0.42], blow")
r("e: [BZ[0] + 0.14, BZ[1], BZ[2] + 0.10]","e: [BZ[0] + 0.14, BZ[1], BZ[2] - 0.05]")
i=s.index("        faceF(T.zv55k5 - 0.15, T.ch55k2 - 0.15, 'toHim', 'zavier', BZ,"); j=s.index('\n',i); s=s[:i]+"        faceF(T.zv55k5 - 0.15, T.ch55k2 - 0.15, 'toHim', 'zavier', BZ, [0.30, 0.37]),"+s[j:]
N="/* (24 Dec 2026, a blind judge: \"he looks left and she looks left, so they do not face each other\") from the side of the line between them that his own picture is taken from: he looks left in his, she right in hers (tools/lens/side.js reads it for every film) */ "
r("'close', 'cheryl', [FL9.x + 0.98, 1.50, dz - 0.36], [0.36, 0.48], { on: [T.ch55k2 + 2.6, T.ch55k2 + 5.6], s: [0.47, 0.63], e: [FL9.x + 0.84, 1.50, dz - 0.35] })","'close', 'cheryl', [FL9.x + 0.98, 1.50, dz + 0.36], [0.36, 0.48], { on: [T.ch55k2 + 2.6, T.ch55k2 + 5.6], s: [0.47, 0.63], e: [FL9.x + 0.84, 1.50, dz + 0.35] }, { side: [0.02, null] })")
r("        faceF(T.ch55k2 - 0.15, k2b, 'close', 'cheryl'","        "+N+"faceF(T.ch55k2 - 0.15, k2b, 'close', 'cheryl'")
r("'close', 'cheryl', [FL9.x + 0.90, 1.50, dz - 0.36], [0.37, 0.50], { on: [T[rep] + 1.4, T[rep] + 4.4], s: [0.48, 0.64], e: [FL9.x + 0.78, 1.50, dz - 0.35] })","'close', 'cheryl', [FL9.x + 0.90, 1.50, dz + 0.36], [0.37, 0.50], { on: [T[rep] + 1.4, T[rep] + 4.4], s: [0.48, 0.64], e: [FL9.x + 0.78, 1.50, dz + 0.35] }, { side: [0.02, null] })")      # (a phone: so near, her head is as wide as the picture: in the middle, not pushed to its edge)
open(p+'.t','w',encoding='utf-8').write(s); os.replace(p+'.t',p); print('line2 laid')
