// Before anybody fires: how you mean to begin. One of you tries something, and it works or it doesn’t.
import * as E from './engine.js';
// [skill, what it’s called, what it does if it comes off, what happens if it doesn’t]
export const OPEN={
  jump:['stealth','Catch them out','They lose their first turn, and you all start hidden. A boss only starts slowly','They’re quicker off the mark'],
  ground:['perception','Pick your ground','All of you act first','They’re quicker off the mark'],
  shout:['intimidation','Make a lot of noise','Half of them can’t shoot straight for two turns','They laugh'],
  lay:['engineering','Leave something for them','Two charges on the floor, right where they’ll come from','One of them sees you doing it']};
export const lead=(party,k)=>[...party].sort((a,b)=>b.skill[OPEN[k][0]]-a.skill[OPEN[k][0]])[0];
export function dc(S,k,list){const m=Math.max(...list.map(u=>u.mods?.wis||0)),b=11+Math.floor(S.level*.5)+(m>>1);return b+(k==='jump'?1:0)-(S.quiet?.[S.place]&&k==='jump'?5:0)+(S.loud?.[S.place]&&k==='jump'?4:0)}
export const odds=(S,party,k,list)=>Math.max(5,Math.min(95,(21-dc(S,k,list)+lead(party,k).skill[OPEN[k][0]])*5));
// What’s worth offering, and how likely it is
// Nobody’s caught out by people they’ve come to get
export const offers=($,list,goal)=>Object.keys(OPEN).filter(k=>(k!=='shout'||list.some(u=>!u.machine))&&(k!=='jump'||!(goal&&(goal.type==='hold'||goal.ward||goal.who)))).map(k=>({id:k,who:lead($.party,k),name:OPEN[k][1],good:OPEN[k][2],bad:OPEN[k][3],pct:odds($.S,$.party,k,list)}));
// forced: they never had a chance, because you’d already got in without being seen
export function begin($,k,list,forced=false){if(!k||!OPEN[k])return{};const who=lead($.party,k),ok=forced||E.d20($.r)+who.skill[OPEN[k][0]]>=dc($.S,k,list),o={k,ok,who,mines:[]};
  if(!ok){if(k!=='shout')for(const u of list)u.sling=(u.sling||0)+5;return o}
  if(k==='jump'){for(const u of list)if(u.boss)u.slow=12;else u.caught=true;for(const u of $.party)u.sly=true}
  if(k==='ground')for(const u of $.party)u.eager=20;
  if(k==='shout')list.filter(u=>!u.machine&&!u.boss).forEach((u,i)=>{if(i%2===0)u.cond.jammed=2});
  if(k==='lay'){const m=$.map,c={x:Math.round($.party.reduce((t,u)=>t+u.x,0)/$.party.length),y:Math.round($.party.reduce((t,u)=>t+u.y,0)/$.party.length)};for(const u of[...list].sort((a,b)=>E.dist(a,c)-E.dist(b,c))){if(o.mines.length>1)break;const p={x:u.x+Math.sign(c.x-u.x),y:u.y+Math.sign(c.y-u.y)};if(E.open(m?.[p.y]?.[p.x]||'#')&&![...list,...$.party].some(q=>q.x===p.x&&q.y===p.y)&&!o.mines.some(q=>q.x===p.x&&q.y===p.y))o.mines.push({...p,side:'hero',dc:12+Math.floor($.S.level/3),by:{mineDice:2+Math.ceil($.S.level/4),stats:{dmg:0},level:$.S.level,side:'hero'}})}}
  return o}
