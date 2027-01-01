// All tunable numbers live here. Distances are in tiles (1 tile = 5 ft).
export const SKILLS = {
  athletics:'str', acrobatics:'dex', piloting:'dex', sleight:'dex', stealth:'dex',
  engineering:'int', lore:'int', science:'int', systems:'int',
  insight:'wis', medicine:'wis', perception:'wis', survival:'wis',
  deception:'cha', intimidation:'cha', persuasion:'cha',
};
export const WEAPONS = {
  knife:      {name:'Utility knife', dice:'1d4', type:'kinetic', melee:true, finesse:true, simple:true},
  baton:      {name:'Shock baton', dice:'1d6', type:'shock', melee:true, finesse:true, simple:true},
  monoblade:  {name:'Monoblade', dice:'1d8', type:'kinetic', melee:true, finesse:true},
  riftblade:  {name:'Rift blade', dice:'1d8', type:'force', melee:true, finesse:true},
  maul:       {name:'Power maul', dice:'1d12', type:'kinetic', melee:true, twoHanded:true},
  pistol:     {name:'Sidearm', dice:'1d6', type:'kinetic', range:[8,16], close:true, simple:true},
  laspistol:  {name:'Beam pistol', dice:'1d6', type:'thermal', range:[10,20], close:true, simple:true},
  smg:        {name:'Machine pistol', dice:'1d8', type:'kinetic', range:[6,12], close:true},
  carbine:    {name:'Carbine', dice:'1d8', type:'kinetic', range:[14,28], simple:true, twoHanded:true},
  beamrifle:  {name:'Beam rifle', dice:'1d8', type:'thermal', range:[16,32], twoHanded:true},
  arcgun:     {name:'Arc gun', dice:'1d10', type:'shock', range:[8,16], twoHanded:true},
  longrifle:  {name:'Long rifle', dice:'1d12', type:'kinetic', range:[30,60], twoHanded:true, braced:true},
  scattergun: {name:'Scattergun', dice:'2d6', type:'kinetic', range:[4,8], twoHanded:true, heavy:true, close:true},
  // Less common, and somebody’s favorite
  handcannon: {name:'Hand cannon', dice:'1d10', type:'kinetic', range:[6,12], close:true},
  needler:    {name:'Needler', dice:'1d6', type:'kinetic', range:[8,16], close:true, crit:19, note:'Critical on 19 or 20.'},
  burstrifle: {name:'Burst rifle', dice:'2d4', type:'kinetic', range:[12,24], twoHanded:true},
  railrifle:  {name:'Rail rifle', dice:'1d10', type:'kinetic', range:[24,48], twoHanded:true, braced:true, pierce:true, note:'Shoots through low cover.'},
  riftgun:    {name:'Rift carbine', dice:'1d8', type:'force', range:[10,20], twoHanded:true},
  torch:      {name:'Cutting torch', dice:'2d6', type:'thermal', range:[3,6], twoHanded:true, heavy:true, close:true},
  heatknife:  {name:'Heat knife', dice:'1d6', type:'thermal', melee:true, finesse:true, simple:true},
  cutlass:    {name:'Boarding cutlass', dice:'1d8', type:'kinetic', melee:true, finesse:true},
  fork:       {name:'Tuning fork', dice:'1d8', type:'force', melee:true, finesse:true},
  pike:       {name:'Boarding pike', dice:'1d10', type:'kinetic', melee:true, twoHanded:true, crit:19, note:'Critical on 19 or 20.'},
  arcmaul:    {name:'Arc hammer', dice:'1d10', type:'shock', melee:true, twoHanded:true},
  sawnoff:    {name:'Sawn-off', dice:'2d4', type:'kinetic', range:[3,6], close:true, simple:true, pow:1, note:'+1 damage. It doesn’t reach far, and it doesn’t need to.'},
  chatter:    {name:'Chatter gun', dice:'1d6', type:'kinetic', range:[7,14], close:true, suppress:true, note:'Small enough for one hand, and it can Suppress.'},
  flarepistol:{name:'Flare pistol', dice:'1d6', type:'thermal', range:[9,18], close:true, simple:true, flare:2, note:'Whoever it hits is lit up: everybody has +2 to hit them for two turns.'},
  harpoon:    {name:'Harpoon gun', dice:'1d10', type:'kinetic', range:[8,16], twoHanded:true, pull:2, note:'Drags its target two tiles toward you.'},
  chiller:    {name:'Coolant gun', dice:'1d8', type:'force', range:[8,16], twoHanded:true, chill:2, note:'Its target has 2 less movement next turn.'},
  prism:      {name:'Prism rifle', dice:'1d10', type:'thermal', range:[24,48], twoHanded:true, braced:true, note:'A long rifle that runs on light.'},
  shouter:    {name:'Shouter', dice:'2d4', type:'force', range:[5,10], twoHanded:true, heavy:true, close:true, push:1, note:'Knocks its target back a tile.'},
  cable:      {name:'Live cable', dice:'1d6', type:'shock', melee:true, finesse:true, reach:2, note:'Reaches two tiles.'},
  axe:        {name:'Boarding axe', dice:'1d10', type:'kinetic', melee:true, simple:true, ion:2, note:'+2 damage to shields and machines.'},
  gloves:     {name:'Breaker gloves', dice:'1d6', type:'force', melee:true, finesse:true, push:1, note:'Knocks its target back a tile.'},
  sickle:     {name:'Reed sickle', dice:'1d6', type:'kinetic', melee:true, finesse:true, simple:true, bleed:2, note:'Leaves a cut: 2 damage at the start of its next two turns.'},
  autocannon: {name:'Autocannon', dice:'1d12', type:'kinetic', range:[14,28], twoHanded:true, heavy:true, braced:true, suppress:true},
};
// Named weapons found in Act 1. Each is a common weapon with one thing about it that people remember.
// plus: to hit and damage. push: knocks back on a hit unless they pass a Strength save. crit: lowest roll that is a critical. pierce: ignores low cover.
const named=(base,o)=>({...WEAPONS[base],base,...o});
Object.assign(WEAPONS,{
  overseer:  named('carbine',{name:'Maddox’s Carbine', plus:1, note:'+1. Company issue, lovingly kept.'}),
  marrow:    named('smg',{name:'Twin Sevens', crit:19, note:'Critical on 19 or 20.'}),
  goodbye:   named('longrifle',{name:'The Long Goodbye', pierce:true, note:'Shoots through low cover.'}),
  burner:    named('beamrifle',{name:'Slag Burner', dice:'1d10', range:[10,20], note:'Hotter than a beam rifle, and shorter.'}),
  coil:      named('arcgun',{name:'Sweeper Coil', push:1, note:'Knocks its target back a tile.'}),
  notice:    named('scattergun',{name:'Eviction Notice', push:1, note:'Knocks its target back a tile.'}),
  quiet:     named('laspistol',{name:'Quiet Word', plus:1, crit:19, note:'+1. Critical on 19 or 20.'}),
  tooth:     named('maul',{name:'Grinder’s Tooth', push:2, note:'Knocks its target back two tiles.'}),
  harry:     named('monoblade',{name:'Harry’s Knife', crit:19, plus:1, note:'+1. Critical on 19 or 20. It’s been waiting for somebody.'}),
  surveyor:  named('monoblade',{name:'Amsel’s Edge', plus:1, note:'+1. Made for cutting cable.'}),
  // From Tikk’s children, who’ve set up shop on nearly every world there is
  lamplight: named('beamrifle',{name:'Lamplighter', plus:1, pierce:true, note:'+1. Finds its way through low cover.'}),
  opinion:   named('laspistol',{name:'Second Opinion', plus:2, note:'+2. For when you’re right.'}),
  lowtide:   named('scattergun',{name:'Low Tide', plus:1, range:[6,12], push:1, note:'+1. Reaches further than it should. Knocks its target back a tile.'}),
  iceaxe:    named('maul',{name:'Good Morning', plus:2, push:1, note:'+2. A Tern ice-breaker. Knocks its target back a tile.'}),
  metronome: named('smg',{name:'Metronome', plus:2, crit:19, note:'+2. Critical on 19 or 20.'}),
  psalter:   named('arcgun',{name:'Choir Practice', plus:2, note:'+2. It hums a chord before it goes off.'}),
  paperknife:named('monoblade',{name:'Paper Knife', plus:2, crit:19, note:'+2. Critical on 19 or 20. For opening letters.'}),
  neighbor:  named('longrifle',{name:'Quiet Neighbor', plus:2, crit:19, pierce:true, note:'+2. Critical on 19 or 20, and shoots through low cover.'}),
  wabash:    named('carbine',{name:'The Wabash Special', plus:3, note:'+3. Never been late.'}),
  // Things that turn up. Each of them belonged to somebody.
  lastorders:named('handcannon',{name:'Last Orders', plus:1, push:1, note:'+1. Knocks its target back a tile. It hung behind a bar.'}),
  seamstress:named('needler',{name:'The Seamstress', plus:1, crit:18, note:'+1. Critical on 18 or better. Very small, neat holes.'}),
  chorus:    named('burstrifle',{name:'Second Verse', plus:1, dice:'2d6', note:'+1. Two at a time, and never quite together.'}),
  plumbline: named('railrifle',{name:'Plumb Line', plus:2, note:'+2. Shoots through low cover. A surveyor built it, to settle an argument.'}),
  lullaby:   named('riftgun',{name:'Lullaby', plus:1, push:1, note:'+1. Knocks its target back a tile. It’s quiet about it.'}),
  baker:     named('torch',{name:'The Baker’s Friend', plus:1, range:[4,8], note:'+1. Reaches further than a torch ought to.'}),
  toast:     named('heatknife',{name:'Toast', plus:2, note:'+2. It’s also very good at toast.'}),
  captains:  named('cutlass',{name:'Captain’s Privilege', plus:2, crit:19, note:'+2. Critical on 19 or 20. For weddings, mostly.'}),
  middlec:   named('fork',{name:'Middle C', plus:2, push:1, note:'+2. Knocks its target back a tile, and it’s in tune.'}),
  gatepost:  named('pike',{name:'The Gatepost', plus:2, crit:18, note:'+2. Critical on 18 or better. Nobody ever got past the man who held it.'}),
  doorbell:  named('arcmaul',{name:'The Doorbell', plus:2, push:1, note:'+2. Knocks its target back a tile. Somebody always answers.'}),
  oldmoney:  named('laspistol',{name:'Old Money', plus:3, crit:19, note:'+3. Critical on 19 or 20. Gold, all of it, and it still works.'}),
  grandfather:named('sawnoff',{name:'Grandfather', plus:1, push:1, note:'+1 to hit, +2 damage. Knocks its target back a tile. It’s older than the station.'}),
  gossip:    named('chatter',{name:'The Gossip', plus:2, crit:19, note:'+2. Critical on 19 or 20, and it can Suppress. It never stops.'}),
  birthday:  named('flarepistol',{name:'Many Happy Returns', plus:2, ember:1, note:'+2. Lights its target up, and a critical sets them alight.'}),
  whaler:    named('harpoon',{name:'The One That Didn’t', plus:2, pull:3, note:'+2. Drags its target three tiles toward you. Get away, that is.'}),
  february:  named('chiller',{name:'February', plus:2, chill:4, note:'+2. Its target has 4 less movement next turn.'}),
  noon:      named('prism',{name:'High Noon', plus:2, crit:19, note:'+2. Critical on 19 or 20. It’s always noon, at the other end.'}),
  headmistress:named('shouter',{name:'The Headmistress', plus:2, push:2, note:'+2. Knocks its target back two tiles. They usually apologize.'}),
  rope:      named('cable',{name:'Enough Rope', plus:2, reach:2, crit:19, note:'+2. Critical on 19 or 20. Reaches two tiles.'}),
  kindling:  named('axe',{name:'Kindling', plus:2, ember:2, note:'+2. +2 more to shields and machines, and it sets whoever it hits alight.'}),
  handshake: named('gloves',{name:'A Firm Handshake', plus:2, push:2, note:'+2. Knocks its target back two tiles.'}),
  harvest:   named('sickle',{name:'Late Harvest', plus:2, bleed:5, note:'+2. Leaves a cut: 5 damage at the start of its next two turns.'}),
  inkwell:   named('needler',{name:'Red Ink', plus:2, bleed:4, note:'+2. Critical on 19 or 20. Leaves a cut: 4 damage at the start of its next two turns.'}),
  tollgate:  named('scattergun',{name:'Exact Change', plus:2, split:true, note:'+2. Somebody beside your target takes half as much.'}),
  forecast:  named('carbine',{name:'Partly Cloudy', plus:2, chill:2, flare:2, note:'+2. Its target has 2 less movement next turn, and is lit up.'}),
  apology:   named('railrifle',{name:'A Written Apology', plus:3, crit:19, note:'+3. Critical on 19 or 20. Shoots through low cover. It arrives before you’ve said sorry.'}),
  hymn:      named('fork',{name:'Evensong', plus:2, leech:3, note:'+2. You get 3 hit points back each time it hits.'}),
  spoon:     named('baton',{name:'The Wooden Spoon', plus:3, crit:19, note:'+3. Critical on 19 or 20. It’s aluminum. Nobody’s ever dared to say so.'}),
  quarterstaff:named('pike',{name:'Curtain Rail', plus:1, push:1, note:'+1. Critical on 19 or 20. Knocks its target back a tile. The curtain’s still on it.'}),
  thunder:   named('beamrifle',{name:'Weather', dice:'1d10', plus:2, note:'+2. A wide, bright beam. You’ll feel it coming.'}),
});
export const ARMOR = {
  flightsuit:{name:'Flight suit', base:11, dexMax:9, tier:'light'},
  weave:     {name:'Weave vest', base:12, dexMax:9, tier:'light'},
  composite: {name:'Composite', base:14, dexMax:2, tier:'medium'},
  assault:   {name:'Assault plate', base:16, dexMax:0, tier:'heavy', str:13, loud:true},
  scoutshell:{name:'Scout shell', base:11, dexMax:9, tier:'light', fast:1, quiet:1, note:'+1 movement, +1 Stealth.'},
  voidsuit:  {name:'Vacuum suit', base:13, dexMax:4, tier:'medium'},
  marineplate:{name:'Marine plate', base:15, dexMax:1, tier:'heavy', str:13},
  exoframe:  {name:'Exo frame', base:16, dexMax:0, tier:'heavy', str:15, loud:true, fast:1, note:'+1 movement. It does some of the walking.'},
  quilted:   {name:'Quilted jacket', base:12, dexMax:9, tier:'light', x:{hp:5}, note:'+5 hit points.'},
  mirrorweave:{name:'Mirror weave', base:11, dexMax:9, tier:'light', x:{sp:6}, note:'+6 shield.'},
  saltsuit:  {name:'Salt suit', base:13, dexMax:2, tier:'medium', x:{save:1}, note:'+1 on every save. Made for people who work beside the sea.'},
  siege:     {name:'Siege plate', base:17, dexMax:0, tier:'heavy', str:15, loud:true},
};
// Armor found or bought in Act 1. plus: armor points on top. quiet: a bonus to Stealth. fast: extra movement.
const suit=(base,o)=>({...ARMOR[base],base:ARMOR[base].base,like:base,...o});
Object.assign(ARMOR,{
  coat:    suit('weave',{name:'Smuggler’s Coat', plus:1, quiet:2, note:'+1 armor, +2 Stealth. Eleven pockets. One of them is a secret.'}),
  runner:  suit('weave',{name:'Parcel Runner’s Vest', fast:1, note:'+1 movement. Pia swears by hers.'}),
  polecoat:suit('composite',{name:'Harry’s Good Jacket', plus:1, fast:1, note:'+1 armor, +1 movement. There’s a crust in the pocket.'}),
  veil:    suit('weave',{name:'Beekeeper’s Coat', plus:2, note:'+2 armor. It’s white, and it hums a little.'}),
  lampcoat:suit('composite',{name:'Lamplighter’s Oilskin', plus:2, quiet:1, note:'+2 armor, +1 Stealth. It smells of the mere.'}),
  harness: suit('composite',{name:'Rescue Harness', plus:1, note:'+1 armor. Rated to hold two people.'}),
  survey:  suit('composite',{name:'Survey Shell', fast:1, note:'+1 movement. Light, and nearly airtight.'}),
  bulkhead:suit('siege',{name:'Bulkhead Plate', plus:1, note:'+1 armor. It used to be a door.'}),
  parka:   suit('composite',{name:'Tern Parka', plus:2, fast:1, note:'+2 armor, +1 movement. Somebody’s sewn a name in it.'}),
  habit:   suit('weave',{name:'Gardener’s Habit', plus:3, quiet:2, note:'+3 armor, +2 Stealth. It was brown to begin with.'}),
  tailcoat:suit('weave',{name:'Second-Best Tailcoat', plus:2, note:'+2 armor. Woven steel, and good lapels.'}),
  shadow:  suit('scoutshell',{name:'Nobody’s Coat', plus:2, quiet:4, note:'+2 armor, +1 movement, +4 Stealth. You keep forgetting that you’re wearing it.'}),
  diver:   suit('voidsuit',{name:'Salvage Diver’s Suit', plus:2, note:'+2 armor. Somebody’s painted a fish on the helmet.'}),
  parade:  suit('marineplate',{name:'Parade Dress', plus:2, note:'+2 armor. Polished by somebody who was told to.'}),
  walker:  suit('exoframe',{name:'The Long Walk Home', plus:2, fast:2, note:'+2 armor, +2 movement. It knows the way.'}),
  patchwork:suit('quilted',{name:'Everybody’s Quilt', plus:2, x:{hp:14,save:1}, note:'+2 armor, +14 hit points, +1 on every save. Eleven people had a hand in it.'}),
  chandelier:suit('mirrorweave',{name:'Chandelier Coat', plus:2, x:{sp:14}, note:'+2 armor, +14 shield. You can’t sneak in it. You can’t do anything quietly in it.'}),
  tidewater:suit('saltsuit',{name:'High Water', plus:2, x:{save:2,sp:6}, note:'+2 armor, +6 shield, +2 on every save.'}),
  oven:    suit('assault',{name:'The Oven Door', plus:2, x:{cool:true,hp:10}, note:'+2 armor, +10 hit points, and you can’t be set alight.'}),
  overalls:suit('composite',{name:'Doris’s Overalls', plus:2, x:{kits:1,skill:{engineering:4}}, note:'+2 armor, one more medkit, +4 Engineering. Her name’s on the pocket.'}),
  greatcoat:suit('weave',{name:'Admiral’s Greatcoat', plus:3, x:{skill:{persuasion:3,intimidation:3}}, note:'+3 armor, +3 Persuasion and Intimidation. The admiral’s not using it.'}),
  icebreaker:suit('siege',{name:'Hull Plate', plus:2, fast:1, note:'+2 armor, +1 movement. Off a ship that didn’t need it any more.'}),
});
// Thrown things. Everybody shares one bag of them.
export const GRENADES = {
  frag: {name:'Blast charge', type:'thermal', save:'dex', radius:1, range:8, knock:true, note:'Thermal damage, and throws people a tile'},
  cryo: {name:'Cold charge', type:'force', save:'con', radius:1, range:8, half:true, pin:true, note:'Half damage, and freezes them in place'},
  flash:{name:'Flash charge', type:'force', save:'con', radius:2, range:8, none:true, daze:true, note:'No damage. Everybody caught in it has trouble hitting anything for two turns'},
  fire: {name:'Burner charge', type:'thermal', save:'dex', radius:1, range:8, half:true, burn:true, note:'Half damage, and sets them alight'},
  pull: {name:'Rift charge', type:'force', save:'str', radius:2, range:8, half:true, pull:true, note:'Half damage, and drags everybody into the middle'},
  breach:{name:'Breaching charge', type:'thermal', save:'dex', radius:1, range:4, heavy:true, knock:true, note:'Twice the dice of a blast charge. You can’t throw it far'},
  dust: {name:'Dust charge', type:'force', save:'con', radius:2, range:10, none:true, lit:true, note:'No damage. Lights up everybody it lands on: +2 to hit them for three turns, and they can’t hide'},
  haze: {name:'Smoke canister', type:'force', save:'con', radius:2, range:8, none:true, haze:true, note:'No damage. Everybody on your side who’s standing in it is hidden'},
  jacks:{name:'Bag of jacks', type:'kinetic', save:'dex', radius:1, range:8, none:true, jacks:true, note:'Small mines, on up to four free tiles: 2d6 to whoever treads on one'},
  stick:{name:'Paste charge', type:'force', save:'str', radius:2, range:8, none:true, pin:true, note:'No damage. Glues everybody it lands on to the spot'},
  spike:{name:'Spike charge', type:'shock', save:'dex', radius:2, range:8, note:'Shock. Strips shields and breaks machines'},
};
// What things cost, in marks
export const PRICE = {dust:35, haze:55, jacks:45, stick:55, grandfather:300, gossip:480, birthday:420, whaler:460, february:470, noon:620, headmistress:520, rope:500, kindling:540, handshake:440, harvest:460, inkwell:500, tollgate:560, forecast:540, apology:880, hymn:640, spoon:720, quarterstaff:320, patchwork:560, chandelier:540, tidewater:600, oven:520, overalls:480, greatcoat:680, medkit:40, ration:70, frag:35, cryo:35, spike:45, flash:35, fire:45, pull:55, breach:75, lastorders:260, seamstress:300, chorus:340, plumbline:520, lullaby:320, baker:360, toast:300, captains:480, middlec:460, gatepost:560, doorbell:540, oldmoney:720, tailcoat:360, shadow:560, diver:380, parade:460, walker:680, coat:160, runner:140, harness:170, survey:150, bulkhead:190, quiet:150, marrow:180, burner:170, surveyor:140, lamplight:380, opinion:340, lowtide:420, iceaxe:440, metronome:560, psalter:560, paperknife:520, neighbor:680, wabash:760, thunder:760, parka:460, habit:620, icebreaker:640};
export const GOODS = {medkit:['Medkit','Goes to whoever has fewest'], ration:['Hot meal','One more breather, once']};
export const SHIELDS = {
  none:{name:'None', max:0, rec:0}, light:{name:'Light emitter', max:4, rec:2},
  standard:{name:'Standard emitter', max:8, rec:4}, heavy:{name:'Heavy emitter', max:12, rec:4},
  fleet:{name:'Fleet emitter', max:24, rec:8}, aegis:{name:'Aegis emitter', max:40, rec:12},
};
export const CLASSES = {
  vanguard:   {name:'Vanguard', die:10, saves:['str','con'], armor:['light','medium','heavy']},
  infiltrator:{name:'Infiltrator', die:8, saves:['dex','int'], armor:['light']},
  fieldtech:  {name:'Fieldtech', die:8, saves:['con','int'], armor:['light','medium'], power:'int'},
  adept:      {name:'Adept', die:10, saves:['wis','cha'], armor:['light'], power:'wis'},
  pathfinder: {name:'Pathfinder', die:8, saves:['dex','wis'], armor:['light','medium']},
  keeper:     {name:'Keeper', die:10, saves:['con','wis'], armor:['light','medium','heavy']},
  marshal:    {name:'Marshal', die:8, saves:['wis','cha'], armor:['light','medium']},
  riftblade:  {name:'Riftblade', die:10, saves:['dex','wis'], armor:['light','medium'], charge:true},
};
export const POWERS = {
  arcbolt: {name:'Arc Bolt', list:'tech', tier:0, cost:0, cast:'action', range:12},
  patch:   {name:'Patch', list:'tech', tier:1, cost:1, cast:'bonus', range:6, heal:'1d4'},
  recharge:{name:'Shield Boost', list:'tech', tier:1, cost:1, cast:'bonus', range:6, shield:'1d8'},
  jam:     {name:'Jam', list:'tech', tier:1, cost:1, cast:'action', range:12, save:'int'},
  emp:     {name:'EMP Burst', list:'tech', tier:2, cost:2, cast:'action', range:12, radius:2, dice:'3d8', type:'shock', save:'dex'},
  drone:   {name:'Sentry Drone', list:'tech', tier:2, cost:2, cast:'bonus', range:12, dice:'1d8', type:'thermal', sustained:true},
  plasma:  {name:'Plasma Charge', list:'tech', tier:3, cost:3, cast:'action', range:16, radius:3, dice:'6d6', type:'thermal', save:'dex'},
  swarm:   {name:'Repair Swarm', list:'tech', tier:4, cost:4, cast:'action', range:6, heal:'4d8'},
  lance:   {name:'Solar Lance', list:'tech', tier:5, cost:5, cast:'action', range:30, radius:2, dice:'14d6', type:'thermal', save:'dex'},
  pulse:   {name:'Pulse', list:'gift', tier:0, cost:0, cast:'action', range:10, dice:'1d8', type:'force'},
  steady:  {name:'Steady', list:'gift', tier:1, cost:1, cast:'action', range:6, sustained:true},
  shove:   {name:'Shove', list:'gift', tier:1, cost:1, cast:'action', range:6, dice:'2d8', type:'force', save:'str'},
  ward:    {name:'Ward', list:'gift', tier:1, cost:1, cast:'reaction'},
  hold:    {name:'Hold', list:'gift', tier:2, cost:2, cast:'action', range:10, save:'wis', sustained:true, livingOnly:true},
  well:    {name:'Gravity Well', list:'gift', tier:3, cost:3, cast:'action', range:12, radius:3, dice:'5d6', type:'force', save:'str'},
  sunder:  {name:'Sunder', list:'gift', tier:4, cost:4, cast:'action', range:12, dice:'8d8', type:'force', save:'str'},
  still:   {name:'Stillness', list:'gift', tier:5, cost:5, cast:'action', range:12, radius:3, save:'wis', sustained:true, livingOnly:true},
};
const w=(id,atk,bonus,extra={})=>({...WEAPONS[id],...extra,id,atk,bonus});
export const ENEMIES = {
  thug:    {name:'Dock Thug', hp:9, ac:12, speed:6, mods:{str:1,dex:1,con:1,int:0,wis:0,cha:0}, weapons:[w('pistol',3,1),w('knife',3,1)]},
  raider:  {name:'Raider', hp:13, ac:13, speed:6, mods:{str:1,dex:2,con:1,int:0,wis:0,cha:0}, weapons:[w('carbine',4,2)]},
  drone:   {name:'Security Drone', hp:12, ac:14, speed:7, machine:true, mods:{str:0,dex:2,con:1,int:-2,wis:0,cha:-4}, weapons:[w('laspistol',4,2)]},
  stalker: {name:'Void Stalker', hp:24, ac:13, speed:8, rush:true, mods:{str:3,dex:2,con:2,int:-3,wis:1,cha:-2}, weapons:[{id:'claws',name:'Claws',dice:'1d8',type:'kinetic',melee:true,atk:5,bonus:3}]},
  trooper: {name:'Shield Trooper', hp:20, ac:15, sp:8, rec:4, speed:6, mods:{str:2,dex:2,con:2,int:0,wis:1,cha:0}, weapons:[w('beamrifle',4,2)]},
  gunner:  {name:'Gunner', hp:27, ac:14, speed:5, mods:{str:3,dex:1,con:2,int:0,wis:0,cha:0}, weapons:[w('autocannon',5,3)]},
  enforcer:{name:'Enforcer', hp:52, ac:15, sp:8, rec:4, speed:6, rush:true, attacks:2, mods:{str:4,dex:1,con:3,int:0,wis:1,cha:1}, weapons:[w('maul',6,4),w('pistol',4,1)]},
  rogue:   {name:'Rogue Adept', hp:44, ac:14, sp:8, rec:4, speed:6, attacks:2, mods:{str:0,dex:3,con:2,int:1,wis:4,cha:2}, weapons:[{id:'pulse',name:'Pulse',dice:'2d6',type:'force',range:[10,10],atk:6,bonus:3,close:true}]},
  burner:  {name:'Burner', hp:30, ac:13, sp:4, rec:2, speed:5, role:'burn', mods:{str:2,dex:1,con:3,int:0,wis:0,cha:0}, weapons:[{id:'flamer',name:'Flamethrower',dice:'1d10',type:'thermal',range:[4,4],close:true,atk:4,bonus:2}]},
  turret:  {name:'Turret', hp:22, ac:15, sp:6, rec:3, speed:0, machine:true, mods:{str:3,dex:1,con:3,int:-4,wis:1,cha:-4}, weapons:[{id:'twin',name:'Twin guns',dice:'2d6',type:'kinetic',range:[14,24],close:true,atk:5,bonus:2}]},
  mender:  {name:'Mender', hp:18, ac:14, sp:8, rec:4, speed:6, role:'mend', mods:{str:0,dex:2,con:1,int:2,wis:2,cha:0}, weapons:[w('laspistol',4,2)]},
  spotter: {name:'Spotter', hp:15, ac:13, speed:6, role:'spot', pb:2, markDice:1, path:'spotter', mods:{str:0,dex:3,con:1,int:0,wis:2,cha:0}, weapons:[w('longrifle',5,3)]},
  walker:  {name:'Siege Walker', hp:95, ac:17, speed:5, attacks:2, machine:true, mods:{str:5,dex:-1,con:4,int:-3,wis:1,cha:-4}, weapons:[{id:'cannon',name:'Twin cannon',dice:'2d8',type:'kinetic',range:[16,32],atk:7,bonus:4},{id:'stomp',name:'Stomp',dice:'2d8',type:'kinetic',melee:true,atk:7,bonus:5}]},
};
// People and things who’ve turned up since. from: whoever they stand in for, which is also how they dress. since: the level they start turning up at.
const m=(s,d,c,i,q,h)=>({str:s,dex:d,con:c,int:i,wis:q,cha:h});
export const NEWER={
  bulwark: {name:'Bulwark', since:4, from:['trooper','thug'], hp:34, ac:14, speed:5, role:'wall', brave:true, mods:m(3,0,3,0,1,0), weapons:[w('pistol',5,3),w('baton',6,4)]},
  hound:   {name:'Hound', since:3, from:['drone'], hp:14, ac:14, speed:9, machine:true, rush:true, trick:'pounce', mods:m(2,3,1,-3,1,-4), weapons:[{id:'bite',name:'Clamp',dice:'1d8',type:'kinetic',melee:true,atk:5,bonus:2}]},
  roller:  {name:'Roller', since:4, from:['drone'], hp:17, ac:14, speed:9, machine:true, rush:true, role:'boom', mods:m(0,2,1,-4,0,-4), weapons:[{id:'prod',name:'Prod',dice:'1d4',type:'shock',melee:true,atk:4,bonus:1}]},
  cutthroat:{name:'Cutthroat', since:5, from:['raider','thug'], hp:17, ac:14, speed:8, role:'cut', lurk:true, rush:true, mods:m(1,4,1,0,1,0), weapons:[w('monoblade',5,4),w('pistol',4,2)]},
  lobber:  {name:'Lobber', since:6, from:['gunner','raider'], hp:20, ac:12, speed:5, role:'lob', mods:m(2,1,2,0,1,0), weapons:[w('pistol',4,1)]},
  tender:  {name:'Tender', since:7, from:['drone'], hp:15, ac:14, sp:4, rec:2, speed:7, machine:true, role:'mend', mods:m(0,2,1,2,1,-4), weapons:[{id:'arc',name:'Weld spark',dice:'1d6',type:'shock',range:[8,8],close:true,atk:4,bonus:1}]},
  gnats:   {name:'Gnats', since:7, from:['drone'], hp:15, ac:11, speed:8, machine:true, rush:true, thick:true, mods:m(-2,4,0,-4,1,-4), weapons:[{id:'sting',name:'Stings',dice:'1d6',type:'shock',melee:true,atk:6,bonus:1}], attacks:2},
  damper:  {name:'Damper', since:8, from:['trooper','mender'], hp:20, ac:14, sp:6, rec:3, speed:6, role:'damp', mods:m(0,1,1,3,2,0), weapons:[w('laspistol',4,2)]},
  pylon:   {name:'Field pylon', since:8, from:['drone','turret'], hp:26, ac:14, speed:0, machine:true, role:'pylon', mods:m(2,-2,3,-4,0,-4), weapons:[]},
  fencer:  {name:'Fencer', since:9, from:['raider','trooper'], hp:26, ac:15, speed:7, rush:true, attacks:2, path:'duelist', mods:m(1,4,1,0,1,2), weapons:[w('cutlass',5,2),w('pistol',4,1)]},
  handler: {name:'Handler', since:9, from:['raider'], hp:18, ac:13, speed:6, role:'dogs', mods:m(1,2,1,0,2,2), weapons:[w('carbine',4,2)]},
  binder:  {name:'Binder', since:11, from:['mender','trooper'], hp:22, ac:13, sp:8, rec:4, speed:6, role:'bind', mods:m(0,1,1,1,4,2), weapons:[{id:'pulse',name:'Pulse',dice:'1d8',type:'force',range:[10,10],atk:5,bonus:2,close:true,power:true}]},
  loader:  {name:'Loader', since:11, from:['drone','turret'], hp:46, ac:14, speed:6, machine:true, rush:true, role:'throw', mods:m(5,-1,4,-3,0,-4), weapons:[{id:'claw',name:'Clamp and throw',dice:'2d6',type:'kinetic',melee:true,atk:6,bonus:3,push:3}]}};
Object.assign(ENEMIES,NEWER);
// One clear gain per level, in a three-beat rhythm after level 1:
// 2,5,8,11,14,17,20 class feature | 3,6,9,12,15,18 talent (the first is your Path) | 4,7,10,13,16,19 ability increase
export const beat=l=>l===1?'start':l%3===2?'feature':l%3===0?'talent':'ability';
export const maxTier=l=>l>=17?5:l>=11?4:l>=5?3:l>=3?2:1;
// Enemy ranks keep the same Threat score. The budget table assumes the rank that matches the party's level.
export const RANKS=[null,{name:'',hp:1,atk:0,ac:0,dice:0,dmg:0,sp:1,save:0},{name:'Veteran',hp:1.8,atk:2,ac:1,dice:1,dmg:2,sp:2,save:1},{name:'Elite',hp:3.3,atk:5,ac:2,dice:2,dmg:5,sp:3.5,save:2},{name:'Apex',hp:5.6,atk:7,ac:3,dice:3,dmg:8,sp:5,save:4}];
export const rankFor=l=>Math.min(4,Math.ceil(l/5));
// Talents with number effects. The rulebook lists the full set.
export const TALENTS={tough:{name:'Tough'},marksman:{name:'Sharpshooter'},critical:{name:'Killer Instinct'},tuner:{name:'Shield Tuner'},reserves:{name:'Deep Reserves'},swift:{name:'Swift'}};
// Threat comes from thousands of simulated fights (npm run sim). Change an enemy, then re-check its score.
export const THREAT = {thug:1, raider:2, drone:2, stalker:4, trooper:4, gunner:4, enforcer:12, rogue:14, walker:20, burner:5, mender:4, spotter:4, turret:4,
  bulwark:3, hound:2, roller:2, cutthroat:3, lobber:2, tender:2, gnats:5, damper:3, pylon:3, fencer:7, handler:3, binder:3, loader:6};
export const BUDGET = {1:[10,14,18], 2:[14,18,22], 3:[22,26,30], 4:[26,30,38], 5:[48,60,74],
  6:[24,32,40], 7:[26,36,42], 8:[28,38,48], 9:[36,48,60], 10:[48,60,80], // Veteran enemies
  11:[34,42,56], 12:[36,48,56], 13:[40,52,64], 14:[44,52,72], 15:[48,62,80], // Elite
  16:[30,40,50], 17:[36,46,58], 18:[38,48,64], 19:[40,52,70], 20:[44,58,72]}; // Apex
 // normal, hard, deadly
// A few of the ones with names do something that nothing else does. [the trick (engine.js), what it says, other numbers]
export const ODD={};
for(const[k,odd,say,more]of[
  ['marrow','seven','A roll of seven is a critical as well.'],['quiet','alone','4 more damage to anybody with nobody beside them.'],['paperknife','fresh','5 more damage to anybody who hasn’t been hurt yet.'],
  ['opinion','again','If you miss, your next shot with it is at +5.'],['neighbor','stay','If you were hidden, and it finishes somebody, then you still are.'],['wabash','early','6 more damage in the first round.'],
  ['psalter','verse','Every hit in a row does 2 more damage than the last, up to 8.'],['chorus','echo','Every other hit does 5 more damage.'],['plumbline','argue','It does 4 damage when it misses.'],
  ['noon','far','6 more damage from further than eight tiles.'],['gossip','crowd','2 more damage for everybody standing beside its target, up to 6.'],['toast','warm','If it finishes somebody, you and anybody beside you get 5 hit points back.'],
  ['middlec','tune','+3 to hit anybody who’s got one of your friends beside them.'],['spoon','scold','Whoever it hits can’t react until their next turn.'],['captains','vow','6 more damage while one of you is down.'],
  ['overseer','rank','5 more damage to whoever’s in charge.'],['goodbye','parting','5 more damage to anybody who’s below half.'],['coil','crowd','2 more damage for everybody standing beside its target, up to 6.'],['notice','many','1 more damage for each of them that’s left, up to 5.'],
  ['tooth','big','5 more damage to machines, and to anybody a lot bigger than you.'],['lowtide','tide','7 more damage every third round.'],['iceaxe','dawn','The first hit of the day does 8 more damage.'],['metronome','beat','5 more damage in every second round.'],
  ['lastorders','last','8 more damage to the last one standing.'],['seamstress','stitch','Each hit on the same person does 2 more damage than the one before, up to 8.'],['lullaby','fresh','5 more damage to anybody who hasn’t been hurt yet.'],['gatepost','gate','5 more damage if you haven’t moved.'],
  ['doorbell','scold','Whoever it hits can’t react until their next turn.'],['oldmoney','tip','6 more damage to anybody with a full shield.'],['grandfather','near','6 more damage to anybody right in front of you.'],['headmistress','scold','Whoever it hits can’t react until their next turn.'],
  ['handshake','friendly','4 more damage if one of your friends is beside them.'],['quarterstaff','ringed','6 more damage while there are two or more of them round you.'],['apology','late','6 more damage from the fourth round on.'],['rope','stuck','6 more damage to anybody who’s held, slowed down or lit up.'],['harry','owed','6 more damage while you’re below half.'],
  ['surveyor','','+3 more to shields and machines.',{ion:3}],['lamplight','','Lights its target up.',{flare:1}],['burner','','A critical sets its target alight.',{ember:1}],['thunder','','Somebody beside your target takes half as much, once a turn.',{split:'once'}]]){
  const w=WEAPONS[k];if(!w)throw new Error('No weapon '+k);if(odd){w.odd=odd;ODD[k]=say}Object.assign(w,more||{});w.note=w.note.replace(' For when you’re right.','').replace(' Made for cutting cable.','').replace(' For opening letters.','')+' '+say}
