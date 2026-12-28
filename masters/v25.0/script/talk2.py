"""v35.0 · NOT EVERY MASTER SHOULD BE TRUSTED: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the first five scripts.
Lersi Chin says what he believes, never what is certain; he never names nor blames the first master; no prices, no claims, and he says thank you, never anumodana (docs/V25.0-E4C2-PLAN.md §3.6). The chants, the picks, the presses and the coda (the case file's own words) stay as they are.
WHAT IT ADDS TO THE STORY: how far away he is, heard in a customer's patience; Pong afraid for his friend and ashamed of his own part in it; and, when the fog lifts, the first small ordinary thing he can hear again."""
CH = 'e4c2'; V = ('eleven_v3', {})
VOICE = dict(q2=('bP8FJDHmWVEgXJDitdQd',) + V, pg=('bcdIY58WBBzAMmef52NW',) + V, lc=('2rg92Q2u0RWu8LiUcLQA',) + V, cu2a=('keq9BWrGRYbiHfZFjX0i',) + V, cu2b=('y6hZ25Fcq4pmYsc7UsbQ',) + V)
WHO = dict(q2='ZAVIER', pg='PONG', lc='LERSI CHIN', cu='A CUSTOMER')
VO = 'q2o1 q2o2 q2o3 q2o4 q2v1 q2A3 q2B2 q2C3 q2D3 q2K1 q2K2 q2K3 q2K4 q2A q2B q2C q2D'.split()
S = [
 ('open', "THE FOG (the opening film): his shop at noon; his eyes on the tray", [
  ('=', 'q2o1'), ('=', 'cu2a1'),
  ('+', 'cu2a3', 'puzzled', "Boss? Hello?", 'film, open: the woman at the counter, bending to see his face'),
  ('=', 'q2o2b'),
  ('+', 'cu2a4', 'patient', "This one. Which temple?", 'film, open: she holds the amulet nearer'),
  ('+', 'q2o5', 'blank', "Which temple...", 'film, open: he says it after her, and nothing comes'),
  ('=', 'cu2a1b'),
  ('+', 'cu2a5', 'concerned', "You go and rest lah, boss.", 'film, open: at the door, looking back at him'),
  ('=', 'q2o2'), ('=', 'q2o3'), ('=', 'q2o4')]),
 ('wallet', "THE WALLET (play, noon, alone)", [
  ('=', 'q2till'), ('=', 'q2bag'), ('=', 'q2jacket'), ('=', 'q2where'), ('=', 'q2fridge'),
  ('+', 'q2fr2', 'uneasy', "I don't even remember opening the fridge.", 'play, the wallet: cold in his hand')]),
 ('shape', "THE SHAPE BY THE DOOR (play, closing time)", [
  ('=', 'q2flowers'), ('=', 'q2note')]),
 ('call', "THE CALL (a film from play)", [
  ('=', 'pg2c1'), ('=', 'q2c1'),
  ('+', 'pg2c4', 'puzzled', "In the fridge?", 'film, call: Pong'),
  ('+', 'q2c4', 'tired', "Beside the water. Don't laugh.", 'film, call'),
  ('+', 'pg2c5', 'serious', "I'm not laughing.", 'film, call: Pong, slower'),
  ('=', 'pg2c2'), ('=', 'q2c2'), ('=', 'pg2c3'),
  ('+', 'q2c5', 'quiet', "How is your mother now?", 'film, call'),
  ('+', 'pg2c6', 'warm', "Good. Every day scold me again.", 'film, call: Pong, glad of it'),
  ('=', 'q2c3')]),
 ('visit', "THE VISIT (the film): Pong and Lersi Chin come in under the shutter", [
  ('=', 'q2v1'),
  ('+', 'pg2v2', 'concerned', "Wah. Bro, you lost weight.", 'film, visit: Pong, a carton in his arms, stopping as he sees him'),
  ('=', 'pg2v1'), ('=', 'lc2v1'),
  ('+', 'q2v2', 'embarrassed', "Come in, come in. Sorry... what should I call you?", 'film, visit: his hands together, bowing too low'),
  ('+', 'lc2v2', 'warm', "Lersi Chin. That's enough.", 'film, visit')]),
 ('tell', "WHAT HE TELLS HIM (play)", [
  ('=', 'lc2sit'), ('=', 'lc2tell'),
  ('+', 'q2s1', 'hesitant', "I don't know where to start.", 'play, before he tells it'),
  ('+', 'lc2s1', 'gentle', "Anywhere. I have time.", 'play, before he tells it'),
  ('=', 'q2tA'), ('=', 'lc2tA')]),
 ('exam', "THE EXAMINATION (the film)", [
  ('=', 'lc2e1'), ('=', 'lc2e2'), ('=', 'q2e1'), ('=', 'lc2e3'), ('=', 'q2e2'), ('=', 'lc2e4'), ('=', 'q2e3'), ('=', 'lc2e5'), ('=', 'q2e4'), ('=', 'lc2e6'), ('=', 'lc2e7'), ('=', 'q2e5'),
  ('+', 'pg2e1', 'alarmed', "Bro. You kept it?", 'film, exam: Pong, on his feet'),
  ('+', 'q2e7', 'embarrassed', "I forgot it was there.", 'film, exam: he looks at it as if somebody else had put it there'),
  ('=', 'lc2e8'), ('=', 'lc2e9'), ('=', 'q2e6'), ('=', 'lc2e10'),
  ('+', 'pg2e2', 'ashamed', "I brought him there, Lersi Chin.", 'film, exam: Pong, low'),
  ('+', 'lc2e11', 'gentle', "And today you brought him here. Come. We start.", 'film, exam: he turns to his bowl')]),
 ('clearing', "THE CLEARING (the film): the mantra and the white light alone, then this", [
  ('=', 'lc2k0'), ('=', 'lc2om'), ('=', 'lc2drink'),
  ('+', 'q2k1', 'amazed', "I can hear the fridge.", 'film, clearing: the colour is back in the room'),
  ('+', 'pg2k1', 'puzzled', "The fridge? It's always so loud, what.", 'film, clearing: Pong'),
  ('+', 'q2k2', 'relieved', "Not for me.", 'film, clearing: and he laughs, for the first time in the chapter'),
  ('=', 'lc2k2')]),
 ('warning', "THE WARNING (play)", [
  ('=', 'lc2w1'), ('=', 'pg2w1')]),
 ('endA', "A · WORD GETS AROUND", [
  ('=', 'q2A1'), ('=', 'pg2A1'), ('=', 'q2A2'), ('=', 'pg2A2'),
  ('+', 'q2A4', 'ashamed', "I'll take it down.", 'ending A: on the telephone, after a while'),
  ('+', 'pg2A3', 'tired', "People already screenshot, bro.", 'ending A: Pong'),
  ('=', 'cu2b1'),
  ('+', 'q2A5', 'tired', "...Ya. That was me.", 'ending A: his eyes stay on the tray'),
  ('+', 'cu2b2', 'curious', "So it's true? What did he do?", 'ending A: the man at the counter, leaning in'),
  ('+', 'q2A6', 'quiet', "I don't know.", 'ending A: and it is the truth'),
  ('=', 'q2A3')]),
 ('endB', "B · NOT MY ROAD", [
  ('=', 'q2B1'), ('=', 'lc2B1'),
  ('+', 'q2B3', 'disappointed', "Then who can?", 'ending B'),
  ('=', 'lc2B2'),
  ('+', 'q2B4', 'grateful', "Thank you for telling me straight.", 'ending B: his hands together'),
  ('=', 'pg2B1'), ('=', 'q2B2')]),
 ('endC', "C · SEND IT BACK", [
  ('=', 'q2C1'), ('=', 'lc2C1'), ('=', 'lc2C2'), ('=', 'pg2C1'), ('=', 'q2C2'), ('=', 'lc2C3'),
  ('+', 'pg2C2', 'concerned', "Come, bro. We go and eat.", 'ending C: Pong, at the shutter, after Lersi Chin has gone out'),
  ('+', 'q2C4', 'cold', "You all go first. I close the shop.", 'ending C: he does not look round'),
  ('=', 'q2C3')]),
 ('endD', "D · ENOUGH", [
  ('=', 'q2D1'), ('=', 'lc2D1'), ('=', 'pg2D1'),
  ('+', 'q2D4', 'amused', "Ya. I'm so hungry.", 'ending D: his jacket off the stool'),
  ('+', 'pg2D2', 'laughing', "Wah, he's back.", 'ending D: Pong, pushing up the shutter'),
  ('=', 'cu2a2'), ('=', 'q2D2'),
  ('+', 'cu2a6', 'pleased', "Eh, boss. You look much better.", 'ending D: the woman from the opening'),
  ('=', 'q2D3')]),
 ('coda', "LF> (every ending's last scene: the case file's own words)", [
  ('=', 'q2K1'), ('=', 'q2K2'), ('=', 'q2K3'), ('=', 'q2K4')]),
]
