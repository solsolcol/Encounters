# MODELS AND PICTURES, the craft

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

### Models and assets

- Size and ground a rig from its posed bones or skin, never a bounding box (a SkinnedMesh's box is its bind pose) or the
  file's own units. (v3.8)
- glTF renames nodes (dots stripped, 'mixamorig:' sanitised), tracks bind by name, and a wrong or loose bone lookup fails
  silently: use the shared regexes and measure the bone. (v3.8)
- Place a new thing among existing ones by the measure they used. (v5.05)
- Fit a replacement model to the primitive it replaces, by the dimension the chapter's numbers depend on, so nothing else
  moves. (v9.0)
- Superseded primitives are hidden, never removed (blockers and taps still use them), in one group swapped by one flag;
  nothing may make one visible again. (v9.0)
- A model replaces its stand-in only once landed, so a failed download costs a nicer prop, never the chapter; a stand-in
  that hides on landing stays out of static merges. (v4.7)
- A character's own clips first; make what is missing from what the file has. (v5.20)
- Retarget across rigs in world space, never by name (even two Mixamo rigs differ at rest); align a T-pose take to an
  A-pose rig. (v5.20)
- Drop a model's unused clip library (its channels and samplers) at prep. (v5.20)
- A flat-shaded export or a Meshy original cannot be simplified (every edge is an attribute seam): deflatten it, or use
  the remesh. (v8.0)
- Ask a generator for the triangle count wanted and thin nothing here: a generated sheet is thousands of small islands,
  and thinned, every panel crumples along their seams (the yard's cars: Hunyuan3D asked for 100,000, where 500,000 thinned
  to 30-110,000 was refused by photograph). Try the engines on one reference picture under one light before choosing
  (Hunyuan3D v3, Tripo, Meshy: masters/v25.5/make.sh). (v25.5)
- A generated body's paint comes fully metal and mirror-smooth: read it as paint at prep (prepmeshy PAINT); give a DARK
  body a rough finish (gloss shows every soft dent a generated body has at arm's length); paint out the roundels a
  generator invents (BLOT). (v25.5)
- A take named 'idle' may fold the body over: sample it across its length and use its upright window. (v8.0)
- A take is MEASURED AS A MOTION before casting: its head's and hips' travel and speed over its whole length, on the
  body that will wear it. A still shows a stance, never a sway: a "listening" take picked from stills moved the woman's
  head 23 cm side to side at 14 cm a second, and the films look at her head (`faceOf`), so on a phone the whole picture
  behind her swung a third of the screen: a camera that bounced. A probe that seeks a film (framecheck) freezes every
  body and cannot see it; the same film moment photographed twice in the lab can. (v25.5)
- A walk over the ground is paced from its take: a take that TRAVELS by the travel taken out of its hips over its length,
  turned by that travel's own heading (a written walk went 21 degrees aside of its front); only an on-the-spot take (the
  library's) is read from the planted foot, which on a slow walk reads half and leaves every foot sliding. A written take
  (text-to-motion) is not a loop: one heel-to-heel cycle is cut and its end eased onto its start (tools/probes/gait.mjs
  reads strikes, pace, heading and each toe's creep; c_cast.js `loopOf`). (v26.0)
- A WALK IS MEASURED LEFT AGAINST RIGHT BEFORE IT IS CAST (R207: "I dont know why cheryl walks as though she has a limp"): node tools/gaitsym.mjs reads both knees as the feet land, both steps, pushes and standing times; a left step unlike the right one is a limp (Meshy's Casual_Walk is one), and no still picture shows it. A line that says to hurry is walked
  in a hurry. (v34.0, R207) AND A STAND IS MEASURED TOO: node tools/stance.mjs <file> <take> (knees under 20 degrees, the head over the hips): her bought "Tremble" crouched her at both knees for two seconds in the mirror's film, live for days, passed by every
  judge, because they were asked which picture is better and never whether a person stands like that. Every judge is asked that first. (v34.0, build 203)
- Measure a model's up axis, facing and ends, never assume them; the render settles the facing with the measures as its
  guard; the prep tool asserts its contract before quantize() and refuses to write a wrong bake. (v12.1)
- The material decides foliage and alpha, never the texture's name; keep an alpha sheet's alpha, do not simplify leaf
  cards, give crowns anisotropy. (v6.16)
- Simplify per part, gently or not at all where the silhouette is the model (tubes, leaf cards). (v9.0)
- Bake transforms before quantizing or joining (flatten() does not bake, clearNodeTransform does); keep the mesh on a child
  so meshopt's transform never shares the placement node; give quantized geometry its node transform. (v13.1)
- Convert spec-gloss materials to metal-rough; three.js draws them flat white without a word. (v5.17)
- Before dropping maps or attributes, check where the look lives (metal-roughness, emissive, vertex colours): a metal with
  no environment renders near black; a dropped emissive map leaves a white lamp. (v11.3)
- Never retouch a scan's painted pixels; only pad the empty fill between its islands. (v5.10)
- An atlas whose contrasting charts sit flush draws without mipmaps (minified, they average into white streaks); mipmaps
  only on a dilated atlas; Meshy scans get CHARTFIX and no-mip colour. (v5.11)
- A normal map baked against the full mesh does not survive a heavy cut: recompute normals across seams; a statue's face
  sets the floor of the cut. (v14.14)
- Full detail only where it is big on screen: an LOD with a permissive cut over the same vertices (or a planar front for
  cased pieces) further off; item views get the full scan. (v18.8)
- Meshy auto-rigs: diffuse the blocky skin weights over the full mesh before simplifying, share normals across seams,
  keep UV-seam twins moving as one, export from the Character_output FBX. (v16.8)
- A generated body's paint is laid out again before a phone draws it: its thousands of flush charts re-cut with room
  between (Blender's xatlas; the face three times its share, the head two, the hands one and a half), the colour baked
  from the generator's own 8192 sheet through each triangle's old coordinates, the sheet drawn with mipmaps (prepmonk
  REPAINT, tools/repaint.py, c_cast.js `sheetOf`). A packing is measured before it is baked (tools/probes/uvoverlap.mjs):
  one that overlaps or leaves the sheet falls back. (v26.1)
- Split back-to-back triangle pairs the simplifier folds, whose normals cancel and shade as NaN. (v19.8)
- Seat a sitter on his posed skin, build the seat round every take he sits in, and cancel each take's root offset so
  changing take never slides him through it. (v16.8)
- A STANDING take may hold the body off its own origin too (the auntie's Stand_and_Chat: half a metre): measure the hips
  against the group in the shot; where the body also walks, bring the take's hips track onto the mark on the person's own
  copy of the clip (e4c2's centreStand); mkPerson's `centre` is for a figure who never walks. (v25.5)
- A Mixamo hand bone is the wrist; offset a grip to the fingers. (v17.1)
- Parse each asset once and clone it (the original never touched); clone before touching (cloneSkinned copies
  transforms); measure scale and turn once on a shared posed take (never the standing bind pose; size a person
  standing); give a clone its own materials before changing them. (v9.1)
- A rig's culling sphere covers every pose of every clip, built in world space round the posed skin, set on both the mesh
  and the geometry. (v8.4)
- Prep models to real metres, origin on the base centre, so every number in a chapter is a place, never a scale factor.
  (v13.1)
- A generated model's sources (Meshy's original and its remesh) go into masters/<v>/src the day they are made, every job
  ID in that recipe's make.sh: Meshy keeps a job's files three days. List a scratch folder before deleting it; old
  release zips are the safe thing to clear (Netlify holds every deploy). (v24.26)
- Measure per mesh: the most-forward vertex of a first-person weapon rig is a hand. (v13.1)
- A Sketchfab clip's keys may begin seconds in: start each take at its measured first key; park the rest on its last.
  (v12.0)
- textureCompress's EXT_texture_webp hides the image from the strict-CSP rescue; drop the extension. (v14.12)
- Real photographs and paintings are used as the source's own bytes, whole at their own aspect, never cropped or
  retouched, the sha1 and source recorded, with a credit row. (v21.11)
- An asset key is global; never reuse one, not even a parked feature's. (v14.7)
- Cut a body by what each vertex is skinned to, and geometry by clipping against a box, never by height or centroid.
  (v21.16)
- A walkable building's collision is derived from its own mesh. (v16.9)
- Anything dressed onto a model is fitted to whichever model landed (the model or its fallback). (v24.19)
- A thing made bigger or smaller is one size wherever one shot follows another, photographed, each kind of it, wherever
  it is carried: where it stands, in his hand on a phone's frame, on another's hands, where it is laid, through every film
  that sees it (v25.4: the takrut made bigger for its shelf ran out of the frame in his fist). (v25.4)
- An FPS viewmodel rig is not quantized; additive textures need no alpha; a greyscale map multiplies the material's
  colour. (v12.0)
- A rig's face direction comes from its bind matrix, proven by a render, never taken as the head bone's +Z. (v6.8)
- A take name a rig lacks fails silently (rig.play returns false; the man stands in his bind pose): every take is checked
  against the clips in the rig's own file. (v11.2)
- Before writing a pose for a rig, measure the rig from its own takes: its elbow's hinge (a real one keeps the forearm in
  one plane of the upper arm: solve the elbow about that axis, never by the shortest arc, which bends it sideways), how
  far its forearm rolls and wrist bends, each hand's own surface and thumb side; place a hand on a face or a thing from
  where that face or thing is drawn, not from a height in the room. (v25.3)

