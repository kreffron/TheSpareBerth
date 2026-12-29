// The bigger places: who's about in the parts the main story doesn't need, and what there is to find there.
// Written for the new floors, so nothing here is moved.
import {tell,choose} from './kit.js';import * as E from './errands.js';
const late=$=>$.has('dockdone'),any=()=>true;
// [place, when, id, x, y, turn, resting pose, what they say, one after another]
const ABOUT=[
  ['town',late,'corley',25,32,1.2,'fixing',[
    `corley: Mind the chain. It's the only one on this moon, and it knows it.`,
    `corley: Forty bicycles on Inari. I've mended all of them. I've mended one of them twenty-six times, and it's mine.`,
    `corley: Kids ask me how far you could ride, if there wasn't a dome. I say, about ten seconds.`]],
  ['town',late,'berit',51,21,0,'folded',[
    `berit: Hot water's on the hour. It's on *an* hour. I don't always know which.`,
    `berit: You can tell who's on nights by the towels. I don't look at faces much. I know everybody by their towel.`,
    `berit: Somebody left a tooth in here. A gold one. I've put it on the shelf, and it's going to be interesting to see who smiles at me.`]],
  ['town',late,'quaye',32,41,0,'behind',[
    `quaye: We've one map of Earth. It's got a coffee ring on it, round about Portugal. The little ones think it's a sea.
     quaye: I've stopped putting them right. It's a very good sea.`,
    `quaye: Twenty-three on the register, and twelve on a good day. The rest are asleep. They're on nights with their mothers.`,
    $=>$.has('imani-known')?`quaye: Imani Abara reads two years ahead, and bites. I've written home about both.`:`quaye: Ask me what they want to be. Go on. Pilot, pilot, pilot, dog.`]],
  ['town',late,'teodor',35,47,3.1,'lean2',[
    `teodor: That's a cabbage. I'm telling you, because people ask.`,
    `teodor: The company says I'm wasting water. I say, come and have some soup, and tell me again. They always come for the soup.`,
    `teodor: My wife planted that row. I just do what it tells me.`]],
  ['town',late,'ansgar',12,20,1.5,'hands',[
    `ansgar: I weigh what they dig. Then I write down what I'm told to.
     ansgar: I didn't say that. You can't prove I said it. It's just me and the scales in here, and the scales are liars.`,
    `ansgar: It's four parts in a hundred light. Always has been. My father did this job, and he told me it was the altitude.`]],
  ['town',late,'stig',22,21,0,'akimbo',[
    `stig: Stockroom. No, you can't. Well, you can look.`,
    `stig: Three hundred pairs of left boots. It was cheaper. Somewhere there's a moon that got the rights.`,
    `stig: If it's on that shelf, it's gone up. If it's on this one, it's going up on Monday.`]],
  ['town',late,'roza',37,10,.4,'hands',[
    `roza: It never dries. There's no wind. You hang it up out of hope.`,
    `roza: That's his shirt, that's my shirt, and that's a flag. We were short of a sheet.`,
    `roza: You can hear the pumps from up here at night. You only notice when they stop.`]],
  ['town',late,'ferd',44,42,2.2,'fix',[
    `ferd: It's a drill. It was two drills. By Friday it'll be a drill again, or I'll be looking for work.`,
    `ferd: Everything in here has been something else. So have I.`]],
  ['town',late,'lim',6,26,1.5,'behind',[
    `lim: Road's closed past here. It isn't closed. I'm just supposed to say it is, and look like this.`,
    `lim: I've been on this corner for two years. Nobody's ever tried to get past me. I don't know if that means I'm good at it.`]],
  ['town',late,'nadja',58,26.6,-1.5,'pockets',[
    `nadja: Shuttle's late. It's been late since Tuesday. I'm starting to think it's a different shuttle.`,
    `nadja: I've got a cousin at the dock who says you're all right. I've got another one who says you owe him nine marks.`]],
  ['under',late,'maire',32,9,3.1,'folded',[
    `maire: Soup's two marks. Seconds are free. Thirds, you wash up.`,
    `maire: They closed the canteen upstairs to us. So I went up with a trolley one night, and now this is the canteen.`,
    `maire: It's always the same soup. I've never let the pot go empty. Some of what you're eating is older than Imani.`]],
  ['under',late,'kemal',59,19,-1.2,'akimbo',[
    `kemal: It's five a side. There's no ceiling rule, because there's too much ceiling.`,
    `kemal: The day shift beat us, fourteen-two. We'd just come off. Next month we play them when *they've* just come off.`]],
  ['under',late,'ilka',4,14,3.1,'downcast',[
    `ilka: It isn't anybody's in particular. Orun, Sael, us. Somebody put a candle here once, and it seemed rude to move it.`,
    `ilka: I come for my brother. Sixty-one of them, that week. I say all the names. It takes less time than you'd think, and I don't like that.`]],
  ['under',late,'gorm',5,39,1.5,'proud',[
    `gorm: I keep the pumps. If I do it right, nobody ever thinks about me. It's been sixteen years.`,
    `gorm: That one's Beatrice. That one's never had a name. She knows what she did.`]],
  ['under',late,'maude',59,9,2,'folded',[
    `maude: Forty washes a day, and the water comes out the same color that it went in. I've stopped asking it why.`,
    `maude: Pockets. You learn a lot from pockets. Half this row's writing love letters, and the other half's writing IOUs.`]],
  ['works',late,'bas',5,14,2.8,'pockets',[
    `bas: Ten minutes. That's the break. It takes four to stop hearing it, and four to walk back.`,
    `bas: We breathe for two thousand people in here. I think about that. Then I think about lunch.`]],
  ['works',late,'signe',49,18,1.5,'behind',[
    `signe: Don't lean on anything with a yellow stripe. Don't lean on anything. Hello.`,
    `signe: They're older than the town, these. They came with the first ship. Somebody's scratched a heart on number four.`]],
  ['kestrel',late,'ozan',53,8,1.4,'folded',[
    `ozan: Noodles. It's that or noodles.`,
    `ozan: Everybody who sits there's waiting for something. I've had proposals, I've had divorces. I had a baby once. Table two.`]],
  ['kestrel',late,'ingeborg',55,34,.6,'downcast',[
    `ingeborg: You can walk on it. It's grass. You'd be surprised how many people ask me first.`,
    `ingeborg: My relief was due in the spring. I don't mind. There isn't a spring here, so technically she's not late.`]],
  ['kestrel',late,'tobiah',43,6,3.1,'pockets',[
    `tobiah: Four hours, six marks. You get a door that shuts. That's all anybody wants, in the end.`,
    `tobiah: Somebody in number three's been in there since Thursday. I knock, and a voice says, "Not yet."`]],
  ['kestrel',late,'saskia',9,21,1.2,'phone',[
    `saskia: He said he'd be on the ten-fifteen. I didn't ask him which day.`,
    `saskia: I've got a sign with his name on it. I've turned it round. It was making me feel stupid.`]],
  // Elsewhere
  ['terrace',any,'rahma',50,22,2.4,'akimbo',[
    `rahma: That's four hundred meters of beans. If you like beans, you've come to the right place, and if you don't, keep it to yourself.`,
    `rahma: My knees tell me when to plant. My son's got a machine that tells him. We're generally about a day apart.`]],
  ['terrace',any,'faruq',22,30,1,'folded',[
    `faruq: That one's Contessa. She bites. That one's the Judge. He bites as well, but he thinks about it first.`,
    `faruq: Goats don't care what they're on. Beans, hats, a letter from the bank. I respect that.`]],
  ['terrace',any,'samir',66,20,-1.2,'pockets',[
    `samir: I fixed the tractor. I'd like you to know that, because nobody else on this terrace has mentioned it.`,
    `samir: It starts if you ask it nicely. Then you kick it. You've got to do both.`]],
  ['skerry',any,'torvald',30,40,.4,'fix',[
    `torvald: She was a ferry. Then she was a chapel, for about a year. Now she's upside down and she's my kitchen.`,
    `torvald: You don't throw a hull away on Tern. You turn it over, and move in.`]],
  ['skerry',any,'inga',58,30,-2,'folded',[
    `inga: Cod. Cod. That's a different sort of cod. Come back on Thursday, there might be cod.`,
    `inga: The ice sings at night. Visitors ask me if that's safe. It's when it stops that you want to put your boots on.`]],
  ['skerry',any,'jens',20,33,2,'look',[
    `jens: I'm counting the sledges in. There's one short. There's always one short, it's always Nils, and he always says he was thinking.`]],
  ['strand',any,'gudmund',20,26,1.2,'rail',[
    `gudmund: Eight ships. They only meant to stop the one winter. I was born on that one there, with the good chimney.`,
    `gudmund: Every spring somebody says that this is the year they'll float. I say it myself. It's a nice thing to say.`]],
  ['mile',any,'runa',20,33,1.6,'crouch',[
    `runa: Shh. There's one down there, and he's older than me. We've been doing this for six years.`,
    `runa: I had him up to here, once. He looked at me. I don't think that either of us enjoyed it.`]],
  ['door',any,'nuala',30,45,.4,'hands',[
    `nuala: They're for everybody. If you're hungry, take one. If you're not hungry, pull that weed.`,
    `nuala: I asked for a quiet life, and they gave me the cabbages. You never heard such complaining as a cabbage does in a wind.`]],
  ['door',any,'eamon',62,27,-1.4,'pockets',[
    `eamon: I've twenty-two sheep, or twenty-three. They move about while I'm at it.`,
    `eamon: I don't go up to the bells much. They do come down to me, though. You can't be out of earshot, on a small island.`]],
  ['orchard',any,'brona',22,20,1,'folded',[
    `brona: There's fifty-two kinds, and I could tell you all of them with my eyes shut. I did it for a bet. I won a pig.`,
    `brona: Every one of these came up from a pip in somebody's pocket. Two hundred years ago, that was, and he didn't even like apples.`]],
  ['causeway',any,'diarmid',56,30,3.1,'rail',[
    `diarmid: The tide's got its own mind out here. I leave it a light, so that it knows somebody's in.`,
    `diarmid: I put the lamps out at dusk, and I take them in at dawn. In between I've got a chair.`]],
  ['prom',any,'cosima',24,15.4,1,'phone',[
    `cosima: I've walked it twice this morning. It's four hundred steps, and six of them are carpet that doesn't match. I've written to them.`,
    `cosima: My husband's in the casino. He says he's nearly even. He's been nearly even since the moons of somewhere.`]],
  ['prom',any,'basil',59,22,3.1,'behind',[
    `basil: Tea, coffee, or something with an umbrella in it. After eleven, everything's got an umbrella in it. It's policy.`,
    `basil: You'd be surprised what people tell you, if you're holding a tray. I might as well be a fern.`]],
  ['arrivals',any,'osman',52,31,1.5,'folded',[
    `osman: Soup's free. The bread's free. The chair is technically a form, but I've stopped asking people to fill it in.`,
    `osman: I came through that door twenty-three years ago with a suitcase and a cat. They've still got the cat's paperwork.`]],
  ['arrivals',any,'ludmila',30,31,.6,'sad',[
    `ludmila: It isn't a bad cot. It's when you start having a favorite that you want to worry.`,
    `ludmila: They've lost my form twice. I've made a friend at the desk. I think he's doing it on purpose, so that I come back.`]],
  ['long',any,'celso',43,28,2.4,'strum',[
    `celso: It's the same four songs. If you walk quickly you only hear the two.`,
    `celso: The street goes all the way round, you know. If I play loud enough, I ought to be able to hear myself from behind.`]],
  ['long',any,'minna',56,10,.2,'akimbo',[
    `minna: Hats. It says so. People come in and ask me if it's a hat shop.`,
    `minna: I had a senator in here on Monday. He's got a very small head. I don't know why I'm telling you that, but I've been dying to tell somebody.`]],
  ['meadow',any,'wendeline',17,27,1.5,'read',[
    `wendeline: If you lie on your back, you can see somebody else's meadow, up there, with somebody lying in it. I always wave.`,
    `wendeline: The sky's a floor. Once you've noticed it, you can't un-notice it. I give it about a week.`]],
  ['union',any,'delphine',12,24,1.5,'kneel',[
    `delphine: Six hundred cots. I know, because I've made them. Hospital corners, all of them. It's the only thing in here that's square.`,
    `delphine: He just wants somebody to sit there. So I'm sitting here. The rest of it'll keep.`]],
  ['union',any,'horace',45,36,3.1,'behind',[
    `horace: I was the ticket clerk. I still am, I suppose. Nobody's told me to stop.`,
    `horace: There's a train on that board that's been due in ten minutes for thirty years. Some of us have got quite fond of it.`]],
  ['loop',any,'rosalba',41,12.6,.2,'folded',[
    `rosalba: You look like you've been in a fight. I don't want to hear about it. Sit down. What sort of soup?`,
    `rosalba: The train goes over every nine minutes, and all the cups move an inch to the left. By Friday I'm serving off the end of the counter.`]],
  ['loop',any,'desmond',66,36,2,'pockets',[
    `desmond: That dog isn't mine. He just goes where I go, eats what I eat, and gets upset if I'm late.`,
    `desmond: It's quieter than it was. I used to complain about the noise. I'd like to have a word with me.`]],
  ['river',any,'ottoline',78,28,1,'rail',[
    `ottoline: They used to dye it green, once a year. Now it does that by itself.`,
    `ottoline: I feed the ducks. There aren't any ducks. But if one ever comes, it's going to find out that somebody bothered.`]],
];
// [place, when, id, x, y, label, what's there]
const LOOK=[
  ['town',late,'st-wall',41,10,'Names, on a wall',`Somebody's painted the wall white, up to about the height you can reach. There are names on it. It goes back sixty years.
   It's a hundred and nine names long. The paint's fresh at the bottom, and there's a bit of space left. Nobody's liked to paint the space.`],
  ['town',late,'st-board',31,22,'The notice board',`LOST: one glove, left. FOUND: one glove, left. Neither of them has looked at the other's notice.
   BAND PRACTICE, TUESDAY. Under it, in different ink: Please.`],
  ['town',late,'st-scare',35,49,'A scarecrow',`There aren't any birds on Inari. He's got a good hat, all the same, and somebody's changed his scarf since yesterday.`],
  ['town',late,'st-meter',60,25,'An air meter',`It's got a slot for marks, and a dial. The needle's on GOOD. When you tap the glass, it goes to FAIR. You leave it alone after that.`],
  ['town',late,'st-hop',29,33,'Chalk squares, on the ground',`Hopscotch. It goes one to ten, and then somebody's written HOME.
   You could just walk round it.`],
  ['under',late,'st-court',57,16,'A goal, painted on the wall',`Somebody's painted a goalkeeper in it, with his arms out. He's got a paper face that changes. This week, it's Overseer Rusk.`],
  ['under',late,'st-names',2,16,'Candle stubs',`There are sixty-one, in rows. Each one's burned to a different height, as if somebody comes at different times and only ever lights the one.`],
  ['under',late,'st-canal',34,42,'Black water',`It goes under the wall and out again somewhere. There's a paper boat on it, tied up with thread, so that it can't leave.`],
  ['works',late,'st-turbine',52,22,'Number four',`It's warm, and it hums a note a bit below the one you'd hum yourself. There IS a heart. It says B + , and then nothing. They must have been called away.`],
  ['works',late,'st-pond',26,37,'The cooling pond',`NO SWIMMING, says the sign. Beside it there's a towel, folded, and one pair of goggles.`],
  ['kestrel',late,'st-lawn',57,31,'A very small lawn',`It's about the size of a cargo hold. There's a deckchair in it, a watering can, and a sign that says: PLEASE DO.`],
  ['kestrel',late,'st-arrive',5,18,'The arrivals board',`ON TIME, it says, all the way down. If you watch for long enough, you notice that it never changes, and nobody's arrived.`],
  ['flats',late,'st-camp',25,38,'A survey camp',`Two tents, a dead stove, and a mug with ice in it. The last page of the log says: *Wind up again. Gone to look at it.*
   There's no wind on Inari. There isn't any air.`],
  ['flats',late,'st-grave',62,30,'A row of stones',`Someone's laid them out by hand, in a line, a stride apart. The first one's got a date on it from before there was a town. The rest are blank. They were laid ready.`],
  ['flats',late,'st-north',44,9,'A flag',`It's a claim marker. The company's name has been scraped off it, and another one put on, and that's been scraped off as well. Under that there's a drawing of a dog.`],
  ['mine',late,'st-seam',12,9,'An old face',`The pick marks stop halfway across. You can see where he put it down. It's still there.`],
  ['mine',late,'st-pool',31,35,'Water, in the dark',`Your lamp goes a long way down into it. Something down there's gone a good deal further, because the light comes back a slightly different color.`],
  ['mine',late,'st-tally',46,35,'Tally marks',`Somebody counted shifts on this wall. He got to four hundred and two, and then he drew a boat.`],
  ['terrace',any,'st-stone',44,25,'A sluice',`There's a brass plate on it, with a list of names and times. TUES, 4 TO 6: RAHMA. Somebody's crossed out the 6 and put 6:30, and somebody else has put, *I saw that.*`],
  ['terrace',any,'st-crow',28,43,'A scarecrow, with a badge',`The badge says SECURITY. It's a real one. It's got a real person's photograph on it, and he looks a good deal less alert than the scarecrow does.`],
  ['hollow',any,'st-planks',30,28,'A plank walk',`It goes out over the black water, and stops. There's a pair of boots at the end, side by side, with the laces tucked in. They're dry. They've been waxed.`],
  ['hollow',any,'st-tree',44,8,'A tree with buttons on it',`Hundreds of them, sewn into the bark with fishing line. There's one the size of a plate. Whoever does it has started on a second tree.`],
  ['skerry',any,'st-post',46,31,'A signpost',`It's got nineteen arms. HOME, 0. THE LARDER, 1. EARTH, A LONG WAY. The last arm's blank, and points straight down.`],
  ['strand',any,'st-hull',62,36,'A ship\'s bell, under the ice',`It's about a meter down, and you can read the name on it: PERSEVERANCE. There's a clean patch rubbed in the ice above it, the size of a sleeve.`],
  ['mile',any,'st-cairn2',72,32,'Somebody\'s tent',`A stove, a chair, and a chessboard with a game half played. There's a note under the white queen. YOUR MOVE. BACK SOON. The date on it's four years old.`],
  ['door',any,'st-wall3',21,29,'A bit of wall',`It doesn't keep anything in. It doesn't keep anything out. There's a gap in it, with a good solid gate hung in the gap, and somebody's oiled the hinges.`],
  ['orchard',any,'st-pig',13,35,'A very small grave',`HERE LIES A PIG. HE WAS WON FAIRLY.`],
  ['causeway',any,'st-shell',73,10,'A chapel with no roof',`The sea comes in twice a day, up to the third row. The benches have got a line on them, all at the same height. Somebody's put cushions on the fourth.`],
  ['causeway',any,'st-list',22,30,'Names, on a stone',`They're boats, not people. Forty-one of them. Next to each one there's a tick, in a different hand, for the ones that came back.`],
  ['prom',any,'st-suggest',34,17,'The suggestion box',`It's bolted shut. There's a slot in the top, and if you put your ear to it you can hear a shredder.`],
  ['prom',any,'st-piano2',80,22,'A piano, roped off',`DO NOT TOUCH. The middle C's worn nearly through.`],
  ['arrivals',any,'st-lost',66,20,'Lost property',`One crutch. A wedding dress. Thirteen left gloves, and a birdcage with the door open. A label on it says: HE KNOWS WHERE WE ARE.`],
  ['long',any,'st-rail2',80,30,'A bench, with a brass plate',`FOR MARGIT, WHO WALKED ALL THE WAY ROUND EVERY DAY FOR FORTY YEARS, AND NEVER ONCE ADMITTED THAT IT WAS EXERCISE.`],
  ['meadow',any,'st-kite',58,36,'A kite, in the reeds',`There's no wind on the ring. It's got a little motor in it. It's got a child's name on it as well, and a rude drawing of a teacher.`],
  ['union',any,'st-wall4',62,38,'A wall of photographs',`HAVE YOU SEEN HER. HAVE YOU SEEN HIM. HAVE YOU SEEN US. About one in five has got a big red FOUND across it, and somebody's drawn a face on every one of those.`],
  ['union',any,'st-shoe',18,5,'Children\'s shoes, in a row',`They're sorted by size, and there's a sign. TAKE A PAIR. LEAVE A PAIR IF YOU CAN. There are more now than when they started.`],
  ['loop',any,'st-mural',30,41,'A mural',`It's a lake, with a sun coming up out of it, three stories high. They ran out of yellow about two thirds of the way across. It looks better.`],
  ['loop',any,'st-hydrant',80,7,'A phone box',`It doesn't work. Somebody's written a number on the glass anyway, and under it: *Try it. You never know.*
   You try it. You do know, really.`],
  ['river',any,'st-loveboat',40,4,'Padlocks, on a railing',`Couples put them there. There's one that's been cut off, thrown down, and then, by the look of it, put back on again with a bigger lock.`],
];
export const FOLK={...E.FOLK,corley:['Corley, who mends bicycles','town2'],berit:['Berit, at the wash house','town1'],quaye:['Miss Quaye, the schoolteacher','town7'],teodor:['Teodor, and his cabbages','town4'],ansgar:['Ansgar, the weigh clerk','town6'],stig:['Stig, in the stockroom','town4'],roza:['Roza, hanging out washing','town5'],ferd:['Ferd, with half a drill','town8'],lim:['Private Lim','trooper'],nadja:['Nadja, waiting for the shuttle','town3'],
  maire:['Maire, at the long tables','town9'],kemal:['Kemal, who keeps the score','town8'],ilka:['Ilka, with a candle','town5'],gorm:['Gorm, who minds the pumps','town6'],maude:['Maude, at the wash','town7'],bas:['Bas, on his break','town2'],signe:['Signe, who minds the turbines','town1'],
  ozan:['Ozan, who does noodles','town4'],ingeborg:['Ingeborg, and her lawn','town9'],tobiah:['Tobiah, at the capsules','town6'],saskia:['Saskia, meeting somebody','town3'],
  rahma:['Rahma, in the beans','town9'],faruq:['Faruq, and his goats','town6'],samir:['Samir, by the tractor','town8'],torvald:['Torvald, mending a wall','ice4'],inga:['Inga, who sells fish','ice5'],jens:['Jens, counting','ice2'],gudmund:['Old Gudmund','ice8'],runa:['Runa, at a hole in the ice','ice3'],
  nuala:['Nuala, in the cabbages','isle5'],eamon:['Eamon, who has the sheep','isle4'],brona:['Brona, under the trees','isle7'],diarmid:['Diarmid, who sees to the lamps','isle6'],cosima:['Cosima, on her third lap','lin3'],basil:['Basil, with a tray','lin4'],
  osman:['Osman, who does the soup','ring4'],ludmila:['Ludmila, on a cot','ring5'],celso:['Celso, with a guitar','ring2'],minna:['Minna, who does hats','ring7'],wendeline:['Wendeline, on the grass','ring9'],
  delphine:['Delphine, by a cot','coat5'],horace:['Horace, the ticket clerk','coat6'],rosalba:['Rosalba, at the counter','coat9'],desmond:['Desmond, and a dog','coat8'],ottoline:['Ottoline, with a paper bag','coat3']};
export const people=($,id)=>[...ABOUT.filter(a=>a[0]===id&&a[1]($)).map(([,,k,x,y,turn,rest])=>({id:k,x:Math.round(x),y:Math.round(y),turn,rest})),...E.people($,id)];
export const spots=($,id,p)=>{for(const[pl,when,k,x,y,,,l]of ABOUT)if(pl===id&&when($))p({id:k,x:Math.round(x),y:Math.round(y),label:FOLK[k][0],run:async $=>{if(E.TALK[k]&&await E.TALK[k]($)!==false)return $.ui.refresh?.();const t=$.next('st-'+k,l);await tell($,typeof t==='function'?t($):t)}});
  for(const[pl,when,k,x,y,label,t]of LOOK)if(pl===id&&when($))p({id:k,x,y,label,run:E.LOOK[k]?async $=>{await E.LOOK[k]($);await $.ui.refresh?.()}:$=>tell($,t)});E.spots($,id,p)};
