// Act 2, Brendan’s Rest: an island with a door in it, and somebody who has been holding that door for sixty years.
import {World,tell,choose,chat,crew,aboard} from './kit.js';
import {join,must} from './perpetua.js';import {port} from './leave.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
export const B=new World('rest',$=>f($,'br')&&port($.S)==='br');
B.cast({moru:['Moru Keeps-the-Door','moru'],ita:['Mother Ita','ita'],fintan:['Brother Fintan','fintan'],oonagh:['Sister Oonagh','oonagh'],cuddy:['Brother Cuddy','cuddy'],vance:['Dr. Vance, Secunda Health','vance'],colm:['Colm, who has the boat','colm'],ros:['Captain Rosalind Tovar','ros'],aber:['Mr. Abernathy','aber'],pilar:['Pilar','pilar'],bo:['Bo, aged six','bo'],ilune:['Ilune','ilune'],masked2:['One of the masked','masked'],holiday:['Brother Anselm','anselm'],amity:['The log of the Amity',null],cordon:['The cordon',null],bell:['A bell',null],tovarm:['A man on a stretcher','tovarm'],nurse:['A nurse in blue','nurse2'],bailie:['A man with a writ','bailiff']});
const D=(...a)=>B.door(...a);
D('ship','stair',20,2,'Down to Brendan\'s Rest',[1,9],'br-call');D('stair','ship',0,9,'Your ship',[20,2]);
D('stair','door',13,1,'Up the Stair',[10,15],'br-land',$=>tell($,`There are two hundred steps, and there are people sitting on most of them. They've got numbers.
  colm: You'll want to talk to me first. It's not a rule. It's just that I'm lonely.`));D('door','stair',10,16,'Down the Stair',[13,2]);
D('door','cloister',19,1,'In through the Door',[12,13],'br-door',$=>tell($,`You've never seen a bigger door. It's as high as a ship, and it's round at the corners, and it's standing wide open.
  There's somebody sitting in front of it.`));D('cloister','door',12,14,'Out through the Door',[19,2]);
D('door','stones',29,7,'The Field of Bells',[1,7],'br-door');D('stones','door',0,7,'Back to the Door',[28,7]);
D('door','orchard',29,11,'The Orchard',[1,6],'br-door');D('orchard','door',0,6,'Back to the Door',[28,11]);
D('orchard','cells',13,14,'The path to the headland',[1,6],'br-door');D('cells','orchard',0,6,'Back to the Orchard',[13,13]);
D('cloister','refectory',0,7,'The Kitchen',[24,9],'br-door');D('refectory','cloister',25,9,'The Cloister',[1,7]);
D('cloister','wards',23,7,'The Long Ward',[1,6],'br-door');D('wards','cloister',0,6,'The Cloister',[22,7]);
D('cloister','library',5,0,'The Scriptorium',[1,7],'br-door');D('library','cloister',0,7,'The Cloister',[5,1]);
D('library','undercroft',24,7,'A stair, behind a bookcase',[1,6],'br-gray0',$=>tell($,`A draft's coming from behind the bookcase. It smells of iron, and of a very long time ago.
  It isn't locked. Nothing is. There's just a card. "PLEASE ASK MORU."`));D('undercroft','library',0,6,'Up into the light',[23,7]);
D('stair','causeway',13,15,'The Causeway, at low water',[1,6],'br-under',$=>tell($,`Under twelve feet of sea, there's a sign. "WAIT."`));D('causeway','stair',0,6,'Back to the Stair',[12,15]);
D('ship','plague',19,3,'Across to the Second Wind',[1,7],$=>f($,'br-hail')&&!f($,'br-cause'));D('plague','ship',0,7,'Your ship',[20,2],'!br-cause');
D('causeway','plague',37,7,'The Second Wind, on the sand',[1,7],'br-cause');D('plague','causeway',0,7,'Out onto the sand',[36,7],'br-cause');

// ---------- one: who's hungry? ----------
B.chapter({f:'br-call',at:['ship',22,7,'A bell, on the radio'],goal:'There\'s a bell ringing on the radio. It\'s been ringing every hour, for two hundred years.',run:async $=>{
  await tell($,`bell: *Dong.*
   That's all. There's no station. There's no call sign. There's one bell, and then there's an hour of nothing, and then there's another.
   ledger: It is on every chart. "If lost, listen for the bell." It was put there for the first ships, and nobody has ever thought of a reason to stop.
   juno: Who rings it?
   ledger: Somebody has to get up. I have always found that remarkable.`);
  await tell($,`After the bell there's a voice: a warm one, and a bit too near the microphone.
   holiday: Hello? Is this the button? This is Anselm. From Kestrel. I am on my holidays. If that is Captain, then come to dinner! And if you have any socks, please bring them, there are eleven hundred people, and it is forty beds.
   holiday: Four hundred beds. I am sorry. I have not slept. It is a very nice holiday.`);
  await choose($,'Outside, there\'s a little green world, with a great deal of gray sea on it. It\'s raining. It looks as if it had been raining since the beginning, and was enjoying it.',{letter:['"The mark on the letter. It\'s theirs."',`ledger: A ship, with a cross on the sail. Yes. If there is a key to it, then it is here. I believe that somebody has been keeping it for us.`],
    socks:['"Has anybody got any spare socks?"',`There's a scuffle. By the time that you've landed, there's a sack of them. Some of them have been darned by Tomas. Caldis has put in one very fine silk one, and won't say where its friend is.`,{set:'br-socks',like:['tomas',1]}],
    who:['"Who are these people?"',`cass: They're monks, sir. And nuns. They're the ones who take you when nobody else will. We used to send them our… We'd send them the ones that we couldn't mend.
     cass: They never once sent anybody back.`]})}},
{f:'br-land',id:'colm',at:['stair',12,8,'A man in a very small boat'],who:[['colm',14,8,-1.5]],goal:'Put down at Brendan\'s Rest.',run:async $=>{
  await tell($,`There are ships all over the water. There are big ones, and there are bits of ones, and there are things that you wouldn't have thought would float. And there's a stair going up out of the sea, and there are people on it, all the way to the top, in blankets.
   Nobody's pushing. Somebody's going up and down with a kettle.
   colm: Are you hungry?`);
  await choose($,'He says it the way that other people say good morning.',{yes:['"Yes."',`colm: Good man yourself.
     He gives you half a loaf out of his coat. It's still warm. It's got a bite out of it.`],no:['"No. We\'re looking for somebody."',`colm: Everyone's looking for somebody. Are you hungry, I said.
     He waits. It turns out that you are.`],you:['"Are you?"',`He stops, with his hand in his coat. He laughs so much that the boat goes round.
     colm: Thirty years I've had this boat, and there's only been one other who asked me that. You'll meet her. She's hard to miss.`,{set:'br-colm',like:['moru',1]}]});
  await tell($,`colm: That's all we ask. "Are you hungry?" We don't ask what's wrong with you, and we don't ask what you've done. You'd be surprised how many of them can't answer it.
   colm: It's the lanes, d'you see. They've shut four more since Sunday. If you're sick now, then there's nowhere to be sick in. So they come here.
   caldis: And how many do you turn away?
   colm: How many do we what?`);
  await tell($,`There's shouting, up on the third landing. There are eight men in good gray coats, and they've got a stretcher, and there's somebody on it who'd rather not be.
   colm: Oh, now. That's not nice. That's Mr. Pell, and he's only just got comfortable.
   bailie: He owes eleven thousand. He can be sick on his own time.
   juno: Hold my bread.`);
  await battle($,[['enforcer',12,4,'Bailiff Chief'],['trooper',9,5,'Bailiff 1'],['trooper',14,6,'Bailiff 2'],['burner',11,7,'Bailiff with a torch'],['mender',20,3,'Bailiff’s Medic'],['spotter',19,5,'Bailiff’s Clerk']],{scale:.9,goal:{type:'guard',ward:['trooper',10,8,'The man on the stretcher','tovarm'],text:'Don\'t let them take the man on the stretcher.'}},`You wake up on the stretcher. The other man's been put on the step, with your coat on him. Somebody's given you a cup of tea.
    colm: They've stopped for a breather. It's a great many stairs.`);
  await tell($,`The people on the stair have moved over, to make room for the ones that you've knocked down. Somebody's putting a blanket on the chief.
   bailie: What are you doing?
   An old woman's looking at his head. "Are you hungry?" she says.
   He's got no idea what to do with his face.`)}},
{f:'br-door',id:'moru',at:['door',14,8,'Somebody very large, sitting in a doorway'],who:[['moru',14,7,0]],goal:'Climb the Stair, and see who\'s at the top.',run:async $=>{
  await tell($,`She's on a stool. You can't see the stool. She's in a coat that comes down to the ground, and it's sewn all over with little brass bells, and not one of them's making a sound.
   Behind her there's a door as high as a ship, and it's open.
   moru: You are late. It is all right. I am keeping it open.
   neve: Late for what?
   moru: Dinner. It is always dinner. There is a great deal of soup, and somebody is always late for it.`);
  await tell($,`moru: I am Moru. I keep the door. It is a very easy job. It is this.
   She does nothing. It takes her a while. She does it beautifully.
   moru: That is all. The hard part is sitting.`);
  await choose($,'There isn\'t a lock on it. There isn\'t a handle. There\'s a hinge as thick as your body, and somebody\'s oiled it, every day, for a very long time.',{shut:['"Does it shut?"',`moru: Yes.
     It's the shortest thing she's said. She's looking at the hinge.
     moru: It is shutting very well. It is a good door.`,{set:'mo-shut'}],
    bells:['"What are the bells for?"',`moru: They are people. I am sitting with them, and then they are going, and I am getting out my needle.
     moru: Two hundred and eleven. This one is snoring. This one is afraid of birds. They are very quiet, today. They are looking at you.`,{set:'mo-bells',like:['moru',1]}],
    hungry:['"Are you hungry?"',`Every one of the bells rings, very faintly, all at once. She's laughing. It hasn't got as far as her face.
     moru: It is sixty years, and I am sitting here, and I am saying it. And today, somebody is saying it to *me*.
     moru: I am starving.`,{set:'mo-hungry',like:['moru',2]}]});
  await tell($,`moru: You are carrying things. Put them on the pegs. Guns there, coats there. If you are carrying something else, that is all right, you may keep it a little longer.
   moru: Mother is wanting to see you. Everybody is wanting to see Mother. So first, you are making yourself useful. We are having eleven hundred and six, and there are beds for four.
   juno: Four hundred?
   moru: You are quick. Good. You can carry.`);$.like('moru',1)}},
{f:'br-full',goal:'Mother Ita will see you when you\'ve made yourselves useful. The ward, the kitchen and the headland could all do with a hand.',parts:[
 {f:'fu-ward',at:['wards',12,6,'A monk, carrying four trays'],who:[['fintan',13,6,-1.5],['nurse',18,7,1]],run:async $=>{await tell($,`It's long, and white, and full of light. There's a bed every six feet, and there's somebody in every bed, and there's somebody on the floor between them. And it's quiet. It isn't the bad sort. It's like a library with soup in it.
    fintan: Mind your f-feet. That's Mrs. Osei. She's asleep. She's n-not dead, we've checked.
    fintan: I'm Fintan. I was a surgeon. In the l-little war, on Pell. I've done everything on that trolley except the brakes.`);
   await choose($,'He\'s got four trays, and there are ten people looking at him.',{trays:['Take three of them.',`fintan: Oh, thank God. I m-mean that. It's a working expression.
      You go down the row. You learn that you've got to look at the person before you look at the soup. The ninth one's got no hands, and he's very funny about it.`,{like:['moru',1]}],
     hurt:['"Who\'s the worst?"','',{skill:'medicine',dc:20,win:`You look. It isn't the one who's moaning. It's the girl by the window, who's being no trouble at all. She's gone gray, right round the mouth.
       fintan: …I walked past her. I've walked past her t-twice.
       He's got her head up, and he's calling for air, and he hasn't stammered once.`,lose:`You look. They all look the worst. You take the nearest, and you hold her cup.
       "You've got awful cold hands," she tells you. She doesn't let go of them.`,won:'fu-girl',like:['tomas',1]}],
     brakes:['"Give me that trolley."',`It's got one bad wheel, and it's had it since before he was born. You take it off, and you put it back on the right way round.
      It goes down the whole length of the ward by itself, without a sound. Everybody claps.`,{like:['tomas',1]}]})}},
 {f:'fu-kitchen',at:['refectory',5,6,'A nun, with a ladle like an oar'],who:[['oonagh',6,5,-.6],['holiday',2,5,1]],run:async $=>{await tell($,`oonagh: You! Can you peel?
    You say you can peel.
    oonagh: Can you peel and listen? Because he doesn't stop.
    Brother Anselm's at the sink, with his sleeves rolled up. He's got suds in his beard. He's so pleased to see you that he drops a pot.
    holiday: Captain! You came! Look at this. Look at it. I am having such a rest!`);
   await choose($,'There\'s a hill of potatoes. It\'s got a chair on top of it. You think that it might be how they get the light bulbs changed.',{peel:['Peel.',`You peel. You peel for an hour and ten minutes. Nobody asks you a single thing about yourself, and at the end of it you find you've told Sister Oonagh about your mother.
      oonagh: That's what they're for. You can't tell a person anything across a desk.`,{like:['moru',1]}],
     socks:['Give Anselm the socks.',`He holds them against his chest. He's got tears in his eyes.
      holiday: There is a man in bed forty, he has one foot, he has been so patient. One moment. I will be one moment!
      He's gone. The tap's still running. Sister Oonagh turns it off with her elbow.
      oonagh: That's the longest he's stood still since he got here.`,{if:f($,'br-socks'),set:'an-socks',like:['tomas',1]}],
     stop:['"Brother. When did you last sit down?"',`holiday: Ah! That is easy. It was on the shuttle.
      oonagh: That was nine days ago.
      She points at a chair, with the ladle. He sits. He's asleep before his back's touched it. She puts a tea towel over him, like a budgerigar.`,{set:'an-sleep',like:['moru',1]}]})}},
 {f:'fu-cells',at:['cells',5,5,'An old man, telling a hole about God'],who:[['cuddy',4,5,1.2]],run:async $=>{await tell($,`They're stone. They're round, and they're about as big as a bathtub, and they've been here for a hundred and fifty years, and the wind goes straight through them.
    cuddy: Shh! She's laying. That's a puffin, that is. She'd no business surviving the trip. I've told her so.
    cuddy: These are for being on your own in. It's very good for you, about once. I've got nine families in them. There's a set of twins in Saint Kevin's. He'd have had a fit.`);
   await choose($,'There\'s a baby crying in the next one, and somebody\'s singing to it in Vashenti.',{stone:['Fill up the gaps. There\'s plenty of moss.',`It takes the afternoon. He shows you: it's a stone, and then it's a bit of moss, and then it's a bad word, and then it's another stone.
      By the time that the light goes, you can put a candle down in Saint Kevin's, and it stands up straight.`,{like:['moru',1]}],
     goats:['"What do they eat?"',`cuddy: Apples. Honey. Whatever Oonagh's got. There was a man here who only ate the weather. He was very holy. He died.
      He gives you an apple. It's small, and it's green, and it's the best one you'll ever have.`],
     bees:['"You\'re the beekeeper. You\'ve got veils on the hook, and you\'re not wearing one."',`cuddy: They're not flying.
      He says it as though he hadn't been going to.
      cuddy: Nine days. They're sat in there with their arms folded. It's April. I've never known it. They don't like the air.`,{set:'fu-bees'}]})}}],run:async $=>{await tell($,`The big bell goes. You feel it in your feet. Everything stops, all over the island, for about as long as it takes to breathe in. And then it all goes on again.
   moru: That is you. Mother is ready. She is in the books.`)}},
{f:'br-mother',id:'ita',at:['library',12,6,'Mother Ita, up a ladder'],who:[['ita',12,8,3.14]],goal:'Mother Ita will see you, in the Scriptorium.',run:async $=>{
  await tell($,`ita: Is that the captain? Hold that.
   A bucket, and a drip.
   She comes down. She's about seventy, and she's built like a tugboat, and she's got a pencil through her hair. She flew freight for thirty years, before. You can tell by the way she looks at the ceiling.
   ita: Ita. You'll have eaten? Good. You've got four bits of paper that say the same thing as a good many people have been trying not to.`);
  await tell($,`You put them on the table. She doesn't read them. She turns them over, and she holds them up to the lamp.
   ita: There, now. Look at the pinholes. That's us. That's a ringing sheet.
   ita: Somebody on Earth wanted to be sure it'd only be read by people who'd bother. So they wrote it across the changes. It's eight bells, in an order. If you ring it right, then you know which hole's which, and it reads like a shopping list.
   ita: There's a tune that goes with it. "Brendan's Voyage." There are sixty-four changes. I know the first nine.`);
  await choose($,'It\'s still dripping. You\'ve still got the bucket.',{who:['"Who knows the rest?"',`ita: Brother Malachy. He was a hundred and one. He'd got it all in his head. He wouldn't write it down; he said it was vain.
     ita: He died last week. He wasn’t ready, and he said so.`],
    trust:['"Do you know what it says?"',`ita: I can guess. I've been here a while, and I can count ships.
     ita: I'll tell you what I tell everyone who comes up that stair with a letter. You'll know a hard thing after you've read it, that you didn't know before. That's all that it can do to you.`,{like:['moru',1]}],
    help:['"What do you need, Mother? Before any of that."',`She stops. She takes the pencil out of her hair. You don't think she gets asked very often.
     ita: Six hundred beds. A dry roof. A fortnight's sleep. And I'd like somebody to tell Fintan that it isn't his fault.
     ita: You're a nice child. Put the bucket down.`,{set:'ita-ask',like:['moru',2]}]});
  await tell($,`ita: He left it about, though. He'd have thought that that was funny. There's a bit of it in here, and there's a bit of it on his stone. And he taught a bit of it to the bees.
   ita: Find those, and I'll find eight people who can stand up. And we'll ring it.`);
  await tell($,`You ask her about Frankie.
   ita: Frankie! Bed nine. Ah, no, love. No. Gone.
   You sit down on the bottom of the ladder.
   ita: Gone on the boat. In the spring. Don't look at me like that, I only said "gone". Mended the roof, drew ducks on every dressing gown in the house, and couldn't stand the porridge.
   She's got a tin box down from the shelf. There's a rubber stamp in it. It says GONE AWAY.
   ita: There were six letters, and they all got here. Frankie'd read them, standing just where you are. And then it'd be, "Mother, can I have a lend of your stamp?"`);
  await choose($,'You\'ve got them inside your coat, all six. You\'d thought that nobody had ever opened them.',{say:['"Did Frankie say anything?"',`ita: "It says sorry five times, and it doesn't say what for." I'm only telling you what I was told.`,{set:'fr-sorry'}],
    why:['"You could have written to me yourself."',`ita: I could. It wasn't mine to write.
     ita: I did do the postmark myself, mind. Good and thick.
     You turn one over. BRENDAN'S REST, it says. It's as clear as day. You'd never once looked at the back.`]});
  await tell($,`ita: It was the Secunda boat. That's all I know.`);$.set('fr-rest')}}); 
