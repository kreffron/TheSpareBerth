// Tern on the side: a regatta, a lighthouse that isn’t speaking to itself, a goat, a bear, and one lemon.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {T} from './tern.js';
import {battle} from './tern2.js';
import {COURSES,autoRace} from './race.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
T.cast({donal:['Donal, on the left','donal'],fitz:['Fitz, on the right','fitz'],sten:['Sten, with no shoes on','sten'],pack1:['An ice hunter, asleep','icehunter'],pack2:['Another ice hunter','icehunter'],pack3:['A smaller ice hunter','icehunter'],goat:['The goat',null],bear:['The bear',null],hanne:['Hanne Rask','hanne'],lund2:['Sergeant Lund','lund2'],tor:['Tor’s knitting',null],bond:['A bond clerk, on his own','bond']});
// ---------- the light ----------
T.side('light','The Left Half and the Right Half','tn-meet1',[
 {f:'li-1',at:['farlight',7,7,'A lighthouse keeper, facing left'],who:[['donal',6,8,-1.2],['fitz',21,8,1.2]],text:'Donal and Fitz have kept Farewell Light for thirty years. They haven\'t spoken for nine of them. Donal would like you to tell Fitz that he\'s a stubborn old goat.'.replace(/'/g,'’'),run:async $=>{await tell($,`There's a line painted down the middle of the lighthouse. It goes across the yard, and over the wood pile, and up the door.
   donal: Mind the line. You're on the right side of it. That's to say, the left. *His* is the wrong side.
   donal: We don't speak. It's nothing personal. It's nine years in March.
   donal: You're going round there, are you? Tell him he's a stubborn old goat. And tell him his chimney wants doing.`)}},
 {f:'li-2',at:['farlight',19,10,'A lighthouse keeper, facing right'],who:[['fitz',18,10,1.2],['donal',6,8,-1.2]],text:'Fitz says that Donal knows perfectly well what he did. It was bishop to queen four.',run:async $=>{await tell($,`fitz: Did he? Did he say old?
   He looks delighted. Then he remembers.
   fitz: Tell him he knows perfectly well what he did. It was bishop to queen four, and he took his hand off it. He took his hand off. And then he put it back on.
   fitz: Is he still coughing?`);
   await choose($,'There\'s a chessboard on the windowsill. It\'s exactly on the line. There\'s nine years of dust on it, except for one square.',{cough:['"He\'s coughing. He says that your chimney wants doing."',`fitz: He's one to talk.
     He goes in, and you can hear him moving things about. He comes out with a jar. "That's not for him," he says. "That's just a jar that I've got too much of."`,{set:'li-jar'}],
     move:['Look at the board. Who\'s winning?','',{skill:'lore',dc:19,win:`It's a draw. It's been a draw for nine years. If anybody'd made one more move, they'd have both seen it.`,lose:`It's chess. There's a horse.`,won:'li-draw'}]})}},
 {f:'li-3',at:['farlight',12,5,'The lamp\'s gone out'],who:[['fitz',13,5,-1.5],['donal',11,5,1.5]],text:$=>f($,'li-same')?'The light went out, and there was a boat. They mended it between them. They were back on their own sides by the morning, and somebody had repainted the line.':'The light went out, and there was a boat. They had to talk, to mend it. Neither of them has stopped since.',run:async $=>{await tell($,`It's just gone, all at once. And out past the point there's a little yellow light, going up and down, and it's coming in much too fast.
   donal: That's the *Marie*. That's Lotte's uncle. She'll be on the Teeth in ten minutes.
   fitz: It's the lens. It's the left half. It's always the left half!
   They've both said it to you.`);
  const a=await choose($,'It takes two people to turn the lens. There\'s a handle on the left, and there\'s a handle on the right.',{both:['Stand on the line. "Say it to him."',`He shuts the drawer with his knee. It's quite a small noise.
     donal: …On three?
     fitz: You always go on two.
     donal: I go on two because you're slow!
     And it's turning.`,{set:'li-talk'}],
    draw:['"It was a draw."',`fitz: It never was.
     donal: Let me see that.
     They look for six seconds, which is a long time, with a boat.
     donal: Well, I'll be blowed. Get your end, you old fool!
     fitz: *You* get *your* end!`,{if:f($,'li-draw'),set:'li-talk'}],
    self:['Take the left handle yourself.',`Donal stands there with his hands held out in front of him.
     donal: I'd have done it. I was going to do it.
     fitz: He was, you know.`]});
  if(a.id==='draw')await tell($,`Somebody on the deck takes off a hat.
   donal: You've got thin.
   fitz: You've got deaf.`);
  else{$.set('li-same');await tell($,`Somebody on the deck takes off a hat. The two of them stand there, out of breath, on the same side of the line.
   fitz: You took your hand off it.
   donal: I never did.
   fitz: Bishop to queen four. You took your hand off it, and you put it back on. I was *there*.
   donal: Get out of my half.
   In the morning somebody's repainted the line. It's in two colors now, and they don't quite meet in the middle.`)}$.pay(80);$.like('cass',1)}}]);
T.talk('farlight','donal',11,5,.6,'Donal','li-3',chat('tdon',`donal: He moved his rook. In nine years, that's the best he could come up with.`,`donal: We've painted over the line. You can still see it. We've agreed that you can't.`)).talk('farlight','fitz',13,5,-.6,'Fitz','li-3',chat('tfit',`fitz: Did you know he sings? He's been doing it the whole time. I thought it was the wind.`));
// ---------- the lemon ----------

// ---------- the bear ----------
T.side('bear','The Bear',['tn-houses'],[
 {f:'be-1',at:['skerry',4,14,'Nils, with a big net'],who:[['nils',5,14,-1.5]],text:'Nils says there\'s a bear on the Mile. It\'s white, it\'s as big as a house, and it hums.'.replace(/'/g,'’'),run:async $=>{await tell($,`nils: There's a bear.
   cass?: There aren't any bears, Nils.
   nils: There's one. It's out on the Mile. It's white, and it's as big as a house, and it hums. I'm going to catch it. It'd do for everybody.
   He has the net on backward. He's got a jam sandwich, for the bear. There isn't any jam in it. There isn't very much sandwich.`);await choose($,'He\'s nine, and he\'s worked it out: how many people, and how much bear.',{help:['"You\'ll want somebody to hold the other end of that."',`nils: You can hold the sandwich.`],tell:['"I\'ll go and look. You guard the town."',`nils: Is that a real job?
     cass: It's the main one.
     He turns his net round, and stands up straight. He's still there when you get back.`,{like:['cass',1],set:'be-guard'}]})}},
 {f:'be-2',wait:'tn-kettle',at:['mile',21,13,'Something white, humming'],text:$=>f($,'be-kind')?'The bear was a survey crawler with a rug on it. Somebody had been keeping it warm. It gives rides on Sundays.':'The bear was a survey crawler with a rug on it. It had been guarding a box of seed potatoes for forty years.',run:async $=>{await tell($,`It *is* white. It *is* as big as a house. It gets up.
   It has a rug on. It's a proper one, about twenty rugs sewn together, and there are ears. Underneath it, something goes *mmmmmmm*.
   bear: HALT. SURVEY. PLEASE. KEEP. OFF.
   tomas: It's a crawler. It's a survey crawler, it must be a hundred. Somebody's dressed it.`);
   const a=await choose($,'It\'s standing in front of a box. It\'s been standing there long enough for its feet to freeze in.',{sand:['Hold out the sandwich.',`A thin arm comes out from under the rug. It takes the sandwich. It turns it over.
     bear: SAMPLE. ACCEPTED. NO. JAM.
     It folds itself up, a leg at a time.`,{set:'be-kind',like:['cass',1]}],
     codes:['Give it the old survey sign-off.','',{skill:'systems',dc:20,win:`bear: SHIFT. OVER?
      you: The shift's over.
      bear: OH. GOOD.`,lose:`bear: THAT. IS. LAST CENTURY'S. SIGN. OFF.`,won:'be-kind'}],
     fight:['Get round it, and get the box.','']});
   if(!f($,'be-kind'))await battle($,[['walker',22,12,'The Bear'],['drone',18,15,'Survey Drone 1'],['drone',25,10,'Survey Drone 2'],['stalker',24,15,'Ice Corer']],{scale:.62,way:{q:"It’s stood up. It’s a survey machine, and it’s wearing most of a bear.",text:"Lie down. Bears like it when you lie down.",skill:"survival",dc:17,win:"It sniffs you, with something that isn't a nose. It sits down next to you. It seems to have been wanting the company.",lose:"This one's read a different book."}},`It's drawn a line in the snow with one foot, and you're on the other side of it. It's given you your hat back.`);
   await tell($,`"SEED POTATOES. 2806."
    ledger: They have been frozen for forty-one years. About a third of them are only asleep.`);$.set('tn-potatoes');$.loot('polecoat')}},
 {f:'be-3',at:['skerry',4,14,'Nils, on guard'],who:[['nils',5,14,-1.5]],text:'Nils didn\'t catch a bear. He\'s got forty-one rows of potatoes instead, and he\'s counting them.'.replace(/'/g,'’'),run:async $=>{await tell($,`nils: Did you get it?
   You give him the box.
   nils: They're stones.
   juno: You put one in the ground, and you get ten.
   You can see the whole sum go across his face, all six hundred and eleven of it.
   nils: How long does it take?`);$.pay(60)}}]);
// ---------- eleven hooks ----------
T.side('hooks','Eleven Hooks',['tn-houses','cass-in'],[
 {f:'hk-1',at:['post',2,4,'Eleven hooks, with names over them'],text:'Eleven people left Post Eleven. Cass has kept their hooks. He\'d like to know they\'re all right, and he\'d never ask.'.replace(/'/g,'’'),run:async $=>{await tell($,`LUND. FINCH. OCHOA. BRISK. DAHL, twice. PEARSON. TOKAREV. WU. SMALL. ANKER.
   cass!: I know where Lotte is. I don't like to ask about the rest of them, sir. In case they think I'm counting.
   ledger!: I am always counting. People get used to it. May I help?`)}},
 {f:'hk-2',goal:'Find what happened to three of them.',text:'You\'ve found three of the eleven. One\'s a wreck, one\'s a grave, and one\'s been sending him his oil.'.replace(/'/g,'’'),parts:[
  {f:'hk-a',at:['strand',26,14,'A hull, with PEARSON on the mailbox'],run:async $=>tell($,`There's a man asleep in there with his boots on. They've all been washed.
    The patrol jacket on the back of the door's been brushed.
    You leave a biscuit on the step. When you look back, there's a hand coming out for it.`)},
  {f:'hk-b',at:['farlight',5,5,'A cairn, facing the sea'],run:async $=>tell($,`TOKAREV. SHE WENT BACK FOR THE DOG.
    cass: She sent me a card. At midwinter. It said, "See you in the spring, if they let you out." I thought she'd just been busy.`)},
  {f:'hk-c',at:['kettle',21,12,'A drum of lamp oil, addressed to Post Eleven'],run:async $=>tell($,`There's one every month. "To the lad upstairs. Keep it lit. We can see it from the yard. L."
    cass: That's Sergeant Lund's writing.
    cass: She *left*. She was the first one who left.`)}]},
 {f:'hk-3',at:['kettle',17,11,'A woman, filling a drum'],who:[['lund2',18,11,-1.2]],text:$=>f($,'hk-down')?'Sergeant Lund ordered Cass down from Post Eleven. You told him that she was right. He went back up by dark. There hasn’t been a drum of oil since.':'Sergeant Lund ordered Cass down from Post Eleven. He said that he couldn’t. There hasn’t been a drum of oil since.',run:async $=>{await tell($,`She's fifty, and square, and she's got soot up to the elbows. She sees the uniform before she sees who's in it, and she doesn't stand up.
   lund2: Patrolman. You've got flour on your ear.
   cass!: Yes, Sergeant.
   lund2: I went because I'd have had to order you down, and I hadn't the heart. I've sent the oil since, because I hadn't the heart for that, either.
   lund2: Well, I've found it. There's nothing up there to watch, lad. There never was. Put it out, and come down. That's an order.
   cass!: I can't, Sergeant.
   lund2: Then I'm done filling drums.`);
  await choose($,'Cass has his cap in both hands. There are twenty-four empty drums behind her, and a full one that she\'s just put the lid on.',{stay:['"He isn\'t coming down."',`lund2: No. I didn't think that he would. I'd have been the same, at his age. That's how I know that it's wrong.
     She rolls the full drum back into the shed, and she shuts the door on it.
     cass!: Thank you, sir.
     He doesn't sound as though he means it.`,{set:'hk-stay',like:['cass',2]}],
    down:['"She\'s right, Cass."',`cass!: Sir.
     He looks at you the way that he looked at the board, the first day, when it all lit up.
     He's back up the ladder by dark. You can see the lamp from the yard. It's turned down as low as it'll go.`,{set:['hk-stay','hk-down'],lean:'h1',like:['cass',-3]}]});$.find()}}]);
// ---------- batch forty ----------
T.side('batch2','Number Twenty-Two',['tn-strand'],[
 {f:'ba-1',at:['mile',6,6,'Bare footprints, in the snow'],wait:'tn-kettle',text:'Somebody\'s walking about on Tern with no shoes on.'.replace(/'/g,'’'),run:async $=>{await tell($,`They're bare feet. They go off across the ice in a straight line, quite slowly.
   neve: …
   She's put her hand in one. It's the same size as hers.
   neve: There were forty of us. They made us so that we'd not feel the cold. I always thought I'd got a condition.`)}},
 {f:'ba-2',at:['mile',5,14,'A man, sitting on the ice in his shirt'],who:[['sten',4,14,-1],['pack1',3,12,.6],['pack2',5,12,2.2],['pack3',7,13,-2.4]],text:$=>f($,'ba-neve')?'Sten is Number Twenty-Two. Neve’s Number Forty. They sat on the ice in their shirts, and compared ears.':'Sten is Number Twenty-Two, of forty. He’s a postman. He says it’s a good job for it.',run:async $=>{await tell($,`A man of about thirty, with red hair, and a mailbag, is eating snow with a spoon. On both sides of him there's a drift, about as long as a boat. The drifts are breathing.
   sten: Sorry. Don't mind me. I know what it looks like. I run a bit hot.
   sten: That's what I tell people. It's the other way about, really. They hunt by the heat, these lads, and I don't give any off. They think I'm a rock. It's quite restful.
   Three long white heads have come up off the ice. They aren't looking at Sten.`);
   const with_=crew($,'neve'),a=await choose($,'You can see your own breath. So can they.',{neve:with_&&['Look at Neve.',`neve: …Yeah. All right.
      She walks out in between them, with her hands in her pockets. Not one of them turns its head. She sits down against the biggest. After a bit she moves its paw, because it's on her foot.
      Everybody else goes backward, very slowly, for about a hundred yards.
      Sten's stopped, with the spoon halfway.
      sten: They didn't look at you.`,{set:'ba-sat',like:['neve',4]}],
     gloves:['Take off your gloves, still warm, and throw them a long way.','',{skill:'survival',dc:20,win:`They go up like two birds. All three heads go round after them, and then all three of the rest go after the heads. You hear them arguing about it for some time.
      sten: That's good, that is. I'll remember that. I'll tell the woman at the hulls.`,lose:`They land about ten feet away. It was a good idea. You can't feel your fingers, and now there are three of them on their feet.`,won:'ba-gloves'}],
     back:['"Nobody run."',`Somebody's boot slips. It's a small sound, and it goes a long way.`]});
   if(!f($,'ba-sat')&&!f($,'ba-gloves')){await battle($,[['stalker',9,12,'Ice Hunter 1','icehunter'],['stalker',4,10,'Ice Hunter 2','icehunter'],['stalker',9,17,'Ice Hunter 3','icehunter']],{scale:.95},`You wake up in a snowdrift, with a mailbag on top of you. It's the only thing on the Mile that's the same temperature as he is.
     sten: They'd have come back for you. I told them you were a parcel.`);$.set('ba-shot');await tell($,`It's gone very quiet. Sten puts the spoon away.
     sten: No, I know. It was you or them. I'd known that one since she'd fit in the bag.`)}
   if(with_&&!f($,'ba-sat'))await tell($,`He stops, because he's looking at Neve. She has the same freckles.`);
   if(with_){await tell($,`neve!: Behind the right ear.
     sten: …Twenty-two. You?
     neve: Forty.
     sten: The last one? They told us there'd only been thirty-nine.
     sten: Did yours ever come back? I used to think, if I was very good…
     neve: No. Mine was a ferry pilot. She found me in a cargo lock. She gave me two names.
     sten: I got a postman. He gave me a round.`);$.set('ba-neve');$.like('neve',3)}else await tell($,`sten: No. It doesn't matter. You just reminded me of somebody who's not with you.`);
   await tell($,`sten: Folk think it's sad. It's not. I've nine hundred square miles, and I can do them in my socks. There's a woman out at the eastern hulls who cries when she sees me. I bring her seeds.`);$.pay(70)}}]);
// ---------- the band ----------
T.side('band2','The Slow One',['co-done'],[
 {f:'bd-1',at:['thing',4,7,'A bandstand, with a gap in it'],who:[['gudrun',5,8,-1.5],['birk',5,6,-1.5]],text:'The Skerry Band has got a drum, a squeezebox and half a tuba. It hasn\'t got a clarinet.'.replace(/'/g,'’'),run:async $=>{await tell($,`birk: We've a drum, and a squeezebox, and half of a tuba. The other half's a stove.
   gudrun: We used to have a clarinet. Tor. He was terrible. It isn't the same without him.
   cass!: I don't play in front of people.
   gudrun: No, love. Neither did he.`)}},
 {f:'bd-2',at:['post',4,3,'A clarinet, and some music'],text:'It\'s Dele\'s music. It\'s the slow one, from the concert that he didn\'t get to give.'.replace(/'/g,'’'),run:async $=>{await tell($,`It's written out by hand. "C. This is the easy part. You CAN do it. D."
   cass: He sent it the week before. He was going to do the violin, and I was going to do that. Over the radio. He'd got it all worked out. He'd got to allow for the delay.
   cass: I've played it every Thursday. I've never got to the end. I don't like to.`);
   await choose($,'He\'s holding it by the edges.',{end:['"How does it end?"',`cass: I don't know, sir. That's what I'm telling you.`,{like:['cass',1]}],easy:['"He says it\'s the easy part."',`cass: He always says that. Said.
     "It isn't," he says. "It's got a sharp."`,{like:['cass',1]}]})}},
 {f:'bd-3',at:['thing',10,3,'The Skerry Band, plus one'],who:[['cass',10,2,0],['gudrun',12,2,0],['birk',8,2,0],['una',9,8,3]],text:'Cass played the slow one, all the way to the end. There\'s a sharp in it. He got it.'.replace(/'/g,'’'),run:async $=>{await tell($,`It's a full house. Everyone's brought a chair.
   It isn't good. The drum's late, and the half of a tuba is only half. And there's a clarinet, going along over the top of it, carefully.
   And there's a gap. He doesn't play over it. He just waits, with his eyes shut, counting, for sixteen bars.`);
   await tell($,crew($,'neve')?`Neve's at the back, by the door. She's counting too. She's not counting bars.`:'',`Then he comes in again. There's a sharp. He gets it.
   He opens his eyes. He hadn't expected to find anybody.`);$.like('cass',3);$.perk('rests')}}]);
// ---------- bonds ----------
T.side('papers','Nine Drawers',['tn-strand','tn-dive'],[
 {f:'pa-1',at:['strand',27,10,'A man in a good coat, crying'],who:[['bond',27,9,.4]],text:'There\'s a bond clerk on the Strand with nine drawers of other people\'s debts, and no way home.'.replace(/'/g,'’'),run:async $=>{await tell($,`bond: They've left me behind. They said I was slowing them down. It's the drawers.
   bond: There's three hundred and eighteen households in here. I've got to serve them all by Friday, or it goes on mine. I've got one of my own. It's for a piano.`);
   await choose($,'There\'s a stove going, thirty feet away, in a barrel.',{burn:['Look at the drawers. Look at the barrel.',`He looks for quite a long time.
     bond: They'd say I'd lost them.
     bond: It is, isn't it? It's shocking.`,{set:'pa-burn',like:['juno',2]}],
     name:['"Who left you behind? I want his name."','',{skill:'intimidation',dc:16,win:`He gives you the name. He gives you the rank, and the cabin number, and what he has on his toast.
     bond: You won't *do* anything to him?
     you: I'm going to write him a letter.
     He thinks about that. Then he picks up the first drawer, and looks at the barrel, and looks at you. You nod.`,lose:`bond: Please don't shout. I've had such a day.
     Ragna's heard you. She comes across, with a spoon, and stands in between.`,won:'pa-burn',lost:'pa-cake'}],
     cake:['"Come and have some supper."',`bond: I can't. I've got a paper on the table.
     But he comes. It's Ragna who gives him the good plate. She knows just who he is.
     ragna: He's nobody to do his buttons up. Look at him.`,{set:'pa-cake',like:['cass',1]}]})}},
 {f:'pa-2',if:$=>f($,'pa-burn')||f($,'pa-cake'),at:['strand',21,15,'A barrel, burning nicely'],who:[['bond',20,15,1.4],['ragna',22,15,-1.4]],text:$=>f($,'pa-burn')?'Three hundred and eighteen debts went up in a barrel. They were copies. Dray sent a new clerk, with ten drawers: the tenth was the bill for writing them all out again.':'The bond clerk had his supper. Then he served all three hundred and eighteen papers, and said that he was sorry at every door. He went home on the Saturday boat.',run:async $=>{if(f($,'pa-burn')){await tell($,`Everybody's brought something to toast.
   bond: Sorley, H. One stove. One boat. I don't know what this one is. It just says "hope".
   ragna: That's my middle name, you daft lad. Put it in.
   juno: Can I do one?
   She watches it all the way up.
   juno: Eleven thousand, I started with. I was a baby.`,`It's two weeks before there's another boat. There's a new clerk on it, in a better coat, with ten drawers.
   He's quite pleasant about it. The ones on the fire were the Strand copies. The office keeps the others.
   The tenth drawer's new. It's four marks a household, for having them all written out again. The old clerk's name is on the first sheet in it.
   juno: Copies. 'Course there were copies. I knew that when I was six.`);$.like('juno',-1);$.stand('dray',-1)}
  else{await tell($,`He has his supper. He has seconds. Ragna does up his top button for him.
   Then he gets up, and he thanks her, and he serves her with hers.
   bond: I'm so sorry. It's got to be by Friday. It's only that it's got to be.
   ragna: I know, love. Mind the step.
   He does all three hundred and eighteen, and he says that he's sorry at every door. By the end, people are opening them before he's knocked, to save him the walk.
   He goes home on the Saturday boat. Nobody waves, and nobody doesn't.`);$.like('cass',1)}$.pay(40)}}]);
// ---------- names ----------
T.side('seven','Seven Places Laid',['tn-hulk'],[
 {f:'se7-1',at:['hulk',22,11,'Seven tags, on seven hooks'],text:'The seven who brought the grain ought to be somewhere that somebody can visit.',run:async $=>{await tell($,`AMARI, J. BOYLE. CHEN, L. CHEN, R. FOX. IDRISSI. VANE, T.
   cass!: Vane. Sir, there's a Commander Vane on *Constancy*. He's on all of the lists.
   caldis: One does so hope that it's a common name.`)}},
 {f:'se7-2',wait:'tn-relief',at:['relief',20,4,'Commander Vane\'s desk'],who:[['vane',19,4,1.5]],text:'Theodora Vane was the commander\'s daughter. He\'d been told that it was a training accident.'.replace(/'/g,'’'),run:async $=>{await tell($,`vane: They told me it was a training accident. I had a nice letter.
   vane: She was twenty-six. She rang me up. She said, "Dad, I'm going to do something good, and you're not to be cross."`);
   await choose($,'He\'s still got his gloves on. He\'s forgotten to take them off.',{place:['"They\'d sat down to eat together. They\'d laid a place for whoever came."',`vane: That's her. She'd have insisted. She'd have made the cards.`,{like:['cass',1]}],
     who:['"You ought to know who did it."',`He's quiet. "And how old's this Ilse?" he says. "Ah. And she counts them, does she? Well. That's two of us, then."`,{if:any($,'ilse-true','ilse-turned'),set:'se7-ilse'}]});
   await tell($,`vane: I came here to take these people's air.`)}},
 {f:'se7-3',wait:'tn-relief',at:['farlight',4,6,'Seven stones'],who:[['solveig',4,5,2],['vane',3,7,.4],['una',6,5,-1.4],['eskil',7,6,-1.4]],text:'Seven stones, at Farewell Light, facing the way they were going. There\'s an eighth, with nothing on it. It\'s for sitting on.'.replace(/'/g,'’'),run:async $=>{await tell($,`It's a small crowd. Then you turn round, and it isn't. It's everybody.
   solveig: Lord, they came a long way with their arms full, and nobody opened the door. You'll have opened it by now. We're sorry we weren't in.
   There's the wind, and there's the big light going round.
   una: I read her name off the bow. I'd like to read the rest of them now. If that's allowed.
   vane: I'd like that.
   It's slippery.`);$.like('cass',2);$.stand('protectorate',1)}}]);
// ---------- the goat ----------

// ---------- the green lamp ----------
T.side('green','The Green Lamp',['tn-rask'],[
 {f:'gr-1',at:['skerry',28,3,'A hull with nobody\'s lamp in it'],who:[['hanne',29,3,-1.2]],text:'Hanne Rask hasn\'t lit her lamp since her son left. She says she\'s run out of oil.'.replace(/'/g,'’'),run:async $=>{await tell($,`A small woman, with Aksel’s eyes, is sweeping the snow off a step that hasn't got any on it.
   hanne: You'll be the ones who've been up to the quarry. Is he eating?
   you: He’s eating.
   hanne: I know what he did. They came round, one at a time, to not tell me.`)}},
 {f:'gr-2',at:['redoubt',14,13,'A green lampshade, in a sewing box'],text:$=>f($,'gr-ask')?'You asked Aksel Rask what he was hungry for. It took him most of the afternoon.':'You took Hanne her green lampshade, and she wouldn’t have it. It’s Aksel’s. It’s gone back to him, with a note about washing it.',run:async $=>{await tell($,`He’d taken the lampshade with him. He’s wrapped it in three jumpers. There's a bit of paper pinned to it, with a child's writing. "MUM'S. DO NOT BREAK. A."`);
   if(!f($,'rask-gone')){await choose($,f($,'rask-home')?'He\'s at the sink, at home, with his sleeves up. He\'s got to do all of them. There are three hundred.':'He\'s in the cell at Post Eleven. It smells of thyme.',{ask:['"What are you hungry for, Aksel?"',`rask: I wanted them to ask me. I'd have come home in a minute. I stood up there for three winters, with the light on, waiting for one of them to say they needed me.
     rask: And I knew they wouldn't. I knew it. I'd one in my own window.`,{set:'gr-ask',like:['neve',1]}],give:['Give it to him, and go.',`There's a crack in it, and it's been mended, badly, by somebody who was about six.`]})}
   $.like('cass',1)}},
 {f:'gr-3',at:['skerry',28,3,'Hanne Rask'],who:[['hanne',29,3,-1.2]],text:$=>f($,'gr-ask')?'The green lamp’s out. It’s the first time Hanne’s ever asked anybody for anything. She asked for her son.':'Hanne Rask wouldn’t have her lampshade back. She’d sooner that he had something of hers.',run:async $=>{await tell($,f($,'gr-ask')?`You tell her what he said. She goes on sweeping for a bit.
   hanne: Three winters. He was waiting for me, and I was waiting for him. We're a polite family.
   She lights it. It's green, all over the snow. And then she licks her finger, and puts it out again.
   hanne: There. Now go and tell him his mother needs something.`:`hanne: No. Oh, no. I can't take that.
   She has her hands behind her back, like a child in a shop.
   hanne: He took it so that he'd have something of mine. If I have it back, then he hasn't. You give it to him. You tell him that it wants washing.`);$.pay(60)}}]);
// ---------- the regatta ----------
Object.assign(COURSES,{
 bay:{name:'Round the Hulls',ice:true,text:'Seven hundred meters of old ice, between ships that never left.',length:700,seed:17,bend:.7,width:10,every:20,pace:.96,stake:20,purse:80},
 teeth:{name:'The Teeth',ice:true,text:'The wind comes round the point, and changes its mind.',length:860,seed:41,bend:1,width:8.4,every:15,pace:.975,stake:60,purse:200},
 whole:{name:'The Whole White Mile',ice:true,text:'There and not back. The ice sings all the way down.',length:1050,seed:73,bend:.8,width:9,every:13,pace:1.015,stake:120,purse:420}});
T.thing('mile','sails',6,9,$=>$.S.race?.won?.whole?'The ice yachts':'Four ice yachts, with patched sails','tn-mile',yachts);
T.titles.sails='The Breakup Cup';
import {EXTRA} from './guide.js';EXTRA.sails=$=>['mile','sails'];
async function yachts($){const R=$.S.race||={best:{},won:{}};
  if(!f($,'sa-met')){$.set('sa-met');await tell($,`They're made out of bits of ship.
    pip: You know what this is? It's a kite that you sit on.
    pip: We race them at Breakup. That's when the ice goes. We haven't raced for two years. Nobody's felt they could spare the porridge. Go on. Steer with your feet, and lean into the wind, and if you hear a crack, then go faster.`);$.quest('sails',T.titles.sails,'There’s a race on Tern, when the ice breaks up. Pipaluk, Sten and Bertha the snowplow are all in it. There are three courses.')}
  const pick=['bay','teeth','whole'],nx=pick.find(k=>!R.won[k]),o={};for(const k of pick){const C=COURSES[k];if(k==='teeth'&&!R.won.bay||k==='whole'&&!R.won.teeth)continue;o[k]=[`${C.name}. ${C.stake} marks to enter, ${C.purse} to win.`,'',{if:($.S.money||0)>=C.stake}]}o.no=['Not today.',''];
  const a=await choose($,nx?'The sails are slapping. Everything on the ice wants to be going somewhere.':'You\'ve won them all. Pipaluk would like another go at you.',o);if(a.id==='no')return;const C=COURSES[a.id];$.pay(-C.stake);
  const r=$.ui.race?await $.ui.race(a.id):autoRace(a.id,Math.floor($.r()*1e6),1.2);const best=R.best[a.id];if(r.time&&(!best||r.time<best))R.best[a.id]=r.time;
  if(r.place===1){const first=!R.won[a.id];R.won[a.id]=1;$.pay(C.purse,1);await tell($,first?{bay:`pip: You've done that before.
     pip: Then don't tell anybody. They'll put you in the choir.`,teeth:`sten: That was my best sail! It was my mum's!`,whole:`You go through the flags so fast that you take one with you. Somewhere behind you, there's a long, low, musical groan, and a crack runs down the whole of the White Mile.
     "THE COUNCIL," says Bertha, coming in third, "IS VERY PROUD."
     una: That's Breakup! That's *Breakup*! Everybody off the ice!`}[a.id]:`pip: Again? You're showing off.`);if(a.id==='whole'&&first){$.quest('sails',T.titles.sails,'You won the Breakup Cup. It’s a saucepan. There are ninety-one names on it, and now there’s yours.',true);$.like('cass',1);$.loot('surveyor')}}
  else await tell($,$.next('sal',[`pip: You came in. Well, you came.`,`sten: It's the leaning. You're leaning like somebody who's worried.`]))}
