// Getting into a machine that would rather you didn’t. A handful of boxes joined by wires: you come in on the left, what you want is on the right.
// Each box takes a moment to turn, and might notice you. Once one does, something sets out from the far end to find where you came in.
import {rng} from './engine.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class Hack{
  constructor(n,skill=0,seed=1){const r=rng(seed*7919+n);this.n=n;this.skill=skill;this.r=r;this.t=0;const C=Math.min(6,4+Math.floor(n/2)),R=3;this.C=C;this.R=R;const N=this.nodes=[],L=this.links=[],at=(c,q)=>N.find(v=>v.c===c&&v.q===q),add=(c,q,o={})=>{const v={id:N.length,c,q,x:c/(C-1)+(c&&c<C-1?(r()-.5)*.05:0),y:(q+.5)/R+(r()-.5)*.09,r:1,...o};N.push(v);return v};
    add(0,1,{kind:'in',mine:true,r:0});for(let c=1;c<C-1;c++)for(let q=0;q<R;q++)add(c,q,{r:clamp(Math.round(1+r()*(1.9+n*.6)+(c-1)*.15),1,5)});add(C-1,1,{kind:'core',r:clamp(1+n,2,5)});
    const link=(a,b)=>{if(a&&b&&!L.some(l=>l.includes(a.id)&&l.includes(b.id)))L.push([a.id,b.id])};
    // The way in touches two of the first three; every row runs across; and a few wires go up and down
    const skip=Math.floor(r()*3);for(let q=0;q<R;q++)if(q!==skip)link(N[0],at(1,q));for(let c=1;c<C-2;c++)for(let q=0;q<R;q++)if(r()<.86||!q)link(at(c,q),at(c+1,q));else link(at(c,q),at(c+1,clamp(q+(r()<.5?-1:1),0,R-1)));for(let c=1;c<C-1;c++)for(let q=0;q<R-1;q++)if(r()<.62||c===1)link(at(c,q),at(c,q+1));const s2=Math.floor(r()*3);for(let q=0;q<R;q++)if(q!==s2||n<3)link(at(C-2,q),N.at(-1));
    // …and there’s always a road
    for(let c=1;c<C-1&&!this.road(0,N.at(-1).id).length;c++){link(at(c,1),at(c+1,1)||N.at(-1));link(at(C-2,s2),N.at(-1))}
    // One of the boxes off the short road has something in it
    const way=new Set(this.road(N[0].id,N.at(-1).id));const off=N.filter(v=>!v.kind&&!way.has(v.id)&&this.near(v.id).length);for(let i=0;i<(n>2?2:1)&&off.length;i++){const v=off.splice(Math.floor(r()*off.length),1)[0];v.kind='cache'}
    this.spikes=1+(skill>=5)+(skill>=10);this.job=null;this.alarm=false;this.trace=null;this.found=0;this.done=null}
  near(i){return this.links.filter(l=>l.includes(i)).map(l=>l[0]===i?l[1]:l[0])}
  get core(){return this.nodes.at(-1)}
  // Fewest wires between two boxes
  road(a,b){const from=new Map([[a,-1]]),q=[a];for(const i of q){if(i===b)break;for(const j of this.near(i))if(!from.has(j)){from.set(j,i);q.push(j)}}if(!from.has(b))return[];const o=[];for(let i=b;i!==-1;i=from.get(i))o.unshift(i);return o}
  time(v){return(1.1+v.r*.55)*(1-clamp(this.skill,0,14)*.032)}
  risk(v){return v.kind==='core'?0:clamp(.04+v.r*.12-clamp(this.skill,-1,14)*.021,.02,.8)}
  can(i){const v=this.nodes[i];return!!v&&!this.done&&!v.mine&&!v.lost&&this.near(i).some(j=>this.nodes[j].mine&&!this.nodes[j].lost)}
  canWall(i){const v=this.nodes[i];return!!v&&!this.done&&v.mine&&!v.lost&&!v.wall&&v.kind!=='in'}
  take(i,spike=false){if(!this.can(i)||this.job)return false;const v=this.nodes[i];if(spike){if(this.spikes<1||v.kind==='core')return false;this.spikes--;this.own(v,true);return true}this.job={i,t:0,of:this.time(v)};return true}
  // A wall slows down whatever’s coming, by about three seconds
  wall(i){if(!this.canWall(i)||this.job)return false;this.job={i,t:0,of:.8,wall:true};return true}
  own(v,quiet){v.mine=true;this.ev.push(['got',v.id,quiet]);if(v.kind==='cache'){this.found++;this.ev.push(['cache',v.id])}if(v.kind==='core'){this.done='in';this.ev.push(['in']);return}if(!quiet&&!this.alarm&&this.r()<this.risk(v)){this.alarm=true;this.ev.push(['alarm',v.id]);this.set(this.core.id)}}
  set(i){const way=this.road(i,0);this.trace={at:i,to:way[1],t:0,of:this.slow(way[1])}}
  slow(i){const v=this.nodes[i];return v?3.7-this.n*.2+clamp(this.skill,0,14)*.06+(v.mine?.7:0)+(v.wall?3:0)+(i===0?1:0):1}
  ev=[];
  step(dt){this.t+=dt;if(this.done)return this.ev.splice(0);
    if(this.job&&(this.job.t+=dt)>=this.job.of){const{i,wall}=this.job,v=this.nodes[i];this.job=null;if(!v.lost){if(wall){v.wall=true;this.ev.push(['wall',i]);if(this.trace?.to===i)this.trace.of+=3}else this.own(v)}}
    if(this.trace&&!this.done){const T=this.trace;T.t+=dt;if(T.t>=T.of){const v=this.nodes[T.to];if(this.job?.i===v.id){this.job=null}v.lost=true;this.ev.push(['lost',v.id]);if(v.kind==='in'){this.done='out';this.ev.push(['out'])}else this.set(v.id)}}
    return this.ev.splice(0)}
  // How long until it finds you, if nothing changes
  get left(){if(!this.trace)return Infinity;const w=this.road(this.trace.at,0);let t=this.trace.of-this.trace.t;for(const i of w.slice(2))t+=this.slow(i);return t}
}
// Somebody sensible at the keys: the easiest road, a wall or two when it’s chasing, and a spike for the worst box. For testing.
export function play(H,{think=.45,careless=false}={}){let wait=0;const cost=(v)=>careless?1:v.kind==='core'?0:H.alarm?H.time(v):H.risk(v)*7+H.time(v)*.25;let guard=0;while(!H.done&&guard++<20000){H.step(1/30);if(H.job||(wait-=1/30)>0)continue;const dist=new Map([[H.core.id,0]]),q=[H.core.id];while(q.length){q.sort((a,b)=>dist.get(a)-dist.get(b));const i=q.shift();for(const j of H.near(i)){const v=H.nodes[j];if(v.lost)continue;const d=dist.get(i)+(H.nodes[i].mine?0:cost(H.nodes[i]));if(!dist.has(j)||d<dist.get(j)-1e-9){dist.set(j,d);q.push(j)}}}
    const o=H.nodes.filter(v=>H.can(v.id)).sort((a,b)=>(dist.get(a.id)??99)+cost(a)-(dist.get(b.id)??99)-cost(b))[0];if(!o)return'stuck';if(!careless&&H.spikes&&o.kind!=='core'&&o.r>=3)H.take(o.id,true);else H.take(o.id);wait=think}return H.done}
