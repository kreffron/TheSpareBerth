// Word has got about that you’re fair, or that you’re kind, or that you’re neither, and people have started to bring you things to decide.
// One hard case in every world. None of them has a right answer. In Chicago, the answers write back.
import {tell,choose,top,aboard} from './kit.js';import {known,OPP} from './character.js';
import {L} from './extra1.js';import {O2} from './extra2.js';import {T} from './tern.js';import {B} from './rest.js';import {S3} from './ring.js';import {C} from './chicago.js';
const f=($,...x)=>$.has(...x);
L.cast({hetty:['Hetty Pike, of the laundry','walk4'],penh:['Mr. Penhallow, cabin forty','guest1']});
O2.cast({dell:['Dell Harrow, with wet boots','walk1'],hobb:['Mrs. Hobb','walk2']});
T.cast({halvard:['Halvard Ness','bram']});
B.cast({nell:['Nell Osk, a nurse','nurse2'],rourke:['Bed nineteen',null]});
S3.cast({sprott:['Edwin Sprott, of Filing','clerk']});
C.cast({dolores:['Dolores Reyes, of the mail','hand2'],lhetty:['Hetty Pike, by post',null],lpenh:['Mr. Penhallow, by post',null],ldell:['Dell Harrow, by post',null],lhobb:['Mrs. Hobb, by post',null],lhalvard:['Halvard Ness, by post',null],lnell:['Nell Osk, by post',null],lsprott:['Edwin Sprott, by post',null]});
// How they’ve been told to talk to you
const hello=($,o)=>tell($,o[top($)||'x']||o.x);
// You’ve done the thing that nobody expected of you
const twist=($,k,t)=>known($,OPP[k])?tell($,t):null;

// ---------- the liner: lost property ----------
L.side('case1','The Captain Will Hear You: Lost Property',['pp-table'],[{f:'pt-1',at:['crew',12,6,'A woman with a basket, waiting for you'],who:[['hetty',12,5,0]],text:$=>f($,'p1h')?'Hetty told Mr. Penhallow that she\'d sold his ring. He was so glad that it wasn\'t his mind.':f($,'p1s')?'Hetty Pike\'s paying for a ring. It\'ll take thirty-one months.':f($,'p1w')?'Mr. Penhallow found his ring in his slipper. He\'s told everybody.':f($,'p1p')?'Mr. Penhallow has a new valet. His name\'s Joe Pike.':'Mr. Penhallow had a note under his door. He\'s had it framed.',run:async $=>{
  await tell($,`She's got a basket of shirts on her hip. She's been folding the same one since you came through the door.`);
  await hello($,{m:`hetty: Is it you? They said that I ought to come to you. They said you don't *shout*.`,s:`hetty: Is it you? They said that you'd be hard about it. I thought, well, good. Somebody ought to be.`,h:`hetty: Is it you? They said that you'd tell me straight. I've had everybody else tell me that it's all right. It *isn't* all right.`,w:`hetty: Is it you? They said that you were good at… at getting people *out* of things.`,p:`hetty: Is it you? They said that you'd sit down. They said that's how I'd know.`,d:`hetty: Is it you? They said that you're the one who takes things where they're meant to go.`,x:`hetty: Is it you? Nobody could tell me what you were *like*. I thought that I'd just come and see.`});
  await tell($,`hetty: There was a ring. It was in a shirt. Cabin forty. I sold it, at Kestrel, to a man with a tray.
   hetty: My brother was on Inari. That's what a berth *cost*. I'd have sold my teeth.
   hetty: And it's *his*. Mr. Penhallow. It was his wife's. He's eighty. And he doesn't think that anybody took it. He thinks that he lost it. He thinks that it's his *mind*. He's asked the doctor to put him somewhere.
   hetty: He's stopped coming down to dinner. In case he loses something else.`);
  const a=await choose($,'She\'s holding the shirt against her chest. It says PENHALLOW, on the collar.',{
   h:['"You\'ve got to tell him. He thinks that it\'s his mind."',`She goes up in the service lift. You go with her as far as the door.
     You can hear her voice, and then you can't hear anything. And then there's a noise that you don't recognize. It's an old man, laughing.
     penh: Oh, thank *God*, he's saying. Oh, my dear girl. Oh, thank God. I thought that it was *me*.
     A bit later, he says, "What's his name? Your brother?"`,{lean:'h2',set:'p1h'}],
   m:['"He needs to know that he didn\'t lose it. He doesn\'t need to know who."',`You write it for her. "It was taken. You did not lose it. There is nothing wrong with your mind. I am so sorry."
     She puts it under his door, and she runs.
     He's at dinner that night. He's got his good jacket on. He tells the whole table that he's been *robbed*. He's absolutely radiant.`,{lean:'m2',set:'p1m'}],
   s:['"You\'ll pay it back. Every mark, every month. And he\'ll know what it\'s for."',`hetty: How much is it?
     You work it out together, on the back of a laundry list. It's thirty-one months.
     She looks at the number for a long time. Her shoulders have come down.
     hetty: I can do that. I didn't know that there'd be a *number*. I thought that it'd just be like this.`,{lean:'s2',set:'p1s'}],
   w:['"The man with the tray still has it. Give me an hour." It\'ll cost you 80 marks.',`He'd got it in a drawer. He'd been wondering why nobody wanted it.
     You put it in the toe of Mr. Penhallow's left slipper, while he's in the bath.
     You can hear the shout from two decks down.
     hetty: He's telling everyone that he's a silly old fool. He's so *happy*. …I don't know if I feel better. Ought I to feel better?`,{lean:'w2',set:'p1w',if:($.S.money||0)>=80}],
   p:['"He needs somebody to help him find things. Has your brother got a job?"',`It takes her a moment.
     Joe Pike is nineteen, and he's never held a clothes brush. He's put in front of Mr. Penhallow at six. By seven, they're both looking for a collar stud, under the bed, and he's telling him all about Inari. All of it. The ring as well.
     penh: So it was *you* that I bought, says Mr. Penhallow. Well. You're a good deal more *use*.`,{if:known($,'p'),tag:'Known for putting people first',lean:'p2',set:'p1p'}]});
  if(a.id==='w')$.pay(-80);
  await twist($,a.id,`hetty: That isn't what they said you'd say.
    She doesn't sound sorry about it. She picks up the basket.`);
  await tell($,`hetty: There'll be others, you know. I only told *two* people that I was coming.`)}}]);

// ---------- Ombra: the top sluice ----------
O2.side('case2','The Captain Will Hear You: The Top Sluice',['om-thirteen'],[{f:'pt-2',at:['terrace',16,8,'Two people, not looking at each other'],who:[['dell',15,7,.5],['hobb',18,7,-.5]],text:$=>f($,'p2d')?'Dell Harrow has the top sluice, every night, for a year.':f($,'p2m')?'Mrs. Hobb tore up the list. She\'d have run, too.':f($,'p2p')?'Every terrace gave Mrs. Hobb a row of beans. She says that it\'s disgraceful.':f($,'p2h')?'Dell told Mrs. Hobb that he\'d do it again. She\'s thinking about it.':'There are two names on the sluice, now, every night.',run:async $=>{
  await tell($,`He's about nineteen. She's about sixty. There's a good ten feet between them. There's somebody's washing in it.`);
  await hello($,{m:`hobb: They tell me you're soft. I'm telling you now, I'm not in the *mood*.`,s:`dell: They said that you don't let people off. That's all right. I don't think that I want letting off.`,h:`hobb: They say you don't dress it up. Good. I've had it dressed up. I've had it dressed up till it could go to a *wedding*.`,w:`hobb: They say that you can talk anybody round. You'll have your work cut out.`,p:`dell: They said that you'd listen to both of us. She says that there's nothing to listen *to*.`,d:`hobb: They say that you know what a job is. *Tell* him.`,x:`hobb: They say that nobody can tell what you'll do. Well. That makes three of us.`});
  await tell($,`hobb: He had the top sluice. The night of the big rain. One night in forty, that's all that anybody's asked for. You sit by the gate, and when the bell goes, you wind it shut.
   hobb: And the bell went. And there was nobody there.
   dell: My sister was having her baby. It was coming the wrong way round. I went for the midwife. I *ran*.
   hobb: And my bottom field's in the river. That's beans for a year. I want his name off the terrace. He's had his share. I had *mine*.
   dell: They're both all right. The baby's called Hope. — I'd do it again. That's what I can't… I'd do it *again*.`);
  const a=await choose($,'It\'s stopped raining. Everybody\'s come out to do something very quietly, nearby.',{
   d:['"You had the watch. You send somebody else for the midwife, and you stay."',`dell: There wasn't anybody.
     You say that there's always a bell. You say that he could have rung it.
     He hadn't thought of it. You can see him not having thought of it. He'll be seeing it for some time.
     He takes the sluice every night for a year. Nobody makes him. In the third week, Mrs. Hobb leaves a flask on the wall. She doesn't say who it's from.`,{lean:'d2',set:'p2d'}],
   m:['"Mrs. Hobb. What would you have done?"',`She opens her mouth. Nothing comes out of it. She's had five.
     hobb: I'd have…
     hobb: I'd have been halfway down the *hill*.
     She's got the list in her hand, with his name on it. She tears it across. It doesn't get her any beans. She stands there, with a bit in each hand, as if she'd like somebody to notice that.`,{lean:'m2',set:'p2m'}],
   p:['"How many terraces are there? Everybody gives her a row."',`There are forty. It takes a while to get round them all.
     By dark, she's got a bean plant from every wall in the valley, in tins, and hats, and a boot. She's got more than she started with. She goes up and down, looking at them.
     hobb: It's *disgraceful*, she says. I've nowhere to *put* them.
     Dell's carried most of them. He's still carrying them.`,{lean:'p2',set:'p2p'}],
   h:['"Dell. Say that again. To her. Look at her when you do it."',`He'd rather do almost anything else.
     dell: I'd do it again, Mrs. Hobb. I'm sorry about your field. I'm *so* sorry. But I would.
     She looks at him for a long time.
     hobb: Well. At least you're not sorry for the wrong thing.
     She doesn't cross out his name. She doesn't speak to him until the harvest, either. Then she asks if the baby's got any *teeth*.`,{lean:'h2',set:'p2h'}],
   s:['"He loses this year\'s share. And from tonight, there are two names on that gate. Always."',`Nobody argues. You'd thought that somebody might.
     dell: That's fair.
     hobb: It's *more* than fair, says Mrs. Hobb. She sounds as if she'd rather like some of it back.
     The next name on the sluice is his. The one after it's hers. They've got to sit there, the two of them, all night, with one lantern.`,{if:known($,'s'),tag:'Known for being strict',lean:'s2',set:'p2s'}]});
  await twist($,a.id,`hobb: That's not what I was told to expect.
    She says it to the washing. It seems to agree with her.`)}}]);

// ---------- Tern: Signe’s biscuit ----------
T.side('case3','The Captain Will Hear You: Signe\'s Share',['tn-rask'],[{f:'pt-3',at:['larder',11,7,'An old man, with a basket for two'],who:[['halvard',12,7,-.4],['magnus',9,6,1.2]],text:$=>f($,'p3h')?'All of Skerry went out on the ice with lamps, for Signe Ness.':f($,'p3m')?'Signe Ness is on the list until spring.':f($,'p3d')?'Halvard brought it all back. He\'d wrapped every one.':f($,'p3p')?'Halvard Ness eats at a different house every night.':'Signe Ness is down in the book as "on leave".',run:async $=>{
  await tell($,`There's a man at the counter, with a basket. He's about seventy. He's got a very neat scarf. Magnus is holding two ration tins, and he isn't putting them in.
   Magnus sees you. He looks like somebody who's seen a lifeboat.`);
  await hello($,{m:`magnus: They say you're gentle. Would you… I can't. I've tried. I *can't*.`,s:`magnus: They say that you don't mind being the one who says it. Somebody's got to. I've been putting it off since *October*.`,h:`magnus: They say that you just… say things. How do you do it? Do you take a run at it?`,w:`magnus: They say that you can always see a way round. I've looked. I've been looking at this page for four *months*.`,p:`magnus: They say that you'd know what to do about a person. I only know what to do about a tin.`,d:`magnus: They say that you keep a list properly. I've not been. I've got to tell somebody.`,x:`magnus: I don't know what you'll say. I've asked about. Nobody does. But I've got to ask somebody who isn't from *here*.`});
  await tell($,`He takes you round behind the biscuit.
   magnus: That's Halvard Ness. He comes on a Tuesday, for two. Him, and Signe. She was my *teacher*. She taught everybody.
   magnus: She died in October. Nobody's said. He hasn't said. The ground's too hard. She's in the boathouse, under the good sail.
   magnus: He doesn't eat it. I've been in there. It's on her side of the table. There are four months of it. And I've got eleven children on half a biscuit, and I'm giving a dead woman a *whole* one, because I can't, I can't say it to him…
   Halvard's straightening his scarf. He's looking at the two tins.
   halvard: Is there something wrong with the *order*?`);
  const a=await choose($,'It\'s written in the book, in Magnus\'s best hand. "Ness, H. Ness, S. Two."',{
   h:['"Halvard. Where\'s Signe?"',`He looks at you. He looks at the tins. It goes on for so long that Magnus has shut his eyes.
     halvard: She's in the boathouse.
     He's never said it before. You can see it go through him, like cold water.
     halvard: She's *dead*. She's been dead since the… Oh. Oh, Signe.
     That night, everybody on Skerry goes out onto the ice with a lamp. They've all been waiting to be told that they could.`,{lean:'h2',set:'p3h'}],
   m:['"Leave her on the list, Magnus. Until spring."',`Magnus looks at you. He picks up his pencil, and he puts it down again.
     magnus: And the biscuit?
     You put yours on the counter. Everybody who came with you does it, too. It isn't very many. It's about a week.
     He gives him the two tins.
     magnus: Give her my best, he says. He gets it out without any trouble at all.`,{lean:'m2',set:'p3m'}],
   d:['"There are eleven children, Mr. Ness. It\'s got to come back."',`He doesn't say anything. He goes out. Magnus won't look at you.
     He's back in an hour. He's got it all in her basket. Four months. Every biscuit's been wrapped up in paper, and tied, with a bow.
     halvard: She'd be ashamed of me. She'd have made me stand in the *corridor*.
     Magnus counts them in. He has to do it three times. He can't see the numbers.
     The children have a whole one each. Nobody's told them why. One of them wants to know who tied the bows.`,{lean:'d2',set:'p3d'}],
   p:['"Who do you eat with, Mr. Ness?"',`halvard: I eat with my *wife*.
     You say, and on the other nights?
     It's not a big place. Una's got him on a Wednesday. The Blys have got him on a Thursday. By Saturday, there's a *rota*, and there's been a row about the Sundays. He brings Signe's tin with him, every time, and he puts it in the middle.
     halvard: From both of us, he says.`,{lean:'p2',set:'p3p'}],
   w:['"There\'s a mistake in your book, Magnus. She\'s crew. She\'s on *leave*."',`Magnus looks at the page. He looks at you. He gets out a ruler.
     He writes it in very carefully. "Ness, S. On leave. No ration required."
     magnus: It's the regulations, Halvard, he says. She'd have to come in and *sign* for it.
     halvard: Oh, says Halvard. Oh, well. If it's the regulations.
     He takes the one tin. He looks lighter. You don't think that it's the tin.`,{if:known($,'w'),tag:'Known for being shrewd',lean:'w2',set:'p3w'}]});
  await twist($,a.id,`Magnus shuts the book.
    magnus: I'd been told something quite different about you, he says. I shall put them *right*.`)}}]);

// ---------- Brendan’s Rest: bed nineteen ----------
B.side('case4','The Captain Will Hear You: Bed Nineteen',['br-full'],[{f:'pt-4',at:['wards',16,6,'A nurse, holding a cup of water'],who:[['nell',17,6,-1.4]],text:$=>f($,'p4d')?'Nell Osk nursed bed nineteen until he could stand.':f($,'p4p')?'You sat up with bed nineteen, for three nights.':f($,'p4s')?'Tam Rourke has a court date, and he\'s given eleven names.':f($,'p4h')?'There was a house with a blue door.':'He asked. She gave him the water. It didn\'t make it all right.',run:async $=>{
  await tell($,`She's standing in the middle of the ward with a cup of water. People are going round her. You don't think that she knows.`);
  await hello($,{m:`nell: You're the one who forgives people. Don't you *dare*.`,s:`nell: You're the hard one. Good. I want to talk to somebody hard. They're all so *kind* here.`,h:`nell: You're the one who says what's so. Say something. I can't tell what's so. I've been stood here for an hour.`,w:`nell: You're the clever one. Tell me how to do it without doing it.`,p:`nell: You're the one who… Somebody said that you'd *stop*. Nobody stops. It isn't their fault. There are nine hundred of them.`,d:`nell: You're the one who does what they're meant to. How do you make your *hands* do it?`,x:`nell: I don't know who you are. I think that's better.`});
  await tell($,`nell: Bed nineteen wants a drink.
   nell: He's got the fever. He's about forty. He's got a mark on his arm. It's an anchor, with a snake round it. They all had one. The ones who came to Corrie's Landing.
   nell: I was eleven. I was in the well.
   nell: He doesn't know. He calls me *love*. He says, "Any chance of some water, love?" He's got a really nice *voice*.
   Down the ward, Brother Anselm's peeling somebody an orange. He's seen. He hasn't come over. He's just moved his stool, so that he's between her and the bed.`);
  const a=await choose($,'The cup\'s shaking. It\'s only shaking a bit.',{
   d:['"He\'s a patient. You\'re a nurse. Until he can stand, that\'s all that either of you is."',`nell: And when he can stand?
     You say that that's a different question, and she can ask it then. You say that you'll be there.
     She looks at the cup. She does up her top button. She goes and gives it to him.
     It's eleven days. She's never late. She never says a word to him that isn't about his *temperature*. On the last day, she takes the needle out, and it doesn't hurt him at all.`,{lean:'d2',set:'p4d'}],
   p:['"Give me the cup. Go and lie down. I\'ll do his nights."',`She looks at you as though you'd spoken in another language. And then she gives you the cup.
     It's three nights. He talks. He's got a daughter. He doesn't know where. In between, you hold the basin.
     Nell sleeps for fourteen hours. When she wakes up, she goes and does bed twenty, and bed eighteen. She goes *round*.
     Nobody ever says anything about it. Anselm leaves you an orange. He's peeled it.`,{lean:'p2',set:'p4p'}],
   s:['"He gets well. And then he answers for it. In a court. By name."',`She's stopped shaking.
     nell: Properly? With a judge?
     You write it down, there and then, on the back of a chart. You read it out to him, when he's clear enough to hear it.
     rourke: Aye, he says. I wondered when. I'd sooner that it was while I could remember them all.
     He gives you eleven names. He gives you the *boat*. She brings him his water after that. She wants him to live. She wants it a good deal.`,{lean:'s2',set:'p4s'}],
   h:['"Tell him where you\'re from."',`She walks up to the bed. You don't think that she'd decided to.
     nell: I'm from Corrie's Landing.
     He shuts his eyes. He doesn't say anything for so long that you think he's gone.
     rourke: There was a house with a blue door. There was a kiddie down the well. I saw her hair. They said, "Anyone in there?" And I said, "No. There's nobody. It's dry."
     rourke: I've never known if she got out.
     The cup's on the floor. She's got hold of the end of the bed with both hands.
     nell: It was my door, she says. It was *me*.`,{lean:'h2',set:'p4h'}],
   m:['"He\'s been trying to say something for an hour. It isn\'t about the water."',`You go with her. Anselm's got up, off his stool. He's holding out a chair, for whoever wants it.
     rourke: I've done some things, love, says bed nineteen. I'd like to tell somebody, before I… You've got a kind face.
     She hasn't. She's got a face like a shut door. She sits down.
     It takes him all night. She doesn't let him off any of it. In the morning, she holds the cup for him.
     nell: It isn't all right, she says. It's never going to be all *right*. Drink your water.`,{if:known($,'m'),tag:'Known for mercy',lean:'m2',set:'p4m'}]});
  await twist($,a.id,`Anselm's looking at you over the top of his glasses.
    anselm: Forgive me, he says. I had been told about you, and I believed it. It's a bad habit.`)}}]);

// ---------- Secunda: the drawer ----------
S3.side('case5','The Captain Will Hear You: The Bottom Drawer',['a3-powers'],[{f:'pt-5',at:['long',30,5,'A man with a drawer under his coat'],who:[['sprott',31,5,-1.4]],text:$=>f($,'p5h')?'They read out every page, on the Long Mile. It took a week.':f($,'p5m')?'There were four hundred and twelve pages. They boiled a very big urn.':f($,'p5d')?'It\'s locked up for twenty years. There are two keys.':f($,'p5p')?'They came and got their own pages, at night, one at a time.':'You read out three names. They were the three who\'d asked.',run:async $=>{
  await tell($,`It's a whole drawer. He's got it under his coat. He's walking as if he'd got a bad leg, and it was made of wood, and it had a brass handle.`);
  await hello($,{m:`sprott: Captain. They say that you let people off. I need to know if you'd let off *four hundred*.`,s:`sprott: Captain. They say you're severe. I'm hoping that you are. I'm *afraid* that you are.`,h:`sprott: Captain. They say that you think people ought to know things. I'd like to hear you say it when you've seen what it *is*.`,w:`sprott: Captain. They say you can keep a secret. I've got four hundred and twelve.`,p:`sprott: Captain. They say that you think about the people. It's *all* people. That's what's in it.`,d:`sprott: Captain. They say that you'd never open somebody else's letter. I've opened them all. It was my *job*.`,x:`sprott: Captain. I've asked eleven people what you'd do. I got eleven answers.`});
  await tell($,`sprott: I'm Filing. I've been Filing for twenty years. This is the bottom drawer.
   sprott: It's who told. If you told the Order something about somebody, you got a page. A neighbor who'd said something. A cousin with a radio. They got extra air, for it. Or they got left alone. That was usually it. They got *left alone*.
   sprott: Four hundred and twelve. It's one door in nine.
   sprott: Everybody knows that there's a drawer. They're all looking at each other. There was a man hit with a *chair* this morning, and he isn't even in it.
   He's stopped. He's stroking the handle.
   sprott: My wife's in it. She doesn't know that I know. It was about her sister.`);
  const a=await choose($,'There are people all along the Mile, not quite watching him.',{
   h:['"Open it. Read it out. All of it, and every name."',`It takes a week. It's the worst week that anybody can remember.
     There are nine engagements broken off. There's a man who moves his bed out onto the street. On the second day, a woman stands up, in front of everybody, and says it *herself*, before they get to her. And somebody goes and stands next to her.
     By Friday, there's a queue to say it. It goes right round the clock.
     Nobody's looking at anybody sideways. They all know. It's a good deal quieter.`,{lean:'h2',set:'p5h'}],
   m:['"There\'s an urn in the tea shop. It\'s always short of fuel."',`You do it at three in the morning. He puts them in one at a time. He doesn't read them. He knows them.
     When he gets to one of them, he stops. He holds it for a bit.
     sprott: There, he says. It goes up quite quickly.
     They all know, by breakfast. Nobody ever finds out who. Everybody on the Mile is very, very *kind* to everybody else, for years. You're never quite sure what it's made of.`,{lean:'m2',set:'p5m'}],
   d:['"Lock it up. Twenty years. Write the date on it, and let everybody see you do it."',`sprott: Twenty.
     You say that the children ought to know. You say that their parents ought to have time to tell them first.
     There's a box with two locks. Ledger's got one of the keys. Mrs. Pruett's got the other. It's on a shelf in the Residency, where anybody can go and look at the outside of it.
     They do, too. They stand there. You can see them counting.`,{lean:'d2',set:'p5d'}],
   p:['"It\'s one page each. Let them come and fetch their own."',`He puts a lamp outside Filing. He sits there, every night, with the drawer. He looks at the wall.
     They come one at a time, with their collars up. Some of them burn it on the step. Some of them take it two doors down, and stand there for a long time, and *knock*.
     On the ninth night, there's one page gone that he didn't see go.
     When he gets home, there's soup. There's a piece of paper, under the bowl.`,{lean:'p2',set:'p5p'}],
   s:['"I don\'t want the names of the people who told. I want the names of the people who *asked*."',`sprott: …It's on the back. It's initialed. Nobody ever turns it *over*.
     You turn it over. You turn over four hundred and twelve of them. It's the same three sets of initials.
     You read them out, on the Long Mile, at noon. There are three men, and they've all got a very nice coat.
     And then you hand the pages back, face down. You hear somebody start to cry. You hear somebody *else* say, "It's all right. They asked me, too."`,{if:known($,'s'),tag:'Known for being strict',lean:'s2',set:'p5s'}]});
  await twist($,a.id,`sprott: Well, says Mr. Sprott. That's the twelfth answer.
    He shifts the drawer to the other arm.`)}}]);

// ---------- Chicago: they write back ----------
const MAIL={
 p1h:`lhetty: "Dear Captain. He's teaching me chess. He cheats. He says that it's his *mind*. Joe's got a berth on the *Perpetua*, in the kitchens. Mr. P. wrote him the letter. Yours, H. Pike."`,
 p1m:`lhetty: "Dear Captain. He's never found out. He tells me about the thief. He's got a mustache now. I do his shirts first, and I do them best. Some nights I nearly say it. Yours, H. Pike."`,
 p1s:`lhetty: "Dear Captain. Nineteen months to go. I bring it up on the first, in an envelope, and he makes me sit down and have a sherry. I think he'll be sorry when it's done. I think that I will. Yours, H. Pike."`,
 p1w:`lhetty: "Dear Captain. I told him. In the end. I couldn't stand him being so *happy*. He said, 'I know, my dear. It had been *cleaned*.' Yours, H. Pike."`,
 p1p:`lpenh: "Dear Captain. My valet has lost my hat, my spectacles, and the dog. I haven't got a dog. I have never been so well looked after in my life. Yours, A. Penhallow."`,
 p2d:`ldell: "Captain. A hundred and sixty nights. She came up and sat with me, last week. She said that it was to check. Hope can stand up, if she's got hold of my nose. D. Harrow."`,
 p2m:`lhobb: "Captain. It was a thin winter. I'll not pretend that it wasn't. I've been asked to be godmother. I said I'd *think* about it. I've made a shawl. E. Hobb."`,
 p2p:`lhobb: "Captain. I have beans in the bath. I have beans in the *clock*. Forty people come round to see how their row's getting on. I haven't had a minute to myself since you left. E. Hobb."`,
 p2h:`lhobb: "Captain. She's got two teeth. I've been and seen. I told him that I'd have thought less of him, if he'd said the other thing. I told him not to let it go to his head. E. Hobb."`,
 p2s:`ldell: "Captain. There've been two of us on that gate, every night. Nobody's lost a field. Me and Mrs. Hobb get the Thursdays. She's taught me to knit. D. Harrow."`,
 p3h:`lhalvard: "Dear Captain. We put her in at the new moon. The whole school came. Some of the school are sixty. I shut the boathouse. It's a good sail, and somebody ought to have the use of it. H. Ness."`,
 p3m:`lhalvard: "Dear Captain. The ice went out on Tuesday. I went to see Magnus, and I asked him for his pencil. He had it ready. I think that he's had it ready for some time. H. Ness."`,
 p3d:`lhalvard: "Dear Captain. I teach on Mondays now. Sums. There are eleven of them. Whoever gets them all right has a biscuit with a bow on it. I've noticed that they all get them all right. H. Ness."`,
 p3p:`lhalvard: "Dear Captain. I have gained nine pounds. There has been a *vote* about the Sundays. I told them all about how we met. I've told it at eleven tables. It's getting better. H. Ness."`,
 p3w:`lhalvard: "Dear Captain. I know what Magnus wrote. I was married to a teacher. It was the kindest bit of bad bookkeeping that I ever saw. I signed it for her, in the spring. H. Ness."`,
 p4d:`lnell: "Captain. He walked out on his own feet, and I asked my question. He answered it. I'm not going to tell you what it was. I'm on days now. I'm *good* at it. N. Osk."`,
 p4p:`lnell: "Captain. I found out what you did with your three nights. Nobody told me. It was on the chart, in your writing. 'Water, 0200.' 'Water, 0315.' I've kept it. N. Osk."`,
 p4s:`lnell: "Captain. There was a judge. She had a cold. She read out every name from Corrie's Landing, and she took her time. He stood up for the whole of it. I'd thought that I'd feel more. I slept, though. N. Osk."`,
 p4h:`lnell: "Captain. He's all right. He's painting. The brothers gave him a job. I came on shift this morning, and he's done the ward door. I'll give you one guess what *color*. N. Osk."`,
 p4m:`lnell: "Captain. He died on the Friday. I was there. I hadn't meant to be. I didn't forgive him. I just held the cup. Brother Anselm says that he's not at all sure that there's a difference. N. Osk."`,
 p5h:`lsprott: "Dear Captain. My wife stood up on the Thursday. Her sister threw a shoe at her. It was quite a good shot. They're having dinner. I'm to bring a pie. Yours, E. Sprott."`,
 p5m:`lsprott: "Dear Captain. She asked me last night if I'd ever read it. I said, 'Read what?' We've been married for thirty years. I think that that's the nicest thing I ever said to her. Yours, E. Sprott."`,
 p5d:`lsprott: "Dear Captain. It's nineteen years, now, and a bit. My wife's started to tell me. She does it a sentence at a time. She's got as far as the *hat*. Yours, E. Sprott."`,
 p5p:`lsprott: "Dear Captain. There are six pages left. I still put the lamp out. The soup was very good. Neither of us has mentioned it. I had two bowls. Yours, E. Sprott."`,
 p5s:`lsprott: "Dear Captain. They've been made to work in Filing. All three of them. I'm their *supervisor*. I've started them on the top drawer. It's paper clips. Yours, E. Sprott."`};
C.side('case6','The Captain Will Hear You: The Mail',$=>f($,'ci-winnie')&&judged($)>0,[{f:'pt-6',at:['union',24,11,'A mail carrier, with a very old bag'],who:[['dolores',25,11,-1.4]],text:'They wrote back.',run:async $=>{
  const got=Object.keys(MAIL).filter(k=>f($,k));
  await tell($,`She's got a leather bag. It's got an eagle on it. She's got the hat, and the shorts, and she's wearing two pairs of socks.
   dolores: You the captain? I've been looking all over. I had you down for *taller*.
   dolores: It came in on the radio. All night. Wilf read it out, and Winnie typed it up. I said, "Well, that's *mail*." I haven't had any mail to carry since I got the job. I'm the ninth one. It goes down in the family.
   She licks her thumb. She counts them out.`);
  for(const k of got)await tell($,MAIL[k]);
  await tell($,got.length>3?`You've got to the end. You go back, and you read them all again.`:`That's all of them. You turn the last one over, in case there's something on the back.`);
  await hello($,{m:`dolores: I heard about you. They say that you've got a soft spot. I said, "How big?" They said, "It's about the size of a *person*."`,s:`dolores: I heard about you. They say that you're tough. That's okay. My mother was tough. You always knew that she'd be *there*.`,h:`dolores: I heard about you. They say, if you want to know, ask the captain. If you *don't* want to know, don't ask the captain.`,w:`dolores: I heard about you. They say that you've got more angles than the Flatiron Building.`,p:`dolores: I heard about you. They say you walk into a room, and you go straight to whoever's by themselves.`,d:`dolores: I heard about you. They say if you tell somebody that you're coming, they can go ahead and put the kettle on.`,x:`dolores: I heard about you. I heard about nine *different* yous. I like a person who takes them as they come.`});
  await tell($,`dolores: So can I ask you something? It's not official. My two boys aren't speaking. They both want me to say who's right.
   dolores: How do you *do* it?`);
  await choose($,'She\'s got her hat in her hand. She\'s really asking.',{
   stay:['"I guess. And then I stay, and see what I\'ve done."',`dolores: You *stay*.
     She thinks about it.
     dolores: Huh. That's the part that I'd been leaving out.`,{lean:'h2'}],
   cold:['"I look for whoever\'s cold. I start with them."',`dolores: That's the little one. He never says. He just stands there with his coat open.
     She's put her hat back on.
     dolores: You know what? I'm going to go home by way of the *little* one.`,{lean:'p2'}],
   me:['"I think about the times when it was me."',`dolores: Oh, boy, she says. I could tell you some *stories*.
     You say, tell them.
     dolores: …Yeah. Yeah, maybe I should. Maybe I ought to tell them the one about the *car*.`,{lean:'m2'}],
   line:['"I ask what I promised. Then there\'s usually only one thing left."',`dolores: I promised their dad that I'd keep them in the same *house*.
     dolores: Well. That does cut it down.`,{lean:'d2'}],
   both:['"I tell them that they\'re both right, and I lock them in the kitchen."',`dolores: Does that work?
     You say that it depends what's in the kitchen.
     She's laughing. She's got a laugh like a dropped tray.`,{lean:'w2'}]});
  $.set('mail-in')}}]);
export function judged($){return ['pt-1','pt-2','pt-3','pt-4','pt-5'].filter(k=>f($,k)).length}
