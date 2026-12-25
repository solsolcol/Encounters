# piece.py <seconds allowed> <command...> : runs one small job gently, says its peak memory and its time, stops it past its time or past 600 MB
import subprocess, sys, time, os
lim=float(sys.argv[1]); e=dict(os.environ,OMP_NUM_THREADS='2',OPENBLAS_NUM_THREADS='2'); t=time.time(); p=subprocess.Popen(['nice','-n','15']+sys.argv[2:],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,env=e); pk=0
while p.poll() is None:
    try: pk=max(pk,int([l for l in open(f'/proc/{p.pid}/status') if l.startswith('VmRSS')][0].split()[1])//1024)
    except Exception: pass
    if time.time()-t>lim or pk>600: p.kill(); print('STOPPED',pk,'MB'); break
    time.sleep(0.4)
print((p.stdout.read() or b'').decode().strip()[-160:],'| peak',pk,'MB |',round(time.time()-t),'s | code',p.returncode)
