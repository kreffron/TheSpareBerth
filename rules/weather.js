// What the sky's doing, place by place. Whoever's showing it draws it; this says what, and how hard (0 to 1).
// Snow on Tern out of doors, thicker while the storm's up (between the dive and the night in the Keel). Sea mist at Brendan's Rest. Rain on Ombra, once the collar's been settled and not before.
import {PLACES} from './places.js';
// Whether the roof's shut and the lamps are out: the Winter Garden, from when it locks itself until the third breaker. lit: how much of the light's back, 0 to 1. null: it's as it always is
export function gloom($,place=$.S.place){if(place!=='garden'||!$.has('gd-walk')||$.has('gd-done'))return null;const n=['gb1','gb2','gb3'].filter(k=>$.has(k)).length;return n>2?null:{shut:true,lit:+(n/3).toFixed(2)}}
export const SKY={strand:['snow',.45],skerry:['snow',.35],mile:['snow',1],redoubt:['snow',.6],farlight:['snow',.8],door:['mist',.5],stair:['mist',.9],causeway:['mist',1],stones:['mist',.6],orchard:['mist',.35]};
export function weather($,place=$.S.place){const g=SKY[place];if(g)return{kind:g[0],hard:(place==='skerry'||place==='strand')&&$.has('tn-dive')&&!$.has('tn-storm')?1:g[1]};
  if($.has('om-choice')&&/^(wild|high)$/.test(PLACES[place]?.style||''))return{kind:'rain',hard:1};return{kind:null,hard:0}}
