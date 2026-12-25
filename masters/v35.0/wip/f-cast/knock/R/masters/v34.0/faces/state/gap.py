# gap.py : the gap table, out of lineup.json (table.py) : Until Dawn calm / upset / waiting, ours speaking / ours not
import json
d=json.load(open('lineup.json')); C=[('calm','talk'),('upset','talk'),('ours','talk'),('wait','rest'),('ours','rest')]
def g(k,c): r=d[c[0]][c[1]]; return r.get(k) if r else None
def m(v): return '-' if v is None or v!=v else ('%.2f'%v if abs(v)<1 else '%.1f'%v if abs(v)<20 else '%.0f'%v)
def mid(k): return [m(g(k,c)[1]) if g(k,c) else '-' for c in C]
def one(k): return [m(g(k,c)) if g(k,c) is not None else '-' for c in C]
rows=[('seconds measured',one('secs')),('inner-brow moves of 1 mm or more, in 10 s',one('brow inner moves per 10 s')),('outer-brow moves, in 10 s',one('brow outer moves per 10 s')),('size of one inner-brow move, mm (middle)',mid('brow inner size mm')),('its time on the way, s (middle)',mid('brow inner time in s')),('brows drawn together or apart, in 10 s',one('knit moves per 10 s')),
('cheek moves of 1 mm or more, in 10 s',one('cheek moves per 10 s')),('lip-corner moves of 1.5 mm or more, in 10 s',one('corner moves per 10 s')),('range of the nostrils\' width, mm',one('ala_range')),('range of the lids\' opening, blinks left out, mm',one('lid_open_range')),
('mouth opening, the widest 5 %, mm',one('gap95')),('its speed, the fastest 5 %, mm a second',one('gap_speed95')),('mouth openings a second',one('opens')),('left against right, brows, mm',one('asym_brow')),('left against right, lip corners, mm',one('asym_corner')),('left against right, lids, mm',one('asym_lid')),
('blinks a minute',one('blinks a minute')),('looks a minute',one('looks a minute')),('a look is held, s (middle)',mid('hold s')),('head turn / nod / tilt, range, degrees',['%s / %s / %s'%(m(g('yaw_range',c)),m(g('pit_range',c)),m(g('rol_range',c))) if g('secs',c) else '-' for c in C]),('head speed, middle / fastest 5 %, degrees a second',['%s / %s'%(m(g('head_speed_med',c)),m(g('head_speed95',c))) if g('secs',c) else '-' for c in C])]
print('| Measured alike | UD calm, speaking | UD upset, speaking | OURS speaking | UD waiting, listening | OURS not speaking |\n|---|---|---|---|---|---|')
for a,b in rows: print('| '+a+' | '+' | '.join(b)+' |')
