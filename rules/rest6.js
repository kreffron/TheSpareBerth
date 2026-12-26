// More of Brendan’s Rest: Ledger and the big book, two more of the forty, a prince’s name, a statue that cries, and a ship that ought to fly.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {B} from './rest.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
B.cast({statue:['Saint Brendan, in stone','statue'],nov:['Brother Leo, a novice','nov'],k11:['Kit Eleven','k11'],k30:['Kit Thirty','k30'],hunt:['A woman with a leash','maskgun'],envoy:['Lord Vessin of Annath','walk7'],oren:['Oren, with a clean shirt','walk7'],pilg:['A pilgrim with a bad knee','hand2'],pilg2:['A pilgrim with a camera','hand1']});
// ---------- the big book ----------
B.side('bigbook','One Line Each',['br-mother','fu-ward'],[
 {f:'bb-1',at:['library',5,11,'A novice, asleep on a very big book'],who:[['nov',6,11,-1.4]],text:'Everybody who\'s ever come through the Door gets one line in the Book. Brother Leo is four thousand lines behind.',run:async $=>{await tell($,`nov: I'm awake! I was resting my…
   There's ink on his nose. The book's as big as a door. It's got a hundred and fifty years in it.
   nov: They all get a line. It's got to be *true*, and it's got to be about them. It can't just be what they'd got wrong with them. And there's been so many. I'm on a Tuesday in *March*.
   ledger!: May I see?
   He reads it. It takes him four seconds. Then he goes back to the start, and he reads it again, slowly.
   ledger!: "Thomas Reed. Whistled." "Baby Okafor. Came at dawn, and so did everybody else." "A man who would not say. Liked jam."
   ledger!: I have been doing it *wrong*.`);
   await choose($,'He\'s got four thousand, one hundred and eighteen names, and he\'s only ever written down the names.',{no:['"You counted them. Nobody else did."',`ledger!: Yes. But I could have asked what they *liked*.`,{like:['ledger',2]}],
     help:['"So help him."',`nov: Would you? *Could* you?
     ledger!: I can write four hundred words a minute. But I do not think that this is a thing that one ought to do quickly.`,{like:['ledger',2]}]})}},
 {f:'bb-2',goal:'Three people who\'ve been here for weeks, and haven\'t got a line. Find out something true.',need:3,text:'Three lines. They took all afternoon. Ledger says that it\'s the most difficult arithmetic he\'s ever done.',parts:[
  {f:'bb-a',at:['wards',6,7,'A woman in bed twelve, facing the wall'],run:async $=>{await tell($,`She doesn't turn round. There's a chart. It says GRAY, and BOTH LUNGS, and NOT TALKING.`);await choose($,'There\'s a small row of things on her windowsill. There\'s a button, a shell and half a pencil.',{ask:['"Which one\'s your favorite?"',`There's a long wait. An arm comes out. It moves the shell about half an inch to the left.
      ledger!: "Mrs. Petrov. Knew where things ought to go."`,{like:['ledger',1]}],sit:['Sit down, and don\'t say anything.',`It's about ten minutes. She starts to hum. It's hardly there. It's a dance.
      ledger!: "Mrs. Petrov. Was a better dancer than you would think."`,{like:['ledger',1]}]})}},
  {f:'bb-b',at:['refectory',21,8,'A man who eats very fast'],run:async $=>{await tell($,`He's got his arm round the bowl. He looks up as if you were going to take it away.
     juno: You're all right. I do that. It's from *Inari*.
     He thinks about it. He moves his arm.
     ledger!: What would you like it to say?
     "Say I had *seconds*," he says.`)}},
  {f:'bb-c',at:['orchard',19,6,'A boy who\'s talking to a tree'],run:async $=>{await tell($,`"It's not a *tree*," he says. "It's my gran. She said that she'd be one."
     It's a very small one. It's about as high as his knee.
     ledger!: How is she getting on?
     "She's got a *bud*."
     ledger!: I shall put them both.`)}}]},
 {f:'bb-3',at:['library',5,11,'Ledger, with the pen, not writing'],wait:$=>f($,'bb-2'),who:[['nov',6,11,-1.4],['ita',4,9,.6]],text:$=>f($,'bb-self')?'"Ledger. Counted them. Stayed." It\'s in the Book. He goes and looks at it when he thinks that nobody\'s about.':f($,'bb-you')?'Ledger let you write his line. He hasn\'t told anybody what it says. He\'s told everybody that there\'s one.':'Ledger\'s left his line blank. He says that he isn\'t finished.',run:async $=>{await tell($,`ledger!: I came in through the Door.
   nov: So you did.
   ledger!: Then I ought to have… Is it only for people who are ill?
   ita: It's for whoever came in.
   ledger!: I am not sure that I count. I do not know if there is anybody in here, Mother. I have looked. There is a good deal of *filing*.
   ita: I'll tell you a thing. I've sat where you're sitting, and I've looked, and some days I couldn't find anybody either. I went and did the washing-up. It turned out that she was in there.
   She gives him the pen.`);
   await choose($,'He\'s holding it over the page. He\'s never needed more than a second for anything.',{self:['"What would you put, if it were somebody else?"',`He writes it. It takes him the whole of a minute.
     ledger!: "Ledger. Counted them. Stayed."
     ledger!: Is that too long?
     ita: It's exactly right.`,{set:'bb-self',like:['ledger',4]}],
     you:['"Would you like me to do it?"',`He gives you the pen. He turns round, so as not to look.
     You write it. You blow on it.
     He reads it. All of his lights go very soft, and they stay like that until supper.`,{set:'bb-you',like:['ledger',4]}],
     wait:['"You don\'t have to do it today."',`ledger!: No. I should like to have done a little more first.
     He leaves a gap. It's exactly the right size.`,{set:'bb-wait',like:['ledger',3]}]});$.pay(40)}}]);
// ---------- two more of the forty ----------
B.side('forty2','Eleven and Thirty',['br-tune','fu-ward'],[
 {f:'fo2-1',at:['wards',28,3,'Two people in one bed, with red hair'],who:[['k11',27,4,.6],['k30',29,4,-.6]],text:'Two more of Batch Forty have turned up on the Long Ward. They walked here. They\'d heard that there was a door.',run:async $=>{await tell($,`They're sitting up, back to back. They've got a blanket round them both. It's how you'd sit if you'd never been able to see behind you.
   Neve's stopped in the doorway.
   neve!: …Eleven?
   k11: Forty. You got *tall*.
   k30: You got *out*. We thought that you'd… They said that you'd been *retired*.
   Nobody touches anybody. They just look, very hard. And you notice that the cups on the table have all started to slide towards the middle.
   k11: Stop it.
   k30: It's not me.
   neve!: It's all of us.`);
   await choose($,'You\'ve got a feeling that there\'s a conversation going on, and that you aren\'t hearing it.',{out:['"I\'ll wait outside."',`neve!: No. Stay. Can you stay?
     neve!: They haven't ever met anybody who knocks.`,{like:['neve',2]}],
     food:['"Have you eaten?"',`k30: Is it a *test?*
     You say that it's soup.
     k11: What do we have to do for it?`,{like:['neve',2]}]});
   await tell($,`k11: There's somebody behind us. It's Handler Six. She's got the leash.
   All the color goes out of Neve's face.`)}},
 {f:'fo2-2',at:['stones',20,7,'Somebody walking among the stones, with a leash'],text:'Handler Six has gone, and she\'s left the leash behind. Eleven\'s using it to tie up beans.',run:async $=>{await tell($,`It isn't a leash. It's a little gray box, with a dial on it. She's holding it out in front of her, like somebody looking for water.
   hunt: Forty! My goodness. And you'd got such a *lovely* cell.
   hunt: I've only come for the pair. But I'd get a bonus for three.
   She turns the dial. It doesn't make any noise. Neve sits down, quite slowly, as if she'd been told to.
   neve!: I can't… Captain, I can't feel my…`);
   await choose($,'She hasn\'t looked at you. You don\'t think that you\'ve come up on the dial.',{box:['Throw something at the box.','',{skill:'athletics',dc:21,win:`It's a bell. It's a small one, off somebody's grave. It gets her right on the knuckles.
     hunt: *Ow!* That's *government property!*
     It's going round and round, in the grass, and it's making a noise like a wasp.`,lose:`You miss. But she's looked round. And there's a nun behind her, with a spade.`,won:'fo2-box'}],
     sing:['"Neve. The crab song."',`It's the most annoying song in the world. You start it. You're not a good singer.
     neve!: …*with his claws in the jam and his*…
     She's getting up. She's humming. The dial's going the wrong way.`,{set:'fo2-box',like:['neve',3]}]});
   await battle($,[['enforcer',19,9,'Masked Handler'],['trooper',21,5,'Masked Trooper 1'],['trooper',17,11,'Masked Trooper 2'],['rogue',14,6,'Masked Catcher'],['spotter',22,9,'Masked Spotter'],...(f($,'fo2-box')?[]:[['gunner',22,4,'Masked Gunner']])],{scale:f($,'fo2-box')?.8:.88},`You wake up under a stone that says STILL HERE. Two people with red hair are standing over you. They've got their backs together. They've got a spade each.`);
   await tell($,`hunt: You'll never get them all. There are *thirty-six* of them. There's a list.
   neve!: Thank you. I didn't know that there was a *list*.`)}},
 {f:'fo2-3',at:['orchard',15,11,'Three people with red hair, up a tree'],who:[['k11',14,12,.8],['k30',16,12,-.8]],text:$=>f($,'fo2-list')?'Eleven and Thirty have gone to find the rest. They\'ve got a list, and a boat, and a spade each.':f($,'fo2-rest')?'Eleven and Thirty are staying on Brendan\'s Rest. They\'ve got a bed each. They\'ve pushed them together.':'Eleven and Thirty have joined your crew\'s mailing list. It\'s mostly pictures of sheep.',run:async $=>{await tell($,`They're eating apples. They're not picking them. The apples just come.
   k30: What do people *do?* All day?
   neve!: It's really odd. You sort of decide.
   k11: There's a list. There's thirty-six of us that aren't up a tree.`);
   await choose($,'All three of them have turned round to look at you. It\'s quite a lot of eyes.',{list:['"Then go and get them."',`k11: On our *own?*
     neve!: I did.
     neve!: You just keep on knocking. People open doors, mostly. Nobody told us that. It's the best secret that there is.`,{set:'fo2-list',like:['neve',3]}],
     rest:['"Have a rest first. It\'s in the name."',`k30: How long for?
     You say, till they're bored.
     They look at each other. You can see that neither of them has ever been bored. They're rather looking forward to it.`,{set:'fo2-rest',like:['moru',2]}],
     crew:['"There\'s always room on the Spare Berth."',`k11: Is it *big?*
     neve!: No. It smells of feet. It's the best place in the world.
     k11: We'll come for Christmas. Is that what people say?`,{set:'fo2-crew',like:['neve',3]}]});$.pay(80)}}]);
// ---------- a prince’s name ----------
B.side('name','What They Called Him',['br-sable'],[
 {f:'nm-1',at:['cloister',15,2,'A great many trunks, and a lord'],who:[['envoy',15,1,0],['oren',17,2,-.6]],text:'The House of Annath has sent for its prince. It would like him back. It would like his sister to have died at sea.',run:async $=>{await tell($,`envoy: Prince Caldis. The House sends its *relief*.
   caldis!: Vessin. I didn't know that they'd let you out without a grown-up.
   envoy: Your father's ill. The seat's empty. You'll be forgiven the cards. You'll be forgiven the, ah. The *company*.
   He looks at Juno. She's eating a carrot.
   envoy: There's only one difficulty. The Lady Ilune has been… There's a great deal of blood on her gloves. It would be so much simpler if she'd been lost at sea. There's a paper. It only needs one name.
   caldis!: Mine.
   envoy: Yours.`);
   await choose($,'He\'s holding the paper by the corner. It\'s very good paper. All of the worst things have been.',{burn:['"Would you like a match?"',`caldis!: Not yet. Isn't that *odd?* I've waited for this for twenty years. I'd always thought that I'd say something *devastating*.
     caldis!: I believe that I'd like to go and ask her.`,{like:['caldis',2]}],
     power:['"What could you do, with that seat?"',`caldis!: Oh, everything. There are forty ships. They've never been lent to anyone.
     He's gone rather quiet.
     caldis!: That's the trouble with it, you see. It *is* a very comfortable chair.`,{set:'nm-ships',like:['caldis',1]}]})}},
 {f:'nm-2',at:['wards',28,10,'Ilune, sitting up'],who:[['ilune',28,12,0]],text:'Ilune said that he ought to sign it. She said that it was a very sensible paper. She\'d have drafted it herself.',run:async $=>{await tell($,`ilune: Let me see.
   ilune: It's quite well drafted. There's a comma missing. You ought to sign it, Cal.
   caldis!: You'd be dead.
   ilune: I'd be very *convenient*. You'd have forty ships. Do you know how many people you could *move* with forty ships?
   ilune: I've done sums like that for eleven years. It always comes out. That's what's wrong with it.
   caldis!: Do you *want* to be dead?
   It's a long time before she answers.
   ilune: Do you know, I'd have said yes. On Tuesday. They brought me an egg this morning.`);$.like('caldis',1)}},
 {f:'nm-3',at:['cloister',15,4,'Lord Vessin, looking at his watch'],who:[['envoy',15,3,0],['oren',17,4,-.6]],text:$=>f($,'nm-claim')?'Caldis took the seat, and he tore up the paper. There are forty Vashenti ships that do what he says, for as long as he can stand it.':f($,'nm-give')?'Caldis gave the seat to Oren. It took four words. He\'s been whistling ever since.':'Caldis hasn\'t got a House any more. He\'s got a cabin, and a month of washing-up.',run:async $=>{await tell($,`envoy: Well?
   The whole cloister's stopped to watch. There's a goat.
   Caldis has got the paper in one hand and the pen in the other. He looks at you.`);
   await choose($,'He isn\'t asking what to do. He\'d like to know who he\'ll be coming back to.',{no:['"You\'ve already got a name. It\'s on the rota."',`caldis!: So I have.
     He writes something. He gives it back. It takes Lord Vessin a moment.
     envoy: This says "Caldis. *Washing-up*."
     caldis!: Yes. I'm afraid that I'm otherwise engaged.`,{set:'nm-none',like:['caldis',4]}],
     claim:['"Take the ships. Tear up the paper."',`caldis!: Can one *do* that?
     He sits down on a trunk. He does it as if it were a throne. All at once, it is.
     caldis!: I am Caldis Vo Annath, forty-first of the name. My sister is *indisposed*. She'll be having an egg. And I'd like my fleet, Vessin, if it isn't too much trouble. I've some people to move.
     Oren's gone down on one knee. He's grinning like a dog.`,{set:'nm-claim',like:['caldis',3]}],
     give:['"Is there anybody you\'d trust with it?"',`He looks round. There's a young man there, holding a trunk. He's got his shirt tucked in.
     caldis!: Oren. How's your mother?
     "She says that you wrote her a *letter*. She's had it framed."
     caldis!: Can you count?
     "Mostly."
     caldis!: He'll do. Vessin, may I present your prince?`,{set:'nm-give',like:['caldis',4]}]});
   await tell($,`envoy: This is *not* what I was sent for.
   He makes a small sign with one glove. There are some gentlemen behind the pillars. They've been there for quite a while.`);
   await battle($,[['rogue',8,2,'House Blade Captain'],['rogue',20,8,'House Blade 1'],['trooper',18,10,'Annath Guard 1'],['trooper',6,9,'Annath Guard 2'],['gunner',21,4,'Annath Rifle'],['mender',20,12,'Annath Physician'],['raider',4,4,'Annath Climber']],{scale:.82},`You wake up on a trunk. Somebody very tall, in a borrowed dressing gown with a duck on it, is standing over you, with a sword. "I've had an *egg*," says Ilune. "I'm feeling much better."`);
   await tell($,`ilune: Vessin. Do go home.
   He goes. He leaves eleven trunks. They're mostly hats.`);if(f($,'nm-claim'))$.stand('protectorate',1);$.pay(90)}}]);
// ---------- a statue that cries ----------
B.side('weep','Saint Brendan Has Something in His Eye',['br-full'],[
 {f:'we2-1',at:['stones',10,3,'A great many people, looking at a statue'],who:[['pilg',9,4,.6],['pilg2',12,4,-.4],['cuddy',8,3,1]],text:'The stone Saint Brendan in the Field of Bells has started to cry. Two boatloads of people have already come to see it.',run:async $=>{await tell($,`He's about ten feet high. He's got his arms folded, like a man who's been asked to wait. And there's water, running down out of his left eye.
   pilg: It's a *sign*.
   pilg2: Could you move your head? You're in my picture.
   cuddy: He started on Thursday. I said, "What's up with *you?*" There's four hundred on the stair already. They've brought *jars*.
   pilg: It'll do my knee. I've come from Pell.
   tomas: It's on the left. It's only on the left.
   He says it very quietly, and only to you.`)}},
 {f:'we2-2',at:['stones',16,9,'Behind Saint Brendan'],text:'It\'s a pipe. It\'s a hundred and fifty years old, and it runs up through his foot. It comes from the only clean spring on the island that nobody knew was there.',run:async $=>{await tell($,`There's a crack, in his heel. There's a pipe in it.
   juno: It's a *leak*.
   tomas: It's a very *old* leak. That's ship's pipe. It's off one of the boats. It must go down to…`);
   await choose($,'He\'s got his ear against the saint\'s foot.',{dig:['Follow the pipe.','',{skill:'survival',dc:19,win:`It goes under the wall, and down the hill, and there's a stone with a ring in it. You all pull. It's dark, and it's cold, and it's *full*. It's a spring. It's never been on any of the maps.
     tomas: That's ten thousand liters. That's *clean*. They've been boiling the sea!`,lose:`It goes under the wall. You lose it in some nettles. It's only when Tomas falls down the hole that you find out how big it is.
     tomas: I'm all right! It's *delicious!*`,won:'we2-dug'}],
     fix:['"Can you stop it?"',`tomas: With a cork.
     He's got one. He's looking at it. He doesn't seem to want to use it.`]})}},
 {f:'we2-3',at:['stones',9,6,'Mother Ita, with a jar'],who:[['ita',9,7,1.2],['pilg',11,7,-1.2],['cuddy',7,6,1]],text:$=>f($,'we2-told')?'Mother Ita told them that it was a pipe. Nobody went home. They\'d got a well to dig out, and it wanted a lot of people with bad knees.':f($,'we2-quiet')?'You left it to Mother Ita. She told them on Sunday, in her own way. She said that she\'d been given a leak, and that she\'d never been so grateful for anything.':'Brother Cuddy told them. He was so excited about the spring that he forgot that it was meant to be bad news.',run:async $=>{await tell($,`ita: Well? You've got a face on you like a man with a cork.
   You tell her.
   ita: A pipe.
   ita: Oh, thank *God*. I've eleven hundred people drinking boiled sea. I've been on my knees about it since *August*.
   She looks at the saint. He's still dripping.
   ita: They've come a long way, though. It wouldn't be honest to let them think that it was something else. And it'd be a poor sort of thing just to tell them that it's plumbing.`);
   await choose($,'There are four hundred people, and four hundred jars.',{told:['"Tell them what it is. And tell them what you\'d been asking for."',`She gets up on a box.
     ita: It's a pipe! It's off a boat. It's a hundred and fifty years old. And there's a spring at the end of it that'll do for every one of us, and I've been asking for that since the summer. So I'll leave you to call it whatever you like.
     There's a silence.
     pilg: Has anyone got a *shovel?*`,{set:'we2-told',like:['tomas',2]}],
     quiet:['"It\'s your saint, Mother. You\'ll know."',`ita: I'll tell them on Sunday. I'd like to get the *words* right. I've never had to say thank you for a leak.`,{set:'we2-quiet',like:['moru',2]}],
     cuddy:['Look at Brother Cuddy. He\'s bursting.',`cuddy: There's a *SPRING!* There's a spring, and it's under the *NETTLES!*
     They've all gone. They've gone down the hill, with their jars, like children out of school.`,{set:'we2-cud',like:['cass',1]}]});
   await tell($,`She holds her jar up. The light comes through it. She has some.
   ita: It tastes of *foot*.`);$.pay(70);$.find()}}]);
// ---------- a ship that ought to fly ----------
B.side('second','A Second Wind',['br-beds'],[
 {f:'sw-1',at:['plague',21,8,'Captain Tovar, looking at her engine'],who:[['ros',20,8,1.4]],text:'The Second Wind got three hundred and twelve people here on one engine. Captain Tovar would like her to go home on two.',run:async $=>{await tell($,`ros: That's the left one. That used to be the left one.
   It looks like something that's been stepped on.
   ros: They say that I should let her go for scrap. She's sixty years old. She's got a list. The toilets have never worked.
   ros: She's never lost anybody, either.
   tomas: May I look? I'll only look.
   He's already got his sleeves rolled up.
   tomas: It isn't the engine. The engine's all right. It's the *lane coupling*. I wrote a paper about this. Nobody read it.
   ros: …"Reyhani, on Couplings"? I've got that in the *bathroom*.`);
   await choose($,'He\'s gone pink, right up to the ears.',{big:['"What would it take?"',`tomas: Three things. I could write you a list. One of them's impossible.`,{like:['tomas',3]}],
     why:['"Where would she go?"',`ros: Wherever they won't open the door. There's always somewhere.`,{like:['tomas',2]}]})}},
 {f:'sw-2',goal:'Tomas needs three things for the Second Wind. One of them\'s impossible.',need:3,text:'You\'ve got a ring, a spring and a great deal of string. Tomas says that it\'s the best workshop he\'s ever had.',parts:[
  {f:'sw-a',at:['causeway',21,8,'Something ring-shaped, in the sand'],run:async $=>{await tell($,`It's a lane ring. It's off a ship that never got any further than this. It weighs as much as a horse.`);await choose($,'The tide\'s about nine minutes away.',{moru:['"Moru?"',`moru!: Yes.
      She puts it on, like a necklace. She walks home.`,{like:['moru',1]}],roll:['Roll it.','',{skill:'piloting',dc:20,win:`It goes like a hoop. You run behind it, with a stick. You've not had so much fun since you were nine.`,lose:`It rolls. It rolls very well. It rolls the wrong way. Somebody on the stair catches it with their *foot*. He'd come about his foot.`}]})}},
  {f:'sw-b',at:['undercroft',18,9,'A very old coil, still in its paper'],run:async $=>{await tell($,`It's never been used. There's a tag on it. "SPARE. FOR WHEN IT MATTERS."
     tomas: That's the *Merciful*'s. That's a hundred and fifty years old. Somebody kept that, and dusted it, for a hundred and fifty years.
     tomas: I think that this is what they meant.`)}},
  {f:'sw-c',at:['refectory',17,8,'The impossible one'],run:async $=>{await tell($,`tomas: It wants to be flexible, and it wants to take four hundred degrees, and it's got to be exactly eleven meters long. They don't make it. There's one shop on Pell.
     oonagh: What, like that?
     It's the washing line. It's the kitchen washing line. It's got tea towels on it.
     oonagh: It came off a boat.
     tomas: That's *lane cord*. That's… Sister, that's worth more than the *building*.
     oonagh: Well, you can't have it till they're dry.`)}}]},
 {f:'sw-3',at:['plague',19,8,'A button, and everybody\'s fingers crossed'],who:[['ros',20,8,1.4]],text:$=>f($,'sw-fleet')?'The Second Wind flies. There\'s a queue of other captains who\'ve heard that there\'s a man who can do couplings. They\'re calling themselves the Second Fleet.':'The Second Wind flies. The toilets still don\'t work.',run:async $=>{await tell($,`tomas: It'll either go, or it'll… No. It'll go.
   ros: You do it. It's your coupling.
   tomas: I've only ever done it on *paper*.
   He presses the button.
   There's nothing. There's a cough. There's a very long noise, like somebody getting out of a chair. And all of the lights come on, from one end of her to the other, and somewhere a toilet flushes.
   ros: …It's never *done* that.`);
   await choose($,'Tomas has got his hand flat on the bulkhead. He\'s not wiping his eyes. He\'s just leaving them.',{fleet:['"How many other ships have got that coupling?"',`tomas: All of them. Every one that the Company's scrapped. There must be… There must be *two hundred*.
     ros: I know where most of them are parked.
     They look at each other. You feel as though you ought to stand back.`,{set:'sw-fleet',like:['tomas',4]}],
     ilya:['"Somebody ought to tell Ilya."',`tomas: He'll say that he told me so.
     tomas: He *did* tell me so. Forty years ago. I'm going to ring him up, and let him say it.`,{like:['tomas',4]}]});$.set('sw-flies');$.pay(90)}}]);
B.talk('library','nov',6,11,-1.4,'Brother Leo','bb-3',chat('xnov',`nov: I'm in *May!*`,`nov: He's done June. He's drawn a little *duck*.`));
B.stand('stones','statue',10,2,0,['br-full']);
B.talk('stones','pilg',10,5,.6,'A pilgrim, with a shovel',$=>any($,'we2-told','we2-quiet','we2-cud')&&!f($,'br-hail'),chat('xpil',`pilg: My knee's *worse*. I've never felt better.`));
