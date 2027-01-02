# The Spare Berth in Unreal: notes for Claude

Read `unreal/README.md` and `core/PROTOCOL.md` first. Kevin directs; you build. He isn’t a programmer, so tell him what to press and what he should see, in plain words.

## Rules

- The story, rules and numbers live in `/rules` (JavaScript). Never copy one into C++ or a Blueprint. If Unreal needs to know something, add a message in `/core`, write it into `core/PROTOCOL.md`, and add it to `tests/core.test.js`.
- After any change in `/rules` or `/core`: `node --test tests/core.test.js`, then `node tools/core.mjs` (needs `npm i esbuild`), then `node tools/export.mjs`. Commit the file they make.
- **Build Act 1 first.** `unreal/ACT1.md` is the whole list for it: every place, every person who speaks and the model for each, every film, fight and effect, and what has been confirmed. It is made by `node tools/act1.mjs`, so run that again if Act 1 ever changes.
- **Menus.** `unreal/MENUS.md` has the rules every screen shares and what each one holds. Read it before building any screen but the conversation.
- **Levelling up changed in 1.67.** Skill trees and skill points replaced talents and habits. `unreal/LEVELUP.md` describes the screen, `core/PROTOCOL.md` the `levelup` message, and `unreal/Icons/trees/` has a symbol for every tree and step. If a level-up screen was built before 1.67, rebuild it from these.
- **Fights changed in 1.67 and again in 1.68.** `unreal/COMBAT.md`: cover is worth more, everybody has a blast charge on the belt (the `belt` action), and blasts break cover (the `break` event and `state.broken[]`), so cover pieces are separate actors with three states. Enemies pull a pin a turn ahead (`windup` with `kind: "nade"`).
- **New in 1.69: the menu, the shops, the workbench and loot all have their data.** `core/PROTOCOL.md`, “The menu”. Every page of the menu is one message, and everything that can be done from it is another, so no screen needs to work anything out for itself. **Loot was broken before 1.69**: whatever was found never reached the player's pockets. Pull, and answer `loot` with `{}`.
- **Also new in 1.69: all eleven hands-on games.** `unreal/MINIGAMES.md`. Locks, hacking, sneaking, flying, racing, bell ringing, the card tables and two arcade games. Their rules all run in the core; Unreal draws the state and sends back what's pressed. Build them one at a time and name each in `screens`. Start with `lock`.
- **Then Act 2.** `unreal/ACT2.md` is the same list for the *Perpetua*, Ombra, Tern and Brendan's Rest, made by `node tools/act2.mjs`. `unreal/LOOKS.md` says what each of those worlds should look and feel like, with a picture of every place in `unreal/Reference/places/`. Read it before building any of them: the browser game shows where things are, not how good they should look.
- Planet surfaces for the shots from orbit are in `unreal/Reference/planets/` (read the README there).
- Some kinds of enemy have no body of their own. `newer_enemies.json` gives `from`: the kind whose body they wear. Give each its own mark (a color, a pack, a weapon) so that they can be told apart.
- The films between scenes, shot by shot, and the rooms that are drawn round a curve: `unreal/FILMS.md`. Reference pictures of the *Perpetua* and Secunda's ring are in `unreal/Reference/exteriors/`, and the two models themselves are in `unreal/Models/` (read the README there).
- After any change to how a fight is set up or shown: `node --test tests/floors.test.js`, then `node tools/fightcheck.mjs 2 2`. The second plays every fight in two whole games and prints anything that broke a rule (somebody in a wall, somebody cut off from the other side, a fight that never ends). The last line should be an empty list: `{}`.
- The browser game must go on working. Its tests are in `/tests`, and `README.md` in the root says how to run them.
- Assets: CC0, CC BY, Apache, MIT or OFL only, plus what Kevin made with Meshy. Anything new goes in `game/credits.js`. Fab assets need the Standard License and a note of it; don’t commit their source files to this public repository.
- T rating. No voices until Kevin says the script is final. Nobody is credited by name except the people whose work is used.
- `.uasset` and `.umap` go through Git LFS. Commit small, with the editor closed or everything saved.
- Say what you’ve seen working, and what you haven’t.

## Where things are

- `USpareStory` (SpareStory.h): messages in and out, on its own thread. Everything on screen listens to `OnMessageNative`.
- The conversation screen is designed, but not built. `unreal/DIALOGUE.md` has every size, color, key and timing. Build it when Kevin asks for it. `ASpareHUD` is only there so that the story can be played in the meantime.
- There are two ships: `ship` until the end of Act 1, and `anchor` after it. See "Two ships" in `core/PROTOCOL.md`. Her outside is in `unreal/Models`.
- `ASparePlace` (SparePlace.h): builds a place from `Data/places.json` and `Data/placements.json`. `Square(x, y)` is where somebody on the grid stands.
- `ASpareHUD` (SpareGameMode.h): the plain test screen. Keep it, behind a key, when the real screens exist: it’s how you check the story when the picture’s wrong.
- `Data/looks.json`: person id → model, size, tint. `Data/models.json`: model → Kevin’s original file.

## The look

Third person, over the shoulder; cover and chances in clear type; warm lamps in cold places. Tone: The Expanse and Star Trek, with some Aliens and a little soap opera. Rooms shouldn’t be boxes. Fonts: Chakra Petch for headings, Saira Semi Condensed for the rest (both SIL OFL). Colors are at the top of `game/style.css`.
