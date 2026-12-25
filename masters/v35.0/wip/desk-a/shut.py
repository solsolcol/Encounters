import os
B='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/tree/'
def ed(p,L):
    s=open(B+p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    open(B+p+'.t','w',encoding='utf-8').write(s); os.replace(B+p+'.t',B+p); print(p,len(L))
ed('src/faces/lids.mjs',[
 ("their places on the paint (ll), how far down the lid is (b)\n","their places on the paint (ll), how far down the lid is (b), how much of a shut eye's own line, fold and colour is theirs (s: the person's `shut`, mix.mjs)\n"),
 ("0.0791) }, b: { value: 0 } });","0.0791) }, b: { value: 0 }, s: { value: 0 } });"),
 ("nothing on an open eye (the two lines he refused on 22 December, R130 to R132, ran round the whole lid) */","nothing on an open eye (the two lines he refused on 22 December, R130 to R132, ran round the whole lid). It is as much as is this person's (`uLdS`): Zavier's shut lids are Chad's own pick, R128 to R135, and stay bit for bit as they were: 0 */"),
 ("float shL = smoothstep(0.70, 1.0, uLdB) * ptL.a * inL,","float shL = smoothstep(0.70, 1.0, uLdB) * ptL.a * inL * uLdS,"),
 ("lnL = exp(-(dL * dL) / mix(9.0e-7, 3.4e-7, step(0.0, dL))) * wxL * smoothstep(0.30, 0.80, uLdB) * ptL.a * inL;","lnL = exp(-(dL * dL) / mix(9.0e-7, 3.4e-7, step(0.0, dL))) * wxL * smoothstep(0.30, 0.80, uLdB) * ptL.a * inL * uLdS;"),
 ("sh.uniforms.uLdL = U.ll; sh.uniforms.uLdB = U.b;\n  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nvarying vec2 vLdO;' + LIDVERT)","sh.uniforms.uLdL = U.ll; sh.uniforms.uLdB = U.b; sh.uniforms.uLdS = U.s;\n  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nvarying vec2 vLdO;\\nuniform float uLdS;' + LIDVERT)"),
 ("uniform vec4 uLdL;\\nuniform float uLdB;\\nvarying vec2 vLdO;')","uniform vec4 uLdL;\\nuniform float uLdB;\\nuniform float uLdS;\\nvarying vec2 vLdO;')"),
])
ed('src/faces/skin.mjs',[
 ("its roundness is turned seven tenths of the way to straight out of the face; open, nothing) */","its roundness is turned seven tenths of the way to straight out of the face, by as much as is this person's (`uLdS`); open, nothing) */"),
 ("wN = uLdB * step(0.0, qN.x)","wN = uLdB * uLdS * step(0.0, qN.x)"),
 ("objectNormal = mix(normalize(objectNormal), vec3(0.0, 0.0, 1.0), 0.7 * wN);","objectNormal = mix(objectNormal, vec3(0.0, 0.0, length(objectNormal)), 0.7 * wN);"),
])
ed('src/faces/mix.mjs',[
 ("(outside tears and a fright, where all of it is). And for everybody, always:","(outside tears and a fright, where all of it is); `shut`: how much of a shut eye's own line, fold and colour (lids.mjs SHUTGLSL) is theirs: 0, the lid as it was. And for everybody, always:"),
 ("smile = 1, frown = 1, twice = 0.17, apart = 0 } = {})","smile = 1, frown = 1, shut = 1, twice = 0.17, apart = 0 } = {})"),
 ("bed, smile, frown, twice, apart }; }","bed, smile, frown, shut, twice, apart }; }"),
])
