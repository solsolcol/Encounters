# glb.py : every model file a chapter names, read without a library: triangles, points, bones, whether it is a person (skin with a head), takes, movements of the face (morphs), pictures (size). Written as JSON { key: {...} }
import json,struct,sys,os,io
R='/home/user/Encounters/'; S=json.load(open(sys.argv[1])); keys={}
for ch,d in S.items():
    for k,f,b in d['assets']: keys[k]=f
def rd(f):
    with open(f,'rb') as h:
        m,v,l=struct.unpack('<4sII',h.read(12))
        if m!=b'glTF': return None,None,0
        n,t=struct.unpack('<II',h.read(8)); J=json.loads(h.read(n)); off=20+n
    return J,off,l
def size(img,J,f,off):
    bv=J['bufferViews'][img['bufferView']]
    with open(f,'rb') as h:
        h.seek(off+8+bv.get('byteOffset',0)); b=h.read(min(bv['byteLength'],65536))
    if b[:4]==b'RIFF':
        t=b[12:16]
        if t==b'VP8X': return 1+int.from_bytes(b[24:27],'little'),1+int.from_bytes(b[27:30],'little')
        if t==b'VP8L': q=int.from_bytes(b[21:25],'little'); return (q&0x3FFF)+1,((q>>14)&0x3FFF)+1
        if t==b'VP8 ': return int.from_bytes(b[26:28],'little')&0x3FFF,int.from_bytes(b[28:30],'little')&0x3FFF
    if b[:8]==b'\x89PNG\r\n\x1a\n': return struct.unpack('>II',b[16:24])
    i=2
    while i<len(b)-9:
        if b[i]!=0xFF: i+=1; continue
        m=b[i+1]
        if 0xC0<=m<=0xCF and m not in (0xC4,0xC8,0xCC): h_,w=struct.unpack('>HH',b[i+5:i+9]); return w,h_
        i+=2+struct.unpack('>H',b[i+2:i+4])[0]
    return 0,0
O={}
for k,f in sorted(keys.items()):
    p=R+f
    if not f.endswith('.glb') or not os.path.exists(p): O[k]={'file':f,'kb':os.path.getsize(p)//1024 if os.path.exists(p) else -1}; continue
    J,off,l=rd(p); A=J.get('accessors',[]); tri=pts=0; morph=set(); mt=0
    inst={}
    for n in J.get('nodes',[]):
        if 'mesh' in n: inst[n['mesh']]=inst.get(n['mesh'],0)+1
    for i,m in enumerate(J.get('meshes',[])):
        for q in m['primitives']:
            at=q['attributes'].get('POSITION'); pc=A[at]['count'] if at is not None else 0; c=A[q['indices']]['count'] if 'indices' in q else pc; tri+=c//3*max(1,inst.get(i,1)); pts+=pc; mt=max(mt,len(q.get('targets',[])))
        for t in (m.get('extras') or {}).get('targetNames',[]) if isinstance(m.get('extras'),dict) else []: morph.add(t)
    sk=J.get('skins',[]); J0=[J['nodes'][j].get('name','') for j in (sk[0]['joints'] if sk else [])]; im=[]
    for g in J.get('images',[]):
        if 'bufferView' in g: im.append(size(g,J,p,off))
    fing=sum(1 for j in J0 if any(w in j for w in ('Thumb','Index','Middle','Ring','Pinky')))
    def dur(a): return max([A[s['input']].get('max',[0])[0] for s in a['samplers']] or [0])
    O[k]={'file':f,'kb':l//1024,'tri':tri,'pts':pts,'bones':len(J0),'fingers':fing,'head':any('head' in j.lower() for j in J0),'jaw':any('jaw' in j.lower() for j in J0),'takes':[[a.get('name','?'),round(dur(a),1)] for a in J.get('animations',[])],'morphs':sorted(morph) if len(morph)<12 else len(morph),'mt':mt,'pics':im,'mats':len(J.get('materials',[]))}
json.dump(O,open(sys.argv[2],'w'))
for k,o in O.items():
    if o.get('bones',0)>12: print(k.ljust(14),o['file'].ljust(30),str(o['kb']).rjust(6),'KB',str(o['tri']).rjust(7),'tri',str(o['bones']).rjust(3),'bones',str(o['fingers']).rjust(2),'fingers','jaw' if o['jaw'] else '   ',str(len(o['takes'])).rjust(2),'takes','morphs',o['mt'],'pics',o['pics'][:3])
