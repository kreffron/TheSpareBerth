// Act 2, Tern: a frozen world that stopped paying, and is much too proud to tell anybody how that’s going.
import {World,tell,choose,chat,crew,aboard,known} from './kit.js';
import {join,must} from './perpetua.js';import {port,parts} from './leave.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
export const T=new World('tern',$=>f($,'tn')&&port($.S)==='tn');
T.cast({bondc:['Mr. Purdy, of Dray','purdy'],frankie:['Frankie','frankie'],frankm:['Frankie','frankm'],hart:['Clemency Hart, of Meliora','hart'],honor:['A voice on a long line',null],cass:['Cass','cass'],post:['Patrol Post Eleven','cass'],una:['Una Thorsen','una'],ragna:['Ragna, harbormistress','ragna'],magnus:['Magnus Bly, storekeeper','magnus'],pip:['Pipaluk, who dives','pip'],eskil:['Old Eskil','eskil'],rask:['Aksel Rask of Landfall','rask'],ilse:['Ilse, Rask’s second','ilse'],vane:['Commander Vane','vane'],ensign:['An ensign','ensign'],nils:['Nils, aged nine','nils'],gudrun:['Gudrun','gudrun'],birk:['Birk','birk'],lotte:['Lotte','lotte'],solveig:['Sister Solveig','solveig'],recruit:['A boy with a rifle','recruit'],hall2:['Somebody at the back',null],freight:['A man with a cutting torch','raider'],intent:['The Good Intent’s log',null]});
// ---------- ways through ----------
const D=(...a)=>T.door(...a);
D('ship','post',20,2,'Down the dock, to Post Eleven',[10,11],'tn-call');D('post','ship',10,12,'Your ship',[20,2]);
D('post','strand',7,11,'The tender, down to Tern',[1,6],'cass-in',$=>tell($,`cass: I'm sorry, sir. Nobody's to go down until they've been signed for. And I'm the only one who can sign. And I'm not allowed to sign for myself.`));
D('strand','post',0,6,'The tender, up to the post',[7,10]);
D('strand','skerry',29,5,'Up to Skerry',[1,6],'tn-strand');D('skerry','strand',0,6,'Down to the Strand',[28,5]);
D('strand','mile',16,17,'Out onto the White Mile',[1,8],'tn-kettle',$=>tell($,`It's flat, and it's white, and it goes on until it's sky.
  juno: Not without a reason. And a map. And a coat.`));D('mile','strand',0,8,'Back to the Strand',[16,16]);
D('skerry','thing',11,4,'The Keel, where they meet',[10,11],'tn-houses',$=>tell($,`It's the biggest hull of all, upside down, with a chimney.
  "MEETING TONIGHT. BRING YOUR OWN CHAIR."`));D('thing','skerry',10,12,'Out into the cold',[11,5]);
D('skerry','larder',22,10,'The Store',[1,6],'tn-meet1',$=>tell($,`There's a padlock on it. It's the only lock you've seen in Skerry. Somebody's tied a ribbon on it, so that it won't look like one.`));D('larder','skerry',0,6,'Up into the town',[22,11]);
D('strand','seabed',22,11,'Down through the ice',[1,3],'tn-dive0',$=>tell($,`It's a hole. It's perfectly round, and perfectly black, and the water in it goes slowly up and down.`));D('seabed','strand',0,3,'Up the line',[21,11]);
D('skerry','kettle',31,7,'The warm road, to the Kettle',[1,7],$=>f($,'tn-fork')||f($,'tn-dive'),$=>tell($,`There's a road, and there's a pipe beside it as thick as a man. You put your hand on it. It's about as warm as a cat.`));D('kettle','skerry',0,7,'Back along the warm road',[30,7]);
D('mile','hulk',35,5,'A mast, sticking out of the ice',[1,7],'tn-mile');D('hulk','mile',0,7,'Out onto the ice',[34,5]);
D('mile','redoubt',21,17,'The old quarry road',[14,1],'tn-una',$=>tell($,`cass: That's Landfall's, sir. That's the Hundred Steps. I'm not supposed to know it's there. I send them a card at midwinter.`));D('redoubt','mile',14,0,'Up the quarry road',[21,16]);
D('skerry','farlight',12,19,'The cliff path, to Farewell Light',[6,1],'tn-meet1');D('farlight','skerry',7,1,'The path back to Skerry',[12,18]);
D('post','relief',21,8,'The Constancy, on the other dock',[1,7],'tn-heat');D('relief','post',0,7,'Post Eleven',[21,10]);

// ---------- one: the smallest patrol station on the map ----------
T.chapter({f:'tn-call',at:['ship',22,7,'A formal radio'],goal:'Somebody is calling the ship, correctly.',run:async $=>{
  await tell($,`post: Unidentified courier, this is Patrol Post Eleven, Earth Protectorate, Hyades Command. State your name, your cargo and your business. Over.
   The next voice is lower.
   post: This is the, ah, the Duty Officer. Answer the man, please. Over.
   This one's got a cold.
   post: Gunnery here. We've got you in our sights. All of them.
   neve: That's the same boy.
   tomas: He's doing very well with the gunner.`);
  await choose($,'Somewhere behind the voice, there\'s a kettle coming to the boil. There\'s only one cup.',{play:['"Post Eleven, this is the *Spare Berth*. Give my regards to your gunner. Over."',`post: He says thank you. He's blushing. Over.`,{set:'cass-kind'}],
    one:['"How many of you are there?"',`post: Twelve! There are twelve of us. It's a full complement.
     post: It says so on the door.`],
    help:['"Do you need help, Post Eleven?"',`You can hear the kettle.
     post: Nobody's asked that. That's not in the book. I'd have to look it up.
     post: Over.`,{set:'cass-kind',like:['cass',1]}]});
  await tell($,`post: You're cleared to dock. Mind the left-hand clamp. We're waiting on a part.
   ledger?: The part was discontinued thirty years ago. Would you like me to say so?
   juno: No.`)}},
{f:'tn-post1',id:'cass',at:['post',9,8,'A patrolman, saluting'],who:[['cass',9,7,0]],goal:'Dock at Patrol Post Eleven, above the ice world Tern. Be nice to whoever\'s there.',run:async $=>{
  await tell($,`He's about twenty-three, and he's still growing into it. He's at attention, and he's got flour on his ear.
   cass: Welcome to Post Eleven, sir. Patrolman Idowu, C. Everyone else is… They're all on their rounds.
   There are twelve hooks by the door. There's one coat.
   caldis: A splendid turnout. I've commanded armies that made less noise.
   cass: I'm to inspect your papers, sir. And then I'm to offer you a biscuit. It's the same form.`);
  const a=await choose($,'He\'s holding the form the right way up, and he hasn\'t looked at it once. He knows it by heart.',{where:['"Where are the other eleven?"',`He opens his mouth. You can see him pick an answer, out of a drawer full of them. And then you can see him put it back.
     cass: The pay stopped, sir. In the spring, two years ago. Sergeant Lund went first. Then it was in ones and twos.
     cass: They were good people.`,{set:'cass-true'}],
    look:['Look at the biscuit. "Did you make this?"','',{skill:'insight',dc:17,win:`cass: Yes, sir. It's Thursday. Corporal Finch always did biscuits on a Thursday.
     He's laid the table for twelve. He hopes that you won't look, and so you don't, and he sees you not looking.
     cass: …It's just me, sir. It's been just me since last winter.`,lose:`cass: The cook did, sir. He's on his rounds.
     cass: It's just me, sir. I'm sorry. I've been practicing, and it all went straight out of my head.`,set:'cass-true',like:['cass',1]}],
    play:['"Carry on, Patrolman. I\'ll wait for your sergeant."',`cass: Yes, sir. She'll be… She won't be long.
     cass: Two years, sir. She'll be two years in April.`]});
  await tell($,`cass: But I've kept the log up. And the lamp's lit. If somebody calls, somebody answers. That's all it says, really, if you read it.
   cass: I've had fourteen, this year. Fourteen people, I mean. That I got to in time.`);
  await tell($,`neve: What happened to the others?
   cass: What others, ma'am?
   neve?: The ones who weren't in time.
   cass: They're in the log. I write those down first.`,`He turns the book round, and goes back a year, to show you a full page.
   "NO. 9. OFF A RAFT, WITH THREE OTHERS. COLD, AND VERY CROSS. ATE EVERYTHING. WOULD NOT GIVE A NEXT OF KIN."
   There's a duck in the margin. It has a hat on.
   cass: That one's Frankie, sir. Sang all night. I'd only just got the clarinet, so we… Do you *know* Frankie?
   cass: Four minutes, sir. I was in the bath.
   you: Where did Frankie go?
   cass: Brendan's Rest. They take anybody.`);$.set('fr-cass');$.like('cass',1)}},
{f:'tn-hail',id:'board',at:['post',18,2,'The main board, lit up like a tree'],who:[['cass',17,2,1.4]],goal:'Something\'s coming in fast toward Post Eleven, and it isn\'t answering.',run:async $=>{
  await tell($,`cass: That's a freighter. That's the *Marigold*. She's not answering. She's… Sir, she's lining up on the reserve tanks.
   cass: They want the air.
   juno: How much have you got?
   cass: Six hundred people for ninety days. It isn't ours. It's for if something happens.`);
  const a=await choose($,'Three minutes. He\'s looking at the board, and then at the twelve hooks.',{stand:['"Then it isn\'t theirs either. Where do you want us?"',`He stands up a bit straighter.
     cass: The tank door, sir. By the lockers. If you'd be so kind.`,{like:['cass',1]}],
    call:['Take the microphone. "*Marigold*, this is the Duty Officer. All twelve of us."','',{skill:'deception',dc:18,lever:'cass-kind',win:`There's a burst of static, and then a woman's voice. "They said there'd be one."
      Two of the four boarding lines go slack. They're having an argument about it.`,lose:`A laugh. "We know your voice, son. My cousin used to be your cook."`,won:'mar-fewer'}],
    ask:['"*Marigold*. Nobody\'s refused air. How many are you, and what do you need?"','',{skill:'piloting',dc:19,win:`A long silence.
      freight: …Twenty-three. We've four days. We were going to ask. And then we thought, well. Nobody gives you anything.
      cass: I've got a form for it! I've got a form! Tell them it's free!`,lose:`freight: We need all of it. There's a man at Pell pays by the ton.`,won:'mar-peace'}]});
  if(f($,'mar-peace')){await tell($,`Cass stamps twenty-three forms. He offers twenty-three biscuits.
    Not everybody’s cheering. There are six at the back who’d rather have had the lot.
    freight: That's a nice story. Load it up.`)}
  for(;;){const w=await $.fight([['burner',19,8,'Freight Cutter'],['trooper',20,5,'Freight Hand 1'],['raider',21,6,'Freight Hand 2'],['gunner',18,9,'Ship’s Gunner'],...(f($,'mar-fewer')||f($,'mar-peace')?[]:[['trooper',16,7,'Freight Hand 3'],['enforcer',21,7,'Bosun Kray']])],{scale:f($,'mar-peace')?.62:.8,goal:{type:'guard',ward:['trooper',12,7,'Cass','cass'],text:'Hold the tank door, and keep Patrolman Idowu on his feet.'}});if(w)break;await tell($,`cass: I've got you, sir. I've got you. It's all right. I do this one all the time.
     You wake up under a blanket with a number on it. They've had a tenth of the air.`);$.rest(true)}
  await tell($,`A hole in the wall, and a biscuit on the floor.
   cass: That's fifteen.
   He's writing it down.
   cass: Sixteen, sir. I forgot. I'm counting you.`)}},
{f:'tn-log',at:['post',10,4,'Twelve bunks, and one that\'s slept in'],who:[['cass',10,3,.4]],goal:'Cass knows the way down to Tern. The trouble is that he isn\'t allowed to leave.',run:async $=>{
  await tell($,`Eleven of the beds are made. They've got corners on them that you could cut yourself with.
   There's a clarinet on the twelfth.
   cass: You'll want to go down, sir. Everyone who's brave does. It's just that they don't like us much. The Protectorate, I mean. They stopped paying, and we stopped coming. I think it was meant to be the other way round.`);
  const a=await choose($,'There\'s a photograph over the bed. Two boys with the same ears. The older one\'s holding a violin as if it might go off.',{who:['"Who\'s that?"',`cass: That's Dele. That's my brother. He taught music. On Corrigan Station.
     He's got very good at that one. It hardly shows.
     neve: …
     Neve's gone to look at the door.`,{set:'cass-dele'}],
    letter:['"I\'m looking for a letter from Earth. The last part of it."',`cass: One came through here, sir. Eight months ago. Protectorate seal. It was for the Speaker, down at Skerry. I took it down myself. I wore my gloves.
     cass: She put it in a drawer. I don't think she liked it.`,{set:'tn-letter-una'}],
    you:['"Why did you stay?"',`cass: Somebody's got to be in, sir.`,{like:['cass',1]}]});
  await tell($,`cass: I'd take you. I'd love to. I know everyone. I know which goat bites. But I can't leave my post. It's the first thing that it says. It's in capitals.`);
  await choose($,'"UNTIL PROPERLY RELIEVED." It\'s on a brass plate. He\'s polished it so often that you can hardly read it.',{read:['"What does it say your post *is*?"','',{skill:'lore',dc:17,win:`cass: "The post shall be understood to mean the watch, and the watch shall be kept wheresoever there be persons in want of it."
      He reads it again, with his finger.
      cass: It doesn't say the station. It doesn't say that at all. I've been guarding a kettle.`,lose:`cass: It says "the post", sir.
      cass: …It doesn't say which one. I suppose there's quite a lot of posts. There's one at the harbor with a dog tied to it.`}],
    voice:['"Could your eleven friends mind the shop?"',`cass: Sir, that's… I've got them all on tape.
      He has. He has the sergeant, and the gunner, and the man with the cold. He sets them running, one after another, with a pencil in the spool.
      post: This is Patrol Post Eleven. We are, ah. We're all here.`,{set:'tn-tapes'}],
    order:['"Patrolman. I\'m relieving you. For a week."',`cass: Are you allowed to do that, sir?
      you: I've no idea.
      cass: Then neither of us knows you can't.`]});
  await tell($,`He puts on the one coat. He stops, and goes back, and hangs his cap on the first hook.
   cass: So that it's not empty, sir.`);
  $.set('cass-in');await $.move('ship',17,7);await tell($,`cass!: Permission to… Sir, this is a fleet tender. This is one of *ours*. This is the *Commander's*.
   neve!: Is it? It's got our name on it.
   He looks at the wall. He looks at the ceiling. You can see him decide.
   cass: I hadn't noticed, sir. I expect I'll go on not noticing. Is that a plant?
   It's a sock. It fell behind the pipe at Kestrel.`);await join($,'cass');await must($,'cass','Cass knows the way down. The ship can mind itself for this one.');await $.move('post',7,10)}},
// ---------- two: nobody in Skerry needs anything ----------
{f:'tn-strand',id:'ragna',at:['strand',9,6,'A woman with a shotgun and a cake'],who:[['ragna',10,6,-1.5]],goal:'Take the tender down to the Strand, on Tern. Skerry\'s Speaker has a part of the letter.',run:async $=>{
  await tell($,`The cold's got a smell. There are ships here, dozens of them, and they're all frozen in up to the windows, and nobody's dug them out in forty years.
   ragna: That's far enough! Who's that? Is that Cass? Have you got fat?
   cass!: It's a borrowed coat, Mrs. Sorley.
   ragna: You're never eating. Come here. Who are these? Are they government?`);
  await choose($,'She\'s got the gun in one hand. In the other there\'s a cake, on a good plate, with a cloth on.',{no:['"We\'re nobody\'s. We\'re a courier."',`ragna: Then you'll have cake.`],
    yes:['"Would it matter?"',`ragna: It'd matter which hand you got.
     She thinks about it.
     ragna: You'd get the cake as well. We're not animals.`,{set:'rag-like'}],
    need:['"Is there anything you need down here? We\'ve room aboard."',`It's as if you'd said something filthy.
     ragna: Need? We've no needs. We've too much. I was saying to Harald. "Harald," I said, "we've far too much, I don't know where to put it." Need.
     cass: Nobody asks here, sir. You just say you've got too much. And then the other person helps you out with it.`,{set:'tn-rude'}]});
  await tell($,`It's a small slice. She cuts it with enormous care. It tastes of seaweed, and salt, and an old kitchen.
   ragna: Good?
   juno?: I've never had anything like it.
   ragna: There you are. Plenty more. Harald's sick of it.
   There isn't any more. There's just the plate.`);
  await tell($,`Four people in good coats are walking up between the hulls with a clipboard.
   ragna: Oh, for… It's Tuesday. It's the bond men.
   juno?: Dray.
   ragna: They buy up what people owe. They come for a stove, or a boat. Last week it was Birk's front door. He'd had it from his dad.`);
  await tell($,`He's a big, pink, cheerful man. He has a child's sledge under his arm, with a name painted on it.
   bondc: Morning, Ragna! Isn't it bracing? I'm on commission, you know. I do so look forward to a Tuesday.
   bondc: We did the Lunds first. She'd hidden the baby's blanket under the baby! I had to laugh. I said, "I've got to have it, love, it's on the list." You should have seen her face.
     you: How old's the baby?
   He has the blanket on, round his neck. It's yellow.`);
  const b=await choose($,'The one with the clipboard\'s reading out a name. It\'s Harald\'s.',{juno:['Look at Juno.',`juno: Can I see that? The paper. I used to have one like it.
     She reads all of it. Then she folds it up small, and gives it back to him, and smiles.
     juno: That's lapsed. You want to be off this dock. I'll give you a count of ten.`,{if:crew($,'juno'),like:['juno',1],set:'tn-count'}],
    pay:['Pay it. (120 marks)',`He goes through it coin by coin. He looks at you as if you'd done something to him.
     ragna: You'd no right to do that.
     ragna: Harald had put too much by for them anyway. It was in the way. I'll have him bring it round to you. In about thirty years.`,{if:($.S.money||0)>=120,set:'tn-paid',like:['cass',1]}],
    law:['"Tern\'s left the Protectorate. Whose court is that from?"','',{skill:'lore',dc:19,win:`He opens his mouth. He looks at the letterhead.
      ragna: Is it? We stopped having those.`,lose:`"This one," he says, and taps the thing on his belt.`,won:'tn-law'}],
    rep:known($,'s')&&['Tell him your name.',`He's writing it down. He gets about halfway, and his pen stops.
      bondc: Oh. You're *that* one.
      He has another look at the list. He turns it over, to see if there's anything more helpful on the back.
      bondc: D'you know, I believe we've got the wrong hull.`,{set:'tn-law'}],
    no:['Stand in the way.','']});
  if(b.id==='pay')$.pay(-120);
  if(!f($,'tn-law')&&b.id!=='pay')for(;;){const w=await $.fight([['enforcer',18,6,'Bailiff Sergeant'],['trooper',20,5,'Bailiff 1'],['trooper',20,8,'Bailiff 2'],['burner',22,6,'Bailiff with a torch'],['spotter',23,9,'Bailiff’s Lookout']],{scale:.86,goal:{type:"stop",text:"He’s got the box under his arm, and he’s off down the hill with it. Stop him."}});if(w)break;await tell($,`ragna: Up you get. They've had the stove. We've another one. We've plenty.
    There isn't another one. She's burning a chair. The bond men have stopped to argue about how to carry it.`);$.rest(true)}
  else await tell($,`The bond men go. They go slowly, so as to look as though it was their idea.
   bondc: Same time next week, then! Tell your Harald I said to wrap up!`);
  await choose($,'He\'s still got the blanket on.',{take:['Hold out your hand for it.',`bondc: What, this? It's worth nothing. I only had it off them for the look of the thing.
     He takes it off, and he drops it, and he puts his boot on it, and turns. Then he goes.
     Ragna's got it into hot water before he's off the dock.`,{like:['juno',1],set:'bond-bl'}],
    name:['"What\'s your name?"',`bondc: Purdy! Two d's? No, one! Why?
     ledger?: I am writing it down.
     bondc: Oh, lovely. Put that I'm *thorough*.
     you: He will.`,{set:'bond-name',lean:'s1'}]});
  await tell($,`ragna: I'd too many visitors anyway. Go on up, you're letting the heat out. The Speaker's at the Keel, and she'll not see you hungry, so you've supper to get through first. Don't argue.
   ragna: Lamp in the window means food and to spare. You go in. You sit down. You don't say "Oh, I couldn't." That's all the rules we have.
   cass: She means that, sir. It's from the first winter. If you've got enough, you put your lamp in the window. It's what it's for.`)}},
{f:'tn-houses',goal:'Skerry\'s houses are lit up like a birthday. A lamp in the window means "plenty here, come in". Try three.',need:3,parts:[
  {f:'ho-a',at:['skerry',9,7,'A blue hull, with a lamp in the window'],who:[['gudrun',10,6,-1.5]],run:async $=>{await tell($,`All five of them stand up when you come in. They’ve got five chairs, so then they all stay standing.
     gudrun: Sit, sit! You're doing us a kindness. We can't get through it.
     The soup’s hot, and clear. You can see the bottom of the bowl.
     gudrun: The children have eaten! They’ve eaten ever so well!
     The children look at her.`);
    await choose($,'There are seven bowls on the shelf. There\'s dust in four of them.',{eat:['Eat it slowly. "It\'s the best I\'ve had in a month."',`gudrun: It's the salt.
      She's so pleased that she has to go and do something to the stove.`,{like:['cass',1]}],
      full:['"We\'ve eaten. Truly. We\'ve had cake."',`gudrun: Ragna's cake?`],
      leave:['Eat half. Give the rest to the smallest. "I\'m not allowed. Doctor\'s orders."',`gudrun: What doctor?
      tomas: Me. I'm a strict man.
      It's gone in four seconds. She doesn't thank you.`,{set:'ho-share',like:['tomas',1]}]})}},
  {f:'ho-b',at:['skerry',24,11,'A pale hull, with a lamp in the window'],who:[['birk',23,10,2.8],['lotte',26,11,-2]],run:async $=>{await tell($,`There's a sheet where the front door was.
     birk: There's a new one coming. We'd too much door.
     cass!: Lotte!
     lotte: Oh no. Oh, Cass.
     She has a baby on one arm. She stands to attention with the rest of her.
     cass: This is Corporal Finch, sir. She does the biscuits.`);
    await choose($,'She\'s looking at his uniform. He\'s kept the creases just the way she taught him.',{you:['"You left him up there."',`lotte: I did. I left him my boots, and I left him the recipe, and I cried all the way down.
      lotte: He was twenty-one. I said, "Come on, Cass, it's over." And he said, "But what if somebody calls?"
      cass: Somebody did, though.`,{set:'finch-hard'}],
      baby:['"Who\'s this?"',`lotte: This is Cassius.
      cass: Oh.
      cass: Oh, Lotte.`,{like:['cass',1]}],
      food:['"How are you managing?"',`birk: We'd too much. Next door has some of it.
      lotte: Birk. They've got eyes.
      birk: We gave some to next door. And next door gave it to Magnus. And Magnus gave it to us. It was a nice fish. I think it's been round four times.`,{set:'ho-fish'}]});
    await tell($,`Something makes a noise like an old door. It's the baby's stomach, or it's Birk's.`)}},
  {f:'ho-c',at:['skerry',20,15,'A purple hull, with a lamp in the window'],who:[['solveig',20,14,2.6]],run:async $=>{await tell($,`It's a kitchen. It's nothing but a kitchen. There's a cross over the stove, a line of twelve small boots, and a big woman in a gray scarf, stirring a pot that you could bathe in.
     solveig: In, in, you're letting the warm out! Sister Solveig. There were four of us once. The others are out in the churchyard, having a rest. Mind the cat. Sit by the cat, she's the best stove we've got.
     solveig: It's stone soup today. Do you know that one?
     You look in the pot. There's a stone in it.
     solveig: In the story, everybody comes along and puts in a carrot. We're waiting for the carrot.`);
    await choose($,'Twelve children are looking at you with great interest. One of them\'s holding a spoon in each hand.',{carrot:['Put in everything you\'ve got in your pockets. (30 marks’ worth of ration bars)',`solveig: Well now. That's not a carrot. That's… Is that cheese?
      solveig: I'd ask you to stay and say grace, but I don't believe we'll get to the end of it. Amen! Hold your bowls up!`,{if:($.S.money||0)>=30,set:'ho-cheese',like:['cass',1]}],
      truth:['"Sister. How bad is it?"',`She goes on stirring. She lowers her voice, and she keeps on smiling, because of the boots.
      solveig: It's as bad as it can be with everybody still being polite. I had nine at my table in the autumn. I've twelve now. Nobody's sent them. They just seem to be passing at dinnertime.
      solveig: They won't say it. They'd die first. I've said to Una, "Una, I'd rather that you didn't."`,{set:'ho-truth'}],
      stone:['"Whose turn is it to have the stone?"',`Twelve hands go up.`]});
    if(f($,'ho-cheese'))$.pay(-30);await tell($,`cass: She's fed me every Sunday for two years, sir. I never once thought about whose it was.`)}}],
  run:async $=>{await tell($,`There's a lamp in every single window in Skerry. It looks like the friendliest place in the world.
    ledger: May I? I have counted the lamps, and I have counted the chimneys with smoke. I should like to be wrong.
    juno: Every one of them's lying.`)}},
{f:'tn-meet1',id:'una',at:['thing',10,5,'Una Thorsen, who speaks last'],who:[['una',10,3,0],['rask',17,8,-1.6],['ragna',5,6,1.3],['magnus',8,8,2.4],['birk',13,8,-2.4],['gudrun',13,10,3]],goal:'There\'s a meeting tonight, at the Keel. The Speaker will be there. So will the letter.',run:async $=>{
  await tell($,`You're in a ship, upside down, standing on the ceiling. Three hundred people have all brought their own chairs.
   una: It's Tuesday. It's the open meeting. Anybody can speak, and nobody can speak twice, and I speak last, because I'm old, and I like it. Who's first?
   hall2: The goat —
   una: Not the goat.`);
  await tell($,`She's seventy, and straight. She has a face like a good axe. She saw you before you'd got the door open.
   una: We've guests in. Guests can speak. It's only manners.`);
  await choose($,'Three hundred people turn round. It makes a noise like the sea.',{letter:[parts($.S)>2?'"You were sent a letter from Earth. I\'ve got the other three parts."':parts($.S)===2?'"You were sent part of a letter from Earth. I\'ve got two of the others."':'"You were sent part of a letter from Earth. So was I."',`una: I was. I didn\'t care for it.
     una: It was addressed to "The Governor". We haven't got one of those. I had it for a week, and then it was gone. Somebody'd been in my kitchen. They'd wiped their feet.`,{set:'tn-asked'}],
    thanks:['"Thank you for supper. Everybody."',`It's not what they were expecting. There's a rustle.
     una: You're welcome. We'd too much.
     una: You'll be the ones about the letter. I had it for a week. Then somebody had it out of my kitchen.`,{set:'tn-thanks',like:['cass',1]}],
    hungry:['"There isn\'t any food. Is there?"',`You could hear snow land. Somebody\'s chair creaks, and stops.
     una: I'm going to say I didn't hear that. I'm seventy. I miss things.
     una: You came about a letter. It was stolen. That's all I know, and it's more than you'd have got from me if you hadn't been rude.`,{set:'tn-rude2'}]});
  await tell($,`rask: I know where it is, Una.
   He's been leaning on the wall. He's fifty or so, and handsome, and he looks as though he's sorry for everybody and means it.
   rask: Aksel Rask. Landfall. I grew up two doors down from here. My mother's lamp was the green one.
   rask: I've got it. It says what I've been telling you all for three winters. Nobody's coming.`);
  await tell($,`rask: Earth isn't coming, and the Protectorate isn't, unless it's to take something. If we stood together, nobody'd ever send us a bond man again. I'm not asking for much. I'm asking for a hundred and fifty hands.`);
  await choose($,'He\'s looked at every face in the room, one after another. He\'s got to yours.',{ask:['"What happens to the hundred and fifty who say no?"',`rask: Nothing happens to them. That's the trouble. Nothing's been happening to them for years.`,{set:'rk-ask',lean:'w1'}],
    know:['"What does it say after \'nobody\'s coming\'?"',`He's quite still, for a second.
     rask: You've read the others. I haven't. You tell me.`,{set:'rk-page',like:['ledger',1]}],
    wait:['Look at Una.',`She's looking at her hands. She's known him since he was as high as the stove.`,{set:'rk-una',like:['moru',1]}]});
  await tell($,`una: To hold what?
   rask: You know what, Una.
   una: I like to hear people say it.`);
  await tell($,`nils: Do they get dinner?
   A small voice has said it, from under a chair. For a second he hasn't got a face ready.
   rask: Yes, Nils. They get dinner.
   And three hundred people don't look at one another.`);
  if(crew($,'neve'))await tell($,`neve: I know him. He won't have forgotten me.`),$.set('neve-rask');
  await tell($,`una: We'll vote on it when Magnus has done his count. We don't decide anything until we know what's in the store.
   magnus: I've not quite finished.
   una: You've been not quite finished since the autumn, Magnus.
   una: Captain. Those are honest boots. Go and help him with it.`)}},
{f:'tn-store',goal:'Help Magnus Bly count what\'s in the Store.',parts:[
  {f:'st-a',at:['larder',9,2,'Thirty barrels marked HERRING'],run:async $=>tell($,`They're beautifully stacked. You knock on one, and it goes *tock*.
    You lift a lid. It's full of ice, with one herring on the top, looking up.
    tomas: He's put a face on it.`)},
  {f:'st-b',at:['larder',3,5,'Flour, in sacks'],run:async $=>tell($,`The top barrel's flour. The rest are heavy, and they don't give. You put your knife in.
    juno?: Sand.
    cass: There isn't any sand on Tern, sir. He'd have had to import it.`)},
  {f:'st-c',at:['larder',18,6,'A shelf of cheeses'],run:async $=>tell($,`The cheeses are round, and yellow, and waxed. They're wood. Even the little holes have been carved.
    ledger: This one is signed.
    It says M. BLY, on the bottom, small.`)}],
  who:[['magnus',9,8,.5,'larder']],run:async $=>{await tell($,`magnus: You've found the cheeses.
    He's sitting on a keg with a lantern between his feet.
    magnus: I was a joiner. You see a gap, you fill it. It was only going to be the one.
    magnus: Nineteen days, and that's planed right down. We've been careful since October, and we're six hundred and eleven.`);
    await tell($,`magnus: You mustn't tell them. Do you know what they'd do? They'd stop eating. All the old ones. So that there'd be more. They'd just say they weren't hungry.
     cass: Mr. Bly. I had two helpings on Sunday.`);
    const a=await choose($,'He\'s taken his hat off. He\'s wringing it out, and there\'s nothing in it.',{tell:['"They ought to know. It\'s theirs."',`magnus: I know it is.
      magnus: It's a lovely bit of pine, that's the worst of it. Three coats, on the rind.
      "I'll do it," he says. "I'd sooner that it was me."`,{set:'tn-told',like:['cass',1]}],
      keep:['"I\'ll keep it. For now. While we find out why."',`magnus: Thank you. Oh, thank you.
      juno: I hope you know what you're doing.`,{set:'tn-kept'}],
      una:['"Does Una know?"',`magnus: She's never asked. She said, "Are you quite finished, Magnus?" And I said not quite. And she looked at me. And she's asked me every week, the very same way, and she's never once come down.
      magnus: I think that's a yes. I think that's what a yes looks like, here.`,{set:'tn-una-knows'}]});
    await tell($,`magnus: It isn't the bond men. We could've managed them. It's that there's no fish. We've lived on fish for ninety years. You drop a line, and up it comes. And this autumn we dropped a line.
     magnus: Ask Pipaluk. She's been down. She won't say what she saw.
     you: Then we'll go and look.`)}});
