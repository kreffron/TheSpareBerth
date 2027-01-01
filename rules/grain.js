// Against the grain. They aren't all kind, and they aren't kind in the same way. One evening each, aboard, when one of them does the thing
// that you'd rather they hadn't, and doesn't see why you mind. Nobody's talked round. You only get to say where you stand.
// Six of them, and then Moru, whose fault is the same thing as her virtue.
import {tell,choose,aboard} from './kit.js';import {L} from './extra1.js';import {REM} from './remarks.js';
const f=($,...x)=>$.has(...x);
L.cast({drayclerk:['A clerk from Dray, with a suitcase',null],tinboy:['A boy with a tin up his sweater',null]});
// [who, what happens]. In this order, for whoever's aboard.
export const GRAIN=[
['caldis',async $=>{
  await tell($,`Caldis is on the radio to somebody, and he's being charming. You come in on the end of it.
   caldis!: …and a half-share in whatever she's carrying, naturally. You have my hand on it. My love to your mother.
   He clicks off. He sees you. He doesn't jump. He never has.
   caldis!: I've sold a man in my House's counting room a half-share in this ship's cargo. Four hundred marks. It's in the biscuit tin.
   juno: We haven't got any cargo.
   caldis!: No. That's rather the beauty of it.
   caldis!: He's had servants flogged, Captain. I shouldn't lose any sleep. I don't intend to.`);
  await choose($,'Four hundred marks, in a biscuit tin. He\'s put the lid back on, and squared it up.',{
    keep:['"Keep it. He can whistle."',`caldis!: There. I knew that you'd a sound head.
      cass: It's fraud, sir.
      caldis!: It's *family*, dear boy. One does it at Christmas.`,{set:'gr-cal-keep',like:['caldis',2]}],
    back:['"Send it back. Tonight."',`caldis!: I shall do nothing of the kind.
      He doesn't. In the morning the tin's empty, and there's a very good bottle behind the flour. He says that he's never seen either of them before.`,{set:'gr-cal-back',lean:'h1',like:['caldis',-2]}],
    use:['"Then we\'d better find some cargo. What else did you promise him?"',`caldis!: Now *that* is the first sensible thing anybody's said to me since Inari.
      He tells you. It takes some time. By the end of it you've stopped being sure which of you is robbing the man.`,{set:'gr-cal-in',lean:'d2',like:['caldis',3]}]});
  if(f($,'gr-cal-keep')||f($,'gr-cal-in'))$.pay(400);for(const w of['cass','ledger'])if(aboard($,w)&&!f($,'gr-cal-back'))$.like(w,-1)}],
['neve',async $=>{
  await tell($,`Neve's at the galley table with a list. She's crossing something out. It isn't the shopping.
   neve!: There's a man on Halfway. He signed the paper for my year. Forty of us, and then one morning a note: "Discontinue."
   neve!: He's got a wife. He's got a *boat*. He goes out on it on Sundays.
   neve!: I can get in anywhere. You know that I can. I wouldn't even have to wake him up.`);
  await choose($,'She isn\'t asking you. She\'s telling you where she\'s going to be.',{
    no:['"No. Not that. Not off this ship."',`neve!: It isn't your ship. You stole it.
      She tears the page out, and she eats it, looking at you the whole time.
      She doesn't speak to you for a week. When she does, it's about something else.`,{set:'gr-neve-no',lean:'m1',like:['neve',-3]}],
    boat:['"Take the boat."',`neve!: The *boat?*
      She thinks about it. She starts to grin. It isn't a nice one.
      neve!: He loves that boat.`,{set:'gr-neve-boat',lean:'s1',like:['neve',2]}],
    go:['"It\'s your list."',`neve!: Yes. It is.
      She folds it up small, and puts it in her boot. You don't ask, afterward.
      Three weeks on there's a piece in the Halfway paper about a fire on a boat, and a man who'd been asleep aboard. It doesn't say whether he woke up.`,{set:'gr-neve-go',lean:'s2',like:['neve',1]}]});
  if(f($,'gr-neve-go'))for(const w of['moru','tomas'])if(aboard($,w))$.like(w,-2)}],
['juno',async $=>{
  await tell($,`There's a Dray clerk in the lock, on the morning that you're due to lift. He has a suitcase and a cough, and he wants a berth to anywhere. Juno's got her hand on the inner door.
   juno!: Bond desk. I know the tie.
   juno!: His lot stamped my mum's. "Deceased. Balance carried forward." He's not coming on here.
   drayclerk: I only did the stamps.
   juno!: Yeah. You all only did something.`);
  await choose($,'It\'s cold in the lock. She hasn\'t opened the door, and she doesn\'t mean to.',{
    in:['"He comes aboard. Whoever\'s out there, you let them in."',`juno!: That's a law for a hospital. This is a ship.
      She opens it. She doesn't speak to him for the whole run, or to you for two days of it.`,{set:'gr-juno-in',lean:'m1',like:['juno',-3]}],
    out:['"Your door, Juno."',`She shuts the outer one on him.
      juno!: There's another boat on Thursday.
      There isn't. You both know that there isn't.`,{set:'gr-juno-out',lean:'s2',like:['juno',2]}],
    work:['"He can work for it. He starts with the bilge."',`juno!: And he sleeps in the lock.
      drayclerk: Thank you.
      juno!: Don't thank me. I'll be counting the spoons.`,{set:'gr-juno-work',lean:'s1',like:['juno',1]}]});
  if(f($,'gr-juno-out'))for(const w of['moru','tomas'])if(aboard($,w))$.like(w,-2);if(f($,'gr-juno-in')&&aboard($,'moru'))$.like('moru',2)}],
['ledger',async $=>{
  await tell($,`Ledger's at the mail table with everybody's wages. It has them in piles, and it's taking something out of one.
   ledger!: Tomas was four minutes late on watch, six times. I have deducted it.
   tomas: I was with the engine, my dear fellow. She'd got a cough.
   ledger!: The engine is not on the roster.
   ledger!: I have also written to the Protectorate, with the name of everybody who has slept aboard without a ticket. It is required of a vessel on their register. There are penalties if one does not.
   juno: Penalties for who?
   ledger!: For them, chiefly.`);
  await choose($,'It\'s ruled a line under the letter. It\'s waiting to be told that it\'s correct.',{
    tear:['"Tear it up, Ledger. That\'s an order."',`ledger!: I will note that I was ordered.
      It tears it in four. It files the pieces.`,{set:'gr-led-tear',lean:'d1',like:['ledger',-2]}],
    send:['"It\'s correct. Send it."',`ledger!: Thank you. Very few people have ever said so.
      tomas: They'll be the ones who get the bill, you know. Whoever we took in.
      ledger!: Yes. That is where it belongs.`,{set:'gr-led-send',lean:'h2',like:['ledger',3]}],
    mine:['"Send it with my name on. I let them aboard."',`ledger!: That is permitted. It is not sensible.
      It rules out every line but one. It doesn't look up.
      ledger!: I have put the fine down against your wages. You will not see any until the spring.`,{set:'gr-led-mine',lean:'h1',like:['ledger',1]}]});
  if(f($,'gr-led-send'))for(const w of['tomas','juno','moru'])if(aboard($,w))$.like(w,-1)}],
['cass',async $=>{
  await tell($,`Cass has a boy by the collar, at the foot of the ramp. He's about fourteen. He's got one of your ration tins up his sweater.
   cass!: I found him in the hold, sir. It's theft from a vessel. It's a year, on Secunda. I've the form here.
   The boy doesn't say anything. He's looking at the tin.
   cass!: I know what you'll say, sir. But it's what I'm *for*. If I'm not that, then I was only a lad up a tower, with a lamp.`);
  await choose($,'He\'s filled in the form already. It only wants your name.',{
    sign:['Sign it.',`cass!: Thank you, sir.
      He walks the boy down to the dock office himself. He gives him his own lunch on the way.
      The boy gets the year.`,{set:'gr-cass-sign',lean:'s2',like:['cass',3]}],
    no:['"Give him the tin, Cass. And give me the form."',`cass!: Sir.
      He does. He's gone white. He salutes you, which he hasn't done in weeks.
      You'd rather that he hadn't.`,{set:'gr-cass-no',lean:'m1',like:['cass',-3]}]});
  if(f($,'gr-cass-sign'))for(const w of['juno','neve','moru'])if(aboard($,w))$.like(w,-1)}],
['tomas',async $=>{
  await tell($,`Tomas is mending the kettle. He isn't looking at you.
   tomas!: There was a man at the last dock, selling filters out of a sack. White boxes, with a bow on.
   tomas!: I know what's in those. I've had one open. It's sand.
   tomas!: There was a woman buying two. She'd a baby on her hip. And I thought, somebody ought to say. I thought it very clearly. And then she'd gone.
   tomas!: I didn't like to make a scene.`);
  await choose($,'He\'s put the kettle down. He\'d like to be told off. He\'d find it easier.',{
    told:['"You ought to have said. You know that you ought."',`tomas!: Yes.
      tomas!: I shall, the next time.
      You both know that he said so the last time.`,{set:'gr-tom-told',lean:'h1',like:['tomas',-1]}],
    easy:['"Everybody freezes, Tomas."',`tomas!: They don't, though. You don't. Juno'd have had him in the harbor.
      tomas!: I'm a kind man, Captain. It isn't the same as a good one. I keep on hoping that it'll do instead.`,{set:'gr-tom-easy',lean:'m1',like:['tomas',2]}],
    quiet:['Say nothing. Hold the kettle for him.',`He solders it. It takes him three tries. His hands aren't what they were.
      He doesn't thank you, and you're glad of it.`,{set:'gr-tom-quiet',like:['tomas',1]}]})}],
// Moru's is the same thing that makes her good. Whoever's out there, she lets them in, and she doesn't stop to ask whose it was to give
['moru',async $=>{
  await tell($,`The medical locker's open, and it's nearly empty. Moru's on the ramp, handing the last of it down to a woman with a handcart.
   moru!: She is having four children, and a husband with a leg. I am giving her the blue box, and the bandages, and the tin with the money in.
   juno: That's *our* tin.
   moru!: Yes. It was being in the cupboard. Nobody was being hungry in the cupboard.
   moru!: You are all looking at me. I am not knowing why. She asked.`);
  await choose($,'The handcart\'s at the bottom of the ramp. The woman\'s looking up at you, to see whose it was to give.',{
    back:['"It was hers to give. Go on."',`moru!: Thank you. I was not asking.
      She goes back in for the kettle. Tomas gets to it first, and stands on it.`,{set:'gr-moru-gave',lean:'p2',like:['moru',2]}],
    ask:['"Next time, you ask. It\'s everybody\'s, Moru. That means it isn\'t only yours."',`moru!: When somebody is asking me, I am not having time to be asking somebody else.
      She gives you a long look. It isn't an unkind one. It's the one that she keeps for people who've come to the wrong door.
      moru!: I will be telling you, after. That is what I can do.`,{set:'gr-moru-ask',lean:'h1',like:['moru',-1]}],
    half:['Take the tin back. "The box, she can keep."',`The woman gives it to you herself. She's embarrassed, and so are you.
      moru!: So. Now she is knowing what sort of ship it is.
      She doesn't say it as if it's a bad sort. She only says it.`,{set:'gr-moru-half',lean:'w1',like:['moru',-3]}]});
  if(!f($,'gr-moru-half'))$.pay(-200);if(f($,'gr-moru-gave')&&aboard($,'juno'))$.like('juno',-2);if(f($,'gr-moru-half')&&aboard($,'ledger'))$.like('ledger',1)}]];
// The next one that hasn't happened, for somebody who's aboard. One at a time, and never two on the same day
export async function grain($){if(!f($,'act2'))return false;const g=GRAIN.find(([w])=>!f($,'gr-'+w)&&aboard($,w));if(!g)return false;$.set('gr-'+g[0]);await g[1]($);await $.ui.refresh?.();return true}
REM.push(
 ['gr-cal-keep',`cass!: There's been a letter for the prince, sir, from a counting room. It's got a lawyer's stamp. He's using it as a bookmark.`],
 ['gr-neve-boat',`tomas!: Somebody's sunk a boat on Halfway. At its moorings, with nobody aboard. Neve's been humming.`],
 ['gr-neve-no',`moru!: Neve is sitting with me, in the garden. She is not saying why. She is pulling up a great many weeds.`],
 ['gr-juno-out',`tomas!: I looked at the sailings, for Thursday. Juno caught me at it. Neither of us said anything.`],
 ['gr-juno-work',`neve!: That clerk's done the bilge twice. Juno went down to check. She found something to mind about the second time, as well.`],
 ['gr-led-send',`juno!: There's a woman written to us from a dock office. She's been fined six marks for sleeping in our spare berth. She wants to know if it was something she said.`],
 ['gr-cass-sign',`juno!: He's put that boy's name up on a hook, in the hold. Cass has. He says that it's so he remembers to write.`],
 ['gr-moru-gave',`juno!: I've put a lock on the medical locker. Moru watched me do it. She asked if I'd like her to hold the screws.`],
 ['gr-moru-ask',`tomas!: Moru told me, after. It was my other coat. She'd given it to a man at the lock. She did tell me, though. She came specially.`],
 ['gr-cass-no',`caldis!: Our patrolman's been polishing his buttons again. He does it when he's been overruled. They're quite blinding.`]);
