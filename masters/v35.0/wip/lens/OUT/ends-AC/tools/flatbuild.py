# the flat's two files known to the build: python3 flatbuild.py <tree>
import sys
p = sys.argv[1] + '/build.py'; s = open(p, encoding='utf-8').read()
if "'w54fl'" not in s:
    a = [l for l in s.split('\n') if l.strip().startswith("'w54view':")][0]; s = s.replace(a, a + "\n    'w54fl':        ('assets/w54fl.glb', True, False),       # the light in the air of his flat at eight in the morning, traced off its own walls and things: two places, six sides a point (masters/v32.0/light; c_ymornsun.js)\n    'w54flm':       ('assets/w54flm.webp', True, False),     # the same light on its floors, walls and ceilings, fine: one sheet (masters/v32.0/light/pack.py)")
    b = "'w54poster', 'w54view', 'w54carfar'"; assert s.count(b) == 1, s.count(b); s = s.replace(b, "'w54poster', 'w54view', 'w54fl', 'w54flm', 'w54carfar'"); open(p, 'w', encoding='utf-8').write(s); print('build.py ok')
