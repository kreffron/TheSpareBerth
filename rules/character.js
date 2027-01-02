// What sort of captain you’re turning out to be. There’s no good end and no bad end to any of the three scales.
//   m merciful / s strict      h honest / w shrewd      p people / d duty
export const SIDES={m:['mercy',1],s:['mercy',-1],h:['word',1],w:['word',-1],p:['heart',1],d:['heart',-1]};
export const SCALES=[['mercy','m','s','Merciful','Strict'],['word','h','w','Honest','Shrewd'],['heart','p','d','People','Duty']];
export const WORD={m:'Merciful',s:'Strict',h:'Honest',w:'Shrewd',p:'People first',d:'Duty first'};
export const KNOWN=8,FAMOUS=22;const SLOW=+(globalThis.process?.env?.REPK||.5);
export const of_=$=>($.S.soul||={mercy:0,word:0,heart:0,did:[]});
const at=($,k)=>{const[a,s]=SIDES[k];return(of_($)[a]||0)*s};
export const known=($,k)=>at($,k)>=KNOWN;
export const famous=($,k)=>at($,k)>=FAMOUS;
// The strongest thing about you, or nothing yet
export const top=($,min=4)=>{const l=Object.keys(SIDES).map(k=>[k,at($,k)]).sort((a,b)=>b[1]-a[1]);return l[0][1]>=min?l[0][0]:''};
// What each of the crew thinks a captain ought to be, and what they can’t stand
export const VALUES={juno:['ps','w','people who look after their own, and don’t let the guilty off'],tomas:['mh','s','kindness, and a straight answer'],neve:['pw','d','people over rules, and a clever way round'],caldis:['mw','d','charm, forgiveness, and nobody making a speech about duty'],ledger:['hd','w','true records, properly kept'],cass:['dh','w','your word, and your post'],moru:['pm','s','an open door']};
// What you get for it. Values add up, the way bonds do.
export const GIFT={
  m:[{n:'Gentle Hands',t:'You carry another medkit.',you:{kits:1}},{n:'Second Chances',t:'Once per full rest, you stay up at 1 hit point, and everyone has +3 shields.',you:{unbreakable:1},all:{sp:3}}],
  s:[{n:'No Nonsense',t:'You do +2 damage.',you:{dmg:2}},{n:'The Line',t:'Everyone does +2 damage.',all:{dmg:2}}],
  h:[{n:'Your Word',t:'You have +2 to Persuasion and Insight.',you:{skill:{persuasion:2,insight:2}}},{n:'Everybody Knows It',t:'You have another +2 to Persuasion, and everyone has +4 shields.',you:{skill:{persuasion:2}},all:{sp:4}}],
  w:[{n:'A Straight Face',t:'You have +3 to Deception and +2 to Sleight.',you:{skill:{deception:3,sleight:2}}},{n:'Three Moves Ahead',t:'Your attacks are critical one number sooner.',you:{crit:1}}],
  p:[{n:'Nobody Left Behind',t:'Everyone has +3 shields.',all:{sp:3}},{n:'All of Them',t:'Everyone has +1 armor.',all:{ac:1}}],
  d:[{n:'Steady',t:'You have +1 armor.',you:{ac:1}},{n:'Stand Your Post',t:'Everyone has +1 to hit.',all:{hit:1}}]};
// Nobody can plan for somebody who might do anything
const HARD={n:'Hard to Read',t:'Nobody knows which way you’ll jump. You have +2 to Insight and Deception.',you:{skill:{insight:2,deception:2}}};
export const gifts=S=>{const v=S.soul;if(!v)return[];const o=[];if((v.did?.length||0)>=18&&SCALES.every(([a])=>Math.abs(v[a]||0)<KNOWN))o.push(HARD);for(const k in SIDES){const[a,s]=SIDES[k],n=(v[a]||0)*s;if(n>=KNOWN)o.push(GIFT[k][0]);if(n>=FAMOUS)o.push(GIFT[k][1])}return o};

// What people have heard gets there before you do. It helps with some things, and it gets in the way of others.
const NAME_={persuasion:{h:1,m:1,w:-1,s:-1},intimidation:{s:1,d:1,m:-1,p:-1},deception:{h:1,w:-1},insight:{p:1,m:1}};
export function rep(S,skill){const v=S.soul,R=NAME_[skill];if(!v||!R)return 0;let n=0;for(const k in R){const[a,s]=SIDES[k],x=(v[a]||0)*s;n+=x>=FAMOUS?2*R[k]:x>=KNOWN?R[k]:0}return Math.max(-3,Math.min(3,n))}

// ---------- which way each choice leans ----------
// lean + weight | the first words of the choice. “>>” narrows it to one question.
const T=`
h1|I can’t promise that.
p1|On the way back, I’ll take as many
d1|Go over them properly.
p1|Keep serving.
w1|You could charge them for the air
w1|I’ll give you half, and the news
d1|This is a relief station. Nobody’s taken off
w2|Her bond was cleared last week.
s1|There are five of them behind him>>No.
p1|Go in after him. It will hurt.
h2|A sealed letter from Earth. I don’t know
w2|Company invoices.
w1|That’s my business.
p2|The channel is open.>>We’re coming.
d2|We’re a courier. We’re not a rescue.
d1|Call on the Common Air.
w2|Claim there is fever inside
s2|Threaten her with a Protectorate court
m1|Ask the hired guns to walk away
p1|Ask Wen how people are breathing
d2|Give up Wen. Thirty go free.
s1|Enough talk. Draw your weapons
w1|Inspection. Lockers open, please.
h1|Take it to him unread.
w1|You’ve got the seal. You could just go.>>Read it.
s1|Stamp the form, Haskin.
m1|He sits down on the very edge of his desk>>I’m sorry.
h1|Let’s find out what really happened to them
m1|Maybe he did have a family.
p1|It’s yours. Keep it.
w1|“I’m from head office. That’s evidence.”
h1|Ask him for it.
w1|Tell the lift it’s already been authorized
s2|Give it all back. Tonight.
m2|You want to look after this corridor?
m1|Keep what you’ve got. Don’t take any more.
h1|“I don’t know what to do. I’m sorry. Stay close
p2|Air first. We wait the ten minutes.
d2|Clamps now. They’ll manage ten minutes.
m1|You know this rock. Tell us where to start.
s1|You get in our way once, and you’re under it.
p1|I’ll take it.
m1|You could stop working for them.
w1|Inspection. Your main was about to blow.
h1|Crane has come out of his store>>I did.
h1|Shut the drawer. This isn’t ours.
w1|Print what it’s planning.
m2|“Someone who was frightened. You priced
h2|Ivo Varga, night engineer.
p1|Look at the back of the hall. Wait.
s1|“He sold your air. What else
s1|Weld them. They come by the stairs
m1|Trip lines and grease. Bruises, not graves.
s1|Take the lamps out. Let them come down
h1|Leave a sign at the top. Tell them
h1|Tell them exactly what’s going to happen.
d1|Give them a job. Lamps, water, bandages.
m1|Nobody’d blame you.
p2|There’s a cabin with her name on it, if she
p2|Take the page, and bring her with us.
d2|It’s not safe with us. She should stay
w1|Take Imani’s page out of the ledger.
p1|One on every doorstep, before the lamps
d1|Lay it all out in the canteen.
w2|Rikk could get a good price
w1|Use the ship’s speaker: “This is station
m2|Let him go. Tell your boss
w2|Hand her a sealed envelope. A different one.
s1|Count again. You’re outnumbered.
s2|Seal the hold and vent it with them inside.
m1|Full burn. Roll her, and tear us loose.
m2|“Finish your soup first.”
h2|“The gate to Earth is shut. I don’t think
h1|“I don’t know when it’ll open.
d1|Let Marrable tell them. They’re hers.
p2|Nine ships. Fill them all, and take everyone.
m2|Take half. Leave half. Nobody gets shot.
w2|I know where Halfway is. You don’t. I’ll trade.
s2|Put them down. Now.
d2|Keep it closed. It isn’t addressed to you.
h2|Put it on the table. Let everyone decide.
w1|Nudge the last one over with your thumb.
p1|Put the fifth in your pocket. “That’s Imani’s.”
w1|Lift his pass as he goes by.
h1|Knock. Ask to be let in.
s1|“Let go of her elbows.”
m1|Take the tape off.
m2|Nobody’s going to hear it from us.
w1|Write nine boat cards. Quickly.
w1|Write seven boat cards. Quickly.
w2|“It’s fine. It’s covered in blossom.”
h2|“I don’t know. Nobody’s been there in months.
w1|Take all twenty-two.
h1|Ring the bell. Ask why.
m1|Reach over, and play a card for him.
p1|“You’ve got nine hundred empty rooms.”
s1|Take the keys.
w1|“The first letter. Against the second.”
w1|“Ladies and gentlemen, please clear the floor
s1|Turn the table over.
s1|Hold up the stamp. “You signed it.”
m2|Get him inside. He can carry blankets.
s2|Give him to Halloran.
h3|Tell them the truth. All of it.
w3|“Ladies and gentlemen, a small adjustment.”
m2|Hold out your hand to Madam Varma.
p1|“Children, and whoever’s with them, can sleep
h1|“Nobody’s getting in a boat. The ship isn’t
d1|“It’s not up to me. Or to you. Ask the Chief.”
m1|“Tamsin. What do you want to happen?”
s2|“Go back upstairs. Lock the door. You’ll answer
h1|“They’re bits of clay. They’ve always been
p1|“They’re worth a day’s work each.
p2|“There’s four thousand people on the floor at Halfway.
p2|Halfway Station. Eleven hundred beds
p1|He’s taken his cap off.>>Ask them.
p1|“Keep it. And let me carry the other end.”
h1|“Don’t sign it.”
d1|“It isn’t my land. I’ll go down there
p1|“Give us two days. We’re going down
p2|“The small one who stopped crying. Bring her
s1|Kick the chock out from under the cart.
m1|“What’s your name? Do you know what that is
w1|“That’s stacked wrong. You’ll lose the lot
m1|“Put it down. Gently. That’s somebody’s supper.”
s1|Draw.
w1|“You’re carrying it wrong. You want it
p1|“There’s a village. They’d have you.”
h2|No. I’m sorry.
w2|It has a book on its knee.>>He did.
p1|Come with us. We’ll find them.
s1|Light the boats.
d1|Everybody in the middle. Everybody with a lamp.
w1|“They’re Osei Mark Ones. They’ve got a stop
h1|“Write to your son. Halfway’s not Dray’s.
m1|“Nobody will hear it from us.”
p1|“There are people living out here.”
h1|Tell her it worked.
d1|Nobody gets past the first door.
w1|“Squad! Ground arms!”
m2|Throw them the rope.
h1|“You’re next. Hang on.”
p2|There’s a Clearance crew>>Go in after them.
m1|Get a line on it.
d2|Leave it. Get the people past.
w1|“I didn’t see anything. I’ve got terrible
h1|“Ask them. All of them. You might be surprised.”
p1|“There’s another six barrels aboard my ship.”
m1|“He doesn’t have to.”
s1|Tell her what you think of her.
w2|“You’ve got four other forests with a collar on.
s2|“Send her a bill. Two hundred years of rain.”
m2|“Go home. Tell them what you heard.”
w1|“When did you last stand in the rain?”
s1|“Community service. He can eat the weeds
m1|“What did it taste like?”
d1|“Carry on, Patrolman. I’ll wait for your
w1|Take the microphone.
p1|“*Marigold*. Nobody’s refused air.
w1|“Patrolman. I’m relieving you. For a week.”
p1|“Is there anything you need down here?
p2|Pay it. (120 marks)
w2|“Tern’s left the Protectorate. Whose court
s2|Stand in the way.
p2|Put in everything you’ve got in your pockets
h2|“There isn’t any food. Is there?”
m1|“Thank you for supper. Everybody.”
h3|“They ought to know. It’s theirs.”
w2|“I’ll keep it. For now. While we find out why.”
s1|“Put it down.”
m1|“Does your mother know where this comes from?”
m2|“They won’t come in. So go out to them.
h3|“They’ve heard what. I’ll tell them why.”
w3|“Stay in by the stove tonight.
m2|Rig their heaters to the generator
s2|Take it now. They’ve got coats.
h1|“Neve. You tell him. I’m right here.”
h2|Tell him yourself. Plainly.
w1|“He’s lying, Cass. He wants you angry.”
m1|“Bring him home. His people can decide.”
m2|“Get off this world, Aksel.”
s2|“Post Eleven’s got a cell. Hasn’t it?”
p1|“You’re allowed to be angry, Cass.”
d1|“I need you both. Can you work with her?”
p1|Put it down on the nearest step.
p2|“Four thousand people at Halfway have got no beds
d2|Read out the label. “Somebody sent you this
s1|“Rask had one thing right.
h1|“You ought to know who did it.”
d1|“You’re relieved, Sergeant. We’ve got the watch.”
m1|“Yes. I think she did.”
d1|“Nobody’s refused air, water or a berth.
h1|“She’s right about the sums.”
h2|“You should tell him. Today.”
p2|“Then this time, don’t close it.”
m2|“You were nineteen.”
d2|“Take a branch off every one.”
m1|“Ask it.”
p3|“Land them here. All of them. Tonight
d2|“Put them on the strand. Tents, and boats.
w1|“Who here is well enough to go?
m2|Caldis has put his cards down.>>“Are you hungry?”
s1|Caldis has put his cards down.>>Stand up.
h1|“Commander. What have you got in your air
m2|“You could have asked me. I’d have invited
s2|“There are eleven hundred people in there, Caldis.”
m2|Send them home. All of them.
d2|“Start with Abara.”
p1|“You two stay there. I’ll do the round.”
m2|“I think you’ve paid it.”
h1|“Come and tell her. I’ll come with you.”
h2|“Read it again. On the radio. To everybody.”
d1|“Take the ships. Tear up the paper.”
w1|Ledger clears his throat. “I have a form eleven.”
p1|Lift the barrier. Hold it up.
s1|“Turn your own air up. You first.”
p1|Go and stand in the middle.
h1|“You aren’t wrong about the forms.”
m1|“Mrs. Lark. You could just go home.”
m1|Start washing up the cups.
s1|“Eleven thousand people live in the piece
d1|Look at her. “It’s your house.”
p2|Take the tank off. Put it down in the road.
s1|“Juno. The one in the hat.”
d1|“It’s the oldest law there is. You all swore
p2|“Una! Nasrin! You know your own people.
d2|“Commander Vane! Put your people on the doors.
w2|“Maddox! They’re your fans! How long
m2|“Everybody look after whoever’s next to you!
m1|“Look up. Look at what you’re cutting.”
s1|Go straight at them.
w1|“Ledger. Print her a new one.”
h1|“You could just ask her.”
s1|“That’s a nice wrench.”
p1|“How much does he owe?”
p2|“All of them. Or I’m going to try.”
h1|“Who chose the nine thousand?”
m1|“Has anybody asked the ones who are staying?”
m2|Tell him. One lever at a time.
d2|Cass stands up straight. “Mr. Tibbets.
s1|Take the sandwich out of his hand.
w2|Swing. Miss it by a mile.
h2|Hit it. He’d know.
m1|Put the bat down. Shake his hand.
m3|She isn’t crying.>>Sit down next to her.
s2|“You’ll have to tell them. Upstairs.”
p2|“Open the road. Both ways.
d2|“You don’t need saving. You need to know how.
m2|“Come home with us. As many as
h2|“We can’t. I’m sorry. There isn’t enough.
w1|Send them a stand-down.
m1|Work slowly. Don’t startle them.
s1|The lift is at the far end>>Go through them.
h1|Come and say that in the hall. All of it.
m2|I won’t say your name.
s2|Thirty-one people nearly died. I’m going to say
m1|Nobody hits anyone. Link arms.
p2|Nobody’s refused. Cut it open.
m2|Leave it. There are sixteen people on this ship.
s1|Pull the injector. She won’t catch us.
h1|Put it back exactly where it was.
w1|Take it. It might matter.
w1|What’s it worth to you? (30 marks)
p2|Take mine. I
m1|Load them with nothing.
w1|Load them with rice.
w1|“She’ll need a test, surely?
h1|Tell her. Just her.
w2|“It’s only a small adjustment.”
h2|“He died, Mrs. Harcourt. I’m so sorry.”
m2|Say nothing. Pick up the second egg.
h2|Tell them why. All of it: the yards
h2|“You’re right. I was frightened.”
s1|“This ship’s in danger. Get up.”
p2|“There are people on Pell. They know what she is.
w1|“Keep her with you. Teach her when to be quiet.”
w1|“With an inspector. And a cap.”
s1|Neve’s looking at the hinges.>>Cut it.
h2|Put your hand on the window. “You’re right.
h1|Give it to him.
w1|Reach through and turn the pages.
h1|“I’d like to see how the crew’s paid.”
w1|Shout, “Fire!”
m2|“There’s two hundred tons of oats to be moved.
s1|“You heard him, Commander.”
w1|“Burn it.”
h1|“Show it to Imani, when she’s older.”
h1|Juno. Look at the ninth hook.
d2|Spend the pawns.
p2|Keep the pawns.
s1|Finish it.
m1|Offer her a draw.
h1|Come out. Tell them who gave the order.
m1|You could stay. Nobody’ll hear it from me.
d1|Leave it welded.
m1|What if we’re wrong? Open it.
p2|File the release now, in Haskin’s name.
w2|Keep them quiet. The ledger is worth more
p1|Take them home.
h2|No. It’s something that learned the knock.
w2|It’s ice in the pipes. You can sleep.
p2|We’ll take you with us.
s1|Tell Odile. Make her look at them.
d1|“Go back. Tell everyone about the soup.”
m1|“There’s a town down there that needs people
m2|Sit down. “Go on, then. What would you do?”
s1|Take the rifle off him.
s1|“He owes you water.”
s2|“He shouldn’t be here.”
m1|“Mrs. Sands. What do you want?”
s1|“Do you want to read it to her?”
m1|“She hasn’t got any shoes.”
h2|Tell him the truth. All of it.
m1|Tell him he has a sister.
p1|There’s a store full of tanks at the Air Works.
h2|Tell her. Before somebody else does.
m1|She’s nine. Let her have a godmother
m1|Dov says it’s good soup. He’s right.
d1|You’re garrison. Reyes thinks he’s alone.
p1|We’ve got a ship. We’ll take them ourselves.
`;
const LEAN=T.trim().split('\n').map(l=>{const[k,...r]=l.split('|'),t=r.join('|'),i=t.indexOf('>>');return{k:k[0],n:+k[1],p:i<0?'':t.slice(0,i),t:i<0?t:t.slice(i+2)}});
export const LEANS=LEAN;
export function leanOf(prompt,o){if(o.lean)return{k:o.lean[0],n:+o.lean[1]};const hit=LEAN.filter(l=>o.text.startsWith(l.t)&&prompt.startsWith(l.p)&&(l.p||l.t.length>7||o.text===l.t));return hit.find(l=>l.p)||hit[0]||null}
// How far a scale can go. It stops here, so that nobody’s ever too far gone to change.
export const EDGE=34,NEARLY=Math.round(EDGE*.9);
export const OPP={m:'s',s:'m',h:'w',w:'h',p:'d',d:'p'};
// Move a scale. When you’re known for one thing and you do the other, people notice, so it counts for more.
export function shift($,k,n){const v=of_($),[a,s]=SIDES[k],from=v[a]||0,turn=from*s<=-KNOWN?Math.ceil(n/2):0;let add=s*(n+turn);
  // In the second act a name is made more slowly, so that somebody who answers one way throughout gets to about nine tenths of the way by the end of it, and has the rest to earn
  if($.has?.('act2')&&!$.has('ac')){const P=v.part||={},f=(P[a]||0)+add*SLOW;add=Math.trunc(f);P[a]=f-add}
  const top=$.has?.('act2')&&!$.has('ac')?Math.max(NEARLY,Math.abs(from)):EDGE;v[a]=Math.max(-top,Math.min(top,from+add));(v.late||=[]).push([k,n]);if(v.late.length>12)v.late.shift();$.ui.sway?.(a,from,v[a],k);return v[a]-from}
// Which way you’ve been going, just recently
export const lately=S=>{const o={};for(const[k,n]of S.soul?.late||[])o[k]=(o[k]||0)+n;for(const k in o)o[k]-=o[OPP[k]]||0;const l=Object.entries(o).sort((a,b)=>b[1]-a[1])[0];return l&&l[1]>=4?l[0]:''};
// Somebody chose something. Each choice counts once, however often you make it.
export function weigh($,prompt,o,liked){const l=leanOf(prompt,o);if(!l)return;const v=of_($),id=l.k+l.n+(o.text.slice(0,28));if(v.did.some(d=>d[0]===id))return;const was=gifts($.S),name=title($.S);v.did.push([id,l.k,l.n,l.n>1?o.text:'',$.S.place]);shift($,l.k,l.n);
  const now=gifts($.S),got=now.filter(g=>!was.includes(g)),gone=was.filter(g=>!now.includes(g));if(got.length||gone.length){$.muster(false);for(const q of gone)$.ui.note?.(`You’ve lost ${q.n}. People aren’t so sure of you as they were`);for(const q of got)$.ui.note?.(`${q.n}. ${q.t}`)}
  const t=title($.S);if(t!==name)$.ui.note?.(t===NOBODY?'Nobody’s quite sure what to make of you now':`People have started to call you ${t}`);
  // The crew have opinions, but only about the ones that matter. Do enough that somebody can’t stand, and they’ll want a word.
  for(const c of $.S.crew)if(apart($.S,c)&&!(v.want||{})[c]&&!(v.had_||[]).includes(c)){(v.want||={})[c]=1;$.like(c,0);$.ui.note?.(`${CREW_NAME[c]} wants a word with you, aboard the ship`)}
  if(l.n>1){const say=[];for(const c of $.S.crew){const V=VALUES[c];if(!V)continue;const yes=V[0].includes(l.k),no=V[1].includes(l.k);if(!yes&&!no)continue;if(c!==liked)$.like(c,yes?1:-2);const w=(v.sore||={});if(no&&c!==liked){w[c]=(w[c]||0)+l.n;if(w[c]>=RIFT&&!v.want?.[c]&&!v.cool?.[c]){(v.want||={})[c]=1;$.ui.note?.(`${CREW_NAME[c]} wants a word with you, aboard the ship`)}}else if(yes){w[c]=Math.max(0,(w[c]||0)-l.n);if(v.cool?.[c])thaw($,c,l.n)}say.push([no&&c!==liked?0:1,c])}
    // One of them says so. Not the same one twice running, if somebody else can.
    say.sort((x,y)=>x[0]-y[0]||(x[1]===v.spoke)-(y[1]===v.spoke));const q=say[0];if(q&&BARK[q[1]]){v.spoke=q[1];$.ui.bark?.(q[1],$.next('bark-'+q[1]+q[0],BARK[q[1]][q[0]]))}}}
export const RIFT=6;const CREW_NAME={juno:'Juno',tomas:'Tomas',neve:'Neve',caldis:'Caldis',ledger:'Ledger',cass:'Cass',moru:'Moru'};
// Somebody who isn’t speaking to you gives you nothing that they’d give a friend. It wears off, if you let it.
export const chill=($,c,n=4)=>{(of_($).cool||={})[c]=n;$.muster(false);$.ui.note?.(`${CREW_NAME[c]} is keeping a distance. You’ve lost what ${c==='ledger'?'it gave':'you had'} from being close, for now`)};
export function thaw($,c,n){const w=of_($).cool;if(!w?.[c])return;w[c]-=n;if(w[c]<=0){delete w[c];$.muster(false);$.ui.note?.(`${CREW_NAME[c]} has come round`)}}
export const apart=(S,c)=>{const v=S.soul;return!!v&&!!VALUES[c]&&!S.flags?.has('rift-own-'+c)&&!S.flags?.has('rift-heard-'+c)&&[...VALUES[c][1]].some(k=>(v[SIDES[k][0]]||0)*SIDES[k][1]>=FAMOUS)};
export const cool=(S,c)=>!!S.soul?.cool?.[c];
// What they mutter as you walk away: [what they can’t stand, what they like]
const BARK={
  juno:[[['juno','I wouldn’t have done that.'],['juno','Clever. I never did trust clever.'],['juno','I’m not saying anything. I’m only walking.']],[['juno','Good.'],['juno','That’s what I’d have done. I’d have been ruder.'],['juno','All right. I’ll carry your bag.']]],
  tomas:[[['tomas','I do wish you hadn’t had to do that.'],['tomas','Oh, dear. I’ll put the kettle on, shall I?'],['tomas','I expect you had a reason. I’d like to hear it, some time.']],[['tomas','That was kindly done.'],['tomas','I’m going to write that one down.'],['tomas','I’d quite forgotten that people could just say it.']]],
  neve:[[['neve','That’s what the rules are for? Making somebody feel like that?'],['neve','You sounded like a form.'],['neve','I’m not cross. I’m walking over here, that’s all.']],[['neve','Did you see their face?'],['neve','That’s going in the top five. Definitely the top five.'],['neve','I’d have gone in through the roof. But that was good.']]],
  caldis:[[['caldis','You sounded exactly like my uncle. He’s a statue now. It suited him.'],['caldis','How very upright of us.'],['caldis','I shall need a drink, and somebody less correct to have it with.']],[['caldis','Oh, that was beautifully done.'],['caldis','I have known dukes who couldn’t have managed that.'],['caldis','Do it again. I wasn’t watching your hands.']]],
  ledger:[[['ledger','I have written that down. I have not written down that I approve.'],['ledger','That is not what happened. I was there.'],['ledger','I shall enter it under “Miscellaneous.” I am not happy about it.']],[['ledger','Correct.'],['ledger','That balances. Very few things do.'],['ledger','I have given you a tick. It is quite a large one.']]],
  cass:[[['cass','I don’t think we’re meant to do that, sir.'],['cass','I’d not have put that in the log. I’d not have known how to spell it.'],['cass','It’s not for me to say, sir. I’m just walking a bit loud.']],[['cass','Yes, sir. *That’s* how it goes, sir.'],['cass','I stood up straight. I didn’t mean to. It just happened.'],['cass','You said you would, and you did. That’s the whole book, that is.']]],
  moru:[[['moru','You are shutting a door. I am hearing it.'],['moru','Hm. They were cold, that one.'],['moru','I am not angry. I am heavy. It is different.']],[['moru','Ada is ringing. She is liking you.'],['moru','Good. There is always room.'],['moru','You are leaving it open behind you. I am seeing that.']]]};

// ---------- who you turned out to be ----------
const NAME={mhp:'The Open Door',mhd:'The Lamp in the Window',mwp:'The Kindly Rogue',mwd:'The Quiet Fixer',shp:'The One Who Stood in the Way',shd:'The Law of the Lanes',swp:'The Fox at the Gate',swd:'The Long Game'};
export const NOBODY='Nobody’s Quite Sure';
export const title=S=>{const v=S.soul||{},q=(a,b,c)=>(v[a]||0)>=KNOWN?b:(v[a]||0)<=-KNOWN?c:'',k=[q('mercy','m','s'),q('word','h','w'),q('heart','p','d')],n=k.filter(Boolean).length;
  if(n===3)return NAME[k.join('')];if(!n)return NOBODY;if(n===1)return{m:'The Soft Touch',s:'The Hard Stare',h:'The Straight Answer',w:'The Raised Eyebrow',p:'Everybody’s Friend',d:'The Steady Hand'}[k.find(Boolean)];
  const z=k.join('');return{mh:'The Kind Word',mw:'The Forgiving Liar',sh:'The Plain Speaker',sw:'The Cold Hand of Cards',mp:'The Big Table',md:'The Gentle Sergeant',sp:'The Watchdog',sd:'The Iron Captain',hp:'The Good Neighbor',hd:'The True Record',wp:'The Friend in Low Places',wd:'The Careful Captain'}[z]};
export function portrait(S){const v=S.soul||{},n=a=>(v[a]||0)>=KNOWN?1:(v[a]||0)<=-KNOWN?-1:0,o=[];
  o.push([`You did what was right, and you let people see it cost something. Nobody ever had to guess where the line was.`,`Some days you forgave people, and some days you didn’t. You remember all of the days.`,`You let people off. Not all of them deserved it. Most of them have been trying to, ever since.`][n('mercy')+1]);
  o.push([`You didn’t always tell the truth. You did always know what it was, and who’d be hurt by it, and what time they’d be along.`,`You told the truth when you could, and you told a good story when you couldn’t.`,`You told people the truth. You told it to their faces, and then you stayed in the room.`][n('word')+1]);
  o.push([`You had a job to do, and you did it, when it was dull, and when it was dark, and when nobody was ever going to check.`,`You kept your post, except when somebody was crying. It seemed to work out.`,`There was always a rule, and there was always somebody standing behind it, looking cold. You always saw them first.`][n('heart')+1]);return o}

// ---------- what they whisper when you walk in ----------
const HEARD={
  kestrel:{m:'“That’s them. They let the man go. He sent a card.”',s:'“That’s them. Tuck your shirt in.”',h:'“Ask that one. That one’ll tell you, even if you’d rather not.”',w:'“Count the spoons,” says somebody, quite fondly.',p:'“That’s the one who carried old Bram down the stairs.”',d:'“That’s the one who wouldn’t open the letter.”'},
  prom:{m:'Behind a fan: “My dear, they spared somebody. On purpose.”',s:'Behind a fan: “Don’t catch their eye. They’ll make you fold something.”',h:'Behind a fan: “They say whatever they’re thinking. Isn’t it ghastly? Ask them about my hat.”',w:'Behind a fan: “They say they once sold a man his own boots.”',p:'A steward winks at you. It goes all the way down the line, from tray to tray.',d:'Behind a fan: “A courier, darling. They actually deliver things.”'},
  moot:{m:'“That’s the soft one,” somebody says. Somebody else says, “Good. We’ve had plenty of the other sort.”',s:'Two people have stopped arguing. They’ve remembered that they were about to go anyway.',h:'“If that one says it’ll rain, get your washing in.”',w:'“Watch that one’s hands,” says somebody’s gran. “I like that one.”',p:'Somebody’s already put another chair out. It’s got a cushion on it.',d:'“They said Thursday, and it was Thursday.”'},
  thing:{m:'“That’s them that let the raider keep his boots.” There’s some nodding. It’s cold out.',s:'“That’s them.” It goes quiet. Somebody hands back a hammer.',h:'“They’ll tell you to your face, that one.” On Tern, that’s about the nicest thing that there is.',w:'“They play threes,” somebody whispers. “Don’t.”',p:'“They gave their mittens away. At thirty below.”',d:'Every hat in the room comes off. Then they all remember they don’t do that here, and put them on again.'},
  stair:{m:'“Is that the one who forgives people?” says somebody in a bed. “Send them over. I’ve got a list.”',s:'“That’s the captain,” says a small boy. “They made a pirate cry.”',h:'“You can ask that one if you’re dying,” says an old lady. “They’ll say.”',w:'Brother Cuddy has hidden the biscuits. He’s hidden them where you’d find them.',p:'“That’s them,” says somebody. “That’s them that sat up.”',d:'“They’ve got the watch,” somebody says. You can hear a whole ward turn over and go to sleep.'},
  long:{m:'“They’re the one who lets people off,” somebody says. A man with a bag that isn’t his puts it down, and goes a bit pink.',s:'The queue’s got a lot straighter.',h:'“Ask *them* if there’s any air. They’ll tell us.” Forty people turn round.',w:'“Never play cards with that one,” says a guard. “My cousin did. He works on a farm now. He’s never been happier.”',p:'A little girl’s waving at you. Then her mother is. Then it’s most of the street.',d:'Somebody salutes. They haven’t got a uniform on. They’ve got a mop.'},
  union:{m:'It’s got here first. “Are you the ones who don’t shoot?” says a boy in a baseball hat. “Cool.”',s:'“They look tough,” somebody says. “Good. We could use tough.”',h:'“My cousin at the harbor says you don’t sugarcoat it.” She takes her hat off. “So. How bad?”',w:'“Heard you’re slippery,” says a cabdriver. In Chicago, it’s a compliment.',p:'“Sit, sit,” says somebody. “You’re the ones that eat with people.”',d:'“They came all this way to answer a letter,” somebody’s saying. “A letter! Who does that?”'}};
const TURN={m:'“That’s not the one that I heard about,” somebody says. “The one that I heard about wasn’t nice.”',s:'“I thought you said they were soft,” somebody whispers. “They were,” somebody else whispers.',h:'“They’ve stopped fibbing,” somebody says. “I know. It’s unsettling.”',w:'“I’d have sworn that one couldn’t lie,” somebody says. “I’d have sworn it on my mother.”',p:'“They used to be all rules,” somebody’s saying. “Now they’re all soup.”',d:'“Used to be that you could talk that one round,” somebody says. “I’d not try it today.”'};
export function overheard($,place){const v=of_($),t=top($,KNOWN);if(!t)return null;const was=v.was;v.was=t;if(was&&was!==t&&(v.turned||'')!==t){v.turned=t;return TURN[t]}const h=HEARD[place];if(!h)return null;(v.heard||=[]);if(v.heard.includes(place))return null;v.heard.push(place);return h[t]}

// For the character page: what being known for it does, in talk and in a fight
export const EFFECT={m:'Persuasion comes easier, and threats come harder. In a fight, the last one standing gives up.',s:'Threats come easier, and Persuasion comes harder. In a bigger fight, one of them loses their nerve and goes.',h:'People believe you, so Persuasion comes easier. Your first lies will, too. In a fight, they shoot worse.',w:'They’re watching for it, so Persuasion and lies come harder. In a fight, you’re faster than they are.',p:'People tell you things, so Insight comes easier, and threats come harder. Before a fight, somebody’s left you what you need.',d:'Threats carry weight, coming from you. In a fight, you’re in your place first.'};

// ---------- what it does in a fight ----------
// Only people have heard of you. Machines haven’t, and nor has anything in the dark.
const NERVE={
  m:['They’ve heard you take prisoners. The last one standing won’t fight to the end.','“You can stop whenever you like,” you tell them. One or two of them are thinking about it.','They know there’ll be a blanket afterward. It’s hard to be brave about a blanket.'],
  s:['One of them has heard of you. He’s remembered something that he left on the stove.','You look at them. There’s one fewer than there was.','Somebody at the back says, “Not them,” and there’s the sound of boots, going away.'],
  h:['You’ve told them what’s going to happen. They know you don’t say it unless it’s so. Their hands aren’t steady.','They believe you. You can see them wishing that they didn’t.','“They always say,” one of them’s muttering, “and then it always does.”'],
  w:['They’re all watching the wrong door. You go first.','Somebody told them you’d be coming by the stairs. It was you.','They’re so sure it’s a trick that nobody wants to move first.'],
  p:['Somebody’s been here before you. There’s a flask, and a clean bandage, and a note. “From all of us.”','There’s a hand on your sleeve, and something hot in a cup, and then there’s nobody there.','They’ve left the lamp on for you. They’ve left some other things as well.'],
  d:['You’re all standing where you’re meant to be, before they’ve even drawn.','Nobody has to say it. Everybody knows their place. You go first.','“Posts,” says somebody, and it’s done.'],
  x:['They’ve heard three different things about you. They can’t decide which one to get ready for.','Nobody knows what you’ll do. You can see them trying to guess.']};
export function nerve($){const v=$.S.soul;if(!v)return null;const t=top($,KNOWN)||((v.did?.length||0)>=18&&gifts($.S).includes(HARD)?'x':'');return t?{k:t,big:t!=='x'&&at($,t)>=FAMOUS,say:$.next('nerve-'+t,NERVE[t])}:null}
