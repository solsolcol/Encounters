import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a[:70],s.count(a)); s=s.replace(a,b)
r("      + 'vec3 plFilm() { vec3 f = mix(vec3(1.0), uPlF.xyz, uPlK.x); f.z *= smoothstep(0.021, 0.036, min(distance(vPlW, uPlEb[0].xyz), distance(vPlW, uPlEb[1].xyz))) * (1.0 - uPlNk.x); return f; }\\n'",
"""      /* NO HOLE IN A LIT FIELD (24 Dec 2026, evening: seen from his other side in the knock's new pictures he had A BLACK EYE, a dark red ring round it; Chad's R132 before it: "He looks like his entire eye area is punched by someone"). The light from behind was cut out of a disc round each eye, 2.1 to 3.6 cm, so that no lid's
         edge would glow; wherever that light lay strong on the cheek and the temple, the disc stood out as a bruise. Where it falls is now a matter of WHERE ON THE HEAD (`plFront`): ear, jaw, temple, hair and neck have it, the front of a face (socket, nose, the cheek under the eye) next to none, one slow way from the one to the other;
         and the thin shine along an edge (`plLid`) is let go over four centimetres, so no circle can be seen. Tried beside three others at eight moments, on him and on her: without the front's part a face goes flat */
      + 'float plLid() { return smoothstep(0.022, 0.062, min(distance(vPlW, uPlEb[0].xyz), distance(vPlW, uPlEb[1].xyz))); }\\nfloat plFront() { return mix(0.08, 1.0, smoothstep(0.052, 0.112, distance(vPlW, (uPlEb[0].xyz + uPlEb[1].xyz) * 0.5))); }\\n'
      + 'vec3 plFilm() { vec3 f = mix(vec3(1.0), uPlF.xyz, uPlK.x); f.z *= plLid() * plFront() * (1.0 - uPlNk.x); return f; }\\n'""")
r("float lid_ = smoothstep(0.021, 0.036, min(distance(vPlW, uPlEb[0].xyz), distance(vPlW, uPlEb[1].xyz))), g_","float lid_ = plLid(), ff_ = plFront(), g_")
r("reflectedLight.directDiffuse += c_ * clamp((n0 + 0.12) / 1.12, 0.0, 1.0) * BRDF_Lambert(diffuseColor.rgb);","reflectedLight.directDiffuse += c_ * ff_ * clamp((n0 + 0.12) / 1.12, 0.0, 1.0) * BRDF_Lambert(diffuseColor.rgb);")
open(p,'w',encoding='utf-8').write(s); print('light in')
