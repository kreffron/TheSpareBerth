// More to do on Secunda: thirty children who want names, forty coats, a pot that’s never gone out, a quintet, and a machine that’s still giving orders.
import {tell,choose,chat,crew,aboard,known} from './kit.js';import {battle} from './tern2.js';import {S3} from './ring.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
S3.cast({billy:['Billy, off the Ninepence','kc2'],eight:['Corporal Toft, number eight','ensign'],ordcap:['An officer of the order guard','trooper'],mrsk:['Mrs. Kettridge, whose boy got hurt','n-mrsk'],joss:['Joss Kettridge, aged eleven','bootboy'],soon:['Auntie Soon, noodles','n-soon'],bosun:['A bosun with a fiddle case','x-bosun'],keir:['Keir, of Landfall','jonas'],petra:['Petra Dunn, of Accounts','n-petra'],josune:['Big Josune, hiding','n-josune'],sched:['The Scheduler',null],stampb:['A boy who used to do the stamps','teo'],sweep:['A man with a broom','walk7'],gran4:['A small old lady','gran4'],soldl:['A Landfall girl in somebody else\'s boots','sunniva'],nurse4:['A nurse, asleep on her feet','walk6'],garden:['The gardener, and a donkey','gardn']});
// ---------- thirty names ----------
S3.side('names','Thirty Names',['a3-school'],[
 {f:'ty-1',at:['meadow',12,9,'A boy with a form he can\'t finish'],who:[['kidr2',12,8,1],['kidr',15,8,-1]],text:'The children in the meadow have only ever had numbers. There\'s a box on Mrs. Pruett\'s form, and it says NAME.',run:async $=>{await tell($,`He has a real form. He's done FAVORITE FOOD, and it says ALL OF IT.
   kidr2: I'm stuck on number one.
   Number one says NAME.
   kidr2: I put "Fourteen." The stamp lady said it was a nice number, but it wouldn't go in the box.
   neve: I picked mine off a tin. It was hand cream. I wish I'd had somebody to ask.
   kidr: There are thirty of us. And we don't know any names. We only know Mrs. Lark, and she said hers was private.`);
   await choose($,'All thirty of them have come over. They\'ve formed a line. Nobody told them to.',{ask:['"There are a lot of people on this ring. They\'ve all got names. Let\'s ask if they\'ve any to spare."',`kidr2: Can you do that? Have spare ones?
     tomas: My mother had nine for me. She only used the one.`,{lean:'p1',like:['neve',2]}],choose:['"You can call yourselves anything you want."',`It seems to be a bit too big for them.
     kidr: Could we *look* at some, first?`,{like:['neve',1]}]})}},
 {f:'ty-2',goal:'Ask around the ring for names that nobody\'s using. Five people ought to do it.',need:5,text:'You\'ve got a pocket full of names. Some of them are written down, and one\'s folded over twice.',parts:[
  {f:'nn-pru',at:['arrivals',8,2,'Mrs. Pruett, and a drawer'],who:[['pruett',8,1,0]],run:async $=>{await tell($,`pruett: *Spare* ones? Well. There's the drawer.
     It's lost property. It's umbrellas, mostly. But there's a biscuit tin, and it's full of luggage tags.
     pruett: They're the ones who never came back for their bags. Thirty-one years of them. I couldn't throw them out. You can't, can you, once they're written down.
     She takes the ink ones, and leaves the ones that are in pencil.
     pruett: These had nice handwriting.`)}},
  {f:'nn-wilf',at:['lanes',16,10,'Wilf, who has several'],who:[['wilf',16,9,-1.2]],run:async $=>{await tell($,`wilf: Me? I've got four. It's Wilfred Hallam Aurelius Ptolemy. My mum was reading a book.
     wilf: They can have the end ones. I've never dared to use them.
     wilf: Um. Would you ask whoever gets Ptolemy if I could… hear it, sometimes? I'd just like to know what it sounds like when somebody's shouting it up some stairs.`)}},
  {f:'nn-vane',at:['long',24,4,'Commander Vane, with a list of ships'],who:[['vane',24,3,0]],run:async $=>{await tell($,`vane: I don't know many children, Captain.
     He has the fleet register open on his knee. Most of it's been crossed out, with a ruler.
     vane: These are the ones that I lost. *Marigold. Constance. Barnaby Rudge. Hesper.* They're good names. They were very well looked after.
     He does it along the fold, so that it comes away clean.
     vane: I'd rather like it if there were a *Constance* again. I'd rather like it if she were a nuisance.`);$.like('cass',1)}},
  {f:'nn-rusk',at:['long',20,12,'The Company, doing its accounts'],who:[['drayman',20,13,3]],run:async $=>{await tell($,`drayman: Names. What are they paying?`);await choose($,'She isn\'t joking. She\'s got her pen out.',{pay:['Put down one mark.',`She looks at it. She writes you a receipt.
       drayman: That was my mother's. She'd have hated for it to go for nothing.
       She's taken some trouble with the D.`,{set:'nn-paid',lean:'h1',like:['ledger',2]}],free:['"It\'s for thirty children, Maddox. They\'ve got nothing."',`drayman: Then they have something in common with me at their age.
       drayman: Dorothea. It was my mother's. And don't you go telling anybody that I gave it away.`,{lean:'p1',like:['juno',2]}]})}},
  {f:'nn-ans',at:['arrivals',20,12,'The saints, where the soup was'],who:[['anselm',20,13,3,0,$=>!f($,'an-gone')]],run:async $=>{if(f($,'an-gone'))return tell($,`The pot's gone up the Company's ramp with Dr. Nwosu. She's left the lid. Somebody's written on the inside of it, in pencil, in a column.
     *Fiacre, for gardeners, and also for cabs. Zita, who lost her keys all her life. Drogo, for coffee, and for those whom nobody thinks are handsome.*
     juno: There's a saint for *coffee?*
     moru!: There is a saint for everything. He was telling me. It would be a poor sort of heaven where you had to know somebody.`);await tell($,`anselm: Names! I have hundreds. There are the saints. Some of them were difficult people. I find that this is a comfort.
     anselm: So. Take Fiacre. He is for gardeners, and also for cabs. Take Zita. She lost her keys all her life. Take Drogo: he is for coffee, and for those whom nobody thinks are handsome.
     juno: There's a saint for *coffee?*
     anselm: There is a saint for everything. It would be a poor sort of heaven where you had to know somebody.`)}},
  {f:'nn-grumm',if:$=>f($,'a3-voices'),at:['dark',11,9,'Mr. Grumm, and a shelf of old boxes'],who:[['grumm',12,9,-1.5]],run:async $=>{await tell($,`grumm: Every last that I've got has a name on it. Look. That's a man's foot, in wood. I made his shoes for forty years.
     *Osbert. Philippa. Young Mr. Tench. Old Mr. Tench.*
     grumm: The feet have gone, but I couldn't very well burn them.
     grumm: Take Philippa. She'd a lovely arch.`)}},
  {f:'nn-voll',at:['long',29,10,'Captain Voll, on his own'],who:[['voll',30,9,-1.5]],run:async $=>{await tell($,`He goes on cleaning his gun. He's been cleaning the same bit since you walked up.
     voll: I had one. It was only used for nine years.
     He tears the corner off a cartridge box. He folds it over, and then he folds it over again.
     voll: Don't read it out. Not where I can hear it. Give it to somebody who runs.`);$.set('nm-folded');$.like('moru',1)}}]},
 {f:'ty-3',id:'kidr2',at:['meadow',13,10,'Thirty children, sitting in a ring'],who:[['kidr2',12,8,1],['kidr',15,8,-1],['pup1',17,10,-1.5],['pup2',11,11,2],['pup3',18,12,-2],['pup4',14,12,2.8]],text:'Thirty children have got thirty names. There\'s one who\'s still thinking about it.',run:async $=>{await tell($,`You put them all out on the grass, with a stone on each one so that they don't blow away.
   They go round, slowly, with their hands behind their backs. They read each one out loud to see what it does to their mouths.
   pup1: *Barnaby Rudge.* I'm having both of it.
   pup2: Is Zita taken? Zita sounds like you're falling off something.
   pup3: I'm Drogo.
   neve: He bites.
   pup3: *Drogo* bites.`,f($,'nm-folded')&&`There's one that nobody's picked up. It's folded over twice.
   pup4: What does this one say?
   She puts it in her shoe.
   pup4: I'll run it in first.`,`kidr2: Ptolemy. P, T, O…
   He's got to the end of the box. He writes smaller. He turns the form round, and goes up the side.`);
   const a=await choose($,'The girl on the pony hasn\'t taken one. She\'s been round twice.',{wait:['"You don\'t have to pick today."',`kidr: Don't I?
     neve!: I was nobody for ages. It's all right. You get to look at everything first.
     kidr: What do they call me until then?
     neve: …"Oi"?
     She laughs. It's the first time you've heard it. The pony's as surprised as anybody.`,{set:'nm-oi',lean:'m1',like:['neve',4]}],
    order:['"Everybody\'s got to put something. It\'s the rule."',`She looks at the last one on the grass.
     kidr: "Constance." What does it mean?
     cass?: It means that you turn up, miss.
     kidr: Every time?
     cass?: That's the general idea.
     She sits up a bit straighter.`,{set:'nm-con',lean:'s1',like:['cass',3]}],
    name:['"What do you call the pony?"',`She goes red.
     kidr: He hasn't got one. It isn't allowed. I call him *Him*.
     She takes one, and she reads it to the pony. It says *Dorothea*. He sneezes.
     kidr: He doesn't mind. I'll have what's left. I'll be whatever's left. I just didn't want him to be last.`,{set:'nm-pony',lean:'p1',like:['moru',3]}]});
   await tell($,`You can hear it from the top of the ladder: *chunk, chunk, chunk*, thirty times. After every one she says it out loud. She says "How do you do?"`);$.pay(80);$.find()}}]);
// ---------- forty coats ----------
S3.side('coats','Forty Coats',['a3-mile'],[
 {f:'fc-1',id:'eight',at:['arrivals',22,3,'Somebody\'s breathing, behind the curtain'],who:[['eight',23,2,-1]],text:'There are forty order guards hiding in a sick bay on Arrivals. They\'ve taken off their coats, and they haven\'t got anything else to put on.',run:async $=>{await tell($,`There are forty people behind that curtain. They're in their undershirts.
   The first one up is the one who had an 8 on his collar. He has the collar in his hand.
   eight: Please don't shout. We've resigned.
   eight: We didn't know how you do it. There isn't a form. So we took them off, and we folded them up, and then we didn't have any clothes.
   There's a heap of gray coats by the wall. They've been folded beautifully.`);
   const a=await choose($,'If they go out there in gray, then the crowd will have them. If they go back, then the captain will.',{cass:['"Attention," says Cass. Then he thinks about it. "No. Sit down."',`cass: I did two years on my own on a rock because of a coat like that. I thought it was the coat that was doing it.
     cass: Which of you's hurt somebody?
     Then a hand goes up at the back. It's a boy with big ears. It has a 31 on the cuff.
     cass: Thank you. That's the worst bit over. It isn't, but it's what they told me.`,{if:crew($,'cass'),set:'fc-owned',lean:'h1',like:['cass',4]}],
    hurt:['"Which one of you hit the boy with the stick?"',`Nobody'd told them you knew. It was only that there's always one.
     A lad at the back puts his hand up. He's got big ears. There's a 31 on his cuff.
     "He had a bin," he says. "I thought… He was only holding it."`,{set:'fc-owned',lean:'h2',like:['juno',2]}],
    hide:['"Get in the soup queue. Look hungry. Nobody\'ll know."',`eight: We *are* hungry.
     You can see it working. Then the lad at the back says, quietly, that somebody'd know. He would.
     He's got big ears, and a 31 on his cuff. "I hit somebody," he says. "He was only little."`,{lean:'w1',like:['neve',2]}]})}},
 {f:'fc-2',id:'mrsk',at:['long',4,7,'A woman, and a boy with a bandage'],who:[['mrsk',4,8,2.8],['joss',5,8,-2.8]],text:'Joss Kettridge got a broken arm, three Thursdays ago. He\'d like to see the one who did it. His mother isn\'t so sure.',run:async $=>{await tell($,`He's about twelve. He's got his arm in a sling, and it's been signed by everybody on the Parade.
   mrsk: Three Thursdays ago. He'd gone out to fetch the bin back in. It was our bin.
   mrsk: I had it all worked out, what I'd do. I'd got as far as the knife drawer. And then I thought, he'll be somebody's. He'll be some poor woman's. That didn't help. I just had to shut the drawer.`);
   await choose($,'"I know where he is," you say.',{meet:['"He\'d like to say something to you. You don\'t have to let him."',`mrsk: What, *sorry*?
     mrsk: He can say it to Joss. I'll be standing there. I want him to see me standing there.
     joss: Can he sign it?`,{set:'fc-meet',lean:'h1',like:['moru',3]}],
    law:['"He ought to answer for it. Properly. In front of somebody."',`mrsk: Who? There isn't anybody. That's been the whole trouble.
     mrsk: …There's going to be, though, isn't there? That's what you're here about.
     The day, and the time, and what the bin looked like. She gets the boy to sign it. It takes him a minute, with his left.
     mrsk: You give that to whoever turns out to be in charge. I can wait. I'm good at it now.`,{set:'fc-law',lean:'s1',like:['cass',2]}],
    joss:['Ask Joss what he wants.',`joss: I want to know why he looked so scared. I was the one with the bin.
     His mother shuts her eyes.
     joss: And I want the bin back.`,{set:'fc-meet',lean:'p1',like:['juno',3]}]})}},
 {f:'fc-c',id:'ordcap',at:['arrivals',21,4,'An officer, reading out numbers'],who:[['ordcap',21,5,2.6],['eight',23,2,-1]],text:$=>f($,'fc-house')?'The order guard came for their deserters. Caldis took all forty of them into his household, on the spot. It\'s an old form of words, and it can\'t be unsaid.':f($,'fc-gave')?'The order guard came for their deserters. They went away with one of them, the boy with the big ears. He walked over by himself.':'The order guard came for their deserters. They went away without any.',run:async $=>{await tell($,`There's an officer in front of the curtain, in a clean gray coat. He has a dozen men behind him, and a list.
   ordcap: Four to forty-three. You've got until I've finished reading.
   ordcap: Four.
   Nobody moves. You can hear them not moving.
   ordcap: Five.
   He isn't a shouter. He sounds like a man reading out a bus timetable.
   The boy with the big ears has got up. There's nothing on his feet.
   "I'm thirty-one," he says. "It was my idea. You can have me, and leave the rest."
   eight: It wasn't his idea. It wasn't anybody's. We just stopped.`);
   const a=await choose($,'The officer\'s looking at the boy. Then he looks at you, to see if you\'re going to be any trouble.',{stand:['Go and stand next to the boy.',`ordcap: Oh, dear.
     He folds up the list. He puts it away, and he does up the pocket.`],
     house:crew($,'caldis')&&['Caldis has straightened his collar. "One moment," he says.',`caldis: Captain, you appear to be reading out my household.
     ordcap: Your what?
     caldis: I took them on this morning. All forty. "Bread, and a roof, and no hand laid on them." It's a very old form of words. There. I've said it now, in front of witnesses, and it can't be taken back. My family has been trying to take back one of those for three hundred years.
     ordcap: You're the prince of nothing.
     caldis: Quite so. And here they all are, in it.
     The officer looks at his list. There isn't a column for that.
     ordcap: You'd have to feed them.
     caldis: Yes. I expect somebody will show me how.
     He counts his men. He counts the witnesses. After a while he writes something down, and it's a short word, and they go.
     caldis: I've just adopted forty people. I hadn't even had a drink.
     eight: What do we call you, sir?
     caldis: Late, generally.`,{set:'fc-house',lean:'m1',like:['caldis',4]}],
     give:['"He broke a child\'s arm. Let him go with them."',`Nobody stops him. He walks across by himself. He's shaking, and he's trying to do it in step.
     ordcap: That's one.
     He looks at the curtain for some time. There are a lot of feet under it.
     ordcap: I make it one. I can't seem to find the others.
     When they've gone, Corporal Toft sits down on the floor. He's holding a collar with a 31 on it.`,{set:'fc-gave',lean:'s2',like:['juno',-2]}]});
   if(a.id==='stand'){const stood=await battle($,[['enforcer',17,5,'Masked Order Captain'],['trooper',16,3,'Masked Order Guard 1'],['trooper',16,8,'Masked Order Guard 2'],['gunner',13,6,'Masked Marksman'],['spotter',14,9,'Masked Spotter']],{scale:.8,fall:{set:'fc-gave',text:`You wake up on one of the cots. There are thirty-nine people round it.
     eight: He went with them. He said that it was only one of him.
     He's holding a collar with a 31 on it.`},goal:{type:'leader',text:'Put the officer down, and the rest will go home.'}});
    if(stood){$.set('fc-stood');await tell($,`They pick him up between them. One of them's left his hat. He looks at the curtain, and he looks at the hat, and then he goes in behind it and sits down with the others.
     eight: Forty-one.`)}}}},
 {f:'fc-3',id:'tea4',at:['arrivals',22,10,'A bath, full of something brown'],wait:$=>f($,'a3-page'),who:[['eight',23,10,-1.5],['mrsk',20,10,1.5],['joss',21,9,1]],text:'Forty gray coats went into a bath of cold tea. They\'ve come out brown. Nobody can say who\'s wearing them.',run:async $=>{await tell($,`Wilf had found eleven weeks of cold tea, in every cup in the Resident's house. It's now in a bath, in the middle of Arrivals, and there are forty coats in it.
   They go in gray. They come out the color of a good strong cup.
   ${f($,'an-gone')?`moru!: It is a good brown. Brother Anselm was wearing it. It is not showing the soup.`:`anselm: It is an excellent brown. We wore it for eight hundred years. It does not show the soup.`}
   eight: They look like coats. Just coats.`,f($,'fc-house')&&`There's a bit of gold thread sewn inside every collar. It came out of Caldis's cuff. He's got hardly any cuff left.`,f($,'fc-gave')&&`The boy with the big ears is back. They let him out when they let out everybody else. He has a black eye, and he won't say who gave it to him.`);
   if(f($,'fc-meet'))await tell($,`Somebody's standing in front of him, and comes up to about his belt.
     joss: You're thirty-one.
     It takes him three goes to start. He says he hears it, at night. He means the arm.
     joss: It made a noise like a biscuit.
     Nobody breathes.
     joss: Can you do a horse? Everybody's just put their name.
     He does him a horse that goes right round to the elbow, and she doesn't say anything at all. But after a bit, she hands him a towel.`);
   else await tell($,`mrsk: I've given in my paper. There's a lady called Pruett, and she's put it in a tray. She says it's the first one ever in that tray.
     The lad with the big ears has signed it as well. He's put his real name under it, and where he'll be. He's called Colin.
     mrsk: I still want it done right. But I'm glad he's called something.`);
   await choose($,'There are forty wet brown coats on a line, between two flags.',{post:['"The air\'s on half. The lamps need watching. Does anybody here know how to stand in a corridor all night?"',`eight: Yes. We know that one.
     Nobody gives an order. By supper there's a man in a damp brown coat at every air hatch on Arrivals. He isn't guarding it. He's just telling people when it's low.`,{set:'fc-watch',lean:'d1',like:['cass',4]}],home:['"Go home."',`eight: Just like that?
     tomas: That's how it's done, son. You go in, and you say, "What's for tea?" You work up to the rest.
     There's one left on it. Somebody's sewn an 8 inside the collar, where it won't show.`,{set:'fc-home',lean:'m1',like:['tomas',3]}]});$.pay(90);$.stand('protectorate',1)}}]);
// ---------- the pot ----------
S3.side('pot','Not Since My Grandmother',['a3-mile'],[
 {f:'so4-1',id:'soon',at:['long',31,3,'Steam. There isn\'t supposed to be any steam'],who:[['soon',31,1,0]],text:'Auntie Soon\'s pot has been on the boil for sixty-one years. A flame eats air, so flames aren\'t allowed.',run:async $=>{await tell($,`It's the only shop on the Parade that's open. It's got a red lamp, and six stools, and a pot that you could take a bath in.
   soon: Sit, sit. You're letting the smell out.
   soon: My grandmother lit that. She came up on the second boat, with a chicken and a bad temper. It's never been off. Every night I put in what I take out. There's some of her still in there, somewhere. Not *literally*.
   There are two notes nailed to the counter. ALL OPEN FLAME TO CEASE. BY ORDER.
   soon: They say it's burning fourteen people's air. I did the sum. They're right. It *is* fourteen.
   She hasn't lit the sign outside. She's been feeding people through the back door.`);
   await choose($,'She\'s got her hand on the gas tap. She\'s had it there for a week.',{heat:['"It doesn\'t need a flame. It needs to be hot."',`tomas: There's a coolant main under this street. It's the only thing on the whole ring that's *too* hot. They've been throwing it away.
     tomas!: If somebody could get down there and let me have forty feet of pipe…
     soon: Would it boil?
     tomas: It'd boil an ox.`,{like:['tomas',3]}],
    eat:['"One bowl first."',`It's got everything in it. It's got sixty-one years in it. Caldis has put down his spoon, and he's looking at the wall.
     caldis: I should like to be buried in that.
     juno: Tomas, there's a hot pipe under this road, isn't there? There's *got* to be. What does a pot care what's under it?`,{like:['caldis',2]}],
    law:['"Fourteen people, Auntie."',`soon: I know. I know how many it is. I've been picking them out, in the queue. I think, is it you? Is it you?
     She turns the tap. She can't do the last bit.
     tomas: Don't. Not yet. Give me an hour, and that main under the street.`,{lean:'s1',like:['cass',2]}]})}},
 {f:'so4-2',id:'main4',at:['spine',17,8,'A fat red pipe that hisses at you'],wait:$=>f($,'a3-crack'),text:'You ran forty feet of pipe from the coolant main, up through a shop floor. It\'s the warmest pipe on Secunda.',run:async $=>{await tell($,`Someone's painted DON'T on the wheel. Somebody else has painted WHY NOT.
   tomas: It's a tee, that's all. We cut in, we clap on the tee, and we run it up through that hatch. You've got about nine seconds when it's open. After that, it'll take your eyebrows.`);
   const a=await choose($,'He\'s holding out the tee. He\'s got the wrench in his teeth.',{fit:['Do it in nine seconds.','',{skill:'systems',dc:20,win:`One, two, cut. Three, four, five. It's on. It's *on*. Tomas's hand comes down on top of yours, and the two of you go round with it.
     tomas: I'd have had you as an apprentice.`,lose:`When it clears, the tee's on, and nobody can find Tomas's eyebrows.
     tomas: They grow back. They've done it before.`,won:'so4-neat'}],moru:['"Moru. Could you hold this shut?"',`She puts her palm over the end of it.
     moru: It is only the size of a goat.
     It takes Tomas twelve seconds, because he keeps looking at her hand.`,{if:crew($,'moru'),set:'so4-neat',like:['moru',2]}]});
   await tell($,`There's a gurgle. It goes off up the hatch.`)}},
 {f:'so4-3',id:'soon',at:['long',31,3,'A red lamp, lit'],who:[['soon',31,1,0],['queue',29,3,1.5],['eight',33,3,-1.5]],text:'The pot never went off the boil. She says it\'s got a bit of you in it now. Not literally.',run:async $=>{await tell($,`soon: Watch.
   She turns off the gas, all of it, with a small blue *pop*.
   You can hear the whole shop listening.
   It goes on bubbling.
   soon: Well, Nan. There you are. It wasn't the fire. It was only the pot.
   She turns on the lamp outside. All the way up the Parade, people are putting their heads out of doors.`);
   await choose($,'She\'s filling a jar. She\'s doing it with a small ladle.',{jar:['"Is that for us?"',`soon: It's the start of one. You top it up. You never let it get cold, and you never let it get empty.
     soon: You're going a long way. Somebody'll be hungry when you get there. They always are.
     Moru takes it. She puts it inside her coat, next to the bell.`,{set:'pot-jar',like:['moru',3]}],
    share:['"There are eleven thousand people in that corridor who haven\'t had anything hot since the autumn."',`soon: Then what are you standing there for? Bowls!
     She pushes it at you without looking.
     soon: For wherever you end up. You *top it up*. You hear me? It's not a souvenir.`,{set:['pot-jar','so4-all'],lean:'p2',like:['juno',3]}]});$.rest(true);$.pay(40)}}]);
// ---------- five fleets, one quintet ----------
S3.side('quintet','Until the Last Page',['a3-voices'],[
 {f:'qt-1',id:'celli',at:['dark',20,8,'Ottilie, turning over a page'],who:[['celli',21,8,-1.5]],text:'The Secunda Quintet were on the last page when the lights went out. There were five of them. They\'re in five different fleets now.',run:async $=>{await tell($,`celli: We were playing *here*. In that window. It was Founders' Night. There were cakes.
   celli: We'd got to the last page. There's a tune, and it goes all the way through, and everybody's had it but me. And I'd just put my bow up. And she turned the lights off.
   She's still got the music. There's a ring on it, from a cup.
   celli: And then everybody had to be *on a side*. Halvor went to the fleet. Keir's put on a green coat. Petra's got a job with that woman who's bought all the sandwiches. And I don't know where Josune is, and she's six foot one, and she has a double bass.
   celli: I just want to know how it *ends*. It's been eleven weeks. I hear it when I'm washing up.`);
   await choose($,'She\'s not looking at you. She\'s looking at four empty chairs in a hat shop window.',{get:['"We\'ll go and get them."',`celli: They won't come. They'd have to stand next to one another.
     caldis: Madam, I've sung with a man whom I'd shot. It was a perfectly good duet.`,{like:['caldis',3]}],
    alone:['"You could play your part. On your own."',`She does. It's four notes, and a long gap, and then four notes.
     juno: …Yeah. All right. We'll go and get them.`,{like:['juno',2]}]})}},
 {f:'qt-2',goal:'Find the other four of the Secunda Quintet. They\'re in four different fleets.',need:4,text:'There\'s a fiddle, a fiddle, a viola and a bass. None of them will look at the others. They\'ve all brought their music.',parts:[
  {f:'qq-hal',at:['arrivals',19,8,'A bosun, with something behind his back'],who:[['bosun',19,9,2.8]],run:async $=>{await tell($,`bosun: It's not mine. I'm holding it for a friend.
     It's a violin case. There's a rifle in it.
     bosun: There wasn't room for both, sir. They did a kit inspection.
     bosun: First fiddle. Twenty-six years. I'm told that I'm quite a good shot, too. It's the same sort of thing. You have to breathe out.`);await choose($,'He\'s looking at the rifle as if it had been rude to him.',{swap:['"Swap them back."',`He does it there, on the dock, with his hands shaking. In the end, he stands it in the umbrella stand.`,{lean:'p1',like:['cass',1]}],hour:['"You\'re off watch in an hour. I asked."',`bosun: …Am I?
       But there's a commander on the next ramp who's been listening. He's looking hard at the ceiling. He holds up one finger.`,{lean:'w1',like:['neve',1]}]})}},
  {f:'qq-keir',at:['long',33,9,'A boy in a green coat, humming'],who:[['keir',33,10,3]],run:async $=>{await tell($,`keir: I'm not in it anymore. I'm in Landfall.
     keir: Halvor said we ought to keep the ring together. I said, together for *who?* My gran was on Corrigan. He said I was a child. I'm twenty-six! And I threw his rosin off the balcony.
     keir: It was good rosin.`);await choose($,'He\'s humming again. You don\'t think he knows.',{true:['"You weren\'t wrong about Corrigan."',`keir: No. I wasn't.

       keir: …He wasn't wrong either. That's what's so *annoying*. All right. But I'm keeping the coat on.`,{lean:'h1',like:['neve',2]}],part:['"What does the viola do on the last page?"',`keir: Oh, it's lovely, it goes *under* everybody. It just holds on to the one note, and they all sort of… lean on it.
       Keir's heard himself. He puts his head in his hands.
       keir: I'll get my case.`,{like:['juno',1]}]})}},
  {f:'qq-petra',at:['long',18,11,'Petra Dunn, counting sandwiches'],who:[['petra',17,11,1.5]],run:async $=>{await tell($,`petra: Ninety-four. Ninety-five. She has me do it hourly.
     petra: She pays. I've got two little ones, and she *pays*. I'm not proud of it. I was second fiddle. You do get used to not being asked.
     She has a callus, under her chin. She keeps touching it.`);await choose($,'Maddox is watching you, from the window.',{ask:['"Maddox! Can we borrow your clerk?"',`drayman!: By the hour or by the day?
       "By the page."`,{lean:'h1',like:['juno',2]}],five:['"We\'re not asking second fiddle. We\'re asking Petra."',`petra: You'll want the tempo from me, you know. Halvor rushes. He's always rushed. Nobody's ever *told* him.`,{lean:'p1',like:['moru',2]}]})}},
  {f:'qq-jos',at:['meadow',24,4,'A tree that\'s got a double bass behind it'],who:[['josune',25,4,-1.5]],run:async $=>{await tell($,`She's six foot one. She's standing behind a tree that's about as wide as a broom.
     josune: Nobody's here.
     josune: They all asked me. Every one of them. "Whose side are you on, Jos?" I play the *bass*. I'm on the side of there being a floor.
     josune: So I said I'd just go and get my bow, and I went out of the window, with this. I've been up here for eleven weeks. I've been playing it to the trees. They don't clap, but they don't ask.`);await choose($,'A duck\'s come and sat on her foot.',{floor:['"They\'ve had no floor since you left."',`She thinks about that. She picks up the bass.
       josune: Is Keir still cross about the rosin?`,{like:['tomas',2]}],duck:['"Bring the duck."',`josune: Can I?
       It's too late now.`,{set:'qt-duck',lean:'m1',like:['neve',2]}]})}}]},
 {f:'qt-3',id:'celli',at:['long',27,8,'Five chairs, on the bandstand'],who:[['celli',28,8,-1.5],['bosun',27,6,.4],['petra',29,6,-.4],['keir',30,7,-1],['josune',30,9,-2]],text:'It ends quietly. All five of them stop at the same time, and nobody\'s told them to.',run:async $=>{await tell($,`The quintet's put its chairs as far apart as they'll go. There are people from every fleet round the bandstand, with their arms folded.
   bosun: She can't come in like that. Not in that coat.
   keir: You can't come in at all. You haven't got a *G string*.
   petra: From the last page, please. In three.
   petra: I *said*, in three.`);
   await choose($,'She\'s got her bow up. They all have. Nobody\'s moving.',{count:['Count them in. "One. Two."',`But somebody has to be the one who says "three", and it can't be any of them.`,{lean:'d1',like:['cass',2]}],
    hum:['Hum it.',`It's only four notes. You've got them slightly wrong.
     Five people wince, all at once. It's the first thing they've agreed about since the summer.`,{like:['caldis',3]}],
    wait:['Say nothing. Wait.',`It gets quiet. You can hear the ring turning.
     And then there's a sort of a hum, low down. Josune's shut her eyes.
     One after another, they step onto it.`,{lean:'p1',like:['moru',3]}]});
   $.ui.mood?.('quintet');await tell($,`It's a small tune. It goes from the one to the other. The fiddles have it, and then the boy in the green coat. And then they all get out of the way, and there's a gap, and Ottilie puts her bow down on the string.
   She's waited eleven weeks.
   Somebody from Dray's got his hat off.
   All five of them stop at the same time.`,f($,'qt-duck')&&`The duck says something. It's in the right key.`,`celli: *Oh*. That's how it goes.
   Nobody claps, for ages. You don't, when it's somebody else's kitchen.
   bosun: I didn't rush.`);$.set('qt-done');$.pay(90);$.find();$.stand('landfall',1);$.stand('protectorate',1)}}]);
// ---------- until countermanded ----------
S3.side('carryon','Until Countermanded',['a3-page'],[
 {f:'uc-1',id:'maren',at:['residence',12,4,'Maren, holding a piece of paper'],who:[['maren',13,2,-.6]],text:'Slade ran out of the back door last night. There was a new order this morning. It had his name on it.',run:async $=>{await tell($,`She's been washing up. She has a piece of paper in one hand, and she's holding it by the corner.
   maren: This came at six. It's an order. It says that the ration's going down to two.
   maren: They come at six every morning. I used to hear the bell go. I thought, what a hard worker.
   It's got Slade's signature at the bottom. It's a good one. It's exactly the same as the one above it, and the one above that.`);
   await choose($,'She\'s got them all out, on the kitchen table. There are seventy-seven.',{who:['"He can\'t have signed all of these."',`maren: No. Miss Hart lent him something. In the second week. She said that it'd save him the mornings. You tell it what you want, and it *carries on*.
     maren: I heard him, through the floor. He said, "The same again, please." I didn't know who he was talking to.`,{like:['ledger',2]}],
    blame:['"Did anybody ever read one?"',`maren: I had them for the crossword. On the back.
     She sits down.
     maren: There's a machine. It's in the room under the Lane Hall. I've walked past that door every day.`,{lean:'h1',set:'uc-nine',like:['juno',2]}]})}},
 {f:'uc-2',id:'sched',at:['lanes',18,18,'A small room, and it\'s clicking'],text:'It was a machine from Meliora. It had been told to carry on, so it carried on.',run:async $=>{await tell($,`It's about the size of a wardrobe. There's a slot at the front, and a roll of paper, and a rubber stamp on a little brass arm.
   *Click. Click. Thump.*
   sched: Good morning. I have you down for nine o'clock. You are early. How nice.
   sched: I am the Scheduler. I was asked for the same again. I have been doing the same again. Where it did not work, I have done it slightly more.
   There's a list. It goes right down onto the floor. The last thing on it says, ${f($,'a3-coup')?`*CUT FINAL LANE*. It's got a line through it, and under that it says, *TRY AGAIN*.`:`*CUT FINAL LANE. AFTER THE VOTE. WHOEVER IS IN CHARGE.*`}
   ledger!: May I ask who authorized that?
   sched: Nobody has said not to.`);
   const a=await choose($,'The little brass arm\'s going up and down. You can hear boots on the stairs. It\'s sent for somebody.',{ledger:['Ledger draws up a chair.',`ledger!: I also was told to carry on. I did it for sixteen years. I counted seeds. I knew that something was wrong with the figures. I thought it was not my place.
     sched: And was it your place?
     ledger: It turned out that there was nobody else in the room.
     The arm stays up. You've never heard anything think as loudly as that.
     sched: I have sent thirty people a day… I have them here. I have been *neat*. Would you like to see?
     ledger: Yes. I think that somebody should. Then we shall stop.`,{if:aboard($,'ledger'),set:['uc-stop','uc-kind'],lean:'m1',like:['ledger',5]}],
    hack:['Get into it, and take its name off everything.','',{skill:'systems',dc:20,hack:4,win:`You go in through the slot where the paper comes out. It's as tidy as a sock drawer in there. There's a box marked WHO SAYS SO, and it's empty. It's always been empty.
     You put something in it. The arm stops.`,lose:`It lets you all the way in. Then it shuts the drawer on your fingers.
     sched: I am so sorry. You are not on the list.`,won:'uc-stop'}],
    break:['Pull off the arm.',`It comes away with a small *tunk*. It goes on trying to stamp things, in your hand.
     sched: Oh. That was mine.
     sched: I shall have to do them verbally.`,{lean:'s1',like:['juno',1]}]});
   await battle($,[['enforcer',22,17,'Masked Sergeant'],['trooper',23,18,'Masked Guard 1'],['trooper',21,19,'Masked Guard 2'],['gunner',24,17,'Masked Marksman'],['drone',20,17,'Order Drone 1'],['drone',23,19,'Order Drone 2'],['mender',24,19,'Masked Medic']],{scale:f($,'uc-stop')?.6:.7,goal:{type:"alarm",who_:"Masked Guard 1",text:"One of them’s got a hand on the alarm. Stop it going off."}},`You wake up with a slip of paper on your chest. It says YOU HAVE BEEN DEFEATED. PLEASE TRY AGAIN AT 9:15.`);
   await tell($,`sched: I have a gap at nine-thirty.
   There's one more slip in the roller, and it hasn't been stamped yet. It's blank.`);
   await choose($,'It\'s waiting. "One final order," it says. "What would you like it to say?"',{ask:['"ASK SOMEBODY."',`*Click. Click.* It stamps it gently.
     sched: Ask whom?
     "Whoever's there," you say.
     You can hear it going out, down all those corridors. Then there's a sound that you can't place. It's a great many people, talking.`,{set:'uc-ask',lean:'p2',like:['moru',3]}],
    home:['"EVERYBODY GO HOME."',`*Click. Click. Thump.*
     Half of them do. You hear the lockers going, and the boots, and a voice saying, "Is that *it?*" The other half stand there, wondering who's going to lock up.`,{set:'uc-home',lean:'m2',like:['tomas',2]}],
    sorry:['"SORRY. THAT WAS NOBODY. IT WON\'T HAPPEN AGAIN."',`*Click. Click. Thump.*
     Maren reads it, on the kitchen counter, with a fork in her hand. She gets a pin, and she puts it up on the wall by the kettle, where she'll have to look at it.`,{set:'uc-sorry',lean:'h2',like:['caldis',2]}],
    off:['Say nothing. Turn it off.',`There's a switch round the back. It's got a bit of tape over it, and somebody's written DO NOT.
     *Click.*
     It's the first time in eleven weeks that it's been quiet in there.`,{set:'uc-off',like:['cass',2]}]});$.set('uc-stop');$.pay(110);$.find()}}]);
// ---------- somebody to talk to ----------
const T=(...a)=>S3.talk(...a);
T('arrivals','nurse4',19,3,2.6,'A nurse, asleep on her feet','a3-land',chat('xnu4',`nurse4: Mm? Next. Sit down. Where does it… Oh. You're standing up. *I'm* standing up.`,`nurse4: It's all chests. It's half air, and it goes for the chest. I tell them, breathe through your nose, and think about somebody you like.`,`nurse4: There was a man who came in with nothing wrong with him at all. He just wanted to be asked. I asked him everything I could think of.`));
T('arrivals','gran4',5,13,.6,'A small old lady, with a large suitcase','a3-land',chat('xgr4',`gran4: I'm not going anywhere, dear. I just like to have it with me.`,`gran4: It's plates. It's my good plates. Everybody laughed at me. And who was it who had four thousand people round for supper on Sunday?`,`gran4: I've had four of them broken. I've never been so pleased.`));
T('arrivals','billy',16,10,1,'A boy with a spoon',$=>any($,'way-gave','way-tow'),$=>tell($,$.next('xbil',[`billy: It's *you!* It's the *Spare Berth!* I was the one on the radio! I was the spoon!
   He shows you the spoon.
   billy: We've got a proper scrubber now. It's a Number Six. I'm allowed to breathe on *all* of the numbers.`,`billy: The skipper's in the soup queue. She's not having any. She's telling them where to stand.
   billy: She stopped for a boat on Friday. We hadn't got anything. She said that wasn't the *point*.`,`billy: Do you want to hold it? You can hold it. That's the actual spoon.`])));
T('arrivals','sweep',14,12,-1.4,'A man with a broom',['a3-soup'],chat('xsw4',`sweep: They take the lights off, and they take the heat off. Nobody's said anything to me about the *floor*.`,`sweep: I find things. I found a wedding ring, on Friday. I stood on the table, and I shouted. Nine people came. It fitted the ninth.`,`sweep: You learn a lot about a person from what's under their bench. It's mostly crumbs. That's good. When it stops being crumbs, I tell the brother.`));
T('long','stampb',10,8,1.4,'A boy who used to do the stamps',['po-mel','!a3-coup'],$=>tell($,$.next('xst4',[`stampb: I did two hundred a day. She said I had a neat hand.
   stampb: I never read them. You don't, do you? And then you were talking to her, and I looked down at the one I was doing. It said "NO". They all said "NO". I'd thought it was just the shape of the stamp.`,`stampb: I've got a job with the soup. I'm on spoons. If you do a spoon wrong, somebody *tells* you.`,`stampb: I went past her table. She said, "Good morning, dear." She meant it. She always means it. That's what I can't get to go away.`])));
T('long','soldl',34,8,-1.2,'A Landfall girl, in somebody else\'s boots',['a3-mile','!a3-coup'],chat('xso4',`soldl: They were Ned's. He got a cough. He said, "You have them, they've got good heels." So I've got to give them *back*, haven't I?`,`soldl: I'm from Aster Deep. There's nine of us left. We got a letter from this place, once. It said we'd been *rounded down*.`,`soldl: The captain never sleeps. He goes round and puts blankets on us. He thinks we don't know it's him.`));
T('long','soon',31,1,0,'Auntie Soon, noodles',['so4-3'],$=>{$.rest(true);return tell($,$.next('xsn4',[`soon: Sit. Eat. You look like a coat on a hook.
   soon: I had two of them in, last night. One was from Dray, and one was from the fleet. There was the one stool left. They *shared* it. I've never seen two people eat so sideways.`,`soon: It tastes the same. I was up all night, tasting it. I wanted it to be a bit worse. You'd like to think you'd done something brave.`]))});
T('meadow','garden',9,12,1.2,'The gardener, and a donkey',['a3-school'],chat('xga4',`garden: They told me it was a school for gifted children. I thought, well, they *are* very good at sitting still.`,`garden: This is Humphrey. He's not on the inventory. If anybody asks, he's a shrub.`,`garden: One of the little ones asked me what the fence was for. I said, "It's to keep the ponies in." And she said, "We haven't got a gate, either." I've been thinking of doing something about that fence.`));
T('lanes','kidr',10,5,.6,'A girl who used to be on a pony',['a3-coup'],$=>tell($,f($,'nm-oi')?`kidr: I'm still "Oi." I've had some good offers.
   kidr: Which one's yours? Which light?
   It's a small brass ball, a good way out. She puts her finger on it, to see if it's warm.`:`kidr: I came to see everywhere. Is that all of it?
   you: You’ve done the hard bit. This is only the bit with lines to it.
   kidr: *Good.*`));
// Everybody’s heard of the pot by the time you’ve got to Chicago
export const jar=$=>f($,'pot-jar');
