# How the story talks to whatever is drawing it

The whole game (story, choices, dice, fights, levels, saves) runs in `core/host.js` and draws nothing. It sends messages out as JSON and gets answers back as JSON. The browser game is one face for it. Unreal is another.

- `node tools/core.mjs` bundles it into one file, `unreal/SpareBerth/Content/Core/spareberth.js`. That file needs no browser and no Node.
- `tests/core.test.js` plays the whole game through these messages.
- `unreal/CoreLib` does the same from C++, with the small engine Unreal will use.

## The one rule

A message with a number in `reply` is waiting. Nothing else happens until you send `{"t":"answer","reply":<that number>,"value":{…}}`. A message without `reply` is news: show it and carry on. An answer that makes no sense gets `refused`, and the question is asked again (in fights) or falls to the last option (in talk).

## In

| Message | What it does |
| --- | --- |
| `{"t":"begin","seed":1,"hero":{"name","look","origin","background","cls","path"}}` | A new game |
| `{"t":"load","data":"…"}` | Carry on from a save |
| `{"t":"answer","reply":n,"value":{…}}` | Answer whatever is waiting |
| `{"t":"stamps","on":true}` | “I’ve got the button for stamps.” Send it once, before `begin` or `load`. Until you do, `again` is never asked |
| `{"t":"screens","has":["crew","lock"]}` | “I’ve built these screens.” Send it once, before `begin` or `load`. `crew`, and the hands-on games: `lock`, `hack`, `sneak`, `race`, `fly`, `bells`, `tables` (all three on the *Perpetua*) and `arcade` (the sock and the chair). Until you say that you have one, it’s a question or a throw of the dice instead, so they can be built one at a time |

## Out, and waiting for an answer

| `t` | What’s in it | Answer |
| --- | --- | --- |
| `line` | `who` (an id, or null for the narrator), `name`, `text`, `radio` (they’re aboard, not here), `came` (they’ve just walked up), and for the narrator’s lines only `how`: `act` (somebody does something you could watch, so stage it and don’t read it out) or `tell` (give it to the narrator). It’s a first guess from `core/narrate.js` and it’s cautious: about one narrator line in twelve comes out `act`. `*Stars*` mean italics | `{}` when the player moves on |
| `choice` | `text`, `note`, `options[]`: `id`, `text`, `tag`, `note` (a line of small print under the answer, or null), and for a dice roll `skill`, `dc`, `bonus`, `who`, `advantage` (1, 0 or −1), `chance` (0 to 1), `help` (who’s lending a hand, or null) | `{"index":n}` or `{"id":"…"}` |
| `again` | A throw’s come back, and they’ve got `stamps` to spend. It follows the `rolled` that failed | `{"yes":true}` to put a stamp on it and throw again, or `{}` |
| `walk` | You’re free to walk about: `place`, `x`, `y`, `goal`, `party[]`, `people[]`, `spots[]` (`id`, `x`, `y`, `label`, `kind` main or side) | `{"go":"<spot id>"}`, `{"do":"rest","full":true}`, `{"do":"save"}`, or anything from the menu: see “The menu” below |
| `turn` | Somebody’s turn in a fight. See below | See below |
| `effect` | `kind` and `with`: something to see, such as a door blowing in or rain starting. game/explore.js, `show_`, says what each one looks like | `{}` when it’s been seen |
| `levelup` | `level`, `hero`, `sheets` | `{choices:{<who>:{…}}}`, or `{}` to take every suggestion. See “Levelling up” below |
| `crew` | Only if you’ve said that you have it (`screens`). Who comes ashore. `people[]`: `id`, `name`, `cls`, `level`, `with` (coming now), `hp`, `rank` (Crew, Friend, Trusted or Sworn), `aboard` (what they do for the ship if they’re left), `owed` (levels waiting for them). `now[]`, `places` (three, or fewer), `fresh` (somebody who’s just joined, or null) | `{"crew":["juno","neve","cass"]}`, exactly `places` of them, in the order they should walk. `{}` leaves it as it was |
| `chart` | `worlds[]`: `id`, `name`, `shut`, `here`, `state`. `lanes`: `open` and `all` (how many of the forty-one lanes are left; show it on the chart), or null before Act 2 | `{"id":"…"}` or `{"id":null}` |
| `shop` | `name`, `text`, `money`, `goods[]` (`id`, `name`, `note`, `price`, `can`), `spare[]` (what you could sell, with `price`), `junk` (how many plain spares), `odds` (what the odds and ends would fetch) | `{"buy":"<id>"}`, `{"sell":"<id>"}`, `{"junk":true}` to sell every plain spare, `{"odds":true}` to sell the odds and ends. It’s asked again each time, until `{}` to leave |
| `loot` | `name`, `items[]`: `name`, `note`, `rare` | `{}` takes the lot, `{"take":[0,2]}` takes those, `{"leave":true}` leaves it there |
| `bench` | The workbench aboard. `money`, `scrap`, `ship[]` (changes to the ship), `fittings[]` (each person’s slots, and what would go in them), `make[]`, `work[]` (gear that could be better), `bits[]` (gear that could be scrap), `parts` (scrap in your odds and ends) | `{"ship":id}`, `{"make":id}`, `{"work":id}`, `{"bits":id}`, `{"strip":true}`, or `{"who","slot","id"}` to fit something (`id` null takes it off). Asked again each time, until `{}` |

## Cutscenes

An `effect` with `kind` `reel` is a short film between two scenes. `with` holds `k` (which one), `cap` (the words, one for each shot, in order) and sometimes `more` (who's standing where when it ends, so the next scene or fight starts without a jump). `k` `hold` means go to black and stay there while the next place loads. What each film shows, shot by shot, is in `game/reel.js`; the words are in `rules/reels.js`. Until a film is built in Unreal (a Level Sequence is the right tool), show its words on black and answer `{}`. Everything still makes sense without the picture. Every film, with what each shot ought to show, is listed in `unreal/FILMS.md`.

## The menu

While `walk` is waiting, answer it with `{"do":"page","id":"journal"}` and the page comes back as news: `{"t":"page","id":"journal",…}`. Then `walk` is asked again, with a new number, so the menu can stay open for as long as you like. Opening a page changes nothing.

| `id` | What’s in it |
| --- | --- |
| `character` (with `who`) | Level and `xp` (`got`, `of`, `to`, `part`), the numbers, `abilities[]`, `skills[]`, `trees[]` with every step, `tree` (steps taken), `points`, `knacks[]`, `techniques[]`, `powers[]`. For the captain, `reputation`: a title, three `scales[]`, and what being known does. For anybody else, `friend`: their rank, and the steps of it |
| `crew` | `crew[]`: `aboard`, `rank`, `next` (how many more good turns, and to what), `last` (the last thing that changed their mind), `heart` (if there’s anything to say), `leaving`, `job`. And `gone[]` |
| `inventory` (with `who`) | `gear[]`: each slot, what’s `on` (or what was `issued`), its numbers, and `choices[]`, each with the `changes` it would make. `sets[]`, `fittings[]`, `spare[]`, `medkits[]`, `bag[]`, `odds`, `keepsakes[]`, `gifts[]` |
| `journal` | `goal`, `lanes`, `story[]`, and the side missions in four lists: `now`, `done`, `late` (you promised, and didn’t come in time) and `behind` (you left the world). `now[]` has `worldName`, `starred`, `followed`, and `ends` (it closes when you leave for Secunda). `decided[]`, `standing[]` |
| `know` | `pages[]`, what you’ve learned about the world, and `help[]`, how the game works |
| `map` | `travel[]`: where you could go straight to. The plan of the place is in `Data/places.json`, and the markers are `walk`’s `spots[]` |

To do something from a page, answer `walk` with `{"do":"act","act":…}`. The page to draw again comes back, or `refused`.

| `act` | With | |
| --- | --- | --- |
| `wear`, `off` | `who`, `id` | Put gear on, or take it off |
| `best` | `who` | Wear the best of what’s spare |
| `fit` | `who`, `slot`, `id` | A fitting. `id` null takes it out |
| `star` | `id` | Keep it out of the junk |
| `hand` | `from`, `to` | Pass a medkit across |
| `medkit`, `eat` | `who`; `id` for food | Get some health back |
| `give` | `who`, `at` | A present, from `gifts[]` |
| `train` | `who`, and one of `tree`, `ranks`, `boosts`, `knacks`, `stunts`, `powers` | Change your mind about what’s been learned. Send the whole list |
| `follow` | `id`, or null | The mission with the marker |
| `decides` | `who`, `on` | Whether they fight by themselves |

`{"do":"travel","to":"<place id>"}` goes to one of the map’s `travel[]`.

## Games you play with your hands

`unreal/MINIGAMES.md` says what each one looks like, what its `state` and `in` hold, and what to build it from. They all go round the same way:

1. `{"t":"game","kind":"lock",…,"state":{…},"reply":n}` opens it. Everything that won't change is in this one.
2. Each frame, answer with the time gone by and what's being pressed: `{"dt":0.016,"in":{…}}`.
3. `{"t":"frame","kind":"lock","state":{…},"events":[{"k":"set","pin":2}],"reply":n}` comes back. Draw the state, play a sound for each event, and go to 2.
4. `{"t":"game-over","kind":"lock","how":"over","state":{…},"events":[…],"result":{…}}` is news. The story carries on by itself.

Answer `{"quit":true}` at any time to walk away. Answer the first message `{"skip":true}` to let the dice do it: put that on a button, for anybody who can't play it or doesn't want to. `dt` can be up to a quarter of a second, and it's cut into sixtieths, so a slow machine gets the same game.

The three `tables` have no clock. Each asks `{"t":"table","kind":"nineteen","money":…,"stakes":[20,60],"state":{…},"moves":["hit","stand"]}`, and the answer is a move: `{"do":"hit"}`.

## Two ships

Until the end of Act 1 the ship is the place called `ship`. After the theft it's `anchor`, in `travel`, `walk` and `fight` alike. Both are in `Data/places.json`. `anchor` has two floors on one grid: rows 0 to 15 are upstairs (what's left of the old ship, cream and teal), and rows 18 on are downstairs (black and red). They never see each other, so build them as far apart as you like, or one above the other. The spots `stair-down` and `stair-up` take you between them: you get an `effect` of kind `climb` with `with` 1 (go dark), then `stand` with the new square, then `climb` with 0 (fade back in). How each room is furnished is in `game/homes.js` (`ABOARD`, `ROOMS`) and `rules/places.js` (`anchor`), and what she looks like outside is in `unreal/Models`. A fight never crosses floors: the rules put both sides on the floor the captain is standing on, which is the spot they last went to.

## Out, just so you know

`party`, `travel` (place, x, y), `weather` (`kind`: `snow`, `mist`, `rain` or null; `hard` from 0 to 1; sent after a `travel` whenever it changes, so draw what it says and keep it until the next one), `gloom` (`shut`, and `lit` from 0 to 1: the Winter Garden has closed its roof and put its lamps out. Keep it that way, a third brighter each time `lit` goes up, until `shut` is false. Everybody needs a hand lamp while it lasts), `stand` (x, y), `goal`, `note`, `xp`, `rolled` (roll, dice, bonus, total, dc, ok; `dice` holds two when there’s an edge, and `roll` is the one that counted; `sure` means it couldn’t have gone wrong, so don’t show a throw; `again` means it’s the second try; `stamps` is how many they could still spend on this one), `sound`, `music`, `tip`, `saved` (keep `data`), `summary` (end of an act), `the-end`, `refused`, and `fault`, which is always a bug: log it.

The party can change without anybody joining or leaving for good. On Secunda one of the crew is held for a few chapters (`S.held` in a save): they are in neither the crew nor the people left aboard, they say nothing, and the first of the people left aboard comes along in their place. A `party` message follows each change, so draw whoever it lists.

## Fights

`fight` opens one: `place`, `opening` (did your clever start work), `intro`, `state`. Then for each hero:

`turn` has `unit` (whose), `ready[]` (who else could go now), `strikes` (attacks left in this action), and

- `moves[]`: every square they can reach. `d` steps, `seenBy`, `coveredFrom`, `threat` (damage to expect there), `red` (something’s about to land on it).
- `actions[]`: `id`, `name`, `on` (greyed out if false), `cost` (action, bonus, attack, free), `aim`:
  - `unit`: pick one of `targets[]`. A weapon’s targets carry `chance`, `damage` and `because` (the reasons for the number, for the tooltip).
  - `tile`: pick one of `tiles[]`. `radius` is how far it spreads.
  - `group`, `none`: nothing to pick.
- The blast charge on their belt is the action `belt` (`kind: "belt"`, `aim: "tile"`, `radius` 1, `left` how many). It’s separate from `throw:<kind>`, which uses up a special one from the bag. Everybody gets theirs back at the start of each fight.
- `plans[]`: what each enemy means to do, to draw over its head.
- `state`: everybody and everything, after whatever just happened.

Answers: `{"do":"move","to":[x,y]}`, `{"do":"<action id>","target":"<unit>"}`, `{"do":"<action id>","tile":[x,y]}`, `{"do":"swap","unit":"<ready one>"}`, `{"do":"auto"}` (let them play it themselves) or `{"do":"end"}`.

`events` is what happened, in order, to be played as animation: `step`, `attack`, `hurt`, `heal`, `shield`, `drop`, `round`, `power`, `stunt`, `strike`, `warn`, `slide`, `boom`, `break`, `windup`, `land`, `quit` and so on. game/battle.js, `act`, shows how the browser plays each one. `state` in the same message is how things stand once they’ve all been played.

**Cover that breaks.** `break` has `x`, `y` and `now`: `low` (high cover that’s been knocked down to half its height) or `none` (gone: the square can be walked on). One blast sends several at once. `state.broken[]` is every square that’s changed since the fight began, with how it is now, so a screen that joins late can catch up. Walls never break.

**A pulled pin.** `windup` with `kind: "nade"`: `u` is who threw it, `tiles` the squares it’ll cover, `c` the middle. They stay in `state.danger[]` until the matching `land` at the start of that enemy’s next turn. If the enemy goes down first, it never goes off and the squares just leave `state.danger`. `fight-over` closes it with `won`.

## Space

Squares are 1.5 m. `x` goes right, `y` goes towards the camera, and 0,0 is the back left corner. `height` in a unit is meters above the floor.

## Not in here yet

Difficulty is Normal.

## Levelling up

Everybody goes up together. One `levelup` message carries a sheet for the captain (`who: "you"`) and one for each of the three people with them. `unreal/LEVELUP.md` describes the screen.

**Who decides.** The player levels everybody by hand unless they ask otherwise, and they are asked afresh at every level and for every person. So each sheet needs two ways out: the choices made by hand, or a “suggested” button that sends nothing for that person (`choices` without their id, or an empty object), in which case every `suggest` is taken. Show afterwards what was chosen for them.

**Somebody left aboard** isn't in the message. Their levels wait. The first time they're taken ashore, one `levelup` message arrives for each level they missed, oldest first, with `late: true` and only their sheet.

Each sheet: `who`, `name`, `cls`, `className`, `level`, `gains` (lines to show, hit points first), `grown` (what their path gave them this level, or null), and `asks`, a list of questions. Every question has `what`, `ask` (the words for the heading) and `suggest` (what would be chosen if nobody answered).

| `what` | When | Also carries | Answer with |
| --- | --- | --- | --- |
| `path` | level 3 | `locked: true`, and `from`: three of `{id,name,text,grows:[{level,name,text}]}`. `grows` is what the path will bring at 7, 11, 15 and 19 | `path: id` |
| `abilities` | 4, 7, 10, 13, 16, 19 | `points` (2), `max` (20), `main`, `scores`: `[{id,name,now}]` | `abilities: [id, id]` (the same one twice is allowed) |
| `tree` | every even level | `need` (how many steps to take), `have`, `free`, `trees`: three of `{id,name,text,symbol,steps:[{id,name,text,symbol,state}]}`. `state` is `have`, `open` (can be taken now) or `shut` (`free` is no longer used: paths and trees share nothing) | `tree: [step ids]`, in the order taken. A step only counts if the one before it is held |
| `ranks` | every odd level from 3 | `points`, `cap` (5), `skills`: sixteen of `{id,name,ability,use,often,bonus,from_points}` | `ranks: {skill id: how many to add}` |
| `knacks` | 2, 10, 16 | `from` | `knacks: id` |
| `stunts` | technique levels, for six classes | `from` | `stunts: id` |
| `powers` | when a Fieldtech or Adept can carry more | `many`, `from` | `powers: [ids]`, exactly `many` of them |
| `last` | 20 | `from` | `last: id` |

Anything left out, or not allowed, is filled in with the suggestion, so a half-built screen still plays. `symbol` names a picture in `unreal/Icons/trees/<id>.png`; the `id` of a tree or step is the file name.

Skill points use Intelligence as it stood before the level, so the number in `points` doesn't change while somebody is moving ability points about.
