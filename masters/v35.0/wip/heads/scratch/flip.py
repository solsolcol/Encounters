import json,struct,subprocess,sys,numpy as np
# the face's points and movements out of an opened file, by node
js='''
import fs from 'node:fs'; import { createRequire } from 'node:module'; const R = createRequire('/home/user/deps/node_modules/x.js'), { NodeIO } = R('@gltf-transform/core'), { ALL_EXTENSIONS } = R('@gltf-transform/extensions'), { MeshoptDecoder } = R('meshoptimizer'); await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }), d = await io.read(process.argv[2]); const out = process.argv[3];
for (const nm of ['face','mouth']) { const n = d.getRoot().listNodes().find(n => n.getMesh() && n.getMesh().getName() === nm), p = n.getMesh().listPrimitives()[0], P = p.getAttribute('POSITION'), N = P.getCount(), v = [], get = (a) => { const o = new Float32Array(N * 3); for (let i = 0; i < N; i++) { a.getElement(i, v); o.set(v, i * 3); } return o; }; fs.writeFileSync(out + '.' + nm + '.pos', Buffer.from(get(P).buffer)); fs.writeFileSync(out + '.' + nm + '.idx', Buffer.from(Uint32Array.from(p.getIndices().getArray()).buffer)); const T = p.listTargets(); fs.writeFileSync(out + '.' + nm + '.tg', Buffer.concat(T.map(t => Buffer.from(get(t.getAttribute('POSITION')).buffer)))); fs.writeFileSync(out + '.' + nm + '.json', JSON.stringify({ names: n.getMesh().getExtras().targetNames, T: T.length, N })); }
'''
import os,tempfile; FL=tempfile.mkdtemp()+'/fl'; open('/tmp/fl.mjs','w').write(js)
def load(f):
    subprocess.run(['node','/tmp/fl.mjs',f,FL],check=True); r={}
    for nm in ('face','mouth'):
        J=json.load(open(FL+'.%s.json'%nm)); N=J['N']; r[nm]=(np.fromfile(FL+'.%s.pos'%nm,np.float32).reshape(-1,3),np.fromfile(FL+'.%s.idx'%nm,np.uint32).reshape(-1,3),np.fromfile(FL+'.%s.tg'%nm,np.float32).reshape(J['T'],N,3),J['names'])
    return r
if __name__=='__main__':
    r=load(sys.argv[1]); P,T,G,names=r['face']; M=r['mouth'][0]; c=(M.min(0)+M.max(0))/2; hw=(M[:,0].max()-M[:,0].min())/2; mm=24.0/hw; print('mouth centre',c,'half width',hw,'mm a unit about %.1f'%mm)
    L=(P-c)*mm; q=L[T].mean(1); z=(np.abs(q[:,0])<22)&(q[:,1]<-8)&(q[:,1]>-45)&(q[:,2]>-15); t=T[z]; nrm=lambda X: np.cross(X[t[:,1]]-X[t[:,0]],X[t[:,2]]-X[t[:,0]]); n0=nrm(P); 
    vn=np.zeros_like(P); nn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); [np.add.at(vn,T[:,k],nn) for k in range(3)]
    def turned(w):
        X=P.copy()
        for n,k in w.items():
            for m in ([n] if n in names else [n+'Left',n+'Right']):
                if m in names: X=X+k*G[names.index(m)]
        a=nrm(X); f=(a*n0).sum(1)<0; ar=np.linalg.norm(a,axis=1)/2*mm*mm; fr=(a[:,2]<0)&(n0[:,2]>0); return ar[f].sum(), ar[fr].sum(), (q[z][fr].mean(0).round(1) if fr.any() else None)
    R=sorted([(turned({n:1.0})[1],n) for n in names],reverse=True)[:14]; print('one movement whole, square millimetres of the chin that then face back:',[(n,round(float(a),1)) for a,n in R])
    for w in ({'mouthShrugLower':.5},{'mouthShrugLower':.5,'mouthFrown':.4},{'mouthRollLower':.5,'mouthShrugLower':.3},{'mouthPress':.6,'mouthShrugLower':.3,'mouthFrown':.3},{'mouthSmile':-.25},{'mouthSmile':-.25,'mouthShrugLower':.3,'mouthFrown':.35},{'mouthSmile':-.25,'mouthFrown':.35,'mouthRollLower':.2}): print(w,[round(float(v),1) if not hasattr(v,'shape') or v.shape==() else v for v in turned(w)])
