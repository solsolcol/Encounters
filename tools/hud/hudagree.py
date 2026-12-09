#!/usr/bin/env python3
"""hudagree — TWO METHODS THAT MUST AGREE, for collisions (docs/HUD-LAYOUT-PLAN.md section 3 and section 9 D; v30.0, build 39).

The game counts for itself the things its placing logic could not put clear of everything (main.js hudFit: `breach`,
kept in every case of a sweep as fit.breach). The check, which shares no code with it, hit-tests the page and reports
every two things whose drawn shapes share pixels (tools/hud/hudcheck.js: `meet`). Read side by side, case by case:

  the game says "all clear" and the check finds two placed things meeting  -> the logic is blind to that pair
  the game says "n still meeting" and the check finds none                 -> the logic's own measure is too wide

Either is a lead, written out with its case. A run with neither is the two methods agreeing on every case.

    python3 tools/hud/hudagree.py <sweep>.jsonl [...]
"""
import json, sys

def main(files):
    n = blind = wide = both = clear = 0
    out = []
    for f in files:
        for line in open(f):
            line = line.strip()
            if not line:
                continue
            try:
                c = json.loads(line)
            except ValueError:
                continue
            fit = c.get('fit') or {}
            if c.get('dnf') or not fit.get('on'):
                continue
            n += 1
            meets = [x for x in c.get('faults', []) if x.get('kind') == 'meet']
            b = int(fit.get('breach') or 0)
            tag = '%s %sx%s' % (c.get('state'), c.get('w'), c.get('h'))
            if not b and not meets:
                clear += 1
            elif b and meets:
                both += 1
            elif meets:
                blind += 1
                out.append('  the game says clear, the check finds %d meeting: %s: %s' % (len(meets), tag, '; '.join('%s | %s (%s px)' % (x.get('a'), x.get('b'), x.get('px')) for x in meets[:3])))
            else:
                wide += 1
                out.append('  the game says %d still meeting, the check finds none: %s (gave %s)' % (b, tag, json.dumps(fit.get('gave'))[:160]))
    print('%d cases with the placing logic at work: both say clear in %d, both say something meets in %d; THEY DISAGREE in %d (the game blind to a pair: %d; the game counting what is not there: %d)' % (n, clear, both, blind + wide, blind, wide))
    for l in out[:60]:
        print(l)
    if len(out) > 60:
        print('  ... and %d more' % (len(out) - 60))
    return 1 if out else 0

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    sys.exit(main(sys.argv[1:]))
