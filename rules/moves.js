// What a level is for. Every one of them brings something, and nearly every one asks you something.
//  2 knack   3 path   4 abilities   5 move   6 talent   7 abilities, and your path grows   8 move   9 talent   10 abilities and a knack
// 11 move   12 talent   13 abilities, path   14 move   15 talent   16 abilities, knack   17 move   18 talent   19 abilities, path   20 the last word
export const MOVE={
  cleave:['Follow Through','When you hit somebody up close, somebody else who’s beside both of you takes three quarters as much.'],
  opener:['First Word','Your first hit each turn does extra damage equal to your level, if they haven’t been hurt yet.'],
  closer:['Last Word','+2 to hit, and extra damage equal to half your level, against anybody below half their hit points.'],
  chain:['Arc Jump','Shock, thermal and force shots, and your Pulse or Arc Bolt, jump to one more enemy within 3 tiles, for just as much.'],
  press:['Press On','Once a turn, when you put somebody down, you get your bonus action back, 3 more tiles, and advantage on your next attack.'],
  trip:['Low Blow','Your first hit each turn can knock them flat.'],
  nail:['Heads Down','Your first shot to hit each turn pins them: half the movement, and worse aim, until you act again.'],
  breath:['Breathe Out','If you haven’t moved this turn, your guns have +2 to hit, and extra damage equal to half your level.'],
  running:['Running Start','If you’ve moved 4 tiles or more, your first hit does extra damage equal to your level.'],
  dig:['Dig In','+2 more armor whenever something’s covering you.'],
  riposte:['Give and Take','Once a round, when somebody beside you hits you, you hit them back.'],
  notoday:['Not Today','Once a fight, when a friend within 4 tiles goes down, they get straight back up, with twice your level in hit points.'],
  shoulder:['Shoulder to Shoulder','+1 to hit for each friend beside you, up to 2.'],
  mendself:['Walk It Off','If nobody’s hurt you since your last turn, you get back hit points equal to twice your level.'],
  cell:['Spare Cell','You get 2 Charge back whenever you roll a critical, or put somebody down.'],
  shields:['Shields Up','Your whole crew starts every fight with extra shields equal to half your level.'],
  vanish:['Out of Sight','You start every fight hidden.'],
  hands:['Field Hands','Your medkits, and anything else you heal with, put back shields equal to your level as well.']};
// The eight that each class can learn, best first: a friend who hasn’t been told otherwise takes them in this order
export const OFFER={
  vanguard:['cleave','closer','nail','notoday','running','riposte','mendself','dig'],
  infiltrator:['opener','press','vanish','closer','breath','running','trip','dig'],
  fieldtech:['chain','hands','cell','shields','notoday','dig','breath','mendself'],
  adept:['chain','cell','shields','opener','notoday','mendself','closer','dig'],
  pathfinder:['breath','opener','nail','closer','vanish','press','dig','shoulder'],
  keeper:['cleave','notoday','hands','shoulder','riposte','mendself','shields','trip'],
  marshal:['shoulder','shields','closer','notoday','nail','riposte','press','breath'],
  riftblade:['running','cleave','cell','press','riposte','trip','opener','mendself']};
export const KNACK={
  fingers:['Light Fingers','+3 to Sleight of Hand. Locks forgive you more.',{skill:{sleight:3}}],
  soft:['Soft Step','+3 to Stealth. It takes people longer to be sure they saw you.',{skill:{stealth:3}}],
  tinker:['Tinkerer','+3 to Engineering and Systems.',{skill:{engineering:3,systems:3}}],
  gab:['Gift of the Gab','+3 to Persuasion and Deception.',{skill:{persuasion:3,deception:3}}],
  ear:['Good Listener','+3 to Insight and Perception.',{skill:{insight:3,perception:3}}],
  back:['Strong Back','+3 to Athletics and Acrobatics, and you carry one more medkit.',{kits:1,skill:{athletics:3,acrobatics:3}}],
  books:['Read Everything','+3 to Lore, Science and Medicine.',{skill:{lore:3,science:3,medicine:3}}],
  haggle:['Haggler','Everything’s a quarter cheaper, and every fight you win pays a quarter more.',{}],
  scrounge:['Scrounger','One fight in three that you win, you find something: a medkit, or a charge to throw.',{}],
  cook:['Good Cook','A breather gives everybody back three quarters of what they’ve lost, instead of half.',{}]};
const FRIEND_KNACK={vanguard:['back','ear','fingers'],infiltrator:['fingers','soft','ear'],fieldtech:['tinker','books','back'],adept:['ear','books','gab'],pathfinder:['ear','soft','back'],keeper:['books','ear','back'],marshal:['gab','ear','books'],riftblade:['back','ear','soft']};
// Your path, at 7, 13 and 19
export const GROW={
  gunner:[['Wider','You suppress five tiles across instead of three.',{sup:1}],['Bigger Belt','+3 damage with every gun you carry.',{gdmg:3}],['Weather','+2 to hit, and critical hits one number sooner.',{hit:2,crit:1}]],
  shock:[['Shoulder First','+2 movement, and +1 armor.',{speed:2,ac:1}],['Low Blow','Your first hit each turn can knock them flat.',{move:'trip'}],['Landslide','+5 damage, and once a rest you stay up at 1 hit point.',{dmg:5,unbreakable:1}]],
  ghost:[['Nobody There','You start every fight hidden.',{move:'vanish'}],['Between Heartbeats','+2 to hit, and +2 to Stealth.',{hit:2,skill:{stealth:2}}],['Rumor','Critical hits one number sooner, and +2 movement.',{crit:1,speed:2}]],
  saboteur:[['Bigger Bang','Your mines do 6d6.',{mine:6}],['Fingers in Everything','+2 to hit, and +3 to Systems and Engineering.',{hit:2,skill:{systems:3,engineering:3}}],['Chain Reaction','Your mines do 9d6, and you have +3 damage.',{mine:9,dmg:3}]],
  medic:[['Field Hands','Whatever you heal with puts back shields, too.',{move:'hands'}],['House Calls','+2 movement, and two more medkits.',{speed:2,kits:2}],['Not Today','Once a fight, a friend who goes down near you gets straight back up.',{move:'notoday'}]],
  droneop:[['Two Pairs of Eyes','Your drone hits half as hard again.',{drone:.5}],['Arc Jump','Shock, thermal and force shots jump to one more enemy.',{move:'chain'}],['Swarm','Your drone hits twice as hard, and you have 6 more Charge.',{drone:.5,charge:6}]],
  warden:[['Wider Arms','You can Ward a friend 4 tiles away.',{ward:4}],['Thick Air','+2 armor.',{ac:2}],['Not Today','Once a fight, a friend who goes down near you gets straight back up.',{move:'notoday'}]],
  reader:[['One Step Ahead','+1 armor, and +2 to hit.',{ac:1,hit:2}],['Deep Water','6 more Charge.',{charge:6}],['Said Aloud','Critical hits two numbers sooner.',{crit:2}]],
  longshot:[['Breathe Out','If you haven’t moved, +2 to hit, and more damage.',{move:'breath'}],['Patience','+3 damage.',{dmg:3}],['Once','Critical hits two numbers sooner.',{crit:2}]],
  spotter:[['Heads Down','Your first shot to hit each turn pins them.',{move:'nail'}],['Everybody See That?','Your mark does another 2d6.',{mark:2}],['All Together','Your mark does another 2d6, and you have +2 to hit.',{mark:2,hit:2}]],
  hearth:[['Banked','A third more healing in your touch.',{pool:.34}],['Room at the Fire','+1 armor, and 10 more shields.',{ac:1,sp:10}],['Never Out','Half as much healing again.',{pool:.5}]],
  bastion:[['Planted','+1 armor, and 6 more shields.',{ac:1,sp:6}],['The Long Wall','Your shelter reaches 4 tiles.',{aura:1}],['Nobody Gets Through','+2 armor, and once a rest you stay up at 1 hit point.',{ac:2,unbreakable:1}]],
  tactician:[['On My Word','The attacks you order do another d6.',{command:1}],['Shields Up','Your crew starts every fight with extra shields.',{move:'shields'}],['As One','The attacks you order do another 2d6.',{command:2}]],
  duelist:[['Give and Take','When somebody beside you hits you, you hit them back.',{move:'riposte'}],['Feather','+2 armor.',{ac:2}],['The Last Lesson','Critical hits two numbers sooner, and +3 damage.',{crit:2,dmg:3}]],
  edge:[['Running Start','Move 4 tiles, and your first hit does more.',{move:'running'}],['Cut Twice','+1d8 rift damage.',{rift:1}],['No Distance','+2d8 rift damage, and +2 movement.',{rift:2,speed:2}]],
  mirror:[['Give and Take','When somebody beside you hits you, you hit them back.',{move:'riposte'}],['Silvered','+1 armor, and 4 more Charge.',{ac:1,charge:4}],['Both of You','+2 armor, and critical hits one number sooner.',{ac:2,crit:1}]]};
// Level 20: one thing, for the last few hours, that nobody else can do
export const LAST={
  again:['Once More','Once between breathers, take a whole extra action.',{overdrive:1}],
  sure:['The One That Counts','Once a fight, your first hit is a sure critical. And +2 to hit.',{perfect:1,hit:2}],
  still:['Still Here','Twice between rests, you stay up at 1 hit point. And +1 armor.',{unbreakable:1,unbreakable2:1,ac:1}]};
const LAST_FOR={vanguard:'still',infiltrator:'again',fieldtech:'again',adept:'again',pathfinder:'sure',keeper:'still',marshal:'again',riftblade:'again'};
import {STUNT,STUNT_AT,SCHOOL,stunts,carried,learnable,LIST,count as slots,tierAt} from './arts.js';import {POWERS} from './data.js';
export const MOVE_AT=[5,8,11,14,17],KNACK_AT=[2,10,16],GROW_AT=[7,13,19];
export const count=(L,l)=>L.filter(x=>x<=l).length;
// What this person knows at this level, filling in anything they were never asked about
export function known(p,level,friend=p.id&&p.id!=='you'){const fill=(have,n,list)=>{const o=(have||[]).slice(0,n).filter(Boolean);for(const x of list)if(o.length<n&&!o.includes(x))o.push(x);return o};
  const path=level>=3?p.path:null,grow=(GROW[path]||[]).slice(0,count(GROW_AT,level)),given=grow.map(g=>g[2].move).filter(Boolean);
  return{moves:fill(p.moves,count(MOVE_AT,level),OFFER[p.cls].filter(k=>!given.includes(k))),stunts:stunts(p,level),powers:carried(p,level,POWERS),knacks:friend?fill(p.knacks,count(KNACK_AT,level),FRIEND_KNACK[p.cls]):(p.knacks||[]).slice(0,count(KNACK_AT,level)).filter(Boolean),grow,last:level>=20?(LAST[p.last]?p.last:friend||p.last!==undefined?LAST_FOR[p.cls]:null):null}}
const parts={sup:'supR',mine:'mineDice',drone:'droneX',ward:'wardR'};
// What a level asks. Each: {what, ask, from: [[id, name, text]…], n}
export function asks(p,l,charge){const k=known(p,l-1),o=[];if(KNACK_AT.includes(l))o.push({what:'knacks',slot:count(KNACK_AT,l)-1,ask:'Choose a knack',from:Object.entries(KNACK).filter(([id])=>!k.knacks.includes(id)).map(([id,v])=>[id,v[0],v[1]])});
  if(MOVE_AT.includes(l)){const g=(GROW[p.path]||[]).slice(0,count(GROW_AT,l)).map(x=>x[2].move);o.push({what:'moves',slot:count(MOVE_AT,l)-1,ask:'Learn a move',from:OFFER[p.cls].filter(id=>!k.moves.includes(id)&&!g.includes(id)&&(id!=='cell'||charge)).map(id=>[id,...MOVE[id]])})}
  if(STUNT_AT.includes(l)&&SCHOOL[p.cls])o.push({what:'stunts',slot:count(STUNT_AT,l)-1,ask:'Learn a technique. Once a fight',from:SCHOOL[p.cls].filter(id=>!k.stunts.includes(id)).map(id=>[id,STUNT[id][0],STUNT[id][1]])});
  if(LIST[p.cls]&&l>1&&(slots(l)>slots(l-1)||tierAt(l)>tierAt(l-1))&&learnable(p.cls,l,POWERS).length>slots(l)||LIST[p.cls]&&l>1&&tierAt(l)>tierAt(l-1))o.push(powerAsk(p,l));
  if(l===20)o.push({what:'last',ask:'The last word',from:Object.entries(LAST).map(([id,v])=>[id,v[0],v[1]])});return o}
// Which powers you carry: a whole handful, not one at a time
export const powerLine=k=>{const p=POWERS[k];return`${p.cost?p.cost+' Charge':'Free'}, ${p.cast==='bonus'?'bonus action':'action'}. ${p.long||p.tell||''}`};
export const powerAsk=(p,l)=>{const n=Math.min(slots(l),learnable(p.cls,l,POWERS).length);return{what:'powers',many:n,ask:`Choose the ${n} powers you carry`,have:carried(p,l,POWERS),from:learnable(p.cls,l,POWERS).map(id=>[id,POWERS[id].name,powerLine(id)])}};
// …and what it simply gives you
export const gift=(p,l)=>GROW_AT.includes(l)&&p.path?GROW[p.path][count(GROW_AT,l)-1]:null;
// Put it all on somebody’s sheet. give is bonds.js’s apply: armor, hits, skills and so on.
export function learn(u,k,give){const t=u.t={};if(k.powers?.length)u.powers=k.powers;if(k.stunts?.length)u.stunts=k.stunts;for(const m of k.moves)t[m]=1;const put=g=>{const{gdmg,move,sup,mine,drone,ward,mark,pool,aura,command,rift,overdrive,perfect,unbreakable2,...rest}=g;if(gdmg)for(const w of u.weapons)if(!w.melee&&!w.power)w.bonus+=gdmg;if(move)t[move]=1;if(sup)u.supR=(u.supR||1)+sup;if(mine)u.mineDice=mine;if(drone)u.droneX=(u.droneX||1)+drone;if(ward)u.wardR=ward;if(mark)u.markDice+=mark;if(pool&&u.poolMax){u.poolMax=u.pool=Math.floor(u.poolMax*(1+pool))}if(aura)u.auraR+=aura;if(command)u.command+=command;if(rift)u.rift+=rift;if(overdrive)u.overdrive=u.overdriveMax=(u.overdrive||0)+1;if(perfect)u.perfect=u.perfectMax=1;if(unbreakable2)u.unbreakable=(u.unbreakable||0)+1;give(u,rest)};
  for(const n of k.knacks){put(KNACK[n][2]);t['k-'+n]=1}for(const g of k.grow)put(g[2]);if(k.last)put(LAST[k.last][2]);u.know=k;return u}
// Has anybody in the crew got this knack?
export const has=(party,n)=>party.some(u=>u.t?.['k-'+n]);
