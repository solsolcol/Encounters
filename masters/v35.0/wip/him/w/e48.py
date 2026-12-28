import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("        put('fragmentShader', '#include <aomap_fragment>', a => a +", """        /* WHAT THE FLOOR GIVES BACK (28 Dec 2026, two readers of e5c3's opening: "from low, nostrils one black blot"): his nostrils are painted as they are, two, brown, a finger's breadth of skin between them; but under a lamp overhead nothing at all fell on the underside of his nose, his brows, his chin. Of what falls on a floor a third comes up again, softly: on what faces down, and nowhere else */
        put('fragmentShader', '#include <lights_fragment_end>', a => a + '\\n{ vec3 nB = normalize((vec4(normal, 0.0) * viewMatrix).xyz), eB = vec3(0.0);\\n#if NUM_DIR_LIGHTS > 0\\neB += directionalLights[0].color * max(0.0, (vec4(directionalLights[0].direction, 0.0) * viewMatrix).y);\\n#endif\\n#if NUM_DIR_LIGHTS > 1\\neB += directionalLights[1].color * max(0.0, (vec4(directionalLights[1].direction, 0.0) * viewMatrix).y);\\n#endif\\n#if NUM_HEMI_LIGHTS > 0\\neB += hemisphereLights[0].skyColor;\\n#endif\\nreflectedLight.indirectDiffuse += ' + (OWN.bounce != null ? OWN.bounce : 0.34).toFixed(3) + ' * smoothstep(0.0, 0.8, -nB.y) * eB * BRDF_Lambert(material.diffuseColor); }');
        put('fragmentShader', '#include <aomap_fragment>', a => a +"""),
 ("m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':hrz'", "m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':hrzb'"),
 ("glint: OWN.glint || (() => 1.3), glintWide: true", "glint: OWN.glint || (() => 0.6), glintWide: true"),
])
