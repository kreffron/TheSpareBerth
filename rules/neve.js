// How Neve comes aboard. She fights beside you from the dock, but she isn’t crew: she says so, she checks up on you, and somebody finally asks her at the end of Act 1.
// Her terms depend on what you’ve done. nv-owes: you gave up Wen. nv-stays: she trusts you. nv-lift: she only wants a ride to Halfway.
import {tell,choose} from './kit.js';import {PLACES} from './places.js';import {open} from './engine.js';
export const FOLK={marsh:['Dunstan Calder, a skipper','n-marsh']};
const f=($,k)=>$.has(k),likes=$=>$.S.likes?.neve||0;
// Has she got a cabin yet? Until she has, there’s nothing of hers in it, and she keeps her coat on aboard. (Older saved games from after Act 1 never had the scene.)
export const lodger=$=>['nv-in','act1-done','act2'].some(k=>f($,k));
export const terms=$=>f($,'dock-end-give')?'owes':likes($)>=4?'stays':'lift';

// Back to where you were, or the nearest bit of floor to it
const back=($,place,x,y)=>{const at=PLACES[place].map.flatMap((r,j)=>[...r].map((c,i)=>open(c)?[i,j,(i-x)**2+(j-y)**2]:null)).filter(Boolean).sort((a,b)=>a[2]-b[2])[0];return $.move(place,at[0],at[1],true)};

// ---------- On the dock, once it's over ----------
export async function queue($){const left=f($,'late')?'twenty-seven':'thirty-one';
  if(f($,'dock-end-give'))await tell($,`juno: You're coming with us, then?
      neve: No. I'm walking the same way as you. There's thirty people who can't get off this rock while that gate's shut, and neither can you, and it's the same three locks.
      neve: I don't have to like it. I don't have to like *you*.`);
  else await tell($,`neve: And here I was hoping for one large wrench.
      juno: You're coming with us, then?
      neve: I don't work for you. No offense. Only your ship's shut in, and so are my ${left}, and it's the same three locks. That isn't a crew. It's a queue.
      tomas: I've been in worse queues.`);
  $.ui.note?.('Neve is helping, for now')}

// ---------- The first night, at the dock gate ----------
export async function gate($){if(!$.S.crew.includes('neve')||f($,'fn-neve'))return;$.set('fn-neve');
  await tell($,`There's a bowl on the table that nobody's touched.
      amal: She's gone back down to the dock, the one with the red hair. She'll want that while it's hot.
      dov: It was never hot.`);
  const{place,x,y}=$.S;await $.move('bay',4,7);
  await tell($,`She's standing by the container with her arms folded, as if somebody might still want it. They've propped its doors open with a chair.
      neve: I'd got the papers. I'd got a van. I'd got a man on the gate who was only going to look the other way.
      you: What happened?
      neve: He looked. He's got children, and he looked. I'd have looked.`);
  if(f($,'late'))await tell($,`neve: I keep doing the sum. Thirty-one, take away four. I know what it comes to. I keep doing it.`);
  await tell($,`neve: Only he never knew which box. Somebody told Maddox which box. And there's a ship I'd booked, that's never been late in its life, and it didn't come. And then there's one I've never heard of, and it's here in twenty minutes.
      neve: I'm not saying anything, Captain. I'm just counting.`);
  await choose($,'She hasn’t touched the soup. She’s waiting to see what you do with your face.',{
    same:['"I’d count as well."',`neve: Would you?
      She has some of the soup.`,{like:['neve',1],set:'fn-same'}],
    knock:['"We heard somebody knocking. That’s all it was."',`neve: Yeah. See, people don't, though. They hear it, and they turn the radio down. That's what's bothering me.`,{like:['neve',1],set:'fn-knock'}],
    hurt:f($,'dock-end-won')&&['"I got shot at for those people."',`neve: I saw. You were really good. I'm only saying that if I was working for her, I'd have been really good as well.`,{set:'fn-hurt'}]});
  await tell($,`neve: I'm good at this. I don't usually have to ask for help on an open channel.
      She gives you the bowl back. It's been wiped round with the bread.`);
  await back($,place,x,y)}

// ---------- After the second lock: she's been through your things ----------
export async function caught($){if(!$.S.crew.includes('neve')||f($,'nv-caught')||f($,'leaving'))return;$.set('nv-caught');const{place,x,y}=$.S;await $.move('ship',8,11);
  await tell($,`You've come back aboard for some dry socks. Your cabin door's open an inch, and you never leave it an inch.
      Neve's in there. Your mattress is up against the wall, and the letter's on the deck in front of her, laid out very straight.
      neve: It's still shut. You can check.
      neve: You never come back for socks. I'd got another ten minutes.`);
  await choose($,'You’re standing in the only way out of the room. She’s noticed. She’s being very good about it.',{
    move:['Step out of the doorway first.',`You go and lean on the far wall, and she lets her breath go.
      neve: You did that on purpose.
      you: You don't like rooms with one way out.
      neve: No. People don't generally notice, when they're cross.`,{like:['neve',2],set:'nv-room'}],
    told:['"It’s from Earth. I don’t know what’s in it either."',`neve: And you've never looked?
      you: It isn't addressed to me.
      neve: See, that's just what a liar would say. And it's just what you'd say if it was true. It's *really* annoying.`,{like:['neve',2],set:'nv-told'}],
    turn:['"What would you have done, if it had been about you?"',`neve: Burned it, and been on the next ore shuttle.
      neve: Look. I'd got my boots on.`,{like:['neve',1],set:'nv-asked'}],
    out:['"Out. Now."',`neve: Yeah. That's fair.
      She goes past you sideways, and she doesn't breathe in until she's in the corridor.`,{set:'nv-out'}]});
  await tell($,f($,'dock-end-give')?`neve: I wanted to see if she'd paid you. For Wen. I've been through everything, and she didn't.
      neve: I thought I'd feel better.`:`neve: Somebody I trusted told Maddox where that box was. I've always done it that way round. I trust them, and then I find out. So this time I thought I'd look first.
      you: And?
      neve: You've got four pairs of socks and a library book that's fourteen years late. That's all I've got on you.`,
    `neve: Your lock's rubbish, by the way. A child could do it. I know, because I was one the first time I did that sort.`);
  await back($,place,x,y)}

// What she's kept count of since the dock. She doesn't forget any of it, and when somebody finally asks her, she says which.
const KEPT=[
  ['nv-room',`neve: You got out of the doorway. You were cross, and you still got out of the doorway. I've been turning that over for days.`],
  ['nv-told',`neve: You've had that letter under your mattress the whole time, and you've never steamed it. I'd have steamed it. I'd got the kettle on.`],
  ['nv-asked',`neve: You asked what I'd have done. Nobody asks me that. They ask what I took.`],
  ['fn-knock',`neve: "We heard somebody knocking." You said it as if it was nothing. I've been at this a long time, and it's never once been nothing.`],
  ['fn-same',`neve: That first night, you said you'd count as well. People say that. Only you'd gone a bit gray when you said it.`],
  ['fn-hurt',`neve: You did get shot at for them. I said I'd have been good as well, if I was hers. I've gone off that idea.`]],
 AGAINST=[
  ['nv-out',`neve: You put me out of your cabin. That's fair. I'd have done it quicker.`],
  ['late',`neve: And it's twenty-seven, not thirty-one. I've not forgotten whose watch that was. It was mine as well.`]];
export const kept=$=>KEPT.filter(q=>f($,q[0])),against=$=>AGAINST.filter(q=>f($,q[0]));
const NUM=['no','one','two','three','four','five','six'];
async function tally($,t){const k=kept($),a=against($);
  if(t==='owes'){if(k.length)await tell($,`neve: And the same week you gave them Wen, you ${f($,'nv-room')?'stood out of a doorway for me':f($,'nv-told')?'left a letter shut because it wasn\'t yours':'were decent to me over a bowl of soup'}. I can't make the two of you add up.`);return}
  if(t==='stays'){await tell($,...k.slice(0,3).map(q=>q[1]),...a.slice(0,1).map(q=>q[1]),k.length>1?`neve: That's ${NUM[Math.min(3,k.length)]} things${a.length?', and one against':''}. I keep a list. It's usually the other sort of list.`:k.length?`neve: That's one thing. It's more than I've usually got.`:`neve: I haven't got a single thing to point at. That's what's so annoying. It's just been you, all week, not doing anything wrong.`);return}
  await tell($,...a.map(q=>q[1]),k.length?k[0][1]:`neve: You've not done anything wrong. You've not done anything, really. I've been watching for it.`,k.length>1?`neve: That's ${NUM[Math.min(6,k.length)]} things, and I've counted them. I'd want more than that before I unpacked.`:k.length?`neve: That's one thing. I'd want more than one.`:null)}

// ---------- Before you cast off: somebody asks her ----------
export async function berth($){if(!$.S.crew.includes('neve')||f($,'nv-in'))return;const t=terms($);$.set('nv-in','nv-'+t);
  await tell($,`Neve's in the airlock, with her bag on. It isn't a big bag.`,
    t==='owes'?`neve: That's the thirty of them sorted. I've done that. I'm finished here.`:f($,'row-held')?`neve: They're staying. I'd got them right to the door, all of them, and they've talked it over, and they'd sooner have a union.
      juno: You sound put out.
      neve: I'd got them *coats*.`:`neve: They're going out round the back, in ones and twos. Hadda's got a list. They don't need me for that. Nobody ever stops Hadda.`,
    `tomas: Where will you go?
      neve: Oh, you know. Away. It's usually away.`);
  if(t==='owes'){await tell($,`neve: I'd got as far as the stairs. Only Wen's down a shaft tonight, because of you. Somebody's got to get her out of it, and you're the one who owes her.
      neve: So I'm not coming *with* you. I want that to be clear. I'm coming because you owe somebody, and I want to be there when you pay.`);
    await tally($,t);
    await choose($,'She’s got both hands on the strap of the bag.',{yes:['"I do owe her."',`neve: Good. Say it again some time when it isn't easy.`,{like:['neve',2],set:'nv-said'}],sum:['"It was thirty for one."',`neve: I know what it was. I can count. I do it all night.`],room:['"There’s a cabin. It’s got a pump in it."',`neve: I didn't ask if it was nice.`,{like:['neve',1]}]});
    await tell($,`She goes past you. She doesn't touch the sides.`)}
  else if(t==='stays'){await tell($,`neve: I've been through your things. I've been through your crew. I've had the back off the cooker. I can't find what's wrong with you, and it's driving me *mad*.`);
    await tally($,t);await tell($,`neve: Anyway. I thought that Juno had the spare berth.`);
    await choose($,'She says it to the airlock.',{two:['"She’s crew. It’s yours. It’s got a pump in it."',`neve: Is it a good one?
      tomas: No.
      neve: Does it hum?
      tomas: All night.
      She's already walked past him.`,{like:['neve',2]}],stay:['"Stay."',`neve: What, just like that?
      you: Just like that.
      neve: You're supposed to make me an offer. I'd got a whole list. I was going to ask for ${f($,'nv-door')?'the door off, and you\'ve *done* that':'a room with the door off'}.`,{like:['neve',2]}],drop:['"We can drop you somewhere. Where’s away?"',`neve: Halfway would do.
      tomas: That's a week, to Halfway.
      neve: I know how far it is. I'm only saying that I'm a slow packer. It might be a few weeks.`,{like:['neve',1]}]})}
  else{await tell($,`neve: You're going by Halfway. That ship I'd booked, the one that didn't come, he'd have been coming from Halfway. So either he sold me, or something stopped him, and I'm going to go and ask him which.`);
    await tally($,t);await tell($,`neve: I'd like a lift. I'll pay. I'm not saying that I trust you. I'm saying you're going the right way.`);
    await choose($,'She’s got the money out already. It’s in a sock.',{free:['"Nobody pays. There’s a cabin. It’s got a pump in it."',`neve: I'd sooner pay.
      tomas: You haven't heard the pump.`,{like:['neve',1]}],work:['"You can pay by looking out of the back window."',`neve: I'd be doing that anyway.
      you: I know.`,{like:['neve',2]}],after:['"And after Halfway?"',`neve: Ask me after Halfway.`]})}
  await tell($,`juno: There's a hook on the back of the door. Don't use the bottom one. It comes off.`,f($,'nv-door')?`neve: There isn't a door.
      juno: Then it's on the floor.`:`There's a pause, and then the noise of something coming off.
      neve: …I only wanted to see.`);
  $.ui.note?.(t==='owes'?'Neve joins you. She hasn’t forgiven you':t==='lift'?'Neve joins you, as far as Halfway':'Neve joins you')}

// ---------- Halfway: the ship that never came ----------
export async function skipper($){if(!$.S.crew.includes('neve')||!f($,'nv-in')||f($,'nv-marsh'))return;$.set('nv-marsh');const over=f($,'dock-end-give')?1:f($,'late')?4:0;
  await tell($,`On the third day there's a small, wide man at the airlock, with a great heap of blankets, and a paper bag.
      neve: That's him. That's my *ship*.
      marsh: Miss Calloway. I got as far as the lane, and there was a notice on it. "Temporary." So I waited. I waited a week. You don't like to turn round, do you, if it's only temporary.
      tomas: Was it signed?
      marsh: It was, sir. Very nice clear hand.
      Tomas finds something that wants wiping.
      marsh: I'd brought them a toothbrush each.
      He has, too. There are thirty-one of them in the bag. They're all different colors.`,
    over===1?`neve: You'll have one left over.
      marsh: Whose is that, then?
      neve: Wen's. You hang on to it.`:over===4?`neve: You'll have four left over.
      He looks at her, and he folds the top of the bag down, and he doesn't ask.`:`neve: I thought he'd sold me. I've thought it for weeks. I'd got as far as working out what I was going to say.
      neve: And he was sitting in the dark with a bag of *toothbrushes*.`);
  if(f($,'nv-lift')){await tell($,`neve: So that's that, then. That's what I came for.`);
    await choose($,'It’s after Halfway. She’s looking at her boots.',{stay:['"There’s a pump that’ll miss you."',`neve: It does a sort of hiccup, at about three. I'd want to know if it stopped.
      She's hung her coat up. It's on the top hook.`,{like:['neve',2]}],owe:['"You haven’t paid yet."',`neve: No. I haven't, have I?
      neve: I'd better stop till I have. It might take a bit. There's only what's in the sock.`,{like:['neve',2]}],go:['"You don’t have to stay."',`neve: I know I don't.
      She thinks about it for about as long as it takes to say.
      neve: I think that's why, actually.`,{like:['neve',2]}]})}}
