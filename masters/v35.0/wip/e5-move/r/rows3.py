# rows3.py : what E5-MOVE's movement changes in e4c3, said to the net beforehand
import json, sys
C='e4c3'; END='ending A|ending B|ending C|ending D'
R=[
 dict(seg='opening', kind='lens', **{'from':7,'to':13}, why="the lean from the laptop to the notebook over two and a half seconds, begun a little sooner (R78)"),
 dict(seg='film answers', kind='lens', **{'from':13,'to':25}, why="down to his bai sri and back, and down to his own hands and back: each look has the time its angle wants (R78)"),
 dict(seg='film festival|phase festival*|press festival*', kind='body', who='pho*|*pho', why="his handful of petals is thrown by a man: his hand comes up over a second and forward over the next, where it was flung up at six and a half metres a second and shaken"),
 dict(seg='film between|film festival|'+END, kind='body', who='*ton*', why="the collar bones between two takes go by the weight of each: Ton's hands no longer leap 7 to 9 cm as he begins and ends a line"),
 dict(seg=END, kind='body', who='*pho*|*aunt*|a body of*', why="his hands go from the bowl straight to the handful, the throw is a throw, and once the bowl is taken they come down slowly behind his look at the altar"),
 dict(seg=END+'|film festival|phase festival*|press festival*', kind='mover', who='*', why="the petals leave his hand where it is now; the lens's pivot"),
 dict(seg='ending A', kind='lens', **{'from':20,'to':46}, why="the turn to Ton is half a circle and has two seconds, begun as the bow ends; from Ton down to the mats in a second and a half (R78)"),
 dict(seg='ending D', kind='lens', **{'from':24,'to':27}, why="behind his closed eyes the lens changes in one picture and not in two"),
 dict(seg='phase *|press *|play begins', kind='body', who='*', most=9, why="the same collar bones, in play: no hand leaps where one take gives way to another"),
]
open(sys.argv[1],'w').write('[\n'+',\n'.join('  '+json.dumps(dict(chapter=C, **r),ensure_ascii=False) for r in R)+'\n]\n'); print(len(R),'rows')
