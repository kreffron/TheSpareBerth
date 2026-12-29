// Five more things going on aboard the Perpetua: a debt, a clever child, a strike, a man selling Earth, and the trays.
import {World,tell,choose,chat,crew,aboard} from './kit.js';
import {battle} from './tern2.js';import {port} from './leave.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
export const L=new World('liner',$=>f($,'pp-in')&&port($.S)==='pp');
L.cast({serel:['Advocate Serel, with a folding table','serel'],wren:['Cordelia Wren, aged eight','imani'],wrenm:['Mrs. Wren','guest6'],lark:['Mr. Lark, of the Academy','guest1'],larka:['Mrs. Lark, of the Academy','guest5'],tilly:['Bosun Tilly Okoro','hand2'],ambrose:['Ambrose, a waiter','hand1'],foss:['Sir Peregrine Foss','guest3'],bibi:['Contessa Bibi','guest2'],edda:['Mrs. Edda Lyle, aged ninety','edda'],tray:['A tray',null],trays:['Forty trays',null],sweep:['The Exterminator','guest3']});
// ---------- a prince’s debts ----------
L.side('debts','A Prince\'s Debts',['pp-table','pp-ilya'],[
 {f:'pd-1',at:['suites',9,6,'A Sael lady, with a folding table'],who:[['serel',9,5,0]],text:'Advocate Serel has a bill for Caldis. It isn\'t for what he\'s lost. It\'s for what he\'s sent.',run:async $=>{await tell($,`She's set it up in the middle of the corridor. She's got a cloth on it, and an inkwell, and a very small bell. There's a queue of nobody.
   serel: Is he with you? The tall one, with the excuses?
   caldis!: Serel. You look marvelous. You look as though you hadn't slept since I was ten.
   serel: The House of Annath sent me to ask for forty thousand marks. It's what you've lost at cards since the spring.
   caldis!: Is that all? I've been trying.
   serel: Yes. That's just it. I've added it up. I'm afraid I add things up, it's a habit.
   She turns the ledger round. It's a very neat column.
   serel: Every week, he loses the same sum. To the mark. Nobody's that unlucky, Captain. It'd take an artist.`);
   await choose($,'He\'s stopped smiling. It\'s only for about as long as it takes to notice.',{ask:['"Lose it to whom?"',`serel: To the house. And then, every Friday, the house pays exactly that much to a "medical trust." It hasn't got a name on it. It's got two letters.
     caldis!: Serel. Please.
     serel: I. A.
     It's the first time you've heard him say please as if he meant it.`,{set:'pd-ia'}],
     wit:['"What happens if nobody pays?"',`serel: Some young men come and hit him. I'm to say it nicely. They're in the Baggage Hold. They've had a very long trip, and they've not been given any lunch.`],
     cal:['Look at Caldis. Wait.',`caldis!: …It's an old servant of the family's. She's not well. I'd be so grateful if we could talk about literally anything else.
     It's a good lie. He's even got her coughing.`,{if:crew($,'caldis'),like:['caldis',1]}]})}},
 {f:'pd-2',at:['casino',7,2,'Rafael, about a man who can\'t win'],text:'Rafael says that Caldis was the best loser he ever saw. He could throw a hand so gently that it said thank you.',run:async $=>{await tell($,`rafael: You want to know if he cheats? Oh, he cheats all the time. I've never seen anybody work so hard to lose.
   rafael: I taught nine-year-olds, before. You get to know the look. It's somebody who knows the answer, and is putting their hand down.`);
   await choose($,'He deals you a hand, out of habit. It\'s awful.',{pay:['"Who picks up the money?"','',{skill:'persuasion',dc:14,win:`rafael: A courier. Friday nights. Gray gloves, no name. She always takes one mint.
     You think about that. You've met somebody with gray gloves.`,lose:`rafael: That'd be telling. And I do like to be able to walk home.`,won:'pd-gloves'}],
     why:['"Why are you telling me?"',`rafael: Because he tips the busboys. And because he always asks what I'm reading. You'd be surprised how many people don't.`]})}},
 {f:'pd-3',at:['baggage',15,7,'Some young men who haven\'t had lunch'],text:'The House of Annath\'s young men have gone home. Serel sent them, in the end. She used the bell.',run:async $=>{await tell($,`There are six of them. They've got beautiful coats on. They're sitting on somebody's trunks, passing round a single biscuit.
   "Prince," says the one with the sword. "It's nothing personal."
   caldis!: Hallo, Oren. How's your mother?
   "She says you still owe her a letter."`);
   await battle($,[['rogue',19,6,'House Blade Oren'],['rogue',18,10,'House Blade of Annath'],['trooper',21,7,'Annath Guard 1'],['trooper',17,2,'Annath Guard 2'],['gunner',23,7,'Annath Rifle'],['mender',24,4,'Annath Physician']],{scale:.84,goal:{type:"leader",text:"Oren’s the one who was insulted. Put him down, and it’s settled."}},`You wake up inside a trunk. It's full of somebody's scarves. It's actually quite comfortable. There's a note pinned to you. It says "Sorry. O."`);
   await tell($,`A small, clear ring. That's the bell.
   serel: That will do. Oren, tuck your shirt in.
   serel: I was sent to find out if he'd pay. I wasn't sent to find out why. I shall say he was very rude to me.`)}},
 {f:'pd-4',at:['prom',17,6,'Caldis, throwing bread at a mechanical swan'],if:$=>aboard($,'caldis'),wait:$=>f($,'pp-truth')||f($,'gd-walk')||f($,'job-done'),who:[['caldis',17,7,-1.5]],text:$=>f($,'pd-left')?'You didn\'t ask Caldis about the two letters. He noticed. He\'ll remember it.':f($,'pd-paid')?'You put your own money into a trust with two letters on it. Caldis can\'t think of anything funny to say about it.':'You asked Caldis who the two letters were. He nearly told you.',run:async $=>{await tell($,`There's a tin swan in the fountain. It goes round. The bread's got rather soggy.
   caldis!: They're terribly overrated, swans. All neck and no conversation.
   caldis!: You're going to ask me about the letters. You've been carrying the question about since we docked.`);
   await choose($,'He\'s run out of bread. He goes on throwing.',{ask:['"Who\'s I. A.?"',`caldis!: Somebody who used to hold my hand on the stairs.
     caldis!: She thinks that it comes from an insurance company. She'd send it back. She'd send it back with a covering note.
     He looks at you. He's right on the edge of it. You can see him leaning over to look at the drop.
     caldis!: Another time. When I've had some practice.`,{set:'pd-asked',like:['caldis',1]}],
     leave:['"I\'m not going to ask."',`caldis!: No?
     caldis!: That's… How extraordinarily inconvenient of you. I'd got a speech.
     He sits down next to you. He doesn't make a single joke for six whole minutes. It's the longest anybody's ever known.`,{set:'pd-left',like:['caldis',3]}],
     pay:['Put a hundred marks on the bench. "For the trust."',`caldis!: You don't know who it's for.
     You say you know who it's from.
     He picks it up. He counts it. He counts it again. His hands aren't quite steady.`,{if:($.S.money||0)>=100,set:'pd-paid',like:['caldis',3]}]});
   if(f($,'pd-paid'))$.S.money-=100;else $.pay(60)}}]);
// ---------- the clever child ----------
L.side('wren','Hide and Seek',['dressed','pp-below'],[
 {f:'ly-1',at:['prom',6,5,'A small girl, counting to a hundred'],who:[['wren',6,6,.4]],text:'Cordelia Wren is eight. She\'s won hide-and-seek forty-one times in a row. She says that the other children are "so loud."',run:async $=>{await tell($,`wren: Ninety-eight. Ninety-nine. A hundred. Pim's in the big plant. Theo's under the lady. Oh, that's not fair, Henrietta's just gone to have her tea.
   She hasn't turned round. She's got her face in a pillar.
   neve: How d'you know where they are?
   wren: I can hear them. Not with my ears. You're the lady who's hungry.
   neve: …
   wren: You're really, really loud.`);
   if(crew($,'neve'))await tell($,`Neve gets down on one knee. She does it slowly, as you would with something that might bolt.
     neve: Who else have you told?
     wren: Mummy. She cried. And then she told the Larks. They're ever so nice. They've got a school.`),$.like('neve',1);else await tell($,`wren: Mummy cried. And then she told the Larks. They're ever so nice. They've got a school.`)}},
 {f:'ly-2',at:['suites',27,8,'A nice couple, with a brochure'],who:[['larka',27,9,-1.5],['lark',28,8,-1.5],['wrenm',25,8,1.5]],text:'The Larks run a school for gifted children on Secunda. It\'s got ponies. It hasn\'t got any visiting days.',run:async $=>{await tell($,`larka: And there are ponies. And a lake. And the food's marvelous, isn't it, darling?
   lark: I always have seconds.
   wrenm: And I could come at half-term?
   They look at one another. It's very quick.
   larka: We find that it unsettles them.
   The pen's already in Mrs. Wren's hand. It's the sort of pen that you're allowed to keep.`);
   await choose($,'The brochure\'s on the table. There\'s a picture of forty children, on a lawn. They\'re all looking slightly to the left.',{look:['Look at the picture.','',{skill:'perception',dc:13,win:`They're looking at somebody who's holding something. You can see its shadow. And the child on the end, with the red hair, has got a number on her sock.
     neve: That's my sock.`,lose:`It's a lovely lawn. It's extremely flat.`,won:'ly-sock'}],
     neve:['"Neve. Tell her."',`neve: It's not a lake. It's a tank. They fill it up, and they see how long.
     neve: It smells of oranges. The whole place does. It's what they put on the floors. I can't, I don't eat them.
     Mrs. Wren puts the pen down. She puts it down quickly.
     lark: I think that this young lady's overtired.`,{if:crew($,'neve'),set:'ly-told',like:['neve',3]}],
     stall:['"She\'ll need a test, surely? Before you take just anybody."',`larka: …Well. Of course. Naturally. We've a little kit. Shall we say half past four?
     It's bought you two hours.`]})}},
 {f:'ly-3',at:['prom',4,8,'Two hours, and a pack of cards'],who:[['wren',4,9,.2]],text:$=>f($,'ly-good')?'Cordelia failed her test. She failed it so well that Mr. Lark patted her on the head.':'Cordelia did her best to fail. It\'s very hard to be bad at something that you\'re good at.',run:async $=>{await tell($,`wren: I've got to lose? On purpose?
   neve!: You've got to be ordinary. It's harder. Losing's easy. If you get all of them wrong, then they'll know.
   neve!: You want to get six out of ten. And you want to be a bit cross about it.
   caldis: May I? This is, if I say so myself, my field.`);
   const a=await choose($,'It\'s circles and squares, on the backs of cards. She\'s got to not know.',{noise:['"Sing something in your head. The most annoying song you know."',`She thinks. A slow and dreadful smile comes over her.
     wren: There's one about a crab.
     In four minutes, Neve's got her hands over her ears, and nobody's said a word.`,{set:'ly-good',like:['neve',2]}],
     bluff:['"Watch my face. Say whatever I look like I\'m hoping for."','',{skill:'deception',dc:15,win:`She gets it at once. She's a horrible little natural. Six out of ten, and a sulk that you could hang a coat on.`,lose:`She gets nine. And then she gets ten. "Sorry," she says. "You think in capitals."`,won:'ly-good'}],
     tired:['"Don\'t try at all. Just be eight."',`wren: Oh! I can do that.
     She drops all of the cards. She picks them up. She's got jam on them. You don't know where from.`,{set:'ly-good',like:['juno',1]}]});
   await tell($,f($,'ly-good')?`larka: Six. Oh, dear. What a shame.
     lark: Never mind, sweetheart. We can't all be special.
     wren: I know! I'm going to be a vet.`:`larka: Nine. Well! Well. Darling, would you send for the boys?`)}},
 {f:'ly-4',at:['suites',24,6,'The Larks\' luggage has got legs'],if:$=>!f($,'ly-good')||f($,'ly-told')||f($,'ly-sock'),who:[],text:'The Larks\' boys tried to take her out in a laundry hamper. Mrs. Wren hit one of them with an ottoman.',run:async $=>{await tell($,`There are four large men in the corridor, with a laundry hamper. It's giggling. Then it stops.
   wren: Neve? I don't like this game.
   neve!: No.
   It's all she says. The lights go down, all along the corridor, one after another.`);
   await battle($,[['enforcer',22,5,'Academy Porter'],['trooper',20,6,'Academy Boy 1'],['trooper',24,5,'Academy Boy 2'],['raider',18,5,'Academy Boy 3'],['spotter',26,6,'Mr. Lark'],['mender',27,5,'Mrs. Lark']],{scale:.84,goal:{type:'reach',zone:[[24,6],[25,6],[26,6],[25,5],[26,5]],text:'Get to the hamper before they get it to the lift.'}},`You wake up in the hamper. It's empty. There's a very small shoe in it. Down the corridor, somebody's shouting, "Not on *my* floor!" and there's the crunch of a tray.`);
   await tell($,`larka: You've no idea what you're doing. Do you know what she'd be worth?
   wrenm: I do, actually.
   And she picks up an ottoman.`);$.like('neve',2)}},
 {f:'ly-5',at:['prom',6,5,'Cordelia, not counting'],who:[['wren',6,6,.4],['wrenm',7,5,-1.4]],text:$=>f($,'ly-pell')?'Cordelia\'s going to Neve\'s people, on Pell. They\'ve got forty bunks, and nobody there wears a number.':f($,'ly-stay')?'Cordelia\'s staying with her mother, and practicing being ordinary. She\'s getting quite bad at hide-and-seek.':'Cordelia\'s coming to see Neve on Saturdays, until the liner turns round.',run:async $=>{await tell($,`wrenm: I thought I was doing the right thing. They'd got a crest.
   wrenm: What do I do? Everybody's going to find out. She told the Captain what he was having for lunch.`);
   await choose($,'She\'s holding her daughter\'s hood, as if there were a wind.',{pell:['"There are people on Pell. They know what she is. They\'d take you both."',`neve!: You'd have to work. It's mostly washing up. But there's a rule. Nobody's allowed to say "gifted." You put a mark in the jar.
     wren: Can I bring my rabbit?
     neve!: It's compulsory.`,{set:'ly-pell',like:['neve',2]}],
     stay:['"Keep her with you. Teach her when to be quiet."',`neve!: I could show her. It's like, you've got a door. You have to find out where the handle is.
     wren: Mine's got a cat flap.`,{set:'ly-stay',like:['neve',2]}],
     neve:['"Neve?"',`neve!: Me? I can't… I'm not a school.
     neve!: Saturdays. I've got Saturdays.
     She says it as if she'd been hiding them.`,{if:aboard($,'neve'),set:'ly-sat',like:['neve',3]}]});$.pay(90)}}]);
// ---------- the strike ----------
L.side('strike','The Spoon Strike',['pp-chief','pp-drive'],[
 {f:'st-1',at:['crew',6,10,'Six hundred people, not washing up'],who:[['tilly',6,9,0],['ambrose',4,10,1.2]],text:'The crew haven\'t been paid since the spring. They\'ve been paid in casino chips. You can only spend them upstairs, and they aren\'t allowed upstairs.',run:async $=>{await tell($,`Nobody's working. They're all just sitting there, very politely, with their hands in their laps. There's a mountain of plates.
   tilly: Bosun Okoro. We've downed spoons. It's not a mutiny. We looked it up.
   ambrose: They pay us in these.
   He's got a pocketful. They're blue, and they're very pretty, and they've got a little gold ship on them.
   ambrose: They're only good in the Meridian Room. And if I go in the Meridian Room without a tray, then I'm trespassing.
   juno: That's scrip. That's scrip! They did that to my nan!
   tilly: We'd want it in money, please. That's all. And we'd want somebody to look at us when they said good morning.`);
   await choose($,'Somewhere up there, four thousand people are about to want their lunch.',{back:['"What do you need?"',`tilly: Proof. She'll say she never knew. They never do know, do they? It'll be written down in the cage, behind the cashier.`,{like:['juno',1]}],
     med:['"Let me talk to Odile."',`ambrose: Miss Marchand? She's in the same boat, sir. It's the same chips. She just folds them nicer.`],
     cold:['"You\'ve picked a bad week."',`tilly: There's never been a good one. We did look.`]})}},
 {f:'st-2',at:['casino',24,3,'The cashier\'s cage'],text:'It\'s all in the cage book. The Varmas have been paying the crew in chips for fourteen years. They\'ve been calling it "Morale."',run:async $=>{await tell($,`It's brass, and it's got a very small window, and behind it there's a very big book.`);
   await choose($,'The cashier\'s got his back to you. He\'s doing a jigsaw.',{lift:['Reach through and turn the pages.','',{skill:'sleight',dc:14,win:`MORALE (CREW). It's written at the top of every page. It goes back for fourteen years. It comes to four hundred and six thousand marks.`,lose:`"Can I help you?" He's got a piece of sky in his hand. You buy ten marks' worth of chips, and you read it upside down instead. It takes much longer.`}],
     truth:['"I\'d like to see how the crew\'s paid."',`He looks at you. He looks at the window. He turns the book round.
     "My sister's in the laundry," he says. "I didn't show you. I was doing the sky."`,{like:['tomas',1]}],
     neve:['"Neve."',`You don't see her do it. You just notice that you're holding a page.`,{if:crew($,'neve'),like:['neve',1]}]})}},
 {f:'st-3',at:['prom',21,10,'Some gentlemen who\'ve come to help with the washing up'],text:'The House sent twenty valets down to wash up. They\'d brought sticks. They hadn\'t brought any aprons.',run:async $=>{await tell($,`They're from the House. They're in tailcoats. They're going down to the kitchens to "assist," and every one of them's got something up his sleeve.
   tilly: Oh, no, you don't. Not in my scullery.
   ambrose: They'll break the good plates!`);
   await battle($,[['enforcer',22,8,'House Butler, assisting'],['trooper',24,10,'House Valet 1'],['trooper',20,7,'House Valet 2'],['thug',25,7,'House Valet 3'],['burner',26,9,'House Pastry Chef'],['spotter',27,5,'House Under-Butler']],{scale:.82,goal:{type:"alarm",who_:"House Valet 1",text:"One of the valets is going for the bell pull. Stop him."}},`You wake up in a sink. It's the pan sink. Somebody's put a towel under your head. "Two of them are locked in the bread oven," says the Bosun. "It's off. We're not animals."`)}},
 {f:'st-4',at:['prom',14,9,'Odile, and a very long bill'],who:[['tilly',13,9,1.4],['ambrose',15,10,-1.2]],text:$=>f($,'st-won')?'The crew were paid. In money. The Spoons have got a committee, and it\'s got a flag, with a spoon on it.':f($,'st-share')?'The crew own a fiftieth part of the Perpetua now. They\'ve asked for the bit with the kitchens.':'They went back to work, for the promise of it. The Bosun\'s framed the promise.',run:async $=>{await tell($,`odile: Four hundred and six thousand. I've read it twice. I kept on thinking that there'd be a joke at the end.
   odile: I can sign for a good deal, Captain. I've got her stamp. I've had it for nineteen years, and I've never used it for anything but flowers.
   She's got it in her hand.`);
   await choose($,'The whole Promenade\'s gone quiet. There\'s a duke, holding his own coat.',{sign:['"Use it."',`She breathes on it. She brings it down, and it makes a noise like a small door.
     odile: There.
     odile: Good morning, Mr. Ambrose.
     ambrose: …Good morning, Miss Marchand.
     It goes all the way down the stairs. You can hear it going. Six hundred people, saying good morning.`,{set:'st-won',like:['juno',3]}],
     share:['"Don\'t take the money. Take a share."','',{skill:'persuasion',dc:16,lever:['pp-kv','har-kind'],win:`tilly: A share of what?
     You say, of the ship. She looks up. She looks at the chandeliers, one after another, all the way down.
     tilly: I'd want the bit with the kitchens.`,lose:`ambrose: That's lovely, sir. Can you eat it?
     odile: He's quite right.
     She stamps the bill.`,won:'st-share'}],
     wait:['"After the gala. You have my word."',`tilly: That's thirteen years of after.
     She looks at you for some time.
     tilly: All right. But you'll write it down.`,{set:'st-late'}]});
   if(!any($,'st-share','st-late'))$.set('st-won');$.pay(100)}}]);
// ---------- a man selling Earth ----------
L.side('earth','A Nice Little Place in Kent',['dressed'],[
 {f:'kt-1',at:['prom',25,8,'A gentleman, selling a field'],who:[['foss',26,8,-1.5],['bibi',27,9,-1.6]],text:'Sir Peregrine Foss is selling plots of land on Earth. They\'ve got roses. They\'re going very fast.',run:async $=>{await tell($,`foss: Kent, madam. The garden of England. Two acres, with a stream. You can hear the church.
   bibi: I've bought four.
   foss: When the lanes close, there'll be those who are out here, and there'll be those who are home.
   A queue's formed. Some of the people in it have brought jewel boxes.
   tomas: I've been to Kent. I went for a conference. It was… There was a lot of concrete.
   foss: This is the other part.`);
   await choose($,'He\'s got a photograph. It\'s green. It\'s so green that everybody\'s leaning towards it, like plants.',{when:['"When was that taken?"',`foss: Oh, recently.
     There's a car in it. Tomas looks at the car for a long time.
     tomas: That's got wheels.`,{like:['tomas',1]}],
     buy:['"Put me down for one."',`foss: A sound man! Ten marks, to hold it.
     It's a beautiful certificate, with a seal on it, and a small drawing of a sheep.`,{if:($.S.money||0)>=10,set:'ea-deed'}],
     old:['Look at who isn\'t in the queue.',`There's a very old lady, on a bench, on her own. She's got a stick. She's looking at the picture, and she's crying, without making any noise about it.`,{set:'ea-edda'}]});if(f($,'ea-deed'))$.S.money-=10}},
 {f:'kt-2',at:['prom',3,10,'A very old lady on a bench'],who:[['edda',2,10,1.4]],text:'Mrs. Lyle left Kent six years ago. There aren\'t any roses. Nobody\'s been outdoors there since she was seventy.',run:async $=>{await tell($,`edda: It's a lovely photograph. That's Tenterden. I was married in that church.
   edda: He's selling it, is he? He's welcome. You can't stand in it.
   tomas: I'm sorry?
   edda: Well, you can't go out, dear. Nobody's been out for twenty years. It's all indoors, now. They bring it round in the mornings.
   tomas: They bring what round?
   She pats his hand.
   edda: The air.`);
   await choose($,'She says it exactly as you\'d say "the milk."',{more:['"Mrs. Lyle. How long has it been like that?"',`edda: Oh, it was always going to. They said it was only the summers. And then it was only London.
     edda: We were told not to mention it, when we left. They gave us a form. They said it'd only upset people.
     tomas: …Captain. That isn't on any of the news. I'd have seen that.`,{set:'ea-air',like:['tomas',2]}],
     home:['"Do you miss it?"',`edda: Every minute.
     edda: I miss drizzle.`,{set:'ea-air'}]});await tell($,`It's a small thing. She goes back to her tea. But Tomas has got his notebook out, and he's written it down, and he's underlined it twice. He doesn't say why.`)}},
 {f:'kt-3',at:['suites',24,5,'Sir Peregrine\'s door, half open'],who:[['foss',25,8,-2.8],['bibi',27,8,2.6]],text:$=>f($,'ea-back')?'Sir Peregrine gave it all back. He was quite good at it. He\'d never tried it in that direction before.':f($,'ea-stow')?'Sir Peregrine\'s money went to the people behind the wall. He says that it\'s the best return he\'s ever had.':'Sir Peregrine was asked to leave. As nobody can leave, he\'s been put in the laundry.',run:async $=>{await tell($,`They're packing. There's a heap of jewelry on the bed, about as big as a dog.
   bibi: I *said* that the old lady'd talk.
   foss: She's got a very honest face. I nearly sold her a farm.
   He sees you. He doesn't jump. He just gets very slightly smaller.
   foss: I've never been, you know. To Earth. I was born on a barge. I had that picture over my bed. I used to think, if I could only get enough of them to believe it…`);
   await choose($,'The Contessa\'s got a hand in her bag. It isn\'t for a handkerchief.',{back:['"Give it back. All of it. In person."','',{skill:'persuasion',dc:14,win:`bibi: Peregrine. He's got a point.
     He goes down the whole queue, with a tray. He knows everyone's name. He says the stream had turned out to be seasonal.`,lose:`bibi: I'll give *you* back.
     It's a very small pistol. Your coat's got a hole in it. But she's crying, and he's taken it off her, and he's already sorting the rings.`,set:'ea-back'}],
     stow:['"There are thirty people living behind a wall. They could use this more than a duke could."',`foss: Behind a wall? For how long?
     It takes him about a second. He's already putting the lid on.
     foss: It wouldn't be stealing, would it? It'd be more in the way of… of real estate.`,{if:f($,'stow-found'),set:'ea-stow',like:['neve',2]}],
     hall:['Call the guard.',`halloran: Kent, is it? I've an uncle in Kent.
     She hasn't. You can tell.`,{set:'ea-hall'}]});
   if(!any($,'ea-stow','ea-hall'))$.set('ea-back');$.pay(80)}}]);
// ---------- the trays ----------
L.side('trays','Forty Trays',['pp-below'],[
 {f:'tr-1',at:['crew',10,2,'A kitchen with nothing to carry anything'],who:[['ambrose',11,2,-1.2]],text:'All forty of the liner\'s floating trays have gone missing. The one called Percival is thought to be the ringleader.',run:async $=>{await tell($,`ambrose: They've gone, sir. All of them. There were forty at breakfast. I turned round to do the marmalade.
   ambrose: They've been odd since we docked. That was when the big one, Number Nine, went over the rail. In the Ninth Deck. Somebody'd bet somebody that it couldn't swim.
   juno: They threw it in the fountain?
   ambrose: They clapped, miss.
   There's a teaspoon on the floor. There's another one, a bit further on. It's a trail. It goes down.`)}},
 {f:'tr-2',at:['baggage',25,10,'Thirty-nine trays, in a circle'],text:'The trays were holding a funeral. Nobody had ever shown them how. They\'d got it nearly right.',run:async $=>{await tell($,`They're all there. They're hanging in the air, in a ring, at about the height of your chest. They've turned their lights down.
   In the middle there's a napkin. It's been folded into a swan. Number Nine's on it. He's bent right across.
   tray: *Bip*.
   trays: *Bip*.
   There's a long pause. One of them goes forward. It puts down a sugar lump.
   tomas: Oh, my word. They don't… Nobody programmed that.`);
   const a=await choose($,'They\'ve seen you. Thirty-nine little lights have all come round.',{hat:['Take off your hat.',`You haven't got a hat. You do it anyway.
     Thirty-nine lights go down, and come up again. Then they all shuffle along. They've left a gap in the ring, about as wide as you are.`,{set:'tr-in',like:['tomas',1]}],
     fix:['"Tomas. Can he be mended?"','',{skill:'engineering',dc:15,win:`It takes an hour. There's a good deal of tape. And then there's a very small hum, and Number Nine comes up off the napkin, sideways.
     trays: *BIP!*
     You've never heard forty of anything be so happy.`,lose:`tomas: No. I'm sorry. The gimbal's gone right through his… No.
     He takes off his glasses, and he cleans them. One of the trays offers him a napkin.`,won:'tr-nine'}],
     sugar:['Find something to put down.',`You've got a button. You put it next to the sugar lump. They all look at it.
     tray: *Bip*.
     You're fairly sure that that was thank you.`,{set:'tr-in',like:['juno',1]}]})}},
 {f:'tr-3',at:['crew',12,10,'A man with a net'],text:'The House wanted the trays melted down. The trays didn\'t. They\'re very good at going for the knees.',run:async $=>{await tell($,`sweep: Faulty stock. Thirty-nine units. I've got a docket. They go in the crusher, and there's a new lot coming from Pell.
   The trays have all got behind you. They're trying to be quiet. One of them's rattling.
   sweep: It's a tray, Captain.`);
   await battle($,[['enforcer',15,8,'House Exterminator'],['drone',13,8,'Net Drone 1'],['drone',17,10,'Net Drone 2'],['trooper',16,11,'House Valet 1'],['trooper',12,11,'House Valet 2'],['drone',11,8,'Net Drone 3']],{scale:.8,way:{q:"He’s got a net in each hand, and a very small hat.",text:"“It’s one cat.”",skill:"persuasion",dc:16,win:"\"They said it was a leopard,\" he says. He looks at the size of the net. He goes quite pink. He's got a cat at home. He shows you a picture.",lose:"\"That's what the last man said,\" he says."}},`You wake up. You're moving. You're being carried down the corridor, flat on your back, on thirty-nine trays. They've put a parsley garnish on you.`)}},
 {f:'tr-4',at:['crew',10,2,'Ambrose, and forty places laid'],who:[['ambrose',11,2,-1.2]],text:$=>f($,'tr-free')?'The trays come and go as they like. They mostly like to come. They\'ve asked for Sundays.':f($,'tr-ship')?'There\'s a tray aboard the Spare Berth. It\'s very proud. It keeps on bringing you things that you\'ve already got.':'Each of the trays has got a name now. Ambrose painted them on himself.',run:async $=>{await tell($,`ambrose: They came back! They've polished themselves.
   ambrose: I don't know what I ought to say to them. I've been putting soup on them for six years.`);await choose($,'They\'re all lined up on the counter. They\'re waiting.',{name:['"Ask them what they\'re called."',`It takes most of the afternoon. It's one bip for no.
     There's a Percival, and a Dorothy, and there's one who'd like to be called Steak.`,{set:'tr-name'}],
     free:['"Tell them that they can go, if they want to."',`Ambrose props the door open. There's a very long silence.
     One of them goes out. It goes about as far as the corner. It comes back, with somebody's empty cup.`,{set:'tr-free',like:['neve',1]}],
     ship:['"One of them keeps following me."',`It's the small one, with the dent. It's been under your elbow the whole time. It's got a biscuit on it.
     "Bip?" it says.`,{set:'tr-ship',like:['juno',1]}]});$.find();$.pay(70)}}]);
L.talk('prom','edda',2,10,1.4,'Mrs. Lyle','kt-2',chat('xedda',`edda: They've done the ceiling to look like sky. It's very good. It's the wrong blue.`,`edda: I came out here to be buried somewhere with a window.`));
L.talk('crew','tilly',5,10,.6,'Bosun Okoro','st-4',chat('xtil',`tilly: I said good morning to a countess. She dropped her fan.`,`tilly: We're striking again. It's for the ducks. In the Ninth Deck. They're not getting any breaks.`));
