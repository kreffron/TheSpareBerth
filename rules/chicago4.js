// Chicago, the long evening: an engine stops four hours early, the mayor's got a ticket, and somebody finally asks Honor Whitcombe what happened to her.
import {tell,choose,aboard} from './kit.js';
import {C,WH} from './chicago.js';import './chicago2.js';
import {after} from './ring3.js';
const f=($,...x)=>$.has(...x);
after(C,'ci-day',{f:'ci-early',id:'benny',at:['loop',12,8,'A post, with a word on it that you\'ve never seen'],who:[['benny',13,8,-1.5],['hotdog',10,5,.4],['cop',17,10,-1.2]],goal:'Something\'s stopped. Go out into the Loop.',run:async $=>{
  await $.ui.fx?.('quake');await tell($,`You're halfway up the steps when the hum stops. You hadn't known that there was one. You'd taken it for the city.
   tomas!: That's an engine. That's one of the two.
   All the way along the street, the posts change. They've said POOR since you landed. Now it's one short word, in red. SIT.
   benny: It's not supposed to say that. I didn't know it *could* say that.`);
  await tell($,`Every loudspeaker in the Loop clicks on.
   whit!: Captain. It's Honor. I've had to bring it forward, I'm afraid. I have Erie's heart, and I'll be back for Michigan's when I've loaded.
     you: There are thirty million people down here.
     whit: Thirty-one.
   juno!: You said *midnight!*
   whit!: Yes. That was to keep you busy.`);
  await choose($,'People are sitting down, all along the curb, the way that they\'ve been taught. But some of them have stopped in front of Benny. They\'re looking at his tank.',{kid:['Get hold of the kid.',`You've got him by the collar when they come. It isn't a fight. There's just a lot of them. The strap goes, and then the tank does.`,{set:'ey-kid',like:['juno',3]}],
    front:['Stand in front of him.',`"There's a line," you say. "Same as always."
     There isn't. They go round you, on both sides. One of them says "Excuse me." You find yourself sitting in the road.`,{set:'ey-front',like:['cass',2]}],
    yours:['Hold out your own.',`They take it. They don't thank you. Then they take his as well.`,{set:'ey-yours',like:['moru',2]}]});
  await tell($,`You know some of these faces. They opened the hoses for him, this morning.
   It goes one way, and then it goes the other. There are thirty hands on it. The valve snaps off, and the whole tank empties itself down a storm drain, in about four seconds.
   They all stand there.
   hotdog: *Shame* on you! He's a *kid!*
   Nobody looks at anybody. They sit down again, a long way apart.`);
  await tell($,`benny: I'd have given it to them. I just needed 'em to ask.
   ledger!: One engine, for thirty-one million people. I make it nine days. I have checked it twice, and I should be so glad to be wrong.
   juno!: The mayor said a year.
   ledger!: He said a year on two.`)}},
{f:'ci-des',id:'mayor',at:['union',14,5,'The mayor, sitting on the floor'],who:[['mayor',14,4,0]],goal:'Nine days. Somebody\'s got to tell the mayor.',run:async $=>{
  await tell($,`He's under the microphone, with his back against the wall. He's got a blue card in his hand.
   mayor: Nine, right? I did it on my fingers.
   mayor: You ever wonder how she knew? About the welders, and the lady with the submarines? You'd only had the list an hour.
   mayor: She calls me, Thursdays. "What've you got for me, Desmond?" And I tell her. I thought I was *bragging*.
     you: When did you work it out?
     mayor: About an hour ago. Then I sat down.`);
  await tell($,`He turns the card over, so that you can see it. SHIP FOUR. KOWALSKI. PARTY OF FOUR.
   neve!: You're on it. You're on her list.
   mayor: Since February. Me, and Marie, and the girls. I told you I ran unopposed? That's 'cause everybody else knew what the job came with.`);
  await choose($,'It\'s gone soft at the corners. He\'s had it out to look at a good many times.',{hard:['"There are forty thousand people in here who think you\'re staying."',`mayor: Yeah. They bring me soup.
     He holds it out to you.
     mayor: You do it. I can't. I get as far as the trash can, and I think about the girls.
     You put it in your pocket. It doesn't weigh anything.`,{set:'ds-took',like:['juno',3]}],
    ring:['"It\'s nearly Thursday. Give her a call."',`mayor: And say what?
     neve!: Say we've gone home. Say we ran for it.
     He dials. He's a dreadful liar. He's sweating so much that he keeps losing hold of the receiver.
     "Thank you, Desmond," it says. "You've always been such a help."
     He looks at the phone for some time after she's hung up.`,{set:'ds-lie',like:['neve',4]}],
    went:['"Would you have gone?"',`mayor: Every night, I'm going. I got the bag packed. And then it's morning, and somebody's got to open the station.
     mayor: My youngest asked me who's getting our bench. I said, "What bench?" She said, "When we go, Daddy." I never *told* her.`,{set:'ds-went',like:['moru',3]}]});
  await tell($,f($,'ds-took')?`mayor: Okay. Now I'm just a guy with a mug.`:`It's good card. It takes him three goes to tear it.
   mayor: Okay. Now I'm just a guy with a mug.`)}},
{f:'ci-win2',id:'winnie',at:['union',22,7,'Miss Okafor, still typing'],who:[['winnie',22,6,0]],goal:'Everybody at Union Station has lain down, except for Miss Okafor.',run:async $=>{
  await tell($,`*Clack. Clack. Clack.*
   "To the people of the Hyades," it says. "Please disregard our last."
   winnie: I'm telling them not to send anybody else. You can take it with you. You go tonight, honey, while she's busy.
   juno!: We're not going anywhere.
   winnie: I'm eighty-five. I've known a lot of people who stayed when they should have gone. I typed up most of them.`);
  await tell($,f($,'sx-1')?`winnie: I told you Honor used to be ours. I didn't tell you all of it.`:`winnie: You know who did the numbers for our letter? "Four billion"? It was Honor. She was my junior, when she was a girl. She checked it fourteen times, and she cried on the carbon.`,
   `winnie: She was twenty-six. She went up to Detroit on a Friday, to help with a list. She came in on the Monday with her arm in a sling, and she'd stopped laughing at things. She never said why.
     you: Did you ask?
   winnie: And I said, "Cup of tea, dear?"
   She pulls the sheet out of the machine. She doesn't look at it.
   winnie: Thirty-five years. I think I'd better go and ask her.`);
  await choose($,'She\'s putting her hat on. It takes her two goes to find the pin.',{unsend:['"You can\'t un-send the first one."',`winnie: No. I suppose we did post it.
     She folds the new one in half, and she puts it under the short leg of the table.`,{set:'w2-tear',like:['ledger',3]}],
    bag:['Put the new letter in your bag.',`You're not going to deliver it. You think she knows that.
     It goes in with the ones that say GONE AWAY.`,{set:'w2-keep',like:['neve',2]}],
    arm:['Give her your arm.',`She weighs about as much as the typewriter. You know, because she's brought the typewriter.
     winnie: Well, I might want to make a note.`,{set:'w2-arm',like:['moru',3]}]})}},
{f:'ci-top2',id:'whit',at:['tower',14,5,'Honor Whitcombe, packing'],who:[['whit',15,5,-1.5],['winnie',13,7,.9],['gage',18,8,-1.5]],goal:'Take Miss Okafor up the tower. She\'s got something to ask.',run:async $=>{
  await tell($,`The elevator's off. It's a hundred and ten floors, in the dark. Moru carries Miss Okafor from the nineteenth.`);
  await choose($,'Floor fifty-five. You\'ve all stopped, without anybody saying to. There\'s a window.',{look:['Look out of it.',`It's all dark, right out to the lake, except for the streets with people sitting in them. They've each got a light. From up here it's like looking down at the sky.`,{set:'st-look',like:['neve',1]}],
    ask:['"What was she like, Miss Okafor? Before?"',`winnie: Honor? She used to do the voices. When we did the letters. She did a *wonderful* Denver.`,{set:'st-ask',like:['moru',1]}],
    on:['"Come on. It\'ll be worse if we sit down."',`winnie: That's right. I've sat down in this building before, and they gave me a job.`,{set:'st-on',like:['juno',1]}]});
  await tell($,`One small case, with a cardigan in it, and a slide rule. The lemons have gone.
   whit: I hope that you aren't going to shout. I've had such a long day.
   winnie: Honor.
   whit: …Hello, Win. You shouldn't be out in this.
   winnie: What happened in Detroit?`);
  await tell($,`She folds the cardigan. She takes it out, and she folds it again.
   whit: They told people. That's what happened.
   whit: He was a good man, their mayor. He was rather like yours. He read it out on the radio, with the real numbers in, and he said, "We'll face it together." And there was a shelter. And it had one door, and it opened inwards.
   whit: I'd got the list. I knew how many it would hold. So they put me at the top of the stairs, to count.`);
  await tell($,`whit: It took about an hour. It was eleven thousand people. There was plenty of air, Captain. There was air for *weeks*. It wasn't that. It was knowing.
   Captain Gage is in the doorway. She's heard all of it.
   gage: You told us that was a gas main.
   whit: Yes. I tell everybody that.
   winnie: You never said, dear.
   whit: You asked me if I wanted a cup of tea.`);
  await tell($,`She shuts the case. She looks you right in the eye.
   whit: So they won't be told. I'll take nine thousand, and the rest of them will think that it's a power cut. They'll sit down, because the post says to, and they'll go to sleep. I've had thirty-five years to think of something kinder. If you've got it, I'd honestly like to hear it.
   whit: But I won't be *charmed*, Captain. You'll have to show me.`);
  const won=()=>WH.filter(k=>f($,k)).length;
  // One: people can't bear to know
  await choose($,'First: that people can\'t be told. "Forty thousand in one room," she says. "And you\'d stand up, and say it."',{told:[f($,'pp-tell')?'"We told a ship. Eleven hundred people, in one theater."':'"We told three thousand, on Secunda."','',{skill:'persuasion',dc:24,lever:['pp-tell'],win:`whit: And?
       "They asked what they could do."
       She's got her pen out. She doesn't write anything. She only looks at it.
       whit: All of them?
       "A woman in the fourth row went to put her children to bed."`,lose:`whit: How many doors?
       You have to think about it.
       whit: Then you were lucky. I'm so glad. I can't do it on lucky.`,won:'wh-a1'}],
    door:['"It wasn\'t the telling. It was the door."','',{skill:'insight',dc:24,lever:['mo-door'],win:`moru!: I am having a door. I am holding it shut, once. I am thinking for two hundred years that it is the *people* who are the trouble.
       moru!: Then I am taking it off.
       whit: …Off?
       moru!: It is only a hinge.`,lose:`whit: Yes. It opened inwards. I've had every door in this building changed. You can't change every door in Chicago.`,won:'wh-a1'}],
    law:['"\'Whoever\'s out there, you let them in.\' Somebody said that here first."','',{skill:'lore',dc:24,lever:['wn-law'],win:`winnie: That was my great-great-somebody. She was only a typist.
       winnie: Do you know what the door was like, Honor? On the boathouse? It opened inwards. So she stood in it.
       whit: You never told me that, either.`,lose:`whit: I know how it goes. I used to have it over my desk. I took it down in the March.`,won:'wh-a1'}]});
  // Two: the sum
  await choose($,'Second: the sum. She gives you the slide rule. "Go on," she says. "Find me the mistake."',{weld:['"You\'ve counted thirty-one million passengers. How many of them can weld?"','',{skill:'persuasion',dc:24,lever:['ra-list'],win:`ledger!: Four hundred, on one train. I have their names. One of them has built three submarines.
       whit: I had them down as *load*.
       ledger!: Yes. I once made the same error with a forest.`,lose:`whit: I expect that a good many of them can. And what would they weld, Captain? With nine days of air?`,won:'wh-a2'}],
    river:['"You\'ve only counted the engines."','',{skill:'engineering',dc:24,lever:['ri-turn'],win:`tomas!: She's not on her own down there, or she shouldn't be. There's warm water, there's things that grow. The river's been running since lunchtime. What's your figure for the lake?
       whit: Nought. It's always been nought.
       tomas!: Go and put your hand in it.`,lose:`whit: I've got the lake down as nought. It's been nought for sixty years. I'd love to see your figure.
       Tomas hasn't got one. He's got a feeling, and he knows what she'd say.`,won:'wh-a2'}],
    ships:['"What have you got down for your own ships?"','',{skill:'systems',dc:24,lever:['el-valve'],win:`"Nine thousand," she says. "All safe."
       You tell her about Rosemary, and a hatpin, and a small brass screw.
       whit: …She wouldn't.
       winnie: She would, dear. She's furious.
       whit: Then it's nothing. Then it's nine thousand from nine thousand.`,lose:`whit: Nine thousand, out of nine thousand. It's the only part that comes out even.`,won:'wh-a2'}]});
  // Three: her
  await choose($,'She takes the slide rule back. She puts it in the case, and it won\'t shut. There\'s a third thing, and neither of you has said it.',{who:['"Who did you know, on those stairs?"','',{skill:'insight',dc:24,lever:['w2-arm'],win:`She does the catch up. She undoes it.
       whit: My mother had a ticket. She was number four hundred and six. I'd put her near the front.
       Miss Okafor has got hold of her hand. It's all ink.
       whit: I said, "Mind the step." It was the last sensible thing that I ever said to anybody.`,lose:`whit: I knew all of them. I had the list.`,won:'wh-a3'}],
    full:['"I told somebody that we were full, once. I\'ve been right about it for seven years."','',{skill:'persuasion',dc:24,lever:['fr-aboard'],win:`whit: And were you?
       "Right? I had two empty bunks."
       She doesn't say anything for some time. Down in the street, there's humming.
       whit: What did you do about it?
       "I got shouted at. It was the best thing that's happened to me in years."`,lose:`whit: Then you know that it can be lived with.
       You do. That's what's so awful.`,won:'wh-a3'}],
    look:['"Come down and look at them. All thirty-one million."','',{skill:'intimidation',dc:24,lever:['to-who'],win:`whit: I can see them from here.
       "No. You can see the lights."
       She goes over to the window. She's so close to it that it mists up.
       whit: I used to walk to work. I stopped. I'd got a face for every number, you see. It was slowing me down.`,lose:`whit: I did look, Captain. I looked for an hour. I don't believe that I'll do it again.`,won:'wh-a3'}]});
  await tell($,`tomas!: What if Huron starts?
   whit: She's been dead for nine days.
   tomas!: Yes. But what if she does? What if all three of them were going, and at the right speed?
   whit: Then I'd have been wrong since I was twenty-six. I'll be four hours, loading. If that engine's running when I get there, I'll stop. It won't be.`,
   won()===3?`She gets as far as the door with her case, and she puts it down.
     whit: Captain Gage. Send half of them home, would you? I shan't need so many.
     whit: I'd like very much to be wrong. I'd rather that nobody knew I'd said so.`:won()===2?`She's still looking at the slide rule. She's looking at it as though somebody had moved the numbers.`:won()===1?`whit: You've given me one thing to think about. I'll do it on the way.`:`whit: You were patient with me. I'm sorry. I did hope.`);
  if(won()===3)$.set('wh-half');
  await tell($,`winnie: I'd have asked, Honor. If I'd known how you ask a thing like that.
   whit: I know, Win. It was nice tea.
   A hundred and nine floors go by. On the last one, Captain Gage stops.
   gage: My mother was from Detroit.`);$.set('gage-doubt2');$.pay(120)}});
