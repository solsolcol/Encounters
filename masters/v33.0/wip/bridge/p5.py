B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
# the dust and the sparks: their size is a number of GLSL's own kind
s=s.replace("' + size.toFixed(2) + '","' + size + '") if "' + size.toFixed(2) + '" in s else s
rep("const fly = (n, box, vert, col, size) => {","const fly = (n, box, vert, col, size0) => { const size = size0.toFixed(2);")
# the way in to the telephone: near it sooner, then hardly moving
rep("[FN + 0.35, 8.2], [FN + 0.8, 3.4], [FN + 1.6, 1.7], [FN + 3.0, 0.95], [FN + 5.0, 0.42], [FN + 7.0, 0.17], [FN + 9.0, 0.08], [T.cut, 0.05], [T.end + 1, 0.03]]","[FN + 0.35, 8.2], [FN + 0.8, 3.2], [FN + 1.4, 1.35], [FN + 2.2, 0.62], [FN + 3.2, 0.30], [FN + 4.4, 0.155], [FN + 6.0, 0.075], [FN + 8.0, 0.045], [T.cut, 0.034], [T.end + 1, 0.02]]")
rep("[FN + 0.6, 74], [FN + 3, 56], [FN + 7, 43], [T.cut, 38]]","[FN + 0.6, 74], [FN + 2.4, 54], [FN + 4.6, 44], [FN + 8, 40], [T.cut, 37]]")
rep("[FN + 0.6, 62], [FN + 3, 44], [FN + 7, 33], [T.cut, 28]]","[FN + 0.6, 62], [FN + 2.4, 41], [FN + 4.6, 31], [FN + 8, 27], [T.cut, 25]]")
# a room's window a long way behind it, out of focus: so there is somewhere for it to lie
rep("DI.push([0, 0.0452, 0.0078, 0.52, -1, -9, 0.16, 0.95, 0.50]);","DI.push([0, 0.0452, 0.0078, 0.52, -1, -9, 0.16, 0.95, 0.50]);\n        const BK = [], rb = rng(55761); for (let i = 0; i < 26; i++) { const q = rb(), w = rb(), c = w < 0.50 ? [0.62, 0.78, 1.0] : w < 0.72 ? [0.80, 0.90, 1.0] : w < 0.84 ? [0.30, 0.85, 0.80] : w < 0.93 ? [1.0, 0.30, 0.26] : [1.0, 0.72, 0.62]; BK.push([-1.15 + 2.75 * rb() * (0.6 + 0.4 * q), 0.05 + 0.80 * Math.pow(rb(), 1.5), -2.6 - 1.3 * q, 0.036 + 0.052 * rb(), (0.035 + 0.12 * Math.pow(rb(), 2)) * (R.nar ? 0.8 : 1)].concat(c)); }")
rep("const n = DI.length, A = new Float32Array(n * 4), C = new Float32Array(n * 4), E = new Float32Array(n);\n","const n = DI.length + BK.length, A = new Float32Array(n * 4), C = new Float32Array(n * 4), E = new Float32Array(n);\n        BK.forEach((d, j) => { const i = DI.length + j; A.set([PH.x + d[0], PH.y + d[1], PH.z + d[2], d[3]], i * 4); C.set([d[5], d[6], d[7], d[4]], i * 4); E[i] = -2; });\n")
rep("a += l > 0.0 ? 0.95 * exp(-l * 2.4) : 0.0; }'","a += l > 0.0 ? 0.95 * exp(-l * 2.4) : 0.0; } else if (iE < -1.5) { a *= 1.0 - 0.7 * uSwell; r = iA.w; }'")
# the white: it grows out of the eight lights themselves
rep("+ 2.4 * uSwell * on; r *= 1.0 + 0.30 * exp(-max(l, 0.0) * 2.2) * on + 9.0 * uSwell * uSwell;","+ 1.6 * uSwell * on; r *= 1.0 + 0.30 * exp(-max(l, 0.0) * 2.2) * on + 26.0 * uSwell * uSwell * uSwell;")
rep("FU.uWhite.value = Math.pow(brSm(T.white, T.cut - 0.06, t), 1.7);","FU.uWhite.value = Math.pow(brSm(T.white + 0.42, T.cut - 0.05, t), 1.6);")
rep("U.uSwell.value = brSm(T.white - 0.2, T.cut, t);","U.uSwell.value = brSm(T.white - 0.25, T.cut + 0.05, t);")
open(p,'w',encoding='utf-8').write(s); print('ok')
