# Act 1: what the Unreal build needs

Made by `node tools/act1.mjs` from version 1.63.0: Act 1 was played 16 times with different answers, and this is everything the rules asked the screen for. Run it again after any change to Act 1, and read the numbers at the bottom.

The story, the words and the dice all come from `core/`. Nothing on this page has to be written in Unreal; it has to be *shown*. `core/PROTOCOL.md` says how each message arrives.

## Places (17)

| Place | Size | Name in the data | People who speak there |
| --- | --- | --- | --- |
| The Spare Berth | 53×68 | `ship` | Commander Sable, Customs cutter, Emergency band, Imani, Juno, Masked intruder, Neve, Teague, from upstairs, Tomas |
| Kestrel Waystation | 62×42 | `kestrel` | Brother Anselm, Dutch, Ingeborg, and her lawn, Juno, Mother with a suitcase, Ozan, who does noodles, Quill, Saskia, meeting somebody, Stationmaster Marrable, Stranded pilot, Tobiah, at the capsules, Tomas, Varo |
| Cutter’s Dock | 18×12 | `bay` | Bett, Commander Sable, Corporal Reyes, Dockhand, Hadda Lifts-the-Roof, Juno, Neve, Orr, Overseer Maddox, Private Hollis, Tomas, Wen, `box` |
| Cutter’s Row, Inari | 72×54 | `town` | Amal, Ansgar, the weigh clerk, Berit, at the wash house, Bond clerk, Cook, Corley, who mends bicycles, Corporal Reyes, Counsel Thorne, Delegate Adisa Orlan, Director Haskin, Dov, Dr. Halima Voss, Ferd, with half a drill, Ferris, Imani, Ivo, Juno, Mabry, who listens, Miner, Miss Quaye, the schoolteacher, Ms. Holt, Payroll, Nadja, waiting for the shuttle, Neve, Old Bram Tully, Overseer Maddox, Pax, Pia, Private Lim, Roza, hanging out washing, Stig, in the stockroom, Teague, from upstairs, Teodor, and his cabbages, Tomas, Wen, `hall` |
| Shaft Nine | 66×42 | `mine` | Juno, Neve, Orr, Tomas |
| Shaft Nine, the old gallery | 62×38 | `gallery` | A voice on the speaker, Juno, Neve, Tomas |
| Shaft Nine, level two | 62×44 | `deep` | Juno, Neve, Overseer Maddox, Shift boss Oda, Tam, Tomas, Young Jem |
| The Lower Row | 66×48 | `under` | Advocate Oriel, Amal, Deputy Crane, Dov, Fenna Quist, Gorm, who minds the pumps, Hadda Lifts-the-Roof, Ilka, with a candle, Jory, Juno, Kemal, who keeps the score, Maire, at the long tables, Maude, at the wash, Mrs. Pim, Neve, Nib, Night-shift miner, Old Bram Tully, Overseer Maddox, Private Hollis, Rikk, Seamstress, Sefa, Surveyor Amsel, Tikk, Tomas, Wen |
| The Guardhouse | 22×17 | `guard` | Desk sergeant, Juno, Neve, Prisoner, Rikk, Tomas |
| The Slag Flats | 84×56 | `flats` | Biscuit, Jory, Juno, Masked intruder, Neve, Scrapper, Surveyor Amsel, Tomas |
| The Air Works | 58×42 | `works` | Bas, on his break, Deputy Crane, Ivo, Juno, Ms. Holt, Payroll, Neve, Signe, who minds the turbines, Stoker, Stoker Mull, Tilde, Tomas |
| The Intake | 24×11 | `intake` | Gerald, Juno, Neve, Tomas |
| Row Six, sealed | 26×14 | `six` | A small girl, Juno, Moll Abney, Neve, Tomas |
| The unmarked cutter | 18×8 | `cutter` | Commander Sable, Neve, Tomas |
| On top of the dome | 72×48 | `skin` | Juno, Neve, Tomas |
| The Company Floor | 58×38 | `floor` | Juno, Mr. Osei, Ms. Holt, Payroll, Neve, Tomas |
| The Candlemas | 24×9 | `candle` | Eleven voices, Juno, Juno, Neve, Tomas, You |

The maps themselves are in `Content/Data/places.json`. One tile is 1.5 m.

## People who speak (94)

Each needs a figure and a portrait. The name in brackets is the look in `Content/Data/people.json`; a voice on a radio has none.

- `box`
- `hall`
- A small girl (`kc5`)
- A voice on the speaker
- Advocate Oriel (`oriel`): a lawyer
- Amal (`amal`): runs the other half of the canteen
- Ansgar, the weigh clerk (`ansgar`)
- Bas, on his break (`town2`)
- Berit, at the wash house (`berit`)
- Bett (`bett`)
- Biscuit (`biscuit`)
- Bond clerk (`clerk`)
- Brother Anselm (`anselm`): a brother from Brendan’s Rest, a long way from home
- Commander Sable (`sable`)
- Commander Sable (`sable`)
- Cook (`cook`)
- Corley, who mends bicycles (`town2`)
- Corporal Reyes (`reyes`)
- Counsel Thorne (`thorne`)
- Customs cutter
- Delegate Adisa Orlan (`orlan`): the town’s delegate
- Deputy Crane (`crane`): Dray’s deputy, down here
- Desk sergeant (`serge`)
- Director Haskin (`haskin`): runs Inari for Dray
- Dockhand (`orun-m`)
- Dov (`dov`): runs the canteen
- Dr. Halima Voss (`voss`): the town’s doctor
- Dutch (`dutch`)
- Eleven voices (`echo`)
- Emergency band
- Fenna Quist (`quist`)
- Ferd, with half a drill (`ferd`)
- Ferris (`ferris`)
- Gerald (`gerald`)
- Gorm, who minds the pumps (`town6`)
- Hadda Lifts-the-Roof (`hadda`): an Orun, from the Lower Row
- Ilka, with a candle (`town5`)
- Imani (`imani`): Juno’s daughter
- Ingeborg, and her lawn (`town9`)
- Ivo (`ines`): the night engineer
- Jory (`jory`)
- Juno (`echo`)
- Juno (`juno`): your passenger, going home to Inari
- Kemal, who keeps the score (`town8`)
- Mabry, who listens (`mabry`)
- Maire, at the long tables (`town9`)
- Masked intruder (`maskgun`)
- Maude, at the wash (`town7`)
- Miner (`miner-f`)
- Miss Quaye, the schoolteacher (`town7`)
- Moll Abney (`miner-f`)
- Mother with a suitcase (`cook`)
- Mr. Osei (`clerk`)
- Mrs. Pim (`cook`)
- Ms. Holt, Payroll (`holt`)
- Nadja, waiting for the shuttle (`town3`)
- Neve (`neve`): called for help on the radio
- Nib (`thug`)
- Night-shift miner (`miner`)
- Old Bram Tully (`bram`): an old miner, who knows the tunnels
- Orr (`raider`)
- Overseer Maddox (`rusk`): runs the dock for Dray
- Ozan, who does noodles (`town4`)
- Pax (`pax`)
- Pia (`pia`): does the parcels
- Prisoner (`clerk`)
- Private Hollis (`hollis`)
- Private Lim (`trooper`)
- Quill (`quill`): sells fuel on Kestrel
- Rikk (`rikk`)
- Roza, hanging out washing (`town5`)
- Saskia, meeting somebody (`town3`)
- Scrapper (`thug`)
- Seamstress (`sael-f`)
- Sefa (`sefa`)
- Shift boss Oda (`oda`)
- Signe, who minds the turbines (`town1`)
- Stationmaster Marrable (`marrable`): runs Kestrel Station
- Stig, in the stockroom (`town4`)
- Stoker (`miner`)
- Stoker Mull (`mull`)
- Stranded pilot (`gpilot`)
- Surveyor Amsel (`lund`)
- Tam (`miner`)
- Teague, from upstairs (`x-teague`)
- Teodor, and his cabbages (`town4`)
- Tikk (`tikk`): a Sael, with a stall
- Tilde (`tilde`)
- Tobiah, at the capsules (`town6`)
- Tomas (`tomas`): your engineer
- Varo (`raider`): hunts people for their bonds
- Wen (`wen`): shut in the container
- You (`echo`)
- Young Jem (`miner`)

## Films, in the order they first play (22)

Shot lists are in `game/reel.js`, and the words in `rules/reels.js`. See `unreal/FILMS.md`. One more, `named`, plays at the very start of Act 2.

1. `open`: 4 captions
2. `aboard`: 2 captions
3. `approach`: 1 caption
4. `hall`: 2 captions
5. `undock`: 1 caption
6. `crates`: 1 caption
7. `alarm`: no words
8. `drones`: no words
9. `inari`: 1 caption
10. `landing`: 1 caption
11. `dockin`: 2 captions
12. `clamps`: 1 caption
13. `morning`: 1 caption
14. `raid`: 1 caption
15. `prowl`: no words
16. `sable`: 2 captions
17. `liftoff`: 1 caption
18. `grapple`: 1 caption
19. `below`: 2 captions
20. `both`: 2 captions
21. `homeward`: 1 caption
22. `boarders`: no words (seen in 6 of 16 games: it depends on a choice)

## Other effects

- `ally`
- `bring`
- `echo`: `hush`, `row`, `count`, `twelfth`, `rise`, `knock`, `dark`, `close`, `ceiling`, `end`
- `fade`
- `fire`
- `gateclose`
- `lights`
- `rain`
- `space`: `flying`, `inari`, `gate`
- `stage`
- `unlit`
- `walked`
- `walkout`

## Fights (45 different line-ups)

| Where | Who | How it's won | Seen |
| --- | --- | --- | --- |
| The Spare Berth | Stowaway Drone 1, Stowaway Drone 2, Stowaway Drone 3, Stowaway Drone 4, Stowaway Drone 5, Stowaway Drone 6 | all | 14 |
| The Spare Berth | Boarding Sergeant, Boarder 1, Boarder 2, Boarding Gunner, Boarder 3, Boarder 4, Boarder Medic, Boarding Gunner 2, Breaching Drone 1, Breaching Drone 2 | leader | 4 |
| The Spare Berth | Stowaway Drone 1, Stowaway Drone 2, Stowaway Drone 3, Stowaway Drone 4 | all | 2 |
| The Spare Berth | Boarding Sergeant, Boarder 1, Boarder 2, Boarding Gunner, Boarder 3, Boarder Medic, Boarding Gunner 2, Breaching Drone 1, Breaching Drone 2 | leader | 2 |
| Kestrel Waystation | Varo, Bounty Hunter 1, Bounty Hunter 2, Bounty Hunter 3, Bounty Hunter 4, Bounty Hunter 5 | leader | 12 |
| Kestrel Waystation | Desperate Pilot 1, Freight Captain, Desperate Pilot 2, Ship’s Marshal, Desperate Pilot 3, Bosun, Desperate Pilot 4, Gunnery Mate, Loader Drone 1, Loader Drone 2, First Officer | seize | 5 |
| Kestrel Waystation | Desperate Pilot 1, Freight Captain, Desperate Pilot 2, Ship’s Marshal, Desperate Pilot 3, Bosun, Gunnery Mate, Desperate Pilot 5, Loader Drone 1, Loader Drone 2, First Officer | seize | 1 |
| Cutter’s Dock | Overseer Maddox, Dray Trooper, Hired Gun 1 | clock | 10 |
| Cutter’s Dock | Commander Sable, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Gunner 3, Masked Trooper 2, Masked Gunner 4, Masked Trooper 3, Masked Gunner 5 | leader | 5 |
| Cutter’s Dock | Commander Sable, Masked Gunner 1, Masked Gunner 2, Masked Gunner 3, Masked Gunner 4, Masked Gunner 5, Masked Gunner 6, Masked Gunner 7, Masked Gunner 8 | leader | 4 |
| Cutter’s Dock | Commander Sable, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Trooper 2, Masked Medic, Masked Gunner 3, Masked Trooper 3, Masked Gunner 4 | leader | 2 |
| Cutter’s Dock | Overseer Maddox, Dray Trooper | clock | 1 |
| Cutter’s Row, Inari | Company Guard 1, Company Guard 2, Company Gunner, Hired Gun 1, Hired Gun 2, Company Guard 3, Company Gunner 2, Hired Gun 3, Company Guard 4 | alarm | 5 |
| Shaft Nine | Shaft Gunner, Shaft Guard 1, Shaft Guard 2, Hired Gun 1, Hired Gun 2, Survey Drone | reach | 4 |
| Shaft Nine | Shaft Gunner, Shaft Guard 1, Shaft Guard 2, Hired Gun 1, Hired Gun 2, Survey Drone, Shaft Gunner 2, Shaft Guard 3, Hired Gun 3 | reach | 1 |
| Shaft Nine | Shaft Guard 1, Shaft Gunner, Hired Gun 1 | all | 4 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4, Gallery Stalker 5, Gallery Stalker 6 | hold | 6 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4, Gallery Stalker 5 | hold | 2 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4, Gallery Stalker 5, Gallery Stalker 6, Gallery Stalker 7, Gallery Stalker 8, Gallery Stalker 9 | hold | 7 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4 | hold | 1 |
| Shaft Nine, level two | Shaft Stalker 1, Shaft Stalker 2, Shaft Stalker 3, Shaft Stalker 4, Shaft Stalker 5, Shaft Stalker 6, Shaft Stalker 7 | hold | 9 |
| Shaft Nine, level two | Shaft Stalker 1, Shaft Stalker 2, Shaft Stalker 3, Shaft Stalker 4, Shaft Stalker 5, Shaft Stalker 6, Shaft Stalker 7, Shaft Stalker 8, Shaft Stalker 9 | hold | 7 |
| The Lower Row | Deputy Crane, Company Guard 1, Company Guard 2, Hired Gun 1, Company Gunner, Hired Gun 2, Company Guard 3, Company Guard 4, Company Gunner 2 | leader | 16 |
| The Lower Row | Nib, Dosh, Little Per, Per’s Brother, Per’s Other Brother, A Cousin, Another Cousin, Per’s Other Brother 3, Another Cousin 6 | leader | 8 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Guard Spotter, Off-duty Guard, Guard 4, Guard 4, Guard Gunner 2, Off-duty Guard 2 | alarm | 1 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Guard Spotter, Off-duty Guard, Guard 3, Guard Gunner 2, Off-duty Guard 2, Guard 4 | alarm | 4 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Off-duty Guard 1, Off-duty Guard 2, Watch Drone 1, Watch Drone 2, Guard 3, Guard 4 | alarm | 1 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Guard Spotter, Off-duty Guard, Guard 4 | alarm | 3 |
| The Slag Flats | Void Stalker 1, Void Stalker 2, Void Stalker 3, Void Stalker 4, Void Stalker 5, Void Stalker 6, Void Stalker 7, Void Stalker 8, Void Stalker 9 | all | 9 |
| The Slag Flats | Old Grinder, Tender Drone 1, Tender Drone 2, Tender Drone 3, Tender Drone 4, Tender Drone 5, Tender Drone 6, Tender Drone 7, Tender Drone 8 | all | 2 |
| The Slag Flats | Scrapper 1, Scrapper 2, Scrapper With a Gun, Scrapper 3, Scrapper 4, Scrapper’s Brother, Scrapper’s Brother 3, Scrapper 5, Scrapper’s Brother 4 | guard | 2 |
| The Air Works | Works Guard 1, Works Burner, Crane’s Man 1, Crane’s Man 2, Crane’s Man 3, Deputy Crane, Works Burner 2, Works Guard 2, Deputy Crane 2 | leader | 7 |
| The Air Works | Works Guard 1, Works Burner, Crane’s Man 1, Crane’s Man 2, Crane’s Man 3, Deputy Crane, Works Burner 2, Works Guard 2 | leader | 1 |
| The Intake | The Sweeper, Brush Drone 1, Brush Drone 2, Brush Drone 3, Brush Drone 4, Brush Drone 5, Brush Drone 6, Brush Drone 7, Brush Drone 8 | touch | 15 |
| The Intake | The Sweeper, Brush Drone 1, Brush Drone 2, Brush Drone 3, Brush Drone 4, Brush Drone 5, Brush Drone 6 | touch | 1 |
| Row Six, sealed | Crane’s Heavy 1, Crane’s Gunner, Crane’s Man 1, Crane’s Heavy 2, Crane’s Man 2, Sniffer Drone 1, Sniffer Drone 2, Crane’s Man 3, Crane’s Heavy 3 | seize | 11 |
| The unmarked cutter | Cutter Sergeant, Cutter Guard 1, Cutter Guard 2, Cutter Gunner 1, Cutter Guard 3, Cutter Gunner 2, Cutter Drone 1, Cutter Drone 2, Cutter Medic | reach | 6 |
| The unmarked cutter | Cutter Sergeant, Cutter Guard 1, Cutter Guard 2, Cutter Gunner 1, Cutter Guard 3, Cutter Gunner 2, Cutter Drone 1, Cutter Guard 4, Cutter Gunner 3 | reach | 10 |
| On top of the dome | Mender 1, Mender 2, Mender 3, Mender 4, Mender-in-Chief, Mender 5, Mender 6, Mender 7, Mender 8 | touch | 6 |
| On top of the dome | Mender 1, Mender 2, Mender 3, Mender 4, Mender-in-Chief, Mender 5 | touch | 4 |
| On top of the dome | Mender 1, Mender 2, Mender 3, Mender 4, Mender-in-Chief, Mender 5, Mender 6 | touch | 1 |
| The Company Floor | Sock Guard 1, Sock Guard 2, Sock Gunner, Sock Guard 3, Crane’s Man 4, Sock Guard 4, Sock Gunner 2, Crane’s Man 2, Sock Guard 5 | reach | 2 |
| The Company Floor | Sock Guard 1, Sock Guard 2, Sock Gunner, Sock Guard 3, Crane’s Man 4, Sock Medic, Crane’s Man 5, Desk Drone, Sock Guard 4 | reach | 2 |
| The Company Floor | Floor Gunner, Floor Guard 1, Floor Guard 2, Crane’s Cousin, Alarm Drone 1, Floor Gunner 2, Floor Guard 3, Crane’s Cousin 2, Alarm Drone 2 | clock | 3 |
| The Candlemas | Echo 1, Echo 2, Echo 3, Echo 4, Echo 5, Echo 6, Echo 7, Echo 8, Echo 9 | reach | 3 |

Kinds of enemy to model: `bulwark`, `burner`, `cutthroat`, `drone`, `enforcer`, `gunner`, `hound`, `mender`, `raider`, `roller`, `spotter`, `stalker`, `thug`, `trooper`, `walker`.

## Messages used

This run answers the hands-on games (locks, sneaking, hacking, flying) with dice, the way the Unreal host does, so they don't appear here.

| Message | Times asked, over 16 games |
| --- | --- |
| `line` | 14341 |
| `note` | 2770 |
| `ask` | 2557 |
| `travel` | 2391 |
| `xp` | 1678 |
| `refresh` | 917 |
| `sound` | 888 |
| `goal` | 885 |
| `fx` | 873 |
| `rolled` | 737 |
| `party` | 549 |
| `tip` | 276 |
| `fight` | 226 |
| `levelup` | 106 |
| `end` | 16 |

## The numbers

- Games played: 16. Finished Act 1: 16. Errors: 0.
- Questions asked: 2557, with 7485 answers offered.
- Levels at the end: 7, 8.
- People with no look set: Customs cutter, Emergency band, `box`, `hall`, A voice on the speaker.
- Speakers missing from the cast list: none.
- Films the rules ask for that have no entry in `rules/reels.js`: none.
