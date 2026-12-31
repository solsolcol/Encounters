/* looks.mjs · A FILM'S LOOKS, BY NAME: the numbers the finale's places were judged into (masters/v33.0/parts/a_head.js GRADES; 21 to 24 Dec 2026, three ways, by blind judges), for the engine's own film look (render.grade, the ninety-fourth seam: what each number does is written there).
   An older chapter was lit without a look, so a film of it takes one BY PART: { name: 'night', k: 0.6 } is six tenths of the way from its own picture to that look; any number named beside them stands as given. Asked for by a film's `look` (over.mjs).
   `skin` 1 in every one of them: A FACE KEEPS ITS OWN COLOUR (its hue and its strength to the last bit; its light goes half the way), whatever the look does to the room: the people of these chapters were painted and lit without a look, and a blind judge called them orange and red under one (25 Dec 2026). The finale's faces were made under theirs, and it declares none */
export const NONE = { black: 0, contrast: 0, sat: 1, glow: 0, knee: 0.7, grain: 0, vignette: 0, split: 0, foot: 0, skin: 0, shadow: [1, 1, 1], high: [1, 1, 1] };
const GR = (o) => Object.assign({ black: 0.02, contrast: 0.32, sat: 1.0, glow: 0.4, knee: 0.66, grain: 0.035, vignette: 0.38, split: 0.7, foot: 0, skin: 1, shadow: [0.93, 0.97, 1.07], high: [1.06, 1.0, 0.92] }, o);
export const LOOKS = {
  /* nothing changed: what a film asks for that wants the soft focus alone */
  plain: Object.assign({}, NONE),
  /* THE GENTLEST: only what film itself does, no colour moved: for a place whose colours were chosen one by one (a temple, a face's own light). Not of the finale */
  film: GR({ black: 0.005, contrast: 0.2, foot: 0.4, glow: 0.24, knee: 0.8, grain: 0.022, vignette: 0.14, split: 0.4, shadow: [1, 1, 1], high: [1, 1, 1] }),
  /* a lit room at night; a room by its lamps alone; a long warm corridor; a wide lit hall */
  room: GR({ black: 0.014, contrast: 0.307, foot: 1 }),
  lamps: GR({ black: 0.014, contrast: 0.3265, foot: 1, glow: 0.55, knee: 0.6, vignette: 0.46, shadow: [0.86, 0.95, 1.12], high: [1.1, 1.0, 0.86] }),
  hall: GR({ black: 0.0175, contrast: 0.3455, foot: 1.05, glow: 0.5, knee: 0.62, vignette: 0.46, shadow: [0.92, 0.96, 1.05], high: [1.08, 1.0, 0.88] }),
  lobby: GR({ black: 0.014, contrast: 0.288, foot: 0.9, glow: 0.48, knee: 0.64, vignette: 0.36 }),
  /* outdoors at night: lamps, neon, a wet road; and from inside a car */
  street: GR({ black: 0.035, contrast: 0.4, sat: 1.1, glow: 0.75, knee: 0.55, vignette: 0.42, shadow: [0.84, 1.0, 1.12], high: [1.12, 1.0, 0.84] }),
  drive: GR({ black: 0.02, contrast: 0.36, glow: 0.7, knee: 0.55, vignette: 0.52, shadow: [0.86, 0.98, 1.12], high: [1.1, 1.0, 0.86] }),
  /* outdoors at night with no lamps near: a forest, an unlit road. (Not of the finale: `street` with its neon taken out, a quieter glow and more of the dark to be read) */
  night: GR({ black: 0.012, contrast: 0.3, foot: 1.1, glow: 0.45, knee: 0.58, vignette: 0.44, shadow: [0.88, 0.98, 1.1], high: [1.06, 1.0, 0.9] }),
  /* by day; at first light or last */
  day: GR({ black: 0.007, contrast: 0.192, foot: 0.5, glow: 0.25, knee: 0.8, grain: 0.02, vignette: 0.2, sat: 0.96, shadow: [0.98, 1.0, 1.03], high: [1.04, 1.0, 0.96] }),
  dawn: GR({ black: 0.0105, contrast: 0.2495, foot: 0.6, glow: 0.55, knee: 0.66, grain: 0.03, vignette: 0.34, sat: 1.05, shadow: [0.9, 0.96, 1.1], high: [1.1, 1.0, 0.88] }),
  /* what is not there, and seen */
  vision: GR({ black: 0.035, contrast: 0.44, sat: 1.0, glow: 0.9, knee: 0.5, grain: 0.06, vignette: 0.7, split: 1.4, foot: 0.4, shadow: [0.72, 1.01, 1.48], high: [0.97, 1.09, 1.2] })
};
/* how much of a look's own colour (its shadows cool, its lights warm) an older chapter takes: a quarter (31 Dec 2026, his R360, "some chapters look completely off from what i intended": every light thing of them stood five to nine points yellower than he made it) */
const HUE = 0.25;
/* what a film declared, as the engine's look: a name, a name with a part of it and numbers of its own, or a look written out whole */
export function lookFrom(d) {
  if (!d) return null; if (typeof d === 'string') d = { name: d };
  const L = LOOKS[d.name] || (d.name ? null : NONE), k = d.k == null ? 1 : Math.max(0, Math.min(1.5, +d.k || 0)), o = {}; if (!L) { console.warn('filmLife: no look is called ' + d.name); return null; }
  for (const n in NONE) { const a = NONE[n], b = L[n]; o[n] = d[n] != null ? d[n] : Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k * HUE) : n === 'knee' || n === 'skin' ? b : a + (b - a) * k; }
  return o;
}
