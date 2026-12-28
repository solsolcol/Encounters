# watch.py · ONE QUIET WATCHER FOR ALL MY ASKS (GitHub's hour of 15,000 questions ran out at 23:35 with everybody's watchers asking every eight seconds): once in 75 s each ask still open is looked at once; an ended job's words, and with files its files, are brought home and said in one line
import importlib.util, os, sys, time, json, re, pathlib
P = pathlib.Path(__file__).parent; os.environ['FARMDIR'] = str(P / 'farm'); s = importlib.util.spec_from_file_location('farm', '/home/user/Encounters/tools/farm/farm.py'); F = importlib.util.module_from_spec(s); sys.argv = ['farm.py']; s.loader.exec_module(F)
IDS = P / 'asks.txt'; LOG = P / 'watch.log'; SEEN = P / 'watch.seen'; seen = set(SEEN.read_text().split('\n')) if SEEN.exists() else set()
def say(*a):
    with LOG.open('a') as f: f.write(time.strftime('%H:%M ', time.gmtime()) + ' '.join(map(str, a)) + '\n')
end = time.time() + 3600 * 6
while time.time() < end and not (P / 'watch.stop').exists():
    for l in IDS.read_text().split('\n'):
        if not l.strip(): continue
        id_ = l.split()[0]; word = l.split(None, 1)[1] if ' ' in l else ''
        try:
            F.HOME = pathlib.Path('/tmp/enc-farm') if 'film' in word else P / 'farm'; a = json.loads((F.HOME / id_ / 'ask.json').read_text()); names = {j['name'] for j in a['jobs']}
            if all(f'{id_}|{n}' in seen for n in names): continue
            a, run = F.run_of(id_)
            for j in F.jobs_of(run):
                k = f'{id_}|{j["name"]}'
                if j['name'] not in names or k in seen or j['status'] != 'completed': continue
                V = F.words_of(id_, j); last = [x for x in V.get('last', '').split('\n') if x.strip()]
                if 'nofiles' not in word:
                    try: F.files(id_, j['name'])
                    except Exception as e: say('files?', id_, j['name'], str(e)[:120]); continue
                seen.add(k); SEEN.write_text('\n'.join(sorted(seen))); say(V['verdict'], V['secs'], 's', id_, word, '|', j['name'], '|', (last[-1] if last else '')[:160])
        except (RuntimeError, SystemExit, OSError, KeyError, ValueError) as e: say('?', id_, str(e)[:140]); time.sleep(5)
        time.sleep(0.5)
    time.sleep(75)
