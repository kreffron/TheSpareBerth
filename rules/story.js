// Runs the campaign without knowing what it looks like. The game passes in a "ui"; the tests pass in a pretend player.
import {outfit,extras,home,gain,priceMod,spoils} from './aboard.js';import {isMod} from './mods.js';import {arm} from './tricks.js';import {has} from './moves.js';import {JOBS} from './sneak.js';import * as E from './engine.js';
import {BACKGROUNDS,CLASS,CREW,OLD_LOOK,ORIGINS,build,kindOf} from './hero.js';
// Named people who look like themselves in a fight too
const FACE={'Overseer Rusk':'rusk','Commander Sable':'sable','Deputy Crane':'crane','Warden Brandt':'brandt'};
// Whose side a stranger is on decides what they wear: Sable's people, spacers and hired guns, or the company.
const MASKED=/^(Masked|Lookout|Board|Cutter|Rearguard|Commander Sable)/,SPACER=/^(Desperate|Freight|Ship’s|Bosun|Gunnery|First Officer)/,MEN=/Man|Brother|Cousin|Varo|Nib|Dosh|Per$/;
const AS={burner:'gunner',mender:'trooper',spotter:'raider'};
const own_k=(kind,name)=>/Gunner|Welder/.test(name)?'gunner':kind;
export function wear(kind,name,side,i){kind=AS[kind]||kind;if(kind==='walker'&&/^The (Old Plow|Bear)/.test(name))return'bruiser';if(kind==='walker'){if(/^Cordon|Assessor/.test(name))return'marshal';if(/Nurse|Mender/.test(name))return'nursebot';if(/Digger|Grinder/.test(name))return'digger';if(/Breacher|Siege/.test(name))return'breacher';if(/Purser|Dues/.test(name))return'purserbot'}if(FACE[name])return FACE[name];if(/^Office Warden|^The Dredger’s/.test(name))return'warden';if(/^Office Sentry/.test(name))return'pruner';if(/^The Dredger$/.test(name))return'dredger';if(/^(Company Warden|The Dredger)/.test(name))return'warden';if(/^(Pruner|Lily|Seed Sentry)/.test(name))return'pruner';if(/^Dry Man/.test(name))return 'dryman';if(/Gardener/.test(name))return'gardener';if(kind==='stalker'&&/^(Grit|Gaff|Scrubber|Buffer|Ice Corer|Surgical|Weeder|Bell|Mule)/.test(name))return'crawler';if(/^Cordon (Proctor|Orderly|Clerk)/.test(name))return'cordonman';if(/^Cordon Cleanser/.test(name))return'cleanser';if(/^(House Blade|Annath)/.test(name))return'annath';if(/^Continuance/.test(name))return kind==='enforcer'?'contboss':/gunner|burner/.test(own_k(kind,name))?'contgun':'contg';if(/^Meter Man/.test(name))return kind==='enforcer'?'contboss':'meterm';if(/^Meter Marks/.test(name))return'contgun';if(/^The Ship-Lifter/.test(name))return'lifter';if(/^(The Trawler|The Old Plow|The Bear|The Digger)/.test(name))return/Trawler/.test(name)?'trawler':'plow';if(/^(Net Drone|Gaff)/.test(name)&&kind==='drone')return'netdrone';if(/^Marine/.test(name))return kind==='enforcer'?'enforcer':'marine';if(/^Landfall Captain/.test(name))return'ilse';if(/^Landfall/.test(name))return kind==='enforcer'?'landboss':/gunner|burner/.test(own_k(kind,name))?'landgun':i%2?'landfall':'landfall-f';if(/^(Clearance|Bailiff’s (Man|Spotter))/.test(name))return kind==='enforcer'||/Sergeant|Gunner/.test(name)?'clearboss':i%2?'clear':'clear2';if(/^Bailiff/.test(name))return kind==='enforcer'||/Sergeant|Chief/.test(name)?'bailboss':'bail';const own=/^(raider|thug)$/.test(kind),pick=k=>MEN.test(name)||i%2?k:k+'-f';if(side==='masked')return{trooper:'masked',raider:'masked',gunner:'maskgun',enforcer:'maskboss'}[kind];if(own)return pick(kind);if(side==='spacer'&&/trooper|gunner/.test(kind))return pick('raider')}
import {look,newTalk,options,choose} from './talk.js';
import {d20,rng} from './engine.js';
import {rankFor,THREAT,BUDGET,WEAPONS,ARMOR,GRENADES,PRICE,GOODS} from './data.js';
import {PLACES} from './places.js';import {rank,RANKS,BOND,gains,fair,limit} from './bonds.js';
export const FACTIONS={protectorate:'Earth Protectorate',dray:'Dray Consolidated',oyelaran:'Oyelaran Transit',meliora:'Meliora',landfall:'Landfall'};
// What the leader of each fight was carrying
const SPOILS={'Overseer Rusk':'overseer','Varo':'goodbye','Works Guard 1':'burner','The Sweeper':'coil','Guard 1':'notice','Old Grinder':'tooth','Cutter Sergeant':'marrow','Void Stalker 1':'surveyor'};
// For each difficulty: how much opposition, how tough each one is, and what they add to hit and damage
export const DIFFICULTY=[[.75,.8,-1],[1.1,1.15,0],[1.3,1.4,2]];
// Some things only occur to somebody who has lived a certain way: {as:'medic'} or {as:['ground','survival']}
const TAG={...Object.fromEntries(Object.entries(ORIGINS).map(([k,v])=>[k,v.name])),...Object.fromEntries(Object.entries(BACKGROUNDS).map(([k,v])=>[k,'Once a '+v.name.toLowerCase()])),...Object.fromEntries(Object.entries(CLASS).flatMap(([k,v])=>[[k,v.name],...Object.entries(v.paths).map(([q,w])=>[q,w[0]])]))};TAG.envoy='Once an envoy';
import {weigh,rep,nerve} from './character.js';
const METAL=/warden|pruner|dredger|dryman|gardener|crawler|cleanser|bot|drone/;
export class Story{
  constructor(ui,seed=Date.now()){this.ui=ui;this.r=rng(seed);this.S=null;this.who=null}
  begin(hero){this.S={v:1,diff:hero.diff??1,hero:{...hero,id:'you'},crew:[],level:1,flags:new Set(),standing:{},likes:{},place:'ship',x:8,y:2,rests:2,goal:'',hurt:{},log:[],quests:{},seen:[],perks:{},money:60,bag:{frag:1}};this.muster()}
  // Build the party's battle-ready figures from their choices. full: also heals.
  muster(full=true){const S=this.S,old=this.party||[];this.party=[S.hero,...S.crew.map(id=>({...CREW[id],...(S.train?.[id]||{}),id}))].map(p=>{const u=build(p,S.level,{...(S.perks||={}),arms:S.arms?.[p.id],bond:gains(S,p.id),fit:S.fit?.[p.id]}),o=old.find(x=>x.id===p.id)||S.hurt[p.id];u.id=p.id;outfit(u,extras(S));const kb=u.kits;u.kitBase=kb;if(!full&&o){u.hp=Math.min(u.hpMax,o.hp);u.charge=Math.min(u.chargeMax,o.charge);u.kits=o.kits+Math.max(0,kb-(o.kitBase??kb))}else if(o)u.kits=Math.max(u.kits,o.kits);return u});this.ui.party?.(this.party)}
  has(...f){return f.every(x=>this.S.flags.has(x))}
  any(...f){return f.some(x=>this.S.flags.has(x))}
  set(...f){for(const x of f)this.S.flags.add(x)}
  goal(t){if(this.S.goal!==t){this.S.goal=t;this.S.log.push(t);this.ui.goal?.(t)}}
  // Say something different each time
  next(k,list){const c=(this.S.said||={}),n=c[k]||0;c[k]=n+1;return list[n%list.length]}
  async place(x,y){this.S.x=x;this.S.y=y;await this.ui.place?.(x,y)}
  // The journal. done: true when a mission is finished, whatever the outcome.
  quest(id,title,text,done=false){const q=(this.S.quests||={}),was=q[id];if(done&&!was?.d)this.pay(50);if(!was&&!done)this.S.track=id;if(done&&this.S.track===id)this.S.track=null;q[id]={t:title,s:text,d:done};this.ui.note?.(done?`Finished: ${title}`:was?`Journal: ${title}`:`New mission: ${title}`)}
  active(id){const q=this.S.quests?.[id];return!!q&&!q.d}
  // Weapons found on the way. Everyone can carry any that fits their class.
  loot(id){const S=this.S;(S.armory||=[]);if(S.armory.includes(id))return;S.armory.push(id);this.ui.note?.('Found: '+(WEAPONS[id]||ARMOR[id]).name);this.ui.tip?.('armory')}
  // Only one person can hold it. id: the weapon, off: put it back.
  equip(who,id,off){const A=this.S.arms||={};for(const k in A)A[k]=A[k].filter(w=>w!==id);if(!off)A[who]=[...(A[who]||[]).filter(w=>kindOf(w)!==kindOf(id)),id];this.muster(false)}
  // Money, and what it buys
  pay(n){const S=this.S;S.money=Math.max(0,(S.money||0)+n);if(n>0)this.ui.note?.(`+${n} marks`);this.ui.sound?.('coins')}
  charge(kind,n=1){const b=this.S.bag||={};b[kind]=(b[kind]||0)+n;this.ui.note?.(`${GRENADES[kind].name} ×${n}`)}
  price(id){return isMod(id)?priceMod(this,id):Math.round(fair(this.S,PRICE[id])*(has(this.party,'haggle')?.75:1))}
  // What a companion (or you) has trained in: up to as many talents as the level allows, and one path.
  train(id,o){const S=this.S,t=id==='you'?S.hero:((S.train||={})[id]||={});Object.assign(t,o);this.muster(false)}
  canBuy(id){const S=this.S;return(S.money||0)>=this.price(id)&&!((WEAPONS[id]||ARMOR[id])&&(S.armory||[]).includes(id))}
  buy(id){if(!this.canBuy(id))return false;this.S.money-=this.price(id);if(GOODS[id]){if(id==='medkit')this.find();else{this.S.rests++;this.ui.note?.('One more breather')}}else if(GRENADES[id])this.charge(id);else if(isMod(id))gain(this,id);else this.loot(id);return true}
  gain(id){gain(this,id)}
  // Move a medkit from one person to another
  hand(from,to){const a=this.party.find(u=>u.id===from),b=this.party.find(u=>u.id===to);if(a?.kits&&b){a.kits--;b.kits++;return true}return false}
  // Lasting rewards
  perk(k){const S=this.S;(S.perks||={})[k]=(S.perks[k]||0)+(k==='sp'?3:1);if(k==='rests')S.rests++;this.muster(false);this.ui.note?.({mk:'Better weapons: +1 to hit and damage for everyone',sp:'Tuned shields: +3 for everyone',kits:'Everyone carries another medkit',rests:'One more breather between full rests'}[k])}
  find(){const u=[...this.party].sort((a,b)=>a.kits-b.kits)[0];u.kits++;this.ui.note?.(`Medkit for ${u.id==='you'?'you':u.name}`)}
  stand(f,n){this.S.standing[f]=Math.max(-3,Math.min(3,(this.S.standing[f]||0)+n));this.ui.note?.(`${FACTIONS[f]} ${n>0?'+':'−'}${Math.abs(n)}`)}
  like(id,n){const r0=rank(this.S.likes[id]||0,id);if(n>0&&this.S.soul?.cool?.[id])n=Math.ceil(n/2);this.S.likes[id]=Math.min(limit(this.S,id),(this.S.likes[id]||0)+n);const r=rank(this.S.likes[id],id);if(r!==r0&&this.S.crew.includes(id)){this.muster(false);if(r>r0){this.ui.note?.(`${CREW[id].name}: ${RANKS[r]}`);const g=BOND[id]?.[r-1];if(g?.say)this.ui.note?.(g.say)}else this.ui.note?.(`${CREW[id].name} isn’t so sure of you as they were`)}else if(this.S.crew.includes(id))this.ui.note?.(`${CREW[id].name} ${n>0?'approves':'disapproves'}`)}
  // Who’s speaking may carry a mark. “tomas!” has come down for it, even if he stayed aboard; “tomas~” is on the radio if he did.
  // Without a mark, a friend who stayed on the ship keeps quiet.
  away(w){return(this.S.bench||[]).includes(w)&&this.S.place!=='ship'&&!this.ui.here?.(w)}
  async say(lines){for(const[w0,t]of lines){const m=/^\w+([!~])$/.exec(w0),w=m?w0.slice(0,-1):w0==='@'?this.who||'you':w0,off=this.away(w);if(off&&!m)continue;await this.ui.line(w,t,off?{came:m[1]==='!',radio:m[1]==='~'}:undefined)}}
  // options: {id,text,skill?,dc?,lever?:[flags],if?:bool}
  async ask(prompt,list){const t=this.t??={used:new Set()};t.flags=this.S.flags;t.rep=k=>rep(this.S,k);const am=o=>[o.as].flat().find(k=>[this.S.hero.cls,this.S.hero.background,this.S.hero.origin,this.S.hero.path].includes(k)),os=list.filter(o=>o.if!==false&&(!o.as||am(o))).map(o=>o.as?{...o,tag:TAG[am(o)]}:o).map(o=>look(t,o,this.party.filter(u=>!u.gone)));const o=await this.ui.ask(prompt,os);let ok=true,sneak=null,lock=null,hack=null;
    // Some of them you do with your own two hands, if the screen’s there to do it on
    if(o.creep&&this.ui.sneak){this.who=o.who.id;const J=JOBS[o.creep];if(this.S.place!==J.place)await this.move(J.place,...J.start);sneak=await this.ui.sneak(o.creep,o.who);ok=sneak.ok}
    else if(o.lock&&this.ui.lock){this.who=o.who.id;lock=await this.ui.lock(o.lock,o.who,prompt);ok=lock.ok}
    else if(o.hack&&this.ui.hack){this.who=o.who.id;hack=await this.ui.hack(o.hack,o.who,o.text);ok=hack.ok;if(hack.found&&ok){const n=hack.found*(8+this.S.level*3);this.pay(n);this.ui.note?.("Out of an account nobody’s looked at in years")}}
    else if(o.skill){const roll=d20(this.r,o.adv||0);if(o.adv)t.used.add('sense');const total=roll+o.who.skill[o.skill]+(o.rep||0);ok=total>=o.dc;this.who=o.who.id;await this.ui.rolled(o,{ok,roll,total})}else this.who='you';
    weigh(this,prompt,o,o.liked||o.like?.[0]);
    // An option can bring its own words, leave a mark, and then carry on down one of the other roads: {say,set,like:[who,n],to}
    if(o.set)this.set(...[o.set].flat());if(o.say)await this.say(o.say);if(o.like)this.like(...o.like);return{id:o.to||o.id,ok,sneak,lock,hack}}
  // Bring a fight up to what this level can handle, with more of whoever is already there.
  muscle(foes,scale){const l=this.S.level;if(l<4)return foes;const kinds=[...new Set(foes.map(f=>f[0]))].filter(k=>!/enforcer|walker|mender|spotter/.test(k)),want=BUDGET[l][0]*scale,sum=()=>foes.reduce((t,f)=>t+THREAT[f[0]],0);foes=[...foes];
    for(let i=0;kinds.length&&foes.length<12&&want-sum()>=THREAT[kinds[i%kinds.length]]*.75;i++){const k=kinds.sort((a,b)=>THREAT[b]-THREAT[a])[i%kinds.length],like=foes.filter(f=>f[0]===k),n=like.at(-1);foes.push([k,n[1]+(i%2?1:-1),n[2]+(i%3)-1,n[3].replace(/ \d+$/,'')+' '+(like.length+1)])}return foes}
  // A fight where people already stand. foes: [kind,x,y,name]. Losing never ends the game; it changes it.
  // goal: see over() in engine.js. text is shown to the player. waves: [{at:round,foes:[...]}]. ward: [kind,x,y,name,look] who must not fall.
  async fight(foes,{scale=1,goal=null}={}){this.t=null;const size=foes.length,late=!this.S.flags.has('act2')&&this.S.level>=4,d0=DIFFICULTY[this.S.diff??1],D=late&&d0[0]>1?this.S.level<5?[d0[0]*1.2,d0[1]*1.06,d0[2]]:[d0[0]*1.3,d0[1]*1.2,d0[2]+1]:d0;// Lose one, and the next is a little kinder (not on Hard)
    if((this.S.diff??1)<2)scale*=.88**Math.min(2,this.S.lost||0);foes=this.muscle(foes,scale*D[0]);
    // …and if it keeps happening, there’s always a way through: each one weaker, and then fewer of them
    const again=(this.S.diff??1)<2?this.S.lost||0:Math.max(0,(this.S.lost||0)-2),ease=.9**Math.min(6,again);if(again>2&&foes.length>2)foes=foes.slice(0,Math.ceil(foes.length*(again>4?.5:.75)));
    // When the people written into a scene already outweigh the budget, each is a little less tough instead
    const lv=this.S.level,thin=lv<5?1:Math.min(1,Math.max(.62,BUDGET[lv][0]*scale*D[0]/foes.reduce((t,f)=>t+THREAT[f[0]],0)));if((this.S.diff??1)===0&&foes.length>4)foes=foes.slice(0,Math.ceil(foes.length*.85));const side=foes.some(f=>MASKED.test(f[3]))?'masked':foes.some(f=>SPACER.test(f[3]))?'spacer':'';const n={},taken=new Set(),make=([k,x,y,name])=>{n[k]=(n[k]||0)+1;const u=E.makeEnemy(k,n[k],rankFor(this.S.level));if(name)u.name=name;{const l=wear(k,name||'',side,n[k]);if(l)u.look=l;else if(AS[k])u.look=AS[k]}u.hp=u.hpMax=Math.max(1,Math.round(u.hpMax*D[1]*thin*ease));if(D[2])u.weapons=u.weapons.map(w=>({...w,atk:w.atk+D[2],bonus:w.bonus+D[2]}));[u.x,u.y]=this.near(x,y,taken);taken.add(u.x+','+u.y);return u},list=foes.map(make);for(const u of this.party)E.fresh(u);let g=null;
    if(goal){const map=PLACES[this.S.place].map;g={...goal,zone:goal.zone?.filter(([x,y])=>E.open(map[y]?.[x]||'#')).map(([x,y])=>({x,y})),points:goal.points?.map(([x,y,label])=>({x,y,label})),waves:(goal.waves||[]).map(w=>({at:w.at,units:w.foes.map(f=>{const n0=taken.size,u=make(f);if(taken.size>n0)taken.delete(u.x+','+u.y);return u})}))};
      if(goal.ward){const[k,x,y,name,look]=goal.ward,u=E.makeEnemy(k,1,rankFor(this.S.level));Object.assign(u,{name,look,side:'hero',ward:true,id:'ward',level:this.S.level,kits:0,skill:{stealth:0,perception:0}});u.hp=u.hpMax=Math.max(30+11*this.S.level,Math.round(u.hpMax*2.2));u.sp=u.spMax=Math.max(u.spMax,2*this.S.level);[u.x,u.y]=this.near(x,y,taken);taken.add(u.x+','+u.y);g.who=u}}
    arm(list,this.S.level,this.r);const nv=this.brace(list,g);this.S.fought=true;const won=await this.ui.fight(this.party,list,PLACES[this.S.place],g,this.S.bag||={});for(const u of nv?.quick||[])delete u.quick;const gave=won?list.filter(u=>u.yields&&!u.dead&&!u.down):[];this.S.lost=won?0:(this.S.lost||0)+1;if(won)this.pay(Math.round(12*size*(has(this.party,'haggle')?1.25:1)));if(won&&list.some(u=>u.boss)&&this.r()<.6)gain(this,spoils(this.S,this.r));if(won&&has(this.party,'scrounge')&&this.r()<.34)this.r()<.5?this.find():this.charge(['frag','cryo','spike'][Math.floor(this.r()*3)]);for(const u of this.party){const hp=won?Math.max(1,u.hp):Math.ceil(u.hpMax/2);E.fresh(u);u.hp=hp}if(!won)this.S.rests=Math.max(1,this.S.rests||0);if(gave.length){this.pay(10*gave.length);this.ui.note?.(gave.length>1?'The last of them put their weapons down. They’re going home':`${gave[0].name} has put the gun down, and is going home`)}if(won&&SPOILS[foes[0][3]])this.loot(SPOILS[foes[0][3]]);return won}
  // What they’ve heard about you, before anybody’s fired. It only works on people.
  brace(list,g){const folk=list.filter(u=>/^(thug|raider|trooper|gunner|burner|mender|spotter)$/.test(u.kind)&&!METAL.test(u.look||'')&&!/Drone|Sweeper|Dry Man|Echo|Voice|Warden/.test(u.name));if(folk.length<2)return null;const n=nerve(this);if(!n)return null;const out={quick:[]},later=(g?.waves||[]).flatMap(w=>w.units);
    if(n.k==='m')for(const u of folk)u.yields=n.big?2:1;
    if(n.k==='s'){if(list.length<4||folk.length<3)return null;for(let i=n.big&&list.length>5?2:1;i--;){const u=folk.pop();list.splice(list.indexOf(u),1)}}
    if(n.k==='h')for(const u of[...folk,...later])for(const w of u.weapons)w.atk-=n.big?2:1;
    if(n.k==='w'||n.k==='x')for(const u of folk)u.slow=n.big?12:6;
    if(n.k==='d')for(const u of this.party)if(!u.quick&&(n.big||u.id==='you')){u.quick=true;out.quick.push(u)}
    if(n.k==='p'){if(this.party.reduce((t,u)=>t+u.kits,0)<3)this.find();for(const u of this.party)u.hp=Math.min(u.hpMax,u.hp+Math.ceil(u.hpMax*(n.big?.3:.15)))}
    this.ui.note?.(n.say);return out}
  // The closest open tile, so nobody ever stands in a crate.
  near(x,y,taken){const m=PLACES[this.S.place].map;for(let d=0;d<9;d++)for(let b=y-d;b<=y+d;b++)for(let a=x-d;a<=x+d;a++)if(Math.max(Math.abs(a-x),Math.abs(b-y))===d&&E.open(m[b]?.[a]||'#')&&!taken.has(a+','+b))return[a,b];return[x,y]}
  // Run a data scene such as Cutter's Dock, where patience can run out.
  async scene(data){const t=newTalk(data);t.rep=k=>rep(this.S,k);await this.say(data.intro);while(!t.end){const left=data.patience-t.strain,o=await this.ui.ask('What do you do?',options(t,this.party),t.strain?`Rusk’s patience: ${left} of ${data.patience}`:''),had=t.flags.has('walked');let own=null;if(o.hack&&this.ui.hack)own=await this.ui.hack(o.hack,o.who,o.text);const res=choose(t,o,own?()=>own.ok?.999:0:this.r);if(own)res.ok=own.ok;if(own)this.who=o.who.id;else if(o.skill){this.who=o.who.id;await this.ui.rolled(o,res)}else this.who='you';await this.say(res.lines);if(!had&&t.flags.has('walked')){this.set('walked');await this.ui.fx?.('walked')}}
    for(const k in t.standing)if(t.standing[k])this.stand(k,t.standing[k]);for(const f of t.flags)this.set('dock-'+f);return t.end}
  async join(id){if(!this.S.crew.includes(id)){this.S.crew.push(id);this.muster(false);this.ui.note?.(CREW[id].name+' joins you');await this.ui.refresh?.()}}
  async move(place,x,y){if(!(this.S.seen||=[]).includes(place))this.S.seen.push(place);this.S.place=place;this.S.x=x;this.S.y=y;this.t=null;if(place==='ship')home(this);await this.ui.travel(place,x,y)}
  async level(n){while(this.S.level<n){const l=++this.S.level;await this.ui.levelup(l,this.S.hero)}this.muster();await this.ui.refresh?.()}
  rest(full){const S=this.S,cook=has(this.party,'cook');if(!full){if(S.rests<1)return false;S.rests--}else S.rests=2+(S.perks.rests||0);for(const u of this.party){if(full){u.hp=u.hpMax;u.charge=u.chargeMax;u.kits=Math.max(u.kits,u.kitBase||1+(S.perks.kits||0));if(u.origin==='vat')u.unbreakable=1}else E.breather(u,cook?.75:.5);E.fresh(u)}return true}
  save(){const S=this.S,hurt={};for(const u of this.party)hurt[u.id]={hp:u.hp,charge:u.charge,kits:u.kits,kitBase:u.kitBase};return JSON.stringify({...S,flags:[...S.flags],hurt})}
  load(text){const d=JSON.parse(text);if(d.v!==1)throw new Error('old save');this.S={...d,flags:new Set(d.flags),money:d.money??60,bag:d.bag??{frag:1}};this.S.hero.look=OLD_LOOK[this.S.hero.look]||this.S.hero.look;this.party=[];this.muster(false)}
}
