#!/usr/bin/env python3
"""hours.py [hours back, 72] · WHERE THE HOURS WENT (1 Jan 2027, Chad's R411: "You have been working very slow the past few days, what is the biggest bottleneck?"). Read from the session's own record: how long each step of mine ran, and how long nothing ran because I was thinking or writing. The first reading, 72 hours to that evening: 63 in a hundred WAITING IN THE FOREGROUND (the rented and the free machines 32, pictures and checks here 26, builds 5), 23 thinking and writing, 11 code and looking.
THE RULE IT MADE: nothing that takes longer than half a minute is waited for in the foreground: it is started behind (run_in_background, `&`, the farm with --no-wait, the card's `run`) and the next piece of BUILDING begins in the same step. Read this once a day; waiting over 20 in a hundred is a fault to be mended that day."""
import json,datetime as D,re,collections
f='/root/.claude/projects/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9.jsonl'
T=lambda s:D.datetime.fromisoformat(s.replace('Z','+00:00')).timestamp()
ev=[]; use={}; now=None
for l in open(f,encoding='utf-8'):
    try: j=json.loads(l)
    except: continue
    if j.get('isSidechain'): continue
    ts=j.get('timestamp'); m=j.get('message') or {}
    if not ts: continue
    t=T(ts); c=m.get('content')
    if not isinstance(c,list): continue
    for b in c:
        if b.get('type')=='tool_use': use[b['id']]=(t,b['name'],b.get('input') or {}); ev.append((t,'use',b['id']))
        if b.get('type')=='tool_result': ev.append((t,'res',b.get('tool_use_id')))
have={i for _,k,i in ev if k=='res'}; ev=[e for e in ev if e[2] in have and e[2] in use]; ev.sort(); end=ev[-1][0]; import sys; BACK=float(sys.argv[1]) if len(sys.argv)>1 else 72; start=end-BACK*3600
def kind(n,i):
    c=(i.get('command') or '')+' '+(i.get('description') or '')
    if n!='Bash': return 'looking at pictures' if n=='Read' else 'other tools'
    if re.search(r'see\.mjs|filmcheck|playcost|leansame|screenshot|rec\.mjs|inventory|heavy\.mjs|runtests|test\.mjs|chaptertest',c): return 'waiting: pictures and checks'
    if re.search(r'build\.mjs|bk\.sh|npm run build|relbuild',c): return 'waiting: building the game'
    if re.search(r'farm\.py|gates\.py|pod\.py|mac\.py|got\.sh',c): return 'waiting: rented and free machines'
    if re.search(r'gitsave|rec\.py|git ',c): return 'saving and recording'
    if re.search(r'bpy|blender|set\.py|inside\.py|card\.py',c): return 'waiting: Blender'
    return 'reading and writing code'
A=collections.Counter(); N=collections.Counter(); last=None; span=[]; day=collections.defaultdict(collections.Counter)
# time a tool runs while nothing else does, and the time between: me
open_={}; prev=None
for t,k,i in ev:
    if t<start: prev=t; continue
    if prev is not None and t>prev:
        d=t-prev
        if d<3600:
            if open_:
                ks=[kind(*open_[x]) for x in open_]; w=max(set(ks),key=ks.count); A[w]+=d; day[D.datetime.utcfromtimestamp(t).strftime('%d %b')][w]+=d
            else: A['thinking and writing (me)']+=d; day[D.datetime.utcfromtimestamp(t).strftime('%d %b')]['me']+=d
        else: A['nothing going on (stopped or restarted)']+=d
    if k=='use' and i in use: open_[i]=(use[i][1],use[i][2]); N[kind(use[i][1],use[i][2])]+=1
    if k=='res': open_.pop(i,None)
    prev=t
tot=sum(A.values()); print('last %g h: %.1f h seen; WAITING %.0f in a hundred'%(BACK,tot/3600,100*sum(v for k,v in A.items() if k.startswith('waiting'))/max(1,tot)))
for k,v in A.most_common(): print('%5.1f h %3.0f%%  %s  (%d steps)'%(v/3600,100*v/tot,k,N.get(k,0)))
for d in day: print(d,' '.join('%s %.1f'%(k.split(':')[-1].strip()[:22],v/3600) for k,v in day[d].most_common(6)))
