#!/usr/bin/env python3
"""winreport — what tools/hud/winsweep.mjs read, window by window (docs/HUD-LAYOUT-PLAN.md section 8c; v30.0, R94).

    python3 -I tools/hud/winreport.py <sweep.jsonl> [--vs <baseline.jsonl>] [--top N] [--sizes]

For every window: how many cases were read and how many have something wrong (off the page, cut, covered, met, a box
that scrolls with nothing to say so, a button only scrolling reaches where nothing says so), each kind with its count
and one example; how far the window was drawn smaller at the most; the smallest letters of a sentence in it; how many
cases scroll and say so. --sizes adds the count of faulty cases on each page size.
--vs: against a sweep of the build before, case by case (the same window, content and page size): what was wrong and
is not now (gone), what is wrong now and was not (NEW: a regression until explained), what is still wrong.
Exit code 1 where anything is NEW or a case could not be read, so a script can stop on it."""
import collections
import json
import sys

HARD = ('cut', 'off', 'under', 'meet', 'nocue', 'fold', 'falsecue')
LISTS = {'credits', 'gallery'}   # (pages meant to be read down, which fade their own foot: every other window that scrolls must say so)


def load(path):
    rows = {}
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line:
            continue
        try:
            r = json.loads(line)
        except ValueError:
            continue                                  # (a line cut short by a stopped run)
        rows[(r['win'], str(r['v']), r['w'], r['h'])] = r
    return rows


def unread(r):
    return r.get('dnf') or ('missing' if r.get('missing') else '') or ('hidden' if r.get('hidden') else '')


def hard(r):
    out = []
    for f in r.get('faults', []):
        k = f['kind']
        if k not in HARD:
            continue
        if k in ('fold', 'nocue') and r['win'] in LISTS:
            continue
        if k == 'fold' and f.get('said'):
            continue                                  # (under the fold of a box that says it scrolls: the rule's own last step)
        out.append(f)
    return out


def name(f):
    """a fault's name without the words that change from one chapter to the next: its kind and what kind of thing"""
    w = f.get('what', '')
    head = w.split('"')[0].strip()
    tail = (w.split('"')[1][:26] if '"' in w else '')
    # (a button keeps its label: "Continue" under the fold is the same fault in every chapter; words do not)
    return (f['kind'], (head + ' ' + tail).strip() if head.startswith('button') or ' x ' in w else head or w[:30])


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 2
    top = int(args[args.index('--top') + 1]) if '--top' in args else 6
    rows = load(args[0])
    base = load(args[args.index('--vs') + 1]) if '--vs' in args else None
    wins = []
    for key in rows:
        if key[0] not in wins:
            wins.append(key[0])
    bad_total = new_total = dnf_total = 0
    for w in wins:
        mine = [r for k, r in rows.items() if k[0] == w]
        dnf = [r for r in mine if unread(r)]
        read = [r for r in mine if not unread(r)]
        faulty = [r for r in read if hard(r)]
        kinds = collections.Counter()
        eg = {}
        for r in read:
            seen = set()
            for f in hard(r):
                n = name(f)
                if n in seen:
                    continue
                seen.add(n)
                kinds[n] += 1
                eg.setdefault(n, (r['v'], '%dx%d' % (r['w'], r['h']), f.get('by')))
        ks = [r.get('winK', 1) for r in read if r.get('winK') is not None]
        sent = [(r.get('minSentence'), r['v'], '%dx%d' % (r['w'], r['h'])) for r in read if r.get('minSentence')]
        # (what a box holds out of sight is read by the things in it since build 34: `below`; an older sweep has only `more`)
        deep = lambda s: s.get('below', s.get('more', 0)) > 20 and not s.get('hidden')
        scr = [r for r in read if any(deep(s) for s in r.get('scrolls', []))]
        said = [r for r in scr if all(s.get('cue') for s in r.get('scrolls', []) if deep(s))]
        line = '%-12s %5d cases, %4d with a fault' % (w, len(mine), len(faulty))
        if dnf:
            line += ', %d NOT READ (%s)' % (len(dnf), str(unread(dnf[0]))[:50])
        if ks and min(ks) < 1:
            line += ' | drawn smaller in %d, to %.2f at the least' % (sum(1 for k in ks if k < 1), min(ks))
        if sent:
            m = min(sent)
            line += ' | smallest sentence %.1f px (%s %s)' % m
        if scr:
            line += ' | scrolls in %d, says so in %d' % (len(scr), len(said))
        print(line)
        for n, c in kinds.most_common(top):
            print('      %5d x %-6s %-44s e.g. %s' % (c, n[0], n[1][:44], eg[n]))
        if '--sizes' in args and faulty:
            by = collections.Counter('%dx%d' % (r['w'], r['h']) for r in faulty)
            print('      by page: ' + ', '.join('%s %d' % kv for kv in sorted(by.items(), key=lambda kv: -kv[1])))
        bad_total += len(faulty)
        dnf_total += len(dnf)
        if base is not None:
            gone = new = still = 0
            newk = collections.Counter()
            neweg = {}
            both = 0
            for key, r in rows.items():
                if key[0] != w or key not in base or unread(r) or unread(base[key]):
                    continue
                both += 1
                a = set(name(f) for f in hard(base[key]))
                b = set(name(f) for f in hard(r))
                gone += len(a - b)
                still += len(a & b)
                for n in b - a:
                    new += 1
                    newk[n] += 1
                    neweg.setdefault(n, (r['v'], '%dx%d' % (r['w'], r['h'])))
                # (a window "fitted" by being drawn too small to read: its sentences smaller than before, and under 11 px)
                s0, s1 = base[key].get('minSentence'), r.get('minSentence')
                if s0 is None and base[key].get('minFont') is not None:
                    s0 = None                          # (a baseline read before sentences were recorded: nothing to compare)
                if s1 is not None and s1 < 10.95 and (s0 is None or s1 < s0 - 0.5) and (s0 is not None or r.get('winK', 1) < 1):
                    n = ('small', 'a sentence drawn smaller than before, under 11 px')
                    new += 1
                    newk[n] += 1
                    neweg.setdefault(n, (r['v'], '%dx%d %.1f px' % (r['w'], r['h'], s1)))
            print('      against the build before, %d cases in both: %d fault(s) gone, %d NEW, %d still there' % (both, gone, new, still))
            for n, c in newk.most_common(top):
                print('        NEW %5d x %-6s %-44s e.g. %s' % (c, n[0], n[1][:44], neweg[n]))
            new_total += new
    print('in all: %d cases, %d with a fault, %d not read%s' % (len(rows), bad_total, dnf_total, ('; %d NEW against the build before' % new_total) if base is not None else ''))
    return 1 if (new_total or dnf_total) else 0


if __name__ == '__main__':
    sys.exit(main())
