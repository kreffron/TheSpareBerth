// What people keep where they live: farm buildings and animals, and household things. Nothing here blocks a path that the map leaves open.
// swap: a map's ordinary cover, by model name, becomes one of these.   add: [model, x, y, turn, size, height]   yard: [model, x, y, turn, size], out beyond the walls, set down on whatever ground is there
import * as T from 'three';import {at,was} from '../rules/where.js';import {PLACES} from '../rules/places.js';import {GIFTS,KITS} from './gifts.js';
const S_=Math.PI,E_=Math.PI/2,W_=-Math.PI/2,keep=n=>()=>n,box=['q_crate_wooden','q_barrel','w_sacks'],food=['q_barrel_apples','q_farmcrate_carrot','w_sacks','q_crate_wooden'],empty=['q_farmcrate_empty','q_barrel','q_crate_wooden','q_crate_wooden'];
export const SIZE={q_bench:1.15,q_table_large:1.05,k_prep:.9,k_fridge:.9,k_range:1,k_stock:1.1,k_griddle:1,h_bed:.72,h_night:.9,h_arm:.75,h_front:.62,fm_corn:1,fm_tomato:1,fm_wheat:1,q_crate_wooden:1.25,q_barrel:1.25,q_barrel_apples:1.25,q_farmcrate_carrot:1.6,q_farmcrate_empty:1.6,fm_bale:1.1,fm_round:.8,q_crate_metal:1.25,q_cauldron:1.15,q_chest_wood:1.05,w_sacks:1,w_butt:1,q_stall_empty:1,q_vase_2:1.4,q_workbench:.75,q_cabinet:1,q_bookcase_2:.95,k_table:1,k_round:.95,k_chair:1.1,q_stool:1.1,k_booth:.62,q_bed_twin1:.72,q_bed_twin2:.72,h_desk:.95,h_minibar:1,k_store:.9,q_nightstand_shelf:1,h_lounge:.5,k_pass:.8};
export const HOMES={
  terrace:{swap:{w_beans:o=>o.y<4&&o.x>20?'fm_corn':o.y===7&&o.x>20?'fm_tomato':o.y===3&&o.x>8?'fm_wheat':o.y===9&&o.x>20&&o.x<24?'fm_corn':'w_beans',w_sacks:['w_sacks','q_farmcrate_carrot','fm_bale'],w_butt:['w_butt','q_barrel']},
    add:[['fm_hens',13.2,12.9,.4,1],['fm_pug',16.4,8.8,2,1],['q_bucket_wooden_1',10.8,10.4,0,1.2],['q_bucket_wooden_1',11.4,10.7,2,1.2],['q_peg_rack',3,11.66,0,1.1,1.4],['q_mug',2,12,1,1.2,.86],['q_farmcrate_carrot',8.6,3.9,.3,1.1],['q_farmcrate_empty',22.2,1.9,1.2,1.1],['q_farmcrate_empty',22.3,2,.6,1.1,.27],['q_rope_2',19.6,13.8,0,.9],['q_stall_cart_empty',26.6,12.6,-.5,.8],['fm_goat',28,14,2.4,.95]],
    yard:[['fm_barn',6,-4,.12,.9],['fm_silo',10.4,-4.6,0,.8],['fm_pump',25,-4,.4,.9],['fm_house',24.5,-9.5,-.3,.85],['fm_tractor',14.5,-3.4,1.9,.9],['fm_bale',12.8,-3,.3,1],['fm_bale',12.4,-3.3,1.2,1],['fm_scare',19,-3,0,1],['b_Cow',28.4,-3.4,.8,1],['b_Cow',20.8,-9.2,2.2,1],['fm_sheep',17.2,-9,1,1],['fm_sheep',16.4,-9.4,2.6,1],['fm_shed',11,-9.6,0,.8],['fm_horse',22,-3.2,2.4,1],['fm_pumpkin',1.6,-8.4,0,1.2],['fm_pumpkin',3.4,-8.2,1,1.2],['fm_lettuce',5.2,-8.2,0,1.2],['fm_beet',6.8,-8.2,0,1.2],['fm_tree',29,-9.4,0,1],['fm_tree',2,-9,1,1.1]]},
  moot:{swap:{g_bench:keep('q_bench'),sci_fi_barrel:keep('q_barrel'),sci_fi_dining_table:keep('q_table_large'),w_sacks:['fm_bale','fm_bale','w_sacks','q_crate_wooden'],w_butt:['q_barrel','w_butt','q_barrel']},
    add:[['fm_bale',3.4,1.2,.2,1.1],['fm_bale',3.5,1.2,.4,1.1,.41],['fm_bale',4.4,1,1.5,1.1],['fm_bale',1.2,3.2,1.5,1.1,.41],['fm_bale',22.2,11.4,.5,1.1],['fm_round',21,12,1.2,.8],['fm_pug',14.8,8.4,1.4,1],['q_farmcrate_empty',24.6,3.2,.4,1.5],['q_vase_2',12.6,11.8,0,1.2],['q_shelf_simple',21,.6,0,1.2,1.5],['fm_round',24.6,12,.4,.8],['fm_hens',5,10.6,1,1],['q_lantern_wall',7,.62,0,.8,1.5],['q_bucket_metal',24.4,9.2,0,1.2],['q_rope_1',25.6,5.5,0,1.2],['q_peg_rack',11,.6,0,1.2,1.5],['b_Cow',2.6,8.4,1.2,1],['q_mug',11,3.1,.5,1.2,.86],['q_mug',10.7,2.8,2,1.2,.86]]},
  rain:{add:[['b_Cow',17,8.4,-1.1,1],['q_bucket_wooden_1',16.2,9.2,.4,1.1],['q_book_stack_1',10.4,4.6,.4,1.2,.86]]},
  refectory:{swap:{g_bench:keep('q_bench'),sci_fi_dining_table:o=>o.x<6?(o.x===3?'q_workbench':'k_prep'):'q_table_large',g_stove:o=>['k_range','k_stock','k_griddle'][o.x%3],sci_fi_storage_cabinet:o=>o.x>6?'q_cabinet':'k_fridge',w_sacks:food,w_butt:['q_barrel','q_barrel_apples'],w_pots:['q_cauldron'],},
    add:[['k_hood',2,1.05,0,1.1,2.1],['k_store',.75,3.4,1.57,.95],['k_sink',4.4,6.1,3.14,.8],...[[11,3.1],[12.9,3.8],[15.1,3.2],[16.9,3.9],[19,3.2],[11.1,10.1],[13,10],[15,10.2],[17,9.9],[19,10.1]].flatMap(([x,y],i)=>[['q_table_plate',x,y,i,1.2,.87],i%3?['q_mug',x+.24,y+.1,i*2,1.2,.87]:['q_chalice',x+.22,y-.08,0,1,.87]]),['q_candlestick_triple',13,3.5,.1,1.1,.87],['q_candlestick_triple',17,10.2,.2,1.1,.87],['q_shelf_simple',2,.6,0,1.1,1.5],['q_peg_rack',4,.58,0,1.2,1.55],['q_shelf_small_bottles',.62,8.4,1.57,.9,1.3],['q_barrel_apples',23.6,1.4,0,1.1],['q_farmcrate_carrot',22.6,1.2,.2,1.2],['q_bucket_wooden_1',9,6.6,1,1.2],['q_pot_1',3.2,3.4,0,1,.87],['q_table_knife',2.8,3.6,.6,1.3,.87],['q_carrot',3.6,3.7,1,1,.87]]},
  library:{add:[['q_bookstand',8.2,6,.5,1.1],['q_candlestick_stand',9.2,9.4,0,1.1],['q_candlestick_stand',19.4,4.4,0,1.1],['q_book_stack_1',10.4,11.9,.5,1.3],['q_book_stack_2',10.9,12.1,1.4,1.3],['q_book_stack_2',22.8,10.6,.2,1.3],['q_scroll_1',12.2,7.8,.4,1.5,.02],['q_bucket_metal',12.6,6.4,0,1.2],['q_vase_4',1.2,11.8,0,1.3]]},
  undercroft:{swap:{w_sacks:['q_chest_wood','q_crate_wooden'],w_butt:['q_vase_2','q_barrel']},add:[['q_candlestick_stand',4.4,2.4,0,1],['q_candlestick_stand',19,9.4,0,1],['q_chain_coil',9.4,10.6,.5,1.1]]},
  cloister:{add:[['q_bench',8.4,3,0,1.2],['q_bench',16.2,11,.05,1.2],['q_bucket_wooden_1',12.8,4.6,.3,1.2],['fm_hens',18,8.6,1,1],['fm_shrub',7,8,0,1],['q_vase_4',21.4,3.4,0,1.4],['q_vase_2',20.8,3.2,1,1]]},
  wards:{add:[['h_curtain',4,1,1.57,.72],['h_curtain',8,1,1.57,.72],['h_curtain',12,1,1.57,.72],['h_curtain',6,12.2,1.57,.72],['h_curtain',14,12.2,1.57,.72],['h_basin',18.4,.68,0,1],['h_towel',19.2,.56,0,1],['h_basin',30.2,12.4,3.14,1],['q_vase_4',9.4,6.4,0,1.2],['q_bucket_metal',22.4,10.4,0,1.2],['q_nightstand_shelf',16,.7,0,1],['q_smallbottles_1',16,.72,0,1.6,1.24]]},
  cells:{add:[['q_bucket_wooden_1',9.4,5.4,0,1.2],['q_bench',15.6,7,.3,1.1],['q_rope_1',18.8,5.8,0,1.2],['q_book_stack_2',7.6,3.2,.4,1.2]]},
  orchard:{add:[['fm_goat',12.6,7.8,2.2,1],['fm_hens',20.2,5.4,.6,1],['fm_hens',5.4,9.4,2,.95],['q_farmcrate_apple',10.4,3.4,.4,1.5],['q_barrel_apples',14.4,9,0,1.15],['q_farmcrate_apple',15.2,9.5,1.2,1.5],['q_farmcrate_empty',15.4,8.7,.5,1.5],['fm_cabbage',19,11.6,0,1]],yard:[]},
  door:{add:[['q_bench',21,6.2,.2,1.2],['q_barrel',23.4,4.2,0,1.1],['fm_goat',7.6,5.2,1.1,1]]},
  stair:{swap:{Prop_Crate_Tarp:['q_crate_wooden']},add:[['q_barrel',5.4,10.4,0,1.2],['q_rope_2',4.6,9.6,0,1],['q_crate_wooden',6.2,10.8,.4,1.2]]},
  plague:{add:[['q_bucket_metal',5.4,7,0,1.2],['q_pouch_large',10.6,2.4,.3,1.6],['q_pouch_large',20,5.4,1.3,1.6]]},
  thing:{swap:{w_sacks:empty,w_butt:['q_barrel']},add:[['q_chair_1',7.4,8.6,2.8,1.05],['q_stool',8.5,8.9,0,1.05],['q_chair_1',12.2,8.8,3.4,1.05],['q_bench',4,9.6,3.1,1.2],['q_cauldron',2.6,3.4,0,1.1],['q_mug',2,4.4,0,1.2]]},
  skerry:{swap:{w_sacks:box},add:[['fm_goat',17,13,.7,1],['q_barrel',14.6,4.6,0,1.2],['q_crate_wooden',15.4,4.4,.3,1.2],['q_rope_3',26.6,8.2,0,1.1],['q_bucket_metal',10.6,10.8,0,1.2]]},
  strand:{swap:{w_sacks:box},add:[['q_stall_empty',12.8,4.4,.15,1],['q_barrel',20.4,10.6,0,1.2],['q_bucket_metal',22.8,12.4,0,1.3],['q_rope_2',22.4,14,0,1.1],['q_crate_wooden',7.4,6,.4,1.2]]},
  larder:{swap:{w_sacks:empty,Prop_Crate_Tarp:['q_crate_wooden','q_barrel'],sci_fi_cargo_crate:['q_crate_wooden','q_farmcrate_empty','q_barrel']},add:[['q_farmcrate_empty',9.4,5,.3,1.5],['q_farmcrate_empty',9.5,5.1,.9,1.5,.36],['q_carrot',9.4,7.6,1,1.2]]},
  kettle:{add:[['q_anvil_log',6.4,9.6,.4,1.1],['q_bucket_metal',7.4,9.9,0,1.2],['q_chain_coil',9,3.4,0,1.1]]},
  redoubt:{add:[['q_workbench',4.6,2.2,0,.85],['q_mug',4.4,2.2,1,1.2,.78],['q_crate_metal',12,3,.3,1.2],['q_whetstone',6.4,2.6,.5,.9]]},
  farlight:{add:[['q_barrel',8.4,4.4,0,1.2],['q_bench',12,6.4,.4,1.1],['q_lantern_wall',10.6,3.2,0,.8,1.4]]},
  laststep:{add:[['q_candlestick',4.6,2.4,.3,1.5],['q_candle_2',5,2.6,0,2],['q_candle_1',5.2,2.4,0,2],['q_candle_2',4.4,2.8,0,2],['q_bucket_wooden_1',6.6,2.6,0,1.1],['q_barrel',7.4,1.9,0,1.1]]},
  lantern:{add:[['q_stall_cart_empty',9.6,3.4,.4,.8],['q_barrel',7.4,3,0,1.1],['q_farmcrate_empty',8,3.6,.4,1.4]]},
  suites:{swap:{hotel_king_bed:o=>(o.x+o.y)%3?'hotel_king_bed':'h_bed',hotel_nightstand:o=>o.x%2?'hotel_nightstand':'h_night',Reading_Armchair:o=>o.x%4===1?'h_arm':'Reading_Armchair'},add:[['h_service',12.6,4.7,.2,1],['h_planter',6.4,4.66,0,1],['h_planter',18.4,7.3,0,1],['h_sconce',3.4,4.56,0,1.2,1.7],['h_sconce',9.6,4.56,0,1.2,1.7],['h_sconce',15.4,4.56,0,1.2,1.7],['h_sconce',22.4,4.56,0,1.2,1.7],['h_mirror',28.4,.58,0,1,1.3],['h_tv',14.6,9.4,3.14,.8],['h_curtain',11.4,.54,0,.95],['h_fig',21.4,.9,0,1],['h_desk',24.6,8.8,0,.8]]},
  prom:{swap:{Reading_Armchair:o=>o.y<3&&o.x<12?'h_arm':'Reading_Armchair',sci_fi_workstation_desk:keep('h_front')},add:[['h_cart',25,12.8,.3,.95],['h_umbrella',21.4,12.7,0,1],['h_planter',1,4.6,0,1.1],['h_planter',28.6,9.4,0,1.1],['h_fig',9.6,10.4,0,1.2],['h_fig',19.4,1,0,1.2],['h_planter',11.6,1,0,1.1],['k_host',18,1.2,0,1]]},
  crew:{swap:{g_stove:o=>['k_range','k_griddle','k_stock'][o.x%3],sci_fi_storage_cabinet:o=>o.y<4?'k_fridge':'sci_fi_storage_cabinet'},add:[['k_hood',8,1.05,0,1.1,2.1],['k_hood',9.8,1.05,0,1,2.1],['k_prep',12.6,3.2,3.14,.9],['k_sink',8.4,3.35,3.14,.75],['k_pass',5.4,8.8,1.57,.8],['k_waiter',9.4,10,-1.57,.8]]},
  ninth:{add:[['k_wine',15.6,.72,0,.9],['h_fig',1.2,6.2,0,1.2],['h_planter',26.4,8.4,0,1.1],['h_sconce',11,6.55,0,1.2,1.7],['h_sconce',20,7.44,0,1.2,1.7],['k_waiter',14,7.7,0,.9]]},
  baggage:{add:[['h_cart',9.2,6.4,.5,1],['h_cart',14.4,11,1.8,1],['h_umbrella',20.4,6.6,0,1],['q_chest_wood',5.4,7.2,.4,1.1]]},
  // Act 1. Cutter's Row is a company town: the front street's for show, and the back rooms are what people have made of them.
  town:{swap:{sci_fi_dining_table:o=>o.y>12?'k_table':o.x>8?'k_round':'h_desk',Furn_Chair:o=>o.y>12?'q_stool':o.x>8?'k_chair':'Furn_Chair',sci_fi_storage_cabinet:o=>o.y>12?'k_fridge':o.x===2?'q_bookcase_2':'sci_fi_storage_cabinet',loot_chest:o=>o.x%4===3?'q_nightstand_shelf':'q_chest_wood',capsule_bunk_beds:o=>o.x===21?'capsule_bunk_beds':o.x%4===3?'q_bed_twin1':'q_bed_twin2',sci_fi_barrel:keep('q_barrel')},
    add:[['m_bench',9.4,6,0,.9],['m_bench',20,11,3.14,.9],['m_bin',11,5.9,0,.9],['m_planter',4.6,6,0,.8],['m_planter',16.6,11.2,3.14,.8],['m_stall',14.6,6.1,0,.72],['q_farmcrate_carrot',13.4,6.7,.3,1.2],['m_popup',7.6,8.9,.1,.6],['q_farmcrate_apple',6.6,9.6,.4,1.4],['q_crate_wooden',8.9,9.7,.6,1],['m_lamp',7.4,6.2,0,.62],['m_lamp',18.4,10.8,3.14,.62],['m_cafe',24.2,10.6,.3,.72],['q_pickaxe_bronze',12.4,5.75,0,1],['m_planter',22.4,6,0,.7],['q_banner_1_cloth',6.4,5.72,0,.8,1.3],['q_banner_1_cloth',12.6,5.72,0,.8,1.3],['q_banner_1_cloth',17.4,5.72,0,.8,1.3],['q_bucket_metal',10.4,11.2,0,1.2],['q_rope_2',2.6,11,0,.9],['fm_hens',22,11.1,.8,.8],
      // Dov's canteen
      ['k_range',10.2,14.6,-1.57,.95],['k_hood',10.35,14.6,-1.57,.9,2.05],['k_griddle',10.2,15.6,-1.57,.95],['k_sink',8.2,12.85,0,.75],['k_store',4.4,12.75,0,.85],['q_shelf_small_bottles',2.2,12.62,0,1,1.4],['q_cauldron',9.9,16.3,0,.9],['q_barrel_apples',1,12.95,0,1],['q_pot_1',10.2,14.4,.4,.7,1.35],...[[2,14],[6,14],[2,16],[6,16]].flatMap(([x,y],i)=>[['q_table_plate',x-.12,y+.1,i,1,.89],['q_mug',x+.16,y-.12,i*2,1.1,.89]]),['q_candle_2',2,14,0,1.6,.89],['q_banner_2_cloth',7.6,16.4,3.14,.7,1.2],['q_farmcrate_empty',4,16.2,.3,1.3],
      // the Row Council, the clinic and the Director's office
      ['q_banner_2_cloth',10.4,.66,0,.8,1.4],['q_banner_2_cloth',13.6,.66,0,.8,1.4],['q_bookstand',12,1,0,1],['m_bench',9.2,3.7,1.57,.75],['m_bench',15.4,3.7,-1.57,.75],['q_mug',10.1,2,0,1.1,.85],['q_book_stack_1',13.1,2.1,.4,1.1,.85],['q_mug',14,1.9,2,1.1,.85],
      ['h_curtain',19,1.5,1.57,.66],['h_curtain',21.4,1.5,1.57,.66],['h_basin',18,4.35,3.14,1],['h_towel',18.7,4.42,3.14,.9],['q_shelf_small_bottles',22,.62,0,1,1.35],['q_smallbottles_1',22.8,3,0,1.6,.85],['q_bucket_metal',21.6,4.3,0,1.1],['k_rubber',18,3.2,0,.9],
      ['h_lounge',5.8,3.8,0,.42],['k_rubber',1,4.2,0,1.1],['h_fig',6.4,2,0,1],['h_sconce',1.1,3,1.57,1.1,1.6],['h_minibar',1.1,2.7,1.57,.9],['h_mirror',5,.62,0,1,1.4],
      // where forty people sleep in turns
      ['q_candle_1',19,14,0,1.8,1.24],['q_book_7',23.1,14,.4,1.2,1.24],['q_mug',17.2,16,0,1.1,.78],['q_peg_rack',18.4,12.6,0,1,1.5],['q_peg_rack',22.6,12.6,0,1,1.5],['q_bag',18.4,13.2,.4,.8],['q_pouch_large',24.6,15.3,1,1.5],['q_rope_1',26.2,13.2,0,1],['h_towel',25,12.62,0,.9],['fm_pug',22.6,15,2,1],['q_lantern_wall',20.4,12.7,0,.6,1.4],
      ['k_store',12.6,12.75,0,.8],['q_barrel',12,15,0,1],['q_crate_wooden',14.2,16.2,.3,1.1],['q_crate_wooden',13.6,16.3,.7,.9]]},
  // The Lower Row grows what it isn't sold: tomatoes under borrowed lamps, and hens that nobody's declared.
  under:{swap:{capsule_bunk_beds:o=>o.x%3===1&&o.y<3?'q_bed_twin2':o.x===4?'q_bed_twin1':'capsule_bunk_beds',loot_chest:keep('q_chest_wood'),sci_fi_dining_table:o=>o.x===8?'k_round':'q_workbench',Furn_Chair:keep('q_stool'),sci_fi_barrel:['q_barrel','q_barrel_apples'],sci_fi_cargo_crate:o=>o.x>19&&o.y>10?'sci_fi_cargo_crate':o.y===1?'q_crate_wooden':'q_barrel_apples',sci_fi_storage_cabinet:o=>o.y<3?'q_bookcase_2':'q_cabinet'},
    add:[['m_popup',21.6,6.2,-.2,.62],['m_stall',9.4,4.9,0,.62],['q_farmcrate_apple',7.6,5.1,0,1.3],['q_farmcrate_carrot',11.2,5,.3,1.3],['q_bucket_metal',2.4,8.6,0,1.2],['fm_pug',16.8,8.6,1,1],['m_bench',16,4.95,0,.85],['m_spice',4,9.1,3.14,.62],['q_cauldron',12.2,8.9,0,1.1],['q_stool',11.4,9.2,.4,1],['q_stool',13,9.3,2,1],['q_bench',12.3,8.1,.1,.7],['fm_tomato',18.4,4.75,0,.62],['fm_lettuce',19.6,4.8,0,.5],['fm_tomato',2.6,4.7,0,.6],['q_lantern_wall',5.6,4.75,0,.55,1.5],['q_lantern_wall',14.4,4.75,0,.55,1.5],['q_lantern_wall',22.6,4.75,0,.55,1.5],['q_banner_1_cloth',17.6,4.68,0,.7,1.2],['fm_hens',10.4,9.1,.5,.8],['q_peg_rack',24.2,9.45,3.14,1,1.4],['h_towel',24,9.45,3.14,.9],['q_rope_3',18.2,9.1,0,.9],
      // homes
      ['q_candle_1',3,1,0,1.6,.75],['q_mug',2.6,3.3,0,1.2,.02],['q_nightstand_shelf',1,3.1,1.57,.9],['q_bucket_wooden_1',24.2,3.2,0,1.1],['q_shelf_small_bottles',22,.66,0,.9,1.4],
      ['q_book_stack_1',15,2,.3,1.2,.7],['q_book_stack_2',15.4,2.1,1,1.2,.7],['q_scroll_1',17,2,.4,1.4,.7],['q_candlestick',16.6,2,0,1.3,.7],['q_bookcase_2',17,.68,0,.8],['q_book_stack_2',18.2,3.2,.4,1.4],
      ['q_shelf_simple',8,.66,0,1,1.4],['q_farmcrate_carrot',10.6,3.1,.4,1.3],['q_farmcrate_empty',11.3,3.2,1.2,1.3],['k_stock',9.2,13.1,3.14,.9],['q_table_plate',8,11,0,1,.84],['q_mug',8.2,11.2,1,1.1,.84],['fm_lettuce',2.6,13,0,.45],['q_bucket_metal',3.2,12.9,0,1],['q_lantern_wall',16,10.75,0,.6,1.5],['q_stool',14.6,12.8,0,1],['q_mug',16.6,13.2,0,1.2],['q_bottle_1',14.3,13.1,0,1.2]]},
  works:{swap:{sci_fi_cargo_crate:['q_crate_metal','sci_fi_cargo_crate','q_crate_wooden'],Furn_Chair:keep('q_stool')},
    add:[['q_workbench',10,8.9,0,.8],['q_whetstone',7,8.8,.5,.75],['q_anvil_log',11.6,8.9,.3,.95],['q_chain_coil',5.6,8.6,0,1.1],['q_bucket_metal',16.8,8.9,0,1.3],['q_rope_2',21.6,5.4,0,1],['q_crate_metal',21.4,8.8,.3,1.1],['q_peg_rack',9.4,.68,0,1.2,1.5],['q_peg_rack',13.4,.68,0,1.2,1.5],['q_bag',8.6,1.2,.3,.8],['q_bag',14.2,1.3,2,.8],['k_table',13.3,2.9,0,.9],['q_mug',13.2,2.8,0,1.1,.79],['q_table_plate',13.5,3,0,1,.79],['q_stool',14.2,3.2,0,1],['h_towel',8.2,2.4,1.57,.9],['q_pickaxe_bronze',4.6,4.8,0,1],['h_basin',14.4,13.1,3.14,.95],['q_shelf_simple',9.4,10.7,0,1,1.4],['q_mug',9.6,10.72,0,1,1.72],['q_nightstand_shelf',8,13,3.14,1],['k_snake',14.3,11,0,1],['q_bucket_metal',4.2,13,0,1.3],['q_chain_coil',5,11.6,0,1],['q_crate_metal',16.2,13,0,1.1],['q_peg_rack',20.4,10.7,0,1,1.5],['m_bin',12.6,5.1,0,.85],['fm_tomato',9.2,5,0,.5]]},
  // The last stop before Inari: half a waiting room, half a soup kitchen, and one good table for cards
  kestrel:{swap:{sci_fi_dining_table:o=>o.x<5?'q_table_large':o.x===9?'k_round':'k_booth',Furn_Chair:o=>o.x<5&&o.y>8?'q_stool':o.y<5?'Furn_Chair':'k_chair',sci_fi_storage_cabinet:o=>o.y<3?(o.x===1?'h_keys':'q_bookcase_2'):o.x===7?'k_wine':'k_fridge',sci_fi_barrel:keep('q_barrel'),sci_fi_cargo_crate:o=>o.y<4||o.x===17?'sci_fi_cargo_crate':'q_crate_wooden'},
    add:[['k_snake',7.4,5,0,1.1],['k_rubber',20.6,5,0,1.1],['m_bench',12.4,7.25,3.14,.85],['m_bench',14.6,7.25,3.14,.85],['h_lounge',17,6.9,0,.44],['m_cafe',5.4,6.8,0,.6],['m_bin',8.8,4.95,0,.85],['h_cart',3.6,6.9,.4,.85],['h_umbrella',13.2,6.8,0,1],['q_bag',7.6,6.5,.4,.75],['h_planter',12.4,4.95,0,1],['h_planter',18.6,4.95,0,1],['h_sconce',5.4,4.62,0,1.2,1.7],['h_sconce',14.6,4.62,0,1.2,1.7],['q_banner_2_cloth',9.8,4.68,0,.7,1.2],
      // Brother Anselm's soup
      ['k_stock',5,8.95,0,1],['q_cauldron',5,10.9,0,1],['k_prep',4.2,11.25,3.14,.7],['q_candlestick_triple',2,10,.2,1,.86],...[[1.4,9],[2.6,9.1],[1.4,11],[2.6,10.9]].flatMap(([x,y],i)=>[['q_table_plate',x,y,i,1.1,.86],['q_mug',x+.2,y-.12,i,1.1,.86]]),['q_farmcrate_carrot',1,10,1.57,1.3],['q_banner_1_cloth',2.4,8.66,0,.7,1.3],['q_shelf_small_bottles',3.4,8.66,0,1,1.4],
      // the bar
      ['k_host',8,11.2,2.6,.85],['q_bottle_1',9.1,9.9,0,1.2,.84],['q_mug',8.8,10.2,0,1.1,.84],['q_mug',9.3,10.2,2,1.1,.84],['k_fridge',11.6,8.9,0,.62],['h_sconce',10,8.62,0,1.2,1.7],['q_stool',8.2,10.4,0,1],['k_rubber',12.9,11.2,0,1],['h_tv',9.6,11.35,3.14,.8],
      // the stationmaster, the store and the comms room
      ['q_book_stack_1',4.4,1.1,.4,1.3],['h_mirror',2,.62,0,1,1.5],['k_snake',1,3.2,0,1.1],['q_mug',3.6,1,0,1.1,.9],['q_shelf_simple',10.6,.66,0,1,1.4],['q_shelf_simple',11.6,.66,0,1,1.4],['q_rope_1',11.4,2.2,0,1.1],['q_farmcrate_empty',8,2.8,.4,1.3],['h_arm',19.6,2.6,-.9,.7],['h_coffee',18.7,3,0,.6],['q_mug',18.7,3,0,1,.45],['q_pouch_large',17.6,10.8,.3,1.5],['q_bag',18.6,11,.4,.8],['q_scroll_2',17,10.6,0,1.5]]},
  floor:{swap:{sci_fi_dining_table:o=>o.x===3?'q_workbench':'k_round',Furn_Chair:keep('k_chair'),sci_fi_storage_cabinet:o=>o.x===3?'q_bookcase_2':'sci_fi_storage_cabinet',loot_chest:keep('h_minibar')},
    add:[['h_front',5.6,6,0,.5],['h_sofa',12,5.95,0,.75],['h_coffee',12,6.7,1.57,.7],['h_arm',14.4,6,.4,.65],['h_planter',9,5.95,0,1],['h_planter',16,5.95,0,1],['h_fig',22,5.95,0,1.1],['h_fig',10.2,7.1,3.14,1.1],['h_sconce',4.6,5.62,0,1.2,1.7],['h_sconce',12.4,5.62,0,1.2,1.7],['h_sconce',20,5.62,0,1.2,1.7],['m_bin',18.6,7.2,0,.75],['h_umbrella',2,6,0,1],
      ['q_scroll_1',2.8,3,.4,1.5,.68],['q_pouch_large',3.3,3.1,.2,1.6,.68],['q_bag',4.8,2.2,.4,.8],['q_bag',5,3,2,.8],['h_cart',1.3,4,1.57,.8],['q_shelf_simple',4,.66,0,1,1.4],
      ['k_snake',8,3.9,0,1.1],['k_rubber',14.2,1.1,0,1.1],['q_mug',9.2,1.2,0,1,.84],['q_book_stack_1',12.3,3.2,0,1.1,.84],['k_waiter',11,4.1,3.14,.6],['h_mirror',11,.62,0,1.1,1.4],
      ['h_basin',19.4,1,0,1],['h_towel',20.2,.6,0,1],['q_bucket_metal',17.4,3.6,0,1.2],['h_toilet',16.2,1.1,0,1],
      ['q_book_stack_2',1.2,9.2,0,1.5],['q_book_stack_1',4.7,11,.6,1.6],['q_book_stack_2',4.9,10.6,1,1.6],['q_bookcase_2',1,11.35,3.14,.8],['q_farmcrate_empty',3.6,11.1,.3,1.3],['q_scroll_2',3.9,11.2,.5,1.5,.25],
      ['h_sconce',10,8.62,0,1.2,1.7],['q_table_plate',11,9,0,1,.84],['q_mug',10,11.1,0,1.1,.84],['k_wine',13,8.75,0,.7],['k_snake',14.2,11,0,1],
      ['h_bed',17.4,11,3.14,.56],['h_night',16.1,11.2,3.14,.9],['h_tv',22,11.25,3.14,.7],['h_arm',22,9.2,-.9,.65],['h_bath',20,8.95,0,.85],['h_curtain',19.2,9,1.57,.6]]},
  guard:{swap:{sci_fi_dining_table:keep('k_table'),capsule_bunk_beds:keep('q_bed_twin2'),sci_fi_cargo_crate:['q_crate_metal','sci_fi_cargo_crate']},
    add:[['q_stool',2.2,3.2,0,1],['q_stool',3.8,2.8,0,1],['q_mug',3.1,2.9,0,1.1,.89],['q_table_plate',2.8,3.1,0,1,.89],['q_peg_rack',2,.66,0,1,1.5],['q_peg_rack',4,.66,0,1,1.5],['q_bench',4.6,4.1,3.14,.7],['h_toilet',15.2,1.1,0,.95],['h_toilet',18.2,1.1,0,.95],['h_basin',14,3,1.57,.8],['q_bucket_metal',18,3.1,0,1.2],['q_mug',14.5,3.1,0,1.1],['k_snake',12.2,1.1,0,1],['m_bin',7.2,1.1,0,.75],['q_mug',9.3,3,0,1.1,.75],['q_scroll_1',8.8,3.1,.4,1.4,.75],['m_bench',12.4,7.2,3.14,.85],['q_crate_metal',8.8,9.1,.3,1.1],['q_cage_small',2,9.9,.4,1],['q_chain_coil',5.6,10,0,1.1],['q_shelf_simple',13,8.66,0,1,1.4],['q_bag',15.4,10.2,.3,.8],['q_bag',12.2,10.3,2,.8]]},
  // Nobody's been here for eleven years. They'd left in the middle of supper.
  six:{swap:{capsule_bunk_beds:o=>o.x%4===3?'capsule_bunk_beds':'q_bed_twin1',loot_chest:keep('q_chest_wood'),sci_fi_dining_table:keep('q_table_large'),Furn_Chair:o=>o.y>11?'q_stool':'q_chair_1',sci_fi_barrel:keep('q_barrel')},
    add:[['q_table_plate',1,10,0,1.1,.86],['q_mug',1.4,10.1,0,1.1,.86],['q_table_plate',14,10.1,0,1.1,.86],['q_candle_1',14.4,10,0,1.6,.86],['q_mug',13.6,9.9,1,1.1,.86],['q_vase_rubble_medium',12.6,11.4,.4,1.2],['q_cauldron',17.6,11.2,0,1],['q_bucket_wooden_1',4.2,2.6,0,1.1],['q_rope_1',7.2,7.4,0,1.1],['q_farmcrate_empty',12,8,.4,1.4],['q_farmcrate_empty',12.4,8.2,1.4,1.4,.33],['q_pouch_large',2,2.4,.4,1.6],['q_peg_rack',8.6,9.66,0,1,1.4],['q_bag',9.4,11.2,.4,.8],['q_banner_1_cloth',16.4,4.68,0,.7,1.2],['q_book_7',15.6,11.4,.4,1.4,.02],['q_shelf_simple',12.6,.66,0,1,1.4]]},
  // A kitchen that somebody's lived in, on the floor, for eleven weeks
  residence:{swap:{g_stove:o=>o.x%2?'k_range':'k_oven',sci_fi_storage_cabinet:keep('k_fridge'),sci_fi_workstation_desk:keep('k_prep'),sci_fi_dining_table:keep('q_table_large'),Reading_Armchair:keep('h_arm'),hotel_king_bed:keep('h_bed'),hotel_nightstand:keep('h_night'),hotel_wardrobe:keep('q_bookcase_2'),Writing_Desk_And_Chair:o=>o.y<3?'q_bookcase_2':'h_desk'},
    add:[['k_sink',14.6,4.3,3.14,.8],...Array.from({length:34},(_,i)=>{const a=i*2.4,X=[[13,3,.86],[12.3,3.2,.86],[8.2,2.4,.02],[14.6,1.2,.93],[3.4,3.6,.02],[8,11,.86],[4,8.1,.02],[11.4,7.7,.02],[15.6,11.6,.02]][i%9];return['q_mug',X[0]+Math.cos(a)*.42,X[1]+Math.sin(a)*.26,a,1.05,X[2]]}),['q_bottle_1',3.4,6.2,0,1.2],['q_bottle_1',3.7,6.1,0,1.2],['q_bottle_1',3.9,6.4,0,1.2],['q_bottle_1',3.5,6.6,0,1.2],['q_bottle_1',4.2,6.2,0,1.2],['q_bottle_1',4.1,6.6,0,1.2],['h_fig',22.6,7,0,1.1],['h_umbrella',2,6.3,0,1],['h_sconce',8,6.62,0,1.2,1.7],['h_sconce',14,5.62,0,1.2,1.7],['q_book_stack_1',20.6,10.8,.4,1.4],['q_book_stack_2',21,11.2,1,1.4],['h_mirror',12,5.6,0,1.1,1.5]]},
  arrivals:{add:[['k_stock',19,14.1,3.14,1.1],['q_cauldron',20.6,14.1,0,1.2],['k_prep',22,14.2,3.14,.9],['q_farmcrate_carrot',18,14,.3,1.4],['q_barrel',23.6,14.1,0,1.2],['h_curtain',21.4,1.5,1.57,.62],['h_curtain',24.4,1.5,1.57,.62],['h_basin',28,3.6,-1.57,1],['h_cart',14,10.4,.4,.9],['q_bag',3,13.4,.4,.9],['q_bag',9.6,11.6,1,.9],['h_umbrella',11.4,9.6,0,1],['q_chair_1',25.4,10.6,2,1],['m_bin',1.2,6.2,0,.9]]},
  long:{add:[['m_bin',7.2,4.2,0,.9],['m_bin',25.4,9.6,0,.9],['h_cart',12.6,9.4,.6,.9],['q_farmcrate_empty',10.4,4.2,.4,1.4],['m_bench',33,8.8,3.14,.9]]},
  union:{add:[['m_bin',5.4,7.2,0,.9],['h_front',22.2,5.3,0,.62],['q_book_stack_1',22,5.3,.3,1.2,.92],['q_bag',9.6,4.4,.3,.8],['q_bag',19.4,12.2,1,.8],['h_cart',26.4,9.4,.4,.9],['h_umbrella',12.4,8.4,0,1],['fm_pug',15.2,9.2,1,1],['q_mug',15.6,7.8,0,1.2,.02],['k_waiter',6,1.1,0,.9],['k_stock',3.6,1.1,0,1.1]]},
  nave:{add:[['k_stock',22.6,5,-1.57,1.1],['q_cauldron',23.2,7.4,0,1.1],['q_candlestick_stand',9.4,3,0,1.1],['q_candlestick_stand',16.6,3,0,1.1],['q_candlestick_stand',10,1.4,0,1.1],['q_barrel_apples',2.4,5.2,0,1.2],['q_bucket_metal',14.4,4.6,0,1.2]]},
  loop:{add:[['m_bin',7.2,3.6,0,.9],['m_bench',12.6,3.2,0,.9],['m_bench',19.4,11.4,3.14,.9],['m_bin',22,11.8,0,.9],['q_bucket_metal',14.2,10.4,0,1.2],['m_stall',5,3.1,0,.6],['m_cafe',28,4.4,0,.6]]},
  river:{add:[['m_bench',6,1.2,0,.9],['m_bench',18,11.8,3.14,.9],['m_bin',10,1.3,0,.9],['q_rope_2',15,8.2,0,1.1],['q_barrel',17,8,0,1.2],['q_rope_3',12.6,7.6,0,1]]},
  pier:{add:[['q_barrel',6.6,3.4,0,1.2],['q_rope_2',5.6,5.2,0,1.2],['q_rope_3',12.8,11.4,1,1],['m_bin',17.8,4.6,0,.9],['m_cafe',22.6,11,0,.6],['m_popup',26.6,2.3,0,.6],['q_crate_wooden',14.6,12,.3,1.2]]},
  tower:{swap:{sci_fi_dining_table:keep('k_round')},add:[['h_lounge',4.6,8.8,1.57,.46],['k_wine',11.6,1.1,0,.9],['h_sofa',18.6,10.8,3.14,.9],['q_candlestick_triple',12.4,5,1.57,1,.86],['q_table_plate',12,4,0,1,.86],['q_table_plate',13,6,0,1,.86],['q_chalice',12.6,4.2,0,1,.86],['q_chalice',12.4,6.2,0,1,.86],['h_planter',4,4,0,1],['h_planter',20,4,0,1]]},
  lungs:{add:[['q_workbench',4.4,12.4,0,.85],['q_chain_coil',18.6,7,0,1.2],['q_bucket_metal',11,9.6,0,1.3],['q_mug',4.2,12.4,0,1.2,.78],['q_stool',5.4,13.2,0,1.1],['q_crate_metal',29.4,6,.3,1.2],['q_rope_1',14.4,12.6,0,1.1],['q_peg_rack',3,.66,0,1.2,1.6]]},
  dunes:{add:[['q_bench',12.2,8.6,.6,.8],['q_bench',16.4,8.8,-.6,.8],['q_barrel',17.6,3.2,0,1.1],['q_farmcrate_empty',15.4,3.4,.4,1.4],['q_bag',9.4,8.6,.3,.9],['fm_pug',18,9.4,-1,1]]},
  meadow:{add:[['b_Horse',15,9.4,1.6,.72],['b_Horse',7.4,5.6,.8,.7],['b_Horse',23,10,-1,.74],['b_Horse',26.6,6.6,2.4,.7],['fm_duck',17,5,.6,1,-.1],['fm_duck',19,4.4,2,1,-.1],['fm_duck',15.4,4.2,3,1,-.1],['fm_rail',30.2,5,1.57,.9],['fm_rail',30.2,11.4,1.57,.9],['fm_trough',20.6,11.6,.3,.8]]},
  seabed:{swim:[['f_one',8,7,1.4,3,.5,4],['f_two',20,5,1.9,3.4,.6,7],['f_one',14,13,1.6,3.4,.5,4],['f_two',25,11,2.4,2.6,.7,6],['f_manta',12,6,3.4,6,.16,1],['f_shark',22,9,4.6,9,.14,1],['f_whale',13,-8,7,17,.05,1]]},
  mere:{swim:[['f_one',5,3,-.42,2.2,.35,3],['f_two',13,6,-.4,2.4,.4,5],['f_three',21,13,-.42,2,.35,3]]},
  seedhouse:{add:[['q_shelf_small_bottles',7,.62,0,1.1,1.4],['q_shelf_small_bottles',19,.62,0,1.1,1.4],['q_book_stack_1',9,3.8,0,1.2]]}};
// Real streets and quaysides (Poly Haven): lamps, shutters, fire escapes, and somebody's car under a sheet
const MORE={
  loop:[...[[2.3,5.3,3.14],[13.2,5.3,3.14],[20.6,5.3,3.14],[7.8,10.8,0],[20.4,10.8,0],[29.4,10.8,0]].map(([x,y,r])=>['s_lamp1',x,y,r,1.05]),['s_trash',5.4,1.8,.4,1.05],['s_trash2',12.2,2.7,2,1.05],['s_trash2',31.3,3,1,1.05],['s_trash',1.1,11.6,2,1.05],['s_tyre',15.3,1,.4,1.1],['s_shutter',6,.5,0,1.1,.1],['s_shutter',15,.5,0,1.1,.1],['s_shutter',19.6,.5,0,1.1,.1],['s_shutter',29,.5,0,1.1,.1],['s_shutter',3,1.5,0,1.1,2.9],['s_aircon',7.4,.52,0,1,3],['s_aircon2',13.6,.52,0,1,2.8],['s_aircon',26.6,.52,0,1,4.6],['s_aircon2',21,.52,0,1,5.2],['s_escape',17.4,.62,0,.72,3.1],['s_escape',4.6,.62,0,.72,3.1],['s_util1',13,.8,0,1.05],['s_util2',25.7,1.75,0,1.05],['s_util2',8.6,1.75,0,1.05],['s_camera',21.4,.6,0,1.2,3],['s_camera',28,.6,0,1.2,3],['s_car',18.4,13.1,1.62,.98],['s_barrier',31.6,11.6,1.2,1],['s_barrier',31.8,10.6,1.7,1],['s_boombox',11.3,3.1,.3,.8],['s_stove',26.4,2.9,0,1.1]],
  river:[...[[3,3.4,3.14],[10.4,3.4,3.14],[17.4,3.4,3.14],[27.4,3.4,3.14],[4,11.2,0],[24.6,11.2,0]].map(([x,y,r])=>['s_lamp1',x,y,r,1.05]),['s_stove',19,11.8,0,1.15],['s_trash',8.4,1.2,0,1.05],['s_trash2',30.4,12,1,1.05],['s_util2',14,.8,0,1.05],['s_util1',26,.8,0,1.05],['s_tyre',12.2,12.3,1,1.1],['s_tyre',12.7,12.1,2,1.1],['s_shutter',5,.5,0,1.1,.1],['s_shutter',21,.5,0,1.1,.1],['s_escape',12.4,.62,0,.72,3.1],['s_aircon',18.6,.52,0,1,3],['s_barrier',31.4,8.7,1.57,1]],
  pier:[['y_barrels',16.6,2.2,.4,.95],['y_crate1',14.2,11.7,.3,1.3],['y_crate2',5.2,12.4,1.2,1.1],['y_bucket1',7.4,3.6,0,1.1],['y_lantern',5.9,3.5,.4,1.1,1],['s_stove',20.8,8.7,0,1.15],['s_trash',24.4,2.2,0,1.05],['s_tyre',30.4,10,0,1.1],['s_boombox',9.8,1.2,3,.9]],
  union:[['s_stove',27.8,19.6,0,1.15],['s_trash',5.8,16.7,0,1.05],['s_boombox',16.8,17.1,.4,.9],['y_crate1',29,20,.4,1.3]],
  tunnel:[['s_rat',6,3.4,.8,2.4],['s_rat',6.4,3.7,2,2.2],['s_rat',18,7.4,4,2.4],['s_stove',30.4,7.6,0,1],['y_bucket2',27,3.4,0,1.1],['s_tyre',12.6,3.2,1,1.1]],
  el:[['s_boombox',9.4,1.1,.2,.8]],
  stair:[['y_barrels',2.2,9,.6,.9],['y_crate1',7.6,11.4,.4,1.4],['y_crate2',8,11.9,1.4,1.2],['y_bucket2',8.6,9.4,0,1.1],['y_lantern',10.4,8.5,.4,1.2,0],['y_chest',5.6,12.6,.7,1]],
  strand:[['y_barrels',24.6,7.8,.5,.9],['y_crate1',11.4,4.7,.4,1.4],['y_crate2',14.2,4.6,1.2,1.2],['y_lantern',12.4,4.2,.4,1.1,1],['y_bucket1',21.6,11.3,0,1.2],['y_chest',4.2,12.3,.8,.9]],
  door:[['y_lantern',11,9.8,.3,1.3],['y_bucket2',17,9.9,0,1.1],['y_barrels',23.4,11.8,.3,.85]],
  cloister:[['y_door',12,.62,0,1.15],['y_lantern',10.6,.9,.3,1.2],['y_bucket1',14,.9,0,1.1]],
  refectory:[['y_barrels',2.2,1.8,.4,.8]],
  garden:[['y_pachira1',5,4.6,0,1.5],['y_pachira2',20.4,5.4,1,1.7],['y_calathea',10,8.6,.5,1.7],['y_anthurium',17,8.2,2,1.6],['y_calathea',22,9.4,1,1.5],['y_anthurium',4,9.4,0,1.5],['y_pachira2',8.2,2,2,1.5]],
  seedhouse:[['y_calathea',6.6,1.4,0,1.6],['y_anthurium',24,9,1,1.6],['y_pachira1',2,11.4,0,1.4]],
  prom:[['y_pachira2',11.4,1.3,0,1.6],['y_pachira2',18.4,1.3,2,1.6]],
  meadow:[['y_anthurium',24,5.4,0,1.5]],
  under:[['s_stove',14.2,6.4,0,1.1],['s_rat',9,9.6,1,2]],town:[['s_trash2',9.4,2.8,.4,1.05]]};
// Factory fittings, office things and things from the shed (Poly Haven)
const row=(n,xs,...r)=>xs.map(x=>[n,x,...r]),pipe=(x,y,h=4)=>Array.from({length:h},(_,i)=>['x_pipe',x,y,0,1,.1+i]);
const LATER={
  helm:[['z_clock',11.5,.56,0,3.2,2]],
  loop:[['x_roll',10.4,1.5,0,1.05],['x_roll2',23.6,1.5,0,1.05],...pipe(9.1,1.56),...pipe(24.9,1.56),...pipe(18.6,.56,5),['x_manhole',14.6,8.6,.4,1.15,.01],['x_manhole',26.4,6.8,1,1.15,.01],['z_bag',11.9,2.3,.4,1.1],['z_bag',12.3,2.2,2,1],['z_bag',24.7,2.3,1,1.1],['z_bag',1.7,11.9,2,1.1],['x_barrier',31.2,12.6,1.2,1],['x_gate',14.5,14.42,0,1],['z_crate',6.2,2,.3,1.1],['z_crate',6.2,2.05,.5,1.1,.27]],
  river:[['x_manhole',8,6.6,0,1.15,.01],['x_manhole',22.6,7,1,1.15,.01],['x_roll2',16,.5,0,1.05],['x_shut2',8,.5,0,1.1,.1],['x_shut2g',24,.5,0,1.1,.1],['z_bag',9.3,1.1,0,1.1],['z_bag',29.8,12.3,1,1.1],...pipe(19.8,.56,5)],
  lungs:[...row('x_window',[7,15,23],.56,0,1.1,3.1),...row('x_duct',Array.from({length:26},(_,i)=>3+i*.98),.95,1.571,1.7,7),...row('x_fan',[11,19],.6,0,2.6,4.2),['z_cart',9.4,13,.2,1],['x_wrench',4.9,12.45,.5,1.2,.79],['z_oil',3.9,12.5,.6,1.3,.78],['z_gen',25.2,13.8,.3,1.15],['z_flood',18.6,6.3,.4,1.05],['v_gas',29.5,12.9,0,1.1],['v_cart',17.8,14.2,0,.9],['v_ladder',12.6,1,0,1.3],['z_rack',21,17,0,1],['z_crate',22.2,17,0,1.1]],
  tunnel:[['z_clock',32.46,4.6,-1.571,2.2,1.9],['z_flood',13.2,8.3,2.9,1.05],['z_gen',14.4,8.4,.3,1.1],['v_ladder',9,3,.2,1.2],['z_cart',21.4,3,.1,.95],['z_rack',32.2,6.4,-1.57,.95],['v_tube',30,1.7,0,1.5,2.7]],
  union:[['z_clock',16.5,.56,0,5,3.2],['x_bat',20.7,13.8,.4,1.3],['z_daybed',25,16.2,0,1],['z_bed',22,19.7,1.571,.95],['z_bag',31.4,13.6,.5,1.1]],
  post:[['z_clock',9.4,.56,0,1.8,1.7],['z_rack',21.4,.95,0,1],['z_crate',20.4,1,.2,1.2],['z_crate',20.4,1,.4,1.2,.3],['v_gas',1,8.9,0,1.1]],
  ship:[],
  moot:[['v_whale',13,1.05,.3,1.5],['v_shark',29.1,3.4,.6,1.9]],
  wards:[['z_desk',28.2,3.7,3.1416,.85],['v_chem',28.8,3.7,3.1416,1,.67],['v_pens',27.6,3.65,.4,1.3,.67],['z_binder',28,3.75,3,1.2,.67],['z_rack',25.6,4.25,3.1416,1]],
  plague:[['z_bed',15.4,13,0,1],['v_gas',9.2,10.9,0,1.1],['z_rack',10.6,1,0,1]],
  stones:[['z_statue',15.4,2.4,0,1.25]],
  residence:[['z_daybed',20.4,10,0,1]],
  drive:[['z_cart',13.6,1.2,.2,1]],
  intake:[['v_cart',10,1.4,.1,.95],['z_rack',15.4,.95,0,1],['v_mil',21.6,8.7,.4,1.1],['v_mil2',20.4,8.8,-.2,1.1]],
  hulk:[['v_mil',1.7,4,.3,1.1],['v_mil2',2.8,4.1,-.2,1.1],['z_bed',14.6,10.8,0,.9]],
  six:[['z_rack',20,9.95,0,1],['z_crate',18.8,10,.3,1.1]],
  town:[['v_gas',2,11.2,0,1.1],['z_bag',26.2,6.2,.5,1.1]]};
for(const k in LATER)MORE[k]=[...(MORE[k]||[]),...LATER[k]];
const LAST={
  post:[['z_desk',9,.95,0,.85],['n_radio',8.8,.9,0,1.4,.68],['n_clip',9.6,.95,.3,1.2,.68],['n_boots',2.4,8.7,.6,1.2],['n_bino',7.9,.9,.4,1.3,0]],
  stair:[['n_buoy',24.6,10.6,.4,1.05,-.75],['n_jacket',15.4,3.6,-.4,1,.1],['n_box2',9.2,11.4,.3,1.1]],
  strand:[['n_hat',12.3,4.6,.4,1.2,.02],['n_boots2',13.4,4.4,.3,1.2],['n_box',26.4,12.4,.4,1]],
  pier:[['n_buoy',12.6,11.4,.3,.9],['n_jacket',7.4,.56,0,1.1,1.2],['n_jacket',8.2,.56,0,1.1,1.2],['n_tool',5.8,3.7,.4,1.2],['n_box2',21.4,8.8,.4,1.1]],
  lungs:[['n_crane',15,10.4,0,1.35,5.4],['n_tool',5.6,12.5,-.2,1.2,0],['n_comp',28.8,5.2,1.571,1],['n_stool',6.4,13.1,0,.9],...row('n_sconce',[5,13,21,29],.56,0,1.2,2.6)],
  tunnel:[['n_comp',19,8.4,1.571,.95],['n_broom2',32.3,3.2,-1.4,1.1],['n_pan',32,3.7,.4,1.1],['n_boots2',28.2,5.8,.4,1.2],...row('n_sconce',[5,12,19,26],2.56,0,1.2,2.2)],
  union:[['n_broom2',31.9,9.4,-1.4,1.1],['n_pan',31.8,10,.3,1.1],['n_box',19.6,17.4,.3,1]],
  loop:[['n_stool',10.9,3.4,0,.85],['n_box2',8.9,2.1,.3,1.1]],
  moot:[...[9.4,10.1,10.8].map((x,i)=>[i%2?'n_boots2':'n_boots',x,12.4,3.1,1.2]),['n_broom',14.4,12.3,3,1.1],['n_pot',23.2,11.4,0,1.1]],
  wards:[['n_scope',28.4,3.6,3.1416,1,.67],['n_clip',29,3.8,.4,1.2,.67],['n_broom',21.8,12.2,1,1.1]],
  cloister:[['n_broom',22.4,4.6,-1.57,1.1],['n_pot',5.4,1.1,0,1.2],['n_pot',18,1.1,1,1.2]],
  refectory:[['n_broom',6.4,10.9,.4,1.1],['n_boots',24,8.4,-1.5,1.2],['n_boots2',24,7.8,-1.5,1.2]],
  garden:[['n_pot',3.4,3.4,0,1.3],['n_pot',22.8,3,1,1.3],['n_broom',2,8.4,1.4,1.1]],
  farlight:[['n_boots2',9.4,2.4,0,1.2],['n_hat',5.4,8.8,.4,1.2,.02]],
  floor:[['z_desk',20.2,10.7,3.1416,.9],['z_laptop',20.2,10.8,3.1416,.75,.71],['z_binder',20.9,10.7,3,1.2,.71],['z_rack',22,8.95,0,1]],
  intake:[['n_comp',19.6,8.4,0,.95],['n_mil',2.2,8.6,.3,1]],
  hulk:[['n_mil',21.4,1.2,.2,1]],crew:[['n_broom',25.9,8.6,-1,1.1],['n_box',19.2,8.6,.2,1]],drive:[['n_tool',12.4,1.2,.3,1.2],['n_comp',30.8,11,0,1]]};
for(const k in LAST)MORE[k]=[...(MORE[k]||[]),...LAST[k]];
// Gardens, sheds and boxes. And there's a gnome. He gets about: there's one of him in every world.
const YARD={
  town:[['u_box1',13.2,6.7,0,1.05],['u_box2',18.6,11.2,0,1],['u_gnome',5.2,11.4,.6,1],['u_carton',9.6,6.4,.4,1.2]],
  kestrel:[['u_dart',10.6,.56,0,1.5,1.6]],under:[['u_tv',20.8,12.6,0,1],['u_carton',5,1.2,.4,1.2]],
  works:[['u_shelf3',12,.98,0,1],['u_chest',15,1,.1,1.2],['u_power',9,.56,0,1.3,1.5]],six:[['u_power',12.6,.56,0,1.3,1.5],['u_chest',8.6,1.1,.2,1.1]],intake:[['u_shelf',22.3,2,-1.571,1],['u_power',5,.56,0,1.3,1.5]],
  crew:[['u_shelf3',21,8.95,0,.95]],drive:[['u_shelf3',25.4,1.2,0,.95],['u_chest',11.2,1.3,.2,1.1],['u_power',5,.56,0,1.3,1.5]],baggage:[['u_carton',6.4,2.2,.3,1.3],['u_carton',7,2.6,.9,1.2],['u_carton',6.6,2.35,1.4,1,.44]],
  terrace:[['u_can',9.4,8.6,.6,1.4],['u_bags',13.2,10.2,.3,1.1],['u_box1',4.6,11.4,.1,1.1],['u_gnome',24.4,10.4,-.6,1]],eleven:[['u_can',14.4,8.4,2,1.4],['u_bag2',8.6,9.6,.4,1.1],['u_box3',19.4,10.4,0,1]],
  seedhouse:[['u_shelf',12,1,0,1],['u_box1',14,1.1,0,1.1],['u_can',16.4,2.4,.7,1.4],['u_bag1',4.4,9.4,.4,1.1]],
  garden:[['u_box2',3.2,10.6,1.571,1],['u_hose',23.4,4,-1.571,1.2,1.1],['u_can',19.4,10.6,.4,1.4],['u_gnome',2.6,2.4,.8,1.05]],
  skerry:[['u_gnome',13.8,8.8,.5,1],['u_carton',20,5.8,.3,1.2]],larder:[['u_shelf',4,3.4,0,1]],
  door:[['u_bags',19.4,12.4,.5,1],['u_gnome',10.4,11.4,.4,1]],orchard:[['u_can',11.4,4.6,.8,1.4],['u_bag2',6.4,3.6,.3,1.1],['u_box1',19.4,10.4,.1,1.1]],cloister:[['u_box2',8.4,6.4,0,1],['u_can',11,5.6,1,1.3]],
  cells:[['u_stool',9.4,4.4,.3,1.1]],refectory:[['u_table',2,9,1.571,1]],
  long:[['u_box3',7,2.4,0,1.1],['u_box3',19,2.4,0,1.1],['u_gnome',26.4,10.4,-.6,1]],arrivals:[['u_carton',9.4,2.2,.3,1.3],['u_carton',10,2.5,1,1.2],['u_box2',24,11.6,0,1]],residence:[['u_lamp',8.6,1.3,.4,1,.78],['u_table',23.6,12.3,3.14,1]],
  loop:[['u_box3',27.6,3,0,1],['u_carton',12.7,2,.3,1.2],['u_carton',1.8,11,1,1.2],['u_power',16.6,.56,0,1.4,1.4],['u_gnome',31.8,2,-.7,1]],union:[['u_carton',27.8,16.2,.4,1.3],['u_carton',28.4,16.6,1.1,1.2],['u_tv',28,20,3.14,1],['u_dart',30.5,.56,0,1.5,1.6]],
  lungs:[['u_shelf3',24.6,17.1,0,.95],['u_chest',7.4,13.4,.2,1.2],['u_power',9,.56,0,1.5,1.5]],tunnel:[['u_carton',31.6,7.6,.4,1.2],['u_chest',23,3,.2,1.1]],dunes:[['u_gnome',22.4,7.4,-.8,1]],
  mine:[['u_pick',7.4,5.6,.3,1.1],['u_spade',7.8,5.5,1,1.1]],gallery:[['u_pick',12.4,6.4,.3,1.1]]};
// Tikk’s children bring their own shop
for(const[k,x,y]of[['moot',20,11],['post',8,2],['stair',14,4],['arrivals',24,12],['union',30,8]])MORE[k]=[...(MORE[k]||[]),['v_mil',x+1.05,y,.15,1.1],['o_gun2',x+1.05,y-.12,.4,.36,.62],['o_scope2',x+1.1,y+.2,-.5,.7,.62],['u_carton',x-1,y+.1,-.3,1.3],['o_gun4',x-1,y+.1,.7,.32,.42],['o_case',x+1.2,y+.95,.6,.8]];
for(const k in YARD)MORE[k]=[...(MORE[k]||[]),...YARD[k]];
for(const k in MORE){const h=HOMES[k]||={};h.add=[...(h.add||[]),...MORE[k]]}
// The round from Quaternius and Poly Haven: art on the walls, a noodle shop, bicycles, a picture show, and animals that walk about.
// A seventh thing in the list is when it’s there: a flag, or a flag that mustn’t be, or both
const ROUND={
  long:[['r_counter',30.15,1.95,0,1],['r_counter',31.25,1.95,0,1],['r_counter',32.35,1.95,0,1],['r_oven',33.6,.8,0,1],['r_pot',33.45,.8,0,1.5,1.0],['r_fridge',34.45,1.05,W_,.95],['r_steamer',30,1.95,.3,1.1,.81],['r_steamer',30,1.95,.9,.9,1.07],['r_board',32.6,1.9,0,1,.81],['r_knives',32.85,1.75,-.3,1,.81],['r_ramen',31.45,2.1,0,1,.81],['r_gyoza',31.05,2.1,.4,1.3,.81],['r_stool',29.7,2.75,0,1.15],['r_stool',30.75,2.75,.4,1.15],['r_stool',32.4,2.75,.8,1.15],['r_lantern',29.3,.75,0,1,1.75],['r_lantern',34.2,.75,0,1,1.75],['r_fish',31.6,.56,0,1.5,1.85],['r_crate',29,1.05,.3,1],['r_bamboo',28.75,3.3,0,.9],['t_bike',3.4,3.6,1.3,1],['j_cat',18,1.2,.3,1.6],['fl_Imperial',5,-13,.5,2.2,15],['fl_Insurgent',15,-10,-.7,1.6,11],['fl_Challenger',22,-15,2.4,1.7,20],['fl_Pancake',30,-11,1.1,1.5,13],['fl_Zenith',37,-17,-2,1.7,22]],
  arrivals:[['d_plant8',1.6,2.4,0,1.3],['l_sungka',8.6,12.4,.4,1,.02],['l_ball',9.8,13.2,.3,1.1]],
  residence:[['j_frame',8.4,.56,0,2,1.5],['j_frame2',15.4,.56,0,1.9,1.35],['j_hang',2.6,.56,0,1.5,1.6],['j_stand',12.4,1.05,2.8,1.2,.93],['j_stand2',21.4,10.2,2.6,1.1,.55],['j_vase',17.2,4.3,0,1.3],['j_brass',24.1,6.6,0,1.2],['d_rug',12.8,7.6,0,1],['d_plant5',24.2,8.4,0,1],['d_lamp3',18.7,9.75,0,.95],['t_bike2',2.2,6.35,1.5,1],['l_chess',22,12.2,.3,1.1,.55],['j_mirror',17.6,5.58,0,1.7,1.1]],
  chamber:[['j_lion',11.4,14.1,S_,4],['j_lion',16.6,14.1,S_,4],['j_horse',14,1.4,0,8],['j_vase',9.4,1.6,0,2.2],['j_vase',18.8,1.6,0,2.2]],
  meadow:[['b_Donkey',7.6,12.5,.8,1],['b_Deer',28.4,3.2,-2,1],['d_plant7',4.6,2.6,0,1.2],['l_ball',18.4,11.6,.3,1.1],['b_Alpaca',5.2,9.6,1,1]],
  lanes:[['l_wire3',3.4,2.1,0,2.4,.4],['l_circuit',20.3,17.05,.3,1.4,1],['j_ray',2.4,1.2,.6,2.4]],
  spine:[['l_wire',5,.56,0,2.6,.5],['l_wire',12,.56,0,2.6,.5],['l_wire3',21,.56,0,2.6,.6],['l_wire2',27,.56,0,3,.6],['l_ladder',30.4,.8,0,1.1]],
  loop:[['t_bike',3.2,9.3,1.2,1],['t_bike2',3.4,10.2,1.4,1],['t_bike',26.3,9.6,.2,1],['t_bike2',28.4,9.7,-.3,1],['t_bike',28.9,10.3,.5,1],['t_cone',30.2,12.6,0,1],['t_cone',30.6,13.3,.5,1],['t_cone',24.2,12.6,.2,1],['t_ambulance',11,12.9,E_,.95],['b_ShibaInu',14.2,11.2,1.2,1,0,'ci-loop !dg4-1']],
  union:[['l_screen',22.6,18.1,E_,1.55],['q_crate_wooden',26.1,17.1,.1,.8],['l_film',26.1,17.1,-E_,1.5,.5],['q_bench',24.2,18.9,-E_,1],['b_ShibaInu',28,11.5,-2.4,1,0,'dg4-1 !dg4-2'],['l_baseball',21.2,13.5,0,1.6,.02],['l_gridiron',25.2,14.1,.8,1.2,.12]],
  pier:[['b_ShibaInu',6.9,16.4,-1,1,0,'dg4-2 !dg4-3'],['l_ladder',22.6,3.3,.3,1.4,0,'!bw-3'],['t_cone',24.6,5.6,0,.9],['t_cone',21.6,5.2,.7,.9],['t_bike',14.4,3.6,.4,1]],
  nave:[['b_ShibaInu',20.4,6.4,1.4,.98,0,'dg4-3'],['j_cat',25,15.3,-2.4,2],['d_plant2',1.2,7.6,0,1.2],['t_bike',5.4,15.4,1.2,1],['t_bike2',21,15.3,-1.1,1]],
  river:[['t_bike',9.4,2,.4,1],['t_cone',30.4,7.8,0,1],['r_crate',26.2,2.6,.6,1]],
  tower:[['j_horse',10.4,1.8,.3,4.4],['j_bull',19,2.2,-.4,2.2],['j_brass2',18.6,3.2,0,1.5],['d_plant6',22.2,4.6,0,1.2],['j_vase2',4.4,4.4,0,1.7],['l_chess',4.2,8.3,.3,1.2,.02],['d_couchL',19.4,11.3,S_,1]],
  dunes:[['b_ShibaInu',7.2,8.8,.9,1],['b_Deer',26,2.4,-2,1],['b_Deer',27.2,3.4,-1.4,.85],['l_uke',16.9,8.4,.4,1.1,.5],['l_gridiron',21.6,9.4,.5,1.2,.12],['o_tent',25,9.6,-1,1.15],['o_log',10.8,7.4,.5,1.3]],
  suites:[['j_frame',6,4.62,0,2,1.5],['j_frame2',12.6,4.62,0,1.7,1.35],['j_hang',20.6,4.62,0,1.5,1.5],['j_brass',14.6,7.2,0,1.2],['j_mare',24.6,4.8,0,1.9],['j_vase',1.2,5,0,1.4]],
  prom:[['j_brass2',2.2,2.2,0,1.5]],
  strand:[['b_Husky',13.6,6.4,.6,1],['b_Husky',26.4,10.6,-1.4,.94],['l_ball',9.8,7.4,.3,1.1]],
  door:[['b_Donkey',9.6,6.2,1.1,1]],orchard:[['b_Fox',24.8,10.6,-2,1]],terrace:[['b_Alpaca',25.4,13.2,-1,1]],
  cloister:[['j_cat',2.4,2.2,.8,1.8]],redoubt:[['l_sungka',4.8,2.1,.2,.9,.78]],works:[['l_circuit',4.2,2.2,.4,1.3,.9],['l_wire3',12,.56,0,2.4,.7]]};
for(const k in ROUND){const h=HOMES[k]||={};h.add=[...(h.add||[]),...ROUND[k]]}
// Whether something’s happened yet. The game says; anything that only draws rooms thinks that nothing has
let known=()=>false;export const tell=f=>{known=f};const due=w=>!w||w.split(' ').every(k=>k[0]==='!'?!known(k.slice(1)):known(k));
const TABLES=f=>Array.from({length:36*20},(_,i)=>f({x:i%36,y:Math.floor(i/36)})).filter((v,i,a)=>a.indexOf(v)===i);
// ---------- the Spare Berth ----------
// What was always there, what each of the crew brought, and what you’ve had fitted. [piece, x, y, facing, size, height]
const BERTH=[['b_Cat',13.6,8.7,1,1,0,'cat-in'],['z_clock',10.4,4.52,0,1.5,1.75],['z_oil',20.8,10.5,.4,1.3],
  // The workbench: whatever else she hasn’t got, she’s got this
  ['z_desk',5.05,6.1,W_,1.05],['o_gun1',5,5.75,1.35,.34,.86],['o_scope',4.85,6.3,.4,.6,.86],['o_barrel',5.1,6.5,1.2,.4,.86],['u_lamp',5.2,5.45,-2.2,1,.8],['n_stool',4.25,6.1,0,1],['v_tube',5.42,6.1,W_,1,1.9],
  // The commons
  ['u_dart',13,4.55,0,1.25,1.45],['q_mug',9.75,4.9,.3,1.1,.72],['e_cup-tea',10.2,5.15,0,0.55,.72],['z_binder',10.3,9.85,.6,1,.72],['e_plate-dinner',9.8,10.1,0,0.50,.72],['q_rope_1',17.1,9.05,0,.8],['n_boots',17.25,6.25,.7,1],['h_umbrella',17.3,5.85,0,.8],['u_tv',15.05,5,0,1.1],['q_bookgroup_small_1',13.2,10.2,2.6,1],['z_crate',13.1,10.15,.3,1],
  ['n_radio',13.12,9.95,-.4,.9,.5],
  // Your cabin
  ['z_laptop',8.95,2.9,W_,1.2,.8],['q_book_stack_1',8.4,.85,.4,1],['n_bino',9.05,2.55,.6,1,.8],['h_arm',7.15,2.95,.9,.72],
  ['v_caged',8,2,0,1.1,2.5]];
const CREW={
  juno:[['l_flat',13.1,1.4,.4,1.1],['j_hang',11.05,1.6,E_,.8,1.5],['n_radio',12.6,.75,0,1.2],['n_tool',11.05,2.95,.4,1.1],['n_clip',12.1,.52,0,1.3,1.4],['q_peg_rack',12.2,.55,0,1,1.7],['h_curtain',12,.5,0,.6,1.2],['q_mug',13,2.9,0,1.1]],
  tomas:[['j_stand',15.35,2.85,2.4,1.1,.6],['u_chest',15.25,2.9,2.4,.9],['z_cart',16.1,.95,0,.85],['q_bookcase_2',14.95,1.9,E_,.7],['e_cup-tea',15.6,2.9,0,0.55],['x_wrench',16.4,.9,1.1,1.1,.85]],
  neve:[['l_uke',7.1,13.2,E_,1.1,.02],['q_book_stack_2',8.3,14.2,.6,1],['n_hat',9,12.6,.2,1.1],['u_carton',9.05,12.75,.4,1.1],['q_bookgroup_medium_1',7.2,12.1,E_,1],['n_box',9,13.4,.8,.9],['q_lantern_wall',8.1,14.42,S_,1,1.5]],
  caldis:[['j_frame',12.2,11.56,0,1.2,1.5],['l_chess',12.4,13.1,.3,.8,.5],['h_mirror',11.05,12.4,E_,.8,1.0],['q_candlestick_triple',12.4,14.1,.2,1],['e_glass-wine',12.8,14.15,0,0.59,.42],['q_vase_4',13.05,13.4,0,.9],['u_can',12.6,12.1,0,1],['h_coffee',12.4,13.1,0,.7]],
  cass:[['l_baseball',15.4,14.1,0,1.7,.03],['n_mil',16.8,12.1,.1,.8],['v_mil2',17,13.2,1.5,.8],['n_boots2',16.2,14.2,S_,1],['q_bag',15.1,12.2,.5,1],['z_torch',16.8,12.15,.7,1.4,.45]],
  moru:[['j_ray',21.3,12.2,-.6,1.4],['u_box3',20,14.15,S_,.8],['q_candle_2',20.6,12.1,0,1.2],['q_cauldron',21,13.1,0,.6],['h_lounge',19.2,12.3,2.3,.6]],
  // What’s ended up on the long table
  't-pp-done':[['q_vase_4',9.6,9.93,0,.32,.72]],'t-om-done':[['y_calathea',9.98,9.8,.4,.26,.72]],'t-tn-done':[['z_oil',10.12,10.16,.4,.62,.72]],'t-br-done':[['q_candle_2',10.4,10.06,0,.7,.72]],'t-ac-done':[['o_planet',10.02,9.98,0,.5,.72]],'t-wl-all':[['n_hat',10.28,9.9,.3,.7,.62]],
  ledger:[['j_cat',1.4,1.5,.8,1.1],['q_bookstand',4.35,1.1,-.4,1],['q_bookgroup_medium_2',2.9,.95,0,1.1,.98],['n_hat',4.9,2,.4,1.1,.98],['q_book_stack_1',1.5,2.95,.8,1.1]]};
export const FITTED={
  galley:[['k_range',7,4.95,E_,.82],['k_hood',6.85,4.95,E_,.82,1.95],['k_prep',7,5.95,E_,.8],['k_sink',7,9.1,E_,.78],['k_fridge',7,10.05,E_,.82],['e_pot-stew',7,4.85,0,0.63,.88],['e_loaf-round',6.95,5.75,.4,0.59,.9],['e_cheese-cut',7.05,6.2,.9,0.59,.9],['q_shelf_small_bottles',6.62,5.95,E_,.9,1.45],['q_pot_1',7.1,5.2,0,.8,.88],['e_soda-can',10.3,4.95,0,0.50,.72],['e_bread',10,5.0,0,0.55,.72]],
  garden:[['u_box1',17.15,9.45,W_,.9],['u_box2',17.2,8.95,W_,.55],['y_pachira1',17.1,6.2,.4,.62],['y_calathea',13,4.95,1.2,.75],['y_anthurium',13.1,10.35,2.2,.75],['fm_tomato',17.1,9.5,0,.55,.35],['y_pachira2',15.05,10.3,1.1,.6],['u_pot',15.05,4.95,0,1.2],['u_can',16.4,10.35,.8,1],['fm_tomato',15.05,4.95,0,.4,.25]],
  lockers:[['Cont_LockerGroup_Static',21.05,1.2,W_,.85],['v_mil',20.95,2.5,W_,.9],['o_case',20.95,3,W_,.9]],
  gym:[['o_target',1.6,.58,E_,2.4,1.45],['o_target',3.1,.58,E_,2.4,1.45],['u_bag1',4.8,2.95,.5,1],['q_bench',1.35,2.7,E_,.85],['n_box2',2.1,3.1,.3,.9],['q_rope_2',4.95,.6,0,1,1.4]],
  racks:[['z_rack',19.05,1.4,E_,.9],['energy_cell',19.05,1.05,E_,.55,1.02],['energy_cell',19.05,1.75,E_,.55,1.02],['energy_cell',19.05,1.4,E_,.55,.4],['o_tall',19.05,2.7,E_,1.7]],
  ears:[['o_sys',21.6,5.05,0,1.9],['o_wall',21.6,4.62,0,2.2,1.35],['o_planet',21.7,10.05,S_,1.9],['o_wide',22.4,10.1,S_,1.6],['n_radio',20.95,10.25,S_,1.1]],
  doc:[['cryo_pod',2.6,14.0,S_,.85],['o_comp',1.95,12.1,0,2],['o_wall1',4.1,11.6,0,2.2,1.35]],
  shop:[['n_comp',5.05,8.95,W_,.62],['u_chest',2,4.95,0,.95],['v_cart',1.95,10.2,S_,.75],['o_gun3',4.98,6.75,1.5,.3,.86],['x_fan',5.4,9,W_,.8,1.9],['u_power',4,4.55,0,1.3,1.4]]};
// list: what’s been fitted, and who lives here
export function refit(list){const h=HOMES.ship||={};h.add=[...BERTH,...list.flatMap(k=>FITTED[k]||CREW[k]||[])]}
const hash=(x,y)=>{const a=Math.sin(x*12.9898+y*78.233)*43758.5453;return a-Math.floor(a)};
for(const id in GIFTS)if(PLACES[id])PLACES[id].fresh=[...(PLACES[id].fresh||[]),...GIFTS[id].map(q=>[...q,'floor'])];
export const files=p=>{const h=HOMES[p.id]||{};const s=JSON.stringify([h,p.fresh],(k,v)=>typeof v==='function'?TABLES(v):v);return[...KITS,['farm','fm_'],['props','q_'],['kitchen','k_'],['lobby','h_'],['market','m_'],['fish','f_'],['street','s_'],['quay','y_'],['works','x_'],['rooms','z_'],['shed','v_'],['store','n_'],['yard','u_'],['orbit','o_'],['food','e_'],['round','t_'],['round','r_'],['round','d_'],['held','o_tent'],['held','o_log'],['art','j_'],['radio','l_'],['beasts','b_'],['fleet','fl_']].filter(q=>new RegExp('[^a-z]'+q[1]).test(s)).map(q=>q[0]).filter((q,i,l)=>l.indexOf(q)===i)};
export function swap(p,o0){if(!p.moved)return swap_(p,o0);const[x,y]=was(p.id,o0.x,o0.y),r=swap_(p,{...o0,x,y});return r.n===o0.n&&r.s===o0.s&&r.r===o0.r?o0:{...r,x:o0.x,y:o0.y}}
function swap_(p,o){if(p.id==='chamber'&&o.n==='s_bench')return{...o,n:'s_seat',r:Math.atan2(14-o.x,8-o.y)};const l=HOMES[p.id]?.swap?.[o.n];if(!l)return o;if(typeof l==='function'){const n=l(o);return n===o.n?o:{...o,n,s:SIZE[n]||1}}const n=l[Math.floor(hash(o.x,o.y)*l.length)];return{...o,n,s:SIZE[n]||1,r:o.r==='wall'?'wall':hash(o.y,o.x)*6.3}}
// The wheel at the end of the pier: fifteen stories of it, and dark until somebody’s mended it
function wheel(stage,at,anim){const g=new T.Group(),R=13,iron=new T.MeshStandardMaterial({color:0x59626c,metalness:.6,roughness:.5}),tin=new T.MeshStandardMaterial({color:0x8a5a4a,metalness:.3,roughness:.7}),turn=new T.Group(),bar=(a,b,r,m,to)=>{const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),6),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());to.add(o)},V=(x,y,z)=>new T.Vector3(x,y,z);
  for(const z of[-1.1,1.1]){for(const r of[R,R*.62]){const o=new T.Mesh(new T.TorusGeometry(r,r===R?.13:.08,6,72),iron);o.position.z=z;turn.add(o)}for(let i=0;i<20;i++){const a=i*Math.PI/10;bar(V(0,0,z*.7),V(Math.cos(a)*R,Math.sin(a)*R,z),.05,iron,turn)}for(const x of[-6.4,6.4])bar(V(x,-R-3.2,z*2.6),V(0,0,z*1.5),.24,iron,g)}bar(V(0,0,-3),V(0,0,3),.42,iron,g);
  const cars=[],box=new T.BoxGeometry(1.7,1.5,1.7),roof=new T.ConeGeometry(1.35,.6,4).rotateY(Math.PI/4);for(let i=0;i<20;i++){const c=new T.Group();c.add(new T.Mesh(box,i%2?tin:iron));const h=new T.Mesh(roof,tin);h.position.y=1.05;c.add(h);c.position.z=0;g.add(c);cars.push(c)}
  const n=240,bulb=new T.InstancedMesh(new T.SphereGeometry(.13,6,5),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),n),M=new T.Matrix4(),C=new T.Color();for(let i=0;i<n;i++){const s=i%40,k=Math.floor(i/40);if(k<3){const a=(i%120)*Math.PI/60;M.makeTranslation(Math.cos(a)*R,Math.sin(a)*R,1.35)}else{const a=(i%20)*Math.PI/10,r=3+Math.floor((i-120)/20)*1.8;M.makeTranslation(Math.cos(a)*r,Math.sin(a)*r,1.25)}bulb.setMatrixAt(i,M);bulb.setColorAt(i,C.set([0xffd070,0xff6a5a,0xfff4dc][k<3?s%3:Math.floor((i-120)/20)%3]))}turn.add(bulb);
  const glow=new T.PointLight(0xffc880,0,60,1.4);glow.position.set(0,0,6);g.add(turn,glow);g.position.copy(at);g.position.y=R+3.4;stage.add(g);let on=0,spin=.3,last=null;anim.push(t=>{const d=last===null?0:Math.min(.1,t-last);last=t;const lit=known('bw-lit')||known('ci-last')&&known('bw-3');on+=((lit?1:0)-on)*Math.min(1,d*.5);spin+=d*.07*on;turn.rotation.z=spin;cars.forEach((c,i)=>{const a=spin+i*Math.PI/10+.157;c.position.set(Math.cos(a)*R,Math.sin(a)*R-1.2,0)});bulb.visible=on>.02;bulb.count=Math.max(1,Math.floor(n*Math.min(1,on*1.05)));glow.intensity=520*on})}
const ALIVE=/^fm_(hens|goat|sheep|pig|duck)$/;
export function lay(p,{put,stage,pos:pos_,TS,piece,anim,open,beast,live}){const pos=p.moved?(x,y,v)=>pos_(...at(p.id,x,y),v):pos_;const h=HOMES[p.id]||(p.fresh?{}:null);if(!h)return;if(p.id==='pier')wheel(stage,pos(18,-5.4,new T.Vector3()),anim);const L={},c=new T.Vector3(),ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);stage.updateMatrixWorld(true);
  const setAt=(n,q,r,s,up)=>{fresh_=q;set(n,q.x,q.z,r,s,up);fresh_=null};let fresh_=null;const set=(n,x,y,r,s,up)=>{if(fresh_)c.copy(fresh_);else pos(x,y,c);if(up===undefined){ray.set(c.clone().setY(60),down);up=ray.intersectObjects(stage.children,true).find(q=>q.object.isMesh&&!q.object.material.transparent)?.point.y||0}
    else if(up>.6&&up<1.1&&!/lantern|shelf|wall/.test(n)){ray.set(c.clone().setY(up+.03),down);const h=ray.intersectObjects(stage.children,true).find(q=>q.object.isMesh);if(h&&up-h.point.y<.2)up=h.point.y+(/plate/.test(n)?.022:0)}
    if(/^b_/.test(n)){beast(n,c.x,up,c.z,r||0,s||1);return}
    if(/^fm_(goat|sheep|pig)$/.test(n)){live.graze(n.slice(3),c.x,up,c.z,r||0,s||1);return}if(n==='fm_hens'){live.hens(c.x,up,c.z);return}
    if(ALIVE.test(n)){const g=new T.Group();for(const m of put(n,[[0,0,0,0,s||1]],g))m.castShadow=true;g.position.set(c.x,up,c.z);g.rotation.y=r||0;stage.add(g);const k=hash(x,y)*50,hen=n==='fm_hens';anim.push(t=>{const w=Math.sin((t+k)*.23)+Math.sin((t+k)*.61);g.rotation.y=(r||0)+w*(hen?.35:.08);g.position.y=up+(hen?Math.max(0,Math.sin((t+k)*5))*.03*(w>.4):Math.sin((t+k)*1.4)*.004);g.scale.y=hen?1:1+Math.sin((t+k)*1.4)*.006})}
    else(L[n]??=[]).push([c.x,up,c.z,r||0,s||1])};
  for(const[n,x,y,r,s,up,when]of h.add||[])if(due(when)&&(open(...at(p.id,x,y).map(Math.round))||up))set(n,x,y,r,s,up||0);for(const[n,x,y,r,s,up]of p.fresh||[]){pos_(x,y,c);const q=c.clone();setAt(n,q,r,s,up==='floor'?q.y:up)}for(const[n,x,y,r,s]of h.yard||[])set(n,x,y,r,s);for(const n in L)try{put(n,L[n],stage)}catch(e){console.error('nothing called '+n)}
  // Fish go round in loose rings, nose first, each at its own height
  for(const[n,x,y,up,rad,speed,count]of h.swim||[]){pos(x,y,c);const mid=c.clone();for(let i=0;i<count;i++){const g=new T.Group();put(n,[[0,0,0,0,1]],g,false);stage.add(g);const k=hash(i+x,y)*6.28,R=rad*(.7+hash(y,i)*.6)*TS*.7,hh=up+(hash(i,i+x)-.5)*(up<0?.1:.9),dir=i%3?1:-1;anim.push(t=>{const a=k+t*speed*dir*(.8+hash(i,3)*.4);g.position.set(mid.x+Math.cos(a)*R,hh+(up<0?0:Math.sin(t*.7+k)*.18),mid.z+Math.sin(a)*R*.8);g.rotation.set(0,Math.atan2(-Math.sin(a)*dir,Math.cos(a)*.8*dir)+Math.sin(t*6+k*3)*.13,0)})}}}
refit([]);
