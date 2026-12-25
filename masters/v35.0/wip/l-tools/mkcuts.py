# the tables, by hand from each chapter's own headings (line numbers only here, to pick the words): the words each part begins with are taken from the file
import json, os
R='/home/user/Encounters/'; T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/masters/up/'
P={
'ch1':'1 head,105 world,225 light,295 world_offering,477 play_pile,679 world_trees,774 world_prologue,1608 play,1794 endings,2104 films',
'ch2':'1 head,147 world,341 light,377 world_bed,728 people,927 world_altar,1068 play,1379 world_models,1602 world_paint,1656 films,1780 endings',
'ch3':'1 head,218 world,515 world_tent,1008 people,1445 cast,2093 world_weather,2160 play,2788 world_paint,2911 films,3131 endings',
'ch4':'1 head,147 world,524 light,573 world_things,898 world_memory,1226 play,1590 world_paint,1633 films,1737 endings',
'ch5':'1 head,131 world,518 light,579 world_things,908 cast,1165 play,1603 world_paint,1646 films,1963 endings',
'e2c1':'1 head,191 sounds,209 world,576 world_beds,833 light,919 world_camp,1165 world_films,2111 cast,3064 play,4302 play_frame,4852 world_paint,5123 films,5356 endings',
'e2c2':'1 head,161 sounds,165 world,622 cast,740 world_outside,883 world_night,1182 cast_sleepers,1282 sounds_mix,1313 play,1634 world_paint,1764 films,1869 endings',
'e2c3':'1 head,132 sounds,136 world,326 cast,640 world_road,794 play,1262 films,1353 endings',
'e2c4':'1 head,277 sounds,294 light,349 world,648 light_lamps,751 cast,1059 world_tonner,1120 play,1826 play_confusion,2385 play_frame,2735 films,2890 endings',
'e2c5':'1 head,165 sounds,170 world,672 cast,897 play,1352 world_paint,1494 films,1589 endings',
'e3c1':'1 head,230 sounds,237 world,669 world_temple,1439 world_yard,2234 cast,2991 play,4126 world_films,4732 world_paint,5843 films,5958 endings',
'e3c2':'1 head,157 sounds,163 world,507 world_buddha,1188 cast,2040 play,2647 world_films,3487 world_paint,3766 films,3954 endings',
'e3c3':'1 head,281 sounds,305 world,488 world_shop,1643 people,2503 world_shrine,3464 light,3587 cast_shrine,3780 world_roar,4055 world_ends,4350 world_films,4883 play,5603 play_shrine,6038 play_frame,6667 films,7510 endings,8218 world_paint,8610 world_paint_shrine,8953 world_paint_road,9216 world_buses',
'e3c4':'1 head,196 sounds,213 world,386 world_yin,1283 people,1457 world_yin_alive,1570 world_temple,2120 world_shop,3357 play_shop_alive,3783 world_tray,4576 light,4594 play,4763 play_yin,5226 play_hanuman,5517 play_tray,6590 play_frame,6795 films_merit,7180 endings,8124 films_open,8373 play_life,8495 world_paint,9013 world_paint_temple,9236 world_paint_shop,9643 films,9714 world_paint_street,9979 world_paint_tray,10279 world_paint_ends,10545 endings_scenes,10705 films_intro',
'e3c5':'1 head,40 look,160 head_words,334 sounds,359 films_times,427 world,539 world_room,1195 world_shop,2554 play_offerings,3420 play_question,4156 cast,4375 world_temple,5393 films_counter,5799 cast_three,5870 play,6390 endings,7619 play_frame,8068 world_paint,8390 world_paint_ends,8657 world_paint_temple,9450 world_paint_shop,9811 films,10038 endings_scenes',
'e4c1':'1 head,44 look,119 films_times,144 head_words,330 sounds,391 world,582 world_sky,791 world_room,1790 world_compound,2813 world_films,4508 cast,5406 world_alive,5653 play,6587 play_frame,6638 sounds_beds,6691 play_resume,6788 films,7288 endings,7950 play_life,8090 world_paint,8541 world_paint_compound,8794 world_paint_films,9729 films_scenes,9835 endings_scenes',
}
for k,t in P.items():
    out='src/chapters/%s%s.js'%('' if k.startswith('ch') else k[:2]+'/',k); L=open(R+out,encoding='utf-8').read().split('\n'); text='\n'.join(L); order=[]; cuts={}
    end=[i for i,l in enumerate(L) if l.startswith('  (window.__CHAPTERS__')]; assert len(end)==1,k; rows=[(int(a),b) for a,b in (x.split() for x in t.split(','))]+[(end[0]+1,'tail')]
    for a,name in rows:
        f=name+'.js'; assert f not in order,(k,f); order.append(f)
        if a==1: continue
        i=a-1
        # (a comment that stands straight above belongs to what it says)
        n=1
        while True:
            w='\n'.join(L[i:i+n]); c=sum(1 for p in range(len(text)) if False)
            c=0; p=text.find(w)
            while p>=0:
                if p==0 or text[p-1]=='\n': c+=1
                p=text.find(w,p+1)
            if c==1: break
            n+=1; assert n<6,(k,name,w)
        # the shortest beginning of those words that is still found once (a whole heading is long, and its dashes may be tidied)
        one=L[i:i+n]
        if n==1 and len(one[0])>90:
            for m in range(40,len(one[0]),10):
                q=one[0][:m]
                if ('\n'+text).count('\n'+q)==1: one=[q]; break
        cuts[f]=one[0] if n==1 else one
    os.makedirs(T+k,exist_ok=True); open(T+k+'/chapter.json','w',encoding='utf-8').write(json.dumps({'key':k,'out':out,'join':'bytes','order':order,'cuts':cuts},ensure_ascii=False,indent=1)+'\n')
print(len(P),'tables')
