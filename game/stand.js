// Whatever a label says is there. If the words on the screen name a thing, this is the thing.
// [what the label says, where (or null), what to put down: [piece, across, back, turn, size, height]] — '@' is one of ours, from things.js
const L_=(re,at,...what)=>({re,at,what});
export const STAND=[
 L_(/^A microphone|with a microphone/,'union',['@mic',0,0,0,1]),L_(/printing press/,'union',['@printer',0,0,0,1]),
 L_(/folding table/,'long',['@foldtable',0,0,0,1]),L_(/^Five chairs/,'long',['Furn_Chair',-1.1,0,0,1],['Furn_Chair',-.55,-.15,.1,1],['Furn_Chair',0,-.2,0,1],['Furn_Chair',.55,-.15,-.1,1],['Furn_Chair',1.1,0,0,1]),
 L_(/tomato plant/,'river',['fm_tomato',0,0,0,.6,.28],['q_crate_wooden',0,0,.1,.6]),L_(/^A tent/,'strand',['o_tent',0,-.4,0,1.2]),
 L_(/cordon drone/,'causeway',['@drone',0,0,.7,1]),L_(/ring-shaped/,'causeway',['@bigring',0,-.4,0,1]),L_(/shed full/,'causeway',['fm_shed',0,-1.6,0,1],['Luggage_Rack',1.4,.1,.4,1]),
 L_(/^A scarf/,null,['@scarf',0,0,0,1]),L_(/under a tarpaulin/,'mile',['@tarp',0,0,.5,1]),L_(/made of bedsheets/,'mile',['@sheetlight',0,-.3,0,1]),
 L_(/breaker/,'dark',['@breaker',0,0,0,1]),L_(/shelf of old boxes/,'dark',['@boxes',0,-.5,0,1]),L_(/been welded/,'undercroft',['@weldhatch',0,0,0,1]),
 L_(/^Nineteen seats/,'undercroft',['sci_fi_pilot_seat',-.8,-.2,0,1],['sci_fi_pilot_seat',.2,-.3,0,1],['sci_fi_pilot_seat',1.2,-.2,0,1]),
 L_(/bell, in the rubble/,'eleven',['@bell',0,0,0,1]),L_(/lot of string/,'eleven',['@string',0,0,0,1]),L_(/^A lamp, still warm/,'six',['q_crate_wooden',0,0,.2,.8],['y_lantern',0,0,0,1,.68]),L_(/asking to be lit/,'seedhouse',['y_lantern',0,0,0,1.3]),
 L_(/^The intake fan/,'intake',['x_fan',0,-.3,0,1.6]),L_(/^Locked case/,'cutter',['hard_case',0,0,.2,1]),L_(/^Clamp pins/,'deep',['@clamps',0,0,0,1]),L_(/^The air store/,'candle',['v_gas',-.35,-.1,0,1],['v_gas',.1,-.2,.4,1],['v_gas',.5,0,.9,1]),
 L_(/slate, with forty/,'stair',['@slate',0,0,0,.9]),L_(/two rods/,'stair',['@rods',0,0,0,1]),L_(/^Everything with wheels/,'stair',['Wheelchair',-.7,-.2,.4,1],['v_cart',.5,-.4,-.3,1]),
 L_(/telescope/,'glass',['o_scope',0,-.2,0,1]),L_(/map with a hole/,'rain',['@holemap',0,-.2,0,1]),L_(/cupboard, breathing/,'rain',['hotel_wardrobe',0,-.1,0,1]),
 L_(/payroll safe/,'floor',['@safe',0,0,0,1]),L_(/^Air regulator/,'works',['@regulator',0,0,0,1]),L_(/^The crack/,'skin',['@crack',0,0,.4,1.2]),L_(/^The bridge log/,'hulk',['q_bookstand',0,0,0,1]),
 L_(/long as your arm/,'pier',['@bigswitch',0,0,0,1]),L_(/up a ladder/,'nave',['v_ladder',0,-.5,0,1.2]),L_(/cot with a dog/,'nave',['d_bed',0,-.3,1.57,.8],['fm_pug',0,-.3,.6,1,.36]),
 L_(/^A bath/,'arrivals',['h_bath',0,-.2,0,1]),L_(/small room, and it/,'lanes',['z_rack',0,-.1,0,1]),L_(/chair nobody wants/,'moot',['q_chair_1',.7,.1,.4,1]),L_(/going round and round/,'suites',['room_service_cart',0,.5,.5,1]),
 L_(/made out of trunks/,'baggage',['@trunks',-.5,-.2,.3,1],['@trunks',.6,-.4,-.4,1]),L_(/hat, on the snow/,'redoubt',['n_hat',0,0,.4,1]),L_(/gap in it/,'thing',['e_drum',-.6,-.2,0,.4],['e_cello',.6,-.3,.4,.4]),
 L_(/^Something pinging/,'flats',['q_crate_metal',0,0,.3,.7],['n_radio',0,0,.2,1,.62]),L_(/^A button, and/,'plague',['control_console',0,-.3,0,1]),L_(/gate, to the motors/,'gallery',['x_gate',0,-.2,0,1]),
];
export const wants=(place,label)=>STAND.find(q=>(!q.at||q.at===place)&&q.re.test(label));
