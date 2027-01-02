// Rules engine: no graphics, no globals. The same seed always gives the same fight.
import {dying,leading} from './tricks.js';import {loaded} from './stims.js';import {MORE,cast} from './arts.js';import {WEAPONS,ARMOR,SHIELDS,CLASSES,POWERS,ENEMIES,SKILLS,RANKS,maxTier,GRENADES} from './data.js';
// The game listens to these events to animate a fight: s.on = event => ...
const say=(s,t,o)=>s.on&&s.on({t,...o});
export const mod=s=>Math.floor((s-10)/2);
export const prof=l=>2+Math.floor((l-1)/4);
export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const die=(r,n)=>1+Math.floor(r()*n);
export const parse=s=>{const m=/^(\d+)d(\d+)$/.exec(s);return[+m[1],+m[2]]};
export const avg=s=>{const[n,d]=parse(s);return n*(d+1)/2};
export function rollDice(r,s,mult=1){const[n,d]=parse(s);let t=0;for(let i=0;i<n*mult;i++)t+=die(r,d);return t}
// adv: >0 advantage, <0 disadvantage, 0 straight. Callers pass 1/-1/0 after cancelling.
export function dice20(r,adv=0){const a=die(r,20);if(!adv)return{roll:a,dice:[a]};const b=die(r,20);return{roll:adv>0?Math.max(a,b):Math.min(a,b),dice:[a,b]}}
export const d20=(r,adv=0)=>dice20(r,adv).roll;
export function check(r,{bonus=0,dc,adv=0}){const roll=d20(r,adv),total=roll+bonus;return{roll,total,success:total>=dc,margin:total-dc}}
export const dist=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));

export function makeHero({name,cls,level,scores,armor,shield='light',weapons,mk=0,skills=[],style,expertise=[],talents=[],amk=0,path=null,ranks=null}){
  const T=t=>talents.includes(t),atWill=level>=17?4:level>=11?3:level>=5?2:1;
  const c=CLASSES[cls],m=Object.fromEntries(Object.entries(scores).map(([k,v])=>[k,mod(v)]));
  const pb=prof(level),a=ARMOR[armor];
  if(!c.armor.includes(a.tier))throw new Error(`${c.name} is not trained in ${a.name}`);
  if(a.str&&scores.str<a.str)throw new Error(`${a.name} needs Strength ${a.str}`);
  const hp=c.die+m.con+(level-1)*(c.die/2+1+m.con)+(T('tough')?2*level:0);
  const arms=weapons.map(id=>{const w={...WEAPONS[id]};if(path==='gunner'&&w.twoHanded&&!w.melee)w.suppress=true;
    let ab=w.melee?(w.finesse?Math.max(m.str,m.dex):m.str):(w.heavy?m.str:m.dex);
    if(cls==='fieldtech'&&!w.melee&&!w.heavy)ab=Math.max(ab,m.int);
    if((cls==='adept'||cls==='riftblade'||cls==='keeper')&&w.melee)ab=Math.max(ab,m.wis);
    if(cls==='marshal'&&!w.heavy)ab=Math.max(ab,m.cha);
    return{...w,id,atk:ab+pb+mk+(w.plus||0)+(w.acc||0)+(style==='marksman'&&!w.melee?2:0),bonus:ab+mk+(w.plus||0)+(w.pow||0)+(style==='breacher'&&(w.melee||w.close)?2:0)}});
  const pw=c.power?m[c.power]:0;
  if(cls==='adept')arms.push({id:'pulse',name:'Pulse',dice:atWill+'d10',type:'force',range:[12,12],close:true,atk:pb+pw,bonus:pw,power:true});
  if(cls==='fieldtech')arms.push({id:'arcbolt',name:'Arc Bolt',dice:atWill+'d10',type:'shock',range:[12,12],atk:pb+pw,bonus:0,power:true});
  const skill=Object.fromEntries(Object.entries(SKILLS).map(([s,ab])=>[s,(ranks?.[s]||0)+(s==='stealth'?a.quiet||0:0)+m[ab]+(expertise.includes(s)?2*pb:skills.includes(s)?pb:0)+(T('silver')&&/persuasion|deception|insight|intimidation/.test(s)||T('study')&&/engineering|systems|science|medicine|lore/.test(s)?2:0)]));
  return base({name,cls,level,side:'hero',hp,ac:a.base+(a.plus||0)+Math.min(m.dex,a.dexMax)+(style==='bulwark'?1:0)+(cls==='adept'&&level>=11?2:0)+amk,sp:SHIELDS[shield].max+(T('tuner')?level:0),rec:SHIELDS[shield].rec,
    speed:(T('swift')?8:6)+(a.fast||0),armor,mods:m,talents,path,critOn:T('critical')?19:20,sharp:T('marksman'),saves:Object.fromEntries(Object.keys(m).map(k=>[k,m[k]+(c.saves.includes(k)?pb:0)])),weapons:arms,pb,skill,
    attacks:cls==='vanguard'?(level>=20?4:level>=11?3:level>=5?2:1):cls==='infiltrator'||cls==='marshal'?(level>=11?2:1):['pathfinder','keeper','riftblade'].includes(cls)?(level>=5?2:1):1,chargeMax:c.power?1+2*level+(T('reserves')?Math.ceil(level/2):0):c.charge?3+Math.floor(level/2)+(T('reserves')?Math.ceil(level/2):0):0,
    ...extras(cls,level,path),...(T('guard')&&cls!=='keeper'?{aura:1,auraR:1}:{}),grit:T('grit'),breaker:T('breaker'),quick:T('quick'),arm:T('arm'),fmed:T('medic'),windMax:T('wind')?1:0,wind:T('wind')?1:0,
    unbreakable:cls==='vanguard'&&level>=8?1:0,powDC:8+pb+pw,powAtk:pb+pw,powMod:pw,
    precision:cls==='infiltrator'?Math.ceil(level/2):0,surge:cls==='vanguard'?(level>=14?2:1):0,overdrive:cls==='vanguard'?(level>=17?2:level>=2?1:0):0,perfect:cls==='infiltrator'&&level>=20?1:0,
    kits:1});
}
// The four classes that came later keep their numbers together, so they are easy to balance.
export const TUNE={mark:l=>Math.ceil(l/4),smite:l=>Math.ceil(l/3),pool:l=>5*l,command:l=>Math.ceil(l/5),rift:l=>Math.ceil(l/3)};
function extras(cls,level,path){
  if(cls==='pathfinder')return{markDice:TUNE.mark(level)};
  if(cls==='keeper'){const n=Math.floor(TUNE.pool(level)*(path==='hearth'?1.5:1));return{smite:TUNE.smite(level),pool:n,poolMax:n,aura:level>=13?3:level>=7?2:1,auraR:path==='bastion'?3:2,brave:true}}
  if(cls==='marshal')return{command:TUNE.command(level),rallies:level>=14?2:1,rallyMax:level>=14?2:1};
  if(cls==='riftblade')return{rift:TUNE.rift(level),brave:true};
  return{}}
export function makeEnemy(id,n=1,rank=1){const b=ENEMIES[id],R=RANKS[rank],mods=Object.fromEntries(Object.entries(b.mods).map(([k,v])=>[k,v+R.save]));
  const e={...b,hp:Math.round(b.hp*R.hp),ac:b.ac+R.ac,sp:Math.round((b.sp||0)*R.sp),rec:Math.round((b.rec||0)*R.sp),mods,weapons:b.weapons.map(w=>{const[c,d]=parse(w.dice);return{...w,dice:`${c+R.dice}d${d}`,atk:w.atk+R.atk,bonus:w.bonus+R.dmg}})};
  return base({pb:1+rank,...e,kind:id,rank,name:`${R.name?R.name+' ':''}${e.name} ${n}`,side:'enemy',saves:e.mods,skill:{perception:e.mods.wis},attacks:e.attacks||1,rec:e.rec||0,sp:e.sp||0,chargeMax:0})}
function base(u){return{once:{},...u,hpMax:u.hp,spMax:u.sp,charge:u.chargeMax||0,x:0,y:0,down:false,dead:false,fails:0,succ:0,hit:false,react:true,cond:{},sustain:null,stats:{dmg:0,downs:0,taken:0}}}

// What where you stand is worth. low and high: cover. open: nothing to hide behind at all. flank: you've got cover, and they've come round it.
// close: a gun at three squares or nearer. melee: hitting somebody with your hands is easier than shooting them. belt: blast charges everybody starts a fight with. breaks: blasts take cover with them. care: how much somebody with a gun minds being shot at, when they're choosing where to stand
export const ODDS={low:3,high:7,wall:3,open:1,flank:2,flankCrit:19,close:1,melee:2,belt:1,breaks:1,care:.6,log:null};
// Map cells: . floor  o low cover  P high cover  # wall  ^ raised floor
export const at=(s,x,y)=>s.map[y]?.[x]??'#';
// Ready a hero for a new fight, or pick everyone up after one.
export function fresh(u){if(u.know&&u.t)for(const k of['notoday'])if(k in u.t)u.t[k]=1;u.done=null;u.once={};if(u.perfectMax)u.perfect=u.perfectMax;Object.assign(u,{sly:false,eager:0,brew:null,gun:null,cond:{},sustain:null,droneOn:false,droneReady:false,overwatch:false,down:false,dead:false,fails:0,succ:0,hit:false,react:true,wind:u.windMax||0,sp:u.spMax,stats:{dmg:0,downs:0,taken:0},missed:false,verse:0});if(u.hp<1)u.hp=1}
export const open=c=>c==='.'||c==='^';
// Height, in meters. A map that has any carries it along with it. You can walk up or down a step, but not a ledge.
export const LEDGE=.8;export const up=(s,x,y)=>{const u=s.map.ups;return u?u[y]?.[x]||0:s.map[y]?.[x]==='^'?.7:0};
export const level=(s,a,b)=>Math.abs(up(s,a.x,a.y)-up(s,b.x,b.y))<=LEDGE;
export const over_=(s,a,b)=>up(s,a.x,a.y)-up(s,b.x,b.y)>.6;
export const climbs=(s,x,y,X,Y)=>{if(!s.map.ups)return true;const h=up(s,x,y),ok=(a,b)=>Math.abs(up(s,a,b)-h)<=LEDGE;return ok(X,Y)&&(x===X||y===Y||ok(X,y)&&ok(x,Y))};
export const withUps=(map,from)=>{if(from.ups)map.ups=from.ups;if(from.fixed)map.fixed=from.fixed;return map};
export function line(a,b){ // same tiles whichever end you start from
  if(a.x>b.x||(a.x===b.x&&a.y>b.y))return line(b,a).reverse();
  const n=dist(a,b),out=[];for(let i=1;i<n;i++)out.push({x:Math.round(a.x+(b.x-a.x)*i/n),y:Math.round(a.y+(b.y-a.y)*i/n)});return out}
// Sight and cover only depend on the map, so remember each answer.
const memo=new WeakMap();
function table(s){let t=memo.get(s.map);if(!t)memo.set(s.map,t=new Map());return t}
function lookup(s,a,b){const t=table(s),k=((a.y*100+a.x)*100+b.y)*100+b.x;let v=t.get(k);if(v===undefined)t.set(k,v=(rawSees(s,a,b)?1:0)|rawCover(s,a,b)<<1);return v}
export const sees=(s,a,b)=>(lookup(s,a,b)&1)===1;
export const cover=(s,a,t)=>lookup(s,a,t)>>1;
function rawSees(s,a,b){for(const p of line(a,b)){const c=at(s,p.x,p.y);if(c==='#')return false;if(c==='P'&&dist(p,a)>1&&dist(p,b)>1)return false}return true}
// From above, you can see over anything low. From below, the edge they're standing behind is worth something
// Whatever's beside you counts against anybody on that side of it, corner to corner: straight on, or up to a bit past a diagonal. Something at your corner only counts from
// that corner. The end of a wall you're leaning out from is as good as a crate
const BESIDE=[[0,-1,.57],[1,0,.57],[0,1,.57],[-1,0,.57],[1,-1,.89],[1,1,.89],[-1,1,.89],[-1,-1,.89]];
function rawCover(s,a,t){if(dist(a,t)<2)return 0;const dx=a.x-t.x,dy=a.y-t.y,d=Math.hypot(dx,dy);let best=over_(s,t,a)?ODDS.low:0;for(const[x,y,min]of BESIDE){const c=at(s,t.x+x,t.y+y),k=c==='P'?ODDS.high:c==='#'?ODDS.wall:c==='o'&&!over_(s,a,t)?ODDS.low:0;if(k>best&&(dx*x+dy*y)/(d*Math.hypot(x,y))>=min&&!(x&&y&&c==='#'))best=k}return best}
// The part of a map you can really walk about in: the biggest piece of open floor
const floors=new WeakMap();export function floor(map){if(floors.has(map))return floors.get(map);const seen=new Set();let best=new Set();map.forEach((row,y)=>[...row].forEach((c,x)=>{if(!open(c)||seen.has(x+','+y))return;const part=new Set([x+','+y]),q=[[x,y]];seen.add(x+','+y);for(let i=0;i<q.length;i++)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=q[i][0]+a,Y=q[i][1]+b,k=X+','+Y;if(open(map[Y]?.[X]||'#')&&!seen.has(k)){seen.add(k);part.add(k);q.push([X,Y])}}if(part.size>best.size)best=part}));floors.set(map,best);return best}
export const foes=(s,u)=>s.units.filter(v=>v.side!==u.side&&!v.dead&&!v.down);
export const friends=(s,u)=>s.units.filter(v=>v.side===u.side&&!v.dead);
export const occupied=(s,x,y,me)=>s.units.some(v=>v!==me&&!v.dead&&!v.down&&v.x===x&&v.y===y);
export function reach(s,u,steps){ // breadth-first; returns Map key -> {x,y,d,prev}
  const k=(x,y)=>y*100+x,m=new Map([[k(u.x,u.y),{x:u.x,y:u.y,d:0,prev:null}]]),q=[m.get(k(u.x,u.y))];
  for(let i=0;i<q.length;i++){const p=q[i];if(p.d>=steps)continue;for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){if(!dx&&!dy)continue;
    const x=p.x+dx,y=p.y+dy;if(m.has(k(x,y))||!open(at(s,x,y))||occupied(s,x,y,u))continue;
    if(dx&&dy&&!open(at(s,p.x+dx,p.y))&&!open(at(s,p.x,p.y+dy))||!climbs(s,p.x,p.y,x,y))continue;
    const n={x,y,d:p.d+1,prev:p};m.set(k(x,y),n);q.push(n)}}
  return m}

// The few weapons with a mind of their own. What each one does to your aim, and to what it does when it lands
const beside=(s,u,p=u)=>s.units.filter(f=>f!==u&&f.side===u.side&&!f.dead&&!f.down&&dist(f,p)<=1);
const oddAim=(s,a,t,w)=>w.odd==='again'?(a.missed?5:0):w.odd==='tune'?(friends(s,a).some(f=>f!==a&&!f.down&&!f.dead&&dist(f,t)<=1)?3:0):0;
export function oddHurt(s,a,t,w){switch(w.odd){case'fresh':return t.hp===t.hpMax?5:0;case'alone':return beside(s,t).length?0:4;case'early':return s.round<=1?6:0;case'verse':return Math.min(8,(a.verse||0)*2);case'echo':return(a.verse||0)%2?5:0;case'far':return dist(a,t)>8?6:0;case'crowd':return Math.min(6,2*beside(s,t).length);case'vow':return friends(s,a).some(f=>f.down)?6:0;
  case'rank':return t.boss||t.linked||/Captain|Chief|Sergeant|Commander|Colonel|Marshal/.test(t.name)?5:0;case'parting':return t.hp<t.hpMax/2?5:0;case'last':return foes(s,a).filter(f=>!f.down&&!f.dead).length===1?8:0;case'many':return Math.min(5,foes(s,a).filter(f=>!f.down&&!f.dead).length);
  case'big':return t.machine||/walker|enforcer|bulwark|loader/.test(t.kind||'')?5:0;case'tide':return s.round%3===0?7:0;case'beat':return s.round%2===0?5:0;case'dawn':return a.dawned?0:8;case'stitch':return Math.min(8,2*(t.sewn||0));case'gate':return a.moved?0:5;case'tip':return t.spMax&&t.sp>=t.spMax?6:0;
  case'near':return dist(a,t)<=1?6:0;case'friendly':return friends(s,a).some(f=>f!==a&&!f.down&&!f.dead&&dist(f,t)<=1)?4:0;case'ringed':return foes(s,a).filter(f=>!f.down&&!f.dead&&dist(f,a)<=1).length>1?6:0;case'late':return s.round>3?6:0;case'stuck':return t.cond.held||t.cond.pinned||t.cond.slowed||t.cond.prone||t.cond.lit?6:0;case'owed':return a.hp<a.hpMax/2?6:0}return 0}
// What the moves in moves.js do for your aim
const low=t=>t.hp<t.hpMax/2;
function knack(s,a,t,w,from){let n=0;if(a.t.closer&&low(t))n+=2;if(a.t.breath&&!w.melee&&!a.moved&&from.x===a.x&&from.y===a.y)n+=2;if(a.t.shoulder)n+=Math.min(2,s.units.filter(f=>f!==a&&f.side===a.side&&!f.dead&&!f.down&&dist(f,from)<=1).length);return n}
// Armor that comes and goes: something out of a pocket, or having only just arrived
const guardOf=(s,t)=>(t.brew?.ac||0)+(t.cond.covered?4:0)+(t.brew?.slip>=s.round-1&&t.brew.slip<=s.round?2:0)+(t.path==='reader'&&!t.down?1:0)+(t.t?.immovable&&t.hp<t.hpMax/2?2:0)+(t.path==='bulwark'&&!t.moved&&!t.down?2:0);
// In the open, or got round? 0 neither, 1 open, 2 flanked. Only for guns, and not for somebody right on top of them
const SIDES=[[0,-1],[1,0],[0,1],[-1,0]];
export function bare(s,from,t,w){if(w.melee||dist(from,t)<2||cover(s,from,t)>0||t.cond.prone||t.cond.held)return 0;return SIDES.some(([x,y])=>{const c=at(s,t.x+x,t.y+y);return c==='o'||c==='P'})?2:1}
export function attackMods(s,a,t,w,from=a){w=loaded(a,w);
  let adv=0,dis=0;const d=dist(from,t);
  if(!w.melee){if(d>w.range[0]&&!a.sharp&&!w.far&&!a.brew?.sure)dis++;if(!w.close&&foes(s,a).some(f=>dist(f,from)<=1&&level(s,f,from)&&!f.cond.held))dis++;if(w.braced&&a.moved>a.speed/2)dis++}
  if(a.cond.jammed||a.cond.pinned||a.cond.prone)dis++;if(a.cond.taunted&&a.cond.taunted!==t&&!a.cond.taunted.down&&!a.cond.taunted.dead)dis++;const dare=a.cond.dared&&!a.cond.dared.down&&!a.cond.dared.dead?a.cond.dared:null;if(dare&&dare!==t)dis++;
  if(a.cond.hidden)adv++;if(t.cond.held)adv++;if(t.cond.hidden&&!a.brew?.sure)dis++;
  if(t.cond.prone){if(d<=1)adv++;else dis++}
  if(t.wide)adv++;let cov=w.melee?0:cover(s,from,t);const shield=t.role==='wall'&&!w.melee&&w.type!=='force'&&d>3&&!t.cond.prone&&!t.cond.held;if((a.sharp||w.pierce)&&cov&&cov<=ODDS.low)cov=0;if(a.brew?.sure)cov=0;if(cov&&t.t?.dig)cov+=2;if(shield)cov+=4;if(cov&&a.t?.cleanshot&&!a.once?.clean&&!w.melee)cov=0;
  const high=!w.melee&&over_(s,from,t)?2:0;
  if(a.edge)adv++;
  const mk=t.cond.marked,bare_=bare(s,from,t,w),spot={open:bare_===1?ODDS.open:0,flank:bare_===2?ODDS.flank:0,close:!w.melee&&d<=3?ODDS.close:0,melee:w.melee?ODDS.melee:0},aid=spot.open+spot.flank+spot.close+spot.melee+(mk?.path==='spotter'&&mk.side===a.side?2:0)+(a.path==='longshot'&&!w.melee&&a.moved<=a.speed/2?2:0)+(a.grit&&a.hp<a.hpMax/2?2:0)+(a.t?knack(s,a,t,w,from):0)+(t.cond.lit?2:0)+(w.still&&!a.moved&&from.x===a.x&&from.y===a.y?w.still:0)+leading(s,a)+(w.odd?oddAim(s,a,t,w):0)-(a.cond.shaken?2:0)-(dare===t?2:0);
  let aura=0;for(const k of s.units)if(k.aura&&k.side===t.side&&!k.down&&!k.dead&&!k.cond.held&&k.aura>aura&&dist(k,t)<=k.auraR)aura=k.aura;
  return{adv:adv&&dis?0:adv?1:dis?-1:0,cov,high,aid,aura,spot,round:bare_===2}}
// The same sum, said out loud: where the chance starts, and everything that's moved it. Each is [words, how many points]
export function whyHit(s,a,t,w,from=a){w=loaded(a,w);const m=attackMods(s,a,t,w,from),d=dist(from,t),clip=x=>Math.min(.95,Math.max(.05,x)),P=n=>Math.round(clip((21-n)/20)*100);let need=t.ac-w.atk,p=P(need);const out=[];const start=p,step=(name,n)=>{if(!n)return;need-=n;const q=P(need);out.push([name,q-p]);p=q};
  step('hand to hand',m.spot.melee);step('point blank',m.spot.close);step('they’re in the open',m.spot.open);step('you’ve got round their cover',m.spot.flank);step('high ground',m.high);step('your training and orders',m.aid-m.spot.open-m.spot.flank-m.spot.close-m.spot.melee);step('steadied',a.cond.steady?2.5:0);step(m.cov>=ODDS.high?'behind high cover':'behind cover',-m.cov);step('dug in',-guardOf(s,t));step('shelter nearby',-m.aura);
  const pro=[],con=[];if(!w.melee){if(d>w.range[0]&&!a.sharp&&!w.far&&!a.brew?.sure)con.push(`too far (best within ${w.range[0]})`);if(!w.close&&foes(s,a).some(f=>dist(f,from)<=1&&level(s,f,from)&&!f.cond.held))con.push('an enemy’s right beside you');if(w.braced&&a.moved>a.speed/2)con.push('you’ve moved too far to brace')}
  if(a.cond.jammed)con.push('you’re jammed');if(a.cond.pinned)con.push('you’re pinned');if(a.cond.prone)con.push('you’re on the floor');if(a.cond.taunted&&a.cond.taunted!==t&&!a.cond.taunted.down&&!a.cond.taunted.dead)con.push('somebody’s taunting you');if(t.cond.hidden&&!a.brew?.sure)con.push('they’re hidden');if(t.cond.prone&&d>1)con.push('they’re flat on the floor');
  if(a.cond.hidden)pro.push('you’re hidden');if(t.cond.held)pro.push('they’re held');if(t.cond.prone&&d<=1)pro.push('they’re flat on the floor');if(t.wide)pro.push('they’re wide open');if(a.edge)pro.push('you’ve got the edge');
  const end=Math.round(hitChance(s,a,t,w,from)*100);return{start,steps:out,pro,con,adv:m.adv,roll:end-p,end}}
export function canHit(s,a,t,w,from=a){const d=dist(from,t);return w.melee?d<=(w.reach||1)&&(w.reach>1||level(s,from,t)):d<=w.range[1]&&sees(s,from,t)}
export function hitChance(s,a,t,w,from=a){w=loaded(a,w);const{adv,cov,high,aid,aura}=attackMods(s,a,t,w,from);const need=t.ac+guardOf(s,t)+cov+aura-w.atk-high-aid-(a.cond.steady?2.5:0);
  let p=Math.min(.95,Math.max(.05,(21-need)/20));return adv>0?1-(1-p)**2:adv<0?p*p:p}

// What one of them would do to somebody stood there, on average: the best thing it's got, all its attacks
export function threat(s,f,u,p){if(f.cond.held||f.down||f.dead)return 0;let r=0;const at_={...u,x:p.x,y:p.y};for(const w of f.weapons){const d=dist(f,p),e=w.melee?(d<=f.speed+(w.reach||1)?.65*(avg(w.dice)+w.bonus):0):d<=w.range[1]&&sees(s,f,p)?hitChance(s,f,at_,w)*(avg(w.dice)+w.bonus):0;if(e*f.attacks>r)r=e*f.attacks}return r}
// Whoever's still looking after them (cover.js)
export const minders=(s,t)=>t.linked?s.units.filter(u=>t.linked.includes(u.id)&&!u.dead&&!u.down):[];
export function damage(s,t,n,type,src){ // returns HP lost
  if(n<=0||t.dead)return 0;
  // The one you’re after has his people in front of him to begin with: nobody ends a fight before it’s started
  if(t.chief&&t.side==='enemy'&&s.round<=1&&(s.goal?.type==='stop'||s.goal?.type==='leader')){n=Math.max(1,n>>1);say(s,'note',{u:t,text:'Covered'})}
  if(t.linked&&minders(s,t).length){n=Math.max(1,n>>1);say(s,'note',{u:t,text:'Covered'})}if(t.thick)n=s.single?Math.max(1,n>>1):n*2;t.hit=true;const sp0=t.sp;
  const ms=type==='shock'?2:type==='kinetic'?.5:1;
  if(t.sp>0&&!s.pierce){const toShield=Math.floor(n*ms);if(toShield<=t.sp){t.sp=Math.max(0,t.sp-Math.max(1,toShield));say(s,'hurt',{u:t,lost:0,shield:sp0-t.sp,hp:t.hp,sp:t.sp});retune(s,t,sp0);return 0}n-=Math.ceil(t.sp/ms);t.sp=0}
  if(type==='shock')n=t.machine?n*2:Math.floor(n/2);
  if(t.down){t.fails++;if(t.fails>=3)t.dead=true;say(s,'fails',{u:t,fails:t.fails,dead:t.dead});return 0}
  if(n>=t.hp&&t.side==='hero'&&!t.cond.pact&&!t.unbreakable&&!s.stood){const v=s.units.find(v=>v!==t&&v.side===t.side&&v.t?.standbehind&&!v.once?.stand&&!v.down&&!v.dead&&!v.cond.held&&v.hp>n&&dist(v,t)<=2);if(v){(v.once||={}).stand=1;say(s,'note',{u:v,text:'Stand behind me!'});s.stood=true;damage(s,v,n,'thermal',src);s.stood=false;return 0}}
  const lost=Math.min(n,t.hp);t.stats.taken+=lost;t.hp-=n;if(t.hp<=0&&t.t?.folded&&!t.once?.fold&&s.map){(t.once||={}).fold=1;t.hp=1;say(s,'note',{u:t,text:'Folded away'});away(s,t)}if(t.hp<=0&&t.cond.pact){t.hp=1;say(s,'note',{u:t,text:'Not one step'})}if(t.hp<=0&&t.unbreakable){t.unbreakable--;t.hp=1;say(s,'note',{u:t,text:'Unbreakable'})}if(src)src.stats.dmg+=lost;say(s,'hurt',{u:t,lost,shield:sp0-t.sp,hp:Math.max(0,t.hp),sp:t.sp});retune(s,t,sp0);
  if(t.sustain&&n>0&&t.hp>0){const dc=Math.max(10,Math.floor(n/2));if(d20(s.r)+(t.saves.con)<dc)endSustain(s,t)}
  if(t.hp<=0){t.hp=0;endSustain(s,t);t.cond={};if(t.side==='hero'){t.down=true;t.fails=0;t.succ=0;t.stats.downs++}else t.dead=true;say(s,'drop',{u:t,dead:t.dead});if(t.dead)for(const u of s.units)if(u.linked?.includes(t.id)&&!u.dead&&!minders(s,u).length){u.sp=0;say(s,'note',{u,text:'Nobody’s covering them now'})}if(t.dead)dying(s,t);
    if(t.down){const h=s.units.find(v=>v!==t&&v.side===t.side&&v.t?.notoday&&!v.down&&!v.dead&&!v.cond.held&&dist(v,t)<=4);if(h){h.t.notoday=0;say(s,'note',{u:h,text:'Not today!'});heal(t,2*h.level,s)}}}
  return lost}
// Masteries (trees.js). Tuned: a shield that has just broken comes half back, once a fight for each of you
function retune(s,t,sp0){if(sp0>0&&t.sp<=0&&t.hp>0&&t.side==='hero'&&!t.once?.tuned&&s.units.some(v=>v.side===t.side&&v.t?.tuned&&!v.down&&!v.dead)){(t.once||={}).tuned=1;t.sp=Math.ceil(t.spMax/2);say(s,'note',{u:t,text:'Tuned'});say(s,'shield',{u:t,sp:t.sp})}}
// Folded Away: the open tile within 6 that’s furthest from all of them
function away(s,t){let b=null;for(let y=t.y-6;y<=t.y+6;y++)for(let x=t.x-6;x<=t.x+6;x++){const p={x,y};if(!open(at(s,x,y))||occupied(s,x,y,t)||!sees(s,t,p))continue;const v=Math.min(99,...foes(s,t).map(f=>dist(f,p)));if(!b||v>b.v)b={v,p}}if(b){t.x=b.p.x;t.y=b.p.y;say(s,'blink',{u:t,x:t.x,y:t.y})}}
export const kitReach=u=>u.t?.nobodyleft?3:1,touchReach=u=>u.t?.opendoor?3:2;
export function heal(t,n,s){if(t.dead)return;const was=t.down;if(was){t.down=false;t.fails=t.succ=0;t.cond.prone=true;if(s?.map&&occupied(s,t.x,t.y,t))aside(s,t)}const h0=t.hp;t.hp=Math.min(t.hpMax,t.hp+n);if(s)say(s,'heal',{u:t,n:t.hp-h0,hp:t.hp,up:was})}
// Somebody is standing where they fell: come up on the nearest free tile
function aside(s,t){for(let d=1;d<5;d++)for(let y=t.y-d;y<=t.y+d;y++)for(let x=t.x-d;x<=t.x+d;x++)if(Math.max(Math.abs(x-t.x),Math.abs(y-t.y))===d&&open(at(s,x,y))&&!occupied(s,x,y,t)&&sees(s,t,{x,y})){t.x=x;t.y=y;say(s,'slide',{u:t,x,y});return}}
export function endSustain(s,u){if(!u.sustain)return;const id=u.sustain;u.sustain=null;for(const v of s.units){if(id==='steady'&&v.cond.steady===u)delete v.cond.steady;if((id==='hold'||id==='still')&&v.cond.held===u)delete v.cond.held}}

export function attack(s,a,t,w,{reaction=false,order=null}={}){w=loaded(a,w);
  ODDS.log?.(s,a,t,w);let{adv,cov,high,aid,aura,round}=attackMods(s,a,t,w);const unseen=a.cond.hidden;delete a.cond.hidden;a.edge=false;if(order?.path==='tactician')adv=adv<0?0:1;
  const beat=order?.t?.onthebeat,clean=a.t?.cleanshot&&!a.once?.clean&&!w.melee&&(t.sp>0||cover(s,a,t)>0);if(clean)a.once.clean=1;
  const roll=d20(s.r,adv);let total=roll+w.atk+high+aid+(a.cond.steady?die(s.r,4):0)+(beat?2:0),ac=t.ac+guardOf(s,t)+cov+aura;
  const sure=a.brew?.sure||0,once=a.brew?.once||20;if(a.brew)a.brew.sure=a.brew.once=0;let crit=roll>=Math.min(a.critOn||20,w.crit||20,once,round?ODDS.flankCrit:20)||(t.cond.held&&dist(a,t)<=1&&total>=ac);if(w.odd==='seven'&&roll===7)crit=true;if(t.brew?.nerve)crit=false;let ward=false,hit=roll!==1&&(roll===20||total>=ac||w.odd==='seven'&&roll===7);if(!hit&&a.t?.calledit&&!a.once?.called&&t.cond.marked===a&&!w.melee){a.once.called=1;hit=true;say(s,'note',{u:a,text:'Called it'})}if(w.odd){a.missed=!hit;if(!hit)a.verse=0}
  const guard=hit&&roll!==20&&total<ac+5&&[t,...friends(s,t).filter(v=>v.path==='warden'&&dist(v,t)<=(v.wardR||2))].find(v=>v.cls==='adept'&&v.react&&!v.down&&(v.charge>=1||v.level>=8)&&!v.cond.held);
  if(guard){guard.react=false;if(guard.level<8)guard.charge--;hit=false;ward=true}
  // A duelist turns a blow aside and answers it; a mirror sends a shot back.
  let turned=null;const ready=t.react&&!t.down&&!t.cond.held&&!reaction;
  if(hit&&roll!==20&&ready&&t.path==='duelist'&&total<ac+t.pb){t.react=false;hit=false;turned='Parry!'}
  if(hit&&roll!==20&&ready&&t.path==='mirror'&&!w.melee&&t.charge>0){t.react=false;t.charge--;hit=false;turned='Turned back!'}
  if(turned){say(s,'attack',{a,u:t,w,hit,reaction,roll,total,ac});say(s,'note',{u:t,text:turned});if(turned==='Parry!'){const m=t.weapons.find(x=>x.melee);if(m&&dist(a,t)<=1)attack(s,t,a,m,{reaction:true})}else damage(s,a,rollDice(s.r,w.dice)+w.bonus,w.type,t);return{hit:false,roll,total,ac}}
  if(hit&&!crit&&a.perfect){a.perfect=0;crit=true}
  if(!hit){say(s,'attack',{a,u:t,w,hit,ward,reaction,roll,total,ac});if(w.odd==='argue'&&!ward){say(s,'note',{u:t,text:'Near enough'});damage(s,t,4,w.type,a)}if(t.cond.garde&&w.melee&&!reaction&&!t.down&&!t.dead&&!t.cond.held&&dist(a,t)<=1){const m=t.weapons.find(x=>x.melee&&!x.power);if(m){say(s,'note',{u:t,text:'En garde!'});attack(s,t,a,m,{reaction:true})}}return{hit:false,roll,total,ac}}
  let evade=false,n=rollDice(s.r,w.dice,crit?2:1)+w.bonus+(w.ion&&(t.sp>0||t.machine)?w.ion:0)+sure+(w.odd?oddHurt(s,a,t,w):0);if(w.odd){a.verse=(a.verse||0)+1;if(w.odd==='dawn')a.dawned=true;if(w.odd==='stitch')t.sewn=(t.sewn||0)+1}if(w.odd==='scold'&&t.react){t.react=false;say(s,'note',{u:t,text:'Told off'})}
  if(a.precision&&!a.usedPrecision&&adv>=0&&(w.finesse||!w.melee)&&(adv>0||cov===0&&!w.melee||friends(s,a).some(f=>f!==a&&!f.down&&dist(f,t)<=1))){
    a.usedPrecision=true;const pr=()=>rollDice(s.r,a.precision+'d6',crit?2:1);n+=a.t?.nowitness&&unseen?Math.max(pr(),pr()):pr()}
  const T=a.t,first=T&&!a.usedMove;if(T&&!reaction&&!order){a.usedMove=true;if(T.opener&&first&&t.hp===t.hpMax)n+=a.level;if(T.running&&first&&a.moved>=4)n+=a.level;if(T.breath&&!w.melee&&!a.moved)n+=Math.ceil(a.level/2)}if(T?.closer&&low(t))n+=Math.ceil(a.level/2);
  if(a.grit&&a.hp<a.hpMax/2)n+=2;if(a.breaker&&t.sp>0)n+=a.level;const mk=t.cond.marked;if(mk&&mk.side===a.side)n+=mk===a?rollDice(s.r,a.markDice+'d6',crit?2:1):mk.pb;
  let sit=false;if(a.smite&&w.melee&&!a.usedSmite){a.usedSmite=true;n+=rollDice(s.r,a.smite+'d8',crit?2:1);if(a.t?.sitdown&&!a.once?.sit&&!/walker|turret|pylon/.test(t.kind||'')){a.once.sit=1;sit=true}}
  if(a.rift&&w.melee&&!a.usedSmite){a.usedSmite=true;n+=rollDice(s.r,a.rift+'d8',crit?2:1)}
  if(order)n+=rollDice(s.r,order.command+'d6',crit?2:1);
  if(w.twice)n*=2;
  if(t.cls==='infiltrator'&&t.level>=5&&t.react&&!t.cond.held){t.react=false;n=Math.floor(n/2);evade=true}
  if(t.brew?.mirrordust>0){t.brew.mirrordust--;n=Math.ceil(n/2);say(s,'note',{u:t,text:'Glitter'})}
  if(t.side==='hero'&&!t.once?.thin&&s.units.some(v=>v.side===t.side&&v.t?.thinplace&&!v.down&&!v.dead)){(t.once||={}).thin=1;n=Math.ceil(n/2);say(s,'note',{u:t,text:'Thin place'})}
  say(s,'attack',{a,u:t,w,hit,crit,evade,reaction,roll,total,ac});if(clean)say(s,'note',{u:a,text:'One clean shot'});
  s.single=true;s.pierce=!!clean;const lost=damage(s,t,n,w.type,a);s.single=false;s.pierce=false;if(sit&&!t.dead&&!t.down){t.caught=true;say(s,'note',{u:t,text:'Sit down'})}if(beat&&!t.dead&&!t.down&&!t.cond.pinned){t.cond.pinned=order;say(s,'note',{u:t,text:'Pinned'})}if(!t.dead&&!t.down&&(w.push&&!save(s,t,'str',12+a.pb)||(w.base||w.id)==='maul'&&(crit||a.path==='shock')))push(s,a,t,Math.max(w.push||0,crit&&w.melee?2:1));if(!t.down&&!t.dead)leave(s,a,t,w,crit);if(w.split&&!(w.split==='once'&&a.splat===s.round)){a.splat=s.round;const f=foes(s,a).filter(f=>f!==t&&dist(f,t)<=1).sort((x,y)=>x.hp-y.hp)[0];if(f){say(s,'note',{u:f,text:'Caught it too'});damage(s,f,n>>1,w.type,a)}}if(w.leech&&!a.down&&!a.dead&&a.hp<a.hpMax)heal(a,w.leech,s);if(t.dead&&w.odd==='warm')for(const f of[a,...beside(s,a)])if(f.hp<f.hpMax&&!f.down)heal(f,5,s);if(t.dead&&w.odd==='stay'&&unseen){a.cond.hidden=unseen;say(s,'note',{u:a,text:'Still hidden'})}if(t.dead&&mk&&mk.level>=2)mk.freeMark=true;if(T)after(s,a,t,w,n,{crit,first:first&&!reaction&&!order,reaction,mine:mk===a});
  if(t.t?.riposte&&t.react&&!reaction&&!t.down&&!t.dead&&!t.cond.held&&dist(a,t)<=1&&!a.dead){const m=t.weapons.find(x=>x.melee)||t.weapons.find(x=>x.close);if(m){t.react=false;say(s,'note',{u:t,text:'Give and take!'});attack(s,t,a,m,{reaction:true})}}return{hit:true,crit,n,lost,roll,total,ac}}

// What a weapon leaves behind it
function leave(s,a,t,w,crit){if(w.pull){for(let i=0;i<w.pull&&!t.brew?.anchor&&t.kind!=='walker'&&t.kind!=='turret'&&t.kind!=='pylon';i++){const x=t.x+Math.sign(a.x-t.x),y=t.y+Math.sign(a.y-t.y);if(x===a.x&&y===a.y||!open(at(s,x,y))||occupied(s,x,y,t))break;t.x=x;t.y=y;say(s,'slide',{u:t,x,y});trip(s,t);if(t.dead||t.down)return}}
  if(w.chill)t.cond.slowed=Math.max(t.cond.slowed||0,w.chill);if(w.flare){t.cond.lit=Math.max(t.cond.lit||0,w.flare);delete t.cond.hidden}if(w.bleed&&!t.machine)t.cond.bleeding={n:2,d:w.bleed,by:a};if(w.ember&&(crit||w.ember>1))alight(s,t,1+Math.floor((a.level||4)/6));if(w.acid&&(t.eaten||0)<4){t.eaten=(t.eaten||0)+1;t.ac--;say(s,'note',{u:t,text:'−1 armor'})}}
// …and what they do once it’s landed
function after(s,a,t,w,n,{crit,first,reaction,mine}){const T=a.t,near=(r,ok=()=>true)=>foes(s,a).filter(f=>f!==t&&dist(f,t)<=r&&ok(f)).sort((x,y)=>x.hp-y.hp)[0];
  if(T.cleave&&w.melee){const f=near(1,f=>dist(f,a)<=1);if(f){say(s,'note',{u:f,text:'Follow through'});damage(s,f,Math.ceil(n*.75),w.type,a)}}
  if(T.chain&&/shock|thermal|force/.test(w.type)&&!w.melee){const f=near(3,f=>sees(s,t,f));if(f){say(s,'note',{u:f,text:'Arc jump'});damage(s,f,n,w.type,a)}}
  if(T.through&&crit&&w.melee){const f=near(1);if(f){say(s,'note',{u:f,text:'Through and through'});damage(s,f,n,w.type,a)}}
  if((t.dead||t.down)&&!a.down&&!a.dead){if(T.breakthem){const f=near(6);if(f){f.cond.shaken=a;say(s,'note',{u:f,text:'Shaken'})}}if(T.goneagain&&!a.once?.gone){(a.once||={}).gone=1;a.cond.hidden=true;say(s,'note',{u:a,text:'Gone again'})}if(T.cleanfinish&&mine){const k=Object.keys(a.done||{})[0];if(k){delete a.done[k];say(s,'note',{u:a,text:'Clean finish'})}}}
  const down=t.dead||t.down;if(T.cell&&a.chargeMax&&(crit||down)&&a.charge<a.chargeMax){a.charge=Math.min(a.chargeMax,a.charge+2);say(s,'note',{u:a,text:'+2 Charge'})}
  if(down){if(T.press&&!reaction&&!a.pressed){a.pressed=true;a.bonus=1;a.edge=true;a.move=(a.move??a.speed)+3;say(s,'note',{u:a,text:'Press on!'})}return}
  if(first&&T.nail&&!w.melee&&!t.cond.pinned){t.cond.pinned=a;say(s,'note',{u:t,text:'Pinned'})}
  if(first&&T.trip&&!t.cond.prone&&!save(s,t,'str',8+a.pb+Math.max(a.mods.str,a.mods.dex,a.mods.wis))){flat(t);say(s,'note',{u:t,text:'Knocked flat'})}}

export function move(s,u,path){ // path: list of tiles after the start. Triggers reactions; stops if dropped.
  for(const p of path){
    for(const f of foes(s,u)){if(!f.react||f.cond.held)continue;const m=f.weapons.find(w=>w.melee);
      if(m&&!u.disengaged&&dist(f,u)<=1&&level(s,f,u)&&dist(f,p)>1){f.react=false;attack(s,f,u,m,{reaction:true})}}
    if(u.down||u.dead)return false;u.x=p.x;u.y=p.y;u.moved++;if(u.path!=='ghost'||u.moved>u.speed/2)delete u.cond.hidden;say(s,'step',{u,x:p.x,y:p.y});
    for(const f of foes(s,u)){const keen=f.t?.onwatch&&!f.watched&&!f.down;if(!f.overwatch&&!keen||!f.react||f.cond.held)continue;const w=f.weapons.find(w=>!w.melee);
      if(w&&dist(f,u)<=w.range[0]&&sees(s,f,u)){f.react=false;if(f.overwatch)f.overwatch=false;else{f.watched=true;say(s,'note',{u:f,text:'On watch'})}attack(s,f,u,w,{reaction:true})}}
    trip(s,u,true);
    if(u.down||u.dead)return false;if(u.snared){u.snared=false;return true}}
  return true}
// Somebody held still can’t brace or jump clear. Athletics or Acrobatics will keep you on your feet as well as Strength does.
export function save(s,t,ab,dc){if(t.cond.held&&(ab==='str'||ab==='dex'))return false;return d20(s.r)+Math.max(t.saves[ab]??0,ab==='str'?Math.max(t.skill?.athletics??-9,t.skill?.acrobatics??-9):-9)+(t.brew?.save||0)+(t.cond.steady?die(s.r,4):0)>=dc}

// boost: extra Charge spent. Each point adds two dice, up to the highest tier you know.
export function power(s,u,id,target,boost=0){const p=POWERS[id],twice=u.t?.saidtwice&&!u.once?.twice&&p.tier&&!p.sustained&&(p.dice||p.save)&&target?.side&&target.side!==u.side?foes(s,u).filter(f=>f!==target&&dist(f,target)<=3).sort((a,b)=>dist(a,target)-dist(b,target))[0]:null;
  const r=power1(s,u,id,target,boost);if(twice&&!twice.dead&&!u.down&&!u.dead){u.once.twice=1;say(s,'note',{u:twice,text:'Said twice'});const c=u.charge;power1(s,u,id,twice,boost,true);u.charge=c}return r}
function power1(s,u,id,target,boost=0,again=false){ // target: unit, tile, or list of units for Steady
  const p=POWERS[id];boost=Math.min(boost,maxTier(u.level)-p.tier);const over=!again&&!!u.t?.overload&&!u.once?.over&&p.tier>0,cost=again||over||u.level>=14&&p.tier===1&&!boost?0:p.cost+boost;if(p.tier>maxTier(u.level))throw new Error('Tier not known yet');if(u.charge<cost)throw new Error('Not enough Charge');u.charge-=cost;if(p.tier)u.cast=true;if(over){u.once.over=1;say(s,'note',{u,text:'Overload'})}
  const up=d=>{const[c,f]=parse(d);return`${(c+2*boost)*(over?2:1)}d${f}`};
  if(id==='drone'&&u.path==='droneop')u.droneOn=true;else if(p.sustained){endSustain(s,u);u.sustain=id}
  if(p.dice||p.save)delete u.cond.hidden;
  if(p.tier)say(s,'power',{u,id,target});
    switch(id){
    case'arcbolt':case'pulse':return attack(s,u,target,u.weapons.find(w=>w.id===id));
    case'patch':heal(target,rollDice(s.r,up(p.heal))+u.powMod+(u.path==='medic'?u.level:0),s);hands(s,u,target);break;
    case'recharge':target.sp=Math.min(target.spMax,target.sp+rollDice(s.r,p.shield)+u.powMod);say(s,'shield',{u:target,sp:target.sp});break;
    case'swarm':for(const t of target){heal(t,rollDice(s.r,p.heal)+u.powMod+(u.path==='medic'?u.level:0),s);hands(s,u,t)}break;
    case'sunder':{const ok=save(s,target,p.save,u.powDC),n=rollDice(s.r,up(p.dice));if(!ok){target.sp=0;say(s,'shield',{u:target,sp:0})}damage(s,target,ok?n>>1:n,p.type,u);break}
    case'still':{let any=false;for(const t of foes(s,u))if(!t.machine&&dist(t,target)<=p.radius){const ok=save(s,t,p.save,u.powDC);if(!ok){t.cond.held=u;any=true}say(s,'note',{u:t,text:ok?'Resisted':'Held'})}if(!any)endSustain(s,u);break}
    case'jam':if(!save(s,target,p.save,u.powDC)){target.cond.jammed=2;say(s,'note',{u:target,text:'Jammed'})}else say(s,'note',{u:target,text:'Resisted'});break;
    case'steady':for(const t of target)t.cond.steady=u;break;
    case'hold':if(!save(s,target,p.save,u.powDC)){target.cond.held=u;say(s,'note',{u:target,text:'Held'})}else{endSustain(s,u);say(s,'note',{u:target,text:'Resisted'})}break;
    case'shove':{const ok=save(s,target,p.save,u.powDC);const n=rollDice(s.r,p.dice);damage(s,target,ok?n>>1:n,p.type,u);if(!ok&&!target.dead){flat(target);push(s,u,target,2)}break}
    case'emp':case'plasma':case'well':case'lance':{const n=rollDice(s.r,up(p.dice));for(const t of s.units){if(t.dead||dist(t,target)>p.radius)continue;const ok=save(s,t,p.save,u.powDC);damage(s,t,ok?n>>1:n,p.type,u);if(id==='well'&&!ok&&!t.dead&&!t.down)flat(t)}break}
    case'drone':u.droneReady=true;droneShot(s,u);break;
    default:if(MORE[id])cast(s,u,id,target,up);
  }}
// Somebody’s put a foot on one. You’ve seen the wires, so you step over them, unless you’re being thrown about.
function trip(s,u,own){const mine=s.mines?.find(m=>m.side!==u.side&&m.x===u.x&&m.y===u.y);if(!mine||own&&u.side==='hero'&&mine.side==='wire')return;s.mines=s.mines.filter(m=>m!==mine);if(mine.snare){say(s,'snap',{u,x:u.x,y:u.y});if(u.kind!=='walker'){flat(u);u.cond.pinned=mine.by;u.moved=Math.max(u.moved,u.move||0);u.snared=!!own}return}say(s,'boom',{x:u.x,y:u.y});const n=rollDice(s.r,(mine.by.mineDice||3)+'d6'),ok=save(s,u,'dex',mine.dc);damage(s,u,ok?n>>1:n,'thermal',mine.by)}
// Knocked back. Hitting something solid hurts, and so does falling off a ledge.
export const flat=t=>{if(!t.brew?.anchor&&!t.t?.immovable)t.cond.prone=true};
export function push(s,u,t,n,src=u){if(t.kind==='walker'||t.kind==='pylon'||t.kind==='turret'||t.brew?.anchor||t.t?.immovable)return;const dx=Math.sign(t.x-u.x),dy=Math.sign(t.y-u.y);if(!dx&&!dy)return;while(n--){const x=t.x+dx,y=t.y+dy,b=s.barrels?.find(b=>b.x===x&&b.y===y);if(!open(at(s,x,y))||occupied(s,x,y,t)||up(s,x,y)-up(s,t.x,t.y)>LEDGE){say(s,'slam',{u:t,x,y});damage(s,t,rollDice(s.r,(n+1)+'d6'),'force',src);const o=s.units.find(v=>v!==t&&!v.dead&&!v.down&&v.x===x&&v.y===y);if(o)damage(s,o,rollDice(s.r,'1d4'),'force',src);if(b)detonate(s,src,b);return}
    const drop=up(s,t.x,t.y)-up(s,x,y),fall=drop>.6;t.x=x;t.y=y;say(s,'slide',{u:t,x,y});trip(s,t);if(t.dead||t.down)return;if(fall){say(s,'note',{u:t,text:'Falls!'});damage(s,t,rollDice(s.r,drop>1.2?'2d6':'1d6'),'force',src);if(!t.dead&&!t.down)flat(t)}if(t.dead||t.down)return}}
// Barrels: orange ones burn everyone beside them, blue ones freeze them to the spot. They set each other off.
export const barrelDice=l=>(2+Math.ceil(l/3))+'d6';
export const canBurst=(s,u,b)=>{const w=u.weapons.find(w=>!w.melee&&dist(u,b)<=w.range[1]);return w&&sees(s,u,b)?w:null};
// What a blast does to the furniture. Low cover goes; high cover comes down to low. Walls stay, and so does anything the fight needs
export function wreck(s,c,r=1){if(!ODDS.breaks)return;const keep=new Set([...(s.barrels||[]),...(s.goal?.points||[]),...(s.goal?.left||[]),...(s.stage?.levers||[])].map(q=>q.x+','+q.y));let map=null;for(let y=c.y-r;y<=c.y+r;y++)for(let x=c.x-r;x<=c.x+r;x++){const k=at(s,x,y);if(k!=='o'&&k!=='P'||keep.has(x+','+y)||s.map.fixed?.has(x+','+y))continue;map??=s.map.map(q=>q);const n=k==='P'?'o':'.';map[y]=typeof map[y]==='string'?map[y].slice(0,x)+n+map[y].slice(x+1):map[y].map((q,i)=>i===x?n:q);(s.broken??=[]).push({x,y,now:n==='o'?'low':'none'});say(s,'break',{x,y,now:n==='o'?'low':'none'})}if(map)s.map=withUps(map,s.map)}
export function detonate(s,u,b){if(!s.barrels.includes(b))return;s.barrels=s.barrels.filter(o=>o!==b);s.map=withUps(s.map.map((r,y)=>y===b.y?r.slice(0,b.x)+'.'+r.slice(b.x+1):r),s.map);say(s,'burst',{x:b.x,y:b.y,cold:b.cold});
  const n=rollDice(s.r,barrelDice(u.level||4)),dc=13+Math.floor((u.level||4)/4);for(const t of s.units){if(t.dead||dist(t,b)>1)continue;const ok=save(s,t,'dex',dc);if(b.cold){damage(s,t,(ok?n>>1:n)>>1,'force',u);if(!ok&&!t.dead&&!t.down){t.cond.pinned=u;say(s,'note',{u:t,text:'Frozen'})}}else{damage(s,t,ok?n>>1:n,'thermal',u);if(!ok&&!t.dead&&!t.down)push(s,b,t,1,u)}}
  if(!b.cold)wreck(s,b);for(const o of[...s.barrels])if(dist(o,b)<=1)detonate(s,u,o)}
export function shootBarrel(s,u,b){delete u.cond.hidden;say(s,'shot',{u,x:b.x,y:b.y,w:canBurst(s,u,b)});detonate(s,u,b)}
export function suppress(s,u,tile){say(s,'suppress',{u,target:tile});for(const t of foes(s,u))if(dist(t,tile)<=(u.supR||1)){const ok=save(s,t,'wis',8+(u.pb??2)+u.mods.str+(u.path==='gunner'?2:0));if(!ok)t.cond.pinned=u;say(s,'note',{u:t,text:ok?'Unshaken':'Pinned'})}}

export function startTurn(s,u){ // returns false if the unit cannot act
  u.action=1;u.bonus=1;u.react=true;u.moved=0;u.usedPrecision=false;u.usedSmite=false;u.usedMove=false;u.pressed=false;u.edge=false;u.disengaged=false;u.overwatch=false;u.watched=false;u.cast=false;
  if(!u.hit&&!u.down&&u.sp<u.spMax){u.sp=Math.min(u.spMax,u.sp+u.rec);say(s,'shield',{u,sp:u.sp})}if(u.t?.mendself&&!u.hit&&!u.down&&u.hp<u.hpMax&&s.round>1)heal(u,2*u.level,s);u.hit=false;
  // A pin lasts until whoever did it acts again, or can’t
  for(const v of s.units){const by=v.cond.pinned;if(by&&(by===u||by.dead||by.down))delete v.cond.pinned;for(const k of['taunted','covered','pact','shaken']){const q=v.cond[k];if(q&&(q===u||q.dead||q.down))delete v.cond[k]}}delete u.cond.garde;u.snared=false;
  if(u.down){if(u.succ>=3)return false;const r=die(s.r,20);if(r===20){heal(u,1,s)}else{if(r===1)u.fails+=2;else r>=10?u.succ++:u.fails++;if(u.fails>=3)u.dead=true;say(s,'fails',{u,fails:u.fails,succ:u.succ,dead:u.dead});return false}}
  if(u.caught){u.caught=false;say(s,'note',{u,text:'Caught out!'});return false}if(u.cond.held)return false;
  if(u.cond.burning){const b=u.cond.burning;say(s,'note',{u,text:'Burning'});if(--b.n<=0)delete u.cond.burning;damage(s,u,rollDice(s.r,b.dice),'thermal',null);if(u.down||u.dead)return false}
  if(u.cond.bleeding){const b=u.cond.bleeding;say(s,'note',{u,text:'Bleeding'});if(--b.n<=0)delete u.cond.bleeding;{const sp=u.sp;u.sp=0;damage(s,u,b.d,'force',b.by);if(!u.dead&&!u.down)u.sp=sp}if(u.down||u.dead)return false}
  if(u.side==='hero'&&(u.cond.pinned||u.cond.prone)&&s.units.some(k=>k.t?.everybodyin&&k.side===u.side&&!k.down&&!k.dead&&dist(k,u)<=(k.auraR||2))){delete u.cond.pinned;delete u.cond.prone;say(s,'note',{u,text:'Everybody in'})}
  if(u.regen&&u.hp<u.hpMax&&!u.down)heal(u,u.regen,s);u.move=u.speed+(u.brew?.speed||0)+(u.quick&&s.round===1?2:0);if(u.cond.slowed){u.move-=u.cond.slowed;delete u.cond.slowed}if(u.cond.pinned)u.move=u.move>>1;if(u.cond.prone){delete u.cond.prone;u.move-=Math.ceil(u.speed/2)}u.move=Math.max(0,u.move);
  return true}
// Bonus actions and tricks shared by the player's buttons and the computer.
export const kitDice=l=>2*Math.ceil(l/5); // medkits improve with the party: 2d4+2, 4d4+4, 6d4+6, 8d4+8
export function medkit(s,u,t=u){u.kits--;u.bonus=0;const n=kitDice(u.level);heal(t,rollDice(s.r,n+'d4')+n+(u.path==='medic'?u.level:0)+(u.fmed?2*u.level:0)+Math.max(0,u.skill?.medicine||0),s);hands(s,u,t);if(u.t?.nobodyleft)for(const k of['burning','bleeding','pinned','jammed','slowed','lit','prone'])delete t.cond[k]}
export const hands=(s,u,t)=>{if(u.t?.hands&&t.sp<t.spMax){t.sp=Math.min(t.spMax,t.sp+u.level);say(s,'shield',{u:t,sp:t.sp})}};
export function second(s,u){u.wind--;u.bonus=0;heal(u,Math.ceil(u.hpMax/3),s)}
// Tricks that belong to the other side: a burner sprays fire over a small area, a mender patches its friends up.
export function spray(s,u,c){u.action=0;say(s,'spray',{u,x:c.x,y:c.y});const R=u.rank||1,n=rollDice(s.r,(1+R)+'d6'),dc=11+2*R;for(const t of foes(s,u)){if(dist(t,c)>1)continue;const ok=save(s,t,'dex',dc);damage(s,t,ok?n>>1:n,'thermal',u);if(!ok)alight(s,t,R)}}
export function alight(s,t,R=1){if(t.down||t.dead||t.cool||t.brew?.cool)return;t.cond.burning={n:2,dice:R+'d4'}}
export function mend(s,u,t){u.bonus=0;const R=u.rank||1;say(s,'note',{u,text:'Mending'});if(t.hp<t.hpMax*.7)heal(t,rollDice(s.r,(1+R)+'d8'),s);else{t.sp=Math.min(t.spMax,t.sp+rollDice(s.r,(1+R)+'d6'));say(s,'shield',{u:t,sp:t.sp})}}
export function plant(s,u,tile){(s.mines??=[]).push({x:tile.x,y:tile.y,side:u.side,by:u,dc:8+u.pb+u.mods.dex});say(s,'plant',{u,x:tile.x,y:tile.y})}
export function adrenal(s,u){u.surge--;u.bonus=0;heal(u,rollDice(s.r,(1+Math.floor(u.level/7))+'d10')+u.level,s)}
// Pathfinder: every hit on the marked foe hurts more. Keeper: heal by touch. Marshal: orders and rallies. Riftblade: step through space.
export function mark(s,u,t){if(u.freeMark)u.freeMark=false;else u.bonus=0;for(const v of s.units)if(v.cond.marked===u)delete v.cond.marked;t.cond.marked=u;say(s,'note',{u:t,text:'Marked'})}
export const touchSize=u=>Math.min(u.pool,Math.max(5,Math.ceil(u.poolMax/3)));
export function touch(s,u,t){u.bonus=0;const n=Math.min(touchSize(u),t.hpMax-t.hp);if(u.t?.opendoor&&!u.once?.door){(u.once||={}).door=1;say(s,'note',{u,text:'Open door'})}else u.pool-=n;heal(t,n,s);hands(s,u,t);if(u.path==='hearth'&&t.sp<t.spMax){t.sp=Math.min(t.spMax,t.sp+(u.pb+u.level>>1));say(s,'shield',{u:t,sp:t.sp})}}
const worth=(s,a,t,w)=>hitChance(s,a,t,w)*((avg(w.dice)+w.bonus)*(w.type==='shock'?(t.sp||t.machine?1.8:.5):w.type==='kinetic'&&t.sp?.7:1));
// Who would answer an order to attack this foe, best first
export function answer(s,u,t){return friends(s,u).filter(a=>a!==u&&!a.down&&!a.cond.held&&dist(a,u)<=8).map(a=>{const w=a.weapons.filter(w=>canHit(s,a,t,w)).sort((x,y)=>worth(s,a,t,y)-worth(s,a,t,x))[0];return w&&{a,w,v:worth(s,a,t,w)}}).filter(Boolean).sort((x,y)=>y.v-x.v).slice(0,u.level>=11?2:1)}
export function order(s,u,t){u.bonus=0;const g=answer(s,u,t);say(s,'note',{u,text:'Now!'});for(const o of g)if(!t.dead)attack(s,o.a,t,o.w,{order:u})}
export function rally(s,u){u.bonus=0;u.rallies--;say(s,'note',{u,text:'Rally!'});for(const a of friends(s,u))if(!a.down&&dist(a,u)<=6){a.sp=Math.min(a.spMax,a.sp+rollDice(s.r,'1d8')+u.level);say(s,'shield',{u:a,sp:a.sp});if(u.t?.allofyou&&a.hp<a.hpMax)heal(a,u.level,s)}}
export const stepCost=u=>u.level>=14?0:1;
export const canStep=(s,u,p)=>dist(u,p)<=6&&dist(u,p)>0&&open(at(s,p.x,p.y))&&!occupied(s,p.x,p.y,u)&&sees(s,u,p);
export const freeStep=u=>!!u.t?.threedoors&&(u.once?.doors||0)<2;
export function step(s,u,p){if(freeStep(u)){u.once.doors=(u.once.doors||0)+1}else{u.bonus=0;u.charge-=stepCost(u)}u.x=p.x;u.y=p.y;say(s,'blink',{u,x:p.x,y:p.y});if(u.cls==='riftblade'&&u.level>=11)u.sp=Math.max(u.sp,Math.min(u.spMax,u.sp+u.level));if(u.path==='edge'){u.edge=true;(u.brew||={hit:0,dmg:0,edge:0,ac:0,save:0,crit:0}).slip=s.round}}
export function canHide(s,u){return foes(s,u).every(f=>dist(f,u)>1&&(!sees(s,f,u)||cover(s,f,u)>0))}
export function hide(s,u){const need=Math.max(...foes(s,u).map(f=>10+f.mods.wis)),ok=Math.max(d20(s.r),u.level>=8?10:1)+u.skill.stealth>=need;if(ok)u.cond.hidden=true;say(s,'note',{u,text:ok?'Hidden':'Spotted'})}
export const hasDrone=u=>!u.down&&(u.sustain==='drone'||!!u.droneOn);
export const droneSees=(s,u)=>foes(s,u).filter(f=>dist(u,f)<=12&&sees(s,u,f)).sort((a,b)=>a.hp-b.hp)[0];
export function droneShot(s,u){if(hasDrone(u)&&u.droneReady){const f=droneSees(s,u);if(!f)say(s,'note',{u,text:'Drone: nobody in sight'});if(f)attack(s,u,f,{id:'sentry',name:'Sentry Drone',dice:'1d8',type:'thermal',range:[99,99],close:true,atk:u.powAtk,bonus:Math.round(u.powMod*(u.droneX||1)+(u.droneX>1?4.5*(u.droneX-1):0))})}u.droneReady=hasDrone(u)}
export function endTurn(s,u){if(u.t?.stillwater&&!u.cast&&!u.down&&!u.dead&&u.charge<u.chargeMax){u.charge++;say(s,'note',{u,text:'+1 Charge'})}
  if(u.cond.jammed&&--u.cond.jammed<=0)delete u.cond.jammed;if(u.cond.lit&&--u.cond.lit<=0)delete u.cond.lit;
  if(u.cond.held){const src=u.cond.held;if(save(s,u,'wis',src.powDC)){delete u.cond.held;if(!s.units.some(v=>v.cond.held===src))endSustain(s,src)}}}
export function newFight({map,units,seed,barrels=[],goal=null,bag=null,mines=[]}){if(goal?.who)units=[...units,goal.who];const s={map,units:[...units],goal:goal&&{...goal,left:goal.points?.map(p=>({...p}))||[],waves:[...(goal.waves||[])]},bag:bag||{},mines:[...mines],barrels:barrels.map(b=>({...b})),r:rng(seed),round:1,on:null,many:units.filter(u=>u.side==='enemy').length};for(const u of units){const n=beltOf(u);if(n)u.belt=n}for(const u of units)u.init=d20(s.r)+u.mods.dex+(u.quick?8:0)+(u.sling||0)+(u.eager||0)-(u.slow||0)+s.r()*.01;s.order=[...units].sort((a,b)=>b.init-a.init);
  const up=units.filter(u=>u.side==='hero'&&u.t).filter(u=>u.t.shields)[0];if(up)for(const u of units)if(u.side==='hero')u.sp+=Math.ceil(up.level/2);for(const u of units)if(u.t?.vanish||u.lurk||u.sly)u.cond.hidden=true;
  for(const u of units)if(u.t?.salute&&!u.down){const f=units.filter(f=>f.side!==u.side&&!f.dead&&!f.cond.dared).sort((a,b)=>(b.chief?1:0)-(a.chief?1:0)||b.hpMax-a.hpMax)[0];if(f)f.cond.dared=u}return s}
// Who has won, if anyone. Some fights are about more than being the last one standing. goal.type:
//   hold: last this many rounds.  reach: get someone (or "need" of you) onto a marked tile.
//     from: the way out only opens in this round.
//   touch: work every marked spot, one at a time, twice each.  clock: win before the rounds run out.  Any fight can also have a "ward", someone who must not fall.
export const inZone=(s,u)=>s.goal?.zone?.some(z=>z.x===u.x&&z.y===u.y);
// A wave that only comes if somebody calls it doesn’t count until they have
const coming=g=>(g?.waves||[]).filter(w=>!w.call||g.rung);
export function over(s){const g=s.goal,up=s.units.filter(u=>u.side==='hero'&&!u.down&&!u.dead&&!u.ward),e=s.units.some(u=>u.side==='enemy'&&!u.dead);
  if(!up.length)return'enemy';if(s.units.some(u=>u.ward&&(u.down||u.dead)))return'enemy';
  if(g){if(g.type==='hold'&&s.round>g.rounds)return'hero';if(g.type==='reach'&&s.round>=(g.from||1)&&up.filter(u=>inZone(s,u)).length>=Math.min(g.need||1,up.length))return'hero';if(g.type==='touch'&&!g.left.length)return'hero';if((g.type==='clock'||g.type==='touch'&&g.rounds)&&s.round>g.rounds)return'enemy';if(g.type==='seize'&&g.got>=g.need)return'hero';
    if(g.type==='leader'||g.type==='stop'){const c=s.units.find(u=>u.chief);if(c?.dead)return'hero';if(g.type==='stop'&&c&&inZone(s,c))return'enemy'}}
  // Somebody who’s heard that you take prisoners won’t be the last to fall
  if(e&&!coming(g).length&&s.round>1){const l=s.units.filter(u=>u.side==='enemy'&&!u.dead);if(l.every(u=>u.yields>=l.length&&u.hp<u.hpMax*.7))return'hero'}
  return e||coming(g).length?null:'hero'}
// The start of a round after the first: more people may arrive.
export function newRound(s){s.round++;const g=s.goal;if(g?.type==='reach'&&g.from===s.round)say(s,'opens',{});if(g?.type==='seize'){const at_=l=>l.filter(u=>!u.down&&!u.dead&&!u.ward&&inZone(s,u)).length,us=at_(s.units.filter(u=>u.side==='hero')),them=at_(s.units.filter(u=>u.side==='enemy'));if(us&&us>=them)g.got++;say(s,'seized',{got:g.got,need:g.need,us,them})}
  if(g?.type==='hold'||g?.type==='clock'||g?.type==='touch'&&g.rounds)say(s,'round',{left:Math.max(0,g.rounds-s.round+1)});
  for(const w of[...coming(g)]){if(w.at>s.round&&s.units.some(u=>u.side==='enemy'&&!u.dead))continue;g.waves=g.waves.filter(x=>x!==w);for(const u of w.units){let b=null;for(let d=0;d<12&&!b;d++)for(let y=u.y-d;y<=u.y+d&&!b;y++)for(let x=u.x-d;x<=u.x+d;x++)if(Math.max(Math.abs(x-u.x),Math.abs(y-u.y))===d&&open(at(s,x,y))&&!occupied(s,x,y)){b=[x,y];break}if(!b)continue;[u.x,u.y]=b;u.init=d20(s.r)+u.mods.dex+s.r()*.01;s.units.push(u);say(s,'arrive',{u})}}
  if(s.tick){s.tick(s);const w=over(s);if(w)return w}
  s.order=[...s.units].sort((a,b)=>b.init-a.init);
  // Nobody has laid a finger on anybody for a long while: they can’t get at you, you can’t get at them, and somebody has to go home first
  const sum=s.units.reduce((t,u)=>t+(u.dead?0:u.hp),0)+'/'+(g?.left?.length||0)+'/'+(g?.waves?.length||0);s.quiet=sum===s.sum?(s.quiet||0)+1:0;s.sum=sum;if(s.quiet>=(g?10:7)&&g?.type!=='hold'&&!over(s))return'hero';return over(s)}
// Work a marked spot from the tile beside it. Takes an action.
export const canWork=(s,u)=>u.side==='hero'&&!u.ward&&s.goal?.type==='touch'?[s.goal.left[0]].find(p=>p&&dist(p,u)<=1):null;
export function work(s,u){const p=canWork(s,u);if(!p)return false;u.action=0;p.n=(p.n||0)+1;const done=p.n>=2;if(done)s.goal.left=s.goal.left.filter(q=>q!==p);say(s,'worked',{u,p,done,left:s.goal.left.length});return true}
// Thrown charges grow with the party, like barrels do.
export function grenade(s,u,kind,c,own=false){const G=GRENADES[kind],lv=u.level||(u.rank||1)*3;if(own==='belt'){if(!u.belt)throw new Error('None left');u.belt--}else if(!own){if(!s.bag[kind])throw new Error('None left');s.bag[kind]--}delete u.cond.hidden;say(s,'grenade',{u,kind,x:c.x,y:c.y});const n=rollDice(s.r,((own==='belt'?1:2)+Math.ceil(lv/3)+(u.arm?2:0))*(G.heavy?2:1)+'d6'),dc=(u.arm?13:10)+u.pb+Math.max(u.mods.dex,u.mods.str,u.mods.int);
  for(const t of[...s.units]){if(t.dead||dist(t,c)>G.radius)continue;const ok=save(s,t,G.save,dc),d=(ok?n>>1:n)>>(G.half?1:0);if(!G.none)damage(s,t,d,G.type,u);if(G.lit&&t.side!==u.side){t.cond.lit=3;delete t.cond.hidden;say(s,'note',{u:t,text:'Lit up'});continue}if(G.haze){if(t.side===u.side&&!t.down){t.cond.hidden=true;say(s,'note',{u:t,text:'Hidden'})}continue}if(ok||t.dead||t.down||G.lit||G.jacks)continue;if(G.daze){t.cond.jammed=2;say(s,'note',{u:t,text:'Dazzled'})}if(G.burn){alight(s,t,1+Math.floor(lv/6));say(s,'note',{u:t,text:'On fire'})}if(G.pull)drag(s,c,t);if(G.pin){t.cond.pinned=u;say(s,'note',{u:t,text:'Frozen'})}if(G.knock)push(s,c,t,1,u)}
  if(G.jacks){let k=0;for(let y=c.y-1;y<=c.y+1;y++)for(let x=c.x-1;x<=c.x+1&&k<4;x++)if((x+y+c.x+c.y)%2===0&&open(at(s,x,y))&&!occupied(s,x,y)&&!s.mines?.some(m=>m.x===x&&m.y===y)){(s.mines??=[]).push({x,y,side:u.side,by:{mineDice:2,stats:u.stats,level:lv,side:u.side},dc});say(s,'plant',{u,x,y});k++}}
  if(!G.none)for(const b of[...s.barrels])if(dist(b,c)<=G.radius)detonate(s,u,b);if(G.type==='thermal'&&!G.burn)wreck(s,c,G.radius)}
// The one on your belt: how many, and how far
export const GRANGE=8;export const beltOf=u=>ODDS.belt&&u.side==='hero'&&!u.ward&&u.cls?(u.cls==='vanguard'?2:1)*ODDS.belt:0,lobRange=u=>GRENADES.frag.range+(u.cls==='vanguard'?2:0);
// Pulled toward a place, a step at a time, as far as there’s room
function drag(s,c,t){if(t.kind==='walker'||t.kind==='pylon'||t.kind==='turret'||t.brew?.anchor)return;for(let i=0;i<2;i++){const x=t.x+Math.sign(c.x-t.x),y=t.y+Math.sign(c.y-t.y);if(x===t.x&&y===t.y||!open(at(s,x,y))||occupied(s,x,y,t))return;t.x=x;t.y=y;say(s,'slide',{u:t,x,y});trip(s,t);if(t.dead||t.down)return}}
export function breather(u,share=.5){if(u.dead)return;if(u.down)heal(u,1);u.down=false;u.cond={};u.sustain=null;u.hp=Math.min(u.hpMax,u.hp+Math.ceil(u.hpMax*share));u.sp=u.spMax;u.charge=Math.min(u.chargeMax,u.charge+Math.ceil(u.chargeMax/2));if(u.cls==='vanguard'){u.surge=u.level>=14?2:1}u.unbreakable=Math.max(u.unbreakable||0,u.unbShort??(u.cls==='vanguard'&&u.level>=8?1:0));if(u.odMax)u.overdrive=u.odMax;if(u.cls==='infiltrator'&&u.level>=20)u.perfect=1;if(u.poolMax)u.pool=Math.min(u.poolMax,u.pool+Math.ceil(u.poolMax/2));if(u.rallyMax)u.rallies=u.rallyMax}
