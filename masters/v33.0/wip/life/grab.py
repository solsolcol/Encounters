import sys,json,base64,re; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'; sys.path.insert(0,S); from hot import *
def track():
    r=put('life',"""(()=>{ const C=F1.curFilm,o=[],P=new THREE.Vector3(),Q=new THREE.Quaternion(),a0=camera.aspect; camera.aspect=390/844; for(let t=0;t<44;t+=0.25){ C.frame(t); camera.updateMatrixWorld(true); camera.getWorldPosition(P); camera.getWorldQuaternion(Q); o.push([t,P.x-LOB.x,P.y,P.z,Q.x,Q.y,Q.z,Q.w,camera.fov,390/844].map(v=>+v.toFixed(4))); } camera.aspect=a0; camera.updateProjectionMatrix(); return JSON.stringify({o}); })()""",110)
    v=json.loads(r[r.index('"'):].strip()); d=json.loads(v) if isinstance(v,str) else v; d=json.loads(d) if isinstance(d,str) else d; json.dump(d,open(S+'/ag/life/w/lens-p.json','w')); print('phone track',len(d['o']),d['o'][62])
def shot(t,w,h,out,sub=None):
    crop=json.dumps(sub or [0,0,1,1])
    r=put('life',"""(()=>{ const C=F1.curFilm,R=window.__enc.renderer,sz=new THREE.Vector2(),a0=camera.aspect,pr=R.getPixelRatio(); R.getSize(sz); R.setPixelRatio(1); R.setSize(%d,%d,false); camera.aspect=%d/%d; C.frame(%f); try { worldTick(0.016); } catch(e) {} camera.updateProjectionMatrix(); R.setRenderTarget(null); R.render(window.__enc.scene||scene,camera); const c=document.createElement('canvas'),k=%s; c.width=Math.round(%d*(k[2]-k[0])); c.height=Math.round(%d*(k[3]-k[1])); c.getContext('2d').drawImage(R.domElement,-%d*k[0],-%d*k[1]); const u=c.toDataURL('image/jpeg',0.86); R.setPixelRatio(pr); R.setSize(sz.x,sz.y,false); camera.aspect=a0; camera.updateProjectionMatrix(); return u; })()"""%(w,h,w,h,t,crop,w,h,w,h),110)
    m=re.search(r'base64,([A-Za-z0-9+/=]+)',r); 
    if not m: print(r[-300:]); return
    open(out,'wb').write(base64.b64decode(m.group(1))); print(out.split('/')[-1],len(m.group(1)))
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a=='track': track()
        else: t,w,h,o=a.split(':')[:4]; shot(float(t),int(w),int(h),o)
