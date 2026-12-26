// Aboard the Candlemas: what has been knocking for eleven years.
import {EXTRA} from './guide.js';
// m*: something else, speaking in a voice it has heard. It always uses the face it hasn't got.
export const FOLK={mj:['Juno','echo'],mt:['Tomas','echo'],mn:['Neve','echo'],my:['You','echo'],mc:['Eleven voices','echo'],twelve:['The twelfth','echo'],...Object.fromEntries(Array.from({length:11},(_,i)=>['dead'+(i+1),['Crew of the Candlemas','frozen'+([1,2,3,1,4,2,1,3,2,1,4][i])]]))};
export const TITLES={};
const row=$=>[...Array.from({length:11},(_,i)=>({id:'dead'+(i+1),x:3+i,y:7,turn:Math.PI})),...(!$.has('echo-opened')?[{id:'twelve',x:14,y:7,turn:Math.PI}]:[])];
export const people={candle:row};
export const spots={candle($,p){
  p('out',0,5,'Back through the hatch',async()=>{if($.has('echo-opened'))return $.move('flats',9,7);await $.say([['neve',$.next('cout',['Oh, thank God.','Good. Yes. Out is good. I like out.'])]]);return $.move('flats',9,7)},true);
  if(!$.has('c-hands'))p('hands',5,2,'Marks in the frost',hands);
  if(!$.has('c-tanks'))p('tanks',14,2,'The air store',tanks);
  if(!$.has('c-table'))p('table',20,3,'The crew table',table);
  if(!$.has('echo-opened'))p('crew',10,6,'The crew',crew);else p('crew',10,6,'The crew',rest)}};
Object.assign(EXTRA,{});
const seen=$=>['c-hands','c-tanks','c-table'].filter(f=>$.has(f)).length;

// The way in. Called when the hatch comes off.
export async function enter($){$.set('candle-in');await $.move('candle',1,5);await $.ui.fx?.('echo','hush');
  await $.say([['','No lights. No hum. Your lamp makes a small room in the dark, and the small room moves when you do.'],['tomas','Eleven years, and it isn’t dusty. Dust is people. There ought to be dust.'],['juno','Stay where I can hear you.']]);
  $.goal('Aboard the Candlemas. Find the crew.')}
async function hands($){$.set('c-hands');$.ui.sound?.('joints');await $.say([['','There are hands in the frost. Dozens. Pressed flat, all the way up the wall, as if something had been trying them on.'],['','By the door they’re the size of your own. Further along, the fingers get longer. By the ceiling they have too many places to bend.'],['neve','Nobody that tall ever worked here.'],['','You hold your lamp closer. The newest ones haven’t finished freezing.']])}
async function tanks($){$.set('c-tanks');await $.say([['','Eleven suits on eleven hooks. Eleven tanks. Every gauge says empty.'],['tomas','The valves are shut. They’re all still shut. The seals aren’t broken. How do you empty a tank and not open it?'],['tomas','…The steel’s gone thin. Here. Feel that. As if it had been… licked.'],['juno','Hands off it, Tomas.']])}
async function table($){$.set('c-table');await $.say([['','The table is laid. Eleven cups, eleven spoons, every one of them exactly straight.'],['','Beside each cup there’s a second cup, pressed out of frost. Then a second spoon. Some of them are very bad. They get better as you go down the table.'],['neve','It’s practicing.'],['juno','Practicing what?'],['','At the far end there’s a twelfth place.']])}
async function crew($){
  if(seen($)<1){const a=await $.ask('Your lamp reaches the first pair of boots. There is still time to look round the rest of the ship.',[{id:'on',text:'Go and see them.'},{id:'wait',text:'Not yet.'}]);if(a.id==='wait')return}
  await $.ui.fx?.('echo','row');
  await $.say([['','They’re sitting along the passage in a row, quite neatly, with their helmets off. Someone has put their hands in their laps for them.'],['tomas','The cold would have been quick. At the end. I think it would have been quick.'],['juno','I’ll count them. Somebody ought to.']]);
  await $.ui.fx?.('echo','count');
  await $.say([['juno','…eight. Nine. Ten. Eleven.'],['juno','Twelve.']]);
  await $.ui.fx?.('echo','twelfth');
  await $.say([['','The one at the end hasn’t got a face. It has the place where a face goes.']]);
  await $.ui.fx?.('echo','rise');
  await $.say([['','It gets up the way a thing gets up if it has only ever watched people do it through a wall.']]);
  await $.ui.fx?.('echo','knock');
  await $.say([['mj','…eight. Nine. Ten. Eleven. Twelve.'],['juno','That’s not me. I didn’t say that. That isn’t me talking.'],['my',$.has('echo-knocked')?'Two. One. Two.':'Nobody’s refused. Cut it open.'],['mc','Please. We’re still in here. Please. We’re still in here. Please. We’re'],['','It stops in the middle, like someone lifting a needle off a record. There are hollows in the blank place that weren’t there a minute ago. It turns them toward you, and tips its head to one side. It waits, politely, for you to say something it can use.']]);
  const a=await $.ask('Nobody is breathing. You notice that you aren’t either.',[{id:'hush',text:'Say nothing. Step back. One step.',skill:'stealth',dc:14},{id:'speak',text:'“What do you want?”'},{id:'shoot',text:'Shoot it.'}]);
  if(a.id==='speak'){$.set('echo-spoke');await $.say([['my','What do you want.'],['my','What do you want. What do you want. What do *you* want.'],['','Your own voice, from four places in the dark. It has already got better at being you.']])}
  await $.ui.fx?.('echo','dark');
  await $.say([['','The lamp goes out.']]);
  await $.ui.fx?.('echo','close');
  await $.say([['neve','The ceiling. Captain. The ceiling.']]);
  await $.ui.fx?.('echo','ceiling');
  await $.say(a.id==='hush'&&a.ok?[['','There are five of them. They haven’t heard you move. All five heads are tilted at the place where you were.'],['tomas','Why aren’t they doing anything?']]:[['','There are five of them. All five heads tip over, the same way, at the same moment.'],['tomas','Why aren’t they doing anything?']]);
  await $.say([['juno','They’re waiting for us to breathe out.']]);
  await $.ui.fx?.('echo','end');
  const foes=[['stalker',12,6,'Echo 1'],['stalker',14,5,'Echo 2'],['stalker',5,5,'Echo 3'],['stalker',17,6,'Echo 4'],['stalker',7,3,'Echo 5']];
  const won=await $.fight(a.id==='hush'&&a.ok?foes.filter((_,i)=>i!==2):foes,{goal:{type:'reach',need:3,from:3,zone:[[0,5],[0,6],[1,5],[1,6],[0,7],[1,7]],text:'Beat them, or get three of you back to the hatch.'}});
  $.set('echo-opened','echo-met','knock-done');
  if(!won){await $.move('bay',10,1);await $.say([['','You don’t remember the walk back. Tomas welded the hatch. His hands haven’t stopped shaking.'],['tomas','They weren’t attacking. I keep thinking about it. They were trying to get at the air. They were trying to breathe.']]);return $.quest('knock','Something Knocking','The Candlemas is sealed again. Tell Bett something.')}
  await $.ui.refresh?.();await $.say([['','They come apart like wet paper when they fall. Inside there’s nothing. Inside there’s just a shape for holding breath.'],['tomas','They came for the air. Did you see? They weren’t after us. They wanted what was in the tanks.'],['','In the row by the wall there are eleven. Juno counts them again. Then she counts the four of you.'],['neve','Seal it. Seal it. Seal it.']]);
  $.quest('knock','Something Knocking','Whatever is in the Candlemas learned the distress call from its crew. Tell Bett something.');$.goal('Leave the Candlemas, and weld it shut behind you.')}
async function rest($){await $.say([['',$.next('crest',['Eleven people. You straighten a collar. It seems like the least you can do.','Eleven. You count them every time. You think you always will.'])]])}

// The scene on its own, for anyone who wants to see it without playing up to it
export function sample($){$.begin({name:'Captain',look:'scout-f',origin:'station',background:'soldier',cls:'marshal',path:null});Object.assign($.S,{demo:true,crew:['juno','tomas','neve'],level:4,place:'candle',x:1,y:5});$.set('dockdone','knock-heard','echo-met','metjuno','mettomas');$.muster();$.quest('knock','Something Knocking','Something inside the Candlemas has been knocking for eleven years.')}
