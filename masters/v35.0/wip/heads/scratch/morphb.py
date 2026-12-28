import json,struct,sys
U=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/used9.json')); K=dict(ryan='p54ryanhf',lily='p53lilyhf',rose='p54rosehf',benny='p54bennyhf',jason='p54jasonhf',meiling='p54meilinghf',desmond='p53desmondhf',mala='p4malahf',ravi='p4ravihf'); T=[0,0,0]
for n,f in K.items():
    b=open('assets/%s.glb'%f,'rb').read(); m=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+m]); V=J['bufferViews']; A=J['accessors']; pl=lambda a: (lambda v: v.get('extensions',{}).get('EXT_meshopt_compression',v)['byteLength'])(V[A[a]['bufferView']])
    M={x['name']:x for x in J['meshes']}; F=M['face']; nm=F['extras']['targetNames']; sz={k:sum(pl(a) for a in t.values()) for k,t in zip(nm,F['primitives'][0]['targets'])}; tot=sum(sz.values()); D={k:(mx,c) for k,mx,c in U[n]}
    low=[k for k in nm if D[k][0]<0.03]; low6=[k for k in nm if D[k][0]<0.06]; s=sum(sz[k] for k in low); s6=sum(sz[k] for k in low6); Mo=M['mouth']; mt=sum(sum(pl(a) for a in t.values()) for t in Mo['primitives'][0]['targets'])
    print('%-8s file %.2f MB, movements %.2f, never asked for %.2f (%d), under 0.06 %.2f (%d); the mouth\'s %.2f (%d); sheets %s'%(n,len(b)/1e6,tot/1e6,s/1e6,len(low),s6/1e6,len(low6),mt/1e6,len(Mo['primitives'][0]['targets']),' '.join('%s %.2f'%(i.get('name'),V[i['bufferView']]['byteLength']/1e6) for i in J['images']))); T[0]+=len(b)/1e6; T[1]+=s/1e6; T[2]+=s6/1e6
print(T)
