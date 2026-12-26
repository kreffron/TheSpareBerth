// Ringing the changes. Eight bells, each in turn, and the order never the same twice. No graphics, so it can be tested.
// Every row, each bell stays where it is or changes places with a neighbor; that's the whole of the rule.
export const METHODS={
  voyage:{name:'Brendan’s Voyage',text:'You’re on number three. She only wants to go when she’s ready.',n:8,mine:[3],rows:16,gap:.52,ease:.23},
  hunt:{name:'Plain Hunt',text:'Six bells, one rope. Up to the back, and home again.',n:6,mine:[2],rows:13,gap:.56,ease:.22,stake:0},
  bob:{name:'Kestrel Bob',text:'It dodges. So must you.',n:6,mine:[4],rows:25,gap:.48,ease:.19,stake:0,pay:90},
  two:{name:'Two Ropes',text:'One in each hand. Brother Cuddy says that you get used to it.',n:8,mine:[3,6],rows:17,gap:.46,ease:.18,stake:0,pay:200}};
const swap=(r,i)=>{const o=[...r];[o[i],o[i+1]]=[o[i+1],o[i]];return o};
export function rows(id){const M=METHODS[id],n=M.n,o=[Array.from({length:n},(_,i)=>i+1)];while(o.length<M.rows){let r=o.at(-1);const k=o.length-1,odd=k%2===0;if(id==='bob'&&(k+1)%(2*n)===0){// the lead end: second place is made, and the rest dodge
      r=[...r];for(let i=2;i+1<n;i+=2)r=swap(r,i)}else for(let i=odd?0:1;i+1<n;i+=2)r=swap(r,i);o.push(r)}return o}
// The whole touch as one list of strikes: {t, bell, row, pos, mine}. A breath is left after every second row.
export function score(id){const M=METHODS[id],R=rows(id),o=[];let t=2.4;R.forEach((r,i)=>{r.forEach((b,p)=>{o.push({t,bell:b,row:i,pos:p,mine:M.mine.includes(b)});t+=M.gap});if(i%2)t+=M.gap});return o}
export class Ring{
  constructor(id){this.id=id;this.M=METHODS[id];this.S=score(id);this.t=0;this.i=0;this.hits=0;this.near=0;this.miss=0;this.done=false;this.log=[];this.mine=this.S.filter(s=>s.mine)}
  // Time passes. Returns the bells that sounded by themselves, and any of yours that went by without you.
  step(dt){this.t+=dt;const rung=[];while(this.i<this.S.length&&this.S[this.i].t<=this.t){const s=this.S[this.i++];if(!s.mine)rung.push(s)}for(const s of this.mine)if(!s.got&&this.t>s.t+this.M.ease*1.7){s.got='late';this.miss++;rung.push({...s,lost:true})}if(this.i>=this.S.length&&this.mine.every(s=>s.got))this.done=true;return rung}
  // You pull. Returns how it went: 'good', 'near', or 'early' when there was nothing to ring.
  pull(bell){const s=this.mine.find(s=>!s.got&&s.bell===bell&&Math.abs(this.t-s.t)<this.M.ease*1.7);if(!s)return'early';const d=Math.abs(this.t-s.t);s.got=d<this.M.ease?'good':'near';s.d=this.t-s.t;d<this.M.ease?this.hits++:this.near++;return s.got}
  next(){return this.mine.find(s=>!s.got)}
  result(){const n=this.mine.length,q=(this.hits+this.near*.5)/n;return{good:q>=.7,share:Math.round(q*100),hits:this.hits,near:this.near,miss:this.miss,all:this.hits===n}}
}
// Rings itself, for tests and for anybody who would rather listen. sloppy: how far out, in seconds.
export function autoRing(id,r=Math.random,sloppy=.12){const G=new Ring(id),plan=G.mine.map(s=>({s,t:s.t+(r()-.5)*2*sloppy}));while(!G.done&&G.t<400){for(const p of plan)if(!p.d&&G.t>=p.t){p.d=1;G.pull(p.s.bell)}G.step(1/60)}return G.result()}
