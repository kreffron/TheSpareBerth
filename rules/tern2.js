// Tern, second half: what’s under the ice, what’s out on the ice, and what everybody was too polite to say.
import {tell,choose,crew,aboard,known} from './kit.js';
import {must} from './perpetua.js';
import {T} from './tern.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
// Lose, wake up, try again. what: what you wake up to.
// Lose, and you usually get up and have another go. But some fights only happen once: "fall" is what comes of losing one of those
export async function battle($,foes,o,lost){for(;;){$.falls=!!o?.fall;const won=await $.fight(foes,o);$.falls=false;if(won)return true;if(o?.fall){if(o.fall.set)$.set(o.fall.set);if(o.fall.pay)$.pay(-Math.min($.S.money||0,o.fall.pay));await tell($,o.fall.text);$.rest(true);return false}await tell($,lost);$.rest(true)}}
T.chapter({f:'tn-dive0',id:'pip',at:['strand',21,12,'A woman, looking down a hole'],who:[['pip',22,13,-2.4]],goal:'Find Pipaluk, who dives. She\'ll be at the hole, on the Strand.',run:async $=>{
  await tell($,f($,'tn-fork-kettle')&&`She has the lid back on the hole, and she's sitting on it.
   pip: I went down on my own. You're not meant to. I wanted to count.
   She doesn't say how many.`,`pip: Shh.
   Wind, and the ice talking to itself. It goes *tick*. A long way off, it goes *tock*.
   pip: Hear that? No. That's right. There was whistling, once. You'd hear them from up here. Char, and cod, and the big slow ones that nobody's named. They'd come to the lamp.
   pip: Cold, that's all. They'll be off looking for somewhere that isn't. I'd go too.`);
  const a=await choose($,'She\'s tied a line to her belt. She\'s got five more on a hook, and five suits.',{why:['"Why\'s it cold? It\'s an ice world."',`pip: On top.
     pip: Underneath, there's the Kettle. There's a hole in the world, up behind the town, and it's hot, and somebody clever put a pump on it. It warms the houses, and then it goes down there and it warms the sea. That's why there is a sea.`],
    tell:['"Magnus says you won\'t say what you saw."',`pip: I said I'd seen nothing. That's just what I saw. Not a fish. Not a weed growing.
     pip: And there was something with a light on it, going up and down. It isn't ours.`,{like:['cass',1]}],
    ear:['Lie down, and put your ear to the ice.','',{skill:'perception',dc:16,win:`It takes a minute. It isn't a whistle. It goes round, and round, and then it stops, as if it had seen you.
     you: There's a motor.
     pip: You got that through *that?* …Sixty years Magnus has been telling me it's his hip.`,lose:`You can't hear anything. You can't get up, either. Your ear's stuck.
     pip: Hold still. Everybody does it once.
     She breathes on it until it comes off.`,won:'pip-ear',like:['cass',1]}],
    ice:['Look at the side of the hole. Look at the lines in it.','',{skill:'science',dc:15,win:`There's a line for every night, like the rings in a tree. They start off as thin as paper. The one at the bottom's as thick as your hand.
     you: It's getting quicker.
     pip: I know. I've been trying not to do the sum. You've got a pencil, haven't you? I can see you've got a pencil.`,lose:`It's blue. It's very pretty. You say so.
     pip: It is, isn't it? I hate it.`,won:'pip-ice'}],
    go:['Take a suit off the hook.',`She's got ice in her eyebrows.
     pip: Have you done it before?
     you: I've been in space.
     pip: It's like that, but it hates you.`]});
  await tell($,`pip: Three tugs, and I'll bring you up. Two tugs, you're all right. One tug's a fish.
   cass: And no tugs, ma'am?
   pip: Then I'll have the suit back in the spring.`);$.set('tn-diving');await $.move('seabed',1,3);await tell($,`A green light comes down through the ice, moving, with a forest of weed standing up in it.`)}},
{f:'tn-dive',goal:'Under the ice. Find out where the warm water\'s stopped, and what\'s down here with a light on.',parts:[
  {f:'sb-pipe',at:['seabed',12,9,'The mouth of a great pipe'],run:async $=>tell($,`The vent's as high as a house. It ought to be roaring. There's a trickle, and you put your glove in it, and it's hardly warmer than the rest.
    tomas: That's a tenth of what it's for. There's nothing wrong with the pipe. Somebody's not sending anything down it.`)},
  {f:'sb-net',at:['seabed',22,12,'A net, a mile long'],run:async $=>tell($,`A net, fine, goes off into the green on both sides. It's full. They hang there, quite still, all the same silver.
    The net's got a tag on it. RECOVERY OF ASSETS IN LIEU.
    juno!: They took the fish. They sent a machine down to take the fish.
    cass: You can't do that. There's children up there. There's a baby.`)},
  {f:'sb-bell',at:['seabed',4,12,'Something round, in the weed'],run:async $=>{await tell($,`A ship's bell. It says GOOD INTENT, and a date, four years ago.
    ${f($,'tn-mile')?`cass: That's hers, sir. That's off the ship in the ice. Somebody's cut it down, and brought it all the way out here, and let go of it.`:`cass: There isn't a ship called that. I've got every ship that's been here. I've got them in the log.`}`);$.set('tn-bell')}}],run:async $=>{
  await tell($,`The light's coming back. It's low, and it's steady, and it's going up and down between the weeds. There's another one behind it.
   cass: It's a trawler, sir. It's an automatic. It thinks we're fish.`);
  await battle($,[['walker',22,7,'The Trawler'],['drone',14,5,'Net Drone 1'],['drone',26,13,'Net Drone 2'],['stalker',20,15,'Gaff Drone'],['drone',9,14,'Net Drone 3']],{scale:.95,goal:{type:"touch",auto:3,label:"Cut the line",text:"Cut the three net lines, or break it."},way:{q:"It’s stopped. The light’s going over you, one at a time.",text:"“We’re not fish.” Hold up something that isn’t a fish.",skill:"deception",dc:16,win:"You hold up a boot. It considers the boot. There's a click, and a small green light, and it goes round you, politely, and away.",lose:"You hold up a boot. It's got a setting for boots."}},`pip: That was no tugs. I'll not have no tugs. Drink that. It's hot, and there's something in it. Off you go again.`);
  if(f($,'tn-fork-kettle')){$.set('tn-fewfish');await tell($,`It goes over slowly, the way things do down here. Its light swings round, once, across the whole green forest, and goes out.
   You cut the net. You hold it open, and you wait for them to go.
   They don't. They just come down, one at a time, turning over, like spoons. You count them out. It's fourteen.`,`pip: How many tugs was that?
   pip: There were three hundred, on the morning after the storm. I heard them.
   Pipaluk takes the fish off you. She holds it for a bit, and then she puts it in the bucket, because it's still supper for somebody.
   pip: Fourteen. Well. My gran started with nine. She was seventy before there were enough to fry.
   pip: I'm not cross. I'd just have liked you to come when I asked.`,`cass: Sir. There's only one place left that you haven't been.`);return $.move('strand',21,11)}
  await tell($,`It goes over slowly, the way things do down here. Its light swings round, once, across the whole green forest, and goes out.
   You cut the net. They drift out of it, and they hang there. And then one of them twitches, and there's a flash, and they've gone. All of them.`);
  await tell($,`pip: How many tugs was that?
   You hold up a fish.
   pip: …That's one tug.
   She sits down on the ice, and puts her hands over her face, and goes on doing it.
   pip: That's supper in every house by dark. That's the first one this month that isn't pretend.
   pip: It won't last. They'll not stay while it's cold. You'll need to go up to the Kettle. Old Tor ran it, and he died in the autumn, and nobody's liked to say they don't know how.`);await $.move('skerry',22,11)}},
{f:'tn-kettle',goal:'The Kettle warms the town, and the sea under it. Find out why it\'s stopped.',parts:[
  {f:'kt-a',at:['kettle',7,5,'A valve, tied shut with a scarf'],run:async $=>tell($,`A green scarf, tied neatly, and a note. "IT GOES BANG. TOR."
    tomas: He'd got every one of these in his head. There isn't a drawing in the place. There's just knitting.
    The next one's got a blue scarf. It says SLOWLY.`)},
  {f:'kt-b',at:['kettle',14,2,'A lemon tree'],run:async $=>{await tell($,`Behind a glass wall, five lemon trees in tubs, on the coldest world in the Hyades. One lemon.
    There's a card. "TERN'S LEMON. NOT RIPE."
    cass: Everyone comes to look at it, sir. On Sundays. Nobody's ever touched it.`);$.set('kt-lemon')}},
  {f:'kt-c',at:['kettle',4,9,'An empty space, with bolts round it'],run:async $=>tell($,`tomas!: That's where the core goes. It's the heart. Look at these. Somebody undid them. They used the right spanner, and they put the bolts in a tin, so that they wouldn't get lost.
    neve: That's how we do it. That's how Landfall does it.`)}],run:async $=>{
  await tell($,`tomas: Who's touched the green scarf?
   Four men have come to the top of the stair, with cans on their backs.
   cass: It's the bond men, sir. They've come for the boiler.`);
  await battle($,[['burner',19,12,'Bailiff Boilerman 1'],['burner',22,4,'Bailiff Boilerman 2'],['trooper',24,10,'Bailiff 1'],['mender',24,13,'Bailiff’s Fitter'],['enforcer',20,9,'Bailiff Sergeant']],{fall:{set:'kt-brass',text:`cass!: They've had the brass off her, sir. And the big valve. They gave me a receipt.
   It's colder already. Tomas has got his hat over the hole.`},way:[{q:'The needle on the wall is well past the red, and it’s singing. They haven’t noticed.',text:'“By all means take it. Tomas, tell them what that needle means.”',skill:'engineering',dc:19,win:'tomas!: It means that in about four minutes, whoever’s holding it will be on the moon.\nThey put down the cans. You’ve got the door to yourselves, and three valves, and four minutes, and you do it in three and a half.',lose:'tomas!: It means… Well, it means a good many things.\nThey’ve stopped listening.'},{text:'Say nothing. Open the steam whistle.',skill:'sleight',dc:18,win:'It’s the loudest thing on Tern. It takes the hat off the sergeant. When you can hear again, there’s nobody on the stairs, and there’s a set of footprints going down to the Strand, with about ten feet between each of them.\nTomas gets the last valve shut with his boot.',lose:'It’s the wrong lever. It’s for the bath.'}],scale:.95,goal:{type:'touch',points:[[8,3,'Blue scarf'],[8,8,'Yellow scarf'],[7,11,'Red scarf']],rounds:9,text:'The pressure\'s climbing. Shut all three valves before it blows.'}},`It went bang. You're lying in the snow outside, and there's a lemon tree next to you, and somebody's put a blanket on it.
    tomas: I've got it down to a hiss. Once more, please. And mind the yellow one.`);
  await tell($,`It ticks. There's one little pipe left working, and it's got a sock drying on it.
   tomas!: I can keep it at this. I can't do better, not without the core. It's a big thing to lose. It'd want a sledge.
   cass: There's tracks, sir. Out on the Mile. I saw them from upstairs. I put them in the log as “unexplained”.`)}},
{f:'tn-mile',goal:'Follow the sledge tracks out over the White Mile.',parts:[
  {f:'mi-a',at:['mile',8,8,'Sledge tracks, deep ones'],run:async $=>tell($,`Two runners, a hand deep, going east. And there's another set beside them, going the same way. They're small, and they drag a bit on the left.
    cass: That's Eskil. That's old Eskil, he's got a hip. He's eighty-one. What's he doing out here?`)},
  {f:'mi-b',at:['mile',22,4,'A fishing hole, with a chair by it'],run:async $=>{await tell($,`A kitchen chair. A fish on the ice, about as long as your hand, frozen.
    "For the twelve at Solveig's. Gone to try farther out. E."
    cass: He's gone to get another one, sir.`);$.set('mi-fish')}},
  {f:'mi-c',at:['mile',29,11,'A scarf, frozen to a sledge'],run:async $=>tell($,`The wind's getting up. You can't see Skerry anymore.
    ledger: It is thirty-one below. A man of eighty-one, of ordinary build, has about two hours. He has been gone for ${f($,'tn-fork-sea')?'seven':'three'}.
    cass: He'll have sat down somewhere, sir. He knows not to walk about in it.`)}],run:async $=>{
  await tell($,`And then it's all white, and it's all noise, and you're holding on to the belt in front.`);
  const a=await choose($,'You could walk past him at an arm\'s length and never know.',{lamp:['Stop. Put all your lamps in one place, up high. Let *him* find *you*.',`cass: A lamp in the window! Sir, that's… Yes. Yes, sir!
     He ties the lamps to a boat hook. He stands there with it held up over his head, in the wind, with his arms shaking, for half an hour. He doesn't ask to be relieved.`,{like:['cass',2],set:'mi-lamp'}],
    track:['Follow the bad hip.','',{skill:'survival',dc:19,win:`There's a scrape, about as long as a finger, and then another one after it.`,lose:`You find a scrape. It's yours. You've been round in a circle, and it's cost you an hour, and you can't feel your left hand.`,won:'mi-track'}],
    clarinet:['"Cass. Did you bring the clarinet?"',`He looks as if he'd rather that you'd hit him.
     It's the most dreadful noise. It goes out over the ice like a goose that's had bad news. He plays it again, and again. And away off to the left, quite cross, somebody starts to sing it properly.`,{if:crew($,'cass'),set:'mi-song',like:['cass',2]}]});
  await tell($,`He's sitting against a wall of ice with his hood up and a line down a crack. Something's standing over him.
   It was a snowplow, once, as big as a barn, with one headlamp and a pair of painted eyes. It's trying to clear him off the road.
   eskil: Shoo! Shoo! I'm fishing!`);
  await battle($,[['walker',26,7,'The Old Plow'],['stalker',30,5,'Grit Spreader 1'],['stalker',31,11,'Grit Spreader 2'],['drone',28,3,'Marker Drone']],{scale:.95,goal:{type:'guard',ward:['trooper',24,8,'Old Eskil','eskil'],text:'Keep the plow off Old Eskil. He won\'t move. He\'s got a bite.'}},`eskil: It's gone to turn round. It takes it a while. Are you any good at this?`);
  await tell($,`Its lamp dims, and brightens. It says, in an old, polite voice, "THE COUNCIL APOLOGIZES FOR ANY DELAY." And then it sits down.
   eskil: That's Bertha. She used to do the school run.
   eskil: I'd have been back by supper. You needn't have made a fuss.
   you: Can you feel your feet?
   eskil: I've got too many of those as well.`,f($,'tn-fork-sea')&&`cass: Let me see, sir. Please.
   It's the left one. Two of the toes are white, and they make a noise on the ice like dice.
   eskil: Ah. Well. I wasn't using those.
   cass: He went out for a fish, sir. There's been a fish on everybody's table since four o'clock. There wasn't anybody who could tell him.`);if(f($,'tn-fork-sea'))$.set('tn-toes')
  await tell($,`cass: Sir? What's that?
   A wall of ice, blue, as high as a church. And a mast, coming out of the top of it.
   eskil: That's the *Intent*. Everybody knows that. She came down four years back, in the dark.
   He stops.
   eskil: Ah. No. I wasn't to say that. Una asked us, the four of us that saw. I'm a silly old man, and I'm cold, and you can forget that.`);$.set('eskil-ok');await $.floor()}},
{f:'tn-hulk',goal:'There\'s a ship in the ice, and nobody\'s supposed to mention it. Go aboard the Good Intent.',parts:[
  {f:'hu-log',at:['hulk',24,4,'The bridge log'],run:async $=>tell($,`intent: Good Intent, out of Secunda, Protectorate relief. Four hundred tons, grain, seed, medicine. For Tern. The Resident says they're to have it anyway. Nobody's refused.
    intent: We've been told to put on our lights, so that they can see we're friendly.
    cass: They *did* send. They sent it, and nobody… I've been telling people we were sorry. For two years. I thought we'd just forgotten them.`)},
  {f:'hu-hole',at:['hulk',8,7,'A hole in the hull'],run:async $=>{await tell($,`The hole in the hull goes in, not out. A bit of casing's stuck in the bulkhead, and you can read half of it. It's a mining charge.
    juno: That's not an accident. That's a hundred-pounder on a line. You hang them in a shaft, and you wait for something to come down. Somebody strung the sky.`);await tell($,`neve: They told us it was a gunship.
    She says it quietly. She says it to the hole.
    neve: They said the Protectorate had sent a gunship to Tern, and Landfall had stopped it. There was a party.`);$.set('hu-mined')}},
  {f:'hu-crew',at:['hulk',13,11,'The mess'],run:async $=>tell($,`They'd sat down together. There are seven. It's cold, and they look as though they've only stopped to think of a word. Somebody's laid eight places.
    "TERN. WHOEVER COMES."
    cass: I'll do it, sir. I know the words. I've had to do them before.
    He takes off his cap. It isn't there. He takes it off anyway.`)},
  {f:'hu-hold',at:['hulk',3,10,'The hold'],run:async $=>{await tell($,`EARTH PROTECTORATE. WHEAT. OATS. BEANS. WITH GOOD WISHES.
    ledger: Two hundred and four tons. That is six hundred and eleven people, for… I should like to say this one out loud, please. *Two years and seven months.*
    juno: And there's fresh tracks. Look. Somebody's been taking it. A sledge at a time.`);$.set('hu-food')}}],run:async $=>{
  await tell($,`A light shows, at the far end of the corridor. People are coming down the ladder with a sledge and a list, whistling.
   recruit: …You're not on nights.`);
  const a=await choose($,'He\'s about seventeen. He\'s got a green armband, and a sack of oats on his shoulder with GOOD WISHES written on it.',{ask:['"Does your mother know where this comes from?"','',{skill:'persuasion',dc:20,win:`recruit: They said it was ours. They said that Landfall bought it.
      He reads it. You can see he hadn't.
      recruit: I had two bowls this morning. My sister's at Solveig's.
      Two of the others put theirs down too.`,lose:`recruit: It's not for the town. It's for the fight. Aksel says that if they get it, then they'll never… Sarge? Sarge!`,won:'hu-boys',like:['cass',1]}],
    quiet:['Put out the lamp.','',{skill:'stealth',dc:19,win:`It's dark, all of a sudden. You know where the door is, and they don't.`,lose:`There's a crash. It was the mess lamp.`,won:'hu-dark'}],
    fight:['"Put it down."',`"Make me," says somebody at the back, who isn't seventeen.`]});
  await battle($,[['enforcer',5,7,'Landfall Sergeant'],['raider',3,6,'Landfall Hauler 1'],['trooper',6,6,'Landfall Rifle 1'],['spotter',4,7,'Landfall Lookout'],...(f($,'hu-boys')?[]:[['raider',2,7,'Landfall Hauler 2'],['burner',7,7,'Landfall Welder']])],{scale:f($,'hu-boys')||f($,'hu-dark')?.8:.92,way:f($,'hu-dark')?null:[{q:'The sergeant hasn’t got his rifle off his shoulder yet. He’s reading the side of a sack.',text:'“There are two hundred tons of it. Go up the ladder, and leave the hatch open behind you.”',skill:'persuasion',dc:f($,'hu-boys')?16:19,win:'“And if somebody asks who let you in?” he says.\n“Nobody asks here,” you say. “You’ve just got too much.”\nHe looks at GOOD WISHES for a long time. He props the hatch open with his own boot.',lose:'“We’ve had five years of being told to leave things open,” he says.'},{text:'“Who told you it was bought? Which of you saw the receipt?”',skill:'insight',dc:19,win:'They all look at one another. It goes round twice. It ends up on a small man at the back, with a clipboard, who’d like to be somewhere else.\n“Right,” says the sergeant. “You’re explaining that to my mother.”',lose:'“I’ve seen it,” says a small man at the back. He’s got a clipboard. People believe a clipboard.'}],goal:{type:"alarm",who_:"Landfall Rifle 1",text:"One of them’s off up the ladder, to fetch the others. Stop him."}},`The boy's left his knife where you can reach it. He's looking hard at the ceiling.`);
  await tell($,`They've gone up the ladder, faster than they came down. They've left the sledge.
   cass: They mined the food. And then they let everyone go hungry next to it.
   cass!: Sir, I'd like to be angry. I don't think I've got the hang of it.
   juno: You're doing fine.`);
  await tell($,crew($,'cass')?`cass: It's six, sir. I do the log at six.
   The radio on the bridge wall's got some battery left. It's a ship's set, made to be heard from orbit.`:`You promised Cass that you'd tell him what you found, so you find the set on the bridge wall, and you call the post, and you tell him. He asks for the seven names.
   cass!: Thank you, sir. I'll just do the log.`,
  `cass!: Post Eleven, evening log. Wind north, thirty-one below. All quiet at the post.
   cass!: Relief ship *Good Intent*, out of Secunda, found in the ice on the White Mile. Four years down. Seven aboard, all dead.
   He reads out the seven names. He doesn't hurry them.
   cass!: Cause, a mining charge. Cargo, four hundred tons of food, for Tern. Two hundred and four tons still good. Seen to come down by five people in Skerry, who haven't said.
   cass!: That's the log. The watch continues. Good night, anybody.`,
  `juno: Cass. Who listens to that?
   cass!: Nobody, ma'am. It's so that it's been said.
   nils: Cass? It's Nils. We always listen. We have it on for supper.
   nils: What's four hundred tons?
   There's a kitchen behind him that ought to be noisy, and there isn't the sound of one spoon.
   cass!: Oh.`)}},
{f:'tn-out',id:'lamps',at:['mile',17,8,'Lamps, coming out over the ice'],who:[['ragna',18,7,1.5],['birk',19,9,1.5],['pip',16,9,1.5]],goal:'Cass read it all out on the evening log, and every kitchen in Skerry had the radio on. Get back across the ice.',run:async $=>{
  await tell($,`It's a line of lamps, coming out over the ice from Skerry. Some of the people have got coats on.
   There's a woman in slippers. There's a man dragging a table by its legs, because it was the flattest thing in the house.
   ragna: Is it true? Don't you be nice to me. Is it true?
   you: It's true.`);
  await tell($,`Nobody called this, and nobody's in charge of it. Three hundred people have left their suppers and walked out into the dark, at thirty-one below, and they don't know the way.
   cass: It was only the log.
   birk: They've not all come here. Some of them turned off for the quarry. Gudrun's in front. She's got a boat hook.
   birk: It's our own lads up there, with rifles, in the dark.
   pip: And there's forty gone round to Una's. I'd not care for the look of them. They were being nice.`);
  const a=await choose($,'You can be in one place.',{ice:['Take the front of the line. Rope them together, and walk them in.','',{skill:'survival',dc:18,win:`You count them onto the rope, and at the ship you count them off again. It's three hundred and six, both times.`,lose:`You count three hundred and six onto the rope, and three hundred and four off it. You go back. They're sitting behind the pram, the pair of them, trying not to be a trouble to anybody.`,set:'to-ice',like:['cass',1]}],
    quarry:['Run for the quarry road. Get in front of Gudrun.','',{skill:'acrobatics',dc:18,win:`gudrun: Get out of the way, please.
      you: There's a boy on that ridge who's seventeen, and he can't see your face.
      gudrun: I know he's seventeen. He had my soup on Sunday. He sat there and said it was lovely, and he knew.
      She doesn't put the boat hook down. But she stops walking, and so does everybody behind her.`,lose:`gudrun: Get out of the way, please.
      She goes round you. And then there's a shot, a long way over everybody's heads, and nobody moves.
      Up on the ridge, somebody says, "Mam?"
      Gudrun sits down on the ice. After a bit, a lot of them do.`,set:'to-quarry',like:['neve',1]}],
    una:['Go to the Keel. Stand in the door.',`They haven't knocked. They're standing outside in a half circle, with their lamps, and nobody's raised a voice.
      A woman steps up with a pan. She puts it down on the step, and she goes home. A man puts down a pair of boots. It goes on for an hour.
      Everything she ever gave to anybody is on that step. You stand there until the last of them's gone.`,{set:'to-una',like:['juno',1]}]});
  await tell($,!f($,'to-quarry')&&`A boy fired, up on the ridge, and hit Birk in the arm. The boy carried him home, and he's still sitting in the kitchen, and nobody's told him he can go.`,
   !f($,'to-ice')&&`Two of them walked straight past the ship in the dark, and kept going. Eskil found them at midnight. He'd taken Bertha.`)}},
{f:'tn-una',id:'una',at:['thing',10,5,'Una Thorsen, on her own'],who:[['una',10,3,0]],goal:'Una\'s been ringing the bell for a meeting. Go to the Keel.',run:async $=>{
  await tell($,!f($,'to-una')&&`Pans, boots, a cradle, a good coat, all in a heap on the step. They've brought it all back.`,
   `The bell rope's still moving.
   una: I rang for a meeting. That was an hour ago.
   In Skerry, everybody brings their own chair. There aren't any chairs.
   una: I'd got it ready, you know. I've had it ready for four years. And that boy's read it out between the weather and good night.
`+(crew($,'cass')?`cass!: I'm sorry, ma'am.
   una: Whatever for? None of the rest of us said it.`:`She isn't angry with him. She seems to be trying it, to see if she could be.`));
  await choose($,'She\'s darning a small sock. It isn\'t hers. She hasn\'t got anybody that small.',{bell:['Put the ship\'s bell on the table.',`una: I've been waiting four years for somebody to do that.`,{if:f($,'tn-bell')}],
    why:['"Why didn\'t you tell them?"',`The needle stops.
     una: I was going to.`],
    card:['"They\'d laid a place for whoever came."',`una: Did they?
     una: I said I'd looked, and I hadn't. I stood on the ice, and I read her name, and I came home.`,{like:['cass',1]}]});
  await tell($,`una: It was me who stood up in this room, and said, "Let's stop paying." They cheered. And Earth said, "Go on, then." And three months after that, there was a light in the sky, and a bang.
   una: I knew what it was in the morning. It was the kindest thing that anybody'd ever done to us. And we'd killed it.
   una: So I thought, I'll tell them after the winter. And then it was after the next.`);
  await tell($,`una: And then we'd have starved to death next door to it, Captain, because I couldn't stand to be thanked by those people.
   cass!: You could have asked *me*, ma'am.
   una: I know I could. You'd have said yes. That's why nobody could ever ask you.`);
  const a=await choose($,'She\'s got her thimble on. Everybody out there knows what she did. Nobody\'s asked her why.',{self:['"They won\'t come in. So go out to them. I\'ll walk next to you."',`una: Next to me. Not in front.
     you: Next to.
     una: I'd like to finish this sock first.`,{set:'una-self',like:['cass',2]}],
    me:['"They\'ve heard what. I\'ll tell them why."',`una: Good.
     She's looking at the needle.
     una: Good. That's… I'd have liked to be the sort of person that didn't need that.`,{set:'una-told'}],
    plain:['"They\'ve had half of it. It isn\'t true yet, without the why."',`She takes the thimble off, and she looks at the end of her thumb.
     una: No. No, I don't suppose it is. I'd not thought of that. I'd only thought of the *what*.`,{if:known($,'h'),tag:'Known for honesty',lean:'h3',set:'una-told',like:['cass',2]}],
    keep:['"Stay in by the stove tonight. They need the food first."',`una: Don't be kind to me. I can't get my boots on, if people are kind to me.
     But her shoulders have come down. You think she'd have thanked you, if there'd been a word for it.
     cass: Sir. She's had four years of tonight.`,{set:'una-kept',like:['cass',-1]}]});
  await tell($,`una: Your letter's with Aksel. He has it up at the quarry, in his grandmother's sewing box. The Hundred Steps. He has the heart of my Kettle there, too. It's running his heaters.
   una: He's not a bad boy. I taught him to read. That's what frightens me. He'll have it all worked out.`)}});
