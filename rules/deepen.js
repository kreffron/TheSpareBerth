// Act 2, gone over again. The woman who does the scheduling, in person; what the crew make of Earth's letter while there are still pieces of it missing;
// and two people who'd have been alive if you'd come there sooner.
import {tell,choose,aboard,crew,NOTE} from './kit.js';import {parts,MAP,THREE,over} from './leave.js';
import {O2} from './extra2.js';import {T} from './tern.js';import {B} from './rest.js';import {L} from './extra1.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);

// ---------- Ombra: Clemency Hart, under an umbrella ----------
// At the foot of the ramp, as you leave. She isn't angry. She's got a piece of paper.
const PAPER='She\'s holding it out, with the pen already uncapped.';
export async function hart($){if(f($,'ht-met')||!f($,'om-choice'))return;$.set('ht-met');
  await tell($,`There's a woman at the foot of your ramp, under an umbrella. It may be the only one on Ombra that's ever been opened.
   hart: Captain! Clemency Hart. I do the scheduling. I thought I'd come down and look at it for myself. Isn't it *loud*?
   She's about fifty, and small, and neat, with a diary under her arm. There's mud on one of her shoes. She's looking at it as if it belonged to somebody else.`,
   f($,'py-rec')&&`hart: You've a little green spool of mine, I think. Do keep it. I sound so much nicer than I'd expected.`,
   `hart: I'm not cross. I had you down for being cross with, at ten. I've moved it.
   ledger!: "A dry fortnight concentrates the mind."
   hart: It does, though. Doesn't it? Look at you all.`);
  await tell($,`hart: Here's my difficulty. There are nine worlds on our weather. If it gets about that it was only ever trees, then nobody's going to pay for a cloud again. And then nobody mends the pumps. I don't mean farmers, Captain. I mean anybody who breathes.
   She has a sheet of paper. It's been typed already, and it's got your name on it. There's a gray slip pinned to the corner. *Approved. J. Slade, Secretary.*
   ledger!: "Approved." By a Secretary, on Secunda, and in advance. I should like to see the minutes.
   hart: "Mechanical fault, now corrected." That's all it says. You sign it, as a witness, and I tear up what Terrace Nine owes us. Twenty-six years of it. They'd start on Monday owing nobody.
   tomas!: She means it. That's what's so dreadful. She'll really do it.`);
  const say={sign:['Sign it. They start on Monday.',`It's a lovely pen. She says that you can keep it.
     She gets out the other piece of paper, the one with Terrace Nine on it, and tears it into eight. She puts the bits in her pocket, because there isn't a bin.
     ledger!: I was asked for the cheapest option, once. I had a pen like that.
     He doesn't come up to the cockpit for the take-off.`,{set:'ht-sign',lean:'p2',like:['ledger',-3]}],
   no:['"It was trees. I\'ll tell anybody who asks me."',`hart: Yes. I thought that you might. I've a note of it, here.
     She turns over a page. You can see Terrace Nine on it, and a number, and it's a long one. She doesn't cross it out.
     hart: Then I'm afraid that they'll have to go on owing it. I do hope you'll tell them why. People like to be told why.`,{set:'ht-no',lean:'h2',like:['ledger',2]}]};
  const a=await choose($,PAPER,{...say,who:['"And who tells *you* what to schedule?"','',{skill:'insight',dc:17,win:`She opens her mouth, and then she doesn't say anything. You get the feeling that it's the first time she's been late for anything.
     hart: It comes on a Tuesday. It's typed. "Close this. That week." There's no name on it. It only says which office, and that's the Secretary's, on Secunda. I remember thinking that it was a funny sort of thing for a Secretary to want.
     hart: But one doesn't *ask*. One would never get anything done.
     She's folded the paper up. She puts it back in the diary, and she doesn't get it out again.`,lose:`hart: Oh, the calendar, mostly.`,won:'ht-slade',lean:'w1',like:['neve',2]}]});
  if(a.id==='who')await choose($,PAPER,say);
  await tell($,`hart: Do mind the ramp. It's wet.
   She goes off up the terrace with her umbrella. Everybody else on Ombra's standing out in the rain with their faces turned up. They let her by.`)}

// ---------- aboard: what does Earth mean? ----------
// Each time there's another piece of the letter, somebody has a theory. They're all wrong, and each of them's a bit less wrong than the last.
const NEW={pp:['letter-2','"There is no longer the power to hold them open, and to…"'],om:['letter-3','"There will be no fleet. There will be no money. Look to your own defense."'],tn:['letter-4','"We have all found it useful."']};
const newest=$=>{const k=[...($.S.order||[])].reverse().find(k=>f($,NEW[k]?.[0]))||THREE.find(k=>f($,NEW[k][0]));return k?NEW[k][1]:''};
export const due=$=>{if(!f($,'act2')||f($,'ac')||f($,'letter-whole'))return 0;const have=parts($.S)-1,done=['gu-1','gu-2','gu-3'].filter(k=>f($,k)).length;return have>done&&THREE.filter(k=>over($.S,k)).length>done?done+1:0};
const THEORY={
 1:async $=>{await tell($,`The pieces are on the long table, with a cup on each corner. Somebody's been moving them about, to see if they'll fit some other way.
   ${newest($)}
   juno!: It's a war. It's got to be. You don't pull the ladder up unless there's somebody on it.
   tomas!: Who with, though?
   juno!: How should I know? Somebody big.
   neve!: Nobody's *seen* anybody big.
   tomas!: There'd have been a form. There was one for the last war. I've still got mine.
   It goes round the table for an hour. By the end of it, Earth's got eight enemies, and two of them are made of gas.`);
  return choose($,'They\'ve run out of enemies. They\'re looking at you.',{war:['"Somebody\'s at their door. Juno\'s right."',`juno!: Thank you.
     She gets the good biscuits down. They're for people who are right.`,{set:'gs-war',like:['juno',2]}],
    shame:['"It doesn\'t sound frightened. It sounds embarrassed."',`Everybody stops.
     neve!: *Embarrassed*? They're shutting off a whole…
     tomas!: No. Hang on. Read it again. Do it in your aunt's voice.`,{set:'gs-shame',like:['tomas',2]}],
    wait:['"We\'ve got half a letter. Ask me when we\'ve got the rest."',`juno!: That's what my foreman used to say.
     juno!: He was usually right. I hated him.`,{set:'gs-wait',like:['ledger',1]}]})},
 2:async $=>{await tell($,`The biscuit tin's open, and the letter's out again. There's more of it, and there's less table.
   ${newest($)}
   neve!: It's a sickness.
   Nobody says anything.
   neve!: Nobody in, and nobody out. They won't say what it is, and they're being so *nice* about it. That's what you do with a ship that's got something aboard. I've done it. I've stood on the dock, and shouted that it was only for a day or two.
   caldis!: One never does say. One says that one's having the painters in.
   tomas!: They'd tell us. Surely. If it was catching.
   neve!: *I* didn't.`);
  return choose($,'She\'s got her sleeves pulled down over her hands.',{sick:['"Then they\'re looking after us. It\'s a kind thing to do."',`neve!: Yeah.
     neve!: It didn't feel kind. From the dock.`,{set:'gs-sick',like:['neve',2]}],
    shame:['"Sick people ask for a doctor. They haven\'t asked for anything."',`ledger!: That is so. I have been through it for a request. There is not one. It is a most unusual letter.
     neve!: Huh.`,{set:'gs-shame',like:['ledger',2]}],
    shout:['"Who was on the ship, Neve?"',`neve!: Nine people. They were all right, in the end. I go and see one of them. She sells hats.
     She pushes her sleeves back up.`,{set:'gs-wait',like:['neve',3]}]})},
 3:async $=>{await tell($,`All of it's here now, and it still won't read. It's been on the table so long that there's a ring on it, from a cup.
   ${newest($)}
   caldis!: They're bankrupt. I do know the style. One closes up the east wing. One lets the staff go, with a little something. And one writes to all of one's friends, and says that one won't be entertaining this year.
   cass!: Earth can't be *bankrupt*, sir.
   caldis!: My dear boy, that's what we said.
   ledger!: A bankrupt writes to ask for time. I have read a great many of them. This does not ask for time. It does not ask for anything at all.
   Tomas has got his glasses off. He's been rubbing the same lens for a while.
   tomas!: I wonder if that's it. I wonder if they just don't want us to come and help.
   It's such an odd thing to say that nobody can think of an answer.`);
  return choose($,'The cups have all gone cold.',{broke:['"Caldis has lived it. I\'d back him."',`caldis!: I'd so much rather be wrong, for once, about a thing like that.`,{set:'gs-broke',like:['caldis',2]}],
    shame:['"Tomas is right. They\'re in trouble, and they\'d sooner we didn\'t know."',`tomas!: I do hope I'm not. I'd have to be very cross with them.
     He squares up all four of the pieces, and puts the biscuit tin on top, so that they won't blow about.`,{set:'gs-shame',like:['tomas',3]}],
    nobody:['"Whatever it is, somebody\'s found it useful. I want to know who."',`juno!: *That's* the one. That's what gets me. Never mind what Earth's done. Who's been sitting on it?`,{set:'gs-who',like:['juno',2]}]})}};
export async function guess($){const n=due($);if(!n)return;const a=await THEORY[n]($);$.set('gu-'+n);$.S.guess={war:'war',shame:'shame',sick:'sick',broke:'broke',nobody:'who'}[a.id]||$.S.guess||'wait';await $.ui.refresh?.()}
export const spots=($,p)=>{if(due($))p('guess',10,6,'The letter, on the long table',guess)};
// Said when page two's been read, on Secunda: what you'd thought
const WAS={war:`juno!: So it wasn't a war.
   juno!: I'd have known what to *do* about a war.`,sick:`neve!: We said it was a sickness. Do you remember? It's not. It's only that they can't breathe.`,broke:`caldis!: I said the east wing. I'd no idea that it was the whole house.`,
  shame:`ledger!: Captain. You said that it sounded ashamed. We had only part of it, and I wrote down that you had no evidence.
   ledger!: I have gone back, and I have corrected the entry.`,who:`juno!: Eleven weeks. That's who found it useful. That's how long he'd got out of it.`,wait:`tomas!: You always said to wait for the rest of it. I'd rather got used to not having the rest of it.`};
export const was=$=>$.S.guess&&WAS[$.S.guess]?tell($,WAS[$.S.guess]):null;

// ---------- come there last, and somebody's gone ----------
O2.side('yusra','Row Two',['late-om'],[{f:'ye-1',at:['terrace',7,11,'A hat, tied to a post'],who:[['zahra',9,10,-1.4]],
 text:$=>f($,'ye-name')?'Yusra Haddad kept row two on Terrace Nine, and gave away her hour of water. You came to Ombra last. They read her name out, after the others.':'Yusra Haddad kept row two on Terrace Nine, and gave away her hour of water to row three. You came to Ombra last.',run:async $=>{
  await tell($,`It's a good hat. Somebody's tied it on with string, so that it won't blow away. All along row two, the beans are brown. In row three they're green.
   zahra: That's Yusra's. Yusra Haddad. She did all of the scarecrows.
   zahra: She'd been giving them her hour. Row three. They've got four kids. She told us that she'd a bad back, and she couldn't be doing with the bucket.
   zahra: She sat down on the wall, a week last Thursday, and she said she'd just have a minute.
   tomas?: A week last Thursday.
   You can work out where you were. It was somewhere with a chandelier, or it was somewhere with a lemon tree. It wasn't here.`);
  await choose($,'Zahra isn\'t asking you for anything. She\'s straightening the hat.',{
   ours:['"We went to the others first. We ought to have been here."',`zahra: Yes.
     She thinks about that.
     zahra: Would it have rained any sooner?
     you: I don't know.
     zahra: No. Well. Don't you go making it about you. Get hold of that end.
     You help her with the post. It's been put in crooked. Yusra's were always crooked.`,{set:'ye-ours',lean:'h2',like:['tomas',2]}],
   water:['Carry a bucket over to row two.',`It's thirty steps each way. The ground's drunk it before you've straightened up, so you do it again. By the fifth time, there are a dozen people doing it.
     Nothing's going to come up in row two this year. Nobody mentions it.`,{set:'ye-water',lean:'p2',like:['juno',2]}],
   name:['"Is she on the list? The one they read out?"',`zahra: That's for the dry year.
     zahra: …This *is* a dry year, isn't it? It's only that nobody's called it one.
     That night, the farm band gets as far as the Hs. It stops, and somebody breathes in. "Haddad, Yusra," it says, and goes on.`,{set:'ye-name',lean:'d1',like:['ledger',2]}]})}}]);
T.side('ingrid','The North Side',['late-tn','tn-houses'],[{f:'ig-1',at:['skerry',13,5,'A window without a lamp in it'],who:[['una',14,6,-.6]],
 text:$=>f($,'ig-said')?'Ingrid Moe lit the lamps on the north side of Skerry with an empty can. You came to Tern last. Una has said, out loud, what she died of.':'Ingrid Moe lit the lamps on the north side of Skerry. She\'d been going round with an empty can since the new year. You came to Tern last.',run:async $=>{
  await tell($,`Every window on the north side's got a lamp in it, but one.
   una: That's Ingrid Moe's. She did the lamps, for all this side. Four o'clock, every day, with a can.
   una: She'd been going round with an empty one since the new year. We did think that they were burning low. We thought that it was the wind.
   una: I read her name out, with the other three. I didn't say what it was of.
   neve: Why didn't you?
   una: She'd not have liked it.`);
  await choose($,'There\'s a can on the step. Somebody\'s polished it.',{
   said:['"What was it of?"',`una: She was seventy-eight.
     una: It was the cold. It was the cold, and she hadn't any oil, and there are fifty houses on this side, and every one of them had got a drop put by, and was saying nothing.
     She's said it a good deal louder than she'd meant to. Two doors have come open. Somebody's holding a jug.
     una: Well. There it is.`,{set:'ig-said',lean:'h2',like:['cass',2]}],
   round:['Pick up the can. It\'s nearly four o\'clock.',`It takes you an hour and a half. At every house there's somebody on the step, and they say they've got far too much, and they put a little in the can, and you take a little out.
     When you get back to the first one, there's enough left over for Ingrid's.`,{set:'ig-round',lean:'p2',like:['juno',2]}],
   sorry:['"We\'d have been here sooner. We went somewhere else first."',`una: I dare say that they needed you.
     She says it perfectly kindly. It's a good deal worse than if she hadn't.`,{set:'ig-sorry',lean:'h1',like:['tomas',1]}]})}}]);

// ---------- the liner: Mr. Oyelaran can't be walked past ----------
// His first scene was a side story, and it starts the best one in the act. Now he's up on a chair when you come to see the Captain about a heading.
export async function clock($){if(f($,'oy-1')||!f($,'pp-bomb'))return;const l=[];L.spots($,'helm',(id,x,y,label,run)=>l.push([id,run]));const q=l.find(q=>q[0]==='oy-1');if(!q)return;await q[1]($)}

// ---------- four people who can't wait ----------
// You said that you'd help, and then you went and did something else. Only if you'd said so: nobody's lost because you didn't look behind a door.
// The journal says that it won't keep, and somebody reminds you once. After that, it happens without you.
const title=(w,id)=>w.titles[id];
const SOON={
 strike:{w:L,first:'st-1',last:'st-3',note:' It won\'t hold for long. The House doesn\'t like being looked at politely.',lost:'The House sent twenty valets down with sticks, and there wasn\'t anybody at the top of the stairs. The crew went back to work.',run:async $=>{await tell($,`The sixth bell goes, and every door on the Long Stair opens at once. The crew are coming out. They're carrying plates.
   Ambrose has got a plaster over one eye. He's keeping the other one on the carpet.
   ambrose: They sent the valets down, sir. With sticks. We did hold the scullery for a bit.`,crew($,'juno')&&`juno: We said. We told them we'd go and get the book.
   ambrose: Yes, Miss. We did wait.`,`There's a card by the service lift, with a gold edge. "The House thanks the crew for their Morale."`);$.set('st-broke');$.like('juno',-1)}},
 hide:{w:O2,first:'hd-1',last:'hd-2',note:' The lamps are getting nearer every night.',lost:'The white lamps got to Thirteen before the lessons did. Three people were taken out of a hedge.',run:async $=>{await tell($,`You can hear whistles. They've been at it since before you got here.
   orla: We went in the bush. I know. I *know*. She'd said she'd show us, and then you were busy, and it was the only bush we'd got.
   orla: They had three of us out of it. Old Tam, and the Potter girl, and my sister.
   She's got somebody's slipper in her hand. She's looking for the other one.`,crew($,'neve')&&`neve: It'd have taken me an hour. That's all. An hour.`);$.set('hd-caught');$.like('neve',-2)}},
 bear:{w:T,first:'be-1',last:'be-2',note:' He isn\'t very good at waiting.',lost:'Nils got tired of waiting, and went out after the bear by himself. They found him by the sandwich.',run:async $=>{await tell($,`There's a crowd round the stove. They've made a space in the middle of it, and there's a tin bath in the space, and Nils is in the bath, in his vest.
   una: He went out on the Mile. Last night. He left a note. "Gone for the bear."
   nils: You said you'd look.
   His teeth are going. He's holding up one foot, so that he can see it. Two of the toes are the wrong color.
   nils: I did look. I got right up to it. It said *please*.`,crew($,'cass')&&(f($,'be-guard')?`cass: He was on watch, sir. I told him it was the main job. He stood there until nobody came.`:`cass: He waited four days, sir. That's a long time, when you're nine.`),`Magnus puts another kettle in. He doesn't look at you, and he's careful about it.`);$.set('be-toes');$.like('cass',-1)}},
 dahl:{w:B,first:'da-1',last:'da-2',note:' He\'s talking about going down to have a look for himself.',lost:'Sergeant Dahl went down the rocks on his own, in the dark, to answer a boat that had been lost for sixteen years. He didn\'t come back up.',run:async $=>{await tell($,`There's something by the door with a blanket over it. It's got half of a uniform on.
   Eight people are standing round it, in a row. They've got cutlasses, and they've taken their hats off. They look as if they'd rather be anywhere else.
   wreck: He came down the rocks by himself. In the dark! We never touched him. He slipped. He was *shouting* to somebody.
   wreck: He'd got this.
   It's a hand radio. It's still on. A girl's voice is saying *Mayday*, very patiently. It's a recording. It says "Dad" at the end.`,crew($,'cass')&&`cass: He told us, sir. He asked me if I believed him. I said it was in the log.
   She squats down, and does up the top button. Then she looks for the time, and writes it on her wrist.`,`fintan: Would anybody know what he was called? His first name. I've only ever put "Sergeant".
   Nobody does.`);$.set('da-lost');$.like('cass',-2)}}};
// What the journal says while there's still time
for(const id in SOON)NOTE[id]=$=>soon($,id);
export const soon=($,id)=>SOON[id]&&f($,SOON[id].first)&&!f($,SOON[id].last)?SOON[id].note:'';
export async function lapse($,id){const o=SOON[id],q=$.S.quests?.[id];if(!o||!f($,o.first)||f($,o.last)||q?.d||f($,'gone-'+id))return;$.set('gone-'+id);await o.run($);($.S.quests||={})[id]={...q,t:q?.t||title(o.w,id),s:o.lost.replace(/'/g,'’').replace(/"(.*?)"/g,'“$1”'),d:true,x:1};await $.ui.refresh?.()}
const first=(w,k,fn)=>{const c=w.story.find(c=>c.f===k);if(!c)throw new Error('No chapter '+k);const run=c.run;c.run=async $=>{await fn($);return run?.($)}};
const nudge=(flag,id,text)=>async $=>{const o=SOON[id];if(f($,flag)||!f($,o.first)||f($,o.last))return;$.set(flag);await tell($,text)};
first(T,'tn-kettle',nudge('be-nag','bear',`Nils is at the top of the ladder. He's got the net the right way round now. "Is it today?" he says.`));
first(T,'tn-una',$=>lapse($,'bear'));
first(B,'br-hail',nudge('da-nag','dahl',`There's a light going down the rocks, and coming back up, and going down again. It's Sergeant Dahl. He's working out where the steps are.`));
first(B,'br-meet',$=>lapse($,'dahl'));
// ---------- the man on Secunda (the liner's and Ombra's are in threads.js and above) ----------
const after=(w,k,fn)=>{const c=w.story.find(c=>c.f===k);if(!c)throw new Error('No chapter '+k);const run=c.run;c.run=async $=>{const r=await run?.($);await fn($);return r}};
first(T,'tn-log',async $=>{if(f($,'sl-tn'))return;$.set('sl-tn');await tell($,`There's a gray slip folded into the front of the log. It's typed. *Post Eleven is to expect no relief this season. The ration is sufficient. J. Slade, Secretary, for the Resident.*
  cass!: That's how we were told, sir. We thought that "Slade" was a department.`)});
after(B,'br-sable',async $=>{if(f($,'sl-br'))return;$.set('sl-br');await tell($,`One of the gray masks has dropped something on the step. It's a slip of gray paper, and it's typed. *Recover the letter. The Rest may be considered closed. J. Slade, Secretary, for the Resident.*
  caldis!: Julian Slade. I knew a Julian Slade. He kept the minutes, at a dinner that I once ruined.
  moru!: He is closing a door that he is never seeing.`)});
