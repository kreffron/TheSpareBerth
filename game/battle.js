// A fight on screen: playback of rule events, the buttons, and whose turn it is.
import * as TR from '../rules/tricks.js';import * as V from './view.js';
import * as E from '../rules/engine.js';
import {takeTurn} from '../rules/ai.js';
import {POWERS,maxTier,GRENADES} from '../rules/data.js';
import * as Cards from './cards.js';import {STIM,stimName,bagNote,use as useStim} from '../rules/stims.js';import * as Panels from './panels.js';import * as Map_ from './map.js';
import {play,music} from './sound.js';
const $=id=>document.getElementById(id),{dist}=E,wait=V.wait;
const BEAM={kinetic:0xffe2a0,thermal:0xff5a36,shock:0x8fb6ff,force:0xc79bff};
const KNOWN={fieldtech:['patch','recharge','jam','emp','drone','plasma','swarm','lance'],adept:['steady','shove','hold','well','sunder','still']};
let strikes=0,swing=0;const costOf=p=>me.level>=14&&p.tier===1?0:p.cost,canShoot=()=>me.action||strikes>0;
const TELL={patch:'Heal an ally',recharge:'Refill a shield',jam:'Spoil its aim',emp:'Blast, 2 tiles',drone:'Shoots each turn',steady:'+1d4, three allies',shove:'Throw and knock down',hold:'Freeze one foe',plasma:'Blast, 3 tiles',swarm:'Heal four allies',lance:'Huge blast, 2 tiles',well:'Crush, 3 tiles',sunder:'Break one foe',still:'Freeze a group'};
let autos={},log=[];export const setAutos=o=>{autos=o||{};knobs()},history=()=>log;
let s,events=[],me=null,sel={mode:'move'},done=null,busy=false,moves=new Map(),LEVEL=1,mines_=new Map();
const say=t=>$('ticker').textContent=t,name=u=>u.side==='enemy'&&s.units.filter(v=>v.kind===u.kind).length<2?u.name.replace(/ \d+$/,''):u.name;

// ---------- playback: turn rule events into motion ----------
let blow=null; // the last thing that could throw somebody: where it came from and how hard
// One broken picture must never stop a fight: whatever goes wrong or takes too long is skipped, because the rules have already happened
const safely=e=>new Promise(r=>{let t=0;const i=setInterval(()=>{if(!document.hidden&&(t+=500)>=14000){clearInterval(i);console.warn('skipped '+e.t);r()}},500);(async()=>act(e))().catch(x=>console.error(x)).then(()=>{clearInterval(i);r()})});
async function playback(){while(events.length)await safely(events.shift());crew();blow=null;for(const u of s.units){const f=V.fig(u);f.hp=u.hp;f.sp=u.sp;f.bars();f.drone(E.hasDrone(u));if(!u.dead&&!u.down)f.lie(!!u.cond.prone)}labels();order()}
async function act(e){const f=e.u&&V.fig(e.u);
  switch(e.t){
    case'step':if(!f.walking){f.walking=true;if(!inView(f.root.position))V.look(f.root.position)}await f.step(e.x,e.y);if(events[0]?.t!=='step'||events[0].u!==e.u){f.walking=false;f.idle();const n=nearest(e.u);if(n)f.face(V.fig(n).root.position)}break;
    case'round':V.pop(V.cam.at.clone().setY(2.2),`${e.left} ${e.left===1?'round':'rounds'} left`,'crit');play('turn');await wait(500);break;
    case'opens':V.pop(V.cam.at.clone().setY(2.2),'The way is open!','heal');play('door');zones();await wait(700);break;
    case'arrive':{const n=new V.Figure(e.u);n.setCalm(false);n.tag.hidden=false;n.bars();n.idle();V.look(n.root.position);const t=nearest(e.u);if(t)n.face(V.fig(t).root.position);V.pop(n.chest(),e.u.side==='enemy'?'More of them!':'Help!');play('door');await wait(events[0]?.t==='arrive'?140:520);break}
    case'worked':f.face(V.pos(e.p.x,e.p.y));f.once('use',{cap:1.2});play('latch');V.pop(f.chest(),!e.done?'Once more!':e.left?`Done. ${e.left} to go`:'Done!','heal');zones();await wait(700);break;
    case'grenade':{const G=GRENADES[e.kind],c=V.pos(e.x,e.y).clone().setY(.15);say(`${name(e.u)} throws a ${G.name.toLowerCase()}`);f.face(c);if(!inView(c))V.look(c);f.once('throw',{cap:1});await wait(420);play('slash');await V.lob(f.chest(),c,{frag:0xff7a2a,cryo:0x7fd4ff,spike:0x8fb6ff,flash:0xffffff,fire:0xff5a1a,pull:0xb58aff,breach:0xffc04a}[e.kind]);if(e.kind==='flash'||e.kind==='pull'){V.spark(c,e.kind==='flash'?0xffffff:0xb58aff,G.radius*V.TS*1.2,e.kind==='flash'?.35:.8);play(e.kind==='flash'?'arc':'gift');play('blast');V.shake(.12);if(e.kind==='pull')V.Phys.blast(c,-7,6)}else if(e.kind==='spike'){V.spark(c,0x8fb6ff,G.radius*V.TS,.6);play('arc');play('blast');V.shake(.14);V.Phys.blast(c,5,5);blow={p:c.clone().setY(0),power:2.4}}else{V.explode(c.clone().setY(.6),e.kind==='breach'?2.9:2,{cold:e.kind==='cryo'});if(e.kind==='breach')V.shake(.3);blow={p:c.clone().setY(0),power:e.kind==='cryo'?2:e.kind==='breach'?6.4:5.2}}await wait(300);break}
    case'slide':await f.skid(e.x,e.y);if(!e.u.dead&&!e.u.down&&events[0]?.t!=='slide')f.idle();break;
    case'slam':V.pop(f.chest(),'Slammed!');blow={p:V.pos(e.x,e.y).clone(),power:1.5,back:1};await f.slam(e.x,e.y);break;
    case'shot':{const p=V.pos(e.x,e.y).clone().setY(.7);if(!inView(p)||!inView(f.root.position))V.look(f.root.position.clone().lerp(p,.5),Math.max(V.cam.to.dist,Math.min(24,dist(e.u,e)*1.35+8)));say(`${name(e.u)} shoots the barrel`);f.face(p);await wait(320);f.go(f.rig==='bot'?'Attack':'shoot',{once:true,fade:.05});play(e.w.type==='thermal'?'beam':e.w.type==='shock'?'arc':'pistol');await V.bolt(f.muzzle(),p,BEAM[e.w.type]);setTimeout(()=>f.idle(),350);break}
    case'burst':{const p=V.pos(e.x,e.y).clone();V.burst(e.x,e.y,e.cold);blow={p,power:e.cold?2:5.5};say(e.cold?'A coolant tank bursts':'The barrel goes up');await wait(events[0]?.t==='burst'?120:360);break}
    case'attack':{const a=V.fig(e.a),w=e.w;if(e.reaction)V.pop(a.chest(),w.melee?'Opening!':'Overwatch!');
      const mid=a.root.position.clone().lerp(f.root.position,.5);if(!inView(a.root.position)||!inView(f.root.position))V.look(mid,Math.max(V.cam.to.dist,Math.min(24,dist(e.a,e.u)*1.35+8)));
      say(`${name(e.a)} attacks ${name(e.u)} with ${w.name.toLowerCase()}`);
      if(a.own&&!w.power&&w.id!=='sentry')a.draw_(w.melee?'blade':'gun');a.face(f.root.position);await wait(230);const far=f.chest();if(!e.hit){const d=far.clone().sub(a.chest()).setY(0).normalize();far.addScaledVector(d,w.melee?0:2.2).add(new V.V3(Math.random()-.5,Math.random()*.7-.1,Math.random()-.5).multiplyScalar(1.3))}
      blow=e.crit||w.melee&&w.twoHanded||w.push||/12|2d6/.test(w.dice)?{p:a.root.position.clone(),power:e.crit?4.4:3}:{p:a.root.position.clone(),power:1.3};
      if(w.id==='sentry'){play('beam');await V.bolt(a.root.position.clone().setY(2),far,BEAM.thermal)}
      else if(w.melee){const heavy=e.a.kind==='enforcer'||w.twoHanded,d=a.once(a.rig==='bot'?(a.clips.Slam&&swing++%2?'Slam':'Attack'):e.a.kind==='stalker'?'claw':heavy?['chop','heavy','overhead'][swing++%3]:e.a.kind==='thug'||w.push&&!w.twoHanded?(swing++%2?'hook':'boot'):swing++%2?'slashB':'slash',{cap:1});await wait(330);play('slash');if(e.hit){V.spark(far,0xffffff,.45);V.shake(e.crit?.16:heavy?.09:.04)}d.catch(()=>{})}
      else if(w.power){a.go(a.rig==='bot'?'Attack':'cast',{once:true});await wait(260);play(w.id==='pulse'?'gift':'arc');await V.bolt(a.chest(),far,BEAM[w.type],.09)}
      else{const shots=/Autocannon|Twin|Machine/.test(w.name)?3:1;for(let i=0;i<shots;i++){a.go(a.rig==='bot'?(a.clips.Shoot?'Shoot':'Attack'):'shoot',{once:true,fade:.05,rate:shots>1?2.2:1.3});await wait(90);play(w.type==='thermal'?'beam':w.type==='shock'?'arc':shots>1?'smg':w.range[0]>20||/Autocannon|cannon/.test(w.name)?'heavy':'pistol');if(w.type==='kinetic'&&a.rig!=='bot')V.casing(a);if(/12|2d6/.test(w.dice))V.shake(.06);await V.bolt(a.muzzle(),far,BEAM[w.type],w.dice.endsWith('12')?.07:.045);if(!e.hit)V.chips(far,2)}}
      if(e.ward){V.spark(f.chest(),0xc79bff,1);play('gift');V.pop(f.chest(),'Ward!','shield')}else if(!e.hit){V.pop(f.chest(),'Miss');if(w.melee&&f.rig!=='bot'&&!e.u.down&&!f.lying&&!e.u.cond.held)f.once('dodge',{cap:.9}).catch(()=>{})}
      if(e.crit)V.pop(f.chest(),'Critical!','crit');if(e.evade)V.pop(f.chest(),'Evade, half damage');
      await wait(120);if(!e.a.down&&!e.a.dead)setTimeout(()=>{if(!f.walking&&a.cur!==a.acts.die)a.idle()},350);break}
    case'hurt':if(e.shield){V.spark(f.chest(),0x7fe3f8,1.05*f.size);play('shield');V.pop(f.chest(),'Shield −'+e.shield,'shield')}
      if(e.lost){V.pop(f.chest(),'−'+e.lost);play('metal');if(e.hp>0)f.once(f.rig==='bot'?'Hit':e.lost>e.u.hpMax*.3?'knock':swing++%2?'hitHead':'hit',{cap:.6})}
      f.hp=e.hp;f.sp=e.sp;f.bars();await wait(events[0]?.t==='hurt'?60:420);break;
    case'drop':say(`${name(e.u)} is ${e.dead?'out of the fight':'down!'}`);{const last=e.dead&&!E.foes(s,s.units.find(u=>u.side!==e.u.side)).length;if(last){V.look(f.root.position,Math.min(V.cam.to.dist,13));V.slow(.3,1100)}
      if(e.u.boss&&f.rig==='bot')play('pdown');if(f.rig==='bot')f.crash();else{if(e.dead&&blow&&blow.power>1.4){const from=blow.back?f.root.position.clone().lerp(blow.p,-1):blow.p;f.lying=false;f.go('die',{once:true,rate:1.5,fade:.08});f.fling(from,blow.power)}else{f.lying=false;f.go(e.dead&&Math.random()<.4?'fall':'die',{once:true,hold:true});f.lying=true}}if(e.dead)f.gone();await wait(last?1300:700);break}
    case'heal':V.pop(f.chest(),'+'+e.n,'heal');V.spark(f.chest(),0xa9e88a,.8);play('confirm');f.hp=e.hp;f.bars();if(e.up&&f.rig!=='bot'){f.lying=false;await f.once('getup',{cap:1.6})}else await wait(350);break;
    case'shield':if(e.sp>f.sp){V.spark(f.chest(),0x7fe3f8,.9);f.sp=e.sp;f.bars();await wait(140)}break;
    case'fails':V.pop(f.chest(),e.dead?'Lost':e.fails?`Fading ${e.fails}/3`:`Holding ${e.succ||0}/3`);if(e.dead){f.gone();say(name(e.u)+' is gone')}await wait(650);break;
    case'note':V.pop(f.chest(),e.text);if(e.text==='Wide open!'){f.daze=true;f.idle()}if(e.text==='Knocked flat')play('fall',.4);if(e.text==='Hidden'||e.text==='Marked')play('tech');if(e.text==='Now!'||e.text==='Rally!'){play('victory2');f.once('order',{cap:1.1})}await wait(300);break;
    case'stim':{const o=V.fig(e.target),k=STIM[e.id][3];if(o!==f)f.face(o.root.position);say(`${name(e.u)} uses ${stimName(e.id).replace(/^(A|The) /,m=>m.toLowerCase())}${o!==f?' on '+name(e.target):''}`);f.once(k==='heal'?'eat':k==='load'?'use':'collect',{cap:.9}).catch(()=>{});play(k==='heal'?'confirm':k==='load'?'latch':k==='shield'?'tech':'click');V.spark(o.chest(),{heal:0xa9e88a,shield:0x7fe3f8,cure:0xffffff,load:0xffc56e,now:0xff7a5a}[k]||0xffd98a,.7);await wait(500);break}
    case'blink':{V.spark(f.chest(),0x9a7bff,1.1,.4);play('gift');f.root.visible=false;await wait(160);V.pos(e.x,e.y,f.root.position);f.root.visible=true;V.spark(f.chest(),0xc7b4ff,1.3,.4);V.look(f.root.position);const n=nearest(e.u);if(n)f.face(V.fig(n).root.position);await wait(260);break}
    case'spray':{const p=V.pos(e.x,e.y).clone().setY(.5);say(`${name(e.u)} sprays fire`);f.face(p);if(!inView(p))V.look(p);f.go('shoot',{once:true,fade:.05});play('beam');for(let i=0;i<5;i++){V.bolt(f.muzzle(),p.clone().add(new V.V3(Math.random()*2-1,Math.random()*.6,Math.random()*2-1)),0xff7a2a,.16);await wait(70)}V.explode(p,1.5);blow={p:p.clone().setY(0),power:1.6};await wait(260);f.idle();break}
    case'plant':{f.go('cast',{once:true});play('latch');mines_.set(e.x+','+e.y,V.mine(e.x,e.y));await wait(500);f.idle();break}
    case'boom':{const p=V.pos(e.x,e.y).setY(.6);V.unmine(mines_.get(e.x+','+e.y));mines_.delete(e.x+','+e.y);V.explode(p,1.7);blow={p,power:4.6};await wait(350);break}
    case'windup':{const b=TR.BOSS[e.kind],c=e.tiles[e.tiles.length>>1],p=V.pos(c.x,c.y).clone();f.face(p);if(!inView(p)||!inView(f.root.position))V.look(f.root.position.clone().lerp(p,.5),Math.max(V.cam.to.dist,14));dangers();say(b?`${name(e.u)} winds up. Get off the red`:`${name(e.u)} throws a charge. Get off the red`);tipOnce('red');
      if(!b){f.once('throw',{cap:1});await wait(420);play('slash');await V.lob(f.chest(),p.setY(.15),0xff3a2a);play('latch')}else{f.once(f.rig==='bot'?(f.clips.Look?'Look':'Hit'):e.u.kind==='rogue'?'cast':'yell',{cap:1.6}).catch(()=>{});play(f.rig==='bot'?'mecha':'turn');play('charge',.4);V.pop(f.chest(),'Winding up!','crit');V.shake(.05)}await wait(900);break}
    case'land':{const c=e.c||e.tiles[e.tiles.length>>1],p=V.pos(c.x,c.y).clone(),b=TR.BOSS[e.kind],wide=e.tiles.length>12;dangers();if(!inView(p)||!inView(f.root.position))V.look(f.root.position.clone().lerp(p,.5),Math.max(V.cam.to.dist,14));f.face(p);
      if(!b){V.explode(p.setY(.5),1.7);blow={p:p.clone().setY(0),power:4.6};await wait(420);break}
      if(e.kind==='beam'){f.go(f.rig==='bot'?(f.clips.Shoot?'Shoot':'Attack'):e.u.kind==='rogue'?'cast':'shoot',{once:true,fade:.05});play('beam');const far=e.tiles.at(-1),z=V.pos(far.x,far.y).clone().setY(1);for(let i=0;i<3;i++){V.bolt(f.muzzle(),z,0xff5a3a,.22);await wait(110)}for(const t of e.tiles.filter((_,i)=>i%3===0))V.spark(V.pos(t.x,t.y).clone().setY(.4),0xff7a3a,.8);V.shake(.2);blow={p:f.root.position.clone(),power:3}}
      else if(b.go){f.go(f.rig==='bot'?'Run':'run',{rate:1.7});play('slash');blow={p:f.root.position.clone(),power:4.4};await wait(160)}
      else{f.go(f.rig==='bot'?(f.clips.Slam?'Slam':'Attack'):'leap',{once:true,fade:.08,rate:1.5});await wait(f.rig==='bot'?420:900);play('blast');play('stomp2',.8);V.shake(wide?.42:.3);V.Phys.blast(p.clone().setY(.1),7,wide?5:3.4);V.spark(p.setY(.3),0xffb07a,wide?4.4:2.8,.5);V.chips(p,wide?16:9);blow={p:p.clone().setY(0),power:5}}
      await wait(380);setTimeout(()=>{if(!f.walking&&!e.u.dead)f.idle()},500);break}
    case'roar':{V.look(f.root.position,Math.min(V.cam.to.dist,13));say(`${name(e.u)} isn’t finished`);f.once(f.rig==='bot'?(f.clips.Jump?'Jump':'Hit'):e.u.kind==='stalker'?'cry':'roar',{cap:2.2}).catch(()=>{});await wait(400);play(f.rig==='bot'?'morph':e.u.kind==='stalker'?'shriek2':'bellow',f.rig==='bot'?.6:.45);if(f.rig==='bot')play('bellow',.5);play('blast');V.shake(.26);V.Phys.blast(f.root.position.clone().setY(.2),5,6);V.spark(f.chest(),0xff8a5a,2.6,.6);await wait(1100);break}
    case'calm':dangers();break;
    case'suppress':{f.face(V.pos(e.target.x,e.target.y));await wait(200);for(let i=0;i<5;i++){f.go(f.rig==='bot'?'shoot':'lowfire',{once:true,fade:.05,rate:f.rig==='bot'?3:1.4});play('smg');await V.bolt(f.muzzle(),V.pos(e.target.x+Math.random()*2-1,e.target.y).setY(.6),BEAM.kinetic)}f.idle();break}
    case'power':{const p=POWERS[e.id];say(`${name(e.u)} uses ${p.name}`);const t=e.target,c=t&&!Array.isArray(t)?V.pos(t.x,t.y).setY(1):null;if(c){f.face(c);if(!inView(c))V.look(c)}
      if(f.rig!=='bot')f.once(e.id==='emp'||e.id==='plasma'?'throw':'cast',{cap:1});await wait(350);play(p.list==='gift'?'gift':'tech');
      if(p.radius){await V.bolt(f.chest(),c,p.list==='gift'?0xc79bff:0x8fb6ff,.1);if(p.type==='thermal'){V.explode(c.clone().setY(.6),p.radius*1.25);blow={p:c.clone().setY(0),power:5.5}}else{V.spark(c,p.type==='shock'?0x8fb6ff:0xc79bff,p.radius*V.TS,.7);play('blast');V.shake(.16);V.Phys.blast(c,p.list==='gift'?-7:6,p.radius*2);blow={p:c.clone().setY(0),power:p.list==='gift'?2:2.6}}}
      else if(Array.isArray(t))for(const u of t)V.spark(V.fig(u).chest(),0xc79bff,1);else if(c){V.spark(c.setY(1.3),p.list==='gift'?0xc79bff:0x7fe3f8,1);if(e.id==='shove'){V.shake(.1);V.Phys.blast(f.root.position.clone().setY(.2),6,5);blow={p:f.root.position.clone(),power:5}}}
      await wait(250);break}
  }}
const proj=new V.V3(),inView=p=>{proj.copy(p).project(V.camera);return Math.abs(proj.x)<.82&&proj.y>-.35&&proj.y<.7};
const nearest=u=>E.foes(s,u).sort((a,b)=>dist(a,u)-dist(b,u))[0];

// ---------- turn order and labels ----------
function order(){$('order').innerHTML='';for(const u of s.order){if(u.dead&&u.side==='enemy')continue;const d=document.createElement('div');d.className=(u.side==='enemy'?'foe ':'')+(u===s.now?'now ':'')+(u.down||u.dead?'out':'');d.style.backgroundImage=`url(${V.face(u)})`;d.title=name(u);d.onclick=()=>peekAt(u);$('order').append(d)}}
const STATE={pinned:'Pinned',jammed:'Jammed',prone:'Prone',held:'Held',burning:'Burning',hidden:'Hidden',steady:'Steady',marked:'Marked'};
function labels(){for(const u of s.units){const f=V.fig(u);if(u.dead)continue;let h=u.ward?'<small class="keep">Protect</small>':u.trick?`<small class="trick">${TR.TRICK[u.trick][0]}</small>`:'';
    if(me&&!busy){const w=aimWeapon();if(w&&u.side==='enemy'&&E.canHit(s,me,u,w))h=`<span class="odds${sel.target===u?' sel':''}">${pct(me,u,w)}%</span>`;else if(sel.target===u)h=`<span class="odds sel">${u.name.replace(/ \d+$/,'')}</span>`}
    const c=Object.keys(u.cond).filter(k=>STATE[k]).map(k=>STATE[k]);if(u.overwatch)c.push('Overwatch');if(u.wide)c.push('Wide open');if(u.down)c.push('Down');if(c.length)h=`<small>${c.join(', ')}</small>`+h;f.label(h);f.ring.material.opacity=u===s.now?1:.5;f.ring.scale.setScalar((u.kind==='walker'?1.8:1)*(u===s.now?1.15:1))}}
// What a hit would do to this target, after its shield
const harm=(w,t)=>{const[c,f]=w.dice.split('d').map(Number),n=canShoot()&&!w.power?(strikes||me.attacks):1,lo=c+w.bonus,hi=c*f+w.bonus,out=h=>{let sh=0;const k=w.type==='shock'?2:w.type==='kinetic'?.5:1;if(t.sp){const x=Math.floor(h*k);if(x<=t.sp)return[Math.max(1,x),0];h-=Math.ceil(t.sp/k);sh=t.sp}if(w.type==='shock')h=t.machine?h*2:Math.floor(h/2);return[sh,Math.max(0,h)]},a=out(lo),b=out(hi),r=(x,y)=>x===y?x:x+'–'+y;return(b[1]?`${r(a[1],b[1])} of its ${t.hp} HP`:`${r(a[0],b[0])} off its shield`)+(n>1?`, ${n} attacks`:'')};
const pct=(a,t,w)=>Math.round(E.hitChance(s,a,t,w)*100);
const aimWeapon=()=>sel.mode==='weapon'?me.weapons.find(w=>w.id===sel.id):sel.mode==='move'?bestGun():null;
const bestGun=()=>[...me.weapons].filter(canShoot).sort((a,b)=>score(b)-score(a))[0];
const score=w=>Math.max(-1,...E.foes(s,me).filter(t=>E.canHit(s,me,t,w)).map(t=>E.hitChance(s,me,t,w)*(E.avg(w.dice)+w.bonus)));

// ---------- looking things up ----------
const peekAt=async u=>{if(!u||Cards.isOpen())return;play('page');await Cards.examine(s,u,name(u))};
// A long press, or the other mouse button: who’s that?
export function peek(x,y){if(!s||$('top').hidden)return false;const h=V.pick(x,y,s.units.filter(u=>!u.dead));if(!h.unit)return false;peekAt(h.unit);return true}
async function openBag(){if(busy||!me)return;const k=await Cards.bag(s,me);if(!k||!me)return;if(GRENADES[k])choose({mode:'grenade',id:k});else{const t=Cards.targets(s,me,k);sel={mode:'stim',id:k,target:t.length===1||t[0]===me?t[0]:undefined};refresh()}}
const byItself=u=>u.id!=='you'&&u.name!=='Captain'&&!!autos[u.id];
const knobs=()=>{const a=$('auto');if(!a)return;const on=s?.units?.some(byItself);a.classList.toggle('on',!!on);a.setAttribute('aria-pressed',!!on)};
export function auto(){const l=(s?.units||[]).filter(u=>u.side==='hero'&&!u.ward&&u.id!=='you'&&u.name!=='Captain'),on=l.some(byItself);for(const u of l)autos[u.id]=!on;knobs();say(on?'You decide for everybody':'Your crew will fight for themselves');play('select');if(!on&&me&&!busy&&byItself(me))endTurnAuto()}
function endTurnAuto(){const v=me;if(!v)return;const r=done;me=null;done=null;V.show([]);V.mark([]);$('panel').hidden=true;r('auto')}
export const cardUp=()=>Cards.isOpen(),about=()=>sel.target&&peekAt(sel.target);
export const showLog=()=>{if(!Cards.isOpen()){play('page');Cards.history(log)}};
// …and what’s written down about it
function note(e){const n=u=>name(u),add=(k,t)=>{log.push([k,t]);if(log.length>400)log.splice(0,80)},side=u=>u.side==='hero'?'us':'them';switch(e.t){
  case'attack':add(side(e.a),`${n(e.a)}, ${e.w.name.toLowerCase()}, at ${n(e.u)}: rolled ${e.roll} ${e.total-e.roll<0?'−':'+'} ${Math.abs(e.total-e.roll)} = ${e.total}, needed ${e.ac}. ${e.ward?'Warded off':e.crit?'Critical hit':e.hit?'Hit':'Missed'}${e.evade?', and halved':''}.${e.reaction?' (A reaction.)':''}`);break;
  case'hurt':add('sub',`${n(e.u)} loses ${[e.shield?e.shield+' shield':'',e.lost?e.lost+' hit points':''].filter(Boolean).join(' and ')||'nothing'}.`);break;case'heal':add('sub',`${n(e.u)} gets back ${e.n} hit points.`);break;case'drop':add(e.u.side==='hero'?'bad':'good',`${n(e.u)} is ${e.dead?'out of it':'down'}.`);break;case'note':add('sub',`${n(e.u)}: ${e.text}`);break;
  case'power':add(side(e.u),`${n(e.u)} uses ${POWERS[e.id].name}.`);break;case'grenade':add(side(e.u),`${n(e.u)} throws a ${GRENADES[e.kind].name.toLowerCase()}.`);break;case'stim':add(side(e.u),`${n(e.u)} uses: ${stimName(e.id)}${e.target!==e.u?', on '+n(e.target):''}.`);break;case'windup':add('bad',`${n(e.u)} is winding up.`);break;case'boom':add('sub','Something on the floor goes off.');break;case'burst':add('sub',e.cold?'A coolant tank bursts.':'A barrel goes up.');break;case'arrive':add('bad',`${n(e.u)} turns up.`);break;case'fails':add('bad',e.dead?`${n(e.u)} is lost.`:`${n(e.u)} is fading, ${e.fails||0} of 3, and holding on, ${e.succ||0} of 3.`);break}}

// ---------- the player's turn ----------
let tipOnce=()=>{};export const setTip=f=>tipOnce=f;
let ready=[];
// Allies next to each other in the turn order can act in any order, back and forth
function swap(u){if(!me||busy||u===me)return;if(!ready.includes(u)||u.down||u.dead){play('deny');say(u.down||u.dead?`${u.name} is down`:`${u.name} isn’t up yet`);V.look(V.fig(u).root.position);return}me.sl=strikes;me=u;s.now=u;strikes=u.sl||0;sel={mode:'move'};play('turn');say(`${u.name}'s turn`);V.look(V.fig(u).root.position);refresh()}
function playerTurn(u){tipOnce('fight');if(ready.length>1)tipOnce('group');if(s.round>1)tipOnce('cover');if(s.round>1&&LEVEL>1)tipOnce('look');if(s.units.some(v=>v.side==='enemy'&&v.sp>0&&!v.dead)&&s.round>2)tipOnce('shield');me=u;s.now=u;strikes=u.sl||0;sel={mode:'move'};V.look(V.fig(u).root.position);play('turn');say(`${u.name}'s turn`);$('panel').hidden=false;refresh();return new Promise(r=>done=r)}
const left=()=>Math.max(0,me.move-me.moved);
function refresh(){if(!me)return;moves=E.reach(s,me,left());const w=me;
  $('who').innerHTML=`<h2>${me.id==='you'||me.name==='Captain'?'You, '+me.name:me.name} <small>${me.path||me.cls}</small></h2><span>HP <b>${me.hp}/${me.hpMax}</b></span><span>Shield <b>${me.sp}/${me.spMax}</b></span>${me.chargeMax?`<span>Charge <b>${me.charge}</b></span>`:''}<span>Move <b>${left()}</b></span><span class="${me.action?'':'used'}">Action</span><span class="${me.bonus?'':'used'}">Bonus</span>`;
  const B=[],add=(id,label,sub,on,fn,cls='')=>B.push({id,label,sub,on,fn,cls});
  for(const g of me.weapons)add('w:'+g.id,g.name,`${g.dice}${g.bonus?'+'+g.bonus:''} ${g.type}${me.attacks>1&&!g.power?' ×'+(me.action?me.attacks:strikes||me.attacks):''}`,g.power?me.action:canShoot(),()=>choose({mode:'weapon',id:g.id}));
  for(const id of KNOWN[me.cls]||[]){const p=POWERS[id];if(p.tier>maxTier(me.level))continue;const cost=costOf(p),slot=p.cast==='bonus'?'bonus':'action';add('p:'+id,p.name,`${cost?cost+' Charge':'Free'} · ${TELL[id]}`,me[slot]&&me.charge>=cost&&!(id==='drone'&&me.sustain==='drone'),()=>choose({mode:'power',id}),slot==='bonus'?'bonus':'')}
  if(me.markDice)add('mark','Mark',`+${me.markDice}d6 on each of your hits`,me.bonus||me.freeMark,()=>choose({mode:'mark'}),'bonus');
  if(me.poolMax)add('touch','Healing touch',`${E.touchSize(me)} HP now, ${me.pool} left`,me.bonus&&me.pool>0,()=>choose({mode:'touch'}),'bonus');
  if(me.command){add('order','Order',`An ally attacks, +${me.command}d6`,me.bonus,()=>choose({mode:'order'}),'bonus');add('rally','Rally',`Shields back, 6 tiles`,me.bonus&&me.rallies>0,()=>choose({mode:'rally'}),'bonus')}
  if(me.rift)add('step','Rift step',`${E.stepCost(me)?'1 Charge':'Free'} · 6 tiles`,me.bonus&&me.charge>=E.stepCost(me),()=>choose({mode:'step'}),'bonus');
  if(me.weapons.some(g=>g.suppress||me.path==='gunner'&&g.twoHanded))add('suppress','Suppress',me.supR>1?'Pin foes, 5×5':'Pin foes, 3×3',me.action,()=>choose({mode:'suppress'}));
  if(me.weapons.some(g=>!g.melee&&!g.power))add('over','Overwatch','Shoot the first mover',me.action,()=>choose({mode:'over'}));
  const quick=me.cls==='infiltrator'&&me.bonus;
  add('dash','Dash',`+${me.speed} movement`,me.action||quick,()=>choose({mode:'dash'}),quick?'bonus':'');
  if(E.foes(s,me).some(f=>dist(f,me)<=1))add('dis','Disengage','Leave melee safely',(me.action||quick)&&!me.disengaged,()=>choose({mode:'dis'}),quick?'bonus':'');
  add('hide','Hide',E.canHide(s,me)?'Stealth '+(me.skill.stealth>=0?'+':'')+me.skill.stealth:'Needs cover from all',(me.action||quick)&&E.canHide(s,me)&&!me.cond.hidden,()=>choose({mode:'hide'}),quick?'bonus':'');
  if(me.path==='shock')add('rush','Rush',`+${me.speed} movement, toward a foe`,me.bonus,()=>choose({mode:'rush'}),'bonus');
  if(me.path==='saboteur')add('plant','Plant mine',(me.mineDice||3)+'d6, next to you',me.bonus,()=>choose({mode:'plant'}),'bonus');
  if(me.cls==='vanguard'){add('surge','Adrenal Surge','Heal '+(1+Math.floor(me.level/7))+'d10+'+me.level,me.surge&&me.bonus&&me.hp<me.hpMax,()=>choose({mode:'surge'}),'bonus');}if(me.odMax)add('drive',me.cls==='vanguard'?'Overdrive':'Once More','One extra action',me.overdrive&&!me.action,()=>choose({mode:'drive'}));
  {const w=E.canWork(s,me);if(w)add('work',w.label||'Work it','Uses your action',me.action,()=>choose({mode:'work'}),'aim')}
  {const kinds=[...Object.keys(GRENADES),...Object.keys(STIM)].filter(k=>s.bag[k]),n=kinds.reduce((t,k)=>t+s.bag[k],0);if(n)add('bag',sel.mode==='grenade'?GRENADES[sel.id].name:sel.mode==='stim'?stimName(sel.id):'The bag',sel.mode==='grenade'||sel.mode==='stim'?'Tap to choose another':`${n} ${n===1?'thing':'things'} to throw or use`,me.action||me.bonus,openBag,me.action?'':'bonus')}
  if(me.windMax)add('second','Second Wind',`Heal ${Math.ceil(me.hpMax/3)}`,me.wind&&me.bonus&&me.hp<me.hpMax,()=>choose({mode:'second'}),'bonus');
  add('kit','Medkit',`${E.kitDice(me.level)}d4+${E.kitDice(me.level)+Math.max(0,me.skill.medicine||0)}, you or next to you`,me.kits&&me.bonus,()=>choose({mode:'kit'}),'bonus');
  add('end','End turn','',true,endTurn,'end');
  const keep=$('acts').scrollLeft;$('acts').innerHTML='';B.forEach((b,i)=>{const e=document.createElement('button');e.className=b.cls+(isOn(b.id)?' on':'');e.disabled=!b.on;e.textContent=b.label;if(b.sub){const m=document.createElement('small');m.textContent=b.sub;e.append(m)}e.onclick=()=>{play('click');b.fn()};e.dataset.id=b.id;$('acts').append(e)});$('acts').scrollLeft=keep;
  paint();labels();order();crew()}
const crew=()=>Panels.draw(s.units.filter(u=>u.side==='hero'&&!u.ward),{now:me||s.now,ready,on:u=>me?swap(u):V.look(V.fig(u).root.position)});
const goalText=()=>{const g=s.goal,n=g?.type==='hold'||g?.type==='clock'?Math.max(0,g.rounds-s.round+1):0;return g?g.text+(g.type==='hold'?` ${n} ${n===1?'round':'rounds'} to go.`:g.type==='clock'?` ${n} ${n===1?'round':'rounds'} left.`:g.type==='reach'&&s.round<(g.from||1)?` The way opens in ${g.from-s.round} ${g.from-s.round===1?'round':'rounds'}.`:g.type==='touch'?` ${g.left.length} to go.`:''):''};
const dangers=()=>V.danger((s.danger||[]).flatMap(d=>d.tiles));
const zones=()=>{const g=s.goal;V.zone(g?.type==='reach'?g.zone:[]);V.beacons(g?.type==='touch'?g.left.slice(0,1).map(p=>({x:p.x,y:p.y,kind:'zone',h:2.1})):g?.type==='reach'?[{...g.zone[g.zone.length>>1],kind:'zone',h:2.4}]:g?.who&&!g.who.down?[]:[]);$('fgoal').hidden=!g;$('fgoal').textContent=goalText()};
const isOn=id=>id==='bag'&&(sel.mode==='grenade'||sel.mode==='stim')||id==='w:'+sel.id&&sel.mode==='weapon'||id==='p:'+sel.id&&sel.mode==='power'||{suppress:'suppress',over:'over',dash:'dash',dis:'dis',hide:'hide',surge:'surge',drive:'drive',kit:'kit',rush:'rush',plant:'plant',mark:'mark',touch:'touch',order:'order',rally:'rally',step:'step',work:'work',second:'second'}[sel.mode]===id;
function choose(n){if(busy)return;const same=isOn(n.mode==='weapon'?'w:'+n.id:n.mode==='grenade'?'g:'+n.id:n.mode==='power'?'p:'+n.id:n.mode);sel=same?{mode:'move'}:n;
  if(!same){if(n.mode==='power'&&n.id==='steady'){sel.group=E.friends(s,me).filter(a=>!a.down&&dist(a,me)<=6).sort((a,b)=>dist(a,me)-dist(b,me)).slice(0,3)}if(n.mode==='power'&&n.id==='swarm')sel.group=E.friends(s,me).filter(a=>dist(a,me)<=6&&(a.down||a.hp<a.hpMax)).sort((a,b)=>b.down-a.down||a.hp/a.hpMax-b.hp/b.hpMax).slice(0,4);
    if(n.mode==='power'&&n.id==='drone')sel.ready=true;if((n.mode==='kit'||n.mode==='touch')&&me.hp<me.hpMax)sel.target=me;if(['over','dash','dis','hide','surge','drive','rush','rally','work','second'].includes(n.mode))sel.ready=true;
    const t=targets();if(t.length===1&&!sel.target)sel.target=t[0]}
  refresh()}
// Who can the chosen button be used on?
function targets(){if(sel.mode==='weapon'){const w=me.weapons.find(x=>x.id===sel.id);return E.foes(s,me).filter(t=>E.canHit(s,me,t,w))}
  if(sel.mode==='mark')return E.foes(s,me).filter(t=>dist(t,me)<=24&&E.sees(s,me,t)&&t.cond.marked!==me);
  if(sel.mode==='order')return E.foes(s,me).filter(t=>E.answer(s,me,t).length);
  if(sel.mode==='stim')return Cards.targets(s,me,sel.id);
  if(sel.mode==='touch')return E.friends(s,me).filter(a=>dist(a,me)<=2&&(a.down||a.hp<a.hpMax));
  if(sel.mode==='kit')return E.friends(s,me).filter(a=>dist(a,me)<=1&&(a.down||a.hp<a.hpMax));
  if(sel.mode==='power'){const p=POWERS[sel.id];if(sel.id==='patch')return E.friends(s,me).filter(a=>dist(a,me)<=p.range&&(a.down||a.hp<a.hpMax));if(sel.id==='recharge')return E.friends(s,me).filter(a=>!a.down&&dist(a,me)<=p.range&&a.sp<a.spMax);if(p.radius||id0(sel.id))return[];return E.foes(s,me).filter(t=>dist(t,me)<=p.range&&E.sees(s,me,t)&&!(p.livingOnly&&t.machine))}
  return[]}
const barrels=()=>canShoot()?s.barrels.filter(b=>E.canBurst(s,me,b)):[],caught=b=>s.units.filter(u=>!u.dead&&dist(u,b)<=1);
const near=p=>E.foes(s,me).filter(f=>dist(f,p)<=1).length,NAMES={get stim(){return stimName(sel.id)},kit:'Medkit',mark:'Mark',touch:'Healing touch',order:'Order an attack'};
const id0=i=>i==='steady'||i==='drone'||i==='swarm',area=()=>sel.mode==='grenade'?{r:GRENADES[sel.id].radius,range:GRENADES[sel.id].range}:sel.mode==='step'?{r:0,range:6}:sel.mode==='plant'?{r:0,range:1}:sel.mode==='suppress'?{r:me?.supR||1,range:14}:sel.mode==='power'&&POWERS[sel.id].radius?{r:POWERS[sel.id].radius,range:POWERS[sel.id].range}:null;
function tilesNear(c,r){const o=[];for(let y=c.y-r;y<=c.y+r;y++)for(let x=c.x-r;x<=c.x+r;x++)if(s.map[y]?.[x])o.push({x,y});return o}
function paint(){const a=area();V.show([]);V.mark([]);let txt='',go='';
  if(sel.mode==='barrel'){const h=caught(sel.tile),f=h.filter(u=>u.side==='enemy').length,o=h.length-f;V.show([]);V.mark(tilesNear(sel.tile,1),sel.tile.cold?0x7fd4ff:0xff7a2a,.45);txt=`<b>Shoot the ${sel.tile.cold?'coolant tank':'barrel'}.</b> ${sel.tile.cold?'Half damage, and it freezes them in place':E.barrelDice(me.level)+' to everyone beside it'}. Catches ${f} ${f===1?'enemy':'enemies'}${o?` <b>and ${o} of your own</b>`:''}`;$('aimtext').innerHTML=txt;$('go').hidden=false;$('go').textContent='Fire';$('cancel').hidden=false;return}
  if(sel.mode==='move'){V.show([...moves.values()].filter(t=>t.d));
    if(sel.tile){const p=[];let n=moves.get(sel.tile.y*100+sel.tile.x);while(n.prev){p.push(n);n=n.prev}V.mark(p);const f=E.foes(s,me).filter(e=>E.sees(s,e,sel.tile)),c=f.filter(e=>E.cover(s,e,sel.tile)>0).length;txt=!f.length?'<b>Out of sight</b> of every enemy':`<b>Cover from ${c} of ${f.length}</b> ${f.length>1?'enemies':'enemy'} in sight`;const risk=!me.disengaged&&E.foes(s,me).some(e=>e.react&&e.weapons.some(w=>w.melee)&&dist(e,me)<=1&&p.some(q=>dist(e,q)>1));if(risk)txt+='. Leaving melee lets them strike';if(TR.inDanger(s,sel.tile.x,sel.tile.y,me))txt+='. <b>That’s in the red</b>';go='Move'}
    else{const hot=barrels().filter(b=>caught(b).some(u=>u.side==='enemy'));if(hot.length){V.mark(hot,0xff7a2a,.55);tipOnce('barrel')}txt=TR.inDanger(s,me.x,me.y,me)&&left()?`<b>Standing in the red.</b> Move before it lands`:strikes?`<b>${strikes} more ${strikes>1?'attacks':'attack'}</b> with this action`:left()?me.action?'Tap a lit tile to move, or an enemy to attack':'Tap a lit tile to move, or end your turn':me.action?'Choose an attack or a power':'End your turn when ready'}}
  else if(sel.target&&!a){const t=sel.target,w=sel.mode==='weapon'&&me.weapons.find(x=>x.id===sel.id);if(w){const m=E.attackMods(s,me,t,w),b=[];if(m.cov)b.push(m.cov>2?'high cover':'low cover');else if(!w.melee)b.push('no cover');if(m.high)b.push('high ground');if(t.wide)b.push('wide open');else if(m.adv>0)b.push('advantage');if(m.adv<0)b.push('disadvantage');if(w.type==='shock')b.push(t.machine?'double damage':t.sp?'strong on shields':'weak on armor');txt=`<b>${pct(me,t,w)}% to hit ${name(t)}</b>, ${b.join(', ')||'melee'}. ${harm(w,t)}${t.trick?` <i>${TR.TRICK[t.trick][1]}</i>`:''}`;go='Attack'}else{txt=`<b>${NAMES[sel.mode]||POWERS[sel.id].name}</b> on ${t===me?'yourself':name(t)}`;if(sel.mode==='stim')txt+='. '+bagNote(sel.id);if(sel.mode==='order')txt+=': '+E.answer(s,me,t).map(o=>`${o.a.name} ${Math.round(E.hitChance(s,o.a,t,o.w)*100)}%`).join(', ');const p=POWERS[sel.id];if(p?.save)txt+=`: ${Math.round(Math.max(0,Math.min(1,(me.powDC-1-(t.saves[p.save]||0))/20))*100)}% to land`;go='Use'}V.mark([t],t.side==='enemy'?0xff3040:0x7fe3f8,.5)}
  else if(a){if(sel.tile){V.mark(tilesNear(sel.tile,a.r),sel.mode==='suppress'?0xffb300:0x8fb6ff,.4);const h=s.units.filter(u=>!u.dead&&dist(u,sel.tile)<=a.r),f=h.filter(u=>u.side==='enemy').length,o=sel.mode==='suppress'?0:h.length-f;txt=sel.mode==='step'?`<b>Step here.</b> ${near(sel.tile)?near(sel.tile)+(near(sel.tile)>1?' foes':' foe')+' in reach':'Nobody in reach'}`:sel.mode==='plant'?'<b>Mine here.</b> The first foe to step on it sets it off':`<b>Catches ${f} ${f===1?'enemy':'enemies'}</b>${o?` <b>and ${o} of your own</b>`:''}`;go='Use'}else txt=sel.mode==='step'?'Tap a free tile you can see, up to 6 away':sel.mode==='plant'?'Tap a free tile next to you':'Tap where it should land'}
  else if(sel.group){V.mark(sel.group,0xc79bff);txt=sel.group.length?`<b>${POWERS[sel.id].name}</b> ${sel.group.map(u=>u===me?'yourself':u.name).join(', ')}`:'Nobody nearby needs it';go=sel.group.length?'Use':''}
  else if(sel.ready){txt={over:'Fire at the first enemy that moves in sight. <b>Uses your action</b>',dash:'Move again this turn',dis:'Walk away without being struck',hide:'Roll Stealth. Until you move or strike, you’re harder to hit, and your next attack has advantage',surge:'Heal yourself',drive:'Take a second action this turn',rush:'Extra movement to close with a foe',rally:'Shields return to every ally within 6 tiles',work:'Do what you came here for. <b>Uses your action</b>'}[sel.mode]||'Launch a drone that shoots each turn, starting next turn';go='Confirm'}
  else{const n=targets().length;txt=n?'Tap a highlighted target':'Nothing in range or in sight';V.mark(targets(),0xffb300,.35)}
  $('about').hidden=!(sel.target&&sel.target!==me);$('aimtext').innerHTML=txt;$('go').hidden=!go;$('go').textContent=go;$('cancel').hidden=sel.mode==='move'&&!sel.tile}
const targetsLeft=()=>E.foes(s,me).some(t=>t.cond.marked!==me&&E.sees(s,me,t));
async function spend(fn){busy=true;$('panel').classList.add('busy');const keep=sel;sel={mode:'move'};V.show([]);V.mark([]);try{fn(keep)}catch(x){console.error(x)}await playback();busy=false;
  if(E.over(s)||me.down||me.dead)return endTurn();if(!canShoot()&&!me.bonus&&!left()&&!me.overdrive&&!(me.freeMark&&targetsLeft()))return endTurn();refresh()}
function confirm(){if(busy||!me||$('go').hidden)return;play('confirm');const m=me,quick=m.cls==='infiltrator'&&m.bonus,pay=()=>{if(quick)m.bonus=0;else m.action=0};
  spend(k=>{switch(k.mode){
    case'move':{const p=[];let n=moves.get(k.tile.y*100+k.tile.x);while(n.prev){p.unshift({x:n.x,y:n.y});n=n.prev}E.move(s,m,p);break}
    case'weapon':{const w=m.weapons.find(x=>x.id===k.id);let n=w.power?1:strikes||m.attacks;if(!strikes||w.power)m.action=0;while(n>0&&!k.target.dead){E.attack(s,m,k.target,w);n--}strikes=w.power?0:n;break}
    case'power':{const p=POWERS[k.id];m[p.cast==='bonus'?'bonus':'action']=0;if(k.id==='drone')m.droneReady=false;E.power(s,m,k.id,k.group?k.group:k.id==='drone'?null:k.target||k.tile);break}
    case'barrel':if(strikes)strikes--;else{m.action=0;strikes=m.attacks-1}E.shootBarrel(s,m,k.tile);break;case'suppress':m.action=0;E.suppress(s,m,k.tile);break;
    case'over':m.action=0;m.overwatch=true;events.push({t:'note',u:m,text:'Overwatch'});break;
    case'dash':pay();m.move+=m.speed;break;case'rush':m.bonus=0;m.move+=m.speed;break;case'mark':E.mark(s,m,k.target);break;case'touch':E.touch(s,m,k.target);break;case'order':E.order(s,m,k.target);break;case'rally':E.rally(s,m);break;case'step':E.step(s,m,k.tile);break;case'plant':m.bonus=0;E.plant(s,m,k.tile);break;case'dis':pay();m.disengaged=true;break;case'hide':pay();E.hide(s,m);break;
    case'grenade':m.action=0;E.grenade(s,m,k.id,k.tile);break;case'stim':useStim(s,m,k.id,k.target);break;case'work':E.work(s,m);break;case'surge':E.adrenal(s,m);break;case'second':E.second(s,m);break;case'drive':m.overdrive--;m.action=1;break;case'kit':E.medkit(s,m,k.target);break}})}
function endTurn(){if(!me||busy)return;const r=done,m=me;me=null;done=null;V.show([]);V.mark([]);$('panel').hidden=true;r(m)}
function tap(x,y){if(!me||busy)return;const h=V.pick(x,y,s.units.filter(u=>!u.dead)),a=area(),t=targets();
  if(!a&&!h.unit&&h.tile&&!['kit','touch','mark','order','stim'].includes(sel.mode)&&sel.mode!=='power'){const b=barrels().find(b=>b.x===h.tile.x&&b.y===h.tile.y);if(b){if(sel.mode==='barrel'&&sel.tile===b)return confirm();sel={mode:'barrel',tile:b};play('select');return refresh()}if(sel.mode==='barrel'){sel={mode:'move'};return refresh()}}
  if(sel.mode==='barrel'&&h.unit)sel={mode:'move'};
  if(a){const c=h.unit&&h.unit!==me?{x:h.unit.x,y:h.unit.y}:h.tile;if(!c)return;if(sel.tile&&sel.tile.x===c.x&&sel.tile.y===c.y)return confirm();if(dist(c,me)<=a.range&&E.sees(s,me,c)&&(sel.mode==='step'?E.canStep(s,me,c):sel.mode!=='plant'||E.open(E.at(s,c.x,c.y))&&!E.occupied(s,c.x,c.y))){sel.tile=c;play('select')}else{play('deny');say('Out of range or out of sight')}return refresh()}
  if(sel.mode==='move'){
    if(h.unit?.side==='enemy'){const w=canShoot()&&[...me.weapons].filter(w=>(me.action||!w.power)&&E.canHit(s,me,h.unit,w)).sort((p,q)=>val(q,h.unit)-val(p,h.unit))[0];if(w){sel={mode:'weapon',id:w.id,target:h.unit};play('select');return refresh()}play('deny');say(canShoot()?'No shot from here':'You have already acted');return}
    const n=h.tile&&moves.get(h.tile.y*100+h.tile.x);if(n&&n.d){if(sel.tile&&sel.tile.x===n.x&&sel.tile.y===n.y)return confirm();sel.tile={x:n.x,y:n.y};play('select');return paint()}
    if(sel.tile){sel.tile=null;paint()}return}
  if(h.unit&&t.includes(h.unit)){if(sel.target===h.unit)return confirm();sel.target=h.unit;play('select');return refresh()}
  if(h.unit){play('deny');say('That target is not available')}}
const val=(w,t)=>E.hitChance(s,me,t,w)*(E.avg(w.dice)+w.bonus)*(w.type==='shock'?(t.sp||t.machine?1.8:.5):w.type==='kinetic'&&t.sp?.7:1);


// ---------- the fight ----------
// The furniture counts. A table or a tree trunk in the middle of a tile is low cover, and nobody starts a fight inside one.
function arena(place,units,goal){const w=V.Bump.walk;if(!w||w.length!==place.map.length)return place.map;const keep=new Set();for(const p of[...(goal?.points||[]),...(goal?.zone||[]),...(place.barrels||[])])keep.add(p.x+','+p.y);
  const shut=(x,y)=>E.open(place.map[y]?.[x]||'#')&&w[y][x]==='#'&&!keep.has(x+','+y),used=new Set(units.map(u=>u.x+','+u.y)),late=(goal?.waves||[]).flatMap(q=>q.units);
  const here=new Set();for(const u of[...units,...late]){const k=u.x+','+u.y,twice=here.has(k)&&units.includes(u);if(!shut(u.x,u.y)&&!twice){if(units.includes(u))here.add(k);continue}let b=null;for(let d=1;d<4&&!b;d++)for(let y=u.y-d;y<=u.y+d&&!b;y++)for(let x=u.x-d;x<=u.x+d;x++)if(E.open(place.map[y]?.[x]||'#')&&!shut(x,y)&&!used.has(x+','+y)&&E.sees({map:place.map},u,{x,y})){b=[x,y];break}if(b){if(!twice)used.delete(k);[u.x,u.y]=b;used.add(b+'');here.add(b+'');const f=V.fig(u);if(f)f.root.position.copy(V.pos(u.x,u.y))}else keep.add(u.x+','+u.y)}
  return place.map.map((r,y)=>Array.from(r,(c,x)=>shut(x,y)?'o':c).join(''))}
// Units already stand on their tiles. Resolves to true if the party wins.
export async function battle(heroes,foes,place,level,{seed=Date.now(),goal=null,bag=null,mines=[],how=null,crew:own=null}={}){LEVEL=level;await V.prep([...heroes,...foes,...(foes.some(f=>f.boss?.half==='help')?['flybot','turret','cannon'].map(look=>({look})):[]),...(goal?.who?[goal.who]:[]),...(goal?.waves||[]).flatMap(w=>w.units)]);events=[];me=null;s=E.newFight({map:arena(place,[...heroes,...foes,...(goal?.who?[goal.who]:[])],goal),barrels:place.barrels||[],units:[...heroes,...foes],seed,goal,bag:bag||{},mines});if(own)autos=own;log=[['round','Round 1']];s.on=e=>{events.push(e);note(e)};for(const m of mines)mines_.set(m.x+','+m.y,m.id?V.wire(m.x,m.y,m.across,m.side):V.mine(m.x,m.y));knobs();window.fight=s;
  for(const u of s.units){const f=V.fig(u)||new V.Figure(u);f.setCalm(false);f.hp=u.hp;f.sp=u.sp;f.bars();f.tag.hidden=false;f.idle();const n=E.foes(s,u).sort((a,b)=>dist(a,u)-dist(b,u))[0];if(n)f.face(V.pos(n.x,n.y))}
  $('crew').style.top='';V.high();$('cam').classList.remove('hush');$('top').hidden=false;V.tagsOn(true);music(V.place.id==='lungs'?'final':foes.some(f=>f.boss)?(level>=16?'boss2':foes.some(f=>f.boss&&f.machine)?'boss':'boss3'):goal||foes.length>6||foes.some(f=>/enforcer|walker|rogue/.test(f.kind))?'battle':'ana2');order();labels();zones();crew();let win=E.over(s);if(how?.k){say(how.ok?{jump:'They never saw you coming',ground:'You chose where this was going to happen',shout:'They heard that in the next street',lay:'There’s something waiting for them on the floor'}[how.k]:{jump:'Somebody looked round',ground:'They got there first',shout:'Somebody laughed',lay:'Somebody saw you do it'}[how.k]);play(how.ok?'confirm':'deny');log.push(['good',$('ticker').textContent]);await wait(1300)}if(goal){say(goalText());await wait(1600)}
  while(!win){const list=[...s.order];
    for(let i=0;i<list.length&&!win;i++){const u=list[i];if(u.dead)continue;s.now=u;order();
      if(u.side==='enemy'||u.ward){busy=true;V.fig(u).daze=false;say(`${name(u)}’s turn`);if(u.trick==='leader'&&s.round%2&&!u.cond.held)V.fig(u).once('order',{cap:1.6}).catch(()=>{});const p=V.fig(u).root.position;if(!inView(p))V.look(p);labels();crew();await wait(350);try{takeTurn(s,u)}catch(x){console.error(x);try{E.endTurn(s,u)}catch{}}await playback();busy=false}
      else{const group=[u];while(list[i+1]&&(list[i+1].dead||list[i+1].side==='hero'&&!list[i+1].ward)){i++;if(!list[i].dead)group.push(list[i])}ready=[];
        for(const g of group){s.now=g;g.sl=0;const ok=E.startTurn(s,g);if(ok)for(let k=g.level>=8?2:1;k--;)E.droneShot(s,g);await playback();if(ok)ready.push(g);else E.endTurn(s,g);if(win=E.over(s))break}
        while(!win&&ready.length){const v=ready.find(x=>!x.down&&!x.dead&&!byItself(x))||ready.find(x=>!x.down&&!x.dead);if(!v){for(const g of ready)E.endTurn(s,g);break}if(byItself(v)){s.now=v;busy=true;say(`${v.name}’s turn`);order();labels();crew();const p=V.fig(v).root.position;if(!inView(p))V.look(p);await wait(260);try{takeTurn(s,v,true)}catch(x){console.error(x);E.endTurn(s,v)}ready=ready.filter(x=>x!==v);await playback();busy=false;win=E.over(s);continue}const m=await playerTurn(v);if(m==='auto')continue;E.endTurn(s,m);ready=ready.filter(x=>x!==m);await playback();win=E.over(s)}ready=[]}
      win=E.over(s)}
    if(win)break;win=E.newRound(s);log.push(['round','Round '+s.round]);zones();await playback()}
  s.now=null;const won=win==='hero',up=s.units.filter(u=>u.side==='hero'&&!u.down&&!u.dead);if(won)up.forEach((u,i)=>V.fig(u).once(['yes','cheer','hello','joy'][(i+s.units.length)%4],{cap:1.9}));play(won?'victory':'deny');await wait(1500);
  for(const m of mines_.values())V.unmine(m);mines_.clear();mines.left=s.mines;music(null);V.zone([]);V.danger([]);V.beacons([]);$('fgoal').hidden=true;Panels.hide();$('top').hidden=true;$('ticker').textContent='';V.tagsOn(false);V.show([]);V.mark([]);return{won,all:s.units,rounds:s.round,standing:up.length}}
export const live=()=>!$('top').hidden;
export const fighting=()=>!!me,cancel=()=>{if(!busy&&me){sel={mode:'move'};play('click');refresh()}};
export {tap,confirm,endTurn,choose};export const state={aim(t){sel.target=t;refresh()},spot(p){sel.tile=p;refresh()},get s(){return s},get moves(){return moves},get me(){return me},get busy(){return busy},get sel(){return sel}};
