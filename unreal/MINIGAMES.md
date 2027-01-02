# The games you play with your hands

Eleven of them, in every act. The rules for all of them are finished, and they run in the same JavaScript as the rest of the game. Unreal draws what it's told and sends back what's being pressed. Nothing below needs a rule written in Blueprint or C++.

Read "Games you play with your hands" in `core/PROTOCOL.md` first. It's the same loop for every one of them. **Build one, say so in `screens`, and the other ten stay as dice until you get to them.** `tests/games.test.js` plays every one through the same messages, so it's a working example of each.

Build them in this order. It's close to the order a player meets them. Hacking comes up the most, and the lock is the simplest to start on.

| | `screens` name | Where it first turns up | How often |
|---|---|---|---|
| 1 | `lock` | Kestrel, Act 1 | A few doors, and every lock in the sneaking |
| 2 | `hack` | Kestrel, Act 1 | All through the game |
| 3 | `sneak` | Shaft Nine, Act 1 | Six places, to the last act |
| 4 | `fly` | Inari's ring, from the ship's chart | Seven runs |
| 5 | `tables` | The Meridian Room, the *Perpetua* | Nineteen, the Orrery, Miss Fortune |
| 6 | `race` | Lantern Landing on Ombra, and the White Mile on Tern | Punts, then ice yachts |
| 7 | `bells` | Brendan's Rest | Four methods |
| 8 | `arcade` | Secunda Control, and Union Station in Chicago | The chair, and the sock |

Every one needs three things round it: a way out (`quit`), a "let the dice do it" button (`skip`), and one line of text that says what to do. Colors are never the only signal: pair each with a shape or a sound.

## 1. Lock

**Look.** Close on the lock, cut away so that you can see the pins on their springs. Two hands, one pick. The room goes dark and quiet behind it. Brass for Kestrel, steel for the Protectorate, a wooden one at the Rest.

**Opens with** `pins`, `picks`, `skill`, `band` (how close counts), `title`.
**State:** `pins[]`: `y` (0 to 1, how far it's lifted), `set`, `jam` (seconds until it lets go), `stiff` (this is the one holding the barrel; only told to somebody with skill 4 or more), `line` (where it has to go; only told at skill 9 or more). `hum` (0 to 1): how near the pin under your pick is to its line. Make that a sound and a shake in the controller. It's the whole game for a beginner. `picks` left.
**Hands:** `{"pin":1,"lift":0.5}`. Left stick chooses the pin and the trigger lifts it. Leave `pin` out when nothing's being touched. `{"drop":true}` when the player lets go altogether: the last pin falls.
**Events:** `touch`, `near`, `set`, `slip`, `snap`, `open`.

## 2. Hack

**Look.** Boxes joined by wires, drawn in light on whatever glass the machine has. You come in on the left, and what you want is on the right. When something notices you, a red light sets out from the far end.

**Opens with** `nodes[]` (`x`, `y` from 0 to 1, `kind`: `in`, `box`, `cache` or `core`, and `strength` 1 to 5) and `links[]`.
**State:** each node's `mine`, `lost`, `wall`, `can` (you could take it now), `canWall`, `time` (seconds to take it), `risk` (chance that it notices). `job` (what you're doing, and how far along), `spikes`, `alarm`, `trace` (`from`, `to`, `part`), `left` (seconds until it finds you).
**Hands:** `{"take":4}`, `{"take":4,"spike":true}` (at once and unnoticed, and you've only got one to three), `{"wall":2}`.
**Events:** `got`, `cache`, `alarm`, `wall`, `lost`, `in`, `out`.

## 3. Sneak

**Look.** The place itself, in third person, with the camera higher than usual. Each guard has a fan of light on the floor for what they can see: `far` tiles long, `half` radians to each side. Dark tiles are darker. Boards that squeak look loose.

**Opens with** `place`, `start`, `guards[]` with their `beat`, `jobs[]` (what has to be done, in order; `extra` ones can be missed), `dark[]`, `squeak[]`.
**State:** `seen` (0 to 1; the eye at the top of the screen), `inDark`, `guards[]` (`x`, `y`, `face`, `alarm`, `state`: `beat`, `hear`, `go`, `look` or `out`), `bolts`, `holds`, `near` (a job you could do from here), `behind` (somebody you could put to sleep), `grip` (seconds until your arm comes free), `main` (where to go next), `lock` (the lock's own state, while you're at one).
**Hands:** this is the one where you move the captain yourself, with Unreal's own character and collision. Send where they are, in tiles: `{"x":20.4,"y":21,"moving":true,"move":"slow"}`. `move` is `slow`, `walk` or `run`. Slow is 2.75 m a second and walk is 4.7. Also `{"use":true}`, `{"hold":true}` and `{"bolt":[24,18]}` (up to nine tiles). While `lock` is there, send the lock's `pin` and `lift`, or `{"leave":true}`.
**Events:** `what` (somebody's seen something), `heard`, `shrug`, `squeak`, `body`, `asleep`, `picking`, `open`, `forced`, `did`, `caught`.
**If you're caught,** `{"t":"sneak-again"}` asks whether to try that again. `{"yes":true}` starts the same place afresh. `{}` stands your ground, and that's a fight.

## 4. Fly

**Look.** Behind the *Spare Berth*, close. Seven skies: rock, the Dues boats, the liner's ribs, pollen, ice, wreckage, and the Throat.

**Opens with** `length` in meters, `wide` and `high` (you can go this far from the middle), `look`, `crew` (who's on the gun, and who's in the engine room).
**State:** `s` along the run, `x`, `y`, `hull`, `shield`, `boost`, `got`, and `things[]` within 140 m: `k` is `rock`, `big`, `mine`, `pod`, `rib`, `crate`, `sack` or `cell`, and `s` is meters ahead of you. `foes[]`, `fire[]` and `shots[]` (each `[ahead, x, y]`), and `arc`: where the lightning's about to be.
**Hands:** `{"x":-1,"y":0.2,"fire":true,"boost":false}`. The guns lean toward whatever's nearest to where you're pointing.
**Events:** `smash`, `got`, `cell`, `shield`, `hull`, `shot`, `hit`, `down`, `foes`, `boss`, `through`, `clang`, `arc`, `strike`, `home`, `lost`.

## 5. The tables

**Look.** The Meridian Room: green baize, brass, and a good deal of hush.

- **Nineteen.** Cards to nineteen; faces are worth nothing. Suits 0 to 3 are Comets, Moons, Stars and Anchors. 10 to 13 are the Steward, the Swan, the Lady and the Ship. Rafael deals, and he's sorry about all of it. Moves: `deal` with a `bet`, then `hit`, `stand`, `double`, `read` (an Insight throw: `hint` comes back as `hit`, `stand` or `nothing`).
- **The Orrery.** Six worlds on brass arms, round a lamp. `{"do":"spin","bets":{"w1":20,"in":40}}`: `w0` to `w5` pay six times, and `in` and `out` (the inner and outer three) pay twice. `world` −1 is the dark cup in the middle. That's Earth, and everybody loses.
- **Miss Fortune.** Three reels and a brass handle. `{"do":"pull","bet":20}`. `at[]` is where each reel stops, and `symbols[]` what's showing.

## 6. Race

**Look.** On Ombra, flat-bottomed punts on black water, by lamplight. On Tern, ice yachts in hard sun: the setup says `ice`.

**Opens with** `river[]`, one entry for each meter: `[x, z, heading, half-width]`. Build the banks from it. `things[]`: `stump`, `lily`, `lamp`, `fast` and `snip`, `s` along and `d` across.
**State:** `boats[]` (you're the first) with `x`, `z`, `turn`, `v`, `wind`, `pole`, `bump`; `place`; `gone` (lamps you've had); `sway` (where the moving ones are).
**Hands:** `{"steer":-1,"push":true}`. Leaning on the pole goes faster, and uses up your wind.
**Events:** `ding` (a lamp), `knock`, `rub`, `scrape`, each with the `boat`.
Count down from three before you send the first `dt`. Nothing moves until you do.

## 7. Bells

**Look.** The ringing chamber at the Rest: a ring of ropes, and somebody on every one but yours. The bells themselves are never seen, only the ropes going up through the ceiling.

**Opens with** `strikes[]`: every strike of the whole touch (`t`, `bell`, `mine`), `rows[]`, `ease` (how far out still counts as good).
**State:** `t`, `hits`, `near`, `miss`, `next` (the next one that's yours, and when).
**Hands:** `{"pull":3}`, or `{"pull":[3,6]}` in the one with two ropes.
**Events:** `ring` with the `bell`, `pull` with `how` (`good`, `near` or `early`), `missed`.
Play the sound when `ring` or `pull` comes. Don't guess from the clock: the ear hears ten milliseconds.

## 8. Arcade

- **`sock`.** Union Station, Chicago: nine pitches, or three outs. State: `ball.part` goes from 0 to 1, and 1 is the plate. `base[]`, `strikes`, `outs`, `runs`, `fly`. Hands: `{"swing":true}`. Within 55 thousandths of a second is through the roof.
- **`standby`.** Secunda Control: a round glass table with six arms. Sixteen ships want to come in. State: `ships[]` (`fleet`, `angle`, `out`, `left`: how much patience), `arms[]`. Hands: `{"pick":4}`, then `{"land":2}`. Dray and Landfall next to each other is a row, and takes more than twice as long.

Both send the words to show in each event's `text`.

## What to look for in the public libraries

None of these needs a model of its own. They're all plain things, so a library one will do. Keep to ones marked CC0 or CC BY, and put each in `game/credits.js`.

| Game | Plain things it needs |
|---|---|
| Lock | A padlock, a door lock cut in half, a lock pick |
| Hack | Nothing. It's drawn in light |
| Sneak | Nothing new |
| Fly | Three rocks, a sea mine, a crate, a mail sack, a small patrol boat |
| Tables | A card table, playing cards, chips, an orrery, a slot machine with a handle |
| Race | A punt and a pole, a tree stump, water lilies, an oil lamp, an ice yacht |
| Bells | A bell rope with a woolen grip, a church bell |
| Arcade | A broom handle, a sock, a round table, a swivel chair |
