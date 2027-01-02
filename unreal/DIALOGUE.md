# The conversation screen

What Kevin signed off is in the design, "The Spare Berth: conversations in Unreal" (ask him for the link, or for pictures). This says how to build it. Build it as one widget, `USpareTalk`, that listens to `USpareStory::OnMessageNative`. Keep `ASpareHUD`, the plain test screen, behind a key.

The idea: you carry the mail. Names come on parcel labels. Dice come back with a postmark.

## Numbers

Drawn at 1600 by 900. At 1080p multiply by 1.2, and let UMG's DPI scaling do the rest. Everything hangs off the bottom left: 88 in, 84 up. Nothing's centered, and there's no box: only a fade to near-black (`#03080B`, 94% at the bottom, 0 at 520 high; 640 to 700 when there are choices).

| Part | Font | Size | Color |
| --- | --- | --- | --- |
| What's said | Saira Semi Condensed 500 | 37, line height 1.36, no wider than 900 | `#F3F6F4` |
| The narrator | Saira Semi Condensed 400 | 35 | `#D9E5E2`, under a short line 74 by 4 in `#ECE3CF` |
| The question over the choices | Saira Semi Condensed 400 | 30 | `#CFDCDA` |
| A choice | Saira Semi Condensed 500 (600 when picked out) | 30 | see below |
| Names, numbers, skills | Chakra Petch 700 | 25, 24, 20 | see below |

Both fonts are in `assets/font` and are SIL OFL.

**The label.** 46 high. Paper `#ECE3CF`, ink `#14191C`. The two left corners are cut off at 14. Then a round hole 11 across, a stripe 7 wide and the full height, and the name. The stripe is the only place a person's color shows: juno `#E0662F`, tomas `#C98A12`, neve `#D8344A`, caldis `#3F6FD1`, ledger `#2F8F57`, cass `#1F8EA3`, moru `#8A55B8`, sable `#B9322B`, you `#14191C`, anybody else `#7D8A90`. When `radio` is true, add the little sound-wave mark and "by radio" after the name.

**A choice.** At least 64 high, 1010 wide, 8 apart, with the label's cut corners. Waiting: `#1A343E` at 82%, white words. Picked out: paper, with ink words, 600 weight. Left: its number. Right, when there's a roll: the skill, with who's rolling under it, and the chance in a box. Right, when `tag` is set: the tag, in `#FFC56E`.

**The postmark.** 270 across, two rings, four wavy lines to the right. The skill goes round the top, the total goes in the middle, and the verdict round the bottom: DELIVERED (`#8FF0E2`, tilted -11 degrees) or RETURN TO SENDER (`#FF8A6E`, +9 degrees). Beside it, what you tried, and the sum in words: "You rolled 11 and added 6. You needed 14." Two pictures with the words baked in, and live text for the skill and the number, is easiest.

## Which message does what

- `line`: `name` null means the narrator. `*Stars*` are italics. Answer `{}` on Space, Enter, click or A.
- The narrator's lines carry `how`. Decided on 2 January 2027: act out what can be seen, and keep a narrator for the rest.
  - `how: "act"`: somebody does something you could watch (“She folds it in half.”). Stage it: play the movement on whoever the line's about, hold for about as long as the line would take to read, and don't show or speak the words. If you haven't got a movement for it yet, show the line as before. Nothing's lost that way.
  - `how: "tell"`: a narrator says it, over the picture, in the same box with no name. About eleven in twelve of the narrator's lines are this sort: what something's like, what somebody's thinking, what the place has been through.
  - It's a first guess, made by `core/narrate.js`, and it's careful: when in doubt it says `tell`. When you find one it's got wrong, tell me how the line starts and I'll put it in the list there (`FIX`).
- The options in a `choice` can carry a `note`: small print under the option's own words.
- `choice`: `text` is the question, `note` goes under it. Answer with `index`.
- The chance: use `chance`, from 0 to 1. Don't work it out yourself. When `advantage` is 1, put "with an edge" after who's rolling; when it's -1, put "the hard way".
- `rolled` comes just after you answer a choice that had a roll. The result's already settled by then: the throw only shows it. Hold the next `line` until the player moves on.
- `effect` of kind `reel`: put all of this away first.

## How it moves

- The camera cuts first. The words come 0.1 seconds later, and fade in over 0.15, all at once. No typing.
- Don't let a choice be picked for the first third of a second.
- Hold Space to run through lines. Running stops at a choice.
- L opens everything said so far.
- With reduced motion on: no shake, no scaling, only the fades.

## The throw

Kevin asked for this one, so get it right. Boards 7 and 10 of the design show it. `unreal/Reference/throw.js` has all of the sums (where the die is, which way up, when things appear) in plain JavaScript, and the browser game already does it: `game/throw.js` and `rolled` in `game/talk.js`.

1. **Waiting.** The ring's there, in paper color, with the skill round the top and "NEEDS 14" round the bottom. No wavy lines yet. A paper-colored d20 sits to the right of the ring, rocking a little. The button says "Throw it".
2. **Rolling, 0.95 s.** It rolls left into the middle of the ring, without slipping (it turns as far as it travels), easing out, with three small bounces. The four wavy lines are its track: they appear behind it.
3. **Landed, 0.3 s.** It stops with `dice[0]` facing you, the right way up.
4. **The bonus, 0.28 s.** "+6" (`bonus`) flies into the ring, in `#FFC56E`. The die turns into its own printed outline, a hexagon, with `total` inside it. Leave this step out when `bonus` is 0.
5. **Stamped, 0.3 s later.** The color, the tilt and the verdict all arrive at once, over 0.16 s, from 1.3 times the size, with a thump and a small shake.

Two numbers in `dice` means two smaller dice, the second 0.18 s behind. Both rest for 0.3 s. Then the one that didn't count fades out, and the other moves to the middle and grows.

- Use a real mesh with a real material, lit with the rest of the widget (a small scene capture will do), or draw it flat. Opposite faces add up to 21. 6 and 9 have a dot after them. Don't simulate it: start from the end, and work backward, so that it always lands on the right face.
- Pressing again while it's moving jumps to the stamp. Pressing after that goes on.
- A setting: I throw them (the default), Throw them for me, Just tell me. Reduced motion goes straight to the stamp.
- A natural 20 or 1 doesn't change what happens in a conversation: the total's what counts. A 20 does get them a stamp, and a `note` will say so.
- When `chance` is 1, write "sure" in the box instead of 100%. `rolled` then has `sure` set: no throw and no postmark, only the words.
- When `help` isn't null, put "with Moru's help" after who's rolling.

### Stamps

Send `{"t":"stamps","on":true}` once this is built. After a throw that failed, `again` may come, with `stamps` (1 to 3). Put one button under the sum: a small perforated stamp in paper color with a duck on it, and "Put a stamp on it, and send it again (2 left)". Pressing it answers `{"yes":true}`, and another `rolled` follows, with `again` set. Going on answers `{}`. On the second throw, the stamp sits at the top right of the ring, a little crooked, so that the postmark lands across its corner.
- Sounds: a wooden rattle that slows down, one knock as it stops, and a rubber stamp.

## For everybody

- Words at 100, 125 and 150%. 100% is the size in the table, which Kevin has approved. The column grows to 1130 at the top size.
- An option for lines to go on by themselves: 1.5 seconds plus 0.055 a letter.
- Every color pair here passes 4.5 to 1. Keep it that way. Passed and failed must never differ by color alone.
- Keep whoever's talking in the right-hand half of the picture, face clear of the words. At 150% push them further right.

## Done when

Play from a new game to the end of the first fight with the mouse, then with the keyboard, then with a gamepad. Nothing's cut off at 1280 by 720 or at 3440 by 1440, and Kevin has read every line without leaning in.
