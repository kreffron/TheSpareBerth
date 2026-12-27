// Small things out of a pocket. Use one with your bonus action, on yourself or on whoever’s beside you. Everybody shares the one bag.
import {GRENADES} from './data.js';import * as E from './engine.js';
// [name, what it does, what it costs, kind, marks of quality 0 to 2, a word about it]
// kinds: heal, shield, cure, brew (lasts the fight), load (goes in a gun, lasts the fight), now (this turn)
export const STIM={
  booster:['Shield booster','Your shield goes back to full',55,'shield',0,'It clicks on. It tastes of batteries, and nobody’s licked it.'],
  spare:['Emergency emitter','Your shield goes back to full, and then half as much again on top',130,'shield',2,'Only ever meant for one use. It’s very sure of itself.'],
  antidote:['Clear-head','Takes off anything wrong with you: held, pinned, jammed, burning, bleeding, slowed, lit up, knocked flat',45,'cure',0,'It smells like being shouted at.'],
  gel:['Burn gel','Puts out a fire, heals a little, and you can’t be set alight again this fight',30,'cure',0,'Cold. Wonderful. Slightly blue.'],
  quick:['Quickstep','+4 movement now, and +1 for the rest of the fight',40,'brew',0,'Dockers take it for the double shift.'],
  steadyhand:['Steady hand','+2 to hit for the rest of the fight',60,'brew',0,'It was made for eye surgeons.'],
  red:['Red stim','+4 damage with everything for the rest of the fight, and −1 armor',60,'brew',0,'There’s a warning on the side. Somebody’s crossed it out and written YES.'],
  shellpatch:['Hardshell patch','+2 armor for the rest of the fight',65,'brew',0,'It goes on like a plaster and comes off like a door.'],
  iron:['Iron lung','+3 on every save for the rest of the fight',55,'brew',0,'Breathe in. No, further than that.'],
  eagle:['Drops','You get criticals on one number lower for the rest of the fight',90,'brew',1,'Two in each eye. Don’t look at a lamp.'],
  charge:['Charge cell','Gives you back Charge: 3, and one more for every three levels',70,'charge',0,'For people who do it with their minds, or their gloves.'],
  shot:['Overdrive shot','You get another action this turn. It costs you a tenth of your hit points',160,'now',2,'For emergencies. If you’ve got time to read this, it isn’t one.'],
  smoke:['Smoke pellet','You’re hidden, right now, wherever you’re standing',75,'now',1,'Drop it. Look surprised.'],
  arcrounds:['Arc rounds','Your guns do shock damage for the rest of the fight: twice as much to shields and machines, half to people',50,'load',0,'Keep them away from your fillings.'],
  burnrounds:['Burner rounds','Your guns do thermal damage for the rest of the fight, and +2',50,'load',0,'They go in blue and they come out orange.'],
  slugs:['Heavy rounds','Your guns do +3 damage, and shoot through low cover, for the rest of the fight',80,'load',1,'You can feel the difference in your teeth.'],
  tracer:['Tracer rounds','Your guns get +3 to hit for the rest of the fight',70,'load',1,'You can see just how nearly you missed.'],
  riftrounds:['Rift rounds','Your guns do force damage, and knock people back a tile, for the rest of the fight',140,'load',2,'They’re already in the target. You’re only catching up.'],
  whetoil:['Edge oil','Your blade does +4 damage for the rest of the fight',50,'load',0,'Wipe it on. Don’t wipe it off with your thumb.'],
  glassrounds:['Glass rounds','Your guns leave a cut for the rest of the fight: 3 damage at the start of its next two turns',70,'load',1,'Somebody blew each one of these by hand. That’s the worst part.'],
  coldrounds:['Cold rounds','Whoever your guns hit has 2 less movement next turn, for the rest of the fight',55,'load',0,'Keep them out of the kettle.'],
  flarerounds:['Flare rounds','Your guns light up whoever they hit, for the rest of the fight: +2 to hit them',60,'load',0,'Festive.'],
  acidoil:['Etching oil','Each hit with your blade takes 1 off its armor, up to 4, for the rest of the fight',85,'load2',1,'For copperplate. The bottle’s got a very nice label.'],
  salts:['Smelling salts','You get back a technique that you’ve used',95,'now',1,'Good morning!'],
  nerve:['Nerve tonic','Until the end of the fight, hits against you can’t be criticals',80,'brew',1,'It doesn’t stop anything. You just don’t take it personally.'],
  mirrordust:['Mirror dust','The next two hits on you do half',95,'brew',2,'Shake it over your shoulder. Not that shoulder.'],
  anchor:['Boot paste','Nobody can throw you, drag you or knock you down for the rest of the fight',45,'brew',0,'Do tie your laces first.'],
  // Eaten, not injected
  bun:['A Mrs. Teng bun','Heals a quarter of your hit points',35,'heal',0,'Still warm. You don’t ask how.'],
  broth:['A flask of broth','Heals a quarter of your hit points, and +1 to hit for the rest of the fight',50,'heal',1,'Tomas’s. It’s got a whole onion in it.'],
  ration9:['Ration Nine','Heals a tenth of your hit points. It’s beige',12,'heal',0,'The other eight must have been worse.'],
  peppermint:['Peppermint tin','Heals a tenth of your hit points, and takes off anything wrong with you',35,'heal',0,'Three left. There are always three left.'],
  tea:['Proper tea','Heals a tenth of your hit points, and +1 to hit and on every save for the rest of the fight',45,'heal',0,'You let it stand. You let it stand, Juno.'],
  pickle:['Skerry pickle','Heals a tenth of your hit points, and +1 armor for the rest of the fight',45,'heal',0,'It’s the vinegar. Nothing wants to touch you.'],
  honey:['A jar of honey','Heals half your hit points',90,'heal',1,'From the only bees for a hundred light years.'],
  cake:['A slice of wedding cake','Heals a third of your hit points, and +2 damage for the rest of the fight',85,'heal',2,'It isn’t clear whose. It’s got a little plastic shoe on it.'],
  chocolate:['Real chocolate','Heals a fifth of your hit points, and gives you back 3 Charge if you use it',70,'heal',1,'Two squares left. Somebody’s been strong.'],
  brandy:['Purser’s brandy','Heals a third of your hit points. −1 to hit for the rest of the fight',45,'heal',1,'Bottled before anybody you know was born.']};
export const isStim=id=>!!STIM[id],inBag=id=>!!(STIM[id]||GRENADES[id]);
export const stimName=id=>(STIM[id]||[GRENADES[id]?.name])[0];
export const bagNote=id=>STIM[id]?STIM[id][1]+'.':GRENADES[id].note+'.';
export const stimCost=id=>STIM[id][2];
// What’s in the bag that you’d use on a person, and what you’d eat between fights
export const pocket=bag=>Object.keys(STIM).filter(k=>bag?.[k]>0);
export const food=id=>STIM[id]?.[3]==='heal';
const brew=(u,o)=>{const b=u.brew||={hit:0,dmg:0,edge:0,ac:0,save:0,crit:0};for(const k in o)b[k]=typeof o[k]==='number'?(b[k]||0)+o[k]:o[k]};
// How much each thing you can eat gives back
export const MEAL={bun:.25,broth:.25,ration9:.1,peppermint:.1,brandy:.34,gel:.1,tea:.1,pickle:.1,honey:.5,cake:.34,chocolate:.2};
const ILL=['held','pinned','jammed','burning','prone','lit','bleeding','slowed','taunted'];const say=(s,t,o)=>s.on&&s.on({t,...o});
function cure(s,t){const by=t.cond.held;for(const k of ILL)delete t.cond[k];if(by&&!s.units.some(v=>v.cond.held===by))E.endSustain(s,by)}
// Is there any point? Nobody should be able to waste one by accident.
export function useful(id,t){const b=t.brew||{},k=STIM[id][3];if(t.down)return k==='heal';switch(id){case'antidote':return ILL.some(c=>t.cond[c]);case'gel':return!b.cool;case'smoke':return!t.cond.hidden;case'shot':return!t.action;case'salts':return!!t.done&&Object.keys(t.done).length>0;case'acidoil':return!b.acid&&t.weapons.some(w=>w.melee&&!w.power);case'chocolate':return t.hp<t.hpMax||t.chargeMax>0&&t.charge<t.chargeMax;case'whetoil':return!b.edge&&t.weapons.some(w=>w.melee&&!w.power)}
  if(k==='heal')return t.hp<t.hpMax||id==='peppermint'&&ILL.some(c=>t.cond[c]);if(k==='shield')return t.sp<t.spMax||id==='spare'&&t.sp<=t.spMax;if(k==='charge')return t.chargeMax>0&&t.charge<t.chargeMax;if(k==='load')return b.load!==id&&t.weapons.some(w=>!w.melee&&!w.power);return!b[id]}
export function use(s,u,id,t=u){if(!(s.bag[id]>0)||!STIM[id])return false;s.bag[id]--;u.bonus=0;const S=STIM[id],note=text=>say(s,'note',{u:t,text});say(s,'stim',{u,target:t,id});
  const pct=n=>Math.max(1,Math.ceil(t.hpMax*n));
  switch(id){
    case'booster':t.sp=t.spMax;say(s,'shield',{u:t,sp:t.sp});break;case'spare':t.sp=Math.ceil(t.spMax*1.5);say(s,'shield',{u:t,sp:t.sp});break;
    case'antidote':cure(s,t);note('Clear');break;case'gel':delete t.cond.burning;brew(t,{cool:true});E.heal(t,pct(.1),s);break;
    case'quick':t.move=(t.move??t.speed)+4;brew(t,{speed:1,quick:true});note('Quick!');break;case'steadyhand':brew(t,{hit:2,steadyhand:true});note('Steady hand');break;
    case'red':brew(t,{dmg:4,ac:-1,red:true});note('Seeing red');break;case'shellpatch':brew(t,{ac:2,shellpatch:true});note('+2 armor');break;case'iron':brew(t,{save:3,iron:true});note('Iron lung');break;case'eagle':brew(t,{crit:1,eagle:true});note('Sharp eyes');break;
    case'charge':{const n=3+Math.floor(t.level/3);t.charge=Math.min(t.chargeMax,t.charge+n);note(`+${n} Charge`);break}
    case'shot':t.action=1;note('Again!');E.damage(s,t,Math.min(t.hp-1,Math.ceil(t.hpMax*.1))+0,'strain',null);break;case'smoke':t.cond.hidden=true;note('Hidden');break;
    case'salts':{const k=Object.keys(t.done||{}).at(-1);delete t.done[k];note('Good morning!');break}case'nerve':brew(t,{nerve:true});note('Nerves of steel');break;case'mirrordust':brew(t,{mirrordust:2});note('Glittering');break;case'anchor':brew(t,{anchor:true});note('Rooted');break;case'acidoil':brew(t,{acid:1});note('Etched');break;
    case'tea':E.heal(t,pct(.1),s);brew(t,{hit:1,save:1});break;case'pickle':E.heal(t,pct(.1),s);brew(t,{ac:1});break;case'honey':E.heal(t,pct(.5),s);break;case'cake':E.heal(t,pct(.34),s);brew(t,{dmg:2});break;case'chocolate':E.heal(t,pct(.2),s);if(t.chargeMax)t.charge=Math.min(t.chargeMax,t.charge+3);break;
    case'whetoil':brew(t,{edge:4});note('Sharp');break;
    case'bun':E.heal(t,pct(.25),s);break;case'broth':E.heal(t,pct(.25),s);brew(t,{hit:1});break;case'ration9':E.heal(t,pct(.1),s);break;case'peppermint':cure(s,t);E.heal(t,pct(.1),s);break;case'brandy':E.heal(t,pct(.34),s);brew(t,{hit:-1});break;
    default:if(S[3]==='load'){(t.brew||brew(t,{}));t.brew.load=id;note('Loaded')}}
  return true}
// What a gun does with something else in it
const LOAD={arcrounds:{type:'shock'},burnrounds:{type:'thermal',dmg:2},slugs:{dmg:3,pierce:true},tracer:{hit:3},riftrounds:{type:'force',push:1},glassrounds:{bleed:3},coldrounds:{chill:2},flarerounds:{flare:2}};
const seen=new WeakMap();
export function loaded(a,w){const b=a.brew;if(!b||w.id==='sentry')return w;const l=!w.melee&&!w.power?LOAD[b.load]:null,key=[b.load,b.hit,b.dmg,b.edge,b.crit,b.acid].join();let m=seen.get(w);if(m?.key===key)return m.w;
  const o={...w,atk:w.atk+(b.hit||0)+(l?.hit||0),bonus:w.bonus+(b.dmg||0)+(w.melee&&!w.power?b.edge||0:0)+(l?.dmg||0)};if(b.crit)o.crit=Math.max(15,Math.min(a.critOn||20,w.crit||20)-b.crit);if(l?.type)o.type=l.type;if(l?.pierce)o.pierce=true;if(l?.push)o.push=Math.max(o.push||0,l.push);for(const k of['bleed','chill','flare'])if(l?.[k])o[k]=Math.max(o[k]||0,l[k]);if(b.acid&&w.melee&&!w.power)o.acid=1;seen.set(w,{key,w:o});return o}
