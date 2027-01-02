// How people fight, and when they stop. Everybody on the other side has a way of going about it, and most of them would sooner go home.
import * as E from './engine.js';
export const TEMPER={
  rush:['Comes straight at you','It won’t wait behind anything. Let it come, and be ready for it.'],
  flank:['Goes round the side','It’ll walk a long way to get at you where you’ve got no cover. Keep your back against something.'],
  guard:['Holds its ground','It won’t leave its spot until you’re close. Go round it, or pick it off from a long way away.'],
  sharp:['Keeps its distance','It wants a long, clear shot, and it likes to be higher than you are. Get in close.'],
  steady:['Takes its time','Good cover first, and then a good shot. Make it move.']};
// How likely they are to pack it in, each turn that it’s going badly. The masked ones don’t give up: they fall back
const NERVE=[[/^Masked/,.16],[/Continuance|Cordon/,.12],[/Marine|House|Annath/,.18],[/Landfall/,.22],[/Bailiff|Clearance|Guard|Company/,.3],[/Pilot|Academy|Dry Man|Porter/,.5]];
const FALL=/^Masked|Marine|Continuance/;
export const human=u=>!u.machine&&!/stalker|hound|gnats|walker|drone|turret|pylon|damper|roller|tender/.test(u.kind)&&!/echo/i.test(u.look||'');
const WAYS={thug:['rush'],raider:['flank','steady','flank'],trooper:['steady','guard','rush'],gunner:['sharp'],spotter:['sharp'],lobber:['sharp'],enforcer:['rush'],rogue:['flank'],burner:['rush'],mender:['guard'],drone:['rush','flank','sharp'],stalker:['flank','rush'],hound:['rush','flank'],bulwark:['guard'],cutthroat:['flank'],fencer:['rush'],binder:['steady'],thief:['flank'],handler:['steady'],loader:['rush']};
export function assign(list,r){const n={};let posts=0;for(const u of list){const w=WAYS[u.kind];if(w&&!u.boss){n[u.kind]=(n[u.kind]??Math.floor(r()*w.length));u.temper=w[n[u.kind]++%w.length];if(u.temper==='guard'){if(posts++>1)u.temper='steady';else u.post={x:u.x,y:u.y}}}
  if(human(u)&&!u.boss){u.nerve=(NERVE.find(q=>q[0].test(u.name))||[0,.4])[1]*(/\d$/.test(u.name)?1:.5);u.back=FALL.test(u.name)}}}
const alive=s=>s.units.filter(u=>u.side==='enemy'&&!u.dead);
const lost=s=>s.units.some(u=>u.side==='enemy'&&u.dead&&(u.chief||u.trick==='leader'));
export function quit(s,u,how=u.back?'back':'yield'){u.quit=how;u.dead=true;u.cond={};s.quits=(s.quits||0)+1;s.danger=s.danger?.filter(d=>d.by!==u);if(s.on)s.on({t:'quit',u,how})}
// At the start of their turn. True if that’s them finished
export function waver(s,u){if(!u.nerve||u.errand||u.cond.held||s.round<2)return false;const l=alive(s).length,bad=(u.hp<u.hpMax*.35?1:0)+(l<=(s.many||l)/3?1:0)+(lost(s)?1:0);if(!bad||s.r()>u.nerve*bad)return false;quit(s,u);return true}
// “Put it down, and go home.” The captain can ask twice in a fight, and it goes better once they’re losing.
// Whoever’s in charge won’t listen until they’re hurt.
const folk=s=>alive(s).filter(u=>human(u)&&!u.boss&&!u.errand&&(!u.chief||u.hp<u.hpMax*.5));
export const canAsk=(s,u)=>u.id==='you'&&s.round>1&&(s.asks||0)<2&&s.askedAt!==s.round&&folk(s).length>0;
export const askDC=(s,u)=>12+Math.floor(u.level*.6)+Math.round(8*alive(s).length/(s.many||alive(s).length))-(lost(s)?3:0)-2*Math.max(0,...folk(s).map(f=>f.yields||0));
const best=u=>Math.max(u.skill?.persuasion||0,u.skill?.intimidation||0);
export const askPct=(s,u)=>Math.max(5,Math.min(95,(21-askDC(s,u)+best(u))*5));
export function ask(s,u){u.action=0;s.asks=(s.asks||0)+1;s.askedAt=s.round;const ok=E.d20(s.r)+best(u)>=askDC(s,u),l=folk(s).sort((a,b)=>a.hp/a.hpMax-b.hp/b.hpMax),n=lost(s)||l.length<3?l.length:Math.ceil(l.length/2);if(s.on)s.on({t:'ask',u,ok});if(ok)for(const f of l.slice(0,n))quit(s,f);return ok}

// ---------- what the fight’s about ----------
//   leader: put one of them down, and the rest stop.   stop: one of them is getting away with something.
//   alarm: one of them is making for the alarm; if it goes off, more turn up.   seize: hold a patch of floor for so many rounds, whoever’s left.
// Where nobody’s said exactly where, find somewhere sensible on the floor there is.
const all=(map,u,n)=>[...E.reach({map,units:[]},u,n).values()];
export function lay(g,map,party,list){if(!g)return g;const lead=party[0],who=list.find(u=>g.who_&&u.name===g.who_)||list[0];
  if(g.type==='leader'){who.chief=true;if(!who.boss)who.hp=who.hpMax=Math.round(who.hpMax*1.45);who.spMax=who.sp=who.sp+4+2*(who.rank||1);who.nerve=0;
    // Whoever’s in charge should last two or three rounds, or there’s no fight, only an errand
    const L=Math.max(...party.map(u=>u.level||1));if(L>3)who.hp=who.hpMax=Math.max(who.hpMax,Math.round(Math.min(20*(L+2),who.hpMax*2.6)));return g}
  const home=E.reach({map,units:[]},lead,90),far=p=>home.get(p.y*100+p.x)?.d??99,patch=c=>{const o=[];for(let y=c.y-1;y<=c.y+1;y++)for(let x=c.x-1;x<=c.x+1;x++)if(home.has(y*100+x))o.push({x,y});return o};
  if(g.type==='seize'){if(!g.zone?.length){const C={x:list.reduce((t,u)=>t+u.x,0)/list.length,y:list.reduce((t,u)=>t+u.y,0)/list.length},m={x:(C.x+lead.x)/2,y:(C.y+lead.y)/2};let b=null;for(const p of home.values()){if(p.d<3||p.d>14||patch(p).length<7)continue;const v=Math.hypot(p.x-m.x,p.y-m.y)-2.5*(map.ups?.[p.y]?.[p.x]||0);if(!b||v<b.v)b={v,p}}if(!b)return null;g.zone=patch(b.p)}g.need||=3;g.got=0;return g}
  if(g.type==='touch'&&g.auto&&!g.points?.length){const l=[];for(const p of [...home.values()].filter(p=>p.d>3&&p.d<16&&patch(p).length>5).sort((a,b)=>Math.abs(a.d-8)-Math.abs(b.d-8)))if(l.length<g.auto&&l.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>5)&&!list.some(u=>u.x===p.x&&u.y===p.y))l.push({x:p.x,y:p.y,label:g.label||'Work it'});if(l.length<g.auto)return null;g.points=l;return g}
  if(g.type==='reach'&&!g.zone?.length){const C={x:list.reduce((t,u)=>t+u.x,0)/list.length-lead.x,y:list.reduce((t,u)=>t+u.y,0)/list.length-lead.y},n=Math.hypot(C.x,C.y)||1;let b=null;for(const p of home.values()){if(p.d<9||p.d>20||patch(p).length<5)continue;const v=((p.x-lead.x)*C.x+(p.y-lead.y)*C.y)/n-Math.abs(p.d-16)*.4;if(!b||v>b.v)b={v,p}}if(!b)return null;g.zone=patch(b.p);return g}
  if(g.type==='stop'){if(!g.zone?.length){let b=null;for(const p of all(map,who,26)){if(p.d<8||patch(p).length<4||far(p)<=p.d)continue;const v=Math.min(p.d,18)+far(p)*.35;if(!b||v>b.v)b={v,p}}if(!b)return null;g.zone=patch(b.p);g.run=b.p.d}else g.run=Math.min(...all(map,who,40).filter(p=>g.zone.some(z=>z.x===p.x&&z.y===p.y)).map(p=>p.d),30);who.chief=true;who.errand='stop';if(!who.boss)who.hp=who.hpMax=Math.round(who.hpMax*1.5);who.speed=Math.max(3,Math.min(who.speed,Math.ceil(g.run/4)));return g}
  if(g.type==='alarm'){const r=list.find(u=>g.who_&&u.name===g.who_)||[...list].reverse().find(u=>/raider|trooper|drone|thug|spotter/.test(u.kind))||list.at(-1);if(!g.points?.length){let b=null;for(const p of all(map,r,18)){if(p.d<7||far(p)<6)continue;const v=-Math.abs(p.d-11)+far(p)*.2;if(!b||v>b.v)b={v,p}}if(!b)return null;g.points=[{x:b.p.x,y:b.p.y,label:'The alarm'}]}r.errand='alarm';r.chief=true;r.temper=null;return g}
  return g}
