#!/usr/bin/env python3
"""v33.0 · THE SCRIPT HELD TO THE PLAN, both ways (the tracker's CP1.1): every line of masters/v33.0/script/lines.json whose
words are not in docs/V33.0-E5C5-PLAN.md must say in its `where` that it is mine (a beat the plan describes without its
words); every spoken line of the plan's 8, 10 and 11 (**Zavier**, **Cheryl**, **Clerk**, **Driver**, its quoted words)
must be a line of the script, or inside one. Exits 1 on either.
    python3 -I masters/v33.0/script/check.py"""
import json, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
plan = open(os.path.join(ROOT, 'docs/V33.0-E5C5-PLAN.md'), encoding='utf-8').read()
norm = lambda s: re.sub(r'\s+', ' ', s.replace('\u2019', "'").replace('\u2018', "'").replace('\u201c', '"').replace('\u201d', '"')).strip()
P = norm(plan)
S = json.load(open(os.path.join(ROOT, 'masters/v33.0/script/lines.json'), encoding='utf-8'))
bad = 0
for r in S['lines']:
    if norm(r['text']) not in P and '(mine' not in r['where']:
        print('not in the plan and not marked mine:', r['key'], '|', r['text']); bad += 1
i = plan.index('## 8 · The story, beat by beat'); j = plan.index('## 9 · The game'); k = plan.index('## 10 · The decision'); l = plan.index('## 12 · The lesson card')
txt = plan[i:j] + plan[k:l]
script = [norm(r['text']) for r in S['lines']]
n = 0
for m in re.finditer(r'\*\*(Zavier|Cheryl|Clerk|Driver)\*\*(?: \([^)]*\))?: ((?:"[^"]+"[^"*\n]*)+)', txt):
    for q in re.findall(r'"([^"]+)"', m.group(2)):
        n += 1
        if not any(norm(q) == s or norm(q) in s for s in script): print('in the plan, not in the script:', m.group(1), '|', q); bad += 1
print('%d script lines, %d plan lines read: %s' % (len(S['lines']), n, 'held' if not bad else '%d faults' % bad))
sys.exit(1 if bad else 0)
