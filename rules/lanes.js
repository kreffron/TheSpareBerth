// How many of the forty-one lanes are still open. It only ever goes down, and only when the story moves, so that everybody who mentions it agrees.
// The chart in the cockpit shows it from Act 2 on, and the journal keeps what’s known about the letter beside it.
const ALL=41;
// [flag, how many are open once it’s set]. The last one that’s true wins. Each world of Act 2 that’s finished costs two more.
const STEPS=[['act2',29],['ac',19],['a3-lanes',18],['a3-page',15],['a3-session',12],['ac-done',9],['ch',1]];
const WORLDS=['pp-done','om-done','tn-done','br-done'];
export function lanes(S){const f=k=>S.flags.has(k);if(!f('act2'))return null;let n=29-2*WORLDS.filter(f).length;for(const[k,v]of STEPS)if(f(k))n=Math.min(n,v);return{open:n,all:ALL}}
export const lanesLine=S=>{const l=lanes(S);return l?l.open===1?`One lane open, of ${l.all}. Somebody’s holding it.`:`${l.open} lanes open, of ${l.all}.`:''};
