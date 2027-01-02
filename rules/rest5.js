// More of Brendan’s Rest: fog, charcoal, three hundred and twelve pillows, and some people who came for one thing and stayed for another.
import {tell,choose,chat,crew,aboard,known} from './kit.js';
import {B} from './rest.js';import './rest2.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
B.cast({toll:['A toll buoy',null],proctor:['A proctor from Secunda','proctor'],mirela:['Mirela','x-mirela'],tav:['Tavish, a father','tavish'],clerk9:['Mr. Quillon, bed thirty','quillon'],smith:['Sergeant Dahl, retired','dahl'],voice3:['A voice on the water',null],kidb:['A small boy with a boot','bootboy']});
const after=(flag,...c)=>{const i=B.story.findIndex(q=>q.f===flag);B.story.splice(i+1,0,...c)};
after('br-mother',{f:'br-fog',goal:'The fog\'s come down, and there are forty boats out in it. Colm wants anybody who can row.',parts:[
 {f:'fg-horn',at:['stair',8,10,'The foghorn, which has got a bird in it'],who:[['colm',7,10,1.2]],run:async $=>{await tell($,`colm: She's nesting in it. She has five. I can't sound it now, I'd deafen the lot of them.
    You can't see the end of your own arm. There are people, though, all calling out, and all in different places.`);await choose($,'A foghorn\'s only a big noise. There are other big noises.',{moru:['Run up the Stair. "Moru! Laugh!"',`moru!: At what?
      Moru's laugh rolls out over the water. And then, one by one, all the little voices start coming from the same direction.`,{set:'fg-loud',like:['moru',2]}],
     clar:['"Cass. Play the slow one."',`He has it with him. He's always got it with him, now.
      A sad, careful, wobbly sort of a noise, and it goes on and on. Out in the white, a man starts to cry.`,{if:crew($,'cass'),set:'fg-loud',like:['cass',2]}],
     eggs:['Move the eggs. One at a time.',`When it goes off, it blows Colm's cap into the sea.`,{like:['tomas',1]}]})}},
 {f:'fg-row',at:['stair',17,12,'A boat, with nobody in it'],run:async $=>{await tell($,`A shoe. A blanket, still warm.
    voice3: Hello? I've fallen out. I don't want to be any trouble.`);await choose($,'An old lady\'s voice. It sounds as though it\'s been treading water for some time, and has been thinking about its garden.',{jump:['Jump.',`You haul her in. The water's exactly as cold as you'd think. She's got her handbag.
      "Oh, you shouldn't have," she says. "You've still got your boots on."`,{like:['juno',2]}],line:['Throw a line at the voice.','',{skill:'perception',dc:20,win:`"I've got it," says the voice. "It's hit me on the head."`,lose:`You throw it nine times. The tenth time, it's Juno who throws it, and you hold on to Juno.`}],talk:['"Keep talking! What do you grow?"',`voice3: Sweet peas. You've got to soak them first. You put them in a saucer…
      You row toward the saucer. You get all the way to the runner beans before your oar finds her.`,{like:['moru',1]}]})}},
 {f:'fg-count',at:['stair',11,13,'Colm\'s slate, with forty marks on it'],run:async $=>tell($,`Thirty-nine. Thirty-nine boats, tied up in a row, and people coming up the steps with their shoes in their hands.
    cass!: There's one still out, sir. She's calling, but it's… It's on a loop. It's the same bit of voice.
    neve: That's a lure. That's what you do, when you want somebody to row toward you.`)}],run:async $=>{
  await tell($,`It comes in out of the gray, without any oars: a yellow buoy, with a pleasant voice.
   toll: You are entering a managed waterway. A toll is payable. Please hold still while your valuables are assessed.
   colm: That's a Dray one. There's a score of them, up the coast, and they'd have the bread out of a boat before ever it gets here.`);
  await choose($,'It\'s got a slot in the front, and a furnace in the back, and an arm.',{pay:($.S.money||0)>=60&&['Pay it. Sixty marks.',`It looks them over. "THANK YOU FOR YOUR CUSTOM," it says. "YOU ARE CLEAR TO LEAVE."
      It turns round, and there's a rock.`,{set:'fg-paid'}],dues:['"We\'re not boats. We\'re a harbor."','',{skill:'deception',dc:21,win:`There's a long pause. "HARBORS ARE EXEMPT," it says. It sounds disappointed.
      It turns off its own light, and it sinks.`,lose:`"PROOF OF HARBOR," it says. The arm comes over the side, and takes your left glove, and a sandwich.`,like:['neve',1]}],hatch:['Get the furnace door open, and let the sea in.','',{skill:'engineering',dc:21,win:`There's a long, slow, disappointed sort of a gurgle.`,lose:`It bites. Colm puts an oar through it.`,like:['tomas',1]}]});if(f($,'fg-paid'))$.pay(-60);
  await tell($,`And the fog lifts. And there are forty boats, and the sun's on them.
   colm: That's all of them! I've never had all of them. I haven't even got a mark for it.
   He draws a little fish.`)}});
// ---------- the fork: the island's air, or the ship's ----------
B.fork('br-gray0',{f:'br-fork',id:'vance',at:['wards',12,6,'Dr. Nwosu, with a headset in each hand'],who:[['vance',13,6,-1.5],['fintan',11,5,1],['bo',14,8,-2]],goal:'There are two lots of bad air, and one of you. Dr. Nwosu wants to know where you\'re starting.',run:async $=>{await tell($,`vance: There's what's coming up out of the basement here. Eleven hundred. There's what's going round that ship. Three hundred and twelve. I can't do both.
   fintan: There's eleven hundred, b-breathing this one.
   ros: *Second Wind.* We're all right. You see to your own.
   vance: She isn't all right. I've been listening to her breathe.
   bo: I'm all right as well.
   She's lying flat on her back, with a chicken on her.`);
  await choose($,'Nobody\'s wrong. That\'s what\'s the matter with it.',{isle:['"The island first. There are more people breathing it."',`Dr. Nwosu picks up the headset. She tells the ship. She doesn't dress it up.
     ros: No. That's quite right. It's only sums.
     She's put her hand over the microphone, while she tells everybody else.`,{set:'br-fork-isle',like:['tomas',1]}],
    ship:['"The ship first. They\'ve had it for longer."',`fintan: Right. Y-yes. I'd have said the same.
     He goes along the row, and he starts to pull the beds away from the left-hand wall. He gets twelve done before he has to sit down on one.`,{set:'br-fork-ship',like:['moru',2]}]})}},{isle:['br-under','br-scrub'],ship:['br-coal','br-lift']});
after('br-scrub',{f:'br-coal',meet:['refectory',15,8,`You all carry it back to the kitchen. It takes four trips.`],goal:'There are fourteen hundred clean filters to make by nightfall. That means charcoal, and charcoal means wood: try the orchard, the Scriptorium and the kitchen.',need:3,parts:[
 {f:'cl-tree',at:['orchard',12,11,'Brother Cuddy, with a saw, not using it'],who:[['cuddy',12,10,.4]],run:async $=>{await tell($,`cuddy: Apple's best. There's nothing like it. It burns sweet.
    He has his hand on a tree. He's been standing there for some time.
    cuddy: I planted this one. I was ten. I've told it a good deal.`);await choose($,'There are four thousand of them. It\'s only one. It\'s the oldest one.',{dead:['"What about the dead one, in the walled garden?"',`cuddy: That's Fintan's. That's Osric.
      You see them, from a long way off, two men, standing by a stick. And then Fintan takes the cane off it, and folds up the string, and puts it in his pocket.`,{set:'cl-osric',like:['moru',1]}],ask:['"Ask it."',`He puts his ear on it.
      cuddy: She says she was getting tired of me.
      He does it gently, and he says something after every stroke.`,{like:['moru',2]}],prune:['"Take a branch off every one."',`It's four thousand branches. It takes everybody who can hold a pair of clippers. There's a woman of ninety-one, up a ladder, singing.
      cuddy: They wanted doing. I'd been putting it off.`,{like:['tomas',1]}]})}},
 {f:'cl-pew',at:['library',4,11,'The choir stalls, in bits'],who:[['ita',5,11,-1.2]],run:async $=>tell($,`ita: They're four hundred years old. They came from Earth. All that way, and somebody sitting on them.
    She has a crowbar.
    ita: You can say your prayers standing. I looked it up.
    Every one's got a face carved on the end. She keeps back one. She puts it in her pocket.`)},
 {f:'cl-door',if:'br-under',at:['undercroft',12,10,'A great deal of old packing'],run:async $=>tell($,`The first ones came in crates, and these are the crates. There's writing on them. THIS WAY UP. There's a child's drawing of a whale.
    moru!: I am remembering these. They are using them for chairs. They are using them for boats. They are putting one on my head, and they are saying that I am a queen.
    She breaks it over her knee.
    moru!: I am still a queen. It is not in the box.`)},
 {f:'cl-song',at:['refectory',19,8,'Everyone who\'s got a hammer'],who:[['oonagh',20,8,-1.2],['vance',18,7,.6]],run:async $=>tell($,`It's got to be crushed. There are two hundred people round the long tables, with rolling pins, and boots, and the bottoms of saucepans.
    Dr. Nwosu has got soot up to the eyebrows.
    vance: This isn't sterile!`)}],run:async $=>{await tell($,`You're nailing the lid on the last of them when the talking stops.
   Eight people stand in the doorway, in white suits, with glass over their faces, and a stretcher with straps on it.
   proctor: Dr. Adaeze Nwosu? We're from the Office. You're to come home. You've been exposed. There'll be a debrief.
   vance: I'm fine. Listen. It's the filters. You have one on your back.
   proctor: Yes, Doctor. They said you'd say that.`);
  const a=await choose($,'He\'s a big, gentle, frightened man. There\'s a catch in his breathing.',{breathe:['"Take the mask off. Just for a minute. Smell the bread."','',{skill:'medicine',dc:22,win:`He looks at Dr. Nwosu. She nods.
      There's a click. He breathes in. You watch it go all the way down. You watch his shoulders come after it.
      proctor: …I haven't had a proper breath since August.`,lose:`proctor: Please don't make this hard. I don't know what to do if it's hard.`,won:'pr-half',like:['moru',1]}],
    rep:known($,'m')&&['"You know who I am. Nobody\'s going to get hurt in here today. Sit down, and have some soup."',`proctor: They said that you'd say that as well.
     Two of them have sat down already. One of them's got the glass up, and a spoon in.`,{set:'pr-half',like:['tomas',1]}],
    stand:['Stand in front of her.',`You stand in front of her. So does Sister Oonagh. So does Mrs. Osei, with a rolling pin. In a minute or so, there are two hundred people standing in front of her.
     proctor: Oh, dear.`,{like:['juno',1]}]});
  await battle($,[['enforcer',22,9,'Cordon Proctor Chief'],['trooper',23,6,'Cordon Proctor 1'],['trooper',21,11,'Cordon Proctor 2'],['mender',24,8,'Cordon Orderly'],...(f($,'pr-half')?[]:[['trooper',20,6,'Cordon Proctor 3'],['spotter',24,10,'Cordon Clerk']]),['drone',18,10,'Cordon Drone 1']],{scale:f($,'pr-half')?.64:.74,way:f($,'pr-half')?[{q:'The big one’s still holding his mask. He’s looking at the other seven.',text:'“Tell them what it’s like.”',skill:'persuasion',dc:18,win:'proctor: It’s… You can smell the *bread*.\nIt goes along the line of them, click, click, click. Somebody starts to laugh, and has to hold on to the stretcher.\nThe drone asks them to replace their equipment. Mrs. Osei hits it with the rolling pin.',lose:'proctor: I don’t… It’s very…\nBehind him, somebody’s said that he’s been exposed.'}]:null,goal:{type:'leader',ward:['mender',13,7,'Dr. Nwosu','vance'],text:'He\'s the only one who\'s sure about this. Put him down, and the rest will want to go home. Look after Dr. Nwosu.'}},`You've been strapped to the stretcher. It's quite comfortable. Somebody's cutting the straps, with a bread knife, and telling you to keep still.`);
  await tell($,`Sister Oonagh takes the glass off the big one herself.
   oonagh: Gray as a sock. Sit there. Can you hold a hammer?`)}},
// ---------- up to the ship with the first of them ----------
{f:'br-lift',id:'lift',at:['plague',13,12,'A place for a clean filter'],who:[['ros',14,11,-.8]],goal:'The first three hundred filters are ready. Take them up to the Second Wind.',run:async $=>{const late=f($,'br-fork-isle');
  await tell($,late?`There's a scarf tied along the rail, so that you can find your way.
   ros: You came. I'd said you'd come. I'd said it a good many times.
   She's sitting down, with a child's mask in her lap. It has a rabbit on it. She's been passing it along the row, and counting, and she hasn't been having a turn.
   tomas: Hold the light. Don't breathe in. There. *There.* Come on, you old thing.`:`ros: Already?
   tomas: Hold the light, would you? Don't breathe in. There. *There.* Come on, you old thing.`,`A hum, and then a bit less gravel in it. And then an old man down the row yawns, and it goes all the way along, bed after bed.`,
   late?`Captain Tovar tries to get up. She puts out her left hand for the rail. It goes to the rail, and it just lies there.
   ros: That's funny. I can't feel that one.
   She picks it up with the other, and looks at it, and she puts it in her pocket.
   ros: It'll come back. I steer with the right.`:`The boy with the boot's asleep on top of it. The hand's pink.
   ros: I can smell the bread. I didn't know I couldn't.`);$.set(late?'br-hand':'br-pink');
  await choose($,'There\'s one filter over.',{keep:['Leave it with her.',`She writes the date on it.`,{like:['moru',1]}],
    row:['"Who\'s at the end of the row?"',`It's an old man who's been telling everybody that he's fine. You fix it up over his head. He's asleep before you've got the last screw in.
      ros: That's the pilot. He's landing us tonight.
      juno: …Oh, good.`,{like:['juno',1]}]});if(late)await tell($,`ros: You said tonight, and it was tonight. I'm not cross. I'd just like you to know it was ten hours.`)}});
after('br-cause',{f:'br-beds',goal:'Three hundred and twelve people are standing in the cloister, dripping. Try the cloister, the Door and the headland.',need:4,parts:[
 {f:'bd-one',at:['cloister',6,10,'A family of nine, being no trouble'],who:[['tav',5,10,1.2]],run:async $=>{await tell($,`tav: We'll be all right here. Honestly. There's a wall. We'll have half of the wall.
    They've sat down in a row, in order of size.`);await choose($,'The smallest one\'s looking at the lamp in the window over the way.',{ship:['"There are two empty cabins on the *Spare Berth*. It\'s what she\'s for."',`tav: That's your ship.
      You find a small sock in your bunk, about a month later. You keep it.`,{set:'bd-ship',like:['tomas',2]}],wall:['"There\'s a man in bed twelve who\'s been well since Friday. Come and look at him, hard."',`The man in bed twelve lasts about a minute and a half.
      "I'll get my coat," he says.`,{like:['neve',1]}]})}},
 {f:'bd-boy',at:['cloister',20,6,'A small boy, with a boot'],who:[['kidb',21,6,-1.4]],run:async $=>{await tell($,`kidb: I'm waiting for my dad. He's got the other one.
    He has a puddle.`);await choose($,'There were three hundred and twelve. You counted. They\'ve all come in.',{find:['Take his hand. Go and look.',`It's the ninth ward that you try. There's a man sitting up in bed, with one bare foot, shouting for somebody to let him up.
      kidb: You left this.
      You go and look at a cupboard. It's a good cupboard.`,{like:['moru',3]}],boot:['"Shall we make the boot dry, while we wait?"',`You stuff it with newspaper. You're on the second hole when a voice behind you says, "That's mine, that is," all big, and hoarse, and astonished.`,{like:['juno',2]}]})}},
 {f:'bd-goat',at:['door',21,13,'A goat, and four people arguing about it'],run:async $=>tell($,`The goat's come a mile through the sea on Mr. Abernathy. It doesn't see why it should have to stop now.
    "It's a hospital," says a man in pajamas. "It's a guest," says his wife.
    It goes up the steps, and past everybody, and down the middle of the Long Ward. It gets into the one by the window.`)},
 {f:'bd-cell',at:['cells',22,10,'Saint Kevin\'s, with a light in it'],who:[['mirela',23,10,-1.4]],run:async $=>tell($,`mirela: We can move up. There's four of us. There's room for six, if two of them are thin.
    She's Vashenti.
    mirela: I had a palace. I'd forty-one rooms. Do you know what I used to do, in the evenings? I used to go and stand in the cupboard, so as to have something near me.`)}],run:async $=>{await tell($,`It's all people: in the cloister, under the tables, up the stairs, one to a step. A baby's in the font. Two of the monks are in a wheelbarrow.
   moru!: One thousand, four hundred, and eighteen.
   ledger!: And a goat.
   moru!: How many are we having beds for?
   ledger!: Four hundred.
   moru!: And how many are not having one?
   Ledger looks. He looks for a good long while.
   ledger!: None. I do not understand it. I shall have to do it again.`)}});
// ---------- on the side ----------
B.side('drown','The Drowned Bell',['br-under'],[
 {f:'dw-1',at:['causeway',21,3,'A steeple, about as high as your knee'],who:[['colm',20,3,1.4]],text:'There was a village out on the sands, before the sea was finished. It\'s all still there, under a few feet of water. It\'s still got its bell.',run:async $=>{await tell($,`colm: That's Old Brendan's. That's where they put the first houses. And then Meliora turned the sea on, and nobody'd thought to mention it.
   colm: They all got out. But there's a bell in there. You hear it, at the springs. Ita's been after a ninth for that tower for twenty years.`)}},
 {f:'dw-2',at:['causeway',30,10,'A street, with fish in it'],text:'There\'s somebody still living in Old Brendan\'s. It\'s a street sweeper. It\'s proud of it.',run:async $=>{await tell($,`You can see a row of doors, and a shop, with BREAD over it, and a conger eel in the window, looking out.
   It's clean. There's not a bit of weed on it. Something comes round the corner, with a brush.`);await battle($,[['walker',29,8,'The Street Sweeper'],['stalker',24,7,'Mule Cart 1'],['stalker',33,5,'Mule Cart 2'],['drone',26,4,'Lamplighter 1'],['drone',34,9,'Lamplighter 2'],['burner',22,6,'Weed Burner']],{scale:.9,way:{q:"It’s got a sign on the front. It says STREET CLOSED FOR YOUR SAFETY.",text:"Turn the sign round.",skill:"engineering",dc:16,win:"It says STREET OPEN on the back. It reads it. It takes it seriously. It folds up its brushes, and it goes and parks.",lose:"It turns it back again. It's not pleased about it."}},`You've been swept. You're in a neat pile, with some shells, at the end of the road.`)}},
 {f:'dw-3',at:['causeway',9,2,'The church, up to its windows'],text:$=>f($,'dw-leave')?'You left the bell in Old Brendan\'s. On a big tide, it rings by itself. They\'ve moved the beds, so that people can hear it.':'There\'s a ninth bell in the tower. The sea had been into it: it doesn\'t ring, it knocks. They ring it anyway, for funerals.',run:async $=>{await tell($,`A crab's moved in, and he's got the clapper.
   "GIVEN BY THE CHILDREN OF THIS PLACE, WHO SAVED UP."`);await choose($,'It\'d come. You\'ve got a rope.',{take:['Take it up to the tower. It\'s been waiting for somebody to pull it.',`ita: Oh, would you look at her. She's got a barnacle.
     They hang her that evening. The sea's been into her: she doesn't ring. She knocks.
     ita: Well. She's doing her best. We'll put her on for funerals.`,{like:['tomas',1]}],leave:['Leave it.',`moru: Yes. It is working. It is only that it is doing nights.`,{set:'dw-leave',like:['moru',2]}]});$.pay(110)}}]);
B.side('sign','The Man Who Signed',['fu-ward','br-tune'],[
 {f:'sg-1',at:['wards',10,10,'A man in bed thirty, with a neat pajama collar'],who:[['clerk9',10,11,3]],text:'Mr. Quillon was a bond officer, on Inari, for forty years. He signed eleven thousand of them. He signed Juno\'s.',run:async $=>{await tell($,`clerk9: You're from Inari. It's the way you stand. I did thirty-eight years there. In the Bond Office. I'd a lovely fountain pen.
   clerk9: I used to say, "It's only a formality." I said it to all of them. There was one whose hand was so small that I had to hold it for her.
   juno: …`);if(crew($,'juno'))await tell($,`juno: What did it look like? The pen.
     clerk9: Green. With a gold band.
     juno: It had a chip in it. By the nib. It scratched.
     It's quiet, in that corner of the ward.`);$.set('sg-juno')}},
 {f:'sg-2',at:['stair',9,4,'Four men, and a can of lamp oil'],text:'Dray doesn\'t want its records back. It wants them burned. Mr. Quillon brought eleven thousand carbon copies with him, in his suitcase.',run:async $=>{await tell($,`bailie: You haven't seen us. There's an old man up there with a suitcase, and there's going to be a bit of a fire. Just the one bed.
   bailie: He's got the carbons. Every bond on Inari. If those got about, then people'd be able to see what they started with.
   juno: He's got the what?
   bailie: It's only paper, miss.
   juno: He's *in* the bed.`);
   await battle($,[['enforcer',9,6,'Man with the Matches'],['trooper',13,3,'Oil Carrier 1'],['trooper',7,8,'Oil Carrier 2'],['burner',12,7,'Man with a Torch'],['spotter',19,4,'Lookout on the Stair'],['mender',20,6,'Dray’s Medic']],{scale:.94,fall:{set:'sg-ash',text:`You wake up on the forty-first step. There's an old lady, sitting on the lid of a suitcase, knitting.
     "They asked me to move," she says.
     They'd got about a third of it before she sat down. It's gone to a sort of black lace. You can read a name, here and there, until you touch it.
     juno: That's three thousand people. That's three thousand people who'll never know what they started with.`},way:[{q:'The one with the matches has one out. He’s holding it a good way off from his coat.',text:'“That’s lamp oil, and you’re standing in it.”',skill:'science',dc:18,win:'bailie: I’m not.\nHe looks down. He puts the match back in the box, very carefully, head first. He puts the box in his pocket, and then he takes it out of his pocket and holds it at arm’s length.\nThey go down all three hundred steps on tiptoe.',lose:'bailie: I’ve been doing this for twenty years, sunshine. I’ve hardly any eyebrows.'},{text:'“You’ve got a bond yourself. Would you like to see what it started at?”',skill:'insight',dc:19,win:'bailie: …Who says I’ve a bond?\nNobody says anything. One of the oil carriers puts down his can.\nbailie: Mine was my dad’s. It was for a *cot*.\nHe gives you the matches.',lose:'bailie: Paid off. Most of it. Nearly.'}],goal:{type:"leader",text:"Put the one with the matches down. The rest are only carrying the oil."}},`You wake up on the forty-first step. There's an old lady, sitting on the lid of it, knitting.
     "They asked me to move," she says.`)}},
 {f:'sg-3',at:['wards',10,10,'Mr. Quillon, with a suitcase on his knees'],who:[['clerk9',10,11,3]],text:$=>f($,'sg-sit')?'Juno read him her own. Eleven thousand, one hundred and four. Then she did up his top button.':'The carbons went to Inari on the next boat. Oriel\'s reading them out in the street.',run:async $=>{await tell($,`clerk9: I didn't take them to be brave. I just thought somebody ought to have a copy. I've always believed in copies.
   clerk9: I'd say I was sorry. I've got it written down, somewhere. But there are eleven thousand of you. I shouldn't know where to start.`);
   await choose($,'There are eleven thousand sheets of paper. They\'re in alphabetical order. A\'s on the top.',{start:['"Start with Abara."',`Juno's sitting on the end of the bed. She's found it. It's got a small, wobbly J on it.
     juno: "Eleven thousand, one hundred and four." That was for my dad's lungs.
     clerk9: I'm sorry, Miss Abara.
     juno: Yeah.
     She does up his top button. It had come undone.
     juno: Next. "Abbott."`,{if:crew($,'juno'),set:'sg-sit',like:['juno',4]}],send:['Send them home. All of them.',`clerk9: They'll be able to check. They'll go through every line. Oh, my goodness, they'll find the rounding.
     He looks as though somebody'd taken his shoes off for him.`,{like:['juno',2]}]});$.stand('dray',-1);$.pay(90)}}]);

B.side('dahl','If Somebody Calls',['br-land'],[
 {f:'da-1',at:['stair',3,8,'An old man in half of a uniform'],who:[['smith',3,9,2.6]],text:'Sergeant Dahl had the watch here for the Protectorate, until they forgot about him. He says there\'s a boat calling, on the old channel. Nobody else can hear it.',run:async $=>{await tell($,`smith: You'll think I'm wandering. They all do. They're nice about it.
   smith: It's on sixty-one. It's the old channel. Nobody's listened to it for years. It comes on at the turn of the tide. "Mayday, Mayday. This is the *Curlew*."
   cass: *Curlew*'s one of ours, sir. She's been lost for sixteen years.`);if(crew($,'cass'))await tell($,`smith: You believe me?
     cass: You're on watch, Sergeant. It's in the log.
     The old man stands up straighter.`),$.like('cass',1)}},
 {f:'da-2',at:['cells',18,2,'A mast, down among the rocks'],text:'The *Curlew*\'s on the rocks, under the headland. She\'d been calling for fifteen years. Somebody\'d been using her for a den.',run:async $=>{await tell($,`She's wedged in a crack, where you'd never see her from the sea. There's a radio on the chart table, with a wire going up to a kite.
   There's washing out, and a cooking pot. And there are eight people with cutlasses, who are surprised to see you.
   wreck: How did you find us?`);await battle($,[['enforcer',19,3,'Wrecker Mate'],['raider',21,5,'Wrecker 1'],['raider',17,2,'Wrecker 2'],['gunner',24,4,'Wrecker Gunner'],['burner',18,5,'Wrecker Cook'],['trooper',20,8,'Wrecker 3']],{scale:.8,way:[{q:'Eight cutlasses, and a smell of burning onions. Nobody’s quite sure whose go it is.',text:'“There’s a reward, for that recording. You’d have to be here to collect it.”',skill:'deception',dc:19,win:'wreck: How much?\nThey have a vote on it. It’s five to three. The three would like it written down that they wanted a fight.\nYou leave them working out how to split nothing eight ways.',lose:'wreck: There’s always a reward. We’ve *been* the reward.'},{text:'“Your onions are catching.”',skill:'perception',dc:18,win:'The cook screams. Six of them run for the pan.\nBy the time it’s out, the other two have sat down. wreck: You might as well have some. It’s only the bottom that’s black.',lose:'wreck: They’re *meant* to be like that.'}],goal:{type:"stop",text:"The mate’s off with the lamp. Don’t let him get it to the boat."}},`You wake up in a hammock. They've had a vote. They'd like to know if there's a reward.`)}},
 {f:'da-3',at:['stair',3,8,'Sergeant Dahl, at his post'],who:[['smith',3,9,2.6]],text:'It was a recording. It was his own daughter\'s. She\'d been the *Curlew*\'s radio man. He\'d been the only one who ever answered her.',run:async $=>{await tell($,`He holds the tape in both hands.
   smith: That's Jenny. That's my Jenny. She was on the *Curlew*. I'd come out here to look for her. And then I forgot what I'd come for. I only knew I'd got to listen.
   smith: I answered her. Every night. I said, "I hear you, *Curlew*. Stand by." D'you think…`);await choose($,'He\'s looking at you with pale, clear eyes.',{yes:['"Yes. I think she did."',`smith: Yes. So do I.
     There's only the sea on it, now. He goes on holding it to his ear.
     smith: It's lovely and quiet.`,{like:['moru',2]}],watch:['"You\'re relieved, Sergeant. We\'ve got the watch."',`It's a beautiful one. He holds it until somebody gives it him back.`,{like:['cass',3]}]});$.pay(90)}}]);
