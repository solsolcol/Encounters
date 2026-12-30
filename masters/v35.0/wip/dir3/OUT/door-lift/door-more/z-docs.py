# the chapter's page: the door and the lift told again (docs/V35.0-E5C3.md 7.3, 7.4)
import sys
p=sys.argv[1]+'/docs/V35.0-E5C3.md'; s=open(p,encoding='utf-8').read()
if '7.3 The door (42 s)' in s: print('docs: there'); sys.exit(0)
i=s.index("### 7.3 The door (25 s)"); j=s.index("### 7.4 The lift (19 s)"); k=s.index("### 7.5 Ending A")
door='''### 7.3 The door (42 s): "It did not welcome me"

(28 Dec 2026, told again whole to the new talk, R300 and R301: "fuller dialogue to feel more like a movie". The film was 25 s of what it is; it is now also what it does to him, and who comes back for him.)

**What it is about:** a door that says yes, a room that says no, and a friend who is more afraid than he is and comes back all the same.
**Whose film:** his until he is on the floor; then Desmond's.
**First second, last second:** a small green lamp that says please; a man alone before an open door, his friend sent away from it.
**The one idea:** THE HOUSE'S OWN PICTURE MOVES. All night it has looked at people from the same spot, dead still (THE PICTURE OF A WELCOME). Here, for the first time, it goes at one.

| # | s | what happens | the picture, and why there | what the player has from it |
|---|---|---|---|---|
| 1 | 0.0 | the card, the beep, the green lamp | HIS OWN EYES: the player has pressed it (R20) | the door says yes |
| 2 | 2.3 | the door opens | THE PICTURE OF A WELCOME, 304's to the centimetre, and no lamp in it. At 304 he came straight in. Here he stops; Desmond's face behind his shoulder. His eyes go over the room, pass across us, and come back | he is looked at; he does not know by whom |
| 3 | 5.3 | nothing; then his sight is forced open | HIS OWN EYES: a room like his, two beds, a curtain that lifts behind a shut window (fear held back: five seconds of nothing). His sight is forced open and somebody has been standing there all the time; and it comes (Chad's R18, R24) | |
| 4 | 8.2 | the same half second, from where it came | the picture that never moves GOES AT HIM: his fear, once, large | the lens was it |
| 5 | 8.7 | the blow | the same take: he is torn away from us, out of the door, across the corridor; a shut door stops him; he goes down it. We stand on the sill: it does not leave its room | cause and body in one picture; he has been put out |
| 6 | 10.5 | the tubes go, but the one by the lift | FROM THE DEAD END, dead still: a man on the floor, a door open on nothing, his friend going backwards | how far it is to the light |
| 7 | 13.1 | "I'm not able to make out fully what it is." | his face, from the floor; he lifts his eyes to the door and does not look away again | hurt |
| 8 | 15.6 | "It did not welcome me. It was chasing me away." | THE PICTURE OF A WELCOME a third time, and he is a small man on a floor outside it; and it is coming nearer again, slowly | the chapter's word on the chapter's picture |
| 9 | 19.5 | the chant | THE NEAREST FACE: his lips begin without him; down the corridor his friend hears it too | it is not he who speaks |
| 10 | 22.2 | he blows | from the side: gold, up from the floor and over to the black door | |
| 11 | 22.9 | what it does | FROM INSIDE: the picture is thrown back through the room to where it always stood; the beds gold for a breath, and nobody by them | it gave way |
| 12 | 24.1 | "...they simply came out." "Brother...!" | the two: the tubes come back down the corridor to him; then what is sharp is his friend; and he comes | |
| 13 | 29.3 | "You okay? Can you stand?" | what he sees from the floor: a face come back for him, and right behind it, open, black, the door. His friend has turned his back on it | dread, for the other |
| 14 | 31.1 | "Come, hold my arm." | he is pulled up. The only hand anybody gives him in this corridor (in C he will sit in this same place, and nobody comes) | |
| 15 | 33.3 | "Don't look inside." | FROM INSIDE, past his friend's shoulder: he is looking at us | |
| 16 | 35.0 | "I'm not looking. I'm not looking!" | his friend's face, eyes shut tight; behind his shoulder what he is not looking at | he is a child, and brave |
| 17 | 38.1 | "The lift. Go." | the dead end again: his friend runs for the light; he stays between him and the door | why he is the one who backs away (the game that follows) |
| 18 | 40.2 | it gathers again | HIS OWN EYES, and into play | |

'''
lift='''### 7.4 The lift (52 s): the smallest room in the house

(told again whole, 28 Dec 2026: it was 19 s and three lines.)

**What it is about:** two men get their breath back in the only room nobody can be chased out of. One asks whether he did something wrong; the other says no, that's fine; and his hand says otherwise.
**Whose film:** Desmond's, until he asks about the hand. **First second, last second:** a door that shuts something out; a door that lets somebody in.
**The one idea:** the lift stops by itself at the third floor. Its doors open on a long lit corridor, and nobody. They close. Nothing else happens; and only after it can either of them say what is true.

Pictures: from beside 508 the bright box shuts, far off (it does not come after them) · two men side by side, eyes on the doors · past Desmond's shoulder: "I don't know" · Desmond to the doors, "I even took my shoes off" · Zavier asks what matters · Desmond, a boy who is asked who broke it · "Is that bad?" on the one who has to answer · from behind them: 4, 3, and there it stops; the doors open; nobody · and from that corridor, as this house looks at everybody: two men in a small bright box, looking at us; the doors shut on them · "Then why is your hand shaking?" · the hand · the opening's picture of a tired man in this same steel box: "It hit me quite hard. Give me a minute" · the two again, nearer to one another than before; then he remembers his bag · past Pim at her desk: the box opens on the hall.

'''
s=s[:i]+door+lift+s[k:]; open(p,'w',encoding='utf-8').write(s); print('docs: the door and the lift')
