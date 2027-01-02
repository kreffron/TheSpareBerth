// Where the ship is, what’s open on the chart, and what it takes to leave a place behind.
// begun and over are flags; part: which piece of the letter it holds; who: the one you meet there
export const MAP={
  pp:{name:'The Perpetua',begun:'pp-in',over:'pp-done',part:'letter-2',who:'caldis',at:['prom',15,2]},
  om:{name:'Ombra',begun:'om',over:'om-done',part:'letter-3',who:'ledger',at:['terrace',1,6]},
  tn:{name:'Tern',begun:'tn',over:'tn-done',part:'letter-4',who:'cass',at:['post',10,11]},
  br:{name:'Brendan’s Rest',begun:'br',over:'br-done',who:'moru',at:['stair',1,9]},
  ac:{name:'Secunda',begun:'ac',over:'ac-done'},ch:{name:'Earth',begun:'ch',over:'chi-done'}};
export const THREE=['pp','om','tn'];
const F=S=>S.flags;
export const port=S=>S.port||(['ch','ac','br','tn','om'].find(k=>F(S).has(k))||(F(S).has('act2')?'pp':null));
export const over=(S,k)=>F(S).has(MAP[k].over);
export const doneOf=S=>THREE.filter(k=>over(S,k)).length;
// How many pieces of the letter you’re holding: yours, and whatever you’ve found
export const parts=S=>1+THREE.filter(k=>F(S).has(MAP[k].part)).length;
export const COUNT=['none','one','two','three','four'],Count=n=>COUNT[n][0].toUpperCase()+COUNT[n].slice(1);
// Somebody who hasn’t joined you yet can only be met where they live
const HOME={caldis:'pp',ledger:'om',cass:'tn',moru:'br'};
// …and somebody who has left the ship isn’t anywhere (stakes.js)
export const stranger=(S,w)=>(S.gone||[]).includes(w)||!!HOME[w]&&!S.crew.includes(w)&&!(S.bench||[]).includes(w)&&F(S).has('act2')&&port(S)!==HOME[w];
// The first three were always all there on the liner, before there was anybody to swap with
export const TRIO=['juno','tomas','neve'];
export const together=(S,w)=>TRIO.includes(w)&&!(S.gone||[]).includes(w)&&F(S).has('act2')&&port(S)==='pp'&&!F(S).has('pp-table');
// What it says at the top of the screen when there’s nowhere that you have to be
export const chartGoal=S=>{const n=doneOf(S);return over(S,'br')?'Secunda has page two. It’s on the chart, in the cockpit.':n===3?'Four parts, and no way to read them. Brendan’s Rest is on the chart, in the cockpit.':n?`${Count(parts(S))} parts of four. Choose where to look next, on the chart in the cockpit.`:'Three more letters like yours went out: to the Perpetua, to Ombra and to Tern. Choose one on the chart, in the cockpit.'};
// Which side missions go when a place is left for good: the flag that says so, and the missions. Whoever writes the missions says so.
export const CLOSES={};
export const closes=(flag,...titles)=>{const was=CLOSES[flag];CLOSES[flag]=()=>[...(was?was():[]),...titles.flatMap(t=>Object.keys(t))]};
export const lapsed=(S,id)=>Object.keys(CLOSES).some(k=>S.flags.has(k)&&CLOSES[k]().includes(id));
// Fights grow with you by themselves. This does the same for anything that’s a roll. The liner and Ombra were written to be first, and Tern to be third (and the liner’s were 4 too easy whenever you came):
// every world you’ve already finished makes the next one’s rolls 2 harder, and Tern starts 4 easier to make up for it. The Rest is always fourth, and is as written.
const FIRST={pp:4,om:0,tn:-4};
export const tilt=S=>{const k=F(S).has('act2')&&!F(S).has('ac')?port(S):null;return k in FIRST?FIRST[k]+2*THREE.filter(w=>w!==k&&over(S,w)).length:0};
// The last way out of somewhere: says what you’d be leaving unfinished, and lets you think again
export async function goodbye($,flag,where){const l=Object.entries($.S.quests||{}).filter(([k,q])=>!q.d&&CLOSES[flag]().includes(k)).map(([,q])=>q.t);if(!l.length)return true;
  return(await $.ask(`There’s no coming back ${where} after this. Unfinished: ${l.join(', ')}.`,[{id:'go',text:'“We’re done here.”'},{id:'no',text:'“Not yet.”'}])).id==='go'}
