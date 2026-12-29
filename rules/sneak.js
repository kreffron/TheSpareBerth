// Getting past people who mustn’t see you. No pictures in here: where everybody is, what they can see, and what they’ve heard.
// Places are in tiles, and a tile’s middle is a whole number.
import {open} from './engine.js';
export const FAR=6.2,HALF=.66,GROUND={slow:0,walk:3.4,run:5},BOLTS=3;
const tile=(m,x,y)=>m[Math.round(y)]?.[Math.round(x)]||'#';
// Walls and pillars stop anybody seeing anything. A crate does, too, if you’re keeping low right behind it.
export function clear(m,ax,ay,bx,by,low){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d*5);for(let i=1;i<n;i++){const k=i/n,x=ax+(bx-ax)*k,y=ay+(by-ay)*k,c=tile(m,x,y);if(c==='#'||c==='P'||!open(c)&&c!=='o')return false;if(c==='o'&&low&&d*(1-k)<1.7)return false}return true}
export function path(m,a,b){const W=m[0].length,s=Math.round(a[1])*W+Math.round(a[0]),g=Math.round(b[1])*W+Math.round(b[0]),from=new Map([[s,-1]]),q=[s];for(let i=0;i<q.length&&!from.has(g);i++){const c=q[i],x=c%W,y=(c/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+dx,Y=y+dy,k=Y*W+X;if(X<0||Y<0||X>=W||from.has(k)||!open(m[Y]?.[X]||'#')||dx&&dy&&(!open(m[y][X])||!open(m[Y][x])))continue;from.set(k,c);q.push(k)}}
  if(!from.has(g))return null;const o=[];for(let c=g;c!==s&&c!==-1;c=from.get(c))o.unshift([c%W,(c/W)|0]);return o}
const turn=(a,b,k)=>{const d=Math.atan2(Math.sin(b-a),Math.cos(b-a));return a+Math.max(-k,Math.min(k,d))};
// opts: {map, walk (the map with furniture in it), start:[x,y], guards:[{id,look,name,beat:[[x,y,wait,face?],…]}], jobs:[{id,x,y,label,kind:'lock'|'take'|'exit',pins,extra,after}], dark:[[x,y]…], squeak:[[x,y]…]}
export class Sneak{
  constructor(o,skill=0){Object.assign(this,{map:o.map,walk:o.walk||o.map,o,skill,t:0,bolts:o.bolts??BOLTS,caught:null,seen:0,events:[],holds:o.holds??(skill>=8?2:1),wary:1});this.dark=new Set((o.dark||[]).map(String));this.squeak=new Set((o.squeak||[]).map(String));this.did=new Set();this.me={x:o.start[0],y:o.start[1],move:'slow'};
    this.keen=1/(1+Math.max(0,skill)*.075);
    this.guards=o.guards.map(g=>{const[x,y,w=0,f=0]=g.beat[0];return{...g,x,y,face:f,wait:w,i:0,way:[],state:'beat',alarm:0,heed:null}})}
  // Somebody with their back to you, near enough to take hold of, who hasn’t an idea in their head
  behind(){if(this.holds<1||this.me.move!=='slow')return null;return this.guards.find(g=>{if(g.out||g.alarm>=.45||g.noholds)return false;const dx=this.me.x-g.x,dy=this.me.y-g.y,d=Math.hypot(dx,dy);if(d>1.35||!clear(this.map,g.x,g.y,this.me.x,this.me.y,false))return false;const a=Math.atan2(dx,dy)-g.face;return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))>1.9})||null}
  // An arm round the neck, and a sit-down. They’ll wake with a headache. It’s quiet, not silent, and a body on the floor is a thing people notice.
  hold(g){if(g.out||this.holds<1)return false;this.holds--;g.out=true;g.moving=false;g.alarm=0;this.events.push(['hold',g.id]);this.noise(g.x,g.y,2.6,.25);return true}
  jobs(){return this.o.jobs.filter(j=>!this.did.has(j.id)&&(!j.after||this.did.has(j.after)))}
  get main(){return this.jobs().find(j=>!j.extra)}
  near(){return this.jobs().map(j=>[Math.hypot(j.x-this.me.x,j.y-this.me.y),j]).filter(q=>q[0]<1.45).sort((a,b)=>a[0]-b[0])[0]?.[1]||null}
  finish(j){this.did.add(j.id)}
  get done(){return!this.o.jobs.some(j=>!j.extra&&!this.did.has(j.id))}
  isDark(x,y){return this.dark.has(Math.round(x)+','+Math.round(y))}
  // Would this guard make you out from there? 0 is no, and the higher the number the quicker
  sight(g,x,y,low,pad=0){const dx=x-g.x,dy=y-g.y,d=Math.hypot(dx,dy),far=(g.far||FAR)*(this.isDark(x,y)?.5:1)*(low?.86:1);if(d<.75+pad*3)return 3;if(d>far)return 0;const a=Math.abs(Math.atan2(Math.sin(Math.atan2(dx,dy)-g.face),Math.cos(Math.atan2(dx,dy)-g.face)));if(a>HALF+pad&&!(d<1.3&&a<1.5))return 0;if(!clear(this.map,g.x,g.y,x,y,low))return 0;return.55+1.5*(1-d/far)}
  // Something made a noise. Whoever’s near enough goes to look.
  noise(x,y,r,loud=.35){for(const g of this.guards){if(g.out)continue;const d=Math.hypot(g.x-x,g.y-y);if(d>r)continue;if(!clear(this.map,g.x,g.y,x,y,false)&&d>r*.6)continue;g.alarm=Math.min(.85,Math.max(g.alarm,loud));g.heed=[x,y];if(g.state!=='go'){g.state='hear';g.wait=.55}else g.way=path(this.walk,[g.x,g.y],this.spot(x,y))||[];this.events.push(['heard',g.id])}}
  spot(x,y){x=Math.round(x);y=Math.round(y);if(open(this.walk[y]?.[x]||'#'))return[x,y];for(let d=1;d<4;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++)if(open(this.walk[y+j]?.[x+i]||'#'))return[x+i,y+j];return[x,y]}
  throwBolt(x,y){if(this.bolts<1)return false;this.bolts--;this.noise(x,y,7.5,.3);this.events.push(['bolt',x,y]);return true}
  go(g,to,v,dt){if(!g.way.length){if(Math.hypot(to[0]-g.x,to[1]-g.y)<.12)return true;g.way=path(this.walk,[g.x,g.y],to);if(!g.way){g.way=[];return true}if(!g.way.length)g.way=[to]}const[tx,ty]=g.way[0],dx=tx-g.x,dy=ty-g.y,d=Math.hypot(dx,dy);if(d>.01)g.face=turn(g.face,Math.atan2(dx,dy),dt*5.5);const s=v*dt*(Math.abs(Math.atan2(Math.sin(Math.atan2(dx,dy)-g.face),Math.cos(Math.atan2(dx,dy)-g.face)))>.9?.25:1);if(d<=s){g.x=tx;g.y=ty;g.way.shift()}else{g.x+=dx/d*s;g.y+=dy/d*s}g.moving=true;return false}
  step(dt,me){this.t+=dt;if(me)Object.assign(this.me,me);const p=this.me,low=p.move!=='run'&&p.move!=='walk';
    // Feet
    if(p.moving&&GROUND[p.move]&&(this.pace=(this.pace||0)+dt)>.42){this.pace=0;this.noise(p.x,p.y,GROUND[p.move],p.move==='run'?.5:.2)}
    if(p.moving){const k=Math.round(p.x)+','+Math.round(p.y);if(k!==this.on){this.on=k;if(this.squeak.has(k)&&p.move!=='slow'){this.noise(p.x,p.y,6.5,.4);this.events.push(['squeak',p.x,p.y])}}}
    let worst=0;for(const g of this.guards){g.moving=false;if(g.out)continue;const s=this.sight(g,p.x,p.y,low);for(const b of this.guards)if(b.out&&!b.found&&(b.down=(b.down||0)+dt/this.guards.length)>1&&this.sight(g,b.x,b.y,true)){b.found=true;this.wary=1.35;g.alarm=Math.max(g.alarm,.6);g.heed=[b.x,b.y];g.state='hear';g.wait=.7;g.way=[];this.events.push(['body',g.id])}
      if(s){const was=g.alarm;g.alarm+=s*dt*this.keen*this.wary*(p.move==='run'?1.35:1);if(was<.45&&g.alarm>=.45){g.state='hear';g.wait=.5;g.heed=[p.x,p.y];g.way=[];this.events.push(['what',g.id])}if(g.alarm>.3)g.heed=[p.x,p.y];if(g.alarm>=1&&!this.caught){this.caught=g;this.events.push(['caught',g.id])}}
      else g.alarm=Math.max(0,g.alarm-dt*(g.state==='beat'?.22:.1));worst=Math.max(worst,g.alarm);
      if(g.state==='hear'){if(g.heed)g.face=turn(g.face,Math.atan2(g.heed[0]-g.x,g.heed[1]-g.y),dt*4);if((g.wait-=dt)<=0){g.state='go';g.way=[]}}
      else if(g.state==='go'){if(this.go(g,this.spot(...g.heed),1.55,dt)){g.state='look';g.wait=2.6;g.base=g.face}}
      else if(g.state==='look'){g.face=g.base+Math.sin((2.6-g.wait)*2.2)*1.1;if((g.wait-=dt)<=0&&!s){g.state='beat';g.way=[];g.back=true;this.events.push(['shrug',g.id])}}
      else{const b=g.beat[g.i];if(g.wait>0&&!g.back){g.wait-=dt;if(b[3]!==undefined)g.face=turn(g.face,b[3]+(g.beat.length<2||b[2]>3?Math.sin(this.t*.9+g.i)*.35:0),dt*3);if(g.wait<=0&&g.beat.length>1){g.i=(g.i+1)%g.beat.length;g.way=[]}else if(g.beat.length<2)g.wait=9}
        else if(this.go(g,g.beat[g.i],g.speed||1.15,dt)){g.back=false;g.wait=g.beat[g.i][2]||.01}}}
    this.seen=worst;return this.events.splice(0)}
}
// Can it be done at all, by somebody careful, with no luck and nothing thrown? A search through every place and every moment.
export function solve(o,{skill=2,limit=150,pin=2.4,from=0,did=[]}={}){const S=new Sneak(o,skill),dt=.55,m=S.walk,W=m[0].length,frames=[];const sim=new Sneak({...o,start:[-99,-99]},skill);for(let k=0;k<from*60;k++)sim.step(1/60);for(let t=0;t<limit;t+=dt){frames.push(sim.guards.map(g=>({x:g.x,y:g.y,face:g.face,far:g.far})));for(let k=0;k<33;k++)sim.step(1/60)}
  const jobs=o.jobs.filter(j=>(!j.extra||o.all)&&!did.includes(j.id)),seen=new Set(),at=(x,y,f)=>frames[f].reduce((a,g)=>Math.max(a,S.sight(g,x,y,true,.16)),0),bad=(x,y,f)=>Math.max(at(x,y,f),at(x,y,Math.min(frames.length-1,f+1))*.8);let q=[[Math.round(o.start[0]),Math.round(o.start[1]),0,0,0]],back=new Map();
  for(let f=0;f<frames.length-1;f++){const n=[];for(const now of q){const[x,y,j,k,v]=now,J=jobs[j],here=Math.hypot(J.x-x,J.y-y)<1.45;const push=(X,Y,a,b)=>{const s=bad(X,Y,f+1),e=Math.max(0,v+(s?s*dt*S.keen:-.11));if(e>(o.risk??.24))return;const key=[X,Y,a,b,Math.round(e*4),f+1].join();if(!seen.has(key)){seen.add(key);const o=[X,Y,a,b,e];o.from=now;n.push(o)}};
      if(here){const need=J.kind==='lock'?Math.ceil(J.pins*pin/dt):J.kind==='exit'?0:1;if(k>=need){if(j+1>=jobs.length){const trail=[];for(let c=now;c;c=c.from)trail.unshift(c);return{ok:true,time:f*dt,trail,dt}}push(x,y,j+1,0);continue}push(x,y,j,k+1)}
      push(x,y,j,k);if(!(f%1))for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(open(m[Y]?.[X]||'#'))push(X,Y,j,k)}}
    q=n;if(!q.length)return{ok:false,time:f*dt};if(q.length>9000)q=q.sort((a,b)=>b[2]-a[2]||b[3]-a[3]).slice(0,9000)}
  return{ok:false,time:limit}}
// ---------- the places ----------
export const JOBS={
  // These two are written for the bigger maps, so nothing in them is moved
  shaft:{place:'mine',title:'Shaft Nine',start:[20,21],bolts:3,text:'Get past the guards to the far gate. The old workings go round underneath. The miners are chained to the rail, and there’s a lock on it.',
    guards:[{id:'sn1',look:'trooper',name:'Shaft guard',beat:[[28,20,2.5,0],[28,16,2,3.1],[32,18,1.5,1.5]]},{id:'sn2',look:'trooper',name:'Shaft guard',beat:[[25,22,2,-1.5],[33,22,2.5,1.5]]},{id:'sn3',look:'raider',name:'Hired gun',beat:[[29,32,2,3.1],[31,35,2.2,-1.5],[25,35,1.6,1.5]]},{id:'sn5',look:'trooper',name:'Shaft guard',beat:[[44,20,2,-1.57],[53,20,2.4,1.57]]},{id:'sn4',look:'gunner',name:'Shaft gunner',beat:[[61,20,3.5,-1.57],[61,25,2,3.1]]}],
    dark:[[22,22],[22,18],[24,17],[25,24],[26,25],[27,27],[28,29],[27,31],[32,35],[35,34],[40,34],[44,32],[49,28],[49,26],[56,29],[59,26],[60,27],[32,19],[38,16],[38,14],[40,19],[57,18],[62,21],[62,22],[63,19],[30,24],[48,31],[52,31]],
    jobs:[{id:'chain',x:29,y:21,label:'The chain on the rail',kind:'lock',pins:3,extra:true},{id:'gate',x:64,y:19,label:'The far gate',kind:'exit'}]},
  seal:{place:'guard',title:'Over the coal store',start:[17,10],bolts:3,text:'You’re in behind the strongroom. The deputy’s locker is at the far end, past the desk, and it’s got a lock on it.',
    guards:[{id:'sn1',look:'serge',name:'The desk sergeant',beat:[[9,2,99,0]],far:4.4},{id:'sn2',look:'trooper',name:'Guard',beat:[[3,7,2,-1.5],[8,6,.6,1.5],[8,4,1,3.1],[11,3,3.4,1.5],[8,4,.4]]},{id:'sn3',look:'trooper',name:'Guard',beat:[[17,6,2,-1.5],[18,3,4,3.1]]},{id:'sn4',look:'raider',name:'Off-duty guard',beat:[[10,9,3.2,0],[9,7,1.2,3.1]]}],
    dark:[[1,8],[1,9],[1,10],[2,9],[6,10],[5,9],[9,8],[13,7],[14,7],[8,7],[4,7],[15,4],[18,4]],
    jobs:[{id:'locker',x:2,y:2,label:'The deputy’s locker',kind:'lock',pins:4}]},
  vault:{place:'guard',title:'Happy Birthday',start:[1,6],bolts:2,text:'Four minutes of cake. The strongroom’s in the back. The floor squeaks: go slowly where it’s marked.',
    guards:[{id:'sn2',look:'trooper',name:'Guard, with cake',beat:[[3,2,4,3.1],[4,6,2,1.5],[9,6,2,3.1]]},{id:'sn3',look:'trooper',name:'Guard, with cake',beat:[[16,6,3.5,-1.5],[12,7,2.5,3.1]]},{id:'sn4',look:'raider',name:'Guard, looking for a plate',beat:[[8,9,2.5,-1.5],[8,6,1.5,1.5]]}],
    squeak:[[5,7],[5,8],[5,6],[6,6],[8,8],[9,8],[10,7],[11,7],[11,6],[13,7],[13,6]],dark:[[1,8],[1,9],[1,10],[9,8],[8,10],[9,9],[9,10]],
    jobs:[{id:'strong',x:13,y:8,label:'The strongroom. A Dray Model Six',kind:'lock',pins:4},{id:'sacks',x:16,y:10,label:'Everything they ever took',kind:'take',after:'strong'},{id:'out',x:1,y:7,label:'Out, with the sacks',kind:'exit',after:'sacks'}]},
  cutter:{place:'cutter',title:'Footsteps',start:[12,3],bolts:3,text:'Open the case. Then get back to the airlock without meeting anybody.',
    guards:[{id:'sn1',look:'masked',name:'Cutter guard',beat:[[4,4,1.6,-1.5],[9,4,.5,1.5],[12,1,3.6,3.1]]},{id:'sn2',look:'maskgun',name:'Cutter guard',beat:[[8,1,3.4,3.1],[8,5,2.8,0]]},{id:'sn3',look:'trooper',name:'Off watch',beat:[[2,1,3.6,3.1],[4,3,1.2,0]]}],
    dark:[[13,1],[13,5],[13,2],[10,2],[7,5],[5,5],[1,5],[1,2],[2,2],[7,1]],
    jobs:[{id:'case',x:12,y:3,label:'The letter',kind:'lock',pins:4},{id:'air',x:1,y:4,label:'The airlock',kind:'exit',after:'case'}]},
  staff:{place:'prom',title:'STAFF',start:[43,10],bolts:3,text:'There’s a door marked STAFF at the bottom of the Promenade. It’s got a lock, and stewards.',
    guards:[{id:'sn1',look:'hand1',name:'A steward',beat:[[46,15,2.4,0],[52,15,2.2,3.1],[52,11,1.4,-1.5]],far:5.4},{id:'sn2',look:'hand2',name:'A steward',beat:[[37,15,2,1.5],[43,14,2,1.5]],far:5.4}],
    dark:[[47,18],[44,19],[40,18],[47,21],[48,21],[44,21],[50,17],[42,16],[39,19],[45,18]],
    jobs:[{id:'door',x:47,y:22,label:'STAFF',kind:'lock',pins:3}]},
  cars:{place:'el',title:'The Brown Line',start:[1,3],bolts:3,text:'Four cars. The welders are locked in the front one. Go when nobody’s looking, and open it.',
    guards:[{id:'sn1',look:'contg',name:'Guard, first car',beat:[[5,2,3.2,3.1],[3,4,3,0]]},{id:'sn2',look:'contg',name:'Guard, second car',beat:[[9,2,3.2,3.1],[12,4,3,0]]},{id:'sn3',look:'gunner',name:'Guard, third car',beat:[[16,2,3,3.1],[19,4,3,0]]},{id:'sn4',look:'enforcer',name:'The sergeant',beat:[[24,3,2,-1.57],[29,4,3.6,0]],speed:.95}],
    dark:[[2,1],[1,2],[1,4],[8,2],[8,4],[10,2],[14,3],[10,4],[13,2],[13,4],[15,2],[15,4],[20,2],[20,4],[22,1],[22,5],[27,1],[27,5]],
    jobs:[{id:'front',x:30,y:3,label:'The front car',kind:'lock',pins:4}]}};
