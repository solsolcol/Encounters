# SOUND, MUSIC, VOICES

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

- Every place is full of sound: ambient beds, environmental one-shots, music under every film and ending; no quiet room
  with nothing in it. (v21.13)
- Anything chosen on taste (music, scary beds, laughs, chants) goes to him as loudness-matched previews of every
  candidate; his ear decides, measurement only screens. (v10.6)
- Lersi Chin works by Shiva's power ("as lersi chin uses the power of shiva"): his chant is "Om Namah Shivaya", three
  times, nothing else, captioned over "Om. Homage to Shiva."; the white light gathers at his joined hands as he chants,
  is sent to the one he clears, and the whole screen goes white and clears. (v25.5)
- THERE IS ALWAYS MUSIC ("And i already complained before that this whole freaking chapter has no music, it is too silent ,
  where is the background music? There must always be some music at any point in this chapter. Seriously how many times must
  i say this", 12 Dec 2026, R56 of docs/V31.0-E5C3-PLAN.md; R26 before it): every moment of a chapter, play and film alike,
  has music under it. Each play phase's beds carry a music bed, never a room tone alone (e5c3 had none after the knock and
  none under the lobby's question once the lift's note had died); every film's music covers it from its first second to its
  last, lengthened from its own body where the film grows (the encoder's splice, in the cut piece's own seconds); a film's
  end hands over to play's music as a fade, never a gap. Checked before a build: voicescan's stretches with only beds
  ("NO CUE") are faults, and every play phase is listed with the music it plays. (v31.0, R56) AND IT IS HEARD ("The background music is all too
  soft", 12 Dec 2026, R58): present is not enough. Measured as the game plays it, through a phone's band (two 150 Hz
  high-passes) by tools/probes/mixrender.mjs (each film rendered through the game's own buses, its duck and its limiter):
  the music with nobody speaking at about -19 to -21 dBFS, never the -25 to -34 build 33 had; EACH LINE 10 dB or more over
  everything under it (the chapter's own deeper duck, `mix.duck`, where the music needs it); NOTHING OVER FULL SCALE (the
  chapter's limiter, `mix.limit`); every effect within 6 dB of the music it lands on. A music file is made louder by its
  average under the numpy limiter (encode.py `gain`), never by a cue over 1. (v31.0, R58)
### Sound

- The voice registry records what is HEARD: transcribe the shipped take; verify a voice change by transcribing it.
  (v5.14)
- A wordless take is still prompted with voiceable text, never tags alone. (v10.8)
- His prompt rules: the registry's words exactly, no added capitals, at most one added ellipsis, one tag naming an
  emotion (never only a volume), a tag proven absorbed by measuring the pause (a transcript echoes the prompt). (v5.28)
- The bark rule for the encik and the tower: no stage direction; write the bark itself (short bursts, full stops,
  capitals on the stress), recorded in the speaker's registry row; the opposite of his rule. (v8.3)
- A regeneration list comes from the registry, the same explicit take set chaptertest checks both ways (never a prefix
  rule), proven complete before anything is generated. (v5.18)
- After a take changes: re-measure its length into the registry and SECS, run the static overlap scan (old lengths against
  new), move everything after it by the same amount, trim trailing silence at the words' end. (v5.15)
- Lines that follow one another run off a queue gated on the speech window's own clock, never at hand-typed times;
  sayLine's refusal is never ignored, so a cold or muted line never stops a scene. (v9.5)
- Every sound play or a scene can ask for is warmed (warmSounds; the engine's own in its warm set); a scene's cues are
  literal sfx(t, 'name') calls the warm scan can read; a first play is tested on a fresh load, not a replay. (v10.2)
- Judge every sound by what a phone speaker plays (almost nothing under 120 Hz) and by its masking of the voice band,
  picked by measurement (a session has no ears). (v10.4)
- Levels: his takes are peak-matched to the file they replace, but peak says nothing about the average, so the flat-bus
  cast is levelled by RMS to −16 dBFS, beds sit at −34 to −37 dBFS with nobody speaking, and speech keeps 10–15 dB over the
  mix through the duck. (v5.26)
- mp3 and Opus shift level in opposite directions, per file: encode each from its own source and measure the output every
  time. (v9.6)
- A generation's duration and loop are model parameters, never words in the prompt. (v9.2)
- A music bed is crossfade-looped by hand, its seam checked at the joint. (v9.2)
- Measure every take; a take can come back silent. (v12.1)
- Whispers and breaths go round the voice bus; through its compressor they come out as loud as speech. (v6.9)
- eleven_v3 will not truly whisper some lines or slow down between pauses: use eleven_v4 with one tag; verify a whisper by
  measurement; voice children in a child's register, never pitch-shifted. (v21.5)
- A short take is where the clean end is lost: a three-word line came back cut inside its last word and was picked as
  "the tighter read" (0.64 s, ending on signal; the chain's fade then took the syllable). An end on signal is refused
  before length is looked at; a line said at twice the game's pace is a rushed line. (v25.5)
- Pick takes by a clean end first (an end on signal must be a whole word, checked by word timings), then no odd hole, then
  the tighter read; check no tag was spoken; write every pick and why into the masters' make.sh. (v18.6)
- A scene's closing line is said inside the scene, its music coming in under the last line (a cue fired at a scene's end
  dies with it); picture and music fade together. (v15.3)
- A cue's volume multiplies its STING_SAMPLE row. (v6.14)
- Never set a cue's gain over 1: make the file louder by its average under a limiter; keep summed peaks under full scale.
  (v23.1)
- A sound's name is global and a chapter's sayPrefix a namespace; a chapter cueing another chapter's sound by name makes
  it shared (every player's boot download), so it gets its own copy. (v7.1)
- Retire a sound nothing plays completely (files, STING_SAMPLE row, take sets, registry row), since an unnamed sound falls
  into the shared pack; its takes stay in masters. This replaces the older keep-it-in-the-pack habit (v9.6, v10.8).
  (v24.3)
- Stop a chapter's loops when it is left (a source at gain 0 still plays) and release its decoded audio. (v14.16)
- Rhythm cues are judged by their decay and cut from 20 ms before their own peak. (v9.4)
- A long chant or bed is not a voice take; on the voice path it holds the duck down under everything. (v24.0)
- A whisper or murmur meant to be wordless goes through a transcriber; a take it writes words from is refused (it would
  say something nobody wrote, and need a caption). (v25.4)
- Ambient one-shots come one at a time from a seeded stream on the chapter clock, panned, quieter while anyone speaks,
  only in the phases they fit, cleared by reset(); beds are mixed by place and beat. (v21.13)
- When every generated take fails the measure, make the sound instead. (v24.3)
- Re-run only refused or failed generations, never one that succeeded. (v24.3)
- Every audio treatment's recipe is kept on disk in the masters' make.sh; retired takes stay in masters. (v10.3)
- Every chant with words is captioned (the Pali as chanted over its meaning), timed on the take's breaths from the line's
  own start so it also works muted, translated from Thanissaro Bhikkhu's A Chanting Guide. (v21.31) The one exception:
  e4c1's black ajahn chants WORDLESS, no subtitles (v24.24: "Except for his creepy chanting, that part will not have any
  subtitles"; v24.25: "you cannot even hear the words").
- The main character's voice follows the episode (Aaron as the boy and the recruit, Brian as the grown man from episode
  3); the boy's engine lines are gated to his episodes. (v18.5)
- Replacing or removing a cue, audit everything it carried (a swell, a beat) and say what was lost. (v10.6)
- The four lines under the outcome cards are his own terse first-person reflections, never the card read aloud. (v4.91)
- Keep a line's pace near the game's median (about 2.3 words a second), the read's speed fitting its feeling; re-say a
  rushed line. (v5.30)
- ffmpeg's alimiter does not hold its limit; use the numpy limiter. (v10.7)
- A sound the world plays by name still needs its STING_SAMPLE row before a scene can cue it. (v21.30)
- Every line a chapter speaks has its measured length in its SECS table (sayLine otherwise books a default 2.5 s);
  chaptertest fails a chapter speaking one it lacks. (v14.3)
- Starting a cutscene stops every play-time line, so a line meant to be heard in a scene is cued by that scene. (v6.6)
- One voice at a time: a play-time line waits for any live voice (a scare that would land late is dropped); a scene's
  natural end lets a line finish its sentence, a skip cuts everything. (v5.30)
- Cast a voice that stays the same person across takes (eleven_v3 re-rolls a voice's character per take); new voices are
  auditioned and he picks. (v5.18)

## Audio pipeline

Voice/music/SFX come from ElevenLabs (his account, connector or manual). Full-fidelity spec (Chad's call, v2.3,
replacing the old mono/low-bitrate one): each source's native channel layout (stereo stays stereo), 44.1 kHz, 128 kbps
for generated sounds; the explore music keeps its original bytes untouched; metadata always stripped (`ffmpeg
-map_metadata -1`). The embedded build's 16 MB ceiling was the preview artifact's and no longer applies; the hosted
build streams assets separately, so the audio budget is a download-time judgement, not a hard cap. All playback through
the shared Web Audio context, never `<audio src=data:>`, and everything obeys the one mute button. Since v2.3 the game
runs a full generated soundscape: 95 sounds + the James opening line (loops, UI cues, ghost vocalisations, cutscene stings,
ending music beds, in-world narration lines). Four speakers: the boy (**Aaron, `B6uUx2p7cRgxseOUyP6P`, since v5.28**,
Chad's third pick for the part after VALF, v5.15, drifted between a girl and a grown man across takes, and River, v5.18,
never satisfied him; the registry still calls him `james` and the files `v*`, as renaming eighty-two keys buys nothing),
chapter 2's Mother (Matilda, `XrExE9yKIg1WjnnlVkGX`), chapter 3's auntie (Alice, `Xb7hH8MSUJpSbSDYk0k2`) and the
tang-ki (Bill, `pqHfZKP75CvOlQylNhV4`), all eleven_v3. The workspace has no Southeast Asian voice at all; those two were
chosen for not sounding like each other. The procedural stings in main.js remain only as the decode-time fallback.
docs/AUDIO-PLAN.md has the full inventory, cue map and generation flow IDs; the v3.7 cutscene pass is in
docs/V3.7-PLAN.md, chapter 3's twenty-three sounds in docs/V4.1-CHAPTER3-PLAN.md.

**HOW THE SOUND REACHES THE PLAYER, since v4.2** (Chad's question: "it shouldnt grow like that as a single download
right?"; he was right). No longer ONE pack: a shared pack plus one per chapter, the split COMPUTED by `build.py`, never
declared by a chapter: **a sound is a chapter's when exactly one chapter can ask for it and the engine never does;
everything else is shared.** The bias to shared is deliberate and asymmetric: a sound wrongly left shared costs a few
KB; one wrongly moved out is a cue that plays nothing with no error. Shared and the booting chapter's load at boot,
`setChapter()` loads a new chapter's, and `startDecision()` fetches the NEXT chapter's: late enough that a player who
never finishes chapter 1 never pays for chapter 2, early enough that a cutscene, a card and a rank screen cover the
download. `sndBuf()` never changed: packs `Object.assign` into the same `packJson`.

TWO ENCODINGS of every sound. The mp3s are exactly the bytes that always shipped and stay untouched: the proven fallback.
Beside them `assets/audio-opus/` holds the same 95 at 96 kbps stereo / 64 kbps mono: 4.5 MB against 6.9, encoded from the
surviving ElevenLabs MASTERS, so a FIRST-generation copy where the mp3 is a second, measurably closer to the master than
the file now live. Stereo stays stereo (the 48 spoken lines were always mono: one voice). The one contract term that
moved is sample rate: Opus is 48 kHz only, which discards nothing (Web Audio resamples every buffer anyway). **AAC is
disqualified, not overlooked**: smaller still, but Playwright's Chromium cannot decode it (the same missing proprietary
codecs that gave the title video a VP9 encode), so the suite could never defend it. The codec is never GUESSED: a
179-byte Opus file is DECODED through an `OfflineAudioContext` before anything is fetched, and only a browser that really
produced an AudioBuffer from it gets the Opus packs (guessing wrong is not a bigger download, it is a game with no sound
at all). Chapter 1's sound download: 6830 KB -> 3864 KB, and chapter 4 adds nothing to it. Full reasoning, measurements
and traps: docs/V4.2-AUDIO-DELIVERY.md.

**eleven_v3 fails about one line in three, at random.** Seven of sixteen failed on the first run at v4.1, and every one
succeeded on a plain re-run with the text unchanged. Never rewrite a line that failed: check `has_failures`, re-run,
repeat. (The v4.0 note blaming line length and punctuation was wrong; LEARNINGS carries the correction.)

**A MASTER'S TITLE IS SPOKEN IN FULL** (Chad, v21.8: "the voicelines that refer to lp tim literally says lp. The
voicelines should say luang phu tim, and not literally lp. This applies to both the store owner voiceline, and the player
voiceline. Always remember this."). A take never reads an abbreviated honorific as letters: the script says "Luang Phu
Tim", "Luang Phor", "Ajahn" in full, for every speaker. On-screen text may keep the printed form ("LP Tim Khun Paen" is how
the amulet is named on a card); the rule is about what is SAID. Check a new line's script for "LP" before generating
it; `chaptertest` fails any registry row whose words carry "LP" or "L.P." (it catches exactly v21.7's two, `z3look2` and
`ow3gift1`, nothing else).

A cutscene reaches sound through `sfx(at, kind, vol)` and nothing else. `kind` is a row in `STING_SAMPLE` in main.js:
that table IS a scene's vocabulary, so a chapter's new noise is a new row there, never a reach past the seam.
`STING_SYNTH` names the few kinds the procedural fallback can fake; every other kind is sample-only and stays silent if
its buffer has not decoded, which is why `startDecision()` warms the whole cutscene set. `chaptertest` fails the build if
any chapter's cue names a kind that does not exist or a sample with no file: a mistyped cue is silent with no error, a
bug no screenshot can catch.

