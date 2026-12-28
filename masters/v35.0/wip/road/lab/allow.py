# allow.py : what the road's piece means to change, for the net (tools/net/allow/e5c4-4.json; HEADS has 3)
import json
why="THE ROAD AT NIGHT (v35.0, 28 Dec 2026; docs/V35.0-SURVEY-E5-E4.md 1.4, docs/OPEN-ITEMS.md C21 8 to 11): "
R=[
 dict(chapter='e5c4',seg='*',kind='thing',who="Buffer 114045 < the road|Buffer 37593 < the road|Buffer 41540 < the road|Buffer 37593 < the village's edge|Buffer 41540 < the village's edge|w54rainfar_1 2823 < w54rainfar|w54angfar_1 2556 < w54angfar|Buffer 215341 < tree",sign='changed',why=why+"the same trees, each where it stood: their leaves cut into small ones by one painted sheet, lit by the lamps they stand under and dark between two of them, and drawn as the matte things they are (b_worldz_light.js leafy)"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 360 < the road|Buffer 372 < the road|Buffer 408 < the road|Buffer 456 < the road|Buffer 492 < the road|Buffer 576 < the road|Buffer 684 < the road',sign='changed',why=why+"the tufts of grass round each lamp, green in its light where they stood black and orange"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 2004 < the road|Buffer 744 < the road|Buffer 84 < the road|Buffer 816 < the road',sign='changed',why=why+"the chalets' clipped hedge, the bank's nearest wall of far trees and the clumps before its ends take the lamps' light and his torch on leaves; the drain's wet bed no longer a white strip"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 4 < the road',sign='changed',most=12,why=why+"the glow round each of the eight lamps: a small bright middle and a long soft fall in place of a disc with an edge, set in the lamp's own panel"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 4 < the road',sign='new',why=why+"the light in the damp air under each lamp, a soft cone, one card a lamp"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 37593 < the road|Buffer 41540 < the road',sign='new',why=why+"fourteen of the road's own trees before the far wall's second stretch across the road (C21, 10: smooth humps with straight cut sides), each with its far body"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 1992 < the road',sign='new',why=why+"young shoots standing up out of the chalets' hedge, so it does not end in a ruled line"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 3336 < the road',sign='new',why=why+"the drain's walls, with the headwalls at its ends facing both ways (C21, 8: violet holes at 18, 127, 138 and 268 m)"),
 dict(chapter='e5c4',seg='*',kind='thing',who='Buffer 3300 < the road',sign='gone',why=why+"the drain's walls as they were: replaced by the same walls with thirty-six corners more, Buffer 3336"),
 dict(chapter='e5c4',seg='*',kind='thing',who='w54angfar_1 2556 < w54angfar',sign='new',why=why+"six tall ones behind the village's block of flats, their crowns over its roof: from the road its parapet stood across the end of everything as a band ruled with a ruler"),
]
open('/tmp/claude-0/s/917798009212/scratchpad/ag/road/tree/tools/net/allow/e5c4-4.json','w').write(json.dumps(R,indent=1,ensure_ascii=False)+'\n'); print(len(R),'allowances')
