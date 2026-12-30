// Why there's a floor up there. Everything raised is up there for a reason, and this is the reason:
// what stands on each platform, and what each walkway was built to get you over.
// TOPS: [thing, x, y, turn, size]. '@name' is one of ours, from game/tops.js.
// SOLID: squares it fills, which you can hide behind. WET: squares with something under them you can't walk on. DRY: where a bridge goes over.
const desk=(x,y,r=0)=>[['Writing_Desk_And_Chair',x,y,r,1]];
export const TOPS={
  // the tram stop: rails along the back, a roof on posts, somewhere to wait, and what came in on the last one
  town:[['@canopy',37,20,0,1],['@canopytop',37,20,0,1],['@sign:CUTTER’S ROW:TRAM · EVERY HOUR, OR SO',34.2,23,0,1],['@rails',37,18,0,1],['m_bench',38.4,19.4,0,1],['m_bench',40.2,19.4,0,1],['u_bags',34,19.4,.2,1.1],['@pipes',35.5,2.6,0,1],['q_crate_metal',30,2,.1,1.2],['z_crate',31,2,1.5,1],['q_crate_metal',32,2,-.1,1.2],['sci_fi_barrel',33,2,0,1],['z_crate',34,1.9,.1,1]],
  works:[['@panel',26,20,3.14,1],['@panel',28,20,3.14,1],['@panel',30,20,3.14,1],['ml_lathe',30.4,15.8,0,1],['u_stool',28,19.2,0,1],['@sign:CONTROL:NO HANDS OVER THE RAIL',25.4,17.4,0,1],['@belt',32,25,0,1]],
  kestrel:[['k_round',20.6,17,0,1],['k_chair',20.6,16.2,0,1],['k_chair',21.6,17.2,0,1],['k_round',24.4,17,0,1],['k_chair',24.4,16.2,0,1],['k_chair',25.4,17.2,0,1],['m_planter',19.2,16,0,.8],['m_planter',27,16,0,.8],['@bar',20.5,20,3.14,1],['@sign:UPPER LOUNGE:TEA. LAST CALL WAS IN MARCH',22.6,18.4,0,1],['@carousel',33,25,0,1]],
  gallery:[['@tip',36.5,16,0,1],['Mine_Cart_AB_grp',36.5,13.4,0,1],['u_box2',35.2,12,0,1],['@track',28,19,0,1],['Mine_Cart_AA',28,17,0,1],['Mine_Cart_AB_grp',28,21,0,1]],
  deep:[['@chasm',26,13,0,1]],
  flats:[['@mast',42.4,24.6,0,1],['o_tent',40.8,25,.8,1],['z_gen',44,25,.3,1],['@pipeline',43,31,0,1]],
  skin:[['@pipeline',42,17,0,1]],
  mine:[['v_mil',18.6,7.6,.7,1],['u_pick',20,7.2,.4,1.1],['z_flood',19.6,8.2,2.4,1]],
  floor:[...desk(15,16),...desk(17,16),...desk(19,16),...desk(17,20,3.14),...desk(19,20,3.14),...desk(21,20,3.14)],
  // the threshing floor, with what they've been threshing
  terrace:[['fm_bale',39.2,16.4,.3,1],['fm_bale',40.4,16.2,.1,1],['fm_bale',39.8,17.3,1.2,1],['fm_round',44.6,16.4,.4,1],['q_barrel',45.8,17.4,0,1.2],['fm_wheat',42,20,0,1],['fm_wheat',43.4,20,0,1],['fm_wheat',44.8,20,0,1],['@sign:THRESHING FLOOR:SWEEP IT AFTER',38.4,18.4,0,1]],
  strand:[['@lead',48.5,14,0,1]],
  // the quay: it was one, when there was a sea
  skerry:[['@bollard',27.2,17,0,1],['@bollard',27.2,19.6,0,1],['@bollard',31,16.4,0,1],['n_crane',30.2,18,2.4,1],['y_barrels',28.2,15.2,0,1],['q_rope_1',29.6,16,.4,1.4],['@sign:NORTH QUAY:MIND THE EDGE',30.2,14.4,0,1],['@stream',40,32.5,0,1]],
  mile:[['@mast',30.4,15.8,0,.7],['q_crate_wooden',31.6,16.4,.4,1]],
  // the floor of the old church. The rest of it went for walls
  door:[['@chapel',21,18.6,0,1]],
  long:[['t_bike',29.6,17.4,.6,1],['m_bench',24,15,0,1],['m_bench',28,15,0,1],['@kiteman',26,17,0,1]],
  meadow:[['m_bench',28,12.4,0,1],['@picnic',29,13.8,.4,1]],
  loop:[['m_fountain',37,24,0,1.1],['s_bench',34.6,22.6,0,1],['s_bench',39.4,22.6,0,1],['s_bench',34.6,25.6,3.14,1],['s_bench',39.4,25.6,3.14,1],['@sign:LAKE & STATE:STAIRS TO TRAINS. NO TRAINS',49,12.4,0,1]],
  river:[['m_cafe',36.4,10.6,.3,1],['m_cafe',39.6,10.8,.8,1],['m_planter',36,8.4,0,.8],['m_planter',40,8.4,0,.8],['@sign:THE LOCKKEEPER’S:TABLES. BRING YOUR OWN CHAIR',38,8.3,0,1]],
  lungs:[['@panel',12,6.1,0,1],['@panel',14,6.1,0,1],['@wheel',13,8,3.14,1]],
  // the band sits here, when there's dancing
  prom:[['g_piano',22.6,5.6,.6,1],['g_stool',23.2,6.6,.6,1],['e_cello',25.4,5.4,.2,.4],['e_drum',27.4,5.4,0,.4],['e_harp',28.6,5.8,-.4,.4],['@stands',25.5,6.4,0,1],['k_chair',24.6,5.4,0,1],['k_chair',26.4,5.4,0,1]],
  baggage:[['@scales',8,4,0,1],...desk(8.2,6),['Luggage_Rack',9,3.2,.3,1],['@sign:LOST PROPERTY:IF IT TICKS, TELL SOMEBODY',7.1,7,0,1]],
};
export const SOLID={
  town:[[30,2],[31,2],[32,2],[33,2],[34,2],[35,2],[36,2],[35,19],[39,19]],works:[[26,20],[28,20],[30,20],[32,22],[32,23],[32,26],[32,27],[32,28]],kestrel:[[21,17],[24,17],[20,20],[21,20],[33,23],[33,24],[33,26],[33,27]],gallery:[[37,13],[28,17],[28,21]],
  flats:[[42,25],[43,29],[43,30],[43,32],[43,33]],skin:[[42,14],[42,15],[42,17],[42,18],[42,19]],floor:[[15,16],[17,16],[19,16],[17,20],[19,20],[21,20]],terrace:[[39,17],[41,16],[45,16]],skerry:[[28,15],[30,18]],
  loop:[[37,24],[36,24],[38,24],[37,23],[37,25]],river:[[36,11],[40,11]],lungs:[[12,6],[14,6]],prom:[[23,6],[25,5],[27,5]],baggage:[[8,6]],door:[[18,18],[24,18]],mile:[[31,16]],
};
export const WET={deep:[[27,11],[28,13],[24,12],[25,12],[27,12],[28,12],[24,13],[25,13],[27,13],[24,14],[25,14],[27,14],[28,14]],strand:Array.from({length:9},(_,i)=>[48,10+i]).concat(Array.from({length:9},(_,i)=>[49,10+i])),skerry:[33,34,35,36,37,38,39,40,41].flatMap(x=>[[x,32],[x,33]])};
