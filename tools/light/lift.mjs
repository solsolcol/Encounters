/* tools/light/lift.mjs · THE LIGHT ON THE FINALE'S PEOPLE, LIFTED FOR EVERY OTHER CHAPTER (25 Dec 2026, R238 to R242; docs/V35.0-ALL-CHAPTERS-PLAN.md section 6: the finale is not rewritten to call a library, the library is made from it by a script). What a lamp does to a face, to black hair and to cloth in the dark, and which lamps of a
   place are the ones on somebody as the lens sees them, was worked out in episode 5 chapter 5 against Until Dawn's own measures (docs/research/V34.0-LIGHT-MEASURED.md) and judged there room by room. This takes the very words out of that chapter as it is built (src/chapters/e5/e5c5.js), by their names, puts in what a stranger's place and
   body must say for themselves where the finale's hotel and its three people were named, and writes src/light/lifted.mjs. RUN IT AGAIN ON THE FINALE'S LAST BUILD: a name that is no longer there, or a line that no longer reads as it did, stops it and is told.
     node tools/light/lift.mjs            writes src/light/lifted.mjs                     node tools/light/lift.mjs --check      says whether it is what the finale would give today, and writes nothing (exit 1 if not) */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import * as acorn from 'acorn';
const ROOT = process.env.ENC_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), FROM = process.env.LIFT_FROM || path.join(ROOT, 'src/chapters/e5/e5c5.js'), OUT = process.env.LIFT_OUT || path.join(ROOT, 'src/light/lifted.mjs'), src = fs.readFileSync(FROM, 'utf8');
/* the names, in the order they are written */
const TAKE = ['RLP', 'PL', 'PLM', 'PLMX', 'PLN', 'PLSHD1', 'PLWHITE', 'PLNECK', 'PLJAW', 'plV3', 'plU', 'PLGLSL', 'PLEYE', 'PLLID', 'PLNOSE', 'PLONE', 'PLEDGE', 'PLDIR', 'PLBEGIN', 'PLHAIRF', 'PLHAIR', 'PLWET', 'PLBLACK', 'PLBACK', 'plHook',
  'plSS', '_plh', '_flC', '_plF', 'plPl', 'plGo', 'plFill', '_pls', 'plAz', 'plSee', 'PLFLOOR', 'PLFJ', '_plj', 'plFloor'];
/* what was said of the hotel and of the three of them by name, asked of anybody and any place: [name, what stands there, what is put, how many times (1)]. Each must be there exactly so often */
const PUT = [
  ['PL', ', place: { lobby: 1.3, front: 0.42, r1203: 0.55 }, cab: [0.19, 0.68, 6.5]', ''],
  ['PLN', "in: { c9: 1, c12: 1, r914: 1, r916: 1, r1203: 1, lobby: 1, lift9: 1 }, door: [0.7, 1.5], ", ''],
  ['PLN', 'at: { r914: 0.86, r916: 0.86, r1203: 1.05, lobby: 0.95, lift9: 0.85 }, who: { p55cheryl: 0.85, p55zav: 1.2 }, ', ''],
  ['PLN', 'rimOf: { p55zav: 0.4 }, ', ''],
  ['plHook', 'function plHook(sh, U, hair, wet)', 'function plHook(sh, U, hair, wet, nose)'],
  ['plHook', "(wet ? PLNOSE : ", "(wet || nose ? PLNOSE : "],
  /* the nose's own shade stays on the face, the jaw's on the neck: with a head bowed the first fell on a chest as a round spot, and the second took the orange leaves printed on a shirt for skin (episode 5 chapter 4's Ryan and Jason) */
  /* the edge from a lamp behind somebody lies on what faces the lens, never on the inside of a sleeve or a back seen through an armpit (bodies whose shade was never traced: white flakes at Auntie Lily's arm, 28 Dec 2026) */
  /* THE EDGE ON THE SKIN OF A BODY NOBODY TRACED (28 Dec 2026, readers of the opening: "a jagged white line along her jaw", "a glowing white band on her wrist"): under half of it, and none along the jaw's own line, where the skin folds from the face to the neck and its few corners made the light a torn strip */
  ['PLGLSL', 'plNw = 0.0, plNk = 1.0;', 'plNw = 0.0, plNk = 1.0, plJb = 0.0;'],
  /* (how far round a face its light goes is the place's to say) */
  ['PLONE', 'vec3(0.23, 0.19, 0.17)', 'uPlRk.yzw'],
  /* (and how much of an edge a far lamp gives) */
  ['plSee', 'b = Math.min(E, 1.2) *', 'b = Math.min(PLN.faint > 0 ? Math.max(E, PLN.faint * Math.sqrt(E)) : E, 1.2) *'],
  /* THE SHADE A NOSE THROWS IS SOFT (28 Dec 2026, a judge: "a hard-edged dark wedge from the inner eye down to the nostril"): its edge the wider the further it falls, next to none at the bridge, where a nose is low, and gone three to seven centimetres on; `nose` in a chapter's numbers says how dark */
  ['PLNOSE', 'p = 0.18 * r + 0.10 * s;', 'p = 0.24 * r + 0.18 * s;'],
  ['PLEDGE', 'c_ = pt_ * uPlBc[i] * (uPlK.z * on * plNk * lid_ * plPass(d));', 'c_ = pt_ * uPlBc[i] * (gl_FrontFacing ? uPlK.z * on * plNk * (1.0 - plJb) * lid_ * plPass(d) : 0.0);'],
  ['PLNOSE', 'smoothstep(0.002, 0.007, s), plEw', 'mix(0.15, 1.0, smoothstep(0.08, 0.60, t)) * smoothstep(0.002, 0.007, s) * (1.0 - smoothstep(0.03, 0.07, s)), plEw'],
  ['plHook', 'plNw = smoothstep(0.004, -0.022, s_) * smoothstep(-0.20, -0.14, s_) * plSk;', 'vec3 aw_ = vPlW - uPlAx; float ax_ = distance(aw_, uPlAy * clamp(dot(aw_, uPlAy) / max(dot(uPlAy, uPlAy), 1e-5), 0.0, 1.0)), nd_ = smoothstep(0.004, -0.022, s_) * smoothstep(-0.20, -0.14, s_) * (1.0 - smoothstep(0.085, 0.115, ax_)); plNw = nd_ * plSk; plJb = plSk * uPlSt.w * smoothstep(0.045, 0.012, s_) * (1.0 - smoothstep(0.085, 0.115, ax_));'],
  /* and the inside of a collar, close round the neck, has the neck's dark: where nobody traced it, it was the brightest line of a shirt (28 Dec 2026) */
  ['plHook', ' plNw * uPlJw.w); diffuseColor', ' max(plNw, 0.55 * nd_ * (1.0 - smoothstep(0.066, 0.082, ax_))) * uPlJw.w); diffuseColor'],
  /* on a body nobody traced (uPlSt.w) the lamp behind lies on the rim alone: a sleeve's inside and the crest of a trouser had a white line of it */
  /* the edge's own shine a fifth of it on a body nobody traced, and none on the front of a face: it stood there as a white wire along nose, forehead and ear (a judge, 28 Dec 2026) */
  ['PLEDGE', '(0.03 + uPlNk.z * g_) * smoothstep(-0.05, 0.45, n0)', '(0.03 + uPlNk.z * g_) * mix(1.0, 0.2 * ff_, uPlSt.w) * smoothstep(-0.05, 0.45, n0)'],
  /* (and on hair: none on a strand thinner than a point of the picture, where a whole point took it: "tiny white specks") */
  ['PLEDGE', 'uPlNm.y * st_ * ho_ * (0.2 + 0.8 * g_)', 'uPlNm.y * st_ * ho_ * (1.0 - smoothstep(0.18, 0.45, plRw)) * (0.2 + 0.8 * g_)'],
  ['PLEDGE', 'c_ * ff_ * clamp(', 'c_ * ff_ * mix(1.0, mix(0.35, 1.0, g_) * mix(mix(0.5, 0.45, plSk), 1.0, hk_), uPlSt.w) * clamp('],
  /* under the ears a dark paint is hair only where it is no colour: a navy collar and a green shirt near a nape went grey (28 Dec 2026) */
  ['PLGLSL', 'uPlM.w < 0.3 ? 1.75 : 1.0, 1.0))) * (1.0 - plLow()); }', 'uPlM.w < 0.3 ? 1.75 : 1.0, 1.0))) * (1.0 - plLow()) * mix(1.0, smoothstep(0.62, 0.86, c.r / max(max(c.g, c.b), 1e-4)), smoothstep(0.0, -0.06, vPlW.y - uPlH.y)); }'],
  /* a chapter whose own paint has a law for its hair already (index.mjs `locks`: hair 2) keeps that law whole: nothing of this one's, but no lamp's shine on it either, out to the last strand (white dots round a crown, 28 Dec 2026) */
  /* HOW OPEN A BODY NOBODY TRACED IS SAID TO BE (28 Dec 2026): its head 0.92, the rest of it 0.78, the middle of what the finale's traced bodies say (0.90 to 0.95 of a face, 0.73 to 0.87 of cloth); said as half shut, every shirt had a silk one's folds and every skin a red shade. Nothing is written into its points for it (`aSky` is not there at all: the browser reads it as 1 of 63) */
  ['plHook', 'plO = clamp(vSky.w, 0.0, 1.0);', 'plO = uPlSt.w > 0.5 && vSky.w < 0.02 ? mix(0.92, 0.78, plBodyAt()) : clamp(vSky.w, 0.0, 1.0);'],
  ['plHook', "(hair ? PLBLACK : '') + (hair ? 'plPx", "(hair === true ? PLBLACK : '') + (hair ? 'plPx"],
  ['plHook', "+ (hair ? PLHAIR : '')", "+ (hair === 2 ? '  { float hb_ = plHairAt(diffuseColor.rgb), hl2_ = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), hd_ = hb_ * smoothstep(0.030, 0.012, hl2_); reflectedLight.directSpecular *= 1.0 - hb_; if (hd_ > 0.003) { vec3 fN = plHN(); float sN = dot(plE(normalize(mix(plN, vec3(0.0, 1.0, 0.0), 0.35))), vec3(0.2126, 0.7152, 0.0722)) * (1.0 + 0.9 * max(plN.y, 0.0)); for (int i = 0; i < 2; i++) sN += dot(i == 0 ? uPlL0 : uPlL1, vec3(0.2126, 0.7152, 0.0722)) * clamp(dot(i == 0 ? uPlD0 : uPlD1, mix(plN, fN, 0.4)) * 0.70 + 0.30, 0.0, 1.0); reflectedLight.directSpecular += hd_ * HR_COL * HR_MATTE * uPlSt.z * sN * uPlK.z * RECIPROCAL_PI * (0.55 + 0.90 * smoothstep(0.0062, 0.0135, hl2_)) * plHOpen(); } }\\n' : hair ? PLHAIR : '')"],
  /* the strands calmer than on the finale's two, whose hair was painted for it: on a sheet Meshy made the same reading is a row of dots */
  ['PLHAIRF', '#define HR_STR (HR_LONG ? 0.62 : 0.90)', '#define HR_STR (HR_LONG ? 0.40 : 0.45)'],
  /* how much of the soft light black hair gives back (index.mjs `black`) */
  ['PLHAIR', 'HR_COL * HR_MATTE * mix(', 'HR_COL * HR_MATTE * uPlSt.z * mix('],
  /* how much of a lamp's own shine a cloth keeps (index.mjs `satin`; skin, hair and eyes keep all of theirs): a strong lamp behind somebody whose shade was never traced drew white flecks in the folds of a shirt;
     and no point of it is ever brighter than a highlight is: a generated sheet has points as smooth as a mirror, and on a point half hair and half not one of them was a white dot, a crown full of them at six metres) */
  ['plU', 'sh: { value: new THREE.Vector4(1, 1, 1, 1) },', 'sh: { value: new THREE.Vector4(1, 1, 1, 1) }, st: { value: new THREE.Vector4(1, 1, 1, 0) }, rk: { value: new THREE.Vector4(9, 0.23, 0.19, 0.17) }, ax: { value: new THREE.Vector3(0, -999, 0) }, ay: { value: new THREE.Vector3(0, 1, 0) },'],
  ['PLGLSL', 'uniform vec4 uPlSh;\\nfloat plLow()', 'uniform vec4 uPlSh;\\nuniform vec4 uPlSt;\\nuniform vec4 uPlRk;\\nuniform vec3 uPlAx, uPlAy;\\nfloat plLow()'],
  ['plHook', 'sh.uniforms.uPlSh = U.sh;', 'sh.uniforms.uPlSh = U.sh; sh.uniforms.uPlSt = U.st; sh.uniforms.uPlRk = U.rk; sh.uniforms.uPlAx = U.ax; sh.uniforms.uPlAy = U.ay;'],
  ['plHook', "+ PLONE('uPlD0', 'uPlL0') + PLONE('uPlD1', 'uPlL1') + PLEDGE +", "+ PLONE('uPlD0', 'uPlL0') + PLONE('uPlD1', 'uPlL1') + PLEDGE + '  reflectedLight.directSpecular = min(reflectedLight.directSpecular * mix(uPlSt.x, 1.0, max(plSk, plEw)), vec3(0.35 + 0.5 * uPlK.z));\\n' +"],
  /* a torch's round light (a spot light of the scene) stays what it is: drawn on them point by point as on the ground, beside the lamps' (index.mjs `beam`) */
  ['PLBEGIN', ".join('if (uPlK.x < 0.999 || uPlK.y > 0.001) RE_Direct( directLight,')", ".join('if (uPlK.x < 0.999 || uPlK.y > 0.001) RE_Direct( directLight,').replace('IncidentLight directLight;', 'IncidentLight directLight; vec3 plBd = vec3(0.0), plBs = vec3(0.0);').replace(/(getSpotLightInfo[\\s\\S]*?)if \\(uPlK\\.x < 0\\.999 \\|\\| uPlK\\.y > 0\\.001\\) (RE_Direct\\( directLight,[^;]*;)/, '$1if (directLight.visible && uPlSt.y > 0.0) { vec3 plb0 = reflectedLight.directDiffuse, plb1 = reflectedLight.directSpecular; $2 plBd += reflectedLight.directDiffuse - plb0; plBs += reflectedLight.directSpecular - plb1; reflectedLight.directDiffuse = plb0; reflectedLight.directSpecular = plb1; }')"],
  ['plHook', "reflectedLight.directDiffuse *= kp; reflectedLight.directSpecular *= kp;", "reflectedLight.directDiffuse = reflectedLight.directDiffuse * kp + plBd * uPlSt.y; reflectedLight.directSpecular = reflectedLight.directSpecular * kp + plBs * uPlSt.y;"],
  /* the lamps: a list the holder has already put in order for this person (each with `e`: how much light of it falls on their head; `win`: a window, no lamp), and nothing between them and a lamp but what that list says */
  ['plSee', 'const Q = plRoomAt(F, hx, hz);', 'const Q = null;'],
  ['plSee', 'plBody(P, _plF);', 'body(P, _plF);'],
  ['plSee', 'for (const l of plLampsOf(F)) { const r = plReach(l, Q, hx, hz); if (r < 0.01) continue; const nw = l.now(); let k = l.k * nw * r * (l.c === PLNC.win ? 1 : 1 - PLN.glass[2] * gl);', 'for (const l of F) { let k = 1;'],
  ['plSee', 'E = k / (dx * dx + dy * dy + dz * dz + (l.wide ? 1.5 : 0.15))', 'E = k * l.e'],
  ['plSee', '(l.wide || l.c === PLNC.win ? PLN.rim[4] : 1)', '(l.win ? PLN.rim[4] : 1)'],
  ['plSee', 'w * Math.min(1, nw / (l.c === PLNC.win ? 0.2 : 1))', 'w'],
  /* how bright the lit side is made: the place's own word (index.mjs `lit`) */
  ['plSee', "PLN.lit * plGo(p => PLN.at[p] || 1) * (PLN.who[P.key.replace(/h$/, '')] || 1) * Math.sqrt(lv) * Math.min(1.6, Math.max(PLN.low, Math.pow(ef / 0.35, PLN.follow)))", 'lit(P, ef) * Math.sqrt(lv)'],
  /* out of doors nothing sends a lamp's light back: one that stands behind somebody is an edge on hair and shoulder, and no light on the front of them; and where most of what lights them is behind, the front of them is that much darker (`behind`, 0 in the finale's rooms; two readers of the opening's storyboard, 28 Dec 2026: "the bright hall is behind them, yet their faces are lit from the front") */
  ['plSee', 'let bW = 0, bN = 0, sF = 0;', 'let bW = 0, bN = 0, sF = 0, bA = 0;'],
  ['plSee', 'w = Math.pow(E, PLN.pw) * (1 - 0.55 * plSS(140, 178, A)) * ov,', 'wa = Math.pow(E, PLN.pw) * (1 - 0.55 * plSS(140, 178, A)) * ov, w = wa * (1 - (PLN.behind || 0) * plSS(95, 140, A)),'],
  ['plSee', 'bW += w; bN += w;', 'bW += w; bN += w; bA += wa;'],
  ['plSee', 'T2 = T * (1 - bk * bf', 'T2 = T * (1 - (PLN.behind || 0) * 0.3 * (1 - bW / Math.max(1e-9, bA))) * (1 - bk * bf'],
  ['plSee', "(PLN.rimOf[P.key.replace(/h$/, '')] || 1) * (mornNew ? MORN55.edge : 1)", '(P.who.rim == null ? 1 : P.who.rim)'],
  /* the shade under somebody lies on the ground they stand on, which need not be level: uG, how it climbs along x and along z */
  ['PLFLOOR', 'uniform vec4 uC;\\nuniform float uSl;\\nvarying vec2 vP;\\nvoid main() { vP = position.xz * 2.0 * uC.w; gl_Position = projectionMatrix * viewMatrix * vec4(uC.x + vP.x, uC.y + uSl * vP.y, uC.z + vP.y, 1.0); }', 'uniform vec4 uC;\\nuniform vec2 uG;\\nvarying vec2 vP;\\nvoid main() { vP = position.xz * 2.0 * uC.w; gl_Position = projectionMatrix * viewMatrix * vec4(uC.x + vP.x, uC.y + dot(vP, uG), uC.z + vP.y, 1.0); }'],
  ['plFloor', 'if (!P.blob || !P.bone) return;', 'if (!P.bone) return;'],
  /* (seven joints and two toes, each walked to from the root twice over: three walks hold them all) */
  ['plFloor', 'for (let i = 0; i < 7; i++) { F.J[i].updateWorldMatrix(true, false); F.J[i].getWorldPosition(_plj);', 'for (const b of F.up || (F.up = [F.toe[0] || F.J[0], F.toe[1] || F.J[2], F.J[6]])) b.updateWorldMatrix(true, false); for (let i = 0; i < 7; i++) { _plj.setFromMatrixPosition(F.J[i].matrixWorld);'],
  ['plFloor', 'F.toe[i].updateWorldMatrix(true, false); F.toe[i].getWorldPosition(_plj);', '_plj.setFromMatrixPosition(F.toe[i].matrixWorld);'],
  /* A STREET LAMP'S SHADE IS LONG (28 Dec 2026, a judge of the footway: "no shadows on bright ground"): where the chapter says how far it may run (`run`, P.far) the piece of ground it is drawn on lies away from the lamp, as wide as somebody and as long as that, and no larger than the round one was */
  ['PLFLOOR', 'uniform vec2 uG;\\nvarying vec2 vP;\\nvoid main() { vP = position.xz * 2.0 * uC.w;', 'uniform vec2 uG;\\nuniform vec4 uQ;\\nvarying vec2 vP;\\nvoid main() { vP = position.xz * 2.0; if (uQ.z > 0.0) vP = uQ.xy * mix(-0.8, uQ.z, vP.y * 0.5 + 0.5) + vec2(uQ.y, -uQ.x) * vP.x * 1.15; else vP *= uC.w;'],
  ['PLFLOOR', 'uniform float uS;\\nvarying vec2 vP;', 'uniform float uS;\\nuniform vec4 uQ;\\nvarying vec2 vP;'],
  ['PLFLOOR', 'float f = length(vP) / uC.w; if (f >= 1.0) discard;', 'float f = length(vP) / uC.w; if (uQ.z > 0.0) { float a_ = dot(vP, uQ.xy), c_ = abs(dot(vP, vec2(-uQ.y, uQ.x))); f = 0.62 + 0.38 * max(max(smoothstep(0.35, 1.0, a_ / uQ.z), smoothstep(0.5, 1.0, -a_ / 0.8)), smoothstep(0.55, 1.0, c_ / 1.15)); } if (f >= 1.0) discard;'],
  ['plFloor', 'owned.push(PLFLOOR.geo);', 'own(PLFLOOR.geo);'],
  ['plFloor', 'uSl: { value: 0 },', 'uG: { value: new THREE.Vector2(0, 0) },'],
  ['plFloor', 'mats.push(m);', 'own(m);'],
  ['plFloor', 'P.group.add(q);', 'root.add(q);'],
  ['plFloor', "const W = PLWHO[P.key.replace(/h$/, '')]; F = P.plF = { J, q, u: m.uniforms, toe, ank: (W && W.ank) || 0.13 }; if (!W || !W.ank) console.warn('[shade] nobody has measured how high the ankle of ' + P.key + ' stands over the floor (PLWHO)'); }", 'F = P.plF = { J, q, u: m.uniforms, toe, ank: P.ank || 0.13 }; }'],
  ['plFloor', 'P.blob.visible = false; const u = F.u', 'const u = F.u'],
  ['plFloor', 'const y = flatGround(x, z); C.set(x, y + 0.014, z, 1.3); u.uSl.value = z > LOB.z + 2.9 && z < LOB.z + 5.6 ? (flatGround(x, z + 0.3) - flatGround(x, z - 0.3)) / 0.6 : 0;', 'const g_ = ground(P, x, z), y = g_[0], G = u.uG.value.set(g_[1], g_[2]); C.set(x, y + 0.014, z, 1.3); const yAt = (a, b) => y + (a - x) * G.x + (b - z) * G.y;'],
  ['plFloor', 'up = Math.max(0, a.y - y - F.ank);', 'up = Math.max(0, a.y - yAt(a.x, a.z) - F.ank);'],
  ['plFloor', 'for (const v of V) { v.x -= x; v.y = Math.max(0.03, v.y - y - ', 'for (const v of V) { const y_ = yAt(v.x, v.z); v.x -= x; v.y = Math.max(0.03, v.y - y_ - '],
  ['plFloor', 'uG: { value: new THREE.Vector2(0, 0) },', 'uG: { value: new THREE.Vector2(0, 0) }, uQ: { value: new THREE.Vector4(0, 1, 0, 0) },'],
  ['plFloor', 'u.uS.value = PL.floor; }', 'u.uS.value = PL.floor; { const h_ = Math.hypot(d.x, d.z), l_ = P.far > 1.3 && h_ > 0.05 ? Math.min(P.far, 0.5 + 1.75 * Math.sqrt(Math.max(0.02, 1 - e * e)) / e) : 0; u.uQ.value.set(h_ > 0.05 ? -d.x / h_ : 0, h_ > 0.05 ? -d.z / h_ : 1, l_, 0); } }'],
];
/* names these ask of whoever holds them (src/light/index.mjs gives them) */
const ASKED = ['RLU', 'EVGLSL', 'plKind', 'body', 'lit', 'ground', 'root', 'own'];
const die = (m) => { console.error('lift: ' + m); process.exit(1); }, T = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true }), HAVE = new Map();
/* every declaration by its name and the block it stands in: the ones wanted all stand straight in the chapter's build() */
(function walk(n, block) { if (!n || typeof n.type !== 'string') return; const B = n.type === 'BlockStatement' || n.type === 'Program' ? n : block, add = (name, a, b, kind) => { if (!HAVE.has(name)) HAVE.set(name, []); HAVE.get(name).push({ block: B, a, b, kind }); };
  if (n.type === 'FunctionDeclaration' && n.id && TAKE.includes(n.id.name)) add(n.id.name, n.start, n.end, 'function');
  if (n.type === 'VariableDeclaration') for (const d of n.declarations) if (d.id.type === 'Identifier' && TAKE.includes(d.id.name)) add(d.id.name, d.start, d.end, n.kind);
  for (const k in n) { const v = n[k]; if (k === 'type' || k === 'start' || k === 'end') continue; if (Array.isArray(v)) v.forEach(c => walk(c, B)); else if (v && typeof v === 'object' && typeof v.type === 'string') walk(v, B); } })(T, null);
const home = (HAVE.get('plSee') || [])[0]; if (!home) die('no plSee in ' + FROM); const body = [], done = new Set();
/* what was written beside a line for the finale's sake is left there: a comment names its people and its nights, and is read where it stands */
const bare = (s) => { const C = []; acorn.parse('(' + s + ')', { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, onComment: (b, t, a, z) => C.push([a - 1, z - 1]) }); for (const [a, z] of C.reverse()) s = s.slice(0, a).replace(/[ \t]+$/, '') + s.slice(z); return s.replace(/\n[ \t]*(?=\n)/g, ''); };
for (const name of TAKE) { const L = (HAVE.get(name) || []).filter(d => d.block === home.block); if (L.length !== 1) die(`${name}: ${L.length} of that name stand in the chapter's build()`); let s = src.slice(L[0].a, L[0].b), v = L[0].kind === 'function' ? s : s.replace(/^[\w$]+\s*=\s*/, ''); v = bare(v); s = L[0].kind === 'function' ? v : `${name} = ${v}`;
  for (const p of PUT) { if (p[0] !== name) continue; const n = s.split(p[1]).length - 1, want = p[3] || 1; if (n !== want) die(`${name} no longer reads "${p[1].slice(0, 90)}" (${n} times)`); s = s.split(p[1]).join(p[2]); done.add(p); }
  body.push(L[0].kind === 'function' ? '  ' + s : `  const ${s};`); }
if (done.size !== PUT.length) die('a change names something that is not taken');
const text = body.join('\n').replace(/^ {4}/gm, '  '), sha = crypto.createHash('sha1').update(text).digest('hex').slice(0, 12);
{ const own = /p55|r91[46]|r1203|cheryl|zavier|MORN|lobby|FLOORS|ROOMS|pocketW/i.exec(text); if (own) die('the finale is still named in it: ...' + text.slice(Math.max(0, own.index - 60), own.index + 60)); }
const whole = `/* lifted.mjs · GENERATED by tools/light/lift.mjs out of episode 5 chapter 5 (${TAKE.length} names; ${sha}). NEVER EDITED BY HAND: a change is made in the finale's parts (masters/v33.0/parts/b_worldz_people.js) or in the tool's list, and lifted again. What each does, and why, is written there beside it */
export function liftedOf(THREE, H) {
  const { ${ASKED.join(', ')} } = H;
${text}
  return { ${TAKE.filter(n => !/^(_pls|_plF|_plj|PLDIR|PLBEGIN)$/.test(n)).join(', ')} };
}
`;
try { acorn.parse(whole, { ecmaVersion: 'latest', sourceType: 'module' }); } catch (e) { die('what was lifted does not read as code: ' + e.message); }
/* nothing in it may ask for a name nobody gives */
{ const known = new Set([...TAKE, ...ASKED, 'THREE', 'H', 'Math', 'Object', 'Array', 'Number', 'Set', 'Map', 'Infinity', 'undefined', 'performance', 'console', 'RegExp', 'Float64Array']), M = acorn.parse(whole, { ecmaVersion: 'latest', sourceType: 'module' }), free = new Set();
  const names = (p, S) => { if (!p) return; if (p.type === 'Identifier') S.add(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach(q => names(q.value || q.argument, S)); else if (p.type === 'ArrayPattern') p.elements.forEach(q => names(q, S)); else if (p.type === 'AssignmentPattern') names(p.left, S); else if (p.type === 'RestElement') names(p.argument, S); };
  (function go(n, up) { if (!n || typeof n.type !== 'string') return; let S = up; if (/Function/.test(n.type) || n.type === 'BlockStatement' || n.type === 'Program' || /^For/.test(n.type)) { S = new Set(up); if (n.params) n.params.forEach(p => names(p, S)); if (n.id) S.add(n.id.name); (function decl(m, top) { if (!m || typeof m.type !== 'string') return; if (m.type === 'VariableDeclaration') m.declarations.forEach(d => names(d.id, S)); if (m.type === 'FunctionDeclaration' && m.id) S.add(m.id.name); if (/Function/.test(m.type) && !top) return; for (const k in m) { const v = m[k]; if (Array.isArray(v)) v.forEach(c => c && typeof c.type === 'string' && decl(c, false)); else if (v && typeof v === 'object' && typeof v.type === 'string') decl(v, false); } })(n, true); }
    if (n.type === 'Identifier' && !S.has(n.name) && !known.has(n.name)) free.add(n.name);
    for (const k in n) { if (k === 'type' || (n.type === 'MemberExpression' && k === 'property' && !n.computed) || (n.type === 'Property' && k === 'key' && !n.computed) || (/^(Break|Continue|Labeled)/.test(n.type) && k === 'label')) continue; const v = n[k]; if (Array.isArray(v)) v.forEach(c => c && typeof c.type === 'string' && go(c, S)); else if (v && typeof v === 'object' && typeof v.type === 'string') go(v, S); } })(M, new Set());
  if (free.size) die('names nobody gives: ' + [...free].join(', ')); }
if (process.argv.includes('--check')) { const is = fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8') === whole; console.log(is ? `lift: src/light/lifted.mjs is what the finale gives today (${sha})` : 'lift: the finale has changed since: node tools/light/lift.mjs, then the pictures looked at again'); process.exit(is ? 0 : 1); }
fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT + '.new', whole); fs.renameSync(OUT + '.new', OUT); console.log(`lift: ${TAKE.length} names out of ${path.basename(FROM)}, ${done.size} changes, ${(whole.length / 1024).toFixed(1)} KB, ${sha}`);
