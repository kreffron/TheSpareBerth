# The level-up screen

*Changed in version 1.67. Three things are different from before:*

1. *Talents and habits are gone. In their place are **skill trees**, at the even levels.*
2. ***Skill points** are new, at the odd levels.*
3. ***Paths** are now subclasses: three for each class where there were two, chosen once at level 3 and locked, growing at 7, 11, 15 and 19 where it was 7, 13 and 19.*

*Knacks, ability points, techniques, powers and the level-20 choice are as they were.*

Nothing about levelling is decided in Unreal. The story library sends one `levelup` message, and Unreal draws it and sends back what was chosen. `core/PROTOCOL.md` has the exact fields, under “Levelling up”.

## What a level gives

| Level | The player chooses | Comes by itself |
| --- | --- | --- |
| 2 | A tree step. A knack | |
| 3 | **A path.** Skill points. A technique* | |
| 4 | A tree step. Two ability points | |
| 5 | Skill points | |
| 6 | A tree step. A technique* | |
| 7 | Two ability points. Skill points | The path grows |
| 8 | A tree step | |
| 9 | Skill points | |
| 10 | A tree step. Two ability points. A knack. A technique* | |
| 11 | Skill points | The path grows |
| 12 | A tree step | |
| 13 | Two ability points. Skill points | |
| 14 | A tree step. A technique* | |
| 15 | Skill points | The path grows |
| 16 | A tree step. Two ability points. A knack | |
| 17 | Skill points | |
| 18 | A tree step. A technique* | |
| 19 | Two ability points. Skill points | The path grows |
| 20 | A tree step. The last choice | |

*Six classes choose a technique at these levels. Fieldtechs and Adepts have powers, and choose which ones they carry whenever they can carry more. Every level also gives hit points, and each class has things it simply gains (`gains` in the message).

## Paths

A path is a subclass. It says what kind of Vanguard or Keeper this is.

- **Three for each class**, 24 in all. `Content/Data/classes.json` has their names and what each gives on the day it's chosen. `Content/Data/paths.json` has what each brings later.
- **Chosen at level 3, and locked.** The `path` question says `locked: true`. Say so on the screen before the player confirms. There is no way to change it afterwards short of starting the character again.
- **The choice shows the future.** Each of the three comes with `grows`: four entries, for levels 7, 11, 15 and 19, each with a name and a sentence. Draw all four under the path, so the player can see where it leads before choosing.
- **Growth is not a choice.** At 7, 11, 15 and 19 the sheet's `grown` field says what arrived. Show it as news at the top of the level screen.
- **Paths and trees share nothing.** A path never gives a tree step.

### How to draw the choice

Three cards side by side. On each: the path's name, its sentence, and then a short ladder of four rungs marked 7, 11, 15, 19 with the name and sentence of each. Confirm asks once: “This is for good.”

## Trees

- Every class has **three trees of five steps**. A step needs the one above it.
- **Ten points** by level 20, so two trees can be finished and no more.
- The fifth step of each tree is its **mastery**. Draw it bigger, or with a double border.
- The data: `Content/Data/trees.json` (24 trees), `tree_steps.json` (every step, with `kind`: talent, habit or mastery) and `levels.json`.

### How to draw a tree

Three columns side by side on a wide screen, one under another on a narrow one. Each column: the tree's symbol, name and one line of what it's for, then five boxes joined by a short line.

| `state` | Looks like | Can be pressed |
| --- | --- | --- |
| `have` | Gold border, lit symbol, the word “Learned” | No |
| `open` | Cyan border, “Open” | Yes, while there are steps left to take |
| `shut` | Dim, “Not yet” | No |
| chosen this level | Gold, filled, “Chosen” | Yes: pressing it takes it back |

Every box shows the symbol, the name and the full sentence of what it does. Don't hide the sentence behind a hover: on a controller or a phone there isn't one.

### Symbols

`unreal/Icons/trees/` has a white 256-pixel PNG, and the SVG it came from, for each of the 24 trees and 54 steps. The file name is the `id`. They are from game-icons.net (CC BY 3.0), which the credits already name. Tint them in the widget; don't bake color in.

## Skill points

- At every odd level from 3 to 19: **2 points, plus half the Intelligence modifier, rounded up**, if the modifier is above 0. Int 8 to 11 gives 2, 12 to 15 gives 3, 16 to 19 gives 4, 20 gives 5.
- A point is **+1 to one skill**, for good. No skill can hold more than **5** from points.
- Draw sixteen rows: the skill's name, what it's for, its bonus now, and a minus and a plus. The minus only takes back points put in at this level. Show how many are left.
- The best of the four people present makes each roll, so the numbers to show beside a check haven't changed: they already include points.

## Who does the choosing

Kevin's rule: **the player levels everybody, unless they say otherwise, and they're asked every time.**

- The message carries a sheet for the captain and one for each of the three people with them. Show them one after another: the captain first.
- Every sheet opens with **nothing chosen**. That is the default, for the captain and for the crew alike.
- Every sheet has a second button beside Continue: **“Choose for me”** on the captain's, **“Let Juno choose”** on Juno's. Pressing it takes every `suggest` on that sheet, which is the same as sending no choices for that person.
- It is offered again on every sheet at every level. It is never a setting that sticks.
- After any sheet that was done by the button, show a short card of what was chosen (`suggest` has it).
- **Somebody who was aboard** when the level came isn't asked then. The first time they're taken ashore, their missed levels arrive one message at a time (`late: true`), oldest first, and each is a sheet like any other, with the same button.

## Retraining

The browser game lets the player take back tree steps and skill points under Character, at any time outside a fight. Paths can't be changed there. There is no message for this yet. When the Character screen is built in Unreal, ask for one: it will be added to `core/` and documented in the protocol.

## Checking it

`tests/levelup.test.js` plays every class from level 2 to 20 through these messages, with and without answers. `tests/trees.test.js` checks every tree and every mastery.
