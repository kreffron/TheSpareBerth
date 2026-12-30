// Secunda, second half: a school with ponies, a room full of roads, a door with eleven weeks of milk on it, and a meeting.
import {tell,choose,chat,crew,aboard,known,top} from './kit.js';import {goodbye} from './leave.js';
import {must,join} from './perpetua.js';
import {battle} from './tern2.js';
import {S3} from './ring.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
S3.chapter({f:'a3-school',id:'kidr',at:['meadow',14,9,'A girl on a pony'],who:[['kidr',15,8,-1],['kidr2',12,8,1],['larka',22,8,-1.5],['pup1',17,10,-1.5],['pup2',11,11,2],['pup3',18,12,-2],['pup4',14,12,2.8]],goal:'You\'ve come up in a field. There\'s grass. There\'s a girl, on a pony.',run:async $=>{
  if(aboard($,'neve'))await must($,'neve','Neve\'s come up beside you. She\'s stopped with one foot still on the ladder.');
  await tell($,`There's a lake, and a hill. The far side of the ring goes over the top of it like a bridge. It's the most beautiful place you've seen in a year.
   There are thirty children. They've all got red hair.
   neve: Oh.
   kidr: You're not staff.
   kidr2: Name, please? And which number are you?
   neve: Forty. I used to be. I'm Neve.
   The girl looks at her. She looks at her for a long time. The pony's ears have gone back, and all the daisies are leaning over.
   kidr: You can do that? You can just be a different thing?`);
  await tell($,`larka: Children! Indoors! …Captain. How lovely. I'm afraid it isn't a visiting day.
   ledger!: I have the ledger from Meliora. "Batch House Four. Ponies, for morale."
   larka: They're happy here. They've got a lake.
   kidr: What's a visiting day?`);
  await choose($,'There are some people coming across the grass. They\'ve got little gray boxes in their hands.',{ask:['"Ask them. They\'re standing right there."',`neve: Who wants to go outside?
     It's very quiet. A hand goes up. It's the smallest one there. He's got a clipboard over his face.
     kidr2: Is there a form?
     neve: No.
     All of the hands go up.`,{set:'sc-ask',like:['neve',4]}],
    larka:['"Mrs. Lark. You could just go home."',`larka: I… They'd stop my pension.
     She looks at the ponies.
     larka: I named that one. It wasn't in the budget. I wasn't supposed to name things.
     She puts her keys down on the grass. She walks off, over the hill. She's still got her good shoes on.`,{set:'sc-larka',like:['neve',2]}]});
  await battle($,[['enforcer',24,10,'Masked Handler'],['trooper',23,6,'Masked Groom 1'],['trooper',25,13,'Masked Groom 2'],['rogue',20,14,'Masked Catcher'],['spotter',27,8,'Masked Matron'],['gunner',26,5,'Masked Marksman'],['mender',28,11,'Masked School Nurse']],{scale:f($,'fo2-list')?.66:.74,goal:{type:'guard',ward:['mender',13,8,'A girl on a pony','kid'],text:'They\'ve come for the children. Keep them off the girl on the pony.'}},`You wake up in long grass. There's a pony, breathing on you. There are thirty children, sitting round in a circle. "He's up," says the one with the clipboard. He ticks something.`);
  if(f($,'fo2-list','fo2-3'))await tell($,`Somebody shouts from the lake. There's a boat coming across it. There are fourteen people in it, and they've all got red hair, and a spade each.
    k11: That's us! There's a list! We've got a list!
    neve: You're late!
    k30: We stopped for chips!`),$.like('neve',2);
  await tell($,`kidr: What do we do now?
   neve: I dunno. You decide. It's horrible. You'll love it.
   The gate at the end of the field has been locked for twenty years. The girl rides up to it. She gives it a kick.`);$.pay(80)}},
{f:'a3-lanes',id:'tank2',at:['lanes',13,8,'A model of everywhere'],who:[['wilf',17,6,-1.2]],goal:'Go through the gate, into the Lane Hall. That\'s where all of the power\'s going.',run:async $=>{
  await tell($,`The room's round, and as big as a cathedral. And in the middle of it, turning, there's everywhere.
   Every star in the Hyades is a little brass ball. There are wires of light, going from one to the next. They're the lanes. There ought to be forty-one. You can count nineteen.
   While you're looking, one of them goes out. It makes a very small noise.
   wilf: You came! I'm Wilf! I brought you some tea. It's cold. It was hot when I set off.`);
  await tell($,`tomas: It isn't us. I thought it'd be us. I thought she was closing them. Look at the needle. It's all coming from the other end.
   ledger: Earth is closing the lanes. We knew this. It was on page one.
   tomas: Yes. But look at what *she's* doing. Look where the power's going. It's all of it, it's the whole city, it's going down one wire. She's holding one of them open.
   There's one wire that's brighter than all of the rest. It goes from the middle, straight out past the edge of the model, and through a hole that somebody's cut in the wall.
   cass: That's the road to Earth, sir.`);
  await choose($,'It\'s shaking. It\'s like a rope with something very heavy on the end of it.',{why:['"She\'s starving a city to keep a door open?"',`ilune!: That's Maren. She never did do things by halves.
     ilune!: And she won't have told anyone. She'll have thought it'd frighten them.`,{set:'la-why',like:['caldis',2]}],
    long:['"How long can it hold?"',`tomas: At this rate? Till the ring comes apart. About three hours.
     tomas: I could help it. I could move the load about. There's a trick, with the coupling… I'd need to be asked.
     wilf: Um. I'm Control. I could ask you?`,{set:'la-tomas',like:['tomas',3]}]});
  await tell($,`Every speaker on the ring clicks, all at once.
   slade: *The Resident has ordered the last lane to be cut, for the good of all. Lane Hall staff will stand aside.*
   wilf: She hasn't. I'd have it in the book.
   wilf: I'm the Lane Hall staff.
   He's put his tea down. He's gone and stood in front of the switch. He's holding a teaspoon.`);
  await battle($,[['raider',21,4,'Masked Adept'],['enforcer',22,8,'Masked Order Captain'],['trooper',20,12,'Masked Order Guard 1'],['trooper',23,11,'Masked Order Guard 2'],['gunner',22,3,'Masked Gunner'],['drone',18,3,'Order Drone 1'],['drone',18,13,'Order Drone 2']],{scale:.64,goal:{type:'leader',who_:'Masked Order Captain',ward:['trooper',14,10,'Wilf','wilf'],text:'Wilf\'s standing in front of the switch, with a teaspoon. Nobody\'s to touch him.'}},`You wake up under Tern. It's going round and round, about a foot above your nose. Wilf's sitting on the switch. He's got two black eyes, and he's still got the teaspoon.`);
  await tell($,`wilf: I said "stand by."
   wilf: And they *did*. For about a second.`);$.pay(90)}},
{f:'a3-door',id:'mat',at:['residence',5,7,'A mat, a bell, and eleven weeks of milk'],goal:'There\'s a plain little door, at the back of the Lane Hall. Ring the bell.',run:async $=>{
  if(aboard($,'caldis'))await must($,'caldis','Caldis has straightened his cuffs. He\'s written to her every week for a year. He\'s never seen her kitchen.');
  await tell($,`It isn't grand. You'd thought it would be grand. It's a hall, with a bicycle in it.
   There are cups. They're on the stairs, and on the piano, and along the top of all the books. Every one of them's got an inch of cold tea in it.
   maren!: It's open. It's been open for eleven weeks. Nobody ever tried it.`);
  await tell($,`She's in the kitchen. She's sitting on the floor, with her back against the oven, because it's warm. She's about seventy. She's got a good suit on, and no shoes.
   maren: You'll be the courier. You're very late.
   maren: I've had a man telling people that I'm in charge. I let him. I thought, if they knew nobody was, they'd fight. And then I couldn't think how to come out and say I'd… One leaves it a day. And then it's eleven weeks.`);
  const a=await choose($,'There\'s a letter on the table. It\'s been folded and unfolded so many times that it\'s coming apart.',{sit:['Sit down on the floor.',`You sit. It *is* warm.
     Nobody says anything. After a while, she moves her feet, so that there's room for somebody else's.
     maren: I used to have such a lot of meetings.`,{set:'ma-kind',like:['moru',3]}],
    cups:['Start washing up the cups.',`caldis: Oh, thank goodness. I'll dry.
     It takes twenty minutes. She watches you, and she doesn't say a word.
     maren: I couldn't think where to start. That's all. I'd look at them. There were so many.`,{set:'ma-kind',like:['caldis',4]}],
    dark:['"Eleven thousand people live in the piece that you turned off."',`maren: Eleven thousand, two hundred and six. I turned it off myself. I went and I stood there. I knew the name of the man who had the shoe shop.
     maren: I *know* what I've done, Captain. I've got it written down. Would you like to hear why?`,{set:'ma-hard',like:['juno',2]}]});
  await tell($,`Someone's coming down the stairs. He's got a very tidy beard. He's got a pistol, and he's holding it in both hands.
   slade: Resident. You aren't well. Come away from those people.
   maren: Julian. Is that my stamp?
   slade: Somebody had to! Somebody had to do something! You were on the floor!`);
  const b=await choose($,'He\'s been running this place on his own, for eleven weeks. His hand\'s shaking just like hers.',{gun:['"Put it down, Julian. You must be so tired."','',{skill:'persuasion',dc:f($,'ma-kind')?20:23,win:`He looks at the gun. He looks at the washing-up.
     slade: I had to decide who got the air.
     slade: Every morning. I did it before breakfast. I thought that it'd stop feeling like…
     Moru's voice comes over the radio, from a long way off. She must have been listening. "Is he hungry?" it says.
     He sits down on the bottom stair. He puts it down next to him, carefully, among the cups.
     slade: I'd do it again, you know. It was the right sum. Nobody's shown me yet where it's wrong.
     maren: No, dear. I don't suppose that anybody can.`,lose:`slade: I *am* tired. I'm so tired of people like you.
     The masks come in at every window at once.`,won:'sl-down'}],
    bluff:['"Good stance. You\'ve left the catch on."',`He looks down. He turns it over, to see. He's holding it by the wrong end, by now.
     Neve takes it out of his hand. She's very gentle about it. She might be taking a wasp off a baby.
     neve: There isn't one. Not on this sort.
     slade: …Oh.
     He sits down on the bottom stair. He looks a good deal younger, sitting down.`,{if:known($,'w'),tag:'Known for being shrewd',lean:'w2',set:'sl-down',like:['neve',2]}],
    maren:['Look at her. "It\'s your house."',`She gets up. It takes her a while. She's got odd socks on.
     maren: No, dear. That's enough, now.
     It's a very ordinary voice. She must have used it on a great many people. He lowers his arm.
     slade: …Yes, Resident.
     The masks don't. They'd got their orders in writing.`,{set:'sl-heard',like:['caldis',2]}]});
  if(!f($,'sl-down'))await battle($,[['rogue',18,4,'Masked Colonel'],['enforcer',20,8,'Masked Breaker'],['trooper',19,11,'Masked Trooper 1'],['gunner',21,3,'Masked Gunner'],['raider',16,12,'Masked Climber'],['mender',21,11,'Masked Medic'],['burner',17,8,'Masked Burner']],{scale:.72,goal:{type:"leader",text:"The Colonel’s the only one with orders. Put him down, and nobody will know what to do."}},`You wake up on a kitchen floor, with a tea cozy under your head. She's bathing your forehead with something. It's cold tea. "I'd a great deal of it," she says.`);
  await tell($,`maren: Well. You'd better have it. It was always for you, really. It says so on the front.
   maren: I'd put the kettle on first.`)}},
{f:'a3-page',id:'page2',at:['residence',12,4,'Page two of two'],who:[['maren',13,2,-.6],['slade',9,6,1.2]],goal:'It\'s on the kitchen table. Read it.',run:async $=>{
  await tell($,`Everybody's come in. There aren't enough chairs. Una's on the coal scuttle.
   ledger!: May I?
   ledger!: "Page two of two. We expect that you've read the first, and that you're angry. You'd be right to be.
   ledger!: "We said that we were closing the roads. We didn't say why, because we were ashamed.
   ledger!: "We're running out of air.`);
  await tell($,`ledger!: "The sea stopped making it. It was ours, and it was free, and it was so very big. We've known for sixty years. There are four billion of us, and there are pumps, and they're old, and we don't really know how they work.
   ledger!: "If we left the roads open, then everybody'd run. You'd have had a billion people at your doors, and you've barely enough for your own. You kept a law for us. *Whoever's out there, you let them in.* We couldn't ask you to keep that one. It would have killed you.
   ledger!: "So we're shutting ourselves in. It seemed the decent thing.
   ledger!: "This isn't an order. We haven't got any more of those. It's only that a few of us thought somebody ought to know. If you've ever got anything to spare, then we're where we always were. We're on the lake. We'll keep a light on.
   ledger!: "Chicago. Tuesday."`);
  await choose($,'Ledger folds it, along the old crease. It\'s a small kitchen, and all that you can hear is the tap.',{again:['"Read me the last bit again."',`ledger!: "We're where we always were. We're on the lake. We'll keep a light on."
     He doesn't need to look at it.`],when:['"How old is it?"',`maren: Eleven weeks. It came with the ordinary post. It was underneath a seed catalog.`],quiet:['Don\'t say anything.',`Nobody else does, either. Under the table, somebody\'s hand has found somebody else\'s.`]});
  await tell($,`Una gets up, and turns the tap off.
   juno!: They were dying. They were dying, and they said it was the weather.
   neve!: They could've asked. Why didn't they just —
   tomas!: You don't, though. Do you? You think you'll get it fixed first, and then you'll mention it. I've done it with a boiler.
   neve!: It's a planet, Tomas.
   tomas!: It was quite a big boiler.
   caldis!: Four billion people sat down and wrote us an apology for the noise. I've known a great many aristocrats. I never met one with manners like that.
   maren: I read that, and I turned the city off, and I put it all into the one lane. I thought, I can't save them, and I can't tell anybody. But I can hold the door.
   maren: I've been holding it ever since. I don't know what I'm holding it for.
   maren: There's a Miss Whitcombe, who rings me up. From that end. She isn't one of the ones who wrote it. She only ever wants to know how wide the lane is.`);
  await choose($,'Every one of them\'s looking at the letter. Nobody\'s looking at one another.',{know:['"\'We don\'t really know how they work.\' But we do."',`tomas: We do. We've had two hundred years of it. There isn't a breath in the Hyades that somebody didn't make.
     farid!: There are forty sorts of leaf…
     una: We've got the warm water.
     tomas: They don't need a fleet. They need a plumber.`,{set:'pg-know',like:['tomas',4]}],
    law:['"It\'s the oldest law. It doesn\'t say *who*."',`moru!: No. It does not say.
     moru!: It is only ever one question. *Are they hungry?*
     anselm!: Four billion bowls.
     He thinks about it. He's rolling up his sleeves.`,{set:'pg-law',like:['moru',4]}],
    risk:['"It could finish us as well."',`caldis: It could. I'd like it to be said. If we send what we've got, then there are people here who'll go without it.
     maren: Thank you. I've been waiting for eleven weeks for somebody else to say that out loud.`,{set:'pg-risk',like:['caldis',2]}]});
  await tell($,`maren: They'll have to be told. All of them. In there.
   She means the Assembly. She's looking at the door.
   maren: I haven't got any shoes on.`);if(aboard($,'moru'))await tell($,`moru!: Mine are too big. But they are warm.`)}},
// ---------- the night before ----------
{f:'a3-eve',id:'juno3',at:['ship',14,8,'Supper'],who:[['ilune',17,7,-1.5],['maren',10,6,1],['frankie',19,8,-1.5]],goal:'The Assembly will open at first bell. It\'s been a long day. Go back to the Spare Berth.',run:async $=>{
  await tell($,`Eleven for supper, and nine chairs. Tomas has put a plank across two crates, and he's asked everybody to sit down on it at the same time.
   maren: Do you do this every night?
   neve: When there's food.
   caldis: And, with a good deal more conversation, when there isn't. Would you pass the — no, the other — thank you. Has anybody else noticed that the salt's in a grease tin?
   tomas: It's a clean one.
   caldis: It says GREASE on it, dear fellow.
   tomas: It says that on the outside.`,f($,'fr-aboard')&&`Frankie's at the end, next to the door. The kitbag's under the chair, with its strap still done up.
   frankie: It's better food than I'd been told.
   juno: Who told you?
   frankie: Nobody. I'd just hoped.`);
  await tell($,`Nobody's mentioned tomorrow. They've talked about the potatoes, and whose turn it is to wash up, and whether a sheep can be said to have a side of the table. Cass has polished his spoon twice.
   juno: All right. Is somebody going to say it, or am I?
   ledger: I had been waiting for a suitable gap.
   juno: They'll shout. You know they will: Vane, and Rusk, and that lot with the drum. And then they'll run out, and it'll go quiet, and three thousand people are going to turn round and look at you. So what are you going to say?
   caldis: One might let the poor creature finish its —
   juno: No, one mightn't. I'm not being mean. I want to know. I've got to stand next to it.
   moru: I am thinking that the Captain does not know.
   She's helping herself to the last potato.
   moru: I am thinking that this is why they will be looking.`);
  await choose($,'Nine faces, and a sheep.',{you:['"What would you say?"',`juno: Me? I'd say… My dad paid for his air till the day he ran out of it. And the man who was selling it to him was sorry. They're always sorry.
     juno: I'd say, whoever's got hold of it, we've all got to be able to get our hands on it as well. That's what I'd say.
     tomas: I'd vote for her.`,{set:'ev-juno',like:['juno',4]}],
    scared:['"I don\'t know. I\'m frightened."',`Nobody laughs.
     cass: So am I, sir.
     neve: So am I. I'm always frightened. I thought it was just the hair.
     moru: I am sixty years frightened. You put your boots on. It comes with you. It is quite small, once it is outside.`,{set:'ev-true',like:['cass',3]}],
    thanks:['"I\'d say I\'d had a very good crew."',`Cass gets very interested in his spoon.
     caldis: Now look what you've done. Tomas is leaking.
     tomas: It's the onions.
     neve: There aren't any —
     juno: Neve. It's the onions.`,{set:'ev-thanks',like:['tomas',3]}]});
  await tell($,`Much later, when it's dark, you hear somebody on the stairs. They've stopped outside your cabin. They don't knock.
   It's only Ledger, going round, looking in at every door, and counting.
   ledger: Eleven. All present.
   ledger: I do it every night. I find that I sleep better. I do not sleep. But I find that I do it better.`);$.rest(true)}},
// ---------- the Assembly ----------
{f:'a3-session',id:'speaker',at:['chamber',14,8,'The floor of the Assembly'],who:[['speaker',14,5,0],['maren',11,6,.5],['slade',10,4,.4],['drayman',22,8,-1.5],['voll',21,11,-2],['una',7,9,1.5],['nasrin',6,11,1.6],['vane',18,4,-.4]],goal:'It\'s first bell. Go up the front steps, and into the Assembly.',run:async $=>{
  await tell($,`Nobody's been in since the spring, except for a pigeon.
   It was built for four hundred. There are three thousand in here. They're on the stairs, and they're in the lights. Mrs. Pruett's on the door. She's stamping hands.
   speaker: Order! I… Has anyone seen the bell?
   Moru holds something out. It's very small, and it's cracked. It used to be the Amity's.
   *Ting.*
   It goes quiet all the way up to the roof.`);
  await tell($,`maren: My name's Maren. I'm the Resident. I've been on the floor.
   There's a sort of laugh.
   maren: I had a letter, and I hid it, because I thought you'd be frightened. I expect you will be. I ought to have let you get on with it. I'm going to read it now. And then I'm going to sit down, and I don't think I shall get up again. Not in that chair.
   She reads it. She does it very badly. Nobody minds.`);
  await tell($,`Nobody's shouting. That's what's so odd. You can hear three thousand people breathing. They've all noticed they're doing it.
   voll: So they cut us loose. They cut us loose! Then we're free! There's nothing to hold us!
   drayman: There's nothing to feed you, either. One charter. One price. I can have the lights on by Monday.
   vane: There's a flag. It meant something. It could again, if it told the truth. I'd carry it.
   una: Or we could just do it ourselves. Nineteen worlds, and a room. And a kettle.
   And then they do what Juno said they would. They stop. And they all look at you.`);
  const a=await choose($,'You\'re only the post.',{league:['"Una\'s right. Nineteen worlds, and a room. Nobody above, and nobody left out."',`una: Seconded.
     una: And I won't be chairing it. I'm seventy. It'll go round. It'll be Nasrin first.
     nasrin: It'll be what?`,{set:'end-league',like:['tomas',3]}],
    reform:['"Keep the flag. Make it tell the truth. Every world gets a key to it."',`vane: I'd serve under that. I'd polish it.
     maren: You'd have to have it so that nobody could ever sit on a floor for eleven weeks again, and not be noticed.
     cass: Weekly tea, ma'am. It could go in the oath.`,{set:'end-reform',like:['cass',4]}],
    charter:['"Let the companies run it. With a cap, and an inspector, and a door that never shuts."',`drayman: …A cap.
     juno: And you publish the books. All of them. And if anybody's air gets cut off, ever, for any reason, then it's yours that goes first.
     drayman: That's outrageous.
     juno: Yeah. Sign it.`,{set:'end-charter',like:['juno',2]}],
    none:['"Nobody. Let them go. Let every world choose its own friends."',`voll: YES!
     It's the only cheer. It goes up, and it comes down again. He looks round to see who else was in it.
     una: Well. That's an answer. It's a lonely one. I'd still come if you rang.`,{set:'end-none',like:['neve',1]}]});
  await tell($,`speaker: It's been moved! Those in favor?
   It isn't everyone. It wouldn't ever be everyone. But it starts on the left, with nineteen people who came on a mail boat. And then it goes up the stairs, and along the lights, and there are hands, right up into the dark.
   ledger: I make it one thousand, nine hundred and forty. And one pigeon.`);
  await tell($,`The door at the back opens. It's Clemency Hart. She's got her folding table under one arm, and she's put her head in to see if it's raining.
   Una takes her hat off the seat next to her.
   una: There's a chair here, love. We've been keeping it.
   Three thousand people have turned round to look at one chair.
   hart: That is kind. No, thank you. I won't.
   una: You'd not have to say anything. You'd only have to sit.
   hart: But then I'd be somebody who left six hundred beds empty. And if I don't, it was only the timetable.
   She isn't being cruel. She seems to have thought about it quite carefully.
   hart: I do hope that you all get on.
   She shuts the door behind her, so that there won't be a draft. Una looks at the hat for a bit. She puts it back on the chair.`);
  await tell($,`One of them isn't counting. One of them has left.`);$.pay(120)}},
{f:'a3-coup',id:'switch',at:['lanes',13,8,'Whoever lost'],goal:'All the lights have dipped. Somebody\'s in the Lane Hall. Run!',run:async $=>{
  const w=any($,'end-reform','end-charter');
  if(w)await tell($,`It's Voll. He's got twenty of Landfall with him, and a cutting torch. He's crying. He doesn't seem to have noticed.
   voll: You voted for them! They let Corrigan go! They let my girl go dark, and you put your hand up!
   voll: I'm cutting it. I'm cutting the last one. Nobody goes to Earth. Nobody ever sends us anything again!`);
  else await tell($,`It's a colonel. He's got a good gray coat on, and a mask with no eyes in it. He's got forty of the masked, and he's got Dray's own guards with him as well.
   "The vote is void," he says. "There must be someone in charge. We'll cut the lane, and we'll keep the ring, and we shall see who's hungry by Monday."
   slade: I didn't order that. Colonel! I didn't order that!
   "No, sir," says the colonel. "Nobody did."`,f($,'uc-stop')?`There's a cough, from the back. "Have we got the slip, sir? Only there's always been a slip."
   The colonel pats his pockets. He does it for longer than he'd like.
   "Well, I'm not doing it without a slip," says the cough. You hear a good many boots, going quietly back down the stairs.`:`He's got a slip of paper. He holds it up, so that everybody can see the stamp. It says CUT FINAL LANE. It's got Slade's name on it.
   slade: That's not… I was doing the *forks!*`);
  await choose($,'The torch is already on the wire. It\'s going from white to red.',{run:['Go straight at them.',`You haven't got a plan. It's quite restful.`,{like:['juno',2]}],
    three:['"I\'m going to count to three."',`You say one.
     It's got about, you see. It's been to six worlds, and it's got a bit bigger on each of them.
     You haven't said two yet, and there are four of them sitting on the floor with their hands on their heads.`,{if:known($,'s'),tag:'Known for being strict',lean:'s2',set:'cu-half',like:['juno',2]}],
    talk:['"Look up. Look at what you\'re cutting."','',{skill:'persuasion',dc:23,win:`They look. You can't not. There's a small blue ball, right out at the end of the wire. It's got a light on, on one side of it.
     Three or four of them have put their guns down. They look as though they'd only just woken up.`,lose:`They look. It's very pretty. It doesn't make any difference.`,won:'cu-half'}]});
  const s=(f($,'cu-half')?.6:.68)-(!w&&f($,'uc-stop')?.05:0);
  await battle($,w?[['enforcer',21,8,'Landfall Captain Voll'],['raider',20,4,'Landfall Hauler 1'],['raider',22,12,'Landfall Hauler 2'],['trooper',23,6,'Landfall Rifle 1'],['trooper',19,13,'Landfall Rifle 2'],['burner',22,4,'Landfall Welder'],['mender',24,10,'Landfall Medic']]:[['rogue',21,8,'Masked Colonel'],['enforcer',20,4,'Masked Breaker'],['trooper',22,12,'Masked Trooper 1'],['trooper',23,6,'Masked Trooper 2'],['gunner',19,13,'Masked Gunner'],['spotter',22,4,'Masked Spotter'],['mender',24,10,'Masked Medic']],
   {scale:s,goal:{type:'leader',ward:['trooper',14,10,'Wilf','wilf'],text:'Wilf\'s holding the wire together with his hands. Keep him up, and put whoever\'s in charge down.',waves:[{at:3,foes:w?[['raider',3,5,'Landfall Hauler 3'],['trooper',3,11,'Landfall Rifle 3']]:[['trooper',3,5,'Masked Trooper 3'],['raider',3,11,'Masked Climber']]}]}},`You wake up, and it's humming. Wilf's got both arms round the wire. His hair's standing straight up. "I'm all right!" he's shouting. "I'm all RIGHT! Do it AGAIN!"`);
  if(w)await tell($,`Voll's sitting against the wall. Rask has come in. He doesn't say anything. He sits down next to him.
   rask: What was she called?
   voll: …Freya.
   rask: Tell me about her.`);else await tell($,`The mask's come off. He's only a man. He looks round for somebody to salute.
   slade: Colonel, I think that you'd better sit down. There's a queue for the washing-up.`);if(f($,'qt-done'))await tell($,`It's quiet enough to hear the Mile from down here. Somebody's got the five chairs out again. The first fiddle's rushing.`);
  await tell($,`tomas: It's holding. Just. But it won't hold from here. It wants somebody at the other end.
   tomas: Captain. It'll take one ship. It'll take her there, and I don't know if it'll take her back.
   Nobody's looking at you. They've all started picking up their bags.`);await $.floor()}},
{f:'a3-done',id:'golane',at:['ship',22,7,'The road to Earth'],goal:'One ship. The Spare Berth\'s at arm six. Take her to Earth.',run:async $=>{if(!await goodbye($,'ac-done','to Secunda'))return false;
  await tell($,`wilf: *Spare Berth*, this is Secunda Control. You're clear for the Earth lane. There's nobody else on it. There hasn't been for… um. Ever, really. Not going that way.
   wilf: I've had a sleep. I'm properly Control now. They voted.
   maren!: Captain. You'll find a kettle in your galley. It's the good one. I'd like it to go somewhere.`);
  const n=[any($,'d1-open'),any($,'d2-open'),any($,'d3-open'),true].filter(Boolean).length;
  await tell($,n>3?`There are ships behind you. You look round, and there are ships. There's a liner, lit from end to end. There's a mail boat. There's something from Ombra, with a tree sticking out of the top.
    una!: We thought we'd come as far as the gate.`:`There are some ships behind you. There aren't as many as there might have been. There's a mail boat, and a very old hospital tug, with a big man standing on the roof of it, waving.
    una!: It's only us. The others are thinking about it.`);
  const hd=top($,8);await tell($,hd==='m'&&`There's one ship that you don't know. It's black, and it's got the marks painted out. You let its captain go, once. He's flashing his lamp. It says, "SORRY." It says it four times.`,
   hd==='s'&&`They're in line. Nobody told them to be. They're all exactly the same distance apart, and nobody's cutting in.`,
   hd==='h'&&`Every one of them's got its log open, on the common channel, for anybody to read. You didn't ask them to. "We thought you'd want it straight," says somebody.`,
   hd==='w'&&`There's one that shouldn't be there at all. It's meant to be in dry dock. It's meant to be in pieces. "We told them it was a parade," says a voice. "We learned it off you."`,
   hd==='p'&&`They're not warships. They're not anything. They're ferries, and tugs, and a thing that used to be a bus. They've all got somebody waving in the window. You think you know every one of them by name.`,
   hd==='d'&&`"You said you'd deliver it," says the radio. "We thought somebody ought to see you to the door."`);
  await tell($,`tomas: It's a hundred and fifty years, for the light. It'll be about eleven days, for us. I'd hold on to something.
   ledger: I should like to note, for the log, that this ship was built to carry cabbages.
   There's a small blue star, dead ahead. It gets bigger.
   It goes on getting bigger, for eleven days.`);
  $.set('ac-done','ch');$.S.port='ch';await $.ui.fx?.('fade');const m=await import('./chicago.js');await m.begin($)}});
// ---------- people with something to say ----------
S3.talk('arrivals','pruett',8,1,0,'Mrs. Pruett','a3-land',chat('xpru',`pruett: I've done two thousand. My wrist's gone.`,`pruett: I stamped a baby. It laughed.`));
S3.talk('long','queue',12,8,1.5,'A man who isn\'t in a queue',['a3-mile','!a3-crack'],chat('xque',`queue: I don't know what to do with my arms.`,`queue: There's a queue over there. I'm trying not to look at it.`));
S3.talk('lanes','wilf',16,10,-1.2,'Wilf, who is Control',['a3-lanes','!a3-coup'],chat('xwil',`wilf: Stand by! …Sorry. It's habit.`,`wilf: I've got you down in the book as "nice".`));
S3.talk('residence','maren',13,2,-.6,'Maren Achterberg, washing up',['a3-page','!a3-session'],chat('xmar',`maren: There are a hundred and forty-one cups. I didn't know I *had* a hundred and forty-one cups.`,`maren: I've put him to bed. He was asleep before I'd found the blanket. He's only forty.`));
S3.talk('meadow','kidr2',12,8,1,'A boy with a clipboard',['a3-school'],chat('xkid',`kidr2: I'm making a list of what we like. I've got "ponies." I've got "not baths."`,`kidr2: I'm called Edmund. I found it on a shed.`));
