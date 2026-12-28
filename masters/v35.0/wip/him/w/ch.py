import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/him/t2/tools/face/voice')
import say, numpy as np
from net import wav
x=wav('/tmp/claude-0/s/917798009212/scratchpad/ag/him/t2/assets/audio/u53chant.mp3'); L=say.lay('',x[:int(16000*12)]); P=L['p']; print(len(x)/16000, len(P), ' '.join('%s%.1f'%(q['p'],q['t']) for q in P[:70]))
