# Act 1: what the Unreal build needs

Made by `node tools/act1.mjs` from version 1.66.0: Act 1 was played 24 times with different answers, and this is everything the rules asked the screen for. Run it again after any change to Act 1, and read the numbers at the bottom.

The story, the words and the dice all come from `core/`. Nothing on this page has to be written in Unreal; it has to be *shown*. `core/PROTOCOL.md` says how each message arrives.

## Confirmed for version 1.64 (still true at 1.65)

Act 1 is finished on the story side. Build from it; it is not expected to change.

- **Words.** The whole main story was read through again, as it plays, and every Act 1 scene was checked by program for spelling, for the voices that never use contractions (Brother Anselm, Hadda), and for names that were changed earlier. Six stray numbers were varied. Nothing else needed changing.
- **Fights.** Each of the 14 story fights was played about 1,200 times at each setting, adjusted, and played again on fresh games: the computer player wins 90% on Normal, 83% on Tough and 75% on Hard. Somebody goes down in the first round in 2 to 4 fights in a hundred.
- **Levels.** Somebody who mostly follows the story leaves Act 1 at level 6 or 7, and somebody who does everything at 7 or 8. The people you fight in Act 1 stop at level 5, and Act 2 starts everybody at 6 or better.
- **Rules.** `tests/act1.test.js` and the other Act 1 tests pass, and `tools/fightcheck.mjs` finds no rule broken in any Act 1 fight.
- **Not confirmed.** Nobody has played Act 1 by hand since these changes, the sound has not been listened to, and nothing here has been seen in Unreal.

## What Unreal still has to build for Act 1

1. The 17 places below, from `Content/Data/places.json` and `placements.json`.
2. A figure and a portrait for everybody in the list of people. All but nine looks have a model. The nine (`town1` to `town9`) are ordinary townspeople who are sewn together from a recipe in the browser: `looks.json` gives each a `stand_in` model and the recipe (`sewn`: skin, hair, clothes and their colors). Use the stand-in, tinted from the recipe, until somebody makes them models of their own.
3. The conversation screen with the dice throw and stamps: `unreal/DIALOGUE.md`.
4. The 22 films below, and `gateclose`: `unreal/FILMS.md`.
5. The fight screen. Every fight below arrives as messages; `core/PROTOCOL.md` has them.
6. The other effects in the list below (`fire`, `lights`, `rain` and the rest).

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

## Models for those people

59 looks have a model of their own, 9 use a stand-in, and 0 have nothing.

| Look | Model | Made from | Who |
| --- | --- | --- | --- |
| `amal` | `p-amal` | palestinian_cook_rigged.glb | Amal |
| `anselm` | `p-anselm` | Swiss_Monk_Rigged.glb | Brother Anselm |
| `ansgar` | `p-ansgar` | Ansgar_Rigged_Character.glb | Ansgar, the weigh clerk |
| `berit` | `p-berit` | Berit_Rigged.glb | Berit, at the wash house |
| `bett` | `p-bett` | FinnishMechanicRigged_1.glb | Bett |
| `biscuit` | `d-biscuit` | Biscuit_Survey_Drone.glb | Biscuit |
| `bram` | `p-bram` | Rigged_Dutch_Miner.glb | Old Bram Tully |
| `clerk` | `p-town-m` | South_Asian_Man_Rigged.glb | Bond clerk, Prisoner, Mr. Osei |
| `cook` | `p-town-f` | Ghanaian_Woman_Rigged.glb | Mother with a suitcase, Mrs. Pim, Cook |
| `crane` | `p-crane` | Heavyset_Man_Rigged.glb | Deputy Crane |
| `dov` | `p-dov` | Rigged_Israeli_Cook.glb | Dov |
| `dutch` | `p-dutch` | Rigged_Lanky_Older_Man.glb | Dutch |
| `echo` | `p-echo` | Pale_Eyeless_Creature_Rigged.glb | Juno, You, Eleven voices |
| `ferd` | `p-ferd` | Ferd_Miner_Rigged.glb | Ferd, with half a drill |
| `ferris` | `p-ferris` | Rigged_Frail_Man.glb | Ferris |
| `gerald` | `p-gerald` | StylizedEngineerRigged.glb | Gerald |
| `gpilot` | `p-gpilot` | GreekFreightPilotRigged.glb | Stranded pilot |
| `hadda` | `p-hadda` | alien_worker_rigged.glb | Hadda Lifts-the-Roof |
| `haskin` | `p-haskin` | TiredThinManRigged.glb | Director Haskin |
| `hollis` | `p-hollis` | skinny_military_man_rigged.glb | Private Hollis |
| `holt` | `p-holt` | korean_woman_rigged.glb | Ms. Holt, Payroll |
| `imani` | `p-imani` | black_girl_rigged.glb | Imani |
| `ines` | `p-ivo` | HungarianEngineerRigged.glb | Ivo |
| `jory` | `p-jory` | Ukrainian_Miner_Rigged.glb | Jory |
| `juno` | `p-juno` | Meshy_AI_RiggedMineRescueCharacter_20261225_animate.glb | Juno |
| `kc5` | `p-kid5` | Child_5_Rigged.glb | A small girl |
| `lund` | `p-lund` | Rigged_Norwegian_Surveyor.glb | Surveyor Amsel |
| `mabry` | `p-mabry` | Mabry_Rigged.glb | Mabry, who listens |
| `marrable` | `p-marrable` | WelshStationmasterRigged.glb | Stationmaster Marrable |
| `maskgun` | `p-maskgun` | covert_soldier_rigged.glb | Masked intruder |
| `miner` | `p-miner-m` | Andean_Miner_Rigged.glb | Young Jem, Tam, Night-shift miner, Stoker |
| `miner-f` | `p-miner-f` | Polish_Miner_Rigged.glb | Moll Abney, Miner |
| `mull` | `p-mull` | Scottish_Blacksmith_Rigged.glb | Stoker Mull |
| `neve` | `p-neve` | Neve_Rigged_Character.glb | Neve |
| `oda` | `p-oda` | Rigged_Miner_Woman.glb | Shift boss Oda |
| `oriel` | `p-oriel` | alien_woman_rigged.glb | Advocate Oriel |
| `orlan` | `p-orlan` | Dignified_Nigerian_Man_Rigged.glb | Delegate Adisa Orlan |
| `orun-m` | `p-orun-m` | male_alien_worker_rigged.glb | Dockhand |
| `pax` | `p-kid2` | Child_2_Rigged.glb | Pax |
| `pia` | `p-pia` | Brazilian_Courier_Rigged.glb | Pia |
| `quill` | `p-quill` | Rigged_Anxious_Alien_Mechanic.glb | Quill |
| `quist` | `p-quist` | dutch_theatrical_woman_rigged.glb | Fenna Quist |
| `raider` | `p-raider-m` | Rigged_Male_Mercenary.glb | Varo, Orr |
| `reyes` | `p-reyes` | Rigged_Filipino_Naval_Officer.glb | Corporal Reyes |
| `rikk` | `p-rikk` | alien_gambler_rikk_rigged.glb | Rikk |
| `rusk` | `p-rusk` | Armored_Warrior_Rigged.glb | Overseer Maddox |
| `sable` | `p-sable` | Alien_Woman_NPC_Rigged.glb | Commander Sable |
| `sael-f` | `p-sael-f` | alien_trader_female_rigged.glb | Seamstress |
| `sefa` | `p-sefa` | Samoan_Woman_Character_Rig.glb | Sefa |
| `serge` | `p-serge` | JamaicanGuardRigged.glb | Desk sergeant |
| `thorne` | `p-thorne` | woman_tailored_suit_rigged.glb | Counsel Thorne |
| `thug` | `p-raider-m` | Rigged_Male_Mercenary.glb | Nib, Scrapper |
| `tikk` | `p-tikk` | alien_trader_rigged.glb | Tikk |
| `tilde` | `p-girl` | Rigged_Realistic_Girl.glb | Tilde |
| `tomas` | `p-tomas` | TomasBipedRigged.glb | Tomas |
| `trooper` | `p-trooper` | rigged_security_soldier.glb | Private Lim |
| `voss` | `p-voss` | Somali_Doctor_Rigged.glb | Dr. Halima Voss |
| `wen` | `p-wen` | vietnamese_miner_rigged.glb | Wen |
| `x-teague` | `p-town-m` | South_Asian_Man_Rigged.glb | Teague, from upstairs |

| Look | Stand-in | Recipe | Who |
| --- | --- | --- | --- |
| `town1` | `p-town-f` | woman, shortf hair #17110f, skin #a8805f, shirt #6a7a8a, longskirt #6a7a8a, boots #3a2a20 | Signe, who minds the turbines |
| `town2` | `p-town-m` | man, short hair #8e8a86, skin #70503f, shirt #8a9a8a, shorts #3e4654, boots #1c1a1c | Bas, on his break, Corley, who mends bicycles |
| `town3` | `p-town-f` | woman, long hair #b08850, skin #e4c2a6, tee #b8a888, trousers #6a5a40, vest #4a4a48, boots #4a3426 | Nadja, waiting for the shuttle, Saskia, meeting somebody |
| `town4` | `p-town-m` | man, short hair #2c1c12, skin #70503f, shirt #6a7a8a, shorts #5a4a38, boots #1c1a1c | Stig, in the stockroom, Teodor, and his cabbages, Ozan, who does noodles |
| `town5` | `p-town-f` | woman, buns hair #5a3820, skin #e4c2a6, shirt #d8c8a0, trousers #3e4654, boots #2c2018 | Ilka, with a candle, Roza, hanging out washing |
| `town6` | `p-town-m` | man, short hair #17110f, skin #8a6750, shirt #8a9a8a, trousers #5a4a38, vest #4a4a48, boots #2c2018 | Gorm, who minds the pumps, Tobiah, at the capsules |
| `town7` | `p-town-f` | woman, buns hair #9a4a22, skin #fff2ea, tee #6a7a8a, longskirt #6a7a8a, boots #4a3426 | Maude, at the wash, Miss Quaye, the schoolteacher |
| `town8` | `p-town-m` | man, parted hair #d8d4cc, skin #a8805f, tee #a84a38, trousers #4a4a48, vest #3e4654, boots #2c2018 | Kemal, who keeps the score |
| `town9` | `p-town-f` | woman, shortf hair #8e8a86, skin #fff2ea, tee #a84a38, trousers #5a4a38, boots #3a2a20 | Maire, at the long tables, Ingeborg, and her lawn |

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
22. `boarders`: no words (seen in 11 of 24 games: it depends on a choice)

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

## Fights (47 different line-ups)

| Where | Who | How it's won | Seen |
| --- | --- | --- | --- |
| The Spare Berth | Stowaway Drone 1, Stowaway Drone 2, Stowaway Drone 3, Stowaway Drone 4, Stowaway Drone 5, Stowaway Drone 6 | all | 22 |
| The Spare Berth | Boarding Sergeant, Boarder 1, Boarder 2, Boarding Gunner, Boarder 3, Boarder 4, Boarder Medic, Boarding Gunner 2, Breaching Drone 1, Breaching Drone 2 | leader | 9 |
| The Spare Berth | Stowaway Drone 1, Stowaway Drone 2, Stowaway Drone 3, Stowaway Drone 4 | all | 2 |
| The Spare Berth | Boarding Sergeant, Boarder 1, Boarder 2, Boarding Gunner, Boarder 3, Boarder Medic, Boarding Gunner 2, Breaching Drone 1, Breaching Drone 2 | leader | 2 |
| Kestrel Waystation | Varo, Bounty Hunter 1, Bounty Hunter 2, Bounty Hunter 3, Bounty Hunter 4, Bounty Hunter 5 | leader | 19 |
| Kestrel Waystation | Desperate Pilot 1, Freight Captain, Desperate Pilot 2, Ship’s Marshal, Desperate Pilot 3, Bosun, Desperate Pilot 4, Gunnery Mate, Loader Drone 1, Loader Drone 2, First Officer | seize | 7 |
| Kestrel Waystation | Desperate Pilot 1, Freight Captain, Desperate Pilot 2, Ship’s Marshal, Desperate Pilot 3, Bosun, Gunnery Mate, Desperate Pilot 5, Loader Drone 1, Loader Drone 2, First Officer | seize | 2 |
| Cutter’s Dock | Overseer Maddox, Dray Trooper, Hired Gun 1 | clock | 15 |
| Cutter’s Dock | Commander Sable, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Gunner 3, Masked Trooper 2, Masked Gunner 4, Masked Trooper 3, Masked Gunner 5 | leader | 6 |
| Cutter’s Dock | Commander Sable, Masked Gunner 1, Masked Gunner 2, Masked Gunner 3, Masked Gunner 4, Masked Gunner 5, Masked Gunner 6, Masked Gunner 7, Masked Gunner 8 | leader | 5 |
| Cutter’s Dock | Commander Sable, Masked Gunner 1, Masked Gunner 2, Masked Trooper 1, Masked Trooper 2, Masked Medic, Masked Gunner 3, Masked Trooper 3, Masked Gunner 4 | leader | 3 |
| Cutter’s Dock | Overseer Maddox, Dray Trooper | clock | 1 |
| Cutter’s Row, Inari | Company Guard 1, Company Guard 2, Company Gunner, Hired Gun 1, Hired Gun 2, Company Guard 3, Company Gunner 2, Hired Gun 3, Company Guard 4 | alarm | 9 |
| Shaft Nine | Shaft Gunner, Shaft Guard 1, Shaft Guard 2, Hired Gun 1, Hired Gun 2, Survey Drone | reach | 5 |
| Shaft Nine | Shaft Gunner, Shaft Guard 1, Shaft Guard 2, Hired Gun 1, Hired Gun 2, Survey Drone, Shaft Gunner 2, Shaft Guard 3, Hired Gun 3 | reach | 4 |
| Shaft Nine | Shaft Guard 1, Shaft Gunner, Hired Gun 1 | all | 5 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4, Gallery Stalker 5, Gallery Stalker 6 | hold | 8 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4, Gallery Stalker 5 | hold | 5 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4, Gallery Stalker 5, Gallery Stalker 6, Gallery Stalker 7, Gallery Stalker 8, Gallery Stalker 9 | hold | 9 |
| Shaft Nine, the old gallery | Gallery Stalker 1, Gallery Stalker 2, Gallery Stalker 3, Gallery Stalker 4 | hold | 2 |
| Shaft Nine, level two | Shaft Stalker 1, Shaft Stalker 2, Shaft Stalker 3, Shaft Stalker 4, Shaft Stalker 5, Shaft Stalker 6, Shaft Stalker 7 | hold | 15 |
| Shaft Nine, level two | Shaft Stalker 1, Shaft Stalker 2, Shaft Stalker 3, Shaft Stalker 4, Shaft Stalker 5, Shaft Stalker 6, Shaft Stalker 7, Shaft Stalker 8, Shaft Stalker 9 | hold | 9 |
| The Lower Row | Deputy Crane, Company Guard 1, Company Guard 2, Hired Gun 1, Company Gunner, Hired Gun 2, Company Guard 3, Company Guard 4, Company Gunner 2 | leader | 24 |
| The Lower Row | Nib, Dosh, Little Per, Per’s Brother, Per’s Other Brother, A Cousin, Another Cousin, Per’s Other Brother 3, Another Cousin 6 | leader | 10 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Guard Spotter, Off-duty Guard, Guard 4, Guard 4, Guard Gunner 2, Off-duty Guard 2 | alarm | 6 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Guard Spotter, Off-duty Guard, Guard 3, Guard Gunner 2, Off-duty Guard 2, Guard 4 | alarm | 4 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Off-duty Guard 1, Off-duty Guard 2, Watch Drone 1, Watch Drone 2, Guard 3, Guard 4 | alarm | 1 |
| The Guardhouse | Guard 1, Guard 2, Guard Gunner, Guard Spotter, Off-duty Guard, Guard 4 | alarm | 3 |
| The Slag Flats | Void Stalker 1, Void Stalker 2, Void Stalker 3, Void Stalker 4, Void Stalker 5, Void Stalker 6, Void Stalker 7, Void Stalker 8, Void Stalker 9 | all | 12 |
| The Slag Flats | Old Grinder, Tender Drone 1, Tender Drone 2, Tender Drone 3, Tender Drone 4, Tender Drone 5, Tender Drone 6, Tender Drone 7, Tender Drone 8 | all | 2 |
| The Slag Flats | Scrapper 1, Scrapper 2, Scrapper With a Gun, Scrapper 3, Scrapper 4, Scrapper’s Brother, Scrapper’s Brother 3, Scrapper 5, Scrapper’s Brother 4 | guard | 2 |
| The Air Works | Works Guard 1, Works Burner, Crane’s Man 1, Crane’s Man 2, Crane’s Man 3, Deputy Crane, Works Burner 2, Works Guard 2, Deputy Crane 2 | leader | 8 |
| The Air Works | Works Guard 1, Works Burner, Crane’s Man 1, Crane’s Man 2, Crane’s Man 3, Deputy Crane, Works Burner 2, Works Guard 2 | leader | 1 |
| The Intake | The Sweeper, Brush Drone 1, Brush Drone 2, Brush Drone 3, Brush Drone 4, Brush Drone 5, Brush Drone 6, Brush Drone 7, Brush Drone 8 | touch | 20 |
| The Intake | The Sweeper, Brush Drone 1, Brush Drone 2, Brush Drone 3, Brush Drone 4, Brush Drone 5, Brush Drone 6 | touch | 2 |
| The Intake | The Sweeper, Brush Drone 1, Brush Drone 2, Brush Drone 3 | touch | 2 |
| Row Six, sealed | Crane’s Heavy 1, Crane’s Gunner, Crane’s Man 1, Crane’s Heavy 2, Crane’s Man 2, Sniffer Drone 1, Sniffer Drone 2, Crane’s Man 3, Crane’s Heavy 3 | seize | 13 |
| The unmarked cutter | Cutter Sergeant, Cutter Guard 1, Cutter Guard 2, Cutter Gunner 1, Cutter Guard 3, Cutter Gunner 2, Cutter Drone 1, Cutter Drone 2, Cutter Medic | reach | 9 |
| The unmarked cutter | Cutter Sergeant, Cutter Guard 1, Cutter Guard 2, Cutter Gunner 1, Cutter Guard 3, Cutter Gunner 2, Cutter Drone 1, Cutter Guard 4, Cutter Gunner 3 | reach | 15 |
| On top of the dome | Mender 1, Mender 2, Mender 3, Mender 4, Mender-in-Chief, Mender 5, Mender 6, Mender 7, Mender 8 | touch | 10 |
| On top of the dome | Mender 1, Mender 2, Mender 3, Mender 4, Mender-in-Chief, Mender 5 | touch | 4 |
| On top of the dome | Mender 1, Mender 2, Mender 3, Mender 4, Mender-in-Chief, Mender 5, Mender 6 | touch | 1 |
| The Company Floor | Sock Guard 1, Sock Guard 2, Sock Gunner, Sock Guard 3, Crane’s Man 4, Sock Guard 4, Sock Gunner 2, Crane’s Man 2, Sock Guard 5 | reach | 6 |
| The Company Floor | Sock Guard 1, Sock Guard 2, Sock Gunner, Sock Guard 3, Crane’s Man 4, Sock Medic, Crane’s Man 5, Desk Drone, Sock Guard 4 | reach | 4 |
| The Company Floor | Floor Gunner, Floor Guard 1, Floor Guard 2, Crane’s Cousin, Alarm Drone 1, Floor Gunner 2, Floor Guard 3, Crane’s Cousin 2, Alarm Drone 2 | clock | 4 |
| The Company Floor | Floor Gunner, Floor Guard 1, Floor Guard 2, Crane’s Cousin, Alarm Drone 1, Alarm Drone 2, Floor Spotter, Floor Gunner 2, Floor Guard 3 | clock | 1 |
| The Candlemas | Echo 1, Echo 2, Echo 3, Echo 4, Echo 5, Echo 6, Echo 7, Echo 8, Echo 9 | reach | 4 |

Kinds of enemy to model: `bulwark`, `burner`, `cutthroat`, `drone`, `enforcer`, `gunner`, `hound`, `mender`, `raider`, `roller`, `spotter`, `stalker`, `thug`, `trooper`, `walker`.

## Messages used

This run answers the hands-on games (locks, sneaking, hacking, flying) with dice, the way the Unreal host does, so they don't appear here.

| Message | Times asked, over 24 games |
| --- | --- |
| `line` | 21039 |
| `note` | 3987 |
| `ask` | 3756 |
| `travel` | 3333 |
| `xp` | 2494 |
| `refresh` | 1368 |
| `goal` | 1356 |
| `fx` | 1301 |
| `sound` | 1286 |
| `rolled` | 1069 |
| `party` | 798 |
| `tip` | 422 |
| `fight` | 332 |
| `levelup` | 158 |
| `end` | 24 |

## The numbers

- Games played: 24. Finished Act 1: 24. Errors: 0.
- Questions asked: 3756, with 11007 answers offered.
- Levels at the end: 7, 8.
- People with no look set: Customs cutter, Emergency band, `box`, `hall`, A voice on the speaker.
- Speakers missing from the cast list: none.
- Films the rules ask for that have no entry in `rules/reels.js`: none.
