# v29.1 (R112, Chad, 3 Dec 2026): the lines said again for the older episodes' six changes (docs/V29.1-OLDER-BATCH.md).
# Each: (id, who, where, the words as voiced — the registry's, src/voicelines.js).
LINES = [
    ('q2D2', 'jamesAdult', 'Ending D: he follows every word, and answers simply', '[warm] This one? Somdej from Wat Ban Rai. The card is inside, let me show you.'),
    ('pg1nk', 'pong', 'The room: he chose the Phra Ngan (R112: the Nang Kwak became a Phra Ngan)', 'Phra Ngan! Very strong — he pull the customer to you.'),
    ('pg1Ank', 'pong', 'Ending A: Pong (if he took the Phra Ngan)', 'He say may your shop do well, may you get rich. And the Phra Ngan, ah — keep him low, away from your Buddha.'),
]

if __name__ == '__main__':
    for l in LINES: print(l[0], l[3])
