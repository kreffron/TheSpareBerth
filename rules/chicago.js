// Act 3, second half: Chicago, 2847. A lake behind a wall, a great many people, and three old engines.
import {friends,best,warm,home} from './standing.js';
import {title,portrait} from './character.js';
import {World,tell,choose,chat,crew,aboard,known,top} from './kit.js';import {goodbye} from './leave.js';
import {must} from './perpetua.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
// Four arguments to win with Honor Whitcombe: three up the tower, and one beside the engines. It takes three of them to change her mind.
export const WH=['wh-a1','wh-a2','wh-a3','wh-a4'];
export const C=new World('chicago',$=>f($,'ch'));
C.cast({guardc:['One of the Continuance','contg'],lupe:['Lupe Marchetti, harbormaster','lupe'],winnie:['Miss Winifred Okafor','winnie'],mayor:['Mayor Desmond Kowalski','mayor'],card:['Cardinal Wieczorek','card'],whit:['Honor Whitcombe, of the Continuance','whit'],gage:['Captain Gage','gage'],benny:['Benny, who sells air','benny'],motor:['Darnell, who drives the L','motor'],augie:['Augie, of the Lungs','augie'],teach:['A teacher with thirty kids','teach'],cop:['A cop with no gun','cop'],pa:['The station loudspeaker',null],hotdog:['Mr. Papadakis, hot dogs','hotdog'],nurseb:['Sister Bernadette','nurseb'],kidc:['A kid in a Cubs hat','kidc'],lake:['The lake',null],ferry:['A radio, full of people',null]});
const D=(...a)=>C.door(...a);
D('ship','pier',20,2,'Out onto Earth',[2,7],'ci-down');D('pier','ship',0,7,'Your ship',[20,2],'ci-down',$=>0);
D('pier','loop',31,7,'Into the Loop',[1,8],'ci-land',$=>tell($,`There's an airlock. There's a slot in it. "ONE HOUR: ONE DOLLAR."`));D('loop','pier',0,8,'The Pier',[30,7]);
D('loop','union',9,15,'Union Station',[16,1],'ci-loop',$=>tell($,`Over the big doors, somebody's painted a sign by hand. "FULL. COME IN ANYWAY."`));D('union','loop',16,0,'Up to the street',[9,14]);
D('loop','nave',18,0,'Holy Name',[13,16],'ci-winnie',$=>tell($,`A church, with a great many bicycles outside it, and a bell going.`));D('nave','loop',13,17,'Out to State Street',[18,1]);
D('loop','river',33,8,'Down to the river',[1,6],'ci-winnie');D('river','loop',0,6,'Up to the Loop',[32,8]);
D('loop','tower',27,0,'The tower. A hundred and ten floors.',[2,10],'ci-tower0');D('tower','loop',0,10,'Down. All the way down.',[27,1]);
D('river','lungs',33,7,'The Lungs',[1,8],'ci-river',$=>tell($,`The door's steel, and as big as a house. It hums.`));D('lungs','river',0,8,'Out to the river',[32,7]);
D('union','dunes',32,9,'Lupe\'s truck. An hour round the lake.',[4,8],'ci-answer',$=>tell($,`There's a truck. There's a dog in it.`));D('dunes','union',0,8,'Back to the city',[31,9]);

C.chapter({f:'ci-down',at:['ship',22,7,'A blue light'],goal:'That\'s Earth.',run:async $=>{await $.floor();
  await tell($,`You'd all thought that Earth would be blue. It's the color of a dishcloth: gray, with some brown in it. All the way down one side, where the sun's just catching it, there's an edge as thin as a wire. *That's* the color that it is in the songs.
   neve: Is that it? It's so small.
   juno: My dad had a picture. It was off a calendar.
   Tomas has moved over, so that there's room for her at the glass.
   cass: Permission to take my hat off, sir.
   ledger: I have three hundred and six poems about it. I do not believe that any of them were written from here.
   caldis: No. They'd have been shorter.`);
  await tell($,`tomas: There's no traffic. There's no beacon. There's nobody on the radio at all, it's just… No. Wait.
   A light. It's down on the shore of a lake as big as a sea, going on and off, and it isn't regular. It's being done by hand.
   lupe!: Body copy? This is Chicago. I say this every night. I don't know why I say it. This is Chicago harbor light. Come on in, the coffee's terrible.
   cass: Harbor light, this is the *Spare Berth*, out of the Hyades. We copy you, ma'am.
   Nothing. Nothing, for so long that you think she must have gone.
   lupe!: …Say again?`);
  await choose($,'Your thumb\'s on the button. She\'s said it every night of her life, and nobody\'s ever answered.',{post:['"We\'ve got a letter of yours. We\'re answering it."',`lupe!: Oh my God.
     lupe!: Oh my God. Ma! MA! Get UP! Somebody WROTE BACK!`,{set:'ci-post',like:['ledger',2]}],
    berth:['"Requesting a berth."',`lupe!: Honey. You can have the whole damn lake.`,{set:'ci-berth',like:['cass',2]}]});}},
{f:'ci-land',id:'lupe',at:['pier',8,7,'A woman with a flashlight, running'],who:[['lupe',9,7,-1.5],['kidc',11,9,-1.4]],goal:'Go down the ramp.',run:async $=>{
  if($.S.place==='ship')await $.move('pier',2,7);
  await tell($,`A big wheel stands over the pier, with no lights on it.
   The air's thick. It's like breathing through a sweater. A red lamp on a post says POOR. 
   She's been running. She has a harbormaster's cap on, and pajamas.
   lupe: Hi. Hi! I'm Lupe. I'm the harbormaster. There isn't a harbor. It was my dad's job, and his mom's. We do the light.
   lupe: Nobody's come down that ramp in my life. I had a speech. It's gone.`);
  await tell($,`kidc: Are they aliens?
   juno!: I'm from Inari.
   kidc: Is that near Milwaukee?
   moru: Yes.`);
  await choose($,'She\'s got hold of your sleeve. She doesn\'t seem to know it.',{hug:['Hug her.',`She's holding on so hard that it hurts.
     lupe: Every night. Every night. My sister said I was nuts.`,{like:['neve',2]}],
    air:['Give her your mask. "Try this. It\'s from home."',`She stops.
     lupe: It doesn't taste of anything.
     She has another. She takes it off and puts it on the kid.
     lupe: That's what it's supposed to be like, buddy. Remember that.`,{like:['tomas',2],set:'ci-mask'}],
    who:['"Who wrote the letter?"',`lupe: The letter? That was the ladies at the station.
     lupe: It went out with the mail. The boats fly themselves. Nobody told the government. I mean, there's a guy, but he's in Denver.`,{set:'ci-who',like:['ledger',2]}]});
  await tell($,`lupe: You gotta see the mayor. He's at Union Station. Everybody's at Union Station. You go through the Loop. Bring singles.`)}},
{f:'ci-loop',id:'benny',at:['loop',12,8,'A boy with a tank on his back'],who:[['benny',13,8,-1.5],['hotdog',10,5,.4],['cop',17,10,-1.2]],goal:'Go through the Loop, to Union Station.',run:async $=>{
  await tell($,`The buildings go up until they're only a sort of idea. There's a railroad, over your head, on iron legs.
   People are walking slowly, with their mouths shut. They stop. They put a coin in. They have a breath, and they pass it along.
   benny: Air! Get your air! Clean as you’ll get! Buck an hour, two bits a puff!
   juno: …What did he say?`);
  await tell($,`benny: Lady, I don't set the price. I got a permit. The Continuance does the price. I just do the yelling.
   juno: And if somebody hasn't got it?
   benny: Then I turn around, and I tie my shoe. And I leave the hose out.
   He shows her. His laces are worn right through.
   benny: I tie my shoe a lot.`);
  const a=await choose($,'Three men are coming up the street, with brass buttons, and a wrench. They\'ve been watching his shoes.',{juno:['Juno steps in front of him.',`juno: My name's Juno Abara. I was born owing for my air. You going to charge *him* for it?
     One of them laughs. He's the only one who does.`,{if:crew($,'juno'),set:'lo-juno',like:['juno',4]}],
    pay:['"How much does he owe?"',`"Four hundred and thirty dollars," says the big one. "It's not just the kid's. It's the street's. He's been letting it run since March."
     All up and down the street, people have stopped. They're looking at the boy.`,{set:'lo-all',like:['cass',2]}],
    wrench:['"That\'s a nice wrench."',`"It's for shutting things off," he says.
     tomas: It's for opening them. You're holding it upside down.`,{like:['tomas',3]}]});
  const stood=await battle($,[['enforcer',20,7,'Meter Man Doyle'],['raider',19,5,'Meter Man 1'],['raider',19,10,'Meter Man 2'],['gunner',23,6,'Meter Marksman'],['burner',22,9,'Meter Man with a torch'],['drone',18,3,'Meter Drone 1'],['drone',18,12,'Meter Drone 2']],{fall:{set:'lo-down',text:`You wake up with a hot dog in your mouth.
   hotdog: Eat. On the house. You were magnificent. You were terrible, but you were magnificent.
   Doyle's sitting on the curb, with his wrench in his lap. There are sixty people standing round him. Nobody's touched him.
   benny: You got up three times. And the third time, my mom put her groceries down.
   One of them's opened a hose. Then the next. They're hanging open, all the way up the street, hissing like cats.`},scale:.7,goal:{type:"leader",text:"Put Doyle down, and the rest will remember they live round here."},way:{q:"Doyle’s got the wrench over his shoulder. He hasn’t swung it yet.",text:"“Who shuts yours off, Doyle?”",skill:"persuasion",dc:17,win:"He opens his mouth. It takes him a while to think of the answer. It isn't one that he likes.\n He puts the wrench down on the hot dog cart. \"I've got a kid,\" he says, to nobody. The others look at the wrench. Nobody picks it up.",lose:"\"Nobody,\" he says. \"I'm staff.\""}},`You wake up with a hot dog in your mouth. "Eat," says a man in an apron. "On the house. You were magnificent. You were terrible, but you were magnificent."`);
  if(stood)await tell($,`hotdog: Thirty-six years I've got this corner. Thirty-six years, I wanted to hit one!
   hotdog: Here. Everything on it. No, no, no. Not ketchup. What are you, an animal?
   caldis: I've dined with seven crowned heads. I should like it to be known that this is better.
   benny: You people are nuts. Where are you even from?
   One of them's opened a hose. Then the next. They're hanging open, all the way up the street, hissing like cats.`);$.pay(60)}},
{f:'ci-union',id:'mayor',at:['union',16,8,'A tired man, on a bench, with a clipboard'],who:[['mayor',16,7,0],['teach',10,9,1],['winnie',22,6,-1.2]],goal:'Union Station. Everybody\'s there.',run:async $=>{
  await tell($,`The roof's glass, and as long as a ship. There are forty thousand people in here, asleep, in rows, on benches and on the floor.
   There's a sign over them that says DEPARTURES.
   mayor: Hey. Watch your feet. She's only just got off.
   mayor: Des Kowalski. I'm the mayor. I ran unopposed. Everyone else took a step back.`);
  await tell($,`mayor: There's thirty-one million in the city. We've got three engines that make the air. They're down under the lake. We call 'em the Lungs. They were put in five hundred years ago, by somebody who died.
   mayor: We hit them. There's a guy called Augie, and he's got a wrench, and he hits them. And last week, one of them quit.
   ledger: How long do you have?
   mayor: On two? A year. It's that I gotta stand here and look like it's ten.`);
  await choose($,'He\'s got a "KISS ME, I\'M POLISH" mug. It\'s empty. He\'s holding it so as to have something to hold.',{know:['"We\'ve been making air by hand for two hundred years. All of us."',`mayor: You know how they work?
     tomas: I know how I'd do it.
     He puts down the mug. He puts it down extremely carefully.
     mayor: Say it again. Say it slow.`,{like:['tomas',3]}],
    honest:['"Tell them that it\'s a year."',`mayor: You know what'd happen?
     juno?: Yeah. We did it. Three thousand people. Nobody screamed.
     mayor: Huh.`,{set:'un-honest',like:['juno',2]}],
    sleep:['"When did you last lie down?"',`mayor: I'm the mayor.
     A lady on the next bench moves over. She pats it.`,{like:['moru',2]}]});
  await tell($,`mayor: You wanna know who wrote you? That's her. Over there, with the typewriter. Don't tell her I sent you. She scares me.`)}},
{f:'ci-winnie',id:'winnie',at:['union',22,7,'The person who wrote the letter'],who:[['winnie',22,6,0]],goal:'The lady with the typewriter wrote it. Go and tell her that it came.',run:async $=>{
  await tell($,`She's about eighty-five. She's got a hat on, with a pin in it. She types with two fingers, and she doesn't stop.
   winnie: Window's closed, sweetheart. There aren't any trains.
   She stops.`);
  await tell($,`winnie: Well, look at that. That's my *k*. It sticks.
   winnie: There were six of us. It was a hot night. Gladys said somebody ought to tell those poor people. And I said, tell them what? And she said, tell them we're sorry. So I got out the good paper.
   winnie: We wrote "The Earth Protectorate" on the top, so you'd open it.
   cass: It wasn't… There isn't a Protectorate?
   winnie: Oh, honey. Not for years. There's just whoever turns up.`);
  await choose($,'Cass has sat down on the floor of Union Station. He\'s taken off his badge. He\'s looking at the back of it.',{cass:['Sit down with him.',`cass!: I swore an oath to them, sir. There wasn't anybody there.
     winnie: What did it say, sugar? Your oath?
     cass!: …"To keep the light on. To answer when I'm called."
     winnie: And did you?
     cass!: Yes, ma'am.
     winnie: Then I'd say there was somebody there.
     It takes him two goes.`,{if:aboard($,'cass'),set:'wn-cass',like:['cass',5]}],
    gladys:['"Is Gladys here?"',`winnie: She went in the spring. It was her chest.
     winnie: She'd say, "Did they write back, Win?" Every morning. I'd say, "It's a long way, Gladys."
     You take her hand. It's all ink.
     winnie: I'm going to tell her. I'm going to go over there right now, and I'm going to tell her.`,{set:'wn-gladys',like:['moru',4]}],
    law:['"\'Whoever\'s out there, you let them in.\' Who thought of that?"',`winnie: Oh, that's old. That's from right here. There was a storm, on the lake, and there was a boat. My great-great-somebody was on the door.
     winnie: They'd put that they weren't to let any more in. And she said, "Well, that's just silly."`,{set:'wn-law',like:['moru',3]}]});
  $.find()}},
// ---------- what they need ----------
{f:'ci-need',goal:'Find out what the city needs, from the people who\'d know. The church, the river, the railroad.',need:3,parts:[
  {f:'ne-nave',id:'card',at:['nave',13,6,'A small man, up a ladder'],who:[['card',13,5,0],['nurseb',9,9,1.2]],run:async $=>{await tell($,`Nine hundred cots, and a smell of wet coats, and candles, and old stone.
     card: Would you hold that? No, the bottom. Thank you. It's the bulb.
     nurseb: He's the cardinal. We've told him to stay off the ladder.
     card: I'm only Casimir. I'm the one who's tall enough. I'm not, but I've got the ladder.`);
     await tell($,`card: You've come a long way to be asked for something. I'm sorry. I'd have liked to give you lunch first.
     card: It's plants. We had them on every roof. The seeds are tired. They come up, and they look around, and they lie down again. If you had something that was used to the dark…
     neve?: There's a wood. It's all dark. It sings.
     card: Does it? I'd so like to have seen that.`);
     await choose($,'He\'s got a hole in his shoe. He\'s standing on one leg, so that you won\'t see.',{both:['"Who do you let in?"',`card: Well, whoever's cold.
       nurseb: There were two of the Continuance in here on Friday. Brass buttons and all. One of them had been hitting people. He'd got pneumonia.
       card: He had a lovely singing voice.
       card: I don't hold with what they're doing. I've told Miss Whitcombe so, to her face, and I'll tell her again on Sunday. But he was cold.`,{set:'na-both',like:['moru',3]}],
      light:['Do the bulb for him.',`It's only a bulb. It takes a moment to warm up. And then there's a whole ceiling up there, blue and gold, that nobody's seen for a year.
       Nine hundred people say "Oh."`,{set:'na-light',like:['caldis',2]}]})}},
  {f:'ne-river',id:'lockk',at:['river',14,6,'A lock-keeper\'s wheel, stuck'],who:[['kidc',15,8,-1]],run:async $=>{await tell($,`The river runs backward. A sign says that they did it on purpose.
     kidc: It used to go *that* way. They turned it round so they wouldn't have to drink their own poop.
     juno: Good. That's sense, that is.
     kidc: It's supposed to be warm. It's supposed to stir up the lake, so stuff grows, so there's air. But the wheel's stuck. It's been stuck since my grandpa.`);
     await choose($,'It\'s eight feet across. It\'s got rust on it like bark.',{turn:['Turn it.','',{skill:'athletics',dc:21,win:`It doesn't move. It *moves*.
       There's a groan, from under the whole street. And the river, which has been lying there like an old dog, gets up, and goes for a walk.`,lose:`The wheel doesn't move. Then the kid gets on as well, in his hat.
       It moves.
       kidc: I did that! That was ME!`,set:'ri-turn'}],
      moru:['"Moru. Would you mind?"',`moru: Lefty loosey?
       kidc: Yeah!
       She looks quite apologetic.`,{if:crew($,'moru'),set:'ri-turn',like:['moru',2]}]});await tell($,`tomas: Warm water, going round and round. That's Tern. That's exactly what they did, at the Kettle. It's the same thing. It's only bigger.
       tomas: Una's got a woman who can talk to it.`)}},
  {f:'ne-rail',id:'motor',at:['loop',24,11,'A train, with its driver asleep on it'],who:[['motor',24,12,3]],run:async $=>{await tell($,`motor: Doors closing. Sorry. I do it in my sleep.
     motor: Darnell. I drive the Brown Line. It goes round and round. Folks get on it 'cause it's warm. I got a lady who's been on since Christmas.
     motor: You want to know what we need? I'll tell you. We need a guy who knows a guy. Everybody here can fix something. My cousin does boilers. There's a lady on the third car who built submarines. But nobody's asked them. They're all lying there thinking it's just them.`);
     await choose($,'There are four hundred people on this train. They\'re all pretending not to listen.',{ask:['"Who here can weld?"',`And then, four rows back, an old lady puts up her hand.
       Then there's another. Then it's all hands.
       ledger: I shall need a new page.`,{set:'ra-list',like:['ledger',4]}],
      ride:['Ride it round, once.',`It goes *clack-clack*. It goes between the buildings, so close that you can see into the kitchens. The sun's coming up. It's red, and it's enormous, and it's in every window.
       motor: Every day. I tell them, look left. They look right.`,{set:'ra-ride',like:['cass',2]}]})}}],
  meet:['loop',18,8,`You're on your way back when every light in the Loop goes out. When they come on again, there's a long black car, with its door open.`],
  run:async $=>{await tell($,`gage: Captain? Captain Gage. Continuance Guard. Miss Whitcombe would like to give you dinner.
     She has a straight back. She has a gun, and she's keeping her hand well away from it, so that you'll notice.`);$.set('ci-tower0');$.pay(80)}},
{f:'ci-tower',id:'whit',at:['tower',14,5,'Honor Whitcombe, and dinner for ten'],who:[['whit',15,5,-1.5],['gage',18,8,-1.5],['foss',10,3,.6]],goal:'You\'ve been invited to dinner, at the top of the tower.',run:async $=>{
  await tell($,`A hundred and ten floors up, the air's perfect. You'd forgotten. There are lemons, in a bowl.
   You can see the whole city, and it's dark, and there are thirty-one million people in it.
   foss: Captain! What a small galaxy! I'm in tickets, now.
   whit: Go ahead and sit. I'm Honor. I'm not going to pretend that I'm nice. It wastes so much time.`,f($,'wh-one')?`whit: We've spoken, you know. I called a ship. You have a berth that you keep empty. I never did get it to add up.`:f($,'wh-rang')&&`whit: We've spoken, you know. I called a ship, and it was you. I never forget how a person breathes.`,`   whit: I've got nine ships, under the lake. They'll take a thousand each. I've got doctors in there, and engineers, and a string quartet. I need a road, and you've brought me one.
   whit: The seats are from Meliora. A Miss Hart sent them on ahead, before the lanes went. She's marvelous.`);
  await tell($,`tomas: And what do they run on? Your ships?
   whit: The Lungs. The other two. I'll need them both.
   whit: Yes. I did the arithmetic when I was twenty-six, and I threw up in a wastebasket. They have a year whatever anybody does. I can save nine thousand. How many can you save, Captain? I'm asking. I'd truly love to know.`);
  await choose($,'She means it. That\'s what\'s so awful. She\'s got a pen in her hand.',{all:['"All of them. Or I\'m going to try."',`whit: That isn't a number.
     moru: No. It is an answer.`,{set:'to-all',like:['moru',4]}],
    plain:['"I don\'t know. I didn\'t know the last four times, either."',`whit: And what happened, the last four times?
     You tell her about the ones that you got to, and then you tell her about the ones that you didn't. You tell her their names.
     Nobody's eating.
     whit: Nobody ever tells me about the ones that they didn't.`,{if:known($,'h'),tag:'Known for honesty',lean:'h2',set:'to-all',like:['ledger',4]}],
    who:['"Who chose the nine thousand?"',`whit: I did.
     whit: I'm not on it, if that's what you're wondering. I'm sixty-one, and I have a bad heart. It would've been a waste of a chair.
     Even Captain Gage looks round.`,{set:'to-who',like:['neve',2]}],
    berth:['"Somebody asked me for a berth once. I said we were full."',`whit: And were you?
     You say no.
     whit: Then you know that it can be done. One gets up in the morning. One has breakfast.
     You've got up every morning for seven years, and it's been there every time, sitting on the end of the bed.
     She doesn't write anything down.`,{if:f($,'fr-aboard'),set:'to-who',like:['juno',4]}],
    ask:['"Has anybody asked the ones who are staying?"',`whit: What would be the point?
     juno!: They might know something that you don't. There's a lady on the Brown Line who built submarines.
     whit: …What was her name?`,{set:'to-ask',like:['juno',4]}]});
  await tell($,`whit: I was so hoping that you'd be sensible.
   whit: It's at midnight. You're welcome to the lemons.
   gage: I'll walk you down.
   She doesn't say anything, for a hundred and nine floors.
   gage: My kid's on that list. My sister's isn't. They live two blocks apart.`);if(f($,'to-who')||f($,'to-ask'))$.set('gage-doubt2')}},
// ---------- the Lungs ----------
{f:'ci-river',id:'bridge',at:['river',25,7,'The last bridge, with a great many brass buttons on it'],who:[['gage',30,7,-1.5]],goal:'Midnight. Get to the Lungs, before she takes them.',run:async $=>{
  await tell($,`The bridges are going up. They're going up one after another, all along the river.
   There's one left. It has the Continuance on it.
   gage: That's far enough, Captain. Please. I really mean please.`,f($,'ni-done')&&`She isn't looking at you. She's looking past you, at all the people.
   gage: Did she have her scarf on?
     you: ${f($,'ni-tied')?'I did it up. She says you do it too tight.':'She did.'}`);
  const a=await choose($,'People have come up behind you. You hadn\'t noticed. A man in an apron. A boy with a tank on his back. An old lady, with a hat, and a typewriter.',{gage:['"Is your sister at Union Station?"','',{skill:'insight',dc:f($,'gage-doubt2')?20:23,win:`gage: Row nine.
     She's looking past you.
     She takes her cap off. She drops it in the river.
     gage: Half of them'll come with me. I can't speak for the other half. They've got boats.`,lose:`gage: Don't.
     gage: Fire. God forgive me. Over their heads.
     Some of them aren't good shots.`,won:'gage-turn'}],
    post:['"Captain Gage. Who are you guarding?"',`gage: The bridge.
     The bridge is a long one, and the far end of it's full of people.
     gage: I took an oath. It had the word "people" in it. It was right near the beginning.
     She takes her cap off. She turns round, so that she's facing the other way.`,{if:known($,'d'),tag:'Known for doing your duty',lean:'d2',set:'gage-turn',like:['cass',3]}],
    dee:['"She didn\'t go, Captain. She\'s at Union Station. She\'s waiting for Ty."',`gage: She got out of the *line?*
     you: ${f($,'ni-true')?'She sat on her suitcase. She told us to tell you that she wasn\'t going.':'She bit a man.'}
     It isn't a laugh, quite. She has to put the back of her glove against her mouth.
     gage: I was going to be so brave about it.
     She takes her cap off, and she drops it in the river.`,{if:f($,'ni-done'),set:'gage-turn',like:['moru',4]}],
    winnie:['Let Miss Okafor go first.',`She walks right up to the front. She looks at the nearest one.
     winnie: I know you. You're Dolores's boy. Does she know you're out here?
     "…No, ma'am."
     winnie: Then you'd better go home and tell her.
     A dozen of them go. They argue, all the way up the street, about what to say.`,{set:'ri-winnie',like:['moru',3]}]});
  const s=(f($,'gage-turn')?.62:f($,'ri-winnie')?.68:.76)-(f($,'ds-lie')?.04:0);
  const stood=await battle($,[['enforcer',29,5,'Continuance Sergeant'],['trooper',28,3,'Continuance Guard 1'],['trooper',28,9,'Continuance Guard 2'],['gunner',31,4,'Continuance Marksman'],['spotter',31,9,'Continuance Spotter'],['burner',27,7,'Continuance Burner'],['mender',32,7,'Continuance Medic']],{fall:{set:'ri-swam',text:`You wake up in the river. It's quite warm. A boy in a baseball hat has got you by the collar. "You gotta kick," he says.
   By the time he's got you up the ladder, the bridge is down. There's a Continuance sergeant holding on to the lever, and there are thirty old ladies in rubber hats holding on to him.
   They all look at you.
   sub: Well? We're not going to hold it all *night*.`},scale:s,goal:{type:'reach',from:3,need:2,zone:[[32,5],[32,6],[32,7],[32,8]],text:'The bridge is going up. Get two of you across to the lever, once it stops moving. Or beat them all.',waves:[{at:3,foes:[['raider',30,10,'Continuance Boatman 1'],['raider',30,2,'Continuance Boatman 2']]}]}},`You wake up in the river. It's quite warm. A boy in a baseball hat has got you by the collar. "You gotta kick," he says.`);
  if(stood)await tell($,`The bridge comes down. It comes down with a bang that you can hear in Milwaukee.
   And everybody walks across.`)}},
{f:'ci-lungs',id:'augie',at:['lungs',9,8,'An old man with a wrench'],who:[['augie',10,8,-1.5]],goal:'Go down into the Lungs.',run:async $=>{
  await tell($,`It’s under the lake. All of it’s leaning on the roof.
   There are three of them, as big as cathedrals, and they've each got a name, in brass. HURON. ERIE. MICHIGAN. Michigan's breathing, much too fast. Huron's just standing there. Erie's got a hole in her side that you could park a truck in, where somebody's had her heart out.
   augie: You from upstairs? You got a hat? You need a hat.
   augie: Augie. Fifty-one years. They came at eight o'clock. I got four of 'em with the wrench.
   augie: And Huron, there, she stopped last week. I hit her, and I hit her. I told her she could have Sunday off.
   He's been crying. He's got grease on it.`);
  await tell($,`tomas: May I?
   He puts his hand flat on the side of it. You've seen him do that to a kettle.
   tomas!: She isn't broken. She's lonely. They were never meant to work on their own, poor things. There ought to be a wood, to feed her. There ought to be warm water going past. Somebody built a lung, and they forgot to build the rest of the body.
   ledger!: This part, here. It is a scrubber. It is a number six.
   juno: …You're joking.`);
  await choose($,'Every one of them is looking at it. It\'s all in there. It\'s everywhere that you\'ve been.',{call:['Get on the radio. "Everybody? We need you to talk us through it."',`A crackle; eleven days of nothing.
     ferry: Is that Tomas? It's Hollis! What color's the flange? — No, dear, you want the brown leaves — Tell her to listen for a tick —
     augie: Who *are* all these people?
     neve: That's just home.`,{set:'lu-call',like:['tomas',4]}],
    augie:['"Augie. What does she sound like, when she\'s happy?"',`Nobody's ever asked him before. He does it with his whole face, a sort of *hoom*.
     tomas!: That's sixty cycles. She's been on fifty! Oh, you poor old girl.
     augie: I knew it. I knew she wasn't lazy.`,{set:'lu-augie',like:['ledger',2]}]});
  await tell($,`Something moves, at the far end. Then there's a light. It's a bright one, and it's got a lot of boots behind it.
   whit: Captain. She isn't running, is she?`)}},
{f:'ci-last',id:'huron',at:['lungs',16,8,'Between the engines and everybody else'],who:[['augie',14,9,1.2],['whit',27,8,-1.5]],goal:'Hold the Lungs.',run:async $=>{
  await tell($,`She's come herself, with a lamp, and a long blue coat, buttoned right up to the neck. She has a hundred men, and a machine that was built for lifting ships. It's got Erie's heart in it. You know the sound by now.
   ${f($,'ni-gone')?`whit: Two of them got away. That's two thousand. I won't pretend that I'm not glad.
   whit: Michigan next, please.`:f($,'ni-stuck')?`whit: Somebody's had the screws out of my ships. I've sent for some more. Michigan next, please.`:f($,'ni-told')?`whit: I have nine empty ships, and I find that I've come anyway. One gets into the habit. Michigan next, please.`:`whit: Four hours. I did say. Michigan next, please.`}
     you: No.
   moru: No, thank you.
   You hadn't told anybody to line up. They've done it anyway, on either side of you. Juno's cracking her knuckles. Tomas has given Augie his good wrench, and kept the bad one.
   caldis!: I'd prepared something memorable, you know.
   juno!: Say it after.
   caldis!: There may not be an —
   juno!: Say it after.
   ledger!: A hundred and four, and one machine. I make it thirteen each. I have allowed for the Captain to have fourteen.
   cass!: Very fair.`);
  const n=[any($,'d1-open'),any($,'d2-open'),any($,'d3-open'),any($,'gage-turn'),any($,'ri-winnie'),any($,'lu-call'),any($,'ni-told','ni-stuck'),!!top($,22),['pt-1','pt-2','pt-3','pt-4','pt-5'].filter(k=>f($,k)).length>2,f($,'oy-fleet'),friends($).length>=2].filter(Boolean).length;
  const hd=top($,8);await tell($,hd==='m'&&`One of her guards has stopped.
     guardc: They said that if you put it down, you'd let us go home. Is that… is that so?
     He puts it down so carefully. He goes home.`,
   hd==='s'&&`One of her guards has stopped.
     guardc: That's them. Nobody told me it was them.
     There's a lamp on the floor, and it's still rolling.`,
   hd==='h'&&`guardc: Ma'am? You told us they came here to steal it.
     guardc: Captain? Did you?
     You say no.
     He takes off his helmet, and he goes and stands on the other side of the room.`,
   hd==='w'&&`There's a truck, on Lower Wacker, with twenty people in it. Somebody rang them up, in Honor Whitcombe's voice, and told them it was tomorrow.
     neve: I did the cough.`,
   hd==='p'&&`There are feet on the stairs behind you: a great many. It's a teacher, and a cabdriver, and a man with a hot dog cart. One of them's got a ladle.
     hotdog: We heard you could use a hand.`,
   hd==='d'&&`cass: Posts.
     Everybody's already there.`);
  await battle($,[['walker',25,8,'The Ship-Lifter'],['enforcer',24,5,'Continuance Captain'],['trooper',23,11,'Continuance Guard 1'],['trooper',26,4,'Continuance Guard 2'],['gunner',27,12,'Continuance Marksman'],['burner',24,13,'Continuance Burner'],['mender',28,6,'Continuance Medic']],{scale:1.2-.04*Math.min(7,n)-(f($,'wh-half')?.08:0),goal:{type:'guard',ward:['enforcer',13,8,'Augie','augie'],text:'Augie\'s starting Huron. Keep him at it.',waves:[{at:2,foes:[['trooper',28,3,'Continuance Guard 3'],['raider',28,13,'Continuance Boatman 1']]},{at:4,foes:[['raider',27,9,'Continuance Boatman 2'],['spotter',28,11,'Continuance Spotter']]}]}},`You wake up, and there's a wrench next to you. It's still warm. "I hit *him*," says Augie. "It's the same principle."`);
  $.set('huron-on');await $.move('lungs',14,9);
  await tell($,`And then there's a noise. It's so low that you think it's your own heart.
   *Hoom.*
   augie: Hey. Hey! There she is! There's my GIRL!
   Huron takes a breath. It goes on, and on, as if she'd been saving it up. And there's Tomas, with both arms inside the Ship-Lifter, right up to the shoulder. He has something the size of a stove. He carries it across the floor like a christening.
   tomas: There you are, Erie, my love. She was only borrowing it.
   You've never heard three of anything sound so pleased to see each other.`);
  await tell($,`Honor Whitcombe hasn't moved. She's still got her hand up, to give the order.
   whit: That's sixty cycles. It might stop again tomorrow.
   augie: It might. Then I'll hit her.
   whit: It's seven years, at best. It isn't an answer. It's only a longer sum. And he told them. I heard the bell. I *heard* him do it.`);
  await choose($,'She\'s looking at the ceiling. There are forty thousand people on the other side of it. "How many?" she says. "Don\'t be kind to me. How many are dead?"',{none:['"None. Not one."','',{skill:'persuasion',dc:24,lever:['rd-stood'],win:`whit: You'd say that.
       "They sat down again. Then they asked what they could do."
       whit: What did you tell them?
       "We gave them your list. We turned it over, and we used the back."`,lose:`whit: You weren't there. You were down here. You don't *know*.`,won:'wh-a4'}],
    doors:['"Ask me how many doors."','',{skill:'insight',dc:24,lever:['mo-door'],win:`whit: …How many doors?
       moru!: There are not any. I am taking them all off. They are by the ticket office. They are in order of size.
       It's a long time before she says anything. You can see her going down some stairs.
       whit: You could just take off the *door*.`,lose:`whit: I don't want to know about the doors.
       She has her hands over her ears. She doesn't seem to know that she has.`,won:'wh-a4'}],
    hear:['"Listen to it. That\'s what it sounds like when you\'re wrong."','',{skill:'engineering',dc:24,lever:['lu-augie'],win:`*Hoom.*
       augie: Fifty-one years, lady. I never heard her do that. I didn't know she *could*.
       She puts her hand flat on Huron's side. She takes it away, and she looks at it, and she puts it back.
       whit: She's warm.`,lose:`whit: It sounds like a cough.`,won:'wh-a4'}]});
  const mind=WH.filter(k=>f($,k)).length>=3;$.set(mind?'wh-won':'wh-lost');
  if(!mind){await tell($,`She puts the cap back on her pen.
     whit: No. I'm sorry. You've stopped me, Captain. It isn't the same as being right.
     whit: It's seven years. And then one day it'll be nine days again. And there'll be a room, somewhere, with one door, because somebody forgot. There's always one.
     you: Then we'll go round and check the doors.
     She holds out her wrists to Captain Gage. She's taken her watch off, so that it won't get scratched.
     winnie: I'll bring you a scarf, Honor. It's cold, in the Tombs.
     whit: Thank you, Win. That's kind.`);
    await choose($,'She\'s left the list on the step. Nine thousand names, in small handwriting.',{keep:['Give it to Miss Okafor.',`winnie: I'll keep it. Somebody ought to have to look at it, now and then.`,{set:'wh-kept',like:['ledger',3]}],
      back:['Turn it over, and give it to Ledger.',`ledger!: The back is quite clean. She has pressed hard.
       He writes WELDERS, at the top.`,{set:'wh-back',like:['tomas',3]}],
      ask:['"Will you check our sums? Every year?"',`She stops, with one foot on the stairs.
       whit: You'd want me to?
       "You're the only one who'll be hoping that it's wrong."
       whit: I'd need a slide rule.`,{set:'wh-check',lean:'h1',like:['caldis',3]}]})}
  else{await tell($,`Honor Whitcombe sits down, on a step. She has her list. She can't seem to find where it goes.
     whit: Thirty-five years. I could have asked somebody.`);
  await choose($,'She isn\'t crying. She\'s just crossing things out.',{firm:['"Get up. There are thirty-one million people upstairs, and you\'re good at lists."',`She looks at you as if you'd slapped her.
     whit: They'll never… They'd have to see me.
     you: That's the first thing we'll do.
     She does up her coat. She gets the buttons wrong, and she undoes them, and does them again.`,{if:known($,'s'),tag:'Known for being strict',lean:'s2',set:'wh-tell',like:['juno',3]}],
    seat:['Sit down next to her.',`whit: What do I do now?
     moru: You are good at lists.
     There are thirty-one million people upstairs, and somebody's got to find out which of them can weld.
     She turns over the page.`,{set:'wh-list',like:['moru',4]}],
    face:['"You\'ll have to tell them. Upstairs."',`whit: They'll tear me to bits.
     winnie: No, they won't, dear. They'll be furious. And then somebody'll give you a sandwich.`,{set:'wh-tell',like:['juno',3]}]})}$.pay(200)}},
// ---------- the answer ----------
{f:'ci-answer',id:'pamike',at:['union',16,4,'A microphone, and thirty-one million people'],who:[['juno',13,8,2.8],['tomas',19,8,-2.8],['neve',12,9,2.6],['caldis',20,9,-2.6],['cass',15,9,3],['ledger',17,10,3],['moru',15,11,3],['mayor',14,4,1.2],['winnie',18,4,-1.2],['lupe',19,6,-1.4],['card',12,6,1]],goal:'They\'re waiting for you, at Union Station.',run:async $=>{
  await tell($,`It's six in the morning.
   mayor: I told them seven years. Last night I said nine days, and this morning I said seven years. You know what they did? They asked what time was breakfast.
   mayor: So now they want to hear from you. It goes out to the whole city. And Wilf's got it going out the other end, on your side.
   He taps it. It goes *thunk* on nineteen worlds.`,f($,'ni-done')&&`Two children are under the table, playing checkers on a suitcase. Somebody's black ones have turned out to be buttons.`);
  await tell($,`winnie: You don't have to be fancy. I'd just say it.
   They wrote to you, because somebody ought to know. They told you not to come. They said they were sorry.
   And there's a law, that's older than anybody. Whoever's out there, you let them in. It's only that nobody'd ever thought which *side* of the door they'd be on.`);
  const hd=top($,8);await tell($,hd==='m'&&`Somebody's holding up a sheet, at the back. It's got WE HEARD YOU DON'T STAY MAD on it, in house paint.`,hd==='s'&&`They've all stood up.`,hd==='h'&&`Nobody's asking if it'll be good news. They've heard about you. They've just got hold of each other's hands.`,hd==='w'&&`"What's the angle?" somebody shouts. There's a laugh. It's a friendly one. They'd quite like there to *be* an angle.`,hd==='p'&&`They've left a gap, at the front. They've saved you a seat.`,hd==='d'&&`Somebody's got the letter. It's the first page, and the second. They've put them up on the big board, where the trains go. ARRIVED, it says.`);
  const ships=any($,'sw-fleet','nm-claim','end-reform','d1-open','oy-fleet','ni-told','ni-stuck'),many=['d1-open','d2-open','d3-open','me-land'].filter(k=>f($,k)).length+(top($,22)?1:0)+(f($,'mail-in')?1:0)>=3;
  const a=await choose($,'What does the Hyades say?',{both:['"Open the road. Both ways. What we\'ve got is yours, and there\'s a berth for whoever wants one."',`Nobody cheers. It isn't like that. It's just that forty thousand people have all breathed out.
     And then the speaker on the wall goes *pop*.
     ferry: Tern here. We've been talking. We've got a hundred and twelve spare beds. — Terrace Nine. There's a barn. — This is the *Perpetua*. We have six hundred cabins, and I'm told that the ice sculpture will have to go. — Inari. It's Dov. We're putting up more plates.
     There's one from every world. Miss Okafor types it all down.`,{if:many&&ships,set:'an-both',like:['moru',5]}],
    know:['"You don\'t need saving. You need to know how. We\'ll send everybody who does."',`tomas!: I'll start on Monday. I'd want a bench.
     augie!: You can have *my* bench.
     There's the lady with the mitten. There's a girl who can't be more than nine.
     mayor: Is this a class? Are we having a class?
     ledger: I have prepared a syllabus.`,{set:'an-know',like:['tomas',5]}],
    berth:['"Come home with us. As many as there\'s room for. And then we\'ll come back for more."',`cass: There'll be room. We'll *make* room.
     There's a man in the front, with a baby. He looks at the big, empty sign that says DEPARTURES.
     A rattle. It hasn't moved for sixty years. All the little letters go round and round.
     It says TERN. It says 7:15.`,{if:ships,set:'an-berth',like:['cass',5]}],
    sorry:['"We can\'t. I\'m sorry. There isn\'t enough. I had to come and say it to you myself."',`It's quiet.
     winnie: Well. Thank you for coming, honey. It was a long way.
     You think you'd have liked it better if she'd thrown something.
     Tomas has put his bag down. He puts it down on the floor of Union Station, and he undoes it, and he gets out his wrench.
     tomas: *I* can.`,{set:'an-no',like:['tomas',-2]}]});
  await tell($,`pa: The seven fifteen…
   The loudspeaker clears its throat. It's been a long time.
   pa: The seven fifteen is now boarding.
   There isn't a train. Everybody's got up.`)}},
{f:'ci-dunes',id:'last',at:['dunes',14,7,'A fire, on the sand'],who:[['juno',12,6,.8],['tomas',16,6,-.8],['neve',11,8,1.6],['caldis',17,8,-1.6],['cass',13,9,2.8],['ledger',15,9,-2.8],['moru',12,10,2.6],['lupe',18,5,-1],['benny',20,9,-1.5],['winnie',10,5,.8],['frankie',19,7,-1.5]],goal:'Lupe says there\'s something that you\'ve got to see. It\'s in Indiana.',run:async $=>{
  if(!await goodbye($,'chi-done','to the city'))return false;if($.S.place!=='dunes')await $.move('dunes',4,8);
  await tell($,`The hill’s made of sand. You go up it, and it slides, and you go up it again.
   And there's the water, all the way to the end of the world. And there's the city, across it, no bigger than your thumb, with its lights on.
   The post says FAIR. Lupe hits it. It goes on saying FAIR.
   lupe: It's never said that.
   benny: Do I gotta charge you?
   juno: No, Benny.
   He takes off the tank. He puts it down on the sand.`);
  await choose($,'It\'s nearly dark. There\'s room in three places.',{roof:['Lie down on the sand, next to Neve.',`neve!: Don't talk. I'm listening to it not have a lid on.`,{like:['neve',2]}],
    lake:['Take your boots off, and go and stand in it.',`It's so cold that you shout. Up on the dune, thirty people cheer.
     It comes up over your feet, and goes back, and comes up again. Nobody's running it.`,{like:['cass',1]}],
    cart:['Help Mr. Papadakis with the onions.',`hotdog: Finer. *Finer*. What are you, building a wall?
     He takes the knife off you. He gives you a hot dog. He won't take anything for it, and he's furious about that as well.`,{like:['tomas',1]}]});
  await tell($,`They've made a fire. Mr. Papadakis has brought the cart. He got it up the hill by shouting at it.
   neve!: It's got no roof.
   She's lying on her back. There's just the sky, going up and up, and there's air in it, and nobody made it, and nobody's selling it.
   neve!: It just keeps going.
   ledger!: I have been counting the breaths. I stopped. I find I would rather simply listen.`);
  // One good engine, one old debt. It’s been there since the first minute.
  await tell($,`ledger!: Captain. I have been doing the accounts, and there is one that will not close.
   He has a piece of paper. It's soft, all along the folds.`,f($,'debt-1')?'':`It's out of the drawer in the chart table, the one that sticks.`,`"BILL OF SALE. One courier, secondhand, with rope. PRICE: one berth, to be kept empty, for whoever needs it next. W. Pascoe, Master."
   ledger!: It was first paid at Cutter's Dock. I have found four hundred and twelve payments since. I cannot tell whether you are in debt, or whether you are the bank.`,f($,'fr-aboard')&&`frankie: You can put me down as one of them. I've unpacked.
   There was a kitbag hanging on the back of the door this morning, with nothing in it. You hadn't liked to mention it.`);
  await choose($,'The fire goes *pop*. They\'re all listening, and they\'re all pretending to look at the lake.',{close:['"Then stamp it. We\'re done."',`He's borrowed Mrs. Pruett's stamp. He's been carrying it about since Secunda, in case. *Chunk*.
     "PAID," it says. He blows on it.
     neve!: So who's got the spare one now?
     Everybody looks at the city.
     tomas!: Oh, don't. I've only just sat down.`,{set:'debt-paid',like:['tomas',3]}],
    open:['"Leave it open."',`ledger!: Yes. I had hoped that you would say so. I had already written it in.
     He turns the paper round, to show you. "Balance outstanding," it says, in small, even writing. "See over."
     Nothing's on the back. Just the lake, behind it, with the light coming through.`,{set:'debt-open',like:['ledger',3]}]});
  await choose($,'The sun\'s going down behind Chicago. It\'s the right color. It\'s the color that it is in the songs.',{juno:['Look at Juno.',`She's got her shoes off. She's standing in the lake, up to her ankles. She has her head back, and her eyes shut, and she's just breathing it, in, and out.
     juno!: Hey, Dad.`,{like:['juno',5]}],
    home:['"What do we do tomorrow?"',`caldis!: I'd rather thought breakfast.
     tomas!: I've got a class at nine.
     cass!: There's a light wants keeping, sir. Lupe's going to show me the crank.
     moru!: There is a door, at the station. It is always open. There is a draft. I am thinking somebody could sit in it.`,{like:['cass',2]}],
    quiet:['Don\'t say anything.',`Somebody leans on somebody. The fire goes *pop*.
     Along the beach, there's a small bell. It's only the wind.`,{like:['moru',2]}]});
  if(f($,'fr-aboard'))await tell($,`Frankie's got hold of your arm, and a needle. That coat's had a hole in the elbow since the Lungs.
   frankie: Hold still. I'm still cross with you.
   You hold still.`);
  for(const id of['juno','caldis','neve','cass','moru'])if(f($,'love-'+id)){$.ui.mood?.('artemis');await LOVE[id]($);break}
  await tell($,`You'd have to know where to look. It's six or seven stars, in the shape of a V. It's the face of a bull.
   winnie: Is that you? Is that where you're from?
   you: That one’s Tern. And that one, there, has a bell on it.
   winnie: They look so close.`);
  await tell($,`And a long, long way off, on a small wet island, it's the hour. Somebody's got up.`);
  $.set('chi-done');await $.ui.end?.(summary($),{title:'The Spare Berth',text:'Whoever’s out there, you let them in.',note:'That’s the end. Thank you for playing. Your ship’s still aboard, if you’d like to go round again.'})}});
// One last thing, if there’s somebody you’ve given your heart to
const LOVE={juno:$=>tell($,`She comes back up the sand. She sits down against you. Her feet are freezing.
   juno: I worked it out. What I'd have owed, by now.
   juno: I'm going to spend it on you. Every minute. It's going to be awful.`),
 caldis:$=>tell($,`caldis: I've been trying to think of something devastating.
   He opens his mouth. He shuts it.
   caldis: No. It's gone. I'm afraid that I'm simply happy. How perfectly mortifying. Do keep hold of my hand.`),
 neve:$=>tell($,`She comes and sits down in front of you, and leans back, and pulls your arms round her like a coat.
   neve: There's no doors. Have you noticed? It's just a beach. It doesn't shut.
   neve: I've stopped doing sums. I did one this morning, and it came out as you.`),
 cass:$=>tell($,`cass: I've got the log here, sir. I thought I'd do it out here, while there's light.
   He writes the date. He writes one word. He looks at it, and then he looks at you, and he puts his pencil away.
   cass: Present, ${$.S.hero?.name||'sir'}.`),
 moru:$=>tell($,`She sits down behind you, and the wind stops.
   moru: I am looking at your thread. It is wearing a little.
   She's already got another one in her hand. It's blue, like the lake.`)};
export function summary($){const x=k=>f($,k),o=[`People have a name for you, now. It’s “${title($.S)}.”`,...portrait($.S)];
  o.push(x('end-league')?'Nineteen worlds meet on the first Tuesday, in a room with a kettle. Nobody can speak twice.':x('end-reform')?'The flag’s still there. Every world has a key to it. There’s weekly tea, and it’s in the oath.':x('end-charter')?'The air’s run by the companies, under a cap. Ledger is the inspector. They’re terrified.':'Every world went its own way. Una Thorsen rings round on Sundays, to see who’s all right.');
  o.push(x('an-both')?'The road’s open, both ways. There are twenty-six thousand Chicagoans on Tern. They’ve started a baseball team.':x('an-know')?'Tomas had four hundred in his first class. By the spring there were nine cities on the waiting list.':x('an-berth')?'The board at Union Station hasn’t stopped moving since.':'You told them no, to their faces. And then you missed your ship, all nine of you, and nobody ever mentioned it again.');
  if(any($,'ni-told','ni-stuck','ni-gone'))o.push(x('ni-gone')?'The two ships got as far as the gate. Somebody aboard asked what time the second sailing was, and they turned round. Dr. Ross met them on the slips, with blankets.':x('ni-stuck')?'There’s a brass screw in a frame at Union Station. The card says “On loan from R.”':'Sir Peregrine Foss sells tickets for the river trains. There’s a second one every eight minutes.');o.push(x('ri-turn')?'The river’s running warm. Something’s started to grow in the lake.':'Augie hit Huron once more, for luck.','The Lungs are running at sixty cycles. Augie has Sundays off.',x('wh-lost')?(x('wh-check')?'Honor Whitcombe never did change her mind. She checks the sums, every January, from a room with a good window. She’s still hoping to be wrong.':'Honor Whitcombe never did change her mind. Miss Okafor visits on Thursdays, with a scarf. They don’t discuss it.'):x('wh-list')?'Honor Whitcombe has found seven thousand welders.':'Honor Whitcombe stood up in Union Station. Somebody gave her a sandwich.');
  if(x('fr-aboard'))o.push('Frankie’s got the spare berth, and hasn’t ever said it’s all right. There are ducks on all of the dressing gowns. There’s a hammock up in the hold, for whoever’s next.');o.push('Clemency Hart is still in scheduling. She’s written a nice letter to every world in the Hyades. Una keeps the chair.');o.push('Maren Achterberg teaches the piano. She’s got a hundred and forty cups. One of them went to Earth. On the hook by her door there’s a man’s gray coat, and all of the buttons are on.');o.push('Wilf is still Control. He’s got a chair with a cushion.');
  if(any($,'sc-ask','sc-larka'))o.push('There’s a new sign on the school. It says that every day’s a visiting day.');if(x('wn-gladys'))o.push('Miss Okafor told Gladys.');if(x('wn-cass'))o.push('Cass kept the badge.');if(x('nm-claim'))o.push('Forty Vashenti ships are carrying seed. Ilune does the timetable.');if(x('sw-fleet'))o.push('The Second Fleet has got two hundred ships in it, and none of the toilets work.');if(x('bb-self')||x('bb-you'))o.push('Ledger’s line in the Book has been added to. It’s in a different ink.');
  if(x('oy-5')){o.push(home($)?(x('oy-tables')?'Anybody can have the lane tables. There’s a pile of them, by the door. There’s a card next to it, with four names on.':'Mr. Oyelaran writes to thirty-eight families, on the first of the month.'):x('oy-6')?'Five hundred and ninety-four people came out of Merope. And then, after all that, the Patience was on time.':'Mr. Oyelaran tells the Patience the time, every evening, at nineteen-forty. There’s a lever in Chicago that nobody thought to look for.');
    if(home($)||x('oy-6'))o.push('First Officer Folake Oyelaran is the oldest woman of twenty-nine in the Hyades. She says that her little brother needs a haircut.')}
  o.push(...{protectorate:['Commander Vane sent you a flag. It’s been mended. You can see where.'],dray:['Dray Consolidated has put up a plaque to you, on the ore dock. Juno’s asked them to take it down. Orr won’t let them.'],oyelaran:['There’s a berth with your name on it at every gate in the Hyades. Nobody’s ever parked in one.'],meliora:['Director Solheim grows tomatoes. She isn’t any good at it. She’s never been so happy.'],landfall:['Landfall sing a song about you. It’s got the wrong ship in it, and you’re a good deal taller.']}[best($)].filter(()=>warm($,best($))));
  o.push('The bell rings on the hour. Somebody gets up.');
  for(const k in $.S.quests)if($.S.quests[k].d&&C.titles[k])o.push($.S.quests[k].s);return o}
export async function begin($){C.begin($);await $.move('ship',18,7)}
C.talk('ship','frankie',18,8,-1.5,'Frankie','fr-aboard',chat('frc',`frankie: I've had a look at the engine. It pulls to the left. So do you.`,`frankie: I drew one on your dressing gown. You'll find it.`,`frankie: So that's Earth. I thought it'd be bigger.`));
