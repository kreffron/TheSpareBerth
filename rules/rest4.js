// Brendan’s Rest on the side: a rope, a joke, a pair of wings, and several people who are much better than they let on.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {B} from './rest.js';
import {battle} from './tern2.js';
import {METHODS,autoRing} from './bells.js';
import {EXTRA} from './guide.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
B.cast({osei2:['Mrs. Osei','osei2'],pyrrhus:['A man in bed nineteen','osric'],wreck:['A wrecker','raider-f'],kit7:['A novice','novice'],crab:['The crab',null],lena:['Lena Tovar’s letter',null],arch:['A visiting inspector','inspector']});
// ---------- the ropes ----------
B.thing('door','tower',18,3,$=>f($,'be-won')?'The ringing chamber':'Eight ropes, with woolly stripes','br-full',ringers);
B.titles.ring='Up to the Back, and Home Again';EXTRA.ring=()=>['door','tower'];
async function ringers($){const R=$.S.bells||={best:{}};if(!f($,'ri-met')){$.set('ri-met');await tell($,`kit7: Are you here to *ring*? Oh, please say that you're here to ring. We've got eight ropes, and there's me, and there's Colm, and there's a man who's only here for the warm.
   kit7: It's easy! It's only counting. You wait, and you wait, and then it's *you*. And then it isn't.
   kit7: I've been doing it for a year. I've only been up to the ceiling twice.`);$.quest('ring',B.titles.ring,'There are eight ropes in the tower, and not enough hands. There are three things to learn: Plain Hunt, Kestrel Bob, and Two Ropes.')}
  const pick=['hunt','bob','two'],o={};for(const k of pick){if(k==='bob'&&!R.best.hunt||k==='two'&&!R.best.bob)continue;o[k]=[`${METHODS[k].name}. ${METHODS[k].text}`,'']}o.no=['Listen for a bit.',`You sit on the bench. It goes round and round over your head, like something being woven. After a while, you couldn't say how long you've been there.`];
  const a=await choose($,'The ropes are moving a little, by themselves.',o);if(a.id==='no')return;const r=$.ui.bells?await $.ui.bells(a.id):autoRing(a.id,()=>$.r(),.3);if(!r)return;const first=r.good&&!R.best[a.id];if(r.good)R.best[a.id]=Math.max(R.best[a.id]||0,r.share);
  if(first){if(METHODS[a.id].pay)$.pay(METHODS[a.id].pay);await tell($,{hunt:`kit7: You did it! You went all the way to the *back!*
     colm: And nobody went up to the ceiling.
     He sounds a bit disappointed.`,bob:`colm: Now. *That's* ringing. My father'd have cried. He cried at everything, mind you.
     You find that you're grinning. Your hands hurt. You'd like to do it again.`,two:`There's a silence, afterward. There's a hum in the wood, and it takes a long time to go.
     ita: Who was on three and six?
     She's come all the way down from the Scriptorium. She's still got the bucket.
     ita: That was Malachy's pair. I'd not thought that I'd hear those two talking to each other again.`}[a.id]);if(a.id==='two'){$.set('be-won');$.like('moru',2);$.perk('sp');$.quest('ring',B.titles.ring,'You’ve rung Malachy’s pair. They’ve carved your name on the beam. It’s spelled wrong. It’s an honor: they spell everybody’s wrong.',true)}}
  else await tell($,r.good?`kit7: Again! That was *lovely!* Again!`:$.next('rib',[`You come down again, by and by.
   kit7: That's *twice* as high as I went!`,`colm: You were thinking about it. You've to think about your *dinner*.`]))}
// ---------- the joke ----------
B.side('joke','The One About the Priest',['mo-bells'],[
 {f:'jo-1',at:['stones',10,4,'A stone that says ADA'],who:[['osei2',11,5,-1]],text:'Ada was ninety-four, and she died laughing. She never got to the end of the joke. Somebody must know it.',run:async $=>{await tell($,`"ADA MALLORY. STOP ME IF YOU'VE HEARD IT."
   osei2: I was in the next bed. It was about a priest, and he goes into a… No. No, it's gone. I was laughing at *her*.
   osei2: She'd told it to somebody before me. She told it to everyone. Nobody ever got the end.`)}},
 {f:'jo-2',goal:'Ask about. A priest, and he goes into a something.',need:3,text:'You\'ve got a priest, a bicycle, a goose, and a very long pause. You haven\'t got the end.',parts:[
  {f:'jo-a',at:['wards',6,3,'A man who had the bed opposite'],run:async $=>tell($,`"A priest goes into a pub," he says. "And there's a *goose*."
    He starts to shake. It takes him a while to stop.
    "That's as far as I ever got," he says.`)},
  {f:'jo-b',at:['refectory',14,4,'A nun, who shouldn\'t have been listening'],run:async $=>tell($,`She looks round. She lowers her voice.
    "The goose has got a *bicycle*," she says.
    She goes bright red, and she leaves by the wrong door.`)},
  {f:'jo-c',at:['cells',16,7,'Somebody on a silent retreat'],run:async $=>tell($,`He's not spoken for nine weeks. You ask him. He thinks about it. You can see him struggling.
    He does it with his hands. There's a priest. There's a goose. There's something *very* long, and then he opens his arms, as wide as they'll go, and he waits.
    He waits for a full minute. His shoulders are going up and down. Then he puts his hood up, and walks into the sea.`)},
  {f:'jo-d',at:['stair',18,4,'A family who\'ve only just got here'],run:async $=>tell($,`"Oh! Granny used to tell that," says the smallest. "The one with the *goose*. He says, 'Father, is that your bicycle?'"
    "And then what?"
    "Then she had to go and lie down."`)}]},
 {f:'jo-3',at:['stones',10,4,'Ada'],text:'Nobody knows the end. That\'s the end. Ada had been getting people to talk to one another for eleven years.',run:async $=>{await tell($,`You sit there, on the grass. The bells go, a bit, all round you.
   You've talked to nine people today. You know what bed they're in, and what they're frightened of, and what makes them laugh.
   There isn't one. There's never been one. She'd made it up, and she'd gone round, bed to bed, for *eleven years*…
   osei2: Oh, you clever old *thing*.`,`moru: She is never telling me. I am sitting with her for nine nights, and I am asking her, every night. And she is winking.
   She's laughing so hard that a wren falls off the wall.`);$.set('jo-knows');$.like('moru',3);$.pay(60)}}]);
// ---------- bed nineteen ----------
B.side('nineteen2','Bed Nineteen',['fu-ward','br-tune'],[
 {f:'nn-1',at:['wards',20,8,'A man in bed nineteen, who asked not to be told'],who:[['pyrrhus',20,7,0]],text:'The man in bed nineteen was in Brother Fintan\'s tent, on Pell. He\'s known Fintan since the day that he got here. He hasn\'t said.',run:async $=>{await tell($,`pyrrhus: Is he looking? No? Good. I've been here for six weeks. I've got a different *name* on the chart.
   pyrrhus: There were thirty of us in that tent. He says that there were thirty dead. It's on his face. He says it when he drops a spoon.
   pyrrhus: There were twenty-nine. I'd gone out as well. I'd gone the other way. I was having a *smoke*.`);
   await choose($,'He\'s got one lung. He\'s looking at Fintan, the way that you\'d look at a dog that you\'d once run over.',{why:['"Why haven\'t you told him?"',`pyrrhus: And say what? "Cheer up"? He's built a *hospital* on it.
     pyrrhus: I thought, if you take that out from under him, what does he stand on?`],now:['"You should tell him. Today."',`pyrrhus: I know that I should. I've been saying "today" since March.`,{like:['moru',1]}]})}},
 {f:'nn-2',at:['orchard',19,9,'Brother Fintan, in the middle of the maze'],who:[['fintan',18,9,1.4]],text:'Fintan goes and stands in the walled garden when he can\'t breathe. There\'s nobody buried there. He\'s planted thirty trees.',run:async $=>{await tell($,`fintan: There's one each. That's B-Barrow. That's Little Tom. He was six foot four. I come and tell them what's for d-dinner.
   There are thirty. They're all in leaf, except for one. It's dead. It's been dead since it was planted. He's got a cane on it, and a bit of string, and he's been watering it.
   fintan: That one's Osric. It's never t-taken. I don't know what I'm doing wrong.`)}},
 {f:'nn-3',at:['wards',20,8,'Two men, and a bed between them'],who:[['pyrrhus',20,7,0],['fintan',19,7,1.4]],text:$=>f($,'nn-told')?'Osric told him. Fintan sat on the floor for an hour, and then he went and dug up a tree.':'You told him about the tree. In the morning, bed nineteen had the right name on the chart.',run:async $=>{await choose($,'Fintan\'s reading the chart. He\'s got a frown on, as if there were a word in it that he used to know.',{osric:['"Osric. Tell him about the tree."',`pyrrhus: What tree?
     You tell him what tree.
     He's quiet for a bit. "I never could stand being *watered*," he says, quite loudly.
     Brother Fintan drops the spoon.`,{set:'nn-told',like:['moru',2]}],wait:['Leave them the space.',`You go and look out of the window. It's a very interesting window. Behind you, somebody says, "You've got old, Doc." And there's a noise like somebody who's been holding their breath for nine years.`,{set:'nn-told',like:['moru',3]}]});
   await tell($,`fintan: Twenty-nine.
   He says it straight out. He hasn't noticed.
   fintan: I'll have to give them all *room*. I'd got them too close together.`);$.find();$.pay(60)}}]);
// ---------- wreckers ----------
B.side('wreck','The Other Light',['br-door','tu-stone'],[
 {f:'wr-1',at:['cells',26,8,'A light, where there oughtn\'t to be one'],who:[['cuddy',23,9,1.2]],text:'Somebody\'s been lighting a second lamp on the headland. Ships steer by it, and they find the rocks.',run:async $=>{await tell($,`cuddy: That's not ours. We don't light that side. That side's all *teeth*.
   There's a pile of ash, and there's a very big lantern. And down below, there's a ship with her back broken. She's called the *Happy Return*.
   cuddy: That's three this month. I'd thought that it was only the *weather*.`)}},
 {f:'wr-2',at:['causeway',31,3,'A shed full of other people\'s luggage'],wait:'br-under',text:'They were wreckers. They\'d been taking luggage from people on their way to a hospital. Half of them had been patients.',run:async $=>{await tell($,`There are suitcases, stacked up to the roof. They've been opened. Somebody's sorted out the toys, and put them on a shelf.
   wreck: That's far enough. We don't *hurt* anyone. We pull them out. We always pull them out.
   juno: You put them *in*.
   wreck: There's eleven of us. They'd have us, up there. They'd *feed* us. And they'd look at us, all *kind*…`);
   await battle($,[['enforcer',29,5,'Wrecker Chief'],['raider',25,4,'Wrecker 1'],['raider',33,7,'Wrecker 2'],['burner',30,8,'Wrecker Lampman'],['spotter',22,3,'Wrecker Lookout'],['trooper',27,8,'Wrecker 3']],{scale:.95},`They've pulled you out. They always do. You're on the sand, with your boots off, and somebody's going through your pockets, and apologizing.`);$.pay(120)}},
 {f:'wr-3',at:['refectory',22,8,'Eleven people, not sitting down'],who:[['wreck',21,7,.4],['oonagh',23,7,-.6]],text:$=>f($,'wr-job')?'Colm\'s got eleven new hands on the boats. They know where all of the rocks are.':'They sat down, in the end. Sister Oonagh didn\'t look at them kindly at all. It seemed to help.',run:async $=>{await tell($,`oonagh: Well? It's going cold.
   wreck: We're not… We *robbed* them. That's Mrs. Osei's bag. I've got her *slippers* on.
   oonagh: Are you hungry?
   Nobody says anything.`);await choose($,'She\'s got the oar in her hand.',{job:['"Who knows that coast better than you do?"',`wreck: Nobody.
     wreck: …*Oh*.
     colm: I could use a hand. I could use *eleven*. I've been hitting that one with the seaweed on it since I was a lad.`,{set:'wr-job',like:['moru',2]}],wash:['"There are fourteen hundred bowls. There\'s the sink."',`wreck: That's… Yes. That's *fair*.
     You've never seen eleven people so relieved. They nearly run.`,{like:['juno',1]}]});}}]);
// ---------- the bird man of bed four ----------
B.side('wheels','Mostly a Flare',['br-mother'],[
 {f:'wh-1',at:['stair',8,6,'Pilar, taking something apart'],who:[['pilar',9,6,-1.4]],text:'Pilar would like to go faster. She needs a turbine, a gyroscope, and somebody who isn\'t going to tell Fintan.',run:async $=>{await tell($,`pilar: Pass me that. No, the *other* one. Do I look like I want sympathy?
   You pass her the other one.
   pilar: I was a dispatch rider. On Secunda. I was the *fastest*. And then I was under a truck.
   pilar: Everyone's so careful. They move the *chairs*. I want somebody to say, "That's a really stupid idea, Pilar." And then I want them to hold the torch.`);await choose($,'It\'s a wheelchair. It\'s got a bracket on the back. There\'s nothing on the bracket yet.',{stupid:['"That\'s a really stupid idea, Pilar. Where do you want the torch?"',`She doesn't say anything. She holds out her fist. You bump it with yours. You think that you've been promoted.`,{like:['juno',1]}],plan:['"What does it need?"',`pilar: Everything. It needs a *turbine*. It needs to not tip over. I've done the drawings. They're on my cast.`,{like:['tomas',1]}]})}},
 {f:'wh-2',goal:'A turbine, and something to keep it upright.',text:'You\'ve got a turbine out of a drone, and a gyroscope out of a very old Orun.',parts:[
  {f:'wh-a',at:['causeway',12,7,'A cordon drone, face down in a pool'],wait:'br-under',if:'br-under',run:async $=>{await tell($,`It's dead. It's got a lovely little turbine in it. You've just got it loose, when the pool gets up.
     It's a crab. It isn't one of anybody's. It's about as big as a bus, and it's *wearing* the drone. It seems to be very fond of it.`);await battle($,[['walker',14,5,'The Big Crab'],['stalker',9,4,'Mule Crab 1'],['stalker',16,8,'Mule Crab 2'],['drone',18,6,'A Hat Drone']],{scale:.78},`It's put you in a different pool. It's arranged some shells round you. You think that you've been collected.`)}},
  {f:'wh-b',at:['undercroft',4,9,'An old Orun gyroscope'],if:'br-under',run:async $=>tell($,`It's still going round. It's been going round for two hundred years. It's about as big as a dinner plate, and when you pick it up, it leans over, and has a look at you.
     moru: That is the *balance*. It is out of the galley. It is so that the soup is not falling over.
     moru: Take it. It is bored.`)},
  {f:'wh-c',at:['orchard',14,5,'A turbine, being used as a bird bath'],if:'!br-under',run:async $=>tell($,`It's off a very small ship. It's full of water, and it's full of wrens. You wait until they've finished.
     cuddy: You'll bring me another one? They're particular. They like a bit of *depth*.`)}]},
 {f:'wh-3',at:['stair',4,8,'The top of a very long slope'],who:[['pilar',4,7,.4],['fintan',2,8,1.4]],wait:'br-mother',text:'It goes like a rocket. That\'s because it mostly is one. Fintan held the torch.',run:async $=>{await tell($,`fintan: What's th-that?
   pilar: It's a chair.
   fintan: It's got a *fuse*.
   Nobody says anything. He looks at the chair. He looks at the slope. He looks at her, for quite a long time.
   fintan: That's a really s-stupid idea.
   He gets his matches out.`);await tell($,`You never actually see her go. There's a noise, and there's a line on the ground, and it's on fire. And a very long way off, somebody's *yelling*. It goes all the way round the bay.
   She comes back on foot. That's to say, she comes back on her hands, up two hundred steps, with no eyebrows.
   pilar: It wants a *brake*.`);$.like('juno',1);$.like('tomas',1);$.pay(80)}}]);
// ---------- library fine ----------
B.side('book2','Ninety-One Years Overdue',['br-mother'],[
 {f:'bk-1',at:['library',4,4,'A novice, with a very long list'],who:[['kit7',3,5,1.2]],text:'There\'s a book missing from the Scriptorium. It was borrowed ninety-one years ago. The fine\'s got very large.',run:async $=>{await tell($,`kit7: It's *The Care of Bees in Low Gravity*. Volume two. We've got one, and we've got three. It's been driving me *mad*.
   kit7: It went out to a "B. Cuthbert, novice". That's ninety-one years ago. He'd have been nine.
   ledger: The fine is now four hundred and eleven thousand marks. May I say that I think that it's been *very* well kept?`)}},
 {f:'bk-2',at:['cells',8,5,'A cell with a lot of books in it'],who:[['cuddy',9,4,-1]],text:'Brother Cuddy\'s got it. He\'s been trying to give it back since he was nine.',run:async $=>{await tell($,`cuddy: *Oh*.
   He's gone white. He's a hundred years old, and he's gone white.
   cuddy: I dropped it in the honey. I was only *little*. I thought that they'd send me away. So I thought, I'll just learn it. Then it won't matter. I'll learn all of it, and I'll do it so well that nobody'll ever need to look it up.
   It's stuck shut. It smells wonderful.`);await choose($,'There are nine hives in that orchard. There are four thousand trees on the island. There isn\'t anything else in the Hyades like it.',{pay:['"I think that you\'ve paid it."',`He sits down on the bed. He opens and shuts his mouth.
     cuddy: Have I? D'you think? I never knew when to *stop*.`,{like:['moru',2]}],back:['"Come and tell her. I\'ll come with you."',`cuddy: Will you hold the *book?*
     You hold the book. He holds your sleeve, all the way down the hill.`,{set:'bk-went',like:['cass',2]}]})}},
 {f:'bk-3',at:['library',4,4,'The returns desk'],who:[['kit7',3,5,1.2],['cuddy',5,5,-1.4]],text:'Volume two\'s back on the shelf. It won\'t open. It doesn\'t matter: he\'s dictating it.',run:async $=>{await tell($,`kit7: But this is *sticky*.
   cuddy: "Chapter one. A bee doesn't know that she's in low gravity. Don't tell her."
   He's got his eyes shut. He knows every word. The novice has got her pencil out before he's got to the end of the line.
   ledger: I have looked into the fine. It appears that there was a clerical error. The decimal point has got *honey* on it.`);$.like('ledger',2);$.perk('kits')}}]);
// ---------- Anselm's holiday ----------
B.side('hol','Brother Anselm\'s Day Off',['fu-kitchen'],[
 {f:'an-1',at:['refectory',5,6,'Sister Oonagh, with a plan'],who:[['oonagh',6,5,-.6],['holiday',2,5,1]],text:'Brother Anselm\'s been on his holidays for nine days, and he hasn\'t had one yet. Sister Oonagh wants him off the premises.',run:async $=>{await tell($,`oonagh: He's got to *go*. He's washed the cat.
   oonagh: He'll listen to you. You're a layman. Take him out, and sit him down in front of something that hasn't got a *temperature*. One afternoon!
   holiday: I am hearing you. I am not tired! I am only *leaning*.`)}},
 {f:'an-2',at:['stair',15,15,'A jetty, two rods and a sandwich'],who:[['holiday',14,15,1.4]],text:'Brother Anselm sat still for an afternoon. It took him most of it to find out how.',run:async $=>{await tell($,`He sits. He looks at the water. He looks at it as though it might need something.
   holiday: That man has got no hat.
   You tell him that he's got to stop.
   holiday: Yes. Yes. I stop.
   There's a silence. It's about four seconds long.
   holiday: Is it… When you are not doing it. How do you know that you are *good*?`);
   await choose($,'He\'s smiling. He\'s always smiling. It\'s just that his hands are holding on to each other.',{fish:['"You\'re not being good. You\'re being fishing."',`holiday: Ah.
     holiday: *Ah*. But that is terrible. That is *wonderful*.
     He leans back. Something in his spine goes off, like a gun.`,{like:['moru',1]}],who:['"Who told you that you had to be?"',`He thinks about it for a very long time.
     holiday: Nobody. I looked round, one day, and everyone was so sad, and I was so *big*. I thought, well, it must be for something.
     holiday: He does not mind, I think. If I fish. He was very fond of *fishermen*.`,{like:['caldis',1]}],nothing:['Say nothing. Pass him the sandwich.',`He eats it. He looks at the sea. After a while, he starts to hum. After a while, he stops.
     He's crying, and it isn't about anything. He doesn't wipe it off. It goes into his beard.`,{like:['moru',2]}]});
   await tell($,`You get one bite. It's a boot. He's delighted. He knows *exactly* whose it is.`);$.pay(40);$.perk('rests')}}]);
// ---------- names in the wind ----------
B.side('bellsq','Two Hundred and Eleven',['mo-shut','br-under'],[
 {f:'th-1',at:['stones',21,9,'A stone with no name on it'],text:'There are thirty-four stones at Brendan\'s Rest without a name. Moru\'s sat with all of them. She\'d like to know what to call them.',run:async $=>{await tell($,`moru: This one is saying, "Tell Danny." He is not telling me who is Danny. This one is only *singing*. I am sewing them on, and I am saying, "You are here." But I am not knowing who I am saying it to.
   There are thirty-four of them. They've got numbers on. Somebody's put flowers on every one.
   neve: I could… I know some people. I know where people go, when they don't want to be found. I've got *lists*.`)}},
 {f:'th-2',goal:'Three of the thirty-four, to start with.',text:'Danny Marsh, and Oluwaseun, and a woman who sang. They\'ve got their names back. There are thirty-one to go, and Neve\'s sent out the lists.',parts:[
  {f:'th-a',at:['wards',29,3,'A trunk of things that nobody collected'],run:async $=>tell($,`There's a watch in there. "TO DAD. FROM DANNY MARSH, AGED 8." It's still going. Somebody's been winding it.
    It takes Ledger about a minute. He's a plumber, on Halfway. He's got a boy of his own. He's called after his grandad.`)},
  {f:'th-b',at:['library',20,11,'A book of everyone who ever came up the Stair'],run:async $=>tell($,`They don't ask for names. But they write down what people *say*. There's an entry, thirty years back. "Man, about 50. Asked if we were from the Company. We said no. Said that in that case his name was Oluwaseun, and could he have an egg."
    juno: Oluwaseun Bright. He's on the wall. He's on the *wall*, in Shaft Two. They put up a lamp for him.`)},
  {f:'th-c',at:['plague',10,3,'An old woman, humming'],if:'br-cause',run:async $=>tell($,`It's a lullaby. It's got a funny little jump in it. You've heard it before: it's the one that Moru hums, when she's sewing number eighty-one.
    You ask where she got it.
    "That's my sister's," she says. "She made it up. She went off to look for work, the year of the… Why? Have you *heard* it?"`)},
  {f:'th-d',at:['door',7,12,'Somebody singing, at the wash trough'],if:'!br-cause',run:async $=>tell($,`It's a lullaby. It's got a funny little jump in it. It's the one that Moru hums, when she's sewing number eighty-one.
    You ask where he got it. "My aunt," he says. "She went away. She'd a lovely voice. She never *wrote*."`)}]},
 {f:'th-3',at:['stones',20,8,'Thirty-four stones, and a chisel'],who:[['colm',21,8,-1.2]],text:'You cut the names. You\'re not very good at it. Moru says that they don\'t mind.',run:async $=>{await tell($,`It's hard. It's a good deal harder than you'd have thought. You get the N the wrong way round.
   moru: DAИNY. It is very handsome. It is looking *behind* him.
   She goes along the row. She touches each of the bells, on her coat, and then she touches the stone.
   moru: Hello, Oluwaseun. Your egg is coming.`);$.like('moru',4);$.like('neve',2);$.like('juno',1)}}]);
// ---------- the inspector ----------
B.side('insp','A Visiting Inspector',['br-meet'],[
 {f:'in-1',at:['cloister',11,8,'A man in a good hat, measuring the grass'],who:[['arch',12,8,-1.4]],text:'There\'s an inspector from Pell. He\'s from an insurance company. He\'s here to find out what the island\'s worth.',run:async $=>{await tell($,`arch: Forty by twenty-two. South-facing. *Lovely*. I'm only having a look round. My firm's got an interest. If the monks were to, ah, *default*.
   caldis: Default on what?
   arch: On being *alive*, mostly.
   He's got a bag. It clicks.`);await choose($,'He\'s got a good hat, and good shoes, and he\'s being followed about by a small girl with a chicken.',{tour:['"Would you like to see round?"',`arch: How very *kind*.
     You take him round. You take him past all fourteen hundred of them. They all say hello. By the end, he's carrying a tray, and he's no idea how he came by it.`,{set:'in-tour',like:['moru',1]}],bag:['"What\'s in the bag?"','',{skill:'perception',dc:21,win:`Eight little machines. They've got teeth. They're called "Assessors".
      arch: They only take a *sample*.`,lose:`arch: Sandwiches.
      One of the sandwiches moves.`,won:'in-bag'}]})}},
 {f:'in-2',at:['orchard',21,6,'Something eating the walls'],who:[['cuddy',20,7,1]],text:'The Assessors had started with the orchard wall. They\'d assessed about nine yards of it.',run:async $=>{await tell($,`cuddy: They're *eating* it! They're eating my *wall!* That's been up for a hundred and forty years!
   They're about as big as dogs. They take a bite, and they stop, and there's a small bell, and a bit of paper comes out. It says how much it was worth.`);await battle($,[['stalker',20,8,'Mule Assessor 1'],['stalker',17,4,'Mule Assessor 2'],['stalker',23,9,'Mule Assessor 3'],['drone',15,6,'Valuer 1'],['drone',24,3,'Valuer 2'],['walker',18,11,'The Senior Assessor']],{scale:.84},`You've been assessed. It's on a bit of paper, pinned to your coat. It says ELEVEN MARKS, AS SEEN.`)}},
 {f:'in-3',at:['refectory',17,8,'A man with no hat'],who:[['arch',18,8,-1.4],['bo',16,7,1]],text:$=>f($,'in-tour')?'The report says that the island isn\'t worth anything at all. He\'s underlined it. He\'s staying till Thursday.':'He filed it under "Priceless", which is a thing that his company hasn\'t got a form for.',run:async $=>{await tell($,`He's got a bowl of soup. He's got a chicken on his knee.
   arch: I've been trying to put a figure on it. I've got the roof. I've got the *land*. And then there's a line for "Goodwill".
   He looks round. There are about four hundred people in here. Somebody's teaching somebody else to read.
   arch: I keep running out of *paper*.
   bo: You can use the back.`);$.pay(100);$.like('caldis',1)}}]);
// ---------- the other ship ----------
B.side('sit','We\'ll Go and Sit Down',['br-under','wi-amity'],[
 {f:'si-1',at:['undercroft',21,3,'A hatch that\'s been welded'],text:'The *Amity* was towed in after the first ship. She\'s down there. Nobody\'s been aboard for two hundred years.',run:async $=>{await tell($,`It's behind the reactor. It's been welded from the outside, very carefully, by somebody who was crying: you can see where the line wobbles.
   moru: She is in there. I am bringing her home, and I am putting her where it is warm. I am not going in. I have been meaning to.
   ros: Could I?
   moru: …Yes. I would like to hold the *light*.`);await tell($,`It's small. It's so *small*. It's like getting into a wardrobe. There are nineteen seats, in rows, and there's dust on all of them.
   And something wakes up. It's a very little machine, and it's got a duster. It's been keeping them tidy, for two hundred years. It doesn't know who you are. It's called its friends.`);await battle($,[['drone',19,7,'Steward 1'],['drone',14,3,'Steward 2'],['stalker',17,2,'Bell Hop'],['walker',22,7,'The Old Purser'],['mender',13,6,'First-Aid Box']],{scale:.86},`You've been put in a seat. You've been strapped in. There's a blanket on your knees, and somebody's left you a mint.`)}},
 {f:'si-2',at:['undercroft',20,3,'Nineteen seats'],who:[['ros',19,4,1]],text:'They\'d sat down in rows. They\'d put the children in the middle. Rosalind Tovar read the rest of the log, out loud, to all of them.',run:async $=>{await tell($,`amity: This is Lena Tovar. I've turned the pump off, so that it'll be quiet. They've asked for a story. I'm doing the one about the whale.
   amity: There's a girl on the other side of the glass. I hope that somebody's being kind to her. I'd like her to know that it was a very good *whale*.
   Moru's holding the lamp. It's as steady as a rock. She's got her other hand over her mouth.
   ros: "And he opened his mouth, and it was as big as a door. And he said, 'Come in. There's plenty of room.'"`);await choose($,'Nobody moves for a while.',{sit:['Sit down, in one of the seats. Listen to the rest.',`It's a good story. It takes about ten minutes. It's got a happy end.`,{like:['moru',3]}],open:['Cut the weld off. All of it.',`Juno does it. It takes her an hour. There's air going through there, by the end. It smells of apples.
      moru: Now they can go in and *out*.`,{like:['juno',2]}]});$.like('moru',1);$.pay(60)}}]);
