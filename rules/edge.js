// How sharp the other side is. wit: how well they work together (none on Story, more on each setting after it). edge: a small push on their numbers, fight by fight,
// so that a hard fight isn’t twice as hard as the one before it. tools/edge.mjs plays every fight many times over and works out EDGE: [Normal, Hard]. Tough is halfway, unless a third number says otherwise (for a fight where halfway came out harder than Hard).
import * as E from './engine.js';import {EDGE} from './edges.js';
export const NAMES=['Story','Normal','Hard','Tough'],ORDER=[0,1,3,2],WIT=[0,1,3,2];
const dist=(a,b)=>E.dist(a,b);
export const plain=n=>String(n||'').replace(/ \d+$/,'');
export function edgeFor(place,name,diff){if(!diff)return 0;const t=EDGE[place+'|'+plain(name)];if(!t)return diff===1?1:0;return diff===1?t[0]:diff===2?t[1]:t[2]??(t[0]+t[1])/2}
// Mostly it’s how long they last, and only a little how hard they hit: the other way round, people drop before they’ve done anything
export function push(list,e){if(!e)return;for(const u of list){u.hp=u.hpMax=Math.max(1,Math.round(u.hpMax*Math.max(.45,1+.06*e)));for(const w of u.weapons||[]){const n=(E.avg(w.dice)+w.bonus);w.bonus+=Math.round(n*.03*e);w.atk+=Math.round(e*.16)}}}
// What a leader does once, when they’re half beaten and it’s their turn
export const GRIT={
  rally:['Rallies the others','When it’s half beaten, it gets everybody’s shields back up.'],
  dig:['Digs in','When it’s half beaten, its own shield comes back, and it’s harder to hit from then on.'],
  fury:['Loses its temper','When it’s half beaten, it gets faster, and has another attack every turn.']};
export function lead(list,level,wit){if(!wit||level<4)return;const u=list.find(u=>!u.boss&&!/\d$/.test(u.name)&&u.hpMax>=Math.max(...list.map(v=>v.hpMax))*.5&&u.kind!=='turret'&&u.kind!=='pylon');if(!u||u.grit)return;const h=[...u.name].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),k=Object.keys(GRIT);u.grit=k[(list.length<4&&h%3===0)?1:h%3]}
export function rouse(s,u){if(!u.grit||u.roused||u.hp>u.hpMax/2||u.cond.held)return;u.roused=true;const say=(t,x)=>s.on&&s.on({t,...x}),R=u.rank||1;say('roar',{u,person:!u.machine&&u.kind!=='stalker'});
  if(u.grit==='rally'){say('note',{u,text:'On your feet!'});for(const a of[u,...E.friends(s,u).filter(a=>a!==u&&!a.ward&&!a.down&&dist(a,u)<=8)]){a.spMax=Math.max(a.spMax,4+4*R);a.sp=Math.min(a.spMax,a.sp+4+3*R);say('shield',{u:a,sp:a.sp})}}
  else if(u.grit==='dig'){say('note',{u,text:'Digs in'});u.spMax=Math.max(u.spMax,Math.round(u.hpMax*.3));u.sp=u.spMax;u.ac+=2;say('shield',{u,sp:u.sp})}
  else{say('note',{u,text:'Loses its temper'});u.attacks=(u.attacks||1)+1;u.speed+=2;u.move=(u.move??u.speed)+2}}
// How much better a shot is for being the clever one: finish what somebody else started, go for whoever’s keeping the rest alive, and don’t stand in a bunch
export function cunning(s,u,p,w,t,e){const k=u.wit;let v=s.round>2?e*.16*k*(1-(t.hp+t.sp)/Math.max(1,t.hpMax+t.spMax)):0;if(k>1){if(/^(fieldtech|adept|keeper)$/.test(t.cls||''))v+=e*.1*(k-1);if(!w.melee)v-=.6*(k-1)*E.friends(s,u).filter(a=>a!==u&&!a.dead&&dist(a,p)<=1).length}return v}
export const nervous=u=>u.wit>1&&u.hp<u.hpMax*.35?.25:0;
// They don’t all go for the same one of you. Everybody who’s already had somebody’s attention this round is worth less to the next, and for the first two rounds
// anybody who’s hurt is worth less still: a fight where a friend’s on the floor before they’ve had a turn isn’t clever, it’s only over
export const aimed=(s,t)=>s.aim?.r===s.round&&s.aim.n[t.id]||0;
export const crowding=(s,t,e)=>{const early=s.round<3,hurt=1-(t.hp+t.sp)/Math.max(1,t.hpMax+t.spMax);return-e*((early?.7:.22)*aimed(s,t)+(early?.95*hurt:0))};
export const marked=(s,u,t)=>{if(!t)return;if(s.aim?.r!==s.round)s.aim={r:s.round,n:{}};s.aim.n[t.id]=(s.aim.n[t.id]||0)+1};
