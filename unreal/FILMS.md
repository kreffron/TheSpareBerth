# The films

Short films carry the story from one part to the next. The rules ask for one with an `effect` message of kind `reel`: `with.k` is the film's name and `with.cap` is its words, one for each shot, in order. Words written all in capitals are a title card, not a caption. Answer `{}` when it has been seen. A tap goes on to the next shot, and Skip goes to the end.

The words live in `rules/reels.js`, so they are in the script. Never write a caption in Unreal.

## Act 1 (23 films, already staged in the browser)

`open`, `aboard`, `approach`, `hall`, `undock`, `crates`, `alarm`, `drones`, `inari`, `landing`, `dockin`, `clamps`, `morning`, `raid`, `prowl`, `sable`, `liftoff`, `grapple`, `below`, `both`, `named`, `boarders`, `homeward`.

`game/reel.js` has every shot of these: where the camera starts and ends, how long, and what moves. Build each one to match it. The gate to Earth closing is an effect of its own, `gateclose`, not a film.

## Acts 2 and 3 (16 films, words only in the browser)

In the browser these are the words over a slow look at wherever the captain is standing. They are meant to be made properly here. Each row is one shot, in the order of the words.

Two models are used here that nothing else uses: the *Perpetua* and Secunda's ring. Both are in `unreal/Models/` (`perpetua-upper.glb` with `perpetua-lower.glb`, and `secunda.glb`; read the README there first). The pictures they were made from, and the page that draws them, are in `unreal/Reference/exteriors/`. Planets are spheres with a surface material and clouds; they need no model. The surfaces for Ombra, Tern and Brendan's Rest are painted and in `unreal/Reference/planets/`, with a README that says how to use them.

| Film | Plays | Shots |
|---|---|---|
| `acttwo` | Start of Act 2, at Halfway Station | 1. Title card over black. 2. The shut gate: a dark ring where the light was, with ships turning away from it. 3. The chart table aboard, with one light on it and three places where lights should be. |
| `perpetua` | Taking the tender across, the first time | 1. The tender's window, and a bright point ahead. 2. Slow approach from below: nine tiers of light hanging from a spine, lifeboats under each like drops. 3. Track up past the Promenade tier to the glass dome. Every window is lit. End on the tender pad. |
| `left-pp` | Leaving the *Perpetua* for good | 1. From the Spare Berth's stern: the liner shrinking, every light still on. |
| `ombra` | Arriving at Ombra | 1. The planet from orbit: brown, with a dark green band. 2. Down through thin cloud to the terraces: dust, dry channels, pipes with the company's mark. 3. A terrace at noon, a washing line, nobody looking up. |
| `left-om` | Leaving Ombra | 1. Climbing away from the terraces. 2. The wood below them, far bigger than the terraces, from high up. |
| `tern` | Arriving at Tern | 1. The planet from orbit: white. 2. Low over the ice toward a line of dark shapes. 3. The town: hulls turned upside down for roofs, a lamp in most windows, snow blowing between. |
| `left-tn` | Leaving Tern | 1. Rising over the town at night. 2. Higher: the lamps as points you can count. |
| `rest` | Arriving at Brendan's Rest | 1. The planet from orbit: nearly all sea. 2. Down to the water: boats of every kind, and more coming in. 3. The Stair going up out of the sea, with people sitting on it, and the Door at the top standing open. |
| `left-br` | Leaving Brendan's Rest | 1. Climbing away from the Stair. 2. The top of it: a blanket hung where the Door used to be. |
| `secunda` | Arriving at Secunda | 1. Title card over black. 2. A point of light that becomes a wheel: ten miles across, six spokes, a hub with docking arms, turning once in three minutes. 3. Title card over the wheel. One slice of the rim is dark. Five fleets sit nose to nose at the docks. |
| `parade` | First time on the Long Parade | 1. Street level, looking along it. 2. Tilt up: the street climbs away up the sky at both ends, and the far side of the ring hangs overhead as a line of lamps. This is the one place the curve of the floor must be seen. |
| `lanes` | Entering the Lane Hall | 1. A round room as big as a cathedral. 2. In the middle, turning, a model of every lane: forty-one wires of light should be lit, and nineteen are. |
| `assembly` | The morning of the vote | 1. A bell. Empty benches. 2. Title card. 3. The chamber filling: three thousand people, five sets of colors, everybody already talking. |
| `earth` | Coming out of the last lane | 1. Nothing in the windows, and then stars. 2. Earth ahead. It is not blue: gray, with some brown in it, and one thin bright edge where the sun catches it. |
| `chicago` | Going down the ramp in Chicago | 1. Title card over the lake at night. 2. The pier: a big wheel with no lights on it, and one flashlight at the end, going on and off. |
| `dunes` | The last scene | 1. Dunes, and the lake, at sunset. A fire on the sand, and a lot of people round it. |

## Rooms that curve

The *Perpetua*'s decks are round. Four of her rooms have `bend` in `Content/Data/places.json`: the Promenade, the Long Corridor, the Ninth Deck and the Stargazers' Walk. The number is the radius, in squares, of the circle that the room's long side is wrapped round. Build the room from the same squares and the same positions, drawn round that arc, with the windows on the outside. The rules go on treating it as straight: don't bend anything they send. A `bend` of 0 means a straight room.

Secunda's floors curve too, but over a whole street it is less than a yard. Don't bend her rooms. Show the curve in the distance, as the `parade` film does.
