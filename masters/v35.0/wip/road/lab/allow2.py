# allow2.py <tree> : what the light on people means to change, for the net (tools/net/allow/e5c4-5.json; HEADS has 3, the road 4)
import json, sys
why = "THE LAMPS ONE SEES, ON EVERYBODY (v35.0, 28 Dec 2026; docs/V35.0-E5C4.md 2.3): "
T = "< the tree's hold on Ryan (the game's last*"
R = [
 dict(chapter='e5c4', seg='*', kind='thing', who='the phones in their hands 9 < the road|the phones* light on the path 4x* < the road', sign='new', why=why + "the phone each of the nine holds down at the path, a small cold light at the hand and what it lights before their feet (the plan's 8: \"lit by their own phones\"); off under the ten torches that point into the tree, off in the morning"),
 dict(chapter='e5c4', seg='*', kind='thing', who='the fallen torch*s light 4 ' + T, sign='new', why=why + "the light of the torch that fell at Ryan's feet, lying on the path and the grass as light on them"),
 dict(chapter='e5c4', seg='*', kind='thing', who='Plane 4 ' + T, sign='gone', why=why + "the white spindle that lay there in its place and lit nothing (a judge, 28 Dec 2026)"),
 dict(chapter='e5c4', seg='*', kind='seen', who='the fallen torch*s light 4 ' + T, why=why + "it comes and goes with the torch, as the spindle did"),
 dict(chapter='e5c4', seg='*', kind='seen', who='Plane 4 ' + T, sign='gone', why=why + "the spindle, whose light this is now"),
]
open(sys.argv[1] + '/tools/net/allow/e5c4-5.json', 'w').write(json.dumps(R, indent=1, ensure_ascii=False) + '\n'); print(len(R), 'allowances')
