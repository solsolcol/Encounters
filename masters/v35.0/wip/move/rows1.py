# rows1.py : what E5-MOVE's movement changes in e4c1, said to the net beforehand (after the net's own words of 28 Dec 2026, read line by line)
import json, sys
C='e4c1'
R=[
 dict(seg='*', kind='body', who='firstmaster|fmshadow*|owner|e4noi|e4pong*|sitwoman|sitangry|e4dog', most=8, why="everybody's weights go on a spring and not at their greatest pace from the first picture: no head thrown 2 to 3 cm and no hand 5 or 6 as a line begins or ends; the seated take's join is gone over in even steps; Pong comes out and goes ahead of him facing the way he goes (R87, R91)"),
 dict(seg='ending C', kind='lens', **{'from':9,'to':38}, why="up too fast: the lens opens as he springs up, where it sprang thirty degrees wider in one picture; over his shoulder to Pa Noi and back by its angle, over the time a head takes (R78)"),
 dict(seg='film storm|ending *|phase *|opening', kind='lens', most=1, why="on a cut's own picture the heads are laid before the lens reads them: it stood a degree aside for one picture and sprang"),
 dict(seg='ending C', kind='mover', who='Sphere 1625*', **{'from':25,'to':52}, why="what hangs on his eyes goes with them over his shoulder"),
 dict(seg='opening', kind='seen', who='stock:*', **{'from':30,'to':32}, why="the same amulets on his shelves change to their near bodies (and back) up to nine tenths of a second sooner, as his look goes down to the phone over the time a head takes"),
 dict(seg='opening', kind='seen', sign='gone', who='stock:e4pidta 615x2*|stock:e4pidta 3174x2*', **{'from':30.5,'to':31.6}, why="the same two amulets changed to their far bodies for seven tenths of a second and back, as his look fell in one second; as it goes down over the time a head takes they keep their near ones: nothing leaves the picture"),
 dict(seg='ending C', kind='seen', who='stock:*', **{'from':9,'to':10.5}, why="the same amulets change to their far bodies up to half a second later, as the lens opens with him instead of springing wide"),
 dict(seg='ending C', kind='paint', who='Buffer 24*|Buffer 26*|Buffer 30*', **{'from':9.5,'to':10.5}, why="the smoke's points are as large as the lens makes them: it opens over four tenths of a second"),
 dict(seg='phase called', kind='press', who='*ask-pong*', why="Pong stands where his feet are as he rests: his mark goes with him, 3 cm"),
]
open(sys.argv[1],'w').write('[\n'+',\n'.join('  '+json.dumps(dict(chapter=C, **r),ensure_ascii=False) for r in R)+'\n]\n'); print(len(R),'rows')
