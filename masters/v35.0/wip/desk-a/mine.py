# mine.py <folder that holds parts/> : ending B on a phone, 120.5 to 122 s, her single as she waits at the door: the lens a man's step nearer and 25 degrees off her nose, on the corridor lamp's side (MAIN, 25 Dec 2026: "square from in front, level, like an identity photograph": R85); nothing else of B moves
import sys
P = sys.argv[1] + '/parts/c_yfilm.js'; s = open(P, encoding='utf-8').read()
a = "sees(tA, T.change + 1.62, 'toHer', 'cheryl', Z(4.50, 1.56, 2.10), [0.25, 0.25], { s: [0.275, 0.275] });      // (a phone: she is still there, waiting; then he goes to her: he had crossed the picture an arm's length from it)"
b = "sees(tA, T.change + 1.62, 'toHer', 'cheryl', Z(1.24, 1.53, 2.31), [0.25, 0.25], { s: [0.275, 0.275] });      // (a phone: she is still there, waiting; then he goes to her: he had crossed the picture an arm's length from it. From the corridor lamp's side, 25 degrees off her nose: from down the room she stood square to the lens, an identity photograph)"
assert s.count(a) == 1, s.count(a); open(P, 'w', encoding='utf-8').write(s.replace(a, b)); print('laid: her single at the door')
