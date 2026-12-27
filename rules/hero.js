// Making the player's hero and the companions, at any level.
import {dress,slotFor,worn} from './items.js';import {fitUp} from './mods.js';import {makeHero,TUNE} from './engine.js';
import {gear} from './party.js';import {apply} from './bonds.js';import {known,learn} from './moves.js';
import {POWERS,maxTier,WEAPONS,ARMOR,CLASSES} from './data.js';
export const ABILITIES={str:'Strength',dex:'Dexterity',con:'Constitution',int:'Intelligence',wis:'Wisdom',cha:'Charisma'};
export const LOOKS={pilot:'Flight jacket',scout:'Scout gear',armor:'Sealed armor'},BODY={f:'Woman',m:'Man'};
// Captains from before the choice of body, and what they wear now
export const OLD_LOOK={pilot:'pilot-m',scout:'scout-f',helm:'armor-m'};
export const ORIGINS={
  station:{name:'Stationborn',text:'You grew up in spin and recycled air. Trained in Piloting.',skills:['piloting']},
  ground:{name:'Groundborn',text:'You were raised under a real sky, or something sold as one. Trained in Survival.',skills:['survival']},
  vat:{name:'Vatgrown',text:'You were designed. Once per full rest, you drop to 1 hit point instead of 0.',skills:[]},
  synth:{name:'Synthetic',text:'You need no air, and sometimes that is the whole answer.',skills:[]}};
export const BACKGROUNDS={
  soldier:{name:'Soldier',skills:['athletics','intimidation'],text:'Soldiers still answer when you use the right voice.'},
  smuggler:{name:'Smuggler',skills:['deception','piloting'],text:'You know what a guard is paid, and what he’d rather be paid.'},
  dockhand:{name:'Dockhand',skills:['engineering','survival'],text:'Working people tell you things.'},
  envoy:{name:'Envoy',skills:['insight','persuasion'],text:'You can hear what a room wants before it asks.'},
  scholar:{name:'Scholar',skills:['lore','science'],text:'You have read the old law, not just the poster of it.'},
  medic:{name:'Medic',skills:['medicine','perception'],text:'You see who is ill before they say so.'}};
export const CLASS={
  vanguard:{name:'Vanguard',text:'Heavy armor, heavy guns. Stands where the others can’t.',main:'str',scores:{str:17,dex:12,con:15,int:8,wis:13,cha:10},grow:['con','dex'],armor:l=>l>=3?'siege':'assault',weapons:['autocannon','maul'],style:'marksman',skills:['athletics','intimidation'],
    paths:{gunner:['Gunner','Suppress with any two-handed gun, and pinned foes have a harder time resisting.'],shock:['Shock','Rush: as a bonus action, run at a foe.']}},
  infiltrator:{name:'Infiltrator',text:'Precise shots, quiet feet. Deadly when the target has no cover.',main:'dex',scores:{str:8,dex:17,con:14,int:13,wis:12,cha:11},grow:['wis','con'],armor:()=>'weave',weapons:['smg','monoblade','longrifle'],skills:['stealth','sleight','perception','deception'],expertise:['stealth','sleight'],
    paths:{ghost:['Ghost','Stay hidden while moving up to half your speed.'],saboteur:['Saboteur','Plant a mine: 3d6 thermal to the first foe that steps on it.']}},
  fieldtech:{name:'Fieldtech',text:'Heals, repairs, breaks machines. Always has a tool for it.',main:'int',scores:{str:8,dex:14,con:14,int:17,wis:12,cha:10},grow:['wis','con'],armor:()=>'composite',weapons:['laspistol','baton'],skills:['systems','engineering','medicine'],
    paths:{medic:['Medic','Your healing restores extra hit points equal to your level.'],droneop:['Drone Operator','Your Sentry Drone no longer needs to be sustained.']}},
  adept:{name:'Adept',text:'Has a gift nobody can explain. Moves things, and people, without touching them.',main:'wis',scores:{str:10,dex:14,con:14,int:8,wis:17,cha:12},grow:['cha','con'],armor:()=>'weave',weapons:['monoblade','laspistol'],skills:['insight','persuasion','perception'],
    paths:{warden:['Warden','Use Ward to protect an ally within 2 tiles.'],reader:['Reader','Advantage on every Insight roll, and you see it coming: +1 armor in a fight.']}},
  pathfinder:{name:'Pathfinder',text:'A patient shot from a long way off. Marks one foe so that everyone’s hits on it hurt more.',main:'dex',scores:{str:10,dex:17,con:14,int:10,wis:14,cha:11},grow:['wis','con'],armor:()=>'composite',weapons:['longrifle','carbine','monoblade'],style:'marksman',skills:['perception','survival','stealth'],
    paths:{longshot:['Longshot','+2 to hit with guns if you moved no more than half your speed.'],spotter:['Spotter','Everyone gets +2 to hit your marked foe.']}},
  keeper:{name:'Keeper',text:'A shelter that walks. Allies who stand close are harder to hurt, and your touch heals.',main:'wis',scores:{str:15,dex:8,con:14,int:10,wis:17,cha:13},grow:['con','cha'],armor:l=>l>=3?'siege':'assault',weapons:['maul','pistol'],skills:['medicine','insight','athletics'],
    paths:{hearth:['Hearth','Heal half as much again, and your touch restores shields too.'],bastion:['Bastion','Your shelter reaches 3 tiles instead of 2.']}},
  marshal:{name:'Marshal',text:'Wins through other people. Your orders let an ally attack at once, and you can rally broken shields.',main:'cha',scores:{str:8,dex:14,con:14,int:12,wis:10,cha:17},grow:['dex','con'],armor:()=>'composite',weapons:['carbine','monoblade'],skills:['persuasion','intimidation','lore'],
    paths:{tactician:['Tactician','Attacks you order have advantage.'],duelist:['Duelist','Once a round, turn aside a hit that only just landed, and strike back if they are close.']}},
  riftblade:{name:'Riftblade',text:'A blade and a gift. Steps through space to reach a foe, and hits hard on arrival. Nobody taught you this.',main:'wis',scores:{str:10,dex:15,con:14,int:8,wis:17,cha:12},grow:['dex','con'],armor:()=>'composite',weapons:['riftblade','laspistol'],skills:['acrobatics','insight','perception'],
    paths:{edge:['Edge','Your first attack after a rift step has advantage, and you’re 2 armor harder to hit until your next turn ends.'],mirror:['Mirror','Once a round, spend 1 Charge to send a shot back at whoever fired it.']}}};
export const TALENT={tough:['Tough','+2 hit points per level'],critical:['Killer Instinct','Critical hits on 19 and 20'],marksman:['Sharpshooter','Ignore low cover, and no penalty at long range'],tuner:['Shield Tuner','Extra shield points equal to your level'],reserves:['Deep Reserves','Extra Charge equal to half your level'],swift:['Swift','+2 movement'],
  grit:['Backs to the Wall','+2 to hit and damage while below half your hit points'],breaker:['Shield Breaker','Your hits on a shielded foe do extra damage equal to your level'],guard:['Bodyguard','You, and anyone right beside you, have +1 armor'],quick:['Quick Draw','You act much sooner in a fight, and have +2 movement in the first round'],arm:['Good Arm','Your grenades throw two more dice, and are harder to dodge'],
  medic:['Field Medic','Your medkits restore extra hit points equal to twice your level'],wind:['Second Wind','Once a fight, get back a third of your hit points as a bonus action'],silver:['Silver Tongue','+2 to Persuasion, Deception, Insight and Intimidation'],study:['Quick Study','+2 to Engineering, Systems, Science, Medicine and Lore']};
export const talentsAt=l=>Math.max(0,Math.floor(l/3)-1);
const PLAN={vanguard:['tough','critical','breaker','guard','grit','quick'],infiltrator:['critical','marksman','quick','breaker','tough','swift'],fieldtech:['reserves','tuner','medic','study','tough','quick'],adept:['reserves','tuner','silver','tough','quick','swift'],pathfinder:['marksman','critical','breaker','quick','tough','swift'],keeper:['tough','tuner','medic','grit','swift','quick'],marshal:['tuner','tough','silver','critical','quick','medic'],riftblade:['tough','critical','swift','grit','tuner','quick']};
export const CREW={juno:{name:'Juno',cls:'vanguard',path:'shock',look:'juno'},neve:{name:'Neve',cls:'infiltrator',path:'ghost',look:'neve'},tomas:{name:'Tomas',cls:'fieldtech',path:'medic',look:'tomas'},caldis:{name:'Caldis',cls:'marshal',path:'duelist',look:'caldis'},ledger:{name:'Ledger',cls:'adept',path:'reader',look:'ledger'},cass:{name:'Cass',cls:'pathfinder',path:'spotter',look:'cass'},moru:{name:'Moru',cls:'keeper',path:'hearth',look:'moru'}};
// boosts: the ability pairs chosen at levels 4, 7, 10… Missing ones are filled in sensibly.
// extra: things found or earned. mk better weapons, sp tuned shields, kits more medkits.
const wears=(cls,sc,x)=>CLASSES[cls].armor.includes(ARMOR[x].tier)&&!(ARMOR[x].str>sc.str);
// Starting again: the six numbers can be moved about, but they still come to the same. One 17, the rest 15 at most, and nothing under 8.
export const total=cls=>Object.values(CLASS[cls].scores).reduce((a,b)=>a+b,0);
export function fairScores(cls,sc){const v=Object.values(sc);return v.length===6&&v.every(n=>n>=8&&n<=17)&&v.filter(n=>n>15).length<2&&v.reduce((a,b)=>a+b,0)===total(cls)}
export function build(p,level,extra={}){const c=CLASS[p.cls],sc={...(p.scores||c.scores)},n=Math.floor((level-1)/3),b=p.boosts||[];
  for(let i=0;i<n;i++){let left=2;for(const k of[...(b[i]||[]),c.main,...c.grow])if(left&&sc[k]<20&&!(b[i]&&!b[i].includes(k)&&b[i].length===2)){sc[k]++;left--}}
  const o=ORIGINS[p.origin],g=BACKGROUNDS[p.background],t=Math.max(0,Math.floor(level/3)-1),talents=[...(p.talents||[])].filter(Boolean);for(const x of PLAN[p.cls])if(talents.length<t&&!talents.includes(x))talents.push(x);
  const u=makeHero({name:p.name,cls:p.cls,level,scores:sc,armor:(extra.arms||[]).find(x=>ARMOR[x]&&wears(p.cls,sc,x))||[c.armor(level),'marineplate','composite','weave'].find(x=>wears(p.cls,sc,x)),...gear(level),mk:gear(level).mk+(extra.mk||0),weapons:arm(c.weapons,(extra.arms||[]).filter(x=>!WEAPONS[x]||FITS[p.cls].includes(WEAPONS[x].base||x))),style:c.style,skills:[...c.skills,...(o?.skills||[]),...(g?.skills||[])],expertise:c.expertise,talents:talents.slice(0,t),path:level>=3?p.path:null});
  if(p.origin==='vat')u.unbreakable=(u.unbreakable||0)+1;u.spMax=u.sp+=extra.sp||0;u.kits=1+(extra.kits||0);u.look=p.look;u.origin=p.origin;u.background=p.background;u.id=p.id;u.scores=sc;u.gear=(extra.arms||[]).filter(x=>!WEAPONS[x]);learn(u,known(p,level),apply);u.sp=u.spMax;u.odMax=u.overdrive||0;u.unbShort=(u.unbreakable||0)-(p.origin==='vat'?1:0);if(extra.bond)apply(u,extra.bond);u.unbMax=u.unbreakable||0;dress(u,extra.arms);if(extra.fit)fitUp(u,extra.fit);return u}

// What a new level brings, in words. Powers unlock by tier.
const KNOWS={fieldtech:'tech',adept:'gift'};
const NEWS={vanguard:{2:'Overdrive: one extra action, back after a breather',5:'Attack twice with each action',8:'Unbreakable: the first time you would drop, you stay at 1 hit point',11:'Attack three times',14:'Adrenal Surge twice between breathers',17:'Overdrive twice',20:'Attack four times'},
  infiltrator:{2:'Dash, Disengage or Hide as a bonus action',5:'Evade: halve one hit each round',8:'You never roll below 10 on Stealth in a fight',11:'Attack twice with each action',20:'One attack each fight is a sure critical'},
  fieldtech:{8:'Your Sentry Drone shoots twice',14:'First-tier powers are free'},adept:{8:'Ward costs nothing',14:'First-tier powers are free'},
  pathfinder:{2:'When your marked foe falls, your next mark is free',5:'Attack twice with each action'},keeper:{5:'Attack twice with each action',7:'Your shelter gives +2 armor',13:'Your shelter gives +3 armor'},
  marshal:{11:'Attack twice, and orders move two allies at once',14:'Rally twice between breathers'},riftblade:{5:'Attack twice with each action',14:'Rift steps are free'}};
// A found weapon takes the place of the first of its kind that the class carries: a gun for a gun, a blade for a blade.
function arm(list,arms=[]){const o=[...list];for(const id of arms||[]){if(!WEAPONS[id])continue;const i=o.findIndex(w=>!!WEAPONS[w].melee===!!WEAPONS[id].melee);if(i>=0)o[i]=id}return o}
// Which weapons each class can handle
export const FITS={vanguard:['autocannon','arcgun','beamrifle','carbine','scattergun','burstrifle','torch','railrifle','sawnoff','harpoon','shouter','prism','maul','pike','arcmaul','axe','gloves'],infiltrator:['baton','smg','longrifle','beamrifle','carbine','laspistol','needler','handcannon','railrifle','sawnoff','chatter','flarepistol','prism','monoblade','heatknife','cutlass','sickle','cable'],fieldtech:['laspistol','arcgun','carbine','beamrifle','smg','needler','burstrifle','torch','handcannon','chatter','flarepistol','chiller','harpoon','baton','heatknife','cable','axe'],adept:['baton','laspistol','smg','carbine','needler','riftgun','flarepistol','chiller','monoblade','heatknife','fork','gloves','sickle'],pathfinder:['longrifle','beamrifle','carbine','arcgun','railrifle','burstrifle','handcannon','harpoon','prism','flarepistol','monoblade','cutlass','heatknife','sickle','axe'],keeper:['scattergun','carbine','laspistol','riftgun','torch','handcannon','sawnoff','shouter','chiller','maul','pike','arcmaul','fork','axe','gloves'],marshal:['baton','carbine','beamrifle','smg','laspistol','arcgun','burstrifle','handcannon','needler','chatter','sawnoff','harpoon','monoblade','cutlass','heatknife','cable'],riftblade:['laspistol','smg','carbine','needler','riftgun','flarepistol','sawnoff','chiller','fork','cutlass','monoblade','sickle','cable','gloves']};
// …and whatever they started out with
for(const c in FITS)for(const w of CLASS[c].weapons)if(!FITS[c].includes(w))FITS[c].push(w);
// 'gun', 'blade' or 'suit'
export const kindOf=slotFor;
export const canCarry=(cls,id)=>worn(id)?!(worn(id)[5].charge&&!CLASSES[cls].power&&!CLASSES[cls].charge&&Object.keys(worn(id)[5]).length<2):ARMOR[id]?CLASSES[cls].armor.includes(ARMOR[id].tier)&&(!ARMOR[id].str||CLASS[cls].scores.str>=ARMOR[id].str)&&(ARMOR[id].tier!=='light'||!CLASSES[cls].armor.includes('medium')):FITS[cls].includes(WEAPONS[id].base||id)&&CLASS[cls].weapons.some(w=>!!WEAPONS[w].melee===!!WEAPONS[id].melee);
export function news(cls,l){const o=[];if(NEWS[cls]?.[l])o.push(NEWS[cls][l]);const k=KNOWS[cls];if(k&&maxTier(l)>maxTier(l-1))for(const p of Object.values(POWERS))if(p.list===k&&p.tier===maxTier(l))o.push('New power: '+p.name);
  if(cls==='infiltrator'&&l%2)o.push(`Precision damage ${Math.ceil(l/2)}d6`);if(cls==='pathfinder'&&TUNE.mark(l)>TUNE.mark(l-1))o.push(`Mark damage ${TUNE.mark(l)}d6`);if(cls==='keeper'){if(TUNE.smite(l)>TUNE.smite(l-1))o.push(`Heavy blow ${TUNE.smite(l)}d8`);o.push(`${TUNE.pool(l)} points of healing touch`)}if(cls==='marshal'&&TUNE.command(l)>TUNE.command(l-1))o.push(`Ordered attacks deal +${TUNE.command(l)}d6`);if(cls==='riftblade'&&TUNE.rift(l)>TUNE.rift(l-1))o.push(`Rift damage ${TUNE.rift(l)}d8`);return o}
