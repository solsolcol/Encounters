# lays the engine's few lines for src/films/hear.mjs into src/main.js of a tree: engine.py <tree>   (each anchor must stand exactly once)
import sys
p=sys.argv[1]+'/src/main.js'; t=open(p,encoding='utf-8').read()
if 'hearLib' in t: print('already there'); sys.exit(0)
def rep(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:110]); t=t.replace(a,b)
i=t.index("import { peopleLib } from './people/index.mjs';"); j=t.index('\n',i)+1
t=t[:j]+"import { hearLib } from './films/hear.mjs';      // v35.0: A PICTURE HEARD FROM WHERE IT IS TAKEN (the hundred-and-twenty-fourth seam)\n"+t[j:]
# the seam: beside the duck, whose shape it shares
rep("""function duckSync() {
  if (!bgGain || !actx) return;
  const g = bgGain.gain, now = actx.currentTime, on = liveVoices.size > 0;
  g.cancelScheduledValues(now);
  g.setValueAtTime(g.value, now);
  g.linearRampToValueAtTime(on ? mixDuck() : 1, now + (on ? 0.12 : 0.45));
}
""","""function duckSync() {
  if (!bgGain || !actx) return;
  const g = bgGain.gain, now = actx.currentTime, on = liveVoices.size > 0;
  g.cancelScheduledValues(now);
  g.setValueAtTime(g.value, now);
  g.linearRampToValueAtTime(on ? mixDuck() : 1, now + (on ? 0.12 : 0.45));
  HEAR.duck(on);                       // v35.0 (seam 124): and the place a film is heard in, by as much as its chapter says
}
/* v35.0 · THE HUNDRED-AND-TWENTY-FOURTH SEAM, `filmSound` and a shot's `hear` (Chad's R291, 28 Dec 2026: "a total upgrade that follows the until dawn style ... zoomed out, zoomed in, over the shoulder"): A PICTURE IS HEARD FROM WHERE IT IS TAKEN (src/films/hear.mjs: every word of it is written there). A chapter's room tones belong to its play:
   as a film begins they go quiet, and under every one of its pictures there is the same nothing. Here a chapter says which loops are a film's place, how much of each one hears who stands with its people, and beside a picture that is taken from elsewhere what is near there, what is far, what comes with the cut; and whoever walks in the picture is
   heard walking, as many as they are and as near. The film's own cues, words and music are as they were; a cue of a picture is a cue of the film (skipped, faded, silent under the mute as they are). A CHAPTER THAT DECLARES NONE: one test of a word that is not there a frame; no node is made, no level moved, bit for bit as before (the fixture: hear*) */
const HEAR = hearLib({ ctx: () => actx, master: () => masterOut(), bg: () => bgOut(), amb: () => ambGain, voices: () => voiceOut, speaking: () => liveVoices.size > 0, loop: n => packLoops[n], camera, narrow: () => camera.aspect < 1, eye: () => yaw.position, other: () => LIFE.other, step: (n, vol, pan, rate) => { const s = muted ? null : snd(n, vol, rate, pan, 0, HEAR.out()); if (s && cine) { s.__kind = n; cineVoices.push(s); } },
  head: who => (stage && typeof stage.filmHead === 'function' ? stage.filmHead(who) : null) });
const hearShots = name => { const D = CH.filmLife && CH.filmLife[name]; return D && Array.isArray(D.shots) ? D.shots : []; };
const hearNeeds = name => { const q = HEAR.needs(CH.filmSound, name, hearShots(name)); return [...q.loops, ...[...q.kinds].map(k => (STING_SAMPLE[k] ? STING_SAMPLE[k][0] : k))]; };
function hearFilm(c) { c.hears = true; for (const q of HEAR.begin(CH.filmSound, c.name || c.inPlay || '', hearShots(c.name || c.inPlay || ''), camera.aspect < 1, c.dur, n => (packLoops[n] && packLoops[n].want) || 0)) { q.place = true; c.stings.push(q); } }
""")
# a loop's level gone to as quickly as a cut asks
rep("""function loopVol(name, vol) {""","""function loopVol(name, vol, tau = 0.3) {""")
rep("""  if (L.gain && L.set !== L.want) { L.gain.gain.setTargetAtTime(L.want, actx.currentTime, 0.3); L.set = L.want; }""","""  if (L.gain && L.set !== L.want) { L.gain.gain.setTargetAtTime(L.want, actx.currentTime, tau); L.set = L.want; }""")
# the ambient frame
rep("""  for (const [name, vol, pan, rate] of (amb.beds || AMBIENCE_DEFAULT.beds)) {
    loopVol(name, inWorld ? vol * duckOf(name) * visDuck : 0);""","""  const hears = HEAR.on;                 // v35.0 (seam 124): a film that says what is heard in it, and for two seconds after
  for (const [name, vol, pan, rate] of (amb.beds || AMBIENCE_DEFAULT.beds)) {
    if (hears) { loopVol(name, inWorld ? Math.round(HEAR.level(name, vol) * duckOf(name) * visDuck * 400) / 400 : 0, 0.07); { const s = HEAR.side(name); if (s != null || pan !== undefined) loopPan(name, (pan || 0) + Math.round((s || 0) * 50) / 50); } if (rate !== undefined) loopRate(name, rate); liveLoops.add(name); continue; }
    loopVol(name, inWorld ? vol * duckOf(name) * visDuck : 0);""")
rep("""  if (visS) for (const L of [visS.bed, visS.music]) if (L && L[0]) {""","""  if (CH.filmSound) HEAR.rest(new Set((amb.beds || AMBIENCE_DEFAULT.beds).map(b => b[0])), (n, v, p) => { loopVol(n, inWorld ? Math.round(v * duckOf(n) * visDuck * 400) / 400 : 0, 0.07); if (p !== undefined) loopPan(n, Math.round(p * 50) / 50); liveLoops.add(n); }, loopRetire);
  if (visS) for (const L of [visS.bed, visS.music]) if (L && L[0]) {""")
# unpacked before they are asked for
rep("""  for (const n of (Array.isArray(CH.introBeds) ? CH.introBeds : [])) out.add(n);
  return [...out];""","""  for (const n of (Array.isArray(CH.introBeds) ? CH.introBeds : [])) out.add(n);
  if (CH.filmSound) for (const n of hearNeeds('intro')) out.add(n);      // v35.0 (seam 124): what its pictures are heard with
  return [...out];""")
rep("""  if (CH.films) for (const f of Object.values(CH.films)) warmCues(cuesOf(f));
}""","""  if (CH.films) for (const f of Object.values(CH.films)) warmCues(cuesOf(f));
  if (CH.filmSound) for (const f of Object.keys(CH.films || {})) packWarm(hearNeeds(f));      // v35.0 (seam 124)
}""")
rep("""  for (const sc of (CH.scenes || [])) warmCues(cuesOf(sc));""","""  for (const sc of (CH.scenes || [])) warmCues(cuesOf(sc));
  if (CH.filmSound) (CH.scenes || []).forEach((sc, i) => packWarm(hearNeeds('end' + 'ABCDEFGH'[i])));      // v35.0 (seam 124)""")
# a step and a picture's own sound go with the place
rep("function snd(name, vol = 1, rate = 1, pan = 0, offset = 0) {","function snd(name, vol = 1, rate = 1, pan = 0, offset = 0, into = null) {      // (v35.0, seam 124: `into`, the place a film is heard in, for a step and a picture's own sound; absent, the way every sound goes)")
rep("  out.connect(outFor(name));\n  if (isVoice(name)) voiceHold(s, name);","  out.connect(into || outFor(name));\n  if (isVoice(name)) voiceHold(s, name);")
rep("snd: (name, vol, rate, pan) => muted ? null : worldSfxKeep(snd(name, vol, rate, pan)) });","snd: (name, vol, rate, pan) => muted || !HEAR.feet() ? null : worldSfxKeep(snd(name, vol * HEAR.feet(), rate, pan, 0, HEAR.out())) });")
# a cue on its own side, at its own pace
rep("""function sting(kind, vol = 1) {
  // the heart hears""","""function sting(kind, vol = 1, pan = 0, rate = 1, into = null) {      // (v35.0, seam 124: a picture's own cue may stand to one side; every other as it was)
  // the heart hears""")
rep("""    const src = snd(smp[0], smp[1] * vol);
    if (src) { src.__kind = kind; if (cine) cineVoices.push(src); rec.how = 'sample'; return; }""","""    const src = snd(smp[0], smp[1] * vol, rate, pan, 0, into);
    if (src) { src.__kind = kind; if (cine) cineVoices.push(src); rec.how = 'sample'; return; }""")
rep("""      s.fired = true; sting(s.kind, s.vol === undefined ? 1 : s.vol);""","""      s.fired = true; sting(s.kind, s.vol === undefined ? 1 : s.vol, s.pan, s.rate, s.place ? HEAR.out() : null);""")
rep("""function cineUpdate() {
  const c = cine;
  if (!c) return;
""","""function cineUpdate() {
  const c = cine;
  if (!c) return;
  if (CH.filmSound && !c.hears) hearFilm(c);      // v35.0 (seam 124): its first moment, before any cue of it is asked for
""")
rep("""  cineSeek(c.t);
  if (c.ghostMix && ghostMixer) {""","""  cineSeek(c.t);
  if (c.hears) HEAR.at(c.t);             // v35.0 (seam 124): and what its picture is heard with
  if (c.ghostMix && ghostMixer) {""")
rep("""  cineDuck = null;                  // the room tone comes back up with the world
""","""  cineDuck = null;                  // the room tone comes back up with the world
  if (c.hears) HEAR.end();          // v35.0 (seam 124): what the film was heard in goes over to what play has
""")
rep("""  silenceChapterLoops();           // and so is the room tone
""","""  HEAR.drop();                     // v35.0 (seam 124): nor anything of a film still going down
  silenceChapterLoops();           // and so is the room tone
""")
rep("""  if (PEOPLE.any) PEOPLE.lay(peopleAt());    // v35.0 (seam 112): the people a chapter has named, as the finale's stand and walk, for this one picture
""","""  if (PEOPLE.any) PEOPLE.lay(peopleAt());    // v35.0 (seam 112): the people a chapter has named, as the finale's stand and walk, for this one picture
  if (HEAR.film) HEAR.look();                // v35.0 (seam 124): who walks in it, while its lens stands
""")
rep("""  life: () => LIFE.report(),       // v35.0 (seam 111)""","""  hear: () => ({ ...HEAR.report(), loops: Object.fromEntries([...liveLoops].map(n => [n, packLoops[n] ? packLoops[n].want : 0])) }),       // v35.0 (seam 124): what the film that plays is heard with now
  life: () => LIFE.report(),       // v35.0 (seam 111)""")
open(p,'w',encoding='utf-8').write(t); print('laid', p)
