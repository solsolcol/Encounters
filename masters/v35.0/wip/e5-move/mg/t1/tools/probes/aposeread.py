# tools/probes/aposeread.py: apose.py's output read against the standing bars (CLAUDE.md, "A BODY'S REFERENCE PICTURE
# STANDS IN HIS A POSE, PASSED BY NUMBERS"): one verdict a picture, one line a hand, never a judgement by eye.
#   the wrist within 5 degrees of the forearm's line · the hand edge-on from the front (its width across the knuckles no
#   more than 0.25 of its length) · no finger kink over 10 degrees · the hand 0.105 to 0.12 of the body's height
# Where apose.py ran with --jitter the MEDIANS are judged (a hand 60 px wide reads a kink 10 once and 11 the next on the
# same pixels), and a hand whose lowest and highest readings stand either side of a bar is marked AT THE BAR: it passes,
# and the record says how close.
#   python3 -I tools/probes/aposeread.py <apose.py's output file> [...]
import json, re, sys
BAR = {'wrist': 5.0, 'wl': 0.25, 'kink': 10.0, 'hand': (0.105, 0.12)}
dec = json.JSONDecoder()
def read(path):
    pic = None; rows = {}
    for ln in open(path, encoding='utf-8', errors='replace'):
        m = re.match(r'^== (\S+)', ln)
        if m: pic = m.group(1); rows[pic] = {}; continue
        m = re.match(r'^\s+(right|left) (\{.*)$', ln)
        if m and pic:
            try: rows[pic][m.group(1)] = dec.raw_decode(m.group(2))[0]   # a log line may follow the object on its line
            except ValueError: rows[pic][m.group(1)] = None
    return rows
def hand(d):
    if not d or d.get('hand') == 'NOT FOUND': return None
    j = 'finger_kink_2d_med' in d
    k = d['finger_kink_2d_med'] if j else d['finger_kink_2d']
    k = {n: v for n, v in k.items() if v is not None}
    worst = max(k, key=k.get); kk = k[worst]
    w = d['wrist_inplane_med'] if j else d['wrist_inplane_deg']
    wl = d['width_over_length_med'] if j else d['width_over_length_2d']
    hh = d['hand_over_height']
    ok = abs(w) <= BAR['wrist'] and wl <= BAR['wl'] and kk <= BAR['kink'] and BAR['hand'][0] <= hh <= BAR['hand'][1]
    at = []
    if j:
        rng = d.get('finger_kink_2d_range') or {}
        hi = max((v[1] for v in rng.values() if v), default=kk); lo = min((v[0] for v in rng.values() if v), default=kk)
        if lo <= BAR['kink'] < hi: at.append('a finger kink read %.1f to %.1f over %d crops' % (min(rng[worst]), max(rng[worst]), d['jitter_found'][0]))
        wr = d.get('wrist_inplane_range')
        if wr and min(abs(wr[0]), abs(wr[1])) <= BAR['wrist'] < max(abs(wr[0]), abs(wr[1])): at.append('the wrist read %+.1f to %+.1f' % tuple(wr))
    return dict(j=j, w=w, wl=wl, kk=kk, worst=worst, hh=hh, ok=ok, at=at, arm=d.get('arm_out_deg'), found=d.get('jitter_found'))
bad = 0
for path in sys.argv[1:]:
    for pic, R in read(path).items():
        hs = {s: hand(R.get(s)) for s in ('right', 'left')}
        ok = all(h and h['ok'] for h in hs.values()); bad += 0 if ok else 1
        print('%-16s %s%s' % (pic, 'PASS' if ok else 'FAIL', '' if not ok or not any(h['at'] for h in hs.values()) else '  (AT THE BAR: see below)'))
        for s, h in hs.items():
            if not h: print('     %-5s hand NOT FOUND' % s); continue
            print('     %-5s wrist %+5.1f   width/length %.2f   worst finger kink %4.1f (%s)   hand %.3f of the height   arm %s out   %s%s' % (
                s, h['w'], h['wl'], h['kk'], h['worst'], h['hh'], h['arm'], 'medians of %d readings' % h['found'][0] if h['j'] else 'one reading', '' if h['ok'] else '   <-- FAILS'))
            for a in h['at']: print('           at the bar: ' + a)
sys.exit(1 if bad else 0)
