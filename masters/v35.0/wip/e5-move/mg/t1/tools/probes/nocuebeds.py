"""nocuebeds.py (v33.0, M9: plan §17.2) · THE STRETCHES voicescan CALLS BARE, READ AGAINST THE BEDS THAT PLAYED.
voicescan.mjs walks a chapter's films without a browser and so cannot see the music a film plays as a BED (a loop its own
frame sets, e5c5's endBeds: its blind spot, written at its head); bedtrack.mjs records every bed's gain through every film in
a browser. This reads the two together: for every stretch voicescan prints as "NO CUE (the beds only)", which music beds
(names starting with the chapter's music prefix) were up in it and the least music gain at any moment of it. A stretch
with no music bed up is a fault (R56 of e5c3: "There must always be some music at any point in this chapter").
   python3 -I tools/probes/nocuebeds.py <beds.json from bedtrack> <voicescan's output> [music prefix, default u55m]
Exit 1 if any bare stretch has no music bed up, or one falls under 0.05 of its own level for more than a moment."""
import json, re, sys
beds_all = json.load(open(sys.argv[1])); scan = open(sys.argv[2]).read().split('\n'); PRE = sys.argv[3] if len(sys.argv) > 3 else 'u55m'
film, bad = None, 0
for L in scan:
    m = re.match(r'^(opening film|film \w+|ending \w):', L)
    if m: film = m.group(1); continue
    m = re.search(r'no voice\s+([\d.]+) →\s+([\d.]+).*NO CUE', L)
    if not m or not film: continue
    a, b = float(m.group(1)), float(m.group(2)); beds = beds_all.get(film, {})
    at = {}
    for n, tr in beds.items():
        if not n.startswith(PRE): continue
        for t, g in tr:
            if a <= t <= b: at[t] = max(at.get(t, 0), g)
    least = min(at.values()) if at else 0
    low = sum(1 for g in at.values() if g < 0.05)
    mus = sorted({n for n, tr in beds.items() if n.startswith(PRE) and any(a <= t <= b and g > 0.02 for t, g in tr)})
    fault = not mus or low > 2
    bad += fault
    print(f'{film:12} {a:6.2f} to {b:6.2f} s: {",".join(mus) or "NO MUSIC BED"}; least music gain {least:.3f}' + ('  FAULT' if fault else ''))
print('every bare stretch has music under it' if not bad else f'{bad} stretch(es) with no music')
sys.exit(1 if bad else 0)
