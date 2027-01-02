import {WEAPONS,ARMOR,NEWER,GRENADES,THREAT} from './data.js';import {use,STIM} from './stims.js';import {WEAR} from './items.js';
// What the other side has learned since Act 1. Some of them carry something, or lead somebody; the big ones wind up before they hit.
// A wind-up is a promise: the squares it’s going to land on are lit for a whole round first, so nobody is ever hit by something they couldn’t have walked away from.
import * as E from './engine.js';
const dist=(a,b)=>E.dist(a,b);
export const TRICK={
  sapper:['Sapper','Throws charges. The red squares go off on its next turn.'],
  leader:['Leader','The others shoot straighter while this one’s standing, and lose their nerve when it isn’t.'],
  volatile:['Volatile','Blows up when it goes down. Don’t be next to it.'],
  pinner:['Pinner','Keeps your heads down: a burst that pins everybody in three squares.'],
  stubborn:['Stubborn','The first thing that ought to put it down doesn’t.'],
  caller:['Caller','If it’s still standing in the third round, it calls somebody else in.'],
  deadeye:['Dead shot','Criticals on 18 or better.'],
  shelter:['Guard','Anybody right beside it is harder to hit, and so is it: +2 armor.'],
  thief:['Light-fingered','If it hits you, it takes something out of your bag. Put it down, and you get it back.'],
  pounce:['Pouncer','If it gets a run at you, it’ll knock you flat.']};
const FITS={raider:['sapper','leader','thief','caller','deadeye'],trooper:['leader','sapper','shelter','stubborn','caller'],thug:['sapper','stubborn','thief'],gunner:['pinner','stubborn'],burner:['stubborn'],bulwark:['shelter','leader'],cutthroat:['thief','deadeye'],fencer:['stubborn'],lobber:['stubborn'],drone:['volatile'],stalker:['pounce','volatile'],spotter:['leader','deadeye']};
// The big ones. first and then: what they wind up to, turn about. half: what happens once, when they’re half gone.
export const BOSS={
  slam:{text:'Winds up, and comes down on the red squares. When it’s missed, it’s wide open.',r:1},
  crush:{text:'Winds up, and brings the roof down over a wide patch.',r:2},
  beam:{text:'Cuts a line right across the room.',line:true},
  charge:{text:'Puts its head down, and goes straight through.',line:true,go:true},
  spin:{text:'Swings all the way round. Everything within two squares of it.',r:2,self:true},
  volley:{text:'Three red patches at once, wherever three of you are standing.',r:1,many:3}};
const PLANS=[[/Gardener|Plow|Bear|Digger|Trawler|Grinder/,['slam','charge','spin'],'roar'],[/Dredger|Lung|Ship-Lifter|Crab/,['crush','beam','volley'],'help'],[/Warden|Purser|Dues|Breacher|Siege/,['beam','slam','spin'],'shield'],[/Cordon|Assessor|Nurse|Mender/,['beam','volley','slam'],'help'],[/Sweeper|Bed|Wardrobe|Lint/,['charge','spin','slam'],'roar']];
const human=u=>!u.machine&&u.kind!=='stalker';
// Hand out the tricks as a fight begins. n is how far into the story we are: nothing before level 5.
export function arm(list,level,r,waves=[]){if(level<4)return;if(level>6)list.forEach((u,i)=>{if(u.kind==='drone'&&!u.look)u.look=['flybot',undefined,'legbot'][(i+level)%3]});const big=list.filter(u=>u.kind==='walker'||(u.kind==='enforcer'||u.kind==='rogue')&&!/\d$/.test(u.name)&&!/^(Veteran|Elite|Apex)/.test(u.name));
  for(const b of big.slice(0,2)){const p=PLANS.find(q=>q[0].test(b.name))||(b.kind==='rogue'?[0,['beam','volley'],'shield']:[0,['slam','charge','spin'],'roar']);b.boss={plan:p[1],half:p[2],i:0};if(level>6)b.hp=b.hpMax=Math.round(b.hpMax*1.25)}
  // By now you’ve had shops, and they’ve had shops
  if(level>7)for(const u of list)if(!u.boss){u.hp=u.hpMax=Math.round(u.hpMax*(level>12?1.14:1.08));for(const w of u.weapons)w.bonus+=level>12?2:1}
  let n=level>=9?3:level>=8?2:1;const pool=list.filter(u=>!u.boss&&FITS[u.kind]);while(n>0&&pool.length){const u=pool.splice(Math.floor(r()*pool.length),1)[0],k=FITS[u.kind][Math.floor(r()*FITS[u.kind].length)];if(k==='leader'&&list.some(v=>v.trick==='leader')||k==='leader'&&list.length<4)continue;u.trick=k;if(k==='stubborn')u.unbreakable=1;if(k==='deadeye')u.critOn=18;if(k==='shelter'){u.aura=2;u.auraR=1}n--}
  // …and some of them have got something in their pockets
  let bags=Math.ceil(list.length*(level>=11?.5:level>=7?.4:.3));for(const u of[...list].sort(()=>r()-.5)){if(bags<=0)break;if(!human(u)||u.boss||u.kind==='pylon')continue;const l=POCKET.filter(q=>(level>=10||q[1]<10)&&(q[0]!=='booster'||u.spMax>0));u.pack=[l[Math.floor(r()*l.length)][0]];if(level>12&&r()<.4)u.pack.push(l[Math.floor(r()*l.length)][0]);bags--}}
// A blast charge on the belt: about one in three of them, from the end of Act 1's first stretch on. You get a turn's warning
export function belts(list,level,r){if(!E.ODDS.belt||level<3)return;let n=Math.max(1,Math.floor(list.length*(level>=11?.4:.3)));for(const u of[...list].sort(()=>r()-.5)){if(n<=0)break;if(!human(u)||u.boss||u.role||u.ward||!u.weapons.some(w=>!w.melee))continue;u.belt=1;n--}}
const POCKET=[['booster',4],['bun',4],['ration9',4],['steadyhand',5],['red',5],['shellpatch',5],['gel',4],['smoke',7],['iron',10],['brandy',6],['cryo',5],['flash',6],['fire',8],['pull',10]];
// Swap some of the ordinary ones for somebody who fights differently. Nobody with a name of their own.
export function vary(foes,level,r){if(level<3)return foes;const n={},cap={pylon:1,damper:1,binder:1,handler:1,loader:1,bulwark:2},out=foes.map(f=>[...f]),share=level<5?.2:Math.min(.5,.25+level*.018);let left=Math.round(out.length*share);const idx=out.map((_,i)=>i).sort(()=>r()-.5);for(const i of idx){if(left<=0)break;const[k,x,y,name]=out[i];if(!/ \d+$/.test(name||''))continue;const l=Object.keys(NEWER).filter(q=>NEWER[q].since<=level&&NEWER[q].from.includes(k)&&(n[q]||0)<(cap[q]||2));if(!l.length)continue;const q=l[Math.floor(r()*l.length)];out[i]=[q,x,y,name,k];n[q]=(n[q]||0)+1;left--;
    if(q==='handler'){const dogs=out.length<10?2:1;for(let j=0;j<dogs;j++)out.push(['hound',x+(j?1:-1),y+1,'Hound '+(j+1),'drone'])}}return out}

// How well turned out you all are: a point for each step up on everything you’re holding, wearing, or have had bolted on. An ordinary person is 0, and the best there is comes to about 35.
export const turnout=(arms=[],fit={})=>arms.reduce((t,id)=>{const w=WEAPONS[id]||ARMOR[id];return t+(w?Math.max(1,w.plus||0):WEAR[id.slice(2)]?WEAR[id.slice(2)][3]+1:0)},0)+Object.values(fit).filter(Boolean).reduce((t,m)=>t+(/2$/.test(m)?2:1),0);
// Word gets round. What you’ve found still helps a great deal, but they turn up a bit better dressed as well.
export function match(list,n,k=1){n*=k;if(n<2)return;for(const u of list){u.hp=u.hpMax=Math.round(u.hpMax*(1+.014*n));const a=Math.round(n/16),d=Math.round(n/6.5);for(const w of u.weapons){w.atk+=a;w.bonus+=d}if(u.saves)for(const s in u.saves)u.saves[s]+=Math.round(n/18);if(n>14)u.ac+=Math.round(n/24)}}
// They learn as well. You go on getting better than they do, but not so much better that it stops mattering whether they’re behind something.
const WARY=[0,0,0,0,.5,1.5,1.5,1.5,1.5,2,2,2.5,2.5,3,3,3,3,3.5,3.5,3.5,3.5];
export function wary(list,level,r=()=>.5){const w=WARY[Math.min(20,level)];for(const u of list){if(u.wary)continue;u.wary=1;u.ac+=Math.floor(w)+(r()<w%1?1:0);u.hp=u.hpMax=Math.max(1,Math.round(u.hpMax*(1-w*.028)))}}
const say=(s,t,o)=>s.on&&s.on({t,...o});
export const inDanger=(s,x,y,u)=>s.danger?.some(d=>d.side!==u.side&&d.tiles.some(t=>t.x===x&&t.y===y));
const square=(s,c,r)=>{const o=[];for(let y=c.y-r;y<=c.y+r;y++)for(let x=c.x-r;x<=c.x+r;x++)if(E.open(E.at(s,x,y)))o.push({x,y});return o};
function ray(s,u,t,far=11,stop=false){const o=[],dx=t.x-u.x,dy=t.y-u.y,n=Math.max(Math.abs(dx),Math.abs(dy))||1;for(let i=1;i<=far;i++){const x=Math.round(u.x+dx/n*i),y=Math.round(u.y+dy/n*i),c=E.at(s,x,y);if(c==='#'||c===undefined||stop&&!E.open(c))break;if(E.open(c)&&!o.some(q=>q.x===x&&q.y===y))o.push({x,y});if(!stop){const[sx,sy]=Math.abs(dx)>Math.abs(dy)?[0,1]:[1,0];const a=x+sx,b=y+sy;if(E.open(E.at(s,a,b)))o.push({x:a,y:b})}}return o}
const dice=(u,big)=>`${(u.rank||1)+(big?2:1)}d${big?10:6}`;
// The best place to threaten: where most of you are standing
function aim(s,u,r,range){let b=null;for(const f of E.foes(s,u)){if(dist(u,f)>range)continue;for(let y=f.y-r;y<=f.y+r;y++)for(let x=f.x-r;x<=f.x+r;x++){if(!E.open(E.at(s,x,y)))continue;const n=E.foes(s,u).filter(e=>dist(e,{x,y})<=r).length,v=n*10-dist(u,{x,y})*.1;if(!b||v>b.v)b={v,x,y,n}}}return b}
function wind(s,u,kind){const K=BOSS[kind]||{r:1};let tiles,c=null;if(K.self){if(!E.foes(s,u).some(f=>dist(f,u)<=3))return false;c={x:u.x,y:u.y};tiles=square(s,c,K.r)}else if(K.many){const l=E.foes(s,u).filter(f=>dist(f,u)<=12).sort((a,b)=>dist(a,u)-dist(b,u)).slice(0,K.many);if(!l.length)return false;c={x:l[0].x,y:l[0].y};const seen=new Set();tiles=l.flatMap(f=>square(s,f,K.r)).filter(t=>!seen.has(t.x+','+t.y)&&seen.add(t.x+','+t.y))}else if(kind==='nade'){const l=E.foes(s,u).filter(f=>dist(u,f)<=E.GRANGE&&E.sees(s,u,f)&&!E.friends(s,u).some(a=>a!==u&&!a.machine&&dist(a,f)<=1));let m=null;for(const f of l){const n=l.filter(q=>dist(q,f)<=1).length,v=n*10+E.cover(s,u,f);if((n>1||E.cover(s,u,f)>0)&&(!m||v>m.v))m={v,f}}if(!m)return false;c={x:m.f.x,y:m.f.y};tiles=square(s,c,1)}else if(kind==='shell'){c=aim(s,u,1,16);if(!c)return false;tiles=square(s,c,1)}else if(K.line){const f=E.foes(s,u).filter(f=>E.sees(s,u,f)||dist(u,f)<9).sort((a,b)=>dist(a,u)-dist(b,u))[0];if(!f)return false;tiles=ray(s,u,f,K.go?8:12,K.go)}else{c=aim(s,u,K.r,kind==='charge_'?8:7);if(!c)return false;tiles=square(s,c,K.r)}if(!tiles.length)return false;
  (s.danger??=[]).push({by:u,side:u.side,kind,tiles,c,round:s.round});say(s,'windup',{u,kind,tiles,text:kind==='nade'?'Pulls a pin':(BOSS[kind]||TRICK.sapper).text||TRICK.sapper[1]});return true}
function land(s,u,d){s.danger=s.danger.filter(x=>x!==d);const big=!!BOSS[d.kind];say(s,'land',{u,kind:d.kind,tiles:d.tiles,c:d.c});let hit=0;
  if(BOSS[d.kind]?.go){const to=d.tiles.filter(t=>!E.occupied(s,t.x,t.y,u)).at(-1);if(to){u.x=to.x;u.y=to.y;say(s,'slide',{u,x:to.x,y:to.y})}}
  const dc=11+2*(u.rank||1);for(const t of E.foes(s,u)){if(!d.tiles.some(q=>q.x===t.x&&q.y===t.y))continue;hit++;const n=E.rollDice(s.r,d.kind==='shell'?`${2+(u.rank||1)}d8`:dice(u,big))+(big?u.rank*2:0),ok=E.save(s,t,'dex',dc);E.damage(s,t,ok?n>>1:n,d.kind==='beam'||d.kind==='shell'||d.kind==='nade'?'thermal':'kinetic',u);if(!ok&&!t.down&&!t.dead&&d.kind!=='beam'&&d.kind!=='volley'&&d.kind!=='nade')E.flat(t)}
  if(d.kind==='nade'||d.kind==='shell')E.wreck(s,d.c);
  if(big&&!hit){u.wide=u.missed=true;say(s,'note',{u,text:'Wide open!'})}return hit}
// At the start of an enemy’s turn. True if the turn’s been used.
// Things people keep in their pockets: they get used at the moment that you’d use them
function pocket(s,u){if(!u.pack?.length||u.cond.held)return;const has=k=>u.pack.includes(k),F=E.foes(s,u),near=F.filter(f=>dist(f,u)<=10&&E.sees(s,u,f)),eat=k=>{u.pack.splice(u.pack.indexOf(k),1);use(Object.assign(Object.create(s),{bag:{[k]:1}}),u,k)};
  if(u.bonus){const low=u.hp/u.hpMax,k=low<.35&&has('smoke')&&'smoke'||low<.5&&['bun','brandy','ration9'].find(has)||u.spMax&&u.sp<=0&&has('booster')&&'booster'||(u.cond.burning||u.cond.pinned)&&has('gel')&&'gel'||near.length&&['red','steadyhand','shellpatch','iron'].find(has);if(k)eat(k)}
  if(u.action&&s.round>1){const k=u.pack.find(k=>GRENADES[k]);if(k){const G=GRENADES[k];let b=null;for(const f of F)for(let y=f.y-1;y<=f.y+1;y++)for(let x=f.x-1;x<=f.x+1;x++){const c={x,y};if(dist(c,u)>G.range||!E.sees(s,u,c)||E.friends(s,u).some(a=>dist(a,c)<=G.radius))continue;const n=F.filter(e=>dist(e,c)<=G.radius).length;if(!b||n>b.n)b={n,c}}if(b&&b.n>1){u.pack.splice(u.pack.indexOf(k),1);u.action=0;E.grenade(s,u,k,b.c,true)}}}}
// Something out of your bag
export function lift(s,u,t){const l=Object.keys(s.bag||{}).filter(k=>s.bag[k]>0&&(STIM[k]||GRENADES[k]));if(!l.length||u.took)return;const k=l[Math.floor(s.r()*l.length)];s.bag[k]--;u.took=1;(u.pack||=[]).push(k);say(s,'note',{u,text:'Took: '+(STIM[k]?.[0]||GRENADES[k].name)})}
// At the start of an enemy’s turn. True if the turn’s been used.
export function before(s,u){u.wide=false;const mine=s.danger?.filter(d=>d.by===u);if(mine?.length){for(const d of mine)land(s,u,d);if(u.boss){u.action=0;return true}u.action=0;return true}
  if(u.boss&&u.hp<u.hpMax/2&&!u.boss.done){u.boss.done=true;const h=u.boss.half;if(h==='roar'){say(s,'roar',{u});for(const t of E.foes(s,u))if(dist(t,u)<=6&&!E.save(s,t,'wis',10+2*u.rank)){t.cond.pinned=u;say(s,'note',{u:t,text:'Shaken'})}u.action=0;return true}
    if(h==='shield'){u.spMax=Math.max(u.spMax,Math.round(u.hpMax*.22));u.sp=u.spMax;u.rec=0;say(s,'roar',{u});say(s,'shield',{u,sp:u.sp});return false}
    if(h==='help'){say(s,'roar',{u});let n=0;for(const p of square(s,u,3)){if(n>1)break;if(E.occupied(s,p.x,p.y)||dist(p,u)<2)continue;const gun=(u.rank||1)>=3&&!n,e=E.makeEnemy(gun?'turret':'drone',90+n,Math.max(1,(u.rank||1)-1));Object.assign(e,{x:p.x,y:p.y,name:gun?'Turret':'Helper '+(n+1),init:u.init-.1,look:gun?((u.rank||1)>3?'cannon':'turret'):'flybot'});s.units.push(e);say(s,'arrive',{u:e});n++}return false}}
  if(!E.over(s))pocket(s,u);if(E.over(s))return true;
  if(u.trick==='caller'&&s.round===3&&!u.called){u.called=true;for(const p of square(s,u,3)){if(E.occupied(s,p.x,p.y)||dist(p,u)<2||!E.sees(s,u,p))continue;const e=E.makeEnemy('raider',80+s.units.length,u.rank||1);Object.assign(e,{x:p.x,y:p.y,name:'Somebody’s friend',init:u.init-.1,look:u.look,late:true});s.units.push(e);say(s,'note',{u,text:'Over here!'});say(s,'arrive',{u:e});break}}
  const F=E.foes(s,u),R=u.rank||1;
  if(u.role==='damp'){for(const f of F)if(f.charge>0&&dist(f,u)<=5){f.charge=Math.max(0,f.charge-1-R);say(s,'note',{u:f,text:'−'+(1+R)+' Charge'})}}
  if(u.role==='pylon'){say(s,'note',{u,text:'Hum'});for(const a of E.friends(s,u))if(a!==u&&dist(a,u)<=4){const top=Math.max(a.spMax,4+4*R);if(a.sp<top){a.spMax=top;a.sp=Math.min(top,a.sp+3+2*R);say(s,'shield',{u:a,sp:a.sp})}}u.action=0}
  if(u.role==='bind'&&!u.sustain&&u.action&&s.round%2){u.powDC=11+2*R;const t=F.filter(f=>dist(f,u)<=10&&E.sees(s,u,f)&&!f.cond.held&&!f.ward).sort((a,b)=>b.hp-a.hp)[0];if(t&&F.length>1){u.action=0;say(s,'power',{u,id:'hold',target:t});if(E.save(s,t,'wis',u.powDC))say(s,'note',{u:t,text:'Resisted'});else{t.cond.held=u;u.sustain='hold';say(s,'note',{u:t,text:'Held'})}}}
  if(u.role==='boom'){let b=null;for(const p of E.reach(s,u,(u.move??u.speed)+u.speed).values()){const n=F.filter(f=>dist(f,p)<=1).length,own=E.friends(s,u).filter(a=>a!==u&&dist(a,p)<=1).length;if(n&&(!b||(n-own)*10-p.d>b.v))b={v:(n-own)*10-p.d,p}}if(b){const l=[];let p=b.p;while(p.prev){l.unshift({x:p.x,y:p.y});p=p.prev}E.move(s,u,l);if(!u.dead){say(s,'boom',{x:u.x,y:u.y});const n=E.rollDice(s.r,(R+3)+'d6');u.hp=0;u.dead=true;say(s,'drop',{u,dead:true});for(const t of[...s.units])if(t!==u&&!t.dead&&dist(t,u)<=1)E.damage(s,t,E.save(s,t,'dex',11+2*R)?n>>1:n,'thermal',null)}return true}}
  if(u.trick==='pinner'&&u.action&&s.round%2===0){const c=aim(s,u,1,10);if(c&&c.n>1&&E.sees(s,u,c)){E.suppress(s,u,{x:c.x,y:c.y});u.action=0;return true}}
  return false}
// …and at the end of it: wind up for next time
export function after(s,u){if(u.dead||u.down||u.cond.held)return;if(u.boss){if(s.round%2===1&&!s.danger?.some(d=>d.by===u)){const k=u.boss.plan[u.boss.i++%u.boss.plan.length];wind(s,u,k)||wind(s,u,'slam')}}else if(u.role==='lob'&&!s.danger?.some(d=>d.by===u)&&s.round%2)wind(s,u,'shell');else if(u.role==='cut'&&!E.foes(s,u).some(f=>dist(f,u)<=1)&&!u.cond.hidden&&!u.cond.lit){u.cond.hidden=true;say(s,'note',{u,text:'Gone'})}else if(E.ODDS.belt&&u.belt&&s.round>1&&!s.danger?.some(d=>d.side===u.side&&d.kind==='nade')&&wind(s,u,'nade'))u.belt--;else if(u.trick==='sapper'&&(s.round+u.x)%3===0&&!s.danger?.some(d=>d.by===u))wind(s,u,'charge0')}
// Somebody’s gone down. Some of them leave something behind.
export function dying(s,t){if(s.danger)s.danger=s.danger.filter(d=>d.by!==t);if(t.boss)say(s,'calm',{});if(t.trick==='volatile'){say(s,'boom',{x:t.x,y:t.y});const R=t.rank||1;for(const v of s.units)if(v!==t&&!v.dead&&dist(v,t)<=1){const n=E.rollDice(s.r,`${R+1}d6`);E.damage(s,v,E.save(s,v,'dex',11+2*R)?n>>1:n,'thermal',null)}}
  if(t.role==='dogs')for(const v of s.units)if(v.kind==='hound'&&v.side===t.side&&!v.dead){v.cond.jammed=3;say(s,'note',{u:v,text:'Lost'})}
  if(t.trick==='leader'){for(const v of s.units)if(v.side===t.side&&!v.dead&&!v.machine){v.cond.jammed=2;say(s,'note',{u:v,text:'Rattled'})}}}
export const leading=(s,a)=>a.side==='enemy'&&s.units.some(v=>v.trick==='leader'&&v!==a&&v.side===a.side&&!v.dead&&!v.down&&dist(v,a)<=6)?2:a.kind==='hound'&&s.units.some(v=>v.role==='dogs'&&v.side===a.side&&!v.dead&&dist(v,a)<=8)?2:0;
