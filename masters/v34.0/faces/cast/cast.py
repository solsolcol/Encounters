# cast.py: THE CAST. One row a person: their voices and bodies (named here by hand, each checked against the scans: whose head is in the picture while the voice speaks), everything else counted by script.
import json,collections,sys
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; sys.path.insert(0,F)
from films import lines, ROW, V
H=json.load(open(F+'heads.json')); NAMED=json.load(open(F+'named.json'))
P=collections.OrderedDict()
def p(k,name,sex,voices,files,src,**o): P[k]=dict(name=name,sex=sex,voices=voices.split(),files=files.split(),src=src,**o)
MH='made here (Meshy, his way)'; CH="Chad's own model"; CB='Sketchfab, CC BY 4.0'
# the finale
p('zavier','Master Zavier, grown (the player)','man','jamesAdult','p55zavh p55zav p5zavierh p5zavier',MH+", from Chad's photograph")
p('cheryl','Cheryl, his friend','woman','cheryl55','p55cherylh p55cheryl',MH)
p('clerk','the night clerk','man','clerk55','p55clerk',MH+' (the Wai Kru crowd\'s G, dressed again)')
p('driver','the taxi driver','man','driver55','p55drv',MH+' (the crowd\'s H)')
# the tree
p('ryan','Ryan, who sees it','man','ryan54','p54ryanh p54ryan',MH); p('jason','Jason','man','jason54','p54jasonh p54jason',MH); p('benny','Uncle Benny','man','benny54','p54bennyh p54benny',MH)
p('rose','Auntie Rose','woman','rose54','p54roseh p54rose',MH); p('meiling','Mei Ling','woman','meiling54','p54meilingh p54meiling',MH)
p('lily','Auntie Lily','woman','lily53','p53lilyh p53lily p54lily',MH); p('desmond','Desmond','man','desmond53','p53desmondh p53desmond p54desmond',MH,glasses=True)
p('pim','Pim, the hotel\'s receptionist','woman','pim53','p53pimh p53pim',MH); p('darren','Darren, taken over in his café','man','darren52','p52darrenh p52darren',MH)
p('grace','Grace','woman','grace51','p51graceh p51grace',MH); p('marcus','Marcus','man','marcus51','p51marcush p51marcus',MH)
# episode 4
p('pho','Grandmaster Pho','man','pho','pho p5pho phof',CH); p('koh','Mr Koh','man','koh5','p5kohh p5koh p5kohm',MH); p('jun','Jun, the second follower','man','jun5','p5junh p5jun p5junm',MH)
p('collector','the collector','man','collector5','p5collector',MH); p('ton','Ton','man','ton','e4tonh e4ton e4tonm e4tonf',MH); p('bench','the woman at Pho\'s bench','woman','devotee3','e4benchh e4bench e4benchm e4benchf',MH)
p('ravi','Ravi, Amma\'s son','man','ravi','p4ravih p4ravi p54ravi p4ravim',MH); p('mala','Mala, Amma\'s daughter','woman','mala','p4malah p4mala p54mala p4malam',MH); p('amma','Amma, the lady in the wheelchair','woman','amma','p4ammah p4amma p4ammam',MH); p('appa','Appa, Amma\'s late husband (a spirit)','man','','p4appa',MH)
p('hermits','the two hermits of the Wai Kru','man','','e4hermitah e4hermita e4hermitam e4hermitaf e4hermitbh e4hermitb e4hermitbm e4hermitbf',MH); p('masters','the two other seated masters','man','','e4redh e4red e4redm e4redf e4whiteh e4white e4whitem e4whitef',MH)
p('devotees','the Wai Kru\'s devotees, dancers, children and two monks','both','','e4devah e4deva e4devam e4devaf e4devb e4devbm e4devbf e4devch e4devc e4devcm e4devcf e4devd e4devdm e4devdf e4deve e4devem e4devef e4devfh e4devf e4devfm e4devff e4devg e4devgm e4devgf e4devh e4devhm e4devhf e4dancera e4danceram e4danceraf e4dancerb e4dancerbm e4dancerbf e4boy e4boym e4boyf e4girl e4girlm e4girlf e4monkb e4monkbm e4monkbf e4monkc e4monkcm e4monkcf',MH)
p('lersichin','Lersi Chin','man','lersichin','lersichin',CH); p('pong','Pong','man','pong','e4pong',CH); p('panoi','Pa Noi','woman','panoi','e4noi',CH); p('firstmaster','the first master, in black','man','master4','firstmaster',CH); p('stall','the woman in the green blouse','woman','cust2a','e4stall',CH)
# episode 3
p('owner','the amulet shop owner','man','owner3 taxi4','owner',CH); p('medium','the medium','man','medium3','medium',CH); p('towkay','the Chinatown towkay (and the kneeling man)','man','towkay4','towkay cg_man2hd cg_man2',CH+' (his congregation man)'); p('yinkeeper','the Yin shop\'s keeper','woman','yinkeeper4','yinkeeper',CH)
p('monk','the monk','man','monk monk3 monk4 monk5','monk monkshop monkrow',CH); p('ajarn','Ajahn Krukai','man','ajarn','ajarn',CH); p('customer','the man under the needle','man','','customer',CH); p('congregation','the kneeling woman (Yai, the laywoman, the shop girl)','woman','laywoman yai staffgirl3','cg_woman2hd cg_woman2',CH)
p('staffman','the shop\'s staff man','man','staffman3 helper','staffman standman',CB)
# episode 2
p('encik2','the encik','man','encik','encik2',CH); p('fbo','the soldiers in full order (sergeant, buddy, range NCO, storeman)','man','sergeant buddyC3 rangenco','fbosling fbonosling',CH); p('admintee','the buddy and bunkmates in the admin tee','man','buddy bunkmate recruit3 recruit4 clerk','admintee sleepanim',CH); p('botak','the botak recruit (and the father)','man','father3','botak',CH); p('ghostsoldier','the tenth man','man','ghost','ghostsoldier',CH)
# episode 1
p('young','the boy (the player, episode 1\'s film)','man','james','young',CH); p('mother','Ma','woman','mother','mother',CB); p('tangki','the tang-ki','man','tangki','tangki',CB); p('granny','the auntie at the paper table','woman','auntie','granny',CH); p('scold','the granny at the brazier','woman','granny','scold',CH)
p('sitters','the tentage\'s audience (episode 3\'s wife, auntie, assistant)','both','auntie2 wife3 auntie3 assistant3','sitman sitwoman sitclap sitangry sitshout encik',CH+' and '+CB)
# spirits
p('ghost','the engine\'s own ghost','woman','','lb',CB); p('praiwoman','the pontianak','woman','','p54gpontianak',MH); p('redlady','the lady in red','woman','','p54gredlady',MH); p('soldier','the headless soldier','man','','p54gsoldier p54gsoldierfar',MH+', his head taken off')
p('prai','the nine Prai','both','','p5praicome p5praihide p5praiheavy',MH); p('oppress','the spirit on Amma\'s back, and the wanderers','both','','p4oppress p4wander p4large',MH)
FILE2P={('' if f=='lb' else f)+('.glb' if f!='lb' else ''):k for k,v in P.items() for f in v['files']}
if __name__=='__main__':
    for k,v in P.items():
        for f in v['files']:
            if ('assets/'+f+'.glb') not in H and f!='lb': print('NO FILE',k,f)
    used={w for v in P.values() for w in v['voices']}; allw={r['who'] for r in V['rows']}; print('voices with no body here (heard only):', sorted(allw-used), '| named but absent:', sorted(used-allw))
