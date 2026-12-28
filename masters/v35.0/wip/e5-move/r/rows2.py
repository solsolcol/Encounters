# rows2.py : what E5-MOVE's movement changes in e4c2, said to the net beforehand
import json, sys
C='e4c2'
R=[
 dict(seg='opening', kind='lens', **{'from':13,'to':22}, why="down to the counter and up again over the time a head takes; the lens that watches her go rides on her as she turns over a second and two thirds (R78, R91)"),
 dict(seg='film call', kind='lens', **{'from':22,'to':41.2}, why="from his altar round and down to the phone by its angle, his eyes down first and over the counter, two seconds and a half where it was one and seven tenths; from the door to the case under the glass over a second and a half (R78)"),
 dict(seg='film visit', kind='lens', **{'from':7.5,'to':20}, why="to Pong and back to the master, each look from where the last one ended (R78)"),
 dict(seg='film exam', kind='lens', **{'from':9,'to':12}, why="his eyes drop at his own \"Yes\" over eight tenths of a second, where they fell in four (R78)"),
 dict(seg='ending D', kind='lens', **{'from':5.5,'to':32}, why="his own steps behind the two of them, which a stroll did not carry; down to the piece and up again by its angle (R78)"),
 dict(seg='film *|ending *|phase *', kind='lens', most=1, why="on a cut's own picture the heads are laid before the lens reads them: it stood a degree aside for one picture and sprang"),
 dict(seg='*', kind='body', who='e4pong|lersichin|e4stall|sitwoman|sitangry', why="everybody's weights go on a spring and not at their greatest pace from the first picture: no head thrown 2 to 3 cm and no hand 5 or 6 as a line begins or ends; she turns from the counter, and Pong at the shutter, over the time a person takes (R87, R91)"),
 dict(seg='*', kind='mover', who='group #*', why="the people themselves as they turn: over the time a person takes"),
 dict(seg='film call|ending D', kind='seen', who='stock:*', **{'from':22,'to':33}, why="the same amulets under his glass change to their near bodies (and back) a fifth of a second sooner or later, as the look comes over them in its own time"),
]
open(sys.argv[1],'w').write('[\n'+',\n'.join('  '+json.dumps(dict(chapter=C, **r),ensure_ascii=False) for r in R)+'\n]\n'); print(len(R),'rows')
