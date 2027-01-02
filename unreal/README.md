# Moving The Spare Berth to Unreal

**Where this stands:** everything here was made and checked without Unreal, because there’s no Unreal where Claude has been working. What has been proved, and what hasn’t, is listed at the bottom.

## The idea

The story, the rules and the dice stay exactly as they are, in JavaScript. Unreal draws them. The two talk through a small set of messages (`core/PROTOCOL.md`), so:

- a line fixed in the script is fixed in both versions;
- the game in the browser stays the real one until Unreal has earned its place;
- nobody has to type 160,000 words and a hundred fights out again.

## What’s here

| Folder | What it is |
| --- | --- |
| `SpareBerth/` | The Unreal project: the link to the story, a place-builder, and a plain words-and-number-keys way to play |
| `SpareBerth/Content/Core/spareberth.js` | The whole story and rulebook in one file. Made by `node tools/core.mjs`; never edit it by hand |
| `SpareBerth/Content/Data/` | Tables: weapons, armor, enemies, places, people, who has which body, where every model stands, and where each model came from |
| `CoreLib/` | The little library that runs the story inside Unreal, with its own test |
| `Shells/` | Walls, floors and ceilings of the ship, Kestrel Station and the docking bay, as the browser game builds them |
| `Reference/` | The browser version, to compare with: talking, walking, Kestrel, a fight (the portraits are only blank because of how the picture was taken) |
| `tools/` | How the shells and the positions were recorded from the browser game |
| `ROMANCE.md` | The twenty romance scenes and the two friendship evenings, as a staging sheet |
| `CAST2.md` | Everybody who speaks in Act 2, with how much, for casting |

## Setting it up, once

1. Install **Unreal Engine 5.9** from the Epic Games Launcher, **Node.js** and **Git** (its Windows installer includes Git LFS). On Windows also install **Visual Studio 2026** with “Desktop development with C++” and “Game development with C++”, and under Individual components the **MSVC v14.50** x64/x86 tools, because Unreal 5.9 doesn’t support 14.51. (Visual Studio 2022 17.14 also works.) On a Mac, **Xcode** and **CMake**. Open the folder in **Claude Code**, or the Code tab of the Claude desktop app.
2. Get this repository: `git clone https://github.com/kreffron/TheSpareBerth`, then `git lfs install`. Claude can do everything from here to step 6: `CLAUDE.md` says how.
3. Build the story library. From the repository folder:

   ```
   cmake -S unreal/CoreLib -B build/core -DCMAKE_BUILD_TYPE=Release
   cmake --build build/core --config Release
   ctest --test-dir build/core -C Release --output-on-failure
   cmake --install build/core --config Release
   ```

   The third line plays the whole game twice. If it passes, the story works on this computer. (On Windows use the “x64 Native Tools Command Prompt”, which has cmake in it.)
4. Get the models ready: `npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp`, then
   `node tools/unrealassets.mjs ship,kestrel,bay --people pilot-f,juno,tomas,marrable,anselm,quill,raider --originals "<your folder of full-size Meshy files>"`
5. Right-click `unreal/SpareBerth/SpareBerth.uproject` › Generate project files, then open it and let it build.
6. In the editor: Tools › Execute Python Script › `Content/Python/import_models.py`, then type `import import_models; import_models.run()` in the Python box.
7. Unreal MCP and All Toolsets are already switched on in the project, and `.mcp.json` in the main folder points Claude at them. With the editor open, ask Claude “What’s selected in Unreal?” If it can’t see the editor, look at Edit › Editor Preferences › Agentic Workflows › Model Context Protocol, and start a new Claude session.
8. Press Play. You should get the opening of the game as words, with number keys, on a floor with pegs for people.

## The first chapter, and how we’ll judge it

The ship, Kestrel Station, one conversation done properly, and one fight from start to finish. Then stop and compare it with the browser version, side by side, on the same computer.

It goes ahead if all of these are true:

1. It looks clearly better in a blind side-by-side. Not “more advanced”: better.
2. It holds 60 frames a second on your computer at 1080p or higher, with six people on screen.
3. Faces and hands hold up in a close shot of somebody talking.
4. The fight is as quick to read as the one in the browser: chances, cover, whose turn it is.
5. Claude could make an ordinary change (a line, a chair, a light, a move) without you having to do it by hand.
6. We can say how long the chapter took, and what that means for 83 places.

If 1 or 5 fails, stop. The better use of the time is the browser version.

### In what order

1. Words and number keys working (step 8 above). 2. The ship, lit. 3. Walking about, with the camera over the shoulder. 4. The hero and Juno, standing, walking and talking. 5. The conversation: camera, faces, choices. 6. Kestrel. 7. The fight: grid, cover, chances, one attack animated properly, then the rest. 8. The menu, saving, sound. 9. Side by side.

## Things that will bite

- **Left and right.** The browser’s space and Unreal’s are mirror images. `SparePlace.h` turns positions the same way Unreal’s importer turns models. Check it with something you can read, such as a sign.
- **Meshy skeletons.** People are rigged with Mixamo-style names. Make one IK Rig for them and one retargeter from Unreal’s mannequin, and they can all share animations. The browser’s 182 movements are listed in `Data/movements.json` with the file each was cut from.
- **Unreal’s glTF importer** applies an import offset twice to skinned models, by a report on Epic’s forum in December 2026. Leave the offset at nothing.
- **Hands-on games** (locks, hacking, sneaking, flying, cards, bells) are dice rolls through this door for now.
- **Where you can stand.** In `Data/places.json` each place has `walk`: a row of characters for every row of squares, `0` open, `1` low cover, `2` wall or high cover. From 1.70 it also has `fixed`: the squares that are `1` because scenery is standing on them in the browser (a barn, a fountain, a tree), not because there's a crate. The rule for your level is short. Every `0` square must have room at its middle for somebody to stand, and every `1` and `2` square must not. Check it with a capsule sweep at the middle of each square, 1.5 m apart, once the level's dressed, and print the ones that disagree. If a `fixed` square is empty in your level, either put something on it or tell me and I'll give it back. The story never stands anybody on a `1` or a `2`, and that's checked here (`tools/standcheck.mjs`, `tools/fightcheck.mjs`).
- **Nothing runs through anything.** From 1.71 every prop in every place has been checked against its neighbors, and about 130 that crossed were moved a few inches, or shortened. They're in `game/nudge.js`, by place and square. If you've dressed a level from an older list of positions, take the new one. From 1.72 it also has the small things (cups, candles, wall lights, rifles) that used to be left out for want of anything under them.
- **Licenses.** Everything here may be used in a sold game, with the credits in `game/credits.js`. Epic takes 5% after the first million dollars a game earns. Check that your Meshy plan gives you the right to sell what you made with it.

## What’s proved, and what isn’t

**Proved here:** the whole game, start to end of Act 3, played through the messages alone, in Node, and in the C++ library on Windows, Mac and Linux (GitHub runs that test by itself whenever the library changes, and keeps the built library under Actions › story core), with no faults. The ship rebuilt from the plain model files and the position list alone, with everything where it should be. The Unreal C++ read by a compiler against a stand-in for Unreal, which catches slips of the pen and nothing more.

**Not proved:** anything from 1.69 to 1.72 inside Unreal (the menu pages and the hands-on games as messages, `weather`, `gloom`, the `flight` film, `how` on the narrator's lines, `note` on options, `fixed` squares, the romance scenes): all of it is tested here through the messages, and none of it has been seen running in the engine. Also not proved: that the project builds in a real Unreal 5.9, that the import script’s option names are right, or that any of it looks good.
