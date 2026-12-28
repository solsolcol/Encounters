import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
# the face: seen as a face at the screen's own brightness
put("fr = clamp(0.14 + 3.6 * (h - h2), 0.0, 1.5)","fr = clamp(0.46 + 2.4 * (h - h2), 0.0, 1.5)")
put("+ vec3(0.405, 0.063, 0.046) * fr; c.rgb","+ vec3(0.485, 0.064, 0.047) * fr; c.rgb")
# the world before it, read softly: round each place, six times, a hair's breadth of the picture away (every fold of a curtain and every edge of a door cut the smoke like scissors)
put("  float zb = 1e3; if (uK.w > 0.5) { float z = texture(uDepth, gl_FragCoord.xy / uRes).r * 2.0 - 1.0; zb = projectionMatrix[3][2] / (z + projectionMatrix[2][2]) / max(0.05, -(viewMatrix * vec4(rd, 0.0)).z); b = min(b, zb); }",
    "  float zb = 1e3, j = 0.15 + 0.7 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); if (uK.w > 0.5) { float z = 0.0; for (int i = 0; i < 6; i++) { float w0 = 1.0472 * (float(i) + 1.43 * j), r0 = uRes.y * (i % 2 == 0 ? 0.014 : 0.007); z += texture(uDepth, (gl_FragCoord.xy + vec2(cos(w0), sin(w0)) * r0) / uRes).r; }\\n'\n      + '    zb = projectionMatrix[3][2] / (z / 3.0 - 1.0 + projectionMatrix[2][2]) / max(0.05, -(viewMatrix * vec4(rd, 0.0)).z); b = min(b, zb); }")
put("  if (b <= a) discard;\\n  float st = (b - a) / 28.0, j = 0.15 + 0.7 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); vec4 c = vec4(0.0);","  if (b <= a) discard;\\n  float st = (b - a) / 28.0; vec4 c = vec4(0.0);")
# the sparks: a dust, a third as many, none over one he blesses
put("k = t <= 0.0 || t >= life ? 0.0 :","k = t <= 0.0 || t >= life || aR.y > 0.32 ? 0.0 :")
put("float r = mix(0.0010, 0.0030, aR.x * aR.x * aR.x), px","float r = mix(0.0007, 0.0019, aR.x * aR.x * aR.x), px")
put("sparkLay(S, T, from, dir, soft ? 1.1 : 2.3, his ? 0.40 : 0.32, 0.55, 0.92, 0.75 * k,","sparkLay(S, T, from, dir, 2.3, his ? 0.40 : 0.32, 0.55, 0.92, soft ? 0 : 0.6 * k,")
# gold, not flame
put("mix(vec3(0.88, 0.55, 0.16), vec3(1.0, 0.84, 0.44), min(1.0, k * 0.9))","mix(vec3(0.88, 0.60, 0.22), vec3(1.0, 0.88, 0.53), min(1.0, k * 0.9))")
# the dark in the doorway draws together into it as it comes out (black before black, it had no shape)
put("SV.darkT = t; smokeLay(","SV.darkT = t; SV.darkAt = D; smokeLay(")
put("      let dx = _svE.x - at.x, dz = _svE.z - at.z; const d = ","      if (SV.dark && SV.dark.q.visible && SV.darkAt && getState() === 'cine') SV.dark.U.uK.value.x *= 0.10 + 0.90 * c01((at.x - SV.darkAt.x) / 0.9);      // (in a film the dark in the doorway draws together into it as it comes out, so that it stands black before the light behind it)\n      let dx = _svE.x - at.x, dz = _svE.z - at.z; const d = ")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
