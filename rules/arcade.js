// Two small games from Act 3, without the pictures: hitting a rolled-up sock across Union Station, and landing five fleets from one chair.
// Each keeps its own time. step(dt) gives back what happened, as [what, words]; over says when it’s done.
export const PITCH=[['The fast one',.62,0],['The slow one',1.25,0],['The one that wobbles',.95,1],['The one that thinks about it',1.3,2],['The fast one, again',.56,0]];
export class Sock{
  constructor(r=Math.random){Object.assign(this,{r,t:0,n:0,outs:0,strikes:0,runs:0,hits:0,base:[0,0,0],ball:null,fly:null,wait:1.4,bat:9,cheer:0,over:false,ev:[]})}
  say(k,t){this.ev.push([k,t])}
  adv(k){let r=0;for(let i=0;i<k;i++){r+=this.base[2];this.base=[i===0?1:0,this.base[0],this.base[1]]}this.runs+=r;return r}
  // You swing. How far out you were is everything: 55 thousandths of a second for the roof
  swing(){if(this.bat<.35)return;this.bat=0;this.say('whoosh');const b=this.ball;if(!b||b.hit)return;const e=b.t-b.T,a=Math.abs(e);
    if(a<.055){b.hit=1;this.hits++;const r=this.adv(4);this.strikes=0;this.cheer=1.6;this.fly={t:0,x:e*4,k:3};this.say('roof',r>1?`Through the roof! ${r} of you come home.`:'Through the ROOF!')}
    else if(a<.12){b.hit=1;this.hits++;const k=a<.085?2:1,r=this.adv(k);this.strikes=0;this.cheer=.8;this.fly={t:0,x:e*7,k};this.say('hit',(k===2?'That’s a double. ':'Safe at first. ')+(r?'And somebody scores!':''))}
    else if(a<.2){b.hit=1;this.fly={t:0,x:Math.sign(e)*2.4,k:.5};if(this.strikes<2)this.strikes++;this.say('foul',e<0?'Foul. A bit early.':'Foul. A bit late.')}
    else this.say('miss',e<0?'Much too early.':'Too late.')}
  step(dt){this.t+=dt;this.bat+=dt;this.cheer=Math.max(0,this.cheer-dt);if(this.fly)this.fly.t+=dt;const b=this.ball;
    if(b){b.t+=dt*(b.k===2&&b.t>b.T*.4&&b.t<b.T*.62?.45:1);if(b.hit||b.t>b.T+.3){if(!b.hit){this.strikes++;if(this.strikes>=3){this.outs++;this.strikes=0;this.say('out','Strike three. Somebody’s dad says something.')}else this.say('strike',`Strike ${this.strikes===1?'one':'two'}.`)}this.ball=null;this.wait=1.5}}
    else if(!this.over&&(this.wait-=dt)<=0){if(this.outs>=3||this.n>=9)this.over=true;else{const k=this.n<2?1:Math.floor(this.r()*PITCH.length),[nm,T,w]=PITCH[k];this.ball={t:0,T,k:w,s:this.r()<.5?-1:1};this.n++;this.fly=null;this.say('pitch',nm+'…')}}
    return this.ev.splice(0)}
  result(){return{runs:this.runs,hits:this.hits}}}
// 6 is the hospital tug, and 5 is the mail
export const FLEETS=['Dray','Landfall','Protectorate','Meliora','Annath','Mail boat','Hospital tug'],ARMS=6,TOTAL=16;
const FEUD=(a,b)=>a===0&&b===1||a===1&&b===0;
export class Standby{
  constructor(r=Math.random){Object.assign(this,{r,t:0,berth:Array(ARMS).fill(null),ships:[],landed:0,lost:0,made:0,pick:null,rows:0,next:.4,over:false,ev:[]})}
  say(k,t,x){this.ev.push([k,t,x])}
  choose(id){const s=this.pick=this.ships.find(s=>s.id===id)||null;if(s)this.say('pick',s.w===6?'“We’ve got sick aboard. Any arm. Please.”':s.w===5?'“It’s only the mail.”':`${FLEETS[s.w]}. “We were here first.”`)}
  // Put whoever you’ve picked on an arm. Dray next to Landfall is a row, and takes more than twice as long
  land(arm){const s=this.pick;if(!(arm>=0&&arm<ARMS))return;if(!s)return this.say('no','Tap a ship first.');if(this.berth[arm])return this.say('no','That one’s taken.');this.pick=null;this.ships=this.ships.filter(q=>q!==s);const row=[(arm+1)%ARMS,(arm+ARMS-1)%ARMS].some(i=>this.berth[i]&&FEUD(this.berth[i].w,s.w));
    this.berth[arm]={w:s.w,left:s.stay*(row?2.4:1),row,from:s.r,a:s.a,k:0};if(row)this.rows++;this.landed++;this.say(row?'row':'down',row?'They’ve started shouting across the gap. That’ll take twice as long.':s.w===6?'“God bless you, Control.”':'“Thank you, Control.”',arm)}
  step(dt){this.t+=dt;if((this.next-=dt)<=0&&this.made<TOTAL){const k=this.made++,w=k%5===4?(k%2?6:5):Math.floor(this.r()*5);this.ships.push({w,a:(k*2.4)%(Math.PI*2),r:1.02,patience:w===6?9:15-Math.min(5,k*.3),wait:0,id:k,stay:w===6?4:5+this.r()*4});this.next=Math.max(2,4.6-this.made*.17)}
    for(const s of this.ships){s.r=Math.max(.8,s.r-dt*.05);s.a+=dt*.05*(s.id%2?1:-1);s.wait+=dt;if(s.wait>s.patience){s.gone=true;this.lost++;if(this.pick===s)this.pick=null;this.say('gone',s.w===6?'The hospital tug’s gone to try somewhere else.':`${FLEETS[s.w]}’s given up, and gone off in a huff.`)}}
    this.ships=this.ships.filter(s=>!s.gone);for(let i=0;i<ARMS;i++){const b=this.berth[i];if(b){b.k=Math.min(1,b.k+dt*1.6);b.left-=dt;if(b.left<=0)this.berth[i]=null}}this.over=this.made>=TOTAL&&!this.ships.length&&this.t>5;return this.ev.splice(0)}
  result(){return{landed:this.landed,lost:this.lost}}}
