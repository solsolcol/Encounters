# docs3.py <tree> : the seams' row says what the light can be told of a place's own traced light; the net's reasons for the hotel's people
import sys, json
T = sys.argv[1].rstrip('/') + '/'
s = open(T + 'docs/SEAMS.md', encoding='utf-8').read(); a = "`place(x, z)` which place a spot is in."; assert s.count(a) == 1, s.count(a)
s = s.replace(a, "`place(x, z)` which place a spot is in, `run(x, z, dx, dz)` how far a shade may run along the ground there, `cube(x, y, z, out)` the place's own traced light at a spot from each of six sides, in the walls' own measure (e5c3's hotel: somebody stands as bright as the wall beside them and goes dark with it when a tube dies; the lamps then give only a face its side), `wall(x, z, out)` the wall nearest a spot, for the soft shade of whoever stands against it.")
open(T + 'docs/SEAMS.md', 'w', encoding='utf-8').write(s)
W = "THE HOTEL'S OWN LIGHT, ON ITS PEOPLE (v35.0, 28 Dec 2026, his R291; masters/v31.0/parts/c_castlight.js): "
R = [dict(chapter='e5c3', seg='*', kind='thing', who='the shade under *', sign='new', why=W + 'the soft shade under each shoe'), dict(chapter='e5c3', seg='*', kind='thing', who='the shade beside *', sign='new', why=W + 'the soft shade of whoever stands against a wall')]
open(T + 'tools/net/allow/e5c3-light.json', 'w', encoding='utf-8').write(json.dumps(R, indent=1) + '\n'); print('docs3 laid')
