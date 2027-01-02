// Things worth having done, and starting the whole thing over with your pockets full.
// id: [name, how, when]. A hidden one only says what it was once you’ve done it.
const n=o=>Object.keys(o||{}).length,sum=o=>Object.values(o||{}).reduce((a,b)=>a+(+b||0),0),done=S=>Object.values(S.quests||{}).filter(q=>q.d).length,aboard=S=>[...S.crew,...(S.bench||[])];
export const MARKS={
  // the road
  act1:['Thirty-One Plates','Finish Act 1.',(S,f)=>f('act1-done')],
  pp:['Going Ashore','Leave the Perpetua.',(S,f)=>f('pp-done')],om:['A Wet Tuesday','Leave Ombra.',(S,f)=>f('om-done')],tn:['Nearly April','Leave Tern.',(S,f)=>f('tn-done')],br:['The Door’s Open','Leave Brendan’s Rest.',(S,f)=>f('br-done')],ac:['Page Two','Finish with Secunda.',(S,f)=>f('ac-done')],
  end:['There’s a Berth','See it through to the end.',(S,f)=>f('chi-done')],hard:['The Hard Way','See it through to the end, with fights set to Hard.',(S,f)=>f('chi-done')&&S.diff===2],again:['Haven’t We Met?','See it through to the end a second time, with everything you kept.',(S,f)=>f('chi-done')&&S.again>0],
  // the crew
  table:['All the Chairs','Have all seven of them aboard.',S=>aboard(S).length>=7],vow1:['Somebody’s Word','Make a promise to one of your crew.',(S,f)=>['juno','tomas','neve','caldis','ledger','cass','moru'].some(k=>f('vow-'+k))],vows:['Every Word of It','Make a promise to every one of them.',(S,f)=>['juno','tomas','neve','caldis','ledger','cass','moru'].every(k=>f('vow-'+k))],
  love:['The Lamp in the Port','Fall in love. Take your time over it.',(S,f)=>['juno','caldis','neve','cass','moru'].some(k=>f('love-'+k))],rift:['We Need to Talk','Have a proper argument with a friend, and come out of the other side.',(S,f)=>[...S.flags||[]].some(x=>/^rift-(own|heard)-/.test(x))],
  // fights
  fight10:['Regrettable','Win ten fights.',S=>(S.won||0)>=10],fight50:['A Professional','Win fifty fights.',S=>(S.won||0)>=50],clean:['Not a Hair','Win a fight without anybody losing a single hit point.',S=>S.clean>0,1],all:['Been Introduced','Meet every kind of enemy there is.',S=>n(S.foes)>=24],boss:['Off the Red','Make a boss miss everybody.',S=>S.missed>0],
  lone:['By Yourself','Win a fight with only one of you still standing.',S=>S.lone>0,1],twice:['Another Go','Lose a fight, try it again, and win.',S=>S.retook>0],
  // things
  rich:['A Thousand and One','Have a thousand marks at once.',S=>S.money>=1001],named:['They’ve All Got Names','Own ten weapons with names.',S=>(S.named||0)>=10],dressed:['Matching','Wear three things that belong together.',S=>S.matched>0],best:['As Good As It Gets','Make something into a masterwork at the bench.',S=>S.master>0],magpie:['Magpie','Pick up a hundred odds and ends.',S=>(S.odds||0)>=100],
  ship:['She’s Got a Garden','Fit everything there is to fit to the ship.',(S,f)=>(S.refit||[]).length>=8],
  // people
  kind20:['You Didn’t Have To','Finish twenty side missions.',S=>done(S)>=20],kind50:['Couldn’t Say No','Finish fifty side missions.',S=>done(S)>=50],known:['Talk of the Town','Be famous for something. Anything.',S=>['mercy','word','heart'].some(k=>Math.abs(S.soul?.[k]||0)>=22)],hard2:['Hard to Pin Down','Make eighteen choices that matter, and be known for nothing.',S=>(S.soul?.did?.length||0)>=18&&['mercy','word','heart'].every(k=>Math.abs(S.soul?.[k]||0)<8),1],friends:['Everybody’s Friend','Have all five powers think well of you at once.',S=>['protectorate','dray','oyelaran','meliora','landfall'].every(k=>(S.standing||{})[k]>0),1],foe:['Nobody’s Friend','Have three of them think badly of you.',S=>Object.values(S.standing||{}).filter(x=>x<=-3).length>=3,1],
  // games
  slots:['That’s That, Then','Win four hundred marks from Miss Fortune.',(S,f)=>f('mf-won')],punt:['Harry’s Cup','Win every race on the Black Mere.',(S,f)=>f('pu-cup')],sock:['Through the Roof','Hit a sock out of Union Station.',(S,f)=>f('cb-hit')],dog:['Everything On It','Make a perfect Chicago dog.',(S,f)=>f('do-perfect')],
  fly:['The Good Chair','Fly every run there is.',S=>Object.values(S.flown||{}).filter(x=>x.stars>0).length>=7],ace:['MINE','Fly every run as well as it can be flown.',(S,f)=>f('fl-all')],
  // fingers
  pinch:['Light Fingers','Get something out of somebody’s pocket.',S=>(S.lifted||0)>0],pinch20:['Your Left Hand’s Prettier','Do it twenty times.',S=>(S.lifted||0)>=20],caught:['That’s My Handkerchief','Get caught.',S=>Object.values(S.picked||{}).some(p=>p.caught>0),1],
  // the letter, and what’s behind it
  letter:['Read Aloud','Find out what the letter says.',(S,f)=>f('letter-2')||f('letter-whole')],bell:['Nobody Pulled It','Ring the Amity’s bell with somebody else.',(S,f)=>f('be-both')],echo:['Three. Three. Three.','Open the door on the Candlemas.',(S,f)=>f('echo-opened')||f('echo-spoke'),1],
  photo:['Say Cheese','Take a picture.',S=>S.photos>0],afresh:['On Second Thoughts','Start somebody again.',S=>n(S.afresh)>0],loss:['It Isn’t the End of Anything','Lose a fight, and carry on.',S=>(S.beaten||0)>0]};
export const earned=S=>Object.keys(MARKS).filter(k=>{try{return MARKS[k][2](S,x=>S.flags.has(x))}catch{return false}});
export const hidden=k=>!!MARKS[k][3];
// ---------- again ----------
// What you take with you: gear, fittings, half the money, and what you know. Not the people. You’ll have to meet them.
export function keepsake(S){return{n:(S.again||0)+1,armory:[...(S.armory||[])],mods:[...(S.mods||[]),...Object.values(S.fit||{}).flatMap(f=>Object.values(f).filter(Boolean))],money:Math.round((S.money||0)/2),scrap:Math.round((S.scrap||0)/2),stars:[...(S.stars||[])],foes:{...(S.foes||{})},name:S.hero.name,hero:{name:S.hero.name,look:S.hero.look,origin:S.hero.origin,background:S.hero.background,cls:S.hero.cls},at:Date.now()}}
export function carry($,k){const S=$.S;Object.assign(S,{again:k.n,armory:[...k.armory],mods:[...k.mods],money:60+k.money,scrap:k.scrap,stars:[...k.stars],foes:{...k.foes}});S.fresh=[];return $}
// Everybody’s had the time to get better at it, too
export const tougher=S=>1+.14*Math.min(4,S.again||0);
