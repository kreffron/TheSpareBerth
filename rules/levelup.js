// What a new level asks of one person, as plain data for a screen that isn't a browser, and what to do with the answers.
// sheet(p,l): everything to show. take(p,l,answer): the fields to put on them. Anything not answered, or answered wrongly, is chosen sensibly.
import {build,CLASS,ABILITIES,USE,news,step,scoresAt} from './hero.js';import {asks,gift,known,GROW,GROW_AT} from './moves.js';
import {SYMBOL,RANK_CAP,TREES,fair,points} from './trees.js';import {SKILLS} from './data.js';import {SKILL_NAME} from './talk.js';
const crewlike=p=>({...p,id:p.id==='you'||!p.id?'friend':p.id});
const abil=l=>l>=4&&(l-1)%3===0;
// The two abilities somebody would raise if nobody said: their main one, and then what their class leans on
function usual(p,l){const sc=scoresAt(p,l-1),c=CLASS[p.cls],o=[];for(const k of[c.main,...c.grow])if(o.length<2&&sc[k]<20)o.push(k);return o}
const stepOut=(id,state)=>({id,name:step(id)[0],text:step(id)[1],state,symbol:SYMBOL[id]});
export function sheet(p,l){const was=build(p,l-1),c=CLASS[p.cls],want=known(crewlike(p),l,true),out=[];
  if(l===3)out.push({what:'path',ask:`Choose your ${c.name.toLowerCase()} path`,locked:true,from:Object.entries(c.paths).map(([id,v])=>({id,name:v[0],text:v[1],grows:GROW[id].map((g,i)=>({level:GROW_AT[i],name:g[0],text:g[1]}))})),suggest:p.path&&c.paths[p.path]?p.path:Object.keys(c.paths)[0]});
  if(abil(l)){const sc=scoresAt(p,l-1);out.push({what:'abilities',ask:'Two points to spend: both on one, or one each on two',points:2,max:20,main:c.main,scores:Object.keys(ABILITIES).map(id=>({id,name:ABILITIES[id],now:sc[id]})),suggest:usual(p,l)})}
  for(const q of asks(p,l,was.chargeMax)){
    if(q.what==='tree')out.push({what:'tree',ask:q.ask,need:q.need,have:q.have,free:q.free,trees:q.trees.map(t=>({id:t.id,name:t.name,text:t.text,symbol:SYMBOL[t.id],steps:t.steps.map(s=>stepOut(s.id,s.state))})),suggest:want.tree.filter(k=>!q.have.includes(k)).slice(0,q.need)});
    else if(q.what==='ranks'){const add={};for(const k in want.ranks){const n=(want.ranks[k]||0)-(q.have[k]||0);if(n>0)add[k]=n}out.push({what:'ranks',ask:q.ask,points:q.points,cap:RANK_CAP,skills:Object.keys(SKILLS).map(id=>({id,name:SKILL_NAME[id],ability:SKILLS[id],use:USE[id][0],often:USE[id][1],bonus:was.skill[id],from_points:q.have[id]||0})),suggest:add})}
    else if(q.many)out.push({what:'powers',ask:q.ask,many:q.many,from:q.from.map(([id,name,text])=>({id,name,text})),suggest:q.have});
    else out.push({what:q.what,ask:q.ask,from:q.from.map(([id,name,text])=>({id,name,text})),suggest:q.what==='last'?want.last:want[q.what][q.slot]??q.from[0][0]})}
  const g=gift(p,l),now=build({...p,...take(p,l,{})},l);
  return{who:p.id||'you',name:p.name,cls:p.cls,className:c.name,level:l,gains:[`Hit points ${was.hpMax} to ${now.hpMax}`,...(now.chargeMax>was.chargeMax?[`Charge ${was.chargeMax} to ${now.chargeMax}`]:[]),...(now.spMax>was.spMax?[`Shield ${was.spMax} to ${now.spMax}`]:[]),...news(p.cls,l)],grown:g&&p.path?{path:c.paths[p.path][0],name:g[0],text:g[1]}:null,asks:out}}
// a: {path, abilities:[k,k], tree:[ids], ranks:{skill:added}, knacks:id, stunts:id, powers:[ids], last:id}
export function take(p,l,a={}){const c=CLASS[p.cls],o={},me={...p},was=build(p,l-1);
  if(l===3){o.path=me.path=c.paths[a.path]?a.path:p.path&&c.paths[p.path]?p.path:Object.keys(c.paths)[0]}
  if(abil(l)){const i=(l-1)/3-1,sc=scoresAt(p,l-1),ok=Array.isArray(a.abilities)&&a.abilities.length===2&&a.abilities.every(k=>ABILITIES[k]&&sc[k]+a.abilities.filter(x=>x===k).length<=20),b=[...Array(i)].map((_,j)=>(p.boosts||[])[j]||[]);b[i]=ok?[...a.abilities]:usual(p,l);o.boosts=me.boosts=b}
  for(const q of asks(me,l,was.chargeMax)){const want=known(crewlike(me),l,true);
    if(q.what==='tree'){const got=fair(p.cls,[...q.have,...(Array.isArray(a.tree)?a.tree:[])],points(l),q.free);o.tree=me.tree=known({...me,tree:got},l).tree}
    else if(q.what==='ranks'){const put={...q.have};let left=q.points;for(const k in a.ranks||{}){if(!SKILLS[k])continue;const n=Math.min(left,RANK_CAP-(put[k]||0),Math.max(0,Math.floor(a.ranks[k])||0));if(n>0){put[k]=(put[k]||0)+n;left-=n}}o.ranks=me.ranks=known({...me,ranks:put},l).ranks}
    else if(q.many){const ok=Array.isArray(a.powers)&&a.powers.length===q.many&&new Set(a.powers).size===q.many&&a.powers.every(k=>q.from.some(f=>f[0]===k));o.powers=me.powers=ok?[...a.powers]:q.have}
    else if(q.what==='last')o.last=me.last=q.from.some(f=>f[0]===a.last)?a.last:want.last;
    else{const have=known(crewlike(me),l-1,true)[q.what],v=a[q.what],list=[...Array(q.slot)].map((_,i)=>(p[q.what]||[])[i]||have[i]);list[q.slot]=q.from.some(f=>f[0]===v)?v:(want[q.what][q.slot]&&q.from.some(f=>f[0]===want[q.what][q.slot])?want[q.what][q.slot]:q.from[0][0]);o[q.what]=me[q.what]=list}}
  return o}
export {TREES};
