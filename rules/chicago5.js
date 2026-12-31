// Chicago, a quarter to ten: nine ships under the lake, nine thousand people in a very neat line, and nobody’s told them that there isn’t a second sailing.
import {tell,choose,aboard,chat} from './kit.js';
import {C} from './chicago.js';import './chicago4.js';
import {after} from './ring3.js';import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
C.cast({foss:['Sir Peregrine Foss, in tickets','foss'],dee:['Dee Gage, aged nine, seat 2,204','kc3'],ty:['Ty, aged ten','kc2'],docn:['Dr. Ross, with one suitcase','nurse2'],hal:['The pilot of Ship One','flora']});
C.door('tunnel','slips',16,6,'Rosemary\'s boat, to the slips',[2,10],'ci-ni1');C.door('slips','tunnel',0,10,'Rosemary\'s boat',[16,5]);
after(C,'ci-top2',
{f:'ci-ni1',id:'gageb',at:['loop',26,3,'Captain Gage, with her cap off'],who:[['gage',26,2,0],['sub',24,4,1.4]],goal:'Captain Gage has followed you out into the street. She wants a word.',run:async $=>{
  await tell($,`gage: They're loading now. It's under the lake, off the old coal tunnel. Nine ships, a thousand seats in each.
   gage: My kid's in the line. Dee. She's nine. I told her we were going to see some snow.
     you: Does she know about her cousin?
   gage: She thinks he's on Friday's boat.
   juno!: There's a Friday boat?
   Captain Gage looks at the sidewalk.`);
  await choose($,'She\'s holding out a blue card. It says DOCK STAFF, and it\'s got her photograph on it. She\'s smiling in it.',{pass:['Take the card.',`She doesn't let go of it straight away.
     gage: I'm on the bridge at midnight. I gave my word. I'd only like somebody to *look* at her.`,{set:'ni-pass',like:['cass',2]}],
    come:['"Come with us."',`gage: If I go down there, I'll get on it with her. I know I will. I've been standing here for twenty minutes, not going.`,{set:'ni-come',like:['moru',2]}],
    say:['"What do you want me to tell her?"',`gage: Tell her that… No. Don't tell her anything.
     gage: See if she's got her scarf on.`,{set:'ni-scarf',like:['tomas',2]}]});
  await tell($,`Somebody coughs. It's a small lady with a large bag.
   sub: Coal tunnel, Slip Nine. I launched out of there twice. The second one even floated.
   sub: Get in the boat.`);await $.move('slips',2,10)}},
{f:'ci-nine',goal:'Nine thousand people, and nobody\'s told them. Talk to three of them, before the whistle goes.',need:3,parts:[
  {f:'ni-dee',id:'dee',at:['slips',12,9,'A girl on a suitcase'],who:[['dee',13,9,-1.5]],run:async $=>{await tell($,`Everybody's got one small case and a blue card. They're standing on a carpet. Somebody's gone to the trouble of putting down a carpet.
     dee: Are you on Four? I'm on Four. I'm two thousand, two hundred and four.
     She's got a sticker of a dog on her case. She's sitting on it, so that nobody'll take it for theirs.
     dee: Ty's on Friday's. He's bringing the black ones. I've got the red ones. It's so we *have* to find each other.`);
     await choose($,'She\'s opened the case to show you. It\'s half a set of checkers, a clean shirt, and a sandwich with TY on it.',{true:['"Dee, there isn\'t a Friday boat."',`She doesn't cry. She looks at the sandwich.
       dee: Mom had the voice on. The one for shots.
       dee: I *knew* it wasn't snow.
       She shuts the case, and she gets back on top of it, with her arms folded.
       dee: Then I'm not going. You can tell them that I'm not going.`,{set:'ni-true',like:['neve',4]}],
      scarf:['Do up her scarf.',`It's got a name sewn into it, in very small, very straight stitches. She puts her chin up, so that you can get at it.
       dee: You do it too tight. That's how my mom does it.`,{set:'ni-tied',like:['moru',3]}],
      where:['"Where will you meet him?"',`dee: At the door. There's got to be a door, and he's got to come in it.
       She's obviously thought about it a good deal.
       juno!: …I need to go and stand over there for a minute.`,{like:['juno',2]}]})}},
  {f:'ni-doc',id:'docn',at:['slips',20,9,'A woman, looking at her watch'],who:[['docn',21,9,-1.5]],run:async $=>{await tell($,`docn: Is it always this slow? I only ask because I've got nineteen people on drips at Union Station.
     docn: The other doctor comes on at ten. It's all been arranged. I've got a receipt.
     tomas!: What's his name?
     docn: It doesn't say. It just says "relief."`);
     await choose($,'She\'s holding out the receipt. She\'s started to look at it herself.',{how:['"How many of the people in this line are doctors?"',`She turns round. She's quite tall. She can see a long way along it.
       docn: Well, there's Hiroshi. And Bea, and Marcus, and… I know all of them. We had a party on Sunday.
       docn: That's everybody.
       docn: That's *everybody.* Who's on tonight?`,{set:'ni-count',like:['ledger',4]}],
      none:['"There isn\'t any relief."',`docn: There must be. I signed them over.
       She reads the receipt again, all the way down. It isn't long.
       docn: I've left a woman on the end bed with a bell. I told her that if she rang it, somebody'd come.`,{set:'ni-bell',like:['moru',3]}],
      cass:['Cass takes his cap off. "Who told you it was arranged, Doctor?"',`docn: A very nice man, with a carnation.
       cass: I had some orders like that, ma'am. They were lovely orders. I kept them for two years before I thought to ring anybody up.`,{if:aboard($,'cass'),set:'ni-count',like:['cass',3]}]})}},
  {f:'ni-hal',id:'hal',at:['slips',26,8,'A pilot, sitting on a gangway'],who:[['hal',26,7,.4]],run:async $=>{await tell($,`hal: Ship One. That's me. I used to do the crop dusting, out past Joliet. Then there weren't any crops.
     hal: She gave us all a seat for somebody. That was the deal. One each. I've got four brothers.
     sub: Which one did you pick?
     hal: I told them the job didn't come with a seat.
     The one next to her in the cockpit's empty. There's a hat on it.`);
     await choose($,'Behind her there\'s a whole ship, all lit up, and as clean as a plate.',{road:['"The road goes both ways, you know. We came in on it."',`hal: Both ways.
       hal: So you could take a load out, and then you could…
       She's got her hand flat in the air, like a plane. She turns it round. She brings it back.
       hal: Nobody said it went *back*.`,{set:'ni-both',like:['tomas',3]}],
      screw:['"Rosemary. What was that about a little screw?"',`sub: One in each. Brass. She'd have to notice that they'd gone, and she's not the noticing kind.
       sub: Nine ships. I'm eighty-one. I can do it in twenty minutes, if nobody *talks* to me.
       hal: I'm not hearing this. I'm checking my mirrors.`,{set:'ni-screw',like:['neve',3]}],
      hat:['"Whose hat is it?"',`hal: Nobody's. It's so I don't have to look at the chair.`,{like:['caldis',2]}]})}}],
  run:async $=>{
  await tell($,`Somebody blows a whistle. Nine thousand people pick up nine thousand cases, all together. It sounds like one large animal, turning over.
   foss: Ladies! Gentlemen! Blue cards in the left hand, if you'd be so good! No pianos! Madam, I *did* say about the parrot.
   He's got a carnation, and a megaphone. He sees you, and he comes over with his arms out.
   foss: Captain! You'll be wanting a good seat. I can do you something near the front.
   foss: Do keep your voice down. They're under the impression that everybody's got one.`);
  const lever=['ni-count','ni-true','ni-bell'].filter(k=>f($,k)).length,b=await choose($,'The first of them have got one foot on the gangway.',{tell:['Take the megaphone. "There isn\'t a second sailing."','',{skill:'persuasion',dc:lever>1?21:23,lever:['ni-count'],win:`It goes round that enormous wet room, and comes back.
     Nobody moves. You've time to think that you've got it wrong.
     Then a woman about halfway down puts up her hand, as if she were in school.
     docn: How many people are staying?
       you: Thirty-one million.
     She looks at her card. She puts her case down on the carpet.
     It's only one case. You wouldn't think that you'd be able to hear it.`,lose:`You've got as far as "There isn't". The megaphone's upside down.
     Up on the quay, somebody with brass buttons has started to run.`,won:'ni-told'}],
    foss:['Give it back to him. "You tell them, Sir Peregrine."','',{skill:'insight',dc:23,lever:['ni-tied'],win:`foss: *I?* My dear fellow, I'm not — I've never — I'm in *tickets.*
     He's looking at the front of the line. There's a girl there, on a suitcase, with her scarf done up.
     He takes the carnation out. He doesn't seem to know what to do with it.
     foss: Ladies and gentlemen. I've sold you all something. I'm rather afraid that it was the whole city.
     He tells them. He does it extremely well. It's the voice.`,lose:`foss: Tell them what?
     He really doesn't know. You can see it. It's never once come up.
     foss: Is one of you unwell? Guard! I think that somebody's unwell!`,won:'ni-told'}],
    screw:['Look at Rosemary. She opens her hand.',`Nine small brass screws, and some fluff.
     sub: Let them get on. They can have a nice sit down.
     hal: Tower, this is One. I've, uh. I've got a light on. I've got all the lights on.
     All the way along the quay, one after another, nine engines cough and go out.
     Somebody with brass buttons has started to run.`,{if:f($,'ni-screw'),set:'ni-stuck',like:['neve',4]}]});
  if(!f($,'ni-told')){const stood=await battle($,[['enforcer',22,8,'Continuance Dockmaster'],['trooper',19,11,'Continuance Guard 1'],['trooper',25,10,'Continuance Guard 2'],['gunner',29,8,'Continuance Marksman'],['spotter',28,11,'Continuance Spotter'],['drone',18,7,'Dock Drone 1'],['drone',26,12,'Dock Drone 2']],{scale:f($,'ni-stuck')?.6:.68,goal:{type:'seize',need:3,text:'Stand on the carpet, between the guards and the line, until people have seen who’s pushing.'},
     fall:{set:'ni-gone',text:`You wake up with your head on somebody's suitcase. A nice doctor's looking into your eye with a flashlight.
   Two of the ships have gone. You can still see the wash.
   docn: That was One and Two. They went before we'd understood it. The rest of us stopped.
   docn: That's two thousand people. I hope that somebody's meeting them.`}},`You wake up with your head on somebody's suitcase.`);
   if(stood){await tell($,`It's the pushing that does it. They've been such a very good line. Nobody'd laid a hand on any of them until then.
     One of the guards has got hold of a girl by her scarf. She bites him.
     dee: He's MY cousin! I'm not GOING!
     docn: What does she mean? What does she mean, she's not going?
     It goes back along the line, from one to the next. You can watch it go. Nine thousand heads turn round.`);$.set(f($,'ni-stuck')?'ni-stuck':'ni-told')}}
  await tell($,f($,'ni-gone')?`The other seven thousand are going up the stairs. They're helping one another with the cases.`:`They don't shout. They ask one another things. "Did you know?" "No. Did you?"
     And then the whole line turns round, starting from the back, so that the last ones are first. It goes up the stairs to Union Station with its cases, and its parrot.`,
   `docn: End bed. There's a woman with a bell. I'm coming, I'm *coming* —
   foss: I do hope that nobody'll be wanting a refund.
   Ledger's walking up beside them with his notebook out. He's got a new page.
   ledger!: Good evening. I wonder if I might ask what you do?`);
  await tell($,`Dee hasn't moved. She's holding the case on her knees.
   dee: Is he still at Aunt Rhoda's?
     you: Row nine.
   dee: He'll have the black ones.`);$.set('ni-done');$.pay(120)}});
// Row nine, for the rest of the story
C.talk('union','dee',24,10,1.4,'Dee and Ty, playing checkers',['ni-done'],$=>tell($,$.next('xdee',[`ty: She keeps saying that she came *back* for me. I didn't go anywhere.
   dee: I was on the *carpet*, Ty.`,`dee: King me.
   ty: You can't be a king. You've been a king three times.
   dee: So put it on top.`,f($,'gage-turn')?`dee: Mom's hat's gone. She says that she dropped it. She's *never* dropped anything.`:`dee: Mom's working late. She'll come and get us. She always comes and gets us.`])));
C.stand('union','ty',26,10,-1.4,['ni-done']);
C.talk('union','docn',8,5,.6,'Dr. Ross, with nineteen patients',['ni-done'],chat('xdoc',`docn: She'd rung it eleven times. She said that she knew I'd only popped out.`,`docn: We've got forty-one doctors on tonight. We've never had forty-one doctors. Somebody's had to draw up a *rota.*`));
