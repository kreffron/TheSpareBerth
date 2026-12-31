// Act 1: The Spare Berth. Everything that is said and everything that can happen.
import * as Boxes from './boxes.js';import {title} from './character.js';
import {DOCK,STAGE} from './dock.js';
import {PLACES} from './places.js';import {shift} from './where.js';import * as Streets from './streets.js';import * as Bands from './bands.js';
import * as I from './inari.js';
import * as R from './road.js';
import * as H from './hearing.js';
import * as F from './favors.js';
import * as M from './more.js';
import * as Loot from './loot.js';import * as Wires from './wires.js';import * as A from './aboard.js';import * as D from './deeper.js';import * as K from './shops.js';
import * as C from './candle.js';
import * as N from './canteen.js';import * as Eve from './evenings.js';
import * as P from './perpetua.js';
import * as O from './ombra.js';import * as Chart from './chart.js';import * as Back from './back.js';import {port} from './leave.js';
import {WORLDS,EXTRAS} from './worlds.js';
// id: [name, which figure to use]
export const PEOPLE={you:['You',null],juno:['Juno','juno'],tomas:['Tomas','tomas'],neve:['Neve','neve'],rusk:['Overseer Rusk','rusk'],orr:['Orr','raider'],box:['',null],hall:['',null],wen:['Wen','wen'],
  reyes:['Corporal Reyes','reyes'],bram:['Old Bram Tully','bram'],dov:['Dov','dov'],voss:['Dr. Halima Voss','voss'],haskin:['Director Haskin','haskin'],orlan:['Delegate Adisa Orlan','orlan'],pia:['Pia','pia'],...Object.fromEntries(['miner','miner-f','orun-m','clerk','miner-f'].map((l,i)=>['m'+(i+1),['Miner',l]])),imani:['Imani','imani'],sable:['Commander Sable','sable'],radio:['Emergency band',null],customs:['Customs cutter',null],...I.FOLK,...R.FOLK,...H.FOLK,...F.FOLK,...M.FOLK,...D.FOLK,...K.FOLK,...C.FOLK,...N.FOLK,...Eve.FOLK,...Streets.FOLK,...P.FOLK,...O.FOLK,...Object.assign({},...WORLDS.map(w=>w.names))};
// What each chapter leads to
const wire=$=>{$.dice=(who,lines)=>F.dice($,who,lines);$.after={kestrel:afterKestrel,hearing:H.nightfall}};
export async function start($){wire($);const S=$.S;
  await $.ui.fx?.('space','flying');
  await $.say([['','The Hyades, 2847. Nineteen worlds, a hundred and fifty-three light-years from Earth, and every breath on every one of them was made by somebody, and gets paid for.'],
    ['','You’re captain of the Spare Berth. She’s small and slow, and she carries the mail. One letter of it came from Earth, sealed with wax. You keep that one under your mattress.'],...(S.again?[['','You’ve had the oddest feeling all week that you know what it says. It’s on the tip of your tongue. It’s been there all week.']]:[])]);
  await $.move('ship',21,7);await customs($)}
// The first thing you’re asked to decide, before you’ve had a coffee
async function customs($){await $.say([['tomas','Captain. There’s a patrol cutter behind us. They want the passenger list.'],['customs','Good morning, Spare Berth. Protectorate customs. How many aboard, please, and what names?'],
    ['tomas','You, me and Juno. And Juno ran out on a debt, to the people we’re flying toward. If she’s on a list, they’ll have read it before we land.']]);
  const a=await $.ask('The channel’s open. Customs is waiting.',[{id:'two',text:'“Two. Me and my engineer.”',skill:'deception',dc:11},{id:'three',text:'“Three. Juno Abara’s got the spare berth, and her fare’s paid.”'},{id:'break',text:'Make the radio die.',skill:'systems',dc:11}]);
  if(a.id==='three'){$.set('log-three');$.stand('protectorate',1);await $.say([['customs','Abara. One moment. …There’s a notice against that name, Captain. I only write the list. Who reads it isn’t my department.'],['tomas','You could’ve said two.'],['','He says it kindly enough. Then he goes and finds something to tighten.']])}
  else if(a.ok){$.set('log-two');await $.say(a.id==='two'?[['customs','Two. Thank you, Captain. Mind how you go.'],['tomas','I’ve never heard you do that before. You’re very good at it. I’ll be thinking about that.']]:[['','You turn one dial, slowly. Customs says something about a form, and then something about a fish, and then nothing at all.'],['tomas','I’ll put it back. In a bit. No hurry.']])}
  else{$.set('log-three','log-caught');$.stand('protectorate',-1);await $.say([...(a.id==='two'?[['customs','Two. My screen’s got three, Captain, and one of them’s lying down.']]:[['customs','We can still hear you, Captain. We can hear you turning the dial.']]),['customs','I’ll put Juno Abara, shall I? There’s a notice out on her, and she’s the only one who’d be worth the bother.'],['tomas','Well. You tried. She’ll like that you tried.']])}
  $.goal('Somebody ought to tell Juno. She’s in the commons, the big room in the middle of the ship.')}

const folk={
  ship($){const o=[];if(!$.has('fire'))o.push({id:'juno',x:10,y:7,turn:-1.6},{id:'tomas',x:20,y:6,turn:1.6});else if(!$.has('fireout'))o.push({id:'juno',x:8,y:7,turn:-1.6},{id:'tomas',x:2,y:9,turn:1.6});
    if($.has('fireout')&&!$.S.crew.includes('juno'))o.push({id:'juno',x:8,y:7,turn:1.6},{id:'tomas',x:7,y:8,turn:1.6});
    if($.has('imani-aboard'))o.push({id:'imani',x:12,y:3,turn:0});return o},
  bay:()=>[],
  town($){const f=$.S.flags,o=[{id:'reyes',x:25,y:7,turn:-1.6},{id:'dov',x:8,y:13,turn:.5},{id:'amal',x:10,y:13,turn:-.5},{id:'bram',x:5,y:14,turn:1.6},{id:'voss',x:20,y:2,turn:0},{id:'haskin',x:4,y:2,turn:0},{id:'orlan',x:12,y:3,turn:0},{id:'pia',x:15,y:9,turn:0},{id:'imani',x:20,y:14,turn:3.1}];return o.filter(p=>!(p.id==='imani'&&$.any('imani-aboard'))&&!(p.id==='haskin'&&f.has('raid')))},
  mine:()=>[],space:()=>[]};

const baseSpots={
  ship($){const S=$.S,o=[],p=(id,x,y,label,run)=>o.push({id,x,y,label,run});
    if(!$.has('fire')){const u=$.has('underway');p('juno',10,7,'Juno',u?askJuno:junoTalk);p('tomas',20,6,'Tomas',u?askTomas:tomasTalk);if(u)p('nap',7,1,'Lie down for a bit',nap);else p('letter',7,1,'Your bunk',letter);if(!u&&$.has('metjuno','mettomas'))p('seat',22,7,'The pilot’s seat',R.arrive)}
    else if(!$.has('fireout'))p('fire',4,7,'Fire!',fire);
    else if(!$.has('answered'))p('radio',22,7,'Emergency radio',radio);
    else if(!$.has('dockdone'))o.push({id:'down',x:20,y:1,label:'Airlock, to Cutter’s Dock',exit:true,run:dock});
    if($.has('dockdone')){if(!$.has('leaving'))o.push({id:'out',x:20,y:1,label:'Airlock, to the dock',exit:true,run:async()=>{await $.move('bay',16,6)}});if($.has('free'))p('cast',22,7,'Cast off',cast);p('rest',7,1,'Sleep (full rest)',async()=>{$.rest(true);await $.ui.fx?.('fade');await $.say([['','You sleep. Everyone aboard is mended, and the lockers are full again.']])});
      if($.has('imani-aboard'))p('imani',12,3,'Imani',async()=>$.say([['imani','Mama says there are six cabins. I counted. She’s right.']]))}
    return o},
  bay:()=>[],
  town($){const o=[],p=(id,x,y,label,run)=>o.push({id,x,y,label,run});
    p('reyes',25,7,'Corporal Reyes',reyes);p('dov',8,13,'Dov',dov);p('amal',10,13,'Amal',N.amal);p('bram',5,14,'Old Bram',bram);p('voss',20,2,'Dr. Voss',voss);if(Eve.eve($))o.push({id:'fn-supper',x:7,y:13,label:'Your table at the Second Shift',run:supper});if(!$.has('raid'))p('haskin',4,2,'Director Haskin',haskin);p('orlan',12,3,'Delegate Orlan',orlan);p('pia',15,9,'Pia',pia);
    if(!$.has('imani-done')&&$.S.crew.includes('juno'))p('imani',20,14,'Imani',imani);
    if(!$.any('ledger','raid'))p('records',5,1,'Bond records',records);
    if($.has('codes')&&!$.any('lock-order','order-paper'))p('file',5,1,'File the release',codes);
    if($.has('tunnel'))p('shaft',0,8,'Old tunnel',async()=>{await $.move('mine',1,6);if(!$.has('lock-clamps'))$.goal('Follow the old tunnel to the clamp motors on the far side.')});p('stairs',13,11,'Stairs to the Lower Row',async()=>$.move('under',1,7));
    p('dock',27,9,'To the dock',async()=>$.move('bay',1,6));return o},
  mine($){const o=[],p=(id,x,y,label,run)=>o.push({id,x,y,label,run});if(!$.has('shaftclear'))p('crew',9,6,'Voices ahead',shaft);else if($.has('gal-done')&&!$.has('collapse'))p('motor',22,5,'Clamp motors',motor);p('back',0,6,'Back to town',async()=>$.move('town',1,8));return o},
  space:()=>[]};
// Each place: the main story first, then everything in inari.js.
const ALL=Object.keys(PLACES),late=$=>$.has('dockdone');
const MODS=[I,H,F,M,D,K,C,P,O];
const more=($,id,l,k=[])=>{const e=[...EXTRAS.flatMap(w=>w.people($,id)),...k];return e.length?[...l.filter(q=>!e.some(z=>z.id===q.id)),...e]:l};
export const people=Object.fromEntries(ALL.map(id=>[id,$=>[...shift(id,id==='town'?Eve.people($,people_[id]($)):people_[id]($)),...Streets.people($,id)]]));
export const spots=Object.fromEntries(ALL.map(id=>[id,$=>{const l=shift(id,id==='town'?Eve.spots($,spots_[id]($)):spots_[id]($));Streets.spots($,id,q=>{if(!l.some(o=>o.id===q.id))l.push(q)});Bands.spots($,id,q=>l.push(q));return l}]));
const people_=Object.fromEntries(ALL.map(id=>[id,$=>{if($.has('act2'))return Back.gone($,id,more($,id,P.people[id]?.($)||O.people[id]?.($)||(id!=='ship'&&WORLDS.find(w=>w.open($)&&w.doors.some(d=>d.a===id))?.people($,id))||(id==='ship'?[...($.has('imani-aboard')?[{id:'imani',x:12,y:3,turn:0}]:[]),...A.people($)]:[]),K.late.people[id]?.($)));const o=[...(folk[id]?.($)||[]),...(R.people[id]?.($)||[])];if(late($))for(const m of MODS)for(const p of m.people[id]?.($)||[])if(!o.some(q=>q.id===p.id))o.push(p);return o}]));
const spots_=Object.fromEntries(ALL.map(id=>[id,$=>{wire($);if($.has('act2')){const l=act2Spots($,id);if(l.length)Boxes.add($,id,(id,x,y,label,run)=>l.push({id,x,y,label,run}));return l}const o=baseSpots[id]?.($)||[],p=(id,x,y,label,run,exit)=>{if(!o.some(q=>q.id===id))o.push({id,x,y,label,run,exit})};R.spots[id]?.($,p);if(late($)){for(const m of MODS)m.spots[id]?.($,p);I.spots.add($,id,p);Boxes.add($,id,p)}if(id==='ship')A.spots.ship($,p);else loot($,id,o,p);return o}]));
function loot($,id,o,p){Wires.spots($,id,(k,x,y,...r)=>{if(!o.some(q=>Math.abs(q.x-x)<2&&Math.abs(q.y-y)<2))p(k,x,y,...r)});Loot.spots($,id,(k,x,y,...r)=>{if(!/^cup/.test(k)||!o.some(q=>Math.abs(q.x-x)<2&&Math.abs(q.y-y)<2))p(k,x,y,...r)})}
// Act 2: only what belongs to it, and the ship you live in
const HOME=/^(rest|imani|talk-|caldiscabin|crewpick|tender|star|leave|ledgercabin)/;
function act2Spots($,id){const o=[],p=(id,x,y,label,run,exit)=>{if(!o.some(q=>q.id===id))o.push({id,x,y,label,run,exit})};P.spots[id]?.($,p);O.spots[id]?.($,p);for(const w of WORLDS)w.spots($,id,p);K.late.spots[id]?.($,p);if(id==='ship'){for(const q of baseSpots.ship($))if(HOME.test(q.id)&&!o.some(z=>z.id===q.id))o.push(q);for(const m of MODS)if(m!==P)m.spots.ship?.($,(id,...x)=>HOME.test(id)&&p(id,...x));A.spots.ship($,p)}else loot($,id,o,p);return Back.later($,id,o)}
// Quick travel from the journal, between places already seen
const ENTRY={ship:[20,2],bay:[2,6],town:[26,9],under:[1,7],works:[1,7],flats:[1,5],mine:[1,6]};
const ENTRY2={ship:[20,2],prom:[15,2],casino:[26,7],suites:[1,5],opera:[13,13],crew:[1,5],drive:[1,6],baggage:[1,6]};
// Every way in to each place, off the doors themselves
const doorTo=(w,k)=>w.doors.find(d=>d.b===k&&Array.isArray(d.to))?.to;
const SHUT=/^(dark|spine|meadow|lungs|tunnel|tower|seabed|hulk|relief|plague)$/;
function shore($){const seen=k=>k!==$.S.place&&$.S.seen.includes(k),k=port($.S);if(!$.has('ac')&&Chart.hot($))return[];
  if(k==='pp')return $.has('pp-in')?Object.keys(ENTRY2).filter(seen):[];if(k==='om')return $.has('om')?Object.keys(O.ENTRY).filter(seen):[];
  const w=WORLDS.find(w=>w.id===({tn:'tern',br:'rest',ac:'ring',ch:'chicago'})[k]);if(!w||!w.open($)||SHUT.test($.S.place))return[];return[...new Set(w.doors.map(d=>d.b))].filter(q=>seen(q)&&!SHUT.test(q)&&doorTo(w,q)&&w.route($,q))}
export const reachable=$=>Eve.eve($)?[]:$.has('act2')?shore($):late($)&&!$.has('leaving')?Object.keys(ENTRY).filter(k=>k!==$.S.place&&($.S.seen||[]).includes(k)&&(k!=='mine'||$.has('tunnel'))):[];
export const travel=($,k)=>$.has('act2')?$.move(k,...(k==='ship'?[20,2]:({pp:ENTRY2,om:O.ENTRY}[port($.S)]||{})[k]||WORLDS.map(w=>doorTo(w,k)).find(Boolean))):k==='ship'?enterShip($):$.move(k,...ENTRY[k]);

// ---------- Prologue ----------
async function junoTalk($){if($.has('metjuno'))return $.say([['juno','Go on. I’m not going anywhere until Inari.']]);
  if($.has('log-two'))$.like('juno',1);if($.has('log-caught'))$.like('juno',1);
  await $.say([['juno','You’re up. There’s coffee, if you’re feeling brave.'],...($.has('log-two')?[['juno','I heard. There’s only two of us aboard. I’ll try and take up less room.'],['juno','…Thank you.']]:$.has('log-caught')?[['juno','I heard. You told them I wasn’t here, and I was snoring at the time.'],['juno','Nobody’s stuck their neck out for me since spring. Don’t make a habit of it.']]:$.has('log-three')?[['juno','I heard. So I’m on the list. It’s all right. It’s my name, I’ve had it for years.'],['juno','I’d just got used to nobody knowing where I was.']]:[]),['juno','Ten hours to Inari, with the stop. I’ve been counting.']]);let n=0;const q=new Set();
  while(n<3){const a=await $.ask('Juno waits.',[{id:'why',text:'Why go back to a moon that wants you in a cell?',if:!q.has('why')},{id:'owe',text:'How much do you owe them?',if:!q.has('owe')},{id:'stay',text:'You can stay aboard as long as you like.',if:!q.has('stay')},{id:'enough',text:'Get some rest.'}]);q.add(a.id);n++;
    if(a.id==='why'){await $.say([['juno','Because my daughter’s still on it. Imani. She’s nine.'],['juno','Bonds pass down. If I don’t clear mine by the time she’s fourteen, it’s hers.']]);$.set('imani-known')}
    if(a.id==='owe')await $.say([['juno','Forty-one thousand. I was born owing eleven.'],['juno','I ran mine rescue for Dray for sixteen years. They charge you for the air you use bringing people out.']]);
    if(a.id==='stay'){await $.say([['juno','That’s what the name’s about, isn’t it? Spare Berth.'],['juno','My mother set an extra plate every night of her life. Same reason, I think.']]);$.like('juno',1)}
    if(a.id==='enough')break}
  $.set('metjuno');if($.has('mettomas'))ready($);else $.goal('Tomas is in the cockpit, up at the front. He wants a word.')}
const ready=$=>$.goal('Next stop’s Kestrel Station, for fuel, and you’ve three parcels to drop there. Sit down in the pilot’s seat when you’re ready.');
async function tomasTalk($){if($.has('mettomas'))return $.say([['tomas','Still the same number. I checked again.']]);
  await $.say([['tomas','Captain. Look at this and tell me I’m tired.'],['tomas','The lane from Earth to Secunda. Transit time’s crept up nine percent since spring. Lanes don’t creep.']]);
  const a=await $.ask('He turns the screen toward you.',[{id:'sci',text:'Read the drift data.',skill:'science',dc:12},{id:'trust',text:'You built engines for Oyelaran. What do you think?'},{id:'tired',text:'You’re tired.'}]);
  if(a.id==='sci')await $.say(a.ok?[['@','It isn’t noise. It steps. Somebody is changing a setting, a little at a time.'],['tomas','On purpose. That’s what I thought. I was hoping you’d laugh.']]:[['@','It could be anything. Solar weather. A bad clock.'],['tomas','It could. It isn’t.']]);
  if(a.id==='sci'&&a.ok)$.set('drift');
  if(a.id==='trust'){await $.say([['tomas','I think I quit because I asked that question out loud.']]);$.like('tomas',1)}
  if(a.id==='tired')await $.say([['tomas','I am tired. The number’s still nine.']]);
  $.set('mettomas');if($.has('metjuno'))ready($);else $.goal('Juno’s in the commons, in the middle of the ship. See how she’s holding up.')}
async function letter($){if(!$.has('sawletter')){await $.say([['','The letter is where you left it, under the mattress. Heavy paper. Real wax.'],['','Addressed in ink: Resident M. Achterberg, Secunda. By hand only.']]);$.set('sawletter')}
  const a=await $.ask('The seal is unbroken.',[{id:'leave',text:'Put it back.'},{id:'lore',text:'Study the seal.',skill:'lore',dc:13,if:!$.has('seal')}]);
  if(a.id==='lore'){await $.say(a.ok?[['@','Earth’s own seal, not the Protectorate’s. And a small mark under it: two of four.']]:[['@','It’s a seal. It’s sealed.']]);$.set(a.ok?'seal':'seal-missed')}}
async function afterKestrel($){await $.move('ship',8,2);$.set('underway');await $.say([['tomas','Full tanks. Four hours to Inari. I’m going to go and listen to the engine.'],['juno',$.has('varo-talked')?'You talked him down. Nobody’s ever talked one down.':'You didn’t have to do that. With Varo. Most people would’ve taken the two thousand.'],['juno','I’m not good at this part. So. Thank you. That’s it. That’s the part.']]);$.goal('Four hours to Inari, and nothing to do. Ask Juno and Tomas what you’re flying into, or lie down in your cabin.')}
const nap=async $=>{await $.say([['','You take your boots off, and lie down on top of the letter.']]);await alarm($)};
// What a newcomer would want to know, from the two people who’d know it
async function askJuno($){const q=new Set();for(;;){const a=await $.ask('Juno’s got her feet up on somebody else’s chair.',[{id:'dray',text:'Who’s Dray?',if:!q.has('dray')},{id:'bond',text:'What’s a bond, exactly?',if:!q.has('bond')},{id:'plan',text:'What’ll you do when we get there?',if:!q.has('plan')},{id:'bye',text:'I’ll let you rest.'}]);q.add(a.id);if(a.id==='bye')return;
  await $.say(a.id==='dray'?[['juno','Dray Consolidated. They dig the ore, and they own the dome, the beds and the air in it. There’s one town on Inari, and it’s theirs.']]:a.id==='bond'?[['juno','It’s what you owe them. Rent, food, air. It goes up faster than you can work it off, and when you die, your children get it.'],['juno','Nobody leaves till it’s paid. I left.']]:[['juno','Find Imani. Put her on a ship. I hadn’t got any further than that.']])}}
async function askTomas($){const q=new Set();for(;;){const a=await $.ask('Tomas is listening to the wall.',[{id:'lanes',text:'Tell me about the lanes again.',if:!q.has('lanes')},{id:'earth',text:'Why would Earth be sending letters by hand?',if:!q.has('earth')},{id:'bye',text:'Carry on.'}]);q.add(a.id);if(a.id==='bye')return;
  await $.say(a.id==='lanes'?[['tomas','There’s a gate at each end, and it’s a few days between them instead of a few hundred years. A company called Oyelaran looks after them. So did I, once.'],['tomas','If they ever shut, that’s it. Whatever you’ve got is what you’ve got.']]:[['tomas','So that nobody at this end reads it first. The Protectorate, that’s Earth’s government out here, reads everything.'],['tomas','I’d stop thinking about it, if I were you. I haven’t managed to.']])}}
async function alarm($){$.set('fire');await $.ui.fx?.('fire',[[1,6],[2,7],[1,8],[3,6]]);await $.ui.refresh?.();
  await $.say([['','Every light on the ship goes red.'],['juno','Smoke. Aft.'],['tomas','Captain! Engine room’s burning, and I’m on the wrong side of it!']]);$.goal('The engine room is on fire, and Tomas is inside. Get aft.')}
async function fire($){const S=$.S;await $.say([['juno','I’ve got the hose. It won’t reach. Your ship, your call.']]);
  const a=await $.ask('Tomas is behind the flames.',[{id:'synth',text:'Walk in. You don’t need the air.',if:S.hero.origin==='synth'},{id:'vent',text:'Vent the engine room to space for four seconds.',skill:'systems',dc:12,hack:2},{id:'valve',text:'Force the suppression valve by hand.',skill:'athletics',dc:12},{id:'go',text:'Go in after him. It will hurt.'}]);
  if(a.id==='synth')await $.say([['','You walk through it. Heat is information, and you ignore it.'],['tomas','I will never complain about your coffee again.']]);
  if(a.id==='vent')await $.say(a.ok?[['','The hatch opens. The fire goes out. The hatch closes.'],['tomas','Four seconds. I counted. I counted fast.']]:[['','The hatch sticks. Four seconds becomes nine.'],['','Tomas is blue when you reach him, and breathing.'],['tomas','Remind me to oil that.']]);
  if(a.id==='valve')await $.say(a.ok?[['','The valve gives with a scream, and foam takes the room.']]:[['','The valve shears off in your grip. Juno kicks the pipe until it gives up.']]);
  if(a.id==='go'){const u=$.party[0];u.hp=Math.max(1,u.hp-3);await $.say([['','You go in low, find a collar, and pull.'],['tomas','You came in. You could have vented it.']]);$.like('tomas',1);$.like('juno',1)}
  if(a.id!=='go'&&a.id!=='synth'&&!a.ok)$.set('fire-bad');
  await $.ui.fx?.('fire',[]);$.set('fireout');await $.ui.refresh?.();
  await $.say([['tomas','That wasn’t the engine. Somebody cut the coolant line. Clean as a surgeon.'],['','Something falls over in the commons. Then something else.'],['juno','We’re three people on this ship. I count three of us in here.']]);
  await $.join('juno');await $.join('tomas');
  if($.S.again&&!$.has('again-met')){$.set('again-met');await $.say([['','There’s a pair of gloves in the pocket of your coat. They’re not yours. They’re exactly the shape of your hands.'],['tomas','Where’d you get those?'],['juno','Captain? You’ve got a look on. Like you’ve just remembered where you left something.']]);const a=await $.ask('It’s nearly there.',[{id:'say',text:'“Have we done this before?”'},{id:'no',text:'“It’s gone.”'}]);await $.say(a.id==='say'?[['juno','What, been set on fire? Weekly.'],['tomas','She means it kindly. …I’d a dream about a long table. I don’t know why I’m saying that.']]:[['juno','It’ll come back. Things do.']]);$.loot('w.other')}
  await $.say([['','The maintenance drones have crawled out of the mail crates.'],['','Cover only helps when it stands between you and them. Stay behind the tables and lockers.']]);
  if($.has('crates-found'))await $.say([['juno','Two. There were three in the crate.'],['tomas','I’ve got the third one’s batteries in my pocket. I’d like that remembered.']]);const won=await $.fight([['drone',15,6,'Stowaway Drone 1'],['drone',14,9,'Stowaway Drone 2'],['drone',17,7,'Stowaway Drone 3'],['drone',13,7,'Stowaway Drone 4'],['drone',16,9,'Stowaway Drone 5'],['drone',18,6,'Stowaway Drone 6']].slice(0,$.has('crates-found')?4:6));
  if(!won){$.set('drones-won');await $.say([['','You come to with Tomas’s hand on your collar. The drones have stopped. Your cabin has been taken apart.'],['juno','They shut themselves off when they couldn’t find it. Whatever it is.']])}
  await $.level(2);
  const b=await $.ask('One drone is still twitching.',[{id:'read',text:'Read its orders.',skill:'systems',dc:12,hack:2},{id:'space',text:'Throw it out of the airlock.'}]);
  if(b.id==='read'){await $.say(b.ok?[['@','It had one search term. A Protectorate seal.'],['@','They weren’t sent to kill us. The fire was to get us out of the way. They were sent to find a letter.']]:[['@','Wiped itself as I opened it. Whoever built this knew their trade.']]);if(b.ok)$.set('drone-orders')}
  else await $.say([['juno','Satisfying. Not useful, but satisfying.']]);
  await $.say([['juno','So. What are you carrying, Captain?']]);
  const c=await $.ask('Both of them are looking at you.',[{id:'truth',text:'A sealed letter from Earth. I don’t know what it says.'},{id:'lie',text:'Company invoices.',skill:'deception',dc:12},{id:'mine',text:'That’s my business.'}]);
  if(c.id==='truth'){await $.say([['tomas','Earth doesn’t write letters. Earth sends notices.'],['juno','Then somebody’s frightened of it. Thank you for telling us.']]);$.set('told');$.like('juno',1);$.like('tomas',1)}
  else if(c.id==='lie'){await $.say(c.ok?[['tomas','Invoices. Right. Dray does love an invoice.']]:[['juno','Try that again when I’m less tired and you’re better at it.']]);$.set('lied');if(!c.ok)$.like('juno',-1)}
  else{await $.say([['juno','It was. Then it set fire to Tomas.']]);$.set('kept');$.like('tomas',-1)}
  await $.say([['','Then the radio starts, up front. Three knocks. Three knocks. Three.']]);$.goal('Someone is calling on the emergency band. The receiver is in the cockpit.')}
async function radio($){await $.say([['radio','Any ship. Any ship. Cutter’s Dock, Inari. Thirty-one people sealed in a container, and the air is going. I can’t open it alone.'],['juno','That knock. That’s a shaft signal. I taught it to half that moon.']]);
  for(;;){const a=await $.ask('The channel is open.',[{id:'come',text:'We’re coming.'},{id:'who',text:'Who sealed them in?',if:!$.has('asked')},{id:'no',text:'We’re a courier. We’re not a rescue.',if:!$.has('refused')}]);
    if(a.id==='who'){$.set('asked');await $.say([['radio','The company that owns the container.'],['juno','Dray.']]);continue}
    if(a.id==='no'){$.set('refused');await $.say([['tomas','Nobody’s refused air, water or a berth. That’s not a poster, Captain. That’s the only reason any of us are alive out here.'],['juno','I’ll walk there from orbit if I have to.']]);$.like('juno',-1);continue}
    break}
  $.set('answered');await $.say([['radio','Thank you. Hurry. My name’s Neve.']]);await $.ui.fx?.('space','inari');await $.say([['','Inari hangs in front of Amateru like a coal in front of a furnace.'],['juno','That’s it. I’d hoped it’d got smaller.'],['tomas','She’ll be in Cutter’s Dock, whoever she is. I’m putting us down next to it.']]);await $.move('ship',18,7);$.goal('You’ve landed at Inari. Thirty-one people are shut in a container on the dock, and Neve can’t open it alone. Go out by the airlock.')}

// ---------- Cutter's Dock ----------
async function dock($){await $.move('bay',4,7);$.goal('Get the container open.');await $.join('neve');await $.ui.fx?.('stage',STAGE);let end=await $.scene(DOCK);
  if(end==='fight'){let foes=[['enforcer',...STAGE.foes[0],'Overseer Rusk'],['trooper',...STAGE.foes[1],'Dray Trooper'],['raider',...STAGE.foes[2],'Hired Gun 1'],['raider',...STAGE.foes[3],'Hired Gun 2'],['drone',...STAGE.foes[4],'Dray Drone']];foes=foes.filter(f=>f[0]!=='drone'&&(f[0]!=='raider'||!$.has('walked')&&f[3]==='Hired Gun 1'));end=await $.fight(foes,{goal:{type:'clock',rounds:8,text:'The air in the container is running out.'}})?'won':'lost'}
  $.set('dock-end-'+end,'dockdone');
  if(end==='lost'){await $.say([['','You wake on a clinic floor. The knocking has stopped.'],['orr','I opened it. Twenty minutes after you went down. I should have done it twenty minutes before.'],['','Twenty-seven of thirty-one walked out.'],['juno','We were late. That’s all it ever is. Late.']]);$.set('late')}
  else{await $.ui.fx?.('walkout',end==='give'?4:5);const[h,p]=DOCK.endings[end];await $.say([['',p]]);if(end==='give')$.like('neve',-2);if(end==='air'||end==='won')$.like('juno',1);
    if(end!=='give')await $.say([['wen','There’s a baby in there who has never seen a sky. I’m going to show her one, and I’m going to tell her your name.']])}
  await $.say([['','Four clamps close on the hull of the Spare Berth, one after another.'],['tomas','That’s the whole dock. We’re locked down.'],['','A voice on every speaker: by order of Director Haskin, no ship leaves Inari until the missing shift is accounted for.'],['tomas','Three locks on a dock like this. The power’s been cut, over at the Air Works. The order’s on Haskin’s desk. And the clamps are pinned by hand, down under Shaft Nine. We need all three.'],['neve','And here I was hoping for one large wrench.']]);
  $.set('seen-row');await Eve.arrive($)}
const supper=async $=>{await Eve.supper($);if($.has('row-morn')){await plan($);goals($)}else Eve.goal($)};
// Three things at once is a lot. Pick one, and the map points at that.
async function plan($){await $.say([['','The bell goes, and they open the gates.'],['juno','Whatever we’re doing, we’re doing it today. I’m not lying there listening to that again.'],['tomas','Three locks. We could do them in any order, but I’d sooner not do them all at once.']]);
  const a=await $.ask('Where do we start?',[{id:'clamps',text:'The clamps. There’s an old tunnel, and an old man who knows it.'},{id:'power',text:'The power. It’s only a walk to the Air Works.'},{id:'order',text:'The order. Let’s go and see Director Haskin.'}]);$.set('first-'+a.id);
  await $.say(a.id==='clamps'?[['juno','Old Bram, then. He’ll be in the canteen. He was always in the canteen.']]:a.id==='power'?[['juno','Down the stairs, through the Lower Row, out the far side. Mind your head.']]:[['juno','Biggest door in the square. Wipe your feet. He notices.']])}
// The three locks
const LOCKS={'lock-power':'power, at the Air Works beyond the Lower Row','lock-order':'the order, from Director Haskin or the Assembly','lock-clamps':'the clamps, under Shaft Nine. Old Bram knows the tunnels'};
const goals=$=>{const left=Object.keys(LOCKS).filter(k=>!$.has(k)),one=left.find(k=>$.has('first-'+k.slice(5)));$.goal(`Free the ship: ${3-left.length} of 3 locks open. ${one?'You’re starting with '+LOCKS[one]+'.':'Still shut: '+left.map(k=>LOCKS[k]).join('; ')+'.'}`)};
export async function locks($,text){const n=Object.keys(LOCKS).filter(k=>$.has(k)).length;await $.say([['',text]]);if(n===1){await Eve.second($);await $.level(3)}if(n===2)await $.level(4);if(n<3)return goals($);await freed($)}

// ---------- Cutter's Row ----------
const proof=$=>['dock-log','charts','ledger','witness','pumplog'].filter(f=>$.has(f)).length;
async function reyes($){if($.has('metreyes')&&$.any('witness','reyes-no'))return $.say([['reyes',$.has('witness')?'I pressed the uniform. It still fits. Mostly.':'Nothing to report, Captain. There never is.']]);
  if(!$.has('metreyes')){await $.say([['reyes','Corporal Reyes, Protectorate garrison, Inari.'],['you','Where’s the rest of it?'],['reyes','You’re looking at it. We were forty. Pay stopped two years back. I kept the post.']]);$.set('metreyes');if($.has('log-caught'))await $.say([['reyes','You’ll be the Spare Berth. Customs sent me a note about you. “Cannot count.” It’s the first post I’ve had since winter, so thank you.']]);if($.has('dock-end-court'))await $.say([['reyes','You’re the one who told Rusk there was a court. I haven’t laughed like that since the funeral.']])}
  const a=await $.ask('He stands straight.',[{id:'why',text:'Why stay?',if:!$.has('reyes-why')},{id:'clamps',text:'Can you open the clamps?',if:!$.has('reyes-clamps')},{id:'witness',text:'Stand up in the Assembly and say what you’ve seen.',skill:'persuasion',dc:14,lever:['reyes-why']},{id:'order',text:'“Corporal. That’s an order.”',if:$.S.hero.background==='soldier'},{id:'bye',text:'Carry on, Corporal.'}]);
  if(a.id==='why'){$.set('reyes-why');await $.say([['reyes','I swore I’d hold it until I was relieved. Nobody’s relieved me.'],['reyes','If I go, then it’s true. You understand? If I go, they really have gone.']]);return reyes($)}
  if(a.id==='clamps'){$.set('reyes-clamps');await $.say([['reyes','Not me. The Assembly could lift the order, under the Common Air. Delegate Orlan. He’d need proof, and he’d need to be brave on the same day.']]);return reyes($)}
  if(a.id==='order'||a.id==='witness'&&a.ok){$.set('witness');$.stand('protectorate',1);await $.say([['reyes','Yes. All right. I’ve been waiting two years for somebody to ask me to do my job.']])}
  else if(a.id==='witness'){$.set('reyes-no');await $.say([['reyes','And say it for whom? Who’d write it down?'],['','He looks at the empty barracks, and does not look at you again.']])}}
async function dov($){if(!$.has('metdov')){$.set('metdov');await $.say([['dov','Welcome to the Second Shift. Soup’s hot. The rest is a lie.'],['amal','The soup isn’t hot either.'],['dov',$.has('dock-end-fever')?'Half my regulars are hiding from your plague. Word to the wise: Voss isn’t fooled.':$.has('dock-end-give')?'I heard what you traded. You’ll still get soup. Everyone gets soup. You just won’t get conversation.':'You’re the ones from the dock. Sit. You don’t pay in here. Not tonight.']])}
  if($.active('plate')&&$.any('hollis-home','hollis-stay'))return I.plateEnd($);
  const a=await $.ask('He keeps wiping the same clean cup.',[{id:'second',text:'Who’s the second plate for?',if:$.has('plate-heard')&&!$.has('plate-asked')},{id:'town',text:'What’s this town really like?'},{id:'plate',text:'Who’s the empty place for?'},{id:'bye',text:'Thanks, Dov.'}]);
  if(a.id==='town')await $.say([['dov','You owe the company for the air. You work to pay for the air. You breathe harder when you work. It’s elegant.'],['dov','Old Bram knows the tunnels. The doctor knows the lungs. Haskin knows the price. Orlan knows better, God help him.'],['amal','And I know how many bowls we’re short. Ask him that one.']]);
  if(a.id==='second')return I.plateStart($);
  if(a.id==='plate')$.set('plate-heard');if(a.id==='plate')await $.say([['dov','Whoever needs it. My father’s rule. There’s been someone in it every night for thirty years.'],['dov','Lately I’ve had to set two. Don’t tell my wife.']])}
async function bram($){if($.active('eleven')&&!$.has('tag-bram'))return F.tag($,'bram');if($.active('promise')&&$.has('tank')&&!$.has('tank-given'))return I.tankTo($);if($.has('tunnel')&&!$.has('dice-bram')){const a=await $.ask('Bram has a cup of dice by his elbow.',[{id:'dice',text:'Threes?'},{id:'way',text:'How do I find the tunnel again?'},{id:'bye',text:'Evening, Bram.'}]);if(a.id==='bye')return;if(a.id==='dice')return F.dice($,'bram',['I’ve been playing this since before the dome leaked. Sit.','You’ll not beat me. You might. You’ll not.'])}if($.has('tunnel'))return $.say([['bram','West gate, then left where the lamps stop. Mind your head. I never did.']]);
  await $.say([['bram',$.has('late')?'You were late. So was everyone. Sit down anyway.':$.has('dock-end-give')?'My granddaughter’s breathing because of you. Wen isn’t home because of you. I haven’t worked out what to say yet.':'My granddaughter was in that box. Eight days old. Say what you need and stop standing up.']]);
  const saved=!$.any('late','dock-end-give');const a=await $.ask('He has forty years of dust in his hands.',[{id:'ask',text:'We need a way to the dock clamps that isn’t the front door.',if:saved},{id:'talk',text:'Help us, and nobody else gets boxed.',skill:'persuasion',dc:13,if:!saved&&!$.has('bram-no')},{id:'dig',text:'Say nothing. Pick up a shovel, and go and find out.',if:!saved&&$.has('bram-no')},{id:'hands',text:'You drilled Shaft Nine. I can tell by the thumbs.',if:$.S.hero.background==='dockhand'},{id:'soup',text:'Another time.'}]);
  if(a.id==='soup')return;if(a.id==='talk'&&!a.ok){$.set('bram-no');return $.say([['bram','Everyone who ever said that to me had clean hands.']])}
  if(a.id==='dig')await $.say([['','It takes most of a shift. When you come back in, you can’t quite close your fingers.']]);
  $.set('tunnel');await $.say([['bram','Shaft Nine. Closed on paper, six years. There’s a service tunnel off it that comes up right under the clamp motors.'],['bram','Closed on paper, I said. The clamp pins are at the far end. There’s a crew down there tonight, off the books, on half air. Haskin has guns on them. Go careful.'],['','He draws it on the table in spilled soup.']])}
async function voss($){if($.any('charts','voss-no'))return $.say([['voss',$.has('charts')?'Use them. I kept copies because I hoped someone would ask.':'I have patients, Captain.']]);
  await $.say([['voss','If you’re bleeding, sit. If you’re not, be quick.']]);if($.has('dock-end-fever'))await $.say([['voss','You’re the one who invented a plague. I’ve had two hundred people at that door since. Not one was ill, and three real ones went home rather than queue.']]);
  const a=await $.ask('She doesn’t look up from the bed.',[{id:'read',text:'Read the charts at the foot of the beds.',skill:'medicine',dc:13},{id:'ask',text:'What are the miners really dying of?',skill:'insight',dc:14},{id:'medic',text:'I’m a medic. Where do you need hands?',if:$.S.hero.background==='medic'},{id:'heal',text:'We could use patching up.'},{id:'bye',text:'Sorry to bother you.'}]);
  if(a.id==='heal'){for(const u of $.party)u.hp=u.hpMax;return $.say([['voss','Sleeve up. Look at the wall.'],['','Everyone is mended. She doesn’t send a bill.']])}if(a.id==='bye')return;
  if(a.id==='medic'){await $.say([['','Two hours, forty patients, one working oxygen line.']])}
  if(a.id==='medic'||a.ok){$.set('charts');await $.say([['voss','Thin air. Six months of it. Someone set the dome two points under the legal line and pocketed the difference.'],['voss','They aren’t sick. They’re being rationed. Take the charts.']])}
  else{$.set('voss-no');await $.say([['voss','Those are private, and so am I. Out.']])}}
async function haskin($){if(!$.has('methaskin')){$.set('methaskin');await $.say([['haskin','Captain. Haskin. Do sit. I was hoping we could be adults.'],['haskin','Thirty-one people walked off a shift. If that’s free, then so, strictly, is the next one, and in a month nobody’s running the pumps. You’ve seen what happens to a dome with no pumps?']])}
  const a=await $.ask('His tea is still steaming. His hands are not quite steady.',[{id:'deal',text:'What would you take to lift the order?'},{id:'read',text:'What is he afraid of?',skill:'insight',dc:14,if:!$.has('haskin-read')},{id:'air',text:'You’re running the dome two points thin.',if:$.has('charts')&&!$.has('haskin-air')},{id:'bye',text:'We’re done here.'}]);
  if(a.id==='read'){$.set('haskin-read');return $.say(a.ok?[['@','You haven’t heard from your own head office.'],['haskin','Five weeks. I’ve sent nine messages. I’m running a moon on a guess, Captain. If I let go of one thing, I let go of all of it.']]:[['haskin','You’re staring. Is there something on my collar?']])}
  if(a.id==='air'){$.set('haskin-air');return $.say([['haskin','Do you know what replacement scrubbers cost? Neither do I. Nobody will quote me. There are none.'],['haskin','I chose two points for everyone over nothing for some. Tell me which number you’d have picked.']])}
  if(a.id==='deal'){await $.say([['haskin','Sign the shift back over. Names, not bodies. They return to work Monday, no penalties, and I sign your release.'],['neve','He’s asking you to sell them politely.']]);
    const b=await $.ask('He slides a form across the desk.',[{id:'sign',text:'Sign it.',if:!$.any('lock-order','order-paper')},{id:'no',text:'No.'}]);
    if(b.id==='sign'){$.set('deal');$.stand('dray',2);$.stand('landfall',-1);$.like('neve',-2);$.like('juno',-1);await $.say([['','The pen is a good one. He stamps your release before the ink is dry.'],['juno','They’ll be back in the dark by Monday.'],['haskin','And breathing. It’s one line in the accounts, Captain. It’s the only line.'],['you','It’s thirty-one names.']]);return M.paper($,'It says RELEASE, in triplicate.')}
    await $.say([['haskin','Then I hope you like it here.']])}}
async function records($){await $.say([['','A terminal, a locked drawer, and Director Haskin’s back.']]);
  const a=await $.ask('You have about a minute.',[{id:'lift',text:'Lift the key from his coat.',skill:'sleight',dc:14},{id:'hack',text:'Go in through the terminal.',skill:'systems',dc:15,hack:4},{id:'force',text:'Break the drawer and be loud about it.'},{id:'bye',text:'Not now.'}]);if(a.id==='bye')return;
  if(a.id!=='force'&&a.ok){$.set('ledger','codes');await $.say([['@','Bond ledger. Every name, every parent, every child. And the release codes, on a sticky note. People are wonderful.'],['juno','Imani’s in here. They’ve already printed her badge.']]);return codes($)}
  $.set('raid');await $.say([['haskin','Guards! Guards, please.'],['','You take the whole drawer, and go out of the front door with it under your arm.'],['','They’ve heard him. There’s a man with a rifle up on the weighing stage already, and the steps are on the far side.']]);await $.move('town',28,17,true);
  const won=await $.fight([['trooper',33,22,'Company Guard 1'],['trooper',35,20,'Company Guard 2'],['gunner',38,21,'Company Gunner'],['raider',30,25,'Hired Gun 1'],['raider',34,26,'Hired Gun 2']],{exact:true,goal:{type:"alarm",who_:"Hired Gun 1",text:"One of them’s running to ring the shift bell. Stop him, or there’ll be more of them."}});$.stand('dray',-1);
  if(won){$.set('ledger','codes');await $.say([['','You put the drawer down on the steps of the stage, and go through it there, with half the street watching.'],['juno','Imani’s in here. They’ve already printed her badge.']]);return codes($)}
  await $.say([['','You wake on the plaza with your pockets emptied and Dov holding a cup to your mouth.'],['dov','They don’t want martyrs. Bad for the numbers.'],['dov','And somebody left this under a soup bowl. Didn’t see who. It’s got a nice stamp on it.']]);if(!$.any('lock-order','order-paper')){$.set('bycodes');await M.paper($,'It is a release form, already signed.')}}
async function codes($){if($.any('lock-order','order-paper'))return;const a=await $.ask('You hold the release codes.',[{id:'use',text:'File the release now, in Haskin’s name.'},{id:'wait',text:'Keep them quiet. The ledger is worth more in public.'}]);
  if(a.id==='use'){$.set('bycodes');$.like('neve',1);await $.say([['neve','Clean. I like you.']]);return M.paper($,'The form prints itself, slowly.')}$.set('holdcodes');await $.say([['juno','Orlan needs to see this. The whole hall does.']])}
async function orlan($){if($.has('vote'))return $.say([['orlan','I still can’t feel my hands. Go, before I think about it.']]);const n=proof($);
  if(!$.has('metorlan')){$.set('metorlan');await $.say([['orlan','Adisa Orlan. I speak for four thousand people, and Dray pays for the microphone.'],['orlan','I can lift the lockdown. One sentence, under the Common Air. The last delegate who used that sentence is a clerk on Tern now.'],['orlan','Bring me something nobody can call a rumor. Two things would be better than one.']])}
  if($.any('lock-order','order-paper')&&n<2)return;
  const a=await $.ask(`Proof in hand: ${['nothing yet','one thing','two things','three things','four things','everything'][n]}.`,[{id:'vote',text:'Lay it all out in front of the hall.',skill:'persuasion',dc:n>=3?12:n===2?14:19,lever:['oldlaw'],if:n>0&&!$.has('vote-lost')},{id:'lore',text:'Quote her the oldest law, the long version.',if:$.S.hero.background==='scholar'&&n>1&&!$.has('vote-lost')},{id:'bye',text:'I’ll be back.'}]);
  if(a.id==='bye')return;if(a.id==='vote'&&!a.ok){$.set('vote-lost');return $.say([['','He reads it to a full hall. It fails by nine votes.'],['orlan','They were ashamed. I saw it. Ashamed is close. It just isn’t enough to open a door with.']]).then(()=>$.has('holdcodes')?codes($):0)}
  $.set('vote');$.stand('protectorate',1);$.stand('dray',-1);$.like('juno',2);
  await $.say([['','Juno reads the names. She gets as far as a nine-year-old called Imani, and has to stop.'],['','Nobody calls for the vote. They just stand up, one row after another.'],...($.has('witness')?[['reyes','Protectorate garrison concurs. Both of us. Me and the flag.']]:[]),['orlan','Under the Common Air. Open the dock.']]);if(!$.any('lock-order','order-paper'))return M.paper($,'Orlan writes the release himself, in green ink, in front of everyone.')}
async function pia($){const first=!$.has('strangers');$.set('strangers');await $.say(first?[['pia','You’re the Spare Berth! I do the parcels. I know everyone’s business. It’s mostly boring.'],['pia','Not today. Four people came through on the ore shuttle. Good armor, no badges. Asked me which courier had come from Secunda way with Earth mail.'],['pia','I said I’d no idea. I’m a good liar for someone so honest.']]:[['pia','They’re still about. They tip well. I don’t like it.']])}
async function imani($){await $.say([['imani','Mama!'],['','Juno crosses the room in two steps, and gets down on her knees by the bench.'],['imani','You were gone two hundred and fourteen days. I made marks.'],['juno','I know. I made them too.']]);
  const L=$.has('ledger');const a=await $.ask('Juno looks at you. She doesn’t ask.',[{id:'come',text:'There’s a cabin with her name on it, if she wants it.'},{id:'burn',text:'Take Imani’s page out of the ledger.',if:L},{id:'both',text:'Take the page, and bring her with us.',if:L},{id:'stay',text:'It’s not safe with us. She should stay with her aunt.'}]);
  $.set('imani-done');if(a.id==='come'||a.id==='both'){$.set('imani-aboard');$.like('juno',2)}if(a.id==='burn'||a.id==='both'){$.set('imani-free');$.like('juno',2)}if(a.id==='stay'&&!L)$.like('juno',0);
  await $.say(a.id==='stay'?[['juno','You’re right. I hate that you’re right.'],['imani','I’ll start a new wall.']]:a.id==='burn'?[['','Nine years of debt makes a small, ordinary flame.'],['juno','She doesn’t owe anyone anything. Do you know nobody in my family has ever been able to say that?']]:[...(a.id==='both'?[['','Imani watches it seriously.']]:[]),['imani','Does it have a window?'],['juno','It has the best window in the world.']]);if(Eve.eve($))Eve.goal($);await $.ui.refresh?.()}
async function freed($){$.set('free');await $.say([['','Across the town you can hear it: four heavy clamps, letting go.']]);await $.level(5);if($.S.place!=='town')await $.move('town',22,9);await H.summons($)}

// ---------- Shaft Nine ----------
async function shaft($){await $.say([['','Forty people swinging picks slowly, the way you move when there isn’t enough air.'],['','Between you and them: guns.']]);
  if($.has('walked')){await $.say([['orr','Captain. Took another day’s work. Turns out it’s the same work.'],['orr','We didn’t see you. We’re not going to see you for about an hour.']]);$.set('shaftclear');$.goal('The clamp motors are past the old gallery, on the far side.');return}
  const a=await $.ask('They haven’t noticed you.',[{id:'sneak',text:'Slip past in the dark.',skill:'stealth',dc:13,creep:'shaft'},{id:'bluff',text:'“Relief crew. You’re off early.”',skill:'deception',dc:15},{id:'fight',text:'Take them by surprise.'},{id:'back',text:'Pull back.'}]);if(a.id==='back')return;
  if(a.id!=='fight'&&a.ok){$.set('shaftclear');$.goal('The clamp motors are past the old gallery, on the far side.');if(a.sneak?.got.includes('chain')){$.set('shaft-freed');$.like('juno',2);$.stand('dray',-1);$.find();return $.say([['','The chain comes away down the whole length of the rail, one ankle at a time.'],['','Forty people put down their picks, gently, and walk out past you into the dark.'],['neve','Told you. Nobody ever looks up.']])}return $.say(a.id==='sneak'?[['neve','Told you. Nobody ever looks up.']]:[['','They’re gone before you finish the sentence.']])}
  if(a.id!=='fight')await $.say([['','Every lamp swings round.']]);
  const won=await $.fight([['gunner',17,5,'Shaft Gunner'],['trooper',15,7,'Shaft Guard 1'],['trooper',18,3,'Shaft Guard 2'],['raider',14,5,'Hired Gun 1'],['raider',16,9,'Hired Gun 2'],['drone',19,6,'Survey Drone']],{goal:{type:'reach',need:3,from:4,zone:[[22,4],[22,5],[22,6],[23,5],[23,6],[21,5]],text:'Beat the guards, or get three of you past them to the far gate.'}});
  if(!won){await $.move('town',1,8);return $.say([['','The miners carry you out themselves, and put you down at the west gate.'],['bram','They said you weigh a ton. They said thank you, too.']])}
  $.set('shaftclear');$.stand('dray',-1);$.goal('The clamp motors are past the old gallery, on the far side.');await $.say([['','Forty people look at you, and then at the open gate behind you.'],['juno','Go home. All of you. Slowly. Breathe.']])}
async function motor($){await $.say([['tomas','Here’s the trouble. One pump. It can turn the clamps, or it can push air to the crew still down on level two. Ten minutes of either.']]);
  const a=await $.ask('The gauge for level two is already low.',[{id:'air',text:'Air first. We wait the ten minutes.'},{id:'split',text:'Split the line and do both.',skill:'engineering',dc:16},{id:'now',text:'Clamps now. They’ll manage ten minutes.'}]);
  if(a.id==='split'&&a.ok){$.like('tomas',2);await $.say([['tomas','That shouldn’t work. I’m going to be angry about how that works for a long time.']])}
  else if(a.id==='now'){$.set('thin');$.like('juno',-2);await $.say([['','Somewhere below, the picks go quiet, and then, one at a time, start again.'],['juno','That’s eleven picks. There were twelve.']])}
  else{$.set('waited');$.like('juno',1);await $.say([...(a.id==='split'?[['tomas','No. It won’t split. Air it is.']]:[]),['','You sit in the dark for ten minutes and listen to people you’ll never meet breathe easier.'],['','It costs you the ten minutes.']])}
  await R.collapse($)}

// ---------- The gate closes ----------
export async function enterShip($){if($.has('rowdone')&&!$.has('breakin'))return I.breakIn($);await $.move('ship',20,2)}
async function cast($){const open=Object.values($.S.quests||{}).filter(q=>!q.d).map(q=>q.t);
  if($.has('letter-gone')&&!$.has('letter-back'))return $.say([['tomas','I’m not leaving without that letter. I never thought I’d say it. I’m not.']]);
  if($.has('summoned')&&!$.has('hearing-done'))return $.say([['juno','The hall’s sitting for those people at second bell. We’re their witness. We can’t be their witness from orbit.']]);
  if($.has('rowcall')&&!$.has('rowdone')){await $.say([['juno','They’re down there right now, Captain. We can hear it from here.']]);const a=await $.ask('The raid on the Lower Row has started.',[{id:'no',text:'We’re not leaving them.'},{id:'go',text:'We leave now. While we still can.'}]);if(a.id==='no')return;$.set('rowdone','row-left');$.like('juno',-3);$.like('neve',-2);await $.say([['juno','Then I’ll remember you said it. You go on and fly.']]);return I.breakIn($)}
  const a=await $.ask(open.length?`There is no coming back to Inari for a while. Unfinished: ${open.join(', ')}.`:'There is no coming back to Inari for a while.',[{id:'go',text:'Cast off.'},{id:'no',text:'Not yet.'}]);if(a.id==='no')return;
  if(!$.has('breakin'))return I.breakIn($);$.set('leaving');await Eve.goodbye($);await $.say([['tomas','Lines first. Somebody has to go out and unhook her by hand.'],['neve','There’s somebody standing on the dock, Captain. She isn’t hiding.']]);
  await $.move('bay',2,6);$.goal('Get back aboard.');await $.ui.fx?.('stage',{heroes:[[2,6],[1,4],[1,7],[2,8]],foes:[[13,6]],list:['enforcer'],who:['sable']});
  await $.ui.fx?.('lights',false);await $.say([['','Someone is standing between you and the ship.'],['sable','Captain. You’ve had a long day, so I’ll be short. You’re carrying a letter.']]);
  let help=0;const ally=async(f,lines,who)=>{if(!f||help>2)return;help++;await $.ui.fx?.('ally',who);return $.say(lines)};
  await ally($.has('hollis-home'),[['reyes','Evening. Garrison’s with them.'],['hollis','That’s us. Both of us, sir. Ma’am. Captain.']],['reyes','hollis']);if(!$.has('hollis-home'))await ally($.has('witness'),[['reyes','Evening. Garrison’s with them. That’s me.']],['reyes']);
  await ally($.has('hadda-owes'),[['hadda','You are cold, masked one. Very cold. That is not courage. That is somebody who has decided not to feel it.']],['hadda']);
  await ally($.has('row-held')||$.has('shaftclear')&&!$.any('thin','row-left'),[['','Behind you, one after another, miners walk out of the dark with picks on their shoulders.']],['m1','m2','m3','m4','m5']);
  await ally($.has('orr-help'),[['orr','Which side did you say?']],['orr']);
  let q=0;for(;;){const b=await $.ask('She has all the patience in the world, and people on both sides.',[{id:'who',text:'Who sent you?',skill:'insight',dc:15,if:!q},{id:'fake',text:'Hand her a sealed envelope. A different one.',skill:'deception',dc:16,lever:['drone-orders']},{id:'threat',text:'Count again. You’re outnumbered.',skill:'intimidation',dc:15,if:help>1},{id:'fight',text:'Come and take it.'}]);
    if(b.id==='who'){q=1;if(b.ok){$.set('knows-resident');await $.say([['@','Those are Protectorate boots. Garrison issue, Secunda. You’ve picked the badges off, but you couldn’t pick off the stitching.'],['sable','She only wants it kept quiet. She isn’t wrong to.'],['you','She.'],['sable','Damn.']])}else await $.say([['sable','Someone who’d like fewer people to die than you’re about to cause.']]);continue}
    if(b.id==='fake'&&b.ok){$.set('fooled');await $.say([['','She weighs it in her hand, nods once, and her people fold back into the dark.'],['neve','What was in it?'],['you','Our docking fees.']]);break}
    if(b.id==='threat'&&b.ok){$.set('backed-down');await $.say([['','Sable looks along the row of picks, and the one old uniform, and does the sum.'],['sable','Not here, then. But I know what your ship looks like, Captain.']]);break}
    if(b.id==='fake')await $.say([['','She breaks the seal. She reads it.'],['sable','This is a bill.']]);if(b.id==='threat')await $.say([['sable','I count people who can shoot.']]);
    let foes=[['enforcer',13,6,'Commander Sable'],['gunner',15,4,'Masked Gunner 1'],['gunner',14,9,'Masked Gunner 2'],['trooper',11,4,'Masked Trooper 1'],['trooper',16,7,'Masked Trooper 2'],['mender',12,10,'Masked Medic'],['raider',10,2,'Lookout 1'],['raider',10,8,'Lookout 2']];
    foes=foes.slice(0,foes.length-2*Math.min(2,help)-(help>2?1:0));const won=await $.fight(foes,{scale:.9,goal:{type:'leader',text:'Put Sable down, and the rest will stop.'}});
    if(won){$.set('sable-beaten');await $.say([['','Sable is gone when the smoke clears. She left her helmet. There’s a Protectorate mark inside, half scratched out.']]);$.set('knows-resident')}
    else{$.set('sable-won');await $.ui.fx?.('lights',true);await $.say([['','Hands go through your coat.'],['sable','It’s not here. It’s on the ship. Leave them. Find it.'],['','Then the dock lights come on, all of them, and four thousand people are standing in the doorway. Sable looks at them. She leaves.']])}break}
  await launch($)}
async function launch($){if(!$.has('fooled')){await $.ui.fx?.('space','flying');await $.say([['tomas','Clear of the dock. Gate to Earth in twenty minutes. I’m going to sit down for the first time since breakfast.']]);await I.boarding($)}await $.ui.fx?.('space','gate');$.goal('Run for the lane.');
  await $.say([['tomas','Engines are up. Gate to Earth is four minutes ahead. After that we’re clear, and we can drop your letter on somebody’s desk and never…'],['tomas','…That’s wrong.']]);await $.ui.fx?.('gateclose');
  await $.say([['','Ahead, the ring of light that has burned since before anyone aboard was born flickers, and narrows, and goes out.'],['juno','Did it break?'],['tomas',$.has('drift')?'No. It stepped down. Setting by setting, like the drift. Somebody just turned it off.':'No. A break is messy. That was a switch. And I’d like to know whose.'],['you','So would I. Write down the time.'],['neve','So nobody’s coming.']]);await $.level(6);
  await M.home($)}
export async function lastTable($){await $.move('ship',12,8);await $.say([['',$.has('pumps-pool')?'Nine ships behind you, strung out like lamps. In the commons, somebody has set the table. There are more plates than people.':'The commons. Four bowls. Then Juno sets out a fifth, and nobody remarks on it.'],['juno','So. Halfway Station. A week. And then what?'],['neve','Then we find out who’s got the light switch.'],['tomas','Captain. I think it’s time we talked about the post.']]);
  const a=await $.ask('The letter is in your hands.',[{id:'open',text:'Break the seal.'},{id:'keep',text:'Keep it closed. It isn’t addressed to you.'},{id:'crew',text:'Put it on the table. Let everyone decide.'}]);
  $.set('letter-'+a.id);if(a.id!=='keep'){if(a.id==='crew'){for(const c of $.S.crew)$.like(c,1);await $.say([['juno','Open it.'],['neve','Open it.'],['tomas','I’d rather not know. Open it.']])}
    await $.say([['','One sheet. It’s a quarter of a page, typed, and cut clean along both edges. The *k* sticks.'],['','“…we have divided this so that no one of you can bury it. Bring the four together. Read it aloud, to everyone. We…”'],['','The rest is somewhere else.']])}
  else await $.say([['','You put it back under the mattress. It feels heavier.']]);
  $.set('act1-done');await $.ui.end?.(summary($))}
export function summary($){const f=x=>$.has(x),o=[`They’ve started calling you “${title($.S)}.”`],q=$.S.quests||{};
  o.push(f('late')?'Twenty-seven of thirty-one walked out of the container.':f('dock-end-give')?'Thirty walked free. Wen did not.':'All thirty-one walked out of the container.');
  o.push(f('deal')?'You signed the shift back to Dray to lift the lockdown.':f('vote')?'The Assembly stood up, and lifted the lockdown under the oldest law there is.':'You lifted the lockdown with a stolen release.');
  o.push(f('thin')?'You took the clamps first. Twelve lamps went down Shaft Nine. Eleven came up.':'You freed the clamps, and nobody in Shaft Nine ran short of air.');
  o.push(f('row-held')?'The Lower Row held its doors, and knows now that it can.':f('row-left')?'You left while the Lower Row was being raided.':'The Lower Row fell, and stood up again without you.');
  if(f('imani-done'))o.push(f('imani-free')?f('imani-aboard')?'Imani owes nothing to anyone, and has a cabin with a window.':'Imani owes nothing to anyone.':f('imani-aboard')?'Imani is aboard.':'Imani stayed with her aunt, and started a new wall.');
  for(const k in q)if(q[k].d)o.push(q[k].s);
  o.push(f('fooled')?'Commander Sable is carrying your docking fees to Secunda.':f('boarders-beaten')?'Commander Sable boarded you, and lost.':'Commander Sable had you on the deck, and let you go to look at the sky.');
  if(f('home-done'))o.push(f('pumps-pool')?'Nine ships left Kestrel together, with nobody left behind.':f('pumps-half')?'The pilots took half of Kestrel’s fuel, and nobody was shot.':f('pumps-chart')?'You traded your charts for Kestrel’s fuel.':f('pumps-held')?'You held Kestrel’s pumps against desperate people.':'Two ships ran from Kestrel with the fuel. The rest came back.');
  o.push(f('letter-keep')?'The letter is still sealed.':'The letter is one piece of four.');return o}
