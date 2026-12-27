import {WEAPONS,ARMOR} from './data.js';import {WEAR} from './items.js';
// What the other side has learned since Act 1. Some of them carry something, or lead somebody; the big ones wind up before they hit.
// A wind-up is a promise: the squares it’s going to land on are lit for a whole round first, so nobody is ever hit by something they couldn’t have walked away from.
import * as E from './engine.js';
const dist=(a,b)=>E.dist(a,b);
export const TRICK={
  sapper:['Sapper','Throws charges. The red squares go off on its next turn.'],
  leader:['Leader','The others shoot straighter while this one’s standing, and lose their nerve when it isn’t.'],
  volatile:['Volatile','Blows up when it goes down. Don’t be next to it.'],
  pinner:['Pinner','Keeps your heads down: a burst that pins everybody in three squares.'],
  pounce:['Pouncer','If it gets a run at you, it’ll knock you flat.']};
const FITS={raider:['sapper','leader'],trooper:['leader','sapper'],thug:['sapper'],gunner:['pinner'],drone:['volatile'],stalker:['pounce','volatile'],spotter:['leader']};
// The big ones. first and then: what they wind up to, turn about. half: what happens once, when they’re half gone.
export const BOSS={
  slam:{text:'Winds up, and comes down on the red squares. When it’s missed, it’s wide open.',r:1},
  crush:{text:'Winds up, and brings the roof down over a wide patch.',r:2},
  beam:{text:'Cuts a line right across the room.',line:true},
  charge:{text:'Puts its head down, and goes straight through.',line:true,go:true}};
const PLANS=[[/Gardener|Plow|Bear|Digger|Trawler|Grinder/,['slam','charge'],'roar'],[/Dredger|Lung|Ship-Lifter|Crab/,['crush','beam'],'help'],[/Warden|Purser|Dues|Breacher|Siege/,['beam','slam'],'shield'],[/Cordon|Assessor|Nurse|Mender/,['beam','slam'],'help'],[/Sweeper|Bed|Wardrobe|Lint/,['charge','slam'],'roar']];
const human=u=>!u.machine&&u.kind!=='stalker';
// Hand out the tricks as a fight begins. n is how far into the story we are: nothing before level 5.
export function arm(list,level,r,waves=[]){if(level<4)return;if(level>6)list.forEach((u,i)=>{if(u.kind==='drone'&&!u.look)u.look=['flybot',undefined,'legbot'][(i+level)%3]});const big=list.filter(u=>u.kind==='walker'||(u.kind==='enforcer'||u.kind==='rogue')&&!/\d$/.test(u.name)&&!/^(Veteran|Elite|Apex)/.test(u.name));
  for(const b of big.slice(0,2)){const p=PLANS.find(q=>q[0].test(b.name))||(b.kind==='rogue'?[0,['beam','slam'],'shield']:[0,['slam','charge'],'roar']);b.boss={plan:p[1],half:p[2],i:0};if(level>6)b.hp=b.hpMax=Math.round(b.hpMax*1.25)}
  // By now you’ve had shops, and they’ve had shops
  if(level>7)for(const u of list)if(!u.boss){u.hp=u.hpMax=Math.round(u.hpMax*(level>12?1.14:1.08));for(const w of u.weapons)w.bonus+=level>12?2:1}
  let n=level>=13?3:level>=8?2:1;const pool=list.filter(u=>!u.boss&&FITS[u.kind]);while(n>0&&pool.length){const u=pool.splice(Math.floor(r()*pool.length),1)[0],k=FITS[u.kind][Math.floor(r()*FITS[u.kind].length)];if(k==='leader'&&list.some(v=>v.trick==='leader')||k==='leader'&&list.length<4)continue;u.trick=k;n--}}
// How well turned out you all are: a point for each step up on everything you’re holding, wearing, or have had bolted on. An ordinary person is 0, and the best there is comes to about 35.
export const turnout=(arms=[],fit={})=>arms.reduce((t,id)=>{const w=WEAPONS[id]||ARMOR[id];return t+(w?Math.max(1,w.plus||0):WEAR[id.slice(2)]?WEAR[id.slice(2)][3]+1:0)},0)+Object.values(fit).filter(Boolean).reduce((t,m)=>t+(/2$/.test(m)?2:1),0);
// Word gets round. What you’ve found still helps a great deal, but they turn up a bit better dressed as well.
export function match(list,n,k=1){n*=k;if(n<2)return;for(const u of list){u.hp=u.hpMax=Math.round(u.hpMax*(1+.014*n));const a=Math.round(n/16),d=Math.round(n/6.5);for(const w of u.weapons){w.atk+=a;w.bonus+=d}if(u.saves)for(const s in u.saves)u.saves[s]+=Math.round(n/18);if(n>14)u.ac+=Math.round(n/24)}}
const say=(s,t,o)=>s.on&&s.on({t,...o});
export const inDanger=(s,x,y,u)=>s.danger?.some(d=>d.side!==u.side&&d.tiles.some(t=>t.x===x&&t.y===y));
const square=(s,c,r)=>{const o=[];for(let y=c.y-r;y<=c.y+r;y++)for(let x=c.x-r;x<=c.x+r;x++)if(E.open(E.at(s,x,y)))o.push({x,y});return o};
function ray(s,u,t,far=11,stop=false){const o=[],dx=t.x-u.x,dy=t.y-u.y,n=Math.max(Math.abs(dx),Math.abs(dy))||1;for(let i=1;i<=far;i++){const x=Math.round(u.x+dx/n*i),y=Math.round(u.y+dy/n*i),c=E.at(s,x,y);if(c==='#'||c===undefined||stop&&!E.open(c))break;if(E.open(c)&&!o.some(q=>q.x===x&&q.y===y))o.push({x,y});if(!stop){const[sx,sy]=Math.abs(dx)>Math.abs(dy)?[0,1]:[1,0];const a=x+sx,b=y+sy;if(E.open(E.at(s,a,b)))o.push({x:a,y:b})}}return o}
const dice=(u,big)=>`${(u.rank||1)+(big?2:1)}d${big?10:6}`;
// The best place to threaten: where most of you are standing
function aim(s,u,r,range){let b=null;for(const f of E.foes(s,u)){if(dist(u,f)>range)continue;for(let y=f.y-r;y<=f.y+r;y++)for(let x=f.x-r;x<=f.x+r;x++){if(!E.open(E.at(s,x,y)))continue;const n=E.foes(s,u).filter(e=>dist(e,{x,y})<=r).length,v=n*10-dist(u,{x,y})*.1;if(!b||v>b.v)b={v,x,y,n}}}return b}
function wind(s,u,kind){const K=BOSS[kind]||{r:1};let tiles,c=null;if(K.line){const f=E.foes(s,u).filter(f=>E.sees(s,u,f)||dist(u,f)<9).sort((a,b)=>dist(a,u)-dist(b,u))[0];if(!f)return false;tiles=ray(s,u,f,K.go?8:12,K.go)}else{c=aim(s,u,K.r,kind==='charge_'?8:7);if(!c)return false;tiles=square(s,c,K.r)}if(!tiles.length)return false;
  (s.danger??=[]).push({by:u,side:u.side,kind,tiles,c,round:s.round});say(s,'windup',{u,kind,tiles,text:(BOSS[kind]||TRICK.sapper).text||TRICK.sapper[1]});return true}
function land(s,u,d){s.danger=s.danger.filter(x=>x!==d);const big=!!BOSS[d.kind];say(s,'land',{u,kind:d.kind,tiles:d.tiles,c:d.c});let hit=0;
  if(BOSS[d.kind]?.go){const to=d.tiles.filter(t=>!E.occupied(s,t.x,t.y,u)).at(-1);if(to){u.x=to.x;u.y=to.y;say(s,'slide',{u,x:to.x,y:to.y})}}
  const dc=11+2*(u.rank||1);for(const t of E.foes(s,u)){if(!d.tiles.some(q=>q.x===t.x&&q.y===t.y))continue;hit++;const n=E.rollDice(s.r,dice(u,big))+(big?u.rank*2:0),ok=E.save(s,t,'dex',dc);E.damage(s,t,ok?n>>1:n,d.kind==='beam'?'thermal':'kinetic',u);if(!ok&&!t.down&&!t.dead&&d.kind!=='beam')t.cond.prone=true}
  if(big&&!hit){u.wide=true;say(s,'note',{u,text:'Wide open!'})}return hit}
// At the start of an enemy’s turn. True if the turn’s been used.
export function before(s,u){u.wide=false;const mine=s.danger?.filter(d=>d.by===u);if(mine?.length){for(const d of mine)land(s,u,d);if(u.boss){u.action=0;return true}u.action=0;return true}
  if(u.boss&&u.hp<u.hpMax/2&&!u.boss.done){u.boss.done=true;const h=u.boss.half;if(h==='roar'){say(s,'roar',{u});for(const t of E.foes(s,u))if(dist(t,u)<=6&&!E.save(s,t,'wis',10+2*u.rank)){t.cond.pinned=u;say(s,'note',{u:t,text:'Shaken'})}u.action=0;return true}
    if(h==='shield'){u.spMax=Math.max(u.spMax,Math.round(u.hpMax*.22));u.sp=u.spMax;u.rec=0;say(s,'roar',{u});say(s,'shield',{u,sp:u.sp});return false}
    if(h==='help'){say(s,'roar',{u});let n=0;for(const p of square(s,u,3)){if(n>1)break;if(E.occupied(s,p.x,p.y)||dist(p,u)<2)continue;const gun=(u.rank||1)>=3&&!n,e=E.makeEnemy(gun?'turret':'drone',90+n,Math.max(1,(u.rank||1)-1));Object.assign(e,{x:p.x,y:p.y,name:gun?'Turret':'Helper '+(n+1),init:u.init-.1,look:gun?((u.rank||1)>3?'cannon':'turret'):'flybot'});s.units.push(e);say(s,'arrive',{u:e});n++}return false}}
  if(u.trick==='pinner'&&u.action&&s.round%2===0){const c=aim(s,u,1,10);if(c&&c.n>1&&E.sees(s,u,c)){E.suppress(s,u,{x:c.x,y:c.y});u.action=0;return true}}
  return false}
// …and at the end of it: wind up for next time
export function after(s,u){if(u.dead||u.down||u.cond.held)return;if(u.boss){if(s.round%2===1&&!s.danger?.some(d=>d.by===u)){const k=u.boss.plan[u.boss.i++%u.boss.plan.length];wind(s,u,k)||wind(s,u,'slam')}}else if(u.trick==='sapper'&&(s.round+u.x)%3===0&&!s.danger?.some(d=>d.by===u))wind(s,u,'charge0')}
// Somebody’s gone down. Some of them leave something behind.
export function dying(s,t){if(s.danger)s.danger=s.danger.filter(d=>d.by!==t);if(t.boss)say(s,'calm',{});if(t.trick==='volatile'){say(s,'boom',{x:t.x,y:t.y});const R=t.rank||1;for(const v of s.units)if(v!==t&&!v.dead&&dist(v,t)<=1){const n=E.rollDice(s.r,`${R+1}d6`);E.damage(s,v,E.save(s,v,'dex',11+2*R)?n>>1:n,'thermal',null)}}
  if(t.trick==='leader'){for(const v of s.units)if(v.side===t.side&&!v.dead&&!v.machine){v.cond.jammed=2;say(s,'note',{u:v,text:'Rattled'})}}}
export const leading=(s,a)=>a.side==='enemy'&&s.units.some(v=>v.trick==='leader'&&v!==a&&v.side===a.side&&!v.dead&&!v.down&&dist(v,a)<=6)?2:0;
