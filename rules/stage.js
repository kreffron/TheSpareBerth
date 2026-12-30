// Fights where the place joins in. Something that belongs there goes off every few rounds, or can be set off by whoever gets to it first.
// It always says so a round ahead, in red, and it isn't on anybody's side.
import * as E from './engine.js';
const say=(s,t,o)=>s.on&&s.on({t,...o}),alive=s=>s.units.filter(u=>!u.dead&&!u.down);
const box=(x0,y0,x1,y1)=>{const o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)o.push({x,y});return o};
const mid=s=>{const l=alive(s),n=l.length||1;return{x:Math.round(l.reduce((a,u)=>a+u.x,0)/n),y:Math.round(l.reduce((a,u)=>a+u.y,0)/n)}};
const floorOnly=(s,l)=>{const k=new Set();return l.filter(t=>E.open(E.at(s,t.x,t.y))&&!k.has(t.x+','+t.y)&&k.add(t.x+','+t.y))};
// Round somebody, anybody: theirs and yours
const patches=(n,r)=>s=>{const l=alive(s),o=[];for(let i=0;i<n&&l.length;i++){const u=l.splice(Math.floor(s.r()*l.length),1)[0],c={x:u.x+Math.round((s.r()-.5)*2),y:u.y+Math.round((s.r()-.5)*2)};o.push(...box(c.x-r,c.y-r,c.x+r,c.y+r))}return floorOnly(s,o)};
// Straight across, through where somebody’s standing
const line=(along,wide,far=8)=>s=>{const l=alive(s),u=l[Math.floor(s.r()*l.length)],m=mid(s);return floorOnly(s,along==='x'?box(m.x-far,u.y,m.x+far,u.y+wide-1):box(u.x,m.y-far,u.x+wide-1,m.y+far))};
const names=(s,re)=>s.units.some(u=>u.side==='enemy'&&re.test(u.name));
export const STAGE={
  // The dock you start on: there's a crate on the crane, and nobody's holding the other end of it
  bay:{intro:'There’s a container on the crane. The lever’s on the wall behind you.',levers:[{x:0,y:8,label:'Let the crane go',kind:'load',tiles:box(9,7,11,9),big:1.6,word:'the container comes down on the red'}]},
  // The tram stop
  town:{if:s=>names(s,/Company|Guard|Hired/)&&alive(s).some(u=>Math.abs(u.y-20)<7&&u.x>26&&u.x<48),intro:'The rails are humming. That’ll be the tram.',warn:'The tram’s coming through',first:0,every:3,kind:'tram',big:2,tiles:s=>floorOnly(s,box(27,18,47,18)),side:true},
  // Under Cutter's Row, with Crane: every pipe down there belongs to him, and they're all older than he is
  under:{if:s=>names(s,/^Deputy Crane/),intro:'The pipes under the floor are knocking. Watch for the steam.',warn:'The steam’s building',first:0,every:2,kind:'steam',big:.8,tiles:line('x',1),levers:[{x:18,y:22,label:'Vent the line',kind:'steam',tiles:s=>floorOnly(s,box(20,23,27,24)),big:1.1,uses:2,word:'steam, all along the floor in front of Crane'}]},
  // Between the coils
  drive:{intro:'The hair’s standing up on your arms. It’s the coils.',warn:'The coils are charging',first:0,every:2,kind:'arc',big:.9,tiles:line('y',2),levers:[{x:14,y:10,label:'Trip the coils',kind:'arc',tiles:s=>floorOnly(s,box(10,7,20,9)),uses:2,word:'everything between the middle coils'}]},
  deep:{if:s=>names(s,/Stalker/),intro:'Every time anybody fires, a bit more of the roof comes down.',warn:'The roof’s going',first:0,every:2,kind:'rocks',tiles:patches(3,1)},
  // It holds people. It holds sledges. It wasn't asked about this
  mile:{if:s=>names(s,/The Bear|The Old Plow/),intro:'The ice is talking. Try not to stand still.',warn:'The ice is cracking',first:1,every:2,kind:'ice',big:.7,tiles:patches(2,1)},
  strand:{if:s=>names(s,/Quell/),intro:'The ice is talking. Try not to stand still.',warn:'The ice is cracking',first:1,every:3,kind:'ice',big:.7,tiles:patches(2,1)},
  causeway:{if:s=>names(s,/Hogg/),intro:'The tide’s on the turn, and it doesn’t come in slowly.',warn:'There’s a wave coming over the sand',first:1,every:3,kind:'wave',big:.6,tiles:line('x',2,10)},
  el:{intro:'It’s going much too fast, and there’s a bend coming.',warn:'He’s going to brake! Get next to something and hold on',first:0,every:2,kind:'jolt',tiles:()=>[]},
  lungs:{intro:'There are two valves on the pipes, and what’s behind them is the lake.',levers:[{x:21,y:6,label:'Open the valve',kind:'wave',tiles:s=>floorOnly(s,box(22,5,28,7)),big:1.3,uses:2,shove:3,word:'a jet of lake, straight down the row'},{x:21,y:12,label:'Open the valve',kind:'wave',tiles:s=>floorOnly(s,box(22,10,28,12)),big:1.3,uses:2,shove:3,word:'a jet of lake, straight down the row'}]},
};
const lv=s=>Math.max(...s.units.filter(u=>u.side==='hero').map(u=>u.level||1));
export function set(s,id){const d=STAGE[id];if(!d||d.if&&!d.if(s))return null;s.stage={...d,at:(d.first||0)+1};s.levers=(d.levers||[]).map(l=>({...l,left:l.uses||1}));s.tick=tick;if(d.every&&!d.first)mark(s);return s.stage}
// The start of a round: what was red goes off, and the next one’s marked
function tick(s){const g=s.stage;for(const d of(s.danger||[]).filter(d=>d.place))strike(s,d);if(!E.over(s)&&g.every&&s.round>=g.at)mark(s)}
function mark(s){const g=s.stage,tiles=g.tiles(s);g.at=s.round+g.every;if(!tiles.length&&g.kind!=='jolt')return;(s.danger??=[]).push({place:true,side:'place',kind:g.kind,tiles,big:g.big,round:s.round});say(s,'warn',{kind:g.kind,tiles,text:g.warn})}
const TYPE={steam:'thermal',arc:'shock',wave:'force',ice:'force'};
function strike(s,d,who=null){s.danger=(s.danger||[]).filter(x=>x!==d);const L=lv(s),dc=12+Math.floor(L/3),k=d.kind,n0=Math.max(2,Math.round((2+Math.ceil(L/3))*(d.big||1)));say(s,'strike',{kind:k,tiles:d.tiles});
  if(k==='jolt'){for(const t of alive(s)){let hold=false;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++)if(!E.open(E.at(s,t.x+x,t.y+y))&&E.at(s,t.x+x,t.y+y)!=='~')hold=true;if(hold||E.save(s,t,'dex',dc))continue;E.push(s,{x:t.x-1,y:t.y},t,2,t);if(!t.dead&&!t.down)E.flat(t)}return}
  for(const t of alive(s)){if(!d.tiles.some(q=>q.x===t.x&&q.y===t.y))continue;const n=E.rollDice(s.r,n0+'d6'),ok=E.save(s,t,k==='wave'?'str':'dex',dc);E.damage(s,t,ok?n>>1:n,TYPE[k]||'kinetic',who||t);if(t.dead||t.down)continue;
    if(k==='tram')E.push(s,{x:t.x,y:t.y+(E.open(E.at(s,t.x,t.y+1))?-1:1)},t,1,t);else if(ok)continue;else if(k==='wave')E.push(s,{x:t.x-1,y:t.y},t,d.shove||2,t);else if(k==='load'||k==='rocks')E.flat(t)}
  if(k==='ice'){// what was red isn’t there any more
    const c=d.tiles.filter((t,i)=>{const n=d.tiles.filter(q=>Math.abs(q.x-t.x)+Math.abs(q.y-t.y)===1).length;return n>=4});if((s.holes||0)+c.length>5||!c.length)return;s.holes=(s.holes||0)+c.length;const m=s.map.map(r=>[...r]);for(const t of c)m[t.y][t.x]='~';s.map=E.withUps(m.map(r=>r.join('')),s.map);say(s,'hole',{tiles:c});for(const t of alive(s))if(c.some(q=>q.x===t.x&&q.y===t.y)){let b=null;for(let r=1;r<5&&!b;r++)for(let y=t.y-r;y<=t.y+r&&!b;y++)for(let x=t.x-r;x<=t.x+r;x++)if(E.open(E.at(s,x,y))&&!E.occupied(s,x,y,t)){b={x,y};break}if(b){t.x=b.x;t.y=b.y;say(s,'slide',{u:t,...b});if(t.kind!=='walker')E.flat(t)}}}}
export const lever=(s,u)=>u.side==='hero'&&!u.ward&&(s.levers||[]).find(l=>l.left>0&&E.dist(l,u)<=1)||null;
export const reachOf=(s,l)=>typeof l.tiles==='function'?l.tiles(s):floorOnly(s,l.tiles);
export function pull(s,u,l){u.action=0;l.left--;say(s,'lever',{u,l});strike(s,{kind:l.kind,tiles:reachOf(s,l),big:l.big,shove:l.shove},u)}
