// More of Chicago: a train that won’t stop, a man at the end of a tunnel, everybody getting ready, and a hot dog.
import {tell,choose,chat,crew,aboard,known} from './kit.js';
import {must} from './perpetua.js';
import {battle} from './tern2.js';
import {C} from './chicago.js';
import {after} from './ring3.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
C.cast({sub:['Rosemary, who built submarines','sub'],tib:['Mr. Tibbets, Lane Office','tib'],guardc:['A Continuance guard','contg'],dish:['Big Lou, deep dish','dish'],tavern:['Little Lou, tavern style','tavern'],beef:['Tina, Italian beef','beef'],ketch:['A man in a long coat','ketch'],judge:['Mrs. Stavros, aged ninety-one','judge'],picklec:['Dolores, pickles','picklec'],ump:['The umpire, aged ten','ump'],gladh:['Harold, who was married to Gladys','gladh'],bern:['Bernice, a typist','bern']});
C.door('loop','el',31,10,'Up to the L',[2,3],'ci-tower',$=>0);C.door('el','loop',0,3,'Down to Wabash',[30,9]);
C.door('river','tunnel',3,3,'A manhole, with a ladder',[1,6],'ci-el',$=>tell($,`It's a manhole. It says DEEP TUNNEL, 1975. Somebody's chalked underneath, *You don't want to*.`));C.door('tunnel','river',0,6,'Up the ladder',[4,3]);
after(C,'ci-tower',
{f:'ci-el',id:'train',at:['el',5,3,'The Brown Line, going much too fast'],who:[['motor',4,2,1.2],['sub',6,4,-1]],goal:'Darnell\'s on the radio. Something\'s wrong with the Brown Line. Get up to the platform at Wabash.',run:async $=>{
  await tell($,`motor: It was the *list*. Somebody saw your list. All the folks with their hands up. She sent a bunch of guys to collect 'em.
   motor: She needs welders. For her ships. She's got forty of 'em locked in the front car, and she's taking them down to the lake.
   sub: I built three submarines, young lady, and nobody's ever *collected* me before. I hit one with my bag.
   The whole train leans over. It's going round the Loop like water round a drain. The windows are full of other people's kitchens.`);
  await tell($,`neve: Can't you *stop* it?
   motor: They got a guy on the brake. We go round once every six minutes. The next time that we hit the switch at Lake Street, we go down the ramp, and then we're in the tunnel, and then they're *gone*.
   tomas: How long?
   motor: …Five minutes.`);
  const a=await choose($,'There are four cars between you and the front. There\'s somebody with brass buttons in every one.',{quiet:['"Everybody on the train. Stand up."',`They've been pretending not to listen again. There are four hundred of them.
     The old lady with the mitten gets up first. Then there's a man with a mop. Then you can't see the guards at all. There's just a great many people, all saying, "Excuse me," and "Sorry, is this your foot?"
     motor: Folks, this is an *express*.`,{set:'el-crowd',like:['juno',3]}],
    roof:['Go over the top.','',{skill:'stealth',dc:21,win:`It's all wind up there, and sparks. You go flat every time there's a bridge. Neve's laughing. She can't help it.
     You drop down through the hatch of the second car, right on top of a sergeant.`,lose:`It's all wind up there, and sparks. You'd have made it, if it weren't for the laundry. Somebody's got a line across the tracks at Adams.
     You come down through the hatch wearing a nightgown.`,won:'el-roof'}],cars:['Go through the cars, one at a time, when nobody\'s looking.','',{skill:'stealth',dc:20,creep:'cars',win:`There are forty faces behind the glass of the front car. One of them puts her finger to her lips.
     The lock gives. The door slides. The sergeant's still looking the other way when somebody taps him on the shoulder with a hatpin.
     He sits down. He puts his hands on his head. Forty welders sit down all round him, very politely, as if it were a bus.`,lose:`You get as far as somebody's lunch. It was egg. You put your knee in it, and it had a *lid*.`,won:'el-cars'}]});
  if(!a.sneak?.ok)await battle($,[['enforcer',24,3,'Continuance Sergeant'],['trooper',19,2,'Continuance Guard 1'],['trooper',21,4,'Continuance Guard 2'],['gunner',26,2,'Continuance Marksman'],['burner',16,4,'Continuance Burner'],['spotter',28,4,'Continuance Spotter']],{scale:any($,'el-crowd','el-roof')?.68:.8,goal:{type:'reach',need:1,zone:[[29,2],[29,3],[29,4]],text:'Get to the front of the train and pull the brake. Or clear every car.'}},`You wake up on a seat, next to a lady with a bag. "Lake Street," she says. "We went round again. I sat on the *driver*."`);
  await tell($,`You pull it.
   Every wheel on the Brown Line screams. Everybody falls over, very slowly, in the same direction. It stops with its nose sticking out over Lake Street, and four stories of nothing underneath.
   motor: …This is Lake. Doors open on the *left*. For the love of God, nobody use the right.`);
  await choose($,'Forty people are climbing out of the front car. They\'re looking at you as if you were in charge.',{ask:['"Can any of you stop her?"',`sub: Stop her? Honey, there's a *valve*. I designed the bilges on that class of ship. You turn one little screw, and they won't go anywhere but down.
     She's got a hatpin. She's looking at it thoughtfully.`,{set:'el-valve',like:['tomas',3]}],
    home:['"Go home. Go to your families."',`Nobody moves.
     sub: And then who'd *fix* it?
     She puts her bag back on her arm.
     sub: We're coming with you. Try and stop us. We've had a very boring *year*.`,{set:'el-come',like:['moru',2]}]});$.pay(90)}},
{f:'ci-tunnel',id:'boatt',at:['tunnel',4,6,'A boat, in the dark, with a name on it'],who:[['sub',5,5,1]],goal:'The lane\'s being shut from this end. There\'s an office, at the bottom of the Deep Tunnel. Rosemary knows the way.',run:async $=>{
  await tell($,`sub: Lane Office. It's all the way down. My brother-in-law used to deliver their *milk*.
   It's thirty feet across, and it goes on for a hundred miles. They dug it so that the city wouldn't drown. There's a rowing boat. It's called *The Taxpayer*.
   ledger: Every lane that has gone out was closed by hand. I have the times. It is always at nine in the morning. It is always a weekday.
   juno: Somebody's got a *job*.`);
  await tell($,`You row. The oars go *clop*. The dark gives it back to you: *clop*. *Clop*.
   *Clop.*
   neve: That was one too many.`);
  await battle($,[['stalker',14,5,'Scrubber, off its lead'],['stalker',17,8,'Weeder, gone blind'],['stalker',22,4,'Mule, with nobody to follow'],['drone',19,3,'Tunnel Lamp 1'],['drone',25,8,'Tunnel Lamp 2'],['walker',27,6,'The Old Digger']],{scale:.72},`You wake up in the bottom of the boat. It's been going along by itself. Something with a great many legs is swimming in front, towing it. It seems to think you're the *mail*.`);
  await tell($,`tomas: They weren't attacking. They've been down here since it was dug. They only wanted somebody to tell them it was *finished*.
   He pats the big one. "It's lovely work," he says. "It's a lovely tunnel. You can stop now."
   It folds itself up. It takes about a minute. It looks like a dog who's finally been let onto the bed.`)}},
{f:'ci-office',id:'tibb',at:['tunnel',30,5,'A lit window, with a man behind it, eating a sandwich'],who:[['tib',31,4,-.8]],goal:'There\'s a light on, at the end of the tunnel.',run:async $=>{
  await tell($,`It's an office, with a potted plant, and a calendar of kittens. One whole wall is brass levers, in rows, and nearly all of them are down.
   tib: You'll have to wait. I'm on my *lunch*.
   He's about sixty. He's got sleeve garters. He's got a name badge. It says TIBBETS, and under it, LANE OFFICE (ACTING).
   tib: One a day. It's all in here. "To be closed in sequence, for the safety of the colonies." I haven't missed a morning in nine years.
   cass: Who gave you the order, sir?
   tib: The Protectorate.
   Nobody wants to be the one to say it.`);
  await tell($,`There's a list on the wall, in pencil. It's got all of your names on it. HALFWAY. PELL. KESTREL. TERN. They've got a neat little line through them, and a date.
   There's one left. It says SECUNDA. It says TOMORROW.
   tib: And then I'm done. I get a *clock*.`);
  const a=await choose($,'He\'s wrapping up his crusts. He\'s very tidy. He\'s closed forty roads, and he\'s never once been told what was at the end of them.',{tell:['Tell him. One lever at a time. Say who lives there.',`You start with Tern. You tell him about the lamps. You tell him there's a man called Magnus, who carved cheeses out of wood, so that nobody'd worry.
     He's stopped chewing.
     You tell him about a door on an island. You tell him about a boy who found a bean on his glove.
     tib: They're just… It only says *names*. I thought they were only *names*.
     tib: Is there somebody called *Bo?* At this one? It says she's six.`,{set:'ti-told',like:['ledger',4]}],
    order:['Cass stands up straight. "Mr. Tibbets. You\'re relieved."',`cass: Patrol Post Eleven, sir. I kept a light on for two years, after everyone'd gone. I know what it is. You think that if you stop, then it'll all have been for nothing.
     cass: It wasn't. But it's done. I've got the watch.
     It's a very long time before he lets go of the lever.
     tib: …Nobody ever came down. Nine years. Nobody even came down to *check*.`,{if:aboard($,'cass'),set:'ti-relieved',like:['cass',5]}],
    lunch:['Sit down on the step. "What\'s in the sandwich?"',`tib: …Egg.
     tib: It's always egg. I make two. I don't know why I make two.
     He looks at the other one. He holds it out.
     You eat it. It's very good. You tell him so. You tell him about a man on Tern who'd have liked it, and by the time you've got to the crusts you've told him about every lever on the wall.
     tib: I'd have had them all to *lunch*. If somebody'd said.`,{if:known($,'p'),tag:'Known for putting people first',lean:'p2',set:'ti-told',like:['moru',3]}],
    lever:['Take the sandwich out of his hand. "Which one opens them?"',`tib: *Opens?*
     He looks at the wall. You can see it coming to him, from a very long way off.
     tib: They go *up*.
     tib: They go up as well. My God. I never *thought* of that.`,{set:'ti-lever',like:['neve',2]}]});
  await tell($,`He gets hold of TERN. It's stiff. He gets both hands to it. You get hold of the other side.
   It goes up. It goes *clunk*. Somewhere a very long way over your head, there's a road.
   tib: Oh. That's much nicer. It's got a much better *noise*.
   He does Kestrel by himself. By the time that you've reached the ladder, he's doing them two at a time. He's *singing*.`);$.pay(100);$.find()}},
{f:'ci-ready',goal:'It\'s nearly midnight. There are thirty-one million people, and there\'s one bridge. Get Union Station ready.',need:3,parts:[
  {f:'rd-tell',id:'mayor',at:['union',14,5,'The mayor, with a microphone that he doesn\'t want'],who:[['mayor',14,4,0]],run:async $=>{await tell($,`mayor: I gotta tell 'em. You were right. I got it all written down. I got a *joke*.
     He's shaking. He's holding the paper upside down.
     mayor: What if they all just… lie down?`);
     await choose($,'Forty thousand people have noticed that there\'s somebody at the microphone.',{hold:['Stand next to him. Next to. Not in front.',`mayor: Hey. It's Des. So. I haven't been straight with you.
       He tells them. He leaves out the joke.
       Nobody lies down. Somebody at the back shouts, "*So what do we DO?*"
       He looks at you. He's got tears running down into his collar, and he's grinning like a kid.
       mayor: You hear that? They want to know what we *do!*`,{set:'rd-stood',like:['cass',3]}],
      joke:['"Start with the joke."',`mayor: Okay. So. A guy walks into a pumping station…
       Nobody's ever told a worse joke into that microphone. It gets a laugh that shakes the dust off the roof.
       And *then* he tells them.`,{set:'rd-joke',like:['caldis',3]}]})}},
  {f:'rd-boat',id:'lupe2',at:['pier',16,8,'Lupe, and every boat in Chicago'],who:[['lupe',17,8,-1.5],['kidc',18,10,-1.4]],run:async $=>{await tell($,`About two hundred have come: swan boats, and a tour boat, and a bathtub with an engine on it.
     lupe: They're coming at the Lungs over the bridge, right? So nobody's looking at the *lake*.
     kidc: I'm an *admiral*.`);
     await choose($,'She\'s got a harbor light under her arm. It\'s still warm.',{lead:['"Put the light on the first one. They\'ll follow it."',`lupe: Follow it?
       cass: That's what it's *for*, ma'am.
       They go out in a line, without any noise. They look like a necklace that somebody's dropped in the water.`,{set:'rd-boats',like:['cass',3]}],
      safe:['"Take the kids. Get them out on the water, where it\'s safe."',`lupe: Yeah. Yeah, okay.
       kidc: But I'm an *admiral!*
       lupe: So who's gonna look after my *fleet?*
       He thinks about it. He salutes. It nearly knocks his hat off.`,{set:'rd-kids',like:['moru',3]}]})}},
  {f:'rd-bell',id:'card2',at:['nave',13,11,'The Cardinal, on the end of a rope'],who:[['card',13,10,0],['nurseb',11,12,1]],run:async $=>{await tell($,`card: It hasn't been rung for seven years. It uses up too much *puff*.
     card: I won't bless anybody's battle. You'd better know that. I'd bless every one of you, on both sides, until my arm fell off. But it isn't a *battle* that you want, is it? You'd like them to come out of their houses.
     nurseb: He's going to pull his *back* again.
     card: There'll be people hurt. Bring them here. I don't mind what they've got on their buttons.`);
     await choose($,'It\'s a very big bell. It\'s a very small man.',{help:['Get hold of the rope as well.',`It takes four of you. For a moment it doesn't do anything at all.
       And then it goes. You feel it in your ribs. It goes out over the whole city, and one after another, all down the streets, there are lights in the windows.
       card: That's *much* better than a sermon.`,{set:'rd-bell-on',like:['moru',3]}],
      beds:['"How many beds have you got?"',`card: None! Isn't it dreadful?
       nurseb: There'll be two hundred by midnight. I've asked everyone to move up.
       You carry cots. Caldis carries two at a time. He makes the corners *beautifully*.`,{set:'rd-beds',like:['caldis',3]}]})}}],
  meet:['river',8,6,`The clocks start. There are a great many of them, and they've none of them ever agreed. It takes about four minutes for it to be midnight.`],
  run:async $=>{await tell($,`You're standing by the river. There are some people behind you. There are more than there were.
   sub: Right. Which one of these bridges do they *want?*`);$.rest(true)}});
after(C,'ci-last',{f:'ci-steps',id:'steps',at:['lungs',5,9,'The stairs, and everyone sitting on them'],who:[['juno',4,10,1.2],['tomas',6,8,-1],['neve',3,9,1.4],['caldis',8,9,-1.5],['cass',5,12,2.8],['ledger',9,11,-2],['moru',7,12,-2.8],['augie',7,10,-1],['sub',3,11,.6]],goal:'It\'s over. Everybody\'s sitting on the stairs.',run:async $=>{
  await tell($,`Nobody wants to be the first to stand up. *Hoom*, goes the floor. *Hoom*. *Hoom*.
   sub: Sixty on the button. You could set a watch by her.
   Captain Gage's thermos is going round. It's got her kid's name on it. When it gets to Moru, she smells it, and thinks, and puts something in it out of her pocket, and it's a good deal more popular after that.
   caldis!: I've remembered it. What I was going to say.
   juno!: Go on, then.
   neve!: Is it long?
   caldis!: It was rather long. It had a *shape*. It began with… No.
   juno!: Go *on*.
   caldis!: I'm so sorry. I was looking at you all, and it's gone again.`);
  const id=['juno','tomas','neve','caldis','cass','moru'].sort((a,b)=>($.S.likes[b]||0)-($.S.likes[a]||0))[0];$.set('step-'+id);
  await choose($,'There\'s a space on the bottom step. It\'s next to someone who\'s been next to you for a very long time.',{sit:['Sit down.',''],stand:['Put your hand on their shoulder.','']});
  await tell($,id==='juno'?`juno!: You remember that first day? You had a letter under your mattress, and you wouldn't tell us. I thought, that one's trouble.
     juno!: I'd have followed you anywhere. From about the second week. I never said, 'cause you'd have got *smug*.`:id==='tomas'?`tomas!: Forty years, I've been fixing things so that they'd last until next week.
     tomas!: That'll last. That'll still be going when nobody remembers who did it. I find I don't mind that at all.`:id==='neve'?`neve!: I did the sums. If I hadn't got in that crate, then I wouldn't have met any of you.
     neve!: It was a really *horrible* crate. I'd get in it again.`:id==='caldis'?`caldis!: I used to have forty-one names. I can't have used more than three.
     caldis!: You only ever call me the one. I've noticed that I come when you say it.`:id==='cass'?`cass!: I've written it up, sir. It's only one line. "All present."
     cass!: I've never been able to put that before.`:`moru!: Somebody was asking me if I am tired.
     moru!: I am thinking about it. I am thinking, *yes*. It is a very nice tired. It is the kind that you are having at the end of a day.`);$.like(id,2);
  await tell($,`A gray light's coming down the stairs. Up there, it's morning.`)}});
// ---------- the last true Chicago dog ----------
const BITS=[['dg-bun','a poppy-seed bun'],['dg-must','yellow mustard'],['dg-onion','chopped onion'],['dg-relish','relish that glows'],['dg-tom','two slices of tomato'],['dg-pick','a pickle spear'],['dg-pep','two sport peppers'],['dg-salt','celery salt']];
C.side('dog','Dragged Through the Garden',['ci-loop'],[
 {f:'do-1',at:['loop',10,5,'Mr. Papadakis, in despair'],who:[['hotdog',10,3,0]],text:'Mr. Papadakis hasn\'t made a true Chicago dog in his life. He\'s got the dog. He\'s missing the other eight things. Nobody\'s ever to mention ketchup.',run:async $=>{await tell($,`hotdog: You want to know a secret? I'm a *fraud*.
   hotdog: What you had? That was a sausage, and an onion, and a prayer. My grandfather made it right. *His* grandfather made it right. Eight things. You drag it through the garden. And there's no garden!
   He's got a card. It's laminated. It's been laminated about four times.
   hotdog: "Bun, with the poppy seeds. Mustard, yellow. Relish, so green that you want to call somebody. Onion. Tomato. Pickle. Two sport peppers. Celery salt."
   hotdog: And you see that? At the bottom? In red?
   It says NEVER. It's been underlined so hard that it's gone through.`);
   await choose($,'There\'s a man on the other side of the street, in a long coat. He\'s looking at the hot dog cart. He licks his lips.',{swear:['"We\'ll find them. All eight."',`hotdog: You'd do that? For a *hot dog?*
     caldis: I've started wars for less.`,{like:['caldis',2]}],why:['"What\'s so bad about ketchup?"',`Everyone in the street has stopped walking.
     hotdog: …They're from out of town. *They don't KNOW.*
     benny: Jeez, lady.`,{set:'do-why',like:['neve',2]}]})}},
 {f:'do-2',goal:'Eight things for the last true Chicago dog. Somebody in this city\'s still got every one of them.',need:8,text:'All eight. They\'re in Moru\'s pocket. She says that it\'s the best that her coat\'s ever smelled.',parts:[
  {f:'dg-bun',at:['union',28,13,'A teacher, and a very old lunchbox'],who:[['teach',29,13,-1.5]],run:async $=>{await tell($,`teach: Poppy seeds? We grew them for *science*. They've each got a jar. They've each got a *name*.
     There are thirty jars. There are thirty children, watching you.
     teach: You'd need about two hundred for one bun. Ask nicely.`);await choose($,'The one on the end is called Gerald. He\'s got a face drawn on him.',{ask:['"Would Gerald like to be famous?"',`They have a meeting. It takes ten minutes, and there's a show of hands.
       You get two hundred and six seeds, and a note that says that Gerald likes to be *near the top*.`,{like:['tomas',1]}]})}},
  {f:'dg-must',at:['loop',6,10,'The deep dish side of the street'],who:[['dish',5,10,1.5],['tavern',8,10,-1.5]],run:async $=>{await tell($,`Somebody's painted a white line down the middle of the sidewalk, and there's a man on each side of it. They've got the same nose.
     dish: Pizza has got *walls!* You need a *fork!* It's a *commitment!*
     tavern: It's a *casserole!* You cut it in squares, it's *thin*, you hold it in one hand, you hold a *beer* in the other. That's how God intended!
     dish: I'm Big Lou.
     tavern: *I'm* Lou.
     They haven't spoken for thirty years, except like this. They've got one jar of mustard. It was their mother's. It's sitting on the line.`);
     await choose($,'They\'ve both got their arms folded. They both want to know what you think.',{deep:['"Deep dish."',`dish: HA!
       tavern: Ma always said that out-of-towners liked you *best*.
       The two of them look at the jar.
       dish: …She said that about *you*.
       They're both looking at the jar.`,{like:['tomas',1]}],thin:['"Tavern style. In squares."',`tavern: *Thank* you!
       dish: She used to cut it in squares.
       tavern: …Yeah. She gave you the corners. You liked the corners.`,{like:['juno',1]}],both:['Rub out a bit of the line with your foot.',`They watch your foot.
       dish: Hey.
       tavern: Hey, you can't —
       Neither of them stops you. Moru sits down on the clean bit. There's room for about two more.`,{set:'dg-peace',like:['moru',3]}]});await tell($,`dish: Take the mustard. Bring back the *jar*.`)}},
  {f:'dg-onion',at:['nave',22,5,'Sister Bernadette, crying over a bucket'],who:[['nurseb',22,4,0]],run:async $=>{await tell($,`nurseb: It's the *onions*. I'm not upset. I'm never upset. It's four hundred onions.
     nurseb: Take one. Take *ten*. He'll only put them in the coffee.
     card!: I only did that *once*.`)}},
  {f:'dg-relish',at:['river',28,4,'A window in the lock-house, and it\'s glowing'],run:async $=>{await tell($,`On the sill, behind the glass, there's a jar. It's so green that there are moths round it.
     There's a note stuck to it. AUGIE'S GRANDMA'S. DO NOT REFRIGERATE. IT GETS *MAD*.
     tomas: He uses it for a night-light. Is it… safe?
     juno: It's *Chicago* safe.
     You take two spoonfuls. It hums. You put it in Ledger, for the sake of everybody's pockets.
     ledger!: I can feel it *thinking*.`)}},
  {f:'dg-tom',at:['river',8,11,'A tomato plant, on somebody\'s windowsill'],run:async $=>{await tell($,`There's one tomato. *One*. It's about as big as a marble. There's a sign, on a stick. It says, DON'T EVEN THINK ABOUT IT.
     There's a very old man, in the window. He's holding a broom.`);await choose($,'He\'s been looking after that tomato since April.',{trade:['Give him a seed, from Terrace Nine.','He looks at it. He puts on his other glasses.\n     "Does it like the dark?" he says.\n     You tell him that it *sings*.\n     He cuts the tomato himself. He does it with a ruler.',{like:['moru',2]}],tell:['"It\'s for a hot dog. A real one."','He puts the broom down.\n     "With the *celery salt?*" he says. His voice has gone.',{like:['caldis',1]}]})}},
  {f:'dg-pick',at:['pier',26,11,'A barrel, and a woman with very strong arms'],who:[['picklec',27,11,-1.5]],run:async $=>{await tell($,`picklec: Spear or chip?
     It's a test. You can tell that it's a test. There are six people in the line behind you, and they've all gone quiet.`);await choose($,'She\'s got the tongs in her hand.',{spear:['"Spear."',`picklec: *Kosher dill?*
       "Naturally," says Caldis, who's never seen one in his life.
       She breathes out.
       picklec: Okay. You can stay.`,{like:['caldis',2]}],chip:['"…Chip?"',`She puts the lid back on the barrel. She does it very slowly.
       picklec: I'm gonna count to three. And I'm gonna forget I heard that.
       She gives you a spear.`,{like:['neve',1]}]})}},
  {f:'dg-pep',at:['loop',28,4,'An Italian beef, and an argument'],who:[['beef',29,3,-.6]],run:async $=>{await tell($,`beef: Dry, wet, or *dipped?*
     juno: What's dipped?
     She takes the whole sandwich. She puts it in the gravy. She holds it under, as if it owed her money. She hands it over. It's got the structural integrity of a wet sock.
     juno: Oh my *God*.
     beef: You stand like *this*. Elbows on the counter. Feet back. That's the Italian stance. Otherwise it goes on your shoes.
     All of you do the stance. There are nine of you, in a row. People are taking pictures.`);await choose($,'There\'s a jar of little green peppers next to her elbow. They\'re shaped like a dare.',{eat:['Eat one.',`It takes about four seconds.
       You see your grandmother. You see the beginning of the world. You see, very briefly, *God*, and he's got a glass of milk.
       beef: That's a sport pepper. Take the *jar*, honey. You earned it.`,{like:['juno',3]}],buy:['Pay for two.',`beef: Two? You want *two?* Who eats two?
       hotdog!: It's TWO! It's ALWAYS TWO! shouts somebody, from the other end of the street.`,{like:['tomas',1]}]})}},
  {f:'dg-salt',at:['union',4,11,'A lady who\'s kept something in her purse'],run:async $=>{await tell($,`She's ninety. She's on the bench by the wall. She's got a very small shaker, with a silver lid.
     "It was on the table when I got married," she says. "I took it. I've felt bad about it for sixty-eight years."
     There's about a spoonful left. It smells of a summer.
     "You'll bring me half?" she says.`);$.set('dg-half')}}]},
 {f:'do-3',id:'dogjudge',at:['loop',10,5,'A cutting board, eight things, and Mrs. Stavros'],wait:$=>f($,'do-2'),who:[['hotdog',10,3,0],['judge',12,5,-1.5],['ketch',7,6,1.5]],text:$=>f($,'do-perfect')?'It was perfect. Mrs. Stavros cried. It\'s framed, on the side of the cart. It\'s not the recipe. It\'s the napkin.':'It was a Chicago dog. It was mostly in the right order. Mrs. Stavros says that you\'ll do better next year.',run:async $=>{await tell($,`A crowd's turned out, and so has the brass band. It's only got a tuba in it.
     hotdog: My hands are shaking. I can't. You do it. You brought them. You do it, and *I'll read the card*.
     hotdog: This is Mrs. Stavros. She's the last person alive who's had a real one.
     judge: I was *six*. I'll know.`);
   let good=0;const step=async(q,o,right)=>{const a=await choose($,q,o);if(a.id===right)good++};
   await step('The dog\'s in the bun. It\'s all-beef, and it snaps. What goes on first?',{must:['Yellow mustard. In a zigzag.',`judge: *Mm-hm*.`],onion:['The onions.',`There's an intake of breath. The tuba goes *flat*.
     judge: …Go on.`],ketch:['The man in the long coat leans over. He opens his coat. There\'s a little red bottle. "Psst," he says.',`ketch: Nobody's *looking*. Just a drop. Kids like it.
     juno: Walk away.
     ketch: It's *sweet* —
     juno: Walk. *Away*.
     He goes. He'll be back. You put the mustard on.`]},'must');
   await step('Next. It glows. The whole crowd\'s gone faintly green.',{relish:['Relish, all the way along. And then the onions.',`judge: She's done this *before*.`],peppers:['The peppers.',`hotdog: *Relish!* It's *relish*, and then *onion*, it's in the SONG!`]},'relish');
   await step('Now it\'s the big three. Tomato, pickle, peppers. Where?',{wedge:['Tomato down one side, tucked in against the bun. Pickle down the other. The peppers on the top.',`Nobody breathes. It's a wonderful thing to see. It's like watching somebody hang a very small *picture*.`],pile:['Pile them on.',`One of the tomatoes gets away. It rolls down State Street. A boy chases it for two blocks, and brings it back in his hat.`]},'wedge');
   await step('There\'s one thing left. There\'s about a spoonful of it in the world.',{dash:['A dash. Just a dash. From up high.',`It comes down like snow.
     You can smell it from the back of the crowd. An old man's taken his hat off.`],all:['All of it.',`judge: Whoa, whoa, *whoa*. It's a hot dog. It's not a *driveway*.`]},'dash');
   if(good>=4)$.set('do-perfect');
   await tell($,`She picks it up. She doesn't cut it. She'd never cut it. She leans over, with her elbows out.
     *Snap.*
     She chews. She's got her eyes shut. She chews for what must be a full minute, and there are nine hundred people in the street, and you could hear a poppy seed drop.`);
   await tell($,good>=4?`judge: There's a ballpark.
     judge: It's hot. My dad's got me on his shoulders. He's got mustard on his *tie*.
     She opens her eyes. She's six. She's ninety-one.
     judge: That's it. That's *it*. That's the one.
     Mr. Papadakis has sat down on the curb, with his apron over his head.`:`judge: It's not right.
     Your heart goes down like an elevator.
     judge: It's not *right*. It was never right! My dad's was never right *either!* He always forgot the —
     She's laughing. She's got mustard on her chin.
     judge: Give me the rest of it. *Give* it.`);
   if(f($,'dg-half'))await tell($,`You take the other half across to Union Station, in a napkin. She's still on the bench.
     She doesn't say anything. She moves over, so that there's room for somebody who isn't there. Then she eats it. She eats it very, very slowly.`);
   $.pay(150);$.find();$.like('caldis',2)}}]);
// ---------- next year ----------
C.side('cubs','There\'s Always Next Year',['ci-winnie'],[
 {f:'cb-1',at:['union',24,9,'Thirty children, a broom handle, and a rolled-up sock'],who:[['ump',25,9,-1.5],['kidc',26,10,-1.4],['teach',22,10,1.2]],text:'The Union Station Cubs haven\'t won a game since anybody can remember. It isn\'t clear who they\'ve been playing.',run:async $=>{await tell($,`kidc: We need nine. We got *thirty*, but they're all on the same side.
   ump: You guys can be the *visitors*. The visitors gotta lose. It's traditional.
   ledger: I have read about this game. There are two hundred thousand pages of numbers. It is the most beautiful thing that your species has ever done.
   cass: What are the rules, please?
   They tell you. It takes forty minutes. At the end of it, nobody knows less than Cass.`)}},
 {f:'cb-2',at:['union',22,8,'Top of the ninth'],who:[['ump',25,9,-1.5],['kidc',26,10,-1.4],['teach',22,10,1.2]],text:$=>f($,'cb-lost')?'The Union Station Cubs won, four to three. Forty thousand people were awake. There\'s going to be a parade.':f($,'cb-hit')?'You won. Nobody\'s talking to you. Moru\'s been traded.':'It rained in the station. Nobody knows how. It\'s being replayed on Tuesday.',run:async $=>{await tell($,`It's four to three, to the Cubs. There are two out. There's a dentist on second base.
   Everybody's awake. They've been pretending not to watch, and then around the fourth inning somebody shouted at the umpire, and that was that. There's a man selling peanuts. You don't know where he got the peanuts.
   Moru struck out, looking. She said it seemed unkind to hit it. Caldis stole third, and then he gave it back. Juno's been thrown out for *language*.
   And it's you. The kid in the hat's on the mound. He's got his tongue sticking out.`);
   if($.ui.play3)await $.ui.play3('sock');
   await choose($,'It\'s the last pitch. Here it comes. It\'s a sock.',{miss:['Swing. Miss it by a mile.','',{skill:'deception',dc:15,win:`You swing so hard that you go right round, and you sit down. It's a *masterpiece*. There isn't a person in that station who'd swear you meant it.
     ump: Strike THREE!
     You've never heard the sound before. It's what forty thousand people do when they've just been given something. They've got him up on their shoulders. He's lost his hat.
     kidc: WE WON! WE WON! It's NEXT YEAR!`,lose:`You swing. You miss. You wink at Neve. He *sees* you.
     kidc: You did that on *purpose!*
     ump: Strike three! She's OUT! I don't care! It *COUNTS!*
     It counts. It turns out that nobody minds at all.`,set:'cb-lost',like:['moru',3]}],
    hit:['Hit it. He\'d know.',`It goes up. It goes up past the clock, and past the big dead board, and it gets smaller and smaller, and it goes straight through the *roof*.
     Through the hole there's one small, square, bright bit of sky. The light comes down through it, right onto second base.
     Nobody's cross for very long. They're all standing underneath it, with their faces turned up.`,{set:'cb-hit',like:['juno',3]}],
    walk:['Put the bat down. Shake his hand.',`kidc: What're you *doing?* It's a full *count!*
     And then something lands on your nose. It's wet. There's another. It's coming from the roof. It's *raining*, indoors, in Union Station, on the third base line.
     teach: …Rain delay.`,{like:['cass',2]}]});$.pay(60)}}]);
// ---------- the other five ----------
C.side('six6','Six of Us, on a Tuesday',['ci-winnie'],[
 {f:'sx-1',at:['union',22,7,'Miss Okafor, with a list of five names'],who:[['winnie',22,6,0]],wait:$=>!f($,'ci-tower')||f($,'ci-need'),text:'There were six of them who wrote the letter. Miss Okafor would like the others to know that somebody answered.',run:async $=>{await tell($,`winnie: There was me. There was Gladys. There was Rosemary, she's on the Brown Line, she gets carsick if she sits down. There was Bernice, who couldn't spell. There was Honor.
   juno: …*Honor?*
   winnie: Little Honor Whitcombe. She was our junior. She was so *bright*. She did the numbers. "Four billion", that's her. She checked it fourteen times. She cried on the carbon.
   winnie: She said it was no use, just being sorry. She said somebody ought to *do* something. And then she went off, and she did.`);
   await choose($,'She\'s straightening the list. It\'s already straight.',{find:['"We\'ll find them."',`winnie: You're good kids. Wear a scarf.`,{like:['moru',2]}],honor:['"Does she know that it came?"',`winnie: I don't think that anybody's had the nerve to tell her.`,{set:'sx-honor',like:['neve',2]}]})}},
 {f:'sx-2',goal:'Find two of the others who wrote it, and tell them.',need:2,text:'Harold\'s keeping the napkin. Bernice would like it to be known that "defense" has got an S in it.',parts:[
  {f:'sx-a',at:['nave',5,13,'An old man, talking to a photograph'],who:[['gladh',4,14,.6]],run:async $=>{await tell($,`gladh: She said, "Harold, they'll write back." I said, "Glad, it's a hundred and fifty *years*." She said, "Well, then I'll wait up."
     You tell him.
     He doesn't say anything. He turns the photograph round, so that it's facing you.
     gladh: Say it again. She was a bit deaf.`);$.like('moru',2)}},
  {f:'sx-b',at:['pier',5,8,'A lady, feeding a seagull her own sandwich'],who:[['bern',4,8,1.4]],run:async $=>{await tell($,`bern: The *letter?* The one with "Look to your own defense"? I said, there's an S. Win said, there's a C. We didn't speak for a *month*.
     bern: They answered?
     She gives the gull the whole of the rest of the sandwich.
     bern: We only did it 'cause it was raining. We couldn't go *out*.`);$.like('ledger',2)}}]},
 {f:'sx-3',at:['union',22,7,'Four old ladies, and an empty chair'],wait:$=>f($,'ci-last'),who:[['winnie',22,6,0],['bern',20,7,1.4],['sub',24,7,-1.4],['whit',26,8,-1.5]],text:'They\'ve started another one. "To the people of the Hyades. Well, hello."',run:async $=>{await tell($,`She's standing a little way off. She's got her coat buttoned up wrong. She's looking at the typewriter.
   whit: I shouldn't have come.
   winnie: You're late.
   She hasn't looked round.
   winnie: We're doing the second paragraph.
   whit: Win, I took the *engines*. I nearly —
   winnie: Yes. You did. That was very wrong, and we're going to talk about it for a long time. Sit *down*, Honor. Bernice can't add.
   There's one chair. It was Gladys's. Nobody says anything about it. Somebody just turns it round, so that it's facing her.`);await tell($,`*Clack. Clack. Clack.*
   whit: "Thank you for yours of the *fourteenth*."
   Her voice isn't very steady.
   whit: You always start with "thank you for yours."`);$.pay(80);$.find()}}]);
C.talk('loop','dish',5,11,1.5,'Big Lou and Lou, sharing a slice','dg-peace',chat('xlou',`dish: It's half and half. It's got one *wall*.`,`dish: Ma would've hated it. It's *delicious*.`));
C.talk('union','ump',25,9,-1.5,'The umpire. "Batter up?"','cb-2',async $=>{const a=await choose($,'She\'s got a broom handle, and a lot of opinions.',{bat:['"Batter up."',''],no:['"Not just now."',`ump: Your loss. *Literally*.`]});if(a.id==='bat'){const r=$.ui.play3?await $.ui.play3('sock'):{runs:2};if(r)await tell($,r.runs>5?`ump: That's a *record*. I'm writing it on the wall.`:`ump: I've seen worse. I've seen *Moru*.`)}});
C.talk('river','ketch',18,3,.4,'A man in a long coat',['do-1','!do-3'],chat('xket',`ketch: You want ketchup? I got ketchup. I got *mayo*.`,`ketch: Everybody says they don't. They come and see me at *night*.`));
C.talk('union','teach',29,13,-1.5,'A teacher with thirty kids',['ci-union','dg-bun'],chat('xtea',`teach: They want to know if Gerald was brave.`,`teach: We're doing fractions. It's going fine. It's three-quarters of the way to fine.`));
after(C,'ci-need',{f:'ci-car',id:'car',at:['loop',22,9,'A long black car, and Captain Gage'],who:[['gage',21,9,1.5],['benny',18,9,1.4],['cop',24,9,-1.5]],goal:'There\'s a long black car in the Loop, and it\'s waiting for you.',run:async $=>{
  await tell($,`gage: It's six blocks. I thought you'd like to see it.
   She isn't looking at you. She's looking at the boy.
   You go very slowly. There aren't any headlights. They pass you things, through the window: here's where the theaters were. Here's where they had the *parade*. Here's a building with a lion on each side of the door, and somebody's put a scarf on both of them.
   cop: I keep 'em warm. It's silly. They look *cold*.`);
  await tell($,`You go past a school. You go past a line. It goes right round the block, and then it goes round again. It's all people with coins in their hands, and there's one post at the front.
   juno: How long's that take?
   gage: About as long as a breath. That's what they say here. "I'll be a breath." It means about an hour.
   neve: What happens to the ones at the back?
   Captain Gage doesn't answer. She's counting something, under her breath. It's how many are in the line.`);
  await choose($,'She\'s stopped the car. It\'s quite dark. There isn\'t any reason to have stopped.',{ask:['"You could have driven us another way."',`gage: Yeah.
     It's a while before she says anything else.
     gage: I drive this way every night. I tell myself it's so I won't get used to it. I got used to it in *March*.`,{set:'ca-ask',like:['neve',2]}],
    out:['Get out. Give them what you\'ve got in your tanks.',`It isn't much: nine suits' worth. It goes round the block in about ten minutes, hand to hand. Nobody pushes. They're all saying, "One each. Just one each."
     The last one's an old man. He has it. He gives you his coin.
     You try to give it back, and he closes your hand on it.
     When you get into the car again, Captain Gage's window's down. She's holding her own mask out of it.`,{set:'ca-air',like:['juno',4]}],
    benny:['"Benny. Tell her about your shoes."',`benny: I tie 'em a lot.
     gage: I *know*, kid. I'm supposed to write you up for it.
     benny: How come you don't?
     She starts the car.
     gage: My pen doesn't work. It's been out since Easter.`,{set:'ca-pen',like:['cass',2]}]});
  await tell($,`It's a hundred and ten floors. You have to put your head right back. There's a light on, at the very top, like a star that somebody'd bought.
   gage: She's waiting.
     She doesn't get out.`)}});
after(C,'ci-office',{f:'ci-day',goal:'It\'s hours yet till midnight, and the crew have never been on Earth. Go and find some of them.',need:4,parts:[
 {f:'dy-tomas',at:['loop',29,10,'Tomas, outside a library'],who:[['tomas',29,9,0]],run:async $=>{await tell($,`tomas!: They've got four million books. There's one that nobody's ever taken out. It's got a slip in the front, and it's got no dates on it.
   He's holding it very carefully. It's quite thin.
   tomas!: "Reyhani, T. *On Couplings*." It must have come through on the last mail boat. It's been sitting on a shelf in Chicago for nineteen *years*.
   tomas!: They'd put it under *Romance*.`);await choose($,'His hands aren\'t quite steady.',{stamp:['Take it in, and take it out. Properly. With a stamp.',`The lady at the desk goes *thunk*. "Back by the ninth," she says.
     He reads the date. He reads it again.
     tomas!: I'm *overdue*.
     He sounds as though he'd been given a medal.`,{like:['tomas',5]}],shelf:['"Put it back. Somebody\'ll find it."',`He puts it back. He moves it over a bit, so that it's under *Engineering*. Then he stops, and he looks at it for a moment, and he puts it back under Romance.`,{like:['tomas',4]}]})}},
 {f:'dy-neve',at:['nave',21,12,'Neve, with her head right back'],who:[['neve',21,13,.4]],run:async $=>{await tell($,`neve!: Shh. Look up.
   It's a window. There's a man in it, in blue, and he's got a fish.
   neve!: It's just glass. I went right up to it. It's all just bits of broken *glass*, and somebody's stuck it together with lead, and then you turn the light on behind it, and it's… it's *that*.
   neve!: I didn't know you could do that with bits.`);await choose($,'There\'s a red patch on her cheek, and a green one. She\'s holding very still so as not to lose them.',{lie:['Lie down on the floor, so as to see it better.',`So does she. You get the yellow. It's warm.
     After about ten minutes, a small cardinal comes and lies down as well.
     card: I do this on *Wednesdays*.`,{like:['neve',5]}],bits:['"Forty bits."',`She doesn't say anything. She finds your hand, without looking. All of the colors on the floor lean over, very slightly, towards you.`,{like:['neve',5]}]})}},
 {f:'dy-caldis',at:['loop',4,4,'Caldis, in the window of a hat shop'],who:[['caldis',4,3,.2]],run:async $=>{await tell($,`He's wearing a baseball cap. He's wearing it with *enormous* dignity.
   caldis!: I'm told that it commits me. I'm told that I shall have my heart broken every autumn, for the rest of my life, and that I'm not permitted to stop.
   caldis!: It's four hundred years since my family's been asked to *join* anything.`);await choose($,'The man in the shop\'s crying a little. He hasn\'t sold a hat since the spring.',{two:['Buy one as well.',`caldis!: No, no. It goes *forward*. One isn't a barbarian.
     He tugs it straight. He steps back to have a look at you.
     caldis!: There. Now we shall both be *miserable*.`,{like:['caldis',5]}],suits:['"It suits you."',`caldis!: Do you know, I believe that it's the first crown that's ever *fitted*.`,{like:['caldis',4]}]})}},
 {f:'dy-ledger',at:['pier',11,3,'Ledger, reading to a gull'],who:[['ledger',11,4,3]],run:async $=>{await tell($,`ledger!: I have thirty-one poems about this lake. I have been checking them.
   ledger!: They are *all* wrong. They say that it is blue, or that it is gray. They say that it is like glass, and that it is like a sheet of iron. It is not *like* anything. I have been standing here for two hours. It has not been the same twice.
   He's got the pencil out. He hasn't got the book. You've never seen the one without the other.
   ledger!: I thought that I might try.`);await choose($,'It\'s only got one line on it. He\'s rubbed it out so many times that there\'s a hole.',{read:['"Can I hear it?"',`ledger!: It is not finished.
     He holds it out in front of him. All his lights have gone down very low.
     ledger!: "It keeps on coming in."
     ledger!: That is all that I have got.`,{set:'dy-poem',like:['ledger',5]}],gull:['"What does the gull think?"',`ledger!: He was hoping for a *sandwich*.
     He puts the pencil away, very carefully, behind a fuse.`,{like:['ledger',3]}]})}},
 {f:'dy-cass',at:['pier',26,8,'Cass, cranking a very stiff handle'],who:[['cass',26,7,.4],['lupe',28,8,-1.5]],run:async $=>{await tell($,`lupe: No, you gotta *lean* on it. Like it owes you money.
   He's got his jacket off. The light goes round. It goes out across the water, a long, long way, and it comes back.
   cass!: Four seconds on, sir. Eleven off. It's the same as mine. It's the *same as mine*, sir. I thought we'd made that up.
   lupe: Yeah? My great-grandma picked it. It was how long she could hold her breath.`);await choose($,'He\'s looking at the light as if he\'d run into somebody from home.',{turn:['Take a turn at the crank.',`It's *really* stiff. You do four minutes. He tells you that it's very good, for a beginner. He's never been a worse liar.`,{like:['cass',4]}],stay:['"You could stay, you know. After."',`He doesn't say no. He goes a bit pink.
     cass!: It'd need somebody at the *other* end, sir. So that there was someone to answer.`,{set:'dy-cass-stay',like:['cass',4]}]})}},
 {f:'dy-juno',at:['river',20,3,'Juno, by the water, with two bottles'],who:[['juno',20,2,0]],run:async $=>{await tell($,`juno!: I found a bar. It's got a jar on it. You put in what you've got, and you take out what you need. It's been there for thirty years. Nobody *runs* it.
   juno!: I asked the man how he stops people taking too much. And he said, "Too much *what?*"
   She's quiet for a bit. She's looking at the water.
   juno!: I'd have liked my dad to see that. I'd have liked him to have a *beer* here.`);await choose($,'There are two bottles next to her on the wall. She\'s opened both of them.',{drink:['Pick up the other one. "What was he called?"',`juno!: Elijah.
     You say it out loud. It's a good name to say next to a river.
     *Clink.*`,{set:'dy-elijah',like:['juno',5]}],sit:['Take your boots off, and put your feet in.',`So does she. It's freezing. Neither of you says so. You sit there until you can't feel your feet, and the bottles are empty, and somebody's turned the street lamps on.`,{like:['juno',4]}]})}},
 {f:'dy-moru',at:['union',15,2,'Moru, holding a door'],who:[['moru',16,2,2.8]],run:async $=>{await tell($,`moru!: It is swinging. There is no *catch*. Everybody is having to push.
   She's got one hand on it. There's a line of people going in, and a line of people going out. Every one of them says "Thanks." She says "You are welcome" to every single one.
   moru!: I have been here since breakfast. I only stopped for a minute.`);await choose($,'A very small boy goes in. He comes out again. He goes in. "Thanks," he says. "Thanks. Thanks."',{break:['"Do you want a break?"',`moru!: From *what?*
     She means it. She's smiling so hard that her ears have gone back.`,{like:['moru',4]}],hold:['Take the other door.',`There are two of them. You'd never noticed. There's one each.
     You stand there for an hour. You must say it four hundred times. By the end of it, you find you mean it more than when you began.`,{like:['moru',5]}]})}}],
 run:async $=>{await tell($,`It gets dark. It isn't like the dark on Inari, or the dark on Ombra. It comes up slowly, from the bottom, and there are lights in it.
   One by one, they all turn up at the station steps. Nobody'd said to. Somebody's got mustard on their chin, and somebody's got a library book.`);$.rest(true)}});
