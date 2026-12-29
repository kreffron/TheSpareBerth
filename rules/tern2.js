// Tern, second half: what’s under the ice, what’s out on the ice, and what everybody was too polite to say.
import {tell,choose,crew,aboard,known} from './kit.js';
import {must} from './perpetua.js';
import {T} from './tern.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
// Lose, wake up, try again. what: what you wake up to.
export async function battle($,foes,o,lost){for(;;){if(await $.fight(foes,o))return;await tell($,lost);$.rest(true)}}
T.chapter({f:'tn-dive0',id:'pip',at:['strand',21,12,'A woman, looking down a hole'],who:[['pip',22,13,-2.4]],goal:'Find Pipaluk, who dives. She\'ll be at the hole, on the Strand.',run:async $=>{
  await tell($,f($,'tn-fork-kettle')&&`She's got the lid back on the hole, and she's sitting on it.
   pip: I went down on my own. You're not meant to. I wanted to count.
   She doesn't say how many.`,`She doesn't look round.
   pip: Shh.
   You shh. There's wind, and there's the ice talking to itself. It goes *tick*. A long way off, it goes *tock*.
   pip: Hear that? No. That's right. There used to be whistling. You could hear them from up here. Char, and cod, and the big slow ones that nobody's named. They'd come to the lamp.
   pip: They're cold. That's all. They've gone off to find somewhere that isn't. I'd go too.`);
  const a=await choose($,'She\'s tied a line to her belt. She\'s got five more on a hook, and five suits.',{why:['"Why\'s it cold? It\'s an ice world."',`pip: On top.
     pip: Underneath, there's the Kettle. There's a hole in the world, up behind the town, and it's hot, and somebody clever put a pump on it. It warms the houses, and then it goes down there and it warms the sea. That's why there is a sea.`],
    tell:['"Magnus says you won\'t say what you saw."',`pip: I said I'd seen nothing. That's just what I saw. There wasn't one fish. There wasn't one weed that was growing.
     pip: And there was something with a light on it, going up and down. It isn't ours.`,{like:['cass',1]}],
    go:['Take a suit off the hook.',`She looks at you for the first time. She's got ice in her eyebrows.
     pip: Have you done it before?
     You say you've been in space.
     pip: It's like that, but it hates you.`]});
  await tell($,`pip: Three tugs, and I'll bring you up. Two tugs, you're all right. One tug's a fish.
   cass: And no tugs, ma'am?
   pip: Then I'll have the suit back in the spring.`);$.set('tn-diving');await $.move('seabed',1,3);await tell($,`It's green. You weren't expecting that. There's a green light coming down through the ice, and it moves, and there's a forest of weed standing up in it.
    It's very quiet, and you can hear yourself.`)}},
{f:'tn-dive',goal:'Under the ice. Find out where the warm water\'s stopped, and what\'s down here with a light on.',parts:[
  {f:'sb-pipe',at:['seabed',12,9,'The mouth of a great pipe'],run:async $=>tell($,`It's as high as a house. It ought to be roaring. There's a trickle, and you put your glove in it, and it's hardly warmer than the rest.
    tomas: That's a tenth. That's a tenth of what it's for. There's nothing wrong with the pipe. Somebody's not sending anything down it.`)},
  {f:'sb-net',at:['seabed',22,12,'A net, a mile long'],run:async $=>tell($,`It's very fine. It goes off into the green on both sides. It's full. They're all quite still, and they're all the same silver.
    There's a tag on it. RECOVERY OF ASSETS IN LIEU.
    juno: They took the fish. They sent a machine down to take the fish.
    cass: You can't do that. You can't… There's children up there. There's a baby.`)},
  {f:'sb-bell',at:['seabed',4,12,'Something round, in the weed'],run:async $=>{await tell($,`It's a bell, off a ship. It says GOOD INTENT, and there's a date on it. It's four years ago.
    ${f($,'tn-mile')?`cass: That's hers, sir. That's off the ship in the ice. Somebody's cut it down, and brought it all the way out here, and let go of it.`:`cass: There isn't a ship called that. I've got every ship that's been here. I've got them in the log.`}`);$.set('tn-bell')}}],run:async $=>{
  await tell($,`The light's coming back. It's low, and it's steady, and it's going up and down between the weeds. There's another one behind it.
   cass: It's a trawler, sir. It's an automatic. It thinks we're fish.`);
  await battle($,[['walker',22,7,'The Trawler'],['drone',14,5,'Net Drone 1'],['drone',26,13,'Net Drone 2'],['stalker',20,15,'Gaff Drone'],['drone',9,14,'Net Drone 3']],{scale:.95,goal:{type:"touch",auto:3,label:"Cut the line",text:"Cut the three net lines, or break it."},way:{q:"It’s stopped. The light’s going over you, one at a time.",text:"“We’re not fish.” Hold up something that isn’t a fish.",skill:"deception",dc:16,win:"You hold up a boot. It considers the boot. There's a click, and a small green light, and it goes round you, very politely, and away.",lose:"You hold up a boot. It's got a setting for boots."}},`pip: That was no tugs. I don't like no tugs. Drink that. It's hot, and it's got something in it. Off you go again.`);
  if(f($,'tn-fork-kettle')){$.set('tn-fewfish');await tell($,`It goes over slowly, the way that things do down here. Its light swings round, once, across the whole green forest, and goes out.
   You cut the net. It takes a long time. You hold it open, and you wait for them to go.
   They don't. They just come down, one at a time, turning over, like spoons. And then there's one that twitches. There's another. You count them out. It's fourteen.`,`pip: How many tugs was that?
   You hold up a fish. It isn't moving.
   pip: There were three hundred, on the morning after the storm. I heard them.
   She takes it off you. She holds it for a bit, and then she puts it in the bucket, because it's still supper for somebody.
   pip: Fourteen. Well. My gran started with nine. She was seventy before there were enough to fry.
   pip: I'm not cross. You were getting the heat on. I'd just have liked you to come when I asked.`,`cass: Sir. There's only one place left that you haven't been. I've put it off as well.`);return $.move('strand',21,11)}
  await tell($,`It goes over slowly, the way that things do down here. Its light swings round, once, across the whole green forest, and goes out.
   You cut the net. It takes a long time. They drift out of it, and they hang there. And then one of them twitches, and there's a flash, and they've gone. All of them. It's like a door closing on a lit room.`);
  await tell($,`pip: How many tugs was that?
   You hold up a fish.
   pip: …That's one tug.
   She's laughing. She sits down on the ice, and puts her hands over her face, and goes on doing it.
   pip: That's supper in every house by dark. That's the first one this month that isn't pretend.
   pip: It won't last. They'll not stay while it's cold. You've got to go up to the Kettle. Old Tor ran it, and he died in the autumn, and nobody's liked to say they don't know how.`);await $.move('skerry',22,11)}},
{f:'tn-kettle',goal:'The Kettle warms the town, and the sea under it. Find out why it\'s stopped.',parts:[
  {f:'kt-a',at:['kettle',7,5,'A valve, tied shut with a scarf'],run:async $=>tell($,`It's a green scarf, tied very neatly. There's a note. "PLEASE LEAVE. IT GOES BANG. TOR."
    tomas: He'd got every one of these in his head. There isn't a drawing in the place. There's just knitting.
    There's a blue scarf on the next one. It says SLOWLY.`)},
  {f:'kt-b',at:['kettle',14,2,'A lemon tree'],run:async $=>{await tell($,`It's warm in here. There's a glass wall, and there are five lemon trees in tubs, on the coldest world in the Hyades. There's one lemon.
    There's a card. "TERN'S LEMON. NOT RIPE."
    cass: Everyone comes to look at it, sir. On Sundays. Nobody's ever touched it.`);$.set('kt-lemon')}},
  {f:'kt-c',at:['kettle',4,9,'An empty space, with bolts round it'],run:async $=>tell($,`There's a square hole in the middle of the machine, about as big as a coffin, and very clean.
    tomas: That's where the core goes. The impeller core. It's the heart. It didn't break. Look at these. Somebody undid them. They used the right spanner, and they put the bolts in a tin, so that they wouldn't get lost.
    There's a tin. It's got a lid on.
    neve: That's how we do it. That's… That's how Landfall does it. You always leave the bolts.`)}],run:async $=>{
  await tell($,`Something goes *bang*.
   tomas: Who's touched the green scarf?
   Nobody's touched the green scarf. There are four men at the top of the stair with cans on their backs. They've got a clipboard.
   cass: It's the bond men, sir. They've come for the boiler.`);
  await battle($,[['burner',19,12,'Bailiff Boilerman 1'],['burner',22,4,'Bailiff Boilerman 2'],['trooper',24,10,'Bailiff 1'],['mender',24,13,'Bailiff’s Fitter'],['enforcer',20,9,'Bailiff Sergeant']],{scale:.95,goal:{type:'touch',points:[[8,3,'Blue scarf'],[8,8,'Yellow scarf'],[7,11,'Red scarf']],rounds:9,text:'The pressure\'s climbing. Shut all three valves before it blows.'}},`It went bang. It went bang quite a lot. You're lying in the snow outside, and there's a lemon tree next to you, and somebody's put a blanket on it.
    tomas: I've got it down to a hiss. Once more, please. And mind the yellow one.`);
  await tell($,`It settles. It ticks. There's one little pipe left working, and it's got a sock drying on it.
   tomas: I can keep it at this. I can't do better, not without the core. It's a very big thing to lose. It'd want a sledge.
   cass: There's tracks, sir. Out on the Mile. I saw them from upstairs. I put them in the log as “unexplained”.`)}},
{f:'tn-mile',goal:'Follow the sledge tracks out over the White Mile.',parts:[
  {f:'mi-a',at:['mile',8,8,'Sledge tracks, deep ones'],run:async $=>tell($,`Two runners, a hand deep, going east. Something heavy. And there's another set beside them, going the same way. They're boots. They're small, and they drag a bit on the left.
    cass: That's Eskil. That's old Eskil, he's got a hip. He's eighty-one. What's he doing out here?`)},
  {f:'mi-b',at:['mile',22,4,'A fishing hole, with a chair by it'],run:async $=>{await tell($,`It's a kitchen chair. There's a line down the hole, and there's a flask, and a rug that's been folded up. There's a fish on the ice. It's about as long as your hand. It's frozen.
    There's a note under the flask, in pencil. "For the twelve at Solveig's. Gone to try farther out. E."
    cass: He's gone to get another one, sir. It's one between twelve. He'd not have thought that that was enough.`);$.set('mi-fish')}},
  {f:'mi-c',at:['mile',29,11,'A scarf, frozen to a sledge'],run:async $=>tell($,`It's red, and as stiff as a board. The wind's getting up. You can't see Skerry anymore. You can't see the sky, either. There isn't an edge between them.
    ledger: It is thirty-one below. A man of eighty-one, of ordinary build, has about two hours. He has been gone for ${f($,'tn-fork-sea')?'seven':'three'}. May I stop there?
    cass: You may.`)}],run:async $=>{
  await tell($,`And then it's all white, and it's all noise, and you're holding on to somebody's belt.`);
  const a=await choose($,'You could walk past him at an arm\'s length and never know.',{lamp:['Stop. Put all your lamps in one place, up high. Let *him* find *you*.',`cass: A lamp in the window! Sir, that's… Yes. Yes, sir!
     He ties them to a boathook. He stands there with it held up over his head, in the wind, with his arms shaking, for forty minutes. He doesn't ask to be relieved.`,{like:['cass',2],set:'mi-lamp'}],
    track:['Follow the bad hip.','',{skill:'survival',dc:19,win:`There's a scrape, about as long as a finger, and then another one after it. You go from one to the next on your hands and knees, like reading a very long, very faint letter.`,lose:`You find a scrape. It's yours. You've been round in a circle, and it's cost you an hour, and you can't feel your left hand.`,won:'mi-track'}],
    clarinet:['"Cass. Did you bring the clarinet?"',`He did. He looks as if he'd rather that you'd hit him.
     It's the most dreadful noise. It goes out over the ice like a goose that's had bad news. He plays it again, and again. And away off to the left, quite cross, somebody starts to sing it properly.`,{if:crew($,'cass'),set:'mi-song',like:['cass',2]}]});
  await tell($,`He's sitting against a wall of ice with his hood up. He's got a line down a crack. There's something standing over him.
   It's as big as a barn. It was a snowplow, once. It's got one headlamp, and somebody's painted eyes on it, a very long time ago. It's trying to clear him off the road.
   eskil: Shoo! Shoo! I'm fishing!`);
  await battle($,[['walker',26,7,'The Old Plow'],['stalker',30,5,'Grit Spreader 1'],['stalker',31,11,'Grit Spreader 2'],['drone',28,3,'Marker Drone']],{scale:.95,goal:{type:'guard',ward:['trooper',24,8,'Old Eskil','eskil'],text:'Keep the plow off Old Eskil. He won\'t move. He\'s got a bite.'}},`You wake up under a tarpaulin with an old man. He's put half of his rug on you.
    eskil: It's gone to turn round. It takes it a while. Are you any good at this?`);
  await tell($,`It stops. Its lamp dims, and brightens. It says, in a very old, polite voice, "THE COUNCIL APOLOGIZES FOR ANY DELAY." And then it sits down.
   eskil: That's Bertha. She used to do the school run.
   eskil: I'd have been back by supper. You needn't have made a fuss.
   You ask him if he can feel his feet.
   eskil: I've got too many of those as well.`,f($,'tn-fork-sea')&&`cass: Let me see, sir. Please.
   It's the left one. He's got the boot off, and he goes on holding it. Two of the toes are white, and they make a noise on the ice like dice.
   eskil: Ah. Well. I wasn't using those.
   cass: He went out for a fish, sir. There's been fish since four o'clock. There's one on everybody's table. There wasn't anybody who could tell him.`);if(f($,'tn-fork-sea'))$.set('tn-toes')
  await tell($,`cass: Sir? What's that?
   The wind's dropped. There's a wall of ice, and it's blue, and it's as high as a church. And there's a mast coming out of the top of it.
   eskil: That's the *Intent*. Everybody knows that. She came down four years back, in the dark.
   He stops.
   eskil: Ah. No. I wasn't to say that. Una asked us, the four of us that saw. I'm a silly old man, and I'm cold, and you can forget that.`);$.set('eskil-ok');await $.level(Math.min(15,$.S.level+1))}},
{f:'tn-hulk',goal:'There\'s a ship in the ice, and nobody\'s supposed to mention it. Go aboard the Good Intent.',parts:[
  {f:'hu-log',at:['hulk',24,4,'The bridge log'],run:async $=>tell($,`intent: Good Intent, out of Secunda, Protectorate relief. Four hundred tons, grain, seed, medicine. For Tern. We know they've left us. The Resident says they're to have it anyway. Nobody's refused.
    intent: We've been told to put on our lights, so that they can see that we're friendly.
    That's the last one. There's a mug by it.
    cass: They *did* send. They did. They sent it, and nobody… I've been telling people we were sorry. For two years. I thought we'd just forgotten them.`)},
  {f:'hu-hole',at:['hulk',8,7,'A hole in the hull'],run:async $=>{await tell($,`It's gone in, not out. The edges are bright. There's a bit of casing stuck in the bulkhead, and you can read half of it. It's a mining charge.
    juno: That's not an accident. That's a hundred-pounder on a line. You hang them in a shaft, and you wait for something to come down. Somebody strung the sky.`);await tell($,`neve: They told us it was a gunship.
    She says it very quietly. She says it to the hole.
    neve: They said the Protectorate had sent a gunship to Tern, and Landfall had stopped it. There was a party.`);$.set('hu-mined')}},
  {f:'hu-crew',at:['hulk',13,11,'The mess'],run:async $=>tell($,`They'd sat down together. There are seven. It's very cold, and they look as though they've only stopped to think of a word. Somebody's laid eight places.
    The eighth's got a card. "TERN. WHOEVER COMES."
    cass: I'll do it, sir. I know the words. I've had to do them before.
    He takes off his cap. It isn't there. He takes it off anyway.`)},
  {f:'hu-hold',at:['hulk',3,10,'The hold'],run:async $=>{await tell($,`It's full. It goes back, and back, in the lamplight. EARTH PROTECTORATE. WHEAT. OATS. BEANS. WITH GOOD WISHES.
    About half of it's gone black. And the other half's as good as the day somebody packed it.
    ledger: Two hundred and four tons. That is six hundred and eleven people, for… I should like to say this one out loud, please. *Two years and seven months.*
    juno: And there's fresh tracks. Look. Somebody's been taking it. A sledge at a time.`);$.set('hu-food')}}],run:async $=>{
  await tell($,`There's a light, at the far end of the corridor. No: there are several. There are people coming down the ladder with a sledge and a list, and they're whistling.
   They stop.
   recruit: …You're not on nights.`);
  const a=await choose($,'He\'s about seventeen. He\'s got a green armband, and he\'s got a sack of oats on his shoulder with GOOD WISHES written on it.',{ask:['"Does your mother know where this comes from?"','',{skill:'persuasion',dc:20,win:`recruit: They said it was ours. They said that Landfall bought it.
      He looks at the sack. He reads it. You can see that he hadn't.
      recruit: I had two bowls this morning. My sister's at Solveig's.
      He puts it down. Two of the others put theirs down too.`,lose:`recruit: It's not for the town. It's for the fight. Aksel says that if they get it, then they'll never… Sarge? Sarge!`,won:'hu-boys',like:['cass',1]}],
    quiet:['Put out the lamp.','',{skill:'stealth',dc:19,win:`It's very dark, all of a sudden. You know where the door is, and they don't.`,lose:`You put out the lamp. There's a crash. It was the mess lamp.`,won:'hu-dark'}],
    fight:['"Put it down."',`"Make me," says somebody at the back, who isn't seventeen.`]});
  await battle($,[['enforcer',5,7,'Landfall Sergeant'],['raider',3,6,'Landfall Hauler 1'],['trooper',6,6,'Landfall Rifle 1'],['spotter',4,7,'Landfall Lookout'],...(f($,'hu-boys')?[]:[['raider',2,7,'Landfall Hauler 2'],['burner',7,7,'Landfall Welder']])],{scale:f($,'hu-boys')||f($,'hu-dark')?.8:.92,goal:{type:"alarm",who_:"Landfall Rifle 1",text:"One of them’s off up the ladder, to fetch the others. Stop him."}},`You wake up in the hold, tied to four hundred tons of oats. The boy's left his knife where you can reach it. He's looking hard at the ceiling.`);
  await tell($,`They've gone up the ladder, faster than they came down. They've left the sledge.
   cass: They mined the food. And then they let everyone go hungry next to it. And they told them nobody'd come.
   cass: Sir, I'd like to be angry. I don't think I've got the hang of it.
   juno: You're doing fine.`);
  await tell($,crew($,'cass')?`Cass looks at his watch.
   cass: It's six, sir. I do the log at six.
   There's a radio on the bridge wall, and it's got some battery left. It's a ship's set, made to be heard from orbit. He wipes the frost off it with his sleeve.`:`It's six o'clock. You promised Cass that you'd tell him what you found, so you find the set on the bridge wall, and you call the post, and you tell him. He asks for the seven names. You read them out while he writes.
   cass!: Thank you, sir. I'll just do the log.`,
  `cass!: Post Eleven, evening log. Wind north, thirty-one below. All quiet at the post.
   cass!: Relief ship *Good Intent*, out of Secunda, found in the ice on the White Mile. Four years down. Seven aboard, all dead.
   He reads out the seven names. He doesn't hurry them.
   cass!: Cause, a mining charge. Cargo, four hundred tons of food, for Tern. Two hundred and four tons still good. Seen to come down by five people in Skerry, who haven't said.
   cass!: That's the log. The watch continues. Good night, anybody.`,
  `juno: Cass. Who listens to that?
   cass!: Nobody, ma'am. It's so that it's been said.
   The radio clicks.
   nils: Cass? It's Nils. We always listen. We have it on for supper.
   Nobody says anything.
   nils: What's four hundred tons?
   There's a kitchen behind him. It ought to be noisy. You can't hear one spoon.
   cass!: Oh.
   cass!: Oh, sir. What have I done?`)}},
{f:'tn-out',id:'lamps',at:['mile',17,8,'Lamps, coming out over the ice'],who:[['ragna',18,7,1.5],['birk',19,9,1.5],['pip',16,9,1.5]],goal:'Cass read it all out on the evening log, and every kitchen in Skerry had the radio on. Get back across the ice.',run:async $=>{
  await tell($,`It's a line of lamps, coming out over the ice from Skerry. Some of the people have got coats on.
   There's a woman in slippers. There's a pram. There's a man dragging a table by its legs, because it was the flattest thing in the house.
   ragna: Is it true? Don't you be nice to me. Is it true?
   You tell her that it's true.
   She nods a good many times. Then she walks past you.`);
  await tell($,`Nobody called this, and nobody's in charge of it. Three hundred people have left their suppers and walked out into the dark, at thirty-one below, and they don't know the way.
   cass: It was only the log.
   birk: They've not all come here. Some of them turned off for the quarry. Gudrun's in front. She's got a boat hook.
   birk: It's our own lads up there. They've got rifles, and it's dark. They'll not know who it is.
   pip: And there's forty gone round to Una's. I didn't like the look of them. They were being nice.`);
  const a=await choose($,'You can be in one place.',{ice:['Take the front of the line. Rope them together, and walk them in.','',{skill:'survival',dc:18,win:`You tie the pram to the table, and the table to Ragna. You count them onto the rope, and at the ship you count them off again. It's three hundred and six, both times.`,lose:`You count three hundred and six onto the rope, and three hundred and four off it. You go back. It takes you until nine o'clock. They're sitting behind the pram, the pair of them, trying not to be a trouble to anybody.`,set:'to-ice',like:['cass',1]}],
    quarry:['Run for the quarry road. Get in front of Gudrun.','',{skill:'persuasion',dc:20,win:`gudrun: Get out of the way, please.
      You say there's a boy on that ridge who's seventeen, and he can't see her face.
      gudrun: I know he's seventeen. He had my soup on Sunday. He sat there and said that it was lovely, and he knew.
      She doesn't put the boat hook down. But she stops walking, and so does everybody behind her.`,lose:`gudrun: Get out of the way, please.
      She goes round you. They all go round you. And then there's a shot, a long way over everybody's heads, and nobody moves.
      Up on the ridge, somebody says, "Mam?"
      Gudrun sits down on the ice. After a bit, a lot of them do.`,set:'to-quarry',like:['neve',1]}],
    una:['Go to the Keel. Stand in the door.',`They haven't knocked. They're standing outside in a half circle, with their lamps, and nobody's raised a voice.
      A woman steps up with a pan. Una lent it to her once. She puts it down on the step, and she goes home. A man puts down a pair of boots. It goes on for an hour.
      Everything she ever gave to anybody is on that step. You stand there until the last of them's gone.`,{set:'to-una',like:['juno',1]}]});
  await tell($,!f($,'to-quarry')&&`You can't be everywhere. Somebody fired, up on the ridge. It hit Birk in the arm. The boy who did it carried him home, and he's still sitting in the kitchen, and nobody's told him that he can go.`,
   !f($,'to-ice')&&`Two of them walked straight past the ship in the dark, and kept going. Eskil found them at midnight. He'd taken Bertha.`)}},
{f:'tn-una',id:'una',at:['thing',10,5,'Una Thorsen, on her own'],who:[['una',10,3,0]],goal:'Una\'s been ringing the bell for a meeting. Go to the Keel.',run:async $=>{
  await tell($,!f($,'to-una')&&`There's a heap of things on the step: pans, boots, a cradle, a good coat. It's everything that Una's ever lent to anybody. They've brought it all back.`,
   `The stove's lit, and she's swept. The bell rope's still moving.
   una: I rang for a meeting. That was an hour ago.
   In Skerry, everybody brings their own chair. There aren't any chairs.
   una: I'd got it ready, you know. I've had it ready for four years. And that boy's read it out between the weather and good night.
`+(crew($,'cass')?`cass: I'm sorry, ma'am.
   una: Whatever for? You're the only one who said it.`:`She isn't angry with him. She seems to be trying it, to see if she could be.`));
  await choose($,'She\'s darning a very small sock. It isn\'t hers. She hasn\'t got anybody that small.',{bell:['Put the ship\'s bell on the table.',`She doesn't touch it. She looks at it for a long time.
     una: I've been waiting four years for somebody to do that.`,{if:f($,'tn-bell')}],
    why:['"Why didn\'t you tell them?"',`The needle stops.
     una: I was going to.`],
    card:['"They\'d laid a place for whoever came."',`una: Did they?
     She puts the sock down.
     una: I didn't go in. I said that I'd looked, and I hadn't. I stood on the ice, and I read her name, and I came home.`,{like:['cass',1]}]});
  await tell($,`una: It was me who stood up in this room, and said, "Let's stop paying." I was very good. I'd got a bit about my grandfather. They cheered. And Earth said, "Go on, then." And three months after that, there was a light in the sky, and a bang.
   una: I knew what it was in the morning. It was the kindest thing that anybody'd ever done to us. And we'd killed it.
   una: So I thought, I'll tell them after the winter. And then it was after the next.`);
  await tell($,`una: And then we'd have starved to death next door to it, Captain, because I couldn't stand to be thanked by those people.
   cass: You could have asked *me*, ma'am.
   una: I know I could. You'd have said yes. That's why nobody could ever ask you.`);
  const a=await choose($,'She\'s got her thimble on. Everybody out there knows what she did. Nobody\'s asked her why.',{self:['"They won\'t come in. So go out to them. I\'ll walk next to you."',`It takes her a while.
     una: Next to me. Not in front.
     You say, next to.
     una: I'd like to finish this sock first.`,{set:'una-self',like:['cass',2]}],
    me:['"They\'ve heard what. I\'ll tell them why."',`una: Good.
     She nods. She nods again. She's looking at the needle.
     una: Good. That's… I'd have liked to be the sort of person that didn't need that.`,{set:'una-told'}],
    plain:['"They\'ve had half of it. It isn\'t true yet, without the why."',`She puts the sock down. She takes the thimble off, and she looks at the end of her thumb.
     una: No. No, I don't suppose that it is. I'd not thought of that. I'd only thought of the *what*.`,{if:known($,'h'),tag:'Known for honesty',lean:'h3',set:'una-told',like:['cass',2]}],
    keep:['"Stay in by the stove tonight. They need the food first."',`una: Don't be kind to me. I can't get my boots on, if people are kind to me.
     But her shoulders have come down. You think she'd have thanked you, if there'd been a word for it.
     cass: Sir. She's had four years of tonight.`,{set:'una-kept',like:['cass',-1]}]});
  await tell($,`una: Your letter's with Aksel. He's got it up at the quarry, in his grandmother's sewing box. The Hundred Steps. He's got the heart of my Kettle there, too. It's running his heaters.
   una: He's not a bad boy. I taught him to read. That's what frightens me. He'll have got it all worked out.`)}});
