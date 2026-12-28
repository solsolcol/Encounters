"""read a meshopt GLB's skinned mesh by way of a plain dump (tools/posedump-like): arrays into an npz. Uses node to decode."""
import subprocess,sys,os,json,numpy as np
S='/tmp/claude-0/s/917798009212/scratchpad'; T=S+'/ag/body/tree'
JS=r'''
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; import fs from 'node:fs';
await MeshoptDecoder.ready; const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const [IN,OUT]=process.argv.slice(2); const doc=await io.read(IN), root=doc.getRoot(); const W=(n,a)=>fs.writeFileSync(OUT+'.'+n,Buffer.from(a.buffer,a.byteOffset,a.byteLength));
const nodes=root.listNodes(), PAR=new Map(); for(const n of nodes) for(const c of n.listChildren()) PAR.set(c,n);
const sk=root.listSkins()[0], J=sk.listJoints(); const meta={joints:J.map(j=>j.getName()),nodes:nodes.map(n=>({name:n.getName(),t:n.getTranslation(),r:n.getRotation(),s:n.getScale(),p:PAR.has(n)?nodes.indexOf(PAR.get(n)):-1})),jn:J.map(j=>nodes.indexOf(j)),takes:[]};
const f=(acc,k)=>{const N=acc.getCount(),o=new Float32Array(N*k),v=[];for(let i=0;i<N;i++){acc.getElement(i,v);for(let c=0;c<k;c++)o[i*k+c]=v[c];}return o;};
W('ibm',f(sk.getInverseBindMatrices(),16));
const prims=nodes.filter(n=>n.getMesh()&&n.getSkin()===sk).flatMap(n=>n.getMesh().listPrimitives()); meta.prims=prims.length; const p=prims[0];
W('pos',f(p.getAttribute('POSITION'),3));W('nrm',f(p.getAttribute('NORMAL'),3));W('uv',f(p.getAttribute('TEXCOORD_0'),2));W('w',f(p.getAttribute('WEIGHTS_0'),4)); {const a=p.getAttribute('JOINTS_0'),N=a.getCount(),o=new Uint16Array(N*4),v=[];for(let i=0;i<N;i++){a.getElement(i,v);for(let c=0;c<4;c++)o[i*4+c]=v[c];}W('j',o);} W('idx',Uint32Array.from(p.getIndices().getArray()));
meta.sem=p.listSemantics(); meta.targets=p.listTargets().length;
const tx=p.getMaterial().getBaseColorTexture(); if(tx) {fs.writeFileSync(OUT+'.img',tx.getImage()); meta.img=[tx.getMimeType(),tx.getSize()];}
let k=0; for(const a of root.listAnimations()){const ch=[];for(const c of a.listChannels()){const s=c.getSampler(),n=c.getTargetNode();if(!n)continue;const t=Float32Array.from(s.getInput().getArray()),d=c.getTargetPath()==='rotation'?4:3,o=f(s.getOutput(),d);W('t'+k,t);W('v'+k,o);ch.push({n:nodes.indexOf(n),path:c.getTargetPath(),k,d});k++;}meta.takes.push({name:a.getName(),ch});}
fs.writeFileSync(OUT+'.json',JSON.stringify(meta));
'''
def load(path):
    path=os.path.abspath(path); key=os.path.basename(path)[:-4]+'-'+str(int(os.path.getmtime(path)))+'-'+str(os.path.getsize(path)); D=S+'/ag/body/w/npz'; os.makedirs(D,exist_ok=True); o=f'{D}/{key}'
    if not os.path.exists(o+'.json'):
        js=T+'/tools/.dumpbody.mjs'; open(js,'w').write(JS); r=subprocess.run(['node',js,path,o],capture_output=True,text=True,cwd=T)
        if r.returncode: sys.exit(r.stderr)
    m=json.load(open(o+'.json')); g=lambda n,t,c:np.fromfile(o+'.'+n,t).reshape(-1,c) if c else np.fromfile(o+'.'+n,t)
    M={'meta':m,'pos':g('pos','<f4',3).astype(float),'nrm':g('nrm','<f4',3).astype(float),'uv':g('uv','<f4',2).astype(float),'w':g('w','<f4',4).astype(float),'j':g('j','<u2',4).astype(int),'idx':g('idx','<u4',3).astype(int),'ibm':g('ibm','<f4',16).astype(float).reshape(-1,4,4).transpose(0,2,1),'joints':m['joints'],'img':o+'.img','o':o}
    return M
def q2m(q):
    x,y,z,w=q; n=(x*x+y*y+z*z+w*w)**.5; x,y,z,w=x/n,y/n,z/n,w/n
    return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def slerp(a,b,u):
    d=np.dot(a,b); b=-b if d<0 else b; d=abs(d)
    if d>0.9995: r=a+(b-a)*u; return r/np.linalg.norm(r)
    th=np.arccos(min(1,d)); return (np.sin((1-u)*th)*a+np.sin(u*th)*b)/np.sin(th)
def pose(M,take=None,t=0.0):
    """joint matrices (world * inverse bind) for a take at t; None: as modelled"""
    m=M['meta']; nd=m['nodes']; loc=[[np.array(n['t'],float),np.array(n['r'],float),np.array(n['s'],float)] for n in nd]
    if take:
        T=[x for x in m['takes'] if x['name']==take]
        if not T: raise SystemExit('no take '+take+' in '+str([x['name'] for x in m['takes']]))
        for c in T[0]['ch']:
            tt=np.fromfile(M['o']+f".t{c['k']}",'<f4'); v=np.fromfile(M['o']+f".v{c['k']}",'<f4').reshape(-1,c['d']).astype(float)
            i=min(max(np.searchsorted(tt,t)-1,0),max(len(tt)-2,0)); u=0 if len(tt)<2 else min(1,max(0,(t-tt[i])/max(1e-9,tt[i+1]-tt[i]))); a,b=v[i],v[min(i+1,len(v)-1)]
            if c['path']=='rotation': loc[c['n']][1]=slerp(a/np.linalg.norm(a),b/np.linalg.norm(b),u)
            elif c['path']=='translation': loc[c['n']][0]=a+(b-a)*u
            else: loc[c['n']][2]=a+(b-a)*u
    W=[None]*len(nd)
    def w(i):
        if W[i] is None:
            L=np.eye(4); L[:3,:3]=q2m(loc[i][1])*loc[i][2]; L[:3,3]=loc[i][0]; p=nd[i]['p']; W[i]=L if p<0 else w(p)@L
        return W[i]
    G=np.array([w(i) for i in m['jn']]); return G@M['ibm'],G
def dur(M,take):
    T=[x for x in M['meta']['takes'] if x['name']==take][0]; return max(np.fromfile(M['o']+f".t{c['k']}",'<f4')[-1] for c in T['ch'])
def skin(M,B,pos=None,nrm=None):
    P=M['pos'] if pos is None else pos; h=np.c_[P,np.ones(len(P))]; X=np.einsum('nk,nkij->nij',M['w'],B[M['j']]); out=np.einsum('nij,nj->ni',X[:,:3],h)
    if nrm is None: return out
    n=np.einsum('nij,nj->ni',X[:,:3,:3],nrm); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; return out,n
