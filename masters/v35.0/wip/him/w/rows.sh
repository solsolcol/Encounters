#!/bin/bash
# his spoken lines in e5c4's films, their words laid on the takes
cd /home/user/phmodel; [ -s model_quantized.onnx ] || curl -sS -m 600 -L -o m.part "https://huggingface.co/onnx-community/wav2vec2-lv-60-espeak-cv-ft-ONNX/resolve/main/onnx/model_quantized.onnx" && [ -s m.part ] && mv m.part model_quantized.onnx; ls -la /home/user/phmodel
cd /tmp/claude-0/s/917798009212/scratchpad/ag/him/tree
/home/user/mpenv/bin/python tools/face/voice/wordrows.py /tmp/claude-0/s/917798009212/scratchpad/ag/him/w/zv54-rows.json zv54o2 zv54o4 zv54f1 zv54f2 zv54f4 zv54f7 zv54A1 zv54A2 zv54A3 zv54A5 zv54A7 zv54A8 zv54A10 zv54A11 zv54A12 zv54B1 zv54B4 zv54B5 zv54B6 zv54B7 zv54C1 zv54C2 zv54C3 zv54C6 zv54C7 zv54D1 zv54D2 zv54D4 zv54D5 zv54D7
echo ROWS_EXIT $?
