# score.py · THE OPENING'S SCORE, LAID TO ITS CUT (1 Jan 2027, his R438: "Maybe even the music has to be redone to fit the storytelling well. Except for the end part where the store music kicks in. That stays the same."). Two recordings made for it (ElevenLabs Music v2.5, the prompts in README.md): raw/under_a.mp3, one low D and a high note that leans and stops; raw/score_c.mp3, 66 s in D minor for strings, a felt piano and a plucked pulse, which thins to one held note.
# BEATS are the film's own (docs/telling/e3c3-opening.md): change them there and here together.
import subprocess, numpy as np
R='/home/user/Encounters/'; H=R+'masters/up/e3c3/opening/raw/'; SR=48000; END=87.4
B=dict(lift=5.0, down=12.6, out=15.8, whole=18.8, walks=26.2, rings=26.6, call=30.9, over=49.6, arcade=55.4, hall=60.6, corridor=65.0, glass=70.8, eyes=74.6, lift2=75.0, down2=77.8, room=79.9, fade=85.5, black=87.0)
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(np.float64).copy()
def band(x,lo,hi):      # (a soft-shouldered filter, the whole of it at once)
    F=np.fft.rfft(x,axis=0); f=np.fft.rfftfreq(len(x),1/SR)[:,None]; g=1/(1+(f/hi)**6)*(1/(1+(lo/np.maximum(f,1e-3))**6) if lo else 1); return np.fft.irfft(F*g,len(x),axis=0)
n=int(END*SR); T=np.arange(n)/SR; out=np.zeros((n,2))
def put(x,at,keys):     # keys: [film second, dB]; straight lines between them, silence before the first and after the last
    a=int(round(at*SR)); i0=max(0,a); i1=min(n,a+len(x)); t=T[i0:i1]; k=np.array(keys,float); g=10**(np.interp(t,k[:,0],k[:,1])/20)*((t>=k[0,0])&(t<=k[-1,0])); out[i0:i1]+=x[i0-a:i1-a]*g[:,None]
U=rd(H+'under_a.mp3'); S=rd(H+'score_c.mp3'); STOP=14.3
low=band(U,0,780); high=U-band(U,0,900); low=low+0.5*np.tanh(low*9)*np.abs(low).max()      # (driven a little: its own overtones, or a phone's speaker plays nothing of a note of 73 Hz)
# 1 · the bus: the low note; with the finger the high one, leaning up with the hand; and both stop as he has it down
at=B['down']-STOP; put(low,at,[[0,-60],[1.6,-16],[B['down']+.2,-14],[B['out']+1.0,-16],[B['out']+2.6,-60]]); put(high,at,[[B['lift']-.5,-50],[B['lift']+1.6,-12],[B['down']-1.0,-7],[B['down']+.15,-8],[B['down']+.35,-60]])
# 2 · the street, the call, the crossing, the arcade, the hall; it thins down the corridor
put(S,B['out']-2.6,[[B['out']-2.6,-26],[B['out'],6],[B['whole'],11],[B['whole']+3,13],[B['walks'],13],[B['rings']+1,10],[B['call'],3],[B['over']-.8,4],[B['over']+1.2,14],[B['arcade'],13],[B['arcade']+.8,8],[B['hall'],10],[B['corridor'],11],[B['glass']-3,15],[B['glass'],19],[B['eyes'],16],[B['down2'],0],[B['room'],-60]])
# 3 · outside the glass: the same high note, the same stop
put(high,B['down2']-STOP,[[B['glass']+.4,-60],[B['eyes'],-16],[B['lift2']+1.2,-9],[B['down2']-.1,-7],[B['down2']+.1,-60]]); put(low,B['down2']-STOP,[[B['glass'],-60],[B['eyes'],-18],[B['down2']+.3,-15],[B['down2']+2.5,-60]])
# 4 · the room, under his last words: that low note alone, held (its dying away evened out and gone round)
a,b=int(15.2*SR),int(20.2*SR); q=band(U[a:b],0,900); e=np.sqrt(np.convolve((q**2).mean(1),np.ones(SR//2)/(SR//2),'same'))+1e-5; q/=e[:,None]; q=q[SR//3:-SR//3]*10**(-26/20); q=q+0.5*np.tanh(q*14)*np.abs(q).max(); X=int(1.2*SR); m=len(q)-X; held=np.zeros((int(11*SR),2)); w=np.sin(np.linspace(0,np.pi/2,X))[:,None]; i=0
while i<len(held):
    p=q.copy(); p[:X]*=w; p[-X:]*=w[::-1]; k=min(len(p),len(held)-i); held[i:i+k]+=p[:k]; i+=m
put(held,B['down2']-.4,[[B['down2']-.4,-50],[B['down2']+1.6,0],[B['fade'],0],[B['black'],-50]])
out*=10**(-3/20)/np.abs(out).max(); w='/tmp/e3film4.wav'
db=lambda a,b: 20*np.log10(np.sqrt((out[int(a*SR):int(b*SR)]**2).mean())+1e-9)
print('each part, dB:',' '.join('%s %.0f'%(k,db(x,y)) for k,x,y in (('bus',1,5),('the hand',6,12),('stares',12.9,15),('the building',19,26),('walks',26,30.4),('the call',31,48.5),('crossing',50,55),('arcade',55.5,60),('hall',60.5,64.5),('corridor',65,70),('glass',71,74),('his eyes',74.5,77.5),('the room',79.5,85))))
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',w],input=out.astype(np.float32).tobytes(),check=True)
def pk(p): r=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32); return 20*np.log10(np.abs(r).max()),len(r)/2/48000
for o,args in ((R+'assets/audio/e3film4.mp3',['-c:a','libmp3lame','-b:a','128k','-ar','44100']),(R+'assets/audio-opus/e3film4.ogg',['-c:a','libopus','-b:a','96k','-ar','48000'])):
    g=0.0
    for _ in range(2): subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af','volume=%.2fdB'%g,'-map_metadata','-1',*args,o],check=True); p,d=pk(o); g+=-3-p
    print(o.split('assets/')[1],'peak %.1f'%p,'%.2f s'%d)
