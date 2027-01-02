# Act 2: what the Unreal build needs

Made by `node tools/act2.mjs` from version 1.70.0: the game was played as far as Secunda 8 times with different answers, and this is everything the rules asked the screen for in Act 2, world by world. Run it again after any change.

The story, the words and the dice all come from `core/`. Nothing on this page has to be written in Unreal; it has to be *shown*. `core/PROTOCOL.md` says how each message arrives, `unreal/LOOKS.md` says what each world should look like, and `unreal/FILMS.md` has the films.

## Checked for version 1.66

Act 2 is built and playable, but it is **not locked** the way Act 1 is. The review in the project notes lists fifty things worth improving, and the level-up system is about to change (skill trees in place of talents and habits), after which every fight will be measured again.

- **Fights.** Each of the 64 Act 2 fights was played about 1,000 times at each setting, adjusted world by world, and played again on fresh games: the computer player wins 91% on Normal, 83% on Tough and 71% on Hard. By world on Normal: Perpetua 90, Ombra 89, Tern 93, Brendan's Rest 92. On Hard: 71, 70, 70, 73. Before the adjustment Hard ran from 58% on Ombra to 77% on Brendan's Rest.
- **Places.** All 46 Act 2 places were opened and photographed (`unreal/Reference/places/`). Every look somebody wears has a model or a stand-in.
- **Not checked.** Nobody has played Act 2 by hand, the sound has not been listened to, and nothing here has been seen in Unreal.

## The *Perpetua*

11 places, 57 people who speak, 3 films, 43 different fight line-ups. Levels when fighting here: 8, 9, 10, 11, 12, 13, 14, 15.

### Places

| Place | Size | Name in the data | Curves | People who speak there |
| --- | --- | --- | --- | --- |
| The Promenade | 86×28 | `prom` | yes | A man with a blanket, A woman from the fourth row, A woman with a kettle, Ambrose, a waiter, Auberon Sallow, Basil, with a tray, Bootmaker, Bosun Tilly Marsden, Caldis Vo Annath, Captain Arun Pereira, Captain Halloran, Cass, Celestine Duval, Chief Petrosyan, Commander Sable, on every speaker, Cordelia Wren, aged eight, Cosima, on her third lap, Father Luca, Fitch Merriweather, balladeer, Ilya Marsh, Juno, Lale, Ledger, Madam Varma, Mina, Mr. Lark, of the Academy, Mrs. Harcourt, Mrs. Lark, of the Academy, Mrs. Wren, Neve, Odile, Percival, a tray, Private Ysolde, without her mask, Sione, floor security, Tamsin Reed, Second Engineer, The Duke of Lower Reach, The Duke of Upper Reach, Tomas |
| The Meridian Room | 28×18 | `casino` |  | A guest with a knife, Auberon Sallow, Caldis Vo Annath, Captain Halloran, Cass, Ilya Marsh, Juno, Ledger, Madam Varma, Neve, Odile, Rafael, Sione, floor security, The ship’s voice, Tomas |
| The Long Corridor | 35×20 | `suites` | yes | Advocate Serel, with a folding table, Caldis Vo Annath, Cass, Chief Petrosyan, Colonel Ashdown, Cordelia Wren, aged eight, Ilya Marsh, Juno, Ledger, Mr. Lark, of the Academy, Mrs. Harcourt, Mrs. Lark, of the Academy, Mrs. Wren, Nadia, a passenger, Neve, Odile, Percival, a tray, Sir Piers Dunmore, in Suite Nine, Tomas |
| The Little Opera | 28×15 | `opera` |  | Caldis Vo Annath, Celestine Duval, Chief Petrosyan, Father Luca, Ilya Marsh, Juno, Madam Varma, Mr. Bartok, a piano tuner, Mrs. Harcourt, Neve, Odile, Tomas, `prm` |
| The Bridge | 24×12 | `helm` |  | Caldis Vo Annath, Captain Arun Pereira, Chief Petrosyan, Juno, Lieutenant Lisle, Madam Varma, Mr. Oyelaran, of Oyelaran Transit, Mrs. Pereira, Neve, Tomas |
| The Ninth Deck | 28×13 | `ninth` | yes | Auberon Sallow, Captain Arun Pereira, Cass, Celestine Duval, Juno, Kiran Varma, Ledger, Madam Varma, Mrs. Harcourt, Neve, Odile, Tomas |
| The Winter Garden | 26×20 | `garden` |  | Juno, Madam Varma, Neve, Tomas |
| The Stargazers’ Walk | 28×13 | `glass` | yes | Caldis Vo Annath, Captain Halloran, Juno, Lieutenant Lisle, Masked sergeant, Neve, Tomas |
| Below Stairs | 28×20 | `crew` |  | A guest, Ambrose, a waiter, Bosun Tilly Marsden, Caldis Vo Annath, Captain Halloran, Cass, Chief Petrosyan, Father Luca, Hetty Pike, of the laundry, Ilya Marsh, Juno, Kiran Varma, Ledger, Mina, Mr. Penhallow, cabin forty, Odile, Percival, a tray, Sione, floor security, Tamsin Reed, Second Engineer, Tomas |
| The Drive Gallery | 34×20 | `drive` |  | Caldis Vo Annath, Cass, Commander Sable, on every speaker, Ledger, Neve, Tamsin Reed, Second Engineer, The ship’s voice, Tomas |
| The Baggage Hold | 35×20 | `baggage` |  | Advocate Serel, with a folding table, Caldis Vo Annath, Captain Halloran, Colonel Augusta Fairweather, retired, Juno, Lale, Lieutenant Lisle, Masked sergeant, Mina, Neve, Odile, Tomas, Yusuf |

### Models

37 looks belong to one person, 1 are shared by several, 15 are townspeople with a stand-in and a recipe in `looks.json`, and 0 have nothing.

Shared figures, most used first. These are the people who would gain most from a model of their own:

- `guest3` (2): The Duke of Lower Reach, A guest with a knife

Stand-ins: `edda` (Colonel Augusta Fairweather, retired); `lin3` (Cosima, on her third lap); `lin4` (Basil, with a tray); `luca` (Father Luca); `n-ambrose` (Ambrose, a waiter); `n-bartok` (Mr. Bartok, a piano tuner); `n-colonel` (Colonel Ashdown); `n-dirk` (Bootmaker); `n-hetty` (Hetty Pike, of the laundry); `n-nadia` (Nadia, a passenger); `n-oyel` (Mr. Oyelaran, of Oyelaran Transit); `n-penh` (Mr. Penhallow, cabin forty); `n-row4` (A woman from the fourth row); `n-tilly` (Bosun Tilly Marsden); `n-wife` (Mrs. Pereira).

People with a model of their own: Auberon Sallow, Percival, a tray, Caldis Vo Annath, Cass, Celestine Duval, Fitch Merriweather, balladeer, Chief Petrosyan, A guest, Mrs. Wren, Captain Halloran, A man with a blanket, A woman with a kettle, Mrs. Harcourt, Ilya Marsh, Juno, Lale, Cordelia Wren, aged eight, Kiran Varma, Mrs. Lark, of the Academy, Ledger, Lieutenant Lisle, Private Ysolde, without her mask, Masked sergeant, Mina, Neve, Odile, Captain Arun Pereira, Rafael, Sione, floor security, Tamsin Reed, Second Engineer, Tomas, Madam Varma, Sir Piers Dunmore, in Suite Nine, The Duke of Upper Reach, Mr. Lark, of the Academy, Advocate Serel, with a folding table, Yusuf.

### Films

1. `stumbles`: 2 captions
2. `petals`: 3 captions
3. `house`: 2 captions

### Other effects

`fade`, `house`, `space` (perpetua)

### Fights

| Where | Who | How it's won | Seen |
| --- | --- | --- | --- |
| The Promenade | House Butler, assisting, House Valet 1, House Valet 2, House Valet 3, House Pastry Chef, House Under-Butler | alarm | 4 |
| The Promenade | Masked Breaker 1, Masked Trooper 1, Masked Medic, Masked Adept, Masked Gunner | seize | 5 |
| The Promenade | House Butler, assisting, House Valet 1, House Valet 2, House Valet 3, House Pastry Chef, House Under-Butler, House Pastry Chef 2, House Valet 3 | alarm | 4 |
| The Meridian Room | A Guest With a Knife 1, A Guest With a Knife 2, A Guest With a Knife 3, A Guest With a Knife 4, A Guest With a Violin Case, A Guest With a Knife 5, Hound 1, Hound 2 | stop | 4 |
| The Meridian Room | A Guest With a Knife 1, A Guest With a Knife 2, A Guest With a Knife 3, A Guest With a Knife 4, A Guest With a Violin Case, A Guest With a Knife 5 | stop | 2 |
| The Meridian Room | A Guest With a Knife 1, A Guest With a Knife 2, A Guest With a Knife 3, A Guest With a Knife 4, Hound 1, Hound 2 | stop | 2 |
| The Long Corridor | House Valet, House Guard 1, House Guard 2, House Footman 1, House Footman 2, House Valet 2 | alarm | 1 |
| The Long Corridor | House Butler, House Guard 1, House Guard 2, House Footman 1, House Gunner, House Valet 2, Hound 1, Hound 2 | reach | 2 |
| The Long Corridor | House Valet, House Guard 1, House Guard 2, House Footman 1, House Footman 2, House Valet 2, House Guard 3, House Footman 3, Hound 1, Hound 2 | alarm | 1 |
| The Long Corridor | House Butler, House Guard 1, House Guard 2, House Footman 1, House Gunner, House Valet 2, House Valet 2 | reach | 2 |
| The Long Corridor | Academy Porter, Academy Boy 1, Academy Boy 2, Academy Boy 3, Mr. Lark, Mrs. Lark, Hound 1, Hound 2 | reach | 1 |
| The Long Corridor | House Valet, House Guard 1, House Guard 2, House Footman 1, House Footman 2, House Valet 2, House Guard 3, Hound 1, Hound 2 | alarm | 3 |
| The Long Corridor | House Butler, House Guard 1, House Guard 2, House Footman 1, House Gunner, House Valet 2 | reach | 1 |
| The Long Corridor | Academy Porter, Academy Boy 1, Academy Boy 2, Academy Boy 3, Mr. Lark, Mrs. Lark | reach | 1 |
| The Long Corridor | House Butler, House Guard 1, House Guard 2, House Footman 1, House Valet 2 | reach | 1 |
| The Long Corridor | House Valet, House Guard 1, House Guard 2, House Footman 1, House Footman 2, House Valet 2, House Guard 3, House Footman 3 | alarm | 2 |
| The Long Corridor | House Butler, House Guard 1, House Guard 2, House Footman 1, House Gunner, House Valet 2, House Valet 2, Hound 1, Hound 2 | reach | 1 |
| The Long Corridor | Academy Porter, Academy Boy 1, Academy Boy 2, Academy Boy 3, Mr. Lark, Mrs. Lark, Academy Boy 3, Academy Boy 2, Hound 1, Hound 2 | reach | 1 |
| The Long Corridor | House Butler, House Guard 1, House Guard 2, House Footman 1, House Valet 2, House Valet 2 | reach | 1 |
| The Bridge | Lieutenant Lisle, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Trooper 2, Masked Climber 1, Masked Spotter, Masked Gunner 3 | touch | 2 |
| The Bridge | Lieutenant Lisle, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Trooper 2, Masked Climber 1, Masked Gunner 3, Masked Trooper 3, Masked Climber 2 | touch | 3 |
| The Bridge | Lieutenant Lisle, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Trooper 2, Masked Climber 1 | touch | 1 |
| The Bridge | Lieutenant Lisle, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Trooper 2, Masked Climber 1, Masked Spotter, Masked Gunner 3, Masked Trooper 3, Hound 1, Hound 2 | touch | 2 |
| The Ninth Deck | House Captain, House Guard 1, House Guard 2, House Gunner, House Footman 1, House Guard 3, House Gunner 2, House Footman 2, Hound 1, Hound 2 | leader | 1 |
| The Ninth Deck | House Captain, House Guard 1, House Guard 2, House Gunner, House Footman 1, House Guard 3 | leader | 1 |
| The Ninth Deck | House Captain, House Guard 1, House Guard 2, House Gunner, House Footman 1, House Guard 3, House Gunner 2, House Footman 2, House Guard 4 | leader | 1 |
| The Ninth Deck | House Captain, House Guard 1, House Guard 2, House Gunner, House Footman 1, House Guard 3, House Gunner 2, House Footman 2 | leader | 2 |
| The Stargazers’ Walk | Lieutenant Lisle, Masked Trooper 1, Masked Trooper 2, Masked Climber 1, Masked Medic, Masked Adept, Masked Trooper 3, Hound 1, Hound 2 | touch | 2 |
| The Stargazers’ Walk | Lieutenant Lisle, Masked Trooper 1, Masked Trooper 2, Masked Climber 1, Masked Medic, Masked Adept, Masked Trooper 3, Masked Adept 2 | touch | 5 |
| The Stargazers’ Walk | Lieutenant Lisle, Masked Trooper 1, Masked Trooper 2, Masked Climber 1, Masked Medic, Masked Adept, Masked Trooper 3 | touch | 1 |
| Below Stairs | Something Made of Lint, Lint Bot 1, Lint Bot 2, Lint Bot 3, Lint Bot 4, Lint Bot 5, Lint Bot 6, Lint Bot 7, Lint Bot 8 | all | 3 |
| Below Stairs | Guard Captain Halloran, House Guard 1, House Guard 2, House Gunner, House Footman 1, House Footman 2, House Guard 3, House Gunner 2, House Footman 3, Hound 1, Hound 2 | guard | 2 |
| Below Stairs | Guard Captain Halloran, House Guard 1, House Guard 2, House Gunner, House Footman 1, House Footman 2, House Guard 3 | guard | 1 |
| Below Stairs | Guard Captain Halloran, House Guard 1, House Guard 2, House Gunner, House Footman 1, House Footman 2, House Guard 3, House Gunner 2, House Footman 3 | guard | 1 |
| The Drive Gallery | Hull Mender 1, Hull Mender 2, Hull Mender 3, Mender Mother, Hull Mender 4, Hull Mender 5, Hull Mender 6, Hull Mender 7, Hull Mender 8 | touch | 5 |
| The Drive Gallery | Masked Rearguard 1, Masked Rearguard 2, Masked Rearguard 3, Masked Breaker, Masked Gunner, Masked Medic, Hound 1, Hound 2 | touch | 1 |
| The Drive Gallery | Masked Rearguard 1, Masked Rearguard 2, Masked Rearguard 3, Masked Breaker, Masked Gunner, Masked Medic, Masked Rearguard 4 | touch | 6 |
| The Drive Gallery | Hull Mender 1, Hull Mender 2, Hull Mender 3, Mender Mother, Hull Mender 4, Hull Mender 5, Hull Mender 6, Hull Mender 7 | touch | 1 |
| The Drive Gallery | Masked Rearguard 1, Masked Rearguard 2, Masked Rearguard 3, Masked Breaker, Masked Gunner, Masked Medic | touch | 1 |
| The Baggage Hold | Masked Corporal, Masked Trooper 1, Masked Trooper 2, Masked Scout, Masked Spotter, Masked Corporal 2, Masked Trooper 3, Masked Scout 2, Masked Corporal 3 | hold | 7 |
| The Baggage Hold | Masked Corporal, Masked Trooper 1, Masked Trooper 2, Masked Scout, Masked Spotter, Masked Corporal 2, Masked Trooper 3, Masked Scout 2, Masked Corporal 3, Hound 1, Hound 2 | hold | 1 |
| The Baggage Hold | House Blade Oren, House Blade of Annath, Annath Guard 1, Annath Guard 2, Annath Rifle, Annath Physician | leader | 6 |
| The Baggage Hold | House Footman 1, House Footman 2, House Guard 1, House Footman 3 | all | 3 |

Kinds of enemy: `binder` (borrows the body of `mender`), `bulwark` (borrows the body of `trooper`), `burner`, `cutthroat` (borrows the body of `raider`), `damper` (borrows the body of `trooper`), `drone`, `enforcer`, `fencer` (borrows the body of `raider`), `gnats` (borrows the body of `drone`), `gunner`, `handler` (borrows the body of `raider`), `hound` (borrows the body of `drone`), `loader` (borrows the body of `drone`), `lobber` (borrows the body of `gunner`), `mender`, `pylon` (borrows the body of `drone`), `raider`, `rogue`, `roller` (borrows the body of `drone`), `spotter`, `tender` (borrows the body of `drone`), `trooper`, `walker`.

## Ombra

11 places, 47 people who speak, 1 films, 41 different fight line-ups. Levels when fighting here: 7, 8, 9, 10, 11, 12, 13, 14, 15.

### Places

| Place | Size | Name in the data | Curves | People who speak there |
| --- | --- | --- | --- | --- |
| Terrace Nine | 78×52 | `terrace` |  | Cass, Dell Harrow, with wet boots, Director Solheim, Farid Reyhani, Faruq, and his goats, Fitch Merriweather, balladeer, Ibrahim, with a veil on, Jude, who’d sign, Juno, Kip, a Clearance hand, Ledger, Maud Tansley, sweeping her step, Mr. Hale, with a spade, Mrs. Hobb, Nan Orla, Nasrin, Neve, Rahma, in the beans, Samir, by the tractor, Teo, from across the hall, The wood, Tomas, Warden Brandt, Zahra |
| Terrace Eleven | 28×14 | `eleven` |  | nobody |
| The Rain Office | 28×16 | `rain` |  | A voice from head office, Cass, Five men in a cupboard, Invoice, an audit machine, Juno, Ledger, Mr. Hale, with a spade, Neve, Thirty-One, a clerk, Tomas |
| The Long Barn | 35×14 | `moot` |  | Farid Reyhani, Invoice, an audit machine, Jude, who’d sign, Ledger, Mr. Hale, with a spade, Nasrin, Takk, Zahra |
| The Seed House | 35×14 | `seedhouse` |  | Dr. Hana Osei, two hundred years ago, Ledger, Teo, from across the hall, The wood |
| The Last Step | 24×14 | `laststep` |  | Farid Reyhani, Jude, who’d sign, Juno, Ledger, Len Ashe, Mags Tully, net-mender, Nan Orla, Nasrin, Neve, Sunniva, of Terrace Eleven, Teo, from across the hall, Tomas, Wick, who keeps the lamps, Zahra |
| The Hollow Way | 74×46 | `hollow` |  | A voice, holding, Cass, Dacre, the sixth man, Juno, Ledger, Lindy, whose rabbit it was, Neve, Somebody, a long time ago, The wood, Tomas |
| Lantern Landing | 30×16 | `lantern` |  | Ama, Big Olwen, Cass, Dacre, the sixth man, Father Adeyo, Juno, Ledger, Len Ashe, Mags Tully, net-mender, Mahin, from row four, Mr. Hale, with a spade, Mr. Osgood, of Accounts, Neve, The wood, Tomas, Wick, who keeps the lamps |
| The Black Mere | 30×16 | `mere` |  | Cass, Ledger, Neve, The wood, Tomas, Warden Brandt |
| The Village That Isn’t There | 28×15 | `thirteen` |  | A child, in a cupboard, Cass, Chief Harker, of Clearance, Juno, Kip, a Clearance hand, Ledger, Mr. Hale, with a spade, Nan Orla, Neve, Number Zero, Sami, who was a Pruner, Teo, from across the hall, The wood, Tomas, Warden Brandt |
| The Listening Place | 26×15 | `choir` |  | Cass, Chief Harker, of Clearance, Farid Reyhani, Juno, Ledger, Mr. Hale, with a spade, Neve, The wood, Tomas |

### Models

28 looks belong to one person, 1 are shared by several, 10 are townspeople with a stand-in and a recipe in `looks.json`, and 1 have nothing: walk.

Shared figures, most used first. These are the people who would gain most from a model of their own:

- `walk5` (2): Mr. Osgood, of Accounts, Maud Tansley, sweeping her step

Stand-ins: `adeyo` (Father Adeyo); `ama` (Ama); `ibra` (Ibrahim, with a veil on); `jude` (Jude, who’d sign); `kip` (Kip, a Clearance hand); `mags` (Mags Tully, net-mender); `n-dell` (Dell Harrow, with wet boots); `town6` (Faruq, and his goats); `town8` (Samir, by the tractor); `town9` (Rahma, in the beans).

People with a model of their own: Teo, from across the hall, Warden Brandt, Cass, Dacre, the sixth man, Farid Reyhani, Fitch Merriweather, balladeer, Mr. Hale, with a spade, Dr. Hana Osei, two hundred years ago, Chief Harker, of Clearance, A voice from head office, Invoice, an audit machine, Juno, Ledger, Len Ashe, Lindy, whose rabbit it was, Nasrin, Neve, Nan Orla, Big Olwen, Director Solheim, Sunniva, of Terrace Eleven, Thirty-One, a clerk, Tomas, Takk, Mrs. Hobb, Mahin, from row four, Wick, who keeps the lamps, Zahra.

### Films

1. `rains`: 3 captions

### Other effects

`bring`, `fade`, `rain`

### Fights

| Where | Who | How it's won | Seen |
| --- | --- | --- | --- |
| Terrace Nine | Clearance Hand 1, Clearance Hand 2, Clearance Scout, Clearance Burner, Clearance Shield, Clearance Burner 2, Clearance Hand 3, Clearance Scout 2 | seize | 3 |
| Terrace Nine | Clearance Hand 1, Clearance Hand 2, Clearance Scout, Clearance Burner, Clearance Shield, Clearance Burner 2, Clearance Hand 3, Clearance Scout 2, Clearance Shield 2 | seize | 1 |
| Terrace Nine | Clearance Sergeant, Clearance Hand 1, Clearance Hand 2, Clearance Scout, Clearance Burner, Clearance Shield, Clearance Burner 2, Clearance Sergeant 2, Clearance Hand 3 | seize | 3 |
| Terrace Nine | Clearance Hand 1, Clearance Hand 2, Clearance Scout, Clearance Burner, Clearance Shield, Clearance Burner 2, Clearance Hand 3 | seize | 1 |
| The Rain Office | Clearance Sergeant, Clearance Hand 1, Clearance Hand 2, Clearance Scout, Clearance Lampman, Clearance Sergeant 2, Clearance Hand 3, Clearance Scout 2, Clearance Sergeant 3 | reach | 2 |
| The Rain Office | Clearance Sergeant, Clearance Hand 1, Clearance Hand 2, Clearance Scout, Clearance Lampman, Clearance Sergeant 2, Clearance Hand 3 | reach | 1 |
| The Last Step | Dry Man 1, Dry Man 2, Dry Man 3, Dry Man 4, Dry Man 5, Dry Man 6, Dry Man 4, Dry Man 4, Dry Man 5 | all | 1 |
| The Last Step | Pruner 1, Pruner 2, Old Gardener, Saw Flies, A Creeper | reach | 3 |
| The Last Step | Pruner 1, Pruner 2, Old Gardener, Saw Flies, A Creeper, Saw Flies 2, A Creeper 2 | reach | 1 |
| The Last Step | Dry Man 1, Dry Man 2, Dry Man 3, Dry Man 4, Dry Man 5, Dry Man 6, Dry Man 4, Dry Man 4, Hound 1, Hound 2 | all | 1 |
| The Last Step | Dry Man 1, Dry Man 2, Dry Man 3, Dry Man 4, Dry Man 3, Dry Man 4, Dry Man 4, Dry Man 5, Hound 1, Hound 2 | all | 1 |
| The Hollow Way | Old Gardener, the Deaf One, Pruner 1, Pruner 2, The Grafter, Saw Flies | guard | 8 |
| The Hollow Way | Pruner 1, Pruner 2, Pruner 3, Old Gardener | all | 3 |
| Lantern Landing | Old Gardener, Pruner 1, Pruner 2, Pruner 3, A Creeper, Pruner 5, A Creeper 2 | hold | 1 |
| Lantern Landing | Old Gardener, Pruner 1, Pruner 2, Pruner 3, Pruner 5, Pruner 5, Pruner 6, Pruner 7 | hold | 2 |
| Lantern Landing | Big Olwen, Gerald, Other Gerald, Susan, The Small One, Big Olwen 2, The Small One 5, Big Olwen 3, The Small One 6 | leader | 6 |
| Lantern Landing | Old Gardener, Pruner 1, Pruner 2, Pruner 3, A Creeper, Pruner 5, A Creeper 2, Pruner 5, A Creeper 3 | hold | 2 |
| Lantern Landing | Old Gardener, Pruner 1, Pruner 2, Pruner 3, Pruner 5 | hold | 1 |
| The Black Mere | Lily Skimmer 1, Lily Skimmer 2, Lily Skimmer 3, Reed Stalker, Old Gardener, Reed Stalker 2 | seize | 4 |
| The Black Mere | The Dredger, Lily Skimmer 1, Lily Skimmer 2, Reed Stalker, Mere Midges | touch | 6 |
| The Black Mere | Warden Brandt, Clearance Hand 1, Clearance Hand 2, Clearance Burner, Clearance Dog Man, Clearance Hound, Clearance Burner 2, Warden Brandt 2 | hold | 3 |
| The Black Mere | Lily Skimmer 1, Lily Skimmer 2, Lily Skimmer 3, Reed Stalker, Old Gardener, Reed Stalker 2, Lily Skimmer 4, Reed Stalker 3, Lily Skimmer 5 | seize | 1 |
| The Black Mere | Lily Skimmer 1, Lily Skimmer 2, Lily Skimmer 3, Reed Stalker, Old Gardener, Reed Stalker 2, Lily Skimmer 4, Reed Stalker 3 | seize | 2 |
| The Black Mere | The Dredger, Lily Skimmer 1, Lily Skimmer 2, Reed Stalker, Mere Midges, Mere Midges 2 | touch | 2 |
| The Black Mere | Warden Brandt, Clearance Hand 1, Clearance Hand 2, Clearance Burner, Clearance Dog Man, Clearance Hound, Clearance Burner 2, Warden Brandt 2, Clearance Hand 3 | hold | 2 |
| The Black Mere | The Thing in the Reeds, Lily Skimmer 1, Lily Skimmer 2, Mere Midges, Mere Midges 2, Lily Skimmer 3, Mere Midges 3 | waves | 2 |
| The Black Mere | Lily Skimmer 1, Lily Skimmer 2, Lily Skimmer 3, Reed Stalker, Old Gardener | seize | 1 |
| The Village That Isn’t There | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Hand 2, Clearance Hand 3, Clearance Burner, Clearance Gunner 2, Clearance Burner 2 | guard | 2 |
| The Village That Isn’t There | Clearance Sergeant, Clearance Hand 1, Clearance Hand 2, Clearance Lampman, Lamp Drone 1, Lamp Drone 2, Clearance Hand 3, Lamp Drone 3, Clearance Hand 4 | guard | 2 |
| The Village That Isn’t There | Clearance Sergeant, Clearance Hand 1, Clearance Hand 2, Clearance Lampman, Lamp Drone 1, Lamp Drone 2, Clearance Hand 3, Lamp Drone 3 | guard | 1 |
| The Village That Isn’t There | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Hand 2, Clearance Hand 3, Clearance Burner, Clearance Gunner 2 | guard | 3 |
| The Village That Isn’t There | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Hand 2, Clearance Hand 3, Clearance Gunner 2, Clearance Hand 3, Clearance Hand 2, Clearance Gunner 3 | guard | 1 |
| The Village That Isn’t There | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Hand 2, Clearance Hand 3, Clearance Gunner 2 | guard | 2 |
| The Village That Isn’t There | Clearance Sergeant, Clearance Hand 1, Clearance Hand 2, Clearance Lampman, Lamp Drone 1, Lamp Drone 2 | guard | 1 |
| The Listening Place | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Dog Man, Clearance Burner, Clearance Burner 2, Clearance Gunner 2, Clearance Hand 2, Clearance Dog Man 2 | touch | 1 |
| The Listening Place | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Lampman, Clearance Burner, Clearance Sprayer, Clearance Burner 2 | hold | 6 |
| The Listening Place | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Dog Man, Clearance Burner, Clearance Hound, Clearance Burner 2, Clearance Gunner 2, Clearance Hand 2 | touch | 3 |
| The Listening Place | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Dog Man, Clearance Burner, Clearance Hound, Clearance Burner 2, Clearance Gunner 2 | touch | 2 |
| The Listening Place | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Dog Man, Clearance Burner, Clearance Hound, Clearance Burner 2 | touch | 1 |
| The Listening Place | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Lampman, Clearance Burner, Clearance Sprayer | hold | 2 |
| The Listening Place | Chief Harker, Clearance Gunner 1, Clearance Hand 1, Clearance Dog Man, Clearance Burner, Clearance Burner 2 | touch | 1 |

Kinds of enemy: `binder` (borrows the body of `mender`), `bulwark` (borrows the body of `trooper`), `burner`, `cutthroat` (borrows the body of `raider`), `damper` (borrows the body of `trooper`), `drone`, `enforcer`, `fencer` (borrows the body of `raider`), `gnats` (borrows the body of `drone`), `gunner`, `handler` (borrows the body of `raider`), `hound` (borrows the body of `drone`), `loader` (borrows the body of `drone`), `lobber` (borrows the body of `gunner`), `pylon` (borrows the body of `drone`), `raider`, `roller` (borrows the body of `drone`), `spotter`, `stalker`, `tender` (borrows the body of `drone`), `thug`, `trooper`, `walker`.

## Tern

12 places, 57 people who speak, 1 films, 60 different fight line-ups. Levels when fighting here: 8, 9, 10, 11, 12, 13, 14, 15.

### Places

| Place | Size | Name in the data | Curves | People who speak there |
| --- | --- | --- | --- | --- |
| Patrol Post Eleven | 24×13 | `post` |  | A man with a cutting torch, A marine, tied to a stove, An ensign, Another marine, Caldis Vo Annath, Cass, Commander Vane, Juno, Ledger, Mr. Oyelaran, of Oyelaran Transit, Neve, Patrol Post Eleven, Tokk, Tomas |
| The Strand | 88×50 | `strand` |  | A bond clerk, on his own, Caldis Vo Annath, Cass, Fitch Merriweather, balladeer, Juno, Ledger, Marit Holm, Mr. Brannock, from Landfall, with a ladle, Mr. Purdy, of Dray, Mr. Tolliver, from Dray, Neve, Old Gudmund, Otto, from the eastern hulls, Pipaluk, who dives, Professor Quell, who’s in, Ragna, harbormistress, Tomas |
| Skerry | 78×56 | `skerry` |  | A child, Ane, from the eastern hulls, Birk, Caldis Vo Annath, Cass, Gudrun, Hanne Rask, Ilse, Rask’s second, Inga, who sells fish, Jens, counting, Jonas, who kept his, Juno, Ledger, Lotte, Magnus Bly, storekeeper, Nils, aged nine, Old Eskil, Otto, from the eastern hulls, Pipaluk, who dives, Ragna, harbormistress, Sister Solveig, Siv, who left a hat, Tomas, Torvald, mending a wall, Una Thorsen |
| The Store | 22×13 | `larder` |  | Caldis Vo Annath, Cass, Halvard Ness, Juno, Ledger, Magnus Bly, storekeeper, Sister Solveig, Tomas, Una Thorsen |
| Under the Ice | 30×18 | `seabed` |  | Cass, Juno, Pipaluk, who dives, Tomas |
| The White Mile | 92×56 | `mile` |  | Ane, from the eastern hulls, Birk, Caldis Vo Annath, Cass, Gudrun, Juno, Ledger, Marit Holm, Neve, Old Eskil, Pipaluk, who dives, Ragna, harbormistress, Runa, at a hole in the ice, Sten, with no shoes on, The bear, Tomas |
| The Hundred Steps | 28×18 | `redoubt` |  | A boy with a rifle, A marine, tied to a stove, Aksel Rask of Landfall, Another marine, Caldis Vo Annath, Cass, Ilse, Rask’s second, Jonas, who kept his, Juno, Ledger, Neve, Siv, who left a hat, Tomas |
| Farewell Light | 24×15 | `farlight` |  | Cass, Commander Vane, Donal, on the left, Fitz, on the right, Marit Holm, Neve, Sister Solveig, Una Thorsen |
| The Kettle | 26×15 | `kettle` |  | Cass, Commander Sable, Gudrun, Ledger, Neve, Nils, aged nine, Pipaluk, who dives, Sergeant Lund, The machine, Tomas |
| The Keel, where they meet | 29×13 | `thing` |  | Aksel Rask of Landfall, Birk, Caldis Vo Annath, Cass, Dora, who says it’s a sponge, Gudrun, Juno, Ledger, Lotte, Magnus Bly, storekeeper, Neve, Nils, aged nine, Sergeant Lund, Sister Solveig, Somebody at the back, Tomas, Una Thorsen |
| The Good Intent | 32×16 | `hulk` |  | A boy with a rifle, Caldis Vo Annath, Cass, Juno, Ledger, Neve, Nils, aged nine, The Good Intent’s log, Tomas |
| The relief ship Constancy | 32×14 | `relief` |  | A voice on a long line, An ensign, Cass, Commander Vane, Ledger, The machine, Tomas |

### Models

25 looks belong to one person, 3 are shared by several, 20 are townspeople with a stand-in and a recipe in `looks.json`, and 0 have nothing.

Shared figures, most used first. These are the people who would gain most from a model of their own:

- `cass` (2): Cass, Patrol Post Eleven
- `ensign` (2): A marine, tied to a stove, An ensign
- `recruit` (2): A boy with a rifle, Another marine

Stand-ins: `ane` (Dora, who says it’s a sponge, Ane, from the eastern hulls); `bond` (A bond clerk, on his own); `donal` (Donal, on the left); `eskil` (Old Eskil); `fitz` (Fitz, on the right); `hanne` (Hanne Rask); `ice2` (Jens, counting); `ice3` (Runa, at a hole in the ice); `ice4` (Torvald, mending a wall); `ice5` (Inga, who sells fish); `ice8` (Old Gudmund); `lotte` (Lotte); `lund2` (Sergeant Lund); `n-oyel` (Mr. Oyelaran, of Oyelaran Transit); `n-quell` (Professor Quell, who’s in); `n-writ` (Mr. Tolliver, from Dray); `otto` (Otto, from the eastern hulls); `purdy` (Mr. Purdy, of Dray); `siv` (Siv, who left a hat); `sten` (Sten, with no shoes on).

People with a model of their own: Birk, Halvard Ness, Caldis Vo Annath, Fitch Merriweather, balladeer, Gudrun, Ilse, Rask’s second, Jonas, who kept his, Juno, A child, Ledger, Magnus Bly, storekeeper, Marit Holm, Neve, Nils, aged nine, Pipaluk, who dives, Ragna, harbormistress, A man with a cutting torch, Aksel Rask of Landfall, Commander Sable, Sister Solveig, Tomas, Una Thorsen, Commander Vane, Tokk, Mr. Brannock, from Landfall, with a ladle.

### Films

1. `lampsout`: 3 captions

### Other effects

`fade`, `lamps`

### Fights

| Where | Who | How it's won | Seen |
| --- | --- | --- | --- |
| Patrol Post Eleven | Freight Cutter, Freight Hand 1, Freight Hand 2, Ship’s Gunner, Freight Hand 3, Bosun Kray, Freight Cutter 2, Hound 1, Hound 2 | guard | 1 |
| Patrol Post Eleven | Marine Sergeant, Marine 1, Marine 2, Marine Gunner, Marine Medic, Marine 3, Marine Gunner 2, Marine 4 | leader | 1 |
| Patrol Post Eleven | Freight Cutter, Freight Hand 1, Freight Hand 2, Ship’s Gunner, Freight Cutter 2, Freight Hand 2, Ship’s Gunner 2, Freight Hand 2, Hound 1, Hound 2 | guard | 1 |
| Patrol Post Eleven | Marine Sergeant, Marine 1, Marine 2, Marine Gunner, Marine Medic, Marine 3 | leader | 2 |
| Patrol Post Eleven | Freight Cutter, Freight Hand 1, Freight Hand 2, Ship’s Gunner, Freight Cutter 2, Freight Hand 2 | guard | 2 |
| Patrol Post Eleven | Marine Sergeant, Marine 1, Marine 2, Marine Gunner, Marine Medic, Marine 3, Marine Gunner 2, Marine 4, Marine Gunner 3 | leader | 2 |
| Patrol Post Eleven | Freight Cutter, Freight Hand 1, Freight Hand 2, Ship’s Gunner, Freight Cutter 2, Freight Hand 2, Ship’s Gunner 2, Freight Hand 2, Freight Cutter 3 | guard | 1 |
| Patrol Post Eleven | Freight Cutter, Freight Hand 1, Freight Hand 2, Ship’s Gunner, Freight Hand 3, Bosun Kray | guard | 1 |
| Patrol Post Eleven | Freight Cutter, Freight Hand 1, Freight Hand 2, Ship’s Gunner, Freight Hand 3, Bosun Kray, Freight Cutter 2 | guard | 1 |
| Patrol Post Eleven | Freight Cutter, Freight Hand 1, Freight Hand 2, Ship’s Gunner, Freight Cutter 2, Freight Hand 2, Ship’s Gunner 2, Freight Hand 2 | guard | 1 |
| The Strand | Mr. Stubbs, from Dray, Recovery Agent 1, Recovery Agent 2, Recovery Agent 3, Company Drone, Recovery Agent 3 | leader | 1 |
| The Strand | Professor Quell, A machine for measuring snow, A machine for stopping noises, A machine for rolling, A machine for heat, A machine for measuring snow 2, A machine for stopping noises 2, A machine for heat 2, Professor Quell 2 | leader | 1 |
| The Strand | Bailiff Sergeant, Bailiff 1, Bailiff 2, Bailiff with a torch, Bailiff’s Lookout | stop | 2 |
| The Strand | Mr. Stubbs, from Dray, Recovery Agent 1, Recovery Agent 2, Recovery Agent 3, Company Drone, Recovery Agent 3, Recovery Agent 2, Company Drone 2 | leader | 1 |
| Skerry | Bailiff Sergeant, Bailiff 1, Bailiff 2, Bailiff with a torch, Bailiff’s Lookout, Bailiff’s Driver, Bailiff with a torch 2, Bailiff 3 | stop | 2 |
| Skerry | Bailiff Rifle 1, Bailiff Hand 1, Bailiff Torch, Bailiff Lookout, Bailiff Torch 2, Bailiff Rifle 2, Bailiff Hand 2, Bailiff Rifle 3, Hound 1, Hound 2 | guard | 1 |
| Skerry | Bailiff Sergeant, Bailiff 1, Bailiff 2, Bailiff with a torch, Bailiff’s Lookout, Bailiff’s Driver, Bailiff with a torch 2 | stop | 5 |
| Skerry | Bailiff Rifle 1, Bailiff Hand 1, Bailiff Torch, Bailiff Lookout, Bailiff Torch 2, Bailiff Rifle 2, Bailiff Hand 2 | guard | 2 |
| Skerry | Landfall Rifle 1, Landfall Hand 1, Landfall Torch, Landfall Lookout, Landfall Torch 2, Landfall Rifle 2, Landfall Hand 2, Landfall Torch 3, Landfall Rifle 3 | guard | 2 |
| Skerry | Landfall Rifle 1, Landfall Hand 1, Landfall Torch, Landfall Lookout, Landfall Torch 2, Landfall Rifle 2, Landfall Hand 2 | guard | 1 |
| Skerry | Bailiff Rifle 1, Bailiff Hand 1, Bailiff Torch, Bailiff Lookout, Bailiff Torch 2, Bailiff Rifle 2, Bailiff Hand 2, Bailiff Torch 3, Bailiff Rifle 3 | guard | 1 |
| Skerry | Landfall Rifle 1, Landfall Hand 1, Landfall Torch, Landfall Lookout, Landfall Torch 2, Landfall Rifle 2, Landfall Hand 2, Landfall Rifle 3, Hound 1, Hound 2 | guard | 1 |
| Under the Ice | The Trawler, Net Drone 1, Net Drone 2, Gaff Drone, Net Drone 3, Gaff Drone 2, Net Drone 4, Gaff Drone 3, Net Drone 5 | touch | 3 |
| Under the Ice | The Trawler, Net Drone 1, Net Drone 2, Gaff Drone, Net Drone 3, Gaff Drone 2, Net Drone 4 | touch | 1 |
| Under the Ice | Pipe Claw 1, Pipe Claw 2, Pipe Claw 3, Pipe Claw 4, Pipe Claw 5, Pipe Claw 6, Pipe Claw 7, Pipe Claw 8, Pipe Claw 9 | all | 3 |
| The White Mile | Ice Hunter 1, Ice Hunter 2, Ice Hunter 3, Ice Hunter 4, Ice Hunter 5, Ice Hunter 6, Ice Hunter 7, Ice Hunter 8, Ice Hunter 9 | rout | 6 |
| The White Mile | The Bear, Survey Drone 1, Survey Drone 2, Ice Corer, Ice Corer 2 | all | 2 |
| The White Mile | Bailiff Collector, Bailiff 1, Bailiff 2, Bailiff with a torch, Bailiff’s Medic, Bailiff with a torch 2 | guard | 1 |
| The White Mile | The Old Plow, Grit Spreader 1, Grit Spreader 2, Marker Drone, Grit Spreader 3, Marker Drone 2, Grit Spreader 4, Marker Drone 3, Grit Spreader 5 | guard | 4 |
| The White Mile | Landfall Outrider 1, Landfall Outrider 2, Landfall Gunner, Landfall Medic, Landfall Outrider 2, Landfall Gunner 2, Landfall Outrider 2, Landfall Outrider 3, Landfall Gunner 3, Hound 1, Hound 2 | stop | 3 |
| The White Mile | The Digger, Grit Spreader 1, Grit Spreader 2, Gaff Drone 1, Ice Corer, Gaff Drone 2, Ice Corer 4, Gaff Drone 3 | guard | 2 |
| The White Mile | Bailiff Collector, Bailiff 1, Bailiff 2, Bailiff with a torch, Bailiff’s Medic | guard | 4 |
| The White Mile | The Old Plow, Grit Spreader 1, Grit Spreader 2, Marker Drone, Grit Spreader 3, Marker Drone 2 | guard | 4 |
| The White Mile | Landfall Outrider 1, Landfall Outrider 2, Landfall Gunner, Landfall Medic, Landfall Outrider 2, Landfall Gunner 2, Landfall Outrider 2, Landfall Outrider 3, Hound 1, Hound 2 | stop | 1 |
| The White Mile | The Digger, Grit Spreader 1, Grit Spreader 2, Gaff Drone 1, Ice Corer, Gaff Drone 2 | guard | 3 |
| The White Mile | Landfall Outrider 1, Landfall Outrider 2, Landfall Gunner, Landfall Medic, Landfall Outrider 3, Landfall Lookout, Landfall Outrider 3, Landfall Gunner 2, Landfall Outrider 2, Hound 1, Hound 2 | stop | 1 |
| The White Mile | The Digger, Grit Spreader 1, Grit Spreader 2, Gaff Drone 1, Ice Corer, Gaff Drone 2, Ice Corer 4, Gaff Drone 3, Ice Corer 5 | guard | 3 |
| The White Mile | The Bear, Survey Drone 1, Survey Drone 2, Ice Corer | all | 1 |
| The White Mile | Landfall Outrider 1, Landfall Outrider 2, Landfall Gunner, Landfall Medic, Landfall Outrider 3, Landfall Lookout, Landfall Outrider 3, Landfall Gunner 2, Landfall Outrider 2 | stop | 2 |
| The White Mile | Landfall Outrider 1, Landfall Outrider 2, Landfall Gunner, Landfall Medic, Landfall Outrider 2, Landfall Gunner 2, Landfall Outrider 2, Landfall Outrider 3, Landfall Gunner 3 | stop | 1 |
| The Hundred Steps | Landfall Captain Voll, Landfall Rifle 1, Landfall Rifle 2, Landfall Welder, Landfall Medic, Landfall Lookout, Landfall Hauler | leader | 2 |
| The Hundred Steps | Landfall Jonas, Landfall Hat 1, Landfall Hat 2, Landfall Hat 3, Landfall Hat 4, Landfall Hat 3, Landfall Hat 2, Landfall Hat 3, Landfall Hat 4 | leader | 4 |
| The Hundred Steps | Landfall Captain Voll, Landfall Rifle 1, Landfall Rifle 2, Landfall Welder, Landfall Medic | leader | 3 |
| The Hundred Steps | Landfall Captain Voll, Landfall Rifle 1, Landfall Rifle 2, Landfall Welder, Landfall Medic, Landfall Captain Voll 2 | leader | 3 |
| The Hundred Steps | Landfall Jonas, Landfall Hat 1, Landfall Hat 2, Landfall Hat 3, Landfall Hat 4, Landfall Hat 3, Landfall Hat 2, Landfall Hat 3, Landfall Hat 4, Hound 1, Hound 2 | leader | 1 |
| The Kettle | Bailiff Boilerman 1, Bailiff Boilerman 2, Bailiff 1, Bailiff’s Fitter, Bailiff Sergeant, Bailiff Boilerman 3, Bailiff 2, Bailiff Boilerman 4 | touch | 1 |
| The Kettle | Landfall Welder 1, Landfall Rifle 1, Landfall Hauler 1, Landfall Welder 2, Landfall Welder 3, Landfall Rifle 2, Landfall Hauler 2, Landfall Welder 4 | seize | 1 |
| The Kettle | Landfall Welder 1, Landfall Rifle 1, Landfall Hauler 1, Landfall Welder 2, Landfall Welder 3, Landfall Rifle 2, Landfall Hauler 2, Hound 1, Hound 2 | seize | 3 |
| The Kettle | Landfall Welder 1, Landfall Rifle 1, Landfall Hauler 1, Landfall Welder 2, Landfall Welder 3, Landfall Rifle 2, Landfall Hauler 2, Landfall Welder 4, Landfall Rifle 3 | seize | 3 |
| The Kettle | Bailiff Boilerman 1, Bailiff Boilerman 2, Bailiff 1, Bailiff’s Fitter, Bailiff Sergeant, Bailiff Boilerman 3 | touch | 3 |
| The Kettle | Landfall Welder 1, Landfall Rifle 1, Landfall Hauler 1, Landfall Welder 2, Landfall Welder 3, Landfall Rifle 2, Landfall Hauler 2 | seize | 1 |
| The Kettle | Bailiff Boilerman 1, Bailiff Boilerman 2, Bailiff 1, Bailiff’s Fitter, Bailiff Sergeant, Bailiff Boilerman 3, Bailiff 2 | touch | 1 |
| The Good Intent | Landfall Sergeant, Landfall Hauler 1, Landfall Rifle 1, Landfall Lookout, Landfall Hauler 2, Landfall Welder, Landfall Welder 2, Landfall Rifle 2, Landfall Hauler 3 | alarm | 3 |
| The Good Intent | The Night Nurse, Orderly 1, Orderly 2, Surgical Arm, Drip Stand, Surgical Arm 2, Orderly 3 | all | 2 |
| The Good Intent | Landfall Sergeant, Landfall Hauler 1, Landfall Rifle 1, Landfall Lookout, Landfall Hauler 2, Landfall Welder, Landfall Welder 2 | alarm | 1 |
| The Good Intent | The Night Nurse, Orderly 1, Orderly 2, Surgical Arm, Drip Stand | all | 3 |
| The Good Intent | Landfall Sergeant, Landfall Hauler 1, Landfall Rifle 1, Landfall Lookout, Landfall Hauler 2, Landfall Welder, Landfall Welder 2, Landfall Rifle 2, Landfall Hauler 3, Hound 1, Hound 2 | alarm | 1 |
| The Good Intent | The Night Nurse, Orderly 1, Orderly 2, Surgical Arm, Drip Stand, Surgical Arm 2, Orderly 3, Surgical Arm 3 | all | 3 |
| The Good Intent | Landfall Sergeant, Landfall Hauler 1, Landfall Rifle 1, Landfall Lookout, Landfall Hauler 2, Landfall Welder, Landfall Welder 2, Hound 1, Hound 2 | alarm | 1 |
| The Good Intent | Landfall Sergeant, Landfall Hauler 1, Landfall Rifle 1, Landfall Lookout, Landfall Rifle 2, Landfall Hauler 2, Landfall Rifle 3 | alarm | 1 |

Kinds of enemy: `binder` (borrows the body of `mender`), `bulwark` (borrows the body of `trooper`), `burner`, `cutthroat` (borrows the body of `raider`), `damper` (borrows the body of `trooper`), `drone`, `enforcer`, `fencer` (borrows the body of `raider`), `gnats` (borrows the body of `drone`), `gunner`, `handler` (borrows the body of `raider`), `hound` (borrows the body of `drone`), `loader` (borrows the body of `drone`), `lobber` (borrows the body of `gunner`), `mender`, `pylon` (borrows the body of `drone`), `raider`, `rogue`, `roller` (borrows the body of `drone`), `spotter`, `stalker`, `tender` (borrows the body of `drone`), `trooper`, `turret`, `walker`.

## Brendan’s Rest

12 places, 54 people who speak, 1 films, 23 different fight line-ups. Levels when fighting here: 15, 16.

### Places

| Place | Size | Name in the data | Curves | People who speak there |
| --- | --- | --- | --- | --- |
| The Stair | 28×17 | `stair` |  | A man with a writ, A toll buoy, A voice on the water, Brother Anselm, Caldis Vo Annath, Cass, Colm, who has the boat, Fitch Merriweather, balladeer, Juno, Ledger, Lieutenant Sharma, of the patrol, Lorcan, with a book of tickets, Moru Keeps-the-Door, Mr. Abernathy, Neve, Pilar, Sergeant Dahl, retired, Tekk |
| The Door | 78×56 | `door` |  | A man with a writ, A novice, Bo, aged six, Brother Anselm, Brother Cuddy, Caldis Vo Annath, Captain Rosalind Tovar, Cass, Colm, who has the boat, Commander Sable, Dr. Nwosu, Secunda Health, Eamon, who has the sheep, Ilune, Juno, Ledger, Moru Keeps-the-Door, Mother Ita, Mr. Oyelaran, of Oyelaran Transit, Neve, Nuala, in the cabbages, Pilar, Somebody in a sheepskin, The cordon, Tomas |
| The Cloister | 24×15 | `cloister` |  | A small boy with a boot, Caldis Vo Annath, Ilune, Ledger, Lord Vessin of Annath, Moru Keeps-the-Door, Tavish, a father |
| The Orchard | 76×50 | `orchard` |  | Brona, under the trees, Brother Cuddy, Brother Fintan, Director Solheim, Kit Eleven, Kit Thirty, Ledger, Moru Keeps-the-Door, Neve |
| The Beehive Cells | 30×16 | `cells` |  | A wrecker, Brother Cuddy, Ledger, Mirela, Moru Keeps-the-Door |
| The Causeway | 96×40 | `causeway` |  | A wrecker, Brother Cuddy, Captain Merrily Hogg, Captain Rosalind Tovar, Cass, Colm, who has the boat, Diarmid, who sees to the lamps, Juno, Ledger, Moru Keeps-the-Door, Mother Ita, Neve, The cordon |
| The Field of Bells | 26×15 | `stones` |  | A woman with a leash, Colm, who has the boat, Ledger, Moru Keeps-the-Door, Neve |
| The Long Ward | 32×14 | `wards` |  | A man in bed twenty-two, Bed nineteen, Bo, aged six, Brother Anselm, Brother Fintan, Caldis Vo Annath, Captain Rosalind Tovar, Cass, Dr. Nwosu, Secunda Health, Ilune, Juno, Kit Eleven, Kit Thirty, Ledger, Moru Keeps-the-Door, Mr. Abernathy, Mr. Quillon, bed thirty, Nell Osk, a nurse, Neve, Pilar, Tomas |
| The Kitchen, and the long table | 26×14 | `refectory` |  | A proctor from Secunda, A wrecker, Brother Anselm, Dr. Nwosu, Secunda Health, Juno, Ledger, Moru Keeps-the-Door, Mother Ita, Mr. Abernathy, Neve, Pilar, Sister Oonagh, Tomas |
| The Scriptorium | 25×15 | `library` |  | A novice, Brother Cuddy, Brother Leo, a novice, Captain Rosalind Tovar, Cass, Dr. Nwosu, Secunda Health, Ilune, Juno, Ledger, Moru Keeps-the-Door, Mother Ita, Neve, The cordon, Tomas |
| The Second Wind | 34×15 | `plague` |  | Caldis Vo Annath, Captain Rosalind Tovar, Cass, Juno, Ledger, Moru Keeps-the-Door, Neve, The cordon, Tomas |
| The First Ship | 26×14 | `undercroft` |  | Brother Fintan, Captain Rosalind Tovar, Cass, Juno, Ledger, Moru Keeps-the-Door, Neve, The log of the Amity, Tomas |

### Models

31 looks belong to one person, 0 are shared by several, 17 are townspeople with a stand-in and a recipe in `looks.json`, and 0 have nothing.

Stand-ins: `aber` (Mr. Abernathy); `dahl` (Sergeant Dahl, retired); `isle2` (Somebody in a sheepskin); `isle4` (Eamon, who has the sheep); `isle5` (Nuala, in the cabbages); `isle6` (Diarmid, who sees to the lamps); `isle7` (Brona, under the trees); `n-bailie` (A man with a writ); `n-oyel` (Mr. Oyelaran, of Oyelaran Transit); `n-warrant` (Lieutenant Sharma, of the patrol); `nov` (Brother Leo, a novice); `novice` (A novice); `osric` (A man in bed twenty-two); `pilar` (Pilar); `proctor` (A proctor from Secunda); `quillon` (Mr. Quillon, bed thirty); `tavish` (Tavish, a father).

People with a model of their own: Brother Anselm, Bo, aged six, A small boy with a boot, Caldis Vo Annath, Cass, Colm, who has the boat, Brother Cuddy, Brother Fintan, Fitch Merriweather, balladeer, Lorcan, with a book of tickets, Ilune, Mother Ita, Juno, Kit Eleven, Kit Thirty, Captain Merrily Hogg, Ledger, A woman with a leash, Moru Keeps-the-Door, Neve, Nell Osk, a nurse, Sister Oonagh, A wrecker, Captain Rosalind Tovar, Commander Sable, Director Solheim, Tomas, Dr. Nwosu, Secunda Health, Tekk, Lord Vessin of Annath, Mirela.

### Films

1. `thedoor`: 3 captions

### Other effects

None.

### Fights

| Where | Who | How it's won | Seen |
| --- | --- | --- | --- |
| The Stair | Bailiff Chief, Bailiff 1, Bailiff 2, Bailiff with a torch, Bailiff’s Medic, Bailiff’s Clerk, Bailiff with a torch 2, Bailiff 3, Bailiff with a torch 3 | guard | 6 |
| The Stair | Man with the Matches, Oil Carrier 1, Oil Carrier 2, Man with a Torch, Lookout on the Stair, Dray’s Medic | leader | 6 |
| The Door | Masked Adept, Masked Trooper 1, Masked Trooper 2, Masked Gunner, Masked Medic, Masked Breaker, Masked Climber | guard | 4 |
| The Door | Cordon Cleanser 1, Cordon Drone 1, Cordon Cleanser 2, Cordon Drone 2, Cordon Cleanser 3 | hold | 8 |
| The Door | Masked Adept, Masked Trooper 1, Masked Trooper 2, Masked Gunner, Masked Medic | guard | 4 |
| The Cloister | House Blade Captain, House Blade 1, Annath Guard 1, Annath Guard 2, Annath Rifle, Annath Physician, Annath Climber | leader | 5 |
| The Beehive Cells | Wrecker Mate, Wrecker 1, Wrecker 2, Wrecker Gunner, Wrecker Cook, Wrecker 3, Hound 1, Hound 2 | stop | 1 |
| The Beehive Cells | Wrecker Mate, Wrecker 1, Wrecker 2, Wrecker Gunner, Wrecker Cook, Wrecker 3, Wrecker Cook 2, Wrecker Gunner 2, Wrecker 2 | stop | 2 |
| The Beehive Cells | Wrecker Mate, Wrecker 1, Wrecker 2, Wrecker Gunner, Wrecker Cook, Wrecker 3 | stop | 1 |
| The Beehive Cells | Wrecker Mate, Wrecker 1, Wrecker 2, Wrecker Gunner, Wrecker Cook, Wrecker 3, Wrecker Cook 2, Wrecker Gunner 2, Wrecker 2, Hound 1, Hound 2 | stop | 1 |
| The Causeway | Wrecker Chief, Wrecker 1, Wrecker 2, Wrecker Lampman, Wrecker Lookout, Wrecker 3, Wrecker Lampman 2 | leader | 7 |
| The Causeway | Cordon Cleanser 1, Cordon Drone 1, Cordon Cleanser 2, Cordon Marshal | hold | 8 |
| The Causeway | The Street Sweeper, Mule Cart 1, Mule Cart 2, Lamplighter 1, Lamplighter 2, Weed Burner | all | 5 |
| The Causeway | Wrecker Chief, Wrecker 1, Wrecker 2, Wrecker Lampman, Wrecker Lookout, Wrecker 3, Wrecker Lampman 2, Hound 1, Hound 2 | leader | 1 |
| The Causeway | Captain Merrily Hogg, Pirate, with a cold, Pirate, new, Pirate with a net, Pirate, keen, Pirate’s mate, Captain Merrily Hogg 2, Pirate, with a cold 2 | leader | 1 |
| The Causeway | Cordon Drone 1, Cordon Drone 2, Cordon Cleanser, Cordon Drone 3 | all | 1 |
| The Field of Bells | Masked Handler, Masked Trooper 1, Masked Trooper 2, Masked Catcher, Masked Spotter | leader | 4 |
| The Field of Bells | Masked Handler, Masked Trooper 1, Masked Trooper 2, Masked Catcher, Masked Spotter, Masked Gunner | leader | 4 |
| The Kitchen, and the long table | Cordon Proctor Chief, Cordon Proctor 1, Cordon Proctor 2, Cordon Orderly, Cordon Drone 1 | leader | 3 |
| The Kitchen, and the long table | Cordon Proctor Chief, Cordon Proctor 1, Cordon Proctor 2, Cordon Orderly, Cordon Proctor 3, Cordon Clerk, Cordon Drone 1 | leader | 3 |
| The Second Wind | Cordon Cleanser 1, Cordon Drone 1, Cordon Drone 2, Cordon Cleanser 2, Cordon Marshal, Cordon Drone 3 | touch | 8 |
| The First Ship | The Lung, Duct Drone 1, Duct Drone 2, Furnace Hand 1, Scrubber Arm 1, Scrubber Arm 2 | touch | 8 |
| The First Ship | Steward 1, Steward 2, Bell Hop, The Old Purser, First-Aid Box | all | 5 |

Kinds of enemy: `binder` (borrows the body of `mender`), `bulwark` (borrows the body of `trooper`), `burner`, `cutthroat` (borrows the body of `raider`), `damper` (borrows the body of `trooper`), `drone`, `enforcer`, `fencer` (borrows the body of `raider`), `gnats` (borrows the body of `drone`), `gunner`, `handler` (borrows the body of `raider`), `hound` (borrows the body of `drone`), `loader` (borrows the body of `drone`), `lobber` (borrows the body of `gunner`), `mender`, `pylon` (borrows the body of `drone`), `raider`, `rogue`, `roller` (borrows the body of `drone`), `spotter`, `stalker`, `tender` (borrows the body of `drone`), `walker`.

## Aboard, between worlds

1 places, 31 people who speak, 10 films, 3 different fight line-ups. Levels when fighting here: 13, 15.

### Places

| Place | Size | Name in the data | Curves | People who speak there |
| --- | --- | --- | --- | --- |
| The Spare Berth | 53×68 | `ship` |  | A bell, A boy off the ore barge, A clerk from Dray, with a suitcase, A girl off the ore barge, A man in a hat, Brother Anselm, Brother Fintan, Caldis Vo Annath, Cass, Clemency Hart, of Meliora, Commander Sable, Dunstan Calder, a skipper, Einar, seventeen, Emergency band, Farid Reyhani, Ilune, Juno, Ledger, Moru Keeps-the-Door, Mother Ita, Neve, Noor, eight months gone, Patrol Post Eleven, Private Ysolde, without her mask, Protectorate Traffic, on the radio, Somebody on a yacht, The farmers’ band, The radio, and sixty barges, The skipper of the Ninepence, The wood, Tomas |

### Models

16 looks belong to one person, 2 are shared by several, 1 are townspeople with a stand-in and a recipe in `looks.json`, and 0 have nothing.

Shared figures, most used first. These are the people who would gain most from a model of their own:

- `cass` (2): Cass, Patrol Post Eleven
- `jonas` (2): A boy off the ore barge, Einar, seventeen

Stand-ins: `n-marsh` (Dunstan Calder, a skipper).

People with a model of their own: Brother Anselm, Caldis Vo Annath, Farid Reyhani, Brother Fintan, Noor, eight months gone, A girl off the ore barge, Clemency Hart, of Meliora, Ilune, Mother Ita, Juno, Ledger, Private Ysolde, without her mask, Moru Keeps-the-Door, Neve, Commander Sable, Tomas.

### Films

1. `acttwo`: 3 captions
2. `named`: 2 captions
3. `ombra`: 3 captions
4. `left-om`: 2 captions
5. `perpetua`: 3 captions
6. `left-pp`: 1 caption
7. `tern`: 3 captions
8. `left-tn`: 2 captions
9. `rest`: 3 captions
10. `left-br`: 2 captions

### Other effects

`climb`, `fade`, `private` (juno, neve, tomas, caldis, cass, ledger, moru), `space` (quiet, flying)

### Fights

| Where | Who | How it's won | Seen |
| --- | --- | --- | --- |
| The Spare Berth | Wrecker 1, Wrecker 2, Wrecker Gunner, Man With a Script, Wrecker 3, Wrecker Medic, Hound 1, Hound 2 | leader | 1 |
| The Spare Berth | Wrecker 1, Wrecker 2, Wrecker Gunner, Man With a Script, Wrecker 3, Wrecker Medic, Man With a Script 2 | leader | 1 |
| The Spare Berth | Wrecker 1, Wrecker 2, Wrecker Gunner, Man With a Script, Wrecker 3, Wrecker Medic, Man With a Script 2, Hound 1, Hound 2 | leader | 1 |

Kinds of enemy: `bulwark` (borrows the body of `trooper`), `damper` (borrows the body of `trooper`), `fencer` (borrows the body of `raider`), `gunner`, `handler` (borrows the body of `raider`), `hound` (borrows the body of `drone`), `lobber` (borrows the body of `gunner`), `mender`, `rogue`.

## The numbers

- Games played: 8. Reached Secunda: 8. Errors: 0.
- Levels on reaching Secunda: 16.
