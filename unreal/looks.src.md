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
