exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/edit14.py').read().split('# 1 ·')[0])
ed('src/faces/surface.mjs',[
 ("max(1.0 - x * x / SIDE, 0.15);","max(1.0 - x * x / ${face ? '700.0' : '1130.0'}, 0.15);"),
 ("  sh.vertexShader = sh.vertexShader.replace('SIDE', face ? '700.0' : '1130.0');\n",""),
 ("'uniform vec4 uMoP;\\nvec3 skMoD = diffuseColor.rgb; float skMoO = smoothstep(1.15, 3.4, uMoP.w), skMoL = vMoV * mix(1.0, 1.22, smoothstep(0.25, 0.45, vMoV)) * mix(0.30, 1.0, skMoO);'.replace('uniform vec4 uMoP;\\n', '')","'vec3 skMoD = diffuseColor.rgb; float skMoO = smoothstep(1.15, 3.4, uMoP.w), skMoL = vMoV * mix(1.0, 1.22, smoothstep(0.25, 0.45, vMoV)) * mix(0.30, 1.0, skMoO);'"),
 ("'#include <common>\\nvarying float vMoV, vMoA; varying vec2 vMoP; varying vec3 vMoF, vMoX;\\nfloat skWin","'#include <common>\\n' + (face ? 'uniform vec4 uMoP; ' : '') + 'varying float vMoV, vMoA; varying vec2 vMoP; varying vec3 vMoF, vMoX;\\nfloat skWin"),
])
ed('src/light/index.mjs',[
 ("t.hook = m.onBeforeCompile; t.ver = m.version; t.needsUpdate = true; X.twins.set(m, t);","t.hook = m.onBeforeCompile; t.ver = m.version; t.needsUpdate = true; if (Object.prototype.hasOwnProperty.call(m, 'onBeforeRender')) t.onBeforeRender = m.onBeforeRender; X.twins.set(m, t);"),
])
ed('masters/v32.0/parts/c_zzface.js',[("mouth: { mm: mouthMm54, face: true, matte: true }","mouth: { mm: mouthMm54, face: true, matte: true, back: true }")])
ed('tools/face/mouthnew.mjs',[
 ("const ENAM = [0.96, 0.86, 0.70]","const ENAM = [0.92, 0.815, 0.655]"),
 ("tone * dim * (1 - 0.46 * sst(10.5, 27, Math.abs(a.x - XM) * 26 / HW)) * (1 - 0.22 * Math.abs(e) ** 9) * (1 - 0.10 * (1 - sst(0, 0.1, v))))","tone * dim * (1 - 0.60 * sst(7, 23, Math.abs(a.x - XM) * 26 / HW)) * (1 - 0.30 * Math.abs(e) ** 5) * (1 - 0.40 * sst(0.10, 0.62, v)) * (1 - 0.10 * (1 - sst(0, 0.1, v))))"),
 ("row(DO, AL, yB, -1, (p) => lower(p), 0.94);","row(DO, AL, yB, -1, (p) => lower(p), 0.80);"),
 ("c = mul(mix([0.400, 0.150, 0.135], [0.150, 0.045, 0.040], sst(0.1, 0.85, Math.max(0, v))), 1 - 0.25 * Math.abs(u) ** 3)","c = mul(mix([0.310, 0.110, 0.098], [0.090, 0.026, 0.023], sst(0.05, 0.7, Math.max(0, v))), 1 - 0.35 * Math.abs(u) ** 3)"),
])
