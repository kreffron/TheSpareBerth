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

# The Perpetua and Secunda (outsides only, for the films)

Kevin's own models, made in Meshy from the pictures in `unreal/Reference/exteriors/`. Nobody walks on these: they're for the shots in `unreal/FILMS.md` (`perpetua`, `left-pp`, `secunda`, `lanes`, `assembly`, and anywhere else either is seen out of a window).

- `perpetua-upper.glb` and `perpetua-lower.glb`: the liner, in two files with one origin (GitHub won't take one file over 100 MB). 3,390,000 triangles between them, 4K textures, 75 MB each. Nothing was simplified: the cut is by height, at Y = 0.108, and the triangles on either side meet exactly.
- `secunda.glb`: the wheel. 2,180,000 triangles, 4K textures, 80 MB.

Facts
- Import both halves of the *Perpetua*, then merge them into one static mesh with one material (both files carry the same textures, so keep one set and delete the other), and only then turn Nanite on. Left as two Nanite meshes, a hairline can open along the cut at a distance.
- Turn Nanite on for Secunda too. Don't decimate either.
- One material each (`Perpetua`, `Secunda`). +Y is up in the files.
- The *Perpetua* is 1.9 units tall and 1.28 across. The bridge lantern is at the top (+Y) and the drive bell at the bottom. The tender pad sticks out along +Z, so her spine is not on the origin: it stands at about Z = -0.10. Turn her about that line, not the origin, or she wobbles.
- Secunda is 1.9 units across and 0.4 thick, lying flat, with her axle along Y through the origin. Turn her about Y: once in three minutes, as the film says.
- Scale is up to the shot. The story's sizes (a liner of nine decks, a wheel ten miles across) are far bigger than anything worth building to scale, so pick what reads well and keep the camera's distance honest.
- They come lit. Each has an emissive picture made from its own colours: on the *Perpetua* the window bands, the glass dome and the portholes glow warm; on Secunda the city on the inside of the rim does. Strength is 1.5 in the file. In space, turn it up to 6 or so and let bloom do the rest, as with the black ship.
- The `secunda` film wants one slice of the rim dark. Do that in the material (mask the emissive by angle round Y), not in the file.
- Neither has glass as a separate part. The dome on the *Perpetua* is painted, not see-through; it glows instead.

To refresh either from a new Meshy download: `node tools/glow.mjs in.glb out.glb 2048` (set `NAME=Perpetua` or `NAME=Secunda` for the material's name), and for the liner then `node tools/splitglb.mjs out.glb perpetua-upper.glb perpetua-lower.glb`.
