## Confirmed for version 1.64 (still true at 1.65)

Act 1 is finished on the story side. Build from it; it is not expected to change.

- **Words.** The whole main story was read through again, as it plays, and every Act 1 scene was checked by program for spelling, for the voices that never use contractions (Brother Anselm, Hadda), and for names that were changed earlier. Six stray numbers were varied. Nothing else needed changing.
- **Fights.** Each of the 14 story fights was played about 1,200 times at each setting, adjusted, and played again on fresh games: the computer player wins 90% on Normal, 83% on Tough and 75% on Hard. Somebody goes down in the first round in 2 to 4 fights in a hundred.
- **Levels.** Somebody who mostly follows the story leaves Act 1 at level 6 or 7, and somebody who does everything at 7 or 8. The people you fight in Act 1 stop at level 5, and Act 2 starts everybody at 6 or better.
- **Rules.** `tests/act1.test.js` and the other Act 1 tests pass, and `tools/fightcheck.mjs` finds no rule broken in any Act 1 fight.
- **Not confirmed.** Nobody has played Act 1 by hand since these changes, the sound has not been listened to, and nothing here has been seen in Unreal.

## What Unreal still has to build for Act 1

1. The 17 places below, from `Content/Data/places.json` and `placements.json`.
2. A figure and a portrait for everybody in the list of people. All but nine looks have a model. The nine (`town1` to `town9`) are ordinary townspeople who are sewn together from a recipe in the browser: `looks.json` gives each a `stand_in` model and the recipe (`sewn`: skin, hair, clothes and their colors). Use the stand-in, tinted from the recipe, until somebody makes them models of their own.
3. The conversation screen with the dice throw and stamps: `unreal/DIALOGUE.md`.
4. The 22 films below, and `gateclose`: `unreal/FILMS.md`.
5. The fight screen. Every fight below arrives as messages; `core/PROTOCOL.md` has them.
6. The other effects in the list below (`fire`, `lights`, `rain` and the rest).
