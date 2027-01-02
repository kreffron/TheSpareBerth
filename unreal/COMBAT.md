# Fights: what changed

The rules of a fight run in the JavaScript in `/rules`, through the door in `/core`. Unreal draws them. So nothing in here
has to be re-implemented: pull, and the new rules are running. This page is the list of what the **screen** has to be ready for. Start with "In 1.68": it's the bigger change.

`core/PROTOCOL.md` ("Fights") is the message format. `unreal/MENUS.md` has the layout of the fight screen.

## In 1.67 (built, tested, in the repo)

**Two new conditions.** They arrive in `state.units[].cond` like every other condition, so they need an icon and a tooltip:

| `cond` | Tooltip | Comes from |
|---|---|---|
| `shaken` | −2 to hit, until whoever shook them acts again or goes down | a Vanguard's Hammer mastery, "Break them" |
| `dared` | Disadvantage against anybody but the one who dared them, and −2 against that one | a Marshal's Blade mastery, "Salute" |

**Masteries say what they did.** The fifth step of every tree (24 of them) announces itself with a `note` event on the unit:
"Shaken", "Gone again", "Through and through", "Sit down", "Caught out!", "Folded away" and so on. Draw a `note` as a short
word over the head, the way "Pinned" already is. Nothing else is needed per mastery.

**The chance shown is the chance.** Measured over 6,943 shots: the numbers shown averaged 66.9%, and 66.0% landed.
Every band of ten matched. Show `chance` exactly as sent, and show `because` (the reasons) when the number is held or hovered.

**Fights get harder through the story.** This is inside the rules; there is nothing to set. Share of fights won first time:

| | Act 1 | Act 2 | Act 3 |
|---|---|---|---|
| Normal, aimed at | 97% | 93% | 90% |
| Normal, measured in 1.68 | 98% | 91% | 87% |
| Tough, aimed at | 90% | 85% | 80% |
| Tough, measured in 1.68 | 88% | 84% | 87% |
| Hard, aimed at | 80% | 75% | 70% |
| Hard, measured in 1.68 | 84% | 73% | 70% |

Measured on computer-played games: 14 on Normal, 7 each on Tough and Hard. The fight that ends a chapter sits 6 to 9 points under its act.

**Crew jobs.** Everybody aboard does something for the ship whether or not they are in the fight (Juno: +4 shield for all;
Ledger: +1 damage; Cass: +1 speed; and so on). These are already in the numbers sent. The Crew page lists them (`unreal/MENUS.md`).

**Nobody is singled out.** The enemy's choice of target is weighted against piling onto one person. Nothing to draw.

## In 1.68 (built, tested, in the repo)

Cover, open ground, hands, and a grenade on every belt. All of it works the same way for both sides.

| What | Worth |
|---|---|
| Low cover (crate, rail, console, the corner of a wall) | +3 to armor (was +2) |
| High cover (pillar, container, door frame) | +7 to armor (was +5) |
| Out in the open: nothing beside them to hide behind | +1 to hit them with a gun |
| Got round: they have cover, and you've come to the other side of it | +2 to hit, and a critical on 19 or 20 |
| Point blank: a gun within three squares | +1 to hit |
| Hand to hand | +2 to hit, and cover doesn't count |
| The belt | One blast charge each, every fight. A Vanguard has two, and throws two squares farther |
| Blasts and cover | Low cover is destroyed. High cover comes down to low. Walls stay, and so does anything the fight needs |

Two of these came out smaller than first planned (open ground and point blank were going to be +2). At +2 each, nearly every
shot in the open landed, and choosing where to stand stopped mattering.

### What the fight screen has to do

1. **A "Blast charge" button**, next to the weapons. It's the action `belt` in `actions[]`: `aim: "tile"`, `radius` 1,
   `tiles` (where it can land), `left` (how many). Show the number left. Draw the arc and the squares before the throw.
   The bag button stays as it is, for the special ones.
2. **Cover that breaks.** Build every cover piece as its own actor, with three states: whole, low, gone. Listen for
   `{"t":"break","x":..,"y":..,"now":"low"|"none"}` in `events`. `state.broken[]` lists every changed square.
   When it's `none`, the square can be walked on, so clear its collision. A little rubble is enough.
   They all go back to whole when the place is next loaded.
3. **The red squares.** When an enemy pulls a pin, `windup` arrives with `kind: "nade"`, `tiles` and `c` (the middle).
   Draw the charge lying on `c` and the squares in red. `land` with the same kind is the explosion, at the start of that
   enemy's next turn. If they go down first, the squares leave `state.danger[]` and nothing goes off.
4. **The reasons.** `because` on a target can now hold these as well: "hand to hand", "point blank", "they're in the open",
   "you've got round their cover". Leave room for five or six.
5. **Cover on the squares you could move to.** `moves[]` already says how many of them you'd be covered from
   (`coveredFrom`) out of how many could see you (`seenBy`). It matters a good deal more now, so make it easy to read.
6. **How many are left on the belt** is `belt` on each unit in `state.units[]`.

`core/PROTOCOL.md` ("Fights") has the exact messages. `tests/core.test.js` plays fights through the door using the belt.

### How it was checked

The same fights were played by the computer under the old rules and the new ones.

| 618 fights each way, Normal | Old rules | New rules |
|---|---|---|
| Your shots at somebody in the open | 80% to hit | 81% |
| …with low cover | 65% | 62% |
| …with high cover | 50% | 39% |
| …when you've come round their cover | 79% | 85% |
| Your blows, hand to hand | 84% | 89% |
| Their shots at you in the open | 62% | 68% |
| …with low cover | 50% | 44% |
| …with high cover | 31% | 23% |
| Charges you throw in a fight | 0 | 2.2 |
| Pieces of cover broken or knocked down in a fight | 0 | 1.2 |
| Rounds in a fight (Act 1, 2, 3) | 3.7, 5.5, 7.1 | 3.6, 5.0, 7.0 |

So cover is worth more to both sides, and going round somebody is worth the walk. Fights are about as long as before.
The new rules made every fight harder, so all of them were then adjusted back toward the targets in the table above.

It was the computer playing, not a person, and none of it has been seen in Unreal.

## Not decided

A helper for a run of bad luck (+5% for each miss in a row, shown on screen) has been offered and not taken up.
