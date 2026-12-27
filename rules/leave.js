// Which side missions go when a place is left for good: the flag that says so, and the missions. Whoever writes the missions says so.
export const CLOSES={};
export const closes=(flag,...titles)=>{const was=CLOSES[flag];CLOSES[flag]=()=>[...(was?was():[]),...titles.flatMap(t=>Object.keys(t))]};
export const lapsed=(S,id)=>Object.keys(CLOSES).some(k=>S.flags.has(k)&&CLOSES[k]().includes(id));
// The last way out of somewhere: says what you’d be leaving unfinished, and lets you think again
export async function goodbye($,flag,where){const l=Object.entries($.S.quests||{}).filter(([k,q])=>!q.d&&CLOSES[flag]().includes(k)).map(([,q])=>q.t);if(!l.length)return true;
  return(await $.ask(`There’s no coming back ${where} after this. Unfinished: ${l.join(', ')}.`,[{id:'go',text:'“We’re done here.”'},{id:'no',text:'“Not yet.”'}])).id==='go'}
