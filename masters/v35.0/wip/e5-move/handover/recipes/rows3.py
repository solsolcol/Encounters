# rows3.py : what E5-MOVE's movement changes in e4c3, said to the net beforehand
import json, sys
C='e4c3'; END='ending A|ending B|ending C|ending D'
R=[
 dict(seg='opening', kind='lens', **{'from':7,'to':13}, why="the lean from the laptop to the notebook over two and a half seconds, begun a little sooner (R78)"),
 dict(seg='film answers', kind='lens', **{'from':13,'to':25}, why="down to his bai sri and back, and down to his own hands and back: each look has the time its angle wants (R78)"),
 dict(seg='film between|film festival|'+END, kind='body', who='*ton*', why="the collar bones between two takes go by the weight of each: Ton's hands no longer leap 7 to 9 cm as he begins and ends a line"),
 dict(seg=END, kind='body', who='*pho*|*aunt*|a body of*', why="his hands go from the bowl straight to the handful, the throw is a throw, and once the bowl is taken they come down slowly behind his look at the altar"),
 dict(seg='film answers', kind='seen', who='stock:w3*|w3*', **{'from':13,'to':24}, why="the same things change from their far bodies to their near ones (and back) a fifth of a second later or sooner, as the looks to his bai sri and to his own hands come round in their own time"),
 dict(seg='film answers', kind='seen', sign='gone', who='stock:w3chrys*', **{'from':23,'to':24}, why="nobody and nothing is gone: for a third of a second the vase of chrysanthemums changed from its far body to its near one and back, on the edge of the picture; the second look goes past it in its own time and it keeps the far one"),
 dict(seg='ending A', kind='seen', who='Buffer *', **{'from':27,'to':29}, why="the same people change to their near bodies a fifth of a second sooner, as the turn to Ton begins sooner"),
 dict(seg='ending A', kind='lens', **{'from':20,'to':46}, why="the turn to Ton is half a circle and has two seconds, begun as the bow ends; from Ton down to the mats in a second and a half (R78)"),
 dict(seg='ending D', kind='lens', **{'from':24,'to':27}, why="behind his closed eyes the lens changes in one picture and not in two"),
 dict(seg='phase *|press *|play begins', kind='body', who='*', most=9, why="the same collar bones, in play: no hand leaps where one take gives way to another"),
]
open(sys.argv[1],'w').write('[\n'+',\n'.join('  '+json.dumps(dict(chapter=C, **r),ensure_ascii=False) for r in R)+'\n]\n'); print(len(R),'rows')
