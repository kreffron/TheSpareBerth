import {makeHero} from './engine.js';
// The sample party from the rulebook, at any level from 1 to 5.
// names: the captain is the player's hero; the others are companions from Act 1.
const PLAN={vanguard:['tough','critical','tuner','marksman','swift'],infiltrator:['critical','marksman','tough','tuner','swift'],fieldtech:['reserves','tuner','tough','swift','marksman'],adept:['reserves','tuner','tough','swift','marksman']};
// Six ability increases, at 4, 7, 10, 13, 16 and 19: +1 to two abilities, never above 20.
function grow(scores,main,second,third,n){const o={...scores};for(let i=0;i<n;i++){let left=2;for(const k of[main,second,third]){if(left&&o[k]<20){o[k]++;left--}}}return o}
export const gear=l=>({shield:l>=16?'aegis':l>=11?'fleet':l>=6?'heavy':l>=3?'standard':'light',mk:l>=15?3:l>=10?2:l>=5?1:0,amk:l>=15?2:l>=10?1:0});
export function party(level,names=['Juno','Neve','Tomas','Captain']){
  const n=Math.floor((level-1)/3),shield=level>=16?'aegis':level>=11?'fleet':level>=6?'heavy':level>=3?'standard':'light',mk=level>=15?3:level>=10?2:level>=5?1:0,amk=level>=15?2:level>=10?1:0,plate=level>=3?'siege':'assault',t=c=>PLAN[c].slice(0,Math.max(0,Math.floor(level/3)-1));
  const H=(i,cls,scores,second,third,rest)=>makeHero({name:names[i],cls,level,scores:grow(scores,{vanguard:'str',infiltrator:'dex',fieldtech:'int',adept:'wis'}[cls],second,third,n),shield,mk,amk,talents:t(cls),...rest});
  const LOOK={Juno:'juno',Neve:'neve',Tomas:'tomas',Captain:'pilot-m'};
  return[
    H(0,'vanguard',{str:17,dex:12,con:15,int:8,wis:13,cha:10},'con','dex',{armor:plate,weapons:['autocannon','maul'],style:'marksman',skills:['athletics','intimidation']}),
    H(1,'infiltrator',{str:8,dex:17,con:14,int:13,wis:12,cha:11},'wis','con',{armor:'weave',weapons:['smg','monoblade','longrifle'],skills:['stealth','sleight','perception','deception'],expertise:['stealth','sleight']}),
    H(2,'fieldtech',{str:8,dex:14,con:14,int:17,wis:12,cha:10},'wis','con',{armor:'composite',weapons:['laspistol','baton'],skills:['systems','engineering','medicine']}),
    H(3,'adept',{str:10,dex:14,con:14,int:8,wis:17,cha:12},'cha','con',{armor:'weave',weapons:['monoblade','laspistol'],skills:['insight','persuasion','perception']}),
  ].map((u,i)=>Object.assign(u,LOOK[names[i]]&&{look:LOOK[names[i]]}))}
