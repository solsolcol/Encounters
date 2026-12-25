# tools/light/table.py <key> <what> [name] · a chapter's own light, told once (<its masters folder>/light/light.json), in words a shell reads; for walls.sh, people.sh and shade.sh beside this
#   what: walls -> "<lamps> <file> <grain> <coarse>"    places -> the walls' places    people -> "<lamps> <file>"    ppl -> a line a place "<name> <grain> <coarse>"    around -> the file    eyes -> a line a place "<name> <x,y,z>"
#         spots <body> -> its spots of shade held up, as skyspot.mjs reads them ([]: none)
#         shade -> the file    bodies -> a line a body "<key> <its takes' file> <take:second> <other takes ...>"    boxes -> a line a place "<name> [x0,y0,z0,x1,y1,z1]" (masters/v33.0/light/export.js's BOX)
import json, os, sys
sys.dont_write_bytecode = True; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import assemble as A
K, W = sys.argv[1:3]; where = A.configs(); f = os.path.join(os.path.dirname(where[K]), 'light', 'light.json') if K in where else ''
if not f or not os.path.isfile(f): sys.exit('%s has told no light of its own yet: write %s (masters/v33.0/light/light.json is the pattern)' % (K, A.rel(f) if f else 'its chapter.json first'))
T = json.load(open(f, encoding='utf-8')); part = {'places': 'walls', 'ppl': 'people', 'eyes': 'around', 'bodies': 'shade', 'spots': 'shade'}.get(W, W)
if part not in T: sys.exit('%s says nothing of `%s`' % (A.rel(f), part))
P = T[part]
print({'walls': lambda: ' '.join([P['lamps'], P['file'], P['grain'], P['coarse']]), 'places': lambda: ' '.join(P['places']), 'people': lambda: P['lamps'] + ' ' + P['file'], 'ppl': lambda: '\n'.join(' '.join([n] + v) for n, v in P['places'].items()), 'around': lambda: P['file'],
       'eyes': lambda: '\n'.join(n + ' ' + v for n, v in P['eyes'].items()), 'shade': lambda: P['file'], 'bodies': lambda: '\n'.join(' '.join(b) for b in P['bodies']), 'spots': lambda: json.dumps(P.get('spots', {}).get(sys.argv[3], []), separators=(',', ':')), 'boxes': lambda: '\n'.join(n + ' ' + json.dumps(b, separators=(',', ':')) for n, b in P.items())}[W]())
