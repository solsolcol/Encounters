#!/bin/sh
# v32.0 · masters/v32.0/people/refs.sh: how Ryan's reference picture was MENDED and how both were MEASURED (14 Dec 2026).
# The pictures themselves are generated (PROMPTS.txt), kept on the working machine in masters/v32.0/src/people/refs/
# (ignored by git; their checksums are in RECORD.md) and never made again by this script.
#   MP=<folder holding MediaPipe's two models and a venv with mediapipe and cv2> sh masters/v32.0/people/refs.sh
cd "$(dirname "$0")/../../.."
MP=${MP:?MP is the folder with hand_landmarker.task, pose_landmarker_heavy.task and venv/}
R=masters/v32.0/src/people/refs
# 1. Ryan's take a1 failed on ONE number, his left wrist (6.8 degrees in toward the body; the bar is 5): the wrists
#    straightened by geometry, only the hands' own pixels touched (the tool counts every other pixel: 0 changed)
[ -f $R/ryan-a1w.png ] || $MP/venv/bin/python -I masters/v30.0/people/wristfix.py $MP $R/ryan-a1.png $R/ryan-a1w.png
# 2. his RIGHT hand needed no mend (its wrist read -2.9) and turning it made its fingers read worse, so the picture sent
#    to Meshy keeps the picture's own right hand and takes only his LEFT hand's mend (the picture's right half)
[ -f $R/ryan-a1L.png ] || python3 -I - <<'PY'
from PIL import Image
R = 'masters/v32.0/src/people/refs/'
a = Image.open(R + 'ryan-a1.png').convert('RGB'); w = Image.open(R + 'ryan-a1w.png').convert('RGB')
out = a.copy(); out.paste(w.crop((680, 0, a.size[0], a.size[1])), (680, 0)); out.save(R + 'ryan-a1L.png')
PY
# 3. measured: each hand read on 50 moved crops, the medians judged (tools/probes/apose.py --jitter, aposeread.py)
$MP/venv/bin/python -I tools/probes/apose.py $MP $R/ryan-a1.png $R/ryan-a1L.png $R/ryan-a2.png $R/jason-a1.png $R/jason-a2.png --jitter 5 2>/dev/null > $R/apose.txt
python3 -I tools/probes/aposeread.py $R/apose.txt
