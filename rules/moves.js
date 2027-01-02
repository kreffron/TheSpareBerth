// What a level is for. Every one of them brings something, and nearly every one asks you something.
// Even levels: a step on one of your three trees (trees.js). Odd levels from 3: skill points. And besides:
//  2 knack   3 path   4 abilities   7 abilities, and your path grows   10 abilities and a knack   11 path   13 abilities   15 path   16 abilities, knack   19 abilities, path   20 the last word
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
  cook:['Good Cook','A breather gives everybody back three quarters of what they’ve lost, instead of half.',{}],
  silver:['Silver Tongue','+2 to Persuasion, Deception, Insight and Intimidation.',{skill:{persuasion:2,deception:2,insight:2,intimidation:2}}],
  study:['Quick Study','+2 to Engineering, Systems, Science, Medicine and Lore.',{skill:{engineering:2,systems:2,science:2,medicine:2,lore:2}}],
  arm:['Good Arm','Your grenades throw two more dice, and are harder to dodge.',{arm:1}]};
const FRIEND_KNACK={vanguard:['back','ear','fingers'],infiltrator:['fingers','soft','ear'],fieldtech:['tinker','books','back'],adept:['ear','books','gab'],pathfinder:['ear','soft','back'],keeper:['books','ear','back'],marshal:['gab','ear','books'],riftblade:['back','ear','soft']};
// Your path is your subclass: one of three, chosen at level 3 and kept. It grows by itself at 7, 11, 15 and 19, and nothing it gives is on a tree.
// START: what the newer paths give on the day you choose them (the older ones are written into the engine)
export const START={scout:{init:5,speed:1},overclocker:{charge:3,pow:1},kinetic:{pulse:3},stalker:{speed:2,hit:1},reckoner:{smite:1},banner:{rally:1,sp:4},wayfarer:{charge:3,speed:1}};
export const GROW={
  gunner:[['Wider','You suppress five tiles across instead of three.',{sup:1}],['Bigger Belt','+3 damage with every gun you carry.',{gdmg:3}],['Dug In','+1 armor, and 6 more shields.',{ac:1,sp:6}],['Weather','+2 to hit, and critical hits one number sooner.',{hit:2,crit:1}]],
  shock:[['Shoulder First','+2 movement, and +1 armor.',{speed:2,ac:1}],['Through Them','+3 damage, and critical hits one number sooner.',{dmg:3,crit:1}],['Momentum','+2 movement, and +2 to hit.',{speed:2,hit:2}],['Landslide','+5 damage, and once a rest you stay up at 1 hit point.',{dmg:5,unbreakable:1}]],
  bulwark:[['Plate','8 more shields.',{sp:8}],['Set','+1 armor, and +2 to hit.',{ac:1,hit:2}],['Rooted','Once a rest, you stay up at 1 hit point.',{unbreakable:1}],['The Last Wall','+2 armor, and +4 damage.',{ac:2,dmg:4}]],
  ghost:[['Nobody There','+3 to Stealth, and +1 movement.',{skill:{stealth:3},speed:1}],['Between Heartbeats','+2 to hit, and +2 to Stealth.',{hit:2,skill:{stealth:2}}],['Cold Trail','Another d6 of precision damage.',{prec:1}],['Rumor','Critical hits one number sooner, and +2 movement.',{crit:1,speed:2}]],
  saboteur:[['Bigger Bang','Your mines do 6d6.',{mine:6}],['Fingers in Everything','+2 to hit, and +3 to Systems and Engineering.',{hit:2,skill:{systems:3,engineering:3}}],['Short Fuse','+2 movement, and critical hits one number sooner.',{speed:2,crit:1}],['Chain Reaction','Your mines do 9d6, and you have +3 damage.',{mine:9,dmg:3}]],
  scout:[['Eyes On','+2 to hit.',{hit:2}],['Soft Ground','+2 movement, and +2 to Stealth.',{speed:2,skill:{stealth:2}}],['First Blood','Another d6 of precision damage.',{prec:1}],['Already Gone','Critical hits one number sooner, and +3 damage.',{crit:1,dmg:3}]],
  medic:[['Steady Hands','Two more medkits, and +3 to Medicine.',{kits:2,skill:{medicine:3}}],['House Calls','+2 movement, and 8 more shields.',{speed:2,sp:8}],['Triage','4 more Charge, and +1 armor.',{charge:4,ac:1}],['Last Resort','Once a rest, you stay up at 1 hit point. And 4 more Charge.',{unbreakable:1,charge:4}]],
  droneop:[['Two Pairs of Eyes','Your drone hits half as hard again.',{drone:.5}],['Hardened Link','+1 armor, and 4 more Charge.',{ac:1,charge:4}],['Second Rotor','Your drone hits harder again by half.',{drone:.5}],['Swarm','Your drone hits harder still, and you have 6 more Charge.',{drone:.5,charge:6}]],
  overclocker:[['Bigger Cell','4 more Charge.',{charge:4}],['Clean Signal','Your powers are harder still to resist.',{pow:1}],['Heat Sink','6 more shields, and 2 more Charge.',{sp:6,charge:2}],['Redline','Your powers are much harder to resist, and 4 more Charge.',{pow:2,charge:4}]],
  warden:[['Wider Arms','You can Ward a friend 4 tiles away.',{ward:4}],['Thick Air','+2 armor.',{ac:2}],['Long Arms','You can Ward a friend 6 tiles away, and +1 armor.',{ward:6,ac:1}],['Held Breath','6 more Charge, and 6 more shields.',{charge:6,sp:6}]],
  reader:[['One Step Ahead','+1 armor, and +2 to hit.',{ac:1,hit:2}],['Deep Water','6 more Charge.',{charge:6}],['Second Sight','+2 to hit, and +2 to Insight and Perception.',{hit:2,skill:{insight:2,perception:2}}],['Said Aloud','Critical hits two numbers sooner.',{crit:2}]],
  kinetic:[['Heavier','Your Pulse does another +2 damage.',{pulse:2}],['Deep Breath','4 more Charge.',{charge:4}],['Shear','Critical hits one number sooner, and your Pulse does another +2 damage.',{crit:1,pulse:2}],['Avalanche','Your Pulse does another +4 damage.',{pulse:4}]],
  longshot:[['Settle','+3 damage with every gun you carry.',{gdmg:3}],['Patience','+3 damage.',{dmg:3}],['Windage','+2 to hit, and +1 armor.',{hit:2,ac:1}],['Once','Critical hits two numbers sooner.',{crit:2}]],
  spotter:[['Call It Out','+2 to hit.',{hit:2}],['Everybody See That?','Your mark does another 2d6.',{mark:2}],['Good Ground','+2 movement, and 6 more shields.',{speed:2,sp:6}],['All Together','Your mark does another 2d6, and you have +2 to hit.',{mark:2,hit:2}]],
  stalker:[['Scent','Your mark does another d6.',{mark:1}],['Long Legs','+1 movement, and +2 damage.',{speed:1,dmg:2}],['Patient','Critical hits one number sooner.',{crit:1}],['The Kill','Your mark does another 2d6, and you have +2 to hit.',{mark:2,hit:2}]],
  hearth:[['Banked','A third more healing in your touch.',{pool:.34}],['Room at the Fire','+1 armor, and 10 more shields.',{ac:1,sp:10}],['Warm Hands','Two more medkits, and +2 movement.',{kits:2,speed:2}],['Never Out','Half as much healing again.',{pool:.5}]],
  bastion:[['Planted','+1 armor, and 6 more shields.',{ac:1,sp:6}],['Wider Eaves','Your shelter reaches 4 tiles.',{aura:1}],['Footing','8 more shields, and +2 damage.',{sp:8,dmg:2}],['Nobody Gets Through','+2 armor, and once a rest you stay up at 1 hit point.',{ac:2,unbreakable:1}]],
  reckoner:[['Weight','+2 damage.',{dmg:2}],['Again','Your heavy blow does another d8.',{smite:1}],['Stride','Critical hits one number sooner, and +1 movement.',{crit:1,speed:1}],['Judgment','Your heavy blow does another 2d8, and you have +3 damage.',{smite:2,dmg:3}]],
  tactician:[['On My Word','The attacks you order do another d6.',{command:1}],['In Step','+1 armor, and 6 more shields.',{ac:1,sp:6}],['Clear Voice','Rally once more between breathers.',{rally:1}],['As One','The attacks you order do another 2d6.',{command:2}]],
  duelist:[['Measure','+2 to hit, and +1 armor.',{hit:2,ac:1}],['Feather','+2 armor.',{ac:2}],['Footwork','+2 movement, and +3 damage.',{speed:2,dmg:3}],['The Last Lesson','Critical hits two numbers sooner, and +3 damage.',{crit:2,dmg:3}]],
  banner:[['Louder','The attacks you order do another d6.',{command:1}],['Once More','Rally once more between breathers.',{rally:1}],['Colors','+1 armor, and 6 more shields.',{ac:1,sp:6}],['Hold the Line','The attacks you order do another d6, and you have +2 to hit.',{command:1,hit:2}]],
  edge:[['Arrive','+3 damage.',{dmg:3}],['Cut Twice','+1d8 rift damage.',{rift:1}],['Thin Air','+1 armor, and 3 more Charge.',{ac:1,charge:3}],['No Distance','+2d8 rift damage, and +2 movement.',{rift:2,speed:2}]],
  mirror:[['Polish','3 more Charge, and 6 more shields.',{charge:3,sp:6}],['Silvered','+1 armor, and 4 more Charge.',{ac:1,charge:4}],['Glint','+2 to hit, and +3 damage.',{hit:2,dmg:3}],['Both of You','+2 armor, and critical hits one number sooner.',{ac:2,crit:1}]],
  wayfarer:[['Farther','+1d8 rift damage.',{rift:1}],['Deeper','3 more Charge.',{charge:3}],['Lighter','+1 armor, and critical hits one number sooner.',{ac:1,crit:1}],['No Road','+1d8 rift damage, and 3 more Charge.',{rift:1,charge:3}]]};
// Level 20: one thing, for the last few hours, that nobody else can do
export const LAST={
  again:['Once More','Once between breathers, take a whole extra action.',{overdrive:1}],
  sure:['The One That Counts','Once a fight, your first hit is a sure critical. And +2 to hit.',{perfect:1,hit:2}],
  still:['Still Here','Twice between rests, you stay up at 1 hit point. And +1 armor.',{unbreakable:1,unbreakable2:1,ac:1}]};
const LAST_FOR={vanguard:'still',infiltrator:'again',fieldtech:'again',adept:'again',pathfinder:'sure',keeper:'still',marshal:'again',riftblade:'again'};
import {STUNT,STUNT_AT,SCHOOL,stunts,carried,learnable,LIST,count as slots,tierAt} from './arts.js';import {POWERS,SKILLS} from './data.js';
import {TREE_AT,SKILL_AT,MASTERY,points,fair,fill,oldRoad,view,skillPoints,fairRanks,fillRanks,ROAD} from './trees.js';import {scoresAt,trained} from './hero.js';
export const KNACK_AT=[2,10,16],GROW_AT=[7,11,15,19];
export const count=(L,l)=>L.filter(x=>x<=l).length;
// What this person knows at this level, filling in anything they were never asked about
// What the path has taught by this level: steps on a tree that cost no point
// Paths and trees share nothing now, so a path never teaches a step. Kept so that nothing which asks has to change
export const taught=()=>[];
// The steps taken with points, as they stand at this level. own: only what was really chosen, nothing filled in
export function steps(p,level,own){const free=taught(p,level),n=points(level);if(own)return fair(p.cls,p.tree,n,free);const old=!p.tree&&(p.moves||p.talents)?[...(p.talents||[]),...(p.moves||[])]:null;return fill(p.cls,p.tree,n,free,old?oldRoad(p.cls,old):ROAD[p.cls])}
// Skill points: how many there are to spend by this level, and where they’ve gone
export const ALL=Object.keys(SKILLS);
// Your Intelligence as it stood before the level counts, so the points don’t change while you’re choosing
export const ranksDue=(p,level)=>skillPoints(level,l=>scoresAt(p,l-1).int);
export const ranks=(p,level,own)=>own?fairRanks(p.ranks,ranksDue(p,level),ALL):fillRanks(p.ranks,ranksDue(p,level),ALL,trained(p));
export function known(p,level,friend=p.id&&p.id!=='you'){const fill=(have,n,list)=>{const o=(have||[]).slice(0,n).filter(Boolean);for(const x of list)if(o.length<n&&!o.includes(x))o.push(x);return o};
  const path=level>=3?p.path:null,grow=(GROW[path]||[]).slice(0,count(GROW_AT,level)),tree=p.exact?[...(p.exact.talents||[]),...(p.exact.moves||[])]:steps(p,level); // exact: for tests and tools. Just these, whatever the trees say
  return{tree,moves:tree.filter(k=>MOVE[k]||MASTERY[k]),talents:tree.filter(k=>!MOVE[k]&&!MASTERY[k]),ranks:ranks(p,level),stunts:stunts(p,level),powers:carried(p,level,POWERS),knacks:friend?fill(p.knacks,count(KNACK_AT,level),FRIEND_KNACK[p.cls]):(p.knacks||[]).slice(0,count(KNACK_AT,level)).filter(Boolean),grow,last:level>=20?(LAST[p.last]?p.last:friend||p.last!==undefined?LAST_FOR[p.cls]:null):null}}
const parts={sup:'supR',mine:'mineDice',drone:'droneX',ward:'wardR'};
// What a level asks. Each: {what, ask, from: [[id, name, text]…], n}
export function asks(p,l,charge){const k=known(p,l-1),o=[];if(KNACK_AT.includes(l))o.push({what:'knacks',slot:count(KNACK_AT,l)-1,ask:'Choose a knack',from:Object.entries(KNACK).filter(([id])=>!k.knacks.includes(id)).map(([id,v])=>[id,v[0],v[1]])});
  {const free=taught(p,l),base=p.tree||steps(p,l-1),have=fair(p.cls,base,points(l),free),need=points(l)-have.length;if(need>0)o.push({what:'tree',need,have,free,ask:need>1?`Take ${need} steps on your trees`:'Take a step on one of your trees',trees:view(p.cls,have,free)})}
  if(SKILL_AT.includes(l)){const base=p.ranks?ranks(p,l,true):ranks(p,l-1),due=ranksDue(p,l),left=due-Object.values(base).reduce((a,b)=>a+b,0);if(left>0)o.push({what:'ranks',points:left,have:base,ask:left>1?`${left} skill points to spend`:'A skill point to spend'})}
  if(STUNT_AT.includes(l)&&SCHOOL[p.cls])o.push({what:'stunts',slot:count(STUNT_AT,l)-1,ask:'Learn a technique. Once a fight',from:SCHOOL[p.cls].filter(id=>!k.stunts.includes(id)).map(id=>[id,STUNT[id][0],STUNT[id][1]])});
  if(LIST[p.cls]&&l>1&&(slots(l)>slots(l-1)||tierAt(l)>tierAt(l-1))&&learnable(p.cls,l,POWERS).length>slots(l)||LIST[p.cls]&&l>1&&tierAt(l)>tierAt(l-1))o.push(powerAsk(p,l));
  if(l===20)o.push({what:'last',ask:'The last word',from:Object.entries(LAST).map(([id,v])=>[id,v[0],v[1]])});return o}
// Which powers you carry: a whole handful, not one at a time
export const powerLine=k=>{const p=POWERS[k];return`${p.cost?p.cost+' Charge':'Free'}, ${p.cast==='bonus'?'bonus action':'action'}. ${p.long||p.tell||''}`};
export const powerAsk=(p,l)=>{const n=Math.min(slots(l),learnable(p.cls,l,POWERS).length);return{what:'powers',many:n,ask:`Choose the ${n} powers you carry`,have:carried(p,l,POWERS),from:learnable(p.cls,l,POWERS).map(id=>[id,POWERS[id].name,powerLine(id)])}};
// …and what it simply gives you
export const gift=(p,l)=>GROW_AT.includes(l)&&p.path?GROW[p.path][count(GROW_AT,l)-1]:null;
// Put it all on somebody’s sheet. give is bonds.js’s apply: armor, hits, skills and so on.
export function learn(u,k,give){const t=u.t={};if(k.powers?.length)u.powers=k.powers;if(k.stunts?.length)u.stunts=k.stunts;for(const m of k.moves)t[m]=1;const put=g=>{const{gdmg,move,sup,mine,drone,ward,mark,pool,aura,command,rift,overdrive,perfect,unbreakable2,arm,init,prec,pow,pulse,smite,rally,...rest}=g;if(arm)u.arm=true;if(init)u.sling=(u.sling||0)+init;if(prec&&u.precision)u.precision+=prec;if(pow){u.powDC+=pow;u.powAtk+=pow;for(const w of u.weapons)if(w.power)w.atk+=pow}if(pulse)for(const w of u.weapons)if(w.id==='pulse')w.bonus+=pulse;if(smite&&u.smite)u.smite+=smite;if(rally&&u.rallyMax){u.rallyMax+=rally;u.rallies=u.rallyMax}if(gdmg)for(const w of u.weapons)if(!w.melee&&!w.power)w.bonus+=gdmg;if(move)t[move]=1;if(sup)u.supR=(u.supR||1)+sup;if(mine)u.mineDice=mine;if(drone)u.droneX=(u.droneX||1)+drone;if(ward)u.wardR=ward;if(mark)u.markDice+=mark;if(pool&&u.poolMax){u.poolMax=u.pool=Math.floor(u.poolMax*(1+pool))}if(aura)u.auraR+=aura;if(command)u.command+=command;if(rift)u.rift+=rift;if(overdrive)u.overdrive=u.overdriveMax=(u.overdrive||0)+1;if(perfect)u.perfect=u.perfectMax=1;if(unbreakable2)u.unbreakable=(u.unbreakable||0)+1;give(u,rest)};
  for(const n of k.knacks){put(KNACK[n][2]);t['k-'+n]=1}if(START[u.path])put(START[u.path]);for(const g of k.grow)put(g[2]);if(k.last)put(LAST[k.last][2]);u.know=k;return u}
// Has anybody in the crew got this knack?
export const has=(party,n)=>party.some(u=>u.t?.['k-'+n]);
