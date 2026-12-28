# jpairs.py <out folder> <list.json>: the pairs a blind judge is given: the same seconds of a film as it is and as it would be, X and Y by lot. list: [[id, chapter, film, screen, how, t0, step, cols, rows], ...] how: strip | still; old and new folders of mp4s
import json, os, random, subprocess, sys
O, L = sys.argv[1], json.load(open(sys.argv[2])); OLD, NEW = L['old'], L['new']; random.seed(L.get('seed', 7)); os.makedirs(O + '/judge', exist_ok=True); key = {}
FONT = subprocess.run("fc-list | grep -i 'dejavusans-bold\\|dejavusans.ttf' | head -1 | cut -d: -f1", shell=True, capture_output=True, text=True).stdout.strip()
def ff(*a): subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *a], check=True)
def lab(t): return (",drawtext=fontfile=%s:text='%s':x=14:y=10:fontsize=34:fontcolor=white:box=1:boxcolor=black@0.6" % (FONT, t)) if FONT else ''
n = 0
for r in L['pairs']:
    who, ch, film, scr, how, t0, step, cols, rows = r; n += 1; swap = random.random() < 0.5; A, B = (OLD, NEW) if not swap else (NEW, OLD); f0 = round(t0 * 30) - 1; m = max(1, round(step * 30)); P = []
    for side, D in (('X', A), ('Y', B)):
        src = '%s/%s/%s-%s.mp4' % (D, ch, film, scr); p = '/tmp/jp_%s.png' % side; P.append(p)
        if how == 'strip': w = 320 if scr == 'phone' else 480; vf = "select='gte(n,%d)*not(mod(n-%d,%d))',scale=%d:-2,tile=%dx%d" % (f0, f0, m, w, cols, rows) + lab(side)
        else: vf = "select='eq(n,%d)'" % f0 + lab(side)
        ff('-i', src, '-vf', vf, '-frames:v', '1', '-fps_mode', 'passthrough', p)
    out = '%s/judge/%02d-%s-%s.jpg' % (O, n, scr, how)
    if how == 'still' and scr == 'phone': ff('-i', P[0], '-i', P[1], '-filter_complex', '[0]pad=iw+16:ih:0:0:color=red[x];[x][1]hstack', '-q:v', '2', out)
    else: ff('-i', P[0], '-i', P[1], '-filter_complex', '[0]pad=iw:ih+14:0:0:color=red[x];[x][1]vstack', '-q:v', '2', out)
    key[n] = dict(id=who, chapter=ch, film=film, screen=scr, how=how, t0=t0, step=step, X='new' if swap else 'old', Y='old' if swap else 'new')
json.dump(key, open(O + '/judge-key.json', 'w'), indent=1); print(n, 'pairs')
