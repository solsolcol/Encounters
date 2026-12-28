#!/usr/bin/env python3
"""sweep.py · EVERY BROWSER ON THIS RENTED MACHINE IS ENDED, AT ONCE (MAIN, 25 Dec 2026, 05:18 UTC: 189 of 659 processes, and /proc went from 80 ms a process to 0.3). For the day the machine does not answer any more: card.py ends by itself whatever nobody owns, so this is needed only where card.py stands still too.
   python3 /root/enc/tools/farm/sweep.py            the browsers alone; a job in the middle of a page begins it once more by itself, the rest is asked again
It reads no command and calls no other program: a choking kernel answers one question in seconds."""
import os, signal, time
t, n, k, own = time.time(), 0, 0, {os.getpid(), 1}
for p in sorted((int(x) for x in os.listdir('/proc') if x.isdigit()), reverse=True):
    if p in own: continue
    try: c = open(f'/proc/{p}/comm').read().strip()
    except OSError: continue
    n += 1
    if c.startswith(('chrome', 'headless', 'lightpanda')):
        try: os.kill(p, signal.SIGKILL); k += 1
        except OSError: pass
    if n % 100 == 0: print(n, 'read,', k, 'ended,', round(time.time() - t, 1), 's', flush=True)
print('done:', n, 'read,', k, 'browser processes ended,', round(time.time() - t, 1), 's', flush=True)
