# ac17.py: THE MUSIC GROWN WITH THE FILMS. ending A's night, ending C's night, the morning (R56, R58)
import json, os, sys, numpy as np
from scipy.io import wavfile
A=sys.argv[1]; MUS='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/mus/'
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p[-22:],s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
D=A+'masters/v32.0/sound/'
ed(D+'music.sh',[("# ending A's walk out of the trees: take a (a phone plays 97 % of it; b came 6 dB softer, its holes from 53 s). Its first\n# 15 s cut: it begins as the film goes on after the PLAYED walk (the tree's held note is under that), so its warm last\n# fifteen seconds land at the street light (the village, 24 s on)\n$T piece $R/u54mendA_a.mp3 \"$O/u54mendA.wav\" -17 4 15\n",
"""# ending A's walk out of the trees: take a (a phone plays 97 % of it; b came 6 dB softer, its holes from 53 s). It begins as
# the film goes on after the PLAYED walk (the tree's held note is under that). Till 28 Dec 2026 its first 15 s were cut; the
# film's talk is fuller now and its night 65 s long from there: the piece WHOLE, its quiet head lifted 6 dB (it stood 7 dB
# under the rest: R58), and 12 s more from its own body (picks.json `splice`), so that its warm last fifteen seconds land on
# "Everybody go home."
$T piece $R/u54mendA_a.mp3 "$O/u54mendA.wav" -17 4
python3 - "$O/u54mendA.wav" <<'PY'
import sys, numpy as np
from scipy.io import wavfile
sr, x = wavfile.read(sys.argv[1]); t = np.arange(len(x)) / sr; g = 10 ** (6 * (0.5 + 0.5 * np.cos(np.pi * np.clip((t - 10.0) / 2.5, 0, 1))) / 20)
y = x.astype(np.float32) / (32768.0 if x.dtype == np.int16 else 1.0) * (g[:, None] if x.ndim > 1 else g).astype(np.float32); assert np.abs(y).max() <= 1.0; wavfile.write(sys.argv[1], sr, y)
PY
""")])
P=json.load(open(D+'picks.json',encoding='utf-8')); s0=open(D+'picks.json',encoding='utf-8').read()
how=next((lambda d,i=i,e=e,a=a: json.dumps(d,ensure_ascii=a,indent=i)+e) for i in (1,2,4,None) for e in ('','\n') for a in (False,True) if json.dumps(P,ensure_ascii=a,indent=i)+e==s0)
P['u54mendA'].update(splice=[[25.5,37.5,2.0]],why="take a: a phone plays 97 % of it as it came, its only holes in its last two seconds; b came 6 dB softer with holes from 53 s; the piece whole since 28 Dec 2026 (its first 15 s had been cut), its head lifted 6 dB; made by stems.py piece: a phone plays it at -17.6 dBFS, peak -2.00, 54.42 s; lengthened 12 s for the fuller talk (25.5 to 37.5 s heard twice, joined over 2 s: spectra 0.998, level 0.03 dB apart, beats 0.84, splicefind): 66.4 s")
P['u54mendC'].update(splice=[[7.5,22.45,2.0]]); P['u54mendC']['why']+="; lengthened 14.95 s for the fuller talk, 28 Dec 2026 (7.5 to 22.45 s heard twice, joined over 2 s: spectra 0.995, level 0.20 dB apart, splicefind): 69.3 s"
P['u54mmorn'].update(splice=[[66.25,75.0,2.0],[38.0,65.5,2.0]]); P['u54mmorn']['why']+="; lengthened 36.25 s for ending A's morning, 28 Dec 2026 (66.25 to 75.0 s, then 38.0 to 65.5 s heard twice, joined over 2 s: spectra 0.964 and 0.992, level 0.16 and 0.00 dB apart, beats 0.87 and 0.95, splicefind; its first 65.5 s are as they were, which is all the other mornings hear of it before the join): 127.6 s"
open(D+'picks.json.n','w',encoding='utf-8').write(how(P)); os.replace(D+'picks.json.n',D+'picks.json')
ed(A+'masters/v32.0/parts/y_endings.js',[("api.sfx(53.0, 'u54mheld', 0.7);","{ const th = T.morning - 12.2; api.sfx(th, 'u54mheld', 0.7); }"),
 ("the walk out's piece begins as the film goes on, its warm close at the street light (its\n         first 15 s were cut for that: music.sh).","the walk out's piece begins as the film goes on, its warm close at the street light (as\n         long as that night is: music.sh).")])
