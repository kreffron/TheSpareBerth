// People who are there before the trouble is. They stand about, and they walk up and down, and they can see you coming.
// What they can see is drawn on the floor. Come up quietly from the wrong side and you can catch them out; go round, and they never know.
import * as T from 'three';import * as V from './view.js';
import {Sneak,HALF,path} from '../rules/sneak.js';import {foresee} from '../rules/foresee.js';import {BANDS,WATCH,here,meet} from '../rules/bands.js';import * as E from '../rules/engine.js';import {play} from './sound.js';
const RAYS=22,SEE=5.6,COL=[new T.Color(0x52d8ca),new T.Color(0xffc56e),new T.Color(0xff4a33)],dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
let bands=new Map(),root=null,busy=0,calmUntil=0;const tags=new Map();
const tag=i=>{let e=tags.get(i);if(!e){e=document.createElement('span');e.className='wary';e.hidden=true;document.body.append(e);tags.set(i,e)}return e};
const cone=()=>{const p=new Float32Array((RAYS+2)*3),k=[];for(let i=0;i<RAYS;i++)k.push(0,i+1,i+2);const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(p,3));b.setIndex(k);const q=new T.Mesh(b,new T.MeshBasicMaterial({color:0x52d8ca,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));q.frustumCulled=false;q.renderOrder=3;return q};
// Who's here, and who they turn out to be
export async function post($,marks,spots){const me=++busy,want=new Map();if(window.quick&&!window.handy||V.place.sea){clear();return}
  for(const b of here($))if(marks.some(m=>m.id==='bd-'+b.id))want.set('bd-'+b.id,{ways:1,jump:b.jump});for(const m of marks){const w=WATCH[$.S.place+'|'+m.id];if(w)want.set(m.id,{...w,story:1})}
  for(const[k,b]of bands)if(!want.has(k)){if(b.fought)drop(b);else leave(b);bands.delete(k)}
  for(const[k,w]of want){const sig=[$.S.place,$.S.level,$.S.lost||0,$.S.diff,$.S.crew.join()].join('|'),old=bands.get(k);if(old&&old.sig===sig&&!old.fought){old.mark=marks.find(m=>m.id===k);for(const u of old.list){const f=V.fig(u);if(f)f.root.visible=true}continue}if(old){drop(old);bands.delete(k)}const got=await foresee($,k,spots).catch(()=>null);if(me!==busy)return;if(!got||got.place!==V.place.id||got.list.length<2)continue;
    const b={k,sig,got,w,list:got.list,mark:marks.find(m=>m.id===k)};for(const u of b.list){u.calm=true}await V.prep(b.list);if(me!==busy||V.place.id!==got.place)return;stand(b);bands.set(k,b)}}
function stand(b){const m=V.place.map,walk=V.Bump.walk||m,L=b.list,cx=L.reduce((t,u)=>t+u.x,0)/L.length,cy=L.reduce((t,u)=>t+u.y,0)/L.length;let seed=L[0].x*31+L[0].y*17;const r=()=>(seed=(seed*16807+11)%2147483647)/2147483647;
  const free=(x,y)=>E.open(m[y]?.[x]||'#')&&walk[y]?.[x]!=='#';
  b.sim=new Sneak({map:m,walk,start:[-99,-99],jobs:[],bolts:0,holds:0,guards:L.map((u,i)=>{const face=Math.atan2(cx-u.x,cy-u.y)+(r()-.5)*.8,out=face+Math.PI;
    // Every third one walks about, and one stands with their back to the rest and looks out
    if(i%3===1&&!/walker|pylon|turret/.test(u.kind)){const c=[];for(let y=u.y-4;y<=u.y+4;y++)for(let x=u.x-4;x<=u.x+4;x++)if(free(x,y)&&Math.hypot(x-u.x,y-u.y)>2.5&&!L.some(q=>q.x===x&&q.y===y)&&E.sees({map:m},u,{x,y}))c.push([x,y]);if(c.length){const[x,y]=c[Math.floor(r()*c.length)],a=Math.atan2(x-u.x,y-u.y);return{id:i,far:SEE,beat:[[u.x,u.y,2.4+r()*2,out],[x,y,2+r()*2,a]]}}}
    return{id:i,far:SEE,beat:[[u.x,u.y,9,i%3===2?out:face]]}})},0);
  root??=new T.Group();if(root.parent!==V.scene)V.scene.add(root);b.cones=L.map(()=>{const c=cone();root.add(c);return c});b.figs=L.map((u,i)=>{const f=new V.Figure(u);f.tag.hidden=true;f.ring.visible=false;f.turn=f.root.rotation.y=b.sim.guards[i].face;f.keep=true;return f});b.fresh=true;b.rest=0}
const drop=b=>{for(const c of b.cones){root.remove(c);c.geometry.dispose();c.material.dispose()}for(const u of b.list)if(V.fig(u))V.drop(u);for(let i=0;i<b.list.length;i++)tag(b.k+i).hidden=true};
// It's been talked out, or it's over: they go, on their own feet
const going=[];function leave(b){for(const c of b.cones){root.remove(c);c.geometry.dispose();c.material.dispose()}b.cones=[];b.list.forEach((u,i)=>{tag(b.k+i).hidden=true;const f=V.fig(u);if(!f)return;const g=b.sim.guards[i],m=V.Bump.walk||V.place.map;let best=null;for(let k=0;k<30;k++){const x=Math.round(g.x+(Math.random()-.5)*34),y=Math.round(g.y+(Math.random()-.5)*34),d=Math.hypot(x-g.x,y-g.y)+(b.me?Math.hypot(x-b.me.x,y-b.me.y):0);if(m[y]?.[x]==='.'&&(!best||d>best.d))best={x,y,d}}const w=best&&path(m,[g.x,g.y],[best.x,best.y]);if(!w)return V.drop(u);going.push({u,f,g,w,t:0,p:V.place.id})})}
export function clear(){busy++;for(const b of bands.values())drop(b);bands.clear();for(const q of going.splice(0))V.drop(q.u);root?.removeFromParent()}
// It's come to it. The ones who are standing there are the ones you'll be fighting, from where they've got to
export function handOver($,k){const b=bands.get(k);if(!b)return;const on=new Set();b.list.forEach((u,i)=>{const g=b.sim.guards[i],x=Math.round(g.x),y=Math.round(g.y);if(E.open(V.place.map[y]?.[x]||'#')&&!on.has(x+','+y)&&!b.list.some((q,j)=>j>i&&q.x===x&&q.y===y)){u.x=x;u.y=y}on.add(u.x+','+u.y)});$.expect=b.got}
// A fight's starting: whoever's in it keeps their body, and the floor's wiped
export function hush(foes){for(const b of bands.values()){const mine=foes.includes(b.list[0]);for(const c of b.cones)c.visible=false;for(let i=0;i<b.list.length;i++)tag(b.k+i).hidden=true;if(mine){b.fought=true;for(const u of b.list){u.calm=false;const f=V.fig(u);if(f)f.keep=false}}else for(const u of b.list){const f=V.fig(u);if(f)f.root.visible=false}}}
export const list=()=>[...bands.values()],close=me=>[...bands.values()].some(b=>b.sim.guards.some(g=>dist(g,me)<11));
function look(b,i,near){const G=b.sim.guards[i],c=b.cones[i],d=near;if(d>14){c.visible=false;return}c.visible=true;const p=c.geometry.attributes.position,TS=V.TS,o=V.pos(0,0),ox=o.x,oz=o.z,h=V.ground(ox+G.x*TS,oz+G.y*TS)+.07,m=V.place.map,far=G.far;p.setXYZ(0,ox+G.x*TS,h,oz+G.y*TS);for(let r=0;r<=RAYS;r++){const a=G.face-HALF+2*HALF*r/RAYS,dx=Math.sin(a),dy=Math.cos(a);let k=.3;for(;k<far;k+=.25){const q=m[Math.round(G.y+dy*k)]?.[Math.round(G.x+dx*k)];if(!q||q==='#'||q==='P')break}const X=ox+(G.x+dx*k)*TS,Z=oz+(G.y+dy*k)*TS;p.setXYZ(r+1,X,V.ground(X,Z)+.07,Z)}p.needsUpdate=true;const A=G.alarm;c.material.color.copy(A<.45?COL[0]:COL[1]).lerp(A<.45?COL[1]:COL[2],A<.45?A/.45:(A-.45)/.55);c.material.opacity=(.16+.2*A)*Math.min(1,(14-d)/4)}
export function veil(){for(const b of bands.values()){for(const c of b.cones)c.visible=false;b.list.forEach((u,i)=>tag(b.k+i).hidden=true)}}
// Every frame while you're walking about. Returns what's happened: ['seen', band], or ['jump', band] if you could
export function tick(dt,me){for(let i=going.length;i--;){const q=going[i];q.t+=dt;if(q.p!==V.place.id||q.t>14||!q.w.length){V.drop(q.u);going.splice(i,1);continue}const[x,y]=q.w[0],dx=x-q.g.x,dy=y-q.g.y,d=Math.hypot(dx,dy),s=1.55*dt;if(d<=s){q.g.x=x;q.g.y=y;q.w.shift()}else{q.g.x+=dx/d*s;q.g.y+=dy/d*s;q.f.turn=Math.atan2(dx,dy)}const o=V.pos(0,0);q.f.root.position.set(o.x+q.g.x*V.TS,V.ground(o.x+q.g.x*V.TS,o.z+q.g.y*V.TS),o.z+q.g.y*V.TS);q.f.gait?.(1.55*V.TS)}
  let out=null;for(const b of bands.values()){if(b.fought)continue;b.me={x:me.x,y:me.y};const S=b.sim,D=Math.min(...S.guards.map(g=>dist(g,me)));
    // Walk away far enough, and they settle down again
    if(b.rest===0&&b.fresh){b.fresh=false;if(D<7.5)b.rest=performance.now()+3000}if(b.rest&&(D>9||performance.now()>b.rest&&D>6))b.rest=0;const blind=b.rest>0;
    for(const[k]of S.step(dt,blind?{x:-99,y:-99,moving:false,move:'slow'}:me)){if(k==='what'&&D<10)play('turn');if(k==='caught'&&!blind)out=['seen',b]}
    let alert=0;S.guards.forEach((g,i)=>{const f=b.figs[i],o=V.pos(0,0),x=o.x+g.x*V.TS,z=o.z+g.y*V.TS,d=dist(g,me);f.root.position.set(x,V.ground(x,z),z);f.turn=g.face;if(f.rig==='bot'){if(g.moving!==f.wasM)g.moving&&f.clips?.Run?f.go('Run'):f.idle()}else if(g.moving)f.gait(g.state==='go'?2.3:1.7);else if(f.wasM!==g.moving||f.wasS!==g.state)f.tin?f.idle():f.go(g.state==='beat'?['idle','stand','talk','behind'][i%4]:'look',{fade:.3});f.wasM=g.moving;f.wasS=g.state;alert=Math.max(alert,g.alarm);look(b,i,blind?99:d);
      const e=tag(b.k+i),show=!blind&&g.alarm>.08&&d<16,s=show&&V.project(f.root.position,2.25);e.hidden=!show||!s.on;if(!e.hidden){e.textContent=g.alarm>=.8?'!':'?';e.className='wary'+(g.alarm>=.8?' hot':'');e.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(-50%,-100%)`;e.style.setProperty('--a',g.alarm)}});
    if(!out&&!blind&&b.w.jump&&alert<.45&&S.guards.some(g=>dist(g,me)<4.6&&E.sees({map:V.place.map,units:[]},{x:Math.round(me.x),y:Math.round(me.y)},{x:Math.round(g.x),y:Math.round(g.y)})))out=['jump',b]}
  return out}
// They've had their say, or you've walked off in the middle of it: leave them be until you've gone away and come back
export function settle(k){const b=bands.get(k);if(!b)return;b.rest=performance.now()+6000;for(const g of b.sim.guards){g.alarm=0;g.state='beat';g.back=true;g.way=[]}b.sim.caught=null}
export const isBand=k=>bands.has(k);
export async function spring($,b){if(b.w.story){$.hush=true;$.leap=b.w.jump;try{await b.mark.run($)}finally{$.hush=false;$.leap=null;$.sprung=false}}else await meet($,b.k.slice(3),'jump')}
export async function spotted($,b){$.spotted=true;try{await b.mark.run($)}finally{$.spotted=false}}
