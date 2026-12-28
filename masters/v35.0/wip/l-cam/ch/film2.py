# film2.py <chapter> <before.diff> <after.diff> <out dir> [film[=a-b] ...] [--every 3] [--pages phone,desk] [--ids old,new]: the farm's own picture tool (tools/farm/film.py), but between two patches of mine, not between the tip and one
import sys, os, json, pathlib, time, shutil, importlib.util as iu
os.environ['FARMDIR'] = '/tmp/claude-0/farm-cam'; R = pathlib.Path('/home/user/Encounters'); os.chdir(R)
def mod(n, p): s = iu.spec_from_file_location(n, R / p); m = iu.module_from_spec(s); s.loader.exec_module(m); return m
farm, F = mod('farm', 'tools/farm/farm.py'), mod('film', 'tools/farm/film.py'); F.say = farm.say
A = sys.argv[1:]; o = {}; rest = []
while A:
    a = A.pop(0)
    if a.startswith('--'): o[a[2:]] = A.pop(0)
    else: rest.append(a)
key, before, after, out = rest[:4]; out = pathlib.Path(out); ALL = json.loads((R / 'tools/farm/films.json').read_text()); L = ALL[key]; every = float(o.get('every') or 3); S = [s for s in F.SCREENS if s in o.get('pages', 'phone,desk').split(',')]; want = {}
for x in rest[4:]:
    f, _, r = x.partition('='); a, b = [float(v or d) for v, d in zip(r.split('-'), (0, 1e9))] if r else (0, 1e9); want[f] = (a, b)
want = want or {f: (0, 1e9) for f in L}; base = farm.opts([])[0]; base.update(by='L-CAM', keep=True, on='github'); base['with'] = ','.join('tools/farm/' + f for f in ('filmpart.mjs', 'filmjob.sh', 'encoder.sh')); IDS = {}
if o.get('ids'): IDS = dict(zip(('old', 'new'), o['ids'].split(',')))
else:
    c = farm.commit_of(dict(base))
    for side, p in (('old', before), ('new', after)):
        if p == '-': continue
        J, w = F.jobs(key, L, want, S, every, int(o.get('most') or 9), {'old': 'before, ', 'new': 'after, '}[side]); farm.say(side, len(J), 'machines, about %.1f minutes' % (w / 60)); IDS[side] = farm.ask(J, {**base, 'patch': p, 'commit': c, 'most': 18}); farm.say('IDS', json.dumps(IDS))
bad = 0; lines = []; out.mkdir(parents=True, exist_ok=True); keep = out.parent / (out.name + '-old')
for i in IDS.values(): bad += bool(farm.wait(i)); farm.files(i)
for side, i in IDS.items():
    d = out / 'new' if side == 'new' else keep; N, W = F.lay(farm.HOME / i / 'files', d, key); shutil.rmtree(farm.HOME / i / 'files', ignore_errors=True); lines += [side + ': ' + x for x in W]
FF = list(want)
if 'new' in IDS: F.sheets(out / 'new', key, FF, S, '')
if keep.exists() and (out / 'new').exists(): bad += F.pairs(keep, out, key, FF, S, L, want, every, int(o.get('pairs') or 24), lines)
(out / 'words.txt').write_text('\n'.join(lines) + '\n'); print('\n'.join(lines[:60])); print('FILM2_DONE', bad, out)
