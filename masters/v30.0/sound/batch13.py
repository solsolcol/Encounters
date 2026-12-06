"""v30.0 · episode 5 chapter 2, BUILD 13's SOUNDS (R30 to R46, 5 Dec 2026): the Phi's language and Grandmaster Pho
whispering it back (R44 to R46), the tug of war's own sounds with their variations (R33), Darren's groans and growls
(R31, R33, R34), the stings on the turns of the story and the poltergeist's small sounds (R42), the tired calm after the
call (R42). Each from its pick below (every take's transcript and measures in batch13.log; why each was kept or refused
written beside it). Encoded as encode.py encodes (its one-shot rule: the loudest 50 ms at the level named, peaks held at
-2 by the numpy limiter, a phone-deaf take HARMONISED; mp3 128k 44.1 kHz and Opus 96k 48 kHz from one levelled master).
    OUT=<scratch> python3 -I masters/v30.0/sound/batch13.py [name ...]
THE PHI'S VOICE (the spirit speaking through Darren): Darren's own voice (Kai, eleven_v4, whispered, the made-up words of
its language, transcribed by faster-whisper as those words and never as English) taken down two and a half semitones,
an octave under it laid in 14 dB down, and a reversed echo drawn in ahead of each phrase: his voice, not him.
PHO'S WHISPERS (R46: the Phi's own language, from his mouth): his own voice (eleven_v4, whispered), through the phone's
band (300 to 3400 Hz, the voice chain's tel copies): he is on a call from Thailand in every place they play."""
import os, subprocess, sys, tempfile
import numpy as np
R = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(R, '..', '..', '..')); M = os.path.join(ROOT, 'masters')
OUT = os.environ.get('OUT'); A = os.path.join(OUT, 'audio') if OUT else os.path.join(ROOT, 'assets', 'audio')
O = os.path.join(OUT, 'audio-opus') if OUT else os.path.join(ROOT, 'assets', 'audio-opus')
os.makedirs(A, exist_ok=True); os.makedirs(O, exist_ok=True)
TMP = tempfile.mkdtemp(prefix='u52b13_', dir=os.environ.get('TMPDIR', '/tmp'))
HARM = "asplit[a][b];[b]lowpass=f=160,volume=26dB,asoftclip=type=tanh,highpass=f=180,lowpass=f=2500,volume=-6dB[h];[a][h]amix=inputs=2:normalize=0"
PHI = ("asplit=3[a][b][c];"
       "[a]asetrate=44100*0.866,aresample=48000,atempo=1.1547[m];"
       "[b]asetrate=44100*0.5,aresample=48000,atempo=2.0,volume=-14dB[o];"
       "[c]areverse,aecho=0.7:0.6:90|170:0.45|0.3,areverse,volume=-9dB[r];"
       "[m][o][r]amix=inputs=3:normalize=0,highpass=f=90:poles=2")
TEL = "highpass=f=300:poles=2,highpass=f=300:poles=2,lowpass=f=3400:poles=2,lowpass=f=3400:poles=2"
# name: (source take, level of its loudest 50 ms in dBFS, treatment)   (None: as it is)
PICKS = {
 # THE PHI'S LANGUAGE (R44): through Darren's voice
 'u52phi1': ('u52phi1_a', -15, 'phi'),     # "Ngarueh tosa... khalim nureh. Ngarueh tosa." (He promised. He never came back.) heard "Naruetosa, chalimbore. Naruetosa." (b "Hallelujah!" REFUSED; c clipped short)
 'u52phi2': ('u52phi2_b', -15, 'phi'),     # "Khaem thoruu... tosa, tosa." (It is owed.) heard raw "Tossa!", through the spirit's chain no word (a "Bye.", c "Time to rule." REFUSED; the first asking, "Hruu sawiang", heard "Who's so young?" through the chain: raw/refused)
 'u52phi3': ('u52phi3_c', -13, 'phi'),     # "Ruunga! Khalim, ruunga!" (Let go!) its snarl, heard "Runa kalim runa" (a "Roomba..." REFUSED)
 'u52phi4': ('u52phi4_b', -15, 'phi'),     # "Ngoh khruam... motuu ngaa." (You cannot hear me.) no word heard (c "No, cro-" REFUSED; the first asking, "Weh hia", heard "We're here" in all three: raw/refused)
 'u52phi5': ('u52phi5_b', -17, 'phi'),     # its long mutter (the play's bed and the call), no word heard (a heard as Korean)
 'u52phi6': ('u52phi6_b', -16, 'phi'),     # "Tosa... khalim... tosa." quieter, waiting (the amulet at the end), heard "Tossa, khalim, tossa." (c "hallelu" REFUSED)
 # PHO WHISPERING IT BACK (R45, R46), through the phone
 'u52pho1': ('u52pho1_a', -15, 'tel'),     # "Ngarueh. Tosa, iya... Khalim moreh, sawiang thila." heard "Naru e tosa ia kalimore sovientila" (b "That's it, I'll see you next time." REFUSED)
 'u52pho2': ('u52pho2_b', -15, 'tel'),     # "Saruem... saruem. Sawiang thila. Ruunga nureh." heard "Saruem, Saruem, Soveyantila, Runganura" (the first asking's "Iya... iya" heard "Yeah, yeah": refused whole)
 'u52pho3': ('u52pho3_a', -15, 'tel'),     # "Ruunga. Ruunga, nureh." heard "Runga, Runga Nure"
 # THE TUG OF WAR (R33): a sound as each streak comes, its variations
 'u52rspawn1': ('u52rspawn_c', -24, None), 'u52rspawn2': ('u52rspawn_d', -24, None), 'u52rspawn3': ('u52rspawn_a', -24, None),
 # a clean pull: the cord of light thrums
 'u52rgood1': ('u52rgood_a', -18, 'harm'), 'u52rgood2': ('u52rgood_b', -18, 'harm'), 'u52rgood3': ('u52rgood_c', -18, 'harm'),
 # an off timing: it slips
 'u52roff1': ('u52roff_b', -18, None), 'u52roff2': ('u52roff_c', -18, None),
 # a miss: it yanks back
 'u52rmiss1': ('u52rmiss_b', -14, None), 'u52rmiss2': ('u52rmiss_c', -14, None), 'u52rmiss3': ('u52rmiss_d', -14, None),
 # a bar cleared: a piece of it torn away, its cry
 'u52wraith1': ('u52wraith_a', -16, None), 'u52wraith2': ('u52wraith_c', -16, None), 'u52wraith3': ('u52wraith_d', -16, None),
 # DARREN (R31, R33, R34): groans in pain, its growl through him, soft groans while he lies
 'u52grn1': ('u52drg1_a', -16, None), 'u52grn2': ('u52drg1_b', -16, None), 'u52grn3': ('u52drg1_c', -16, None), 'u52grn4': ('u52drg1_d', -16, None),
 'u52grl1': ('u52drg2_a', -15, 'phi'), 'u52grl2': ('u52drg2_b', -15, 'phi'), 'u52grl3': ('u52drg2_c', -15, 'phi'),   # (d "Ahhh, hmm?" REFUSED)
 'u52moan1': ('u52drg3_a', -20, None), 'u52moan2': ('u52drg3_c', -20, None), 'u52moan3': ('u52drg3_d', -20, None),   # (b "Mmm, duh." REFUSED)
 # STINGS (R42) and the poltergeist's small sounds
 'u52sttug': ('u52sttug_c', -13, 'harm'), 'u52stspent': ('u52stspent_a', -14, 'harm'), 'u52stlook': ('u52stlook_c', -15, None),
 'u52stthread': ('u52stthread_a', -15, None), 'u52sttrans': ('u52sttrans_c', -16, None), 'u52stcold': ('u52stcold_c', -16, 'harm'),
 'u52stback': ('u52stback_b', -18, None), 'u52stbin': ('u52stbin_a', -14, 'harm'), 'u52stcall': ('u52stcall_b', -14, 'harm'),
 'u52flicker': ('u52flicker_b', -20, None), 'u52rattle': ('u52rattle_c', -18, None),
 # CLOSING UP (R43): a chair turned over onto its table (c is the knock alone, at 2.65 s: taken from 2.0 s so it lands as the
 # chair does, 0.75 s after the press; a has six knocks, b a slide before its knock); the table pushed clear of him (a: one
 # drag, 0.15 to 1.45 s; b peaks at -0.1, c is faint)
 'u52chair': ('u52chair_c', -16, 'from2.0'), 'u52scrape': ('u52scrape_a', -18, None),
 # THE MRT (R41, his option A): a train arriving at the station behind the hawker centre and pulling out again, heard across
 # the road through the glass (eleven_text_to_sound_v3, 14 s, prompt influence 0.35). Arriving: b rises from far off (-46 dB)
 # to its loudest at 6 s and settles as it stops, nothing heard in it (a heard "Music", its peak 9 dB over the others; c begins
 # already near); pulling out: b loudest as it starts and fading away to the end, nothing heard (a heard "We'll be right back."
 # REFUSED; c heard "Music")
 'u52mrtin': ('u52mrtin_b', -20, None), 'u52mrtout': ('u52mrtout_b', -20, None),
 # BUILD 16 (R53, "The outside still feels and looks very empty"): a car passing the café on Lorong 25A, heard through the glass
 # as each of the night's cars comes up the road or pulls out of the turning area (b_world.js trafficCues; c_play.js mrtTick):
 # eleven_text_to_sound_v3, 5 s, prompt influence 0.4, two takes (node JxR9vLLC9cq0ZAPXMzIF, 33 credits). Both rise to a peak
 # and fade to -57/-59 dB at their ends (clean); b PICKED: its peak at 3.0 s, 0.84 of it over 120 Hz (a phone plays it) against
 # a's 0.74; nothing heard in either (an engine and tyres)
 'u52car': ('u52car_b', -19, None),
}
def run(*a): subprocess.run(list(a), check=True)
def chans(p): return int(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=channels', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.split()[0])
def peak(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', '48000', '-'], capture_output=True).stdout
    return 20 * np.log10(np.abs(np.frombuffer(r, np.float32)).max() + 1e-12)
def flat(n, w, ch, br='96k'):
    run('ffmpeg', '-v', 'error', '-y', '-i', w, '-ac', str(ch), '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', os.path.join(A, n + '.mp3'))
    run('ffmpeg', '-v', 'error', '-y', '-i', w, '-ac', str(ch), '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', br, '-ar', '48000', os.path.join(O, n + '.ogg'))
    pm, po = peak(os.path.join(A, n + '.mp3')), peak(os.path.join(O, n + '.ogg'))
    print(f'{n:14s} mp3 peak {pm:6.1f}  ogg peak {po:6.1f}', flush=True)
only = set(sys.argv[1:])
for n, (take, lv, how) in PICKS.items():
    if only and n not in only: continue
    src = os.path.join(R, 'raw', take + '.mp3'); ch = chans(src); w = os.path.join(TMP, n + '_w.wav'); l = os.path.join(TMP, n + '_l.wav')
    ss = []
    if how and how.startswith('from'): ss = ['-ss', how[4:]]; how = None      # (a take begun later: its lead cut)
    fc = PHI if how == 'phi' else HARM if how == 'harm' else TEL if how == 'tel' else 'anull'
    run('ffmpeg', '-v', 'error', '-y', *ss, '-i', src, '-filter_complex' if how in ('phi', 'harm') else '-af', fc, '-ar', '48000', w)
    run('python3', '-I', os.path.join(M, 'v26.0/sound/level_fx.py'), w, l, str(lv), '-2')
    flat(n, l, 1 if how in ('phi', 'tel') else ch)
