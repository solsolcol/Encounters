import json,os,time,sys
S=__import__('os').environ['LABHOME']+'/'
def ask(lab,k,c,T=90):
    L=S+'lab/'+lab+'/'; f=L+'out/'+k+'.txt'
    if os.path.exists(f): os.unlink(f)
    open(L+'in/.'+k,'w').write(json.dumps(c)); os.rename(L+'in/.'+k,L+'in/'+k+'.json'); t0=time.time()
    while not os.path.exists(f) and time.time()-t0<T: time.sleep(.2)
    time.sleep(.15); return open(f).read() if os.path.exists(f) else 'not yet'
