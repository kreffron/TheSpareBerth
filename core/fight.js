// A fight with no screen. It runs the same rules the browser game does, and says everything that happens as plain messages.
// The other side (Unreal, a test, a terminal) draws it and sends back what the player chose. See PROTOCOL.md.
import * as E from '../rules/engine.js';import {takeTurn,foresee} from '../rules/ai.js';import {POWERS,GRENADES,maxTier} from '../rules/data.js';
import {STUNT,stunt as doStunt,left as unused,aimFor,canLand} from '../rules/arts.js';import {STIM,use as useStim,useful,stimName,bagNote} from '../rules/stims.js';
import {canAsk,askPct,ask} from '../rules/temper.js';import * as Stage from '../rules/stage.js';import * as Tricks from '../rules/tricks.js';
const dist=E.dist,isUnit=o=>o&&typeof o==='object'&&'hpMax'in o&&'side'in o;
export const weapon=w=>w&&({id:w.id,name:w.name,dice:w.dice,bonus:w.bonus,atk:w.atk,type:w.type,melee:!!w.melee,range:w.range||null,reach:w.reach||1,power:!!w.power,twoHanded:!!w.twoHanded});
export class Fight{
  constructor(send,ask){this.send=send;this.want=ask;this.ids=new Map()}
  // Every unit gets one name for the whole fight, however many share an id in the rules
  ref(u){let k=this.ids.get(u);if(!k){const base=String(u.id??u.kind??'u'),used=new Set(this.ids.values());k=base;for(let n=2;used.has(k);n++)k=base+'~'+n;this.ids.set(u,k)}return k}
  plain(o,d=0){if(o===undefined||typeof o==='function')return null;if(o===null||typeof o!=='object')return o;if(isUnit(o))return this.ref(o);if(d>4)return null;if(Array.isArray(o))return o.map(v=>this.plain(v,d+1));if(o instanceof Set)return[...o];if(o.dice&&o.name&&'atk'in o)return weapon(o);const r={};for(const k in o){const v=o[k];if(typeof v!=='function'&&v!==undefined)r[k]=this.plain(v,d+1)}return r}
  unit(u){const c={};for(const k in u.cond||{}){const v=u.cond[k];c[k]=isUnit(v)?this.ref(v):v&&typeof v==='object'?this.plain(v,3):v}
    return{id:this.ref(u),who:u.id??null,name:u.name,side:u.side,kind:u.kind||null,look:u.look||u.kind||u.cls||null,x:u.x,y:u.y,height:E.up(this.s,u.x,u.y),hp:u.hp,hpMax:u.hpMax,shield:u.sp,shieldMax:u.spMax,armor:u.ac,level:u.level??null,rank:u.rank??null,cls:u.cls||null,path:u.path||null,down:!!u.down,dead:!!u.dead,quit:u.quit||null,ward:!!u.ward,boss:!!u.boss,chief:!!u.chief,trick:u.trick||null,machine:!!u.machine,overwatch:!!u.overwatch,wide:!!u.wide,cond:c,init:u.init??0,
      move:u.move??u.speed??0,moved:u.moved??0,action:!!u.action,bonus:!!u.bonus,attacks:u.attacks||1,charge:u.charge??null,chargeMax:u.chargeMax??null,medkits:u.kits??0,belt:u.belt||0,guards:(u.linked||[]).map(id=>this.s.units.find(v=>v.id===id)).filter(Boolean).map(v=>this.ref(v)),guardText:u.linkSay||null,weapons:(u.weapons||[]).map(weapon)}}
  goal(){const s=this.s,g=s.goal;if(!g)return null;const n=g.type==='hold'||g.type==='clock'?Math.max(0,g.rounds-s.round+1):null;return{type:g.type||'rout',text:g.text||'',zone:g.zone||[],points:(g.left||[]).map(p=>({x:p.x,y:p.y,label:p.label||null})),roundsLeft:n,opensIn:g.from?Math.max(0,g.from-s.round):0,need:g.need??null,got:g.got??null,rung:!!g.rung,reinforcements:(g.waves||[]).filter(w=>!w.call).map(w=>w.at)}}
  state(){const s=this.s;return{round:s.round,order:s.order.filter(u=>!u.dead).map(u=>this.ref(u)),now:s.now?this.ref(s.now):null,units:s.units.map(u=>this.unit(u)),goal:this.goal(),broken:[...new Map((s.broken||[]).map(b=>[b.x+','+b.y,b])).values()],barrels:s.barrels.map(b=>({x:b.x,y:b.y,cold:!!b.cold})),levers:(s.levers||[]).filter(l=>l.left>0).map(l=>({x:l.x,y:l.y,label:l.label,left:l.left})),danger:(s.danger||[]).map(d=>({kind:d.kind||null,by:d.by?this.ref(d.by):null,tiles:(d.tiles||[]).map(t=>[t.x,t.y])})),mines:(s.mines||[]).map(m=>({x:m.x,y:m.y,side:m.side})),bag:{...s.bag}}}
  flush(){const l=this.events.splice(0);if(l.length)this.send({t:'events',list:l,state:this.state()})}
  // ---------- what somebody can do ----------
  chance(w,t){const s=this.s,m=this.me;return Math.round(E.hitChance(s,m,t,w)*100)}
  tilesIn(range,ok){const s=this.s,m=this.me,o=[];for(let y=m.y-range;y<=m.y+range;y++)for(let x=m.x-range;x<=m.x+range;x++)if(s.map[y]?.[x]&&ok({x,y}))o.push([x,y]);return o}
  onTargets(id){const s=this.s,me=this.me,p=POWERS[id],by=p.on,R=t=>dist(t,me)<=p.range,A=()=>E.friends(s,me).filter(a=>!a.ward&&R(a));
    if(by==='friend')return A().filter(a=>!a.down);if(by==='other')return A().filter(a=>!a.down&&a!==me&&!a.cond.held);if(by==='fallen')return A().filter(a=>a.down);
    if(by==='anybody')return s.units.filter(t=>t!==me&&!t.dead&&!t.down&&!t.ward&&t.kind!=='walker'&&t.kind!=='turret'&&R(t)&&E.sees(s,me,t));
    if(by==='machine')return E.foes(s,me).filter(t=>t.machine&&R(t)&&E.sees(s,me,t));if(id==='patch')return E.friends(s,me).filter(a=>R(a)&&(a.down||a.hp<a.hpMax));if(id==='recharge')return E.friends(s,me).filter(a=>!a.down&&R(a)&&a.sp<a.spMax);
    return E.foes(s,me).filter(t=>R(t)&&E.sees(s,me,t)&&!(p.livingOnly&&t.machine))}
  groupFor(id){const s=this.s,me=this.me,A=E.friends(s,me).filter(a=>!a.down&&!a.ward&&dist(a,me)<=6);if(id==='swarm')return E.friends(s,me).filter(a=>!a.ward&&dist(a,me)<=6&&(a.down||a.hp<a.hpMax)).sort((a,b)=>b.down-a.down||a.hp/a.hpMax-b.hp/b.hpMax).slice(0,4);return A.slice(0,3)}
  actions(){const s=this.s,me=this.me,out=[],quick=me.cls==='infiltrator'&&me.bonus,shoot=me.action||this.strikes>0,B=(id,name,o)=>out.push({id,name,on:true,cost:'action',aim:'none',...o}),sight=t=>E.foes(s,me).filter(f=>E.sees(s,me,f));
    const hit=(w,l)=>l.map(t=>({unit:this.ref(t),chance:this.chance(w,t),damage:Math.round((E.avg(w.dice)+w.bonus)*((t.linked&&E.minders(s,t).length)?.5:1)),because:this.plain(E.whyHit(s,me,t,w))}));
    for(const w of me.weapons)B('weapon:'+w.id,w.name,{kind:'weapon',aim:'unit',on:!!(w.power?me.action:shoot),strikes:w.power?1:this.strikes||me.attacks,weapon:weapon(w),targets:hit(w,E.foes(s,me).filter(t=>E.canHit(s,me,t,w)))});
    for(const id of me.powers||[]){const p=POWERS[id];if(!p||p.tier>maxTier(me.level))continue;const cost=me.level>=14&&p.tier===1?0:p.cost,slot=p.cast==='bonus'?'bonus':'action',on=!!me[slot]&&me.charge>=cost&&!(id==='drone'&&me.sustain==='drone'),base={kind:'power',cost:slot,charge:cost,on,tell:p.tell||'',long:p.long||''};
      if(id==='drone'||p.on==='self')B('power:'+id,p.name,base);else if(id==='steady'||id==='swarm'||p.on==='mates'){const g=p.on==='mates'?E.friends(s,me).filter(a=>!a.ward&&!a.down&&dist(a,me)<=p.range):this.groupFor(id);B('power:'+id,p.name,{...base,aim:'group',on:on&&g.length>0,group:g.map(u=>this.ref(u))})}
      else if(p.radius||p.on==='place'||id==='mines')B('power:'+id,p.name,{...base,aim:'tile',radius:p.radius||1,range:p.range,tiles:this.tilesIn(p.range,c=>E.sees(s,me,c))});else{const t=this.onTargets(id);B('power:'+id,p.name,{...base,aim:'unit',on:on&&t.length>0,targets:t.map(u=>({unit:this.ref(u)}))})}}
    for(const id of unused(me)){const q=STUNT[id],a=aimFor(s,me,id),on=!!me[q[2]]&&!!a&&!(Array.isArray(a)&&!a.length),b={kind:'technique',cost:q[2],on,tell:q[1]};if(q[3]==='self')B('stunt:'+id,q[0],b);else if(q[3]==='place'){const r=id==='blink'?8:1;B('stunt:'+id,q[0],{...b,aim:'tile',radius:0,range:r,tiles:this.tilesIn(r,c=>id==='blink'?canLand(s,me,c):E.open(E.at(s,c.x,c.y))&&!E.occupied(s,c.x,c.y))})}else B('stunt:'+id,q[0],{...b,aim:'unit',targets:(Array.isArray(a)?a:[]).map(u=>({unit:this.ref(u)}))})}
    const pick=(id,name,l,o)=>B(id,name,{aim:'unit',cost:'bonus',...o,on:(o.on??!!me.bonus)&&l.length>0,targets:l.map(u=>({unit:this.ref(u)}))});
    if(me.markDice)pick('mark','Mark',E.foes(s,me).filter(t=>dist(t,me)<=24&&E.sees(s,me,t)&&t.cond.marked!==me),{on:!!(me.bonus||me.freeMark),tell:`+${me.markDice}d6 a hit`});
    if(me.poolMax)pick('touch','Healing touch',E.friends(s,me).filter(a=>dist(a,me)<=E.touchReach(me)&&(a.down||a.hp<a.hpMax)),{on:!!me.bonus&&me.pool>0,tell:`${E.touchSize(me)} of ${me.pool} hit points`});
    if(me.command){pick('order','Order',E.foes(s,me).filter(t=>E.answer(s,me,t).length),{tell:'An ally attacks'});B('rally','Rally',{cost:'bonus',on:!!me.bonus&&me.rallies>0,tell:'Shields back, 6 tiles'})}
    if(me.rift)B('step','Rift step',{cost:'bonus',aim:'tile',radius:0,range:6,on:E.freeStep(me)||!!me.bonus&&me.charge>=E.stepCost(me),free:E.freeStep(me),tiles:this.tilesIn(6,c=>E.canStep(s,me,c))});
    if(me.weapons.some(g=>g.suppress||me.path==='gunner'&&g.twoHanded))B('suppress','Suppress',{aim:'tile',radius:me.supR||1,range:14,on:!!me.action,tiles:this.tilesIn(14,c=>E.sees(s,me,c))});
    if(me.weapons.some(g=>!g.melee&&!g.power))B('overwatch','Overwatch',{on:!!me.action,tell:'Waits, then fires'});
    B('dash','Dash',{on:!!(me.action||quick),cost:quick?'bonus':'action'});if(E.foes(s,me).some(f=>dist(f,me)<=1))B('disengage','Disengage',{on:!!(me.action||quick)&&!me.disengaged,cost:quick?'bonus':'action'});
    B('hide','Hide',{on:!!(me.action||quick)&&E.canHide(s,me)&&!me.cond.hidden,cost:quick?'bonus':'action'});if(me.path==='shock')B('rush','Rush',{cost:'bonus',on:!!me.bonus});
    if(me.path==='saboteur')B('plant','Plant mine',{cost:'bonus',aim:'tile',radius:0,range:1,on:!!me.bonus,tiles:this.tilesIn(1,c=>E.open(E.at(s,c.x,c.y))&&!E.occupied(s,c.x,c.y))});
    if(me.cls==='vanguard')B('surge','Adrenal Surge',{cost:'bonus',on:!!(me.surge&&me.bonus&&me.hp<me.hpMax)});if(me.odMax)B('overdrive',me.cls==='vanguard'?'Overdrive':'Once More',{cost:'free',on:!!(me.overdrive&&!me.action)});
    {const l=Stage.lever(s,me);if(l)B('lever',l.label,{on:!!me.action,tell:l.word,tiles:Stage.reachOf(s,l).map(t=>[t.x,t.y])})}{const w=E.canWork(s,me);if(w)B('work',w.label||'Work it',{on:!!me.action})}
    if(shoot)for(const b of s.barrels)if(E.canBurst(s,me,b))B(`barrel:${b.x},${b.y}`,b.cold?'Shoot the coolant tank':'Shoot the barrel',{cost:'attack',tiles:[[b.x,b.y]],radius:1});
    if(me.belt){const R=E.lobRange(me);B('belt','Blast charge',{kind:'belt',aim:'tile',radius:GRENADES.frag.radius,range:R,on:!!me.action,left:me.belt,tell:'On your belt: a fresh one every fight. Takes cover with it',tiles:this.tilesIn(R,c=>E.sees(s,me,c))})}
    for(const k of Object.keys(GRENADES))if(s.bag[k])B('throw:'+k,GRENADES[k].name,{kind:'bag',aim:'tile',radius:GRENADES[k].radius,range:GRENADES[k].range,on:!!me.action,left:s.bag[k],tell:GRENADES[k].note,tiles:this.tilesIn(GRENADES[k].range,c=>E.sees(s,me,c))});
    for(const k of Object.keys(STIM))if(s.bag[k]){const l=E.friends(s,me).filter(a=>!a.ward&&(a===me||k!=='shot'&&k!=='smoke'&&k!=='quick'&&dist(a,me)<=1)&&useful(k,a));pick('use:'+k,stimName(k),l,{kind:'bag',left:s.bag[k],tell:bagNote(k)})}
    if(canAsk(s,me))B('ask','“Give it up”',{on:!!me.action,chance:askPct(s,me)});if(me.windMax)B('second','Second Wind',{cost:'bonus',on:!!(me.wind&&me.bonus&&me.hp<me.hpMax)});
    pick('medkit','Medkit',E.friends(s,me).filter(a=>dist(a,me)<=E.kitReach(me)&&(a.down||a.hp<a.hpMax)),{on:!!me.bonus&&me.kits>0,left:me.kits||0});
    out.push({id:'end',name:'End turn',on:true,cost:'free',aim:'none'});return out}
  // Where they could go, and what it would mean to be there
  moves(){const s=this.s,me=this.me,F=E.foes(s,me);this.map=E.reach(s,me,Math.max(0,me.move-me.moved));return[...this.map.values()].filter(t=>t.d).map(t=>{const see=F.filter(f=>E.sees(s,f,t));return{x:t.x,y:t.y,d:t.d,seenBy:see.length,coveredFrom:see.filter(f=>E.cover(s,f,t)>0).length,threat:Math.round(F.reduce((q,f)=>q+E.threat(s,f,me,t),0)),red:!!Tricks.inDanger(s,t.x,t.y,me)}})}
  plans(){const o=[];for(const u of this.s.units)if(u.side==='enemy'&&!u.dead)try{const m=foresee(this.s,u);if(m)o.push(m.say?{unit:this.ref(u),say:m.say}:{unit:this.ref(u),target:this.ref(m.t),melee:m.melee,chance:m.p,damage:m.n})}catch{}return o}
  path(x,y){const p=[];let n=this.map.get(y*100+x);if(!n)return null;while(n.prev){p.unshift({x:n.x,y:n.y});n=n.prev}return p}
  // ---------- doing it ----------
  perform(c){const s=this.s,m=this.me,quick=m.cls==='infiltrator'&&m.bonus,pay=()=>{if(quick)m.bonus=0;else m.action=0},t=c.target?s.units.find(u=>this.ref(u)===c.target):null,tile=c.tile?{x:c.tile[0],y:c.tile[1]}:null;
    if(c.do==='move'){const p=this.path(c.to[0],c.to[1]);if(!p)throw new Error('Can’t get there');E.move(s,m,p);return}
    const a=this.offered.find(q=>q.id===c.do);if(!a||!a.on)throw new Error('Not on offer: '+c.do);if(a.aim==='unit'&&!a.targets.some(q=>q.unit===c.target))throw new Error('Not a target: '+c.target);if(a.aim==='tile'&&!a.tiles.some(q=>q[0]===tile?.x&&q[1]===tile?.y))throw new Error('Not a place for that');
    const[k,id]=a.id.split(/:(.*)/);switch(k){
      case'weapon':{const w=m.weapons.find(x=>x.id===id);let n=w.power?1:this.strikes||m.attacks;if(!this.strikes||w.power)m.action=0;while(n>0&&!t.dead){E.attack(s,m,t,w);n--}this.strikes=w.power?0:n;break}
      case'power':{const p=POWERS[id];m[p.cast==='bonus'?'bonus':'action']=0;E.power(s,m,id,a.aim==='group'?a.group.map(g=>s.units.find(u=>this.ref(u)===g)):a.aim==='none'?null:t||tile);break}
      case'stunt':doStunt(s,m,id,t||tile||undefined);break;
      case'barrel':{const b=s.barrels.find(q=>q.x+','+q.y===id);if(this.strikes)this.strikes--;else{m.action=0;this.strikes=m.attacks-1}E.shootBarrel(s,m,b);break}
      case'belt':m.action=0;E.grenade(s,m,'frag',tile,'belt');break;case'throw':m.action=0;E.grenade(s,m,id,tile);break;case'use':useStim(s,m,id,t);break;case'suppress':m.action=0;E.suppress(s,m,tile);break;case'overwatch':m.action=0;m.overwatch=true;break;
      case'dash':pay();m.move+=m.speed;break;case'rush':m.bonus=0;m.move+=m.speed;break;case'disengage':pay();m.disengaged=true;break;case'hide':pay();E.hide(s,m);break;case'mark':E.mark(s,m,t);break;case'touch':E.touch(s,m,t);break;case'order':E.order(s,m,t);break;case'rally':E.rally(s,m);break;
      case'step':E.step(s,m,tile);break;case'plant':m.bonus=0;E.plant(s,m,tile);break;case'work':E.work(s,m);break;case'lever':Stage.pull(s,m,Stage.lever(s,m));break;case'ask':ask(s,m);break;case'surge':E.adrenal(s,m);break;case'second':E.second(s,m);break;case'overdrive':m.overdrive--;m.action=1;break;case'medkit':E.medkit(s,m,t);break;
      default:throw new Error('Don’t know how to '+k)}}
  auto(u,begun){try{takeTurn(this.s,u,begun)}catch(e){this.send({t:"fault",at:"turn of "+this.ref(u),why:String(e&&e.stack||e)});E.endTurn(this.s,u)}}
  async turn(u,ready){const s=this.s;this.me=u;s.now=u;this.strikes=u.sl||0;
    for(;;){if(E.over(s)||u.down||u.dead)return'end';this.offered=this.actions();const c=await this.want({t:'turn',unit:this.ref(u),ready:ready.map(v=>this.ref(v)),strikes:this.strikes,moves:this.moves(),actions:this.offered,plans:this.plans(),state:this.state()});
      if(!c||c.do==='end')return'end';if(c.do==='auto')return'auto';if(c.do==='swap'){const v=ready.find(q=>this.ref(q)===c.unit);if(v&&!v.down&&!v.dead){u.sl=this.strikes;return v}continue}
      try{this.perform(c)}catch(e){this.send({t:'refused',why:e.message});continue}this.flush()}}
  async run(heroes,foes,place,goal,bag,{mines=[],how=null}={},seed=1){this.events=[];const s=this.s=E.newFight({map:place.map,barrels:place.barrels||[],units:[...heroes,...foes],seed,goal,bag:bag||{},mines:[...mines]});for(const u of s.units)this.ref(u);const set=Stage.set(s,place.id);s.on=e=>this.events.push(this.plain(e));
    this.send({t:'fight',place:place.hull||place.id,opening:how?.k?{kind:how.k,ok:!!how.ok}:null,intro:set?.intro||null,warning:set?.warn||null,state:this.state()});let win=E.over(s);
    while(!win&&s.round<200){const list=[...s.order];
      for(let i=0;i<list.length&&!win;i++){const u=list[i];if(u.dead)continue;s.now=u;
        if(u.side==='enemy'||u.ward){this.auto(u);this.flush()}
        else{const group=[u];while(list[i+1]&&(list[i+1].dead||list[i+1].side==='hero'&&!list[i+1].ward)){i++;if(!list[i].dead)group.push(list[i])}let ready=[];
          for(const g of group){s.now=g;g.sl=0;const ok=E.startTurn(s,g);if(ok)for(let k=g.level>=8?2:1;k--;)E.droneShot(s,g);this.flush();if(ok)ready.push(g);else E.endTurn(s,g);if(win=E.over(s))break}
          let next=null;while(!win&&ready.length){const v=next&&ready.includes(next)?next:ready.find(x=>!x.down&&!x.dead);next=null;if(!v){for(const g of ready)E.endTurn(s,g);break}const r=await this.turn(v,ready);if(r==='auto'){this.auto(v,true)}else if(r==='end')E.endTurn(s,v);else{next=r;continue}ready=ready.filter(x=>x!==v);this.flush();win=E.over(s)}}
        win=win||E.over(s)}
      if(win)break;win=E.newRound(s);this.events.unshift({t:'round',n:s.round});this.flush()}
    for(const u of s.units)delete u.sl;this.send({t:'fight-over',won:win==='hero',rounds:s.round,state:this.state()});return win==='hero'}}
