import json,glob,os
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-sets/out/'
P={ 'ch1':{'void deck':[1,2,4,8,11,12,13],'grass and the block by night':[0,3,9,14],'stair landing (opening)':[5,6],'playground path (opening)':[7,10]},
'ch2':{'his bedroom':[0,1,2,3,4,5,7,8,9,10],'the passage outside it':[6,11,12,13,14]},
'ch3':{'under the tent':[0,1,2,3,4,5,7,8,11,12,13,14],'the open car park':[6,9,10]},
'ch4':{'the flat at night':[0,1,2,4,6,7,8,10,12,13,14],'the memory rooms':[3,5,9,11]},
'ch5':{'the flat by day':[0,1,2,3,4,5,6,7,8,9,10,11,12,14],'the store room':[13]},
'e2c1':{'the bunk':[0,1,2,3,4,6,7,10,11],'the shower block':[5,8],'the ferry':[9,12,13],'the parade square':[14]},
'e2c2':{'the cookhouse':[0,1,3,4,5,6,8,9,10,11,12],'the bunk by night':[2,7,13]},
'e2c3':{'the forest by night':[0,2,3],'the truck':[1],'the track at dusk':[4,5,6,7]},
'e2c4':{'the range':[0,2,3,4]},
'e2c5':{'the camp yard':list(range(30))},
'e3c1':{'the temple yard':[0,5,6,7,8,9,14],"the ajarn's room":[1,2,4,12,13],'the stall':[3,11],'the door to him':[10]},
'e3c2':{'the hall':[0,1,2,3,4,6,7,9,10,14],"the hall's side wall":[8],'the temple by night':[5,11],"his mother's flat at night (the opening)":[13,15]},
'e3c3':{'the amulet shop':[0,6,7,8,9,10,11,12,14],"the medium's temple":[1,2,3,4,13],'the five-foot way':[5]},
'e3c4':{'the yin shop':[0,6,7,8],'the antique shop':[1,9,10,11,14],"Han's shop":[2],'the shophouse street':[3,4],'his desk':[5],"the monk's room":[12]},
'e3c5':{'his flat':[0,1,2,3,5,7,9,12,13],'the amulet counter':[4,6,8,10,14],'the temple trees':[11]},
'e4c1':{"the ajahn's room":[0,1,5,7,9,10,11],'his yard':[2,6,12],'the car':[3,4,13],'the shop':[14,15,16,22]},
'e4c2':{'the shop':[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]},
'e4c3':{'the hall':[0,2,3,4,5,6,7,8,9,10,11,12,14],'the ground':[1,13]},
'e4c4':{'the flat':list(range(15))},
'e4c5':{"the collector's shop":[0,1,3,7,11,12],'the walkway':[2,10],'the lift lobby':[4],"the devotee's flat":[5,6,9,13,14],'the fight hall':[8]},
'e5c1':{"his own flat at dawn, the kitchen and the front door behind Grandmaster Pho":[1,4,7,8,11],'his own flat by night':[0,2,3,9,10,12,13,14],"the lady's room in the evening":[5,6]},
'e5c2':{'the cafe':[0,1,2,3,4,5,12,13],"Pho's room":[6,7,9],'the back lane':[8,14],'the street':[11],'his home (the call)':[10]},
'e5c3':{'the lobby':[0,4,8],'room 304':[1,2,5,12],'the corridors':[6,10,11],'the lift and its front':[3,7],'the hotel from the road':[9,13,14]},
'e5c4':{'the road at night':[0,1,5,7,11],'the hawker centre':[2,6,10,13,14],'his own flat and balcony, the next morning':[3,4,8,9]}}
R=[]
for k,Q in P.items():
    V={v['i']:v for v in json.load(open(O+k+'.json'))}
    for n,L in Q.items():
        L=[V[i] for i in L if i in V]; s=sum(v['secs'] for v in L); p=sum(v['secs']*v['plain'] for v in L)/max(1,s); R.append((s*p/100,k,n,s,p,max(v['plain'] for v in L)))
R.sort(reverse=True)
for r in R: print('%6.0f  %-5s %-32s seen %4d s  plain %2.0f%%  at worst %d%%'%r)
json.dump(R,open(O+'../places.json','w'))
