// Small things that somebody wants done, in the parts of the bigger places that the story walks past.
// Each one hangs off people who were already standing there with something on their minds.
import {tell,choose,aboard,curl} from './kit.js';
import {closes} from './leave.js';import {EXTRA} from './guide.js';
const f=($,k)=>$.has(k);
export const TITLES={thumb:'A Thumb on the Scale',tooth:'A Gold Tooth',halfhour:'I Saw That',move:'Your Move',sheep:'Twenty-Two, or Twenty-Three',lost:'Lost Twice',duck:'One Duck'};
const pick=(...k)=>Object.fromEntries(k.map(x=>[x,TITLES[x]]));
closes('act1-done',pick('thumb','tooth'));closes('ac',pick('halfhour','move','sheep'));closes('ac-done',pick('lost'));closes('chi-done',pick('duck'));
const q=($,id,text,done)=>$.quest(id,TITLES[id],curl(text),done);

// ---------- Inari: the scales are four parts in a hundred light ----------
async function ansgar($){
  if(f($,'er-thumb'))return tell($,f($,'er-thumb-tell')?`ansgar: They come in one at a time, and they watch the needle. I say, "Go on, get closer." I've never had so much company.`:`ansgar: It's reading true. It's a horrible feeling. I keep on wanting to apologize to it.`);
  if(f($,'er-slips')){await tell($,`ansgar: You've been talking to Ferd.
     He looks at the door. He goes over and shuts it, and then he gets down on his knees, and feels about underneath the pan.
     It's a washer, about as big as a coin. It's stuck on with a bit of chewed gum. The gum's gone hard. It's forty years old.
     ansgar: My dad put that there. They stood behind him while he did it. He told me what it was for on his last day, and he said he was sorry, and he gave me the gum.`);
    const a=await choose($,'It\'s a very small washer. It\'s had four parts in a hundred off everybody on this moon.',{
      off:['"Take it off."',`ansgar: Just like that?
         He puts his thumbnail under it. It comes away with a click.
         The needle goes up by four, and it stays there. He watches it for some time, in case it changes its mind.`],
      tell:['"Take it off. And then tell them."',`ansgar: They'll want my head.
         They want to know how much, first. He's worked it out. He worked it out years ago, and he's got it on a card in his wallet.
         It's Kemal who breaks the quiet. "So we *did* beat the day shift," he says. "They only get out more than us on paper."`,{set:'er-thumb-tell',like:['juno',2]}],
      other:['Put it on top of the pan, and not underneath.',`The needle goes up by eight.
         ansgar: That's… You can't do that. That's stealing. That's exactly as much stealing.
         neve: It'd take forty years to come out even.
         ansgar: …I'll set an alarm.`,{set:'er-thumb-top',like:['neve',2]}]});
    $.set('er-thumb');$.stand('dray',-1);$.stand('landfall',1);return q($,'thumb',a.id==='other'?'The scales on Cutter\'s Row now read four parts in a hundred heavy. It ought to be square in forty years.':'The scales on Cutter\'s Row read true, for the first time in forty years.',true)}
  if($.active('thumb'))return tell($,`ansgar: I didn't say anything. You didn't hear it from me. Ferd's got pay slips. I'm not saying why I'd mention that.`);
  await tell($,`ansgar: I weigh what they dig. Then I write down what I'm told to.
     ansgar: It's four parts in a hundred light. It always has been. My father did this job, and he told me it was the altitude.
     He seems to be waiting for you to laugh.
     ansgar: I can't *say* there's anything wrong with it. If I'd said it, I'd have to have known. But if somebody was to come in here with forty years of somebody's slips, and lay them all out on the counter, then I'd be bound to look.`);
  q($,'thumb','The weigh clerk\'s scales read light, and he can\'t be the one to say so. Ferd, at the workbench on Cutter\'s Row, never throws anything away.')}
async function ferd($){
  if(f($,'er-thumb'))return tell($,`ferd: I've got a new drill. It's all one drill. I don't trust it.`);
  if(!f($,'er-slips')&&$.active('thumb')){await tell($,`ferd: Pay slips? I've got all of mine. I've got my mother's. I've got a drawer of people's who moved.
       He's got them in a biscuit tin. He's written on the back of every one, in pencil. It's what he thought it had weighed when he was carrying it.
       ferd: I thought it was me. I thought, I must be bad at guessing. I've been out by the same amount since I was sixteen.
       juno: Four in a hundred.
       ferd: Every time! What are the chances of that?
       You see it get to him. He sits down on the tin.
       ferd: Oh, the *swine*.`);$.set('er-slips');return q($,'thumb','Ferd\'s slips go back forty years, and they\'re all out by the same amount. Lay them on Ansgar\'s counter.')}
  return false}

// ---------- Inari: the tooth ----------
async function berit($){
  if(f($,'er-tooth'))return tell($,`berit: That's the shelf empty. I'd got used to it. It used to wink at me, of a morning.`);
  if(f($,'er-lim')){await tell($,`berit: So whose is it?`);
    const a=await choose($,'She\'s got her arms folded, and a gold tooth in her apron pocket.',{
      say:['"Private Lim\'s. There\'s no hot water at the barracks."',`berit: Lim? On the corner? That pushed my nephew over?
         She thinks about it.
         berit: They've got eighty of them up there, and no hot water? In *that* place? With the nice windows?
         She gets a towel down. It's a good one. She writes LIM on it in laundry pen, and she hangs it on a peg, in the middle of all the others.
         berit: He can come in by the front. And he can say sorry to my nephew. He can do them in either order.`,{set:'er-lim-in',like:['juno',1]}],
      quiet:['"I can\'t tell you. He\'s embarrassed."',`berit: One of *those*. Right.
         She gives it to you, wrapped in a flannel.
         berit: You tell him it's Tuesdays and Thursdays that nobody's in after ten. I don't need to know who I'm not looking at.`,{set:'er-lim-quiet',like:['tomas',1]}]});
    $.set('er-tooth');return q($,'tooth',a.id==='say'?'There\'s a towel on a peg in the wash house that says LIM.':'The tooth\'s gone back to its owner. Nobody\'s in the wash house after ten, on Tuesdays and Thursdays.',true)}
  if($.active('tooth'))return tell($,`berit: I've been smiling at people all day. My face hurts. Not one of them's smiled back with a gap in it.`);
  await tell($,`berit: Hot water's on the hour. It's on *an* hour. I don't always know which.
     berit: Somebody left a tooth in here. A gold one. I've put it on the shelf.
     berit: Nobody's asked for it. That's what I don't like. That's six months' wages, is a gold tooth. If you'd lost that, you'd come running. Unless you didn't want it known that you'd been in.`);
  q($,'tooth','Somebody\'s left a gold tooth in the wash house, and is too embarrassed to ask for it. Who on Cutter\'s Row keeps his mouth shut?')}
async function lim($){
  if(f($,'er-lim-in'))return tell($,`lim: Road's closed past here. Good morning.
     He smiles. It's a very expensive smile. "I've got a peg," he says.`);
  if(f($,'er-tooth'))return tell($,`lim: Road's closed past here.
     He gives you a very small nod. His hair's wet.`);
  if($.active('tooth')&&!f($,'er-lim')){await tell($,`He says the road's closed. He says it without moving his top lip.
       You ask him if he's all right.
       lim: Mm.
       You ask him if he's ever been in the wash house.
       lim: Guards aren't let in the wash house. It's for residents.
       It's the longest thing he's said, and there's a hole in it, on the left.
       lim: …There's no hot water at the barracks. There hasn't been since the spring. I go in after they've shut. I leave two marks in the soap dish. I was brushing them, and I heard her keys.
       lim: It was my granddad's. Please don't tell her it was one of *us*. She'd boil the place.`);$.set('er-lim');return q($,'tooth','It\'s Private Lim\'s. The guards have got no hot water either. Go back to Berit, at the wash house.')}
  return false}

// ---------- Ombra: the half hour ----------
async function sluice($){
  if(f($,'er-half'))return tell($,f($,'er-half-names')?`TUES, 4 TO 6: RAHMA. And under that, on a new bit of brass: 6 TO 6:30. EVERYBODY.`:f($,'er-half-hush')?`TUES, 4 TO 6:30: RAHMA. It's in her own writing. She's pressed so hard that it's gone through.`:`TUES, 4 TO 6: RAHMA. Somebody's crossed out the 6 and put 6:30. Somebody else had put, *I saw that.* They've crossed it out.`);
  await tell($,`There's a brass plate on it, with a list of names and times. TUES, 4 TO 6: RAHMA. Somebody's crossed out the 6 and put 6:30, and somebody else has put, *I saw that.*`);
  if(!$.active('halfhour')){await tell($,`tomas: That's… You don't do that. Not here. People have been *killed* over half an hour.
       There's a line of damp earth going off from the sluice. It doesn't go to Rahma's beans. It goes the other way, toward the tractor.`);q($,'halfhour','Somebody on the terrace is taking half an hour of water that isn\'t theirs. The wet ground goes toward the tractor.')}}
async function samir($){
  if(f($,'er-half'))return tell($,`samir: They've put on a leaf each. I counted. I'd like you to know that, because this time everybody's mentioned it.`);
  if(!$.active('halfhour'))return false;
  if(!f($,'er-trees')){await tell($,`He's standing in front of something. He's not very wide, and you can see round him.
       There are four little trees, in a row, behind the tractor. They're lemons. They're about as high as your knee. Each of them's got a tag on it, with a name.
       samir: That's my gran. That's my uncle. That's the twins.
       samir: The water list's only for things you can eat, and they'll not have a lemon on them for years. So I'd have to have asked. And I'd have had to say what they were for. In front of everybody, with their hats off.
       samir: They died of not having any water. I didn't think I ought to have to *ask*.`);$.set('er-trees')}
  const a=await choose($,'Rahma\'s coming along the row. She\'s got a pencil behind her ear, and she\'s looking at the ground.',{
    tell:['Tell her what they are.',`She reads the tags. She reads all four of them, and it doesn't take long.
       rahma: I sat next to Yasmin, at school.
       rahma: I put, "I saw that." I was so pleased with myself.
       She gets the pencil out. She goes back to the plate, and she crosses it out.
       rahma: My beans can spare it. They're only beans.`,{like:['tomas',2]}],
    names:['"You won\'t be the only one. Ask who else would like half an hour."',`samir: Nobody else has…
       rahma: I've got two. In buckets. Behind the shed.
       She's gone red. She hasn't looked at him.
       It turns out there are thirty-one of them. They're behind sheds, and down the ends of rows, and one's in a bath. They've all been watered at night, by people who thought they were the only thief on the terrace.`,{skill:'persuasion',dc:14,set:'er-half-ask',won:'er-half-names',like:['tomas',1],lose:`rahma: It's a big list, love. Let's start with yours.`}],
    hush:['Stand on the wet bit. Say nothing.',`She looks at your feet.
       rahma: You're a poor liar. You've got mud up to your knees.
       She looks at the tags. She looks at Samir for a while, and then she goes away without saying anything.
       The next time you pass the plate, it says 6:30 in ink.`,{set:'er-half-hush',like:['neve',1]}]});
  $.set('er-half');$.stand('landfall',1);q($,'halfhour',f($,'er-half-names')?'There are thirty-one small trees on the terrace that nobody has to water in the dark anymore.':'Samir\'s four lemon trees have got their half hour.',true)}

// ---------- Tern: a game that stopped four years ago ----------
async function tent($){
  if(f($,'er-move'))return tell($,f($,'er-move-new')?`The board's been swept off, and set up again from the beginning. There are two chairs now, and two mugs. One of them's still warm.`:`The white queen's gone, and there's a new note. YOUR MOVE. BACK ON SUNDAY. It's got this week's date on it.`);
  await tell($,`A stove, a chair, and a chessboard with a game half played. There's a note under the white queen. YOUR MOVE. BACK SOON. The date on it's four years old.`);
  if($.active('move'))return;
  await tell($,`You're not much of a player, but you can see it from here. White's about to win. White had only got to come back and sit down.
     ledger: It is mate in two. Black has known it for four years. I should think that has been uncomfortable.`);
  q($,'move','Two people were playing chess in a tent on the White Mile, and four years ago one of them stopped coming. Old Gudmund, down at the Strand, might know who.')}
async function gudmund($){
  if(f($,'er-move'))return tell($,f($,'er-move-new')?`gudmund: He opens with the same pawn every time. Four years, and he's not had one new idea. It's lovely.`:`gudmund: I lost. I lost in two moves! I've been looking at that board for four years, and I thought there was a way out.`);
  if(!$.active('move')||f($,'er-gud'))return f($,'er-gud')&&$.active('move')?tell($,`gudmund: He's up in Skerry. The one who used to be a ferry. I'm not going up there. He knows where I live.`):false;
  await tell($,`gudmund: That's my board. I'm black.
     gudmund: We played every Sunday, Torvald and me. We played for twenty-two years. And then he put that note down, and he went outside to see what the noise was. And he never came back to the game.
     gudmund: He's not dead. He's up in Skerry, mending his kitchen. He nods to me. I nod to him.
     gudmund: I keep going up there, to see if he's moved. He was *winning*. Who stops when they're winning?`);
  $.set('er-gud');q($,'move','Torvald went outside to see what a noise was, four years ago, and never went back to the game. He\'s in Skerry, mending a wall.')}
async function torvald($){
  if(f($,'er-move'))return tell($,`torvald: She was a ferry. Then she was a chapel, for about a year. Sundays, I'm out.`);
  if(!f($,'er-gud'))return false;
  await tell($,`You say you've been in a tent, on the Mile. He puts down the hammer.
     torvald: Is it still set up?
     torvald: I heard a bang. I went out to look. And I saw something, and I was asked not to say that I'd seen it.`);
  await tell($,f($,'tn-out')?`torvald: You know what it was. Everybody knows, now. I was one of the four.`:`torvald: I'm still not saying. So you needn't ask.`);
  await tell($,`torvald: And he'd have asked me. He'd have said, "What was it, then?" and looked up. I've never been able to lie to that man. He always knows which knight I'm thinking about.
     torvald: So I thought, I'll leave it a week.`);
  const a=await choose($,'He\'s picked the hammer up again. He isn\'t doing anything with it.',{
    go:['"He goes up there to see if you\'ve moved."',`torvald: He never.
       torvald: In *this*? With his chest?
       He's got one arm in his coat before he's finished the sentence.`,{set:'er-move-new',like:['cass',2]}],
    carry:['"Give me the move. I\'ll take it to him."',`He doesn't have to think. He's had it ready for four years.
       torvald: Queen takes. Then he's got to go to the corner. Then it's the bishop.
       He writes it down for you. And underneath he puts, "Sorry it took me so long. It was my turn to say something, and I didn't."`,{like:['cass',1]}],
    ask:['"Tell him you can\'t tell him. He\'d take that."',`torvald: …You can do that?
       He seems honestly surprised.
       torvald: You can just say there's a thing, and you're not to talk about it? And then get on with the game?
       cass: Yes, sir. I think that's most of what being friends is.`,{skill:'insight',dc:13,set:'er-move-new',like:['cass',2],lose:`torvald: It'd be all he could see, though. It'd be sat there next to the board. Still. I could sit down.`}]});
  $.set('er-move');q($,'move',a.id==='carry'?'Gudmund lost, in two moves, four years late. He\'s delighted.':'There are two chairs in the tent on the White Mile again. It\'s Sundays.',true)}

// ---------- Brendan's Rest: the twenty-third sheep ----------
async function eamon($){
  if(f($,'er-sheep'))return tell($,f($,'er-sheep-stay')?`eamon: Twenty-two, and Rory. He's shocking at it. They follow him about, laughing.`:`eamon: Twenty-two. I've done it four times. It's a bit of a lonely number, twenty-two.`);
  if($.active('sheep'))return tell($,`eamon: It's the one at the back, by the wall. I've not gone up close. I didn't like to, on my own. It *coughed* at me.`);
  await tell($,`eamon: I've twenty-two sheep, or twenty-three. They move about while I'm at it.
     eamon: Here's what's bothering me. I've twenty-two in the book. And on a wet night, when they're all lying down, there's twenty-three.
     eamon: And yesterday I left my sandwich on the wall, and it was gone. And one of them had said thank you.`);
  q($,'sheep','Eamon has twenty-two sheep in the book, and twenty-three in the field. One of them says thank you.')}
async function sheep($){
  await tell($,`It's lying down, with its back to you. It's got a good thick coat on. It's got boots on as well.
     You say good afternoon.
     rory: …Baa.
     moru: That is not how they are saying it.
     He sits up. He's got a sheepskin tied round him with string, and he's about eighteen, and he's soaking.
     rory: I was with the bailiffs. When they came for the man on the stretcher. I'd got the other end of it. And somebody hit the chief, and I ran up here, and I've been a sheep since.
     rory: They'll be looking for me. You sign for four years. If you go before, they put the rest of it on your mam.`);
  const a=await choose($,'Twenty-two sheep are watching to see what you do.',{
    door:['"Come down to the Door. They\'ll only ask you one thing."',`rory: But I was carrying the *stretcher*.
       moru: Yes. So you are knowing the way in.
       He goes down between you, in the sheepskin. At the top of the stair there's a very old lady with a pot. "Are you hungry?" she says.
       rory: That was me, that ate the sandwich.`,{like:['moru',2]}],
    stay:['"Eamon could use somebody who can count."',`eamon: Can he count?
       rory: I did the ledgers, for the bailiffs.
       eamon: Then I've twenty-two sheep, and a lad. That's a load off my mind. I thought I was going.
       He gives him a stick. He shows him which end.`,{set:'er-sheep-stay',like:['juno',1]}],
    papers:['"What does it say on the contract, if the man\'s dead?"',`rory: It says, "Discharged."
       You help him write the letter. He was very brave, it says. He went over a cliff. There was a sheep in it.
       neve: It's got to be a *bit* embarrassing. Nobody checks, if it's embarrassing.
       rory: Can I tell my mam that I'm not?
       neve: You'd better. Tell her first.`,{skill:'deception',dc:13,set:['er-sheep-stay','er-sheep-dead'],like:['neve',2],lose:`You post it. A week later somebody writes back, on good paper, to say that they're sorry, and to ask for the sheep's address.`}]});
  $.set('er-sheep');q($,'sheep',a.id==='door'?'The twenty-third sheep is having his dinner.':'Eamon has twenty-two sheep, and somebody to count them.',true)}

// ---------- Secunda: the form that keeps getting lost ----------
async function ludmila($){
  if(f($,'er-lost'))return tell($,f($,'er-lost-told')?`ludmila: Four times, she'd lost it. I only knew about two. I took her a cake. Neither of us said what it was for.`:`ludmila: It's gone through! It's got a stamp on. It says WELCOME. I didn't know they had one that said that.`);
  if(f($,'er-pru')){const a=await choose($,'She\'s got a fresh form on her knee, and she\'s filling it in, very neatly, again.',{
      truth:['Tell her why it keeps getting lost.',`ludmila: She's doing it *on purpose*?
         She puts the pen down.
         ludmila: I've called that woman some terrible things. I did it in my own language. I thought she wouldn't know.
         You say you think she knew.
         ludmila: What do I put, then? In the box?
         neve: Put "a change of air."`,{set:'er-lost-told',like:['neve',2]}],
      write:['"Let me do that box for you."',`You write it for her. "REASON FOR LEAVING: To see a friend."
         ludmila: I haven't got a friend here.
         You look over at the desk. Mrs. Pruett's stamping something that doesn't need it.
         ludmila: …Oh.`,{like:['tomas',1]}]});
    $.set('er-lost');return q($,'lost',a.id==='truth'?'Ludmila knows who\'s been losing her form, and why. There\'s been a cake.':'Ludmila\'s form has gone through, with a stamp on it.',true)}
  if($.active('lost'))return tell($,`ludmila: You could ask at the desk. She's got a cardigan. She's always so sorry about it.`);
  await tell($,`ludmila: It isn't a bad cot. It's when you start having a favorite that you want to worry.
     ludmila: They've lost my form twice. It's the same lady, both times. She says it's never happened before. Then she gives me another one, and she says, "Do take your time with question nine, dear."
     ludmila: Question nine's only "Reason for leaving." I put the truth. I put, "Couldn't pay for the air." What else would I put?`);
  q($,'lost','Mrs. Pruett keeps losing Ludmila\'s form, and Mrs. Pruett has never lost anything in her life. Ask her about question nine.')}
async function pruett($){
  await tell($,`You ask Mrs. Pruett about a lost form.
     pruett: I don't lose forms, dear.
     She hears herself say it. She straightens her cardigan.
     She opens the bottom drawer. They're all in there: hundreds of them, tied up with ribbon. They've all got the same answer in the same box.
     pruett: Standing rule sixty-one. "Persons owing for air are to be sent back to where they owe it." It's automatic. It goes off as soon as I've stamped it. I've never stamped one.
     pruett: I can't *break* a rule. I've been here for thirty-four years. But there's no rule that says I've got to be tidy.`);
  $.set('er-pru');$.like('ledger',1);
  if(aboard($,'ledger'))await tell($,`ledger: Madam. That is the finest piece of misfiling that I have ever seen.
     pruett: …You're very kind.`);
  q($,'lost','If Mrs. Pruett stamps a form that says "Couldn\'t pay for the air", the rules send you back. So she loses them. Ludmila needs a different answer to question nine.')}

// ---------- Chicago: a duck ----------
async function ottoline($){
  if(f($,'er-duck'))return tell($,`ottoline: He's no trouble. He doesn't eat much.
     She's put a piece of bread down, on the wall, under the beak.`);
  const has=f($,'fr-aboard');
  await tell($,`ottoline: They used to dye it green, once a year. Now it does that by itself.
     ottoline: I feed the ducks. There aren't any ducks. But if one ever comes, it's going to find out that somebody bothered.`);
  if(!has){if(!$.active('duck'))q($,'duck','Ottoline feeds the ducks on the Chicago River. There aren\'t any ducks.');
    const a=await choose($,'She\'s holding out the paper bag. There\'s about half a roll in it.',{throw:['Take a piece. Throw it in.',`It floats off. You both watch it as far as the bridge.
         ottoline: You've got a good arm. My husband used to hit them.`],draw:['Get out a pencil. You\'ve seen it done.',`It's a duck. It's got a hat on. It isn't as good as the ones on the envelopes, and one of the legs has gone wrong.
         ottoline: What's he so cross about?
         You say he's come a long way.`,{set:'er-duck-you'}]});
    $.set('er-duck');return q($,'duck',a.id==='draw'?'There\'s a duck on the Chicago River. It\'s in pencil, and it\'s cross.':'You\'ve fed the ducks.',true)}
  q($,'duck','Ottoline feeds the ducks on the Chicago River. There aren\'t any ducks.');
  await tell($,`Frankie's come up beside you, with both hands in that coat. You hadn't asked.
     frankie: What sort of ducks?
     ottoline: Just ordinary. Brown. There was one who used to boss the others about.
     Frankie's got a bit of chalk. You don't think there's ever been a time when there wasn't a bit of chalk.
     It takes about ten minutes. It's on the wall, just over the water, where the light gets to it. It's got its chest stuck out. It's got a hat on.`);
  const a=await choose($,'Ottoline hasn\'t said anything. She\'s folding up the paper bag, very small.',{
    wait:['Don\'t say anything either.',`ottoline: That's him. That's exactly him. How'd you know about the hat?
       frankie: They've all got hats. People don't look.`,{like:['juno',1]}],
    six:['"You used to put those on everything."',`frankie: I put one on every place I left. So there'd be something there.
       You say you'd seen them. You say you'd seen all of them.
       frankie: …You were meant to laugh.
       You say you had, a bit, each time.`,{like:['cass',1]}]});
  $.set('er-duck','er-duck-fr');q($,'duck','There\'s a duck on the Chicago River, for the first time in thirty years. It\'s got a hat on.',true)}

export const FOLK={rory:['Somebody in a sheepskin','isle2']};
// Anybody here who’s got something to say about it says that; otherwise they get on with their day
export const TALK={ansgar,ferd,berit,lim,samir,gudmund,torvald,eamon,ludmila,ottoline};
export const LOOK={'st-stone':sluice,'st-cairn2':tent};
const PUT={door:[['rory','A sheep, on its own',61,32,$=>$.active('sheep'),sheep,'sit']],arrivals:[['','The bottom drawer, at Mrs. Pruett\'s counter',18,9,$=>f($,'a3-land')&&$.active('lost')&&!f($,'er-pru'),pruett,'folded']]};
export const people=($,id)=>(PUT[id]||[]).filter(p=>p[0]&&p[4]($)).map(p=>({id:p[0],x:p[2],y:p[3],turn:0,rest:p[6]}));
export const spots=($,id,p)=>{for(const o of PUT[id]||[])if(o[4]($))p({id:'er-'+(o[0]||'drawer'),x:o[2],y:o[3],label:o[1],run:o[5]})};
// Where each one goes next, for the map and the marker
export const NEXT={thumb:$=>['town',f($,'er-slips')?'ansgar':'ferd'],tooth:$=>['town',f($,'er-lim')?'berit':'lim'],halfhour:()=>['terrace','samir'],move:$=>f($,'er-gud')?['skerry','torvald']:['strand','gudmund'],sheep:()=>['door','er-rory'],lost:$=>['arrivals',f($,'er-pru')?'ludmila':'er-drawer'],duck:()=>['river','ottoline']};
Object.assign(EXTRA,NEXT);
