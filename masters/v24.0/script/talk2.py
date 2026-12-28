"""v35.0 · THE MASTER I DID NOT KNOW: ITS TALK, WRITTEN AGAIN WHOLE (Chad's R300, R301, 28 Dec 2026). Read by tools/talk.py: every line of today stands word for word ('='), new ones are laid round it ('+'). The rules: docs/V35.0-WHAT-MAKES-A-FILM.md, section 3, and what a cold ear heard in the first five scripts.
This chapter talks already (a hundred lines, half of them in Thai and put into English by Pong): what it lacked is the two friends. Nothing new in Thai, nothing new of the master's (he is wordless in his chant and stays so); no new sign in the room.
(A cold reader has been through it, 28 Dec 2026: nearly every new line is said otherwise since.)
WHAT IT ADDS TO THE STORY: Pong and he know each other, tease each other, and on the way home one of them says nothing of what he saw; and the taxi uncle, who only sees a tired man."""
CH = 'e4c1'; V = ('eleven_v3', {})
VOICE = dict(q1=('bP8FJDHmWVEgXJDitdQd',) + V, pg=('bcdIY58WBBzAMmef52NW',) + V, tx=('HxkJ72rJ50z9kcGPPnG7',) + V)
WHO = dict(q1='ZAVIER', pg='PONG', tx='THE TAXI UNCLE', pn='PA NOI', fm='THE MASTER')
VO = 'q1pro1 q1pro2 q1pro3 q1pro4 q1pro5 q1K2 q1K3 q1A q1B q1C q1D q1A4 q1B4 q1C3 q1D5'.split()
S = [
 ('open', "THE SHUTTER (the opening film): his new shop; then Pong's pickup, in the rice country", [
  ('=', 'q1pro1'), ('=', 'q1pro2'), ('=', 'q1pro3'), ('=', 'q1pro4'), ('=', 'pg1car'),
  ('+', 'q1o1', 'amused', "You always say very strong.", 'film, open: beside Pong in the pickup'),
  ('+', 'pg1o1', 'cheerful', "No, no! This one really strong.", 'film, open: Pong, both hands off the wheel'),
  ('=', 'q1pro5'), ('=', 'pg1here')]),
 ('yard', "THE YARD (play)", [
  ('=', 'pg1come'), ('=', 'pn1ready'), ('=', 'pn1water'), ('=', 'q1water'), ('=', 'q1tree'), ('=', 'pg1tree'),
  ('+', 'q1y2', 'curious', "What lady?", 'play, the yard: his hands behind him now'),
  ('+', 'pg1y2', 'serious', "Spirit. She stay there long time. People give her dress.", 'play, the yard: Pong, low'),
  ('=', 'q1pg1'), ('=', 'pg1me'),
  ('+', 'q1y1', 'disbelieving', "You said you knew him!", 'play, at the door'),
  ('+', 'pg1y1', 'sheepish', "Same same, brother. Family!", 'play, at the door: Pong'),
  ('=', 'q1nobody'), ('=', 'pg1go')]),
 ('room', "THE ROOM (play and film): the master, his questions, the tray; the chant and its four signs exactly as they are", [
  ('=', 'fm1hello'), ('=', 'q1wai'), ('=', 'fm1shop'), ('=', 'pg1shop'), ('=', 'q1shop'), ('=', 'pg1th1'), ('=', 'fm1good'), ('=', 'pg1good'), ('=', 'fm1hm'), ('=', 'fm1read'), ('=', 'pg1read'), ('=', 'q1short'),
  ('+', 'pg1r1', 'evasive', "Later, later. All good thing!", 'play, the room: Pong, smiling at the master'),
  ('=', 'pn1tray'), ('=', 'pg1items'), ('=', 'fm1items'), ('=', 'pg1nk'), ('=', 'pg1tk'), ('=', 'pg1py'), ('=', 'pg1offer'), ('=', 'fm1anu'),
  ('+', 'q1r2', 'curious', "So what was the rest?", 'play, the room: leaning to Pong, while the master puts the tray away'),
  ('+', 'pg1r2', 'casual', "Ah. He say must make merit, all the time. And keep your heart calm.", 'play, the room: Pong'),
  ('=', 'fm1eyes'), ('=', 'pg1eyes'), ('=', 'q1smoke'), ('=', 'q1cloth'), ('=', 'q1shadow'), ('=', 'q1her'), ('=', 'pg1power')]),
 ('endA', "A · HE STAYS, AND TAKES THE BLESSING", [
  ('=', 'fm1blessA'), ('=', 'pg1Ank'), ('=', 'fm1Abye'), ('=', 'q1A1'), ('=', 'pn1guava'), ('=', 'q1A2'), ('=', 'pg1A1'), ('=', 'pg1A2'), ('=', 'q1A3'),
  ('+', 'pg1A3', 'puzzled', "Why you so quiet?", 'ending A: Pong, in the pickup, looking across at him'),
  ('+', 'q1A5', 'hesitant', "Just now, inside... never mind.", 'ending A: he looks out of the window'),
  ('=', 'q1A4')]),
 ('endB', "B · HE ASKS WHO IS STANDING THERE", [
  ('=', 'q1B1'), ('=', 'pg1B1'), ('=', 'pg1B2'), ('=', 'fm1B1'), ('=', 'pg1B3'),
  ('+', 'pg1B8', 'frightened', "Brother, where? I don't see anybody!", 'ending B: Pong, not moving his head'),
  ('=', 'fm1B2'), ('=', 'pg1B4'), ('=', 'q1B2'), ('=', 'fm1B3'), ('=', 'pg1B5'), ('=', 'q1B3'), ('=', 'pn1bye'), ('=', 'pg1B6'),
  ('+', 'q1B5', 'tired', "I never tell anyone. Don't tell your cousin.", 'ending B: in the pickup'),
  ('=', 'pg1B7'),
  ('+', 'q1B6', 'amused', "I can't see the future, Pong. Drive.", 'ending B: in the pickup'),
  ('=', 'q1B4')]),
 ('endC', "C · HE RUNS", [
  ('=', 'q1C0'), ('=', 'q1C1'), ('=', 'fm1C1'), ('=', 'fm1C2'), ('=', 'pg1C1'), ('=', 'pn1C1'), ('=', 'pg1C2'), ('=', 'q1C2'),
  ('+', 'pg1C3', 'hurt', "She only want to give you umbrella.", 'ending C: Pong, starting the engine'),
  ('+', 'q1C4', 'tense', "I don't want anything from them.", 'ending C: his shirt wet through'),
  ('=', 'q1C3')]),
 ('endD', "D · ENOUGH FOR TODAY", [
  ('=', 'q1D1'), ('=', 'pg1D1'), ('=', 'fm1D1'), ('=', 'pg1D2'), ('=', 'q1D2'),
  ('+', 'pg1D4', 'puzzled', "Why? You don't like him?", 'ending D: Pong, at the roadside shelter'),
  ('+', 'q1D6', 'calm', "He's okay. I just don't know him.", 'ending D'),
  ('=', 'pg1D3'), ('=', 'q1D3'), ('=', 'q1D4'), ('=', 'q1D5')]),
 ('coda', "SINGAPORE (every ending's last scene): a taxi at the airport", [
  ('=', 'tx1where'), ('=', 'q1K1'),
  ('+', 'tx1k1', 'concerned', "No hurry, boss. You okay or not?", 'coda: the taxi uncle, his eyes in the mirror'),
  ('+', 'q1K4', 'lost', "It's my own shop, uncle. I can't remember the address.", 'coda: his forehead on the glass'),
  ('=', 'q1K2'), ('=', 'q1K3')]),
]
