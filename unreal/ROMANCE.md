# Romance and the two evenings: a staging sheet

Made by `tools/romance.mjs` from `rules/romance.js`. Don't edit it by hand: change the rules and make it again. The words themselves are in `docs/SCRIPT.md`.

There are twenty scenes for five people (Juno, Neve, Caldis, Cass and Moru: four steps each), and one evening each for Tomas and Ledger, which is friendship and isn't a smaller thing. Nothing is ever more than a kiss. After that, somebody shuts the door. The game is rated T, so keep it there.

## How a scene arrives

1. You come home to the ship. If somebody's ready, the core sends a `choice`: they're at the top of the ramp, and it looks as if it's you that's being waited for. Two answers: `stop` and `later`. Put them at the top of the ramp, doing what the label says (“Juno, with two mugs”), before the choice shows.
2. `later`: they go back to their usual place aboard, with the same label over them, and they won't come to the ramp again until you've been away twice more. Walking up to them starts the scene.
3. `stop`, or walking up to them: the core sends `effect` with `kind: "private"` and `with`: their id. Everybody else leaves the room, or the two of you go where the scene says. The lines come next, then one `choice`, then the lines of the answer.
4. If the answer was the door, the core sends `effect` `fade`: go to black, hold about two seconds, and come back on the morning.
5. `effect` `private` with `with: null` ends it. Put everybody back.

Only one person comes to the ramp in one homecoming. Once there's somebody you're close to, only that one comes looking. Nobody makes the first move until they trust you. If you're together with one and say yes to another, the first has something to say about it, and it's in the script.

## What each answer means

| id | What it is |
|---|---|
| `far` | as far as this step goes |
| `some` | a little closer |
| `hold` | leave it where it is |
| `door` | the door shuts (fade) |
| `vow` | a promise, and no more |
| `back` | no, or not any more |

Not every scene has every answer. The fourth step is the night before Secunda: `door` and `vow` are both “together”, and only `door` fades.

## Staging, scene by scene

For each: what has to be true first, what you can see when it opens (this is the narrator's opening, and it's the set), how many lines there are, and the answers. Where a line has no speaker, `line` carries `how`: act it out if it says `act`.


### Juno

**1. Juno, with two mugs.** Needs: any time in Act 2; Friend or better; two homecomings since the last one.
- Opens on: She’s got two mugs, and she’s pushed one of them along the bench with her elbow, so that it won’t look like anything. It’s got your sugar in it.
- 5 lines before the question, 3 of them without a speaker. The question: “She’s looking at the wall. It’s quite a good wall.”
- `far`: "I start with you as well." (4 lines after)
- `some`: "It’s got my sugar in it." (2 lines after)
- `back`: "That’s a good habit, in a pilot." (2 lines after)

**2. Juno, holding your coat.** Needs: one world finished; Trusted or better; step 1 gone at least a little; two homecomings since the last one.
- Opens on: It’s at the far end of the dock, and it’s still warm from the engines. You can see all of the sky from it. She’s brought a flask and a blanket, and she puts the blanket down between you, like somebody marking a border.
- 4 lines before the question, 1 of them without a speaker. The question: “She’s squared off the corners of the blanket.”
- `far`: Fold up the blanket. (5 lines after)
- `some`: Put your hand down on the blanket, palm up. (2 lines after)
- `hold`: "Be as slow as you like. I like the wall." (2 lines after)
- `back`: "I’d sooner we stayed as we were." (3 lines after)

**3. Juno, still in her helmet.** Needs: two worlds finished; Trusted or better; step 2 gone at least a little; two homecomings since the last one.
- Opens on: She’s shouting before she’s got the helmet off. She throws the helmet at the bunk. It bounces.
- 4 lines before the question, 2 of them without a speaker. The question: “She’s shaking. She’d be furious if you said so.”
- `far`: "You’re right. Next time I’ll go to the nearest." (5 lines after)
- `some`: "I’m not promising you that." (3 lines after)
- `back`: "Then we’d better not do this at all." (4 lines after)

**4. Juno, on your doormat.** Needs: Brendan’s Rest finished; Trusted or better; step 3 gone well; two homecomings since the last one.
- Opens on: She’s standing in your doorway, in her socks. She’s never once come in further than the mat.
- 3 lines before the question, 1 of them without a speaker. The question: “The mat says MIND THE STEP. She’s minding it.”
- `hold`: Sit down on the mat with her, and listen to the frame. (2 lines after)
- `door`: "Shut the door. You’re letting the warm out." (4 lines after, then the fade)
- `vow`: Give her the spare key. "For after." (4 lines after)
- `back`: "We ought to stop this, before it gets any harder." (2 lines after)


### Neve

**1. Neve, upside down.** Needs: any time in Act 2; Friend or better; two homecomings since the last one.
- Opens on: She’s hanging by her knees from the cargo rail. She’s been there for some time, and her face has gone the same color as her hair.
- 4 lines before the question, 1 of them without a speaker. The question: “She’s turning round, very slowly, on one knee.”
- `far`: Hang upside down next to her. (5 lines after)
- `some`: "I like the loud." (2 lines after)
- `back`: "I think you’re just pleased to see people." (3 lines after)

**2. Neve, with her boots on.** Needs: one world finished; Trusted or better; step 1 gone at least a little; two homecomings since the last one.
- Opens on: So you go for a walk. You walk along the dock, and she walks along the top of things next to it. She’s bought something hot in a bit of paper, and neither of you can work out what it is. She’s stopped chewing.
- 5 lines before the question, 2 of them without a speaker. The question: “She’s looking past you, at the way out, and then not at it.”
- `far`: Move out of the way. (4 lines after)
- `some`: Stay exactly where you are. (2 lines after)
- `hold`: "How are the sums doing now?" (2 lines after)
- `back`: "I think we’re better at being friends." (3 lines after)

**3. Neve, and a bag by the door.** Needs: two worlds finished; Trusted or better; step 2 gone at least a little; two homecomings since the last one.
- Opens on: There’s a bag by her door. It’s done up.
- 3 lines before the question, 1 of them without a speaker. The question: “It isn’t a big bag. It’s all that she’s got.”
- `far`: Go and pack one of your own. Put it down next to hers. (5 lines after)
- `some`: "Leave it there. It can just be a bag by a door." (3 lines after)
- `back`: "I don’t want to be something that you have to pack for." (3 lines after)

**4. Neve, with a pillow.** Needs: Brendan’s Rest finished; Trusted or better; step 3 gone well; two homecomings since the last one.
- Opens on: She’s brought her own pillow. She’s holding it in front of her, like a tray.
- 3 lines before the question, 1 of them without a speaker. The question: “She’s seen that there’s a bolt on your side.”
- `hold`: "Bring it in. You can have the bunk. I’ll have the floor." (1 lines after)
- `door`: Show her how the bolt works. Leave it to her. (3 lines after, then the fade)
- `vow`: "Then that’s where I’ll be. Every time." (4 lines after)
- `back`: "Not tonight. And I think, not after, either." (2 lines after)


### Caldis

**1. Caldis, and a table for two.** Needs: any time in Act 2; Friend or better; two homecomings since the last one.
- Opens on: He’s laid the end of the galley table. There’s a cloth on it. It’s a clean bandage, but he’s ironed it.
- 4 lines before the question, 1 of them without a speaker. The question: “He’s straightening a spoon that’s straight.”
- `far`: Sit down. "So what do you do when you mean it?" (3 lines after)
- `some`: "I did notice. I thought that you had a toothache." (2 lines after)
- `back`: "You don’t have to be charming with me. That’s all that is." (3 lines after)

**2. Caldis, who’s borrowed a balcony.** Needs: one world finished; Trusted or better; step 1 gone at least a little; two homecomings since the last one.
- Opens on: He’s borrowed a balcony, and he won’t say whose. There’s a band playing, a good way off, for somebody else’s party. He’s taken off the glove, and put it in his pocket. He doesn’t seem to know what to do with the hand.
- 4 lines before the question, 2 of them without a speaker. The question: “The band’s got to the end of something. It starts on something else.”
- `far`: Take the hand. Don’t dance. (3 lines after)
- `some`: Dance. Badly. (2 lines after)
- `hold`: "Tell me about the man who came in twice a week." (2 lines after)
- `back`: "I’d only tread on you. Let’s just listen." (3 lines after)

**3. Caldis, not being funny.** Needs: two worlds finished; Trusted or better; step 2 gone at least a little; two homecomings since the last one.
- Opens on: I told you on Sunday that I’d slept well. I hadn’t. I’d been up all night, walking about.
- 3 lines before the question, 0 of them without a speaker. The question: “He’s standing quite still, for him.”
- `far`: "Then tell me one true thing a day. That’s the rent." (3 lines after)
- `some`: "I knew. I was waiting to see whether you’d say." (2 lines after)
- `back`: "I can’t be with somebody that I have to check." (2 lines after)

**4. Caldis, lost for words.** Needs: Brendan’s Rest finished; Trusted or better; step 3 gone well; two homecomings since the last one.
- Opens on: I’d got something exquisite ready. I worked on it all through dinner. It had a *moon* in it.
- 3 lines before the question, 0 of them without a speaker. The question: “He has his hand flat on the door frame, as if the ship might move.”
- `hold`: "Tell me the one with the moon in it." (1 lines after)
- `door`: "It’s the best thing you’ve ever said. Come in." (2 lines after, then the fade)
- `vow`: "Say one more thing that’s underneath." (3 lines after)
- `back`: "I can’t. I’m sorry. Not any more." (2 lines after)


### Cass

**1. Cass, about to knock.** Needs: any time in Act 2; Friend or better; two homecomings since the last one.
- Opens on: He has his hand up to knock. He’s had it there for some time. He’s been leaning on the door, and it’s left a mark on his forehead.
- 4 lines before the question, 1 of them without a speaker. The question: “He’s at attention. His ears aren’t.”
- `far`: "You ask them if they’d like to stand the watch with you." (2 lines after)
- `some`: "What does the board think about it?" (2 lines after)
- `back`: "You put it in the log, and you get over it. It happens to everybody, on a small ship." (2 lines after)

**2. Cass, in his good uniform.** Needs: one world finished; Trusted or better; step 1 gone at least a little; two homecomings since the last one.
- Opens on: He’s had the creases in for so long that they’ve gone white. You’ve had food. You’ve been on a roof. You’re on number six, which is "Silence, companionable, ten minutes."
- 4 lines before the question, 2 of them without a speaker. The question: “He’s got the list on his knee. Some of it’s been underlined.”
- `far`: "What’s number seven?" (6 lines after)
- `some`: Take the list off him. Hold his hand instead. (2 lines after)
- `hold`: "Let’s do number six again." (2 lines after)
- `back`: "Cass. I think I’d sooner be your friend." (4 lines after)

**3. Cass, with a form.** Needs: two worlds finished; Trusted or better; step 2 gone at least a little; two homecomings since the last one.
- Opens on: You’ve never seen him look at a form as though he’d like to hit it.
- 3 lines before the question, 1 of them without a speaker. The question: “It’s in triplicate. He’s filled in all three.”
- `far`: "We aren’t the Patrol, Cass. Under ’Commanding Officer’, put ’Nobody.’" (4 lines after)
- `some`: Tear it up. (4 lines after)
- `back`: "Section Four’s got a point." (3 lines after)

**4. Cass, off duty.** Needs: Brendan’s Rest finished; Trusted or better; step 3 gone well; two homecomings since the last one.
- Opens on: He’s got his cap in his hands. He’s turning it round by the brim.
- 3 lines before the question, 1 of them without a speaker. The question: “There’s a hook on the inside of your door.”
- `hold`: "Then come and not be on duty in here for a bit." (1 lines after)
- `door`: "Hang it up." (3 lines after, then the fade)
- `vow`: "What would you be doing now, if you were on?" (3 lines after)
- `back`: "Go and get some sleep, Patrolman." (2 lines after)


### Moru

**1. Moru, and a needle with no thread in it.** Needs: any time in Act 2; Friend or better; two homecomings since the last one.
- Opens on: She’s sewing. There isn’t any thread in the needle. She looks at it, and she looks at you, and she puts it down.
- 4 lines before the question, 1 of them without a speaker. The question: “All of the bells on her sleeves have gone quiet, to hear.”
- `far`: Sit down next to her. "I’ve been walking louder." (2 lines after)
- `some`: "They squeak. I’ll get them seen to." (1 lines after)
- `back`: "I’m glad that somebody’s listening for them." (2 lines after)

**2. Moru, who’d like to look at some water.** Needs: one world finished; Trusted or better; step 1 gone at least a little; two homecomings since the last one.
- Opens on: It’s a long way down to it. She takes the stairs one at a time, and people move their chairs for her. She gets you each a cup of something that smokes.
- 4 lines before the question, 1 of them without a speaker. The question: “Her cup’s about the size of your hat.”
- `far`: "Nobody’s shut it." (4 lines after)
- `some`: Put your hand in hers. (2 lines after)
- `hold`: "What was his name?" (2 lines after)
- `back`: "I’d like to come in and sit down. I don’t think I’d like to stay." (3 lines after)

**3. Moru, counting something.** Needs: two worlds finished; Trusted or better; step 2 gone at least a little; two homecomings since the last one.
- Opens on: She says it the way that you’d tell somebody it was raining.
- 3 lines before the question, 1 of them without a speaker. The question: “She’s weighing an empty bell in her hand. It hasn’t got a tongue in it yet.”
- `far`: "What’ll it sound like?" (3 lines after)
- `some`: "Then we’d better not waste Tuesday." (4 lines after)
- `back`: "I can’t do that to you." (2 lines after)

**4. Moru, and a very small door.** Needs: Brendan’s Rest finished; Trusted or better; step 3 gone well; two homecomings since the last one.
- Opens on: She’s come to your cabin. She can’t get into it. You both have a look at the door.
- 4 lines before the question, 1 of them without a speaker. The question: “She’s got her blanket with her. It’s about the size of a sail.”
- `hold`: Sit on your side of the door. She sits on hers. (1 lines after)
- `door`: Bring your own blanket out to her. (3 lines after, then the fade)
- `vow`: Put your hand on the door frame. She’ll know what that means. (3 lines after)
- `back`: "I think that the door’s telling us something." (3 lines after)


### The two evenings

**Tomas: Tomas, with a pie and no occasion.** Needs: one world finished; Trusted or better. It happens once.
- Opens on: He’s cut it into eight, and there are two of you.
- 4 lines before the question: “He’s given you the piece with the pastry leaf on.”
- `point`: "It’s me. I’m pointing it out." (3 lines after)
- `pencil`: "What would you have wanted him to do?" (3 lines after)
- `eat`: Have a second piece. (2 lines after)

**Ledger: Ledger, standing in the wrong place.** Needs: one world finished; Trusted or better. It happens once.
- Opens on: He’s standing in the corridor, outside your cabin. He isn’t counting anything.
- 4 lines before the question: “He’s taken the hat off. He only does that for serious things.”
- `friend`: "The word’s ’friend.’ There’s no paperwork." (6 lines after)
- `blank`: "Make a new page. Leave the heading blank." (3 lines after)
- `stand`: Go out, and stand next to him. (2 lines after)


## What it comes to

22 scenes and about 300 lines. Each needs: a two-shot that holds while they talk, a close shot for the answer, and nobody else in frame. None of it has been staged or seen in Unreal yet.

