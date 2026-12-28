#!/bin/sh
# level.sh : which of the finale's means each chapter's code already holds (counts of the words that switch each on); e5c5 last, to compare
cd /home/user/Encounters
printf '%-34s' "what"; for k in e5c4 e5c3 e5c2 e5c1 e4c5 e4c4 e4c3 e4c2 e4c1 e5c5; do printf '%7s' $k; done; echo
row() { printf '%-34s' "$1"; for k in e5c4 e5c3 e5c2 e5c1 e4c5 e4c4 e4c3 e4c2 e4c1 e5c5; do printf '%7s' $(grep -o -E "$2" src/chapters/$(echo $k | cut -c1-2)/$k.js | wc -l); done; echo; }
row "focus by distance (kit.focus)" "kit\.focus\("
row "colour grade" "grade: \{"
row "acted faces (ctx.faces)" "ctx\.faces|kit\.faces|FACES55"
row "lips file named" "LIP55|LIP5[0-9]|lipOf|lips"
row "faces' old code (c_zface)" "faceMouth|eyesGo|morphTargetInfluences"
row "operator's lens (FRAMED/faceF)" "FRAMED|faceF\(|heldF\(|goWith\(|frameFace|frameLate"
row "body blends (blendOf/easeBody)" "blendOf|easeBody"
row "film blur (kit.smear)" "kit\.smear\("
row "motion blur on a body (streak)" "bodyBlur|motionBlur|velocityBlur"
row "lamps on people (PL/night)" "PLN\b|PL\b\.|NIGHT54|personLight|lampsOn"
row "baked light (lightMap)" "lightMap|bakedOf|w55bake|LIGHTMAP"
row "level of a person in film" "peopleLevels|filmLevels|levelFor"
row "footsteps cued" "step1|step2|'u5[0-9][a-z]*step|tile2?'|walkSteps|stepsOf"
row "breaths cued" "breath"
row "slow time in a film" "slowMo|timeK|bulletTime|railsSlow|tagSlow"
row "film eased keys (cut:true)" "cut: true"
row "duck/limit (mix)" "mix: \{"
row "Spirit Vision" "vision: \{"
row "real reflections (Reflector)" "Reflector|mirrorOf|reflectOf"
row "chapter's own preroll" "preroll|PREROLL|warmShots"
row "eventWait in films" "eventWait\("
