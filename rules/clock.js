// What time it is. While the story says, it’s whatever the story says. The rest of the time it goes on by itself, a bit for every door you go through.
import {T} from './tern.js';import {B} from './rest.js';import {port} from './leave.js';
const AT={morning:8,day:13,evening:18.5,night:22.5};
const PIN={'tn-strand':'day','tn-houses':'evening','tn-meet1':'evening','tn-store':'evening','tn-storm':'night','tn-fork':'morning','tn-dive0':'day','tn-dive':'day','tn-kettle':'day','tn-mile':'day','tn-hulk':'evening','tn-out':'night','tn-una':'night','tn-chase':'day','tn-steps':'morning','tn-rask':'morning','tn-truth':'day','tn-heat':'day','tn-lemon':'evening','tn-hold':'morning','tn-relief':'day','tn-meet2':'day','tn-night':'night','tn-lamp':'night','tn-done':'morning',
  'br-land':'morning','br-door':'morning','br-full':'day','br-mother':'day','br-fog':'morning','br-tune':'day','br-hail':'day','br-wind':'evening','br-gray0':'evening','br-fork':'morning','br-under':'morning','br-scrub':'morning','br-coal':'day','br-lift':'day','br-meet':'evening','br-cause':'night','br-beds':'night','br-sable':'night','br-night':'night','br-bells':'morning','br-letter':'morning','br-stand':'day','br-last':'evening','br-done':'evening'};
const SKYLESS=/^(om|terrace|rain|moot|eleven|laststep|hollow|lantern|mere|thirteen|seedhouse|choir)$/;
export const word=h=>h<5.5||h>=21?'night':h<11?'morning':h<17?'day':'evening';
const now=$=>{const k=port($.S);return(k==='tn'?T:k==='br'?B:null)?.now($)?.f};
// The part of the day, as the place you’re in would tell it. On Ombra the sun never moves, so it only tells you who’s about
export function phase($){const S=$.S,p=PIN[now($)];if(p&&word(S.hour??10)!==p)S.hour=AT[p];return word(S.hour??10)}
export const lit=place=>!SKYLESS.test(place);
export const SAY={morning:'morning',day:'afternoon',evening:'evening',night:'night'};
