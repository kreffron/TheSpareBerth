# What each world should look like

For whoever builds Act 2 in Unreal. The browser game is the reference for *what is where*: every place has a picture in `unreal/Reference/places/<name>.jpg`, taken from above with the walls cut low so that you can see in. It is not the reference for *how good it looks*. Unreal should keep the layout, the colors and the mood, and replace the toy-like kit pieces with proper materials, full-height walls, ceilings and real light.

Three rules for all four worlds

1. **Everything is old and looked after.** Nothing in the Hyades is new. Nothing is filthy either: somebody polishes the brass plate. Wear shows at hands and feet: thresholds, rails, switch plates.
2. **Air is the thing that costs money.** Show it: vents with price plates, a gauge by every door, a fan somewhere in earshot. On a rich deck the vents are hidden behind grilles; below stairs they are bare pipe.
3. **Warm light means people.** Lamps that people have lit are warm (about 2700 K). Light that a company or a machine provides is cold and even. Use that difference everywhere, and a player will read a room before anybody speaks.

## The *Perpetua*: a liner that has never docked

**Feel.** A grand hotel from a century that never ended, going round in a circle. There isn't a dark window on her. It should be slightly too much: the third rule aboard is that nobody says anything sad before dinner.

**Palette.** Ivory, brass and navy upstairs, with oxblood and deep green in the rooms for pleasure. Lamps are warm ivory (`#FFE2B0`). Below stairs it turns to cream tile and brick red (`#F4E4BC`, `#B8542F`), then to gray steel and hazard orange in the Drive Gallery (`#9AA4AA`, `#D97A1C`).

**Materials.** Chequered marble on the Promenade. Parquet with a brass sunburst inlaid in the Long Corridor. Star-patterned navy carpet on the Bridge and the Ninth Deck, red in the Meridian Room and the Little Opera. Velvet, gilt plaster, etched glass, potted palms. Below stairs: glazed tile to shoulder height, painted pipe, lino.

**Light.** Chandeliers and sconces, many small warm sources, soft shadows, a little bloom. No daylight anywhere except the Stargazers' Walk and the Winter Garden, where the light is starlight and the room's own lamps reflected in glass.

**Shape.** The Promenade, the Long Corridor, the Ninth Deck and the Stargazers' Walk curve round the ship's spine (`bend` in `places.json`; see `unreal/FILMS.md`). Ceilings are high upstairs, and low enough to touch below.

**Sound.** A waltz from somewhere, always, until the Captain finds the switch.

**Don't.** Don't make it sinister. The wrongness is that it's lovely and six hundred people are sleeping three to a bunk underneath it.

## Ombra: farms in the light, a forest in the dark

**Feel.** One face of Ombra always has the sun and the other never does. The terraces sit in a permanent late afternoon. The wood begins where the light stops, and it has been listening for two hundred years.

**Palette.** Terraces: rust-red soil, bean green, galvanized pipe, a low orange sky that never changes. Company buildings (the Rain Office) are pale wallpaper and chequered floor, far too clean for where they are. The wood: black-green trunks as wide as houses, blue-green glowing fungus, and small amber lanterns where people live.

**Materials.** Dry earth, stone retaining walls, timber frame and plank (the Long Barn), tin roofs, water pipe everywhere with a meter on every tap. In the wood: bark, moss, standing water, rope bridges, stilt houses at Lantern Landing.

**Light.** On the terraces the sun is low and fixed, so shadows are long and never move: bake them. It rains for three hours by schedule; when it does, the light goes flat and silver. In the wood there is no sky light at all. Everything is lit by what people carry and by the fungus, and the player should usually be able to see about ten paces.

**Shape.** The terraces must read as steps cut into a hillside, with a wall and a drop between each. The browser draws them flat; Unreal should not.

**Sound.** The wood repeats what it hears, a little late and a little wrong. Keep it quiet enough that the player notices.

**Don't.** Don't light the wood evenly so that people can see. The dark is the point; give them lanterns.

## Tern: a free town on the ice

**Feel.** White all the way round, with one light on it. People who have plenty and people who are starving behave exactly alike here, and that is the story.

**Palette.** Whites and blue shadows by day; at Skerry it is always dusk, deep blue above and a band of rose at the horizon (`#16254A`, `#C8705A`). Every lit window is orange. House paint is oxblood red and dark green, weathered. Post Eleven and the two ships are Protectorate gray-blue with a stripe.

**Materials.** Wind-packed snow, clear blue ice with cracks in it, black timber, tarred rope, ships' hulls frozen in up to the windows and lived in. Inside: plank floors, iron stoves, wool, one harmonium.

**Light.** Low sun, long blue shadows, breath visible. Interiors are dark brown and lit from one stove or one lamp. Under the Ice is green and moving. The Store is an ice cave: light comes through the walls.

**Sound.** Wind, the ice talking, a radio in every kitchen at supper.

**Don't.** Don't make it bleak. It's poor and proud and very tidy.

## Brendan's Rest: where nobody is turned away

**Feel.** A small green island in a world that is nearly all sea, and a house on it that has taken in everybody who ever knocked. It's a hospice built round the first ship that landed here, and it is full.

**Palette.** Gray stone, lichen yellow, sea gray-blue, grass. Pale overcast light (`#7A96A8` above, `#E4DCCB` at the horizon) and a sea mist that closes in at about 140 m. Candle and hearth inside. The wards are green and white tile.

**Materials.** Dry-stone wall, slate, lime plaster, oak tables worn pale, brass bells. But look closely and the oldest walls are hull plate: the cloister's columns are ship's ribs, and the undercroft *is* the first ship, mossed over, with one machine still breathing in it.

**Light.** Soft and directionless outdoors; it has usually just rained. The Causeway is crossed at night, with lamps floating on the water. The Field of Bells is always seen at dusk.

**Sound.** Bells on the hour, the sea, somebody singing badly in a kitchen.

**Don't.** Don't build a fantasy village. The browser version uses medieval kit pieces and it shows. This is a spacefaring people who chose stone because it lasts, so there should be a cable run behind the ivy and a pressure door behind the oak one.

## The ships and the post

Patrol Post Eleven, the *Good Intent* and the *Constancy* on Tern, and the *Second Wind* at Brendan's Rest, are all interiors from the same shipbuilding tradition: rounded bulkheads, painted steel, a colored stripe at waist height. Tell them apart by who lives there. Post Eleven is spotless, with eleven made beds and one slept in. The *Good Intent* is a wreck, dark and iced. The *Constancy* is a working ship of the fleet. The *Second Wind* carries three hundred sick people on one engine, and every flat surface has somebody lying on it.

## Enemies who borrow a body

Seven kinds of enemy use another kind's model. Each has one mark that nobody else has, so that a player can see what's about to hurt them before it does. The browser hangs these on the upper spine (`BADGE` in `game/view.js`). Do the same with static meshes on the `spine_03` socket until they have models of their own.

| Kind | Body | Its mark | What it's telling you |
|---|---|---|---|
| Bulwark | trooper | A steel slab across the back, two yellow stripes | Long shots bounce. Get close, or get round |
| Cutthroat | raider | A red scarf, with a tail | It hides, and it comes back |
| Lobber | gunner | Three orange charges in a row on its back | Get off the red squares |
| Damper | trooper | A pack with a glowing blue ring | It drains Charge within five squares |
| Fencer | raider | A white sash, shoulder to hip | It answers a missed blow |
| Handler | raider | A gray box, a long aerial, a green light | Its hounds are lost without it |
| Binder | medic | Three violet coils | It can hold one of you still |

## Weather

- **Tern** has snow going past sideways, out of doors: light at Skerry (it thickens while the storm's up, between the dive and the night in the Keel), heavy on the White Mile.
- **Brendan's Rest** has sea mist coming in low: thick on the Stair and the causeway, thin in the orchard.
- **Ombra** has rain, but only once the collar's been settled. Before that, it mustn't look as though it might.

From 1.70 you don't have to work out which: after each `travel` the core sends `weather`, with `kind` (`snow`, `mist`, `rain` or null) and `hard` from 0 to 1, whenever it's changed. Draw what it says, and keep it until the next one. It's all in `rules/weather.js`.

From 1.71 the Winter Garden on the Perpetua does the same with `gloom`. When the roof closes (the film `petals`), it stays closed, and the lamps stay out: `shut` is true and `lit` is 0. Each of the three breakers brings back a third of them, and `lit` says how many. When it's over, `shut` is false, and the petals open again. While it's dark, the light that the captain carries does most of the work, so turn it up.

**The gate on the Last Step** (Ombra, from 1.71). Where the way down narrows to one square, at 10,4, two leaves of old iron stand open between two stone piers, with a bolt as long as your arm on the upper side. On the lower side the paint's been worn off in two bands, one at chest height and one at the height of a child's hands. There's a wooden bucket just below it, against the wall. A whole chapter is about these things, so build them to be looked at from a meter away.

**A crate laid for tea** (Ombra, the mere, from 1.71). Chief Harker's upturned crate, at 25,10: a flask, three steel cups, and his helmet on the ground beside it.

**Three small things that scenes are about** (from 1.72). A telephone on the wall of the Rain Office, at 18,5, under a card that says COMPLAINTS. A gray speaking box in the crew corridor on the Perpetua, at 15,6. And a goat in the meeting hall on Tern, near 15,6, loose, from the first time you go in.

## Who's who in a fight, at a glance

Seven sorts of enemy do one particular thing, and each carries a mark after its name, on the tag over its head. The browser draws them as plain characters, each in its own color. Use them as they are, or draw your own to match: what matters is that the same sort always has the same mark.

| Sort | Mark | Color | What it's telling you |
|---|---|---|---|
| `bulwark` | ▮ | #f0c020 | Long shots bounce off it |
| `cutthroat` | ◆ | #e0283a | It hides, and comes back |
| `lobber` | ●●● | #ff7a1a | Get off the red squares |
| `damper` | ◯ | #39b8ff | Drains Charge nearby |
| `fencer` | ╲ | #f6f2e6 | Answers a missed blow |
| `handler` | ⟟ | #46ff7a | Its hounds are lost without it |
| `binder` | ≋ | #a45cff | Can hold one of you still |

The list is `SIGN` in `game/view.js`. A unit's sort is its `kind` in `turn` and in `Data/enemies.json`.

## What the browser can't show you

The reference pictures are taken from above, with the walls cut low and the rooms mostly empty. Unreal has a camera at the captain's shoulder, so it has to add these:

1. **Ceilings and windows.** Every indoor place needs full-height walls and a ceiling. On the *Perpetua*, every outer room has a row of lit windows with stars going slowly past.
2. **Four ships that aren't the same ship.** Post Eleven, the *Good Intent*, the *Constancy* and the *Second Wind* share one kit. Tell them apart by who lives there. Post Eleven is spotless, and under-supplied. The *Good Intent* is bare: bunks stripped, notices up, biscuits counted. The *Constancy* froze with supper on the table. The *Second Wind* has four thousand people in it, and there's washing on every pipe.
3. **Five shapes of ice.** The browser repeats one boulder. Use a pressure ridge that runs in a line, a snow-capped boulder, a clear blue slab on edge, a low drift with a lip, and a hull with ice up to its windows. Hulls are the skyline on the Strand and at Skerry.
4. **A crowd that thins as you go down.** Forty or so on the Promenade in evening dress, thirty seated in the Meridian Room, a full house at the Little Opera. Then a dozen stewards below stairs, half a dozen in the Drive Gallery, and nobody you can see in the Baggage Hold until somebody coughs.
5. **The Stargazers' Walk is its roof.** Build the dome first and the floor second. Kill most of the room's own light, so that the glass shows the sky instead of the chairs.
6. **A lantern.** In the wood on Ombra the captain carries one from the Last Step on. It's small and amber, it reaches about ten paces, and it swings. Fungus marks the edge of every path.
7. **No two stand-ins alike in one room.** Sixty-three small parts in Act 2 share two plain figures. Each has a recipe in `ACT2.md`: use it for color, hat, and what they're holding.

