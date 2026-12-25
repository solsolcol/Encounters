#!/usr/bin/env python3
"""R39/R40 (Chad, 30 Nov 2026: "Not a single thing can be missing, only shortened for conciseness"). The second proof beside
tools/claudemd_check.py: that one proves every FACT-CARRYING TOKEN of the old CLAUDE.md is in the new one, but a rule made of
plain words whose version tag also stands on another rule (a dozen rules end "(v25.5)") could be dropped and leave every
token in place. So this one reads RULE BY RULE: the old file is cut into its pieces (each list item with its continuation
lines, each table row, each paragraph), and every old piece is matched to the new piece sharing most of its content words.
A piece whose best match keeps under KEEP of its content words (default 0.6) is printed, with the match, to be read by eye:
either it was shortened (fine, said why) or something of it is missing (put back).
    python3 -I tools/claudemd_align.py <old CLAUDE.md> <new CLAUDE.md> [KEEP]"""
import re, sys

STOP = set('a an the and or of to in on at by for from with as is are was were be been it its this that these those his her '
           'he she they them their not no never only all any each every one two so but if then than into onto over under '
           'up out off before after while when where which who what how why also too very more most just same own'.split())

def norm(s):
    s = s.replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"').replace('—', ' - ').replace('–', '-')
    return s

def pieces(text):
    out, cur = [], []
    for line in norm(text).split('\n'):
        starts = re.match(r'^\s*(?:[-*] |\d+\. |\|)', line) or re.match(r'^#{1,4} ', line)
        if not line.strip():
            if cur: out.append(' '.join(cur)); cur = []
            continue
        if starts and cur: out.append(' '.join(cur)); cur = []
        cur.append(line.strip())
    if cur: out.append(' '.join(cur))
    return [p for p in out if len(words(p)) >= 4]

def words(p):
    return [w for w in re.findall(r"[a-z0-9][a-z0-9'._/-]*", p.lower()) if w not in STOP and len(w) > 1]

def main():
    if len(sys.argv) < 3: raise SystemExit(__doc__)
    old, new = open(sys.argv[1], encoding='utf-8').read(), open(sys.argv[2], encoding='utf-8').read()
    keep = float(sys.argv[3]) if len(sys.argv) > 3 else 0.6
    P, Q = pieces(old), pieces(new)
    QW = [set(words(q)) for q in Q]
    allnew = set().union(*QW) if QW else set()
    bad = 0
    for p in P:
        w = set(words(p))
        best, bi = 0.0, -1
        for i, q in enumerate(QW):
            k = len(w & q) / max(1, len(w))
            if k > best: best, bi = k, i
        if best < keep:
            bad += 1
            lost = sorted(w - QW[bi]) if bi >= 0 else sorted(w)
            gone = sorted(x for x in w if x not in allnew)
            print('--- %.2f  OLD: %s' % (best, p[:260]))
            print('         NEW: %s' % (Q[bi][:260] if bi >= 0 else '(none)'))
            print('         words of it in no new piece at all: %s' % (', '.join(gone[:40]) or '(none)'))
    print('%d old pieces, %d new; %d whose best match keeps under %.0f%% of its words (read each above)' % (len(P), len(Q), bad, keep * 100))

if __name__ == '__main__':
    main()
