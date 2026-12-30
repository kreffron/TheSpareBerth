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
  ['Wrecker Chief',/Wrecker.*Medic|Wrecker Mate/,'He’s got somebody looking after him.']];
export function cover(list,place=''){for(const[n,by,say,where]of LINK){if(where&&!where.test(place))continue;const u=list.find(x=>x.name===n);if(!u)continue;const l=list.filter(x=>x!==u&&by.test(x.name));if(l.length){/* they're not hard to deal with, once you've noticed them */for(const x of l)x.hp=x.hpMax=Math.max(1,Math.round(x.hpMax*.55));u.linked=l.map(x=>x.id);u.linkSay=say}}}
