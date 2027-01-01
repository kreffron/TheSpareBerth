# The black ship (the Spare Berth from the end of Act 1 on)

Two files, one origin. Import both, drop both at the same spot with no offset, and they fit.

- `anchor-hull.glb`: Kevin's own model of Commander Sable's ship, 860,000 triangles, 4K textures. Turn Nanite on when importing. Don't decimate it.
- `anchor-top.glb`: what's left of the old ship (the cockpit capsule, without its engines), and the name: SPARE on one wing, BERTH on the other. Nanite is fine, but the cockpit glass must stay a normal translucent mesh, so split the `Glass` material out.

Facts
- In the files, +Y is up and the nose points along +Z. Unreal's importer turns that round: afterward make sure the nose points along +X, and turn the two together if it doesn't.
- As modeled she's 29.4 units long and 27.4 across. Inside, the map is 54 tiles nose to tail at 1.5 m a tile, so scale the pair by 2.75 if the outside ever has to match the inside (81 m). For shots in space, any size will do.
- She comes lit: the hull has an emissive picture of its own (the landing pad and the long dome amber, the left dome teal, the right one green, the windows, the red lamps, and five orange engines), at strength 1.5. In the dark, turn the strength up to 6 or so and let bloom do the rest. For a light that falls on things, put an amber point light (FFA640) just above the landing pad, which is the spare berth.
- "Left" is left when you're facing the nose.
- Before the theft (flag `anchor` not set) the ship is the old one, `explorer-ship`. After it, use these.

Kevin also has the whole ship as one file, `Spare_Berth_2_0.glb`. It's the same two pieces joined up. Use the two here: it's easier to keep the cockpit's glass apart.

To refresh them: `tools/anchorglow.py` lights the Meshy download, and `tools/anchorpack.mjs` makes the pieces.
