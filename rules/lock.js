// A lock you open with your hands. Pins sit on springs, and only one of them is ever holding the barrel: that one pushes back.
// Lift it to the line and wait for the click. Push it too far and it jams, and the pick bends, and somebody may have heard.
import {rng} from './engine.js';
export const PICKS=3;
// skill is the total bonus, -1 to about 14. n is how many pins.
export class Lock{
  constructor(n,skill=0,seed=1){const r=rng(seed);this.n=n;this.r=r;this.band=Math.min(.125,.052+Math.max(-1,skill)*.0056);this.feel=skill>=4;this.sure=skill>=9;
    this.order=[...Array(n).keys()];for(let i=n;--i>0;){const j=Math.floor(r()*(i+1));[this.order[i],this.order[j]]=[this.order[j],this.order[i]]}
    this.pins=this.order.map(()=>({line:.36+r()*.42,y:0,set:false,jam:0,hold:0}));this.at=0;this.picks=PICKS;this.slips=0;this.t=0;this.last=null}
  get next(){return this.order.find(i=>!this.pins[i].set)}
  get done(){return this.pins.every(p=>p.set)}
  get broke(){return this.picks<=0&&!this.done}
  // hand: {i: which pin you're under, lift: 0..1 where you're pushing it, or null when you've let go}. Gives back what happened.
  step(dt,hand){this.t+=dt;const out=[];for(let i=0;i<this.n;i++){const p=this.pins[i];if(p.set)continue;const mine=hand&&hand.i===i&&!p.jam,stiff=i===this.next;
      if(p.jam){p.jam=Math.max(0,p.jam-dt);if(!p.jam)p.y=0;else p.y+=(0-p.y)*Math.min(1,dt*3);continue}
      const want=mine?Math.max(0,Math.min(1,hand.lift)):0,v=mine?(stiff?.95:3.4):5;p.y+=Math.max(-v*dt*2,Math.min(v*dt,want-p.y));
      if(!mine){p.hold=0;continue}
      if(this.at!==i){this.at=i;out.push(['touch',i,stiff])}
      if(!stiff)continue;const d=p.y-p.line;
      if(Math.abs(d)<=this.band){if(!p.hold)out.push(['near',i]);p.hold+=dt;if(p.hold>=.3){p.set=true;p.y=p.line;out.push(['set',i]);if(this.done)out.push(['open'])}}
      else{p.hold=0;if(d>this.band+.085){p.jam=.9;p.y=Math.min(1,p.y+.05);this.slips++;this.picks--;out.push([this.picks>0?'slip':'snap',i])}}}
    return out}
  // Taking your hands off lets the barrel turn back a little: the last pin you set drops
  drop(){for(const p of this.pins)p.hold=0;const l=this.order.filter(i=>this.pins[i].set).at(-1);if(l!==undefined&&!this.done){this.pins[l].set=false;this.pins[l].y=0}}
  // How close the pin under your pick is to its line, 0 to 1: what your fingers and your ears can tell you
  hum(){const p=this.pins[this.at];return!p||p.set||p.jam||this.at!==this.next?0:Math.max(0,1-Math.abs(p.y-p.line)/.34)}
}
