// Things you bolt on. Everybody has five places for them: three on a gun, one on a blade, one inside their armor.
// They belong to the person’s kit, not to one gun, so finding a better rifle never costs you the sight you liked.
// [slot, name, what it does, what the better one does, price]. A “2” on the end of the id is the better one.
export const SLOT={sight:'Sight',barrel:'Barrel',grip:'Grip',edge:'Blade',lining:'Lining'};
export const MOD={
  dot:['sight','Red-dot sight','+1 to hit with guns','+2 to hit with guns',180],
  glass:['sight','Long glass','Guns reach half as far again','Guns reach twice as far, and +1 to hit with guns',160],
  heat:['sight','Heat sight','Low cover doesn’t help them','Low cover doesn’t help them, and +1 to hit with guns',210],
  keen:['sight','Surveyor’s lens','Gun criticals on one number lower','Gun criticals on two numbers lower',280],
  range:['sight','Ranging sight','No trouble at the far end of your range','No trouble at the far end of your range, and +1 to hit with guns',150],
  calm:['sight','Breath sight','+2 to hit with guns if you haven’t moved this turn','+4 to hit with guns if you haven’t moved this turn',200],
  marker:['sight','Marker lamp','Your guns light up whoever they hit: +2 to hit them for two turns','Your guns light up whoever they hit, and +1 to hit with guns',230],
  cold:['barrel','Cold barrel','Whoever your guns hit has 2 less movement next turn','Whoever your guns hit has 4 less movement next turn',180],
  hotb:['barrel','Hot barrel','Gun criticals set people alight','Every hit from your guns sets people alight',260],
  split:['barrel','Splitter','Somebody beside your target takes half as much, once a turn','Somebody beside your target takes half as much, every time',320],
  recoil:['grip','Recoil pad','Heavy guns don’t mind if you’ve moved','Heavy guns don’t mind if you’ve moved, and +2 gun damage',160],
  cellgrip:['grip','Cell grip','+3 Charge. +4 shield instead, if you don’t use Charge','+7 Charge. +10 shield instead, if you don’t use Charge',200],
  lucky:['grip','Lucky ribbon','+1 on every save','+2 on every save',210],
  barbed:['edge','Barbs','Your blade leaves a cut: 3 damage at the start of its next two turns','Your blade leaves a cut: 7 damage at the start of its next two turns',190],
  flat:['edge','A heavy flat','Your blade knocks its target back a tile','Your blade knocks its target back two tiles',170],
  pilot:['edge','Pilot light','Blade criticals set people alight','Every hit with your blade sets people alight',230],
  leech:['edge','Thirsty edge','You get 2 hit points back each time your blade hits','You get 5 hit points back each time your blade hits',260],
  acid:['edge','Etched edge','Each hit with your blade takes 1 off its armor, up to 4','Each hit with your blade takes 1 off its armor, up to 4, and +2 blade damage',280],
  long:['barrel','Long barrel','+2 gun damage','+4 gun damage',220],
  ion:['barrel','Ion choke','+4 gun damage to shields and machines','+9 gun damage to shields and machines',200],
  hush:['barrel','Baffled barrel','+2 Stealth','+4 Stealth, and start fights hidden',170],
  kick:['barrel','Kicker','Guns knock their target back a tile','Guns knock their target back two tiles',240],
  steady:['grip','Close grip','No trouble shooting somebody beside you','No trouble shooting somebody beside you, and +1 armor',150],
  drum:['grip','Drum magazine','You can Suppress with your gun','You can Suppress with your gun, over 5×5',230],
  sling:['grip','Quick sling','+3 to act first','+6 to act first, and +1 movement',140],
  weight:['edge','Weighted hilt','+2 blade damage','+4 blade damage',180],
  hone:['edge','Whetstone, and patience','Blade criticals on one number lower','Blade criticals on two numbers lower',240],
  live:['edge','Live edge','+4 blade damage to shields and machines','+9 blade damage to shields and machines',200],
  plate:['lining','Plate lining','+1 armor','+2 armor',260],
  cell:['lining','Spare shield cell','+5 shield','+12 shield',240],
  pad:['lining','Padding','+1 hit point a level','+2 hit points a level',220],
  woven:['lining','Woven lining','+1 on every save','+2 on every save',230],
  felt:['lining','Felt lining','+3 Stealth','+5 Stealth, and +3 to act first',170],
  fireproof:['lining','Oven lining','You can’t be set alight, and +6 hit points','You can’t be set alight, and +16 hit points',190],
  spring:['lining','Sprung soles','+1 movement','+2 movement',250],
  mesh:['lining','Medic’s mesh','One more medkit','Two more medkits',160]};
export const base=id=>id.replace(/2$/,''),two=id=>/2$/.test(id);
export const isMod=id=>!!MOD[base(id)];
export const slotOf=id=>MOD[base(id)][0];
export const nameOf=id=>MOD[base(id)][1]+(two(id)?', Mark II':'');
export const what=id=>MOD[base(id)][two(id)?3:2];
export const cost=id=>two(id)?MOD[base(id)][4]*3:MOD[base(id)][4];
// Changing the one into the other, at a machine shop
export const raise=id=>two(id)?0:Math.round(MOD[id][4]*1.6);
const DO={range:(w,u,k)=>{w.far=true;if(k>1)w.atk++},calm:(w,u,k)=>{w.still=(w.still||0)+2*k},marker:(w,u,k)=>{w.flare=Math.max(w.flare||0,2);if(k>1)w.atk++},cold:(w,u,k)=>{w.chill=Math.max(w.chill||0,2*k)},hotb:(w,u,k)=>{w.ember=Math.max(w.ember||0,k)},split:(w,u,k)=>{if(w.split!==true)w.split=k>1?true:'once'},recoil:(w,u,k)=>{w.braced=false;if(k>1)w.bonus+=2},barbed:(w,u,k)=>{w.bleed=Math.max(w.bleed||0,k>1?7:3)},flat:(w,u,k)=>{w.push=Math.max(w.push||0,k)},pilot:(w,u,k)=>{w.ember=Math.max(w.ember||0,k)},leech:(w,u,k)=>{w.leech=(w.leech||0)+(k>1?5:2)},acid:(w,u,k)=>{w.acid=1;if(k>1)w.bonus+=2},
  dot:(w,u,k)=>{w.atk+=k},glass:(w,u,k)=>{w.range=w.range.map(r=>Math.round(r*(k>1?2:1.5)));if(k>1)w.atk++},heat:(w,u,k)=>{w.pierce=true;if(k>1)w.atk++},keen:(w,u,k)=>{w.crit=Math.max(15,Math.min(w.crit||20,u.critOn||20)-k)},
  long:(w,u,k)=>{w.bonus+=2*k},ion:(w,u,k)=>{w.ion=(w.ion||0)+(k>1?9:4)},kick:(w,u,k)=>{w.push=Math.max(w.push||0,k)},steady:w=>{w.close=true},drum:w=>{w.suppress=true},
  weight:(w,u,k)=>{w.bonus+=2*k},hone:(w,u,k)=>{w.crit=Math.max(15,Math.min(w.crit||20,u.critOn||20)-k)},live:(w,u,k)=>{w.ion=(w.ion||0)+(k>1?9:4)}};
const every=(u,k)=>{for(const s in u.saves)u.saves[s]+=k};
const SELF={cellgrip:(u,k)=>{if(u.chargeMax)u.charge=u.chargeMax+=k>1?7:3;else u.sp=u.spMax+=k>1?10:4},lucky:every,woven:every,felt:(u,k)=>{u.skill.stealth+=k>1?5:3;if(k>1)u.sling=(u.sling||0)+3},fireproof:(u,k)=>{u.cool=true;u.hp=u.hpMax+=k>1?16:6},spring:(u,k)=>{u.speed+=k},hush:(u,k)=>{u.skill.stealth+=2*k;if(k>1)u.lurk=true},steady:(u,k)=>{if(k>1)u.ac++},drum:(u,k)=>{if(k>1)u.supR=2},sling:(u,k)=>{u.sling=(u.sling||0)+3*k;if(k>1)u.speed++},plate:(u,k)=>{u.ac+=k},cell:(u,k)=>{u.sp=u.spMax+=k>1?12:5},pad:(u,k)=>{u.hp=u.hpMax+=k*u.level},mesh:(u,k)=>{u.kits+=k}};
// fit: {sight:'dot', barrel:'long2', …}
export function fitUp(u,fit={}){for(const s in fit){const id=fit[s];if(!id||!isMod(id)||slotOf(id)!==s)continue;const k=two(id)?2:1,b=base(id);SELF[b]?.(u,k);if(DO[b]&&s!=='lining')for(const w of u.weapons)if(!w.power&&(s==='edge')===!!w.melee){DO[b](w,u,k);(w.mods??=[]).push(id)}}return u}
