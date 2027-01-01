"""needs.py <set.py> [ENV=..] · WHAT FILES A PLACE IS BUILT FROM, asked of the place itself: it is built here once, and every file it opened (pictures, models, letters, its sky) is listed, one a line (tools/stage/card.py sends them)"""
import sys, os, runpy; L = set(); W = '/home/user/'
sys.addaudithook(lambda e, a: L.add(a[0]) if e == 'open' and isinstance(a[0], str) and a[0].startswith(W) else None)
for a in sys.argv[2:]: k, v = a.split('=', 1); os.environ[k] = v
f = os.path.abspath(sys.argv[1]); sys.path.insert(0, os.path.dirname(f)); sys.argv = [f, 'none']; g = runpy.run_path(f, run_name='__main__'); import bpy
L |= {bpy.path.abspath(i.filepath) for i in bpy.data.images if i.filepath}; M = g.get('M', {}); L |= {v for d in M.values() for v in d.values() if isinstance(v, str) and v.startswith(W)}; L.add(g.get('SKYF', W + 'gm/sky2.hdr'))
L |= {m.__file__ for m in list(sys.modules.values()) if str(getattr(m, '__file__', None) or '').startswith(W) and m.__file__.endswith('.py')}
L |= {t['file'] for t in getattr(g.get('S'), 'things', [])}      # (the borrowed models it stands while its light is followed)
L |= {os.path.join(os.path.dirname(p), q) for p in list(L) if p.endswith('.gltf') for q in os.listdir(os.path.dirname(p))}
print('\n'.join('NEED ' + p for p in sorted(L) if os.path.isfile(p) and '/bpyenv/' not in p and '/gm/look/' not in p and '/gm/bake/' not in p and '/gm/out/' not in p and '__pycache__' not in p))
