set -e
/home/user/mpenv/bin/python lab.py raw 0.05 > /dev/null; cp raw/lab.npz raw/labA.npz; /home/user/mpenv/bin/python lab.py raw 0.012 > /dev/null
/home/user/mpenv/bin/python - <<'E'
import numpy as np
a=dict(np.load('raw/labA.npz')); b=dict(np.load('raw/lab.npz')); a['hem_ids'],a['hem_lab']=b['hem_ids'],b['hem_lab']; np.savez('raw/lab.npz',**a)
E
