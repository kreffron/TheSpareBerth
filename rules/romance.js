// Falling in love, or not. Juno, Neve, Caldis, Cass and Moru; one step at a time, and at every step you say how far it goes.
//   S.heart[id]: 0 nothing, or you've said no. 1 warm. 2 close. 3 together. S.heartAt[id]: how many homecomings there'd been when it last moved
//   ro-<id>-<n>   that step's happened      ro-door-<id>, ro-vow-<id>   how the last night before Secunda went      ro-over-<id>   it stopped
// Tomas is married, and Ledger's an audit machine in a hat. They get an evening each as well, and it isn't a smaller thing.
// Nothing here is ever more than a kiss. After that, somebody shuts the door.
import {tell,choose,aboard} from './kit.js';import {HOME} from './story.js';import {rank} from './bonds.js';import {doneOf} from './leave.js';
const f=($,...x)=>$.has(...x);
export const FIVE=['juno','neve','caldis','cass','moru'];
const NAME={juno:'Juno',neve:'Neve',caldis:'Caldis',cass:'Cass',moru:'Moru',tomas:'Tomas',ledger:'Ledger'};
export const level=($,id)=>($.S.heart||{})[id]||0;
const put=($,id,n)=>{($.S.heart||={})[id]=n;if(n>=3)$.set('love-'+id)},you=$=>$.S.hero?.name||'Captain';
// far: as far as this step goes. some: a little closer. hold: leave it where it is. back: no, or not any more
//   [what you say or do, what comes of it]
const STEP={
juno:[
 {label:'Juno, with two mugs',say:$=>`She's got two mugs, and she's pushed one of them along the bench with her elbow, so that it won't look like anything.
   juno: It's not for you. It's spare.
   It's got your sugar in it.
   juno: I was counting heads, coming back aboard. I don't know I'm doing it. One, two, three. And I noticed that I start with you, now. I always used to start with the door.
   She drinks some of hers. It's much too hot, and she isn't going to say so.`,q:'She\'s looking at the wall. It\'s quite a good wall.',
  far:['"I start with you as well."',`juno: …Do you.
     She goes on looking at the wall.
     juno: Right. Well. Drink your tea.
     She's left her elbow where it was. It's against yours.`],
  some:['"It\'s got my sugar in it."',`juno: Has it? That's careless of me.
     Her ears have gone pink, just along the top.`],
  back:['"That\'s a good habit, in a pilot."',`juno: It is, isn't it?
     She's taken it just as it was meant, and there's no harm done. You finish the tea.`]},
 {label:'Juno, holding your coat',say:$=>`juno: Come on. Put that on. I've found a wall.
   It's at the far end of the dock, and it's still warm from the engines. You can see all of the sky from it. She's brought a flask and a blanket, and she puts the blanket down between you, like somebody marking a border.
   juno: I used to sit on a step with Marlon. So I know how it goes. You lean, and then you're leaning, and then somebody's on Merope with a shop.
   juno: I'm only saying. I'm going to be slow. I'm going to be so slow you'll think I've stopped.`,q:'She\'s squared off the corners of the blanket.',
  far:['Fold up the blanket.',`She watches you do it.
     juno: That was my border.
       you: I know.
     juno: …That's not slow.
     It's her that kisses you, though. She does it the way that she lands. She looks for a long time, and then she's just there, and you don't feel the bump.`],
  some:['Put your hand down on the blanket, palm up.',`Nothing happens for about ten minutes.
     Then there's a hand in it. It's rough, and it's very warm. Neither of you looks down, in case it goes away.`],
  hold:['"Be as slow as you like. I like the wall."',`juno: Yeah?
     She leans. It's only a bit. You can hear her not counting anything.`],
  back:['"I\'d sooner we stayed as we were."',`juno: Right.
     She thinks it over, fairly, the way that she thinks about weather.
     juno: I'd sooner know. Most people let you go on sitting there. Pass us the flask.`]},
 {label:'Juno, still in her helmet',say:$=>`She's shouting before she's got the helmet off.
   juno: You came back for *me*! There were two of them still out there, and you went straight past them, and you came back for me!
   juno: Sixteen years I did that. You go to the nearest. You don't go to the one you like. You go to the *nearest*.
   She throws the helmet at the bunk. It bounces.`,q:'She\'s shaking. She\'d be furious if you said so.',
  far:['"You\'re right. Next time I\'ll go to the nearest."',`juno: Promise.
     You promise. It's a horrible thing to have to promise anybody.
     She's got hold of the front of your coat, and she doesn't let go of it for a good while.
     juno: Good. I couldn't love somebody who wouldn't.
     She hears what she's said. So do you. Nobody takes it back.`],
  some:['"I\'m not promising you that."',`juno: Then I'm going to be frightened of you, every time I'm in trouble.
     She doesn't walk out. She walks as far as the door, and back again.
     juno: I'm so *angry*. Budge up.`],
  back:['"Then we\'d better not do this at all."',`It takes her a second.
     juno: No. I expect that's sense.
     She picks up the helmet. She's put a dent in it. She looks at the dent.
     juno: I'm still counting you. You don't get a say in that.`]},
 {label:'Juno, on your doormat',say:$=>`juno: It's tomorrow, then. Secunda.
   She's standing in your doorway, in her socks. She's never once come in further than the mat.
   juno: I can't sleep. Third frame's going. I lie there and I listen to it.`,q:'The mat says MIND THE STEP. She\'s minding it.',
  door:['"Shut the door. You\'re letting the warm out."',`juno: Which side of it?
       you: Whichever you like.
     She thinks about it for about as long as it takes to cross a mat.
     The door shuts. Somewhere down the port side, the third frame gives a creak, and then another one. Nobody gets up to see to it.`],
  vow:['Give her the spare key. "For after."',`juno: After what?
       you: After all of it. For whenever you're in.
     She's got a bit of string round her neck, with Imani's first tooth on it, in a washer. She threads the key on next to that.
     juno: You'd better be there, then. I'm not having a key to an empty room.`],
  hold:['Sit down on the mat with her, and listen to the frame.',`It goes about once a minute. After a while you're both waiting for it.
     She's asleep by one o'clock, with her head on your shoulder and her mouth open. She did tell you that she snored.`],
  back:['"We ought to stop this, before it gets any harder."',`juno: It's Secunda that's hard. This was the easy bit.
     She nods, though. She pulls her socks up. She says good night to you the same as she always has, and she means it just as much.`]}],
neve:[
 {label:'Neve, upside down',say:$=>`She's hanging by her knees from the cargo rail. She's been there for some time, and her face has gone the same color as her hair.
   neve: I think better like this. It all runs down to the right end.
   neve: Can I ask you something? You can say no. Only, you've got to say it out loud. I'm rubbish at working it out.
   neve: When you come in, I go sort of *loud*. I can hear me doing it. I've been trying to think what it's for.`,q:'She\'s turning round, very slowly, on one knee.',
  far:['Hang upside down next to her.',`It takes you three goes. All the blood in your body comes to have a look at your ears.
     neve: You're really bad at this.
       you: I know.
     neve: …Your hair's funny.
     She puts out a finger and gives you a push, quite a gentle one, so that you swing.`],
  some:['"I like the loud."',`neve: *Do* you?
     She falls off the rail. She says that she meant to.`],
  back:['"I think you\'re just pleased to see people."',`neve: Oh. Yeah! Yeah, it could be that.
     She swings for a bit, having a think about it.
     neve: I am, you know. I'd never noticed.`]},
 {label:'Neve, with her boots on',say:$=>`neve: I've never done a *normal* one. An evening. Tomas says that people go for a walk.
   So you go for a walk. You walk along the dock, and she walks along the top of things next to it. She's bought something hot in a bit of paper, and neither of you can work out what it is.
   neve: I've got a thing about doors. You know that. If there's somebody between me and the door, then I start doing sums.
   She's stopped chewing.
   neve: You've been between me and the door for an hour. I only just noticed.`,q:'She\'s looking past you, at the way out, and then not at it.',
  far:['Move out of the way.',`neve: No, *don't*.
     She's got hold of your coat.
     neve: Stay there. I want to see if it does it again.
     She kisses you very quickly, as if she were taking something off a shelf. She looks round to see whether anybody saw. Then she does it again, a lot slower, and she doesn't look round at all.`],
  some:['Stay exactly where you are.',`neve: They've stopped. The sums. It's just gone *quiet*.
     She leans back on you, a bit at a time, like somebody trying out ice. It holds.`],
  hold:['"How are the sums doing now?"',`neve: There's only the one left. It's how much of this there is.
     She gives you the bigger half.`],
  back:['"I think we\'re better at being friends."',`neve: Okay. Yeah.
     neve: Thanks for saying. Mostly people just stop coming in.
     She gets you round the neck, in quite a friendly sort of headlock, and that's the end of it.`]},
 {label:'Neve, and a bag by the door',say:$=>`There's a bag by her door. It's done up.
   neve: I'm not going anywhere! I just packed it. I got up in the night, and I did it, and I don't even remember.
   neve: It's what I do. It's when there's something I'd mind about.`,q:'It isn\'t a big bag. It\'s all that she\'s got.',
  far:['Go and pack one of your own. Put it down next to hers.',`neve: What's that for?
       you: In case.
     She looks at the two bags. She's working it out on her fingers.
     neve: So if I went, then you'd… That's the *stupidest* thing that I've ever…
     She unpacks the pair of them. She does it all in one go, into one drawer. You find your socks in with hers, for weeks.`],
  some:['"Leave it there. It can just be a bag by a door."',`neve: Doesn't it bother you?
       you: It'd bother me if you hid it.
     At the end of the week it's still there. Somebody's put a plant on top of it.`],
  back:['"I don\'t want to be something that you have to pack for."',`neve: No.
     neve: It's not you. I'd want it to be you. I think I've got to do a whole lot of just stopping in one place, first. By myself.
     She unpacks it on her own. She leaves her door open while she does it, so that you can see.`]},
 {label:'Neve, with a pillow',say:$=>`She's brought her own pillow. She's holding it in front of her, like a tray.
   neve: I wasn't *assuming*. I just carry it about, sometimes.
   neve: It's Secunda tomorrow. I keep on thinking about who's going to be between me and the door. And then I thought, well, I know who I'd *like*.`,q:'She\'s seen that there\'s a bolt on your side.',
  door:['Show her how the bolt works. Leave it to her.',`She slides it across. She looks at it. She slides it back again, and she leaves it undone.
     neve: There.
     The door shuts, though. It shuts by itself, because Tomas has mended it. You don't hear the pump all night. You ask her in the morning, and she says, what pump?`],
  vow:['"Then that\'s where I\'ll be. Every time."',`She's got something in her other hand. It's a screw, about an inch long, and it's gone brown.
     neve: It's off the box. The first one. The one that I got out of. I've never shown it to anybody.
     neve: It's not *worth* anything.
     You've got a button, off the coat that you were wearing the day you met. You swap.`],
  hold:['"Bring it in. You can have the bunk. I\'ll have the floor."',`She has the floor. She's asleep before you've finished arguing about it. She's got one foot in the corridor.`],
  back:['"Not tonight. And I think, not after, either."',`neve: Okay.
     She gives you the pillow anyway. She says that yours is rubbish.`]}],
caldis:[
 {label:'Caldis, and a table for two',say:$=>`He's laid the end of the galley table. There's a cloth on it. It's a clean bandage, but he's ironed it.
   caldis: I've been told that I flirt with everybody. It's perfectly true. One does it the way that other people whistle.
   caldis: I only mention it because on Tuesday I noticed that I'd stopped. With you. I sat there like a fence post. I didn't say one charming thing for the whole of dinner.
   caldis: I've been rather worried about it.`,q:'He\'s straightening a spoon that\'s straight.',
  far:['Sit down. "So what do you do when you mean it?"',`caldis: I've no idea. It's never come up.
     He pours you out some water, as though it were the last of a good year. His hand isn't altogether steady.
     caldis: I believe that one *listens*. Do go on. Say anything.`],
  some:['"I did notice. I thought that you had a toothache."',`He laughs until he has to hold on to the table.
     caldis: I wish I had. I'd know what to take for it.`],
  back:['"You don\'t have to be charming with me. That\'s all that is."',`caldis: No. No, I suppose that I don't.
     caldis: What a restful person you are.
     He won't waste the cloth. You have a very good sandwich on it.`]},
 {label:'Caldis, who\'s borrowed a balcony',say:$=>`He's borrowed a balcony, and he won't say whose. There's a band playing, a good way off, for somebody else's party.
   caldis: I ought to be able to dance. A man came in for it, twice a week, from when I was five. I can do a dozen sorts.
   caldis: Only, I've never done it with anybody unless one of us was being paid to be there. I wondered what it was like.
   He's taken off the glove, and put it in his pocket. He doesn't seem to know what to do with the hand.`,q:'The band\'s got to the end of something. It starts on something else.',
  far:['Take the hand. Don\'t dance.',`caldis: That isn't one of the dozen.
     caldis: I'm going to stop talking, now. I thought I ought to warn you. It doesn't often happen.
     He kisses you like somebody opening a letter that he'd been told not to expect. Afterward he looks quite frightened, and about ten years younger.`],
  some:['Dance. Badly.',`You tread on him. He treads on you, out of courtesy. By the third tune you've got it so wrong that it's very nearly a new sort.
     You've had hold of his bare hand the whole time. There's a scar across it. He's told you about it four times, and it's never been the same story.`],
  hold:['"Tell me about the man who came in twice a week."',`So he does. It's funny, and then it isn't, and then it is again. You never get round to the dancing.
     caldis: Nobody's ever asked about *him*.`],
  back:['"I\'d only tread on you. Let\'s just listen."',`caldis: Ah.
     He's quick. He's always been quick. He bows, and it's a real one, and he puts the glove back on, one finger at a time.
     caldis: I shall be insufferable for a week, and then I shall be your friend. I'm told that I'm rather good at it.`]},
 {label:'Caldis, not being funny',say:$=>`caldis: I told you on Sunday that I'd slept well. I hadn't. I'd been up all night, walking about.
   caldis: It's such a *small* one. I don't know why I said it. I've done it all my life. One smooths things.
   caldis: I find that I don't want to smooth you.`,q:'He\'s standing quite still, for him.',
  far:['"Then tell me one true thing a day. That\'s the rent."',`He thinks about it. It seems to be costing him something.
     caldis: Today's is that I'm afraid of swans.
     He tells you one every day, after that, generally at breakfast, generally with his mouth full. Some of them aren't about swans.`],
  some:['"I knew. I was waiting to see whether you\'d say."',`caldis: You knew?
     He sits down. He looks like somebody who's been carrying a tray for thirty years, and has just been told that there's nothing on it.`],
  back:['"I can\'t be with somebody that I have to check."',`caldis: No. I wouldn't, either. I've met him.
     caldis: That was a true one. Do put it down to my account.`]},
 {label:'Caldis, lost for words',say:$=>`caldis: I'd got something exquisite ready. I worked on it all through dinner. It had a *moon* in it.
   caldis: It's gone. I got as far as your door, and it's gone straight out of my head. I've only got what was underneath it.
   caldis: I'd like not to be by myself tonight. That's all it was. It wasn't even very well put.`,q:'He has his hand flat on the door frame, as if the ship might move.',
  door:['"It\'s the best thing you\'ve ever said. Come in."',`He shuts the door behind him with his back, as though somebody might take it away.
     In the morning there's a glove on your chair. He's forgotten it. He doesn't come back for it until noon.`],
  vow:['"Say one more thing that\'s underneath."',`He goes quite white. Then he borrows your pencil.
     Among his people there's a name that you're only ever called by one person. It's what his nurse used. He can't say it out loud, so he writes it down, and he makes you eat the paper.
     It's a very short name. It suits him.`],
  hold:['"Tell me the one with the moon in it."',`He can't. He tries for two hours. It's the best evening that you've had in months, and at the end of it he goes off to his own cabin, still trying to remember what it rhymed with.`],
  back:['"I can\'t. I\'m sorry. Not any more."',`caldis: Then I'm glad I lost the speech.
     He kisses your hand. He's never done that before, not properly. He did it to everybody on the *Perpetua*.`]}],
cass:[
 {label:'Cass, about to knock',say:$=>`He has his hand up to knock. He's had it there for some time. He's been leaning on the door, and it's left a mark on his forehead.
   cass: Sir! I was just checking the door, sir. It's a good door.
   cass: I've got a question, sir. I've looked it up, and it isn't in the book. It's what you do if you're on watch, and there's somebody that you'd sooner look at than the board.
   cass: Hypothetically, sir.`,q:'He\'s at attention. His ears aren\'t.',
  far:['"You ask them if they\'d like to stand the watch with you."',`cass: …Would you like to stand the watch with me, sir?
     It's four hours. Nothing comes in. He shows you where all of the stars ought to be, and he gets two of them wrong, and he doesn't notice until the morning. Nor do you.`],
  some:['"What does the board think about it?"',`cass: It hasn't complained, sir.
     He goes off down the corridor. He walks into the fire bucket.`],
  back:['"You put it in the log, and you get over it. It happens to everybody, on a small ship."',`cass: Yes, sir. That's very clear. Thank you, sir.
     He does look relieved, under the red. He salutes the door.`]},
 {label:'Cass, in his good uniform',say:$=>`He's had the creases in for so long that they've gone white.
   cass: I didn't know what people did, sir. So I asked everybody. Juno said food. Neve said roofs. Ledger gave me a list. So I thought we'd do all of it, sir, in order, and you could say when.
   You've had food. You've been on a roof. You're on number six, which is "Silence, companionable, ten minutes."
   cass: I make that ten, sir.`,q:'He\'s got the list on his knee. Some of it\'s been underlined.',
  far:['"What\'s number seven?"',`He looks. He folds the list up, and puts it in his top pocket, and does up the button.
     cass: It just says "Ask."
     cass: Can I, sir?
     You tell him that if he calls you "sir" while he's doing it, then he'll be scrubbing out the tanks.
     cass: Yes, {name}.
     It's a good, careful, serious sort of a kiss. He's got his eyes shut.`],
  some:['Take the list off him. Hold his hand instead.',`cass: That's number eight, sir.
     cass: I don't mind doing them out of order.`],
  hold:['"Let\'s do number six again."',`cass: Yes, sir.
     It's a good deal longer than ten minutes. He doesn't say so. You can feel him not saying so.`],
  back:['"Cass. I think I\'d sooner be your friend."',`He doesn't go red, for once. He goes quite pale, and he stands up very straight.
     cass: Yes, sir. I'd like that too, sir, if it isn't in the way. I'd have to look up how.
       you: You're already doing it.
     cass: Oh. *Good*, sir.`]},
 {label:'Cass, with a form',say:$=>`cass: It's a Declaration of an Interest, sir. I thought I'd better. And I got as far as Section Four.
   cass: It says I can't be under your command, sir. Not if. It says one of us has got to transfer, or else we've got to stop.
   You've never seen him look at a form as though he'd like to hit it.`,q:'It\'s in triplicate. He\'s filled in all three.',
  far:['"We aren\'t the Patrol, Cass. Under \'Commanding Officer\', put \'Nobody.\'"',`cass: But then who do I, sir? Who am I…
     He's reading it through again, with his finger under the words.
     cass: Then I'm only here because I want to be.
     He's got it framed. It's over his bunk. He's very proud of the bit where it says "Nobody."`],
  some:['Tear it up.',`cass: Sir, that's… There's another two.
     You tear up the other two.
     cass: I've got a copy in my locker, sir.
     He goes to get it. He tears that one up himself. It takes him three goes, and then he's sorry about the mess, and he sweeps it up.`],
  back:['"Section Four\'s got a point."',`cass: Yes, sir. It's quite well written.
     He fills in the last box. His writing doesn't change at all.
     cass: I'd sooner stay and not, sir, than go and… I'd sooner stay.`]},
 {label:'Cass, off duty',say:$=>`cass: I've handed over the watch, sir. To Ledger. He said, "I relieve you," and he *winked*. I didn't know he could.
   cass: So I'm off duty, sir. I don't know that I've ever been off duty. I thought I'd come and tell you.
   He's got his cap in his hands. He's turning it round by the brim.`,q:'There\'s a hook on the inside of your door.',
  door:['"Hang it up."',`He looks at the hook. He looks at which side of the door it's on.
     He hangs it up. He makes sure that it's straight.
     The door shuts. Nothing comes in on the board all night. Ledger says so, at breakfast, in front of everybody.`],
  vow:['"What would you be doing now, if you were on?"',`cass: The log, sir. It's the last thing that I do. I put you in it. Under "Present."
     cass: I've done it every night since Post Eleven. It's only one word. I'd like to go on writing it, sir. For good, if that's in order.
     He's got it with him. You sign underneath. There isn't a box for it, so he rules one.`],
  hold:['"Then come and not be on duty in here for a bit."',`You play cards. He doesn't know how to cheat, and you teach him, and he's terrible at it. He tells you every time.`],
  back:['"Go and get some sleep, Patrolman."',`It's the "Patrolman" that does it. He understands all of it, at once.
     cass: Yes, sir. Good night, sir. I'll still be putting you in, sir. Under "Present."`]}],
moru:[
 {label:'Moru, and a needle with no thread in it',say:$=>`She's sewing. There isn't any thread in the needle. She looks at it, and she looks at you, and she puts it down.
   moru: I am two hundred and twenty. I am having a husband, a long time ago, and he is a good man, and he is laughing like a drain. And I am thinking, that is the end of that.
   moru: And this week I am catching myself listening for your boots.
   moru: It is very silly. I am enjoying it.`,q:'All of the bells on her sleeves have gone quiet, to hear.',
  far:['Sit down next to her. "I\'ve been walking louder."',`moru: Hah! I am *knowing* it!
     The bells go, up one arm and down the other. She moves over. It takes some time, and when she's finished there's exactly enough room for you.`],
  some:['"They squeak. I\'ll get them seen to."',`moru: You are not touching them.`],
  back:['"I\'m glad that somebody\'s listening for them."',`moru: Yes. That is also a good thing to be. There are never too many of those.
     She threads the needle.`]},
 {label:'Moru, who\'d like to look at some water',say:$=>`moru: We are going to look at some water. Bring a coat.
   It's a long way down to it. She takes the stairs one at a time, and people move their chairs for her. She gets you each a cup of something that smokes.
   moru: When my husband is dying, he is asking me to leave the door open. I am saying, it is cold. He is saying, "I know, but you are never knowing who is coming."
   moru: A hundred and sixty years, I am leaving it open. I am thinking that it is for everybody else.`,q:'Her cup\'s about the size of your hat.',
  far:['"Nobody\'s shut it."',`moru: No.
     She bends down. It's like having a tree lean over to speak to you. She smells of tea and wool and somebody's kitchen.
     She kisses you once, without any hurry whatever. Two hundred and eleven bells have an opinion about it.
     moru: There. Now they are all knowing.`],
  some:['Put your hand in hers.',`You can't see it anymore. You can feel her pulse, though. It goes about once to every three of yours.
     After a while, yours slows down to keep it company.`],
  hold:['"What was his name?"',`moru: Oru Sits-by-the-Fire. He is liking you. He is not generally liking people before they are eating something.
     She tells you about him until the cups are cold. She does his laugh. People look round.`],
  back:['"I\'d like to come in and sit down. I don\'t think I\'d like to stay."',`moru: Ah.
     She pats you, and the whole bench jumps.
     moru: That is a clean answer. I am liking a clean answer. Drink your smoke.`]},
 {label:'Moru, counting something',say:$=>`moru: You are going to die.
   She says it the way that you'd tell somebody it was raining.
   moru: I am not being sad. I am only counting. You are having sixty years, if you are eating your greens. I am having two hundred. I am going to be having a bell with you in it.`,q:'She\'s weighing an empty bell in her hand. It hasn\'t got a tongue in it yet.',
  far:['"What\'ll it sound like?"',`She thinks. She gives it a good deal of thought.
     moru: Squeaky.
     Then she laughs until she's crying, or else it's the other way about. You hold on to as much of her as you can get hold of.`],
  some:['"Then we\'d better not waste Tuesday."',`moru: What is Tuesday?
       you: Today.
     moru: It is *today*?
     She puts the bell away. She puts her boots on.`],
  back:['"I can\'t do that to you."',`moru: It is not you who is doing it. But it is yours to be saying, and you are saying it kindly.
     She puts the bell back in the bag, with the other empty ones. She doesn't throw it out.`]},
 {label:'Moru, and a very small door',say:$=>`She's come to your cabin. She can't get into it. You both have a look at the door.
   moru: It is a small door.
       you: I could take it off.
   moru: No, no. I am a doorkeeper. I am having feelings about that.`,q:'She\'s got her blanket with her. It\'s about the size of a sail.',
  door:['Bring your own blanket out to her.',`So that's where you sleep, in the corridor, with your head on her arm. People step over the pair of you all night. Nobody says one word.
     moru: Mind the step.
     It's the warmest that you've been since you were small.`],
  vow:['Put your hand on the door frame. She\'ll know what that means.',`She does. Among the Orun, you only do it at your own house.
     She pulls a thread out of the lining of the coat, a red one, and she ties it round your wrist. It takes her three goes, with those fingers.
     moru: When it is wearing through, then I am making you another one. And another one after that. You see? It is already sixty years.`],
  hold:['Sit on your side of the door. She sits on hers.',`You talk until the lamps come up. It's mostly about soup. Now and then, one of you puts a hand through.`],
  back:['"I think that the door\'s telling us something."',`moru: Doors are not saying things. It is people who are saying things, and looking at the door.
     moru: But I am hearing you. Good night, small captain.
     She goes on leaving your tea outside it, every morning. It's got a saucer on, to keep it warm.`]}]};

// ---------- the other two ----------
const FRIEND={
 tomas:{label:'Tomas, with a pie and no occasion',say:$=>`tomas: I've made too much. I've been making too much since Halfway. I think I'm cooking for somebody who isn't here.
   He's cut it into eight, and there are two of you.
   tomas: I had one friend, in forty years at Oyelaran's. He sat across from me. When I asked my question, in that meeting, I looked at him, and he was looking at his pencil.
   tomas: I've been wondering if I'd know another one if I saw it. I rather think that I'd want it pointed out.`,q:'He\'s given you the piece with the pastry leaf on.',
  a:{point:['"It\'s me. I\'m pointing it out."',`He takes his glasses off. He gives them a good clean, and he puts them back on, and has a look at you.
     tomas: So it is. Well, I never.
     He gets out the school exercise book. He finds a page. He doesn't show you which.`],
   pencil:['"What would you have wanted him to do?"',`tomas: Nothing! He had children. I'd only have liked him to *look* at me.
     You don't say anything clever. You look at him. It goes on for quite a while, over the pie.
     tomas: Yes. That's it. That's how it's done.`],
   eat:['Have a second piece.',`tomas: Oh, good man.
     You get through five of the eight. He tells you about valves. Neither of you will remember a word of it, and it's one of the best nights that you've ever had.`]}},
 ledger:{label:'Ledger, standing in the wrong place',say:$=>`He's standing in the corridor, outside your cabin. He isn't counting anything.
   ledger: I am not here for a reason. I would like that to be noted. I have been standing outside a number of doors, in order to find out which I prefer.
   ledger: I have a category for crew. I have one for persons owed. I have been through my categories, and there is not one for somebody whom I would go and stand near for no reason.
   ledger: I thought that you might have a word.`,q:'He\'s taken the hat off. He only does that for serious things.',
  a:{friend:['"The word\'s \'friend.\' There\'s no paperwork."',`ledger: None?
       you: None at all.
     ledger: How do you know that you have got one?
     You tell him that somebody turns up outside your door, for no reason.
     ledger: I see.
     All of his lights come up, one after another.`],
   blank:['"Make a new page. Leave the heading blank."',`ledger: A page with no heading. It would not balance.
       you: No. They don't.
     He writes your name on it. He looks at it for four seconds, and then he puts his own underneath.`],
   stand:['Go out, and stand next to him.',`You stand there. The pump hums. After about half an hour he offers you the hat, to hold.
     ledger: This is the one. I have concluded my survey.`]}}};

// ---------- what the others make of it ----------
const AFTER={juno:'She',neve:'She',caldis:'He',cass:'He',moru:'She'};
async function seen($,id){if(f($,'ro-seen'))return;$.set('ro-seen');const o=w=>w!==id;
  await tell($,`At breakfast, nobody's looking at you. They're not looking at you so hard that it's making a noise.`,
   `tomas!: I've put two cups out together. I did it without thinking. I'm so sorry. I can move them.`,
   o('neve')&&`neve!: *Finally*.`,o('juno')&&`juno!: I've lost four marks to Hadda on this. I said spring.`,o('caldis')&&`caldis!: I saw nothing. I was told about it by three separate people, and I was astonished each time.`,
   `ledger!: I have amended the cabin list. I have done it in pencil.`,o('cass')&&`cass!: Should I be saluting both of them, or…`,o('moru')&&`moru!: I am putting more oats in.`)}
// You can be warm with everybody. You can't be together with one and close to another, and have them hear about it from Neve
async function settle($,id){const other=FIVE.find(w=>w!==id&&level($,w)>=2&&aboard($,w));if(!other)return;
  await tell($,`It's a small ship. ${NAME[other]} was coming down the corridor the other way.
   Nobody's done anything wrong, quite. But there are two people aboard who'd each thought that they were the one you'd saved a place for.`);
  const a=await choose($,'You\'d better say. They\'ll both hear it, whoever you say it to.',{[id]:[`Go after ${NAME[other]}. Tell the truth: it's ${NAME[id]}.`,`It's short. You don't dress it up. ${AFTER[other]} says thank you, after a while, and that ${AFTER[other].toLowerCase()}'d sooner it was you who said it.`,{lean:'h1'}],
   [other]:[`Knock on ${NAME[id]}'s door. Tell the truth: it's ${NAME[other]}.`,`It's short. You don't dress it up. ${AFTER[id]} doesn't say anything for some time. Then ${AFTER[id].toLowerCase()} says that it was brave of you, and would you mind going away now.`,{lean:'h1'}]});
  const lost=a.id===id?other:id;put($,lost,0);$.S.flags.delete('love-'+lost);$.set('ro-over-'+lost);$.like(lost,-2,1);if(a.id===other)put($,other,Math.max(2,level($,other)))}

// ---------- when ----------
const GATE=[$=>true,$=>doneOf($.S)>=1,$=>doneOf($.S)>=2,$=>f($,'br-done')],RANK=[1,2,2,2],gap=($,id)=>($.S.homes||0)-(($.S.heartAt||{})[id]??-9);
export const next=($,id)=>{if(f($,'ro-over-'+id))return -1;const n=STEP[id].findIndex((_,i)=>!f($,`ro-${id}-${i+1}`));return n};
export function due($,id){if(!aboard($,id)||!f($,'act2'))return null;const r=rank($.S.likes?.[id]||0,id);
  if(FRIEND[id])return r>=2&&doneOf($.S)>=1&&!f($,'ro-pal-'+id)?{friend:true,label:FRIEND[id].label}:null;if(!STEP[id])return null;
  const n=next($,id);if(n<0||r<RANK[n]||!GATE[n]($)||n&&level($,id)<(n===3?2:1)||gap($,id)<2)return null;return{n,label:STEP[id][n].label}}
const KEYS=['far','some','hold','door','vow','back'];
async function step($,id){const d=due($,id);if(!d)return;
  if(d.friend){const F=FRIEND[id];$.set('ro-pal-'+id);await $.ui.fx?.('private',id);await tell($,F.say($));const a=await choose($,F.q,F.a);$.set(`pal-${id}-${a.id}`);await $.ui.fx?.('private');$.like(id,3,1);return $.ui.refresh?.()}
  const n=d.n,E=STEP[id][n],was=level($,id);$.set(`ro-${id}-${n+1}`);($.S.heartAt||={})[id]=$.S.homes||0;await $.ui.fx?.('private',id);await tell($,E.say($));
  const a=await choose($,E.q,Object.fromEntries(KEYS.filter(k=>E[k]).map(k=>[k,[E[k][0],E[k][1].replace('{name}',you($))]])));
  if(a.id==='back'){put($,id,0);$.S.flags.delete('love-'+id);$.set('ro-over-'+id)}
  else if(a.id==='far'){$.ui.mood?.('artemis');put($,id,n===0?2:3);$.like(id,2,1)}
  else if(a.id==='some'){put($,id,Math.max(was,n===0?1:2));$.like(id,2,1)}
  else if(a.id==='door'||a.id==='vow'){$.ui.mood?.('artemis');$.set(`ro-${a.id}-${id}`);put($,id,3);$.like(id,3,1);if(a.id==='door')await $.ui.fx?.('fade')}
  else{put($,id,Math.max(was,1));$.like(id,1,1)}
  await $.ui.fx?.('private');if(level($,id)>=3&&was<3){await settle($,id);if(level($,id)>=3)await seen($,id)}await $.ui.refresh?.()}
// They come and find you. When you get back to the ship and somebody's ready, they're at the top of the ramp: once a homecoming, one of them at a time.
// Say "later" and they'll be where they usually are, and they won't ask again until you've been away twice more
export async function waiting($){const S=$.S;if(!$.has('act2')||$.has('chi-done')||S.place!=='ship'||S.heartAsked===S.homes||$.hush)return;
  // Nobody queues. Once there's somebody, it's only that one who comes looking; and nobody makes the first move until they trust you
  const close=FIVE.find(w=>level($,w)>=2&&aboard($,w)),keen=w=>FRIEND[w]?true:close?w===close:level($,w)>=1||rank(S.likes?.[w]||0,w)>=2;
  const id=[...FIVE,...Object.keys(FRIEND)].find(w=>due($,w)&&keen(w)&&(S.homes||0)-((S.heartLater||{})[w]??-9)>=2);if(!id)return;S.heartAsked=S.homes;const d=due($,id);
  const a=await $.ask(`${d.label}, at the top of the ramp. It looks as if it's you that's being waited for.`.replace(/'/g,'’'),[{id:'stop',text:'Stop, and find out.'},{id:'later',text:'“Later. I’m sorry.”'}]);
  if(a.id==='stop')return step($,id);(S.heartLater||={})[id]=S.homes||0;$.ui.note?.(`${NAME[id]} will be about, when you’ve a minute`)}
HOME.push(waiting);
export const spot=($,p,id,x,y)=>{const d=due($,id);if(!d)return false;p('heart-'+id,x,y,d.label,$=>step($,id));return true};
// For the Crew page: how it is between you, in a few words
export const word=(S,id)=>{const n=(S.heart||{})[id]||0;return S.flags.has('ro-pal-'+id)?'A friend, and you both know it':S.flags.has('ro-over-'+id)?'Friends. You talked about it':n>=3?S.flags.has('ro-vow-'+id)?'Together. You’ve promised':'Together':n===2?'Something’s started':n===1?'There might be something':''};
// Who you're with, if you're with somebody
export const love=$=>FIVE.find(w=>f($,'love-'+w)&&aboard($,w))||null;
export const DATA={STEP,FRIEND};
