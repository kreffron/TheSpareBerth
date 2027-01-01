// Why they stay. Everybody comes aboard for a reason of their own, and sooner or later the reason’s used up. This is what they do the day after.
import {tell,choose} from './kit.js';
import {rank} from './bonds.js';
const f=($,...k)=>k.every(q=>$.has(q)),any=($,...k)=>k.some(q=>$.has(q)),up=($,id)=>$.S.crew.includes(id)||($.S.bench||[]).includes(id);
const worlds=$=>['pp-done','om-done','tn-done','br-done'].filter(k=>$.has(k)).length;

// ---------- Juno, at the end of Act 1: she only paid as far as Inari ----------
export async function junoStop($){if(!up($,'juno')||f($,'ju-stays'))return;$.set('ju-stays');
  await tell($,`Juno's standing by the airlock with her boots on, as if somebody had told her to wait there.
      juno: This is my stop. I paid as far as Inari.`,
    f($,'row-left')&&`juno: And I meant what I said, about the Row. I'll be saying it again.`,
    f($,'imani-aboard')?`juno: Only Imani's unpacked. She's put a drawing up, with *glue*. I can't very well ask her to take it down.`:`juno: I've been to see her. I said, I could stay. I could get a room. And she thought about it, and she said, "You'd only stand about."
      juno: She's nine. She's right, as well.`,
    `juno: I thought that was the end of it, you know. Get her out from under. I never once thought about what you do the day after.
      juno: There's eight more towns like this, with Dray's name on the door. Somebody's kid is on a list in every one of them.`);
  await choose($,'She isn’t asking you. She’s telling the floor about it.',{
    list:['"Then stop being a passenger. I’ll put you on the crew list."',`juno: Under my own name?
      you: Spelled right.
      ${f($,'log-three')?'juno: They\'ve got me on one of those already.\n      you: This one\'s ours.\n      ':''}She takes the pen off you, and does it herself. She presses so hard that it goes through to the next page.`,{like:['juno',2],set:'ju-list'}],
    fare:['"I owe you a refund."',`juno: You what?
      You've got her fare in your coat. You've had it there since the day she came aboard. You hadn't got around to feeling all right about it.
      juno: You're no good at business. You know that?
      She puts it in the tin where you keep the money for soup.`,{like:['juno',2],set:'ju-fare'}],
    wrong:['"I need somebody who’ll tell me when I’m wrong."',`juno: I can do that. I can start now. You've been making that tea wrong for eleven days.`,{like:['juno',2],set:'ju-wrong'}]});
  await tell($,`tomas: So who's in the spare berth?
      juno: Nobody. It's spare.`)}

// ---------- Juno, some weeks on: what is it that she does here? ----------
async function junoForm($){$.set('ju-form');
  await tell($,`There's a form from the harbor office at Halfway. It wants a list of everybody aboard, and their positions. Juno's filled in her name. There's a hole in the paper where she's rubbed out the rest.
      juno: I put "passenger." Then I put "security." Then Tomas said "conscience," and I threw a shoe at him.
      tomas!: It was a boot!`);
  await choose($,'She slides it across the table to you, with the pencil.',{
    mate:['"First mate."',`She looks as if you'd handed her something hot.
      juno: That's a job. That's a real job. You'd have to listen to me.
      you: I do listen to you.
      juno: Not about the brakes.`,{like:['juno',2],set:'ju-mate'}],
    door:['"She answers the door."',`juno: …Yeah. All right. I'll have that.
      It goes in just like that. Halfway never sends it back.`,{like:['juno',2],set:'ju-door'}],
    last:['"What would you like it to say?"',`She's quiet for long enough that the kettle clicks off.
      juno: There's a job, down a shaft. You go in first, and you come out last, and on the way you count everybody past you. It hasn't got a proper name. They just call you the Last.
      juno: It's the only one I was ever any good at.
      She writes it in capitals.`,{like:['juno',2],set:'ju-last'}]});
  await tell($,f($,'imani-aboard')?`imani: I've done mine. I put "Captain."`:`She folds up the carbon copy, and she puts it in with Imani's letters.`);await $.ui.refresh?.()}

// ---------- Caldis: nobody believes him, and he thinks that’s very sensible ----------
export async function sword($){if(f($,'cal-sword')||!up($,'caldis')||!up($,'neve'))return;$.set('cal-sword');
  await tell($,`neve!: No. Hang on. He *works* for her.
      caldis!: Worked. It's been almost an hour.
      juno!: You lose to people for a living. So that they'll stay and lose to her.
      caldis!: Yes. I've tried looking at it from the other side. It isn't any better from there.
      neve!: So how would we know if you'd stopped?
      caldis: You wouldn't. I shouldn't believe me either, in your place.
      He undoes his belt, and holds the sword out to her, handle first.
      caldis!: It's thirteen generations old. It's the only thing I have that isn't hired. I'd want you to have something that I'd come back for.
      neve!: I don't *want* your sword.
      She's taken it, though. She's working out how it does up.
      neve: You can have it when people are shooting at us. And then I want it back.`)}
async function wages($){$.set('cal-note');
  await tell($,`There's an envelope on the galley table, leaning against the salt. It's good paper, and it's very fat. Neve's sitting behind it with her arms folded.
      neve: It was under his mattress. I've been under his mattress. I go under *everyone's* mattress.
      caldis: Those are my wages. A quarter, in advance. They came the day that you came aboard.
      neve: And what are they for?
      caldis: I was to be charming, and write down whatever the Captain said.
      He says it quite lightly. He's gone the color of the envelope.
      caldis: I was going to tell you at breakfast. I'd a speech. I thought it was rather moving. And then I got there, and somebody had made me toast.`);
  await choose($,'Neve’s looking at you. She’d like somebody to shout at him.',{
    wrote:['"What did you write down?"',`He takes a playing card out of his sleeve. There's one line on the back of it, in pencil.
      "Takes no sugar. Gave up the good chair. Nothing to report."
      caldis: I did that the first night. I never could think of a second line.
      neve: That's it? That's the *spying*?`,{like:['caldis',2]}],
    tin:['"How much is in it?"',`caldis: Four hundred marks.
      neve: Four *hundred*?
      He pushes it over to her side of the table, with one finger.
      caldis: I expect you'd know who could use it.
      She counts it twice. Half of it's gone to Halfway by the morning, in eleven different envelopes, and the other half's in the soup tin.`,{like:['neve',1],set:'cal-tin'}],
    told:['"You should have told me."',`caldis: Yes.
      He doesn't say anything clever after it. You can see him not doing it.
      caldis: I'm so used to being found out, you see. One gets out of the way of going first.`,{like:['caldis',1]}]});
  if(f($,'cal-tin'))$.pay?.(200);
  await tell($,`neve: I'm keeping the sword.
      caldis: I should hope so.`);await $.ui.refresh?.()}
async function swordBack($){$.set('cal-back');
  await tell($,`Neve's on the floor of the corridor with the sword across her knees, and a rag, and Tomas's good polish.
      neve: It was *filthy*. He's never looked after it. I don't think that he knows you're supposed to.
      neve: I've followed him, you know. Every time we've docked. He goes to the post office. He doesn't post anything. He just likes to stand in the queue, and let people go in front of him.
      neve: And he loses to Tomas, every night, by *just* little enough that Tomas thinks he's getting better.`);
  await choose($,'She’s been at it for a while. You can see your face in it.',{
    back:['"Sounds as if you’ve made up your mind."',`neve: I haven't. I've only run out of places to look.`,{like:['neve',1]}],
    never:['"You don’t have to trust him."',`neve: I know I don't. That's what's so restful about it.`,{like:['neve',1]}],
    same:['"Somebody went through my cabin, once."',`neve: That was completely different.
      She does a bit more of the handle.
      neve: It was a bit different.`,{like:['neve',2]}]});
  await tell($,`caldis: Ah. Are we being shot at?
      neve: No. Here. You're a *terrible* spy.
      caldis: I've always thought so.
      neve: I haven't decided about you. I've just stopped checking. It was taking up my evenings.
      He goes to put it on, and he stops. There's writing on the blade. It's been under the dirt the whole time.
      caldis: …"I do not yield." I'd quite forgotten that it said that.`);$.like('caldis',2);await $.ui.refresh?.()}
// The sword’s with her until then, so there’s nothing for him to swear on
export const held=$=>f($,'cal-sword')&&!f($,'cal-back')&&up($,'neve');

// ---------- Ledger, on the way out of Ombra: the count’s finished ----------
export async function ledgerStay($){if(!up($,'ledger')||f($,'lg-stays'))return;$.set('lg-stays');
  await tell($,`Ledger is standing by the airlock with its hat on, and a box of pencils under one arm.
      ledger: I have finished, Captain. Four thousand, one hundred and eighteen. I said that I would come with you until it was counted. I believe that I ought to get off here.
      ledger: Orla has offered me a shed.`);
  await choose($,'It hasn’t moved.',{
    shed:['"Do you want a shed?"',`ledger: It is a good shed. I looked at it for some time. I find that I do not want it. I had not known that I could do that.`,{like:['ledger',2]}],
    half:['"There are four thousand people at Halfway. Nobody’s written them down."',`ledger: Nobody?
      It has taken the lid off the pencils.
      ledger: But that is extremely careless.`,{like:['ledger',2]}],
    room:['"Who’ll say good night to the boxes?"',`ledger: I had wondered about that. I have left instructions. They ran to nine pages.`,{like:['ledger',1]}]});
  await tell($,`ledger: There is another thing. The lanes are shut. Before long, somebody is going to ask for the cheapest option again. They will ask it very politely, and they will ask it of something like me.
      ledger: The last time, I was the only one in the room, and I answered.
      It puts the pencils down on the nearest shelf. It lines them up.
      ledger: I should like to be in the room again. I should like to say something else.
      tomas: There's a hook behind you. It'll take a hat.`)}

// ---------- where to find them ----------
export const spots={ship($,p){if(!f($,'act2'))return;const n=worlds($);
  if(up($,'juno')&&n>=1&&!f($,'ju-form'))p('ju-form',10,8,'Juno, with a form',junoForm);
  if(up($,'caldis')&&up($,'neve')&&f($,'pp-done')){if(!f($,'cal-note'))p('cal-note',9,7,'Neve, and somebody’s envelope',wages);else if(f($,'cal-sword')&&!f($,'cal-back')&&(n>=2||rank($.S.likes?.caldis||0,'caldis')>=3))p('cal-back',8,10,'Neve, polishing something',swordBack)}}};
