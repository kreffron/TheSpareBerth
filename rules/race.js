// Punt racing on the Black Mere: the river, the boats and what they hit. No graphics, so it can be tested.
import {rng} from './engine.js';
export const COURSES={
  loop:{name:'The Landing Loop',text:'Six hundred meters of easy water. Mind the stumps.',length:600,seed:11,bend:.55,width:9,every:19,pace:.95,stake:20,purse:60},
  elbow:{name:'The Elbow',text:'It bends the wrong way in the middle. Fast water, if you can stay in it.',length:760,seed:29,bend:.95,width:7.6,every:16,pace:.965,stake:50,purse:160},
  dark:{name:'The Long Dark',text:'No lamps but your own, and something moving in the reeds.',length:920,seed:53,bend:.85,width:7,every:13,pace:1.01,stake:100,purse:350}};
export const RIVALS=[{id:'mags',name:'Mags',look:'mags',skill:.985,nerve:.9},{id:'dacre',name:'Dacre',look:'dacre',skill:.955,nerve:.6},{id:'teo',name:'Teo and the cat',look:'teo',skill:.935,nerve:1}];
// On Tern they sail instead
export const SAILORS=[{id:'pip',name:'Pipaluk',look:'pip',skill:.985,nerve:.9},{id:'sten',name:'Sten',look:'sten',skill:.955,nerve:.7},{id:'berth',name:'Bertha',look:'plowlet',skill:.94,nerve:.4}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class Race{
  constructor(id,seed=1){const C=this.C=COURSES[id],r=rng(C.seed);this.id=id;this.r=rng(seed);this.t=0;this.state='ready';const n=C.length+80,f=[r()*6,r()*6,r()*6];this.px=[0];this.pz=[0];this.th=[];this.w=[];
    for(let s=0;s<=n;s++){const k=clamp(s/60,0,1),th=C.bend*k*(.6*Math.sin(s/62+f[0])+.4*Math.sin(s/27+f[1]));this.th.push(th);this.w.push(C.width*(1+.22*Math.sin(s/41+f[2]))+(s<30?3:0));if(s){this.px.push(this.px[s-1]+Math.sin(th));this.pz.push(this.pz[s-1]-Math.cos(th))}}
    // What’s in the water. d: how far from the middle, left is minus.
    this.things=[];let side=1;for(let s=52;s<C.length-14;s+=C.every*(.75+r()*.5)){const w=this.wide(s)-1.4,k=r();side=-side;const d=side*r()*w*.85;if(k<.5)this.things.push({k:'stump',s,d,r:1});else if(k<.72)this.things.push({k:'lily',s,d:d*.8,r:2.3});else this.things.push({k:'lamp',s,d:d*.7,r:1.5});
      if(r()<.4)this.things.push({k:r()<.6?'stump':'lamp',s:s+4+r()*3,d:clamp(-d+(r()-.5)*2,-w,w),r:1});if(r()<.3)this.things.push({k:'fast',s:s+8,d:-side*r()*w*.5,r:1.6,len:14})}
    if(id==='dark'||id==='whole')for(let s=200;s<C.length-60;s+=150)this.things.push({k:'snip',s,d:0,r:1.3,sway:this.wide(s)*.7,o:r()*6});
    this.boats=[{id:'you',you:true,skill:1},...(C.ice?SAILORS:RIVALS)].map((b,i)=>({...b,s:6-(i?0:0),d:[-1.2,3.4,-5.2,6.6][i]*.8*(this.wide(6)/9),v:0,h:0,wind:1,bump:0,lamps:0,done:0,got:new Set()}))}
  wide(s){return this.w[clamp(Math.round(s),0,this.w.length-1)]}
  at(s,d,o={}){const i=clamp(Math.floor(s),0,this.px.length-2),k=clamp(s-i,0,1),th=this.th[i]+(this.th[i+1]-this.th[i])*k;o.x=this.px[i]+(this.px[i+1]-this.px[i])*k+Math.cos(th)*d;o.z=this.pz[i]+(this.pz[i+1]-this.pz[i])*k+Math.sin(th)*d;o.th=th;return o}
  where(o){return o.sway?o.d+Math.sin(this.t*.8+o.o)*o.sway:o.d}
  // steer −1..1, push: lean on the pole. dt in seconds.
  move(b,steer,push,dt){if(b.done){b.v*=Math.exp(-dt*.8);b.s+=b.v*dt;return}
    b.bump=Math.max(0,b.bump-dt);const pole=push&&b.wind>.02&&!b.bump;b.wind=clamp(b.wind+(pole?-.3:.085)*dt,0,1);b.pole=pole;
    let top=(pole?13.4:9.6)*b.skill*(b.you?1:this.C.pace);b.h+=(steer*.62-b.h)*Math.min(1,dt*5);
    const bend=(this.th[Math.min(this.th.length-1,Math.round(b.s)+4)]-this.th[clamp(Math.round(b.s),0,this.th.length-1)])/4; // the river leans on you in a bend
    b.d+=(Math.sin(b.h)*b.v*1.05-bend*b.v*b.v*.16)*dt;
    for(const o of this.things){const ds=b.s-o.s;if(ds<-3||ds>(o.len||0)+3)continue;const dd=b.d-this.where(o);
      if(o.k==='fast'){if(ds>=0&&ds<=o.len&&Math.abs(dd)<o.r+.6){top*=1.42;b.fast=.3}continue}const hit=Math.hypot(ds,dd)<o.r+.55;if(!hit)continue;
      if(o.k==='lily')top*=.52;else if(o.k==='lamp'){if(!b.got.has(o)){b.got.add(o);b.lamps++;b.wind=Math.min(1,b.wind+.35);b.ding=1}}else if(!b.bump&&!b.got.has(o)){b.got.add(o);b.bump=.75;b.v*=.28;b.d+=Math.sign(dd||1)*.8;b.knock=1}}
    for(const q of this.boats)if(q!==b&&!q.done&&Math.abs(q.s-b.s)<2.4&&Math.abs(q.d-b.d)<1.25){const g=Math.sign(b.d-q.d||1);b.d+=g*2.4*dt;q.d-=g*2.4*dt;b.rub=.2}
    const w=this.wide(b.s)-.7;if(Math.abs(b.d)>w){b.d=Math.sign(b.d)*w;if(b.v>5)b.scrape=1;top*=.6;b.h*=.4}
    b.fast=Math.max(0,(b.fast||0)-dt);b.v+=(top-b.v)*Math.min(1,dt*(b.v>top?3.2:1.5));b.s+=b.v*Math.cos(b.h)*dt;if(b.s>=this.C.length)b.done=this.t}
  // A sensible boatman: look ahead, pick the clearest line, lean on the pole when it’s straight.
  think(b,nerve=1){const look=10+b.v*.7,w=this.wide(b.s+look)-1.6;let best=null;for(let i=-4;i<=4;i++){const d=i/4*w;let c=Math.abs(d)*.12+Math.abs(d-b.d)*.32;for(const o of this.things){const ds=o.s+(o.len||0)-b.s;if(ds<0||o.s-b.s>look+6)continue;const g=Math.abs(this.where(o)-d),near=1.4-(o.s-b.s)/(look+6);if(o.k==='stump'||o.k==='snip')c+=g<o.r+1.1?9*near*nerve:0;else if(o.k==='lily')c+=g<o.r+.6?4*near:0;else if(o.k==='lamp'&&!b.got.has(o))c-=g<1.2?2:0;else if(o.k==='fast')c-=g<1.4?3:0}if(!best||c<best.c)best={c,d}}
    const e=best.d-b.d;return[clamp(e*.55,-1,1),b.wind>.55&&Math.abs(e)<1.5||b.pole&&b.wind>.12]}
  step(dt,steer,push){if(this.state==='ready')return;this.t+=dt;for(const b of this.boats){if(b.you)this.move(b,steer,push,dt);else{const[s,p]=this.think(b,b.nerve);const lag=clamp((this.boats[0].s-b.s)/90,-.05,.06);const k=b.skill;b.skill=k*(1+lag);this.move(b,s,p,dt);b.skill=k}}}
  order(){return[...this.boats].sort((a,b)=>(b.done?1e6-b.done:b.s)-(a.done?1e6-a.done:a.s))}
  place(){return this.order().findIndex(b=>b.you)+1}
  go(){this.state='go'}
}
// Races itself, for tests and for anyone who would rather watch
export function autoRace(id,seed=1,sloppy=0){const R=new Race(id,seed),r=rng(seed+9);R.go();let s=0,p=false,k=0;while(!R.boats[0].done&&R.t<200){if((k-=1/30)<0){[s,p]=R.think(R.boats[0]);s+=(r()-.5)*sloppy;k=sloppy*.4}R.step(1/30,s,p)}const you=R.boats[0];return{place:R.place(),time:you.done,lamps:you.lamps,hits:[...you.got].filter(o=>o.k!=='lamp').length}}
