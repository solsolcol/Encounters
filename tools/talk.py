#!/usr/bin/env python3
"""tools/talk.py · AN OLDER CHAPTER'S TALK, WRITTEN AGAIN WHOLE (Chad's R300 and R301, 28 Dec 2026; the law: docs/V35.0-WHAT-MAKES-A-FILM.md). A chapter's own list is masters/<v>/script/talk2.py (`S`): scenes, each a list of
('=', key): a line of today, word for word, in its order · ('+', key, feeling, words, where): a new one · ('~', words): the picture moves on to another place.
  python3 -I tools/talk.py v32.0            the whole talk as a script, to be read aloud
  python3 -I tools/talk.py v32.0 --write    script/talk2.json (its order, for whoever shoots it) and voices/prompts2.json (for whoever voices it; the love spell's is prompts3.json: its prompts2.json, picks2.json and sessions2.json are its dramatic pass of 1 Dec 2026, which its own recipe reads)
It refuses a line of today that is missing or out of its order, a key used twice, a new line that wears an old line's key, and a feeling that is more than one."""
import importlib.util, json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(v):
    p = os.path.join(R, 'masters', v, 'script', 'talk2.py'); s = importlib.util.spec_from_file_location('talk2_' + v.replace('.', '_'), p); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
def lines_now(v, m):
    """the chapter's lines of today: its own script/lines.json, or, where a chapter is older than that file, its rows in the voice registry (src/voicelines.js; `CH` in its talk2.py says whose), their acting tag set aside"""
    p = os.path.join(R, 'masters', v, 'script', 'lines.json')
    if os.path.exists(p) and not getattr(m, 'CH', None): return json.load(open(p, encoding='utf-8'))
    js = "const fs=require('fs'),vm=require('vm'),w={};vm.runInContext(fs.readFileSync('src/voicelines.js','utf8'),vm.createContext({window:w,console}));console.log(JSON.stringify(w.__VOICE__.LINES.filter(r=>r.ch===process.argv[1]).map(r=>({key:r.id,who:r.who,text:r.text,secs:r.secs,where:r.where}))))"
    L = json.loads(subprocess.run(['node', '-e', js, m.CH], capture_output=True, text=True, cwd=R, check=True).stdout)
    for r in L: r['text'] = re.sub(r'\s*\[[^\]]*\]\s*', ' ', r['text'] or '').strip().replace('Grandmaster Puu', 'Grandmaster Pho')
    return dict(lines=L)
def main(v, write):
    m = load(v); D = lines_now(v, m); L = {r['key']: r for r in D['lines']}; seen, new, words, out, P = set(), 0, 0, [], {}
    wps = 2.6; tot = 0
    for sc, head, rows in m.S:
        o = dict(scene=sc, head=head, lines=[]); out.append(o); print('\n## ' + sc.upper() + ' · ' + head); today = []; secs = 0
        for r in rows:
            if r[0] == '~': o['lines'].append(dict(place=r[1])); print('   [' + r[1] + ']'); continue
            k = r[1]; who = k[:2]; assert k not in seen, k + ' twice'; seen.add(k)
            if r[0] == '=':
                assert k in L, k + ' is not a line of today'; t = L[k]['text']; today.append(k); o['lines'].append(dict(key=k, who=who, text=t, today=True, secs=L[k].get('secs'))); secs += L[k].get('secs') or 2
            else:
                _, k, tag, t, where = r; assert k not in L, k + ' is taken'; assert ',' not in tag, k + ': one feeling'; new += 1; n = len(t.split()); words += n; secs += n / wps + 0.6
                o['lines'].append(dict(key=k, who=who, tag=tag, text=t, where=where, today=False)); V = m.VOICE[max((q for q in m.VOICE if k.startswith(q)), key=len)]; P[k] = dict(who=who, voice=V[0], model=V[1], settings=V[2], at=sc, prompt=(lambda x: '[%s] %s' % (x, t) if x else t)(', '.join(x for x in ((lambda A: A.get(max((q for q in A if k.startswith(q)), key=len, default='')))(getattr(m, 'AS', {})), tag) if x)), say=t, where=where)
            print(('   ' if r[0] == '=' else ' + ') + m.WHO[who] + (' (his voice)' if k in m.VO else '') + ': ' + t)
        was = [r['key'] for r in D['lines'] if r['key'] in today]; print('   ... about %d s of talk' % secs + ('' if was == today else ' · not in the order the list keeps them (read it against the film): ' + ' '.join(today))); tot += secs
    left = [k for k in L if k not in seen]; print('\n%d new lines, %d words. Of today and not named above (they stay as they are): %d%s' % (new, words, len(left), ': ' + ' '.join(left) if len(left) < 40 else ''))
    if write:
        json.dump(out, open(os.path.join(R, 'masters', v, 'script', 'talk2.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False); json.dump(P, open(os.path.join(R, 'masters', v, 'voices', {'v29.0': 'prompts3.json'}.get(v, 'prompts2.json')), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
if __name__ == '__main__': main(sys.argv[1], '--write' in sys.argv)
