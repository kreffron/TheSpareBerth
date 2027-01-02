// Brendan’s Rest, the middle of it: a tune, a ship that nobody wants, and the oldest door in the Hyades.
import {tell,choose,crew,aboard,known} from './kit.js';
import {join,must} from './perpetua.js';
import {battle} from './tern2.js';
import {B} from './rest.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
B.chapter({f:'br-tune',goal:'Brother Malachy left his tune lying about: in the books, on his stone, and with the bees.',parts:[
 {f:'tu-book',at:['library',19,4,'A large hymn book'],run:async $=>{await tell($,`It's all been crossed out. He'd gone through it with a red pencil. "TOO SLOW." "SOPPY." "WHO WROTE THIS? (ME)."
    He's left one page alone, near the back. It's got numbers on it, in eights: twenty-two rows of them.
    ledger: It is a weave. Each bell moves one place, and no bell goes back the way that it came. It is the most courteous piece of mathematics that I have ever seen.`)}},
 {f:'tu-stone',at:['stones',18,9,'A new stone, with a joke on it'],who:[['colm',19,8,-.6]],run:async $=>{await tell($,`"MALACHY. HE SAID HE WOULDN'T, AND HE DID."
    Every one of the stones has got a bell on it. When the wind gets up, the whole hill talks.
    colm: He cut that himself. He'd been at it for years. Look round the back.
    colm: I'd be bringing him up his egg, of an evening, and he'd be ringing them on the teacups. I thought he was only being annoying.`)}},
 {f:'tu-bees',at:['orchard',7,8,'Three hives, all humming the same thing'],who:[['cuddy',8,8,-1.2]],run:async $=>{await tell($,`They're not flying. If you put your ear on the lid, there's a hum.
    cuddy: Listen. No, listen. Up, up, down. Up. He used to come and hum at them. Every day, for fifty years. And they've got it off by heart, and they've taught the young ones.
    You write it down. You get stung once, on the ear, by one who thinks you've got it wrong.`);await choose($,'He isn\'t looking at you. He\'s looking up, at nothing.',{hive:['Put your ear to the hives, one after another.','',{skill:'survival',dc:18,win:`They get quieter as you go along. The last one isn't humming at all, it's only ticking. It's the one that's nearest to the wall with the pipe in it.
     He's watching you do it. He's got his hand over his mouth.`,lose:`It sounds like bees. You get one in your collar.`,won:'tu-pipe',like:['tomas',1]}],
    air:['"What is it that they don\'t like?"',`cuddy: I don't know. It's thin. It's like somebody was after sitting in your chair.
      cuddy: It started when they put the new filters in. From the government. Lovely white boxes, with a bow on them.`,{set:'tu-filter'}],leave:['Leave them something sweet.',`You put it on the step.
      After a while, one of them comes out. She goes in again. There's a good deal of discussion.`,{like:['moru',1]}]})}}],run:async $=>{await tell($,`You've got sixty-three changes, and there are sixty-four.
   ledger: There is one missing. It is the last one. It is the one that brings it home.`)}},
{f:'br-hail',id:'ita',at:['library',12,6,'Mother Ita, with a headset on upside down'],who:[['ita',12,8,3.14],['vance',14,6,-1.6],['moru',10,7,1.2],['fintan',17,8,-1.4]],goal:'Something\'s happened. Everybody\'s gone up to the Scriptorium.',run:async $=>{
  await tell($,`ros: Is the *Second Wind*, out of Pell, three hundred and twelve aboard. We've ninety down with the Gray. We've been to Halfway, and we've been to Kestrel, and we've been to Secunda, and they put a gun on us. We've two days' air. I'm asking.
   ros: I'm only asking. Over.
   A small bell goes. It's on Moru's coat.`);
  await tell($,`vance: No.
   She's neat, and pale, and she has a Secunda badge, and she hasn't taken her coat off.
   vance: I'm sorry. I'm Dr. Nwosu. I came to close you down, actually. I've been here for four days, and I keep on being given a mop.
   vance: The Gray takes one in five. I had a ward at Secunda with sixty beds in it. I let one ship in, because they asked. I have four beds now.
   vance: There are eleven hundred sick people on this island. If you open that door, you'll kill two hundred of them. That isn't unkind. It's only sums.`);
  const a=await choose($,'Everybody\'s looking at Mother Ita. Mother Ita\'s looking hard at the headset.',{hands:['"Put your hand up if you\'re frightened of it. Me first."','',{skill:'persuasion',dc:20,win:`You put yours up. It's a long way to hold it, by yourself.
     Then there's Fintan's. Then it's the cook's, and the woman with the pram's, and it goes round the hall until there's nobody left who can hold on to a cup.
     Mother Ita's got hers up as well. "Good," she says. "Now that's out of the road."`,lose:`You put yours up. Somebody at the back says, "It's all right, love," and a lot of people look at their feet.`,won:'hl-hands',like:['tomas',2]}],
    law:['"Nobody\'s refused air, water or a berth. It\'s the oldest law there is."',`vance: I know. I know it is. I have it over my desk.
     Her voice has cracked, right down the middle, and she looks furious with it.`,{set:'ha-law',like:['moru',2]}],
    sums:['"She\'s right about the sums."',`fintan: She is. She's a b-better doctor than I am.
     moru: …
     moru: Somebody is always being right about the sums.`,{set:'ha-sums'}],
    look:['"Has anybody actually been aboard?"',`They look at one another. It turns out to be a good question.
     vance: You don't go aboard a plague ship.
     ita: Don't you? How do you know what they've got?`,{set:'ha-look',like:['cass',1]}]});
  await tell($,`ita: They've two days. The tide's out tomorrow night; that's the only time you could land anything that size. So we've till then to be clever.
   ita: Captain. You've the ship. You've had whatever's going, I should think. Would you ever go up and look? And bring them bread.
   moru: I am…
   You hadn't seen her do that.
   moru: I am staying with the door.`);await tell($,`Moru's got one hand flat on the wall.`)}},
{f:'br-wind',goal:'Go aboard the Second Wind, and find out what\'s really wrong with her.',parts:[
 {f:'wi-ros',at:['plague',22,2,'The captain, asleep on her feet'],who:[['ros',23,3,-1.4]],run:async $=>{await tell($,`ros: You came in.
    She hasn't got a mask on. She's about thirty-five, and she's gray, and it isn't illness. One hand's on the wheel. It's tied there, with a scarf.
    ros: Nobody's come in. They send us a nice message, and then they back away. Tovar. Rosalind. I'm sorry about the smell.`);
   await choose($,'The book on the chart table\'s the oldest thing you\'ve ever seen aboard a ship. They keep it in a plastic bag.',{sleep:['"Captain. When did you last sit down?"','',{skill:'insight',dc:18,win:`ros: I don't know. What's today?
     She sits. She does it in stages, like somebody folding up a ladder. She's asleep for about a minute, with her eyes open. When she comes back she's got a bit of color.
     ros: Thank you. I'd forgotten that that was one of the things you could do.`,lose:`ros: I'm fine. I'm absolutely fine. Is that your hand, or mine?`,won:'wi-sat',like:['moru',1]}],
    bread:['Give her the bread.',`She breaks it in two. She goes on, carefully, until it's in very small bits. She puts them all in her pocket.
      ros: For the little ones.
      There's a crumb on her sleeve. She eats that.`,{like:['moru',1]}],
     book:['"What\'s the book?"',`ros: Family thing. It's off the *Amity*. My great-great-grandmother. There's about eight greats. She was the captain. She didn't come home.
      ros: It's got the last day in it. I read it, when I can't sleep. I always hope it'll be different.`,{set:'wi-amity'}]})}},
 {f:'wi-sick',at:['plague',5,7,'Ninety people, on ninety blankets'],run:async $=>{await tell($,`Nobody's coughing. That's what you notice. They're gray round the mouth, and cold, and slow, like people who've been underwater.
    juno: I've seen this.
    juno: I've seen this. It's not a sickness. It's bad air. You get it in a shaft, when the scrubber's gone. We called it "going to the seaside".`);await choose($,'There\'s a little boy, holding a man\'s boot. He says it\'s his dad\'s, and that his dad\'s only resting.',{sit:['Sit down by him. "What\'s he resting from?"',`He thinks about it. "Being brave," he says.
      He lets you hold the boot for a bit.`,{like:['moru',1]}],check:['Check the pattern. Who\'s ill, and where do they sleep?','',{skill:'medicine',dc:20,win:`It isn't families. It isn't friends. It's a row. It's everybody who sleeps on the left-hand side, under the same white pipe.`,lose:`You draw a map of it. It looks a bit like a row.`,won:'wi-row',like:['tomas',1]}]})}},
 {f:'wi-filter',at:['plague',13,12,'A lovely white box, with the end of a ribbon on it'],run:async $=>{await tell($,`An air filter, brand new. PROTECTORATE RELIEF, SECUNDA. WITH GOOD WISHES.
    tomas: That's not ours. Oh, no. That isn't charcoal. It's painted sand.
    He's got it open on his knee. He rubs some between his fingers, and they go gray.
    tomas: It doesn't clean anything. It just lets it by, and puts a bit of itself in. Somebody sold them ten thousand of these. Somebody signed for it.`);$.set('wi-sand')}}],run:async $=>{await tell($,`Something thumps, outside. And there's a voice, calm, coming from everywhere at once.
   cordon: This vessel is under quarantine. Boarding is an offense. Sterilization will commence. Thank you for your patience.
   ros: That's Secunda. They've been following us for a week. They said they'd only watch.`);
  const out=await battle($,[['burner',14,7,'Cordon Cleanser 1'],['drone',20,6,'Cordon Drone 1'],['drone',12,3,'Cordon Drone 2'],['burner',24,7,'Cordon Cleanser 2'],['walker',17,8,'Cordon Marshal'],['drone',10,6,'Cordon Drone 3']],{scale:.62,fall:{set:'wi-burn',text:`ros: I've got you. Breathe out.
   There's a hole in the side of her that you could drive a cart through. It goes through two cabins. They'd been moved out of them an hour ago, because of a leak.
   ros: I've complained about that leak for eleven years. I'm going to have it framed.
   There were forty beds in there. They've got people lying in the corridors.`},goal:{type:"touch",auto:3,label:"Put it out",rounds:9,text:"They’ve set light to the hull in three places. Put the fires out."}},`ros: I've got you. Breathe out. We've put the fire out with the tea.`);
  await tell($,`Nobody's in. There's a scorch on the wall, about as high as a child.
   cass: They were going to burn it. With everybody… They said thank you.
   ros: So it isn't catching?
   tomas: Madam, it's a box. I could cure half of your ship with a screwdriver, if somebody would hold the lamp.
   Captain Tovar sits down on the deck. She puts her head on her knees, and she shakes, and she laughs, and it goes on for a good long time.`)}},
{f:'br-gray0',id:'vance',at:['wards',12,6,'Dr. Nwosu, by a bed'],who:[['vance',13,6,-1.5],['fintan',11,5,1],['nurse',18,7,1]],goal:'It\'s the filters. Go and tell them, in the Long Ward.',run:async $=>{
  await tell($,`vance: No. I'm sorry. It's a lovely idea. But you've been aboard, and now you've come back, and look.
   It's Bo. She's six. She came up the stair on Sunday, holding a chicken.
   vance: It's here. It's been two hours. You brought it with you.
   juno: She was gray yesterday.`);
  await choose($,'Dr. Nwosu has got her hand on Bo\'s hand. She\'s doing it without having noticed.',{bees:['"The bees stopped flying nine days ago. When did your new filters go in?"',`fintan: N-nine days. I signed for them. They'd got a…
     He's stopped. There's a white pipe, and it goes all the way down the left-hand side.
     fintan: They'd got a bow on.`,{set:'gr-bees',like:['tomas',1]}],
    box:['Put the box on the bed. Open it.',`She turns the filter over. It runs out all over the clean sheet.
     vance: That's… No. We tested those. *I* tested those. I tested the one.`],
    row:['"Look at who\'s got it. Look where they sleep."',`vance: Left side. Left side. Left… They were on the left side at Secunda. All fifty-six. I moved the others to the right. I thought I'd saved them.`,{if:f($,'wi-row'),set:'gr-row',like:['cass',1]}]});
  await tell($,`vance: I put those in. At Secunda. I thought they'd help.
   She doesn't move for some time.
   fintan: I walked out of a t-tent, once. On Pell. There were thirty men in it.
   fintan: You can have the next bed, if you want. We don't ask. But I c-could really do with somebody who can count.
   She takes off her coat.
   vance: Where do you keep your scrubbers?
   fintan: In the b-basement. Nobody goes. There's a card.`);$.set('vance-stay')}},
{f:'br-under',goal:'The island\'s air comes up from somewhere under the Scriptorium. There\'s a stair behind a bookcase, and a card that says "Please ask Moru".',parts:[
 {f:'un-hull',at:['undercroft',7,4,'A wall that isn\'t stone'],run:async $=>tell($,`Iron, with rivets as big as your head. The lettering on the hatch is in no alphabet that you know.
   ledger: That is Orun. It is old Orun. It says, "Mind your heads, little ones."
   cass: It's a ship. Sir, it's the whole island. They built it on top of her.`)},
 {f:'un-pods',at:['undercroft',11,4,'Sleeping pods, a size too small'],run:async $=>tell($,`They've all been cut down. They're Orun beds, sawn in half, with a rail on the side, so that a smaller person wouldn't fall out.
   One's got a name scratched on it, down low, where a child would. ANYA. And under that, HELLO.
   juno?: This is her. This is the first one. This is the ship that answered.
   cass: We did a play about it. I was the airlock.`)},
 {f:'un-door',at:['undercroft',17,10,'Where a door used to be'],run:async $=>tell($,`An airlock, without a door. It's been taken off, neatly, at the hinge.
   There's a hinge as thick as your body. You've seen the other half of it.
   neve: That's the Door. That's the one that she sits in. She took it off, and she carried it up there, and she…
   The frame's marked, on the outside. They're the marks you'd make with a wrench, if you were knocking.`)}],run:async $=>{
  await tell($,`moru: You are finding it. I am hearing you, through the floor.`);
  await tell($,`moru: Everyone is knowing this story. There is a ship of little people, and they are out of air. And there is a hauler. And I am nineteen, and I am standing by the lock, and there is somebody knocking, and I open it. And that is the Common Air.
   moru: There are two ships.
   Not one of the bells is making a sound.
   moru: The hauler is having air for one. I open the door, once. And they come in, and they are so small, and they are laughing. And my captain is saying, "Now close it."
   moru: And there is still somebody knocking.`);
  await tell($,`moru: I am holding it shut. It is not heavy. It is nine minutes.
   moru: I am asking them not to put it in the story. It is two hundred and one years.
   moru: And now it is knocking again.`);
  const a=await choose($,'She\'s holding on to the empty frame. She\'s got her hand where the edge of the door would be.',{name:['"What was the other ship called?"',`moru: …The *Amity*.
     moru: Nobody is asking me that. In two hundred years. They are saying, "It is not your fault," and they are patting me. They are never asking me her name.`,{set:'un-name',like:['moru',3]}],
    nineteen:['"You were nineteen."',`moru: Yes. And I am two hundred and twenty. And I am still nineteen.`,{like:['moru',1]}],
    open:['"Then this time, don\'t close it."',`moru: It is what I am saying to myself. I take it off its hinge, I put it at the top of the stair, I sit in front of it. I say, "Moru, you are never closing this again." It is a good plan.
     moru: And then the doctor is standing up, and she is right about the sums. And do you know what I am feeling?
     moru: I am feeling relieved.`,{set:'un-open',like:['moru',2]}]});
  await tell($,`You look at the floor first.
   ros: …
   Captain Tovar's behind her, on the stair. She has the book.
   ros: It says they stopped knocking after nine minutes. It says they could see her, through the glass. It says, "There's a young one, and she's crying. Don't frighten her. We'll go and sit down."`);
  await tell($,`Every bell on that coat is ringing.
   moru!: They are stopping for me?
   ros: It's the last line. My gran used to read it to us. She said, "That's who you come from."`);
  await tell($,`She sits down on the stair. Then she sits down as well, on the next one up, and she puts her arm as far round as it'll go.
   Nobody says anything.`);
  await tell($,`moru: Captain.
   She's got up. She's done up all her buttons.
   moru: I have been sitting for sixty years. I am thinking that I would like to stand. Somebody else can mind the stool.`);$.set('moru-in');await join($,'moru');await must($,'moru','Moru goes down the stair in front of you. She has to go sideways.');await $.floor()}},
{f:'br-scrub',at:['undercroft',14,7,'The scrubbers, choking'],goal:'Get the bad filters out of the island\'s lungs.',run:async $=>{
  const late=f($,'br-fork-ship');if(late)$.set('br-hives');await tell($,late&&`Fintan's at the bottom of the stair. He'd come down to make a start.
   fintan: I got t-two bolts out. I'd like that put on my stone.
   His lips are gray. ${crew($,'juno')?'Juno gets him over her shoulder, and he apologizes to her all the way up.':'You get him over your shoulder, and he apologizes to you all the way up.'}
   A boy's come with a message, too. Two of the hives have stopped humming.`,`The filters are gray, all the way through. There's sixty yards of them, and it's moving.
   tomas: It's the sand. It's been getting into the bearings. The poor old thing's been trying to cough for nine days, and it's… Everybody get back.
   It isn't angry. It's a machine that cleans the air, and it's been told that the air's dirty. And *you're* what's breathing it.`);
  await battle($,[['walker',14,3,'The Lung'],['drone',8,10,'Duct Drone 1'],['drone',21,7,'Duct Drone 2'],['burner',16,11,'Furnace Hand 1'],['stalker',19,10,'Scrubber Arm 1'],['stalker',12,10,'Scrubber Arm 2']],{scale:.85,goal:{type:'touch',points:[[5,3,'Fresh-air valve'],[7,10,'Main damper'],[22,10,'Dust gate']],rounds:9,text:'Open the old valves before the whole island goes gray.'}},`moru!: I have got you. I am standing on it. It is a little bit cross.
    She's been holding the damper open with her foot.`);
  await tell($,`It coughs so hard that you hear the windows go, three floors up. And there's a breath. It's long, and it's cold, and it smells of seaweed.
   ${late?`And up there, in the orchard, there are two hives that Cuddy's taken the lids off, and shut again. There's a third. He's kneeling down beside it with his ear on the wood. After a long time, somebody small comes out, and shakes herself, and has a look at the sky.`:`And up there, in the orchard, on the lid of a hive, one bee comes out, and shakes herself, and has a look at the sky.`}
   tomas: There. There. Good girl.`);$.set('br-air')}},
{f:'br-meet',id:'ita',at:['refectory',14,7,'Everyone who can stand up'],who:[['ita',15,7,-1.4],['vance',17,8,-1.6],['fintan',18,6,-1.8],['oonagh',12,8,1.2],['cuddy',20,10,-2],['ros',12,6,.6],['aber',21,3,-.8],['pilar',16,10,2.8]],goal:'Mother Ita\'s asked everyone to come to the long table. The monks, and the sick as well.',run:async $=>{
  await tell($,`ita: It isn't catching. That's the good news. So we can have them. And that's three hundred and twelve, and we've eleven hundred, and there's food for ten days as it is. And Secunda's got a cordon up there that doesn't care what it is. If we land that ship, then they'll land on us.
   ${f($,'br-hives')?`Brother Fintan's got a blanket round him. He's been told to stay in bed. He's a doctor, so he hasn't.
   `:''}ita: I could decide it. I'm the boss. But it isn't my bed that somebody'd be sleeping in. So I'm asking.`);
  await tell($,`aber: I have been dying here for twelve years, and I've never been asked to budge up.
   pilar: Shut up, you old fraud. There's nothing wrong with you.
   aber: I've a murmur!
   pilar: *My* legs don't go. They can have half of my bed. I'm only using the top.`);
  await choose($,'It gets a laugh. It isn\'t a big one. Everybody\'s doing the sum. You can see their lips.',{rep:known($,'p')&&['"You know what I\'m going to say."',`There's a groan. It's quite a friendly one. "We know," says somebody at the back. "*Everybody*."
     "Well, somebody'd better move the benches, then," says somebody else. They've started before you've sat down.`,{set:'mt-known',like:['moru',2]}],
    say:['"If anybody wants that door shut, come up here, and say so to me."','',{skill:'intimidation',dc:20,win:`You let it go on being quiet. You look at them, along one row and back along the next.
     There's a man in the third row who's had his mouth open since you started. He shuts it. He shuffles along the bench, to make room for somebody.
     moru: I am not liking that. It is working, but I am not liking it.`,lose:`A man in the third row gets up. He's about eighty. He isn't frightened of you at all. "I'd like it shut," he says. "I'm sorry. I've got grandchildren."
     He doesn't sit down again. Somebody has to go and hold his hand.`,won:'mt-loud',lean:'s1',like:['juno',1]}],
    land:['"Land them here. All of them. Tonight, on the tide."',`moru!: Yes.
     ita: Hands, then. Who's for…
     A horrible noise comes from the Long Ward. It's beds. They've gone to push them together, without waiting to be asked.
     ita: Is that a yes?
     There's one man still at the table, with his arms folded. His wife's in bed nine.`,{set:'me-land',like:['moru',3]}],
    tents:['"Put them on the strand. Tents, and boats. We take the filters to them, and nobody inside has to move."',`vance: It'd work. It's sensible. It'd halve the risk, if the cordon comes. They'd be outside.
     moru!: Outside.
     moru!: Yes. It is better than nothing. It is a good deal better than nine minutes.
     She's looking at the hinge.`,{set:'me-tents',like:['cass',1]}],
    swap:['"Who here is well enough to go? There are beds at Tern. There are beds at Halfway. Make the room."',`Two hundred people look hard at the ceiling. Then somebody puts his hand up, and he's got a bandage on it.
     He says it was nice, that's all, and he hadn't liked to say.
     Sixty of them, in the end.
     ita: Well, you shower of chancers.`,{if:any($,'tn-trade','tn-earth','tn-league','pp-tell'),set:'me-swap',like:['moru',2]}]});
  await tell($,`ita: Right. Low water's at ten. She'll come down on the far sand, and they've got to walk it. It's a mile. We've got four hours, and then it's sea again.
   ita: I want everything that's got wheels.`);$.set(...(f($,'me-swap')?['me-land']:[]))}});
B.chapter({f:'br-cause',meet:['causeway',27,7,`Somebody shouts, down on the sand.`],goal:'The tide\'s going out. Get the causeway ready before the Second Wind comes down.',parts:[
 {f:'cw-lamps',at:['causeway',8,5,'Lamps, all the way across'],who:[['cuddy',9,4,.6]],run:async $=>tell($,`cuddy: One every ten yards. If you can't see the next one, then stop, and shout. There's a hole out there that had a horse.
   He has two hundred jam jars. By the time it's dark, there's a string of little lights going out over the wet sand until you can't tell which are lights, and which are stars.`)},
 {f:'cw-carts',at:['stair',12,15,'Everything with wheels'],who:[['pilar',14,15,-1.4],['aber',15,15,-1.4]],run:async $=>{await tell($,`They've brought trolleys, and wheelbarrows, and a pram, and a thing that Brother Fintan insists is a bus.
    pilar: I'm in charge of transport. Nobody else has wheels.
    She has a wheelchair, and she's bolted a rocket to it.
    pilar: It's mostly a flare.`);await choose($,'Mr. Abernathy\'s sitting in the pram.',{ab:['"Mr. Abernathy. Can you walk?"',`aber: Certainly not. I've been told to avoid excitement.
      You look at him. He gets out of the pram.
      aber: It's a medical miracle. I shall want it written up.`,{set:'ab-walk',like:['moru',1]}],st:['Take his stick out of the pram, while he\'s talking, and walk off with it.','',{skill:'sleight',dc:15,win:`He's out of the pram and halfway across the yard after you before he remembers.
      aber: …Ah.
      pilar: *Seen*.`,lose:`He's got hold of the other end.
      aber: I was a magistrate for thirty years. Put it back.`,won:'ab-walk',like:['moru',1]}],pi:['"Show me how fast it goes."',`It goes fast. It goes in a straight line, until it doesn't. She comes back with seaweed on her head, and she's howling.
      pilar: Again! Again!
      Fintan's got his hand over his eyes.`,{set:'pi-fast',like:['juno',1]}]})}},
 {f:'cw-sand',at:['causeway',30,7,'The far sand'],run:async $=>tell($,`You walk out until there's nothing in any direction. It's flat, and it shines, and there's a sky under your feet.
   And there's a light, up in the real one. It's coming down a good deal too fast.
   cass: She's got no left engine, sir. She's doing it on one.
   juno: Everyone get off the X.`)}],run:async $=>{
  await tell($,`It isn't a landing. It's a sort of argument. There's a wall of water, and there's a noise like the end of a piano, and there's steam. And then the door falls off.
   A small person is standing in the hole, holding a boot.
   "Is this it?" he says.
   moru!: Yes. This is it. Are you hungry?`);
  await tell($,f($,'br-hand')&&`Captain Tovar's the last one off the flight deck. She landed it with one hand. The other's still in her pocket.`,f($,'br-pink')?`They come out. They come out walking. You'd got four hundred stretchers ready, and they're using them to carry the old people's bags. And then they see the lights.`:`They come out. They come out in twos and threes, holding on to each other. And they see the lights.
`,`And away behind them, up in the black, there's something that isn't a star. There are four of them.
   cordon: This landing is not authorized. Sterilization will commence in the affected area. Please remain where you are. Thank you.
   moru!: No.`);
  await battle($,[['burner',34,8,'Cordon Cleanser 1'],['drone',30,5,'Cordon Drone 1'],['burner',29,10,'Cordon Cleanser 2'],['walker',35,6,'Cordon Marshal']],{scale:f($,'br-pink')?.36:.42,goal:{type:'hold',rounds:6,ward:['trooper',24,7,'Captain Tovar','ros'],text:'Three hundred and twelve people are walking to the island. Give them six rounds to get there, and keep Captain Tovar on her feet.',waves:[{at:2,foes:[['drone',19,8,'Cordon Drone 2'],['drone',16,5,'Cordon Drone 3']]},{at:4,foes:[['burner',36,7,'Cordon Cleanser 3'],['stalker',28,5,'Bell Buoy']]}]}},`The water's round your ankles. You're being dragged by the collar. It's a pram.
    aber: I'm not supposed to have excitement!`);
  await tell($,`The last of them comes up out of the sea with the water round his waist. He's carrying two other people's children, and one of their goats.
   The causeway's gone. There's just a line of jam jars, going out, one after the other. They go *plip*.
   ita: How many?
   ledger!: Three hundred and twelve.
   ita: How many should there be of us?
   ledger!: Three hundred and twelve. I should like to say it again. I have so seldom been able to.`);await $.floor()}});
