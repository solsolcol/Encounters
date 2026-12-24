import re,json,collections
# notecheck.py: every word a note leans on stands in its line, every feeling and act is one the reader knows, no line without its note (python3 -I masters/v34.0/faces/notes/notecheck.py)
T=open('/home/user/Encounters/masters/v34.0/faces/notes/e5c5.txt',encoding='utf-8').read(); D={r['key']:r for r in json.load(open('/home/user/Encounters/masters/v33.0/script/lines.json'))['lines']}
F='frightened scared afraid terrified dread uneasy relieved polite warm amused smiling concerned worried doubtful puzzled ashamed guilty sorry near tears sad hurt tired reverent calm sure angry disbelieving possessed'
WORDS=set('frightened terrified uneasy relieved polite amused concerned doubtful puzzled ashamed hurt tired reverent calm angry disbelieving possessed'.split())|{'near tears'}
MUCH=('a trace','a little','clearly','strongly','fully'); ACT=('nods','shakes her head','shakes his head','lifts her brows','lifts his brows','frowns','blinks','breathes in','breathes out','swallows','presses her lips','presses his lips','goes still','flash','the smile goes','the smile comes')
B=[]; cur=None
for l in T.split('\n'):
    m=re.match(r'# (\w+) \| (\w+) \| (.*)',l)
    if m: cur=[m.group(1),m.group(2),m.group(3),[]]; B.append(cur); continue
    if l.startswith('#') or not l.strip(): continue
    if cur: cur[3].append(l.strip())
K=[b[0] for b in B]; print(len(K),'notes; twice:',[k for k,c in collections.Counter(K).items() if c>1],'; no note:',[k for k in D if k not in K],'; no such line:',[k for k in K if k not in D])
clean=lambda s: re.sub(r"[^a-z' ]",' ',s.lower().replace('’',"'"))
bad=0; feels=collections.Counter(); her=[]; places=collections.Counter()
for k,who,why,L in B:
    if k not in D: continue
    W=clean(D[k]['text']).split()
    def has(w,n):
        p=clean(w).split(); c=sum(W[i:i+len(p)]==p for i in range(len(W))); return c>=n
    for l in L:
        for w,n in re.findall(r'"([^"]+)"(?:\s*\((\d+)\))?',l):
            if l.startswith('Listening') or True:
                if not has(w,int(n or 1)): bad+=1; print('  no such word:',k,repr(w),n,'in',D[k]['text'][:80])
        if l.startswith(('Feels','Then','Listening')):
            for part in re.split(r';',re.sub(r'^(Feels:|Then, from "[^"]+"(?:\s*\(\d+\))?:|Listening: \w+,)','',l)):
                part=re.sub(r', from "[^"]+"(\s*\(\d+\))?','',part).strip(' .'); f=part.split(',')[0].strip(); a=part.split(',')[1].strip() if ',' in part else ''
                if f not in WORDS or (a and a not in MUCH): bad+=1; print('  not a feeling I know:',k,repr(part))
                feels[f]+=1
        if l.startswith('On '):
            if not any(l.rstrip('.').endswith(a) for a in ACT): bad+=1; print('  not an act:',k,l)
        if l.startswith('Looks'):
            for part in l[6:].split(';'): places[re.sub(r'(from|until) "[^"]*"(\s*\(\d+\))?','',part).strip(' .')]+=1
print('wrong:',bad); print(feels.most_common()); print(places.most_common())
