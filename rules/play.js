// Games that belong to a place: the liner's tables, and the punts on the Black Mere.
import {COURSES,autoRace} from './race.js';import {spin,pays,pull,LIMIT} from './games.js';
const f=($,...x)=>$.has(...x);
export const TITLES={punts:'The Landing Cup',luck:'Miss Fortune'};const q=($,id,text,done)=>$.quest(id,TITLES[id],text,done);
export const FOLK={bookie:['Wick, holding the money','wick']};
export const NEXT={punts:$=>['lantern','punts'],luck:$=>['casino','slots']};
export const spots={
  casino($,p){p('slots',21,2,'Miss Fortune, a machine',machines)},
  lantern($,p){if(f($,'la-done'))p('punts',13,7,$.S.race?.won?.dark?'The punts':'Four punts, in a row',punts)}};

async function machines($){if(!f($,'mf-seen')){$.set('mf-seen');await $.say([['','She’s a machine. She has a brass handle and a painted face. The paint’s been touched up by somebody who was fond of her.'],['','There’s a woman in pearls next to her with a paper cup. “She’s about to go,” she says. “I’ve got a feeling. I’ve had it since the spring.”']])}
  let net=0;if($.ui.parlor)net=(await $.ui.parlor('slots')).net;else{const a=await $.ask('She says, “Good evening.” She says it whether you’re there or not.',[{id:'pull',text:'Twenty marks. Pull the handle.',if:($.S.money||0)>=20},{id:'no',text:'“Good evening.”'}]);if(a.id==='pull'){const o=pull(()=>$.r());net=o.mult*20-20;$.pay(net,1);await $.say([['',o.mult?`It pays ${o.mult*20} marks. “Thank you,” says Miss Fortune.`:'Nothing. “Thank you,” says Miss Fortune.']])}}
  if(net>=400&&!f($,'mf-won')){$.set('mf-won');await $.say([['','The woman in pearls looks at it. She looks at you. She puts down her paper cup.'],['','“Well,” she says. “That’s that, then. I can go to bed.” She kisses you on both cheeks. You hear later that she got off at the next port.']])}
  await house($)}
// The house is delighted for you. The house would like you to stop.
export async function house($){if(($.S.casino||0)<=LIMIT||f($,'ca-limit'))return;$.set('ca-limit');await $.say([['','There’s a bottle by your elbow. You didn’t order it. There’s a card. *With the compliments of the house. The house is so very pleased.*'],['sione','I’ve been asked to stand here, Captain. I’m not to say anything. I’m just to be a bit large.'],['sione','It’s twenty marks a time from now on, for you. Well done, though. My word.']])}

async function punts($){const R=$.S.race||={best:{},won:{}};
  if(!f($,'pu-met')){$.set('pu-met');const W=f($,'wick-gone')?'mags2':'wick';await $.say([[W,'You’ve got hands. Can you use a pole?'],[W,'There’s a cup. It’s a cup, it’s got a handle on it, it’s Harry’s. They used to race for it, every month, before. And then they stopped, and I think it’s about time they didn’t.'],[W,(W==='wick'?'Mags cheats. ':'I cheat. I’ll say so now. ')+'Dacre’s only been in a boat for a week, he goes at it like a man chopping wood. And there’s Teo. He’s got the cat. She does the steering.']]);q($,'punts','Three courses on the Black Mere, and Harry’s cup for whoever wins them all.')}
  const open=Object.keys(COURSES).filter((k,i,l)=>i===0||R.won[l[i-1]]),money=$.S.money||0;
  const a=await $.ask(R.won.dark?'The cup’s on your chart table. They’d still like to beat you.':f($,'wick-gone')?'There’s a tin with a slot in the lid.':'Wick’s got a tin with a slot in the lid.',[...open.map(k=>({id:k,note:COURSES[k].text,text:`${COURSES[k].name}. ${COURSES[k].stake} marks to enter, ${COURSES[k].purse} to the winner.${R.best[k]?` Your best: ${(+R.best[k]).toFixed(1)} seconds.`:''}`,if:money>=COURSES[k].stake})),{id:'free',text:'Just for practice. No money.'},{id:'no',text:'Not today.'}]);if(a.id==='no')return;
  let id=a.id,paid=true;if(id==='free'){paid=false;id=open.length>1?(await $.ask('Which one?',open.map(k=>({id:k,text:COURSES[k].name})))).id:open[0]}
  const C=COURSES[id];if(paid)$.pay(-C.stake);const r=$.ui.race?await $.ui.race(id):autoRace(id,Math.floor($.r()*1e6),.5);
  if(!r)return $.say([[f($,'wick-gone')?'mags2':'wick','You’ve come back the wrong way, love. It’s all right. The water’s not going anywhere.']]);
  const rec=!R.best[id]||r.time<R.best[id];if(rec)R.best[id]=r.time;
  if(r.place===1){if(paid)$.pay(C.purse,1);const first=!R.won[id]&&paid;if(first)R.won[id]=1;
    await $.say([[f($,'wick-gone')?'dacre':'wick',$.next('pwin',['First! Look at that. You’re soaked.','Mags says you bumped her. I said, “Good.”','I had my eyes shut for the last bit.'])],['',`${(+r.time).toFixed(1)} seconds.${rec?' It’s the best you’ve done.':''} ${r.lamps} ${r.lamps===1?'lamp':'lamps'}.`]]);
    if(first&&id==='dark'){$.set('pu-cup');await $.say([['','She gives you the cup. It’s tin. It has a dent in it, and a handle, and somebody’s scratched on the bottom, *H. & L.* You were expecting to have to polish it. It’s been polished.'],[f($,'wick-gone')?'mags2':'wick','It’s for drinking out of. Don’t you go putting it on a shelf.'],['','Behind her, Mags and Dacre and Teo are already arguing about next month.']]);$.loot('polecoat');$.perk('mk');q($,'punts','Harry’s cup. There’s going to be another one next month.',true)}
    else if(first)q($,'punts',id==='loop'?'You’ve won the Loop. The Elbow’s next.':'You’ve won the Elbow. That only leaves the Long Dark.')}
  else await $.say([[{2:'mags2',3:'dacre',4:f($,'wick-gone')?'mags2':'wick'}[r.place],{2:$.next('p2',['By a nose, that was. My nose.','You take the bends too wide, you do. I’m not telling you why.']),3:$.next('p3',['I beat somebody! I never beat anybody!','I just shut my eyes and think about the boot.']),4:$.next('p4',['You were ever so graceful. You were just ever so slow.','You want to pick up more of the lamps. That’s what they’re for. They put the heart back in you.'])}[r.place]],['',`${(+r.time).toFixed(1)} seconds.`]])}
