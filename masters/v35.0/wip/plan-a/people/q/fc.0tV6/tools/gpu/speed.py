#!/usr/bin/env python3
"""speed.py · IS THE MACHINE JUST RENTED A QUICK ONE? (25 Dec 2026, after a night on a slow one.) The first thing asked of a rented machine, before anything is set up on it: two machines of the same name, price and card stand on different hosts.
     python3 speed.py        five seconds, needs nothing: one core's plain work, all of them at once, how many files it answers for in a second, how long a program takes to start
Measured that day, one core's work: the first machine 948 (3.58 GHz), the one of 32 cores 529 (2.72 GHz: a chapter's walk 330 seconds, every page in its crowd a crawl), the one that took its place 854 (2.97 GHz: the same walk 20 seconds). ONE UNDER 700 IS GIVEN BACK AT ONCE. Quick cores are what our work needs, not many of them."""
import multiprocessing as mp, os, time
def spin(q, T):
    t = time.time(); n = 0; x = 1
    while time.time() - t < T:
        for _ in range(20000): x = (x * 1103515245 + 12345) & 0x7fffffff
        n += 1
    q.put(n)
def files(q, T):
    t = time.time(); n = 0; me = os.path.abspath(__file__)
    while time.time() - t < T:
        for _ in range(50): os.stat(me)
        n += 50
    q.put(n)
def many(f, k, T=1.5):
    q = mp.Queue(); P = [mp.Process(target=f, args=(q, T)) for _ in range(k)]; [p.start() for p in P]; s = sum(q.get() for _ in P); [p.join() for p in P]; return s
if __name__ == '__main__':
    n = os.cpu_count(); a = many(spin, 1); b = many(spin, n); c = many(files, 1); d = many(files, n); t = time.time(); [os.system('true') for _ in range(20)]; t = (time.time() - t) * 50; mhz = next((l.split(':')[1].strip() for l in open('/proc/cpuinfo') if 'MHz' in l), '?')
    print(f'{"QUICK, IT STAYS" if a >= 700 else "SLOW: GIVE IT BACK AT ONCE"}: one core {a} (under 700 is slow), all {n} at once {b / a:.1f} cores\' worth; files answered for a second: one asking {c / 1.5:.0f}, all {d / 1.5:.0f}; a program begins in {t:.1f} ms; {mhz} MHz')
