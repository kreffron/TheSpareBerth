// The five powers, and what they make of you. First, the one that nobody thinks about until it stops: Oyelaran Transit,
// a man with two watches, and a ship that's been asking the time for thirty-five years.
import {tell,choose,aboard,crew} from './kit.js';
import {must} from './perpetua.js';import {home} from './standing.js';
import {L} from './extra1.js';import {O2} from './extra2.js';import {T} from './tern.js';import {B} from './rest.js';import {S3} from './ring.js';import {C} from './chicago.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
for(const w of[L,O2,T,B,S3,C])w.cast({oyel:['Mr. Oyelaran, of Oyelaran Transit','oyel'],folake:['First Officer Folake Oyelaran','folake'],pat:['A voice, holding',null]});

// ---------- the liner: forty seconds slow ----------
L.side('oyel1','A Man with Two Watches',['pp-bomb'],[{f:'oy-1',at:['helm',15,6,'An old man, putting the ship\'s clock right'],who:[['oyel',16,6,-1.5]],
 text:$=>f($,'oy-nine')?'Mr. Oyelaran asked for nine days to talk thirty-one ships out of the lanes. You gave them to him. He\'s got a watch on each wrist, and they don\'t agree.':f($,'oy-order')?'Mr. Oyelaran is reading out the queue, ship by ship, to anybody who\'ll listen. It was your idea. He\'s got a watch on each wrist, and they don\'t agree.':'Mr. Oyelaran asked you for nine days, and you said no. He\'s got a watch on each wrist, and they don\'t agree.',run:async $=>{
  await tell($,`He's up on a chair, in his socks, with the front of the ship's clock open. His shoes are side by side underneath him, toes out. He wears a watch on each wrist.
   oyel: Forty seconds slow. She's been forty seconds slow since Pell, and four thousand people have been early for dinner.`);
  if(aboard($,'tomas'))await must($,'tomas','Tomas has come up the ladder with a rag in his hand. He gets as far as the top rung, and stops, and puts the rag away.');
  await tell($,`tomas: …Sir?
   The old man gets down. He puts his shoes on, and does up both laces, before he'll shake hands.
   oyel: Mr. Reyhani. Your governor has held for twenty-six years. I never wrote to say so. I ought to have written.
   tomas: Captain, this is Mr. Oyelaran. That's… It's his name on the door.`);
  await tell($,f($,'pp-tell')?`oyel: I heard you tell them, from the back stairs. It was very well said. Four thousand people, and nobody ran. But they've all got cousins, Captain, and I've shut the radio room. It opens again at eight.
   oyel: They'll all want to be first through the last four lanes. A lane shuts on whoever's last.`:f($,'pp-cover')?`oyel: You kept it quiet. I'm obliged to you. I don't suppose that either of us will put it on a plaque.`:`oyel: Mr. Marsh will have told you. The lanes aren't failing. They're being shut. He put it into my notices for two years, in the wrong place in the sentence. I let him think I hadn't seen.`,
   `oyel: There are thirty-one ships in the lanes tonight. I know them all to speak to. In nine days there'll be none, and nobody will have run. But if everybody hears it tomorrow, then everybody will go tomorrow.
   neve: So you want us to lie for you.
   oyel: I want you to be late. It isn't the same. I've built a company on the difference.`);
  const a=await choose($,'He hasn\'t raised his voice. He doesn\'t look as if he\'s been to bed.',{
   nine:['"Nine days. And then they hear it from you."',`He takes out a pencil, and writes down the date, the hour, and your name.
     oyel: I'll read it out myself. I'd be glad if you'd be listening. I should like there to be somebody to be ashamed in front of.
     juno: And whoever books a ticket tomorrow?
     oyel: Will be told that we're full.`,{set:'oy-nine',like:['cass',1]}],
   order:['"Tell them now. But read them the queue, out loud, in order. Everybody can wait if they know who\'s in front."','',{skill:'persuasion',dc:15,win:`oyel: In order.
     He turns that over. You can see him looking for what's wrong with it.
     oyel: My grandmother ran the first ferry. She used to stand on the ramp, and shout the names. We stopped it when we could afford a sign.`,lose:`oyel: They wouldn't keep to it. They never have.
     He says it like a man who'd pay a good deal to be contradicted.`,won:'oy-order',like:['ledger',2]}],
   no:['"Everybody who\'s about to get on a ship has a right to know what it\'s getting into."',`oyel: Yes. I'd print that on the ticket.
     oyel: And on Thursday I shall have to ring you up, and tell you which ship it was.
     It isn't a threat. He's only telling you how his Thursday goes.`,{set:'oy-no',like:['tomas',2]}]});
  $.stand('oyelaran',f($,'oy-nine')||f($,'oy-order')?1:-1);
  await tell($,`Under the clock there's a brass plate. He's fitted one to every engine he ever built. OYELARAN TRANSIT. WE HAVE NEVER LEFT A SHIP STRANDED.
   neve: Is that true?
   He's winding the watch on his right wrist. He goes on winding it, but slower.
   oyel: It's on the door, miss.
   The left-hand watch says ten past nine. So does the clock. The other one says nineteen minutes to three. He sees you looking, and pulls down his cuff.`);
  await tell($,`Tomas doesn't say anything until you're back on the ladder.
   tomas: I asked him a question, at the spring meeting. The lane to Old Taygeta had been resting for thirty-five years. I stood up, and asked who'd been in it when it shut.
   tomas: He said that the minutes showed the lane was empty. Then he asked if anybody would like some tea. I've never seen a man pour tea for that many people before.`)}}]);

// ---------- Ombra: the wood remembers whatever it hears ----------
O2.side('oyel2','Somebody Asking the Time',['om-thirteen'],[{f:'oy-2',at:['hollow',6,6,'A small girl on a stump, listening'],who:[['lindy',5,5,.6]],
 text:'There\'s a ship called the Patience in the shut lane to Old Taygeta, with sixty-one people aboard. It\'s been thirty-five years. For them, it\'s been about forty minutes.',run:async $=>{
  if(aboard($,'tomas'))await must($,'tomas','There\'s a light coming along the Hollow Way, fast, with Tomas under it. "They said that Lindy\'s got a radio," he says.');
  await tell($,`lindy: You're not allowed here. It's my stump.
   neve: What're you doing on it?
   lindy: Waiting for the lady. She's late. I'm going to miss my tea.
   The wood keeps what it hears. You've got used to it by now: two hundred years of people calling one another in to supper. So you sit down on a root, and wait, and feel a bit foolish.
   And then somebody speaks, quite clearly, from about ten feet up a tree.
   pat: *Control, this is* Patience. *We're at the gate, with sixty-one aboard, and we've been asked to hold. Could somebody tell me the time, please?*`);
  await tell($,`She sounds young. She sounds rather bored. She's eating something.
   lindy: It's an apple. She *always* says that. It's so boring. She doesn't even say a different thing. She'd not even started the apple at my birthday, and I had a cake.
   tomas: Say that again.
   lindy: I had a CAKE.
   Tomas feels behind him for something to sit on. There's nothing there. He sits down anyway.
   tomas: That's a company call sign. It isn't a recording, Captain. It's now. She's in a lane, and somebody's shut it, and it's still going by in there. It's only going by slowly.
   ledger: Thirty-five years. I make that forty-one minutes.
   tomas: "The minutes showed the lane was empty." Oh, you poor man. Oh, you terrible old man.`);
  await choose($,'Lindy\'s drawn her. She\'s got a hat with a badge on it, and an apple.',{
   time:['"What do you say back?"',`lindy: I tell her what it is. She never says thank you.
     She cups her hands round her mouth.
     lindy: IT'S TEN PAST SIX!
     It goes a long way up. You listen to it go.`,{set:'oy-time',like:['neve',2]}],
   mast:['"Why can you hear her, when we never could?"',`lindy: 'Cause you're old. All of us from the mast can. Pip can do it with his mouth full.
     lindy: I'm not supposed to tell the man with two watches. He came when I was five, and he asked us what she said, and he gave us all a sweet. It was a *mint*. And then he went round the back of the barn, and was sick.
     neve: So he knows. About the kids. About her. He's known the whole time.`,{set:'oy-mast',like:['neve',3]}],
   tomas:['Sit down next to Tomas.',`tomas: I thought he'd done it for the money. I've been angry for two years. I'd got it all worked out.
     tomas: It'd be a great deal easier if it had been the money.
     He's found a pencil. He looks at his watch, and he writes down the time that she called. Thirty-one years married to a timetable, and it's catching.`,{set:'oy-tomas',like:['tomas',4]}]});
  await tell($,`pat: *…Never mind. We'll hold.* Patience *out.*
   There's a crunch. After that, it's only a wood.`)}}]);

// ---------- Tern: time given ----------
T.side('oyel3','Seven Hundred Evenings',['tn-log'],[{f:'oy-3',at:['post',7,4,'Cass, with the log open at the back'],who:[['cass',8,3,-1.2]],
 text:'Cass has told the Patience the time, every evening, for two years. Mr. Oyelaran used to do it himself. She\'s his sister.',run:async $=>{
  if(aboard($,'cass'))await must($,'cass','Cass has asked if he might have a word, sir, about a column in the log. He\'s asked twice. He\'s got it under his arm.');
  await tell($,`He'd like you to see it's up to date. Down the right-hand side there's a column that you hadn't noticed. It's headed TIME GIVEN.
   cass!: That's the nineteen-forty, sir. There's a vessel asks the time. Every evening, about then. She never gives a position.
   cass!: I took it for somebody playing the fool. I always told her, though. "If somebody calls, somebody answers." It doesn't say they've got to be serious.
   You turn back a page, and then another. 19:40, time given. 19:40, time given. There's a week in the first winter when his writing goes to pieces: he had a fever, and there was nobody to tell. 19:40, time given.`,
   f($,'oy-2')?`tomas: What does she call herself?
   cass!: Patience, sir. Sixty-one aboard.
   He says it as you'd say the name of someone who lives across the road.`:`cass!: She calls herself *Patience*, sir. Sixty-one aboard. I looked her up. There isn't one. There hasn't been one for thirty-five years.`);
  await tell($,`The set clicks. It isn't her.
   oyel: Post Eleven, this is Traffic. I have a question for the officer of the watch. It's rather particular. Is it you who tells her the time?
   cass!: Yes, sir. Is that all right?
   It's so long before there's an answer that Cass taps the dial.
   oyel: I used to do it. I did it every night for twenty-six years. Then I found I couldn't, and I stopped. I hadn't known that anybody had taken it up.`);
  await choose($,'Cass has put his hand over the microphone. He\'s looking at you.',{
   who:['"Who is she, Mr. Oyelaran?"',`oyel: First Officer Folake Oyelaran. She's twenty-nine.
     oyel: She was my older sister.`,{set:'oy-who',like:['cass',2]}],
   left:['"So you did leave a ship stranded."',`oyel: Yes.
     It's a small word, on that set.
     oyel: You're the second person to say it to me. The first was Mr. Reyhani, and I poured him a cup of tea.
     oyel: She's my sister. She's twenty-nine. She was the elder.`,{set:'oy-left',like:['tomas',3]}],
   apple:['Nod to Cass. "Tell him how she is."',`cass!: She's very well, sir. She's nearly down to the core. She says it was a good one.
     There's a noise. It takes you a moment to place it. It's a man laughing, with his hand over his face.
     oyel: She took it off my desk. That was my lunch. She's my big sister, she was always… She's twenty-nine, now. I'm sixty-one.`,{set:'oy-apple',like:['cass',3]}]});
  await tell($,`oyel: There's a thing that I'd like to put to you, Captain. I won't do it on an open channel. I'm on my way to Brendan's Rest. I'm told it's where people go to put things down.
   He rings off. Cass looks at the clock. He uncaps his pen.`)}}]);

// ---------- Brendan's Rest: nine seconds ----------
B.side('oyel4','One Key',$=>f($,'br-tune')&&B.now($)?.f!=='oy-4',[{f:'oy-4',at:['door',22,12,'An old man, who won\'t come in'],who:[['oyel',23,12,-1.5]],
 text:$=>f($,'oy-taygeta')?'One key, one lane, four minutes. You told him to spend it on the Patience. The hospital ship behind Merope will have to come the long way round.':f($,'oy-merope')?'One key, one lane, four minutes. You told him to spend it on the hospital ship behind Merope. The Patience is still holding.':'You told him to give the lane tables away, to anybody who can fly. It\'ll be the end of the company. It might just be enough for both.',run:async $=>{
  if(aboard($,'tomas'))await must($,'tomas','Tomas has seen who\'s on the bench. "I\'d like to be there for this one," he says. "If I shout, you\'re to stop me."');
  await tell($,`He's been here for three days. He won't come in. Moru has brought him three dinners, and he's eaten the last one.
   moru!: He says he is not ill. I said it is not a rule.`,!f($,'oy-1')&&`oyel: Adewale Oyelaran. I make the engines. I believe you'll have seen my name on a great many doors.`,!any($,'oy-2','oy-3')&&`oyel: There's a ship called the *Patience*. She went into the Taygeta lane thirty-five years ago, with sixty-one aboard, and it shut on her. For them, it's been about forty minutes. My sister is the first officer. Nobody's supposed to know that.`);
  await tell($,`oyel: There was a fault in the Taygeta gate. It was running back down the lane towards Halfway, and there were four thousand people asleep on Halfway. I was twenty-six. I'd got the night desk. It was one lever.
   oyel: I looked at the book, to be sure that the lane was clear. It wasn't. I had nine seconds.`,f($,'oy-1')?`He holds out his right wrist. When you saw that watch on the *Perpetua*, it said nineteen minutes to three. It says eighteen.`:`He holds out his right wrist. There's a watch on each. This one says eighteen minutes to three, and you'd swear that it had stopped.`,
   `oyel: That's hers. That's what time it is, where Folake is. She's due in at three.
   oyel: My father wrote "empty" in the minutes. I let him. It looked better on the door.`);
  await choose($,'A bell goes, inside. He counts the strokes under his breath, and checks them against the other watch.',{
   lever:['"You\'d have lost four thousand."',`oyel: So I've been told, by some kind people. It's perfectly true. I'd do it again.
     oyel: It isn't the lever, Captain. I could have lived with the lever. But I've walked in under that door every morning for thirty-five years.`,{set:'oy-lever',like:['cass',2]}],
   anselm:['Brother Anselm has come out, with two bowls. He puts one down on a barrel.',`anselm: So. You did a hard thing. And then you told a lie about it. They are not the same size.
     anselm: The first, I think that you may put down. I would like to help you with that, if you will let me. The second is much smaller. But it is still in your hand.
     oyel: And what would I do with it?
     anselm: You would say it aloud, to the people it belongs to. After lunch. One should not do it on an empty stomach.`,{set:'oy-told',like:['moru',3]}],
   tomas:['Look at Tomas.',`He's had a speech ready for two years. You've heard bits of it, through the wall.
     tomas: You could have said. I'd have… There were forty of us in that room, and we'd have built you a new gate. We'd have worked nights. You daft man. You poured us tea.
     oyel: Yes.
     tomas: Well. Budge up.`,{if:aboard($,'tomas'),set:'oy-budge',like:['tomas',4]}]});
  await tell($,`oyel: This is what I wanted to ask you.
   It's as long as your hand, and it's made of brass and something blue. It's warm, from his pocket.
   oyel: It's a gate key. There were forty. This one still works. It'll open a shut lane, once, for about four minutes, and then it's a paperweight.
   oyel: There's a hospital ship stuck behind Merope. Five hundred and ninety-four aboard, and the sort of fever that doesn't wait. The board has voted for Merope, and the board's right. I'm the chairman. I've had it in my pocket for nine days.`);
  await choose($,'It\'s warm, and it weighs almost nothing. He\'s holding it as if it were full to the brim.',{who:['"Does your sister know that you\'ve got it?"',`oyel: She asked me what was the matter. She's never once been able to leave a thing alone.`,{like:['caldis',1]}],
    nine:['"Nine days?"',`oyel: I kept thinking that something would happen. It's how I've done most things.`,{like:['juno',1]}],
    quiet:['Don\'t say anything.',`The wind gets up. He puts his other hand over it, like a man with a match.`,{like:['ledger',1]}]});
  await tell($,`juno: Six hundred. I'm sorry. But it's six hundred. That's not even —
   cass: She asks the time, ma'am.
   juno!: And she can ask it tomorrow! She's got all the time there is! There's people on that ship going to be dead by the weekend, and she's got an apple!
   neve: You don't know that. You don't know she's got tomorrow. What happens to a shut lane, when they've finished shutting them?
   Nobody answers. They've all looked round at Tomas.
   tomas: It stops. I think it'd just stop.`);
  await tell($,`caldis: May I be vulgar? Why does it take a key?
   oyel: Because nobody can thread a half-shut lane without the tables.
   caldis: And who's got the tables?
   oyel: I have. That's what the company is.
   caldis: Quite so. I merely mention it. If one were to give them away, one supposes that there'd be thirty rather shabby little ships on their way to Merope by teatime. By the back stairs. And one's key would be going spare.
   oyel: There'd be no queue. There'd be nobody to keep it. They'd all be in there at once. One of them would go in last.
   caldis: Yes. I expect that one would.`,!aboard($,'caldis')&&`tomas: You could give the tables away, sir. The lane tables. Every rust bucket in the Hyades could creep round to Merope without a key at all. It'd finish the company. And there'd be nobody keeping the queue. Somebody'd go in last.`);
  const a=await choose($,'He\'s holding it out to you. He isn\'t asking for advice. He\'d like somebody else to have said it.',{
   taygeta:['"Taygeta. Go and get your sister."',`He shuts his hand on it. He shuts his eyes as well.
     oyel: I'll tell the board that it was a clerical error.
     juno: And what'll you tell the hospital ship?
     oyel: The truth. I'll tell them the long way round, and I'll stay on the line until they're in. I'll have to learn how it's done.`,{set:'oy-taygeta',like:['cass',3]}],
   merope:['"Merope. You know what she\'d say."',`oyel: She'd say, "Wale, don't be so wet."
     He puts it away in the other pocket: the one that isn't for keeping things.
     oyel: I'll tell her that we're still holding. I'll do it myself. I'll start tonight.`,{set:'oy-merope',like:['juno',3]}],
   tables:['"Both. Give the tables away, to anybody who can fly."',`oyel: That's my grandmother's whole… That's the company, Captain. There's nothing in the building but that, and some chairs.
     He's got one of the brass plates in his case. He gets it out, and has a look at it. WE HAVE NEVER LEFT.
     oyel: You do see it'd be the first time it was true?`,{set:'oy-tables',like:['caldis',3]}]});
  $.stand('oyelaran',a.id==='taygeta'?2:1);if(a.id==='merope')$.stand('protectorate',1);if(a.id==='tables')$.stand('landfall',1);
  await tell($,`He goes in through the Door with his hat in his hand, and Moru moves her stool to let him by.
   moru!: He was only getting some air. It is often how it starts.`)}}]);

// ---------- Secunda: due in at three ----------
S3.side('oyel5','Due In at Three',$=>f($,'a3-land')&&f($,'oy-4'),[{f:'oy-5',at:['arrivals',22,6,$=>home($)?'A young woman in an old uniform':'Mr. Oyelaran, at a barrier'],who:[['oyel',26,6,-1.5]],
 text:$=>f($,'oy-merope')?'Mr. Oyelaran tells the Patience the time himself, now. He\'s lent you the other watch. If there\'s ever anything to be done, it\'ll have to be done from Earth.':'The Patience came in at three o\'clock. She was thirty-five years late. Mr. Oyelaran met her himself.',run:async $=>{
  if(home($)){
   await tell($,`There's a cap under her arm, with a badge on it that they stopped making before you were born. She's got an apple core, wrapped up in a handkerchief. She's looking for a bin.
    folake: Excuse me. We were due in at three. I'm sure there's been a perfectly good reason, only nobody will stamp my form. They say it's expired.
    pruett!: It has, dear. By thirty-five years.
    She laughs. Then she has a proper look at the ceiling, and the queue, and at how everybody's got careful all of a sudden.
    folake: My brother said he'd meet us. He's on the night desk. He's twenty-six, and about so high, and he'll have lost his hat.
    There's an old man on the far side of the barrier. He's been standing there for some time. He doesn't seem to be able to get his feet to go.`);
   await choose($,'Nobody has told her.',{
    fetch:['Go and get him.',`You take his elbow. He comes along slowly, with one hand on the rail.
      folake: Can I help you, sir?
      He holds out his wrist. It's the right-hand one. The watch says three o'clock exactly.
      folake: That's Wale's. I gave him that. Where did you…
      oyel: You're late, Fola.`,{set:'oy-fetch',like:['tomas',3]}],
    sit:['"Come and sit down for a minute. How long do you think you were in there?"',`folake: Forty minutes. I had an apple.
      You tell her. She listens to all of it with her hands in her lap.
      folake: So he'll be… Oh, he'll be so cross.
      She gets up, and pulls her collar straight, and walks straight over to the barrier. She doesn't need to have him pointed out.
      oyel: You're late, Fola.`,{set:'oy-sit',like:['moru',3]}],
    cass:['Cass has done up his top button. "It\'s nineteen-forty, ma\'am," he says.',`She turns round so fast that she drops the cap.
      folake: It's you! I could never make it out. I could only tell there was somebody saying something. I thought, well, someone's up.
      cass: Every night, ma'am.
      folake: It was only forty minutes.
      cass: Yes, ma'am.
      She keeps hold of his hand. She's still got hold of it when the old man gets to the barrier.
      oyel: You're late, Fola.`,{if:crew($,'cass'),set:'oy-cass',like:['cass',5]}]});
   await tell($,`It takes her a long way to get there. You can see her set off from the hat, and go by way of the ears.
    folake: You got old.
    oyel: I held. I held for as long as I could. I'm so sorry. I —
    folake: You've lost your hat again.
    oyel: It's in my hand.
    folake: So it is.
    She puts it on him. She has to reach up, and then she has to stop reaching, because he's shrunk.`);
   if(f($,'oy-taygeta')){await tell($,`There's a woman behind them in the queue. She's wrapped in a hospital blanket, and there's nobody with her. She came the long way round, from the back of Merope. Five hundred and ninety-four of them set out.
    She isn't angry. She's only looking.
    "I'm glad somebody got theirs," she says.
    Mr. Oyelaran has heard. He lets go of his sister. He finds his pencil, and goes over, and takes off the hat again.
    oyel: Would you tell me their names, please? I should like to do it properly, this time.
    It takes a while. There are thirty-eight.`);$.set('oy-cost')}
   else{await tell($,`The card pinned up by the barrier is in his handwriting. The *Merry Andrew*, four aboard, out of Pell for Merope, with blankets. She'd got the tables off a man in a bar. Nobody was keeping the queue, and she went in last.
    Five hundred and ninety-four people came out of Merope. Somebody's written that underneath, in pencil, and somebody else has rubbed it out again.
    oyel: It doesn't go underneath. It goes on another card.`);$.set('oy-cost')}
  }else{
   await tell($,`Behind him, there's a hospital ship unloading. There are five hundred and ninety-four people coming down the ramp, and they're all complaining about the porridge. You've never heard anything so nice.
    He's got his back to them. He's on the public intercom, with his cuff pushed up.
    oyel: It's seventeen minutes to three, Fola. …No. It's only me.
    He hangs up. He leaves his hand on it.
    oyel: She can't hear. I *know* that she can't. Your patrolman kept it up for seven hundred nights, and he didn't even know who she was.`);
   await choose($,'He\'s undoing the strap of the right-hand watch.',{
    take:['Hold out your hand.',`oyel: You may be the last ship that ever goes to the far end. There might be a lever.
      oyel: If it starts to run, you'll know. And if it doesn't, then I'd like it to have been somewhere.
      It weighs almost nothing. You hold it up to your ear. If you wait long enough, there's a tick.`,{set:'oy-watch',like:['tomas',3]}],
    keep:['"You keep it. She\'ll need somebody to be on time for."',`He does the strap up again. He has some trouble with the hole.
      oyel: There's a place at the other end where they do it by hand, I'm told. If you should come to a lever with her name on it, then I'd be grateful if you'd look twice.`,{set:'oy-keep',like:['cass',2]}]})}
  await tell($,`There's a flat parcel under his arm, in brown paper. He's had it unscrewed from the front of the building, and he wants you to see what he's put up instead. He's drawn it on the back of a timetable.
   OYELARAN TRANSIT. WE LEFT ONE. ASK US ABOUT HER.`,any($,'oy-told','oy-budge')&&`oyel: I said it out loud. To the whole board. After lunch.`);
  $.stand('oyelaran',1);$.pay(80)}}]);

// ---------- Chicago: a lever that isn't on the list ----------
C.side('oyel6','The Last Lever',$=>f($,'ci-office')&&f($,'oy-5'),[{f:'oy-6',at:['tunnel',27,4,$=>home($)?'A telephone, ringing, in the Lane Office':'A lever at the end, painted over'],who:[['tib',31,4,-.8]],
 text:$=>f($,'oy-merope')?'You found the Taygeta lever, and you put it up. The Patience is in. She was thirty-five years late, and she was right on time.':'Oyelaran Transit is sending everything it\'s got. They aren\'t selling tickets.',run:async $=>{
  if(!home($)){
   await tell($,`It's right at the end of the wall, past the calendar. It's been painted the same green as the pipes, more than once. If you didn't know there were forty-one, you wouldn't go looking.
    tib: Oh, that's not one of mine. It was down when I came. It isn't on the list.
    There's a label, under the paint. You get your thumbnail into it. T, A, Y.
    tomas: That's… Mr. Tibbets, does it still go up?
    tib: Everything goes up. I've had an educational day.`);
   await tell($,f($,'oy-watch')?`It takes three of you. It comes up an inch, and sticks, and comes up.
    In your pocket, something has started to tick. It's ticking like a perfectly ordinary watch.`:`It takes three of you. It comes up an inch, and sticks, and comes up. Every lamp in the office goes from green to white, and back again.`,
    `pat: *Control, this is* Patience. *We've got a green. Proceeding.* …*Could somebody tell me the time, please?*
    Mr. Tibbets has got both hands over his mouth. He's looking at the wall, at forty other levers, and you can see him starting to do the sum.`);
   await choose($,'The microphone\'s got egg on it.',{
    three:['"It\'s three o\'clock, *Patience*. You\'re right on time."',`pat: *Oh, good. I did wonder.*
      And then there's a long, long pause, and a great deal of crackle, all the way from Secunda.
      oyel: You're late, Fola.
      pat: *…Who's that? That's not… Is that* Dad?
      oyel: No. No, it's me. I've got your watch.`,{set:'oy-home',like:['tomas',3]}],
    him:['"Hold on a moment, *Patience*. There\'s somebody who\'d like to tell you himself."',`It takes Wilf about a minute to find him. You can hear feet. You can hear somebody being told not to run.
      oyel: It's three o'clock, Fola.
      Nobody says anything. She's stopped chewing.
      pat: *Wale? What's happened to your* voice?`,{set:'oy-home',like:['cass',4]}]});
   $.stand('oyelaran',1)}
  await tell($,home($)&&`tib: It's been going since you put Tern up. I didn't like to answer it. I'm not cleared for telephones.
    folake: Chicago? This is Traffic. Well, I say Traffic. It's me, and Wale, and a lad with a teaspoon. We've got a road open, and we wondered what you'd like sent down it.`,
   `oyel: Captain. I've thirty-one ships at the Secunda gate. They aren't warships. I'm afraid that several of them are ferries. But I've read them the queue, and nobody's pushed.`);
  await choose($,'You can hear engines behind him. You can hear somebody shouting out names.',{
   come:['"Send them. All of them. We\'ll leave a light on."',`oyel: Yes. I thought you'd say that. I've sent them.
     oyel: They left ten minutes ago. I'm trying to get into the habit of being early.`,{like:['cass',2]}],
   warn:['"There may not be a way back."',`oyel: I read them that as well. I read it out twice.
     oyel: One of them went home. He'd got a new baby. The rest of them gave him a clap.`,{like:['moru',2]}]});
  $.set('oy-fleet');$.pay(100)}}]);
// Where the two of them are, before and after
S3.stand('arrivals','folake',21,6,1.5,$=>home($)&&f($,'a3-land','oy-4')&&!f($,'oy-5'));S3.stand('arrivals','folake',25,6,1.5,$=>home($)&&f($,'oy-5'));S3.stand('arrivals','oyel',26,6,-1.5,'oy-5');

// The best question on the Rest: nobody should walk past it. If you haven't been to see him by the time the tune's found, you're asked to
{const s=B.sides.oyel4.steps[0],i=B.story.findIndex(c=>c.f==='br-tune');if(i<0)throw new Error('No br-tune');B.story.splice(i+1,0,{f:'oy-4',at:s.at,who:s.who,goal:'There\'s an old man outside the Door, who\'s been there for three days. Moru would like somebody to talk to him.',run:async $=>{if(await s.run($)===false)return false;$.set('oy-4');$.quest('oyel4','One Key',typeof s.text==='function'?s.text($):s.text,true)}})}
