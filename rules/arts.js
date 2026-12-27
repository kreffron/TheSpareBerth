// What people can do besides shoot: more tech and more gifts, choosing which ones you carry, and techniques for everybody who hasn’t got either.
import * as E from './engine.js';import {POWERS} from './data.js';
const say=(s,t,o)=>s.on&&s.on({t,...o}),note=(s,u,text)=>say(s,'note',{u,text}),dist=(a,b)=>E.dist(a,b);
const brew=(u,o)=>{const b=u.brew||={hit:0,dmg:0,edge:0,ac:0,save:0,crit:0};for(const k in o)b[k]=typeof o[k]==='number'?(b[k]||0)+o[k]:o[k];return b};
const T=(name,list,tier,cast,range,o)=>({name,list,tier,cost:tier,cast,range,...o});
// on: who it’s for. foe, living, machine, friend, self, area, place, group
export const MORE={
  tag:T('Tracer Dust','tech',1,'bonus',14,{on:'foe',tell:'Everybody has +2 to hit it'}),
  foam:T('Crash Foam','tech',1,'action',10,{radius:1,save:'dex',type:'force',on:'area',tell:'Sticks people down, 1 tile'}),
  zap:T('Live Wire','tech',1,'action',6,{dice:'2d8',type:'shock',save:'con',on:'foe',tell:'Shocks one, and jumps to another'}),
  mines:T('Scatter Mines','tech',2,'bonus',8,{on:'place',tell:'Three mines where you point'}),
  overclock:T('Overclock','tech',2,'bonus',6,{on:'friend',tell:'An ally: +1 to hit, +3 damage, +2 movement'}),
  cloak:T('Borrowed Shadow','tech',2,'bonus',6,{on:'friend',tell:'Hide an ally, wherever they are'}),
  hijack:T('Hijack','tech',3,'action',12,{save:'int',on:'machine',tell:'A machine turns on its friends'}),
  bubble:T('Bubble','tech',3,'action',10,{radius:2,on:'mates',tell:'Shields for everybody inside, 2 tiles'}),
  rail:T('Magnet Rail','tech',4,'action',24,{dice:'7d10',type:'kinetic',save:'dex',on:'foe',tell:'Straight through the shield'}),
  reboot:T('Reboot','tech',4,'action',6,{on:'fallen',tell:'Somebody who’s down gets up at half'}),
  blackout:T('Blackout','tech',5,'action',16,{radius:4,save:'int',dice:'6d8',type:'shock',on:'area',tell:'No shields, no aim, 4 tiles'}),
  whisper:T('Whisper','gift',1,'action',10,{save:'wis',on:'living',livingOnly:true,tell:'It hits whoever’s beside it'}),
  tug:T('Tug','gift',1,'action',10,{dice:'2d6',type:'force',save:'str',on:'foe',tell:'Drags it four tiles to you'}),
  quiet:T('Quiet Mind','gift',1,'bonus',6,{on:'friend',tell:'Clears an ally’s head, +3 on saves'}),
  skin:T('Second Skin','gift',2,'bonus',6,{on:'friend',tell:'+3 armor for an ally, all fight'}),
  dread:T('Dread','gift',2,'action',10,{radius:2,save:'wis',on:'area',livingOnly:true,tell:'They lose their nerve, 2 tiles'}),
  trade:T('Trade Places','gift',2,'bonus',10,{save:'wis',on:'anybody',tell:'Swap with anyone you can see'}),
  drink:T('Drink Deep','gift',3,'action',8,{dice:'5d8',type:'force',save:'con',on:'foe',tell:'Half of what it loses, you get'}),
  borrow:T('Borrowed Time','gift',3,'bonus',8,{on:'other',tell:'An ally attacks, right now'}),
  tear:T('Tear','gift',4,'action',12,{radius:2,dice:'7d8',type:'force',save:'str',on:'area',tell:'Drags them in, and shuts, 2 tiles'}),
  shelter:T('Shelter','gift',4,'action',0,{on:'self',tell:'Heals and hardens everybody within 3'}),
  unmake:T('Unmake','gift',5,'action',10,{dice:'16d6',type:'force',save:'con',on:'foe',tell:'One foe, and then no foe'})};
const SAYS={arcbolt:['Always there','Shock, a long way off. Good on shields and machines.'],pulse:['Always there','Force, close or far.'],ward:['By itself','Turns one hit aside a round.'],
  patch:['Heal an ally','Heals somebody within 6, even if they’re down.'],recharge:['Refill a shield','Puts back a good part of somebody’s shield.'],jam:['Spoil its aim','One foe within 12 can hardly aim for two turns.'],emp:['Blast, 2 tiles','Shock over two tiles: strips shields, and wrecks machines.'],drone:['Shoots each turn','A small drone that shoots whoever’s weakest, every turn, for as long as you can keep hold of it.'],plasma:['Blast, 3 tiles','Fire over three tiles, a long way off.'],swarm:['Heal four allies','Heals up to four people within 6.'],lance:['Huge blast, 2 tiles','A satellite you’d sooner nobody asked about. 14d6.'],
  steady:['+1d4, three allies','Up to three of you are better at hitting, and at shrugging things off, for as long as you can keep it up.'],shove:['Throw and knock down','Throws one foe two tiles, and puts them flat.'],hold:['Freeze one foe','One living foe can’t move at all, for as long as you can keep it up.'],well:['Crush, 3 tiles','Everybody within three tiles weighs a great deal, all at once.'],sunder:['Break one foe','8d8, and if it doesn’t resist, its whole shield goes first.'],still:['Freeze a group','Every living foe within three tiles stops.'],
  tag:[0,'Dust that glows. Everybody has +2 to hit one foe for three of its turns, and it can’t hide.'],foam:[0,'Foes within a tile move at half speed, and aim badly, until your next turn.'],zap:[0,'2d8 shock to one foe within 6, and half to another one near it.'],mines:[0,'Three mines at once, up to 8 tiles off. Foes who step on them go up.'],overclock:[0,'For the rest of the fight: +1 to hit, +3 damage, 2 more tiles. Do it again, and it adds up.'],cloak:[0,'An ally within 6 is hidden until they move or strike. Their next attack has advantage.'],hijack:[0,'A machine attacks the nearest of its own side, once more than it usually could, and then can’t aim for two turns.'],bubble:[0,'Three times your level in shields to everybody inside two tiles, up to half as much again as they usually carry.'],rail:[0,'7d10 to one foe, a long way off. It goes round the shield.'],reboot:[0,'Somebody within 6 who’s down gets up with half their hit points.'],blackout:[0,'Every foe within four tiles loses its shield, takes 6d8 shock, and can’t aim for two turns unless it resists.'],
  whisper:[0,'One living foe turns, and attacks the nearest of its own side. If there’s nobody in reach, it can’t aim for two turns.'],tug:[0,'2d6, and it’s dragged up to four tiles to you. Off a ledge will do.'],quiet:[0,'Takes away everything that’s wrong with an ally, and +3 on saves for the rest of the fight.'],skin:[0,'+3 armor for an ally, for the rest of the fight.'],dread:[0,'Living foes within two tiles can’t aim for two turns, and move at half speed until you act again.'],trade:[0,'You and somebody else change places. A foe gets a save.'],drink:[0,'5d8 to one foe, and you get back half of what it lost.'],borrow:[0,'An ally within 8 makes all their attacks, right now, out of turn.'],tear:[0,'A hole: drags everybody within two tiles in, and shuts. 7d8.'],shelter:[0,'Everybody within three tiles is healed, and has +2 armor for the rest of the fight.'],unmake:[0,'16d6 to one foe. If it doesn’t resist, and that leaves it below a quarter of its hit points, it’s gone. Bosses aren’t.']};
Object.assign(POWERS,MORE);for(const k in SAYS){if(SAYS[k][0])POWERS[k].tell=SAYS[k][0];POWERS[k].long=SAYS[k][1]}
const pull=(s,c,t,n)=>{if(t.kind==='walker'||t.kind==='pylon'||t.kind==='turret')return;for(let i=0;i<n;i++){const x=t.x+Math.sign(c.x-t.x),y=t.y+Math.sign(c.y-t.y);if(x===c.x&&y===c.y||x===t.x&&y===t.y||!E.open(E.at(s,x,y))||E.occupied(s,x,y,t))return;t.x=x;t.y=y;say(s,'slide',{u:t,x,y});if(t.dead||t.down)return}};
const pen=(s,u,t,dc,ab)=>E.save(s,t,ab,dc);
// Somebody hits whoever’s nearest, on the wrong side
export function turncoat(s,t,times=1){const mate=E.friends(s,t).filter(v=>v!==t&&!v.down).map(v=>[v,t.weapons.find(w=>E.canHit(s,t,v,w))]).filter(q=>q[1]).sort((a,b)=>dist(a[0],t)-dist(b[0],t))[0];if(!mate)return false;for(let i=0;i<times;i++)if(!mate[0].dead&&!mate[0].down)E.attack(s,t,mate[0],mate[1],{reaction:true});return true}
export function cast(s,u,id,target,up){const p=MORE[id],roll=()=>E.rollDice(s.r,up(p.dice)),area=f=>{for(const t of[...s.units])if(!t.dead&&dist(t,target)<=p.radius)f(t)},foesIn=f=>area(t=>t.side!==u.side&&f(t));
  switch(id){
    case'tag':target.cond.lit=3;delete target.cond.hidden;note(s,target,'Lit up');break;
    case'foam':foesIn(t=>{const ok=pen(s,u,t,u.powDC,'dex');if(!ok)t.cond.pinned=u;note(s,t,ok?'Slips it':'Stuck')});break;
    case'zap':{const hit=(t,h)=>{const n=E.rollDice(s.r,up(p.dice)),ok=pen(s,u,t,u.powDC,'con');E.damage(s,t,(ok?n>>1:n)>>h,'shock',u)};hit(target,0);const o=E.foes(s,u).filter(f=>f!==target&&dist(f,target)<=3).sort((a,b)=>dist(a,target)-dist(b,target))[0];if(o){note(s,o,'Arc jump');hit(o,1)}break}
    case'mines':{let n=0;for(let d=0;d<3&&n<3;d++)for(let y=target.y-d;y<=target.y+d&&n<3;y++)for(let x=target.x-d;x<=target.x+d&&n<3;x++){if(Math.max(Math.abs(x-target.x),Math.abs(y-target.y))!==d||(x+y+target.x+target.y)%2||!E.open(E.at(s,x,y))||E.occupied(s,x,y)||s.mines?.some(m=>m.x===x&&m.y===y))continue;(s.mines??=[]).push({x,y,side:u.side,by:{mineDice:2+Math.ceil(u.level/4),stats:u.stats,level:u.level,side:u.side},dc:u.powDC});say(s,'plant',{u,x,y});n++}break}
    case'overclock':brew(target,{hit:1,dmg:3,speed:2});note(s,target,'Overclocked');break;
    case'cloak':target.cond.hidden=true;note(s,target,'Hidden');break;
    case'hijack':if(pen(s,u,target,u.powDC,'int')){target.cond.jammed=2;note(s,target,'Fights it off')}else{note(s,target,'Hijacked');turncoat(s,target,(target.attacks||1)+1);if(!target.dead)target.cond.jammed=2}break;
    case'bubble':area(t=>{if(t.side===u.side&&!t.down){t.sp=Math.max(t.sp,Math.min(t.spMax*1.5|0,t.sp+3*u.level));say(s,'shield',{u:t,sp:t.sp})}});break;
    case'rail':{const n=roll(),ok=pen(s,u,target,u.powDC,'dex'),sp=target.sp;target.sp=0;E.damage(s,target,ok?n>>1:n,'kinetic',u);if(!target.dead&&sp){target.sp=sp;say(s,'shield',{u:target,sp})}break}
    case'reboot':E.heal(target,Math.ceil(target.hpMax/2),s);E.hands(s,u,target);delete target.cond.prone;break;
    case'blackout':foesIn(t=>{const n=roll(),ok=pen(s,u,t,u.powDC,'int');if(t.sp){t.sp=0;say(s,'shield',{u:t,sp:0})}if(!ok){t.cond.jammed=2;note(s,t,'Blacked out')}E.damage(s,t,ok?n>>1:n,'shock',u)});break;
    case'whisper':if(pen(s,u,target,u.powDC,'wis'))note(s,target,'Shakes it off');else{note(s,target,'Listening');if(!turncoat(s,target,target.attacks||1))target.cond.jammed=2}break;
    case'tug':{const n=roll(),ok=pen(s,u,target,u.powDC,'str');E.damage(s,target,ok?n>>1:n,'force',u);if(!ok&&!target.dead)pull(s,u,target,4);break}
    case'quiet':{const by=target.cond.held;for(const k of['held','pinned','jammed','burning','prone','lit','taunted','slowed'])delete target.cond[k];if(by&&!s.units.some(v=>v.cond.held===by))E.endSustain(s,by);brew(target,{save:3});note(s,target,'Quiet');break}
    case'skin':brew(target,{ac:3,skin:true});note(s,target,'+3 armor');break;
    case'dread':foesIn(t=>{if(t.machine)return;const ok=pen(s,u,t,u.powDC,'wis');if(!ok){t.cond.jammed=2;t.cond.pinned=u}note(s,t,ok?'Stands firm':'Afraid')});break;
    case'trade':{if(target.side!==u.side&&pen(s,u,target,u.powDC,'wis')){note(s,target,'Holds on');break}const a={x:u.x,y:u.y},b={x:target.x,y:target.y};u.x=b.x;u.y=b.y;target.x=a.x;target.y=a.y;say(s,'blink',{u,x:u.x,y:u.y});say(s,'blink',{u:target,x:a.x,y:a.y});break}
    case'drink':{const n=roll(),ok=pen(s,u,target,u.powDC,'con'),h=target.hp;E.damage(s,target,ok?n>>1:n,'force',u);E.heal(u,Math.ceil((h-Math.max(0,target.hp))/2),s);break}
    case'borrow':{const f=E.foes(s,target).map(t=>[t,target.weapons.filter(w=>E.canHit(s,target,t,w)).sort((a,b)=>E.hitChance(s,target,t,b)*(E.avg(b.dice)+b.bonus)-E.hitChance(s,target,t,a)*(E.avg(a.dice)+a.bonus))[0]]).filter(q=>q[1]).sort((a,b)=>a[0].hp-b[0].hp)[0];if(!f)note(s,target,'Nobody in reach');else for(let i=0;i<target.attacks&&!f[0].dead;i++)E.attack(s,target,f[0],f[1],{reaction:true});break}
    case'tear':foesIn(t=>{const ok=pen(s,u,t,u.powDC,'str');if(!ok)pull(s,target,t,2)});foesIn(t=>{const n=roll();E.damage(s,t,pen(s,u,t,u.powDC,'str')?n>>1:n,'force',u)});break;
    case'shelter':for(const t of E.friends(s,u))if(dist(t,u)<=3){E.heal(t,E.rollDice(s.r,'3d8')+u.powMod,s);E.hands(s,u,t);brew(t,{ac:2})}break;
    case'unmake':{const n=roll(),ok=pen(s,u,target,u.powDC,'con');E.damage(s,target,ok?n>>1:n,'force',u);if(!target.dead&&!ok&&!target.boss&&target.hp<target.hpMax*.25){note(s,target,'Unmade');E.damage(s,target,target.hp+target.sp+1,'force',u)}break}}}
// ---------- which ones you carry ----------
export const LIST={fieldtech:'tech',adept:'gift'};
export const count=l=>5+Math.floor((l-1)/3);
const FIRST={tech:['patch','recharge','jam','emp','drone','plasma','swarm','lance','zap','overclock','hijack','rail','foam','tag','bubble','mines','reboot','blackout','cloak'],gift:['steady','shove','hold','well','sunder','still','drink','tug','quiet','skin','tear','borrow','whisper','dread','unmake','shelter','trade']};
export const tierAt=l=>l>=17?5:l>=11?4:l>=5?3:l>=3?2:1;
let ALL=null;export const learnable=(cls,l,P)=>FIRST[LIST[cls]]?.filter(k=>P[k].tier<=tierAt(l))||[];
// Yours, topped up with the usual ones if you’ve never said
export function carried(p,l,P){const can=learnable(p.cls,l,P);if(!can.length)return[];const o=(p.powers||[]).filter(k=>can.includes(k)).slice(0,count(l));for(const k of can)if(o.length<count(l)&&!o.includes(k))o.push(k);return o}
export const knows=(u,k)=>!u.powers||u.powers.includes(k);
// ---------- techniques: once a fight each ----------
// [name, what it does, how you do it, who to]. how: action or bonus. to: foe, near, shot, self, friend, place
export const STUNT={
  sweep:['Swing Wide','Hit everybody beside you with your blade.','action','self'],
  triple:['Three for the Price','Shoot up to three different people in range, once each.','action','self'],
  bash:['Door Knock','A hit that throws them two tiles, and puts them flat.','action','foe'],
  disarm:['Loose Grip','A hit, and they can’t aim for two turns.','action','foe'],
  opener:['Can Opener','A hit that takes the whole shield off, and 2 armor for the rest of the fight.','action','foe'],
  finish:['Finish It','Double damage, against anybody below a third of their hit points.','action','foe'],
  aim:['Long Breath','Your next attack has advantage, and it’s a critical on 15 or better.','bonus','self'],
  taunt:['Look at Me','Until your next turn, everybody within 6 has trouble hitting anybody but you.','bonus','self'],
  bolster:['On Your Feet','You and everybody within 4 get back hit points equal to your level, and as much shield.','bonus','self'],
  vanish:['Not Here','Hide, wherever you’re standing, and nobody gets to hit you as you leave.','bonus','self'],
  snare:['Trip Line','Leave a line beside you. Whoever crosses it goes flat and stays put.','bonus','place'],
  cover:['Cover Me','An ally within 8 has +4 armor until your next turn.','bonus','friend'],
  through:['Straight Through','Get to somebody up to 6 tiles away, straight past everybody else, and make all your attacks on them.','action','foe'],
  watch:['Eyes Up','You, and every ally with a gun, go on Overwatch.','action','self'],
  guard:['En Garde','Until your next turn, everybody who swings at you and misses gets one back.','bonus','self'],
  bleed:['Paper Cut','A hit that keeps bleeding: your level in damage at the start of its next three turns.','action','foe'],
  burst:['Empty It','Fire everything at one target: three more attacks, each at −3.','action','foe'],
  second:['Get Up','An ally within 6 who’s down gets up, with a quarter of their hit points.','bonus','fallen'],
  mark:['Dead Reckoning','Your next attack has advantage, ignores cover, distance and hiding, and does twice your level in extra damage if it hits.','bonus','self'],
  blink:['Two Places','Step to any free tile you can see within 8, and hit everybody you land beside.','action','place'],
  pact:['Hold the Line','You and one ally beside you can’t go below 1 hit point until your next turn.','bonus','friend'],
  shout:['Everybody, Now!','Every ally within 8 attacks once, right now.','bonus','self']};
export const SCHOOL={vanguard:['burst','bash','sweep','taunt','opener','through','guard'],infiltrator:['vanish','finish','bleed','aim','disarm','snare','triple'],pathfinder:['aim','triple','snare','disarm','mark','watch','finish'],keeper:['bolster','pact','bash','taunt','sweep','second','guard'],marshal:['cover','shout','watch','bolster','triple','disarm','second'],riftblade:['blink','sweep','through','bleed','guard','finish','taunt']};
export const STUNT_AT=[3,6,10,14,18];
export const stunts=(p,l)=>{const can=SCHOOL[p.cls];if(!can)return[];const n=STUNT_AT.filter(x=>x<=l).length,o=(p.stunts||[]).filter(k=>can.includes(k)).slice(0,n);for(const k of can)if(o.length<n&&!o.includes(k))o.push(k);return o};
export const left=u=>(u.stunts||[]).filter(k=>!u.done?.[k]);
const best=(s,u,t,f=()=>true)=>u.weapons.filter(w=>!w.power&&f(w)&&E.canHit(s,u,t,w)).sort((a,b)=>E.hitChance(s,u,t,b)*(E.avg(b.dice)+b.bonus)-E.hitChance(s,u,t,a)*(E.avg(a.dice)+a.bonus))[0];
export const bestFor=best;
const beside=(s,u,t)=>{let b=null;for(let y=t.y-1;y<=t.y+1;y++)for(let x=t.x-1;x<=t.x+1;x++){const p={x,y};if(!E.open(E.at(s,x,y))||E.occupied(s,x,y,u)||dist(u,p)>6)continue;const d=Math.hypot(x-u.x,y-u.y);if(!b||d<b.d)b={...p,d}}return b};
const landing=(s,u,p)=>dist(u,p)<=8&&E.open(E.at(s,p.x,p.y))&&!E.occupied(s,p.x,p.y,u)&&E.sees(s,u,p);
const chorus=(s,u,a)=>a!==u&&!a.ward&&!a.down&&!a.cond.held&&dist(a,u)<=8?E.foes(s,a).map(f=>[f,best(s,a,f)]).filter(q=>q[1]).sort((x,y)=>x[0].hp-y[0].hp)[0]:null;
// Who it could be used on. A list of people, or true if it needs nobody, or null if there’s no point
export function aimFor(s,u,k){const F=E.foes(s,u),A=E.friends(s,u).filter(a=>!a.ward);switch(k){
  case'sweep':return F.some(f=>dist(f,u)<=1)&&u.weapons.some(w=>w.melee&&!w.power)||null;case'triple':return F.some(f=>best(s,u,f,w=>!w.melee))||null;case'finish':return F.filter(f=>f.hp<f.hpMax/3&&best(s,u,f));case'bash':case'disarm':case'opener':case'bleed':return F.filter(f=>best(s,u,f));case'burst':return F.filter(f=>best(s,u,f,w=>!w.melee));
  case'through':return u.weapons.some(w=>w.melee&&!w.power)?F.filter(f=>dist(f,u)<=1||beside(s,u,f)):[];case'taunt':return F.some(f=>dist(f,u)<=6)||null;case'cover':return A.filter(a=>a!==u&&!a.down&&dist(a,u)<=8);case'pact':return A.filter(a=>a!==u&&!a.down&&dist(a,u)<=1);case'second':return A.filter(a=>a.down&&!a.dead&&dist(a,u)<=6);case'shout':return A.some(a=>chorus(s,u,a))||null;default:return true}}
export function stunt(s,u,k,t){const S=STUNT[k];if(!left(u).includes(k))return false;(u.done||={})[k]=1;u[S[2]]=0;say(s,'stunt',{u,id:k,target:t});const hit=(w,o={})=>E.attack(s,u,t,o.w||w,{}),w=t?.side&&best(s,u,t);
  switch(k){
    case'sweep':{const m=u.weapons.find(w=>w.melee&&!w.power);for(const f of E.foes(s,u).filter(f=>dist(f,u)<=1))E.attack(s,u,f,m);break}
    case'triple':{const l=E.foes(s,u).map(f=>[f,best(s,u,f,w=>!w.melee)]).filter(q=>q[1]).sort((a,b)=>E.hitChance(s,u,b[0],b[1])-E.hitChance(s,u,a[0],a[1])).slice(0,3);for(const[f,g]of l)if(!f.dead)E.attack(s,u,f,g);break}
    case'bash':{const r=hit(w);if(r.hit&&!t.dead&&!t.down){E.push(s,u,t,2);if(!t.dead&&!t.down&&t.kind!=='walker')E.flat(t)}break}
    case'disarm':if(hit(w).hit&&!t.dead){t.cond.jammed=2;note(s,t,'Loose grip')}break;
    case'opener':{if(t.sp){t.sp=0;say(s,'shield',{u:t,sp:0})}hit(w);if(!t.dead){brew(t,{ac:-2});note(s,t,'−2 armor')}break}
    case'finish':hit(w,{w:{...w,id:w.id+'!',twice:true}});break;
    case'aim':u.edge=true;brew(u,{});u.brew.once=Math.min(u.critOn||20,15);note(s,u,'Steady…');break;
    case'taunt':for(const f of E.foes(s,u))if(dist(f,u)<=6){f.cond.taunted=u;note(s,f,'Looking at '+(u.id==='you'?'you':u.name))}break;
    case'bolster':for(const a of E.friends(s,u))if(dist(a,u)<=4&&!a.down){E.heal(a,u.level,s);E.hands(s,u,a);a.sp=Math.min(a.spMax,a.sp+u.level);say(s,'shield',{u:a,sp:a.sp})}break;
    case'vanish':u.cond.hidden=true;u.disengaged=true;note(s,u,'Gone');break;
    case'snare':(s.mines??=[]).push({x:t.x,y:t.y,side:u.side,snare:true,by:u,dc:30});say(s,'plant',{u,x:t.x,y:t.y,wire:true});break;
    case'cover':t.cond.covered=u;note(s,t,'+4 armor');break;
    case'through':{if(dist(u,t)>1){const p=beside(s,u,t);if(p){u.x=p.x;u.y=p.y;say(s,'slide',{u,x:p.x,y:p.y})}}const m=u.weapons.find(w=>w.melee&&!w.power);for(let i=0;i<u.attacks&&!t.dead;i++)E.attack(s,u,t,m);break}
    case'watch':for(const a of E.friends(s,u))if(!a.down&&!a.ward&&a.weapons.some(w=>!w.melee&&!w.power)){a.overwatch=true;a.react=true;note(s,a,'Overwatch')}break;
    case'guard':u.cond.garde=true;note(s,u,'En garde');break;
    case'bleed':if(hit(w).hit&&!t.dead&&!t.machine){t.cond.bleeding={n:3,d:u.level,by:u};note(s,t,'Bleeding')}break;
    case'burst':{const g=best(s,u,t,w=>!w.melee);for(let i=0;i<u.attacks+3&&!t.dead;i++)E.attack(s,u,t,i<u.attacks?g:{...g,id:g.id+'~',atk:g.atk-3});break}
    case'second':E.heal(t,Math.ceil(t.hpMax/4),s);delete t.cond.prone;break;
    case'mark':u.edge=true;brew(u,{});u.brew.sure=2*u.level;note(s,u,'Got it');break;
    case'blink':{u.x=t.x;u.y=t.y;say(s,'blink',{u,x:t.x,y:t.y});const m=u.weapons.find(w=>w.melee&&!w.power);if(m)for(const f of E.foes(s,u).filter(f=>dist(f,u)<=1))E.attack(s,u,f,m);break}
    case'pact':for(const a of[u,t]){a.cond.pact=u;note(s,a,'Not one step')}break;
    case'shout':for(const a of E.friends(s,u)){const q=chorus(s,u,a);if(q&&!q[0].dead)E.attack(s,a,q[0],q[1],{reaction:true})}break}return true}
export const canLand=landing;
// …and which of the newer powers a computer thinks of, and when. blast finds the best tile for one that covers an area
export function clever(s,u,blast){const F=E.foes(s,u);if(!F.length)return;const A=E.friends(s,u).filter(a=>!a.ward),top=tierAt(u.level),free=k=>u.level>=14&&POWERS[k].tier===1?0:POWERS[k].cost,can=(k,keep=0)=>knows(u,k)&&POWERS[k].tier<=top&&u.charge-free(k)>=keep,near=(l,r)=>l.filter(a=>dist(a,u)<=r),see=r=>F.filter(f=>dist(f,u)<=r&&E.sees(s,u,f)),val=f=>f.hp+f.sp,big=l=>l.sort((a,b)=>val(b)-val(a))[0],
    go=(k,t)=>{const p=POWERS[k];u[p.cast]=0;E.power(s,u,k,t);return true},hitter=near(A.filter(a=>a!==u&&!a.down&&!a.cond.held),6).sort((a,b)=>E.avg(b.weapons[0].dice)*b.attacks-E.avg(a.weapons[0].dice)*a.attacks)[0],ch=k=>u.chargeMax*k;
  if(u.bonus){const b=big(see(14));if(can('borrow',2)&&hitter&&F.length)go('borrow',hitter);else if(can('overclock',ch(.4))&&s.round<4&&hitter&&!hitter.brew?.dmg)go('overclock',hitter);else if(can('skin',ch(.4))&&s.round<4&&hitter&&!hitter.brew?.skin)go('skin',hitter);else if(can('tag',ch(.5))&&b&&val(b)>=8*u.level&&!b.cond.lit&&!b.boss?.lit)go('tag',b);else if(can('mines',ch(.6))&&s.round===1&&F.length>2){const f=see(8)[0];if(f)go('mines',{x:f.x,y:f.y})}}
  if(E.over(s)||!u.action)return;
  if(can('reboot')){const d=near(A.filter(a=>a.down),6)[0];if(d)return go('reboot',d)}
  if(can('blackout')){const b=blast(s,u,'blackout');if(b?.n>2)return go('blackout',b.c)}
  if(can('shelter')&&near(A.filter(a=>!a.down&&a.hp<a.hpMax*.55),3).length>1)return go('shelter');
  if(can('bubble',1)&&near(A,10).filter(a=>a.sp<a.spMax*.3&&!a.down).length>2){const c=A.find(a=>dist(a,u)<=10&&A.filter(b=>dist(a,b)<=2).length>2);if(c)return go('bubble',{x:c.x,y:c.y})}
  if(can('unmake')){const t=big(see(10));if(t&&val(t)>70)return go('unmake',t)}
  if(can('tear',2)){const b=blast(s,u,'tear');if(b?.n>1)return go('tear',b.c)}
  if(can('hijack')&&F.length>1){const t=big(see(12).filter(f=>f.machine));if(t&&val(t)>12)return go('hijack',t)}
  if(can('dread')&&!u.sustain){const b=blast(s,u,'dread');if(b?.n>2)return go('dread',b.c)}
  if(can('rail',2)){const t=big(see(24));if(t&&t.hp>=35)return go('rail',t)}
  if(can('drink',1)&&u.hp<u.hpMax*.6){const t=big(see(8));if(t&&t.hp>15)return go('drink',t)}
  if(top<3&&can('zap',1)){const t=see(6).sort((a,b)=>(b.sp+(b.machine?9:0))-(a.sp+(a.machine?9:0)))[0];if(t&&(t.sp>3||t.machine))return go('zap',t)}
  if(can('foam',ch(.6))&&!u.sustain){const b=blast(s,u,'foam');if(b?.n>2)return go('foam',b.c)}}
// A computer’s idea of the right moment. True if the action’s gone.
export function wise(s,u){const L=left(u),F=E.foes(s,u);if(!L.length||!F.length)return;const near=F.filter(f=>dist(f,u)<=1),go=(k,t)=>stunt(s,u,k,t),A=E.friends(s,u).filter(a=>!a.ward);
  if(u.bonus){const down=L.includes('second')&&aimFor(s,u,'second')[0];if(down)go('second',down);else if(L.includes('bolster')&&A.filter(a=>!a.down&&dist(a,u)<=4&&a.hp<a.hpMax*.6).length>1)go('bolster');else if(L.includes('pact')&&A.find(a=>a!==u&&!a.down&&dist(a,u)<=1&&a.hp<a.hpMax*.35))go('pact',A.find(a=>a!==u&&!a.down&&dist(a,u)<=1&&a.hp<a.hpMax*.35));else if(L.includes('guard')&&near.length>1)go('guard');else if(L.includes('taunt')&&u.hp>u.hpMax*.6&&F.filter(f=>dist(f,u)<=6).length>1)go('taunt');else if(L.includes('shout')&&A.filter(a=>chorus(s,u,a)).length>1)go('shout');else if(L.includes('cover')){const a=A.filter(a=>a!==u&&!a.down&&dist(a,u)<=8&&a.hp<a.hpMax*.5).sort((a,b)=>a.hp-b.hp)[0];if(a)go('cover',a)}else if(L.includes('aim')&&u.action)go('aim');else if(L.includes('mark')&&u.action)go('mark')}
  if(E.over(s)||!u.action)return;const val=f=>f.hp+f.sp;
  if(L.includes('sweep')&&near.length>1&&aimFor(s,u,'sweep'))return go('sweep');
  if(L.includes('blink')&&F.length>1){let b=null;for(const f of F)for(let y=f.y-1;y<=f.y+1;y++)for(let x=f.x-1;x<=f.x+1;x++){const p={x,y};if(!landing(s,u,p))continue;const n=F.filter(e=>dist(e,p)<=1).length;if(!b||n>b.n)b={...p,n}}if(b?.n>1)return go('blink',b)}
  const f=aimFor(s,u,'finish');if(L.includes('finish')&&f?.length&&f.some(t=>val(t)>10))return go('finish',f.sort((a,b)=>val(b)-val(a))[0]);
  const big=F.filter(t=>best(s,u,t)).sort((a,b)=>val(b)-val(a))[0];if(!big)return;const tough=val(big)>E.avg('2d8')+u.level*2;
  if(L.includes('opener')&&big.sp>8&&tough)return go('opener',big);if(L.includes('burst')&&tough&&best(s,u,big,w=>!w.melee))return go('burst',big);if(L.includes('triple')&&F.filter(t=>best(s,u,t,w=>!w.melee)).length>2)return go('triple');if(L.includes('bleed')&&tough&&!big.machine)return go('bleed',big);if(L.includes('disarm')&&tough&&u.attacks<2)return go('disarm',big)}
