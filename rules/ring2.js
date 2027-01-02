// Secunda, second half: a school with ponies, a room full of roads, a door with eleven weeks of milk on it, and a meeting.
import {tell,choose,chat,crew,aboard,known,top} from './kit.js';import {goodbye} from './leave.js';
import {must,join} from './perpetua.js';
import {battle} from './tern2.js';
import {S3} from './ring.js';
const held=$=>$.S.held?.w==='cass';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
S3.chapter({f:'a3-school',id:'kidr',at:['meadow',14,9,'A girl on a pony'],who:[['kidr',15,8,-1],['kidr2',12,8,1],['larka',22,8,-1.5],['pup1',17,10,-1.5],['pup2',11,11,2],['pup3',18,12,-2],['pup4',14,12,2.8]],goal:'You\'ve come up in a field. There\'s grass. There\'s a girl, on a pony.',run:async $=>{
  if(aboard($,'neve'))await must($,'neve','Neve\'s come up beside you. She\'s stopped with one foot still on the ladder.');
  await tell($,`The far side of the ring goes over the top of it like a bridge. It's the most beautiful place you've seen in a year.
   Thirty children, and they've all got red hair.
   neve: Oh.
   kidr: You're not staff.
   kidr2: Name, please? And which number are you?
   neve: Forty. I used to be. I'm Neve.
   The pony's ears have gone back, and all the daisies are leaning over.
   kidr: You can do that? You can just be a different thing?`);
  await tell($,`larka: Children! Indoors! Captain. How lovely. I'm afraid it isn't a visiting day.
   ledger!: I have the ledger from Meliora. "Batch House Four. Ponies, for morale."
   larka: They're happy here. They've got a lake.
   kidr: What's a visiting day?`);
  await choose($,'There are some people coming across the grass. They\'ve got little gray boxes in their hands.',{ask:['"Ask them. They\'re standing right there."',`neve: Who wants to go outside?
     A hand goes up. It's the smallest one there. He has a clipboard over his face.
     kidr2: Is there a form?
     neve: No.
     All of the hands go up.`,{set:'sc-ask',like:['neve',4]}],
    larka:['"Mrs. Lark. You could just go home."',`larka: I… They'd stop my pension.
     larka: I named that one. It wasn't in the budget. I wasn't supposed to name things.
     She puts her keys down on the grass. She's still got her good shoes on.`,{set:'sc-larka',like:['neve',2]}]});
  await battle($,[['enforcer',24,10,'Masked Handler'],['trooper',23,6,'Masked Groom 1'],['trooper',25,13,'Masked Groom 2'],['rogue',20,14,'Masked Catcher'],['spotter',27,8,'Masked Matron'],['gunner',26,5,'Masked Marksman'],['mender',28,11,'Masked School Nurse']],{way:[{q:'They’ve got little gray boxes, and a list of numbers. Thirty children are looking at you to see what you’re going to do.',text:'“Everybody run. In thirty different directions.”',skill:'athletics',dc:20,win:'They’ve waited all their lives for a grown-up to say that.\nIt takes about four minutes. The handler gets one of them as far as the gate, and she bites him, and she goes back for his hat. By the end, the nurse has taken her mask off, and is sitting on the grass being shown how to make a daisy chain.',lose:'They’ve never been told to run before. They form a line, and wait to be told how fast.'},{text:'“Read out the numbers. Go on. And they’ll tell you their names.”',skill:'lore',dc:21,win:'“Fourteen,” says the handler.\nkidr2: It’s going to be *Ptolemy*.\nThe handler gets to nine before he stops. He looks at the box in his hand. He’s got one at home, he says. She’s called Nell. He doesn’t know why he’s telling you.',lose:'He reads them out. They all say “present.” They’ve had a lot of practice.'}],scale:f($,'fo2-list')?.66:.74,goal:{type:'guard',ward:['mender',13,8,'A girl on a pony','kid'],text:'They\'ve come for the children. Keep them off the girl on the pony.'}},`You wake up in long grass. There are thirty children, sitting round in a circle. "He's up," says the one with the clipboard. He ticks something.`);
  if(f($,'fo2-list','fo2-3'))await tell($,`There's a boat coming across it. There are fourteen people in it, and they've all got red hair, and a spade each.
    k11: That's us! There's a list! We've got a list!
    neve: You're late!
    k30: We stopped for chips!`),$.like('neve',2);
  await tell($,`kidr: What do we do now?
   neve: I dunno. You decide. It's horrible. You'll love it.
   The gate at the end of the field has been locked for twenty years. She gives it a kick.`);$.pay(80)}},
{f:'a3-lanes',id:'tank2',at:['lanes',13,8,'A model of everywhere'],who:[['wilf',17,6,-1.2]],goal:'Go through the gate, into the Lane Hall. That\'s where all of the power\'s going.',run:async $=>{
  await tell($,`The room's round, and as big as a cathedral. And in the middle of it, turning, there's everywhere.
   Wires of light go from one to the next. There ought to be forty-one. You can count nineteen.
   While you're looking, one of them goes out.
   wilf: You came! I'm Wilf! I brought you some tea. It's cold. It was hot when I set off.`);
  await tell($,`tomas!: It isn't us. I thought she was closing them. It's all coming from the other end.
   ledger!: Earth is closing the lanes. We knew this. It was on page one.
   tomas!: Look where the power's going. It's all of it, it's the whole city, it's going down one wire. She's holding one of them open.
   One wire's brighter than all of the rest. It goes from the middle, straight out past the edge of the model, and through a hole that's been cut in the wall.
   cass: That's the road to Earth, sir.`);
  await choose($,'It\'s shaking. It\'s like a rope with something heavy on the end of it.',{why:['"She\'s starving a city to keep a door open?"',`ilune!: That's Maren. She never did do things by halves.
     ilune!: And she won't have told anyone. She'll have thought it'd frighten them.`,{set:'la-why',like:['caldis',2]}],
    long:['"How long can it hold?"',`tomas: At this rate? Till the ring comes apart. About three hours.
     tomas!: I could help it. I could move the load about. There's a trick, with the coupling… I'd need to be asked.
     wilf: Um. I'm Control. I could ask you?`,{set:'la-tomas',like:['tomas',3]}]});
  await tell($,`Every speaker on the ring clicks, all at once.
   slade: *The Resident has ordered the last lane to be cut, for the good of all. Lane Hall staff will stand aside.*
   wilf: She hasn't. I'd have it in the book.
   wilf: I'm the Lane Hall staff.
   He's gone and stood in front of the switch. He's holding a teaspoon.`);
  await battle($,[['raider',21,4,'Masked Adept'],['enforcer',22,8,'Masked Order Captain'],['trooper',20,12,'Masked Order Guard 1'],['trooper',23,11,'Masked Order Guard 2'],['gunner',22,3,'Masked Gunner'],['drone',18,3,'Order Drone 1'],['drone',18,13,'Order Drone 2']],{way:[{q:'Wilf’s teaspoon is shaking so hard that it’s ringing.',text:'“Control says stand by. Didn’t you hear Control?”',skill:'deception',dc:21,win:'They’ve been obeying that voice for eleven weeks. They’ve never seen who it belongs to.\nwilf: S-stand by?\nThey stand by. They stand by all the way back to the lift, in step. When the doors shut, one of them’s waving.',lose:'The captain looks at Wilf. He looks at the teaspoon.'},{text:'Cut the lamps over the model, and leave them in the dark with nineteen worlds.',skill:'systems',dc:20,win:'It’s pitch black, and then all the lanes come on, in the air, blue, right through the middle of them. Two of them have never seen it. One says, “That’s Pell. That’s our *house*.”\nThey don’t so much retreat as forget what they came for.',lose:'You’ve turned the ceiling fans on.'}],scale:.64,goal:{type:'leader',who_:'Masked Order Captain',ward:['trooper',14,10,'Wilf','wilf'],text:'Wilf\'s standing in front of the switch, with a teaspoon. Nobody\'s to touch him.'}},`You wake up under Tern. It's going round and round, about a foot above your nose. Wilf's sitting on the switch. He has two black eyes, and he's still got the teaspoon.`);
  await tell($,`wilf: I said "stand by."
   wilf: And they *did*. For about a second.`);$.pay(90)}},
{f:'a3-door',id:'mat',at:['residence',5,7,'A mat, a bell, and eleven weeks of milk'],goal:'There\'s a plain little door, at the back of the Lane Hall. Ring the bell.',run:async $=>{
  if(aboard($,'caldis'))await must($,'caldis','Caldis has straightened his cuffs. He\'s written to her every week for a year. He\'s never seen her kitchen.');
  await tell($,`You'd thought it would be grand. It's a hall, with a bicycle in it.
   Cups on the stairs, and on the piano, each with an inch of cold tea in it.
   maren!: It's open. It's been open for eleven weeks. Nobody ever tried it.`,held($)&&`Cass is at the foot of the stairs, standing at ease. There isn't anybody guarding him. They told him to wait there, so he has.
   cass!: I'm under arrest, sir. I'm not to talk to you. I'm sorry about that.
   cass!: They've had my whistle off me.`);
  await tell($,`She's in the kitchen. She's sitting on the floor, with her back against the oven, because it's warm. Her hair's white, and nobody's brushed it. She has a good coat on, and no shoes.
   maren: You'll be the courier. You're late.
   maren: I've had a man telling people that I'm in charge. I let him. I thought, if they knew nobody was, they'd fight. And then I couldn't think how to come out and say I'd… One leaves it a day. And then it's eleven weeks.`);
  const a=await choose($,'There\'s a letter on the table. It\'s been folded and unfolded so many times that it\'s coming apart.',{sit:['Sit down on the floor.',`You sit. It *is* warm.
     After a while, she moves her feet, so that there's room for somebody else's.
     maren: I used to have such a lot of meetings.`,{set:'ma-kind',like:['moru',3]}],
    cups:['Start washing up the cups.',`caldis: Oh, thank goodness. I'll dry.
     maren: I couldn't think where to start. That's all. I'd look at them. There were so many.`,{set:'ma-kind',like:['caldis',4]}],
    dark:['"Eleven thousand people live in the piece that you turned off."',`maren: Eleven thousand, two hundred and six. I turned it off myself. I went and I stood there. I knew the name of the man who had the shoe shop.
     maren: I *know* what I've done, Captain. I have it written down. Would you like to hear why?`,{set:'ma-hard',like:['juno',2]}]});
  await tell($,`A man's coming down the stairs. He has a tidy beard, and a pistol, and he's holding it the way you'd hold an umbrella.
   slade: Resident. You aren't well. Go upstairs, please.
   maren: Julian. Is that my stamp?
   slade: You were on the floor. The air still had to go somewhere. I decided where.
     you: Nobody asked you to.
     slade: No. I did notice that.
   slade: I've read your letter. I read it before you did. I know what's at the other end of that lane. So it's to be cut, tonight, and in a year or so nobody here will remember that there was a choice.`);
  const b=await choose($,'He isn\'t shaking. He looks as if he\'s slept very well.',{gun:['"How many did you decide about, Julian?"','',{skill:'insight',dc:f($,'ma-kind')?20:23,win:`slade: Six. On the first night. It's meant to be six hundred, for a section that size. I was rather proud of it.
     Behind him, on the stairs, two of the masks have looked at one another.
     "He told us it was empty, sir," says one of them. And they go back up, quite quietly, and you hear the street door.
     slade: I'll want their names.`,lose:`slade: I don't keep that. It isn't useful.`,won:'sl-doubt'}],
    bluff:['"You\'ve left the catch on."',`He doesn't look down. Neve's already got it out of his hand.
     slade: Keep it. I've never fired one. I have people.`,{if:known($,'w'),tag:'Known for being shrewd',lean:'w2',set:'sl-doubt',like:['neve',2]}],
    maren:['Look at her. "It\'s your house."',`maren: That's enough, now, Julian.
     It's an ordinary voice. She must have used it on a great many people.
     slade: No, Resident. I don't believe that it is.`,{set:'sl-heard',like:['caldis',2]}]});
  await tell($,`slade: Colonel. The Resident's to be kept comfortable. The others aren't.`,held($)&&`cass!: Sir. That isn't a lawful order, sir.
   slade: You're under arrest, Patrolman.
   cass!: Yes, sir. I'll go back to it afterward.
   He's come and stood next to you. He's done up his top button.`);
  if(held($)){$.set('cs-back');await $.free()}
  await battle($,[['rogue',18,4,'Masked Colonel'],['enforcer',20,8,'Masked Breaker'],['trooper',19,11,'Masked Trooper 1'],['gunner',21,3,'Masked Gunner'],['raider',16,12,'Masked Climber'],['mender',21,11,'Masked Medic'],['burner',17,8,'Masked Burner']],{scale:f($,'sl-doubt')?.64:.72,goal:{type:"leader",text:"The Colonel’s the only one with orders. Put him down, and nobody will know what to do."}},`You wake up on a kitchen floor, with a tea cozy under your head. She's bathing your forehead with something. "I'd a great deal of it," she says.`);
  await tell($,`The back door's open. The bicycle's gone.
   ${f($,'ma-kind')?`maren: He's got my stamp. He'll have the whole of the Lane Hall, with that.`:`maren: That's my stamp he's got. He can sign for the Lane Hall, with that.`}
   maren: He won't stop, Captain. I picked him because he never leaves a thing half done.`);
  if(f($,'cs-back'))await tell($,`cass!: Ma'am. I'm absent from Post Eleven. I was arrested for it this afternoon, and I've walked off from that as well. I'd like to report it to somebody.
   maren: Were you relieved?
   cass!: Not properly, ma'am. Nobody came. I left my cap on the hook.
   maren: Then I relieve you. Properly. I'm sorry that it's so late. He's got my stamp.
   She writes it on the back of a milk bill. He reads it twice, and he puts it in his top pocket, and he does up the button.
   cass!: Thank you, ma'am. That was all that it wanted.
   He doesn't get his whistle back. Nobody knows which of them had it.`);
  await tell($,`maren: Well. You'd better have it. It was always for you, really. It says so on the front.
     you: Do you know what's in it?
   maren: I'd put the kettle on first.`)}},
{f:'a3-page',id:'page2',at:['residence',12,4,'Page two of two'],who:[['maren',13,2,-.6]],goal:'It\'s on the kitchen table. Read it.',run:async $=>{
  await tell($,`Everybody's come in, and there aren't enough chairs. Una's on the coal scuttle.
   ledger!: May I?
   ledger!: "Page two of two. We expect that you've read the first, and that you're angry. You'd be right to be.
   ledger!: "We said that we were closing the roads. We didn't say why, because we were ashamed.
   ledger!: "We're running out of air.`);
  await tell($,`ledger!: "The sea stopped making it. It was ours, and it was free, and it was so very big. We've known for sixty years. There are four billion of us, and there are pumps, and they're old, and we don't really know how they work.
   ledger!: "If we left the roads open, then everybody'd run. You'd have had a billion people at your doors, and you've barely enough for your own. You kept a law for us. *Whoever's out there, you let them in.* We couldn't ask you to keep that one. It would have killed you.
   ledger!: "So we're shutting ourselves in. It seemed the decent thing.
   ledger!: "This isn't an order. We don't have any more of those. If you've ever got anything to spare, then we're where we always were. We're on the lake. We'll keep a light on.
   ledger!: "Chicago. Soon."`);
  await choose($,'Ledger folds it, along the old crease. It\'s a small kitchen, and all that you can hear is the tap.',{again:['"Read me the last bit again."',`ledger!: "We're where we always were. We're on the lake. We'll keep a light on."
     He doesn't need to look at it.`],when:['"How old is it?"',`maren: Eleven weeks. It came with the ordinary post. It was underneath a seed catalog.`],quiet:['Don\'t say anything.',`Under the table, somebody\'s hand has found somebody else\'s.`]});
  await tell($,`Una gets up, and turns the tap off.
   juno!: They were dying, and they said it was the weather.
   neve!: They could've asked. Why didn't they just —
   tomas!: You don't, though. You think you'll get it fixed first, and then you'll mention it. I've done it with a boiler.
   neve!: It's a planet, Tomas.
   tomas!: It was quite a big boiler.
   caldis!: Four billion people sat down and wrote us an apology for the noise. I never met one with manners like that.
   maren: I read that, and I turned the city off, and I put it all into the one lane. But I can hold the door.
   maren: I've been holding it ever since. I don't know what I'm holding it for.
     you: Does anybody ever call?
   maren: There's a Miss Whitcombe, who rings me up. From that end. She only ever wants to know how wide the lane is.`);
  await(await import('./deepen.js')).was($);
  await choose($,'Every one of them\'s looking at the letter. Nobody\'s looking at one another.',{know:['"\'We don\'t really know how they work.\' But we do."',`tomas!: We do. We've had two hundred years of it. There isn't a breath in the Hyades that somebody didn't make.
     farid!: There are thirty sorts of leaf…
     una: We have the warm water.
     tomas: They don't need a fleet. They need a plumber.`,{set:'pg-know',like:['tomas',4]}],
    law:['"It\'s the oldest law. It doesn\'t say *who*."',`moru!: No. It does not say.
     moru!: It is only ever one question. *Are they hungry?*
     anselm!: Four billion bowls.`,{set:'pg-law',like:['moru',4]}],
    risk:['"It could finish us as well."',`caldis!: It could. I'd like it to be said. If we send what we've got, then there are people here who'll go without it.
     maren: Thank you. I've been waiting for eleven weeks for somebody else to say that out loud.`,{set:'pg-risk',like:['caldis',2]}]});
  await tell($,`maren: They'll have to be told. All of them. In there.
   She's looking at the door.
   maren: I haven't got any shoes on.`);if(aboard($,'moru'))await tell($,`moru!: Mine are too big. But they are warm.`)}},
// ---------- the night before ----------
{f:'a3-eve',id:'juno3',at:['ship',14,8,'Supper'],who:[['ilune',17,7,-1.5],['maren',10,6,1],['frankie',18,8,-1.5]],goal:'The Assembly will open at first bell. It\'s been a long day. Go back to the Spare Berth.',run:async $=>{
  await tell($,`Tomas has asked everybody to sit down at the long table, at the same time. He's had to put a plank on the end.
   maren: Do you do this every night?
   neve: When there's food.
   caldis: And, with a good deal more conversation, when there isn't. Would you pass the — no, the other — thank you.`,f($,'fr-aboard')&&`Frankie's at the end, next to the door.
   frankie: It's better food than I'd been told.
   juno: Who told you?
   frankie: Nobody. I'd just hoped.`);
  await tell($,`juno: All right. Is somebody going to say it, or am I?
   ledger: I had been waiting for a suitable gap.
   juno: They'll shout. You know they will: Vane, and Maddox, and that lot with the drum. And then they'll run out, and it'll go quiet, and three thousand people are going to turn round and look at you. So what are you going to say?
   caldis: One might let the poor creature finish its —
   juno: No, one mightn't. I want to know. I've got to stand next to it.
   moru: I am thinking that the Captain does not know.
   She's helping herself to the last potato.
   moru: I am thinking that this is why they will be looking.`);
  await choose($,'Nine faces, and a sheep.',{you:['"What would you say?"',`juno: Me? My dad paid for his air till the day he ran out of it. And the man who was selling it to him was sorry. They're always sorry.
     juno: I'd say, whoever's got hold of it, we've all got to be able to get our hands on it as well. That's what I'd say.
     tomas: I'd vote for her.`,{set:'ev-juno',like:['juno',4]}],
    scared:['"I don\'t know. I\'m frightened."',`Nobody laughs.
     cass: So am I, sir.
     neve: So am I. I'm always frightened. I thought it was just the hair.
     moru: I am sixty years frightened. You put your boots on. It comes with you. It is quite small, once it is outside.`,{set:'ev-true',like:['cass',3]}],
    thanks:['"I\'d say I\'d had a good crew."',`caldis: Now look what you've done. Tomas is leaking.
     tomas: It's the onions.
     neve: There aren't any —
     juno: Neve. It's the onions.`,{set:'ev-thanks',like:['tomas',3]}]});
  await tell($,`Much later, when it's dark, you hear somebody on the stairs. They've stopped outside your cabin. They don't knock.
   It's only Ledger, going round, looking in at every door, and counting.
   ledger: Eleven. All present.
   ledger: I do it every night. I find that I sleep better. I do not sleep. But I find that I do it better.`);$.rest(true)}},
// ---------- the Assembly ----------
{f:'a3-session',id:'speaker',at:['chamber',14,8,'The floor of the Assembly'],who:[['speaker',14,5,0],['maren',11,6,.5],['drayman',22,8,-1.5],['voll',21,11,-2],['una',7,9,1.5],['nasrin',6,11,1.6],['vane',18,4,-.4]],goal:'It\'s first bell. Go up the front steps, and into the Assembly.',run:async $=>{
  await tell($,`Nobody's been in since the spring, except for a pigeon.
   Three thousand, on the stairs and up in the lights. Mrs. Pruett's on the door, stamping hands.
   speaker: Order! Has anyone seen the bell?
   Moru holds something out. It's small, and it's cracked. It used to be the Amity's.
   *Ting.*
   It goes quiet all the way up to the roof.`);
  await tell($,`maren: My name's Maren. I'm the Resident. I've been on the floor.
   They laugh, sort of.
   maren: I had a letter, and I hid it, because I thought you'd be frightened. I'm going to read it now. And then I'm going to sit down, and I don't think I shall get up again. Not in that chair.`);
  await tell($,`voll: They cut us loose! Then we're free! There's nothing to hold us!
   drayman: There's nothing to feed you, either. One charter. One price. I can have the lights on by Monday.
   vane: There's a flag. It could mean something again, if it told the truth. I'd carry it.
   una: Or we could just do it ourselves. Nineteen worlds, and a room. And a kettle.
   And then it's everybody. They're standing on the seats. Somebody's thrown a hymn book.
   speaker: Hands! We'll have hands! All those in favor! *What* are we in favor of?`);
  await tell($,`Half of them have put up both.
   ledger!: I make it one thousand, four hundred. And something.
   He's never said "and something" in his life.
   ledger!: I am sorry. I find that I am rather slow.
   juno!: Captain. Look up.
   There's a row of fans, right up in the roof. The pigeon's sitting on one of them. It isn't going round.
   juno!: This room's been shut since the spring, and nobody's told the air that we were coming. That's three thousand people, for twenty minutes. We've got about ten. And there's two doors.`);
  const a=await choose($,'If you say it wrong, three thousand people are going to run at two doors.',{league:['"Una! Nasrin! You know your own people. Take them out, a world at a time."',`una: *Skerry!* On your feet! Smallest first!
     nasrin: Ombra! You heard her! Jude, put that down!
     It goes up through the seats, in nineteen different voices, and there isn't anybody in charge of it. Kestrel's got hold of Halfway's coats. They meet in the doorway, and it all stops.
     "After you."
     "No, no. After *you*."
     una: Oh, for heaven's sake. *Both!*`,{set:'end-league',like:['tomas',3]}],
    reform:['"Commander Vane! Put your people on the doors. And tell everybody the truth."',`He gets up on a chair. He has his cap under his arm.
     vane: The air in here is bad. It'll take us eight minutes to get everybody out, and we've got ten. If you'd like to know how I know that, I'll tell you outside.
     It's what he's like, and they believe him. There's a line of blue coats down each stair, holding hands, so that nobody goes over the edge. Some of them can't be twenty.
     They're the last ones out. Cass is the very last.
     cass!: All clear, sir. I looked under the seats.`,{set:'end-reform',like:['cass',4]}],
    charter:['"Maddox! They\'re your fans! How long, and how much?"',`drayman: Four minutes. Two, if nobody asks me for a receipt!
     juno!: I'm asking!
     She's already got her shoes off. She goes up the lighting ladder in her stockings, at sixty, with a wrench in her teeth and the key round her neck. There's a bang, and a lot of feathers.
     And then it comes down on you, cold, like somebody opening a window on the sea.
     juno!: And you publish what it cost. All of it. And there's a cap. And if anybody's air ever gets cut off, then it's yours that goes first.
     drayman: I'm up a *ladder*, Abara!
     juno!: Yeah. Say yes.`,{set:'end-charter',like:['juno',2]}],
    none:['"Everybody look after whoever\'s next to you! Now! Go!"',`They do. It isn't tidy. There's a miner with a duchess over his shoulder. There's a man from Landfall carrying one of Maddox's clerks, and telling him what he thinks of him, all the way down.
     It takes nearly all of the ten minutes. Eleven people faint, and all eleven of them wake up outside, on somebody's coat.
     Voll went back in twice. They weren't his.`,{set:'end-none',like:['neve',1]}]});
  await $.move('long',28,2);
  await tell($,`Three thousand people are sitting on the front steps of the Assembly, in the sun, with their collars undone. Somebody's handing round water, in a hat.
   speaker: We never finished the vote.
   Nobody says anything. They're looking at whose coat they've got.`,
   a.id==='league'?`maren: Didn't we?
     una: I'm not chairing it. I'm seventy. It can go round. Nasrin can have it first.
     nasrin: I can have *what?*`:a.id==='reform'?`maren: Commander? Could you do that again on Monday? All of it. The chair as well.
     vane: I'd want every world to have a key. And I'd want somebody to come round every week, and see that nobody's sitting on the floor.
     cass!: There could be tea, sir. It could go in the oath.`:a.id==='charter'?`drayman: A cap. An *inspector*. You're a wicked woman, Abara.
     juno!: You got it going in two minutes. I timed you. You could have done that for Kestrel.
     Maddox's looking at her feet. There's a hole in one of her stockings.
     drayman: Give me the pen.`:`voll: That's it, then. No flag. No charter. That's what we *said!*
     It's the only cheer. It goes up, and it comes down again. He looks round to see who else was in it.
     una: Well. It's an answer. It's a lonely one. I'd still come if you rang.`);
  await tell($,`Mrs. Pruett's found the back of an old seating plan. It goes along the bottom step, and then up to the next one. It takes most of the afternoon. People keep losing the pencil.
   ledger: One thousand, nine hundred and forty names. I have also got a feather.`);
  await tell($,`Somebody's come along the Parade, and stopped at the bottom of the steps. It's Clemency Hart.
   Una takes her hat off the step next to her.
   una: There's a place here, love. We've been keeping it.
   hart: That is kind. No, thank you. I won't.
   una: You'd not have to say anything. You'd only have to sit.
   hart: But then I'd be somebody who left six hundred beds empty. And if I don't, it was only the timetable.
   hart: I do hope that you all get on.
   Una looks at the hat for a bit. She puts it back on the step.`);
  await tell($,`pruett: I've stamped three thousand and one hands, dear. I've counted three thousand of them out.`);$.pay(120)}},
{f:'a3-coup',id:'switch',at:['lanes',13,8,'Secretary Slade, at the wire'],who:[['slade',18,7,-1.5],['wilf',16,10,-1.2],['maren',17,12,-2.2],['voll',20,9,-1.6,0,$=>any($,'end-reform','end-charter')],['rask',24,8,-1.5,0,$=>any($,'end-reform','end-charter')]],goal:'All the lights have dipped. Somebody\'s in the Lane Hall. Run!',run:async $=>{
  const w=any($,'end-reform','end-charter');
  await tell($,`It's Slade. He's still got his good gray suit on. There isn't a crease in it.
   slade: Captain. I'm told that you didn't finish the vote. I'd stayed for it. It got very quiet in there.`);
  if(w)await tell($,`He hasn't come by himself. Voll's next to him, with twenty of Landfall, and a cutting torch. He's crying.
   voll: You voted for them! They let Corrigan go! They let my girl go dark, and you signed it!
     you: I did. I'm sorry about your girl.
   slade: Captain Voll wants somebody to be sorry. I only want it cut. It comes to the same thing.`);
  else await tell($,`He's got fifty of the masked behind him, and Dray's own guards as well. Somebody's carrying the torch for him.
   slade: Nineteen worlds, and a room. And tomorrow there'll be four billion more at the door, and you'll have a vote on that as well. I'd sooner it was done tonight.`,f($,'uc-stop')?`He goes over to the slot in the wall, where the orders come out. He waits. Nothing does.
   "Have we got the slip, sir?" says somebody, at the back. "Only there's always been a slip."
   You hear a good many boots, going quietly back down the stairs.`:`He has a slip of paper. He holds it up, so that everybody can see the stamp. It says CUT FINAL LANE.
   maren!: That's my name on it. I never signed that!
   slade: No, Resident. You were on the floor.`);
  await choose($,'The torch is already on the wire. It\'s going from white to red.',{run:['Go straight at them.',`You haven't got a plan. It's quite restful.`,{like:['juno',2]}],
    three:['"I\'m going to count to three."',`You say one.
     It's got about, you see. It's been to six worlds, and it has a bit bigger on each of them.
     You haven't said two yet, and there are four of them sitting on the floor with their hands on their heads.`,{if:known($,'s'),tag:'Known for being strict',lean:'s2',set:'cu-half',like:['juno',2]}],
    talk:['"Look up. Look at what you\'re cutting."','',{skill:'science',dc:23,win:`There's a small blue ball, right out at the end of the wire. It has a light on, on one side of it.
     Three or four of them have put their guns down. They look as though they'd only just woken up.`,lose:`It's pretty. It doesn't make any difference.`,won:'cu-half'}]});
  const s=(f($,'cu-half')?.6:.68)-(!w&&f($,'uc-stop')?.05:0);
  await battle($,w?[['enforcer',21,8,'Landfall Captain Voll'],['raider',20,4,'Landfall Hauler 1'],['raider',22,12,'Landfall Hauler 2'],['trooper',23,6,'Landfall Rifle 1'],['trooper',19,13,'Landfall Rifle 2'],['burner',22,4,'Landfall Welder'],['mender',24,10,'Landfall Medic']]:[['rogue',21,8,'Masked Colonel'],['enforcer',20,4,'Masked Breaker'],['trooper',22,12,'Masked Trooper 1'],['trooper',23,6,'Masked Trooper 2'],['gunner',19,13,'Masked Gunner'],['spotter',22,4,'Masked Spotter'],['mender',24,10,'Masked Medic']],
   {scale:w?s*.8:s,goal:{type:'leader',ward:['trooper',14,10,'Wilf','wilf'],text:'Wilf\'s holding the wire together with his hands. Keep him up, and put whoever\'s in charge down.',waves:[{at:3,foes:w?[['raider',3,5,'Landfall Hauler 3'],['trooper',3,11,'Landfall Rifle 3']]:[['trooper',3,5,'Masked Trooper 3'],['raider',3,11,'Masked Climber']]}]}},`Wilf's got both arms round the wire. His hair's standing straight up. "I'm all right!" he's shouting. "I'm all RIGHT! Do it AGAIN!"`);
  if(w)await tell($,`Voll's sitting against the wall. Rask has come in. He sits down next to him.
   rask: What was she called?
   voll: …Freya.
   rask: Tell me about her.`);else await tell($,`The mask's come off the colonel. He's only a man.`);
  await tell($,`Slade's still on his feet, with blood in his beard. He's picked up the torch himself. He holds it badly, but he's got it against the wire.
   slade: You can't feed them and us. I've done it every way that there is. I'd have been so glad to be wrong.`);
  await choose($,'There\'s nobody left to hold it for him. He\'s doing it with his own two hands.',{hand:['Hold out your hand.',`He looks at it. He does look.
     slade: No, thank you.`,{lean:'m1',like:['moru',2]}],
    sum:['"You left something out of the sum."',`slade: What?
     "People share."
     slade: That isn't a number, Captain.`,{lean:'h1',like:['ledger',2]}],
    run:['Run at him.',`It's twelve yards. You get to about nine.`,{lean:'s1',like:['juno',2]}]});
  await $.ui.fx?.('quake');await tell($,`He leans on it with all of his weight.
   There's a whole city going down that wire. It comes back up the torch, and it goes through him, and every lamp in the Hall turns white. When you can see again, he's on the floor, and he isn't getting up.
   He's cut a third of the way through.
   wilf: …Stand by.
   He says it quietly. He doesn't say it to anybody.
   maren!: He used to alphabetize the biscuits.
   Nobody laughs. She's got down on the floor next to him. She's doing up his button.${aboard($,'moru')?`
   moru: He is not asking for anything. I am sitting with him anyway.`:''}`);if(f($,'qt-done'))await tell($,`It's quiet enough to hear the Parade from down here.`);
  await tell($,`tomas: It's holding. What's left of it. But it won't hold from here. It wants somebody at the other end.
   tomas: Captain. It'll take one ship. It'll take her there, and I don't know if it'll take her back.
   They've all started picking up their bags.`);await $.floor()}},
{f:'a3-done',id:'golane',at:['ship',22,7,'The road to Earth'],goal:'One ship. The Spare Berth\'s at arm six. Take her to Earth.',run:async $=>{if(!await goodbye($,'ac-done','to Secunda'))return false;
  await tell($,`wilf: *Spare Berth*, this is Secunda Control. You're clear for the Earth lane. There's nobody else on it.
   wilf: I've had a sleep. I'm properly Control now. They voted.
   maren!: Captain. You'll find a kettle in your galley. I'd like it to go somewhere.`);
  const n=[any($,'d1-open'),any($,'d2-open'),any($,'d3-open'),true].filter(Boolean).length;
  await tell($,n>3?`A liner, lit from end to end. A mail boat.
    una!: We thought we'd come as far as the gate.`:`There aren't as many as there might have been. There's a mail boat, and an old hospital tug, with a big man standing on the roof of it, waving.
    una!: It's only us. The others are thinking about it.`);
  const hd=top($,8);await tell($,hd==='m'&&`One ship, you don't know. It's black, with the marks painted out. You let its captain go, once. He's flashing his lamp. It says, "SORRY."`,
   hd==='s'&&`They're all exactly the same distance apart, and nobody's cutting in.`,
   hd==='h'&&`Every one of them's got its log open, on the common channel, for anybody to read. "We thought you'd want it straight," says somebody.`,
   hd==='w'&&`There's one that shouldn't be there at all. It's meant to be in dry dock. "We told them it was a parade," says a voice. "We learned it off you."`,
   hd==='p'&&`They're ferries, and tugs, and a thing that used to be a bus. There's a face at every window, and most of them are waving. You think you know every one of them by name.`,
   hd==='d'&&`"You said you'd deliver it," says the radio. "We thought somebody ought to see you to the door."`);
  await tell($,`tomas: It's a hundred and fifty years, for the light. It'll be about eleven days, for us. I'd hold on to something.
   There's a small blue star, dead ahead.
   It goes on getting bigger, for eleven days.`);
  $.set('ac-done','ch');$.S.port='ch';await $.ui.fx?.('fade');const m=await import('./chicago.js');await m.begin($)}});
// ---------- people with something to say ----------
S3.talk('arrivals','pruett',8,1,0,'Mrs. Pruett','a3-land',chat('xpru',`pruett: I've done two thousand. My wrist's gone.`,`pruett: I stamped a baby. It laughed.`));
S3.talk('long','queue',12,8,1.5,'A man who isn\'t in a queue',['a3-mile','!a3-crack'],chat('xque',`queue: I don't know what to do with my arms.`,`queue: There's a queue over there. I'm trying not to look at it.`));
S3.talk('lanes','wilf',16,10,-1.2,'Wilf, who is Control',['a3-lanes','!a3-coup'],chat('xwil',`wilf: Stand by! Sorry. It's habit.`,`wilf: I've got you down in the book as "nice".`));
S3.talk('residence','maren',13,2,-.6,'Maren Achterberg, washing up',['a3-page','!a3-session'],chat('xmar',`maren: There are a hundred and forty-one cups. I didn't know I *had* a hundred and forty-one cups.`,`maren: He's not been back for his coat. He's had the same one for years. I sewed that button on.`));
S3.talk('meadow','kidr2',12,8,1,'A boy with a clipboard',['a3-school'],chat('xkid',`kidr2: I'm making a list of what we like. I've got "ponies." I've got "not baths."`,`kidr2: I'm called Edmund. I found it on a shed.`));
