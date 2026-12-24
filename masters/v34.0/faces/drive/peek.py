import onnxruntime as ort, numpy as np, time, sys, resource
so=ort.SessionOptions(); so.intra_op_num_threads=2; so.log_severity_level=3
H='src/hf/'
for p in ('v3/network.onnx','james/network.onnx'):
    t=time.time(); S=ort.InferenceSession(H+p,so,providers=['CPUExecutionProvider']); print(p,'loaded %.1fs'%(time.time()-t))
    for i in S.get_inputs(): print('  in ',i.name,i.shape,i.type)
    for i in S.get_outputs(): print('  out',i.name,i.shape,i.type)
for f in ('v3/model_data_Claire.npz','v3/bs_skin_Claire.npz','v3/bs_tongue_Claire.npz','james/model_data.npz','james/implicit_emo_db.npz','james/bs_skin.npz'):
    Z=np.load(H+f,allow_pickle=False); print(f)
    for k in Z.files[:70]:
        a=Z[k]; print('    ',k,a.shape,a.dtype, a if a.size<8 else '')
print('peak MB',resource.getrusage(resource.RUSAGE_SELF).ru_maxrss/1024)
