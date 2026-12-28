# my tree's big source files (never written by me) made one with MAIN's same files: room on the disk given back, not a byte changed
import os, filecmp
A='/tmp/claude-0/s/917798009212/scratchpad/ag/road/tree/masters'; B='/home/user/Encounters/masters'; n=s=0
for d,_,fs in os.walk(A):
    for f in fs:
        p=os.path.join(d,f)
        if os.path.islink(p): continue
        st=os.stat(p)
        if st.st_size<200000 or st.st_nlink>1 or not f.lower().endswith(('.mp3','.wav','.ogg','.glb','.png','.jpg','.jpeg','.webp','.xlsx','.zip','.fbx','.npz','.npy','.bin','.gz','.tgz','.mp4','.flac','.m4a','.json')): continue
        q=os.path.join(B,os.path.relpath(p,A))
        if not os.path.isfile(q) or os.stat(q).st_size!=st.st_size or os.stat(q).st_dev!=st.st_dev or not filecmp.cmp(p,q,shallow=False): continue
        t=p+'.lnk~'; os.link(q,t); os.replace(t,p); n+=1; s+=st.st_size
print(n,'files,',round(s/1e6),'MB given back')
