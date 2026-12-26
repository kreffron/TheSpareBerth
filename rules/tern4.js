// Tern on the side: a regatta, a lighthouse that isn’t speaking to itself, a goat, a bear, and one lemon.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {T} from './tern.js';
import {battle} from './tern2.js';
import {COURSES,autoRace} from './race.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
T.cast({donal:['Donal, on the left','donal'],fitz:['Fitz, on the right','fitz'],sten:['Sten, with no shoes on','sten'],goat:['The goat',null],bear:['The bear',null],hanne:['Hanne Rask','hanne'],lund2:['Sergeant Lund','lund2'],tor:['Tor’s knitting',null],bond:['A bond clerk, on his own','bond']});
// ---------- the light ----------
T.side('light','The Left Half and the Right Half','tn-meet1',[
 {f:'li-1',at:['farlight',7,7,'A lighthouse keeper, facing left'],who:[['donal',6,8,-1.2],['fitz',21,8,1.2]],text:'Donal and Fitz have kept Farewell Light for thirty years. They haven\'t spoken for nine of them. Donal would like you to tell Fitz that he\'s a stubborn old goat.'.replace(/'/g,'’'),run:async $=>{await tell($,`There's a line painted down the middle of the lighthouse. It goes across the yard, and over the wood pile, and up the door.
   donal: Mind the line. You're on the right side of it. That's to say, the left. *His* is the wrong side.
   donal: We don't speak. It's nothing personal. It's nine years in March.
   donal: You're going round there, are you? Tell him he's a stubborn old goat. And tell him that his chimney wants doing.`)}},
 {f:'li-2',at:['farlight',19,10,'A lighthouse keeper, facing right'],who:[['fitz',18,10,1.2],['donal',6,8,-1.2]],text:'Fitz says that Donal knows perfectly well what he did. It was bishop to queen four.',run:async $=>{await tell($,`fitz: Did he? Did he say *old*?
   He looks delighted. Then he remembers.
   fitz: Tell him that he knows perfectly well what he did. It was bishop to queen four, and he took his hand off it. He took his *hand* off. And then he put it back on.
   fitz: Is he still coughing?`);
   await choose($,'There\'s a chessboard on the windowsill. It\'s exactly on the line. There\'s nine years of dust on it, except for one square.',{cough:['"He\'s coughing. He says that your chimney wants doing."',`fitz: He's one to talk.
     He goes in, and you can hear him moving things about. He comes out with a jar. "That's not for him," he says. "That's just a jar that I've got too much of."`,{set:'li-jar'}],
     move:['Look at the board. Who\'s winning?','',{skill:'lore',dc:19,win:`Neither of them is. It's a draw. It's been a draw for nine years. If anybody'd made one more move, they'd have both seen it.`,lose:`It's chess. There's a horse.`,won:'li-draw'}]})}},
 {f:'li-3',at:['farlight',12,5,'The lamp\'s gone out'],who:[['fitz',13,5,-1.5],['donal',11,5,1.5]],text:'The light went out, and there was a boat. They had to talk, to mend it. Neither of them has stopped since.',run:async $=>{await tell($,`It's just gone, all at once. And out past the point there's a little yellow light, going up and down, and it's coming in much too fast.
   donal: That's the *Marie*. That's Lotte's uncle. She'll be on the Teeth in ten minutes.
   fitz: It's the lens. It's the *left* half. It's always the left half!
   They've both said it to you.`);
   await choose($,'It takes two people to turn the lens. There\'s a handle on the left, and there\'s a handle on the right.',{both:['Stand on the line. "Say it to *him*."',`They look at each other. It's quite a small noise.
     donal: …On three?
     fitz: You always go on *two*.
     donal: I go on two because you're *slow*!
     And it's turning. And they're both shouting, and neither of them's stopped to breathe, and there's a great white bar of light going round over the ice like the hand of a clock.`,{set:'li-talk'}],
     draw:['"It was a draw."',`fitz: It never was.
     donal: Let me see that.
     They look. They look for eleven seconds, which is a long time, with a boat.
     donal: *Well*, I'll be… Get your end, you old fool!
     fitz: *You* get *your* end!`,{if:f($,'li-draw'),set:'li-talk'}],
     self:['Take the left handle yourself.',`You and Fitz turn it. It's very heavy. Donal stands there with his hands held out in front of him, as if somebody'd just taken a tray off him.
     donal: I'd have done it. I was *going* to do it.
     fitz: He was, you know.`]});
   await tell($,`The *Marie* goes by, close enough to read. Somebody on the deck takes off a hat.
    donal: You've got thin.
    fitz: You've got *deaf*.`);$.pay(80);$.like('cass',1)}}]);
T.talk('farlight','donal',11,5,.6,'Donal','li-3',chat('tdon',`donal: He moved his *rook*. In nine years, that's the best that he could come up with.`,`donal: We've painted over the line. You can still see it. We've agreed that you can't.`)).talk('farlight','fitz',13,5,-.6,'Fitz','li-3',chat('tfit',`fitz: Did you know that he sings? He's been doing it the whole time. I thought that it was the *wind*.`));
// ---------- the lemon ----------
T.side('lemon','Tern\'s Lemon'.replace("'",'’'),['kt-lemon','tn-kettle'],[
 {f:'le-1',at:['kettle',19,2,'Gudrun, with a watering can'],who:[['gudrun',20,2,-1.2]],text:'The one lemon on Tern is ripe. Everybody\'s got an idea about who should have it. Nobody will say who.'.replace(/'/g,'’'),run:async $=>{await tell($,`gudrun: It's ripe. It's been ripe since Friday. I haven't told anyone.
   gudrun: Tor grew it. It took him eleven years. He used to say, "When it's ripe, we'll know who it's for." And then he died, and he hadn't said.
   gudrun: If it stays there, it'll drop. And I can't… You're from away. You do it. You pick somebody.`)}},
 {f:'le-2',at:['kettle',14,3,'The lemon'],text:$=>f($,'le-tea')?'Harald got the lemon, in hot water. He’d had the same cold for three winters.':f($,'le-seed')?'Sister Solveig cut it into fourteen, and kept the pips. There are nine new trees, about as high as your thumb.':f($,'le-cass')?'Cass had never had a lemon. He made a face, and then he had some more.':'You left the lemon on the tree. It fell off on Sunday, in front of everybody, and they shared it.',run:async $=>{await tell($,`It's very yellow. You hadn't realized how long it was since you'd seen anything that was.`);
   await choose($,'It comes off in your hand, as if it had been waiting to be asked.',{tea:['Harald Sorley. He\'s had a cough all winter.',`ragna: A *lemon*? For Harald?
     She has to sit down on a crate. She holds it in both hands, all the way home, like a bird.`,{if:!f($,'tn-lost'),set:'le-tea',like:['cass',1]}],
     seed:['Sister Solveig. There are twelve of them. And there are pips.',`solveig: Well now. Who wants to pull a face?
     Fourteen slices. You can nearly see through them. There's a silence, and then there's a noise like a very small riot.
     solveig: And we'll have those pips back, please. *All* of them. Nils. Open.`,{set:'le-seed',like:['juno',1]}],
     cass:['"Cass. Have you ever had one?"',`cass: Me? No, sir. I've read about them.
     He eats it like an apple. All of it. His whole face goes in.
     cass: That's… Is it *supposed* to be like that?
     He has some more.`,{if:crew($,'cass'),set:'le-cass',like:['cass',2]}],
     leave:['Put it back. Balance it.',`It stays, just about.`]})}}]);
// ---------- the bear ----------
T.side('bear','The Bear',['tn-houses'],[
 {f:'be-1',at:['skerry',4,14,'Nils, with a very big net'],who:[['nils',5,14,-1.5]],text:'Nils says that there\'s a bear on the Mile. It\'s white, it\'s as big as a house, and it hums.'.replace(/'/g,'’'),run:async $=>{await tell($,`nils: There's a bear.
   cass: There aren't any bears, Nils.
   nils: There's *one*. It's out on the Mile. It's white, and it's as big as a house, and it hums. I'm going to catch it. It'd do for *everybody*.
   He's got the net on backward. He's got a jam sandwich, for the bear. There isn't any jam in it. There isn't very much sandwich.`);await choose($,'He\'s nine, and he\'s worked it out: how many people, and how much bear.',{help:['"You\'ll want somebody to hold the other end of that."',`nils: You can hold the *sandwich*.`],tell:['"I\'ll go and look. You guard the town."',`nils: Is that a real job?
     cass: It's the *main* one.
     He turns his net round, and stands up straight. He's still there when you get back.`,{like:['cass',1],set:'be-guard'}]})}},
 {f:'be-2',wait:'tn-kettle',at:['mile',21,13,'Something white, humming'],text:$=>f($,'be-kind')?'The bear was a survey crawler with a rug on it. Somebody had been keeping it warm. It gives rides on Sundays.':'The bear was a survey crawler with a rug on it. It had been guarding a box of seed potatoes for forty years.',run:async $=>{await tell($,`It *is* white. It *is* as big as a house. It gets up.
   It's got a rug on. It's a proper one, about forty rugs sewn together, and there are ears. Underneath it, something goes *mmmmmmm*.
   bear: HALT. SURVEY. PLEASE. KEEP. OFF.
   tomas: It's a crawler. It's a survey crawler, it must be a hundred. Somebody's *dressed* it.`);
   const a=await choose($,'It\'s standing in front of a box. It\'s been standing there long enough for its feet to freeze in.',{sand:['Hold out the sandwich.',`The light on the front goes from red to orange. A very thin arm comes out from under the rug. It takes the sandwich. It turns it over.
     bear: SAMPLE. ACCEPTED. NO. JAM.
     It folds itself up, a leg at a time, with a noise like a lot of umbrellas. It puts its chin down on the ice.`,{set:'be-kind',like:['cass',1]}],
     codes:['Give it the old survey sign-off.','',{skill:'systems',dc:20,win:`bear: SHIFT. OVER?
      You tell it that the shift's over.
      bear: OH. GOOD.
      It sits down so suddenly that the ice cracks.`,lose:`bear: THAT. IS. LAST CENTURY'S. SIGN. OFF.`,won:'be-kind'}],
     fight:['Get round it, and get the box.','']});
   if(!f($,'be-kind'))await battle($,[['walker',22,12,'The Bear'],['drone',18,15,'Survey Drone 1'],['drone',25,10,'Survey Drone 2'],['stalker',24,15,'Ice Corer']],{scale:.62},`It's put you outside its circle. It's drawn a line in the snow with one foot, and you're on the other side of it. It's given you your hat back.`);
   await tell($,`There's a label on the box. "SEED POTATOES. DO NOT EAT. (THIS MEANS YOU, OLAF.)"
    ledger: They have been frozen for forty-one years. About a third of them are only asleep.`);$.set('tn-potatoes');$.loot('polecoat')}},
 {f:'be-3',at:['skerry',4,14,'Nils, on guard'],who:[['nils',5,14,-1.5]],text:'Nils didn\'t catch a bear. He\'s got forty-one rows of potatoes instead, and he\'s counting them.'.replace(/'/g,'’'),run:async $=>{await tell($,`nils: Did you get it?
   You tell him that it isn't that sort of bear. You give him the box.
   nils: They're *stones*.
   juno: You put one in the ground, and you get ten.
   He thinks about it. You can see the whole sum go across his face, all six hundred and eleven of it.
   nils: How long does it take?
   juno: That's the bit that nobody likes.`);$.pay(60)}}]);
// ---------- eleven hooks ----------
T.side('hooks','Eleven Hooks',['tn-houses','cass-in'],[
 {f:'hk-1',at:['post',2,4,'Eleven hooks, with names over them'],text:'Eleven people left Post Eleven. Cass has kept their hooks. He\'d like to know that they\'re all right, and he\'d never ask.'.replace(/'/g,'’'),run:async $=>{await tell($,`LUND. FINCH. OKORO. BRISK. DAHL, twice. PEARSON. TOKAREV. WU. SMALL. ANKER.
   They've been dusted.
   cass: I know where Lotte is. I don't like to ask about the rest of them, sir. In case they think that I'm *counting*.
   ledger: I am always counting. People get used to it. May I help?`)}},
 {f:'hk-2',goal:'Find what happened to three of them.',text:'You\'ve found three of the eleven. One\'s a wreck, one\'s a grave, and one\'s been sending him his oil.'.replace(/'/g,'’'),parts:[
  {f:'hk-a',at:['strand',26,14,'A hull, with PEARSON on the mailbox'],run:async $=>tell($,`There's a man asleep in there with his boots on. There are a lot of bottles. They've all been washed.
    There's a patrol jacket on the back of the door. It's been brushed.
    You leave a biscuit on the step. When you look back, there's a hand coming out for it.`)},
  {f:'hk-b',at:['farlight',5,5,'A cairn, facing the sea'],run:async $=>tell($,`TOKAREV. SHE WENT BACK FOR THE DOG.
    There's a collar hung on it. It's got a tag that says SERGEANT.
    cass: She sent me a card. At midwinter. It said, "See you in the spring, if they let you out." I thought that she'd just been *busy*.`)},
  {f:'hk-c',at:['kettle',21,12,'A drum of lamp oil, addressed to Post Eleven'],run:async $=>tell($,`There's one every month. He's always thought that they came from Supply. There's a docket. "To the lad upstairs. Keep it lit. We can see it from the yard. L."
    cass: That's Sergeant Lund's writing.
    cass: That's… She *left*. She was the first one who left.`)}]},
 {f:'hk-3',at:['kettle',17,11,'A woman, filling a drum'],who:[['lund2',18,11,-1.2]],text:'Sergeant Lund left first because she knew that if she stayed, she\'d have to order him to go. She\'s sent the oil every month. She\'d like her hook back.'.replace(/'/g,'’'),run:async $=>{await tell($,`She's fifty, and square, and she's got soot up to the elbows. She sees the uniform before she sees who's in it, and she *stands up*.
   lund2: Patrolman. You've got flour on your ear.
   cass: Yes, Sergeant.
   lund2: I went because I'd have had to order you down. And you'd have come. And it'd have gone out. I thought, if I'm not there, then he can't be told.
   lund2: It was a rotten thing to do. I've looked up at that light every single night, and I've thought, "Good lad." And I've thought, "You *cow*."`);
   await choose($,'Cass hasn\'t said anything. He\'s looking at the drum. There are twenty-four empty ones behind it.',{hook:['"He\'s kept your hook, Sergeant."',`lund2: He never has.
     cass: I dust it on Sundays.
     She turns round, and she does something to a valve that doesn't need doing to it.
     lund2: What time d'you want me?`,{set:'hk-back',like:['cass',2]}],
     cass:['Say nothing. It\'s his.',`cass: The left-hand clamp's gone, Sergeant. I wrote to you about it. I didn't know where to send it.
     lund2: I've got one here. I've had it since the spring. I didn't know how to…
     She holds it out. It's wrapped in a tea towel.`,{set:'hk-back',like:['cass',3]}]});$.find()}}]);
// ---------- batch forty ----------
T.side('batch2','Number Twenty-Two',['tn-strand'],[
 {f:'ba-1',at:['mile',6,6,'Bare footprints, in the snow'],wait:'tn-kettle',text:'Somebody\'s walking about on Tern with no shoes on.'.replace(/'/g,'’'),run:async $=>{await tell($,`They're bare feet. They go off across the ice in a straight line, quite slowly, as if somebody were out for a stroll. It's thirty below.
   neve: …
   She's taken her glove off. She's put her hand in one. It's the same size as hers.
   neve: There were forty of us. They made us so that we'd not feel the cold. I've never… I always thought that I'd got a *condition*.`)}},
 {f:'ba-2',at:['mile',5,14,'A man, sitting on the ice in his shirt'],who:[['sten',4,14,-1]],text:$=>f($,'ba-neve')?'Sten is Number Twenty-Two. Neve’s Number Forty. They sat on the ice in their shirts, and compared ears.':'Sten is Number Twenty-Two, of forty. He’s a postman. He says that it’s a very good job for it.',run:async $=>{await tell($,`He's about thirty. He's got red hair, and a mailbag, and he's eating snow with a spoon.
   sten: Sorry. Don't mind me. I know what it looks like. I run a bit *hot*.
   He stops. He's looking at Neve. She's got the same freckles.`);
   if(crew($,'neve')){await tell($,`neve: Behind the right ear.
     sten: …Twenty-two. You?
     neve: Forty.
     sten: The *last* one? We thought… They told us that there'd only been thirty-nine.
     sten: Did you… Did yours ever come *back*? I used to think, if I was very good…
     neve: No. Mine was a ferry pilot. She found me in a cargo lock. She gave me two names.
     sten: I got a postman. He gave me a *round*.`);$.set('ba-neve');$.like('neve',3)}else await tell($,`sten: Have you got a… No. It doesn't matter. You just reminded me of somebody who's not with you.
     He gives you a letter for Post Eleven. It's from his mum.`);
   await tell($,`sten: Folk think that it's sad. It's not. I've got nine hundred square miles, and I can do them in my socks. There's a woman out at the eastern hulls who cries when she sees me. I bring her *seeds*.`);$.pay(70)}}]);
// ---------- the band ----------
T.side('band2','The Slow One',['co-done'],[
 {f:'bd-1',at:['thing',4,7,'A bandstand, with a gap in it'],who:[['gudrun',5,8,-1.5],['birk',5,6,-1.5]],text:'The Skerry Band has got a drum, a squeezebox and half a tuba. It hasn\'t got a clarinet.'.replace(/'/g,'’'),run:async $=>{await tell($,`birk: We've got a drum, and we've got a squeezebox, and we've got half of a tuba. The other half's a stove.
   gudrun: We used to have a clarinet. Tor. He was *terrible*. It isn't the same without him.
   Cass is looking at the ceiling.
   cass: I don't play in front of people.
   gudrun: No, love. Neither did he.`)}},
 {f:'bd-2',at:['post',4,3,'A clarinet, and some music'],text:'It\'s Dele\'s music. It\'s the slow one, from the concert that he didn\'t get to give.'.replace(/'/g,'’'),run:async $=>{await tell($,`It's written out by hand. There are fingerings on it, in pencil, and there's a note at the top. "C. This is the easy part. You CAN do it. D."
   cass: He sent it the week before. He was going to do the violin, and I was going to do that. Over the *radio*. He'd got it all worked out. He'd got to allow for the delay.
   cass: I've played it every Thursday. I've never got to the end. I don't like to.`);
   await choose($,'He\'s holding it by the edges.',{end:['"How does it end?"',`cass: I don't know, sir. That's what I'm telling you.`,{like:['cass',1]}],easy:['"He says that it\'s the easy part."',`cass: He always says that. *Said*.
     He sits down. "It isn't," he says. "It's got a *sharp*."`,{like:['cass',1]}]})}},
 {f:'bd-3',at:['thing',10,3,'The Skerry Band, plus one'],who:[['cass',10,2,0],['gudrun',12,2,0],['birk',8,2,0],['una',9,8,3]],text:'Cass played the slow one, all the way to the end. There\'s a sharp in it. He got it.'.replace(/'/g,'’'),run:async $=>{await tell($,`It's a full house. Everyone's brought a chair.
   It isn't good. There's no use pretending that it is. The drum's late, and the half of a tuba is only half. And there's a clarinet, going along over the top of it, very carefully, like somebody crossing a river on stones.
   And there's a gap. It's written in. It's where the violin goes. He doesn't play over it. He just waits, with his eyes shut, counting, for sixteen bars.`);
   await tell($,crew($,'neve')?`Neve's at the back, by the door. She's counting too. You can see her lips. She's not counting bars.`:'',`And then he comes in again. And there's a sharp. He *gets* it.
   He gets to the end. He opens his eyes, as though he hadn't expected to find anyone there.
   una: Well, I thought that was *awful*. Do it again.`);$.like('cass',3);$.perk('rests')}}]);
// ---------- bonds ----------
T.side('papers','Nine Drawers',['tn-strand','tn-dive'],[
 {f:'pa-1',at:['strand',27,10,'A man in a good coat, crying'],who:[['bond',27,9,.4]],text:'There\'s a bond clerk on the Strand with nine drawers of other people\'s debts, and no way home.'.replace(/'/g,'’'),run:async $=>{await tell($,`He's sitting on a filing cabinet. It's on a sledge.
   bond: They've left me behind. They said that I was slowing them down. It's the *drawers*.
   bond: There's four hundred and six households in here. I've got to serve them all by Friday, or it goes on mine. I've got one of my own. It's for a piano.`);
   await choose($,'There\'s a stove going, thirty feet away, in a barrel.',{burn:['Look at the drawers. Look at the barrel.',`He looks at them as well. He looks for quite a long time.
     bond: They'd say that I'd *lost* them.
     You say that it's very windy.
     bond: It is, isn't it? It's *shocking*.`,{set:'pa-burn',like:['juno',2]}],
     cake:['"Come and have some supper."',`bond: I can't. I've got a paper on the *table*.
     But he comes. It's Ragna. She gives him the good plate. She knows just who he is.
     ragna: He's got nobody to do his buttons up. Look at him.`,{set:'pa-cake',like:['cass',1]}]})}},
 {f:'pa-2',if:$=>f($,'pa-burn')||f($,'pa-cake'),at:['strand',21,15,'A barrel, burning nicely'],who:[['bond',20,15,1.4],['ragna',22,15,-1.4]],text:'Four hundred and six debts went up in a barrel, and the bond clerk plays the piano at the Keel on Saturdays. He hasn\'t paid for it either.'.replace(/'/g,'’'),run:async $=>{await tell($,`There's a queue. It's very orderly. Everybody's brought something to toast.
   bond: Sorley, H. One stove. One boat. One… I don't know what this is. It just says "hope".
   ragna: That's my *middle name*, you daft lad. Put it in.
   juno: Can I do one?
   She does one. She watches it all the way up. It's a good while before she says anything.
   juno: Eleven thousand, I started with. I was a *baby*.`);$.like('juno',2);$.stand('dray',-1);$.pay(90)}}]);
// ---------- names ----------
T.side('seven','Seven Places Laid',['tn-hulk'],[
 {f:'se7-1',at:['hulk',22,11,'Seven tags, on seven hooks'],text:'The seven who brought the grain ought to be somewhere that somebody can visit.',run:async $=>{await tell($,`AMARI, J. BOYLE. CHEN, L. CHEN, R. FOX. IDRISSI. VANE, T.
   cass: Vane. That's… Sir, there's a Commander Vane on *Constancy*. He's on all of the lists.
   caldis: One does so hope that it's a common name.`)}},
 {f:'se7-2',wait:'tn-relief',at:['relief',20,4,'Commander Vane\'s desk'],who:[['vane',19,4,1.5]],text:'Theodora Vane was the commander\'s daughter. He\'d been told that it was a training accident.'.replace(/'/g,'’'),run:async $=>{await tell($,`You put it on the desk. He looks at it for some time without touching it.
   vane: They told me that it was a training accident. I had a very nice letter.
   vane: She was twenty-six. She rang me up. She said, "Dad, I'm going to do something *good*, and you're not to be cross."`);
   await choose($,'He\'s still got his gloves on. He\'s forgotten to take them off.',{place:['"They\'d sat down to eat together. They\'d laid a place for whoever came."',`He nods. He goes on nodding.
     vane: That's her. She'd have insisted. She'd have made the *cards*.`,{like:['cass',1]}],
     who:['"You ought to know who did it."',`You tell him. All of it: the charges, and the gunship that wasn't.
     He's quiet. "And how old's this Ilse?" he says. "Ah. And she counts them, does she? Well. That's two of us, then."`,{if:any($,'ilse-true','ilse-turned'),set:'se7-ilse'}]});
   await tell($,`vane: I came here to take these people's *air*.`)}},
 {f:'se7-3',wait:'tn-relief',at:['farlight',4,6,'Seven stones'],who:[['solveig',4,5,2],['vane',3,7,.4],['una',6,5,-1.4],['eskil',7,6,-1.4]],text:'Seven stones, at Farewell Light, facing the way they were going. There\'s an eighth, with nothing on it. It\'s for sitting on.'.replace(/'/g,'’'),run:async $=>{await tell($,`It's a small crowd. Then you turn round, and it isn't. It's everybody.
   solveig: Lord, they came a long way with their arms full, and nobody opened the door. You'll have opened it by now. We're sorry that we weren't in.
   Nobody speaks. There's the wind, and there's the big light going round.
   una: I read her name off the bow. I'd like to read the rest of them now. If that's allowed.
   vane: I'd like that.
   He gives her his arm. It's slippery.`);$.like('cass',2);$.stand('protectorate',1)}}]);
// ---------- the goat ----------
T.side('goat','Not the Goat',['tn-meet1'],[
 {f:'go-1',at:['skerry',28,14,'A goat, on a roof'],who:[],text:'There\'s a goat on the roof of the Store. It belongs to everyone, which is to say that nobody will admit to it.'.replace(/'/g,'’'),run:async $=>{await tell($,`goat: Meh.
   cass: That's him, sir. That's *the* goat. He bites.
   caldis: We've a look of one another. About the eyes.
   He's eating a hat. There's a note round his neck. "PLEASE DO NOT DISCUSS." And there's another one, under it. "HE IS THE ONLY ONE WE'VE GOT. SOMEBODY WILL SAY IT IN THE END. DON'T LET IT BE ME."`)}},
 {f:'go-2',at:['skerry',4,11,'Four people, not discussing the goat'],who:[['ragna',5,11,-1.2],['magnus',3,11,1.2],['eskil',5,12,-1],['gudrun',3,10,1]],text:$=>f($,'go-milk')?'The goat is a nanny goat. Nobody had liked to look. There’s been milk at Solveig’s every morning since.':'The goat’s been sworn in as a patrolman. Under Protectorate law, you can’t eat a colleague.',run:async $=>{await tell($,`ragna: I'm not saying anything.
   magnus: Nobody's saying anything.
   gudrun: It'd do two hundred bowls. I'm only saying what I'm not saying.
   eskil: He came on the first ship. Well. His *gran* did.`);
   await choose($,'The goat\'s come down to listen. It\'s got a button in its mouth. It\'s one of yours.',{look:['Have a proper look at the goat.','',{skill:'medicine',dc:18,win:`You have a proper look. You stand up again.
      "When did anybody last *milk* him?" you say.
      There's a long, long silence.
      eskil: …We did think that he was a bit *moody*.`,lose:`He bites you. It's a very thorough bite.`,won:'go-milk'}],
     cass:['"Patrolman. Is there a vacancy at Post Eleven?"',`cass: There's eleven, sir!
      He finds the form. The goat eats the first copy, and he takes that as a signature.`,{if:crew($,'cass'),like:['cass',2]}],
     name:['"What\'s he called?"',`It's a dreadful thing to have asked. They look at one another.
      ragna: …Gerald.
      And that's that. You can't, once it's got a name.`]});$.pay(50)}}]);
// ---------- the green lamp ----------
T.side('green','The Green Lamp',['tn-rask'],[
 {f:'gr-1',at:['skerry',28,3,'A hull with nobody\'s lamp in it'],who:[['hanne',29,3,-1.2]],text:'Hanne Rask hasn\'t lit her lamp since her son left. She says that she\'s run out of oil.'.replace(/'/g,'’'),run:async $=>{await tell($,`She's very small. She's got Aksel's eyes, and she's sweeping the snow off a step that hasn't got any on it.
   hanne: You'll be the ones who've been up to the quarry. Is he eating?
   You say that he's eating.
   hanne: I know what he did. They came round, one at a time, to not tell me.
   hanne: I'd light it. I've run out of *oil*.
   There's a full can beside the door.`)}},
 {f:'gr-2',at:['redoubt',14,13,'A green lampshade, in a sewing box'],text:$=>f($,'gr-ask')?'You asked Aksel Rask what he was hungry for. It took him most of the afternoon.':'You took Hanne her green lampshade. She put it in the window, and she didn’t light it, and she didn’t put it away.',run:async $=>{await tell($,`It's under the pincushion. He'd taken it with him. He's wrapped it in three jumpers. There's a bit of paper pinned to it, with a child's writing. "MUM'S. DO NOT BREAK. A."`);
   if(!f($,'rask-gone')){await choose($,f($,'rask-home')?'He\'s at the sink, at home, with his sleeves up. He\'s got to do all of them. There are three hundred.':'He\'s in the cell at Post Eleven. It smells of thyme.',{ask:['"What are you hungry for, Aksel?"',`He laughs. And then he doesn't.
     rask: I wanted them to *ask* me. I'd have come home in a minute. I stood up there for three winters, with the light on, waiting for one of them to say that they needed me.
     rask: And I knew that they wouldn't. I *knew* it. I'd got one in my own window.`,{set:'gr-ask',like:['neve',1]}],give:['Give it to him, and go.',`He holds it up to the light. There's a crack in it, and it's been mended, badly, by somebody who was about six.`]})}
   $.like('cass',1)}},
 {f:'gr-3',at:['skerry',28,3,'Hanne Rask'],who:[['hanne',29,3,-1.2]],text:$=>f($,'gr-ask')?'The green lamp’s out. It’s the first time that Hanne’s ever asked anybody for anything. She asked for her son.':'There’s a green lampshade in Hanne Rask’s window.',run:async $=>{await tell($,f($,'gr-ask')?`You tell her what he said. She goes on sweeping for a bit.
   hanne: Three winters. He was waiting for me, and I was waiting for him. We're a very *polite* family.
   She lights it. It's green, all over the snow. She looks at it. And then she licks her finger, and puts it out again.
   hanne: There. Now go and tell him that his mother *needs* something.`:`hanne: Oh, you've brought it back.
   She doesn't say what. She puts it in the window, and turns it round, so that the crack's at the back.`);$.pay(60)}}]);
// ---------- the regatta ----------
Object.assign(COURSES,{
 bay:{name:'Round the Hulls',ice:true,text:'Seven hundred meters of old ice, between ships that never left.',length:700,seed:17,bend:.7,width:10,every:20,pace:.96,stake:20,purse:80},
 teeth:{name:'The Teeth',ice:true,text:'The wind comes round the point, and changes its mind.',length:860,seed:41,bend:1,width:8.4,every:15,pace:.975,stake:60,purse:200},
 whole:{name:'The Whole White Mile',ice:true,text:'There and not back. The ice sings all the way down.',length:1050,seed:73,bend:.8,width:9,every:13,pace:1.015,stake:120,purse:420}});
T.thing('mile','sails',6,9,$=>$.S.race?.won?.whole?'The ice yachts':'Four ice yachts, with patched sails','tn-mile',yachts);
T.titles.sails='The Breakup Cup';
import {EXTRA} from './guide.js';EXTRA.sails=$=>['mile','sails'];
async function yachts($){const R=$.S.race||={best:{},won:{}};
  if(!f($,'sa-met')){$.set('sa-met');await tell($,`They're made out of bits of ship. They've got a runner on each side, and one at the back, and a sail that used to be somebody's curtains.
    pip: You know what this is? It's a kite that you sit on.
    pip: We race them at Breakup. That's when the ice goes. We haven't raced for two years. Nobody's felt that they could spare the *porridge*. Go on. Steer with your feet, and lean into the wind, and if you hear a crack, then go *faster*.`);$.quest('sails',T.titles.sails,'There’s a race on Tern, when the ice breaks up. Pipaluk, Sten and Bertha the snowplow are all in it. There are three courses.')}
  const pick=['bay','teeth','whole'],nx=pick.find(k=>!R.won[k]),o={};for(const k of pick){const C=COURSES[k];if(k==='teeth'&&!R.won.bay||k==='whole'&&!R.won.teeth)continue;o[k]=[`${C.name}. ${C.stake} marks to enter, ${C.purse} to win.`,'',{if:($.S.money||0)>=C.stake}]}o.no=['Not today.',''];
  const a=await choose($,nx?'The sails are slapping. Everything on the ice wants to be going somewhere.':'You\'ve won them all. Pipaluk would like another go at you.',o);if(a.id==='no')return;const C=COURSES[a.id];$.pay(-C.stake);
  const r=$.ui.race?await $.ui.race(a.id):autoRace(a.id,Math.floor($.r()*1e6),1.2);const best=R.best[a.id];if(r.time&&(!best||r.time<best))R.best[a.id]=r.time;
  if(r.place===1){const first=!R.won[a.id];R.won[a.id]=1;$.pay(C.purse);await tell($,first?{bay:`pip: You've done that before.
     You tell her that you haven't.
     pip: Then don't tell anybody. They'll put you in the *choir*.`,teeth:`sten: That was my best sail! It was my *mum's*!
     He's laughing so much that he's had to sit down in the snow. It hisses.`,whole:`You go through the flags so fast that you take one with you. Somewhere behind you, there's a long, low, musical groan, and a crack runs down the whole of the White Mile, like a pencil line.
     "THE COUNCIL," says Bertha, coming in third, "IS *VERY* PROUD."
     una: That's Breakup! That's *Breakup*! Everybody off the ice!`}[a.id]:`pip: Again? You're showing *off*.`);if(a.id==='whole'&&first){$.quest('sails',T.titles.sails,'You won the Breakup Cup. It’s a saucepan. There are ninety-one names on it, and now there’s yours.',true);$.like('cass',1);$.loot('surveyor')}}
  else await tell($,$.next('sal',[`pip: You came in. Well, you *came*.`,`sten: It's the leaning. You're leaning like somebody who's *worried*.`]))}
