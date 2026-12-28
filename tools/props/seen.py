#!/usr/bin/env python3
"""seen.py <folder of seen.mjs's .json> [--top N] [--ch ch4,...] [--all] · THE TABLE: every thing made in code, over the chapters, by how much of his picture it fills (a hundredth of the picture for a second = 1). Things of one paint, one shape and one size are one row (n: how many of them). ground, sky, walls, floors and ceilings (flat, and larger than 6 m2) are told apart (F): they are src/place's."""
import json, sys, glob, os
A = sys.argv[1:]; D = A[0]; TOP = int(A[A.index('--top') + 1]) if '--top' in A else 60; ONLY = A[A.index('--ch') + 1].split(',') if '--ch' in A else None; ALL = '--all' in A; rows = []
for f in sorted(glob.glob(D + '/**/*.json', recursive=True)):
    J = json.load(open(f)); c = J.get('ch') if isinstance(J, dict) else None
    if not c: continue
    if ONLY and c not in ONLY: continue
    G = {}
    for t in J['things']:
        z = sorted(t['size']); flat = z[1] * z[2] > 6 and z[0] < 0.4 or t['g'] in ('PlaneGeometry', 'CircleGeometry') and z[1] * z[2] > 6 or t['g'] in ('SphereGeometry', 'SkyGeometry') and z[2] > 40
        k = (t['m'], t['c'], t['map'], t['g'], tuple(round(v, 1) for v in z)); r = G.setdefault(k, dict(t, ch=c, s=0, n=0, at=[], F=flat)); r['s'] += t['s'] * 100; r['n'] += max(1, t['inst']); r['at'].append(t['at']); r['peak'] = max(r['peak'], t['peak']); r['secs'] = J['secs']
    rows += G.values()
rows.sort(key=lambda r: -r['s']); n = 0
print('ch    fill   peak  n   shape            size (m)              paint                          best at            where')
for r in rows:
    if r['F'] and not ALL: continue
    n += 1
    if n > TOP: break
    print('%-5s %6.0f %4.0f%% %3d %-16s %-20s %-30s %-18s %s %s' % (r['ch'], r['s'], r['peak'] * 100, r['n'], r['g'].replace('Geometry', '') + ('*%d' % r['tris'] if r['tris'] > 12 else ''), 'x'.join('%.2g' % v for v in r['size']), (r['m'] or '-') + ' ' + r['c'] + ('/m' if r['map'] else ''), r.get('best', ''), ','.join('%.0f' % v for v in r['at'][0]), r['name'][:40]))
