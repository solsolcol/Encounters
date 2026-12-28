import { spawnSync } from 'node:child_process';
/* Is every chapter's data complete, sane and in bounds?

   This is the file that stops the test suite growing a browser harness per
   chapter. Almost everything that can be wrong with a chapter is wrong in
   its DATA — a missing teaching, a stat delta with a typo'd sign, a spawn
   point outside its own bounds, an asset key that does not exist, a choice
   with no scene — and none of that needs a renderer to find. Ten chapters
   cost ten more objects in this one file's loop, not ten more harnesses.

   What it deliberately does NOT do is call build(): that needs WebGL, and
   the two full-integration harnesses (`final`, `hosted`) already play a
   real chapter end to end. This runs in plain Node in well under a second.

   A chapter file is a plain script that registers itself on
   window.__CHAPTERS__, so all this needs is a stub window and eval.       */
import { readFileSync, readdirSync, existsSync, openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { DIR } from './testlib.mjs';
import { homes, tag } from './tools/chapters.mjs';
import { heard, heardOn } from './src/films/hear.mjs'; import { windowsOf } from './src/films/shots.mjs';

const errs = [];
const bad = (ch, msg) => errs.push(`${ch}: ${msg}`);

// --- load every chapter the way the browser does ---------------------------
const chapDir = join(DIR, 'src', 'chapters');
// v7.0: and its subfolders — one folder per episode (src/chapters/e2/)
const files = readdirSync(chapDir, { recursive: true }).map(String).filter(f => f.endsWith('.js')).sort();
const win = { __CHAPTERS__: undefined };
globalThis.window = win;
for (const f of files) {
  const src = readFileSync(join(chapDir, f), 'utf8');
  try { (0, eval)(src); } catch (e) { errs.push(`${f}: failed to load — ${e.message}`); }
}
const chapters = win.__CHAPTERS__ || {};
const keys = Object.keys(chapters);
console.log(`chapters found: ${keys.length ? keys.join(', ') : '(none)'} from ${files.length} file(s)`);
if (!keys.length) errs.push('ERR no chapter registered at all');

// --- the asset keys build.py actually knows how to ship --------------------
const buildPy = readFileSync(join(DIR, 'build.py'), 'utf8');
const assetBlock = buildPy.slice(buildPy.indexOf('ASSETS = {'),
                                 buildPy.indexOf('}', buildPy.indexOf('ASSETS = {')));
const KNOWN_ASSETS = [...assetBlock.matchAll(/^\s*'([a-z0-9_]+)':/gm)].map(m => m[1]);
console.log('asset keys build.py knows:', KNOWN_ASSETS.join(', ') || '(parse failed)');
if (!KNOWN_ASSETS.length) errs.push('ERR could not read ASSETS out of build.py');

const STATS = ['sanity', 'awareness', 'wisdom'];
const VERDICTS = ['best', 'good', 'bad', 'worst'];
const str = v => typeof v === 'string' && v.trim().length > 0;
const num = v => typeof v === 'number' && Number.isFinite(v);

for (const [key, ch] of Object.entries(chapters)) {
  // --- identity and words --------------------------------------------------
  for (const f of ['title', 'cardLabel', 'cardTitle', 'brief', 'prompt', 'core']) {
    if (!str(ch[f])) bad(key, `${f} is missing or empty`);
  }
  if (!num(ch.id)) bad(key, 'id is not a number');
  // v6.0: the episode a chapter belongs to, when it says — an integer 1..10
  if (ch.episode !== undefined && !(Number.isInteger(ch.episode) && ch.episode >= 1 && ch.episode <= 10)) {
    bad(key, `episode must be an integer from 1 to 10, not ${JSON.stringify(ch.episode)}`);
  }

  // --- v7.0: the play kit's declarations, when a chapter makes them --------
  if (ch.torch !== undefined && (typeof ch.torch !== 'object' || ch.torch === null)) {
    bad(key, 'torch must be an object ({ on, angle, color, ... })');
  }
  if (ch.words && ch.words.presence !== undefined && !str(ch.words.presence)) bad(key, 'words.presence is empty');

  // --- the choices ---------------------------------------------------------
  if (!Array.isArray(ch.choices) || ch.choices.length < 2) {
    bad(key, 'needs at least two choices');
  } else {
    const seen = new Set();
    ch.choices.forEach((c, i) => {
      const at = `choice ${i}${str(c.k) ? ` (${c.k})` : ''}`;
      for (const f of ['k', 'text', 'say', 'teach']) {
        if (!str(c[f])) bad(key, `${at}: ${f} is missing or empty`);
      }
      if (seen.has(c.k)) bad(key, `${at}: duplicate choice key`);
      seen.add(c.k);
      if (!VERDICTS.includes(c.verdict)) {
        bad(key, `${at}: verdict ${JSON.stringify(c.verdict)} is not one of ${VERDICTS}`);
      }
      if (!c.d || typeof c.d !== 'object') { bad(key, `${at}: no stat deltas`); return; }
      for (const s of STATS) {
        if (!num(c.d[s])) bad(key, `${at}: ${s} delta is not a number`);
        else if (Math.abs(c.d[s]) > 60) bad(key, `${at}: ${s} delta ${c.d[s]} is out of scale`);
      }
    });
    // a chapter where nothing you do matters is a bug, not a design
    const moves = ch.choices.some(c => STATS.some(s => c.d && c.d[s] !== 0));
    if (!moves) bad(key, 'no choice changes any stat');
    // and one where every choice is the same verdict has no decision in it
    if (new Set(ch.choices.map(c => c.verdict)).size < 2) {
      bad(key, 'every choice has the same verdict');
    }
  }

  // --- the stage -----------------------------------------------------------
  const b = ch.bounds;
  if (!b || !STATS || !num(b?.minX) || !num(b?.maxX) || !num(b?.minZ) || !num(b?.maxZ)) {
    bad(key, 'bounds are missing or not numeric');
  } else {
    if (b.minX >= b.maxX || b.minZ >= b.maxZ) bad(key, 'bounds are inside out');
    for (const [name, p] of [['spawn', ch.spawn], ['shrine', ch.shrine],
                             ['ghostHome', ch.ghostHome]]) {
      if (!p || !num(p.x) || !num(p.z)) { bad(key, `${name} is missing x/z`); continue; }
      if (p.x < b.minX || p.x > b.maxX || p.z < b.minZ || p.z > b.maxZ) {
        bad(key, `${name} (${p.x}, ${p.z}) is outside the chapter's own bounds`);
      }
    }
    if (ch.spawn && !num(ch.spawn.y)) bad(key, 'spawn has no eye height (y)');
  }

  // --- what it asks the build to ship --------------------------------------
  if (!Array.isArray(ch.assets)) bad(key, 'assets is not an array');
  else for (const a of ch.assets) {
    if (!KNOWN_ASSETS.includes(a)) {
      bad(key, `asset '${a}' is not in build.py's ASSETS — it will never be shipped`);
    }
  }

  // --- the two entry points ------------------------------------------------
  if (typeof ch.build !== 'function') bad(key, 'no build(ctx)');
  if (!Array.isArray(ch.scenes)) bad(key, 'no scenes array');
  else {
    if (ch.scenes.length !== (ch.choices?.length ?? 0)) {
      bad(key, `${ch.scenes.length} scenes for ${ch.choices?.length} choices`);
    }
    ch.scenes.forEach((s, i) => {
      if (typeof s !== 'function') bad(key, `scene ${i} is not a function`);
      // (c, s, api) — a scene written against the old two-arg shape would
      // silently ignore the cutscene language and throw on its first verb
      else if (s.length < 3) bad(key, `scene ${i} takes ${s.length} args, expected (c, s, api)`);
    });
  }
}

/* --- every line a chapter SPEAKS has a measured length ---------------------
   v14.3. `sayLine` states its one-voice-at-a-time window in the chapter's own
   `SECS` table — `speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25` — so
   a line the table does not carry books 2.5 s whatever its take actually is.
   A take LONGER than that releases the queue early and the next voice starts
   over its last word; there is no error and no harness hears it. Two of these
   were live when the check was written: e2c4's three v13.0 sighting shouts
   (k4cyc is 3.42 s) and e2c1's two v9.3 shouts on the run home (k1hurry is
   2.72). Both were measured at the time and simply never entered.

   Read statically, like the cue scan below: the names are all literals, and
   the table is one object per chapter. A chapter that speaks nothing outside
   a cutscene needs no table and is skipped.                                */
{
  let spoke = 0;
  for (const f of files) {
    const src = readFileSync(join(chapDir, f), 'utf8');
    const used = [...new Set([...src.matchAll(/(?:sayLine|queueLine)\(\s*'([A-Za-z0-9_]+)'/g)].map(m => m[1]))];
    if (!used.length) continue;
    const i = src.indexOf('const SECS = {');
    if (i < 0) { bad(f, `speaks ${used.length} lines in play but declares no SECS table of their lengths`); continue; }
    let j = i + 'const SECS = {'.length, depth = 1;
    while (j < src.length && depth) { const c = src[j]; if (c === '{') depth++; else if (c === '}') depth--; j++; }
    const body = src.slice(i, j).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
    // a key may be quoted (v22.0: e3c4 quotes its names so build.py gives every line to the chapter's own pack)
    const have = new Set([...body.matchAll(/'?([A-Za-z0-9_]+)'?\s*:/g)].map(m => m[1]));
    for (const n of used.sort()) {
      if (!have.has(n)) bad(f, `speaks '${n}' but SECS has no measured length for it — sayLine books the 2.5 s fallback`);
    }
    spoke += used.length;
  }
  console.log(`spoken lines: ${spoke} play-time lines across the chapters, every one with a measured length in its SECS`);
}

/* --- every cutscene cue is a sound that actually exists -------------------
   A sting whose kind is not in the engine's STING_SAMPLE, or whose sample
   has no file in assets/audio/, is SILENT — no error, no warning, just a
   beat in the cutscene where nothing happens. That is exactly the bug this
   catches, and it is the kind of bug you only find by playing the scene
   with the sound on, which no harness does.

   Read statically out of the chapter source rather than by running the
   scene: a scene needs the whole cast (a stage, a ghost, a hand rig) before
   its first line executes, and every cue in the game is a literal. A cue
   built from a variable would not be seen here — none exist, and one that
   did would deserve a comment saying why. */
const mainJs = readFileSync(join(DIR, 'src', 'main.js'), 'utf8');
const sampleBlock = mainJs.slice(mainJs.indexOf('const STING_SAMPLE = {'),
                                 mainJs.indexOf('};', mainJs.indexOf('const STING_SAMPLE = {')));
const STING_TO_SAMPLE = Object.fromEntries(
  [...sampleBlock.matchAll(/(\w+):\s*\['([a-zA-Z0-9_]+)',/g)].map(m => [m[1], m[2]]));
if (!Object.keys(STING_TO_SAMPLE).length) {
  errs.push('ERR could not read STING_SAMPLE out of src/main.js');
}
/* v14.15: WHAT A CHAPTER HANDS OUT, IT DECLARES. The engine prepares an
   item's model behind the entry curtain only if the chapter lists it in
   `items` (its build() is closed over, so the engine cannot read it for
   kit.give calls). A chapter that gives an item it did not declare shows
   that model loading in the middle of play — the stutter v14.15 exists to
   remove. So: every literal kit.give('x') in a chapter file names an item
   in that chapter's `items`, and every declared item exists in ITEM_DEFS. */
{
  const idBlock = mainJs.slice(mainJs.indexOf('const ITEM_DEFS = {'), mainJs.indexOf('\n};', mainJs.indexOf('const ITEM_DEFS = {')));
  const ITEM_IDS = new Set([...idBlock.matchAll(/^  (\w+): \{/gm)].map(m => m[1]));
  if (!ITEM_IDS.size) errs.push('ERR could not read ITEM_DEFS out of src/main.js');
  for (const f of files) {
    const key = f.split('/').pop().replace(/\.js$/, '');
    const ch = chapters[key]; if (!ch) continue;
    const src = readFileSync(join(chapDir, f), 'utf8');
    const declared = Array.isArray(ch.items) ? ch.items : [];
    for (const m of src.matchAll(/\.give\(\s*'([a-zA-Z0-9_]+)'\s*\)/g)) {
      if (!declared.includes(m[1])) bad(key, `kit.give('${m[1]}') but '${m[1]}' is not in the chapter's items: [...] (v14.15 — its model would load in the middle of play)`);
    }
    for (const id of declared) if (ITEM_IDS.size && !ITEM_IDS.has(id)) bad(key, `items names '${id}', which is not in ITEM_DEFS`);
  }
}
/* v28.0 (E4C5, build 90): A DECODED PICTURE STATES ITS ROW ORDER. A texture made from createImageBitmap goes up top row
   first whatever flipY says (WebGL leaves an ImageBitmap as it is: docs/LEARNINGS.md has said so since a plane came out
   upside down), and build 89 drew chapter 5's gold NAGA upside down all the same. So a `new THREE.Texture(` within eight
   lines of a `createImageBitmap(` must say `flipY = false` there: its rows are then the picture's own on every browser,
   and the drawing that uses it says it reads them so (a card or a plane: repeat (1, -1), offset (0, 1)). Chapter 3's cloud
   pictures (e4c3 skyLoad) shipped before this check and are left as they shipped (an old chapter is not changed unasked). */
const ROW_ORDER_KNOWN = new Set(['e4c3:skyLoad']);
function rowOrderFaults(key, src) {
  const out = [], lines = src.split('\n');
  lines.forEach((ln, i) => {
    if (!ln.includes('createImageBitmap(')) return;
    const win = lines.slice(i, i + 8).join('\n');
    if (!/new THREE\.Texture\(/.test(win) || /flipY\s*=\s*false/.test(win)) return;
    let fn = ''; for (let j = i; j >= Math.max(0, i - 12); j--) { const m = lines[j].match(/function\s+(\w+)\s*\(/); if (m) { fn = m[1]; break; } }
    if (!ROW_ORDER_KNOWN.has(key + ':' + fn)) out.push(`line ${i + 1}: a texture made from createImageBitmap does not say flipY = false (an ImageBitmap goes up top row first whatever flipY says: say the row order there and read it so, docs/LEARNINGS.md)`);
  });
  return out;
}
for (const f of files) {
  const key = f.split('/').pop().replace(/\.js$/, '');
  for (const m of rowOrderFaults(key, readFileSync(join(chapDir, f), 'utf8'))) bad(key, m);
}
// 'step' is the one kind with no STING_SAMPLE row: it is routed to the
// four-sample footstep rotation before the table is ever consulted.
const SPECIAL_KINDS = new Set(['step']);
const audioDir = join(DIR, 'assets', 'audio');
const HAVE_SOUND = new Set(readdirSync(audioDir)
  .filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));

/* v23.0: a PREVIEW chapter (S42 — registered, out of the run) is built before its sound is recorded. It may cue a
   sound that does not exist yet ONLY if the sound is planned: a voice line with a planned (`est`) row of its own in
   src/voicelines.js, or a name the chapter lists in `plannedSounds`. Such a cue plays nothing until then (an unknown
   kind is silent — sting()), which is why it is allowed nowhere else: a typo is still a typo, and the day `preview`
   comes off every cue must resolve like any other chapter's, and `plannedSounds` must be gone. */
const plannedVoice = {};
try {
  const vw = {};
  new Function('window', readFileSync(join(DIR, 'src', 'voicelines.js'), 'utf8'))(vw);
  for (const l of (vw.__VOICE__ && vw.__VOICE__.LINES) || []) if (l.est) (plannedVoice[l.ch] = plannedVoice[l.ch] || new Set()).add(l.id);
} catch { /* reported below, where the registry is checked */ }
for (const f of files) {
  const src = readFileSync(join(chapDir, f), 'utf8');
  const ckey = f.split('/').pop().replace(/\.js$/, ''), cch = chapters[ckey];
  if (cch && !cch.preview && Array.isArray(cch.plannedSounds) && cch.plannedSounds.length) {
    bad(f, `declares plannedSounds but is not a preview chapter — a released chapter's every sound must exist`);
  }
  const planned = new Set(cch && cch.preview ? [...(cch.plannedSounds || []), ...(plannedVoice[ckey] || [])] : []);
  let plannedCued = 0;
  const cues = [...src.matchAll(/\bsfx\(\s*[^,)]+,\s*'([a-zA-Z0-9_]+)'/g)].map(m => m[1]);
  const uniq = [...new Set(cues)].sort();
  console.log(`${f}: ${cues.length} cutscene cues, ${uniq.length} distinct — ${uniq.join(' ') || '(none)'}`);
  for (const kind of uniq) {
    if (SPECIAL_KINDS.has(kind)) continue;
    const sample = STING_TO_SAMPLE[kind];
    if (!sample && planned.has(kind)) { plannedCued++; continue; }
    if (!sample) {
      bad(f, `cue '${kind}' is not a kind in STING_SAMPLE — it plays nothing`);
    } else if (!HAVE_SOUND.has(sample)) {
      bad(f, `cue '${kind}' maps to sample '${sample}', which has no assets/audio/${sample}.mp3`);
    }
  }
  if (plannedCued) console.log(`${f}: ${plannedCued} of its cues are PLANNED sounds, not yet recorded (a preview chapter — silent until then)`);
}
/* v32.0 (R79, 16 Dec 2026, Chad: "Why does spirit vision seem broken in this chapter? Its sound effects is missing"):
   A SOUND A DECLARATION NAMES FOR THE ENGINE TO PLAY EXISTS. Episode 5 chapter 4's `vision` named u54vison and u54visoff
   from its first build and neither was ever made: the engine plays a declared sound by its pack name (snd, loopVol), and
   a name with no file plays nothing and says nothing, so the eye opened and shut in silence through a whole release and
   every check passed (the cue check above reads sfx() cues only). Now every sound a chapter's Spirit Vision names (its
   open and close, its bed and music, its heart), and its torch's switch, has its mp3 and its Opus file. */
{
  const opusDir = join(DIR, 'assets', 'audio-opus');
  const HAVE_OPUS = new Set(readdirSync(opusDir).filter(f => f.endsWith('.ogg')).map(f => f.slice(0, -4)));
  for (const f of files) {
    const key = f.split('/').pop().replace(/\.js$/, ''), ch = chapters[key]; if (!ch) continue;
    const named = [];
    const v = ch.vision, sd = v && v.sound;
    if (sd) { for (const k of ['on', 'off']) if (sd[k]) named.push(['vision.sound.' + k, sd[k]]);
      for (const k of ['bed', 'music']) if (Array.isArray(sd[k]) && sd[k][0]) named.push(['vision.sound.' + k, sd[k][0]]); }
    if (v && v.heart && v.heart.sound) named.push(['vision.heart.sound', v.heart.sound]);
    if (ch.torch && typeof ch.torch.click === 'string') named.push(['torch.click', ch.torch.click]);
    /* (v32.0, R99, 16 Dec 2026: "When the player says he is chanting on his own again, i dont hear any whisper chants. Is it
       missing?": episode 5 chapter 4's walk-in chant, a bed of its `ambience`, was never made, and a bed the engine cannot
       find plays nothing and says nothing, as its Spirit Vision's sounds had not. Every bed a chapter's ambience names has
       its files too) */
    for (const b of ((ch.ambience || {}).beds || [])) if (Array.isArray(b) && typeof b[0] === 'string') named.push(['ambience.beds', b[0]]);
    for (const [where, n] of named) {
      if (!HAVE_SOUND.has(n)) bad(key, `${where} names '${n}', which has no assets/audio/${n}.mp3 — the engine plays nothing`);
      else if (!HAVE_OPUS.has(n)) bad(key, `${where} names '${n}', which has no assets/audio-opus/${n}.ogg — silent wherever the Opus packs are taken`);
    }
  }
}
// and every sample the table names must exist too, so a renamed file is
// caught here rather than in whichever scene happens to use it
for (const [kind, sample] of Object.entries(STING_TO_SAMPLE)) {
  if (!HAVE_SOUND.has(sample)) {
    errs.push(`engine: sting kind '${kind}' names sample '${sample}', which has no assets/audio/${sample}.mp3`);
  }
}

/* --- every voice take is written down (v5.14) -----------------------------
   src/voicelines.js is the registry of every spoken line — who, where, the
   words, the measured length. It is not shipped; it is what the VOICE LINES
   tab of Chad's sheet is made from. A take without a row is a line he cannot
   review; a row without a take is a line the game cannot play. A voice take
   is a sound whose name starts with v or t5 and is not a room bed. */
const voiceWin = {};
try {
  new Function('window', readFileSync(join(DIR, 'src', 'voicelines.js'), 'utf8'))(voiceWin);
} catch (e) { errs.push('ERR src/voicelines.js failed to load: ' + e.message); }
const VOICE = voiceWin.__VOICE__;
const VOICE_ABBREV = /\bL\.?P\b\.?/;   // "LP", "L.P." — an honorific's letters (v21.8)
if (VOICE && Array.isArray(VOICE.LINES)) {
  const rows = new Set(VOICE.LINES.map(l => l.id));
  const isVoice = n => /^(v|t5)/.test(n) && !/room$/.test(n);
  for (const n of [...HAVE_SOUND].filter(isVoice).sort()) {
    if (!rows.has(n)) errs.push(`voice: assets/audio/${n}.mp3 has no row in src/voicelines.js`);
  }
  for (const l of VOICE.LINES) {
    const file = l.id === 'voice' ? join(DIR, 'assets', 'voice.mp3') : join(audioDir, `${l.id}.mp3`);
    /* v23.0: a PLANNED line (`est: true`, the plan's estimated length) has no take yet — allowed only while its
       chapter is still `preview` (out of the run), so no planned line can ship unrecorded; once recorded its `est`
       flag goes and the take must be on disk like any other */
    if (l.est) {
      if (!(chapters[l.ch] && chapters[l.ch].preview)) errs.push(`voice: row '${l.id}' is still a planned line (est) in '${l.ch}', which is not a preview chapter — record it or keep the chapter in preview`);
    } else if (!existsSync(file)) errs.push(`voice: row '${l.id}' has no take on disk`);
    if (!VOICE.SPEAKERS?.[l.who]) errs.push(`voice: row '${l.id}' names an unknown speaker '${l.who}'`);
    if (!VOICE.CHAPTERS?.[l.ch]) errs.push(`voice: row '${l.id}' names an unknown chapter '${l.ch}'`);
    if (typeof l.text !== 'string' || !l.text.trim() || l.text.includes('???')) {
      errs.push(`voice: row '${l.id}' has no text written down`);
    }
    /* v21.8 (Chad: "The voicelines should say luang phu tim, and not literally lp ... Always remember this"): a
       master's title is SPOKEN in full, so no take's words may carry it abbreviated — the TTS reads "LP" as letters.
       (On-screen text may keep "LP Tim Khun Paen"; this is the registry of what is SAID.) */
    if (typeof l.text === 'string' && VOICE_ABBREV.test(l.text)) {
      errs.push(`voice: row '${l.id}' says an abbreviated title ("${l.text.match(VOICE_ABBREV)[0]}") — a voice says "Luang Phu", "Luang Phor" in full`);
    }
    if (typeof l.secs !== 'number' || !(l.secs > 0)) errs.push(`voice: row '${l.id}' has no measured length`);
  }
  if (rows.size !== VOICE.LINES.length) errs.push('voice: a sample has two rows in src/voicelines.js');

  /* v5.26: the boy's takes ride their own bus in the engine (VOICE_BOOST),
     and the engine has to know which samples are HIS. It cannot be told by
     a prefix — his files are `v*` but so are the mother's (`v2ma`) and the
     auntie's (`v3aunt1`) — so main.js spells the set out, and this check is
     what keeps that copy honest. A new line for him that never reaches
     JAMES_TAKES would not error at runtime; it would simply play at the old
     volume, which is precisely the kind of silent drift nobody hears until
     the whole chapter is built. */
  const mainSrc = readFileSync(join(DIR, 'src', 'main.js'), 'utf8');
  const setLit = mainSrc.match(/const JAMES_TAKES = new Set\(\[([\s\S]*?)\]\)/);
  if (!setLit) errs.push('voice: main.js has no JAMES_TAKES set');
  else {
    const inEngine = new Set([...setLit[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
    const inRegistry = new Set(VOICE.LINES.filter(l => l.who === 'james').map(l => l.id));
    for (const id of inRegistry) {
      if (!inEngine.has(id)) errs.push(`voice: '${id}' is james in the registry but missing from JAMES_TAKES in main.js`);
    }
    for (const id of inEngine) {
      if (!inRegistry.has(id)) errs.push(`voice: JAMES_TAKES names '${id}', which is not a james row in src/voicelines.js`);
    }
    console.log(`his voice bus: ${inEngine.size} takes, matching the registry`);
  }
  /* v7.1: the same contract for him at eighteen. TEEN_TAKES rides the same
     bus; it is a separate set so that this check can hold each speaker to
     its own set in both directions. */
  const teenLit = mainSrc.match(/const TEEN_TAKES = new Set\(\[([\s\S]*?)\]\)/);
  if (!teenLit) errs.push('voice: main.js has no TEEN_TAKES set');
  else {
    const inEngine = new Set([...teenLit[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
    const inRegistry = new Set(VOICE.LINES.filter(l => l.who === 'jamesTeen').map(l => l.id));
    for (const id of inRegistry) {
      if (!inEngine.has(id)) errs.push(`voice: '${id}' is jamesTeen in the registry but missing from TEEN_TAKES in main.js`);
    }
    for (const id of inEngine) {
      if (!inRegistry.has(id)) errs.push(`voice: TEEN_TAKES names '${id}', which is not a jamesTeen row in src/voicelines.js`);
    }
    console.log(`his teen bus: ${inEngine.size} takes, matching the registry`);
  }
  /* v16.0: and the man, episode 3 on — the same bus, his own set (`jamesAdult`) */
  const adultLit = mainSrc.match(/const ADULT_TAKES = new Set\(\[([\s\S]*?)\]\)/);
  if (!adultLit) errs.push('voice: main.js has no ADULT_TAKES set');
  else {
    const inEngine = new Set([...adultLit[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
    const inRegistry = new Set(VOICE.LINES.filter(l => l.who === 'jamesAdult' && !l.est).map(l => l.id));   // (a planned line joins the bus when it is recorded)
    for (const id of inRegistry) {
      if (!inEngine.has(id)) errs.push(`voice: '${id}' is jamesAdult in the registry but missing from ADULT_TAKES in main.js`);
    }
    for (const id of inEngine) {
      if (!inRegistry.has(id)) errs.push(`voice: ADULT_TAKES names '${id}', which is not a jamesAdult row in src/voicelines.js`);
    }
    console.log(`his adult bus: ${inEngine.size} takes, matching the registry`);
  }
  console.log(`voice lines: ${VOICE.LINES.length} rows, ${Object.keys(VOICE.SPEAKERS || {}).length} speakers`);
} else if (!errs.some(e => e.startsWith('ERR src/voicelines.js'))) {
  errs.push('ERR src/voicelines.js did not register window.__VOICE__');
}

// --- v6.0: the episodes — ids unique inside each, and the sheet has the words
{
  const byEp = {};
  for (const [key, ch] of Object.entries(chapters)) {
    if ((ch.id || 0) >= 90) continue;
    const n = Number.isInteger(ch.episode) ? ch.episode : 1;
    (byEp[n] ||= []).push([key, ch.id]);
  }
  for (const [n, rows] of Object.entries(byEp)) {
    const ids = rows.map(r => r[1]);
    if (new Set(ids).size !== ids.length) errs.push(`episode ${n}: two chapters share an id (${rows.map(r => r.join('=')).join(', ')})`);
    if (ids.some(i => i < 1 || i > 5)) errs.push(`episode ${n}: a chapter id is outside 1..5 (${ids.join(', ')})`);
  }
  console.log('episodes built:', Object.entries(byEp).map(([n, r]) => `${n}: ${r.length} chapter(s)`).join(', '));
  const textWin = { __TEXT__: undefined };
  try { new Function('window', readFileSync(join(DIR, 'src', 'strings.js'), 'utf8'))(textWin); }
  catch (e) { errs.push('ERR src/strings.js failed to load: ' + e.message); }
  const TEXT = textWin.__TEXT__ || {};
  for (let n = 1; n <= 10; n++) for (const f of ['label', 'title']) {
    if (!str(TEXT[`ep${n}.${f}`])) errs.push(`strings: ep${n}.${f} is missing or empty`);
  }
  for (const k of ['chapters.unwritten', 'chapters.episode', 'chapters.chapter', 'chapters.locked']) {
    if (!str(TEXT[k])) errs.push(`strings: ${k} is missing or empty`);
  }
}
/* --- v12.3: NO CUE MAY BE WRITTEN PAST ITS OWN CUTSCENE ------------------
   `playCineFn` computes a cutscene's length as the maximum t1 of its TRACKS
   (`c.dur = c.tracks.reduce((m, tr) => Math.max(m, tr.t1), 1)`), and a sting
   is not a track. So `sfx(27.2, 'n4dawn')` written after a last `step(27.0)`
   is simply never reached — the frame clamps `c.t` to `c.dur` and calls
   `cineEnd()`, and the cue sits there for ever, silent, with no error. All
   four endings of episode 2 chapter 4 had their closing narration written
   0.1-0.2 s late, so the sentence that loads chapter 5 had never once played
   in any of them, through two releases.
   This runs every film and every scene in the game against a recording stub:
   the verbs are the real ones from A(c), and everything else a scene touches
   (stage, kit, THREE, the camera, a rig) is a proxy that survives being
   called, indexed and read as a number. A scene that throws is REPORTED
   rather than skipped quietly, because a scene this cannot run is a scene
   this cannot defend. It is the v9.2 law in its timing form: a mistyped cue
   is silent with no error, and that is not a bug a screenshot can catch.  */
{
  const anyProxy = () => {
    const f = function () { return anyProxy(); };
    return new Proxy(f, {
      get(t, k) {
        if (k === Symbol.toPrimitive) return () => 0;
        if (k === Symbol.iterator) return function* () {};
        if (k === 'then') return undefined;
        if (k === 'length') return 0;
        if (typeof k === 'symbol') return undefined;
        return anyProxy();
      },
      set() { return true; },
      apply() { return anyProxy(); },
      has() { return true; },
    });
  };
  const rawK = k => k, smoothK = k => k * k * (3 - 2 * k);
  let scanned = 0;
  /* v14.16: AND EVERY CUE A CUTSCENE FIRES IS ONE THE ENGINE WARMS. The
     engine decodes a scene's sounds before it can start by READING THE
     SCENE'S OWN SOURCE (cuesOf, CUE_RE) — so a cue fired from a helper the
     scene calls is invisible to it, and a sample-only cue that has not
     decoded plays nothing. This is the v10.2 law (the encik's lines, silent
     on a fresh load), and it was live in episode 1: chapter 5's sitDown()
     fired 'sitdown' from outside scene A's source and was silent after any
     reload. The model below is the engine's, read out of main.js, so the
     check cannot drift from what the engine really warms. */
  const cueReLit = mainJs.match(/const CUE_RE = (\/.*\/g);/);
  const CUE_RE_SRC = cueReLit ? (0, eval)(cueReLit[1]) : null;
  if (!CUE_RE_SRC) errs.push('ERR could not read CUE_RE out of src/main.js');
  const quoted = s => [...String(s).matchAll(/'([a-zA-Z0-9_]+)'/g)].map(m => m[1]);
  const bedLit = mainJs.match(/const INTRO_BED = \[([\s\S]*?)\];/);
  const INTRO_BED = new Set(bedLit ? quoted(bedLit[1]) : []);
  if (!INTRO_BED.size) errs.push('ERR could not read INTRO_BED out of src/main.js');
  const sdAt = mainJs.indexOf('function startDecision()');
  const sdEnd = mainJs.indexOf('for (const sc of (CH.scenes', sdAt);
  const DECISION_WARM = new Set(sdAt > 0 && sdEnd > sdAt ? quoted(mainJs.slice(sdAt, sdEnd)) : []);
  if (!DECISION_WARM.size) errs.push('ERR could not read startDecision\'s warm list out of src/main.js');
  const samplesOf = kinds => {
    const out = new Set();
    for (const k of kinds) {
      if (k === 'step') { ['step1', 'step2', 'step3', 'step4'].forEach(n => out.add(n)); continue; }
      if (STING_TO_SAMPLE[k]) out.add(STING_TO_SAMPLE[k]);
    }
    return out;
  };
  const cuesOfSrc = fn => (CUE_RE_SRC && typeof fn === 'function')
    ? [...Function.prototype.toString.call(fn).matchAll(CUE_RE_SRC)].map(m => m[1]) : [];
  const chapSrcOf = {};
  for (const f of files) chapSrcOf[f.split('/').pop().replace(/\.js$/, '')] = readFileSync(join(chapDir, f), 'utf8');
  let warmChecked = 0;
  /* v35.0 (28 Dec 2026, the hundred-and-twenty-fourth seam, `filmSound`: src/films/hear.mjs) WHAT A FILM'S PICTURES ARE HEARD WITH IS THERE, AND IS HEARD. A loop or a sound with no row or no file plays nothing and says nothing; a word that lands on no picture, or on one that wears another already, is a sound nobody
     hears; one past the film's end never comes; and a name nobody has is a foot that never falls. Read on both screens, by the engine's own function */
  let soundFilms = 0, soundCues = 0; const soundSaid = new Set(), OPUS = new Set(readdirSync(join(DIR, 'assets', 'audio-opus')).filter(f => f.endsWith('.ogg')).map(f => f.slice(0, -4)));
  const soundCheck = (key, ch, label, dur) => { const S = ch.filmSound; if (!S) return; const once = (m) => { if (!soundSaid.has(key + m)) { soundSaid.add(key + m); bad(key, m); } }, has = (n, what) => { if (!HAVE_SOUND.has(n) || !OPUS.has(n)) once(`filmSound: ${what} names '${n}', which has not both its files (assets/audio, assets/audio-opus): nothing is heard`); };
    for (const w in S.beds || {}) has(S.beds[w][0], `its bed '${w}'`); if (S.feet) { for (const k of ['few', 'ten', 'run']) if (S.feet[k]) has(S.feet[k], 'feet.' + k); for (const n of S.feet.own || []) has(n, 'feet.own'); } if (S.steps) for (const n of Object.values(S.steps.sounds || {}).flat()) has(n, 'steps');
    const name = label.startsWith('film ') ? label.slice(5) : label.startsWith('scene ') ? 'end' + label.slice(6) : label, known = ['intro', 'closing', ...Object.keys(ch.films || {}), ...(ch.scenes || []).map((_, i) => 'end' + 'ABCDEFGH'[i])]; for (const n in S.films || {}) if (!known.includes(n)) once(`filmSound: it has no film '${n}'`);
    const say = (S.films || {})[name], D = ch.filmLife && ch.filmLife[name], shots = D && Array.isArray(D.shots) ? D.shots : []; if (!say && !shots.some(q => q.hear !== undefined)) return; soundFilms++; const worn = new Set(), on = (say && say.on) || [], nw = (t) => !Number.isFinite(t);
    for (const q of [...((say && say.under) || []), ...on, ...((say && say.sfx) || [])]) if (nw(q[0]) || q[0] < 0 || q[0] > dur) once(`${label}: a word of its sound stands at ${q[0]} s of ${dur.toFixed(2)}`);
    for (const narrow of [true, false]) { const H = heard(S, name, shots, narrow, dur); for (const m of H.bad) once('filmSound: ' + m); for (const c of H.cues) { soundCues++; if (!STING_TO_SAMPLE[c.kind]) once(`${label}: '${c.kind}' of its pictures is not a kind in STING_SAMPLE: it plays nothing`); else has(STING_TO_SAMPLE[c.kind], label); if (!Number.isFinite(c.at) || c.at > dur) once(`${label}: '${c.kind}' of its pictures is cued at ${c.at} s of ${dur.toFixed(2)}: it never plays`); if (c.vol > 1) once(`${label}: '${c.kind}' is cued at ${c.vol}: never over 1 (v23.1): the file is made louder`); }
      if (shots.length) for (const w of windowsOf(heardOn(shots, on), narrow, dur)) if (w[2].hear !== undefined) worn.add(w[2].hear); }
    if (shots.length) on.forEach(([t, w]) => { if (!worn.has(w)) once(`${label}: what is heard from ${t.toFixed(2)} s on is worn by no picture, on either screen (another word lies on the picture that stands there)`); }); };
  for (const [key, ch] of Object.entries(chapters)) {
    /* what the chapter warms itself: warmSounds('x') / warmSounds(['x', ...]) */
    const csrc = chapSrcOf[key] || '';
    const ownWarm = new Set();
    for (const m of csrc.matchAll(/warmSounds\(\s*(\[[^\]]*\]|'[a-zA-Z0-9_]+')/g)) quoted(m[1]).forEach(n => ownWarm.add(n));
    const sceneWarm = new Set([...DECISION_WARM, ...ownWarm,
      ...samplesOf((ch.scenes || []).flatMap(cuesOfSrc)),
      ...(ch.choices || []).map(c => (ch.sayPrefix || 'v') + c.k)]);
    const introWarm = new Set([...INTRO_BED, ...samplesOf(cuesOfSrc(ch.intro))]);   // a film WAITS for these (whenDecoded); a warmSounds name it does not wait for
    /* v21.0: an IN-PLAY film (kit.film) is warmed when play begins
       (warmPlaySet reads every film's own cues), and by whatever the chapter
       warms itself — never by the decision's list */
    const films = (ch.films && typeof ch.films === 'object') ? Object.entries(ch.films) : [];
    const filmWarm = new Set([...ownWarm, ...samplesOf(films.flatMap(([, f]) => cuesOfSrc(f)))]);
    const list = [];
    if (typeof ch.intro === 'function') list.push(['intro', ch.intro]);
    /* v33.0 (seam 100): a season's CLOSING film, played after the season's last card; the engine decodes its own cues before
       it begins (main.js, the episode card's button), as an opening's are */
    if (typeof ch.closing === 'function') list.push(['closing', ch.closing]);
    const closingWarm = new Set(samplesOf(cuesOfSrc(ch.closing)));
    for (const [fk, fn] of films) {
      if (typeof fn === 'function') list.push([`film ${fk}`, fn]);
      else bad(key, `films.${fk} is not a function`);
    }
    (ch.scenes || []).forEach((fn, i) => { if (typeof fn === 'function') list.push([`scene ${'ABCD'[i] || i}`, fn]); });
    for (const [label, fn] of list) {
      const tracks = [], cues = [];
      const T = (t0, t1) => { tracks.push(Math.max(+t0 || 0, (t1 === undefined ? +t0 : +t1) || 0)); };
      const api = {
        tr: T, step: t0 => T(t0, t0), fade: T, camTo: T, yawTo: T, pitchTo: T,
        bob: T, ghostGlide: T, ghostFacePlayer: T, lens: T,
        sfxFade: T,                                           // v15.3: a cue fading with the picture — a timed track

        event: at => T(at, at), eventWait: at => T(at, at),
        phone: T,                                             // v24.0: S48 — a film's phone, a timed track
        title: T, roll: T,                                    // v33.0: seams 101 and 102 — a film's credits and its titles, timed tracks
        sfx: (at, kind) => cues.push({ at: +at || 0, kind: String(kind) }),
        music: () => {}, duck: () => {},
        rawK, smoothK, mixAngle: (a, b, k) => a + (b - a) * k, faceFrom: () => 0,
        CAM_FOV: 72, handWidth: () => 0.1, getReveal: () => 0,
        ghostOpacity: () => {}, setHandPrayer: () => {},
        handsPose: () => {}, handsFrom: () => ({ k: 1, t: 0 }),   // v18.0: the hands seam in a scene
      };
      for (const k of ['THREE', 'SHRINE', 'stage', 'camera', 'yaw', 'pitch', 'ghost', 'ghostLight',
                       'kit', 'handsRoot', 'armR', 'armL', 'rightHandModel', 'prayerArmL',
                       'PRAYER_R', 'PRAYER_L']) api[k] = anyProxy();
      try { fn(anyProxy(), anyProxy(), api); }
      catch (e) { bad(key, `${label} could not be walked for its cue times — ${e.message}`); continue; }
      scanned++;
      const warm = label === 'intro' ? introWarm : label === 'closing' ? closingWarm : label.startsWith('film ') ? filmWarm : sceneWarm;
      for (const n of samplesOf(cues.map(q => q.kind))) {
        warmChecked++;
        if (!warm.has(n)) bad(key, `${label} fires '${n}' but nothing warms it before it plays — ` +
                                   `the engine reads cues from the ${label === 'intro' || label.startsWith('film ') ? 'film' : 'scene'}'s own source, ` +
                                   `so a cue fired from a helper is silent until something else has decoded it ` +
                                   `(write the sfx literally in the ${label === 'intro' || label.startsWith('film ') ? 'film' : 'scene'}, or ctx.warmSounds it in build())`);
      }
      const dur = Math.max(1, ...tracks);
      for (const q of cues) {
        if (q.at > dur + 1e-9) {
          bad(key, `${label}: sfx('${q.kind}') is cued at ${q.at.toFixed(2)} s but the cutscene is ` +
                   `${dur.toFixed(2)} s long (its last track ends there), so it can never play`);
        }
      }
      soundCheck(key, ch, label, dur);
    }
  }
  console.log(`cue timing: ${scanned} cutscenes walked, every cue inside its own length`);
  console.log(`cue warming: ${warmChecked} fired samples checked against what the engine warms`);
  console.log(`pictures heard: ${soundFilms} films say what their pictures are heard with, ${soundCues / 2} sounds of theirs, every loop, sound and foot a file with its row, every word on a picture`);
}

/* --- v14.16: WHAT A CHAPTER LOADS, IT DECLARES; WHAT A RIG PLAYS, ITS FILE HAS --
   (1) The download ahead (v14.15) fetches the next chapter's `assets` list
   into the HTTP cache while this one is played. A model a chapter loads but
   never lists is simply not fetched ahead, and loads behind the next
   curtain instead — chapter 2's whole bedroom (v5.17), e2c1's bunks (v9.0)
   and e2c2's flagpole ghost (v10.8) had been doing that. So every literal
   model or picture a chapter asks a loader for is in its own list.
   (2) `rig.play('X')` on a take the rig's file does not carry returns false
   with no error, and the man stands in his bind pose: v8.0 ('Idle_9'), v8.1
   ('mixamo.com') and v11.2 ('Idle_6', two releases) all shipped that way,
   and a take was said to be uncheckable because it is not an asset key. It
   is checkable: a GLB's clip names are in its JSON chunk. Every literal
   `idle:` a mkRig call names, and every `v.play('X')` on a variable bound to
   a mkRig, must be a clip in that rig's own file; and every literal take a
   chapter names anywhere must be in SOME model the chapter declares. */
{
  const assetPath = {};
  for (const m of buildPy.matchAll(/'(\w+)':\s*\('([^']+)'/g)) assetPath[m[1]] = m[2];
  const LOADERS = ['assetBytes', 'loadImageTexture', 'loadGLB', 'loadGltf', 'mkCrowd', 'mkRig', 'placeAmmo', 'parseOnce'];
  /* a load that is written but parked on purpose, with the reason */
  const PARKED = { ch1: new Set(['amulet']) };   // SHOW_AMULET = false since v3.x: built, verified, kept out
  const clipsOf = {};
  for (const [k, p] of Object.entries(assetPath)) {
    if (!p.endsWith('.glb') || !existsSync(join(DIR, p))) continue;
    try {
      const b = readFileSync(join(DIR, p));
      if (b.readUInt32LE(0) !== 0x46546C67) continue;
      const j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString('utf8'));
      clipsOf[k] = new Set((j.animations || []).map(a => a.name));
    } catch (e) { bad('build.py', `${p} could not be read for its clips — ${e.message}`); }
  }
  let loadsChecked = 0, takesChecked = 0;
  for (const f of files) {
    const key = f.split('/').pop().replace(/\.js$/, '');
    const ch = chapters[key]; if (!ch) continue;
    const src = readFileSync(join(chapDir, f), 'utf8');
    const decl = new Set(ch.assets || []);
    for (const m of src.matchAll(new RegExp(`\\b(${LOADERS.join('|')})\\(\\s*'(\\w+)'`, 'g'))) {
      const k = m[2];
      if (!assetPath[k] || !/\.(glb|webp|jpe?g|png)$/.test(assetPath[k])) continue;
      loadsChecked++;
      if (!decl.has(k) && !(PARKED[key] && PARKED[key].has(k))) {
        bad(key, `${m[1]}('${k}') loads a model or picture the chapter's assets list does not name — ` +
                 `the download ahead never fetches it, so it loads behind the next curtain instead`);
      }
    }
    const consts = Object.fromEntries([...src.matchAll(/const ([A-Z_][A-Z0-9_]*)\s*=\s*'([^']+)'/g)].map(m => [m[1], m[2]]));
    const rigOf = {};
    for (const m of src.matchAll(/(?:const|let)\s+(\w+)\s*=\s*mkRig\('(\w+)'/g)) rigOf[m[1]] = m[2];
    /* v17.4: a rig may carry a second file of takes (`anims: 'key'`) — since
       v21.0 a list of them (`anims: ['a', 'b']`) */
    const animsOf = {};
    for (const m of src.matchAll(/mkRig\('(\w+)'\s*,\s*\{([^}]*)/g)) {
      const am = m[2].match(/\banims:\s*(?:'(\w+)'|\[([^\]]*)\])/);
      if (am) animsOf[m[1]] = am[1] ? [am[1]] : [...am[2].matchAll(/'(\w+)'/g)].map(x => x[1]);
    }
    const has = (k, take) => (clipsOf[k] && clipsOf[k].has(take)) || (animsOf[k] || []).some(a => clipsOf[a] && clipsOf[a].has(take));
    for (const m of src.matchAll(/mkRig\('(\w+)'\s*,\s*\{([^}]*)\}/g)) {
      const im = m[2].match(/\bidle:\s*(?:'([^']+)'|([A-Z_][A-Z0-9_]*)\b)/);
      if (!im || !clipsOf[m[1]]) continue;
      const take = im[1] || consts[im[2]];
      if (take === undefined) continue;
      takesChecked++;
      if (!has(m[1], take)) bad(key, `mkRig('${m[1]}') idles on '${take}', which ${assetPath[m[1]]} does not carry — he would stand in his bind pose`);
    }
    for (const m of src.matchAll(/\b(\w+)\.play\('([^']+)'/g)) {
      const k = rigOf[m[1]]; if (!k || !clipsOf[k]) continue;
      takesChecked++;
      if (!has(k, m[2])) bad(key, `${m[1]}.play('${m[2]}') — ${assetPath[k]} has no such take`);
    }
    const union = new Set();
    for (const a of decl) for (const c of (clipsOf[a] || [])) union.add(c);
    if (union.size) {
      const names = new Set();
      for (const m of src.matchAll(/\.play\('([^']+)'/g)) names.add(m[1]);
      for (const m of src.matchAll(/\bidle:\s*'([^']+)'/g)) names.add(m[1]);
      for (const n of names) {
        takesChecked++;
        if (!union.has(n)) bad(key, `the take '${n}' is in no model this chapter declares`);
      }
    }
  }
  console.log(`declared loads: ${loadsChecked} literal loads checked; takes: ${takesChecked} checked against the models' own clips`);
}

/* v18.2: EVERY BRIEFING SHOWS ITS GAME (Chad: "The minigame window must have
   animations under the title to illustrate how it is played ... This must
   always be a rule."). Three checks, no browser: every event kind the engine
   defines has a picture in EV_DEMO; every picture EV_DEMO names, and every
   `demo:` a chapter declares, is one shell.html actually draws (a class with
   a `#evDemo.<name>` rule — a typo would open the briefing on an empty box);
   and every chapter event that carries a `brief` falls back to a picture. */
{
  const shell = readFileSync(join(DIR, 'shell.html'), 'utf8');
  const drawn = new Set([...shell.matchAll(/#evDemo\.(\w+)/g)].map(m => m[1]));
  const defBlock = mainJs.slice(mainJs.indexOf('const EV_DEFAULT = {'), mainJs.indexOf('\n};', mainJs.indexOf('const EV_DEFAULT = {')));
  const kinds = [...defBlock.matchAll(/^\s{2}(\w+):\s*\{/gm)].map(m => m[1]);
  const demoBlock = mainJs.slice(mainJs.indexOf('const EV_DEMO = {'), mainJs.indexOf('};', mainJs.indexOf('const EV_DEMO = {')));
  const EV_DEMO = Object.fromEntries([...demoBlock.matchAll(/(\w+):\s*'(\w+)'/g)].map(m => [m[1], m[2]]));
  if (!kinds.length || !Object.keys(EV_DEMO).length) errs.push('ERR could not read EV_DEFAULT / EV_DEMO out of src/main.js');
  for (const k of kinds) {
    if (!EV_DEMO[k]) errs.push(`ERR event kind '${k}' has no briefing picture in EV_DEMO`);
    else if (!drawn.has(EV_DEMO[k])) errs.push(`ERR EV_DEMO.${k} is '${EV_DEMO[k]}', which shell.html does not draw`);
  }
  let briefed = 0;
  for (const f of files) {
    const src = readFileSync(join(chapDir, f), 'utf8');
    for (const m of src.matchAll(/\bdemo:\s*'(\w+)'/g))
      if (!drawn.has(m[1])) errs.push(`ERR ${f}: demo '${m[1]}' is not a picture shell.html draws`);
    for (const m of src.matchAll(/kit\.event\(\{([\s\S]{0,2400}?)\}\)/g)) {
      if (!/\bbrief:/.test(m[1])) continue;
      briefed++;
      const kind = (m[1].match(/kind:\s*'(\w+)'/) || [])[1];
      const demo = (m[1].match(/\bdemo:\s*'(\w+)'/) || [])[1] || EV_DEMO[kind];
      if (!demo) errs.push(`ERR ${f}: a briefed '${kind}' event has no picture`);
    }
  }
  console.log(`briefing pictures: ${kinds.length} kinds, ${briefed} briefed events, drawn: ${[...drawn].join(' ')}`);
}

/* v23.5: PINNED MODELS (Chad, 27 Oct 2026: "Make sure ajahn krukai's model in
   ep3 is unaffected and untouched. It is important that krukai is in the game
   as the master who gave the player his first sakyant."). Episode 4's first
   master wears the ORIGINAL Sak Yant Ajarn (v16.8's, kept in git and masters)
   under a key of his OWN — never by re-pointing `ajarn` or re-baking its file.
   So the key must still name Krukai's file, the file must be the exact bytes
   that shipped at v18.7, and episode 3 chapter 1's private room must still
   seat him. A change here is a change Chad has to ask for. */
{
  const PINNED = [
    { key: 'ajarn', file: 'assets/ajarn.glb', sha1: 'd6d3e53f8e9bff260b1f0e6f3b7723466b5641d1',
      who: 'Ajahn Krukai, the master who gave the player his first Sak Yant (e3c1, v18.7)',
      used: [['e3/e3c1.js', /mkRig\('ajarn'/]] },
  ];
  for (const p of PINNED) {
    const row = buildPy.match(new RegExp(`^\\s*'${p.key}':\\s*\\('([^']+)'`, 'm'));
    if (!row) { errs.push(`ERR pinned '${p.key}' (${p.who}) has no row in build.py`); continue; }
    if (row[1] !== p.file) errs.push(`ERR pinned '${p.key}' (${p.who}) now points at ${row[1]}, not ${p.file}`);
    const path = join(DIR, p.file);
    if (!existsSync(path)) { errs.push(`ERR pinned '${p.key}': ${p.file} is missing`); continue; }
    const got = createHash('sha1').update(readFileSync(path)).digest('hex');
    if (got !== p.sha1) errs.push(`ERR pinned '${p.key}' (${p.who}): ${p.file} changed (sha1 ${got.slice(0, 12)}, pinned ${p.sha1.slice(0, 12)}) — give a new model its own key`);
    for (const [f, re] of p.used)
      if (!re.test(readFileSync(join(chapDir, f), 'utf8'))) errs.push(`ERR pinned '${p.key}' (${p.who}) is no longer used by ${f}`);
  }
  console.log(`pinned models: ${PINNED.map(p => p.key).join(', ')} checked`);
}

/* v34.0: A SEATED BODY'S LIFT THAT STANDS AT ITS OWN LIMIT IS A FALSE READING (Chad's R235, 24 Dec 2026: "Look at how strange zavier's body pose is in the taxi"). The numbers that keep a seated person's hands on their legs (a chapter's
   SLIFTN) are read off the posed skin; on him the hem of his cardigan on his lap was read as his leg, and both his elbows were raised by the most the rule allows, 16 cm, which stood live for a day as two wide hoops and was told by nobody.
   So a number at the limit (or an elbow raised more than 6 cm: no seated arm needs it) fails here: such a body gets places of its own for its hands (P.sliftTo) */
for (const [dir, f] of [['e5', 'e5c5.js'], ['e5', 'e5c3.js']].filter(([d, f]) => existsSync(join(chapDir, d, f)))) {
  const t = readFileSync(join(chapDir, dir, f), 'utf8'), at = t.indexOf('const SLIFTN = {'); if (at < 0) continue;
  const max = +((/const SLIFT = \{[^}]*?max: ([0-9.]+)/.exec(t) || [])[1] || 0.16), body = t.slice(at, t.indexOf('};', at));
  for (const m of body.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '').matchAll(/([01]): \[([-0-9., ]+)\]/g)) { const q = m[2].split(',').map(Number);
    if (q.some(v => v >= max - 0.002)) errs.push(`ERR seat: ${f}: a seated lift stands at its limit (${m[2]}): cloth read as a leg; give that body places of its own (P.sliftTo)`);
    else if (q[1] > 0.06 || q[3] > 0.06) errs.push(`ERR seat: ${f}: a seated elbow is raised ${(100 * Math.max(q[1], q[3])).toFixed(0)} cm (${m[2]}): look at it, or give that body places of its own (P.sliftTo)`); }
}

/* v33.0: A FACE HAS PASSED THE FACE CHECK (R166, Chad, 23 Dec 2026: "Will these learnings apply automatically to future
   models and chapters? So that i dont have to go through the same shit everytime we do a new chapter?"). A person's file that
   carries a face (a shape named blink) stands in tools/face/pass.json by its very bytes, written there by tools/face/facecheck
   and nothing else; a face made or touched by hand, or never checked, fails here. And a chapter that moves a face holds the
   shared code's numbers (the blink, the eyes at rest, the point of light: tools/face/facecode.py). docs/FACE-STANDARD.md. */
{
  const OLD = {   // a face made before the standard and left, by its file's name, with the reason (empty since the night clerk was made to it, 23 Dec 2026: a fault Chad has named is never excused)
  };
  const face = join(DIR, 'tools/face'), pass = existsSync(join(face, 'pass.json')) ? JSON.parse(readFileSync(join(face, 'pass.json'), 'utf8')) : {};
  const seen = [];
  for (const f of readdirSync(join(DIR, 'assets')).filter(f => f.endsWith('.glb'))) {
    const fd = openSync(join(DIR, 'assets', f), 'r'), h = Buffer.alloc(20); readSync(fd, h, 0, 20, 0);
    const j = Buffer.alloc(h.readUInt32LE(12)); readSync(fd, j, 0, j.length, 20); closeSync(fd);
    if (!j.includes('"blink"')) continue;
    seen.push(f);
    if (OLD[f]) continue;
    const sha = createHash('sha256').update(readFileSync(join(DIR, 'assets', f))).digest('hex');
    if (!pass[sha]) errs.push(`ERR face: assets/${f} carries a face that has not passed the check: sh tools/face/facecheck assets/${f}`);
    /* (24 Dec 2026) and it is the whole head. The first recipe (faces.sh, clerk.sh, newface.sh) makes eleven movements, and such a file passes every limit of the check: over a shipped head it takes the acting, the teeth and the tongue out, and src/faces lays it the old way without a word */
    if (!j.includes('"browWorryLeft"')) errs.push(`ERR face: assets/${f} carries the first eleven movements only, not the seventy-three the engine plays: masters/v34.0/faces/rig/heads.sh (the finale's three) or newhead.sh (anyone new)`);
  }
  for (const f of Object.keys(OLD)) if (!seen.includes(f)) errs.push(`ERR face: '${f}' is excused in chaptertest and carries no face any more`);
  for (const f of readdirSync(chapDir, { recursive: true }).filter(f => f.endsWith('.js') && /\blookX\b/.test(readFileSync(join(chapDir, f), 'utf8')))) {
    const r = spawnSync('python3', ['-I', join(face, 'facecode.py'), join(chapDir, f), join(face, 'standard.json')], { encoding: 'utf8' });
    if (r.status !== 0) for (const l of (r.stdout || r.stderr || 'did not run').split('\n').filter(l => /BAD|Error|did not/.test(l))) errs.push(`ERR face code, ${f}: ${l.trim()}`);
  }
  console.log(`faces checked: ${seen.join(', ') || 'none'}`);
}

/* v34.0: EVERY LINE OF A PERSON WITH A FACE HAS ITS FACE (R170). A chapter whose people move by the expression engine
   (src/faces) keeps what each line does to a face in one file, assets/faces-<chapter>.json, made from the acting notes and
   the recordings (masters/v34.0/faces/engine/pack.mjs). A line said again, added or taken out without the file made again
   would speak with the lips of an older take, or with none, and nothing would say so: so every key of it is a line of the
   registry, as long as its take; every spoken line of the chapter by someone whose face it moves is in it; and it holds
   the feelings its moods ask for. */
for (const f of readdirSync(join(DIR, 'assets')).filter(f => /^faces-\w+\.json$/.test(f))) {
  const key = f.slice(6, -5), J = JSON.parse(readFileSync(join(DIR, 'assets', f), 'utf8')), src = readFileSync(join(chapDir, files.find(q => q.split('/').pop() === key + '.js') || ''), 'utf8');
  const reg = new Map([...readFileSync(join(DIR, 'src/voicelines.js'), 'utf8').matchAll(/\{[^{}]*\bid:\s*"([^"]+)"[^{}]*\}/g)].map(m => [m[1], +((m[0].match(/\bsecs:\s*([\d.]+)/) || [])[1] || 0)]));
  let lips = 0; for (const [k, q] of Object.entries(J.lines)) {
    if (!reg.has(k) && /^u\d\d/.test(k) && src.includes("'" + k + "'")) { if (q.t) lips++; continue; }      // (a sound of the chapter's own that is no line and comes out of a mouth all the same: a murmur with no words, u53chant)
    if (!reg.has(k)) { errs.push(`ERR ${f}: '${k}' is no line of the registry`); continue; }
    if (q.t) { lips++; const s = q.s && q.s.secs; if (s && reg.get(k) && Math.abs(s - reg.get(k)) > 0.35) errs.push(`ERR ${f}: '${k}' has a face ${s} s long for a take of ${reg.get(k)} s: make the file again (masters/v34.0/faces/engine/pack.mjs)`); } }
  /* (`unseen`, in the chapter's own page of faces, masters/v34.0/faces/chapters/<key>.json: the lines of somebody whose face moves that nobody ever sees them say: a thought, or his own lines in play, where the player is behind his eyes) */
  const pg = join(DIR, 'masters/v34.0/faces/chapters', key + '.json'), un = existsSync(pg) && JSON.parse(readFileSync(pg, 'utf8')).unseen, unseen = un ? new RegExp(un) : null;
  const who = [...new Set(Object.keys(J.lines).map(k => k.slice(0, 4)))], said = [...reg.keys()].filter(k => who.includes(k.slice(0, 4)) && new RegExp(`\\b${k}\\b`).test(src) && !J.lines[k] && !(unseen && unseen.test(k)));
  if (said.length) errs.push(`ERR ${f}: no face for ${said.length} line(s) the chapter says: ${said.join(', ')}`);
  for (const m of src.matchAll(/\[\s*'([a-z ]+)',\s*0?\.\d+\s*\]/g)) if (/MOOD/.test(src.slice(Math.max(0, m.index - 1800), m.index)) && !(J.feel || {})[m[1]]) errs.push(`ERR ${f}: a scene's mood '${m[1]}' is no feeling it holds`);
  console.log(`faces: ${f}: ${Object.keys(J.lines).length} lines, ${lips} with lips, ${Object.keys(J.feel || {}).length} feelings`);
}

/* v24.0: FRESH (Chad, 27 Oct 2026: "I don't want to see a reuse of old assets and environments as it makes things
   look very repetitive. I want a new episode to feel fresh and different, so players feel real progression"). A
   chapter of episode 4 or later may not load a model or an image a chapter of an EARLIER episode loads, nor cue a
   sound one cues, unless it declares it in `reuse` with its reason — and every declared reuse is printed on every
   run, so a placeholder still standing in for one of Chad's models is a reminder that cannot be missed
   (docs/E4-MODELS.md). A declaration nothing uses is an error too, so the list stays true. */
{
  const FRESH_FROM = 4;
  const srcOf = {};
  for (const f of files) srcOf[f.split('/').pop().replace(/\.js$/, '')] = readFileSync(join(chapDir, f), 'utf8');
  const soundsOf = (k, ch) => {
    const src = srcOf[k] || '', out = new Set();
    for (const m of src.matchAll(/\bsfx(?:Fade)?\(\s*[^,)]+,\s*(?:[^,)]+,\s*)?'([a-zA-Z0-9_]+)'/g)) out.add(m[1]);
    for (const m of src.matchAll(/\b(?:worldSfx|sayLine|queueLine)\(\s*'([a-zA-Z0-9_]+)'/g)) out.add(m[1]);
    for (const b of ((ch.ambience || {}).beds || [])) if (Array.isArray(b) && typeof b[0] === 'string') out.add(b[0]);
    return out;
  };
  const oldAssets = new Map(), oldSounds = new Map();
  for (const [k, ch] of Object.entries(chapters)) {
    if ((ch.episode || 1) >= FRESH_FROM) continue;
    for (const a of ch.assets || []) { if (!oldAssets.has(a)) oldAssets.set(a, new Set()); oldAssets.get(a).add(k); }
    for (const s of soundsOf(k, ch)) { if (!oldSounds.has(s)) oldSounds.set(s, new Set()); oldSounds.get(s).add(k); }
  }
  let checked = 0;
  for (const [k, ch] of Object.entries(chapters)) {
    if ((ch.episode || 1) < FRESH_FROM) continue;
    checked++;
    const reuse = ch.reuse || {}, used = new Set();
    for (const a of ch.assets || []) if (oldAssets.has(a)) {
      used.add(a);
      if (!reuse[a]) errs.push(`ERR ${k}: FRESH — model/image '${a}' is ${[...oldAssets.get(a)].join(', ')}'s; declare it in \`reuse\` with its reason, or make the chapter its own`);
    }
    for (const sn of soundsOf(k, ch)) if (oldSounds.has(sn)) {
      used.add(sn);
      if (!reuse[sn]) errs.push(`ERR ${k}: FRESH — sound '${sn}' is ${[...oldSounds.get(sn)].join(', ')}'s; declare it in \`reuse\` with its reason, or give the chapter its own`);
    }
    for (const r of Object.keys(reuse)) if (!used.has(r)) errs.push(`ERR ${k}: declares reuse of '${r}', which it no longer takes from an earlier episode — remove it from \`reuse\``);
    const list = Object.entries(reuse);
    /* and a chapter's OWN cut of a placeholder (a lighter file made from an earlier character for a crowd) is declared in
       `placeholders`, so it is a reminder too — and must be one the chapter loads */
    const ph = Object.entries(ch.placeholders || {});
    for (const [a] of ph) if (!(ch.assets || []).includes(a)) errs.push(`ERR ${k}: declares placeholder '${a}', which it does not load — remove it from \`placeholders\``);
    console.log(`fresh: ${k} takes nothing from episodes 1–${FRESH_FROM - 1} but ${list.length} declared:` +
                (list.length ? '\n' + list.map(([a, why]) => `  REMINDER — ${a}: ${why}`).join('\n') : ' (none)') +
                (ph.length ? '\n' + ph.map(([a, why]) => `  REMINDER — ${a} (its own cut): ${why}`).join('\n') : ''));
  }
  if (!checked) console.log('fresh: no chapter of episode 4 or later yet');
}

/* v24.0: a PREVIEW chapter's placeholder captions (tools/previewcaps.mjs) must be the registry's words as they stand */
for (const [k, ch] of Object.entries(chapters)) {
  if (!ch.preview) continue;
  const f = files.find(x => x.split('/').pop() === k + '.js');
  if (!f || !readFileSync(join(chapDir, f), 'utf8').includes('PREVIEW CAPTIONS BEGIN')) continue;
  const r = spawnSync(process.execPath, [join(DIR, 'tools', 'previewcaps.mjs'), k, '--check'], { encoding: 'utf8' });
  if (r.status !== 0) errs.push(`ERR ${(r.stderr || r.stdout || '').trim()}`);
  else console.log((r.stdout || '').trim());
}

/* v26.0: EVERY CHAPTER IN THE RUN FROM EPISODE 2 ON IS IN walktest's LIST. walktest names the chapters it walks by
   hand (the first of them need Start pressed and a film skipped their own way), so a new chapter is walked only if
   somebody adds it: episode 4 chapter 3 shipped without ever being walked, and `walk` was green four times over a list
   that stopped at chapter 2. A chapter that is in the run and not in that list fails here, where no browser is needed */
{ const m = readFileSync(join(DIR, 'walktest.mjs'), 'utf8').match(/const KEYS = \[([^\]]*)\]/);
  if (!m) errs.push('walktest.mjs: its list of chapters (const KEYS = [...]) was not found');
  else { const walked = new Set(m[1].match(/'[a-z0-9]+'/g).map(x => x.slice(1, -1)));
    for (const [k, ch] of Object.entries(chapters)) if ((ch.episode || 1) >= 2 && !ch.preview && (ch.id || 0) < 90 && !walked.has(k)) errs.push(`${k}: is in the run and is not in walktest.mjs's list of chapters to walk`);
    console.log(`walktest's list: ${walked.size} chapters, every chapter of episode 2 on that is in the run among them: ${!errs.some(e => /walktest/.test(e))}`); } }

/* v29.0 (2 Dec 2026): NO CODE SWALLOWED BY A COMMENT (the v19.5 law, broken by 21285dc in episode 5 chapter 1: a targeted edit
   put a call and its `//` comment in front of `if (kit.pose) kit.pose('standing', ...)`, which became part of the comment
   and never ran again). A line that has code before its `//` and a comment that itself ends as a statement does
   (`);`) and holds a call (`name(` or `a.b(`) fails, in every chapter and the engine. Proved by breaking it: the
   swallowed line put back on a copy fails with its file and line. A second was found the same day by widening the test
   from `if (`/`kit.`/`WORLD.`/`const`/`let` to any call: the barrier's `owned.push(f2SparkGeo)`, put back too.
   OLD: one in a finished chapter, left at his word that an old chapter's finding is listed, never started (v26.12): e3c1's
   stair cheek, its `sh.closePath()` (an extruded shape closes its own outline, so nothing drawn differs); docs/OPEN-ITEMS.md */
{ const swallowed = /[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*\(/;
  const OLD = [['src/chapters/e3/e3c1.js', "where the model's own cheek walls were cut sh.closePath();"]];
  let lines = 0;
  for (const f of [...files.map(x => join(chapDir, x)), join(DIR, 'src', 'main.js')]) {
    const rel = f.slice(DIR.length).replace(/^\//, '');
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      const c = line.indexOf('//'); if (c < 0) return;
      if (/https?:$/.test(line.slice(0, c))) return;
      const code = line.slice(0, c).trim(), com = line.slice(c + 2);
      lines++;
      if (!(code && /\)\s*;\s*$/.test(com) && swallowed.test(com))) return;
      if (OLD.some(([of, txt]) => of === rel && line.includes(txt))) { console.log(`  REMINDER — ${rel}:${i + 1}: an old chapter's swallowed call, listed for Chad and left (v26.12)`); return; }
      errs.push(`${rel}:${i + 1}: code swallowed by a comment (v19.5): ${line.trim().slice(0, 160)}`);
    });
  }
  console.log(`no code swallowed by a comment: ${!errs.some(e => /swallowed by a comment/.test(e))} (${lines} lines with a comment read)`); }

/* v30.0 (docs/HUD-LAYOUT-PLAN.md §6.1 row 48): ONE SET OF ROUND BUTTONS NO CHAPTER HAS, KEPT THAT WAY UNTIL IT IS MENDED. With a
   torch, two buttons of the chapter's own and the eye, the eye is the sixth round button, and with a weapon out its word
   (under it while it asks) runs under the weapon's row or column (236 to 304 px2 on four pages of the HUD's sweep). No
   chapter has that set: the one with a weapon and the eye has no button of its own. A chapter that would have it fails
   here, so the day one is written the flow is mended first (the word given its own place) instead of the fault going live */
{ let sets = 0;
  for (const f of files) {
    const src = readFileSync(join(chapDir, f), 'utf8');
    const weapon = /\bweapon:\s*\{/.test(src), vision = /\bvision:\s*\{/.test(src), torch = /\btorch:\s*\{/.test(src);
    const btns = new Set([...src.matchAll(/kit\.button\(\s*'([^']+)'/g)].map((m) => m[1]));
    if (f === 'chtest.js') continue;
    if (weapon && vision) sets++;
    if (weapon && vision && torch && btns.size >= 2) errs.push(`${f}: a weapon, the eye, a torch and ${btns.size} buttons of its own: the eye's word would run under the weapon's buttons (HUD plan row 48): mend the flow first`);
  }
  console.log(`no chapter has the six round buttons and a weapon (row 48): ${!errs.some(e => /row 48/.test(e))} (${sets} with a weapon and the eye)`); }

/* v34.0 (24 Dec 2026, the wait before the finale's opening): THE TABLE OF SEAMS IS THE VERY FILES' THAT SHIP, of every chapter that has one. The finale does not search its people's skins for the twins of a seam at every loading: what the search found is written once a file (its parts/a_twins.js, tools/twins.mjs).
   A body made again without the table is searched as it always was, right and slow, and nothing says so: Cheryl's two files and Zavier's new bag were, from build 199 on, a second and more of every phone's loading. The assembling makes a row again by itself; this says when a file was changed and
   nothing was put together after it: every body with bones that a chapter loads has its row, every row is whole, and each was made from the file that ships */
for (const H of Object.values(homes())) { const P = join(DIR, H.parts || H.dir, 'a_twins.js'), again = `python3 -I tools/assemble.py --chapter ${H.key} makes it by itself: commit the part and the chapter with the body`;
  if (existsSync(P)) {
    const TW = 'TWINS' + tag(H.key), t = readFileSync(P, 'utf8'), T = new Function(t.slice(t.indexOf(`const ${TW} = {`)) + `\nreturn ${TW};`)(), of = Object.fromEntries(((/THE FILES IT WAS MADE FROM[^:\n]*: ([^\n]*?) \*\//.exec(t) || [])[1] || '').split(', ').map(x => x.split(' ')));
    const file = (k) => join(DIR, 'assets', k + '.glb'), bones = (f) => { const b = readFileSync(f); return b.toString('utf8', 20, 20 + b.readUInt32LE(12)).includes('"skins":['); }, was = errs.length; let n = 0;
    for (const k of new Set(chapters[H.key].assets)) if (existsSync(file(k)) && bones(file(k)) && !T[k]) errs.push(`twins: assets/${k}.glb has bones and no row in ${H.key}'s table of seams, so every phone searches it at every loading: ${again}`);
    for (const k in T) { n++; if (!Object.values(T[k]).every(r => Number.isInteger(r[0]) && Array.isArray(r[1]) && r[1].length === 6 && r[1].every(Number.isFinite) && r.length % 2 === 0 && r.slice(2).every(x => Number.isInteger(x) && x >= 0))) errs.push(`twins: ${k}'s row in ${H.key}'s a_twins.js is not a row (a print, its box of six, then points two by two): node tools/twins.mjs ${H.key} --write --all, then ${again}`);
      if (existsSync(file(k)) && createHash('sha1').update(readFileSync(file(k))).digest('hex').slice(0, 12) !== of[k]) errs.push(`twins: assets/${k}.glb was made again after ${H.key}'s table of seams, so every phone searches it at every loading: ${again}`); }
    console.log(`${H.key}'s table of seams is its bodies' own: ${errs.length === was} (${n} bodies)`);
  } }

/* v35.0 (25 Dec 2026): A TRACED SHADE IS THE SHADE OF THE BODIES THAT SHIP. Each body's own soft shade is traced once, in the way it stands (sh tools/light/shade.sh); build 228 let the arms down, and until 231 Zavier's sleeves wore the shade of arms he no longer had, near black, with nothing saying so. The shade's file names every file it was
   traced over by its sha1: one made again since is red here until the shade is made again */
for (const H of Object.values(homes())) { const L = join(DIR, H.dir, 'light', 'light.json'), S = existsSync(L) && JSON.parse(readFileSync(L, 'utf8')).shade; if (!S) continue; const f = join(DIR, 'assets', S.file + '.glb'), again = `sh tools/light/shade.sh ${H.key} <a scratch folder>, then commit assets/${S.file}.glb with the bodies`, was = errs.length;
  if (!existsSync(f)) { errs.push(`shade: assets/${S.file}.glb is not there: ${again}`); continue; } const b = readFileSync(f), over = ((J) => (J.extras && J.extras.over) || (J.asset.extras && J.asset.extras.over) || {})(JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12)))), names = [...new Set(S.bodies.flatMap(r => [r[0], r[1]]))];
  for (const k of names) { const g = join(DIR, 'assets', k + '.glb'), now = existsSync(g) ? createHash('sha1').update(readFileSync(g)).digest('hex').slice(0, 12) : 'not there'; if (over[k] !== now) errs.push(`shade: assets/${k}.glb (${now}) is not the file ${H.key}'s soft shade was traced over (${over[k] || 'none named'}): the arms it had throw their shade on it still: ${again}`); }
  console.log(`${H.key}'s soft shade is its bodies' own: ${errs.length === was} (${names.length} files)`); }

/* v35.0 (25 Dec 2026): THE BODIES' EASING THE OLDER CHAPTERS SHARE IS THE FINALE'S OWN. src/people/lifted.mjs is taken out of episode 5 chapter 5 by tools/people/lift.mjs, never written by hand; the finale's easing was mended (a change of take that moved both her hands four centimetres in one frame) and the copy went on without it, with nothing
   saying so. The tool's own check is run here */
if (existsSync(join(DIR, 'src', 'people', 'lifted.mjs'))) { const r = spawnSync(process.execPath, [join(DIR, 'tools', 'people', 'lift.mjs'), '--check'], { encoding: 'utf8' }); if (r.status !== 0) errs.push('people: src/people/lifted.mjs is not what the finale would give today: ' + String(r.stderr || r.stdout || r.error).trim().split('\n').pop()); console.log('the shared bodies are eased as the finale eases them:', r.status === 0); }

/* v35.0 (28 Dec 2026, R291): A FILM SHOT AGAIN (`filmLife.<film>.shots`): every shot has its second and one kind; its first begins with the film; and where its lens is to be looked for, the place has been found beforehand (tools/films/keep.mjs): a search on the picture a cut falls on is two or three pictures late on a phone */
for (const [key, ch] of Object.entries(chapters)) { const L = ch.filmLife; if (!L || typeof L !== 'object') continue; let n = 0; const KIND = ['eyes', 'into', 'face', 'over', 'two', 'thing', 'wide', 'with'];
  for (const [film, D] of Object.entries(L)) { if (film === 'found' || !D || !Array.isArray(D.shots)) continue; let was = -1; for (const C of D.shots) { n++; const ks = KIND.filter(k => C && C[k] != null && !(k === 'with' && (C.over != null || C.near != null)));      /* (`with` beside `over`: who else belongs in it) */ if (!C || !Number.isFinite(C.t)) { errs.push(`${key}: filmLife.${film}: a shot with no second to begin at (t: ${C && C.t})`); continue; } if (ks.length !== 1) errs.push(`${key}: filmLife.${film}: the shot at ${C.t.toFixed(2)} s is ${ks.length ? ks.join(' and ') : 'of no kind'}`); if (C.t < was) errs.push(`${key}: filmLife.${film}: the shot at ${C.t.toFixed(2)} s stands after one that begins later`); was = C.t; }
    if (D.shots.length && Number.isFinite(D.shots[0].t) && D.shots[0].t > 0.01) errs.push(`${key}: filmLife.${film}: its first shot begins at ${D.shots[0].t.toFixed(2)} s: say what the film opens on (eyes: true)`);
    if (film === 'intro' && D.shots.length && !/rollShots\(\s*['"]intro['"]/.test(readFileSync(join(DIR, 'src', 'chapters', /^e\d/.test(key) ? key.slice(0, 2) : '', key + '.js'), 'utf8'))) errs.push(`${key}: its opening is shot again and nothing draws its shots under the curtain, so a phone may stop at a cut: its stage's preroll, yield* ctx.rollShots('intro', <the film>, <its end>)`);
    for (const pg of ['phone', 'desk']) { const F = ((L.found || {})[film] || {})[pg] || {}, miss = D.shots.filter(C => C && Number.isFinite(C.t) && ['face', 'over', 'two', 'thing'].some(k => C[k] != null) && !C.eye && (!C.only || C.only === (pg === 'phone' ? 'phone' : 'desktop')) && !F[C.t.toFixed(2)]); if (miss.length) errs.push(`${key}: filmLife.${film}: ${miss.length} shots whose place on a ${pg === 'phone' ? 'phone' : 'desktop'} was not found beforehand (${miss.slice(0, 4).map(C => C.t.toFixed(2)).join(', ')} s): node tools/films/keep.mjs ${key} --write <its parts>/z_found.js`); } }
  if (n) console.log(`${key}: ${n} shots in its films' own lists`); }

/* v35.0 (28 Dec 2026, Chad's R258; the 120th seam, docs/SEAMS.md `captions`): WHOEVER PLAYS WITH THE SOUND OFF LOSES NO LINE. A chapter says how its lines are written on the screen ('films'; 'play' where its films write their own), or writes them itself (showLine). Where it says so, its line queue says each line as it begins (kit.said), and muted a line begins all the same; and every line
   has its words, broken on its own take's pauses, or its reason (tools/said.mjs stops where one has neither). That they stand while they are heard, in every film, is tools/hud/saidtest.mjs's */
{ const was = errs.length; let n = 0; for (const k of Object.keys(chapters).filter(k => k !== 'chtest')) { const ch = chapters[k], src = readFileSync(join(DIR, 'src', 'chapters', /^e\d/.test(k) ? k.slice(0, 2) : '', k + '.js'), 'utf8'), q = src.indexOf('function sayLine(');
    if (!ch.captions) { if (!/\n\s*function showLine\(/.test(src)) errs.push(`${k}: nothing says how its lines are written on the screen: captions: 'films' beside its sayPrefix (docs/SEAMS.md)`); continue; }
    n++; if (!['films', 'play'].includes(ch.captions)) errs.push(`${k}: captions: '${ch.captions}' is neither 'films' nor 'play'`);
    if (q >= 0) { const body = src.slice(q, src.indexOf('\n    }', q)); if (!/kit\.said\(name\)/.test(body)) errs.push(`${k}: its line queue never says a line to the screen (kit.said as it begins)`); if (!/soundOff && soundOff\(\)/.test(body)) errs.push(`${k}: a line of play is dropped when the game is muted (sayLine starts it all the same: a line is a beat, heard or not)`); } }
  const r = spawnSync(process.execPath, [join(DIR, 'tools', 'said.mjs'), '--packs'], { encoding: 'utf8', maxBuffer: 1 << 28 }); if (r.status !== 0) errs.push('said: ' + (r.stderr || '').trim().slice(0, 400)); console.log(`every line has its words on the screen, or its reason: ${errs.length === was} (${n} chapters that ask the engine for it)`); }

console.log('errors:', errs.length ? errs : 'none');
if (errs.length) process.exit(1);
