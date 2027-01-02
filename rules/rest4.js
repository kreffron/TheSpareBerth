// Brendan’s Rest on the side: a rope, a joke, a pair of wings, and several people who are much better than they let on.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {B} from './rest.js';
import {battle} from './tern2.js';
import {METHODS,autoRing} from './bells.js';
import {EXTRA} from './guide.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
B.cast({osei2:['Mrs. Osei','osei2'],pyrrhus:['A man in bed twenty-two','osric'],wreck:['A wrecker','raider-f'],greta:['Greta Vesey, who steers the Sandpiper','sefa'],kit7:['A novice','novice'],crab:['The crab',null],lena:['Lena Tovar’s letter',null],arch:['A visiting inspector','inspector']});
// ---------- the ropes ----------
B.thing('door','tower',18,3,$=>f($,'be-won')?'The ringing chamber':'Eight ropes, with woolly stripes','br-full',ringers);
B.titles.ring='Up to the Back, and Home Again';EXTRA.ring=()=>['door','tower'];
async function ringers($){const R=$.S.bells||={best:{}};if(!f($,'ri-met')){$.set('ri-met');await tell($,`kit7: Are you here to ring? Oh, please say you're here to ring. We've got eight ropes, and there's me, and there's Colm, and there's a man who's only here for the warm.
   kit7: It's easy! It's only counting. You wait, and you wait, and then it's you. And then it isn't.
   kit7: I've been doing it for a year. I've only been up to the ceiling twice.`);$.quest('ring',B.titles.ring,'There are eight ropes in the tower, and not enough hands. There are three things to learn: Plain Hunt, Kestrel Bob, and Two Ropes.')}
  const pick=['hunt','bob','two'],o={};for(const k of pick){if(k==='bob'&&!R.best.hunt||k==='two'&&!R.best.bob)continue;o[k]=[`${METHODS[k].name}. ${METHODS[k].text}`,'']}o.no=['Listen for a bit.',`You sit on the bench. After a while, you couldn't say how long you've been there.`];
  const a=await choose($,'The ropes are moving a little, by themselves.',o);if(a.id==='no')return;const r=$.ui.bells?await $.ui.bells(a.id):autoRing(a.id,()=>$.r(),.3);if(!r)return;const first=r.good&&!R.best[a.id];if(r.good)R.best[a.id]=Math.max(R.best[a.id]||0,r.share);
  if(first){if(METHODS[a.id].pay)$.pay(METHODS[a.id].pay,1);await tell($,{hunt:`kit7: You did it! You went all the way to the back!
     `,bob:`colm: Now. *That's* ringing. My father'd have cried. He cried at everything, mind you.
     Your hands hurt. You'd like to do it again.`,two:`Afterward, there's a hum in the wood.
     ita: Who was on three and six?
     ita: That was Malachy's pair. I didn't think to hear those two talking to one another again.`}[a.id]);if(a.id==='two'){$.set('be-won');$.like('moru',2);$.perk('sp');$.quest('ring',B.titles.ring,'You’ve rung Malachy’s pair. They’ve carved your name on the beam. It’s spelled wrong. It’s an honor: they spell everybody’s wrong.',true)}}
  else await tell($,r.good?`kit7: Again! That was lovely! Again!`:$.next('rib',[`kit7: That's twice as high as I went!`,`colm: You were thinking about it. You've to think about your dinner.`]))}
// ---------- the joke ----------
B.side('joke','The One About the Priest',['mo-bells'],[
 {f:'jo-1',at:['stones',10,4,'A stone that says ADA'],who:[['osei2',11,5,-1]],text:'Ada was ninety-four, and she died laughing. She never got to the end of the joke. Somebody must know it.',run:async $=>{await tell($,`"ADA MALLORY. STOP ME IF YOU'VE HEARD IT."
   osei2: I was in the next bed. It was about a priest, and he goes into a… No. No, it's gone. I was laughing at her.
   osei2: She'd told it to somebody before me. She told it to everyone. We none of us got the end.`)}},
 {f:'jo-2',goal:'Ask about. A priest, and he goes into a something.',need:3,text:'You\'ve got a priest, a bicycle, a goose, and a long pause. You haven\'t got the end.',parts:[
  {f:'jo-a',at:['wards',6,3,'A man who had the bed opposite'],run:async $=>tell($,`"A priest goes into a pub," he says. "And there's a goose."
    "That's as far as I ever got," he says.`)},
  {f:'jo-b',at:['refectory',16,4,'A nun, who shouldn\'t have been listening'],run:async $=>tell($,`"The goose has got a bicycle," she says.`)},
  {f:'jo-c',at:['cells',16,7,'Somebody on a silent retreat'],run:async $=>tell($,`He's not spoken for six weeks. You can see him struggling with it.
    There's a priest. There's a goose. There's something long, and then he opens his arms, as wide as they'll go, and he waits.
    He waits for a full minute. Then he puts his hood up, and walks into the sea.`)},
  {f:'jo-d',at:['stair',18,4,'A family who\'ve only just got here'],run:async $=>tell($,`"Oh! Granny used to tell that," says the smallest. "The one with the goose. He says, 'Father, is that your bicycle?'"
    "And then what?"`)}]},
 {f:'jo-3',at:['stones',10,4,'Ada'],text:'Nobody knows the end. That\'s the end. Ada had been getting people to talk to one another for fourteen years.',run:async $=>{await tell($,`There's never been one. She'd made it up, and she'd gone round, bed to bed, for fourteen years…
   osei2: Oh, you clever old thing.`,`moru: She is never telling me. I am sitting with her for seven nights, and I am asking her, every night. And she is winking.
   She's laughing so hard that a wren falls off the wall.`);$.set('jo-knows');$.like('moru',3);$.pay(60)}}]);
// ---------- bed nineteen ----------
B.side('nineteen2','Thirty Trees',['fu-ward','br-tune'],[
 {f:'nn-1',at:['wards',20,8,'A man in bed twenty-two, who asked not to be told'],who:[['pyrrhus',20,7,0]],text:'The man in bed twenty-two was in Brother Fintan\'s tent, on Pell. He\'s known Fintan since the day he got here. He hasn\'t said.',run:async $=>{await tell($,`pyrrhus: Is he looking? No? Good. I've been here for six weeks. I've got a different name on the chart.
   pyrrhus: There were thirty of us in that tent. He says there were thirty dead. It's on his face. He says it when he drops a spoon.
   pyrrhus: There were twenty-nine. I'd gone out as well. I'd gone the other way. I was having a smoke.`);
   await choose($,'He\'s got one lung. He\'s looking at Fintan.',{why:['"Why haven\'t you told him?"',`pyrrhus: And say what? "Cheer up"? He's built his whole life on it.
     pyrrhus: I thought, if you take that out from under him, what does he stand on?`],now:['"You should tell him. Today."',`pyrrhus: I know I should. I've been saying "today" since March.`,{like:['moru',1]}]})}},
 {f:'nn-2',at:['orchard',19,9,'Brother Fintan, in the middle of the maze'],who:[['fintan',18,9,1.4]],text:'Fintan goes and stands in the walled garden when he can\'t breathe. There\'s nobody buried there. He\'s planted thirty trees.',run:async $=>{await tell($,`fintan: There's one each. That's B-Barrow. That's Little Tom. He was six foot four. I come and tell them what's for d-dinner.
   There are thirty, and it's dead. It's been dead since it was planted. He has a cane on it, and a bit of string, and he's been watering it.
   fintan: That one's Osric. It's never t-taken. I don't know what I'm doing wrong.`)}},
 {f:'nn-3',at:['wards',20,8,'Two men, and a bed between them'],who:[['pyrrhus',20,7,0],['fintan',19,7,1.4]],text:$=>f($,'nn-told')?'Osric told him. Fintan sat on the floor for an hour. Then he read the rest of the chart, and he left the tree where it was.':'You told him about the tree. In the morning, bed twenty-two had the right name on the chart. It won\'t need it for long.',run:async $=>{await choose($,'Fintan\'s reading the chart. He\'s got a frown on.',{osric:['"Osric. Tell him about the tree."',`pyrrhus: What tree?
     You tell him what tree.
     Brother Fintan drops the spoon.`,{set:'nn-told',like:['moru',2]}],wait:['Leave them the space.',`You go and look out of the window. It's an interesting window. Behind you, somebody says, "You've got old, Doc."`,{set:'nn-told',like:['moru',3]}]});
   await tell($,`fintan: Twenty-nine.
   He hasn't noticed.
   fintan: I'll have to give them all room. I'd got them too close together.
   pyrrhus: Leave it where it is, lad. I didn't come up the Stair to get better.
   Brother Fintan looks at the chart again. He reads all of it, this time.
   He leaves the tree where it is. He waters it on Thursdays. It's the only one that he does by hand.`);$.find();$.pay(60)}}]);
// ---------- wreckers ----------
B.side('wreck','The Other Light',['br-door','tu-stone'],[
 {f:'wr-1',at:['cells',26,8,'A light, where there oughtn\'t to be one'],who:[['cuddy',23,9,1.2]],text:'Somebody\'s been lighting a second lamp on the headland. Ships steer by it, and they find the rocks.',run:async $=>{await tell($,`cuddy: That's not ours. We don't light that side. That side's all teeth.
   There's a pile of ash, and there's a big lantern. And down below, there's a ship with her back broken.
   cuddy: That's three this month. I'd thought it was only the weather.`)}},
 {f:'wr-n',at:['cells',26,8,'The headland, after dark'],who:[['cuddy',23,9,1.2]],text:$=>f($,'wr-lost')?'The false light was lit again, and the Sandpiper steered by it. Eight people got ashore. Jon Vesey, who did the cooking, didn\'t.':f($,'wr-safe')?'The false light was lit again, and the Sandpiper steered by it. You turned her away with a yard to spare.':'The false light was lit again, and the Sandpiper steered by it. You put it out. She struck, but slowly, and all nine of them got ashore. Everything she was bringing went down.',run:async $=>{await tell($,`You wait up for them, in a hole in the wall, with a blanket. Nobody comes past you. But at two in the morning the big lantern's burning, and you never saw who lit it.
   cuddy: There's somebody out there.
   Two lamps, a green one and a white one. They're coming straight in.
   cuddy: That's the *Sandpiper*. That's the supply boat. There's nine aboard her. She thinks that we're the harbor.
   ${crew($,'moru')?'moru: How long is it?':'How long, you ask him.'}
   cuddy: Till the teeth? About four minutes.`);
   const a=await choose($,'The lantern\'s as tall as you are. She\'s steering for the middle of it.',{out:['Put it out.',`It's very dark, and for a moment nothing happens.
     Then somebody shouts, a long way down. Both of her lamps swing round together. She's trying to stop.
     She strikes, but she strikes with her side.`,{set:'wr-side'}],
     run:['Pick it up, and run for the harbor side with it.','',{skill:'athletics',dc:16,win:`It weighs as much as a man. You run along the top of the cliff with it in your arms, and down there the green lamp comes round after you.
     She goes by the last rock with about a yard to spare. Somebody on deck puts up a hand. They think you're being friendly.`,lose:`You get about halfway. Then your foot goes into a hole, and you're lying on your face, and the lantern's gone over the edge.
     She follows it in.`,won:'wr-safe'}],
     sig:['Put your coat over it. Off, on, off. "Stand away."','',{skill:'piloting',dc:16,win:`Off. On. Off. You do it again. Your sleeve's on fire.
     The white lamp stops. It goes up and down twice. That's "understood."
     It takes her a long time to turn round. You go on signaling until she's well out, and then you put your sleeve out.`,lose:`Off. On. Off.
     It's an old signal. Either they don't know it, or they can't make it out. The lamps don't stop.
     The noise comes up the cliff a second after she hits.`,won:'wr-safe'}]});
   if(f($,'wr-safe'))return void await tell($,`cuddy: That's Vesey's boat. He does the cooking. She steers.
   He's sat down on the grass. He's got hold of a handful of it.
   cuddy: That'd have been nine.`);
   if(f($,'wr-side'))await tell($,crew($,'moru')?`Moru's already going down the path. She walks into the sea with the rope round her, and she goes on walking until it's up to her chin, and then she stands there.
   moru: I am too heavy to float. It is very useful.
   They come in along the rope, one at a time. She puts a hand on each head as it goes past. There are nine, and she doesn't let go of the rope until there are.
   The hold was full of filters, for the wards. By the morning there's nothing left of it but the lids.`:`Colm's boats are out before you're down the path. There are seven people in the water, and there are nine on the sand.
   The hold was full of filters, for the wards. By the morning there's nothing left of it but the lids.`);
   else{$.set('wr-lost');await tell($,crew($,'moru')?`Moru's already going down the path. She walks into the sea with the rope round her, and she goes on walking until it's up to her chin, and then she stands there.
   They come in along the rope, one at a time.
   moru: That is eight.
   She stands there until it gets light. Nobody can get her to come out.
   moru: He is called Jon. She is telling me. He is doing the cooking. I am calling him, and he is not answering.`:`Colm's boats are out before you're down the path. By four, there are eight people on the sand.
   greta: Jon. Where's Jon? He was behind me.
   They look until it gets light. Colm finds him. He did the cooking.`)}}},
 {f:'wr-2',at:['causeway',31,3,'A shed full of other people\'s luggage'],wait:'br-under',text:'They were wreckers. They\'d been taking luggage from people on their way to a hospital. Half of them had been patients.',run:async $=>{await tell($,`There are suitcases, stacked up to the roof. They've been opened. Somebody's sorted out the toys, and put them on a shelf.
   wreck: That's far enough. We don't hurt anyone. We pull them out. We always pull them out.
   juno?: You put them in.
   wreck: There's fourteen of us. They'd have us, up there. They'd feed us. And they'd look at us, all kind…`,f($,'wr-lost')&&`"There was a man on that boat," you say.
   wreck: We went in after. We looked. We always look.
   There's a trunk by the door, and it's still wet. VESEY, it says, on the lid.`);
   await battle($,[['enforcer',29,5,'Wrecker Chief'],['raider',25,4,'Wrecker 1'],['raider',33,7,'Wrecker 2'],['burner',30,8,'Wrecker Lampman'],['spotter',22,3,'Wrecker Lookout'],['trooper',27,8,'Wrecker 3']],{scale:.95,goal:{type:"leader",text:"Put the chief down, and the rest will look after themselves."}},`You're on the sand, with your boots off, and somebody's going through your pockets, and apologizing.`);$.pay(120)}},
 {f:'wr-3',at:['refectory',22,8,'Fourteen people, not sitting down'],who:[['wreck',21,7,.4],['oonagh',23,7,-.6],['greta',18,8,1.2,'refectory',$=>f($,'wr-lost')]],text:$=>f($,'wr-named')?'The wreckers said Jon Vesey\'s name to his sister. They\'re staying. So is she, for now. They wash up at the same sink.':f($,'wr-court')?'The wreckers will answer for Jon Vesey. Ledger\'s got it written down, with the name of the one who lit the lamp.':f($,'wr-job')?'Colm\'s got fourteen new hands on the boats. They know where all of the rocks are.':'They sat down, in the end. Sister Oonagh didn\'t look at them kindly at all. It seemed to help.',run:async $=>{await tell($,`oonagh: Well? It's going cold.
   wreck: We robbed them. That's Mrs. Osei's bag. I've got her slippers on.
   oonagh: Are you hungry?
   Nobody says anything.`,f($,'wr-lost')&&`There's a woman at the end of the table, in somebody else's jersey. She's been there for two days. She hasn't eaten anything, either.
   greta: Is that them?
   oonagh: That's them, my love.
   greta: My brother did the cooking.`);await choose($,f($,'wr-lost')?'Fourteen people are looking at the floor. She\'s looking at each of them.':'She\'s got the oar in her hand.',{name:f($,'wr-lost')&&['"His name was Jon Vesey. Say it to her."',`They say it. It isn't together. There's one at the back who can't, and has to do it last, on his own.
     Greta Vesey pushes the bread down the table. It goes a long way. For some time, nobody takes any.`,{set:'wr-named',lean:'h1',like:['moru',3]}],court:f($,'wr-lost')&&['"They\'ll answer for it, in front of somebody. All fourteen."',`wreck: I lit it. The others only carried. Would you put that down?
     greta: Put down that he said so.
     Ledger puts it down. He rules a line under it.`,{set:'wr-court',lean:'s1',like:['ledger',2]}],job:['"Who knows that coast better than you do?"',`wreck: Nobody.
     wreck: …Oh.
     colm: I could do with a hand. I could do with fourteen. That one with the seaweed on it, I'm hitting that since I was a lad.`,{set:'wr-job',like:['moru',2]}],wash:['"There are fourteen hundred bowls. There\'s the sink."',`wreck: Yes. That's fair.
     They nearly run.`,{like:['juno',1]}]});}}]);
// ---------- the bird man of bed four ----------

// ---------- library fine ----------
B.side('book2','Ninety-One Years Overdue',['br-mother'],[
 {f:'bk-1',at:['library',4,4,'A novice, with a long list'],who:[['kit7',3,5,1.2]],text:'There\'s a book missing from the Scriptorium. It was borrowed ninety-one years ago. The fine\'s got large.',run:async $=>{await tell($,`kit7: It's *The Care of Bees in Low Gravity*. Volume two. We've got one, and we've got three. It's been driving me mad.
   kit7: It went out to a "B. Cuthbert, novice". That's ninety-one years ago. He'd have been nine.
   ledger: The fine is now four hundred and eleven thousand marks. May I say that I think that it has been very well kept?`)}},
 {f:'bk-2',at:['cells',8,5,'A cell with a lot of books in it'],who:[['cuddy',9,4,-1]],text:'Brother Cuddy\'s got it. He\'s been trying to give it back since he was nine.',run:async $=>{await tell($,`cuddy: Oh.
   He's a hundred years old, and he's gone white.
   cuddy: I dropped it in the honey. I was only little. I thought they'd send me away. So I thought, I'll just learn it. Then it won't matter. I'll learn all of it, and I'll do it so well that nobody'll ever need to look it up.
   It's stuck shut. It smells wonderful.`);await choose($,'There are nine hives in that orchard. There are four thousand trees on the island. There isn\'t anything else in the Hyades like it.',{pay:['"I think you\'ve paid it."',`He sits down on the bed. He opens and shuts his mouth.
     cuddy: Have I? D'you think? I never knew when to stop.`,{like:['moru',2]}],back:['"Come and tell her. I\'ll come with you."',`cuddy: Will you hold the book?
     You hold the book. He holds your sleeve, all the way down the hill.`,{set:'bk-went',like:['cass',2]}]})}},
 {f:'bk-3',at:['library',4,4,'The returns desk'],who:[['kit7',3,5,1.2],['cuddy',5,5,-1.4]],text:'Volume two\'s back on the shelf. It won\'t open. He\'s dictating it. He\'s got as far as the end of chapter one.',run:async $=>{await tell($,`kit7: But this is sticky.
   cuddy: "Chapter one. A bee doesn't know she's in low gravity. Don't tell her."
   He has his eyes shut. He knows every word of it.
   cuddy: "Chapter two."
   He opens his eyes.
   cuddy: It was there this morning. It's a hundred and one years, you see. Some of it's got out.
   The novice writes down chapter one again, underneath, in case.
   ledger: I have looked into the fine. It appears that there was a clerical error. The decimal point has got honey on it.`);$.like('ledger',2);$.perk('kits')}}]);
// ---------- Anselm's holiday ----------
B.side('hol','Brother Anselm\'s Day Off',['fu-kitchen'],[
 {f:'an-1',at:['refectory',5,6,'Sister Oonagh, with a plan'],who:[['oonagh',6,5,-.6],['holiday',2,5,1]],text:'Brother Anselm\'s been on his holidays for six days, and he hasn\'t had one yet. Sister Oonagh wants him off the premises.',run:async $=>{await tell($,`oonagh: He'll have to go. He has the cat washed.
   oonagh: He'll listen to you, you being a layman. Will you take him out, and sit him down in front of something that has no temperature? The one afternoon!
   holiday: I am hearing you. I am not tired! I am only leaning.`)}},
 {f:'an-2',at:['stair',15,15,'A jetty, two rods and a sandwich'],who:[['holiday',14,15,1.4]],text:'Brother Anselm sat still for thirty-five minutes. Then a bell went. It is the record.',run:async $=>{await tell($,`He looks at the water.
   holiday: That man, he has no hat.
   you: You have to stop.
   holiday: Yes. Yes. I stop.
   holiday: Is it… When you are not doing it. How do you know you are good?`);
   await choose($,'He\'s smiling. He\'s always smiling. It\'s just that his hands are holding on to each other.',{fish:['"You\'re not being good. You\'re being fishing."',`holiday: Ah.
     holiday: Ah. But that is terrible. That is wonderful.
     Something in his spine goes off, with a crack.`,{like:['moru',1]}],who:['"Who told you that you had to be?"',`He thinks about it for a long time.
     holiday: Nobody. I looked round, one day, and everyone was so sad, and I was so big. I thought, well, it must be for something.
     holiday: He does not mind, I think. If I fish. He was fond of fishermen.`,{like:['caldis',1]}],nothing:['Say nothing. Pass him the sandwich.',`He eats it. After a while, he starts to hum. After a while, he stops.
     He doesn't wipe it off. It goes into his beard.`,{like:['moru',2]}]});
   await tell($,`You get one bite, and it's a boot, and he knows exactly whose.
   Then a bell goes, up at the top. It's only the one for soup.
   He's on the Stair before his float's settled. He has taken the boot with him.
   Sister Oonagh says that it was thirty-five minutes, and that it is the record.`);$.pay(40);$.perk('rests')}}]);
// ---------- names in the wind ----------
B.side('bellsq','Two Hundred and Eleven',['mo-shut','br-under'],[
 {f:'th-1',at:['stones',21,9,'A stone with no name on it'],text:'There are thirty-four stones at Brendan\'s Rest without a name. Moru\'s sat with all of them. She\'d like to know what to call them.',run:async $=>{await tell($,`moru: This one is saying, "Tell Danny." He is not telling me who is Danny. This one is only singing. I am sewing them on, and I am saying, "You are here." But I am not knowing who I am saying it to.
   There are thirty-four of them. Somebody's put flowers on every one.
   neve: I know some people. I know where people go, when they don't want to be found. I've got lists.`)}},
 {f:'th-2',goal:'Three of the thirty-four, to start with.',text:'Danny Marsh, and Oluwaseun, and a woman who sang. They\'ve got their names back. There are thirty-one to go, and Neve\'s sent out the lists.',parts:[
  {f:'th-a',at:['wards',29,3,'A trunk of things that nobody collected'],run:async $=>tell($,`There's a watch in there. "TO DAD. FROM DANNY FENN, AGED 8." Somebody's been winding it.
    It takes Ledger about a minute. He's a plumber, on Halfway, with a boy of his own who's called after his grandad.`)},
  {f:'th-b',at:['library',20,11,'A book of everyone who ever came up the Stair'],run:async $=>tell($,`But they write down what people say. There's an entry, thirty years back. "Man, about 50. Asked if we were from the Company. We said no. Said that in that case his name was Oluwaseun, and could he have an egg."
    juno: Oluwaseun Bright. He's on the wall. He's on the wall, in Shaft Two. They put up a lamp for him.`)},
  {f:'th-c',at:['plague',10,3,'An old woman, humming'],if:'br-cause',run:async $=>tell($,`It's a lullaby. It has a funny little jump in it. You've heard it before: it's the one that Moru hums, when she's sewing number eighty-one.
    you: Where did you learn that?
    "That's my sister's," she says. "She made it up. She went off to look for work, the year of the… Why? Have you heard it?"`)},
  {f:'th-d',at:['door',7,12,'Somebody singing, at the wash trough'],if:'!br-cause',run:async $=>tell($,`It's a lullaby. It has a funny little jump in it. It's the one that Moru hums, when she's sewing number eighty-one.
    You ask where he got it. "My aunt," he says. "She went away. She'd a lovely voice. She never wrote."`)}]},
 {f:'th-3',at:['stones',20,8,'Thirty-four stones, and a chisel'],who:[['colm',21,8,-1.2]],text:'You cut the names. You\'re not very good at it. Moru says they don\'t mind.',run:async $=>{await tell($,`It's a good deal harder than you'd have thought. You get the N the wrong way round.
   moru: DAИNY. It is handsome. It is looking behind him.
   She goes along the row. She touches each of the bells, on her coat, and then she touches the stone.
   moru: Hello, Oluwaseun. Your egg is coming.`);$.like('moru',4);$.like('neve',2);$.like('juno',1)}}]);
// ---------- the inspector ----------

// ---------- the other ship ----------
B.side('sit','We\'ll Go and Sit Down',['br-under','wi-amity'],[
 {f:'si-1',at:['undercroft',21,3,'A hatch that\'s been welded'],text:'The *Amity* was towed in after the first ship. She\'s down there. Nobody\'s been aboard for two hundred years.',run:async $=>{await tell($,`It's behind the reactor. It's been welded from the outside, carefully, by somebody who was crying: you can see where the line wobbles.
   moru!: She is in there. I am bringing her home, and I am putting her where it is warm. I am not going in. I have been meaning to.
   ros: Could I?
   moru: Yes. I would like to hold the light.`);await tell($,`It's like getting into a wardrobe. There are nineteen seats, in rows, and there's dust on all of them.
   And something wakes up. It's a very little machine, and it's got a duster. It's been keeping them tidy, for two hundred years. It's called its friends.`);await battle($,[['drone',19,7,'Steward 1'],['drone',14,3,'Steward 2'],['stalker',17,2,'Bell Hop'],['walker',22,7,'The Old Purser'],['mender',13,6,'First-Aid Box']],{scale:.7},`You've been strapped in. There's a blanket on your knees, and somebody's left you a mint.`)}},
 {f:'si-2',at:['undercroft',20,3,'Nineteen seats'],who:[['ros',19,4,1]],text:'They\'d sat down in rows. They\'d put the children in the middle. Rosalind Tovar read the rest of the log, out loud, to all of them.',run:async $=>{await tell($,`amity: This is Lena Tovar. I've turned the pump off, so that it'll be quiet. They've asked for a story. I'm doing the one about the whale.
   amity: There's a girl on the other side of the glass. I hope somebody's being kind to her. I'd like her to know it was a good whale.
   Moru's holding the lamp. She has her other hand over her mouth.
   ros: "And he opened his mouth, and it was as big as a door. And he said, 'Come in. There's plenty of room.'"`);await choose($,'Nobody moves for a while.',{sit:['Sit down, in one of the seats. Listen to the rest.',`It takes about ten minutes. It has a happy end.`,{like:['moru',3]}],open:['Cut the weld off. All of it.',`Juno does it. It takes her an hour. There's air going through there, by the end. It smells of apples.`,{like:['juno',2]}]});$.like('moru',1);$.pay(60)}}]);
