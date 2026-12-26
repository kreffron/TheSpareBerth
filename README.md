# Sci-fi RPG

Turn-based, party-based sci-fi RPG on fifth-edition style rules. The whole story is playable, from the first card to the last line, in one saved game: character creation; Act 1 (seventeen areas); Act 2, four worlds (the *Perpetua*, Ombra, Tern and Brendan's Rest, eleven or twelve areas each); and Act 3, Secunda (eight areas) and then Chicago (ten). By estimate the main story is about fifteen hours, and wandering with the side missions takes eighteen or more. The main menu can also start any part of Acts 2 and 3 with a ready-made crew, and there are practice fights at level 3, 10 or 20.

- `rules/` the game without graphics. `data.js` holds tunable numbers, `engine.js` the combat rules, `hero.js` classes, origins and backgrounds, `places.js` the maps, `act1.js`, `dock.js`, `inari.js`, `road.js`, `hearing.js`, `favors.js`, `more.js` and `deeper.js` everything said and every choice, `story.js` what runs them. `guide.js` knows where the next step of each mission is, `shops.js` holds the three shops and `keepsakes.js` the key items.
- `rules/perpetua.js` to `perpetua5.js` are the liner's story and its side missions, and `ombra.js` to `ombra4.js` are the dark world. Both keep their own map for the marker, through `ACT2` in `guide.js`. `extra1.js` and `extra2.js` add later missions to each, written with the kit.
- `rules/kit.js` is a small engine for writing a world as a list of chapters: who stands where, what comes next, and conversation written the way it's spoken. `tern.js` to `tern6.js` and `rest.js` to `rest6.js` use it, and `worlds.js` puts the worlds in order.
- `rules/ring.js` to `ring3.js` are Secunda, `chicago.js` and `chicago2.js` are Chicago. `game/ring.js` builds both, and `game/play3.js` holds their two small games: landing ships from one chair, and hitting a rolled-up sock across Union Station.
- `rules/bonds.js` is what friendship with each companion is worth, `hearts.js` their private talks, vows, partings and letters home, and `record.js` the decisions the journal remembers.
- `rules/kit.js` is the small kit that Tern and Brendan's Rest are written with; `worlds.js` lists the places built that way.
- `rules/games.js`, `race.js` and `play.js` with `game/parlor.js` and `game/race.js` are the mini games: cards, slots and the Orrery aboard the liner, punt racing on Ombra, ice yachts on Tern, and change ringing on Brendan's Rest (`bells.js` in both folders).
- `game/things.js` makes the objects that belong to one place only. Where they stand is the `THINGS` table in `places.js`.
- `game/ice.js` builds Tern: snow, the upturned hulls, the lighthouse, the green world under the ice and the sky.
- `game/homes.js` says what people keep where they live: kitchens, crops, animals, stalls, furniture, and the fish under Tern.
- `game/isle.js` builds Brendan's Rest: turf, dry stone walls, the red Door, the orchard, the library's shelves, and the island after dark.
- `game/grand.js` builds the liner's furniture, finishes and hull in code. `game/wild.js` builds the forest and the terraces.
- `game/` the 3D view, walking, conversation, fights, menus and sound. `physics.js` is the small physics engine for debris, loose objects and blasts. `settings.js` keeps the player's own options, `saves.js` the save slots, `map.js` the minimap and full map, `panels.js` the party panels, `menu.js` the tabbed menu.
- `assets/` compressed models, animations (`moves.json`) and audio. The troop dropship and battle cruiser are ready but not used yet.
- `tests/` `npm test` checks the rules and has about 280 pretend players finish Act 1, and estimates how long it takes. `npm run sim` replays the balance fights. `npm run classes` compares the eight classes.
- `tools/` scripts that compressed the models, moved the animations onto the character skeletons and play the game in a test browser. Their paths point at the original downloads.

Run it with any local web server from this folder, for example `npx serve`, then open the page.

## Credits (keep these in the game)

The game shows these from the main menu and rolls them at the end. The list it uses is in `game/credits.js`: add to that one too.

- Music by Scott Buckley, released under CC BY 4.0, www.scottbuckley.com.au. Changes: made quieter, long pieces faded out at four minutes, and re-encoded at 72 kbps (`tools/music.py`). `assets/music/` names each file after where it plays, and `game/credits.js` lists every title.
- three.js, MIT License. Saira and Saira Condensed by Omnibus-Type, SIL Open Font License 1.1.

- `assets/farm.glb`, `kitchen.glb`, `lobby.glb` and `market.glb` hold pieces from these scenes by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0: Farmyard with Barn, Farmhouse Garden, Cattle Pasture, Crop Field Corner, Restaurant and Kitchen, Hotel Lobby and Rooms, Town Square and Market. Changes: taken apart, fewer polygons, smaller textures. `farm.glb` also has crops and animals by Quaternius, CC0.
- `assets/harbor.glb` (`tools/opt12.mjs`, placed by `game/port.js`): the ferry, the terminal and the yacht are from Car Ferry at a Linkspan, Ferry Passenger Terminal and Sailing Yacht at a Finger Pontoon by vinish.dev, CC BY 4.0 (changes: taken apart, fewer polygons). Hull houses, dock, anchor, barrel and fish are from the Pirate Kit, and the arches, door, shelves, candles and stag from the Ultimate Modular Ruins Pack, both by Quaternius, CC0. Trucks, drill, turbines, lander, depot and solar panels are from KayKit: Space Base Bits by Kay Lousberg, CC0. Small boats and the buoy are from the Watercraft Kit by Kenney, CC0. The well, boat, cart and lamp are from Modular Village by Keith at Fertile Soil Productions, CC0.
- `assets/city.glb`, the shop fronts and upper floors of the Chicago streets, is from the Downtown City MegaKit by Quaternius, CC0 (`tools/opt11.mjs`).
- `assets/props.glb` is the Fantasy Props MegaKit and `assets/fish.glb` the Animated Fish Pack, both by Quaternius, CC0. `tools/opt10.mjs` builds all six files.
- Swamp Environment Audio, Rain (loopable) and Crickets (loopable) from OpenGameArt, CC0. `wind` and `deep` were made for this game.
- `surf` is cut from Sea and river wave sounds by RandomMind, CC0. The footsteps are from Different steps on wood, stone, leaves, gravel and mud by TinyWorlds, CC0, and Snow and gravel footsteps by Corsica_S (extracted by Iwan Gabovitch), CC0. All from OpenGameArt.
- `assets/food.glb` (`tools/opt14.mjs`): a pick of Kenney's Food Kit and Sam Meese's Simple Instruments, both CC0.
- `assets/village.glb` (`tools/opt15.mjs`): a pick of the Medieval Village MegaKit by Quaternius, CC0. `game/hamlet.js` builds the cottages on Brendan's Rest from it.
- Brick and old plaster in Act 3 are from ambientCG, CC0: Bricks073B, Bricks073C and PaintedPlaster006 (`tools/acg4.py`).
- The wood, marble, onyx, cobble, snow and ice surfaces are from ambientCG, CC0: WoodFloor041, WoodFloor057, Planks037A, Marble021, Onyx015, PavingStones041 and 150, Snow013 and Ice004 (`tools/acg3.py`, `game/surface.js`). More room lighting from Poly Haven, CC0: Ballroom, Music Hall 02, Historic Cloister Passage, Hamburg Hbf, Overcast Soil and Pylons.
- `assets/held.glb` (`tools/opt13.mjs`): guitar, concertina, broom, oars, crutch and mug, made in Meshy.
- `assets/moves.json` also holds motions made in Meshy on Lupe, Zahra and Magnus, a few from Mixamo by Adobe (guitar, piano, typing, crying, shaking hands, paddling; free inside a game, but not to be passed on as files), and a few arm positions made by hand for this game (`tools/bake2.html`). `game/deeds.js` reads the narration and has people act it out.

- Characters, ships and furniture by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0: Sci-Fi Trooper, Shock Trooper, Exo-Suit Soldier, Sci-Fi Heavy Trooper, Sci-Fi Engineer, Stealth Operative, Desert Legionnaire, Sci-Fi Soldier, Dropship Pilot, Recon Scout, Construction Worker, Casual Man, Casual Woman, Doctor, Runner Woman, Business Man, Business Woman, Explorer Ship, Troop Dropship, Mining Ship, Cargo Hauler, Battle Cruiser, and the furniture and props in `furn.glb` and `extra.glb` (each piece keeps its original name; the second file holds the Ward Bed Bays, Housekeeping Cart, Reading Armchair, Writing Desk and Chair and Luggage Rack). Changes: fewer polygons, smaller textures, new animations.
- Skies and room lighting by Poly Haven (https://polyhaven.com), CC0: Artist Workshop, Belfast Sunset, Hangar Interior, Industrial Pipe and Valve 01 and 02, Industrial Workshop Foundry, Kloppenheim 02, Qwantani Night, University Workshop, Workshop. `tools/hdr.py` and `tools/hdr2.py` turn the originals into `assets/light/`.
- Pipes, ducts, lamps, shelves, drums and tools in `assets/dress.glb` by Poly Haven, CC0. `tools/opt7.mjs` builds the pack and `game/dress.js` puts the pieces along the walls.
- Rusted metal (Metal041B, Metal053C and Metal056C) by ambientCG (https://ambientcg.com), CC0. The floors are DiamondPlate005D, 006B, 008C and 009, MetalPlates001, 005 and 009, MetalWalkway010, Concrete042B, Rock029, Ground053 and Ground089 (`tools/floors.py`). `tools/wear.py` turns the rust into `assets/light/wear.webp`.
- The forest floor is Ground068 by ambientCG, CC0.
- The hotel, swamp and dock pieces in `assets/hotel.glb` and `assets/wild.glb` are by vinish.dev, CC BY 4.0. Ferns, grasses, rocks and mushrooms are from the Stylized Nature MegaKit by Quaternius, CC0.
- Voices in `assets/voice/` were made with Kokoro (https://github.com/hexgrad/kokoro), Apache 2.0. `tools/lines.mjs` finds the lines, `tools/speak.py` records them, `tools/pack.py` packs them, and `tools/cast.json` says who sounds like what.
- Facility Alert Siren 1 by FiveBrosStopMosYT. The file asks for credit.
- Modular SciFi MegaKit, Sci-Fi Essentials Kit, Ultimate Space Kit, Universal Animation Library 1 and 2 by Quaternius, CC0.
- Mines and Caves, and sci-fi container and furniture pieces, by loafbrr, CC0.
- `knocks`, `knock1`, `rasp`, `joints`, `shriek` and `wreck` in `assets/audio/` were made from scratch by `tools/horror_snd.py`.
- Sci-Fi Sounds, Interface Sounds, RPG Audio, Casino Audio and Particle Pack by Kenney, CC0.
- Sci-fi ambience SFX by Fun Gi Development, CC0.
- Dark Sci-Fi Audio Pack by SRG774, CC0.
- Characters waiting for Act 2 are in `assets-act2/`: Moru. Cass is in the game. Achterberg is in the game as a stand-in for Director Solheim. Caldis, Ledger and Ilya are in the game already. All made with Meshy.
- Juno, Tomas, Neve, Rusk, Sable, Haskin, Orlan, Reyes, Ivo, Tikk, Hadda, Oriel, Crane, Thorne, Dov, Amal, Dr. Voss, Bram, Wen, Sefa, Brother Anselm, Marrable, Quist, Mull, Ms. Holt, Hollis, Jory, Gerald, Honor Whitcombe, Miss Okafor, Lupe, Augie, Mr. Papadakis, Magnus, Ragna, Colm, Captain Tovar, the miners and townsfolk, the Echo, the company guards, hired guns, masked soldiers and the six captains (the `p-` files) were made with Meshy (https://www.meshy.ai). A badge on the male captain's armor was painted out because it looked like a film studio's emblem. `tools/opt6.mjs` compresses a Meshy character for the game.
- This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.
