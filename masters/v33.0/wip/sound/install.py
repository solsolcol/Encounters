"""SOUND fork's hand-back: the opening's five new street sounds into the tree. Run from anywhere:  python3 -I install.py [root]   (root: the repository; default /home/user/Encounters)
Copies the five finished files and their sources, the recipe street/make.py; adds their rows to the sound records (sfx.json, sessions.json, nodes.json, picks.json), one guard to encode.py (a row
that names its own maker is left to it), then sets five rows after the taxi's own in STING_ROWS.txt and in src/main.js (rows.py is not run: it would rewrite the hand-written words of other rows). A second run changes nothing. The cues are the patch's (z_tail.js, a_sounds.js)."""
import json, os, shutil, subprocess, sys
ROOT = sys.argv[1] if len(sys.argv) > 1 else '/home/user/Encounters'; HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, 'repo'); SD = os.path.join(ROOT, 'masters/v33.0/sound')
N = ['u55buspass', 'u55tukpass', 'u55carfar', 'u55grill', 'u55stall']
def cp(a, b):
    os.makedirs(os.path.dirname(b), exist_ok=True)
    if os.path.abspath(a) == os.path.abspath(b): return
    shutil.copyfile(a, b + '.new'); os.replace(b + '.new', b)
for n in N:
    cp(os.path.join(SRC, 'assets/audio', n + '.mp3'), os.path.join(ROOT, 'assets/audio', n + '.mp3')); cp(os.path.join(SRC, 'assets/audio-opus', n + '.ogg'), os.path.join(ROOT, 'assets/audio-opus', n + '.ogg'))
for t in ['u55buspass_a', 'u55buspass_b', 'u55tukpass_a', 'u55tukpass_b', 'u55tukpass_c', 'u55tukpass_d', 'u55tukpass_e', 'u55grill_a', 'u55grill_b', 'u55stall_a', 'u55stall_b']:
    cp(os.path.join(SRC, 'masters/v33.0/sound/raw', t + '.mp3'), os.path.join(SD, 'raw', t + '.mp3'))
cp(os.path.join(SRC, 'masters/v33.0/sound/street/make.py'), os.path.join(SD, 'street/make.py'))
J = lambda f: json.load(open(os.path.join(SD, f), encoding='utf-8'))
def W(f, d, ind): open(os.path.join(SD, f), 'w', encoding='utf-8').write(json.dumps(d, indent=ind, ensure_ascii=False) + ('\n' if ind is None else ''))
ind = lambda f: (lambda s: None if '\n' not in s.strip() else len(s.split('\n')[1]) - len(s.split('\n')[1].lstrip()))(open(os.path.join(SD, f), encoding='utf-8').read())
BUS = "An old diesel city bus drives past on a wet road at night, heard from the pavement ten metres away: its big engine roars and labours in gear, loose panels and window frames rattle, heavy tyres hiss through water, then it draws away down the street and fades. One single pass, real field recording, no horn, no voices, no music."
TUK = "A Bangkok tuk-tuk, a three-wheeled auto rickshaw, speeds past on a wet city road at night: the loud rattling putter of its small two-stroke engine rises quickly, buzzes by, pops once as it changes gear and fades away down the street. One single pass, real field recording, no horn, no voices, no music."
TUK2 = "Close street recording of a Thai tuk-tuk driving past at night: a raspy two-stroke engine with an open exhaust, fast blatting tuk-tuk-tuk-tuk putter, tinny body rattling, loud in the mid range, coming from far off, buzzing right by, the pitch dropping as it goes away. One vehicle only, no horn, no voices, no music."
GRL = "Pork skewers grilling over hot charcoal at a night street stall, heard from one metre: a steady sizzle, fat dripping and spitting on the coals, a hand fan flapping now and then, tongs clicking once or twice on the metal grate. Close real field recording, no voices, no music, no traffic."
STL = "A small street food stall late at night, heard from four metres: five or six people eating at metal tables, spoons tapping china bowls, a ladle in a soup pot, a plastic stool scraping, very low murmured talk with no clear words, one soft laugh. Real field recording, no music, no traffic."
row = lambda name, secs, takes, where, prompt, **k: dict({'name': name, 'secs': secs, 'loop': False, 'takes': takes, 'family': 'fx', 'where': where, 'prompt': prompt, 'model': 'eleven_text_to_sound_v3', 'prompt_influence': 0.45}, **k)
sfx = J('sfx.json'); have = {r['name'] for r in sfx}
for r in [row('u55buspass', 8.0, 2, "the opening (R153, R159): the city bus going by down the cab's right side", BUS), row('u55tukpass', 6.0, 5, 'the opening (R153, R159): the tuk-tuk after it (takes a, b these words; c, d, e the second words, 7 s, influence 0.6)', TUK, prompt2=TUK2),
          row('u55grill', 10.0, 2, 'the opening (R153, R159): the grill stall the cab creeps past in the jam', GRL), row('u55stall', 14.0, 2, 'the opening (R153, R159): the noodle tables as the film opens', STL)]:
    if r['name'] not in have: sfx.append(r)
W('sfx.json', sfx, ind('sfx.json'))
ss = J('sessions.json'); D = ss['sessions'] if 'sessions' in ss else ss
for n, v in {'u55buspass': ['7dSR2zlSvaNpUfo6ryM0', 'CPcmkSQ1pgtuX5xEfC4h'], 'u55tukpass': ['nHd9vXUjeUUpC7EgZEYu', 'HHg1lq76OlgdZdz5CYKz', 'n68MFxjUD3sgiLUBrIGF', '4L00iL660T4rFKRkhqF0', 'NiqdWDBHqDXSCaJZTUpM'],
             'u55grill': ['wzSWhooo1fx3gqKzzU47', 'BYupeVR93pl5250ltZKQ'], 'u55stall': ['Qv6T3imqKd3AcJT9Anjq', 'CL6fz3hjuO6oZv5srn7F']}.items(): D[n] = v
W('sessions.json', ss, ind('sessions.json'))
nd = J('nodes.json')
for n, v in {'u55buspass': 'jXca8bWNt94DA9TGgpF1', 'u55tukpass': '7UO9OgPlE84piBdoLNKj', 'u55tukpass (second words)': 'CvUZAdTq3q9xCPeDy808', 'u55grill': 'u37PX6smf6JbDATklZcg', 'u55stall': 'b6PEsWJxEZ5y4U5eH3S3'}.items(): nd['nodes'][n] = v
W('nodes.json', nd, ind('nodes.json'))
MADE = 'masters/v33.0/sound/street/make.py'; pk = J('picks.json')
PK = {
 'u55buspass': ('u55buspass_b', 2.4, "the opening's street (R153, R159): the city bus passing the cab on its right, 12 m off, heard from inside it", 'b: its swell is the broader (half its loudness 0.8 s before and 1.2 s after, a 0.6 and 0.6: the bus is 12 m off at 15 m a second), 44 % over 300 Hz (a 42)'),
 'u55tukpass': ('u55tukpass_d', 2.2, "the opening's street (R153, R159): the tuk-tuk after the bus, 17 m off on the right, heard from inside the cab", 'd: the strongest putter of five (its loudness beats 18 times a second at 10.7 times the noise round it; a 2.9, b 5.4, c 4.2, e 4.9) and the broadest pass; its note sits at 150 to 300 Hz, so an open exhaust\'s harmonics are laid in over it (blat)'),
 'u55carfar': ('u55carby_a', 1.9, "the opening's street (R153, R159): a car crossing on the wet road, right to left: the pale one the other way, the dark one behind the lens at the hotel", "a: of the opening taxi's own four takes (22 Dec) the smoothest swell; no new take made"),
 'u55grill': ('u55grill_b', 2.55, "the opening's street (R153, R159): the grill's sizzle going by behind the lens, left to right, 2.1 m off", 'b: 64 % over 300 Hz (a 28), its first seven seconds all sizzle (the tongs strike after); no word heard in it'),
 'u55stall': ('u55stall_a', 6.95, "the opening's street (R153, R159): the noodle tables on the left as the film opens, low talk and spoons", 'a: the fuller (its talk -46 to -50 dBFS, b -49 to -52), 56 % over 300 Hz (b 43); the transcriber writes nothing from either')}
for n, (t, h, w, why) in PK.items(): pk[n] = {'kind': 'fx', 'take': t, 'where': w, 'hit': h, 'hand': True, 'made': MADE, 'why': why}
W('picks.json', pk, ind('picks.json'))
p = os.path.join(SD, 'encode.py'); s = open(p, encoding='utf-8').read(); a = "    k = o['kind']; src = ("; g = "    if o.get('made'): continue                                     # (R159, 23 Dec 2026: a row that names its own maker, street/make.py, echo/make.py, is made there, never here)\n"
if g not in s:
    assert s.count(a) == 1, s.count(a); s = s.replace(a, g + a); open(p, 'w', encoding='utf-8').write(s)
ROWS = """  u55buspass: ['u55buspass', 1],    // fx, 5.00 s, cue ~0.7: the opening's street (R153, R159): the city bus going by down the cab's right side, heard from inside it; it passes at 2.4 s
  u55tukpass: ['u55tukpass', 1],    // fx, 3.70 s, cue ~0.7: the opening's street: the tuk-tuk after the bus, on the right; it passes at 2.2 s
  u55carfar: ['u55carfar', 1],      // fx, 4.40 s, cue ~0.6: the opening's street: a car across on the wet road, right to left; it passes at 1.9 s
  u55grill: ['u55grill', 1],        // fx, 5.40 s, cue ~0.95: the opening's street: a grill's sizzle going by behind the lens, left to right; nearest at 2.55 s
  u55stall: ['u55stall', 1],        // fx, 7.90 s, cue ~0.6: the opening's street: the noodle tables on the left as the film opens, low talk (no words) and spoons; nearest at 6.95 s
"""
import re
for f in (os.path.join(SD, 'STING_ROWS.txt'), os.path.join(ROOT, 'src/main.js')):      # (five rows after the taxi's own; every other row, and its hand-written words, as it stands)
    t = open(f, encoding='utf-8').read()
    if "  u55buspass: ['u55buspass', 1]," in t: continue
    m = re.findall(r"^  u55carby: \['u55carby', 1\],.*\n", t, re.M); assert len(m) == 1, (f, len(m)); t = t.replace(m[0], m[0] + ROWS)
    open(f + '.new', 'w', encoding='utf-8').write(t); os.replace(f + '.new', f)
print('install.py --check:', subprocess.run([sys.executable, '-I', os.path.join(SD, 'install.py'), '--check'], cwd=ROOT, capture_output=True, text=True).stdout.strip().split('\n')[-1][:200])
M = open(os.path.join(ROOT, 'src/main.js'), encoding='utf-8').read(); print({n: M.count("  %s: ['%s', 1]," % (n, n)) for n in N})
