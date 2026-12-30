// Two of them fall out, on the way to something else, and you're standing in the middle. Any two; whoever you've brought.
// If there's nobody left to argue ashore, one of them does it from the ship.
import {tell,choose,crew,aboard} from './kit.js';
export const ROW={
'juno tomas':[`tomas: I gave that man at the lock my lunch.
   juno: He'd got a lunch. It was in his other pocket. I saw it.
   tomas: So did I.
   juno: Then what'd you do it for?
   tomas: He must have had a reason for asking, my dear. I thought that I'd let him keep it.
   juno: That's how you end up with no lunch, and a lock full of blokes with two.`,'They\'ve both stopped walking. It\'s a narrow place to do it.',{
  a:['"You can\'t feed everybody who lies to you."',`tomas: No. I don't suppose I can.
     juno: Here. Have half of mine. And I'm *watching* you eat it.`,{like:['juno',2],lean:'w1'}],
  b:['"It was his lunch. He can be robbed of it if he likes."',`juno: You're as bad as he is.
     She gives him half of hers. She's quite rough about it.`,{like:['tomas',2],lean:'m1'}]}],
'juno neve':[`juno: What've you got in your sleeve?
   neve: An arm.
   juno: Neve.
   neve: It's a spoon! It's just a spoon. They'd got hundreds.
   juno: They've got one less, and there's some poor kid on the washing-up who'll have it stopped out of her wages. I was that kid.
   neve: I was the kid who didn't have a spoon.`,'It\'s quite a nice spoon.',{
  a:['"Take it back."',`She goes. It's a long way, and she takes the stairs hard, so that everybody can hear.
     juno: Ta. …She'll have put it somewhere clever. They'll be weeks finding it.`,{like:['juno',2],lean:'h1'}],
  b:['"It\'s one spoon, Juno."',`juno: It's always one spoon.
     neve: I'll send them two. When we're rich. I'll put a *note* in.`,{like:['neve',2],lean:'m1'}]}],
'juno caldis':[`caldis: I tipped the fellow. One does.
   juno: You gave him a week's wages.
   caldis: He carried the bag!
   juno: He'll be waiting on that dock every day now, for the next one of you. And his mates'll have seen. And tomorrow the foreman'll say, "You don't need paying, you get tips."
   caldis: Good heavens. Is that how it works?
   juno: Who d'you think thought of tips?`,'Caldis has got his purse in his hand still. He\'s looking at it as if it had bitten somebody.',{
  a:['"She\'s right. Ask what the job pays, next time, and make them pay it."',`caldis: I shall. I'll be *insufferable* about it.
     juno: Now that I'd pay to see.`,{like:['juno',2],lean:'d1'}],
  b:['"He\'s still a week better off."',`caldis: I did think that he looked pleased.
     juno: 'Course he was pleased. I'd have been pleased. That's what gets me.`,{like:['caldis',2],lean:'p1'}]}],
'juno ledger':[`ledger: The quickest route has a risk of four in a hundred.
   juno: Of what?
   ledger: Of somebody being killed.
   juno: Then it's not the quickest route.
   ledger: I am only reporting the figure. If one takes the longer route, the people at the other end will wait for another hour. That also has a figure.
   juno: Don't you *dare* tell me what it is.`,'He\'s got it written down. He\'s put his hand over it.',{
  a:['"The long way. We all get there."',`ledger: Yes. I find that I had hoped you would say so.
     juno: Then why didn't you just say?
     ledger: I was not asked what I hoped.`,{like:['juno',2],lean:'p1'}],
  b:['"I\'d sooner know. Tell me the other one."',`He tells you. You go the short way, with a rope on, and nobody talks.
     juno: …I'd have wanted to know, too. I just didn't want to hear it.`,{like:['ledger',2],lean:'h1'}]}],
'juno cass':[`cass: I could have held it, ma'am. The door.
   juno: You could've been cut in half by it, you mean.
   cass: Somebody had to stay on the wrong side.
   juno: *Nobody* had to. There was a wedge. It was on the floor! You never even looked, you just went straight to dying.
   cass: …I didn't see the wedge.
   juno: No. You lot never do.`,'He\'s gone red, right up to the hair.',{
  a:['"Look for the wedge, Cass. Every time. Then come and find me."',`cass: Yes, sir.
     He's got one in his pocket, from then on. You can hear it knocking.`,{like:['juno',2],lean:'d1'}],
  b:['"He was the only one of us who moved, Juno."',`juno: I know he was.
     juno: That's what frightened me, you daft lad. Come here. You've got grease on your ear.`,{like:['cass',2],lean:'m1'}]}],
'juno moru':[`juno: You've left the hatch open again.
   moru: Somebody may be coming.
   juno: It's a *pressure door*. It's got one job.
   moru: A door is having two jobs. You are only ever liking the one.
   juno: The one I like's the one that keeps the air in!
   moru: And who is it that you are keeping out?`,'They\'re both quite sure that this is about a hatch.',{
  a:['"Shut on a ship. Open everywhere else. That\'s the rule."',`moru: It is a sad rule. But I am breathing also, so I am agreeing.
     juno: I'll put a bell on it. All right? If anybody knocks, you'll hear.
     Moru has to go and stand somewhere else for a minute.`,{like:['juno',2],lean:'s1'}],
  b:['"She\'s only asking you to leave the light on, Juno."',`juno: …I can do a light.
     She does it that night. It's a proper one, with a cage. You can see it from the far end of the dock.`,{like:['moru',2],lean:'m1'}]}],
'tomas neve':[`tomas: You might have knocked.
   neve: It was locked!
   tomas: That's generally when one does it, my dear.
   neve: And then he says "Go away", and we don't find out what's in there, and it all goes wrong. My way it takes nine seconds. And he never even knows.
   tomas: He'll know. He'll come home tonight, and he'll stand in the hall, and he won't be able to say what's different.`,'Neve hadn\'t thought about the hall.',{
  a:['"We knock first. If it\'s locked after that, it\'s yours."',`neve: *Fine*. How long after?
     tomas: Long enough for him to find his slippers.`,{like:['tomas',2],lean:'h1'}],
  b:['"Nine seconds. I\'m impressed."',`neve: Eight and a half! I was showing off with the handle.
     tomas: It was very neat. I'm only sorry that it was.`,{like:['neve',2],lean:'w1'}]}],
'tomas caldis':[`caldis: I told her that it suited her.
   tomas: It was a dreadful hat.
   caldis: It was a *catastrophe*. There was a bird on it. But she'd saved up.
   tomas: She'll wear it to the wedding, now. In front of everybody. You could have said that the blue one was nicer.
   caldis: The blue one was more money, my dear fellow. I saw her look at the ticket.`,'They\'re really very cross about it.',{
  a:['"You ought to tell people the truth. Even about hats."',`tomas: Kindly. One can always do it kindly.
     caldis: I've tried that. It takes a great deal longer, and they cry just the same.`,{like:['tomas',2],lean:'h1'}],
  b:['"She went out of there looking a foot taller."',`tomas: …She did, didn't she?
     caldis: One rather hopes that it's a high ceiling.`,{like:['caldis',2],lean:'p1'}]}],
'tomas ledger':[`ledger: You told that woman that her heater would last the winter.
   tomas: I did.
   ledger: It will last for approximately five weeks.
   tomas: Yes. And I'm going to get her another one before then. But I couldn't very well tell her that, could I? She'd have said no.
   ledger: So it was not true when you said it.
   tomas: It's going to be.
   ledger: I do not have a column for that.`,'He\'s turned to a clean page, in case somebody can tell him where to put it.',{
  a:['"She\'s got a right to know how long she\'s got, Tomas."',`He goes back. He's gone for some time. He comes out with a jar of pickles, and a much longer face.
     tomas: She says yes to the heater. She'd like it in green.`,{like:['ledger',2],lean:'h1'}],
  b:['"Put it down as a promise. That\'s a sort of number."',`ledger: With a date?
     tomas: Five weeks. Less a day.
     He rules a new column.`,{like:['tomas',2],lean:'p1'}]}],
'tomas cass':[`cass: They gave me an order, sir. I know it was a bad one. But if everybody only did the good ones, it wouldn't be an army.
   tomas: My dear boy. I followed a bad order once, for two years. It was beautifully typed. I've been trying to put it right ever since.
   cass: But you didn't *know*, sir.
   tomas: I knew by the Thursday. I'd got a wife, and a pension.`,'Neither of them\'s looking at the other one.',{
  a:['"If it stinks, don\'t do it. Come and tell me, and we\'ll both not do it."',`cass: Is that an order, sir?
     tomas: That's the best one I ever heard.`,{like:['tomas',2],lean:'m1'}],
  b:['"You can\'t run a watch if nobody\'ll do as they\'re told."',`cass: No, sir. That's what I mean.
     tomas: No. You can't. I only ask that somebody should look a bit sick, now and again, while they're doing it.`,{like:['cass',2],lean:'s1'}]}],
'tomas moru':[`moru: You are not sleeping.
   tomas: I'm perfectly all right.
   moru: You are putting the kettle on, and you are standing next to it, and then you are putting it on again. I am hearing it three times.
   tomas: There was a noise in the feed pump. I was going to tell somebody.
   moru: You are telling *me* about my knees. You are telling everybody about their knees.
   tomas: That's different. They're other people's.`,'He\'s looking to you for help. So\'s she.',{
  a:['"Bed, Tomas. I\'ll listen to the pump."',`He goes. He comes back twice, to tell you what to listen for.
     moru: I am sitting on the stairs. He is not coming back a third time.`,{like:['moru',2],lean:'m1'}],
  b:['"Leave him, Moru. Some people think better with a kettle on."',`tomas: Thank you.
     moru: Then I am sitting there also. I am not thinking. I am only being large.
     She does. He's asleep on her shoulder by two.`,{like:['tomas',2],lean:'p1'}]}],
'neve caldis':[`neve: So you just *had* it. The house, and the boats, and that. You were a baby, and somebody gave it to you.
   caldis: That's rather how it's done.
   neve: And you didn't think it was weird?
   caldis: There were a great many portraits. They all seemed to feel that it was perfectly in order.
   neve: I had a blanket. I had to fight a kid called Spoons for it.
   caldis: Did you win?
   neve: That's not the *point*!`,'It isn\'t. He knows that it isn\'t.',{
  a:['"She\'s asked you a question, Caldis."',`He has a go at three clever things. You can see him put them back.
     caldis: No. I never thought it was weird. I'm extremely sorry about that.
     neve: …I did win, though.`,{like:['neve',2],lean:'h1'}],
  b:['"He gave it up. That\'s more than the portraits did."',`neve: He gave it up after he'd *had* it.
     caldis: Yes. I'm told that it's very hard to do in the other order.`,{like:['caldis',2],lean:'m1'}]}],
'neve ledger':[`ledger: The door says STAFF ONLY.
   neve: I'm staff.
   ledger: You are not.
   neve: I'm *somebody's* staff.
   ledger: If one may go through any door by saying so, there is no purpose in the sign.
   neve: Now you're getting it!`,'He\'s standing in front of the door. He isn\'t being difficult. He\'s only standing.',{
  a:['"Who are the staff? Let\'s ask one."',`There's a boy with a mop. He looks at the three of you, and at the door.
     "It's a cupboard," he says. "It's got my coat in it."
     ledger: Then I am glad that we asked.`,{like:['ledger',2],lean:'h1'}],
  b:['"Ledger, look over there for a minute."',`ledger: At what?
     neve: …Right, that's done. It's a cupboard.
     ledger: I looked for a full minute. There was nothing there.`,{like:['neve',2],lean:'w1'}]}],
'neve cass':[`neve: You salute *everybody*.
   cass: It's only manners, ma'am.
   neve: You saluted a coat stand.
   cass: It was dark. It had a hat on.
   neve: People like that see you do it, and they think you'll do what they say. And you *do*. I've been getting out of doing what people say since I was six. I could teach you.
   cass: I don't think I'd like it, ma'am. I'd be worried the whole time.`,'She\'s trying to be nice. It isn\'t coming out that way.',{
  a:['"Try it, Cass. Say no to something. Anything."',`He thinks about it for quite a while.
     cass: No, thank you, sir.
     neve: That was *amazing*. You did it to the Captain!`,{like:['neve',2],lean:'d1'}],
  b:['"I like it. I always know who\'s pleased to see me."',`cass: Thank you, sir.
     neve: Oh, now he's going to salute that.
     He's got his hand halfway up.`,{like:['cass',2],lean:'p1'}]}],
'neve moru':[`moru: You are not eating the crust.
   neve: I'm saving it.
   moru: For what?
   neve: For later. For if there isn't any.
   moru: There is always being some. I am cooking it. I am cooking it every day, for sixty years.
   neve: Yeah, and you're not going to be there, are you? One day. Nobody is. That's why you have a crust.`,'You can hear the bells, very slightly. Moru\'s trying to stand still.',{
  a:['"Eat it, Neve. There\'ll be breakfast. I promise."',`It takes her a minute. She eats it with her eyes shut.
     moru: Good. Tomorrow I am making *two* crusts.`,{like:['moru',2],lean:'p1'}],
  b:['"Let her keep it."',`neve: Thanks.
     moru: Then I am giving you a tin, with a lid. So that it is keeping better.
     She's still got the tin. There's a good deal in it.`,{like:['neve',2],lean:'m1'}]}],
'caldis ledger':[`caldis: You told the Commodore that he'd put on eleven pounds.
   ledger: He asked whether he had changed.
   caldis: He wanted you to say that he hadn't!
   ledger: Then why did he ask?
   caldis: So that you could say it. It's a sort of present. One asks for it, and one gets it, and everybody goes in to dinner.
   ledger: I would not have thought that he needed any more dinner.`,'Caldis is laughing. He\'s trying to be severe, and he can\'t.',{
  a:['"There\'s nearly always something nice that\'s true. Start with that."',`ledger: He has kept all of his buttons.
     caldis: You see? *You see?* He'd have dined out on that for a month.`,{like:['caldis',2],lean:'p1'}],
  b:['"I\'d sooner have it straight. From one of you, at least."',`ledger: You have lost four pounds, Captain. You ought to sit down to your meals.
     caldis: I was about to say that you looked splendid.`,{like:['ledger',2],lean:'h1'}]}],
'caldis cass':[`cass: You let him win, sir. That old gentleman, at cards.
   caldis: Did I?
   cass: You'd got two aces. You put them back in the pack.
   caldis: He was down to his cufflinks, dear boy. They'd got somebody else's initials on.
   cass: But he'll think he's good at it. He'll play again tomorrow, with somebody who isn't you.`,'It\'s a fair point. You can see it land.',{
  a:['"Cass is right. You ought to have cleaned him out, and bought him his supper."',`caldis: Good Lord. Yes. That's *much* kinder. I'd never have thought of it.
     cass: I wasn't trying to be kind, sir.
     caldis: No. That's how one can tell.`,{like:['cass',2],lean:'h1'}],
  b:['"He went home with his cufflinks. Leave it at that."',`caldis: Thank you.
     He goes back that evening, all the same. You hear he took the old man to the door, and showed him how it's done.`,{like:['caldis',2],lean:'m1'}]}],
'caldis moru':[`moru: You are giving that woman your coat, and you are not asking her name.
   caldis: I didn't want to embarrass her.
   moru: So now she is having a coat from nobody. She is not able to say thank you. She is not able to give it back.
   caldis: I don't *want* it back.
   moru: No. You are wanting to be a man who is giving away his coat. It is a nice man. But he is standing a long way off.`,'He\'s only got his shirtsleeves. It isn\'t warm.',{
  a:['"She\'s only round the corner."',`He goes. He's back in ten minutes, without the coat, and with some sort of a bun.
     caldis: Philippa. She's got a sister in the trade. She says that the lining's a disgrace.
     moru: You see? *Now* it is a present.`,{like:['moru',2],lean:'p1'}],
  b:['"There are people who\'d sooner not be thanked, Moru."',`moru: Yes. I am worrying about those people.
     caldis: So do I, dear lady. I used to dine with most of them.
     She puts half of her own coat round him. It's enough for three.`,{like:['caldis',2],lean:'m1'}]}],
'ledger cass':[`cass: I've put down that all's well. In the log.
   ledger: The rear lamp is broken.
   cass: Yes, but that's not a *thing*. I'm going to mend it.
   ledger: Then all is not yet well.
   cass: You've got to put "all's well", though. It's what the next man reads. If you put the lamp, he'll worry.
   ledger: If one does not put the lamp, he will walk into the stairs.`,'They both turn to you. They\'ve both got pencils.',{
  a:['"Put the lamp. And then put that you\'re mending it."',`cass: "All's well. Except for the lamp, which I am mending."
     ledger: That is an excellent sentence. I wish that I had been taught it.`,{like:['ledger',2],lean:'h1'}],
  b:['"Mend it. Then it\'ll be true by the time anybody reads it."',`He runs. You can hear him on the ladder.
     ledger: He has gone without a light.
     There's a thump.`,{like:['cass',2],lean:'d1'}]}],
'ledger moru':[`ledger: You have given out forty-one bowls. There were thirty-six in the pot.
   moru: Yes.
   ledger: That is not possible.
   moru: I am putting in a bit of water. And then I am putting in a bit more.
   ledger: Then the first person has had more soup than the last. It is not fair.
   moru: Nobody is complaining! They are all having a bowl!
   ledger: I am complaining. I am doing it on behalf of the last person.`,'There\'s a small fan, somewhere in Ledger\'s collar. You only hear it when he\'s upset.',{
  a:['"Count them first. Then water it, once, for everybody."',`moru: It is a good idea. It is a *terrible* way to make soup.
     ledger: I shall do the counting.
     They're at it again that night. It's thirty-nine, and it comes out even.`,{like:['ledger',2],lean:'s1'}],
  b:['"The last one got a bowl, Ledger. She\'d not have, if we\'d counted."',`ledger: …No. If we had counted, we would have stopped at thirty-six.
     moru: You are doing the counting *after*. You are only not doing it before.
     He writes that down.`,{like:['moru',2],lean:'m1'}]}],
'cass moru':[`moru: You are standing at the door again.
   cass: It's my watch, ma'am.
   moru: It is *my* door.
   cass: Yes, ma'am. But I'm watching it. In case somebody comes in who oughtn't.
   moru: There is nobody who ought not. That is what the door is for!
   cass: What if he's got a gun, ma'am?
   moru: Then he is having a gun, and he is cold.`,'They\'ve got one stool between them. Neither of them\'s using it.',{
  a:['"Moru lets them in. Cass takes the gun. Everybody gets soup."',`cass: I could have a hook for them, sir. By the coats.
     moru: With a number on it! So that they are getting the right one back!
     They're both delighted. You're not sure what you've agreed to.`,{like:['cass',2],lean:'w1'}],
  b:['"I\'ve seen her let them in. I\'d put the gun down, too."',`cass: …Yes, sir. I did.
     moru: You *did*! You are putting it in the umbrella stand.`,{like:['moru',2],lean:'m1'}]}],
};
// The next two who haven't, and it's whoever has had the least to say. Returns nothing; it's only an argument.
export async function quarrel($){const S=$.S,done=S.rows||=[],n=w=>done.filter(k=>k.includes(w)).length,l=Object.keys(ROW).filter(k=>!done.includes(k)).map(k=>[k,...k.split(' ')]);
  const sort=q=>q.sort((a,b)=>n(a[1])+n(a[2])-n(b[1])-n(b[2])),p=sort(l.filter(([,a,b])=>crew($,a)&&crew($,b)))[0]||sort(l.filter(([,a,b])=>aboard($,a)&&aboard($,b)&&(crew($,a)||crew($,b))))[0];if(!p)return;
  done.push(p[0]);const loud=t=>t.replace(new RegExp(`^(\\s*)(${p[1]}|${p[2]}): `,'gm'),'$1$2!: '),[t,q,o]=ROW[p[0]];
  await tell($,loud(t));await choose($,q,Object.fromEntries(Object.entries(o).map(([k,[a,b,c]])=>[k,[a,loud(b),c]])))}
