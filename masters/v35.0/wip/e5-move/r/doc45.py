# doc45.py <key> : the movement's own words, into the chapter's page (docs/V35.0-<KEY>.md), at its end
import sys
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/t3/'
D={
'e4c5':"""
## 6. THE MOVEMENT (E5-MOVE, 25 Dec 2026)

Everybody's walks, turns, reaches and looks in every film but the Naga's and the fight, which are Chad's message by message and are the same to the picture.

- **Walks**: a corner is walked round (his facing and his way were the leg's he was on, and both changed in one picture, up to 80 degrees); each walks at the pace his own feet cover (Pho 1.51 m/s, Ton 1.38, Jun 1.40, Mr Koh 1.27, read by the toe that is down: every foot had slid by a sixth, Ton's 17 to 26 cm a step, 3 to 10 now); a rest before and after a walk is alive (every one of them stood it out on its last picture, frozen); a turn takes the time its angle wants, the head first.
- **Mr Koh's door**: the leaf swung through him; he stands at its handle's side and comes into the doorway as it passes him.
- **The holy water**: each of the five throws is a throw: the hand up over a second, down and forward over the next (it was the beginning of a cheer, flung up at five and a half metres a second and shaken).
- **His teacher's drawing-in** (three rooms) at the take's own pace.
- **The looks** in the opening, the last look, the look back from the door, the four endings: by their angle, over the time a head takes. The collector's film is 0.45 s longer at its end for it.
- **No hand leaps** where one take gives way to another (the collar bones go by the weight of each: films and play).
- Left, and why: the Naga's film (his); the hit at 26.6 to 26.8 s of the opening (R105, meant); the violet's lens in the tied bag's film (R161, R184, his).
""",
'e4c3':"""
## 6. THE MOVEMENT (E5-MOVE, 25 Dec 2026)

- **The petals**: Grandmaster Pho's handfuls are thrown by a man: the hand comes up over a second and forward over the next, the petals leaving it as it starts to come (it was a cheer's beginning, flung up at six and a half metres a second and shaken twice over his head). The festival, the close, the four endings and play.
- **Ton's hands** no longer leap 7 to 9 cm as each of his lines begins and ends (the collar bones between two takes go by the weight of each).
- **The bowl taken from him**: his hands go from the bowl straight to the handful, and come down slowly once it is gone, behind his look at the altar.
- **The looks**: to the notebook, to his bai sri and back, to his own hands and back, the half circle to Ton, from Ton down to the mats: by their angle, over the time a head takes.
- Left, and why: the two dancers' bent knees (their dance); three points of the serving woman's hand in the altar's cloth, as before.
"""}
k=sys.argv[1]; p=T+'docs/V35.0-%s.md'%k.upper(); s=open(p,encoding='utf-8').read(); i=s.find('\n## 6. THE MOVEMENT'); s=(s[:i]+'\n' if i>=0 else s); open(p,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+D[k]); print(p[-14:],'written')
