# The screens, as one family

*Written for version 1.67. Only the conversation screen has a drawn design (the dialogue canvas). This page fixes the rules the other screens share, and what each one has to hold, so that none of them is built as a one-off. Kevin can ask for any of these to be drawn the same way the conversation screen was.*

Nothing here decides what the game does. Every screen shows a message from the story library and sends back an answer. `core/PROTOCOL.md` has the fields.

## Rules every screen keeps

1. **A controller first.** Every screen works with a stick, two shoulder buttons, confirm and back. A mouse and a finger are extras. There is always exactly one thing in focus, and it's obvious which.
2. **A television at three meters.** Body text is never smaller than 28 pixels at 1080p, and never set in the thin weight. A button is never shorter than 64 pixels.
3. **The safe area.** Nothing that matters sits in the outer 5% of the screen.
4. **The same three typefaces as the conversation screen:** Chakra Petch for names and buttons, Saira Semi Condensed for reading, and nothing else.
5. **The same colors.** Gold means yours or chosen. Cyan means you can press it. Green means it came for nothing. Red means it will cost you. Dim means not yet.
6. **The sentence is always on the screen.** Whatever a thing does is written under its name. Nothing is hidden behind a hover, because there isn't one.
7. **Back always goes back,** and never loses a choice already made on the screen in front.
8. **Shoulder buttons change the page, the stick moves inside it.** The same on every screen that has pages.
9. **The game behind is still there,** dimmed and blurred, on every screen but the chart and the end-of-world card.
10. **No screen scrolls more than two heights.** If it would, it gets sections that open.

## The screens

| Screen | Message | What it holds | Notes |
| --- | --- | --- | --- |
| Conversation | `line`, `choice`, `again` | Designed. See the dialogue canvas | The dice throw and the stamps are part of it |
| Level up | `levelup` | `unreal/LEVELUP.md` | Trees and skill points, new in 1.67 |
| Menu | opened from `walk` | Seven pages: Character, Crew, Inventory, Map, Journal, Save, Settings | See below |
| Chart | `chart` | The worlds, the lanes still open, and a line under each world | Full screen. This is the one place the whole Hyades is seen |
| Who comes | `crew` | Seven faces and three places | New in 1.69. See below |
| Shop | `shop` | Stock on the left, what you carry on the right, money at the top | Buying is one press, and the message comes again |
| Workbench | `bench` | A weapon or a suit, its slots, and what fits them | |
| Loot | `loot` | What was found, and who can use it | One press to take everything |
| End of a world | `summary` | What you did, what it cost, who thinks what of you now | Full screen, and slow |
| Fight | `turn`, `events` | `unreal/SpareBerth/CLAUDE.md` | The bar along the bottom is the part to design first |

### The menu's seven pages

- **Character.** From 1.71 it's two pages behind one tab, with a pair of buttons under the faces: **Who you are** (the numbers, reputation, how you look) and **Training** (path, trees, skill points, knacks, techniques, powers). Keep whichever was open when somebody changes the face. The data for both still comes in the one `character` page. The browser's page was two screens long; this is why.
- **Crew.** New in 1.67. One row for each person who has joined: face, with you or aboard, how they feel about you and how far to the next rank, the last thing that changed it, and what they do while aboard. Read-only.
- **Inventory.** What's worn by whom. A thing you can't use says why.
- **Map.** The place fills the box. Numbered spots, with the main story's marked in red and a followed mission's in blue. One button makes it larger.
- **Where the data comes from.** `core/PROTOCOL.md`, “The menu”: one message for each page, and one for each thing that can be done on it.
- **Journal.** Main story first, and it always says where to go. Side missions under a heading for each world, with the world you're on first. Anything that leaving for Secunda will end says so. A promise that ran out goes under its own heading, “Too late”, with one line on what happened.
- **Save.** Three slots and the automatic one.
- **Settings.** Four sections that open: how hard, how it looks, how it sounds, how it's controlled. The three most used sit above them.

### Who comes

New in 1.69. Send `{"t":"screens","has":["crew"]}` once the screen is built, and `crew` arrives instead of two questions in words. `core/PROTOCOL.md` has what's in it. The browser's version is `party` in `game/menu.js`.

- Seven faces in a row. Three frames above them, for who is coming.
- Confirm on a face moves it into a frame, or out of one.
- Under each face: what they do if they're left aboard (`Content/Data/companions.json` will carry it from `rules/bonds.js JOB`), and one line of how they feel about you.
- Somebody the story is holding (Cass on Secunda) is shown in place, grayed, with the reason.
- It can only be opened at the ramp, aboard the ship.

Answer with exactly `places` names, in the order they should walk behind the captain. Until you say that you have the screen, the two questions keep working.

### The chart

- One dot for each world, and the lanes between them as lines: bright for open, a dashed ghost for closed. `lanes.open` and `lanes.all` give the count, and it should be the biggest number on the screen.
- Under each world: its name, its state (`new`, `going`, `done`, `shut`), the note, and any side missions left unfinished there (`left`).
- From 1.67 the note says when a world has waited longest. Show the note in full. It's how the player learns that the order matters.

## What the browser game already does, to copy

These were changed in 1.67 and are worth opening in the browser before building the same thing:

| Where | What to look at |
| --- | --- |
| Level up | Three trees side by side with symbols, and the skill rows |
| Menu, Crew | The new page |
| Menu, Journal | World headings, and “Ends when you leave for Secunda” |
| Menu, Map | The place filling the box, and the Larger button |
| After a level | The card saying what the crew learned |

## The fight screen: what to borrow from XCOM

Kevin asked whether the fights should work like XCOM. The rules stay as they are: the classes, trees and paths all live in the action, the bonus action and the reaction, and those would go. What XCOM does better is how it shows a fight. Build these into the Unreal fight screen. All of them use numbers the `turn` message already carries.

1. **Cover on the tiles.** While a move is being planned, every tile you could stop on shows a half shield or a full shield on the side the cover faces. `moves[]` has the cover each tile would give.
2. **Flanked, in red.** A shield turns red and breaks when somebody on the other side can see round it. The same mark goes over an enemy's head when one of yours has the angle.
3. **Overwatch you can see.** Anybody on overwatch has a cone drawn on the floor. Walking a planned move through a cone shows a warning before confirming.
4. **The shot, before it's taken.** Hit chance, critical chance and the damage range, side by side, with the reasons underneath (`plans` and the `why` list). The hit chance is honest: 6,943 shots were tested, and a shot shown as 67% landed 66% of the time.
5. **Two colors of movement.** Blue for tiles you can reach and still act. Yellow for tiles that cost the action too.
6. **A shot camera.** On a critical, a kill or a reaction shot, cut to over the shooter's shoulder for the length of the shot. Never for a miss at long range, and a setting turns it off.
7. **Your whole side at once.** The rules already let several of the crew act in any order when it's their go (`ready[]`). Show their faces in a row and let the player hop between them, as XCOM does with a squad.
