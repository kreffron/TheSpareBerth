// More of Brendan’s Rest: fog, charcoal, three hundred and twelve pillows, and some people who came for one thing and stayed for another.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {B} from './rest.js';import './rest2.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
B.cast({toll:['A toll buoy',null],proctor:['A proctor from Secunda','proctor'],mirela:['Mirela','mirela'],tav:['Tavish, a father','tavish'],clerk9:['Mr. Quillon, bed thirty','quillon'],smith:['Sergeant Dahl, retired','dahl'],voice3:['A voice on the water',null],kidb:['A small boy with a boot','bootboy']});
const after=(flag,...c)=>{const i=B.story.findIndex(q=>q.f===flag);B.story.splice(i+1,0,...c)};
after('br-mother',{f:'br-fog',goal:'The fog\'s come down, and there are forty boats out in it. Colm wants anybody who can row.',parts:[
 {f:'fg-horn',at:['stair',8,10,'The foghorn, which has got a bird in it'],who:[['colm',7,10,1.2]],run:async $=>{await tell($,`colm: It's nesting. She's got five. I can't sound it, I'd deafen the lot of them.
    You can't see the end of your own arm. You can hear people, though. They're all calling out, and they're all in different places.`);await choose($,'A foghorn\'s only a big noise. There are other big noises.',{moru:['Run up the Stair. "Moru! Laugh!"',`moru!: At what?
      You tell her about the bird.
      It rolls out over the water. The fog swallows it. And then, one by one, all the little voices start coming from the same direction.`,{set:'fg-loud',like:['moru',2]}],
     clar:['"Cass. Play the slow one."',`He's got it with him. He's always got it with him, now.
      It's a sad, careful, wobbly sort of a noise, and it goes on and on. Somebody out there starts to cry. They row toward it, though.`,{if:crew($,'cass'),set:'fg-loud',like:['cass',2]}],
     eggs:['Move the eggs. One at a time.',`Five eggs, in your hat. She pecks you for every one of them.
      It takes a quarter of an hour. When it goes off, it blows Colm's cap into the sea.`,{like:['tomas',1]}]})}},
 {f:'fg-row',at:['stair',17,12,'A boat, with nobody in it'],run:async $=>{await tell($,`It bumps against the boards. There's a shoe in it. There's a blanket, and it's still warm.
    voice3: Hello? I've fallen out. I don't want to be any trouble.`);await choose($,'It\'s an old lady\'s voice. It sounds as though it\'s been treading water for some time, and has been thinking about its garden.',{jump:['Jump.',`It's exactly as cold as you'd think. She's about as big as a cat. She's got her handbag.
      "Oh, you shouldn't have," she says. "You've still got your boots on."`,{like:['juno',2]}],line:['Throw a line at the voice.','',{skill:'perception',dc:20,win:`"I've got it," says the voice. "It's hit me on the head. Well done."`,lose:`You throw it. You throw it nine times. The tenth time, it's Juno who throws it, and you hold on to Juno.`}],talk:['"Keep talking! What do you grow?"',`voice3: Sweet peas. You've got to soak them first. You put them in a saucer…
      You row toward the saucer. You get all the way to the runner beans before your oar finds her.`,{like:['moru',1]}]})}},
 {f:'fg-count',at:['stair',11,13,'Colm\'s slate, with forty marks on it'],run:async $=>tell($,`Thirty-nine. You count them twice. Thirty-nine boats, tied up in a row, and people coming up the steps with their shoes in their hands.
    cass: There's one still out, sir. She's calling, but it's… It's on a loop. It's the same bit of voice.
    neve: That's a lure. That's what you do, when you want somebody to row toward you.`)}],run:async $=>{
  await tell($,`It comes in out of the gray, without any oars. It's yellow. It's got a light on the top. It's a buoy. It's got a very pleasant voice.
   toll: You are entering a managed waterway. A toll is payable. Please hold still while your valuables are assessed.
   colm: That's a Dray one. They dropped a score of them, up the coast. They've been picking the boats clean before ever they get here.`);
  await choose($,'It\'s got a slot in the front, and a furnace in the back, and an arm.',{pay:($.S.money||0)>=60&&['Pay it. Sixty marks.',`It counts them, twice. "THANK YOU FOR YOUR CUSTOM," it says. "YOU ARE CLEAR TO LEAVE."
      It turns round to look for somebody else, and there's a rock.`,{set:'fg-paid'}],dues:['"We\'re not boats. We\'re a harbor."','',{skill:'deception',dc:21,win:`There's a long pause. "HARBORS ARE EXEMPT," it says. It sounds disappointed.
      It turns off its own light, and it sinks. It does it quite tidily.`,lose:`"PROOF OF HARBOR," it says. The arm comes over the side, and takes your left glove, and a sandwich.
      Then it leans over a bit too far to get the other glove, and it doesn't come back up.`,like:['neve',1]}],hatch:['Get the furnace door open, and let the sea in.','',{skill:'engineering',dc:21,win:`There's a hiss. There's a very long, slow, disappointed sort of a gurgle.`,lose:`It bites. It's only a hinge, but it does it like it means it. Colm puts an oar through it.`,like:['tomas',1]}]});if(f($,'fg-paid'))$.pay(-60);
  await tell($,`There's a stream of bubbles, and then there isn't.
   And the fog lifts. It does it all at once. And there are forty boats, and the sun's on them.
   colm: That's all of them. That's all of them! I've never had all of them. I haven't even got a mark for it.
   He draws a little fish.`)}});
// ---------- the fork: the island's air, or the ship's ----------
B.fork('br-gray0',{f:'br-fork',id:'vance',at:['wards',12,6,'Dr. Vance, with a headset in each hand'],who:[['vance',13,6,-1.5],['fintan',11,5,1],['bo',14,8,-2]],goal:'There are two lots of bad air, and one of you. Dr. Vance wants to know where you\'re starting.',run:async $=>{await tell($,`vance: There's what's coming up out of the basement here. And there's what's going round that ship. I can't do both. I've only got the one pair of hands, and so have you.
   fintan: There's eleven hundred, b-breathing this one.
   ros: *Second Wind.* We're all right. We're all right for now. You see to your own.
   vance: She isn't all right. I've been listening to her breathe.
   bo: I'm all right as well.
   She's lying flat on her back, with a chicken on her. She's the color of a spoon.`);
  await choose($,'Nobody\'s wrong. That\'s what\'s the matter with it.',{isle:['"The island first. There are more people breathing it."',`Dr. Vance picks up the headset. She tells the ship. She doesn't dress it up.
     ros: That's… No. That's quite right. It's only sums.
     You can hear that she's got her hand over the microphone, while she tells everybody else.`,{set:'br-fork-isle',like:['tomas',1]}],
    ship:['"The ship first. They\'ve had it for longer."',`fintan: Right. Y-yes. I'd have said the same.
     He goes along the row, and he starts to pull the beds away from the left-hand wall. There are forty of them. He gets eleven done before he has to sit down on one.`,{set:'br-fork-ship',like:['moru',2]}]})}},{isle:['br-under','br-scrub'],ship:['br-coal','br-lift']});
after('br-scrub',{f:'br-coal',meet:['refectory',15,8,`You all carry it back to the kitchen. It takes four trips, and a goat.`],goal:'There are fourteen hundred clean filters to make by nightfall. That means charcoal, and charcoal means wood: try the orchard, the Scriptorium and the kitchen.',need:3,parts:[
 {f:'cl-tree',at:['orchard',12,11,'Brother Cuddy, with a saw, not using it'],who:[['cuddy',12,10,.4]],run:async $=>{await tell($,`cuddy: Apple's best. There's nothing like it. It burns sweet.
    He's got his hand on a tree. He's been standing there for some time.
    cuddy: I planted this one. I was ten. I've told it a good deal.`);await choose($,'There are four thousand of them. It\'s only one. It\'s the oldest one.',{dead:['"What about the dead one, in the walled garden?"',`cuddy: That's Fintan's. That's Osric.
      He thinks about it. He goes and asks. You see them, from a long way off, two men, standing by a stick. And then Fintan takes the cane off it, and folds up the string, and puts it in his pocket.`,{set:'cl-osric',like:['moru',1]}],ask:['"Ask it."',`He does. He puts his ear on it. He listens for quite some time.
      cuddy: She says she was getting tired of me.
      He does it himself. He does it very gently, and he says something after every stroke.`,{like:['moru',2]}],prune:['"Take a branch off every one."',`It's four thousand branches. It takes everybody who can hold a pair of clippers. There's a woman of ninety-one, up a ladder, singing.
      cuddy: They wanted doing. I'd been putting it off.`,{like:['tomas',1]}]})}},
 {f:'cl-pew',at:['library',4,11,'The choir stalls, in bits'],who:[['ita',5,11,-1.2]],run:async $=>tell($,`ita: They're four hundred years old. They came from Earth. They came all that way with somebody sitting on them.
    She's got a crowbar. She's got her sleeves rolled up.
    ita: You can say your prayers standing. I looked it up.
    There's a face carved on the end of every one. They've all got their eyes shut, and they're all smiling. She keeps back one. She puts it in her pocket.`)},
 {f:'cl-door',if:'br-under',at:['undercroft',12,10,'A great deal of old packing'],run:async $=>tell($,`The first ones came in crates, and these are the crates. They're Earth pine. There's writing on them. THIS WAY UP. There's a child's drawing of a whale.
    moru!: I am remembering these. They are using them for chairs. They are using them for boats. They are putting one on my head, and they are saying that I am a queen.
    She looks at it for a bit. She breaks it over her knee.
    moru!: I am still a queen. It is not in the box.`)},
 {f:'cl-song',at:['refectory',19,8,'Everyone who\'s got a hammer'],who:[['oonagh',20,8,-1.2],['vance',18,7,.6]],run:async $=>tell($,`It's got to be crushed. It's got to be fine, and it's got to be clean, and it's got to be now. There are two hundred people round the long tables, with rolling pins, and boots, and the bottoms of saucepans.
    Dr. Vance has got soot up to the eyebrows. Somebody's started a song. It's got a thump in it.
    vance: This isn't sterile!
    oonagh: No, love. Not yet.`)}],run:async $=>{await tell($,`You're nailing the lid on the last of them when the talking stops.
   There are nine people in the doorway, in white suits, with glass over their faces. They've got a stretcher with straps on it. They're very polite.
   proctor: Dr. Adaeze Vance? We're from the Office. You're to come home. You've been exposed. There'll be a debrief.
   vance: I'm fine. It isn't… Listen. It's the filters. You've got one on your back.
   proctor: Yes, Doctor. They said you'd say that.`);
  const a=await choose($,'He\'s a big, gentle, frightened man. You can hear him breathing. It\'s got a catch in it.',{breathe:['"Take the mask off. Just for a minute. Smell the bread."','',{skill:'persuasion',dc:22,win:`He looks at Dr. Vance. She's got soot on her nose. She nods.
      There's a click. He breathes in. You watch it go all the way down. You watch his shoulders come after it.
      proctor: …I haven't had a proper breath since August.
      Four of the others have got their hands up to their catches.`,lose:`proctor: Please don't make this hard. I've got to do it nicely. It's on the form.`,won:'pr-half',like:['moru',1]}],
    stand:['Stand in front of her.',`You stand in front of her. So does Sister Oonagh. So does Mrs. Osei, with a rolling pin. In a minute or so, there are two hundred people standing in front of her.
     proctor: Oh, dear.`,{like:['juno',1]}]});
  await battle($,[['enforcer',22,9,'Cordon Proctor Chief'],['trooper',23,6,'Cordon Proctor 1'],['trooper',21,11,'Cordon Proctor 2'],['mender',24,8,'Cordon Orderly'],...(f($,'pr-half')?[]:[['trooper',20,6,'Cordon Proctor 3'],['spotter',24,10,'Cordon Clerk']]),['drone',18,10,'Cordon Drone 1']],{scale:f($,'pr-half')?.64:.74,goal:{type:'leader',ward:['mender',13,7,'Dr. Vance','vance'],text:'He\'s the one with the paperwork. Put him down, and the rest will have to go back for a new form. Look after Dr. Vance.'}},`You've been strapped to the stretcher. It's quite comfortable. Somebody's cutting the straps, with a bread knife, and telling you to keep still.`);
  await tell($,`Sister Oonagh takes the glass off the big one herself. She does it quite briskly. She has a look at him.
   oonagh: Gray as a sock. Sit there. Can you hold a hammer?`)}},
// ---------- up to the ship with the first of them ----------
{f:'br-lift',id:'lift',at:['plague',13,12,'A place for a clean filter'],who:[['ros',14,11,-.8]],goal:'The first three hundred filters are ready. Take them up to the Second Wind.',run:async $=>{const late=f($,'br-fork-isle');
  await tell($,`You've got three hundred of them, in potato sacks. They're still warm.`,late?`They've put all their lamps out, to save the air. There's a scarf tied along the rail, so that you can find your way.
   ros: You came. I'd said that you'd come. I'd said it a good many times.
   She's sitting down. You haven't seen her sit down before. There's a child's mask in her lap, with a rabbit on it. She's been passing it along the row, and she's been counting. She hasn't been having a turn.
   tomas: Hold the light. Don't breathe in. There. *There.* Come on, you old thing.`:`ros: Already?
   tomas: Hold the light, would you? Don't breathe in. There. *There.* Come on, you old thing.`,`There's a hum, and then there's a bit less gravel in it. It doesn't look like anything. And then somebody down the row yawns, and it goes all the way along, bed after bed, like a wave.`,
   late?`Captain Tovar tries to get up. She puts out her left hand for the rail. It goes to the rail, and it just lies there.
   ros: That's funny. I can't feel that one.
   She picks it up with the other, and looks at it, and she puts it in her pocket.
   ros: It'll come back. I steer with the right.
   Tomas looks at you, over the top of her head. He doesn't nod.`:`The boy with the boot's asleep on top of it. His dad's got a hand on his head. The hand's pink.
   ros: I can smell the tea. I didn't know that I couldn't.
   She stands there, breathing in and out, as if somebody'd just shown her how it was done.`);$.set(late?'br-hand':'br-pink');
  await choose($,'There\'s one filter over.',{keep:['Leave it with her.',`She writes the date on it. She puts it in the plastic bag, with the book.`,{like:['moru',1]}],
    row:['"Who\'s at the end of the row?"',`It's an old man who's been telling everybody that he's fine. You fix it up over his head. He's asleep before you've got the last screw in.
      ros: That's the pilot. He's landing us tonight.
      juno: …Oh, good.`,{like:['juno',1]}]});if(late)await tell($,`ros: You said tonight, and it was tonight. I'm not cross. I'd just like you to know that it was eleven hours.`)}});
after('br-cause',{f:'br-beds',goal:'Three hundred and twelve people are standing in the cloister, dripping. Try the cloister, the Door and the headland.',need:4,parts:[
 {f:'bd-one',at:['cloister',6,10,'A family of nine, being no trouble'],who:[['tav',5,10,1.2]],run:async $=>{await tell($,`tav: We'll be all right here. Honestly. There's a wall. We'll have half of the wall.
    They've sat down in a row, in order of size. They've all got their hands on their knees.`);await choose($,'The smallest one\'s looking at the lamp in the window over the way.',{ship:['"There are two empty cabins on the *Spare Berth*. It\'s what she\'s for."',`tav: That's your ship.
      Tomas has already gone to put the kettle on. You find a small sock in your bunk, about a month later. You keep it.`,{set:'bd-ship',like:['tomas',2]}],wall:['"There\'s a man in bed twelve who\'s been well since Friday. Come and look at him, very hard."',`They come and look at him. All nine of them. They don't say a word.
      He lasts about a minute and a half.
      "I'll get my coat," he says.`,{like:['neve',1]}]})}},
 {f:'bd-boy',at:['cloister',20,6,'A small boy, with a boot'],who:[['kidb',21,6,-1.4]],run:async $=>{await tell($,`kidb: I'm waiting for my dad. He's got the other one.
    He's been waiting for some time. He's got a puddle.`);await choose($,'There were three hundred and twelve. You counted. They\'ve all come in.',{find:['Take his hand. Go and look.',`It's the ninth ward that you try. There's a man sitting up in bed, with one bare foot, shouting for somebody to let him up. He's pink.
      kidb: You left this.
      You go and look at a cupboard. It's a very good cupboard. It's got shelves.`,{like:['moru',3]}],boot:['"Shall we make the boot dry, while we wait?"',`You stuff it with newspaper. You put it by the stove. You do the laces. You're on the second hole when somebody behind you says, "That's mine, that is," and it's a big, hoarse, astonished sort of a voice.`,{like:['juno',2]}]})}},
 {f:'bd-goat',at:['door',21,13,'A goat, and four people arguing about it'],run:async $=>tell($,`It's come a mile through the sea on Mr. Abernathy. It doesn't see why it should have to stop now.
    "It's a hospital," says somebody. "It's a guest," says somebody else.
    It goes up the steps, and past everybody, and down the middle of the Long Ward. It has a look at all of the beds. It gets into the one by the window.
    Mrs. Osei says it's no trouble. She says it's warmer than her husband.`)},
 {f:'bd-cell',at:['cells',22,10,'Saint Kevin\'s, with a light in it'],who:[['mirela',23,10,-1.4]],run:async $=>tell($,`mirela: We can move up. There's four of us. There's room for six, if two of them are thin.
    She's Vashenti. She's very tall, and she's very pregnant, and she's stuffing moss into a wall with her thumb.
    mirela: I had a palace. I'd forty-one rooms. Do you know what I used to do, in the evenings? I used to go and stand in the cupboard, so as to have something near me.`)}],run:async $=>{await tell($,`It's two in the morning. You go round, with Moru, and a lamp.
   There isn't a floor. There's just people. They're in the cloister, and they're under the tables, and they're up the stairs, one to a step. There's a baby in the font. There are two of the monks in a wheelbarrow.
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
   colm: They all got out. But there's a bell in there. You hear it, at the springs. Ita's been after a ninth for that tower for forty years.`)}},
 {f:'dw-2',at:['causeway',30,10,'A street, with fish in it'],text:'There\'s somebody still living in Old Brendan\'s. It\'s a street sweeper. It\'s very proud of it.',run:async $=>{await tell($,`You can see a row of doors, and a lamppost. There's a shop, with BREAD over it, and a conger eel in the window, looking out.
   It's clean. There's not a bit of weed on it. Something comes round the corner, with a brush.
   It stops. It looks at your boots. It looks at the marks that they've made on its nice wet sand.`);await battle($,[['walker',29,8,'The Street Sweeper'],['stalker',24,7,'Mule Cart 1'],['stalker',33,5,'Mule Cart 2'],['drone',26,4,'Lamplighter 1'],['drone',34,9,'Lamplighter 2'],['burner',22,6,'Weed Burner']],{scale:.9,way:{q:"It’s got a sign on the front. It says STREET CLOSED FOR YOUR SAFETY.",text:"Turn the sign round.",skill:"engineering",dc:16,win:"It says STREET OPEN on the back. It reads it. It takes it very seriously. It folds up its brushes, and it goes and parks.",lose:"It turns it back again. It's not pleased about it."}},`You've been swept. You're in a neat pile, with some shells, at the end of the road.`)}},
 {f:'dw-3',at:['causeway',9,2,'The church, up to its windows'],text:$=>f($,'dw-leave')?'You left the bell in Old Brendan\'s. On a big tide, it rings by itself. They\'ve moved the beds, so that people can hear it.':'There\'s a ninth bell in the tower. It\'s got a limpet on it. They\'ve left it on; it\'s got a very good tone.',run:async $=>{await tell($,`It hangs there, in green light. It isn't big. A crab's moved in, and he's got the clapper.
   There's a brass plate. "GIVEN BY THE CHILDREN OF THIS PLACE, WHO SAVED UP."
   Every time that a wave comes in, it moves, a very little, and it says something, under its breath.`);await choose($,'It\'d come. You\'ve got a rope.',{take:['Take it up to the tower. It\'s been waiting for somebody to pull it.',`It takes nine of you, and a goat. It goes up on a rope, in the evening, dripping.
     ita: Oh, would you look at her. She's got a barnacle.
     She rings it herself. It's got the sea in it.`,{like:['tomas',1]}],leave:['Leave it.',`moru: Yes. It is working. It is only that it is doing nights.
     You take the crab out. He gets straight back in.`,{set:'dw-leave',like:['moru',2]}]});$.pay(110)}}]);
B.side('sign','The Man Who Signed',['fu-ward','br-tune'],[
 {f:'sg-1',at:['wards',10,10,'A man in bed thirty, with a very neat pajama collar'],who:[['clerk9',10,11,3]],text:'Mr. Quillon was a bond officer, on Inari, for forty years. He signed eleven thousand of them. He signed Juno\'s.',run:async $=>{await tell($,`clerk9: You're from Inari. It's the way you stand. I did forty years there. In the Bond Office. I'd a lovely fountain pen.
   clerk9: I used to say, "It's only a formality." I said it to all of them. There was one whose hand was so small that I had to hold it for her.
   juno: …
   She was going to say something. She's got as far as opening her mouth.`);if(crew($,'juno'))await tell($,`juno: What did it look like? The pen.
     clerk9: Green. With a gold band.
     juno: It had a chip in it. By the nib. It scratched.
     It's very quiet, in that corner of the ward.`);$.set('sg-juno')}},
 {f:'sg-2',at:['stair',9,4,'Four men with a warrant for Mr. Quillon'],text:'Dray wants its records back. Mr. Quillon brought eleven thousand carbon copies with him, in his suitcase.',run:async $=>{await tell($,`bailie: Quillon, A. Theft of company property. He's got the carbons. Every bond on Inari. If those got about, then people'd be able to see what they started with.
   juno: He's got the what?
   bailie: We'll just take the suitcase, miss. And him. He won't be long. They tell us he won't be long.`);
   await battle($,[['enforcer',9,6,'Bailiff Archivist'],['trooper',13,3,'Bailiff 1'],['trooper',7,8,'Bailiff 2'],['burner',12,7,'Bailiff with a torch'],['spotter',19,4,'Bailiff’s Clerk'],['mender',20,6,'Bailiff’s Medic']],{scale:.94,goal:{type:"leader",text:"Put the archivist down. Nobody else knows which box it’s in."}},`You wake up on the forty-first step. The suitcase is under your head. There's a very old lady, sitting on the lid of it, knitting.
     "They asked me to move," she says.`)}},
 {f:'sg-3',at:['wards',10,10,'Mr. Quillon, with a suitcase on his knees'],who:[['clerk9',10,11,3]],text:$=>f($,'sg-sit')?'Juno read him her own. Eleven thousand, one hundred and four. Then she did up his top button.':'The carbons went to Inari on the next boat. Oriel\'s reading them out in the street.',run:async $=>{await tell($,`clerk9: I didn't take them to be brave. I just thought somebody ought to have a copy. I've always believed in copies.
   clerk9: I'd say I was sorry. I've got it written down, somewhere. But there are eleven thousand of you. I shouldn't know where to start.`);
   await choose($,'There are eleven thousand sheets of paper. They\'re in alphabetical order. A\'s on the top.',{start:['"Start with Abara."',`Juno's sitting on the end of the bed. She's found it. It's got a very small, very wobbly J on it.
     juno: "Eleven thousand, one hundred and four." That was for my dad's lungs.
     clerk9: I'm sorry, Miss Abara.
     juno: Yeah.
     She does up his top button. It had come undone.
     juno: Next. "Abbott."`,{if:crew($,'juno'),set:'sg-sit',like:['juno',4]}],send:['Send them home. All of them.',`clerk9: They'll be able to check. They'll go through every line. Oh, my goodness, they'll find the rounding.
     He lies back. He looks as though somebody'd taken his shoes off for him.`,{like:['juno',2]}]});$.stand('dray',-1);$.pay(90)}}]);
B.side('twins2','Saint Kevin\'s Twins',['fu-cells','br-scrub'],[
 {f:'tw-1',at:['cells',12,8,'Somebody pacing, very elegantly'],who:[['mirela',11,8,1.2]],text:'Mirela\'s running from a family that owns forty-one rooms and would like an heir. She\'s having it today.',run:async $=>{await tell($,`mirela: I'm perfectly well. I'm only walking up and down. It's a custom.
   She stops. She takes hold of a wall. Some of it comes off.
   mirela: They'll be here this evening. My husband's people. They don't want me. They'd like the contents.
   caldis: Which house, madam?
   mirela: Annath-Sel.
   caldis: …Oh, good. I've been wanting to be rude to them for years.`)}},
 {f:'tw-2',at:['cells',12,8,'Saint Kevin\'s, with the door hung up with a blanket'],who:[['mirela',11,8,1.2],['cuddy',13,10,-.6]],text:'There were two of them. Nobody\'d said that there\'d be two.',run:async $=>{await tell($,`Somebody's moving, inside. Somebody's moving on the hill, as well: boots, and they're in step.
   cuddy: I've done lambs.
   tomas: I've read a very good pamphlet.
   mirela: Would somebody please go and be impolite!`);await battle($,[['rogue',4,8,'House Blade of Annath-Sel'],['trooper',6,6,'Annath Guard 1'],['trooper',3,9,'Annath Guard 2'],['gunner',9,12,'Annath Rifle'],['mender',7,11,'Annath Physician'],['raider',14,13,'Annath Climber']],{scale:.86,goal:{type:'guard',ward:['mender',12,9,'Brother Cuddy','cuddy'],text:'Keep them out of Saint Kevin\'s. Brother Cuddy\'s in the doorway, with a towel.'}},`You wake up to somebody yelling. It isn't you. It's very small, and it's furious.
     cuddy: Get up! There's another one coming!`)}},
 {f:'tw-3',at:['cells',12,8,'Two very loud people'],who:[['mirela',11,8,1.2],['cuddy',13,10,-.6]],text:$=>f($,'tw-name')?'They\'re called Kevin and Perhaps. It was the only thing that everyone could agree on.':'Kevin, and Ada. They\'ve got Moru\'s thumb. They\'ve got one side of it each.',run:async $=>{await tell($,`They're blue, and they're cross, and they've got Mirela's nose. She's lying back on a sack of moss, looking like the queen of everything.
   mirela: They'll want forty-one names each. It's traditional. There's a list.
   mirela: I don't believe I've got it on me.`);await choose($,'Brother Cuddy\'s crying so hard that he\'s had to sit in the puffin.',{ada:['"There was a woman here who told jokes. She was called Ada."',`mirela: Ada. And Kevin, I suppose. For the draft.
     moru: Ada.
     Somewhere on that coat, a very small, silly bell goes off by itself.`,{like:['moru',3]}],ask:['"What do you want to call them?"',`mirela: I'd like to think about it. Can one do that? Can one just say "perhaps"?
     Cuddy writes it down. It's in the book. By the time that anybody's noticed, it's been sung over them, and it's too late.`,{set:'tw-name',like:['caldis',2]}]});$.find();$.pay(80)}}]);
B.side('dahl','If Somebody Calls',['br-land'],[
 {f:'da-1',at:['stair',3,8,'An old man in half of a uniform'],who:[['smith',3,9,2.6]],text:'Sergeant Dahl had the watch here for the Protectorate, until they forgot about him. He says that there\'s a boat calling, on the old channel. Nobody else can hear it.',run:async $=>{await tell($,`smith: You'll think I'm wandering. They all do. They're very nice about it.
   smith: It's on sixty-one. It's the old channel. Nobody's listened to it for years. It comes on at the turn of the tide. "Mayday, Mayday. This is the *Curlew*."
   cass: *Curlew*'s one of ours, sir. She was lost. That's… She's been lost for nineteen years.`);if(crew($,'cass'))await tell($,`smith: You believe me?
     cass: You're on watch, Sergeant. It's in the log.
     The old man stands up straighter. It costs him something. He does it anyway.`),$.like('cass',1)}},
 {f:'da-2',at:['cells',18,2,'A mast, down among the rocks'],text:'The *Curlew*\'s on the rocks, under the headland. She\'d been calling for nineteen years. Somebody\'d been using her for a den.',run:async $=>{await tell($,`She's wedged in a crack, where you'd never see her from the sea. There's a radio on the chart table, with a wire going up to a kite.
   There's washing out, and a cooking pot. And there are nine people with cutlasses, who are very surprised to see you.
   wreck: How did you find us?
   You tell them somebody was listening.`);await battle($,[['enforcer',19,3,'Wrecker Mate'],['raider',21,5,'Wrecker 1'],['raider',17,2,'Wrecker 2'],['gunner',24,4,'Wrecker Gunner'],['burner',18,5,'Wrecker Cook'],['trooper',20,8,'Wrecker 3']],{scale:.8,goal:{type:"stop",text:"The mate’s off with the lamp. Don’t let him get it to the boat."}},`You wake up in a hammock. They've had a vote. They'd like to know if there's a reward.`)}},
 {f:'da-3',at:['stair',3,8,'Sergeant Dahl, at his post'],who:[['smith',3,9,2.6]],text:'It was a recording. It was his own daughter\'s. She\'d been the *Curlew*\'s radio man. He\'d been the only one who ever answered her.',run:async $=>{await tell($,`You give him the tape. He holds it in both hands.
   smith: That's Jenny. That's my Jenny. She was on the *Curlew*. I'd come out here to look for her. And then I forgot what I'd come for. I only knew I'd got to listen.
   smith: I answered her. Every night. I said, "I hear you, *Curlew*. Stand by." D'you think…`);await choose($,'He\'s looking at you with very pale, very clear eyes.',{yes:['"Yes. I think she did."',`smith: Yes. So do I.
     He turns the dial. There's only the sea on it, now. He goes on holding it to his ear.
     smith: It's lovely and quiet.`,{like:['moru',2]}],watch:['"You\'re relieved, Sergeant. We\'ve got the watch."',`He salutes. It's a beautiful one. He holds it until somebody gives it him back.
     He's asleep before you've got the blanket round him. It's the first time, the nurses say, since anybody can remember.`,{like:['cass',3]}]});$.pay(90)}}]);
