# The Golden Mile's opening: a played scene (1 January 2027; his words R398 to R438)

87.5 seconds, eighteen shots, the music and the steps written to them. The whole scene with what each shot tells stands in docs/telling/e3c3-opening.md, his own criteria at its head; the shots in masters/up/e3c3/parts/films.js.

The story in one breath: the chapter before ended "I could hide it. Then came Buddha Day." On the bus to the Golden Mile a chanting plays from somebody's phone, his hand comes up by itself, he makes it go down, people look. At the crossing the shop's owner rings: "After? Buddha Day, how can come after! Come, come. Got something here waiting for you." He goes over, in through the building's own doors, through the hall, along the corridor to the glass; his hand moves again before the altar; the owner sees him and nods. His own last lines, his own recording and the shop's own music are as they were.

How there is no cut between outside and inside: the street stands in a pocket far from the place the chapter is played in. The corridor and its entrance hall (`masters/up/e3c3/street/inside.py`, `HALL=1`) stand twice: where the chapter is played, and once more behind the street's front (`HALLX`, at the street's (-8, 0.03, -15)). At 65.0 s, in the corridor, the one goes over to the other.

`make.sh` makes everything in assets/audio for it out of `raw/` (the takes used); what went out of the film (his two lines about himself of that afternoon, the older long music) lies whole in `gone/`.

## The lines (ElevenLabs, eleven_v3, four takes of each, the take used in raw/)
| id | who | as it was asked | take |
|---|---|---|---|
| z3bus1 | Zavier | [whispering, frightened] Stop it. Not here... please. | d |
| ow3ring1 | the shop's owner (Brendon) | [cheerful, on the telephone] Boy ah, where are you? Everybody's here already! | c |
| z3call1 | Zavier | [hesitant] Uncle... maybe I'll come after the chanting. | d |
| ow3ring2 | the owner | [laughing warmly] After? Buddha Day, how can come after! Come, come. Got something here waiting for you. | a |
| z3call2 | Zavier | [quiet, giving in] Okay, Uncle. I'm coming. | a |

The owner's two go through a telephone's band in make.sh.

## The score (ElevenLabs music, eleven_music_v2_5; `score.py` lays it on the film's own seconds)
- score_c (66 s): "Intimate modern film score in D, 76 BPM, felt piano, warm string section, solo cello, soft muted pulse of plucked strings, no drums, no vocals, natural concert-hall sound. It begins from silence with a slow breath of low strings that swells in the first six seconds into a wide, warm, bittersweet orchestral opening with a simple five-note piano motif; from twelve seconds it falls back to only the quiet plucked pulse and single piano notes, tender and a little uneasy; from thirty seconds the pulse walks forward again with cello, gentle and human; from forty-four seconds the instruments drop out one after another until only one long, very quiet, unresolved low cello note is left, held alone to the end."
- under_a (24 s): "Very sparse, quiet psychological film-score underscore in D, no melody, no rhythm, no drums, no vocals. One low, long, bowed cello note held alone, almost inaudible; after five seconds a single high glassy violin harmonic appears and slowly bends upward, beautiful and wrong, trembling slightly, growing until about thirteen seconds; then it stops suddenly and only the low note is left, dying away into silence." It is heard twice: when his hand comes up on the bus, and before the altar.

A shot moved by a second moves the score with it: `B` in score.py holds the film's own times.
