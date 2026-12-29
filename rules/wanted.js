// The Dead Letter Office’s last six: people who’ve stopped answering the door, and who shoot at whoever knocks.
// And, for when there’s nobody to fight: the practice ring in the hold.
import {tell,choose} from './kit.js';import {battle} from './tern2.js';
import {L} from './extra1.js';import {O2} from './extra2.js';import {T} from './tern.js';import {B} from './rest.js';import {S3} from './ring.js';import {C} from './chicago.js';
import {fitted} from './aboard.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x),lv=($,a)=>a+Math.round($.S.level*.55);
for(const w of[L,O2,T,B,S3,C])w.cast({fairw:['Colonel Augusta Fairweather, retired','edda'],olwen:['Big Olwen','raider-f'],quell:['Professor Quell, who’s in','miner'],hogg:['Captain Merrily Hogg','landfall-f'],pym:['Under-Secretary Pym','inspector'],ninth2:['The Ninth Postman','wilf'],bag:['A mailbag, on a nail',null]});
const after=($,n)=>tell($,n===1&&`You cross it off. There are five left.`,n>1&&n<6&&`You cross ${['','','that','that','that','that'][n]} one off. ${['','','Four','Three','Two','One'][n]} left.`);
const count=$=>['wl-1','wl-2','wl-3','wl-4','wl-5'].filter(k=>f($,k)).length+1;
const bag=async $=>{if(f($,'wl-bag'))return;$.set('wl-bag');await tell($,`There's a mailbag on a nail, at about head height. It's got your ship's name on it, and a bullet hole.
   There are six letters in it, and a card. It's been typed by somebody with a missing e.
   "D*ad L*tt*r Offic*, K*str*l. To th* Spar* B*rth. Th*s* six won't op*n th* door. W*'v* s*nt nin* postm*n. W*'d lik* th*m all back. Th* lett*rs, w* m*an. Th* postm*n hav* r*sign*d."`);
  await tell($,`tomas: Nine. What did they do to nine postmen?
   juno: They shot at them. It says so on the back.
   neve: Oh, can we? Please? I've never been a postman.`)};
L.side('letters1','Dead Letters: The Colonel',['pp-table'],[{f:'wl-1',at:['baggage',28,4,'A fort, made out of trunks'],who:[['fairw',31,4,-1.5]],text:'Six people have stopped answering the door. The first was a colonel, who\'d built a fort. It was from her sister.',run:async $=>{await bag($);
  await tell($,`The first one's for a Colonel A. Fairweather. She's in the corner of the Baggage Hold. She's built a wall out of hatboxes, and she's got a rifle through the gap where the handle goes.
   fairw: That's far enough! I know a writ when I see one! I've had thirty!
   Two very large porters step out from behind a wardrobe. You think she's been paying them in jam.`);
  const a=await choose($,'It isn\'t a writ. It\'s a small blue envelope, and it smells of lavender.',{smell:['"It smells of lavender, Colonel."','',{skill:'persuasion',dc:lv($,13),win:`The rifle goes down by about an inch.
     fairw: …Say that again.
     fairw: Stand down, boys. Go and have a sandwich.`,lose:`fairw: That's what they all smell of! It's a trick!`}],throw_:['Throw it over the wall, and duck.','',{skill:'sleight',dc:lv($,12),win:`It goes over the top like a paper dart. There's a very long silence. There's the noise of somebody putting on her glasses.
     fairw: …Boys. Stand down.`,lose:`It hits the hatboxes, and slides down, and one of the porters treads on it.
     fairw: Assault! You all saw it!`}],
   go:['Walk up, and knock on the hatbox.',`fairw: Right. You were warned.`]});
  if(!a.ok)await battle($,[['enforcer',29,2,'Porter, paid in jam'],['bulwark',30,5,'Porter with a wardrobe door'],['spotter',31,2,'The Colonel’s Nephew'],['cutthroat',28,6,'Bellboy'],['gunner',31,5,'Head Porter']],{scale:.85,goal:{type:"alarm",who_:"Head Porter",text:"The bellboy’s off to fetch the rest of the staff. Stop him."}},`fairw: And stay out! …Is he breathing? Check that he's breathing. I'm not a monster.
     Somebody puts a hatbox under your head. You've had worse pillows.`);
  await tell($,`She reads it standing up. She reads it twice, and then she sits down on a trunk.
   fairw: It's from Winifred. It's dated. It's been to four planets.
   fairw: We fell out over a piano. She says that I can have it. She says that she never could play the damned thing.
   She folds it up very small. She puts it in the pocket where the bullets were.
   fairw: That's fourteen years. I thought it was from the bank.`);
  $.pay(60+$.S.level*8);$.loot('w.duel');await tell($,`She gives you her gloves. She says that a lady doesn't hold a grudge without them, and she's done with it.`);await after($,1)}}]);
O2.side('letters2','Dead Letters: Big Olwen',['om-thirteen'],[{f:'wl-2',at:['lantern',14,8,'A barge, with teeth'],who:[['olwen',16,8,-1.5]],text:'Big Olwen thought that they\'d come to take the dogs away. It was only somebody asking how they were.',run:async $=>{await bag($);
  await tell($,`There's a barge pulled up in the reeds. It's got four dogs on it. They aren't, when you look, altogether dogs. Somebody's welded the ears on.
   olwen: You're from the Kennel. You can tell the Kennel they can come and get them. They can come one at a time, and bring a bucket.
   The letter says, "To Whoever's Got My Boys."`);
  const a=await choose($,'One of the dogs has started to wag. It\'s setting off the one next to it.',{sit:['Sit down on the bank. Hold out your hand.','',{skill:'medicine',dc:lv($,13),win:`The biggest one comes over. It thinks about it. It puts its whole head in your lap. It weighs about the same as a stove.
     olwen: …He don't do that. He's never done that. Gerald! Gerald! Get off!`,lose:`It was going so well. Then somebody trod on somebody's tail.`,like:['moru',1]}],
   read:['Read it out, loudly.','',{skill:'persuasion',dc:lv($,14),win:`"Dear whoever. I had to let them go when the Kennel shut. The big one doesn't like thunder. If you put a coat over him, he'll think that it's stopped."
     Nobody says anything. It's thundering now, a bit, over the hills. She takes off her coat.`,lose:`You get as far as "Kennel."`}],
   no:['"I\'m only the postman."',`olwen: That's what the last one said!`]});
  if(!a.ok)await battle($,[['handler',17,5,'Big Olwen','raider-f'],['hound',14,6,'Gerald'],['hound',16,10,'Other Gerald'],['hound',19,5,'Susan'],['hound',12,8,'The Small One']],{scale:.9,goal:{type:"leader",text:"Put Olwen down, and the dogs will want to know what’s for supper."}},`You wake up with something very heavy lying on your legs. It's breathing on you. It's quite nice.
     olwen: He's sorry. They're all sorry. Say that you're sorry, Gerald.`);
  await tell($,`She has to have it read to her. She doesn't say so. She only holds it out, a bit sideways, as if the light was bad.
   It's from a boy. He'd be about thirty, by now. He used to do the feeding. He wants to know if the small one ever got big.
   olwen: No, she says. She's got her hand over her mouth. No, he never did. He's still tiny. Look at him.
   He's about the size of a pony.
   olwen: Would you write it down for me? If I say it? I've got ever such a lot to say.
   There's a sash in the envelope as well. It's what he used to run with them in. She says that it won't go round her, and it might go round you.`);$.like('tomas',1);
  $.pay(80+$.S.level*8);$.gain('leech2');$.loot('w.sash');await after($,count($)-1||2)}}]);
T.side('letters3','Dead Letters: The Professor',['tn-rask'],[{f:'wl-3',at:['strand',16,14,'A tent, a very long way from the others'],who:[['quell',17,12,0]],text:'Professor Quell went out on the ice because nobody would print his paper. They\'d printed it fourteen years ago.',run:async $=>{await bag($);
  await tell($,`There's a tent on the ice, a good half a mile from anybody. It's got a stovepipe, and a nameplate. The nameplate says OUT.
   quell: There's nobody here!
   There's a harpoon in the snow, by your foot. It wasn't there before.
   quell: If it's from the Faculty, I've died! It was very sudden!`);
  const a=await choose($,'It\'s from the Faculty. It\'s got a crest on it, and three owls.',{lie:['"It\'s from a fan."','',{skill:'deception',dc:lv($,14),win:`There's a pause.
     quell: A what?
     The tent flap opens. He's got a beard like a hedge in winter, and he's trying to do his hair.`,lose:`quell: I haven't got any fans! I've looked!`}],
   ice:['"Is it true, what you said about the ice?"','',{skill:'science',dc:lv($,13),win:`quell: …That it's singing? That it isn't cracking, it's singing, it does it in fifths, and if you'd only sit still for— Who are you? Come in! Come in, you're letting the cold out!`,lose:`quell: *Which* thing? I said four hundred things! They laughed at all of them!`}],
   push:['Post it under the flap.',`It comes back out again. There's a harpoon through it.`]});
  if(!a.ok)await battle($,[['lobber',17,11,'Professor Quell','miner'],['turret',14,11,'A machine for measuring snow'],['damper',19,11,'A machine for stopping noises'],['roller',20,13,'A machine for rolling'],['pylon',13,13,'A machine for heat']],{scale:.88,goal:{type:"leader",text:"Put the Professor down, and nobody else knows how to work them."}},`quell: Hello? Hello? Oh, dear. I've never hit anybody. Have some tea. It's only slightly fish.`);
  await tell($,`He reads it very slowly. He's holding it a long way off. He seems to be reading one line over and over again.
   quell: They printed it. "The Voice of the Ice." By A. Quell. It says that it was the best thing they'd had all year.
   quell: This is dated… I'd only been gone a week.
   He looks round at the tent. There are fourteen years of notebooks in it. They go all the way up to the roof.
   quell: Well, he says. I've got a bit to add.`);
  $.pay(100+$.S.level*8);$.gain('glass2');$.loot('harpoon.3~cold');await tell($,`He says that you'd better have the harpoon. He's going to need both hands, for the owls.`);await after($,count($)-1)}}]);
B.side('letters4','Dead Letters: Captain Hogg',['br-full'],[{f:'wl-4',at:['causeway',10,7,'A lady pirate, looking tired'],who:[['hogg',12,5,-1.2]],text:'Captain Hogg\'s been running for twenty-two years. She owed a library four marks.',run:async $=>{await bag($);
  await tell($,`She's sitting on an anchor, with her boots off. She's got a very fine hat, and her crew are round the back of the rocks, breathing.
   hogg: I know who you are. You're the Law. You've got that walk.
   hogg: Twenty-two years, you've been after me. Nineteen ships. I've never slept in the same bed twice. I'll be honest with you. I'm shattered.
   It's quite a thin envelope. It's got a window in it.`);
  const a=await choose($,'You can see some of it through the window. It says OVERDUE.',{tell:['"It\'s a library book."','',{skill:'persuasion',dc:lv($,14),win:`She looks at you. She looks at the envelope. Something goes across her face like the sun going across a field.
     hogg: …*The Boy's Book of Knots?*
     Behind the rocks, somebody says, "Oh, *Merrily*."`,lose:`hogg: That's exactly what the Law would say.`}],
   creep:['Let Neve have a look at what\'s behind the rocks.','',{skill:'stealth',dc:lv($,13),win:`neve: There's six. They've got all the guns in one pile, to keep them dry. …They had.
     hogg: …You know, I'm nearly grateful.`,lose:`neve: They're not all asleep! They're not any of them asleep!`}],
   law:['"I\'m not the Law. I\'m the post."',`hogg: Nobody's this keen on the post!`]});
  if(!a.ok)await battle($,[['fencer',12,5,'Captain Merrily Hogg','landfall-f'],['cutthroat',14,6,'Pirate, with a cold'],['thief',9,5,'Pirate, new'],['binder',15,4,'Pirate with a net'],['lobber',13,8,'Pirate, very keen'],['raider',10,4,'Pirate’s mate']].map(e=>e[0]==='thief'?['raider',...e.slice(1)]:e),{scale:.9,goal:{type:"leader",text:"Put the captain down, and it isn’t a ship, it’s only some people."}},`hogg: Up you get. That's it. I'll tell you what, that was the best one we've had in years. Will you be all right?`);
  await tell($,`She opens it. She reads it. She starts to laugh, and it goes on for some time, and at the end of it she's crying, and one of the pirates has to hold the hat.
   hogg: Four marks. Four marks. I thought it was for the *Dauphine!* I sank the *Dauphine!*
   hogg: They don't even mention the Dauphine!
   One of the pirates says that they could go home, then. He says it as if it was a word he'd been keeping in his shoe.
   She puts the hat on your head. She says that she won't be wanting it, where there's a garden.`);
  await choose($,'She goes through all her pockets. She\'s got a ruby, and a fork. She hasn\'t got four marks.',{pay:['Pay it for her.',`hogg: I've robbed nineteen ships, she says, and not one of them's offered to lend me a thing.
     She gives you the ruby. You try to give it back. She won't have it.`,{like:['juno',1],lean:'m1',set:'wl-paid'}],
   book:['"Have you still got the book?"',`She has. It's in her coat, on the left. It's fallen open at the same page for twenty-two years. It's a reef knot.
     hogg: I only wanted to know how it ended.`,{like:['ledger',2],lean:'h1'}]});if(f($,'wl-paid'))$.pay(-4);
  $.pay(150+$.S.level*9);$.loot('w.tricorne');await after($,count($)-1)}}]);
S3.side('letters5','Dead Letters: The Under-Secretary',['a3-powers'],[{f:'wl-5',at:['long',25,11,'An office, with the blinds down'],who:[['pym',27,9,-1]],text:'Mr. Pym hadn\'t opened his mail for seven years. He\'d been sure that it was all complaints.',run:async $=>{await bag($);
  await tell($,`There's a desk at the end of the Long Mile, behind some very tall plants. It's got a sign that says NO. It doesn't say what to.
   There's a hill behind it. It's about ten feet high. It's envelopes.
   pym: Put it with the others. Don't tell me who it's from. I approve things. I approved the water. Do you know what people write to a man who approves the water?
   He hasn't looked up. There's a small light on the desk. It's going red.`);
  const a=await choose($,'You can hear boots.',{open:['Take one off the hill, and open it yourself.','',{skill:'insight',dc:lv($,14),win:`"Dear Mr. Pym. It came on Tuesday. It was hot. I had a bath. I had another bath. My husband says I've got to stop writing to you, but I thought that you'd want to know."
     He's stopped with his pen in the air. The boots go past, and don't come in.`,lose:`You've picked the wrong one. It's from a man who wanted it colder.`}],
   list:['"Mr. Pym. How many of these have you read?"','',{skill:'intimidation',dc:lv($,13),win:`pym: …One. The first one. It was from my mother.
     He turns the little light off.`,lose:`pym: Guards! It's talking to me!`}],
   leave:['Put it on the hill.',`The hill falls over. It falls over on the alarm.`]});
  if(!a.ok)await battle($,[['bulwark',24,8,'Office Guard with a filing cabinet'],['loader',28,7,'The Shredder'],['trooper',23,6,'Office Guard 1'],['mender',30,8,'Occupational Health'],['tender',29,5,'Repairs'],['gunner',22,9,'Office Guard 2']],{scale:.88,goal:{type:"alarm",who_:"Office Guard 1",text:"One of them’s going to pull the fire alarm. Stop him."}},`You come round under a drift of paper. Somebody's been fanning you with an envelope.
     pym: You were only out for a minute. I approved it.`);
  await tell($,`There are four thousand of them. You stay for an hour. You all do. You just take one, and open it, and hand it to him, and take another.
   There's one that's just a drawing of a tap. There's one with a biscuit in it. There are eleven complaints.
   pym: Eleven, says Mr. Pym.
   ledger: I make it eleven. I looked for more.
   He takes the sign off his desk. He turns it over. It says YES? on the back, in the same paint. He says that it was always meant to be that way up. Somebody dusted it.
   He gives you the thing that he used to stamp them with. He says that it was never really a stamp.`);
  $.pay(200+$.S.level*10);$.gain('spring2');$.loot('inkwell');await after($,count($)-1)}}]);
C.side('letters6','Dead Letters: The Ninth Postman',$=>f($,'ci-winnie')&&['wl-1','wl-2','wl-3','wl-4','wl-5'].filter(k=>f($,k)).length>1,[{f:'wl-6',at:['river',22,6,'A hut under the bridge, with a mail slot'],who:[['ninth2',24,5,-1.2]],text:'The last one was for a postman. He\'d been carrying it himself for nineteen years.',run:async $=>{await bag($);
  await tell($,`The last one hasn't got a name on it. It's only got a drawing of a bridge.
   There's a hut under the bridge. It's got a mail slot. There's a gun in it.
   ninth2: We don't want any!
   ninth2: I was one of you! I know how you are! It starts with one! It starts with "Would you mind," and then you're sixty, and you've got no knees!
   There's a cap on a nail by the door. It's blue. It's been brushed.`);
  const a=await choose($,'Nine postmen went out. This is the ninth.',{cap:['Take your hat off. Say, "I\'ve got one I can\'t read the address on."','',{skill:'insight',dc:lv($,13),win:`The gun comes back in, a bit at a time.
     ninth2: …Hold it up to the light. No. Sideways. Who taught you?`,lose:`ninth2: That's the oldest one in the book! I wrote the book!`,like:['cass',1]}],
   turn:['"All right. We\'ll come back tomorrow. And the day after."','',{skill:'persuasion',dc:lv($,14),win:`There's a long quiet.
     ninth2: …You would, too. You've got the look.`,lose:`ninth2: You'll come back with more of you!`}],
   slot:['Put it through the slot.',`It hits the gun. The gun goes off. You don't think that he meant it to. Something under the ice wakes up.`]});
  if(!a.ok)await battle($,[['pylon',21,5,'Sorting Machine'],['roller',25,6,'Parcel Trolley 1'],['roller',19,7,'Parcel Trolley 2'],['binder',24,8,'String Machine'],['gnats',22,8,'Stamps'],['damper',18,5,'Franking Machine'],['loader',26,8,'The Big Sorter']],{scale:.9},`ninth2: They're only meant to do parcels! Oh, Lord. Here. Drink this. I'm so sorry. I'll switch them off. I'll switch them all off.`);
  await tell($,`He opens it with a proper knife. There's another envelope inside. It's a lot older. It's been wet, and dried, and wet again.
   He sits down.
   ninth2: That's mine. I mean that I was carrying it. Nineteen years ago. It came off the last boat in, and it was the bottom one in the bag, and I couldn't find the street. I looked for a year. I handed it in, and I handed in my cap, and I said, I'm no good at this.
   ninth2: It says on the front. Somebody's looked it up. They've changed the name. The street was there the whole time.
   juno: Where is it?
   He looks up at the bridge. There's a sign on it. You can only see half of it, for the snow.
   ninth2: It's here.`);
  await choose($,'It\'s number forty. There\'s a lamp on in number forty.',{him:['Get his cap down off the nail.',`He puts it on in the dark glass of the window. He gets it straight. He goes across the road, very slowly, with his knees.
     Somebody opens the door. You can't hear what's said. You can see him touch his cap.`,{like:['tomas',2],lean:'p1',set:'wl-cap'}],
   both:['"We\'ll walk over with you."',`You all go. All eight of you, across one road, for one letter. He knocks. He knocks the way they teach you to: twice, and then a small one, so that they know it's friendly.
     The lady who opens it is ninety. She looks at the stamp. She says, "Oh, there you are."`,{like:['cass',2],lean:'p1',set:'wl-walk'}]});
  await tell($,`He gives you the bag. He says that it's got one more round in it, and he hasn't.`);$.pay(260+$.S.level*10);$.loot('w.satchel');$.set('wl-all');$.stand('protectorate',1)}}]);

// ---------- the practice ring ----------
const METAL=/^(drone|turret|walker|hound|roller|tender|gnats|damper|pylon|loader)$/,MACHINE={has:k=>METAL.test(k)},PALS={m:['Machines',k=>MACHINE.has(k)],p:['People',k=>!MACHINE.has(k)&&k!=='stalker'],a:['A bit of everything',()=>true]},SPOT=[[9,6],[12,5],[13,9],[8,9],[15,6],[14,9],[9,4],[12,11]];
export const RUNGS=[3,6,10];
export const spot=($,p)=>{if(fitted($.S,'gym')&&f($,'act2'))p('ring',3,9,'The practice ring',ring)};
const met=($,ok)=>Object.keys($.S.foes||{}).filter(k=>ok(k)&&k!=='walker');
const side=($,ok,n)=>{const l=met($,ok);return Array.from({length:n},(_,i)=>{const k=l[Math.floor($.r()*l.length)]||'drone';return[k,...SPOT[i%SPOT.length],`Practice ${i+1}`]})};
async function ring($){const S=$.S,best=S.ringBest||0;const who=S.crew.includes('juno')||S.bench?.includes('juno');
  await tell($,!S.ringed&&who&&`juno: It's all light and padding. Tomas has got the projector to do anyone we've ever had a scrap with. They won't hurt you. You'll think they've hurt you.
    juno: Nothing in here counts. That's the point of it. Go on. Do something stupid.`);S.ringed=1;
  const a=await $.ask(best?`The best you’ve ever done is ${best} in a row.`:'Nothing in here counts. You get everything back at the end.',[{id:'m',text:'“Give me machines.”'},{id:'p',text:'“Give me people.”'},{id:'a',text:'“Surprise me.”'},{id:'go',text:'“Keep them coming until I fall over.”'},{id:'no',text:'“Not now.”'}].filter(o=>!PALS[o.id]||met($,PALS[o.id][1]).length));if(a.id==='no')return;
  const kept=$.save(),x=3,y=8;let n=0,won=true;const size=S.crew.length+1;
  if(a.id!=='go')won=await $.fight(side($,PALS[a.id][1],size+1));else for(;;){won=await $.fight(side($,()=>true,size+Math.min(3,Math.floor(n/3))),{scale:.62+n*.09});if(!won)break;n++;$.S.fought=false;$.ui.note?.(`${n} in a row`);if(n>=25)break}
  $.load(kept);if(n>($.S.ringBest||0))$.S.ringBest=n;await $.ui.travel?.('ship',x,y);
  if(a.id!=='go')return tell($,who&&$.next('ring'+won,won?[`juno: Not bad. You dropped your left.`,`juno: That'll do. Again tomorrow.`,`juno: Now you're getting it. Drink some water.`]:[`juno: You're all right. Up you get. What did we learn?`,`juno: That's what it's for. Better in here.`,`juno: I've seen worse. I've *been* worse.`]));
  await tell($,`That's ${n} in a row.`,who&&(n>best&&best?`juno: That's a new best. I'll write it on the wall.`:n?`juno: Sit down before you fall down.`:`juno: …We'll say that one was a warm-up.`));
  const G=[['dot2','A sight that Tomas has been fiddling with'],['w.sunday','An emitter, in tissue paper'],['handshake','A pair of gloves']];for(let i=0;i<3;i++)if(n>=RUNGS[i]&&!f($,'ring-'+RUNGS[i])){$.set('ring-'+RUNGS[i]);await tell($,[`There's something on the bench, with your name on it. "THREE. Anybody can do three. Well done. T."`,`There's something on the bench, with your name on it. "SIX. I had to sit down just watching. T."`,`There's something on the bench. It isn't Tomas's writing.
    juno: They were mine. They're a bit big for you. …Ten in a row.`][i]);if(i)$.loot(G[i][0]);else $.gain(G[i][0])}}
