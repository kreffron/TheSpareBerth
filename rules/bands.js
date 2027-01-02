// People who are already there when you come round the corner. You can walk up and talk, or catch them out, or go round them and help yourself.
// Nobody has to be fought, and nobody has to be met: whatever they’re standing next to can be had by somebody quiet.
import {tell,choose} from './kit.js';import {battle} from './tern2.js';import {PAY} from './xp.js';
const f=($,...x)=>$.has(...x);
// at: place, who’s first (x,y). foes: as in a fight. take: [x, y, label, words, gives]. ways: talking, tried once. shy: they aren’t dangerous until they’ve noticed you
export const BANDS={
  kettle:{at:'mine',when:$=>f($,'dockdone')&&!f($,'collapse'),label:'Three guards, round a kettle',foes:[['trooper',11,30,'Shaft Guard 1'],['gunner',13,31,'Shaft Gunner'],['raider',10,32,'Hired Gun 1']],
    seen:`Three of them, round a kettle, with their boots off. The one with the gun's doing the crossword.
      "You aren't on the list," he says.
      "What list?" says one of the others.
      "There's always a list."`,
    ways:[{text:'"I\'m from the office. Who told you that you could have a kettle?"',skill:'deception',dc:12,win:`They've gone, socks and all, before you have to think of a second sentence. The kettle's still going.`,lose:`"The office shut in March," says the one with the crossword.`},
      {text:'"There are forty people behind that wall, and they\'ve all seen your faces."',skill:'intimidation',dc:13,win:`They look at the wall. The picks stop. It's a coincidence, but it's a very good one.
        The three of them go home the long way.`,lose:`"They have," he says. "I owe half of them money."`}],
    jump:`They're watching the kettle. They're all watching the kettle.`,fall:`You wake up at the west gate, with a blanket on. It smells of tea. The kettle's gone, and so have they.`,
    take:[15,31,'Something under a tarpaulin',`Air cartridges, two dozen, still in the wrapping. The company says that it ran out in June.`,$=>{$.find();$.charge('spare',2);$.pay(35)}]},
  tolls:{at:'flats',when:$=>f($,'dockdone')&&!f($,'act1-done'),label:'A man with a cash tin, out here',foes:[['raider',15,28,'Toll Man'],['thug',13,30,'Toll Man\'s Cousin 1'],['thug',17,30,'Toll Man\'s Cousin 2'],['gunner',15,31,'Toll Man\'s Aunt']],
    seen:`He's put a table up, in the middle of nothing, and he's sitting at it.
      "Toll," he says.
      "What for?"
      "Walking. There's wear."`,
    ways:[{text:'"There isn\'t a road."',skill:'persuasion',dc:12,win:`He looks both ways along it. He looks at his cousins.
        "I *said* there wasn't a road," says his aunt.
        They fold up the table.`,lose:`"That's the wear," he says.`},
      {text:'"I\'ll want to see your permit. Both sides."',skill:'deception',dc:13,win:`He goes through all his pockets. Then he goes through his cousins' pockets. They're still at it when they go over the hill.`,lose:`"This is my permit," says his aunt. She's got it in both hands, and it's loaded.`}],
    jump:`His aunt's the only one who's looking the right way, and she's asleep.`,fall:`They charge you for lying down as well. It's four marks.`,
    take:[14,32,'A cash tin, on a rock',`There's sixty marks in it, and a button, and a slip that says I.O.U. ONE BUTTON.`,$=>$.pay(60,1)]},
  pegs:{at:'terrace',when:$=>f($,'om')&&!f($,'om-done'),label:'Some people in green, hammering',foes:[['trooper',19,22,'Clearance Hand 1'],['trooper',22,23,'Clearance Hand 2'],['raider',18,24,'Clearance Hand 3'],['spotter',21,21,'Clearance Surveyor']],
    seen:`They're knocking little green pegs into the ground, in a line, right through the beans.
      "You can't stand there," says the one with the string. "That's the car park."`,
    ways:[{text:'"Have you got that in writing?"',skill:'persuasion',dc:15,win:`She has. She gets it out, and she reads it, and then she turns it round. It's in writing. It's the wrong field.
        It takes them ten minutes to get all the pegs up. One of them does the beans as well.`,lose:`"In triplicate," she says.`},
      {text:'"There\'s a man with a big hammer asking who did this."',skill:'intimidation',dc:15,win:`You didn't say that it was true. But there's nearly always a man with a hammer, round here, and they've met him.`,lose:`"Good," says the one with the string. "We've only got the little one."`}],
    jump:`It's loud work, and they're singing.`,fall:`You come round in the bean rows, with a peg beside each ear. They've gone round you, very neatly.`,
    take:[23,25,'A crate, stenciled SAMPLES',`It's full of other people's seed potatoes, in paper bags. There's a first-aid box underneath, and nobody on this moon's ever needed one of those less than Clearance does.`,$=>{$.charge('gel',2);$.find();$.pay(70)}]},
  clip:{at:'hollow',when:$=>f($,'om')&&!f($,'om-done'),label:'Something going snip',foes:[['drone',15,26,'Pruner 1'],['drone',18,28,'Pruner 2'],['drone',13,28,'Pruner 3'],['walker',16,29,'Old Gardener']],
    seen:`The snipping stops. That's worse.
      A lamp comes round, slowly, and has a look at your edges.`,
    ways:[{text:'Stand still. Be a tree.',skill:'survival',dc:15,win:`One of them comes right up to you, and thinks about your hair. It takes a very little off the left.
        Then it goes away, and they all go with it. It's quite a good haircut.`,lose:`You're not a good enough tree.`},
      {text:'Find the switch on the big one.',skill:'engineering',dc:16,win:`It's under a nest, and there's somebody in the nest. You do it with one finger, and you put everything back.`,lose:`There isn't a switch. There's a bell.`}],
    jump:`They're doing a hedge. They're very interested in the hedge.`,fall:`You wake up in the moss, with your sleeves trimmed level.`,
    take:[19,30,'A satchel, up in the thorns',`Somebody threw it up there to get it out of the wet, and never came back with a ladder. There's a flask in it, and some good rope, and a torch that still works.`,$=>{$.charge('quick',1);$.charge('brandy',1);$.pay(85)}]},
  stove:{at:'mile',when:$=>!f($,'tn-done'),label:'Four men, and somebody else\'s stove',foes:[['trooper',74,28,'Landfall Lookout 1'],['raider',76,30,'Landfall Lookout 2'],['gunner',73,31,'Landfall Rifle'],['trooper',77,28,'Landfall Lookout 3']],
    seen:`They've dug themselves a hole, and they've put a stove in it. You can see where it's been dragged.
      "It's not stolen," says the big one. "It's *landed*."`,
    ways:[{text:'"What does it say on the bottom?"',skill:'insight',dc:17,win:`He tips it up. It says STRAND, and under that there's a child's drawing of a seal.
        He didn't know. You can see that he didn't. They leave it burning, and they walk off in a line, and not one of them's got a hat.`,lose:`"It says HOT," he says.`},
      {text:'"There\'s weather coming. You\'ve got about an hour."',skill:'survival',dc:16,win:`They all look up. There's nothing up there, but on Tern that's never proved anything.`,lose:`"There's always weather coming," says the big one. "It's *weather*."`}],
    jump:`Four men and one stove. Nobody's looking anywhere else.`,fall:`You wake up beside the stove. They've left it lit. They aren't *murderers*.`,
    take:[79,31,'A sledge, under a sheet',`Tins, blankets, and a box of good dressings. Somebody's list is still pinned to it, with everybody's sizes.`,$=>{$.find();$.charge('broth',2);$.pay(110)}]},
  steam:{at:'causeway',when:$=>f($,'br')&&!f($,'br-done'),label:'Machines, going through the wash',foes:[['drone',22,19,'Cordon Drone 1'],['drone',25,21,'Cordon Drone 2'],['burner',21,22,'Cordon Cleanser'],['drone',19,20,'Cordon Drone 3']],
    seen:`They've got everybody's bedding in a heap on the sand, and they're spraying it.
      "THANK YOU FOR YOUR PATIENCE," says the one with the tank. It's looking at you. "YOU ARE NEXT."`,
    ways:[{text:'Tell it that you\'ve been done.',skill:'systems',dc:18,win:`"SITE COMPLETE," it says, as pleased as anything, and they go off up the beach in a line. You're left with forty wet blankets.`,lose:`"SITE INCOMPLETE. BEGINNING WITH YOU."`},
      {text:'"I\'m the patience."',skill:'deception',dc:18,win:`There's a long click.
        "THANK YOU," it says, and it waits, and then it goes away.`,lose:`It checks. You aren't.`}],
    jump:`Steam everywhere, and a noise like a train. You could've come up on them with a band.`,fall:`You wake up on the sand, very clean indeed.`,
    take:[27,22,'A crate, with a Cordon seal on it',`Soap. Good soap, and clean needles, and forty courses of the stuff that Sister Oonagh's been asking for since the spring. You carry it up to her, less a bit.`,$=>{$.find();$.charge('antidote',2);$.pay(120)}]},
  pies:{at:'long',when:$=>f($,'a3-mile')&&!f($,'a3-done'),label:'Four of the Order, guarding a barrow',foes:[['trooper',77,28,'Masked Order Guard 1'],['trooper',80,28,'Masked Order Guard 2'],['gunner',78,30,'Masked Order Gunner'],['trooper',81,31,'Masked Order Guard 3']],
    seen:`"This is evidence," says the one on the left.
      It's a barrow of hot pies. There were forty in it when they arrested it.`,
    ways:[{text:'"How many are there now?"',skill:'persuasion',dc:19,win:`There are six. They talk it over. They agree that it'll be simplest if there was never a barrow.`,lose:`"That's evidence as well," says the one on the right, and wipes his chin.`},
      {text:'"The Colonel wants to know who\'s had the steak and kidney."',skill:'deception',dc:19,win:`Four masks look at one another. You can't tell anything from a mask, except when it's got gravy on it.`,lose:`"The Colonel," says a voice from inside a mask, with its mouth full, "had two."`}],
    jump:`You can't see a lot through one of those masks, and you can't eat through one either. All four of them have got them pushed up.`,fall:`You wake up on the pavement, under arrest. Nobody comes back for you. They've got a barrow to look after.`,
    take:[83,29,'The rest of the evidence',`Six pies, still warm, and the takings. You find the woman who owns the barrow. She makes you keep two of the pies.`,$=>{$.charge('bun',2);$.charge('ration9',1);$.pay(140)}]},
  breakt:{at:'loop',when:$=>f($,'ci-loop')&&!f($,'chi-done'),label:'Meter men, on their break',foes:[['trooper',82,7,'Meter Man 1'],['raider',82,9,'Meter Man 2'],['gunner',81,12,'Meter Marksman'],['trooper',80,11,'Meter Man 3']],
    seen:`"Break's over," says one of them.
      "We just sat down," says another one.
      "That's 'cause it's over."`,
    ways:[{text:'"Does your local know you\'re working through lunch?"',skill:'persuasion',dc:19,win:`They look at each other. They look at the clock.
        "See, now that's a point," says the one who just sat down. They pick up their folding chairs, and they go find someplace where nobody's gonna look for them.`,lose:`"What local?" says the big one. "Buddy, that's the whole *problem*."`},
      {text:'"She\'s sending somebody down to count the bottles."',skill:'deception',dc:19,win:`Nobody asks who she is. Nobody ever has to. They're gone before the chairs quit rocking.`,lose:`"That's us," he says. "We're the ones that count the bottles."`}],
    jump:`Four folding chairs, all facing the wall. It's a nice wall. It's out of the wind.`,fall:`You wake up in a folding chair. They've put your hat on you.`,
    take:[79,14,'A handcart, with a sheet over it',`Air bottles, thirty, full. Every one of them's got a coin slot welded on. You leave them at the foot of the El stairs with the slots taped open, and you keep the bolt cutters.`,$=>{$.find();$.charge('spare',2);$.pay(150)}]},
  trunks:{at:'baggage',when:$=>f($,'pp')&&!f($,'pp-done'),label:'Footmen, up to the elbows',foes:[['raider',9,16,'House Footman 1'],['raider',12,17,'House Footman 2'],['trooper',7,18,'House Guard 1'],['raider',10,14,'House Footman 3']],
    seen:`"Quite routine," says the tallest, with his arm in somebody's trunk up to the shoulder.`,
    ways:[{text:'"I believe that\'s Madam Varma\'s."',skill:'deception',dc:15,win:`He takes his arm out as if it was hot. They fold everything. They fold several things that hadn't been folded before.`,lose:`"Madam Varma's," he says, "have gold locks."`},
      {text:'"Do go on. I\'ll just write down your names."',skill:'intimidation',dc:15,win:`It turns out that none of them can remember. They go off to look it up.`,lose:`"With what?" he says. He's got your pencil.`}],
    jump:`They've all got their heads in trunks. It's a gift.`,fall:`You wake up in a trunk. It's a good one. It's lined.`,
    take:[5,15,'A hatbox, shut in a hurry',`There isn't a hat in it. There's a roll of banknotes, and a ticket to Pell, one way, in the name of the tallest footman. You put the ticket back.`,$=>$.pay(160)]},
};
for(const k in BANDS)BANDS[k].id=k;
const done=($,k)=>f($,'bd-'+k),took=($,k)=>f($,'bt-'+k);
export const here=$=>Object.values(BANDS).filter(b=>b.at===$.S.place&&!done($,b.id)&&b.when($));
// how: you were seen, or walked up to them ('seen'), or you had the jump on them ('jump')
export async function meet($,k,how='seen'){const b=BANDS[k];if(done($,k))return;if(how==='jump'){$.S.crept=$.S.place;$.sprung=true;await tell($,b.jump)}else await tell($,b.seen);
  const won=await battle($,b.foes,{scale:.62,exact:true,few:true,way:how==='jump'?null:b.ways.map((w,i)=>i?w:{q:'They haven’t decided about you yet.',fight:'You’ve decided about them.',...w}),fall:{text:b.fall,set:'bt-'+k}});$.sprung=false;$.set('bd-'+k);
  if(won&&!took($,k))$.ui.note?.('They’ve left something: '+b.take[2].replace(/^./,c=>c.toLowerCase()))}
export async function take($,k){const b=BANDS[k];if(took($,k))return;$.set('bt-'+k);await tell($,b.take[3]);b.take[4]($);
  // Under their noses. That’s worth what beating them would have been, and they never know
  if(!done($,k)){$.set('bd-'+k);$.S.around=(($.S.around||0)+1);$.xp(PAY.fight);$.ui.note?.('They never knew you were there')}}
export function spots($,place,p){for(const b of Object.values(BANDS)){if(b.at!==place)continue;const live=!done($,b.id)&&b.when($);if(live)p({id:'bd-'+b.id,x:b.foes[0][1],y:b.foes[0][2],label:b.label,run:()=>meet($,b.id)});if((live||done($,b.id))&&!took($,b.id))p({id:'bt-'+b.id,x:b.take[0],y:b.take[1],label:b.take[2],run:()=>take($,b.id)})}}
// Fights in the story where whoever it is would be standing there already. jump: what you’d say if you caught them out; without one, it can’t be done, or it isn’t right to
export const WATCH={'mine|crew':{jump:`They're all facing the miners. It hasn't crossed anybody's mind to face the other way.`},'intake|nest':{jump:`It's asleep, as far as a thing like that ever sleeps.`},'flats|grinder':{jump:`She's digging. You could land a ship behind her.`},
  'terrace|raid':{jump:`You go round by the bean rows. The last thing that any of them's expecting is somebody who got up earlier.`},'drive|charge':{jump:`They're all watching the lift. You didn't take the lift.`},'stair|sg-2':{jump:`He's trying to strike a match, in a sea wind, with his back to you.`},
  'causeway|wr-2':{jump:`They've got their backs to you. One of them's mending a doll.`},'causeway|dw-2':{jump:`It's doing a doorstep. It's being very careful with the corners.`},'prom|st-3':{jump:`You let them get as far as the top stair.`},
  'redoubt|ha-2':{},'mile|be-2':{},'kestrel|pumps':{},'kestrel|ship':{},'baggage|pd-3':{},'river|bridge':{},'lanes|switch':{},'helm|bridge':{},'ninth|door':{},'stair|colm':{},'dark|voices':{},'loop|benny':{},'choir|burn':{},'thirteen|attack':{},'plague|wi-filter':{}};
