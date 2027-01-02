// Experience. The whole crew shares one total. Everything you settle pays, and it pays the same whether you settled it by shooting or by talking.
// What each level costs altogether. Cheap to begin with, and dearer as it goes on.
export const NEED=[0,0,250,700,1300,2100,3100,4150,5400,6750,8150,9600,11100,12650,14250,15900,17650,20000,22900,26400,30500];
export const PAY={step:60,fight:60,job:120,check:10};
const LAST=NEED.length-1,WORLDS=['pp','om','tn'],has=(S,f)=>S.flags.has(f);
// An old saved game has no total, so it starts at what its level costs
export const total=S=>Math.max(S.xp||0,NEED[S.level]);
export const due=S=>S.level<LAST&&total(S)>=NEED[S.level+1];
// How far along: what’s been earned since the last level, and what the next one takes
export function toward(S){const l=S.level,x=total(S);if(l>=LAST)return{got:x,of:x,to:0,part:1};const a=NEED[l],b=NEED[l+1];return{got:Math.min(x,b)-a,of:b-a,to:Math.max(0,b-x),part:Math.min(1,(x-a)/(b-a))}}
// In the second act, somebody who's already better than the people there has less to learn from them. It keeps the last few levels for the last part of the story
export const worth=(S,n)=>{if(!has(S,'act2')||has(S,'ac'))return n;const o=S.level-range(S)[1];return o<0?n:Math.round(n*(o<2?.6:.35))};
// The second act ends at level 16, whatever’s been done in it: the rest waits for Secunda
export const TOP2=16;
export function earn(S,n){let w=worth(S,n);if(has(S,'act2')&&!has(S,'ac'))w=Math.max(0,Math.min(w,NEED[TOP2+1]-1-total(S)));S.xp=total(S)+w;return w}
const done=S=>WORLDS.filter(k=>has(S,k+'-done')).length;
// Nobody gets to a world too weak to carry on
export const floorOf=S=>!has(S,'act2')?1:has(S,'ch')?16:has(S,'ac')?14:has(S,'br')?12:6+2*done(S);
// The people in each world are only so good. Come early and they’re a handful. Come back late, and you’ll notice.
const range=S=>!has(S,'act2')?[1,5]:has(S,'ch')?[16,19]:has(S,'ac')?[14,18]:has(S,'br')?[12,16]:[[6,10],[8,12],[10,14],[12,15]][done(S)];
export const foeLevel=S=>{const[a,b]=range(S);return Math.min(Math.max(S.level,a),has(S,'act2')?Math.max(b,Math.floor((S.level+b)/2)):b)};
// Two choices with the same words are the same choice, so trying again pays nothing
export function key(t){let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)}
