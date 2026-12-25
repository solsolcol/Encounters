#!/bin/bash
# tools/gpu/faceenv.sh · THE FACE TOOLS' TWO PYTHONS, THEIR NODE PIECES AND THEIR DATA ON A RENTED MACHINE (F-CAST, 24 Dec 2026; R238: a face that moves for everybody in 24 chapters).
#   bash faceenv.sh            first time: made once (about four minutes) and packed onto the lasting disk, /workspace/faceenv.tar.zst; every later time, on any machine: unpacked in seconds.
# What it gives: the same paths the tools read on the working machine, so tools/face/*.sh and masters/v34.0/faces/rig/*.sh run as they are, not one word of them changed:
#   /home/user/mpenv/bin/python    mediapipe, numpy, scipy, opencv, pillow        (tools/face/*.py, the rig, facecheck)
#   /home/user/bpyenv/bin/python   Blender's module                                (tools/face/rface.py: the face straight on)
#   /home/user/deps                gltf-transform, meshoptimizer, sharp             (the .mjs that open and write .glb)
#   /home/user/mpmodels            Google's face_landmarker (its sha256 is checked)
# and `python3` = the first of them while /root/faceenv/on.sh is sourced (the machine's own python3 has no scipy). The versions are the working machine's own, to the last number: a face must come out the same on both.
set -e; F=/root/faceenv; T=/workspace/faceenv.tar.zst; export PATH=/workspace/node/bin:$PATH; t0=$(date +%s); say() { echo "faceenv: $1, $(( $(date +%s)-t0 )) s"; }
command -v zstd > /dev/null || { apt-get update -qq; apt-get install -y -qq zstd > /dev/null 2>&1; }
link() { mkdir -p /home/user; for q in mpenv bpyenv deps mpmodels; do [ -e /home/user/$q ] || ln -s $F/$q /home/user/$q; done; }
apt-get install -y -qq libxrender1 libxi6 libxkbcommon0 libsm6 libxfixes3 libgomp1 libgles2 libegl1 gcc libc6-dev > /dev/null 2>&1 || (apt-get update -qq && apt-get install -y -qq libxrender1 libxi6 libxkbcommon0 libsm6 libxfixes3 libgomp1 libgles2 libegl1 gcc libc6-dev > /dev/null 2>&1) || true
if [ -f $F/ok ]; then link; say "already here"; exit 0; fi
if [ -f $T ]; then mkdir -p $F; tar -I zstd -xf $T -C /root; link; say "unpacked from the lasting disk"; exit 0; fi
mkdir -p $F/bin $F/mpmodels $F/deps; export UV_INSTALL_DIR=$F/bin UV_PYTHON_INSTALL_DIR=$F/python UV_CACHE_DIR=/tmp/uvc UV_LINK_MODE=copy
[ -x $F/bin/uv ] || curl -sSfL https://astral.sh/uv/install.sh | env UV_NO_MODIFY_PATH=1 sh > /dev/null 2>&1; U=$F/bin/uv
$U python install 3.13.18 2>&1 | tail -n 1 || $U python install 3.13 2>&1 | tail -n 1
$U venv -q --python 3.13 $F/mpenv; $U venv -q --python 3.13 $F/bpyenv
($U pip install -q --python $F/mpenv/bin/python mediapipe==1.5.0 numpy==2.5.5 scipy==1.18.1 opencv-python-headless==5.1.0.95 opencv-contrib-python==5.1.0.95 pillow==13.0.0 matplotlib==3.11.2 onnxruntime==1.32.0 && say "mediapipe") &
($U pip install -q --python $F/bpyenv/bin/python bpy==5.2.3 numpy==2.5.5 pillow==13.0.0 xatlas==0.0.11 zstandard==0.25.0 || $U pip install -q --python $F/bpyenv/bin/python --extra-index-url https://download.blender.org/pypi/ bpy==5.2.3 numpy==2.5.5 pillow==13.0.0 xatlas==0.0.11 zstandard==0.25.0; say "Blender's module") &
(cd $F/deps && echo '{"name":"deps","private":true,"dependencies":{"@gltf-transform/core":"4.5.1","@gltf-transform/extensions":"4.5.1","@gltf-transform/functions":"4.5.1","meshoptimizer":"1.3.0","sharp":"0.35.5"}}' > package.json && npm i --no-audit --no-fund --loglevel=error > npm.log 2>&1; say "node pieces") &
(curl -sSf -o $F/mpmodels/face_landmarker.task https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task; echo "64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff  $F/mpmodels/face_landmarker.task" | sha256sum -c - ) &
wait; echo 'export PATH=/root/faceenv/mpenv/bin:/workspace/node/bin:$PATH OMP_NUM_THREADS=${OMP_NUM_THREADS:-2} OPENBLAS_NUM_THREADS=${OPENBLAS_NUM_THREADS:-2}' > $F/on.sh; link
$F/mpenv/bin/python -c "import mediapipe,numpy,scipy,cv2,PIL; print('mediapipe',mediapipe.__version__,'numpy',numpy.__version__,'scipy',scipy.__version__,'cv2',cv2.__version__)"; $F/bpyenv/bin/python -c "import bpy; print('blender',bpy.app.version_string)"; ls $F/deps/node_modules | wc -l
touch $F/ok; tar -I 'zstd -T0 -6' -cf $T.part -C /root faceenv && mv $T.part $T; say "made and packed: $(du -m $T | cut -f1) MB"
