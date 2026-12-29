// Act 3, first half: Secunda. A ring in the sky with the whole Protectorate in it, and nobody in charge.
import {World,tell,choose,chat,crew,aboard} from './kit.js';
import {must} from './perpetua.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
export const S3=new World('ring',$=>f($,'ac'));
S3.cast({maren:['Maren Achterberg, Resident','maren'],wilf:['Wilf, who is Control','wilf'],pruett:['Mrs. Pruett, of Customs','pruett'],slade:['Secretary Slade','slade'],guardr:['An order guard','trooper'],queue:['A man who\'s been in this queue since Tuesday','walk1'],queue2:['A woman with a cello','walk2'],kidr:['A girl on a pony','kid'],kidr2:['A boy with a clipboard','bootboy'],voll:['Captain Voll of Landfall','landboss'],drayman:['Overseer Rusk','rusk'],speaker:['The Speaker, who has lost her bell','quist'],pup1:['A boy with a kite','bootboy'],pup2:['A girl up a tree','kid'],pup3:['A boy who bites','benny'],pup4:['A girl with a frog','kid'],earth:['The second page',null],crowdr:['Everybody',null],halb:['Captain Halloran','halloran'],flora:['Flora Bly, a pilot','walk4']});
const D=(...a)=>S3.door(...a);
D('ship','arrivals',20,2,'Out onto Secunda',[2,8],'a3-call');D('arrivals','ship',0,8,'Your ship',[20,2]);
D('arrivals','long',29,7,'The Long Mile',[1,7],'a3-land',$=>tell($,`The barrier's got a slot in it. The queue for the slot goes round twice.`));D('long','arrivals',0,7,'Arrivals',[28,7]);
D('long','spine',6,14,'A hatch marked STAFF',[1,6],'a3-crack',$=>tell($,`It says STAFF. It says it in quite a firm sort of way.`));D('spine','long',0,6,'Back to the Mile',[6,13]);
D('spine','meadow',33,6,'Daylight',[1,8],'a3-d3',$=>tell($,`A bulkhead's come down across the way. There's frost on it.`));D('meadow','spine',0,8,'Down into the spine',[32,6]);
D('meadow','lanes',31,8,'The Lane Hall',[1,8],'a3-school',$=>tell($,`The gate's locked. There's a sign. "PUPILS ARE REMINDED THAT THERE IS NOTHING OUT HERE."`));D('lanes','meadow',0,8,'The Meadow',[30,8]);
D('lanes','residence',25,7,'The Residency',[1,7],'a3-lanes',$=>tell($,`It's a very plain door. There's a bell, and a mat. There's eleven weeks of milk on it.`));D('residence','lanes',0,7,'The Lane Hall',[24,7]);
D('lanes','chamber',13,15,'The Assembly',[2,9],'a3-page');D('chamber','lanes',1,9,'The Lane Hall',[13,14]);
D('long','chamber',28,0,'The Assembly, by the front steps',[14,14],'a3-page');D('chamber','long',14,15,'The Long Mile',[28,1],'a3-page');

// ---------- one: the harbor ----------
S3.chapter({f:'a3-call',at:['ship',22,7,'Nobody, on every channel'],goal:'Nine days out from Brendan\'s Rest. That\'s Secunda, ahead. Call them up.',run:async $=>{if($.S.level<18)await $.level(18);
  await tell($,`It's a wheel. It's ten miles across, and it turns once in three minutes, and it's got a city on the inside of the rim. It used to be lit from end to end. There's a piece of it, like a slice of cake, that's dark.
   cass: That's Secunda, sir. I was sworn in there. There was a band.
   ilune: Don't look at the lights. Look at the docks.
   There are five fleets in there. They're nose to nose, like cats on a wall.
   ilune: Dray. Meliora. Landfall, and they've got guns run out. House Annath, looking expensive. And Vane, in the middle, holding them all apart with his elbows.
   ledger: Nobody appears to be in charge.`);
  await tell($,`You try the harbor. There's a click. There's somebody breathing.
   wilf: Um. Secunda Control?
   wilf: Is that… You're not in a fleet, are you?
   juno: We've got a sheep. Does that count?
   wilf: Oh, thank goodness. I'm Wilf. I'm Control. I'm not supposed to be. I do the teas. But Mr. Hallam went home on Monday, and then Miss Abiola went to look for him, and there's got to be somebody, hasn't there? So I've been saying "stand by" to everyone. I've been saying it for three days.`);
  await choose($,'He sounds younger than Cass. He sounds as though he\'s been crying, and has now stopped, because there was a call.',{good:['"You\'re doing it right, Wilf. That\'s all that it is."',`wilf: Is it? Really?
     wilf: *Spare Berth*, you're clear for arm six. Mind the bit that's come off.`,{set:'wi-good',like:['cass',2]}],
    sleep:['"When did you last sleep?"',`wilf: There's a chair.
     tomas: Son, I'm an engineer. I'm going to sit up with you on this channel until we're docked. You just say what you see.
     wilf: …I see a sheep.`,{set:'wi-good',like:['tomas',2]}],
    who:['"Who\'s giving the orders?"',`wilf: Everybody. That's sort of the trouble.
     wilf: The Resident's shut her door. It's been eleven weeks. There's a Secretary Slade, and he comes on and reads things out. They're signed by her. I don't think she knows.`,{set:'wi-slade',like:['ledger',1]}]});
  $.goal('Dock at arm six, and find out who\'s running Secunda.')}},
// ---------- two: customs ----------
{f:'a3-land',id:'pruett',at:['arrivals',8,2,'A lady with a rubber stamp'],who:[['pruett',8,1,0],['queue',7,4,2.8],['queue2',11,4,3]],goal:'Get through Arrivals. There seems to be a queue.',run:async $=>{
  await tell($,`There are four thousand people in here. They've been in here so long that there are streets. Somebody's put up a washing line between two flags.
   At the far end, there's one counter open. There's a lady at it. She's got a cardigan, and a stamp, and a small sign that says HAVE YOUR ELEVENS READY.
   pruett: Form eleven?
   queue: There aren't any form elevens. They ran out days ago.
   pruett: Then I can't stamp it, can I, dear? Next.`);
  await tell($,`pruett: Name of vessel? Nature of business?
   neve: Saving everyone?
   pruett: Is that commercial or private?`);
  const a=await choose($,'There are four thousand people behind you. They\'ve all stopped to hear how you do it.',{kind:['"What happens if you just stamp it?"','',{skill:'persuasion',dc:20,win:`She thinks about it. You can see nobody's ever asked.
     pruett: Well, I suppose they'd go in.
     pruett: I've been here for thirty-one years. I've been so careful. I thought that if I did it all properly, then somebody'd come.
     She picks up the stamp. She stamps your hand. She looks at it. She stamps the man behind you.`,lose:`pruett: I'd be in dreadful trouble.
     pruett: …Who with, though? I haven't seen a supervisor since August.
     It takes a minute to go in. Then she gets up on the counter, in her sensible shoes, and she says, "NEXT!" to everybody at once.`,set:'pr-kind',like:['juno',2]}],
    form:['Ledger clears his throat. "I have a form eleven."',`ledger: I have nine hundred. I print them. I find them soothing.
     It's the most beautiful sound anybody's heard since Tuesday. It goes *chunk*. It goes *chunk, chunk, chunk*.
     pruett: Oh, he's lovely. Is he spoken for?`,{if:aboard($,'ledger'),set:'pr-form',like:['ledger',3]}],
    push:['Lift the barrier. Hold it up.',`You put your shoulder under it. It's quite heavy. And then it isn't, because there's a man next to you, and a woman with a cello.
     pruett: You can't do that! There's a procedure!
     pruett: …Mind the step. It's worn.`,{set:'pr-push',like:['neve',2]}]});
  await tell($,`They don't run. They pick up their bags. They take down the washing. They go past her, one after another, and every one of them says, "Thank you."
   pruett: They never used to say that.`);$.pay(100)}},
{f:'a3-soup',id:'anselm',at:['arrivals',20,12,'A smell of leeks'],who:[['anselm',20,13,3],['vance',23,12,-1.2]],goal:'There\'s somebody you know, over by the wall. He\'s got a pot.',run:async $=>{
  await tell($,`anselm: Ah! *Grüezi!* You are thinner. Sit.
   He was on Kestrel, and then he was on Brendan's Rest, and now he's here. He hasn't got a ship. You've never quite got to the bottom of it.
   anselm: I came on Sunday. There were people. There was a tap. One begins.
   vance: He's feeding nine hundred. On leeks. I've gone over the sums. It doesn't work.
   anselm: No. It is a great nuisance.`);
  await tell($,`anselm: So. I will tell you what I have been told, in the queue. It is the best newspaper.
   anselm: The air is on half. The heat is on half. The dark piece, there, is where eleven thousand people used to live, and they turned it off to save power. And the power, it goes to one room. It goes to the Lane Hall. She is building something, or she is stopping something.
   anselm: And everyone in this ring thinks that somebody else is about to shoot.
   There's a noise. You feel it in your feet. It's long, and it's low.
   anselm: And there is that.`);
  await choose($,'Tomas has got down on his hands and knees. He\'s put his ear on the floor.',{what:['"Tomas?"',`tomas: She's cracked. The ring is. She's turning too fast for what's holding her together, and they've taken the power off the dampers.
     tomas: I'd say… I don't like to say. Hours.
     anselm: Then I will do a second pot.`,{like:['tomas',2]}],
    help:['"What do you need?"',`anselm: Bowls. Always, it is bowls.
     anselm: And somebody to go and knock on her door. I have been, twice. I sang. I think that she turned the radio up.`,{like:['moru',1]}],
    side:['"Whose side are you on, Brother?"',`anselm: Hm! The side with the tap.
     anselm: There are Dray men in this queue, and there are Landfall. They have the same cough. If one of them were to take the bowl from another, then I should have something to say about it, and I should say it quite loudly. But I should still fill it up.`,{like:['moru',1]}]});$.rest(true)}},
// ---------- three: Thursday ----------
{f:'a3-mile',at:['long',14,7,'It\'s Thursday. There\'s a riot.'],who:[['guardr',17,6,-1.5],['queue',12,8,1.5],['queue2',12,6,1.5]],goal:'Go up the Long Mile. It\'s Thursday, so there\'s a riot.',run:async $=>{
  await tell($,`It's the longest street in the Hyades. It goes up, in front of you, and it keeps on going up, until it's over your head. There are shops. They're shut. There are trees in tubs.
   Two thousand people are on one side of it, and forty guards are on the other. They've all got the same gray look, round the mouth. It's what half air does.
   slade: *This is Secretary Slade, for the Resident. The assembly is unlawful. The ration is sufficient. Please disperse, and breathe normally.*
   neve: Breathe normally?`);
  await tell($,`queue: We do this every week. We shout, and they push, and somebody gets hit with a bin. And then we all go home.
   queue: It's different today. They've been given guns.
   There's a woman lying in the road, with somebody's coat under her head. There's a boy next to her, and he's asking everybody who goes past if they're a doctor.
   The guard at the front's got his visor up. His hands are shaking. He's got an "8" on his collar.
   "It just went off," he's saying. "It just went."`,aboard($,'moru')&&`moru: Let me see.
   She's down on her knees before anybody can stop her. Forty guns come round, and she doesn't look up.
   moru: It is the shoulder. She will keep it. Somebody is going to hold this, please, and *press*.`);
  const a=await choose($,'Somebody\'s picked up a bin.',{between:['Go and stand in the middle.','',{skill:'persuasion',dc:22,win:`You don't say anything. You just walk out, and you stop, and you sit down on the ground.
     It's quiet.
     Then a woman comes and sits down as well. She's got a cello. She thinks about it, and she gets it out.
     The guard's lip is going. "I know that one," he says.`,lose:`You walk out. You've got your hands up. You've got as far as "Listen" when somebody throws the bin.`,won:'mi-calm'}],
    air:['"Turn your own air up. You first."','',{skill:'insight',dc:20,win:`You tap your collar. He looks down at his own.
     "It's on three," he says. "They told us you were on five."
     The woman across from him holds hers up. It says two.
     He looks at it for a long time. He takes his helmet off. He holds it out to her, with the air still running.`,lose:`"It's on three!" he shouts. "It's on three, the same as —” And then somebody behind him, who can't hear, lets off a round.`,won:'mi-calm'}],
    cass:['Cass does up his top button. "Leave this to me, sir."',`cass: ATTEN-*SHUN!*
     You've never heard him do it before. Every heel on the street comes together. So do some of the rioters'.
     cass: Patrolman Idowu, Post Eleven. Two years, one month and four days. Which of you men can tell me what that badge is for?
     There's a long, long pause.
     "…To keep the air on, sir?" says the one with the eight.
     cass: To keep the air on. Safeties. Thank you.`,{if:crew($,'cass'),set:'mi-calm',like:['cass',4]}]});
  if(!f($,'mi-calm'))await battle($,[['enforcer',20,7,'Masked Order Captain'],['trooper',19,5,'Masked Order Guard 1'],['trooper',19,9,'Masked Order Guard 2'],['gunner',23,6,'Masked Marksman'],['spotter',22,9,'Masked Spotter'],['drone',18,3,'Order Drone 1'],['drone',18,11,'Order Drone 2']],{scale:.74,goal:{type:"leader",text:"Put the captain down, and the rest will have to ask somebody what to do."}},`You wake up in a shop doorway. Somebody's put a bin lid over you, to keep the rain off. There isn't any rain. It was just a kind thought.`);
  await tell($,f($,'mi-calm')?`Nobody quite knows how to stop a riot. There's a bit of shuffling. Somebody says "Well," and somebody else says "Same time next week?", and there's a laugh, and then they're all mixed up together, and you can't see which side was which.`:`It's over quite quickly. By the end it's mostly people helping other people to sit down.
   "I didn't want to," says the one with the eight on his collar. He's saying it to the bin.`)}},
// ---------- four: the powers ----------
{f:'a3-powers',goal:'There are five fleets in dock. Find out what three of them want, before one of them does something about it.',need:3,parts:[
  {f:'po-vane',at:['long',24,4,'Commander Vane, not sitting down'],who:[['vane',24,3,0]],run:async $=>{await tell($,`vane: Captain. I'd offer you tea. We've been drinking the same leaf since Sunday.`,f($,'va-beaten')?`vane: You put twelve of my people in the sick bay. They speak very highly of you.`:`vane: I turned a ship round for you. I've had it in writing since that I shouldn't have.`,`vane: I've the last fleet. It's nine hulls, and four of them can fly. I'm standing between four sets of idiots, and I've been ordered to shoot. I don't know by whom. It's got the right stamp on it.`);
     await choose($,'He\'s got a bunk. It hasn\'t been slept in.',{want:['"What do you want, Commander?"',`vane: Somebody to report to.
       vane: I believed in it. I still do. You put a light on, and you keep it on, and whoever's out there can see it. That's all that it ever was. It doesn't matter to me who's holding the bill.`,{like:['cass',2]}],
      no:['"And have you shot?"',`vane: I'm having trouble with the safety catch.
       He looks at you, quite steadily.
       vane: It's a very old gun.`,{set:'va-wait',like:['cass',2]}]})}},
  {f:'po-rask',at:['long',29,10,'Landfall, on the bandstand'],who:[['voll',30,9,-1.5],['rask',29,11,-2.6]],run:async $=>{await tell($,`voll: There she sits. Two hundred years of forms. One good push, and it's down.
     voll: Every world for itself. That's all anybody's ever asked for. Nobody's hand in your pocket, and nobody's flag on your roof.`,f($,'rask-home')?`rask: I used to say that. I used to say it better than you do, Voll. I've been digging potatoes since. You can't dig them on your own.`:`rask: And when the air goes, Voll? Whose is that?`);
     await choose($,'There are three hundred of them. They\'re young. They\'ve got somebody else\'s boots on.',{after:['"And what happens the morning after?"',`voll: After what?
       You wait.
       rask: He's never been asked.`,{set:'vo-asked',like:['juno',2]}],
      right:['"You aren\'t wrong about the forms."',`voll: Then stand with us.
       He means it. It's quite hard to look at.
       voll: I had a daughter on Corrigan Station.`,{set:'vo-heard',like:['neve',2]}]})}},
  {f:'po-dray',at:['long',20,12,'The Company, buying lunch'],who:[['drayman',20,13,3]],run:async $=>{await tell($,`drayman: Captain. Abara. Don't stand about, it looks like a queue.
     It's Overseer Rusk. She's got a new coat. She's bought the last twelve sandwiches on Secunda, and she's got them all in front of her, and she hasn't started one.
     juno: You've gone up in the world.
     drayman: There wasn't anybody else in it. Head office shut its doors, and there were nine worlds of us with no wages, and I'd got the only key to the safe. So I'm the Company. I'd have sooner had a cold.
     drayman: I'll tell you what I've found out. Somebody's got to pay for the air. Governments don't, any more. *We* could. Put it all under one charter, Dray and Meliora and the liner people, one price, one schedule. It'd work by Monday.
     juno: What's the price?
     drayman: What it's worth.
     juno: It's worth everything. It's air.`);
     await choose($,'The awful thing is that it probably would work by Monday.',{sand:['Take one of the sandwiches. Give it to somebody.',`She lets you. She looks at the plate. She looks at the queue outside the window.
       drayman: I was hungry once. I decided I'd never be in a room again where I hadn't got the food.
       She pushes the plate about an inch towards you. You don't think she knows she's done it.`,{set:'ru-sand',like:['juno',3]}],
      rules:['"With an inspector. And a cap."',`drayman: Whose inspector?
       ledger: I have some availability.
       It's the first time you've ever seen her worried.`,{set:'ru-cap',like:['ledger',2]}]})}},
  {f:'po-mel',at:['long',12,7,'A folding table, with a clean cloth on it'],who:[['hart',12,6,0]],run:async $=>{await tell($,`She's about fifty, in a good cardigan. She's got a flask, and a stack of timetables, and she looks truly pleased to see you.
     hart: Captain! Clemency Hart. I do the scheduling, for Meliora. I've so looked forward to this.
     You know the voice. *It isn't cruelty, it's scheduling.*
     hart: We've a lovely ship in. Six hundred berths. I'm just taking names, for Thursday week.
     queue: The air's going to be gone by Monday.
     hart: I know. Isn't it dreadful? But if I let people on before the day, there's nobody to meet them at the other end, and then the whole month goes.`);
     await choose($,'There\'s a boy next to her, doing the stamps. He\'s about sixteen.',{ombra:['"You turned off the rain on Ombra."',`hart: The dry year. Yes. That was one of my first.
       She isn't ashamed of it, and she isn't proud of it. She looks as though you'd reminded her of a hat.
       "Four thousand, one hundred and eighteen," you say.
       hart: Was it? We'd put down three. Thank you. I'll have that corrected.`,{like:['ledger',1]}],
      open:['"Six hundred berths. Open the doors today."','',{skill:'persuasion',dc:22,win:`You're very good. People have stopped in the street to listen, and some of them are crying. The boy's put his stamp down.
       hart: That was beautiful. I do mean that. I'll see that it's passed on.
       She's written it down. She's written "beautiful". The boy looks at what she's written, and he gets up, and he walks off down the street without his coat.
       hart: Oh, what a pity. He had such a neat hand.`,lose:`hart: I do understand. I'll make a note of it.
       She does. You can see her doing it.`,won:'ha-boy'}],
      take:['Take a timetable.',`It's beautifully printed. There's a little picture of a tree on the front, and every ship's on time.`]});
     await tell($,`hart: Do take a pen. They're free.`)}},
  {f:'po-tern',at:['long',9,3,'Una Thorsen, on a suitcase'],who:[['una',9,2,0],['nasrin',11,2,-.6]],run:async $=>{await tell($,`una: We came. There was a radio, and there was a letter on it. It said, "Look to one another." So I got my hat.
     nasrin: I'd never been on a ship. I was sick the whole way.
     una: There are nineteen of us. There's one from each. We aren't a fleet. We came on the mail boat. There's a man from Pell who's brought his own chair.`);
     await choose($,'They\'ve been waiting outside the Assembly for two days. Nobody\'s told them it\'s been shut since spring.',{what:['"What would you do with it?"',`una: Well. We'd have a meeting.
       nasrin: You'd share. One's got water, and one's got beans. It isn't clever. It's only that nobody's let us all in the same room before.
       una: Nobody can speak twice. That's the secret. You'd be amazed how much shorter it is.`,{like:['tomas',2]}],
      afraid:['"There are five fleets out there."',`una: I saw. They're very big.
       una: I've a lamp in my bag. I'll put it in the window.`,{set:'un-lamp',like:['cass',2]}]})}}],
  meet:['long',22,7,`The floor jumps. Every window on the Long Mile rattles, one after another, all the way up and over your head and down the other side. You start to run.`],
  run:async $=>{$.pay(80)}},
// ---------- five: the ring ----------
{f:'a3-crack',at:['long',22,7,'A line, going across the street'],who:[['queue',20,6,1.5],['slade',27,6,-1.5]],goal:'Something\'s happening to the Long Mile. Go and look.',run:async $=>{
  await tell($,`It's only a line, about as wide as your finger. It goes across the road, and up the front of a hat shop.
   tomas: Everybody off it. Everybody off it!
   There's a man on the other side. He's got a good gray suit, and a very tidy beard. He's got four of the masked with him, and a hand on a lever.
   slade: Captain. I'm so glad that you've come. I'm afraid that this section's to be closed.
   cass: There are people on it! Sir! There are eleven thousand people on this side of it!
   slade: Yes. It's a very difficult sum.
   He pulls it. There's a groan, a long way up, over the lamps.`);
  await choose($,'It\'s coming down. There are people still under it, and you\'ve got time to get to some of them.',{shop:['The hatter. He\'s gone back in for his wife.',`They're on the stairs. She's got a cat under one arm. You take her, and Tomas takes him, and you all go through the shop window together.`,{set:'cr-shop',like:['tomas',1]}],
   guards:['Four of the order guard. Nobody\'s told them.',`They're standing across the road with their arms linked, just as they were ordered to. You hit them from behind, and you all go over in a heap, on the right side of the line.
     The one on top of you can't be twenty. "We weren't told," he says. "We weren't *told*."`,{set:'cr-guards',like:['cass',1]}]});await $.ui.fx?.('quake');
  $.set('a3-cut');await $.move('long',19,8);
  await tell($,`It's the loudest thing you've ever heard. And then it's the quietest.
   There's a wall where the street was. It's come down out of the ceiling. Everything loose has started to roll, gently, towards the crack.
   ${f($,'cr-shop')?`There's a radio on the ground, next to your boot. It's one of the guards'. "Say again?" somebody's asking it. "Say again? Which side are you?"`:`There's half of a hat shop on this side of it. The lamp's still on, over the door. There's a bowler hat going round and round on the pavement, and nobody goes to pick it up.`}
   ilune: That's the last one. That's the fire door. He's shut us out, and he's shut her in, and he's taking the spin off this side. He's going to let it go.
   ilune: I wrote that plan. It was only meant to be for if there was nobody in it.`);
  const a=await choose($,'You can see the stars through it. It\'s quite a pretty noise. It\'s like somebody blowing across a bottle.',{plug:['"What have we got that\'s flat?"','',{skill:'engineering',dc:20,win:`tomas!: Counters! Shop counters! They're steel!
     It takes two hundred people. It takes ${f($,'cr-shop')?'a hatter, and a cellist':'a cellist, and two bakers'}, and thirty of the order guard. By the time that they've finished, it looks like the worst fence in the world.
     The noise stops.
     tomas!: Four hours. It'll hold for four hours. Oh, well done.`,lose:`tomas!: Counters! And hats! Anything!
     ${f($,'cr-shop')?`It's mostly hats. The hatter hands them out himself. He doesn't look at the labels. The noise goes up, and up, and it stops.`:`It's mostly hats. There are boxes and boxes of them. They've got the shop's name on. The noise goes up, and up, and it stops.`}
     tomas!: Three hours. I wouldn't lean on it.`,won:'cr-plug'}],
    out:['"Get them to the docks. All of them."',`neve: They'll never fit.
     una: They will if they breathe in.
     There are five fleets at the bottom of the street, with their guns out. And there are eleven thousand people walking towards them, with prams.
     Somebody'll have to open a door. You'd give a good deal to see whose goes first.`,{set:'cr-out',like:['moru',2]}]});
  await tell($,`ilune: There's a way round. There's always a way round, it's where the pipes go. Through the spine, and up through the Meadow, and in at the back.
   ilune: There are four bulkheads. He'll have shut them. They only open from the other side.
   cass: Then who's going to open them?
   Your radio's going. It's Wilf. He's got four people on the line, and they're all talking at once.
   wilf: Um. *Spare Berth*? There's some people here who say they know you?`)}},
{f:'a3-d1',at:['spine',8,6,'The first bulkhead'],goal:'Go down the staff hatch, into the spine. Somebody\'s on the other side of the first door.',run:async $=>{
  const ok=any($,'hal-friend','pp-tell','od-tells','stow-cabins');await tell($,`It's eight feet high, and a foot thick. The wheel doesn't turn from this side. You've tried.
   There's a little round window.`);
  if(ok){await tell($,`There's a face in it. It's got a white cap on.
    halb: You took your time, Captain.
    The *Perpetua*'s in dock. She came straight here. There are four hundred people behind Captain Halloran, and they're in evening dress. There's a chain of them, all the way back to the ship. They're all pulling on the same rope.`,f($,'pp-tell')?`halb: You told them the truth, once. It turns out that it's habit-forming. Heave!`:`halb: You did me a good turn. I've been looking for somewhere to put it. Heave!`,`It opens. Somebody's playing the piano.`);$.set('d1-open');$.pay(80)}
  else{await tell($,`There's a face in it. It's got a white cap on. It isn't smiling.
    halb: You told my passengers that it was a small adjustment. They found out, in the end. They always do.
    halb: I'm sorry, Captain. They took a vote. It's the first that they've ever had. They'd like you to try the other door.
    There isn't another door.`);
    await choose($,'Neve\'s looking at the hinges.',{cut:['Cut it.','',{skill:'engineering',dc:21,win:`It takes the torch, and the spare torch. It falls in with a noise like the end of the world. There's nobody there. They've left a tray. It's got fourteen glasses of water on it.`,lose:`It takes all of the torches, and most of the skin off your hands. When it does go, there's something on the other side that had been waiting for it.`}],
     sorry:['Put your hand on the window. "You\'re right. I should have told them."',`She doesn't say anything. She looks at your hand.
     The window goes dark. You hear the cap being put down on something.
     Then, slowly, the wheel goes round.
     halb: There. Was that so hard?`,{set:'d1-open',like:['cass',2]}]})}
  if(!f($,'d1-open'))await battle($,[['walker',12,6,'Masked Breacher'],['trooper',11,4,'Masked Trooper 1'],['trooper',11,8,'Masked Trooper 2'],['gunner',14,5,'Masked Gunner'],['drone',10,3,'Order Drone 1'],['drone',10,9,'Order Drone 2']],{scale:.74,goal:{type:"seize",need:3,text:"They want the door. Stand in it."}},`You wake up in the dark, with the pipes ticking. There's a glass of water next to your hand. Somebody's put a slice of lemon in it.`)}},
{f:'a3-d2',at:['spine',17,6,'The second bulkhead, and something growing through it'],goal:'Get to the second bulkhead.',run:async $=>{
  await tell($,`There aren't any lights in this one. There's a smell. It's rain.
   Something's coming through the edge of the door. It's thin, and green, with a very small leaf on the end.`);
  if(any($,'mo-yours','mo-honest','mo-halfway','mo-jude','mo-half','jude-girl')){await tell($,`nasrin: Stand back! She's never done one this big!
    It's a root: as thick as your arm, and then as thick as your leg. The door makes a noise that doors oughtn't to make. It bends in the middle.
     And there, behind it, holding a pot in both hands, is Farid.
    farid: It's a cutting! We only brought it for the window!
    nasrin: It likes you. It's been leaning this way since Sunday.`);$.set('d2-open');$.pay(80)}
  else{await tell($,`nasrin: It's you. I said it would be.
    nasrin: You came down to our valley, and you told us what to do. And then you went. I'm not cross. I only thought I'd say it, now that there's a door.
    nasrin: Say please.`);await choose($,'She\'s got her hand on the wheel. She\'s got all day.',{please:['"Please."',`nasrin: There. It doesn't cost anything. I don't know why people don't.
     She turns it. It's a bit stiff. She does it with one hand.`,{set:'d2-open',like:['moru',2]}],pride:['"There isn\'t time for this."',`nasrin: There's always time. That's what a door's for.
     It takes you twenty minutes to find the other way round. It's full of water. By the time you've come up in it, somebody's heard you.`]})}
  if(!f($,'d2-open'))await battle($,[['burner',21,6,'Masked Burner'],['trooper',20,4,'Masked Trooper 1'],['raider',20,8,'Masked Climber 1'],['raider',22,4,'Masked Climber 2'],['spotter',23,8,'Masked Spotter'],['mender',24,6,'Masked Medic']],{scale:.74,goal:{type:"alarm",who_:"Masked Climber 1",text:"One of them’s got a radio, and he’s going up to where it works. Stop him."}},`You wake up under a very small tree. It's got four leaves. It's put one of them over your eyes.`)}},
{f:'a3-d3',at:['spine',26,6,'The third bulkhead, with frost on it'],goal:'Get to the third bulkhead. It\'s got frost on it.',run:async $=>{
  await tell($,`The air's going out of this part. You can feel it, on your teeth. The frost's growing on the wheel while you watch.`);
  if(f($,'rs-cold')){await tell($,`una: There were children in those tents. When you took the core. You'll remember.
    There isn't any anger in it. It's just the count.
    una: I'll open it. I'd open it to anyone. That's the rule. I only wanted to tell you first, so that you'd know it wasn't because I'd forgotten.
    She opens it.`);$.set('d3-open','d3-shame')}
  else{await tell($,`magnus: Is that you? It's stuck. It's cold. It's only cold. Hang on.
    A bump. A sort of slithering. Somebody says, "Not with the cheese, Magnus."
    una: Everybody who's from somewhere cold. Hands on it, please. No, bare hands.
    You can see them. They come up through the frost, one after another, from the other side. There's a big one, and a thin one with a ring on. There's a very small one, down at the bottom, with a plaster on its thumb.
    It takes about a minute. It drips. It opens.
    una: There. We've had practice.`);$.set('d3-open');$.pay(80)}
  await tell($,`A light comes on. It's a green one. She's hung it on the pipe, over the door, for whoever comes next.
   una: That's three. There's a man up ahead with a ladder. He's got a st-stammer. He says you'll know him.`)}},
{f:'a3-d4',id:'fintan',at:['spine',31,4,'Brother Fintan, holding up a ceiling'],who:[['fintan',31,3,0],['ros',30,5,.6]],goal:'Somebody\'s at the top of the ladder. Get out of the spine.',run:async $=>{
  await tell($,`He's very big. He's got one arm straight up over his head. It's got about four tons of ceiling on it.
   fintan: Oh, g-good. I'd got an itch.
   ros: He's been there for forty minutes. We were bringing the beds up. He said "Mind out," and then he put his hand up, and he's been telling us about bees.`);
  await choose($,any($,'me-land','be-both')?'There are twenty people coming up the ladder behind you. They were on the Second Wind, once. They\'ve got a bed each, on their backs.':'There are twenty people coming up the ladder behind you. Some of them were in tents, on a beach. They don\'t say anything about it. They\'ve brought beds.',{moru:['Moru puts her bag down.',`moru: Move over, please.
     She puts her hand up, next to his. There's a sort of sigh, from the ceiling.
     moru: You are doing it from the back. It is from the knees.
     fintan: I've been d-doing it wrong for twenty years.`,{if:crew($,'moru'),set:'fi-both',like:['moru',3]}],
    prop:['"Tomas. The bed frames."',`They go in like matchsticks. One, and then another one across it. By the time that there are nine, he can take his hand away.
     He looks at it. It's still in the shape of a ceiling.
     fintan: That's a b-bed that's done some good.`,{like:['tomas',2]}],
    itch:['Scratch it for him.',`fintan: Left. Left a b-bit. Oh.
     He shuts his eyes. It's the happiest you've ever seen a man look, with a ceiling on him.
     fintan: Now I could do an hour.`,{like:['neve',2]}]});
  await tell($,`There's a hatch, with grass round the edge of it.`);if($.S.level<19)await $.level(19)}});
export async function start($){$.set('ac');$.S.port='ac';S3.begin($);const c=S3.now($);await S3.done($,c,c)}
// A captain fresh from Brendan’s Rest, for anyone who hasn’t a save
export function sample($,base,rest){rest($,base);$.set('br','br-done','moru-in','me-land','mo-door','le-tell','ct-trust','letter-whole');Object.assign($.S,{level:18,place:'ship',x:18,y:7,crew:['juno','moru','cass'],bench:['tomas','neve','caldis','ledger'],money:1400});$.S.likes={juno:14,tomas:13,neve:13,caldis:8,ledger:7,cass:8,moru:7};$.muster()}
