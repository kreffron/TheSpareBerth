// Plays either side with one heuristic: good shot from the safest tile. Used for testing and as a first enemy AI.
import * as E from './engine.js';
import {POWERS,maxTier} from './data.js';import {before,after,inDanger,lift} from './tricks.js';import {knows,clever,wise} from './arts.js';import {waver} from './temper.js';import {lever,pull,reachOf} from './stage.js';import {cunning,nervous,marked,rouse,crowding,aimed} from './edge.js';
const {dist}=E;
function best(s,u){let b=null;const enemies=E.foes(s,u);
  const base=u.move-u.moved,far=u.rush&&u.bonus?u.speed:0;
  const T=u.temper,close=T==='rush'&&enemies.length?p=>Math.min(...enemies.map(f=>dist(f,p))):null;
  for(const p of E.reach(s,u,base+far).values()){if(T==='guard'&&u.post&&dist(p,u.post)>3)continue;if(p.d>base&&!enemies.some(f=>dist(f,p)<=1))continue; // Rush must end next to a foe
    let risk=0;for(const f of enemies){if(f.cond.held)continue;let r=0;for(const w of f.weapons){const e=w.melee?(dist(f,p)<=f.speed+1?.6*(E.avg(w.dice)+w.bonus):0):(dist(f,p)<=w.range[1]&&E.sees(s,f,p)?E.hitChance(s,f,{...u,x:p.x,y:p.y},w)*(E.avg(w.dice)+w.bonus):0);if(e*f.attacks>r)r=e*f.attacks}risk+=r}
    if(s.danger?.length&&inDanger(s,p.x,p.y,u))risk+=u.hpMax*(u.side==='enemy'&&s.danger.every(d=>d.place||d.side===u.side)?.1:.6); // They keep half an eye on the machinery. Only half
    if(!u.disengaged)for(const f of enemies)if(dist(f,u)<=1&&dist(f,p)>1&&f.react&&f.weapons.some(w=>w.melee))risk+=6;
    const w0=u.moved;u.moved=w0+p.d;
    for(const w of u.weapons)for(const t of enemies){if(p.d>base&&!w.melee||!E.canHit(s,u,t,w,p))continue;
      let d=(E.avg(w.dice)+w.bonus)*(w.type==='shock'?(t.sp>0||t.machine?1.8:.5):w.type==='kinetic'&&t.sp>0?.7:1);
      if(t.cond.marked&&t.cond.marked.side===u.side)d+=t.cond.marked===u?3.5*u.markDice:t.cond.marked.pb;if((u.smite||u.rift)&&w.melee)d+=4.5*(u.smite||u.rift)/u.attacks;
      if(u.precision&&(E.cover(s,p,t)===0||u.cond.hidden))d+=3.5*u.precision;
      const e=E.hitChance(s,u,t,w,p)*Math.min(d,t.hp+t.sp)*u.attacks,soft=u.side==='enemy'&&s.round<3,kill=!soft&&d>=t.hp+t.sp?2:0;
      const v=e*(t.linked&&E.minders(s,t).length?.4:1)*(E.foes(s,u).some(x=>x.linked?.includes(t.id))?1.9:1)*(t.ward&&s.round<3?.4:t.ward?.7:1)*(t.chief&&/leader|stop|alarm/.test(s.goal?.type)?1.8:1)+kill+(soft?0:2*(1-t.hp/t.hpMax))+(u.side==='enemy'?crowding(s,t,e):0)-risk*(u.rush||u.brave||T==='rush'?.1:T==='flank'?.2:E.ODDS.care*(w.melee?.75:1)+(u.wit?nervous(u):0))-p.d*.01+(u.wit&&u.side==='enemy'?cunning(s,u,p,w,t,e):0)-(close?close(p)*.3:0)+(T==='flank'&&!w.melee&&E.cover(s,p,t)===0?e*.3:0)-(T==='flank'&&E.friends(s,u).some(a=>a!==u&&dist(a,p)<3)?1:0)+(T==='sharp'?2.5*E.up(s,p.x,p.y)+(dist(p,t)>=6?2:-2):0)+(s.goal?.type==='seize'&&E.inZone(s,p)?5:0);if(!b||v>b.v)b={v,p,w,t}}
    u.moved=w0}
  return b}
// A guess at what one of them’s going to do next, for the player to look at. It asks the same question they will, from where everybody’s standing now
export function foresee(s,u){if(u.cond.held)return{say:'Can’t move'};if(s.danger?.some(d=>d.by===u))return{say:s.danger.some(d=>d.by===u&&d.kind==='nade')?'A charge, about to go off':'About to strike the red'};if(u.kind==='pylon')return{say:'Holding a shield up'};if(u.errand==='alarm'&&!s.goal?.rung)return{say:'Going for the alarm'};if(u.errand==='stop')return{say:'Getting away'};
  const v={...u,moved:0,move:u.cond.prone?Math.floor(u.speed/2):u.speed,bonus:1,action:1,cond:{...u.cond}},units=s.units.map(x=>x===u?v:x),b=best({...s,units},v);if(!b){const f=E.foes(s,u).sort((a,c)=>dist(a,u)-dist(c,u))[0];return f?{say:'Moving up'}:null}
  if(u.role==='mend'&&E.friends(s,u).some(a=>a!==u&&!a.ward&&dist(a,u)<=7&&a.hp<a.hpMax*.7))return{say:'Patching somebody up'};
  const p=E.hitChance(s,v,b.t,b.w,b.p);return{t:b.t,melee:!!b.w.melee,w:b.w,p:Math.round(p*100),n:Math.round((E.avg(b.w.dice)+b.w.bonus)*u.attacks),sure:p>.5}}
const path=p=>{const o=[];while(p.prev){o.unshift({x:p.x,y:p.y});p=p.prev}return o};
function strike(s,u,b){if(u.side==='enemy')marked(s,u,b.t);const gentle=u.side==='enemy'&&s.round<3,others=()=>E.foes(s,u).filter(f=>E.canHit(s,u,f,b.w));for(let i=0;i<u.attacks;i++){let t=b.t;/* somebody with a lot of goes shares them out, to begin with */if(gentle&&i&&!t.down&&!t.dead&&(i>1||t.hp+t.sp<(t.hpMax+t.spMax)*.5)){const q=others().filter(f=>f!==t).sort((x,y)=>aimed(s,x)-aimed(s,y)||y.hp-x.hp)[0];if(q){t=q;marked(s,u,t)}}if(t.dead||t.down){t=others().sort((x,y)=>gentle?y.hp-x.hp:x.hp-y.hp)[0];if(!t)return}const was=t.hp+t.sp;const got=E.attack(s,u,t,b.w);if(got.hit&&u.trick==='thief')lift(s,u,t);if(!i&&u.trick==='pounce'&&u.moved>1&&b.w.melee&&t.hp+t.sp<was&&!t.down&&!t.dead&&!E.save(s,t,'str',10+2*(u.rank||1))){E.flat(t);s.on&&s.on({t:'note',u:t,text:'Knocked flat'})}}}
function blast(s,u,id){const p=POWERS[id];let b=null;for(const f of E.foes(s,u)){if(dist(u,f)>p.range||!E.sees(s,u,f))continue;for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){const c={x:f.x+dx,y:f.y+dy};
  if(E.friends(s,u).some(a=>dist(a,c)<=p.radius))continue;const hit=E.foes(s,u).filter(e=>dist(e,c)<=p.radius);const n=id==='emp'?hit.filter(e=>e.sp>3||e.machine).length:hit.length;if(!b||n>b.n)b={n,c}}}return b}
function lob(s,u){const F=E.foes(s,u).filter(f=>dist(u,f)<=E.lobRange(u)+1),A=E.friends(s,u);if(!F.length)return null;let b=null;for(const f of F)for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){const c={x:f.x+dx,y:f.y+dy};if(dist(u,c)>E.lobRange(u)||!E.sees(s,u,c)||E.at(s,c.x,c.y)==='#'||A.some(a=>!a.dead&&dist(a,c)<=1))continue;const hit=F.filter(e=>dist(e,c)<=1),v=hit.length+hit.filter(e=>E.cover(s,u,e)>=E.ODDS.low).length*.4;if(!b||v>b.v)b={v,c,n:hit.length}}
  if(!b)return null;if(b.n>=2)return b.c;const q=best(s,u);return b.v>1&&(!q||E.hitChance(s,u,q.t,q.w,q.p)<.5)?b.c:null}
// Steps to the nearest of these tiles from everywhere, ignoring people
function field(s,to){const m=new Map(),q=[];for(const p of to)for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){if((s.goal.type==='reach'||s.goal.type==='seize')&&(dx||dy))continue;const x=p.x+dx,y=p.y+dy;if(E.open(E.at(s,x,y))&&!m.has(y*100+x)){m.set(y*100+x,0);q.push({x,y})}}for(let i=0;i<q.length;i++){const p=q[i],d=m.get(p.y*100+p.x)+1;for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){const x=p.x+dx,y=p.y+dy;if((dx||dy)&&!m.has(y*100+x)&&E.open(E.at(s,x,y))&&E.climbs(s,p.x,p.y,x,y)){m.set(y*100+x,d);q.push({x,y})}}}return m}
// Steps to the nearest foe the way you’d really have to walk it, round the walls and through the doors
function trail(s,to){const m=new Map(),q=[];for(const p of to){m.set(p.y*100+p.x,0);q.push(p)}for(let i=0;i<q.length;i++){const p=q[i],d=m.get(p.y*100+p.x)+1;for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){const x=p.x+dx,y=p.y+dy;if(!dx&&!dy||m.has(y*100+x)||!E.open(E.at(s,x,y))||dx&&dy&&!E.open(E.at(s,p.x+dx,p.y))&&!E.open(E.at(s,p.x,p.y+dy))||!E.climbs(s,p.x,p.y,x,y))continue;m.set(y*100+x,d);q.push({x,y})}}return m}
// Somebody with something better to do than fight you: a door to get to, or a bell to ring. False once it’s done, or there’s no way there
function errand(s,u){const g=s.goal;if(!g)return false;const to=u.errand==='stop'?g.zone:g.points||[];if(u.errand==='alarm'&&g.rung){u.errand=null;return false}if(!to.length)return false;const m=trail(s,to),d=p=>m.get(p.y*100+p.x)??999;let b=null;for(const p of E.reach(s,u,Math.max(0,u.move-u.moved)).values())if(!b||d(p)<d(b))b=p;if(!b||d(b)>=999)return false;if(b.d&&!E.move(s,u,path(b)))return true;if(u.dead||u.down)return true;
  if(u.errand==='alarm'&&d(u)<=1&&u.action){u.action=0;g.rung=true;for(const w of g.waves)if(w.call)w.at=s.round+1;s.on&&s.on({t:'rung',u});u.errand=null;return true}
  if(b.d>1)return true;return u.errand==='stop'}
export function takeTurn(s,u,begun=false){
  if(!begun&&!E.startTurn(s,u)){E.endTurn(s,u);return}
  if(u.side!=='hero'){if(waver(s,u))return;if(u.grit)rouse(s,u);if(u.errand&&errand(s,u))return E.endTurn(s,u)}
  const hero=u.side==='hero',allies=E.friends(s,u);
  if(!hero&&(u.boss||u.trick||u.role||u.pack)&&before(s,u)){if(!E.over(s)){after(s,u);E.endTurn(s,u)}return}if(E.over(s))return;
  if(hero&&u.action){const l=lever(s,u);if(l){const T=reachOf(s,l),c=s.units.filter(v=>!v.dead&&T.some(q=>q.x===v.x&&q.y===v.y));if(c.length>1&&c.every(v=>v.side==='enemy')){pull(s,u,l);if(E.over(s))return}}}
  if(hero){
    const hurt=allies.filter(a=>a.down&&a.succ<3||a.hp<a.hpMax*.35).sort((a,b)=>b.down-a.down||a.hp-b.hp)[0];
    if(u.cls==='fieldtech'&&hurt&&knows(u,'patch')&&u.charge>=1&&dist(u,hurt)<=6){E.power(s,u,'patch',hurt);u.bonus=0}
    else if(u.surge&&u.hp<u.hpMax*.5)E.adrenal(s,u)
    else if(u.kits&&u.hp<u.hpMax*.4)E.medkit(s,u)
    if(u.cls==='fieldtech'&&knows(u,'drone')&&u.level>=3&&u.bonus&&!u.sustain&&u.charge>=4&&E.foes(s,u).length>1){E.power(s,u,'drone');u.bonus=0}
    if(!begun){E.droneShot(s,u);if(u.level>=8)E.droneShot(s,u)}
    if(u.cls==='adept'||u.cls==='fieldtech'){
      const T=maxTier(u.level),spare=Math.max(0,Math.min(T-3,Math.floor(u.charge*.35)-3));if(u.powers){clever(s,u,blast);if(E.over(s))return}
      if(T>=4&&knows(u,'swarm')&&u.cls==='fieldtech'&&u.charge>=4&&allies.filter(a=>dist(a,u)<=6&&(a.down||a.hp<a.hpMax*.45)).length>=2){E.power(s,u,'swarm',allies.filter(a=>dist(a,u)<=6).sort((a,b)=>b.down-a.down||a.hp/a.hpMax-b.hp/b.hpMax).slice(0,4));u.action=0}
      if(u.action&&T>=5&&u.charge>=5&&u.cls==='fieldtech'&&knows(u,'lance')){const b=blast(s,u,'lance');if(b?.n>=2||b&&E.foes(s,u).some(f=>f.hp>120)){E.power(s,u,'lance',b.c);u.action=0}}
      if(u.action&&T>=5&&u.charge>=5&&u.cls==='adept'&&!u.sustain&&knows(u,'still')){const b=blast(s,u,'still');if(b?.n>=2){E.power(s,u,'still',b.c);u.action=0}}
      if(u.action&&T>=4&&u.charge>=8&&u.cls==='adept'&&knows(u,'sunder')){const t=E.foes(s,u).filter(f=>f.hp+f.sp>=60&&dist(u,f)<=12&&E.sees(s,u,f)).sort((a,b)=>b.hp-a.hp)[0];if(t){E.power(s,u,'sunder',t);u.action=0}}
      const area=u.action&&u.level>=5&&u.charge>=3&&knows(u,u.cls==='adept'?'well':'plasma')?blast(s,u,u.cls==='adept'?'well':'plasma'):null;
      const emp=u.action&&u.cls==='fieldtech'&&u.level>=3&&u.charge>=2&&knows(u,'emp')?blast(s,u,'emp'):null;
      if(area?.n>=2||area?.n===1&&u.charge>u.chargeMax*.5&&E.foes(s,u).some(f=>f.hp+f.sp>=25)){E.power(s,u,u.cls==='adept'?'well':'plasma',area.c,spare);u.action=0}
      else if(emp&&(emp.n>=2||emp.n===1&&E.foes(s,u).some(f=>f.kind==='walker'))){E.power(s,u,'emp',emp.c);u.action=0}
      else if(u.action&&u.cls==='adept'&&u.level>=3&&u.charge>=2&&!u.sustain&&knows(u,'hold')){const t=E.foes(s,u).filter(f=>!f.machine&&f.hp>=20&&dist(u,f)<=10&&E.sees(s,u,f)).sort((a,b)=>b.hp-a.hp)[0];if(t){E.power(s,u,'hold',t);u.action=0}}
      if(u.action&&u.cls==='adept'&&!u.sustain&&u.charge>=1&&knows(u,'steady')&&E.foes(s,u).length>1&&s.round<3){const g=allies.filter(a=>!a.down&&dist(a,u)<=6).slice(0,3);if(g.length>1){E.power(s,u,'steady',g);u.action=0}}
    }
    if(u.cls==='keeper'&&u.pool>0&&u.bonus){const t=allies.filter(a=>dist(a,u)<=E.touchReach(u)&&(a.down||a.hp<a.hpMax*.5)).sort((a,b)=>b.down-a.down||a.hp/a.hpMax-b.hp/b.hpMax)[0];if(t)E.touch(s,u,t)}
    if(u.cls==='riftblade'&&(E.freeStep(u)||u.bonus&&u.charge>=E.stepCost(u))){const b=best(s,u);if(!b||!b.w.melee||u.path==='edge'&&u.charge>1){let g=null;for(const f of E.foes(s,u))for(let x=f.x-1;x<=f.x+1;x++)for(let y=f.y-1;y<=f.y+1;y++){const p={x,y};if(!E.canStep(s,u,p))continue;const v=(f.sp+f.hp)*.2+3*E.foes(s,u).filter(e=>dist(e,p)<=1).length;if(!g||v<g.v)g={v,p}}if(g)E.step(s,u,g.p)}}
    if(u.cls==='infiltrator'&&u.level>=2&&u.bonus&&E.canHide(s,u)){E.hide(s,u);u.bonus=0}
    wise(s,u);if(E.over(s)||u.down||u.dead)return;
  }
  if(u.wind&&u.bonus&&u.hp<u.hpMax*.5)E.second(s,u);
  if(E.over(s))return;
  if(u.role==='mend'){const t=allies.filter(a=>a!==u&&!a.ward&&dist(a,u)<=7&&(a.hp<a.hpMax*.7||a.sp<a.spMax*.5)).sort((a,b)=>a.hp/a.hpMax-b.hp/b.hpMax)[0];if(t)E.mend(s,u,t)}
  if(u.role==='spot'&&u.bonus){const t=E.foes(s,u).filter(f=>f.cond.marked!==u&&E.sees(s,u,f)).sort((a,b)=>a.hp-b.hp)[0];if(t&&!E.foes(s,u).some(f=>f.cond.marked===u))E.mark(s,u,t)}
  if(u.role==='burn'){let b=null;for(const p of E.reach(s,u,u.move-u.moved).values())for(const f of E.foes(s,u)){if(dist(p,f)>4||!E.sees(s,p,f))continue;const n=E.foes(s,u).filter(q=>dist(q,f)<=1).length;if(!b||n*10-p.d>b.v)b={v:n*10-p.d,n,p,f}}if(b&&b.n>1){if(!E.move(s,u,path(b.p))||E.over(s))return;if(E.sees(s,u,b.f)&&dist(u,b.f)<=4)E.spray(s,u,{x:b.f.x,y:b.f.y});if(E.over(s))return E.endTurn(s,u);u.move=u.moved}}
  // Something matters more than the shooting: get to the marked place first, then see who is in range.
  const g=s.goal;if(hero&&!u.ward&&g&&(g.type==='reach'||g.type==='touch'||g.type==='seize')){if(E.canWork(s,u)&&u.action){E.work(s,u);if(E.over(s)){return}}
    const want=g.type==='seize'?(E.inZone(s,u)?[]:g.zone):g.type==='reach'?s.round>=(g.from||1)-1?g.zone:[]:g.left.slice(0,2),mine=want.filter(p=>g.type!=='touch'||E.friends(s,u).filter(a=>a!==u&&!a.down&&!a.ward&&dist(a,p)<dist(u,p)).length<2);
    if(mine.length&&!E.canWork(s,u)){const F=field(s,mine);const go=()=>{let b=null;for(const p of E.reach(s,u,Math.max(0,u.move-u.moved)).values()){const v=F.get(p.y*100+p.x)??999;if(!b||v<b.v)b={v,p}}if(b&&b.p.d)E.move(s,u,path(b.p))};
      const near=()=>F.get(u.y*100+u.x)??999;if(near()>u.move&&u.action&&!E.foes(s,u).some(f=>dist(f,u)<=8&&u.hp<u.hpMax*.4)&&near()>u.move+2){u.action=0;u.move+=u.speed}go();if(E.over(s)||u.down||u.dead)return;if(E.canWork(s,u)&&u.action){E.work(s,u);if(E.over(s))return}u.move=u.moved}}
  // The charge on your belt: two of them together, or one you can't otherwise shift
  if(hero&&u.action&&u.belt){const z=lob(s,u);if(z){u.action=0;E.grenade(s,u,'frag',z,'belt');if(E.over(s)||u.down||u.dead)return}}
  // A barrel beside two foes, and no friends near it, is an opportunity.
  if(u.action&&s.barrels?.length){const z=s.barrels.filter(q=>E.canBurst(s,u,q)&&!E.friends(s,u).some(a=>dist(a,q)<=1)).map(q=>({q,n:E.foes(s,u).filter(f=>dist(f,q)<=1).length})).sort((x,y)=>y.n-x.n)[0];if(z&&z.n>=2){E.shootBarrel(s,u,z.q);u.action=0;if(E.over(s))return}}
  const b=best(s,u);
  if(hero&&b&&u.cls==='pathfinder'&&b.t.cond.marked!==u&&(u.bonus||u.freeMark))E.mark(s,u,b.t);
  if(b&&u.action){if(E.move(s,u,path(b.p))){if(b.p.d>u.move)u.bonus=0;if(!b.t.dead&&!b.t.down&&E.canHit(s,u,b.t,b.w))strike(s,u,b);
      for(let k=0;k<2&&u.overdrive&&!E.over(s);k++){u.overdrive--;const c=best(s,{...u,move:u.moved});const again=E.foes(s,u).filter(f=>E.canHit(s,u,f,b.w))[0];if(c&&again)strike(s,u,{t:again,w:b.w})}}
  }else if(!b){const f=E.foes(s,u).sort((a,c)=>dist(a,u)-dist(c,u))[0];
    if(f){let g=null;const way=trail(s,E.foes(s,u));for(const p of E.reach(s,u,u.move-u.moved).values()){const v=(way.get(p.y*100+p.x)??50+dist(p,f))*10-(E.cover(s,f,p));if(!g||v<g.v)g={v,p}}
      if(E.move(s,u,path(g.p))&&u.action&&u.weapons.some(w=>!w.melee)){u.overwatch=true;u.action=0;s.on&&s.on({t:'note',u,text:'Overwatch'})}}}
  if(hero&&u.cls==='marshal'&&u.bonus&&!u.down&&!E.over(s)){const low=E.friends(s,u).filter(a=>!a.down&&dist(a,u)<=6&&a.spMax-a.sp>=Math.min(a.spMax,4+u.level*.6)).length;let g=null;for(const t of E.foes(s,u)){const l=E.answer(s,u,t),v=l.reduce((x,o)=>x+o.v,0);if(l.length&&(!g||v>g.v))g={v,t}}if(u.rallies&&low>=2)E.rally(s,u);else if(g)E.order(s,u,g.t)}
  if(!u.down&&!u.dead){if(!hero&&!E.over(s))after(s,u);E.endTurn(s,u)}}
export function autoFight(s,maxRounds=40){let win=null;while(!win&&s.round<=maxRounds){for(const u of s.order){if(u.dead)continue;takeTurn(s,u);if(win=E.over(s))break}if(win)break;win=E.newRound(s)}return win||'draw'}
