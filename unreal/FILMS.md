# The films

Short films carry the story from one part to the next. The rules ask for one with an `effect` message of kind `reel`: `with.k` is the film's name and `with.cap` is its words, one for each shot, in order. Words written all in capitals are a title card, not a caption. Answer `{}` when it has been seen. A tap goes on to the next shot, and Skip goes to the end.

The words live in `rules/reels.js`, so they are in the script. Never write a caption in Unreal.

## Act 1 (23 films, already staged in the browser)

`open`, `aboard`, `approach`, `hall`, `undock`, `crates`, `alarm`, `drones`, `inari`, `landing`, `dockin`, `clamps`, `morning`, `raid`, `prowl`, `sable`, `liftoff`, `grapple`, `below`, `both`, `named`, `boarders`, `homeward`.

`game/reel.js` has every shot of these: where the camera starts and ends, how long, and what moves. Build each one to match it. The gate to Earth closing is an effect of its own, `gateclose`, not a film.

## Act 2 (15 films and the flight, directed in the browser in versions 1.70 and 1.71)

These are no longer placeholders. `game/reel.js` has every one, under "Act 2, shot properly" and "Act 2's big moments": where the camera stands and what it looks at for each shot (`eye([where], [at what])`, in meters), how long it lasts, and what moves. Match the framing and the order. Make it look better than the browser can.

**How they're directed.** One idea to a film, and every shot adds something the last one didn't have. Our ship is there for size: small, clear of the thing you're meant to look at, and never across it. The camera moves slowly and once. The picture carries the meaning, and the caption says what the picture can't. Each goodbye answers its arrival.

**On a tall, narrow screen** our ship must still be wholly in the picture, except when she's coming in or going out on purpose. The browser slides her back in from the side (`inside` in `game/reel.js`), and stands further off for the flight. Worth doing the same for any screen narrower than 4:3.

Worlds are spheres with the painted surfaces in `unreal/Reference/planets/`. Light them from one side, always. No speed streaks when something's meant to be still.

### From orbit

| Film | Plays | The idea | Shots |
|---|---|---|---|
| `acttwo` | Start of Act 2 | You're shut out, and there are four ways on | 1. Title. The dead gate square on: a dark ring with one cold star in the middle. Two lines of ships' lights run up to it, and stop. We're small, below. 5.6 s. 2. Close on one red lamp, blinking on the ring; crane back and round to the left until the whole ring's in, and the queue is turning away, one after another, past us. 9 s. 3. We've turned round. Stars. Four roads draw themselves out from our nose: one gold, with a light at the end, then three cold blue. 9 s. |
| `perpetua` | Taking the tender across, the first time | Too big, and too bright | 1. She's a bright thing in the distance, and we come up from the bottom of the frame. 2. From underneath, drifting along her, with our ship going by below for size. 3. Close along the turning ring, near enough to count the windows. Every one is lit. Neve's line plays over the last of it, so hold on her. |
| `ombra` | Arriving at Ombra | One face to its sun | 1. Round out of the dark side until the lit side opens: desert, a belt of green, and black. 2. Along the edge, with Meliora's works strung over it like beads. 3. Over the dry side, with the curve of the world, and no cloud anywhere. Ombra must have no cloud at all here. |
| `tern` | Arriving at Tern | All that white, and one light | 1. White, filling the frame, and us on it like a fly. 2. Low over the ice to the horizon. 3. The night side. One warm light. Push in, a long way, and it turns out to be a town. 8.5 s. |
| `rest` | Arriving at Brendan's Rest | Everybody's come | 1. One blue world, and us. 2. Sea, and weather, and nothing. 3. One small pale island in its own lagoon, at evening, and every light in the sky going to it. |
| `left-pp` | The first time you leave her, once she's finished with | She becomes a star | One shot, from in front of our nose, looking back past us: she shrinks to a point, still lit. 9.5 s. |
| `left-om` | The first time you leave Ombra | It was mostly wood all along | 1. Looking back past us. 2. Swing round to the dark side as your eyes get used to it: the wood covers far more than the farms. There's cloud on it now, for the first time in twenty-six years. |
| `left-tn` | The first time you leave Tern | `tern` backwards | 1. Looking back past us. 2. Start on the town's lamps, close enough to count; pull back until they're one light; and the sun comes up over the edge behind it. 10 s. |
| `left-br` | The first time you leave Brendan's Rest | You're the only one going the other way | 1. Us, going out. 2. The island, and lights still coming in. |

| `flight` | Every trip between worlds, from 1.71 | The road, and where it goes | Short, about 7.5 s, and seen often, so it's never quite the same. `with.more.to` is where you're going (`pp`, `om`, `tn`, `br`, `ac`) and `with.more.n` counts the trips: take it modulo three. 1. One of three: she comes up past us and away; she passes over our heads; she swings round and lines up. 2. From behind, going away: the galaxy low across the frame, and one star straight ahead, the color of the world you're going to. She gets smaller until she's nearly it. The caption is how long it takes. This takes the place of the old `space` `flying`. |

### In the place, with the people who are there

These take the place of effects that used to have no camera of their own (`stumble`, `house`, `rain`, `unhinge`, `lamps`). The core still sends `house`, `rain` and `lamps` as effects as well: `house` just before its film, and the other two just after, to leave the place as it should be. Don't play anything for those if the film's just shown it. Put everybody back where they were at the end.

| Film | Where | The idea | Shots |
|---|---|---|---|
| `stumbles` | The Perpetua, the casino | The ship misses a step | 1. A row of full glasses on a dark shelf, close, with the crew out past them. The lights go. 2. The same, and the whole picture leans six degrees and comes back. The glasses slide an inch to the left. |
| `petals` | The Perpetua, the Winter Garden | The sky goes away | 1. The floor goes: a lurch, seen from the knees. 2. Straight up. Ten great petals come over, one after another, and the stars go out behind them. 3. Dark. One click. **The roof stays shut** (1.71): leave it shut and dark for the walk, and do what `gloom` says from then on. The petals don't quite meet: there's a gap the width of a hand in the middle, with one star in it, and the story uses it. |
| `house` | The Perpetua, the opera | How many of them, and how little of you | 1. From behind the captain, slowly in past the shoulder, to all those faces. 2. From the back row, over their heads: a tiny figure on a big stage. The spotlight comes on. |
| `rains` | Ombra, the Choir | One drop, and then all of it | 1. The captain, close. One drop goes by the face. Everybody looks up. 2. From the ground, looking up the trunks: it arrives. 3. Back and up, until they're small, in a wood full of rain. |
| `lampsout` | Tern, Skerry, at night | They go to her | 1. A lit window, across the street. It goes out, and a lantern comes out of the door. 2. High, over the whole hill: window after window goes out, and from each one a lantern sets off, all toward one house. 3. Down in the snow with them, walking, to Una's door. |
| `thedoor` | Brendan's Rest, the Door | A door can be a wall | 1. Moru from the side, with both hands on the hinge, and the Door over her. It shifts. 2. From the side, wide: she carries it out. It's more than twice her height. It lands, and the ground shakes. 3. From inside, through the arch where it used to be: the Door, standing in the field, and Moru with her hand on it. |

## Act 3 (7 films, words only in the browser)

In the browser these are still the words over a slow look at wherever the captain is standing. They are meant to be made properly here. Each row is one shot, in the order of the words. Secunda's ring is in `unreal/Models/` (`secunda.glb`; read the README there first).

| Film | Plays | Shots |
|---|---|---|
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
