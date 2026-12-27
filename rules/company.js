// Company: what your crew say to one another when you’re only walking, and what they make of a present.
import * as K from './kit.js';
import {CURIO,PART,LIST} from './loot.js';
const has=(...k)=>S=>k.every(q=>S.flags.has(q)),at=(...p)=>S=>p.includes(S.place),been=(...p)=>S=>p.some(q=>(S.seen||[]).includes(q));
// [who has to be there, when, what’s said]
const T=`
juno tomas|You're limping. / I'm not limping. I'm rationing the good one. / Sit down when we get back. / I'll sit down when it does.
juno tomas|What'd you do before engines? / I was four. / …Right. / There was a tricycle.
juno tomas|You talk to it, you know. The engine. / It's only polite. / What's it say? / It says that you ride the brakes.
juno neve|You're walking behind me. / I'm walking quietly. It's different. / You're doing it in my boots. / They're very good boots.
juno neve|How many ways out of here? / Three. Four, if you don't like your elbows. / …I counted three. / I know! You're getting better!
juno caldis|You've been humming for ten minutes. / It's the march of my house. / It's a bit slow, for a march. / We were never in a hurry to arrive.
juno caldis|Can you actually use that thing? / Madam, I've fought eleven wars with it. / How many'd you win? / …I can use it.
juno ledger|How many people have you counted today? / Four hundred and six. / Anybody missing? / I do not know yet. That is why one counts.
juno ledger|Did you ever do mines? / I audited one. They had written the men down under Equipment. / What'd you do? / I moved them to a different column. It took six years.
juno cass|You don't need to call out the corners, Cass. / Sorry, ma'am. Clear left. / …All right. Clear right. / Thank you, ma'am.
juno cass|When'd you last eat? / Oh six hundred, ma'am. / That's not food, that's a time. Here. / …Is this your lunch? / It's yours. Eat it where I can see you.
juno moru|Two hundred and twenty. What's that like? / You are coming into a room, and you are forgetting why? / Yes. / It is that. But it is a very nice room.
juno moru br-done|I brought up two hundred and twelve. / I am carrying two hundred and twelve. / …That's the same number. / Yes. I am thinking about it a good deal.
tomas neve|Don't touch that. / I'm not touching it. / You're leaning at it. / It's got a loose panel. I'm being restrained.
tomas neve|Were you good at school? / I was in a cupboard at school. / …I only meant, you'd have been good at it. / Oh. …What, at sums? / At all of it.
tomas caldis|That coat's held on with a safety pin. / It's an heirloom. / The coat, or the pin? / I'd rather not say which came first.
tomas caldis|Did you never have a job? / I was a prince until I was thirty. / And then? / And then somebody asked me to wash up. I've never been so happy.
tomas ledger|You were thirty-one years on your own in a buoy. / Thirty-one years and four days. / Didn't you go a bit odd? / I named the ships. I named them all Susan. / …That's not so odd.
tomas ledger|I could look at that knee for you. / It has made that noise since I was built. / I could stop it. / I should not know that it was me.
tomas cass|Stand easy, lad, you're making my back ache. / Yes, sir. This is easy, sir. / That's easy? / I've got my thumbs relaxed, sir.
tomas cass|Can you hold that torch? / Yes, sir. / Up a bit. …You know that you can put it down again, when I've gone? / I did wonder, sir.
tomas moru|I'm sixty-one. I thought I was old, till I met you. / You *are* old. You are old like bread. I am old like a hill. / Is that a kind thing to say? / People are always pleased to see bread.
tomas moru|Do your people have engines? / There is one. We are taking it out. It is always telling us where we can go. / …I've met that engine.
neve caldis|Teach me the thing. With the sword. / Which thing? / Where you flick it, and it goes *shing*. / That isn't a technique. That's the catch. It's broken.
neve caldis|Is it true you had a castle? / Four walls, and a legal dispute. / Did it have a secret door? / It had a front door that nobody could find. Does that count?
neve ledger|What's the most you ever counted? / Nine million, two hundred thousand and six. / Six what? / Six more than there ought to have been. I was very pleased.
neve ledger|You could say “it's”, you know. It's faster. / It is not faster by much. / But where're you going with all the time? / I put it at the ends of sentences. Like that.
neve cass|You've got a whistle. / It's regulation. / Can I blow it? / It's for emergencies. / I'll have one. Give me a minute.
neve cass|Do you ever do anything you're not supposed to? / I left the post. / …Oh, Cass. I meant like biscuits. / Oh. No.
neve moru|Do the bells ever wake you up? / They are for that. / Doesn't it make you sad? / It is raining, and you are sad? / …A bit. / But you are liking the roof.
neve moru|Were you ever as old as me? / I am twenty-nine for forty years. / Is that how it works for you? / No. I am only enjoying it.
caldis ledger|I'm told that you once audited my family. / I did. It was one page. / What did it say? / It said, “See over.” There was nothing over.
caldis ledger|Do you suppose I'm a good man, Ledger? / I have it in pencil. / …Pencil's kind. / Pencil is hopeful.
caldis cass|Patrolman, how does one stand like that all day? / You pick a spot on the wall, sir. / And what if there's no wall? / Then you're outside, sir, and it's a nice change.
caldis cass|I've been called “sir” by a great many people who were about to arrest me. / I wouldn't arrest you, sir. / Thank you, Cass. / Not without a form.
caldis moru|You resigned from being a judge? / They are always asking me who is right. / And you didn't know? / I am always knowing. It is not helping anybody.
caldis moru|We'd a funeral bell, at home. It was cracked. / What did it say? / …“Clonk.” / That is what they all say. The others are only louder about it.
ledger cass|You stood twelve watches a day for two years. / Yes, sir. / There are not twelve watches in a day. / No, sir. I'd to double up.
ledger cass|I've been doing it too, sir. Counting. / What have you reached? / Seven. And you. And the captain. / Yes. I make it that as well.
ledger moru br-done|How many bells do you carry? / You have counted them. / I have. I should like to hear you say it. / …Two hundred and twelve. / Yes. Thank you.
ledger moru|What is it like, to sit with someone? / It is like your work. Only, you are stopping at one. / I should find that very hard. / Everybody is finding it hard. You would be good at it.
cass moru|Ma'am, can I carry something? / You are carrying this. / …It's a pebble. / Yes. It is getting heavy.
cass moru|My gran had a garden. / What was in it? / Gravel, mostly. She said that it was coming along. / I am liking your gran.
juno tomas act1-done|D'you ever think about the canteen? / Every time I'm hungry. / Thirty-one plates. / They'll be on thirty-five by now. You know what they're like.
juno neve pp-done|You'd have liked it, on that liner. If you'd stayed. / They had little soaps. / You took all of them. / They were little.
tomas caldis pp-done|Forty-one days in a corridor, and they still dressed for dinner. / My dear man, that's why they dressed for dinner.
juno moru om-done|It's still raining there, I hope. / It is raining where it likes. / Good. / Yes. It is a very bad habit. I am so proud of it.
neve cass tn-done|Have you written to them? At Skerry? / Every Sunday. / What d'you say? / That it's not snowing. They like that. It's like hearing about a holiday.
caldis moru br-done|She sings in the kitchen now, your Sable. / She is singing badly. / Terribly. / It is the best noise in that house. You are not telling her.
ledger cass br-done|There were sixty beds on the island. / Yes, sir. I made some of them. / You made them all. I counted the corners.
juno neve ac-start|A whole ring. Who builds a whole ring? / People who don't have to sweep it. / …You always say the thing. / I've swept a lot of things.
tomas ledger ac-start|They've got the Common Air up on the wall there. In gold. / I have read it. There is a word missing. / Which? / “All.”
neve caldis ac-done|D'you think there's anybody left? Down there? / On Earth? My dear girl, somebody turned the light on. / That could be a timer. / Then somebody set the timer.
juno caldis love-juno|You're smiling, Juno. / I'm squinting. / There's no sun. / …Walk in front, Your Highness.
tomas juno love-juno|Six months I've been telling you to tell them. / You told me to mind the gasket. / It was a figure of speech.
neve caldis love-caldis|You've gone all quiet. You never go quiet. / I've run out of things to hide behind. / Is it nice? / It's appalling. I recommend it.
`.trim().split('\n').map(l=>{const i=l.indexOf('|'),[a,b,...f]=l.slice(0,i).split(' ');return{who:[a,b],need:f,lines:l.slice(i+1).split(' / ')}});
export const CHAT=T;
// Odd lines belong to the first, even ones to the second
export const cast=c=>c.lines.map((t,i)=>[c.who[i%2],t.replace(/"([^"]*)"/g,'“$1”').replace(/'/g,'’')]);
// The next thing that two of the people who are with you might say
export function overhear($){const S=$.S,H=S.chatted||=[],up=new Set($.party.filter(u=>!u.down).map(u=>u.id)),l=T.map((c,i)=>[c,i]).filter(([c,i])=>!H.includes(i)&&c.who.every(w=>up.has(w))&&has(...c.need)(S));if(!l.length)return null;
  // Whatever’s about somewhere you’ve just been comes first
  const late=l.filter(([c])=>c.need.length),pool=late.length&&$.r()<.6?late:l,[c,i]=pool[Math.floor($.r()*pool.length)];H.push(i);return cast(c)}

// ---------- presents ----------
// What they’d keep for ever, and what they say when they get it. Anything matching the second list pleases them.
export const TASTE={
  juno:[{'A child’s drawing':'There’s a dog in it. …Imani does her suns like that. With the face. I’m having this by my bunk.','A union badge':'Local Nineteen. I’d one of these. I had it in my hand when they told us there wasn’t a local any more. …Give it here. Pin it on straight.','A brass whistle':'One for stop. Two for dig. You don’t have to tell me what this is for.','A tin of peaches':'We’d one tin between six, my first Christmas down. I got the juice. I thought I was the queen.','A lucky bolt':'I’ll not say that I believe in it. …I’ll not say that I’m giving it back, either.','A tape measure':'It locks! It stays locked! D’you know how long I’ve— No. You don’t. It’s sixteen years.','A bar of chocolate, empty':'It’s only the paper. …It still smells, though. Here. Smell that.'},
    /bolt|badge|whistle|wrench|gauge|hose|bearings|hinge|magnet|peaches|recipe|soap|ration|child|soldier|yo-yo|medal|tag|opener/i,['It’s a good one, this. Ta.','You didn’t have to do that. …I’m not saying you shouldn’t.','That’s going in my pocket. That’s the good pocket.'],['I’ll find a use for it.','Right. Well. It’s the thought.','What is it? …No, it’s nice. What *is* it?']],
  tomas:[{'A gear with a name on it':'“Susan.” Somebody named it. You see? You all laugh, and somebody named it.','A good fountain pen':'Ilya’s got one of these. He won’t let anybody touch it. …I’ll write to him with it. He’ll know. He’ll be furious.','A tiny screwdriver':'Oh, now. Oh, look at you. I’ve got a big one at home that’d love to meet you. …I wasn’t talking to you, Captain. Thank you.','A travel clock':'It’s seven minutes slow. No, don’t set it. It’s got its own opinion.','A set of tuning forks':'That’s the port engine. That’s the starboard. And that— that’s the noise she makes when she’s pleased. Where did you find these?','A love letter, not sent':'No. No, I’ll not read it. …I’d a drawer of these, once. I’ll post it for them. Somebody ought to.','A pair of opera glasses':'My second-best eyes have been on the blink since Pell. …You remembered that. I only said it the once.'},
    /servo|wire|lens|emitter|gear|fuse|circuit|bearings|voice box|battery|gyro|solenoid|turbine|solder|fan|magnet|speaker|clock|glasses|crossword|screw|watch|keypad|half a hand/i,['Oh, that’ll fit something. I don’t know what yet. That’s the best kind.','It only wants a bit of kindness, does that. And some oil.','Thank you. I’ll put it with the others. They’ll be glad of the company.'],['That’s very thoughtful. I’ve no idea what I’m holding.','I’ll put it somewhere safe. I’ll never see it again.','Ah. Yes. Lovely. …Is it the right way up?']],
  neve:[{'A keyring':'Nine keys. No doors. Yet. You’ve given me a— it’s a quest. You’ve given me a quest.','A snow globe':'It’s a whole place. And nobody can get in. …I’m keeping it by the bed. I’ll keep an eye on them.','A yo-yo':'What does it— Oh! It comes back! Nobody ever gave me a thing that came back.','An unopened present':'It says TO DAD. …We’re not going to open it. We’re going to find him. How many dads can there be?','A hotel key':'Room thirty. I’ve never stayed in a hotel. I’ve been in loads. I’ve never stayed.','A jigsaw piece':'There’s somebody, somewhere, with one hole in the sky, and they’re so cross. I’m going to think about them every day.','A calendar':'It’s got a square for every day, and they’re all empty. …Can I write on it? I’ve never had a birthday on one. I’ll have to pick.'},
    /key|dice|cards|marble|rubber|duck|button|chocolate|mask|earring|soldier|toy|coin|bell|magnet|scent|soap|ribbon|lens|harmonica|teeth/i,['For me? What for? …You’re just giving it to me?','Oh, that’s good. That’s going under the floor.','I was going to take it off you anyway. This is much nicer.'],['Ooh. It’s a… Yes! Brilliant. What is it?','I could sell this. I won’t! I could, though.','I’ll look after it. I won’t know why, but I will.']],
  caldis:[{'A left glove':'My dear. My dear fellow. Do you know, I’ve been wearing one glove all this time, and telling everyone that it was for mourning? I left the other one on a tram.','A theater program':'“The Prince, Mr. R. Bottomley.” I’ve met Mr. Bottomley. He did it a great deal better than I did.','A bottle of scent':'Orange blossom. There were trees, outside the nursery. They were the only thing we owned that ever made any money.','A cracked monocle':'At last. Now I can look at things with half the contempt.','A silver spoon':'I believe that I was born with one of these. It’s been a disappointment to us both. This one’s much nicer.','A prize ribbon':'“Second.” Second! We never came second. We never came so near. I shall wear it on state occasions.','A lock of hair':'Somebody cut this off, and then kept it for all of their life. And I thought that *I* was sentimental. …I’ll look after it. Somebody should.'},
    /glove|opera|theater|scent|silver|porcelain|jeweled|earring|program|chess|menu|letter|flower|mask|ribbon|uniform|medal|watch|hymnal|soap/i,['You’re very kind. I shall be insufferable about it.','It’s exactly what I’d have bought, if I’d ever had the money.','I accept, on behalf of a grateful nation. It’s just me. It’s still grateful.'],['How… original. No, no. I shall treasure it. I shall find out what it’s for, and then I shall treasure it.','My late uncle had one of these. He never found out, either.','I’ve nowhere to put it. I’ll make somewhere.']],
  ledger:[{'A receipt':'It balances. …Somebody bought a cake, and seven candles, and a very small hat. It balances, Captain. I shall keep this one with the others, at the front.','A library card':'It has my name on it. No. It has *a* name on it. I have never had a card. May I be this person now and then?','A bent spoon':'There is a tally on it. It stops at two hundred and six. …I shall go on with it. It ought not to stop.','A calendar':'The days are numbered. Do not laugh. I mean it as a compliment to them.','A crossword, finished':'Fourteen across is wrong. She has written HOPE. It should be ROPE. …I shall not tell anyone.','A bus ticket, Chicago':'One way. I have looked for the other half for some time. I think that perhaps they liked it there.','A photograph':'Six people. And one more, holding the camera. They always forget to count that one.'},
    /receipt|book|card|ticket|pay slip|calendar|coin|tape|letter|crossword|tag|keypad|circuit|voice|gauge|tally|menu|clock|badge/i,['I have entered it under Gifts. I have had to make the page.','Thank you. It is worth very little. I do not mean the price.','I had not expected this. I expect most things.'],['I do not know what it is for. I am told that this is normal, with presents.','I have weighed it. It is a very exact weight.','Thank you. I shall keep it until I understand it.']],
  cass:[{'A dog tag':'It’s not one of ours. I looked. I always look. …I’ll find out whose, sir. Somebody’ll want to know where he’d got to.','A pressed uniform collar':'It’s been starched, sir. By hand. You can tell from the corners. I’ve only got the one, and it’s gone a bit… Thank you, sir.','A tin soldier':'He’s standing all right, isn’t he? Look at him. He’s all on his own, and he’s standing fine.','A deck of cards':'Fifty-one. We’d fifty-one, at the Post. Hendry ate the three of clubs for a bet. We used to have to do it from memory.','Half a letter':'“…tell your mother that I did wear the hat.” I *did*, though, sir. I wore it every day. …I’ll write to her. I’ve not written this week.','A paperback':'I’ve read this! I’ve read it fourteen times! It was the only one that we had! …I never knew that there was a last page, sir.','A pocket hymnal':'We’d all the words at the Post. We’d no idea of the tunes. We’d just sort of agree on one. …Would you show me how they go?'},
    /soldier|whistle|badge|medal|tag|collar|uniform|button|soap|cards|book|compass|letter|harmonica|dominoes|drawing|chess|organ|glasses/i,['For me, sir? …Do I need to sign for it?','Thank you, sir. I’ll keep it squared away.','I’ve not had a present since basic, sir. That was socks. This is better.'],['Thank you, sir. It’s very… It’s got a good shape, sir.','I’ll find a shelf for it, sir. I’ll build a shelf.','Yes, sir. …What do I do with it, sir?']],
  moru:[{'A small brass bell':'This one is not anybody’s yet. …I am not hanging it with the others. It is for when somebody is coming in.','A seed packet':'Beans. They are a hundred years old, and they are waiting for somebody to put them down. So. So are we all.','A jar of sand':'It says HOME. It is. It is always somebody’s. I am putting my hand in it, and I am asking it whose.','A string of prayer beads':'Somebody is wearing this one flat. Here. Feel. That is where they are frightened. And here, that is where they are stopping.','A wooden duck':'Hoo. Hoo! It is so cross! Look at its face! I am calling it after my third son.','A dried flower':'It is keeping its color. You know why? Somebody is shutting the lid, and opening it again, every day. That is all that anything is wanting.','An ocarina':'It is a potato with opinions. Wait. …There. You are hearing it? My mother is calling me in, with that one.'},
    /bell|seed|sand|bead|flower|duck|ocarina|hymnal|bowl|spoon|egg|shell|stone|recipe|thimble|hair|photograph|drawing|clock|bent/i,['A great many hands are holding this. Now it has mine.','You are seeing this, and you are thinking of me. I am sitting down, and I am being pleased.','Kings are giving me things. They are not looking at me while they do it.'],['It is a thing. I am liking things.','I am asking it what it is. I am in no hurry, and nor is it.','Hoo. You are kind. You are also very strange.']]};
export const wants=(w,n)=>TASTE[w][0][n]?2:TASTE[w][1].test(n)?1:0;
// Once each, between one night aboard and the next. Nobody wants to be bought.
export const ready=(S,w)=>(S.gave||={})[w]!==(S.homes||0);
export function offer($,w){const S=$.S,o=[];(S.curios||[]).forEach(([k,i],at)=>{const n=LIST[k][i][0];if(!o.some(q=>q.n===n))o.push({at,k,i,n})});return o}
export function give($,w,at){const S=$.S,c=S.curios?.[at];if(!c||!ready(S,w))return null;const n=LIST[c[0]][c[1]][0],q=wants(w,n),K=(S.kept||={})[w]||=[],again=K.includes(n);S.curios.splice(at,1);S.gave[w]=S.homes||0;S.given=(S.given||0)+1;
  if(q===2&&!again){K.push(n);$.like(w,2);return{n,q,t:TASTE[w][0][n]}}if(q)$.like(w,1);return{n,q:q?1:0,t:$.next('gift'+w+(q?1:0),TASTE[w][q?2:3])}}
// Everything there is, for anybody who wants to check that somebody wants it
export const ALL=[...CURIO,...PART].map(c=>c[0]);

// ---------- the long table, and the radio ----------
// What’s ended up on it. [flag, what it looks like (game/homes.js), what it is]
export const TABLE=[['act1-done','A plate from the canteen on Inari. It isn’t one of the thirty-one. They sent a spare.'],['pp-done','A little vase from the Perpetua. It’s got a very small crown on the bottom. Somebody’s been keeping teaspoons in it.'],['om-done','A bean, in a pot, from Terrace Nine. It’s doing better than any of you.'],['tn-done','A lamp from Skerry. It’s for the window. You haven’t got a window, so it’s for the table.'],['br-done','A candle from Brendan’s Rest, half gone. Brother Anselm said that it was for if you were frightened, and then he said, “Or if you’re not.”'],['ac-done','A model of Secunda. It’s from the gift shop. The ring comes off.'],['wl-all','A postman’s cap. It was in the bottom of the bag.'],['ring-10','A piece of chalk. Nobody’s allowed to use it.']];
export const table=S=>TABLE.filter(t=>S.flags.has(t[0]));
// The tunes, by where you first heard them: [slot, its real title, where]
export const TUNES=[['werest','And Then We Rest','ship'],['home2','Etirwer','ship'],['fire','A Small Fire Will Do','ship'],['inari','Shadows And Dust','town'],['hands','With These Hands','kestrel'],['candle','Eyes In The Void','candle'],['perpetua','Winter Waltz','prom'],['casino','Origami','casino'],['converge','Convergence','crew'],['ombra','Incantation','terrace'],['ana1','Anabasis I','thirteen'],['tern','Permafrost','skerry'],['kata1','Katabasis I','seabed'],['rest','Memories Of Stone','door'],['unravel','Unraveling','wards'],['secunda','Legacy','long'],['aphelion','Aphelion','spine'],['chicago','Solecism','loop'],['phoenix','Phoenix (for Strings)','nave'],['polka','Pumpkin Polka','union']];
export const heard=S=>TUNES.filter(t=>t[2]==='ship'||(S.seen||[]).includes(t[2]));
export function aboard($,p,tell,choose){const S=$.S;if(!S.flags.has('act2'))return;const D=k=>S.flags.has(k);if(!D('debt-1')||D('br-done')&&!D('debt-moru'))p('drawer',9,2,D('debt-1')?'The drawer that sticks, open':'A drawer that sticks',$=>drawer($,tell,choose));
  if(table(S).length)p('table',9,9,'The long table',async()=>tell($,table(S).map(t=>t[1]).join('\n')));
  p('tunes',12,9,'The radio',async()=>{const l=heard(S),now=S.tune;const a=await $.ask(now?`It’s playing “${(TUNES.find(t=>t[0]===now)||[])[1]}”.`:'It plays whatever it likes. You can have a go at the dial.',[...l.map(t=>({id:t[0],text:`“${t[1]}”, by ${{home2:'Kistol',fire:'Trex0n'}[t[0]]||'Scott Buckley'}`})),{id:'any',text:'Let it choose.'},{id:'no',text:'Leave it alone.'}]);if(a.id==='no')return;S.tune=a.id==='any'?null:a.id;$.ui.tune?.(S.tune)})}

// ---------- one old debt ----------
export async function drawer($,tell,choose){const S=$.S,f=k=>S.flags.has(k),up=w=>S.crew.includes(w)||(S.bench||[]).includes(w);
  if(!f('debt-1')){$.set('debt-1');await tell($,`There's a drawer in the chart table that sticks. You know what's in it. You give it a thump anyway.
   "BILL OF SALE. One courier, secondhand, with rope. SOLD to the bearer. PRICE: one berth, to be kept empty, for whoever needs it next. TERMS: until it's paid. W. Pascoe, Master."
   You'd walked off a freighter, at Pell, with nothing but a coat. You'd been asleep in his hold for two days before he found you. He gave you some breakfast. Then he had a look at you, and he gave you the ship.
   That's the old debt. You've been paying it off ever since. It never seems to get any smaller.
   juno: That isn't a debt. That's a habit.`);
    await choose($,'It\'s a very small piece of paper, for a whole ship.',{back:['"He said he\'d be back for it."',`neve: And was he?
     He wasn't. You left a light on for the first year. You've never said so to anybody. You've just said so to everybody.`,{like:['neve',1]}],
     rope:['"I\'ve still got the rope."',`tomas: We've got a great deal of the rope.`,{like:['tomas',1]}]});return}
  if(up('moru')&&!f('debt-moru')){$.set('debt-moru');await tell($,`The drawer's already open. Moru doesn't fit in here, so she's reading it from the corridor, at arm's length.
   moru: Walter Pascoe. He is owing me a game of cards.
   She doesn't have to look for the bell. It's low down, on the left, and it's got a dent in it.
   moru: He is coming to us six winters ago, on somebody's mail boat. He is asking everyone who docks, "Is there a courier about, with too much rope?" And one day, somebody is saying yes. And he is asking, "Is there anybody in it?"`);
    await choose($,'She\'s holding the bell quite still, so that it won\'t start without you.',{what:['"What did they tell him?"',`moru: They are saying that it is full.
     moru: He is laughing until he has to lie down. It is a very good way of going. I am recommending it.
     She lets go of the bell. It's got a rude sort of a clank.`,{like:['moru',3]}],
     ring:['Hold out your hand for it.',`It weighs about as much as an egg. You give it a shake. *Clank*, it says. It sounds just like him.
     moru: Yes. He is always saying that.`,{like:['moru',3]}]});return}
  await tell($,f('debt-moru')?`"One berth, to be kept empty." You put it back. You give the drawer a thump.`:`It's still there. It still says the same thing. You put it back.`)}

// ---------- Frankie ----------
// What the captain wants. Six letters have come back, and there’s one thing that none of them says.
const TWO={station:`You had the two end bunks, on a ring where the air tasted of pennies. Frankie had the top one.`,ground:`You grew up under the same sky. It was a ceiling, really. Somebody'd painted clouds on it, and Frankie had a name for every one.`,vat:`You came out of the same batch, four minutes apart. Frankie was first. You've never been allowed to forget it.`,synth:`You came off the same line, with the next number along. Frankie picked out both of your names.`};
export async function goneAway($){await K.tell($,`marrable: And there's one of yours come back. Same as last time.
   She pushes it across the counter. It's your own handwriting on the front. Somebody's stamped it GONE AWAY.
   marrable: I don't read them. I only weigh them. That's the sixth. Who's Frankie?`);
  const a=await K.choose($,'Juno\'s found something interesting to look at on the wall.',{sis:['"My sister."','',{set:'fr-s'}],bro:['"My brother."','',{set:'fr-b'}],friend:['"My oldest friend."','',{set:'fr-f'}]});
  await K.tell($,TWO[$.S.hero.origin]||TWO.station,`marrable: And where's Frankie gone?
   You say that if you knew that, you'd have put it on the envelope.
   marrable: No. Well. Stamps are four marks. I'll put you down for one.
   You put the letter inside your coat, with the other five.`)}
export async function twice($){await K.tell($,`You go down the queue. It's four thousand faces, and it takes you most of a day. Then you go back to the beginning.
   juno!: That's twice you've been down that line. Is it Frankie?`);
  await K.choose($,'She\'s got two cups of something. She\'s holding one of them out.',{say:['"Frankie asked me for a berth once. I said that we were full."',`juno!: And were you?
     You shake your head. You were mate on a freighter. There were two bunks going begging. You and Frankie had had a row, about a coat, and you'd got your thumb on the button, and you said it.
     She doesn't tell you that it's all right. She drinks her coffee. Then she goes and starts at the other end of the line.`,{set:'fr-told',like:['juno',2]}],
    count:['"I\'m only counting."',`juno!: Right. I do that as well. I count things, when there's something that I'm not telling somebody.`]})}
// The roots go up the relay mast. They’ve had two hundred years of radio to listen to.
export async function gotRoom($,said){await K.tell($,said?`wood: Frankie.
     It goes a long way off, and it comes back.`:`wood: Frankie?
     You didn't say that. You're quite sure that you didn't say that.`,`wood: Frankie. Any room? Have you got any room?
   Nan Orla's put her spoon down. The roots go all the way up to the relay mast, she says. They've been listening to the radio for two hundred years. They keep the bits that they don't understand.
   wood: We're full.
   That one's in your voice.
   teo: *Were* you full?`);
  await K.choose($,'He\'s eight. He really does want to know.',{no:['"No."',`teo: Oh.
     He thinks about it. He pushes his bread across to you.
     orla: Did you ever tell them so, love? No. Well. It'll keep. But it won't keep forever.`,{set:'fr-told'}],
    quiet:['Look at your soup.',`Nobody says anything. They're very kind about it. The wood's still trying it over, under the floor, a bit at a time. *Full. Full? Full.*
     orla: That'll do, now. Leave the poor thing be.`]});$.set('fr-wood')}
