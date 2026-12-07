#!/bin/sh
# v30.0 · episode 5 chapter 2 (e5c2): THE SOUND, its recipe (SOUND, tracker M8). Run from the repo root. Every generation
# was made through the ElevenLabs connector (no key on this machine) on ONE flow, GBn18aI5NDURlKcPqTxM ("e5c2 sound"):
# its node ids in sound/nodes.json, every generation id, take count, model, length and credits in sound/spend.log and
# voices/spend.log (one line a run, written as each was fetched). The content links were built from the run's own ids,
# used once by fetchn.sh / fetchv.sh and never written down. No generation was ever repeated to retry; none was refused.
#
# ---- REMAKE (from the raw takes kept in sound/raw and voices/raw)
#   python3 -I masters/v30.0/sound/measure.py sfx ; ... music ; ... tongues     (measures-*.json)
#   python3 -I masters/v30.0/sound/heard.py                                     (the wordless check, heard.json)
#   python3 -I masters/v30.0/sound/pick.py                                      (picks.json: every pick and why)
#   OUT=<scratch> python3 -I masters/v30.0/sound/encode.py [name ...]           (mp3 128k 44.1 kHz and Opus 48 kHz, each
#        from the one levelled master; then move <scratch>/audio/u52* and audio-opus/u52* into assets/)
#   python3 -I masters/v30.0/sound/endcheck.py <dir>                            (every end and peak; measures-out.json)
#   python3 -I masters/v30.0/sound/rows.py                                      (STING_ROWS.txt, CLAIM.js)
#   python3 -I masters/v30.0/sound/previews.py voices music tongues             (loudness-matched reels, -18 LUFS)
#   python3 -I masters/v30.0/voices/pick.py ; python3 -I masters/v30.0/voices/chain.py ; python3 -I masters/v30.0/voices/finish.py --write
#   THE COORDINATOR (src/main.js is the engine's): python3 -I masters/v30.0/voices/install.py  (ADULT_TAKES, CAST_TAKES and
#   STING_SAMPLE rows between E5C2 markers), masters/v30.0/script/registry.py --write (src/voicelines.js), CLAIM.js into a part.
#
# ---- THE VOICES AUDITIONED (audition.json, audition-measures.json, previews/voice_darren.mp3, previews/voice_maker.mp3)
#   Three Singaporean-English men of the library for each part (never Amir, Marcus's in e5c1, nor any voice cast before),
#   eleven_v3, each saying two lines once with one tag. DARREN: Kai, Wayne, ADAM FARIS (6EYhQ5gVgyv1Z20WprFH) PICKED: the
#   only clean end on the confession's opening, 2.19 words a second, pitch 121-160 Hz (Kai's line 2 heard an "And" never
#   written). THE MAKER: Wee, TRISTAN (7DHxEfwQzXWuiEldRcxx) PICKED, Ericio: both lines clean, the slowest, the lowest
#   (99-125 Hz). UNSURE: whether Adam reads early thirties; Chad picks by ear (v5.18), his word changes one id in
#   voices/prompts.py. Master Zavier: Brian (bP8FJDHmWVEgXJDitdQd); Grandmaster Pho: his own (xYmBpJREC3WfqEFpbPvO).
#
# ---- THE TWO LANGUAGES (plan 11; tongues.json, measures-tongues.json, heard.json, previews/u52pee.mp3 and u52thep*.mp3)
#   u52pee  THE PEE'S MURMUR: eleven_text_to_sound_v3, 12 s loop, four takes; d picked (a REFUSED, heard "so").
#   u52thep GRANDMASTER PHO'S THEP, in his own voice: u52thep (eleven_v4, slow syllables) a/b/c REFUSED (written as words);
#           u52thep2 (a hum) whole REFUSED ("hmm"/"Mmm", v29.0's precedent); u52thep3 (u52thepsrc b through the voice
#           changer into his voice) a/b REFUSED (a held 50 Hz hum; a 175 Hz drone heard "Heeee"); PICKED u52thep2 b, its
#           first 1.6 s cut and put through the phone's band (he is on a video call): the transcriber writes nothing.
#           UNSURE: it is a hum; whether it reads as a language is Chad's ear.
#   u52zmurmur  DECLARED REUSE: episode 4 chapter 5's u5murmur3 (his own trance murmur) under this chapter's name.
#
# ---- MUSIC (music.json, measures-music.json; eleven_music_v2_5, instrumental, length a model parameter; never a chant)
#   M1 u52m1open 75 s x3, M2 u52m2turn 30 x3, M3 u52m3tug 45 x3 (a 36 s loop cut by hand, musicloop), M4 u52m4call 60 x3,
#   M5 u52m5lift 45 x3, M6 u52m6conf 50 x3 (a 40 s loop), M7 u52m7endA..D 50 x2 each, M8 u52m8card 35 x3. Picks by
#   measure in picks.json (the share a phone plays, then the fewest holes); every take in previews/u52m*.mp3 for his ear.
#
# ---- BEDS AND EFFECTS (sfx.json, measures-sfx.json; eleven_text_to_sound_v3, length and loop model parameters)
#   Beds u52bcafe, u52blane, u52bstop, u52bthai (2 takes each, xloop 2 s by hand); effects u52creak, u52yank, u52oof,
#   u52cup, u52fridge (loop), u52espresso, u52bus, u52hawker (a REFUSED: heard "Watch the road not to school today."),
#   u52drone (loop; phone-deaf in both takes, HARMONISED), u52glass, u52bin, u52run, u52door, u52pant. Their tails faded
#   where they ended on their own sound (tails.json: u52espresso 0.8 s, u52oof 0.3, u52run 0.8).
#   COPIES (v7.1, byte for byte under u52 names): u52heart u4heart, u52breath u51breath, u52vison u4vison, u52visoff
#   u4visoff, u52clock u5clock, u52gecko u4os5, u52koel k5koel, u52mynah u5mynah, u52moto u51moto, u52tap u51tap,
#   u52vjoin u51connect, u52vcall and u52phonering u51ring, u52zmurmur u5murmur3.
#   NOT MADE (credits kept, each why in picks.json): u52sign, u52chairs, u52tslide, u52case, u52napkin, u52msg, u52vend.
#
# ---- THE LINES (voices/prompts.json, picks.json, CHAIN.txt, heard.json; masters/v30.0/script/lines.json `secs` only)
#   40 lines x 3 takes, eleven_v3, one tag each; picked by a clean end, then no odd hole, then the tighter read
#   (dr52o3 and am52eb1: the holes are the script's own written pauses). The chain: v29.0's (him peak-matched, the cast
#   RMS -16, a 70 Hz high-pass); the phone copies (<key>tel, voices/phone.json) through the 300-3400 Hz band.
#
# ---- SPEND (this piece): sound 24,738 credits, voices 10,026: about 34,800 in all.
#
# ---- BUILD 18 (7 Dec 2026: his R56, R60, R61, R62; sound/music.json, sfx.json, nodes.json, picks.json; spend.log)
#   u52m1sus  (R56: "Use a more suspense music when ending the intro cutscene and entering the gameplay section"): M1b, 3 takes
#             eleven_music_v2_5, 45 s, node Gf2jArtgdGOaFJegSmlB, 2,025 credits; pick a (30 % for a phone, median -24.2,
#             no holes), cut to a 36 s loop from 3 s (musicloop). Cued at the opening's end (z_tail.js) and the closing-up's
#             bed in play, and since R61 the keep-him-safe phase's until he lays Darren down (c_play.js bedsTick).
#   u52m5teach (R60, R61: "There is still many silent parts in this chapter such as when pho is talking over video call";
#             "Silent meaning no music"): M5b, the teaching's own music under Pho's whole talk, 3 takes eleven_music_v2_5,
#             70 s, node CwnhMbQyTv8HpJyQywca, 3,150 credits; pick a (47 % for a phone, median -13.6, no holes, 4 % of
#             its energy in the voice's band) over the measure's first rule's c (65 % for a phone, but 49 % in the voice's
#             band under Pho talking without a break, and near silent for its first 4 s) and b (17 %: 74 % under 120 Hz).
#             Cued at 0.26 (its phone part at -28.9 dB, between the lift's -30.4 and ending A's -24.4). His ear may choose.
#   u52ptype  (R62: "if he is typing on the phone there needs to be the mobile keyboard input sound"): 3 takes
#             eleven_text_to_sound_v3, 3 s, influence 0.5, node NsDtmBR5UuHQd1TAj84E, 30 credits; pick a (fullest of
#             three at 100 % for a phone; fourteen taps over 2.5 s), its 0.15 s silent head cut. Ending A, from T.msg - 0.05,
#             the letters on his phone typed over 2.45 s with it (c_yfilm.js).
#   SPEND (build 18): 5,205 credits.
#
# ---- BUILD 19 (7 Dec 2026: his R63, R64; sound/music.json, nodes.json, picks.json, measures-music.json; spend.log)
#   u52m2dread (R64: "After the cutscene where darren flips his eyes, and goes back into gameplay there should be a dramatic
#             suspenseful music playing and not the calm ambient music"): M2b, 3 takes eleven_music_v2_5, 45 s, node
#             rKCcyG5nvOuHFzEmpxQs, 2,025 credits; pick b (24 % for a phone, median -16.1, no holes; a 4 %, c 7 %), cut to
#             a 36 s loop from 3 s (musicloop: the flattest window, a 2 s crossfade), HARM laid in at encode (its drum and
#             drone under 150 Hz, which a phone speaker cannot play, given their harmonics: 34 % for a phone after it;
#             encode.py mbed takes `fc` since this build). Handed over in the turn film's last 1.8 s (z_tail.js) and
#             KEEP HIM SAFE's bed until he lays Darren down (c_play.js bedsTick `m2d`, 0.38: -24.0 dB, -28.7 where a phone
#             plays, beside the brooding music's -28.7 at 0.15). His ear may choose.
#   SPEND (build 19): 2,025 credits.
