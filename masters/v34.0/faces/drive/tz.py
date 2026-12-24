# tz.py: read a PyTorch weights file with no PyTorch: its pickle opened with a reader that knows only tensors, dictionaries and numbers (nothing in it can run)
import zipfile,pickle,numpy as np,io,collections
DT={'FloatStorage':np.float32,'HalfStorage':np.float16,'LongStorage':np.int64,'IntStorage':np.int32,'DoubleStorage':np.float64,'BoolStorage':np.bool_,'ByteStorage':np.uint8}
def load(p):
    z=zipfile.ZipFile(p); root=z.namelist()[0].split('/')[0]
    class St: pass
    def reb(st,off,size,stride,*a):
        a=st[off:]; 
        if len(size)==0: return a[0].copy()
        s=[i*a.itemsize for i in stride]; return np.lib.stride_tricks.as_strided(a,size,s).copy()
    class U(pickle.Unpickler):
        def find_class(s,m,n):
            if (m,n)==('torch._utils','_rebuild_tensor_v2'): return reb
            if (m,n)==('torch._utils','_rebuild_parameter'): return lambda t,*a: t
            if (m,n)==('collections','OrderedDict'): return collections.OrderedDict
            if m=='torch' and n in DT: return n
            return lambda *a,**k: None
        def persistent_load(s,pid): _,t,key,_,n=pid; return np.frombuffer(z.read(f'{root}/data/{key}'),DT[t])
    return U(io.BytesIO(z.read(f'{root}/data.pkl'))).load()
if __name__=='__main__':
    import sys; d=load(sys.argv[1]); print(type(d), list(d.keys())[:10]); s=d.get('state_dict',d); 
    for k,v in s.items(): print(k,getattr(v,'shape',v))
