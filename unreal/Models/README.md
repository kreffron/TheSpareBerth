# The black ship (the Spare Berth from the end of Act 1 on)

Two files, one origin. Import both, drop both at the same spot with no offset, and they fit.

- `anchor-hull.glb`: Kevin's own model of Commander Sable's ship, 860,000 triangles, 4K textures. Turn Nanite on when importing. Don't decimate it.
- `anchor-top.glb`: what's left of the old ship (the cockpit capsule, without its engines), and the name: SPARE on one wing, BERTH on the other. Nanite is fine, but the cockpit glass must stay a normal translucent mesh, so split the `Glass` material out.

Facts
- In the files, +Y is up and the nose points along +Z. Unreal's importer turns that round: afterward make sure the nose points along +X, and turn the two together if it doesn't.
- As modeled she's 29.4 units long and 27.4 across. Inside, the map is 54 tiles nose to tail at 1.5 m a tile, so scale the pair by 2.75 if the outside ever has to match the inside (81 m). For shots in space, any size will do.
- The landing pad on the nose is the spare berth. It should glow: amber, about the color FFA640. The dome on the left wing (the lookout) should glow teal, 56C8D0, and the one on the right (the plants) green, 6FD872. The long dome on the nose is amber. Engines burn orange, FF8A4A.
- "Left" is left when you're facing the nose.
- Before the theft (flag `anchor` not set) the ship is the old one, `explorer-ship`. After it, use these.

To refresh them: `tools/anchorpack.mjs` in the game's source makes both from the Meshy download.
