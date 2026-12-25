#!/usr/bin/env python3
# allow.py · the net's lists of what is meant (tools/net/allow/<chapter>-mend.json), one for each mended chapter: narrow by film, by kind and by name, each with its reason. A find that is dropped takes its lines with it (`find`).
import json, pathlib
O=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/allow'); L={}
def a(ch,seg,kind,why,**k): L.setdefault(ch,[]).append({'chapter':ch,'seg':seg,'kind':kind,**k,'why':why})
HOME='the flat\'s furniture, tea set and telephone made real (the plain boxes stay in the code, hidden once the made ones stand, their blockers and their presses as they were: R241)'
FLOOR='the terrazzo floor drawn at its own size, sharp under the lens (it was one small picture stretched over the room)'
for c in ('ch4','ch5'):
    for s in ('changed','new','gone'): a(c,'*','thing',HOME+'; '+FLOOR,sign=s)
    a(c,'*','seen',HOME+': the made ones come and go with the scene as the plain ones did')
a('ch4','ending B|ending C','lens','on an upright phone the lamp and the fan stand over him as he lies down (B), and he keeps his eyes on the telephone as he is pushed back (C)')
a('ch4','ending B|ending C','mover','what moves with his eyes (his hands), and the receiver that hangs from its cord in front of its table (C)')
a('ch4','ending C','paint','the snow on the lit television, where a white square stood')
a('ch5','*','body','the medium stands 17 cm clear of the table, whose end went into his robe; on an upright phone he is turned to the lens as he speaks',who='tangki')
a('ch5','*','mover','his shadow and his mark on the floor go with him; what moves with the player\'s eyes'); a('ch5','*','paint','the medium\'s shadow on the floor, a shade otherwise 17 cm further on')
a('ch5','ending A|ending B|ending C|ending D','lens','his whole head, his mother and the note kept in the picture (A, B, D), and the lens straight before him where he now stands')
a('ch2','*','thing',FLOOR,who='Plane 4*',sign='changed'); a('ch2','ending A','lens','on an upright phone his eyes stay on her as he goes: she stood half off its edge'); a('ch2','ending D','lens','he looks up at the fan he counts; it was twelve seconds of bare dark ceiling')
a('ch3','ending B','lens','the boy stops a pace before the medium and sees his face and hands; the lens no longer goes up through his topknot; on a phone it stands at his own height at 14 to 21 s')
for s in ('changed','new','gone'): a('e2c1','*','thing','the shower\'s taps, arms and drains (new); the men asleep on their own mattresses, heads on their pillows, their shadows with them; each drop of the shower a thin line, not a ball',sign=s)
a('e2c1','opening','lens','37 to 43 s: he looks out over the parade square, as the shot was written, not at a wall'); a('e2c1','ending C','lens','the sleeper he whispers to is in a phone\'s picture as he answers')
a('e2c1','*','body','the men asleep lie on their mattresses, heads on their pillows; the one he whispers to turns over on his own',who='sleepanim*'); a('e2c1','*','mover','what moves with his eyes, with the sleeper who turns over, and the water\'s own lines'); a('e2c1','*','paint','the water\'s own lines, and the drops that jump off the tile')
a('e2c1','*','seen','the drops that jump off the tile come and go with the water; what has left the head still falls when it is shut')
a('e2c2','*','body','the men asleep lie on their mattresses, heads on their pillows',who='sleepanim*')
for s in ('changed','new','gone'): a('e2c3','*','thing','leaves the size of leaves on the forest floor; a real field pack on each bank (the plain block stays in the code, hidden once the pack stands: R241)',sign=s)
a('e2c3','ending A','lens','the sentry at the red lamp keeps his head in the picture'); a('e2c3','ending A','mover','what moves with his eyes')
for s in ('new','gone'): a('e2c5','*','thing','the birds over the camp: tapered wings and a body between them, where two bent strips stood',sign=s)
for s in ('new','gone'): a('e2c5','*','mover','the birds\' wings beat up and down: the new wings move where the two strips did',sign=s)
a('e3c1','ending A|ending B|ending C|ending D','lens','on an upright phone his whole face is in the picture as he leans in to speak'); a('e3c1','ending A|ending B|ending C|ending D','state','his eyes end where the shot now ends, 7 degrees aside on an upright phone')
a('e3c1','*','body','the master\'s hands rest on his knees; they lay 15 to 30 cm inside his trousers',who='ajarn')
a('e3c2','*','thing',FLOOR); a('e3c5','ending B','paint','the old member\'s heading whole on its card, and the red count over it')
for k,v in L.items(): (O/f'{k}-mend.json').write_text('[\n'+',\n'.join('  '+json.dumps(r,ensure_ascii=False) for r in v)+'\n]\n',encoding='utf-8')
print(sum(len(v) for v in L.values()),'lines,',len(L),'chapters')
