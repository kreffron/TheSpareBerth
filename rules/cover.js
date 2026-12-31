// Fights that want a plan. While somebody's looking after the one you want, hitting them does about half as much.
// [who's looked after, by whom, what it says when you look at them, where (if it's only in one place)]
export const LINK=[
  ['Bailiff Chief',/Bailiff’s Medic/,'The medic’s patching him up as fast as you can hit him. Deal with the medic first.'],
  ['Marine Sergeant',/Marine Medic/,'There’s a medic behind her with a shield pack. While that’s running, you’re only scratching the paint.'],
  ['Landfall Captain Voll',/Landfall Medic/,'His medic’s got a hand on his collar and a needle in the other one. Voll won’t go down while she’s standing.'],
  ['Cordon Proctor Chief',/Cordon Orderly/,'The orderly’s got him wired up to something. Deal with the orderly first.'],
  ['Masked Order Captain',/Order Drone/,'Those drones are holding a screen in front of the captain. It takes both of them down to get through it.',/^lanes$/],
  ['Masked Colonel',/Masked Medic/,'Somebody’s keeping the Colonel on his feet. It’s the one with the bag.'],
  ['Masked Handler',/School Nurse/,'The nurse has got a screen up. The handler’s standing behind it.'],
  ['Continuance Sergeant',/Continuance Medic/,'The medic’s holding a screen over the sergeant. Put the medic down.',/^river$/],
  ['The Ship-Lifter',/Continuance Captain/,'It’s built to lift ships, and it doesn’t notice you. Somebody’s driving it, though, from over there.'],
  ['Wrecker Chief',/Wrecker.*Medic|Wrecker Mate|Wrecker Lookout/,'His lookout’s up on the rocks, telling him which way to duck. Deal with the lookout first.'],
  ['Mr. Stubbs, from Dray',/Company Drone/,'There’s a drone in front of him, holding a screen up. Deal with the drone first.'],
  ['Professor Quell',/for heat|stopping noises/,'He’s standing behind two of his machines. Turn those off first.'],
  ['House Captain',/House Doctor/,'The doctor’s got him back on his feet twice already. See to the doctor first.'],
  ['Man With a Script',/Wrecker Medic/,'The medic’s right behind him with a shield pack. She isn’t in the script. Deal with her first.'],
  ['Big Olwen',/Susan|The Small One/,'Susan and the Small One won’t let anybody near her. You’ll have to get past them.'],
  ['Landfall Jonas',/Landfall Hat [12]$/,'Two of them have stepped in front of him. He didn’t ask them to.'],
  ['Captain Merrily Hogg',/Pirate’s mate/,'Her mate’s holding a table in front of her. Get past him first.'],
  ['Masked Order Captain',/Masked Spotter/,'The spotter’s calling out every shot before you’ve made it. Put the spotter down first.',/^(arrivals|long)$/],
  ['House Blade Oren',/Annath Physician/,'His physician’s with him. She’s been keeping people like him upright for thirty years.'],
  ['The Night Nurse',/Drip Stand/,'She’s plugged into the drip stand, and it keeps on topping her up.'],
  ['The Bear',/Survey Drone/,'The survey drones are mending it as fast as you can hit it.'],
  ['The Old Plow',/Marker Drone/,'The marker drone’s holding a screen in front of the blade. Put the drone out first.'],
  ['The Digger',/Gaff Drone/,'The drones are holding a screen up in front of it. It takes both of them down to get through.'],
  ['The Digger’s Right Hand',/Left Hand/,'The left hand’s holding a girder in front of the right one. It’s got to be the left one first.'],
  ['Masked Breaker',/Masked Medic/,'The medic’s got a line into his suit. While she’s standing, he isn’t going down.',/^prom$/]];
// More of them, from somewhere else. [place, somebody who's in the fight, the round they come in, who comes, what you're told at the start]
// They come in behind whoever's furthest from you, so the room you've just made for yourselves doesn't last.
export const MORE=[
  [/^prom$/,/^Masked Breaker/,3,[['raider','Masked Climber 7'],['trooper','Masked Trooper 7'],['gunner','Masked Gunner 7']],'There are more of them outside, on the glass. They’ll be in by the third round.'],
  [/^kettle$/,/^Bailiff Boilerman/,3,[['trooper','Bailiff 7'],['burner','Bailiff Boilerman 7']],'You can hear the rest of them on the ladder.'],
  [/^post$/,/^Freight Cutter/,3,[['raider','Freight Hand 7'],['trooper','Freight Hand 8'],['gunner','Ship’s Gunner 7']],'Their ship’s still got its door open. There’ll be more of them by the third round.'],
  [/^skerry$/,/^Bailiff’s Driver/,3,[['trooper','Bailiff 7'],['raider','Bailiff’s Driver 7']],'There’s a second sledge coming up the hill.'],
  [/^strand$/,/^Bailiff’s Lookout/,3,[['trooper','Bailiff 7'],['burner','Bailiff with a torch 7']],'The lookout’s waving to somebody.'],
  [/^mile$/,/^Ice Hunter/,2,[['stalker','Ice Hunter 7','icehunter'],['stalker','Ice Hunter 8','icehunter']],'Two of the drifts behind them are still breathing.'],
  [/^mile$/,/^Bailiff Collector/,3,[['trooper','Bailiff 7'],['spotter','Bailiff’s Lookout 7']],'They left somebody with the sledge, and he’s heard you.'],
  [/^mile$/,/^The Old Plow/,3,[['stalker','Grit Spreader 7'],['drone','Marker Drone 7']],'There’s more of the convoy coming along behind.'],
  [/^seabed$/,/^The Trawler/,2,[['drone','Net Drone 7'],['stalker','Gaff Drone 7']],'It’s let its other net down. That’ll be here in a minute.'],
  [/^casino$/,/^A Guest With a Violin Case/,3,[['raider','A Guest With a Knife 7'],['trooper','A Guest With a Pistol']],'Two of the people at the next table haven’t run away.'],
  [/^laststep$/,/^Pruner/,3,[['drone','Pruner 7'],['drone','Pruner 8']],'There’s more snipping, further down the steps.']];
export function more(place,foes,goal,lead,level){if(level<8)return goal;const m=MORE.find(q=>q[0].test(place)&&foes.some(f=>q[1].test(f[3]||'')));if(!m||goal?.waves?.length>1)return goal;const d=f=>Math.hypot(f[1]-(lead?.x||0),f[2]-(lead?.y||0)),q=[...foes].sort((a,b)=>d(b)-d(a))[0];
  return{type:'rout',...goal,text:((goal?.text||'')+' '+m[4]).trim(),waves:[...(goal?.waves||[]),{at:m[2],foes:m[3].map(([k,n,was],i)=>[k,q[1]+(i%2?2:-1)*(i?1:0),q[2]+(i%3)-1,n,...(was?[was]:[])])}]}}
export function cover(list,place=''){for(const[n,by,say,where]of LINK){if(where&&!where.test(place))continue;const u=list.find(x=>x.name===n);if(!u)continue;const l=list.filter(x=>x!==u&&by.test(x.name));if(l.length){/* they're not hard to deal with, once you've noticed them */for(const x of l)x.hp=x.hpMax=Math.max(1,Math.round(x.hpMax*.55));u.linked=l.map(x=>x.id);u.linkSay=say}}}
