"""v33.0 · episode 5 chapter 5, ANSWER IT's VOICES (R28 and R29 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026: "Shouldnt there be
the whispering chant and thep or phi language exchange like what was done in the chapters before?"; his tap, "Answer it beat
for beat": "It bangs and speaks a phrase; you tap the same rhythm back as the Thevada answers through your mouth").
    OUT=<scratch> python3 -I masters/v33.0/sound/echo/make.py [name ...]
THE WALL'S LANGUAGE: Grizzy (a raspy whisper, the voices' row), eleven_v4, '[menacing whisper]', made-up words of the
spirits' language (episode 5 chapter 2's Phi words), through episode 5 chapter 2's PHI chain exactly (masters/v30.0/sound/
batch13.py: taken down two and a half semitones, an octave under it 14 dB down, a reversed echo drawn in ahead of it): one
phrase as each call begins, its recoil when a round is answered, its snarl when one is not.
HIS ANSWER, A SYLLABLE A TAP: his own voice (Brian), eleven_v3, '[solemn whisper]', cut to the syllable's first 0.36 s (a tap
may come every 0.15 s), faded over its last 0.12 s, a little room round it; in the order Na, Mo, Sa, Ra (a round's answer
begins "Na... mo", the Pali homage's first word).
THE CALL'S KNOCKS, one a beat: the wall's own banging (masters/v33.0/sound/raw/u55bang_*.mp3), a SINGLE hit cut out of a take
at its measured onset (a fifth of a second to die 20 dB: a beat may come every 0.15 s) and faded; the third the first taken
down a little, so three in turn are never one sound twice running. (The banging's own three files ring for five seconds and
strike up to 0.76 s into themselves: no beat could land on its dot.)
Each take TRANSCRIBED UNPROMPTED after its chain (faster-whisper small.en; $S/e55/heardone.py): a take heard as an English
word is refused (the rule of v25.4, as e5c2's Phi words were checked: "never as English"). What each was heard as is beside it.
Levelled as encode.py's one-shots (the loudest 50 ms at the level named, peaks held at -2 by the numpy limiter;
../../v26.0/sound/level_fx.py), mono, mp3 128k 44.1 kHz and Opus 96k 48 kHz from the one levelled master, measured after."""
import json, os, subprocess, sys, tempfile
import numpy as np
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..', '..', '..')); M = os.path.join(ROOT, 'masters')
OUT = os.environ.get('OUT'); A = os.path.join(OUT, 'audio') if OUT else os.path.join(ROOT, 'assets', 'audio')
O = os.path.join(OUT, 'audio-opus') if OUT else os.path.join(ROOT, 'assets', 'audio-opus')
os.makedirs(A, exist_ok=True); os.makedirs(O, exist_ok=True)
TMP = tempfile.mkdtemp(prefix='u55echo_', dir=os.environ.get('TMPDIR', '/tmp'))
PHI = ("asplit=3[a][b][c];"
       "[a]asetrate=44100*0.866,aresample=48000,atempo=1.1547[m];"
       "[b]asetrate=44100*0.5,aresample=48000,atempo=2.0,volume=-14dB[o];"
       "[c]areverse,aecho=0.7:0.6:90|170:0.45|0.3,areverse,volume=-9dB[r];"
       "[m][o][r]amix=inputs=3:normalize=0,highpass=f=90:poles=2")
RAP = "atrim=start={s}:duration=0.55,asetpts=PTS-STARTPTS,afade=t=in:d=0.004,afade=t=out:st=0.30:d=0.25{x}"
HARM3 = ",asplit[a][b];[b]lowpass=f=160,volume=26dB,asoftclip=type=tanh,highpass=f=180,lowpass=f=2500,volume=-6dB[h];[a][h]amix=inputs=2:normalize=0"
TEP = "atrim=start={s}:duration=0.36,asetpts=PTS-STARTPTS,afade=t=out:st=0.24:d=0.12,apad=pad_dur=0.16,highpass=f=90:poles=2,aecho=0.8:0.45:35|70:0.3|0.16"
# name: (source take, level of its loudest 50 ms in dBFS, treatment, the syllable's start in the take for a 'tep')
PICKS = {
 # its phrases, one as each call begins (refused: phiw2_a heard "I am Doru, so...", phiw3_a "Moo, look to him.")
 'u55wall1': ('u55phiw1_b', -15, 'phi', None),     # "Ngaruu... tosa khalim." heard "Naru tozakhalim"
 'u55wall2': ('u55phiw2_b', -15, 'phi', None),     # "Khaem thoruu, saaw." heard "Kaimtoru-san"
 'u55wall3': ('u55phiw3_b', -15, 'phi', None),     # "Mhuu... ngoh khruam." heard "Moo-wak-wam"
 # its recoil (a round answered) and its snarl (one not) (refused: phi1 "Yeah", phi3 and phi4 "So", phi5 "MOVE!")
 'u55wallback': ('u55phi2_a', -15, 'phi', None),   # "Khruum" heard "CROAM"
 'u55wallsnarl': ('u55phi6_b', -13, 'phi', None),  # "Rraah" heard "Rawr!"
 # his answer, a syllable a tap (refused: tep2_b "More.", tep4 "The...", tep6_a "Go!", tep6_b "Car.")
 # the call's knocks (onsets measured: bang_d 1.088 s, -13 dB, 20 dB down in 0.17 s; bang_c 0.978 s, -22 dB, in 0.18 s)
 'u55rap1': ('../../raw/u55bang_d', -12, 'rap', 1.076),
 'u55rap2': ('../../raw/u55bang_c', -12, 'rap', 0.966),
 'u55rap3': ('../../raw/u55bang_d', -12, 'rap3', 1.076),
 'u55tep1': ('u55tep1_b', -15, 'tep', 0.06),       # "Nah." heard "Nah."
 'u55tep2': ('u55tep2_a', -15, 'tep', 0.11),       # "Moh" heard "Mo."
 'u55tep3': ('u55tep3_a', -15, 'tep', 0.06),       # "Sah" heard "Sa." (tep3_b, heard "Sa" raw, came out "So." cut short at 0.03, 0.06 and 0.09 s: refused)
 'u55tep4': ('u55tep5_a', -15, 'tep', 0.14),       # "Rah" heard "Raw."
}
def run(*a): subprocess.run(list(a), check=True)
def peak(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', '48000', '-'], capture_output=True).stdout
    return 20 * np.log10(np.abs(np.frombuffer(r, np.float32)).max() + 1e-12)
def secs(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip())
only = set(sys.argv[1:])
for n, (take, lv, how, s) in PICKS.items():
    if only and n not in only: continue
    src = os.path.join(R, 'raw', take + '.mp3'); w = os.path.join(TMP, n + '_w.wav'); l = os.path.join(TMP, n + '_l.wav')
    if how == 'phi': run('ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', PHI, '-ac', '1', '-ar', '48000', w)
    elif how == 'rap': run('ffmpeg', '-v', 'error', '-y', '-i', src, '-af', RAP.format(s=s, x=''), '-ac', '1', '-ar', '48000', w)
    # (the third, taken down, keeps 32 % of itself over 150 Hz: under encode.py's 35 %, so it takes encode.py's HARM, its own low
    #  end's harmonics laid in under it, as every phone-deaf one-shot of the chapter does)
    elif how == 'rap3': run('ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', '[0:a]' + RAP.format(s=s, x=',asetrate=44100*0.9,aresample=44100') + HARM3, '-ac', '1', '-ar', '48000', w)
    else: run('ffmpeg', '-v', 'error', '-y', '-i', src, '-af', TEP.format(s=s), '-ac', '1', '-ar', '48000', w)
    run('python3', '-I', os.path.join(M, 'v26.0/sound/level_fx.py'), w, l, str(lv), '-2')
    run('ffmpeg', '-v', 'error', '-y', '-i', l, '-ac', '1', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', os.path.join(A, n + '.mp3'))
    run('ffmpeg', '-v', 'error', '-y', '-i', l, '-ac', '1', '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '96k', '-ar', '48000', os.path.join(O, n + '.ogg'))
    pm, po = peak(os.path.join(A, n + '.mp3')), peak(os.path.join(O, n + '.ogg'))
    print(f'{n:13s} {secs(os.path.join(A, n + ".mp3")):.2f} s  mp3 peak {pm:6.1f}  ogg peak {po:6.1f}', flush=True)
