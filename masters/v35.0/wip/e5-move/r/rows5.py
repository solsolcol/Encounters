# rows5.py : what E5-MOVE's movement changes in e4c5, said to the net beforehand
import json
C='e4c5'; ALL='pho|e4ton|p5jun|p5koh'
R=[
 dict(seg='opening', kind='lens', **{'from':6,'to':28}, why="the number, the doors and the turn back from Ton go by their angle and take the time a head takes (R78)"),
 dict(seg='opening|film prepare|film bagtied|film devotee', kind='body', who=ALL, why="his people's walks: a corner walked round, the pace of their own feet, a foot that is down stays down, the head first into a turn and the hips last, a rest alive before and after a walk (R87, R91, R93)"),
 dict(seg='opening|film prepare|film bagtied|film devotee', kind='mover', who='group*|staffWrap*|duffel*|nagaStaff*|bagTied*', why="what they carry goes with them; the lens's pivot"),
 dict(seg='film devotee', kind='lens', **{'from':0,'to':56}, why="the last look by its angle; the gate's and the court's following a man who walks at his own pace"),
 dict(seg='film devotee|film bagtied', kind='seen', who='Buffer 33970*|Buffer 177705*|Buffer 10511*', why="Grandmaster Pho's near, middle and far bodies change places where he really stands now"),
 dict(seg='film devotee', kind='sound', who='u5step*', why="one more of Mr Koh's steps, as he comes into his doorway"),
 dict(seg='film prepare', kind='lens', **{'from':13,'to':20}, why="the look back from the door by its angle (R78)"),
 dict(seg='film bagtied', kind='lens', **{'from':83,'to':90}, why="to his teacher and back to the lift's doors by their angle; his own steps into the lift"),
 dict(seg='ending A|ending B|ending C|ending D', kind='body', who='pho*|a body of 14200 points', why="the five throws of water: his hand comes up over a second and is thrown down over the next, where it was flung from his lap to over his head at eleven metres a second"),
 dict(seg='ending A|ending B|ending C|ending D', kind='body', who='p5jun|p5collector', most=2, why="their heads after his look, by less than a centimetre or two"),
 dict(seg='ending A|ending B|ending C|ending D', kind='mover', who='group*', why="the drops leave his hand where it is; the lens's pivot"),
 dict(seg='film collector', kind='length', why="0.45 s more at its end: the last look down to the table is a look and not a jerk"),
 dict(seg='film collector', kind='lens', **{'from':0,'to':26}, why="the last look down to the table over a second and not a half (R78); before it PLAN-B's first shot from the doorway (the net tells both as one span)"),
 dict(seg='film collector', kind='body', **{'from':0,'to':26}, why="the film is 0.45 s longer: the same people go on in it; and PLAN-B's collector, his neck shorter and his head level (the net tells both as one span)"),
 dict(seg='film collector', kind='mover', who='group*|ceilfan*', why="the film is 0.45 s longer"),
 dict(seg='film collector', kind='light', why="the film is 0.45 s longer: the light as it was, for as long as it lasts"),
 dict(seg='film collector', kind='look', **{'from':23,'to':26}, why="the bars go 0.45 s later"),
 dict(seg='film collector', kind='words', **{'from':23,'to':26}, why="play's words come 0.45 s later"),
 dict(seg='phase *|press *|play begins', kind='body', who='e4ton|pho|p5jun|p5koh', most=3, why="the collar bones between two takes go by the weight of each: no hand leaps where one take gives way to another"),
 dict(seg='phase *|press *|play begins', kind='mover', who='staffWrap*|duffel*', most=3, why="what he carries goes with him"),
]
rows=[dict(chapter=C, **r) for r in R]; import sys
open(sys.argv[1],'w').write('[\n'+',\n'.join('  '+json.dumps(r,ensure_ascii=False) for r in rows)+'\n]\n'); print(len(rows),'rows')
