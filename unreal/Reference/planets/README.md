# Planet surfaces

Flat maps to wrap round a sphere: longitude across, latitude down, 2048 by 1024, with no seam. Made by `python3 tools/planets.py`; change the numbers there and run it again for a different look. `preview.jpg` shows all three on a sphere.

| World | Color | Night side | Roughness | Also |
| --- | --- | --- | --- | --- |
| Ombra | `ombra.jpg` | `ombra-lights.jpg` | `ombra-rough.jpg` | |
| Tern | `tern.jpg` | `tern-lights.jpg` | `tern-rough.jpg` | |
| Brendan's Rest | `rest.jpg` | `rest-lights.jpg` | `rest-rough.jpg` | `rest-clouds.jpg` |

How to use them
- Color goes to base color. The lights picture goes to emissive, multiplied by how dark that side is, so that lamps only show at night. In the roughness picture white is rough and black is shiny: water and fresh ice glint.
- **Ombra keeps one face to its sun.** The sun must stand over the middle of the map (longitude 0), always, and the planet must not turn under it. The dry terraces are in the light, the old wood is in the dark, and the farms are the thin green band between.
- **Tern** has one light on the whole world, and that is Skerry. Don't add more.
- **Brendan's Rest** is nearly all sea. Put `rest-clouds.jpg` on a second sphere just outside the first (about 1.01 times the size), white, using the picture as opacity, and turn it a little faster than the ground.
- Add a thin blue rim of air in the material (a Fresnel term); it isn't painted in.
- Inari, Kestrel, Secunda and Earth are not here. Inari and Earth are seen in Acts 1 and 3; ask for them when those films are built.
