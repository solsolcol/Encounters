#!/usr/bin/env python3
# mend.py <parts folder in> <parts folder out> : CITY's piece laid on any newer cut of the parts (exact strings, each once)
import sys, os, shutil
A, B = sys.argv[1], sys.argv[2]; os.makedirs(B, exist_ok=True)
for f in os.listdir(A): shutil.copy(os.path.join(A, f), os.path.join(B, f))
p = os.path.join(B, 'b_world.js'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:110]); s = s.replace(a, b)
# 1 · the blocks' haze from the ninth floor goes on to the far picture (the twelfth's and the street's stay as they were)
rep("""      '  if (uCityHaze.a > 0.5 && d > 168.0) discard;',
""", """      '  float mid = uCityHaze.a * uCityG.z;',                                                                  // (the ninth floor's middle distance: b_worldv_middle.js)
      '  if (uCityHaze.a > 0.5 && d > 168.0 && mid < 0.5) discard;',
""")
rep("""      '  float up = uCityHaze.a * smoothstep(100.0, 165.0, d); fs = max(fs, up); fl *= 1.0 - up;',
""", """      '  float up = (uCityHaze.a - mid) * smoothstep(100.0, 165.0, d); fs = max(mix(fs, min(fs, cityMid(d)), mid), up); fl *= 1.0 - up;',
""")
rep("""      'uniform vec4 uCityK; uniform vec4 uCityG;',
      CITYSKY,
      'float cityH(vec2 p)""", """      'uniform vec4 uCityK; uniform vec4 uCityG;',
      CITYSKY, midGLSL(),
      'float cityH(vec2 p)""")
# 2 · a block's whole self is left out past the last row, never cut through (measured from the window, so nothing comes or goes as the eye moves)
rep("""vCityI = aCity; vCityJ = aCity2; }');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\n' + CITYGLSL)""", """vCityI = aCity; vCityJ = aCity2; }' + midCull());
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\n' + CITYGLSL)""")
rep("""'#include <common>\\nattribute vec4 aCity; attribute vec4 aCity2;\\nvarying""", """'#include <common>\\nuniform vec4 uCityHaze; uniform vec4 uCityG; attribute vec4 aCity; attribute vec4 aCity2;\\nvarying""")
# (what the far picture's own houses have, and a block of the kit had not at that distance: pale walls in the city's own light, a bright side and a dark one, dark panes in them, the street's lamps on the lowest floors, their feet in the mist)
rep("""      '  vec3 sky = citySky(vCityW);',
      '  float thing = step(5.5, kind);',
""", """      '  vec3 sky = citySky(vCityW);',
      '  float thing = step(5.5, kind);',
      '  float farK = mid * smoothstep(108.0, 200.0, d); fs = mix(fs, 1.0, farK * 0.30 * exp(-max(vCityW.y - uCityG.x, 0.0) / 5.0));',
""")
rep("""      '  vec3 glow = vec3(0.070, 0.058, 0.050) * wg;',
""", """      '  vec3 glow = vec3(0.070, 0.058, 0.050) * wg * (1.0 + farK * (vCityN.y > 0.5 ? 1.1 : (vCityN.x > 0.5 ? 3.6 : (vCityN.x < -0.5 ? 0.7 : 2.3))) * (0.10 + 1.50 * pow(fract(vCityI.x * 57.3), 1.5)));',
""")
rep("* step(abs(su) * vCityS.y, (abs(vCityN.x) > 0.5 ? vCityS.z : vCityS.x) * 0.5 - 0.5);',", """* step(abs(su) * vCityS.y, (abs(vCityN.x) > 0.5 ? vCityS.z : vCityS.x) * 0.5 - 0.5);',
      '    glyph = mix(glyph, smoothstep(0.40, 0.60, cityV(vec2(su * vCityS.y * 1.5 + seed * 40.0, sv * 3.4))) * cityX(sv, 0.16, 0.84, 0.04), mid);',
      '    glyph = mix(glyph, 0.22 + 0.14 * smoothstep(0.75, 0.55, sv), mid * step(vCityS.z, 0.2));',                                              // (a lit blind, not a sign: b_worldv_middle.js)""")
rep("vec3(0.17, 0.105, 0.05) * wg * low * mix(0.45, 1.0, front)", "mix(vec3(0.17, 0.105, 0.05), vec3(0.150, 0.110, 0.074), farK) * wg * low * mix(0.45, 1.0, front) * (1.0 + 0.9 * farK)")
rep("+ cc * (crown * 0.5 + edge * 0.35)) * uCityK.w * fl;',", "+ cc * (crown * 0.5 + edge * 0.35)) * uCityK.w * fl * (1.0 + 0.65 * farK);',")
import hashlib
_me = os.path.dirname(os.path.abspath(__file__)); _k = hashlib.sha1((open(os.path.join(_me, 'b_worldv_middle.js'), encoding='utf-8').read() + open(os.path.abspath(__file__), encoding='utf-8').read()).encode()).hexdigest()[:6] if os.environ.get('LAB') else ''
rep("() => 'city55f'", "() => 'city55g" + _k + "'")
# 3 · the ground between them
rep("uCityK: { value: CITYK.k }, uRoad: { value: new THREE.Vector2(road[0] - z, road[1]) } },", "uCityK: { value: CITYK.k }, uCityG: { value: CITYK.g }, uRoad: { value: new THREE.Vector2(road[0] - z, road[1]) } },")
rep("""        fragmentShader: ['varying vec3 vW; varying vec2 vP; uniform vec4 uCityK; uniform vec2 uRoad;', CITYSKY,
""", """        fragmentShader: ['varying vec3 vW; varying vec2 vP; uniform vec4 uCityK; uniform vec4 uCityG; uniform vec2 uRoad;', CITYSKY, midGLSL(),
""")
rep("""          '  float fs = 1.0 - exp(-pow(d * uCityK.x, 2.0)), fl = exp(-pow(d * uCityK.y, 2.0));',
          '  vec2 dx = dFdx(vP)""", """          '  float mid = uCityHaze.a * uCityG.z, fs = 1.0 - exp(-pow(d * uCityK.x, 2.0)), fl = exp(-pow(d * uCityK.y, 2.0)); fs = mix(fs, min(fs, cityMid(d)), mid);',
          '  vec2 dx = dFdx(vP)""")
rep("1.0 - uCityHaze.a * smoothstep(230.0, 430.0, d));',", "1.0 - uCityHaze.a * mix(smoothstep(230.0, 430.0, d), smoothstep(400.0, 470.0, d), mid));',")
# (a light too large to be drawn whole, 96 pixels at the most, is fainter by as much: held at that size at its full strength, the light over a far street was a small bright ball in every close shot. No other lamp of the city's is over five metres)
rep("""          '  vC = aC * vis * bl * min(1.0, (s * s) / 1.5625) * uCityK.w;',""", """          '  vC = aC * vis * bl * min(1.0, (s * s) / 1.5625) * (aL.x > 5.0 ? min(1.0, 900.0 / (core * core)) : 1.0) * uCityK.w;',""")
# 4 · said with the place, and laid when the rooms' place is known
rep("""          CITYK.g.x = GY_ROAD + (up ? up.y : 0); if (up)""", """          CITYK.g.x = GY_ROAD + (up ? up.y : 0); CITYK.g.z = at === '9' ? 1 : 0; if (up)""")
rep("""      return o; })();
    let upW = null;
""", """      return o; })();
    middleCity();                                                                                          // (the ninth floor's middle distance: b_worldv_middle.js)
    let upW = null;
""")
open(p, 'w', encoding='utf-8').write(s)
shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'b_worldv_middle.js'), os.path.join(B, 'b_worldv_middle.js'))
print('laid')
