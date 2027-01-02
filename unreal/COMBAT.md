# Fights: what changed, and what is coming

The rules of a fight run in the JavaScript in `/rules`, through the door in `/core`. Unreal draws them. So nothing in here
has to be re-implemented: pull, and the new rules are running. This page is the list of what the **screen** has to be ready for.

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
| Normal, measured | 94% | 93% | 93% |
| Tough, aimed at | 90% | 85% | 80% |
| Tough, measured | 90% | 84% | 86% |
| Hard, aimed at | 80% | 75% | 70% |
| Hard, measured | 80% | 77% | 75% |

Measured on 14 computer-played games at each setting. The fight that ends a chapter sits 6 to 9 points under its act.
Act 3 is still a little easy; it will be tuned again with the changes below.

**Crew jobs.** Everybody aboard does something for the ship whether or not they are in the fight (Juno: +4 shield for all;
Ledger: +1 damage; Cass: +1 speed; and so on). These are already in the numbers sent. The Crew page lists them (`unreal/MENUS.md`).

**Nobody is singled out.** The enemy's choice of target is weighted against piling onto one person. Nothing to draw.

## Coming next (agreed, NOT built yet: do not build these, but leave room for them)

These are decided in outline. They will be tried against the present rules on the same fights, and the numbers may move.
When they land, this section moves up and `core/PROTOCOL.md` gets the new messages.

1. **Cover matters more, for both sides.** Low cover +3 to armor (now +2), high cover +7 (now +5).
2. **Being in the open hurts.** Caught with no cover at all: +2 to be hit. Flanked: +2, and a critical on 19 or 20.
3. **Point blank.** A gun at three squares or closer: +2 to hit.
4. **Melee is easy to land.** +2 to hit, and cover does not help against it.
5. **Grenades on the belt.** Everybody starts a fight with one frag grenade (a Vanguard two, and throws farther).
   Special grenades stay as items in the bag. Some enemies throw them as well, with the red-square warning a turn ahead.
6. **Grenades break cover.** A frag destroys low cover, and knocks high cover down to low. Walls do not break.

What that means for the Unreal build, so that nothing has to be torn up later:

- **Cover pieces need three states:** whole, knocked down to low, and gone (rubble that can be walked on). Build cover as
  separate actors, not as part of the room's mesh.
- **A new event will say so:** something like `{"e":"break","tile":[x,y],"now":"low"|"none"}`, and `state` will carry the
  map as it now stands. The name is not final.
- **A thrown arc.** `aim: "tile"` with a `radius` is already how area actions are aimed. Grenades will use it. Draw the arc
  and the squares it covers before the throw.
- **The red squares.** `moves[].red` already marks a square that something is about to land on. There will be more of them.
- **Cover in the tooltip.** `because` will name the cover and the open ground. Leave room for four or five reasons.

## Not decided

A helper for a run of bad luck (+5% for each miss in a row, shown on screen) has been offered and not taken up.
