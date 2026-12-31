// Before a scene’s played: who’d be in it, if it came to a fight? It’s tried out on a copy of the story, with nobody watching, up to the moment when somebody would fire.
import {Story} from './story.js';
const STOP={};
export async function foresee($,id,spots){const text=$.save();let got=null;
  for(const style of['fight','last','first','last2']){let n=0;const pick=os=>{const y=os.find(o=>o.id==='fight');if(y&&style!=='last2')return y;const r=os.filter(o=>!/^(bye|no|done|leave|back|quit)$/.test(o.id)),l=r.length?r:os;return style==='first'?l[0]:l.at(-1)};
    const ui={line(){if(++n>400)throw STOP},ask(p,os){if(++n>400)throw STOP;return pick(os)},chart:()=>null,rolled(){},travel(){throw STOP},levelup(){},refresh(){},end(){},fight(){throw STOP}};
    const T=new Story(ui,7);T.load(text);T.r=()=>.5;T.peek=o=>{got=o;throw STOP};const s=spots[T.S.place](T).find(q=>q.id===id);if(!s)return null;
    try{await s.run(T)}catch(e){if(e!==STOP){if(typeof process!=='undefined'&&process.env?.LOUD)console.error(e);return null}}if(got)break}
  return got}
