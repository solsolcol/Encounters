import sys; sys.path.insert(0,'port'); from lib import *
G={'browIn':['browInnerUp'],'browOut':['browOuterUpLeft','browOuterUpRight'],'browDown':['browDownLeft','browDownRight'],'squint':['eyeSquintLeft','eyeSquintRight'],'eyeWide':['eyeWideLeft','eyeWideRight'],'blink':['eyeBlinkLeft','eyeBlinkRight'],'cheekSq':['cheekSquintLeft','cheekSquintRight'],'sneer':['noseSneerLeft','noseSneerRight'],'puff':['cheekPuff'],'smile':['mouthSmileLeft','mouthSmileRight'],'frown':['mouthFrownLeft','mouthFrownRight'],'dimple':['mouthDimpleLeft','mouthDimpleRight'],'stretch':['mouthStretchLeft','mouthStretchRight'],'press':['mouthPressLeft','mouthPressRight'],'jaw':['jawOpen'],'funnel':['mouthFunnel'],'pucker':['mouthPucker'],'shrugLo':['mouthShrugLower'],'rollLo':['mouthRollLower'],'rollUp':['mouthRollUpper'],'upperUp':['mouthUpperUpLeft','mouthUpperUpRight'],'lowerDn':['mouthLowerDownLeft','mouthLowerDownRight'],'close':['mouthClose']}
for d in ('ship',):
    for key in sys.argv[1:]:
        f=f'out/{d}/{key}.npz'
        if not os.path.exists(f): continue
        Z=np.load(f); W=Z['w']; N=[str(n) for n in Z['names']]; t=np.arange(len(W))/60; x=wav(key); T,P0=pitch(x); f0=np.interp(t,T,np.where(P0>0,P0,np.nan)); m=np.nanmedian(P0[P0>0]) if (P0>0).any() else 1; ev=loud(x,t); 
        st=(np.nan_to_num(np.log2(np.interp(t,T,np.where(P0>0,P0,m))/m))*2+ev/ev.max()); st=np.convolve(st,np.ones(9)/9,'same'); vo=ev>0.15*np.percentile(ev,95)
        o=[]
        for g,c in G.items():
            w=W[:,[N.index(q) for q in c]].mean(1); mv=np.percentile(w,95)-np.percentile(w,5); s=np.convolve(w,np.ones(9)/9,'same'); r=np.corrcoef(s[vo],st[vo])[0,1] if mv>0.01 and vo.sum()>20 else 0; o.append(f'{g} {np.median(w):.2f}~{mv:.2f}'+(f'({r:+.1f})' if g in('browIn','browOut','browDown') else ''))
        bl=W[:,[N.index('eyeBlinkLeft'),N.index('eyeBlinkRight')]].mean(1); n=((bl[1:]>0.4)&(bl[:-1]<=0.4)).sum(); print(f'{d} {key} {len(W)/60:.1f}s  blinks {n}  eyes move {(np.ptp(Z["eyes"][:,0]) if "eyes" in Z.files else 0):.1f}/{(np.ptp(Z["eyes"][:,1]) if "eyes" in Z.files else 0):.1f} deg | '+'  '.join(o))
