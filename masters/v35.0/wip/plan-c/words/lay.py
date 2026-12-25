# lay.py · THE WORDS UNDER WHAT IS SAID laid in the private copy (cwd): the engine's seam, the build's word packs, every chapter's one word and one call. Unique strings only
import re,glob,shutil
def rd(p): return open(p,encoding='utf-8').read()
def wr(p,s): open(p,'w',encoding='utf-8').write(s)
def ed(p, pairs):
    s=rd(p)
    for a,b in pairs:
        assert s.count(a)==1, (p, s.count(a), a[:90]); s=s.replace(a,b)
    wr(p,s)
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/words/'
shutil.copy(W+'said.mjs','tools/said.mjs'); shutil.copy(W+'saidcuts.json','src/saidcuts.json')
# ---- the engine
ed('src/main.js', [
("""function kitCaptionsSet(list) {
  const L = Array.isArray(list) ? list.filter(q => q && (q.text || q.sub)).map(q => ({
    at: Math.max(0, +q.at || 0), end: Math.max(0, +q.end || 0), text: String(q.text || ''), sub: String(q.sub || '') })) : [];
""","""function kitCaptionsSet(list) {
  const L = Array.isArray(list) ? list.filter(q => q && (q.text || q.sub)).map(q => ({
    at: Math.max(0, +q.at || 0), end: Math.max(0, +q.end || 0), text: String(q.text || ''), sub: String(q.sub || '') })) : [];
  if (kitCaps && !kitCaps.said) SAID.own = performance.now();          // (v35.0: a chapter's own words stood until now)
  if (!L.length && kitCaps && kitCaps.said) return;                    // (and what a chapter takes down is its own, never the words of a line being said)
"""),
("""function captionsFrame() {
  let k = -1;
  if (kitCaps) {
""","""/* v35.0 · THE HUNDRED AND TWENTIETH SEAM · THE WORDS UNDER WHAT IS SAID (25 Dec 2026). `captions: 'films'` in a chapter's DATA: in its films every line's words stand while it is heard, who says them in italics under, in the finale's own box and way. AND IN EVERY CHAPTER, IN PLAY, a line's words come up
   only where nobody can hear it: the game muted, or its sound never landed (`kit.said(name)`, which a chapter's line queue calls as a line begins; the first episode's lines are the engine's own, say()). With the sound on, play's screens are as they were.
   THE WORDS ARE WRITTEN ONCE, in src/voicelines.js: the build lays each chapter's own beside its sounds (assets/wordpack_<chapter>.json, tools/said.mjs), fetched as the chapter opens; one that never came shows nothing. { take: [who, seconds, at, words, at, words ...] }, or a bare 1 for a take whose words the chapter shows itself.
   A CHAPTER'S OWN WORDS ALWAYS WIN, WHOLE (Chad, R258: "does not overwrite or draw on top of some episodes that do already have words on screen in selective moments, such as during chanting moments"): while a list of the chapter's own stands, between its entries too, and for half a second after it is gone,
   nothing is shown under a line; the chapter's replaces a line's words the moment it is set; and in a film, whose cues are all known before they come, a line's words are gone half a second before a take the chapter captions itself. Nothing is queued: a line said over a chant stays unwritten, as it is heard.
   AND NOTHING ELSE THAT HOLDS THE PLACE IS WRITTEN OVER ("careful that it does not clash with any other ui or hud elements or buttons"): not over a minigame's window, a fight's or a ride's own screen, a cut-in; a panel, a card, a picture, the decision and the menu are states of their own, in which no caption is painted.
   Where the box stands is the caption's own row of src/hudlayout.json, as for every chapter that shows words already. SAID.log says what was asked and why it was not shown, for the probe that enters every such moment (tools/hud/saidtest.mjs) */
const SAID = { words: Object.create(null), asked: Object.create(null), own: -1e9, log: [], films: (key) => (key || CH) && (key || CH).captions === 'films' };
const saidBusy = () => tag.on || ['evopen', 'evbrief', 'railsOn', 'cutin', 'retryopen', 'pictureopen'].some(c => document.body.classList.contains(c));
function saidLoad(key) {
  const a = 'wordpack_' + key; if (!HOSTED || SAID.asked[key] || !ASSET_MAP[a]) return;
  SAID.asked[key] = true; assetBytes(a, true).then(b => { SAID.words[key] = JSON.parse(new TextDecoder().decode(b)); }).catch(() => { SAID.asked[key] = false; });      // (asked for again with the chapter's sounds)
}
/* a film's next take that the chapter captions itself, in seconds from now */
function saidNextOwn(W) { let n = Infinity; if (cine) for (const q of cine.stings) { if (q.fired) continue; const s = STING_SAMPLE[q.kind]; if (s && W[s[0]] === 1) n = Math.min(n, q.at - cine.t); } return n; }
function saidShow(name) {
  const W = SAID.words[CH_KEY], q = W && W[name], film = state === 'cine', no = (why) => { SAID.log.push([+(performance.now() / 1000).toFixed(2), name, state, why]); if (SAID.log.length > 400) SAID.log.shift(); return false; };
  if (!q) return no(W ? 'no words of it' : 'no words of this chapter'); if (q === 1) return no('its own');
  if (!film && state !== 'play') return no('no play and no film'); if (kitCaps && !kitCaps.said) return no('the chapter\\'s own stand'); if (performance.now() - SAID.own < 500) return no('the chapter\\'s own have just gone'); if (saidBusy()) return no('something holds the place');
  const own = film ? saidNextOwn(W) - 0.5 : Infinity, last = Math.min(Math.max(q[1] + (film ? 0.3 : 0.4), 1.2), own); if (last < 0.7) return no('the chapter\\'s own come next');
  const L = []; for (let i = 2; i < q.length; i += 2) if (q[i] < last - 0.3) L.push({ at: q[i], end: Math.min(i + 2 < q.length ? q[i + 2] : last, last), text: q[i + 1], sub: q[0] });
  kitCaps = { t0: performance.now(), list: L, last: L[L.length - 1].end, said: name, film }; no('shown'); return true;
}
/* a line as it begins in play: its words, if it cannot be heard */
function kitSaid(name) { if (!name || state !== 'play') return; const r = voiceLog[voiceLog.length - 1]; if (!muted && r && r.name === name && r.t1 == null) return; saidShow(name); }
/* the first episode's narration under a muted game: said once, in its words */
function saidQuiet(name, once) { if (state !== 'play' || kitCaps || !name || !saidShow(name)) return; if (once) narrated[name] = true; }
function captionsFrame() {
  let k = -1;
  if (kitCaps && kitCaps.said && (saidBusy() || (kitCaps.film ? state === 'play' && !muted : state !== 'play' && state !== 'inventory' && state !== 'menu'))) kitCaps = null;      // (v35.0: something has come to hold the place, or the film they were said in is over)
  if (kitCaps) {
"""),
("""    if (t > kitCaps.last + 0.5) kitCaps = null;
""","""    if (t > kitCaps.last + (kitCaps.said ? 0 : 0.5)) kitCaps = null;
"""),
("""function packLoad(chapterKey) {
  if (chapterKey && !HOSTED) return Promise.resolve();
""","""function packLoad(chapterKey) {
  if (chapterKey && !HOSTED) return Promise.resolve();
  if (chapterKey) saidLoad(chapterKey);          // (v35.0: and the words of its lines)
"""),
("""  captions: kitCaptionsSet,        // v21.30: the thirtieth seam — a voice's words at the bottom of the screen, and what they mean
""","""  captions: kitCaptionsSet,        // v21.30: the thirtieth seam — a voice's words at the bottom of the screen, and what they mean
  said: kitSaid,                   // v35.0: the hundred and twentieth — a line has begun in play: its words, where it cannot be heard
"""),
("""function stopCineVoices(keepSpeech = false) {
""","""function stopCineVoices(keepSpeech = false) {
  if (!keepSpeech && kitCaps && kitCaps.said) kitCaps = null;          // (v35.0: a line cut off takes its words with it)
"""),
("""  const rec = { kind, how: '' };
  stingLog.push(rec); if (stingLog.length > 300) stingLog.shift();
""","""  const rec = { kind, how: '' };
  stingLog.push(rec); if (stingLog.length > 300) stingLog.shift();
  if (cine && SAID.films() && STING_SAMPLE[kind] && isVoice(STING_SAMPLE[kind][0])) saidShow(STING_SAMPLE[kind][0]);      // (v35.0: heard or muted, on the cue's own moment)
"""),
("""  if (once && narrated[name]) return;
  /* v5.30 (Chad: his lines "will quickly stack on top of each other
""","""  if (once && narrated[name]) return;
  if (muted) saidQuiet(name, once);          // (v35.0)
  /* v5.30 (Chad: his lines "will quickly stack on top of each other
"""),
("""    if (state !== 'play' || muted || !actx
        || actx.state !== 'running' || !sfxOut()) { voicePending = false; return; }
""","""    if (muted && state === 'play') saidQuiet(CH.voiceLine || 'voice', false);          // (v35.0)
    if (state !== 'play' || muted || !actx
        || actx.state !== 'running' || !sfxOut()) { voicePending = false; return; }
"""),
])
# ---- the build
ed('build.py', [
("""ASSETS['opuspack'] = ('assets/opuspack.bin', True, False)
""","""# v35.0: and each chapter's WORDS beside its sounds (what every take of it says, out of src/voicelines.js: tools/said.mjs, which says what is left out and stops here where a long line's breaks were never measured)
import subprocess as _sp
_wp = _sp.run(['node', 'tools/said.mjs', '--packs'], capture_output=True, text=True)
assert _wp.returncode == 0, _wp.stderr.strip()
for _k, _p in json.loads(_wp.stdout).items():
    _new = d / f'assets/wordpack_{_k}.new'; _new.write_text(json.dumps(_p, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); _new.replace(d / f'assets/wordpack_{_k}.json')
    ASSETS[f'wordpack_{_k}'] = (f'assets/wordpack_{_k}.json', True, False); HOSTED_ONLY.add(f'wordpack_{_k}')
ASSETS['opuspack'] = ('assets/opuspack.bin', True, False)
""")])
# ---- the chapters: one word in the DATA of the twenty-two whose films show none, one call as a line begins in play
HAVE={'v32.0','v33.0'}; n=0
for p in sorted(glob.glob('masters/v*/parts/a_head.js')+glob.glob('masters/up/*/parts/head.js')+glob.glob('masters/up/*/parts/head_words.js')):
    s=rd(p); m=re.findall(r"\n    sayPrefix: '[a-z0-9]+',?\n",s)
    if not m: continue
    assert len(m)==1,(p,m)
    if p.split('/')[1] in HAVE: continue
    wr(p,s.replace(m[0],"\n    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)"+m[0])); n+=1
print('one word in',n)
n=0
for p in ['masters/v25.0/parts/b_build3.js','masters/v26.0/parts/d_play.js','masters/v27.0/pinned/e4c3.js','masters/v28.0/parts/c_story.js','masters/v29.0/parts/c_play.js','masters/v30.0/parts/c_play.js','masters/v31.0/parts/c_play.js','masters/v32.0/parts/c_play.js','masters/v33.0/parts/c_play.js']+sorted(glob.glob('masters/up/*/parts/play.js')):
    s=rd(p); i=s.find('function sayLine(')
    if i<0: continue
    j=s.index('const start = ',i); e=s.index('if (onStart) onStart();',j); assert e-j<420,(p,e-j)
    wr(p,s[:e]+'if (kit && kit.said) kit.said(name); '+s[e:]); n+=1
print('one call in',n)
# e4c4 copies its line queue from its own frozen copy of e4c3 (masters/v27.0/pinned): the copy's one line changed, its print said again where it is held
import hashlib,json
q='masters/v27.0/pinned/e4c3.js'; new=hashlib.sha1(open(q,'rb').read()).hexdigest(); old='7a8c4f42ecef78fb03407470ab57576f86b1301c'; hit=[f for f in glob.glob('masters/v27.0/*.json')+glob.glob('masters/v27.0/*.py')+glob.glob('masters/v27.0/parts/*') if old in rd(f)]
assert len(hit)==1,hit; wr(hit[0],rd(hit[0]).replace(old,new)); print('pinned again in',hit[0])
# e5c2's own file holds seams of other pieces beside its parts: the same two lines laid in it by hand (then: assemble.py --hold e5c2)
s=rd('src/chapters/e5/e5c2.js'); a="speakerStarts(name); if (silent) showLine(name); if (onStart) onStart(); };"; assert s.count(a)==1,s.count(a); s=s.replace(a,"speakerStarts(name); if (silent) showLine(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };")
m="\n    sayPrefix: 'zv52'\n"; assert s.count(m)==1; wr('src/chapters/e5/e5c2.js',s.replace(m,"\n    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)"+m))
# the packs are made by every build, as the sound packs are: git keeps none of them
s=rd('.gitignore'); wr('.gitignore', s.rstrip('\n')+'\nassets/wordpack_*.json\nassets/wordpack_*.new\n')
