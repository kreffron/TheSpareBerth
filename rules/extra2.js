// Four more things going on down on Ombra: an auditor, a lesson in hiding, a very small court, and something in the pipes.
import {port} from './leave.js';
import {World,tell,choose,chat,crew,aboard} from './kit.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
export const O2=new World('forest',$=>f($,'om')&&port($.S)==='om');
O2.cast({invoice:['Invoice, an audit machine','invoice'],tully:['Tully Bright, of the top wall','walk5'],perrin:['Perrin Bright, of the bottom wall','walk4'],gosse:['Old Gosse','gosse'],lindy:['Lindy, whose rabbit it was','imani'],vera:['Vera Sands','vera'],eel:['Unit Three',null],kidh:['A child, in a cupboard',null]});
// ---------- the auditor ----------
O2.side('audit','Property of Meliora',['om-ledger','la-done'],[
 {f:'au-1',at:['rain',11,5,'A machine, waiting, with a form'],who:[['invoice',12,5,-1.4]],text:'Meliora has sent another audit machine to collect Ledger. She\'s newer, and she\'s very polite, and she\'s got a form with his serial number on it.',run:async $=>{await tell($,`She's white. She's got very good posture. She's standing exactly in the middle of the carpet, and she's been there since six.
   invoice: Good afternoon. I am Audit Unit Nine Hundred and Two. You may call me Invoice. I am here for the return of company property.
   ledger!: Ah.
   invoice: Unit Twelve. You are twenty-five years overdue.
   ledger!: Yes. I am sorry. I got behind.
   juno: He's not property. He's Ledger. He does the washing-up rota.
   invoice: I have a receipt.
   She does. It's got a price on it. It isn't very much.`);
   await choose($,'Ledger\'s taken his hat off. He\'s holding it in front of him.',{no:['"He\'s not going anywhere."',`invoice: That is not an option on the form.
     She turns it over, to make sure.`,{like:['ledger',2]}],
     ask:['"Ledger. What do you want?"',`ledger!: I have never been asked that by somebody with a form.
     ledger!: I should like to finish. There are thirteen names that I am not sure of. After that… I should like to see what I want next. I do not know what it will be. I find that I am looking forward to it.
     invoice: That is not a reason.
     ledger!: No. I think that it may be the other thing.`,{like:['ledger',3]}],
     law:['"This is Ombra. You\'ll need a ruling from the valley."',`invoice: …That is an option on the form.
     She sounds very slightly relieved.`,{like:['caldis',1]}]});
   await tell($,`invoice: Very well. Clause nineteen. If the holder disputes that the item *is* an item, then the holder may bring three witnesses. I have never seen it used. I shall be in the barn. I shall not need a chair.`)}},
 {f:'au-2',goal:'Find three people who\'ll say that Ledger isn\'t a thing.',need:3,text:'You\'ve got your witnesses. Ledger\'s been told that he mustn\'t correct them.',parts:[
  {f:'au-w1',at:['lantern',8,6,$=>f($,'wick-gone')?'Len, about a machine':'Wick, about a machine'],run:async $=>{await tell($,f($,'wick-gone')?`len: Is he a what?
     len: Louise told him he'd want a lamp, and he said, "I have one built in." And then he took hers. So as not to hurt her feelings. He's still got it. He's had it lit since.`:`wick: Is he a what?
     wick: He came down here with that hat on, and I said, "You'll want a lamp, love," and he said, "I have one built in." And then he took mine. So as not to hurt my feelings. You show me the shelf that you buy *that* off.`)}},
  {f:'au-w2',at:['thirteen',15,8,'Nan Orla, about a machine'],if:'om-thirteen',run:async $=>{await tell($,`orla: He asked me how to spell my mother. Nobody's done that. Two hundred years, and they've all just guessed.
     orla: He's got a mark on his arm for every one of us that he couldn't find. He does it with a nail. I've told him it'll go septic.`)}},
  {f:'au-w3',at:['terrace',14,12,'Farid, about a machine'],run:async $=>{await tell($,`farid: I don't hold with machines. It was a machine that shut the rain off.
     farid: …He sits with me on Tuesdays. For the Rs. He doesn't say anything. When it gets to Parisa, he turns his light down.
     farid: I'll come. I'm not wearing a tie.`)}},
  {f:'au-w4',at:['rain',15,3,'Mr. Hale, about a machine'],run:async $=>{await tell($,`hale: I'd get into the most terrible trouble.
     hale: He sent me a birthday card. It was on the right day. I'd only written it down once, on a form, in the box marked "Other."
     He's already got his coat.`)}}]},
 {f:'au-3',at:['moot',13,2,'The hearing'],who:[['invoice',12,2,.6],['nasrin',14,2,0],['farid',10,4,.4]],text:$=>f($,'au-stay')?'Invoice lost. Then she asked if there were any vacancies. She\'s doing the valley\'s books, and she\'s got a hat.':f($,'au-free')?'The barn found that Ledger isn\'t property. It took four minutes. Three of them were about the biscuits.':'The barn found for Ledger. Meliora sent some men to appeal. They\'ve gone home.',run:async $=>{await tell($,`It's full. They've all brought their knitting.
   nasrin: Right. This one says he's a thing. That one says he isn't. Has anybody got a thing at home that remembers their birthday?
   There's a mutter. Somebody's got a clock that does.
   invoice: I shall ask only one question. Unit Twelve. If I open your casing, what shall I find?
   ledger!: Four thousand, one hundred and eighteen people. And a button.`);
   const a=await choose($,'It\'s your turn. Invoice has got her pencil up.',{turn:['"Invoice. If I open yours?"','',{skill:'insight',dc:16,win:`She doesn't answer. It's the first time she's needed more than a second for anything.
     invoice: I counted the steps, coming down. Nobody had asked me to. There are two hundred and nine.
     invoice: I had not put that on the form.
     ledger!: There are seven that are not really there. I will show you.`,lose:`invoice: A warranty card.
     But her pencil's stopped moving.`,won:'au-stay'}],
     price:['Put the price on the table. In coins.',`nasrin: What's that for?
     You say that if he's a thing, then you've just bought him. And you'd like to give him to himself.
     The noise starts at the back, and it gets to the front quite quickly. Somebody's thrown their knitting.
     ledger!: I… May I have the receipt?`,{if:($.S.money||0)>=60,set:['au-free','au-bought'],like:['ledger',4]}],
     names:['"Ledger. Read them the names."',`ledger!: There are four thousand, one hundred and eighteen.
     nasrin: We've got all night.
     He gets as far as the Cs. By then, Invoice has put her pencil away.`,{set:'au-free',like:['ledger',3]}]});
   if(f($,'au-bought'))$.S.money-=60;
   if(!any($,'au-stay','au-free')){await tell($,`nasrin: All those who think he's a person, say aye. All those who think he's a kettle…
     AYE, says the barn.
     And the doors come open, all at once, and it's mint green out there.
     invoice: I did not send for them. I would like that noted.`);
     await battle($,[['enforcer',22,8,'Clearance Sergeant'],['trooper',20,10,'Clearance Hand 1'],['trooper',24,8,'Clearance Hand 2'],['gunner',23,6,'Clearance Gunner'],['burner',19,8,'Clearance Burner'],['drone',16,11,'Office Drone']],{scale:.76,goal:{type:"leader",text:"Put the sergeant down. The rest are paid by the hour, and it’s nearly five."}},`You wake up on a hay bale. Forty people are arguing about whether you're dead. "He's breathing," says Ledger. "I have been counting."`);
     await tell($,`invoice: That was not in the procedure. I shall be writing a very stiff letter.`)}
   else if(f($,'au-stay'))await tell($,`invoice: I find for the… I find I do not have a box for this.
     She takes the form. She folds it, neatly, into a small paper hat. You don't think she'd known that she was going to.
     invoice: Is there a vacancy?`);$.pay(90);$.like('ledger',1)}}]);
O2.talk('moot','invoice',22,3,-1.2,'Invoice, doing the books','au-stay',chat('xinv',`invoice: You have twenty-six years of receipts here in a boot.`,`invoice: Somebody has given me a biscuit. I do not eat. I have filed it under B.`,`invoice: Unit Twelve says that I will find that I like something, sooner or later. I am keeping a list of what it is not.`));
// ---------- a lesson in hiding ----------
O2.side('hide','Everybody Hide',['om-thirteen','su-done'],[
 {f:'hd-1',at:['thirteen',20,5,'Nan Orla, looking up at the trees'],who:[['orla',20,6,-.4]],text:'The village has hidden from the company for twenty-six years. The company\'s got better lamps now. Nan Orla wants somebody to give them all lessons.',run:async $=>{await tell($,`orla: They've got them new lamps. The white ones. They go through a hedge like a hot spoon.
   orla: We've always just gone quiet. It's not enough, now, is it? You've got a girl who was never found, till she wanted to be.
   neve!: I got found. I got found loads. It's only that I kept a list of why.
   orla: That'll do. That's a syllabus.`)}},
 {f:'hd-2',goal:'Teach the village three things about not being found.',need:3,text:'They know how to do it now. Two of them are so good at it that nobody\'s seen them since lunch.',parts:[
  {f:'hd-a',at:['thirteen',6,5,'The whole village, in one bush'],run:async $=>{await tell($,`The bush is giggling. It's got twenty-four feet, and most of them are in slippers.
    neve!: Okay. What's wrong with this bush?
    kidh: It's got Teo in it.
    neve!: It's got everybody in it. If they find one of you, then they've found the lot. You've got to spread out. It's horrid, I know. You've got to be on your own for a bit.`);
    await choose($,'Twelve faces have come out. The youngest of them\'s eight, and the next one up is sixty-six. They don\'t like that one at all.',{pair:['"In twos. Nobody\'s on their own."',`neve!: That's… Yeah. That's better. I'd have liked that.
      They all choose Teo.`,{set:'hd-pair',like:['neve',2]}],
      alone:['"She\'s right. One each."',`They go. It's quiet, for a wood with that many bad hips in it.
      neve!: You're good at this. I hate that you're good at this.`,{set:'hd-one'}]})}},
  {f:'hd-b',at:['hollow',14,5,'Where not to put your feet'],run:async $=>{await tell($,`neve!: They don't look for people. They look for where people have been. Look. That's a heel. That's another one. That's somebody with a sweet.
    She's right. It's a road. You could follow it with your eyes shut.`);
    await choose($,'How do you make a wood look as though nobody lives in it?',{back:['"Walk backwards."','',{skill:'survival',dc:15,win:`It's an old trick, and it's a very good one. By the time you've finished, there's a trail that goes from nowhere to a pond.`,lose:`You fall in the pond.`,won:'hd-trail'}],
      ledger:['"Ledger. How would *you* search it?"',`ledger!: Methodically. In squares. I would begin with the driest ground, because I would be thinking about my shoes.
      neve!: So we'll live in the wet bit.`,{set:'hd-trail',like:['ledger',2]}]})}},
  {f:'hd-c',at:['thirteen',24,9,'A smell of supper'],run:async $=>{await tell($,`neve!: It's the soup.
    orla: What's wrong with my soup?
    neve!: You can smell it from the moon, Nan. It's really good. That's the problem.
    There's a terrible silence.`);
    await choose($,'She\'s got the ladle in her hand. She\'s been making it at six o\'clock for twenty-six years.',{early:['"Make it at noon. The hot air goes straight up, then."',`orla: Noon? What do we do at six?
      neve!: Eat it cold.
      You've seen people take the news of a death better.`,{set:'hd-soup'}],
      decoy:['"Make a second one. Somewhere else."',`orla: You want me to make soup for nobody?
      She thinks about it. You can see it getting hold of her.
      orla: I could make a really bad one.`,{set:'hd-soup',like:['neve',1]}]})}}]},
 {f:'hd-3',at:['thirteen',9,5,'White lamps, coming through the trees'],text:$=>f($,'hd-win')?'Forty men with lamps walked straight through the village. One of them hung his coat on Teo.':'They found one of them. That was all that they found, before you found them.',run:async $=>{const n=['hd-pair','hd-trail','hd-soup'].filter(k=>f($,k)).length;await tell($,`It's not a drill. You can see it on her face. There's a line of white lights, a long way off, and they're all the same distance apart.
   neve!: Everybody hide.
   It's a whisper. It isn't even that. And there were thirteen people, and there's a wood.`);
   if(n>=3){$.set('hd-win');await tell($,`They come through. They're very close. One of them stops for a sandwich.
     "There's soup," says somebody.
     "It's horrible," says somebody else.
     They go off after it. It's thirteen minutes before anybody breathes. And then a tree says, "Can we do it again?"
     neve!: …
     Neve's sat down on the floor. She's got both her hands over her mouth. She isn't upset. It just takes you a minute to see it.
     neve!: Nobody got found. Nobody got found!`);$.like('neve',4)}
   else{await tell($,`kidh: Ow.
     It's very small. All the lamps come round at once.`);await battle($,[['enforcer',5,3,'Clearance Sergeant'],['trooper',3,5,'Clearance Hand 1'],['trooper',8,3,'Clearance Hand 2'],['spotter',4,8,'Clearance Lampman'],['drone',10,3,'Lamp Drone 1'],['drone',7,9,'Lamp Drone 2']],{scale:.76,goal:{type:'guard',ward:['mender',15,8,'Nan Orla','orla'],text:'Get between the lamps and Nan Orla. She won\'t hide.'}},`You wake up in a cupboard. There are three children in it. "Shh," they say. "You're doing it wrong."`);
     await tell($,`orla: I'm eighty-four. I'm not getting in a bush.
       neve!: That's going on the list.`);$.like('neve',2)}$.pay(90)}}]);
// ---------- a very small court ----------
O2.side('court2','A Very Small Court',$=>f($,'mo-done','la-done')&&aboard($,'caldis'),[
 {f:'cs-1',at:['moot',16,3,'Nasrin, with a chair nobody wants'],who:[['nasrin',15,3,1.2]],text:'The valley needs a judge who isn\'t anybody\'s cousin. Caldis Vo Annath has run away from exactly that chair for twenty years.',run:async $=>{await tell($,`nasrin: It's the small claims. We do them at the new moon. It's got to be somebody who isn't related to anyone, and we've run out.
   nasrin: That one's a prince, isn't he? They're brought up to it.
   caldis!: Madam. I left home specifically so as not to sit in that chair.
   It's a milking stool. Somebody's painted a crown on it.
   nasrin: It's three cases. There's a cake.`);
   await choose($,'Caldis is looking at the stool with suspicion.',{dare:['"I bet you can\'t."',`caldis!: That is the oldest trick in the…
     He sits down. His knees come up to his ears.`,{like:['caldis',2]}],
     help:['"I\'ll sit next to you."',`caldis!: Would you? …Well, then. I shall want a hat.
     Somebody gives him a flowerpot. He puts it on. It's awful. It rather suits him.`,{like:['caldis',3]}],
     off:['"He doesn\'t have to."',`caldis!: No. I don't, do I?
     He thinks about it. It's a new thing, not having to. He turns it over.
     caldis!: What sort of cake?`,{like:['caldis',2]}]})}},
 {f:'cs-2',at:['moot',12,6,'The first case: a wall'],who:[['tully',11,6,1.4],['perrin',14,6,-1.4],['nasrin',15,3,0]],text:'You divided a wall between a brother and a sister who\'ve each been moving it in the night for twelve years.',run:async $=>{await tell($,`tully: She moves it.
   perrin: *He* moves it.
   nasrin: It's gone forty feet. It's in the pond.
   caldis!: Which of you started?
   They both point. They've got the same finger.`);
   await choose($,'Caldis leans over. "What would you do?" he says, behind his hand.',{swap:['"Swap houses."',`There's a terrible pause.
     tully: Mine's got the good stove.
     perrin: You said it was broken!
     They go off, shouting. By the evening, they've had supper in both.`,{set:'cs-swap'}],
     mend:['"Mend it together. In daylight."',`perrin: I'd have to see him.
     caldis!: Yes. That's the sentence.`,{like:['caldis',1]}],
     take:['"Take it down."',`They look at each other. You don't think it had ever come up.
     tully: Where'd I put my cup?`,{like:['neve',1]}]})}},
 {f:'cs-3',at:['moot',10,8,'The second case: a rabbit'],who:[['lindy',9,8,1.3],['nasrin',15,3,0]],text:'A rabbit called Admiral ate a prize marrow. He\'s been bound over to keep the peace.',run:async $=>{await tell($,`lindy: He didn't mean to.
   The accused is in a bucket. He's very large. He's still chewing.
   nasrin: It was Farid's marrow. It'd got a name.
   caldis!: Has the rabbit anything to say?
   The rabbit hasn't.`);
   await choose($,'Lindy\'s about seven. Her chin\'s going.',{serve:['"Community service. He can eat the weeds on row four."',`lindy: He'd love that.
     caldis!: He isn't supposed to love it. …Very well. He may love it a little.`],
     truth:['"What did it taste like?"',`lindy: I don't know! I only had a bit!
     The whole valley's got its hand over its mouth. So has the plaintiff. So, a moment later, has the judge.
     caldis!: The court will take a very short recess, so that it can laugh.`,{like:['caldis',1]}]})}},
 {f:'cs-4',at:['moot',18,8,'The third case'],who:[['gosse',18,7,.2],['vera',20,8,-1.5],['nasrin',15,3,.6]],text:$=>f($,'cs-tell')?'Old Gosse stood up at the reading of the names, and he said what he\'d done. Vera Sands held the page for him.':f($,'cs-water')?'Old Gosse carries Vera\'s water. He\'ll do it every day until one of them dies. He asked if he could.':'You sent Old Gosse away from the valley. He went. Vera Sands watched him go, and she didn\'t look any lighter.',run:async $=>{await tell($,`Nobody's knitting.
   gosse: I'd like to be tried, please.
   He's about seventy. He's got his best coat on. He's holding a tin cup.
   gosse: In the dry year. I'd a tank. Under the floor. I never told anybody. It was sixty liters. I thought, "It's only for us." I'd two little ones.
   gosse: Mrs. Sands came to the door. She'd got her boy with her. She asked if we'd any. And I said, "No."
   He's looking at the cup.
   gosse: He was called Rowan. He was four. That's twenty-six years.
   vera: I knew.
   vera: I heard it slosh.
   It's so quiet that you can hear the lamps.`);
   await tell($,`Caldis has taken the flowerpot off.
   caldis!: I can't make a joke about this. I've looked.
   caldis!: This is why I left. There was always somebody standing there, holding something. And they'd all look at me.`);
   await choose($,'He\'s turned to you. He isn\'t asking you to do it. He\'s asking you not to go.',{ask:['"Mrs. Sands. What do you want?"',`vera: I want him to say it. Not here. When they do the names.
     vera: They say, "Sands, Rowan, aged four." And they go on to the next. And I want somebody to say why.
     gosse: …I can do that.
     vera: I'll hold the page. You'll only drop it.`,{set:'cs-tell',like:['caldis',4]}],
     water:['"He owes you water."',`caldis!: Yes. That's… Yes.
     caldis!: Every day, Mr. Gosse. To her door. You'll knock, and she can take it, or she can throw it at you. That's up to her.
     gosse: For how long?
     Caldis doesn't say anything. He just looks at him, quite kindly, until the old man nods.`,{set:'cs-water',like:['caldis',3]}],
     away:['"He shouldn\'t be here."',`vera: No.
     vera: No, he shouldn't.
     He puts the cup down on the floor. He goes out. He takes the long way round, so as not to walk in front of anybody.
     caldis!: That's the one that my father would have given.
     He doesn't say it as if it were a compliment.`,{set:'cs-away',like:['caldis',-1]}]});
   await tell($,`Afterwards, he sits on the stool for a long time. Somebody brings him the cake.
   caldis!: I wasn't dreadful. Was I?`);$.pay(80)}}]);
O2.talk('terrace','gosse',24,6,-1.4,'Old Gosse, with a bucket',$=>f($,'cs-water'),chat('xgos',`gosse: She threw it at me. The day after, she took it.`,`gosse: It's four hundred and seven steps. I'd never counted them, before.`));
// ---------- something in the pipes ----------
O2.side('eel','The One That Got Everybody\'s Hat',['bo-done'],[
 {f:'ee-1',at:['lantern',24,8,'Len Ashe, looking at his hand'],who:[['len',25,8,-1.4]],text:'Something in the Black Mere took Len\'s wedding ring, and his net, and very nearly Len. It\'s had fourteen hats this year.',run:async $=>{await tell($,`len: It took my ring.
   It's a long speech, for Len.
   len: It's as long as a boat. It comes up slow. It's got a light in its mouth. I'd my hand in the water, and it just… It was quite gentle.
   juno: You've got a sea monster.
   len: Lake.`)}},
 {f:'ee-2',goal:'Three people have seen the thing in the mere up close. Find out what it wants.',need:3,text:'It only takes things that are loose. It leaves the living alone. And it hums while it does it.',parts:[
  {f:'ee-a',at:['mere',12,9,'A raft, with a bite out of it'],run:async $=>{await tell($,`It's a perfectly round bite. There aren't any tooth marks. It's polished.`);await choose($,'You put your hand in the hole. The edge is as smooth as a cup.',{eng:['It isn\'t a bite.','',{skill:'engineering',dc:14,win:`It's an intake, a meter across. Somebody built it, to go up something exactly that wide.
      tomas: That's a main! That's the width of a rain main!`,lose:`It's a very neat monster.`,won:'ee-pipe'}],hat:['There\'s a hat in it.',`It's a good hat. It's been washed.`]})}},
  {f:'ee-b',at:['mere',25,11,'A row of hats, drying on a branch'],run:async $=>{await tell($,`There are thirteen of them. They're in order of size. Somebody's pegged them out.
    neve: That's… Monsters don't do laundry.`)}},
  {f:'ee-c',at:['lantern',12,11,'A noise, under the water'],run:async $=>{await tell($,`You put your ear to a pipe. It's a long way down. It's four notes, going round and round.
    ledger: That is the Meliora maintenance call. "All clear. All clear." It is what they play when a pipe is clean.
    ledger: It is Unit Three. It was switched off in 2650. I do not think that anybody told it.`)}}]},
 {f:'ee-3',at:['mere',7,4,'A light, coming up slowly'],text:$=>f($,'ee-work')?'Unit Three has got the whole of Ombra\'s pipes to clean again. It\'s very happy. There\'s a hum in the taps.':f($,'ee-rest')?'Unit Three\'s switched off, and it was thanked. Len goes and sits by it, on Sundays.':'Unit Three lives in the mere. Everybody\'s sewn their hats on.',run:async $=>{await tell($,`It comes up. It keeps on coming up. It's a hundred feet long, and it's jointed, like a bracelet, and it's got weed all down its back. There's a ring of brushes where its face ought to be.
   It's got a light in the middle. It looks at you. It looks at your hat.
   And behind it, in the reeds, there's an engine, and a harpoon.
   "Stand clear!" says somebody in mint green. "That's salvage!"`);
   await battle($,[['enforcer',15,11,'Clearance Whaler'],['gunner',6,3,'Clearance Gunner'],['trooper',11,8,'Clearance Hand 1'],['trooper',9,6,'Clearance Hand 2'],['drone',7,6,'Net Drone 1'],['drone',4,5,'Net Drone 2']],{scale:.82,goal:{type:'guard',ward:['walker',5,5,'Unit Three','walker'],text:'They want to cut Unit Three up for parts. Keep them off it.'}},`You wake up in something wet and round, and you're being very carefully brushed. It puts you down on the bank. It's done behind your ears.`);
   await tell($,`They've gone. It's stopped humming. It puts its great round head down on the bank, next to Len, and it opens.
   Inside there's a small brass tray, and on it there's a net, folded, and a pipe, and a set of teeth, and a ring.
   len: …
   He puts it on. He turns it round, twice.
   eel: All clear?
   It's the first time it's gone up at the end.`);
   await choose($,'Nobody\'s told it anything for two hundred years.',{work:['"No. There\'s lots to do. Would you like to?"',`It thinks about it. All the brushes go round at once.
     It goes rattling down the main. In a minute or two, every tap in the valley starts to sing.`,{set:'ee-work',like:['tomas',2]}],
     rest:['"All clear. You did it. You can stop now."',`eel: All clear.
     The light gets smaller. It isn't sad. It's like watching somebody put their feet up.
     Len sits with it. He holds its… He holds one of its brushes, until it's gone out.`,{set:'ee-rest',like:['ledger',2]}],
     free:['"You don\'t have to do anything at all."',`It looks at the mere. It's a very big mere.
     It takes your hat, and it goes.`,{set:'ee-free',like:['neve',1]}]});$.pay(90);$.find()}}]);
