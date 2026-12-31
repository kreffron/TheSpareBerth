// People who aren't the one talking. They turn to whoever is, shift their weight, stand the way they always stand,
// and let it show when something lands. Heads turn by themselves already (view.js, glance); this is everything below the neck.
import * as V from './view.js';import {guess} from './faces.js';
// How each of them stands about
const MANNER={juno:['folded','akimbo','hip','stand'],tomas:['behind','pockets','stand','think'],neve:['hip','pockets','folded','idle'],caldis:['behind','proud','hip','stand'],cass:['behind','oncall','stand'],moru:['idle','stand','hip'],
  sable:['behind','proud'],twin:['behind','proud'],haskin:['behind','stand'],reyes:['behind','proud'],vane:['behind','proud'],hadda:['idle','stand'],odile:['behind','stand']},ANY=[['folded','stand','hip'],['pockets','idle','stand'],['behind','stand','folded'],['akimbo','folded','idle'],['idle','pockets','hip']];
// Somebody at their work, or in a chair, goes on with it. Only people who are standing about join in
const EASY=/^(idle|folded|fold|pockets|behind|akimbo|proud|look|stand|hip|talk|think|oncall|hands)$/;
// What a line does to the people who hear it: what they do, and what their face does
const SHOWS={happy:[['laugh','yes','clap'],'happy'],warm:[['yes','yes','hip'],'warm'],sad:[['downcast','sad','grieve'],'sad'],cross:[['fold','no','folded'],'worry'],shock:[['look','think'],'shock'],worry:[['look','think','fold'],'worry'],tired:[['yes','downcast'],'warm']};
const rough=/\b(no|never|can’t|won’t|nobody|nothing)\b/i,pick=a=>a[Math.floor(Math.random()*a.length)],wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
let on=new Map(),beat=0;
const hash=s=>{let n=5;for(const c of s)n=(n*31+c.charCodeAt(0))>>>0;return n};
const free=f=>f.root?.parent&&f.root.visible&&f.calm&&f.rig!=='bot'&&!f.ghost&&!f.still&&!f.lying&&!f.abed&&!f.sat&&!f.posed&&!f.moving&&!f.near&&!f.daze&&!/^(pass|pair|sat|dead)/.test(f.u?.id||'');
const known=f=>{let q=on.get(f);if(!q){const id=f.u.id==='you'?'':f.u.id;q={turn:f.turn,rest:f.rest,ways:MANNER[id]||ANY[hash(f.u.id+(f.u.look||''))%ANY.length],shift:performance.now()+400+Math.random()*2600,busy:0,n:hash(String(f.u.id))%3};on.set(f,q)}return q};
// Everyone near enough to be part of it
export function company(s,r=5.2){const p=s.root.position;return [...V.viewsOf()].filter(f=>f!==s&&free(f)&&(f.u.side==='hero'||EASY.test(f.rest||'idle')||on.has(f))&&Math.hypot(f.root.position.x-p.x,f.root.position.z-p.z)<r&&Math.abs(f.root.position.y-p.y)<1.4)}
// Round they come, on their feet, not like something on a turntable
function round(f,to,q){const from=f.turn,d=wrap(to-from),ms=320+Math.abs(d)*330,t0=performance.now(),big=Math.abs(d)>.95;q.busy=t0+ms+250;const r=q.r=(q.r||0)+1;if(big)f.go('walk',{fade:.14,rate:.75});const go=()=>{if(q.r!==r||!on.has(f)||!f.root.parent||f.posed||f.sat||f.moving)return;const k=Math.min(1,(performance.now()-t0)/ms);f.turn=from+d*k*k*(3-2*k);if(k<1)requestAnimationFrame(go);else if(big)f.idle()};go()}
function stance(f,q){const l=q.ways.filter(w=>w!==f.rest);f.rest=l[q.n++%l.length];f.idle();if(f.cur)f.cur.timeScale=.85+Math.random()*.25;q.shift=performance.now()+6500+Math.random()*9000}
function show(f,q,n){const d=f.go(n,{once:true,fade:.28}),a=f.cur;if(!d)return;q.busy=performance.now()+d*1000;setTimeout(()=>{if(f.cur===a&&on.has(f))f.idle()},d*1000-190)}
// They're talking now, or being filmed: stop turning them
export const hold=f=>{const q=on.get(f);if(q){q.r=(q.r||0)+1;q.busy=performance.now()+900}};
// Something’s been said. `s` is who said it; nobody, if it’s only being told
export function heard(s,w,t){const me=++beat,now=performance.now();if(!s||!free(s)&&!s.sat&&!s.abed&&!s.lying)return null;hold(s);const L=company(s);for(const[i,f]of L.entries()){const q=known(f);
    setTimeout(()=>{if(me!==beat||!free(f)||performance.now()<q.busy)return;const p=f.root.position,o=s.root.position,a=wrap(Math.atan2(o.x-p.x,o.z-p.z)-f.turn);if(Math.abs(a)>.75&&Math.hypot(o.x-p.x,o.z-p.z)>.5)round(f,f.turn+a-Math.sign(a)*(.22+Math.random()*.2),q);else if(performance.now()>q.shift)stance(f,q)},140+i*170+Math.random()*420)}
  // One of them, or two, can’t help it
  const m=guess(t),k=SHOWS[m],odds=k?.72:/\?\s*$/.test(t)?.4:t.length>60?.34:.12;if(!L.length)return null;const soft={f:[...L].sort((a,b)=>(on.get(a)?.seen||0)-(on.get(b)?.seen||0))[0],m,at:Math.min(3400,t.length*52*.62),soft:true};if(Math.random()>odds)return soft;const who=[...L].sort((a,b)=>(on.get(a)?.last||0)-(on.get(b)?.last||0)+(Math.random()-.5)*4e3).slice(0,m==='happy'&&Math.random()<.5?2:1),at=Math.min(3400,Math.max(500,t.length*52*.62));
  for(const[i,f]of who.entries())setTimeout(()=>{const q=on.get(f);if(me!==beat||!q||!free(f)||performance.now()<q.busy)return;q.last=performance.now();f.feel?.(k?k[1]:'plain',4.5);show(f,q,k?pick(k[0]):/\?\s*$/.test(t)?pick(['think','shrug','look']):rough.test(t)?pick(['no','downcast','yes']):pick(['yes','yes','think']))},at+i*260);
  return{f:who[0],m,at,soft:!k}}
export const filmed=f=>{known(f).seen=performance.now()};
// While the choices are up: nobody freezes
export function waiting(){const now=performance.now();for(const[f,q]of on)if(free(f)&&now>q.busy&&now>q.shift)stance(f,q)}
// It’s finished. Back to what they were doing, the way they were facing
export function over(){beat++;const was=on;on=new Map();for(const[f,q]of was){if(!f.root?.parent)continue;f.rest=q.rest;if(f.u.side==='hero'||!free(f))continue;f.idle();const d=wrap(q.turn-f.turn);if(Math.abs(d)>.12){const from=f.turn,t0=performance.now(),go=()=>{if(on.has(f)||!f.root.parent||f.moving)return;const k=Math.min(1,(performance.now()-t0)/(400+Math.abs(d)*330));f.turn=from+d*k*k*(3-2*k);if(k<1)requestAnimationFrame(go)};go()}}}
