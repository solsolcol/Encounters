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
""",
'e4c2':"""
## 6. THE MOVEMENT (E5-MOVE, 25 Dec 2026)

- **Everybody's weights go on a spring**: as each line began and ended the speaker's head was thrown 2 to 3 cm and his hands 5 or 6 (the weight of a take set off at its greatest pace). A turn gathers its pace and is never faster than 180 degrees a second.
- **A look goes from one thing to the next**: Pong's head was thrown round by 11 to 42 degrees in one picture as he turned to speak to the lens; laid whole only on a cut or a seek.
- **On a cut's own picture the heads are laid before the lens reads them**: after every cut to a face it stood a degree or two aside for one picture and sprang.
- **She turns from the counter** (the opening) over a second and two thirds, her last of it with her first step: it was 170 degrees in nine tenths of a second and the rest in one picture. **Pong at the shutter** (endings B, C, D) takes the time a man takes.
- **The looks**: from his altar round and down to the phone (the call), over his counter; to Pong and back to the master (the visit), each from where the last one ended; his eyes down at his own "Yes"; down to the piece and up again (ending D).
- **His own steps** behind the two of them (ending D): at a stroll his eyes rode no step at all.
- Left, and why: Lersi Chin's hands under the picture's edge as the bowl changes places (nobody sees it).
""",
'e4c1':"""
## 6. THE MOVEMENT (E5-MOVE, 25 Dec 2026)

- **Everybody's weights go on a spring, a look goes from one thing to the next, and on a cut the heads are laid before the lens reads them**: as in chapter 2 (docs/V35.0-E4C2.md section 6): the same people's code.
- **The seated take of Pong and the taxi uncle** (one take) is two pieces set together at 2.67 s: the head sprang 2 cm there every 5.3 seconds, and in the pickup and the taxi the lens on it sprang with it. The join is gone over in even steps and the take's end goes over to its first picture (at run time; the file is not touched).
- **Pong comes out after him** (ending D) and **walks ahead of him** (ending A) facing the way he goes from the first picture: for one picture he stood facing the way he had come, and swung round by 155 degrees and more.
- **The looks**: down to his phone in the opening, the lens closing with it (it sprang 12 degrees on the next cut, from the same eye); to Pong at the wheel and back to the road (the opening, endings A and B): ninety degrees by their angle over a second and two thirds, where a slid point had gone round at 220 degrees a second; from Pong round to the master; up too fast (ending C), the lens opening as he springs up; over his shoulder to Pa Noi; the turn to walk on (ending D); the taxi's window and windscreen.
- Left, and why: the storm's cuts are made in the dark between two flashes; the camera beside the pickup drives as fast as it does; the lens slides along his cases in the opening.
"""}
k=sys.argv[1]; p=T+'docs/V35.0-%s.md'%k.upper(); s=open(p,encoding='utf-8').read(); i=s.find('\n## 6. THE MOVEMENT'); s=(s[:i]+'\n' if i>=0 else s); open(p,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+D[k]); print(p[-14:],'written')
