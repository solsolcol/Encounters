#!/usr/bin/env python3
"""fromtags.py <chapter> <letters>=<name> ... · WHAT EACH FEELS ON A LINE, FROM HOW THE LINE WAS DIRECTED (31 Dec 2026; Chad's R170, R307, R377: moving faces for everybody who speaks in an older chapter). Every line of the registry says in brackets how it was asked of the voice ([gentle], [firm], [shaken]): the same feeling, small, is that line's note until somebody
   writes it a better one by hand. A note already in the file stands. A line with no direction takes the person's own rest (REST). A direction this table has not is named, never guessed.
     python3 masters/v34.0/faces/notes/fromtags.py e4c5 ph=Pho tn=Ton ko=Koh co=Collector ju=Jun"""
import json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))); N = R + '/masters/v34.0/faces/notes/'
FEEL = {'calm': 'calm, a little', 'firm': 'calm, a little; concerned, a trace', 'serious': 'concerned, a little', 'gentle': 'concerned, a trace; polite, a trace', 'warm': 'polite, a little', 'urgent': 'concerned, clearly', 'concerned': 'concerned, a little', 'friendly': 'polite, a little', 'amused': 'amused, a little', 'casual': 'calm, a little', 'cheerful': 'polite, a little; amused, a trace', 'quiet': 'pensive, a little', 'afraid': 'frightened, a little',
 'whispering': 'calm, a little', 'chanting': 'reverent, a little', 'kind': 'polite, a little', 'puzzled': 'puzzled, a little', 'awed': 'reverent, a little', 'hopeful': 'polite, a little', 'embarrassed': 'ashamed, a little', 'thoughtful': 'pensive, a little', 'relieved': 'relieved, a little', 'sleepy': 'tired, a little', 'annoyed': 'angry, a trace', 'angry': 'angry, a little', 'uneasy': 'uneasy, a little', 'frightened': 'frightened, a little', 'soft': 'concerned, a trace; polite, a trace', 'calling': 'concerned, a trace',
 'encouraging': 'polite, a little', 'patient': 'calm, a little; polite, a trace', 'anxious': 'uneasy, clearly', 'weary': 'tired, a little', 'exasperated': 'angry, a trace', 'ashamed': 'ashamed, clearly', 'shaken': 'frightened, a little', 'nervous': 'uneasy, a little', 'tired': 'tired, a little', 'worried': 'concerned, clearly', 'sheepish': 'ashamed, a trace; amused, a trace', 'defensive': 'uneasy, a trace', 'surprised': 'puzzled, a little', 'eager': 'polite, a little', 'proud': 'calm, a little', 'confused': 'puzzled, a little',
 'delighted': 'amused, a little', 'excited': 'amused, a little', 'stern': 'concerned, a little', 'low': 'concerned, a trace', 'polite': 'polite, a little', 'sad': 'hurt, a little', 'upset': 'hurt, a little'}
REST = {'Pho': 'calm, a little', 'Ton': 'polite, a trace; calm, a trace', 'Encik': 'calm, a little'}
# (Grandmaster Pho is calm whatever is asked of him: a trace of anything else)
STILL = {'Pho'}
if __name__ == '__main__':
    ch, who = sys.argv[1], dict(a.split('=') for a in sys.argv[2:]); js = "const fs=require('fs'),vm=require('vm'),c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);process.stdout.write(JSON.stringify(c.window.__VOICE__.LINES))"
    L = [l for l in json.loads(subprocess.run(['node', '-e', js, R + '/src/voicelines.js'], capture_output=True, check=True).stdout) if l['ch'] == ch and l['id'][:2] in who]; f = N + ch + '.txt'; s = open(f, encoding='utf-8').read() if os.path.exists(f) else f'# notes/{ch}.txt: what each does with their face, line by line (31 Dec 2026: from how each line was directed, fromtags.py; to be made better by hand)\n'; have = set(re.findall(r'(?m)^# (\w+) \|', s)); odd, n = [], 0
    for l in L:
        if l['id'] in have: continue
        m = re.match(r'\[([^\]]+)\]', l['text']); w = who[l['id'][:2]]; F = []
        for t in re.findall(r'[a-z]+', m[1].lower()) if m else []:
            k = next((k for k in FEEL if t == k or t == k + 'ly' or t == k + 'ing'), None)
            if k and FEEL[k] not in F: F.append(FEEL[k])
        if m and not F: odd.append(l['id'] + ' [' + m[1] + ']')
        F = [q.strip() for x in F for q in x.split(';')][:2] or [REST.get(w, 'polite, a trace; calm, a trace')]
        if w in STILL: F = ['calm, a little'] + [re.sub(r', (a little|clearly)', ', a trace', q) for q in F if not q.startswith('calm')][:1]
        s += f"\n# {l['id']} | {w} | {re.sub('[|]', ',', str(l.get('where') or ''))[:90]}{' (directed: ' + m[1] + ')' if m else ''}\nFeels: {'; '.join(F)}.\n"; n += 1
    open(f + '.new', 'w', encoding='utf-8').write(s); os.replace(f + '.new', f); print(ch, n, 'notes written,', len(have), 'stood', *(['; not in the table:', *odd] if odd else []))
