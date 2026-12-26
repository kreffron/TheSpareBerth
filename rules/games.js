// The Perpetua's tables, without the furniture: cards, the Orrery and the machines. Fair odds, honestly reported.
export const LIMIT=900; // after this much winnings the house lowers its stakes, very politely
const draw=r=>({n:1+Math.floor(r()*13),s:Math.floor(r()*4)}),val=c=>c.n>9?0:c.n;
export const total=h=>h.reduce((t,c)=>t+val(c),0);
// Nineteen: one to nine, faces are nothing. Closest to nineteen without going over. The house draws to fifteen and wins ties.
export class Nineteen{constructor(r,bet){this.r=r;this.bet=bet;this.you=[draw(r),draw(r)];this.house=[draw(r),draw(r)];this.over=null;if(total(this.you)===19)this.stand()}
  hit(){if(this.over)return;this.you.push(draw(this.r));const t=total(this.you);if(t>19)this.end('bust',0);else if(t===19)this.stand()}
  double(){if(this.over||this.you.length>2)return;this.bet*=2;this.you.push(draw(this.r));if(total(this.you)>19)this.end('bust',0);else this.stand()}
  stand(){if(this.over)return;while(total(this.house)<15)this.house.push(draw(this.r));const h=total(this.house),t=total(this.you);h>19?this.end('house',t===19?3:2):t>h?this.end('win',t===19?3:2):this.end(t===h?'tie':'lose',0)}
  end(how,mult){this.over={how,pay:this.bet*mult,win:mult>0}}
  // What a good reader of faces would tell you
  hint(){const t=total(this.you),h=total(this.house);return t>=17||h<13&&t>=14||t>=15?'stand':'hit'}}
export const WORLDS=['Inari','Ombra','Pell','Tern','Brendan’s Rest','Secunda'];
// One spin: 0 to 5, or -1 for the dark cup in the middle. bets: {w0..w5,in,out: marks}
export const spin=r=>{const n=Math.floor(r()*13);return n===12?-1:n%6};
export const pays=(bets,w)=>Object.entries(bets).reduce((t,[k,b])=>t+(w<0?0:k==='w'+w?b*6:k==='in'&&w<3||k==='out'&&w>2?b*2:0),0);
export const REEL=['cup','cup','cup','cup','bell','bell','bell','star','star','star','ring','ring','swan','comet'];
export const PRIZE={cup:5,bell:12,star:16,ring:45,swan:150,comet:300};
export function pull(r){const at=[0,1,2].map(()=>Math.floor(r()*REEL.length)),s=at.map(i=>REEL[i]);const mult=s[0]===s[1]&&s[1]===s[2]?PRIZE[s[0]]:s.filter(x=>x==='swan').length===2?5:s.filter(x=>x==='cup').length===2?1:0;return{at,s,mult}}
